// Fixed racing line: a minimum-curvature path inside the track edges plus a speed profile.
// Colour: green = accelerate / full throttle, yellow = hold speed through the corner, red = brake.
import * as THREE from 'three';

import { Vehicle } from './physics.js';

// ---------------------------------------------------------------- path
// True minimum-curvature F1 racing line with arc-length IRLS weighting and late-apex bias.
// Minimises sum_j w_j * ||p_{j-1} - 2*p_j + p_{j+1}||^2 subject to |o_j| <= lim, where
// w_j = (ds_avg / ds_j)^3 * exitBias_j converts positional 2nd-differences into true
// integrated squared curvature (kappa^2 * ds) and subtly favours straighter corner exits
// (late apex on hairpins, symmetric minimum-curvature through fast sweepers & chicanes).
function solveOffsets(cx, cz, nx, nz, lim, o, sweeps, exitBias) {
  const M = cx.length;
  const w = new Float64Array(M);
  w.fill(1);
  // Precompute nominal chord length for weight normalisation
  let dsNom = 0;
  for (let j = 0; j < M; j++) {
    const jp1 = j + 1 < M ? j + 1 : 0;
    dsNom += Math.hypot(cx[jp1] - cx[j], cz[jp1] - cz[j]);
  }
  dsNom = Math.max(0.5, dsNom / M);

  const updateWeights = () => {
    for (let j = 0; j < M; j++) {
      const jm1 = j >= 1 ? j - 1 : M - 1;
      const jp1 = j + 1 < M ? j + 1 : 0;
      const px = cx[j] + nx[j] * o[j], pz = cz[j] + nz[j] * o[j];
      const pmx = cx[jm1] + nx[jm1] * o[jm1], pmz = cz[jm1] + nz[jm1] * o[jm1];
      const ppx = cx[jp1] + nx[jp1] * o[jp1], ppz = cz[jp1] + nz[jp1] * o[jp1];
      const ds = 0.5 * (Math.hypot(px - pmx, pz - pmz) + Math.hypot(ppx - px, ppz - pz));
      const ratio = dsNom / Math.max(dsNom * 0.45, ds);
      const wArc = Math.min(3.2, Math.max(0.35, ratio * ratio * ratio));
      w[j] = wArc * (exitBias ? exitBias[j] : 1);
    }
  };

  // Projected SOR (omega = 1.25 accelerates biharmonic convergence safely with box bounds)
  const omega = 1.25;
  const reweightEvery = Math.max(80, Math.floor(sweeps / 6));
  updateWeights();
  for (let it = 0; it < sweeps; it++) {
    if (it > 0 && it % reweightEvery === 0) updateWeights();
    for (let j = 0; j < M; j++) {
      const jm2 = j >= 2 ? j - 2 : j - 2 + M;
      const jm1 = j >= 1 ? j - 1 : M - 1;
      const jp1 = j + 1 < M ? j + 1 : 0;
      const jp2 = j + 2 < M ? j + 2 : j + 2 - M;
      const nxj = nx[j], nzj = nz[j];
      const cxj = cx[j], czj = cz[j];
      const om2 = o[jm2], om1 = o[jm1], op1 = o[jp1], op2 = o[jp2];

      const r0m = cx[jm2] - 2 * cx[jm1] + cxj + nx[jm2] * om2 - 2 * nx[jm1] * om1;
      const r1m = cz[jm2] - 2 * cz[jm1] + czj + nz[jm2] * om2 - 2 * nz[jm1] * om1;

      const r0c = cx[jm1] - 2 * cxj + cx[jp1] + nx[jm1] * om1 + nx[jp1] * op1;
      const r1c = cz[jm1] - 2 * czj + cz[jp1] + nz[jm1] * om1 + nz[jp1] * op1;

      const r0p = cxj - 2 * cx[jp1] + cx[jp2] - 2 * nx[jp1] * op1 + nx[jp2] * op2;
      const r1p = czj - 2 * cz[jp1] + cz[jp2] - 2 * nz[jp1] * op1 + nz[jp2] * op2;

      const wm = w[jm1], wc = w[j], wp = w[jp1];
      const num = (wm * r0m - 2 * wc * r0c + wp * r0p) * nxj + (wm * r1m - 2 * wc * r1c + wp * r1p) * nzj;
      const den = wm + 4 * wc + wp;
      const gs = -num / den;
      const v = o[j] + omega * (gs - o[j]);
      o[j] = v > lim ? lim : v < -lim ? -lim : v;
    }
  }
}

