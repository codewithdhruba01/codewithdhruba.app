// Mouse click, from Cue Sounds (sounds.cuedesign.space)
// Synthesized via Web Audio API with no external audio files or dependencies.

let nb: AudioBuffer | null = null;

function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

interface ToneOptions {
  f: number;
  f2?: number;
  glide?: number;
  type?: OscillatorType;
  peak?: number;
  attack?: number;
  decay?: number;
  detune?: number;
}

function tone(
  ctx: AudioContext,
  out: AudioNode,
  t: number,
  { f, f2, glide, type = 'sine', peak = 0.3, attack = 0.003, decay = 0.12, detune = 0 }: ToneOptions
) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.detune.value = detune;
  o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + (glide || decay));
  env(g, t, peak, attack, decay);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + attack + decay + 0.05);
  return o;
}

function noiseSrc(ctx: AudioContext) {
  if (!nb || nb.sampleRate !== ctx.sampleRate) {
    nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = nb.getChannelData(0);
    let s = 11;
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      s = (s * 16807) % 2147483647;
      const w = (s / 2147483647) * 2 - 1;
      last = (last + 0.04 * w) / 1.04;
      d[i] = w * 0.6 + last * 3;
    }
  }
  const n = ctx.createBufferSource();
  n.buffer = nb;
  return n;
}

interface NoiseOptions {
  freq?: number;
  freq2?: number;
  q?: number;
  type?: BiquadFilterType;
  peak?: number;
  attack?: number;
  decay?: number;
}

function noise(
  ctx: AudioContext,
  out: AudioNode,
  t: number,
  { freq = 3000, freq2, q = 1, type = 'bandpass', peak = 0.2, attack = 0.001, decay = 0.03 }: NoiseOptions
) {
  const n = noiseSrc(ctx);
  const fl = ctx.createBiquadFilter();
  const g = ctx.createGain();
  fl.type = type;
  fl.Q.value = q;
  fl.frequency.setValueAtTime(freq, t);
  if (freq2) fl.frequency.exponentialRampToValueAtTime(freq2, t + attack + decay);
  env(g, t, peak, attack, decay);
  n.connect(fl).connect(g).connect(out);
  n.start(t);
  n.stop(t + attack + decay + 0.05);
}

interface HitOptions {
  f?: number;
  q?: number;
  type?: BiquadFilterType;
  peak?: number;
  decay?: number;
  attack?: number;
  round?: boolean;
}

function hit(
  x: AudioContext,
  o: AudioNode,
  t: number,
  { f = 3000, q = 2, type = 'bandpass', peak = 0.4, decay = 0.01, attack = 0.0005, round = true }: HitOptions
) {
  noise(x, o, t, { freq: f, q, type, peak: peak * 0.8, attack, decay });
  // every click also gets a tiny round "tock" under it (a short sine an octave below the click)
  if (!round) return;
  const tf = Math.max(260, Math.min(2200, f * 0.5));
  tone(x, o, t, {
    f: tf * 1.12,
    f2: tf,
    glide: 0.02,
    peak: peak * 0.22,
    attack: 0.0015,
    decay: Math.max(0.025, decay * 3),
  });
}

const drip = (
  x: AudioContext,
  o: AudioNode,
  t: number,
  f1: number,
  f2: number,
  glide = 0.04,
  peak = 0.3,
  decay = 0.08
) => tone(x, o, t, { f: f1, f2, glide, peak, attack: 0.002, decay });

function body(
  x: AudioContext,
  o: AudioNode,
  t: number,
  f: number,
  parts: Array<[number, number, number]>,
  peak = 0.2
) {
  parts.forEach(([m, a, d]) =>
    tone(x, o, t, { f: f * m, peak: peak * a, attack: 0.0008, decay: d })
  );
}

type SoundOutput = GainNode & {
  wet: GainNode;
  vol: GainNode;
};

