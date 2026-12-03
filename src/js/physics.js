// Vehicle dynamics v3: four independently loaded tyres with combined slip and relaxation,
// load transfer split by roll stiffness, limited-slip diff, aero with active modes,
// auto clutch + sequential auto gearbox, ABS / TC / steering assist.
import { clamp, lerp } from './noise.js';

const G = 9.81, RHO = 1.2;
const RPM_TO_RAD = 2 * Math.PI / 60;
const RAD_TO_RPM = 60 / (2 * Math.PI);

// Pacejka-style normalised curve: peak 1.0 at s = 1, crisp initial bite and high progressive
// plateau (~0.88) past peak so tyres stay planted and catchable rather than snapping like soap.
const C_SH = 1.32, B_SH = Math.tan(Math.PI / (2 * C_SH));
const mf = (s) => Math.sin(C_SH * Math.atan(B_SH * s));

function tyreFx(kap, kappaPk, sy, D) {
  const sx = kap / kappaPk;
  const sn = Math.hypot(sx, sy) || 1e-6;
  return D * mf(sn) * (sx / sn) * (sx < 0 ? 1.15 : 1);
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
    this.tune = { rollF: 0.5, rearMu: P.rearMu || 1.12, lockK: 0.90, lockA: 0.55 };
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
    this.bodySlip = 0;
    this.slipAngle = 0;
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
    // Strong mid-range torque fill with crisp top-end pull and soft rev-limit roll-off
    const shape = clamp(0.30 + 0.70 * Math.sin(Math.PI / 2 * Math.min(1, x / 0.92)), 0, 1) * (x > 1.02 ? Math.max(0, 1 - (x - 1.02) * 6) : 1);
    let ers = P.powerERS;
    if (P.powerERS > 0) {
      const uAbs = Math.abs(this.u);
      // Smooth launch MGU-K ramp eliminates standing-start wheelspin spikes while keeping rocket punch
      const ersLaunch = clamp(0.55 + 0.45 * (uAbs / 20), 0.55, 1);
      const ersFade = clamp(1 - (uAbs - P.ersFadeFrom) / (P.ersFadeTo - P.ersFadeFrom), 0, 1);
      ers *= ersLaunch * ersFade;
    }
    return P.powerICE * shape + ers * clamp(x * 1.85, 0, 1);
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

    // ---- aero & high-speed ground-effect venturi floor downforce
    const q = 0.5 * RHO * this.u * this.u;
    if (P.mode === 'active') {
      const wantX = thr > 0.95 && brk < 0.02 && Math.abs(ins.steer) < 0.12 && uAbs > 42;
      // back to full-downforce mode instantly when braking or turning
      this.aeroMode += clamp((wantX ? 1 : 0) - this.aeroMode, -dt / (brk > 0.05 || Math.abs(ins.steer) > 0.2 ? 0.035 : 0.14), dt / 0.32);
    } else if (P.mode === 'drs') {
      if (brk > 0.05 || thr < 0.5) this.drs = false;
      else if (this.drsReq && uAbs > 25) this.drs = true;
      this.aeroMode += clamp((this.drs ? 1 : 0) - this.aeroMode, -dt / 0.12, dt / 0.25);
    }
    const venturiRamp = clamp((uAbs - 36) / 46, 0, 1);
    const claZEff = P.claZ * (1 + 0.07 * venturiRamp);
    const cla = lerp(claZEff, P.claX * (1 + 0.02 * venturiRamp), this.aeroMode);
    const cda = lerp(P.cdaZ, P.cdaX, this.aeroMode);
    const down = q * cla, drag = q * cda;

    // ---- steering. Full input asks for roughly the lock the tyres can use at this speed
    // (like the F1 games' steering linearity); without assist you get more lock than grip.
    const qd = q * claZEff;
    const gripAcc = P.mu * (m * G + qd) / m;
    const geoLock = this.L * gripAcc / Math.max(this.u * this.u, 1);
    let want = geoLock * this.tune.lockK + this.alphaPk * (ins.pad ? this.tune.lockA + 0.1 : this.tune.lockA);
    // braking uses up tyre grip: taper excess lock at high speed so full turn-in under braking stays planted
    if (uAbs > 25) want *= 1 - 0.28 * brk * Math.min(1, (uAbs - 25) / 30);
    let lock = Math.min(P.steerLock, this.assist.steer ? want : want * 1.45);
    let target = ins.steer * lock;
    if (this.assist.steer && uAbs > 8) { // progressive automatic catch of a sliding rear
      const rearSlide = Math.atan2(this.v - this.b * this.rho, uAbs);
      const lim = this.alphaPk * (brk > 0.3 ? 0.65 : 0.96);
      if (Math.abs(rearSlide) > lim) {
        target += clamp(rearSlide - Math.sign(rearSlide) * lim, -0.28, 0.28) * (uAbs > 48 ? 0.95 : 0.72);
        target = clamp(target, -P.steerLock, P.steerLock);
      }
    }
    const baseRate = ins.pad ? 5.0 : 3.1 + 2.6 / (1 + uAbs / 24);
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

    // ---- wheel loads (balanced front aero + subtle braking-dive front wing bite)
    const h = P.cgH, L = this.L;
    const dLong = m * this.ax * h / L;
    const aeroFrontEff = clamp(P.aeroFront + 0.012 * venturiRamp + clamp(-this.ax / 55, 0, 1) * 0.014, 0.40, 0.46);
    const axleF = m * G * this.b / L + down * aeroFrontEff - dLong;
    const axleR = m * G * this.a / L + down * (1 - aeroFrontEff) + dLong;
    const rollF = this.tune.rollF; // front share of lateral load transfer
    const dLatF = m * this.ay * h * rollF / this.tF, dLatR = m * this.ay * h * (1 - rollF) / this.tR;
    const kRippleF = kerbF ? 1 + 0.045 * kerbScale * kerbWave : 1;
    const kRippleR = kerbR ? 1 - 0.045 * kerbScale * kerbWave : 1;
    W[0].Fz = (axleF * 0.5 + dLatF) * kRippleF; W[1].Fz = (axleF * 0.5 - dLatF) * kRippleF;
    W[2].Fz = (axleR * 0.5 + dLatR) * kRippleR; W[3].Fz = (axleR * 0.5 - dLatR) * kRippleR;
    for (let i = 0; i < 4; i++) W[i].Fz = Math.max(60, W[i].Fz);

    // ---- drivetrain
    const gearR = this.gear === -1 ? -this.ratios[0] * 0.9 : this.ratios[this.gear - 1];
    const wRear = (W[2].w + W[3].w) * 0.5;
    const wheelRpm = Math.abs(wRear * gearR * RAD_TO_RPM);
    const bt = thr > this.boost ? P.turboLag : 0.10;
    this.boost += (thr - this.boost) * Math.min(1, dt / Math.max(0.01, bt));
    let thrEff = thr * (P.mode === 'turbo' ? 0.35 + 0.65 * this.boost : 0.92 + 0.08 * this.boost);
    if (this.assist.tc > 0 && this.gear !== -1) {
      // Crisp anti-bog TC: holds rear tyres right at peak longitudinal traction while allowing
      // punchy corner exits; only trims for lateral oversteer when the rear genuinely steps out.
      const kLim = this.assist.tc === 2 ? this.kappaPk * 0.78 : this.kappaPk * 0.96;
      const kap = Math.max(W[2].kappa, W[3].kappa);
      const rearSlideAbs = uAbs > 4 ? Math.abs(Math.atan2(this.v - this.b * this.rho, uAbs)) : 0;
      const slideLim = this.alphaPk * (this.assist.tc === 2 ? 1.05 : 1.25);
      const latOver = Math.max(0, rearSlideAbs - slideLim) * 0.45 + Math.max(0, this.slipR - (this.assist.tc === 2 ? 1.15 : 1.38)) * 0.06;
      const over = Math.max(kap - kLim, latOver);
      this.tcCut = clamp(this.tcCut + (over > 0 ? over * 440 : -9.5) * dt, 0, 0.88);
      thrEff *= 1 - this.tcCut;
    } else this.tcCut = 0;
    this.sinceShift += dt;
    if (this.shiftT > 0) { this.shiftT -= dt; thrEff *= P.mode === 'turbo' ? 0 : 0.45; }

    let Tdrive = 0;
    const clutchLock = P.rpmLaunch * 0.94;
    let locked = true;
    if ((this.gear === 1 || this.gear === -1) && wheelRpm < clutchLock) {
      locked = false;
      // Crisp launch spool & modulated clutch bite for explosive, planted starts off the line
      const tgt = lerp(P.rpmIdle + 500, P.rpmLaunch, clamp(thr * 1.25, 0, 1));
      this.rpm += (Math.max(tgt, wheelRpm) - this.rpm) * Math.min(1, dt * 15);
      const bite = clamp(thr * 4.5, 0, 1);
      Tdrive = (this.powerAt(this.rpm) / (this.rpm * RPM_TO_RAD)) * thrEff * gearR * 0.95 * bite;
      this.clutchSlip = 1 - wheelRpm / Math.max(1, this.rpm);
    }
    if (locked) {
      this.clutchSlip = 0;
      this.rpm += (Math.max(wheelRpm, P.rpmIdle) - this.rpm) * Math.min(1, dt * (this.shiftT > 0 ? 28 : 65));
      this.limiter = this.rpm > P.rpmLimit;
      const Te = this.limiter ? 0 : this.powerAt(this.rpm) / (Math.max(this.rpm, P.rpmIdle) * RPM_TO_RAD) * thrEff;
      let Teb = thr < 0.05 ? -P.engBrake * (P.powerICE / (P.rpmMax * RPM_TO_RAD)) * (this.rpm / P.rpmMax) * (1 - 0.7 * brk) : 0;
      if (this.assist.tc > 0) Teb *= clamp(1.8 - this.slipR, 0, 1);
      Tdrive = (Te + Teb) * gearR * 0.94;
    }

    // ---- brakes (per wheel), immediate response, smooth ABS & trail-braking balance
    const d0 = this.delta;
    const brkEff = brk;
    this._brkEff = brkEff;
    const bTot = brkEff * P.brakeTq * 2.0;
    const bWheel = this._bWheel;
    bWheel[0] = bTot * P.brakeFront * 0.5;
    bWheel[1] = bWheel[0];
    bWheel[2] = bTot * (1 - P.brakeFront) * 0.5;
    bWheel[3] = bWheel[2];
    this.absOn = false;
    // ABS: hold each tyre right at peak braking slip (smooth modulation, zero lockup snaps)
    if (this.assist.abs && brkEff > 0.01) for (let i = 0; i < 4; i++) {
      const over = (-W[i].kappa - this.kappaPk * 1.0) / (this.kappaPk * 0.38);
      if (over > 0) { bWheel[i] *= clamp(1 - over, 0.12, 1); this.absOn = true; }
    }
    // Stability under trail-braking: shift brake bias forward while steering hard so the rear stays planted
    if (brkEff > 0.01) {
      const sh = Math.min(1, Math.abs(d0) / 0.11) * 0.24;
      bWheel[2] *= 1 - sh; bWheel[3] *= 1 - sh;
    }
    // Rear tyres already working hard sideways bleed brake pressure along the friction circle
    if (brkEff > 0.01 && this.assist.abs) for (let i = 2; i < 4; i++) {
      const k = clamp(1 - ((W[i].sy || 0) - 0.72) * 1.55, 0.25, 1);
      if (k < 1) { bWheel[i] *= k; this.absOn = true; }
    }

    // ---- differential: asymmetric power/coast clutch LSD (freer turn-in on coast, stronger exit traction on power)
    const lsdLock = Tdrive > 0 ? 280 + 0.40 * Tdrive : 150 + 0.22 * Math.abs(Tdrive);
    const lsd = clamp((W[2].w - W[3].w) * 400, -lsdLock, lsdLock);
    const Tin = this._Tin;
    Tin[0] = 0; Tin[1] = 0; Tin[2] = Tdrive * 0.5 - lsd; Tin[3] = Tdrive * 0.5 + lsd;
    const Iw = this._Iw;
    const rearIw = 1.1 + (locked ? 0.045 * gearR * gearR : 0);
    Iw[0] = 1.1; Iw[1] = 1.1; Iw[2] = rearIw; Iw[3] = rearIw;

    // ---- tyres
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
      // slip angle with crisp relaxation length
      const aT = Math.atan2(vyw, ve);
      const relax = Math.min(1, (Math.abs(vxw) + 3.5) * dt / 0.12);
      w.alpha += (aT - w.alpha) * relax;
      const effGrip = w.front ? this._gripF : this._gripR;
      const mu = P.mu * clamp(1 - 0.08 * (w.Fz / 3500 - 1), 0.75, 1.1) * effGrip * (w.front ? 1 : this.tune.rearMu);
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
      const fxw = F * (sx / sn) * (sx < 0 ? 1.15 : 1);
      // Progressive combined-slip lateral retention: keeps realistic friction-circle rotation
      // without collapsing lateral grip to zero during heavy throttle or braking spikes.
      const sxLat = Math.min(Math.abs(sx), 1.9) * 0.78;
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

    // Speed-scaled aero yaw stability damping: damps only excess yaw overshoot (oversteer / tail wag)
    // beyond the physically achievable steered arc, never injecting artificial turn-in torque.
    if (this.u > 8 && !airborne) {
      const effG = Math.min(this._gripF, this._gripR);
      const maxYaw = effG * gripAcc / Math.max(this.u, 8);
      const rhoIdeal = clamp(this.u * Math.tan(d) / this.L, -maxYaw, maxYaw);
      if (this.rho * rhoIdeal < 0 || Math.abs(this.rho) > Math.abs(rhoIdeal)) {
        const stabK = P.izz * (1.1 + 1.8 * venturiRamp) * effG;
        Mz -= (this.rho - rhoIdeal) * stabK;
      }
    }

    const speedFactor = uAbs < 12 ? 0.35 + 0.25 * (uAbs / 12) : 0.6 + 0.003 * this.u * this.u;
    const offDrag = (surfF.drag + surfR.drag) * 0.5 * m * speedFactor;
    const resist = (drag + 0.011 * m * G + offDrag) * Math.sign(this.u) * Math.min(1, uAbs / 0.5);
    const ax = (Fx - resist - m * G * slope) / m;
    const ay = Fy / m;
    this.u += (ax + this.v * this.rho) * dt;
    this.v += (ay - this.u * this.rho) * dt;
    this.rho += Mz / P.izz * dt;
    if (uAbs < 0.5 && thr < 0.05 && Math.abs(Tdrive) < 1) { this.rho *= 0.9; this.v *= 0.9; if (brk > 0.1) this.u *= 0.9; }
    this.ax += (ax - this.ax) * Math.min(1, dt * 22);
    this.ay += (ay - this.ay) * Math.min(1, dt * 22);

    this.yaw -= this.rho * dt;
    const syw = Math.sin(this.yaw), cyw = Math.cos(this.yaw);
    const vx = this.u * syw - this.v * cyw, vz = this.u * cyw + this.v * syw;
    this.x += vx * dt; this.z += vz * dt;
    this.vx = vx; this.vz = vz;

    // ---- auto gearbox
    if (this.gear > 0 && this.shiftT <= 0 && this.sinceShift > 0.12) {
      const rpmNow = Math.abs(this.wr * this.ratios[this.gear - 1] * RAD_TO_RPM);
      if (this.gear < this.nG && rpmNow > P.rpmMax * 0.985 && thr > 0.2 && locked) this.shift(1);
      else if (this.gear > 1) {
        const rpmLow = Math.abs(this.u / this.Rr * this.ratios[this.gear - 2] * RAD_TO_RPM);
        const wantRpm = brk > 0.1 ? P.rpmMax * 0.9 : P.rpmMax * 0.72;
        if (rpmLow < wantRpm && rpmNow < P.rpmMax * 0.8) this.shift(-1);
      }
    }

    // ---- read-only telemetry (wheels, brakes, chassis pitch/roll, HUD/VFX/audio)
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
    const pScale = 1 / Math.max(1, P.brakeTq * 115);
    const pwrF = (bWheel[0] * Math.abs(W[0].w) + bWheel[1] * Math.abs(W[1].w)) * pScale;
    const pwrR = (bWheel[2] * Math.abs(W[2].w) + bWheel[3] * Math.abs(W[3].w)) * pScale;
    const coolK = 0.14 + 0.0082 * uAbs;
    this.brakeTempF = clamp(this.brakeTempF + (pwrF * 1.45 - this.brakeTempF * (coolK + 0.24 * this.brakeTempF)) * dt, 0, 1);
    this.brakeTempR = clamp(this.brakeTempR + (pwrR * 1.35 - this.brakeTempR * (coolK + 0.24 * this.brakeTempR)) * dt, 0, 1);
    this.brakeTemp = Math.max(this.brakeTempF, this.brakeTempR * 0.92);

    // Suspension chassis dynamics: damped spring for pitch (nose dive > 0 on braking, squat < 0 on accel/upshift)
    // and roll (negative = lean outward left on right turn), matching Three.js car.chassis.rotation.{x,z}.
    const shiftKick = (this.sinceShift < 0.055 && this._lastShiftDir > 0) ? 0.0040 : 0;
    const pitchTgt = clamp(-this.ax * 0.00056 - shiftKick, -0.026, 0.036);
    const rollTgt = clamp(-this.ay * 0.00075 + (onKerb ? kerbScale * kerbWave * 0.0035 : 0), -0.038, 0.038);
    const pAcc = (pitchTgt - this.pitch) * 160 - this._pitchVel * 21;
    this._pitchVel += pAcc * dt;
    this.pitch = clamp(this.pitch + this._pitchVel * dt, -0.034, 0.042);
    const rAcc = (rollTgt - this.roll) * 170 - this._rollVel * 22;
    this._rollVel += rAcc * dt;
    this.roll = clamp(this.roll + this._rollVel * dt, -0.044, 0.044);

    // Signed body/rear drift slipAngle (rad) & yawRate telemetry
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
      const baseBot = clamp((aeroLoad - 1.05) * 0.65, 0, 0.7);
      const compBot = clamp(Math.max(0, slopeRate) * 0.45 + (onKerb ? kerbScale * (0.3 + 0.3 * Math.abs(kerbWave)) : 0), 0, 0.65);
      bot = clamp(baseBot + (aeroLoad > 0.75 ? compBot : 0), 0, 1);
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