// Monotone cubic Hermite (Fritsch-Carlson) interpolation on a periodic grid.
// Never overshoots [-lim, +lim], eliminating hard-clip kinks at apex/wall touches.
function interpPeriodicMonotone(o, M, out, N, lim) {
  const m = new Float64Array(M);
  for (let j = 0; j < M; j++) {
    const jm = j > 0 ? j - 1 : M - 1;
    const jp = j + 1 < M ? j + 1 : 0;
    const d0 = o[j] - o[jm];
    const d1 = o[jp] - o[j];
    if (d0 * d1 <= 0) {
      m[j] = 0;
    } else {
      // harmonic mean preserves monotonicity and C1 smoothness
      m[j] = (2 * d0 * d1) / (d0 + d1);
    }
  }
  for (let i = 0; i < N; i++) {
    const f = (i * M) / N;
    const j = Math.floor(f);
    const t = f - j;
    const j0 = j % M;
    const j1 = (j + 1) % M;
    const t2 = t * t, t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    const v = h00 * o[j0] + h10 * m[j0] + h01 * o[j1] + h11 * m[j1];
    out[i] = v > lim ? lim : v < -lim ? -lim : v;
  }
}

export function computeRacingLine(track, halfW, margin = 1.35) {
  const N = track.N;
  const lim = Math.max(0.5, halfW - margin);
  // Precompute centerline absolute curvature for late-apex exit bias on tight corners
  const cK = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = (i - 8 + N) % N, b = (i + 8) % N;
    const ax = track.X[a] - track.X[i], az = track.Z[a] - track.Z[i];
    const bx = track.X[b] - track.X[i], bz = track.Z[b] - track.Z[i];
    const cr = ax * bz - az * bx;
    const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz), lc = Math.hypot(track.X[b] - track.X[a], track.Z[b] - track.Z[a]);
    cK[i] = Math.abs(2 * cr) / Math.max(1e-6, la * lb * lc);
  }
  // Smooth centerline curvature so exit-bias is clean and gentle
  const cKs = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    let s = 0;
    for (let k = -6; k <= 6; k++) s += cK[(i + k + N) % N];
    cKs[i] = s / 13;
  }

  let prev = null, prevM = 0;
  for (const D of [32, 16, 8, 4, 2]) {
    const M = Math.max(16, Math.floor(N / D));
    const cx = new Float64Array(M), cz = new Float64Array(M), nx = new Float64Array(M), nz = new Float64Array(M);
    const o = new Float64Array(M), exitBias = new Float64Array(M);
    for (let j = 0; j < M; j++) {
      const i = Math.floor(j * N / M);
      cx[j] = track.X[i]; cz[j] = track.Z[i]; nx[j] = -track.TZ[i]; nz[j] = track.TX[i];
      // Late-apex bias: on tight corners (|K| > 0.022) where curvature is opening up onto
      // a straighter exit, slightly weight exit curvature higher so the car rotates earlier
      // and straightens the exit onto the straight.
      const kPrev = cKs[(i - 18 + N) % N];
      const kNext = cKs[(i + 18) % N];
      const kHere = cKs[i];
      const tight = Math.min(1, Math.max(0, (Math.max(kPrev, kHere) - 0.020) / 0.045));
      const opening = Math.max(0, kPrev - kNext) / Math.max(0.015, kPrev + 0.015);
      exitBias[j] = 1 + 0.34 * tight * Math.min(1, opening * 1.4);
      if (prev) {
        const f = j * prevM / M, k = Math.floor(f), t = f - k;
        o[j] = prev[k % prevM] * (1 - t) + prev[(k + 1) % prevM] * t;
      }
    }
    const sweeps = D >= 16 ? 1800 : D === 8 ? 1000 : D === 4 ? 550 : 280;
    solveOffsets(cx, cz, nx, nz, lim, o, sweeps, exitBias);
    prev = o; prevM = M;
  }
  const o = prev, M = prevM;
  // Dense 1 m line via zero-overshoot monotone cubic interpolation
  const X = new Float32Array(N), Z = new Float32Array(N), Y = new Float32Array(N), OFF = new Float32Array(N);
  const offTmp = new Float32Array(N);
  interpPeriodicMonotone(o, M, OFF, N, lim);
  // 3 light symmetric binomial passes remove micro-kinks while strictly preserving |OFF| <= lim
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < N; i++) {
      const im = i > 0 ? i - 1 : N - 1, ip = i + 1 < N ? i + 1 : 0;
      const v = 0.25 * OFF[im] + 0.5 * OFF[i] + 0.25 * OFF[ip];
      offTmp[i] = v > lim ? lim : v < -lim ? -lim : v;
    }
    OFF.set(offTmp);
  }
  for (let i = 0; i < N; i++) {
    const off = OFF[i];
    X[i] = track.X[i] - track.TZ[i] * off; Z[i] = track.Z[i] + track.TX[i] * off; Y[i] = track.H[i];
  }
  // unit tangents, curvature (circle through points 6 m either side) and segment lengths
  const K = new Float32Array(N), ds = new Float32Array(N), TX = new Float32Array(N), TZ = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const im = i > 0 ? i - 1 : N - 1, i1 = i + 1 < N ? i + 1 : 0;
    ds[i] = Math.max(0.2, Math.hypot(X[i1] - X[i], Z[i1] - Z[i]));
    let tx = X[i1] - X[im], tz = Z[i1] - Z[im];
    const tl = Math.hypot(tx, tz) || 1;
    TX[i] = tx / tl; TZ[i] = tz / tl;
    const a = (i - 6 + N) % N, b = (i + 6) % N;
    const ax = X[a] - X[i], az = Z[a] - Z[i], bx = X[b] - X[i], bz = Z[b] - Z[i];
    const cr = ax * bz - az * bx, la = Math.hypot(ax, az), lb = Math.hypot(bx, bz), lc = Math.hypot(X[b] - X[a], Z[b] - Z[a]);
    K[i] = Math.abs(2 * cr) / Math.max(1e-6, la * lb * lc);
  }
  // light Gaussian-weighted smoothing of curvature (removes grid noise while preserving sharp apexes)
  const K2 = new Float32Array(N);
  const kw = [0.05, 0.09, 0.14, 0.18, 0.20, 0.18, 0.14, 0.09, 0.05];
  const kwSum = 1.12;
  for (let i = 0; i < N; i++) {
    let s = 0;
    for (let k = -4; k <= 4; k++) s += K[(i + k + N) % N] * kw[k + 4];
    K2[i] = s / kwSum;
  }
  return { X, Z, Y, K: K2, ds, N, OFF, TX, TZ };
}

