// Real team car models, used exactly as supplied (their own liveries and materials).
// Models are pre-processed (procmodel.mjs): car space (+Z forward, y up, ground at 0,
// origin mid-wheelbase), a 'body' node and four 'wheel_XX' nodes that hold only the parts
// that really rotate, each centred on its axle.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// Exported for backwards-compatibility with callers that write carLightU uniforms.
// Car materials use Three.js's real scene DirectionalLight, HemisphereLight, PointLights,
// shadows, and biome fog directly so the car sits naturally inside every biome's lighting.
export const carLightU = {
  uCarSun: { value: new THREE.Color(1, 1, 1) },
  uCarSky: { value: new THREE.Color(0.5, 0.5, 0.5) },
  uCarGround: { value: new THREE.Color(0.15, 0.15, 0.15) },
};

// Shared binary GLB loader & cache so switching cars or spawning AI never re-fetches or re-parses
const gltfLoader = new GLTFLoader();
gltfLoader.setMeshoptDecoder(MeshoptDecoder);
let meshoptReady = null;
const gltfCache = new Map();
const inflight = new Map();
const cachedGLTFs = new WeakSet();

function normalizeModelUrl(url) {
  return url.endsWith('.glb.txt') ? url.slice(0, -4) : url;
}

function scheduleIdle(fn, timeout = 300) {
  if (typeof requestIdleCallback === 'function') {
    const id = requestIdleCallback(() => fn(), { timeout });
    return () => cancelIdleCallback(id);
  }
  const id = setTimeout(fn, 16);
  return () => clearTimeout(id);
}

function fetchModelBuffer(key, priority) {
  if (priority) {
    try {
      return fetch(key, { priority });
    } catch {
      // Fallback for runtimes without fetch priority option
    }
  }
  return fetch(key);
}

export function isCarCached(url) {
  return gltfCache.has(normalizeModelUrl(url));
}

export async function loadCarGLTF(url, opts = {}) {
  const key = normalizeModelUrl(url);
  if (gltfCache.has(key)) return gltfCache.get(key);
  if (inflight.has(key)) return inflight.get(key);

  const p = (async () => {
    if (!meshoptReady) {
      meshoptReady = Promise.resolve(MeshoptDecoder.ready).catch(() => {});
    }
    await meshoptReady;
    const res = await fetchModelBuffer(key, opts.priority);
    if (!res.ok) throw new Error(`model ${key} ${res.status}`);
    const buf = await res.arrayBuffer();
    const gltf = await new Promise((resolve, reject) => gltfLoader.parse(buf, '', resolve, reject));
    cachedGLTFs.add(gltf);
    gltfCache.set(key, gltf);
    return gltf;
  })();

  inflight.set(key, p);
  try {
    return await p;
  } finally {
    inflight.delete(key);
  }
}

export async function loadCar(url) {
  return buildCar(await loadCarGLTF(url));
}

export function preloadCar(url) {
  return prefetchCar(url);
}

export function prefetchCar(url, { priority = 'low' } = {}) {
  const key = normalizeModelUrl(url);
  if (gltfCache.has(key)) return Promise.resolve(gltfCache.get(key));
  if (inflight.has(key)) return inflight.get(key);
  return new Promise((resolve) => {
    scheduleIdle(() => {
      loadCarGLTF(key, { priority }).then(resolve, () => resolve(null));
    });
  });
}

export function prefetchCars(urls, { staggerMs = 140, concurrency = 2, priority = 'low' } = {}) {
  const queue = [];
  const seen = new Set();
  for (const u of urls || []) {
    const key = normalizeModelUrl(u);
    if (seen.has(key) || gltfCache.has(key) || inflight.has(key)) continue;
    seen.add(key);
    queue.push(key);
  }
  let cancelled = false;
  let active = 0;
  let idx = 0;
  const timers = new Set();

  const done = new Promise((resolve) => {
    if (queue.length === 0) { resolve(); return; }
    const pump = () => {
      if (cancelled || (idx >= queue.length && active === 0)) {
        resolve();
        return;
      }
      while (!cancelled && active < concurrency && idx < queue.length) {
        const key = queue[idx++];
        if (gltfCache.has(key) || inflight.has(key)) continue;
        active++;
        const cancelIdle = scheduleIdle(() => {
          timers.delete(cancelIdle);
          if (cancelled) { active--; pump(); return; }
          loadCarGLTF(key, { priority })
            .catch(() => {})
            .finally(() => {
              active--;
              if (cancelled) { pump(); return; }
              const tid = setTimeout(() => { timers.delete(clearT); pump(); }, staggerMs);
              const clearT = () => clearTimeout(tid);
              timers.add(clearT);
            });
        });
        timers.add(cancelIdle);
      }
      if (idx >= queue.length && active === 0) resolve();
    };
    pump();
  });

  return {
    done,
    cancel() {
      cancelled = true;
      for (const fn of timers) fn();
      timers.clear();
    },
  };
}

