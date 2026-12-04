// Voxel world v2: dramatic terrain, track that follows the land, quadtree LOD tiles.
import * as THREE from 'three';
import { TRACK_WIDTH } from './data.js';
import { Simplex, hash2, smoothstep, lerp, clamp } from './noise.js';
import { fogU, fogPatch } from './fx.js';
import { pickStructure, buildStructure, emitStructureProxy, isMajorStructure, vkey, vdec } from './structures.js';

const DECOR_G = 6;               // grid for rocks, logs and shrubs
const TILE_N = 32;                // columns per tile edge (any LOD)

// ---------------------------------------------------------------- Track
export class Track {
  constructor(pts) {
    const n = pts.length, dense = [];
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      for (let k = 0; k < 16; k++) {
        const t = k / 16, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        dense.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      }
    }
    dense.push(dense[0]);
    const cum = [0];
    for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
    const Ltot = cum[cum.length - 1];
    const N = Math.floor(Ltot);
    this.N = N;
    const X = this.X = new Float32Array(N), Z = this.Z = new Float32Array(N);
    let j = 0;
    for (let i = 0; i < N; i++) {
      const s = (i / N) * Ltot;
      while (cum[j + 1] < s) j++;
      const t = (s - cum[j]) / Math.max(1e-6, cum[j + 1] - cum[j]);
      X[i] = lerp(dense[j][0], dense[j + 1][0], t);
      Z[i] = lerp(dense[j][1], dense[j + 1][1], t);
    }
    const TX = this.TX = new Float32Array(N), TZ = this.TZ = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = (i - 2 + N) % N, b = (i + 2) % N;
      const dx = X[b] - X[a], dz = Z[b] - Z[a], l = Math.hypot(dx, dz) || 1;
      TX[i] = dx / l; TZ[i] = dz / l;
    }
    this.H = new Float32Array(N);
    this._computeCurvature();
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    for (let i = 0; i < N; i++) { minX = Math.min(minX, X[i]); maxX = Math.max(maxX, X[i]); minZ = Math.min(minZ, Z[i]); maxZ = Math.max(maxZ, Z[i]); }
    this.bounds = { minX, maxX, minZ, maxZ };
    this._buildGrid();
    this.q = { d: 1e9, s: 0, i: 0, lat: 0, h: 0 };
    this._q2 = { d: 1e9, s: 0, i: 0, lat: 0, h: 0 };
  }
  // signed curvature, corner kerb masks (+lat / -lat), and rubbered-in racing line offset
  _computeCurvature() {
    const N = this.N, TX = this.TX, TZ = this.TZ;
    const raw = new Float32Array(N), K = this.K = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = (i - 4 + N) % N, b = (i + 4) % N;
      raw[i] = (TX[a] * TZ[b] - TZ[a] * TX[b]) * 0.125;
    }
    for (let i = 0; i < N; i++) {
      let s = 0;
      for (let k = -3; k <= 3; k++) s += raw[(i + k + N) % N];
      K[i] = s / 7;
    }
    const kerbP = this.kerbP = new Uint8Array(N);
    const kerbM = this.kerbM = new Uint8Array(N);
    const TH = 0.0048;
    for (let i = 0; i < N; i++) {
      const kv = K[i];
      if (kv > TH) {
        // curving toward +lat: inside apex on +lat, exit kerb on -lat
        for (let k = -8; k <= 10; k++) kerbP[(i + k + N) % N] = 1;
        for (let k = 2; k <= 24; k++) kerbM[(i + k + N) % N] = 1;
      } else if (kv < -TH) {
        for (let k = -8; k <= 10; k++) kerbM[(i + k + N) % N] = 1;
        for (let k = 2; k <= 24; k++) kerbP[(i + k + N) % N] = 1;
      }
    }
    // smooth lateral racing-line offset (-1..+1 of half-width) for rubbered-in asphalt groove
    const rl = new Float32Array(N), rl2 = this.raceLat = new Float32Array(N);
    for (let i = 0; i < N; i++) rl[i] = clamp(K[i] * 78, -0.72, 0.72);
    for (let i = 0; i < N; i++) {
      let s = 0;
      for (let k = -8; k <= 8; k++) s += rl[(i + k + N) % N];
      rl2[i] = s / 17;
    }
  }
  // heights from a sampler, smoothed + grade-limited
  setHeights(sample, minH, maxGrade = 0.085, maxH = Infinity) {
    const N = this.N, raw = new Float32Array(N);
    for (let i = 0; i < N; i++) raw[i] = sample(this.X[i], this.Z[i], i);
    const blur = (src, sig) => {
      const r = Math.ceil(sig * 2.5), ker = [];
      let sum = 0;
      for (let k = -r; k <= r; k++) { const w = Math.exp(-0.5 * (k / sig) ** 2); ker.push(w); sum += w; }
      const out = new Float32Array(N);
      for (let i = 0; i < N; i++) { let a = 0; for (let k = -r; k <= r; k++) a += src[(i + k + N) % N] * ker[k + r]; out[i] = a / sum; }
      return out;
    };
    const h0 = blur(raw, 28);
    // Solve on a coarse 8 m grid: follow the land, but limit grade and vertical curvature so
    // crests never unload an F1 car (|k| <= KMAX means < 1 g of lift even near 320 km/h).
    const D = 8, M = Math.floor(N / D), KMAX = 0.0011 * D * D, G = maxGrade * D;
    const c = new Float32Array(M), tgt = new Float32Array(M);
    for (let j = 0; j < M; j++) { tgt[j] = clamp(h0[Math.floor(j * N / M)], minH, maxH); c[j] = tgt[j]; }
    for (let it = 0; it < 900; it++) {
      // pull gently toward the land so the solution keeps its relief
      if (it < 600) for (let j = 0; j < M; j++) c[j] += (tgt[j] - c[j]) * 0.02;
      for (let j = 0; j < M; j++) {
        const a = c[(j - 1 + M) % M], b = c[(j + 1) % M];
        const cv = a - 2 * c[j] + b;
        if (cv > KMAX) c[j] += (cv - KMAX) / 2;
        else if (cv < -KMAX) c[j] += (cv + KMAX) / 2;
      }
      for (let j = 1; j < M * 2; j++) { const a = c[(j - 1) % M], k = j % M; c[k] = clamp(c[k], a - G, a + G); }
      for (let j = M * 2; j > 0; j--) { const a = c[(j + 1) % M], k = j % M; c[k] = clamp(c[k], a - G, a + G); }
      for (let j = 0; j < M; j++) c[j] = clamp(c[j], minH, maxH);
    }
    // back to 1 m with Catmull-Rom, then a light blur to remove any kink
    let h = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const f = i * M / N, j = Math.floor(f), t = f - j;
      const p0 = c[(j - 1 + M) % M], p1 = c[j % M], p2 = c[(j + 1) % M], p3 = c[(j + 2) % M];
      h[i] = 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
    }
    h = blur(h, 6);
    if (maxH < Infinity) for (let i = 0; i < N; i++) h[i] = clamp(h[i], minH, maxH);
    this.H.set(h);
  }
  _buildGrid() {
    const G = 4, M = 360, R = 340, R2 = 48 * 48;
    const b = this.bounds, N = this.N;
    this.gx0 = Math.floor(b.minX - M); this.gz0 = Math.floor(b.minZ - M);
    this.gw = Math.ceil((b.maxX - b.minX + 2 * M) / G); this.gh = Math.ceil((b.maxZ - b.minZ + 2 * M) / G);
    const sz = this.gw * this.gh;
    const idx = this.gIdx = new Int32Array(sz).fill(-1);
    const idx2 = this.gIdx2 = new Int32Array(sz).fill(-1);
    const dist = this.gDist = new Float32Array(sz).fill(1e18);
    const dist2 = new Float32Array(sz).fill(1e18);
    const rc = Math.ceil(R / G);
    const nonAdj = (a, c) => { const d = Math.abs(a - c); return Math.min(d, N - d) > 36; };
    for (let i = 0; i < N; i += 2) {
      const x = this.X[i], z = this.Z[i];
      const cx = Math.floor((x - this.gx0) / G), cz = Math.floor((z - this.gz0) / G);
      for (let dz = -rc; dz <= rc; dz++) {
        const zz = cz + dz; if (zz < 0 || zz >= this.gh) continue;
        const wz = this.gz0 + (zz + 0.5) * G - z, wz2 = wz * wz;
        if (wz2 > R * R) continue;
        for (let dx = -rc; dx <= rc; dx++) {
          const xx = cx + dx; if (xx < 0 || xx >= this.gw) continue;
          const wx = this.gx0 + (xx + 0.5) * G - x;
          const d2 = wx * wx + wz2;
          const k = zz * this.gw + xx;
          if (d2 < dist[k]) {
            const prev = idx[k];
            if (prev >= 0 && dist[k] < R2 && nonAdj(i, prev) && dist[k] < dist2[k]) {
              dist2[k] = dist[k]; idx2[k] = prev;
            }
            dist[k] = d2; idx[k] = i;
          } else if (d2 < R2 && d2 < dist2[k] && idx[k] >= 0 && nonAdj(i, idx[k])) {
            dist2[k] = d2; idx2[k] = i;
          }
        }
      }
    }
    this.G = G;
  }
  // figure-8 circuits: the two passes over the crossing; near() must pick the right one
  setCrossing(iLow, iUp, R) {
    this.cross = { iLow, iUp, R, x: (this.X[iLow] + this.X[iUp]) / 2, z: (this.Z[iLow] + this.Z[iUp]) / 2 };
    this.qa = { d: 1e9, s: 0, i: 0, lat: 0, h: 0 }; this.qb = { d: 1e9, s: 0, i: 0, lat: 0, h: 0 };
    this.hint = null;
  }
  _nearWin(x, z, i0, out) {
    const N = this.N, X = this.X, Z = this.Z;
    let best = 1e18, bi = i0;
    for (let k = -200; k <= 200; k++) { const i = (i0 + k + N) % N, dx = x - X[i], dz = z - Z[i], d2 = dx * dx + dz * dz; if (d2 < best) { best = d2; bi = i; } }
    return this._proj(x, z, bi, out);
  }
  _nearAround(x, z, i0, out) {
    const N = this.N, X = this.X, Z = this.Z;
    let best = 1e18, bi = i0;
    for (let k = -10; k <= 10; k++) {
      const i = (i0 + k + N) % N;
      const dx = x - X[i], dz = z - Z[i], d2 = dx * dx + dz * dz;
      if (d2 < best) { best = d2; bi = i; }
    }
    return this._proj(x, z, bi, out);
  }
  // useHint: the car's own queries follow the pass it is on; terrain prefers the lower road
  near(x, z, useHint = true) {
    const c = this.cross;
    if (c) {
      const cdx = x - c.x, cdz = z - c.z;
      if (cdx * cdx + cdz * cdz < 85 * 85) {
        const a = this._nearWin(x, z, c.iLow, this.qa), b = this._nearWin(x, z, c.iUp, this.qb);
        let pick;
        if (useHint && this.hint != null) {
          const N = this.N, da = Math.min(Math.abs(a.s - this.hint), N - Math.abs(a.s - this.hint)), db = Math.min(Math.abs(b.s - this.hint), N - Math.abs(b.s - this.hint));
          pick = da <= db ? a : b;
        } else pick = a.d < c.R ? a : b.d < a.d ? b : a;
        const q = this.q; q.d = pick.d; q.s = pick.s; q.i = pick.i; q.lat = pick.lat; q.h = pick.h;
        return q;
      }
    }
    return this._near(x, z, useHint);
  }
  _near(x, z, useHint = false) {
    const q = this.q;
    const cx = Math.floor((x - this.gx0) / this.G), cz = Math.floor((z - this.gz0) / this.G);
    if (cx < 0 || cz < 0 || cx >= this.gw || cz >= this.gh) { q.d = 1e9; q.s = 0; q.i = 0; q.lat = 0; return q; }
    const k0 = cz * this.gw + cx;
    const i0 = this.gIdx[k0];
    if (i0 < 0) { q.d = 1e9; q.s = 0; q.i = 0; q.lat = 0; return q; }
    const N = this.N, X = this.X, Z = this.Z;
    if (this.gDist[k0] > 60 * 60) { // far: coarse answer is enough
      q.d = Math.hypot(x - X[i0], z - Z[i0]); q.s = i0; q.i = i0; q.h = this.H[i0]; q.lat = 0;
      return q;
    }
    this._nearAround(x, z, i0, q);
    const i2 = this.gIdx2[k0];
    if (i2 >= 0) {
      const q2 = this._nearAround(x, z, i2, this._q2);
      let use2 = q2.d < q.d;
      if (useHint && this.hint != null && q.d < 14 && q2.d < 14) {
        const d1 = Math.min(Math.abs(q.s - this.hint), N - Math.abs(q.s - this.hint));
        const d2 = Math.min(Math.abs(q2.s - this.hint), N - Math.abs(q2.s - this.hint));
        use2 = d2 < d1;
      }
      if (use2) { q.d = q2.d; q.s = q2.s; q.i = q2.i; q.lat = q2.lat; q.h = q2.h; }
    }
    return q;
  }
  _proj(x, z, bi, q) {
    const N = this.N, X = this.X, Z = this.Z;
    const i1 = (bi + 1) % N, im = (bi - 1 + N) % N;
    let s, px, pz;
    let ax = X[i1] - X[bi], az = Z[i1] - Z[bi];
    let t = ((x - X[bi]) * ax + (z - Z[bi]) * az) / (ax * ax + az * az || 1);
    if (t < 0) {
      ax = X[bi] - X[im]; az = Z[bi] - Z[im];
      t = clamp(((x - X[im]) * ax + (z - Z[im]) * az) / (ax * ax + az * az || 1), 0, 1);
      px = X[im] + ax * t; pz = Z[im] + az * t; s = bi - 1 + t;
    } else { t = Math.min(t, 1); px = X[bi] + ax * t; pz = Z[bi] + az * t; s = bi + t; }
    if (s < 0) s += N;
    const dx = x - px, dz = z - pz;
    q.d = Math.hypot(dx, dz);
    q.lat = (ax * dz - az * dx) > 0 ? q.d : -q.d;
    q.s = s; q.i = bi;
    q.h = this.hAt(s);
    return q;
  }
  hAt(s) {
    const N = this.N; s = ((s % N) + N) % N;
    const i = Math.floor(s), f = s - i;
    return lerp(this.H[i], this.H[(i + 1) % N], f);
  }
}

// ---------------------------------------------------------------- Block textures / materials
export function makeBlockTexture(img, count) {
  const c = document.createElement('canvas');
  c.width = 16; c.height = 16 * count;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0);
  const src = g.getImageData(0, 0, 16, 16 * count).data;
  const data = new Uint8Array(16 * 16 * 4 * count);
  for (let l = 0; l < count; l++) for (let y = 0; y < 16; y++) {
    const sy = l * 16 + (15 - y);
    for (let x = 0; x < 16; x++) {
      const si = (sy * 16 + x) * 4, di = ((l * 16 + y) * 16 + x) * 4;
      data[di] = src[si]; data[di + 1] = src[si + 1]; data[di + 2] = src[si + 2]; data[di + 3] = src[si + 3];
    }
  }
  const tex = new THREE.DataArrayTexture(data, 16, 16, count);
  tex.format = THREE.RGBAFormat; tex.type = THREE.UnsignedByteType;
  tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true; tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// "RTX" material data per texel: tangent-space normal (from a height = luminance Sobel) and roughness.
export function makePbrTexture(img, A) {
  const count = Object.keys(A).length;
  const c = document.createElement('canvas');
  c.width = 16; c.height = 16 * count;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0);
  const src = g.getImageData(0, 0, 16, 16 * count).data;
  const names = []; for (const k in A) names[A[k]] = k;
  const R = (n) => {
    if (/ice/.test(n)) return [0.06, 0.6];
    if (n === 'glass') return [0.05, 0.3];
    if (n === 'amethyst' || n === 'amethyst_cluster') return [0.09, 1.9];
    if (n === 'soul_lantern' || n === 'soul_fire' || n === 'lantern' || n === 'sea_lantern') return [0.14, 1.2];
    if (n === 'obsidian' || n === 'gilded_blackstone') return [0.16, 1.5];
    if (n === 'blackstone' || n === 'magma') return [0.48, 1.8];
    if (n === 'prismarine_bricks' || n === 'prismarine' || n === 'dark_prismarine') return [0.34, 1.5];
    if (n === 'coral_red' || n === 'coral_pink' || n === 'coral_blue' || n === 'coral_yellow' || n === 'coral_purple') return [0.64, 1.9];
    if (n === 'turtle_shell' || n === 'dolphin_skin' || n === 'clownfish') return [0.36, 1.0];
    if (n === 'chest_front') return [0.54, 1.8];
    if (n === 'chain') return [0.28, 1.4];
    if (n === 'weeping_vines' || n === 'sea_pickle' || n === 'bubbles') return [0.46, 1.1];
    if (n === 'calcite') return [0.34, 1.1];
    if (n === 'sculk' || n === 'sculk_catalyst') return [0.42, 1.5];
    if (/deepslate|tuff/.test(n)) return [0.50, 1.7];
    if (/dripstone/.test(n)) return [0.70, 1.6];
    if (n === 'glow_berries') return [0.52, 1.2];
    if (n === 'azalea_leaves') return [0.52, 1.6];
    if (/_block|brick/.test(n)) return [0.38, 1.6];
    if (/stone|cobble|basalt|netherrack|permafrost/.test(n)) return [0.6, 1.7];
    if (/wool/.test(n)) return [0.95, 0.8];
    if (/snow/.test(n)) return [0.42, 0.9];
    if (/leaves|needles|wart|vine|cactus/.test(n)) return [0.5, 1.8];
    if (/grass|litter|nylium|lily|moss/.test(n)) return [0.7, 1.3];
    if (/sand|gravel|dirt|clay|soil/.test(n)) return [0.92, 0.5];
    if (/tree|planks|stem|pine|aspen|acacia/.test(n)) return [0.62, 2.2];
    if (/^p_/.test(n)) return [0.6, 0.6];
    return [0.65, 1.5];
  };
  const data = new Uint8Array(16 * 16 * 4 * count);
  for (let l = 0; l < count; l++) {
    const [rough, bump] = R(names[l] || '');
    const lum = new Float32Array(256);
    let mean = 0;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const si = ((l * 16 + y) * 16 + x) * 4;
      lum[y * 16 + x] = (src[si] * 0.3 + src[si + 1] * 0.59 + src[si + 2] * 0.11) / 255; mean += lum[y * 16 + x];
    }
    mean /= 256;
    const L = (x, y) => lum[((y + 16) % 16) * 16 + ((x + 16) % 16)];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      // image row y is texture row 15-y (texture is flipped in makeBlockTexture)
      const gx = (L(x + 1, y - 1) + 2 * L(x + 1, y) + L(x + 1, y + 1)) - (L(x - 1, y - 1) + 2 * L(x - 1, y) + L(x - 1, y + 1));
      const gy = (L(x - 1, y + 1) + 2 * L(x, y + 1) + L(x + 1, y + 1)) - (L(x - 1, y - 1) + 2 * L(x, y - 1) + L(x + 1, y - 1));
      let nx = -gx * bump, ny = gy * bump;
      const nl = Math.hypot(nx, ny, 1); nx /= nl; ny /= nl;
      const r = clamp(rough - (L(x, y) - mean) * 0.6, 0.03, 1);
      const di = ((l * 16 + (15 - y)) * 16 + x) * 4;
      data[di] = Math.round((nx * 0.5 + 0.5) * 255); data[di + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[di + 2] = Math.round(r * 255); data[di + 3] = 255;
    }
  }
  const tex = new THREE.DataArrayTexture(data, 16, 16, count);
  tex.format = THREE.RGBAFormat; tex.type = THREE.UnsignedByteType;
  tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.generateMipmaps = true; tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export const sharedUniforms = { uTime: { value: 0 }, uBump: { value: 0.7 }, uDeepDark: { value: 0 } };

// Physically based block material (the "RTX" look): per-texel normals and roughness, GGX sun
// highlights, sky reflections from the environment map, leaf translucency.
export function makePbrBlockMaterial(tex, pbr, A, opts = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, alphaTest: opts.alphaTest ?? 0.5, side: opts.side || THREE.FrontSide, metalness: 0, roughness: 0.7 });
  const wave = [A.leaves, A.jungleleaves, A.pine_needles, A.aspen_leaves, A.acacia_leaves, A.vine, A.cherry_leaves, A.darkoak_leaves, ...(A.glow_berries != null ? [A.glow_berries] : []), ...(A.azalea_leaves != null ? [A.azalea_leaves] : []), ...(A.weeping_vines != null ? [A.weeping_vines] : []), ...(A.bubbles != null ? [A.bubbles] : [])];
  const plants = Object.keys(A).filter((k) => k.startsWith('p_')).map((k) => A[k]);
  const leafy = [...wave, A.leaves_o, A.jungleleaves_o, A.pine_needles_o, A.aspen_leaves_o, A.acacia_leaves_o, A.cherry_leaves_o, A.darkoak_leaves_o, ...plants];
  const emisAlways = [A.glowstone, A.shroomlight, A.lava, A.magma, A.lantern, A.sea_lantern, A.sea_pickle, A.bubbles, A.sculk, A.sculk_catalyst, A.glow_berries, A.soul_lantern, A.soul_fire, A.amethyst, A.amethyst_cluster].filter((v) => v != null);
  const emisDeep = [A.blue_ice, A.warped_wart, A.warped_nylium, A.prismarine, A.coral_blue, A.coral_yellow, A.coral_pink, A.coral_purple, A.moss].filter((v) => v != null);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.tArr = { value: tex };
    sh.uniforms.tPbr = { value: pbr };
    sh.uniforms.uTime = sharedUniforms.uTime;
    sh.uniforms.uBump = sharedUniforms.uBump;
    sh.uniforms.uDeepDark = sharedUniforms.uDeepDark;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float tl;\nvarying vec2 vTUV;\nvarying float vTL;\nvarying vec3 vWN;\nvarying float vLeafy;\nvarying float vEmis;\nuniform float uTime, uDeepDark;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvTUV = uv; vTL = tl; vWN = normal;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          float L = floor(tl + 0.5);
          vec4 wp = modelMatrix * vec4(transformed, 1.0);
          float w = 0.0;
          ${wave.map((v) => `if (abs(L - ${v}.0) < 0.5) w = 0.06;`).join('\n')}
          ${plants.map((v) => `if (abs(L - ${v}.0) < 0.5) w = 0.13 * fract(transformed.y + 0.001);`).join('\n')}
          if (w > 0.0) {
            float ph = wp.x * 0.37 + wp.z * 0.23;
            transformed.x += w * sin(uTime * 1.7 + ph) + w * 0.4 * sin(uTime * 3.1 + ph * 2.0);
            transformed.z += w * cos(uTime * 1.3 + ph * 1.3);
          }
          // Hoist per-tile leafy & emissive flags to vertex shader (eliminates 60+ per-pixel fragment branches!)
          float lf = 0.0;
          ${leafy.map((v) => `if (abs(L - ${v}.0) < 0.5) lf = 1.0;`).join('\n')}
          if (abs(L - ${A.cherry_leaves}.0) < 0.5 || abs(L - ${A.cherry_leaves_o}.0) < 0.5) lf = 2.0;
          vLeafy = lf;
          float em = 0.0;
          ${emisAlways.map((v) => `if (abs(L - ${v}.0) < 0.5) em = 1.0;`).join('\n')}
          if (em < 0.5 && uDeepDark > 0.5) {
            ${emisDeep.map((v) => `if (abs(L - ${v}.0) < 0.5) em = 1.0;`).join('\n')}
          }
          vEmis = em;
        }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nprecision highp sampler2DArray;\nuniform sampler2DArray tArr, tPbr;\nuniform float uBump, uTime, uDeepDark;\nvarying vec2 vTUV;\nvarying float vTL;\nvarying vec3 vWN;\nvarying float vLeafy;\nvarying float vEmis;')
      .replace('#include <map_fragment>', `
        float L = floor(vTL + 0.5);
        vec2 tdx = dFdx(vTUV), tdy = dFdy(vTUV);
        vec4 texel = textureGrad(tArr, vec3(fract(vTUV), L), tdx, tdy);
        vec4 pbrT = textureGrad(tPbr, vec3(fract(vTUV), L), tdx, tdy);
        diffuseColor *= texel;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = pbrT.b;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          vec3 wn = normalize(vWN);
          vec3 T, Bt;
          if (abs(wn.y) > 0.5) { T = vec3(1.0, 0.0, 0.0); Bt = vec3(0.0, 0.0, 1.0); }
          else if (abs(wn.x) > 0.5) { T = vec3(0.0, 0.0, 1.0); Bt = vec3(0.0, 1.0, 0.0); }
          else { T = vec3(1.0, 0.0, 0.0); Bt = vec3(0.0, 1.0, 0.0); }
          vec2 nt = (pbrT.rg * 2.0 - 1.0) * uBump;
          vec3 pn = normalize(wn + T * nt.x + Bt * nt.y);
          normal = normalize((viewMatrix * vec4(pn, 0.0)).xyz);
        }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if (vEmis > 0.5) {
        if (abs(L - ${A.glowstone}.0) < 0.5 || abs(L - ${A.shroomlight}.0) < 0.5) totalEmissiveRadiance += texel.rgb * (uDeepDark > 0.5 ? vec3(1.65, 0.96, 0.32) * 1.55 : vec3(1.12, 0.92, 0.66) * 1.72);
        else if (abs(L - ${A.lava}.0) < 0.5) totalEmissiveRadiance += texel.rgb * (uDeepDark > 0.5 ? 2.4 : 3.2);
        ${A.magma != null ? `else if (abs(L - ${A.magma}.0) < 0.5) {
          float crack = smoothstep(0.28, 0.72, texel.r - texel.b * 0.65);
          float pulse = 0.86 + 0.18 * sin(uTime * 2.6 + vTUV.x * 4.0);
          totalEmissiveRadiance += texel.rgb * crack * vec3(2.4, 1.45, 0.55) * pulse;
        }` : ''}
        ${A.lantern != null ? `else if (abs(L - ${A.lantern}.0) < 0.5) {
          float flame = smoothstep(0.30, 0.68, texel.r - texel.b * 0.45);
          totalEmissiveRadiance += texel.rgb * flame * vec3(2.4, 1.75, 0.65);
        }` : ''}
        ${A.sea_lantern != null ? `else if (abs(L - ${A.sea_lantern}.0) < 0.5) {
          float core = smoothstep(0.58, 0.92, texel.g);
          totalEmissiveRadiance += texel.rgb * (0.85 + core * 1.35) * vec3(0.75, 1.35, 1.42);
        }` : ''}
        ${A.sea_pickle != null ? `else if (abs(L - ${A.sea_pickle}.0) < 0.5) {
          float tip = smoothstep(0.52, 0.85, texel.g) * smoothstep(0.42, 0.80, texel.r);
          totalEmissiveRadiance += texel.rgb * tip * vec3(1.65, 1.95, 0.75);
        }` : ''}
        ${A.bubbles != null ? `else if (abs(L - ${A.bubbles}.0) < 0.5) {
          totalEmissiveRadiance += texel.rgb * vec3(0.45, 0.82, 0.95) * 0.65;
        }` : ''}
        ${A.sculk != null ? `else if (abs(L - ${A.sculk}.0) < 0.5) {
          float cyanSpeck = smoothstep(0.14, 0.46, texel.b - texel.r * 0.85);
          float spPulse = 0.86 + 0.18 * sin(uTime * 2.2 + vTUV.x * 3.0);
          totalEmissiveRadiance += texel.rgb * cyanSpeck * (uDeepDark > 0.5 ? vec3(0.08, 2.45, 3.05) : vec3(0.28, 1.35, 1.55)) * spPulse;
        }` : ''}
        ${A.sculk_catalyst != null ? `else if (abs(L - ${A.sculk_catalyst}.0) < 0.5) {
          float cyanSpeck = smoothstep(0.14, 0.46, texel.b - texel.r * 0.85);
          float paleGlow = smoothstep(0.46, 0.82, min(texel.g, texel.b));
          float spPulse = 0.88 + 0.16 * sin(uTime * 2.0);
          totalEmissiveRadiance += texel.rgb * max(cyanSpeck, paleGlow * 0.85) * (uDeepDark > 0.5 ? vec3(0.32, 2.05, 2.45) : vec3(0.30, 1.40, 1.60)) * spPulse;
        }` : ''}
        ${A.glow_berries != null ? `else if (abs(L - ${A.glow_berries}.0) < 0.5) {
          float berry = smoothstep(0.20, 0.52, texel.r - texel.b * 0.90) * smoothstep(0.44, 0.82, texel.r);
          float gPulse = 0.92 + 0.12 * sin(uTime * 1.9 + vTUV.y * 4.0);
          totalEmissiveRadiance += texel.rgb * berry * vec3(3.15, 1.48, 0.18) * gPulse + texel.rgb * (1.0 - berry) * vec3(0.03, 0.05, 0.01);
        }` : ''}
        ${A.soul_lantern != null ? `else if (abs(L - ${A.soul_lantern}.0) < 0.5) {
          float flame = smoothstep(0.22, 0.58, texel.b - texel.r * 0.30);
          totalEmissiveRadiance += texel.rgb * flame * vec3(0.35, 1.65, 1.95);
        }` : ''}
        ${A.soul_fire != null ? `else if (abs(L - ${A.soul_fire}.0) < 0.5) {
          float flick = 0.85 + 0.25 * sin(uTime * 7.5 + vTUV.y * 5.0);
          totalEmissiveRadiance += texel.rgb * vec3(0.45, 2.05, 2.35) * flick;
        }` : ''}
        ${A.amethyst != null ? `else if (abs(L - ${A.amethyst}.0) < 0.5) {
          float glint = smoothstep(0.58, 0.88, max(texel.r, texel.b));
          totalEmissiveRadiance += texel.rgb * (0.38 + glint * 1.15) * vec3(0.95, 0.42, 1.35);
        }` : ''}
        ${A.amethyst_cluster != null ? `else if (abs(L - ${A.amethyst_cluster}.0) < 0.5) {
          float glint = smoothstep(0.52, 0.88, max(texel.r, texel.b));
          totalEmissiveRadiance += texel.rgb * (0.75 + glint * 1.45) * vec3(1.15, 0.55, 1.55);
        }` : ''}
        else if (uDeepDark > 0.5) {
          float pulse = 0.88 + 0.16 * sin(uTime * 2.0);
          vec3 tx = diffuseColor.rgb;
          if (abs(L - ${A.blue_ice}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.26, 2.05, 2.45) * pulse * 1.15;
          else if (abs(L - ${A.warped_wart}.0) < 0.5 || abs(L - ${A.warped_nylium}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.12, 1.35, 1.55) * pulse * 0.72;
          else if (abs(L - ${A.prismarine}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.10, 0.95, 1.15) * pulse * 0.45;
          else if (abs(L - ${A.coral_blue}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.24, 1.0, 1.15) * 1.10;
          else if (abs(L - ${A.coral_yellow}.0) < 0.5) totalEmissiveRadiance += tx * vec3(1.15, 0.92, 0.28) * 1.05;
          else if (abs(L - ${A.coral_pink}.0) < 0.5) totalEmissiveRadiance += tx * vec3(1.15, 0.28, 0.34) * 1.05;
          else if (abs(L - ${A.coral_purple}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.92, 0.44, 1.15) * 1.10;
          else if (abs(L - ${A.moss}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.05, 0.10, 0.03) * 0.16;
        }
        }`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        // rough blocks hardly mirror the sky (no horizon occlusion otherwise -> blue sheen on gravel)
        reflectedLight.indirectSpecular *= pow(1.0 - roughnessFactor, 1.6) * 1.5;
        // Subterranean cave shadow vs sunlit BSL bounce-light
        if (uDeepDark > 0.5) {
          float upN = max(vWN.y, 0.0);
          reflectedLight.directDiffuse *= 0.62;
          reflectedLight.indirectDiffuse *= vec3(0.46, 0.54, 0.62) * (0.68 + 0.32 * upN);
          reflectedLight.indirectSpecular *= 0.40;
        } else {
          float skyLift = 0.94 + 0.14 * max(vWN.y, 0.0);
          reflectedLight.indirectDiffuse *= vec3(1.08, 1.06, 1.04) * skyLift;
        }
        #if NUM_DIR_LIGHTS > 0
        if (vLeafy > 0.5) {
          // light scattering through leaves when looking toward the sun (preserve rich sakura pink on cherry leaves — never white-out!)
          vec3 Ls = directionalLights[0].direction;
          float back = pow(max(dot(normalize(-vViewPosition), Ls), 0.0), 4.0);
          vec3 leafTint = vLeafy > 1.5 ? vec3(0.36, 0.12, 0.22) : vec3(1.0);
          reflectedLight.indirectDiffuse += diffuseColor.rgb * leafTint * directionalLights[0].color * (0.24 + back * 0.82) * 0.34;
        }
        #endif`);
  };
  m.customProgramCacheKey = () => 'pblock' + (opts.side || 0) + (opts.alphaTest ?? 0.5);
  return m;
}

export function makeBlockMaterial(tex, A, opts = {}) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, alphaTest: opts.alphaTest ?? 0.5, side: opts.side || THREE.FrontSide });
  const wave = [A.leaves, A.jungleleaves, A.pine_needles, A.aspen_leaves, A.acacia_leaves, A.vine, A.cherry_leaves, A.darkoak_leaves, ...(A.glow_berries != null ? [A.glow_berries] : []), ...(A.azalea_leaves != null ? [A.azalea_leaves] : []), ...(A.weeping_vines != null ? [A.weeping_vines] : []), ...(A.bubbles != null ? [A.bubbles] : [])];
  const plants = Object.keys(A).filter((k) => k.startsWith('p_')).map((k) => A[k]);
  const emisAlways = [A.glowstone, A.shroomlight, A.lava, A.magma, A.lantern, A.sea_lantern, A.sea_pickle, A.sculk, A.sculk_catalyst, A.glow_berries, A.soul_lantern, A.soul_fire, A.amethyst, A.amethyst_cluster].filter((v) => v != null);
  const emisDeep = [A.blue_ice, A.warped_wart, A.warped_nylium, A.prismarine, A.coral_blue, A.coral_yellow, A.coral_pink, A.coral_purple, A.moss].filter((v) => v != null);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.tArr = { value: tex };
    sh.uniforms.uTime = sharedUniforms.uTime;
    sh.uniforms.uDeepDark = sharedUniforms.uDeepDark;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float tl;\nvarying vec2 vTUV;\nvarying float vTL;\nvarying float vEmis;\nuniform float uTime, uDeepDark;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvTUV = uv; vTL = tl;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          float L = floor(tl + 0.5);
          vec4 wp = modelMatrix * vec4(transformed, 1.0);
          float w = 0.0;
          ${wave.map((v) => `if (abs(L - ${v}.0) < 0.5) w = 0.06;`).join('\n')}
          ${plants.map((v) => `if (abs(L - ${v}.0) < 0.5) w = 0.13 * fract(transformed.y + 0.001);`).join('\n')}
          if (w > 0.0) {
            float ph = wp.x * 0.37 + wp.z * 0.23;
            transformed.x += w * sin(uTime * 1.7 + ph) + w * 0.4 * sin(uTime * 3.1 + ph * 2.0);
            transformed.z += w * cos(uTime * 1.3 + ph * 1.3);
          }
          float em = 0.0;
          ${emisAlways.map((v) => `if (abs(L - ${v}.0) < 0.5) em = 1.0;`).join('\n')}
          if (em < 0.5 && uDeepDark > 0.5) {
            ${emisDeep.map((v) => `if (abs(L - ${v}.0) < 0.5) em = 1.0;`).join('\n')}
          }
          vEmis = em;
        }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nprecision highp sampler2DArray;\nuniform sampler2DArray tArr;\nuniform float uTime, uDeepDark;\nvarying vec2 vTUV;\nvarying float vTL;\nvarying float vEmis;')
      .replace('#include <map_fragment>', `
        float L = floor(vTL + 0.5);
        vec4 texel = textureGrad(tArr, vec3(fract(vTUV), L), dFdx(vTUV), dFdy(vTUV));
        diffuseColor *= texel;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if (vEmis > 0.5) {
        if (abs(L - ${A.glowstone}.0) < 0.5 || abs(L - ${A.shroomlight}.0) < 0.5) totalEmissiveRadiance += texel.rgb * (uDeepDark > 0.5 ? vec3(1.55, 0.90, 0.30) * 1.45 : vec3(1.10, 0.90, 0.65) * 1.60);
        else if (abs(L - ${A.lava}.0) < 0.5) totalEmissiveRadiance += texel.rgb * (uDeepDark > 0.5 ? 2.1 : 2.8);
        ${A.magma != null ? `else if (abs(L - ${A.magma}.0) < 0.5) {
          float crack = smoothstep(0.28, 0.72, texel.r - texel.b * 0.65);
          totalEmissiveRadiance += texel.rgb * crack * vec3(2.2, 1.35, 0.50);
        }` : ''}
        ${A.lantern != null ? `else if (abs(L - ${A.lantern}.0) < 0.5) {
          float flame = smoothstep(0.30, 0.68, texel.r - texel.b * 0.45);
          totalEmissiveRadiance += texel.rgb * flame * vec3(2.2, 1.65, 0.60);
        }` : ''}
        ${A.sea_lantern != null ? `else if (abs(L - ${A.sea_lantern}.0) < 0.5) {
          float core = smoothstep(0.58, 0.92, texel.g);
          totalEmissiveRadiance += texel.rgb * (0.75 + core * 1.2) * vec3(0.72, 1.28, 1.35);
        }` : ''}
        ${A.sea_pickle != null ? `else if (abs(L - ${A.sea_pickle}.0) < 0.5) {
          float tip = smoothstep(0.52, 0.85, texel.g) * smoothstep(0.42, 0.80, texel.r);
          totalEmissiveRadiance += texel.rgb * tip * vec3(1.5, 1.8, 0.7);
        }` : ''}
        ${A.sculk != null ? `else if (abs(L - ${A.sculk}.0) < 0.5) {
          float cyanSpeck = smoothstep(0.14, 0.46, texel.b - texel.r * 0.85);
          totalEmissiveRadiance += texel.rgb * cyanSpeck * (uDeepDark > 0.5 ? vec3(0.08, 2.30, 2.85) : vec3(0.28, 1.25, 1.45)) * (0.86 + 0.18 * sin(uTime * 2.2));
        }` : ''}
        ${A.sculk_catalyst != null ? `else if (abs(L - ${A.sculk_catalyst}.0) < 0.5) {
          float cyanSpeck = smoothstep(0.14, 0.46, texel.b - texel.r * 0.85);
          float paleGlow = smoothstep(0.46, 0.82, min(texel.g, texel.b));
          totalEmissiveRadiance += texel.rgb * max(cyanSpeck, paleGlow * 0.85) * (uDeepDark > 0.5 ? vec3(0.30, 1.90, 2.30) : vec3(0.28, 1.25, 1.45)) * (0.88 + 0.16 * sin(uTime * 2.0));
        }` : ''}
        ${A.glow_berries != null ? `else if (abs(L - ${A.glow_berries}.0) < 0.5) {
          float berry = smoothstep(0.20, 0.52, texel.r - texel.b * 0.90) * smoothstep(0.44, 0.82, texel.r);
          totalEmissiveRadiance += texel.rgb * berry * vec3(2.90, 1.38, 0.18) + texel.rgb * (1.0 - berry) * vec3(0.03, 0.04, 0.01);
        }` : ''}
        ${A.soul_lantern != null ? `else if (abs(L - ${A.soul_lantern}.0) < 0.5) {
          float flame = smoothstep(0.22, 0.58, texel.b - texel.r * 0.30);
          totalEmissiveRadiance += texel.rgb * flame * vec3(0.32, 1.50, 1.80);
        }` : ''}
        ${A.soul_fire != null ? `else if (abs(L - ${A.soul_fire}.0) < 0.5) {
          float flick = 0.85 + 0.25 * sin(uTime * 7.5 + vTUV.y * 5.0);
          totalEmissiveRadiance += texel.rgb * vec3(0.40, 1.90, 2.20) * flick;
        }` : ''}
        ${A.amethyst != null ? `else if (abs(L - ${A.amethyst}.0) < 0.5) {
          float glint = smoothstep(0.58, 0.88, max(texel.r, texel.b));
          totalEmissiveRadiance += texel.rgb * (0.36 + glint * 1.0) * vec3(0.92, 0.40, 1.30);
        }` : ''}
        ${A.amethyst_cluster != null ? `else if (abs(L - ${A.amethyst_cluster}.0) < 0.5) {
          float glint = smoothstep(0.52, 0.88, max(texel.r, texel.b));
          totalEmissiveRadiance += texel.rgb * (0.68 + glint * 1.30) * vec3(1.10, 0.50, 1.45);
        }` : ''}
        else if (uDeepDark > 0.5) {
          float pulse = 0.88 + 0.16 * sin(uTime * 2.0);
          vec3 tx = diffuseColor.rgb;
          if (abs(L - ${A.blue_ice}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.24, 1.90, 2.30) * pulse * 1.10;
          else if (abs(L - ${A.warped_wart}.0) < 0.5 || abs(L - ${A.warped_nylium}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.12, 1.25, 1.45) * pulse * 0.65;
          else if (abs(L - ${A.prismarine}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.10, 0.88, 1.05) * pulse * 0.42;
          else if (abs(L - ${A.coral_blue}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.24, 0.96, 1.1) * 1.05;
          else if (abs(L - ${A.coral_yellow}.0) < 0.5) totalEmissiveRadiance += tx * vec3(1.1, 0.88, 0.28) * 0.95;
          else if (abs(L - ${A.coral_pink}.0) < 0.5) totalEmissiveRadiance += tx * vec3(1.1, 0.28, 0.34) * 0.95;
          else if (abs(L - ${A.coral_purple}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.88, 0.42, 1.1) * 1.0;
          else if (abs(L - ${A.moss}.0) < 0.5) totalEmissiveRadiance += tx * vec3(0.04, 0.09, 0.03) * 0.14;
        }
        }`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        if (uDeepDark > 0.5) {
          reflectedLight.directDiffuse *= 0.62;
          reflectedLight.indirectDiffuse *= vec3(0.48, 0.55, 0.62);
        }`);
  };
  m.customProgramCacheKey = () => 'block' + (opts.side || 0) + (opts.alphaTest ?? 0.5);
  return m;
}

// Shader-pack style water: fresnel sky reflection, sun glint, animated ripples.
export function makeWaterMaterial(sky) {
  const wm = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uTime: { value: 0 }, zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() },
      sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color() }, deep: { value: new THREE.Color(0x0b3a5a) },
      cover: { value: 0.4 },
    }]),
    vertexShader: `varying vec3 vW;
${THREE.ShaderChunk.fog_pars_vertex}
      void main(){ vec3 transformed = position; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
${THREE.ShaderChunk.fog_vertex}
 }`,
    fragmentShader: `uniform float uTime, cover; uniform vec3 zen, hor, sunDir, sunCol, deep; varying vec3 vW;
${THREE.ShaderChunk.common}
${THREE.ShaderChunk.fog_pars_fragment}

      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+vec2(17.1,9.3); a*=0.5; } return s; }
      // the same sky as the dome, clouds included, so water mirrors the clouds overhead
      vec3 skyAt(vec3 R) {
        float y = max(R.y, 0.0);
        vec3 c = mix(hor, zen, pow(y, 0.42));
        if (cover > 0.0) {
          vec2 p = R.xz / (y + 0.06) * 0.9 + cameraPosition.xz * 0.00045 + vec2(uTime * 0.006, uTime * 0.002);
          float n = fbm(p * 1.6);
          float dens = smoothstep(1.0 - cover * 0.75, 1.0 - cover * 0.75 + 0.28, n) * smoothstep(0.0, 0.18, y);
          c = mix(c, vec3(1.0, 0.98, 0.95) * 1.1, dens * 0.9);
        }
        return c;
      }
      float hgt(vec2 p){ return vn(p*0.9 + uTime*vec2(0.35,0.2))*0.6 + vn(p*2.3 - uTime*vec2(0.5,0.3))*0.3 + vn(p*5.1 + uTime*0.9)*0.1; }
      void main(){
        vec2 p = vW.xz; float e = 0.08;
        float h0 = hgt(p); vec3 n = normalize(vec3(h0 - hgt(p+vec2(e,0.0)), e*2.2, h0 - hgt(p+vec2(0.0,e))));
        vec3 V = normalize(cameraPosition - vW);
        float fres = 0.04 + 0.96*pow(1.0 - max(dot(n, V), 0.0), 5.0);
        vec3 R = reflect(-V, n);
        vec3 skyc = skyAt(R);
        float spec = pow(max(dot(R, normalize(sunDir)), 0.0), 400.0) * 14.0 + pow(max(dot(R, normalize(sunDir)), 0.0), 40.0) * 0.4;
        vec3 col = mix(deep, skyc, fres) + sunCol * spec;
        gl_FragColor = vec4(col, mix(0.66, 0.97, fres));

${THREE.ShaderChunk.fog_fragment}
      }`,
  });
  Object.assign(wm.uniforms, fogU);
  return wm;
}

// ---------------------------------------------------------------- World
export class World {
  constructor(biome, trackPts, A, mats) {
    this.B = biome; this.A = A; this.mats = mats;
    this.st = biome.style || biome.key;   // terrain / decoration style (several tracks can share one)
    this.noise = new Simplex(biome.seed);
    this.noise2 = new Simplex(biome.seed + 1000);
    this.noise3 = new Simplex(biome.seed + 2000);
    this.water = biome.water; this.lava = biome.lava ?? -999;
    this.hw = (biome.width || TRACK_WIDTH) / 2;   // half width of the road
    this.roadY = 0.048;                            // rendered asphalt ribbon height above track centerline H
    this.flat = this.hw + 5;                       // max half width of the smooth (exact-height) zone
    if (biome.sea) this._coastSetup(biome);
    this.track = new Track(trackPts);
    this.under = !!biome.underwater;   // the whole circuit lies on the sea floor
    this.isCave = !!biome.cave || this.st === 'deepdark';
    this._crossHint = biome.bridge ? this._findCrossing() : null;
    this._ewGrid = this._buildElevWaveGrid();
    const minH = this.under ? -999 : Math.max(this.water, this.lava) + (biome.lava ? 7 : 2.5);
    const maxH = this.under ? this.water - 10 : Infinity;
    const maxGrade = {
      shore: 0.1, jungle: 0.1, // STRICT EXCLUSION: Monaco & Interlagos elevation untouched!
      taiga: 0.115, meadow: 0.115, badlands: 0.105, cherry: 0.10,
      peaks: 0.098, nether: 0.088, desert: 0.085, arctic: 0.082,
      ocean: 0.082, plains: 0.075, darkforest: 0.072, deepdark: 0.072,
    }[this.st] ?? 0.1;
    this.track.setHeights((x, z, i) => this.terrainRaw(x, z, 0, i), minH, maxGrade, maxH);
    if (biome.bridge) this._bridgeSetup(minH);
    this._arches = this._setupBiomeArches();
    this.group = new THREE.Group();
    this.group.matrixAutoUpdate = false;
    this.group.updateMatrix();
    this.tiles = new Map();
    this.col = { h: 0, top: 0, smooth: 0, d: 0, s: 0, kind: 0, sideTop: 0, sub: 0, deep: 0, fluid: 0, raw: 0, band: 0 };
    this.pathTiles = biome.path.map((n) => A[n]);
    this.treeGrid = { desert: 7, jungle: 4, taiga: 5, nether: 5, arctic: 5, shore: 6, plains: 6, darkforest: 4, cherry: 6, peaks: 6, ocean: 4, badlands: 7, meadow: 6, deepdark: 6 }[this.st] ?? 6;
    const t = this.track;
    this.start = { x: t.X[0], z: t.Z[0], tx: t.TX[0], tz: t.TZ[0] };
    this.cliff = { desert: A.desert_stone, jungle: A.stone, taiga: A.stone, nether: A.netherrack, arctic: A.stone, shore: A.stone, plains: A.stone, darkforest: A.stone, cherry: A.stone, peaks: A.stone, ocean: A.stone, badlands: A.tc_orange, meadow: A.stone, deepdark: A.deepslate ?? A.basalt }[this.st] ?? A.stone;
    this.treeCache = new Map();
    this.decorCache = new Map();
    this.structGrid = { desert: 155, jungle: 145, taiga: 150, nether: 138, arctic: 152, shore: 155, plains: 165, darkforest: 142, cherry: 145, peaks: 155, ocean: 118, badlands: 148, meadow: 155, deepdark: 136 }[this.st] ?? 150;
    this.structCache = new Map();
    this._structVoxKeys = [];
    this._fixedStructs = null;
    this.inflight = new Set();
    this.voxTreeMaxS = 2;   // real voxel trees out to the 64 m tiles, so trees never visibly swap
    this.floraDensity = 1.0;
    this.aoStrength = 1.0;
    this.structMaxS = 8;
    this.want = null;
    this.pool = null;
    this._uploadQueue = [];
    this.uploadBudgetMs = 1.6;
    this.maxUploadsPerFrame = 4;
    this._preloadCb = null;
    this._prevCx = null;
    this._prevCz = null;
    this._fwdX = t.TX[0];
    this._fwdZ = t.TZ[0];
    this._lookPath = [];
    this._want = new Map();
    this._todo = [];
    this._lastUpdateX = 1e9;
    this._lastUpdateZ = 1e9;
    this._lastUpdateRange = -1;
    this._lastUpdateDetail = -1;
    this._lastPending = 1;
    this._backdropX = 1e9;
    this._backdropZ = 1e9;
    // Exact sun direction matching main.js & rtx.js for baked directional face & horizon hill-shadow shading
    const sunEl = ((biome.sunElev ?? (this.isCave ? 50 : 34)) * Math.PI) / 180;
    const sunAz = ((biome.sunAz ?? 200) * Math.PI) / 180;
    this._sunX = Math.cos(sunEl) * Math.sin(sunAz);
    this._sunY = Math.sin(sunEl);
    this._sunZ = Math.cos(sunEl) * Math.cos(sunAz);
    const sunH = Math.hypot(this._sunX, this._sunZ) || 1;
    this._sunStepX = this._sunX / sunH;
    this._sunStepZ = this._sunZ / sunH;
    this._sunTan = this._sunY / Math.max(0.14, sunH);
    if (this.isCave) {
      this._faceShade = [0.76, 0.68, 0.82, 0.72, 0.96, 0.44];
    } else {
      const fDot = (nx, nz) => clamp(0.855 + 0.135 * (nx * this._sunX + nz * this._sunZ), 0.71, 0.99);
      this._faceShade = [fDot(1, 0), fDot(-1, 0), fDot(0, 1), fDot(0, -1), 1.0, 0.72];
    }
    if (mats && mats.solid) sharedUniforms.uDeepDark.value = this.st === 'deepdark' ? 1 : 0;
    // preallocated scratch buffers reused across buildTileData calls (zero per-tile GC)
    const W = TILE_N + 2, CW = TILE_N + 1;
    this._tileBufs = {
      hg: new Float32Array(W * W), top: new Uint8Array(W * W), sideTop: new Uint8Array(W * W),
      sub: new Uint8Array(W * W), deep: new Uint8Array(W * W), fl: new Uint8Array(W * W),
      sm: new Uint8Array(W * W), band: new Uint8Array(W * W), dd: new Float32Array(W * W),
      ch: new Float32Array(CW * CW), fmask: new Uint8Array(TILE_N * TILE_N),
      tmask: new Uint8Array(TILE_N * TILE_N), hillSh: new Uint8Array(TILE_N * TILE_N),
    };
    this._voxMap = new Map();
    const cool = this.st !== 'nether';
    this._geoSolid = new GeoBuilder(8192, cool);
    this._geoCeil = new GeoBuilder(2048, cool);
    this._geoPlant = new GeoBuilder(512, cool);
    this._geoWater = new GeoBuilder(256, false);
    this._geoLava = new GeoBuilder(256, false);
    this._roadMeshes = [];
    this._roadDisposables = [];
    this.backdropMesh = null;
    if (mats && mats.solid && typeof document !== 'undefined') {
      this._buildRoadMeshes();
      this._buildBackdropMesh();
    }
  }
  // ---- Procedural F1 Road: rich dark-charcoal aggregate asphalt (ZERO road lines except main.js start/finish),
  //      curvature-driven rubbered-in racing groove, and sculpted serrated 3D corner kerbs.
  _buildRoadMeshes() {
    const t = this.track, N = t.N, hw = this.hw, st = this.st;
    // 1. Rich multi-scale F1 asphalt textures (512x512 albedo + roughnessMap + bumpMap, seamless along track)
    const SZ = 512;
    const cv = document.createElement('canvas');
    cv.width = SZ; cv.height = SZ;
    const g = cv.getContext('2d');
    const img = g.createImageData(SZ, SZ), d = img.data;

    const rCv = document.createElement('canvas');
    rCv.width = SZ; rCv.height = SZ;
    const rg = rCv.getContext('2d');
    const rImg = rg.createImageData(SZ, SZ), rd = rImg.data;

    const bCv = document.createElement('canvas');
    bCv.width = SZ; bCv.height = SZ;
    const bgCtx = bCv.getContext('2d');
    const bImg = bgCtx.createImageData(SZ, SZ), bd = bImg.data;

    // Seamless periodic 2D value noise (tiles seamlessly in both X and Y with period P)
    const tileNoise = (x, y, P, seed) => {
      const fx = x / P, fy = y / P;
      const x0 = Math.floor(fx), y0 = Math.floor(fy);
      const tx = fx - x0, ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const M = Math.max(1, Math.round(SZ / P));
      const ix0 = ((x0 % M) + M) % M, ix1 = (ix0 + 1) % M;
      const iy0 = ((y0 % M) + M) % M, iy1 = (iy0 + 1) % M;
      const a = hash2(ix0, iy0, seed), b = hash2(ix1, iy0, seed);
      const c = hash2(ix0, iy1, seed), e = hash2(ix1, iy1, seed);
      return lerp(lerp(a, b, sx), lerp(c, e, sx), sy) - 0.5;
    };

    // Deep charcoal F1 tarmac base RGB + biome-harmonised shoulder dust tint
    let br = 36, bg = 38, bb = 43, dr = 68, dg = 66, db = 58;
    if (st === 'nether') { br = 30; bg = 26; bb = 30; dr = 56; dg = 34; db = 32; }
    else if (st === 'deepdark') { br = 26; bg = 31; bb = 38; dr = 40; dg = 52; db = 60; }
    else if (st === 'desert') { br = 44; bg = 42; bb = 39; dr = 138; dg = 118; db = 82; }
    else if (st === 'badlands') { br = 44; bg = 39; bb = 37; dr = 136; dg = 78; db = 52; }
    else if (st === 'ocean' || st === 'shore') { br = 34; bg = 38; bb = 44; dr = 84; dg = 86; db = 78; }
    else if (st === 'arctic' || st === 'peaks') { br = 38; bg = 42; bb = 49; dr = 112; dg = 122; db = 134; }
    else if (st === 'jungle' || st === 'darkforest') { br = 33; bg = 36; bb = 39; dr = 58; dg = 64; db = 50; }
    else if (st === 'cherry') { br = 37; bg = 38; bb = 43; dr = 82; dg = 74; db = 76; }

    for (let y = 0; y < SZ; y++) {
      for (let x = 0; x < SZ; x++) {
        const u = x / (SZ - 1);
        const edge = Math.min(u, 1 - u);
        // Multi-scale mineral aggregate: macro bitumen undulation + coarse stone chips + fine mineral pepper
        const nMacro = tileNoise(x, y, 64, 301) * 10 + tileNoise(x, y, 24, 303) * 7;
        const nMed = tileNoise(x, y, 6, 305) * 11;
        const px2 = x >> 1, py2 = y >> 1;
        const hChip = hash2(px2, py2, 307) - 0.5;
        const hFine = hash2(x, y, 311) - 0.5;
        // Occasional subtle bright quartz / basalt mineral aggregate glints & dark bitumen pores
        const hSpec = hash2(x, y, 317);
        const chipGlint = hSpec > 0.945 ? 14 : hSpec < 0.055 ? -9 : 0;
        const agg = nMacro + nMed + hChip * 16 + hFine * 11 + chipGlint;

        // Subtle longitudinal tyre-sweep sheen variation across center driving lane (ZERO white lines or paving seams!)
        const centerBand = Math.exp(-Math.pow((u - 0.5) / 0.34, 2));
        const streak = tileNoise(x * 2, y * 0.25, 32, 319) * 5 * centerBand;

        let r = br + agg - centerBand * 3.5 + streak;
        let gr = bg + agg - centerBand * 3.5 + streak;
        let bl = bb + agg - centerBand * 3.0 + streak;

        // Subtle off-line marbles / gritty track margin texture (0.04..0.14 from edge)
        const marbleZone = smoothstep(0.15, 0.04, edge) * smoothstep(0.0, 0.03, edge);
        if (marbleZone > 0 && hash2(px2, py2, 323) > 0.86) {
          r -= 9 * marbleZone; gr -= 9 * marbleZone; bl -= 9 * marbleZone;
        }

        // Organic weathered shoulder dust fade right into the biome verge (outer 6.5% of road width)
        const edgeNoise = tileNoise(x, y, 16, 329) * 0.024;
        const dustF = clamp(1 - (edge + edgeNoise) / 0.068, 0, 1);
        const dustMix = dustF * dustF * 0.44;
        if (dustMix > 0.001) {
          r = lerp(r, dr + hChip * 18, dustMix);
          gr = lerp(gr, dg + hChip * 18, dustMix);
          bl = lerp(bl, db + hChip * 18, dustMix);
        }

        const i = (y * SZ + x) * 4;
        d[i] = clamp(Math.round(r), 0, 255);
        d[i + 1] = clamp(Math.round(gr), 0, 255);
        d[i + 2] = clamp(Math.round(bl), 0, 255);
        d[i + 3] = 255;

        // Roughness: smoother dark rubbered-in sheen on driving lanes (~0.70-0.80), grittier off-line & dusty edges (~0.88-0.97)
        const roughBase = lerp(0.93, 0.75, centerBand) + dustMix * 0.14;
        const roughVal = clamp(Math.round((roughBase - (chipGlint > 0 ? 0.14 : 0) + hChip * 0.09 + hFine * 0.06) * 255), 115, 252);
        rd[i] = rd[i + 1] = rd[i + 2] = roughVal; rd[i + 3] = 255;

        // Micro-bump height map for grazing-angle aggregate grain relief
        const bumpVal = clamp(Math.round(128 + nMed * 2.2 + hChip * 52 + hFine * 36 + chipGlint * 1.6), 0, 255);
        bd[i] = bd[i + 1] = bd[i + 2] = bumpVal; bd[i + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    rg.putImageData(rImg, 0, 0);
    bgCtx.putImageData(bImg, 0, 0);

    const mkRoadTex = (canvas, isSRGB) => {
      const tx = new THREE.CanvasTexture(canvas);
      tx.wrapS = THREE.ClampToEdgeWrapping;
      tx.wrapT = THREE.RepeatWrapping;
      tx.magFilter = THREE.LinearFilter;
      tx.minFilter = THREE.LinearMipmapLinearFilter;
      tx.anisotropy = 8;
      if (isSRGB) tx.colorSpace = THREE.SRGBColorSpace;
      this._roadDisposables.push(tx);
      return tx;
    };
    const asphaltTex = mkRoadTex(cv, true);
    const asphaltRoughTex = mkRoadTex(rCv, false);
    const asphaltBumpTex = mkRoadTex(bCv, false);

    // 2. Multi-strip F1 asphalt ribbon following exact track height & curvature-driven rubber groove
    // Smooth cross-section normals slightly on tight hairpins so inner asphalt/kerb edges never self-fold
    const RX = new Float32Array(N), RZ = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const sharp = Math.abs(t.K[i]) * hw > 0.58;
      let sx = 0, sz = 0;
      const win = sharp ? 4 : 1;
      for (let k = -win; k <= win; k++) {
        const j = (i + k + N) % N;
        sx += -t.TZ[j]; sz += t.TX[j];
      }
      const l = Math.hypot(sx, sz) || 1;
      RX[i] = sx / l; RZ[i] = sz / l;
    }
    const fracs = [-1.0, -0.84, -0.60, -0.30, 0.0, 0.30, 0.60, 0.84, 1.0];
    const C = fracs.length, rings = N + 1;
    const rPos = new Float32Array(rings * C * 3);
    const rNrm = new Float32Array(rings * C * 3);
    const rUv = new Float32Array(rings * C * 2);
    const rCol = new Float32Array(rings * C * 3);
    const rIdx = new Uint32Array(N * (C - 1) * 6);
    const roadY = 0.048;
    for (let ring = 0; ring < rings; ring++) {
      const i = ring % N;
      const im = (i - 1 + N) % N, ip = (i + 1) % N;
      const cx = t.X[i], cz = t.Z[i], cy = t.H[i] + roadY;
      const tx = t.TX[i], tz = t.TZ[i];
      // right vector (+lat direction) smoothed over tight hairpins
      const rx = RX[i], rz = RZ[i];
      // sloped normal from longitudinal grade
      const dh = (t.H[ip] - t.H[im]) * 0.5;
      let nx = -tx * dh, ny = 1, nz = -tz * dh;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      const rLat = t.raceLat[i];
      const brakeZone = clamp(Math.abs(t.K[(i + 18) % N]) * 42, 0, 0.17);
      const vCoord = ring / 14;
      for (let c = 0; c < C; c++) {
        const f = fracs[c];
        const lat = f * hw;
        const vi = ring * C + c;
        rPos[vi * 3] = cx + rx * lat;
        rPos[vi * 3 + 1] = cy;
        rPos[vi * 3 + 2] = cz + rz * lat;
        rNrm[vi * 3] = nx; rNrm[vi * 3 + 1] = ny; rNrm[vi * 3 + 2] = nz;
        rUv[vi * 2] = f * 0.5 + 0.5;
        rUv[vi * 2 + 1] = vCoord;
        // Smooth curvature-driven rubbered-in racing groove + subtle verge edge grounding AO
        const distLine = Math.abs(f - rLat);
        const rubber = Math.exp(-distLine * distLine * 7.0) * (0.24 + brakeZone);
        const edgeAO = Math.abs(f) > 0.94 ? 0.88 : 1.0;
        const shade = (1.0 - rubber) * edgeAO;
        rCol[vi * 3] = shade; rCol[vi * 3 + 1] = shade; rCol[vi * 3 + 2] = shade;
      }
    }
    let ii = 0;
    for (let ring = 0; ring < N; ring++) {
      const a0 = ring * C, b0 = (ring + 1) * C;
      for (let c = 0; c < C - 1; c++) {
        const v00 = a0 + c, v01 = a0 + c + 1, v10 = b0 + c, v11 = b0 + c + 1;
        rIdx[ii++] = v00; rIdx[ii++] = v01; rIdx[ii++] = v11;
        rIdx[ii++] = v00; rIdx[ii++] = v11; rIdx[ii++] = v10;
      }
    }
    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
    roadGeo.setAttribute('normal', new THREE.BufferAttribute(rNrm, 3));
    roadGeo.setAttribute('uv', new THREE.BufferAttribute(rUv, 2));
    roadGeo.setAttribute('color', new THREE.BufferAttribute(rCol, 3));
    roadGeo.setIndex(new THREE.BufferAttribute(rIdx, 1));
    roadGeo.computeBoundingSphere();
    const roadMat = fogPatch(new THREE.MeshStandardMaterial({
      map: asphaltTex, roughnessMap: asphaltRoughTex, bumpMap: asphaltBumpTex, bumpScale: 0.022,
      vertexColors: true, roughness: 0.94, metalness: 0.06,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    }));
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.receiveShadow = true; roadMesh.castShadow = false;
    roadMesh.matrixAutoUpdate = false; roadMesh.updateMatrix();
    this.group.add(roadMesh);
    this._roadMeshes.push(roadMesh);
    this._roadDisposables.push(roadGeo, roadMat);

    // 3. Sculpted Serrated 3D Beveled F1 Corner Kerbs (high-contrast painted rumble texture + bump + rubber scuffs!)
    const kerbPal = {
      ocean: [[0.04, 0.78, 0.90], [0.96, 0.97, 0.99]],
      badlands: [[0.84, 0.24, 0.12], [0.97, 0.93, 0.84]],
      nether: [[0.98, 0.36, 0.08], [0.90, 0.87, 0.84]],
      desert: [[0.86, 0.14, 0.14], [0.97, 0.93, 0.85]],
      deepdark: [[0.06, 0.90, 0.96], [0.16, 0.22, 0.29]],
      cherry: [[0.95, 0.40, 0.62], [0.98, 0.96, 0.97]],
    }[st] || [[0.88, 0.13, 0.13], [0.97, 0.97, 0.97]];

    // Procedural serrated F1 rumble-strip texture (256x256: 2 alternating painted blocks x 8 crisp FIA rumble teeth each)
    const KSZ = 256;
    const kCv = document.createElement('canvas'); kCv.width = KSZ; kCv.height = KSZ;
    const kg = kCv.getContext('2d');
    const kImg = kg.createImageData(KSZ, KSZ), kd = kImg.data;
    const kbCv = document.createElement('canvas'); kbCv.width = KSZ; kbCv.height = KSZ;
    const kbg = kbCv.getContext('2d');
    const kbImg = kbg.createImageData(KSZ, KSZ), kbd = kbImg.data;
    const cA = kerbPal[0], cB = kerbPal[1];

    for (let y = 0; y < KSZ; y++) {
      const v = y / KSZ;
      const col = v < 0.5 ? cA : cB;
      // 16 serrated rumble teeth per 4m tile (25cm FIA rumble spacing)
      const toothPhase = (v * 16) % 1;
      // Sharp ramp up, crisp beveled plateau, dark recessed trough
      const toothH = toothPhase < 0.18 ? toothPhase / 0.18
        : toothPhase < 0.72 ? 1.0
        : toothPhase < 0.88 ? 1.0 - (toothPhase - 0.72) / 0.16
        : 0.0;
      const toothShade = 0.84 + 0.20 * toothH;
      // Crisp concrete slab expansion seam between alternating color blocks
      const dSeam = Math.min(Math.abs(v - 0.5), v, 1 - v);
      const seamCut = dSeam < 0.009 ? 0.62 : 1.0;

      for (let x = 0; x < KSZ; x++) {
        const u = x / (KSZ - 1);
        const onRumble = smoothstep(0.10, 0.22, u) * (1 - smoothstep(0.76, 0.88, u));
        const grain = (hash2(x >> 1, y >> 1, 341) - 0.5) * 0.065 + (hash2(x, y, 347) - 0.5) * 0.035;
        const shade = lerp(0.95, toothShade, onRumble) * seamCut + grain;

        let r = col[0] * 255 * shade;
        let gr = col[1] * 255 * shade;
        let bl = col[2] * 255 * shade;

        // Realistic F1 slick-tyre rubber scuff streaks concentrated on inner apex crest (u = 0.16..0.62)
        const scuffBand = Math.exp(-Math.pow((u - 0.36) / 0.20, 2));
        const streakN = hash2(Math.floor(x / 5), Math.floor(y / 14), 353) * 0.6 + hash2(x >> 1, y >> 2, 359) * 0.4;
        const scuff = smoothstep(0.64, 0.94, streakN) * scuffBand * (0.28 + 0.34 * toothH);
        if (scuff > 0.01) {
          r = lerp(r, 24, scuff);
          gr = lerp(gr, 25, scuff);
          bl = lerp(bl, 28, scuff);
        }

        // Subtle dark tarmac lip shadow along inner edge (u < 0.08) and concrete edge along outer bevel (u > 0.86)
        if (u < 0.08) {
          const f = 1 - u / 0.08;
          r *= 1 - f * 0.26; gr *= 1 - f * 0.26; bl *= 1 - f * 0.26;
        } else if (u > 0.86) {
          const f = (u - 0.86) / 0.14;
          r = lerp(r, 98, f * 0.45); gr = lerp(gr, 98, f * 0.45); bl = lerp(bl, 96, f * 0.45);
        }

        const idx = (y * KSZ + x) * 4;
        kd[idx] = clamp(Math.round(r), 0, 255);
        kd[idx + 1] = clamp(Math.round(gr), 0, 255);
        kd[idx + 2] = clamp(Math.round(bl), 0, 255);
        kd[idx + 3] = 255;

        const bH = lerp(0.5, toothH, onRumble) * seamCut + grain * 0.8;
        const bByte = clamp(Math.round(bH * 240), 0, 255);
        kbd[idx] = kbd[idx + 1] = kbd[idx + 2] = bByte; kbd[idx + 3] = 255;
      }
    }
    kg.putImageData(kImg, 0, 0);
    kbg.putImageData(kbImg, 0, 0);
    const kerbTex = mkRoadTex(kCv, true);
    const kerbBumpTex = mkRoadTex(kbCv, false);

    const kp = [], kn = [], kuv = [], kc = [], ki = [];
    const pushKerbSide = (mask, sign) => {
      // 4-strip sculpted FIA bevel profile: inner lip -> raised crest -> sloped rumble deck -> outer bevel -> embedded skirt
      const offs = [hw - 0.16, hw + 0.18, hw + 0.92, hw + 1.16, hw + 1.24];
      const ys = [0.048, 0.158, 0.116, 0.042, -0.24];
      const us = [0.0, 0.22, 0.76, 0.92, 1.0];
      const aos = [0.74, 1.0, 0.94, 0.82, 0.54];
      const nyS = [0.84, 0.99, 0.90, 0.16];
      const nOutS = [-0.54, 0.08, 0.44, 0.98];
      for (let i = 0; i < N; i++) {
        if (!mask[i]) continue;
        const im = (i - 1 + N) % N, ip = (i + 1) % N;
        const startRamp = !mask[im];
        const endRamp = !mask[ip];
        const yScale0 = startRamp ? 0.15 : 1.0;
        const yScale1 = endRamp ? 0.15 : 1.0;
        const x0 = t.X[i], z0 = t.Z[i], y0 = t.H[i], rx0 = RX[i] * sign, rz0 = RZ[i] * sign;
        const x1 = t.X[ip], z1 = t.Z[ip], y1 = t.H[ip], rx1 = RX[ip] * sign, rz1 = RZ[ip] * sign;
        const v0 = i / 4.0, v1 = (i + 1) / 4.0;
        // Subtle extra apex rubber darkening where corner curvature peaks
        const apexWear = 1.0 - clamp(Math.abs(t.K[i]) * 10, 0, 0.10);
        for (let s = 0; s < 4; s++) {
          const base = kp.length / 3;
          const oA = offs[s], oB = offs[s + 1];
          const yA0 = s < 3 ? lerp(0.048, ys[s], yScale0) : ys[s];
          const yB0 = s < 3 ? lerp(0.048, ys[s + 1], yScale0) : ys[s + 1];
          const yA1 = s < 3 ? lerp(0.048, ys[s], yScale1) : ys[s];
          const yB1 = s < 3 ? lerp(0.048, ys[s + 1], yScale1) : ys[s + 1];
          const aoA = aos[s] * (s <= 1 ? apexWear : 1.0);
          const aoB = aos[s + 1] * (s <= 1 ? apexWear : 1.0);
          const ny = nyS[s], nOut = nOutS[s];
          const n0x = rx0 * nOut, n0z = rz0 * nOut;
          const n1x = rx1 * nOut, n1z = rz1 * nOut;
          kp.push(
            x0 + rx0 * oA, y0 + yA0, z0 + rz0 * oA,
            x0 + rx0 * oB, y0 + yB0, z0 + rz0 * oB,
            x1 + rx1 * oB, y1 + yB1, z1 + rz1 * oB,
            x1 + rx1 * oA, y1 + yA1, z1 + rz1 * oA,
          );
          kn.push(n0x, ny, n0z, n0x, ny, n0z, n1x, ny, n1z, n1x, ny, n1z);
          kuv.push(us[s], v0, us[s + 1], v0, us[s + 1], v1, us[s], v1);
          kc.push(aoA, aoA, aoA, aoB, aoB, aoB, aoB, aoB, aoB, aoA, aoA, aoA);
          if (sign > 0) ki.push(base, base + 1, base + 2, base, base + 2, base + 3);
          else ki.push(base, base + 2, base + 1, base, base + 3, base + 2);
        }
      }
    };
    pushKerbSide(t.kerbP, 1);
    pushKerbSide(t.kerbM, -1);
    if (kp.length) {
      const kGeo = new THREE.BufferGeometry();
      kGeo.setAttribute('position', new THREE.Float32BufferAttribute(kp, 3));
      kGeo.setAttribute('normal', new THREE.Float32BufferAttribute(kn, 3));
      kGeo.setAttribute('uv', new THREE.Float32BufferAttribute(kuv, 2));
      kGeo.setAttribute('color', new THREE.Float32BufferAttribute(kc, 3));
      kGeo.setIndex(ki);
      kGeo.computeBoundingSphere();
      const kMat = fogPatch(new THREE.MeshStandardMaterial({
        map: kerbTex, bumpMap: kerbBumpTex, bumpScale: 0.06,
        vertexColors: true, roughness: 0.56, metalness: 0.03,
      }));
      const kMesh = new THREE.Mesh(kGeo, kMat);
      kMesh.receiveShadow = true; kMesh.castShadow = false;
      kMesh.matrixAutoUpdate = false; kMesh.updateMatrix();
      this.group.add(kMesh);
      this._roadMeshes.push(kMesh);
      this._roadDisposables.push(kGeo, kMat);
    }

    // 4. Permanent Figure-8 Bridge Deck Underside & Natural Mossy Aprons (visible at ALL LODs & quality settings!)
    if (t.cross) {
      const bp = [], bn = [], bc = [], bi = [];
      const bSpan = 36, bw = hw + 1.45;
      const pushQuad = (a, b, c, d, nx, ny, nz, cr, cg, cb) => {
        const base = bp.length / 3;
        bp.push(...a, ...b, ...c, ...d);
        bn.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
        bc.push(cr, cg, cb, cr, cg, cb, cr, cg, cb, cr, cg, cb);
        bi.push(base, base + 1, base + 2, base, base + 2, base + 3);
      };
      for (let k = -bSpan; k < bSpan; k++) {
        const i0 = (t.cross.iUp + k + N) % N, i1 = (t.cross.iUp + k + 1 + N) % N;
        const arch0 = Math.min(1, Math.abs(k) / bSpan), arch1 = Math.min(1, Math.abs(k + 1) / bSpan);
        const th0 = 1.9 + arch0 * arch0 * 4.5, th1 = 1.9 + arch1 * arch1 * 4.5;
        const x0 = t.X[i0], z0 = t.Z[i0], y0 = t.H[i0] - 0.04, rx0 = RX[i0], rz0 = RZ[i0];
        const x1 = t.X[i1], z1 = t.Z[i1], y1 = t.H[i1] - 0.04, rx1 = RX[i1], rz1 = RZ[i1];
        const L0t = [x0 - rx0 * bw, y0, z0 - rz0 * bw], R0t = [x0 + rx0 * bw, y0, z0 + rz0 * bw];
        const L1t = [x1 - rx1 * bw, y1, z1 - rz1 * bw], R1t = [x1 + rx1 * bw, y1, z1 + rz1 * bw];
        const L0b = [x0 - rx0 * bw, y0 - th0, z0 - rz0 * bw], R0b = [x0 + rx0 * bw, y0 - th0, z0 + rz0 * bw];
        const L1b = [x1 - rx1 * bw, y1 - th1, z1 - rz1 * bw], R1b = [x1 + rx1 * bw, y1 - th1, z1 + rz1 * bw];
        pushQuad(L0b, R0b, R1b, L1b, 0, -1, 0, 0.42, 0.44, 0.46);
        pushQuad(L0b, L1b, L1t, L0t, -rx0, 0, -rz0, 0.56, 0.58, 0.55);
        pushQuad(R0t, R1t, R1b, R0b, rx0, 0, rz0, 0.52, 0.54, 0.51);
        const L0in = [x0 - rx0 * (hw - 0.1), y0 + 0.02, z0 - rz0 * (hw - 0.1)];
        const L1in = [x1 - rx1 * (hw - 0.1), y1 + 0.02, z1 - rz1 * (hw - 0.1)];
        const R0in = [x0 + rx0 * (hw - 0.1), y0 + 0.02, z0 + rz0 * (hw - 0.1)];
        const R1in = [x1 + rx1 * (hw - 0.1), y1 + 0.02, z1 + rz1 * (hw - 0.1)];
        pushQuad(L0t, L1t, L1in, L0in, 0, 1, 0, 0.48, 0.52, 0.44);
        pushQuad(R0in, R1in, R1t, R0t, 0, 1, 0, 0.48, 0.52, 0.44);
      }
      const bGeo = new THREE.BufferGeometry();
      bGeo.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3));
      bGeo.setAttribute('normal', new THREE.Float32BufferAttribute(bn, 3));
      bGeo.setAttribute('color', new THREE.Float32BufferAttribute(bc, 3));
      bGeo.setIndex(bi);
      bGeo.computeBoundingSphere();
      const bMat = fogPatch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.02 }));
      const bMesh = new THREE.Mesh(bGeo, bMat);
      bMesh.castShadow = true; bMesh.receiveShadow = true;
      bMesh.matrixAutoUpdate = false; bMesh.updateMatrix();
      this.group.add(bMesh);
      this._roadMeshes.push(bMesh);
      this._roadDisposables.push(bGeo, bMat);
    }
  }
  // ---- Single-draw-call Far-Away Horizon Backdrop (3 layered sweeping pyramidal/ridged mountain silhouettes)
  _buildBackdropMesh() {
    const B = this.B, st = this.st;
    const baseY = (B.water > -500 && !this.under ? Math.min(B.base, B.water) : B.base) - 54;
    const fogHex = B.fogColor ?? B.horizon ?? 0xc8daf2;
    const fogC = new THREE.Color(fogHex);
    const horC = new THREE.Color(B.horizon ?? fogHex);
    const sunC = new THREE.Color(B.sunColor ?? 0xfff0d8);
    const sunRad = ((B.sunAz ?? 180) * Math.PI) / 180;
    const PAL = {
      deepdark:   { low: 0x02060a, mid: 0x040d14, top: 0x071a24, amp: 240, mode: 'cavern' },
      nether:     { low: 0x3c0d08, mid: 0x701e10, top: 0xd84c18, amp: 290, mode: 'volcanic' },
      peaks:      { low: 0x3b5946, mid: 0x627892, top: 0xf6faff, amp: 460, mode: 'alpine' },
      badlands:   { low: 0x8f3a1e, mid: 0xc85d2e, top: 0xec9e5a, amp: 310, mode: 'canyon' },
      desert:     { low: 0xc29e68, mid: 0xdcb87e, top: 0xf4dfb0, amp: 215, mode: 'golden_dune' },
      cherry:     { low: 0x567462, mid: 0xa488a8, top: 0xfcd8e8, amp: 310, mode: 'fuji' },
      shore:      { low: 0x467290, mid: 0x6f98a6, top: 0xc2d8e4, amp: 245, mode: 'coast' },
      ocean:      { low: 0x084660, mid: 0x126e8c, top: 0x2ca8c8, amp: 205, mode: 'reef' },
      jungle:     { low: 0x255d34, mid: 0x3f8048, top: 0x78a872, amp: 280, mode: 'karst' },
      taiga:      { low: 0x2c4e3e, mid: 0x4f6d6c, top: 0xe6eff8, amp: 345, mode: 'alpine' },
      arctic:     { low: 0x587ea8, mid: 0x90bce4, top: 0xf4faff, amp: 300, mode: 'alpine' },
      darkforest: { low: 0x274c30, mid: 0x446c48, top: 0x749876, amp: 175, mode: 'hills' },
      meadow:     { low: 0x3c6e3c, mid: 0x628a74, top: 0xedf6ff, amp: 340, mode: 'alpine' },
      plains:     { low: 0x527c4c, mid: 0x769a74, top: 0xaec6bc, amp: 145, mode: 'headland' },
    };
    const pal = PAL[st] || PAL.plains;
    const cLow = new THREE.Color(pal.low), cMid = new THREE.Color(pal.mid), cTop = new THREE.Color(pal.top);
    const cShadow = new THREE.Color(pal.mode === 'volcanic' ? 0x380c08 : pal.mode === 'canyon' ? 0x5e2824 : pal.mode === 'golden_dune' ? 0x8a6d45 : 0x2f4b78);
    const pos = [], col = [], idx = [];
    // 3 concentric far mountain ranges with high angular resolution & continuous sweeping pyramidal slopes (ZERO boxy block columns!)
    const rings = [
      { R: 1320, segs: 216, hScale: 0.56, fogMix: 0.28, seedOff: 1.3, terrace: 3.5 },
      { R: 1680, segs: 252, hScale: 0.86, fogMix: 0.48, seedOff: 5.7, terrace: 2.5 },
      { R: 2060, segs: 288, hScale: 1.15, fogMix: 0.70, seedOff: 11.4, terrace: 0.0 },
    ];
    const tmp = new THREE.Color();
    for (const rg of rings) {
      const { R, segs, hScale, fogMix, seedOff, terrace } = rg;
      const baseV = pos.length / 3;
      const hs = new Float32Array(segs);
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        // Low-frequency broad mountain spacing so every peak has sweeping, monumental pyramidal flanks
        const freq = pal.mode === 'alpine' ? 1.22 : 1.55;
        const nx = Math.cos(a) * freq + seedOff, nz = Math.sin(a) * freq - seedOff;
        const broad = 0.5 + 0.5 * this.noise.fbm(nx, nz, 3);
        const pyr = this.noise2.ridge(nx * 1.30, nz * 1.30, 3);
        const spur = this.noise3.ridge(nx * 2.25 + 3.1, nz * 2.25 - 2.3, 2);
        let h;
        if (pal.mode === 'alpine') {
          // Monumental broad pyramidal snow-capped Alpine massifs (Image 13): wide triangular bases, sweeping shoulders
          const rangeEnv = smoothstep(0.14, 0.70, broad);
          h = 0.18 + (0.28 * broad + 0.64 * Math.pow(pyr, 1.22) + 0.14 * Math.pow(spur, 1.5)) * (0.46 + 0.54 * rangeEnv);
        } else if (pal.mode === 'canyon') {
          // Sweeping sloped terracotta canyon mountains with subtle broad plateau crests (Image 3)
          const rawC = 0.20 + 0.42 * broad + 0.46 * Math.pow(pyr, 1.25) + 0.12 * spur;
          h = Math.min(0.96, rawC);
        } else if (pal.mode === 'golden_dune') {
          // Pure Arabian/Saharan sweeping golden sand-dune ridges & wind-sculpted sandstone escarpments (ZERO red badlands!)
          const escarp = smoothstep(0.45, 0.80, broad) * (0.48 + 0.52 * Math.pow(pyr, 1.3));
          h = 0.14 + 0.30 * broad + 0.38 * Math.pow(pyr, 1.35) + 0.34 * escarp;
        } else if (pal.mode === 'fuji') {
          // Soft undulating sakura hills crowned by a sweeping iconic pyramidal volcanic peak (Image 7)
          const da = ((a - 1.1 + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
          const fuji = Math.exp(-da * da * 5.8);
          h = 0.16 + 0.34 * broad + 0.18 * Math.pow(pyr, 1.4) + 0.76 * fuji;
        } else if (pal.mode === 'headland') {
          // Gentle sunlit pastoral hills & distant coastal headlands (Image 12)
          const headland = smoothstep(0.46, 0.82, broad) * (0.45 + 0.55 * pyr);
          h = 0.08 + 0.26 * broad + 0.52 * headland;
        } else if (pal.mode === 'volcanic' || pal.mode === 'cavern') {
          h = 0.36 + 0.44 * Math.pow(pyr, 1.25) + 0.16 * spur;
        } else if (pal.mode === 'karst') {
          h = 0.16 + 0.62 * Math.pow(pyr, 1.55) + 0.16 * broad;
        } else if (pal.mode === 'reef') {
          h = 0.16 + 0.36 * broad + 0.38 * Math.pow(pyr, 1.4);
        } else {
          h = 0.14 + 0.38 * broad + 0.36 * Math.pow(pyr, 1.45) + 0.10 * spur;
        }
        const rawH = h * pal.amp * hScale;
        // Subtle 2.5-3.5m Minecraft terrace contour on near/mid rings only (never tall blocky columns!)
        hs[i] = Math.max(22, terrace > 0 ? (Math.round(rawH / terrace) * terrace * 0.35 + rawH * 0.65) : rawH);
      }
      // 1-pass circular smoothing to guarantee crisp sweeping pyramidal ridgelines with zero single-segment spikes
      const hsSmooth = new Float32Array(segs);
      for (let i = 0; i < segs; i++) {
        hsSmooth[i] = 0.20 * hs[(i - 1 + segs) % segs] + 0.60 * hs[i] + 0.20 * hs[(i + 1) % segs];
      }
      // 5 vertical bands per segment: mist base -> foothills -> mid rock -> upper slope/snowline -> sunlit crest
      const BANDS = 5;
      for (let i = 0; i <= segs; i++) {
        const ii = i % segs;
        const prevH = hsSmooth[(ii - 1 + segs) % segs], nextH = hsSmooth[(ii + 1) % segs];
        const a = (i / segs) * Math.PI * 2;
        const x = Math.cos(a) * R, z = Math.sin(a) * R;
        // Directional facet lighting: slopes facing the sun catch warm highlight, opposite slopes get cool atmospheric shadow
        const sunSide = Math.sin(a - sunRad);
        const slopeDir = clamp((nextH - prevH) * 0.045 * (sunSide >= 0 ? 1 : -1), -0.35, 0.35);
        const sunRim = 0.5 + 0.5 * Math.cos(a - sunRad);
        const facetLight = clamp(0.92 + slopeDir * 0.55 + (sunRim - 0.5) * 0.14, 0.68, 1.16);
        const shadowMix = clamp(-slopeDir * 0.85, 0, 0.32);
        const topH = hsSmooth[ii];
        const y0 = baseY - 38;
        const y1 = baseY + topH * 0.28 + 42;
        const y2 = baseY + topH * 0.58 + 46;
        const y3 = baseY + topH * 0.82 + 50;
        const y4 = baseY + topH + 54;
        pos.push(x, y0, z, x, y1, z, x, y2, z, x, y3, z, x, y4, z);
        const snowPeak = (pal.mode === 'alpine' || pal.mode === 'fuji') && topH > pal.amp * hScale * 0.44;
        const highSnow = (pal.mode === 'alpine' || pal.mode === 'fuji') && topH > pal.amp * hScale * 0.60;
        // Band 0: mist base
        tmp.copy(cLow).lerp(fogC, Math.min(0.95, fogMix * 0.84 + 0.28));
        col.push(tmp.r, tmp.g, tmp.b);
        // Band 1: lower forested/piedmont slope
        tmp.copy(cLow).lerp(cMid, 0.28 + sunRim * 0.18).lerp(cShadow, shadowMix * 0.65).multiplyScalar(facetLight).lerp(fogC, fogMix * 0.78);
        col.push(tmp.r, tmp.g, tmp.b);
        // Band 2: mid cliff / stratified rock band
        tmp.copy(cMid).lerp(pal.mode === 'canyon' ? cTop : cMid, pal.mode === 'canyon' ? 0.32 : 0).lerp(cShadow, shadowMix).multiplyScalar(facetLight).lerp(sunC, sunRim * 0.10).lerp(fogC, fogMix * 0.64);
        col.push(tmp.r, tmp.g, tmp.b);
        // Band 3: upper snowfield / canyon rim shoulder
        tmp.copy(highSnow ? cTop : pal.mode === 'canyon' || pal.mode === 'golden_dune' ? cTop : cMid)
          .lerp(snowPeak ? cTop : cMid, snowPeak ? 0.58 : 0.25)
          .lerp(cShadow, shadowMix * 0.85)
          .multiplyScalar(0.94 + 0.08 * facetLight)
          .lerp(sunC, sunRim * 0.14)
          .lerp(fogC, fogMix * 0.54);
        col.push(tmp.r, tmp.g, tmp.b);
        // Band 4: summit crest
        tmp.copy(snowPeak || pal.mode === 'cavern' || pal.mode === 'volcanic' || pal.mode === 'reef' || pal.mode === 'golden_dune' ? cTop : cMid)
          .lerp(cShadow, shadowMix * 0.60)
          .multiplyScalar(0.96 + 0.08 * facetLight)
          .lerp(sunC, sunRim * 0.20)
          .lerp(horC, fogMix * 0.52);
        col.push(tmp.r, tmp.g, tmp.b);
      }
      for (let i = 0; i < segs; i++) {
        const v0 = baseV + i * BANDS, v1 = baseV + (i + 1) * BANDS;
        for (let b = 0; b < BANDS - 1; b++) {
          idx.push(v0 + b, v0 + b + 1, v1 + b + 1, v0 + b, v1 + b + 1, v1 + b);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(pos.length / 3 < 65535 ? new THREE.BufferAttribute(new Uint16Array(idx), 1) : idx);
    geo.computeBoundingSphere();
    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true, fog: false, side: THREE.DoubleSide, depthWrite: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(this.start.x, 0, this.start.z);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    this.group.add(mesh);
    this.backdropMesh = mesh;
    this._roadDisposables.push(geo, mat);
  }
  setBackdropVisible(visible) {
    if (this.backdropMesh) this.backdropMesh.visible = !!visible;
  }
  // Riviera: a precomputed field of 'distance inland from the sea' (negative at sea), 8 m grid
  _coastSetup(B) {
    const poly = B.sea, G = 8, x0 = -1700, z0 = -1900, W = 450, H = 560;
    const inside = (x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
    const f = new Float32Array(W * H);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const x = x0 + i * G, z = z0 + j * G;
      let d = 1e9;
      for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
        const [ax, az] = poly[b], [bx, bz] = poly[a], sx = bx - ax, sz = bz - az, l = sx * sx + sz * sz;
        const t = clamp(((x - ax) * sx + (z - az) * sz) / l, 0, 1);
        d = Math.min(d, Math.hypot(ax + sx * t - x, az + sz * t - z));
      }
      f[j * W + i] = inside(x, z) ? -d : d;
    }
    this.coastF = { f, G, x0, z0, W, H };
  }
  inland(x, z) {
    const c = this.coastF, fx = clamp((x - c.x0) / c.G, 0, c.W - 1.001), fz = clamp((z - c.z0) / c.G, 0, c.H - 1.001);
    const i = Math.floor(fx), j = Math.floor(fz), tx = fx - i, tz = fz - j, f = c.f, W = c.W;
    return lerp(lerp(f[j * W + i], f[j * W + i + 1], tx), lerp(f[(j + 1) * W + i], f[(j + 1) * W + i + 1], tx), tz);
  }
  inTunnel(s) { const T = this.B.tunnel; return !!T && s >= T[0] && s <= T[1]; }

  // figure-8: find where the lap crosses itself (reused before setHeights & in _bridgeSetup)
  _findCrossing() {
    const t = this.track, N = t.N;
    let best = 1e18, ia = 0, ib = 0;
    for (let i = 0; i < N; i += 4) for (let j = i + 300; j < N; j += 4) {
      if (N - (j - i) < 300) continue;
      const d = (t.X[i] - t.X[j]) ** 2 + (t.Z[i] - t.Z[j]) ** 2;
      if (d < best) { best = d; ia = i; ib = j; }
    }
    for (let k = -4; k <= 4; k++) for (let m = -4; m <= 4; m++) {
      const i = (ia + k + N) % N, j = (ib + m + N) % N, d = (t.X[i] - t.X[j]) ** 2 + (t.Z[i] - t.Z[j]) ** 2;
      if (d < best) { best = d; ia = i; ib = j; }
    }
    return { ia, ib, x: (t.X[ia] + t.X[ib]) * 0.5, z: (t.Z[ia] + t.Z[ib]) * 0.5 };
  }
  // figure-8: lift the second pass onto a bridge
  _bridgeSetup(minH) {
    const t = this.track, N = t.N;
    const { ia, ib } = this._crossHint || this._findCrossing();
    t.setCrossing(ia, ib, this.hw + 7);
    // clearance: the upper pass rises, the lower one dips a little, both with gentle ramps
    const need = t.H[ia] + 10.5 - t.H[ib];
    if (need > 0) {
      let down = Math.min(need * 0.4, Math.max(0, t.H[ia] - minH - 0.5)), up = need - down;
      const bump = (i0, amp) => {
        const W = Math.max(200, 34 * amp);
        for (let k = -Math.ceil(W); k <= Math.ceil(W); k++) { const i = (i0 + k + N) % N; t.H[i] += amp * 0.5 * (1 + Math.cos(Math.PI * k / W)); }
      };
      bump(ib, up); if (down > 0) bump(ia, -down);
    }
  }
  // deck of the natural mossy rock & earth land-bridge arch over the lower pass (keeping smooth figure-8 clearance!)
  buildBridge(ox, oz, size, put) {
    const t = this.track, c = t.cross, A = this.A;
    if (ox > c.x + 65 || ox + size < c.x - 65 || oz > c.z + 65 || oz + size < c.z - 65) return;
    for (let z = oz - 1; z <= oz + size; z++) for (let x = ox - 1; x <= ox + size; x++) {
      if (Math.abs(x - c.x) > 62 || Math.abs(z - c.z) > 62) continue;
      const a = t._nearWin(x + 0.5, z + 0.5, c.iLow, t.qa), ad = a.d;
      if (ad > c.R + 4.5) continue;
      const b = t._nearWin(x + 0.5, z + 0.5, c.iUp, t.qb);
      if (b.d > this.hw + 1.8) continue;
      // keep bridge voxel top faces (y+1) strictly below the smooth upper road ribbon (never poking through asphalt)
      const y = Math.floor(b.h - 1.15), ends = smoothstep(c.R - 6, c.R + 4.0, ad), r = hash2(x, z, 74);
      const minClearY = ad < this.hw + 3.2 ? Math.ceil(a.h) + 7 : Math.floor(a.h) - 2;
      const topTile = b.d > this.hw + 0.5 ? (r < 0.42 ? A.moss : r < 0.80 ? A.grass : A.cherry_leaves) : (r < 0.35 ? A.mossycobble : A.stone);
      put(x, y, z, topTile, topTile === A.cherry_leaves);
      const th = 2 + Math.round(ends * 6 + r);
      for (let k = 1; k <= th; k++) {
        if (y - k < minClearY) break;
        const hv = hash2(x, z + k, 75);
        const bt = (k === 1 && b.d > this.hw + 0.4 && hv < 0.38) ? A.moss
          : hv < 0.34 ? A.mossycobble : hv < 0.68 ? A.stone : A.cobble;
        put(x, y - k, z, bt);
      }
    }
  }

  structAt(gx, gz, needVox = true) {
    const k = gx + ',' + gz;
    let st = this.structCache.get(k);
    if (st === undefined) {
      st = pickStructure(this, gx, gz);
      if (st) {
        st.vox = null;
        st.ground = null;
      }
      this.structCache.set(k, st);
    }
    if (st && needVox && !st.vox) {
      st.vox = buildStructure(this, st);
      st.ground = new Map();
      this._structVoxKeys.push(k);
      // Bound retained structure voxel maps (FIFO eviction) so multi-lap sessions stay lean in RAM
      if (this._structVoxKeys.length > 96) {
        const oldK = this._structVoxKeys.shift();
        if (oldK !== k) {
          const oldSt = this.structCache.get(oldK);
          if (oldSt) { oldSt.vox = null; oldSt.ground = null; }
        }
      }
    }
    return st;
  }
  structsNear(x0, z0, x1, z1, needVox = true) {
    const G = this.structGrid, out = [];
    for (let gx = Math.floor((x0 - 130) / G); gx <= Math.floor((x1 + 130) / G); gx++)
      for (let gz = Math.floor((z0 - 130) / G); gz <= Math.floor((z1 + 130) / G); gz++) {
        const st = this.structAt(gx, gz, needVox);
        if (st) out.push(st);
      }
    return out;
  }
  // Las Vegas 5-Zone Raw Volcanic Nether (~6.8 km lap):
  //   1. fortress (26%: u >= 0.90 || u < 0.16) — Volcanic Blackstone & Obsidian Arches over glowing lava seas
  //   2. crimson  (22%: 0.16..0.38)            — Dense Crimson Forest, shroomlights, weeping vines & lava curtains
  //   3. warped   (24%: 0.38..0.62)            — Vivid Cyan Warped Forest contrasting with Crimson across glowing lava lake!
  //   4. basalt   (18%: 0.62..0.80)            — Basalt Deltas, jagged blackstone columns & magma-rimmed lava pools
  //   5. soul     (10%: 0.80..0.90)            — Soul Sand Valley, bleached bone fossils & raw blue soul-fire vents
  netherZone(s) {
    if (this.st !== 'nether') return 'crimson';
    const N = this.track ? this.track.N : 6826;
    const u = (((s % N) + N) % N) / N;
    if (u >= 0.90 || u < 0.16) return 'fortress';
    if (u < 0.38) return 'crimson';
    if (u < 0.62) return 'warped';
    if (u < 0.80) return 'basalt';
    return 'soul';
  }
  netherRegion(x, z) {
    if (this.st !== 'nether' || !this.track) {
      const v = this.noise3.fbm(x / 420 + 9, z / 420 - 4, 3);
      if (v > 0.22) return 'crimson';
      if (v < -0.25) return 'warped';
      return 'rack';
    }
    const q = this.track.near(x + 0.5, z + 0.5, false);
    const warp = this.noise3.fbm(x / 220 + 5, z / 220 - 3, 2) * 140;
    const N = this.track.N;
    const s = q.d < 1e8 ? q.s + warp : (x * 2 + z * 3);
    const u = (((s % N) + N) % N) / N;
    if (u >= 0.90 || u < 0.16) {
      // Volcanic obsidian & blackstone ridge fringed by Crimson cliffs
      return this.noise2.n2(x / 70, z / 70) > 0.28 ? 'crimson' : 'fortress';
    }
    if (u < 0.38) return 'crimson';
    if (u < 0.62) {
      // Iconic dual-coast lava lake contrast: cyan Warped Forest on one shore, scarlet Crimson Forest across the lava lake!
      if (u < 0.54 && q.d < 1e8 && q.lat < -14 + 22 * this.noise2.n2(x / 95, z / 95)) return 'crimson';
      return 'warped';
    }
    if (u < 0.80) return 'basalt';
    return 'soul';
  }
  // Miami 4-Zone Untouched Ocean Biomes (~5.9 km lap beneath sunlit ocean surface at y=72):
  //   1. coral_reef     (36%: u >= 0.88 || u < 0.24) — Warm Ocean sprawling multi-color branching coral reefs & turtles/fish
  //   2. ruins          (24%: 0.24..0.48)            — Sunlit eroded limestone/sandstone shelves, sea stacks & coral arches
  //   3. kelp_shipwreck (24%: 0.48..0.72)            — Lush towering kelp forests, coral shoals & dolphins
  //   4. monument_deep  (16%: 0.72..0.88)            — Deep sapphire ocean trench, rock stacks & hydrothermal magma bubble vents
  oceanZone(s) {
    if (this.st !== 'ocean') return 'coral_reef';
    const N = this.track ? this.track.N : 5933;
    const u = (((s % N) + N) % N) / N;
    if (u >= 0.88 || u < 0.24) return 'coral_reef';
    if (u < 0.48) return 'ruins';
    if (u < 0.72) return 'kelp_shipwreck';
    return 'monument_deep';
  }
  // Jeddah 2-Biome Subterranean Circuit (~6.07 km lap — Deep Dark ~52% & Lush Caves ~48%, ZERO dripstone/amethyst):
  //   1. deepdark_sanctum (28%: u >= 0.88 || u < 0.16) — Smooth Terraced Deep Dark Sculk Caverns
  //   2. lush_river       (26%: 0.16..0.42)            — Mossy Stone Terraces, Crystal Pools & Glow-Berry Curtains
  //   3. deepdark_chasm   (24%: 0.42..0.66)            — Broad Vaulted Deep Dark Sculk Canyons
  //   4. lush_waterfall   (22%: 0.66..0.88)            — Lush Glow-Berry Waterfall Grottos & Azalea Terraces
  caveSubZone(s) {
    if (this.st !== 'deepdark') return 'deepdark_sanctum';
    const N = this.track ? this.track.N : 6069;
    const u = (((s % N) + N) % N) / N;
    if (u >= 0.88 || u < 0.16) return 'deepdark_sanctum';
    if (u < 0.42) return 'lush_river';
    if (u < 0.66) return 'deepdark_chasm';
    return 'lush_waterfall';
  }
  caveZone(s) {
    if (this.st !== 'deepdark') return 'deepdark';
    const sub = this.caveSubZone(s);
    if (sub === 'lush_river' || sub === 'lush_waterfall') return 'lush';
    return 'deepdark';
  }
  // Dramatic Jeddah cave spatial sculpture: alternates smoothly between Tight Claustrophobic Cave Squeezes
  // (halfW 16-20m, ceilH 14-17m), Asymmetric Half-Open Canyons, and COLOSSAL Mega-Caverns (halfW 64-92m, ceilH 44-62m)!
  caveProfile(s, lat = 0) {
    const t = this.track, N = t ? t.N : 6069;
    const si = ((Math.round(s) % N) + N) % N;
    const u = si / N;
    const sub = this.caveSubZone(si);
    const px = t ? t.X[si] : si * 0.7;
    const pz = t ? t.Z[si] : si * 0.5;
    // Smooth periodic spatial story (C1-smooth smoothstep envelopes over ~200m transitions, seamless around u=0/1!)
    const seg = (a, b, edge = 0.028) => {
      if (a < b) return smoothstep(a - edge, a + edge, u) * (1 - smoothstep(b - edge, b + edge, u));
      return Math.max(smoothstep(a - edge, a + edge, u), 1 - smoothstep(b - edge, b + edge, u));
    };
    const megaDD1 = seg(0.91, 0.065);  // Start/Finish -> Sector 1 Colossal Deep Dark Mega-Abyss (Ref 2!)
    const megaLush1 = seg(0.24, 0.42); // Sector 2 Colossal Lush Waterfall Cathedral (Ref 3!)
    const asymDD = seg(0.42, 0.52);    // Asymmetric Half-Open Deep Dark Cliff + Abyss Canyon
    const megaDD2 = seg(0.58, 0.665);  // Back-Straight Grand Deep Dark Mega-Abyss
    const asymLush = seg(0.665, 0.745);// Asymmetric Lush Waterfall Cliff + Sunken Emerald Lake
    const megaLush2 = seg(0.745, 0.825);// Colossal Lush Glow-Berry Waterfall Cathedral
    const megaAll = clamp(megaDD1 + megaLush1 + megaDD2 + megaLush2, 0, 1);
    const asymAll = clamp(asymDD + asymLush, 0, 1);
    const openness = clamp(megaAll + 0.72 * asymAll, 0, 1);
    // Smooth organic cave-wall undulation
    const org = this.noise.fbm(px / 180 + 3.1, pz / 180 - 5.4, 2);
    const org2 = this.noise2.fbm(px / 95 - 7.3, pz / 95 + 4.1, 2);
    // Base squeeze vs colossal mega-cavern half-width & vault height
    const wSym = lerp(18.0, 80.0, megaAll) + org * lerp(2.2, 10.0, megaAll) + org2 * lerp(1.2, 4.5, megaAll);
    // Smooth left-vs-right asymmetry across centerline (lat=0 -> C-infinity continuous -> zero roof seam!)
    const sideBlend = Math.tanh(lat / 10.0); // -1 left, +1 right
    const asymSide = asymDD > asymLush ? sideBlend : -sideBlend; // DD canyon opens right, Lush canyon opens left
    const wAsymL = lerp(18.5, 76.0, smoothstep(-0.25, 0.55, asymSide));
    const halfW = clamp(lerp(wSym, wAsymL + org * 6.0, asymAll), 16.0, 94.0);
    // Dramatic ceiling contrast: 14.5-17.5m tight squeeze -> 46-62m soaring cathedral dome!
    const ceilBase = lerp(15.5, 55.0, megaAll);
    const ceilAsym = 44.0 + org * 5.0;
    const ceilH = clamp(lerp(ceilBase, ceilAsym, asymAll) + org * lerp(1.4, 6.0, openness), 14.5, 64.0);
    // Flanking Deep Dark abyss plunge depth (22-30m deep suspended chasm in mega-abyss & open canyon side!)
    const openSide = clamp(megaAll + asymAll * smoothstep(-0.15, 0.45, asymSide), 0, 1);
    const abyssDepth = (sub === 'lush_river' || sub === 'lush_waterfall') ? lerp(4.0, 14.5, openSide) : lerp(2.0, 29.0, openSide);
    return { sub, halfW, ceilH, openness, openSide, abyssDepth };
  }
  isAncientSector(s) {
    return this.st === 'deepdark' && this.caveZone(s) === 'deepdark';
  }
  // Fast coarse track proximity for out-of-grid minimap sampling (runs only when painting minimap canvas)
  _nearestTrackCoarse(x, z) {
    const t = this.track, N = t.N, X = t.X, Z = t.Z;
    let bestD2 = 1e18, bestI = 0;
    for (let i = 0; i < N; i += 24) {
      const dx = x - X[i], dz = z - Z[i], d2 = dx * dx + dz * dz;
      if (d2 < bestD2) { bestD2 = d2; bestI = i; }
    }
    return { d: Math.sqrt(bestD2), s: bestI };
  }
  // Clean floor-biome minimap sampler for Jeddah (cave), Las Vegas (nether), and Miami (ocean).
  // Samples smooth biome palettes & elevation contours — NEVER noisy ceiling static!
  minimapSample(x, z) {
    if (this.st === 'nether') {
      const q = this.track.near(x + 0.5, z + 0.5, false);
      let d = q.d, s = q.s;
      if (d > 1e8) { const co = this._nearestTrackCoarse(x, z); d = co.d; s = co.s; }
      const c = this.column(Math.floor(x), Math.floor(z));
      const kind = d < this.hw ? 1 : d < this.hw + 3.5 ? 2 : 0;
      const outerFade = smoothstep(140, 620, d);
      if (c.fluid === 2) {
        // Bright glowing orange-gold lava sea
        const gl = 0.92 + 0.10 * this.noise3.n2(x / 36, z / 36);
        const f = lerp(1.0, 0.72, outerFade);
        return { r: clamp(Math.round(244 * gl * f), 10, 255), g: clamp(Math.round(112 * gl * f), 10, 255), b: clamp(Math.round(22 * gl * f), 8, 255), h: this.lava, fluid: 2, kind, zone: 'lava' };
      }
      const reg = this.netherRegion(x, z);
      const n2 = this.noise2.n2(x / 55, z / 55);
      let r, g, b;
      if (reg === 'crimson') { r = lerp(132, 186, 0.5 + 0.5 * n2); g = lerp(24, 38, 0.5 + 0.5 * n2); b = lerp(32, 46, 0.5 + 0.5 * n2); }
      else if (reg === 'warped') { r = lerp(18, 34, 0.5 + 0.5 * n2); g = lerp(136, 186, 0.5 + 0.5 * n2); b = lerp(132, 174, 0.5 + 0.5 * n2); }
      else if (reg === 'fortress') { r = lerp(48, 76, 0.5 + 0.5 * n2); g = lerp(34, 48, 0.5 + 0.5 * n2); b = lerp(42, 58, 0.5 + 0.5 * n2); if (n2 > 0.62) { r = 212; g = 88; b = 34; } }
      else if (reg === 'soul') { r = lerp(74, 102, 0.5 + 0.5 * n2); g = lerp(58, 82, 0.5 + 0.5 * n2); b = lerp(52, 74, 0.5 + 0.5 * n2); if (n2 > 0.55) { r = 46; g = 196; b = 216; } }
      else { r = lerp(58, 86, 0.5 + 0.5 * n2); g = lerp(54, 78, 0.5 + 0.5 * n2); b = lerp(66, 92, 0.5 + 0.5 * n2); }
      const lit = lerp(1.08, 0.54, outerFade);
      return { r: clamp(Math.round(r * lit), 8, 255), g: clamp(Math.round(g * lit), 8, 255), b: clamp(Math.round(b * lit), 8, 255), h: c.h, fluid: 0, kind, zone: reg };
    }
    if (this.st === 'ocean') {
      const q = this.track.near(x + 0.5, z + 0.5, false);
      let d = q.d, s = q.s;
      if (d > 1e8) { const co = this._nearestTrackCoarse(x, z); d = co.d; s = co.s; }
      const n1 = this.noise.fbm(x / 180, z / 180, 2);
      const n2 = this.noise2.fbm(x / 85 + 3.7, z / 85 - 2.9, 2);
      const n3 = this.noise3.n2(x / 32, z / 32);
      const sWarp = s + smoothstep(30, 180, d) * 160 * n1;
      const oz = this.oceanZone(sWarp);
      const outerFade = smoothstep(130, 560, d);
      const kind = d < this.hw ? 1 : d < this.hw + 3.5 ? 2 : 0;
      const h = this.B.base + 5 * n1;
      let r, g, b;
      if (oz === 'coral_reef') {
        // Sunlit warm turquoise sand dotted with colorful pink, blue, purple, yellow & red coral reef clusters!
        if (n2 > 0.14) {
          const ci = Math.floor(hash2(Math.floor(x / 18), Math.floor(z / 18), 67) * 5);
          const pal = [[232, 92, 168], [52, 134, 244], [242, 206, 56], [174, 82, 224], [228, 64, 72]];
          [r, g, b] = pal[ci];
        } else {
          r = lerp(32, 98, 0.5 + 0.5 * n3); g = lerp(152, 206, 0.5 + 0.5 * n3); b = lerp(188, 214, 0.5 + 0.5 * n3);
        }
      } else if (oz === 'ruins') {
        // Warm sunlit sandstone reef shelves & coral shoals
        if (n2 > 0.22) { r = 198; g = 182; b = 136; }
        else if (n2 < -0.18) { r = 216; g = 96; b = 166; }
        else { r = 38; g = 148; b = 184; }
      } else if (oz === 'kelp_shipwreck') {
        // Lush emerald kelp forest beds over sunlit azure ocean
        const kelp = smoothstep(-0.1, 0.35, n2);
        r = lerp(24, 38, kelp); g = lerp(124, 168, kelp); b = lerp(168, 112, kelp);
      } else {
        // Deep sapphire ocean trench + glowing teal mineral seams
        if (n2 > 0.26) { r = 74; g = 212; b = 204; }
        else { r = lerp(14, 26, 0.5 + 0.5 * n3); g = lerp(66, 108, 0.5 + 0.5 * n3); b = lerp(126, 168, 0.5 + 0.5 * n3); }
      }
      const lit = lerp(1.06, 0.58, outerFade);
      return { r: clamp(Math.round(r * lit), 8, 255), g: clamp(Math.round(g * lit), 8, 255), b: clamp(Math.round(b * lit), 8, 255), h, fluid: 0, kind, zone: oz };
    }
    if (!this.isCave) return null;
    const q = this.track.near(x + 0.5, z + 0.5, false);
    let d = q.d, s = q.s;
    if (d > 1e8) {
      const co = this._nearestTrackCoarse(x, z);
      d = co.d; s = co.s;
    }
    const n1 = this.noise.fbm(x / 220, z / 220, 2);
    const n2 = this.noise2.fbm(x / 125 + 7.3, z / 125 - 4.1, 2);
    const n3 = this.noise3.n2(x / 52, z / 52);
    // Organic geological warp on biome zone boundaries away from the track (eliminates straight Voronoi seams!)
    const sWarp = s + smoothstep(28, 190, d) * 185 * n1;
    const sub = this.caveSubZone(sWarp);
    const corridor = 1 - smoothstep(20, 130, d);
    const outerFade = smoothstep(85, 520, d);
    // Smooth terraced cavern contour elevation (painterly Minecraft map contours — zero pixel static!)
    const wall = smoothstep(22, 110, d) * (24 + 12 * n1);
    const h = this.B.base + 4.0 * n1 + Math.floor(wall / 6) * 6;
    let r, g, b, fluid = 0;
    const kind = d < this.hw ? 1 : d < this.hw + 3.5 ? 2 : 0;
    if (sub === 'lush_river' || sub === 'lush_waterfall') {
      // Lush Caves: rich emerald moss terraces, deep reflective turquoise lakes & warm golden glow-berry accents
      if (d > this.hw + 7 && d < 105 && n2 < -0.10) {
        r = 18; g = 166; b = 176; fluid = 1;
      } else {
        const moss = smoothstep(-0.26, 0.22, n2 + corridor * 0.22);
        r = lerp(42, 62, moss); g = lerp(48, 152, moss); b = lerp(46, 48, moss);
        if (n3 > 0.50 && moss > 0.42) { r = 228; g = 182; b = 52; }
      }
    } else {
      // Deep Dark: abyssal dark obsidian-slate contrasted with vivid electric-cyan creeping sculk carpets
      const sculk = smoothstep(-0.14, 0.30, n2 + corridor * 0.20);
      r = lerp(14, 8, sculk); g = lerp(18, 128, sculk); b = lerp(26, 152, sculk);
      if (n3 > 0.48 && sculk > 0.42) { r = 42; g = 218; b = 232; }
    }
    // Gently illuminate the underground cavern corridor around the circuit while fading deep bedrock cleanly
    const lit = lerp(1.10, 0.48, outerFade) * (0.94 + 0.08 * n1);
    if (fluid === 0) { r *= lit; g *= lit; b *= lit; }
    else { r *= lerp(1.0, 0.65, outerFade); g *= lerp(1.0, 0.65, outerFade); b *= lerp(1.0, 0.65, outerFade); }
    return {
      r: clamp(Math.round(r), 8, 255),
      g: clamp(Math.round(g), 8, 255),
      b: clamp(Math.round(b), 8, 255),
      h, fluid, kind, zone: sub,
    };
  }

  // ---- Deterministic rhythmic track & flanking-terrain elevation sculpture
  // STRICT EXCLUSION: returns 0 for `shore` (Monaco) and `jungle` (Interlagos) so their elevation is untouched.
  // For the other 12 tracks: adds smooth periodic climbs, crests, swooping dips, and deliberate flat breather
  // plateaus that blend seamlessly into surrounding terrain with zero harsh trenches or cliffs.
  // ---- Precomputed C-infinity smooth 2D Gaussian elevation-wave field (ZERO Voronoi tears on tight esses/hairpins!)
  // STRICT EXCLUSION: returns null for `shore` (Monaco) and `jungle` (Interlagos) so their elevation is bit-identical to main.
  _buildElevWaveGrid() {
    const st = this.st, t = this.track;
    if (st === 'shore' || st === 'jungle' || !t) return null;
    const cfg = {
      plains:     { amp: 14.5, bias: 6.5,  fadeR: 155, w: [[2, 0.35, 0.52], [3, -0.80, 0.34], [5, 1.10, 0.14]], flats: [[0.0, 0.055], [0.46, 0.055], [0.80, 0.045]] },
      darkforest: { amp: 16.5, bias: 7.0,  fadeR: 150, w: [[2, -0.45, 0.50], [3, 1.05, 0.36], [4, 2.20, 0.14]], flats: [[0.0, 0.070], [0.36, 0.055], [0.72, 0.055]] },
      peaks:      { amp: 20.5, bias: 9.5,  fadeR: 165, w: [[2, 0.20, 0.48], [3, -1.15, 0.34], [4, 0.70, 0.18]], flats: [[0.0, 0.065], [0.54, 0.055], [0.84, 0.045]] },
      arctic:     { amp: 15.0, bias: 6.5,  fadeR: 98,  w: [[2, 0.85, 0.52], [3, -0.60, 0.32], [5, 1.85, 0.16]], flats: [[0.0, 0.060], [0.48, 0.055], [0.82, 0.045]] },
      ocean:      { amp: 14.5, bias: 3.5,  fadeR: 145, w: [[2, -0.30, 0.50], [3, 0.90, 0.34], [5, -1.40, 0.16]], flats: [[0.0, 0.055], [0.44, 0.050], [0.78, 0.045]] },
      deepdark:   { amp: 15.5, bias: 6.5,  fadeR: 135, w: [[2, 0.55, 0.48], [3, -0.95, 0.34], [5, 0.40, 0.18]], flats: [[0.0, 0.060], [0.42, 0.050], [0.76, 0.050]] },
      nether:     { amp: 16.5, bias: 6.0,  fadeR: 155, w: [[2, -0.65, 0.50], [3, 0.75, 0.34], [4, -1.80, 0.16]], flats: [[0.0, 0.060], [0.52, 0.065], [0.85, 0.045]] },
      desert:     { amp: 17.5, bias: 6.5,  fadeR: 155, w: [[2, 1.10, 0.48], [3, -0.45, 0.36], [5, 2.05, 0.16]], flats: [[0.0, 0.060], [0.46, 0.055], [0.78, 0.045]] },
      badlands:   { amp: 20.5, bias: 9.0,  fadeR: 165, w: [[2, 0.10, 0.44], [3, -0.70, 0.38], [5, 1.35, 0.18]], flats: [[0.0, 0.055], [0.56, 0.055], [0.86, 0.040]] },
      cherry:     { amp: 15.5, bias: 5.5,  fadeR: 145, w: [[2, -0.85, 0.50], [3, 0.65, 0.34], [5, -0.40, 0.16]], flats: [[0.0, 0.055], [0.50, 0.050]] },
      taiga:      { amp: 14.0, bias: 3.0,  fadeR: 160, w: [[2, 0.45, 0.50], [3, -1.10, 0.34], [4, 1.60, 0.16]], flats: [[0.0, 0.050], [0.34, 0.055], [0.74, 0.045]] },
      meadow:     { amp: 16.0, bias: 4.5,  fadeR: 160, w: [[2, -0.25, 0.52], [3, 1.15, 0.32], [4, -0.90, 0.16]], flats: [[0.0, 0.055], [0.42, 0.050], [0.76, 0.045]] },
    }[st];
    if (!cfg) return null;
    const N = t.N, TAU = Math.PI * 2, ch = this._crossHint || t.cross;
    const stepS = 10;
    const count = Math.ceil(N / stepS);
    const sx = new Float32Array(count), sz = new Float32Array(count), sv = new Float32Array(count);
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    for (let k = 0; k < count; k++) {
      const i = (k * stepS) % N;
      const px = t.X[i], pz = t.Z[i];
      sx[k] = px; sz[k] = pz;
      if (px < minX) minX = px; if (px > maxX) maxX = px;
      if (pz < minZ) minZ = pz; if (pz > maxZ) maxZ = pz;
      const u = i / N;
      let wave = 0;
      for (let j = 0; j < cfg.w.length; j++) {
        const [freq, ph, wt] = cfg.w[j];
        wave += Math.sin(TAU * freq * u + ph) * wt;
      }
      let flatMask = 1;
      for (let j = 0; j < cfg.flats.length; j++) {
        const [uc, hw] = cfg.flats[j];
        const du = Math.min(Math.abs(u - uc), 1 - Math.abs(u - uc));
        flatMask *= smoothstep(hw, hw + 0.055, du);
      }
      let crossFade = 1;
      if (ch) crossFade = smoothstep(55, 130, Math.hypot(px - ch.x, pz - ch.z));
      sv[k] = (cfg.bias + cfg.amp * wave) * flatMask * crossFade;
    }
    const G = 12;
    const pad = cfg.fadeR + 36;
    const x0 = Math.floor((minX - pad) / G) * G;
    const z0 = Math.floor((minZ - pad) / G) * G;
    const W = Math.ceil((maxX + pad - x0) / G) + 2;
    const H = Math.ceil((maxZ + pad - z0) / G) + 2;
    const data = new Float32Array(W * H);
    const fadeR = cfg.fadeR, fadeR2 = fadeR * fadeR;
    const cutR = fadeR + 64, cutR2 = cutR * cutR;
    // Smooth Gaussian IDW kernel (sigma = 50m) eliminates every Voronoi discontinuity across close esses & hairpins
    const inv2Sig2 = 1 / (2 * 50 * 50);
    for (let j = 0; j < H; j++) {
      const gz = z0 + j * G;
      const row = j * W;
      for (let i = 0; i < W; i++) {
        const gx = x0 + i * G;
        let num = 0, den = 0, minD2 = 1e18;
        for (let k = 0; k < count; k++) {
          const dx = gx - sx[k], dz = gz - sz[k], d2 = dx * dx + dz * dz;
          if (d2 < minD2) minD2 = d2;
          if (d2 > cutR2) continue;
          const w = Math.exp(-d2 * inv2Sig2);
          num += sv[k] * w;
          den += w;
        }
        if (minD2 >= fadeR2 || den <= 1e-12) continue;
        const radFade = 1 - smoothstep(26, fadeR, Math.sqrt(minD2));
        let val = (num / den) * radFade;
        if (ch) val *= smoothstep(55, 130, Math.hypot(gx - ch.x, gz - ch.z));
        data[row + i] = val;
      }
    }
    return { x0, z0, G, W, H, data };
  }

  trackElevationWave(x, z, d, s = -1) {
    const g = this._ewGrid;
    if (!g) return 0;
    const fx = (x - g.x0) / g.G, fz = (z - g.z0) / g.G;
    const i0 = Math.floor(fx), j0 = Math.floor(fz);
    if (i0 < 0 || j0 < 0 || i0 >= g.W - 1 || j0 >= g.H - 1) return 0;
    const tx = fx - i0, tz = fz - j0;
    const r0 = j0 * g.W + i0, r1 = r0 + g.W;
    const a = g.data[r0] + (g.data[r0 + 1] - g.data[r0]) * tx;
    const b = g.data[r1] + (g.data[r1 + 1] - g.data[r1]) * tx;
    return a + (b - a) * tz;
  }

  // ---- raw terrain (absolute block height). d = distance to track centreline
  terrainRaw(x, z, d, s = -1) {
    const n = this.noise, n2 = this.noise2, n3 = this.noise3, B = this.B, b = B.base;
    const away = smoothstep(28, 210, d);
    const nearSide = smoothstep(this.hw + 11, this.hw + 26, d);
    const wx = x + 55 * n3.n2(x / 340 + 7.1, z / 340 - 3.3), wz = z + 55 * n3.n2(x / 340 - 11.7, z / 340 + 5.9);
    const ew = (this.st === 'shore' || this.st === 'jungle') ? 0 : this.trackElevationWave(x, z, d, s);
    let h;
    switch (this.st) {
      case 'taiga': {
        // Sweeping terraced pine & giant-redwood valleys backed by smooth snow-dusted alpine peaks (Images 9 & 10)
        const hills = 34 * n.fbm(wx / 540, wz / 540, 4) + 12 * n.fbm(wx / 195, wz / 195, 3);
        const mask = smoothstep(-0.55, 0.18, n2.fbm(x / 1500 + 3, z / 1500, 3));
        const mount = 175 * Math.pow(n.ridge(wx / 640, wz / 640, 4), 1.55) * mask * (0.14 + 0.86 * away);
        h = b + hills + mount + ew;
        const rv = Math.abs(n2.n2(wx / 720, wz / 720));
        const river = (1 - smoothstep(0.025, 0.085, rv)) * nearSide;
        const lake = smoothstep(0.28, 0.44, n2.fbm(wx / 240, wz / 240, 2)) * nearSide * (1 - smoothstep(130, 260, d));
        const wb = Math.max(river, lake);
        h = lerp(h, this.water - 5, wb * smoothstep(this.water - 6, this.water + 34, h));
        break;
      }
      case 'jungle': {
        const hills = 30 * n.fbm(wx / 380, wz / 380, 4) + 12 * n.fbm(wx / 120, wz / 120, 3) + 4 * n.fbm(wx / 40, wz / 40, 2);
        const kmask = smoothstep(0.0, 0.45, n2.fbm(x / 800, z / 800, 2));
        const karst = 85 * Math.pow(n.ridge(wx / 170, wz / 170, 3), 4) * kmask * (0.2 + 0.8 * away);
        h = b + hills + karst;
        // Interlagos ("between the lakes"): shimmering tropical lagoons & winding emerald rainforest rivers right beside the circuit
        const rv = Math.abs(n2.n2(wx / 620, wz / 620));
        const river = (1 - smoothstep(0.025, 0.085, rv)) * nearSide;
        const lagoon = smoothstep(0.20, 0.36, n2.fbm(wx / 220, wz / 220, 2)) * nearSide;
        const wb = Math.max(river, lagoon);
        h = lerp(h, this.water - 5.5, wb * 0.96);
        break;
      }
      case 'desert': {
        // Pure Arabian/Saharan golden desert: sweeping silky sand dunes, wind-sculpted golden sandstone escarpments & palm oases!
        const duneRidge = 16 * Math.pow(n.ridge(wx / 185, wz / 360, 2), 1.35) + 13 * n.fbm(wx / 540, wz / 540, 3);
        const basinEnv = smoothstep(-0.14, -0.44, n.fbm(wx / 240 + 2.1, wz / 240 - 3.4, 2));
        const dunes = duneRidge * (1 - 0.58 * basinEnv);
        // Grand wind-sculpted golden sandstone desert escarpments & towering sand-dune ridges (ZERO red terracotta!)
        const mField = n2.fbm(wx / 580 + 2.4, wz / 580 - 1.8, 3);
        const escarpGate = smoothstep(0.14, 0.36, mField);
        const escarpShape = 34 + 54 * Math.pow(n.ridge(wx / 330, wz / 330, 3), 1.40) + 16 * Math.pow(n3.ridge(wx / 175, wz / 175, 2), 1.5);
        const escarp = escarpGate * escarpShape * smoothstep(55, 215, d);
        h = b + dunes + escarp + ew;
        // Sparkling emerald-turquoise palm-ringed desert oases nestled in low inter-dune basins near the circuit
        const oasis = smoothstep(0.22, 0.40, n2.fbm(wx / 205 + 3.1, wz / 205 - 2.4, 2)) * nearSide * (1 - escarpGate);
        h = lerp(h, this.water - 3.8, oasis);
        break;
      }
      case 'arctic': {
        // Image 11: Sweeping terraced snowy tundra hills carved by a crisp winding glacier-blue river valley!
        const hills = 16 * n.fbm(wx / 320, wz / 320, 3) + 5 * n.fbm(wx / 120, wz / 120, 2);
        const mask = smoothstep(-0.12, 0.38, n2.fbm(x / 1300, z / 1300, 3));
        const mount = 155 * Math.pow(n.ridge(wx / 620, wz / 620, 4), 1.55) * mask * smoothstep(220, 580, d);
        h = b + 5 + hills + mount + ew;
        // Winding glacier-blue river cutting cleanly through the snowy valley alongside the circuit (100% clear of road)
        const rv = Math.abs(n2.n2(wx / 450 + 2.1, wz / 450 - 1.7));
        const glacierRiver = (1 - smoothstep(0.028, 0.105, rv)) * nearSide * (1 - smoothstep(160, 310, d));
        const outerLake = smoothstep(115, 220, d + 42 * n2.n2(x / 260, z / 260)) * smoothstep(0.18, 0.42, n3.fbm(wx / 240, wz / 240, 2));
        h = lerp(h, this.water - 5.5, Math.max(glacierRiver, outerLake * 0.85));
        break;
      }
      case 'shore': {
        // stony shore: shallow warm water with reefs, cliffs straight out of the sea, windswept hills behind
        const di = this.inland(x, z) + 14 * n3.n2(x / 90, z / 90);
        if (di < 0) { h = this.water - 3 - Math.min(9, -di * 0.06) - 2.5 * n.fbm(x / 30, z / 30, 2); break; }
        const slope = 2.5 + 64 * smoothstep(0, 360, di) + 10 * n.fbm(wx / 160, wz / 160, 3);
        const hills = 120 * Math.pow(smoothstep(500, 1900, di), 1.3) * (0.4 + 0.6 * n.ridge(wx / 380, wz / 380, 4));
        h = this.water + slope + hills;
        const R = B.rock, ed = Math.min(x - R[0], R[2] - x, z - R[1], R[3] - z) + 18 * n2.n2(x / 60, z / 60);
        if (ed > 0) h = Math.max(h, this.water + 4 + 52 * smoothstep(0, 22, ed) + 3 * n.fbm(x / 40, z / 40, 2));
        break;
      }
      case 'darkforest': {
        // royal-park ground with tranquil woodland lakes & clearings beside the circuit
        h = b + 7 * n.fbm(wx / 460, wz / 460, 3) + 3 * n.fbm(wx / 120, wz / 120, 2) + 34 * Math.pow(n.ridge(wx / 900, wz / 900, 3), 2.5) * smoothstep(260, 760, d) + ew;
        const pond = smoothstep(0.28, 0.44, n2.fbm(wx / 185, wz / 185, 2)) * nearSide;
        const stream = (1 - smoothstep(0.02, 0.065, Math.abs(n3.n2(wx / 680, wz / 680)))) * nearSide;
        h = lerp(h, this.water - 4.2, Math.max(pond, stream));
        break;
      }
      case 'cherry': {
        // Image 7: Vivid green terraced cherry-blossom hillsides overlooking a winding azure river
        const hills = 22 * n.fbm(wx / 440, wz / 440, 4) + 7 * n.fbm(wx / 145, wz / 145, 3);
        const mask = smoothstep(-0.4, 0.2, n2.fbm(x / 1300, z / 1300, 3));
        const mount = 140 * Math.pow(n.ridge(wx / 620, wz / 620, 4), 1.55) * mask * (0.1 + 0.9 * away);
        h = b + hills + mount + ew;
        const cr = this.track && this.track.cross;
        const awayCross = cr ? smoothstep(65, 110, Math.hypot(x - cr.x, z - cr.z)) : 1;
        const rv = Math.abs(n2.n2(wx / 580, wz / 580));
        const river = (1 - smoothstep(0.028, 0.095, rv)) * nearSide * awayCross;
        const pond = smoothstep(0.24, 0.40, n2.fbm(wx / 210, wz / 210, 2)) * nearSide * awayCross * (1 - smoothstep(125, 245, d));
        h = lerp(h, this.water - 4.5, Math.max(river, pond));
        break;
      }
      case 'peaks': {
        // Monumental, ultra-broad sweeping pyramidal snow-blanketed Alpine massifs (Image 13 — ZERO skinny spires or ice columns!)
        const plat = b + 7.5 * n.fbm(wx / 460, wz / 460, 3) + 2.2 * n.fbm(wx / 165, wz / 165, 2) + ew;
        const massif = Math.pow(n.ridge(wx / 880, wz / 880, 4), 1.30);
        const shoulder = Math.pow(n2.ridge(wx / 520 + 4.3, wz / 520 - 2.9, 3), 1.48);
        const broadSlope = (245 * massif + 72 * shoulder * (0.40 + 0.60 * massif)) * smoothstep(55, 520, d);
        const foothill = 28 * Math.pow(Math.max(0, 0.5 + 0.5 * n2.fbm(wx / 320, wz / 320, 3)), 1.25) * smoothstep(32, 195, d);
        h = plat + broadSlope + foothill;
        const alpineLake = smoothstep(0.22, 0.38, n2.fbm(wx / 225 + 4.2, wz / 225 - 1.7, 2)) * nearSide * (1 - smoothstep(115, 230, d));
        h = lerp(h, this.water - 5.5, alpineLake);
        break;
      }
      case 'ocean': {
        // Multi-biome sunlit sea floor: gently undulating coral-reef sand shoals, eroded sandstone terraces,
        // lush kelp valleys, and dramatic deep-ocean trenches & layered rock stacks!
        const rip = 1.1 * Math.pow(n.ridge(x / 14, z / 34, 2), 2);
        const reef = 11 * Math.pow(Math.max(0, n2.fbm(wx / 95, wz / 95, 3)), 1.4) * (0.25 + 0.75 * nearSide);
        const rv = Math.abs(n3.n2(wx / 460, wz / 460));
        const ravine = (1 - smoothstep(0.02, 0.08, rv)) * 18 * nearSide;
        const outerStack = 34 * Math.pow(n.ridge(wx / 340, wz / 340, 4), 2.6) * smoothstep(90, 320, d);
        h = b + 5.5 * n.fbm(wx / 280, wz / 280, 3) + 2.6 * n.fbm(wx / 72, wz / 72, 2) + rip + reef - ravine + outerStack + ew;
        // Strictly keep road & near crests below water - 10 (y=62) and outer stacks below water - 5 (y=67)
        const seaCap = d < 32 ? this.water - 10 : this.water - 5;
        h = Math.min(h, seaCap);
        break;
      }
      case 'badlands': {
        // Monumental sweeping sloped red-rock canyon mountains flanking a glistening crystal-blue canyon river valley (Image 3!)
        const valley = b + 5.0 * n.fbm(wx / 380, wz / 380, 3) + ew;
        const mainRange = 88 * Math.pow(n.ridge(wx / 470, wz / 470, 4), 1.38);
        const canyonSpur = 42 * Math.pow(n2.ridge(wx / 250 + 3.2, wz / 250 - 4.7, 3), 1.55);
        const foothill = 20 * smoothstep(0.02, 0.44, n2.fbm(wx / 260, wz / 260, 3)) * smoothstep(28, 125, d);
        const mountains = (mainRange + canyonSpur * (0.35 + 0.65 * Math.min(1, mainRange / 50))) * smoothstep(42, 235, d) + foothill;
        h = valley + mountains;
        // Smooth, wide-banked crystal-blue desert canyon river winding alongside lower canyon floor (zero vertical sinkholes or curb slivers!)
        const badNear = smoothstep(this.hw + 14, this.hw + 42, d);
        const rv = Math.abs(n2.n2(wx / 520 + 1.8, wz / 520 - 2.3));
        const canyonRiver = (1 - smoothstep(0.025, 0.24, rv)) * badNear * (1 - smoothstep(160, 340, d));
        const valleyBend = smoothstep(0.02, 0.48, n3.fbm(wx / 270 - 2.4, wz / 270 + 3.8, 2)) * badNear * (1 - smoothstep(115, 245, d));
        const waterMask = Math.max(canyonRiver, valleyBend);
        // Gate smoothly by BOTH local terrain elevation AND track elevation wave so high canyon climbs never get abrupt sinkholes
        const floorGate = (1 - smoothstep(b + 4, b + 28, h)) * (1 - smoothstep(6, 20, ew));
        h = lerp(h, this.water - 3.4, waterMask * floorGate);
        break;
      }
      case 'meadow': {
        // Image 10: Sunlit fern & wildflower alpine meadow valley framed by Giant Redwoods & mossy brooks!
        const hills = 26 * n.fbm(wx / 480, wz / 480, 4) + 9 * n.fbm(wx / 170, wz / 170, 3);
        const mask = smoothstep(-0.55, 0.18, n2.fbm(x / 1500 + 3, z / 1500, 3));
        const mount = 185 * Math.pow(n.ridge(wx / 650, wz / 650, 4), 1.55) * mask * (0.12 + 0.88 * away);
        h = b + hills + mount + ew;
        // Sparkling alpine streams & mossy brooks weaving cleanly through the meadow clearings
        const rv = Math.abs(n2.n2(wx / 580, wz / 580));
        const brook = (1 - smoothstep(0.025, 0.09, rv)) * nearSide;
        const lake = smoothstep(0.20, 0.36, n2.fbm(wx / 220 - 2.3, wz / 220 + 5.1, 2)) * nearSide * (1 - smoothstep(130, 260, d));
        h = lerp(h, this.water - 4.8, Math.max(brook, lake) * smoothstep(this.water - 6, this.water + 34, h));
        break;
      }
      case 'plains': {
        // Image 12: Expansive sunlit rolling wildflower meadows overlooking sparkling lakes/inlets & dramatic distant headlands!
        const roll = 9 * n.fbm(wx / 580, wz / 580, 3) + 3.2 * n.fbm(wx / 190, wz / 190, 2);
        const headland = 64 * Math.pow(n.ridge(wx / 780, wz / 780, 4), 1.55) * smoothstep(260, 720, d);
        h = b + roll + headland + ew;
        const rv = Math.abs(n2.n2(wx / 640, wz / 640));
        const inlet = (1 - smoothstep(0.024, 0.088, rv)) * nearSide;
        const lake = smoothstep(0.18, 0.36, n2.fbm(wx / 235 + 1.9, wz / 235 - 3.7, 2)) * nearSide * (1 - smoothstep(170, 340, d));
        h = lerp(h, this.water - 4.4, Math.max(inlet, lake));
        break;
      }
      case 'nether': {
        // Image 6: Sweeping multi-level terraced Crimson & Warped forest cliffs overlooking expansive glowing lava lakes!
        const hills = 20 * n.fbm(wx / 380, wz / 380, 4) + 9 * n.fbm(wx / 140, wz / 140, 3);
        const rawCliffs = 56 * Math.pow(n.ridge(wx / 280, wz / 280, 4), 1.75) * smoothstep(48, 220, d);
        // Sculpt bold multi-level terraced Nether cliffs (4m steps blended smoothly)
        const cliffs = Math.floor(rawCliffs / 4.0) * 4.0 * 0.50 + rawCliffs * 0.50;
        const reg = this.netherRegion(x, z);
        // Broad glowing lava seas nestled cleanly below the Crimson/Warped terraces
        const seaNoise = n2.fbm(wx / 230, wz / 230, 3);
        const seaBias = reg === 'fortress' ? 0.16 : reg === 'warped' ? 0.13 : reg === 'crimson' ? 0.06 : 0.10;
        const lavaSea = smoothstep(0.06 - seaBias, 0.32 - seaBias, seaNoise) * nearSide;
        const rv = Math.abs(n3.n2(wx / 440, wz / 440));
        const lavaChan = (1 - smoothstep(0.028, 0.105, rv)) * nearSide;
        const lavaMask = Math.max(lavaSea, lavaChan);
        const outerWall = smoothstep(80, 168, d) * (34 + 18 * n.ridge(wx / 170, wz / 170, 3));
        h = b + hills + cliffs + outerWall + ew;
        h = lerp(h, this.lava - 5.5, lavaMask * 0.96);
        break;
      }
      case 'deepdark': {
        // Dramatic tight-to-colossal subterranean cavern: intimate 16m dark squeezes bursting into 90m-wide
        // plunging Deep Dark mega-abysses (Ref 2) & soaring Lush Waterfall Cathedrals (Ref 3)!
        const floorUndul = 4.2 * n.fbm(wx / 400, wz / 400, 3) + 1.4 * n.fbm(wx / 145, wz / 145, 2);
        let cavernWall = 0, basinDrop = 0;
        if (d > this.hw + 3.5) {
          const q = this.track.near(x + 0.5, z + 0.5, false);
          const ss = s >= 0 ? s : q.s;
          const prof = this.caveProfile(ss, q.lat);
          const isLush = prof.sub === 'lush_river' || prof.sub === 'lush_waterfall';
          const wallStart = Math.max(this.hw + 5.5, prof.halfW - 14);
          const wallMask = smoothstep(wallStart, prof.halfW + 16, d);
          // Soaring terraced cavern mountain wall rises well above ceilH (+68m) to seal even 62m domes 100% watertight!
          const smoothRise = (68 + 18 * (0.5 + 0.5 * n.fbm(wx / 160, wz / 160, 2))) * Math.pow(wallMask, 1.25);
          cavernWall = Math.floor(smoothRise / 2.0) * 2.0 * 0.55 + smoothRise * 0.45;
          // Flanking chasm / subterranean lake drop (strictly outside hw + 5.5 so track causeway stays rock-solid!)
          const sideIn = smoothstep(this.hw + 5.5, this.hw + 16.5, d);
          const sideOut = 1 - smoothstep(Math.max(this.hw + 16, prof.halfW - 14), prof.halfW - 2, d);
          const sideBand = sideIn * sideOut;
          const terrN = n2.fbm(x / 85, z / 85, 2);
          if (isLush) {
            // Multi-tiered mossy stone terraces stepping down into deep reflective dark-emerald subterranean lakes!
            const lakeMask = smoothstep(-0.22, 0.24, terrN + 0.25 * prof.openSide);
            basinDrop = prof.abyssDepth * sideBand * (0.35 + 0.65 * lakeMask);
          } else {
            // Deep Dark Mega-Abyss (Ref 2): dramatic 24-30m subterranean chasm plunge with tiered dark sculk shelves!
            const abyssShelf = 0.68 + 0.32 * smoothstep(-0.30, 0.30, terrN);
            const rawDrop = prof.abyssDepth * sideBand * abyssShelf;
            basinDrop = Math.floor(rawDrop / 2.0) * 2.0 * 0.45 + rawDrop * 0.55;
          }
        }
        h = b + floorUndul + ew + cavernWall - basinDrop;
        // Clamp Lush lake floor cleanly at y = water - 6 (deep dark emerald water), Deep Dark chasm cleanly above y = 26
        if (d > this.hw + 4) {
          const q2 = this.track.near(x + 0.5, z + 0.5, false);
          const ss2 = s >= 0 ? s : q2.s;
          if (this.caveZone(ss2) === 'lush') h = Math.max(h, this.water - 6.0);
          else h = Math.max(h, 24);
        }
        break;
      }
    }
    return h + this.detail(x, z, d);
  }
  // small-scale relief (hummocks, knolls, drifts) that starts right past the verge
  detail(x, z, d) {
    if (d < 12) return 0;
    const n = this.noise, n3 = this.noise3, m = smoothstep(12, 24, d);
    const knoll = Math.max(0, this.noise2.fbm(x / 47 + 5, z / 47 - 2, 2) - 0.18);
    switch (this.st) {
      case 'taiga': return m * (1.8 * n3.fbm(x / 28, z / 28, 2) + 0.6 * n.n2(x / 10, z / 10) + 6.5 * knoll);
      case 'jungle': return m * (3.8 * n3.fbm(x / 20, z / 20, 3) + 1.4 * n.n2(x / 6.5, z / 6.5) + 20 * knoll);
      case 'desert': return m * (0.95 * Math.pow(n.ridge(x / 34, z / 68, 2), 1.4) + 0.45 * n3.fbm(x / 36, z / 36, 2));
      case 'arctic': return m * (1.2 * n3.fbm(x / 26, z / 34, 2) + 0.4 * n.n2(x / 10, z / 10) + 3.5 * knoll);
      case 'nether': return m * (1.8 * n3.fbm(x / 24, z / 24, 2) + 0.7 * n.n2(x / 9, z / 9) + 5.0 * knoll);
      case 'shore': return this.inland(x, z) < 6 ? 0 : m * (1.6 * n3.fbm(x / 20, z / 20, 2) + 9 * knoll);
      case 'darkforest': return m * (1.1 * n3.fbm(x / 26, z / 26, 2) + 0.4 * n.n2(x / 9, z / 9) + 3.5 * knoll);
      case 'cherry': return m * (1.2 * n3.fbm(x / 28, z / 28, 2) + 0.45 * n.n2(x / 10, z / 10) + 3.8 * knoll);
      case 'peaks': return m * (1.3 * n3.fbm(x / 28, z / 28, 2) + 0.45 * n.n2(x / 10, z / 10) + 3.5 * knoll);
      case 'ocean': return m * (0.85 * n3.fbm(x / 20, z / 20, 2) + 3.2 * knoll);
      case 'badlands': return m * (0.65 * n3.fbm(x / 32, z / 32, 2) + 1.4 * knoll);
      case 'meadow': return m * (1.3 * n3.fbm(x / 28, z / 28, 2) + 0.45 * n.n2(x / 10, z / 10) + 4.0 * knoll);
      case 'plains': return m * (0.85 * n3.fbm(x / 30, z / 30, 2) + 0.3 * n.n2(x / 10, z / 10) + 2.2 * knoll);
      case 'deepdark': return m * (0.85 * n3.fbm(x / 34, z / 34, 2) + 0.28 * n.n2(x / 14, z / 14));
    }
    return 0;
  }

  // half width of the smooth verge: varies along the track so the edge never looks ruled
  // always >= hw + 1.85 so outer kerbs (hw + 1.24) sit cleanly inside the smooth zone
  runoff(x, z) {
    if (this.st === 'shore') return this.hw + 1.85;   // tight Monte Carlo street-circuit verge, cleanly outside kerbs
    if (this.st === 'deepdark') return this.hw + 2.4; // crisp underground street-circuit shoulders
    return this.hw + 2.0 + 3.0 * (0.5 + 0.5 * this.noise3.n2(x / 41 + 3.7, z / 41 - 8.1));
  }

  column(x, z) {
    const c = this.col, A = this.A, B = this.B;
    const q = this.track.near(x + 0.5, z + 0.5, false);
    c.d = q.d; c.s = q.s; c.fluid = 0; c.band = 0;
    const R = q.d < 60 ? this.runoff(x + 0.5, z + 0.5) : this.hw + 4;
    if (q.d < R) {
      c.smooth = 1;
      c.h = q.h; c.raw = q.h;
      if (q.d < this.hw) {
        c.kind = 1;
        c.top = this.pathTile(x, z, q);
        c.sideTop = c.top; c.sub = this.st === 'nether' ? A.basalt : A.stone; c.deep = c.sub;
      } else {
        c.kind = 2;
        // tidy F1 shoulder: gravel trap on outside of corners, neat biome verge on straights
        const kv = this.track.K[q.i];
        const outsideCorner = (kv > 0.0048 && q.lat < 0) || (kv < -0.0048 && q.lat > 0);
        if (outsideCorner && q.d < this.hw + 3.6) {
          c.top = this.st === 'desert' ? A.sand : this.st === 'badlands' ? A.red_sand : this.st === 'nether' ? A.nether_sand : A.gravel;
          c.sideTop = c.top; c.sub = c.top; c.deep = A.stone;
        } else {
          this.surfaceTiles(c, Math.floor(c.h), x, z, false);
        }
      }
      return c;
    }
    c.smooth = 0; c.kind = 0;
    const qh = q.h, qd = q.d;
    const tr = this.terrainRaw(x, z, qd, q.s);
    let H;
    if (qd > 1e8) H = Math.round(tr);
    else {
      const delta = tr - qh;
      const t = smoothstep(R - 0.25, R + 3.8 + 0.55 * Math.abs(delta), qd);
      const blended = lerp(qh, tr, t);
      // Right past the smooth verge boundary, never round UP above road level unless terrain genuinely rises
      H = (qd < R + 1.5 && delta < 0.8) ? Math.floor(blended + 0.05) : Math.round(blended);
    }
    c.raw = H;
    // On arctic (Montreal, Image 11): keep the winding glacier-blue valley river open liquid water near the track,
    // while distant outer frozen polar lakes freeze into gleaming ice!
    if (B.ice && H < this.water && qd > 155) { c.h = this.water; c.top = A.ice; c.sideTop = A.packed_ice; c.sub = A.packed_ice; c.deep = A.stone; return c; }
    c.h = H;
    this.surfaceTiles(c, H, x, z, false);
    if (this.st === 'deepdark') {
      // Jeddah: ONLY Lush Caves carves dark-emerald subterranean lakes; Deep Dark mega-abyss plunges dry with ZERO accidental water/lava!
      if (H < this.water && this.caveZone(c.s) === 'lush') c.fluid = 1;
    } else if (H < this.water && !this.under) c.fluid = 1;
    else if (H < this.lava) c.fluid = 2;
    return c;
  }

  pathTile(x, z, q) {
    const A = this.A;
    const t = this.track, sx = x + 0.5 - this.start.x, sz = z + 0.5 - this.start.z;
    const along = sx * this.start.tx + sz * this.start.tz;
    if (false && Math.abs(along) < 2) { /* start line is a separate thin mesh now */ }
    const p = this.pathTiles;
    const r = hash2(x, z, 5), r2 = this.noise2.n2(x / 9, z / 9);
    if (r2 > 0.4) return p[1 % p.length];
    if (r2 < -0.5) return p[2 % p.length];
    return p[Math.floor(r * r * p.length)];
  }

  surfaceTiles(c, H, x, z) {
    const A = this.A, B = this.B, b = B.base;
    // natural patches: rock outcrops on knoll cores, litter / gravel / dirt patches
    if (c.kind === 0 && H >= this.water + 1) {
      const core = this.noise2.fbm(x / 47 + 5, z / 47 - 2, 2);
      const pv = this.noise3.n2(x / 13 + 40, z / 13 - 7), r = hash2(x, z, 61);
      if (core > 0.36 + 0.05 * pv) {
        const k = this.st;
        if (k === 'taiga' || k === 'jungle') { c.top = r < 0.45 ? A.mossycobble : r < 0.8 ? A.stone : A.cobble; c.sideTop = A.stone; c.sub = A.stone; c.deep = A.stone; return; }
        if (k === 'arctic' && r < 0.55) { c.top = A.stone; c.sideTop = A.stone; c.sub = A.stone; c.deep = A.stone; return; }
      }
      if (this.st === 'taiga' && H < b + 48) {
        if (pv > 0.42) { c.top = A.coniferous_litter; c.sideTop = A.coniferous_litter_side; c.sub = A.dirt; c.deep = A.stone; return; }
        if (pv < -0.62) { c.top = r < 0.6 ? A.gravel : A.dirt; c.sideTop = A.dirt; c.sub = A.dirt; c.deep = A.stone; return; }
        if (Math.abs(pv) < 0.025) { c.top = A.dirt; c.sideTop = A.dirt; c.sub = A.dirt; c.deep = A.stone; return; }
      }
      if (this.st === 'jungle' && H < b + 48) {
        if (pv < -0.6) { c.top = A.dirt; c.sideTop = A.dirt; c.sub = A.dirt; c.deep = A.stone; return; }
        if (pv > 0.6) { c.top = A.mossycobble; c.sideTop = A.mossycobble; c.sub = A.dirt; c.deep = A.stone; return; }
      }
      if (this.st === 'arctic' && pv < -0.62 && r < 0.6) { c.top = A.gravel; c.sideTop = A.gravel; c.sub = A.permafrost; c.deep = A.stone; return; }
    }
    switch (this.st) {
      case 'desert': {
        // 100% pure golden Arabian/Saharan desert: silky creamy-gold dunes, wind-scoured sandstone flats, lush oases & golden sandstone escarpments (ZERO red terracotta!)
        const basinN = this.noise2.fbm(x / 40 + 4.1, z / 40 - 2.7, 2);
        const duneTone = this.noise3.n2(x / 56, z / 56);
        const r = hash2(x, z, 62);
        if (H > b + 24) {
          // Wind-sculpted golden sandstone desert escarpments & towering drifting dune crests
          const sandDrift = duneTone > 0.08 || H > b + 58;
          c.top = sandDrift ? (duneTone > 0.36 ? A.sand : A.desert_sand) : (H % 4 === 0 ? A.sandstone : A.desert_sandstone);
          c.sideTop = A.sandstone; c.sub = A.desert_sandstone; c.deep = A.desert_stone;
        } else if (H < this.water + 2.4 && c.kind !== 2) {
          // Lush emerald-rimmed palm desert oasis springs
          c.top = H < this.water + 0.6 ? A.sand : A.grass;
          c.sideTop = H < this.water + 0.6 ? A.sand : A.grass_side;
          c.sub = A.sand; c.deep = A.sandstone;
        } else if (c.kind === 0 && H <= b + 8 && basinN < -0.20) {
          // Sun-baked pale golden sandstone & wind-scoured sand flats between dunes
          c.top = r < 0.55 ? A.sandstone : A.desert_sandstone;
          c.sideTop = A.sandstone; c.sub = A.desert_sandstone; c.deep = A.desert_stone;
        } else {
          // Silky wind-swept creamy-gold & pale sand dunes
          c.top = (c.kind === 2 || duneTone > 0.10) ? A.sand : A.desert_sand;
          c.sideTop = c.top; c.sub = A.desert_sand; c.deep = A.sandstone;
        }
        break;
      }
      case 'jungle':
        if (H < this.water + 1) { c.top = A.clay; c.sideTop = A.clay; c.sub = A.dirt; c.deep = A.stone; break; }
        if (H > b + 48) { c.top = A.stone; c.sideTop = A.mossycobble; c.sub = A.stone; c.deep = A.stone; break; }
        if (c.kind === 2 || this.noise2.n2(x / 14, z / 14) > 0.2) { c.top = A.grass; c.sideTop = A.grass_side; }
        else { c.top = A.litter; c.sideTop = A.litter_side; }
        c.sub = A.dirt; c.deep = A.stone;
        break;
      case 'taiga': {
        const j = 5 * this.noise2.n2(x / 22, z / 22), r = hash2(x, z, 64);
        if (H < this.water + 1.5) { c.top = H < this.water ? A.gravel : (r < 0.52 ? A.sand : r < 0.80 ? A.gravel : A.mossycobble); c.sideTop = c.top; c.sub = A.gravel; c.deep = A.stone; break; }
        if (H > b + 95 + j) { c.top = A.snow; c.sideTop = A.snow_side; c.sub = A.stone; c.deep = A.stone; break; }
        if (H > b + 70 + j) { c.top = A.stone; c.sideTop = A.stone; c.sub = A.stone; c.deep = A.stone; break; }
        if (H > b + 48 + j) { c.top = A.coniferous_litter; c.sideTop = A.coniferous_litter_side; c.sub = A.dirt; c.deep = A.stone; break; }
        c.top = A.grass; c.sideTop = A.grass_side; c.sub = A.dirt; c.deep = A.stone;
        break;
      }
      case 'nether': {
        const reg = this.netherRegion(x, z);
        const r = hash2(x, z, 68);
        const blkT = A.blackstone ?? A.basalt;
        const magT = A.magma ?? A.netherrack;
        c.sub = A.netherrack; c.deep = A.netherrack; c.sideTop = A.netherrack;
        // Glowing cracked magma & dark blackstone shorelines rimming the lava seas!
        if (H <= this.lava + 2 && c.kind === 0) {
          c.top = r < 0.42 ? magT : r < 0.78 ? blkT : A.basalt_top;
          c.sideTop = blkT; c.sub = A.basalt; c.deep = A.obsidian;
          break;
        }
        if (reg === 'crimson') {
          c.top = r < 0.82 ? A.crimson_nylium : A.netherrack;
          c.sideTop = A.netherrack;
        } else if (reg === 'warped') {
          c.top = r < 0.84 ? A.warped_nylium : A.netherrack;
          c.sideTop = A.netherrack; c.sub = A.netherrack;
        } else if (reg === 'fortress') {
          // Raw volcanic blackstone, basalt, netherrack & magma-cracked canyon floor (ZERO bricks!)
          c.top = r < 0.36 ? blkT : r < 0.64 ? A.basalt_top : r < 0.80 ? A.netherrack : r < 0.90 ? magT : A.crimson_nylium;
          c.sideTop = blkT; c.sub = A.basalt; c.deep = A.obsidian;
        } else if (reg === 'soul') {
          c.top = r < 0.62 ? A.nether_sand : A.soul_soil;
          c.sideTop = A.soul_soil; c.sub = A.soul_soil; c.deep = A.basalt;
        } else if (reg === 'basalt') {
          c.top = r < 0.48 ? A.basalt_top : r < 0.82 ? blkT : magT;
          c.sideTop = A.basalt; c.sub = blkT; c.deep = A.obsidian;
        } else {
          c.top = A.netherrack;
        }
        break;
      }
      case 'shore': {
        const di = this.inland(x, z), r = hash2(x, z, 63);
        if (H < this.water) {
          // warm shallow water: coral reef patches on sand, gravel in the deeper parts
          const reef = this.noise2.n2(x / 34, z / 34) + 0.3 * this.noise3.n2(x / 9, z / 9);
          if (reef > 0.25 && H > this.water - 9) { const cs = [A.coral_pink, A.coral_yellow, A.coral_blue, A.coral_purple]; c.top = cs[Math.floor(hash2(Math.floor(x / 3), Math.floor(z / 3), 64) * 4)]; c.sideTop = c.top; c.sub = A.sand; c.deep = A.stone; break; }
          c.top = H < this.water - 8 ? A.gravel : A.sand; c.sideTop = c.top; c.sub = A.sand; c.deep = A.stone; break;
        }
        if (di < 22 && H < this.water + 5) { c.top = r < 0.45 ? A.stone : r < 0.7 ? A.gravel : A.sand; c.sideTop = A.stone; c.sub = A.stone; c.deep = A.stone; break; }
        if (H > this.water + 150) { c.top = H > this.water + 260 ? A.snow : A.stone; c.sideTop = c.top === A.snow ? A.snow_side : A.stone; c.sub = A.stone; c.deep = A.stone; break; }
        if (this.noise2.n2(x / 21, z / 21) > 0.42) { c.top = r < 0.7 ? A.stone : A.gravel; c.sideTop = A.stone; c.sub = A.stone; c.deep = A.stone; break; }
        c.top = A.grass; c.sideTop = A.grass_side; c.sub = A.dirt; c.deep = A.stone;
        break;
      }
      case 'darkforest': {
        if (H < this.water + 1) { c.top = A.dirt; c.sideTop = A.dirt; c.sub = A.dirt; c.deep = A.stone; break; }
        const pv = this.noise3.n2(x / 17 + 3, z / 17 - 9);
        if (pv > 0.35) { c.top = A.coniferous_litter; c.sideTop = A.coniferous_litter_side; }
        else if (pv < -0.55) { c.top = A.moss; c.sideTop = A.moss; }
        else { c.top = A.grass; c.sideTop = A.grass_side; }
        c.sub = A.dirt; c.deep = A.stone;
        break;
      }
      case 'cherry': case 'meadow': {
        const j = 5 * this.noise2.n2(x / 22, z / 22), r = hash2(x, z, 64);
        if (H < this.water + 1.5) { c.top = H < this.water ? A.clay : (r < 0.55 ? A.sand : r < 0.80 ? A.gravel : A.mossycobble); c.sideTop = c.top; c.sub = A.sand; c.deep = A.stone; break; }
        if (H > b + 110 + j) { c.top = A.snow; c.sideTop = A.snow_side; c.sub = A.stone; c.deep = A.stone; break; }
        if (H > b + 80 + j) { c.top = A.stone; c.sideTop = A.stone; c.sub = A.stone; c.deep = A.stone; break; }
        c.top = A.grass; c.sideTop = A.grass_side; c.sub = A.dirt; c.deep = A.stone;
        break;
      }
      case 'peaks': {
        const j = 7 * this.noise2.n2(x / 28, z / 28), r = hash2(x, z, 65);
        if (H < this.water + 1.5) { c.top = r < 0.45 ? A.gravel : r < 0.78 ? A.sand : A.mossycobble; c.sideTop = A.gravel; c.sub = A.stone; c.deep = A.stone; break; }
        if (H > b + 158 + j) { c.top = r < 0.28 ? A.packed_ice : A.snow; c.sideTop = A.snow; c.sub = A.stone; c.deep = A.deepslate ?? A.stone; break; }
        if (H > b + 52 + j) { c.top = A.snow; c.sideTop = A.snow_side; c.sub = A.stone; c.deep = A.deepslate ?? A.stone; break; }
        if (H > b + 24 + j) { c.top = (Math.floor(H / 3) % 3 === 0) ? (A.deepslate ?? A.stone) : r < 0.28 ? (A.tuff ?? A.gravel) : A.stone; c.sideTop = A.stone; c.sub = A.stone; c.deep = A.deepslate ?? A.stone; break; }
        c.top = A.grass; c.sideTop = A.grass_side; c.sub = A.dirt; c.deep = A.stone;
        break;
      }
      case 'ocean': {
        const oz = this.oceanZone(c.s);
        const reef = this.noise2.fbm(x / 85, z / 85, 3), r = hash2(x, z, 66);
        const cs = [A.coral_blue, A.coral_pink, A.coral_purple, A.coral_yellow, A.coral_red ?? A.coral_pink];
        const magT = A.magma ?? A.obsidian;
        if (oz === 'coral_reef') {
          if (reef > 0.04 && this.noise3.n2(x / 7, z / 7) > -0.25) {
            c.top = cs[Math.floor(hash2(Math.floor(x / 3), Math.floor(z / 3), 67) * 5)];
            c.sideTop = c.top; c.sub = A.sand; c.deep = A.sandstone; break;
          }
          c.top = r < 0.14 ? A.silver_sand : A.sand; c.sideTop = A.sand; c.sub = A.sand; c.deep = A.sandstone; break;
        }
        if (oz === 'ruins') {
          // Sunlit eroded limestone/sandstone reef shelves & vibrant coral shoals (100% raw ocean floor)
          if (reef > 0.18) {
            c.top = r < 0.58 ? A.sandstone : r < 0.84 ? A.desert_sandstone : A.stone;
            c.sideTop = A.sandstone; c.sub = A.sandstone; c.deep = A.stone; break;
          }
          if (reef < -0.14 && this.noise3.n2(x / 7, z / 7) > -0.2) {
            c.top = cs[Math.floor(hash2(Math.floor(x / 3), Math.floor(z / 3), 67) * 5)];
            c.sideTop = c.top; c.sub = A.sand; c.deep = A.stone; break;
          }
          c.top = r < 0.16 ? A.silver_sand : A.sand; c.sideTop = A.sand; c.sub = A.sand; c.deep = A.sandstone; break;
        }
        if (oz === 'kelp_shipwreck') {
          const pv = this.noise3.n2(x / 20 + 5, z / 20);
          c.top = pv > 0.36 ? A.gravel : pv < -0.45 ? A.clay : A.sand;
          c.sideTop = c.top; c.sub = A.sand; c.deep = A.stone; break;
        }
        // monument_deep: deep ocean stone/deepslate trench floor with glowing hydrothermal magma vents & mineral prismarine seams
        if (H < b - 4 && this.noise3.n2(x / 8, z / 8) > 0.48) {
          c.top = r < 0.65 ? magT : A.obsidian; c.sideTop = A.obsidian; c.sub = A.basalt; c.deep = A.obsidian; break;
        }
        if (reef > 0.18) {
          c.top = r < 0.52 ? A.prismarine : r < 0.82 ? A.dark_prismarine : A.stone;
          c.sideTop = A.prismarine; c.sub = A.stone; c.deep = A.deepslate ?? A.stone; break;
        }
        c.top = r < 0.52 ? A.gravel : r < 0.80 ? A.stone : A.sand;
        c.sideTop = A.stone; c.sub = A.stone; c.deep = A.deepslate ?? A.stone; break;
      }
      case 'badlands': {
        // Image 3: Golden sandbars & dry-grass canyon riverbanks framed by sweeping horizontally-banded terracotta mountains!
        const bankN = this.noise2.n2(x / 24 + 2.3, z / 24 - 1.9);
        const strata = [A.tc_orange, A.tc_brown, A.tc_red, A.tc_yellow, A.tc_orange, A.desert_stone, A.tc_white, A.tc_red];
        if (H < this.water + 0.8) {
          c.top = A.sand; c.sideTop = A.sand; c.sub = A.sand; c.deep = A.sandstone;
        } else if (H <= this.water + 5.5 && c.kind === 0) {
          // Golden sandy riverbanks & olive dry-grass flats right alongside the glistening blue canyon river
          if (bankN > 0.08) { c.top = A.dry_grass; c.sideTop = A.dry_grass_side; c.sub = A.dry_dirt; c.deep = A.tc_brown; }
          else { c.top = bankN < -0.25 ? A.desert_sand : A.sand; c.sideTop = c.top; c.sub = A.sand; c.deep = A.tc_orange; }
        } else if (H > b + 5) {
          // Layered terracotta canyon mountains with authentic horizontal strata across both slopes and ridges!
          const stTile = strata[((Math.floor(H / 2) % 8) + 8) % 8];
          c.top = stTile; c.sideTop = stTile; c.sub = A.tc_orange; c.deep = A.tc_red; c.band = 1;
        } else {
          c.top = bankN > 0.28 ? A.dry_grass : bankN < -0.20 ? A.red_sand : A.desert_sand;
          c.sideTop = c.top === A.dry_grass ? A.dry_grass_side : c.top;
          c.sub = A.red_sand; c.deep = A.tc_orange;
        }
        break;
      }
      case 'plains': {
        const r = hash2(x, z, 64);
        if (H < this.water + 1.4) { c.top = r < 0.62 ? A.sand : r < 0.86 ? A.gravel : A.clay; c.sideTop = c.top; c.sub = A.dirt; c.deep = A.stone; break; }
        const pv = this.noise3.n2(x / 30 + 11, z / 30 - 4);
        if (c.kind === 0 && pv > 0.62) { c.top = A.dirt; c.sideTop = A.dirt; c.sub = A.dirt; c.deep = A.stone; break; }
        c.top = A.grass; c.sideTop = A.grass_side; c.sub = A.dirt; c.deep = A.stone;
        break;
      }
      case 'arctic': {
        // Image 11: Crisp terraced snow hills with exposed dirt/stone valley cliff faces & pebble/sand glacier riverbanks!
        const r = hash2(x, z, 64);
        if (H < this.water + 1.4) { c.top = r < 0.50 ? A.sand : r < 0.82 ? A.gravel : A.stone; c.sideTop = c.top; c.sub = A.gravel; c.deep = A.stone; break; }
        if (H > b + 46 + 4 * this.noise2.n2(x / 16, z / 16) && this.noise2.n2(x / 9, z / 9) > 0.16) { c.top = A.stone; c.sideTop = A.stone; c.sub = A.stone; c.deep = A.stone; break; }
        c.top = A.snow; c.sideTop = A.snow_side; c.sub = A.dirt; c.deep = A.stone;
        break;
      }
      case 'deepdark': {
        const isLush = this.caveZone(c.s) === 'lush';
        // Smooth low-frequency organic carpet fields (cohesive sweeping patches, NEVER speckled confetti!)
        const carpet = this.noise2.fbm(x / 32, z / 32, 2) + 0.22 * this.noise3.fbm(x / 14, z / 14, 2);
        const accent = this.noise3.n2(x / 10 + 7, z / 10 - 5);
        const r = hash2(x, z, 69);
        const sculkT = A.sculk ?? A.dark_prismarine;
        const catT = A.sculk_catalyst ?? A.prismarine;
        const deepT = A.deepslate ?? A.basalt;
        const tuffT = A.tuff ?? A.stone;
        if (isLush) {
          // Lush Caves (Ref 3): dark shadowy stone/tuff & clay terraces carpeted in lush cohesive emerald moss!
          if (H <= this.water + 1) {
            c.top = carpet > 0.14 ? A.moss : A.clay;
            c.sideTop = A.clay; c.sub = A.clay; c.deep = tuffT;
          } else if (carpet > -0.24) {
            c.top = (carpet > 0.34 && r < 0.18) ? A.mossycobble : A.moss;
            c.sideTop = A.moss; c.sub = A.dirt; c.deep = tuffT;
          } else {
            c.top = accent > 0.15 ? tuffT : A.stone;
            c.sideTop = tuffT; c.sub = A.stone; c.deep = deepT;
          }
        } else {
          // Deep Dark (Refs 1 & 2): dark obsidian/deepslate blanketed in rich creeping bioluminescent sculk & catalyst blooms!
          if (carpet > -0.24) {
            c.top = (accent > 0.44 && r < 0.48) ? catT : sculkT;
            c.sideTop = sculkT; c.sub = deepT; c.deep = A.obsidian;
          } else {
            c.top = accent > 0.28 ? tuffT : r < 0.72 ? deepT : A.basalt;
            c.sideTop = deepT; c.sub = deepT; c.deep = A.obsidian;
          }
        }
        break;
      }
    }
  }

  // ---- trees (deterministic per grid cell)
  treeAtCell(cx, cz) {
    const key = cx * 100003 + cz;
    const cached = this.treeCache.get(key);
    if (cached !== undefined) return cached;
    const t = this._treeAtCell(cx, cz);
    if (this.treeCache.size > 32000) this.treeCache.clear();
    this.treeCache.set(key, t);
    return t;
  }
  _treeAtCell(cx, cz) {
    const G = this.treeGrid, seed = this.B.seed, k = this.st, A = this.A;
    const x = cx * G + Math.floor(hash2(cx, cz, seed + 1) * G);
    const z = cz * G + Math.floor(hash2(cx, cz, seed + 2) * G);
    const fn = this.noise3.fbm(x / 260, z / 260, 2);
    let dens;
    switch (k) {
      case 'taiga': dens = 0.52 + 0.44 * smoothstep(-0.35, 0.2, fn); break;
      case 'jungle': dens = 0.74 + 0.24 * smoothstep(-0.35, 0.25, fn); break;
      case 'desert': dens = 0.34; break;
      case 'arctic': dens = 0.30 + 0.50 * smoothstep(-0.25, 0.3, fn); break;
      case 'nether': { const reg = this.netherRegion(x, z); dens = reg === 'crimson' || reg === 'warped' ? 0.90 : reg === 'fortress' ? 0.34 : 0.62; break; }
      case 'shore': dens = this.inland(x, z) < 10 ? 0 : 0.28 + 0.38 * smoothstep(-0.25, 0.3, fn); break;
      case 'plains': dens = 0.16 + 0.48 * smoothstep(0.05, 0.45, fn); break;
      case 'darkforest': dens = 0.80 + 0.18 * smoothstep(-0.45, 0.15, fn); break;
      case 'cherry': dens = 0.36 + 0.42 * smoothstep(-0.22, 0.32, fn); break;
      case 'peaks': dens = 0.30 + 0.46 * smoothstep(-0.25, 0.25, fn); break;
      case 'ocean': dens = 0.72 + 0.26 * smoothstep(-0.22, 0.28, this.noise2.fbm(x / 90, z / 90, 3)); break;
      case 'badlands': dens = 0.34; break;
      case 'meadow': dens = 0.20 + 0.42 * smoothstep(0.06, 0.44, fn); break;
      case 'deepdark': dens = 0.42; break;
    }
    if (hash2(cx, cz, seed) > dens) return null;
    const c = this.column(x, z);
    // Bring rich biome trees & formations right up to the track shoulders while keeping clear road & camera lanes
    const clearance = k === 'darkforest' || k === 'cherry' || k === 'jungle' ? 4.2 : k === 'deepdark' || k === 'ocean' || k === 'arctic' || k === 'nether' ? 4.6 : k === 'plains' ? 7.0 : 5.5;
    if (c.d < this.hw + clearance + 3.2 * hash2(cx, cz, seed + 6) || c.fluid || c.smooth) return null;
    // Naturally open lakeside/riverbank sightlines along water-facing banks so sparkling water is unmistakably visible
    const nearBank = !this.under && this.water > -100 && c.d < 62 && c.h <= this.water + 5.5
      && (k === 'jungle' || k === 'darkforest' || k === 'taiga' || k === 'cherry' || k === 'meadow' || k === 'plains' || k === 'peaks' || k === 'arctic');
    if (nearBank && hash2(cx, cz, seed + 19) > (k === 'jungle' || k === 'darkforest' ? 0.16 : 0.28)) return null;
    if (this._arches && this._arches.length && c.d < this.hw + 16) {
      const ah = this.archAt(x, z, { s: c.s });
      if (ah) return null;
    }
    const cr = this.track.cross;
    if (cr && Math.abs(x - cr.x) < 60 && Math.abs(z - cr.z) < 60) {
      if (this.track._nearWin(x + 0.5, z + 0.5, cr.iUp, this.track.qb).d < this.hw + clearance + 2.5) return null;
    }
    const rr = hash2(cx, cz, seed + 3), b = this.B.base;
    let type = null;
    if (k === 'taiga') {
      if (c.top === A.snow || c.top === A.stone || c.top === A.sand) type = null;
      else if (c.h < b + 24 && fn > 0.12 && rr < 0.22 && c.d > this.hw + 12) type = 'sequoia';
      else if (c.h > b + 36 || c.top === A.coniferous_litter) type = rr < 0.52 ? 'tallspruce' : rr < 0.92 ? 'spruce' : 'bush';
      else type = rr < 0.14 ? 'oak' : rr < 0.24 ? 'birch' : rr < 0.62 ? 'tallspruce' : rr < 0.90 ? 'spruce' : 'bush';
    } else if (k === 'jungle') {
      if (c.top === A.stone || c.top === A.clay) type = null;
      else if (nearBank) type = rr < 0.55 ? 'palm' : 'bush';
      else type = rr < 0.34 ? 'giant' : rr < 0.72 ? 'jungle' : rr < 0.92 ? 'bush' : 'oak';
    } else if (k === 'desert') {
      // Pure golden desert: tall slender oasis palm groves in oases & sandstone basins + bright green cacti on sweeping dunes!
      if (c.h > b + 28) type = null;
      else if (c.h < this.water + 5.5 || c.top === A.grass || c.top === A.sandstone || c.top === A.desert_sandstone) {
        type = rr < 0.64 ? 'oasis_palm' : rr < 0.90 ? 'cactus' : 'deadbush';
      } else {
        type = rr < 0.72 ? 'cactus' : rr < 0.86 ? 'oasis_palm' : 'deadbush';
      }
    }
    else if (k === 'arctic') type = c.top === A.snow ? (rr < 0.48 ? 'tallspruce' : 'spruce') : null;
    else if (k === 'nether') {
      const reg = this.netherRegion(x, z);
      if (reg === 'crimson') type = rr < 0.94 ? 'crimson' : 'glow';
      else if (reg === 'warped') type = rr < 0.94 ? 'warped' : 'glow';
      else if (reg === 'fortress') type = rr < 0.44 ? 'crimson' : rr < 0.76 ? 'obsidian_spire' : 'pillar';
      else if (reg === 'basalt') type = rr < 0.62 ? 'pillar' : rr < 0.88 ? 'obsidian_spire' : 'glow';
      else if (reg === 'soul') type = rr < 0.44 ? 'soul_vent' : rr < 0.78 ? 'pillar' : 'spire';
      else type = rr < 0.46 ? 'pillar' : rr < 0.86 ? 'spire' : 'glow';
    }
    else if (k === 'shore') type = c.top !== A.grass ? null : rr < 0.48 ? 'palm' : rr < 0.76 ? 'oak' : rr < 0.90 ? 'birch' : 'bush';
    else if (k === 'plains') type = c.top !== A.grass ? null : rr < 0.34 ? 'oak' : rr < 0.64 ? 'bigoak' : rr < 0.82 ? 'birch' : 'bush';
    else if (k === 'darkforest') type = c.top === A.dirt ? null : rr < 0.62 ? 'darkoak' : rr < 0.80 ? 'redmush' : rr < 0.92 ? 'brownmush' : rr < 0.97 ? 'oak' : 'bush';
    else if (k === 'cherry') type = c.top !== A.grass ? null : rr < 0.50 ? 'bigcherry' : rr < 0.88 ? 'cherry' : rr < 0.96 ? 'cbush' : 'oak';
    else if (k === 'peaks') type = c.top === A.grass ? (rr < 0.52 ? 'tallspruce' : rr < 0.92 ? 'spruce' : 'bush') : (c.top === A.stone && c.h < b + 44 && rr < 0.34) ? 'spruce' : null;
    else if (k === 'ocean') {
      const oz = this.oceanZone(c.s);
      if (oz === 'coral_reef') {
        type = rr < 0.72 ? 'coral' : rr < 0.83 ? 'wildlife_fish' : rr < 0.91 ? 'wildlife_turtle' : rr < 0.96 ? 'wildlife_dolphin' : 'magma_vent';
      } else if (oz === 'ruins') {
        type = rr < 0.56 ? 'coral' : rr < 0.74 ? 'rock_stack_ocean' : rr < 0.85 ? 'wildlife_turtle' : rr < 0.94 ? 'wildlife_fish' : 'wildlife_dolphin';
      } else if (oz === 'kelp_shipwreck') {
        type = rr < 0.56 ? 'kelp_grove' : rr < 0.76 ? 'coral' : rr < 0.88 ? 'wildlife_dolphin' : rr < 0.95 ? 'wildlife_fish' : 'magma_vent';
      } else {
        type = rr < 0.46 ? 'rock_stack_ocean' : rr < 0.66 ? 'kelp_grove' : rr < 0.82 ? 'magma_vent' : rr < 0.92 ? 'wildlife_dolphin' : 'coral';
      }
    }
    else if (k === 'badlands') {
      // Image 3: Flat-top acacia trees overlooking the canyon riverbanks, blooming cacti on sandbars & dry-grass flats
      if (c.band) type = null;
      else if (c.top === A.dry_grass || c.top === A.grass || c.h <= this.water + 5.5) {
        type = rr < 0.42 ? 'acacia' : rr < 0.88 ? 'cactus' : 'deadbush';
      } else {
        type = rr < 0.74 ? 'cactus' : rr < 0.90 ? 'acacia' : 'deadbush';
      }
    }
    else if (k === 'meadow') {
      // Image 10: Colossal Giant Sequoia / Redwood groves framing open sunlit wildflower & fern meadow clearings!
      if (c.top !== A.grass) type = null;
      else if (fn > 0.14 && c.d > this.hw + 11 && rr < 0.46) type = 'sequoia';
      else if (fn > 0.04 && rr < 0.32) type = 'tallspruce';
      else type = rr < 0.28 ? 'oak' : rr < 0.54 ? 'bigoak' : rr < 0.80 ? 'birch' : 'bush';
    }
    else if (k === 'deepdark') {
      const isLush = this.caveZone(c.s) === 'lush';
      if (isLush) {
        // Lush Caves (Image 2): flowering azalea trees & mossy bushes framing crystal-turquoise pools
        type = c.top === A.moss || c.top === A.mossycobble ? (rr < 0.78 ? 'azalea' : 'bush') : (rr < 0.30 ? 'azalea' : null);
      } else {
        // Deep Dark (Image 1): clean, sculptural bioluminescent sculk catalyst clusters perched neatly on stepped terraces (ZERO spiky clutter!)
        type = (c.top === A.sculk || c.top === A.sculk_catalyst) && rr < 0.58 ? 'glow_cluster' : null;
      }
    }
    if (!type) return null;
    return { type, x, z, y: c.h, r: hash2(cx, cz, seed + 4), h2: hash2(cx, cz, seed + 5) };
  }

  buildTree(t, put, putCross = null) {
    const A = this.A, { x, y, z } = t, r = t.r;
    // Orthogonal 6-neighbor face-connected log/branch builder (ZERO floating diagonal cubes!)
    const linkLog = (x0, y0, z0, x1, y1, z1, tile) => {
      let cx = x0, cy = y0, cz = z0;
      put(cx, cy, cz, tile);
      while (cx !== x1 || cy !== y1 || cz !== z1) {
        if (cx !== x1) { cx += Math.sign(x1 - cx); put(cx, cy, cz, tile); }
        if (cz !== z1) { cz += Math.sign(z1 - cz); put(cx, cy, cz, tile); }
        if (cy !== y1) { cy += Math.sign(y1 - cy); put(cx, cy, cz, tile); }
      }
    };
    const blob = (cx, cy, cz, rx, ry, tile, keep = 0.8) => {
      const R = Math.ceil(Math.max(rx, ry));
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
        const d = (dx * dx + dz * dz) / (rx * rx) + (dy * dy) / (ry * ry);
        if (d > 1.05) continue;
        if (d > 0.62 && hash2(cx + dx * 7 + dy * 3, cz + dz * 13 + dy * 31, 9) > keep) continue;
        put(cx + dx, cy + dy, cz + dz, tile, true);
      }
    };
    switch (t.type) {
      case 'oak': {
        const h = 5 + Math.floor(r * 3);
        for (let i = 0; i < h; i++) put(x, y + i, z, A.tree);
        blob(x, y + h - 1, z, 2.7, 2.2, A.leaves, 0.7);
        break;
      }
      case 'bigoak': {
        const h = 8 + Math.floor(r * 4);
        for (let i = 0; i < h; i++) put(x, y + i, z, A.tree);
        const br = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (let k = 0; k < 4; k++) {
          const [bx, bz] = br[k], by = y + h - 4 + (k & 1);
          linkLog(x, by, z, x + bx * 3, by + 1, z + bz * 3, A.tree);
          blob(x + bx * 3, by + 2, z + bz * 3, 2.6, 1.8, A.leaves, 0.7);
        }
        blob(x, y + h, z, 3.4, 2.6, A.leaves, 0.7);
        break;
      }
      case 'birch': {
        const h = 6 + Math.floor(r * 4);
        for (let i = 0; i < h; i++) put(x, y + i, z, A.aspen);
        blob(x, y + h - 1, z, 2.2, 2.6, A.aspen_leaves, 0.75);
        break;
      }
      case 'spruce': case 'tallspruce': {
        const tall = t.type === 'tallspruce';
        const h = (tall ? 15 : 9) + Math.floor(r * (tall ? 10 : 9));
        const snow = this.st === 'arctic' || y > this.B.base + 55;
        for (let i = 0; i < h; i++) put(x, y + i, z, A.pine);
        const startY = tall ? 5 : 3;
        for (let ly = startY; ly <= h + 1; ly++) {
          const f = (h + 1 - ly) / (h - startY + 1);
          const tier = (ly % 3 === 0) ? 0.65 : (ly % 3 === 1) ? -0.35 : 0.25;
          const lr = ly === h + 1 ? 0 : Math.max(0, Math.round(f * (tall ? 4.2 : 3.4) + tier));
          for (let dx = -lr; dx <= lr; dx++) for (let dz = -lr; dz <= lr; dz++) {
            if (dx * dx + dz * dz > lr * lr + 0.6) continue;
            if (!(dx === 0 && dz === 0 && ly < h)) put(x + dx, y + ly, z + dz, A.pine_needles, true);
            if (snow && (ly & 1) && dx * dx + dz * dz > (lr - 1) * (lr - 1) && lr > 0) put(x + dx, y + ly + 1, z + dz, A.snow, false, true);
          }
        }
        if (snow) put(x, y + h + 2, z, A.snow, false, true);
        break;
      }
      case 'giant': {
        const h = 20 + Math.floor(r * 10);
        for (let i = 0; i < h; i++) for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) put(x + a, y + i, z + b, A.jungletree);
        blob(x, y + h, z, 5.5, 2.4, A.jungleleaves, 0.7);
        for (let k = 0; k < 14; k++) {
          const a = k * 0.45 + t.h2 * 6, vx = x + Math.round(Math.cos(a) * 5), vz = z + Math.round(Math.sin(a) * 5);
          const len = 3 + Math.floor(hash2(vx, vz, 5) * 9);
          for (let i = 1; i <= len; i++) put(vx, y + h - 1 - i, vz, A.vine, true);
        }
        for (let k = 0; k < 3; k++) {
          const ang = t.h2 * 6.28 + k * 2.1, by = y + Math.floor(h * (0.5 + 0.12 * k));
          const bx = Math.round(Math.cos(ang) * 4), bz = Math.round(Math.sin(ang) * 4);
          linkLog(x, by, z, x + bx, by + 2, z + bz, A.jungletree);
          blob(x + bx, by + 3, z + bz, 3, 1.6, A.jungleleaves, 0.7);
        }
        break;
      }
      case 'jungle': {
        const h = 9 + Math.floor(r * 8);
        for (let i = 0; i < h; i++) put(x, y + i, z, A.jungletree);
        blob(x, y + h, z, 3.3, 1.8, A.jungleleaves, 0.7);
        for (let k = 0; k < 6; k++) {
          const a = k * 1.05 + t.h2 * 6, vx = x + Math.round(Math.cos(a) * 3), vz = z + Math.round(Math.sin(a) * 3);
          const len = 2 + Math.floor(hash2(vx, vz, 5) * 6);
          for (let i = 1; i <= len; i++) put(vx, y + h - 1 - i, vz, A.vine, true);
        }
        break;
      }
      case 'bush': {
        const tile = this.st === 'jungle' ? A.jungleleaves : A.leaves;
        put(x, y, z, this.st === 'jungle' ? A.jungletree : A.tree);
        blob(x, y + 1, z, 2.2, 1.4, tile, 0.6);
        break;
      }
      case 'darkoak': {
        // 2x2 trunk, wide flat canopy that closes over the verge
        const h = 6 + Math.floor(r * 4);
        for (let i = 0; i < h; i++) for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) put(x + a, y + i, z + b, A.darkoak);
        blob(x, y + h, z, 4.6 + r, 1.8, A.darkoak_leaves, 0.72);
        blob(x, y + h + 2, z, 3.2, 1.4, A.darkoak_leaves, 0.7);
        break;
      }
      case 'sequoia': {
        // Image 10: Colossal Giant Sequoia / Redwood cathedral trunk (flared warm reddish bark 26-38m tall + high layered emerald crown!)
        const h = 26 + Math.floor(r * 12);
        const bark = (bx, by, bz) => {
          const hv = hash2(bx * 5 + by, bz * 7 - by, 47);
          const rib = Math.abs(this.noise3.n2(bx * 0.45, bz * 0.45 + by * 0.08));
          if (rib < 0.18 && hv < 0.55) return A.darkoak;
          return hv < 0.52 ? A.tc_red : hv < 0.74 ? A.tc_orange : hv < 0.90 ? A.pine : A.darkoak;
        };
        for (let i = 0; i < h; i++) {
          const f = i / h;
          // Broad buttressed root flare at base tapering smoothly into towering cathedral column
          const rad = f < 0.14 ? 2.4 : f < 0.32 ? 1.85 : f < 0.82 ? 1.35 : 0.95;
          const R = Math.ceil(rad);
          for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
            const d2 = dx * dx + dz * dz;
            if (d2 > rad * rad + 0.25) continue;
            // Natural organic fluted buttress grooves near base
            if (f < 0.24 && d2 > (rad - 0.65) * (rad - 0.65) && Math.abs(dx) === Math.abs(dz) && hash2(x + dx, z + dz + i, 48) > 0.45) continue;
            put(x + dx, y + i, z + dz, bark(x + dx, y + i, z + dz));
          }
        }
        // High cathedral evergreen crown tiers (starting above 60% height so sunlit meadow floor & streams stay open!)
        const crownStart = Math.floor(h * 0.60);
        for (let ly = crownStart; ly <= h + 4; ly++) {
          const cf = (h + 4 - ly) / (h + 4 - crownStart);
          const tier = (ly % 3 === 0) ? 1.0 : (ly % 3 === 1) ? -0.4 : 0.35;
          const lr = ly >= h + 3 ? 1 : Math.max(1, Math.round(cf * 5.2 + tier));
          for (let dx = -lr; dx <= lr; dx++) for (let dz = -lr; dz <= lr; dz++) {
            const d2 = dx * dx + dz * dz;
            if (d2 > lr * lr + 0.8) continue;
            if (d2 > (lr - 1) * (lr - 1) && hash2(x + dx * 3 + ly, z + dz * 5, 49) > 0.72) continue;
            if (ly < h && d2 <= 1.2) continue;
            const lf = (ly % 2 === 0 || d2 < lr * lr * 0.45) ? A.pine_needles : A.leaves;
            put(x + dx, y + ly, z + dz, lf, true);
          }
        }
        break;
      }
      case 'redmush': {
        // Image 8: Tall, majestic, wide-capped spotted giant red mushroom rising proudly ABOVE the dark-oak canopy!
        const h = 11 + Math.floor(r * 7);
        const thick = r > 0.42;
        for (let i = 0; i <= h + 1; i++) {
          put(x, y + i, z, A.mush_stem);
          if (thick && i <= h) { put(x + 1, y + i, z, A.mush_stem); put(x, y + i, z + 1, A.mush_stem); put(x + 1, y + i, z + 1, A.mush_stem); }
        }
        const cx = thick ? x + 0.5 : x, cz = thick ? z + 0.5 : z;
        const capR = 4.2 + r * 2.1;
        const R = Math.ceil(capR);
        const spotT = A.wool_white ?? A.calcite ?? A.mush_stem;
        for (let dy = -1; dy <= 3; dy++) {
          const rad = dy === 3 ? capR * 0.36 : dy === 2 ? capR * 0.68 : dy === 1 ? capR * 0.90 : capR;
          for (let dx = -R; dx <= R + 1; dx++) for (let dz = -R; dz <= R + 1; dz++) {
            const wx = x + dx, wz = z + dz;
            const d2 = (wx - cx) * (wx - cx) + (wz - cz) * (wz - cz);
            if (d2 > rad * rad) continue;
            // Hollow skirt under rim so mushroom silhouette is crisp & dome-shaped
            if (dy < 1 && d2 < (rad - 1.35) * (rad - 1.35)) continue;
            const isSpot = dy >= 0 && ((Math.abs(dx * 3 + dz * 5 + dy * 2) % 7 === 0) && hash2(wx, wz + dy * 11, 57) < 0.52);
            put(wx, y + h + dy, wz, isSpot ? spotT : A.mush_red);
          }
        }
        break;
      }
      case 'brownmush': {
        // Image 8: Tall broad-domed giant brown woodland mushroom towering gracefully above the dark-oak canopy!
        const h = 10 + Math.floor(r * 7);
        const thick = r > 0.48;
        for (let i = 0; i <= h + 1; i++) {
          put(x, y + i, z, A.mush_stem);
          if (thick && i <= h) { put(x + 1, y + i, z, A.mush_stem); put(x, y + i, z + 1, A.mush_stem); put(x + 1, y + i, z + 1, A.mush_stem); }
        }
        const cx = thick ? x + 0.5 : x, cz = thick ? z + 0.5 : z;
        const capR = 4.6 + r * 2.0;
        const R = Math.ceil(capR);
        for (let dy = 0; dy <= 2; dy++) {
          const rad = dy === 2 ? capR * 0.52 : dy === 1 ? capR * 0.84 : capR;
          for (let dx = -R; dx <= R + 1; dx++) for (let dz = -R; dz <= R + 1; dz++) {
            const wx = x + dx, wz = z + dz;
            const d2 = (wx - cx) * (wx - cx) + (wz - cz) * (wz - cz);
            if (d2 > rad * rad) continue;
            if (dy === 0 && d2 < (rad - 1.6) * (rad - 1.6)) continue;
            put(wx, y + h + dy, wz, A.mush_brown);
          }
        }
        break;
      }
      case 'cherry': case 'bigcherry': {
        // Authentic Minecraft 1.20 Cherry Blossom tree (Image 7): 100% face-connected bent trunk & boughs + crisp layered flat-cloud sakura canopies!
        const big = t.type === 'bigcherry';
        const h = (big ? 5 : 4) + Math.floor(r * 2);
        const dirIdx = Math.floor(t.h2 * 4) & 3;
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        const [lx, lz] = dirs[dirIdx];
        // Sturdy vertical base + 100% orthogonal face-connected bent upper trunk
        const bendY = y + 2;
        for (let i = 0; i <= 2; i++) put(x, y + i, z, A.cherry_log);
        const tx = x + lx, tz = z + lz;
        linkLog(x, bendY, z, tx, y + h, tz, A.cherry_log);
        // 2 (cherry) or 3 (bigcherry) crisp face-connected spreading boughs supporting flat-cloud sakura layers
        const bDirs = big ? [dirs[dirIdx], dirs[(dirIdx + 1) & 3], dirs[(dirIdx + 3) & 3]] : [dirs[dirIdx], dirs[(dirIdx + 2) & 3]];
        for (let bIdx = 0; bIdx < bDirs.length; bIdx++) {
          const [ax, az] = bDirs[bIdx];
          const reach = big ? (bIdx === 0 ? 3 : 2) : 2;
          const bx = tx + ax * reach, bz = tz + az * reach;
          const by = y + h + (bIdx === 0 ? 1 : 0);
          linkLog(tx, y + h, tz, bx, by, bz, A.cherry_log);
          // Crisp, flat-cloud layered Minecraft sakura canopy (ry = 1.4..1.6, zero messy blob wall!)
          const rx = (big ? 3.2 : 2.7) + (bIdx === 0 ? 0.5 : 0) + r * 0.4;
          const R = Math.ceil(rx);
          for (let dy = 0; dy <= 2; dy++) {
            const rad = dy === 2 ? rx * 0.62 : dy === 1 ? rx * 0.92 : rx;
            const r2 = rad * rad;
            for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
              const d2 = dx * dx + dz * dz;
              if (d2 > r2) continue;
              // Crisp rounded-square Minecraft leaf silhouette with organic corner trim
              if (dy === 0 && d2 > (rad - 0.55) * (rad - 0.55) && hash2(bx + dx * 5, bz + dz * 7, 11) > 0.76) continue;
              put(bx + dx, by + 1 + dy, bz + dz, A.cherry_leaves, true);
              // Face-connected delicate drooping sakura blossom tips directly underneath canopy rim!
              if (dy === 0 && d2 > (rad - 1.0) * (rad - 1.0) && hash2(bx + dx * 3, bz + dz * 9, 12) < 0.24) {
                put(bx + dx, by, bz + dz, A.cherry_leaves, true);
                if (hash2(bx + dx, bz + dz, 13) < 0.42) put(bx + dx, by - 1, bz + dz, A.cherry_leaves, true);
              }
            }
          }
        }
        break;
      }
      case 'cbush': {
        put(x, y, z, A.cherry_log);
        blob(x, y + 1, z, 2.2, 1.4, A.cherry_leaves, 0.6);
        break;
      }
      case 'coral': {
        // Image 5: Dense, lush, multi-color sculptural branching coral staghorns & rounded coral reef mounds!
        const cs = [A.coral_blue, A.coral_pink, A.coral_purple, A.coral_yellow, A.coral_red ?? A.coral_pink];
        const c1 = cs[Math.floor(r * 5)], c2 = cs[Math.floor(t.h2 * 5)], c3 = cs[Math.floor(hash2(x, z, 15) * 5)];
        const style = Math.floor(hash2(x, z, 16) * 3);
        if (style === 0) {
          // Tall multi-arm 100% face-connected branching staghorn coral garden (Image 5!)
          blob(x, y, z, 2.2 + r * 1.4, 1.6, c1, 0.88);
          const branches = 5 + Math.floor(r * 3);
          for (let k = 0; k < branches; k++) {
            const a2 = k * (6.28 / branches) + t.h2 * 3, len = 4 + Math.floor(hash2(x + k, z, 13) * 6);
            const sx = x + Math.round(Math.cos(a2) * 1.5), sz = z + Math.round(Math.sin(a2) * 1.5);
            const col = k % 3 === 0 ? c1 : k % 3 === 1 ? c2 : c3;
            // Connect branch root cleanly to coral base
            linkLog(x, y, z, sx, y + 1, sz, col);
            let px = sx, pz = sz, py = y + 1;
            const ox = Math.round(Math.cos(a2)), oz = Math.round(Math.sin(a2));
            for (let i = 1; i < len; i++) {
              py = y + 1 + i;
              if (i === Math.floor(len * 0.45) || i === len - 2) {
                const nx = px + ox, nz = pz + oz;
                linkLog(px, py - 1, pz, nx, py, nz, col);
                if (i === Math.floor(len * 0.45)) linkLog(nx, py, nz, nx - oz, py + 1, nz + ox, col);
                px = nx; pz = nz;
              } else {
                put(px, py, pz, col);
              }
            }
            if (putCross && hash2(px, pz, 18) < 0.68) {
              putCross(px, py + 1, pz, (k & 1) ? A.p_coral_a : A.p_coral_b, r, 0.50, 0.98);
            }
          }
        } else if (style === 1) {
          // Sculptural rounded multi-color coral mound studded with bright coral fans & sea pickles!
          const rx = 2.5 + r * 1.1, ry = 1.9 + t.h2 * 1.0;
          const R = Math.ceil(rx);
          for (let dy = 0; dy <= Math.ceil(ry); dy++) for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
            const d = (dx * dx + dz * dz) / (rx * rx) + (dy * dy) / (ry * ry);
            if (d <= 1.0) put(x + dx, y + dy, z + dz, dy >= Math.floor(ry) && dx >= 0 ? c2 : c1);
          }
          if (putCross) {
            putCross(x, y + Math.ceil(ry) + 1, z, A.sea_pickle ?? A.p_coral_a, r, 0.46, 0.95);
            putCross(x + 2, y + 2, z + 1, A.p_coral_b, t.h2, 0.48, 0.95);
            putCross(x - 2, y + 2, z - 1, A.p_coral_a, r * 0.7, 0.48, 0.95);
          }
        } else {
          // Layered mushroom-table & staghorn twin-coral cluster
          const tiers = 2 + Math.floor(r * 2);
          for (let ti = 0; ti < tiers; ti++) {
            const rad = 2.8 - ti * 0.55 + t.h2 * 0.8;
            const cy = y + ti * 2;
            const col = ti === 0 ? c1 : ti === 1 ? c2 : c3;
            for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) {
              if (dx * dx + dz * dz <= rad * rad) put(x + dx, cy, z + dz, col);
            }
            if (ti > 0) { put(x, cy - 1, z, c1); put(x + 1, cy - 1, z, c1); }
          }
          if (putCross && A.sea_pickle != null) putCross(x, y + tiers * 2 - 1, z, A.sea_pickle, r, 0.46, 0.95);
        }
        break;
      }
      case 'rock_stack_ocean': {
        // Natural eroded deep-ocean limestone & deepslate sea stack encrusted with living coral & glowing sea pickles
        const deepT = A.deepslate ?? A.stone;
        const h = 10 + Math.floor(r * 14);
        const leanX = t.h2 < 0.35 ? 1 : t.h2 > 0.65 ? -1 : 0;
        for (let i = 0; i < h; i++) {
          const w = i < h * 0.35 ? 2 : i < h * 0.72 ? 1 : 0;
          const ox = i > h * 0.55 ? leanX : 0;
          for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) {
            if (Math.abs(a) + Math.abs(b) > w + (i < 3 ? 1 : 0)) continue;
            const hv = hash2(x + a * 3, z + b * 5 + i * 7, 43);
            const tile = hv < 0.16 ? (t.h2 < 0.34 ? A.coral_purple : t.h2 < 0.67 ? A.coral_pink : A.coral_blue)
              : hv < 0.32 ? A.mossycobble : hv < 0.68 ? A.stone : deepT;
            put(x + a + ox, y + i, z + b, tile);
          }
        }
        if (putCross && A.sea_pickle != null) putCross(x + leanX, y + h, z, A.sea_pickle, r, 0.44, 0.9);
        break;
      }
      case 'magma_vent': {
        // Hydrothermal seabed magma vent shooting a luminous rising column of bubbles toward the surface! (Screenshot #6!)
        const magT = A.magma ?? A.lava;
        const bubT = A.bubbles;
        for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
          put(x + dx, y, z + dz, (dx === 0 && dz === 0) ? magT : A.obsidian);
        }
        put(x, y + 1, z, magT);
        if (putCross && bubT != null) {
          const bh = Math.min(20, Math.max(8, Math.floor(this.water - y - 4)));
          for (let i = 2; i <= bh; i += 2) {
            putCross(x, y + i, z, bubT, hash2(x, z + i, 55), 0.46, 1.8);
          }
        }
        break;
      }
      case 'kelp_grove': {
        // Lush cluster of towering swaying underwater kelp stalks (1 tiled cross-quad per stalk -> 92% fewer tris, pixel-identical!)
        if (putCross) {
          const stalks = 5 + Math.floor(r * 4);
          for (let k = 0; k < stalks; k++) {
            const ox = Math.round((hash2(x + k, z, 61) - 0.5) * 4);
            const oz = Math.round((hash2(x, z + k, 62) - 0.5) * 4);
            const maxKh = Math.max(0, Math.floor(this.water - 3 - y));
            const kh = Math.min(maxKh, Math.min(22, Math.max(8, Math.floor(8 + hash2(x + k, z + k, 63) * 14))));
            if (kh >= 2) putCross(x + ox, y, z + oz, A.p_kelp, hash2(x + ox, z + oz, 64), 0.46, kh, true);
          }
        }
        break;
      }
      case 'wildlife_turtle': {
        // Charming blocky Minecraft Voxel Sea Turtle swimming gracefully above the coral reef! (Screenshots #5 & #6!)
        const shT = A.turtle_shell ?? A.moss;
        const bellyT = A.sand;
        const swimY = Math.min(this.water - 6, y + 7 + Math.floor(r * 7));
        const dir = t.h2 < 0.5 ? 1 : 0;
        const rot = (a, b) => (dir ? [b, a] : [a, b]);
        // Domed green mosaic shell (3x4) + pale sand plastron belly
        for (let a = -1; a <= 2; a++) for (let b = -1; b <= 1; b++) {
          const [px, pz] = rot(a, b);
          put(x + px, swimY, z + pz, bellyT, false, false, true);
          put(x + px, swimY + 1, z + pz, shT, false, false, true);
        }
        // Outstretched front & rear green flippers
        for (const [a, b] of [[1, -2], [1, -3], [1, 2], [1, 3], [-2, -1], [-2, 1]]) {
          const [px, pz] = rot(a, b);
          put(x + px, swimY, z + pz, shT, false, false, true);
        }
        // Blocky turtle head swimming forward
        { const [hx, hz] = rot(3, 0); put(x + hx, swimY, z + hz, shT, false, false, true); }
        break;
      }
      case 'wildlife_dolphin': {
        // Sleek blocky Minecraft Voxel Dolphin gliding overhead in the sunlit blue water! (Screenshot #6!)
        const dolT = A.dolphin_skin ?? A.silver_sand;
        const swimY = Math.min(this.water - 5, y + 9 + Math.floor(r * 8));
        const dir = t.h2 < 0.5 ? 1 : 0;
        const rot = (a, b) => (dir ? [b, a] : [a, b]);
        // Streamlined body + snout + dorsal fin + pectoral flippers + horizontal tail fluke
        for (let a = -3; a <= 3; a++) {
          const [px, pz] = rot(a, 0);
          put(x + px, swimY, z + pz, dolT, false, false, true);
          if (a >= -1 && a <= 2) put(x + px, swimY + 1, z + pz, dolT, false, false, true);
        }
        // Snout tip
        { const [sx, sz] = rot(4, 0); put(x + sx, swimY, z + sz, dolT, false, false, true); }
        // Dorsal fin
        { const [dx, dz] = rot(0, 0); put(x + dx, swimY + 2, z + dz, dolT, false, false, true); }
        // Side flippers + horizontal tail fluke
        for (const [a, b] of [[1, -1], [1, 1], [-4, -1], [-4, 0], [-4, 1]]) {
          const [px, pz] = rot(a, b);
          put(x + px, swimY, z + pz, dolT, false, false, true);
        }
        break;
      }
      case 'wildlife_fish': {
        // School of bright orange-and-white Minecraft Voxel Clownfish & Tropical Fish hovering over the coral reef! (Screenshot #6!)
        const cfT = A.clownfish ?? A.tc_orange;
        const baseSwimY = Math.min(this.water - 5, y + 4 + Math.floor(r * 5));
        const count = 4 + Math.floor(t.h2 * 3);
        for (let f = 0; f < count; f++) {
          const fx = x + Math.round((hash2(x + f, z, 71) - 0.5) * 6);
          const fz = z + Math.round((hash2(x, z + f, 72) - 0.5) * 6);
          const fy = baseSwimY + Math.floor(hash2(x + f, z + f, 73) * 4);
          const ft = f % 3 === 0 ? cfT : f % 3 === 1 ? A.coral_yellow : cfT;
          put(fx, fy, fz, ft, false, false, true);
        }
        break;
      }
      case 'cactus': {
        const h = 3 + Math.floor(r * 4);
        for (let i = 0; i < h; i++) put(x, y + i, z, A.cactus);
        // iconic saguaro side arms on taller cacti
        if (h >= 5) {
          const ax = t.h2 < 0.5 ? 1 : 0, az = ax ? 0 : 1;
          const ay1 = y + 2;
          put(x + ax, ay1, z + az, A.cactus);
          put(x + ax * 2, ay1, z + az * 2, A.cactus);
          put(x + ax * 2, ay1 + 1, z + az * 2, A.cactus);
          if (h >= 6) {
            const ay2 = y + 3;
            put(x - ax, ay2, z - az, A.cactus);
            put(x - ax * 2, ay2, z - az * 2, A.cactus);
            put(x - ax * 2, ay2 + 1, z - az * 2, A.cactus);
          }
        }
        break;
      }
      case 'deadbush': put(x, y, z, A.acacia); break;
      case 'palm': {
        const h = 6 + Math.floor(r * 4), lx = t.h2 < 0.5 ? 1 : -1;
        const bend = Math.floor(h * 0.6);
        linkLog(x, y, z, x, y + bend, z, A.jungletree);
        const px = x + lx;
        linkLog(x, y + bend, z, px, y + h - 1, z, A.jungletree);
        const ty = y + h;
        put(px, ty, z, A.leaves, true);
        for (const [ax, az] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          for (let s2 = 1; s2 <= 3; s2++) {
            const dy = s2 === 3 ? -1 : 0;
            if (dy < 0) put(px + ax * (s2 - 1), ty, z + az * (s2 - 1), A.leaves, true);
            put(px + ax * s2, ty + dy, z + az * s2, A.leaves, true);
            if (dy < 0) put(px + ax * s2, ty, z + az * s2, A.leaves, true);
          }
        }
        for (const [ax, az] of [[1, 1], [-1, -1], [1, -1], [-1, 1]]) {
          put(px + ax, ty, z + az, A.leaves, true);
          put(px + ax * 2, ty, z + az, A.leaves, true);
          put(px + ax * 2, ty - 1, z + az * 2, A.leaves, true);
          put(px + ax * 2, ty, z + az * 2, A.leaves, true);
        }
        break;
      }
      case 'oasis_palm': {
        // Tall graceful 100% face-connected desert oasis palm with lush spreading green umbrella crown!
        const h = 10 + Math.floor(r * 6);
        const lx = t.h2 < 0.35 ? 1 : t.h2 > 0.65 ? -1 : 0;
        const lz = r < 0.35 ? 1 : r > 0.65 ? -1 : 0;
        const b1 = Math.floor(h * 0.48), b2 = Math.floor(h * 0.78);
        linkLog(x, y, z, x, y + b1, z, A.jungletree);
        linkLog(x, y + b1, z, x + lx, y + b2, z, A.jungletree);
        const px = x + lx, pz = z + lz;
        linkLog(x + lx, y + b2, z, px, y + h - 1, pz, A.jungletree);
        const ty = y + h;
        // Lush layered emerald umbrella crown + 100% face-connected gracefully drooping palm fronds
        blob(px, ty, pz, 3.0, 1.4, A.jungleleaves, 0.85);
        for (const [ax, az] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          for (let s2 = 1; s2 <= 4; s2++) {
            const drop = s2 === 4 ? 2 : s2 === 3 ? 1 : 0;
            if (drop > 0) put(px + ax * s2, ty - (drop - 1), pz + az * s2, A.leaves, true);
            put(px + ax * s2, ty - drop, pz + az * s2, A.leaves, true);
          }
        }
        for (const [ax, az] of [[1, 1], [-1, -1], [1, -1], [-1, 1]]) {
          put(px + ax * 2, ty, pz + az, A.leaves, true);
          put(px + ax * 2, ty, pz + az * 2, A.leaves, true);
          put(px + ax * 2, ty - 1, pz + az * 2, A.leaves, true);
          put(px + ax * 3, ty - 1, pz + az * 2, A.leaves, true);
          put(px + ax * 3, ty - 1, pz + az * 3, A.leaves, true);
          put(px + ax * 3, ty - 2, pz + az * 3, A.leaves, true);
        }
        break;
      }
      case 'acacia': {
        const h = 5 + Math.floor(r * 2), dx = t.h2 < 0.5 ? 1 : -1;
        linkLog(x, y, z, x, y + 2, z, A.acacia);
        linkLog(x, y + 2, z, x + dx, y + h - 1, z, A.acacia);
        for (let ex = -3; ex <= 3; ex++) for (let ez = -3; ez <= 3; ez++) if (ex * ex + ez * ez <= 10) put(x + dx + ex, y + h, z + ez, A.acacia_leaves, true);
        for (let ex = -1; ex <= 1; ex++) for (let ez = -1; ez <= 1; ez++) put(x + dx + ex, y + h + 1, z + ez, A.acacia_leaves, true);
        break;
      }
      case 'spike': {
        const h = 9 + Math.floor(r * r * 26);
        for (let i = 0; i < h; i++) {
          const w = i < h * 0.35 ? 1 : 0;
          for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) {
            if (Math.abs(a) + Math.abs(b) > w) continue;
            const tile = (a === 0 && b === 0 && i < h - 2) ? A.blue_ice : i === h - 1 ? A.snow : A.packed_ice;
            put(x + a, y + i, z + b, tile);
          }
        }
        break;
      }
      case 'pillar': {
        const h = 5 + Math.floor(r * r * 22), w = r > 0.55 ? 2 : 1;
        for (let i = 0; i < h; i++) for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) {
          put(x + a, y + i, z + b, i === h - 1 ? A.basalt_top : (i > 1 && hash2(x + a, y + i, z + b) < 0.07 ? A.shroomlight : A.basalt));
        }
        if (t.h2 < 0.45) blob(x, y + h, z, 1.6, 1.2, A.glowstone, 0.8);
        break;
      }
      case 'spire': {
        const h = 10 + Math.floor(r * r * 30);
        for (let i = 0; i < h; i++) {
          const w = Math.max(0, Math.round((1 - i / h) * 2.4));
          for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) if (a * a + b * b <= w * w + 0.5) put(x + a, y + i, z + b, A.netherrack);
        }
        break;
      }
      case 'glow':
        blob(x, y + 1, z, 1.5, 1.2, A.glowstone, 0.8);
        break;
      case 'crimson': case 'warped': {
        // Towering authentic Minecraft Crimson & Warped giant fungi with bright shroomlights tucked under wart caps + weeping vines!
        const cr = t.type === 'crimson';
        const h = 7 + Math.floor(r * 11), stem = cr ? A.crimson_stem : A.warped_stem, wart = cr ? A.wart : A.warped_wart;
        const thick = r > 0.62;
        for (let i = 0; i < h; i++) {
          put(x, y + i, z, stem);
          if (thick && i < h - 2) { put(x + 1, y + i, z, stem); put(x, y + i, z + 1, stem); }
        }
        const R = 2.8 + r * 1.9;
        for (let dy = -3; dy <= 2; dy++) for (let dx = -5; dx <= 5; dx++) for (let dz = -5; dz <= 5; dz++) {
          const rr2 = dx * dx + dz * dz;
          const rad = R * (dy === 2 ? 0.48 : dy === 1 ? 0.76 : dy === -3 ? 0.96 : 1.0);
          if (rr2 > rad * rad) continue;
          if (dy < 0 && rr2 < (rad - 1.35) * (rad - 1.35)) continue; // hollow skirt under cap
          const hv = hash2(x + dx * 3, z + dz * 5 + dy * 7, 3);
          const underGlow = (dy === -1 || dy === -2) && rr2 < (rad - 0.6) * (rad - 0.6) && hv < 0.085;
          put(x + dx, y + h + dy, z + dz, (underGlow || hv < 0.022) ? A.shroomlight : wart);
        }
        // Tastefully tuck 1-2 warm golden shroomlights deep under the wart cap crown (matching Minecraft Crimson/Warped forests!)
        if (t.h2 < 0.58) put(x + 1, y + h - 1, z, A.shroomlight);
        if (r > 0.72) put(x, y + h - 2, z - 1, A.shroomlight);
        // Delicate hanging weeping vines draping from Crimson fungi caps (single tiled cross-quad per vine!)
        if (cr) {
          if (putCross) {
            const wvT = A.weeping_vines ?? A.wart;
            for (let k = 0; k < 6; k++) {
              const a = k * 1.05 + t.h2 * 6, vx = x + Math.round(Math.cos(a) * (R - 0.7)), vz = z + Math.round(Math.sin(a) * (R - 0.7));
              const len = 2 + Math.floor(hash2(vx, vz, 8) * 5);
              if (A.weeping_vines != null) putCross(vx, y + h - 3 - len, vz, wvT, hash2(vx, vz, 8), 0.42, len, true);
              else for (let i = 1; i <= len; i++) put(vx, y + h - 3 - i, vz, A.wart, true);
            }
          }
        }
        break;
      }
      case 'obsidian_spire': {
        // Jagged raw volcanic obsidian & basalt spire split with natural glowing magma cracks
        const blkT = A.blackstone ?? A.basalt;
        const magT = A.magma ?? A.netherrack;
        const h = 8 + Math.floor(r * r * 20);
        const leanX = t.h2 < 0.33 ? 1 : t.h2 > 0.66 ? -1 : 0;
        const leanZ = r < 0.33 ? 1 : r > 0.66 ? -1 : 0;
        for (let i = 0; i < h; i++) {
          const w = i < h * 0.25 ? 2 : i < h * 0.62 ? 1 : 0;
          const ox = i > h * 0.45 ? leanX : 0, oz = i > h * 0.7 ? leanZ : 0;
          for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) {
            if (Math.abs(a) + Math.abs(b) > w) continue;
            const hv = hash2(x + a * 5, z + b * 7 + i * 3, 91);
            const tile = hv < 0.12 && i < h - 2 ? magT : hv < 0.48 ? A.obsidian : hv < 0.78 ? blkT : A.basalt;
            put(x + a + ox, y + i, z + b + oz, tile);
          }
        }
        break;
      }
      case 'soul_vent': {
        // Raw natural Soul Sand Valley fumarole: jagged basalt/soul-soil vent with blue soul fire & bleached bone fossil ribs
        const blkT = A.blackstone ?? A.basalt;
        const ssT = A.soul_soil ?? A.nether_sand;
        const boneT = A.calcite ?? A.silver_sand;
        for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
          const d2 = dx * dx + dz * dz;
          if (d2 > 4) continue;
          const hv = hash2(x + dx, z + dz, 92);
          put(x + dx, y, z + dz, d2 <= 1 ? ssT : hv < 0.55 ? A.basalt : blkT);
          if (d2 === 1 && hv < 0.5) put(x + dx, y + 1, z + dz, A.basalt);
        }
        put(x, y + 1, z, ssT);
        if (putCross && A.soul_fire != null) putCross(x, y + 2, z, A.soul_fire, r, 0.56, 1.75);
        // Natural protruding fossilized rib bone beside the vent
        if (t.h2 < 0.55) {
          const dir = r < 0.5 ? 1 : -1;
          for (let i = 1; i <= 4; i++) put(x + dir * 2, y + i, z, boneT);
          put(x + dir * 1, y + 4, z, boneT);
          put(x + dir * 1, y + 5, z, boneT);
        }
        break;
      }
      case 'stalagmite': {
        // Tapered Minecraft dripstone stalagmite spire crowned with razor-sharp pointed dripstone tip + satellite spikes!
        const dripT = A.dripstone ?? A.tc_brown;
        const tuffT = A.tuff ?? A.stone;
        const deepT = A.deepslate ?? A.stone;
        const pUp = A.pointed_dripstone_up;
        const h = 8 + Math.floor(r * r * 19);
        for (let i = 0; i < h; i++) {
          const w = i < h * 0.24 ? 2 : i < h * 0.60 ? 1 : 0;
          for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) {
            if (Math.abs(a) + Math.abs(b) > w) continue;
            const hv = hash2(x + a * 3, z + b * 5 + i * 7, 93);
            const tile = (i === 0 && hv < 0.40) ? (hv < 0.20 ? tuffT : deepT) : hv < 0.84 ? dripT : A.tc_brown;
            put(x + a, y + i, z + b, tile);
          }
        }
        if (putCross && pUp != null) {
          putCross(x, y + h, z, pUp, r, 0.50, 2.2);
          // Satellite pointed spikes around the wet terraced base
          for (const [sx, sz] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) {
            const sr = hash2(x + sx, z + sz, 99);
            if (sr < 0.65) putCross(x + sx, y + 1, z + sz, pUp, sr, 0.44, 1.4 + sr * 1.4);
          }
        }
        break;
      }
      case 'dripstone_col': {
        // Colossal 32-44m floor-to-ceiling hourglass dripstone cathedral column!
        const dripT = A.dripstone ?? A.tc_brown;
        const tuffT = A.tuff ?? A.stone;
        const deepT = A.deepslate ?? A.stone;
        const h = 32 + Math.floor(r * 13);
        for (let i = 0; i < h; i++) {
          const f = Math.abs((i / h) - 0.5) * 2; // 1 at floor/ceiling flares, 0 at slender waist
          const w = f > 0.72 ? 3 : f > 0.44 ? 2 : f > 0.14 ? 1 : 0;
          for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) {
            if (Math.abs(a) + Math.abs(b) > w + (f > 0.84 ? 1 : 0)) continue;
            const hv = hash2(x + a * 3, z + b * 5 + i * 7, 96);
            put(x + a, y + i, z + b, (i < 3 || i > h - 4) && hv < 0.45 ? (hv < 0.22 ? tuffT : deepT) : hv < 0.84 ? dripT : A.tc_brown);
          }
        }
        break;
      }
      case 'sculk_spire': {
        // Raw asymmetrical subterranean deepslate & tuff rock crag overgrown with creeping bioluminescent sculk veins
        const deepT = A.deepslate ?? A.basalt;
        const tuffT = A.tuff ?? A.stone;
        const sculkT = A.sculk ?? A.dark_prismarine;
        const catT = A.sculk_catalyst ?? A.prismarine;
        const h = 7 + Math.floor(r * r * 15);
        const leanX = t.h2 < 0.35 ? 1 : t.h2 > 0.65 ? -1 : 0;
        const leanZ = r < 0.35 ? 1 : r > 0.65 ? -1 : 0;
        for (let i = 0; i < h; i++) {
          const w = i < h * 0.28 ? 2 : i < h * 0.65 ? 1 : 0;
          const ox = i > h * 0.4 ? leanX : 0, oz = i > h * 0.65 ? leanZ : 0;
          for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) {
            if (Math.abs(a) + Math.abs(b) > w + (i < 2 ? 1 : 0)) continue;
            const hv = hash2(x + a * 5, z + b * 7 + i * 3, 94);
            if (i > 2 && Math.abs(a) + Math.abs(b) === w && hv > 0.72) continue;
            const vein = this.noise3.n2((x + a + i * 0.8) / 5.5, (z + b - i * 0.7) / 5.5);
            const tile = (vein > 0.28 || (i <= 1 && hv < 0.48))
              ? (hv < 0.18 ? catT : sculkT)
              : hv < 0.68 ? deepT : hv < 0.88 ? tuffT : A.obsidian;
            put(x + a + ox, y + i, z + b + oz, tile);
          }
        }
        break;
      }
      case 'azalea': {
        // Authentic Lush Caves flowering azalea tree (100% face-connected mossy trunk + flowering azalea canopy + delicate glow-berry strands!)
        const azaT = A.azalea_leaves ?? A.leaves;
        const gbT = A.glow_berries ?? A.vine;
        const h = 4 + Math.floor(r * 3);
        const leanX = t.h2 < 0.33 ? 1 : t.h2 > 0.66 ? -1 : 0;
        linkLog(x, y, z, x, y + h - 2, z, A.tree);
        const cx = x + leanX;
        linkLog(x, y + h - 2, z, cx, y + h - 1, z, A.tree);
        blob(cx, y + h, z, 2.9, 1.7, azaT, 0.80);
        blob(cx, y + h + 1, z, 2.0, 1.1, r < 0.65 ? azaT : A.moss, 0.76);
        if (putCross) {
          for (let k = 0; k < 3; k++) {
            const ang = k * 2.1 + t.h2 * 6;
            const vx = cx + Math.round(Math.cos(ang) * 2), vz = z + Math.round(Math.sin(ang) * 2);
            const vlen = 2 + Math.floor(hash2(vx, vz, 95) * 3);
            putCross(vx, y + h - vlen, vz, gbT, hash2(vx, vz, 95), 0.38, vlen, true);
          }
        }
        break;
      }
      case 'amethyst_spire': {
        // Crisp dark basalt -> white calcite -> faceted amethyst crystal spire bristling with crystalline shards!
        const ameT = A.amethyst ?? A.coral_purple;
        const clusT = A.amethyst_cluster;
        const calT = A.calcite ?? A.tc_white;
        const deepT = A.deepslate ?? A.basalt;
        for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
          const d2 = dx * dx + dz * dz;
          if (d2 <= 4) put(x + dx, y, z + dz, d2 >= 3 ? deepT : calT);
        }
        const h = 5 + Math.floor(r * 6);
        for (let i = 1; i <= h; i++) put(x, y + i, z, ameT);
        if (putCross && clusT != null) putCross(x, y + h + 1, z, clusT, r, 0.50, 1.4);
        for (const [ox, oz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const sh = 1 + Math.floor(hash2(x + ox, z + oz, 98) * (h - 2));
          for (let i = 1; i <= sh; i++) put(x + ox, y + i, z + oz, ameT);
          if (putCross && clusT != null) putCross(x + ox, y + sh + 1, z + oz, clusT, hash2(x + ox, z + oz, 97), 0.42, 1.1);
        }
        break;
      }
      case 'glow_cluster': {
        // Clean sculptural Deep Dark sculk catalyst & cyan tendril terrace formation (Image 1!)
        const sculkT = A.sculk ?? A.dark_prismarine;
        const catT = A.sculk_catalyst ?? A.prismarine;
        const deepT = A.deepslate ?? A.basalt;
        put(x, y, z, sculkT);
        put(x + 1, y, z, sculkT);
        put(x - 1, y, z, r < 0.5 ? sculkT : deepT);
        put(x, y, z + 1, sculkT);
        put(x, y, z - 1, r < 0.6 ? sculkT : deepT);
        put(x, y + 1, z, catT);
        if (t.h2 > 0.45) put(x + 1, y + 1, z, sculkT);
        if (r > 0.62) put(x, y + 1, z + 1, catT);
        break;
      }
    }
  }
  // simplified far-LOD silhouette for a tree
  treeProxy(t) {
    const A = this.A, r = t.r;
    switch (t.type) {
      case 'oak': return { y0: 3, y1: 7 + r * 2, rad: 2.5, tile: A.leaves_o, trunk: A.tree };
      case 'bigoak': return { y0: 5, y1: 12 + r * 4, rad: 4.5, tile: A.leaves_o, trunk: A.tree };
      case 'birch': return { y0: 4, y1: 9 + r * 4, rad: 2, tile: A.aspen_leaves_o, trunk: A.aspen };
      case 'spruce': return { y0: 2, y1: 10 + r * 10, rad: 2.2, tile: A.pine_needles_o, trunk: A.pine, cone: true };
      case 'tallspruce': return { y0: 4, y1: 16 + r * 10, rad: 3.0, tile: A.pine_needles_o, trunk: A.pine, cone: true };
      case 'giant': return { y0: 14, y1: 24 + r * 10, rad: 5.5, tile: A.jungleleaves_o, trunk: A.jungletree };
      case 'jungle': return { y0: 7, y1: 11 + r * 8, rad: 3, tile: A.jungleleaves_o, trunk: A.jungletree };
      case 'bush': return { y0: 0, y1: 2.5, rad: 2, tile: this.st === 'jungle' ? A.jungleleaves_o : A.leaves_o };
      case 'acacia': return { y0: 5, y1: 7, rad: 3.2, tile: A.acacia_leaves_o, trunk: A.acacia };
      case 'cactus': return { y0: 0, y1: 3 + r * 4, rad: 0.6, tile: A.cactus };
      case 'darkoak': return { y0: 5, y1: 10 + r * 4, rad: 4.8, tile: A.darkoak_leaves_o, trunk: A.darkoak };
      case 'sequoia': return { y0: 16 + r * 7, y1: 30 + r * 12, rad: 5.2, tile: A.pine_needles_o, trunk: A.tc_red, cone: true };
      case 'redmush': return { y0: 10 + r * 7, y1: 14 + r * 7, rad: 4.8 + r * 1.8, tile: A.mush_red, trunk: A.mush_stem };
      case 'brownmush': return { y0: 10 + r * 7, y1: 13 + r * 7, rad: 5.0 + r * 1.8, tile: A.mush_brown, trunk: A.mush_stem };
      case 'cherry': return { y0: 4, y1: 8 + r * 2, rad: 3.6, tile: A.cherry_leaves_o, trunk: A.cherry_log };
      case 'bigcherry': return { y0: 5, y1: 10 + r * 2, rad: 4.4, tile: A.cherry_leaves_o, trunk: A.cherry_log };
      case 'cbush': return { y0: 0, y1: 2.5, rad: 2, tile: A.cherry_leaves_o };
      case 'coral': {
        const cs = [A.coral_blue, A.coral_pink, A.coral_purple, A.coral_yellow, A.coral_red ?? A.coral_pink];
        return { y0: 0, y1: 4 + r * 5, rad: 2.4, tile: cs[Math.floor(r * 5)] };
      }
      case 'rock_stack_ocean': return { y0: 0, y1: 10 + r * 14, rad: 2.0, tile: A.stone, cone: true };
      case 'magma_vent': return { y0: 0, y1: 2, rad: 1.4, tile: A.magma ?? A.obsidian };
      case 'kelp_grove': return { y0: 0, y1: 14, rad: 1.6, tile: A.moss };
      case 'wildlife_turtle': return null;
      case 'wildlife_dolphin': return null;
      case 'wildlife_fish': return null;
      case 'palm': return { y0: 5, y1: 7 + r * 4, rad: 2.5, tile: A.leaves_o, trunk: A.jungletree };
      case 'oasis_palm': return { y0: 9, y1: 12 + r * 6, rad: 3.6, tile: A.jungleleaves_o, trunk: A.jungletree };
      case 'spike': return { y0: 0, y1: 8 + r * r * 26, rad: 1, tile: A.packed_ice };
      case 'pillar': return { y0: 0, y1: 4 + r * r * 22, rad: r > 0.55 ? 1 : 0.5, tile: A.basalt };
      case 'obsidian_spire': return { y0: 0, y1: 8 + r * r * 20, rad: 1.6, tile: A.obsidian, cone: true };
      case 'soul_vent': return { y0: 0, y1: 4, rad: 1.8, tile: A.soul_soil ?? A.basalt };
      case 'spire': return { y0: 0, y1: 10 + r * r * 30, rad: 1.8, tile: A.netherrack, cone: true };
      case 'glow': return { y0: 0, y1: 2.5, rad: 1.4, tile: A.glowstone };
      case 'crimson': return { y0: 5 + r * 10 - 2, y1: 7 + r * 11 + 2, rad: 3.0 + r * 1.9, tile: A.wart, trunk: A.crimson_stem };
      case 'warped': return { y0: 5 + r * 10 - 2, y1: 7 + r * 11 + 2, rad: 3.0 + r * 1.9, tile: A.warped_wart, trunk: A.warped_stem };
      case 'stalagmite': return { y0: 0, y1: 8 + r * r * 19, rad: 1.5, tile: A.dripstone ?? A.tc_brown, cone: true };
      case 'dripstone_col': return { y0: 0, y1: 32 + r * 13, rad: 2.0, tile: A.dripstone ?? A.tc_brown };
      case 'sculk_spire': return { y0: 0, y1: 7 + r * r * 15, rad: 1.6, tile: A.deepslate ?? A.obsidian, cone: true };
      case 'azalea': return { y0: 3, y1: 7 + r * 3, rad: 2.8, tile: A.azalea_leaves ?? A.moss, trunk: A.tree };
      case 'amethyst_spire': return { y0: 0, y1: 6 + r * 6, rad: 1.5, tile: A.amethyst ?? A.coral_purple };
      case 'glow_cluster': return { y0: 0, y1: 2.2, rad: 1.3, tile: A.sculk_catalyst ?? A.warped_wart };
    }
    return null;
  }

  // ---- small decor: boulders, fallen logs, shrubs (own grid, can sit close to the verge)
  decorAtCell(cx, cz) {
    const key = cx * 100003 + cz;
    const cached = this.decorCache.get(key);
    if (cached !== undefined) return cached;
    const t = this._decorAtCell(cx, cz);
    if (this.decorCache.size > 32000) this.decorCache.clear();
    this.decorCache.set(key, t);
    return t;
  }
  _decorAtCell(cx, cz) {
    const G = DECOR_G, seed = this.B.seed + 500, k = this.st, A = this.A;
    const x = cx * G + 1 + Math.floor(hash2(cx, cz, seed + 1) * (G - 2));
    const z = cz * G + 1 + Math.floor(hash2(cx, cz, seed + 2) * (G - 2));
    const dens = { taiga: 0.26, jungle: 0.32, desert: 0.16, arctic: 0.20, nether: 0.22, shore: 0.24, plains: 0.18, darkforest: 0.28, cherry: 0.24, peaks: 0.22, ocean: 0.24, badlands: 0.18, meadow: 0.20, deepdark: 0.20 }[k] ?? 0.16;
    const q = this.track.near(x + 0.5, z + 0.5, false);
    const nearB = q.d < 70 ? 1.6 : 1;   // a bit busier right along the circuit
    if (hash2(cx, cz, seed) > dens * nearB) return null;
    if (q.d < this.runoff(x + 0.5, z + 0.5) + 1.5 + 3 * hash2(cx, cz, seed + 7)) return null;
    if (this._arches && this._arches.length && q.d < this.hw + 15 && this.archAt(x, z, q)) return null;
    const cr = this.track.cross;
    if (cr && Math.abs(x - cr.x) < 60 && Math.abs(z - cr.z) < 60) {
      if (this.track._nearWin(x + 0.5, z + 0.5, cr.iUp, this.track.qb).d < this.hw + 4.5) return null;
    }
    const c = this.column(x, z);
    if (c.fluid || c.smooth || c.top === A.ice) return null;
    const rr = hash2(cx, cz, seed + 3), r = hash2(cx, cz, seed + 4);
    let type;
    if (k === 'taiga') type = rr < 0.36 ? 'rock' : rr < 0.56 ? 'log' : rr < 0.78 ? 'shrub' : rr < 0.90 ? 'berry' : 'mush_cluster';
    else if (k === 'jungle') type = rr < 0.26 ? 'rock' : rr < 0.48 ? 'log' : rr < 0.84 ? 'shrub' : 'mush_cluster';
    else if (k === 'desert') type = rr < 0.68 ? 'rock' : 'bones';
    else if (k === 'arctic') type = rr < 0.48 ? 'rock' : 'drift';
    else if (k === 'shore') type = (this.inland(x, z) < 28 && rr > 0.66) ? 'driftwood' : rr < 0.56 ? 'rock' : 'shrub';
    else if (k === 'darkforest') type = rr < 0.22 ? 'rock' : rr < 0.44 ? 'log' : rr < 0.72 ? 'shrub' : 'mush_cluster';
    else if (k === 'cherry') type = rr < 0.26 ? 'rock' : rr < 0.46 ? 'log' : rr < 0.78 ? 'shrub' : 'berry';
    else if (k === 'peaks') type = c.top === A.snow ? 'drift' : 'rock';
    else if (k === 'ocean') type = rr < 0.50 ? 'rock' : 'coral_cluster';
    else if (k === 'badlands') type = rr < 0.70 ? 'rock' : 'bones';
    else if (k === 'meadow') type = rr < 0.32 ? 'rock' : rr < 0.52 ? 'log' : rr < 0.80 ? 'shrub' : 'berry';
    else if (k === 'plains') type = rr < 0.28 ? 'rock' : rr < 0.50 ? 'log' : rr < 0.78 ? 'shrub' : 'berry';
    else if (k === 'deepdark') {
      const isLush = this.caveZone(q.s) === 'lush';
      if (isLush) {
        type = rr < 0.56 ? 'shrub' : rr < 0.80 ? 'berry' : 'rock';
      } else {
        type = rr < 0.64 ? 'sculk_tendril' : 'rock';
      }
    }
    else {
      const reg = this.netherRegion(x, z);
      type = reg === 'soul' ? (rr < 0.42 ? 'bones' : rr < 0.76 ? 'rock' : 'magma') : (rr < 0.46 ? 'rock' : rr < 0.78 ? 'magma' : 'lava_seep');
    }
    const len = 4 + Math.floor(r * 4), dir = hash2(cx, cz, seed + 5) < 0.5 ? 0 : 1, h0 = c.h;
    if (type === 'log' || type === 'driftwood') {
      // fallen logs & driftwood only lie on level ground
      for (let i = 1; i < len; i++) { const cc = this.column(x + (dir ? 0 : i), z + (dir ? i : 0)); if (cc.h !== h0 || cc.smooth || cc.fluid) { type = type === 'driftwood' ? 'rock' : 'shrub'; break; } }
    }
    const rad = type === 'rock' ? 1 + Math.floor(r * 2.6) : 1;
    const top = type === 'rock' ? rad + 1 : type === 'log' || type === 'driftwood' ? 1 : type === 'shrub' || type === 'berry' || type === 'mush_cluster' || type === 'ice_drift' || type === 'crystal_cluster' ? 2 : 1;
    return { type, x, z, y: h0, r, rad, top, dir, len };
  }
  decorAt(ix, iz) {
    const G = DECOR_G;
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      const t = this.decorAtCell(Math.floor(ix / G) + dx, Math.floor(iz / G) + dz);
      if (!t || t.type === 'shrub' || t.type === 'berry' || t.type === 'drift' || t.type === 'coral_cluster' || t.type === 'sculk_tendril') continue;
      if (t.type === 'log' || t.type === 'driftwood') {
        const ax = t.dir ? 0 : 1, az = t.dir;
        const along = ax ? ix - t.x : iz - t.z, side = ax ? iz - t.z : ix - t.x;
        if (side === 0 && along >= 0 && along < t.len) return t;
        continue;
      }
      const ddx = ix - t.x, ddz = iz - t.z;
      if (ddx * ddx + ddz * ddz <= t.rad * t.rad + 0.5) return t;
    }
    return null;
  }
  buildDecor(t, put, putCross = null) {
    const A = this.A, { x, y, z, r } = t, k = this.st;
    const rockTiles = k === 'desert' ? [A.desert_stone, A.desert_stone, A.desert_sandstone] : k === 'nether' ? [A.netherrack, A.basalt, A.blackstone ?? A.netherrack]
      : k === 'deepdark' ? [A.tuff ?? A.stone, A.deepslate ?? A.basalt, A.stone]
      : k === 'ocean' ? [A.stone, A.gravel, A.mossycobble] : k === 'badlands' ? [A.tc_orange, A.tc_red, A.tc_yellow] : k === 'shore' || k === 'peaks' ? [A.stone, A.cobble, A.gravel]
      : k === 'arctic' ? [A.stone, A.cobble, A.stone] : k === 'jungle' ? [A.mossycobble, A.mossycobble, A.stone] : [A.stone, A.mossycobble, A.cobble];
    switch (t.type) {
      case 'rock': {
        const R = t.rad;
        for (let dy = -1; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
          const e = (dx * dx + dz * dz) / (R * R + 0.3) + (dy * dy) / ((R * 0.8 + 0.4) ** 2);
          if (e > 1.05 || (e > 0.6 && hash2(x + dx * 7, z + dz * 5 + dy * 13, 21) > 0.6)) continue;
          const tile = rockTiles[Math.floor(hash2(x + dx, z + dz + dy * 9, 22) * 3)];
          put(x + dx, y + dy, z + dz, k === 'arctic' && dy >= R - 1 && e < 0.7 ? A.snow : tile);
        }
        break;
      }
      case 'log': {
        const ax = t.dir ? 0 : 1, az = t.dir, wood = k === 'jungle' ? A.jungletree : k === 'darkforest' ? A.darkoak : k === 'cherry' ? A.cherry_log : k === 'taiga' ? A.pine : r < 0.5 ? A.tree : A.aspen;
        for (let i = 0; i < t.len; i++) {
          put(x + ax * i, y, z + az * i, wood);
          const hv = hash2(x + i, z, 23);
          if (hv < 0.28) put(x + ax * i, y + 1, z + az * i, k === 'jungle' || k === 'darkforest' ? A.moss : A.leaves, k !== 'jungle' && k !== 'darkforest');
          else if (putCross && hv > 0.82) putCross(x + ax * i, y + 1, z + az * i, A.p_mushroom, hv, 0.38, 0.7);
        }
        break;
      }
      case 'driftwood': {
        // Sun-bleached natural coastal driftwood & pebble bank
        const ax = t.dir ? 0 : 1, az = t.dir, wood = r < 0.55 ? A.aspen : A.acacia;
        for (let i = 0; i < t.len; i++) {
          put(x + ax * i, y, z + az * i, wood);
          if (i === 1 && r < 0.5) put(x + ax * i + az, y, z + az * i + ax, A.gravel);
        }
        break;
      }
      case 'shrub': case 'berry': {
        const tile = k === 'deepdark' ? (A.azalea_leaves ?? A.moss) : k === 'jungle' ? A.jungleleaves : k === 'cherry' ? A.cherry_leaves : k === 'darkforest' ? A.darkoak_leaves : k === 'shore' ? (r < 0.52 ? A.azalea_leaves : A.leaves) : r < 0.5 ? A.leaves : A.aspen_leaves;
        for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) for (let dy = 0; dy <= 1; dy++) {
          if (dy === 1 && (dx || dz) && hash2(x + dx, z + dz, 24) < 0.6) continue;
          if (dy === 0 && dx && dz && hash2(x + dx, z + dz, 25) < 0.5) continue;
          put(x + dx, y + dy, z + dz, tile, true);
        }
        if (putCross && t.type === 'berry') {
          const fls = [A.p_rose, A.p_dandelion, A.p_tulip, A.p_viola];
          const ft = fls[Math.floor(r * 4)];
          putCross(x + 2, y, z, ft, r, 0.42, 0.85);
          putCross(x - 1, y, z + 2, fls[(Math.floor(r * 4) + 1) & 3], r * 0.7, 0.42, 0.85);
        }
        break;
      }
      case 'bones': {
        // Weathered natural fossilized ribs & spine protruding from desert, badlands, or soul sand
        const boneT = A.calcite ?? A.silver_sand;
        const ax = t.dir ? 1 : 0, az = t.dir ? 0 : 1;
        for (let i = 0; i < 4; i++) {
          put(x + ax * i, y, z + az * i, boneT);
          if ((i & 1) === 0) {
            put(x + ax * i + az, y + 1, z + az * i + ax, boneT);
            put(x + ax * i - az, y + 1, z + az * i - ax, boneT);
          }
        }
        break;
      }
      case 'drift': for (let dx = -1; dx <= 1; dx++) for (let dz = -2; dz <= 2; dz++) if (Math.abs(dx) + Math.abs(dz) < 3) put(x + dx, y, z + dz, A.snow); break;
      case 'ice_drift': {
        // Natural wind-sculpted glacial blue-ice & packed-ice crystal outcrop with snow skirt
        put(x, y, z, A.packed_ice);
        put(x, y + 1, z, A.blue_ice);
        if (r > 0.42) put(x, y + 2, z, A.blue_ice);
        put(x + 1, y, z, A.packed_ice);
        put(x - 1, y, z, A.snow);
        put(x, y, z + 1, r < 0.5 ? A.blue_ice : A.snow);
        put(x, y, z - 1, A.snow);
        break;
      }
      case 'mush_cluster': {
        // Wild glowing woodland mushroom & mossy stump cluster (pure natural forest floor)
        const capT = r < 0.5 ? A.mush_red : A.mush_brown;
        put(x, y, z, A.moss);
        put(x, y + 1, z, A.mush_stem);
        put(x, y + 2, z, capT);
        put(x + 1, y + 2, z, capT); put(x - 1, y + 2, z, capT);
        put(x, y + 2, z + 1, capT); put(x, y + 2, z - 1, capT);
        if (k === 'darkforest' && r > 0.58) put(x, y + 1, z, A.shroomlight);
        put(x + 1, y, z + 1, A.moss);
        if (putCross) {
          putCross(x + 1, y + 1, z + 1, A.p_mushroom, r, 0.42, 0.85);
          putCross(x - 1, y, z - 1, A.p_fern, r * 0.6, 0.44, 0.9);
        }
        break;
      }
      case 'magma':
        put(x, y, z, A.magma ?? A.lava);
        put(x + 1, y, z, A.basalt);
        put(x - 1, y, z, A.obsidian);
        put(x, y, z + 1, A.basalt_top);
        break;
      case 'coral_cluster': {
        // Living multi-color seabed coral mound studded with glowing sea pickles & coral fans
        const cs = [A.coral_pink, A.coral_yellow, A.coral_blue, A.coral_purple, A.coral_red ?? A.coral_pink];
        const c1 = cs[Math.floor(r * 5)], c2 = cs[(Math.floor(r * 5) + 2) % 5];
        put(x, y, z, c1); put(x + 1, y, z, c2); put(x, y, z + 1, c1);
        put(x, y + 1, z, c2);
        if (putCross && A.sea_pickle != null) putCross(x, y + 2, z, A.sea_pickle, r, 0.44, 0.9);
        if (putCross) putCross(x + 1, y + 1, z, r < 0.5 ? A.p_coral_a : A.p_coral_b, r * 0.8, 0.44, 0.9);
        break;
      }
      case 'sculk_tendril': {
        // Wild bioluminescent sculk & catalyst tendril creeping over jagged deepslate
        const sculkT = A.sculk ?? A.dark_prismarine;
        const catT = A.sculk_catalyst ?? A.prismarine;
        const deepT = A.deepslate ?? A.basalt;
        put(x, y, z, sculkT);
        put(x, y + 1, z, r < 0.52 ? catT : sculkT);
        put(x + 1, y, z, sculkT);
        put(x - 1, y, z, deepT);
        put(x, y, z + 1, r < 0.38 ? catT : sculkT);
        break;
      }
      case 'crystal_cluster': {
        // Wild calcite-rimmed natural amethyst crystal cluster bursting from cavern floor
        const ameT = A.amethyst ?? A.coral_purple;
        const calT = A.calcite ?? A.tc_white;
        const deepT = A.deepslate ?? A.basalt;
        put(x, y, z, calT);
        put(x + 1, y, z, deepT); put(x, y, z + 1, calT);
        put(x, y + 1, z, ameT);
        if (r > 0.45) put(x, y + 2, z, ameT);
        if (putCross && A.amethyst_cluster != null) {
          putCross(x, y + (r > 0.45 ? 3 : 2), z, A.amethyst_cluster, r, 0.48, 1.15);
          putCross(x, y + 1, z + 1, A.amethyst_cluster, r * 0.7, 0.42, 0.95);
        }
        break;
      }
      case 'lava_seep':
        put(x, y, z, A.lava);
        put(x + 1, y, z, A.deepslate ?? A.basalt);
        put(x - 1, y, z, A.obsidian);
        put(x, y, z + 1, A.magma ?? A.dripstone ?? A.tc_brown);
        break;
    }
  }

  // Jeddah Subterranean Mega-Cavern — Deep Dark & Lush Caves ONLY (Refs 1, 2, 3):
  // Dramatic tight dark squeezes bursting into 90m-wide, 62m-high subterranean mega-abysses & waterfall cathedrals,
  // with hanging bioluminescent cyan cave tendrils, colossal abyssal pillars, 35m lush waterfalls & golden glow-berry curtains!
  buildCaveVault(ox, oz, size, put, ceilPut = put, putCross = null, S = 1) {
    const A = this.A, n = this.noise3, n2 = this.noise2, hw = this.hw;
    const t = this.track;
    const sculkT = A.sculk ?? A.dark_prismarine;
    const catT = A.sculk_catalyst ?? A.prismarine;
    const deepT = A.deepslate ?? A.basalt;
    const tuffT = A.tuff ?? A.stone;
    const cPut = ceilPut || put;

    const step = S >= 2 ? 2 : 1;
    const pad = step > 1 ? 2 : 1;
    const putW = step > 1
      ? (x, y, z, t, leaf) => { put(x, y, z, t, leaf); put(x + 1, y, z, t, leaf); put(x, y, z + 1, t, leaf); put(x + 1, y, z + 1, t, leaf); }
      : put;
    for (let z = oz - pad; z <= oz + size; z += step) for (let x = ox - pad; x <= ox + size; x += step) {
      const q = t.near(x + 0.5, z + 0.5, false);
      if (q.d > 106) continue;
      const prof = this.caveProfile(q.s, q.lat);
      const maxSpan = prof.halfW;
      if (q.d > maxSpan + 8) continue;
      const sub = prof.sub;
      const isLush = sub === 'lush_river' || sub === 'lush_waterfall';
      const h = Math.round(q.h);
      const u = clamp(q.d / maxSpan, 0, 1);
      // Dramatic vault curve: tight 14-17m ceiling in cave squeezes, soaring 44-62m dome in mega-caverns!
      const minRoadH = prof.openness < 0.25 ? 14 : 16;
      const archH = Math.round(
        prof.ceilH - (prof.ceilH - minRoadH) * Math.pow(u, 1.85)
        + lerp(1.0, 3.2, prof.openness) * n.fbm(x / 40, z / 40, 2)
      );
      const ceilY = h + Math.max(minRoadH, archH);
      const rr = hash2(x, z, 83);
      const carpet = n2.fbm(x / 32, z / 32, 2) + 0.20 * n.fbm(x / 15, z / 15, 2);
      const wallStart = Math.max(hw + 5.5, maxSpan - 12.0);

      // 1. Watertight non-shadow-casting dark subterranean rock dome (2 blocks thick -> 100% watertight, 33% fewer roof voxels!)
      let roofTile;
      if (isLush) {
        const glowPocket = carpet > 0.50 && u < 0.58 && rr < 0.14;
        roofTile = glowPocket ? A.shroomlight
          : carpet > -0.14 ? (rr < 0.82 ? A.moss : A.mossycobble)
          : rr < 0.52 ? tuffT : deepT;
      } else {
        // Pitch-dark deepslate & creeping bioluminescent sculk ceiling (Refs 1 & 2!)
        roofTile = carpet > -0.10 ? (rr < 0.08 ? catT : sculkT)
          : rr < 0.70 ? deepT : A.basalt;
      }
      for (let dz = 0; dz < step; dz++) for (let dx = 0; dx < step; dx++) {
        cPut(x + dx, ceilY, z + dz, roofTile);
        cPut(x + dx, ceilY + 1, z + dz, deepT);
      }

      // 2. Iconic Deep Dark tendrils/pillars or Lush waterfalls/golden glow-berry curtains
      if (isLush) {
        this._vaultLush(x, z, h, ceilY, u, q, prof, wallStart, rr, carpet, putW, cPut, putCross, S);
      } else {
        this._vaultDeepDark(x, z, h, ceilY, u, q, prof, wallStart, rr, carpet, putW, cPut, putCross, S);
      }
    }
  }

  // Deep Dark (Refs 1 & 2): Pitch-dark creeping sculk vaults, ICONIC hanging bioluminescent cyan cave tendrils
  // descending into the misted abyss, colossal floor-to-ceiling abyssal sculk pillars, and dark stepped canyon cliffs!
  _vaultDeepDark(x, z, h, ceilY, u, q, prof, wallStart, rr, carpet, put, cPut, putCross, S) {
    const A = this.A, hw = this.hw, n2 = this.noise2;
    const sculkT = A.sculk ?? A.dark_prismarine;
    const catT = A.sculk_catalyst ?? A.prismarine;
    const deepT = A.deepslate ?? A.basalt;
    const tuffT = A.tuff ?? A.stone;
    const bulbT = A.blue_ice ?? catT;

    // 1. Subtle creeping sculk ceiling relief (1-2 blocks thick on dark vault; S=1 close detail)
    if (S === 1 && carpet > 0.24 && ceilY > h + 16) {
      cPut(x, ceilY - 1, z, rr < 0.10 ? catT : sculkT);
    }

    // 2. ICONIC HANGING BIOLUMINESCENT CYAN CAVE TENDRILS (Ref 2!) — slender dark sculk stalks hanging
    // at wildly varied lengths 8..32m, tipped with luminous glowing cyan sculk_catalyst / blue_ice nodes!
    if (S <= 2 && prof.openness > 0.18 && q.d <= wallStart + 2) {
      const TG = 8; // deterministic jittered cell spacing -> crisp vertical tendrils, zero noisy clutter!
      const tcx = Math.floor(x / TG), tcz = Math.floor(z / TG);
      if (hash2(tcx, tcz, 211) < (q.d > hw + 5 ? 0.56 : 0.30)) {
        const rawTx = tcx * TG + 1 + Math.floor(hash2(tcx, tcz, 212) * (TG - 2));
        const rawTz = tcz * TG + 1 + Math.floor(hash2(tcx, tcz, 213) * (TG - 2));
        const tx = S >= 2 ? (rawTx & ~1) : rawTx;
        const tz = S >= 2 ? (rawTz & ~1) : rawTz;
        const dx = x - tx, dz = z - tz;
        const isBigBulb = hash2(tcx, tcz, 214) > 0.62 && q.d > hw + 7;
        const overRoad = q.d < hw + 3.8;
        const minTipY = overRoad ? (h + 15) : (h - Math.round(prof.abyssDepth * 0.45));
        const avail = ceilY - 2 - minTipY;
        if (avail >= 5) {
          const lenFrac = 0.25 + 0.68 * hash2(tcx, tcz, 215);
          const len = Math.min(34, Math.max(5, Math.round(avail * lenFrac)));
          const tipY = ceilY - len;
          if (dx === 0 && dz === 0) {
            // Slender dark hanging stalk from vault ceiling down to glowing cyan tip
            for (let y = tipY + 1; y < ceilY; y++) {
              cPut(x, y, z, (y === ceilY - 1 || (y & 3) === 0) ? sculkT : deepT);
            }
            cPut(x, tipY, z, bulbT);
            cPut(x, tipY - 1, z, catT);
            if (S >= 2 && isBigBulb) {
              cPut(x + 1, tipY, z, bulbT); cPut(x, tipY, z + 1, bulbT); cPut(x + 1, tipY, z + 1, catT);
              cPut(x + 1, tipY - 1, z, catT); cPut(x, tipY - 1, z + 1, catT); cPut(x + 1, tipY - 1, z + 1, catT);
            }
          } else if (S === 1 && isBigBulb && dx >= 0 && dx <= 1 && dz >= 0 && dz <= 1) {
            // Luminous 2x2 glowing cyan crystal/catalyst node suspended in the mega-abyss (Ref 2!)
            cPut(x, tipY, z, (dx === 1 && dz === 1) ? catT : bulbT);
            cPut(x, tipY - 1, z, catT);
          }
        }
      }
    }

    // 3. COLOSSAL FLOOR-TO-CEILING ABYSSAL SCULK PILLARS rising out of the Deep Dark Mega-Abyss!
    if (prof.openSide > 0.40 && q.d >= hw + 13 && q.d <= wallStart - 4) {
      const PG = 34;
      const pcx = Math.floor(x / PG), pcz = Math.floor(z / PG);
      if (hash2(pcx, pcz, 221) < 0.64) {
        const px = pcx * PG + 6 + Math.floor(hash2(pcx, pcz, 222) * (PG - 12));
        const pz = pcz * PG + 6 + Math.floor(hash2(pcx, pcz, 223) * (PG - 12));
        const pr = Math.hypot(x - px, z - pz);
        if (pr <= 4.4) {
          const baseFloor = Math.max(24, h - Math.round(prof.abyssDepth) - 4);
          const colH = Math.max(18, ceilY - baseFloor);
          for (let y = baseFloor; y <= ceilY; y++) {
            const f = Math.abs(((y - baseFloor) / colH) - 0.5) * 2; // flared capital & abyssal base!
            const rad = 1.9 + 2.1 * f * f;
            if (pr > rad) continue;
            const vein = n2.n2((x + y * 0.4) / 7, (z - y * 0.4) / 7);
            const wt = vein > 0.04 ? (vein > 0.52 ? catT : sculkT) : (y % 4 === 0 ? tuffT : deepT);
            put(x, y, z, wt);
          }
        }
      }
    }

    // 4. Sweeping dark stepped canyon walls enclosing the cavern dome
    if (q.d >= wallStart && q.d <= wallStart + 14) {
      const wallStep = smoothstep(wallStart, wallStart + 8.0, q.d);
      if (wallStep > 0.14) {
        const wallH = Math.round(lerp(h + 2, ceilY, wallStep));
        for (let y = h - 18; y < wallH; y++) {
          const band = n2.fbm(x / 26, (z + y * 0.42) / 26, 2);
          let wt;
          if (carpet > -0.18 && y >= wallH - 4) wt = (rr < 0.12 && y === wallH - 1) ? catT : sculkT;
          else if (band > -0.02) wt = (band > 0.48 && rr < 0.20) ? catT : sculkT;
          else wt = (y % 4 === 0) ? tuffT : deepT;
          put(x, y, z, wt);
        }
      }
    }
  }

  // Lush Caves Cathedral (Ref 3): Shadowy multi-tiered mossy stone & clay terraces, MASSIVE 35m cascading
  // turquoise waterfalls plunging into deep dark-emerald cave lakes, and dense staggered WARM GOLDEN glow-berry curtains!
  _vaultLush(x, z, h, ceilY, u, q, prof, wallStart, rr, carpet, put, cPut, putCross, S) {
    const A = this.A, hw = this.hw, n = this.noise3, n2 = this.noise2;
    const gbT = A.glow_berries ?? A.vine;
    const azaT = A.azalea_leaves ?? A.moss;
    const tuffT = A.tuff ?? A.stone;
    const deepT = A.deepslate ?? A.basalt;
    const isFalls = prof.sub === 'lush_waterfall';
    const overRoad = q.d < hw + 2.8;
    const safeMinY = overRoad ? (prof.openness < 0.25 ? h + 12.8 : h + 15) : (h - 2);

    // 1. Lush mossy overhangs & flowering azalea clusters clinging to the dark vaulted ceiling (S=1 close detail)
    if (S === 1 && carpet > 0.08 && ceilY > safeMinY + 3) {
      cPut(x, ceilY - 1, z, rr < 0.34 ? azaT : A.moss, rr < 0.34);
      if (carpet > 0.32 && ceilY > safeMinY + 4) {
        cPut(x, ceilY - 2, z, rr < 0.48 ? azaT : A.moss, rr < 0.48);
      }
    }

    // 2. DENSE STAGGERED CURTAINS OF WARM GOLDEN-AMBER GLOW-BERRY VINES (Ref 3!)
    // Emitted in 1-2 tall tiled cross-quads (pixel-identical 16x16 tiling!) on clean 2m (S=1) / 4m (S=2) grid -> >94% fewer tris & overdraw!
    if (putCross && S <= 2) {
      const gridOk = S === 1 ? (((x & 1) === 0) && ((z & 1) === 0)) : (((x & 3) === 0) && ((z & 3) === 0));
      if (gridOk) {
        const curtain = n.fbm(x / 15 + 1.2, z / 15 - 4.8, 2);
        const clus = smoothstep(-0.28, 0.36, curtain);
        const baseProb = S === 2
          ? (overRoad ? 0.10 : (isFalls ? 0.24 : 0.18))
          : (overRoad ? (isFalls ? 0.34 : 0.26) : (isFalls ? 0.62 : 0.50));
        const vineProb = baseProb * (0.45 + 1.15 * clus);
        if (rr < vineProb && ceilY > safeMinY + 2) {
          const avail = Math.max(2, ceilY - safeMinY);
          const maxLen = Math.min(overRoad ? 13 : (isFalls ? 26 : 21), avail);
          const vlen = 3 + Math.floor(Math.pow(hash2(x, z, 85), 0.95) * maxLen);
          const vTile = hash2(x, z, 87) < 0.88 ? gbT : A.vine;
          const vRot = hash2(x, z, 85);
          // Emit in tall tiled 3-9m segments (fract(vTUV.y) tiles 16x16 texture seamlessly -> zero stretch, 90% less overdraw!)
          let rem = vlen, topY = ceilY;
          while (rem > 0) {
            const segH = rem > 9 ? Math.min(9, Math.ceil(rem * 0.5)) : rem;
            putCross(x, topY - segH, z, vTile, vRot, 0.46, segH, true);
            topY -= segH;
            rem -= segH;
          }
        }
      }
    }

    // 3. Towering shadowy mossy stone & clay cathedral walls with MASSIVE 35m cascading waterfalls!
    if (q.d >= wallStart && q.d <= wallStart + 13) {
      const wfN = n2.fbm(x / 22 + 9.4, z / 22 - 4.1, 2);
      if (wfN > (isFalls ? 0.34 : 0.46) && q.d <= wallStart + 3.2) {
        for (let y = Math.min(this.water - 2, h - 8); y <= ceilY - 1; y++) put(x, y, z, A.water);
        if (q.d >= wallStart + 1.5) {
          put(x, this.water - 1, z, A.clay);
          put(x, this.water, z, A.moss);
        }
      } else {
        const wallStep = smoothstep(wallStart, wallStart + 8.0, q.d);
        if (wallStep > 0.14) {
          const wallH = Math.round(lerp(h + 2, ceilY, wallStep));
          for (let y = h - 8; y < wallH; y++) {
            const isTopStep = y >= wallH - 2;
            let wt;
            if (y <= this.water + 1) wt = carpet > 0.05 ? A.moss : A.clay;
            else if (isTopStep) wt = rr < 0.68 ? A.moss : azaT;
            else wt = (y % 5 === 0 && carpet > -0.1) ? A.moss : (y % 4 === 0 ? A.dirt : y % 3 === 0 ? tuffT : deepT);
            put(x, y, z, wt, wt === azaT);
          }
        }
      }
    }
  }

  // Raw Volcanic Nether Vaulted Cavern Roof (50-64m high, airtight non-shadow-casting ceilGeo):
  // hanging natural glowstone clusters, crimson weeping vines, pouring vertical lava curtains,
  // raw lava-carved basalt/netherrack/obsidian natural cavern arches & colossal overhanging giant fungal canopies!
  buildNetherRoof(ox, oz, size, put, cPut, putCross, S) {
    const A = this.A, n = this.noise3, n2 = this.noise2, hw = this.hw;
    const blkT = A.blackstone ?? A.basalt;
    const magT = A.magma ?? A.netherrack;
    const wvT = A.weeping_vines ?? A.wart;
    const step = S >= 2 ? 2 : 1;
    const maxSpan = 86;
    const slabH = S >= 2 ? 4 : 3;
    for (let z = oz - 1; z <= oz + size; z += step) for (let x = ox - 1; x <= ox + size; x += step) {
      const q = this.track.near(x + 0.5, z + 0.5, false);
      if (q.d > maxSpan) continue;
      const u = clamp(q.d / maxSpan, 0, 1);
      const h = Math.round(q.h);
      const roofWave = 4.5 * n.n2(x / 32, z / 32) + 2.2 * n2.n2(x / 11, z / 11);
      const ceilY = h + Math.round(58 + roofWave - 14 * u * u);
      const reg = this.netherRegion(x, z);
      const zone = this.netherZone(q.s);
      const rr = hash2(x, z, 83);
      const patch = n2.n2(x / 20, z / 20);
      // Airtight multi-layer vaulted Nether roof slab into ceilGeo (castShadow = false, zero sky slits on slopes!)
      const roofT = (reg === 'fortress' || reg === 'basalt')
        ? (rr < 0.55 ? blkT : rr < 0.85 ? A.netherrack : A.basalt)
        : (patch > 0.35 && reg === 'crimson' && rr < 0.35) ? A.wart
        : (patch > 0.38 && reg === 'warped' && rr < 0.25) ? A.warped_wart
        : (rr < 0.80 ? A.netherrack : blkT);
      for (let dz = 0; dz < step; dz++) for (let dx = 0; dx < step; dx++) {
        cPut(x + dx, ceilY, z + dz, roofT);
        for (let ty = 1; ty < slabH; ty++) cPut(x + dx, ceilY + ty, z + dz, ty === 1 ? roofT : blkT);
        if (rr < 0.26) cPut(x + dx, ceilY - 1, z + dz, roofT);
      }
      // 1. Spaced-out natural hanging Glowstone crystal clusters along side vaults
      if (rr < 0.0014 && u > 0.22 && u < 0.84) {
        const gDepth = 3 + Math.floor(hash2(x, z, 88) * 3);
        for (let k = 1; k <= gDepth; k++) {
          cPut(x, ceilY - k, z, A.glowstone);
          if (k <= 2) {
            cPut(x + 1, ceilY - k, z, A.glowstone);
            cPut(x - 1, ceilY - k, z, A.glowstone);
            cPut(x, ceilY - k, z + 1, A.glowstone);
            cPut(x, ceilY - k, z - 1, A.glowstone);
          }
        }
      }
      // 2. Delicate Crimson weeping vines draping down from the volcanic roof (1 tiled cross-quad per vine!)
      if (putCross && S === 1 && (reg === 'crimson' || reg === 'fortress') && rr > 0.962 && u < 0.86) {
        const vlen = 4 + Math.floor(hash2(x, z, 89) * 10);
        putCross(x, ceilY - vlen, z, wvT, hash2(x, z, 89), 0.44, vlen, true);
      }
      // 3. Dramatic tall glowing vertical Lavafalls cascading from high vaulted overhangs into the lava lakes (Image 6!)
      if (q.d >= hw + 13 && q.d <= 76) {
        const lPeriod = zone === 'crimson' || zone === 'warped' || zone === 'fortress' ? 38 : 54;
        const idxSlot = Math.floor(q.s / lPeriod);
        const jitter = hash2(idxSlot, 13, 91) * 14;
        const lSlot = (((q.s + jitter) % lPeriod) + lPeriod) % lPeriod;
        const sideSign = (idxSlot & 1) === 0 ? 1 : -1;
        const targetDist = 24 + Math.floor(hash2(idxSlot, 7, 91) * 34);
        if (lSlot < 2.6 && q.lat * sideSign > 0 && Math.abs(q.d - targetDist) < 1.65) {
          const botY = Math.max(this.lava - 1, h - 18);
          for (let y = botY; y <= ceilY - 1; y++) cPut(x, y, z, A.lava);
        }
      }
      // 4. Rare iconic volcanic & giant-fungal overhead natural spans (cut way back from repetitive arches — ~3 unique spans per lap!)
      if ((zone === 'crimson' || zone === 'warped') && q.d <= hw + 19) {
        const fPeriod = 260;
        const fIdx = Math.floor(q.s / fPeriod);
        const fJit = hash2(fIdx, 19, 93) * 34;
        const fSlot = (((q.s + fJit) % fPeriod) + fPeriod) % fPeriod;
        const spanW = 6.2 + 2.2 * n.n2(x / 7, z / 7);
        if (fSlot < spanW) {
          const isCr = zone === 'crimson';
          const stemT = isCr ? A.crimson_stem : A.warped_stem;
          const wartT = isCr ? A.wart : A.warped_wart;
          const deckY = h + 16;
          if (q.d >= hw + 6.8 && q.d <= hw + 12.2 && fSlot > 1.2 && fSlot < spanW - 1.2) {
            // Gnarled giant fungal trunks rising out of the lava seas outside road shoulders
            for (let y = this.lava - 2; y <= deckY + 2; y++) {
              put(x, y, z, y > deckY - 1 ? wartT : stemT);
            }
          } else if (q.d < hw + 16) {
            const archLift = Math.round(3.4 * (1 - clamp(q.d / (hw + 12), 0, 1) ** 2) + 1.4 * n2.n2(x / 6, z / 6));
            const by = Math.max(h + 16, deckY + archLift);
            const thick = 2 + Math.round(Math.max(0, 1 - Math.abs(fSlot - spanW * 0.5) / (spanW * 0.5)) * 2.5);
            for (let dy = 0; dy <= thick; dy++) {
              const isGlow = dy === 0 && rr < 0.085 && q.d > 2.0;
              cPut(x, by + dy, z, isGlow ? A.shroomlight : (dy === 1 && rr < 0.25 ? stemT : wartT));
            }
            if (putCross && S === 1 && rr < 0.18 && by - 3 >= h + 13) {
              const vlen = 2 + Math.floor(hash2(x, z, 181) * 4);
              putCross(x, by - vlen, z, wvT, hash2(x, z, 181), 0.44, vlen, true);
            }
          }
        }
      } else if (q.d <= hw + 22) {
        // Rare iconic lava-carved volcanic basalt & obsidian natural cavern arch
        const aPeriod = 280;
        const aIdx = Math.floor(q.s / aPeriod);
        const aJit = hash2(aIdx, 23, 94) * 38;
        const aSlot = (((q.s + aJit) % aPeriod) + aPeriod) % aPeriod;
        const spanW = 7.4 + 2.6 * n.n2(x / 8, z / 8);
        if (aSlot < spanW) {
          const deckY = h + 16;
          const edgeShape = Math.max(0, 1 - Math.pow((aSlot - spanW * 0.5) / (spanW * 0.52), 2));
          const pickVolc = (y) => {
            const hv = hash2(x * 3 + y, z * 5 - y, 95);
            const crack = n2.n2((x + y * 0.8) / 7, (z - y * 0.7) / 7);
            if (crack > 0.58 && hv < 0.48) return magT;
            if (zone === 'soul' && y > deckY + 2 && hv < 0.28) return A.soul_soil ?? blkT;
            return hv < 0.34 ? blkT : hv < 0.62 ? A.basalt : hv < 0.84 ? A.netherrack : A.obsidian;
          };
          if (q.d >= hw + 6.8 && q.d <= hw + 13.8) {
            // Jagged raw volcanic basalt/obsidian pillars plunging into the lava sea
            const topY = deckY + 4 + Math.round(edgeShape * 3 + 1.5 * n2.n2(x / 5, z / 5));
            for (let y = this.lava - 2; y <= topY; y++) {
              if (y > h + 2 && y < deckY - 1 && edgeShape < 0.22 && hash2(x + y, z, 96) < 0.4) continue;
              put(x, y, z, pickVolc(y));
            }
            // Occasional raw pouring lava vein streaming down the outer volcanic pillar flank
            if (q.d >= hw + 12.2 && aSlot > spanW * 0.42 && aSlot < spanW * 0.58 && hash2(aIdx, 31, 97) < 0.55) {
              for (let y = this.lava; y <= deckY + 1; y++) cPut(x, y, z, A.lava);
            }
          } else if (q.d < hw + 17) {
            const archLift = Math.round(3.6 * (1 - clamp(q.d / (hw + 12), 0, 1) ** 2) + 1.4 * n2.n2(x / 7, z / 7));
            const by = Math.max(h + 16, deckY + archLift);
            const thick = 2 + Math.round(edgeShape * 3.5);
            for (let y = by; y <= by + thick; y++) {
              cPut(x, y, z, pickVolc(y));
            }
            // Occasional hanging volcanic stalactite / weeping lava drip strictly >= h + 14!
            if (rr < 0.05 && by - 2 >= h + 14) {
              cPut(x, by - 1, z, A.basalt);
              if (rr < 0.018) cPut(x, by - 2, z, magT);
            }
          }
        }
      }
    }
  }

  // Curated signature track-spanning 100% natural biome rock arches, glacier bridges & living canopy tunnels
  // Pillars stay strictly outside hw + 6.4 (zero road/kerb obstruction) with >= 11m vertical road clearance!
  _setupBiomeArches() {
    const st = this.st, t = this.track, N = t.N, A = this.A;
    if (st === 'shore' || st === 'nether' || st === 'deepdark') return [];
    // Sparse, iconic, uniquely sculpted natural setpieces (0 on plains/desert/peaks/meadow/arctic/taiga; 1-2 asymmetric landmarks elsewhere)
    // [uCenter, halfLen, kind, clearH, shade, proxyTile, skew, liftScale]
    const specs = {
      darkforest: [
        [0.24, 21.0, 'darkoak_tunnel', 12, 0.86, A.darkoak_leaves_o, 0.14, 1.15],
        [0.68, 7.0,  'mushroom_arch',  14, 0.78, A.mush_red,        -0.18, 1.25],
      ],
      cherry: [
        [0.42, 18.0, 'sakura_tunnel',  12, 0.84, A.cherry_leaves_o,  0.16, 1.10],
      ],
      badlands: [
        [0.46, 13.5, 'canyon_arch',    15, 0.86, A.tc_red,          -0.22, 1.35],
      ],
      ocean: [
        [0.34, 11.5, 'coral_arch',     12, 0.72, A.coral_pink,       0.20, 1.15],
      ],
      jungle: [
        [0.28, 16.0, 'jungle_canopy',  12, 0.84, A.jungleleaves_o,   0.12, 1.05],
        [0.74, 14.0, 'jungle_canopy',  13, 0.84, A.jungleleaves_o,  -0.15, 1.20],
      ],
    }[st];
    if (!specs) return [];
    const cr = t.cross;
    const pillarIn = this.hw + 6.4;
    const pillarOut = this.hw + 12.2;
    const padR = pillarOut + 3.0;
    const out = [];
    for (let idx = 0; idx < specs.length; idx++) {
      const [uC, halfLen, kind, baseClear, shade, proxyTile, skew = 0, liftScale = 1] = specs[idx];
      const sMid = Math.round(uC * N) % N;
      // Keep well clear of start/finish gantry & grid boxes
      if (sMid < halfLen + 42 || sMid > N - halfLen - 62) continue;
      // Keep well clear of figure-8 bridge crossing (Suzuka)
      let bad = false;
      let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9, maxRoadH = -1e9;
      for (let ds = -Math.ceil(halfLen); ds <= Math.ceil(halfLen); ds += 2) {
        const si = ((sMid + ds) % N + N) % N;
        const px = t.X[si], pz = t.Z[si], ph = t.H[si];
        if (cr && Math.hypot(px - cr.x, pz - cr.z) < 88) { bad = true; break; }
        if (px - padR < minX) minX = px - padR;
        if (px + padR > maxX) maxX = px + padR;
        if (pz - padR < minZ) minZ = pz - padR;
        if (pz + padR > maxZ) maxZ = pz + padR;
        if (ph > maxRoadH) maxRoadH = ph;
      }
      if (bad) continue;
      // For underwater Miami, guarantee arch tops stay strictly below ocean surface (y = water - 2)
      let clearH = baseClear;
      if (this.under) {
        if (maxRoadH + 14.5 > this.water - 2) continue;
        clearH = Math.min(baseClear, Math.max(11, Math.floor(this.water - maxRoadH - 4.5)));
      }
      out.push({
        idx, sMid, halfLen, kind, clearH, shade, proxyTile, skew, liftScale,
        pillarIn, pillarOut, minX, maxX, minZ, maxZ,
        cx: t.X[sMid], cz: t.Z[sMid], cy: t.H[sMid],
        tx: t.TX[sMid], tz: t.TZ[sMid],
      });
    }
    return out;
  }

  // Fast AABB + arc-length lookup for overhead biome arches (<0.0005ms)
  archAt(x, z, q) {
    const arr = this._arches;
    if (!arr || !arr.length) return null;
    const N = this.track.N;
    for (let i = 0; i < arr.length; i++) {
      const a = arr[i];
      if (x < a.minX || x > a.maxX || z < a.minZ || z > a.maxZ) continue;
      let ds = q.s - a.sMid;
      if (ds > N * 0.5) ds -= N;
      else if (ds < -N * 0.5) ds += N;
      if (Math.abs(ds) <= a.halfLen) return { a, ds };
    }
    return null;
  }

  // Build 100% pure natural voxel overhead biome arches & living canopy tunnels for tiles overlapping this._arches
  buildBiomeArches(ox, oz, size, put, cPut, putCross, S) {
    const arr = this._arches;
    if (!arr || !arr.length) return;
    const A = this.A, t = this.track, N = t.N, n = this.noise3, n2 = this.noise2;
    const st = this.st;
    const TC_BANDS = [A.tc_red, A.tc_orange, A.tc_yellow, A.tc_white, A.tc_orange, A.tc_brown, A.tc_red, A.tc_lgray];
    const CORALS = [A.coral_pink, A.coral_blue, A.coral_yellow, A.coral_purple, A.coral_red ?? A.coral_pink];

    for (let ai = 0; ai < arr.length; ai++) {
      const a = arr[ai];
      if (ox + size < a.minX || ox - 1 > a.maxX || oz + size < a.minZ || oz - 1 > a.maxZ) continue;
      const xStart = Math.max(ox - 1, Math.floor(a.minX));
      const xEnd = Math.min(ox + size, Math.ceil(a.maxX));
      const zStart = Math.max(oz - 1, Math.floor(a.minZ));
      const zEnd = Math.min(oz + size, Math.ceil(a.maxZ));
      const pIn = a.pillarIn, pOut = a.pillarOut, hL = a.halfLen, cH = a.clearH, kind = a.kind;
      const capY = this.under ? (this.water - 2) : 254;

      for (let z = zStart; z <= zEnd; z++) for (let x = xStart; x <= xEnd; x++) {
        const q = t.near(x + 0.5, z + 0.5, false);
        if (q.d > pOut + 1.6) continue;
        let ds = q.s - a.sMid;
        if (ds > N * 0.5) ds -= N;
        else if (ds < -N * 0.5) ds += N;
        // Asymmetric natural diagonal skew + organic noise-modulated arch footprint (never rigid copy-paste blocks!)
        const skewedDs = ds - (a.skew || 0) * q.lat;
        const edgeWobble = 2.4 * n.n2(x / 6.5, z / 6.5) + 0.9 * n2.n2(x / 3.5, z / 3.5);
        const effHL = Math.max(2.5, hL + edgeWobble * 0.65);
        const absDs = Math.abs(skewedDs);
        if (absDs > effHL) continue;

        const h = Math.round(q.h);
        const uLat = clamp(q.d / pIn, 0, 1);
        const asymTilt = clamp(q.lat / pIn, -1, 1) * (a.skew || 0) * 6.5;
        const archLift = Math.round(((3.8 * (a.liftScale || 1)) + 1.2 * n.n2(x / 9, z / 9)) * (1 - uLat * uLat) + asymTilt);
        const rr = hash2(x, z, 113 + ai * 7);
        const spanPut = (S >= 2 && hL > 9) ? cPut : put;

        if (kind === 'oak_canopy' || kind === 'darkoak_tunnel' || kind === 'sakura_tunnel' || kind === 'jungle_canopy') {
          const isOak = kind === 'oak_canopy';
          const isSak = kind === 'sakura_tunnel';
          const isJun = kind === 'jungle_canopy';
          const trunkT = isOak ? A.tree : isSak ? A.cherry_log : isJun ? A.jungletree : A.darkoak;
          const leafT = isOak ? A.leaves : isSak ? A.cherry_leaves : isJun ? A.jungleleaves : A.darkoak_leaves;
          const deckY = h + cH;
          // Staggered asymmetrical ancient tree trunks on left vs right flanks (ZERO rigid symmetric ribs!)
          const sidePhase = q.lat >= 0 ? 0 : 4.7;
          const trunkNoise = n2.n2(x / 8.5 + sidePhase, z / 8.5 - sidePhase);
          const trunkSlot = (((ds + sidePhase + trunkNoise * 2.6) % 11.5) + 11.5) % 11.5;
          const isTrunk = trunkSlot < 2.1;
          if (q.d >= pIn && q.d <= pIn + 4.2) {
            if (isTrunk && q.d <= pIn + 2.8) {
              // Gnarled roots flaring near ground, leaning slightly toward canopy above h+6
              for (let y = h - 4; y <= deckY + 2; y++) {
                put(x, y, z, (y <= h + 1 && isJun && rr < 0.35) ? A.mossycobble : trunkT);
              }
            }
            // Billowing living foliage shoulders strictly above h + 7.5
            const fBot = h + 8 + Math.round(n.n2(x / 5.5, z / 5.5) * 1.8);
            const fTop = deckY + 4 + Math.round(n2.n2(x / 7, z / 7) * 2.0);
            for (let y = fBot; y <= fTop; y++) {
              if (hash2(x + y, z * 3, 131) < 0.78) cPut(x, y, z, leafT, true);
            }
          } else if (q.d < pIn) {
            const wave = Math.round(1.6 * n.n2(x / 7, z / 7) + 0.8 * n2.n2(x / 3.8, z / 3.8));
            const by = Math.max(h + 11, deckY + archLift + wave);
            // Interlocking gnarly overhead tree boughs arching organically across the canopy
            if (isTrunk && q.d > this.hw * 0.35 && rr < 0.72) spanPut(x, by + 1, z, trunkT);
            const thick = 2 + (isTrunk ? 1 : 0) + (n.n2(x / 5, z / 5) > 0.25 ? 1 : 0);
            for (let dy = 0; dy < thick; dy++) {
              // Dappled natural sunlit canopy gaps!
              const hole = !isTrunk && n2.n2(x / 5.2, z / 5.2) > (isOak ? 0.42 : 0.52);
              if (hole && dy === 0) continue;
              const tile = (isOak && rr < 0.14) ? A.aspen_leaves : leafT;
              (dy === 0 ? spanPut : cPut)(x, by + dy, z, tile, true);
            }
            // Pure natural hanging vines / glow-berries / weeping sakura petals (ZERO chains/lanterns, strictly >= h + 10.5m!)
            if (putCross && S <= 2 && by - 2 >= h + 10.5) {
              const drapeProb = isJun ? 0.17 : isSak ? 0.13 : isOak ? 0.06 : 0.10;
              if (rr < drapeProb) {
                const vTile = isSak ? A.cherry_leaves : (isJun && rr < 0.045 && A.glow_berries != null) ? A.glow_berries : A.vine;
                const vLen = Math.min(3, Math.max(1, by - (h + 10)));
                for (let k = 1; k <= vLen; k++) {
                  if (isSak) cPut(x, by - k, z, A.cherry_leaves, true);
                  else putCross(x, by - k, z, vTile, hash2(x, z + k, 137), 0.40, 1.0);
                }
              }
            }
          }
        } else if (kind === 'mushroom_arch') {
          // Giant asymmetrical overhanging woodland mushrooms (natural stems & speckled caps only!)
          const capT = (ai & 1) === 0 ? A.mush_red : A.mush_brown;
          const deckY = h + cH;
          const stemShift = q.lat >= 0 ? 0.8 : -0.8;
          if (q.d >= pIn && q.d <= pIn + 3.4 && Math.abs(ds - stemShift) <= 2.4) {
            for (let y = h - 4; y <= deckY + 1; y++) put(x, y, z, A.mush_stem);
          } else if (q.d <= pIn + 4.8) {
            const by = Math.max(h + 11, deckY + archLift + Math.round(0.8 * n.n2(x / 5, z / 5)));
            const dome = Math.round(2.8 * Math.max(0, 1 - (absDs / effHL) ** 2));
            for (let y = by; y <= by + dome + 1; y++) {
              const isGill = y === by && absDs < effHL - 1.3 && q.d < pIn;
              const tile = isGill ? (rr < 0.12 ? A.shroomlight : A.mush_stem) : capT;
              spanPut(x, y, z, tile);
            }
          }
        } else if (kind === 'fallen_spruce_arch') {
          // Colossal moss-draped fallen ancient giant tree trunk resting across jagged granite/moss banks!
          const barkT = st === 'meadow' ? A.tree : A.pine;
          const leafT = st === 'meadow' ? A.azalea_leaves : A.pine_needles;
          const deckY = h + cH;
          // Diagonal organic log axis across the track
          const logCenterDs = clamp(q.lat * 0.12, -2.5, 2.5) + 0.7 * n.n2(x / 6, z / 6);
          const distLog = Math.abs(ds - logCenterDs);
          if (q.d >= pIn && q.d <= pOut + 1.2) {
            // Natural moss & granite root-mound earth banks supporting both ends of the fallen trunk
            const bankH = deckY + 3 + Math.round(2.2 * n.n2(x / 5.5, z / 5.5));
            for (let y = h - 5; y <= bankH; y++) {
              const hv = hash2(x * 3 + y, z * 5 - y, 145);
              let bt;
              if (y >= deckY - 1 && distLog <= 2.6) bt = (y === bankH && hv < 0.55) ? A.moss : barkT;
              else if (y === bankH) bt = hv < 0.55 ? A.moss : A.grass;
              else bt = hv < 0.34 ? A.mossycobble : hv < 0.62 ? A.stone : hv < 0.84 ? A.dirt : A.cobble;
              put(x, y, z, bt);
            }
            // Upturned gnarled roots on one bank
            if (q.lat > 0 && q.d >= pIn + 1.5 && distLog < 3.4 && rr < 0.42) {
              for (let k = 1; k <= 3; k++) put(x, bankH + k, z, k === 3 ? A.moss : barkT);
            }
          } else if (q.d < pIn && distLog <= 2.6) {
            // Cylindrical mossy ancient log spanning cleanly overhead (strictly >= h + cH >= 12m!)
            const sag = Math.round(1.6 * (1 - uLat * uLat));
            const cy = deckY + sag + 1;
            const logR = 2.35 + 0.35 * n2.n2(x / 5, z / 5);
            for (let dy = -2; dy <= 3; dy++) {
              const rad2 = (distLog * distLog) + (dy * dy);
              if (rad2 > logR * logR) continue;
              const y = cy + dy;
              if (y < h + 11) continue;
              const isTop = dy >= 1 && (distLog * distLog + (dy + 1) * (dy + 1) > logR * logR);
              const bt = isTop ? (rr < 0.62 ? A.moss : rr < 0.85 ? A.coniferous_litter : barkT) : barkT;
              (dy < 0 ? spanPut : cPut)(x, y, z, bt);
            }
            // Living moss, saplings & hanging woodland vines sprouting along the fallen log!
            if (rr < 0.22) cPut(x, cy + 3, z, leafT, true);
            if (putCross && S <= 2 && rr < 0.14 && cy - 3 >= h + 10.5) {
              putCross(x, cy - 3, z, A.vine, rr, 0.40, 1.3);
            }
          }
        } else if (
          kind === 'glacier_arch' || kind === 'rock_overhang' || kind === 'canyon_arch'
          || kind === 'rock_arch' || kind === 'sandstone_arch' || kind === 'karst_arch' || kind === 'sea_rock_arch'
        ) {
          const isIce = kind === 'glacier_arch';
          const isCan = kind === 'canyon_arch';
          const isSand = kind === 'sandstone_arch';
          const isKarst = kind === 'karst_arch';
          const isSea = kind === 'sea_rock_arch';
          const isRock = kind === 'rock_arch';
          const deckY = Math.min(capY - 3, h + cH);
          const edgeShape = Math.max(0, 1 - Math.pow(absDs / effHL, 2.0));
          const nOff = Math.round(2.0 * n.n2(x / 7.5, z / 7.5) + 1.0 * n2.n2(x / 4, z / 4));
          const pickTile = (y) => {
            if (isCan) return TC_BANDS[((Math.floor(y / 2) % 8) + 8) % 8];
            if (isSand) {
              const strata = Math.sin(y * 0.42 + n.n2(x / 10, z / 10) * 1.8);
              const hv = hash2(x * 3 + y, z * 5 - y, 142);
              return strata > 0.35 ? A.desert_sandstone : strata < -0.45 ? A.desert_stone : hv < 0.72 ? A.sandstone : A.desert_sandstone;
            }
            if (isIce) {
              if (st === 'peaks' && y < h + 6) return hash2(x, y + z, 141) < 0.45 ? A.deepslate : A.stone;
              const vein = n2.n2((x + y) / 7, (z - y) / 7);
              return vein > 0.12 ? A.blue_ice : A.packed_ice;
            }
            if (isSea) {
              const hv = hash2(x * 3 + y, z * 5 - y, 144);
              if (hv < 0.14) return CORALS[Math.floor(hash2(x, z + y, 145) * CORALS.length)];
              return hv < 0.45 ? A.stone : hv < 0.72 ? A.deepslate : hv < 0.88 ? A.mossycobble : A.sandstone;
            }
            const hv = hash2(x * 3 + y, z * 5 - y, 143);
            if (isKarst) return hv < 0.42 ? A.mossycobble : hv < 0.62 ? A.moss : hv < 0.82 ? A.stone : A.cobble;
            return hv < 0.34 ? A.mossycobble : hv < 0.60 ? A.cobble : A.stone;
          };
          const capTile = (hv) => {
            if (isIce) return A.snow;
            if (isCan) return A.red_sand;
            if (isSand) return A.desert_sand;
            if (isSea) return hv < 0.35 ? A.sand : A.moss;
            if (isKarst) return hv < 0.55 ? A.moss : A.grass;
            if (isRock) return st === 'cherry' ? (hv < 0.45 ? A.moss : A.grass) : (hv < 0.42 ? A.moss : A.grass);
            return hv < 0.4 ? A.coniferous_litter : A.grass;
          };
          if (q.d >= pIn && q.d <= pOut + 1.2) {
            const topY = Math.min(capY, deckY + 4 + Math.round(edgeShape * 3.5) + nOff);
            for (let y = h - 5; y <= topY; y++) {
              // Eroded natural cliff texture along outer arch abutments
              if (y > h + 2 && y < deckY - 1 && edgeShape < 0.18 && hash2(x + y, z, 146) < 0.35) continue;
              put(x, y, z, y === topY ? capTile(rr) : pickTile(y));
            }
            if (isSea && putCross && S <= 2 && A.bubbles != null && absDs < 1.1 && Math.abs(q.d - (pIn + 0.7)) < 0.75) {
              for (let y = h + 1; y < capY - 2; y += 3) putCross(x, y, z, A.bubbles, rr, 0.44, 1.8);
            }
          } else if (q.d < pIn) {
            const by = Math.min(capY - 2, Math.max(h + 11, deckY + archLift + Math.max(0, Math.round(n.n2(x / 8.5, z / 8.5)))));
            const thick = 2 + Math.round(edgeShape * 4.0 + Math.max(0, n2.n2(x / 6, z / 6)));
            const topY = Math.min(capY, by + thick);
            for (let y = by; y <= topY; y++) {
              const tBlock = (y === topY) ? capTile(rr) : pickTile(y);
              (y === by ? spanPut : cPut)(x, y, z, tBlock);
            }
            // Natural biome crown foliage / icicles / hanging vines (ZERO lanterns!)
            if (isIce && rr < 0.10 && by - 1 >= h + 11) spanPut(x, by - 1, z, A.blue_ice);
            else if (isKarst) {
              if (rr < 0.35) cPut(x, topY + 1, z, A.jungleleaves, true);
              if (putCross && S <= 2 && rr < 0.24 && by - 2 >= h + 10.5) {
                const vLen = Math.min(3, Math.max(1, by - (h + 10)));
                for (let k = 1; k <= vLen; k++) putCross(x, by - k, z, A.vine, hash2(x, z + k, 148), 0.42, 1.0);
              }
            } else if (isRock) {
              if (st === 'cherry' && rr < 0.44) cPut(x, topY + 1, z, A.cherry_leaves, true);
              else if (st !== 'cherry' && rr < 0.28) cPut(x, topY + 1, z, rr < 0.14 ? A.azalea_leaves : A.leaves, true);
              if (putCross && S <= 2 && rr < 0.12 && by - 2 >= h + 10.5) putCross(x, by - 1, z, A.vine, rr, 0.40, 1.2);
            } else if (kind === 'rock_overhang' && rr < 0.28) {
              cPut(x, topY + 1, z, A.pine_needles, true);
            } else if (isSea && putCross && S <= 2 && topY + 1 <= capY && rr < 0.16) {
              putCross(x, topY + 1, z, rr < 0.08 && A.sea_pickle != null ? A.sea_pickle : A.p_kelp, rr, 0.44, 0.95);
            }
          }
        } else if (kind === 'coral_arch') {
          // Colossal natural living multi-color coral reef arch studded with sea pickles, coral fans & bubbles (ZERO prismarine bricks/sea_lanterns!)
          const deckY = Math.min(capY - 3, h + cH);
          const edgeShape = Math.max(0, 1 - Math.pow(absDs / effHL, 2.0));
          const coralAt = (y) => {
            const ci = Math.floor(hash2(Math.floor(x / 3), Math.floor((z + y) / 3), 161) * CORALS.length);
            return hash2(x + y, z, 162) < 0.16 ? A.moss : CORALS[ci];
          };
          if (q.d >= pIn && q.d <= pOut + 1.0) {
            const topY = Math.min(capY, deckY + 3 + Math.round(edgeShape * 2));
            for (let y = h - 5; y <= topY; y++) {
              put(x, y, z, coralAt(y));
            }
            if (putCross && S <= 2 && A.bubbles != null && absDs < 1.1 && Math.abs(q.d - (pIn + 0.8)) < 0.75) {
              for (let y = h + 1; y < capY - 2; y += 3) putCross(x, y, z, A.bubbles, rr, 0.44, 1.8);
            }
          } else if (q.d < pIn) {
            const by = Math.min(capY - 2, Math.max(h + 11, deckY + Math.round(2.6 * (1 - uLat * uLat) + 0.8 * n.n2(x / 6, z / 6))));
            const topY = Math.min(capY, by + 2 + Math.round(edgeShape * 2));
            for (let y = by; y <= topY; y++) {
              spanPut(x, y, z, coralAt(y));
            }
            if (putCross && S <= 2 && topY + 1 <= capY && rr < 0.22) {
              const pTile = (rr < 0.11 && A.sea_pickle != null) ? A.sea_pickle : (rr < 0.16 ? A.p_coral_a : A.p_coral_b);
              putCross(x, topY + 1, z, pTile, rr, 0.45, 0.95);
            }
          }
        }
      }
    }
  }

  // Lean 3-box far-LOD arch silhouettes (S = 4 or S = 8) so distant natural rock arches, glaciers & canopy tunnels never pop in!
  emitArchProxies(ox, oz, size, geo) {
    const arr = this._arches;
    if (!arr || !arr.length) return;
    for (let i = 0; i < arr.length; i++) {
      const a = arr[i];
      if (a.cx < ox || a.cx >= ox + size || a.cz < oz || a.cz >= oz + size) continue;
      const rx = -a.tz, rz = a.tx;
      const lx = a.cx - ox, lz = a.cz - oz, y0 = a.cy - 2, y1 = Math.min(this.under ? this.water - 2 : 254, a.cy + a.clearH + 4);
      const pOff = (a.pillarIn + a.pillarOut) * 0.5;
      const pw = Math.max(2.5, Math.min(5.5, a.halfLen * 0.6));
      const tile = a.proxyTile;
      // Left & right flanking piers
      const lxL = lx - rx * pOff, lzL = lz - rz * pOff;
      const lxR = lx + rx * pOff, lzR = lz + rz * pOff;
      geo.boxNoBottom(lxL - pw, y0, lzL - pw, lxL + pw, y1, lzL + pw, tile, 0.88, ox, oz);
      geo.boxNoBottom(lxR - pw, y0, lzR - pw, lxR + pw, y1, lzR + pw, tile, 0.88, ox, oz);
      // Overhead span beam
      const sx0 = Math.min(lxL, lxR) - pw * 0.7, sx1 = Math.max(lxL, lxR) + pw * 0.7;
      const sz0 = Math.min(lzL, lzR) - pw * 0.7, sz1 = Math.max(lzL, lzR) + pw * 0.7;
      geo.boxNoBottom(sx0, Math.max(y0 + 10, y1 - 3.5), sz0, sx1, y1, sz1, tile, 0.92, ox, oz);
    }
  }

  // Stony Shore: raw eroded Mediterranean limestone sea cave with organic daylight skylight fissures (100% natural rock)
  buildStreet(ox, oz, size, put) {
    const A = this.A, n = this.noise3, n2 = this.noise2, T = this.B.tunnel;
    for (let z = oz - 1; z <= oz + size; z++) for (let x = ox - 1; x <= ox + size; x++) {
      const q = this.track.near(x + 0.5, z + 0.5, false);
      const R = this.runoff(x + 0.5, z + 0.5);
      if (q.d > R + 6.5) continue;
      const tun = this.inTunnel(q.s), h = q.h, rr = hash2(x, z, 71);
      if (tun) {
        // Organic ragged sea-cave entrance & exit edges modulated by noise (no masonry portals!)
        const distEnd = T ? Math.min(q.s - T[0], T[1] - q.s) : 99;
        const mouthJagged = 2.6 * n2.n2(x / 6.5, z / 6.5);
        if (distEnd + mouthJagged < 0 && q.d < R + 1.0) continue;
        // Rough coastal limestone sea-cave vault: >= 10m center clearance, walls strictly outside kerbs
        const rockNoise = Math.round(2.0 * n.n2(x / 7, z / 7) + 0.9 * n2.n2(x / 3.8, z / 3.8));
        const yb = Math.round(h) + Math.max(10, 11 + rockNoise) + Math.round((q.d / (R + 6.5)) ** 2 * -3.0);
        const rock = (y) => {
          const h1 = hash2(x * 3 + y, z * 5 - y, 72);
          const h2 = hash2(x, z * 7 + y, 73);
          return h1 < 0.20 ? A.cobble : h2 < 0.14 ? A.mossycobble : h2 < 0.26 ? A.gravel : A.stone;
        };
        const wallStart = R + 0.6;
        if (q.d >= wallStart) {
          for (let y = Math.floor(h) - 1; y <= yb + 2; y++) {
            put(x, y, z, rock(y));
          }
        }
        // Organic eroded skylight cracks in the sea-cave crown letting natural Mediterranean daylight stream in!
        const crackN = n2.fbm(x / 19 + 4.3, z / 19 - 2.7, 2) + 0.25 * n.n2(x / 6.5, z / 6.5);
        const isSkylight = distEnd > 14 && q.d < this.hw * 0.68 && crackN > 0.34;
        if (!isSkylight) {
          put(x, yb, z, rock(yb));
          const capThick = 2 + Math.floor(rr * 3);
          for (let y = yb + 1; y <= yb + capThick; y++) put(x, y, z, rock(y));
          if (rr > 0.48 && q.d > 1.8) put(x, yb + capThick + 1, z, rr > 0.82 ? A.leaves : A.grass, rr > 0.82);
        } else if (rr < 0.24) {
          // Trailing mossy lip along eroded skylight rims
          put(x, yb + 1, z, A.mossycobble);
        }
        continue;
      }
    }
  }

  trunkAt(ix, iz) {
    const G = this.treeGrid;
    const cx = Math.floor(ix / G), cz = Math.floor(iz / G);
    const t = this.treeAtCell(cx, cz);
    if (!t || t.type === 'bush' || t.type === 'glow' || t.type === 'kelp_grove' || t.type === 'wildlife_turtle' || t.type === 'wildlife_dolphin' || t.type === 'wildlife_fish') return null;
    if (t.hs) return Math.abs(ix - t.x) <= t.hs && Math.abs(iz - t.z) <= t.hs ? t : null;
    const w = t.type === 'giant' || t.type === 'darkoak' || t.type === 'dripstone_col' || t.type === 'sequoia' ? 2 : t.type === 'pillar' && t.r > 0.55 ? 2 : t.type === 'spire' || t.type === 'spike' || t.type === 'coral' || t.type === 'stalagmite' || t.type === 'sculk_spire' || t.type === 'obsidian_spire' || t.type === 'rock_stack_ocean' ? 2 : 1;
    const o = t.type === 'spire' || t.type === 'spike' || t.type === 'coral' || t.type === 'stalagmite' || t.type === 'dripstone_col' || t.type === 'sculk_spire' || t.type === 'obsidian_spire' || t.type === 'rock_stack_ocean' || t.type === 'sequoia' ? -1 : 0;
    if (ix >= t.x + o && ix < t.x + o + w + (o ? 1 : 0) && iz >= t.z + o && iz < t.z + o + w + (o ? 1 : 0)) return t;
    return null;
  }

  // ---- physics queries
  surface(x, z, out) {
    const q = this.track.near(x, z);
    out.d = q.d; out.s = q.s; out.lat = q.lat;
    const onKerb = q.d >= this.hw - 0.14 && q.d <= this.hw + 1.24 && ((q.lat >= 0 ? this.track.kerbP[q.i] : this.track.kerbM[q.i]) === 1);
    out.kerb = onKerb ? 1 : 0;
    if (q.d < this.flat && q.d < this.runoff(x, z)) {
      out.path = q.d <= this.hw;
      out.y = q.h + (onKerb ? 0.12 : out.path ? this.roadY : 0); out.fluid = 0; out.smooth = true;
      out.grip = out.path ? 1 : onKerb ? 0.90 : Math.max(0.84, this.B.offGrip);
      out.drag = out.path ? 0 : onKerb ? 0.04 : this.B.offDrag * 0.3;
      return out;
    }
    const c = this.column(Math.floor(x), Math.floor(z));
    out.y = c.h; out.path = false; out.fluid = c.fluid; out.smooth = !!c.smooth;
    const A = this.A;
    let g = this.B.offGrip, dr = this.B.offDrag;
    if (c.top === A.ice) { g = 0.22; dr = 0.05; }
    else if (c.top === A.stone || c.top === A.basalt_top) { g = 0.8; dr = 0.15; }
    else if (c.top === A.nether_sand) { g = 0.5; dr = 1.4; }
    out.grip = g; out.drag = dr;
    return out;
  }
  obstacle(x, z, y) {
    const ix = Math.floor(x), iz = Math.floor(z);
    const q = this.track.near(x, z);
    if (q.d < this.flat && q.d < this.runoff(x, z)) return null;
    if (this.st === 'shore' && this.inTunnel(q.s) && q.d < this.runoff(x, z) + 6) return q.h + 2;
    const ah = this.archAt(x, z, q);
    if (ah && q.d >= ah.a.pillarIn && q.d <= ah.a.pillarOut && y < q.h + ah.a.clearH + 4) return q.h + ah.a.clearH + 4;
    const c = this.column(ix, iz);
    if (c.h > y + 1.1) return c.h;   // single-block steps can be climbed
    const dc = this.decorAt(ix, iz);
    if (dc && y + 0.5 > dc.y && y < dc.y + dc.top) return dc.y + dc.top;
    const G = this.structGrid;
    const st = this.structAt(Math.floor(x / G), Math.floor(z / G));
    if (st) {
      const dx = ix - st.x, dz = iz - st.z, iy = Math.floor(y + 0.4) - st.y;
      if (st.vox.has(vkey(dx, iy, dz)) || st.vox.has(vkey(dx, iy + 1, dz))) return y + 1;
    }
    const t = this.trunkAt(ix, iz);
    if (t) {
      const top = t.type === 'cactus' ? t.y + 2 + Math.floor(t.r * 3) : t.hs ? t.y + t.tall + 6 + (t.base || 0) : t.y + 40;
      if (y + 0.5 > t.y && y < top) return top;
    }
    return null;
  }

  // Exact ceiling Y directly above (x, z) for caves, sea-cave tunnels, and figure-8 bridges (null if open sky)
  ceiling(x, z) {
    const t = this.track;
    if (this.isCave) {
      const q = t.near(x, z, false);
      const prof = this.caveProfile(q.s, q.lat);
      const maxSpan = prof.halfW;
      if (q.d <= maxSpan + 8) {
        const u = clamp(q.d / maxSpan, 0, 1);
        const h = Math.round(q.h);
        const minRoadH = prof.openness < 0.25 ? 14 : 16;
        const archH = Math.round(
          prof.ceilH - (prof.ceilH - minRoadH) * Math.pow(u, 1.85)
          + lerp(1.0, 3.2, prof.openness) * this.noise3.fbm(x / 40, z / 40, 2)
        );
        const ceilY = h + Math.max(minRoadH, archH);
        return ceilY - 0.5;
      }
      return null;
    }
    if (this.st === 'nether') {
      const q = t.near(x, z, false);
      if (q.d <= 86) {
        const u = clamp(q.d / 86, 0, 1);
        const h = Math.round(q.h);
        const roofWave = 4.5 * this.noise3.n2(x / 32, z / 32) + 2.2 * this.noise2.n2(x / 11, z / 11);
        let ceilY = h + Math.round(58 + roofWave - 14 * u * u);
        const zone = this.netherZone(q.s);
        if (q.d <= this.hw + 16) {
          if (zone === 'crimson' || zone === 'warped') {
            const fPeriod = 260, fIdx = Math.floor(q.s / fPeriod);
            const fSlot = (((q.s + hash2(fIdx, 19, 93) * 34) % fPeriod) + fPeriod) % fPeriod;
            if (fSlot < 8.5) ceilY = Math.min(ceilY, h + 16);
          } else {
            const aPeriod = 280, aIdx = Math.floor(q.s / aPeriod);
            const aSlot = (((q.s + hash2(aIdx, 23, 94) * 38) % aPeriod) + aPeriod) % aPeriod;
            if (aSlot < 10.0) ceilY = Math.min(ceilY, h + 16);
          }
        }
        return ceilY - 0.5;
      }
      return null;
    }
    if (this.st === 'shore' && this.B.tunnel) {
      const q = t.near(x, z, false);
      const R = this.runoff(x, z);
      if (this.inTunnel(q.s) && q.d <= R + 6.5) {
        const rockNoise = Math.round(2.0 * this.noise3.n2(x / 7, z / 7) + 0.9 * this.noise2.n2(x / 3.8, z / 3.8));
        return Math.round(q.h) + Math.max(10, 11 + rockNoise) + Math.round((q.d / (R + 6.5)) ** 2 * -3.0) - 0.5;
      }
    }
    if (this._arches && this._arches.length) {
      const q = t.near(x, z, false);
      const ah = this.archAt(x, z, q);
      if (ah && q.d <= ah.a.pillarOut) {
        return Math.round(q.h) + ah.a.clearH - 0.5;
      }
    }
    const c = t.cross;
    if (c && Math.abs(x - c.x) < 60 && Math.abs(z - c.z) < 60) {
      // Only report bridge ceiling when the car is on the LOWER pass (never clamp camera when driving OVER the bridge!)
      if (t.hint != null) {
        const N = t.N;
        const dLow = Math.min(Math.abs(t.hint - c.iLow), N - Math.abs(t.hint - c.iLow));
        const dUp = Math.min(Math.abs(t.hint - c.iUp), N - Math.abs(t.hint - c.iUp));
        if (dUp < dLow) return null;
      }
      const a = t._nearWin(x, z, c.iLow, t.qa);
      if (a.d <= c.R + 1.5) {
        const b = t._nearWin(x, z, c.iUp, t.qb);
        if (b.d <= this.hw + 1.6) return Math.floor(b.h - 0.35) - 2.0;
      }
    }
    return null;
  }

  // Ultra-fast (<0.01ms, zero-GC) sun occlusion query for grounded car lighting:
  // returns 0.0 (open sunlight) .. 1.0 (terrain/canopy shadow, bridge underside, tunnel, or cave)
  sunOcclusion(x, y, z, sunDir) {
    if (this.isCave) return 1.0;
    let occ = 0;
    const t = this.track;
    // 1. Sea-cave tunnel (smooth 8m portal fade) & figure-8 bridge underside
    if (this.st === 'nether') return 0.62;
    if (this.st === 'shore' && this.B.tunnel) {
      const q = t.near(x, z, false);
      const T = this.B.tunnel;
      if (q.d <= this.runoff(x, z) + 6 && q.s >= T[0] - 4 && q.s <= T[1] + 4) {
        occ = smoothstep(T[0] - 4, T[0] + 4, q.s) * (1 - smoothstep(T[1] - 4, T[1] + 4, q.s));
        if (occ >= 0.99) return 1.0;
      }
    }
    const cr = t.cross;
    if (cr && Math.abs(x - cr.x) < 60 && Math.abs(z - cr.z) < 60) {
      const a = t._nearWin(x, z, cr.iLow, t.qa);
      if (a.d <= cr.R + 2.0) {
        const b = t._nearWin(x, z, cr.iUp, t.qb);
        if (b.d <= this.hw + 2.5 && y < b.h - 2.0) occ = Math.max(occ, 0.88);
      }
    }
    if (this._arches && this._arches.length) {
      const q = t.near(x, z, false);
      const ah = this.archAt(x, z, q);
      if (ah && q.d <= ah.a.pillarOut && y < q.h + ah.a.clearH + 1.5) {
        const edgeFade = smoothstep(0, Math.min(2.8, ah.a.halfLen * 0.5), ah.a.halfLen - Math.abs(ah.ds));
        occ = Math.max(occ, ah.a.shade * (0.45 + 0.55 * edgeFade));
      }
    }
    // 2. Fast 4-tap terrain height + overhanging tree canopy march along sunDir
    if (sunDir) {
      let sx = Array.isArray(sunDir) ? sunDir[0] : sunDir.x;
      let sy = Array.isArray(sunDir) ? sunDir[1] : sunDir.y;
      let sz = Array.isArray(sunDir) ? sunDir[2] : sunDir.z;
      const len = Math.hypot(sx, sy, sz);
      if (len > 1e-5) { sx /= len; sy /= len; sz /= len; }
      if (sy <= 0.02) return 1.0;
      const G = this.treeGrid;
      const taps = [10, 26, 62, 135];
      for (let idx = 0; idx < 4; idx++) {
        const dist = taps[idx];
        const px = x + sx * dist, py = y + sy * dist, pz = z + sz * dist;
        const c = this.column(Math.floor(px), Math.floor(pz));
        if (c.h > py - 1.5) {
          occ = Math.max(occ, clamp((c.h - py + 1.5) * 0.35, 0, 1));
          if (occ >= 0.99) return 1.0;
        }
        // Check nearby tree canopy overhead on the first 2 near taps
        if (idx < 2 && occ < 0.78) {
          const tr = this.treeAtCell(Math.floor(px / G), Math.floor(pz / G));
          if (tr) {
            const pr = this.treeProxy(tr);
            if (pr) {
              const r2 = (pr.rad + 1.3) * (pr.rad + 1.3);
              const ddx = px - tr.x, ddz = pz - tr.z;
              if (ddx * ddx + ddz * ddz <= r2 && py >= tr.y + pr.y0 - 1.2 && py <= tr.y + pr.y1 + 1.2) {
                occ = Math.max(occ, 0.76);
              }
            }
          }
        }
      }
    }
    if (this.under) occ = Math.max(occ, 0.28);
    return clamp(occ, 0, 1);
  }

  // ---------------------------------------------------------------- quadtree tiles
  // size levels: S=1 (32 m), 2 (64 m), 4 (128 m), 8 (256 m), 16 (512 m)
  // (px,pz): where the car will be shortly; tiles there get fine detail and are built first
  // ahead: points along the track the car is about to drive ([[x,z], ...]); land near them gets
  // full detail early, so blocks and trees are built before the car gets there
  update(cx, cz, budgetMs, range, detail = 1, ahead = null) {
    if (this.backdropMesh && Math.hypot(cx - this._backdropX, cz - this._backdropZ) > 4.0) {
      this._backdropX = cx; this._backdropZ = cz;
      this.backdropMesh.position.x = cx;
      this.backdropMesh.position.z = cz;
      this.backdropMesh.updateMatrix();
    }
    // Track smooth velocity direction so chunks along the car's forward vector AND upcoming track spline arc stream first!
    let hasVel = false;
    if (this._prevCx !== null) {
      const mvx = cx - this._prevCx, mvz = cz - this._prevCz;
      const mv = Math.hypot(mvx, mvz);
      if (mv > 0.15 && mv < 60) {
        const nx = mvx / mv, nz = mvz / mv;
        this._fwdX = this._fwdX * 0.68 + nx * 0.32;
        this._fwdZ = this._fwdZ * 0.68 + nz * 0.32;
        const fl = Math.hypot(this._fwdX, this._fwdZ) || 1;
        this._fwdX /= fl; this._fwdZ /= fl;
        hasVel = true;
      }
    }
    this._prevCx = cx; this._prevCz = cz;
    const fx = this._fwdX, fz = this._fwdZ;

    // Fast-path early exit when displacement < 4m & range/detail unchanged:
    // drains any queued worker uploads without rebuilding the entire quadtree every frame!
    const disp = Math.hypot(cx - this._lastUpdateX, cz - this._lastUpdateZ);
    const sameCfg = this.want && range === this._lastUpdateRange && detail === this._lastUpdateDetail;
    const isIdle = this._uploadQueue.length === 0 && this.inflight.size === 0 && this._lastPending === 0;
    if (budgetMs < 20 && sameCfg && (disp < 2.0 || (isIdle && disp < 4.0))) {
      if (this._uploadQueue.length > 0) {
        this._drainUploads(this.uploadBudgetMs, this.maxUploadsPerFrame);
        this._updateShadowCasters(cx, cz);
      }
      if (this._uploadQueue.length === 0 && this.inflight.size === 0 && this._lastPending === 0) {
        return 0;
      }
      if (this.pool && this.pool.ok) {
        const rem = this._uploadQueue.length + this.inflight.size;
        this._lastPending = rem;
        return rem;
      }
    }
    this._lastUpdateX = cx; this._lastUpdateZ = cz;
    this._lastUpdateRange = range; this._lastUpdateDetail = detail;

    // Build reusable forward lookahead polyline: caller points + upcoming track spline arc (+40..+380m) + velocity ray
    const path = this._lookPath;
    path.length = 0;
    path.push([cx, cz]);
    if (ahead && ahead.length) {
      for (let k = 0; k < ahead.length; k++) path.push(ahead[k]);
    }
    const t = this.track;
    const tNow = t.near(cx, cz, false);
    if (tNow.d < 90) {
      const N = t.N, i0 = tNow.i;
      const dir = (fx * t.TX[i0] + fz * t.TZ[i0]) >= -0.15 ? 1 : -1;
      const arcSteps = [55, 130, 220, 320, 420];
      for (let k = 0; k < arcSteps.length; k++) {
        const si = (((i0 + dir * arcSteps[k]) % N) + N) % N;
        path.push([t.X[si], t.Z[si]]);
      }
    } else if (hasVel) {
      path.push([cx + fx * 90, cz + fz * 90]);
      path.push([cx + fx * 210, cz + fz * 210]);
      path.push([cx + fx * 340, cz + fz * 340]);
    }

    const want = this._want;
    want.clear();
    this.want = want;
    const ROOT = 512;
    const r0x = Math.floor((cx - range) / ROOT), r1x = Math.floor((cx + range) / ROOT);
    const r0z = Math.floor((cz - range) / ROOT), r1z = Math.floor((cz + range) / ROOT);
    const visit = (ox, oz, size) => {
      const half = size * 0.5;
      const mx = ox + half, mz = oz + half;
      const dx = Math.max(0, Math.abs(cx - mx) - half), dz = Math.max(0, Math.abs(cz - mz) - half);
      const dist = Math.hypot(dx, dz);
      if (dist > range) return;
      // distance to the stretch of track/velocity ahead (polyline through lookahead points)
      let dp = dist;
      for (let k = 0; k + 1 < path.length; k++) {
        const ax = path[k][0], az = path[k][1], sx = path[k + 1][0] - ax, sz = path[k + 1][1] - az, sl = sx * sx + sz * sz;
        const tt = sl > 1 ? clamp(((mx - ax) * sx + (mz - az) * sz) / sl, 0, 1) : 0;
        const ex = Math.max(0, Math.abs(ax + sx * tt - mx) - half), ez = Math.max(0, Math.abs(az + sz * tt - mz) - half);
        const dSeg = Math.hypot(ex, ez);
        if (dSeg < dp) dp = dSeg;
      }
      const dl = Math.min(dist, dp * 1.25);
      const S = size / TILE_N;
      // Crisp mid-distance mountain & landmark LOD transitions:
      // S=1 (32m), S=2 (64m), S=4 (128m -> ~310m detailed ridges), S=8 (256m -> ~740m vistas), S=16 (512m -> 1100m+ horizon)
      const splitMult = S >= 16 ? 1.48 : S >= 8 ? 1.24 : S >= 4 ? 1.08 : 0.90;
      const tq = t.near(mx, mz, false), tdist = tq.d > 1e8 ? 1e9 : Math.max(0, tq.d - size * 0.71);
      const nearTrack = this.noCorridor || S >= 16 || tdist < (S >= 8 ? size * 3.8 + 180 : S >= 4 ? size * 2.8 + 90 : size * 2.2 + 45);
      if (S > 1 && dl < size * splitMult * detail && nearTrack) {
        visit(ox, oz, half); visit(ox + half, oz, half); visit(ox, oz + half, half); visit(ox + half, oz + half, half);
        return;
      }
      // Forward-cone & upcoming-spline priority: tiles directly ahead stream first, tiles behind wait!
      const toX = mx - cx, toZ = mz - cz, toL = Math.hypot(toX, toZ) || 1;
      const fwdDot = (toX * fx + toZ * fz) / toL;
      const coneWeight = fwdDot > 0.35 ? 0.55 : fwdDot > -0.15 ? 0.95 : 1.55;
      const behindPen = fwdDot < -0.25 && dist > 64 ? 190 : 0;
      const prio = Math.min(dist * coneWeight, dp * 0.55) + behindPen + S * 4.5;
      want.set(ox + ',' + oz + ',' + S, { ox, oz, S, dist: prio });
    };
    for (let i = r0x; i <= r1x; i++) for (let j = r0z; j <= r1z; j++) visit(i * ROOT, j * ROOT, ROOT);
    // Drain finished worker tiles within per-frame upload budget (eliminates GPU upload lag spikes)
    const upBudget = budgetMs >= 20 ? budgetMs * 0.65 : this.uploadBudgetMs;
    const upMax = budgetMs >= 20 ? 28 : this.maxUploadsPerFrame;
    this._drainUploads(upBudget, upMax);
    const todo = this._todo;
    todo.length = 0;
    for (const [k, w] of want) if (!this.tiles.has(k)) todo.push([k, w]);
    todo.sort((a, b) => a[1].dist - b[1].dist);
    let pending;
    if (this.pool && this.pool.ok) {
      if (typeof this.pool.syncQueue === 'function') {
        this.pool.syncQueue(this, todo);
      } else {
        for (const [k, w] of todo) {
          if (this.inflight.has(k)) continue;
          if (!this.pool.request(this, k, w.ox, w.oz, w.S)) break;
          this.inflight.add(k);
        }
      }
      pending = todo.length + this._uploadQueue.length;
    } else {
      const t0 = performance.now();
      let built = 0;
      for (const [k, w] of todo) {
        if (built > 0 && performance.now() - t0 > budgetMs) break;
        this.tiles.set(k, this.buildTile(w.ox, w.oz, w.S));
        built++;
      }
      pending = todo.length - built;
    }
    // Fast stale-tile disposal: only check against missing `todo` rects (tiny array vs full `want` map!)
    const nMiss = todo.length;
    for (const [k, tile] of this.tiles) {
      if (want.has(k)) continue;
      const ox = tile.ox, oz = tile.oz, size = tile.S * TILE_N;
      let covered = true;
      for (let m = 0; m < nMiss; m++) {
        const w = todo[m][1];
        if (w.ox < ox + size && w.ox + w.S * TILE_N > ox && w.oz < oz + size && w.oz + w.S * TILE_N > oz) { covered = false; break; }
      }
      if (covered) { this.disposeTile(tile); this.tiles.delete(k); }
    }
    this._updateShadowCasters(cx, cz);
    this._lastPending = pending;
    return pending;
  }
  // Dynamically cull shadow-casting tiles to the active directional shadow frustum (slashes shadow-pass GPU vertex cost!)
  _updateShadowCasters(cx, cz) {
    const shC = fogU.uShadowCenter && fogU.uShadowCenter.value;
    const shR = (fogU.uShadowRadius && fogU.uShadowRadius.value > 20) ? fogU.uShadowRadius.value : 185;
    const scx = shC ? shC.x : (cx + this._fwdX * 65);
    const scz = shC ? shC.z : (cz + this._fwdZ * 65);
    for (const tile of this.tiles.values()) {
      const half = tile.S * TILE_N * 0.5;
      const mx = tile.ox + half, mz = tile.oz + half;
      const pad = half * 1.45 + 14;
      const maxD = shR + pad;
      const ddx = mx - scx, ddz = mz - scz;
      const inShadow = tile.S <= 2 && (ddx * ddx + ddz * ddz) <= maxD * maxD;
      const ms = tile.meshes;
      for (let i = 0; i < ms.length; i++) {
        const m = ms[i];
        if (m.userData && m.userData.canCast) m.castShadow = inShadow;
      }
    }
  }
  getStats() {
    const lods = { 1: 0, 2: 0, 4: 0, 8: 0, 16: 0 };
    let shadowCasters = 0, totalMeshes = 0;
    for (const t of this.tiles.values()) {
      lods[t.S] = (lods[t.S] || 0) + 1;
      for (let i = 0; i < t.meshes.length; i++) {
        totalMeshes++;
        if (t.meshes[i].castShadow) shadowCasters++;
      }
    }
    return { tiles: this.tiles.size, inflight: this.inflight.size, uploadQueue: this._uploadQueue.length, lods, shadowCasters, totalMeshes };
  }
  disposeTile(t) { for (const m of t.meshes) { this.group.remove(m); m.geometry.dispose(); } }
  // Drain queued worker tile payloads into Three.js meshes within a per-frame time/count budget
  _drainUploads(budgetMs = this.uploadBudgetMs, maxCount = this.maxUploadsPerFrame) {
    const q = this._uploadQueue;
    if (!q.length) return 0;
    // Prune stale/already-built items in one linear pass before sorting
    const want = this.want, tiles = this.tiles;
    let write = 0;
    for (let i = 0; i < q.length; i++) {
      const it = q[i];
      if (!tiles.has(it.k) && (!want || want.has(it.k))) q[write++] = it;
    }
    q.length = write;
    if (!write) return 0;
    if (write > 1 && want) {
      q.sort((a, b) => {
        const wa = want.get(a.k), wb = want.get(b.k);
        return (wa ? wa.dist : 1e9) - (wb ? wb.dist : 1e9);
      });
    }
    const t0 = performance.now();
    let uploaded = 0;
    let cursor = 0;
    while (cursor < q.length && uploaded < maxCount) {
      if (uploaded > 0 && performance.now() - t0 > budgetMs) break;
      const item = q[cursor++];
      if (tiles.has(item.k) || (want && !want.has(item.k))) continue;
      tiles.set(item.k, this.meshesFrom(item.parts, item.ox, item.oz, item.S));
      uploaded++;
    }
    if (cursor > 0) q.splice(0, cursor);
    return uploaded;
  }
  // a tile finished on a background builder
  receive(k, ox, oz, S, parts) {
    this.inflight.delete(k);
    if (this.tiles.has(k) || (this.want && !this.want.has(k))) return;
    this._uploadQueue.push({ k, ox, oz, S, parts });
    if (this._preloadCb) this._preloadCb();
  }
  // Pre-queue & build priority tiles along the starting straight and upcoming corners so the
  // track is immediately ready with zero pop-in. Returns a Promise<{ done, total, ms }>.
  // Accepts (progressCb, opts), (opts), or positional (x, z, range, detail).
  preloadTrackTiles(progressCb = null, opts = {}, extraRange, extraDetail) {
    const t0 = performance.now();
    const cb = typeof progressCb === 'function' ? progressCb : null;
    let cfg = (opts && typeof opts === 'object') ? opts : {};
    let cxOverride = null, czOverride = null;
    if (typeof progressCb === 'number' && typeof opts === 'number') {
      cxOverride = progressCb; czOverride = opts;
      cfg = { range: extraRange, detail: extraDetail };
    } else if (progressCb && typeof progressCb === 'object') {
      cfg = progressCb;
    }
    const t = this.track, N = t.N;
    const range = cfg.range ?? 720;
    const detail = cfg.detail ?? 1;
    const lookDist = cfg.lookDist ?? 680;
    const timeoutMs = cfg.timeoutMs ?? 2000;
    const startS = cfg.startS ?? (N - 30);
    const s0 = ((Math.round(startS) % N) + N) % N;
    const cx = cxOverride ?? t.X[s0], cz = czOverride ?? t.Z[s0];
    const ahead = [];
    for (let d = 32; d <= lookDist; d += 44) {
      const idx = (s0 + d) % N;
      ahead.push([t.X[idx], t.Z[idx]]);
    }
    this.update(cx, cz, 22, range, detail, ahead);
    const total = this.want ? this.want.size : 0;
    const countDone = () => {
      if (!this.want) return 0;
      let d = 0;
      for (const k of this.want.keys()) if (this.tiles.has(k)) d++;
      return d;
    };
    const initialDone = countDone();
    if (cb) cb(initialDone, total);
    if (initialDone >= total || total === 0) {
      return Promise.resolve({ done: initialDone, total, ms: performance.now() - t0 });
    }
    return new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        this._preloadCb = null;
        this._drainUploads(32, 96);
        const done = countDone();
        if (cb) cb(done, total);
        resolve({ done, total, ms: performance.now() - t0 });
      };
      const step = () => {
        if (settled) return;
        this.update(cx, cz, 22, range, detail, ahead);
        const done = countDone();
        if (cb) cb(done, total);
        if (done >= total || performance.now() - t0 >= timeoutMs) { finish(); return; }
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(step);
        else setTimeout(step, 6);
      };
      this._preloadCb = () => {
        if (settled) return;
        this._drainUploads(10, 16);
        // Immediately top up idle workers with the next urgent tiles
        if (this.pool && this.pool.ok && this.want) {
          for (const [k, w] of this.want) {
            if (this.tiles.has(k) || this.inflight.has(k)) continue;
            if (!this.pool.request(this, k, w.ox, w.oz, w.S)) break;
            this.inflight.add(k);
          }
        }
        const done = countDone();
        if (cb) cb(done, total);
        if (done >= total) finish();
      };
      step();
    });
  }
  buildTile(ox, oz, S) { return this.meshesFrom(this.buildTileData(ox, oz, S), ox, oz, S); }
  meshesFrom(parts, ox, oz, S) {
    const meshes = [];
    const nearShadow = S <= 2;
    for (const p of parts) {
      if (!p.a || !p.a.ix || !p.a.ix.length) continue;
      const m = new THREE.Mesh(GeoBuilder.toGeometry(p.a), this.mats[p.kind]);
      m.position.set(ox, 0, oz);
      const canCast = nearShadow && p.kind !== 'plant' && !!p.cast;
      m.userData.canCast = canCast;
      m.castShadow = canCast;
      m.receiveShadow = nearShadow && p.kind !== 'lava' && p.kind !== 'water' && (p.kind !== 'plant' || S === 1);
      m.matrixAutoUpdate = false; m.updateMatrix();
      this.group.add(m); meshes.push(m);
    }
    return { meshes, S, ox, oz };
  }

  buildTileData(ox, oz, S) {
    const A = this.A, n = TILE_N, W = n + 2, CW = n + 1;
    const bufs = this._tileBufs;
    const { hg, top, sideTop, sub, deep, fl, sm, band, dd, ch, fmask, tmask, hillSh } = bufs;
    let anySmooth = false;
    const halfS = S > 1 ? (S >> 1) : 0;
    const qS = S >= 4 ? (S >> 2) : 0;
    const roadClearR = this.hw + S * 0.85 + 1.4;
    const peakThresh = this.B.base + 12;
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
      const sx = ox + (i - 1) * S + halfS, sz = oz + (j - 1) * S + halfS;
      const c = this.column(sx, sz);
      const k = j * W + i;
      let chVal = c.h;
      let cTop = c.top, cSide = c.sideTop, cSub = c.sub;
      // On coarse LODs (S >= 2), prevent non-smooth terrain blocks overlapping the road/kerb corridor from poking above the asphalt ribbon
      if (S >= 2 && !c.smooth && c.d < roadClearR) {
        const q = this.track.near(sx + 0.5, sz + 0.5, false);
        if (q.d < roadClearR && chVal > q.h - 0.18) chVal = Math.min(chVal, q.h - 0.18);
      } else if (S >= 4 && !c.smooth && !c.fluid && c.d > roadClearR + 10 && chVal > peakThresh) {
        // Peak-preserving mountain ridge sampling: prevents tall cliffs, peaks, mesas & karst spires from shrinking/popping at range!
        const h1 = this.terrainRaw(sx + qS, sz + qS, c.d, c.s);
        const h2 = this.terrainRaw(sx - qS, sz + qS, c.d, c.s);
        const hMax = h1 > h2 ? (h1 > chVal ? h1 : chVal) : (h2 > chVal ? h2 : chVal);
        if (hMax > chVal + 1.2) {
          chVal = Math.round(chVal * 0.55 + hMax * 0.45);
          // Preserve crisp alpine snowline on raised peaks
          if ((this.st === 'peaks' && chVal > this.B.base + 54) || (this.st === 'taiga' && chVal > this.B.base + 95) || ((this.st === 'cherry' || this.st === 'meadow') && chVal > this.B.base + 110)) {
            cTop = A.snow; cSide = A.snow_side;
          }
        }
      }
      hg[k] = chVal; top[k] = cTop; sideTop[k] = cSide; sub[k] = cSub; deep[k] = c.deep;
      fl[k] = c.fluid; sm[k] = c.smooth; band[k] = c.band; dd[k] = c.d;
      if (c.smooth) anySmooth = true;
    }
    // cliffs: steep columns get bare rock
    for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) {
      const k = j * W + i;
      if (sm[k] || top[k] === A.ice || fl[k]) continue;
      const h = hg[k];
      const st = Math.max(Math.abs(h - hg[k - 1]), Math.abs(h - hg[k + 1]), Math.abs(h - hg[k - W]), Math.abs(h - hg[k + W])) / S;
      if (st >= 2.5 && (top[k] !== A.snow || (this.st === 'peaks' && h < this.B.base + 112))) { top[k] = this.cliff; sideTop[k] = this.cliff; sub[k] = this.cliff; }
    }
    // Only sample smooth track corner heights when this tile actually touches the road/verge (saves 1089 queries on ~85% of tiles!)
    if (anySmooth) {
      for (let j = 0; j < CW; j++) for (let i = 0; i < CW; i++) {
        const q = this.track.near(ox + i * S, oz + j * S, false);
        ch[j * CW + i] = q.d < 1e8 ? q.h : 0;
      }
    }
    const cool = this.st !== 'nether';
    const geo = this._geoSolid; geo.reset(cool);
    const ceilGeo = this._geoCeil; ceilGeo.reset(cool);
    const plants = this._geoPlant; plants.reset(cool);
    const water = this._geoWater; water.reset(false);
    const lava = this._geoLava; lava.reset(false);
    const aoStr = this.aoStrength;
    // Raised baked voxel AO floor (>=0.54) & sun-aligned directional face shading for luminous BSL/Complementary readability
    const AO = [1, 1 - 0.16 * aoStr, 1 - 0.30 * aoStr, Math.max(0.54, 1 - 0.44 * aoStr)];
    const AO_LEAF = [1, 1 - 0.10 * aoStr, 1 - 0.20 * aoStr, Math.max(0.66, 1 - 0.30 * aoStr)];
    const FACE_SHADE = this._faceShade;
    const TC_BANDS = [A.tc_orange, A.tc_white, A.tc_red, A.tc_yellow, A.tc_orange, A.tc_brown, A.tc_lgray, A.tc_red];
    const skirtDepth = S >= 8 ? Math.max(6, S * 0.75) : 4;
    let hasWater = false, hasLava = false, hasGreedyTop = false;
    fmask.fill(0);
    tmask.fill(0);
    // Analytical horizon hill-shadow baked on far LODs (S >= 4) so distant mountains & valleys stay dimensional with zero shadow pop-in!
    const HILL_LUT = [1.0, 0.90, 0.80, 0.71];
    if (S >= 4 && !this.isCave) {
      const sx1 = Math.round(this._sunStepX), sz1 = Math.round(this._sunStepZ);
      const sx2 = Math.round(this._sunStepX * 2.5), sz2 = Math.round(this._sunStepZ * 2.5);
      const sx4 = Math.round(this._sunStepX * 5.0), sz4 = Math.round(this._sunStepZ * 5.0);
      const rise1 = S * this._sunTan * 0.95;
      const rise2 = S * 2.5 * this._sunTan * 0.95;
      const rise4 = S * 5.0 * this._sunTan * 0.95;
      for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) {
        const k = j * W + i, h0 = hg[k];
        if (sm[k] || fl[k]) { hillSh[(j - 1) * n + (i - 1)] = 0; continue; }
        let occ = 0;
        const i1 = clamp(i + sx1, 0, W - 1), j1 = clamp(j + sz1, 0, W - 1);
        const d1 = hg[j1 * W + i1] - (h0 + rise1);
        if (d1 > 0) occ += d1 / (S * 0.75 + 2.5);
        const i2 = clamp(i + sx2, 0, W - 1), j2 = clamp(j + sz2, 0, W - 1);
        const d2 = hg[j2 * W + i2] - (h0 + rise2);
        if (d2 > 0) occ += (d2 / (S * 1.4 + 4.0)) * 0.85;
        const i4 = clamp(i + sx4, 0, W - 1), j4 = clamp(j + sz4, 0, W - 1);
        const d4 = hg[j4 * W + i4] - (h0 + rise4);
        if (d4 > 0) occ += (d4 / (S * 2.4 + 6.0)) * 0.70;
        const bkt = occ > 1.35 ? 3 : occ > 0.65 ? 2 : occ > 0.20 ? 1 : 0;
        hillSh[(j - 1) * n + (i - 1)] = bkt;
      }
    } else {
      hillSh.fill(0);
    }

    const maxCornerDelta = Math.max(0.55, 0.55 * S);
    for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) {
      const k = j * W + i, h = hg[k];
      const x0 = (i - 1) * S, z0 = (j - 1) * S, x1 = x0 + S, z1 = z0 + S;
      const wx = ox + x0, wz = oz + z0;
      let c00 = 0, c10 = 0, c11 = 0, c01 = 0;
      if (sm[k]) {
        c00 = ch[(j - 1) * CW + i - 1];
        c10 = ch[(j - 1) * CW + i];
        c11 = ch[j * CW + i];
        c01 = ch[j * CW + i - 1];
        // Guard switchback hairpins (e.g. Monaco Fairmont): if a quad corner snapped to an upper/lower pass, clamp it to this cell's pass!
        if (Math.abs(c00 - h) > maxCornerDelta) c00 = h;
        if (Math.abs(c10 - h) > maxCornerDelta) c10 = h;
        if (Math.abs(c11 - h) > maxCornerDelta) c11 = h;
        if (Math.abs(c01 - h) > maxCornerDelta) c01 = h;
        // Recess underlying voxel roadbed slightly under the F1 asphalt ribbon so terrain never pokes through on slopes/crests
        const recess = dd[k] < this.hw - 0.15 ? 0.08 : dd[k] < this.hw + 1.15 ? 0.035 : 0;
        if (recess > 0) { c00 -= recess; c10 -= recess; c11 -= recess; c01 -= recess; }
        geo.topH(x0, z0, x1, z1, c00, c10, c11, c01, top[k], wx, wz);
      } else if (S >= 8) {
        // Ultra-far LOD (S=8, S=16): greedy-merge all coplanar same-tile top quads for massive triangle savings
        tmask[(j - 1) * n + (i - 1)] = 1;
        hasGreedyTop = true;
      } else {
        const th = h + 0.5;
        const nW = hg[k - 1] > th ? 1 : 0, nE = hg[k + 1] > th ? 1 : 0;
        const nN = hg[k - W] > th ? 1 : 0, nS = hg[k + W] > th ? 1 : 0;
        const nNW = hg[k - W - 1] > th ? 1 : 0, nNE = hg[k - W + 1] > th ? 1 : 0;
        const nSE = hg[k + W + 1] > th ? 1 : 0, nSW = hg[k + W - 1] > th ? 1 : 0;
        if ((nW | nE | nN | nS | nNW | nNE | nSE | nSW) === 0) {
          // Flat uniform-AO top cell: defer to 2D greedy rectangle merger (bit-identical visuals, 40-85% fewer tris!)
          tmask[(j - 1) * n + (i - 1)] = 1;
          hasGreedyTop = true;
        } else {
          geo.top(
            x0, z0, x1, z1, h, top[k],
            AO[nW && nN ? 3 : nW + nN + nNW],
            AO[nE && nN ? 3 : nE + nN + nNE],
            AO[nE && nS ? 3 : nE + nS + nSE],
            AO[nW && nS ? 3 : nW + nS + nSW],
            wx, wz,
          );
        }
      }
      for (let dIdx = 0; dIdx < 4; dIdx++) {
        const di = dIdx === 0 ? 1 : dIdx === 1 ? -1 : 0, dj = dIdx === 2 ? 1 : dIdx === 3 ? -1 : 0;
        const kn = (j + dj) * W + i + di;
        let hn = hg[kn], hTop = h;
        let retainingWall = false;
        if (sm[k]) {
          if (sm[kn]) {
            // Switchback retaining wall (Monaco Fairmont): when upper smooth road borders lower smooth road, close the gap with masonry!
            if (h - hn <= 0.45) continue;
            hTop = h;
            hn = hn - 0.6;
            retainingWall = true;
          } else {
            const e0 = dIdx === 0 ? c10 : dIdx === 1 ? c00 : dIdx === 2 ? c01 : c00;
            const e1 = dIdx === 0 ? c11 : dIdx === 1 ? c01 : dIdx === 2 ? c11 : c10;
            hTop = Math.min(e0, e1);
          }
        } else if (sm[kn]) hn -= 0.4;
        const border = (i + di === 0 || i + di === W - 1 || j + dj === 0 || j + dj === W - 1);
        if (border) hn = Math.min(hn, hTop) - skirtDepth;   // skirts hide LOD cracks across S=1..16
        if (hn >= hTop - (S >= 8 && !border ? 0.75 : 0.001)) continue;
        const hh = hTop;
        const fsh = FACE_SHADE[dIdx];
        if (retainingWall) {
          geo.side(dIdx, x0, z0, x1, z1, hn, hh, this.st === 'nether' ? A.basalt : A.stone, fsh * 0.86, wx, wz, fsh * 0.84, fsh, fsh, fsh * 0.84);
          continue;
        }
        if (S >= 8) {
          // Far-LOD cliffs with crisp top-rim cap, baked hill-shadow & terracotta strata so distant mountains/mesas never flatten
          const dh = hh - hn;
          const micro = (0.96 + 0.06 * hash2(wx, wz, 53)) * HILL_LUT[hillSh[(j - 1) * n + (i - 1)]];
          const fLow = fsh * 0.82 * micro, fHi = Math.min(1.0, fsh * 1.01 * micro);
          if (band[k] && dh >= 6) {
            const yMid = Math.floor((hn + hh) * 0.5);
            const tTop = TC_BANDS[((Math.floor(hh / 3) % 8) + 8) % 8];
            const tBot = TC_BANDS[((Math.floor(yMid / 3) % 8) + 8) % 8];
            geo.side(dIdx, x0, z0, x1, z1, yMid, hh, tTop, fLow, wx, wz, fLow, fHi, fHi, fLow);
            geo.side(dIdx, x0, z0, x1, z1, hn, yMid, tBot, fLow * 0.94, wx, wz, fLow * 0.94, fLow, fLow, fLow * 0.94);
          } else if (dh >= 4 && sideTop[k] !== sub[k]) {
            const capY = Math.max(hn, hh - 2);
            geo.side(dIdx, x0, z0, x1, z1, capY, hh, sideTop[k], fHi * 0.95, wx, wz, fHi * 0.95, fHi, fHi, fHi * 0.95);
            geo.side(dIdx, x0, z0, x1, z1, hn, capY, sub[k], fLow, wx, wz, fLow, fHi * 0.95, fHi * 0.95, fLow);
          } else {
            geo.side(dIdx, x0, z0, x1, z1, hn, hh, dh <= 2 ? sideTop[k] : band[k] ? A.tc_orange : sub[k], fLow, wx, wz, fLow, fHi, fHi, fLow);
          }
          continue;
        }
        // side-wall corner AO from flanking columns in the neighbor plane
        const ti = dIdx < 2 ? 0 : (dIdx === 2 ? -1 : 1), tj = dIdx < 2 ? (dIdx === 0 ? 1 : -1) : 0;
        const hStart = hg[(j + dj - tj) * W + i + di - ti];
        const hEnd = hg[(j + dj + tj) * W + i + di + ti];
        const fshWall = S >= 4 ? fsh * HILL_LUT[hillSh[(j - 1) * n + (i - 1)]] : fsh;
        const sTop0 = hStart > hh - 0.5 ? 1 : 0, sTop1 = hEnd > hh - 0.5 ? 1 : 0;
        const aTop0 = fshWall * (sTop0 ? AO[1] : 1), aTop1 = fshWall * (sTop1 ? AO[1] : 1);
        const emitWall = (y0, y1, tile) => {
          if (y1 - y0 <= 0.001) return;
          const atFloor = y0 <= hn + 0.01;
          const b0 = atFloor ? fshWall * AO[hStart > y0 + 0.4 ? 2 : 1] : fshWall * (hStart > y0 + 0.4 ? AO[1] : 1);
          const b1 = atFloor ? fshWall * AO[hEnd > y0 + 0.4 ? 2 : 1] : fshWall * (hEnd > y0 + 0.4 ? AO[1] : 1);
          const t0 = y1 >= hh - 0.01 ? aTop0 : fshWall * (hStart > y1 - 0.4 ? AO[1] : 1);
          const t1 = y1 >= hh - 0.01 ? aTop1 : fshWall * (hEnd > y1 - 0.4 ? AO[1] : 1);
          geo.side(dIdx, x0, z0, x1, z1, y0, y1, tile, b0, wx, wz, b0, t0, t1, b1);
        };
        if (S >= 4) {
          if (band[k] && hh - hn >= 4) {
            emitWall(Math.max(hn, hh - 1.5), hh, sideTop[k]);
            const step = Math.max(2, Math.floor((hh - hn) / 3));
            for (let y = Math.floor(hh - 1.5); y > hn; y -= step) {
              const y0 = Math.max(hn, y - step);
              emitWall(y0, y, TC_BANDS[((Math.floor(y / 2) % 8) + 8) % 8]);
            }
          } else if (hh - hn >= 3 && sideTop[k] !== sub[k]) {
            emitWall(Math.max(hn, hh - 1.5), hh, sideTop[k]);
            emitWall(hn, Math.max(hn, hh - 1.5), sub[k]);
          } else {
            emitWall(hn, hh, hh - hn <= 1.5 ? sideTop[k] : band[k] ? A.tc_orange : sub[k]);
          }
        } else if (band[k]) {
          emitWall(Math.max(hn, hh - 1), hh, sideTop[k]);
          for (let y = Math.floor(hh) - 1; y >= Math.floor(hn); y -= 1) {
            const y0 = Math.max(hn, y), y1 = Math.min(hh - 1, y + 1);
            if (y1 > y0) {
              const bandTile = (this.st === 'badlands' && hash2(wx, wz + y * 11, 79) < 0.03) ? A.coral_yellow : TC_BANDS[((Math.floor(y / 2) % 8) + 8) % 8];
              emitWall(y0, y1, bandTile);
            }
          }
        } else {
          emitWall(Math.max(hn, hh - 1), hh, sideTop[k]);
          emitWall(Math.max(hn, hh - 4), hh - 1, sub[k]);
          emitWall(hn, hh - 4, deep[k]);
        }
      }
      if (fl[k] === 1 && this.water > h) {
        // Mark shallow/near-shore cells (3) for smooth per-corner depth UVs; deep open ocean (1) stays 2D greedy-meshed
        const deepCell = (this.water - h >= 14.0)
          && (this.water - hg[k - 1] >= 14.0) && (this.water - hg[k + 1] >= 14.0)
          && (this.water - hg[k - W] >= 14.0) && (this.water - hg[k + W] >= 14.0);
        fmask[(j - 1) * n + (i - 1)] = deepCell ? 1 : 3;
        hasWater = true;
      }
      else if (fl[k] === 2 && this.lava > h) { fmask[(j - 1) * n + (i - 1)] = 2; hasLava = true; }
      if (S === 1 && (!fl[k] || (fl[k] === 1 && this.st === 'shore')) && !sm[k]) {
        const p = this.plantFor(wx, wz, top[k], h);
        if (p >= 0) {
          if (p === A.pointed_dripstone_up) {
            const ph = 1.2 + hash2(wx, wz, 79) * 1.9;
            plants.crossScaled(x0 + 0.5, h, z0 + 0.5, p, hash2(wx, wz, 77), 0.48, ph, 0.84, 1.0);
          } else if (p === A.amethyst_cluster) {
            const ph = 0.95 + hash2(wx, wz, 79) * 0.85;
            plants.crossScaled(x0 + 0.5, h, z0 + 0.5, p, hash2(wx, wz, 77), 0.46, ph, 0.90, 1.0);
          } else {
            plants.cross(x0 + 0.5, h, z0 + 0.5, p, hash2(wx, wz, 77));
          }
        }
        else if (p === -2) { const bh = 3 + Math.floor(hash2(wx, wz, 78) * 5); plants.crossScaled(x0 + 0.5, h, z0 + 0.5, A.p_papyrus, hash2(wx, wz, 77), 0.45, bh, 0.82, 1.0, true); }
        else if (p === -3) { const bh = 6 + Math.floor(hash2(wx, wz, 78) * 14); plants.crossScaled(x0 + 0.5, h, z0 + 0.5, A.p_kelp, hash2(wx, wz, 77), 0.45, bh, 0.82, 1.0, true); }
      }
      if (S === 1 && fl[k] === 1 && (this.st === 'jungle' || this.st === 'taiga' || this.st === 'deepdark' || this.st === 'meadow') && hash2(wx, wz, 91) < 0.048 * this.floraDensity) plants.top(x0, z0, x1, z1, this.water - 0.09, A.waterlily, 1, 1, 1, 1, wx, wz);
    }

    // 2D greedy meshing for flat uniform-AO top surfaces (slashes vertex & triangle count across all LODs)
    if (hasGreedyTop) {
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          if (!tmask[j * n + i]) continue;
          const k0 = (j + 1) * W + (i + 1);
          const h0 = hg[k0], t0 = top[k0], hs0 = hillSh[j * n + i];
          let w = 1;
          while (i + w < n && tmask[j * n + i + w]) {
            const kk = (j + 1) * W + (i + w + 1);
            if (hg[kk] !== h0 || top[kk] !== t0 || hillSh[j * n + i + w] !== hs0) break;
            w++;
          }
          let hRun = 1;
          outerTop: while (j + hRun < n) {
            const mRow = (j + hRun) * n + i;
            const gRow = (j + hRun + 1) * W + (i + 1);
            for (let dx = 0; dx < w; dx++) {
              if (!tmask[mRow + dx] || hg[gRow + dx] !== h0 || top[gRow + dx] !== t0 || hillSh[mRow + dx] !== hs0) break outerTop;
            }
            hRun++;
          }
          for (let dy = 0; dy < hRun; dy++) {
            const mRow = (j + dy) * n + i;
            for (let dx = 0; dx < w; dx++) tmask[mRow + dx] = 0;
          }
          const x0 = i * S, z0 = j * S, x1 = (i + w) * S, z1 = (j + hRun) * S;
          // Baked sun hill-shadow + subtle tonal micro-variation on far greedy quads prevents flat slabs & eliminates shadow pop-in
          const tone = S >= 4 ? (HILL_LUT[hs0] * (0.96 + 0.055 * hash2(ox + x0, oz + z0, 51))) : 1;
          geo.top(x0, z0, x1, z1, h0, t0, tone, tone, tone, tone, ox + x0, oz + z0);
        }
      }
    }

    // 2D greedy meshing for water & lava surfaces + smooth corner-interpolated shoreline depth UVs
    if (this.under) {
      // Shimmering overhead sunlit ocean surface (Snell's Window) for underwater circuits like Miami (2 tris/tile)
      water.flat(0, 0, n * S, n * S, this.water - 0.12, 1.0, 0.0);
    } else if (hasWater || hasLava) {
      const wy = this.water - 0.12;
      const cornerDepthUV = (ci, cj) => {
        // Average 4 surrounding column heights at grid corner (ci, cj) in 1..n+1 space
        const hAvg = 0.25 * (hg[(cj - 1) * W + (ci - 1)] + hg[(cj - 1) * W + ci] + hg[cj * W + (ci - 1)] + hg[cj * W + ci]);
        const dep = Math.max(0, this.water - hAvg);
        return [clamp(dep / 14.0, 0.0, 1.0), clamp(1.0 - dep / 2.2, 0.0, 1.0)];
      };
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          const kind = fmask[j * n + i];
          if (!kind) continue;
          if (kind === 3) {
            fmask[j * n + i] = 0;
            const x0 = i * S, z0 = j * S, x1 = x0 + S, z1 = z0 + S;
            const [u00, v00] = cornerDepthUV(i + 1, j + 1);
            const [u10, v10] = cornerDepthUV(i + 2, j + 1);
            const [u11, v11] = cornerDepthUV(i + 2, j + 2);
            const [u01, v01] = cornerDepthUV(i + 1, j + 2);
            water.waterQuad(x0, z0, x1, z1, wy, u00, v00, u10, v10, u11, v11, u01, v01);
            continue;
          }
          let w = 1;
          while (i + w < n && fmask[j * n + i + w] === kind) w++;
          let h = 1;
          outer: while (j + h < n) {
            const row = (j + h) * n + i;
            for (let dx = 0; dx < w; dx++) if (fmask[row + dx] !== kind) break outer;
            h++;
          }
          for (let dy = 0; dy < h; dy++) {
            const row = (j + dy) * n + i;
            for (let dx = 0; dx < w; dx++) fmask[row + dx] = 0;
          }
          const x0 = i * S, z0 = j * S, x1 = (i + w) * S, z1 = (j + h) * S;
          if (kind === 1) water.flat(x0, z0, x1, z1, wy, 1.0, 0.0);
          else lava.top(x0, z0, x1, z1, this.lava - 0.12, A.lava, 1, 1, 1, 1, ox + x0, oz + z0);
        }
      }
    }

    // trees & voxel decor
    const G = this.treeGrid, pad = 7, size = n * S;
    const c0x = Math.floor((ox - pad) / G), c1x = Math.floor((ox + size + pad) / G);
    const c0z = Math.floor((oz - pad) / G), c1z = Math.floor((oz + size + pad) / G);
    if (S <= this.voxTreeMaxS) {
      const vox = this._voxMap;
      vox.clear();
      const put = (x, y, z, tile, leaf = false, snowCap = false, noShadow = false) => {
        const lx = x - ox, lz = z - oz;
        if (lx < -1 || lz < -1 || lx > size || lz > size || y < 0 || y > 255) return;
        const key = (y << 16) | ((lz + 1) << 8) | (lx + 1);
        const prev = vox.get(key);
        if (prev !== undefined && !(prev & 256) && leaf) return;
        vox.set(key, tile | (leaf ? 256 : 0) | (snowCap ? 512 : 0) | (noShadow ? 1024 : 0));
      };
      const ceilPut = (x, y, z, tile, leaf = false) => put(x, y, z, tile, leaf, false, true);
      const putFoliage = (x, y, z, tile, leaf = false, snowCap = false, noShadow = false) => {
        const lx = x - ox, lz = z - oz;
        if (lx < -1 || lz < -1 || lx > size || lz > size || y < 0 || y > 255) return;
        // Keep the racing surface & chase-camera envelope clear of low overhanging branches/rocks
        const ci = clamp(Math.floor(lx / S) + 1, 0, W - 1), cj = clamp(Math.floor(lz / S) + 1, 0, W - 1);
        const ck = cj * W + ci;
        if (dd[ck] < this.hw + 1.1 && y >= hg[ck] - 0.5 && y < hg[ck] + 5.0) return;
        put(x, y, z, tile, leaf, snowCap, noShadow);
      };
      const putCross = (x, y, z, tile, rot = 0.25, sc = 0.45, h = 1.0, tiled = false) => {
        const lx = x - ox, lz = z - oz;
        if (lx < 0 || lz < 0 || lx >= size || lz >= size || y < 0 || y > 255) return;
        plants.crossScaled(lx + 0.5, y, lz + 0.5, tile, rot, sc, h, 0.88, 1.0, tiled);
      };
      for (let cz = c0z; cz <= c1z; cz++) for (let cx = c0x; cx <= c1x; cx++) {
        const t = this.treeAtCell(cx, cz);
        if (t) {
          // On S=2 (64-128m away), skip tiny sub-pixel tree cross-decor (coral fans/azalea twigs) while keeping tall kelp_grove!
          const treeCross = (S === 1 || t.type === 'kelp_grove' || t.type === 'magma_vent') ? putCross : null;
          this.buildTree(t, putFoliage, treeCross);
        }
      }
      for (let cz = Math.floor((oz - 4) / DECOR_G); cz <= Math.floor((oz + size + 4) / DECOR_G); cz++)
        for (let cx = Math.floor((ox - 4) / DECOR_G); cx <= Math.floor((ox + size + 4) / DECOR_G); cx++) {
          const t = this.decorAtCell(cx, cz);
          if (!t) continue;
          // On S=2 (64m tiles), skip tiny ground decor to cut vertex & shadow cost
          if (S >= 2 && (t.type === 'shrub' || t.type === 'berry' || t.type === 'bones' || t.type === 'drift' || t.type === 'coral_cluster' || t.type === 'sculk_tendril')) continue;
          this.buildDecor(t, putFoliage, putCross);
        }
      const hAt = (lx, lz) => {
        const i = clamp(Math.floor(lx / S) + 1, 0, W - 1), j = clamp(Math.floor(lz / S) + 1, 0, W - 1);
        return hg[j * W + i];
      };
      if (this.st === 'shore') this.buildStreet(ox, oz, size, put);
      if (this.isCave) this.buildCaveVault(ox, oz, size, put, ceilPut, putCross, S);
      if (this.st === 'nether') this.buildNetherRoof(ox, oz, size, put, ceilPut, putCross, S);
      if (this._arches && this._arches.length) this.buildBiomeArches(ox, oz, size, put, ceilPut, putCross, S);
      if (this.track.cross) this.buildBridge(ox, oz, size, put);
      const opaqueOf = { [A.leaves]: A.leaves_o, [A.jungleleaves]: A.jungleleaves_o, [A.pine_needles]: A.pine_needles_o, [A.aspen_leaves]: A.aspen_leaves_o, [A.acacia_leaves]: A.acacia_leaves_o, [A.cherry_leaves]: A.cherry_leaves_o, [A.darkoak_leaves]: A.darkoak_leaves_o };
      // 3D occupancy check for baked per-vertex Minecraft AO (includes terrain contact AO)
      const occ = (px, py, pz) => {
        if (py < 0) return 1;
        if (py < hAt(px, pz) - 0.01) return 1;
        if (px < -1 || pz < -1 || px > size || pz > size || py > 255) return 0;
        const vv = vox.get((py << 16) | ((pz + 1) << 8) | (px + 1));
        return vv !== undefined ? 1 : 0;
      };
      const ao4 = (s1, s2, c, tbl) => tbl[s1 && s2 ? 3 : s1 + s2 + c];
      for (const [key, v] of vox) {
        const lx = (key & 255) - 1, lz = ((key >> 8) & 255) - 1, y = key >> 16;
        if (lx < 0 || lz < 0 || lx >= size || lz >= size) continue;
        if (y < hAt(lx, lz) - 0.01) continue;
        let tile = v & 255; const leaf = !!(v & 256);
        const dst = (v & 1024) ? ceilGeo : geo;
        if (leaf && S > 1) tile = opaqueOf[tile] ?? tile;
        const tbl = leaf ? AO_LEAF : AO;
        for (let f = 0; f < 6; f++) {
          const nx = lx + (f === 0 ? 1 : f === 1 ? -1 : 0), ny = y + (f === 4 ? 1 : f === 5 ? -1 : 0), nz = lz + (f === 2 ? 1 : f === 3 ? -1 : 0);
          const nv = vox.get((ny << 16) | ((nz + 1) << 8) | (nx + 1));
          if (nv !== undefined && (!(nv & 256) || leaf)) continue;
          if (ny < hAt(nx, nz) - 0.01) continue;
          let ft = tile;
          if (f >= 4 && !leaf) {
            if (tile === A.tree) ft = A.tree_top; else if (tile === A.jungletree) ft = A.jungletree_top; else if (tile === A.pine) ft = A.pine_top;
            else if (tile === A.aspen) ft = A.aspen_top; else if (tile === A.cherry_log) ft = A.cherry_log_top; else if (tile === A.darkoak) ft = A.darkoak_top; else if (tile === A.mush_stem) ft = A.mush_stem; else if (tile === A.crimson_stem || tile === A.warped_stem) ft = tile; else if (tile === A.acacia) ft = A.acacia_top; else if (tile === A.cactus) ft = A.cactus_top; else if (tile === A.basalt) ft = A.basalt_top;
          }
          const fsh = leaf ? ((f === 5 ? 0.78 : f === 4 ? 1.0 : 0.94) * (0.94 + 0.10 * hash2(ox + lx + y * 3, oz + lz - y * 5, 97))) : FACE_SHADE[f];
          // On S>=2 (64m+ tiles), skip 8-tap per-face Map AO probes (~2.5x faster worker meshing on dense caves/forests!)
          if (S >= 2) {
            dst.cubeAO(f, lx, y, lz, ft, fsh, fsh, fsh, fsh, ox, oz);
            continue;
          }
          let a0, a1, a2, a3;
          if (f === 0) {
            const ym = occ(nx, y - 1, lz), yp = occ(nx, y + 1, lz), zm = occ(nx, y, lz - 1), zp = occ(nx, y, lz + 1);
            a0 = fsh * ao4(ym, zm, occ(nx, y - 1, lz - 1), tbl);
            a1 = fsh * ao4(yp, zm, occ(nx, y + 1, lz - 1), tbl);
            a2 = fsh * ao4(yp, zp, occ(nx, y + 1, lz + 1), tbl);
            a3 = fsh * ao4(ym, zp, occ(nx, y - 1, lz + 1), tbl);
          } else if (f === 1) {
            const ym = occ(nx, y - 1, lz), yp = occ(nx, y + 1, lz), zm = occ(nx, y, lz - 1), zp = occ(nx, y, lz + 1);
            a0 = fsh * ao4(ym, zp, occ(nx, y - 1, lz + 1), tbl);
            a1 = fsh * ao4(yp, zp, occ(nx, y + 1, lz + 1), tbl);
            a2 = fsh * ao4(yp, zm, occ(nx, y + 1, lz - 1), tbl);
            a3 = fsh * ao4(ym, zm, occ(nx, y - 1, lz - 1), tbl);
          } else if (f === 2) {
            const xm = occ(lx - 1, y, nz), xp = occ(lx + 1, y, nz), ym = occ(lx, y - 1, nz), yp = occ(lx, y + 1, nz);
            a0 = fsh * ao4(xp, ym, occ(lx + 1, y - 1, nz), tbl);
            a1 = fsh * ao4(xp, yp, occ(lx + 1, y + 1, nz), tbl);
            a2 = fsh * ao4(xm, yp, occ(lx - 1, y + 1, nz), tbl);
            a3 = fsh * ao4(xm, ym, occ(lx - 1, y - 1, nz), tbl);
          } else if (f === 3) {
            const xm = occ(lx - 1, y, nz), xp = occ(lx + 1, y, nz), ym = occ(lx, y - 1, nz), yp = occ(lx, y + 1, nz);
            a0 = fsh * ao4(xm, ym, occ(lx - 1, y - 1, nz), tbl);
            a1 = fsh * ao4(xm, yp, occ(lx - 1, y + 1, nz), tbl);
            a2 = fsh * ao4(xp, yp, occ(lx + 1, y + 1, nz), tbl);
            a3 = fsh * ao4(xp, ym, occ(lx + 1, y - 1, nz), tbl);
          } else if (f === 4) {
            const xm = occ(lx - 1, ny, lz), xp = occ(lx + 1, ny, lz), zm = occ(lx, ny, lz - 1), zp = occ(lx, ny, lz + 1);
            a0 = fsh * ao4(xm, zm, occ(lx - 1, ny, lz - 1), tbl); // (x0,z0)
            a1 = fsh * ao4(xm, zp, occ(lx - 1, ny, lz + 1), tbl); // (x0,z1)
            a2 = fsh * ao4(xp, zp, occ(lx + 1, ny, lz + 1), tbl); // (x1,z1)
            a3 = fsh * ao4(xp, zm, occ(lx + 1, ny, lz - 1), tbl); // (x1,z0)
          } else {
            const xm = occ(lx - 1, ny, lz), xp = occ(lx + 1, ny, lz), zm = occ(lx, ny, lz - 1), zp = occ(lx, ny, lz + 1);
            a0 = fsh * ao4(xm, zm, occ(lx - 1, ny, lz - 1), tbl); // (x0,z0)
            a1 = fsh * ao4(xp, zm, occ(lx + 1, ny, lz - 1), tbl); // (x1,z0)
            a2 = fsh * ao4(xp, zp, occ(lx + 1, ny, lz + 1), tbl); // (x1,z1)
            a3 = fsh * ao4(xm, zp, occ(lx - 1, ny, lz + 1), tbl); // (x0,z1)
          }
          dst.cubeAO(f, lx, y, lz, ft, a0, a1, a2, a3, ox, oz);
        }
      }
    } else {
      if (S === 2) {
        for (let cz = Math.floor(oz / DECOR_G); cz <= Math.floor((oz + size) / DECOR_G); cz++)
          for (let cx = Math.floor(ox / DECOR_G); cx <= Math.floor((ox + size) / DECOR_G); cx++) {
            const t = this.decorAtCell(cx, cz);
            if (!t || t.type !== 'rock') continue;
            const lx = t.x - ox, lz = t.z - oz;
            if (lx < 0 || lz < 0 || lx >= size || lz >= size) continue;
            geo.box(lx + 0.5 - t.rad, t.y, lz + 0.5 - t.rad, lx + 0.5 + t.rad, t.y + t.rad + 0.6, lz + 0.5 + t.rad, this.st === 'arctic' ? A.snow : this.st === 'desert' ? A.desert_stone : this.st === 'nether' ? A.netherrack : this.st === 'deepdark' ? (A.tuff ?? A.basalt) : this.st === 'badlands' ? A.tc_orange : this.st === 'ocean' ? A.stone : this.st === 'shore' || this.st === 'peaks' ? A.stone : A.mossycobble, 0.85, ox, oz);
          }
      }
      // Watertight stitched non-shadow-casting far-LOD vaulted Nether roof (zero Venetian-blind sky slits on slopes!)
      if (this.st === 'nether' && S <= 8) {
        const blkT = A.blackstone ?? A.basalt;
        const ceilAt = (wx, wz) => {
          const q = this.track.near(wx, wz, false);
          const u = clamp(q.d / 86, 0, 1);
          return q.h + 58 - 14 * u * u;
        };
        for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) {
          const k = j * W + i;
          if (dd[k] > 88) continue;
          const x0 = (i - 1) * S, z0 = (j - 1) * S, x1 = x0 + S, z1 = z0 + S;
          const wx = ox + x0, wz = oz + z0;
          const y00 = ceilAt(wx, wz), y10 = ceilAt(wx + S, wz);
          const y11 = ceilAt(wx + S, wz + S), y01 = ceilAt(wx, wz + S);
          const rr = hash2(wx, wz, 87);
          const rt = (rr < 0.004 && dd[k] > 24) ? A.glowstone : rr < 0.78 ? A.netherrack : blkT;
          ceilGeo.bottomH(x0, z0, x1, z1, y00, y10, y11, y01, rt, 0.80, wx, wz);
        }
      }
      // Watertight stitched non-shadow-casting far-LOD organic cave roof up to S=16 so ZERO sky ever peeks down long straights!
      if (this.isCave && S <= 16) {
        const deepT = A.deepslate ?? A.basalt;
        const tuffT = A.tuff ?? A.stone;
        const sculkT = A.sculk ?? A.dark_prismarine;
        const caveCeilAt = (wx, wz) => {
          const q = this.track.near(wx, wz, false);
          const prof = this.caveProfile(q.s, q.lat);
          const u = clamp(q.d / prof.halfW, 0, 1);
          const minRoadH = prof.openness < 0.25 ? 14 : 16;
          return q.h + Math.max(minRoadH, prof.ceilH - (prof.ceilH - minRoadH) * Math.pow(u, 1.85));
        };
        for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) {
          const k = j * W + i;
          if (dd[k] > 108) continue;
          const x0 = (i - 1) * S, z0 = (j - 1) * S, x1 = x0 + S, z1 = z0 + S;
          const wx = ox + x0, wz = oz + z0;
          const q = this.track.near(wx + S * 0.5, wz + S * 0.5, false);
          const prof = this.caveProfile(q.s, q.lat);
          if (dd[k] > prof.halfW + 10) continue;
          const y00 = caveCeilAt(wx, wz), y10 = caveCeilAt(wx + S, wz);
          const y11 = caveCeilAt(wx + S, wz + S), y01 = caveCeilAt(wx, wz + S);
          const isLush = prof.sub === 'lush_river' || prof.sub === 'lush_waterfall';
          const rr = hash2(wx, wz, 87);
          const rt = isLush ? (rr < 0.58 ? A.moss : rr < 0.84 ? tuffT : deepT) : (rr < 0.52 ? sculkT : deepT);
          ceilGeo.bottomH(x0, z0, x1, z1, y00, y10, y11, y01, rt, 0.44, wx, wz);
        }
      }
      if (S >= 4 && S <= 8 && this._arches && this._arches.length) {
        this.emitArchProxies(ox, oz, size, geo);
      }
      const tKeep = S >= 16 ? 0.075 : S >= 8 ? 0.22 : 1.0;
      const tStep = S >= 16 ? 2 : 1;
      for (let cz = c0z; cz <= c1z; cz += tStep) for (let cx = c0x; cx <= c1x; cx += tStep) {
        // Decimate far-LOD cells BEFORE calling treeAtCell() (skips 78-92% of column queries on S=8/S=16!)
        if (S >= 8 && hash2(cx, cz, 404) > tKeep) continue;
        const t = this.treeAtCell(cx, cz);
        if (!t) continue;
        if (S >= 8 && (t.type === 'bush' || t.type === 'cbush' || t.type === 'cactus' || t.type === 'glow' || t.type === 'deadbush')) continue;
        const grow = S >= 16 ? 1.85 : S >= 8 ? 1.38 : 1;
        const lx = t.x - ox, lz = t.z - oz;
        if (lx < 0 || lz < 0 || lx >= size || lz >= size) continue;
        const p = this.treeProxy(t);
        if (!p) continue;
        if (!p.solid) p.rad *= grow;
        const tTone = 0.86 + 0.10 * hash2(cx, cz, 409);
        if (S >= 8) {
          // Crisp lean silhouette: 2-tier cone for pines/stalagmites/spires, single canopy box for broadleafs
          if (p.cone && S === 8) {
            const hgt = p.y1 - p.y0;
            geo.boxNoBottom(lx + 0.5 - p.rad, t.y + p.y0, lz + 0.5 - p.rad, lx + 0.5 + p.rad, t.y + p.y0 + hgt * 0.55, lz + 0.5 + p.rad, p.tile, tTone, ox, oz);
            geo.boxNoBottom(lx + 0.5 - p.rad * 0.52, t.y + p.y0 + hgt * 0.55, lz + 0.5 - p.rad * 0.52, lx + 0.5 + p.rad * 0.52, t.y + p.y1, lz + 0.5 + p.rad * 0.52, p.tile, tTone * 1.04, ox, oz);
          } else {
            geo.boxNoBottom(lx + 0.5 - p.rad, t.y + p.y0 * 0.5, lz + 0.5 - p.rad, lx + 0.5 + p.rad, t.y + p.y1, lz + 0.5 + p.rad, p.tile, tTone, ox, oz);
          }
        } else {
          if (p.trunk && p.y0 > 0) geo.boxNoBottom(lx + 0.5 - 0.5, t.y, lz, lx + 1, t.y + p.y0, lz + 1, p.trunk, 0.9, ox, oz);
          if (p.cone) {
            const steps = 2, hgt = p.y1 - p.y0;
            for (let s = 0; s < steps; s++) {
              const rad = p.rad * (1 - s / steps) + 0.5;
              geo.boxNoBottom(lx + 0.5 - rad, t.y + p.y0 + hgt * s / steps, lz + 0.5 - rad, lx + 0.5 + rad, t.y + p.y0 + hgt * (s + 1) / steps, lz + 0.5 + rad, p.tile, tTone, ox, oz);
            }
          } else geo.boxNoBottom(lx + 0.5 - p.rad, t.y + p.y0, lz + 0.5 - p.rad, lx + 0.5 + p.rad, t.y + p.y1, lz + 0.5 + p.rad, p.tile, tTone, ox, oz);
        }
      }
    }
    const maxStructProxyS = Math.max(this.structMaxS, 16);
    if (S <= maxStructProxyS) {
      // Switch to ultra-lean structure silhouettes at S>=4 (128m+): slashes worker meshing & triangle count 5-10x
      const useProxy = S >= 4;
      const ao4s = (s1, s2, c) => AO[s1 && s2 ? 3 : s1 + s2 + c];
      const fastStructAO = S >= 2;
      for (const st of this.structsNear(ox, oz, ox + size, oz + size, !useProxy)) {
        if (st.x < ox || st.x >= ox + size || st.z < oz || st.z >= oz + size) continue;
        if (useProxy) {
          if (S >= 16 && !isMajorStructure(st.type)) continue;
          emitStructureProxy(this, st, geo, ox, oz);
          continue;
        }
        if (S > this.structMaxS) continue;
        const svox = st.vox;
        if (!svox) continue;
        const gbT = A.glow_berries ?? -1;
        const wvT = A.weeping_vines ?? -1;
        const chT = A.chain ?? -1;
        const lanT = A.lantern ?? -1;
        const spT = A.sea_pickle ?? -1;
        const bubT = A.bubbles ?? -1;
        const isCutout = (t) => t === A.glass || t === A.vine || t === gbT || t === A.water || t === wvT || t === chT || t === lanT || t === spT || t === bubT;
        const socc = (qx, qy, qz) => {
          const nt = svox.get(vkey(qx, qy, qz));
          return (nt !== undefined && !isCutout(nt)) ? 1 : 0;
        };
        for (const [key, tile] of svox) {
          const dx = (key & 255) - 128, dy = (key >> 16) - 64, dz = ((key >> 8) & 255) - 128;
          const wx = st.x + dx, wz = st.z + dz, y = st.y + dy;
          const gk = dx * 1000 + dz;
          let gh = st.ground.get(gk);
          if (gh === undefined) { gh = this.column(wx, wz).h; st.ground.set(gk, gh); }
          if (y < gh - 1.01) continue;
          const lx = wx - ox, lz = wz - oz;
          const isVine = tile === A.vine || tile === gbT || tile === wvT || tile === chT || tile === lanT || tile === spT || tile === bubT;
          for (let f = 0; f < 6; f++) {
            const nx = dx + (f === 0 ? 1 : f === 1 ? -1 : 0), ny = dy + (f === 4 ? 1 : f === 5 ? -1 : 0), nz = dz + (f === 2 ? 1 : f === 3 ? -1 : 0);
            const nt = svox.get(vkey(nx, ny, nz));
            if (nt !== undefined && !isCutout(nt) && !isVine) continue;
            if (nt !== undefined && isVine && nt === tile) continue;
            const fsh = FACE_SHADE[f];
            if (fastStructAO) {
              geo.cubeAO(f, lx, y, lz, tile, fsh, fsh, fsh, fsh, ox, oz);
              continue;
            }
            let a0, a1, a2, a3;
            if (f === 0) {
              const ym = socc(nx, dy - 1, dz), yp = socc(nx, dy + 1, dz), zm = socc(nx, dy, dz - 1), zp = socc(nx, dy, dz + 1);
              a0 = fsh * ao4s(ym, zm, socc(nx, dy - 1, dz - 1)); a1 = fsh * ao4s(yp, zm, socc(nx, dy + 1, dz - 1));
              a2 = fsh * ao4s(yp, zp, socc(nx, dy + 1, dz + 1)); a3 = fsh * ao4s(ym, zp, socc(nx, dy - 1, dz + 1));
            } else if (f === 1) {
              const ym = socc(nx, dy - 1, dz), yp = socc(nx, dy + 1, dz), zm = socc(nx, dy, dz - 1), zp = socc(nx, dy, dz + 1);
              a0 = fsh * ao4s(ym, zp, socc(nx, dy - 1, dz + 1)); a1 = fsh * ao4s(yp, zp, socc(nx, dy + 1, dz + 1));
              a2 = fsh * ao4s(yp, zm, socc(nx, dy + 1, dz - 1)); a3 = fsh * ao4s(ym, zm, socc(nx, dy - 1, dz - 1));
            } else if (f === 2) {
              const xm = socc(dx - 1, dy, nz), xp = socc(dx + 1, dy, nz), ym = socc(dx, dy - 1, nz), yp = socc(dx, dy + 1, nz);
              a0 = fsh * ao4s(xp, ym, socc(dx + 1, dy - 1, nz)); a1 = fsh * ao4s(xp, yp, socc(dx + 1, dy + 1, nz));
              a2 = fsh * ao4s(xm, yp, socc(dx - 1, dy + 1, nz)); a3 = fsh * ao4s(xm, ym, socc(dx - 1, dy - 1, nz));
            } else if (f === 3) {
              const xm = socc(dx - 1, dy, nz), xp = socc(dx + 1, dy, nz), ym = socc(dx, dy - 1, nz), yp = socc(dx, dy + 1, nz);
              a0 = fsh * ao4s(xm, ym, socc(dx - 1, dy - 1, nz)); a1 = fsh * ao4s(xm, yp, socc(dx - 1, dy + 1, nz));
              a2 = fsh * ao4s(xp, yp, socc(dx + 1, dy + 1, nz)); a3 = fsh * ao4s(xp, ym, socc(dx + 1, dy - 1, nz));
            } else if (f === 4) {
              const xm = socc(dx - 1, ny, dz), xp = socc(dx + 1, ny, dz), zm = socc(dx, ny, dz - 1), zp = socc(dx, ny, dz + 1);
              a0 = fsh * ao4s(xm, zm, socc(dx - 1, ny, dz - 1)); a1 = fsh * ao4s(xm, zp, socc(dx - 1, ny, dz + 1));
              a2 = fsh * ao4s(xp, zp, socc(dx + 1, ny, dz + 1)); a3 = fsh * ao4s(xp, zm, socc(dx + 1, ny, dz - 1));
            } else {
              const xm = socc(dx - 1, ny, dz), xp = socc(dx + 1, ny, dz), zm = socc(dx, ny, dz - 1), zp = socc(dx, ny, dz + 1);
              a0 = fsh * ao4s(xm, zm, socc(dx - 1, ny, dz - 1)); a1 = fsh * ao4s(xp, zm, socc(dx + 1, ny, dz - 1));
              a2 = fsh * ao4s(xp, zp, socc(dx + 1, ny, dz + 1)); a3 = fsh * ao4s(xm, zp, socc(dx - 1, ny, dz + 1));
            }
            geo.cubeAO(f, lx, y, lz, tile, a0, a1, a2, a3, ox, oz);
          }
        }
      }
    }
    const parts = [];
    const mk = (b, kind, cast) => { if (b.count) parts.push({ kind, cast, a: b.arrays() }); };
    mk(geo, 'solid', S <= 2);
    mk(ceilGeo, 'solid', false);
    mk(plants, 'plant', false);
    mk(water, 'water', false);
    mk(lava, 'lava', false);
    return parts;
  }

  plantFor(x, z, top, h = 0) {
    const fd = this.floraDensity;
    if (fd <= 0) return -1;
    const r = hash2(x, z, 31);
    if (fd < 1 && hash2(x, z, 37) > fd) return -1;
    const A = this.A, k = this.st;
    const patch = this.noise3.n2(x / 18, z / 18);
    if (k === 'taiga' && (top === A.grass || top === A.coniferous_litter)) {
      if (top === A.coniferous_litter && r < 0.42) return r < 0.30 ? A.p_fern : A.p_mushroom;
      if (r < 0.38 + 0.20 * patch) return r < 0.16 ? A.p_fern : r < 0.28 ? A.p_grass : A.p_grass2;
      if (patch > 0.14 && r < 0.60) return [A.p_rose, A.p_dandelion, A.p_tulip, A.p_viola][Math.floor(r * 1000) & 3];
    } else if (k === 'jungle' && (top === A.litter || top === A.grass)) {
      if (patch > 0.30 && r < 0.15) return -2;
      if (r < 0.36) return r < 0.19 ? A.p_junglegrass : A.p_fern;
      if (patch < -0.25 && r < 0.44) return [A.p_rose, A.p_tulip, A.p_viola, A.p_grass2][Math.floor(r * 1000) & 3];
      if (r < 0.40) return A.p_grass2;
    } else if (k === 'desert') {
      if (top === A.grass && r < 0.52) return r < 0.28 ? A.p_grass2 : [A.p_dandelion, A.p_tulip][Math.floor(r * 1000) & 1];
      if ((top === A.sandstone || top === A.desert_sandstone) && r < 0.12) return r < 0.07 ? A.p_dry_grass : A.p_dry_shrub;
      if (r < 0.028) return A.p_dry_shrub;
      if (r < 0.048) return A.p_dry_grass;
    } else if (k === 'nether') {
      if ((top === A.crimson_nylium || top === A.warped_nylium) && r < 0.18) return r < 0.12 ? A.p_mushroom : A.p_dry_shrub;
      if (r < 0.022) return A.p_mushroom;
    } else if (k === 'plains' && top === A.grass) {
      // Image 12: Expansive sunlit wildflower & golden-sunflower meadows!
      if (patch > 0.0 && r < 0.66) return r < 0.42 ? A.p_dandelion : A.p_grass2;
      if (r < 0.44) return r < 0.22 ? A.p_grass : A.p_grass2;
      if (patch < -0.18 && r < 0.64) return [A.p_dandelion, A.p_rose, A.p_tulip, A.p_viola][Math.floor(r * 1000) & 3];
    } else if (k === 'shore') {
      if (h < this.water - 0.5) {
        if (top === A.sand && r < 0.18) return A.p_seagrass;
        if (top !== A.sand && top !== A.gravel && r < 0.18) return r < 0.09 ? A.p_coral_a : A.p_coral_b;
        if (top === A.gravel && patch > 0.18 && r < 0.07 && h < this.water - 6) return -3;
        return -1;
      }
      if (top === A.grass) {
        // Rich Mediterranean cliffside wildflowers & sun-kissed greenery (zero impact on Monaco road!)
        if (r < 0.24) return r < 0.13 ? A.p_grass : r < 0.20 ? A.p_grass2 : A.p_fern;
        if (patch > 0.14 && r < 0.40) return [A.p_rose, A.p_dandelion, A.p_tulip, A.p_viola][Math.floor(r * 1000) & 3];
      }
    } else if (k === 'ocean') {
      if (top === A.sand || top === A.silver_sand) {
        if (patch > 0.02 && r < 0.24) return -3;
        if (A.sea_pickle != null && r < 0.08) return A.sea_pickle;
        if (r < 0.48) return A.p_seagrass;
      } else if (top === A.gravel || top === A.stone) {
        if (r < 0.18) return -3;
        if (r < 0.34) return A.p_seagrass;
      } else if (top !== A.clay && top !== A.magma && top !== A.obsidian) {
        if (A.sea_pickle != null && r < 0.12) return A.sea_pickle;
        if (r < 0.52) return r < 0.28 ? A.p_coral_a : A.p_coral_b;
      }
    } else if (k === 'darkforest') {
      if (top === A.grass && r < 0.46) return r < 0.20 ? A.p_grass2 : r < 0.36 ? A.p_fern : [A.p_viola, A.p_rose][Math.floor(r * 1000) & 1];
      if (top === A.coniferous_litter && r < 0.24) return r < 0.15 ? A.p_mushroom : A.p_fern;
      if (top === A.moss && r < 0.34) return r < 0.24 ? A.p_fern : A.p_mushroom;
    } else if (k === 'cherry' && top === A.grass) {
      // Image 7: Generous pink cherry petal carpets & lush tall green grass across terraced hillsides!
      if (r < 0.72 + 0.20 * Math.max(0, patch)) return r < 0.54 ? A.p_petals : r < 0.64 ? A.p_grass2 : A.p_grass;
      if (patch < -0.20 && r < 0.76) return r < 0.70 ? A.p_grass2 : A.p_tulip;
    } else if (k === 'meadow' && top === A.grass) {
      // Image 10: Dense sunlit emerald fern, tall-grass & wildflower meadow clearings beneath towering Giant Redwoods!
      if (r < 0.46) return r < 0.20 ? A.p_grass2 : r < 0.35 ? A.p_fern : A.p_grass;
      if (r < 0.58 + 0.32 * (0.5 + 0.5 * patch)) return [A.p_rose, A.p_dandelion, A.p_tulip, A.p_viola][Math.floor(r * 1000) & 3];
    } else if (k === 'peaks') {
      if (top === A.grass && r < 0.42) return r < 0.16 ? [A.p_viola, A.p_dandelion, A.p_tulip][Math.floor(r * 1000) % 3] : r < 0.28 ? A.p_fern : A.p_grass2;
      if (top === A.stone && r < 0.022) return A.p_dry_shrub;
    } else if (k === 'badlands') {
      // Image 3: Lush riverbank dry grass, yellow desert blooms & dry shrubs along the canyon water!
      if ((top === A.dry_grass || top === A.grass) && r < 0.56) return r < 0.32 ? A.p_dry_grass : r < 0.44 ? A.p_grass : r < 0.50 ? A.p_dandelion : A.p_dry_shrub;
      if ((top === A.sand || top === A.desert_sand) && r < 0.18) return r < 0.10 ? A.p_dry_grass : r < 0.14 ? A.p_dry_shrub : A.p_dandelion;
      if (top === A.red_sand && r < 0.032) return r < 0.018 ? A.p_dry_shrub : A.p_dry_grass;
    } else if (k === 'arctic') {
      if (top === A.snow && r < 0.024) return A.p_dry_shrub;
      if ((top === A.sand || top === A.gravel) && r < 0.14) return A.p_dry_grass;
    } else if (k === 'deepdark') {
      // Lush Caves (Ref 3): rich emerald grass, ferns & blooming azalea petals on moss; Deep Dark: clean & minimal
      if (top === A.moss && r < 0.64) return r < 0.26 ? A.p_grass2 : r < 0.42 ? A.p_fern : r < 0.52 ? A.p_grass : r < 0.59 ? A.p_petals : A.p_rose;
      if (top === A.mossycobble && r < 0.32) return r < 0.20 ? A.p_fern : A.p_grass;
      if ((top === A.sculk || top === A.dark_prismarine) && r < 0.025) return A.p_mushroom;
    }
    return -1;
  }

  // Optional quality/detail hook for graphics-hud ('low' | 'medium' | 'high' | 'ultra' or custom options)
  setQuality(level, rebuild = false) {
    const presets = {
      low: { voxTreeMaxS: 1, floraDensity: 0.45, aoStrength: 0.85, structMaxS: 4, uploadBudgetMs: 1.0, maxUploadsPerFrame: 2 },
      medium: { voxTreeMaxS: 2, floraDensity: 0.75, aoStrength: 1.0, structMaxS: 8, uploadBudgetMs: 1.2, maxUploadsPerFrame: 3 },
      high: { voxTreeMaxS: 2, floraDensity: 1.0, aoStrength: 1.0, structMaxS: 8, uploadBudgetMs: 1.4, maxUploadsPerFrame: 3 },
      ultra: { voxTreeMaxS: 2, floraDensity: 1.2, aoStrength: 1.08, structMaxS: 8, uploadBudgetMs: 1.8, maxUploadsPerFrame: 4 },
    };
    const cfg = typeof level === 'string' ? (presets[level] || presets.high) : (level || {});
    if (cfg.quality && presets[cfg.quality]) Object.assign(cfg, presets[cfg.quality]);
    if (cfg.voxTreeMaxS != null) this.voxTreeMaxS = cfg.voxTreeMaxS;
    if (cfg.floraDensity != null) this.floraDensity = cfg.floraDensity;
    if (cfg.aoStrength != null) this.aoStrength = cfg.aoStrength;
    if (cfg.structMaxS != null) this.structMaxS = cfg.structMaxS;
    if (cfg.uploadBudgetMs != null) this.uploadBudgetMs = cfg.uploadBudgetMs;
    if (cfg.maxUploadsPerFrame != null) this.maxUploadsPerFrame = cfg.maxUploadsPerFrame;
    if (this.pool && this.pool.ok) {
      this.pool.setOptions({
        voxTreeMaxS: this.voxTreeMaxS,
        floraDensity: this.floraDensity,
        aoStrength: this.aoStrength,
        structMaxS: this.structMaxS,
      });
    }
    if (rebuild) this.rebuildTiles();
  }
  rebuildTiles() {
    for (const t of this.tiles.values()) this.disposeTile(t);
    this.tiles.clear();
    this.inflight.clear();
    this._uploadQueue.length = 0;
    this._lastUpdateX = 1e9;
    this._lastUpdateZ = 1e9;
    this._lastPending = 1;
  }

  dispose() {
    this._preloadCb = null;
    this._uploadQueue.length = 0;
    for (const t of this.tiles.values()) this.disposeTile(t);
    this.tiles.clear();
    if (this.backdropMesh) {
      this.group.remove(this.backdropMesh);
      this.backdropMesh = null;
    }
    if (this._roadMeshes) {
      for (const m of this._roadMeshes) this.group.remove(m);
      this._roadMeshes.length = 0;
    }
    if (this._roadDisposables) {
      for (const d of this._roadDisposables) if (d && typeof d.dispose === 'function') d.dispose();
      this._roadDisposables.length = 0;
    }
  }
}

// ---------------------------------------------------------------- geometry builder (typed-array, zero-GC hot path)
export class GeoBuilder {
  constructor(initVerts = 2048, coolAO = true) {
    this._cap = initVerts;
    this.p = new Float32Array(initVerts * 3);
    this.nm = new Int8Array(initVerts * 3);
    this.uv = new Float32Array(initVerts * 2);
    this.tl = new Uint8Array(initVerts);
    this.c = new Uint8Array(initVerts * 3);
    this.ix = new Uint32Array((initVerts >> 2) * 6);
    this.vCount = 0;
    this.iCount = 0;
    this.count = 0;
    this.mnx = 1e9; this.mny = 1e9; this.mnz = 1e9;
    this.mxx = -1e9; this.mxy = -1e9; this.mxz = -1e9;
    this.coolAO = coolAO;
  }
  reset(coolAO = this.coolAO) {
    this.vCount = 0;
    this.iCount = 0;
    this.count = 0;
    this.mnx = 1e9; this.mny = 1e9; this.mnz = 1e9;
    this.mxx = -1e9; this.mxy = -1e9; this.mxz = -1e9;
    this.coolAO = coolAO;
  }
  _grow(needV, needI) {
    if (needV > this._cap) {
      let cap = this._cap;
      while (cap < needV) cap <<= 1;
      const p = new Float32Array(cap * 3); p.set(this.p); this.p = p;
      const nm = new Int8Array(cap * 3); nm.set(this.nm); this.nm = nm;
      const uv = new Float32Array(cap * 2); uv.set(this.uv); this.uv = uv;
      const tl = new Uint8Array(cap); tl.set(this.tl); this.tl = tl;
      const c = new Uint8Array(cap * 3); c.set(this.c); this.c = c;
      this._cap = cap;
    }
    if (needI > this.ix.length) {
      let icap = this.ix.length || 3072;
      while (icap < needI) icap <<= 1;
      const ix = new Uint32Array(icap); ix.set(this.ix); this.ix = ix;
    }
  }
  _v(x, y, z, nx, ny, nz, u, v, t, a) {
    const vi = this.vCount++;
    const v3 = vi * 3, v2 = vi * 2;
    this.p[v3] = x; this.p[v3 + 1] = y; this.p[v3 + 2] = z;
    this.nm[v3] = Math.round(nx * 127); this.nm[v3 + 1] = Math.round(ny * 127); this.nm[v3 + 2] = Math.round(nz * 127);
    this.uv[v2] = u; this.uv[v2 + 1] = v;
    this.tl[vi] = t;
    const ac = a > 1 ? 1 : a < 0 ? 0 : a;
    if (this.coolAO && ac < 0.92) {
      // Luminous sky-bounce shadow tint (cool blue lift without crushing red/green into black)
      const sh = (0.92 - ac) * 0.11;
      this.c[v3] = (ac * (1 - sh * 0.65) * 255 + 0.5) | 0;
      this.c[v3 + 1] = (ac * (1 - sh * 0.22) * 255 + 0.5) | 0;
      this.c[v3 + 2] = (Math.min(1, ac * (1 + sh * 0.55)) * 255 + 0.5) | 0;
    } else {
      const b = (ac * 255 + 0.5) | 0;
      this.c[v3] = b; this.c[v3 + 1] = b; this.c[v3 + 2] = b;
    }
    if (x < this.mnx) this.mnx = x; if (x > this.mxx) this.mxx = x;
    if (y < this.mny) this.mny = y; if (y > this.mxy) this.mxy = y;
    if (z < this.mnz) this.mnz = z; if (z > this.mxz) this.mxz = z;
  }
  _q(flip) {
    const s = this.count * 4, k = this.iCount, ix = this.ix;
    if (flip) { ix[k] = s + 1; ix[k + 1] = s + 2; ix[k + 2] = s + 3; ix[k + 3] = s + 1; ix[k + 4] = s + 3; ix[k + 5] = s; }
    else { ix[k] = s; ix[k + 1] = s + 1; ix[k + 2] = s + 2; ix[k + 3] = s; ix[k + 4] = s + 2; ix[k + 5] = s + 3; }
    this.iCount = k + 6;
    this.count++;
  }
  top(x0, z0, x1, z1, y, t, a00, a10, a11, a01, wx, wz) {
    if (this.vCount + 4 > this._cap || this.iCount + 6 > this.ix.length) this._grow(this.vCount + 4, this.iCount + 6);
    const du = x1 - x0, dv = z1 - z0;
    this._v(x0, y, z0, 0, 1, 0, wx, wz, t, a00);
    this._v(x0, y, z1, 0, 1, 0, wx, wz + dv, t, a01);
    this._v(x1, y, z1, 0, 1, 0, wx + du, wz + dv, t, a11);
    this._v(x1, y, z0, 0, 1, 0, wx + du, wz, t, a10);
    this._q(a00 + a11 < a01 + a10);
  }
  flat(x0, z0, x1, z1, y, u = 1.0, v = 0.0) {
    if (this.vCount + 4 > this._cap || this.iCount + 6 > this.ix.length) this._grow(this.vCount + 4, this.iCount + 6);
    this._v(x0, y, z0, 0, 1, 0, u, v, 0, 1); this._v(x0, y, z1, 0, 1, 0, u, v, 0, 1);
    this._v(x1, y, z1, 0, 1, 0, u, v, 0, 1); this._v(x1, y, z0, 0, 1, 0, u, v, 0, 1);
    this._q(false);
  }
  waterQuad(x0, z0, x1, z1, y, u00, v00, u10, v10, u11, v11, u01, v01) {
    if (this.vCount + 4 > this._cap || this.iCount + 6 > this.ix.length) this._grow(this.vCount + 4, this.iCount + 6);
    this._v(x0, y, z0, 0, 1, 0, u00, v00, 0, 1);
    this._v(x0, y, z1, 0, 1, 0, u01, v01, 0, 1);
    this._v(x1, y, z1, 0, 1, 0, u11, v11, 0, 1);
    this._v(x1, y, z0, 0, 1, 0, u10, v10, 0, 1);
    this._q(false);
  }
  topH(x0, z0, x1, z1, y00, y10, y11, y01, t, wx, wz) {
    if (this.vCount + 4 > this._cap || this.iCount + 6 > this.ix.length) this._grow(this.vCount + 4, this.iCount + 6);
    const du = x1 - x0, dv = z1 - z0;
    const nx = ((y00 + y01) - (y10 + y11)) / (2 * du), nz = ((y00 + y10) - (y01 + y11)) / (2 * dv);
    const l = Math.hypot(nx, 1, nz);
    const a = nx / l, b = 1 / l, c = nz / l;
    this._v(x0, y00, z0, a, b, c, wx, wz, t, 1);
    this._v(x0, y01, z1, a, b, c, wx, wz + dv, t, 1);
    this._v(x1, y11, z1, a, b, c, wx + du, wz + dv, t, 1);
    this._v(x1, y10, z0, a, b, c, wx + du, wz, t, 1);
    this._q(false);
  }
  // dir: 0 +x, 1 -x, 2 +z, 3 -z
  side(dir, x0, z0, x1, z1, y0, y1, t, lowAO, wx, wz, a0 = lowAO, a1 = 1, a2 = 1, a3 = lowAO) {
    if (this.vCount + 4 > this._cap || this.iCount + 6 > this.ix.length) this._grow(this.vCount + 4, this.iCount + 6);
    if (dir === 0) {
      this._v(x1, y0, z0, 1, 0, 0, wz, y0, t, a0); this._v(x1, y1, z0, 1, 0, 0, wz, y1, t, a1);
      this._v(x1, y1, z1, 1, 0, 0, wz + (z1 - z0), y1, t, a2); this._v(x1, y0, z1, 1, 0, 0, wz + (z1 - z0), y0, t, a3);
    } else if (dir === 1) {
      this._v(x0, y0, z1, -1, 0, 0, wz + (z1 - z0), y0, t, a0); this._v(x0, y1, z1, -1, 0, 0, wz + (z1 - z0), y1, t, a1);
      this._v(x0, y1, z0, -1, 0, 0, wz, y1, t, a2); this._v(x0, y0, z0, -1, 0, 0, wz, y0, t, a3);
    } else if (dir === 2) {
      this._v(x1, y0, z1, 0, 0, 1, wx + (x1 - x0), y0, t, a0); this._v(x1, y1, z1, 0, 0, 1, wx + (x1 - x0), y1, t, a1);
      this._v(x0, y1, z1, 0, 0, 1, wx, y1, t, a2); this._v(x0, y0, z1, 0, 0, 1, wx, y0, t, a3);
    } else {
      this._v(x0, y0, z0, 0, 0, -1, wx, y0, t, a0); this._v(x0, y1, z0, 0, 0, -1, wx, y1, t, a1);
      this._v(x1, y1, z0, 0, 0, -1, wx + (x1 - x0), y1, t, a2); this._v(x1, y0, z0, 0, 0, -1, wx + (x1 - x0), y0, t, a3);
    }
    this._q(a0 + a2 < a1 + a3);
  }
  cube(f, lx, y, lz, t, a, ox, oz) {
    const x0 = lx, x1 = lx + 1, z0 = lz, z1 = lz + 1, y0 = y, y1 = y + 1, wx = ox + lx, wz = oz + lz;
    if (f < 4) this.side(f, x0, z0, x1, z1, y0, y1, t, a, wx, wz, a, a, a, a);
    else if (f === 4) this.top(x0, z0, x1, z1, y1, t, a, a, a, a, wx, wz);
    else this.bottom(x0, z0, x1, z1, y0, t, a * 0.8, wx, wz);
  }
  cubeAO(f, lx, y, lz, t, a0, a1, a2, a3, ox, oz) {
    const x0 = lx, x1 = lx + 1, z0 = lz, z1 = lz + 1, y0 = y, y1 = y + 1, wx = ox + lx, wz = oz + lz;
    if (f < 4) this.side(f, x0, z0, x1, z1, y0, y1, t, a0, wx, wz, a0, a1, a2, a3);
    else if (f === 4) this.top(x0, z0, x1, z1, y1, t, a0, a3, a2, a1, wx, wz);
    else this.bottom(x0, z0, x1, z1, y0, t, a0, wx, wz, a0, a1, a2, a3);
  }
  bottom(x0, z0, x1, z1, y, t, a, wx, wz, a0 = a, a1 = a, a2 = a, a3 = a) {
    if (this.vCount + 4 > this._cap || this.iCount + 6 > this.ix.length) this._grow(this.vCount + 4, this.iCount + 6);
    this._v(x0, y, z0, 0, -1, 0, wx, wz, t, a0); this._v(x1, y, z0, 0, -1, 0, wx + (x1 - x0), wz, t, a1);
    this._v(x1, y, z1, 0, -1, 0, wx + (x1 - x0), wz + (z1 - z0), t, a2); this._v(x0, y, z1, 0, -1, 0, wx, wz + (z1 - z0), t, a3);
    this._q(a0 + a2 < a1 + a3);
  }
  bottomH(x0, z0, x1, z1, y00, y10, y11, y01, t, a, wx, wz) {
    if (this.vCount + 4 > this._cap || this.iCount + 6 > this.ix.length) this._grow(this.vCount + 4, this.iCount + 6);
    const du = x1 - x0, dv = z1 - z0;
    this._v(x0, y00, z0, 0, -1, 0, wx, wz, t, a);
    this._v(x1, y10, z0, 0, -1, 0, wx + du, wz, t, a);
    this._v(x1, y11, z1, 0, -1, 0, wx + du, wz + dv, t, a);
    this._v(x0, y01, z1, 0, -1, 0, wx, wz + dv, t, a);
    this._q(false);
  }
  box(x0, y0, z0, x1, y1, z1, t, a, ox, oz) {
    const wx = ox + x0, wz = oz + z0;
    this.top(x0, z0, x1, z1, y1, t, a, a, a, a, wx, wz);
    this.bottom(x0, z0, x1, z1, y0, t, a * 0.72, wx, wz);
    for (let d = 0; d < 4; d++) {
      const sh = d < 2 ? a * 0.87 : a * 0.92;
      this.side(d, x0, z0, x1, z1, y0, y1, t, sh * 0.90, wx, wz, sh * 0.90, sh, sh, sh * 0.90);
    }
  }
  boxNoBottom(x0, y0, z0, x1, y1, z1, t, a, ox, oz) {
    const wx = ox + x0, wz = oz + z0;
    this.top(x0, z0, x1, z1, y1, t, a, a, a, a, wx, wz);
    for (let d = 0; d < 4; d++) {
      const sh = d < 2 ? a * 0.87 : a * 0.92;
      this.side(d, x0, z0, x1, z1, y0, y1, t, sh * 0.90, wx, wz, sh * 0.90, sh, sh, sh * 0.90);
    }
  }
  cross(x, y, z, t, r) {
    this.crossScaled(x, y, z, t, r, 0.45, 1.0, 0.82, 1.0);
  }
  crossScaled(x, y, z, t, r, s = 0.45, h = 1.0, aBot = 0.84, aTop = 1.0, tiled = false) {
    if (this.vCount + 8 > this._cap || this.iCount + 12 > this.ix.length) this._grow(this.vCount + 8, this.iCount + 12);
    const ang = r * Math.PI;
    const ca = Math.cos(ang) * s, sa = Math.sin(ang) * s;
    const vTop = tiled ? Math.max(0.999, h - 0.001) : 0.999;
    this._v(x - ca, y, z - sa, 0, 1, 0, 0, 0, t, aBot);
    this._v(x - ca, y + h, z - sa, 0, 1, 0, 0, vTop, t, aTop);
    this._v(x + ca, y + h, z + sa, 0, 1, 0, 0.999, vTop, t, aTop);
    this._v(x + ca, y, z + sa, 0, 1, 0, 0.999, 0, t, aBot);
    this._q(false);
    this._v(x + sa, y, z - ca, 0, 1, 0, 0, 0, t, aBot);
    this._v(x + sa, y + h, z - ca, 0, 1, 0, 0, vTop, t, aTop);
    this._v(x - sa, y + h, z + ca, 0, 1, 0, 0.999, vTop, t, aTop);
    this._v(x - sa, y, z + ca, 0, 1, 0, 0.999, 0, t, aBot);
    this._q(false);
  }
  // plain typed arrays (transferable from a worker)
  arrays() {
    const v = this.vCount, ic = this.iCount;
    const ix = v >= 65535 ? this.ix.slice(0, ic) : new Uint16Array(this.ix.subarray(0, ic));
    return {
      p: this.p.slice(0, v * 3),
      nm: this.nm.slice(0, v * 3),
      uv: this.uv.slice(0, v * 2),
      tl: this.tl.slice(0, v),
      c: this.c.slice(0, v * 3),
      ix,
      bs: [(this.mnx + this.mxx) * 0.5, (this.mny + this.mxy) * 0.5, (this.mnz + this.mxz) * 0.5, 0.5 * Math.hypot(this.mxx - this.mnx, this.mxy - this.mny, this.mxz - this.mnz)],
    };
  }
  static toGeometry(a) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(a.p, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(a.nm, 3, true));
    g.setAttribute('uv', new THREE.BufferAttribute(a.uv, 2));
    g.setAttribute('tl', new THREE.BufferAttribute(a.tl, 1, false));
    g.setAttribute('color', new THREE.BufferAttribute(a.c, 3, true));
    g.setIndex(new THREE.BufferAttribute(a.ix, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(a.bs[0], a.bs[1], a.bs[2]), a.bs[3]);
    return g;
  }
  build() { return GeoBuilder.toGeometry(this.arrays()); }
}