// ---------------------------------------------------------------- what the car can do
// Measure the actual car with the game's own physics at exact game timestep (dt = 0.002):
// sustainable cornering grip (with steering assist), true dv/dt braking, and acceleration.
const calCache = new Map();
export function calibrate(P, geo) {
  const key = [P.mass, P.claZ, P.cdaZ, P.cdaX, P.mu, P.powerICE, P.powerERS, P.brakeTq, P.mode, geo.halfWB.toFixed(3)].join('|');
  if (calCache.has(key)) return calCache.get(key);
  const surf = { grip: 1, drag: 0, path: true, smooth: true }, dt = 0.002, VS = [];
  for (let v = 10; v <= 100; v += 5) VS.push(v);
  const mk = () => { const c = new Vehicle(P, geo); c.assist = { tc: 1, abs: true, steer: true }; return c; };
  const setSpeed = (c, v) => {
    c.u = v; c.v = 0; c.rho = 0;
    for (const w of c.W) { w.w = v / w.R; w.alpha = 0; w.kappa = 0; }
    const gi = P.gearsKmh.findIndex((g) => g / 3.6 > v * 1.04);
    c.gear = gi < 0 ? P.gearsKmh.length : gi + 1;
    c.rpm = Math.max(P.rpmIdle, (v / c.Rr) * c.ratios[c.gear - 1] * 60 / (2 * Math.PI));
  };

  // 1. Acceleration & exact top speed (dv/dt measured directly, no low-pass lag)
  const acc = new Float32Array(VS.length);
  let vTop = 85;
  {
    const c = mk(); setSpeed(c, 8); c.gear = 1;
    const sum = new Float32Array(VS.length), n = new Float32Array(VS.length);
    let stall = 0;
    for (let k = 0; k < 10000; k++) {
      const u0 = c.u;
      c.step(dt, { thr: 1, brk: 0, steer: 0, pad: false }, surf, surf, 0);
      const aInst = (c.u - u0) / dt;
      if (c.u > vTop) vTop = c.u;
      const b = Math.round((c.u - 10) / 5);
      if (b >= 0 && b < VS.length && k > 15) { sum[b] += Math.max(0, aInst); n[b]++; }
      if (k > 2000 && aInst < 0.06) { if (++stall > 80) break; } else stall = 0;
    }
    for (let b = 0; b < VS.length; b++) acc[b] = n[b] ? Math.max(0.15, sum[b] / n[b]) : 0.15;
  }

  // 2. Braking from real top speed (true instantaneous -dv/dt at game dt = 0.002)
  const brk = new Float32Array(VS.length);
  {
    const c = mk();
    const vStart = Math.min(100, vTop + 3);
    setSpeed(c, vStart);
    const sum = new Float32Array(VS.length), n = new Float32Array(VS.length);
    for (let k = 0; k < 4000 && c.u > 8; k++) {
      const u0 = c.u;
      c.step(dt, { thr: 0, brk: 1, steer: 0, pad: false }, surf, surf, 0);
      if (k > 30) {
        const dInst = -(c.u - u0) / dt;
        const b = Math.round((c.u - 10) / 5);
        if (b >= 0 && b < VS.length && dInst > 1) { sum[b] += dInst; n[b]++; }
      }
    }
    for (let b = 0; b < VS.length; b++) brk[b] = n[b] ? sum[b] / n[b] : 0;
    for (let b = 1; b < VS.length; b++) if (!brk[b]) brk[b] = brk[b - 1];
    for (let b = VS.length - 2; b >= 0; b--) if (!brk[b]) brk[b] = brk[b + 1];
  }

  // 3. Steady-state sustainable cornering G per speed bin (mean after settling, no transient spike)
  const maxLatV = Math.min(100, vTop + 5);
  const lat = new Float32Array(VS.length);
  for (let b = 0; b < VS.length; b++) {
    const v = VS[b];
    if (v > maxLatV && b > 0) { lat[b] = lat[b - 1]; continue; }
    const c = mk(); setSpeed(c, v);
    let sumAy = 0, cnt = 0;
    for (let k = 0; k < 440; k++) {
      const thr = Math.max(0, Math.min(1, (v - c.u) * 0.7 + 0.35));
      c.step(dt, { thr, brk: 0, steer: 1, pad: false }, surf, surf, 0);
      if (k >= 320) { sumAy += Math.abs(c.ay); cnt++; }
    }
    lat[b] = cnt ? sumAy / cnt : 0;
  }

  const look = (arr, v) => {
    const f = Math.max(0, Math.min(VS.length - 1.001, (v - 10) / 5));
    const i = Math.floor(f), t = f - i;
    return arr[i] * (1 - t) + arr[i + 1] * t;
  };
  const cal = {
    lat: (v) => look(lat, v),
    brk: (v) => look(brk, v),
    acc: (v) => look(acc, v),
    vTop: Math.min(vTop, P.gearsKmh[P.gearsKmh.length - 1] / 3.6),
    table: { VS, lat: Array.from(lat), brk: Array.from(brk), acc: Array.from(acc) },
  };
  calCache.set(key, cal);
  return cal;
}

