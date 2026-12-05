import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { inject } from '@vercel/analytics';
import * as fx from './fx.js';
const { fogU, fogPatch, skyU, EnvProbe } = fx;
import { createRTXSystem } from './rtx.js';
import { ERAS, ERA_ORDER, PHYS, BIOMES, BIOME_ORDER, TRACK_WIDTH, SPLASHES } from './data.js';
import { World, makeBlockTexture, makeBlockMaterial, makePbrTexture, makePbrBlockMaterial, makeWaterMaterial, sharedUniforms } from './world.js';
import * as car2 from './car2.js';
const { buildCar, carLightU } = car2;
import { Vehicle } from './physics.js';
import { Audio } from './audio.js';
import { TilePool } from './tilepool.js';
import { computeRacingLine, racingPhases, racingLineMesh } from './racingline.js';
import TRACKS from './tracks.json';
import ATLAS from '../atlas.json';
import { clamp, lerp } from './noise.js';

const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem('pixelprix.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('pixelprix.' + k, JSON.stringify(v)); } catch { /* ignore */ } },
};
for (const k of BIOME_ORDER) BIOMES[k].key = k;
const A = ATLAS;

// ---------------------------------------------------------------- settings
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const isPhone = isTouch && Math.min(window.screen.width, window.screen.height) < 820;
const DPR = window.devicePixelRatio || 1;
const QUALITY = [
  // Low: ultra-fast direct render, no post-processing, lightweight shadows
  { key: 'low', name: 'Low', pr: isTouch ? Math.min(DPR, 1.0) : 1, range: 420, detail: 0.72, shadow: 1, clouds: false, particles: false, dist: 0, resScale: 1, budget: 3, probe: false, pbr: false, ao: false, vox: 1, msaa: 0, postQ: 0, fx: null },
  // Medium: Vibrant BSL/Complementary Minecraft Shaders direct render (60-120fps)
  { key: 'medium', name: 'Medium', pr: Math.min(DPR, 1.25), range: 620, detail: 0.86, shadow: 2, clouds: true, particles: true, dist: 1, resScale: 2, budget: 4, probe: false, pbr: true, ao: false, vox: 1, msaa: 0, postQ: 0, fx: { bloom: 0, rays: 0, sharp: 0, aoAmt: 0, bump: 0.65, env: 0.50 } },
  // High: full Luminous RTX Shaders + bloom + sun god rays + crisp 2048 shadows + 850m horizon (DPR <= 1.5, skip FBO MSAA on Retina)
  { key: 'high', name: 'High', pr: Math.min(DPR, 1.5), range: 850, detail: 0.94, shadow: 3, clouds: true, particles: true, dist: 2, resScale: 2, budget: 5, probe: false, pbr: true, ao: false, vox: 1, msaa: DPR >= 1.4 ? 0 : 2, postQ: 1, fx: { bloom: 0.22, rays: 0.36, sharp: 0.3, aoAmt: 0.75, bump: 0.75, env: 0.54 } },
  // Ultra: massive 1100m vista draw distance + full shaders + high-detail voxel flora (DPR <= 1.5 for rock-solid 60 FPS on Retina)
  { key: 'ultra', name: 'Ultra', pr: Math.min(DPR, 1.5), range: 1100, detail: 1.0, shadow: 3, clouds: true, particles: true, dist: 3, resScale: 3, budget: 6, probe: false, pbr: true, ao: true, vox: 2, msaa: DPR >= 1.4 ? 0 : 2, postQ: 2, fx: { bloom: 0.26, rays: 0.42, sharp: 0.34, aoAmt: 0.85, bump: 0.85, env: 0.58 } },
];
const SHADOW_SIZES = [0, 512, 1024, 2048];
const SHADOW_LABELS = ['Off', 'Low', 'Medium', 'High'];
const DIST_RANGES = [420, 620, 850, 1100];
const DIST_LABELS = ['420m · Near', '620m · Normal', '850m · Far', '1100m · Ultra'];
const RES_SCALES = [0.5, 0.75, 1.0, Math.min(DPR, 1.5)];
const RES_LABELS = ['50%', '75%', '100%', 'Native'];
const CAMS = ['Pro Chase', 'Low Action', 'TV Pod', 'Cockpit', 'Nose', 'Scenic Chase', 'Heli', 'TV Broadcast'];
const isChaseCam = (cm) => cm === 0 || cm === 1 || cm === 5;
const isOnboardCam = (cm) => cm >= 2 && cm <= 4;
const canOrbitCam = (cm) => isChaseCam(cm) || cm === 6;

const defaultQ = isTouch ? 0 : 2;
const savedQ = clamp(store.get('q4', defaultQ), 0, QUALITY.length - 1);
const savedCamRaw = Number(store.get('cam', 0));
const savedCam = Number.isFinite(savedCamRaw) ? clamp(Math.floor(savedCamRaw), 0, CAMS.length - 1) : 0;
const settings = {
  tc: store.get('tc', 1), abs: store.get('abs', true), steer: store.get('steer', true),
  cam: savedCam, walls: store.get('walls', true), vol: store.get('vol', 0.8),
  line: store.get('line', true), q: savedQ, sound: store.get('sound', true), units: store.get('units', 'kmh'),
  shadows: clamp(store.get('shadows', QUALITY[savedQ].shadow), 0, 3),
  clouds: store.get('clouds', QUALITY[savedQ].clouds),
  particles: store.get('particles', QUALITY[savedQ].particles),
  dist: clamp(store.get('dist', QUALITY[savedQ].dist), 0, 3),
  resScale: clamp(store.get('resScale', QUALITY[savedQ].resScale), 0, 3),
  fps: store.get('fps', false),
  ghost: store.get('ghost', true),
  adaptiveFps: store.get('adaptiveFps', true),
};
function applyPreset(idx) {
  const q = clamp(idx, 0, QUALITY.length - 1);
  const Q = QUALITY[q];
  settings.q = q; settings.shadows = Q.shadow; settings.clouds = Q.clouds;
  settings.particles = Q.particles; settings.dist = Q.dist; settings.resScale = Q.resScale;
  store.set('q4', q); store.set('shadows', settings.shadows); store.set('clouds', settings.clouds);
  store.set('particles', settings.particles); store.set('dist', settings.dist); store.set('resScale', settings.resScale);
}
function getBaseDPR() {
  const Q = QUALITY[settings.q];
  return settings.resScale === 3
    ? Math.min(DPR, 1.5)
    : Math.max(0.5, Math.min(Q.pr, 1.5) * RES_SCALES[settings.resScale]);
}
// Reusable quality config object (zero per-frame GC allocations in frame())
const _qCfg = {};
function getQualityCfg() {
  const Q = QUALITY[settings.q];
  _qCfg.key = Q.key; _qCfg.name = Q.name; _qCfg.pr = Q.pr; _qCfg.range = Q.range;
  _qCfg.detail = Q.detail; _qCfg.shadow = settings.shadows; _qCfg.shadows = SHADOW_SIZES[settings.shadows] || 0;
  _qCfg.clouds = settings.clouds; _qCfg.particles = settings.particles; _qCfg.dist = settings.dist;
  _qCfg.resScale = settings.resScale; _qCfg.budget = Q.budget; _qCfg.probe = Q.probe;
  _qCfg.pbr = Q.pbr; _qCfg.ao = Q.ao; _qCfg.vox = Q.vox; _qCfg.msaa = Q.msaa;
  _qCfg.postQ = Q.postQ; _qCfg.fx = Q.fx; _qCfg.baseDpr = getBaseDPR(); _qCfg.minResScale = 0.85;
  return _qCfg;
}
function getRenderRange() { return DIST_RANGES[settings.dist] || QUALITY[settings.q].range; }

// ---------------------------------------------------------------- renderer
const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// Detect slow/software WebGL renderers (e.g. SwiftShader/llvmpipe) so initial startup is snappy
const isSlowGpu = (() => {
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : String(gl.getParameter(gl.RENDERER) || '');
    return /swiftshader|llvmpipe|software|microsoft basic|subzero/i.test(name);
  } catch { return false; }
})();
if (isSlowGpu && store.get('q4', null) === null) {
  settings.q = 1; settings.shadows = 1; settings.dist = 0; settings.resScale = 1;
}
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 2200);
let probe = null;

// Phones always play in landscape: when the phone is held upright the whole app is turned 90°.
const appEl = $('app');
const view = { w: window.innerWidth, h: window.innerHeight, rot: false };
function layout() {
  const iw = window.innerWidth, ih = window.innerHeight;
  view.rot = isTouch && ih > iw;
  view.w = view.rot ? ih : iw; view.h = view.rot ? iw : ih;
  const st = document.documentElement.style;
  st.setProperty('--vw', iw + 'px'); st.setProperty('--aw', view.w + 'px'); st.setProperty('--ah', view.h + 'px');
  appEl.classList.toggle('rot', view.rot);
  appEl.style.width = view.w + 'px'; appEl.style.height = view.h + 'px';
  document.documentElement.classList.toggle('short', view.h < 500);
}
// pointer position in the app's own (possibly rotated) frame
const appX = (e) => (view.rot ? e.clientY : e.clientX);

// ---------------------------------------------------------------- lights & sky
const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
const SCAM = sun.shadow.camera; SCAM.left = -42; SCAM.right = 42; SCAM.top = 42; SCAM.bottom = -42; SCAM.near = 25; SCAM.far = 420;
sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.035;
scene.add(sun, sun.target);
const rtx = createRTXSystem({ renderer, scene, camera, sun, hemi });
function resize() {
  layout();
  const basePr = getBaseDPR();
  renderer.setPixelRatio(basePr);
  renderer.setSize(view.w, view.h, false);
  camera.aspect = view.w / view.h;
  camera.updateProjectionMatrix();
  rtx.resize(view.w, view.h, basePr);
}
window.addEventListener('resize', resize);
const sky = makeShaderSky();
scene.add(sky);
const sunShafts = typeof fx.createSunShafts === 'function' ? fx.createSunShafts() : null;
if (sunShafts) scene.add(sunShafts.mesh);

// Forward-only headlamp SpotLight (rakes strictly onto asphalt & kerbs ahead of nose — clear at 300 km/h in dark caves!)
const carHeadLight = new THREE.SpotLight(0xfff5e4, 0, 96, Math.PI * 0.27, 0.68, 1.22);
const carHeadTarget = new THREE.Object3D();
carHeadLight.target = carHeadTarget;
// Subtle localized rear rain/brake light glow strictly behind the diffuser
const carTailLight = new THREE.PointLight(0xff2414, 0, 7.5, 2.0);
// Tight localized car/road illumination halo in dark caves & nether (keeps walls/ceilings dark & moody)
const carCaveBounce = new THREE.PointLight(0x42d8f0, 0, 17, 1.65);
scene.add(carHeadLight, carHeadTarget, carTailLight, carCaveBounce);