function chain(c: AudioContext): SoundOutput {
  const warm = c.createBiquadFilter();
  warm.type = 'lowshelf';
  warm.frequency.value = 220;
  warm.gain.value = 3;

  const tame = c.createBiquadFilter();
  tame.type = 'highshelf';
  tame.frequency.value = 4000;
  tame.gain.value = -10;

  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 7200;
  lp.Q.value = 0.5;

  const sat = c.createWaveShaper();
  const N = 1024;
  const cv = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const x = (i / (N - 1)) * 2 - 1;
    cv[i] = Math.tanh(x * 1.6) / Math.tanh(1.6);
  }
  sat.curve = cv;
  sat.oversample = '2x';

  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.ratio.value = 2.5;
  comp.attack.value = 0.004;
  comp.release.value = 0.12;

  const v = c.createGain();
  v.gain.value = 0.25;

  const dry = c.createGain();
  const mix = c.createGain();
  dry.connect(warm).connect(tame).connect(lp).connect(sat).connect(mix);

  // early reflections: the sound bounces once off a near wall on each side
  [
    [0.011, 0.7, 0.2],
    [0.019, -0.7, 0.16],
  ].forEach(([d, p, g]) => {
    const dl = c.createDelay(0.05);
    const gg = c.createGain();
    const pn = c.createStereoPanner();
    const f = c.createBiquadFilter();
    dl.delayTime.value = d;
    gg.gain.value = g;
    pn.pan.value = p;
    f.type = 'lowpass';
    f.frequency.value = 3500;
    sat.connect(dl).connect(f).connect(gg).connect(pn).connect(mix);
  });

  // the tail: a short soft room, generated here
  const verb = c.createConvolver();
  const sr = c.sampleRate;
  const len = Math.floor(sr * 1.1);
  const ir = c.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    let s = 3 + ch * 7;
    for (let i = 0; i < len; i++) {
      s = (s * 16807) % 2147483647;
      d[i] =
        ((s / 2147483647) * 2 - 1) *
        Math.pow(1 - i / len, 4) *
        (i < sr * 0.015 ? i / (sr * 0.015) : 1);
    }
  }
  verb.buffer = ir;

  const wet = c.createGain();
  wet.gain.value = 0.2;
  const dark = c.createBiquadFilter();
  dark.type = 'lowpass';
  dark.frequency.value = 3200;
  sat.connect(dark).connect(verb).connect(wet).connect(mix);
  mix.connect(comp).connect(v).connect(c.destination);

  return Object.assign(dry, { wet, vol: v });
}

type MaterialName = 'glass' | 'plastic';
type MaterialSpec = [number, number, number, number, (u: number, n: number, p: number) => number];
type FoleyStrike = [MaterialName, number, number?, number?];

