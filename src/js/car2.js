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
let sharedTyreShadowTex = null;
let sharedShadowGeo = null;
let sharedRimBlurTex = null;
let sharedBrakeTex = null;
let sharedGlowTex = null;
let sharedRainLightGeo = null;
let sharedGlowPlaneGeo = null;

function getShadowTexture() {
  if (sharedShadowTex) return sharedShadowTex;
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 512);
  // Sculpted F1 under-chassis ambient occlusion shadow:
  // Canvas top (y=0) -> -Z (rear diffuser/wing); canvas bottom (y=512) -> +Z (nose/front wing).
  // Guaranteed to reach exact alpha 0 well before all 4 quad edges (zero rectangle artifacts).

  // 1. Soft outer ambient penumbra hugging the whole car silhouette
  g.save();
  g.translate(128, 256);
  g.scale(0.42, 0.88);
  const penumbra = g.createRadialGradient(0, -10, 22, 0, -10, 240);
  penumbra.addColorStop(0.0, 'rgba(0,0,0,0.72)');
  penumbra.addColorStop(0.45, 'rgba(0,0,0,0.44)');
  penumbra.addColorStop(0.76, 'rgba(0,0,0,0.14)');
  penumbra.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = penumbra;
  g.beginPath();
  g.arc(0, -10, 240, 0, Math.PI * 2);
  g.fill();
  g.restore();

  // 2. Deep dark under-floor, sidepod & rear diffuser occlusion core (3cm ground-effect clearance!)
  g.save();
  g.translate(128, 224);
  g.scale(0.56, 1.0);
  const floorCore = g.createRadialGradient(0, 0, 14, 0, 0, 148);
  floorCore.addColorStop(0.0, 'rgba(0,0,0,0.94)');
  floorCore.addColorStop(0.48, 'rgba(0,0,0,0.82)');
  floorCore.addColorStop(0.78, 'rgba(0,0,0,0.34)');
  floorCore.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = floorCore;
  g.beginPath();
  g.arc(0, 0, 148, 0, Math.PI * 2);
  g.fill();
  g.restore();

  // 3. Rear diffuser & beam-wing dark anchor pocket
  g.save();
  g.translate(128, 128);
  g.scale(0.84, 0.56);
  const diffuser = g.createRadialGradient(0, 0, 8, 0, 0, 96);
  diffuser.addColorStop(0.0, 'rgba(0,0,0,0.84)');
  diffuser.addColorStop(0.55, 'rgba(0,0,0,0.46)');
  diffuser.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = diffuser;
  g.beginPath();
  g.arc(0, 0, 96, 0, Math.PI * 2);
  g.fill();
  g.restore();

  // 4. Tapered nose cone & front wing shadow footprint (near +Z)
  g.save();
  g.translate(128, 368);
  g.scale(0.30, 0.72);
  const nose = g.createRadialGradient(0, 0, 6, 0, 0, 108);
  nose.addColorStop(0.0, 'rgba(0,0,0,0.74)');
  nose.addColorStop(0.58, 'rgba(0,0,0,0.34)');
  nose.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = nose;
  g.beginPath();
  g.arc(0, 0, 108, 0, Math.PI * 2);
  g.fill();
  g.restore();

  g.save();
  g.translate(128, 412);
  g.scale(1.18, 0.34);
  const frontWing = g.createRadialGradient(0, 0, 8, 0, 0, 82);
  frontWing.addColorStop(0.0, 'rgba(0,0,0,0.68)');
  frontWing.addColorStop(0.56, 'rgba(0,0,0,0.32)');
  frontWing.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = frontWing;
  g.beginPath();
  g.arc(0, 0, 82, 0, Math.PI * 2);
  g.fill();
  g.restore();

  sharedShadowTex = new THREE.CanvasTexture(c);
  sharedShadowTex.wrapS = THREE.ClampToEdgeWrapping;
  sharedShadowTex.wrapT = THREE.ClampToEdgeWrapping;
  return sharedShadowTex;
}

function getTyreShadowTexture() {
  if (sharedTyreShadowTex) return sharedTyreShadowTex;
  const sz = 128, half = sz / 2;
  const c = document.createElement('canvas'); c.width = sz; c.height = sz;
  const g = c.getContext('2d');
  g.clearRect(0, 0, sz, sz);
  // Crisp elliptical tyre-to-asphalt contact patch: pitch-dark loaded rubber footprint + tight sidewall AO
  g.save();
  g.translate(half, half);
  g.scale(0.86, 0.96);
  const outer = g.createRadialGradient(0, 0, 10, 0, 0, 56);
  outer.addColorStop(0.0, 'rgba(0,0,0,0.96)');
  outer.addColorStop(0.38, 'rgba(0,0,0,0.86)');
  outer.addColorStop(0.68, 'rgba(0,0,0,0.36)');
  outer.addColorStop(0.88, 'rgba(0,0,0,0.08)');
  outer.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = outer;
  g.beginPath();
  g.arc(0, 0, 56, 0, Math.PI * 2);
  g.fill();
  // Dense inner rubber contact patch core
  g.scale(0.76, 0.78);
  const core = g.createRadialGradient(0, 0, 4, 0, 0, 44);
  core.addColorStop(0.0, 'rgba(0,0,0,0.98)');
  core.addColorStop(0.58, 'rgba(0,0,0,0.72)');
  core.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = core;
  g.beginPath();
  g.arc(0, 0, 44, 0, Math.PI * 2);
  g.fill();
  g.restore();

  sharedTyreShadowTex = new THREE.CanvasTexture(c);
  sharedTyreShadowTex.wrapS = THREE.ClampToEdgeWrapping;
  sharedTyreShadowTex.wrapT = THREE.ClampToEdgeWrapping;
  return sharedTyreShadowTex;
}