function makeShaderSky() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1850, 40, 20), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }',
    fragmentShader: `uniform vec3 zen, hor, sunDir, sunCol, camPos; uniform float cover, time, night; varying vec3 vD;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec3 d = normalize(vD);
        float y = d.y;
        vec3 sd = normalize(sunDir);
        float mu = max(dot(d, sd), 0.0);
        // Vibrant Minecraft Shaders sky gradient + warm horizon scatter
        vec3 c = mix(hor, zen, pow(clamp(y, 0.0, 1.0), 0.46));
        float horBand = exp(-max(y, 0.0) * 7.5);
        c = mix(c, hor * 1.12 + sunCol * 0.14 * (1.0 - night), horBand * 0.62);
        c += sunCol * (pow(mu, 4.0) * 0.22 + pow(mu, 24.0) * 0.45) * (1.0 - night);
        if (y < 0.0) c = mix(hor * 0.94, hor * 0.56, clamp(-y * 3.2, 0.0, 1.0));
        // Crisp blocky Minecraft sun / moon disc projected onto sunDir tangent plane
        vec3 refUp = abs(sd.y) > 0.96 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
        vec3 sR = normalize(cross(refUp, sd));
        vec3 sU = cross(sd, sR);
        float dDot = dot(d, sd);
        if (dDot > 0.0) {
          vec2 uv = vec2(dot(d, sR), dot(d, sU)) / dDot;
          float sq = max(abs(uv.x), abs(uv.y));
          if (night < 0.5) {
            float halo = exp(-sq * 8.5) * 0.65;
            float rim = 1.0 - smoothstep(0.064, 0.072, sq);
            float core = 1.0 - smoothstep(0.044, 0.050, sq);
            c += sunCol * halo + mix(sunCol * 2.2, vec3(1.0, 0.99, 0.94) * 5.5, core) * rim;
          } else {
            float moonRim = 1.0 - smoothstep(0.052, 0.058, sq);
            float moonCore = 1.0 - smoothstep(0.036, 0.042, sq);
            c += mix(vec3(0.75, 0.82, 0.95) * 0.9, vec3(1.0, 0.98, 0.92) * 1.8, moonCore) * moonRim;
          }
        }
        // Subtle blocky pixel stars & nether/deepdark glow when night > 0.5
        if (night > 0.5) {
          if (night > 1.5) {
            // Deep Dark cavern dome: moody obsidian-teal gradient + glowing sculk mist veins
            c = mix(vec3(0.012, 0.024, 0.036), vec3(0.02, 0.07, 0.09), exp(-abs(y) * 3.8));
            float vein = smoothstep(0.62, 0.92, sin(d.x * 11.0 + time * 0.15) * cos(d.z * 11.0 - time * 0.12));
            c += vec3(0.03, 0.28, 0.30) * vein * smoothstep(0.05, 0.6, abs(y)) * 0.45;
          } else {
            c += vec3(0.52, 0.09, 0.02) * exp(-abs(y) * 4.2) * 0.62;
            if (y > 0.08) {
              vec2 sg = floor(d.xz / (y + 0.12) * 34.0);
              float st = step(0.993, h21(sg));
              float tw = 0.65 + 0.35 * sin(time * 2.4 + h21(sg + 7.1) * 6.283);
              c += vec3(1.0, 0.94, 0.85) * st * tw * smoothstep(0.08, 0.25, y) * 0.9;
            }
          }
        }
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  m.renderOrder = -10; m.frustumCulled = false;
  return m;
}

// Drifting blocky Minecraft cloud layer (single-draw-call InstancedMesh, zero per-frame allocations)
const cloudLayer = (() => {
  const N = 135, SPAN = 1560, HALF = SPAN * 0.5;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const uniforms = {
    uTop: { value: new THREE.Color(0xffffff) },
    uSide: { value: new THREE.Color(0xe6eef8) },
    uBot: { value: new THREE.Color(0xb8c8dc) },
    uSunDir: skyU.sunDir,
    uFogCol: { value: new THREE.Color(0xcfe2f4) },
    uCam: { value: new THREE.Vector3() },
    uAlpha: { value: 0.88 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, fog: false,
    vertexShader: `varying vec3 vN; varying vec3 vW;
      void main(){
        vN = normalize(mat3(instanceMatrix) * normal);
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `uniform vec3 uTop, uSide, uBot, uSunDir, uFogCol, uCam; uniform float uAlpha;
      varying vec3 vN; varying vec3 vW;
      void main(){
        vec3 col = vN.y > 0.5 ? uTop : (vN.y < -0.5 ? uBot : mix(uSide, uTop, max(dot(vN, normalize(uSunDir)), 0.0) * 0.45));
        float d = length(vW.xz - uCam.xz);
        float fade = 1.0 - smoothstep(420.0, 760.0, d);
        col = mix(uFogCol, col, 0.35 + 0.65 * fade);
        gl_FragColor = vec4(col, uAlpha * fade);
      }`,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, N);
  mesh.frustumCulled = false;
  mesh.renderOrder = -5;
  // deterministic blocky cloud layout
  const cx = new Float32Array(N), cz = new Float32Array(N), cy = new Float32Array(N);
  const sx = new Float32Array(N), sy = new Float32Array(N), sz = new Float32Array(N);
  let seed = 1337;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < N; i++) {
    cx[i] = (rnd() - 0.5) * SPAN;
    cz[i] = (rnd() - 0.5) * SPAN;
    cy[i] = (rnd() - 0.5) * 6.0;
    // quantized to 4m Minecraft cloud block grid
    sx[i] = (5 + Math.floor(rnd() * 10)) * 4;
    sz[i] = (4 + Math.floor(rnd() * 9)) * 4;
    sy[i] = 4.5 + Math.floor(rnd() * 2) * 2.0;
  }
  const m4 = new THREE.Matrix4(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), quat = new THREE.Quaternion();
  let alt = 155, activeCount = N, lastUpd = -99, lastCamX = 1e9, lastCamZ = 1e9;
  return {
    mesh,
    uniforms,
    configure(B, enabled) {
      const show = !!enabled && !B.underwater && !B.night && (B.clouds || 0) > 0.01;
      mesh.visible = show;
      if (!show) return;
      alt = (B.base || 64) + 92;
      activeCount = Math.max(18, Math.min(N, Math.round(N * clamp((B.clouds || 0.35) * 1.45, 0.25, 1.0))));
      mesh.count = activeCount;
      const st = B.style || B.key;
      if (st === 'cherry') {
        uniforms.uTop.value.setHex(0xfff6fa); uniforms.uSide.value.setHex(0xf8dce8); uniforms.uBot.value.setHex(0xdcb8cc);
      } else if (st === 'badlands' || st === 'desert') {
        uniforms.uTop.value.setHex(0xfff7ea); uniforms.uSide.value.setHex(0xf4dec4); uniforms.uBot.value.setHex(0xcfb298);
      } else if (st === 'arctic') {
        uniforms.uTop.value.setHex(0xfff4f0); uniforms.uSide.value.setHex(0xe2e4f0); uniforms.uBot.value.setHex(0xb8c0d8);
      } else {
        uniforms.uTop.value.setHex(0xffffff); uniforms.uSide.value.setHex(0xe8f0fa); uniforms.uBot.value.setHex(0xb5c6dc);
      }
      uniforms.uFogCol.value.setHex(B.fogColor ?? B.horizon);
      uniforms.uAlpha.value = clamp(0.76 + (B.clouds || 0.3) * 0.2, 0.78, 0.94);
    },
    update(t, camX, camZ) {
      if (!mesh.visible) return;
      uniforms.uCam.value.set(camX, alt, camZ);
      // Clouds drift slowly (2.4 m/s across 1560m): throttle instance matrix rebuilds to ~20 Hz
      if (t - lastUpd < 0.05 && Math.abs(camX - lastCamX) < 12 && Math.abs(camZ - lastCamZ) < 12) return;
      lastUpd = t; lastCamX = camX; lastCamZ = camZ;
      const driftX = t * 2.4, driftZ = t * 0.7;
      for (let i = 0; i < activeCount; i++) {
        let x = cx[i] + driftX - camX;
        let z = cz[i] + driftZ - camZ;
        x = ((x + HALF) % SPAN + SPAN) % SPAN - HALF + camX;
        z = ((z + HALF) % SPAN + SPAN) % SPAN - HALF + camZ;
        pos.set(x, alt + cy[i], z);
        scl.set(sx[i], sy[i], sz[i]);
        m4.compose(pos, quat, scl);
        mesh.setMatrixAt(i, m4);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
})();
scene.add(cloudLayer.mesh);
// the underside of the sea surface (only on the sea-floor track): rippling light, brightest overhead
const seaTop = new THREE.Mesh(new THREE.PlaneGeometry(3400, 3400, 1, 1), new THREE.ShaderMaterial({
  uniforms: { t: { value: 0 }, fogC: { value: new THREE.Color() }, dens: { value: 0.005 } },
  transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
  vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform float t, dens; uniform vec3 fogC; varying vec3 vW;
    float n(vec2 p){ return sin(p.x) * sin(p.y); }
    void main(){
      vec2 p = vW.xz * 0.08;
      float r = n(p + vec2(t * 0.4, t * 0.25)) * 0.5 + n(p * 2.3 - vec2(t * 0.6, -t * 0.3)) * 0.3 + n(p * 5.1 + t) * 0.2;
      float d = length(vW - cameraPosition);
      float window = exp(-pow(length(vW.xz - cameraPosition.xz) / 105.0, 2.0));
      vec3 c = mix(vec3(0.18, 0.74, 0.88), vec3(0.88, 1.0, 1.0), 0.5 + 0.5 * r) * (0.82 + 0.95 * window);
      c = mix(c, fogC, 1.0 - exp(-d * dens * 0.75));
      gl_FragColor = vec4(c, 0.88);
    }`,
}));
seaTop.rotation.x = -Math.PI / 2; seaTop.visible = false; seaTop.renderOrder = -1;
scene.add(seaTop);
scene.fog = new THREE.FogExp2(0xffffff, 0.0015);
const sunDir = new THREE.Vector3();
const sunCol = new THREE.Color();
let curBiome = null;

const DAY_SKY_TINT = new THREE.Color(0xa6d0ff);
const DAY_GND_TINT = new THREE.Color(0x6e8268);
const isDeepDark = (B) => !!(B && (B.style === 'deepdark' || B.key === 'jeddah' || B.cave));

function applyBiomeLook(B) {
  curBiome = B;
  const deepDark = isDeepDark(B);
  const el = THREE.MathUtils.degToRad(B.sunElev ?? (deepDark ? 36 : 32));
  const az = THREE.MathUtils.degToRad(B.sunAz ?? 200);
  sunDir.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).normalize();
  sunCol.setHex(deepDark ? (B.sunColor ?? 0x32d6dc) : B.sunColor);
  skyU.zen.value.setHex(deepDark ? (B.zenith ?? 0x050b12) : B.zenith);
  skyU.hor.value.setHex(deepDark ? (B.horizon ?? 0x0a1c24) : B.horizon);
  skyU.sunDir.value.copy(sunDir);
  skyU.sunCol.value.copy(sunCol);
  skyU.cover.value = deepDark ? 0 : B.clouds;
  skyU.night.value = deepDark ? 2 : (B.night ? 1 : 0);
  scene.fog.color.setHex(deepDark ? (B.fogColor ?? 0x07151c) : (B.fogColor ?? B.horizon));
  seaTop.visible = !!B.underwater; seaTop.position.y = (B.water ?? 72) + 0.14; seaTop.material.uniforms.fogC.value.copy(scene.fog.color); seaTop.material.uniforms.dens.value = B.fogDensity;
  fogU.uCaus.value = B.underwater ? 0.42 : 0; fogU.uCausTop.value = B.water;
  fogU.uFogSun.value.copy(sunDir);
  fogU.uFogSunCol.value.copy(sunCol).multiplyScalar(deepDark ? 0.35 : (B.night ? 0 : 0.72));
  fogU.uFogBase.value = B.base;
  if (deepDark) {
    hemi.color.setHex(B.hemi?.[0] ?? 0x1b7c8a);
    hemi.groundColor.setHex(B.hemi?.[1] ?? 0x0a1a22);
  } else if (B.night || B.underwater) {
    hemi.color.setHex(B.hemi[0]); hemi.groundColor.setHex(B.hemi[1]);
  } else {
    // Luminous BSL/Complementary sky bounce: cool azure fill lifts shadowed hills & cliffs without washing out contrast
    hemi.color.setHex(B.hemi[0]).lerp(DAY_SKY_TINT, 0.22);
    hemi.groundColor.setHex(B.hemi[1]).lerp(DAY_GND_TINT, 0.14);
  }
  sun.color.copy(sunCol);
  const shSize = SHADOW_SIZES[settings.shadows] || 0;
  const wantShadow = shSize > 0 && !deepDark && B.style !== 'nether';
  sun.castShadow = wantShadow;
  renderer.shadowMap.enabled = wantShadow;
  renderer.shadowMap.autoUpdate = wantShadow;
  applyFogDensity();
  applyLightLevels();
  buildSkyEnv();
  cloudLayer.configure(B, settings.clouds && !deepDark);
  audio.setBiome?.(B);
  if (mats) {
    const w = mats.water.uniforms;
    w.zen.value.setHex(deepDark ? 0x050e16 : B.zenith); w.hor.value.setHex(deepDark ? 0x0b222c : B.horizon);
    w.sunDir.value.copy(sunDir); w.sunCol.value.copy(sunCol);
    w.deep.value.setHex({ jungle: 0x0f3b2c, desert: 0x0e5a5a, shore: 0x08788c, plains: 0x2a4a44, darkforest: 0x1f3a30, cherry: 0x2a5a6a, peaks: 0x14506e, badlands: 0x3a5a5a, meadow: 0x1e4a5a, deepdark: 0x041e28 }[B.style || B.key] ?? 0x0b3550);
    w.cover.value = deepDark ? 0 : B.clouds;
  }
  rtx.applyBiome(B, getQualityCfg(), mats);
}
function applyFogDensity() {
  if (!curBiome) return;
  // Smooth aerial-perspective fog scaled cleanly to the huge 420m..1100m render distance
  const range = getRenderRange();
  const distScale = clamp(480 / range, 0.36, 1.05);
  const pbrMul = QUALITY[settings.q].pbr ? 0.50 : 0.78;
  const baseDens = curBiome.underwater ? curBiome.fogDensity * 0.85 : curBiome.fogDensity;
  scene.fog.density = baseDens * pbrMul * distScale;
}

// Grounded per-frame world lighting for the F1 car (zero perpetual studio glow!)
let carOccSmooth = 0;
let carEnvCur = 0.36;
const carOccSample = {};
function sampleCarSunOcclusion(px, py, pz, inTunnel, deepDark) {
  if (inTunnel) return 1.0;
  if (deepDark) {
    const o = world?.sunOcclusion?.(px, py, pz, sunDir);
    return typeof o === 'number' ? clamp(Math.max(o, 0.82), 0, 1) : 0.92;
  }
  if (curBiome?.night) return 0.85;
  if (typeof world?.sunOcclusion === 'function') {
    const o = world.sunOcclusion(px, py, pz, sunDir);
    if (typeof o === 'number' && !Number.isNaN(o)) return clamp(o, 0, 1);
  }
  if (!world) return 0;
  if (typeof world.ceiling === 'function' && world.ceiling(px, pz) != null) return 0.96;
  // Fast 3-step terrain height raymarch along sunDir fallback for hill/cliff shadows
  const stepD = [14, 34, 68];
  for (let i = 0; i < 3; i++) {
    const d = stepD[i];
    const h = world.surface(px + sunDir.x * d, pz + sunDir.z * d, carOccSample).y;
    if (h > py + sunDir.y * d + 0.6) return 0.84;
  }
  return 0;
}

function applyGroundedCarLighting(occ = carOccSmooth, inTunnel = false) {
  const B = curBiome; if (!B) return;
  const deepDark = isDeepDark(B);
  const st = B.style || B.key;
  const isNether = st === 'nether';
  const isOcean = !!B.underwater || st === 'ocean';
  const night = !!B.night && !deepDark && !isNether;
  const curS = world?.track?.hint ?? lap.curS ?? 0;

  let envMul, shadowFactor, lightScale, ambientTint = null, groundBounce = null;
  if (deepDark) {
    // Jeddah dark cave (Deep Dark sculk cyan vs Lush Caves golden glow-berry): moody cavern lighting with crisp car livery legibility
    const cz = typeof world?.caveZone === 'function' ? world.caveZone(curS) : 'deepdark';
    const isLush = cz === 'lush';
    envMul = lerp(0.17, 0.13, clamp(occ, 0, 1));
    shadowFactor = 0.58;
    lightScale = lerp(0.84, 0.76, clamp(occ, 0, 1));
    ambientTint = isLush ? 0xecc470 : 0x58cce4;
    groundBounce = isLush ? 0x5c8a42 : 0x187e96;
  } else if (inTunnel) {
    envMul = 0.08;
    shadowFactor = 0.28;
    lightScale = 0.48;
    ambientTint = 0x566a82;
    groundBounce = 0x3a4858;
  } else if (isNether) {
    // Las Vegas real Minecraft Nether: warm crimson-amber firelight bounce (or cyan glow in Warped Forest)
    const nz = typeof world?.netherZone === 'function' ? world.netherZone(curS) : 'crimson';
    envMul = 0.15;
    shadowFactor = 0.56;
    lightScale = 0.72;
    if (nz === 'warped') {
      ambientTint = 0x5ccac2;
      groundBounce = 0x2ca89e;
    } else if (nz === 'soul') {
      ambientTint = 0xb88464;
      groundBounce = 0x4ac8e8;
    } else if (nz === 'basalt') {
      ambientTint = 0xc8744c;
      groundBounce = 0xd85c20;
    } else {
      ambientTint = 0xdc7848;
      groundBounce = 0xf06e24;
    }
  } else if (night) {
    envMul = 0.11;
    shadowFactor = 0.40;
    lightScale = 0.60;
    ambientTint = 0x9c563c;
    groundBounce = 0x663826;
  } else if (isOcean) {
    // Miami real Minecraft Ocean: bright sunlit turquoise-aqua underwater bounce + overhead sunbeams
    const oz = typeof world?.oceanZone === 'function' ? world.oceanZone(curS) : 'coral_reef';
    envMul = 0.16;
    shadowFactor = 0.74;
    lightScale = 0.80;
    if (oz === 'kelp_shipwreck') {
      ambientTint = 0x5cd8cc;
      groundBounce = 0x38b89e;
    } else if (oz === 'monument_deep') {
      ambientTint = 0x54bee4;
      groundBounce = 0x389cb8;
    } else {
      ambientTint = 0x74e0ee;
      groundBounce = 0x4ad2df;
    }
  } else {
    // Open sunlit track matches voxel AO exposure (~0.76); shadows darken car cleanly (~0.48)
    const brightDay = st === 'shore' || st === 'arctic' || st === 'peaks' || st === 'desert';
    const sunEnv = brightDay ? 0.16 : 0.13;
    const shdEnv = brightDay ? 0.07 : 0.055;
    const c = clamp(occ, 0, 1);
    envMul = lerp(sunEnv, shdEnv, c);
    shadowFactor = lerp(1.0, 0.22, c);
    lightScale = lerp(brightDay ? 0.78 : 0.74, 0.48, c);
    ambientTint = c > 0.25 ? B.hemi[0] : B.fog;
    groundBounce = B.hemi?.[1] ?? 0x6a7a64;
  }

  carEnvCur = envMul;
  const sunScale = (deepDark ? 0.52 : (isNether ? 0.48 : (night ? 0.36 : 0.80))) * shadowFactor;
  const carSunInt = deepDark ? Math.max(sun.intensity, 1.15) : sun.intensity;
  const carHemiInt = deepDark ? Math.max(hemi.intensity, 0.92) : hemi.intensity;
  carLightU.uCarSun.value.copy(sun.color).multiplyScalar(carSunInt * sunScale);
  carLightU.uCarSky.value.copy(hemi.color).multiplyScalar(carHemiInt * (0.28 + 0.38 * shadowFactor));
  carLightU.uCarGround.value.copy(hemi.groundColor).multiplyScalar(carHemiInt * 0.52);
  car?.setWorldLighting?.((_worldLightOpts.envMul = envMul, _worldLightOpts.shadowFactor = shadowFactor, _worldLightOpts.ambientTint = ambientTint, _worldLightOpts.lightScale = lightScale, _worldLightOpts.groundBounce = groundBounce, _worldLightOpts));
}
const _worldLightOpts = { envMul: 0.14, shadowFactor: 1, ambientTint: null, lightScale: 0.76, groundBounce: null };

function updateGroundedCarLighting(dt, inTunnel = false) {
  if (!car || !curBiome) return;
  const p = car.root.position;
  const deepDark = isDeepDark(curBiome);
  const tgtOcc = sampleCarSunOcclusion(p.x, p.y + 1.0, p.z, inTunnel, deepDark);
  carOccSmooth = dt > 0 ? lerp(carOccSmooth, tgtOcc, Math.min(1, dt * 7.5)) : tgtOcc;
  applyGroundedCarLighting(carOccSmooth, inTunnel);
}

function carStudio() {
  applyGroundedCarLighting(carOccSmooth, false);
}
function getBiomeEnv() {
  if (!skyEnv) buildSkyEnv();
  return skyEnv ? skyEnv.texture : null;
}
function applyLightLevels() {
  const B = curBiome; if (!B) return;
  const pbr = QUALITY[settings.q].pbr;
  const st = B.style || B.key;
  const deepDark = isDeepDark(B);
  // Luminous BSL/Complementary sky-fill balance so shadowed hills/cliffs stay lush, blue-tinted & dimensional
  const lushDay = !B.night && !deepDark && !B.underwater;
  const shadowBoost = lushDay
    ? ((st === 'cherry' || st === 'darkforest' || st === 'taiga' || st === 'jungle') ? 1.42 : 1.28)
    : 1.0;
  hemi.intensity = deepDark
    ? (B.hemi?.[2] ?? 0.58) * (pbr ? 0.90 : 1.02)
    : B.hemi[2] * (B.night ? (pbr ? 0.65 : 0.86) : (pbr ? 1.04 : 1.14) * shadowBoost);
  sun.intensity = deepDark ? (B.sun ?? 0.68) * (pbr ? 0.98 : 0.94) : B.sun * (pbr ? 1.18 : 1.10);
  renderer.toneMappingExposure = (B.exposure || 1.0) * (deepDark ? 1.0 : (pbr ? 1.03 : 0.98));
  if (matsP) {
    const envBase = QUALITY[settings.q].fx?.env ?? 0.54;
    for (const k of ['solid', 'plant', 'lava']) {
      matsP[k].envMapIntensity = (deepDark ? 0.42 : (B.night ? 0.78 : 1.02)) * envBase;
    }
  }
  carStudio();
}
// sky -> prefiltered environment map matching each biome's actual palette & brightness (used for blocks & car)
const pmrem = new THREE.PMREMGenerator(renderer);
let skyEnv = null;
const envScene = new THREE.Scene(); envScene.add(makeShaderSky());
function buildSkyEnv() {
  const saved = skyU.camPos.value.clone(); skyU.camPos.value.set(0, 0, 0);
  const rt = pmrem.fromScene(envScene, 0.04, 0.1, 2000);
  skyU.camPos.value.copy(saved);
  if (skyEnv) skyEnv.dispose();
  skyEnv = rt;
  if (matsP) {
    for (const k of ['solid', 'plant', 'lava']) { matsP[k].envMap = rt.texture; matsP[k].needsUpdate = true; }
  }
  if (car) { car.setEnv?.(rt.texture); carStudio(); }
}
function swapBlockMats() {
  if (!mats) return;
  const src = QUALITY[settings.q].pbr ? matsP : matsL;
  const map = new Map();
  for (const k of ['solid', 'plant', 'lava']) { map.set(matsL[k], src[k]); map.set(matsP[k], src[k]); mats[k] = src[k]; }
  if (world) for (const m of world.group.children) { const n = map.get(m.material); if (n) m.material = n; }
}

// terrain is generated on background threads when the browser allows it
// thin chequered start/finish line painted across the track at the lap line
let startLine = null;
function buildStartLine() {
  if (startLine) { scene.remove(startLine); startLine.geometry.dispose(); startLine.material.map.dispose(); }
  const t = world.track, W = world.hw * 2, D = 1.2, sq = 0.4;
  const cols = Math.round(W / sq), rows = Math.round(D / sq);
  const cv = document.createElement('canvas'); cv.width = cols * 4; cv.height = rows * 4;
  const g = cv.getContext('2d');
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { g.fillStyle = (r + c) & 1 ? '#111' : '#f4f4f4'; g.fillRect(c * 4, r * 4, 4, 4); }
  const tex = new THREE.CanvasTexture(cv); tex.magFilter = THREE.NearestFilter; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const geo = new THREE.PlaneGeometry(W, D);
  const mat = fogPatch(new THREE.MeshLambertMaterial({ map: tex, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  startLine = new THREE.Mesh(geo, mat);
  startLine.rotation.order = 'YXZ';
  startLine.rotation.set(-Math.PI / 2, Math.atan2(t.TX[0], t.TZ[0]), 0);
  startLine.position.set(t.X[0], t.H[0] + (world.roadY ?? 0.048) + 0.006, t.Z[0]);
  startLine.castShadow = false;
  startLine.receiveShadow = true;
  startLine.matrixAutoUpdate = false;
  startLine.updateMatrix();
  scene.add(startLine);
}
let rLine = null, rlGeom = null, rlKey = null, rlProfile = null;
// the racing line is the same path for every car, but braking points depend on the car's era
function ensureRacingLine() {
  const key = sel.biome + '|' + sel.era + '|' + carFile;
  if (rlKey === key) return;
  rlKey = key;
  if (rLine) { scene.remove(rLine); rLine.geometry.dispose(); }
  rlProfile = racingPhases(rlGeom, PHYS[sel.era], { halfWB: car.halfWB, trackF: car.trackF, trackR: car.trackR, rFront: car.rFront, rRear: car.rRear });
  rLine = racingLineMesh(rlGeom, rlProfile.ph, fogPatch);
  scene.add(rLine);
}
const pool = new TilePool('tileworker.js', clamp((navigator.hardwareConcurrency || 4) - 1, 1, 4));

// ---------------------------------------------------------------- block textures
let blockTex = null, mats = null, matsL = null, matsP = null, pbrTex = null;
const atlasImg = new Image();
const atlasReady = new Promise((res, rej) => { atlasImg.onload = res; atlasImg.onerror = rej; });
atlasImg.src = 'atlas.png';
function tileCanvas(tile, scale = 1, dark = 1) {
  const c = document.createElement('canvas'); c.width = c.height = 16 * scale;
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  g.drawImage(atlasImg, 0, tile * 16, 16, 16, 0, 0, 16 * scale, 16 * scale);
  if (dark !== 1) { g.fillStyle = `rgba(0,0,0,${1 - dark})`; g.fillRect(0, 0, c.width, c.height); }
  return c;
}
async function ensureMats() {
  if (mats) return mats;
  await atlasReady;
  blockTex = makeBlockTexture(atlasImg, Object.keys(A).length);
  blockTex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  pbrTex = makePbrTexture(atlasImg, A);
  pbrTex.anisotropy = blockTex.anisotropy;
  matsL = {
    solid: fogPatch(makeBlockMaterial(blockTex, A)),
    plant: fogPatch(makeBlockMaterial(blockTex, A, { side: THREE.DoubleSide })),
    lava: fogPatch(makeBlockMaterial(blockTex, A, { alphaTest: 0 })),
  };
  matsP = {
    solid: fogPatch(makePbrBlockMaterial(blockTex, pbrTex, A)),
    plant: fogPatch(makePbrBlockMaterial(blockTex, pbrTex, A, { side: THREE.DoubleSide })),
    lava: fogPatch(makePbrBlockMaterial(blockTex, pbrTex, A, { alphaTest: 0 })),
  };
  const src = QUALITY[settings.q].pbr ? matsP : matsL;
  mats = { solid: src.solid, plant: src.plant, lava: src.lava, water: makeWaterMaterial() };
  rtx.upgradeWater?.(mats.water);
  buildSkyEnv(); applyLightLevels();
  if (curBiome) rtx.applyBiome(curBiome, getQualityCfg(), mats);
  return mats;
}

// ---------------------------------------------------------------- car loading
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const gltfCache = new Map();
const loadedCarFiles = new Set();
function isCarCached(file) {
  if (typeof car2.isCarCached === 'function') return !!car2.isCarCached(file);
  return loadedCarFiles.has(file) || gltfCache.has(file);
}
async function loadGLTF(file) {
  if (typeof car2.loadCarGLTF === 'function') {
    const g = await car2.loadCarGLTF(file);
    loadedCarFiles.add(file);
    return g;
  }
  if (gltfCache.has(file)) return gltfCache.get(file);
  try { await MeshoptDecoder.ready; } catch { /* ignore */ }
  const tryLoad = async (url) => {
    const rb = await fetch(url);
    if (rb.ok) {
      const ab = await rb.arrayBuffer();
      return new Promise((res, rej) => loader.parse(ab, '', res, rej));
    }
    const r = await fetch(url + '.txt');
    if (!r.ok) throw new Error('model ' + url + ' ' + r.status);
    const bin = atob((await r.text()).trim());
    const buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    return new Promise((res, rej) => loader.parse(buf.buffer, '', res, rej));
  };
  const g = await tryLoad(file);
  gltfCache.set(file, g);
  loadedCarFiles.add(file);
  return g;
}
let prefetchedCars = false;
function prefetchMenuCars() {
  if (prefetchedCars) return;
  prefetchedCars = true;
  // Prioritize current era first, then remaining eras
  const orderedEras = [sel.era, ...ERA_ORDER.filter((e) => e !== sel.era)];
  const urls = [];
  for (const e of orderedEras) {
    for (const tm of ERAS[e].teams) {
      const f = 'm_' + tm.model + '.glb';
      if (!urls.includes(f)) urls.push(f);
    }
  }
  if (typeof car2.prefetchCars === 'function') {
    car2.prefetchCars(urls);
  } else if (typeof car2.prefetchCar === 'function') {
    urls.forEach((u, i) => setTimeout(() => car2.prefetchCar(u), 250 + i * 280));
  } else if (typeof car2.preloadCar === 'function') {
    urls.forEach((u, i) => setTimeout(() => car2.preloadCar(u), 350 + i * 360));
  }
}

// ---------------------------------------------------------------- state
const sel = { era: store.get('era', '2026'), team: store.get('team', 0), biome: store.get('biome', 'forest') };
if (!ERAS[sel.era]) sel.era = '2026';
if (!BIOMES[sel.biome]) sel.biome = 'forest';
sel.team = clamp(sel.team | 0, 0, ERAS[sel.era].teams.length - 1);
let screen = 'title', paused = false;
let car = null, carFile = null, world = null, worldKey = null, veh = null;
const audio = new Audio();

const teamOf = () => ERAS[sel.era].teams[clamp(sel.team, 0, ERAS[sel.era].teams.length - 1)];
let carLoadSeq = 0;
async function ensureCar() {
  const file = 'm_' + teamOf().model + '.glb';
  if (carFile !== file) {
    const seq = ++carLoadSeq;
    const shimmer = $('carShimmer');
    const cached = isCarCached(file);
    if (shimmer && !cached && screen !== 'loading') {
      shimmer.textContent = 'Loading ' + teamOf().name + '…';
      shimmer.classList.remove('hidden');
    }
    try {
      const g = await loadGLTF(file);
      if (seq !== carLoadSeq || 'm_' + teamOf().model + '.glb' !== file) return;
      if (car) { scene.remove(car.root); car.dispose(); }
      car = buildCar(g); carFile = file;
      scene.add(car.root);
      car.setEnv?.(getBiomeEnv()); carStudio();
      veh = null;
    } finally {
      if (shimmer && seq === carLoadSeq) shimmer.classList.add('hidden');
    }
  }
  if (car) car.setLivery(teamOf());
}

async function ensureWorld() {
  await ensureMats();
  if (world && worldKey === sel.biome) return;
  if (world) { scene.remove(world.group); world.dispose(); }
  const B = BIOMES[sel.biome];
  applyBiomeLook(B);
  world = new World(B, TRACKS[sel.biome], A, mats);
  world.voxTreeMaxS = QUALITY[settings.q].vox;
  if (pool.ok) { world.pool = pool; pool.init(world, B, TRACKS[sel.biome], A, { voxTreeMaxS: world.voxTreeMaxS }); }
  world?.setQuality?.(QUALITY[settings.q].key, false);
  rlGeom = computeRacingLine(world.track, world.hw); rlKey = null;
  buildStartLine();
  worldKey = sel.biome;
  scene.add(world.group);
  if (vfx) { vfx.setBiome(sel.biome); vfx.clear(); }
  else {
    const st = B.style || B.key;
    weather.set(st === 'arctic' ? 'snow' : st === 'nether' ? 'ash' : st === 'ocean' ? 'bubbles' : st === 'cherry' ? 'petals' : null);
    skid.clear();
  }
}

// park the car on the grid (menus) or spawn it for a race
let carY = 0, carVy = 0, prevGy = null;
const gTilt = { p: 0, r: 0 };
function placeCarAt(s) {
  const t = world.track, N = t.N;
  const i = ((Math.floor(s) % N) + N) % N;
  const yaw = Math.atan2(t.TX[i], t.TZ[i]);
  if (!veh || veh.P !== PHYS[sel.era]) veh = new Vehicle(PHYS[sel.era], car);
  veh.assist = { tc: settings.tc, abs: settings.abs, steer: settings.steer };
  const roadOff = world.roadY ?? 0.048;
  veh.reset(t.X[i], t.H[i] + roadOff, t.Z[i], yaw);
  t.hint = i;
  carY = t.H[i] + roadOff; carVy = 0; prevGy = null;
  syncCarTransform(0);
}

// ---------------------------------------------------------------- UI: Minecraft-style logo
function drawLogo() {
  // original block-built wordmark: big red "F1", stacked "BUT IT'S / MINECRAFT" in stone, chequered strip
  const G = {
    F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
    1: ['0110', '1110', '0110', '0110', '0110', '0110', '1111'],
    B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
    U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    I: ['111', '010', '010', '010', '010', '010', '111'],
    "'": ['1', '1', '0', '0', '0', '0', '0'],
    S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
    N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
    E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
    C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    ' ': ['00', '00', '00', '00', '00', '00', '00'],
  };
  const layout = (text) => { const cells = []; let cx = 0; for (const ch of text) { const g = G[ch]; for (let y = 0; y < 7; y++) for (let x = 0; x < g[0].length; x++) if (g[y][x] === '1') cells.push([cx + x, y]); cx += g[0].length + 1; } return { cells, w: cx - 1 }; };
  const l1 = layout('F1'), l2 = layout("BUT IT'S"), l3 = layout('MINECRAFT');
  const b2 = 14, b1 = Math.round(b2 * 15 / 7), pad = 6, gap = 26;
  const leftW = l1.w * b1, rightW = Math.max(l2.w, l3.w) * b2;
  const W = pad * 2 + leftW + gap + rightW + 30, H = pad * 2 + 15 * b2 + 34 + 22;
  const c = $('logo'); c.width = W; c.height = H;
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const stone = tileCanvas(A.stone, 2), red = tileCanvas(A.wool_red, 2), dark = tileCanvas(A.cobble, 2, 0.5), darkR = tileCanvas(A.nether_brick, 2, 0.6);
  // every block is drawn with a stepped 3D extrusion down-right, like the Minecraft title
  const blocks = [];
  for (const [x, y] of l1.cells) blocks.push([pad + x * b1, pad + y * b1, b1, true]);
  for (const [x, y] of l2.cells) blocks.push([pad + leftW + gap + x * b2, pad + y * b2, b2, false]);
  for (const [x, y] of l3.cells) blocks.push([pad + leftW + gap + x * b2, pad + (y + 8) * b2, b2, false]);
  const D = 7;
  for (let d = D; d >= 1; d--) for (const [x, y, s, r] of blocks) { const k = s / 30; g.drawImage(r ? darkR : dark, 0, 0, 32, 32, x + d * 3 * k, y + d * 4 * k, s, s); }
  for (const [x, y, s, r] of blocks) {
    g.drawImage(r ? red : stone, (x * 7) % 16, (y * 5) % 16, 16, 16, x, y, s, s);
    const e = Math.max(2, Math.round(s / 10));
    g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(x, y, s, e); g.fillRect(x, y, e, s);
    g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x, y + s - e, s, e); g.fillRect(x + s - e, y, e, s);
  }
  // chequered flag strip under the whole wordmark
  const cy = pad + 15 * b2 + 30, cs = 9, n = Math.floor((W - pad * 2 - 20) / cs);
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
    g.fillStyle = (i + j) % 2 ? '#141414' : '#f2f2f2'; g.fillRect(pad + i * cs, cy + j * cs, cs, cs);
  }
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(pad + 3, cy + cs * 2, n * cs, 3);
}

function cssTiles() {
  const st = document.documentElement.style;
  st.setProperty('--dirt-bg', `url(${tileCanvas(A.dirt, 4, 0.55).toDataURL()})`);
  st.setProperty('--stone-bg', `url(${tileCanvas(A.stone_brick ?? A.stone, 3, 0.58).toDataURL()})`);
  st.setProperty('--cobble-bg', `url(${tileCanvas(A.cobble ?? A.stone, 3, 0.45).toDataURL()})`);
  st.setProperty('--deep-bg', `url(${tileCanvas(A.deepslate_bricks ?? A.deepslate ?? A.cobble, 3, 0.55).toDataURL()})`);
  const c = document.createElement('canvas'); c.width = c.height = 16;
  const g = c.getContext('2d');
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const v = 108 + Math.floor(Math.random() * 22); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, 1, 1); }
  st.setProperty('--btn-bg', `url(${c.toDataURL()})`);
  computeTileColors();
}

function showScreen(name) {
  screen = name;
  for (const id of ['title', 'tracks', 'garage', 'options', 'controls', 'loading']) $(id).classList.toggle('hidden', id !== name);
  const racing = name === 'race';
  $('hud').classList.toggle('hidden', !racing);
  $('touch').classList.toggle('hidden', !(racing && isTouch));
  document.documentElement.classList.toggle('racing', racing);
  $('tDrs').classList.add('hidden');
  window.__orient?.();
  if (name === 'title') { $('splash').textContent = SPLASHES[Math.floor(Math.random() * SPLASHES.length)]; updateTitleSel(); prefetchMenuCars(); }
  if (name === 'tracks') renderTracks();
  if (name === 'garage') { renderGarage(); prefetchMenuCars(); }
  if (name === 'options') renderOptions();
  if (name !== 'title') menuT = 0;
}
const BIOME_ACCENTS = {
  jeddah: '#38f0f0', coast: '#34c8f0', badlands: '#ff8438', plains: '#7ee046',
  arctic: '#9cd8ff', suzuka: '#ff96c8', vegas: '#ff5524', spa: '#6cc882',
  desert: '#f4c860', monza: '#52b868', miami: '#2ce4e0', jungle: '#54d848',
  mexico: '#c2dcff', forest: '#80e848',
};
const CIRCUIT_TURNS = {
  jeddah: 27, coast: 19, badlands: 20, plains: 18, arctic: 14, suzuka: 18,
  vegas: 17, spa: 19, desert: 16, monza: 11, miami: 19, jungle: 15, mexico: 17, forest: 10,
};
const ERA_TAB_LABELS = { '2026': '2026 HYBRID', '2010': '2010 V8', '2006': '2006 V8' };
const TRACK_COUNTRY = {
  jeddah: 'sa', coast: 'mc', badlands: 'us', vegas: 'us', miami: 'us',
  plains: 'gb', arctic: 'ca', suzuka: 'jp', spa: 'be', desert: 'qa',
  monza: 'it', jungle: 'br', mexico: 'mx', forest: 'at',
};
const COUNTRY_NAMES = {
  sa: 'Saudi Arabia', mc: 'Monaco', us: 'United States', gb: 'United Kingdom',
  ca: 'Canada', jp: 'Japan', be: 'Belgium', qa: 'Qatar',
  it: 'Italy', br: 'Brazil', mx: 'Mexico', at: 'Austria',
};
const pixelFlagCache = new Map();
function makePixelFlag(rawCode) {
  const code = String(rawCode || '').toLowerCase();
  if (!code) return '';
  const hit = pixelFlagCache.get(code);
  if (hit) return hit;
  const cv = document.createElement('canvas');
  cv.width = 18; cv.height = 12;
  const g = cv.getContext('2d');
  g.imageSmoothingEnabled = false;
  const px = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  switch (code) {
    case 'sa':
      px(0, 0, 18, 12, '#006c35');
      // Crisp pixel Arabic calligraphy band
      px(5, 2, 1, 1, '#fff'); px(12, 2, 1, 1, '#fff');
      px(4, 3, 2, 1, '#fff'); px(8, 3, 1, 1, '#fff'); px(11, 3, 3, 1, '#fff');
      px(3, 4, 4, 1, '#fff'); px(8, 4, 2, 1, '#fff'); px(11, 4, 4, 1, '#fff');
      px(3, 5, 4, 1, '#fff'); px(8, 5, 2, 1, '#fff'); px(11, 5, 4, 1, '#fff');
      px(4, 6, 3, 1, '#fff'); px(9, 6, 4, 1, '#fff');
      // Crisp pixel sword below calligraphy
      px(3, 8, 10, 1, '#fff');
      px(13, 7, 1, 3, '#fff');
      px(14, 8, 1, 1, '#fff');
      break;
    case 'mc':
      px(0, 0, 18, 6, '#ce1126');
      px(0, 6, 18, 6, '#ffffff');
      break;
    case 'us':
      for (let y = 0; y < 12; y++) px(0, y, 18, 1, (y & 1) === 0 ? '#b22234' : '#ffffff');
      px(0, 0, 8, 7, '#3c3b6e');
      px(1, 1, 1, 1, '#fff'); px(3, 1, 1, 1, '#fff'); px(5, 1, 1, 1, '#fff');
      px(2, 3, 1, 1, '#fff'); px(4, 3, 1, 1, '#fff'); px(6, 3, 1, 1, '#fff');
      px(1, 5, 1, 1, '#fff'); px(3, 5, 1, 1, '#fff'); px(5, 5, 1, 1, '#fff');
      break;
    case 'gb':
      px(0, 0, 18, 12, '#012169');
      // St Andrew white diagonal saltires
      for (let x = 0; x < 18; x++) {
        const yA = Math.round(x * 11 / 17), yB = 11 - yA;
        px(x, Math.max(0, yA - 1), 1, 3, '#ffffff');
        px(x, Math.max(0, yB - 1), 1, 3, '#ffffff');
      }
      // St Patrick red inner diagonals
      for (let x = 0; x < 18; x++) {
        const yA = Math.round(x * 11 / 17), yB = 11 - yA;
        px(x, yA, 1, 1, '#c8102e');
        px(x, yB, 1, 1, '#c8102e');
      }
      // St George white fimbriation + red cross
      px(7, 0, 4, 12, '#ffffff');
      px(0, 4, 18, 4, '#ffffff');
      px(8, 0, 2, 12, '#c8102e');
      px(0, 5, 18, 2, '#c8102e');
      break;
    case 'ca':
      px(0, 0, 4, 12, '#d80621');
      px(4, 0, 10, 12, '#ffffff');
      px(14, 0, 4, 12, '#d80621');
      // Crisp symmetric pixel maple leaf
      px(8, 2, 2, 1, '#d80621');
      px(7, 3, 4, 1, '#d80621');
      px(5, 4, 2, 1, '#d80621'); px(8, 4, 2, 1, '#d80621'); px(11, 4, 2, 1, '#d80621');
      px(5, 5, 8, 1, '#d80621');
      px(6, 6, 6, 1, '#d80621');
      px(7, 7, 4, 1, '#d80621');
      px(8, 8, 2, 2, '#d80621');
      break;
    case 'jp':
      px(0, 0, 18, 12, '#ffffff');
      for (let y = 2; y <= 9; y++) {
        for (let x = 5; x <= 12; x++) {
          const dx = x - 8.5, dy = y - 5.5;
          if (dx * dx + dy * dy <= 10.5) px(x, y, 1, 1, '#bc002d');
        }
      }
      break;
    case 'be':
      px(0, 0, 6, 12, '#141414');
      px(6, 0, 6, 12, '#fdda24');
      px(12, 0, 6, 12, '#ef3340');
      break;
    case 'qa':
      px(0, 0, 18, 12, '#8a1538');
      px(0, 0, 4, 12, '#ffffff');
      // 5-tooth crisp pixel serrated hoist edge
      for (let t = 0; t < 5; t++) px(4, 1 + t * 2, 2, 1, '#ffffff');
      break;
    case 'it':
      px(0, 0, 6, 12, '#009246');
      px(6, 0, 6, 12, '#ffffff');
      px(12, 0, 6, 12, '#ce2b37');
      break;
    case 'br':
      px(0, 0, 18, 12, '#009c3b');
      for (let y = 1; y <= 10; y++) {
        for (let x = 1; x <= 16; x++) {
          if (Math.abs(x - 8.5) / 7.5 + Math.abs(y - 5.5) / 4.8 <= 1.0) px(x, y, 1, 1, '#ffdf00');
        }
      }
      for (let y = 3; y <= 8; y++) {
        for (let x = 6; x <= 11; x++) {
          const dx = x - 8.5, dy = y - 5.5;
          if (dx * dx + dy * dy <= 6.5) px(x, y, 1, 1, '#002776');
        }
      }
      px(7, 5, 2, 1, '#ffffff'); px(9, 6, 2, 1, '#ffffff');
      break;
    case 'mx':
      px(0, 0, 6, 12, '#006847');
      px(6, 0, 6, 12, '#ffffff');
      px(12, 0, 6, 12, '#ce1126');
      px(8, 4, 2, 3, '#8b5a2b');
      px(7, 5, 4, 1, '#9c6630');
      px(8, 4, 1, 1, '#d4a017');
      px(7, 7, 4, 1, '#2e7d32');
      break;
    case 'at':
      px(0, 0, 18, 4, '#ed2939');
      px(0, 4, 18, 4, '#ffffff');
      px(0, 8, 18, 4, '#ed2939');
      break;
    default:
      px(0, 0, 18, 12, '#444');
      px(1, 1, 16, 10, '#888');
      break;
  }
  const url = cv.toDataURL();
  pixelFlagCache.set(code, url);
  return url;
}
function trackCountryCode(k, B) {
  return String(B?.country || TRACK_COUNTRY[k] || '').toLowerCase();
}
function trackFlagHtml(k, B) {
  const code = trackCountryCode(k, B);
  if (!code) return '';
  const url = makePixelFlag(code);
  const label = COUNTRY_NAMES[code] || code.toUpperCase();
  return `<img class="tflag" src="${url}" alt="${label}" title="${label}">`;
}

function orderedBiomes() {
  const list = BIOME_ORDER.filter((k) => BIOMES[k] && TRACKS[k]);
  const jIdx = list.indexOf('jeddah');
  if (jIdx > 0) { list.splice(jIdx, 1); list.unshift('jeddah'); }
  return list;
}
function biomeAccent(k) { return BIOMES[k]?.accent || BIOME_ACCENTS[k] || '#38f0f0'; }
function circuitKm(k) { return ((TRACKS[k]?.length || 0) * 8 / 1000).toFixed(1); }
function circuitTurns(k) { return BIOMES[k]?.turns || CIRCUIT_TURNS[k] || 16; }

function updateTitleSel() {
  const t = teamOf(), B = BIOMES[sel.biome];
  const acc = biomeAccent(sel.biome);
  if ($('selSw')) $('selSw').style.background = `linear-gradient(125deg, ${t.base} 56%, ${t.accent} 56%)`;
  if ($('selTxt')) $('selTxt').textContent = `${t.name} #${t.num}`;
  if ($('qcEra')) $('qcEra').textContent = ERA_TAB_LABELS[sel.era] || sel.era;
  if ($('qcEngine')) $('qcEngine').textContent = ERAS[sel.era].engine;
  if ($('qtFlag')) {
    const code = trackCountryCode(sel.biome, B);
    const fEl = $('qtFlag');
    if (code) {
      fEl.src = makePixelFlag(code);
      fEl.alt = COUNTRY_NAMES[code] || code.toUpperCase();
      fEl.title = fEl.alt;
      fEl.classList.remove('hidden');
    } else {
      fEl.classList.add('hidden');
    }
  }
  if ($('qtName')) $('qtName').textContent = B.circuit;
  if ($('qtBiome')) {
    const bEl = $('qtBiome');
    bEl.textContent = biomeCardName(sel.biome, B).toUpperCase();
    bEl.style.color = acc;
    bEl.style.borderColor = '#000';
    bEl.style.background = 'rgba(10,12,18,0.88)';
  }
  if ($('qtAccent')) $('qtAccent').style.background = acc;
  if ($('qtThumb')) {
    const th = $('qtThumb');
    th.innerHTML = '';
    th.appendChild(makeTrackThumb(sel.biome, B, 64));
  }
  if ($('qtDist')) $('qtDist').textContent = `${circuitKm(sel.biome)} km · ${circuitTurns(sel.biome)}T`;
  if ($('qtPb')) {
    const pb = getTrackBest(sel.biome);
    const pbEl = $('qtPb');
    pbEl.textContent = pb.time != null ? `PB ${fmt(pb.time)}` : 'NO PB';
    pbEl.className = 'pillPb' + (pb.time != null ? '' : ' empty');
  }
  if ($('qtSub')) $('qtSub').textContent = isDeepDark(B) ? 'FEATURED' : 'CIRCUITS';
}
function stepBiome(dir) {
  const list = orderedBiomes();
  const idx = list.indexOf(sel.biome);
  const next = list[(idx + dir + list.length) % list.length];
  if (next === sel.biome) return;
  sel.biome = next; store.set('biome', next);
  updateTitleSel();
  switchWorld();
}
const fmt = (t) => { if (t == null) return '–:––.–––'; const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(3); };
const fmtSec = (t) => (t == null ? '–.––' : t.toFixed(2) + 's');
const bestTimes = store.get('best', {});
const bestSectors = store.get('sectors', {});

function hasTrackGhost(k) {
  try { return localStorage.getItem('pixelprix.ghost.' + k) != null; } catch { return false; }
}
function getTrackBest(k) {
  const entry = Object.entries(bestTimes).filter(([key]) => key.startsWith(k + '|')).sort((a, b) => a[1] - b[1])[0];
  const sec = entry ? (bestSectors[entry[0]] || bestSectors[k]) : bestSectors[k];
  return {
    time: entry ? entry[1] : null,
    era: entry ? entry[0].split('|')[1] : null,
    sectors: sec?.pb || sec?.best || [null, null, null],
    bestSectors: sec?.best || [null, null, null],
    hasGhost: hasTrackGhost(k),
  };
}
function biomeDisplayName(k, B) {
  if (k === 'jeddah') return 'Deep Dark · Lush Caves';
  return B.name;
}
function biomeCardName(k, B) {
  if (k === 'jeddah') return 'Deep Dark · Lush Caves';
  return B.name;
}
function biomeSurfaceTag(k, B) {
  if (isDeepDark(B)) return 'CAVERN';
  if (B.underwater) return 'SUBSEA';
  if (B.style === 'nether') return 'NETHER';
  if (B.ice) return 'GLACIER';
  if (B.bridge) return 'FIGURE-8';
  if (B.tunnel) return 'SEA CAVE';
  return B.name.toUpperCase();
}

let trackFilter = 'all';
const TRACK_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'caves', label: 'Caves & Nether', match: (k, B) => isDeepDark(B) || B.style === 'nether' || !!B.night },
  { id: 'coastal', label: 'Coastal & Ocean', match: (k, B) => ['shore', 'ocean'].includes(B.style || k) || !!B.underwater },
  { id: 'forest', label: 'Forests & Meadows', match: (k, B) => ['cherry', 'darkforest', 'taiga', 'jungle', 'meadow', 'plains'].includes(B.style || k) },
  { id: 'mountain', label: 'Mountains & Ice', match: (k, B) => ['peaks', 'arctic'].includes(B.style || k) || !!B.ice },
  { id: 'desert', label: 'Deserts & Mesa', match: (k, B) => ['badlands', 'desert'].includes(B.style || k) },
];

// ---- Unified Biome-Textured Minimap Renderer (Title preview, Tracks thumbs, Showcase, & Jeddah cave fallback)
const SECTOR_COLS = ['#55ffff', '#ffff55', '#e879f9'];
const trackThumbCache = new Map();
const showcaseMapCache = new Map();

function mHash2(ix, iz, seed) {
  let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function mValNoise(x, z, seed) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = mHash2(ix, iz, seed), b = mHash2(ix + 1, iz, seed);
  const c = mHash2(ix, iz + 1, seed), d = mHash2(ix + 1, iz + 1, seed);
  return (a + (b - a) * ux) + ((c + (d - c) * ux) - (a + (b - a) * ux)) * uz;
}
function mFbm(x, z, seed) {
  return mValNoise(x, z, seed) * 0.58 + mValNoise(x * 2.03 + 11.3, z * 2.03 - 7.1, seed + 19) * 0.29 + mValNoise(x * 4.1 - 5.7, z * 4.1 + 13.4, seed + 47) * 0.13;
}
function rgbOf(tileName, fallback) {
  const idx = A[tileName];
  if (tileRGB && idx !== undefined && tileRGB[idx]) return tileRGB[idx];
  return fallback;
}
function blendRgb(a, b, t) {
  const u = 1 - t;
  return [a[0] * u + b[0] * t, a[1] * u + b[1] * t, a[2] * u + b[2] * t];
}

// Fast coarse track-point lookup for biome-zoned minimap rendering (O(96) per coarse map cell)
function makeCoarseTrack(pts) {
  const n = pts.length;
  const step = Math.max(1, Math.floor(n / 96));
  const sx = [], sz = [], sf = [];
  for (let i = 0; i < n; i += step) {
    sx.push(pts[i][0]); sz.push(pts[i][1]); sf.push(i / n);
  }
  return { x: sx, z: sz, f: sf, len: sx.length };
}
function nearestCoarse(ct, wx, wz) {
  let bestD2 = Infinity, bestF = 0;
  const xs = ct.x, zs = ct.z, fs = ct.f, len = ct.len;
  for (let i = 0; i < len; i++) {
    const dx = wx - xs[i], dz = wz - zs[i];
    const d2 = dx * dx + dz * dz;
    if (d2 < bestD2) { bestD2 = d2; bestF = fs[i]; }
  }
  return { d: Math.sqrt(bestD2), frac: bestF };
}

// Jeddah dual-biome cavern floor palette: strictly Deep Dark (abyssal sculk + cyan catalysts) & Lush Caves (moss + pools + golden glow-berries)
function sampleJeddahCaveRGB(wx, wz, dTrack, frac, seed) {
  const n1 = mFbm(wx * 0.0055, wz * 0.0055, seed + 3);
  const n2 = mFbm(wx * 0.014, wz * 0.014, seed + 29);
  const n3 = mValNoise(wx * 0.032, wz * 0.032, seed + 71);
  const f = (frac + (n1 - 0.5) * 0.045 + 1) % 1;
  const isLush = (f >= 0.24 && f < 0.48) || (f >= 0.72 && f < 0.94);

  const deepSlate = [12, 18, 28];
  const slateWall = [22, 32, 46];
  const sculkDark = [8, 44, 56];
  const sculkGlow = [32, 224, 232];
  const mossDark = [30, 68, 28];
  const mossBright = [74, 146, 46];
  const caveWater = [24, 162, 178];
  const glowGold = [246, 188, 64];

  let col;
  let isFluid = false;
  if (!isLush) {
    col = blendRgb(deepSlate, slateWall, clamp(n1 * 1.15, 0, 1));
    if (n2 > 0.48) col = blendRgb(col, sculkDark, clamp((n2 - 0.48) * 3.0, 0, 0.92));
    if (n2 > 0.64 && n3 > 0.52) col = blendRgb(col, sculkGlow, 0.78);
  } else {
    col = blendRgb(mossDark, mossBright, clamp(n1 * 1.25, 0, 1));
    if (n2 < 0.38 && dTrack > 24) { col = blendRgb(col, caveWater, clamp((0.38 - n2) * 4.8, 0.3, 0.94)); isFluid = true; }
    else if (n3 > 0.72) col = blendRgb(col, glowGold, 0.68);
  }
  const wallFade = clamp((dTrack - 18) / 140, 0, 1);
  const ridge = n1 * 0.7 + n2 * 0.3;
  const shade = lerp(0.96, 0.64 + ridge * 0.46, wallFade);
  return { r: clamp(col[0] * shade, 6, 250), g: clamp(col[1] * shade, 8, 250), b: clamp(col[2] * shade, 12, 250), h: ridge * 20 + wallFade * 18, fluid: isFluid };
}

function sampleBiomeMapRGB(k, B, wx, wz, dTrack, frac, ct) {
  const st = B.style || k;
  const seed = B.seed || 37;
  if (st === 'deepdark' || k === 'jeddah') return sampleJeddahCaveRGB(wx, wz, dTrack, frac, seed);

  const n1 = mFbm(wx * 0.0042, wz * 0.0042, seed);
  const n2 = mFbm(wx * 0.013, wz * 0.013, seed + 31);
  const n3 = mValNoise(wx * 0.030, wz * 0.030, seed + 67);
  const elev = n1 * 24 + n2 * 8;
  let col;
  let isFluid = false;

  if (st === 'shore') {
    // Monaco: sea on east/south-east side (+x / +z), rocky Riviera hills inland
    const seaMask = (wx - 220) * 0.0022 + (wz - 320) * 0.0008 + (n1 - 0.5) * 0.85;
    if (seaMask > 0.32 && dTrack > 26) {
      isFluid = true;
      col = seaMask > 0.62 ? [24, 96, 152] : [36, 148, 178];
      if (n3 > 0.74 && seaMask < 0.55) col = blendRgb(col, rgbOf('coral_pink', [214, 118, 156]), 0.45);
    } else if (n1 > 0.62) {
      col = rgbOf('stone', [126, 128, 130]);
    } else {
      col = blendRgb(rgbOf('grass', [98, 154, 62]), rgbOf('leaves', [64, 118, 42]), n2 > 0.56 ? 0.65 : 0.15);
    }
  } else if (st === 'ocean') {
    // Miami multi-biome ocean: Warm Ocean coral reefs, Underwater Ruins, Kelp Forest, Deep Ocean Monument
    const f = (frac + (n1 - 0.5) * 0.05 + 1) % 1;
    const sand = rgbOf('sand', [214, 202, 152]);
    if (f < 0.30 || f > 0.88) {
      // Warm Ocean bright turquoise shallows + vivid branching coral reefs
      isFluid = true;
      col = blendRgb([22, 134, 168], [48, 186, 204], n1);
      if (n2 > 0.44) col = blendRgb(col, [sand[0] * 0.48 + 26, sand[1] * 0.56 + 66, sand[2] * 0.54 + 84], 0.58);
      if (n2 > 0.54 && n3 > 0.44) {
        const reefs = [
          rgbOf('coral_pink', [236, 102, 162]),
          rgbOf('coral_yellow', [244, 208, 68]),
          rgbOf('coral_blue', [58, 138, 242]),
          rgbOf('coral_purple', [182, 82, 224]),
          rgbOf('coral_red', [226, 72, 72]),
        ];
        col = blendRgb(col, reefs[Math.floor(n3 * 25) % reefs.length], 0.72);
      }
    } else if (f < 0.52) {
      // Sunlit Underwater Ruins: sandstone & stone-brick ruins + warm coral pockets
      isFluid = true;
      col = blendRgb([18, 118, 156], [36, 164, 188], n1);
      if (n2 > 0.52) col = blendRgb(col, [186, 174, 136], 0.62);
      if (n3 > 0.68) col = blendRgb(col, [94, 212, 198], 0.55);
    } else if (f < 0.72) {
      // Kelp Forest & Shipwreck: rich emerald-teal kelp beds over sandy seabed
      isFluid = true;
      col = blendRgb([14, 96, 128], [26, 138, 150], n1);
      if (n2 > 0.45) col = blendRgb(col, [32, 146, 106], clamp((n2 - 0.45) * 2.2, 0.25, 0.85));
      if (n3 > 0.78 && n2 > 0.55) col = blendRgb(col, [148, 104, 62], 0.65);
    } else {
      // Deep Ocean & Prismarine Monument trench
      isFluid = true;
      col = blendRgb([10, 56, 114], [18, 94, 154], n1);
      if (n2 > 0.58) col = blendRgb(col, [62, 168, 154], 0.65);
      if (n3 > 0.76 && n2 > 0.52) col = blendRgb(col, [168, 246, 236], 0.75);
    }
  } else if (st === 'nether') {
    // Las Vegas real Minecraft Nether: Crimson Forest, Fortress/Bastion over Lava Sea, Warped Forest, Basalt/Soul Valley
    const f = (frac + (n1 - 0.5) * 0.05 + 1) % 1;
    const nr = rgbOf('netherrack', [112, 38, 36]);
    const cr = rgbOf('crimson_nylium', [168, 34, 46]);
    const wp = rgbOf('warped_nylium', [28, 148, 138]);
    const bs = rgbOf('basalt', [64, 64, 76]);
    const blk = rgbOf('blackstone', [44, 40, 48]);
    const lavaC = blendRgb([232, 82, 14], [255, 168, 36], n2);
    if (n1 < 0.34 && dTrack > 22) {
      isFluid = true;
      col = lavaC;
    } else if (f < 0.28 || f > 0.88) {
      // Crimson Forest: scarlet nylium + crimson wart + shroomlight flecks
      col = blendRgb(nr, cr, clamp(n1 * 1.25, 0.25, 0.95));
      if (n2 > 0.62) col = blendRgb(col, [196, 36, 52], 0.68);
      if (n3 > 0.78 && n2 > 0.5) col = blendRgb(col, [252, 198, 84], 0.78);
    } else if (f < 0.52) {
      // Nether Fortress & Bastion Bridge spanning molten lava sea
      if (n1 < 0.46 && dTrack > 18) { isFluid = true; col = lavaC; }
      else col = blendRgb(blk, [96, 38, 42], n2 > 0.5 ? 0.68 : 0.25);
      if (!isFluid && n3 > 0.78) col = blendRgb(col, [242, 178, 52], 0.58);
    } else if (f < 0.74) {
      // Warped Forest: vivid cyan-teal nylium & fungi contrasting against lava lakes
      col = blendRgb(nr, wp, clamp(0.45 + n1 * 0.85, 0.35, 0.96));
      if (n2 > 0.58) col = blendRgb(col, [34, 192, 176], 0.72);
      if (n3 > 0.80) col = blendRgb(col, [250, 196, 86], 0.65);
    } else {
      // Basalt Deltas & Soul Sand Valley
      col = blendRgb(bs, [74, 56, 46], n2 > 0.54 ? 0.62 : 0.2);
      if (n3 > 0.78) col = blendRgb(col, [72, 214, 242], 0.72); // soul-fire braziers
    }
  } else if (st === 'badlands') {
    const band = Math.floor((n1 * 10 + n2 * 2) % 5);
    const pal = [rgbOf('red_sand', [194, 104, 52]), rgbOf('tc_orange', [168, 92, 50]), rgbOf('tc_red', [144, 62, 46]), rgbOf('tc_yellow', [192, 142, 64]), rgbOf('tc_brown', [112, 68, 48])];
    col = pal[band];
  } else if (st === 'desert') {
    if (n1 < 0.25 && dTrack > 32) { isFluid = true; col = [40, 146, 170]; }
    else if (n1 < 0.30 && dTrack > 26) col = rgbOf('grass', [98, 154, 62]);
    else col = blendRgb(rgbOf('desert_sand', [218, 192, 134]), rgbOf('desert_sandstone', [192, 154, 98]), n2 > 0.56 ? 0.65 : 0.15);
  } else if (st === 'arctic') {
    if (n1 < 0.35 && dTrack > 24) { isFluid = true; col = blendRgb(rgbOf('ice', [144, 186, 232]), rgbOf('packed_ice', [126, 170, 224]), n2); }
    else if (n2 > 0.68) col = rgbOf('packed_ice', [132, 178, 228]);
    else if (n1 > 0.72) col = rgbOf('stone', [124, 128, 136]);
    else col = blendRgb(rgbOf('snow', [228, 236, 244]), [204, 218, 232], n2 * 0.45);
  } else if (st === 'peaks') {
    if (n1 > 0.62) col = rgbOf('snow', [232, 238, 246]);
    else if (n1 > 0.45) col = blendRgb(rgbOf('stone', [126, 130, 136]), rgbOf('gravel', [136, 134, 130]), n2);
    else col = blendRgb(rgbOf('grass', [92, 146, 62]), rgbOf('pine_needles', [54, 94, 48]), n2 > 0.52 ? 0.6 : 0.1);
  } else if (st === 'cherry') {
    col = rgbOf('grass', [104, 164, 68]);
    if (n1 < 0.28 && dTrack > 28) { isFluid = true; col = [48, 142, 184]; }
    else if (n2 > 0.46) col = blendRgb(col, rgbOf('cherry_leaves', [238, 158, 198]), clamp((n2 - 0.46) * 2.4, 0.25, 0.92));
    else if (n1 > 0.72) col = rgbOf('stone', [130, 132, 136]);
  } else if (st === 'darkforest') {
    col = blendRgb(rgbOf('grass', [86, 134, 52]), rgbOf('darkoak_leaves_o', [44, 78, 32]), clamp(n2 * 1.15, 0.2, 0.9));
    if (n1 > 0.66) col = blendRgb(col, rgbOf('coniferous_litter', [112, 86, 52]), 0.6);
  } else if (st === 'jungle') {
    if (n1 < 0.28 && dTrack > 28) { isFluid = true; col = [36, 128, 132]; }
    else col = blendRgb(rgbOf('jungleleaves', [56, 128, 36]), rgbOf('grass', [92, 152, 48]), n2 > 0.55 ? 0.25 : 0.7);
    if (n3 > 0.78 && n2 > 0.5) col = rgbOf('mossycobble', [98, 114, 86]);
  } else if (st === 'taiga') {
    col = blendRgb(rgbOf('grass', [88, 132, 64]), rgbOf('pine_needles', [48, 86, 52]), n2 > 0.44 ? 0.78 : 0.2);
    if (n1 > 0.64) col = blendRgb(col, rgbOf('coniferous_litter', [118, 92, 58]), 0.65);
    else if (n1 < 0.24 && dTrack > 30) { isFluid = true; col = [46, 124, 168]; }
  } else {
    // plains / meadow
    if (n1 < 0.24 && dTrack > 32) { isFluid = true; col = [52, 138, 184]; }
    else col = blendRgb(rgbOf('grass', [106, 164, 62]), rgbOf('leaves', [64, 122, 44]), n2 > 0.6 ? 0.65 : 0.12);
    if (n3 > 0.82 && !isFluid) col = blendRgb(col, [236, 212, 74], 0.45); // meadow wildflowers
  }

  return { r: col[0], g: col[1], b: col[2], h: elev, fluid: isFluid ? 1 : 0 };
}

function paintBiomeTerrainBg(g, W, H, k, B, pts, cx, cz, sc, ox, oy, cellPx) {
  if (!tileRGB && atlasImg.complete && atlasImg.naturalWidth > 0) computeTileColors();
  const cols = Math.ceil(W / cellPx), rows = Math.ceil(H / cellPx);
  const ct = makeCoarseTrack(pts);
  const prevH = new Float32Array(cols);
  const useWorldSample = !!(world && worldKey === k && typeof world.minimapSample === 'function' && (B.style === 'deepdark' || k === 'jeddah' || B.style === 'nether' || k === 'vegas' || B.style === 'ocean' || k === 'miami'));

  for (let ry = -1; ry < rows; ry++) {
    const py = ry * cellPx;
    const wz = cz + (py + cellPx * 0.5 - oy) / sc;
    for (let rx = 0; rx < cols; rx++) {
      const px = rx * cellPx;
      const wx = cx + (px + cellPx * 0.5 - ox) / sc;
      let s;
      if (useWorldSample) {
        const ms = world.minimapSample(Math.floor(wx), Math.floor(wz));
        if (ms) s = ms;
      }
      if (!s) {
        const near = nearestCoarse(ct, wx, wz);
        s = sampleBiomeMapRGB(k, B, wx, wz, near.d, near.frac, ct);
      }
      if (ry < 0) { prevH[rx] = s.h; continue; }
      const dh = s.h - prevH[rx];
      prevH[rx] = s.h;
      let shade = s.fluid
        ? 0.90 + 0.06 * ((rx + ry) & 1)
        : (dh > 0.65 ? 1.08 : dh < -0.65 ? 0.76 : 0.92);
      const r = clamp(Math.round(s.r * shade), 0, 255);
      const gg = clamp(Math.round(s.g * shade), 0, 255);
      const b = clamp(Math.round(s.b * shade), 0, 255);
      g.fillStyle = `rgb(${r},${gg},${b})`;
      g.fillRect(px, py, cellPx, cellPx);
    }
  }
  // Subtle Minecraft map edge vignette so glowing F1 circuit line pops cleanly
  const vg = g.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.25, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0.04)');
  vg.addColorStop(1, 'rgba(0,0,0,0.34)');
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);
}