function disposeSceneResources(root) {
  const mats = new Set();
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry?.dispose?.();
    const list = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of list) if (m) mats.add(m);
  });
  for (const m of mats) {
    for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'clearcoatNormalMap']) {
      m[k]?.dispose?.();
    }
    m.dispose();
  }
}

export function clearCarCache(url) {
  if (url) {
    const key = normalizeModelUrl(url);
    const gltf = gltfCache.get(key);
    if (gltf) {
      disposeSceneResources(gltf.scene);
      gltfCache.delete(key);
    }
    return;
  }
  for (const gltf of gltfCache.values()) disposeSceneResources(gltf.scene);
  gltfCache.clear();
}

let sharedShadowTex = null;
let sharedShadowGeo = null;
let sharedRimBlurTex = null;
let sharedBrakeTex = null;
let sharedGlowTex = null;
let sharedRainLightGeo = null;
let sharedGlowPlaneGeo = null;

function getShadowTexture() {
  if (sharedShadowTex) return sharedShadowTex;
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 64, 4, 32, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 128);
  sharedShadowTex = new THREE.CanvasTexture(c);
  return sharedShadowTex;
}

function getRimBlurTexture() {
  if (sharedRimBlurTex) return sharedRimBlurTex;
  const sz = 256, half = sz / 2;
  const c = document.createElement('canvas'); c.width = sz; c.height = sz;
  const g = c.getContext('2d');
  g.clearRect(0, 0, sz, sz);

  // Concentric metallic rim sheen
  const ring = g.createRadialGradient(half, half, half * 0.16, half, half, half * 0.96);
  ring.addColorStop(0.0, 'rgba(255,255,255,0.0)');
  ring.addColorStop(0.24, 'rgba(180,195,215,0.18)');
  ring.addColorStop(0.58, 'rgba(225,235,250,0.36)');
  ring.addColorStop(0.76, 'rgba(255,255,255,0.55)');
  ring.addColorStop(0.84, 'rgba(210,220,235,0.22)');
  ring.addColorStop(0.95, 'rgba(180,190,205,0.08)');
  ring.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  g.fillStyle = ring;
  g.beginPath();
  g.arc(half, half, half, 0, Math.PI * 2);
  g.fill();

  // Radial brushed spoke motion streaks
  g.save();
  g.translate(half, half);
  const streaks = 24;
  for (let i = 0; i < streaks; i++) {
    const a = (i / streaks) * Math.PI * 2;
    const alpha = (i % 2 === 0 ? 0.24 : 0.11);
    g.rotate((Math.PI * 2) / streaks);
    const lg = g.createLinearGradient(half * 0.2, 0, half * 0.88, 0);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.4, `rgba(235,242,255,${alpha})`);
    lg.addColorStop(0.82, `rgba(255,255,255,${alpha * 1.1})`);
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(half * 0.2, -2);
    g.lineTo(half * 0.88, -6);
    g.lineTo(half * 0.88, 6);
    g.lineTo(half * 0.2, 2);
    g.closePath();
    g.fill();
    void a;
  }
  g.restore();

  sharedRimBlurTex = new THREE.CanvasTexture(c);
  sharedRimBlurTex.colorSpace = THREE.SRGBColorSpace;
  return sharedRimBlurTex;
}

function getBrakeGlowTexture() {
  if (sharedBrakeTex) return sharedBrakeTex;
  const sz = 128, half = sz / 2;
  const c = document.createElement('canvas'); c.width = sz; c.height = sz;
  const g = c.getContext('2d');
  g.clearRect(0, 0, sz, sz);

  // Hot carbon-carbon rotor track: brightest on outer swept ring, darker inner bell
  const rg = g.createRadialGradient(half, half, half * 0.34, half, half, half * 0.98);
  rg.addColorStop(0.0, 'rgba(80,10,0,0)');
  rg.addColorStop(0.32, 'rgba(180,30,0,0.25)');
  rg.addColorStop(0.55, 'rgba(255,95,12,0.92)');
  rg.addColorStop(0.78, 'rgba(255,195,70,1.0)');
  rg.addColorStop(0.92, 'rgba(255,70,8,0.85)');
  rg.addColorStop(1.0, 'rgba(180,15,0,0)');
  g.fillStyle = rg;
  g.beginPath();
  g.arc(half, half, half, 0, Math.PI * 2);
  g.fill();

  // Subtle radial cooling-vane modulation
  g.save();
  g.translate(half, half);
  g.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 32; i++) {
    g.rotate((Math.PI * 2) / 32);
    g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,1)' : 'rgba(215,195,185,1)';
    g.fillRect(half * 0.38, -2, half * 0.56, 4);
  }
  g.restore();

  sharedBrakeTex = new THREE.CanvasTexture(c);
  sharedBrakeTex.colorSpace = THREE.SRGBColorSpace;
  return sharedBrakeTex;
}

