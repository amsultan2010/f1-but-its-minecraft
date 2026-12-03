// Vehicle dynamics v3: four independently loaded tyres with combined slip and relaxation,
// load transfer split by roll stiffness, limited-slip diff, aero with active modes,
// auto clutch + sequential auto gearbox, ABS / TC / steering assist.
import { clamp, lerp } from './noise.js';

const G = 9.81, RHO = 1.2;
const RPM_TO_RAD = 2 * Math.PI / 60;
const RAD_TO_RPM = 60 / (2 * Math.PI);

// Pacejka-style normalised curve: peak 1.0 at s = 1, progressive plateau (~0.84) past peak
// so slides remain catchable and expressive rather than snapping like ice.
const C_SH = 1.36, B_SH = Math.tan(Math.PI / (2 * C_SH));
const mf = (s) => Math.sin(C_SH * Math.atan(B_SH * s));

function tyreFx(kap, kappaPk, sy, D) {
  const sx = kap / kappaPk;
  const sn = Math.hypot(sx, sy) || 1e-6;
  return D * mf(sn) * (sx / sn) * (sx < 0 ? 1.04 : 1);
}

function isAirSurf(s) { return s.grip <= 0.05 && s.path === undefined; }
function isKerbSurf(s) { return Boolean(s.kerb) || (s.path === false && s.smooth === true); }
function isOffTrackSurf(s, kerb, air) { return !air && !kerb && s.path === false; }

export class Vehicle {
  constructor(P, geo) {
    this.P = P;
    this.L = geo.halfWB * 2;
    this.a = this.L * (1 - P.frontW);   // CG -> front axle
    this.b = this.L * P.frontW;         // CG -> rear axle
    this.tF = geo.trackF; this.tR = geo.trackR;
    this.Rf = geo.rFront; this.Rr = geo.rRear;
    this.alphaPk = P.mode === 'turbo' ? 0.115 : 0.09;   // slip angle at peak grip
    this.kappaPk = P.mode === 'turbo' ? 0.11 : 0.09;    // slip ratio at peak grip
    this.ratios = P.gearsKmh.map((k) => (P.rpmMax * 2 * Math.PI / 60 * this.Rr) / (k / 3.6));
    this.nG = this.ratios.length;
    // wheels: FL, FR, RL, RR. x forward of CG, y to the right
    this.W = [
      { x: this.a, y: -this.tF / 2, front: true, R: this.Rf },
      { x: this.a, y: this.tF / 2, front: true, R: this.Rf },
      { x: -this.b, y: -this.tR / 2, front: false, R: this.Rr },
      { x: -this.b, y: this.tR / 2, front: false, R: this.Rr },
    ];
    this.assist = { tc: 1, abs: true, steer: true };
    // Balanced F1 chassis setup: razor-sharp front turn-in with rock-solid high-speed rear stability
    this.tune = { rollF: 0.51, rearMu: P.rearMu || 1.08, lockK: 0.97, lockA: 0.68 };
    // preallocated scratch buffers & telemetry objects for zero-GC step()
    this._bWheel = new Float64Array(4);
    this._Tin = new Float64Array(4);
    this._Iw = new Float64Array(4);
    this.wheelOmega = { fl: 0, fr: 0, rl: 0, rr: 0, front: 0, rear: 0 };
    this.wheelAngle = { fl: 0, fr: 0, rl: 0, rr: 0, front: 0, rear: 0 };
    this.reset(0, 0, 0, 0);
  }
  reset(x, y, z, yaw) {
    this.x = x; this.y = y; this.z = z; this.yaw = yaw;
    this.u = 0; this.v = 0; this.rho = 0; this.vx = 0; this.vz = 0;
    for (const w of this.W) { w.w = 0; w.alpha = 0; w.kappa = 0; w.Fz = 0; w.slip = 0; }
    this.wf = 0; this.wr = 0;
    this.wheelOmega.fl = 0; this.wheelOmega.fr = 0; this.wheelOmega.rl = 0; this.wheelOmega.rr = 0;
    this.wheelOmega.front = 0; this.wheelOmega.rear = 0;
    this.wheelAngle.fl = 0; this.wheelAngle.fr = 0; this.wheelAngle.rl = 0; this.wheelAngle.rr = 0;
    this.wheelAngle.front = 0; this.wheelAngle.rear = 0;
    this.rpm = this.P.rpmIdle; this.gear = 1; this.shiftT = 0; this.sinceShift = 1;
    this.boost = 0; this.ax = 0; this.ay = 0;
    this.delta = 0; this.aeroMode = 0; this.drs = false; this.drsReq = false;
    this.revHold = 0; this.clutchSlip = 0;
    this.slipF = 0; this.slipR = 0; this.kappaR = 0; this.kappaF = 0;
    this.events = [];
    this.limiter = false; this.tcCut = 0; this.absOn = false;
    // internal surface / dynamics / telemetry state
    this._gripF = 1; this._gripR = 1;
    this._kerbPhase = 0; this._prevSlope = 0; this._lastShiftDir = 0;
    this._brkEff = 0;
    this._pitchVel = 0; this._rollVel = 0;
    // read-only telemetry for VFX, audio, camera dynamics, wheels/brakes, and HUD
    this.speedKmh = 0;
    this.slipRatio = 0;
    this.slipAngle = 0;
    this.bodySlip = 0;
    this.yawRate = 0;
    this.onKerb = false;
    this.kerbIntensity = 0;
    this.offTrack = false;
    this.airborne = false;
    this.justShifted = false;
    this.shiftDir = 0;
    this.latG = 0;
    this.longG = 0;
    this.bottoming = 0;
    this.surface = 'asphalt';
    this.throttle = 0;
    this.brake = 0;
    this.steer = 0;
    this.steerAngle = 0;
    this.rpmNorm = 0;
    this.brakeTemp = 0;
    this.brakeTempF = 0;
    this.brakeTempR = 0;
    this.pitch = 0;
    this.roll = 0;
  }
  speed() { return Math.hypot(this.u, this.v); }

