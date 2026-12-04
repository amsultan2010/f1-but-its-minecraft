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
    sunWarm: [0.96, 1.04, 1.10],
    skyBounce: [0.58, 0.92, 1.12],
    groundBounce: [0.025, 0.032, 0.036], // keep cavern rock genuinely dark & shadowy (zero washed-out gray lift)
    hazeCol: 0x061b26,
    hazeAmt: 0.56,
    emissive: 2.35, // radiant electric-cyan sculk/catalysts & warm golden-amber glow-berries
    specBoost: 1.24,
    roadSheen: 0.56, // damp cavern asphalt gleams softly under headlights & bioluminescence
    sunMul: 1.00,
    hemiMul: 0.96,
    exposureMul: 1.00,
    waterDeep: 0x02121a,
    waterMid: 0x063d48,
    waterShallow: 0x108c84,
    waterClarity: 0.88,
    waterFoam: 0.24,
    waterCave: 1,
    waterGlow: 0.68,
    caveCaus: 0.86,
    rays: 0.0,
    flare: 0.0,
    bloomMul: 1.85,
    shaftBoost: 0.0,
    aurora: 0.0,
    caveGlow: 1.0,
  },
  nether: {
    mood: 'nether',
    sunWarm: [1.34, 0.92, 0.72],
    skyBounce: [1.08, 0.70, 0.78], // deep volcanic crimson cavern ambient letting electric-cyan Warped Forest pop
    groundBounce: [0.38, 0.105, 0.024], // blazing golden-orange lava-lake underglow
    hazeCol: 0x5c0e08,
    hazeAmt: 0.54,
    emissive: 1.94, // radiant lava seas, shroomlights, glowstone & soul-fire
    specBoost: 1.08,
    roadSheen: 0.50,
    sunMul: 1.20,
    hemiMul: 0.94,
    exposureMul: 1.04,
    waterDeep: 0x4a1004,
    waterMid: 0x842208,
    waterShallow: 0xc23c0a,
    waterClarity: 0.36,
    waterFoam: 0.15,
    waterCave: 1,
    waterGlow: 1.44,
    caveCaus: 0.0,
    rays: 0.0,
    flare: 0.0,
    bloomMul: 1.54,
    shaftBoost: 0.0,
    aurora: 0.0,
    lavaGlow: 1.0,
  },
  ocean: {
    mood: 'ocean',
    sunWarm: [1.04, 1.12, 1.16], // luminous turquoise sunlight preserving vivid coral colour vibrancy
    skyBounce: [0.72, 1.14, 1.32],
    groundBounce: [0.09, 0.18, 0.20], // bright sunlit sandy seabed bounce
    hazeCol: 0x22c0fc, // radiant tropical underwater turquoise-azure haze
    hazeAmt: 0.58,
    emissive: 1.62, // glowing sea lanterns, sea pickles & coral vibrancy
    specBoost: 1.10,
    roadSheen: 0.48,
    sunMul: 1.30,
    hemiMul: 1.18,
    exposureMul: 1.11,
    waterDeep: 0x084a8a,
    waterMid: 0x14a4ea,
    waterShallow: 0x3ef2ff,
    waterClarity: 0.96,
    waterFoam: 0.74,
    waterCave: 0,
    waterGlow: 0.30,
    caveCaus: 0.0,
    oceanCaus: 1.02, // dancing sunlit caustic ribbons across sandy seabed & coral reefs
    rays: 0.82, // luminous volumetric underwater sunbeams streaming from surface
    flare: 0.0,
    bloomMul: 1.28,
    shaftBoost: 1.25,
    aurora: 0.0,
    oceanSurface: 1.0,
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
    rays: 0.52,
    flare: 0.40,
    bloomMul: 1.08,
    shaftBoost: 1.22,
    aurora: 0.0,
    atmoScatter: 0.26,
    atmoTint: 0xcceaff,
    corona: 0.38,
    skyWisps: 0.38,
    cloudTint: 0xfffdf8,
    cloudShadow: 0x7ca2d4,
    valleyMist: 0.18,
    valleyMistCol: 0xcceaff,
  },
  cherry: {
    mood: 'cherry',
    sunWarm: [1.26, 0.98, 0.88], // radiant pastel peach-pink-gold sunset sunlight on green hills & pink petals
    skyBounce: [0.88, 0.82, 1.26], // soft lavender-rose sunset skylight fill
    groundBounce: [0.15, 0.082, 0.095], // warm sakura blossom-peach bounce
    hazeCol: 0xffc6b8,
    hazeAmt: 0.48,
    emissive: 1.38,
    specBoost: 0.88,
    roadSheen: 0.38,
    sunMul: 1.28,
    hemiMul: 1.18,
    exposureMul: 1.05,
    waterDeep: 0x164c88,
    waterMid: 0x2c86d8,
    waterShallow: 0x66c4f4,
    waterClarity: 0.88,
    waterFoam: 0.68,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.68,
    flare: 0.48,
    bloomMul: 1.18,
    shaftBoost: 1.52,
    aurora: 0.0,
    sunset: 1.0,
    atmoScatter: 0.48,
    atmoTint: 0xffc8b4,
    corona: 0.92,
    skyWisps: 0.56,
    cloudTint: 0xffe4d6,
    cloudShadow: 0xb484b8,
    valleyMist: 0.34,
    valleyMistCol: 0xfac8be,
  },
  arctic: {
    mood: 'arctic',
    sunWarm: [1.22, 1.01, 0.90], // crisp low-sun rose-gold alpenglow keeping snow/ice sparkling bright
    skyBounce: [0.62, 0.88, 1.34], // crisp polar twilight-blue shadow bounce
    groundBounce: [0.095, 0.125, 0.175],
    hazeCol: 0x8ea6d0,
    hazeAmt: 0.34,
    emissive: 1.40,
    specBoost: 1.32, // crisp crystalline specular glints on ice & snow
    roadSheen: 0.48, // frosty crisp icy tarmac sheen
    sunMul: 1.26,
    hemiMul: 1.20,
    exposureMul: 1.03,
    // Tundra dark arctic sea -> cold sapphire -> crisp icy turquoise shallows + Aurora reflection
    waterDeep: 0x072646,
    waterMid: 0x126696,
    waterShallow: 0x52dcf2,
    waterClarity: 0.86,
    waterFoam: 0.82,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.54,
    flare: 0.38,
    bloomMul: 1.12,
    shaftBoost: 1.24,
    aurora: 1.0,
    skyWisps: 0.16,
    cloudTint: 0xffeef0,
    cloudShadow: 0x4c5884,
    valleyMist: 0.24,
    valleyMistCol: 0x94acd2,
  },
  peaks: {
    mood: 'peaks',
    sunWarm: [1.16, 1.06, 0.94], // crisp high-altitude mountain sunlight
    skyBounce: [0.62, 0.88, 1.34], // cobalt zenith alpine bounce
    groundBounce: [0.08, 0.10, 0.13],
    hazeCol: 0xb4ccf4,
    hazeAmt: 0.38, // dreamy cool-blue alpine valley mist making monumental snow-capped peaks glow
    emissive: 1.26,
    specBoost: 1.18, // gleaming snow & glacial ice brilliance
    roadSheen: 0.36,
    sunMul: 1.26,
    hemiMul: 1.14,
    exposureMul: 1.02,
    // Alpine Peaks icy glacial crystal blue
    waterDeep: 0x083b6e,
    waterMid: 0x1290cc,
    waterShallow: 0x4ae4f4,
    waterClarity: 0.92,
    waterFoam: 0.76,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.56,
    flare: 0.42,
    bloomMul: 1.04,
    shaftBoost: 1.22,
    aurora: 0.0,
    atmoScatter: 0.90,
    atmoTint: 0xb8d4fc,
    corona: 0.62,
    skyWisps: 0.62,
    cloudTint: 0xfff4f0,
    cloudShadow: 0x7c98c6,
    valleyMist: 0.46,
    valleyMistCol: 0xb8d2f4,
  },
  badlands: {
    mood: 'badlands',
    sunWarm: [1.26, 1.04, 0.82], // warm golden southwestern sun against crisp blue sky
    skyBounce: [0.66, 0.90, 1.32], // vivid southwestern blue sky contrast in canyon shadows
    groundBounce: [0.18, 0.082, 0.038], // rich terracotta mesa bounce
    hazeCol: 0xbcd4f2,
    hazeAmt: 0.36,
    emissive: 1.28,
    specBoost: 0.82,
    roadSheen: 0.30,
    sunMul: 1.26,
    hemiMul: 1.10,
    exposureMul: 1.03,
    waterDeep: 0x0b3c6c,
    waterMid: 0x167cb8,
    waterShallow: 0x42c2dc,
    waterClarity: 0.88,
    waterFoam: 0.66,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.60,
    flare: 0.44,
    bloomMul: 1.08,
    shaftBoost: 1.36,
    aurora: 0.0,
    atmoScatter: 0.62,
    atmoTint: 0xc8e0fc,
    corona: 0.66,
    skyWisps: 0.64,
    cloudTint: 0xfff6ec,
    cloudShadow: 0x7896c8,
    valleyMist: 0.26,
    valleyMistCol: 0xc2d8f4,
  },
  desert: {
    mood: 'desert',
    sunWarm: [1.20, 1.08, 0.90], // radiant pure golden Arabian desert sun keeping creamy dunes gleaming
    skyBounce: [0.68, 0.92, 1.30],
    groundBounce: [0.17, 0.138, 0.082], // warm creamy-gold Saharan/Arabian sand bounce
    hazeCol: 0xd2e2f2,
    hazeAmt: 0.32,
    emissive: 1.30,
    specBoost: 0.90,
    roadSheen: 0.32,
    sunMul: 1.26,
    hemiMul: 1.11,
    exposureMul: 1.03,
    // Desert oasis luminous crystal turquoise
    waterDeep: 0x064e62,
    waterMid: 0x0ca8b0,
    waterShallow: 0x32f0dc,
    waterClarity: 0.95,
    waterFoam: 0.72,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.58,
    flare: 0.44,
    bloomMul: 1.06,
    shaftBoost: 1.32,
    aurora: 0.0,
    atmoScatter: 0.46,
    atmoTint: 0xdce8f8,
    corona: 0.96,
    skyWisps: 0.16,
    cloudTint: 0xfff8ea,
    cloudShadow: 0x9cb4d4,
    valleyMist: 0.24,
    valleyMistCol: 0xe6dec8,
  },
  taiga: {
    mood: 'taiga',
    sunWarm: [1.26, 1.03, 0.80], // golden cathedral sunbeams slicing towering redwood & spruce groves
    skyBounce: [0.64, 0.90, 1.32], // cool alpine sky bounce in valley shadows
    groundBounce: [0.09, 0.10, 0.052],
    hazeCol: 0xbed6f0,
    hazeAmt: 0.42,
    emissive: 1.34,
    specBoost: 0.86,
    roadSheen: 0.44, // damp Spa-Ardennes tarmac sheen
    sunMul: 1.28,
    hemiMul: 1.18,
    exposureMul: 1.05,
    waterDeep: 0x0b3e5a,
    waterMid: 0x18829e,
    waterShallow: 0x38c4cc,
    waterClarity: 0.86,
    waterFoam: 0.74,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.70,
    flare: 0.46,
    bloomMul: 1.14,
    shaftBoost: 1.50,
    aurora: 0.0,
    atmoScatter: 0.54,
    atmoTint: 0xd0e4fa,
    corona: 0.78,
    skyWisps: 0.54,
    cloudTint: 0xfff4e6,
    cloudShadow: 0x6e8ec0,
    valleyMist: 0.38,
    valleyMistCol: 0xbcd6f0,
  },
  darkforest: {
    mood: 'darkforest',
    sunWarm: [1.22, 1.05, 0.86], // vibrant fairytale sunlight making emerald foliage & scarlet mushrooms pop
    skyBounce: [0.68, 0.94, 1.28],
    groundBounce: [0.075, 0.112, 0.048],
    hazeCol: 0xc6dcf0,
    hazeAmt: 0.38,
    emissive: 1.40,
    specBoost: 0.86,
    roadSheen: 0.40,
    sunMul: 1.26,
    hemiMul: 1.18,
    exposureMul: 1.05,
    waterDeep: 0x0c3a38,
    waterMid: 0x1a7e76,
    waterShallow: 0x38bea8,
    waterClarity: 0.82,
    waterFoam: 0.64,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.64,
    flare: 0.44,
    bloomMul: 1.15,
    shaftBoost: 1.40,
    aurora: 0.0,
    atmoScatter: 0.50,
    atmoTint: 0xd8e8fa,
    corona: 0.52,
    skyWisps: 0.74,
    cloudTint: 0xfff0f2,
    cloudShadow: 0x7e9cc8,
    valleyMist: 0.30,
    valleyMistCol: 0xc6ddf0,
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
    waterClarity: 0.88,
    waterFoam: 0.76,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.60,
    flare: 0.42,
    bloomMul: 1.12,
    shaftBoost: 1.36,
    aurora: 0.0,
    atmoScatter: 0.28,
    atmoTint: 0xc8ecd0,
    corona: 0.38,
    skyWisps: 0.44,
    cloudTint: 0xfffaf0,
    cloudShadow: 0x769ec2,
    valleyMist: 0.34,
    valleyMistCol: 0xc4e8cc,
  },
  meadow: {
    mood: 'meadow',
    sunWarm: [1.25, 1.05, 0.82], // golden cathedral sunbeams slicing towering redwoods & sunlit alpine meadow
    skyBounce: [0.66, 0.93, 1.30], // crisp alpine summer sky
    groundBounce: [0.095, 0.115, 0.052],
    hazeCol: 0xc8e4fc,
    hazeAmt: 0.36,
    emissive: 1.32,
    specBoost: 0.88,
    roadSheen: 0.36,
    sunMul: 1.28,
    hemiMul: 1.16,
    exposureMul: 1.05,
    waterDeep: 0x0a4264,
    waterMid: 0x1690b8,
    waterShallow: 0x38dada,
    waterClarity: 0.92,
    waterFoam: 0.76,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.66,
    flare: 0.46,
    bloomMul: 1.14,
    shaftBoost: 1.48,
    aurora: 0.0,
    atmoScatter: 0.52,
    atmoTint: 0xd2e8fc,
    corona: 0.76,
    skyWisps: 0.52,
    cloudTint: 0xfff8ee,
    cloudShadow: 0x7294c6,
    valleyMist: 0.32,
    valleyMistCol: 0xc8e4fc,
  },
  plains: {
    mood: 'plains',
    sunWarm: [1.20, 1.06, 0.86], // golden wildflower meadow radiance under expansive sunlit sky
    skyBounce: [0.68, 0.94, 1.30],
    groundBounce: [0.095, 0.112, 0.052], // lush sunlit wildflower grass bounce
    hazeCol: 0xd4ecfc,
    hazeAmt: 0.34,
    emissive: 1.28,
    specBoost: 0.84,
    roadSheen: 0.34,
    sunMul: 1.26,
    hemiMul: 1.16,
    exposureMul: 1.04,
    waterDeep: 0x10465e,
    waterMid: 0x1e8ea8,
    waterShallow: 0x42d2cc,
    waterClarity: 0.88,
    waterFoam: 0.72,
    waterCave: 0,
    waterGlow: 0,
    caveCaus: 0,
    rays: 0.56,
    flare: 0.40,
    bloomMul: 1.06,
    shaftBoost: 1.24,
    aurora: 0.0,
    atmoScatter: 0.56,
    atmoTint: 0xdaf0ff,
    corona: 0.54,
    skyWisps: 0.86,
    cloudTint: 0xfffcf6,
    cloudShadow: 0x7898c8,
    valleyMist: 0.22,
    valleyMistCol: 0xd4eafc,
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
  let isVaulted = false;
  let baseHemiInt = 1.0;
  let baseShadowRadius = 42;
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
  let shadowRadiusCur = 42;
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
    if (u.zen) u.zen.value.setHex(isDeepDark ? 0x010408 : (curBiome.zenith ?? 0x246ad6));
    if (u.hor) u.hor.value.setHex(isDeepDark ? 0x04141e : (curBiome.horizon ?? 0xd0e4f6));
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
    if (u.uWaterSunset) u.uWaterSunset.value = p.sunset ?? 0;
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

  function syncShadowState(qualityCfg) {
    const q = qualityCfg || curQualityCfg;
    const wantShadows = q ? (q.shadows > 0 || (q.shadows === undefined && q.shadow !== 0)) : true;
    const useShadows = wantShadows && !isVaulted;
    if (sun) sun.castShadow = useShadows;
    if (renderer.shadowMap) {
      renderer.shadowMap.enabled = useShadows;
      if (!useShadows) {
        renderer.shadowMap.autoUpdate = false;
        renderer.shadowMap.needsUpdate = false;
      }
    }
    if (!useShadows) {
      fogU.uShadowRadius.value = 0;
    } else {
      fogU.uShadowRadius.value = shadowRadiusCur;
      shadowForceFrames = Math.max(shadowForceFrames, 3);
    }
  }

  function configurePostForQuality(qualityCfg) {
    const tier = resolveQualityTier(qualityCfg);
    baseTierIdx = tier;
    const postQ = qualityCfg && typeof qualityCfg.postQ === 'number'
      ? qualityCfg.postQ
      : (tier >= 3 ? 2 : tier >= 2 ? 1 : 0);
    const msaaRaw = qualityCfg && typeof qualityCfg.msaa === 'number'
      ? qualityCfg.msaa
      : (tier >= 3 ? 2 : tier >= 2 ? 2 : 0);
    // Avoid 4x MSAA full-screen HalfFloat FBO resolve overhead on high-DPR Retina displays
    const curPr = renderer.getPixelRatio ? renderer.getPixelRatio() : basePr;
    const msaa = curPr >= 1.5 ? 0 : Math.min(2, msaaRaw);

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

    // Tight crisp directional shadow frustum (±42m) around the car + seamless RTX_FAR_SHADOW horizon blend
    // Culls 65%+ of shadow-pass meshes while keeping shadows even sharper right around the F1 car!
    const shTier = qualityCfg && typeof qualityCfg.shadow === 'number' ? qualityCfg.shadow : tier;
    baseShadowRadius = shTier >= 3 ? (tier >= 3 ? 44 : 42) : shTier === 2 ? 36 : 28;
    shadowRadiusCur = baseShadowRadius;
    syncShadowState(qualityCfg);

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
    isVaulted = isDeepDark || key === 'nether';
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
        const fillLerp = key === 'cherry' ? 0.08 : (key === 'arctic' ? 0.12 : 0.20);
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
    const fogSunMul = isDeepDark ? 0.06 : (curBiome.underwater ? 0.96 : (isNight ? 0.26 : 0.80));
    fogU.uFogSunCol.value.copy(curSunCol).multiplyScalar(fogSunMul);
    fogU.uFogBase.value = curBiome.base ?? 64;
    fogU.uFogHazeCol.value.setHex(p.hazeCol);
    fogU.uFogHazeAmt.value = p.hazeAmt;
    if (fogU.uValleyMist) fogU.uValleyMist.value = (isDeepDark || isNight || curBiome.underwater) ? 0 : (p.valleyMist ?? 0);
    if (fogU.uValleyMistCol) fogU.uValleyMistCol.value.setHex(p.valleyMistCol ?? p.hazeCol ?? 0xcce4ff);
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

    // Sync skyU cleanly so sky, Aurora Borealis, Suzuka Sunset, Alpine Mist, SunShafts & reflection probes stay cohesive
    skyU.sunDir.value.copy(curSunDir);
    skyU.sunCol.value.copy(curSunCol);
    if (skyU.uAurora) skyU.uAurora.value = p.aurora ?? 0;
    if (skyU.uShaftBoost) skyU.uShaftBoost.value = p.shaftBoost ?? 1.0;
    if (skyU.uSunset) skyU.uSunset.value = p.sunset ?? 0;
    if (skyU.uAtmoScatter) skyU.uAtmoScatter.value = p.atmoScatter ?? 0;
    if (skyU.uAtmoTint) skyU.uAtmoTint.value.setHex(p.atmoTint ?? p.hazeCol ?? 0xcce2ff);
    if (skyU.uCorona) skyU.uCorona.value = p.corona ?? 0;
    if (skyU.uSkyWisps) skyU.uSkyWisps.value = p.skyWisps ?? 0;
    if (skyU.uCloudTint) skyU.uCloudTint.value.setHex(p.cloudTint ?? 0xfffaf2);
    if (skyU.uCloudShadow) skyU.uCloudShadow.value.setHex(p.cloudShadow ?? 0x7c9ac8);
    if (skyU.uLavaGlow) skyU.uLavaGlow.value = p.lavaGlow ?? 0;
    if (skyU.uOceanSurface) skyU.uOceanSurface.value = p.oceanSurface ?? 0;
    if (skyU.uCaveGlow) skyU.uCaveGlow.value = p.caveGlow ?? 0;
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
    const projChanged = SCAM.right !== R || SCAM.far < Math.max(320, R * 6.0);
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
      SCAM.far = Math.max(320, R * 6.0);
      SCAM.updateProjectionMatrix();
    }
    // Scale normalBias cleanly with tight ±42m frustum -> razor-crisp car shadows, zero acne
    sun.shadow.bias = -0.00022;
    sun.shadow.normalBias = +(0.030 * (R / 44)).toFixed(4);

    // 38% forward bias along smooth look/velocity vector -> crisp shadows ahead + seamless far-shadow fade
    if (smoothFwdInit) {
      shC.addScaledVector(smoothFwd, R * 0.38);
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

    const sunDist = Math.max(155, R * 3.1);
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