function foley(x: AudioContext, o: AudioNode, t: number, strikes: FoleyStrike[], r = 1, seed = 1) {
  /*
   * foley(): modal material models and renderer adapted from jiggicons runtime (src/engine/library-sfx.mjs),
   * MIT License, Copyright (c) 2026 Adrian Abelarde.
   */
  const TAU = 2 * Math.PI;
  const rate = x.sampleRate;
  const modes = (u: number, list: Array<[number, number, number]>) => {
    let s = 0;
    for (const [hz, g, d] of list) s += g * Math.exp(-u / d) * Math.sin(TAU * hz * u);
    return s;
  };
  const M: Record<MaterialName, MaterialSpec> = {
    glass: [
      0.0012,
      0.55,
      0.4,
      0.55,
      (u, n, p) =>
        modes(u * p, [
          [1180, 0.5, 0.09],
          [1188, 0.2, 0.075],
          [2620, 0.12, 0.04],
        ]) +
        0.14 * n * Math.exp(-u / 0.0015),
    ],
    plastic: [
      0.001,
      0.65,
      0.12,
      0.95,
      (u, n, p) =>
        modes(u * p, [
          [660, 0.55, 0.022],
          [1190, 0.27, 0.013],
          [1880, 0.09, 0.007],
        ]) +
        0.36 * n * Math.exp(-u / 0.0025),
    ],
  };

  const end = Math.max(...strikes.map(([m, at]) => at + M[m][2]));
  const buf = x.createBuffer(1, Math.ceil((end + 0.06) * rate), rate);
  const d = buf.getChannelData(0);

  strikes.forEach(([m, at, v = 1, p = 1], k) => {
    const [attack, texture, tail, level, matVoice] = M[m];
    let st = (seed + 4821 * (k + 1)) >>> 0;
    const rand = () => {
      st = (st + 0x6d2b79f5) >>> 0;
      let z = st;
      z = Math.imul(z ^ (z >>> 15), z | 1);
      z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
      return (((z ^ (z >>> 14)) >>> 0) / 4294967296) * 2 - 1;
    };
    const pitch = Math.min(1.26, Math.max(0.8, Math.pow(p, 0.55))) * r;
    const a = Math.round(at * rate);
    const b = Math.min(d.length, a + Math.ceil(tail * rate));
    let c = 0;
    for (let i = a; i < b; i++) {
      const u = (i - a) / rate;
      c += texture * (rand() - c);
      d[i] +=
        v *
        level *
        (1 - Math.exp(-u / attack)) *
        matVoice(u, c, pitch) *
        Math.min(1, (b - i) / (0.015 * rate));
    }
  });

  const sm = Math.exp((-TAU * 6000) / rate);
  for (let pass = 0; pass < 2; pass++) {
    let q = 0;
    for (let i = 0; i < d.length; i++) {
      q = d[i] = d[i] * (1 - sm) + q * sm;
    }
  }

  const dry = d.slice();
  const dk = Math.exp((-TAU * 2500) / rate);
  for (const [ms, g] of [
    [9, 0.16],
    [15, 0.11],
    [23, 0.07],
    [31, 0.04],
  ]) {
    const off = Math.round((ms / 1000) * rate);
    let q = 0;
    for (let i = off; i < d.length; i++) {
      q = dry[i - off] * (1 - dk) + q * dk;
      d[i] += g * q;
    }
  }

  d[d.length - 1] = 0;
  const s = x.createBufferSource();
  s.buffer = buf;
  s.connect(o);
  s.start(t);
}

type Cue2Mat = 'glass' | 'crystal' | 'wood' | 'soft' | 'pixel';
type Cue2Step =
  | ['n', number, string | number, (string | number)?, number?, number?, number?]
  | ['k', number, number?, number?, number?]
  | ['b', number, number?, number?]
  | ['s', number, number, number?, number?, number?];