  powerAt(rpm) {
    const P = this.P, x = rpm / P.rpmMax;
    // Explosive F1 mid-range torque fill with crisp top-end pull and soft rev-limit roll-off
    const shape = clamp(0.32 + 0.68 * Math.sin(Math.PI / 2 * Math.min(1, x / 0.90)), 0, 1) * (x > 1.02 ? Math.max(0, 1 - (x - 1.02) * 6) : 1);
    let ers = P.powerERS;
    if (P.powerERS > 0) {
      const uAbs = Math.abs(this.u);
      // FIA-style progressive MGU-K launch ramp prevents low-speed wheelspin explosions while keeping rocket punch
      const ersRamp = clamp(0.42 + 0.58 * (uAbs / 28), 0.42, 1);
      const ersFade = clamp(1 - (uAbs - P.ersFadeFrom) / (P.ersFadeTo - P.ersFadeFrom), 0, 1);
      ers *= ersRamp * ersFade;
    }
    return P.powerICE * shape + ers * clamp(x * 1.9, 0, 1);
  }

  step(dt, ins, surfF, surfR, slope) {
    const P = this.P, m = P.mass, W = this.W;
    let thr = ins.thr, brk = ins.brk;
    const uAbs = Math.abs(this.u);

    // ---- reverse
    if (this.gear > 0 && uAbs < 0.5 && brk > 0.5 && thr < 0.05) { this.revHold += dt; if (this.revHold > 0.6) { this.gear = -1; this.events.push('shift'); } }
    else this.revHold = 0;
    if (this.gear === -1) {
      // in reverse the brake pedal drives backwards; the throttle first brakes the backwards
      // roll, then (once nearly stopped) drops straight into first gear
      if (thr > 0.1) {
        if (this.u > -0.6) { this.gear = 1; this.revHold = 0; this.events.push('shift'); }
        else { brk = thr; thr = 0; }
      } else { thr = brk * 0.3 * clamp((this.u + 7) / 2.5, 0, 1); brk = 0; }   // gentle reverse, tops out around 25 km/h
    }

    // ---- aero & ground-effect venturi floor downforce (scales steeply with v² for 4.5-5.5G sweepers)
    const q = 0.5 * RHO * this.u * this.u;
    if (P.mode === 'active') {
      const wantX = thr > 0.90 && brk < 0.02 && Math.abs(ins.steer) < 0.14 && uAbs > 38;
      // snap back to full high-downforce Z-mode instantaneously on braking or turn-in
      this.aeroMode += clamp((wantX ? 1 : 0) - this.aeroMode, -dt / (brk > 0.04 || Math.abs(ins.steer) > 0.16 ? 0.03 : 0.12), dt / 0.28);
    } else if (P.mode === 'drs') {
      if (brk > 0.05 || thr < 0.5) this.drs = false;
      else if (this.drsReq && uAbs > 25) this.drs = true;
      this.aeroMode += clamp((this.drs ? 1 : 0) - this.aeroMode, -dt / 0.10, dt / 0.22);
    }
    const venturiRamp = clamp((uAbs - 28) / 48, 0, 1);
    const venturiGain = (P.mode === 'active' ? 0.13 : 0.0) * venturiRamp;
    const claZEff = P.claZ * (1 + venturiGain);
    const cla = lerp(claZEff, P.claX * (1 + venturiGain * 0.25), this.aeroMode);
    const cda = lerp(P.cdaZ, P.cdaX, this.aeroMode);
    const down = q * cla, drag = q * cda;

    // ---- steering: razor-sharp F1 rack calibrated to live aero grip (zero boaty understeer)
    const qd = q * claZEff;
    const gripAcc = P.mu * (m * G + qd) / m;
    const geoLock = this.L * gripAcc / Math.max(this.u * this.u, 1);
    let want = geoLock * this.tune.lockK + this.alphaPk * (ins.pad ? this.tune.lockA + 0.08 : this.tune.lockA);
    // Under heavy straight-line threshold braking at > 130 km/h, gently taper excess lock while keeping trail-braking crisp
    if (uAbs > 36) want *= 1 - 0.12 * brk * brk * Math.min(1, (uAbs - 36) / 38);
    let lock = Math.min(P.steerLock, this.assist.steer ? want : want * 1.38);
    const sRaw = ins.steer;
    const hiSpd = clamp((uAbs - 45) / 45, 0, 1);
    const sShaped = sRaw * (1 - (ins.pad ? 0.10 : 0.06) * hiSpd * (1 - Math.abs(sRaw)));
    let target = sShaped * lock;
    if (this.assist.steer && uAbs > 8) {
      // Progressive slip-angle catch: allows lively 4-7° F1 rotation, smoothly countersteers past the limit
      const rearSlide = Math.atan2(this.v - this.b * this.rho, uAbs);
      const lim = this.alphaPk * (brk > 0.35 ? 0.80 : 0.96);
      if (Math.abs(rearSlide) > lim) {
        const excess = rearSlide - Math.sign(rearSlide) * lim;
        target += clamp(excess * (uAbs > 45 ? 1.15 : 0.95), -P.steerLock, P.steerLock);
        target = clamp(target, -P.steerLock, P.steerLock);
      }
    }
    // Direct F1 steering rack (eliminates double-lag on keyboard while keeping gamepad micro-corrections silky)
    const baseRate = ins.pad ? 7.8 + 2.4 / (1 + uAbs / 28) : 9.6 + 3.8 / (1 + uAbs / 28);
    const returning = Math.abs(target) < Math.abs(this.delta) || target * this.delta < 0;
    const rate = returning ? baseRate * 1.35 : baseRate;
    this.delta += clamp(target - this.delta, -rate * dt, rate * dt);
    const d = this.delta;

    // ---- surface classification & smooth grip transition
    const airF = isAirSurf(surfF), airR = isAirSurf(surfR);
    const kerbF = !airF && isKerbSurf(surfF), kerbR = !airR && isKerbSurf(surfR);
    const offF = isOffTrackSurf(surfF, kerbF, airF), offR = isOffTrackSurf(surfR, kerbR, airR);
    const airborne = airF && airR;
    const onKerb = kerbF || kerbR;
    const offTrack = offF || offR;
    const gBlend = Math.min(1, dt * 28);
    this._gripF = airF ? surfF.grip : this._gripF + (surfF.grip - this._gripF) * gBlend;
    this._gripR = airR ? surfR.grip : this._gripR + (surfR.grip - this._gripR) * gBlend;
    if (onKerb && uAbs > 1) {
      this._kerbPhase += uAbs * dt * (Math.PI * 2 / 2.2);
      if (this._kerbPhase > Math.PI * 200) this._kerbPhase -= Math.PI * 200;
    }
    const kerbScale = onKerb ? clamp(uAbs / 45, 0, 1) : 0;
    const kerbWave = onKerb && uAbs > 2 ? Math.sin(this._kerbPhase) : 0;

    // ---- wheel loads (balanced front aero + dynamic dive front-wing bite under braking)
    const h = P.cgH, L = this.L;
    const dLong = m * this.ax * h / L;
    const aeroFrontEff = clamp(P.aeroFront + 0.025 + clamp(-this.ax / 55, 0, 1) * 0.018, 0.40, 0.47);
    const axleF = m * G * this.b / L + down * aeroFrontEff - dLong;
    const axleR = m * G * this.a / L + down * (1 - aeroFrontEff) + dLong;
    const rollF = this.tune.rollF; // front share of lateral load transfer
    const dLatF = m * this.ay * h * rollF / this.tF, dLatR = m * this.ay * h * (1 - rollF) / this.tR;
    const kRippleF = kerbF ? 1 + 0.045 * kerbScale * kerbWave : 1;
    const kRippleR = kerbR ? 1 - 0.045 * kerbScale * kerbWave : 1;
    W[0].Fz = (axleF * 0.5 + dLatF) * kRippleF; W[1].Fz = (axleF * 0.5 - dLatF) * kRippleF;
    W[2].Fz = (axleR * 0.5 + dLatR) * kRippleR; W[3].Fz = (axleR * 0.5 - dLatR) * kRippleR;
    for (let i = 0; i < 4; i++) W[i].Fz = Math.max(60, W[i].Fz);

    // ---- drivetrain (gear-mapped F1 torque delivery + progressive TC + seamless shifts)
    const gearR = this.gear === -1 ? -this.ratios[0] * 0.9 : this.ratios[this.gear - 1];
    const wRear = (W[2].w + W[3].w) * 0.5;
    const wheelRpm = Math.abs(wRear * gearR * RAD_TO_RPM);
    const bt = thr > this.boost ? P.turboLag : 0.08;
    this.boost += (thr - this.boost) * Math.min(1, dt / Math.max(0.01, bt));
    let thrEff = thr * (P.mode === 'turbo' ? 0.35 + 0.65 * this.boost : 0.94 + 0.06 * this.boost);
    // Authentic F1 gear-specific torque map (smooths 1st/2nd wheelspin without muting punch)
    const gearMap = this.gear === 1 ? 0.84 : this.gear === 2 ? 0.94 : 1.0;
    if (this.assist.tc > 0 && this.gear !== -1) {
      // Progressive anti-bog TC: TC=1 allows lively rear rotation; TC=2 plants launches cleanly
      const kLim = this.assist.tc === 2 ? this.kappaPk * 0.78 : this.kappaPk * 1.06;
      const kap = Math.max(W[2].kappa, W[3].kappa);
      const latOver = Math.max(0, this.slipR - (this.assist.tc === 2 ? 1.04 : 1.24)) * 0.085;
      const over = Math.max(kap - kLim, latOver);
      const targetCut = over > 0 ? clamp(over * 6.2, 0, 0.82) : 0;
      const tcRate = targetCut > this.tcCut ? 45 : 18;
      this.tcCut += (targetCut - this.tcCut) * Math.min(1, dt * tcRate);
      thrEff *= 1 - this.tcCut;
    } else this.tcCut = 0;
    this.sinceShift += dt;
    if (this.shiftT > 0) { this.shiftT -= dt; thrEff *= P.mode === 'turbo' ? 0.08 : 0.68; }

    let Tdrive = 0;
    const clutchLock = P.rpmLaunch * 0.94;
    let locked = true;
    if ((this.gear === 1 || this.gear === -1) && wheelRpm < clutchLock) {
      locked = false;
      // Crisp F1 launch clutch: explosive forward drive calibrated to rear mechanical grip
      const tgt = lerp(P.rpmIdle + 500, P.rpmLaunch, clamp(thr * 1.25, 0, 1));
      this.rpm += (Math.max(tgt, wheelRpm) - this.rpm) * Math.min(1, dt * 18);
      const bite = clamp(thr * 4.8, 0, 1);
      const rawT = (this.powerAt(this.rpm) / (this.rpm * RPM_TO_RAD)) * thrEff * gearR * gearMap * 0.95 * bite;
      // Soft clutch slip limit matches rear tyre capacity (prevents 1st-gear kappa=17 spikes)
      const gripCap = (W[2].Fz + W[3].Fz) * P.mu * this.tune.rearMu * this.Rr * (this.assist.tc > 0 ? 1.12 : 1.38);
      Tdrive = clamp(rawT, -gripCap, gripCap);
      this.clutchSlip = 1 - wheelRpm / Math.max(1, this.rpm);
    }
    if (locked) {
      this.clutchSlip = 0;
      this.rpm += (Math.max(wheelRpm, P.rpmIdle) - this.rpm) * Math.min(1, dt * (this.shiftT > 0 ? 34 : 72));
      this.limiter = this.rpm > P.rpmLimit;
      const Te = this.limiter ? 0 : (this.powerAt(this.rpm) / (Math.max(this.rpm, P.rpmIdle) * RPM_TO_RAD)) * thrEff * gearMap;
      let Teb = thr < 0.05 ? -P.engBrake * (P.powerICE / (P.rpmMax * RPM_TO_RAD)) * (this.rpm / P.rpmMax) * (1 - 0.72 * brk) : 0;
      if (this.assist.tc > 0) Teb *= clamp(1.8 - this.slipR, 0, 1);
      Tdrive = (Te + Teb) * gearR * 0.95;
    }

    // ---- carbon-ceramic brakes (5.0-5.9G peak aero-assisted bite + crisp trail-braking)
    const d0 = this.delta;
    const brkCurve = brk * (0.72 + 0.28 * brk);
    const brkRate = brkCurve > this._brkEff ? 48 : 56;
    this._brkEff += (brkCurve - this._brkEff) * Math.min(1, dt * brkRate);
    const brkEff = this._brkEff;
    // Calibrate carbon brake hydraulic ceiling to mass so every era hits authentic 5.2-5.9G peak at 300 km/h
    const brakeScale = clamp(m / 780, 0.78, 1.02) * 1.43;
    const bTot = brkEff * P.brakeTq * brakeScale;
    const brkFrontEff = clamp(P.brakeFront + 0.02 * clamp((uAbs - 35) / 50, 0, 1), 0.52, 0.64);
    const bWheel = this._bWheel;
    bWheel[0] = bTot * brkFrontEff * 0.5;
    bWheel[1] = bWheel[0];
    bWheel[2] = bTot * (1 - brkFrontEff) * 0.5;
    bWheel[3] = bWheel[2];
    this.absOn = false;
    // Progressive ABS: holds each tyre right at peak braking slip without harsh pulsing or lockup snaps
    if (this.assist.abs && brkEff > 0.01) for (let i = 0; i < 4; i++) {
      const over = (-W[i].kappa - this.kappaPk * 0.98) / (this.kappaPk * 0.36);
      if (over > 0) { bWheel[i] *= clamp(1 - over * 0.92, 0.14, 1); this.absOn = true; }
    }
    // Dynamic brake migration: keeps trail-braking rotation crisp on turn-in while protecting rear stability
    if (brkEff > 0.01) {
      const sh = Math.min(1, Math.abs(d0) / 0.16) * 0.11 * brkEff;
      bWheel[2] *= 1 - sh; bWheel[3] *= 1 - sh;
    }
    // Rear tyres already working near lateral limit bleed brake pressure along the friction circle
    if (brkEff > 0.01 && this.assist.abs) for (let i = 2; i < 4; i++) {
      const k = clamp(1 - ((W[i].sy || 0) - 0.72) * 1.4, 0.30, 1);
      if (k < 1) { bWheel[i] *= k; this.absOn = true; }
    }

    // ---- differential: asymmetric power/coast F1 clutch LSD (agile off-throttle turn-in, locked exit punch)
    const lsdLock = Tdrive > 0 ? 320 + 0.42 * Tdrive : 140 + 0.20 * Math.abs(Tdrive);
    const lsd = clamp((W[2].w - W[3].w) * 420, -lsdLock, lsdLock);
    const Tin = this._Tin;
    Tin[0] = 0; Tin[1] = 0; Tin[2] = Tdrive * 0.5 - lsd; Tin[3] = Tdrive * 0.5 + lsd;
    const Iw = this._Iw;
    const rearIw = 1.15 + (locked ? 0.048 * gearR * gearR : 0);
    Iw[0] = 1.1; Iw[1] = 1.1; Iw[2] = rearIw; Iw[3] = rearIw;

    // ---- tyres (high-stiffness F1 slicks with progressive combined-slip carcass retention)
    let Fx = 0, Fy = 0, Mz = 0;
    const tanPk = Math.tan(this.alphaPk);
    const kappaPk = this.kappaPk;
    let maxSF = 0, maxSR = 0, kapF = 0, kapR = 0;
    for (let i = 0; i < 4; i++) {
      const w = W[i];
      const vxb = this.u - this.rho * w.y, vyb = this.v + this.rho * w.x;
      const dd = w.front ? d * (1 + (w.y * Math.sign(d) > 0 ? 0.06 : -0.04)) : 0; // a touch of Ackermann
      const c = w.front ? Math.cos(dd) : 1, s = w.front ? Math.sin(dd) : 0;
      const vxw = vxb * c + vyb * s, vyw = -vxb * s + vyb * c;
      const ve = Math.max(Math.abs(vxw), 2.0);
      // Crisp F1 sidewall relaxation length (instant turn-in bite)
      const aT = Math.atan2(vyw, ve);
      const relax = Math.min(1, (Math.abs(vxw) + 4) * dt / 0.085);
      w.alpha += (aT - w.alpha) * relax;
      const effGrip = w.front ? this._gripF : this._gripR;
      const mu = P.mu * clamp(1 - 0.055 * (w.Fz / 3800 - 1), 0.80, 1.10) * effGrip * (w.front ? 1 : this.tune.rearMu);
      const D = mu * w.Fz;
      const sy = Math.tan(w.alpha) / tanPk;
      // implicit wheel-spin update
      const k0 = (w.w * w.R - vxw) / ve;
      const fx0 = tyreFx(k0, kappaPk, sy, D);
      const fx1 = tyreFx(k0 + 0.002, kappaPk, sy, D);
      const K = Math.max(0, (fx1 - fx0) / 0.002);
      let wn = w.w + (Tin[i] - fx0 * w.R) / (Iw[i] / dt + K * w.R * w.R / ve);
      const bd = bWheel[i] * dt / Iw[i];
      if (Math.abs(wn) <= bd) wn = 0; else wn -= Math.sign(wn) * bd;
      if (bWheel[i] > 0 && uAbs < 0.3 && Math.abs(Tin[i]) < bWheel[i]) wn = 0;
      w.w = wn;
      w.kappa = (wn * w.R - vxw) / ve;
      const sx = w.kappa / kappaPk;
      const sn = Math.hypot(sx, sy) || 1e-6;
      const F = D * mf(sn);
      const fxw = F * (sx / sn) * (sx < 0 ? 1.04 : 1);
      // Progressive combined slip for lateral force: keeps power oversteer catchable instead of ice-snapping
      const sxLat = clamp(sx, -2.4, 2.4) * 0.72;
      const snLat = Math.hypot(sxLat, sy) || 1e-6;
      let fyw = -D * mf(snLat) * (sy / snLat);
      if (uAbs < 1.2) fyw = -vyw * m * 0.6;               // low-speed damping
      w.slip = sn; w.sy = Math.abs(sy);
      const fxb = fxw * c - fyw * s, fyb = fxw * s + fyw * c;
      Fx += fxb; Fy += fyb; Mz += w.x * fyb - w.y * fxb;
      if (w.front) { maxSF = Math.max(maxSF, sn); kapF = Math.min(kapF, w.kappa); }
      else { maxSR = Math.max(maxSR, sn); kapR = Math.max(kapR, w.kappa); }
    }
    this.slipF = maxSF; this.slipR = maxSR; this.kappaF = kapF; this.kappaR = kapR;
    this.wf = (W[0].w + W[1].w) / 2; this.wr = (W[2].w + W[3].w) / 2;

    const speedFactor = uAbs < 12 ? 0.35 + 0.25 * (uAbs / 12) : 0.6 + 0.003 * this.u * this.u;
    const offDrag = (surfF.drag + surfR.drag) * 0.5 * m * speedFactor;
    const resist = (drag + 0.011 * m * G + offDrag) * Math.sign(this.u) * Math.min(1, uAbs / 0.5);
    const ax = (Fx - resist - m * G * slope) / m;
    const ay = Fy / m;
    this.u += (ax + this.v * this.rho) * dt;
    this.v += (ay - this.u * this.rho) * dt;
    // Agile F1 polar yaw inertia with subtle aero yaw stability at 250+ km/h
    const aeroYawDamp = -this.rho * q * 0.045;
    this.rho += (Mz + aeroYawDamp) / (P.izz * 0.86) * dt;
    if (uAbs < 0.5 && thr < 0.05 && Math.abs(Tdrive) < 1) { this.rho *= 0.9; this.v *= 0.9; if (brk > 0.1) this.u *= 0.9; }
    // Fast hydraulic load-transfer filter (crisp turn-in & accurate instantaneous G telemetry)
    const accBlend = Math.min(1, dt * 32);
    this.ax += (ax - this.ax) * accBlend;
    this.ay += (ay - this.ay) * accBlend;

    this.yaw -= this.rho * dt;
    const syw = Math.sin(this.yaw), cyw = Math.cos(this.yaw);
    const vx = this.u * syw - this.v * cyw, vz = this.u * cyw + this.v * syw;
    this.x += vx * dt; this.z += vz * dt;
    this.vx = vx; this.vz = vz;

    // ---- auto gearbox (crisp F1 7/8-speed close-ratio upshifts & rapid braking downshifts)
    if (this.gear > 0 && this.shiftT <= 0) {
      const rpmNow = Math.abs(this.wr * this.ratios[this.gear - 1] * RAD_TO_RPM);
      if (this.sinceShift > 0.11 && this.gear < this.nG && rpmNow > P.rpmMax * 0.985 && thr > 0.2 && locked) {
        this.shift(1);
      } else if (this.gear > 1 && this.sinceShift > (brk > 0.15 ? 0.085 : 0.12)) {
        const rpmLow = Math.abs(this.u / this.Rr * this.ratios[this.gear - 2] * RAD_TO_RPM);
        const wantRpm = brk > 0.12 ? P.rpmMax * 0.91 : P.rpmMax * 0.74;
        if (rpmLow < wantRpm && rpmNow < P.rpmMax * 0.82) this.shift(-1);
      }
    }

    // ---- read-only telemetry (wheels, brakes, chassis pitch/roll, slipAngle, yawRate, HUD/VFX/audio)
    const wO = this.wheelOmega, wA = this.wheelAngle;
    wO.fl = W[0].w; wO.fr = W[1].w; wO.rl = W[2].w; wO.rr = W[3].w;
    wO.front = this.wf; wO.rear = this.wr;
    wA.fl += W[0].w * dt; wA.fr += W[1].w * dt; wA.rl += W[2].w * dt; wA.rr += W[3].w * dt;
    wA.front += this.wf * dt; wA.rear += this.wr * dt;
    if (wA.front > 1e5 || wA.front < -1e5) {
      const wrap = Math.PI * 2000;
      wA.fl %= wrap; wA.fr %= wrap; wA.rl %= wrap; wA.rr %= wrap; wA.front %= wrap; wA.rear %= wrap;
    }

    // Carbon-ceramic brake disc thermal model (0..1): rapid heat soak under heavy braking, airflow + radiative cooling
    const pScale = 1 / Math.max(1, P.brakeTq * 110);
    const pwrF = (bWheel[0] * Math.abs(W[0].w) + bWheel[1] * Math.abs(W[1].w)) * pScale;
    const pwrR = (bWheel[2] * Math.abs(W[2].w) + bWheel[3] * Math.abs(W[3].w)) * pScale;
    const coolK = 0.14 + 0.0082 * uAbs;
    this.brakeTempF = clamp(this.brakeTempF + (pwrF * 1.48 - this.brakeTempF * (coolK + 0.24 * this.brakeTempF)) * dt, 0, 1);
    this.brakeTempR = clamp(this.brakeTempR + (pwrR * 1.38 - this.brakeTempR * (coolK + 0.24 * this.brakeTempR)) * dt, 0, 1);
    this.brakeTemp = Math.max(this.brakeTempF, this.brakeTempR * 0.92);

    // Suspension chassis dynamics: damped spring for pitch (nose dive > 0 on braking, squat < 0 on accel/upshift)
    // and roll (negative = lean outward left on right turn), matching Three.js car.chassis.rotation.{x,z}.
    const shiftKick = (this.sinceShift < 0.055 && this._lastShiftDir > 0) ? 0.0042 : 0;
    const pitchTgt = clamp(-this.ax * 0.00056 - shiftKick, -0.026, 0.036);
    const rollTgt = clamp(-this.ay * 0.00072 + (onKerb ? kerbScale * kerbWave * 0.0038 : 0), -0.038, 0.038);
    const pAcc = (pitchTgt - this.pitch) * 165 - this._pitchVel * 21;
    this._pitchVel += pAcc * dt;
    this.pitch = clamp(this.pitch + this._pitchVel * dt, -0.034, 0.042);
    const rAcc = (rollTgt - this.roll) * 175 - this._rollVel * 22;
    this._rollVel += rAcc * dt;
    this.roll = clamp(this.roll + this._rollVel * dt, -0.044, 0.044);

    // Signed body/rear drift slipAngle (rad) for camera yaw-follow & oversteer feel:
    // negative on right-turn oversteer (rear kicks left), positive on left-turn oversteer.
    const spdFade = clamp((uAbs - 2.5) / 5.5, 0, 1);
    const bodySlip = Math.atan2(this.v, Math.max(2.0, uAbs)) * spdFade;
    const rearSlip = Math.atan2(this.v - this.b * this.rho, Math.max(2.0, uAbs)) * spdFade;
    const rawSlip = clamp(0.55 * bodySlip + 0.45 * rearSlip, -0.85, 0.85);
    this.bodySlip = bodySlip;
    this.slipAngle += (rawSlip - this.slipAngle) * Math.min(1, dt * 24);
    this.yawRate = this.rho;

    const slopeRate = dt > 0 ? clamp((slope - this._prevSlope) / dt, -5, 5) : 0;
    this._prevSlope = slope;
    let bot = 0;
    if (!airborne && !offTrack && uAbs > 44) {
      const aeroLoad = down / (m * G);
      const baseBot = clamp((aeroLoad - 1.15) * 0.62, 0, 0.72);
      const compBot = clamp(Math.max(0, slopeRate) * 0.45 + (onKerb ? kerbScale * (0.3 + 0.3 * Math.abs(kerbWave)) : 0), 0, 0.65);
      bot = clamp(baseBot + (aeroLoad > 0.80 ? compBot : 0), 0, 1);
    }
    this.bottoming += (bot - this.bottoming) * Math.min(1, dt * 22);
    this.speedKmh = Math.hypot(this.u, this.v) * 3.6;
    this.slipRatio = maxSF > maxSR ? maxSF : maxSR;
    this.onKerb = onKerb;
    this.kerbIntensity = onKerb ? kerbScale * (0.5 + 0.5 * Math.abs(kerbWave)) : 0;
    this.offTrack = offTrack;
    this.airborne = airborne;
    this.justShifted = this.sinceShift < 0.05 && this._lastShiftDir !== 0;
    this.shiftDir = this.justShifted ? this._lastShiftDir : 0;
    this.latG = this.ay / G;
    this.longG = this.ax / G;
    this.surface = airborne ? 'air' : offTrack ? 'offtrack' : onKerb ? 'kerb' : 'asphalt';
    this.throttle = clamp(thrEff, 0, 1);
    this.brake = clamp(brkEff, 0, 1);
    this.steer = P.steerLock > 0 ? clamp(this.delta / P.steerLock, -1, 1) : 0;
    this.steerAngle = this.delta;
    this.rpmNorm = clamp((this.rpm - P.rpmIdle) / Math.max(1, P.rpmMax - P.rpmIdle), 0, 1.05);
  }
  shift(dir) {
    this.gear += dir; this.shiftT = this.P.shiftTime; this.sinceShift = 0;
    this._lastShiftDir = dir;
    this.events.push(dir > 0 ? 'up' : 'down');
  }
}