function drawCircuitOverlay(g, mapped, opts) {
  const M = mapped.length;
  if (M < 4) return;
  const s1Idx = Math.floor(M / 3), s2Idx = Math.floor((2 * M) / 3);
  const { outerW, midW, coreW, glowW, markers, W, H, showChevron } = opts;

  g.lineJoin = 'round'; g.lineCap = 'round';
  // Bold dark casing so circuit is 100% unmistakable against ANY biome texture
  g.beginPath();
  for (let i = 0; i < M; i++) { if (i === 0) g.moveTo(mapped[i][0], mapped[i][1]); else g.lineTo(mapped[i][0], mapped[i][1]); }
  g.closePath();
  g.strokeStyle = 'rgba(0,0,0,0.96)'; g.lineWidth = outerW; g.stroke();
  g.strokeStyle = '#1b1e26'; g.lineWidth = midW; g.stroke();

  // High-contrast glowing S1 (cyan), S2 (yellow), S3 (magenta) sector lines
  const ranges = [[0, s1Idx, SECTOR_COLS[0]], [s1Idx, s2Idx, SECTOR_COLS[1]], [s2Idx, M, SECTOR_COLS[2]]];
  if (glowW > 0) {
    g.save();
    g.globalAlpha = 0.30;
    for (const [a, b, col] of ranges) {
      g.beginPath();
      for (let i = a; i <= b; i++) {
        const pt = mapped[i % M];
        if (i === a) g.moveTo(pt[0], pt[1]); else g.lineTo(pt[0], pt[1]);
      }
      g.strokeStyle = col; g.lineWidth = glowW; g.stroke();
    }
    g.restore();
  }
  for (const [a, b, col] of ranges) {
    g.beginPath();
    for (let i = a; i <= b; i++) {
      const pt = mapped[i % M];
      if (i === a) g.moveTo(pt[0], pt[1]); else g.lineTo(pt[0], pt[1]);
    }
    g.strokeStyle = col; g.lineWidth = coreW; g.stroke();
  }

  if (markers) {
    const drawMarker = (idx, label, col) => {
      const p = mapped[idx % M];
      g.fillStyle = '#000'; g.fillRect(Math.round(p[0]) - 5, Math.round(p[1]) - 5, 10, 10);
      g.fillStyle = col; g.fillRect(Math.round(p[0]) - 3, Math.round(p[1]) - 3, 6, 6);
      g.font = '13px Tiny5, monospace';
      const lx = p[0] > W * 0.76 ? Math.round(p[0]) - 24 : Math.round(p[0]) + 8;
      const ly = p[1] < 24 ? Math.round(p[1]) + 14 : Math.round(p[1]) - 6;
      g.fillStyle = '#000'; g.fillText(label, lx + 1, ly + 1); g.fillText(label, lx - 1, ly);
      g.fillStyle = col; g.fillText(label, lx, ly);
    };
    drawMarker(s1Idx, 'S2', SECTOR_COLS[1]);
    drawMarker(s2Idx, 'S3', SECTOR_COLS[2]);
  }

  // Crisp checkered Start / Finish line perpendicular to track tangent
  const p0 = mapped[0], p1 = mapped[Math.min(2, M - 1)];
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], dl = Math.hypot(dx, dy) || 1;
  const sq = markers ? 3 : 2;
  g.save();
  g.translate(p0[0], p0[1]);
  g.rotate(Math.atan2(dy / dl, dx / dl));
  g.fillStyle = '#000';
  g.fillRect(-sq - 1, -sq * 2 - 1, sq * 2 + 2, sq * 4 + 2);
  for (let r = -2; r < 2; r++) for (let col = 0; col < 2; col++) {
    g.fillStyle = (r + col) & 1 ? '#111' : '#fff';
    g.fillRect(col * sq - sq, r * sq, sq, sq);
  }
  g.restore();

  if (showChevron) {
    const aIdx = Math.min(Math.max(4, Math.floor(M * 0.045)), M - 2);
    const pa = mapped[aIdx], pb = mapped[aIdx + 1];
    g.save();
    g.translate(pa[0], pa[1]);
    g.rotate(Math.atan2(pb[1] - pa[1], pb[0] - pa[0]));
    g.beginPath(); g.moveTo(7, 0); g.lineTo(-4, -5); g.lineTo(-1.5, 0); g.lineTo(-4, 5); g.closePath();
    g.fillStyle = '#ffffff'; g.fill();
    g.lineWidth = 1.5; g.strokeStyle = '#000'; g.stroke();
    g.restore();
  }
}

function makeTrackThumb(k, B, size = 84) {
  const key = k + '|' + size;
  let src = trackThumbCache.get(key);
  if (!src) {
    src = document.createElement('canvas'); src.width = src.height = size;
    const g = src.getContext('2d'); g.imageSmoothingEnabled = false;
    const pts = TRACKS[k];
    if (pts && pts.length >= 4) {
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (let i = 0; i < pts.length; i++) {
        const x = pts[i][0], z = pts[i][1];
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
      }
      const pad = Math.round(size * 0.13);
      const spanX = Math.max(1, maxX - minX), spanZ = Math.max(1, maxZ - minZ);
      const sc = Math.min((size - pad * 2) / spanX, (size - pad * 2) / spanZ);
      const cx = (minX + maxX) * 0.5, cz = (minZ + maxZ) * 0.5;
      const ox = size * 0.5, oy = size * 0.5;
      paintBiomeTerrainBg(g, size, size, k, B, pts, cx, cz, sc, ox, oy, size >= 80 ? 3 : 2);
      const mapped = [];
      const step = Math.max(1, Math.floor(pts.length / 160));
      for (let i = 0; i < pts.length; i += step) mapped.push([ox + (pts[i][0] - cx) * sc, oy + (pts[i][1] - cz) * sc]);
      drawCircuitOverlay(g, mapped, { outerW: 6.2, midW: 4.4, coreW: 2.3, glowW: 4.8, markers: false, W: size, H: size, showChevron: false });
    } else {
      g.drawImage(tileCanvas(A[B.icon] ?? A.stone, 3), 0, 0, size, size);
    }
    trackThumbCache.set(key, src);
  }
  const out = document.createElement('canvas'); out.width = out.height = size;
  out.className = 'px';
  const og = out.getContext('2d'); og.imageSmoothingEnabled = false;
  og.drawImage(src, 0, 0);
  return out;
}

const showcaseAnim = { key: null, base: null, pts: null, phase: 0, acc: 0 };

function buildShowcaseMap(k) {
  if (showcaseMapCache.has(k)) return showcaseMapCache.get(k);
  const pts = TRACKS[k];
  const B = BIOMES[k] || {};
  const W = 480, H = 228;
  const base = document.createElement('canvas'); base.width = W; base.height = H;
  const g = base.getContext('2d');
  g.imageSmoothingEnabled = false;
  if (!pts || pts.length < 4) return { base, pts: [] };

  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < pts.length; i++) {
    const x = pts[i][0], z = pts[i][1];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
  }
  const padX = 44, padY = 26;
  const spanX = Math.max(1, maxX - minX), spanZ = Math.max(1, maxZ - minZ);
  const sc = Math.min((W - padX * 2) / spanX, (H - padY * 2) / spanZ);
  const cx = (minX + maxX) * 0.5, cz = (minZ + maxZ) * 0.5;
  const ox = W * 0.5, oy = H * 0.5;

  // Authentic Minecraft biome terrain background underneath the F1 circuit layout
  paintBiomeTerrainBg(g, W, H, k, B, pts, cx, cz, sc, ox, oy, 4);

  // Subtle Minecraft map chunk grid overlay
  g.strokeStyle = 'rgba(255,255,255,0.055)'; g.lineWidth = 1;
  for (let x = 24; x < W; x += 32) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, H); g.stroke(); }
  for (let y = 24; y < H; y += 32) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }

  const mapped = [];
  const step = pts.length > 480 ? 2 : 1;
  for (let i = 0; i < pts.length; i += step) {
    mapped.push([ox + (pts[i][0] - cx) * sc, oy + (pts[i][1] - cz) * sc]);
  }
  drawCircuitOverlay(g, mapped, { outerW: 11.5, midW: 8.2, coreW: 3.8, glowW: 7.5, markers: true, W, H, showChevron: true });

  const built = { base, pts: mapped };
  showcaseMapCache.set(k, built);
  return built;
}

function tickTrackShowcase(dt) {
  if (screen !== 'tracks') return;
  const cv = $('trackMapCv');
  if (!cv || !showcaseAnim.base || !showcaseAnim.pts || showcaseAnim.pts.length < 4) return;
  showcaseAnim.phase = (showcaseAnim.phase + dt * 0.14) % 1;
  showcaseAnim.acc += dt;
  if (dt > 0 && showcaseAnim.acc < 0.04) return;
  showcaseAnim.acc = 0;
  const g = cv.getContext('2d');
  g.clearRect(0, 0, cv.width, cv.height);
  g.drawImage(showcaseAnim.base, 0, 0);
  const pts = showcaseAnim.pts, M = pts.length;
  const f = showcaseAnim.phase * M;
  const i0 = Math.floor(f) % M, i1 = (i0 + 1) % M, t = f - Math.floor(f);
  const x = pts[i0][0] + (pts[i1][0] - pts[i0][0]) * t;
  const y = pts[i0][1] + (pts[i1][1] - pts[i0][1]) * t;
  const secIdx = showcaseAnim.phase < 1 / 3 ? 0 : showcaseAnim.phase < 2 / 3 ? 1 : 2;
  g.fillStyle = '#000';
  g.fillRect(Math.round(x) - 6, Math.round(y) - 6, 12, 12);
  g.fillStyle = SECTOR_COLS[secIdx];
  g.fillRect(Math.round(x) - 4, Math.round(y) - 4, 8, 8);
  g.fillStyle = '#fff';
  g.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4);
}

function renderTrackShowcase(k) {
  const scEl = $('trackShowcase');
  if (!scEl) return;
  const B = BIOMES[k];
  if (!B) return;
  const acc = biomeAccent(k);
  const pb = getTrackBest(k);
  const featured = k === 'jeddah';
  scEl.style.setProperty('--sc-accent', acc);

  if (showcaseAnim.key !== k) {
    const built = buildShowcaseMap(k);
    showcaseAnim.key = k;
    showcaseAnim.base = built.base;
    showcaseAnim.pts = built.pts;
    showcaseAnim.phase = 0;
  }

  scEl.innerHTML = `<div class="scHdr">
      <div class="scIcon" id="scIconBox"></div>
      <div class="scTitleBox">
        <div class="scName">${trackFlagHtml(k, B)}<span>${B.circuit}</span></div>
        <div class="scBadgeRow">
          <span class="scBadge">${biomeDisplayName(k, B).toUpperCase()}</span>
          ${featured ? '<span class="tcard-tag">FEATURED</span>' : ''}
        </div>
      </div>
    </div>
    <div class="scMapWrap">
      <canvas id="trackMapCv" width="480" height="228"></canvas>
      <div class="scLegend">
        <span><i style="background:${SECTOR_COLS[0]}"></i>S1</span>
        <span><i style="background:${SECTOR_COLS[1]}"></i>S2</span>
        <span><i style="background:${SECTOR_COLS[2]}"></i>S3</span>
      </div>
    </div>
    <div class="scStats">
      <div class="scStat"><span>LENGTH</span><b>${circuitKm(k)} km</b></div>
      <div class="scStat"><span>TURNS</span><b>${circuitTurns(k)}</b></div>
      <div class="scStat"><span>TYPE</span><b>${biomeSurfaceTag(k, B)}</b></div>
    </div>
    <div class="scPb">
      <div class="scPbTop">
        <div>
          <div class="scPbLbl">PERSONAL BEST${pb.era ? ' · ' + pb.era : ''}</div>
          <div class="scPbTime${pb.time != null ? '' : ' empty'}">${pb.time != null ? fmt(pb.time) : 'NO LAP RECORDED'}</div>
        </div>
        ${pb.hasGhost ? '<span class="scGhostTag">GHOST READY</span>' : ''}
      </div>
      <div class="scSecs">
        <div class="scSec"><span>S1</span><b>${fmtSec(pb.bestSectors[0])}</b></div>
        <div class="scSec"><span>S2</span><b>${fmtSec(pb.bestSectors[1])}</b></div>
        <div class="scSec"><span>S3</span><b>${fmtSec(pb.bestSectors[2])}</b></div>
      </div>
    </div>
    <div class="scActions">
      <button class="mcb emerald" id="scRaceBtn">Race ${B.circuit}<span class="kerb"></span></button>
    </div>`;

  const iconBox = $('scIconBox');
  if (iconBox) iconBox.appendChild(makeTrackThumb(k, B));
  const raceBtn = $('scRaceBtn');
  if (raceBtn) raceBtn.onclick = () => startRace();
  tickTrackShowcase(0);
}

function renderTracks() {
  const all = orderedBiomes();
  const countEl = $('trackCount');
  if (countEl) countEl.textContent = `${all.length} CIRCUITS`;

  const filtEl = $('trackFilters');
  if (filtEl) {
    filtEl.innerHTML = '';
    for (const f of TRACK_FILTERS) {
      const b = document.createElement('button');
      b.className = 'fchip' + (trackFilter === f.id ? ' sel' : '');
      const n = f.match ? all.filter((k) => f.match(k, BIOMES[k])).length : all.length;
      b.textContent = `${f.label} (${n})`;
      b.onclick = () => { if (trackFilter === f.id) return; trackFilter = f.id; renderTracks(); };
      filtEl.appendChild(b);
    }
  }

  const activeF = TRACK_FILTERS.find((f) => f.id === trackFilter) || TRACK_FILTERS[0];
  const visible = activeF.match ? all.filter((k) => activeF.match(k, BIOMES[k])) : all;

  const L = $('trackList'); L.innerHTML = '';
  for (const k of visible) {
    const B = BIOMES[k];
    const featured = k === 'jeddah';
    const accent = biomeAccent(k);
    const pb = getTrackBest(k);
    const r = document.createElement('button');
    r.className = 'tcard' + (featured ? ' featured' : '') + (sel.biome === k ? ' sel' : '');
    r.style.setProperty('--card-accent', accent);

    const thumbWrap = document.createElement('div'); thumbWrap.className = 'tcard-thumb';
    thumbWrap.appendChild(makeTrackThumb(k, B));

    const tagHtml = sel.biome === k
      ? '<span class="tcard-tag selTag">ACTIVE</span>'
      : (featured ? '<span class="tcard-tag">NEW</span>' : '');

    const info = document.createElement('div'); info.className = 'tcard-info';
    info.innerHTML = `<div class="tcard-top"><span class="tcard-title">${trackFlagHtml(k, B)}<span class="tcard-name">${B.circuit}</span></span>${tagHtml}</div>
      <div class="tcard-meta"><span class="tcard-biome"><i></i>${biomeCardName(k, B)}</span></div>
      <div class="tcard-foot"><span>${circuitKm(k)} km · ${circuitTurns(k)}T</span><span class="tcard-best${pb.time != null ? '' : ' empty'}">${pb.time != null ? fmt(pb.time) : 'NO PB'}</span></div>`;

    r.append(thumbWrap, info);
    r.onclick = () => { if (sel.biome === k) return; sel.biome = k; store.set('biome', k); renderTracks(); switchWorld(); };
    r.ondblclick = () => startRace();
    L.appendChild(r);
  }

  renderTrackShowcase(sel.biome);

  const selInfo = $('trackSelInfo');
  if (selInfo) {
    const B = BIOMES[sel.biome];
    selInfo.innerHTML = `${trackFlagHtml(sel.biome, B)}<strong>${B.circuit}</strong><span class="pxt">${biomeDisplayName(sel.biome, B).toUpperCase()} · ${circuitKm(sel.biome)} KM</span>`;
  }
}
async function switchWorld() {
  await ensureWorld();
  if (typeof world?.minimapSample === 'function') {
    showcaseMapCache.delete(sel.biome);
    for (const key of trackThumbCache.keys()) {
      if (key.startsWith(sel.biome + '|')) trackThumbCache.delete(key);
    }
  }
  placeCarAt(world.track.N - 30);
  updateTitleSel();
}

function renderGarage() {
  const tabs = $('eraTabs'); tabs.innerHTML = '';
  for (const k of ERA_ORDER) {
    const b = document.createElement('button');
    b.className = 'tab' + (sel.era === k ? ' sel' : '');
    b.textContent = ERA_TAB_LABELS[k] || k;
    b.onclick = async () => { sel.era = k; sel.team = 0; store.set('era', k); store.set('team', 0); renderGarage(); await ensureCar(); placeCarAt(world.track.N - 30); };
    tabs.appendChild(b);
  }
  const era = ERAS[sel.era];
  $('chassisName').textContent = `Paddock Garage · ${era.sub}`;
  if ($('garageEngine')) $('garageEngine').textContent = era.engine;
  const slots = $('teamSlots'); slots.innerHTML = '';
  slots.style.setProperty('--cols', String(Math.min(5, Math.max(3, era.teams.length))));
  era.teams.forEach((t, i) => {
    const b = document.createElement('button');
    b.className = 'slot' + (sel.team === i ? ' sel' : '');
    b.title = `${sel.era} ${t.name} #${t.num}`;
    b.innerHTML = `<span class="slotSw" style="background:linear-gradient(125deg, ${t.base} 58%, ${t.accent} 58%)"><span class="snum">#${t.num}</span></span>
      <span class="slotLbl"><span class="sname">${t.name}</span><span class="scode">${t.short}</span></span>`;
    b.onclick = async () => { sel.team = i; store.set('team', i); renderGarage(); await ensureCar(); placeCarAt(world.track.N - 30); };
    slots.appendChild(b);
  });
  const t = teamOf(), P = PHYS[sel.era];
  const hp = Math.round((P.powerICE + P.powerERS) / 745.7);
  const topKmh = P.gearsKmh[P.gearsKmh.length - 1];
  const bar = (label, valTxt, frac) => `<div class="stat"><div class="statLbl"><span>${label}</span><b>${valTxt}</b></div><div class="bar"><i style="width:${Math.round(clamp(frac, 0.1, 1) * 100)}%"></i></div></div>`;
  const aeroTag = P.mode === 'active' ? 'Active Aero' : 'Fixed Aero';
  $('tip').innerHTML = `<div class="tnRow"><span class="tn">${t.name} #${t.num}</span><span class="tb">${ERA_TAB_LABELS[sel.era] || sel.era}</span></div>
    <div class="statGrid">
      ${bar('Power', hp + ' HP', hp / 1080)}
      ${bar('Downforce', P.claZ.toFixed(1) + ' Cl', P.claZ / 4.8)}
      ${bar('Top Speed', topKmh + ' km/h', (topKmh - 270) / 95)}
      ${bar('Rev Limit', (P.rpmMax / 1000).toFixed(1) + 'k RPM', (P.rpmMax - 9000) / 11000)}
    </div>
    <div class="tg">${P.mass} kg · ${P.gearsKmh.length}-speed · ${P.mu.toFixed(2)} μ grip · ${aeroTag}</div>`;
}

function optBtn(label, get, cycle) {
  const b = document.createElement('button'); b.className = 'mcb';
  const lbl = document.createElement('span'); lbl.className = 'optLbl'; lbl.textContent = label;
  const val = document.createElement('b'); val.className = 'optVal';
  b.append(lbl, val);
  const upd = () => {
    const v = String(get());
    val.textContent = v;
    val.className = 'optVal' + (v === 'On' ? ' on' : v === 'Off' ? ' off' : '');
  };
  b.onclick = () => { cycle(); upd(); syncOptionsSummary(); };
  upd();
  return b;
}
function syncOptionsSummary() {
  const Q = QUALITY[settings.q];
  const badge = $('optPresetBadge');
  if (badge) badge.textContent = `RTX ${Q.name.toUpperCase()}`;
  const rtxTag = $('optRtxTag');
  if (rtxTag) rtxTag.textContent = Q.pbr ? (Q.postQ > 0 ? 'VIBRANT RTX + BLOOM' : 'VIBRANT SHADERS') : 'FAST VOXEL';
  const pDesc = $('optPresetDesc');
  if (pDesc) {
    const descs = [
      'Maximum FPS direct voxel lighting, compact 420m horizon, zero post-processing.',
      'Crisp BSL/Complementary PBR shaders, 1024px shadows, clouds & 620m horizon.',
      'Full Luminous RTX bloom, volumetric sky clouds, sunbeams, 2048px shadows & 850m horizon.',
      'Maximum 1100m vista draw distance, high-density voxel flora, full RTX bloom & crisp Retina DPR.',
    ];
    pDesc.textContent = descs[settings.q] || descs[2];
  }
  const assistTag = $('optAssistTag');
  if (assistTag) {
    const nAssists = (settings.tc > 0 ? 1 : 0) + (settings.abs ? 1 : 0) + (settings.steer ? 1 : 0);
    assistTag.textContent = nAssists === 0 ? 'PRO · NO ASSISTS' : nAssists === 3 ? 'FULL ASSISTS' : `${nAssists}/3 ASSISTS`;
  }
  const sum = $('optGfxSummary');
  if (sum) {
    const sh = SHADOW_SIZES[settings.shadows] || 0;
    const dpr = getBaseDPR().toFixed(2);
    sum.innerHTML = `<div class="optStat"><span>SHADOW MAP</span><b>${sh ? sh + 'px' : 'Off'}</b></div>
      <div class="optStat"><span>HORIZON</span><b>${getRenderRange()}m</b></div>
      <div class="optStat"><span>RENDER DPR</span><b>${dpr}x</b></div>`;
  }
}
function renderOptions() {
  const gfx = $('gfxGrid');
  if (gfx) {
    gfx.innerHTML = '';
    const presetBtn = optBtn('Quality Preset', () => QUALITY[settings.q].name, () => {
      applyPreset((settings.q + 1) % QUALITY.length);
      resize(); applyQuality(); renderOptions();
    });
    presetBtn.classList.add('full');
    const adaptBtn = optBtn('Adaptive 60 FPS', () => (settings.adaptiveFps ? 'On' : 'Off'), () => {
      settings.adaptiveFps = !settings.adaptiveFps;
      store.set('adaptiveFps', settings.adaptiveFps);
      if (!settings.adaptiveFps) resize();
    });
    adaptBtn.classList.add('full');
    gfx.append(
      presetBtn,
      optBtn('Shadows', () => SHADOW_LABELS[settings.shadows], () => {
        settings.shadows = (settings.shadows + 1) % SHADOW_SIZES.length;
        store.set('shadows', settings.shadows); applyQuality();
      }),
      optBtn('Render Distance', () => DIST_LABELS[settings.dist], () => {
        settings.dist = (settings.dist + 1) % DIST_RANGES.length;
        store.set('dist', settings.dist); applyFogDensity();
      }),
      optBtn('Resolution', () => RES_LABELS[settings.resScale], () => {
        settings.resScale = (settings.resScale + 1) % RES_SCALES.length;
        store.set('resScale', settings.resScale); resize();
      }),
      optBtn('Clouds', () => (settings.clouds ? 'On' : 'Off'), () => {
        settings.clouds = !settings.clouds;
        store.set('clouds', settings.clouds); applyQuality();
      }),
      optBtn('Particles', () => (settings.particles ? 'On' : 'Off'), () => {
        settings.particles = !settings.particles;
        store.set('particles', settings.particles); applyQuality();
      }),
      optBtn('FPS / RTX HUD', () => (settings.fps ? 'On' : 'Off'), () => {
        settings.fps = !settings.fps;
        store.set('fps', settings.fps); applyQuality();
      }),
      adaptBtn,
    );
  }
  const g = $('optGrid'); g.innerHTML = '';
  const soundBtn = optBtn('Sound', () => (settings.sound ? 'On' : 'Off'), () => setSound(!settings.sound));
  soundBtn.classList.add('full');
  g.append(
    optBtn('Traction Control', () => ['Off', 'Medium', 'High'][settings.tc], () => { settings.tc = (settings.tc + 1) % 3; store.set('tc', settings.tc); syncAssists(); }),
    optBtn('ABS', () => (settings.abs ? 'On' : 'Off'), () => { settings.abs = !settings.abs; store.set('abs', settings.abs); syncAssists(); }),
    optBtn('Steering Assist', () => (settings.steer ? 'On' : 'Off'), () => { settings.steer = !settings.steer; store.set('steer', settings.steer); syncAssists(); }),
    optBtn('Racing Line', () => (settings.line ? 'On' : 'Off'), () => { settings.line = !settings.line; store.set('line', settings.line); }),
    optBtn('Ghost Car', () => (settings.ghost ? 'On' : 'Off'), () => setGhostEnabled(!settings.ghost)),
    optBtn('Auto-Drive', () => (autoDrive.on ? (autoDrive.recData ? 'Your Lap' : 'AI') : 'Off'), () => toggleAutoDrive()),
    optBtn('Track Walls', () => (settings.walls ? 'On' : 'Off'), () => { settings.walls = !settings.walls; store.set('walls', settings.walls); }),
    optBtn('Camera', () => CAMS[settings.cam], () => cycleCam()),
    optBtn('Speed Units', () => (settings.units === 'kmh' ? 'km/h' : 'mph'), () => { settings.units = settings.units === 'kmh' ? 'mph' : 'kmh'; store.set('units', settings.units); }),
    soundBtn,
  );
  syncOptionsSummary();
  drawVol();
}
function syncAssists() { if (veh) veh.assist = { tc: settings.tc, abs: settings.abs, steer: settings.steer }; }
function cycleCam() {
  settings.cam = (settings.cam + 1) % CAMS.length; store.set('cam', settings.cam); $('camName').textContent = CAMS[settings.cam] + ' · C';
  if (screen === 'race') flash(CAMS[settings.cam] + ' camera', 0.9, '#ffffff');
  look.yaw = look.pitch = 0;
  resetCamState();
}
// mouse look (chase & heli cams): hold the right mouse button and move the mouse to swing the camera
// around the car; let go and it drifts back behind the car
const look = { yaw: 0, pitch: 0, idle: 9, drag: false };
window.addEventListener('mousedown', (e) => { if (e.button === 2 && screen === 'race' && !paused && canOrbitCam(settings.cam)) { look.drag = true; e.preventDefault(); } });
window.addEventListener('mouseup', (e) => { if (e.button === 2) look.drag = false; });
window.addEventListener('blur', () => { look.drag = false; });
window.addEventListener('contextmenu', (e) => { if (screen === 'race') e.preventDefault(); });
window.addEventListener('mousemove', (e) => {
  if (screen !== 'race' || paused || isTouch || !canOrbitCam(settings.cam)) return;
  if (!look.drag || !(e.buttons & 2)) { look.drag = false; return; }
  if (!e.movementX && !e.movementY) return;
  look.yaw = clamp(look.yaw - e.movementX * 0.006, -Math.PI, Math.PI);
  look.pitch = clamp(look.pitch + e.movementY * 0.004, -0.25, 0.9);
  look.idle = 0;
});
function applyQuality() {
  const Q = QUALITY[settings.q];
  const shSize = SHADOW_SIZES[settings.shadows] || 0;
  const vaulted = !!(curBiome && (isDeepDark(curBiome) || curBiome.style === 'nether'));
  const wantShadow = shSize > 0 && !vaulted;
  sun.castShadow = wantShadow;
  renderer.shadowMap.enabled = wantShadow;
  renderer.shadowMap.autoUpdate = wantShadow;
  if (wantShadow && sun.shadow.mapSize.x !== shSize) {
    sun.shadow.mapSize.set(shSize, shSize);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
  const psz = 128;
  if (probe && probe.size !== psz) { probe.rt.dispose(); probe = null; }
  if (Q.probe && !probe) { probe = new EnvProbe(renderer, psz); probe.size = psz; }
  if (!Q.probe && probe) { probe.rt.dispose(); probe = null; }
  car?.setEnv?.(getBiomeEnv()); carStudio();
  if (Q.fx) sharedUniforms.uBump.value = Q.fx.bump;
  swapBlockMats();
  if (curBiome) {
    applyFogDensity();
    applyLightLevels();
    cloudLayer.configure(curBiome, settings.clouds);
    rtx.applyBiome(curBiome, getQualityCfg(), mats);
  }
  debris.mesh.visible = settings.particles;
  if (vfx) {
    vfx.setQuality(Q.key);
    vfx.setEnabled(settings.particles);
    smoke.pts.visible = false;
    weather.p.visible = false;
    skid.mesh.visible = false;
  } else {
    smoke.pts.visible = settings.particles;
    weather.p.visible = settings.particles && weather.active();
  }
  world?.setQuality?.(Q.key, false);
  const fpsEl = $('fpsBox');
  if (fpsEl) fpsEl.classList.toggle('hidden', !settings.fps);
}

// ---- volume slider (always visible) and mute
function setSound(on) {
  settings.sound = on; store.set('sound', on); audio.setMuted(!on); drawVol();
}
function drawVol() {
  const v = settings.vol;
  const pct = (v * 100) + '%';
  $('volFill').style.width = pct;
  $('volKnob').style.left = pct;
  $('volTxt').textContent = settings.sound ? 'Volume: ' + Math.round(v * 100) + '%' : 'Muted';
  $('vol').classList.toggle('muted', !settings.sound);
  const ovFill = $('optVolFill'), ovKnob = $('optVolKnob'), ovVal = $('optVolVal');
  if (ovFill) ovFill.style.width = pct;
  if (ovKnob) ovKnob.style.left = pct;
  if (ovVal) {
    ovVal.textContent = settings.sound ? Math.round(v * 100) + '%' : 'MUTED';
    ovVal.style.color = settings.sound ? '#80ff20' : '#ff7878';
  }
}
{
  const bindVolSlider = (bar) => {
    if (!bar) return;
    let id = null;
    const setFrom = (e) => {
      const r = bar.getBoundingClientRect();
      // the app may be turned sideways on phones: measure along the bar's own axis
      const f = view.rot ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width;
      settings.vol = Math.round(clamp(f, 0, 1) * 100) / 100;
      store.set('vol', settings.vol);
      if (!settings.sound && settings.vol > 0) setSound(true);
      audio.init().then(() => { audio.setVolume(settings.vol); audio.resume(); });
      drawVol();
    };
    bar.addEventListener('pointerdown', (e) => { id = e.pointerId; bar.setPointerCapture(id); setFrom(e); e.preventDefault(); e.stopPropagation(); });
    bar.addEventListener('pointermove', (e) => { if (e.pointerId === id) setFrom(e); });
    const end = (e) => { if (e.pointerId === id) id = null; };
    bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
  };
  bindVolSlider($('volBar'));
  bindVolSlider($('optVolBar'));
  $('volIco').onclick = (e) => { setSound(!settings.sound); e.currentTarget.blur(); };
  drawVol();
}
let optionsReturn = 'title';
$('bRace').onclick = () => startRace();
$('bTracks').onclick = () => showScreen('tracks');
$('bGarage').onclick = () => showScreen('garage');
$('bOptions').onclick = () => { optionsReturn = 'title'; $('options').classList.remove('ingame'); showScreen('options'); };
$('bControls').onclick = () => showScreen('controls');
if ($('qtPrev')) $('qtPrev').onclick = () => stepBiome(-1);
if ($('qtNext')) $('qtNext').onclick = () => stepBiome(1);
if ($('qtPill')) $('qtPill').onclick = () => showScreen('tracks');
if ($('qcPill')) $('qcPill').onclick = () => showScreen('garage');
$('tRace').onclick = () => startRace();
$('tBack').onclick = () => showScreen('title');
$('gRace').onclick = () => startRace();
$('gBack').onclick = () => showScreen('title');
$('oDone').onclick = () => closeOptions();
function closeOptions() {
  if (optionsReturn === 'pause') { $('options').classList.add('hidden'); $('options').classList.remove('ingame'); overlay = 'pause'; $('pause').classList.remove('hidden'); }
  else showScreen('title');
}
$('cDone').onclick = () => showScreen('title');
function playUiSfx(select = false) {
  audio.init().then(() => {
    audio.setVolume(settings.vol);
    audio.setMuted(!settings.sound);
    audio.resume();
    if (select && typeof audio.select === 'function') audio.select();
    else audio.click();
  });
}
document.addEventListener('pointerdown', (e) => {
  const hit = e.target.closest('button, .mcb, .cmdPill, .slot, .tab, .tcard, .fchip, .tbtn, #volBar, #optVolBar, #camName, #legal');
  if (!hit) return;
  const isSelect = !!hit.closest('.tcard, .slot, .tab, .fchip, #volBar, #optVolBar, .optgrid .mcb');
  playUiSfx(isSelect);
});

// ---------------------------------------------------------------- input
const keys = new Set();
window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  keys.add(e.code); if (e.key) keys.add('K:' + e.key.toLowerCase());
  audio.resume();
  if (screen !== 'race') {
    if (e.code === 'Escape' && screen !== 'title' && screen !== 'loading') { showScreen('title'); return; }
    if (screen === 'title' && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
      stepBiome(e.code === 'ArrowRight' ? 1 : -1);
      return;
    }
    if (screen === 'tracks' && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
      const list = orderedBiomes();
      const activeF = TRACK_FILTERS.find((f) => f.id === trackFilter) || TRACK_FILTERS[0];
      const vis = activeF.match ? list.filter((k) => activeF.match(k, BIOMES[k])) : list;
      if (vis.length > 1) {
        const idx = Math.max(0, vis.indexOf(sel.biome));
        const delta = e.code === 'ArrowRight' ? 1 : e.code === 'ArrowLeft' ? -1 : e.code === 'ArrowDown' ? 2 : -2;
        const next = vis[(idx + delta + vis.length) % vis.length];
        if (next !== sel.biome) {
          sel.biome = next; store.set('biome', next); renderTracks(); switchWorld();
          document.querySelector('#trackList .tcard.sel')?.scrollIntoView({ block: 'nearest' });
        }
      }
      return;
    }
    if (screen === 'garage' && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
      if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
        const teams = ERAS[sel.era].teams;
        sel.team = (sel.team + (e.code === 'ArrowRight' ? 1 : -1) + teams.length) % teams.length;
        store.set('team', sel.team);
        renderGarage();
        ensureCar().then(() => placeCarAt(world.track.N - 30));
      } else {
        const ei = ERA_ORDER.indexOf(sel.era);
        sel.era = ERA_ORDER[(ei + (e.code === 'ArrowDown' ? 1 : -1) + ERA_ORDER.length) % ERA_ORDER.length];
        sel.team = 0;
        store.set('era', sel.era); store.set('team', 0);
        renderGarage();
        ensureCar().then(() => placeCarAt(world.track.N - 30));
      }
      return;
    }
    return;
  }
  // in race: Esc opens the menu; inside the menu it steps back (options -> menu -> race)
  if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); if (overlay === 'options') closeOptions(); else togglePause(); return; }
  if (paused) return;
  if (e.code === 'KeyC') { cycleCam(); playUiSfx(true); }
  if (e.code === 'KeyV') { toggleAutoDrive(); playUiSfx(false); }
  if (e.code === 'KeyR') respawn(true);
  if (e.code === 'KeyM') setSound(!settings.sound);
  if (e.code === 'KeyE' && veh) veh.drsReq = !veh.drsReq;
});
window.addEventListener('keyup', (e) => { keys.delete(e.code); if (e.key) { keys.delete('K:' + e.key.toLowerCase()); keys.delete('K:' + e.key); } });
window.addEventListener('blur', () => keys.clear());
// ---- touch: slide-to-steer zone (analog, relative to where the thumb lands) + gas/brake pedals
const touch = { t: false, b: false, s: 0, sOn: false };
if (isTouch) document.documentElement.classList.add('touch');
{
  const zone = $('steerZone'), knob = $('steerKnob'), track = $('steerTrack');
  let sid = null, x0 = 0;
  const span = () => Math.max(60, Math.min(120, view.w * 0.11));
  const setKnob = (v) => { const w = track.clientWidth - 48; knob.style.left = (50 + v * (w / 2) / track.clientWidth * 100) + '%'; };
  zone.addEventListener('pointerdown', (e) => {
    if (sid !== null) return;
    sid = e.pointerId; x0 = appX(e); touch.sOn = true; touch.s = 0;
    zone.setPointerCapture(e.pointerId); zone.classList.add('used'); audio.resume(); e.preventDefault();
  });
  zone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== sid) return;
    const ex = appX(e);
    let d = (ex - x0) / span();
    // let the anchor follow when the thumb goes past full lock, so reversing is instant
    if (d > 1) { x0 = ex - span(); d = 1; } else if (d < -1) { x0 = ex + span(); d = -1; }
    touch.s = Math.sign(d) * Math.pow(Math.abs(d), 1.25);
    setKnob(d);
  });
  const end = (e) => { if (e.pointerId !== sid) return; sid = null; touch.sOn = false; touch.s = 0; setKnob(0); };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  const ped = $('pedals'), ptrs = new Map();
  const which = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (el && el.closest('#tB')) return 'b';
    if (el && el.closest('#tT')) return 't';
    const rb = $('tB').getBoundingClientRect(), rt = $('tT').getBoundingClientRect();
    const db = Math.hypot(e.clientX - (rb.left + rb.right) / 2, e.clientY - (rb.top + rb.bottom) / 2);
    const dtt = Math.hypot(e.clientX - (rt.left + rt.right) / 2, e.clientY - (rt.top + rt.bottom) / 2);
    return db < dtt ? 'b' : 't';
  };
  const sync = () => {
    touch.t = touch.b = false;
    for (const k of ptrs.values()) touch[k] = true;
    $('tT').classList.toggle('on', touch.t); $('tB').classList.toggle('on', touch.b);
  };
  ped.addEventListener('pointerdown', (e) => { ped.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, which(e)); sync(); audio.resume(); e.preventDefault(); });
  ped.addEventListener('pointermove', (e) => { if (ptrs.has(e.pointerId)) { ptrs.set(e.pointerId, which(e)); sync(); } });
  const pend = (e) => { ptrs.delete(e.pointerId); sync(); };
  ped.addEventListener('pointerup', pend); ped.addEventListener('pointercancel', pend);
  $('tPause').onclick = () => togglePause();
  $('tCam').onclick = () => cycleCam();
  $('tReset').onclick = () => respawn(true);
  $('tDrs').onclick = () => { if (veh) { veh.drsReq = !veh.drsReq; $('tDrs').classList.toggle('on', veh.drsReq); } };
  const fs = $('fsBtn');
  const fsOK = isTouch && (document.fullscreenEnabled || document.webkitFullscreenEnabled);
  fs.classList.toggle('hidden', !fsOK);
  fs.onclick = async () => {
    try {
      const el = document.documentElement;
      if (document.fullscreenElement || document.webkitFullscreenElement) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else { await (el.requestFullscreen || el.webkitRequestFullscreen).call(el); try { await window.screen.orientation?.lock?.('landscape'); } catch { /* not allowed */ } }
    } catch { fs.classList.add('hidden'); }
  };
  const orient = () => { $('rotate').classList.add('hidden'); };
  window.addEventListener('resize', orient);
  window.__orient = orient;
}
const inp = { thr: 0, brk: 0, steer: 0, pad: false };
let padY = false;
function readInput(dt) {
  const k = (code, ch) => keys.has(code) || keys.has('K:' + ch);
  let thr = k('KeyW', 'w') || k('ArrowUp', 'arrowup') || touch.t ? 1 : 0;
  let brk = k('KeyS', 's') || k('ArrowDown', 'arrowdown') || keys.has('Space') || touch.b ? 1 : 0;
  let st = (k('KeyD', 'd') || k('ArrowRight', 'arrowright') ? 1 : 0) - (k('KeyA', 'a') || k('ArrowLeft', 'arrowleft') ? 1 : 0);
  let pad = false;
  if (touch.sOn) { pad = true; st = touch.s; }
  if (window.__autoSteer) { pad = true; st = window.__autoSteer(); const pd = window.__autoPedal(); thr = pd[0]; brk = pd[1]; }
  const gps = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const gp of gps) {
    if (!gp) continue;
    const ax = gp.axes[0] || 0, rt = gp.buttons[7]?.value || 0, lt = gp.buttons[6]?.value || 0;
    if (Math.abs(ax) > 0.08 || rt > 0.05 || lt > 0.05) {
      pad = true;
      st = Math.sign(ax) * Math.pow(Math.max(0, Math.abs(ax) - 0.06) / 0.94, 1.6);
      thr = Math.max(thr, rt); brk = Math.max(brk, lt);
    }
    const yb = !!gp.buttons[3]?.pressed; if (yb && !padY) cycleCam(); padY = yb;
    break;
  }
  const r = (cur, tgt, up, down) => cur + clamp(tgt - cur, -down * dt, up * dt);
  const analogPedals = pad && !touch.sOn;
  inp.thr = analogPedals ? thr : r(inp.thr, thr, 6, 10);
  inp.brk = analogPedals ? brk : r(inp.brk, brk, 14, 12);
  inp.steer = touch.sOn ? r(inp.steer, st, 14, 14) : pad ? st : r(inp.steer, st, Math.abs(st) > 0 && Math.sign(st) !== Math.sign(inp.steer) ? 9 : 5, 8);
  inp.pad = pad;
  return inp;
}

