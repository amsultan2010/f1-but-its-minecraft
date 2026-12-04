// Minecraft RTX Vibrant Shaders + adaptive 60 FPS controller.
// Self-contained module using standard Three.js 0.169 exports + ./fx.js shader utilities.
import * as THREE from 'three';
import { fogU, skyU, Post, upgradeWaterMaterial, upgradeSkyMaterial } from './fx.js';

const UP = new THREE.Vector3(0, 1, 0);
const COOL_SKY_FILL = new THREE.Color(0x9ecbff);

// Per-biome RTX Vibrant Shaders profiles (BSL / Complementary / Minecraft RTX aesthetic)
const BIOME_RTX = {
  deepdark: {
    mood: 'deepdark',
    sunWarm: [1.10, 1.02, 1.00],
    skyBounce: [0.70, 1.00, 1.26],
    groundBounce: [0.12, 0.068, 0.085], // bioluminescent amethyst-amber cavern bounce vs cool slate
    hazeCol: 0x0b2434,
    hazeAmt: 0.44,
    emissive: 1.66,
    specBoost: 1.16,
    roadSheen: 0.46, // damp cavern asphalt catches cyan sculk & amethyst/lava glow
    sunMul: 1.14,
    hemiMul: 1.00,
    exposureMul: 1.04,
    waterDeep: 0x042434,
    waterMid: 0x0c7a88,
    waterShallow: 0x20e4d0,
    waterClarity: 0.90,
    waterFoam: 0.32,
    waterCave: 1,
    waterGlow: 1.16,
    caveCaus: 0.94,
    rays: 0.0,
    flare: 0.0,
    bloomMul: 1.42,
    shaftBoost: 0.0,
    aurora: 0.0,
  },
  nether: {
    mood: 'nether',
    sunWarm: [1.30, 0.94, 0.76],
    skyBounce: [1.06, 0.72, 0.80], // dramatic crimson cavern ambient while preserving cyan Warped Forest pop
    groundBounce: [0.34, 0.095, 0.025], // molten lava underglow onto gilded bastions & fortress bridges
    hazeCol: 0x68120c,
    hazeAmt: 0.56,
    emissive: 1.88, // radiant lava seas, gilded bastions, shroomlights, glowstone & soul-fire
    specBoost: 1.04,
    roadSheen: 0.48,
    sunMul: 1.18,
    hemiMul: 0.92,
    exposureMul: 1.04,
    waterDeep: 0x4a1004,
    waterMid: 0x842208,
    waterShallow: 0xc23c0a,
    waterClarity: 0.36,
    waterFoam: 0.15,
    waterCave: 1,
    waterGlow: 1.38,
    caveCaus: 0.0,
    rays: 0.0,
    flare: 0.0,
    bloomMul: 1.48,
    shaftBoost: 0.0,
    aurora: 0.0,
  },
  ocean: {
    mood: 'ocean',
    sunWarm: [1.04, 1.10, 1.14], // luminous turquoise sunlight preserving vivid coral colour vibrancy
    skyBounce: [0.74, 1.10, 1.28],
    groundBounce: [0.08, 0.16, 0.18], // bright sunlit sandy seabed bounce
    hazeCol: 0x26b4f6, // radiant tropical underwater azure-turquoise
    hazeAmt: 0.56,
    emissive: 1.56, // glowing sea lanterns, sea pickles & coral vibrancy
    specBoost: 1.06,
    roadSheen: 0.48,
    sunMul: 1.28,
    hemiMul: 1.16,
    exposureMul: 1.10,
    waterDeep: 0x084a8a,
    waterMid: 0x14a4ea,
    waterShallow: 0x3ef2ff,
    waterClarity: 0.96,
    waterFoam: 0.74,
    waterCave: 0,
    waterGlow: 0.28,
    caveCaus: 0.0,
    oceanCaus: 0.92, // vivid sunlit caustic ribbons across sandy seabed & coral reefs
    rays: 0.74, // luminous volumetric underwater sunbeams streaming from surface
    flare: 0.0,
    bloomMul: 1.24,
    shaftBoost: 1.20,
    aurora: 0.0,
  },
  shore: {
    mood: 'shore',
    sunWarm: [1.18, 1.06, 0.88],
    skyBounce: [0.68, 0.94, 1.30],
    groundBounce: [0.095, 0.084, 0.062], // warm sunlit Riviera coastal cliff bounce
    hazeCol: 0xc6e8ff,
    hazeAmt: 0.36,
    emissive: 1.28,
    specBoost: 0.96,
    roadSheen: 0.42, // sun-baked Mediterranean coastal asphalt sheen
    sunMul: 1.26,
    hemiMul: 1.15,
    exposureMul: 1.04,
    // Monaco crystal Mediterranean turquoise -> vibrant azure -> rich sapphire-cobalt
    waterDeep: 0x042b5e,
    waterMid: 0x0892d0,
    waterShallow: 0x26eee4,
    waterClarity: 0.94,
    waterFoam: 0.94,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.48,
    flare: 0.38,
    bloomMul: 1.06,
    shaftBoost: 1.14,
    aurora: 0.0,
  },
  cherry: {
    mood: 'cherry',
    sunWarm: [1.19, 1.00, 0.95], // dreamy sakura golden-rose sunlight
    skyBounce: [0.78, 0.89, 1.24],
    groundBounce: [0.13, 0.072, 0.095], // soft blossom-pink ground bounce
    hazeCol: 0xfad4e6,
    hazeAmt: 0.44,
    emissive: 1.32,
    specBoost: 0.82,
    roadSheen: 0.35,
    sunMul: 1.24,
    hemiMul: 1.18,
    exposureMul: 1.04,
    waterDeep: 0x104464,
    waterMid: 0x1e94b0,
    waterShallow: 0x4ce2da,
    waterClarity: 0.86,
    waterFoam: 0.68,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.56,
    flare: 0.42,
    bloomMul: 1.10,
    shaftBoost: 1.26,
    aurora: 0.0,
  },
  arctic: {
    mood: 'arctic',
    sunWarm: [1.22, 1.00, 0.90], // crisp low-sun rose-gold alpenglow keeping snow/ice sparkling bright
    skyBounce: [0.62, 0.88, 1.34], // crisp polar twilight-blue shadow bounce
    groundBounce: [0.095, 0.125, 0.175],
    hazeCol: 0x8ea4cc,
    hazeAmt: 0.34,
    emissive: 1.36,
    specBoost: 1.30, // crisp crystalline specular glints on ice spikes & snow
    roadSheen: 0.48, // frosty crisp icy tarmac sheen
    sunMul: 1.24,
    hemiMul: 1.18,
    exposureMul: 1.03,
    // Tundra dark arctic sea -> cold sapphire -> crisp icy turquoise shallows + Aurora reflection
    waterDeep: 0x072646,
    waterMid: 0x126696,
    waterShallow: 0x52dcf2,
    waterClarity: 0.84,
    waterFoam: 0.82,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.54,
    flare: 0.38,
    bloomMul: 1.08,
    shaftBoost: 1.22,
    aurora: 1.0,
  },
  peaks: {
    mood: 'peaks',
    sunWarm: [1.15, 1.05, 0.95], // crisp high-altitude mountain sunlight
    skyBounce: [0.64, 0.88, 1.32], // cobalt zenith alpine bounce
    groundBounce: [0.08, 0.095, 0.12],
    hazeCol: 0xc2dfff,
    hazeAmt: 0.26, // razor-clear alpine air preserves distant snow-capped peaks
    emissive: 1.24,
    specBoost: 1.14, // gleaming snow & glacial ice brilliance
    roadSheen: 0.36,
    sunMul: 1.26,
    hemiMul: 1.12,
    exposureMul: 1.02,
    // Alpine Peaks icy glacial crystal blue
    waterDeep: 0x083b6e,
    waterMid: 0x1290cc,
    waterShallow: 0x4ae4f4,
    waterClarity: 0.90,
    waterFoam: 0.76,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.48,
    flare: 0.38,
    bloomMul: 1.00,
    shaftBoost: 1.08,
    aurora: 0.0,
  },
  badlands: {
    mood: 'badlands',
    sunWarm: [1.26, 1.01, 0.80], // dramatic warm late-afternoon golden-orange grazing sun
    skyBounce: [0.70, 0.88, 1.26], // crisp deep cobalt sky contrast in canyon shadows
    groundBounce: [0.17, 0.076, 0.036], // rich terracotta mesa bounce
    hazeCol: 0xf6c698,
    hazeAmt: 0.40,
    emissive: 1.28,
    specBoost: 0.78,
    roadSheen: 0.30,
    sunMul: 1.26,
    hemiMul: 1.08,
    exposureMul: 1.03,
    waterDeep: 0x124656,
    waterMid: 0x22888e,
    waterShallow: 0x52ccb8,
    waterClarity: 0.78,
    waterFoam: 0.62,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.58,
    flare: 0.44,
    bloomMul: 1.08,
    shaftBoost: 1.34,
    aurora: 0.0,
  },
  desert: {
    mood: 'desert',
    sunWarm: [1.24, 1.05, 0.83], // radiant golden desert sun
    skyBounce: [0.70, 0.90, 1.26],
    groundBounce: [0.15, 0.105, 0.048], // warm sunlit sand glow
    hazeCol: 0xf4d8a8,
    hazeAmt: 0.38,
    emissive: 1.28,
    specBoost: 0.84,
    roadSheen: 0.32,
    sunMul: 1.26,
    hemiMul: 1.09,
    exposureMul: 1.03,
    // Desert oasis luminous crystal turquoise
    waterDeep: 0x064e62,
    waterMid: 0x0ca8b0,
    waterShallow: 0x32f0dc,
    waterClarity: 0.93,
    waterFoam: 0.70,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.52,
    flare: 0.40,
    bloomMul: 1.06,
    shaftBoost: 1.22,
    aurora: 0.0,
  },
  taiga: {
    mood: 'taiga',
    sunWarm: [1.24, 1.00, 0.82], // golden-hour alpine sun shafts
    skyBounce: [0.64, 0.88, 1.30], // cool pine-valley mist bounce
    groundBounce: [0.078, 0.090, 0.052],
    hazeCol: 0xbad2ec,
    hazeAmt: 0.44,
    emissive: 1.32,
    specBoost: 0.84,
    roadSheen: 0.44, // damp Spa-Ardennes tarmac sheen
    sunMul: 1.26,
    hemiMul: 1.18,
    exposureMul: 1.04,
    waterDeep: 0x0b3e5a,
    waterMid: 0x18829e,
    waterShallow: 0x38c4cc,
    waterClarity: 0.82,
    waterFoam: 0.72,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.62,
    flare: 0.44,
    bloomMul: 1.08,
    shaftBoost: 1.38,
    aurora: 0.0,
  },
  darkforest: {
    mood: 'darkforest',
    sunWarm: [1.22, 1.03, 0.83], // rich dappled emerald-gold woodland sun rays
    skyBounce: [0.68, 0.95, 1.22],
    groundBounce: [0.070, 0.105, 0.048],
    hazeCol: 0xb2cca8,
    hazeAmt: 0.44,
    emissive: 1.38,
    specBoost: 0.82,
    roadSheen: 0.40,
    sunMul: 1.24,
    hemiMul: 1.20,
    exposureMul: 1.05,
    waterDeep: 0x0c3a38,
    waterMid: 0x1a7e76,
    waterShallow: 0x38bea8,
    waterClarity: 0.78,
    waterFoam: 0.60,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.58,
    flare: 0.42,
    bloomMul: 1.12,
    shaftBoost: 1.32,
    aurora: 0.0,
  },
  jungle: {
    mood: 'jungle',
    sunWarm: [1.20, 1.05, 0.85], // humid tropical golden-emerald sunlight
    skyBounce: [0.68, 1.00, 1.20],
    groundBounce: [0.070, 0.115, 0.050],
    hazeCol: 0xc2e6c8,
    hazeAmt: 0.42,
    emissive: 1.34,
    specBoost: 0.90,
    roadSheen: 0.46, // humid tropical sheen
    sunMul: 1.24,
    hemiMul: 1.18,
    exposureMul: 1.04,
    // Jungle / Interlagos rich emerald-teal river & lagoon
    waterDeep: 0x083e3c,
    waterMid: 0x108e78,
    waterShallow: 0x2edcb0,
    waterClarity: 0.86,
    waterFoam: 0.74,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.56,
    flare: 0.40,
    bloomMul: 1.10,
    shaftBoost: 1.28,
    aurora: 0.0,
  },
  meadow: {
    mood: 'meadow',
    sunWarm: [1.18, 1.05, 0.88], // warm sunlit alpine meadow glow
    skyBounce: [0.68, 0.93, 1.28], // vivid crystalline alpine summer sky
    groundBounce: [0.088, 0.108, 0.052],
    hazeCol: 0xc8e6ff,
    hazeAmt: 0.34,
    emissive: 1.28,
    specBoost: 0.86,
    roadSheen: 0.36,
    sunMul: 1.26,
    hemiMul: 1.15,
    exposureMul: 1.04,
    waterDeep: 0x0a4264,
    waterMid: 0x1690b8,
    waterShallow: 0x38dada,
    waterClarity: 0.88,
    waterFoam: 0.74,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.50,
    flare: 0.38,
    bloomMul: 1.05,
    shaftBoost: 1.15,
    aurora: 0.0,
  },
  plains: {
    mood: 'plains',
    sunWarm: [1.17, 1.05, 0.88], // breezy sunlit countryside sun
    skyBounce: [0.70, 0.93, 1.26],
    groundBounce: [0.086, 0.104, 0.052], // lush green meadow bounce
    hazeCol: 0xcce4fa,
    hazeAmt: 0.34,
    emissive: 1.26,
    specBoost: 0.80,
    roadSheen: 0.34,
    sunMul: 1.24,
    hemiMul: 1.15,
    exposureMul: 1.04,
    waterDeep: 0x10465e,
    waterMid: 0x1e8ea8,
    waterShallow: 0x42d2cc,
    waterClarity: 0.84,
    waterFoam: 0.70,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.48,
    flare: 0.36,
    bloomMul: 1.02,
    shaftBoost: 1.10,
    aurora: 0.0,
  },
};