function getRimBlurTexture() {
  if (sharedRimBlurTex) return sharedRimBlurTex;
  const sz = 256, half = sz / 2;
  const c = document.createElement('canvas'); c.width = sz; c.height = sz;
  const g = c.getContext('2d');
  g.clearRect(0, 0, sz, sz);

  // Concentric metallic rim sheen (reaches exact 0 before half * 0.90)
  const ring = g.createRadialGradient(half, half, half * 0.16, half, half, half * 0.88);
  ring.addColorStop(0.0, 'rgba(255,255,255,0.0)');
  ring.addColorStop(0.24, 'rgba(180,195,215,0.16)');
  ring.addColorStop(0.58, 'rgba(225,235,250,0.34)');
  ring.addColorStop(0.76, 'rgba(255,255,255,0.48)');
  ring.addColorStop(0.86, 'rgba(210,220,235,0.16)');
  ring.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  g.fillStyle = ring;
  g.beginPath();
  g.arc(half, half, half * 0.88, 0, Math.PI * 2);
  g.fill();

  // Radial brushed spoke motion streaks
  g.save();
  g.translate(half, half);
  const streaks = 24;
  for (let i = 0; i < streaks; i++) {
    const alpha = (i % 2 === 0 ? 0.22 : 0.10);
    g.rotate((Math.PI * 2) / streaks);
    const lg = g.createLinearGradient(half * 0.2, 0, half * 0.84, 0);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.4, `rgba(235,242,255,${alpha})`);
    lg.addColorStop(0.82, `rgba(255,255,255,${alpha * 1.05})`);
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(half * 0.2, -2);
    g.lineTo(half * 0.84, -5);
    g.lineTo(half * 0.84, 5);
    g.lineTo(half * 0.2, 2);
    g.closePath();
    g.fill();
  }
  g.restore();

  sharedRimBlurTex = new THREE.CanvasTexture(c);
  sharedRimBlurTex.colorSpace = THREE.SRGBColorSpace;
  sharedRimBlurTex.wrapS = THREE.ClampToEdgeWrapping;
  sharedRimBlurTex.wrapT = THREE.ClampToEdgeWrapping;
  return sharedRimBlurTex;
}

function getBrakeGlowTexture() {
  if (sharedBrakeTex) return sharedBrakeTex;
  const sz = 128, half = sz / 2;
  const c = document.createElement('canvas'); c.width = sz; c.height = sz;
  const g = c.getContext('2d');
  g.clearRect(0, 0, sz, sz);

  // Hot carbon-ceramic rotor track: sharp inner hat cutout, molten outer swept ring, zero edge bleed
  const rg = g.createRadialGradient(half, half, half * 0.34, half, half, half * 0.90);
  rg.addColorStop(0.0, 'rgba(60,6,0,0)');
  rg.addColorStop(0.28, 'rgba(195,28,0,0.30)');
  rg.addColorStop(0.50, 'rgba(255,105,12,0.94)');
  rg.addColorStop(0.74, 'rgba(255,215,92,1.0)');
  rg.addColorStop(0.89, 'rgba(255,78,8,0.72)');
  rg.addColorStop(1.0, 'rgba(180,15,0,0)');
  g.fillStyle = rg;
  g.beginPath();
  g.arc(half, half, half * 0.90, 0, Math.PI * 2);
  g.fill();

  // Crisp radial cooling-vane modulation + inner caliper shadow bite
  g.save();
  g.translate(half, half);
  g.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 36; i++) {
    g.rotate((Math.PI * 2) / 36);
    g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,1)' : 'rgba(205,180,168,1)';
    g.fillRect(half * 0.35, -1.6, half * 0.54, 3.2);
  }
  g.restore();

  sharedBrakeTex = new THREE.CanvasTexture(c);
  sharedBrakeTex.colorSpace = THREE.SRGBColorSpace;
  sharedBrakeTex.wrapS = THREE.ClampToEdgeWrapping;
  sharedBrakeTex.wrapT = THREE.ClampToEdgeWrapping;
  return sharedBrakeTex;
}

function getSoftGlowTexture() {
  if (sharedGlowTex) return sharedGlowTex;
  const sz = 64, half = sz / 2;
  const c = document.createElement('canvas'); c.width = sz; c.height = sz;
  const g = c.getContext('2d');
  g.clearRect(0, 0, sz, sz);
  const rg = g.createRadialGradient(half, half, 1, half, half, half * 0.86);
  rg.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  rg.addColorStop(0.28, 'rgba(255,255,255,0.58)');
  rg.addColorStop(0.62, 'rgba(255,255,255,0.14)');
  rg.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  g.fillStyle = rg;
  g.beginPath();
  g.arc(half, half, half * 0.86, 0, Math.PI * 2);
  g.fill();
  sharedGlowTex = new THREE.CanvasTexture(c);
  sharedGlowTex.colorSpace = THREE.SRGBColorSpace;
  sharedGlowTex.wrapS = THREE.ClampToEdgeWrapping;
  sharedGlowTex.wrapT = THREE.ClampToEdgeWrapping;
  return sharedGlowTex;
}

const RE_TYRE = /tread|thread|sidewall|tyre|tire|rubber|^side(?:\.\d+)?$/i;
const RE_METAL = /chrome|metal|rim|hub|disc|disk|brake|calliper|alloy|exhaust|susp|spoke|argent|silver/i;
const RE_CARBON = /carbon|carbfbd|floor|diffuser|plank/i;
const RE_GLASS = /glass|wglass|window|visor|windscreen|mirror|lens/i;
const RE_PAINT = /paint|body|wccarbody|wing|wcwing|wcextra|chassis|livery|nose|sidepod|halo|helmet/i;
const RE_DISPLAY = /lcd|rev|screen|dash|display|rpmbar|speedbk|gearsbk|digi|indicator|clearled/i;