// ---------------------------------------------------------------- effects
const skid = (() => {
  const MAX = 3000;
  const pos = new Float32Array(MAX * 4 * 3), col = new Float32Array(MAX * 4);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('a', new THREE.BufferAttribute(col, 1).setUsage(THREE.DynamicDrawUsage));
  const idx = new Uint32Array(MAX * 6);
  for (let i = 0; i < MAX; i++) idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: 'attribute float a; varying float vA; void main(){ vA=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'varying float vA; void main(){ gl_FragColor=vec4(0.03,0.03,0.035,vA*0.45); }',
  });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false;
  let n = 0;
  const lastX = new Float32Array(4), lastY = new Float32Array(4), lastZ = new Float32Array(4), lastOk = new Uint8Array(4);
  return {
    mesh,
    clear() { pos.fill(0); col.fill(0); g.attributes.position.needsUpdate = true; g.attributes.a.needsUpdate = true; lastOk.fill(0); },
    add(w, x, y, z, rx, rz, a) {
      if (!lastOk[w] || a <= 0) {
        if (a > 0) { lastX[w] = x; lastY[w] = y; lastZ[w] = z; lastOk[w] = 1; } else lastOk[w] = 0;
        return;
      }
      const px = lastX[w], py = lastY[w], pz = lastZ[w];
      const dx = x - px, dz = z - pz;
      if (dx * dx + dz * dz < 0.25) return;
      const hw = 0.17, i = n % MAX; n++;
      const o = i * 12, rxw = rx * hw, rzw = rz * hw;
      pos[o] = px - rxw; pos[o + 1] = py; pos[o + 2] = pz - rzw;
      pos[o + 3] = px + rxw; pos[o + 4] = py; pos[o + 5] = pz + rzw;
      pos[o + 6] = x + rxw; pos[o + 7] = y; pos[o + 8] = z + rzw;
      pos[o + 9] = x - rxw; pos[o + 10] = y; pos[o + 11] = z - rzw;
      const c0 = i * 4;
      col[c0] = col[c0 + 1] = col[c0 + 2] = col[c0 + 3] = a;
      g.attributes.position.needsUpdate = true; g.attributes.a.needsUpdate = true;
      lastX[w] = x; lastY[w] = y; lastZ[w] = z;
    },
  };
})();
scene.add(skid.mesh);

const debris = (() => {
  const N = 300;
  const mat = fogPatch(new THREE.MeshLambertMaterial());
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), mat, N);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false;
  const P = Array.from({ length: N }, () => ({ life: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 1 }));
  const col = new THREE.Color(); let k = 0;
  const dm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
  for (let i = 0; i < N; i++) m.setColorAt(i, col.setRGB(1, 1, 1));
  return {
    mesh: m,
    emit(x, y, z, vx, vz, c, n = 1) {
      for (let j = 0; j < n; j++) {
        const p = P[k = (k + 1) % N];
        p.life = 0.6 + Math.random() * 0.6; p.x = x; p.y = y + 0.1; p.z = z;
        p.vx = vx * 0.3 + (Math.random() - 0.5) * 4; p.vz = vz * 0.3 + (Math.random() - 0.5) * 4; p.vy = 2 + Math.random() * 4;
        p.s = 0.6 + Math.random() * 0.8;
        const v = 0.8 + Math.random() * 0.3;
        m.setColorAt(k, col.setRGB(c[0] * v, c[1] * v, c[2] * v, THREE.SRGBColorSpace));
      }
      m.instanceColor.needsUpdate = true;
    },
    update(dt) {
      for (let i = 0; i < N; i++) {
        const p = P[i];
        if (p.life > 0) { p.life -= dt; p.vy -= 18 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; }
        const s = p.life > 0 ? p.s * Math.min(1, p.life * 3) : 0;
        dm.compose(ps.set(p.x, p.y, p.z), q, sc.set(s, s, s));
        m.setMatrixAt(i, dm);
      }
      m.instanceMatrix.needsUpdate = true;
    },
  };
})();
scene.add(debris.mesh);

const smoke = (() => {
  const N = 240;
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const c = cv.getContext('2d'); const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(cv);
  const pos = new Float32Array(N * 3), al = new Float32Array(N), sz = new Float32Array(N);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('al', new THREE.BufferAttribute(al, 1)); g.setAttribute('sz', new THREE.BufferAttribute(sz, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { map: { value: tex }, scale: { value: 500 } },
    vertexShader: 'attribute float al; attribute float sz; varying float vA; uniform float scale; void main(){ vA=al; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize = sz*scale/-mv.z; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform sampler2D map; varying float vA; void main(){ vec4 t=texture2D(map, gl_PointCoord); gl_FragColor=vec4(vec3(0.82), t.a*vA*0.32); }',
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false;
  const P = Array.from({ length: N }, () => ({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, a: 1 }));
  let k = 0;
  return {
    pts,
    emit(x, y, z, vx, vz, a) {
      const p = P[k = (k + 1) % N];
      p.max = p.life = 1.2 + Math.random() * 0.8; p.x = x; p.y = y + 0.25; p.z = z; p.vx = vx * 0.4 + (Math.random() - 0.5); p.vz = vz * 0.4 + (Math.random() - 0.5); p.vy = 0.6 + Math.random(); p.a = a;
    },
    update(dt) {
      for (let i = 0; i < N; i++) {
        const p = P[i];
        if (p.life > 0) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vx *= 0.97; p.vz *= 0.97; }
        pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
        const t = Math.max(0, p.life / p.max);
        al[i] = p.life > 0 ? t * p.a : 0; sz[i] = 1.2 + (1 - t) * 4;
      }
      g.attributes.position.needsUpdate = true; g.attributes.al.needsUpdate = true; g.attributes.sz.needsUpdate = true;
    },
  };
})();
scene.add(smoke.pts);

const weather = (() => {
  const N = 2200, R = 60;
  const pos = new Float32Array(N * 3), vel = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * R * 2; pos[i * 3 + 1] = Math.random() * 40; pos[i * 3 + 2] = (Math.random() - 0.5) * R * 2; vel[i] = 0.6 + Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ size: 0.16, color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false });
  const p = new THREE.Points(g, mat); p.frustumCulled = false; p.visible = false;
  let kind = null;
  return {
    p,
    active() { return !!kind; },
    set(k) {
      kind = k; p.visible = !!k && settings.particles;
      if (k === 'snow') { mat.color.setHex(0xffffff); mat.size = 0.15; mat.opacity = 0.9; }
      else if (k === 'ash') { mat.color.setHex(0x9a3a14); mat.size = 0.06; mat.opacity = 0.9; }
      else if (k === 'bubbles') { mat.color.setHex(0xd8fbff); mat.size = 0.09; mat.opacity = 0.6; }
      else if (k === 'petals') { mat.color.setHex(0xf6a9cb); mat.size = 0.13; mat.opacity = 0.95; }
    },
    update(dt, cx, cy, cz) {
      if (!kind) return;
      const fall = kind === 'snow' ? 2.0 : kind === 'bubbles' ? -2.6 : kind === 'petals' ? 1.1 : -0.5;
      for (let i = 0; i < N; i++) {
        let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
        y -= fall * vel[i] * dt; x += Math.sin(y * 0.3 + i) * dt * 0.6;
        const rx = x - cx, rz = z - cz;
        if (rx > R) x -= 2 * R; if (rx < -R) x += 2 * R; if (rz > R) z -= 2 * R; if (rz < -R) z += 2 * R;
        if (y < cy - 8) y += 40; if (y > cy + 32) y -= 40;
        pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
      }
      g.attributes.position.needsUpdate = true;
    },
  };
})();
scene.add(weather.p);

// Optional unified VFX manager from fx.js (sparks, voxel tyre smoke, skidmarks, biome weather)
const vfx = typeof fx.createVFX === 'function' ? fx.createVFX({ quality: QUALITY[settings.q].key }) : null;
if (vfx) {
  scene.add(vfx.group);
  smoke.pts.visible = false;
  weather.p.visible = false;
  skid.mesh.visible = false;
}

// ---------------------------------------------------------------- Spectral Minecraft Ghost Car & Sector Splits
const ghostSys = (() => {
  const uniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 1 },
    uColor: { value: new THREE.Color(0x38f4ff) },
    uRim: { value: new THREE.Color(0xd8ffff) },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    vertexShader: `varying vec3 vN; varying vec3 vW; varying vec3 vV;
      void main(){
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `uniform float uTime, uOpacity; uniform vec3 uColor, uRim;
      varying vec3 vN, vW, vV;
      void main(){
        float ndv = abs(dot(normalize(vN), normalize(vV)));
        float fres = pow(1.0 - clamp(ndv, 0.0, 1.0), 2.1);
        float scan = 0.84 + 0.16 * step(0.45, fract(vW.y * 7.0 - uTime * 2.4));
        float grid = 0.90 + 0.10 * step(0.14, fract(vW.x * 4.0)) * step(0.14, fract(vW.z * 4.0));
        vec3 col = mix(uColor, uRim, fres * 0.85) * scan * grid;
        float alpha = clamp(0.24 + fres * 0.62, 0.0, 0.88) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }`,
  });
  const edgeMat = new THREE.MeshBasicMaterial({
    color: 0x70ffff, transparent: true, opacity: 0.55, depthWrite: false, wireframe: true,
  });

  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  root.visible = false;
  const body = new THREE.Group();
  root.add(body);

  const addBox = (w, h, d, x, y, z, parent = body, wire = false) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, mat);
    m.position.set(x, y, z);
    m.renderOrder = 6;
    parent.add(m);
    if (wire) {
      const e = new THREE.Mesh(g, edgeMat);
      e.position.copy(m.position);
      e.scale.setScalar(1.015);
      e.renderOrder = 7;
      parent.add(e);
    }
    return m;
  };

  // Crisp voxel-proportioned F1 ghost silhouette (+Z forward)
  addBox(1.62, 0.10, 3.85, 0, 0.16, -0.05, body, true);   // Floor & plank
  addBox(0.56, 0.34, 1.75, 0, 0.36, 1.45, body, true);    // Nose cone
  addBox(1.92, 0.09, 0.52, 0, 0.20, 2.38, body, true);    // Front wing mainplane
  addBox(0.08, 0.28, 0.56, -0.94, 0.28, 2.36);            // Front wing endplate L
  addBox(0.08, 0.28, 0.56, 0.94, 0.28, 2.36);             // Front wing endplate R
  addBox(0.76, 0.44, 1.75, 0, 0.44, -0.10, body, true);   // Monocoque & cockpit tub
  addBox(0.52, 0.44, 1.25, 0, 0.72, -0.62, body, true);   // Airbox & engine cover
  addBox(0.10, 0.28, 0.95, 0, 0.94, -1.18);               // Shark fin
  addBox(0.30, 0.26, 0.30, 0, 0.76, 0.06);                // Driver helmet voxel
  addBox(0.58, 0.07, 0.07, 0, 0.88, 0.36);                // Halo bar
  addBox(0.46, 0.36, 1.85, -0.58, 0.38, -0.45, body, true); // Sidepod L
  addBox(0.46, 0.36, 1.85, 0.58, 0.38, -0.45, body, true);  // Sidepod R
  addBox(1.16, 0.09, 0.42, 0, 0.92, -2.06, body, true);   // Rear wing mainplane
  addBox(0.08, 0.58, 0.52, -0.58, 0.72, -2.02);           // Rear wing endplate L
  addBox(0.08, 0.58, 0.52, 0.58, 0.72, -2.02);            // Rear wing endplate R

  const wheels = [];
  const wGeo = new THREE.BoxGeometry(0.38, 0.68, 0.68);
  const wheelCoords = [[-0.86, 0.34, 1.48], [0.86, 0.34, 1.48], [-0.90, 0.34, -1.42], [0.90, 0.34, -1.42]];
  for (const [wx, wy, wz] of wheelCoords) {
    const wm = new THREE.Mesh(wGeo, mat);
    wm.position.set(wx, wy, wz);
    wm.renderOrder = 6;
    root.add(wm);
    wheels.push(wm);
  }
  scene.add(root);

  let data = null;     // { n, time, era, t, x, y, z, yaw, pitch, roll }
  let rec = [];        // flat quantized [t_ms, x10, y10, z10, yaw1000, pitch1000, roll1000]
  let recNextT = 0;
  let cursor = 0;
  const pose = { active: false, x: 0, y: 0, z: 0, yaw: 0 };

  function unpack(raw) {
    if (!raw || !Array.isArray(raw.pts) || raw.pts.length < 14) return null;
    const n = Math.floor(raw.pts.length / 7);
    const t = new Float32Array(n), x = new Float32Array(n), y = new Float32Array(n), z = new Float32Array(n);
    const yaw = new Float32Array(n), pitch = new Float32Array(n), roll = new Float32Array(n);
    const p = raw.pts;
    for (let i = 0; i < n; i++) {
      const o = i * 7;
      t[i] = p[o] * 0.001;
      x[i] = p[o + 1] * 0.1;
      y[i] = p[o + 2] * 0.1;
      z[i] = p[o + 3] * 0.1;
      yaw[i] = p[o + 4] * 0.001;
      pitch[i] = p[o + 5] * 0.001;
      roll[i] = p[o + 6] * 0.001;
    }
    return { n, time: raw.time || t[n - 1], era: raw.era || '', t, x, y, z, yaw, pitch, roll };
  }

  return {
    root,
    pose,
    hasData() { return !!(data && data.n >= 2); },
    load(biome) {
      data = unpack(store.get('ghost.' + biome, null));
      cursor = 0;
      pose.active = false;
      root.visible = false;
      syncGhostHudBadge();
    },
    resetRec() {
      rec.length = 0;
      recNextT = 0;
      cursor = 0;
    },
    sampleRec(lapT, x, y, z, yaw, pitch, roll, force = false) {
      if (!force && lapT < recNextT) return;
      if (rec.length >= 2100 * 7) return;
      rec.push(
        Math.round(lapT * 1000),
        Math.round(x * 10), Math.round(y * 10), Math.round(z * 10),
        Math.round(yaw * 1000), Math.round(pitch * 1000), Math.round(roll * 1000),
      );
      recNextT = lapT + 0.15;
    },
    saveRec(biome, era, lapTime, sectors) {
      if (rec.length < 14) return false;
      const payload = { era, time: +lapTime.toFixed(3), sectors, pts: rec.slice() };
      store.set('ghost.' + biome, payload);
      data = unpack(payload);
      cursor = 0;
      syncGhostHudBadge();
      return true;
    },
    hide() {
      root.visible = false;
      pose.active = false;
    },
    update(lapT, dt, nowSec, playerX, playerZ) {
      const show = screen === 'race' && settings.ghost && data && data.n >= 2 && lap.n > 0;
      if (!show) { root.visible = false; pose.active = false; return; }
      const n = data.n, T = data.t;
      if (lapT <= T[0]) cursor = 0;
      else if (lapT >= T[n - 1]) cursor = n - 2;
      else {
        if (cursor >= n - 1 || T[cursor] > lapT) cursor = 0;
        while (cursor < n - 2 && T[cursor + 1] <= lapT) cursor++;
      }
      const i0 = cursor, i1 = Math.min(n - 1, i0 + 1);
      const dtSeg = Math.max(1e-4, T[i1] - T[i0]);
      const f = clamp((lapT - T[i0]) / dtSeg, 0, 1);
      const gx = data.x[i0] + (data.x[i1] - data.x[i0]) * f;
      const gy = data.y[i0] + (data.y[i1] - data.y[i0]) * f;
      const gz = data.z[i0] + (data.z[i1] - data.z[i0]) * f;
      const gyaw = data.yaw[i0] + angDiff(data.yaw[i0], data.yaw[i1]) * f;
      const gpitch = data.pitch[i0] + (data.pitch[i1] - data.pitch[i0]) * f;
      const groll = data.roll[i0] + (data.roll[i1] - data.roll[i0]) * f;

      root.position.set(gx, gy, gz);
      root.rotation.set(gpitch, gyaw, groll);
      const spd = Math.hypot(data.x[i1] - data.x[i0], data.z[i1] - data.z[i0]) / dtSeg;
      for (const wm of wheels) wm.rotation.x += (spd / 0.34) * dt;

      const dist = Math.hypot(gx - playerX, gz - playerZ);
      const op = clamp((dist - 1.5) / 3.4, 0.14, 1.0);
      uniforms.uTime.value = nowSec;
      uniforms.uOpacity.value = op;
      edgeMat.opacity = 0.50 * op;
      root.visible = true;
      pose.active = true; pose.x = gx; pose.y = gy; pose.z = gz; pose.yaw = gyaw;
    },
  };
})();

function syncGhostHudBadge() {
  const tag = $('ghostHudTag');
  if (tag) tag.classList.toggle('hidden', !(settings.ghost && ghostSys.hasData()));
  const pBtn = $('pGhost');
  if (pBtn) pBtn.textContent = 'Ghost Car: ' + (settings.ghost ? 'On' : 'Off');
}
function setGhostEnabled(on) {
  settings.ghost = !!on;
  store.set('ghost', settings.ghost);
  if (!settings.ghost) ghostSys.hide();
  syncGhostHudBadge();
}

// ---------------------------------------------------------------- race flow
const lap = {
  n: 0, start: 0, armed: false, prevS: null, last: null, valid: true,
  splits: [], bestSplits: null, curS: 0,
  secDone: [false, false, false], curSec: [null, null, null],
  secColor: [null, null, null], lastSec: [null, null, null],
};
let raceTime = 0, lights = null, sectorPopT = 0;
const bestKey = () => sel.biome + '|' + sel.era;

function resetLapSectors() {
  lap.secDone = [false, false, false];
  lap.curSec = [null, null, null];
  lap.secColor = [null, null, null];
  syncSectorBoxes();
}
function syncSectorBoxes() {
  const N = world?.track?.N || 1;
  const activeIdx = lap.n > 0 ? (lap.curS < N / 3 ? 0 : lap.curS < (2 * N) / 3 ? 1 : 2) : -1;
  for (let i = 0; i < 3; i++) {
    const el = $('sec' + i);
    if (!el) continue;
    const col = lap.secColor[i];
    el.className = 'secBox' + (col ? ' ' + col : (i === activeIdx ? ' active' : ''));
    const b = el.querySelector('b');
    if (b) b.textContent = lap.curSec[i] != null ? lap.curSec[i].toFixed(2) : '–.––';
  }
}
function showSectorPopup(idx, secTime, color, delta) {
  const pop = $('sectorPop');
  if (!pop) return;
  const colHex = color === 'purple' ? '#d46eff' : color === 'green' ? '#80ff20' : '#ffff55';
  if ($('spBar')) $('spBar').style.background = colHex;
  if ($('spTag')) { $('spTag').textContent = 'S' + (idx + 1); $('spTag').style.color = colHex; }
  if ($('spTime')) $('spTime').textContent = secTime.toFixed(3) + 's';
  const dEl = $('spDelta');
  if (dEl) {
    if (delta != null && Number.isFinite(delta)) {
      dEl.textContent = (delta >= 0 ? '+' : '−') + Math.abs(delta).toFixed(3) + 's';
      dEl.style.color = delta <= 0 ? '#80ff20' : '#ff6666';
    } else {
      dEl.textContent = color === 'purple' ? 'BEST' : '';
      dEl.style.color = colHex;
    }
  }
  pop.classList.remove('hidden');
  sectorPopT = 2.4;
}
function recordSector(idx, secTime) {
  if (secTime <= 0 || !Number.isFinite(secTime)) return;
  lap.secDone[idx] = true;
  lap.curSec[idx] = secTime;
  const key = bestKey();
  const entry = bestSectors[key] || { best: [null, null, null], pb: [null, null, null] };
  const prevBest = entry.best[idx];
  const prevLast = lap.lastSec[idx];
  let color = 'yellow';
  if (lap.valid && (prevBest == null || secTime < prevBest)) {
    color = 'purple';
    entry.best[idx] = +secTime.toFixed(3);
    bestSectors[key] = entry;
    store.set('sectors', bestSectors);
  } else if (prevLast != null && secTime < prevLast) {
    color = 'green';
  }
  const ref = prevBest != null ? prevBest : prevLast;
  const delta = ref != null ? secTime - ref : null;
  lap.secColor[idx] = color;
  syncSectorBoxes();
  showSectorPopup(idx, secTime, color, delta);
  audio.sectorChime?.(color);
}

async function startRace() {
  audio.init().then(() => { audio.setVolume(settings.vol); audio.setMuted(!settings.sound); audio.setEra(sel.era, PHYS[sel.era]); });
  showScreen('loading');
  $('ltitle').textContent = 'Loading terrain';
  $('lstat').textContent = 'Preparing the car…';
  $('lfill').style.width = '5%';
  await ensureWorld();
  await ensureCar();
  if (!car) return;
  audio.setEra(sel.era, PHYS[sel.era]);
  placeCarAt(world.track.N - 30);
  lap.n = 0; lap.armed = false; lap.prevS = null; lap.last = null; lap.valid = true; lap.splits = []; lap.bestSplits = store.get('splits.' + bestKey(), null);
  lap.lastSec = [null, null, null];
  resetLapSectors();
  ghostSys.load(sel.biome);
  ghostSys.resetRec();
  loadAutoDrivePath(sel.biome);
  autoRec.armed = false; autoRec.recording = false; autoRec.buf.length = 0; autoRec.passedHalf = false;
  autoDrive.on = false; autoDrive.inputGrace = 0;
  sectorPopT = 0;
  $('sectorPop')?.classList.add('hidden');
  raceTime = 0; lap.start = 0;
  if (vfx) vfx.clear(); else skid.clear();
  resetCamState();
  const Q = QUALITY[settings.q];
  const preloadRange = getRenderRange();
  world.preloadTrackTiles?.(null, { range: preloadRange, detail: Q.detail });
  let total = null;
  await new Promise((resolve) => {
    const tick = () => {
      const left = world.update(veh.x, veh.z, 45, preloadRange, Q.detail, aheadPts(95));
      if (total === null) total = Math.max(1, left);
      $('lfill').style.width = (8 + 92 * (1 - left / total)).toFixed(0) + '%';
      $('lstat').textContent = 'Building terrain… ' + Math.max(0, total - left) + ' / ' + total;
      if (left <= 0) resolve(); else requestAnimationFrame(tick);
    };
    tick();
  });
  setupHud();
  syncAutoDriveUi();
  showScreen('race');
  canvas.tabIndex = -1; try { canvas.focus({ preventScroll: true }); } catch { /* ignore */ }
  paused = false;
  ensureRacingLine();
  // no start-light countdown: the car is live straight away
  lights = null;
  $('lights').classList.add('hidden');
  flash('GO!', 1.0, '#80ff20');
  renderLights(0);
}
function renderLights(n) {
  const L = $('lights'); L.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const c = document.createElement('div'); c.className = 'col';
    for (let j = 0; j < 2; j++) { const l = document.createElement('div'); l.className = 'lamp' + (i < n ? ' on' : ''); c.appendChild(l); }
    L.appendChild(c);
  }
}
function respawn(manual) {
  const q = world.track.near(veh.x, veh.z);
  placeCarAt(q.d > 1e8 ? 0 : q.s - 3);
  lap.valid = false;
  if (manual) flash('Respawned', 0.8);
}
function backToTitle() {
  paused = false; overlay = null;
  autoDrive.on = false; autoRec.armed = false; autoRec.recording = false;
  document.documentElement.classList.remove('menuopen');
  $('options').classList.remove('ingame');
  $('pause').classList.add('hidden');
  $('lights').classList.add('hidden');
  $('sectorPop')?.classList.add('hidden');
  ghostSys.hide();
  placeCarAt(world.track.N - 30);
  showScreen('title');
  if (audio.ready) audio.update({ rpm: 0, load: 0, boost: 0, lim: 0, gwF: 0, gwA: 0, vol: 0, lp: 1, speed: 0, windMul: 0, slip: 0, onPath: true, offroad: false });
}
let overlay = null; // null | 'pause' | 'options' (in-race menus)
function togglePause() {
  paused = !paused;
  overlay = paused ? 'pause' : null;
  if (paused) {
    syncGhostHudBadge();
    syncAutoDriveUi();
    const pm = $('pauseMeta');
    if (pm) {
      const B = BIOMES[sel.biome], t = teamOf();
      pm.innerHTML = `<span class="pmSide">${trackFlagHtml(sel.biome, B)}<span>${B.circuit}</span></span><span class="pmSide"><i class="pmSw" style="background:linear-gradient(125deg,${t.base} 56%,${t.accent} 56%)"></i><span>#${t.num} ${t.name} · ${sel.era}</span></span>`;
    }
  }
  $('pause').classList.toggle('hidden', !paused);
  $('options').classList.add('hidden'); $('options').classList.remove('ingame');
  document.documentElement.classList.toggle('menuopen', paused);
  // the engine falls silent while the game is paused
  if (paused && audio.ready) audio.update({ rpm: veh ? veh.rpm : 0, load: 0, boost: 0, lim: 0, gwF: 0, gwA: 0, vol: 0, lp: 1, speed: 0, windMul: 0, slip: 0, onPath: true, offroad: false });
  if (!paused) { canvas.focus?.({ preventScroll: true }); keys.clear(); }
}
$('menuBtn').onclick = () => { if (!paused) togglePause(); };
if ($('camName')) $('camName').onclick = () => { if (screen === 'race' && !paused) cycleCam(); };
if ($('btnRecPath')) $('btnRecPath').onclick = () => { if (screen === 'race' && !paused) toggleRecordAutoPath(); };
if ($('btnAutoDrive')) $('btnAutoDrive').onclick = () => { if (screen === 'race' && !paused) toggleAutoDrive(); };
if ($('pAuto')) $('pAuto').onclick = () => { toggleAutoDrive(); if (paused) togglePause(); };
if ($('pRec')) $('pRec').onclick = () => { if (paused) togglePause(); toggleRecordAutoPath(true); };
$('pResume').onclick = togglePause;
document.addEventListener('visibilitychange', () => { if (document.hidden && screen === 'race' && !paused) togglePause(); });
$('pRestart').onclick = () => { togglePause(); startRace(); };
if ($('pGhost')) $('pGhost').onclick = () => setGhostEnabled(!settings.ghost);
$('pOptions').onclick = () => { optionsReturn = 'pause'; overlay = 'options'; $('pause').classList.add('hidden'); renderOptions(); $('options').classList.add('ingame'); $('options').classList.remove('hidden'); };
$('pMenu').onclick = backToTitle;

