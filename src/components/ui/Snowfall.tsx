import { useEffect, useRef } from 'react';
import useThemeStore from '../../store/useThemeStore';

interface Flake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftAmplitude: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotationSpeed: number;
  variant: 0 | 1;
}

function createCrystalSprite(color: string, variant: 0 | 1): HTMLCanvasElement {
  const size = 64;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext('2d');
  if (!ctx) return sprite;

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.42;

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = variant === 0 ? 2.4 : 2.0;

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((i * Math.PI) / 3);

    // Main spoke
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.stroke();

    // Outer chevron branches
    const b1Y = -radius * 0.62;
    const b1Len = radius * 0.28;
    ctx.beginPath();
    ctx.moveTo(0, b1Y);
    ctx.lineTo(-b1Len * 0.75, b1Y - b1Len * 0.65);
    ctx.moveTo(0, b1Y);
    ctx.lineTo(b1Len * 0.75, b1Y - b1Len * 0.65);
    ctx.stroke();

    // Inner chevron branches
    const b2Y = -radius * 0.34;
    const b2Len = radius * 0.2;
    ctx.beginPath();
    ctx.moveTo(0, b2Y);
    ctx.lineTo(-b2Len * 0.75, b2Y - b2Len * 0.65);
    ctx.moveTo(0, b2Y);
    ctx.lineTo(b2Len * 0.75, b2Y - b2Len * 0.65);
    ctx.stroke();

    if (variant === 1) {
      // Delicate tip diamond / crosslet
      ctx.beginPath();
      ctx.arc(0, -radius * 0.96, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  return sprite;
}

const Snowfall = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Flake[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const flakeColor = theme === 'dark' ? '#FFFFFF' : '#94A3B8';
    const crystalSprites = [
      createCrystalSprite(flakeColor, 0),
      createCrystalSprite(flakeColor, 1),
    ];

    const createFlake = (randomY: boolean): Flake => {
      const isCrystal = Math.random() < 0.38;
      const size = isCrystal
        ? 10 + Math.random() * 13
        : 1.5 + Math.random() * 3.2;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -size - Math.random() * 40,
        size,
        speedY: isCrystal
          ? 0.45 + Math.random() * 0.65
          : 0.35 + Math.random() * 0.75,
        driftAmplitude: 0.18 + Math.random() * 0.35,
        driftFreq: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        opacity: isCrystal
          ? 0.25 + Math.random() * 0.58
          : 0.22 + Math.random() * 0.62,
        isCrystal,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        variant: Math.random() < 0.5 ? 0 : 1,
      };
    };

    const syncCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 36 : width < 1024 ? 52 : 68;
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 3);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        f.x += Math.sin(f.y * f.driftFreq + f.phase) * f.driftAmplitude * dt;
        f.rotation += f.rotationSpeed * dt;

        if (f.y > height + f.size + 10) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -f.size - 10) f.x = width + f.size;
        if (f.x > width + f.size + 10) f.x = -f.size;

        ctx.globalAlpha = theme === 'dark' ? f.opacity : f.opacity * 0.72;

        if (f.isCrystal) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.drawImage(
            crystalSprites[f.variant],
            -f.size / 2,
            -f.size / 2,
            f.size,
            f.size
          );
          ctx.restore();
        } else {
          ctx.fillStyle = flakeColor;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncCanvasSize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none select-none"
    />
  );
};

export default Snowfall;