function polishMaterial(mat, isWheel) {
  const name = mat.name || '';
  // Participate fully in world fog, tone mapping, and real scene directional/shadow lighting
  mat.fog = true;
  mat.toneMapped = true;
  if (mat.transparent) mat.depthWrite = false;
  // Alpha-tested decal sheets sit on top of the paint: nudge them forward in depth
  if (mat.alphaTest > 0) {
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = -1;
    mat.polygonOffsetUnits = -1;
  }
  for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'clearcoatNormalMap']) {
    if (mat[k]) mat[k].anisotropy = 8;
  }

  // Strip ALL baked self-illumination on exterior body/wing/halo/tyre/carbon/metal parts
  // so shadows and dark biomes genuinely darken the car just like adjacent voxel blocks.
  if (mat.emissive) {
    if (RE_DISPLAY.test(name)) {
      mat.emissiveIntensity = Math.min(mat.emissiveIntensity ?? 0.3, 0.32);
    } else {
      mat.emissive.setRGB(0, 0, 0);
      mat.emissiveIntensity = 0;
      if (mat.emissiveMap) mat.emissiveMap = null;
    }
  }
  if (mat.aoMap) {
    mat.aoMapIntensity = Math.max(mat.aoMapIntensity ?? 1.0, 1.0);
  }

  // Clamp over-bright KHR_materials_specular factors (some GLBs export specularColor up to [5,5,5]!)
  // and remove grazing sheen so shadowed sides never glow like neon chrome.
  const isGlass = RE_GLASS.test(name) || mat.transparent;
  const isTyre = !isGlass && RE_TYRE.test(name);
  const isMetal = !isGlass && !isTyre && RE_METAL.test(name);
  const isCarbon = !isGlass && !isTyre && !isMetal && RE_CARBON.test(name);
  const isPaint = !isGlass && !isTyre && !isMetal && !isCarbon && !isWheel && (RE_PAINT.test(name) || mat.alphaTest === 0);

  if (mat.isMeshPhysicalMaterial) {
    mat.sheen = 0;
    if (mat.specularColor) {
      const spCap = isGlass || isMetal ? 0.68 : 0.48;
      mat.specularColor.setRGB(
        Math.min(mat.specularColor.r, spCap),
        Math.min(mat.specularColor.g, spCap),
        Math.min(mat.specularColor.b, spCap)
      );
    }
  }

  let baseEnv = 0.16;
  const curRough = mat.roughness !== undefined ? mat.roughness : 0.56;
  const curMetal = mat.metalness !== undefined ? mat.metalness : 0;

  if (isGlass) {
    if (mat.roughness !== undefined) mat.roughness = THREE.MathUtils.clamp(curRough, 0.14, 0.26);
    if (mat.metalness !== undefined) mat.metalness = Math.min(curMetal, 0.12);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = 0.42;
      mat.clearcoatRoughness = 0.16;
      mat.specularIntensity = Math.min(mat.specularIntensity ?? 0.56, 0.56);
    }
    baseEnv = 0.34;
  } else if (isTyre) {
    // Crisp realistic motorsport rubber: deep matte tread & sidewall without shiny plastic sheen
    if (mat.roughness !== undefined) mat.roughness = THREE.MathUtils.clamp(Math.max(curRough, 0.86), 0.86, 0.94);
    if (mat.metalness !== undefined) mat.metalness = 0;
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = 0;
      mat.specularIntensity = Math.min(mat.specularIntensity ?? 0.18, 0.18);
    }
    baseEnv = 0.06;
  } else if (isMetal) {
    // Brushed alloy rims, wheel nuts, titanium suspension & exhaust tips
    if (mat.roughness !== undefined) mat.roughness = THREE.MathUtils.clamp(curRough, 0.22, 0.38);
    if (mat.metalness !== undefined) mat.metalness = THREE.MathUtils.clamp(curMetal, 0.62, 0.82);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = 0.12;
      mat.clearcoatRoughness = 0.24;
      mat.specularIntensity = Math.min(mat.specularIntensity ?? 0.56, 0.56);
    }
    baseEnv = 0.34;
  } else if (isCarbon) {
    // Woven satin-matte motorsport carbon floor, diffuser, and wing endplates
    if (mat.roughness !== undefined) mat.roughness = THREE.MathUtils.clamp(curRough, 0.50, 0.66);
    if (mat.metalness !== undefined) mat.metalness = Math.min(curMetal, 0.10);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = 0.10;
      mat.clearcoatRoughness = 0.36;
      mat.specularIntensity = Math.min(mat.specularIntensity ?? 0.32, 0.32);
    }
    baseEnv = 0.14;
  } else if (isPaint) {
    // Grounded RTX motorsport satin-clearcoat: mirrors biome sky & sun cleanly with zero plastic glow
    const explicitPaint = RE_PAINT.test(name);
    if (mat.roughness !== undefined) {
      mat.roughness = explicitPaint
        ? THREE.MathUtils.clamp(curRough, 0.32, 0.44)
        : THREE.MathUtils.clamp(curRough, 0.38, 0.58);
    }
    if (mat.metalness !== undefined) mat.metalness = Math.min(curMetal, 0.18);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = explicitPaint ? 0.44 : 0.26;
      mat.clearcoatRoughness = 0.18;
      mat.specularIntensity = Math.min(mat.specularIntensity ?? 0.44, 0.44);
    }
    baseEnv = 0.24;
  } else if (isWheel) {
    if (mat.roughness !== undefined) mat.roughness = THREE.MathUtils.clamp(Math.max(curRough, 0.62), 0.62, 0.84);
    if (mat.metalness !== undefined) mat.metalness = Math.min(curMetal, 0.32);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = 0;
      mat.specularIntensity = Math.min(mat.specularIntensity ?? 0.26, 0.26);
    }
    baseEnv = 0.12;
  } else {
    // Decals & interior trims
    if (mat.roughness !== undefined) mat.roughness = Math.max(curRough, 0.48);
    if (mat.metalness !== undefined) mat.metalness = Math.min(curMetal, 0.08);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = 0.08;
      mat.clearcoatRoughness = 0.36;
      mat.specularIntensity = Math.min(mat.specularIntensity ?? 0.26, 0.26);
    }
    baseEnv = 0.14;
  }

  mat.userData._carPrepped = true;
  mat.userData._baseEnv = baseEnv;
  mat.userData._envRatio = Math.min(1.65, baseEnv / 0.22);
  mat.userData._baseClearcoat = mat.isMeshPhysicalMaterial ? (mat.clearcoat || 0) : 0;
  mat.userData._baseColor = mat.color ? mat.color.clone() : null;
  mat.envMapIntensity = baseEnv;
  mat.needsUpdate = true;
}

