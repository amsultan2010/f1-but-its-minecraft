// Pure untouched monumental natural biome wonders & far-LOD proxies across all 14 biomes.
// Zero human-made buildings, crafted blocks, lanterns, chains, bricks, planks, wool, or glass.
import { hash2 } from './noise.js';

export const vkey = (dx, dy, dz) => ((dy + 64) << 16) | ((dz + 128) << 8) | (dx + 128);
export const vdec = (k) => [(k & 255) - 128, (k >> 16) - 64, ((k >> 8) & 255) - 128];

// Hand-curated per-circuit hero setpieces: [u (0..1 lap pos), side (-1/+1), dist (m), type, scale, dir (0/1), rSeed]
// Zero random grid roulette — every landmark is intentionally composed for its circuit's corners, straights & vistas.
const CURATED_SETPIECES = {
  // Monaco: wide-open turquoise harbor bay (ZERO trees-on-rocks, ZERO rock stacks in bay!)
  // 5 bare inland cliffside waterfalls + 3 strictly-submerged outer-bay reefs well below waterline
  coast: [
    [0.08, -1, 56, 'waterfall_cliff', 1.05, 0, 0.32],
    [0.24, -1, 52, 'waterfall_cliff', 0.96, 1, 0.58],
    [0.42, -1, 60, 'waterfall_cliff', 1.10, 0, 0.74],
    [0.64, -1, 54, 'waterfall_cliff', 0.92, 1, 0.41],
    [0.84, -1, 58, 'waterfall_cliff', 1.04, 0, 0.65],
    [0.20, -1, 118, 'reef',           0.95, 0, 0.25],
    [0.35, -1, 148, 'reef',           1.02, 1, 0.61],
    [0.50, -1, 152, 'reef',           0.90, 0, 0.83],
  ],
  // Jeddah: Deep Dark + Lush Caves mega-cavern landmarks (auto-matched to actual Deep Dark vs Lush chambers!)
  jeddah: [
    [0.03,  1, 44, 'sculk_abyss_pillar', 1.08, 0, 0.72],
    [0.09, -1, 38, 'sculk_outcrop',      1.04, 1, 0.35],
    [0.15,  1, 46, 'sculk_abyss_pillar', 1.12, 1, 0.84],
    [0.21, -1, 42, 'sculk_outcrop',      0.96, 0, 0.48],
    [0.28,  1, 46, 'lush_waterfall',     1.10, 0, 0.66],
    [0.34, -1, 36, 'lush_grotto',        1.05, 1, 0.42],
    [0.40,  1, 48, 'lush_waterfall',     1.02, 1, 0.78],
    [0.46, -1, 38, 'lush_grotto',        0.95, 0, 0.29],
    [0.53,  1, 46, 'sculk_abyss_pillar', 1.14, 0, 0.91],
    [0.60, -1, 38, 'sculk_outcrop',      1.06, 1, 0.54],
    [0.67,  1, 48, 'sculk_abyss_pillar', 1.02, 1, 0.63],
    [0.73, -1, 44, 'lush_waterfall',     1.12, 0, 0.81],
    [0.79,  1, 36, 'lush_grotto',        1.04, 1, 0.37],
    [0.85, -1, 46, 'lush_waterfall',     0.98, 1, 0.59],
    [0.91,  1, 44, 'sculk_abyss_pillar', 1.10, 0, 0.77],
    [0.96, -1, 36, 'sculk_outcrop',      1.00, 1, 0.24],
  ],
  // Austin: sweeping horizontally-banded red-rock terracotta canyons, Utah arches & grounded fossils
  badlands: [
    [0.05,  1, 58, 'mesa_butte', 1.12, 0, 0.68],
    [0.12, -1, 54, 'hoodoo',     1.02, 1, 0.44],
    [0.19,  1, 56, 'mesa_arch',  1.06, 0, 0.71],
    [0.26, -1, 64, 'mesa_butte', 1.15, 1, 0.85],
    [0.33,  1, 48, 'fossil',     0.96, 0, 0.33],
    [0.41, -1, 56, 'hoodoo',     1.08, 0, 0.59],
    [0.48,  1, 62, 'mesa_butte', 1.04, 1, 0.42],
    [0.56, -1, 58, 'mesa_arch',  1.10, 1, 0.77],
    [0.63,  1, 54, 'hoodoo',     0.94, 0, 0.28],
    [0.70, -1, 66, 'mesa_butte', 1.14, 0, 0.89],
    [0.77,  1, 46, 'fossil',     1.02, 1, 0.52],
    [0.84, -1, 56, 'hoodoo',     1.05, 1, 0.64],
    [0.91,  1, 60, 'mesa_butte', 1.08, 0, 0.36],
    [0.97, -1, 52, 'hoodoo',     0.98, 0, 0.73],
  ],
  // Silverstone: expansive, open, sunlit wildflower meadows framed by grand oaks & gentle knolls
  plains: [
    [0.06,  1, 52, 'ancient_oak',     1.12, 0, 0.62],
    [0.15, -1, 48, 'boulder_cairn',   0.94, 1, 0.34],
    [0.24,  1, 60, 'ancient_oak',     1.04, 1, 0.79],
    [0.34, -1, 66, 'limestone_arch',  1.02, 0, 0.51],
    [0.44,  1, 54, 'ancient_oak',     1.10, 0, 0.45],
    [0.54, -1, 50, 'boulder_cairn',   0.90, 1, 0.67],
    [0.64,  1, 58, 'ancient_oak',     1.06, 1, 0.28],
    [0.73, -1, 64, 'waterfall_cliff', 1.00, 0, 0.73],
    [0.82,  1, 52, 'ancient_oak',     1.14, 0, 0.88],
    [0.90, -1, 48, 'boulder_cairn',   0.96, 0, 0.41],
    [0.96,  1, 56, 'ancient_oak',     0.98, 1, 0.55],
  ],
  // Montreal: snowy tundra river valley, ground-rooted spruce groves & broad snow massifs (ZERO ice spikes!)
  arctic: [
    [0.05,  1, 52, 'frozen_pine_outcrop', 1.05, 0, 0.42],
    [0.12, -1, 62, 'alpine_massif',       1.10, 1, 0.74],
    [0.19,  1, 58, 'glacial_ridge',       1.04, 0, 0.58],
    [0.26, -1, 48, 'boulder_cairn',       0.96, 1, 0.31],
    [0.34,  1, 54, 'frozen_pine_outcrop', 1.12, 1, 0.66],
    [0.42, -1, 64, 'alpine_massif',       1.06, 0, 0.83],
    [0.49,  1, 56, 'glacial_ridge',       0.98, 1, 0.47],
    [0.57, -1, 50, 'frozen_pine_outcrop', 1.02, 0, 0.71],
    [0.64,  1, 60, 'iceberg',             1.08, 0, 0.39],
    [0.72, -1, 64, 'alpine_massif',       1.12, 1, 0.62],
    [0.79,  1, 52, 'boulder_cairn',       0.94, 0, 0.53],
    [0.86, -1, 58, 'glacial_ridge',       1.06, 1, 0.88],
    [0.92,  1, 50, 'frozen_pine_outcrop', 1.08, 0, 0.25],
    [0.97, -1, 56, 'rock_spire',          1.00, 1, 0.69],
  ],
  // Suzuka: sculptural cherry blossom trees, tranquil blossom ponds & figure-8 valley waterfalls
  suzuka: [
    [0.05,  1, 50, 'ancient_cherry',  1.10, 0, 0.56],
    [0.12, -1, 46, 'cherry_pond',     1.02, 1, 0.38],
    [0.19,  1, 54, 'ancient_cherry',  1.04, 1, 0.72],
    [0.27, -1, 62, 'waterfall_cliff', 1.08, 0, 0.64],
    [0.34,  1, 50, 'ancient_cherry',  1.12, 0, 0.43],
    [0.42, -1, 48, 'cherry_pond',     0.98, 0, 0.81],
    [0.50,  1, 56, 'cherry_arch',     1.05, 1, 0.49],
    [0.58, -1, 52, 'ancient_cherry',  1.06, 1, 0.67],
    [0.66,  1, 62, 'waterfall_cliff', 1.10, 1, 0.75],
    [0.73, -1, 50, 'ancient_cherry',  0.96, 0, 0.31],
    [0.80,  1, 48, 'cherry_pond',     1.04, 1, 0.59],
    [0.87, -1, 54, 'ancient_cherry',  1.12, 0, 0.86],
    [0.93,  1, 50, 'ancient_cherry',  1.00, 1, 0.27],
    [0.98, -1, 52, 'ancient_cherry',  1.05, 0, 0.61],
  ],
  // Las Vegas: multi-level crimson/warped fungal cliffs, volcanic lavafalls, lava arches & soul fossils
  vegas: [
    [0.04,  1, 56, 'lava_arch',          1.08, 0, 0.65],
    [0.10, -1, 58, 'lavaspire',          1.12, 1, 0.78],
    [0.18,  1, 52, 'nether_fungi_grove', 1.10, 0, 0.42],
    [0.24, -1, 56, 'lavaspire',          1.04, 0, 0.59],
    [0.31,  1, 54, 'nether_fungi_grove', 1.14, 1, 0.73],
    [0.37, -1, 56, 'lava_arch',          1.05, 1, 0.47],
    [0.44,  1, 52, 'nether_fungi_grove', 1.08, 0, 0.82],
    [0.51, -1, 58, 'lavaspire',          1.06, 1, 0.35],
    [0.58,  1, 54, 'nether_fungi_grove', 1.12, 1, 0.61],
    [0.65, -1, 52, 'basalt_cluster',     1.06, 0, 0.49],
    [0.71,  1, 56, 'lavaspire',          1.10, 0, 0.86],
    [0.77, -1, 54, 'basalt_cluster',     1.02, 1, 0.33],
    [0.83,  1, 52, 'soul_fossil',        1.08, 0, 0.71],
    [0.88, -1, 54, 'obsidian_spire',     1.05, 1, 0.54],
    [0.93,  1, 58, 'lava_arch',          1.10, 0, 0.68],
    [0.98, -1, 54, 'nether_fungi_grove', 1.04, 1, 0.29],
  ],
  // Spa: sweeping taiga pine hillsides, colossal redwood valleys & alpine waterfalls
  spa: [
    [0.05,  1, 56, 'giant_sequoia',   1.12, 0, 0.74],
    [0.12, -1, 50, 'giant_spruce',    1.04, 1, 0.45],
    [0.19,  1, 60, 'waterfall_cliff', 1.08, 0, 0.62],
    [0.26, -1, 58, 'giant_sequoia',   1.06, 1, 0.81],
    [0.33,  1, 48, 'boulder_cairn',   0.96, 0, 0.36],
    [0.40, -1, 52, 'giant_spruce',    1.10, 0, 0.58],
    [0.47,  1, 60, 'giant_sequoia',   1.14, 1, 0.88],
    [0.54, -1, 58, 'waterfall_cliff', 1.02, 1, 0.49],
    [0.61,  1, 52, 'giant_spruce',    1.00, 0, 0.67],
    [0.68, -1, 60, 'giant_sequoia',   1.08, 0, 0.53],
    [0.75,  1, 56, 'rock_spire',      1.05, 1, 0.72],
    [0.82, -1, 50, 'boulder_cairn',   0.94, 1, 0.29],
    [0.88,  1, 58, 'giant_sequoia',   1.10, 0, 0.64],
    [0.94, -1, 52, 'giant_spruce',    1.06, 1, 0.41],
    [0.98,  1, 58, 'waterfall_cliff', 0.98, 0, 0.77],
  ],
  // Lusail: 100% pure golden Arabian/Saharan desert — golden sandstone escarpments, turquoise palm oases & fossils (ZERO red terracotta!)
  desert: [
    [0.05,  1, 62, 'desert_butte',   1.12, 0, 0.69],
    [0.12, -1, 52, 'desert_oasis',   1.04, 1, 0.41],
    [0.20,  1, 56, 'sandstone_arch', 1.06, 0, 0.73],
    [0.27, -1, 64, 'desert_butte',   1.08, 1, 0.55],
    [0.35,  1, 48, 'fossil',         0.98, 0, 0.34],
    [0.42, -1, 54, 'desert_oasis',   1.10, 0, 0.82],
    [0.50,  1, 66, 'desert_butte',   1.14, 1, 0.61],
    [0.58, -1, 56, 'sandstone_arch', 1.02, 1, 0.48],
    [0.65,  1, 52, 'desert_oasis',   1.06, 0, 0.76],
    [0.73, -1, 62, 'desert_butte',   1.04, 0, 0.39],
    [0.80,  1, 48, 'fossil',         1.00, 1, 0.63],
    [0.87, -1, 54, 'desert_oasis',   1.08, 1, 0.28],
    [0.93,  1, 64, 'desert_butte',   1.10, 0, 0.85],
    [0.98, -1, 58, 'desert_butte',   0.96, 1, 0.52],
  ],
  // Monza: fairytale giant white-spotted mushroom glades towering above dark-oak titans
  monza: [
    [0.05,  1, 52, 'shroom_grove',  1.12, 0, 0.71],
    [0.12, -1, 54, 'giant_darkoak', 1.08, 1, 0.46],
    [0.19,  1, 50, 'shroom_grove',  1.04, 1, 0.58],
    [0.26, -1, 56, 'mossy_arch',    1.02, 0, 0.64],
    [0.33,  1, 54, 'giant_darkoak', 1.10, 0, 0.79],
    [0.40, -1, 52, 'shroom_grove',  1.14, 1, 0.85],
    [0.47,  1, 46, 'fallen_giant',  1.00, 0, 0.33],
    [0.54, -1, 54, 'giant_darkoak', 1.06, 1, 0.52],
    [0.61,  1, 52, 'shroom_grove',  1.08, 0, 0.68],
    [0.68, -1, 56, 'mossy_arch',    1.04, 1, 0.41],
    [0.75,  1, 54, 'giant_darkoak', 1.12, 0, 0.74],
    [0.82, -1, 52, 'shroom_grove',  1.10, 1, 0.62],
    [0.88,  1, 46, 'fallen_giant',  0.96, 1, 0.27],
    [0.93, -1, 54, 'giant_darkoak', 1.05, 0, 0.83],
    [0.98,  1, 52, 'shroom_grove',  1.02, 0, 0.49],
  ],
  // Miami: underwater branching multi-color coral gardens, reef arches & hydrothermal chimneys
  miami: [
    [0.04,  1, 52, 'reef',       1.10, 0, 0.64],
    [0.10, -1, 54, 'coral_arch', 1.08, 1, 0.72],
    [0.17,  1, 50, 'reef',       1.04, 1, 0.38],
    [0.23, -1, 54, 'coral_arch', 1.12, 0, 0.81],
    [0.30,  1, 56, 'sea_arch',   1.06, 0, 0.49],
    [0.37, -1, 52, 'reef',       1.02, 1, 0.57],
    [0.44,  1, 54, 'coral_arch', 1.05, 1, 0.69],
    [0.50, -1, 56, 'kelp_spire', 1.08, 0, 0.43],
    [0.57,  1, 52, 'reef',       1.12, 0, 0.76],
    [0.63, -1, 56, 'kelp_spire', 1.04, 1, 0.61],
    [0.70,  1, 54, 'sea_arch',   1.02, 1, 0.35],
    [0.76, -1, 54, 'sea_stack',  1.06, 0, 0.84],
    [0.82,  1, 56, 'kelp_spire', 1.00, 0, 0.52],
    [0.88, -1, 52, 'reef',       1.08, 1, 0.67],
    [0.93,  1, 54, 'coral_arch', 1.10, 0, 0.44],
    [0.98, -1, 50, 'reef',       1.04, 1, 0.79],
  ],
  // Interlagos: emergent giant kapok titans, mossy karst peaks, waterfalls & bamboo springs
  jungle: [
    [0.05,  1, 54, 'giant_kapok',     1.10, 0, 0.66],
    [0.13, -1, 56, 'waterfall_cliff', 1.06, 1, 0.48],
    [0.20,  1, 54, 'karst_spire',     1.04, 0, 0.73],
    [0.28, -1, 52, 'bamboo_grove',    1.02, 1, 0.39],
    [0.35,  1, 56, 'giant_kapok',     1.12, 1, 0.82],
    [0.43, -1, 54, 'mossy_arch',      1.05, 0, 0.54],
    [0.50,  1, 58, 'waterfall_cliff', 1.08, 0, 0.69],
    [0.58, -1, 54, 'karst_spire',     1.06, 1, 0.42],
    [0.65,  1, 56, 'giant_kapok',     1.04, 0, 0.77],
    [0.72, -1, 52, 'bamboo_grove',    1.00, 0, 0.61],
    [0.80,  1, 54, 'mossy_arch',      1.08, 1, 0.35],
    [0.86, -1, 56, 'waterfall_cliff', 1.02, 1, 0.84],
    [0.92,  1, 54, 'karst_spire',     1.10, 0, 0.51],
    [0.98, -1, 56, 'giant_kapok',     1.06, 1, 0.28],
  ],
  // Mexico City: broad snow-blanketed pyramidal alpine massifs, pine groves & glacial moraines (ZERO ice spikes!)
  mexico: [
    [0.05,  1, 64, 'alpine_massif',       1.12, 0, 0.72],
    [0.12, -1, 52, 'frozen_pine_outcrop', 1.04, 1, 0.45],
    [0.19,  1, 60, 'glacial_ridge',       1.08, 0, 0.63],
    [0.27, -1, 66, 'alpine_massif',       1.14, 1, 0.84],
    [0.34,  1, 58, 'rock_spire',          1.02, 0, 0.51],
    [0.42, -1, 60, 'waterfall_cliff',     1.06, 1, 0.68],
    [0.49,  1, 64, 'alpine_massif',       1.08, 1, 0.39],
    [0.56, -1, 50, 'frozen_pine_outcrop', 1.06, 0, 0.76],
    [0.64,  1, 60, 'glacial_ridge',       1.04, 1, 0.54],
    [0.71, -1, 66, 'alpine_massif',       1.12, 0, 0.88],
    [0.78,  1, 58, 'rock_spire',          1.04, 1, 0.33],
    [0.85, -1, 60, 'waterfall_cliff',     1.02, 0, 0.61],
    [0.92,  1, 64, 'alpine_massif',       1.10, 0, 0.79],
    [0.98, -1, 52, 'frozen_pine_outcrop', 1.00, 1, 0.47],
  ],
  // Red Bull Ring: colossal Giant Sequoia redwood groves, alpine meadow waterfalls & wildflower knolls
  forest: [
    [0.05,  1, 56, 'giant_sequoia',   1.12, 0, 0.76],
    [0.12, -1, 52, 'ancient_oak',     1.06, 1, 0.44],
    [0.19,  1, 60, 'waterfall_cliff', 1.08, 0, 0.63],
    [0.26, -1, 58, 'giant_sequoia',   1.14, 1, 0.85],
    [0.33,  1, 48, 'boulder_cairn',   0.96, 0, 0.38],
    [0.40, -1, 56, 'giant_sequoia',   1.04, 0, 0.57],
    [0.47,  1, 54, 'ancient_oak',     1.08, 1, 0.71],
    [0.54, -1, 60, 'waterfall_cliff', 1.04, 1, 0.49],
    [0.61,  1, 58, 'giant_sequoia',   1.10, 0, 0.82],
    [0.68, -1, 56, 'limestone_arch',  1.02, 0, 0.61],
    [0.75,  1, 58, 'giant_sequoia',   1.08, 1, 0.34],
    [0.82, -1, 48, 'boulder_cairn',   0.94, 1, 0.53],
    [0.88,  1, 54, 'ancient_oak',     1.04, 0, 0.68],
    [0.94, -1, 58, 'giant_sequoia',   1.12, 0, 0.91],
    [0.98,  1, 60, 'waterfall_cliff', 1.00, 1, 0.42],
  ],
};

const MAJOR_STRUCTS = new Set([
  'lavaspire', 'obsidian_spire', 'basalt_cluster', 'soul_fossil', 'lava_arch', 'nether_fungi_grove',
  'glacial_ridge', 'iceberg', 'ice_cathedral', 'ice_arch', 'ice_spire_cluster', 'alpine_massif', 'frozen_pine_outcrop',
  'hoodoo', 'mesa_arch', 'mesa_butte', 'sandstone_arch', 'sandstone_monolith', 'desert_butte', 'desert_oasis',
  'waterfall_cliff', 'lush_waterfall', 'lush_grotto', 'dripstone_cluster', 'magma_fissure', 'amethyst_geode', 'sculk_outcrop', 'sculk_abyss_pillar',
  'shroom_grove', 'mossy_arch', 'bamboo_grove', 'cherry_pond',
  'coral_arch', 'reef', 'sea_arch', 'kelp_spire', 'rock_spire', 'sea_stack', 'coastal_arch',
  'ancient_oak', 'limestone_arch', 'boulder_cairn', 'giant_darkoak',
  'giant_spruce', 'giant_sequoia', 'ancient_cherry', 'cherry_arch', 'giant_kapok', 'karst_spire',
]);
export function isMajorStructure(type) { return MAJOR_STRUCTS.has(type); }

const VALID_STRUCTS = new Set([
  ...MAJOR_STRUCTS,
  'boulder', 'fallen_giant', 'fossil',
]);

const LARGE_STRUCTS = new Set([
  'desert_oasis', 'waterfall_cliff', 'lush_waterfall', 'sculk_abyss_pillar',
  'ice_cathedral', 'iceberg', 'glacial_ridge', 'ice_arch', 'ice_spire_cluster', 'alpine_massif',
  'mesa_arch', 'mesa_butte', 'hoodoo', 'sandstone_arch', 'sandstone_monolith', 'desert_butte', 'mossy_arch',
  'coral_arch', 'reef', 'sea_arch', 'kelp_spire', 'coastal_arch',
  'soul_fossil', 'lavaspire', 'obsidian_spire', 'lava_arch', 'nether_fungi_grove',
  'shroom_grove', 'bamboo_grove',
  'ancient_oak', 'limestone_arch', 'giant_darkoak', 'giant_spruce', 'giant_sequoia',
  'ancient_cherry', 'cherry_arch', 'giant_kapok', 'karst_spire',
]);

const ARCH_STRUCTS = new Set([
  'mesa_arch', 'coral_arch', 'sandstone_arch', 'ice_arch', 'mossy_arch',
  'limestone_arch', 'cherry_arch', 'sea_arch', 'coastal_arch', 'lava_arch',
]);

// Per-structure deterministic organic variation (uses curated scale when supplied; shared by proxy & voxel builder)
function structVar(st) {
  const fx = hash2(st.x, st.z, 501) < 0.5 ? -1 : 1;
  const fz = hash2(st.x, st.z, 502) < 0.5 ? -1 : 1;
  const maxXZ = LARGE_STRUCTS.has(st.type) ? 1.15 : 1.08;
  const baseSc = typeof st.scale === 'number' ? st.scale : (0.82 + hash2(st.x, st.z, 503) * 0.32);
  const scXZ = Math.max(0.76, Math.min(maxXZ, baseSc));
  const scY = Math.max(0.78, Math.min(1.26, baseSc * (0.90 + hash2(st.x, st.z, 504) * 0.22)));
  const stretch = 0.88 + hash2(st.x, st.z, 505) * 0.24; // asymmetric X vs Z elongation
  const phase = hash2(st.x, st.z, 506) * Math.PI * 2;
  return { fx, fz, scXZ, scY, sx: scXZ * stretch, sz: scXZ / Math.sqrt(stretch), phase };
}