function getSoftGlowTexture() {
  if (sharedGlowTex) return sharedGlowTex;
  const sz = 64, half = sz / 2;
  const c = document.createElement('canvas'); c.width = sz; c.height = sz;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(half, half, 2, half, half, half);
  rg.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  rg.addColorStop(0.28, 'rgba(255,255,255,0.65)');
  rg.addColorStop(0.65, 'rgba(255,255,255,0.18)');
  rg.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, sz, sz);
  sharedGlowTex = new THREE.CanvasTexture(c);
  sharedGlowTex.colorSpace = THREE.SRGBColorSpace;
  return sharedGlowTex;
}

const RE_TYRE = /tread|sidewall|tyre|tire|rubber/i;
const RE_METAL = /chrome|metal|rim|hub|disc|brake|alloy|exhaust|susp/i;
const RE_CARBON = /carbon|carbfbd|floor|diffuser|plank/i;
const RE_GLASS = /glass|visor|windscreen|mirror/i;
const RE_PAINT = /paint|body|wing|chassis|livery|nose|sidepod|halo|helmet/i;
const RE_DISPLAY = /lcd|rev|screen|dash|display|led/i;

function polishMaterial(mat, isWheel) {
  if (mat.userData._carPrepped) return;
  mat.userData._carPrepped = true;

  const name = mat.name || '';
  // Participate fully in world fog, tone mapping, and scene lighting
  mat.fog = true;
  mat.toneMapped = true;
  if (mat.transparent) mat.depthWrite = false;
  // alpha-tested decal sheets sit on top of the paint: nudge them forward in depth
  if (mat.alphaTest > 0) {
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = -1;
    mat.polygonOffsetUnits = -1;
  }
  for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'clearcoatNormalMap']) {
    if (mat[k]) mat[k].anisotropy = 16;
  }

  // Clear any baked self-illumination on body/wings/tyres so shadows & dark biomes truly darken the car
  if (mat.emissive) {
    if (RE_DISPLAY.test(name)) {
      mat.emissiveIntensity = Math.min(mat.emissiveIntensity ?? 1, 0.7);
    } else {
      mat.emissive.setRGB(0, 0, 0);
      mat.emissiveIntensity = 0;
    }
  }

  let baseEnv = 0.6;
  const hasRoughMap = !!mat.roughnessMap;

  if (RE_GLASS.test(name) || mat.transparent) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.min(mat.roughness, 0.16);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = Math.min(Math.max(mat.clearcoat || 0, 0.45), 0.65);
      mat.clearcoatRoughness = Math.min(mat.clearcoatRoughness ?? 0.14, 0.12);
    }
    baseEnv = 0.85;
  } else if (RE_TYRE.test(name)) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.max(mat.roughness, 0.82);
    if (mat.metalness !== undefined) mat.metalness = Math.min(mat.metalness, 0.04);
    if (mat.isMeshPhysicalMaterial) mat.clearcoat = 0;
    baseEnv = 0.25;
  } else if (RE_METAL.test(name)) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.min(Math.max(mat.roughness, 0.26), 0.42);
    if (mat.metalness !== undefined) mat.metalness = Math.min(Math.max(mat.metalness, 0.55), 0.88);
    baseEnv = 0.78;
  } else if (RE_CARBON.test(name)) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.min(Math.max(mat.roughness, 0.45), 0.68);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = Math.min(mat.clearcoat || 0.15, 0.2);
      mat.clearcoatRoughness = Math.max(mat.clearcoatRoughness ?? 0.35, 0.32);
    }
    baseEnv = 0.45;
  } else if (!isWheel && (RE_PAINT.test(name) || mat.alphaTest === 0)) {
    // Realistic F1 automotive PBR with restrained clearcoat so dark biomes & shadows stay grounded
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.min(Math.max(mat.roughness, 0.32), 0.52);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = Math.min(Math.max(mat.clearcoat || 0, 0.32), 0.45);
      mat.clearcoatRoughness = Math.min(Math.max(mat.clearcoatRoughness ?? 0.18, 0.14), 0.24);
    }
    baseEnv = 0.65;
  } else if (isWheel) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.max(mat.roughness, 0.6);
    baseEnv = 0.4;
  }

  mat.userData._baseEnv = baseEnv;
  mat.envMapIntensity = baseEnv;
  studioLit(mat);
}

