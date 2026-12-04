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
    name: 'Caves & Deep Dark', track: 'Jeddah-shaped', circuit: 'Jeddah', country: 'sa', seed: 211, icon: 'sculk', style: 'deepdark', cave: true, night: true,
    turns: 27, badge: 'DEEP DARK · LUSH CAVES', accent: '#22e5f5', thumbIdx: -1,
    sunElev: 56, sunAz: 165, sunColor: 0xd8f4ff, sun: 2.95,
    zenith: 0x040c16, horizon: 0x0f2a38, fogDensity: 0.00098, fogColor: 0x0a1e2c, clouds: 0, exposure: 1.48,
    hemi: [0x6ad6ee, 0x786238, 2.18],
    base: 64, water: 56, lava: 48, grass: 'sculk', width: 20,
    path: ['deepslate_bricks', 'deepslate', 'basalt_top', 'stone_brick'],
    offGrip: 0.68, offDrag: 0.42, particle: [0.12, 0.92, 0.98],
  },
  coast: {
    name: 'Shore', track: 'Monaco-shaped', circuit: 'Monaco', country: 'mc', seed: 89, icon: 'stone', style: 'shore',
    turns: 19, badge: 'COASTAL · SEA CAVE', accent: '#38bdf8', thumbIdx: 0,
    sunElev: 34, sunAz: 205, sunColor: 0xfff0d4, sun: 4.75,
    zenith: 0x155ee0, horizon: 0xcceaff, fogDensity: 0.00056, fogColor: 0xc8e6fb, clouds: 0.22, exposure: 1.05,
    hemi: [0xb0dcff, 0xae9e84, 1.06],
    base: 62, water: 60, grass: 'grass', width: 13,
    path: ['stone', 'gravel', 'stone', 'cobble'],
    offGrip: 0.7, offDrag: 0.3, particle: [0.78, 0.86, 0.90],
    // sea and bay (game coordinates), a sea stack plateau, and the sea cave (metres along the lap)
    sea: [[600, -900], [2200, -900], [2200, 2300], [-700, 2300], [-700, 1000], [440, 1000], [480, 680], [310, 565], [-115, 515], [-242, 468], [-242, 60], [295, 42], [442, -215], [515, -620]],
    rock: [-450, 690, 420, 960],
    tunnel: [740, 1090],
  },
  plains: {
    name: 'Plains', track: 'Silverstone-shaped', circuit: 'Silverstone', country: 'gb', seed: 97, icon: 'grass_side',
    turns: 18, badge: 'WILDFLOWER PLAINS', accent: '#84cc16', thumbIdx: 2,
    sunElev: 31, sunAz: 152, sunColor: 0xfff0cc, sun: 4.70,
    zenith: 0x1d68dc, horizon: 0xd8ecfc, fogDensity: 0.00056, fogColor: 0xd4eafc, clouds: 0.62, exposure: 1.07,
    hemi: [0xb4dcff, 0x82a240, 1.12],
    base: 64, water: 60, grass: 'grass',
    path: ['stone', 'stone', 'cobble', 'stone_block', 'stone', 'gravel'],
    offGrip: 0.6, offDrag: 0.55, particle: [0.76, 0.84, 0.44],
  },
  monza: {
    name: 'Forest', track: 'Monza-shaped', circuit: 'Monza', country: 'it', seed: 113, icon: 'darkoak_leaves_o', style: 'darkforest',
    turns: 11, badge: 'DARK OAK · GIANT MUSHROOMS', accent: '#4ade80', thumbIdx: 8,
    sunElev: 32, sunAz: 142, sunColor: 0xffe8c2, sun: 4.65,
    zenith: 0x2674de, horizon: 0xd8e8fa, fogDensity: 0.00084, fogColor: 0xc2d8d4, clouds: 0.46, exposure: 1.14,
    hemi: [0xb4d8f8, 0x5c8634, 1.12],
    base: 64, water: 60, grass: 'grass',
    path: ['stone', 'stone', 'cobble', 'gravel', 'stone'],
    offGrip: 0.6, offDrag: 0.55, particle: [0.46, 0.58, 0.24],
  },
  spa: {
    name: 'Taiga', track: 'Spa-shaped', circuit: 'Spa', country: 'be', seed: 37, style: 'taiga', icon: 'grass',
    turns: 19, badge: 'TAIGA PINES · REDWOOD VALLEY', accent: '#34d399', thumbIdx: 6,
    sunElev: 21, sunAz: 228, sunColor: 0xffd292, sun: 4.85,
    zenith: 0x1c56b8, horizon: 0xcce0f6, fogDensity: 0.00094, fogColor: 0xbcd4ec, clouds: 0.42, exposure: 1.06,
    hemi: [0xa0ccf8, 0x6c7c40, 1.08],
    base: 74, water: 62, grass: 'grass',
    path: ['gravel', 'gravel', 'cobble', 'stone', 'gravel', 'gravel'],
    offGrip: 0.62, offDrag: 0.5, particle: [0.56, 0.48, 0.30],
  },
  suzuka: {
    name: 'Cherry', track: 'Suzuka-shaped', circuit: 'Suzuka', country: 'jp', seed: 131, icon: 'cherry_leaves_o', style: 'cherry', bridge: true,
    turns: 18, badge: 'FIGURE-8 · CHERRY GROVE', accent: '#f472b6', thumbIdx: 4,
    sunElev: 13.5, sunAz: 118, sunColor: 0xffd0a8, sun: 4.85,
    zenith: 0x8668c8, horizon: 0xffc6aa, fogDensity: 0.00070, fogColor: 0xf8c2be, clouds: 0.24, exposure: 1.07,
    hemi: [0xf4c2e6, 0x8ea04c, 1.14],
    base: 66, water: 61, grass: 'grass',
    path: ['stone', 'stone', 'cobble', 'stone_block', 'gravel'],
    offGrip: 0.6, offDrag: 0.55, particle: [0.98, 0.68, 0.82],
  },
  mexico: {
    name: 'Peaks', track: 'Mexico City-shaped', circuit: 'Mexico City', country: 'mx', seed: 149, icon: 'snow', style: 'peaks',
    turns: 17, badge: 'GLACIAL ALPINE PEAKS', accent: '#e2e8f0', thumbIdx: 11,
    sunElev: 36, sunAz: 168, sunColor: 0xfff5e8, sun: 4.95,
    zenith: 0x1c56b8, horizon: 0xc8daf6, fogDensity: 0.00054, fogColor: 0xb6ccf0, clouds: 0.36, exposure: 1.02,
    hemi: [0xb4d4fc, 0x7e949c, 1.10],
    base: 120, water: 115, grass: 'grass',
    path: ['stone', 'gravel', 'stone', 'cobble', 'stone_block'],
    offGrip: 0.62, offDrag: 0.5, particle: [0.88, 0.92, 0.98],
  },
  miami: {
    name: 'Ocean', track: 'Miami-shaped', circuit: 'Miami', country: 'us', seed: 167, icon: 'coral_blue', style: 'ocean',
    turns: 19, badge: 'CORAL REEF · KELP · THERMAL VENTS', accent: '#06b6d4', thumbIdx: 9,
    sunElev: 66, sunAz: 152, sunColor: 0xe6fcff, sun: 3.65,
    zenith: 0x0c88e0, horizon: 0x26c4f4, fogDensity: 0.00175, fogColor: 0x18a6e8, clouds: 0, exposure: 1.12,
    hemi: [0xa6f6ff, 0x4ca4be, 1.98],
    base: 40, water: 72, grass: 'sand', underwater: true,
    path: ['sandstone_block', 'sand', 'prismarine_bricks', 'stone_brick', 'gravel'],
    offGrip: 0.55, offDrag: 0.7, particle: [0.54, 0.94, 0.98],
  },
  badlands: {
    name: 'Badlands', track: 'Austin-shaped', circuit: 'Austin', country: 'us', seed: 181, icon: 'tc_orange', style: 'badlands',
    turns: 20, badge: 'TERRACOTTA MESA CANYON', accent: '#f97316', thumbIdx: 1,
    sunElev: 26, sunAz: 218, sunColor: 0xffd69e, sun: 5.05,
    zenith: 0x2270d6, horizon: 0xb8d8f8, fogDensity: 0.00052, fogColor: 0xb8d0ec, clouds: 0.34, exposure: 1.03,
    hemi: [0xaed2fc, 0xc87444, 1.04],
    base: 64, water: 55, grass: 'red_sand',
    path: ['desert_stone', 'red_sand', 'desert_stone', 'tc_lgray'],
    offGrip: 0.55, offDrag: 0.9, particle: [0.88, 0.50, 0.26],
  },
  vegas: {
    name: 'Nether', track: 'Las Vegas-shaped', circuit: 'Las Vegas', country: 'us', seed: 53, icon: 'netherrack', style: 'nether',
    turns: 17, badge: 'CRIMSON · WARPED · LAVA SEAS · BASALT', accent: '#ff5522', thumbIdx: 5,
    sunElev: 56, sunAz: 35, sunColor: 0xff8c42, sun: 3.25, night: true,
    zenith: 0x1a0204, horizon: 0x8c180a, fogDensity: 0.00126, fogColor: 0x580c08, clouds: 0, exposure: 1.44,
    hemi: [0xff9a64, 0xb03812, 1.92],
    base: 66, water: -999, lava: 56, grass: 'netherrack',
    path: ['blackstone', 'nether_brick', 'basalt_top', 'nether_brick', 'obsidian'],
    offGrip: 0.66, offDrag: 0.5, particle: [0.96, 0.42, 0.14],
  },
  desert: {
    name: 'Desert', track: 'Lusail-shaped', circuit: 'Lusail', country: 'qa', seed: 11, icon: 'desert_sand',
    turns: 16, badge: 'SANDSTONE ARCHES · OASIS DUNES', accent: '#fbbf24', thumbIdx: 7,
    sunElev: 38, sunAz: 148, sunColor: 0xfff0d4, sun: 5.00,
    zenith: 0x4a8be0, horizon: 0xc2daf6, fogDensity: 0.00044, fogColor: 0xc6dcf4, clouds: 0.08, exposure: 1.03,
    hemi: [0xbad8fc, 0xd4ba8a, 1.04],
    base: 64, water: 59, grass: 'desert_sand',
    path: ['desert_sandstone_block', 'sandstone_block', 'desert_sandstone_block', 'sandstone'],
    offGrip: 0.55, offDrag: 0.9, particle: [0.92, 0.78, 0.48],
  },
  jungle: {
    name: 'Jungle', track: 'Interlagos-shaped', circuit: 'Interlagos', country: 'br', seed: 23, icon: 'jungleleaves',
    turns: 15, badge: 'RAINFOREST · KARST FALLS', accent: '#22c55e', thumbIdx: 10,
    sunElev: 27, sunAz: 108, sunColor: 0xffe0a8, sun: 4.35,
    zenith: 0x2676d6, horizon: 0xc8e8cc, fogDensity: 0.00096, fogColor: 0xb4dac0, clouds: 0.48, exposure: 1.18,
    hemi: [0xaedcf4, 0x5c8c38, 1.26],
    base: 66, water: 60, grass: 'litter',
    path: ['cobble', 'mossycobble', 'cobble', 'gravel'],
    offGrip: 0.6, offDrag: 0.55, particle: [0.48, 0.72, 0.30],
  },
  forest: {
    name: 'Meadow', track: 'Red Bull Ring-shaped', circuit: 'Red Bull Ring', country: 'at', seed: 37, icon: 'grass', style: 'meadow',
    turns: 10, badge: 'REDWOODS · ALPINE MEADOW', accent: '#a3e635', thumbIdx: 12,
    sunElev: 25, sunAz: 224, sunColor: 0xffdda4, sun: 4.85,
    zenith: 0x206ee0, horizon: 0xd0eaff, fogDensity: 0.00058, fogColor: 0xc8e4fa, clouds: 0.30, exposure: 1.06,
    hemi: [0xb0d8ff, 0x769a3c, 1.09],
    base: 74, water: 64, grass: 'grass',
    path: ['gravel', 'stone', 'cobble', 'stone', 'gravel'],
    offGrip: 0.62, offDrag: 0.5, particle: [0.66, 0.80, 0.36],
  },
  arctic: {
    name: 'Tundra', track: 'Montreal-shaped', circuit: 'Montreal', country: 'ca', seed: 71, icon: 'snow',
    turns: 14, badge: 'ICE SPIKES · GLACIER', accent: '#7dd3fc', thumbIdx: 3,
    sunElev: 13, sunAz: 248, sunColor: 0xffd2b8, sun: 4.25,
    zenith: 0x050e28, horizon: 0x6c6e9e, fogDensity: 0.00072, fogColor: 0x90a8ce, clouds: 0.16, exposure: 1.05,
    hemi: [0xa8d0fc, 0xe0eeff, 1.18],
    base: 66, water: 63, ice: true, grass: 'snow',
    path: ['stone_block', 'gravel', 'stone', 'stone_block', 'cobble'],
    offGrip: 0.45, offDrag: 0.6, particle: [0.90, 0.96, 1.0],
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