// Ultra-lean 2..5 box far-LOD silhouette proxy for S=4..16 tiles:
// keeps monumental natural landmarks crisp & recognizable at 128-1000m range at ~1/80th voxel cost.
export function emitStructureProxy(world, st, geo, ox, oz) {
  const A = world.A;
  const lx = st.x - ox, lz = st.z - oz, y = st.y;
  const sv = structVar(st);
  const box = (x0, y0, z0, x1, y1, z1, tile, sh = 0.94) => {
    const sx0 = x0 * sv.fx * sv.sx, sx1 = x1 * sv.fx * sv.sx;
    const sz0 = z0 * sv.fz * sv.sz, sz1 = z1 * sv.fz * sv.sz;
    const sy0 = y0 < 0 ? y0 : y0 * sv.scY, sy1 = y1 < 0 ? y1 : y1 * sv.scY;
    const a0 = st.dir ? sz0 : sx0, a1 = st.dir ? sz1 : sx1;
    const b0 = st.dir ? sx0 : sz0, b1 = st.dir ? sx1 : sz1;
    geo.boxNoBottom(lx + Math.min(a0, a1), y + Math.min(sy0, sy1), lz + Math.min(b0, b1), lx + Math.max(a0, a1), y + Math.max(sy0, sy1), lz + Math.max(b0, b1), tile, sh, ox, oz);
  };
  switch (st.type) {
    case 'lavaspire': {
      const H = 24 + Math.floor(st.r * 14);
      box(-9.2, -4, -8.0, 9.2, H * 0.30, 8.0, A.blackstone ?? A.basalt);
      box(-6.8, H * 0.30, -5.8, 6.8, H * 0.60, 5.8, A.netherrack);
      box(-4.2, H * 0.60, -3.6, 4.2, H * 0.86, 3.6, A.netherrack);
      box(-2.0, H * 0.86, -1.8, 2.0, H + 1.0, 1.8, A.glowstone);
      box(-1.0, 0, 4.5, 1.0, H * 0.72, 6.2, A.lava);
      return true;
    }
    case 'obsidian_spire': {
      const H = 16 + Math.floor(st.r * 10);
      box(-8.5, -4, -7.5, 8.5, H * 0.34, 7.5, A.basalt);
      box(-5.8, H * 0.34, -5.2, 5.8, H * 0.68, 5.2, A.obsidian);
      box(-3.2, H * 0.68, -2.8, 3.2, H + 0.5, 2.8, A.obsidian);
      return true;
    }
    case 'basalt_cluster': {
      box(-7.5, -2, -7.0, 7.5, 5.5, 7.0, A.basalt);
      box(-5.0, 5.5, -4.8, 5.0, 11.0, 4.8, A.blackstone ?? A.basalt);
      box(-2.8, 11.0, -2.6, 2.8, 15.5, 2.6, A.basalt);
      return true;
    }
    case 'soul_fossil':
      box(-10, 0, -5, 10, 9.5, 5, A.calcite ?? A.silver_sand);
      box(-9, 0, -3.5, 9, 2.5, 3.5, A.soul_soil ?? A.basalt);
      return true;
    case 'hoodoo': {
      const H = 16 + Math.floor(st.r * 6);
      box(-9.5, -8, -8.0, 9.5, H * 0.34, 8.0, A.tc_orange);
      box(-6.8, H * 0.34, -5.8, 6.8, H * 0.68, 5.8, A.tc_red);
      box(-4.8, H * 0.68, -4.2, 4.8, H + 0.5, 4.2, A.tc_yellow);
      return true;
    }
    case 'mesa_arch': {
      const span = 10 + Math.floor(st.r * 3), H = 14 + Math.floor(st.r * 5);
      box(-span - 3.5, -8, -3.8, -span + 3.0, H * 0.55, 3.8, A.tc_orange);
      box(span - 3.0, -8, -3.8, span + 3.5, H * 0.55, 3.8, A.tc_red);
      box(-span - 2.0, H * 0.55, -2.8, -span + 2.5, H, 2.8, A.tc_red);
      box(span - 2.5, H * 0.55, -2.8, span + 2.0, H, 2.8, A.tc_orange);
      box(-span - 1.0, H - 3.5, -2.6, span + 1.0, H + 1.2, 2.6, A.tc_yellow);
      return true;
    }
    case 'coral_arch': {
      const span = 9 + Math.floor(st.r * 3), H = 13 + Math.floor(st.r * 4);
      box(-span - 3.2, -3, -3.2, -span + 2.4, H * 0.62, 3.2, A.coral_pink);
      box(span - 2.4, -3, -3.2, span + 3.2, H * 0.62, 3.2, A.coral_blue);
      box(-span - 1.5, H * 0.62, -2.4, span + 1.5, H + 1.0, 2.4, A.coral_yellow);
      box(-3.5, H + 1.0, -2.0, 3.5, H + 3.5, 2.0, A.coral_purple);
      return true;
    }
    case 'reef':
      // Monaco inner-bay reefs stay strictly submerged below waterline (never poking above bay!)
      if (world.st === 'shore') {
        const maxReefY = Math.max(0.5, Math.floor(world.water) - y - 3);
        box(-8.5, -1, -8.5, 8.5, Math.min(2.5, maxReefY), 8.5, A.coral_blue);
        return true;
      }
      box(-10.5, -1, -10.5, 10.5, 3.5, 10.5, A.coral_blue);
      box(-6.5, 3.5, -6.5, 4.5, 7.0, 5.5, A.coral_pink);
      box(2.0, 3.5, -7.0, 9.0, 7.5, 2.0, A.coral_yellow);
      box(-7.5, 3.5, 1.5, -1.5, 7.2, 7.5, A.coral_purple);
      return true;
    case 'sandstone_arch': {
      const span = 8 + Math.floor(st.r * 3), H = 11 + Math.floor(st.r * 4);
      box(-span - 3.0, -3, -3.2, -span + 2.5, H * 0.55, 3.2, A.sandstone);
      box(span - 2.5, -3, -3.2, span + 3.0, H * 0.55, 3.2, A.desert_sandstone);
      box(-span - 1.5, H * 0.55, -2.4, -span + 2.2, H, 2.4, A.desert_sandstone);
      box(span - 2.2, H * 0.55, -2.4, span + 1.5, H, 2.4, A.sandstone);
      box(-span, H - 3.2, -2.2, span, H + 1.2, 2.2, A.desert_sandstone);
      return true;
    }
    case 'desert_oasis':
      box(-8, -1, -8, 8, 1, 8, A.grass);
      box(-4.5, 0, -4.5, 4.5, 1.2, 4.5, A.water);
      box(5.0, 1, 2.5, 6.5, 12, 4.0, A.jungletree);
      box(2.5, 11.5, 0.0, 9.0, 14.5, 6.5, A.leaves_o);
      box(-6.5, 1, -4.5, -5.0, 11, -3.0, A.jungletree);
      box(-9.0, 10.5, -7.0, -2.5, 13.5, -0.5, A.jungleleaves_o);
      return true;
    case 'desert_butte': {
      const H = 19 + Math.floor(st.r * 7);
      box(-12.5, -6, -10.0, 12.5, H * 0.25, 10.0, A.desert_sand);
      box(-9.8, H * 0.25, -7.8, 9.8, H * 0.58, 7.8, A.sandstone);
      box(-6.8, H * 0.58, -5.4, 6.8, H * 0.86, 5.4, A.desert_sandstone);
      box(-4.0, H * 0.86, -3.2, 4.0, H + 0.5, 3.2, A.desert_sand);
      return true;
    }
    case 'ice_arch': {
      const span = 7 + Math.floor(st.r * 3), H = 11 + Math.floor(st.r * 5);
      box(-span - 1.5, -3, -2, -span + 2, H, 2, A.packed_ice);
      box(span - 2, -3, -2, span + 1.5, H, 2, A.blue_ice);
      box(-span, H - 3, -2, span, H + 1, 2, A.packed_ice);
      box(-span + 1, H + 1, -1.5, span - 1, H + 2.5, 1.5, A.snow);
      return true;
    }
    case 'mossy_arch': {
      const span = 6 + Math.floor(st.r * 3), H = 9 + Math.floor(st.r * 4);
      box(-span - 1.5, -3, -2, -span + 2, H, 2, A.mossycobble);
      box(span - 2, -3, -2, span + 1.5, H, 2, A.stone);
      box(-span, H - 2.5, -2, span, H + 1, 2, A.moss);
      return true;
    }
    case 'glacial_ridge': case 'iceberg': case 'ice_spire_cluster': {
      const H = 10 + Math.floor(st.r * 5);
      const baseT = world.st === 'peaks' ? A.stone : A.packed_ice;
      box(-12.5, -6, -9.2, 12.5, H * 0.34, 9.2, baseT);
      box(-9.2, H * 0.34, -7.0, 9.2, H * 0.68, 7.0, A.packed_ice);
      box(-6.0, H * 0.68, -4.8, 6.0, H + 0.5, 4.8, A.snow);
      return true;
    }
    case 'alpine_massif': {
      const H = 14 + Math.floor(st.r * 5);
      box(-13.5, -8, -11.5, 13.5, H * 0.34, 11.5, A.stone);
      box(-10.0, H * 0.34, -8.4, 10.0, H * 0.68, 8.4, A.tuff ?? A.stone);
      box(-6.5, H * 0.68, -5.4, 6.5, H + 0.6, 5.4, A.snow);
      box(-11.5, 1, -4.0, -7.5, 8.5, 0.0, A.pine_needles_o);
      return true;
    }
    case 'frozen_pine_outcrop': {
      box(-8.0, -6, -7.0, 8.0, 3.0, 7.0, A.stone);
      box(-6.5, 3.0, -5.5, 6.5, 5.0, 5.5, A.snow);
      box(-5.0, 5.0, -3.5, 0.5, 11.5, 2.0, A.pine_needles_o);
      box(1.5, 4.0, -1.0, 6.0, 9.5, 3.5, A.pine_needles_o);
      return true;
    }
    case 'ice_cathedral': {
      const H = 16 + Math.floor(st.r * 5);
      box(-12.5, -6, -9.5, 12.5, H * 0.36, 9.5, A.packed_ice);
      box(-9.2, H * 0.36, -7.2, 9.2, H * 0.70, 7.2, A.blue_ice);
      box(-5.8, H * 0.70, -4.6, 5.8, H + 0.6, 4.6, A.snow);
      return true;
    }
    case 'rock_spire': {
      if (world.st === 'shore') {
        const H = 11 + Math.floor(st.r * 13);
        box(-4.2, -3, -4.2, 4.2, H * 0.55, 4.2, A.stone);
        box(-2.5, H * 0.55, -2.5, 2.5, H, 2.5, A.stone);
        return true;
      }
      const snowTop = world.st === 'peaks' || world.st === 'arctic';
      const H = 12 + Math.floor(st.r * 5);
      box(-10.5, -6, -9.0, 10.5, H * 0.36, 9.0, A.stone);
      box(-7.2, H * 0.36, -6.2, 7.2, H * 0.70, 6.2, snowTop ? A.tuff ?? A.stone : A.mossycobble);
      box(-4.2, H * 0.70, -3.6, 4.2, H + 0.6, 3.6, snowTop ? A.snow : A.moss);
      return true;
    }
    case 'sea_stack': {
      const wl = world.st === 'shore' ? Math.max(0, Math.floor(world.water) - y) : 0;
      const H = wl + 11 + Math.floor(st.r * 10);
      box(-4.5, -3, -4.5, 4.5, H * 0.6, 4.5, A.stone);
      box(-2.8, H * 0.6, -2.8, 2.8, H, 2.8, world.st === 'shore' ? A.grass : A.coral_blue);
      if (world.st === 'shore') box(-2.5, H + 2, -2.5, 2.5, H + 5.5, 2.5, A.pine_needles_o);
      return true;
    }
    case 'waterfall_cliff': case 'lush_waterfall': {
      const isLush = st.type === 'lush_waterfall';
      const H = isLush ? 23 + Math.floor(st.r * 9) : 15 + Math.floor(st.r * 8);
      box(-8.5, -5, -6.5, 8.5, H * 0.42, 1.0, isLush ? A.stone : world.st === 'peaks' ? A.packed_ice : A.stone);
      box(-6.8, H * 0.42, -5.5, 6.8, H * 0.85, 0.8, isLush ? A.moss : world.st === 'peaks' ? A.snow : A.stone);
      box(-6.2, H * 0.85, -4.5, 6.2, H + 1.5, 2.8, isLush ? (A.azalea_leaves ?? A.moss) : world.st === 'peaks' ? A.snow : A.stone);
      box(-2.2, -1, 0.5, 2.2, H, 2.0, A.water);
      if (world.st === 'cherry') box(-6, H, -3, -1, H + 5, 2, A.cherry_leaves_o);
      return true;
    }
    case 'lush_grotto': {
      const H = 16 + Math.floor(st.r * 6);
      box(-8.5, -4, -7.5, 8.5, 4.0, 7.5, A.moss);
      box(-7.0, 4.0, -7.0, 7.0, H * 0.78, 0.5, A.stone);
      box(-6.5, H * 0.78, -5.5, 6.5, H + 1.0, 4.0, A.azalea_leaves ?? A.moss);
      box(-3.8, -0.5, 0.5, 3.8, 0.8, 6.0, A.water);
      return true;
    }
    case 'dripstone_cluster': {
      const dripT = A.dripstone ?? A.tc_brown;
      box(-8.5, -4, -8.5, 8.5, 7, 8.5, dripT);
      box(-5.5, 7, -5.5, 5.5, 16, 5.5, dripT);
      box(-3.0, 16, -3.0, 3.0, 23, 3.0, dripT);
      return true;
    }
    case 'magma_fissure': {
      const dripT = A.dripstone ?? A.tc_brown, deepT = A.deepslate ?? A.basalt;
      box(-8, -1, -3, 8, 2, 3, deepT);
      box(-2, 0, -4, 2, 19, -2.5, A.lava);
      box(-5, 0, -4, -3, 14, -2, dripT);
      box(3, 0, -4, 5, 14, -2, dripT);
      return true;
    }
    case 'amethyst_geode':
      box(-7.5, -1, -7.5, 7.5, 13, 7.5, A.basalt);
      box(-5.5, 1, -5.5, 5.5, 11, 5.5, A.calcite ?? A.tc_white);
      box(-4, 2, -4, 4, 10, 4, A.amethyst ?? A.coral_purple);
      return true;
    case 'shroom_grove': {
      const H = 17 + Math.floor(st.r * 5);
      box(-2.0, -1, -2.0, 2.0, H, 2.0, A.mush_stem);
      box(-7.5, H, -7.5, 7.5, H + 2.4, 7.5, A.mush_red);
      box(-5.2, H + 2.4, -5.2, 5.2, H + 4.4, 5.2, A.mush_red);
      box(-2.8, H + 4.4, -2.8, 2.8, H + 5.6, 2.8, A.tc_white ?? A.calcite ?? A.mush_red);
      box(4.5, -1, 2.5, 7.2, H * 0.65, 5.2, A.mush_stem);
      box(1.5, H * 0.65, -0.5, 10.2, H * 0.65 + 3.2, 8.2, A.mush_red);
      box(-10.0, H * 0.56, -7.5, -2.5, H * 0.56 + 2.6, 0.0, A.mush_brown);
      return true;
    }
    case 'bamboo_grove':
      box(-5, -2, -5, 5, 3, 5, A.mossycobble);
      box(-6, 0, -5, -3.5, 17, -2.5, A.cactus);
      box(3.5, 0, 2.5, 6, 18, 5, A.cactus);
      box(-2, 0, 4, 1, 15, 6.5, A.jungleleaves_o);
      return true;
    case 'cherry_pond':
      box(-6, -1, -6, 6, 1, 6, A.moss);
      box(-3.6, 0, -3.6, 3.6, 1.1, 3.6, A.water);
      box(-4.5, 1, -3.5, -2.5, 7.0, -1.5, A.cherry_log);
      box(-6.5, 6.5, -5.5, 2.5, 9.5, 1.5, A.cherry_leaves_o);
      return true;
    case 'boulder':
      box(-3.5, -1, -3.5, 3.5, 3.5, 3.5, world.st === 'desert' ? A.sandstone : A.mossycobble);
      return true;
    case 'fallen_giant':
      box(-8, 0, -1.5, 8, 2.5, 1.5, world.st === 'darkforest' ? A.darkoak : world.st === 'taiga' ? A.pine : A.tree);
      return true;
    case 'fossil':
      box(-6.5, -5, -4.0, 6.5, 0, 4.0, world.st === 'badlands' ? A.tc_orange : A.sandstone);
      box(-6, 0, -3.5, 6, 4.5, 3.5, A.calcite ?? A.silver_sand);
      return true;
    case 'ancient_oak': {
      const H = 17 + Math.floor(st.r * 4);
      const leafT = world.st === 'meadow' ? (A.azalea_leaves ?? A.leaves_o) : A.leaves_o;
      box(-2.5, -2, -2.5, 2.5, H * 0.58, 2.5, A.tree);
      box(-9.5, H * 0.48, -8.5, 9.5, H * 0.82, 8.5, A.leaves_o);
      box(-6.5, H * 0.78, -6.5, 6.5, H + 1.5, 6.5, leafT);
      return true;
    }
    case 'limestone_arch': {
      const span = 7 + Math.floor(st.r * 3), H = 10 + Math.floor(st.r * 5);
      box(-span - 2, -3, -2.2, -span + 2, H, 2.2, A.stone);
      box(span - 2, -3, -2.2, span + 2, H, 2.2, A.mossycobble);
      box(-span, H - 3, -2, span, H + 1, 2, A.stone);
      box(-span + 1, H + 1, -1.8, span - 1, H + 2.4, 1.8, world.st === 'meadow' ? (A.azalea_leaves ?? A.moss) : A.moss);
      return true;
    }
    case 'boulder_cairn': {
      if (world.st === 'plains') {
        box(-4.2, -2, -3.6, 4.2, 2.0, 3.6, A.mossycobble);
        box(-2.6, 2.0, -2.2, 2.6, 3.2, 2.2, A.grass);
        return true;
      }
      if (world.st === 'arctic') {
        box(-6.8, -4, -5.8, 6.8, 3.0, 5.8, A.stone);
        box(-5.0, 3.0, -4.2, 5.0, 4.8, 4.2, A.snow);
        return true;
      }
      const topT = world.st === 'meadow' ? (A.azalea_leaves ?? A.moss) : A.moss;
      box(-5.8, -3, -5.2, 5.8, 3.2, 5.2, A.mossycobble);
      box(-3.8, 3.2, -3.4, 3.8, 5.8, 3.4, A.stone);
      box(-2.8, 5.8, -2.6, 2.8, 7.0, 2.6, topT);
      return true;
    }
    case 'giant_darkoak': {
      const H = 19 + Math.floor(st.r * 5);
      box(-3.2, -2, -3.2, 3.2, H * 0.58, 3.2, A.darkoak);
      box(-10.5, H * 0.50, -9.5, 10.5, H * 0.84, 9.5, A.darkoak_leaves_o);
      box(-7, H * 0.80, -7, 7, H + 1.5, 7, A.darkoak_leaves_o);
      return true;
    }
    case 'giant_spruce': {
      const H = 24 + Math.floor(st.r * 5);
      box(-2.4, -2, -2.4, 2.4, H * 0.32, 2.4, A.pine);
      box(-7.0, 5, -7.0, 7.0, H * 0.48, 7.0, A.pine_needles_o);
      box(-5.0, H * 0.48, -5.0, 5.0, H * 0.76, 5.0, A.pine_needles_o);
      box(-2.8, H * 0.76, -2.8, 2.8, H + 1.5, 2.8, A.pine_needles_o);
      box(4.5, 3, 2, 10, H * 0.68, 7.5, A.pine_needles_o);
      return true;
    }
    case 'giant_sequoia': {
      const H = 33 + Math.floor(st.r * 11);
      box(-4.2, -3, -4.2, 4.2, 7, 4.2, A.tc_red);
      box(-2.8, 7, -2.8, 2.8, H * 0.62, 2.8, A.tc_brown);
      box(-8.2, H * 0.54, -8.2, 8.2, H * 0.78, 8.2, A.pine_needles_o);
      box(-6.0, H * 0.78, -6.0, 6.0, H * 0.94, 6.0, A.leaves_o);
      box(-3.6, H * 0.94, -3.6, 3.6, H + 2.0, 3.6, A.pine_needles_o);
      box(4.5, -2, 3.5, 9.5, H * 0.56, 8.5, A.tc_red);
      box(3.0, H * 0.48, 2.0, 11.0, H * 0.76, 10.0, A.pine_needles_o);
      return true;
    }
    case 'ancient_cherry': {
      const H = 15 + Math.floor(st.r * 4);
      box(-2.4, -2, -2.4, 2.4, H * 0.55, 2.4, A.cherry_log);
      box(-10, H * 0.45, -8.5, 10, H * 0.82, 8.5, A.cherry_leaves_o);
      box(-6.5, H * 0.78, -6.5, 6.5, H + 1.5, 6.5, A.cherry_leaves_o);
      return true;
    }
    case 'cherry_arch': {
      const span = 7 + Math.floor(st.r * 3), H = 10 + Math.floor(st.r * 5);
      box(-span - 2, -3, -2, -span + 2, H, 2, A.stone);
      box(span - 2, -3, -2, span + 2, H, 2, A.mossycobble);
      box(-span, H - 3, -2, span, H + 1, 2, A.moss);
      box(-span - 1, H, -3.5, 4, H + 5.5, 3.5, A.cherry_leaves_o);
      return true;
    }
    case 'giant_kapok': {
      const H = 25 + Math.floor(st.r * 6);
      box(-3.8, -2, -3.8, 3.8, 7, 3.8, A.jungletree);
      box(-2.2, 7, -2.2, 2.2, H * 0.76, 2.2, A.jungletree);
      box(-10.5, H * 0.72, -10.5, 10.5, H * 0.94, 10.5, A.jungleleaves_o);
      box(-7, H * 0.92, -7, 7, H + 2, 7, A.jungleleaves_o);
      return true;
    }
    case 'karst_spire': {
      const H = 21 + Math.floor(st.r * 7);
      box(-5.5, -3, -5.5, 5.5, H * 0.55, 5.5, A.stone);
      box(-3.8, H * 0.55, -3.8, 3.8, H, 3.8, A.mossycobble);
      box(-4.2, H, -4.2, 4.2, H + 5, 4.2, A.jungleleaves_o);
      return true;
    }
    case 'mesa_butte': {
      const H = 18 + Math.floor(st.r * 6);
      box(-13.0, -8, -10.5, 13.0, H * 0.30, 10.5, A.tc_brown);
      box(-10.0, H * 0.30, -8.2, 10.0, H * 0.60, 8.2, A.tc_orange);
      box(-7.2, H * 0.60, -5.8, 7.2, H * 0.85, 5.8, A.tc_red);
      box(-4.6, H * 0.85, -3.8, 4.6, H + 0.8, 3.8, A.tc_yellow);
      return true;
    }
    case 'sandstone_monolith': {
      const H = 16 + Math.floor(st.r * 6);
      box(-10.5, -4, -8.5, 10.5, H * 0.32, 8.5, A.sandstone);
      box(-7.5, H * 0.32, -6.2, 7.5, H * 0.68, 6.2, A.desert_sandstone);
      box(-4.6, H * 0.68, -3.8, 4.6, H + 0.5, 3.8, A.desert_stone);
      return true;
    }
    case 'sea_arch': {
      const span = 8 + Math.floor(st.r * 3), H = 11 + Math.floor(st.r * 4);
      box(-span - 2, -3, -2.5, -span + 2, H, 2.5, A.stone);
      box(span - 2, -3, -2.5, span + 2, H, 2.5, A.sandstone);
      box(-span, H - 3, -2.2, span, H + 1.5, 2.2, A.mossycobble);
      return true;
    }
    case 'kelp_spire': {
      const H = 14 + Math.floor(st.r * 5);
      box(-8.2, -3, -8.2, 8.2, 5.0, 8.2, A.deepslate ?? A.stone);
      box(-5.6, 5.0, -5.6, 5.6, H * 0.68, 5.6, A.mossycobble);
      box(-3.4, H * 0.68, -3.4, 3.4, H, 3.4, A.moss);
      return true;
    }
    case 'lava_arch': {
      const ll = Math.max(0, Math.floor(world.lava) - y);
      const span = 8 + Math.floor(st.r * 3), H = ll + 12 + Math.floor(st.r * 5);
      box(-span - 2, -4, -2.5, -span + 2.5, H, 2.5, A.basalt);
      box(span - 2.5, -4, -2.5, span + 2, H, 2.5, A.obsidian);
      box(-span, H - 3.5, -2.2, span, H + 1.5, 2.2, A.blackstone ?? A.basalt);
      box(-1, 0, -1, 1, H - 3, 1, A.lava);
      return true;
    }
    case 'nether_fungi_grove':
      box(-10, -3, -9.2, 10, 1.5, 9.2, A.netherrack);
      box(-5.5, 1.5, -5.0, 5.5, 3.2, 5.0, A.crimson_nylium);
      box(-2.2, 3.2, -2.2, 1.5, 19.0, 1.5, A.crimson_stem);
      box(-7.5, 18.0, -7.5, 5.5, 23.5, 5.5, A.wart);
      box(1.5, 13.0, -1.0, 10.5, 18.5, 8.0, A.warped_wart);
      return true;
    case 'sculk_outcrop':
      box(-9.0, -6, -8.5, 9.0, 4.0, 8.5, A.deepslate ?? A.basalt);
      box(-7.0, 4.0, -6.8, 7.0, 8.5, 6.8, A.sculk ?? A.deepslate);
      box(-4.8, 8.5, -4.6, 4.8, 12.5, 4.6, A.sculk ?? A.deepslate);
      box(-2.5, 12.5, -2.5, 2.5, 14.5, 2.5, A.sculk_catalyst ?? A.sculk);
      return true;
    case 'sculk_abyss_pillar': {
      const H = 31 + Math.floor(st.r * 13);
      box(-6.8, -8, -6.8, 6.8, 8.0, 6.8, A.deepslate ?? A.basalt);
      box(-4.2, 8.0, -4.2, 4.2, H - 8.0, 4.2, A.sculk ?? A.deepslate);
      box(-7.4, H - 8.0, -7.4, 7.4, H + 1.0, 7.4, A.sculk ?? A.deepslate);
      box(-4.8, H - 12.0, -4.8, 4.8, H - 9.5, 4.8, A.sculk_catalyst ?? A.blue_ice);
      return true;
    }
    case 'coastal_arch': {
      const wl = Math.max(0, Math.floor(world.water) - y);
      const span = 8 + Math.floor(st.r * 3), H = wl + 11 + Math.floor(st.r * 5);
      box(-span - 2, -4, -2.5, -span + 2.5, H, 2.5, A.stone);
      box(span - 2.5, -4, -2.5, span + 2, H, 2.5, A.sandstone);
      box(-span, H - 3.2, -2.2, span, H + 1.2, 2.2, A.stone);
      return true;
    }
  }
  return false;
}

