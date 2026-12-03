// Worker entry: builds terrain tiles off the main thread and returns zero-copy typed arrays.
import { World } from './world.js';

let world = null, gen = 0;
const transferList = [];

function applyOpts(w, opts) {
  if (!w || !opts) return;
  if (typeof w.setQuality === 'function') {
    if (opts.quality) w.setQuality(opts.quality);
    if (opts.floraDensity != null || opts.aoStrength != null || opts.structMaxS != null || opts.voxTreeMaxS != null) {
      w.setQuality(opts);
    }
  } else if (opts.voxTreeMaxS != null) {
    w.voxTreeMaxS = opts.voxTreeMaxS;
  }
}

self.onmessage = (e) => {
  const m = e.data;
  try {
    if (m.type === 'init') {
      gen = m.gen;
      if (world && typeof world.dispose === 'function') world.dispose();
      world = new World(m.biome, m.track, m.A, {});
      applyOpts(world, m.opts);
      return;
    }
    if (m.type === 'opts') {
      if (m.gen === gen && world) applyOpts(world, m.opts);
      return;
    }
    if (m.type === 'job') {
      if (m.gen !== gen || !world) {
        self.postMessage({ type: 'tile', gen: m.gen, key: m.key, ox: m.ox, oz: m.oz, S: m.S, parts: [] });
        return;
      }
      const parts = world.buildTileData(m.ox, m.oz, m.S);
      transferList.length = 0;
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i].a;
        transferList.push(a.p.buffer, a.nm.buffer, a.uv.buffer, a.tl.buffer, a.c.buffer, a.ix.buffer);
      }
      self.postMessage({ type: 'tile', gen, key: m.key, ox: m.ox, oz: m.oz, S: m.S, parts }, transferList);
      transferList.length = 0;
    }
  } catch (err) {
    self.postMessage({ type: 'error', msg: String(err && err.stack || err) });
  }
};