// ---------------------------------------------------------------- HUD
let xpEls = [];
function setupHud() {
  const xp = $('xp'); xp.innerHTML = ''; xpEls = [];
  for (let i = 0; i < 18; i++) { const e = document.createElement('i'); xp.appendChild(e); xpEls.push(e); }
  const t = teamOf();
  $('teamSw').style.background = `linear-gradient(${t.base} 60%, ${t.accent} 60%)`;
  $('teamLbl').textContent = `#${t.num} ${t.name} · ${sel.era}`;
  $('trkName').textContent = BIOMES[sel.biome].circuit;
  if ($('hudFlag')) {
    const code = trackCountryCode(sel.biome, BIOMES[sel.biome]);
    const hf = $('hudFlag');
    if (code) { hf.src = makePixelFlag(code); hf.alt = COUNTRY_NAMES[code] || code.toUpperCase(); hf.classList.remove('hidden'); }
    else hf.classList.add('hidden');
  }
  vmax = 0;
  $('camName').textContent = CAMS[settings.cam] + ' · C';
  const accent = $('towerAccent');
  if (accent) accent.style.background = `linear-gradient(180deg, ${t.base} 0% 65%, ${t.accent} 65% 100%)`;
  initHudRefs();
  drawMapBase();
}
let msgTimer = 0;
function flash(text, dur = 1.6, color = '#fff') { const m = $('msg'); m.textContent = text; m.style.color = color; m.classList.add('show'); msgTimer = dur; }
let toastT = 0;
function toast(a, b, tile) {
  $('toastA').textContent = a; $('toastB').textContent = b;
  const g = $('toastIcon').getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 16, 16);
  g.drawImage(atlasImg, 0, tile * 16, 16, 16, 0, 0, 16, 16);
  $('toast').classList.add('show'); toastT = 4;
}
const mapCv = $('map'), mapCtx = mapCv.getContext('2d');
let mapBase = null, mapXf = null;
let tileRGB = null;
function computeTileColors() {
  const n = Object.keys(A).length, c = document.createElement('canvas'); c.width = 16; c.height = 16 * n;
  const g = c.getContext('2d'); g.drawImage(atlasImg, 0, 0);
  const d = g.getImageData(0, 0, 16, 16 * n).data;
  tileRGB = [];
  for (let t = 0; t < n; t++) {
    let r = 0, gg = 0, b = 0, k = 0;
    for (let i = t * 256 * 4; i < (t + 1) * 256 * 4; i += 4) if (d[i + 3] > 128) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; k++; }
    tileRGB.push(k ? [r / k, gg / k, b / k] : [0, 0, 0]);
  }
  trackThumbCache.clear();
  showcaseMapCache.clear();
}
// Minecraft "map item" rendering: authentic biome block colours, smooth slope shading,
// tree canopies, water/lava, Jeddah underground cave-biome floor (zero ceiling static!), and glowing F1 circuit line.
function drawMapBase() {
  const m = paintMap(world, mapCv.width, true);
  mapBase = m.canvas; mapXf = m.xf;
  mapDirty = true;
}
// also used for the track-menu thumbnails (full = false: no sector ticks or landmarks)
function paintMap(world, W, full) {
  if (!tileRGB) computeTileColors();
  const t = world.track, b = t.bounds;
  const pad = full ? 12 : 8, span = Math.max(b.maxX - b.minX, b.maxZ - b.minZ) + 60;
  const sc = (W - 2 * pad) / span;
  const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
  const mapXf = (x, z) => [W / 2 + (x - cx) * sc, W / 2 + (z - cz) * sc];
  const c = document.createElement('canvas'); c.width = c.height = W;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  const img = g.createImageData(W, W), D = img.data;
  const prev = new Float32Array(W);
  const isCave = world.st === 'deepdark' || !!world.isCave;
  const isNether = world.st === 'nether';
  const isOcean = world.st === 'ocean' || !!world.under;
  const hasMinimapSample = typeof world.minimapSample === 'function';
  const useSampleMap = isCave || (hasMinimapSample && (isNether || isOcean || world.minimapSample(Math.floor(cx), Math.floor(cz)) != null));

  if (useSampleMap) {
    // Crisp 2D hill-shaded floor-biome minimap for Jeddah caverns, Las Vegas Nether, & Miami Ocean reefs
    const step = W >= 300 ? 2 : 1;
    const cols = Math.ceil(W / step);
    const prevC = new Float32Array(cols);
    const trackPts = [];
    const tStep = Math.max(1, Math.floor(t.N / 96));
    for (let i = 0; i < t.N; i += tStep) trackPts.push([t.X[i], t.Z[i]]);
    const ct = makeCoarseTrack(trackPts);
    const biomeKey = world.B?.key || world.st;

    for (let ry = -1; ry * step < W; ry++) {
      const py0 = ry * step;
      const wz = cz + (py0 + step * 0.5 - W / 2) / sc;
      let prevH = 64, prevFl = false;
      for (let rx = 0; rx < cols; rx++) {
        const px0 = rx * step;
        const wx = cx + (px0 + step * 0.5 - W / 2) / sc;
        let ms = hasMinimapSample ? world.minimapSample(Math.floor(wx), Math.floor(wz)) : null;
        if (!ms) {
          const near = nearestCoarse(ct, wx, wz);
          ms = sampleBiomeMapRGB(biomeKey, world.B || { style: world.st }, wx, wz, near.d, near.frac, ct);
        }
        const h = ms.h ?? 64;
        if (ry < 0) { prevC[rx] = h; continue; }
        const dhY = clamp(h - prevC[rx], -4, 4);
        const dhX = rx > 0 ? clamp(h - prevH, -4, 4) : 0;
        prevC[rx] = h; prevH = h;
        const fl = !!ms.fluid;
        const edge = rx > 0 && fl !== prevFl;
        prevFl = fl;
        const shade = fl
          ? (edge ? 1.12 : 0.90 + 0.06 * ((rx + ry) & 1))
          : clamp(0.92 + (dhY * 0.65 + dhX * 0.45) * 0.068, 0.62, 1.18);
        const r = clamp(Math.round(ms.r * shade), 0, 255);
        const gg = clamp(Math.round(ms.g * shade), 0, 255);
        const bb = clamp(Math.round(ms.b * shade), 0, 255);
        for (let dy = 0; dy < step && py0 + dy < W; dy++) {
          for (let dx = 0; dx < step && px0 + dx < W; dx++) {
            const idx = ((py0 + dy) * W + (px0 + dx)) * 4;
            D[idx] = r; D[idx + 1] = gg; D[idx + 2] = bb; D[idx + 3] = 255;
          }
        }
      }
    }
    g.putImageData(img, 0, 0);
  } else {
    const G = world.treeGrid;
    const leafOf = { oak: A.leaves, bigoak: A.leaves, birch: A.aspen_leaves, spruce: A.pine_needles, tallspruce: A.pine_needles, sequoia: A.pine_needles, giant: A.jungleleaves, jungle: A.jungleleaves, bush: A.jungleleaves, acacia: A.acacia_leaves, palm: A.leaves, oasis_palm: A.leaves, cactus: A.cactus, crimson: A.wart, warped: A.warped_wart, pillar: A.basalt, spire: A.netherrack, glow: A.glowstone, spike: A.packed_ice, cherry: A.cherry_leaves, bigcherry: A.cherry_leaves, darkoak: A.darkoak_leaves, redmush: A.mush_red, brownmush: A.mush_brown };
    const step = W >= 300 ? 2 : 1;
    const cols = Math.ceil(W / step);
    const prevS = new Float32Array(cols);
    const prevFlRow = new Uint8Array(cols);
    for (let ry = -1; ry * step < W; ry++) {
      const py0 = ry * step;
      const wz = cz + (py0 + step * 0.5 - W / 2) / sc;
      let prevH = 64, prevFl = 0;
      for (let rx = 0; rx < cols; rx++) {
        const px0 = rx * step;
        const wx = cx + (px0 + step * 0.5 - W / 2) / sc;
        const c0 = world.column(Math.floor(wx), Math.floor(wz));
        const col = { fluid: c0.fluid, h: c0.h, top: c0.top, kind: c0.kind, smooth: c0.smooth };
        const h = col.fluid === 1 ? world.water : col.fluid === 2 ? world.lava : col.h;
        if (ry < 0) { prevS[rx] = h; prevFlRow[rx] = col.fluid; continue; }
        let tile = col.top;
        if (col.fluid === 1) tile = A.water; else if (col.fluid === 2) tile = A.lava;
        else if (!col.smooth) {
          const tr = world.treeAtCell(Math.floor(wx / G), Math.floor(wz / G));
          if (tr && Math.abs(tr.x - wx) < 3 / Math.max(1, sc) + 2 && Math.abs(tr.z - wz) < 3 / Math.max(1, sc) + 2 && leafOf[tr.type] !== undefined) tile = leafOf[tr.type];
        }
        let rgb = tileRGB[tile] || [128, 128, 128];
        if (world.under) rgb = [rgb[0] * 0.55 + 18, rgb[1] * 0.55 + 60, rgb[2] * 0.55 + 85];
        const shoreEdge = (rx > 0 && col.fluid !== prevFl) || col.fluid !== prevFlRow[rx];
        let shade;
        let rr, gg, bb;
        if (col.fluid === 1) {
          // Water depth tinting + crisp shoreline foam/highlight where rivers, lakes & seas meet land
          const depth = clamp((world.water - col.h) / 14, 0, 1);
          const wShade = shoreEdge ? 1.18 : (1.02 - depth * 0.28 + 0.04 * ((rx + ry) & 1));
          rr = clamp(rgb[0] * wShade + (shoreEdge ? 26 : 0), 0, 255);
          gg = clamp(rgb[1] * wShade + (shoreEdge ? 32 : (1 - depth) * 18), 0, 255);
          bb = clamp(rgb[2] * wShade + (shoreEdge ? 28 : 12), 0, 255);
        } else if (col.fluid === 2) {
          shade = 0.94 + 0.08 * ((rx + ry) & 1);
          rr = clamp(rgb[0] * shade, 0, 255); gg = clamp(rgb[1] * shade, 0, 255); bb = clamp(rgb[2] * shade, 0, 255);
        } else {
          // 2D NW directional hill-shading for rich mountain, canyon & dune relief
          const dhY = clamp(h - prevS[rx], -5, 5);
          const dhX = rx > 0 ? clamp(h - prevH, -5, 5) : 0;
          const slope = dhY * 0.65 + dhX * 0.45;
          shade = clamp(0.88 + slope * 0.072, 0.56, 1.18);
          if (col.kind === 1) shade = Math.max(shade, 0.96);
          rr = clamp(rgb[0] * shade, 0, 255); gg = clamp(rgb[1] * shade, 0, 255); bb = clamp(rgb[2] * shade, 0, 255);
        }
        prevS[rx] = h; prevH = h; prevFl = col.fluid; prevFlRow[rx] = col.fluid;
        for (let dy = 0; dy < step && py0 + dy < W; dy++) {
          for (let dx = 0; dx < step && px0 + dx < W; dx++) {
            const i = ((py0 + dy) * W + (px0 + dx)) * 4;
            D[i] = rr; D[i + 1] = gg; D[i + 2] = bb; D[i + 3] = 255;
          }
        }
      }
    }
    g.putImageData(img, 0, 0);
  }

  // Build mapped circuit polyline for high-contrast track layout overlay
  const mapped = [];
  const stride = Math.max(2, Math.floor(t.N / 260));
  for (let i = 0; i < t.N; i += stride) mapped.push(mapXf(t.X[i], t.Z[i]));
  const M = mapped.length;
  const s1Idx = Math.floor(M / 3), s2Idx = Math.floor((2 * M) / 3);
  const darkMap = isCave || isNether || isOcean;

  g.lineJoin = 'round'; g.lineCap = 'round';
  const traceAll = () => {
    g.beginPath();
    for (let i = 0; i < M; i++) { if (i === 0) g.moveTo(mapped[i][0], mapped[i][1]); else g.lineTo(mapped[i][0], mapped[i][1]); }
    g.closePath();
  };
  // Heavy dark outer casing + inner asphalt road + high-contrast white/silver or glowing sector ribbon
  const kScale = W / 256;
  traceAll();
  g.strokeStyle = 'rgba(0,0,0,0.96)';
  g.lineWidth = Math.max((darkMap ? 9.5 : 8.0) * kScale, 32 * sc);
  g.stroke();
  traceAll();
  g.strokeStyle = darkMap ? '#181e28' : '#262422';
  g.lineWidth = Math.max((darkMap ? 6.8 : 5.6) * kScale, 22 * sc);
  g.stroke();

  if (darkMap) {
    // Glowing S1/S2/S3 sector core makes dark cavern/nether/subsea layouts 100% unmistakable!
    const ranges = [[0, s1Idx, SECTOR_COLS[0]], [s1Idx, s2Idx, SECTOR_COLS[1]], [s2Idx, M, SECTOR_COLS[2]]];
    g.save();
    g.globalAlpha = 0.30;
    for (const [a, b2, col] of ranges) {
      g.beginPath();
      for (let i = a; i <= b2; i++) { const pt = mapped[i % M]; if (i === a) g.moveTo(pt[0], pt[1]); else g.lineTo(pt[0], pt[1]); }
      g.strokeStyle = col; g.lineWidth = Math.max(7.2 * kScale, 18 * sc); g.stroke();
    }
    g.restore();
    for (const [a, b2, col] of ranges) {
      g.beginPath();
      for (let i = a; i <= b2; i++) { const pt = mapped[i % M]; if (i === a) g.moveTo(pt[0], pt[1]); else g.lineTo(pt[0], pt[1]); }
      g.strokeStyle = col; g.lineWidth = Math.max(3.6 * kScale, 11 * sc); g.stroke();
    }
  } else {
    traceAll();
    g.strokeStyle = 'rgba(248,248,252,0.96)';
    g.lineWidth = Math.max(3.6 * kScale, 15 * sc);
    g.stroke();
  }

  if (!full) {
    const [sx, sy] = mapXf(t.X[0], t.Z[0]);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) & 1 ? '#000' : '#fff'; g.fillRect(Math.round(sx) - 4 + i * 2, Math.round(sy) - 4 + j * 2, 2, 2); }
    return { canvas: c, xf: mapXf };
  }
  // F1 sector ticks at 33% (S2 start) and 66% (S3 start)
  const tickR = Math.round(4 * kScale);
  for (let k = 1; k <= 2; k++) {
    const i = Math.floor(t.N * k / 3); const [x, y] = mapXf(t.X[i], t.Z[i]);
    g.fillStyle = '#000'; g.fillRect(Math.round(x) - tickR - 1, Math.round(y) - tickR - 1, (tickR + 1) * 2, (tickR + 1) * 2);
    g.fillStyle = SECTOR_COLS[k]; g.fillRect(Math.round(x) - tickR + 1, Math.round(y) - tickR + 1, (tickR - 1) * 2, (tickR - 1) * 2);
    g.font = `${Math.round(12 * kScale)}px Tiny5, monospace`;
    const lx = x > W * 0.78 ? Math.round(x) - Math.round(24 * kScale) : Math.round(x) + tickR + 4;
    const ly = y < 24 * kScale ? Math.round(y) + Math.round(15 * kScale) : Math.round(y) - tickR;
    g.fillStyle = '#000'; g.fillText('S' + (k + 1), lx + 2, ly + 2);
    g.fillStyle = SECTOR_COLS[k]; g.fillText('S' + (k + 1), lx, ly);
  }
  // Curated surface landmarks only (never spam white squares for cave columns/stalactites on Jeddah!)
  const landmarkColors = {
    pyramid: '#e0b060', well: '#e0d0a0', temple: '#5a8a3a', boulder: '#999',
    cabin: '#a0703a', igloo: '#e8f4ff', iceberg: '#9cc8ff', bridge: '#8a2222', lavaspire: '#ff7020',
    fortress: '#a83428', bastion: '#d4a030', monument: '#48e0d0', shipwreck: '#b07e4a', ruins: '#cfc29a',
  };
  if (!isCave) {
    const st = world.structsNear(b.minX - 200, b.minZ - 200, b.maxX + 200, b.maxZ + 200);
    for (const s2 of st) {
      const col = landmarkColors[s2.type];
      if (!col) continue;
      const [x, y] = mapXf(s2.x, s2.z);
      if (x < 6 || y < 6 || x > W - 6 || y > W - 6) continue;
      g.fillStyle = '#000'; g.fillRect(Math.round(x) - 3, Math.round(y) - 3, 6, 6);
      g.fillStyle = col; g.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4);
    }
  }
  // Checkered start/finish block + forward direction chevron
  const [sx, sy] = mapXf(t.X[0], t.Z[0]);
  const chk = Math.max(2, Math.round(2.5 * kScale));
  const chkHalf = chk * 2;
  g.fillStyle = '#000'; g.fillRect(Math.round(sx) - chkHalf - 2, Math.round(sy) - chkHalf - 2, chkHalf * 2 + 4, chkHalf * 2 + 4);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) & 1 ? '#000' : '#fff'; g.fillRect(Math.round(sx) - chkHalf + i * chk, Math.round(sy) - chkHalf + j * chk, chk, chk); }
  const dIdx = Math.min(Math.max(3, Math.floor(M * 0.045)), M - 2);
  const pa = mapped[dIdx], pb = mapped[dIdx + 1];
  if (pa && pb) {
    g.save();
    g.translate(pa[0], pa[1]);
    g.rotate(Math.atan2(pb[1] - pa[1], pb[0] - pa[0]));
    g.beginPath(); g.moveTo(8 * kScale, 0); g.lineTo(-4.5 * kScale, -5 * kScale); g.lineTo(-1.5 * kScale, 0); g.lineTo(-4.5 * kScale, 5 * kScale); g.closePath();
    g.fillStyle = '#fff'; g.fill();
    g.lineWidth = 1.6 * kScale; g.strokeStyle = '#000'; g.stroke();
    g.restore();
  }
  return { canvas: c, xf: mapXf };
}
// build-time helper: one minimap thumbnail per track (saved as thumbs.png next to the game)
async function makeThumbs(size = 160) {
  await atlasReady;
  const out = document.createElement('canvas'); out.width = size * BIOME_ORDER.length; out.height = size;
  const g = out.getContext('2d');
  for (let i = 0; i < BIOME_ORDER.length; i++) {
    const k = BIOME_ORDER[i], w = new World(BIOMES[k], TRACKS[k], A, {});
    g.drawImage(paintMap(w, size, false).canvas, i * size, 0);
    await new Promise((r) => setTimeout(r, 0));
  }
  return out.toDataURL('image/png');
}
let mapDirty = true, mapLastKey = -1;
function drawMap() {
  if (!mapBase || !mapXf || !veh) return;
  const pt = mapXf(veh.x, veh.z);
  const px = Math.round(pt[0]), py = Math.round(pt[1]);
  const pyaw = Math.round(veh.yaw * 28) & 255;
  const ga = ghostSys.pose.active ? 1 : 0;
  let gx = 0, gy = 0, gyaw = 0;
  if (ga) {
    const gp = mapXf(ghostSys.pose.x, ghostSys.pose.z);
    gx = Math.round(gp[0]); gy = Math.round(gp[1]); gyaw = Math.round(ghostSys.pose.yaw * 20) & 255;
  }
  // Zero-allocation numeric dirty key (skips redraw whenever car & ghost stay on same pixel/heading)
  const key = (px + py * 512 + pyaw * 262144) + ga * (67108864 + gx * 134217728 + gy * 68719476736 + gyaw * 1099511627776);
  if (!mapDirty && key === mapLastKey) return;
  mapDirty = false; mapLastKey = key;
  mapCtx.clearRect(0, 0, mapCv.width, mapCv.height);
  mapCtx.drawImage(mapBase, 0, 0);
  const ms = mapCv.width / 256;
  if (ga) {
    mapCtx.save(); mapCtx.translate(gx, gy); mapCtx.rotate(-ghostSys.pose.yaw + Math.PI);
    mapCtx.beginPath(); mapCtx.moveTo(0, -8 * ms); mapCtx.lineTo(6 * ms, 6 * ms); mapCtx.lineTo(0, 2.5 * ms); mapCtx.lineTo(-6 * ms, 6 * ms); mapCtx.closePath();
    mapCtx.fillStyle = 'rgba(85, 255, 255, 0.90)'; mapCtx.fill(); mapCtx.lineWidth = 2 * ms; mapCtx.strokeStyle = '#001e26'; mapCtx.stroke();
    mapCtx.restore();
  }
  mapCtx.save(); mapCtx.translate(px, py); mapCtx.rotate(-veh.yaw + Math.PI);
  mapCtx.beginPath(); mapCtx.moveTo(0, -10.5 * ms); mapCtx.lineTo(7.2 * ms, 8 * ms); mapCtx.lineTo(0, 3.6 * ms); mapCtx.lineTo(-7.2 * ms, 8 * ms); mapCtx.closePath();
  const tm = teamOf();
  // Crisp outer black shadow casing + team color fill + bright white outline + team accent nose pip
  mapCtx.lineWidth = 4.2 * ms; mapCtx.strokeStyle = '#000'; mapCtx.stroke();
  mapCtx.fillStyle = tm.base; mapCtx.fill();
  mapCtx.lineWidth = 2.0 * ms; mapCtx.strokeStyle = '#fff'; mapCtx.stroke();
  mapCtx.beginPath(); mapCtx.moveTo(0, -8 * ms); mapCtx.lineTo(2.4 * ms, -2 * ms); mapCtx.lineTo(-2.4 * ms, -2 * ms); mapCtx.closePath();
  mapCtx.fillStyle = tm.accent; mapCtx.fill();
  mapCtx.restore();
}
let hudAcc = 0, mapAcc = 0, curClockAcc = 0, vmax = 0;
const hudPrev = {};
let hudDom = null, chipModeEl = null, chipTcEl = null;
function initHudRefs() {
  if (!hudDom) {
    hudDom = {
      vmax: $('vmax'), spd: $('spd'), spdUnit: $('spdUnit') || document.querySelector('#bar .u'),
      gear: $('gearLvl'), rpm: $('rpm'), thr: $('thr').firstElementChild, brk: $('brk').firstElementChild,
      xp: $('xp'), modes: $('modes'), lapN: $('lapN'), cur: $('cur'), last: $('last'), best: $('best'),
      delta: $('delta'), msg: $('msg'), toast: $('toast'), gDot: $('gDot'), gVal: $('gVal'),
      sectorPop: $('sectorPop'),
    };
  }
  hudDom.modes.innerHTML = '';
  chipModeEl = document.createElement('span'); chipModeEl.className = 'chip';
  chipTcEl = document.createElement('span'); chipTcEl.className = 'chip';
  hudDom.modes.append(chipModeEl, chipTcEl);
  for (const k in hudPrev) delete hudPrev[k];
  mapAcc = 1; curClockAcc = 1; mapDirty = true;
}
function setText(key, el, val) { if (hudPrev[key] !== val) { hudPrev[key] = val; el.textContent = val; } }
function updateHud(dt) {
  if (!hudDom) initHudRefs();
  hudAcc += dt; mapAcc += dt; curClockAcc += dt;
  const absU = Math.abs(veh.u);
  if (absU > vmax) vmax = absU;
  const isKmh = settings.units === 'kmh', mul = isKmh ? 3.6 : 2.237;
  const vmaxInt = Math.round(vmax * mul);
  const vmaxKey = vmaxInt * 2 + (isKmh ? 1 : 0);
  if (hudPrev.vmaxKey !== vmaxKey) {
    hudPrev.vmaxKey = vmaxKey;
    hudDom.vmax.textContent = vmaxInt + (isKmh ? ' km/h' : ' mph');
  }
  const P = veh.P;
  const spdInt = Math.round(absU * mul);
  if (hudPrev.spdInt !== spdInt) { hudPrev.spdInt = spdInt; hudDom.spd.textContent = String(spdInt); }
  if (hudDom.spdUnit) setText('unit', hudDom.spdUnit, isKmh ? 'KM/H' : 'MPH');
  const gearCode = veh.gear === -1 ? -1 : (absU < 0.5 && inp.thr < 0.05 && inp.brk < 0.05 ? 0 : veh.gear);
  if (hudPrev.gearCode !== gearCode) {
    hudPrev.gearCode = gearCode;
    hudDom.gear.textContent = gearCode === -1 ? 'R' : gearCode === 0 ? 'N' : String(gearCode);
  }
  const rpm10 = Math.round(veh.rpm / 10) * 10;
  if (hudPrev.rpm10 !== rpm10) { hudPrev.rpm10 = rpm10; hudDom.rpm.textContent = String(rpm10); }
  const thrPct = Math.round(inp.thr * 100), brkPct = Math.round(inp.brk * 100);
  if (hudPrev.thr !== thrPct) { hudPrev.thr = thrPct; hudDom.thr.style.height = thrPct + '%'; }
  if (hudPrev.brk !== brkPct) { hudPrev.brk = brkPct; hudDom.brk.style.height = brkPct + '%'; }
  const frac = clamp((veh.rpm - P.rpmIdle) / (P.rpmMax - P.rpmIdle), 0, 1);
  const lit = Math.round(frac * xpEls.length);
  const flashOn = veh.rpm > P.rpmMax * 0.975 && ((performance.now() & 128) === 0);
  if (hudPrev.flash !== flashOn) { hudPrev.flash = flashOn; hudDom.xp.classList.toggle('flash', flashOn); }
  if (hudPrev.lit !== lit) {
    hudPrev.lit = lit;
    for (let i = 0; i < xpEls.length; i++) xpEls[i].className = i < lit ? (i < 10 ? 'on' : i < 14 ? 'on r' : 'on b') : '';
  }
  let mTxt = 'V8', mCls = 'chip on';
  if (P.mode === 'active') { mTxt = veh.aeroMode > 0.5 ? 'X-MODE' : 'Z-MODE'; mCls = veh.aeroMode > 0.5 ? 'chip on' : 'chip'; }
  else if (P.mode === 'drs') { mTxt = 'DRS'; mCls = veh.drs ? 'chip on' : veh.drsReq ? 'chip warn' : 'chip'; }
  else if (P.mode === 'turbo') {
    const bp = Math.round(veh.boost * 100);
    if (hudPrev.boostPct !== bp) { hudPrev.boostPct = bp; hudPrev.boostTxt = 'BOOST ' + bp; }
    mTxt = hudPrev.boostTxt || 'BOOST 0';
    mCls = veh.boost > 0.7 ? 'chip on' : 'chip';
  }
  setText('mTxt', chipModeEl, mTxt);
  if (hudPrev.mCls !== mCls) { hudPrev.mCls = mCls; chipModeEl.className = mCls; }
  const tcTxt = settings.tc === 0 ? 'TC OFF' : settings.tc === 1 ? 'TC MED' : 'TC HI';
  const tcCls = veh.tcCut > 0.05 ? 'chip warn' : 'chip';
  setText('tcTxt', chipTcEl, tcTxt);
  if (hudPrev.tcCls !== tcCls) { hudPrev.tcCls = tcCls; chipTcEl.className = tcCls; }
  if (hudPrev.lapNum !== lap.n) { hudPrev.lapNum = lap.n; hudDom.lapN.textContent = lap.n ? String(lap.n) : '–'; curClockAcc = 1; }
  const cur = lap.n ? raceTime - lap.start : 0;
  // Throttle live millisecond clock DOM writes to ~30 Hz (silky smooth, half the DOM churn)
  if (curClockAcc >= 0.033) {
    curClockAcc = 0;
    setText('cur', hudDom.cur, fmt(lap.n ? cur : 0));
  }
  const curCol = lap.valid ? '#fff' : '#ff6b6b';
  if (hudPrev.curCol !== curCol) { hudPrev.curCol = curCol; hudDom.cur.style.color = curCol; }
  if (hudPrev.lastVal !== lap.last) { hudPrev.lastVal = lap.last; hudDom.last.textContent = fmt(lap.last); }
  const bestVal = bestTimes[bestKey()];
  if (hudPrev.bestVal !== bestVal) { hudPrev.bestVal = bestVal; hudDom.best.textContent = fmt(bestVal); }
  if (lap.n && lap.bestSplits && hudAcc >= 0.08) {
    hudAcc = 0;
    const fIdx = lap.curS / 10;
    const k0 = Math.floor(fIdx), fracS = fIdx - k0;
    const r0 = lap.bestSplits[k0], r1 = lap.bestSplits[k0 + 1];
    const ref = r0 != null && r1 != null ? lerp(r0, r1, fracS) : r0;
    if (ref != null) {
      const d = cur - ref;
      setText('delta', hudDom.delta, (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(3) + 's');
      const dCol = d > 0 ? '#ff5555' : '#55ff55';
      if (hudPrev.dCol !== dCol) { hudPrev.dCol = dCol; hudDom.delta.style.color = dCol; }
    }
  } else if (!lap.n || !lap.bestSplits) {
    setText('delta', hudDom.delta, '\u00a0');
  }
  const N = world?.track?.N || 1;
  const activeSec = lap.n > 0 ? (lap.curS < N / 3 ? 0 : lap.curS < (2 * N) / 3 ? 1 : 2) : -1;
  if (hudPrev.activeSec !== activeSec) { hudPrev.activeSec = activeSec; syncSectorBoxes(); }
  if (hudDom.gDot && hudDom.gVal) {
    const latG = veh.latG != null ? veh.latG : clamp((veh.ay || 0) / 9.81, -6, 6);
    const longG = veh.longG != null ? veh.longG : clamp((veh.ax || 0) / 9.81, -6, 6);
    const gMag = Math.hypot(latG, longG);
    const gx = Math.round(clamp(-latG / 5.5, -1, 1) * 18);
    const gy = Math.round(clamp(longG / 5.5, -1, 1) * 18);
    const gKey = gx * 64 + gy;
    if (hudPrev.gKey !== gKey) {
      hudPrev.gKey = gKey;
      hudDom.gDot.style.transform = `translate(${gx}px, ${gy}px)`;
    }
    const gMag10 = Math.round(gMag * 10);
    if (hudPrev.gMag10 !== gMag10) { hudPrev.gMag10 = gMag10; hudDom.gVal.textContent = (gMag10 / 10).toFixed(1) + 'G'; }
  }
  // Throttle minimap chevron redraws to ~30 Hz (0.033s) with zero-GC numeric dirty check
  if (mapAcc >= 0.033) { mapAcc = 0; drawMap(); }
  if (msgTimer > 0) { msgTimer -= dt; if (msgTimer <= 0) hudDom.msg.classList.remove('show'); }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) hudDom.toast.classList.remove('show'); }
  if (sectorPopT > 0) { sectorPopT -= dt; if (sectorPopT <= 0) hudDom.sectorPop?.classList.add('hidden'); }
}

// ---------------------------------------------------------------- recordable lap path & Auto-Drive
const AUTO_STRIDE = 12; // [t, x, y, z, yaw, speed, steer, thr, brk, gear, rpm, aeroMode]
const autoRec = { armed: false, recording: false, startT: 0, lastT: -1, buf: [], startS: 0, passedHalf: false, trackKey: '' };
const autoDrive = {
  on: false, recData: null, recDur: 0, recN: 0, trackKey: '',
  playT: 0, aiS: 0, aiSpeed: 0, prevGear: 1, inputGrace: 0, waitRelease: false,
};
const _autoInput = { thr: 0, brk: 0, steer: 0, drs: false };
function hasRawManualInput() {
  const k = (code, ch) => keys.has(code) || keys.has('K:' + ch);
  if (k('KeyW', 'w') || k('ArrowUp', 'arrowup') || touch.t) return true;
  if (k('KeyS', 's') || k('ArrowDown', 'arrowdown') || keys.has('Space') || touch.b) return true;
  if (k('KeyD', 'd') || k('ArrowRight', 'arrowright') || k('KeyA', 'a') || k('ArrowLeft', 'arrowleft')) return true;
  if (touch.sOn && Math.abs(touch.s) > 0.18) return true;
  const gps = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const gp of gps) {
    if (!gp) continue;
    if (Math.abs(gp.axes[0] || 0) > 0.18 || (gp.buttons[7]?.value || 0) > 0.15 || (gp.buttons[6]?.value || 0) > 0.15) return true;
    break;
  }
  return false;
}

function loadAutoDrivePath(trackKey) {
  autoDrive.trackKey = trackKey;
  autoDrive.recData = null; autoDrive.recDur = 0; autoDrive.recN = 0;
  try {
    const raw = localStorage.getItem('pixelprix.autodrive.' + trackKey);
    if (!raw) return false;
    const obj = JSON.parse(raw);
    if (!obj || !Array.isArray(obj.d) || obj.d.length < AUTO_STRIDE * 10 || !(obj.dur > 5)) return false;
    autoDrive.recData = new Float64Array(obj.d);
    autoDrive.recN = Math.floor(obj.d.length / AUTO_STRIDE);
    autoDrive.recDur = obj.dur;
    return true;
  } catch { return false; }
}
function saveAutoDrivePath(trackKey, buf, dur) {
  const n = Math.floor(buf.length / AUTO_STRIDE);
  if (n < 10 || !(dur > 5)) return false;
  autoDrive.trackKey = trackKey;
  autoDrive.recData = new Float64Array(buf);
  autoDrive.recN = n;
  autoDrive.recDur = dur;
  try {
    localStorage.setItem('pixelprix.autodrive.' + trackKey, JSON.stringify({ v: 1, dur: +dur.toFixed(3), n, d: buf }));
  } catch { /* storage quota fallback keeps in-memory recording */ }
  return true;
}
function syncAutoDriveUi() {
  const recBtn = $('btnRecPath');
  if (recBtn) {
    if (autoRec.recording) {
      recBtn.textContent = '● REC LAP';
      recBtn.className = 'hudBtn recLive';
    } else if (autoRec.armed) {
      recBtn.textContent = '● REC READY';
      recBtn.className = 'hudBtn recArmed';
    } else {
      recBtn.textContent = autoDrive.recData ? '● RE-REC LAP' : '● REC PATH';
      recBtn.className = 'hudBtn';
    }
  }
  const autoBtn = $('btnAutoDrive');
  if (autoBtn) {
    if (autoDrive.on) {
      autoBtn.textContent = autoDrive.recData ? 'AUTO · YOUR LAP' : 'AUTO · AI';
      autoBtn.className = 'hudBtn autoOn';
    } else {
      autoBtn.textContent = autoDrive.recData ? 'AUTO · LAP (V)' : 'AUTO · V';
      autoBtn.className = 'hudBtn';
    }
  }
  const pAuto = $('pAuto');
  if (pAuto) {
    pAuto.textContent = 'Auto-Drive: ' + (autoDrive.on ? (autoDrive.recData ? 'Your Lap' : 'AI') : 'Off');
  }
  const pRec = $('pRec');
  if (pRec) {
    pRec.textContent = (autoRec.armed || autoRec.recording) ? 'Cancel Lap Recording' : (autoDrive.recData ? 'Re-Record Auto-Drive Lap' : 'Record Auto-Drive Lap');
  }
}
function toggleRecordAutoPath(forceStart = false) {
  if (!world || !veh) return;
  if (!forceStart && (autoRec.armed || autoRec.recording)) {
    autoRec.armed = false; autoRec.recording = false; autoRec.buf.length = 0; autoRec.passedHalf = false;
    syncAutoDriveUi();
    flash('Lap Recording Cancelled', 1.2, '#ffb070');
    return;
  }
  autoDrive.on = false;
  autoRec.armed = true;
  autoRec.recording = false;
  autoRec.buf.length = 0;
  autoRec.lastT = -1;
  autoRec.passedHalf = false;
  autoRec.trackKey = sel.biome;
  autoRec.startS = world.track.near(veh.x, veh.z).s;
  syncAutoDriveUi();
  flash('Recording Armed — Drive 1 Full Lap!', 2.0, '#ff6868');
}
function toggleAutoDrive(forceState) {
  if (!world || !veh) return;
  const want = typeof forceState === 'boolean' ? forceState : !autoDrive.on;
  if (want === autoDrive.on) { syncAutoDriveUi(); return; }
  if (want) {
    if (autoDrive.trackKey !== sel.biome) loadAutoDrivePath(sel.biome);
    autoRec.armed = false; autoRec.recording = false; autoRec.buf.length = 0;
    ensureRacingLine();
    autoDrive.on = true;
    autoDrive.inputGrace = 0.35;
    autoDrive.waitRelease = hasRawManualInput();
    inp.thr = 0; inp.brk = 0; inp.steer = 0;
    if (lights && !lights.done) { lights.done = true; $('lights')?.classList.add('hidden'); }
    autoDrive.prevGear = Math.max(1, veh.gear || 1);
    if (autoDrive.recData && autoDrive.recN >= 10) {
      // Pick the recorded sample closest to the car's current position for a seamless handover
      let bestI = 0, bestD2 = Infinity;
      const d = autoDrive.recData, n = autoDrive.recN;
      for (let i = 0; i < n; i++) {
        const b = i * AUTO_STRIDE;
        const dx = d[b + 1] - veh.x, dz = d[b + 3] - veh.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestD2) { bestD2 = d2; bestI = i; }
      }
      autoDrive.playT = d[bestI * AUTO_STRIDE];
      flash('AUTO-DRIVE · YOUR RECORDED LAP', 1.8, '#80ff20');
    } else {
      const q = world.track.near(veh.x, veh.z);
      autoDrive.aiS = q.d < 1e8 ? q.s : 0;
      autoDrive.aiSpeed = Math.max(Math.abs(veh.u || 0), 18);
      flash('AUTO-DRIVE · AI RACING LINE', 1.8, '#55ffff');
    }
  } else {
    autoDrive.on = false;
    flash('Manual Control', 1.1, '#ffff55');
  }
  syncAutoDriveUi();
}
function sampleAutoRec(I) {
  if (!autoRec.armed && !autoRec.recording) return;
  const spd = Math.abs(veh.u);
  if (!autoRec.recording) {
    if (spd < 1.2) return;
    autoRec.recording = true;
    autoRec.startT = raceTime;
    autoRec.lastT = -1;
    autoRec.startS = lap.curS ?? world.track.near(veh.x, veh.z).s;
    autoRec.passedHalf = false;
    autoRec.buf.length = 0;
    syncAutoDriveUi();
  }
  const tRel = raceTime - autoRec.startT;
  if (autoRec.lastT >= 0 && tRel - autoRec.lastT < 0.04) return;
  autoRec.lastT = tRel;
  const steerAng = veh.steerAngle != null ? veh.steerAngle : (veh.delta || 0);
  autoRec.buf.push(
    +tRel.toFixed(3),
    +veh.x.toFixed(2),
    +carY.toFixed(2),
    +veh.z.toFixed(2),
    +veh.yaw.toFixed(3),
    +veh.u.toFixed(2),
    +steerAng.toFixed(3),
    +I.thr.toFixed(2),
    +I.brk.toFixed(2),
    veh.gear || 1,
    Math.round(veh.rpm || 4000),
    +(veh.aeroMode || 0).toFixed(2),
  );
  // Track halfway progress for mid-lap recording completion as well
  const N = world.track.N;
  const dS = (((lap.curS ?? 0) - autoRec.startS) % N + N) % N;
  if (dS > N * 0.42 && dS < N * 0.62) autoRec.passedHalf = true;
}
function finishAutoRecLap(I) {
  if (!autoRec.recording || autoRec.buf.length < AUTO_STRIDE * 12) return false;
  const tRel = Math.max(0.05, raceTime - autoRec.startT);
  const steerAng = veh.steerAngle != null ? veh.steerAngle : (veh.delta || 0);
  autoRec.buf.push(
    +tRel.toFixed(3),
    +veh.x.toFixed(2),
    +carY.toFixed(2),
    +veh.z.toFixed(2),
    +veh.yaw.toFixed(3),
    +veh.u.toFixed(2),
    +steerAng.toFixed(3),
    +I.thr.toFixed(2),
    +I.brk.toFixed(2),
    veh.gear || 1,
    Math.round(veh.rpm || 4000),
    +(veh.aeroMode || 0).toFixed(2),
  );
  const saved = saveAutoDrivePath(sel.biome, autoRec.buf.slice(), tRel);
  autoRec.armed = false; autoRec.recording = false; autoRec.buf.length = 0; autoRec.passedHalf = false;
  if (saved) {
    audio.sectorChime?.('purple');
    toast('Auto-Drive Ready!', `${BIOMES[sel.biome].circuit} lap saved (${fmt(tRel)})`, A.emerald ?? A.glowstone);
    toggleAutoDrive(true);
    flash('Auto-Drive lap path saved!', 2.4, '#80ff20');
  } else {
    syncAutoDriveUi();
  }
  return saved;
}
function stepAutoDrive(dt) {
  const P = veh.P;
  if (autoDrive.recData && autoDrive.recN >= 10) {
    const d = autoDrive.recData, n = autoDrive.recN, dur = autoDrive.recDur;
    autoDrive.playT = (autoDrive.playT + dt) % dur;
    const t = autoDrive.playT;
    let lo = 0, hi = n - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (d[mid * AUTO_STRIDE] <= t) lo = mid; else hi = mid;
    }
    const b0 = lo * AUTO_STRIDE, b1 = hi * AUTO_STRIDE;
    const t0 = d[b0], t1 = d[b1];
    const a = t1 > t0 ? clamp((t - t0) / (t1 - t0), 0, 1) : 0;
    const prevU = veh.u || 0, prevYaw = veh.yaw || 0;
    veh.x = lerp(d[b0 + 1], d[b1 + 1], a);
    veh.z = lerp(d[b0 + 3], d[b1 + 3], a);
    veh.yaw = d[b0 + 4] + angDiff(d[b0 + 4], d[b1 + 4]) * a;
    veh.u = lerp(d[b0 + 5], d[b1 + 5], a);
    veh.v = 0;
    veh.vx = Math.sin(veh.yaw) * veh.u;
    veh.vz = Math.cos(veh.yaw) * veh.u;
    const steer = lerp(d[b0 + 6], d[b1 + 6], a);
    veh.delta = steer; veh.steerAngle = steer;
    const thr = lerp(d[b0 + 7], d[b1 + 7], a);
    const brk = lerp(d[b0 + 8], d[b1 + 8], a);
    const gear = Math.max(1, Math.round(d[b0 + 9]));
    const rpm = lerp(d[b0 + 10], d[b1 + 10], a);
    const aero = lerp(d[b0 + 11], d[b1 + 11], a);
    if (gear !== autoDrive.prevGear) {
      veh.events.push(gear > autoDrive.prevGear ? 'up' : 'down');
      autoDrive.prevGear = gear;
    }
    veh.gear = gear; veh.rpm = rpm; veh.aeroMode = aero;
    veh.boost = clamp((thr * 0.8 + (rpm / P.rpmMax) * 0.4), 0, 1);
    veh.limiter = rpm >= P.rpmMax * 0.99;
    veh.wf = veh.u / (car.rFront || 0.36);
    veh.wr = veh.u / (car.rRear || 0.36);
    veh.slipF = 0; veh.slipR = 0; veh.slipRatio = 0; veh.tcCut = 0; veh.bottoming = 0;
    veh.ax = dt > 1e-4 ? clamp((veh.u - prevU) / dt, -55, 35) : 0;
    veh.ay = dt > 1e-4 ? clamp(angDiff(prevYaw, veh.yaw) / dt * veh.u, -55, 55) : 0;
    veh.longG = veh.ax / 9.81; veh.latG = veh.ay / 9.81;
    _autoInput.thr = thr; _autoInput.brk = brk; _autoInput.steer = steer; _autoInput.drs = aero > 0.5;
    return _autoInput;
  }
  // Fallback: smooth AI Racing-Line Auto-Drive following calibrated rlGeom / rlProfile
  const rl = rlGeom && rlGeom.N > 20 ? rlGeom : world.track;
  const N = rl.N;
  const s0 = ((Math.floor(autoDrive.aiS) % N) + N) % N;
  const vRaw = rlProfile?.v ? rlProfile.v[s0] : 58;
  const vAhead = rlProfile?.v ? rlProfile.v[(s0 + 18) % N] : vRaw;
  const vTgt = clamp(Math.min(vRaw, vAhead * 1.04) * 0.95, 18, (P.gearsKmh[P.gearsKmh.length - 1] / 3.6) * 0.97);
  const prevU = autoDrive.aiSpeed;
  const dv = vTgt - autoDrive.aiSpeed;
  const maxStep = (dv >= 0 ? 25.0 : 44.0) * dt;
  autoDrive.aiSpeed = Math.max(12, autoDrive.aiSpeed + clamp(dv, -maxStep, maxStep));
  autoDrive.aiS = (autoDrive.aiS + autoDrive.aiSpeed * dt) % N;
  const i0 = Math.floor(autoDrive.aiS) % N, i1 = (i0 + 1) % N, frac = autoDrive.aiS - Math.floor(autoDrive.aiS);
  const prevYaw = veh.yaw || 0;
  veh.x = lerp(rl.X[i0], rl.X[i1], frac);
  veh.z = lerp(rl.Z[i0], rl.Z[i1], frac);
  const tx = lerp(rl.TX[i0], rl.TX[i1], frac), tz = lerp(rl.TZ[i0], rl.TZ[i1], frac);
  veh.yaw = Math.atan2(tx, tz);
  veh.u = autoDrive.aiSpeed; veh.v = 0;
  veh.vx = Math.sin(veh.yaw) * veh.u; veh.vz = Math.cos(veh.yaw) * veh.u;
  const k = rl.K ? lerp(rl.K[i0], rl.K[i1], frac) : 0;
  const steer = clamp(k * 12.0, -P.steerLock, P.steerLock);
  veh.delta = steer; veh.steerAngle = steer;
  const kmh = veh.u * 3.6;
  let gear = 1;
  for (let g = 0; g < P.gearsKmh.length; g++) { if (kmh > P.gearsKmh[g] * 0.94 && g + 1 < P.gearsKmh.length) gear = g + 2; }
  const gTop = P.gearsKmh[gear - 1] / 3.6;
  const gBot = gear > 1 ? P.gearsKmh[gear - 2] / 3.6 * 0.72 : 0;
  const rpmFrac = clamp((veh.u - gBot) / Math.max(4, gTop - gBot), 0.15, 1.0);
  const rpm = lerp(P.rpmIdle + 1800, P.rpmMax * 0.97, rpmFrac);
  if (gear !== autoDrive.prevGear) {
    veh.events.push(gear > autoDrive.prevGear ? 'up' : 'down');
    autoDrive.prevGear = gear;
  }
  const thr = dv >= -0.4 ? clamp(0.45 + dv * 0.08, 0.25, 1) : 0;
  const brk = dv < -0.8 ? clamp(-dv * 0.06, 0, 1) : 0;
  const aero = (P.mode === 'active' && Math.abs(k) < 0.004 && thr > 0.7 && veh.u > 48) ? 1 : 0;
  veh.gear = gear; veh.rpm = rpm; veh.aeroMode = lerp(veh.aeroMode || 0, aero, Math.min(1, dt * 8));
  veh.boost = clamp(thr * 0.85, 0, 1); veh.limiter = false;
  veh.wf = veh.u / (car.rFront || 0.36); veh.wr = veh.u / (car.rRear || 0.36);
  veh.slipF = 0; veh.slipR = 0; veh.slipRatio = 0; veh.tcCut = 0; veh.bottoming = 0;
  veh.ax = dt > 1e-4 ? clamp((veh.u - prevU) / dt, -55, 35) : 0;
  veh.ay = dt > 1e-4 ? clamp(angDiff(prevYaw, veh.yaw) / dt * veh.u, -55, 55) : 0;
  veh.longG = veh.ax / 9.81; veh.latG = veh.ay / 9.81;
  _autoInput.thr = thr; _autoInput.brk = brk; _autoInput.steer = steer; _autoInput.drs = aero > 0.5;
  return _autoInput;
}

