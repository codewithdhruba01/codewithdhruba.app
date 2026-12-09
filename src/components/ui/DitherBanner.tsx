import { useEffect, useRef } from 'react';

const BAYER_8X8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

const COLOR_STEPS = 5; // 6 quantized levels per channel
const FRAME_INTERVAL = 1000 / 24; // 24 FPS fluid dither pixel animation

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hash2(ix: number, iy: number): number {
  let n = ix * 374761393 + iy * 668265263;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}

function valueNoise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}

function fbm2D(x: number, y: number): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < 3; i++) {
    value += amp * valueNoise2D(x * freq, y * freq);
    freq *= 2.07;
    amp *= 0.5;
  }
  return value;
}

function ridgeNoise1D(x: number): number {
  return (
    0.55 * valueNoise2D(x, 1.7) +
    0.3 * valueNoise2D(x * 2.3 + 4.1, 3.2) +
    0.15 * valueNoise2D(x * 5.7 + 9.3, 6.4)
  );
}

const DitherBanner = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let gridW = 0;
    let gridH = 0;
    let isMobile = false;
    let imgData: ImageData | null = null;
    let isVisible = true;
    let rafId = 0;
    let lastRenderTime = -FRAME_INTERVAL;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      isMobile = rect.width < 640;
      const cellSize = isMobile ? 2 : 3;
      const nextW = Math.max(80, Math.ceil(rect.width / cellSize));
      const nextH = Math.max(40, Math.ceil(rect.height / cellSize));
      if (nextW !== gridW || nextH !== gridH) {
        gridW = nextW;
        gridH = nextH;
        canvas.width = gridW;
        canvas.height = gridH;
        imgData = ctx.createImageData(gridW, gridH);
      }
    };

    const renderFrame = (timeMs: number) => {
      if (!imgData || gridW === 0 || gridH === 0) return;

      const data = imgData.data;
      const cycle = ((timeMs % 8500) / 8500) * Math.PI * 2;
      const shimmerCycle = ((timeMs % 2800) / 2800) * Math.PI * 2;
      const breath = prefersReducedMotion ? 0 : 0.5 - 0.5 * Math.cos(cycle);
      const driftX = prefersReducedMotion ? 0 : 0.022 * Math.sin(cycle);
      const driftY = prefersReducedMotion ? 0 : -0.024 * breath;

      const sunX = (isMobile ? 0.17 : 0.19) + driftX * 0.65;
      const sunY = (isMobile ? 0.30 : 0.34) + driftY * 0.65;
      const aspect = gridW / gridH;

      // Precompute 3 layered mountain ridges across X
      const farRidge = new Float32Array(gridW);
      const midRidge = new Float32Array(gridW);
      const nearRidge = new Float32Array(gridW);

      for (let x = 0; x < gridW; x++) {
        const u = x / gridW;
        const shift = driftX * 0.45;
        farRidge[x] =
          0.59 -
          0.075 * Math.exp(-Math.pow((u - 0.08) * 2.5, 2)) +
          0.055 * (ridgeNoise1D(u * 4.2 + shift) - 0.5);

        midRidge[x] =
          0.70 -
          0.07 * Math.exp(-u * 2.8) +
          0.065 * (ridgeNoise1D(u * 3.4 + 11.2 + shift * 1.4) - 0.5);

        nearRidge[x] =
          0.82 -
          0.05 * Math.exp(-Math.pow((u - 0.72) * 2.2, 2)) +
          0.05 * (ridgeNoise1D(u * 2.6 + 24.5 + shift * 1.8) - 0.5);
      }

      for (let y = 0; y < gridH; y++) {
        const v = y / gridH;
        const bayerRow = BAYER_8X8[y & 7];

        let skyR = 0;
        let skyG = 0;
        let skyB = 0;

        if (v < 0.22) {
          const t = v / 0.22;
          skyR = lerp(234, 212, t);
          skyG = lerp(226, 176, t);
          skyB = lerp(206, 126, t);
        } else if (v < 0.45) {
          const t = (v - 0.22) / 0.23;
          skyR = lerp(212, 224, t);
          skyG = lerp(176, 114, t);
          skyB = lerp(126, 36, t);
        } else if (v < 0.7) {
          const t = (v - 0.45) / 0.25;
          skyR = lerp(224, 152, t);
          skyG = lerp(114, 56, t);
          skyB = lerp(36, 18, t);
        } else {
          const t = (v - 0.7) / 0.3;
          skyR = lerp(152, 64, t);
          skyG = lerp(56, 24, t);
          skyB = lerp(18, 10, t);
        }

        for (let x = 0; x < gridW; x++) {
          const u = x / gridW;

          const coolMask =
            smoothstep(0.18, 0.85, u) * (1 - smoothstep(0.15, 0.62, v));
          let r = lerp(skyR, skyR * 0.76, coolMask);
          let g = lerp(skyG, skyG * 0.81, coolMask);
          let b = lerp(skyB, Math.min(255, skyB * 0.94 + 14), coolMask);

          // Organic drifting cloud streaks
          if (v < 0.68) {
            const cloud = fbm2D(u * 4.8 + driftX * 5.2, v * 11.5 - 0.3);
            const cloudBand = smoothstep(0.42, 0.78, cloud) * (1 - smoothstep(0.42, 0.66, v));
            const cloudShade = smoothstep(0.2, 0.65, u);
            const cR = lerp(248, 158, cloudShade);
            const cG = lerp(205, 134, cloudShade);
            const cB = lerp(130, 114, cloudShade);
            r = lerp(r, cR, cloudBand * 0.36);
            g = lerp(g, cG, cloudBand * 0.36);
            b = lerp(b, cB, cloudBand * 0.36);
          }

          // Clear circular Sun disc + vibrant orange-amber corona + subtle animated rays
          const dx = (u - sunX) * aspect;
          const dy = v - sunY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ellipDist = Math.sqrt(dx * dx * 0.36 + dy * dy * 1.35);

          const angle = Math.atan2(dy, dx);
          const rayPulse = prefersReducedMotion
            ? 0
            : 0.5 + 0.5 * Math.sin(angle * 8 + shimmerCycle);
          const horizonScatter = Math.exp(-ellipDist * 2.0);
          const outerCorona = Math.exp(-dist * 4.5) * (0.9 + 0.16 * rayPulse);
          const sunRadius = isMobile ? 0.072 : 0.058;

          // Rich warm orange/amber halo (no white blowout so the circular sun pops sharply)
          r += horizonScatter * 54 + outerCorona * 62;
          g += horizonScatter * 22 + outerCorona * 32;
          b += horizonScatter * 3 + outerCorona * 4;

          const sunRing = 1 - smoothstep(sunRadius * 0.66, sunRadius * 1.32, dist);
          const sunCore = 1 - smoothstep(sunRadius * 0.36, sunRadius * 0.78, dist);

          r = lerp(r, 255, sunRing * 0.92);
          g = lerp(g, 214, sunRing * 0.92);
          b = lerp(b, 76, sunRing * 0.92);

          r = lerp(r, 255, sunCore);
          g = lerp(g, 253, sunCore);
          b = lerp(b, 228, sunCore);

          // Layered mountain silhouettes (Far -> Mid -> Near)
          const farH = farRidge[x];
          if (v > farH - 0.015) {
            const farAlpha = smoothstep(farH - 0.015, farH + 0.02, v);
            const farSunRim =
              Math.exp(-Math.abs(u - sunX) * 2.8) * (1 - smoothstep(farH, farH + 0.08, v));
            r = lerp(r, 86 + farSunRim * 52, farAlpha * 0.88);
            g = lerp(g, 38 + farSunRim * 24, farAlpha * 0.9);
            b = lerp(b, 16 + farSunRim * 6, farAlpha * 0.92);
          }

          const midH = midRidge[x];
          if (v > midH - 0.012) {
            const midAlpha = smoothstep(midH - 0.012, midH + 0.018, v);
            const valleyMist = Math.exp(-Math.abs(v - midH) * 28) * 14;
            r = lerp(r, 38 + valleyMist, midAlpha * 0.95);
            g = lerp(g, 16 + valleyMist * 0.5, midAlpha * 0.96);
            b = lerp(b, 8 + valleyMist * 0.25, midAlpha * 0.97);
          }

          const nearH = nearRidge[x];
          if (v > nearH - 0.012) {
            const nearAlpha = smoothstep(nearH - 0.012, nearH + 0.025, v);
            const depth = smoothstep(nearH, 0.98, v);
            r = lerp(r, lerp(18, 4, depth), nearAlpha);
            g = lerp(g, lerp(8, 3, depth), nearAlpha);
            b = lerp(b, lerp(5, 2, depth), nearAlpha);
          }

          // 8x8 Bayer ordered dithering with lively pixel shimmer
          const shimmer = prefersReducedMotion
            ? 0
            : 0.065 * Math.sin(shimmerCycle + u * 11 - v * 8) * (1 - sunCore);
          const bayer = bayerRow[x & 7] / 64 - 0.5 + shimmer;
          const qr = Math.round(clamp01(r / 255) * COLOR_STEPS + bayer) / COLOR_STEPS;
          const qg = Math.round(clamp01(g / 255) * COLOR_STEPS + bayer) / COLOR_STEPS;
          const qb = Math.round(clamp01(b / 255) * COLOR_STEPS + bayer) / COLOR_STEPS;

          const idx = (y * gridW + x) * 4;
          data[idx] = Math.round(clamp01(qr) * 255);
          data[idx + 1] = Math.round(clamp01(qg) * 255);
          data[idx + 2] = Math.round(clamp01(qb) * 255);
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);
    };

    syncSize();
    renderFrame(0);

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      renderFrame(performance.now());
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(container);

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!isVisible || prefersReducedMotion) return;
      if (now - lastRenderTime < FRAME_INTERVAL) return;
      lastRenderTime = now;
      renderFrame(now);
    };

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className="absolute inset-0 w-full h-full overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ imageRendering: 'pixelated' }}
      />
    </div>
  );
};

export default DitherBanner;