// ---------------------------------------------------------------- speed profile + colours
// Forward/backward passes with friction ellipse, elevation grade, and midpoint integration.
// Produces both discrete ph (0=green, 1=yellow, 2=red) for backwards compatibility and
// continuous heat (0..1: green -> yellow lift/coast -> orange trail-brake -> red heavy brake).
export function racingPhases(rl, P, geo, k = 0.94) {
  const { K, ds, Y, N } = rl;
  const cal = calibrate(P, geo);
  const VTOP = cal.vTop || 95;
  const G = 9.81;

  // Longitudinal grade along the racing line (+ uphill, - downhill)
  const grade = new Float32Array(N);
  if (Y) {
    for (let i = 0; i < N; i++) {
      const i1 = i + 1 < N ? i + 1 : 0;
      const g = (Y[i1] - Y[i]) / Math.max(0.2, ds[i]);
      grade[i] = g > 0.22 ? 0.22 : g < -0.22 ? -0.22 : g;
    }
  }

  const vmax = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const kap = K[i];
    if (kap < 1e-4) { vmax[i] = VTOP; continue; }
    let lo = 5, hi = VTOP;
    for (let it = 0; it < 28; it++) {
      const m = (lo + hi) * 0.5;
      if (m * m * kap <= cal.lat(m) * k) lo = m;
      else hi = m;
    }
    vmax[i] = lo;
  }

  const ell = (v, kap) => {
    const r = (v * v * kap) / Math.max(1, cal.lat(v) * k);
    return Math.sqrt(Math.max(0.05, 1 - r * r));
  };

  const v = Float32Array.from(vmax);
  // Forward (acceleration) pass with midpoint velocity & grade
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < N; i++) {
      const i1 = i + 1 < N ? i + 1 : 0;
      const v0 = v[i];
      const a0 = Math.max(0.1, cal.acc(v0) * ell(v0, K[i]) - G * grade[i]);
      const vEst = Math.min(vmax[i1], Math.sqrt(v0 * v0 + 2 * a0 * ds[i]));
      const vMid = 0.5 * (v0 + vEst);
      const aMid = Math.max(0.1, cal.acc(vMid) * ell(vMid, 0.5 * (K[i] + K[i1])) - G * grade[i]);
      const vNext = Math.sqrt(v0 * v0 + 2 * aMid * ds[i]);
      if (vNext < v[i1]) v[i1] = vNext;
    }
  }
  // Backward (braking) pass calibrated to real F1 stopping distance with driver turn-in margin
  for (let pass = 0; pass < 2; pass++) {
    for (let i = N - 1; i >= 0; i--) {
      const i1 = i + 1 < N ? i + 1 : 0;
      const v1 = v[i1];
      const b0 = Math.max(1.5, cal.brk(v1) * 0.91 * ell(v1, K[i1]) + G * grade[i]);
      const vEst = Math.min(v[i], Math.sqrt(v1 * v1 + 2 * b0 * ds[i]));
      const vMid = 0.5 * (v1 + vEst);
      const bMid = Math.max(1.5, cal.brk(vMid) * 0.91 * ell(vMid, 0.5 * (K[i] + K[i1])) + G * grade[i]);
      const vPrev = Math.sqrt(v1 * v1 + 2 * bMid * ds[i]);
      if (vPrev < v[i]) v[i] = vPrev;
    }
  }

  // Grip-safe 1-pass smoothing of target speed to prevent rapid phase jitter through chicanes
  const vSmooth = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const im = i > 0 ? i - 1 : N - 1, ip = i + 1 < N ? i + 1 : 0;
    vSmooth[i] = Math.min(v[i], 0.25 * v[im] + 0.5 * v[i] + 0.25 * v[ip]);
  }
  v.set(vSmooth);

  // Precompute longitudinal acceleration and contiguous deceleration speed drop (eliminates false micro-red blips)
  const aLongArr = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const i1 = i + 1 < N ? i + 1 : 0;
    aLongArr[i] = (v[i1] * v[i1] - v[i] * v[i]) / (2 * Math.max(0.2, ds[i]));
  }
  const zoneDrop = new Float32Array(N);
  const visited = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    if (visited[i] || aLongArr[i] >= -0.55) continue;
    // Walk back to start of this decelerating run (with periodic wrap guard)
    let start = i;
    let guard = 0;
    while (guard < N && aLongArr[(start - 1 + N) % N] < -0.55) {
      start = (start - 1 + N) % N;
      guard++;
    }
    let len = 0;
    let vHi = v[start], vLo = v[start];
    while (len < N && aLongArr[(start + len) % N] < -0.55) {
      const idx = (start + len) % N;
      visited[idx] = 1;
      if (v[idx] > vHi) vHi = v[idx];
      if (v[idx] < vLo) vLo = v[idx];
      len++;
    }
    const endIdx = (start + len) % N;
    if (v[endIdx] < vLo) vLo = v[endIdx];
    const drop = Math.max(0, vHi - vLo);
    for (let q = 0; q < len; q++) zoneDrop[(start + q) % N] = drop;
  }

  // Continuous physics-grounded heat in [0..1]:
  //   0.00 = full green throttle
  //   0.34 = yellow lift / coast / mid-corner apex balance
  //   0.66 = orange trail-braking
  //   1.00 = red heavy threshold braking
  const rawHeat = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const vi = v[i];
    const aLong = aLongArr[i];
    const latCap = Math.max(1, cal.lat(vi) * k);
    const latUtil = Math.min(1, (vi * vi * K[i]) / latCap);
    const brkCap = Math.max(4, cal.brk(vi) * 0.88);

    let h = 0;
    if (aLong < -0.55) {
      const brkFrac = Math.min(1, (-aLong) / brkCap);
      const drop = zoneDrop[i];
      // True heavy braking zones turn bright red; tiny sweeper speed dips (< 14 km/h) stay crisp yellow-orange
      const isHeavyZone = drop >= 3.8 || (brkFrac >= 0.65 && drop >= 2.4);
      if (isHeavyZone && brkFrac >= 0.40) {
        h = 0.68 + 0.32 * Math.min(1, (brkFrac - 0.40) / 0.38);
      } else {
        const cap = isHeavyZone ? 0.66 : Math.min(0.54, 0.32 + drop * 0.06);
        h = Math.min(cap, 0.34 + 0.32 * (brkFrac / 0.40));
      }
    } else if ((vi >= vmax[i] - 0.45 && vmax[i] < VTOP - 2.0) || (latUtil > 0.80 && aLong < 0.8)) {
      // Grip-limited apex / lift-and-coast zone (yellow)
      const apexLoad = Math.min(1, Math.max(0, (latUtil - 0.68) / 0.32));
      h = 0.24 + 0.16 * apexLoad;
    } else if (aLong < 0.25 && vi < VTOP - 2.5 && latUtil > 0.60) {
      // Light lift transitioning through a high-speed sweeper
      h = 0.16 + 0.16 * Math.min(1, (latUtil - 0.60) / 0.32);
    }
    rawHeat[i] = h;
  }

  // Crisp ~0.16 s visual lead-in ramp right before each braking point so green -> yellow -> orange -> RED
  // lands cleanly on the true F1 braking marker without warning too early or too late.
  const heat = Float32Array.from(rawHeat);
  for (let i = 0; i < N; i++) {
    const im = i > 0 ? i - 1 : N - 1;
    if (rawHeat[i] >= 0.66 && rawHeat[im] < 0.66) {
      const lead = Math.max(4, Math.min(16, Math.round(v[i] * 0.16)));
      const peak = rawHeat[i];
      for (let q = 1; q <= lead; q++) {
        const idx = (i - q + N) % N;
        const frac = 1 - q / (lead + 1);
        const ramp = peak * frac * frac;
        if (ramp > heat[idx]) heat[idx] = ramp;
      }
    }
  }

  // Crisp 5-tap Gaussian kernel: silky color gradients with razor-sharp braking onset & apex-exit green
  const heatS = new Float32Array(N);
  const hw = [0.10, 0.20, 0.40, 0.20, 0.10];
  for (let i = 0; i < N; i++) {
    let s = 0;
    for (let d = -2; d <= 2; d++) s += heat[(i + d + N) % N] * hw[d + 2];
    heatS[i] = s > 1 ? 1 : s < 0 ? 0 : s;
  }

  // Backwards-compatible discrete phase array (0=green, 1=yellow/coast, 2=brake)
  const ph = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    ph[i] = heatS[i] >= 0.58 ? 2 : heatS[i] >= 0.22 ? 1 : 0;
  }
  // Drop discrete flickers shorter than 6 m
  for (let i = 0; i < N; i++) {
    const p0 = ph[(i - 1 + N) % N];
    if (ph[i] !== p0) {
      let run = 0;
      while (run < 6 && ph[(i + run) % N] === ph[i]) run++;
      if (run < 6) for (let q = 0; q < run; q++) ph[(i + q) % N] = p0;
    }
  }
  // Attach continuous heat onto ph so racingLineMesh(rl, ph, fogPatch) gets full gradients
  ph.heat = heatS;
  return { ph, heat: heatS, v, vmax };
}