// ---------------------------------------------------------------- simulation
const sF = {}, sR = {}, sC = {}, sW = {};
const tmpV = new THREE.Vector3();
let waterT = 0, lastHit = 0;
const AIR = { grip: 0.02, drag: 0 };
const dbg = { air: 0, maxVyErr: 0 };
function simulate(dt) {
  let I = readInput(dt);
  if (autoDrive.on) {
    const rawManual = hasRawManualInput();
    if (autoDrive.waitRelease) {
      if (!rawManual) autoDrive.waitRelease = false;
    } else if (autoDrive.inputGrace > 0) {
      autoDrive.inputGrace -= dt;
    } else if (rawManual) {
      toggleAutoDrive(false);
    }
    if (autoDrive.on) I = stepAutoDrive(dt);
  }
  if (!autoDrive.on) {
    if (lights && !lights.done) {
      lights.t += dt;
      const n = Math.min(5, Math.floor(lights.t));
      if (n !== lights.lit) { lights.lit = n; renderLights(n); audio.beep(n ? 660 : 1320, 0.18); }
      veh.rpm = lerp(veh.rpm, lerp(veh.P.rpmIdle, veh.P.rpmLaunch, I.thr), Math.min(1, dt * 8));
      if (lights.t >= lights.out) {
        lights.done = true; renderLights(0); audio.beep(1320, 0.3, 0.3); flash('LIGHTS OUT AND AWAY WE GO!', 1.8, '#ffff55');
        setTimeout(() => $('lights').classList.add('hidden'), 900);
      }
      world.surface(veh.x, veh.z, sC);
      pushAudio(I);
      syncCarTransform(dt);
      return;
    }
    const steps = Math.ceil(dt / 0.002), h = dt / steps;
    for (let k = 0; k < steps; k++) {
      const sy = Math.sin(veh.yaw), cy = Math.cos(veh.yaw);
      world.surface(veh.x + sy * veh.a, veh.z + cy * veh.a, sF);
      world.surface(veh.x - sy * veh.b, veh.z - cy * veh.b, sR);
      const slope = clamp((sF.y - sR.y) / veh.L, -0.4, 0.4);
      const airborne = !sC.smooth && prevGy != null && carY > prevGy + 0.3;
      if (airborne) dbg.air++;
      veh.step(h, I, airborne ? AIR : sF, airborne ? AIR : sR, airborne ? 0 : slope);
    }
  }
  raceTime += dt;
  syncCarTransform(dt);
  const sy = Math.sin(veh.yaw), cy = Math.cos(veh.yaw), rx = -cy, rz = sy;
  const cg = car.halfWB - veh.a;
  // with walls on the car never leaves the verge, so block collisions are not needed
  if (!autoDrive.on) {
    if (settings.walls) barrier(dt); else collide(veh.x - sy * cg, veh.z - cy * cg, sy, cy, rx, rz);
  }
  world.surface(veh.x, veh.z, sC);
  if (!autoDrive.on) {
    if (sC.fluid === 2 && carY < world.lava + 0.4) { flash('Tried to swim in lava', 1.6, '#ffb070'); audio.thump(1); respawn(false); }
    else if (sC.fluid === 1 && carY < world.water) {
      veh.u *= 1 - Math.min(1, 2.2 * dt); veh.v *= 1 - Math.min(1, 3 * dt);
      waterT += dt; if (waterT > 1.8) { flash('Splashdown!', 1.4, '#9fd4ff'); respawn(false); waterT = 0; }
    } else waterT = 0;
  } else waterT = 0;
  const q = world.track.near(veh.x, veh.z), N = world.track.N;
  if (q.d < 1e8) {
    const s = q.s;
    lap.curS = s; world.track.hint = s;   // figure-8 tracks: keep following the pass the car is on
    if (lap.prevS != null) {
      const ds = s - lap.prevS;
      const s1End = Math.floor(N / 3), s2End = Math.floor((2 * N) / 3);
      if (ds < -N / 2) {
        if (lap.n > 0 && lap.armed) {
          if (autoDrive.on) lap.valid = false;
          completeLap();
          if (autoRec.recording) finishAutoRecLap(I);
        } else if (autoRec.recording && lap.n === 0) {
          // Crossed start/finish from grid launch: cleanly anchor recorded loop to s=0 for seamless replay!
          autoRec.buf.length = 0; autoRec.startT = raceTime; autoRec.lastT = -1; autoRec.startS = 0; autoRec.passedHalf = false;
        }
        lap.n++; lap.start = raceTime; lap.armed = false; lap.valid = true; lap.splits = [];
        resetLapSectors();
        ghostSys.resetRec();
        ghostSys.sampleRec(0, car.root.position.x, carY, car.root.position.z, veh.yaw, -gTilt.p, gTilt.r, true);
      } else if (ds > N / 2) {
        lap.armed = false;
      } else if (lap.n > 0 && ds >= 0) {
        const lapT = raceTime - lap.start;
        if (!lap.secDone[0] && lap.prevS < s1End && s >= s1End) {
          recordSector(0, lapT);
        } else if (lap.secDone[0] && !lap.secDone[1] && lap.prevS < s2End && s >= s2End) {
          recordSector(1, lapT - lap.curSec[0]);
        }
      }
      if (s > N * 0.45 && s < N * 0.55) lap.armed = true;
      const k = Math.floor(s / 10);
      if (lap.n && lap.splits[k] == null) lap.splits[k] = raceTime - lap.start;
      // Also complete mid-lap recording if started mid-circuit and player loops back past startS
      if (autoRec.recording && autoRec.passedHalf && autoRec.startS > 35 && lap.prevS < autoRec.startS && s >= autoRec.startS) {
        finishAutoRecLap(I);
      }
    }
    lap.prevS = s;
  }
  if (!autoDrive.on && (autoRec.armed || autoRec.recording)) sampleAutoRec(I);
  if (lap.n > 0) {
    const lapT = raceTime - lap.start;
    ghostSys.sampleRec(lapT, car.root.position.x, carY, car.root.position.z, veh.yaw, -gTilt.p, gTilt.r);
    ghostSys.update(lapT, dt, performance.now() / 1000, car.root.position.x, car.root.position.z);
  } else {
    ghostSys.hide();
  }
  const spd = Math.abs(veh.u), B = world.B;
  const activeSkid = vfx ? vfx.skids : skid;
  for (const w of car.wheels) {
    tmpV.copy(w.base).applyMatrix4(car.root.matrixWorld);
    const sl = w.front ? veh.slipF : veh.slipR;
    world.surface(tmpV.x, tmpV.z, sW);
    const wi = (w.front ? 0 : 2) + (w.side > 0 ? 1 : 0);
    if (sW.path && sl > 1.25 && spd > 3) {
      activeSkid.add(wi, tmpV.x, sW.y + 0.006, tmpV.z, rx, rz, clamp((sl - 1.25) * 1.5, 0.15, 1));
      if (settings.particles && sl > 1.65 && Math.random() < (sl - 1.55) * 0.35) {
        const amt = clamp((sl - 1.55) * 0.65, 0.12, 0.8);
        if (vfx) vfx.smoke.emit(tmpV.x, sW.y + 0.02, tmpV.z, veh.vx, veh.vz, amt);
        else smoke.emit(tmpV.x, sW.y + 0.02, tmpV.z, veh.vx, veh.vz, amt);
      }
    } else activeSkid.add(wi, 0, 0, 0, 0, 0, 0);
    if (settings.particles && !sW.path && spd > 4 && !w.front && Math.random() < spd / 35) debris.emit(tmpV.x, sW.y + 0.02, tmpV.z, veh.vx, veh.vz, B.particle, 1);
  }
  if (vfx && settings.particles && veh.bottoming > 0.35 && spd > 35 && Math.random() < veh.bottoming * 0.7) {
    vfx.sparks.emitBottoming(car.root.position.x, carY + 0.08, car.root.position.z, veh.vx, veh.vz, veh.bottoming);
  }
  pushAudio(I);
  for (const e of veh.events) {
    if (e === 'up' || e === 'down') {
      if (e === 'up') camState.shiftKick = Math.min(1.0, camState.shiftKick + 0.85);
      else camState.shiftKick = Math.max(-0.5, camState.shiftKick - 0.35);
      if (typeof audio.shift === 'function') audio.shift(e);
      else audio.click(sel.era === '2026' ? 0.12 : 0.2, sel.era === '2026' ? 2200 : 1500);
    }
  }
  veh.events.length = 0;
}
const _audioOpts = { rpm: 0, load: 0, boost: 0, lim: 0, gwF: 0, gwA: 0, vol: 0.9, lp: 0.7, speed: 0, windMul: 0.6, slip: 0, onPath: true, offroad: false, kerb: 0, onKerb: false, inTunnel: false, camDist: 0, doppler: 1, pan: 0, tvMode: false };
const _audioSpatial = { prevCarY: 0, init: false };
function pushAudio(I) {
  if (!audio.ready) return;
  const spd = Math.abs(veh.u);
  const offroad = veh.offTrack != null ? veh.offTrack : (!sC.path && sC.d > world.hw + 1);
  const gR = veh.gear > 0 ? veh.ratios[veh.gear - 1] : veh.ratios[0];
  const onboard = isOnboardCam(settings.cam);
  const tun = curBiome?.tunnel;
  const inTunnel = !!(tun && lap.curS >= tun[0] && lap.curS <= tun[1]);
  _audioOpts.rpm = veh.rpm;
  _audioOpts.load = clamp(I.thr * (1 - veh.tcCut) * (veh.shiftT > 0 ? 0.3 : 1), 0, 1);
  _audioOpts.boost = veh.boost;
  _audioOpts.lim = veh.limiter;
  _audioOpts.gwF = Math.abs(veh.wr) / (2 * Math.PI) * gR * 28;
  _audioOpts.gwA = (sel.era === '2026' ? 0.012 : 0.016) * Math.min(1, spd / 15);
  _audioOpts.vol = 0.9;
  _audioOpts.lp = onboard ? 1.0 : 0.7;
  _audioOpts.speed = spd;
  _audioOpts.windMul = onboard ? 1 : 0.6;
  _audioOpts.slip = veh.slipRatio ?? Math.max(veh.slipF, veh.slipR);
  _audioOpts.onPath = sC.path !== false;
  _audioOpts.offroad = offroad;
  _audioOpts.kerb = veh.kerbIntensity || 0;
  _audioOpts.onKerb = !!veh.onKerb;
  _audioOpts.inTunnel = inTunnel;
}
function flushAudio(dt) {
  if (!audio.ready || !car || !veh) return;
  const cm = settings.cam;
  // Full trackside acoustic fly-by in TV Broadcast (7), gentle 45% aerial blend in Heli (6)
  const tvMode = cm === 7 ? 1 : (cm === 6 ? 0.45 : 0);
  if (tvMode > 0) {
    const px = car.root.position.x, py = car.root.position.y, pz = car.root.position.z;
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
    const dx = cx - px, dy = cy - py, dz = cz - pz;
    const camDist = Math.hypot(dx, dy, dz);
    const invD = camDist > 1e-4 ? 1 / camDist : 0;
    // Unit vector from car -> camera
    const ux = dx * invD, uy = dy * invD, uz = dz * invD;
    const vx = veh.vx != null ? veh.vx : Math.sin(veh.yaw) * veh.u;
    const vz = veh.vz != null ? veh.vz : Math.cos(veh.yaw) * veh.u;
    const invDt = dt > 1e-4 ? 1 / dt : 0;
    const vy = _audioSpatial.init ? clamp((py - _audioSpatial.prevCarY) * invDt, -30, 30) : 0;
    // Camera 3D velocity: stationary trackside mic in TV Broadcast, smoothed flight velocity in Heli
    let camVx = 0, camVy = 0, camVz = 0;
    if (cm === 6) {
      camVx = camState.posVel.x; camVy = camState.posVel.y; camVz = camState.posVel.z;
    }
    // True radial closing velocity (positive approaching camera, negative receding)
    const vRel = (vx - camVx) * ux + (vy - camVy) * uy + (vz - camVz) * uz;
    const doppler = clamp(343 / clamp(343 - vRel * 1.18, 175, 540), 0.68, 1.38);

    // Stereo pan from camera's right axis (camera.matrixWorld) dotted with unit vector from camera -> car (-u)
    const e = camera.matrixWorld.elements;
    let pan = e[0] * (-ux) + e[1] * (-uy) + e[2] * (-uz);
    if (cm === 7) {
      const fx = camState.tvRoadX - cx, fz = camState.tvRoadZ - cz;
      const fLen = Math.hypot(fx, fz);
      if (fLen > 0.5) {
        // Trackside station's fixed horizontal right axis so the car sweeps ear-to-ear as it flies past
        const rx0 = -fz / fLen, rz0 = fx / fLen;
        const hLen = Math.hypot(-dx, -dz) || 1;
        const stationPan = (rx0 * (-dx) + rz0 * (-dz)) / hLen;
        pan = stationPan * 0.85 + pan * 0.15;
      }
    }
    _audioOpts.camDist = camDist;
    _audioOpts.doppler = doppler;
    _audioOpts.pan = clamp(pan, -0.88, 0.88);
    _audioOpts.tvMode = tvMode;
    _audioSpatial.prevCarY = py;
    _audioSpatial.init = true;
  } else {
    _audioOpts.camDist = 0;
    _audioOpts.doppler = 1;
    _audioOpts.pan = 0;
    _audioOpts.tvMode = false;
    _audioSpatial.init = false;
  }
  audio.update(_audioOpts);
}
// points along the track ahead of the car: the next ~4 s of driving (160-360 m)
const aheadArr = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]];
function aheadPts(speed) {
  const t = world.track, q = t.near(veh.x, veh.z);
  if (q.d > 1e8) return null;
  const span = clamp(speed * 3.8, 160, 360), N = t.N;
  for (let k = 0; k < aheadArr.length; k++) {
    const i = Math.floor(q.s + span * (k + 1) / aheadArr.length) % N;
    aheadArr[k][0] = t.X[i]; aheadArr[k][1] = t.Z[i];
  }
  return aheadArr;
}
let synthBrakeHeat = 0, shiftFlashT = 0;
const tmpCaveCol = new THREE.Color();
function updateDynamicCarLights(darkScene, deepDark, brakeAmt, rainLight) {
  if (!car) return;
  const p = car.root.position;
  const sy = Math.sin(veh ? veh.yaw : 0), cy = Math.cos(veh ? veh.yaw : 0);
  if (darkScene) {
    // Crisp forward headlamp beam sweeping asphalt & upcoming apexes (+5..85m in dark caves, zero ceiling wash)
    const noseDist = (car.nose || 2.6) + 0.55;
    const spdNow = veh ? Math.abs(veh.u) : 0;
    const aimD = deepDark ? (26.0 + clamp(spdNow * 0.28, 0, 28.0)) : 22.0;
    carHeadLight.position.set(p.x + sy * noseDist, p.y + (deepDark ? 0.92 : 0.78), p.z + cy * noseDist);
    carHeadTarget.position.set(p.x + sy * aimD, p.y + (deepDark ? -0.15 : 0.05), p.z + cy * aimD);
    carHeadTarget.updateMatrixWorld();
    carHeadLight.distance = deepDark ? 96 : 56;
    carHeadLight.angle = deepDark ? Math.PI * 0.27 : Math.PI * 0.24;
    carHeadLight.intensity = deepDark ? 125.0 : 24.0;
  } else {
    carHeadLight.intensity = 0;
  }
  const tailBoost = (brakeAmt > 0.14 ? brakeAmt * 1.05 : 0) + (darkScene ? 0.65 : (rainLight ? 0.25 : 0));
  if (tailBoost > 0.05) {
    const tailDist = Math.abs(car.tail || -2.4) + 0.85;
    carTailLight.position.set(p.x - sy * tailDist, p.y + 0.52, p.z - cy * tailDist);
    carTailLight.intensity = tailBoost;
  } else {
    carTailLight.intensity = 0;
  }
  const curS = world?.track?.hint ?? lap.curS ?? 0;
  const st = curBiome?.style || curBiome?.key;
  if (deepDark) {
    // Tight close-range road/kerb & livery illumination tinted by Jeddah Deep Dark (cyan) vs Lush Caves (warm gold)
    const z = typeof world?.caveZone === 'function' ? world.caveZone(curS) : 'deepdark';
    const cHex = z === 'lush' ? 0xffc864 : 0x38d4ee;
    carCaveBounce.color.lerp(tmpCaveCol.setHex(cHex), 0.12);
    carCaveBounce.distance = 16;
    carCaveBounce.position.set(p.x + sy * 1.8, p.y + 2.5, p.z + cy * 1.8);
    carCaveBounce.intensity = 13.5;
  } else if (st === 'nether') {
    // Las Vegas Nether: warm hellish crimson-amber firelight bounce (warped cyan in Warped Forest, soul-fire blue in Soul Valley)
    const nz = typeof world?.netherZone === 'function' ? world.netherZone(curS) : 'crimson';
    const cHex = nz === 'warped' ? 0x42e0d2 : nz === 'soul' ? 0x68d4f4 : nz === 'basalt' ? 0xff9238 : 0xff702c;
    const flicker = 0.94 + 0.06 * Math.sin(performance.now() * 0.0055);
    carCaveBounce.color.lerp(tmpCaveCol.setHex(cHex), 0.12);
    carCaveBounce.distance = 19;
    carCaveBounce.position.set(p.x - sy * 0.8, p.y + 2.8, p.z - cy * 0.8);
    carCaveBounce.intensity = 9.2 * flicker;
  } else if (curBiome?.underwater || st === 'ocean') {
    // Miami Ocean: bright sunlit turquoise-aqua underwater sunbeam & seabed caustic bounce
    const oz = typeof world?.oceanZone === 'function' ? world.oceanZone(curS) : 'coral_reef';
    const cHex = oz === 'kelp_shipwreck' ? 0x5cdcc0 : oz === 'monument_deep' ? 0x52c2e8 : 0x7cecf6;
    const shimmer = 0.92 + 0.08 * Math.sin(performance.now() * 0.0028);
    carCaveBounce.color.lerp(tmpCaveCol.setHex(cHex), 0.12);
    carCaveBounce.distance = 19;
    carCaveBounce.position.set(p.x + sy * 0.4, p.y + 4.2, p.z + cy * 0.4);
    carCaveBounce.intensity = 7.4 * shimmer;
  } else {
    carCaveBounce.intensity = 0;
  }
}

const _wheelOpts = { wf: 0, wr: 0, steer: 0, speed: 0, dt: 0 };
const _carLightsOpts = { braking: false, ers: false, throttle: 0, night: false, time: 0 };
const getSprungNode = (c) => (c?.wheels?.[0]?.steer?.parent === c.chassis ? c.body : c.chassis);
function syncCarTransform(dt) {
  const sy = Math.sin(veh.yaw), cy = Math.cos(veh.yaw), rx = -cy, rz = sy;
  const cg = car.halfWB - veh.a;
  const ox = veh.x - sy * cg, oz = veh.z - cy * cg;
  const hwF = car.trackF * 0.5, hwR = car.trackR * 0.5;
  world.surface(ox + sy * car.frontAxleZ - rx * hwF, oz + cy * car.frontAxleZ - rz * hwF, sW);
  const hFL = sW.y, smFL = !!sW.smooth, kbFL = !!sW.kerb;
  world.surface(ox + sy * car.frontAxleZ + rx * hwF, oz + cy * car.frontAxleZ + rz * hwF, sW);
  const hFR = sW.y, smFR = !!sW.smooth, kbFR = !!sW.kerb;
  world.surface(ox + sy * car.rearAxleZ - rx * hwR, oz + cy * car.rearAxleZ - rz * hwR, sW);
  const hRL = sW.y, smRL = !!sW.smooth, kbRL = !!sW.kerb;
  world.surface(ox + sy * car.rearAxleZ + rx * hwR, oz + cy * car.rearAxleZ + rz * hwR, sW);
  const hRR = sW.y, smRR = !!sW.smooth, kbRR = !!sW.kerb;
  const gy = (hFL + hFR + hRL + hRR) * 0.25;
  const onTrack = world.surface(veh.x, veh.z, sW).smooth;
  const allSmooth = onTrack && smFL && smFR && smRL && smRR;
  const anyKerb = kbFL || kbFR || kbRL || kbRR || !!sW.kerb;
  const gVel = dt > 0 && prevGy != null ? clamp((gy - prevGy) / dt, -30, 30) : 0;
  prevGy = gy;
  if (dt > 0 && !onTrack && carY > gy + 0.05) {
    // free flight off the smooth zone: gravity plus aero downforce pulls the car down
    const P = veh.P, gEff = 9.81 + 0.6 * veh.u * veh.u * lerp(P.claZ, P.claX, veh.aeroMode) / P.mass;
    carVy -= gEff * dt; carY += carVy * dt;
    if (carY < gy) { if (carVy < -5) audio.thump(Math.min(1.2, -carVy / 12)); carY = gy; carVy = Math.min(0, gVel); }
  } else { carY = gy; carVy = onTrack ? gVel : clamp(gVel, -30, 1.5); }
  const gPitch = Math.atan2((hFL + hFR) * 0.5 - (hRL + hRR) * 0.5, car.frontAxleZ - car.rearAxleZ);
  const gRoll = Math.atan2((hFL + hRL) * 0.5 - (hFR + hRR) * 0.5, hwF + hwR);
  car.root.position.set(ox, carY, oz);
  car.root.rotation.order = 'YXZ';
  // On smooth asphalt track the exact spline slope 1:1 (zero hill/crest tyre float!); smooth only over kerb edges & off-track blocks
  const kg = dt <= 0 || (allSmooth && !anyKerb) ? 1 : Math.min(1, dt * (allSmooth ? 28 : 10));
  gTilt.p += (gPitch - gTilt.p) * kg; gTilt.r += (gRoll - gTilt.r) * kg;
  car.root.rotation.set(-gTilt.p, veh.yaw, gTilt.r);
  const sprung = getSprungNode(car);
  if (dt > 0) {
    const P = veh.P;
    const spd = Math.abs(veh.u);
    const dn = 0.5 * 1.2 * veh.u * veh.u * lerp(P.claZ, P.claX, veh.aeroMode);
    const tgtHeave = clamp(-dn / 900000, -0.022, 0);
    sprung.position.y += (tgtHeave - sprung.position.y) * Math.min(1, dt * 10);
    const tgtPitch = veh.pitch != null ? clamp(veh.pitch, -0.020, 0.020) : clamp(-veh.ax * 0.0006, -0.014, 0.014);
    const tgtRoll = veh.roll != null ? clamp(veh.roll, -0.015, 0.015) : clamp(-veh.ay * 0.0003, -0.007, 0.007);
    sprung.rotation.x += (tgtPitch - sprung.rotation.x) * Math.min(1, dt * 7);
    sprung.rotation.z += (tgtRoll - sprung.rotation.z) * Math.min(1, dt * 5.5);
    if (sprung !== car.chassis) { car.chassis.position.y = 0; car.chassis.rotation.set(0, 0, 0); }

    // Wheel spin & steering from physics telemetry (supports both new car2.js hooks & legacy wheels)
    const steerAng = veh.steerAngle != null ? veh.steerAngle : veh.delta;
    const wf = (veh.wheelOmega && typeof veh.wheelOmega === 'object') ? (veh.wheelOmega.front ?? veh.wf) : (veh.wheelOmega ?? veh.wf);
    const wr = (veh.wheelOmega && typeof veh.wheelOmega === 'object') ? (veh.wheelOmega.rear ?? veh.wr) : (veh.wheelOmega ?? veh.wr);
    const frontAng = (veh.wheelAngle && typeof veh.wheelAngle === 'object') ? veh.wheelAngle.front : veh.wheelAngle;
    const rearAng = (veh.wheelAngle && typeof veh.wheelAngle === 'object') ? veh.wheelAngle.rear : veh.wheelAngle;

    if (typeof car.updateWheels === 'function') {
      _wheelOpts.wf = wf; _wheelOpts.wr = wr; _wheelOpts.steer = steerAng; _wheelOpts.speed = spd; _wheelOpts.dt = dt;
      car.updateWheels(_wheelOpts);
    } else if (typeof car.setWheelSpin === 'function') {
      car.setWheelSpin(wf, wr, steerAng, dt);
    } else {
      for (const w of car.wheels) {
        if (w.front && frontAng != null) w.spin.rotation.x = frontAng;
        else if (!w.front && rearAng != null) w.spin.rotation.x = rearAng;
        else w.spin.rotation.x += (w.front ? wf : wr) * dt;
        if (w.front) w.steer.rotation.y = -steerAng;
      }
    }

    // Cherry-hot glowing carbon brake discs & rear rain/tail light + exhaust glow
    const brkAmt = veh.brake != null ? veh.brake : inp.brk;
    const thrAmt = veh.throttle != null ? veh.throttle : inp.thr;
    if (veh.brakeTemp != null) {
      synthBrakeHeat = clamp(veh.brakeTemp, 0, 1);
    } else {
      const heatIn = brkAmt * clamp(spd / 42, 0, 1.5) * 1.45;
      const cool = (0.28 + spd * 0.012) * synthBrakeHeat;
      synthBrakeHeat = clamp(synthBrakeHeat + (heatIn - cool) * dt, 0, 1);
    }
    if (veh.justShifted) {
      shiftFlashT = 0.14;
      if ((veh.shiftDir ?? 1) > 0) camState.shiftKick = Math.min(1.0, camState.shiftKick + 0.75);
    } else if (shiftFlashT > 0) {
      shiftFlashT = Math.max(0, shiftFlashT - dt);
    }
    const deepDark = isDeepDark(curBiome);
    const darkScene = deepDark || !!curBiome?.night;
    const tun = curBiome?.tunnel;
    const inTunnel = !!(tun && lap.curS >= tun[0] && lap.curS <= tun[1]);
    updateGroundedCarLighting(dt, inTunnel);
    const ersHarvest = (P.mode === 'active' || P.powerERS > 0) && brkAmt > 0.15;
    const rainFlash = ersHarvest && ((performance.now() & 128) === 0);
    car.setBrakeGlow?.(synthBrakeHeat, dt);
    _carLightsOpts.braking = brkAmt > 0.1;
    _carLightsOpts.ers = ersHarvest;
    _carLightsOpts.throttle = clamp(thrAmt + (shiftFlashT > 0 ? 0.35 : 0), 0, 1);
    _carLightsOpts.night = darkScene;
    _carLightsOpts.time = performance.now() / 1000;
    car.setCarLights?.(_carLightsOpts);
    updateDynamicCarLights(darkScene, deepDark, brkAmt, rainFlash);
  } else {
    synthBrakeHeat = 0; shiftFlashT = 0;
    updateGroundedCarLighting(0, false);
    car.chassis.position.y = 0; car.chassis.rotation.set(0, 0, 0);
    if (car.body) { car.body.position.y = 0; car.body.rotation.set(0, 0, 0); }
    if (typeof car.updateWheels === 'function') {
      _wheelOpts.wf = 0; _wheelOpts.wr = 0; _wheelOpts.steer = 0; _wheelOpts.speed = 0; _wheelOpts.dt = 0;
      car.updateWheels(_wheelOpts);
    } else {
      for (const w of car.wheels) { w.spin.rotation.x = 0; w.steer.rotation.y = 0; }
    }
    car.setBrakeGlow?.(0);
  }
  car.root.updateMatrixWorld(true);
}
function completeLap() {
  const t = raceTime - lap.start;
  lap.last = t;
  if (lap.secDone[0] && lap.secDone[1]) {
    recordSector(2, t - lap.curSec[0] - lap.curSec[1]);
  }
  const lapSecs = lap.curSec.map((v) => (v != null ? +v.toFixed(3) : null));
  lap.lastSec = lapSecs.slice();
  const key = bestKey(), prev = bestTimes[key];
  const prevTrackBest = getTrackBest(sel.biome).time;
  if (lap.valid && (prev == null || t < prev)) {
    bestTimes[key] = t; store.set('best', bestTimes);
    lap.bestSplits = lap.splits.slice(); store.set('splits.' + key, lap.bestSplits);
    const secEntry = bestSectors[key] || { best: [null, null, null], pb: [null, null, null] };
    secEntry.pb = lapSecs;
    for (let i = 0; i < 3; i++) {
      if (lapSecs[i] != null && (secEntry.best[i] == null || lapSecs[i] < secEntry.best[i])) secEntry.best[i] = lapSecs[i];
    }
    bestSectors[key] = secEntry;
    store.set('sectors', bestSectors);
    if (prevTrackBest == null || t <= prevTrackBest) {
      ghostSys.sampleRec(t, car.root.position.x, carY, car.root.position.z, veh.yaw, -gTilt.p, gTilt.r, true);
      ghostSys.saveRec(sel.biome, sel.era, t, lapSecs);
    }
    audio.sectorChime?.('purple');
    toast('Advancement Made!', 'New Personal Best  ' + fmt(t), A.glowstone);
    flash('NEW PERSONAL BEST!  ' + fmt(t), 2.4, '#d46eff');
  } else flash((lap.valid ? 'Lap ' : 'Invalid lap ') + fmt(t), 2, lap.valid ? '#fff' : '#ff6b6b');
}
// invisible walls along the outer edge of the verge
function barrier(dt) {
  const t = world.track, q = t.near(veh.x, veh.z);
  if (q.d > 1e8) return;
  const lim = world.runoff(veh.x, veh.z) - car.halfW - 0.2;
  if (q.d <= lim) return;
  const i = q.i;
  let nx = veh.x - t.X[i], nz = veh.z - t.Z[i];
  const al = nx * t.TX[i] + nz * t.TZ[i];
  nx -= al * t.TX[i]; nz -= al * t.TZ[i];
  const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
  const over = q.d - lim;
  veh.x -= nx * over; veh.z -= nz * over;
  // nose pointing into the wall: steer the car back along the wall so it can't get pinned
  const hs = Math.sin(veh.yaw), hc = Math.cos(veh.yaw), hn = hs * nx + hc * nz;
  if (hn > 0.05) {
    const fwd = hs * t.TX[i] + hc * t.TZ[i] >= 0 ? 1 : -1;
    const ty = Math.atan2(t.TX[i] * fwd, t.TZ[i] * fwd);
    let da = ty - veh.yaw; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    veh.yaw += da * Math.min(1, dt * (1.5 + 3 * hn));
  }
  const vn = veh.vx * nx + veh.vz * nz;
  if (vn > 0) {
    // slide along the wall: kill the outward speed, small bounce, some scrub
    let vx = veh.vx - 1.25 * vn * nx, vz = veh.vz - 1.25 * vn * nz;
    const scrub = 1 - Math.min(0.35, vn * 0.025);
    vx *= scrub; vz *= scrub;
    const s = Math.sin(veh.yaw), c = Math.cos(veh.yaw);
    veh.u = vx * s + vz * c; veh.v = -vx * c + vz * s;
    veh.rho *= 0.6;
    veh.wf = veh.u / veh.Rf; veh.wr = veh.u / veh.Rr;
    if (vn > 2.5 && raceTime - lastHit > 0.3) {
      audio.thump(Math.min(1.2, vn / 14)); lastHit = raceTime;
      if (vfx && settings.particles) vfx.sparks.emitScrape(veh.x + nx * car.halfW, carY + 0.35, veh.z + nz * car.halfW, veh.vx, veh.vz, -nx, -nz, clamp(vn / 14, 0.3, 1.5));
    }
  }
}
const colPts = new Float32Array(16);
function collide(ox, oz, sy, cy, rx, rz) {
  colPts[0] = 0; colPts[1] = car.nose - 0.15;
  colPts[2] = car.halfW - 0.05; colPts[3] = car.frontAxleZ;
  colPts[4] = -car.halfW + 0.05; colPts[5] = car.frontAxleZ;
  colPts[6] = car.halfW - 0.05; colPts[7] = car.rearAxleZ;
  colPts[8] = -car.halfW + 0.05; colPts[9] = car.rearAxleZ;
  colPts[10] = 0; colPts[11] = car.tail + 0.15;
  colPts[12] = 0.55; colPts[13] = 0;
  colPts[14] = -0.55; colPts[15] = 0;
  for (let p = 0; p < 16; p += 2) {
    const lx = colPts[p], lz = colPts[p + 1];
    const px = ox + sy * lz - rx * lx, pz = oz + cy * lz - rz * lx;
    const hit = world.obstacle(px, pz, carY);
    if (hit == null) continue;
    const bx = Math.floor(px) + 0.5, bz = Math.floor(pz) + 0.5;
    let nx = px - bx, nz = pz - bz;
    if (Math.abs(nx) > Math.abs(nz)) { nx = Math.sign(nx); nz = 0; } else { nz = Math.sign(nz); nx = 0; }
    const cxv = veh.x - px, czv = veh.z - pz;
    if (nx * cxv + nz * czv < 0) { const l = Math.hypot(cxv, czv) || 1; nx = cxv / l; nz = czv / l; }
    veh.x += nx * 0.12; veh.z += nz * 0.12;
    const vn = veh.vx * nx + veh.vz * nz;
    if (vn < 0) {
      let vx = veh.vx - 1.25 * vn * nx, vz = veh.vz - 1.25 * vn * nz;
      vx *= 0.82; vz *= 0.82;
      const s = Math.sin(veh.yaw), c = Math.cos(veh.yaw);
      veh.u = vx * s + vz * c; veh.v = -vx * c + vz * s;
      veh.rho += (lx * 0.4 + (Math.random() - 0.5)) * Math.min(1, -vn / 20);
      veh.wf = veh.u / veh.Rf; veh.wr = veh.u / veh.Rr;
      if (raceTime - lastHit > 0.25) { audio.thump(Math.min(1.4, -vn / 14)); lastHit = raceTime; if (-vn > 6) debris.emit(px, carY + 0.3, pz, 0, 0, world.B.particle, 8); }
    }
  }
}

