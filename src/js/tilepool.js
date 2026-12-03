// Background terrain builders: priority-scheduled worker pool that owns deterministic
// world generators and returns finished tile geometry as zero-copy transferable typed arrays.
export class TilePool {
  static recommendedWorkers() {
    const hw = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) ? navigator.hardwareConcurrency : 4;
    return Math.max(2, Math.min(4, hw > 2 ? hw - 1 : hw));
  }
  constructor(url, n) {
    this.ok = false; this.workers = []; this.gen = 0; this.world = null;
    this.opts = {};
    // Keep per-worker inflight shallow (2 = 1 running + 1 pipelined) so workers never choke
    // on stale low-priority jobs while urgent high-speed forward tiles stay in the main-thread priority queue.
    this.maxInflightPerWorker = 2;
    this._pending = [];        // sorted ascending by prio: { key, ox, oz, S, prio }
    this._pendingKeys = new Set();
    const rec = TilePool.recommendedWorkers();
    const count = n ? Math.max(1, Math.min(4, n)) : rec;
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
    this._pending.length = 0;
    this._pendingKeys.clear();
    if (this.world) { this.world.inflight.clear(); }
  }
  // a new world (biome) replaces the generator in every worker
  init(world, biome, track, A, opts = {}) {
    if (!this.ok) return;
    this.gen++; this.world = world;
    this.opts = { ...this.opts, ...opts };
    this._pending.length = 0;
    this._pendingKeys.clear();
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
  // Replace pending queue with freshly prioritized urgent tiles and immediately saturate idle workers.
  syncQueue(world, todoList) {
    if (!this.ok || world !== this.world) return 0;
    this._pending.length = 0;
    this._pendingKeys.clear();
    const inflight = world.inflight;
    for (let i = 0; i < todoList.length; i++) {
      const entry = todoList[i];
      const key = entry[0], w = entry[1];
      if (inflight.has(key)) continue;
      this._pending.push({ key, ox: w.ox, oz: w.oz, S: w.S, prio: w.dist });
      this._pendingKeys.add(key);
    }
    return this._pump();
  }
  _pump() {
    if (!this.ok || !this.world || !this._pending.length) return 0;
    const lim = this.maxInflightPerWorker;
    const world = this.world, want = world.want, inflight = world.inflight;
    let dispatched = 0;
    let cursor = 0;
    while (cursor < this._pending.length) {
      let best = null;
      for (let i = 0; i < this.workers.length; i++) {
        const w = this.workers[i];
        if (w.busy < lim && (!best || w.busy < best.busy)) best = w;
      }
      if (!best) break;
      const job = this._pending[cursor++];
      this._pendingKeys.delete(job.key);
      if (inflight.has(job.key) || world.tiles.has(job.key) || (want && !want.has(job.key))) continue;
      best.busy++;
      inflight.add(job.key);
      best.postMessage({ type: 'job', gen: this.gen, key: job.key, ox: job.ox, oz: job.oz, S: job.S });
      dispatched++;
    }
    if (cursor > 0) this._pending.splice(0, cursor);
    return dispatched;
  }
  request(world, key, ox, oz, S) {
    if (!this.ok || world !== this.world) return false;
    let best = null;
    const lim = this.maxInflightPerWorker;
    for (let i = 0; i < this.workers.length; i++) {
      const w = this.workers[i];
      if (w.busy < lim && (!best || w.busy < best.busy)) best = w;
    }
    if (!best) return false;
    best.busy++;
    best.postMessage({ type: 'job', gen: this.gen, key, ox, oz, S });
    return true;
  }
  get idle() { return this._pending.length === 0 && this.workers.every((w) => w.busy === 0); }
  get busyCount() { let s = 0; for (let i = 0; i < this.workers.length; i++) s += this.workers[i].busy; return s; }
  _msg(w, m) {
    if (m.type === 'error') { this._fail(); return; }
    if (m.type !== 'tile') return;
    w.busy = Math.max(0, w.busy - 1);
    if (m.gen !== this.gen || !this.world) return;
    this.world.receive(m.key, m.ox, m.oz, m.S, m.parts);
    // Immediately feed the freed worker with the next highest-priority tile without waiting for rAF!
    if (this._pending.length) this._pump();
  }
}