// Zero-GC racing-line sampler for smooth AI steering, overtaking offsets, or lookahead queries.
export function sampleRacingLine(rl, prof, s, lateralOffset = 0, out = {}) {
  const N = rl.N;
  let sf = s % N;
  if (sf < 0) sf += N;
  const i0 = Math.floor(sf);
  const i1 = i0 + 1 < N ? i0 + 1 : 0;
  const t = sf - i0;
  const mt = 1 - t;

  let tx, tz;
  if (rl.TX && rl.TZ) {
    tx = rl.TX[i0] * mt + rl.TX[i1] * t;
    tz = rl.TZ[i0] * mt + rl.TZ[i1] * t;
  } else {
    const im = i0 > 0 ? i0 - 1 : N - 1;
    tx = rl.X[i1] - rl.X[im];
    tz = rl.Z[i1] - rl.Z[im];
  }
  const tl = Math.hypot(tx, tz) || 1;
  tx /= tl; tz /= tl;

  out.x = rl.X[i0] * mt + rl.X[i1] * t - tz * lateralOffset;
  out.z = rl.Z[i0] * mt + rl.Z[i1] * t + tx * lateralOffset;
  out.y = rl.Y[i0] * mt + rl.Y[i1] * t;
  out.tx = tx;
  out.tz = tz;
  out.k = rl.K[i0] * mt + rl.K[i1] * t;
  out.v = prof ? prof.v[i0] * mt + prof.v[i1] * t : 0;
  out.ph = prof ? prof.ph[i0] : 0;
  out.heat = prof && prof.heat ? prof.heat[i0] * mt + prof.heat[i1] * t : out.ph * 0.5;
  return out;
}

