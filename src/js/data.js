// Static game data: eras, teams (colour-only liveries), car configs, biomes.

// ---- Livery language (evaluated per pixel in normalised car space) ----
//   nz = z / (wheelbase/2)  : +1 front axle, -1 rear axle, nose tip ~ +1.6, rear wing ~ -1.3
//   ny = y / carHeight      : 0 ground, 1 top of airbox
//   ax = |x| / halfWidth    : 0 centreline, 1 outer tyre edge
// A layer paints colour `c` (fading to `c2` toward the rear across its z-range) where:
//   mode 'all'   -> everywhere inside z/x range
//   mode 'above' -> ny > curve(nz)        mode 'below' -> ny < curve(nz)
//   mode 'band'  -> |ny - curve(nz)| < w
//   curve(nz) = y[0] + y[1]*nz + y[2]*nz^2 + y[3]*sin(y[4]*nz + y[5])
// `s` adds a thin pinstripe of colour s.c and width s.w along the layer's boundary.
const L = (o) => ({ mode: 'all', y: [0, 0, 0, 0, 0, 0], w: 0.05, z: [-9, 9], x: [-1, 9], ...o });

// Each team uses its own real car model, exactly as supplied (livery included).
// base/accent are only used for the garage swatches and the HUD.
export const ERAS = {
  '2026': {
    label: '2026', sub: 'Active aero · 50/50 hybrid', engine: '1.6L V6 turbo hybrid',
    teams: [
      { name: 'Bull', short: 'BUL', num: 3, model: 'bull26', base: '#1e2a5e', accent: '#e0242c' },
      { name: 'Laren', short: 'LAR', num: 1, model: 'laren26', base: '#ff8000', accent: '#1c1d21' },
      { name: 'Martin', short: 'MAR', num: 14, model: 'martin26', base: '#00594f', accent: '#cedc00' },
      { name: 'Aud', short: 'AUD', num: 27, model: 'aud26', base: '#b9bcbf', accent: '#d5001c' },
      { name: 'Caddy', short: 'CAD', num: 11, model: 'caddy26', base: '#151515', accent: '#f2f2f2' },
    ],
  },
  '2010': {
    label: '2010', sub: '2.4L V8 · no refuelling', engine: '2.4L V8, 18,000 rpm',
    teams: [
      { name: 'Rrari', short: 'RRA', num: 8, model: 'rrari10', base: '#c4000c', accent: '#f2f2f2' },
      { name: 'Merc', short: 'MER', num: 3, model: 'merc10', base: '#c3c7cb', accent: '#00a19c' },
      { name: 'Will', short: 'WIL', num: 9, model: 'will10', base: '#f2f2f2', accent: '#16206b' },
      { name: 'Saub', short: 'SAU', num: 22, model: 'saub10', base: '#f2f2f2', accent: '#2b2b2b' },
      { name: 'Lot', short: 'LOT', num: 18, model: 'lot10', base: '#0b5c2f', accent: '#f2c400' },
    ],
  },
  '2006': {
    label: '2006', sub: '2.4L V8 · grooved tyres', engine: '2.4L V8, 19,000 rpm',
    teams: [
      { name: 'Nault', short: 'NAU', num: 1, model: 'nault06', base: '#1f8fd6', accent: '#ffd400' },
      { name: 'Rrari', short: 'RRA', num: 5, model: 'rrari06', base: '#c4000c', accent: '#f2f2f2' },
      { name: 'Hond', short: 'HON', num: 12, model: 'hond06', base: '#f2f2f2', accent: '#d0102a' },
    ],
  },
};
export const ERA_ORDER = ['2026', '2010', '2006'];

