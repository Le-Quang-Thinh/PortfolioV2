/**
 * Paints the homepage's anime skies into public/scene. Run it only to change the artwork:
 *   node scripts/paint-sky.mjs [dusk|night|dawn]
 * dusk is written as separate layers (sky, far clouds, near clouds) so the hero can move them.
 */
import sharp from "sharp";

const W = 1920, H = 1200; // logical size
const S = 2; // painted at 2x, then scaled down so cloud edges are smooth
const OUT = 2560;
const PW = W * S, PH = H * S;

const PRESETS = {
  dusk: {
    seed: 7, stars: 1100, sparkle: 0.8, starGain: [0.25, 0.9], moon: [1330, 255, 112],
    sky: ["#060a1c", "#0d1a3e", "#17305c", "#2f4a78", "#8b6d86", "#e09a7c", "#f3bd8c"], milky: 0.38,
    far: [["#2c4471", "#48598a", "#8a7596", "#d3978c", "#f8cda4"], "#d99a86"],
    near: [["#0a1330", "#142250", "#2a3d72", "#8b7090", "#f0b596"], "#1a2850"],
  },
  night: {
    seed: 58, stars: 150, sparkle: 9, starGain: [0.12, 0.25], moon: [2300, -150, 60],
    sky: ["#0a1330", "#0c1739", "#0f1f49", "#14285a", "#182c5e", "#142552", "#0a1330"], milky: 0.38,
    far: [["#14234f", "#1a2d60", "#233a72", "#33497f", "#4c5b8c"], "#0a1330"],
    near: [["#0a1330", "#0f1b42", "#17285a", "#263c72", "#5a6390"], "#0a1330"],
  },
  dawn: {
    seed: 23, stars: 90, sparkle: 0.8, starGain: [0.25, 0.9], moon: [960, 880, 105],
    sky: ["#1c3a66", "#3a679c", "#7da3c4", "#c3c3cc", "#f0c2a6", "#fbd9ac", "#ffe9c4"], milky: 0,
    far: [["#8397b8", "#a9b0c6", "#dcb9b4", "#f7d3b0", "#fff0d4"], "#fbdcb4"],
    near: [["#2b4775", "#45669a", "#8391b4", "#e6b5a4", "#ffe3bd"], "#c99c9c"],
  },
};
const SKY_STOPS = [0, 0.28, 0.5, 0.66, 0.8, 0.92, 1];
// [centre x, top y, half width, puffs]
const FAR = [[1040, 800, 520, 60], [600, 860, 420, 40], [1500, 760, 360, 46]];
const NEAR = [[130, 470, 330, 95], [1790, 430, 300, 95], [420, 790, 300, 50], [1480, 860, 260, 40]];

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