function cue2(
  x: AudioContext,
  o: AudioNode,
  t: number,
  steps: Cue2Step[],
  r = 1,
  mat: Cue2Mat = 'glass'
) {
  const M =
    {
      glass: { lp: 11500, wet: 0.1 },
      crystal: { lp: 12000, wet: 0.12 },
      wood: { lp: 7500, wet: 0.05 },
      soft: { lp: 6500, wet: 0.06 },
      pixel: { lp: 5200, wet: 0 },
    }[mat] || { lp: 9000, wet: 0.05 };
  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  const noteOffsets: Record<string, number> = {
    C: 0,
    D: 2,
    E: 4,
    F: 5,
    G: 7,
    A: 9,
    B: 11,
  };
  const hz = (n: string | number): number => {
    if (typeof n !== 'string') return n;
    const m = /^([A-G])(#?)(\d)$/.exec(n);
    if (!m) return 440;
    return (
      440 *
      Math.pow(
        2,
        (noteOffsets[m[1]] + (m[2] ? 1 : 0) + (+m[3] + 1) * 12 - 69) / 12
      )
    );
  };
  const snap = (f: number) => 440 * Math.pow(2, Math.round(12 * Math.log2(f / 440)) / 12);
  const filt = (type: BiquadFilterType, f: number, q = 0.7) => {
    const b = x.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    return b;
  };
  // the bus: high-pass, material low-pass, drive, soft clip
  const lim = x.createGain();
  lim.gain.value = 1.4;
  const clip = x.createWaveShaper();
  const cv = new Float32Array(1025);
  for (let i = 0; i < cv.length; i++) {
    const v = i / 512 - 1;
    const a = Math.abs(v);
    cv[i] = Math.sign(v) * (a < 0.65 ? a : 0.65 + 0.3 * Math.tanh((a - 0.65) / 0.3));
  }
  clip.curve = cv;
  clip.oversample = '2x';
  lim.connect(clip).connect(o);
  const hi = x.createGain();
  hi.connect(filt('highpass', 120, 0.6)).connect(filt('lowpass', M.lp, 0.5)).connect(lim);
  const lo = x.createGain();
  lo.connect(filt('highpass', 45, 0.6)).connect(filt('lowpass', 2400, 0.5)).connect(lim);
  if (M.wet) {
    const sr = x.sampleRate;
    const len = Math.floor(sr * 0.16);
    const ir = x.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sr * 0.03));
      [
        [0.006, 0.6],
        [0.011, -0.45],
        [0.019, 0.3],
        [0.029, -0.2],
      ].forEach(([s, g]) => {
        d[Math.floor(s * sr) + ch * 41] += g;
      });
    }
    const cv2 = x.createConvolver();
    cv2.buffer = ir;
    const send = x.createGain();
    send.gain.value = M.wet;
    hi.connect(filt('highpass', 450, 0.7)).connect(cv2).connect(send).connect(lim);
  }
  const cueNb = x.createBuffer(1, x.sampleRate, x.sampleRate);
  const nd = cueNb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const cueEnv = (dest: AudioNode, at: number, a: number, d: number, g: number) => {
    const e = x.createGain();
    e.gain.setValueAtTime(0, at);
    e.gain.linearRampToValueAtTime(g, at + a);
    e.gain.exponentialRampToValueAtTime(1e-4, at + a + d);
    e.gain.setValueAtTime(0, at + a + d + 0.002);
    e.connect(dest);
    return e;
  };
  const pan = (dest: AudioNode, p?: number) => {
    if (!p) return dest;
    const s = x.createStereoPanner();
    s.pan.value = clamp(p, -0.6, 0.6);
    s.connect(dest);
    return s;
  };
  const osc = (
    dest: AudioNode,
    at: number,
    {
      f,
      to,
      glide = 0.08,
      type = 'sine' as OscillatorType,
      a = 0.0012,
      d = 0.1,
      g = 0.3,
      drop = 0,
    }: {
      f: number;
      to?: number;
      glide?: number;
      type?: OscillatorType;
      a?: number;
      d?: number;
      g?: number;
      drop?: number;
    }
  ) => {
    if (f > 15000 || g <= 0) return;
    const v = x.createOscillator();
    v.type = type;
    if (drop) {
      v.frequency.setValueAtTime(f * (1 + drop), at);
      v.frequency.exponentialRampToValueAtTime(f, at + 0.012);
    } else {
      v.frequency.setValueAtTime(f, at);
    }
    if (to) v.frequency.exponentialRampToValueAtTime(to, at + Math.max(0.014, glide));
    v.connect(cueEnv(dest, at, a, d, g));
    v.start(at);
    v.stop(at + a + d + 0.01);
  };
  const burst = (
    dest: AudioNode,
    at: number,
    {
      f,
      q = 2,
      d = 0.004,
      g = 0.3,
      type = 'bandpass' as BiquadFilterType,
    }: {
      f: number;
      q?: number;
      d?: number;
      g?: number;
      type?: BiquadFilterType;
    }
  ) => {
    const s = x.createBufferSource();
    s.buffer = cueNb;
    s.connect(filt(type, clamp(f, 60, 16000), q)).connect(cueEnv(dest, at, 0.0004, d, g));
    s.start(at, Math.random() * 0.9);
    s.stop(at + d + 0.01);
  };
  const tick = (dest: AudioNode, at: number, f: number, g: number) => {
    if (mat === 'glass' || mat === 'crystal') {
      burst(dest, at, { f: clamp(f * 1.5, 3000, 8500), q: 2, d: 0.0025, g: g * 0.8 });
      osc(dest, at, { f: clamp(f * 1.2, 2000, 6500), d: 0.022, g: g * 0.4 });
    } else if (mat === 'wood') {
      burst(dest, at, { f: clamp(f * 0.6, 600, 2500), q: 1.6, d: 0.005, g: g * 1.1 });
      osc(dest, at, { f: clamp(f * 0.35, 300, 900), d: 0.02, g: g * 0.5 });
    } else if (mat === 'pixel') {
      osc(dest, at, {
        f: snap(clamp(f / 3, 500, 1400)),
        type: 'square',
        a: 0.0004,
        d: 0.012,
        g: g * 0.35,
      });
    } else {
      burst(dest, at, { f: clamp(f, 1200, 4000), q: 1.4, type: 'lowpass', d: 0.003, g: g * 0.6 });
    }
  };

  for (const s of steps) {
    const at = t + s[1];
    if (s[0] === 'n') {
      const [, , n, to, d = 0.15, g = 0.5, p = 0] = s;
      let f = hz(n) * r;
      let f2 = to ? hz(to) * r : 0;
      while (f < 170) {
        f *= 2;
        if (f2) f2 *= 2;
      }
      const dest = pan(hi, p);
      const gl = Math.min(d * 0.85, 0.12);
      if (mat === 'crystal') {
        const len = clamp(d * 0.6, 0.06, 0.26);
        [
          [1, 1, 1],
          [1.007, 0.45, 0.9],
          [2.76, 0.38, 0.45],
          [5.4, 0.16, 0.25],
          [8.93, 0.07, 0.14],
        ].forEach(([m, gg, dd]) =>
          osc(dest, at, {
            f: f * m,
            to: f2 ? f2 * m : undefined,
            glide: gl,
            a: 0.0008,
            d: Math.max(0.012, len * dd),
            g: g * gg * 0.5,
            drop: 0.006,
          })
        );
      } else if (mat === 'glass') {
        const len = clamp(d * 0.5, 0.045, 0.2);
        [
          [1, 1, 1],
          [2.76, 0.42, 0.42],
          [5.4, 0.2, 0.22],
          [8.93, 0.09, 0.12],
        ].forEach(([m, gg, dd]) =>
          osc(dest, at, {
            f: f * m,
            to: f2 ? f2 * m : undefined,
            glide: gl,
            a: 0.0008,
            d: Math.max(0.012, len * dd),
            g: g * gg * 0.55,
            drop: 0.008,
          })
        );
      } else if (mat === 'wood') {
        const len = clamp(d * 0.35, 0.03, 0.12);
        [
          [1, 1, 1],
          [2.57, 0.3, 0.35],
          [4.1, 0.1, 0.2],
        ].forEach(([m, gg, dd]) =>
          osc(dest, at, {
            f: f * m,
            to: f2 ? f2 * m : undefined,
            glide: gl,
            a: 0.001,
            d: Math.max(0.01, len * dd),
            g: g * gg * 0.6,
            drop: 0.015,
          })
        );
      } else if (mat === 'pixel') {
        const len = clamp(d * 0.4, 0.02, 0.08);
        osc(dest, at, {
          f: snap(f),
          to: f2 ? snap(f2) : undefined,
          glide: gl,
          type: 'square',
          a: 0.0005,
          d: len,
          g: g * 0.22,
        });
      } else {
        const len = clamp(d * 0.45, 0.035, 0.18);
        osc(dest, at, { f, to: f2 || undefined, glide: gl, a: 0.0012, d: len, g: g * 0.7, drop: 0.012 });
        osc(dest, at, {
          f: f * 2,
          to: f2 ? f2 * 2 : undefined,
          glide: gl,
          d: len * 0.35,
          g: g * 0.14,
        });
      }
      tick(dest, at, clamp(f * 4, 2400, 6000), g * 0.45);
    } else if (s[0] === 'k') {
      const [, , g = 0.4, f = 3200, p = 0] = s;
      tick(pan(hi, p), at, f * r, g * 2.2);
    } else if (s[0] === 'b') {
      const [, , g = 0.7, f = 90] = s;
      const c = clamp(f * r, 60, 240);
      osc(lo, at, { f: c * 2.2, to: c, glide: 0.03, a: 0.0008, d: mat === 'wood' ? 0.08 : 0.065, g: g * 0.8 });
      osc(lo, at, { f: c * 2.4, to: c * 2, glide: 0.02, a: 0.0006, d: 0.03, g: g * 0.28 });
      tick(hi, at, mat === 'glass' || mat === 'crystal' ? 3200 : 1800, g * 0.4);
    } else if (s[0] === 's') {
      const [, , f1, f2, d = 0.2, g = 0.3] = s;
      const a = f1 * r;
      const b = (f2 || f1) * r;
      const len = Math.min(d, 0.42);
      const bed = x.createBufferSource();
      bed.buffer = cueNb;
      bed.loop = true;
      const bf = filt('bandpass', clamp(a, 60, 16000), 1.2);
      bf.frequency.exponentialRampToValueAtTime(clamp(b, 60, 16000), at + len);
      const be = x.createGain();
      be.gain.setValueAtTime(0, at);
      be.gain.linearRampToValueAtTime(g * 0.25, at + len * 0.3);
      be.gain.exponentialRampToValueAtTime(1e-4, at + len);
      bed.connect(bf).connect(be).connect(hi);
      bed.start(at, Math.random() * 0.5);
      bed.stop(at + len + 0.01);
      const n = Math.max(3, Math.round(len / 0.03));
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const f = clamp(a * Math.pow(b / a, u), 700, 7000);
        const w = Math.pow(Math.sin(Math.PI * clamp(u * 0.85 + 0.12, 0, 1)), 0.8);
        burst(hi, at + u * len * 0.9, { f, q: 4, d: 0.0028, g: g * 0.4 * w });
        if (mat === 'glass' || mat === 'crystal') {
          osc(hi, at + u * len * 0.9, { f: f * 1.2, d: 0.008, g: g * 0.15 * w });
        }
      }
    }
  }
}