const STYLE_TO_CIRCUIT = {
  shore: 'coast', deepdark: 'jeddah', badlands: 'badlands', plains: 'plains',
  arctic: 'arctic', cherry: 'suzuka', nether: 'vegas', taiga: 'spa',
  desert: 'desert', darkforest: 'monza', ocean: 'miami', jungle: 'jungle',
  peaks: 'mexico', meadow: 'forest',
};

// Lazily resolves & caches the hand-authored per-circuit curated setpiece map (keyed by structGrid cell "gx,gz").
function getCuratedStructures(world) {
  if (world._curatedMap) return world._curatedMap;
  const map = new Map();
  world._curatedMap = map;
  const t = world.track;
  if (!t || !t.N) return map;
  const A = world.A, G = world.structGrid, N = t.N;
  const cKey = (world.B && CURATED_SETPIECES[world.B.key]) ? world.B.key : STYLE_TO_CIRCUIT[world.st];
  const specs = CURATED_SETPIECES[cKey];
  if (!specs) return map;
  const cr = t.cross;
  const dOffsets = [0, 8, -6, 16, 26, -12, 36, 48];
  const uOffsets = [0, 0.006, -0.006, 0.014, -0.014, 0.024, -0.024];

  for (let si = 0; si < specs.length; si++) {
    const [u0, side, dist0, origType, scale, dir, rSeed] = specs[si];
    let placed = false;
    for (let ui = 0; ui < uOffsets.length && !placed; ui++) {
      const u = ((u0 + uOffsets[ui]) % 1 + 1) % 1;
      const idx = Math.floor(u * N) % N;
      const nx = -t.TZ[idx], nz = t.TX[idx];
      for (let di = 0; di < dOffsets.length && !placed; di++) {
        const dTry = dist0 + dOffsets[di];
        if (dTry < 26) continue;
        const x = Math.floor(t.X[idx] + nx * side * dTry);
        const z = Math.floor(t.Z[idx] + nz * side * dTry);
        const gx = Math.floor(x / G), gz = Math.floor(z / G);
        const cellKey = gx + ',' + gz;
        if (map.has(cellKey)) continue;
        const c = world.column(x, z);
        let type = origType;
        // Align Jeddah curated landmarks strictly to Deep Dark vs Lush Caves chambers!
        if (world.st === 'deepdark') {
          const sub = typeof world.caveSubZone === 'function' ? world.caveSubZone(c.s) : '';
          const cz = typeof world.caveZone === 'function' ? world.caveZone(c.s) : 'deepdark';
          const isLush = cz === 'lush' || (typeof sub === 'string' && sub.includes('lush'));
          const wantLush = type === 'lush_waterfall' || type === 'lush_grotto';
          if (isLush !== wantLush) continue;
        }
        const minD = LARGE_STRUCTS.has(type) ? 38 : (world.st === 'deepdark' ? 26 : 28);
        if (c.d < minD || c.smooth) continue;
        if (cr && Math.abs(x - cr.x) < 82 && Math.abs(z - cr.z) < 82) {
          if (t._nearWin(x + 0.5, z + 0.5, cr.iUp, t.qb).d < minD + 6) continue;
        }
        // Biome-specific fluid / shoreline / footing rules
        if (world.st === 'shore') {
          if (type === 'reef') {
            if (c.fluid !== 1 || c.h > world.water - 6) continue;
          } else if (type === 'coastal_arch') {
            const innerBay = x > -260 && x < 440 && z > 30 && z < 600;
            if (innerBay || c.fluid !== 1 || c.h >= world.water - 4) continue;
          } else {
            if (c.fluid) continue;
          }
        } else if (world.st === 'ocean') {
          // Underwater track: valid in water
        } else if (world.st === 'nether') {
          const lavaOk = type === 'lava_arch' || type === 'lavaspire' || type === 'obsidian_spire';
          if (c.fluid && !lavaOk) continue;
        } else if (world.st === 'arctic' && type === 'iceberg') {
          if (c.fluid) continue;
        } else {
          if (c.fluid) continue;
        }
        // Footing & riverbank validation on sloped/river land biomes
        if (world.st !== 'ocean' && !(world.st === 'shore' && (type === 'reef' || type === 'coastal_arch')) && !(world.st === 'nether' && c.fluid === 2)) {
          let minH = c.h, maxH = c.h, wet = false;
          for (const [ox, oz] of [[8, 0], [-8, 0], [0, 8], [0, -8]]) {
            const nc = world.column(x + ox, z + oz);
            if (nc.fluid && world.st === 'badlands') { wet = true; break; }
            if (nc.h < minH) minH = nc.h;
            if (nc.h > maxH) maxH = nc.h;
          }
          if (wet) continue;
          const maxSlope = world.st === 'badlands' ? 9.5 : 15.0;
          if ((maxH - minH) > maxSlope) continue;
        }
        // Arch endpoint track safety
        if (ARCH_STRUCTS.has(type)) {
          let archClear = true;
          for (const e of [-15, 15]) {
            const ex = dir ? x : x + e, ez = dir ? z + e : z;
            if (t.near(ex, ez, false).d < 24) { archClear = false; break; }
          }
          if (!archClear) continue;
        }
        map.set(cellKey, { type, x, z, y: Math.floor(c.h), r: rSeed, dir, scale, key: cellKey });
        placed = true;
      }
    }
  }
  return map;
}

export function pickStructure(world, gx, gz) {
  if (world._fixedStructs) {
    const fx = world._fixedStructs.get(gx + ',' + gz);
    if (fx && VALID_STRUCTS.has(fx.type)) return fx;
  }
  return getCuratedStructures(world).get(gx + ',' + gz) ?? null;
}