export function buildCar(gltf) {
  const isShared = cachedGLTFs.has(gltf);
  const root = new THREE.Group();
  const chassis = new THREE.Group(); root.add(chassis);
  const body = new THREE.Group(); chassis.add(body);
  const mats = new Set();

  const prep = (o, isWheel) => {
    o.traverse((m) => {
      if (!m.isMesh) return;
      m.castShadow = true;
      m.receiveShadow = true;
      const list = Array.isArray(m.material) ? m.material : [m.material];
      for (const mat of list) {
        if (!mat || mats.has(mat)) continue;
        mats.add(mat);
        polishMaterial(mat, isWheel);
      }
    });
  };

  // Clone node hierarchy so cached gltf.scene stays immutable and reusable across switches/AI
  const scene = gltf.scene.clone(true);
  scene.updateMatrixWorld(true);
  const wheels = [];
  const box = new THREE.Box3();
  for (const n of [...scene.children]) {
    if (/^wheel_/.test(n.name)) {
      const tag = n.name.slice(6); // FL FR RL RR
      // wheel geometry is in car space; pivot it about its axle centre (node extras)
      const ax = n.userData?.axle ? new THREE.Vector3().fromArray(n.userData.axle) : n.position.clone();
      const steer = new THREE.Group(); steer.position.copy(ax);
      const spin = new THREE.Group(); steer.add(spin);
      // keep the node's own transform (mesh quantization); offset it so the axle is the pivot
      const off = new THREE.Group(); off.position.copy(ax).negate(); off.add(n); spin.add(off);
      chassis.add(steer); prep(n, true);
      const r = n.userData?.radius || 0.33;
      wheels.push({ steer, spin, front: tag[0] === 'F', side: tag[1] === 'L' ? -1 : 1, r, base: steer.position.clone() });
    } else {
      body.add(n); prep(n, false);
      box.expandByObject(n);
    }
  }
  const front = wheels.filter((w) => w.front), rear = wheels.filter((w) => !w.front);
  const halfWB = (front[0].base.z - rear[0].base.z) / 2;
  const halfW = Math.max(...wheels.map((w) => Math.abs(w.base.x))) + 0.18;

  if (!sharedShadowGeo) sharedShadowGeo = new THREE.PlaneGeometry(1, 1);
  const shMat = new THREE.MeshBasicMaterial({
    map: getShadowTexture(), transparent: true, depthWrite: false, opacity: 0.75, color: 0x000000,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
  });
  const shMesh = new THREE.Mesh(sharedShadowGeo, shMat);
  shMesh.rotation.x = -Math.PI / 2;
  shMesh.scale.set(halfW * 2 + 0.5, box.max.z - box.min.z + 0.7, 1);
  shMesh.position.set(0, 0.015, (box.max.z + box.min.z) / 2);
  shMesh.renderOrder = 1;
  root.add(shMesh);

  const car = {
    root, chassis, body, wheels, shadow: shMesh, team: null,
    halfWB, halfW, height: box.max.y, length: box.max.z - box.min.z,
    nose: box.max.z, tail: box.min.z,
    frontAxleZ: front[0].base.z, rearAxleZ: rear[0].base.z,
    trackF: Math.abs(front[0].base.x) * 2, trackR: Math.abs(rear[0].base.x) * 2,
    rFront: front[0].r, rRear: rear[0].r,
    setEnv(tex) { for (const m of mats) { m.envMap = tex; m.needsUpdate = true; } },
    setEnvIntensity(v) { for (const m of mats) m.envMapIntensity = v * (m.userData._baseEnv ?? 1); },
    setLivery(team) { car.team = team; },
    dispose() {
      shMat.dispose();
      if (!isShared) {
        root.traverse((o) => { if (o.isMesh && o !== shMesh) o.geometry.dispose(); });
        for (const m of mats) {
          for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'clearcoatNormalMap']) m[k]?.dispose?.();
          m.dispose();
        }
      }
    },
  };
  return car;
}