interface SoundDef {
  gain: number;
  play: (x: AudioContext, o: AudioNode, t: number, r: number) => void;
}

const SOUNDS: Record<
  'mouse-click' | 'search-tap' | 'loading-tick' | 'metric-up' | 'pop' | 'tiny-tick' | 'soft-thump' | 'like',
  SoundDef
> = {
  'mouse-click': {
    gain: 1.6,
    play: (x, o, t, _r) => {
      // tiny, soft, unobtrusive click
      hit(x, o, t, { type: 'highpass', f: 4800, q: 0.7, peak: 0.45, decay: 0.003 });
      hit(x, o, t + 0.085, { type: 'highpass', f: 5600, q: 0.7, peak: 0.16, decay: 0.002 });
    },
  },
  'search-tap': {
    gain: 0.974,
    play: (x, o, t, r) =>
      foley(
        x,
        o,
        t,
        [
          ['plastic', 0, 0.4, 1.1],
          ['glass', 0.004, 0.35, 1.1],
        ],
        r,
        401
      ),
  },
  'loading-tick': {
    gain: 3.2,
    play: (x, o, t, r) => {
      // a clock's escapement: two micro ticks fused, very quiet
      hit(x, o, t, { f: 3800 * r, q: 6, peak: 0.2, decay: 0.003, round: false });
      hit(x, o, t + 0.011, { f: 2400 * r, q: 6, peak: 0.16, decay: 0.004, round: false });
      body(x, o, t + 0.011, 1150 * r, [[1, 1, 0.04]], 0.07);
    },
  },
  'metric-up': {
    gain: 0.596,
    play: (x, o, t, r) =>
      cue2(
        x,
        o,
        t,
        [
          ['k', 0, 0.25, 3200],
          ['n', 0.01, 'D6', 'E6', 0.06, 0.34],
          ['n', 0.08, 'A6', 0, 0.22, 0.36],
        ],
        r,
        'glass'
      ),
  },
  pop: {
    gain: 0.734,
    play: (x, o, t, r) => {
      // a mouth pop, round and quick
      drip(x, o, t, 380 * r, 1100 * r, 0.025, 0.45, 0.05);
      hit(x, o, t, { type: 'lowpass', f: 1500, q: 1, peak: 0.2, decay: 0.006 });
    },
  },
  'tiny-tick': {
    gain: 3.0,
    play: (x, o, t, _r) => {
      // a watch tick, soft and delicate
      hit(x, o, t, { type: 'highpass', f: 6200, q: 0.7, peak: 0.25, decay: 0.0015 });
    },
  },
  'soft-thump': {
    gain: 0.643,
    play: (x, o, t, r) => {
      // a palm on a cushion: low, slow, sinking
      tone(x, o, t, { f: 140 * r, f2: 58, glide: 0.12, peak: 0.55, attack: 0.007, decay: 0.16 });
      noise(x, o, t, { type: 'lowpass', freq: 380, q: 0.7, peak: 0.22, attack: 0.006, decay: 0.06 });
    },
  },
  like: {
    gain: 0.897,
    play: (x, o, t, r) => {
      // pop-pop, the second bigger and higher: a little heart jump
      drip(x, o, t, 480 * r, 1000 * r, 0.03, 0.26, 0.05);
      drip(x, o, t + 0.075, 640 * r, 1500 * r, 0.035, 0.38, 0.08);
    },
  },
};