export function buildStructure(world, st) {
  const A = world.A, vox = new Map();
  const sv = structVar(st);
  const put = (dx, dy, dz, t) => {
    const mx = dx * sv.fx, mz = dz * sv.fz;
    if (mx < -127 || mx > 127 || mz < -127 || mz > 127 || dy < -63 || dy > 190) return;
    vox.set(vkey(mx, dy, mz), t);
  };
  const del = (dx, dy, dz) => vox.delete(vkey(dx * sv.fx, dy, dz * sv.fz));
  const box = (x0, y0, z0, x1, y1, z1, t) => {
    const fn = typeof t === 'function';
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++)
        for (let z = z0; z <= z1; z++) put(x, y, z, fn ? t(x, y, z) : t);
  };
  const h = (a, b, c) => hash2(st.x + a * 7 + c * 3, st.z + b * 13 + c * 5, 31);
  const rot = (x, z) => (st.dir ? [z, x] : [x, z]);
  const Hsc = (v) => Math.max(4, Math.round(v * sv.scY));
  // Strict 6-neighbor face-connected orthogonal segment builder (ZERO floating diagonal blocks!)
  const connect = (x0, y0, z0, x1, y1, z1, t) => {
    let cx = Math.round(x0), cy = Math.round(y0), cz = Math.round(z0);
    const tx = Math.round(x1), ty = Math.round(y1), tz = Math.round(z1);
    put(cx, cy, cz, t);
    while (cx !== tx || cy !== ty || cz !== tz) {
      const dx = tx - cx, dy = ty - cy, dz = tz - cz;
      if (Math.abs(dy) >= Math.abs(dx) && Math.abs(dy) >= Math.abs(dz)) cy += Math.sign(dy);
      else if (Math.abs(dx) >= Math.abs(dz)) cx += Math.sign(dx);
      else cz += Math.sign(dz);
      put(cx, cy, cz, t);
    }
  };

  switch (st.type) {
    case 'boulder': {
      const R = 2.4 + st.r * 2.8;
      for (let y = -2; y <= R; y++) for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) {
        if (x * x + z * z + (y * 1.3) ** 2 > R * R + h(x, z, y) * 3) continue;
        const k = world.st, v = h(x, y, z);
        const t = k === 'desert' ? (v < 0.45 ? A.sandstone : v < 0.78 ? A.desert_stone : A.desert_sandstone)
          : k === 'badlands' ? (v < 0.5 ? A.tc_orange : A.tc_red)
          : k === 'arctic' || k === 'peaks' ? (y >= R - 1 ? A.snow : v < 0.5 ? A.stone : A.cobble)
          : k === 'ocean' || k === 'shore' ? (v < 0.4 ? A.mossycobble : A.stone)
          : v < 0.55 ? A.mossycobble : A.cobble;
        put(x, y, z, t);
      }
      break;
    }
    case 'rock_spire': {
      // Broad-based gracefully tapered pyramidal alpine crag (peaks/arctic/taiga/meadow); shore kept untouched!
      const isShore = world.st === 'shore';
      if (isShore) {
        const H = 11 + Math.floor(st.r * 13), baseR = 3.2 + st.r * 2.2;
        for (let y = -4; y <= H; y++) {
          const f = Math.max(0, 1 - y / (H + 1));
          const rr = baseR * Math.pow(f, 0.72);
          const lim = Math.ceil(rr + 2);
          for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
            const n = h(x, z, y >> 1) * 1.4;
            if (x * x + z * z > (rr + n) * (rr + n)) continue;
            const v = h(x, y, z);
            const t = y % 4 === 0 ? A.sandstone : v < 0.25 ? A.cobble : v < 0.45 ? A.mossycobble : A.stone;
            put(x, y, z, t);
          }
        }
        for (let y = H + 1; y <= H + 4; y++) put(0, y, 0, A.pine);
        for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
          if (dx * dx + dz * dz > 4) continue;
          put(dx, H + 4, dz, A.pine_needles_o);
          if (dx * dx + dz * dz <= 1) put(dx, H + 5, dz, A.pine_needles_o);
        }
        break;
      }
      // Broad pyramidal alpine granite peak / snow-blanketed ridge crag (Image 14 & Image 12 — NEVER a skinny box column!)
      const snowTop = world.st === 'peaks' || world.st === 'arctic';
      const isTaiga = world.st === 'taiga', isMeadow = world.st === 'meadow';
      const H = Hsc(12 + Math.floor(st.r * 5));
      const baseRx = (10.2 + st.r * 1.4) * sv.sx, baseRz = (8.8 + st.r * 1.2) * sv.sz;
      const tuffT = A.tuff ?? A.stone, deepT = A.deepslate ?? A.stone;
      const peaks = [
        [0, 0, baseRx, baseRz, H],
        [Math.round(5.2 * sv.sx), Math.round(-2.8 * sv.sz), baseRx * 0.60, baseRz * 0.58, Math.floor(H * 0.64)],
      ];
      const limA = Math.min(14, Math.ceil(baseRx + 5.2 * sv.sx)), limB = Math.min(13, Math.ceil(baseRz + 3.5 * sv.sz));
      for (let a = -limA; a <= limA; a++) for (let b = -limB; b <= limB; b++) {
        let topH = -99;
        for (const [cx, cz, rx, rz, ph] of peaks) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          // Broad sweeping alpine ridge spurs (4-5 clean mountain facets)
          const facet = 1 + 0.14 * Math.cos(ang * 4 + sv.phase) + 0.08 * Math.sin(ang * 3 - sv.phase * 0.7);
          const dist = Math.hypot(dx / (rx * facet), dz / (rz * facet));
          if (dist > 1.0) continue;
          const hVal = Math.floor(ph * Math.pow(1 - dist, 0.85));
          if (hVal > topH) topH = hVal;
        }
        if (topH < -2) continue;
        const [px, pz] = rot(a, b);
        const snowLine = world.st === 'arctic' ? 1 : Math.floor(H * 0.36);
        for (let y = -8; y <= topH; y++) {
          const v = h(a, y, b);
          const isTop = y === topH;
          let t;
          if (snowTop) {
            t = (isTop && y >= snowLine) || y >= H - 2 ? A.snow
              : y >= snowLine && v < 0.32 ? A.snow
              : v < 0.25 ? deepT : v < 0.56 ? tuffT : A.stone;
          } else {
            t = isTop ? (isMeadow && v < 0.32 ? (A.azalea_leaves ?? A.moss) : A.moss)
              : v < 0.30 ? A.mossycobble : v < 0.58 ? A.stone : tuffT;
          }
          put(px, y, pz, t);
        }
      }
      break;
    }
    case 'alpine_massif': {
      // Broad, monumental, deeply grounded snow-blanketed pyramidal alpine granite massif (Image 14 & Image 12!)
      const H = Hsc(14 + Math.floor(st.r * 5));
      const tuffT = A.tuff ?? A.stone, deepT = A.deepslate ?? A.stone;
      const isArctic = world.st === 'arctic';
      const peaks = [
        [0, 0, 12.6 * sv.sx, 10.6 * sv.sz, H],
        [Math.round(6.6 * sv.sx), Math.round(-2.4 * sv.sz), 7.6 * sv.sx, 6.5 * sv.sz, Math.floor(H * 0.68)],
        [Math.round(-6.2 * sv.sx), Math.round(2.6 * sv.sz), 7.0 * sv.sx, 6.0 * sv.sz, Math.floor(H * 0.58)],
      ];
      for (let a = -15; a <= 15; a++) for (let b = -13; b <= 13; b++) {
        let topH = -99;
        for (const [cx, cz, rx, rz, ph] of peaks) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          const facet = 1 + 0.14 * Math.cos(ang * 4 + sv.phase) + 0.08 * Math.sin(ang * 3 - sv.phase * 0.6);
          const dist = Math.hypot(dx / (rx * facet), dz / (rz * facet));
          if (dist > 1.0) continue;
          const hVal = Math.floor(ph * Math.pow(1 - dist, 0.84));
          if (hVal > topH) topH = hVal;
        }
        if (topH < -2) continue;
        const [px, pz] = rot(a, b);
        const snowLine = isArctic ? 1 : Math.floor(H * 0.32);
        for (let y = -10; y <= topH; y++) {
          const v = h(a, y, b);
          const isTop = y === topH;
          const isSub = y === topH - 1;
          const t = (isTop && y >= snowLine) || (isSub && y >= snowLine + 2 && v < 0.62) ? A.snow
            : isTop && y < snowLine ? (v < 0.55 ? A.grass : A.moss)
            : v < 0.24 ? deepT : v < 0.58 ? tuffT : A.stone;
          put(px, y, pz, t);
        }
      }
      break;
    }
    case 'frozen_pine_outcrop': {
      // Natural low snow-blanketed tundra grove: organic ground-level spruces flanking low snow-dusted granite boulders (ZERO trees glued on rock cubes!)
      const tuffT = A.tuff ?? A.stone;
      // Low natural half-buried granite boulder cluster offset to one side
      for (const [bx, bz, rx, rz, bh] of [[-3.5, -2.0, 3.6 * sv.sx, 3.0 * sv.sz, 3.2], [2.5, -3.2, 2.8 * sv.sx, 2.4 * sv.sz, 2.4]]) {
        const lx = Math.ceil(rx + 1), lz = Math.ceil(rz + 1);
        for (let da = -lx; da <= lx; da++) for (let db = -lz; db <= lz; db++) {
          const dist = Math.hypot(da / rx, db / rz);
          if (dist > 1.0) continue;
          const topH = Math.floor(bh * Math.pow(1 - dist, 0.72));
          const [px, pz] = rot(Math.round(bx + da), Math.round(bz + db));
          for (let y = -6; y <= topH; y++) {
            const v = h(da, y, db);
            put(px, y, pz, y === topH ? A.snow : v < 0.5 ? A.stone : tuffT);
          }
        }
      }
      // 3 organic ground-rooted snow-dusted dark-spruce evergreens growing naturally BESIDE the boulders
      const spruces = [[2, 2, Hsc(11)], [-4, 3, Hsc(9)], [5, -1, Hsc(8)]];
      for (const [sa, sb, sh] of spruces) {
        const [tx, tz] = rot(sa, sb);
        for (let y = -4; y <= sh - 1; y++) put(tx, y, tz, A.pine);
        for (let y = 2; y <= sh; y++) {
          const f = (y - 2) / Math.max(1, sh - 1);
          const rad = Math.max(0, Math.round((1 - f) * 3.1) + (((sh - y) % 2 === 0) ? 0 : -1));
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (Math.abs(dx) + Math.abs(dz) > rad + (rad >= 2 ? 1 : 0)) continue;
            if (dx === 0 && dz === 0 && y < sh) continue;
            put(tx + dx, y, tz + dz, (y === sh || h(tx + dx, y, tz + dz) < 0.22) ? A.snow : A.pine_needles_o);
          }
        }
        put(tx, sh + 1, tz, A.snow);
      }
      break;
    }
    case 'sea_stack': {
      // Dramatic coastal limestone sea stack (shore) OR deep-ocean hydrothermal rock pinnacle (ocean)
      const isShore = world.st === 'shore';
      const wl = isShore ? Math.max(0, Math.floor(world.water) - st.y) : 0;
      const H = wl + 11 + Math.floor(st.r * 10), baseR = 4.0 + st.r * 2.4;
      const cs = [A.coral_pink, A.coral_blue, A.coral_yellow, A.coral_purple, A.coral_red ?? A.coral_pink];
      for (let y = -6; y <= H; y++) {
        const above = Math.max(0, y - wl);
        const f = 1 - above / (H - wl + 3);
        const rr = baseR * (0.48 + 0.52 * f);
        const lim = Math.ceil(rr + 2);
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          if (x * x + z * z > (rr + h(x, z, y) * 1.2) ** 2) continue;
          const [rx, rz] = rot(x, z);
          // Natural wave-carved tidal cave arch right above waterline (shore) or seafloor arch (ocean)
          if (y >= wl && y <= wl + 3 && Math.abs(rx) <= 1 && Math.abs(rz) <= Math.ceil(baseR)) continue;
          const v = h(x, y, z);
          if (isShore) {
            put(x, y, z, y === H ? (v < 0.38 ? A.moss : A.grass) : y <= wl + 1 ? A.mossycobble : y % 4 === 0 ? A.sandstone : v < 0.25 ? A.cobble : A.stone);
          } else {
            const ct = cs[Math.floor(h(x, z, y + 3) * 5)];
            put(x, y, z, y === H && v < 0.55 ? ct : y < 2 && v < 0.22 ? (A.magma ?? A.stone) : v < 0.28 ? A.mossycobble : v < 0.58 ? (A.deepslate ?? A.stone) : A.stone);
          }
        }
      }
      if (isShore) {
        // Sculpted coastal umbrella pine perched atop the limestone sea stack
        for (let y = H + 1; y <= H + 4; y++) put(0, y, 0, A.pine);
        for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
          if (dx * dx + dz * dz > 5) continue;
          put(dx, H + 4, dz, A.pine_needles_o);
          if (dx * dx + dz * dz <= 2) put(dx, H + 5, dz, A.pine_needles_o);
        }
      } else {
        // Living coral crown + hydrothermal bubble plume on deep-ocean pinnacle
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2;
          const cx = Math.round(Math.cos(ang) * 2), cz = Math.round(Math.sin(ang) * 2);
          put(cx, H + 1, cz, cs[i % 5]);
          if (i % 2 === 0 && A.sea_pickle != null) put(cx, H + 2, cz, A.sea_pickle);
        }
        if (A.bubbles != null) {
          for (let by = H + 1; by <= H + 6; by++) put(0, by, 0, A.bubbles);
        }
      }
      break;
    }
    case 'mossy_arch': {
      // Colossal natural vine-draped mossy cliff rock arch
      const span = 6 + Math.floor(st.r * 3), H = 8 + Math.floor(st.r * 5);
      const isJungle = world.st === 'jungle', isDark = world.st === 'darkforest';
      for (let a = -span - 1; a <= span + 1; a++) {
        const norm = Math.min(1, Math.abs(a) / (span + 1.5));
        const archY = Math.round(H * Math.cos(norm * (Math.PI * 0.48)) + (h(a, 1, 2) - 0.5) * 1.4);
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -4 : Math.max(archY - 3, 3);
        const thick = pillar ? 2 : 1;
        for (let y = yMin; y <= archY; y++) {
          for (let b = -thick; b <= thick; b++) {
            if (Math.abs(b) === thick && !pillar && h(a, y, b) < 0.35) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b + 5);
            const t = y === archY ? (v < 0.55 ? A.moss : A.grass)
              : v < 0.52 ? A.mossycobble : v < 0.78 ? A.stone : A.cobble;
            put(px, y, pz, t);
          }
        }
        if (!pillar && h(a, 2, 9) < (isJungle ? 0.62 : 0.45)) {
          const [px, pz] = rot(a, h(a, 3, 9) < 0.5 ? -1 : 1);
          const len = 2 + Math.floor(h(a, 4, 9) * (isJungle ? 5 : 3));
          for (let vy = 1; vy <= len; vy++) put(px, yMin - vy, pz, A.vine);
        }
      }
      // Natural foliage/roots gripping one shoulder of the mossy arch
      const [fx, fz] = rot(-span + 1, 0);
      for (let y = Math.floor(H * 0.65); y <= Math.floor(H * 0.65) + 4; y++) put(fx, y, fz, isDark ? A.darkoak : isJungle ? A.jungletree : A.tree);
      for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 0; dy <= 2; dy++) {
        if (dx * dx + dz * dz + dy * dy > 5) continue;
        put(fx + dx, Math.floor(H * 0.65) + 4 + dy, fz + dz, isDark ? A.darkoak_leaves_o : isJungle ? A.jungleleaves_o : A.leaves_o);
      }
      break;
    }
    case 'fallen_giant': {
      // Massive hollow mossy fallen ancient tree trunk with flared roots & natural mushrooms
      const L = 7 + Math.floor(st.r * 5);
      const isDark = world.st === 'darkforest', isTaiga = world.st === 'taiga';
      const wood = isTaiga ? A.pine : isDark ? A.darkoak : A.tree;
      for (let a = -L; a <= L; a++) {
        const rootFlare = a < -L + 3;
        const rad = rootFlare ? 2 : 1;
        for (let b = -rad; b <= rad; b++) {
          for (let y = 0; y <= (rootFlare ? 2 : 1); y++) {
            if (!rootFlare && Math.abs(b) === 1 && y === 1 && h(a, b, y) < 0.38) continue;
            if (rootFlare && Math.abs(b) === 2 && y === 2) continue;
            // Hollow core along the trunk center
            if (!rootFlare && b === 0 && y === 0 && Math.abs(a) < L - 1) continue;
            const [px, pz] = rot(a, b);
            put(px, y, pz, y >= 1 && h(a, b, 7) < 0.34 ? A.moss : wood);
          }
        }
        // Natural shelf mushrooms sprouting along the rotting timber
        if (Math.abs(a) % 3 === 1 && h(a, 5, 11) < (isDark ? 0.72 : 0.45)) {
          const [mx, mz] = rot(a, (a & 1) ? 1 : -1);
          put(mx, 2, mz, h(a, 6, 11) < 0.5 ? A.mush_red : A.mush_brown);
        }
      }
      break;
    }
    case 'cherry_pond': {
      // Sculpted mossy blossom spring pond with lily pads & overarching bent-trunk weeping cherry tree (Image 8!)
      const R = 6;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        const ang = Math.atan2(z, x);
        const wave = 1 + 0.12 * Math.sin(ang * 3 + st.r * 6.28);
        const d = Math.hypot(x, z) / wave;
        if (d <= 3.6) {
          put(x, -2, z, A.stone); put(x, -1, z, A.clay); put(x, 0, z, A.water);
          if (d <= 2.4 && h(x, z, 7) < 0.14 && A.waterlily != null) put(x, 1, z, A.waterlily);
        } else if (d <= 5.8) {
          const v = h(x, z, 2);
          put(x, -1, z, A.stone);
          put(x, 0, z, v < 0.48 ? A.moss : v < 0.74 ? A.grass : A.mossycobble);
          if (v < 0.18 && d > 4.2) put(x, 1, z, v < 0.09 ? A.mossycobble : A.cherry_leaves_o);
        }
      }
      // Graceful diagonal leaning cherry blossom tree arching out over the spring (100% face-connected cherry_log!)
      let prevLx = rot(-4, -3)[0], prevLz = rot(-4, -3)[1], prevLy = -2;
      for (let y = -1; y <= 7; y++) {
        const lean = y < 3 ? 0 : y < 5 ? 1 : 2;
        const [lx, lz] = rot(-4 + lean, -3 + Math.floor(lean * 0.6));
        connect(prevLx, prevLy, prevLz, lx, y, lz, A.cherry_log);
        if (y >= 0 && y <= 2) put(lx - 1, y, lz, A.cherry_log);
        prevLx = lx; prevLy = y; prevLz = lz;
      }
      const [cx, cz] = rot(-2, -2);
      // Flat-bottomed layered stepped pink blossom cloud canopies
      for (const [ox, oz, oy, rad] of [[0, 0, 7, 3.8], [3, 1, 6, 2.8], [-2, 2, 7, 2.6]]) {
        const lim = Math.ceil(rad);
        for (let dy = 0; dy <= 2; dy++) for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
          const rr = dy === 0 ? rad : dy === 1 ? rad * 0.85 : rad * 0.55;
          if (dx * dx + dz * dz > rr * rr + 0.6) continue;
          put(cx + ox + dx, oy + dy, cz + oz + dz, A.cherry_leaves_o);
        }
      }
      for (const [dx, dz] of [[3, 1], [1, 3], [-1, 2], [2, -2], [4, 0]]) {
        const len = 2 + Math.floor(h(dx, dz, 11) * 3);
        for (let k = 1; k <= len; k++) put(cx + dx, 6 - k, cz + dz, k === len ? A.cherry_leaves : A.cherry_leaves_o);
      }
      break;
    }
    case 'shroom_grove': {
      // Fairytale Giant Spotted Mushroom Clusters towering above the Monza dark-oak canopy (exact Image 9!)
      const spotT = A.tc_white ?? A.calcite ?? A.mush_stem;
      // Lush mossy dark-forest mound base
      for (let x = -9; x <= 9; x++) for (let z = -9; z <= 9; z++) {
        const d2 = x * x + z * z;
        if (d2 > 82) continue;
        put(x, -2, z, A.dirt);
        put(x, -1, z, A.mossycobble);
        if (d2 <= 68) put(x, 0, z, h(x, z, 2) < 0.74 ? A.moss : A.mossycobble);
      }
      // Reusable fairytale giant mushroom sculptor: graceful flared pale stem + smooth dome-curved cap with crisp white spots!
      const buildMushroom = (ox, oz, H, capR, capH, isRed, leanX = 0, leanZ = 0) => {
        // Graceful pale stem with subtle root flare and 100% face-connected gentle organic curve
        let prevSx = ox, prevSz = oz, prevSy = -2;
        for (let y = -2; y <= H; y++) {
          const fy = Math.max(0, y) / Math.max(1, H);
          const sx = ox + Math.round(leanX * Math.sin(fy * Math.PI * 0.65));
          const sz = oz + Math.round(leanZ * Math.sin(fy * Math.PI * 0.65));
          connect(prevSx, prevSy, prevSz, sx, y, sz, A.mush_stem);
          prevSx = sx; prevSy = y; prevSz = sz;
          const sr = (y <= 1 && capR >= 6) ? 2.1 : (capR >= 6 ? 1.35 : capR >= 4 ? 1.05 : 0.75);
          const lim = Math.ceil(sr);
          for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
            if (dx * dx + dz * dz > sr * sr + 0.15) continue;
            put(sx + dx, y, sz + dz, A.mush_stem);
          }
        }
        const cx = ox + Math.round(leanX * Math.sin(Math.PI * 0.65));
        const cz = oz + Math.round(leanZ * Math.sin(Math.PI * 0.65));
        // Pale gill underside + warm natural shroomlight glow tucked around the stem apex (100% face-connected!)
        const gillR = Math.max(2, Math.floor(capR) - 2);
        for (let dx = -gillR; dx <= gillR; dx++) for (let dz = -gillR; dz <= gillR; dz++) {
          const d2 = dx * dx + dz * dz;
          if (d2 < 1 || d2 > gillR * gillR) continue;
          const radial = Math.abs(dx) === 0 || Math.abs(dz) === 0 || Math.abs(Math.abs(dx) - Math.abs(dz)) <= 1;
          put(cx + dx, H, cz + dz, (d2 <= 9 && (Math.abs(dx) + Math.abs(dz)) % 3 === 0) ? A.shroomlight : (radial ? A.mush_stem : A.calcite ?? A.mush_stem));
        }
        // Smooth dome-curved cap shell (parabolic umbrella dome, crisp wide silhouette like Image 9!)
        for (let dy = 0; dy <= capH; dy++) {
          const t = dy / Math.max(1, capH);
          // Smooth hemispherical-umbrella curve: full width at rim, gently rounding to crown
          const rr = capR * Math.sqrt(Math.max(0, 1 - t * t * 0.92));
          const innerR = dy === 0 ? Math.max(0, rr - 1.55) : Math.max(0, rr - 1.45);
          const lim = Math.ceil(rr + 0.5);
          for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
            const dist = Math.hypot(dx, dz);
            if (dist > rr + 0.25) continue;
            if (dy < capH && dist < innerR) continue;
            let tile = isRed ? A.mush_red : A.mush_brown;
            if (isRed) {
              // Crisp intentional white polka-dot spots distributed evenly across the bright-red dome (exact Image 9!)
              const ang = Math.atan2(dz, dx);
              const spotRing1 = dy === 1 && Math.abs(dist - rr + 0.5) < 1.2 && (((Math.round(((ang + Math.PI) / (Math.PI * 2)) * 8) * 1.0 - ((ang + Math.PI) / (Math.PI * 2)) * 8) ** 2) < 0.035);
              const spotRing2 = dy === Math.min(capH - 1, 2) && Math.abs(dist - rr + 0.5) < 1.2 && (((Math.round((((ang + Math.PI + 0.4) / (Math.PI * 2)) * 6)) - (((ang + Math.PI + 0.4) / (Math.PI * 2)) * 6)) ** 2) < 0.045);
              const spotRing3 = dy === Math.max(2, capH - 1) && dist >= 1.5 && dist <= 3.2 && ((Math.abs(dx) === 2 && dz === 0) || (dx === 0 && Math.abs(dz) === 2));
              const spotCrown = dy === capH && dx === 0 && dz === 0 && capR >= 5;
              if (spotRing1 || spotRing2 || spotRing3 || spotCrown) tile = spotT;
            }
            put(cx + dx, H + dy, cz + dz, tile);
          }
        }
      };
      // Hero towering giant red spotted mushroom (varied organically by sv.scY / sv.scXZ!)
      const heroH = Hsc(17 + Math.floor(st.r * 5));
      const capS = Math.max(0.82, Math.min(1.12, sv.scXZ));
      buildMushroom(0, 0, heroH, 7.2 * capS, 5, true, st.dir ? 1 : -1, 0);
      buildMushroom(Math.round(6 * sv.sx), Math.round(4 * sv.sz), Math.floor(heroH * 0.66), 4.5 * capS, 3, true, 1, 1);
      buildMushroom(Math.round(-5 * sv.sx), Math.round(6 * sv.sz), Math.floor(heroH * 0.52), 3.6 * capS, 3, true, -1, 1);
      buildMushroom(Math.round(-6 * sv.sx), Math.round(-4 * sv.sz), Math.floor(heroH * 0.60), 5.2 * capS, 3, false, -1, -1);
      buildMushroom(Math.round(5 * sv.sx), Math.round(-6 * sv.sz), Math.floor(heroH * 0.42), 3.7 * capS, 2, false, 1, -1);
      break;
    }
    case 'hoodoo': {
      // Sculpted horizontally-banded stepped terracotta canyon outcrop & twin flat-topped mesa fins (Image 3!)
      const H = Hsc(16 + Math.floor(st.r * 6));
      const bands = [A.tc_brown, A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_orange, A.tc_red, A.tc_brown];
      // Broad sloped terraced canyon talus pedestal with per-structure asymmetric proportions
      const peaks = [
        [0, 0, 9.4 * sv.sx, 7.8 * sv.sz, H],
        [Math.round(5.6 * sv.sx), Math.round(-2.2 * sv.sz), 5.8 * sv.sx, 5.0 * sv.sz, Math.floor(H * 0.72)],
        [Math.round(-5.4 * sv.sx), Math.round(2.4 * sv.sz), 5.2 * sv.sx, 4.5 * sv.sz, Math.floor(H * 0.62)],
      ];
      for (let a = -13; a <= 13; a++) for (let b = -11; b <= 11; b++) {
        let topH = -99;
        for (const [cx, cz, rx, rz, ph] of peaks) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          const contour = 1 + 0.12 * Math.sin(ang * 3 + sv.phase) + 0.06 * Math.cos(ang * 5 - sv.phase * 0.6);
          const dist = Math.hypot(dx / (rx * contour), dz / (rz * contour));
          if (dist > 1.0) continue;
          // Graceful concave-sloped lower talus stepping smoothly into a broad terraced mesa capstone
          const hVal = dist < 0.28 ? ph : Math.floor(ph * Math.pow(1 - (dist - 0.28) / 0.72, 0.82));
          if (hVal > topH) topH = hVal;
        }
        if (topH < -2) continue;
        const [px, pz] = rot(a, b);
        for (let y = -10; y <= topH; y++) {
          const bt = bands[((Math.floor((y + 12) / 2) % bands.length) + bands.length) % bands.length];
          const isCap = y === topH && topH >= 2 && h(a, b, 5) < 0.32;
          put(px, y, pz, isCap ? A.red_sand : bt);
        }
      }
      break;
    }
    case 'ice_arch': {
      // Natural fractured crystalline blue-ice & stone mountain/glacier arch with hanging icicles & snow crest (zero sea_lantern!)
      const isPeaks = world.st === 'peaks';
      const span = 7 + Math.floor(st.r * 3), H = 11 + Math.floor(st.r * 5);
      for (let a = -span; a <= span; a++) {
        const archY = Math.round(H * Math.cos((a / (span + 1)) * (Math.PI * 0.5)) + (h(a, 1, 4) - 0.5) * 1.4);
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -4 : Math.max(archY - 3, 4);
        for (let y = yMin; y <= archY + 1; y++) {
          for (let b = -1; b <= 1; b++) {
            if (Math.abs(b) === 1 && !pillar && h(a, y, b) < 0.32) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b);
            const t = y > archY ? A.snow
              : isPeaks && pillar && y < 4 && v < 0.65 ? A.stone
              : v < 0.45 ? A.blue_ice : v < 0.85 ? A.packed_ice : A.ice;
            put(px, y, pz, t);
          }
        }
        // Hanging natural crystal icicle stalactites under the arch vault
        if (!pillar && Math.abs(a) % 2 === 1) {
          const [ix, iz] = rot(a, 0);
          const ilen = 1 + Math.floor(h(a, 5, 1) * 3);
          for (let k = 1; k <= ilen; k++) put(ix, yMin - k, iz, k === ilen ? A.ice : A.blue_ice);
        }
      }
      break;
    }
    case 'basalt_cluster': {
      // Colossal hexagonal basalt column formation with glowing volcanic magma vents
      const blkT = A.blackstone ?? A.basalt;
      const magT = A.magma ?? A.glowstone;
      for (let k = 0; k < 12; k++) {
        const bx = Math.round((h(k, 1, 7) - 0.5) * 11), bz = Math.round((h(k, 2, 7) - 0.5) * 11);
        const bh = 6 + Math.floor(h(k, 3, 7) * 15);
        const rad = h(k, 4, 7) < 0.55 ? 1 : 0;
        for (let y = -4; y <= bh; y++) for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > rad) continue;
          const v = h(bx + dx, y, bz + dz);
          put(bx + dx, y, bz + dz, y === bh ? A.basalt_top : y <= 1 && v < 0.18 ? magT : v < 0.25 ? blkT : A.basalt);
        }
      }
      // Natural glowing magma & lava fissure at the heart of the columns
      for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
        put(dx, 0, dz, (dx === 0 && dz === 0) ? A.lava : magT);
      }
      break;
    }
    case 'fossil': {
      // Ancient weathered canyon/desert ribcage fossil grounded on a deep sand/stone mound skirt (never floats!)
      const boneT = A.calcite ?? A.silver_sand;
      const isBad = world.st === 'badlands';
      const baseTop = isBad ? A.red_sand : A.desert_sand;
      const baseSub = isBad ? A.tc_orange : A.sandstone;
      const L = 5 + Math.floor(st.r * 4);
      // Solid grounded foundation skirt extending deeply into sloped dunes / canyon flanks
      for (let a = -L - 1; a <= L + 1; a++) for (let b = -4; b <= 4; b++) {
        const edge = Math.abs(a) === L + 1 || Math.abs(b) === 4;
        for (let y = -6; y <= -1; y++) {
          if (edge && y >= -1) continue;
          const [px, pz] = rot(a, b);
          put(px, y, pz, y === -1 ? baseTop : baseSub);
        }
      }
      for (let a = -L; a <= L; a++) {
        const [px, pz] = rot(a, 0);
        put(px, 0, pz, boneT);
        if ((a & 1) === 0) put(px, 1, pz, boneT);
      }
      for (let a = -L + 1; a < L; a += 2) {
        const scale = 1 - Math.abs(a) / (L + 4);
        const maxB = Math.max(2, Math.round(4 * scale));
        for (const s of [-1, 1]) {
          let [prx, prz] = rot(a, 0), pry = 0;
          for (let b = 1; b <= maxB; b++) {
            const ry = b <= 2 ? b : maxB + 1 - Math.floor((b - 2) * 0.5);
            const [px, pz] = rot(a, s * b);
            connect(prx, pry, prz, px, ry, pz, boneT);
            prx = px; pry = ry; prz = pz;
            if (b === maxB) {
              put(px, ry + 1, pz, boneT);
              const [ix, iz] = rot(a, s * (b - 1));
              connect(px, ry + 1, pz, ix, ry + 2, iz, boneT);
            }
          }
        }
      }
      break;
    }
    case 'reef': {
      // Lush, intricate branching multi-color coral garden with staghorn coral trees & brain-coral mounds (exact Image 5!)
      const cs = [A.coral_blue, A.coral_pink, A.coral_purple, A.coral_yellow, A.coral_red ?? A.coral_pink];
      const maxSubY = world.st === 'shore' ? Math.floor(world.water) - st.y - 3 : 99;
      const putR = (rx, ry, rz, rt) => { if (ry <= maxSubY) put(rx, ry, rz, rt); };
      // Sculpted sandy/coral-stone terraced reef shelf with 5 rounded multi-color coral domes
      const mounds = [
        [0, 0, 4.2 * sv.scXZ, 0], [Math.round(6 * sv.sx), Math.round(3 * sv.sz), 3.4 * sv.scXZ, 1],
        [Math.round(-6 * sv.sx), Math.round(2 * sv.sz), 3.5 * sv.scXZ, 2], [Math.round(2 * sv.sx), Math.round(-6 * sv.sz), 3.2 * sv.scXZ, 3],
        [Math.round(-5 * sv.sx), Math.round(-5 * sv.sz), 3.0 * sv.scXZ, 4],
      ];
      for (let mi = 0; mi < mounds.length; mi++) {
        const [mx, mz, R, ci0] = mounds[mi];
        const ci = (ci0 + Math.floor(st.r * 5)) % 5;
        const ct = cs[ci], ct2 = cs[(ci + 1) % 5];
        const lim = Math.ceil(R + 1);
        for (let y = -2; y <= Math.ceil(R); y++) for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          const d2 = x * x + z * z + (y * 1.45) ** 2;
          if (d2 > R * R + h(mx + x, mz + z, y) * 1.8) continue;
          putR(mx + x, y, mz + z, h(x, y, z + mi) < 0.24 ? ct2 : ct);
        }
      }
      // 11 intricate branching staghorn coral trees forking gracefully upward & outward (exact Image 5 antlers!)
      const branchDirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]];
      for (let k = 0; k < 11; k++) {
        const ang = (k / 11) * Math.PI * 2 + sv.phase;
        const dist = (k < 3 ? 2.5 + k * 1.2 : 5.5 + h(k, 1, 19) * 5.0) * sv.scXZ;
        const bx = Math.round(Math.cos(ang) * dist), bz = Math.round(Math.sin(ang) * dist);
        const ct = cs[(k + Math.floor(st.r * 5)) % 5];
        const ctAccent = cs[(k + 2 + Math.floor(st.r * 5)) % 5];
        const stemH = 2 + Math.floor(h(k, 2, 19) * 3);
        for (let y = -1; y <= stemH; y++) putR(bx, y, bz, ct);
        const nArms = 3 + (k % 2);
        for (let a = 0; a < nArms; a++) {
          const [dx, dz] = branchDirs[(k * 3 + a * 2) % branchDirs.length];
          const armH = 3 + Math.floor(h(k, a, 23) * 4);
          let cx = bx, cz = bz, cy = stemH;
          for (let s = 1; s <= armH; s++) {
            const nx = (s === 1 || s === 3) ? cx + dx : cx;
            const nz = (s === 1 || s === 3) ? cz + dz : cz;
            const ny = cy + (s === 1 ? 0 : 1);
            const bt = (s === armH && h(k, a, 27) < 0.35) ? ctAccent : ct;
            // Face-connected orthogonal bridge along every coral antler step!
            if (nx !== cx) putR(nx, cy, cz, bt);
            if (nz !== cz) putR(nx, cy, nz, bt);
            putR(nx, ny, nz, bt);
            cx = nx; cy = ny; cz = nz;
            if (s === 2 && armH >= 5) {
              putR(cx - dz, cy, cz, ct);
              putR(cx - dz, cy, cz + dx, ct);
              putR(cx - dz, cy + 1, cz + dx, ct);
            }
          }
          if (a === 0 && A.sea_pickle != null && h(k, a, 31) < 0.55) putR(cx, cy + 1, cz, A.sea_pickle);
        }
      }
      if (A.bubbles != null && world.st !== 'shore') {
        for (const [bx, bz] of [[0, 0], [5, -3], [-4, 4]]) {
          for (let y = 3; y <= 9; y++) put(bx, y, bz, A.bubbles);
        }
      }
      break;
    }
    case 'iceberg': {
      // Broad, low-profile terraced snow-blanketed glacial shelf / tabular floe (Image 12 — ZERO skinny spikes!)
      const H = Hsc(9 + Math.floor(st.r * 4));
      const lobes = [
        [0, 0, 11.4 * sv.sx, 9.0 * sv.sz, H],
        [Math.round(6.0 * sv.sx), Math.round(2.0 * sv.sz), 6.8 * sv.sx, 5.6 * sv.sz, Math.floor(H * 0.68)],
        [Math.round(-5.6 * sv.sx), Math.round(-2.0 * sv.sz), 6.2 * sv.sx, 5.2 * sv.sz, Math.floor(H * 0.58)],
      ];
      for (let a = -14; a <= 14; a++) for (let b = -11; b <= 11; b++) {
        let topH = -99;
        for (const [cx, cz, rx, rz, ph] of lobes) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          const facet = 1 + 0.13 * Math.cos(ang * 4 + sv.phase);
          const dist = Math.hypot(dx / (rx * facet), dz / (rz * facet));
          if (dist > 1.0) continue;
          // Broad flat-topped stepped glacial plateau sloping gently to water/snow
          const hVal = dist < 0.38 ? ph : Math.floor(ph * Math.pow(1 - (dist - 0.38) / 0.62, 0.85));
          if (hVal > topH) topH = hVal;
        }
        if (topH < -2) continue;
        const [px, pz] = rot(a, b);
        for (let y = -8; y <= topH; y++) {
          const v = h(a, y, b);
          const t = y >= topH - 1 ? A.snow
            : v < 0.34 ? A.blue_ice
            : v < 0.88 ? A.packed_ice : A.ice;
          put(px, y, pz, t);
        }
      }
      break;
    }
    case 'soul_fossil': {
      // Giant ancient calcified ribcage fossil resting in soul soil with raw natural soul_fire (zero soul_lantern, zero crafted braziers!)
      const boneT = A.calcite ?? A.silver_sand;
      const soulS = A.soul_soil ?? A.basalt;
      const soulF = A.soul_fire;
      const L = 10;
      for (let a = -L; a <= L; a++) {
        const [px, pz] = rot(a, 0);
        put(px, -1, pz, soulS);
        put(px, 0, pz, boneT); put(px, 1, pz, boneT);
        if (Math.abs(a) % 2 === 0) put(px, 2, pz, boneT);
        if ((a & 1) === 0) {
          const ribScale = 1 - Math.abs(a) / (L + 6);
          const maxK = Math.max(3, Math.round(5 * ribScale));
          for (const s of [-1, 1]) {
            for (let k = 1; k <= maxK; k++) {
              const [rx, rz] = rot(a, s * k);
              const ry = k <= 2 ? k + 1 : 4 + (k - 2);
              put(rx, ry, rz, boneT);
              if (k === maxK) {
                for (let up = 1; up <= 3; up++) put(rx, ry + up, rz, boneT);
                const [inX, inZ] = rot(a, s * (k - 1));
                put(inX, ry + 4, inZ, boneT);
              }
            }
          }
        }
      }
      // Raw natural soul-soil pockets with flickering wild cyan soul fire around the buried bones
      for (let i = 0; i < 10; i++) {
        const fa = Math.round((h(i, 1, 17) - 0.5) * (L * 2 + 2));
        const fb = (i & 1 ? 1 : -1) * (3 + Math.floor(h(i, 2, 17) * 3));
        const [fx, fz] = rot(fa, fb);
        put(fx, -1, fz, soulS); put(fx, 0, fz, soulS);
        if (soulF != null) put(fx, 1, fz, soulF);
      }
      break;
    }
    case 'lavaspire': {
      // Monumental broad-based stepped volcanic Nether crag with magma veins & sweeping twin lavafalls (Image 6!)
      const blkT = A.blackstone ?? A.basalt;
      const magT = A.magma ?? A.glowstone;
      const H = 24 + Math.floor(st.r * 14);
      const baseRx = 9.0, baseRz = 7.8;
      // Broad stepped terraced volcanic blackstone/netherrack crag (NOT a skinny needle!)
      for (let a = -10; a <= 10; a++) for (let b = -9; b <= 9; b++) {
        const ang = Math.atan2(b, a);
        const rib = 1 + 0.14 * Math.cos(ang * 4 + st.r * 6.28);
        const dist = Math.hypot(a / (baseRx * rib), b / (baseRz * rib));
        if (dist > 1.0) continue;
        const topH = Math.floor(H * Math.pow(1 - dist, 0.86));
        const [px, pz] = rot(a, b);
        for (let y = -4; y <= topH; y++) {
          const v = h(a, y, b);
          const t = y < 5 && v < 0.62 ? blkT
            : v < 0.08 ? A.glowstone
            : v < 0.22 ? magT
            : v < 0.42 ? A.basalt : A.netherrack;
          put(px, y, pz, t);
        }
      }
      // Glowing molten caldera lip + twin sweeping pouring lavafalls cascading down opposite flanks!
      for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) put(x, H, z, (x === 0 && z === 0) ? A.lava : A.glowstone);
      const top = Math.floor(H * 0.72), side = 5;
      for (const dirS of [1, -1]) {
        // Projecting volcanic spout overhang
        for (let k = 1; k <= side; k++) {
          const [sx, sz] = rot(0, dirS * k);
          put(sx, top, sz, blkT);
          put(sx, top + 1, sz, A.lava);
        }
        const [fx, fz] = rot(0, dirS * (side + 1));
        for (let y = top + 1; y >= -1; y--) {
          put(fx, y, fz, A.lava);
          if (y < top - 4) {
            const [fx2, fz2] = rot(1, dirS * (side + 1));
            put(fx2, y, fz2, A.lava);
          }
        }
        const [px, pz] = rot(0, dirS * (side + 2));
        for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
          const rim = Math.abs(x) === 2 || Math.abs(z) === 2;
          put(px + x, -1, pz + z, rim ? magT : A.lava);
        }
      }
      break;
    }
    case 'obsidian_spire': {
      // Jagged volcanic obsidian & basalt magma peak
      const magT = A.magma ?? A.glowstone;
      const H = 22 + Math.floor(st.r * 18);
      for (let y = -3; y <= H; y++) {
        const rad = Math.max(0, Math.round((1 - y / (H + 2)) * 3.8));
        for (let x = -rad; x <= rad; x++) for (let z = -rad; z <= rad; z++) {
          if (x * x + z * z > rad * rad + 0.7) continue;
          const v = h(x, y, z);
          put(x, y, z, v < 0.08 ? magT : v < 0.14 ? A.glowstone : v < 0.34 ? A.basalt : A.obsidian);
        }
      }
      put(0, H + 1, 0, magT);
      break;
    }
    case 'dripstone_cluster': {
      // Colossal chaotic jagged stalagmite & dripstone spire cathedral (zero lanterns!)
      const dripT = A.dripstone ?? A.tc_brown, tuffT = A.tuff ?? A.stone, deepT = A.deepslate ?? A.stone;
      const tipT = A.pointed_dripstone_up ?? dripT;
      for (let x = -8; x <= 8; x++) for (let z = -8; z <= 8; z++) {
        const d2 = x * x + z * z;
        if (d2 > 64) continue;
        if (d2 <= 22) {
          put(x, -1, z, deepT);
          put(x, 0, z, d2 <= 12 ? A.water : (h(x, z, 19) < 0.55 ? dripT : tuffT));
        } else if (h(x, z, 20) < 0.72) {
          put(x, 0, z, h(x, z, 21) < 0.55 ? dripT : tuffT);
        }
      }
      // Colossal asymmetric central dripstone cathedral column (28-35m tall)
      const colH = 28 + Math.floor(st.r * 7);
      for (let y = -2; y <= colH; y++) {
        const f = Math.abs((y / colH) - 0.5) * 2;
        const rad = f > 0.70 ? 3 : f > 0.40 ? 2 : f > 0.14 ? 1 : 0;
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > rad + (f > 0.85 ? 1 : 0)) continue;
          const v = h(dx, y, dz);
          put(dx, y, dz, (y <= 1 && v < 0.35) ? tuffT : v < 0.82 ? dripT : A.tc_brown);
        }
      }
      // Chaotic cluster of 14 jagged stalagmite spires with pointed dripstone tips
      for (let k = 0; k < 14; k++) {
        const ang = (k / 14) * Math.PI * 2 + st.r * 2.5 + (h(k, 2, 14) - 0.5) * 0.4;
        const dist = 3.2 + h(k, 1, 14) * 5.2;
        const sx = Math.round(Math.cos(ang) * dist), sz = Math.round(Math.sin(ang) * dist);
        const sh = 7 + Math.floor(Math.pow(h(k, 3, 14), 1.1) * 20);
        for (let y = -2; y <= sh; y++) {
          const rad = y < sh * 0.25 ? 2 : y < sh * 0.62 ? 1 : 0;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (Math.abs(dx) + Math.abs(dz) > rad) continue;
            const v = h(sx + dx, y, sz + dz);
            const tile = (y <= 0 && v < 0.38) ? tuffT : v < 0.82 ? dripT : A.tc_brown;
            put(sx + dx, y, sz + dz, tile);
          }
        }
        put(sx, sh + 1, sz, tipT);
      }
      // Natural mineral glow tucked inside crevices
      put(4, 1, -3, A.shroomlight); put(-4, 1, 3, A.shroomlight);
      break;
    }
    case 'magma_fissure': {
      // Raw volcanic chasm cleft with jagged dripstone fangs & pouring lavafall
      const dripT = A.dripstone ?? A.tc_brown, deepT = A.deepslate ?? A.basalt, tuffT = A.tuff ?? A.stone;
      const magT = A.magma ?? A.glowstone;
      const L = 8;
      for (let a = -L; a <= L; a++) {
        for (let b = -4; b <= 4; b++) {
          const [px, pz] = rot(a, b);
          if (Math.abs(b) <= 1) {
            put(px, -2, pz, A.obsidian);
            put(px, -1, pz, A.lava);
            put(px, 0, pz, A.lava);
          } else {
            const ledge = 1 + Math.floor(h(a, b, 31) * 4);
            for (let y = -2; y <= ledge; y++) {
              const v = h(a, y, b);
              const t = v < 0.14 ? magT : v < 0.48 ? dripT : v < 0.78 ? A.basalt : tuffT;
              put(px, y, pz, t);
            }
          }
        }
      }
      for (const sa of [-4, 4]) {
        const [fx, fz] = rot(sa, -3);
        const fh = 12 + Math.floor(h(sa, 3, 33) * 10);
        for (let y = 0; y <= fh; y++) {
          const rad = y < fh * 0.35 ? 2 : y < fh * 0.7 ? 1 : 0;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (Math.abs(dx) + Math.abs(dz) > rad) continue;
            put(fx + dx, y, fz + dz, y < 2 ? A.basalt : dripT);
          }
        }
      }
      for (let a = -1; a <= 1; a++) {
        const [sx, sz] = rot(a, -4);
        const [lx, lz] = rot(a, -3);
        for (let y = -1; y <= 20; y++) {
          put(sx, y, sz, y % 5 === 0 ? A.obsidian : deepT);
          if (y <= 18 && (a === 0 || y < 14)) put(lx, y, lz, A.lava);
        }
      }
      break;
    }
    case 'amethyst_geode': {
      // Giant natural split-open basalt/calcite/amethyst crystal geode (zero soul_lantern!)
      const ameT = A.amethyst ?? A.coral_purple, cluT = A.amethyst_cluster ?? ameT, calT = A.calcite ?? A.tc_white, deepT = A.deepslate ?? A.basalt;
      const R = 8;
      for (let y = -2; y <= R * 2 - 1; y++) {
        const cy = y - R + 1;
        for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
          const d = Math.hypot(x, cy, z);
          if (d > R + 0.45 || d < R - 2.8) continue;
          const [rx, rz] = rot(x, z);
          if (rx > 1 && cy > -3) continue;
          if (d > R - 0.95) put(rx, y, rz, h(x, y, z) < 0.62 ? A.basalt : A.obsidian);
          else if (d > R - 1.85) put(rx, y, rz, calT);
          else put(rx, y, rz, (d < R - 2.35 && h(x, y, z) < 0.30) ? cluT : ameT);
        }
      }
      for (const [cx, cz, ch] of [[0, 0, 7], [-2, 1, 6], [1, -2, 5], [-3, -2, 6], [-1, 3, 5], [-4, 0, 8]]) {
        const [rx, rz] = rot(cx, cz);
        for (let y = 1; y <= ch; y++) put(rx, y, rz, y === ch ? cluT : ameT);
      }
      for (let a = 1; a <= 5; a++) for (let b = -3; b <= 3; b++) {
        const [rx, rz] = rot(a, b);
        put(rx, -1, rz, deepT);
        if (Math.abs(b) <= 2 && a <= 4) put(rx, 0, rz, A.water);
      }
      put(0, 1, 0, A.shroomlight);
      break;
    }
    case 'lush_waterfall': {
      // Soaring 22-32m dark-stone & mossy-clay cavern cliff waterfall with reflective plunge pool & dense golden glow-berry curtains (Ref 4!)
      const deepT = A.deepslate ?? A.stone, tuffT = A.tuff ?? A.stone, azaT = A.azalea_leaves ?? A.moss;
      const gbT = A.glow_berries ?? A.vine;
      const H = 22 + Math.floor(st.r * 10), W = 9;
      // Tall curved shadowed stone & mossy-clay cliff wall with staggered terraces and sweeping upper overhang balcony
      for (let y = -8; y <= H; y++) {
        const fy = Math.max(0, y) / H;
        const stepDepth = Math.round(7.0 - fy * 2.5);
        const overhang = y >= H - 3 ? Math.round(3.4 * ((y - (H - 4)) / 4)) : 0;
        const halfW = Math.round(W * (1 - fy * 0.16));
        for (let a = -halfW; a <= halfW; a++) {
          const curveB = Math.round((a * a) / (W * 2.8));
          const frontB = Math.min(4, 1 - curveB + overhang);
          for (let b = -stepDepth; b <= frontB; b++) {
            const [px, pz] = rot(a, b);
            const v = h(a, y, b);
            const isTop = y === H || (y >= H - 1 && b >= frontB - 1);
            const terrace = (y > 2 && y % 6 === 0) && b >= frontB - 1;
            const t = isTop ? (v < 0.52 ? azaT : A.moss)
              : terrace ? (v < 0.42 ? azaT : A.moss)
              : y <= 3 ? (v < 0.48 ? A.clay : v < 0.78 ? A.moss : deepT)
              : v < 0.24 ? A.moss : v < 0.56 ? A.stone : v < 0.80 ? tuffT : deepT;
            put(px, y, pz, t);
          }
        }
      }
      // Flowering azalea canopies perched along the upper mossy overhang & staggered mid-cliff shelves
      for (const [ta, tb, ty] of [[-6, 0, H + 1], [6, 0, H + 1], [-7, 1, 7], [7, 1, 13], [-5, 1, 16]]) {
        const [tx, tz] = rot(ta, tb);
        if (ty > H) {
          for (let y = H; y <= H + 3; y++) put(tx, y, tz, A.tree);
        }
        const R = ty > H ? 3 : 2;
        for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) for (let dy = 0; dy <= 2; dy++) {
          if (dx * dx + dz * dz + dy * dy * 1.4 > (R === 3 ? 9 : 4)) continue;
          put(tx + dx, (ty > H ? H + 3 : ty) + dy, tz + dz, h(dx + ta, dy, dz + tb) < 0.72 ? azaT : A.moss);
        }
      }
      // Rich, long, staggered curtains of golden glow-berry vines draping down from the soaring mossy overhang!
      for (let ga = -W + 1; ga <= W - 1; ga++) {
        if (Math.abs(ga) <= 1) continue;
        const curveB = Math.round((ga * ga) / (W * 2.8));
        for (let layer = 0; layer < 2; layer++) {
          if (h(ga, layer, 17) > 0.78) continue;
          const [vx, vz] = rot(ga, Math.min(4, 3 - curveB + layer));
          const vlen = 6 + Math.floor(h(ga, layer + 3, 19) * 11);
          for (let k = 1; k <= vlen; k++) {
            if (H - 2 - k <= 2) break;
            put(vx, H - 2 - k, vz, gbT);
          }
        }
      }
      // Broad 3-block-wide turquoise waterfall plunging dramatically from the high overhang into a deep reflective pool
      for (let y = -1; y <= H; y++) {
        for (let a = -1; a <= 1; a++) {
          const [wx, wz] = rot(a, y >= H - 2 ? 2 : 2);
          put(wx, y, wz, A.water);
          if (y === H) {
            const [wx0, wz0] = rot(a, 1);
            put(wx0, y, wz0, A.water);
          }
        }
      }
      // Wide, deep reflective turquoise & clay plunge basin ringed with mossy steps & flowering azaleas
      for (let a = -8; a <= 8; a++) for (let b = 0; b <= 8; b++) {
        const d2 = (a * a) / 48 + ((b - 4.0) * (b - 4.0)) / 18;
        if (d2 > 1.15) continue;
        const [px, pz] = rot(a, b);
        put(px, -4, pz, deepT);
        put(px, -3, pz, A.stone);
        put(px, -2, pz, d2 <= 0.62 ? A.clay : A.moss);
        put(px, -1, pz, d2 <= 0.62 ? A.water : A.clay);
        put(px, 0, pz, d2 <= 0.68 ? A.water : (h(a, b, 4) < 0.58 ? A.moss : A.clay));
        if (d2 > 0.72 && d2 < 1.06 && h(a, b, 9) < 0.28) put(px, 1, pz, azaT);
      }
      // Warm hidden natural glow beneath the reflective turquoise plunge pool & behind upper waterfall lip
      const [gx, gz] = rot(0, 3);
      put(gx, -2, gz, A.shroomlight);
      const [gx2, gz2] = rot(-3, 4);
      put(gx2, -2, gz2, A.shroomlight);
      const [ux, uz] = rot(0, 1);
      put(ux, H - 3, uz, A.shroomlight);
      break;
    }
    case 'lush_grotto': {
      // Soaring 16-22m terraced Lush Cave waterfall alcove: shadowed stone/clay terraces, reflective pool & long golden glow-berry curtains (Ref 4!)
      const deepT = A.deepslate ?? A.stone, tuffT = A.tuff ?? A.stone, azaT = A.azalea_leaves ?? A.moss, gbT = A.glow_berries ?? A.vine;
      const H = 16 + Math.floor(st.r * 6);
      // Deeply grounded smooth stepped stone/clay/moss amphitheater cradling a deep reflective turquoise spring
      for (let a = -8; a <= 8; a++) for (let b = -7; b <= 7; b++) {
        const r2 = (a * a) / 64 + (b * b) / 49;
        if (r2 > 1.05) continue;
        const [px, pz] = rot(a, b);
        const backness = (-b + 6) / 13;
        const rimCurve = Math.max(0, 1 - r2);
        const terraceH = Math.max(0, Math.round(backness * 7.5 * Math.pow(rimCurve, 0.35)));
        const isPool = b >= 0 && b <= 5 && Math.abs(a) <= 4 && (a * a) / 20 + ((b - 2.6) * (b - 2.6)) / 8 <= 1.0;
        if (isPool) {
          put(px, -4, pz, deepT);
          put(px, -3, pz, A.stone);
          put(px, -2, pz, h(a, b, 3) < 0.72 ? A.clay : A.moss);
          put(px, -1, pz, A.water);
          put(px, 0, pz, A.water);
          continue;
        }
        for (let y = -6; y <= terraceH; y++) {
          const v = h(a, y, b);
          const isTop = y === terraceH;
          const t = isTop ? (v < 0.62 ? A.moss : v < 0.84 ? A.clay : A.stone)
            : y === terraceH - 1 && v < 0.34 ? A.clay
            : y <= -2 ? deepT : v < 0.56 ? A.stone : tuffT;
          put(px, y, pz, t);
        }
        if (!isPool && terraceH <= 4 && r2 < 0.88 && h(a, b, 11) < 0.22) {
          put(px, terraceH + 1, pz, azaT);
          if (h(a, b, 12) < 0.52) put(px, terraceH + 2, pz, azaT);
        }
      }
      // Soaring shadowed stone & mossy overhang grotto arch framing the back & pouring a clear cascade
      for (let a = -7; a <= 7; a++) {
        const curveZ = -6 + Math.round((a * a) / 14);
        const archH = Math.round(H - (a * a) / 18);
        for (let y = 2; y <= archH; y++) {
          const isCrown = y >= archH - 3;
          for (let b = curveZ - 1; b <= curveZ + (isCrown ? 5 : 1); b++) {
            if (!isCrown && b > curveZ + 1) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b);
            const t = y === archH ? (v < 0.52 ? azaT : A.moss)
              : isCrown && b >= curveZ + 2 ? (v < 0.65 ? A.moss : azaT)
              : v < 0.22 ? A.moss : v < 0.58 ? A.stone : v < 0.82 ? tuffT : deepT;
            put(px, y, pz, t);
          }
        }
        // Dense staggered golden glow-berry curtains draping 5-12m down from the high mossy overhang!
        for (let off = 2; off <= 5; off++) {
          if (h(a, off, 19) > 0.68) continue;
          const [vx, vz] = rot(a, curveZ + off);
          const vlen = 5 + Math.floor(h(a, off, 23) * 8);
          for (let k = 1; k <= vlen; k++) {
            if (archH - 3 - k <= 2) break;
            put(vx, archH - 3 - k, vz, gbT);
          }
        }
      }
      // Clear spring waterfall spilling from mid-alcove down into the reflective turquoise pool
      const [wfx, wfz] = rot(0, -4);
      for (let y = 0; y <= Math.min(12, H - 4); y++) put(wfx, y, wfz, A.water);
      // Warm hidden shroomlight glow beneath the reflective pool & high moss alcove
      const [gx1, gz1] = rot(0, 2);
      put(gx1, -2, gz1, A.shroomlight);
      const [gx2, gz2] = rot(-3, -3);
      put(gx2, 5, gz2, A.shroomlight);
      break;
    }
    case 'glacial_ridge': {
      // Wide, sweeping, lower-profile terraced snow-and-blue-ice glacial moraine outcrop (Image 14 & Image 12 — ZERO vertical pins!)
      const isPeaks = world.st === 'peaks';
      const L = Math.min(15, Math.max(9, Math.round((12 + Math.floor(st.r * 2)) * sv.sx)));
      const maxH = Hsc(10 + Math.floor(st.r * 5));
      const maxW = Math.min(10.5, 8.6 * sv.sz);
      for (let a = -L; a <= L; a++) {
        const envA = Math.pow(Math.max(0, 1 - Math.abs(a) / (L + 1)), 0.78);
        const ridgeH = Math.round(maxH * envA * (0.86 + 0.14 * Math.cos(a * 0.35 + sv.phase)));
        const halfW = Math.max(3, Math.round(maxW * (0.48 + 0.52 * envA)));
        for (let b = -halfW; b <= halfW; b++) {
          const envB = Math.max(0, 1 - Math.abs(b) / (halfW + 0.8));
          const colH = Math.floor(ridgeH * Math.pow(envB, 0.86));
          if (colH < -2) continue;
          const [px, pz] = rot(a, b);
          for (let y = -8; y <= colH; y++) {
            const v = h(a, y, b);
            const isSnow = y >= colH - 1 || (y >= colH - 2 && b >= 0);
            const t = isSnow ? A.snow
              : isPeaks && y < 4 && v < 0.76 ? (v < 0.38 ? (A.tuff ?? A.stone) : A.stone)
              : v < 0.38 ? A.blue_ice : v < 0.88 ? A.packed_ice : A.ice;
            put(px, y, pz, t);
          }
        }
      }
      break;
    }
    case 'mesa_arch': {
      // Sweeping monumental Utah-style layered terracotta natural canyon bridge with broad stepped shoulders (Image 3!)
      const span = 10 + Math.floor(st.r * 3), H = 14 + Math.floor(st.r * 5);
      const bands = [A.tc_brown, A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_orange, A.tc_red];
      for (let a = -span - 4; a <= span + 4; a++) {
        const absA = Math.abs(a);
        const norm = Math.min(1, absA / (span + 4.2));
        // Broad sloped abutments transitioning smoothly into a sweeping arch crest
        const archTop = Math.round(H * Math.pow(Math.cos(norm * (Math.PI * 0.47)), 0.85));
        const innerSpan = span - 2.5;
        const underArch = absA < innerSpan ? Math.round((H - 4.2) * Math.pow(Math.cos((absA / innerSpan) * (Math.PI * 0.5)), 0.78)) : -10;
        const yMin = absA < innerSpan ? Math.max(underArch, 4) : -10;
        // Flared broad stepped shoulders at the base, sleek sculptural ribbon across the span
        for (let y = yMin; y <= archTop; y++) {
          const fy = Math.max(0, y) / Math.max(1, H);
          const halfW = absA >= innerSpan ? Math.round(3.6 - fy * 1.4) : (y >= archTop - 2 ? 2 : 1);
          const bt = bands[((Math.floor((y + 10) / 2) % bands.length) + bands.length) % bands.length];
          for (let b = -halfW; b <= halfW; b++) {
            if (Math.abs(b) === halfW && halfW >= 2 && (Math.abs(a) + y) % 3 === 0 && absA < innerSpan) continue;
            const [px, pz] = rot(a, b);
            put(px, y, pz, y === archTop && h(a, b, 3) < 0.22 ? A.red_sand : bt);
          }
        }
      }
      break;
    }
    case 'bamboo_grove': {
      // Dense wild giant bamboo & mossy boulder thicket — 100% pure natural (zero pavilion, planks, bricks, or lanterns!)
      // Mossy limestone boulder mound & clear jungle rain spring
      for (let x = -6; x <= 6; x++) for (let z = -6; z <= 6; z++) {
        const d2 = x * x + z * z;
        if (d2 > 38) continue;
        put(x, -2, z, A.stone); put(x, -1, z, A.mossycobble);
        if (d2 <= 6) {
          put(x, 0, z, A.water);
        } else {
          const v = h(x, z, 4);
          put(x, 0, z, v < 0.58 ? A.moss : v < 0.82 ? A.mossycobble : A.grass);
        }
      }
      // Natural mossy boulder outcrops nestled inside the thicket
      for (const [bx, bz, bh] of [[-3, -2, 3], [4, -1, 4], [-1, 4, 3]]) {
        for (let y = 0; y <= bh; y++) for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > (y < bh ? 2 : 1)) continue;
          put(bx + dx, y, bz + dz, y === bh ? A.moss : h(bx + dx, y, bz + dz) < 0.6 ? A.mossycobble : A.stone);
        }
      }
      // 24 towering wild giant bamboo stalks with lush frond crowns
      for (let k = 0; k < 24; k++) {
        const ang = (k / 24) * Math.PI * 2 + st.r * 3;
        const dist = 2.6 + h(k, 1, 15) * 6.4;
        const bx = Math.round(Math.cos(ang) * dist), bz = Math.round(Math.sin(ang) * dist);
        const bh = 9 + Math.floor(h(k, 3, 15) * 13);
        for (let y = -1; y <= bh; y++) put(bx, y, bz, y % 3 === 0 ? A.moss : A.cactus);
        put(bx + 1, bh - 1, bz, A.jungleleaves_o);
        put(bx - 1, bh, bz, A.jungleleaves_o);
        put(bx, bh, bz + 1, A.jungleleaves_o);
        put(bx, bh + 1, bz, A.jungleleaves_o);
      }
      break;
    }
    case 'desert_oasis': {
      // Sculpted tall slender curving Oasis Palm Grove encircling a turquoise desert spring & lush grass rim (Image 4!)
      const R = 8;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        const ang = Math.atan2(z, x);
        const rimWave = 1 + 0.12 * Math.sin(ang * 3 + st.r * 6.28);
        const d = Math.hypot(x, z) / rimWave;
        if (d <= 4.3) {
          put(x, -2, z, A.sandstone);
          put(x, -1, z, d <= 2.4 ? A.clay : A.sand);
          put(x, 0, z, A.water);
        } else if (d <= 7.4) {
          put(x, -2, z, A.sandstone);
          put(x, -1, z, A.sand);
          const v = h(x, z, 6);
          put(x, 0, z, d <= 5.8 ? (v < 0.68 ? A.grass : A.moss) : (v < 0.55 ? A.grass : A.sand));
        }
      }
      // 5 tall slender curving oasis palms (100% face-connected trunks & arching layered frond umbrellas!)
      const palms = [
        [5, 3, 1, 0, 14], [-5, 3, -1, 0, 12], [1, -6, 0, -1, 15],
        [-5, -4, -1, -1, 11], [6, -3, 1, -1, 13],
      ];
      for (let pi = 0; pi < palms.length; pi++) {
        const [ox, oz, dx, dz, baseH] = palms[pi];
        const ph = Hsc(baseH + Math.floor(h(pi, 1, 13) * 2));
        let px = ox, pz = oz, py = -1;
        put(px, -1, pz, A.jungletree);
        for (let y = 0; y <= ph; y++) {
          let nx = px, nz = pz;
          if (y === 4 || y === 8 || y === 11) { nx += dx; nz += dz; }
          connect(px, py, pz, nx, y, nz, A.jungletree);
          px = nx; py = y; pz = nz;
        }
        // Central palm crown heart + 8 face-connected arching palm fronds
        const leafA = A.leaves_o, leafB = A.jungleleaves_o;
        put(px, ph + 1, pz, leafB);
        put(px, ph + 2, pz, leafA);
        const dirs = [
          [1, 0], [-1, 0], [0, 1], [0, -1],
          [1, 1], [-1, -1], [1, -1], [-1, 1],
        ];
        for (let di = 0; di < dirs.length; di++) {
          const [fx, fz] = dirs[di];
          const diag = fx !== 0 && fz !== 0;
          const lt = (di & 1) ? leafB : leafA;
          connect(px, ph + 1, pz, px + fx, ph + 1, pz + fz, lt);
          put(px + fx, ph + 2, pz + fz, leafA);
          connect(px + fx, ph + 1, pz + fz, px + fx * 2, ph + 1, pz + fz * 2, lt);
          put(px + fx * 2, ph, pz + fz * 2, leafB);
          if (!diag) {
            put(px + fx * 3, ph, pz + fz * 3, lt);
            put(px + fx * 3, ph - 1, pz + fz * 3, leafB);
            put(px + fx * 4, ph - 1, pz + fz * 4, leafA);
          } else {
            connect(px + fx * 2, ph, pz + fz * 2, px + fx * 3, ph - 1, pz + fz * 3, lt);
          }
        }
      }
      // Smooth low sunlit sandstone terrace shelves flanking the spring bank
      for (const [bx, bz] of [[4, 6], [-6, 0], [3, -6]]) {
        for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > 1) continue;
          put(bx + dx, 1, bz + dz, dx === 0 && dz === 0 ? A.desert_sandstone : A.sandstone);
        }
      }
      break;
    }
    case 'desert_butte': {
      // 100% pure golden Arabian/Saharan desert sandstone escarpment & towering sand-dune massif (ZERO red terracotta!)
      const H = Hsc(19 + Math.floor(st.r * 7));
      const peaks = [
        [0, 0, 12.2 * sv.sx, 9.6 * sv.sz, H],
        [Math.round(7.0 * sv.sx), Math.round(1.5 * sv.sz), 6.8 * sv.sx, 5.8 * sv.sz, Math.floor(H * 0.66)],
        [Math.round(-6.8 * sv.sx), Math.round(-1.8 * sv.sz), 6.4 * sv.sx, 5.4 * sv.sz, Math.floor(H * 0.58)],
      ];
      for (let a = -15; a <= 15; a++) for (let b = -12; b <= 12; b++) {
        let topH = -99;
        for (const [cx, cz, rx, rz, ph] of peaks) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          const rib = 1 + 0.14 * Math.sin(ang * 4 + sv.phase) + 0.08 * Math.cos(ang * 7 - sv.phase * 0.6);
          const dist = Math.hypot(dx / (rx * rib), dz / (rz * rib));
          if (dist > 1.0) continue;
          const hVal = Math.floor(ph * Math.pow(1 - dist, 0.76));
          if (hVal > topH) topH = hVal;
        }
        if (topH < -2) continue;
        const [px, pz] = rot(a, b);
        for (let y = -7; y <= topH; y++) {
          const v = h(a, y, b);
          let t;
          if (y <= 2) {
            // Silky pale golden-cream desert sand & sandstone dune apron
            t = v < 0.52 ? A.desert_sand : v < 0.82 ? A.sand : A.sandstone;
          } else if (y === topH && v < 0.58) {
            // Wind-swept golden sand & bright sandstone ridge crests
            t = v < 0.34 ? A.desert_sand : v < 0.65 ? A.sand : A.sandstone;
          } else {
            // Warm horizontal Arabian golden-sandstone & sunlit ochre escarpment strata (ZERO terracotta!)
            const band = ((Math.floor(y / 3) % 4) + 4) % 4;
            t = band === 0 ? A.sandstone
              : band === 1 ? A.desert_sandstone
              : band === 2 ? A.sandstone
              : A.desert_stone;
            if (v < 0.16) t = A.desert_sand;
          }
          put(px, y, pz, t);
        }
      }
      break;
    }
    case 'sandstone_arch': {
      // Sweeping wind-sculpted golden sandstone natural arch with broad stepped shoulders
      const span = 8 + Math.floor(st.r * 3), H = 11 + Math.floor(st.r * 4);
      for (let a = -span - 3; a <= span + 3; a++) {
        const absA = Math.abs(a);
        const norm = Math.min(1, absA / (span + 3.2));
        const archTop = Math.round(H * Math.pow(Math.cos(norm * (Math.PI * 0.47)), 0.88));
        const innerSpan = span - 2.2;
        const underArch = absA < innerSpan ? Math.round((H - 3.6) * Math.pow(Math.cos((absA / innerSpan) * (Math.PI * 0.5)), 0.80)) : -7;
        const yMin = absA < innerSpan ? Math.max(underArch, 4) : -7;
        for (let y = yMin; y <= archTop; y++) {
          const fy = Math.max(0, y) / Math.max(1, H);
          const halfW = absA >= innerSpan ? Math.round(3.2 - fy * 1.3) : (y >= archTop - 1 ? 2 : 1);
          for (let b = -halfW; b <= halfW; b++) {
            if (Math.abs(b) === halfW && halfW >= 2 && absA < innerSpan && (Math.abs(a) + y) % 3 === 0) continue;
            const [px, pz] = rot(a, b);
            const t = y === archTop ? A.desert_sandstone
              : y % 4 === 0 ? A.desert_stone
              : y % 2 === 0 ? A.desert_sandstone : A.sandstone;
            put(px, y, pz, t);
          }
        }
      }
      break;
    }
    case 'waterfall_cliff': {
      // Dramatic rocky cliff face with cascading waterfall pouring into a frothy natural basin
      const isPeaks = world.st === 'peaks', isCherry = world.st === 'cherry', isJungle = world.st === 'jungle', isTaiga = world.st === 'taiga', isMeadow = world.st === 'meadow', isShore = world.st === 'shore';
      const H = (isJungle ? 18 : 15) + Math.floor(st.r * 9), W = isJungle ? 6 : 5;
      for (let y = -4; y <= H; y++) {
        const depth = Math.max(2, Math.round(5.5 - (y / (H + 2)) * 2.5));
        for (let a = -W; a <= W; a++) {
          const edge = Math.abs(a) === W && y > H * 0.65;
          if (edge) continue;
          for (let b = -depth; b <= 0; b++) {
            const [px, pz] = rot(a, b);
            const v = h(a, y, b);
            const ledge = (y % 5 === 0) && b === 0 && (isJungle || isTaiga || isMeadow);
            const t = y === H ? (isPeaks ? A.snow : (isCherry || isJungle || isTaiga || isMeadow) ? A.moss : A.grass)
              : (isPeaks && y > H - 3) ? A.snow
              : isShore && y % 4 === 0 ? A.sandstone
              : ledge ? (isMeadow ? (A.azalea_leaves ?? A.moss) : A.moss)
              : v < (isTaiga || isJungle ? 0.42 : 0.25) ? A.mossycobble
              : v < 0.55 ? A.cobble : A.stone;
            put(px, y, pz, t);
          }
        }
      }
      // Cascading water (or half-frozen glacial cascade in peaks) + splash pool
      for (let y = 0; y <= H; y++) {
        for (let a = -1; a <= 1; a++) {
          if (Math.abs(a) === 1 && y > H - 2) continue;
          const [wx, wz] = rot(a, 1);
          const frozen = isPeaks && (Math.abs(a) === 1 || h(a, y, 7) < 0.35);
          put(wx, y, wz, frozen ? (h(a, y, 8) < 0.5 ? A.blue_ice : A.packed_ice) : A.water);
        }
      }
      for (let a = -5; a <= 5; a++) for (let b = 1; b <= 6; b++) {
        const d2 = a * a + (b - 3) * (b - 3);
        if (d2 > 18) continue;
        const [px, pz] = rot(a, b);
        put(px, -1, pz, A.clay);
        put(px, 0, pz, d2 <= 9 ? (isPeaks && d2 > 5 ? A.ice : A.water) : (isPeaks ? A.snow : A.mossycobble));
      }
      // Natural overhanging foliage/vines (skip glued-on cliff pine on Monaco shore!)
      if (isCherry || isJungle || isTaiga || isMeadow) {
        if (isCherry || isJungle) {
          for (const a of [-W + 1, W - 1]) {
            const [fx, fz] = rot(a, 1);
            const vlen = isJungle ? 7 : 4;
            for (let k = 1; k <= vlen; k++) put(fx, H - k, fz, isCherry ? A.cherry_leaves_o : A.vine);
          }
        }
        const [tx, tz] = rot(-W + 2, -1);
        const trunkT = isJungle ? A.jungletree : isCherry ? A.cherry_log : isTaiga ? A.pine : A.tree;
        const leafT = isJungle ? A.jungleleaves_o : isCherry ? A.cherry_leaves_o : isTaiga ? A.pine_needles_o : A.leaves_o;
        for (let y = H + 1; y <= H + 5; y++) put(tx, y, tz, trunkT);
        for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 0; dy <= 2; dy++) {
          if (dx * dx + dz * dz + dy * dy > 5) continue;
          put(tx + dx, H + 5 + dy, tz + dz, leafT);
        }
      }
      break;
    }
    case 'coral_arch': {
      // Lush sweeping multi-color living coral reef bridge crowned with branching staghorn coral arms (exact Image 5!)
      const span = 9 + Math.floor(st.r * 3), H = 13 + Math.floor(st.r * 4);
      const cs = [A.coral_blue, A.coral_pink, A.coral_purple, A.coral_yellow, A.coral_red ?? A.coral_pink];
      for (let a = -span - 3; a <= span + 3; a++) {
        const absA = Math.abs(a);
        const norm = Math.min(1, absA / (span + 3.2));
        const archTop = Math.round(H * Math.pow(Math.cos(norm * (Math.PI * 0.47)), 0.86));
        const innerSpan = span - 2.2;
        const underArch = absA < innerSpan ? Math.round((H - 3.6) * Math.pow(Math.cos((absA / innerSpan) * (Math.PI * 0.5)), 0.80)) : -5;
        const yMin = absA < innerSpan ? Math.max(underArch, 4) : -5;
        for (let y = yMin; y <= archTop; y++) {
          const fy = Math.max(0, y) / Math.max(1, H);
          const halfW = absA >= innerSpan ? Math.round(3.4 - fy * 1.4) : (y >= archTop - 1 ? 2 : 1);
          for (let b = -halfW; b <= halfW; b++) {
            if (Math.abs(b) === halfW && halfW >= 2 && absA < innerSpan && h(a, y, b) < 0.35) continue;
            const [px, pz] = rot(a, b);
            const ct = cs[(((Math.floor((a + y + 24) / 3)) % 5) + 5) % 5];
            put(px, y, pz, ct);
          }
        }
        // Intricate face-connected forked staghorn coral branches blooming off the arch shoulders & crest
        if (Math.abs(a) % 3 === 0 && absA <= span + 1) {
          const [sx, sz] = rot(a, 0);
          const ct = cs[(Math.abs(a) + 2) % 5];
          const [fx, fz] = rot(a > 0 ? 1 : -1, (a & 1) ? 1 : -1);
          put(sx, archTop + 1, sz, ct);
          put(sx, archTop + 2, sz, ct);
          connect(sx, archTop + 2, sz, sx + fx, archTop + 2, sz + fz, ct);
          put(sx + fx, archTop + 3, sz + fz, ct);
          connect(sx, archTop + 2, sz, sx - fx, archTop + 3, sz, ct);
          if (A.sea_pickle != null && Math.abs(a) <= 3) put(sx, archTop + 3, sz, A.sea_pickle);
          if (a === 0 && A.bubbles != null) {
            for (let by = archTop + 4; by <= archTop + 9; by++) put(sx, by, sz, A.bubbles);
          }
        }
      }
      break;
    }
    case 'ice_spire_cluster': {
      // Broad-based stepped pyramidal glacier crag cluster (Image 14 & Image 12 — NEVER thin toothpicks!)
      const isPeaks = world.st === 'peaks';
      const peaks = [
        [0, 0, 8.2, 7.0, 17 + Math.floor(st.r * 6)],
        [5.5, -2.5, 5.5, 4.8, 12 + Math.floor(st.r * 5)],
        [-5.2, 3.0, 5.2, 4.5, 11 + Math.floor(st.r * 4)],
      ];
      for (let a = -11; a <= 11; a++) for (let b = -10; b <= 10; b++) {
        let topH = -99;
        for (const [cx, cz, rx, rz, ph] of peaks) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          const facet = 1 + 0.14 * Math.cos(ang * 4 + st.r * 6.28);
          const dist = Math.hypot(dx / (rx * facet), dz / (rz * facet));
          if (dist > 1.0) continue;
          const hVal = Math.floor(ph * Math.pow(1 - dist, 0.86));
          if (hVal > topH) topH = hVal;
        }
        if (topH < -2) continue;
        const [px, pz] = rot(a, b);
        for (let y = -4; y <= topH; y++) {
          const v = h(a, y, b);
          const t = y >= topH - 1 ? A.snow
            : isPeaks && y < 3 && v < 0.65 ? A.stone
            : v < 0.36 ? A.blue_ice : v < 0.88 ? A.packed_ice : A.ice;
          put(px, y, pz, t);
        }
      }
      break;
    }
    case 'ice_cathedral': {
      // Monumental broad-based stepped pyramidal alpine glacier massif with carved natural blue-ice vault (Image 12 & Image 14!)
      const H = 22 + Math.floor(st.r * 5);
      const peaks = [
        [0, 0, 11.5, 9.2, H],
        [-7.2, 1.0, 6.2, 5.6, Math.floor(H * 0.68)],
        [7.2, -1.0, 6.2, 5.6, Math.floor(H * 0.64)],
      ];
      for (let a = -13; a <= 13; a++) for (let b = -10; b <= 10; b++) {
        let topH = -99;
        for (const [cx, cz, rx, rz, ph] of peaks) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          const facet = 1 + 0.14 * Math.cos(ang * 4 + st.r * 6.28);
          const dist = Math.hypot(dx / (rx * facet), dz / (rz * facet));
          if (dist > 1.0) continue;
          const hVal = Math.floor(ph * Math.pow(1 - dist, 0.85));
          if (hVal > topH) topH = hVal;
        }
        if (topH < -2) continue;
        const [px, pz] = rot(a, b);
        // Sculpted natural glacial ice cave tunnel archway carved cleanly through the base
        const archVault = Math.abs(a) <= 3 ? Math.round(7.5 * Math.cos((a / 3.8) * (Math.PI * 0.5))) : -99;
        for (let y = -5; y <= topH; y++) {
          if (y >= 1 && y <= archVault && Math.abs(b) <= 5) continue;
          const v = h(a, y, b);
          const isSnow = y >= topH - 1 || (y >= topH - 2 && v < 0.45);
          const t = isSnow ? A.snow
            : (y <= archVault + 2 && Math.abs(a) <= 4) || v < 0.36 ? A.blue_ice
            : v < 0.88 ? A.packed_ice : A.ice;
          put(px, y, pz, t);
        }
      }
      break;
    }
    case 'ancient_oak': {
      // Colossal gnarled grand oak with sprawling buttress roots, twisted limbs & sunlit multi-lobe canopy
      const H = 17 + Math.floor(st.r * 4);
      const isMeadow = world.st === 'meadow';
      const blossomT = A.azalea_leaves ?? A.leaves_o;
      // Mossy earth mound & 6 sprawling buttress roots gripping the hillside
      for (let x = -6; x <= 6; x++) for (let z = -6; z <= 6; z++) {
        if (x * x + z * z > 34) continue;
        put(x, -2, z, A.dirt); put(x, -1, z, A.mossycobble);
        if (x * x + z * z <= 26) put(x, 0, z, h(x, z, 2) < 0.55 ? A.moss : A.grass);
      }
      for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2 + st.r * 2.1;
        for (let k = 1; k <= 5; k++) {
          const rx = Math.round(Math.cos(ang) * k), rz = Math.round(Math.sin(ang) * k);
          const ry = Math.max(0, 4 - k);
          for (let y = -1; y <= ry; y++) put(rx, y, rz, y === ry && k >= 4 && h(rx, rz, 5) < 0.45 ? A.moss : A.tree);
        }
      }
      // Thick gnarled trunk tapering gently upward
      for (let y = 0; y <= Math.floor(H * 0.62); y++) {
        const rad = y < 4 ? 2.2 : 1.7;
        const lim = Math.ceil(rad);
        for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
          if (dx * dx + dz * dz > rad * rad + 0.3) continue;
          put(dx, y, dz, y <= 2 && h(dx, y, dz) < 0.22 ? A.moss : A.tree);
        }
      }
      // 5 spreading crooked primary boughs + wide undulating foliage clouds
      const limbs = [
        [5, 2, H - 5, 4.8], [-5, 3, H - 4, 4.6], [2, -5, H - 5, 4.5],
        [-4, -4, H - 6, 4.2], [0, 0, H - 2, 5.2],
      ];
      const baseY = Math.floor(H * 0.52);
      for (let li = 0; li < limbs.length; li++) {
        const [tx, tz, ty, cr] = limbs[li];
        connect(0, baseY, 0, tx, ty, tz, A.tree);
        connect(0, baseY - 1, 0, Math.round(tx * 0.65), Math.round(baseY + (ty - baseY) * 0.65) - 1, Math.round(tz * 0.65), A.tree);
        const R = Math.ceil(cr);
        for (let dy = -2; dy <= 3; dy++) for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
          const d2 = dx * dx + dz * dz + (dy * 1.45) ** 2;
          if (d2 > cr * cr + h(tx + dx, ty + dy, tz + dz) * 3.5) continue;
          const v = h(tx + dx, ty + dy, tz + dz + li);
          put(tx + dx, ty + dy, tz + dz, (isMeadow && v < 0.24) ? blossomT : A.leaves_o);
        }
      }
      // Sparse sunlit hanging vines under outer boughs
      for (const [vx, vz] of [[6, 1], [-6, 2], [1, -6], [-5, -3]]) {
        const vlen = 2 + Math.floor(h(vx, vz, 19) * 3);
        for (let k = 0; k < vlen; k++) put(vx, H - 8 - k, vz, A.vine);
      }
      break;
    }
    case 'limestone_arch': {
      // Monumental mossy natural limestone rock arch with calcite strata & wildflower crown
      const span = 7 + Math.floor(st.r * 3), H = 10 + Math.floor(st.r * 5);
      const isMeadow = world.st === 'meadow';
      const calT = A.calcite ?? A.stone;
      const topFlora = isMeadow ? (A.azalea_leaves ?? A.moss) : A.moss;
      for (let a = -span - 2; a <= span + 2; a++) {
        const norm = Math.min(1, Math.abs(a) / (span + 2.2));
        const archY = Math.round(H * Math.cos(norm * (Math.PI * 0.47)) + (h(a, 1, 6) - 0.5) * 1.6);
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -5 : Math.max(archY - 3, 4);
        const thick = pillar ? 2 : 1;
        for (let y = yMin; y <= archY + 1; y++) {
          for (let b = -thick; b <= thick; b++) {
            if (Math.abs(b) === thick && h(a, y, b) < 0.36) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b + 3);
            const t = y > archY ? (v < 0.48 ? topFlora : A.grass)
              : y % 5 === 0 && v < 0.55 ? calT
              : v < 0.38 ? A.mossycobble
              : v < 0.65 ? A.stone : A.cobble;
            put(px, y, pz, t);
          }
        }
        if (!pillar && h(a, 4, 12) < 0.42) {
          const [vx, vz] = rot(a, h(a, 5, 12) < 0.5 ? -1 : 1);
          const vlen = 2 + Math.floor(h(a, 6, 12) * 3);
          for (let k = 1; k <= vlen; k++) put(vx, yMin - k, vz, A.vine);
        }
      }
      // Small windswept wildflower/oak shrub perched on one arch shoulder
      const [sx, sz] = rot(span - 2, 0);
      for (let dy = 0; dy <= 2; dy++) for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
        if (Math.abs(dx) + Math.abs(dz) + dy > 3) continue;
        put(sx + dx, Math.floor(H * 0.72) + dy, sz + dz, isMeadow ? topFlora : A.leaves_o);
      }
      break;
    }
    case 'boulder_cairn': {
      // Pure natural organically varied boulder cluster (ZERO awkward trees glued on top of rocks!)
      const isMeadow = world.st === 'meadow', isPlains = world.st === 'plains', isArctic = world.st === 'arctic';
      if (isPlains) {
        const blobs = [[0, 0, 0, 3.8 * sv.scXZ], [Math.round(3 * sv.sx), -1, 0, 2.5 * sv.scXZ], [Math.round(-3 * sv.sx), 1, 0, 2.4 * sv.scXZ]];
        for (const [cx, cz, cy, R] of blobs) {
          const lim = Math.ceil(R + 1);
          for (let y = -3; y <= Math.ceil(R * 0.72); y++) for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
            const d2 = dx * dx + dz * dz + (y * 1.55) ** 2;
            if (d2 > R * R + h(cx + dx, cz + dz, cy + y) * 2.2) continue;
            const v = h(cx + dx, cy + y, cz + dz);
            const top = y >= Math.floor(R * 0.50);
            put(cx + dx, cy + y, cz + dz, top ? (v < 0.55 ? A.grass : A.moss) : v < 0.48 ? A.mossycobble : A.stone);
          }
        }
        for (const [fx, fz, fy] of [[0, 0, 3], [3, -1, 2], [-3, 1, 2]]) {
          put(fx, fy, fz, A.azalea_leaves ?? A.moss);
        }
        break;
      }
      if (isArctic) {
        // Broad snow-blanketed terraced tundra granite boulder outcrop (pure rock & snow — zero tree-on-rock!)
        for (let a = -7; a <= 7; a++) for (let b = -6; b <= 6; b++) {
          const ang = Math.atan2(b, a);
          const wave = 1 + 0.14 * Math.sin(ang * 3 + sv.phase);
          const dist = Math.hypot(a / (6.8 * sv.sx * wave), b / (5.6 * sv.sz * wave));
          if (dist > 1.0) continue;
          const topH = Math.floor(4.8 * sv.scY * Math.pow(1 - dist, 0.78));
          const [px, pz] = rot(a, b);
          for (let y = -6; y <= topH; y++) {
            put(px, y, pz, y === topH ? A.snow : h(a, y, b) < 0.55 ? A.stone : A.cobble);
          }
        }
        break;
      }
      const crownT = isMeadow ? (A.azalea_leaves ?? A.moss) : A.moss;
      const blobs = [
        [0, 0, 0, 4.2 * sv.scXZ], [Math.round(-3 * sv.sx), 1, 1, 3.0 * sv.scXZ],
        [Math.round(3 * sv.sx), Math.round(-2 * sv.sz), 1, 3.1 * sv.scXZ], [1, 2, 2, 2.4 * sv.scXZ],
      ];
      for (const [cx, cz, cy, R] of blobs) {
        const lim = Math.ceil(R + 1);
        for (let y = -4; y <= lim; y++) for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
          const d2 = dx * dx + dz * dz + (y * 1.25) ** 2;
          if (d2 > R * R + h(cx + dx, cz + dz, cy + y) * 2.8) continue;
          const v = h(cx + dx, cy + y, cz + dz);
          const top = y >= Math.floor(R * 0.68);
          put(cx + dx, cy + y, cz + dz, top && v < 0.65 ? crownT : v < 0.44 ? A.mossycobble : v < 0.74 ? A.stone : A.cobble);
        }
      }
      if (isMeadow) {
        for (const [fx, fz, fy] of [[1, 2, 5], [-2, 1, 4], [3, -1, 4]]) {
          put(fx, fy, fz, A.azalea_leaves ?? A.moss);
        }
      }
      break;
    }
    case 'giant_darkoak': {
      // Colossal hollow ancient dark oak titan with overarching buttress roots, vines & shelf fungi
      const H = 19 + Math.floor(st.r * 5);
      // Mossy dark forest floor mound & arched buttress roots
      for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) {
        if (x * x + z * z > 46) continue;
        put(x, -2, z, A.dirt); put(x, -1, z, A.mossycobble);
        if (x * x + z * z <= 36) put(x, 0, z, h(x, z, 3) < 0.68 ? A.moss : A.mossycobble);
      }
      for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2 + st.r * 1.9;
        for (let k = 2; k <= 6; k++) {
          const rx = Math.round(Math.cos(ang) * k), rz = Math.round(Math.sin(ang) * k);
          const ry = Math.max(0, 6 - k);
          for (let y = -1; y <= ry; y++) put(rx, y, rz, y === ry && k >= 4 && h(rx, rz, 4) < 0.5 ? A.moss : A.darkoak);
        }
      }
      // Massive gnarled trunk with natural hollow crevice near the base
      const trunkTop = Math.floor(H * 0.62);
      for (let y = 0; y <= trunkTop; y++) {
        const rad = y < 4 ? 2.8 : y < 10 ? 2.2 : 1.8;
        const lim = Math.ceil(rad);
        for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
          const d2 = dx * dx + dz * dz;
          if (d2 > rad * rad + 0.4) continue;
          const [rx, rz] = rot(dx, dz);
          // Natural hollow interior pocket visible from one side
          if (y >= 1 && y <= 4 && Math.abs(rx) <= 1 && rz <= 0 && d2 < 2.2) continue;
          put(rx, y, rz, y <= 3 && h(dx, y, dz) < 0.25 ? A.moss : A.darkoak);
        }
      }
      // Glowing natural forest shelf fungi & shroomlight moss inside bark hollows
      put(0, 2, 0, A.shroomlight);
      for (const [mx, my, mz] of [[3, 5, 0], [-3, 7, 1], [0, 6, 3]]) {
        put(mx, my, mz, (my & 1) ? A.mush_red : A.mush_brown);
      }
      // Sprawling heavy gnarled dark-oak canopy lobes & long hanging vine curtains
      const lobes = [
        [6, 2, H - 5, 5.2], [-6, 3, H - 4, 5.0], [2, -6, H - 5, 4.8],
        [-5, -4, H - 6, 4.6], [0, 0, H - 2, 5.8],
      ];
      for (let li = 0; li < lobes.length; li++) {
        const [tx, tz, ty, cr] = lobes[li];
        connect(0, trunkTop - 2, 0, tx, ty, tz, A.darkoak);
        connect(0, trunkTop - 3, 0, Math.round(tx * 0.7), Math.round(trunkTop - 3 + (ty - trunkTop + 2) * 0.7), Math.round(tz * 0.7), A.darkoak);
        const R = Math.ceil(cr);
        for (let dy = -2; dy <= 3; dy++) for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
          const d2 = dx * dx + dz * dz + (dy * 1.55) ** 2;
          if (d2 > cr * cr + h(tx + dx, ty + dy, tz + dz) * 3.2) continue;
          put(tx + dx, ty + dy, tz + dz, A.darkoak_leaves_o);
        }
      }
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + st.r * 3;
        const dist = 6 + Math.floor(h(i, 1, 21) * 4);
        const vx = Math.round(Math.cos(ang) * dist), vz = Math.round(Math.sin(ang) * dist);
        const vlen = 4 + Math.floor(h(i, 2, 21) * 6);
        for (let k = 0; k < vlen; k++) put(vx, H - 7 - k, vz, A.vine);
      }
      break;
    }
    case 'giant_spruce': {
      // Towering old-growth mega-spruce cluster rising from glacier-carved mossy boulders
      const mainH = 24 + Math.floor(st.r * 5);
      const buildSpruce = (ox, oz, H, thick) => {
        for (let y = -3; y <= H - 2; y++) {
          const rad = thick ? (y < 4 ? 2 : y < H * 0.55 ? 1 : 0) : (y < 3 ? 1 : 0);
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (rad === 2 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
            if (rad === 1 && Math.abs(dx) + Math.abs(dz) > 1 && y >= 4) continue;
            put(ox + dx, y, oz + dz, A.pine);
          }
        }
        // Layered sweeping tiered spruce needle whorls from y=5 to peak
        for (let y = 5; y <= H + 1; y++) {
          const f = (y - 5) / (H - 4);
          const tierWave = 0.72 + 0.28 * (((H - y) % 3 === 0) ? 1.0 : ((H - y) % 3 === 1) ? 0.65 : 0.35);
          const maxR = (thick ? 6.4 : 4.2) * Math.pow(Math.max(0, 1 - f), 0.82) * tierWave;
          const lim = Math.ceil(maxR);
          for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
            const d2 = dx * dx + dz * dz;
            if (d2 > (maxR + h(ox + dx, y, oz + dz) * 0.7) ** 2) continue;
            if (d2 === 0 && y < H - 1) continue;
            put(ox + dx, y, oz + dz, A.pine_needles_o);
          }
        }
        put(ox, H + 2, oz, A.pine_needles_o);
      };
      buildSpruce(0, 0, mainH, true);
      buildSpruce(6, 4, Math.floor(mainH * 0.72), false);
      buildSpruce(-5, -5, Math.floor(mainH * 0.64), false);
      // Glacier-carved mossy granite boulders nestled around the roots
      for (const [bx, bz, bh] of [[-4, 3, 3], [4, -4, 4], [2, 6, 3]]) {
        for (let y = -2; y <= bh; y++) for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
          if (dx * dx + dz * dz + y * y > bh * bh + 1) continue;
          put(bx + dx, y, bz + dz, y === bh ? A.moss : h(bx + dx, y, bz + dz) < 0.6 ? A.mossycobble : A.stone);
        }
      }
      break;
    }
    case 'giant_sequoia': {
      // Monumental Giant Sequoia / Redwood cathedral titan (varied organically by sv.scY / sv.scXZ, Image 11!)
      const isMeadow = world.st === 'meadow';
      const H = Math.min(48, Hsc(33 + Math.floor(st.r * 10)));
      const azaT = A.azalea_leaves ?? A.moss;
      // Lush mossy redwood forest floor + sparkling mossy alpine spring streamlet in meadow
      for (let x = -10; x <= 10; x++) for (let z = -10; z <= 10; z++) {
        const d2 = x * x + z * z;
        if (d2 > 96) continue;
        put(x, -3, z, A.dirt);
        put(x, -2, z, A.stone);
        put(x, -1, z, A.mossycobble);
        if (isMeadow && x >= -8 && x <= 8 && Math.abs(z - (5 + Math.round(Math.sin(x * 0.35) * 1.4))) <= 1 && d2 <= 88) {
          put(x, -1, z, A.clay);
          put(x, 0, z, A.water);
        } else if (d2 <= 82) {
          const v = h(x, z, 5);
          put(x, 0, z, v < 0.48 ? A.moss : v < 0.78 ? A.coniferous_litter ?? A.grass : A.grass);
          if (isMeadow && d2 >= 36 && v < 0.12) put(x, 1, z, azaT);
        }
      }
      const buildRedwood = (ox, oz, th, baseR, isHero) => {
        // Sculpted flared reddish buttress roots & towering fluted redwood trunk
        const crownStart = Math.floor(th * 0.54);
        const barkTile = (dx, y, dz, ang) => {
          // Vertical fluted redwood bark ridges (warm tc_red & tc_brown with deep darkoak furrows — exact Image 11!)
          const flute = Math.sin(ang * 7 + ox * 0.4 + oz * 0.3);
          const v = h(ox + dx, y >> 2, oz + dz);
          if (y <= 2 && v < 0.20) return A.moss;
          if (flute > 0.25) return v < 0.65 ? A.tc_red : A.tc_brown;
          if (flute > -0.35) return v < 0.55 ? A.tc_brown : A.tc_red;
          return v < 0.65 ? A.darkoak : A.pine;
        };
        for (let y = -4; y <= th - 2; y++) {
          const fy = Math.max(0, y) / th;
          // Broad flared buttress base (y < 9) -> monumental 4-5-block-wide column -> tapered upper leader
          const flare = y < 9 ? Math.pow(1 - Math.max(0, y) / 9, 1.55) * (isHero ? 2.1 : 1.1) : 0;
          const colR = baseR * (1 - fy * 0.58) + flare;
          const lim = Math.ceil(colR + 1);
          for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
            const ang = Math.atan2(dz, dx);
            // 6 prominent root buttress ribs flaring outward at the base
            const ribBoost = y < 10 ? (0.45 + 0.55 * Math.max(0, Math.cos(ang * 6 + st.r * 6.28))) * flare * 0.55 : 0;
            const dist = Math.hypot(dx, dz);
            if (dist > colR + ribBoost) continue;
            put(ox + dx, y, oz + dz, barkTile(dx, y, dz, ang));
          }
        }
        // Majestic high layered evergreen redwood canopy boughs (54%..100% height)
        const maxCanopyR = isHero ? 8.0 : 5.2;
        for (let y = crownStart; y <= th + 2; y++) {
          const cf = (y - crownStart) / Math.max(1, th + 2 - crownStart);
          // Distinct horizontal bough whorls with airy sunlit gaps between layers (like Image 11!)
          const whorlIdx = (th - y) % 4;
          const whorlScale = whorlIdx === 0 ? 1.0 : whorlIdx === 1 ? 0.84 : whorlIdx === 2 ? 0.58 : 0.34;
          // Classic redwood rounded dome-spire crown profile
          const env = Math.sin(Math.pow(cf, 0.72) * Math.PI * 0.92 + 0.18);
          const rad = maxCanopyR * env * whorlScale;
          const lim = Math.ceil(rad + 1);
          for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
            const dist = Math.hypot(dx, dz);
            if (dist < 1.1 && y < th - 1) continue;
            const ang = Math.atan2(dz, dx);
            const boughLobe = 0.82 + 0.26 * Math.cos(ang * 5 + (y >> 2) * 1.4 + st.r * 6);
            if (dist > rad * boughLobe) continue;
            const v = h(ox + dx, y, oz + dz);
            // Visible woody redwood branches on underside of main boughs
            if (whorlIdx === 1 && dist < rad * 0.55 && (Math.abs(dx) <= 1 || Math.abs(dz) <= 1)) {
              put(ox + dx, y - 1, oz + dz, A.tc_brown);
            }
            const leafT = (dist > rad * boughLobe * 0.65 && v < 0.38) ? A.leaves_o : A.pine_needles_o;
            put(ox + dx, y, oz + dz, leafT);
          }
        }
        put(ox, th + 2, oz, A.pine_needles_o);
        put(ox, th + 3, oz, A.leaves_o);
      };
      // Central colossal 4-5-block-wide Giant Sequoia titan + towering flanking redwood companion
      buildRedwood(0, 0, H, 2.55, true);
      const [c1x, c1z] = rot(7, -5);
      buildRedwood(c1x, c1z, Math.floor(H * 0.74), 1.65, false);
      // Mossy glacial boulder outcrop tucked beside the redwood roots
      const [bx, bz] = rot(-6, -4);
      for (let y = -2; y <= 3; y++) for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
        if (dx * dx + dz * dz + y * y > 7) continue;
        put(bx + dx, y, bz + dz, y >= 2 ? (isMeadow ? azaT : A.moss) : h(bx + dx, y, bz + dz) < 0.6 ? A.mossycobble : A.stone);
      }
      break;
    }
    case 'ancient_cherry': {
      // Sweeping sculptural bent-trunk ancient cherry blossom tree with layered flat-bottomed pink canopies (exact Image 8!)
      const H = 15 + Math.floor(st.r * 4);
      // Mossy blossom mound carpeted in pink petals
      for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) {
        if (x * x + z * z > 46) continue;
        put(x, -2, z, A.dirt); put(x, -1, z, A.stone);
        if (x * x + z * z <= 36) {
          const v = h(x, z, 3);
          put(x, 0, z, v < 0.45 ? A.grass : v < 0.74 ? A.moss : A.cherry_leaves_o);
        }
      }
      for (let r = 0; r < 5; r++) {
        const ang = (r / 5) * Math.PI * 2 + st.r * 2.4;
        for (let k = 1; k <= 5; k++) {
          const rx = Math.round(Math.cos(ang) * k), rz = Math.round(Math.sin(ang) * k);
          const ry = Math.max(0, 4 - k);
          for (let y = -1; y <= ry; y++) put(rx, y, rz, A.cherry_log);
        }
      }
      // Iconic Minecraft 100% face-connected bent diagonal cherry trunk curving gracefully upward
      const leanX = st.dir ? 1 : -1;
      const forkY = Math.floor(H * 0.56);
      let prevShift = 0;
      for (let y = -1; y <= forkY; y++) {
        const shift = y <= 0 ? 0 : Math.round(Math.pow(y / Math.max(1, forkY), 1.2) * 3.0 * leanX);
        connect(prevShift, Math.max(-1, y - 1), 0, shift, y, 0, A.cherry_log);
        prevShift = shift;
        const rad = y < 3 ? 2 : 1;
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > rad) continue;
          put(shift + dx, y, dz, A.cherry_log);
        }
      }
      // 5 sweeping face-connected diagonal branch arms supporting crisp, wide, flat-bottomed layered pink cloud canopies (Image 8!)
      const clouds = [
        [leanX * 3 + 6, 2, H - 4, 5.2], [leanX * 3 - 5, 3, H - 3, 4.8],
        [leanX * 3 + 2, -5, H - 5, 4.6], [leanX * 3 - 4, -4, H - 4, 4.4],
        [leanX * 3 + leanX, 0, H - 1, 5.6],
      ];
      for (let ci = 0; ci < clouds.length; ci++) {
        const [tx, tz, ty, cr] = clouds[ci];
        connect(leanX * 3, forkY - 1, 0, tx, ty, tz, A.cherry_log);
        // Crisp layered flat-bottomed cherry cloud cushion (3 clean stepped layers)
        for (let dy = 0; dy <= 3; dy++) {
          const rr = dy === 0 ? cr * 0.96 : dy === 1 ? cr : dy === 2 ? cr * 0.78 : cr * 0.45;
          const R = Math.ceil(rr);
          for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
            const d2 = dx * dx + dz * dz;
            if (d2 > rr * rr + h(tx + dx, ty + dy, tz + dz) * 1.4) continue;
            put(tx + dx, ty + dy, tz + dz, A.cherry_leaves_o);
          }
        }
      }
      // Cascading weeping pink blossom curtains draping beneath the wide cloud edges
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2 + st.r * 4;
        const dist = 5.0 + h(i, 1, 29) * 5.0;
        const vx = Math.round(leanX * 3 + Math.cos(ang) * dist), vz = Math.round(Math.sin(ang) * dist);
        const vlen = 3 + Math.floor(h(i, 2, 29) * 5);
        for (let k = 0; k < vlen; k++) put(vx, H - 5 - k, vz, (k >= vlen - 2) ? A.cherry_leaves : A.cherry_leaves_o);
      }
      break;
    }
    case 'cherry_arch': {
      // Blossom-and-moss draped natural cliff arch with gnarled cherry roots & weeping petals
      const span = 7 + Math.floor(st.r * 3), H = 10 + Math.floor(st.r * 5);
      for (let a = -span - 1; a <= span + 1; a++) {
        const norm = Math.min(1, Math.abs(a) / (span + 1.6));
        const archY = Math.round(H * Math.cos(norm * (Math.PI * 0.47)) + (h(a, 1, 7) - 0.5) * 1.4);
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -4 : Math.max(archY - 3, 4);
        const thick = pillar ? 2 : 1;
        for (let y = yMin; y <= archY + 1; y++) {
          for (let b = -thick; b <= thick; b++) {
            if (Math.abs(b) === thick && !pillar && h(a, y, b) < 0.35) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b + 2);
            const t = y > archY ? (v < 0.58 ? A.moss : A.cherry_leaves_o)
              : v < 0.44 ? A.mossycobble : v < 0.74 ? A.stone : A.cobble;
            put(px, y, pz, t);
          }
        }
        // Weeping pink blossom drapes hanging beneath the natural stone arch
        if (!pillar && h(a, 3, 14) < 0.56) {
          const [vx, vz] = rot(a, h(a, 4, 14) < 0.5 ? -1 : 1);
          const vlen = 2 + Math.floor(h(a, 5, 14) * 4);
          for (let k = 1; k <= vlen; k++) put(vx, yMin - k, vz, k === vlen ? A.cherry_leaves : A.cherry_leaves_o);
        }
      }
      // Blooming ancient cherry tree rooted atop one shoulder of the cliff arch
      const [tx, tz] = rot(-span + 2, 0);
      const baseH = Math.floor(H * 0.78);
      for (let y = baseH; y <= baseH + 5; y++) put(tx, y, tz, A.cherry_log);
      for (let dx = -4; dx <= 4; dx++) for (let dz = -4; dz <= 4; dz++) for (let dy = -1; dy <= 3; dy++) {
        if (dx * dx + dz * dz + (dy * 1.4) ** 2 > 15 + h(dx, dy, dz) * 3) continue;
        put(tx + dx, baseH + 5 + dy, tz + dz, A.cherry_leaves_o);
      }
      break;
    }
    case 'giant_kapok': {
      // Colossal emergent rainforest titan tree (25-31m tall) with buttress roots & hanging vines
      const H = 25 + Math.floor(st.r * 6);
      // Massive triangular buttress roots flaring 5-6 blocks outward
      for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2 + st.r * 2.2;
        for (let k = 2; k <= 6; k++) {
          const rx = Math.round(Math.cos(ang) * k), rz = Math.round(Math.sin(ang) * k);
          const ry = Math.max(0, 8 - k);
          for (let y = -3; y <= ry; y++) put(rx, y, rz, y === ry && k >= 4 && h(rx, rz, 6) < 0.5 ? A.moss : A.jungletree);
        }
      }
      // Towering columnar kapok trunk rising above the rainforest canopy
      const crownY = Math.floor(H * 0.78);
      for (let y = -3; y <= crownY + 2; y++) {
        const rad = y < 6 ? 2.4 : y < crownY - 4 ? 1.8 : 1.5;
        const lim = Math.ceil(rad);
        for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
          if (dx * dx + dz * dz > rad * rad + 0.3) continue;
          put(dx, y, dz, h(dx, y, dz) < 0.12 ? A.moss : A.jungletree);
        }
      }
      // Broad flat-topped emergent rainforest umbrella crown + 4 sprawling limbs
      const limbs = [
        [6, 3, crownY + 2, 5.4], [-6, 2, crownY + 3, 5.2],
        [2, -6, crownY + 2, 5.0], [-5, -5, crownY + 1, 4.8],
        [0, 0, H - 1, 6.0],
      ];
      for (let li = 0; li < limbs.length; li++) {
        const [tx, tz, ty, cr] = limbs[li];
        connect(0, crownY - 3, 0, tx, ty, tz, A.jungletree);
        const R = Math.ceil(cr);
        for (let dy = -1; dy <= 2; dy++) for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
          const d2 = dx * dx + dz * dz + (dy * 2.0) ** 2;
          if (d2 > cr * cr + h(tx + dx, ty + dy, tz + dz) * 3.5) continue;
          put(tx + dx, ty + dy, tz + dz, A.jungleleaves_o);
        }
      }
      // 16 long cascading tropical vine curtains swinging from the emergent crown
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2 + st.r * 5;
        const dist = 5.5 + h(i, 1, 31) * 5.0;
        const vx = Math.round(Math.cos(ang) * dist), vz = Math.round(Math.sin(ang) * dist);
        const vlen = 7 + Math.floor(h(i, 2, 31) * 9);
        for (let k = 0; k < vlen; k++) put(vx, crownY - k, vz, A.vine);
      }
      break;
    }
    case 'karst_spire': {
      // Towering moss-draped tropical karst limestone pinnacle with undercut base & summit jungle crown
      const H = 21 + Math.floor(st.r * 7), baseR = 4.6 + st.r * 1.8;
      const calT = A.calcite ?? A.stone, tuffT = A.tuff ?? A.stone;
      for (let y = -5; y <= H; y++) {
        const fy = Math.max(0, y) / H;
        // Classic Guilin karst silhouette: slightly undercut base, sheer craggy flanks, mossy shelves
        const undercut = y >= 1 && y <= 4 ? 0.84 : 1.0;
        const rr = baseR * undercut * (0.36 + 0.64 * Math.pow(1 - fy, 0.58));
        const lim = Math.ceil(rr + 2);
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          const n = h(x, z, y >> 1) * 1.5;
          if (x * x + z * z > (rr + n) * (rr + n)) continue;
          const v = h(x, y, z);
          const shelf = (y % 6 === 0) && x * x + z * z > (rr - 0.6) * (rr - 0.6);
          const t = y === H || shelf ? A.moss
            : v < 0.14 ? calT
            : v < 0.44 ? A.mossycobble
            : v < 0.72 ? A.stone : tuffT;
          put(x, y, z, t);
        }
      }
      // Long draping jungle vines cascading down sheer karst faces
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + st.r * 3.1;
        const dist = baseR * 0.78;
        const vx = Math.round(Math.cos(ang) * dist), vz = Math.round(Math.sin(ang) * dist);
        const startY = Math.floor(H * (0.55 + h(i, 1, 37) * 0.35));
        const vlen = 5 + Math.floor(h(i, 2, 37) * 7);
        for (let k = 0; k < vlen; k++) put(vx, startY - k, vz, A.vine);
      }
      // Emergent jungle tree gripping the pinnacle summit
      for (let y = H + 1; y <= H + 5; y++) put(0, y, 0, A.jungletree);
      for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) for (let dy = 0; dy <= 2; dy++) {
        if (dx * dx + dz * dz + dy * dy * 1.5 > 10) continue;
        put(dx, H + 5 + dy, dz, A.jungleleaves_o);
      }
      break;
    }
    case 'mesa_butte': {
      // Broad, sweeping, horizontally-banded sloped terracotta canyon mountain/butte (exact Image 3 geology!)
      const H = Hsc(18 + Math.floor(st.r * 6));
      const bands = [A.tc_brown, A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_lgray, A.tc_orange, A.tc_red];
      const lobes = [
        [0, 0, 12.6 * sv.sx, 10.2 * sv.sz, H],
        [Math.round(6.8 * sv.sx), Math.round(-2.4 * sv.sz), 7.2 * sv.sx, 6.0 * sv.sz, Math.floor(H * 0.68)],
      ];
      for (let a = -15; a <= 15; a++) for (let b = -12; b <= 12; b++) {
        let topH = -99;
        for (const [cx, cz, rx, rz, ph] of lobes) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          // Smooth canyon erosion flutes (low-frequency sculptural ribs, never choppy noise!)
          const flute = 1 + 0.11 * Math.sin(ang * 4 + sv.phase) + 0.06 * Math.cos(ang * 6 - sv.phase * 0.5);
          const dist = Math.hypot(dx / (rx * flute), dz / (rz * flute));
          if (dist > 1.0) continue;
          // Broad gracefully sloped stepped terracotta flanks rising to a crisp flat mesa crown
          const hVal = dist < 0.34 ? ph : Math.floor(ph * Math.pow(1 - (dist - 0.34) / 0.66, 0.85));
          if (hVal > topH) topH = hVal;
        }
        if (topH < -2) continue;
        const [px, pz] = rot(a, b);
        for (let y = -10; y <= topH; y++) {
          const bt = bands[((Math.floor((y + 12) / 2) % bands.length) + bands.length) % bands.length];
          const isCap = y === topH && topH >= H - 2 && h(a, b, 5) < 0.36;
          put(px, y, pz, isCap ? A.red_sand : bt);
        }
      }
      break;
    }
    case 'sandstone_monolith': {
      // Broad stepped desert sandstone massif with warm stratified terraces (never a skinny pillar!)
      const H = 16 + Math.floor(st.r * 6);
      for (let a = -11; a <= 11; a++) for (let b = -9; b <= 9; b++) {
        const ang = Math.atan2(b, a);
        const rib = 1 + 0.12 * Math.sin(ang * 4 + st.r * 6.28);
        const dist = Math.hypot(a / (10.5 * rib), b / (8.5 * rib));
        if (dist > 1.0) continue;
        const topH = Math.floor(H * Math.pow(1 - dist, 0.78));
        const [px, pz] = rot(a, b);
        for (let y = -4; y <= topH; y++) {
          const t = y === topH && h(a, b, 3) < 0.35 ? A.desert_sand
            : y % 5 === 0 ? A.desert_stone
            : y % 3 === 0 ? A.desert_sandstone : A.sandstone;
          put(px, y, pz, t);
        }
      }
      break;
    }
    case 'sea_arch': {
      // Giant eroded underwater natural limestone/sandstone sea arch encrusted with coral & rising bubbles
      const span = 8 + Math.floor(st.r * 3), H = 11 + Math.floor(st.r * 4);
      const cs = [A.coral_blue, A.coral_pink, A.coral_yellow, A.coral_purple, A.coral_red ?? A.coral_pink];
      for (let a = -span - 2; a <= span + 2; a++) {
        const norm = Math.min(1, Math.abs(a) / (span + 2.2));
        const archY = Math.round(H * Math.cos(norm * (Math.PI * 0.47)) + (h(a, 1, 5) - 0.5) * 1.5);
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -4 : Math.max(archY - 3, 4);
        const thick = pillar ? 2 : 1;
        for (let y = yMin; y <= archY; y++) {
          for (let b = -thick; b <= thick; b++) {
            if (Math.abs(b) === thick && h(a, y, b) < 0.36) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b + 4);
            const t = y === archY && v < 0.42 ? A.moss
              : y % 4 === 0 ? A.sandstone
              : v < 0.38 ? A.mossycobble
              : v < 0.72 ? A.stone : (A.deepslate ?? A.cobble);
            put(px, y, pz, t);
          }
        }
        // Living coral clusters, sea pickles & bubble stream sprouting on the sea arch
        if (Math.abs(a) % 3 === 1 && h(a, 3, 19) < 0.72) {
          const [cx, cz] = rot(a, 0);
          const ct = cs[Math.abs(a) % 5];
          put(cx, archY + 1, cz, ct);
          if (h(a, 4, 19) < 0.55) put(cx, archY + 2, cz, A.sea_pickle ?? ct);
        }
      }
      if (A.bubbles != null) {
        const [bx, bz] = rot(0, 0);
        for (let y = 0; y <= H - 4; y++) put(bx, y, bz, A.bubbles);
      }
      break;
    }
    case 'kelp_spire': {
      // Towering hydrothermal underwater rock spire draped in lush moss/kelp with magma vent & rising bubbles
      const H = 18 + Math.floor(st.r * 7), baseR = 4.5 + st.r * 1.8;
      const deepT = A.deepslate ?? A.stone, magT = A.magma ?? A.glowstone;
      // Glowing hydrothermal magma vent base
      for (let x = -6; x <= 6; x++) for (let z = -6; z <= 6; z++) {
        const d2 = x * x + z * z;
        if (d2 > 34) continue;
        put(x, -2, z, deepT);
        put(x, -1, z, d2 <= 10 && h(x, z, 2) < 0.55 ? magT : A.basalt);
        if (d2 <= 14 && h(x, z, 3) < 0.35) put(x, 0, z, magT);
      }
      // Main hydrothermal chimney spire
      for (let y = 0; y <= H; y++) {
        const f = 1 - y / (H + 2);
        const rr = baseR * (0.28 + 0.72 * Math.pow(f, 0.74));
        const lim = Math.ceil(rr + 2);
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          if (x * x + z * z > (rr + h(x, z, y >> 1) * 1.3) ** 2) continue;
          const v = h(x, y, z);
          const t = y <= 2 && v < 0.30 ? magT
            : v < 0.28 ? A.mossycobble
            : v < 0.56 ? deepT : v < 0.80 ? A.basalt : A.stone;
          put(x, y, z, t);
        }
      }
      // Lush towering underwater kelp & moss ribbons framing the spire + rising bubble plumes
      for (let k = 0; k < 10; k++) {
        const ang = (k / 10) * Math.PI * 2 + st.r * 3;
        const dist = 3.2 + h(k, 1, 23) * 3.0;
        const kx = Math.round(Math.cos(ang) * dist), kz = Math.round(Math.sin(ang) * dist);
        const kh = 8 + Math.floor(h(k, 2, 23) * (H - 4));
        for (let y = 0; y <= kh; y++) {
          const sway = (y % 4 === 0) ? 1 : 0;
          const kt = y % 3 === 0 ? A.moss : y === kh ? A.jungleleaves_o : A.vine;
          put(kx + sway, y, kz, kt);
          if (sway === 1 && y > 0) put(kx, y, kz, A.vine);
        }
      }
      if (A.bubbles != null) {
        for (const [bx, bz, y0] of [[0, 0, H + 1], [3, -1, 1], [-3, 2, 1]]) {
          for (let k = 0; k < 8; k++) put(bx, y0 + k, bz, A.bubbles);
        }
      }
      if (A.sea_pickle != null) {
        put(2, H - 2, 0, A.sea_pickle); put(-2, H - 3, 1, A.sea_pickle);
      }
      break;
    }
    case 'lava_arch': {
      // Dramatic raw basalt & obsidian volcanic natural arch with magma fissures & dripping lavafalls
      const ll = Math.max(0, Math.floor(world.lava) - st.y);
      const blkT = A.blackstone ?? A.basalt, magT = A.magma ?? A.glowstone;
      const span = 8 + Math.floor(st.r * 3), H = ll + 12 + Math.floor(st.r * 5);
      for (let a = -span - 2; a <= span + 2; a++) {
        const norm = Math.min(1, Math.abs(a) / (span + 2.2));
        const archY = Math.round(H * Math.cos(norm * (Math.PI * 0.45)) + (h(a, 1, 9) - 0.5) * 1.8);
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -6 : Math.max(archY - 4, ll + 5);
        const thick = pillar ? 2 : 1;
        for (let y = yMin; y <= archY; y++) {
          for (let b = -thick; b <= thick; b++) {
            if (Math.abs(b) === thick && h(a, y, b) < 0.35) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b + 7);
            const t = v < 0.10 ? magT
              : v < 0.14 ? A.glowstone
              : v < 0.42 ? A.obsidian
              : v < 0.72 ? A.basalt
              : v < 0.88 ? blkT : A.netherrack;
            put(px, y, pz, t);
          }
        }
      }
      // Dripping volcanic lavafalls pouring down from the jagged underside of the arch!
      for (const da of [-3, 2]) {
        const norm = Math.min(1, Math.abs(da) / (span + 2.2));
        const topY = Math.round(H * Math.cos(norm * (Math.PI * 0.45))) - 2;
        const [lx, lz] = rot(da, 0);
        for (let y = Math.max(-2, ll - 1); y <= topY; y++) put(lx, y, lz, A.lava);
      }
      break;
    }
    case 'nether_fungi_grove': {
      // Towering multi-level crimson & warped fungal cliff grove with glowing shroomlights & weeping vines (exact Image 6!)
      const wvT = A.weeping_vines;
      // 2-tier stepped terraced nylium & netherrack volcanic cliff mound
      for (let x = -10; x <= 10; x++) for (let z = -10; z <= 10; z++) {
        const d = Math.hypot(x / 10.0, z / 9.2);
        if (d > 1.0) continue;
        const shelfH = d < 0.48 ? 3 : d < 0.78 ? 1 : 0;
        const isWarped = (x - z) > 1;
        for (let y = -3; y <= shelfH; y++) {
          put(x, y, z, y === shelfH ? (isWarped ? A.warped_nylium : A.crimson_nylium) : A.netherrack);
        }
      }
      const buildFungus = (ox, oz, baseY, fh, capR, warped) => {
        const stemT = warped ? A.warped_stem : A.crimson_stem;
        const wartT = warped ? A.warped_wart : A.wart;
        const thick = fh >= 14;
        for (let y = baseY - 1; y <= baseY + fh; y++) {
          const rad = thick ? (y < baseY + 3 ? 2 : 1) : 0;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (rad === 2 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
            if (rad === 1 && Math.abs(dx) === 1 && Math.abs(dz) === 1) continue;
            put(ox + dx, y, oz + dz, stemT);
          }
        }
        // Sculpted overhanging stepped giant wart dome studded with warm glowing shroomlights
        const topY = baseY + fh;
        for (let dy = -1; dy <= 4; dy++) {
          const rr = dy === -1 ? capR : dy === 0 ? capR : dy === 1 ? capR * 0.94 : dy === 2 ? capR * 0.78 : dy === 3 ? capR * 0.52 : Math.max(1, capR * 0.25);
          const lim = Math.ceil(rr);
          for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
            const d2 = dx * dx + dz * dz;
            if (d2 > rr * rr + 1.0) continue;
            if (dy <= 0 && d2 < (rr - 1.35) ** 2) continue;
            const v = h(ox + dx, topY + dy, oz + dz);
            const glow = dy >= 0 && dy <= 1 && v < 0.24;
            put(ox + dx, topY + dy, oz + dz, glow ? A.shroomlight : wartT);
          }
        }
        // Cascading crimson weeping vines & warm underside shroomlight nodes
        if (!warped && wvT != null) {
          for (const [vx, vz] of [[capR, 0], [-capR, 0], [0, capR], [0, -capR], [capR - 1, capR - 1], [-capR + 1, -capR + 1]]) {
            const vlen = 3 + Math.floor(h(ox + vx, oz + vz, 11) * 6);
            for (let k = 1; k <= vlen; k++) put(ox + vx, topY - 1 - k, oz + vz, wvT);
          }
        } else {
          put(ox + 1, topY - 1, oz, A.shroomlight);
          put(ox - 1, topY - 1, oz, A.shroomlight);
        }
      };
      // Multi-level staggered Crimson & Warped towering fungal skyline (Image 6 contrast!)
      buildFungus(-1, -1, 3, 17 + Math.floor(st.r * 4), 5.5, false);
      buildFungus(5, 3, 1, 14 + Math.floor(st.r * 4), 4.5, true);
      buildFungus(-6, 4, 1, 11 + Math.floor(st.r * 3), 3.6, false);
      buildFungus(6, -4, 1, 12 + Math.floor(st.r * 3), 3.8, true);
      buildFungus(-5, -6, 0, 9 + Math.floor(st.r * 3), 3.2, false);
      break;
    }
    case 'sculk_outcrop': {
      // Dramatic multi-stepped Deep Dark sculk amphitheater gleaming with cyan sculk, pale sculk_catalyst blooms & hanging glowing tendrils (Refs 1-2!)
      const sculkT = A.sculk ?? A.deepslate, catT = A.sculk_catalyst ?? sculkT;
      const deepT = A.deepslate ?? A.basalt, tuffT = A.tuff ?? A.stone, glowTipT = A.blue_ice ?? catT;
      const peakH = Hsc(12 + Math.floor(st.r * 5));
      const R = 8.4 * sv.scXZ;
      const lobes = [
        [0, 0, R * (sv.sx / sv.scXZ), R * 0.85 * (sv.sz / sv.scXZ), peakH],
        [Math.round(4.2 * sv.sx), Math.round(-2.4 * sv.sz), 5.2 * sv.sx, 4.5 * sv.sz, Math.max(6, peakH - 4)],
        [Math.round(-4.0 * sv.sx), Math.round(2.2 * sv.sz), 4.8 * sv.sx, 4.2 * sv.sz, Math.max(5, peakH - 5)],
      ];
      const topMap = new Map();
      for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) {
        let bestH = -99;
        for (const [cx, cz, rx, rz, mh] of lobes) {
          const dx = a - cx, dz = b - cz;
          const ang = Math.atan2(dz, dx);
          const wave = 1 + 0.12 * Math.sin(ang * 2 + sv.phase) + 0.08 * Math.cos(ang * 3 - sv.phase * 0.6);
          const dist = Math.hypot(dx / (rx * wave), dz / (rz * wave));
          if (dist > 1.0) continue;
          // Bold multi-stepped terraced amphitheater shelves (2-block step tiers like Ref 1!)
          const rawH = mh * Math.pow(1 - dist, 0.72);
          const steppedH = Math.floor(rawH / 2) * 2;
          if (steppedH > bestH) bestH = steppedH;
        }
        if (bestH < 0) continue;
        const [px, pz] = rot(a, b);
        topMap.set(a + ',' + b, bestH);
        const sculkZone = Math.sin(a * 0.32 + st.r * 5) + Math.cos(b * 0.32 - st.r * 3) > -0.95;
        for (let y = -8; y <= bestH; y++) {
          const isTop = y === bestH;
          const isRim = y === bestH - 1;
          const v = h(a, y, b);
          let t;
          if (isTop) {
            t = sculkZone ? sculkT : (v < 0.65 ? sculkT : deepT);
          } else if (isRim && sculkZone && v < 0.78) {
            t = sculkT;
          } else {
            t = y <= 2 ? deepT : v < 0.58 ? deepT : v < 0.82 ? tuffT : A.stone;
          }
          put(px, y, pz, t);
        }
      }
      // Glowing pale sculk_catalyst blooms arranged deliberately across the flat dark-sculk amphitheater steps (Ref 1!)
      const catSpots = [
        [0, 0], [-3, 2], [3, 2], [5, -2], [-5, -1], [1, -4], [-2, 5], [4, 4], [2, 0], [-2, -2],
      ];
      for (let i = 0; i < catSpots.length; i++) {
        const [ca, cb] = catSpots[i];
        const th = topMap.get(ca + ',' + cb);
        if (th === undefined || th < 1) continue;
        const [px, pz] = rot(ca, cb);
        put(px, th, pz, catT);
        if (i < 4) put(px, th + 1, pz, catT);
      }
      // Sculpted overhanging dark-sculk arch lip dripping with bioluminescent cyan hanging tendrils (Ref 2!)
      for (let a = -3; a <= 3; a++) {
        const [ox, oz] = rot(a, 4);
        put(ox, peakH - 1, oz, sculkT);
        put(ox, peakH, oz, deepT);
        if (Math.abs(a) % 2 === 1) {
          const tlen = 4 + Math.floor(h(a, 7, 13) * 4);
          for (let k = 1; k <= tlen; k++) {
            put(ox, peakH - 1 - k, oz, k === tlen ? catT : k === tlen - 1 ? glowTipT : sculkT);
          }
        }
      }
      break;
    }
    case 'sculk_abyss_pillar': {
      // Colossal 31-44m Deep Dark cathedral cavern column with fluted root buttresses, flared vault capital & hanging cyan tendrils (Ref 2!)
      const sculkT = A.sculk ?? A.deepslate, catT = A.sculk_catalyst ?? sculkT;
      const deepT = A.deepslate ?? A.basalt, tuffT = A.tuff ?? A.stone, glowTipT = A.blue_ice ?? catT;
      const H = Math.min(48, Hsc(31 + Math.floor(st.r * 12)));
      // Monumental floor-to-ceiling hourglass fluted column (deep root flare -> sculpted dark shaft -> soaring vault capital)
      for (let y = -10; y <= H; y++) {
        const fy = Math.max(0, y) / H;
        const baseFlare = y < 11 ? Math.pow(1 - Math.max(0, y) / 11, 1.45) * 3.4 : 0;
        const topFlare = y > H - 11 ? Math.pow((y - (H - 11)) / 11, 1.55) * 4.2 : 0;
        const coreR = 2.6 + baseFlare + topFlare;
        const lim = Math.ceil(coreR + 2);
        for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
          const ang = Math.atan2(dz, dx);
          // 6 organic cathedral buttress ribs sweeping vertically along the column
          const ribBoost = (0.35 + 0.65 * Math.max(0, Math.cos(ang * 6 + st.r * 6.28))) * (0.65 + baseFlare * 0.42 + topFlare * 0.38);
          const dist = Math.hypot(dx, dz);
          if (dist > coreR + ribBoost) continue;
          const [px, pz] = rot(dx, dz);
          const v = h(dx, y, dz);
          const isOuter = dist > coreR + ribBoost - 1.15;
          const isShelf = (y > 4 && y < H - 4 && y % 7 === 0) && isOuter;
          const sculkBand = Math.sin(y * 0.22 + ang * 2 + st.r * 5) > -0.25;
          let t;
          if (isShelf && v < 0.48) t = catT;
          else if (isOuter && (sculkBand || y >= H - 8 || y <= 4)) t = v < 0.14 ? catT : sculkT;
          else t = v < 0.62 ? deepT : v < 0.84 ? tuffT : A.stone;
          put(px, y, pz, t);
        }
      }
      // Dramatic hanging bioluminescent cyan cave tendrils draping down from the flared upper vault ledges (exact Ref 2 vibe!)
      const nTendrils = 10;
      for (let i = 0; i < nTendrils; i++) {
        const ang = (i / nTendrils) * Math.PI * 2 + st.r * 4.5;
        const dist = 5.4 + (i % 2) * 1.6;
        const tx = Math.round(Math.cos(ang) * dist), tz = Math.round(Math.sin(ang) * dist);
        const [px, pz] = rot(tx, tz);
        const tlen = 6 + Math.floor(h(i, 3, 29) * 11);
        const startY = H - 3;
        for (let k = 0; k <= tlen; k++) {
          const ty = startY - k;
          if (ty <= 5) break;
          put(px, ty, pz, k >= tlen - 1 ? catT : k === tlen - 2 ? glowTipT : sculkT);
        }
        // Glowing bioluminescent cyan tip bloom (2x1 pure natural sculk_catalyst/blue_ice node)
        const tipY = Math.max(6, startY - tlen);
        put(px, tipY - 1, pz, glowTipT);
        if (i % 2 === 0) put(px + (tx > 0 ? 1 : -1), tipY, pz, catT);
      }
      // Terraced sculk & glowing catalyst root shelves anchoring the pillar base
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + st.r * 6.28;
        const bx = Math.round(Math.cos(ang) * 6.2), bz = Math.round(Math.sin(ang) * 6.2);
        const [px, pz] = rot(bx, bz);
        put(px, 1, pz, sculkT);
        put(px, 2, pz, catT);
      }
      break;
    }
    case 'coastal_arch': {
      // Rare bare weathered Mediterranean coastal limestone sea arch (ZERO trees glued on top!)
      const wl = Math.max(0, Math.floor(world.water) - st.y);
      const span = 8 + Math.floor(st.r * 3), H = wl + Hsc(11 + Math.floor(st.r * 4));
      for (let a = -span - 2; a <= span + 2; a++) {
        const norm = Math.min(1, Math.abs(a) / (span + 2.2));
        const archY = Math.round(H * Math.cos(norm * (Math.PI * 0.44)) + (h(a, 1, 8) - 0.5) * 1.4);
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -6 : Math.max(archY - 3, wl + 5);
        const thick = pillar ? 2 : 1;
        for (let y = yMin; y <= archY; y++) {
          for (let b = -thick; b <= thick; b++) {
            if (Math.abs(b) === thick && h(a, y, b) < 0.36) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b + 6);
            const t = y === archY ? (v < 0.48 ? A.sandstone : A.stone)
              : wl > 0 && y <= wl + 1 ? A.mossycobble
              : y % 4 === 0 ? A.sandstone
              : v < 0.26 ? A.cobble : A.stone;
            put(px, y, pz, t);
          }
        }
      }
      break;
    }
  }
  return vox;
}
