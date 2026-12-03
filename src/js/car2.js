// Real team car models, used exactly as supplied (their own liveries and materials).
// Models are pre-processed (procmodel.mjs): car space (+Z forward, y up, ground at 0,
// origin mid-wheelbase), a 'body' node and four 'wheel_XX' nodes that hold only the parts
// that really rotate, each centred on its axle.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// The car is lit by its own neutral 'studio' light, not the biome's coloured sun, sky and fog,
// so it keeps its real colours everywhere (the nether no longer turns it orange).
// Shadows still come from the world's sun, so it stays grounded.
export const carLightU = {
  uCarSun: { value: new THREE.Color(5, 5, 5) },
  uCarSky: { value: new THREE.Color(0.5, 0.5, 0.5) },
  uCarGround: { value: new THREE.Color(0.15, 0.15, 0.15) },
};
const LIGHTS = THREE.ShaderChunk.lights_fragment_begin
  .replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color = uCarSun;')
  .replace('irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );', 'irradiance += mix( uCarGround, uCarSky, 0.5 * dot( geometryNormal, hemisphereLights[ i ].direction ) + 0.5 );');

function studioLit(mat) {
  mat.fog = false;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, carLightU);
    sh.fragmentShader = 'uniform vec3 uCarSun, uCarSky, uCarGround;\n' + sh.fragmentShader.replace('#include <lights_fragment_begin>', LIGHTS);
  };
  mat.customProgramCacheKey = () => 'carStudio';
}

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

export async function loadCarGLTF(url) {
  const key = normalizeModelUrl(url);
  if (gltfCache.has(key)) return gltfCache.get(key);
  if (inflight.has(key)) return inflight.get(key);

  const p = (async () => {
    if (!meshoptReady) {
      meshoptReady = Promise.resolve(MeshoptDecoder.ready).catch(() => {});
    }
    await meshoptReady;
    const res = await fetch(key);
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
  loadCarGLTF(url).catch(() => {});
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

const RE_TYRE = /tread|sidewall|tyre|tire|rubber/i;
const RE_METAL = /chrome|metal|rim|hub|disc|brake|alloy|exhaust|susp/i;
const RE_CARBON = /carbon|carbfbd|floor|diffuser|plank/i;
const RE_GLASS = /glass|visor|windscreen|mirror/i;
const RE_PAINT = /paint|body|wing|chassis|livery|nose|sidepod|halo|helmet/i;

function polishMaterial(mat, isWheel) {
  if (mat.userData._carPrepped) return;
  mat.userData._carPrepped = true;

  const name = mat.name || '';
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

  let baseEnv = 1.0;
  const hasRoughMap = !!mat.roughnessMap;

  if (RE_GLASS.test(name) || mat.transparent) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.min(mat.roughness, 0.14);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = Math.max(mat.clearcoat || 0, 0.8);
      mat.clearcoatRoughness = Math.min(mat.clearcoatRoughness ?? 0.1, 0.08);
    }
    baseEnv = 1.35;
  } else if (RE_TYRE.test(name)) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.max(mat.roughness, 0.78);
    if (mat.metalness !== undefined) mat.metalness = Math.min(mat.metalness, 0.05);
    if (mat.isMeshPhysicalMaterial) mat.clearcoat = 0;
    baseEnv = 0.45;
  } else if (RE_METAL.test(name)) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.min(mat.roughness, 0.34);
    if (mat.metalness !== undefined) mat.metalness = Math.max(mat.metalness, 0.6);
    baseEnv = 1.25;
  } else if (RE_CARBON.test(name)) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.min(Math.max(mat.roughness, 0.42), 0.62);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = Math.max(mat.clearcoat || 0, 0.25);
      mat.clearcoatRoughness = Math.min(mat.clearcoatRoughness ?? 0.32, 0.3);
    }
    baseEnv = 0.85;
  } else if (!isWheel && (RE_PAINT.test(name) || mat.alphaTest === 0)) {
    // Crisp glossy F1 livery clearcoat that pops under PMREM shader environment maps
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.min(mat.roughness, 0.46);
    if (mat.isMeshPhysicalMaterial) {
      mat.clearcoat = Math.max(mat.clearcoat || 0, 0.6);
      mat.clearcoatRoughness = Math.min(mat.clearcoatRoughness ?? 0.16, 0.14);
    }
    baseEnv = 1.15;
  } else if (isWheel) {
    if (!hasRoughMap && mat.roughness !== undefined) mat.roughness = Math.max(mat.roughness, 0.55);
    baseEnv = 0.7;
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
        if (mats.has(mat)) continue;
        mats.add(mat);
        if (mat.transparent) { mat.depthWrite = false; }
        // alpha-tested decal sheets sit on top of the paint: nudge them forward in depth
        if (mat.alphaTest > 0) { mat.polygonOffset = true; mat.polygonOffsetFactor = -1; mat.polygonOffsetUnits = -1; }
        for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) if (mat[k]) mat[k].anisotropy = 16;
        // glossy paint: keep the model's own values but make sure reflections show
        mat.envMapIntensity = 1.0;
        studioLit(mat);
      }
    });
  };
  const scene = gltf.scene;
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
      chassis.add(steer); prep(n);
      const r = n.userData?.radius || 0.33;
      wheels.push({ steer, spin, front: tag[0] === 'F', side: tag[1] === 'L' ? -1 : 1, r, base: steer.position.clone() });
    } else {
      body.add(n); prep(n);
      box.expandByObject(n);
    }
  }
  const front = wheels.filter((w) => w.front), rear = wheels.filter((w) => !w.front);
  const halfWB = (front[0].base.z - rear[0].base.z) / 2;
  const halfW = Math.max(...wheels.map((w) => Math.abs(w.base.x))) + 0.18;

  const shMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.75, color: 0x000000, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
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
    setEnvIntensity(v) { for (const m of mats) m.envMapIntensity = v; },
    setLivery(team) { car.team = team; },
    dispose() {
      root.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
      for (const m of mats) { for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap']) m[k]?.dispose?.(); m.dispose(); }
    },
  };
  return car;
}