let ctx: AudioContext | undefined;
let out: SoundOutput | undefined;

function ready(): { ctx: AudioContext; out: SoundOutput } {
  if (!ctx || !out) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AudioCtx();
    out = chain(ctx);
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return { ctx, out };
}

function voice(
  x: AudioContext,
  o: AudioNode,
  t: number,
  s: SoundDef,
  { pitch = 0, volume = 0.9, pan = 0 } = {}
) {
  const g = x.createGain();
  g.gain.value = volume * s.gain;
  let n: AudioNode = g;
  if (pan && x.createStereoPanner) {
    const p = x.createStereoPanner();
    p.pan.value = pan;
    g.connect(p);
    n = p;
  }
  n.connect(o);
  s.play(x, g, t, Math.pow(2, pitch / 12));
}

const SOUND_STORAGE_KEY = 'sound_enabled';

export function getSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage errors
  }
}

export function playAudioFile(src: string, volume = 0.07): void {
  if (!getSoundEnabled()) return;
  try {
    const audio = new Audio(src);
    audio.volume = volume;
    audio.play().catch((err) => console.log('Audio play blocked or failed:', err));
  } catch {
    // Ignore audio errors when playback is unavailable or blocked
  }
}

function playSound(
  name: keyof typeof SOUNDS,
  { pitch = 0, volume = 0.25, space = 0.22 } = {}
) {
  if (!getSoundEnabled()) return;
  try {
    const { ctx: x, out: output } = ready();
    output.wet.gain.value = space;
    output.vol.gain.value = volume;
    voice(x, output, x.currentTime + 0.005, SOUNDS[name], { pitch, volume: 1 });
  } catch {
    // Ignore audio errors when Web Audio is unavailable or blocked
  }
}

export function mouseClick(opts?: { pitch?: number; volume?: number; space?: number }) {
  playSound('mouse-click', opts);
}

export function searchTap(opts?: { pitch?: number; volume?: number; space?: number }) {
  playSound('search-tap', opts);
}

export function loadingTick(opts?: { pitch?: number; volume?: number; space?: number }) {
  playSound('loading-tick', opts);
}

export function metricUp(opts?: { pitch?: number; volume?: number; space?: number }) {
  playSound('metric-up', opts);
}

export function pop(opts?: { pitch?: number; volume?: number; space?: number }) {
  playSound('pop', opts);
}

export function tinyTick(opts?: { pitch?: number; volume?: number; space?: number }) {
  playSound('tiny-tick', opts);
}

export function softThump(opts?: { pitch?: number; volume?: number; space?: number }) {
  playSound('soft-thump', opts);
}

export function like(opts?: { pitch?: number; volume?: number; space?: number }) {
  playSound('like', opts);
}