// ---------------------------------------------------------------- camera (Pro Chase / Low Action / TV Pod / Cockpit / Nose / Scenic Chase / Heli / TV Broadcast)
const camState = {
  init: false, pos: new THREE.Vector3(), posVel: new THREE.Vector3(),
  yaw: 0, yawVel: 0, look: new THREE.Vector3(),
  fov: 60, acc: 0, apex: 0, dive: 0, shiftKick: 0, rollLag: 0, headLean: 0,
  bumpY: 0, bumpVel: 0, bumpPitch: 0, bumpPitchVel: 0, kerbDist: 0, offDist: 0, prevBottom: 0,
  heliPhase: 0, heliAngle: 0.42, heliAlt: 18.5, heliRad: 24.0, heliBank: 0, heliEnclosed: 0,
  heliRelX: 0, heliRelY: 18.5, heliRelZ: -24.0, heliLookRelX: 0, heliLookRelY: 0.9, heliLookRelZ: 0, heliAvailH: 26, heliEffRad: 24.0,
  tvStation: -1, tvWorld: null, tvX: 0, tvY: 0, tvZ: 0, tvBaseY: 0, tvMaxY: Infinity, tvZoneCenter: 0,
  tvRoadX: 0, tvRoadZ: 0, tvSide: 1, tvEscX: 0, tvEscZ: 0, tvBlockedT: 0, tvCutCooldown: 0, tvHoldT: 0,
  tvAltValid: false, tvAltX: 0, tvAltY: 0, tvAltZ: 0, tvAltMaxY: Infinity, tvAltRoadX: 0, tvAltRoadZ: 0,
};
function resetCamState() {
  camState.init = false;
  camState.bumpY = 0; camState.bumpVel = 0;
  camState.bumpPitch = 0; camState.bumpPitchVel = 0;
  camState.kerbDist = 0; camState.offDist = 0; camState.prevBottom = 0;
  camState.tvStation = -1;
  camState.tvBlockedT = 0;
  camState.tvCutCooldown = 0;
  camState.tvHoldT = 0;
  camState.tvAltValid = false;
}
function minCeilingAlong(cx, cz, tx, tz, fx, fz) {
  if (typeof world.ceiling !== 'function') return null;
  let best = null;
  const c0 = world.ceiling(tx, tz);
  if (c0 != null) best = c0;
  const c1 = world.ceiling(cx, cz);
  if (c1 != null && (best == null || c1 < best)) best = c1;
  const c2 = world.ceiling((tx + cx) * 0.5, (tz + cz) * 0.5);
  if (c2 != null && (best == null || c2 < best)) best = c2;
  if (fx != null) {
    const c3 = world.ceiling(fx, fz);
    if (c3 != null && (best == null || c3 < best)) best = c3;
  }
  return best;
}
// Onboard mount points relative to car chassis: [TV Pod (T-Cam), Cockpit / Visor, Nose] (reused tuple — zero GC per frame)
const _onboardPts = [[0.11, 1.40, 0], [0, 0.90, 0], [0, 0.46, 0]];
function onboardPos(c) {
  const cz = c.frontAxleZ - (sel.era === '2026' ? 1.46 : 1.32);
  // TV Pod: wider, zoomed-out F1 broadcast T-Cam over airbox/halo framing halo, front wheels, nose & sweeping corners
  _onboardPts[0][0] = 0.11;
  _onboardPts[0][1] = Math.max(1.54, c.height + 0.24);
  _onboardPts[0][2] = cz - 0.42;
  // Cockpit: low-slung F1 helmet visor eye-line (~0.76m) tucked inside the cockpit/halo with crisp apex & front-tyre sightlines
  _onboardPts[1][0] = 0;
  _onboardPts[1][1] = clamp(c.height - 0.44, 0.75, 0.78);
  _onboardPts[1][2] = cz + 0.14;
  // Nose: ultra-low front-wing / asphalt cam near the nose tip (~0.46m high)
  _onboardPts[2][0] = 0;
  _onboardPts[2][1] = 0.46;
  _onboardPts[2][2] = Math.max(c.frontAxleZ + 0.54, (c.nose || c.frontAxleZ + 0.72) - 0.08);
  return _onboardPts;
}
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
const camUpTmp = new THREE.Vector3();
const _losW = {};
const _losTb = { rad: 3.0, y0: 0, y1: 14 };
function getTreeLosBounds(t, out) {
  if (t._losSkip) return false;
  if (t._losRad != null) {
    out.rad = t._losRad; out.y0 = t._losY0; out.y1 = t._losY1;
    return true;
  }
  const tp = t.type;
  if (tp === 'wildlife_turtle' || tp === 'wildlife_dolphin' || tp === 'wildlife_fish' || tp === 'deadbush') {
    t._losSkip = true;
    return false;
  }
  if (t.rad != null && t.y1 != null) {
    t._losRad = t.rad; t._losY0 = t.y0 ?? 0; t._losY1 = t.y1;
    out.rad = t._losRad; out.y0 = t._losY0; out.y1 = t._losY1;
    return true;
  }
  if (typeof world.treeProxy === 'function') {
    const pr = world.treeProxy(t);
    if (!pr) { t._losSkip = true; return false; }
    t._losRad = pr.rad ?? 3.0;
    t._losY0 = pr.y0 ?? 0;
    t._losY1 = pr.y1 ?? 14;
    out.rad = t._losRad; out.y0 = t._losY0; out.y1 = t._losY1;
    return true;
  }
  const r = t.r || 0;
  switch (tp) {
    case 'oak': out.rad = 2.8; out.y0 = 0; out.y1 = 7.5 + r * 3; break;
    case 'bigoak': out.rad = 4.6; out.y0 = 0; out.y1 = 12.5 + r * 4; break;
    case 'birch': out.rad = 2.4; out.y0 = 0; out.y1 = 9.5 + r * 4; break;
    case 'spruce': out.rad = 3.2; out.y0 = 0; out.y1 = 11 + r * 9; break;
    case 'tallspruce': out.rad = 4.0; out.y0 = 0; out.y1 = 17 + r * 10; break;
    case 'sequoia': out.rad = 5.2; out.y0 = 0; out.y1 = 30 + r * 12; break;
    case 'giant': out.rad = 5.6; out.y0 = 0; out.y1 = 24 + r * 10; break;
    case 'jungle': out.rad = 3.5; out.y0 = 0; out.y1 = 12 + r * 8; break;
    case 'bush': case 'cbush': out.rad = 2.3; out.y0 = 0; out.y1 = 3.0; break;
    case 'acacia': out.rad = 3.4; out.y0 = 0; out.y1 = 8.0; break;
    case 'cactus': out.rad = 1.2; out.y0 = 0; out.y1 = 3.5 + r * 4; break;
    case 'darkoak': out.rad = 5.2; out.y0 = 0; out.y1 = 10.5 + r * 4; break;
    case 'redmush': out.rad = 4.8 + r * 1.8; out.y0 = 0; out.y1 = 14 + r * 7; break;
    case 'brownmush': out.rad = 5.0 + r * 1.8; out.y0 = 0; out.y1 = 13 + r * 7; break;
    case 'cherry': out.rad = 4.5; out.y0 = 0; out.y1 = 10.5 + r * 2; break;
    case 'bigcherry': out.rad = 5.5; out.y0 = 0; out.y1 = 13.5 + r * 2; break;
    case 'coral': out.rad = 2.6; out.y0 = 0; out.y1 = 5.0 + r * 5; break;
    case 'rock_stack_ocean': out.rad = 2.4; out.y0 = 0; out.y1 = 11 + r * 14; break;
    case 'magma_vent': out.rad = 1.6; out.y0 = 0; out.y1 = 2.5; break;
    case 'kelp_grove': out.rad = 2.2; out.y0 = 0; out.y1 = 15; break;
    case 'palm': out.rad = 2.8; out.y0 = 0; out.y1 = 8 + r * 4; break;
    case 'oasis_palm': out.rad = 3.6; out.y0 = 0; out.y1 = 12 + r * 6; break;
    case 'spike': out.rad = 1.6; out.y0 = 0; out.y1 = 9 + r * r * 26; break;
    case 'pillar': out.rad = 1.4; out.y0 = 0; out.y1 = 5 + r * r * 22; break;
    case 'obsidian_spire': out.rad = 2.0; out.y0 = 0; out.y1 = 9 + r * r * 20; break;
    case 'soul_vent': out.rad = 2.0; out.y0 = 0; out.y1 = 4.5; break;
    case 'spire': out.rad = 2.2; out.y0 = 0; out.y1 = 11 + r * r * 30; break;
    case 'glow': out.rad = 1.6; out.y0 = 0; out.y1 = 3.0; break;
    case 'crimson': case 'warped': out.rad = 3.4 + r * 1.9; out.y0 = 0; out.y1 = 9.5 + r * 11; break;
    case 'stalagmite': out.rad = 1.8; out.y0 = 0; out.y1 = 9 + r * r * 19; break;
    case 'dripstone_col': out.rad = 2.4; out.y0 = 0; out.y1 = 34 + r * 13; break;
    case 'sculk_spire': out.rad = 2.0; out.y0 = 0; out.y1 = 8 + r * r * 15; break;
    case 'azalea': out.rad = 3.0; out.y0 = 0; out.y1 = 7.5 + r * 3; break;
    case 'amethyst_spire': out.rad = 1.8; out.y0 = 0; out.y1 = 6.5 + r * 6; break;
    case 'glow_cluster': out.rad = 1.5; out.y0 = 0; out.y1 = 2.5; break;
    default: out.rad = t.rad ?? 3.0; out.y0 = t.y0 ?? 0; out.y1 = t.y1 ?? 14; break;
  }
  t._losRad = out.rad; t._losY0 = out.y0; t._losY1 = out.y1;
  return true;
}
function isPointInTree(rx, ry, rz) {
  const G = world.treeGrid;
  if (!G || typeof world.treeAtCell !== 'function') return false;
  const gcx = Math.floor(rx / G), gcz = Math.floor(rz / G);
  // Scan +/-2 cells on dense grids (treeGrid <= 5) so wide giant mushroom & sequoia canopies are never missed
  const cr = G <= 5 ? 2 : 1;
  for (let dx = -cr; dx <= cr; dx++) {
    for (let dz = -cr; dz <= cr; dz++) {
      const tr = world.treeAtCell(gcx + dx, gcz + dz);
      if (!tr || !getTreeLosBounds(tr, _losTb)) continue;
      if (ry < tr.y - 0.5 || ry > tr.y + _losTb.y1 + 1.2) continue;
      const ddx = rx - (tr.x + 0.5), ddz = rz - (tr.z + 0.5);
      const rad = _losTb.rad + 1.2;
      if (ddx * ddx + ddz * ddz <= rad * rad) return true;
    }
  }
  return false;
}
// Fast, zero-GC ray sightline check across terrain, solid blocks/structures/arches, ceilings, and tree trunks/canopies
function isSightlineClear(ax, ay, az, bx, by, bz) {
  if (isPointInTree(ax, ay, az)) return false;
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  // Guard immediate foreground right in front of the camera lens
  if (isPointInTree(ax + dx * 0.04, ay + dy * 0.04, az + dz * 0.04)) return false;
  const hasCeil = typeof world.ceiling === 'function';
  for (let k = 1; k <= 7; k++) {
    const u = k * 0.125;
    const rx = ax + dx * u, ry = ay + dy * u, rz = az + dz * u;
    // 1. Terrain height
    if (world.surface(rx, rz, _losW).y + 0.45 > ry) return false;
    // 2. Solid blocks, structures, arches, decor & tree trunks
    const obs = world.obstacle(rx, rz, ry);
    if (obs != null && obs > ry - 0.35) return false;
    // 3. Cave / tunnel / arch / bridge ceilings
    if (hasCeil) {
      const ceil = world.ceiling(rx, rz);
      if (ceil != null && ry > ceil - 0.35) return false;
    }
    // 4. Tree trunks & canopies
    if (isPointInTree(rx, ry, rz)) return false;
  }
  return true;
}

// Preallocated TV Broadcast vantage candidate templates (zero GC)
// [sideMul, dS, mode (0=normal, 1=elevated, 2=vergeCrane, 3=vergeLow), styleBonus]
const _tvCandDefs = [
  [1, 0, 0, 5.5],    // outside-low (preferred primary)
  [1, 0, 1, 5.0],    // outside-elevated crane
  [-1, 0, 0, 3.2],   // inside-low
  [-1, 0, 1, 2.8],   // inside-elevated crane
  [1, 0, 2, 4.2],    // high crane over outside road verge
  [-1, 0, 2, 2.6],   // high crane over inside road verge
  [1, 0, 3, 3.6],    // close outside road-verge flyby
  [-1, 0, 3, 2.0],   // close inside road-verge flyby
  [1, -25, 1, 2.2],  // -25m along track, outside elevated
  [1, 25, 1, 2.2],   // +25m along track, outside elevated
  [-1, -25, 2, 1.4], // -25m along track, inside verge crane
  [-1, 25, 2, 1.4],  // +25m along track, inside verge crane
];