export function buildCar(gltf) {
  const isShared = cachedGLTFs.has(gltf);
  const root = new THREE.Group();
  const chassis = new THREE.Group(); root.add(chassis);
  const body = new THREE.Group(); chassis.add(body);
  const mats = new Set();
  const clonedMatMap = new Map();
  const ownedDisposables = [];
  const fxMeshes = new Set();

  const prep = (o, isWheel) => {
    o.traverse((m) => {
      if (!m.isMesh) return;
      m.castShadow = true;
      m.receiveShadow = true;
      const remap = (orig) => {
        if (!orig) return orig;
        let cloned = clonedMatMap.get(orig);
        if (!cloned) {
          cloned = isShared ? orig.clone() : orig;
          clonedMatMap.set(orig, cloned);
          mats.add(cloned);
          polishMaterial(cloned, isWheel);
        }
        return cloned;
      };
      if (Array.isArray(m.material)) {
        m.material = m.material.map(remap);
      } else if (m.material) {
        m.material = remap(m.material);
      }
    });
  };

  // Shared per-car FX materials (polygonOffset prevents z-fighting; zero allocations in hot loop)
  const rimBlurMat = new THREE.MeshBasicMaterial({
    map: getRimBlurTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: true,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    color: new THREE.Color(0xc8d4e6),
    toneMapped: true,
  });
  const brakeDiscMat = new THREE.MeshBasicMaterial({
    map: getBrakeGlowTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: true,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    color: new THREE.Color(0xff4400),
    toneMapped: false,
  });
  const brakeHaloMat = new THREE.MeshBasicMaterial({
    map: getSoftGlowTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: true,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    color: new THREE.Color(0xff5500),
    toneMapped: false,
  });
  ownedDisposables.push(rimBlurMat, brakeDiscMat, brakeHaloMat);

  if (!sharedGlowPlaneGeo) sharedGlowPlaneGeo = new THREE.PlaneGeometry(1, 1);
  if (!sharedRainLightGeo) sharedRainLightGeo = new THREE.BoxGeometry(0.055, 0.115, 0.026);

  // Clone node hierarchy so cached gltf.scene stays immutable and reusable across switches/AI
  const scene = gltf.scene.clone(true);
  scene.updateMatrixWorld(true);
  const wheels = [];
  const wheelByTag = {};
  const box = new THREE.Box3();
  const wBox = new THREE.Box3();
  const wCenter = new THREE.Vector3();
  const wSize = new THREE.Vector3();

  for (const n of [...scene.children]) {
    if (/^wheel_/.test(n.name)) {
      const tag = n.name.slice(6); // FL FR RL RR
      const side = tag[1] === 'L' ? -1 : 1;
      const isFront = tag[0] === 'F';

      // Compute exact wheel bounding-box center in car local space to eliminate any radial spin wobble
      n.updateMatrixWorld(true);
      wBox.setFromObject(n);
      const validBox = !wBox.isEmpty();
      if (validBox) {
        wBox.getCenter(wCenter);
        wBox.getSize(wSize);
      } else {
        wCenter.copy(n.userData?.axle ? new THREE.Vector3().fromArray(n.userData.axle) : n.position);
        wSize.set(0.34, 0.66, 0.66);
      }

      // Use exact bbox Y/Z for zero radial wobble; keep tyre-center X (from axle extra if present)
      // so inner brake hubs don't shift front steering knuckles inward
      const axX = n.userData?.axle ? n.userData.axle[0] : wCenter.x;
      const ax = new THREE.Vector3(axX, wCenter.y, wCenter.z);

      const steer = new THREE.Group();
      steer.name = `knuckle_${tag}`;
      steer.position.copy(ax);

      const spin = new THREE.Group();
      spin.name = `spin_${tag}`;
      steer.add(spin);

      // Keep the node's own quantized transform; offset so the true radial center is at (0,0,0)
      const off = new THREE.Group();
      off.position.copy(ax).negate();
      off.add(n);
      spin.add(off);

      const r = validBox ? Math.max(wSize.y, wSize.z) * 0.5 : (n.userData?.radius || 0.33);
      const width = n.userData?.width || (validBox ? wSize.x : 0.34);
      const rawMinY = validBox ? wBox.min.y : (ax.y - r);

      // High-speed rim motion-blur ring on outer wheel face (attached to steer so it steers with knuckle)
      const blurRing = new THREE.Mesh(sharedGlowPlaneGeo, rimBlurMat);
      blurRing.scale.set(r * 1.24, r * 1.24, 1);
      blurRing.rotation.y = side * (Math.PI / 2);
      blurRing.position.set(side * (width * 0.43), 0, 0);
      blurRing.renderOrder = 3;
      blurRing.visible = false;
      steer.add(blurRing);
      fxMeshes.add(blurRing);

      // Glowing carbon-carbon brake disc tucked inside rim (steers with front knuckle)
      const brakeDisc = new THREE.Mesh(sharedGlowPlaneGeo, brakeDiscMat);
      brakeDisc.scale.set(r * 1.04, r * 1.04, 1);
      brakeDisc.rotation.y = side * (Math.PI / 2);
      brakeDisc.position.set(side * (width * 0.04), 0, 0);
      brakeDisc.renderOrder = 2;
      brakeDisc.visible = false;
      steer.add(brakeDisc);
      fxMeshes.add(brakeDisc);

      // Subtle fiery bloom halo peeking through the spokes under heavy braking
      const brakeHalo = new THREE.Mesh(sharedGlowPlaneGeo, brakeHaloMat);
      brakeHalo.scale.set(r * 1.06, r * 1.06, 1);
      brakeHalo.rotation.y = side * (Math.PI / 2);
      brakeHalo.position.set(side * (width * 0.24), 0, 0);
      brakeHalo.renderOrder = 3;
      brakeHalo.visible = false;
      steer.add(brakeHalo);
      fxMeshes.add(brakeHalo);

      // Mount unsprung wheel knuckles directly on root so braking dive / cornering roll
      // on car.chassis NEVER lifts any tyre off the asphalt!
      root.add(steer);
      prep(n, true);

      const wheelEntry = {
        tag, steer, spin, front: isFront, side, r, width, rawMinY,
        base: steer.position.clone(),
        blurRing, brakeDisc, brakeHalo,
        contactShadow: null,
      };
      wheels.push(wheelEntry);
      wheelByTag[tag] = wheelEntry;
    } else {
      body.add(n); prep(n, false);
      box.expandByObject(n);
    }
  }

  // Seat every single wheel dead-flush at y = -0.008m (8mm realistic loaded rubber contact squish)
  // so ZERO GLB model floats on any axle, and lower sprung body cleanly in sync with >= 1.5cm floor clearance.
  const TARGET_TYRE_MIN_Y = -0.008;
  const lowestWheelY = wheels.length ? Math.min(...wheels.map((w) => w.rawMinY)) : 0;
  if (!box.isEmpty()) {
    const desiredBodyDrop = lowestWheelY - TARGET_TYRE_MIN_Y;
    const maxSafeDrop = Math.max(0, box.min.y - 0.015);
    const bodyDrop = Math.max(-0.02, Math.min(desiredBodyDrop, maxSafeDrop));
    if (Math.abs(bodyDrop) > 1e-4) {
      body.position.y -= bodyDrop;
      box.min.y -= bodyDrop;
      box.max.y -= bodyDrop;
    }
  }
  for (const w of wheels) {
    const shiftY = TARGET_TYRE_MIN_Y - w.rawMinY;
    w.steer.position.y += shiftY;
    w.base.copy(w.steer.position);
  }
  const front = wheels.filter((w) => w.front), rear = wheels.filter((w) => !w.front);
  const halfWB = (front[0].base.z - rear[0].base.z) / 2;
  const halfW = Math.max(...wheels.map((w) => Math.abs(w.base.x))) + 0.18;

  // Rear FIA rain-light (crisp localized emitter; blinks on braking / ERS harvest, steady marker at night)
  const rainMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x3a0505), fog: true, toneMapped: false });
  const rainGlowMat = new THREE.MeshBasicMaterial({
    map: getSoftGlowTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: true,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    color: new THREE.Color(0xff1414),
    toneMapped: false,
  });
  const rainLight = new THREE.Mesh(sharedRainLightGeo, rainMat);
  rainLight.position.set(0, 0.34, box.min.z - 0.012);
  body.add(rainLight);
  fxMeshes.add(rainLight);

  const rainGlow = new THREE.Mesh(sharedGlowPlaneGeo, rainGlowMat);
  rainGlow.scale.set(0.18, 0.22, 1);
  rainGlow.rotation.y = Math.PI;
  rainGlow.position.set(0, 0.34, box.min.z - 0.032);
  rainGlow.renderOrder = 4;
  rainGlow.visible = false;
  body.add(rainGlow);
  fxMeshes.add(rainGlow);

  // Rear central exhaust heat glow (compact localized tailpipe core; scales with throttle & ERS)
  const exhaustCoreMat = new THREE.MeshBasicMaterial({
    map: getSoftGlowTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: true,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    color: new THREE.Color(0xff7a1a),
    toneMapped: false,
  });
  const exhaustGlowMat = new THREE.MeshBasicMaterial({
    map: getSoftGlowTexture(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: true,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    color: new THREE.Color(0xff4400),
    toneMapped: false,
  });
  const exhaustCore = new THREE.Mesh(sharedGlowPlaneGeo, exhaustCoreMat);
  exhaustCore.scale.set(0.085, 0.085, 1);
  exhaustCore.rotation.y = Math.PI;
  exhaustCore.position.set(0, 0.50, box.min.z + 0.34);
  exhaustCore.renderOrder = 4;
  exhaustCore.visible = false;
  body.add(exhaustCore);
  fxMeshes.add(exhaustCore);

  const exhaustGlow = new THREE.Mesh(sharedGlowPlaneGeo, exhaustGlowMat);
  exhaustGlow.scale.set(0.17, 0.17, 1);
  exhaustGlow.rotation.y = Math.PI;
  exhaustGlow.position.set(0, 0.50, box.min.z + 0.32);
  exhaustGlow.renderOrder = 4;
  exhaustGlow.visible = false;
  body.add(exhaustGlow);
  fxMeshes.add(exhaustGlow);

  ownedDisposables.push(rainMat, rainGlowMat, exhaustCoreMat, exhaustGlowMat);

  if (!sharedShadowGeo) sharedShadowGeo = new THREE.PlaneGeometry(1, 1);
  // 1. Sculpted under-chassis / diffuser / front-wing ambient occlusion shadow (sits 6mm above roadY,
  // strong polygonOffset -6/-6 prevents z-fighting & keeps grid paint underneath the car shadow)
  const shMat = new THREE.MeshBasicMaterial({
    map: getShadowTexture(), transparent: true, depthWrite: false, depthTest: true, fog: true, opacity: 0.90, color: 0x000000,
    polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6,
  });
  const shMesh = new THREE.Mesh(sharedShadowGeo, shMat);
  shMesh.rotation.x = -Math.PI / 2;
  shMesh.scale.set(halfW * 2 + 0.36, box.max.z - box.min.z + 0.44, 1);
  shMesh.position.set(0, 0.006, (box.max.z + box.min.z) / 2);
  shMesh.renderOrder = 2;
  root.add(shMesh);
  fxMeshes.add(shMesh);
  ownedDisposables.push(shMat);

  // 2. Four crisp elliptical tyre contact-patch shadows anchored directly under FL/FR/RL/RR wheels
  const tyreShMat = new THREE.MeshBasicMaterial({
    map: getTyreShadowTexture(), transparent: true, depthWrite: false, depthTest: true, fog: true, opacity: 0.94, color: 0x000000,
    polygonOffset: true, polygonOffsetFactor: -7, polygonOffsetUnits: -7,
  });
  ownedDisposables.push(tyreShMat);
  const tyreShadows = [];
  for (const w of wheels) {
    const tSh = new THREE.Mesh(sharedShadowGeo, tyreShMat);
    tSh.name = `tyreShadow_${w.tag}`;
    tSh.rotation.order = 'YXZ';
    tSh.rotation.x = -Math.PI / 2;
    tSh.scale.set(w.width * 1.66, w.r * 1.72, 1);
    tSh.position.set(w.base.x, 0.007, w.base.z);
    tSh.renderOrder = 3;
    root.add(tSh);
    w.contactShadow = tSh;
    tyreShadows.push(tSh);
    fxMeshes.add(tSh);
  }

  // Exclude additive FX quads and contact shadow plane from directional shadow passes
  for (const fxm of fxMeshes) {
    fxm.castShadow = false;
    fxm.receiveShadow = false;
  }

  // Stateful thermal, animation, and grounded world-lighting cache (zero allocations per frame)
  let brakeHeat = 0;
  let blurPhase = 0;
  let lastEnvMul = -1;
  let lastShadowF = -1;
  let tintApplied = false;
  let lastLightScale = -1;
  const tmpTint = new THREE.Color(1, 1, 1);
  const tmpBounce = new THREE.Color(1, 1, 1);
  const lastTint = new THREE.Color(-1, -1, -1);

  function setBrakeGlow(intensity = 0, dt = null) {
    const target = Math.max(0, Math.min(1, Number(intensity) || 0));
    if (dt != null && dt > 0) {
      // Carbon-ceramic brakes heat rapidly under heavy braking and glow smoothly through the apex
      const rate = target > brakeHeat ? 7.2 : 1.5;
      brakeHeat += (target - brakeHeat) * Math.min(1, dt * rate);
    } else {
      brakeHeat = target;
    }

    const active = brakeHeat > 0.015;
    if (active) {
      // HDR blackbody curve: deep cherry red -> incandescent molten orange -> bright orange-gold bloom peak
      const hdr = 0.92 + Math.pow(brakeHeat, 1.32) * 1.38;
      const rCol = Math.min(2.45, (0.76 + brakeHeat * 0.56) * hdr);
      const gCol = Math.pow(brakeHeat, 1.44) * 0.94 * hdr;
      const bCol = Math.pow(brakeHeat, 2.8) * 0.34 * hdr;
      brakeDiscMat.color.setRGB(rCol, gCol, bCol);
      brakeDiscMat.opacity = Math.min(0.98, brakeHeat * 0.98);
      brakeHaloMat.color.setRGB(1.48 * hdr * 0.68, Math.pow(brakeHeat, 1.32) * 0.68 * hdr, Math.pow(brakeHeat, 2.8) * 0.20 * hdr);
      brakeHaloMat.opacity = Math.max(0, (brakeHeat - 0.14) * 0.54);
    } else {
      brakeDiscMat.opacity = 0;
      brakeHaloMat.opacity = 0;
    }

    for (const w of wheels) {
      w.brakeDisc.visible = active;
      w.brakeHalo.visible = active && brakeHeat > 0.16;
    }
  }

  function setWheelSpeed(speedOrOmega = 0, dt = 0.016) {
    // Accept either angular velocity (rad/s) or linear speed (m/s); smooth blur ramps in above ~40 km/h
    const absV = Math.abs(Number(speedOrOmega) || 0);
    const t = Math.max(0, Math.min(1, (absV - 12) / 68));
    const smooth = t * t * (3 - 2 * t);
    const visible = smooth > 0.015;
    rimBlurMat.opacity = smooth * 0.34;
    if (visible) {
      // Stroboscopic beat rotation makes the rim sheen shimmer naturally at high RPM
      blurPhase += (18 + smooth * 32) * (dt > 0 ? dt : 0.016);
    }
    for (const w of wheels) {
      w.blurRing.visible = visible;
      if (visible) w.blurRing.rotation.z = blurPhase * w.side;
    }
  }

  function updateWheels({ wf = 0, wr = 0, steer = 0, speed = null, dt = 0.016 } = {}) {
    for (const w of wheels) {
      const omega = w.front ? wf : wr;
      w.spin.rotation.x += omega * dt;
      if (w.front) {
        // Subtle Ackermann geometry: inside wheel turns slightly tighter than outside wheel
        const ack = 1 + (Math.sign(steer) === w.side ? 0.06 : -0.04) * Math.min(1, Math.abs(steer) * 2.5);
        const steerRot = -steer * ack;
        w.steer.rotation.y = steerRot;
        if (w.contactShadow) w.contactShadow.rotation.y = steerRot * 0.85;
      }
    }
    const refSpeed = speed != null ? speed : Math.max(Math.abs(wf), Math.abs(wr)) * (front[0]?.r || 0.34);
    setWheelSpeed(refSpeed, dt);
  }

  function setCarLights({ braking = false, ers = false, throttle = 0, night = false, time = null } = {}) {
    const t = time != null ? time : (typeof performance !== 'undefined' ? performance.now() * 0.001 : 0);
    const brakeAmt = typeof braking === 'number' ? Math.max(0, Math.min(1, braking)) : (braking ? 1 : 0);
    const ersOn = Boolean(ers);
    const thr = Math.max(0, Math.min(1, Number(throttle) || 0));

    // FIA 4Hz rain-light flash under heavy braking or ERS harvest; steady red marker at night
    const shouldBlink = brakeAmt > 0.25 || ersOn;
    const blinkOn = Math.sin(t * Math.PI * 8) > -0.15;
    const rainPower = shouldBlink
      ? (blinkOn ? 1.0 : (night ? 0.24 : 0.06))
      : (night ? 0.48 : 0.0);

    if (rainPower > 0.02) {
      // Crisp HDR ruby peak triggers selective 1/4-res RTX bloom cleanly when flashing
      rainMat.color.setRGB(0.36 + rainPower * 1.95, rainPower * 0.08, rainPower * 0.05);
      rainGlowMat.opacity = rainPower * (night ? 0.74 : 0.56);
      rainGlow.visible = true;
    } else {
      rainMat.color.setRGB(0.20, 0.02, 0.02);
      rainGlowMat.opacity = 0;
      rainGlow.visible = false;
    }

    // Compact exhaust heat glow scales with throttle + subtle combustion flicker
    const exLevel = Math.max(0, (thr - 0.38) / 0.62) + (ersOn ? 0.24 : 0);
    const exClamped = Math.min(1, exLevel);
    if (exClamped > 0.03) {
      const flicker = 0.88 + 0.12 * Math.sin(t * 73.0);
      const intensity = exClamped * flicker * (night ? 1.05 : 0.82);
      exhaustCoreMat.opacity = Math.min(0.68, intensity * 0.64);
      exhaustGlowMat.opacity = Math.min(0.42, intensity * 0.38);
      // Shift from warm amber to hotter orange-blue core at full throttle / ERS
      exhaustCoreMat.color.setRGB(1.25, 0.54 + exClamped * 0.42, ersOn ? 0.72 : exClamped * 0.26);
      const sc = 0.85 + exClamped * 0.38;
      exhaustCore.scale.set(0.085 * sc, 0.085 * sc, 1);
      exhaustGlow.scale.set(0.17 * sc, 0.17 * sc, 1);
      exhaustCore.visible = true;
      exhaustGlow.visible = true;
    } else {
      exhaustCoreMat.opacity = 0;
      exhaustGlowMat.opacity = 0;
      exhaustCore.visible = false;
      exhaustGlow.visible = false;
    }
  }

  function setWorldLighting({ envMul, shadowFactor, ambientTint, lightScale, groundBounce } = {}) {
    const sf = shadowFactor !== undefined
      ? THREE.MathUtils.clamp(Number(shadowFactor) || 0, 0, 1)
      : (envMul !== undefined ? THREE.MathUtils.clamp(((Number(envMul) || 0) - 0.04) / 0.18, 0, 1) : 1);
    // Allow crisp biome-sky clearcoat reflections in sunlight while keeping tunnels/caves grounded
    const envTarget = envMul !== undefined
      ? THREE.MathUtils.clamp(Number(envMul) || 0, 0.015, 0.42)
      : (0.04 + 0.25 * sf);
    // Match the voxel world's baked-AO diffuse exposure so the car sits grounded in sun, shade, and caves
    const lsTarget = lightScale !== undefined
      ? THREE.MathUtils.clamp(Number(lightScale) || 0, 0.22, 0.98)
      : (0.34 + 0.52 * sf);

    let hasTint = false;
    if (ambientTint !== undefined && ambientTint !== null) {
      if (ambientTint.isColor) { tmpTint.copy(ambientTint); hasTint = true; }
      else if (typeof ambientTint === 'number') { tmpTint.setHex(ambientTint); hasTint = true; }
      else if (Array.isArray(ambientTint) && ambientTint.length >= 3) { tmpTint.setRGB(ambientTint[0], ambientTint[1], ambientTint[2]); hasTint = true; }
      else if (typeof ambientTint === 'object' && 'r' in ambientTint) { tmpTint.setRGB(ambientTint.r, ambientTint.g, ambientTint.b); hasTint = true; }
    }
    if (groundBounce !== undefined && groundBounce !== null) {
      let hasBounce = false;
      if (groundBounce.isColor) { tmpBounce.copy(groundBounce); hasBounce = true; }
      else if (typeof groundBounce === 'number' && groundBounce > 1) { tmpBounce.setHex(groundBounce); hasBounce = true; }
      else if (Array.isArray(groundBounce) && groundBounce.length >= 3) { tmpBounce.setRGB(groundBounce[0], groundBounce[1], groundBounce[2]); hasBounce = true; }
      else if (typeof groundBounce === 'object' && 'r' in groundBounce) { tmpBounce.setRGB(groundBounce.r, groundBounce.g, groundBounce.b); hasBounce = true; }
      if (hasBounce) {
        if (hasTint) tmpTint.lerp(tmpBounce, 0.22);
        else { tmpTint.copy(tmpBounce); hasTint = true; }
      }
    }

    const envChanged = Math.abs(envTarget - lastEnvMul) > 0.002;
    const sfChanged = Math.abs(sf - lastShadowF) > 0.004;
    const lsChanged = Math.abs(lsTarget - lastLightScale) > 0.004;
    const tintChanged = hasTint !== tintApplied || (hasTint && (
      Math.abs(tmpTint.r - lastTint.r) > 0.005 ||
      Math.abs(tmpTint.g - lastTint.g) > 0.005 ||
      Math.abs(tmpTint.b - lastTint.b) > 0.005
    ));
    if (!envChanged && !sfChanged && !lsChanged && !tintChanged) return;

    lastEnvMul = envTarget;
    lastShadowF = sf;
    lastLightScale = lsTarget;
    const ccScale = 0.24 + 0.76 * sf;
    const tintBlend = hasTint ? (0.22 + (1 - sf) * 0.38) : 0;

    for (const m of mats) {
      if (envChanged) {
        m.envMapIntensity = envTarget * (m.userData._envRatio ?? 1.0);
      }
      if (sfChanged && m.isMeshPhysicalMaterial && m.userData._baseClearcoat > 0) {
        m.clearcoat = m.userData._baseClearcoat * ccScale;
      }
      if ((lsChanged || tintChanged || sfChanged) && m.userData._baseColor && m.color) {
        const bc = m.userData._baseColor;
        if (hasTint) {
          const tr = THREE.MathUtils.clamp(tmpTint.r, 0.22, 1.08);
          const tg = THREE.MathUtils.clamp(tmpTint.g, 0.22, 1.08);
          const tb = THREE.MathUtils.clamp(tmpTint.b, 0.22, 1.08);
          m.color.setRGB(
            bc.r * lsTarget * (1 - tintBlend + tr * tintBlend),
            bc.g * lsTarget * (1 - tintBlend + tg * tintBlend),
            bc.b * lsTarget * (1 - tintBlend + tb * tintBlend)
          );
        } else {
          m.color.setRGB(bc.r * lsTarget, bc.g * lsTarget, bc.b * lsTarget);
        }
      }
    }

    if (sfChanged) {
      // Keep under-floor AO & tyre contact patches rich and grounded even in shade, caves, Nether, or Ocean
      shMat.opacity = 0.70 + 0.25 * sf;
      tyreShMat.opacity = 0.80 + 0.16 * sf;
      const rb = 0.38 + 0.62 * sf;
      rimBlurMat.color.setRGB(0.76 * rb, 0.80 * rb, 0.86 * rb);
    }
    tintApplied = hasTint;
    if (hasTint) lastTint.copy(tmpTint);
  }

  const car = {
    root, chassis, body, wheels, shadow: shMesh, tyreShadows, team: null,
    fl: wheelByTag.FL?.spin || null,
    fr: wheelByTag.FR?.spin || null,
    rl: wheelByTag.RL?.spin || null,
    rr: wheelByTag.RR?.spin || null,
    flSteer: wheelByTag.FL?.steer || null,
    frSteer: wheelByTag.FR?.steer || null,
    rainLight, exhaustCore,
    halfWB, halfW, height: box.max.y, length: box.max.z - box.min.z,
    nose: box.max.z, tail: box.min.z,
    frontAxleZ: front[0].base.z, rearAxleZ: rear[0].base.z,
    trackF: Math.abs(front[0].base.x) * 2, trackR: Math.abs(rear[0].base.x) * 2,
    rFront: front[0].r, rRear: rear[0].r,
    setEnv(tex) { for (const m of mats) { m.envMap = tex; m.needsUpdate = true; } },
    setEnvIntensity(v) {
      const target = THREE.MathUtils.clamp((Number(v) || 0) * 0.65, 0.02, 0.46);
      lastEnvMul = target;
      for (const m of mats) m.envMapIntensity = target * (m.userData._envRatio ?? 1.0);
    },
    setWorldLighting,
    setLivery(team) { car.team = team; },
    setBrakeGlow,
    setWheelSpeed,
    updateWheels,
    setCarLights,
    dispose() {
      for (const d of ownedDisposables) d.dispose();
      if (isShared) {
        // Cloned material wrappers belong to this car instance; shared GPU textures & geometries stay cached
        for (const m of mats) m.dispose();
      } else {
        root.traverse((o) => { if (o.isMesh && !fxMeshes.has(o)) o.geometry.dispose(); });
        for (const m of mats) {
          for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'clearcoatNormalMap']) m[k]?.dispose?.();
          m.dispose();
        }
      }
    },
  };
  return car;
}