// 4-stop F1 racing-line color ramp: electric green -> vivid yellow -> trail-brake orange -> braking red
const RAMP_STOPS = [0.0, 0.34, 0.66, 1.0];
const RAMP_COLS = [
  new THREE.Color('#16f050'), // full throttle green
  new THREE.Color('#ffe218'), // lift / coast / apex yellow
  new THREE.Color('#ff7008'), // trail-brake orange
  new THREE.Color('#ff1412'), // heavy braking red
];
const _tmpCol = new THREE.Color();

function sampleHeatColor(h, out) {
  const hc = h <= 0 ? 0 : h >= 1 ? 1 : h;
  for (let s = 0; s < 3; s++) {
    if (hc <= RAMP_STOPS[s + 1]) {
      const t = (hc - RAMP_STOPS[s]) / (RAMP_STOPS[s + 1] - RAMP_STOPS[s]);
      out.copy(RAMP_COLS[s]).lerp(RAMP_COLS[s + 1], t);
      return out;
    }
  }
  return out.copy(RAMP_COLS[3]);
}

export function racingLineMesh(rl, ph, fogPatch) {
  const { X, Z, Y, N } = rl;
  const W = 0.44; // crisp 0.88 m ribbon width
  const coreW = W * 0.58;
  const heat = ph && ph.heat ? ph.heat : null;
  // 4 vertices per ring (outer-left, core-left, core-right, outer-right) for crisp core/edge shading in 1 draw call
  const pos = new Float32Array(N * 4 * 3);
  const col = new Float32Array(N * 4 * 3);
  let nSeg = 0;
  for (let i = 0; i < N; i++) if (i % 5 !== 4) nSeg++;
  const idx = new Uint32Array(nSeg * 3 * 6);
  let ip = 0;
  for (let i = 0; i < N; i++) {
    let tx, tz;
    if (rl.TX && rl.TZ) {
      tx = rl.TX[i]; tz = rl.TZ[i];
    } else {
      const a = (i - 1 + N) % N, b = (i + 1) % N;
      tx = X[b] - X[a]; tz = Z[b] - Z[a];
      const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
    }
    // Clean elevation above asphalt (roadY=0.022) + polygonOffset eliminates z-fighting on hills, bridges & caves
    const y = Y[i] + 0.095;
    const p = i * 12;
    const nx = -tz, nz = tx;
    pos[p]     = X[i] - nx * W;     pos[p + 1]  = y; pos[p + 2]  = Z[i] - nz * W;
    pos[p + 3] = X[i] - nx * coreW; pos[p + 4]  = y; pos[p + 5]  = Z[i] - nz * coreW;
    pos[p + 6] = X[i] + nx * coreW; pos[p + 7]  = y; pos[p + 8]  = Z[i] + nz * coreW;
    pos[p + 9] = X[i] + nx * W;     pos[p + 10] = y; pos[p + 11] = Z[i] + nz * W;

    const h = heat ? heat[i] : (ph[i] || 0) * 0.5;
    const c = sampleHeatColor(h, _tmpCol);
    // Crisp dark outer edge casing boosts legibility on bright snow/sand and dark cave asphalt alike
    const er = c.r * 0.28, eg = c.g * 0.28, eb = c.b * 0.28;
    const cr = Math.min(1, c.r * 1.15), cg = Math.min(1, c.g * 1.15), cb = Math.min(1, c.b * 1.15);
    col[p]     = er; col[p + 1]  = eg; col[p + 2]  = eb;
    col[p + 3] = cr; col[p + 4]  = cg; col[p + 5]  = cb;
    col[p + 6] = cr; col[p + 7]  = cg; col[p + 8]  = cb;
    col[p + 9] = er; col[p + 10] = eg; col[p + 11] = eb;

    // Dashed F1 racing-line cadence: 4 m on, 1 m gap
    if (i % 5 !== 4) {
      const i1 = i + 1 < N ? i + 1 : 0;
      const v0 = i * 4, v1 = i1 * 4;
      for (let s = 0; s < 3; s++) {
        const a0 = v0 + s, a1 = v0 + s + 1, b0 = v1 + s, b1 = v1 + s + 1;
        idx[ip++] = a0; idx[ip++] = b0; idx[ip++] = a1;
        idx[ip++] = a1; idx[ip++] = b0; idx[ip++] = b1;
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  const mat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -6,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const m = fogPatch ? fogPatch(mat) : mat;
  const mesh = new THREE.Mesh(g, m);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  return mesh;
}