// Zero-pixelation adaptive 60 FPS rungs: ALWAYS keep crisp native resolution (resScale >= 0.92 floor!)
// Shed invisible GPU costs FIRST (bloom res, sun rays, shadow refresh cadence) — NEVER drop to 0.5x–0.75x mush!
const ADAPTIVE_LEVELS = [
  { resScale: 1.00, bloomRes: 1.00, bloomMul: 1.00, raysMul: 1.00, shadowMove: 1.2, shadowEvery: 1, tierOffset: 0 },
  { resScale: 1.00, bloomRes: 0.85, bloomMul: 0.90, raysMul: 0.65, shadowMove: 2.0, shadowEvery: 2, tierOffset: 0 },
  { resScale: 1.00, bloomRes: 0.70, bloomMul: 0.72, raysMul: 0.25, shadowMove: 3.0, shadowEvery: 2, tierOffset: 0 },
  { resScale: 0.96, bloomRes: 0.55, bloomMul: 0.40, raysMul: 0.00, shadowMove: 4.0, shadowEvery: 3, tierOffset: 1 },
  { resScale: 0.92, bloomRes: 0.45, bloomMul: 0.00, raysMul: 0.00, shadowMove: 5.0, shadowEvery: 4, tierOffset: 1 },
];

function qualitySig(cfg) {
  if (!cfg) return '';
  return `${cfg.key || ''}|${cfg.postQ ?? ''}|${cfg.msaa ?? ''}|${cfg.shadow ?? ''}|${cfg.shadows ?? ''}|${cfg.pbr ?? ''}|${cfg.fx?.bloom ?? ''}|${cfg.fx?.rays ?? ''}|${cfg.fx?.sharp ?? ''}`;
}