// Vehicle physics per era. Units SI.
export const PHYS = {
  '2026': {
    mass: 800, cgH: 0.28, frontW: 0.45, izz: 1150,
    powerICE: 400e3, powerERS: 350e3, ersFadeFrom: 290 / 3.6, ersFadeTo: 345 / 3.6,
    rpmIdle: 4200, rpmMax: 12000, rpmLimit: 12400, rpmLaunch: 8500, cyl: 6,
    gearsKmh: [98, 132, 166, 200, 236, 272, 310, 352], shiftTime: 0.035,
    claZ: 4.3, cdaZ: 1.26, claX: 2.7, cdaX: 0.82, aeroFront: 0.4,
    mu: 1.95, brakeTq: 9000, brakeFront: 0.56, engBrake: 0.14,
    turboLag: 0.06, mode: 'active', steerLock: 0.36, lineGrip: 0.78,
  },
  '2010': {
    mass: 620, cgH: 0.28, frontW: 0.46, izz: 1050,
    powerICE: 560e3, powerERS: 0, ersFadeFrom: 999, ersFadeTo: 1000,
    rpmIdle: 5000, rpmMax: 18000, rpmLimit: 18300, rpmLaunch: 11500, cyl: 8,
    gearsKmh: [118, 157, 194, 229, 261, 291, 321], shiftTime: 0.03,
    claZ: 4.1, cdaZ: 1.22, claX: 4.1, cdaX: 1.22, aeroFront: 0.41,
    mu: 1.95, brakeTq: 9000, brakeFront: 0.57, engBrake: 0.14,
    turboLag: 0.02, mode: 'none', steerLock: 0.36, lineGrip: 0.78,
  },
  '2006': {
    mass: 605, cgH: 0.29, frontW: 0.46, izz: 1020,
    powerICE: 565e3, powerERS: 0, ersFadeFrom: 999, ersFadeTo: 1000,
    rpmIdle: 5000, rpmMax: 19000, rpmLimit: 19300, rpmLaunch: 12000, cyl: 8,
    gearsKmh: [116, 155, 191, 226, 258, 288, 318], shiftTime: 0.035,
    claZ: 3.8, cdaZ: 1.2, claX: 3.8, cdaX: 1.2, aeroFront: 0.41,
    mu: 1.8, brakeTq: 8800, brakeFront: 0.58, engBrake: 0.14,
    turboLag: 0.02, mode: 'none', steerLock: 0.37, lineGrip: 0.75,
  },
};