async function paint(name) {
  const P = PRESETS[name];
  let seed = P.seed;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const grid = new Float32Array(65536).map(() => rnd());
  const g = (p, q) => grid[((q & 255) << 8) | (p & 255)];
  const noise = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y);
    let a = x - i, b = y - j;
    a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
    return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b;
  };
  const fbm = (x, y, octaves) => {
    let s = 0, a = 0.5, t = 0;
    for (let k = 0; k < octaves; k++) { s += a * noise(x, y); t += a; a *= 0.5; x = x * 2.03 + 17; y = y * 2.03 + 31; }
    return s / t;
  };
  const [MX, MY, MR] = P.moon;
  const stops = P.sky.map(hex);

  const sky = new Float32Array(PW * PH * 3);
  for (let py = 0; py < PH; py++) for (let px = 0; px < PW; px++) {
    const x = px / S, y = py / S;
    const t = clamp(y / H + 0.05 * (fbm(x / 500, y / 160, 3) - 0.5));
    let k = 1; while (k < 6 && t > SKY_STOPS[k]) k++;
    let c = mix(stops[k - 1], stops[k], (t - SKY_STOPS[k - 1]) / (SKY_STOPS[k] - SKY_STOPS[k - 1]));
    if (P.milky) {
      const m = smooth(0.5, 0.78, fbm(x / 420 + y / 500, y / 300 - x / 600, 5)) * (1 - smooth(0.3, 0.62, y / H));
      c = mix(c, [61, 106, 168], m * P.milky);
    }
    const d = Math.max(0, Math.hypot(x - MX, y - MY) - MR);
    c = mix(c, [255, 176, 112], 0.62 * Math.exp(-d / 75) + 0.2 * Math.exp(-d / 300));
    if (d < 2) c = mix(c, mix([255, 240, 207], [255, 208, 146], smooth(0.42, 0.6, fbm(x / 60 + 9, y / 60, 4))), clamp(MR + 1 - Math.hypot(x - MX, y - MY)));
    sky.set(c, (py * PW + px) * 3);
  }
  const add = (x, y, c, a) => {
    if (x < 0 || y < 0 || x >= PW || y >= PH) return;
    const i = ((y | 0) * PW + (x | 0)) * 3;
    for (let k = 0; k < 3; k++) sky[i + k] = Math.min(255, sky[i + k] + c[k] * a);
  };
  for (let n = 0; n < P.stars; n++) {
    const x = rnd() * W, y = rnd() ** 1.6 * H * 0.62;
    if (Math.hypot(x - MX, y - MY) < MR + 60) continue;
    const b = rnd() ** 5, r = (0.7 + b * 2.1) * S, c = rnd() < 0.25 ? [255, 214, 170] : [205, 225, 255], R = 4 * S;
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) add(x * S + i, y * S + j, c, Math.exp(-(i * i + j * j) / (r * r)) * (P.starGain[0] + b * P.starGain[1]));
    if (b > P.sparkle) for (let k = -16 * S; k <= 16 * S; k++) for (let w = 0; w < S; w++) {
      const a = (1 - Math.abs(k) / (16 * S)) ** 2 * 0.7;
      add(x * S + k, y * S + w, c, a); add(x * S + w, y * S + k, c, a);
    }
  }

  // Clouds: heaps of spheres, lit from the moon in five flat tones.
  const wx = new Float32Array(PW * PH), wy = new Float32Array(PW * PH), tex = new Float32Array(PW * PH);
  for (let py = 0; py < PH; py++) for (let px = 0; px < PW; px++) {
    const i = py * PW + px, x = px / S, y = py / S;
    wx[i] = (fbm(x / 38, y / 38, 3) - 0.5) * 26;
    wy[i] = (fbm(x / 38 + 50, y / 38 + 80, 3) - 0.5) * 26;
    tex[i] = fbm(x / 26 + 7, y / 20 + 3, 3) - 0.5;
  }
  const heap = (list) => {
    const out = [];
    for (const [cx, top, width, count] of list) for (let n = 0; n < count; n++) {
      const t = rnd(), y = top + (H * 0.98 - top) * t, half = width * (0.28 + 0.72 * t ** 0.65), u = rnd() * 2 - 1;
      const x = cx + u * half, r = (48 + 78 * t ** 0.6) * (1 - 0.35 * Math.abs(u)) * (0.75 + rnd() * 0.5);
      const z = (1 - Math.abs(u)) * 90 + t * 160 + rnd() * 30, nx = u * 0.9, ny = -(1 - t) * 0.9;
      out.push({ x, y, r, z, nx, ny });
      for (let k = 0; k < 9; k++) {
        const a = -Math.PI * (rnd() * 1.25 - 0.12), q = r * (0.3 + rnd() * 0.34);
        const ax = x + Math.cos(a) * r * 0.88, ay = y + Math.sin(a) * r * 0.88;
        out.push({ x: ax, y: ay, r: q, z: z + r * 0.32 * rnd(), nx: nx * 0.5 + Math.cos(a) * 0.6, ny: ny * 0.5 + Math.sin(a) * 0.6 });
        if (q > 14) for (let s = 0; s < 3; s++) {
          const b = -Math.PI * rnd();
          out.push({ x: ax + Math.cos(b) * q * 0.9, y: ay + Math.sin(b) * q * 0.9, r: q * (0.3 + rnd() * 0.25), z: z + r * 0.3 * rnd(), nx: nx * 0.4 + Math.cos(b) * 0.6, ny: ny * 0.4 + Math.sin(b) * 0.6 });
        }
      }
    }
    return out;
  };
  const clouds = (puffs, [tones, haze]) => {
    const z = new Float32Array(PW * PH).fill(-1e9), N = new Float32Array(PW * PH * 3), out = Buffer.alloc(PW * PH * 4);
    for (const p of puffs) {
      const pad = p.r + 14, r2 = p.r * p.r, k = Math.min(1, p.r / 45);
      const x0 = Math.max(0, (p.x - pad) * S | 0), x1 = Math.min(PW - 1, (p.x + pad) * S | 0);
      const y0 = Math.max(0, (p.y - pad) * S | 0), y1 = Math.min(PH - 1, (p.y + pad) * S | 0);
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const i = y * PW + x, dx = x / S + wx[i] * k - p.x, dy = y / S + wy[i] * k - p.y, d = dx * dx + dy * dy;
        if (d >= r2) continue;
        const h = Math.sqrt(r2 - d), v = p.z + h;
        if (v > z[i]) {
          z[i] = v;
          N[i * 3] = 0.62 * dx / p.r + 0.38 * p.nx; N[i * 3 + 1] = 0.62 * dy / p.r + 0.38 * p.ny; N[i * 3 + 2] = 0.62 * h / p.r + 0.19;
        }
      }
    }
    const raw = Float32Array.from(N), tmp = new Float32Array(PW * PH), rad = 9 * S;
    const blur = () => {
      for (let c = 0; c < 3; c++) for (const vertical of [0, 1]) {
        const A = vertical ? PH : PW, B = vertical ? PW : PH;
        for (let b = 0; b < B; b++) {
          const id = vertical ? (a) => a * PW + b : (a) => b * PW + a;
          let s = 0, n = 0;
          for (let a = -rad; a < A; a++) {
            const e = a + rad, q = a - rad - 1;
            if (e < A) { const i = id(e); if (z[i] > -1e8) { s += vertical ? tmp[i] : N[i * 3 + c]; n++; } }
            if (q >= 0) { const i = id(q); if (z[i] > -1e8) { s -= vertical ? tmp[i] : N[i * 3 + c]; n--; } }
            if (a >= 0) { const i = id(a); if (z[i] > -1e8) { const m = n ? s / n : 0; if (vertical) N[i * 3 + c] = m; else tmp[i] = m; } }
          }
        }
      }
    };
    blur(); blur();
    const T = tones.map(hex), hz = hex(haze);
    for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
      const i = y * PW + x; if (z[i] < -1e8) continue;
      const n0 = N[i * 3] * 0.72 + raw[i * 3] * 0.28, n1 = N[i * 3 + 1] * 0.72 + raw[i * 3 + 1] * 0.28, n2 = N[i * 3 + 2] * 0.72 + raw[i * 3 + 2] * 0.28;
      const lx = MX - x / S, ly = MY - y / S - 60, lz = 230;
      const l = (n0 * lx + n1 * ly + n2 * lz) / Math.hypot(lx, ly, lz) / (Math.hypot(n0, n1, n2) || 1) + tex[i] * 0.3 - 0.12 + (Math.exp(-Math.hypot(lx, ly) / 900) - 0.5) * 0.35;
      let c = mix(T[0], T[1], smooth(-0.25, 0.05, l));
      c = mix(c, T[2], smooth(0.26, 0.42, l)); c = mix(c, T[3], smooth(0.56, 0.68, l)); c = mix(c, T[4], smooth(0.8, 0.9, l));
      c = mix(c, hz, smooth(0.62, 1, y / PH) * 0.8);
      out[i * 4] = c[0]; out[i * 4 + 1] = c[1]; out[i * 4 + 2] = c[2]; out[i * 4 + 3] = 255;
    }
    return out;
  };

  const far = clouds(heap(FAR), P.far), near = clouds(heap(NEAR), P.near);
  const skyBytes = Buffer.alloc(PW * PH * 3);
  for (let i = 0; i < skyBytes.length; i++) skyBytes[i] = Math.max(0, Math.min(255, sky[i] + (rnd() - 0.5) * 3));

  const raw3 = { raw: { width: PW, height: PH, channels: 3 } }, raw4 = { raw: { width: PW, height: PH, channels: 4 } };
  const save = (img, file) => img.webp({ quality: 86, alphaQuality: 90, effort: 5 }).toFile(`public/scene/${file}.webp`);
  if (name === "dusk") {
    await Promise.all([
      save(sharp(skyBytes, raw3).resize(OUT), "sky"),
      save(sharp(far, raw4).resize(OUT), "clouds-far"),
      save(sharp(near, raw4).resize(OUT), "clouds-near"),
    ]);
  } else {
    const flat = await sharp(skyBytes, raw3).composite([{ input: far, ...raw4 }, { input: near, ...raw4 }]).png({ compressionLevel: 1 }).toBuffer();
    await save(sharp(flat).resize(OUT), name);
  }
  console.log("painted", name);
}

for (const name of process.argv[2] ? [process.argv[2]] : Object.keys(PRESETS)) await paint(name);