const TIER_NAMES = ['low', 'medium', 'high', 'ultra'];

function resolveBiomeKey(B) {
  if (!B) return 'meadow';
  if (B.cave || B.style === 'deepdark' || B.key === 'jeddah') return 'deepdark';
  const k = String(B.style || B.key || B.name || '').toLowerCase();
  if (BIOME_RTX[k]) return k;
  if (k === 'coast') return 'shore';
  if (k === 'forest') return 'meadow';
  if (k === 'tundra') return 'arctic';
  if (k === 'vegas') return 'nether';
  if (k === 'miami') return 'ocean';
  if (k === 'suzuka') return 'cherry';
  if (k === 'mexico') return 'peaks';
  if (k === 'monza') return 'darkforest';
  if (k === 'spa') return 'taiga';
  return 'meadow';
}

function resolveQualityTier(qualityCfg) {
  if (!qualityCfg) return 2; // default high
  const k = String(qualityCfg.key || qualityCfg.name || '').toLowerCase();
  if (k === 'ultra') return 3;
  if (k === 'high') return 2;
  if (k === 'medium') return 1;
  if (k === 'low') return 0;
  if (typeof qualityCfg.postQ === 'number') return qualityCfg.postQ >= 2 ? 3 : qualityCfg.postQ === 1 ? 2 : 0;
  return 2;
}

