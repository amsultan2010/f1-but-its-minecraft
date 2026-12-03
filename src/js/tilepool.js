// Background terrain builders: worker pool that owns deterministic world generators
// and returns finished tile geometry as transferable typed arrays.
export class TilePool {
  static recommendedWorkers() {
    const hw = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) ? navigator.hardwareConcurrency : 4;
    return Math.max(2, Math.min(8, hw));
  }
  constructor(url, n) {
    this.ok = false; this.workers = []; this.gen = 0; this.world = null; this.jobs = new Map();
    this.opts = {};
    // Keep per-worker queue shallow (4) so urgent nearby/forward tiles jump ahead of far-horizon tiles
    this.maxInflightPerWorker = 4;
    const rec = TilePool.recommendedWorkers();
    const count = n ? Math.min(8, Math.max(n, rec)) : rec;
    try {
      for (let i = 0; i < count; i++) {
        const w = new Worker(url);
        w.busy = 0;
        w.onmessage = (e) => this._msg(w, e.data);
        w.onerror = () => this._fail();
        this.workers.push(w);
      }
      this.ok = this.workers.length > 0;
    } catch { this._fail(); }
  }
  _fail() {
    if (!this.ok && !this.workers.length) return;
    this.ok = false;
    for (const w of this.workers) try { w.terminate(); } catch { /* ignore */ }
    this.workers = [];
    if (this.world) { this.world.inflight.clear(); }
  }
  // a new world (biome) replaces the generator in every worker
  init(world, biome, track, A, opts = {}) {
    if (!this.ok) return;
    this.gen++; this.world = world;
    this.opts = { ...this.opts, ...opts };
    this.jobs.clear();
    for (const w of this.workers) { w.busy = 0; w.postMessage({ type: 'init', gen: this.gen, biome, track, A, opts: this.opts }); }
  }
  // update quality/detail options across all workers without recreating the world
  setOptions(opts = {}) {
    this.opts = { ...this.opts, ...opts };
    if (!this.ok) return;
    for (const w of this.workers) w.postMessage({ type: 'opts', gen: this.gen, opts: this.opts });
  }
  setQuality(level) {
    this.setOptions(typeof level === 'string' ? { quality: level } : level);
  }
  request(world, key, ox, oz, S) {
    if (!this.ok || world !== this.world) return false;
    let best = null;
    const lim = this.maxInflightPerWorker;
    for (const w of this.workers) if (w.busy < lim && (!best || w.busy < best.busy)) best = w;
    if (!best) return false;
    best.busy++;
    best.postMessage({ type: 'job', gen: this.gen, key, ox, oz, S });
    return true;
  }
  get idle() { return this.workers.every((w) => w.busy === 0); }
  get busyCount() { let s = 0; for (const w of this.workers) s += w.busy; return s; }
  _msg(w, m) {
    if (m.type === 'error') { this._fail(); return; }
    if (m.type !== 'tile') return;
    w.busy = Math.max(0, w.busy - 1);
    if (m.gen !== this.gen || !this.world) return;
    this.world.receive(m.key, m.ox, m.oz, m.S, m.parts);
  }
}
