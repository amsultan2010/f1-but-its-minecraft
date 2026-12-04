// Engine audio: source-filter synthesis per era (combustion pulse train -> exhaust resonances),
// with turbo/MGU-K/gear whine, overrun pops, tyre/wind/road noise and a Minecraft-style UI click.
const PROC = `
// Source-filter engine model: every combustion fires a pressure pulse (one per cylinder per two
// revolutions); the pulse train runs through the exhaust's fixed resonances (formants), a pipe
// comb and a little saturation. Pitch therefore follows the firing rate exactly, while the tone
// (what makes a V10/V8 scream or a turbo V6 growl) comes from the resonances, which do not move.
function Res(f, q, sr){ // constant-peak band-pass biquad
  const w=2*Math.PI*f/sr, al=Math.sin(w)/(2*q), a0=1+al;
  this.b0=al/a0; this.b2=-al/a0; this.a1=-2*Math.cos(w)/a0; this.a2=(1-al)/a0; this.x1=0; this.x2=0; this.y1=0; this.y2=0;
}
Res.prototype.run=function(x){ const y=this.b0*x+this.b2*this.x2-this.a1*this.y1-this.a2*this.y2; this.x2=this.x1; this.x1=x; this.y2=this.y1; this.y1=y; return y; };
const ERA = [
  // 2026: 1.6 L hybrid turbo V6 (3 firings per rev): deep punchy V6 body + crisp rev tone,
  // dual-stage turbo spool + wastegate flutter on lift, and singing MGU-K harmonic whine
  { formants: [[165, 2.1, 1.0], [450, 2.9, 0.92], [1050, 3.4, 0.62], [2250, 3.8, 0.32], [3850, 4.6, 0.12]],
    harm: [0.16, 0.24, 0.14, 0.06, 0.0], cylOverride: 0,
    comb: 3.25, combFb: -0.54, cylVar: [1, 0.87, 0.96, 1.06, 0.91, 1.0], jitter: 0.032, crack: 0.07, sat: 2.25,
    lpLo: 980, lpHi: 4800, rasp: 0.24, turbo: 0.026, mguk: 0.038, gain: 1.95 },
  // 2010: 2.4 L flat-plane V8 (18,000 rpm, 4 firings per rev): hard-edged screaming open exhaust
  { formants: [[310, 2.0, 0.30], [920, 2.4, 0.85], [1950, 3.1, 1.05], [3450, 3.5, 0.68], [5400, 4.0, 0.30]],
    harm: [0.05, 0.22, 0.20, 0.11, 0.04], cylOverride: 0,
    comb: 1.88, combFb: -0.42, cylVar: [1, 0.97, 1.03, 0.96, 0.99, 1.03, 0.97, 1.0], jitter: 0.015, crack: 0.12, sat: 2.55,
    lpLo: 1500, lpHi: 9400, rasp: 0.27, turbo: 0, mguk: 0, gain: 0.82 },
  // 2006: high-rev V10 screamer (5 firings per rev feel, soaring harmonic trumpet choir up to 20,000 rpm)
  { formants: [[340, 2.0, 0.28], [1080, 2.5, 0.86], [2250, 3.2, 1.08], [3950, 3.6, 0.76], [6100, 4.2, 0.36]],
    harm: [0.03, 0.24, 0.22, 0.14, 0.10], cylOverride: 10,
    comb: 1.58, combFb: -0.44, cylVar: [1, 0.96, 1.03, 0.95, 1.01, 0.98, 1.04, 0.96, 1.02, 0.99], jitter: 0.018, crack: 0.14, sat: 2.75,
    lpLo: 1750, lpHi: 11200, rasp: 0.29, turbo: 0, mguk: 0, gain: 0.76 },
];
class Eng {
  constructor(sr){
    this.sr=sr; this.seed=1234567; this.n=0;
    this.p={rpm:4000,load:0,cyl:6,era:0,boost:0,lim:0,gwF:0,gwA:0,vol:0,lp:1,rmax:12000,doppler:1};
    this.s={rpm:4000,load:0,boost:0,gwF:0,gwA:0,vol:0,lp:1,doppler:1};
    this.fph=0; this.hph=0; this.k=0; this.carry=0; this.cnt=0; this.env=0;
    this.pop=0; this.popF=0; this.crackleN=0; this.crackleWait=0;
    this.shiftCut=0; this.shiftBark=0; this.bov=0; this.bovPh=0; this.prevLoad=0;
    this.lp1=0; this.lp2=0; this.hp=0; this.hpx=0; this.cr=0; this.crx=0; this.ni=0;
    this.tph=0; this.kph=0; this.gph=0; this.lastAmp=1;
    this.build(0);
  }
  rnd(){ this.seed=(this.seed*1664525+1013904223)>>>0; return this.seed/4294967296; }
  build(era){
    this.era=era; const e=ERA[era] || ERA[0]; this.e=e;
    this.res=e.formants.map(([f,q,g])=>{ const r=new Res(Math.min(f, this.sr*0.45), q, this.sr); r.g=g; return r; });
    this.comb=new Float32Array(Math.max(2, Math.round(e.comb*this.sr/1000))); this.ci=0;
  }
  triggerShift(dir, intensity){
    const k = Math.max(0.25, Math.min(1.5, intensity || 1));
    if (dir > 0) {
      // Crisp upshift ignition cut (~28ms) followed by exhaust bark
      this.shiftCut = Math.round(this.sr * 0.028);
      this.shiftBark = 0.85 * k;
    } else if (dir < 0) {
      // Downshift overrun crackle cluster
      this.pop = Math.max(this.pop, 0.75 * k);
      this.crackleN = Math.max(this.crackleN, 3 + Math.floor(this.rnd() * 3));
      this.crackleWait = Math.round(this.sr * (0.022 + this.rnd() * 0.025));
    }
  }
  setParams(d){
    const era=d.era;
    const prevL = this.p.load;
    Object.assign(this.p, d);
    if (era !== undefined && era !== this.era) this.build(era);
    if (d.shift) {
      this.triggerShift(d.shift, d.shiftInt || 1);
      this.p.shift = 0;
    }
    // Detect sudden throttle lift at high RPM -> overrun crackles + turbo wastegate flutter
    const rn = this.s.rpm / Math.max(1000, this.p.rmax);
    if (d.load !== undefined && prevL - d.load > 0.35 && rn > 0.45) {
      if (this.e.turbo > 0 && this.s.boost > 0.35) this.bov = Math.min(1, this.s.boost);
      if (this.crackleN === 0) {
        this.crackleN = 2 + Math.floor(this.rnd() * 4);
        this.crackleWait = Math.round(this.sr * (0.03 + this.rnd() * 0.04));
      }
    }
    this.prevLoad = this.p.load;
  }
  sample(){
    const p=this.p, s=this.s, e=this.e, sr=this.sr;
    s.rpm += (p.rpm - s.rpm) * 0.004; s.load += (p.load - s.load) * 0.004; s.boost += (p.boost - s.boost) * 0.0025;
    s.gwF += (p.gwF - s.gwF) * 0.01; s.gwA += (p.gwA - s.gwA) * 0.003; s.vol += (p.vol - s.vol) * 0.003; s.lp += (p.lp - s.lp) * 0.002;
    s.doppler += (p.doppler - s.doppler) * 0.006;
    const dop = s.doppler < 0.68 ? 0.68 : (s.doppler > 1.38 ? 1.38 : s.doppler);
    const load=s.load, nC=e.cylOverride || p.cyl, rn=s.rpm/Math.max(1000, p.rmax);
    // ---- upshift ignition cut envelope
    let cutMul = 1;
    if (this.shiftCut > 0) {
      this.shiftCut--;
      cutMul = 0.14;
      if (this.shiftCut === 0 && this.shiftBark > 0) {
        this.pop = Math.max(this.pop, this.shiftBark);
        this.shiftBark = 0;
      }
    }
    // ---- combustion pulses (fractional timing, so the pitch is clean even at 1,600 Hz)
    const fireHz = (s.rpm/60*nC/2) * dop;
    const inc = fireHz/sr;
    let x = this.carry; this.carry = 0;
    this.fph += inc;
    if (this.fph >= 1) {
      this.fph -= 1;
      const frac = this.fph/inc;
      this.k = (this.k+1) % nC; this.cnt++;
      const cut = (p.lim && (this.cnt % 3) !== 0) || cutMul < 0.5;
      const strength = cut ? 0.07 : (0.22 + 0.78*load);
      const a = e.cylVar[this.k % e.cylVar.length] * strength * (1 + e.jitter*(this.rnd()*2-1));
      this.lastAmp = a;
      x += a*(1-frac); this.carry = a*frac;
      // overrun: unburnt fuel popping in the exhaust after lifting at high rpm
      if (load < 0.08 && rn > 0.44 && this.rnd() < 0.025) this.pop = Math.max(this.pop, 0.55 + this.rnd()*0.8);
    }
    // ---- phase-locked multi-harmonic oscillator bank (band-limited below Nyquist)
    this.hph += inc; if (this.hph >= 1) this.hph -= 1;
    const hm = e.harm, nyq = sr * 0.42;
    const ph1 = this.hph * 6.2831853;
    let ho = Math.sin(ph1 * 0.5) * hm[0];
    if (fireHz < nyq)       ho += Math.sin(ph1) * hm[1];
    if (fireHz * 2 < nyq)   ho += Math.sin(ph1 * 2) * hm[2];
    if (fireHz * 3 < nyq)   ho += Math.sin(ph1 * 3) * hm[3];
    if (fireHz * 1.25 < nyq && hm[4] > 0) ho += Math.sin(ph1 * 1.25) * hm[4];
    x += ho * (0.22 + 0.78 * load) * cutMul * 0.36;
    // ---- scheduled downshift / overrun crackle bursts
    if (this.crackleN > 0) {
      this.crackleWait--;
      if (this.crackleWait <= 0) {
        this.pop = Math.max(this.pop, 0.5 + this.rnd() * 0.75);
        this.crackleN--;
        this.crackleWait = Math.round(sr * (0.025 + this.rnd() * 0.055));
      }
    }
    // ---- exhaust: formant bank + pipe comb
    let y = 0;
    for (const r of this.res) y += r.run(x)*r.g;
    // sharp edge of each pulse (the metallic crack of an open exhaust)
    const cr = x - this.crx; this.crx = x; y += cr*e.crack*(0.4+0.6*load);
    const ci=this.ci, d=this.comb[ci]; this.comb[ci] = y + d*e.combFb; this.ci = (ci+1) % this.comb.length;
    y = y*0.76 + d*0.44;
    // intake roar: noise breathing with the firing pulses
    this.ni += 0.5*((this.rnd()*2-1) - this.ni);
    this.env += 0.02*(Math.abs(x)*40 - this.env);
    y += this.ni*Math.min(1,this.env)*e.rasp*(0.3+0.7*load)*(0.4+0.6*rn);
    // crisp resonant exhaust pop/crackle
    if (this.pop > 0.001) {
      const pn = (this.rnd()*2-1);
      this.popF += 0.35 * (pn - this.popF);
      y += (pn * 0.55 + this.popF * 0.9) * this.pop * 0.85;
      this.pop *= 0.9935;
    }
    // ---- saturation and tone: brighter and harder with load and rpm
    const dr = e.sat*(0.6 + 0.6*load);
    y = Math.tanh(y*2.2*dr)/Math.tanh(dr);
    const fc = (e.lpLo + (e.lpHi - e.lpLo)*Math.pow(0.35*load + 0.65*rn, 1.15))*(0.75 + 0.25*s.lp)*(0.55 + 0.45*dop);
    const a1 = 1 - Math.exp(-6.2831853*Math.min(fc, sr*0.45)/sr);
    this.lp1 += a1*(y - this.lp1); this.lp2 += a1*(this.lp1 - this.lp2);
    y = this.lp2;
    // ---- turbo whistle + wastegate flutter, MGU-K whine, straight-cut gear whine
    if (e.turbo > 0) {
      const tf = Math.min(sr*0.45, (2700 + 7400*s.boost*rn) * dop);
      this.tph += tf/sr; if(this.tph>1)this.tph-=1;
      y += (Math.sin(this.tph*6.2831853) + 0.35*Math.sin(this.tph*9.424778))*s.boost*e.turbo;
      if (this.bov > 0.004) {
        this.bovPh += 19 / sr; if (this.bovPh > 1) this.bovPh -= 1;
        const flut = 0.5 + 0.5 * Math.sin(this.bovPh * 6.2831853);
        y += this.ni * this.bov * flut * 0.12;
        this.bov *= 0.9997;
      }
    }
    if (e.mguk > 0) {
      const kf = Math.min(sr*0.45, (s.rpm/60*(load > 0.15 ? 7.5 : 6.8)) * dop);
      this.kph += kf/sr; if(this.kph>1)this.kph-=1;
      y += (Math.sin(this.kph*6.2831853) + 0.32*Math.sin(this.kph*12.566) + 0.12*Math.sin(this.kph*18.85))*e.mguk*(0.24+0.76*load);
    }
    this.gph += Math.min(sr*0.45, s.gwF * dop)/sr; if(this.gph>1)this.gph-=1;
    y += Math.sin(this.gph*6.2831853)*s.gwA;
    // DC block
    const out = y - this.hpx + 0.995*this.hp; this.hpx = y; this.hp = out;
    this.n++;
    return out*s.vol*e.gain*(0.55 + 0.45*load);
  }
}
`;