export function createRTXSystem({ renderer, scene, camera, sun, hemi } = {}) {
  if (!renderer || !scene || !camera) {
    throw new Error('createRTXSystem requires { renderer, scene, camera }');
  }

  // Ensure crisp filmic tone mapping & soft shadows on renderer
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (renderer.shadowMap) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  const post = new Post(renderer, scene, camera);

  // Reusable scratch vectors/colors (strictly zero per-frame allocations)
  const curSunDir = new THREE.Vector3(0.35, 0.72, 0.60).normalize();
  const curSunCol = new THREE.Color(0xfff2dc);
  const baseHemiSky = new THREE.Color(0xb4d6fa);
  const baseHemiGnd = new THREE.Color(0x708450);
  const shFwd = new THREE.Vector3();
  const shC = new THREE.Vector3();
  const shR = new THREE.Vector3();
  const shU = new THREE.Vector3();
  const viewSz = new THREE.Vector2(window.innerWidth || 1280, window.innerHeight || 720);

  let curBiome = null;
  let curProfile = BIOME_RTX.meadow;
  let curQualityCfg = null;
  let curQualitySig = '';
  let baseTierIdx = 2;
  let isNight = false;
  let isDeepDark = false;
  let baseHemiInt = 1.0;
  let baseShadowRadius = 168;
  let smoothShadowFactor = 1.0;

  let viewW = Math.max(1, (window.innerWidth || 1280) | 0);
  let viewH = Math.max(1, (window.innerHeight || 720) | 0);
  let basePr = Math.min(window.devicePixelRatio || 1, 2);

  // Discovered water & sky materials (auto-upgraded to shimmering RTX water + Aurora sky, throttled scan for zero overhead)
  let waterMat = null;
  let waterScanPending = true;
  let waterScanTicks = 0;
  let waterScanAttempts = 0;
  let skyMat = null;

  function findAndUpgradeSky() {
    if (skyMat && skyMat.userData?._rtxSky) return;
    scene.traverse((obj) => {
      if (skyMat || !obj.isMesh || !obj.material) return;
      const m = obj.material;
      if (m.isShaderMaterial && m.uniforms && (m.uniforms === skyU || (m.uniforms.zen && m.uniforms.hor && m.uniforms.night && m.side === THREE.BackSide))) {
        skyMat = upgradeSkyMaterial(m);
      }
    });
  }

  // Shadow cadence & smart dirty-driven refresh state
  let shadowFrameCounter = 0;
  let shadowUpdates = 0;
  let shadowSkips = 0;
  let framesSinceShadow = 999;
  let shadowEvery = 1;
  let shadowMoveThresh = 1.2;
  let shadowRadiusCur = 168;
  let shadowForceFrames = 4;
  let lastShadowMapSize = 0;
  const smoothFwd = new THREE.Vector3(0, 0, 1);
  let smoothFwdInit = false;
  const lastShadowCar = new THREE.Vector3(1e9, 1e9, 1e9);
  const lastShadowSun = new THREE.Vector3(0, 1, 0);
  const snappedShadowCenter = new THREE.Vector3();
  const origShadowAutoUpdate = renderer.shadowMap ? renderer.shadowMap.autoUpdate : true;

  // Adaptive 60 FPS rolling controller with hysteresis
  let emaMs = 16.67;
  let winTime = 0;
  let winFrames = 0;
  let measuredFps = 60;
  let lowFpsHold = 0;
  let highFpsHold = 0;
  let cooldown = 0;
  let adaptLevel = 0;
  let appliedPr = -1;

  function findAndUpgradeWater(explicitWater) {
    if (explicitWater && explicitWater.isShaderMaterial) {
      waterMat = upgradeWaterMaterial(explicitWater);
      waterScanPending = false;
      syncWaterBiome();
      return;
    }
    if (waterMat && waterMat.userData?._rtxWater) return;
    scene.traverse((obj) => {
      if (waterMat || !obj.isMesh || !obj.material) return;
      const m = obj.material;
      if (m.isShaderMaterial && m.uniforms && m.uniforms.zen && m.uniforms.deep && m.uniforms.uTime) {
        waterMat = upgradeWaterMaterial(m);
      }
    });
    if (waterMat) {
      waterScanPending = false;
      syncWaterBiome();
    }
  }

  function syncWaterBiome() {
    if (!waterMat || !waterMat.uniforms || !curBiome) return;
    const u = waterMat.uniforms;
    const p = curProfile;
    if (u.zen) u.zen.value.setHex(isDeepDark ? 0x050e16 : (curBiome.zenith ?? 0x246ad6));
    if (u.hor) u.hor.value.setHex(isDeepDark ? 0x0b222c : (curBiome.horizon ?? 0xd0e4f6));
    if (u.sunDir) u.sunDir.value.copy(curSunDir);
    if (u.sunCol) u.sunCol.value.copy(curSunCol);
    if (u.deep) u.deep.value.setHex(p.waterDeep);
    if (u.uWaterMid) u.uWaterMid.value.setHex(p.waterMid ?? p.waterDeep);
    if (u.uWaterShallow) u.uWaterShallow.value.setHex(p.waterShallow);
    if (u.uWaterClarity) u.uWaterClarity.value = p.waterClarity;
    if (u.uWaterFoam) u.uWaterFoam.value = p.waterFoam ?? 0.72;
    if (u.uWaterCave) u.uWaterCave.value = p.waterCave;
    if (u.uWaterGlow) u.uWaterGlow.value = p.waterGlow;
    if (u.uWaterAurora) u.uWaterAurora.value = p.aurora ?? 0;
    if (u.cover) u.cover.value = isDeepDark ? 0 : (curBiome.clouds ?? 0.35);
  }

  function applyEffectiveResolution() {
    const lvl = ADAPTIVE_LEVELS[adaptLevel];
    // NEVER drop canvas pixelRatio into blurry pixelation: keep >= 1.0 on 1x displays and >= 0.92x base on Retina!
    const minPr = basePr >= 1.0 ? Math.max(1.0, basePr * 0.92) : Math.max(0.5, basePr * 0.92);
    const targetPr = Math.max(minPr, Math.min(2.0, +(basePr * lvl.resScale).toFixed(3)));
    if (Math.abs(targetPr - appliedPr) >= 0.025) {
      appliedPr = targetPr;
      renderer.setPixelRatio(targetPr);
      renderer.setSize(viewW, viewH, false);
      post.resize(viewW, viewH);
    }
    post.setAdaptiveScales({
      bloomResScale: lvl.bloomRes,
      bloomStrengthMul: lvl.bloomMul,
      raysMul: lvl.raysMul,
    });
    shadowEvery = lvl.shadowEvery;
    shadowMoveThresh = lvl.shadowMove;
  }

  function configurePostForQuality(qualityCfg) {
    const tier = resolveQualityTier(qualityCfg);
    baseTierIdx = tier;
    const postQ = qualityCfg && typeof qualityCfg.postQ === 'number'
      ? qualityCfg.postQ
      : (tier >= 3 ? 2 : tier >= 2 ? 1 : 0);
    const msaa = qualityCfg && typeof qualityCfg.msaa === 'number'
      ? qualityCfg.msaa
      : (tier >= 3 ? 4 : tier >= 2 ? 2 : 0);

    post.msaa = msaa;
    post.setup(postQ);
    post.setQuality(tier >= 3 ? 'ultra' : tier >= 2 ? 'high' : tier === 1 ? 'medium' : 'low');

    const p = curProfile;
    const qFx = qualityCfg?.fx;
    const baseBloom = qFx?.bloom ?? (tier >= 3 ? 0.28 : tier >= 2 ? 0.23 : 0);
    const baseRays = qFx?.rays ?? p.rays;
    const baseSharp = qFx?.sharp ?? (tier >= 3 ? 0.32 : tier >= 2 ? 0.28 : 0);
    post.fx = {
      bloom: baseBloom,
      rays: isNight || isDeepDark ? 0 : Math.max(baseRays, p.rays * (tier >= 2 ? 1.0 : 0)),
      sharp: baseSharp,
    };
    post.noFlare = !!(isNight || isDeepDark || curBiome?.underwater || p.flare <= 0.01);
    post.underwater = !!curBiome?.underwater;
    post.setBiomeMood(p.mood);
    post.resize(viewW, viewH);

    // Wide forward-biased directional shadow radius (244-267m forward reach -> zero shadow pop-in!)
    const shTier = qualityCfg && typeof qualityCfg.shadow === 'number' ? qualityCfg.shadow : tier;
    baseShadowRadius = shTier >= 3 ? (tier >= 3 ? 184 : 168) : shTier === 2 ? 144 : 112;
    shadowRadiusCur = baseShadowRadius;
    fogU.uShadowRadius.value = shadowRadiusCur;
    shadowForceFrames = Math.max(shadowForceFrames, 4);

    // Activate RTX shader lighting patch on Medium/High/Ultra (kept super lean on Low)
    fogU.uRtxActive.value = tier >= 1 ? 1.0 : 0.0;
  }

  function applyBiome(B, qualityCfg, extraMats) {
    curBiome = B || curBiome || {
      style: 'meadow',
      sunElev: 34,
      sunAz: 215,
      sunColor: 0xfff2dc,
      sun: 4.4,
      zenith: 0x2c6ad2,
      horizon: 0xcadff5,
      fogColor: 0xcadff5,
      fogDensity: 0.00072,
      clouds: 0.35,
      exposure: 1.02,
      hemi: [0xb4d2f6, 0x6e9040, 1.0],
      base: 64,
      water: 56,
    };
    if (qualityCfg) {
      curQualityCfg = qualityCfg;
      curQualitySig = qualitySig(qualityCfg);
    }

    const key = resolveBiomeKey(curBiome);
    curProfile = BIOME_RTX[key] || BIOME_RTX.meadow;
    isDeepDark = key === 'deepdark';
    isNight = !!curBiome.night || isDeepDark;

    // Compute sun direction & color
    const el = THREE.MathUtils.degToRad(curBiome.sunElev ?? (isDeepDark ? 50 : 34));
    const az = THREE.MathUtils.degToRad(curBiome.sunAz ?? 200);
    curSunDir.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).normalize();
    curSunCol.setHex(curBiome.sunColor ?? (isDeepDark ? 0x6ce4f4 : 0xfff2dc));

    // Tune directional sun & hemisphere bounce
    const p = curProfile;
    baseTierIdx = resolveQualityTier(curQualityCfg);
    const pbr = curQualityCfg ? (curQualityCfg.pbr !== false) : (baseTierIdx >= 1);
    if (sun) {
      sun.color.copy(curSunCol);
      const rawSun = curBiome.sun ?? (isDeepDark ? 2.4 : 4.2);
      sun.intensity = rawSun * p.sunMul * (pbr ? 1.0 : 0.94);
      // Clean wide-frustum shadow bias to eliminate peter-panning at car tyre contact & voxel acne
      sun.shadow.bias = -0.00024;
      sun.shadow.normalBias = 0.036;
    }
    if (hemi) {
      const hSky = Array.isArray(curBiome.hemi) ? curBiome.hemi[0] : 0xb4d6fa;
      const hGnd = Array.isArray(curBiome.hemi) ? curBiome.hemi[1] : 0x6e8048;
      const hInt = Array.isArray(curBiome.hemi) ? curBiome.hemi[2] : 1.0;
      baseHemiSky.setHex(hSky);
      baseHemiGnd.setHex(hGnd);
      if (!isNight && !curBiome.underwater) {
        // Subtle cool-azure sky fill for crisp BSL/Complementary shadowed contrast (gentler on sakura/arctic signature tints)
        const fillLerp = (key === 'cherry' || key === 'arctic') ? 0.12 : 0.20;
        baseHemiSky.lerp(COOL_SKY_FILL, fillLerp);
      }
      hemi.color.copy(baseHemiSky);
      hemi.groundColor.copy(baseHemiGnd);
      baseHemiInt = hInt * p.hemiMul * (pbr ? 1.0 : 1.08);
      hemi.intensity = baseHemiInt;
    }

    // Filmic exposure tuned per biome
    renderer.toneMappingExposure = (curBiome.exposure ?? 1.02) * p.exposureMul;

    // Sync shared fogU & RTX voxel shader uniforms (precomputed on CPU per biome!)
    fogU.uFogSun.value.copy(curSunDir);
    const fogSunMul = isDeepDark ? 0.36 : (curBiome.underwater ? 0.96 : (isNight ? 0.26 : 0.80));
    fogU.uFogSunCol.value.copy(curSunCol).multiplyScalar(fogSunMul);
    fogU.uFogBase.value = curBiome.base ?? 64;
    fogU.uFogHazeCol.value.setHex(p.hazeCol);
    fogU.uFogHazeAmt.value = p.hazeAmt;
    fogU.uRtxSunWarm.value.setRGB(p.sunWarm[0], p.sunWarm[1], p.sunWarm[2]);
    fogU.uRtxSkyBounce.value.setRGB(p.skyBounce[0], p.skyBounce[1], p.skyBounce[2]);
    fogU.uRtxGroundBounce.value.setRGB(p.groundBounce[0], p.groundBounce[1], p.groundBounce[2]);
    fogU.uRtxEmissive.value = p.emissive;
    fogU.uRtxSpecBoost.value = p.specBoost;
    fogU.uRtxRoadSheen.value = p.roadSheen ?? 0.34;
    // Enable seamless horizon-wide baked shadow blending on sunlit tracks (off in caves/night/underwater)
    fogU.uShadowFarAmt.value = (isDeepDark || isNight || curBiome.underwater) ? 0.0 : 1.0;

    // Caustics: underwater Miami Ocean + localized cave pools in Jeddah Lush Caves (aligns to B.water=56)
    fogU.uCaus.value = curBiome.underwater ? (p.oceanCaus ?? 0.56) : 0;
    fogU.uCausTop.value = curBiome.water ?? 72;
    fogU.uCaveCaus.value = p.caveCaus ?? 0;
    const hasCaveWater = typeof curBiome.water === 'number' && curBiome.water > -100;
    fogU.uCaveWaterY.value = hasCaveWater ? curBiome.water : (curBiome.base ?? 64) - 4;

    // Sync skyU cleanly so sky, Aurora Borealis, SunShafts & reflection probes stay cohesive
    skyU.sunDir.value.copy(curSunDir);
    skyU.sunCol.value.copy(curSunCol);
    if (skyU.uAurora) skyU.uAurora.value = p.aurora ?? 0;
    if (skyU.uShaftBoost) skyU.uShaftBoost.value = p.shaftBoost ?? 1.0;
    findAndUpgradeSky();

    configurePostForQuality(curQualityCfg);
    applyEffectiveResolution();
    shadowForceFrames = 4;
    smoothFwdInit = false;

    const explicitW = extraMats?.water || curQualityCfg?.waterMat;
    if (explicitW) {
      findAndUpgradeWater(explicitW);
    } else if (waterMat && waterMat.userData?._rtxWater) {
      syncWaterBiome();
      waterScanPending = false;
    } else {
      waterScanPending = true;
      waterScanTicks = 0;
      waterScanAttempts = 0;
      findAndUpgradeWater();
    }
  }

  function updateShadowFrustum(carPos, carVel, cdt = 0.016) {
    if (!sun || !sun.castShadow || !sun.shadow || (renderer.shadowMap && !renderer.shadowMap.enabled)) {
      fogU.uShadowRadius.value = 0;
      return;
    }

    shadowFrameCounter++;
    framesSinceShadow++;

    if (carPos) {
      shC.set(carPos.x ?? 0, carPos.y ?? 0, carPos.z ?? 0);
    } else {
      shC.copy(camera.position);
    }

    // Smooth forward bias direction so launching or turning never snaps the shadow frustum
    let spdSq = 0;
    let hasBias = false;
    if (carVel) {
      const vx = carVel.x ?? 0;
      const vz = carVel.z ?? 0;
      spdSq = vx * vx + vz * vz;
      if (spdSq > 36) {
        const inv = 1 / Math.sqrt(spdSq);
        shFwd.set(vx * inv, 0, vz * inv);
        hasBias = true;
      }
    }
    if (!hasBias) {
      camera.getWorldDirection(shFwd);
      shFwd.y = 0;
      if (shFwd.lengthSq() > 1e-4) {
        shFwd.normalize();
        hasBias = true;
      }
    }
    if (hasBias) {
      if (!smoothFwdInit) {
        smoothFwd.copy(shFwd);
        smoothFwdInit = true;
      } else {
        smoothFwd.lerp(shFwd, Math.min(1, cdt * 5.0));
        if (smoothFwd.lengthSq() > 1e-4) smoothFwd.normalize();
      }
    }

    const SCAM = sun.shadow.camera;
    const R = shadowRadiusCur;
    const mapW = Math.max(1, sun.shadow.mapSize?.x || 1024);
    const mapChanged = mapW !== lastShadowMapSize;
    const projChanged = SCAM.right !== R || SCAM.far < Math.max(760, R * 4.4);
    const sunChanged = curSunDir.dot(lastShadowSun) < 0.9999;

    // Smart dirty-driven shadow refresh throttling:
    // Re-render ONLY when forced, teleported (>30m), sun/projection changes, car moves >= shadowMoveThresh (1.2m+),
    // or on a gentle low-frequency cadence (for newly streamed terrain chunks).
    const carMovedSq = shC.distanceToSquared(lastShadowCar);
    const teleported = carMovedSq > 900;
    if (teleported && hasBias) {
      smoothFwd.copy(shFwd);
      smoothFwdInit = true;
    }
    const moveThreshSq = shadowMoveThresh * shadowMoveThresh;
    const isLowSpeed = spdSq < 64;
    const minCadence = isLowSpeed ? Math.max(2, shadowEvery) : shadowEvery;
    const idleRefresh = isLowSpeed ? 12 : Math.max(6, shadowEvery * 3);

    const shouldRenderShadow =
      shadowForceFrames > 0 ||
      teleported ||
      mapChanged ||
      projChanged ||
      sunChanged ||
      (carMovedSq >= moveThreshSq && framesSinceShadow >= minCadence) ||
      framesSinceShadow >= idleRefresh;

    if (renderer.shadowMap) {
      renderer.shadowMap.autoUpdate = false;
      if (shouldRenderShadow) renderer.shadowMap.needsUpdate = true;
    }
    if (!shouldRenderShadow) {
      shadowSkips++;
      return;
    }

    shadowUpdates++;
    if (shadowForceFrames > 0) shadowForceFrames--;
    framesSinceShadow = 0;
    lastShadowMapSize = mapW;
    lastShadowCar.copy(shC);
    lastShadowSun.copy(curSunDir);

    if (projChanged) {
      SCAM.left = -R;
      SCAM.right = R;
      SCAM.top = R;
      SCAM.bottom = -R;
      SCAM.near = 10;
      SCAM.far = Math.max(780, R * 4.6);
      SCAM.updateProjectionMatrix();
    }
    // Scale normalBias cleanly with frustum width to keep zero shadow acne & tight car-to-road contact
    sun.shadow.bias = -0.00024;
    sun.shadow.normalBias = +(0.038 * (R / 155)).toFixed(4);

    // 45% forward bias along smooth look/velocity vector -> 244-267m crisp real shadows ahead!
    if (smoothFwdInit) {
      shC.addScaledVector(smoothFwd, R * 0.45);
    }

    // Texel-snap shadow frustum center in light space -> zero shadow shimmer on voxel blocks!
    const texel = (2 * R) / mapW;
    shR.crossVectors(curSunDir, UP);
    if (shR.lengthSq() < 0.01) shR.set(1, 0, 0);
    else shR.normalize();
    shU.crossVectors(shR, curSunDir).normalize();

    const a = Math.round(shC.dot(shR) / texel) * texel;
    const b = Math.round(shC.dot(shU) / texel) * texel;
    const c = shC.dot(curSunDir);
    shC.copy(shR).multiplyScalar(a).addScaledVector(shU, b).addScaledVector(curSunDir, c);

    const sunDist = Math.max(330, R * 1.95);
    sun.position.copy(shC).addScaledVector(curSunDir, sunDist);
    sun.target.position.copy(shC);
    sun.target.updateMatrixWorld();

    // Sync frustum bounds to shader uniforms & world culling contract on the exact rendered frame
    snappedShadowCenter.copy(shC);
    fogU.uShadowCenter.value.copy(shC);
    fogU.uShadowRadius.value = R;
  }

  function update(dt = 0.016, state = {}) {
    const cdt = Math.max(0, Math.min(0.05, Number(dt) || 0.016));

    // Re-apply biome automatically if state.biome switched without explicit applyBiome call
    if (state.biome && state.biome !== curBiome) {
      applyBiome(state.biome, state.qualityCfg || curQualityCfg, state.mats);
    } else if (state.qualityCfg) {
      const sig = qualitySig(state.qualityCfg);
      if (sig !== curQualitySig) {
        curQualityCfg = state.qualityCfg;
        curQualitySig = sig;
        configurePostForQuality(curQualityCfg);
        applyEffectiveResolution();
      }
    }

    if (state.sunDir && state.sunDir.lengthSq() > 1e-6) {
      curSunDir.copy(state.sunDir).normalize();
      fogU.uFogSun.value.copy(curSunDir);
      if (waterMat && waterMat.uniforms?.sunDir) waterMat.uniforms.sunDir.value.copy(curSunDir);
    }

    // Elapsed time for animated water ripples, underwater/cave caustics, and emissive breathing pulse
    const t = state.elapsed !== undefined ? Number(state.elapsed) : (fogU.uRtxTime.value + cdt);
    fogU.uRtxTime.value = t;
    fogU.uCausT.value = t;

    if (!skyMat) findAndUpgradeSky();
    if (waterScanPending) {
      if (state.mats?.water) {
        findAndUpgradeWater(state.mats.water);
      } else if ((waterScanTicks++ % 45) === 0) {
        findAndUpgradeWater();
        if (++waterScanAttempts >= 8) waterScanPending = false;
      }
    }
    if (waterMat && waterMat.uniforms?.uTime) {
      waterMat.uniforms.uTime.value = t;
    }

    // Dynamic ambient fill response (e.g. entering Monaco sea cave / deep shadow canopy)
    if (typeof state.shadowFactor === 'number' && !Number.isNaN(state.shadowFactor)) {
      const targetSf = THREE.MathUtils.clamp(state.shadowFactor, 0, 1);
      smoothShadowFactor += (targetSf - smoothShadowFactor) * Math.min(1, cdt * 6.0);
      if (hemi && !isDeepDark && !isNight) {
        // Slightly deepen ambient fill in tunnels/deep shade while keeping cool bounce legible
        hemi.intensity = baseHemiInt * (0.74 + 0.26 * smoothShadowFactor);
      }
    }

    // Wide texel-snapped directional shadow frustum with smart refresh throttling
    updateShadowFrustum(state.carPos, state.carVel, cdt);

    // Keep sky camera uniform synced for volumetric horizon accuracy
    skyU.camPos.value.copy(camera.position);
  }

  function render(sceneArg, cameraArg) {
    const s = sceneArg || scene;
    const c = cameraArg || camera;
    if (!post.enabled || !post.composer || baseTierIdx === 0) {
      renderer.render(s, c);
      return;
    }
    post.scene = s;
    post.camera = c;
    post.render(curSunDir, curSunCol, isNight || isDeepDark);
  }

  function stepAdaptiveFPS(dt, qualityCfg) {
    if (qualityCfg) {
      const sig = qualitySig(qualityCfg);
      if (sig !== curQualitySig) {
        curQualityCfg = qualityCfg;
        curQualitySig = sig;
        configurePostForQuality(curQualityCfg);
        applyEffectiveResolution();
      }
    }
    const rawDt = Number(dt);
    if (!Number.isFinite(rawDt) || rawDt <= 0.001 || rawDt > 0.25) return getStats();

    const ms = rawDt * 1000;
    emaMs += (ms - emaMs) * 0.08;
    winTime += rawDt;
    winFrames++;

    if (winTime >= 0.5) {
      measuredFps = Math.round(winFrames / winTime);
      winTime = 0;
      winFrames = 0;
    }

    if (typeof window !== 'undefined' && window.__noPerf) return getStats();

    if (cooldown > 0) {
      cooldown -= rawDt;
      return getStats();
    }

    // Hysteresis step-down: only engage when frame time stays above 22.0ms (< ~45 FPS) for 2.4s
    // (prevents launch chunk-streaming bursts from ever needlessly shifting rungs)
    if (emaMs > 22.0) {
      highFpsHold = 0;
      lowFpsHold += rawDt;
      if (lowFpsHold >= 2.4 && adaptLevel < ADAPTIVE_LEVELS.length - 1) {
        adaptLevel++;
        lowFpsHold = 0;
        cooldown = 2.4;
        applyEffectiveResolution();
      }
    } else if (emaMs < 17.5 && adaptLevel > 0) {
      // Hysteresis step-up: recover smoothly after steady >= 57 FPS for 3.5s
      lowFpsHold = 0;
      highFpsHold += rawDt;
      if (highFpsHold >= 3.5) {
        adaptLevel--;
        highFpsHold = 0;
        cooldown = 2.5;
        applyEffectiveResolution();
      }
    } else {
      lowFpsHold = Math.max(0, lowFpsHold - rawDt * 0.5);
      highFpsHold = 0;
    }

    return getStats();
  }

  function resize(w, h, pr) {
    if (Number.isFinite(w) && w > 0) viewW = Math.max(1, w | 0);
    if (Number.isFinite(h) && h > 0) viewH = Math.max(1, h | 0);
    if (Number.isFinite(pr) && pr > 0) basePr = Math.max(0.5, Math.min(2.0, pr));
    else {
      renderer.getDrawingBufferSize(viewSz);
      if (!pr && typeof window !== 'undefined') basePr = Math.min(window.devicePixelRatio || 1, 2);
    }

    const lvl = ADAPTIVE_LEVELS[adaptLevel];
    const minPr = basePr >= 1.0 ? Math.max(1.0, basePr * 0.92) : Math.max(0.5, basePr * 0.92);
    appliedPr = Math.max(minPr, Math.min(2.0, +(basePr * lvl.resScale).toFixed(3)));
    renderer.setPixelRatio(appliedPr);
    renderer.setSize(viewW, viewH, false);
    if (camera.isPerspectiveCamera && viewH > 0) {
      camera.aspect = viewW / viewH;
      camera.updateProjectionMatrix();
    }
    post.resize(viewW, viewH);
  }

  function getStats() {
    const lvl = ADAPTIVE_LEVELS[adaptLevel];
    const effTier = Math.max(0, Math.min(3, baseTierIdx - lvl.tierOffset));
    return {
      fps: measuredFps,
      resScale: lvl.resScale,
      dpr: appliedPr > 0 ? appliedPr : renderer.getPixelRatio(),
      rtxTier: TIER_NAMES[effTier],
      frameMs: +emaMs.toFixed(1),
      shadowRadius: shadowRadiusCur,
      shadowEvery,
      shadowUpdates,
      shadowSkips,
      bloomRes: post._bw && post._bh ? `${post._bw}x${post._bh}` : 'off',
    };
  }

  function dispose() {
    post.dispose();
    if (renderer.shadowMap) {
      renderer.shadowMap.autoUpdate = origShadowAutoUpdate;
    }
    waterMat = null;
    skyMat = null;
    curBiome = null;
    curQualityCfg = null;
  }

  function getShadowBounds() {
    return {
      center: snappedShadowCenter,
      radius: shadowRadiusCur,
      active: !!(sun && sun.castShadow && renderer.shadowMap && renderer.shadowMap.enabled),
    };
  }

  return {
    applyBiome,
    update,
    render,
    stepAdaptiveFPS,
    resize,
    getStats,
    getShadowBounds,
    dispose,
    // Convenience handle for callers that want direct access to internal post/water upgrade
    post,
    upgradeWater: (m) => findAndUpgradeWater(m),
  };
}