function resolveTvStation(idx, numStations, zoneLen) {
  const trk = world.track, N = trk.N;
  const zoneStart = idx * zoneLen;
  const zoneCenter = (idx + 0.5) * zoneLen;
  const h0 = (((idx * 2654435761) >>> 0) % 10000) / 10000;
  const h1 = ((((idx + 7) * 2246822519) >>> 0) % 10000) / 10000;

  // Scan 7 points across the zone to spot corners & elevation crests for broadcast-director placement
  let maxAbsK = 0, peakK = 0, peakS = zoneStart + zoneLen * 0.62;
  let maxH = -1e9, minH = 1e9, crestS = zoneCenter;
  for (let k = 0; k < 7; k++) {
    const ss = zoneStart + zoneLen * (0.20 + k * 0.11);
    const si = ((Math.round(ss) % N) + N) % N;
    const kv = trk.K ? (trk.K[si] || 0) : 0;
    if (Math.abs(kv) > maxAbsK) { maxAbsK = Math.abs(kv); peakK = kv; peakS = ss; }
    const hv = trk.H[si];
    if (hv > maxH) { maxH = hv; crestS = ss; }
    if (hv < minH) minH = hv;
  }

  let stationS, prefSide, desiredH, desiredOff;
  if (maxAbsK > 0.0052) {
    // Corner zone: elevated apex crane or sweeping low-apex telephoto strictly on the outside of the turn
    stationS = peakS + 14;
    prefSide = peakK >= 0 ? -1 : 1;
    const style = idx % 3;
    desiredH = style === 0 ? (4.4 + h1 * 1.4) : style === 1 ? (8.6 + h1 * 1.9) : (2.1 + h1 * 0.6);
    desiredOff = style === 0 ? (10.5 + h0 * 3.0) : style === 1 ? (12.5 + h0 * 3.5) : (8.2 + h0 * 2.2);
  } else if (maxH - minH > 3.2) {
    // Elevation crest zone: dramatic opposite-side crane panning across the rise & drop
    stationS = crestS + 10;
    prefSide = (idx & 1) ? 1 : -1;
    desiredH = 5.2 + h1 * 4.3;
    desiredOff = 10.5 + h0 * 4.8;
  } else {
    // Fast straight / sweeper: low kerbside telephoto flyby or mid barrier-crane alternating track sides
    stationS = zoneStart + zoneLen * (0.58 + h0 * 0.18);
    prefSide = (idx & 1) ? 1 : -1;
    const lowShot = (idx % 3) !== 1;
    desiredH = lowShot ? (2.0 + h1 * 0.65) : (4.5 + h1 * 1.2);
    desiredOff = lowShot ? (8.0 + h0 * 2.8) : (10.0 + h0 * 3.5);
  }

  const isCave = isDeepDark(curBiome);
  const isNether = curBiome?.style === 'nether';
  const isOcean = !!(curBiome?.underwater || curBiome?.style === 'ocean');
  const hasCeil = typeof world.ceiling === 'function';

  // 3 zone car checkpoints (entry, apex/mid, exit) to verify completely unobstructed sightlines
  const si0 = ((Math.round(zoneStart + zoneLen * 0.15) % N) + N) % N;
  const si1 = ((Math.round(maxAbsK > 0.0052 ? peakS : zoneCenter) % N) + N) % N;
  const si2 = ((Math.round(zoneStart + zoneLen * 0.85) % N) + N) % N;
  const c0x = trk.X[si0], c0y = trk.H[si0] + 1.15, c0z = trk.Z[si0];
  const c1x = trk.X[si1], c1y = trk.H[si1] + 1.15, c1z = trk.Z[si1];
  const c2x = trk.X[si2], c2y = trk.H[si2] + 1.15, c2z = trk.Z[si2];

  const baseSi = ((Math.round(stationS) % N) + N) % N;
  let bestScore = -1e9;
  let bestX = trk.X[baseSi] - trk.TZ[baseSi] * (world.hw + 3.5);
  let bestZ = trk.Z[baseSi] + trk.TX[baseSi] * (world.hw + 3.5);
  let bestBaseY = trk.H[baseSi] + desiredH, bestMaxY = Infinity;
  let bestRoadX = trk.X[baseSi], bestRoadZ = trk.Z[baseSi], bestSide = prefSide;

  let altScore = -1e9, altValid = false;
  let altX = bestX, altY = bestBaseY, altZ = bestZ, altMaxY = Infinity, altRoadX = bestRoadX, altRoadZ = bestRoadZ;

  for (let ci = 0; ci < _tvCandDefs.length; ci++) {
    const def = _tvCandDefs[ci];
    const side = def[0] * prefSide;
    const candS = stationS + def[1];
    const mode = def[2];
    const styleBonus = def[3];
    const si = ((Math.round(candS) % N) + N) % N;
    const tx0 = trk.X[si], tz0 = trk.Z[si], th0 = trk.H[si];
    const nx = -trk.TZ[si], nz = trk.TX[si];
    const inMonTun = curBiome?.style === 'shore' && typeof world.inTunnel === 'function' && world.inTunnel(si);

    let off, h;
    if (inMonTun) {
      off = mode === 2 ? 0.9 : 1.45;
      h = mode === 1 || mode === 2 ? 4.4 : clamp(desiredH, 2.1, 3.6);
    } else if (mode === 2) {
      // High crane right over the road verge (inside tree-clearance corridor!)
      off = isCave || isNether ? 2.2 : 2.6 + h0 * 1.1;
      h = isCave || isNether ? 7.4 : Math.max(7.8, desiredH + 3.4);
    } else if (mode === 3) {
      // Close road-verge low telephoto flyby
      off = isCave || isNether ? 2.4 : 3.2 + h0 * 1.2;
      h = 2.4 + h1 * 1.1;
    } else if (mode === 1) {
      // Elevated trackside crane
      off = (isCave || isNether) ? (5.2 + h1 * 2.5) : (desiredOff + 1.8);
      h = (isCave || isNether) ? 8.2 : Math.max(9.6, desiredH + 4.4);
    } else {
      // Primary low/mid trackside vantage
      off = (isCave || isNether) ? (5.5 + h1 * 3.0) : desiredOff;
      h = desiredH;
    }

    let px = tx0 + nx * side * (world.hw + off);
    let pz = tz0 + nz * side * (world.hw + off);
    if ((isCave || isNether) && hasCeil) {
      for (let k = 0; k < 5; k++) {
        const candOff = k === 0 ? off : k === 1 ? Math.min(off, 6.0) : k === 2 ? 3.8 : k === 3 ? 2.2 : 1.3;
        px = tx0 + nx * side * (world.hw + candOff);
        pz = tz0 + nz * side * (world.hw + candOff);
        off = candOff;
        const cc = world.ceiling(px, pz);
        if (cc != null && cc - Math.max(th0, world.surface(px, pz, sW).y) >= 4.2) break;
      }
    }

    let surfY = world.surface(px, pz, sW).y;
    if (!isOcean && world.water != null && surfY < world.water) surfY = world.water;
    if (world.lava != null && surfY < world.lava) surfY = world.lava + 1.0;
    const ceilY = minCeilingAlong(tx0, tz0, px, pz);
    const ceilMargin = isCave ? 1.6 : 1.4;
    let maxY = ceilY != null ? ceilY - ceilMargin : (isCave ? th0 + 10.5 : Infinity);
    if (isOcean && world.water != null) maxY = Math.min(maxY, world.water - 2.0);

    // Over deep cavern abysses or canyons (surfY < th0), keep crane cleanly above road level (clamped below maxY)
    let baseY = Math.max(surfY + h, th0 + Math.min(h, isCave ? h : 5.5));
    let obs = world.obstacle(px, pz, baseY - 0.6);
    if (obs != null && obs + 0.9 < maxY) {
      baseY = Math.max(baseY, obs + 0.9);
      obs = world.obstacle(px, pz, baseY - 0.6);
    }
    baseY = Math.min(baseY, maxY);
    const floorY = Math.min(maxY, surfY + 1.25);
    if (baseY < floorY) baseY = floorY;

    // Evaluate sightlines to entry, apex/mid, and exit car positions
    const clr0 = isSightlineClear(px, baseY, pz, c0x, c0y, c0z);
    const clr1 = isSightlineClear(px, baseY, pz, c1x, c1y, c1z);
    const clr2 = isSightlineClear(px, baseY, pz, c2x, c2y, c2z);
    const clearN = (clr0 ? 1 : 0) + (clr1 ? 1 : 0) + (clr2 ? 1 : 0);

    let score = styleBonus + clearN * 34.0 + (clearN === 3 ? 16.0 : 0) + (clr1 ? 8.0 : 0);
    if (isPointInTree(px, baseY, pz)) score -= 42.0;
    if (!inMonTun && trk.near(px, pz, false).d < world.hw + 1.6) score -= 24.0;
    if ((isCave || isNether) && hasCeil && world.ceiling(px, pz) == null) score -= 28.0;
    if (obs != null) score -= 16.0;
    if (surfY - th0 > 16) score -= (surfY - th0) * 0.55;
    if (maxY < surfY + 1.8) score -= 14.0;

    if (score > bestScore) {
      // Demote previous best to alt if on opposite side or well separated
      if (bestScore > -1e8 && (bestSide !== side || Math.hypot(bestX - px, bestZ - pz) > 16) && bestScore > altScore) {
        altScore = bestScore; altValid = true;
        altX = bestX; altY = bestBaseY; altZ = bestZ; altMaxY = bestMaxY; altRoadX = bestRoadX; altRoadZ = bestRoadZ;
      }
      bestScore = score; bestX = px; bestZ = pz; bestBaseY = baseY; bestMaxY = maxY;
      bestRoadX = tx0; bestRoadZ = tz0; bestSide = side;
    } else if (score > altScore && (side !== bestSide || Math.hypot(px - bestX, pz - bestZ) > 16)) {
      altScore = score; altValid = true;
      altX = px; altY = baseY; altZ = pz; altMaxY = maxY; altRoadX = tx0; altRoadZ = tz0;
    }
  }

  camState.tvStation = idx;
  camState.tvWorld = worldKey;
  camState.tvZoneCenter = zoneCenter;
  camState.tvX = bestX;
  camState.tvBaseY = bestBaseY;
  camState.tvY = bestBaseY;
  camState.tvZ = bestZ;
  camState.tvMaxY = bestMaxY;
  camState.tvRoadX = bestRoadX;
  camState.tvRoadZ = bestRoadZ;
  camState.tvSide = bestSide;
  camState.tvEscX = bestX;
  camState.tvEscZ = bestZ;
  camState.tvBlockedT = 0;
  camState.tvAltValid = altValid;
  camState.tvAltX = altX;
  camState.tvAltY = altY;
  camState.tvAltZ = altZ;
  camState.tvAltMaxY = altMaxY;
  camState.tvAltRoadX = altRoadX;
  camState.tvAltRoadZ = altRoadZ;
}
function raceCamera(dt) {
  const cdt = Math.min(dt, 0.05);
  const yaw = veh.yaw, spd = Math.abs(veh.u), cm = settings.cam, root = car.root;
  look.idle = look.drag ? 0 : look.idle + cdt;
  if (look.idle > 0.25) { const k = Math.min(1, cdt * 3.4); look.yaw -= look.yaw * k; look.pitch -= look.pitch * k; }

  // Speed normalized to 330 km/h (91.67 m/s) for authentic F1 dynamic FOV & aero feel
  const spdNorm = clamp(spd / 91.67, 0, 1.08);
  const steerAng = veh.steerAngle != null ? veh.steerAngle : veh.delta;
  const latG = veh.latG != null ? veh.latG : clamp((veh.ay || 0) / 9.81, -6, 6);
  const longG = veh.longG != null ? veh.longG : clamp((veh.ax || 0) / 9.81, -6.5, 4);
  const steerTarget = clamp(-steerAng * 2.25 + latG * 0.052, -0.58, 0.58) * clamp(spd / 16, 0, 1);
  camState.apex = lerp(camState.apex, steerTarget, Math.min(1, cdt * 7.8));

  // Realistic damped spring-damper vertical bump impulse model (silky-smooth on flat asphalt — zero sine-wave jitter!)
  const kerbAmt = veh.kerbIntensity != null ? veh.kerbIntensity : ((sC.kerb || sF.kerb || (sC.path && sC.d != null && sC.d > world.hw - 1.4 && sC.d < world.hw + 1.4)) ? clamp(spd / 26, 0, 1) : 0);
  const offTrack = veh.offTrack != null ? veh.offTrack : (sC.path === false);
  const bottoming = veh.bottoming || 0;

  if (kerbAmt > 0.05 && spd > 2) {
    camState.kerbDist += spd * cdt;
    // Distance-locked kerb rib impulse (~1.15m painted F1 kerb rib spacing)
    if (camState.kerbDist >= 1.15) {
      camState.kerbDist %= 1.15;
      const kImp = clamp(kerbAmt, 0, 1) * clamp(spd / 32, 0.25, 1.15);
      camState.bumpVel += 0.30 * kImp;
      camState.bumpPitchVel += 0.11 * kImp;
    }
  } else {
    camState.kerbDist = 0;
  }

  if (offTrack && spd > 2) {
    camState.offDist += spd * cdt;
    if (camState.offDist >= 1.55) {
      camState.offDist %= 1.55;
      const cell = Math.floor(veh.x * 1.7) * 73856093 ^ Math.floor(veh.z * 1.7) * 19349663;
      const rnd = ((cell >>> 0) % 1000) / 1000;
      const oImp = clamp(spd / 24, 0.2, 1.1) * (0.65 + rnd * 0.7);
      camState.bumpVel += 0.44 * oImp;
      camState.bumpPitchVel += 0.14 * oImp;
    }
  } else {
    camState.offDist = 0;
  }

  const botRise = Math.max(0, bottoming - camState.prevBottom);
  if (botRise > 0.04) {
    camState.bumpVel -= botRise * 0.92;
    camState.bumpPitchVel += botRise * 0.28;
  } else if (bottoming > 0.4 && spd > 30) {
    camState.bumpVel -= bottoming * 0.18 * cdt * 20;
  }
  camState.prevBottom = bottoming;

  // Unconditionally stable implicit damped spring-damper (crisp vertical settle, zero sideways wobble)
  const bOmega = 26, bZeta = 0.74;
  const bf = 1 + 2 * cdt * bZeta * bOmega;
  const bhoo = cdt * bOmega * bOmega;
  const bDet = 1 / (bf + cdt * bhoo);
  const oldBumpY = camState.bumpY;
  camState.bumpY = clamp((bf * oldBumpY + cdt * camState.bumpVel) * bDet, -0.045, 0.045);
  camState.bumpVel = (camState.bumpVel - bhoo * oldBumpY) * bDet;

  const pOmega = 22, pZeta = 0.78;
  const pf = 1 + 2 * cdt * pZeta * pOmega;
  const phoo = cdt * pOmega * pOmega;
  const pDet = 1 / (pf + cdt * phoo);
  const oldBumpP = camState.bumpPitch;
  camState.bumpPitch = clamp((pf * oldBumpP + cdt * camState.bumpPitchVel) * pDet, -0.026, 0.026);
  camState.bumpPitchVel = (camState.bumpPitchVel - phoo * oldBumpP) * pDet;

  // Longitudinal acceleration, crisp brake dive, lateral roll/head lean & upshift kick
  const longAcc = clamp(longG * 9.81, -62, 38);
  camState.acc = lerp(camState.acc, longAcc, Math.min(1, cdt * 6.0));
  const brakeDiveTgt = clamp(-camState.acc / 38, -0.38, 1.0);
  camState.dive = lerp(camState.dive, brakeDiveTgt, Math.min(1, cdt * 7.5));
  camState.shiftKick *= Math.exp(-cdt * 12.0);
  camState.rollLag = lerp(camState.rollLag, clamp(latG * 0.012, -0.052, 0.052), Math.min(1, cdt * 6.5));
  camState.headLean = lerp(camState.headLean, clamp(latG * 0.022, -0.09, 0.09), Math.min(1, cdt * 7.2));
  const fovKick = clamp(camState.acc * 0.065, -2.6, 3.2) + camState.shiftKick * 1.7;

  if (cm === 0) {
    // Pro Chase (index 0): locked-heading rock-solid chase with ZERO shake
    if (!camState.init) {
      camState.yaw = yaw; camState.yawVel = 0; camState.init = true;
      camState.pos.set(0, 0, 0); camState.posVel.set(0, 0, 0);
    }
    // Locked heading chase camera (zero turning lag — instant 1:1 response like the original!)
    camState.yaw = yaw;
    camState.yawVel = 0;

    const d0 = 5.65 + spd * 0.008;
    const hgt = 1.94;
    const cyaw = yaw + look.yaw;
    const d = d0 * Math.cos(look.pitch);
    const tx = root.position.x - Math.sin(cyaw) * d;
    const tz = root.position.z - Math.cos(cyaw) * d;
    let ty = root.position.y + hgt + d0 * Math.sin(look.pitch);
    const ground = world.surface(tx, tz, sW).y;
    const blockTop = world.obstacle(tx, tz, ty - 0.6);
    ty = Math.max(ty, ground + 0.85, blockTop != null ? blockTop + 0.6 : -1e9);
    // Cave & Nether vaulted roof clearance so cavern rock never clips the chase camera
    if (typeof world.ceiling === 'function') {
      const ceil = world.ceiling(tx, tz);
      if (ceil != null) ty = Math.min(ty, ceil - 1.15);
    } else if (isDeepDark(curBiome)) {
      ty = Math.min(ty, root.position.y + 5.0);
    }

    if (camState.pos.lengthSq() === 0 || camState.pos.distanceToSquared(root.position) > 400) {
      camState.pos.set(tx, ty, tz);
    } else {
      // Lock XZ directly to car heading (zero turn lag), track hills tightly so car framing stays grounded
      camState.pos.x = tx;
      camState.pos.z = tz;
      camState.pos.y = lerp(camState.pos.y, ty, Math.min(1, cdt * 22));
    }
    camera.position.set(camState.pos.x, camState.pos.y, camState.pos.z);
    const la = 8.5 * Math.max(0, Math.cos(look.yaw));
    camState.look.set(
      root.position.x + Math.sin(yaw) * la,
      root.position.y + 0.88,
      root.position.z + Math.cos(yaw) * la,
    );
    camera.up.set(0, 1, 0);
    camera.lookAt(camState.look);
    const targetFov = 58 + Math.min(14, spd * 0.13);
    camState.fov = lerp(camState.fov, targetFov, Math.min(1, cdt * 4));
  } else if (cm === 1) {
    // Low Action: dynamic low-slung rear-wing/diffuser chase with cornering weight-shift, crest compression & ultra-subtle bump impulse
    if (!camState.init) {
      camState.yaw = yaw; camState.yawVel = 0; camState.init = true;
      camState.pos.set(0, 0, 0); camState.posVel.set(0, 0, 0);
    }
    camState.yaw = yaw;
    camState.yawVel = 0;

    const crestDip = clamp(gTilt.p, -0.20, 0.20);
    const d0 = 4.25 + spd * 0.0065 - camState.dive * 0.16 + camState.shiftKick * 0.09;
    const hgt = 1.16 - crestDip * 0.48 - camState.dive * 0.045;
    const cyaw = yaw + look.yaw;
    const d = d0 * Math.cos(look.pitch);
    // Lateral cornering weight-shift reveals the sidepod & loaded rear tyre in fast sweepers
    const latSlide = -camState.headLean * 1.48 * Math.max(0, Math.cos(look.yaw));
    const tx = root.position.x - Math.sin(cyaw) * d + Math.cos(cyaw) * latSlide;
    const tz = root.position.z - Math.cos(cyaw) * d - Math.sin(cyaw) * latSlide;
    let ty = root.position.y + hgt + d0 * Math.sin(look.pitch);
    const ground = world.surface(tx, tz, sW).y;
    const blockTop = world.obstacle(tx, tz, ty - 0.5);
    ty = Math.max(ty, ground + 0.62, blockTop != null ? blockTop + 0.55 : -1e9);
    if (typeof world.ceiling === 'function') {
      const ceil = world.ceiling(tx, tz);
      if (ceil != null) ty = Math.min(ty, ceil - 1.1);
    } else if (isDeepDark(curBiome)) {
      ty = Math.min(ty, root.position.y + 4.5);
    }

    if (camState.pos.lengthSq() === 0 || camState.pos.distanceToSquared(root.position) > 400) {
      camState.pos.set(tx, ty, tz);
    } else {
      camState.pos.x = tx;
      camState.pos.z = tz;
      camState.pos.y = lerp(camState.pos.y, ty, Math.min(1, cdt * 14));
    }
    camera.position.set(camState.pos.x, camState.pos.y + camState.bumpY * 0.22, camState.pos.z);
    const la = 9.8 * Math.max(0, Math.cos(look.yaw));
    camState.look.set(
      root.position.x + Math.sin(yaw) * la,
      root.position.y + 0.72 + crestDip * 1.45,
      root.position.z + Math.cos(yaw) * la,
    );
    const lowRoll = camState.rollLag * 0.42;
    const sr = Math.sin(lowRoll);
    camUpTmp.set(Math.cos(cyaw) * sr, Math.cos(lowRoll), -Math.sin(cyaw) * sr);
    camera.up.copy(camUpTmp);
    camera.lookAt(camState.look);
    const targetFov = 62 + 16 * Math.pow(clamp(spdNorm, 0, 1), 1.12) + fovKick * 0.72;
    camState.fov = lerp(camState.fov, targetFov, Math.min(1, cdt * 5.4));
  } else if (cm === 5) {
    // Scenic Chase: sweeping, ultra-smooth cinematic chase showcasing car profile + biome vistas (ZERO shake!)
    if (!camState.init) {
      camState.yaw = yaw; camState.yawVel = 0; camState.init = true;
      camState.pos.set(0, 0, 0); camState.posVel.set(0, 0, 0);
      camState.look.set(root.position.x + Math.sin(yaw) * 14, root.position.y + 1.45, root.position.z + Math.cos(yaw) * 14);
    }
    const dyaw = angDiff(camState.yaw, yaw);
    camState.yaw += dyaw * (1 - Math.exp(-cdt * 4.2));
    // Silky elastic cornering swing (±0.22 rad) shows off car profile through sweepers
    camState.yaw = yaw + clamp(angDiff(yaw, camState.yaw), -0.22, 0.22);

    const aheadY = world.surface(root.position.x + Math.sin(yaw) * 28, root.position.z + Math.cos(yaw) * 28, sW).y;
    const elevBias = clamp((aheadY - root.position.y) * 0.16, -0.75, 1.05);
    const d0 = 8.9 + spd * 0.021 + Math.max(0, camState.acc) * 0.015;
    const hgt = 3.05 + elevBias * 0.55 + clamp(spdNorm, 0, 1) * 0.28;
    const cyaw = camState.yaw + look.yaw;
    const d = d0 * Math.cos(look.pitch);
    const scenicLat = -camState.headLean * 3.8 * Math.max(0, Math.cos(look.yaw));
    const tx = root.position.x - Math.sin(cyaw) * d + Math.cos(cyaw) * scenicLat;
    const tz = root.position.z - Math.cos(cyaw) * d - Math.sin(cyaw) * scenicLat;
    let ty = root.position.y + hgt + d0 * Math.sin(look.pitch);
    const ground = world.surface(tx, tz, sW).y;
    const blockTop = world.obstacle(tx, tz, ty - 0.6);
    ty = Math.max(ty, ground + 1.15, blockTop != null ? blockTop + 0.7 : -1e9);
    const minCeil = minCeilingAlong(root.position.x, root.position.z, tx, tz);
    if (minCeil != null) ty = Math.min(ty, minCeil - 1.35);
    else if (isDeepDark(curBiome)) ty = Math.min(ty, root.position.y + 5.5);
    if ((curBiome?.underwater || curBiome?.style === 'ocean') && world.water != null) ty = Math.min(ty, world.water - 1.8);

    const la = 15.0 * Math.max(0, Math.cos(look.yaw));
    tmpV.set(
      root.position.x + Math.sin(yaw) * la,
      root.position.y + 1.48 + elevBias * 0.60,
      root.position.z + Math.cos(yaw) * la,
    );
    if (camState.pos.lengthSq() === 0 || camState.pos.distanceToSquared(root.position) > 625) {
      camState.pos.set(tx, ty, tz);
      camState.look.copy(tmpV);
    } else {
      const kXZ = 1 - Math.exp(-cdt * 10.5);
      const kY = 1 - Math.exp(-cdt * 7.8);
      camState.pos.x = lerp(camState.pos.x, tx, kXZ);
      camState.pos.z = lerp(camState.pos.z, tz, kXZ);
      camState.pos.y = lerp(camState.pos.y, ty, kY);
      const postGround = world.surface(camState.pos.x, camState.pos.z, sW).y;
      if (camState.pos.y < postGround + 1.15) camState.pos.y = postGround + 1.15;
      const postCeil = minCeilingAlong(root.position.x, root.position.z, camState.pos.x, camState.pos.z);
      if (postCeil != null && camState.pos.y > postCeil - 1.35) camState.pos.y = postCeil - 1.35;
      if ((curBiome?.underwater || curBiome?.style === 'ocean') && world.water != null && camState.pos.y > world.water - 1.8) camState.pos.y = world.water - 1.8;
      camState.look.lerp(tmpV, 1 - Math.exp(-cdt * 12.5));
    }
    camera.position.set(camState.pos.x, camState.pos.y, camState.pos.z);
    camera.up.set(0, 1, 0);
    camera.lookAt(camState.look);
    const targetFov = 54 + 13 * Math.pow(clamp(spdNorm, 0, 1), 1.15) + fovKick * 0.30;
    camState.fov = lerp(camState.fov, targetFov, Math.min(1, cdt * 3.5));
  } else if (cm === 6) {
    // Heli: car-anchored broadcast helicopter smoothing ONLY relative offset (zero lag/rubberbanding at 350+ km/h!)
    const cx = root.position.x, cy = root.position.y, cz = root.position.z;
    const aheadX = cx + Math.sin(yaw) * 20, aheadZ = cz + Math.cos(yaw) * 20;
    const trk = world.track, tN = trk.N;
    const curS = ((lap.curS ?? trk.hint ?? 0) % tN + tN) % tN;
    const sIdx = Math.floor(curS) % tN;
    const isCaveOrNether = isDeepDark(curBiome) || curBiome?.style === 'nether';
    const isOcean = !!(curBiome?.underwater || curBiome?.style === 'ocean');
    const inMonTun = curBiome?.style === 'shore' && typeof world.inTunnel === 'function' && (world.inTunnel(curS) || world.inTunnel((curS + 25) % tN));
    const carCeil = minCeilingAlong(cx, cz, cx, cz, aheadX, aheadZ);
    let rawAvailH = carCeil != null ? Math.max(2.6, carCeil - 1.8 - cy) : (isDeepDark(curBiome) ? 10.5 : 28.0);
    if (isOcean && world.water != null) rawAvailH = Math.min(rawAvailH, Math.max(2.6, world.water - 2.2 - cy));
    // Treat tight tunnels & low cave squeezes as enclosed; allow Jeddah's colossal mega-caverns (availH > 18m) to sweep wide!
    const isTightEnclosed = inMonTun || (carCeil != null && rawAvailH < 16.5);

    const wasInit = camState.init;
    if (!wasInit) {
      camState.yaw = yaw; camState.yawVel = 0; camState.init = true;
      camState.posVel.set(0, 0, 0);
      camState.heliAngle = 0.55; camState.heliAlt = 18.5; camState.heliRad = 24.0;
      camState.heliBank = 0; camState.heliEnclosed = isTightEnclosed ? 1 : 0;
      camState.heliAvailH = rawAvailH;
    }

    // Smooth continuous flight progression (zero lap-wrap jump, zero high-speed spring lag)
    camState.heliPhase += cdt * (0.09 + clamp(spd, 0, 98) * 0.0038);
    camState.heliEnclosed = lerp(camState.heliEnclosed, isTightEnclosed ? 1 : 0, 1 - Math.exp(-cdt * 3.5));
    const availRate = rawAvailH < camState.heliAvailH ? 9.5 : 2.6;
    camState.heliAvailH = lerp(camState.heliAvailH, rawAvailH, 1 - Math.exp(-cdt * availRate));
    const yawRate = lerp(4.8, 7.2, camState.heliEnclosed);
    camState.yaw += angDiff(camState.yaw, yaw) * (1 - Math.exp(-cdt * yawRate));
    // Clamp heading lag tightly so even 180° hairpins keep the helicopter strictly behind the car
    camState.yaw = yaw + clamp(angDiff(yaw, camState.yaw), -0.18, 0.18);

    // Continuous curvature bias (smooth through 0 — zero chicane sign-flip snap!)
    const kNow = trk.K ? (trk.K[sIdx] || 0) : 0;
    const kAhead = trk.K ? (trk.K[(sIdx + 45) % tN] || 0) : 0;
    const kBlend = kNow * 0.42 + kAhead * 0.58;
    const kSmooth = clamp(kBlend * 80, -1, 1);
    const turnMag = Math.abs(kSmooth);

    const p = camState.heliPhase;
    // Always stay strictly behind the car while sweeping smoothly across rear-left, center, and rear-right angles
    let tgtAngle = clamp(Math.sin(p) * 0.78 + Math.sin(p * 0.43 + 1.15) * 0.22 + kSmooth * 0.24, -0.95, 0.95);
    if (isCaveOrNether) tgtAngle = clamp(tgtAngle, -0.75, 0.75);
    if (camState.heliEnclosed > 0.01) {
      const safeAngle = inMonTun ? 0 : clamp(tgtAngle, -0.40, 0.40);
      tgtAngle = lerp(tgtAngle, safeAngle, camState.heliEnclosed);
    }

    // Dynamic altitude (13.5m-23.5m) & horizontal radius (17.5m-30m) evolving smoothly with flight phase & speed
    const tgtAlt = clamp(18.5 + Math.cos(p * 0.74) * 3.4 + clamp(spdNorm, 0, 1) * 1.6 - turnMag * 2.0, 13.5, 23.5);
    const tgtRad = clamp(24.0 + Math.sin(p * 0.58 + 0.85) * 4.6 + clamp(spdNorm, 0, 1) * 2.2 - turnMag * 3.0, 17.5, 30.0);
    camState.heliAngle = clamp(lerp(camState.heliAngle, tgtAngle, 1 - Math.exp(-cdt * 1.7)), -0.95, 0.95);
    camState.heliAlt = lerp(camState.heliAlt, tgtAlt, 1 - Math.exp(-cdt * 1.8));
    camState.heliRad = lerp(camState.heliRad, tgtRad, 1 - Math.exp(-cdt * 1.8));

    // Scale altitude & radius cleanly inside tight squeezes, mega-caverns, Nether, Monaco tunnel, and underwater Miami
    const ceilScale = clamp((camState.heliAvailH - 2.2) / 14.0, 0.28, 1.0);
    const desiredHgt = Math.min(camState.heliAlt, camState.heliAvailH);
    const tgtEffRad = camState.heliRad * lerp(inMonTun ? 0.34 : 0.44, 1.0, ceilScale);
    camState.heliEffRad = wasInit ? lerp(camState.heliEffRad, tgtEffRad, 1 - Math.exp(-cdt * 4.5)) : tgtEffRad;

    const orbitYaw = camState.yaw + camState.heliAngle + look.yaw;
    const horizD = camState.heliEffRad * Math.cos(look.pitch);
    let desRelX = -Math.sin(orbitYaw) * horizD;
    let desRelZ = -Math.cos(orbitYaw) * horizD;

    // Inside caves/Nether/Monaco tunnel, pull relative offset gently inside the carved cavern vault
    if ((isCaveOrNether || inMonTun) && typeof world.ceiling === 'function') {
      for (let step = 0; step < 4; step++) {
        const tc = world.ceiling(cx + desRelX, cz + desRelZ);
        if (tc != null && tc - cy >= 4.2) break;
        desRelX *= 0.62;
        desRelZ *= 0.62;
      }
    }

    const tx = cx + desRelX, tz = cz + desRelZ;
    let ty = cy + desiredHgt + camState.heliEffRad * Math.sin(look.pitch);
    const groundT = world.surface(tx, tz, sW).y;
    const groundMid = world.surface((tx + cx) * 0.5, (tz + cz) * 0.5, sW).y;
    const sightCeil = minCeilingAlong(cx, cz, tx, tz, aheadX, aheadZ);
    let maxCeilY = sightCeil != null ? sightCeil - 1.75 : (isDeepDark(curBiome) ? cy + 10.5 : Infinity);
    if (isOcean && world.water != null) maxCeilY = Math.min(maxCeilY, world.water - 2.2);

    const blockTop = world.obstacle(tx, tz, ty - 0.8);
    if (blockTop != null && blockTop + 1.0 < maxCeilY) ty = Math.max(ty, blockTop + 1.0);
    const minTerrainY = Math.max(groundT, groundMid - 1.5) + 2.5;
    ty = Math.max(ty, minTerrainY);
    if (ty > maxCeilY) ty = maxCeilY;
    if (ty < groundT + 1.2 && groundT + 1.2 <= maxCeilY) ty = groundT + 1.2;
    const desRelY = ty - cy;

    // Velocity-based relative look-ahead keeps the car framed dynamically in motion
    const leadScale = 0.22 * Math.max(0.25, Math.cos(look.yaw));
    const desLookX = clamp((veh.vx || Math.sin(yaw) * spd) * leadScale, -14, 14);
    const desLookY = 0.9;
    const desLookZ = clamp((veh.vz || Math.cos(yaw) * spd) * leadScale, -14, 14);

    const prevPosX = camState.pos.x, prevPosY = camState.pos.y, prevPosZ = camState.pos.z;
    const prevRelX = camState.heliRelX, prevRelZ = camState.heliRelZ;

    if (!wasInit) {
      camState.heliRelX = desRelX; camState.heliRelY = desRelY; camState.heliRelZ = desRelZ;
      camState.heliLookRelX = desLookX; camState.heliLookRelY = desLookY; camState.heliLookRelZ = desLookZ;
    } else {
      // Polar-smoothed (yaw, heliAngle, heliEffRad) guarantees Heli ALWAYS stays behind the car even through 180° hairpins!
      const kY = 1 - Math.exp(-cdt * lerp(4.2, 7.6, camState.heliEnclosed));
      const kL = 1 - Math.exp(-cdt * 8.2);
      camState.heliRelX = desRelX;
      camState.heliRelY = lerp(camState.heliRelY, desRelY, kY);
      camState.heliRelZ = desRelZ;
      camState.heliLookRelX = lerp(camState.heliLookRelX, desLookX, kL);
      camState.heliLookRelY = lerp(camState.heliLookRelY, desLookY, kL);
      camState.heliLookRelZ = lerp(camState.heliLookRelZ, desLookZ, kL);
    }

    let px = cx + camState.heliRelX;
    let py = cy + camState.heliRelY;
    let pz = cz + camState.heliRelZ;

    // Smooth post-offset vertical clearance guard (hard ceiling safety, smooth ground cushion — never clips or snaps)
    const postGround = world.surface(px, pz, sW).y;
    const postCeil = minCeilingAlong(cx, cz, px, pz, aheadX, aheadZ);
    let postMaxY = postCeil != null ? postCeil - 1.65 : (isDeepDark(curBiome) ? cy + 10.5 : Infinity);
    if (isOcean && world.water != null) postMaxY = Math.min(postMaxY, world.water - 2.2);
    if (py > postMaxY) {
      py = postMaxY;
      camState.heliRelY = py - cy;
    }
    const softMinY = Math.min(postMaxY, postGround + (postMaxY < postGround + 3.2 ? 1.25 : 2.5));
    if (py < softMinY) {
      py = wasInit ? lerp(py, softMinY, 1 - Math.exp(-cdt * 14.0)) : softMinY;
      const hardMinY = Math.min(postMaxY, postGround + 1.15);
      if (py < hardMinY) py = hardMinY;
      camState.heliRelY = py - cy;
    }

    camState.pos.set(px, py, pz);
    camState.look.set(cx + camState.heliLookRelX, cy + camState.heliLookRelY, cz + camState.heliLookRelZ);

    // Track smooth world velocity for Heli audio Doppler & lateral relative motion for subtle banking
    if (!wasInit || cdt <= 1e-4) {
      camState.posVel.set(veh.vx || 0, 0, veh.vz || 0);
    } else {
      const invDt = 1 / cdt;
      const kV = 1 - Math.exp(-cdt * 10.0);
      camState.posVel.x = lerp(camState.posVel.x, clamp((px - prevPosX) * invDt, -130, 130), kV);
      camState.posVel.y = lerp(camState.posVel.y, clamp((py - prevPosY) * invDt, -50, 50), kV);
      camState.posVel.z = lerp(camState.posVel.z, clamp((pz - prevPosZ) * invDt, -130, 130), kV);
    }

    // Subtle aerial roll bank into helicopter lateral orbit motion (ZERO synthetic shake/hover wobble!)
    const lx = camState.look.x - px, lz = camState.look.z - pz;
    const lLen = Math.hypot(lx, lz) || 1;
    const camRightX = -lz / lLen, camRightZ = lx / lLen;
    const relVx = wasInit && cdt > 1e-4 ? clamp((camState.heliRelX - prevRelX) / cdt, -45, 45) : 0;
    const relVz = wasInit && cdt > 1e-4 ? clamp((camState.heliRelZ - prevRelZ) / cdt, -45, 45) : 0;
    const latOrbitVel = relVx * camRightX + relVz * camRightZ;
    const bankTgt = clamp(latOrbitVel * 0.0022, -0.042, 0.042) * (1 - camState.heliEnclosed * 0.7);
    camState.heliBank = lerp(camState.heliBank, bankTgt, 1 - Math.exp(-cdt * 3.2));
    const sb = Math.sin(camState.heliBank);
    camUpTmp.set(camRightX * sb, Math.cos(camState.heliBank), camRightZ * sb);

    camera.position.copy(camState.pos);
    camera.up.copy(camUpTmp);
    camera.lookAt(camState.look);
    // Subtle broadcast telephoto auto-zoom (38° far -> 52° close)
    const camDist = camState.pos.distanceTo(root.position);
    const distT = clamp((camDist - 17) / 23, 0, 1);
    const targetFov = lerp(52, 38, distT);
    camState.fov = wasInit ? lerp(camState.fov, targetFov, Math.min(1, cdt * 3.2)) : targetFov;
  } else if (cm === 7) {
    // TV Broadcast: cheap deterministic trackside F1 TV camera stations with telephoto auto-zoom, sightline crest-lift & ZERO shake
    const cx = root.position.x, cy = root.position.y, cz = root.position.z;
    const trk = world.track, N = trk.N;
    const q = trk.near(cx, cz);
    const curS = ((q.s % N) + N) % N;
    const numStations = Math.max(4, Math.round(N / 400));
    const zoneLen = N / numStations;

    // Cinematic ~400m station zones with 3.2s minimum hold & hysteresis so cameras pan smoothly without rapid cutting
    if (camState.tvCutCooldown > 0) camState.tvCutCooldown -= cdt;
    camState.tvHoldT += cdt;
    let cut = !camState.init || camState.tvStation < 0 || camState.tvWorld !== worldKey;
    if (!cut) {
      let dS = curS - camState.tvZoneCenter;
      if (dS > N * 0.5) dS -= N;
      else if (dS < -N * 0.5) dS += N;
      const absD = Math.abs(dS);
      if (absD > zoneLen * 0.85 || (absD > zoneLen * 0.58 && camState.tvHoldT >= 3.2)) cut = true;
    }
    if (cut) {
      const nextIdx = Math.floor(curS / zoneLen) % numStations;
      resolveTvStation(nextIdx, numStations, zoneLen);
      camState.tvHoldT = 0;
      camState.init = true;
    }

    const isOcean = !!(curBiome?.underwater || curBiome?.style === 'ocean');
    const isCave = isDeepDark(curBiome);
    const hasCeil = typeof world.ceiling === 'function';
    const carAimY = cy + 1.15;

    let sx = camState.tvEscX, sz = camState.tvEscZ;
    // Fast 2-point midpoint terrain check (1/3 & 2/3 along ray): baseline crane lift over hill crests
    const m1x = sx + (cx - sx) * 0.3333, m1z = sz + (cz - sz) * 0.3333;
    const m2x = sx + (cx - sx) * 0.6667, m2z = sz + (cz - sz) * 0.6667;
    const g1 = world.surface(m1x, m1z, sW).y + 1.15;
    const g2 = world.surface(m2x, m2z, sW).y + 1.15;
    const reqY1 = (3 * g1 - carAimY) * 0.5;
    const reqY2 = 3 * g2 - 2 * carAimY;

    let maxLiftY = camState.tvMaxY;
    const tvCeilMargin = isCave ? 1.6 : 1.4;
    if (hasCeil) {
      const c0 = world.ceiling(sx, sz);
      if (c0 != null) maxLiftY = Math.min(maxLiftY, c0 - tvCeilMargin);
      const c1 = world.ceiling(m1x, m1z);
      if (c1 != null) maxLiftY = Math.min(maxLiftY, c1 - tvCeilMargin);
      const c2 = world.ceiling(m2x, m2z);
      if (c2 != null) maxLiftY = Math.min(maxLiftY, c2 - tvCeilMargin);
    }
    if (isOcean && world.water != null) maxLiftY = Math.min(maxLiftY, world.water - 2.0);
    let desiredY = Math.min(Math.max(camState.tvBaseY, reqY1, reqY2), maxLiftY);

    // Live per-frame 7-point sightline guard: trees, blocks, arches & crests NEVER block the car
    let sightClear = isSightlineClear(sx, desiredY, sz, cx, carAimY, cz);
    if (!sightClear) {
      let foundEscape = false;
      // 1. Try smooth vertical crane lift first (+2.5m, +5.5m, +9.5m, +14m) clamped below ceiling & ocean surface
      for (let ei = 0; ei < 4; ei++) {
        const tryY = Math.min(desiredY + (ei === 0 ? 2.5 : ei === 1 ? 5.5 : ei === 2 ? 9.5 : 14.0), maxLiftY);
        if (tryY <= desiredY + 0.25) break;
        if (isSightlineClear(sx, tryY, sz, cx, carAimY, cz)) {
          desiredY = tryY;
          foundEscape = true;
          break;
        }
      }
      // 2. Try lateral escape sliding inward toward the clear road-verge corridor (and optional lift)
      if (!foundEscape) {
        const toRoadX = camState.tvRoadX - camState.tvX;
        const toRoadZ = camState.tvRoadZ - camState.tvZ;
        const toRoadLen = Math.hypot(toRoadX, toRoadZ);
        if (toRoadLen > 1.5) {
          for (let li = 0; li < 3 && !foundEscape; li++) {
            const frac = li === 0 ? 0.35 : li === 1 ? 0.65 : 0.88;
            const ex = camState.tvX + toRoadX * frac;
            const ez = camState.tvZ + toRoadZ * frac;
            let eMaxY = Infinity;
            if (hasCeil) {
              const ec = minCeilingAlong(camState.tvRoadX, camState.tvRoadZ, ex, ez);
              if (ec != null) eMaxY = Math.min(eMaxY, ec - 1.4);
              else if (isCave) eMaxY = Math.min(eMaxY, cy + 13.5);
            }
            if (isOcean && world.water != null) eMaxY = Math.min(eMaxY, world.water - 2.0);
            const eFloor = Math.min(eMaxY, world.surface(ex, ez, sW).y + 1.35);
            for (let yi = 0; yi < 3; yi++) {
              const ey = clamp(desiredY + (yi === 0 ? 0 : yi === 1 ? 4.0 : 8.5), eFloor, eMaxY);
              if (isSightlineClear(ex, ey, ez, cx, carAimY, cz)) {
                camState.tvEscX = ex;
                camState.tvEscZ = ez;
                sx = ex; sz = ez;
                desiredY = ey;
                maxLiftY = eMaxY;
                foundEscape = true;
                break;
              }
            }
          }
        }
      }
      if (foundEscape) {
        camState.tvBlockedT = 0;
        sightClear = true;
      } else {
        camState.tvBlockedT += cdt;
        // 3. Clean broadcast cut to an unobstructed alternate station or ahead-of-car verge crane
        if (cut || (camState.tvBlockedT > 0.24 && camState.tvCutCooldown <= 0)) {
          let cutDone = false;
          if (camState.tvAltValid && isSightlineClear(camState.tvAltX, camState.tvAltY, camState.tvAltZ, cx, carAimY, cz)) {
            camState.tvX = camState.tvAltX; camState.tvBaseY = camState.tvAltY; camState.tvY = camState.tvAltY;
            camState.tvZ = camState.tvAltZ; camState.tvMaxY = camState.tvAltMaxY;
            camState.tvRoadX = camState.tvAltRoadX; camState.tvRoadZ = camState.tvAltRoadZ;
            camState.tvEscX = camState.tvAltX; camState.tvEscZ = camState.tvAltZ;
            camState.tvAltValid = false;
            sx = camState.tvX; sz = camState.tvZ; desiredY = camState.tvBaseY;
            cut = true; cutDone = true;
          }
          if (!cutDone) {
            // Try next station along the track if it has a clear view of the car right now
            const fwdIdx = (camState.tvStation + 1) % numStations;
            const prevStation = camState.tvStation;
            const prevX = camState.tvX, prevY = camState.tvBaseY, prevZ = camState.tvZ, prevMaxY = camState.tvMaxY;
            const prevRX = camState.tvRoadX, prevRZ = camState.tvRoadZ, prevZC = camState.tvZoneCenter;
            resolveTvStation(fwdIdx, numStations, zoneLen);
            if (isSightlineClear(camState.tvX, camState.tvBaseY, camState.tvZ, cx, carAimY, cz)) {
              sx = camState.tvX; sz = camState.tvZ; desiredY = camState.tvBaseY;
              cut = true; cutDone = true;
            } else {
              // Restore and place an emergency clear high crane right on the road verge ahead of the car
              camState.tvStation = prevStation; camState.tvZoneCenter = prevZC;
              camState.tvX = prevX; camState.tvBaseY = prevY; camState.tvZ = prevZ; camState.tvMaxY = prevMaxY;
              camState.tvRoadX = prevRX; camState.tvRoadZ = prevRZ;
              const aSi = ((Math.round(curS + 34) % N) + N) % N;
              const ax0 = trk.X[aSi], az0 = trk.Z[aSi], ah0 = trk.H[aSi];
              const anx = -trk.TZ[aSi], anz = trk.TX[aSi];
              for (let sPass = 0; sPass < 2 && !cutDone; sPass++) {
                const sgn = sPass === 0 ? -camState.tvSide : camState.tvSide;
                const ex = ax0 + anx * sgn * (world.hw + 2.2);
                const ez = az0 + anz * sgn * (world.hw + 2.2);
                let eMaxY = Infinity;
                if (hasCeil) {
                  const ec = minCeilingAlong(ax0, az0, ex, ez);
                  if (ec != null) eMaxY = Math.min(eMaxY, ec - 1.4);
                  else if (isCave) eMaxY = Math.min(eMaxY, ah0 + 13.5);
                }
                if (isOcean && world.water != null) eMaxY = Math.min(eMaxY, world.water - 2.0);
                const eSurf = world.surface(ex, ez, sW).y;
                const ey = clamp(Math.max(eSurf + 5.5, ah0 + 5.5), Math.min(eMaxY, eSurf + 1.4), eMaxY);
                if (isSightlineClear(ex, ey, ez, cx, carAimY, cz)) {
                  camState.tvX = ex; camState.tvBaseY = ey; camState.tvY = ey;
                  camState.tvZ = ez; camState.tvMaxY = eMaxY;
                  camState.tvRoadX = ax0; camState.tvRoadZ = az0;
                  camState.tvEscX = ex; camState.tvEscZ = ez;
                  sx = ex; sz = ez; desiredY = ey;
                  cut = true; cutDone = true;
                }
              }
            }
          }
          if (cutDone) {
            camState.tvBlockedT = 0;
            camState.tvCutCooldown = 3.0;
            camState.tvHoldT = 0;
          }
        }
      }
    } else {
      camState.tvBlockedT = 0;
    }

    if (cut) {
      camState.tvX = sx;
      camState.tvZ = sz;
      camState.tvY = desiredY;
    } else {
      const kEsc = 1 - Math.exp(-cdt * 9.0);
      camState.tvX = lerp(camState.tvX, sx, kEsc);
      camState.tvZ = lerp(camState.tvZ, sz, kEsc);
      camState.tvY = lerp(camState.tvY, desiredY, 1 - Math.exp(-cdt * 7.5));
    }
    camState.pos.set(camState.tvX, camState.tvY, camState.tvZ);

    // Smooth broadcast pan slightly ahead of car velocity + dynamic telephoto auto-zoom (26°-34° far -> 46°-54° flyby)
    const dist = Math.hypot(cx - camState.tvX, carAimY - camState.tvY, cz - camState.tvZ);
    const leadT = clamp(dist / 95, 0.035, 0.13);
    const vx = veh.vx != null ? veh.vx : Math.sin(yaw) * spd;
    const vz = veh.vz != null ? veh.vz : Math.cos(yaw) * spd;
    tmpV.set(cx + vx * leadT, cy + 0.72, cz + vz * leadT);
    if (cut) camState.look.copy(tmpV);
    else camState.look.lerp(tmpV, 1 - Math.exp(-cdt * 14.5));

    camera.position.copy(camState.pos);
    camera.up.set(0, 1, 0);
    camera.lookAt(camState.look);
    const farT = clamp((dist - 16) / 185, 0, 1);
    const targetFov = lerp(52, 21, Math.pow(farT, 0.72));
    if (cut) camState.fov = targetFov;
    else camState.fov = lerp(camState.fov, targetFov, 1 - Math.exp(-cdt * 6.5));
  } else {
    // Onboard cameras: 2 = TV Pod (T-Cam), 3 = Cockpit / Visor, 4 = Nose
    const idx = clamp(cm - 2, 0, 2);
    const p = onboardPos(car)[idx];
    const isTcam = idx === 0, isCockpit = idx === 1, isNose = idx === 2;
    // Silky-smooth on flat asphalt; crisp physical suspension bump + G-force head lean, brake dive & shift recoil
    const sprungMat = getSprungNode(car).matrixWorld;
    const crestDip = clamp(gTilt.p, -0.20, 0.20);
    const leanX = (isTcam ? 0.34 : isCockpit ? 1.18 : 0.10) * camState.headLean;
    const posDiveY = camState.dive * (isTcam ? 0.026 : isCockpit ? 0.044 : 0.032);
    const posDiveZ = camState.dive * (isTcam ? 0.042 : isCockpit ? 0.068 : 0.036);
    const shiftZ = camState.shiftKick * (isTcam ? 0.040 : isCockpit ? 0.034 : 0.026);
    const bumpPosY = camState.bumpY * (isCockpit ? 0.65 : isNose ? 0.55 : 0.32);
    camera.position.set(
      p[0] - leanX,
      p[1] - posDiveY - (isNose ? crestDip * 0.16 : 0) + bumpPosY,
      p[2] + posDiveZ - shiftZ,
    ).applyMatrix4(sprungMat);
    if (isNose) {
      const noseGround = world.surface(camera.position.x, camera.position.z, sW).y;
      if (camera.position.y < noseGround + 0.24) camera.position.y = noseGround + 0.24;
    }

    // Look cleanly over front nose & steering front tyres down the apex (physical bump & shift pitch applied cleanly in local frame)
    const apexLead = (isTcam ? 2.9 : isCockpit ? 4.35 : 0.95) * camState.apex;
    const pitchRad = camState.bumpPitch * (isCockpit ? 0.58 : isNose ? 0.45 : 0.28)
      + camState.shiftKick * (isTcam ? 0.0095 : isCockpit ? 0.0080 : 0.0065);
    const lookDrop = (isTcam ? -0.62 : isCockpit ? -0.14 : -0.06)
      - camState.dive * (isTcam ? 0.28 : isCockpit ? 0.36 : 0.18)
      + (isNose ? crestDip * 0.68 : 0)
      + pitchRad * 18;
    const lookXBase = isTcam ? p[0] * 0.32 : p[0];
    tmpV.set(
      lookXBase - apexLead,
      p[1] + lookDrop,
      p[2] + 18,
    ).applyMatrix4(sprungMat);

    // Horizon-stabilized subtle G-force roll tilt
    const leanRoll = (isTcam ? 0.32 : isCockpit ? 1.15 : 0.20) * camState.rollLag;
    camUpTmp.set(Math.sin(leanRoll), Math.cos(leanRoll), 0).applyQuaternion(car.root.quaternion);
    camera.up.copy(camUpTmp);
    camera.lookAt(tmpV);

    // TV Pod: 72° -> 85° (wide zoomed-out broadcast T-Cam) | Cockpit: 67° -> 79° | Nose: 72° -> 86°
    const baseFov = isTcam ? 72 : isCockpit ? 67 : 72;
    const spdSpan = isTcam ? 13 : isCockpit ? 12 : 14;
    const targetFov = baseFov + spdSpan * Math.pow(clamp(spdNorm, 0, 1), 1.18) + fovKick * (isNose ? 0.80 : isCockpit ? 0.72 : 0.65);
    camState.fov = lerp(camState.fov, targetFov, Math.min(1, cdt * 5.8));
    camState.init = false;
  }
  camera.fov = camState.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
}
let menuT = 0;
const garageOrbit = { angle: 0.56, pitch: 0.21, drag: false, lastX: 0, lastY: 0, idle: 9 };
canvas.addEventListener('pointerdown', (e) => {
  if (screen !== 'garage' || e.button !== 0) return;
  garageOrbit.drag = true; garageOrbit.lastX = e.clientX; garageOrbit.lastY = e.clientY; garageOrbit.idle = 0;
  canvas.setPointerCapture?.(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (!garageOrbit.drag || screen !== 'garage') return;
  const dx = e.clientX - garageOrbit.lastX, dy = e.clientY - garageOrbit.lastY;
  garageOrbit.lastX = e.clientX; garageOrbit.lastY = e.clientY;
  garageOrbit.angle -= dx * 0.008;
  garageOrbit.pitch = clamp(garageOrbit.pitch + dy * 0.004, 0.10, 0.58);
  garageOrbit.idle = 0;
});
const endGarageDrag = () => { garageOrbit.drag = false; };
canvas.addEventListener('pointerup', endGarageDrag);
canvas.addEventListener('pointercancel', endGarageDrag);
function menuCamera(dt) {
  menuT += dt;
  const p = car.root.position;
  const fx = Math.sin(veh.yaw), fz = Math.cos(veh.yaw);
  camera.up.set(0, 1, 0);
  if (screen === 'garage') {
    if (!garageOrbit.drag) {
      garageOrbit.idle += dt;
      if (garageOrbit.idle > 1.4) garageOrbit.angle += dt * 0.22;
    }
    const a = Math.atan2(fx, fz) + garageOrbit.angle;
    const r = 6.35;
    const horiz = r * Math.cos(garageOrbit.pitch);
    const cx = p.x + Math.sin(a) * horiz, cz = p.z + Math.cos(a) * horiz;
    const gy = world.surface(cx, cz, sW).y;
    let cy = Math.max(p.y + 0.48 + r * Math.sin(garageOrbit.pitch), gy + 0.72);
    if (typeof world.ceiling === 'function') { const ceil = world.ceiling(cx, cz); if (ceil != null) cy = Math.min(cy, ceil - 1.0); }
    camera.position.set(cx, cy, cz);
    // Aim slightly below car center so the entire F1 car floats cleanly above the bottom paddock dock
    camera.lookAt(p.x, p.y - 0.42, p.z);
    camera.fov = 39;
  } else {
    // Heroic Minecraft title panorama: live 3D car centered cleanly between top logo & bottom command deck
    const a = Math.atan2(sunDir.x * 0.6 + fx, sunDir.z * 0.6 + fz) + Math.sin(menuT * 0.07) * 0.65;
    const r = 8.4, h = 2.05 + Math.sin(menuT * 0.18) * 0.18;
    const cx = p.x + Math.sin(a) * r, cz = p.z + Math.cos(a) * r;
    const gy = world.surface(cx, cz, sW).y;
    let cy = Math.max(p.y + h, gy + 1.0);
    if (typeof world.ceiling === 'function') { const ceil = world.ceiling(cx, cz); if (ceil != null) cy = Math.min(cy, ceil - 1.0); }
    camera.position.set(cx, cy, cz);
    camera.lookAt(p.x, p.y + 0.62, p.z);
    camera.fov = 50;
  }
  camera.updateProjectionMatrix();
  // Keep showcase car lights & grounded biome lighting alive on the menu
  const deepDark = isDeepDark(curBiome);
  const darkScene = deepDark || !!curBiome?.night;
  const pulse = 0.5 + 0.5 * Math.sin(menuT * 2.4);
  updateGroundedCarLighting(dt, false);
  _carLightsOpts.braking = false; _carLightsOpts.ers = true; _carLightsOpts.throttle = 0.08;
  _carLightsOpts.night = darkScene; _carLightsOpts.time = menuT;
  car.setCarLights?.(_carLightsOpts);
  car.setBrakeGlow?.(0);
  updateDynamicCarLights(darkScene, deepDark, 0, pulse > 0.55);
}

// ---------------------------------------------------------------- main loop & smart 60+ FPS budgeter
let last = performance.now();
const perf = { emaMs: 16.6, tileBudget: 4 };
function watchPerf(rawDt) {
  const ms = Math.min(rawDt * 1000, 120);
  perf.emaMs += (ms - perf.emaMs) * 0.08;
  // Adaptive per-frame tile upload budget: throttle uploads smoothly when frame time rises
  const Q = QUALITY[settings.q];
  if (perf.emaMs > 22) perf.tileBudget = 1;
  else if (perf.emaMs > 17.5) perf.tileBudget = Math.max(1, Math.min(2, Q.budget));
  else perf.tileBudget = Q.budget;
}
let probeTick = 0;
const hideForProbe = (h) => { if (car) car.root.visible = !h; smoke.pts.visible = !h; };
const fpsState = { acc: 0, n: 0, el: null, lastStr: '' };
function tickFps(rawDt) {
  if (!settings.fps) return;
  fpsState.acc += rawDt; fpsState.n++;
  if (fpsState.acc < 0.25) return;
  const f = Math.round(fpsState.n / fpsState.acc);
  fpsState.acc = 0; fpsState.n = 0;
  const el = fpsState.el || (fpsState.el = $('fpsVal'));
  if (!el) return;
  const st = rtx.getStats?.();
  const tier = st?.rtxTier ? ` · RTX ${String(st.rtxTier).toUpperCase()}` : '';
  const sc = st?.resScale != null ? ` · ${Math.round(st.resScale * 100)}%` : '';
  const s = `${f} FPS${tier}${sc}`;
  if (fpsState.lastStr !== s) {
    fpsState.lastStr = s;
    el.textContent = s;
    el.style.color = f >= 50 ? '#80ff20' : f >= 30 ? '#ffff55' : '#ff5555';
  }
}
const _rtxCarVel = { x: 0, z: 0 };
const _rtxOpts = { carPos: null, carVel: null, sunDir, biome: null, shadowFactor: 1, elapsed: 0, qualityCfg: null, mats: null };
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - last) / 1000;
  const dt = Math.min(0.05, rawDt); last = now;
  const clampedRaw = Math.min(rawDt, 0.25);
  const qCfg = getQualityCfg();
  watchPerf(clampedRaw);
  if (settings.adaptiveFps && !window.__noPerf && screen !== 'loading' && !paused) {
    rtx.stepAdaptiveFPS(clampedRaw, qCfg);
    // Safeguard: keep Retina DPR crisp (>= 85% base) while allowing smooth 60 FPS lock
    const minPr = qCfg.baseDpr * 0.85;
    if (renderer.getPixelRatio() < minPr - 0.005) {
      renderer.setPixelRatio(minPr);
      rtx.resize(view.w, view.h, minPr);
    }
  }
  tickFps(clampedRaw);
  const t = now / 1000;
  sharedUniforms.uTime.value = t; skyU.time.value = t;
  if (mats) mats.water.uniforms.uTime.value = t;
  const Q = QUALITY[settings.q];
  if (!world || !car) { renderer.render(scene, camera); return; }
  if (rLine) rLine.visible = settings.line && screen === 'race';
  const range = getRenderRange();
  if (screen === 'race') {
    if (!paused) simulate(dt);
    raceCamera(dt);
    if (!paused) { flushAudio(dt); updateHud(dt); }
    world.update(camera.position.x, camera.position.z, perf.tileBudget, range, Q.detail, aheadPts(Math.abs(veh.u)));
    if (settings.particles) { debris.update(paused ? 0 : dt); if (!vfx) smoke.update(paused ? 0 : dt); }
  } else if (screen !== 'loading') {
    menuCamera(dt);
    if (screen === 'tracks') tickTrackShowcase(dt);
    world.update(car.root.position.x, car.root.position.z, Math.min(perf.tileBudget + 1, Q.budget + 2), Math.min(range, 920), Q.detail);
  }
  if (vfx) vfx.update(paused ? 0 : dt, camera.position.x, camera.position.y, camera.position.z);
  else if (settings.particles) weather.update(dt, camera.position.x, camera.position.y, camera.position.z);
  skyU.camPos.value.copy(camera.position);
  const focus = car.root.position;
  sky.position.copy(camera.position);
  const deepDark = isDeepDark(curBiome);
  const vaulted = deepDark || curBiome?.style === 'nether';
  if (sunShafts) {
    const showShafts = !curBiome?.night && !vaulted;
    if (showShafts) sunShafts.update(camera, sunDir, sunCol, t, true);
    else if (sunShafts.mesh) sunShafts.mesh.visible = false;
  }
  if (!vaulted && !curBiome?.underwater) cloudLayer.update(t, camera.position.x, camera.position.z);
  if (seaTop.visible) { seaTop.position.x = camera.position.x; seaTop.position.z = camera.position.z; seaTop.material.uniforms.t.value = t; fogU.uCausT.value = t; }
  // the reflection probe renders one cube face every third frame (it re-draws the world)
  if (probe && screen !== 'loading' && (++probeTick % 3) === 0) { tmpV.copy(focus); tmpV.y += 0.8; probe.update(renderer, scene, tmpV, hideForProbe); }
  if (window.__camHook) window.__camHook(camera, car);
  // the loading screen covers the view: skip drawing so all the time goes into building terrain
  if (screen === 'loading') return;
  if (veh) { _rtxCarVel.x = veh.vx; _rtxCarVel.z = veh.vz; _rtxOpts.carVel = _rtxCarVel; }
  else _rtxOpts.carVel = undefined;
  _rtxOpts.carPos = focus;
  _rtxOpts.biome = curBiome;
  _rtxOpts.shadowFactor = deepDark ? 0.62 : (1 - carOccSmooth);
  _rtxOpts.elapsed = t;
  _rtxOpts.qualityCfg = qCfg;
  _rtxOpts.mats = mats;
  rtx.update(dt, _rtxOpts);
  rtx.render(scene, camera);
}

// ---------------------------------------------------------------- boot
(async function boot() {
  try { inject(); } catch { /* ignore */ }
  resize();
  await atlasReady;
  cssTiles();
  drawLogo();
  showScreen('loading');
  $('ltitle').textContent = "F1 but it's Minecraft";
  $('lstat').textContent = 'Generating ' + BIOMES[sel.biome].circuit + ' - ' + BIOMES[sel.biome].name + '…';
  applyQuality();
  await ensureWorld();
  await ensureCar();
  placeCarAt(world.track.N - 30);
  const bootRange = Math.min(getRenderRange(), 480);
  world.preloadTrackTiles?.(null, { range: bootRange, detail: QUALITY[settings.q].detail });
  let total = null;
  await new Promise((resolve) => {
    const tick = () => {
      const left = world.update(car.root.position.x, car.root.position.z, 40, bootRange, QUALITY[settings.q].detail);
      if (total === null) total = Math.max(1, left);
      $('lfill').style.width = (10 + 90 * (1 - left / total)).toFixed(0) + '%';
      if (left <= 0) resolve(); else requestAnimationFrame(tick);
    };
    tick();
  });
  showScreen('title');
  requestAnimationFrame(frame);
  window.__pp = { makeThumbs, get startLine() { return startLine; }, racingPhases, PHYS, ERAS, ensureCar, placeCarAt, get rl() { return { g: rlGeom, p: rlProfile }; }, dbg, pool, skipLights() { if (lights) lights.t = lights.out; }, get carY() { return carY; }, simulate, get lap() { return lap; }, get veh() { return veh; }, get world() { return world; }, get car() { return car; }, ghostSys, autoDrive, autoRec, toggleAutoDrive, toggleRecordAutoPath, rtx, keys, startRace, sel, settings, camera, renderer, scene, showScreen, switchWorld, get screen() { return screen; } };
})();