// Look & world parameters per biome.
// thumbIdx maps each biome to its original 0..12 slot in thumbs.png (-1 for jeddah).
export const BIOMES = {
  jeddah: {
    name: 'Caves & Deep Dark', track: 'Jeddah-shaped', circuit: 'Jeddah', seed: 211, icon: 'sculk', style: 'deepdark', cave: true, night: true,
    turns: 27, badge: 'DRIPSTONE · DEEP DARK · LUSH · GEODE', accent: '#22e5f5', thumbIdx: -1,
    sunElev: 56, sunAz: 165, sunColor: 0xd8f0f4, sun: 2.75,
    zenith: 0x06101b, horizon: 0x102a38, fogDensity: 0.00108, fogColor: 0x0d212c, clouds: 0, exposure: 1.40,
    hemi: [0x70bcd0, 0x524438, 1.95],
    base: 64, water: 56, lava: 48, grass: 'sculk', width: 20,
    path: ['deepslate_bricks', 'deepslate', 'basalt_top', 'stone_brick'],
    offGrip: 0.68, offDrag: 0.42, particle: [0.08, 0.86, 0.94],
  },
  coast: {
    name: 'Shore', track: 'Monaco-shaped', circuit: 'Monaco', seed: 89, icon: 'stone', style: 'shore',
    turns: 19, badge: 'COASTAL · SEA CAVE', accent: '#38bdf8', thumbIdx: 0,
    sunElev: 36, sunAz: 200, sunColor: 0xfff2dc, sun: 4.5,
    zenith: 0x246ad6, horizon: 0xd0e4f6, fogDensity: 0.00062, clouds: 0.25, exposure: 1.02,
    hemi: [0xb4d6fa, 0x989284, 0.96],
    base: 62, water: 60, grass: 'grass', width: 13,
    path: ['stone', 'gravel', 'stone', 'cobble'],
    offGrip: 0.7, offDrag: 0.3, particle: [0.6, 0.6, 0.62],
    // sea and bay (game coordinates), a sea stack plateau, and the sea cave (metres along the lap)
    sea: [[600, -900], [2200, -900], [2200, 2300], [-700, 2300], [-700, 1000], [440, 1000], [480, 680], [310, 565], [-115, 515], [-242, 468], [-242, 60], [295, 42], [442, -215], [515, -620]],
    rock: [-450, 690, 420, 960],
    tunnel: [740, 1090],
  },
  plains: {
    name: 'Plains', track: 'Silverstone-shaped', circuit: 'Silverstone', seed: 97, icon: 'grass_side',
    turns: 18, badge: 'WILDFLOWER PLAINS', accent: '#84cc16', thumbIdx: 2,
    sunElev: 32, sunAz: 160, sunColor: 0xfff2e0, sun: 3.6,
    zenith: 0x4f7eb4, horizon: 0xd4dfe8, fogDensity: 0.00078, clouds: 0.72, exposure: 1.08,
    hemi: [0xc2d4ea, 0x6e8048, 1.12],
    base: 64, water: 60, grass: 'grass',
    path: ['stone', 'stone', 'cobble', 'stone_block', 'stone', 'gravel'],
    offGrip: 0.6, offDrag: 0.55, particle: [0.42, 0.36, 0.26],
  },
  monza: {
    name: 'Forest', track: 'Monza-shaped', circuit: 'Monza', seed: 113, icon: 'darkoak_leaves_o', style: 'darkforest',
    turns: 11, badge: 'DARK OAK CANOPY', accent: '#4ade80', thumbIdx: 8,
    sunElev: 40, sunAz: 140, sunColor: 0xffe8c6, sun: 3.8,
    zenith: 0x396cb2, horizon: 0xc6d8c4, fogDensity: 0.0011, fogColor: 0x9bb498, clouds: 0.4, exposure: 1.15,
    hemi: [0xaecab4, 0x526836, 1.04],
    base: 64, water: 60, grass: 'grass',
    path: ['stone', 'stone', 'cobble', 'gravel', 'stone'],
    offGrip: 0.6, offDrag: 0.55, particle: [0.32, 0.26, 0.18],
  },
  spa: {
    name: 'Taiga', track: 'Spa-shaped', circuit: 'Spa', seed: 37, style: 'taiga', icon: 'grass',
    turns: 19, badge: 'GIANT SPRUCE TAIGA', accent: '#34d399', thumbIdx: 6,
    sunElev: 25, sunAz: 230, sunColor: 0xffd8a4, sun: 4.3,
    zenith: 0x326cc4, horizon: 0xc2daf2, fogDensity: 0.00105, clouds: 0.58, exposure: 1.02,
    hemi: [0xaccbf2, 0x5f7444, 0.98],
    base: 74, water: 62, grass: 'grass',
    path: ['gravel', 'gravel', 'cobble', 'stone', 'gravel', 'gravel'],
    offGrip: 0.62, offDrag: 0.5, particle: [0.45, 0.36, 0.25],
  },
  suzuka: {
    name: 'Cherry', track: 'Suzuka-shaped', circuit: 'Suzuka', seed: 131, icon: 'cherry_leaves_o', style: 'cherry', bridge: true,
    turns: 18, badge: 'FIGURE-8 · CHERRY GROVE', accent: '#f472b6', thumbIdx: 4,
    sunElev: 32, sunAz: 120, sunColor: 0xfff0e8, sun: 4.2,
    zenith: 0x4584d8, horizon: 0xf4dfea, fogDensity: 0.00078, clouds: 0.35, exposure: 1.05,
    hemi: [0xc8d8f6, 0x7e8e52, 1.02],
    base: 66, water: 61, grass: 'grass',
    path: ['stone', 'stone', 'cobble', 'stone_block', 'gravel'],
    offGrip: 0.6, offDrag: 0.55, particle: [0.42, 0.34, 0.26],
  },
  mexico: {
    name: 'Peaks', track: 'Mexico City-shaped', circuit: 'Mexico City', seed: 149, icon: 'snow', style: 'peaks',
    turns: 17, badge: 'GLACIAL ALPINE PEAKS', accent: '#e2e8f0', thumbIdx: 11,
    sunElev: 46, sunAz: 170, sunColor: 0xfff5ec, sun: 4.6,
    zenith: 0x1d5ac4, horizon: 0xccdef6, fogDensity: 0.00052, clouds: 0.3, exposure: 0.98,
    hemi: [0xbcd4f6, 0x828680, 1.04],
    base: 120, water: 115, grass: 'grass',
    path: ['stone', 'gravel', 'stone', 'cobble', 'stone_block'],
    offGrip: 0.62, offDrag: 0.5, particle: [0.5, 0.48, 0.45],
  },
  miami: {
    name: 'Ocean', track: 'Miami-shaped', circuit: 'Miami', seed: 167, icon: 'coral_blue', style: 'ocean',
    turns: 19, badge: 'CORAL REEF · RUINS · KELP · MONUMENT', accent: '#06b6d4', thumbIdx: 9,
    sunElev: 64, sunAz: 150, sunColor: 0xdaf8ff, sun: 3.1,
    zenith: 0x0e6a9c, horizon: 0x269ed0, fogDensity: 0.0022, fogColor: 0x1a84b6, clouds: 0, exposure: 1.08,
    hemi: [0x98ecff, 0x3c8498, 1.85],
    base: 40, water: 72, grass: 'sand', underwater: true,
    path: ['sandstone_block', 'sand', 'prismarine_bricks', 'stone_brick', 'gravel'],
    offGrip: 0.55, offDrag: 0.7, particle: [0.8, 0.78, 0.62],
  },
  badlands: {
    name: 'Badlands', track: 'Austin-shaped', circuit: 'Austin', seed: 181, icon: 'tc_orange', style: 'badlands',
    turns: 20, badge: 'TERRACOTTA MESA CANYON', accent: '#f97316', thumbIdx: 1,
    sunElev: 42, sunAz: 210, sunColor: 0xffe4bc, sun: 4.7,
    zenith: 0x2b68d2, horizon: 0xf0d6b8, fogDensity: 0.00062, clouds: 0.15, exposure: 0.98,
    hemi: [0xbad2f6, 0xb4724a, 0.96],
    base: 64, water: 55, grass: 'red_sand',
    path: ['desert_stone', 'red_sand', 'desert_stone', 'tc_lgray'],
    offGrip: 0.55, offDrag: 0.9, particle: [0.78, 0.45, 0.26],
  },
  vegas: {
    name: 'Nether', track: 'Las Vegas-shaped', circuit: 'Las Vegas', seed: 53, icon: 'netherrack', style: 'nether',
    turns: 17, badge: 'CRIMSON · WARPED · FORTRESS · BASALT', accent: '#ff5522', thumbIdx: 5,
    sunElev: 65, sunAz: 30, sunColor: 0xff844a, sun: 2.9, night: true,
    zenith: 0x260506, horizon: 0x8f2412, fogDensity: 0.00145, fogColor: 0x62150c, clouds: 0, exposure: 1.40,
    hemi: [0xffa676, 0x8e3418, 1.88],
    base: 66, water: -999, lava: 56, grass: 'netherrack',
    path: ['blackstone', 'nether_brick', 'basalt_top', 'nether_brick', 'obsidian'],
    offGrip: 0.66, offDrag: 0.5, particle: [0.45, 0.12, 0.1],
  },
  desert: {
    name: 'Desert', track: 'Lusail-shaped', circuit: 'Lusail', seed: 11, icon: 'desert_sand',
    turns: 16, badge: 'PYRAMIDS · OASIS DUNES', accent: '#fbbf24', thumbIdx: 7,
    sunElev: 38, sunAz: 150, sunColor: 0xffe9c8, sun: 4.5,
    zenith: 0x2c6dc6, horizon: 0xe8d8bc, fogDensity: 0.00058, clouds: 0.22, exposure: 0.98,
    hemi: [0xb4d2f6, 0xae8e5c, 0.95],
    base: 64, water: 59, grass: 'desert_sand',
    path: ['desert_sandstone_block', 'sandstone_block', 'desert_sandstone_block', 'sandstone'],
    offGrip: 0.55, offDrag: 0.9, particle: [0.86, 0.72, 0.48],
  },
  jungle: {
    name: 'Jungle', track: 'Interlagos-shaped', circuit: 'Interlagos', seed: 23, icon: 'jungleleaves',
    turns: 15, badge: 'RAINFOREST · TEMPLES', accent: '#22c55e', thumbIdx: 10,
    sunElev: 30, sunAz: 105, sunColor: 0xffe5bc, sun: 4.0,
    zenith: 0x387dce, horizon: 0xcfe4d2, fogDensity: 0.00098, clouds: 0.52, exposure: 1.18,
    hemi: [0xb2d8f6, 0x5c8038, 1.25],
    base: 66, water: 60, grass: 'litter',
    path: ['cobble', 'mossycobble', 'cobble', 'gravel'],
    offGrip: 0.6, offDrag: 0.55, particle: [0.38, 0.28, 0.18],
  },
  forest: {
    name: 'Meadow', track: 'Red Bull Ring-shaped', circuit: 'Red Bull Ring', seed: 37, icon: 'grass', style: 'meadow',
    turns: 10, badge: 'ALPINE MEADOW', accent: '#a3e635', thumbIdx: 12,
    sunElev: 34, sunAz: 230, sunColor: 0xfff2da, sun: 4.5,
    zenith: 0x2c6ad2, horizon: 0xcadff5, fogDensity: 0.00072, clouds: 0.35, exposure: 1.02,
    hemi: [0xb4d2f6, 0x6e9040, 1.0],
    base: 74, water: 64, grass: 'grass',
    path: ['gravel', 'stone', 'cobble', 'stone', 'gravel'],
    offGrip: 0.62, offDrag: 0.5, particle: [0.45, 0.36, 0.25],
  },
  arctic: {
    name: 'Tundra', track: 'Montreal-shaped', circuit: 'Montreal', seed: 71, icon: 'snow',
    turns: 14, badge: 'ICE SPIKES · GLACIER', accent: '#bae6fd', thumbIdx: 3,
    sunElev: 16, sunAz: 245, sunColor: 0xffd2b4, sun: 3.7,
    zenith: 0x4275c2, horizon: 0xeadfe8, fogDensity: 0.00088, clouds: 0.35, exposure: 0.98,
    hemi: [0xc0d6f6, 0xe4ecf6, 1.02],
    base: 66, water: 63, ice: true, grass: 'snow',
    path: ['stone_block', 'gravel', 'stone', 'stone_block', 'cobble'],
    offGrip: 0.45, offDrag: 0.6, particle: [0.92, 0.95, 1.0],
  },
};

// jeddah is featured first (index 0); each biome's thumbIdx preserves original 0..12 thumbs.png mapping
export const BIOME_ORDER = ['jeddah', 'coast', 'badlands', 'plains', 'arctic', 'suzuka', 'vegas', 'spa', 'desert', 'monza', 'miami', 'jungle', 'mexico', 'forest'];
export const TRACK_WIDTH = 22;

export const SPLASHES = [
  'Now with downforce!', 'Box, box!', 'Lights out!', 'Also try kerbs!', 'Creeper-free paddock!', 'F1 but it\'s Minecraft!',
  'Mind the gravel!', 'Undercut the Ender Dragon!', 'Push now!', 'Full send!', 'Blocks per hour!',
  'DRS enabled!', 'Purple sector!', 'Tyres are gone!', 'Hammer time!', '100% voxel!',
];