const WORKLET = PROC + `
class EngProc extends AudioWorkletProcessor {
  constructor(){ super(); this.e=new Eng(sampleRate); this.port.onmessage=(m)=>this.e.setParams(m.data); }
  process(i,o){ const ch=o[0][0]; for(let k=0;k<ch.length;k++) ch[k]=this.e.sample(); if(o[0][1]) o[0][1].set(ch); return true; }
}
registerProcessor('eng-proc', EngProc);
`;

export class Audio {
  constructor() {
    this.ctx = null; this.ready = false; this.muted = false;
    this.vol = 0.8; this.level = 1; this._rawVol = 1; this._init = null;
    this._cavernBase = 0;
    // Preallocated worklet message object (zero GC in update loop)
    this._engMsg = { rpm: 0, load: 0, boost: 0, lim: 0, gwF: 0, gwA: 0, vol: 0, lp: 1, doppler: 1 };
    this._shiftMsg = { shift: 0, shiftInt: 1 };
  }
  init() {
    if (this._init) return this._init;
    this._init = this._doInit();
    return this._init;
  }
  async _doInit() {
    const ctx = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : this.vol * this.level;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 3.5; comp.attack.value = 0.004; comp.release.value = 0.15;
    this.master.connect(comp); comp.connect(ctx.destination);
    this.ui = ctx.createGain(); this.ui.gain.value = this.muted ? 0 : 0.9 * this.level; this.ui.connect(ctx.destination);
    // Vehicle spatialization bus (TV Broadcast / Heli: air-absorption LP -> distance gain -> stereo panner -> master)
    this.vehBus = ctx.createGain(); this.vehBus.gain.value = 1;
    this.distLP = ctx.createBiquadFilter(); this.distLP.type = 'lowpass'; this.distLP.frequency.value = 20000; this.distLP.Q.value = 0.65;
    this.distGain = ctx.createGain(); this.distGain.gain.value = 1;
    this.camPan = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
    this.vehBus.connect(this.distLP);
    this.distLP.connect(this.distGain);
    if (this.camPan) {
      this.camPan.pan.value = 0;
      this.distGain.connect(this.camPan);
      this.camPan.connect(this.master);
    } else {
      this.distGain.connect(this.master);
    }
    this.engGain = ctx.createGain(); this.engGain.gain.value = 0.7;
    // body resonance / onboard EQ
    this.engEQ = ctx.createBiquadFilter(); this.engEQ.type = 'peaking'; this.engEQ.frequency.value = 220; this.engEQ.Q.value = 0.8; this.engEQ.gain.value = 4;
    this.engGain.connect(this.engEQ); this.engEQ.connect(this.vehBus);
    // Cavern & outdoor trackside reverb/echo send: lightweight dual-tap damped feedback delay
    this.cavernWet = ctx.createGain(); this.cavernWet.gain.value = this._cavernBase;
    const cTapA = ctx.createDelay(0.25); cTapA.delayTime.value = 0.058;
    const cTapB = ctx.createDelay(0.25); cTapB.delayTime.value = 0.097;
    const cDamp = ctx.createBiquadFilter(); cDamp.type = 'lowpass'; cDamp.frequency.value = 1750; cDamp.Q.value = 0.7;
    const cHp = ctx.createBiquadFilter(); cHp.type = 'highpass'; cHp.frequency.value = 140;
    const cFbA = ctx.createGain(); cFbA.gain.value = 0.34;
    const cFbB = ctx.createGain(); cFbB.gain.value = 0.28;
    this.distGain.connect(cHp);
    cHp.connect(cTapA); cHp.connect(cTapB);
    cTapA.connect(cDamp); cTapB.connect(cDamp);
    cDamp.connect(cFbA); cFbA.connect(cTapB);
    cDamp.connect(cFbB); cFbB.connect(cTapA);
    cDamp.connect(this.cavernWet);
    this.cavernWet.connect(this.master);
    this._cavernIn = cHp;
    let workletUrl = null;
    try {
      workletUrl = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }));
      await ctx.audioWorklet.addModule(workletUrl);
      this.node = new AudioWorkletNode(ctx, 'eng-proc', { outputChannelCount: [2] });
      this.post = (d) => this.node.port.postMessage(d);
    } catch (e) {
      const Eng = new Function(PROC + '; return Eng;')();
      const eng = new Eng(ctx.sampleRate);
      this.node = ctx.createScriptProcessor(1024, 0, 1);
      this.node.onaudioprocess = (ev) => { const ch = ev.outputBuffer.getChannelData(0); for (let k = 0; k < ch.length; k++) ch[k] = eng.sample(); };
      this.post = (d) => eng.setParams(d);
    } finally {
      if (workletUrl) URL.revokeObjectURL(workletUrl);
    }
    this.node.connect(this.engGain);
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = nb.getChannelData(0); let b = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = 0.97 * b + 0.03 * w; d[i] = w * 0.5 + b * 2; }
    const noise = (type, f, Q, dest = this.master) => {
      const s = ctx.createBufferSource(); s.buffer = nb; s.loop = true;
      const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = Q;
      const g = ctx.createGain(); g.gain.value = 0;
      s.connect(fl); fl.connect(g); g.connect(dest); s.start();
      return { g, fl };
    };
    // Aerodynamic wind rush (low cockpit buffet + high-speed air hiss; routed straight to master, muted in TV Broadcast)
    this.wind = noise('bandpass', 420, 0.55, this.master);
    this.windHi = noise('bandpass', 1500, 0.75, this.master);
    // Tyre scrub (early slip grain) + dual-resonance tyre squeal (routed through vehicle spatial bus)
    this.scrub = noise('bandpass', 520, 1.6, this.vehBus);
    this.squeal = noise('bandpass', 1150, 9, this.vehBus);
    this.squeal2 = noise('bandpass', 1650, 12, this.vehBus);
    // Surface rumble (off-track gravel/grass) & tarmac road hum
    this.rumble = noise('lowpass', 260, 0.7, this.vehBus);
    this.road = noise('lowpass', 140, 0.9, this.vehBus);
    // Kerb rumble thump: speed-locked periodic thump oscillator + lowpass impact body
    const kOsc = ctx.createOscillator(); kOsc.type = 'sawtooth'; kOsc.frequency.value = 32;
    const kLp = ctx.createBiquadFilter(); kLp.type = 'lowpass'; kLp.frequency.value = 155; kLp.Q.value = 1.6;
    const kG = ctx.createGain(); kG.gain.value = 0;
    kOsc.connect(kLp); kLp.connect(kG); kG.connect(this.vehBus); kOsc.start();
    this.kerb = { osc: kOsc, fl: kLp, g: kG };
    this.kerbNoise = noise('bandpass', 190, 1.1, this.vehBus);
    this.noiseBuf = nb;
    this.ready = true;
    if (this.pendingEra) this.post(this.pendingEra);
  }
  resume() { if (this.ctx && this.ctx.state !== 'running') this.ctx.resume(); }
  setMuted(m) { this.muted = !!m; this._apply(); }
  getMuted() { return this.muted; }
  toggleMute() { this.setMuted(!this.muted); return this.muted; }
  // overall volume 0..1 (the slider); squared so the low end of the slider stays usable
  setVolume(v) { const c = Math.max(0, Math.min(1, v)); this._rawVol = c; this.level = c * c; this._apply(); }
  getVolume() { return this._rawVol; }
  _apply() {
    const t = this.ctx ? this.ctx.currentTime : 0;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.vol * this.level, t, 0.02);
    if (this.ui) this.ui.gain.setTargetAtTime(this.muted ? 0 : 0.9 * this.level, t, 0.02);
  }
  setEra(era, P) {
    const d = { era: era === '2026' ? 0 : era === '2010' ? 1 : 2, cyl: P?.cyl ?? 6, rmax: P?.rpmMax ?? 12000 };
    if (!this.ready) { this.pendingEra = d; return; }
    this.post(d);
  }
  setCavern(amount = 0) {
    this._cavernBase = Math.max(0, Math.min(0.45, Number.isFinite(amount) ? amount : 0));
    if (this.ready && this.cavernWet) {
      this.cavernWet.gain.setTargetAtTime(this._cavernBase, this.ctx.currentTime, 0.12);
    }
  }
  setBiome(biome) {
    const k = typeof biome === 'string' ? biome.toLowerCase() : ((biome?.style || biome?.key || '').toLowerCase());
    const isCave = k === 'deepdark' || k === 'jeddah' || k === 'cave' || !!biome?.cave;
    this.setCavern(isCave ? 0.30 : (k === 'nether' || k === 'vegas' ? 0.12 : 0));
  }
  // Optional direct kerb rumble setter (also supported via st.kerb / st.onKerb in update)
  setKerb(intensity = 0, speed = 0) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const sp = Number.isFinite(speed) ? Math.max(0, speed) : 0;
    const k = Math.max(0, Math.min(1, Number.isFinite(intensity) ? intensity : 0)) * Math.min(1, sp / 8);
    // Kerb rib cadence scales with speed (~16..58 Hz)
    const freq = Math.max(14, Math.min(62, sp * 0.95));
    this.kerb.osc.frequency.setTargetAtTime(freq, t, 0.03);
    this.kerb.fl.frequency.setTargetAtTime(120 + Math.min(140, sp * 1.8), t, 0.04);
    this.kerb.g.gain.setTargetAtTime(k * 0.42, t, 0.025);
    this.kerbNoise.g.gain.setTargetAtTime(k * 0.34, t, 0.025);
  }
  // Dedicated gear shift hook: triggers worklet ignition-cut bark / downshift crackle + mechanical snap
  shift(dir = 'up', intensity = 1) {
    if (!this.ready) return;
    const isDown = dir === 'down' || dir === -1;
    this._shiftMsg.shift = isDown ? -1 : 1;
    this._shiftMsg.shiftInt = Number.isFinite(intensity) ? intensity : 1;
    this.post(this._shiftMsg);
    this._gearSnap((isDown ? 0.18 : 0.14) * this._shiftMsg.shiftInt, isDown ? 1450 : 2150);
  }
  update(st) {
    if (!this.ready || !st) return;
    const t = this.ctx.currentTime;
    const m = this._engMsg;
    // TV Broadcast / Heli spatial acoustics (defaults keep onboard & chase cams 100% unchanged)
    const tvAmt = typeof st.tvMode === 'number'
      ? Math.max(0, Math.min(1, st.tvMode))
      : (st.tvMode ? 1 : 0);
    const camDist = Number.isFinite(st.camDist) ? Math.max(0, st.camDist) : 0;
    const rawDop = Number.isFinite(st.doppler) ? Math.max(0.68, Math.min(1.38, st.doppler)) : 1;
    const rawPan = Number.isFinite(st.pan) ? Math.max(-0.88, Math.min(0.88, st.pan)) : 0;

    m.rpm = Number.isFinite(st.rpm) ? st.rpm : 4000;
    m.load = Number.isFinite(st.load) ? st.load : 0;
    m.boost = Number.isFinite(st.boost) ? st.boost : 0;
    m.lim = st.lim ? 1 : 0;
    m.gwF = Number.isFinite(st.gwF) ? st.gwF : 0;
    m.gwA = Number.isFinite(st.gwA) ? st.gwA : 0;
    m.vol = Number.isFinite(st.vol) ? st.vol : 0;
    m.lp = Number.isFinite(st.lp) ? st.lp : 1;
    m.doppler = 1 + (rawDop - 1) * tvAmt;
    this.post(m);
    this.engEQ.gain.setTargetAtTime(m.lp > 0.9 ? 6 : 3, t, 0.2);

    if (this.distLP && this.distGain) {
      if (tvAmt > 0.001) {
        const distVol = Math.max(0.10, Math.min(1.38, 14 / Math.max(7.5, camDist)));
        const targetGain = 1 + (distVol - 1) * tvAmt;
        const dNorm = Math.max(0, Math.min(1, (camDist - 8) / 122));
        const tvLP = 16000 * Math.pow(950 / 16000, dNorm);
        const targetLP = 20000 * Math.pow(tvLP / 20000, tvAmt);
        this.distGain.gain.setTargetAtTime(targetGain, t, 0.032);
        this.distLP.frequency.setTargetAtTime(targetLP, t, 0.038);
        if (this.camPan) this.camPan.pan.setTargetAtTime(rawPan * tvAmt, t, 0.035);
      } else {
        this.distGain.gain.setTargetAtTime(1, t, 0.05);
        this.distLP.frequency.setTargetAtTime(20000, t, 0.05);
        if (this.camPan) this.camPan.pan.setTargetAtTime(0, t, 0.05);
      }
    }

    const sp = Number.isFinite(st.speed) ? Math.max(0, st.speed) : 0;
    // Suppress driver cockpit wind rush in TV Broadcast (and attenuate in Heli) so fly-by engine dominates
    const wm = (Number.isFinite(st.windMul) ? st.windMul : 1) * Math.max(0, 1 - tvAmt);
    // Dual-band aerodynamic wind rush (low buffeting + high-speed air hiss)
    this.wind.g.gain.setTargetAtTime(Math.min(0.42, sp * sp / 10500) * wm, t, 0.05);
    this.wind.fl.frequency.setTargetAtTime(280 + sp * 10, t, 0.1);
    const hiSpd = Math.max(0, sp - 24);
    this.windHi.g.gain.setTargetAtTime(Math.min(0.22, hiSpd * hiSpd / 16000) * wm, t, 0.06);
    this.windHi.fl.frequency.setTargetAtTime(1250 + sp * 14, t, 0.1);

    // Road surface hum
    this.road.g.gain.setTargetAtTime(Math.min(0.24, sp / 300) * (st.onPath ? 1 : 0), t, 0.08);

    // Proportional tyre scrub (early slip) + dual-resonance tyre squeal (heavy slip/lockup)
    const slip = Number.isFinite(st.slip) ? st.slip : 0;
    const spdGate = Math.min(1, sp / 6);
    const tarmac = st.onPath ? 1 : 0.15;
    const sc = Math.max(0, slip - 0.65) * tarmac * spdGate;
    this.scrub.g.gain.setTargetAtTime(Math.min(0.24, sc * 0.22), t, 0.035);
    this.scrub.fl.frequency.setTargetAtTime(460 + Math.min(340, sc * 260), t, 0.05);
    const sq = Math.max(0, slip - 1.0) * tarmac * spdGate;
    this.squeal.g.gain.setTargetAtTime(Math.min(0.22, sq * 0.2), t, 0.03);
    this.squeal2.g.gain.setTargetAtTime(Math.min(0.11, sq * 0.085), t, 0.03);
    this.squeal.fl.frequency.setTargetAtTime(1020 + Math.min(520, sq * 310), t, 0.05);
    this.squeal2.fl.frequency.setTargetAtTime(1620 + Math.min(480, sq * 260), t, 0.05);

    // Off-track gravel/grass rumble
    this.rumble.g.gain.setTargetAtTime(st.offroad ? Math.min(0.9, sp / 30) : 0, t, 0.05);

    // Kerb rumble thump (supports st.kerb 0..1 or boolean st.onKerb)
    const rawKerb = st.kerb !== undefined ? st.kerb : (st.onKerb ? 1 : 0);
    const kerbAmt = Number.isFinite(rawKerb) ? rawKerb : 0;
    if (kerbAmt > 0.01) {
      const k = Math.min(1, kerbAmt) * Math.min(1, sp / 8);
      const freq = Math.max(14, Math.min(62, sp * 0.95));
      this.kerb.osc.frequency.setTargetAtTime(freq, t, 0.03);
      this.kerb.fl.frequency.setTargetAtTime(120 + Math.min(140, sp * 1.8), t, 0.04);
      this.kerb.g.gain.setTargetAtTime(k * 0.42, t, 0.025);
      this.kerbNoise.g.gain.setTargetAtTime(k * 0.34, t, 0.025);
    } else {
      this.kerb.g.gain.setTargetAtTime(0, t, 0.03);
      this.kerbNoise.g.gain.setTargetAtTime(0, t, 0.03);
    }
    // Cavern / tunnel & outdoor TV broadcast trackside echo modulation
    if (this.cavernWet) {
      const baseCav = Number.isFinite(st.cavern) ? st.cavern : (st.inTunnel ? Math.max(this._cavernBase, 0.28) : this._cavernBase);
      const distFrac = Math.max(0, Math.min(1, (camDist - 12) / 110));
      const tvEcho = tvAmt > 0.001 ? (0.12 + 0.12 * distFrac) * tvAmt : 0;
      this.cavernWet.gain.setTargetAtTime(Math.max(0, Math.min(0.45, baseCav + tvEcho)), t, 0.08);
    }
  }
  thump(strength) {
    if (!this.ready) return;
    const ctx = this.ctx, s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
    const g = ctx.createGain(); const t = ctx.currentTime;
    g.gain.setValueAtTime(Math.min(1.5, strength), t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    s.connect(f); f.connect(g); g.connect(this.master); s.start(t, Math.random()); s.stop(t + 0.4);
  }
  _gearSnap(strength = 0.2, freq = 1800) {
    if (!this.ready) return;
    const ctx = this.ctx, s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 2;
    const g = ctx.createGain(); const t = ctx.currentTime;
    g.gain.setValueAtTime(strength, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    s.connect(f); f.connect(g); g.connect(this.vehBus || this.master); s.start(t, Math.random()); s.stop(t + 0.08);
  }
  // Authentic crisp Minecraft stone-button UI click (punchy pitched stone-pop + woody micro-snap, zero harsh buzz)
  click(pitch = 1.0, vol = 1.0) {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const p = Math.max(0.65, Math.min(1.6, Number.isFinite(pitch) ? pitch : 1.0));
    const v = Math.max(0.2, Math.min(1.4, Number.isFinite(vol) ? vol : 1.0));
    // 1. Pitched woody-stone pop transient (the unmistakable Minecraft button "tok")
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(760 * p, t);
    osc.frequency.exponentialRampToValueAtTime(285 * p, t + 0.017);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.32 * v, t + 0.0012);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.024);
    osc.connect(og); og.connect(this.ui);
    osc.start(t); osc.stop(t + 0.028);
    // 2. Crisp filtered woody micro-snap + tiny release tick
    const burst = (f, q, peak, dec, delay = 0) => {
      const n = ctx.createBufferSource(); n.buffer = this.noiseBuf;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
      const g = ctx.createGain(), t0 = t + delay;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak * v, t0 + 0.0008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dec);
      n.connect(bp); bp.connect(g); g.connect(this.ui);
      n.start(t0, Math.random() * 1.5); n.stop(t0 + dec + 0.01);
    };
    burst(2350 * p, 3.4, 0.58, 0.015);
    burst(1380 * p, 3.2, 0.16, 0.010, 0.012);
  }
  // Slightly higher-pitched tactile Minecraft select click for toggling & picking cards/tabs/options
  select() {
    this.click(1.24, 0.86);
  }
  uiClick() {
    this.click(1.0, 1.0);
  }
  beep(freq, dur = 0.12, vol = 0.25) {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx, t = ctx.currentTime, o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(vol, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2500;
    o.connect(lp); lp.connect(g); g.connect(this.ui); o.start(t); o.stop(t + dur + 0.02);
  }
  // Crisp Minecraft XP-orb / F1 timing sector chime ('purple' | 'green' | 'yellow')
  sectorChime(kind = 'green') {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const notes = kind === 'purple' ? [784, 1046.5, 1318.5] : kind === 'green' ? [659.25, 880] : [523.25];
    notes.forEach((freq, idx) => {
      const t0 = t + idx * 0.065;
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, t0);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.14, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.16);
      o.connect(g); g.connect(this.ui);
      o.start(t0); o.stop(t0 + 0.18);
    });
  }
}

export { PROC };
