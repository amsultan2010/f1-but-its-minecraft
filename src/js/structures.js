// Biome landmark structures & natural formations (temples, pyramids, ice arches, coral reefs,
// basalt clusters, lava spires, terracotta hoodoos, mossy arches, mushroom groves — zero grandstands/pit buildings).
import { hash2 } from './noise.js';

export const vkey = (dx, dy, dz) => ((dy + 64) << 16) | ((dz + 128) << 8) | (dx + 128);
export const vdec = (k) => [(k & 255) - 128, (k >> 16) - 64, ((k >> 8) & 255) - 128];

const SPAWN_CHANCE = {
  desert: 0.88,
  jungle: 0.90,
  taiga: 0.88,
  nether: 0.92,
  arctic: 0.90,
  shore: 0.88,
  plains: 0.86,
  darkforest: 0.88,
  cherry: 0.90,
  peaks: 0.88,
  ocean: 0.92,
  badlands: 0.90,
  meadow: 0.88,
  deepdark: 0.92,
};

const MAJOR_STRUCTS = new Set([
  'pyramid', 'temple', 'monument', 'lighthouse', 'windmill', 'lavaspire',
  'obsidian_spire', 'nether_fortress_arch', 'bastion_bridge', 'soul_fossil', 'ancient_portal', 'ancient_viaduct', 'glacial_ridge',
  'iceberg', 'hoodoo', 'mesa_arch', 'torii_shrine', 'waterfall_cliff',
  'lush_waterfall', 'dripstone_cluster', 'magma_fissure', 'amethyst_geode', 'shroom_grove',
  'coral_arch', 'prismarine_arch', 'sandstone_arch', 'ice_arch', 'ice_spire_cluster',
  'rock_spire', 'sea_stack', 'sailboat', 'bridge',
  'plains_cottage', 'woodland_tower', 'taiga_cabin', 'cherry_pagoda',
  'mineshaft_portal', 'ruined_portal', 'coastal_villa',
  'stone_aqueduct', 'stone_watchtower', 'woodland_manor', 'taiga_watchtower', 'alpine_castle',
  'cherry_pavilion', 'alpine_observatory', 'ice_cathedral', 'frozen_beacon',
  'mineshaft_trestle', 'desert_obelisk', 'jungle_ziggurat', 'bamboo_grove',
  'bastion_keep', 'shipwreck',
]);
export function isMajorStructure(type) { return MAJOR_STRUCTS.has(type); }

const LARGE_STRUCTS = new Set([
  'pyramid', 'temple', 'monument', 'bridge', 'bastion_bridge', 'lighthouse', 'windmill',
  'desert_oasis', 'waterfall_cliff', 'lush_waterfall', 'ancient_viaduct', 'plains_cottage',
  'coastal_villa', 'taiga_cabin', 'woodland_tower', 'cherry_pagoda', 'mineshaft_portal', 'ruined_portal',
  'stone_aqueduct', 'stone_watchtower', 'woodland_manor', 'taiga_watchtower', 'alpine_castle',
  'cherry_pavilion', 'alpine_observatory', 'ice_cathedral', 'frozen_beacon',
  'mineshaft_trestle', 'mesa_arch', 'hoodoo', 'desert_obelisk', 'jungle_ziggurat',
  'bastion_keep', 'shipwreck', 'coral_arch', 'iceberg', 'soul_fossil', 'glacial_ridge',
]);

// Ultra-lean 2..5 box architectural proxy for far LOD tiles (S=8, S=16):
// keeps iconic landmarks crisp & recognizable at 300-1000m range at ~1/80th the triangle cost of full voxels!
export function emitStructureProxy(world, st, geo, ox, oz) {
  const A = world.A;
  const lx = st.x - ox, lz = st.z - oz, y = st.y;
  const box = (x0, y0, z0, x1, y1, z1, tile, sh = 0.94) => {
    const a0 = st.dir ? z0 : x0, a1 = st.dir ? z1 : x1;
    const b0 = st.dir ? x0 : z0, b1 = st.dir ? x1 : z1;
    geo.boxNoBottom(lx + Math.min(a0, a1), y + y0, lz + Math.min(b0, b1), lx + Math.max(a0, a1), y + y1, lz + Math.max(b0, b1), tile, sh, ox, oz);
  };
  switch (st.type) {
    case 'pyramid':
      box(-17, -3, -17, 17, 6, 17, A.sandstone_block);
      box(-11, 6, -11, 11, 12, 11, A.desert_stone_brick);
      box(-5.5, 12, -5.5, 5.5, 17, 5.5, A.sandstone_block);
      box(-2, 17, -2, 2, 20, 2, A.glowstone);
      return true;
    case 'temple':
      box(-9, -2, -9, 9, 5, 9, A.mossycobble);
      box(-6, 5, -6, 6, 9, 6, A.cobble);
      box(-4, 9, -4, 4, 13, 4, A.mossycobble);
      box(-1, 13, -1, 1, 16, 1, A.shroomlight);
      return true;
    case 'monument':
      box(-17, -2, -17, 17, 6, 17, A.prismarine);
      box(-11, 6, -11, 11, 12, 11, A.dark_prismarine);
      box(-4.5, 12, -4.5, 4.5, 18, 4.5, A.sea_lantern ?? A.glowstone);
      return true;
    case 'lighthouse':
      box(-4, -3, -4, 4, 3, 4, A.stone_brick);
      box(-3, 3, -3, 3, 11, 3, A.wool_red);
      box(-2.5, 11, -2.5, 2.5, 20, 2.5, A.wool_white);
      box(-2.5, 20, -2.5, 2.5, 25, 2.5, A.glowstone);
      box(-2, 25, -2, 2, 27, 2, A.wool_red);
      return true;
    case 'windmill':
      box(-4, -3, -4, 4, 4, 4, A.stone_brick);
      box(-2.4, 4, -2.4, 2.4, 16, 2.4, A.planks);
      box(-8, 11.5, -4, 8, 14.5, -2.5, A.wool_white);
      box(-1.5, 5, -4, 1.5, 21, -2.5, A.wool_white);
      return true;
    case 'lavaspire': {
      const H = 24 + Math.floor(st.r * 20);
      box(-4.5, -2, -4.5, 4.5, H * 0.45, 4.5, A.netherrack);
      box(-2.5, H * 0.45, -2.5, 2.5, H, 2.5, A.netherrack);
      box(-1.5, H, -1.5, 1.5, H + 2, 1.5, A.glowstone);
      box(-0.8, 0, 2.5, 0.8, H * 0.78, 4.2, A.lava);
      return true;
    }
    case 'obsidian_spire': {
      const H = 22 + Math.floor(st.r * 18);
      box(-3.5, -2, -3.5, 3.5, H * 0.5, 3.5, A.obsidian);
      box(-2, H * 0.5, -2, 2, H, 2, A.obsidian);
      box(-1, H, -1, 1, H + 2, 1, A.glowstone);
      return true;
    }
    case 'nether_fortress_arch':
      box(-8.5, -3, -2.5, -5.5, 17, 2.5, A.blackstone ?? A.nether_brick);
      box(5.5, -3, -2.5, 8.5, 17, 2.5, A.blackstone ?? A.nether_brick);
      box(-7, 13, -2.5, 7, 16, 2.5, A.nether_brick);
      box(-7.5, 17, -1, -6.5, 19, 1, A.glowstone);
      box(6.5, 17, -1, 7.5, 19, 1, A.glowstone);
      return true;
    case 'bastion_bridge':
      box(-3.5, 6, -30, 3.5, 9, 30, A.blackstone ?? A.nether_brick);
      box(-3.5, -4, -27, 3.5, 16, -23, A.nether_brick);
      box(-3.5, -4, 23, 3.5, 16, 27, A.nether_brick);
      return true;
    case 'soul_fossil':
      box(-10, 0, -5, 10, 9.5, 5, A.calcite ?? A.silver_sand);
      box(-11, 0, -4, -9, 4, 4, A.soul_lantern ?? A.blue_ice);
      return true;
    case 'ancient_portal': {
      const brickT = A.deepslate_bricks ?? A.obsidian, soulT = A.soul_lantern ?? A.blue_ice;
      box(-12, -2, -2.5, -8.5, 21, 2.5, brickT);
      box(8.5, -2, -2.5, 12, 21, 2.5, brickT);
      box(-13, 18, -2.5, 13, 24, 2.5, brickT);
      box(-3.5, 20, -2.8, 3.5, 22, 2.8, soulT);
      return true;
    }
    case 'ancient_viaduct': {
      const brickT = A.deepslate_bricks ?? A.obsidian, soulT = A.soul_lantern ?? A.blue_ice;
      box(-11.5, -4, -2, -8.5, 21, 2, brickT);
      box(-1.5, -4, -2, 1.5, 13, 2, brickT);
      box(8.5, -4, -2, 11.5, 13, 2, brickT);
      box(-13, 11, -2.2, 13, 14, 2.2, brickT);
      box(-11, 14, -1, -9, 16, 1, soulT);
      return true;
    }
    case 'torii_shrine':
      box(-6.5, -3, -1.5, -4.5, 12, 1.5, A.crimson_stem);
      box(4.5, -3, -1.5, 6.5, 12, 1.5, A.crimson_stem);
      box(-8.5, 11, -1.8, 8.5, 14, 1.8, A.crimson_stem);
      box(-9.5, 13.5, -2, 9.5, 15, 2, A.darkoak);
      return true;
    case 'hoodoo': {
      const H = 18 + Math.floor(st.r * 8);
      box(-6, -3, -6, 6, 3, 6, A.tc_orange);
      box(-2.4, 3, -2.4, 2.4, H * 0.72, 2.4, A.tc_red);
      box(-4.2, H * 0.72, -4.2, 4.2, H + 1, 4.2, A.tc_yellow);
      box(3.5, 3, -2, 7.5, H * 0.62, 2, A.tc_orange);
      return true;
    }
    case 'mesa_arch': {
      const span = 9 + Math.floor(st.r * 3), H = 14 + Math.floor(st.r * 6);
      box(-span - 2, -4, -2.5, -span + 2.5, H, 2.5, A.tc_orange);
      box(span - 2.5, -4, -2.5, span + 2, H, 2.5, A.tc_red);
      box(-span - 1, H - 3.5, -2.2, span + 1, H + 1.5, 2.2, A.tc_yellow);
      return true;
    }
    case 'coral_arch': {
      const span = 8 + Math.floor(st.r * 3), H = 14 + Math.floor(st.r * 4);
      box(-span - 1.5, -3, -2, -span + 2, H, 2, A.coral_pink);
      box(span - 2, -3, -2, span + 1.5, H, 2, A.coral_blue);
      box(-span, H - 3, -2, span, H + 1.5, 2, A.coral_yellow);
      box(-2, H + 1.5, -1.5, 2, H + 4, 1.5, A.sea_lantern ?? A.glowstone);
      return true;
    }
    case 'sandstone_arch': case 'ice_arch': case 'prismarine_arch': {
      const span = 6 + Math.floor(st.r * 3), H = 8 + Math.floor(st.r * 5);
      const t = st.type === 'sandstone_arch' ? A.sandstone_block
        : st.type === 'ice_arch' ? A.packed_ice : A.prismarine;
      box(-span - 1, -2, -1.5, -span + 1.5, H, 1.5, t);
      box(span - 1.5, -2, -1.5, span + 1, H, 1.5, t);
      box(-span, H - 2.5, -1.5, span, H + 1, 1.5, t);
      return true;
    }
    case 'glacial_ridge': case 'iceberg': case 'ice_spire_cluster': {
      const H = 12 + Math.floor(st.r * 14);
      box(-6, -2, -4, 6, H * 0.55, 4, A.packed_ice);
      box(-3.5, H * 0.55, -2.5, 3.5, H, 2.5, A.blue_ice);
      box(-2, H, -1.5, 2, H + 2, 1.5, A.snow);
      return true;
    }
    case 'rock_spire': case 'sea_stack': {
      const H = 10 + Math.floor(st.r * 12);
      box(-4, -3, -4, 4, H * 0.55, 4, A.stone);
      box(-2.4, H * 0.55, -2.4, 2.4, H, 2.4, st.type === 'sea_stack' ? A.grass : world.st === 'peaks' ? A.snow : A.stone);
      return true;
    }
    case 'waterfall_cliff': case 'lush_waterfall': {
      const H = 14 + Math.floor(st.r * 8);
      box(-5.5, -2, -4, 5.5, H, 0.5, st.type === 'lush_waterfall' ? A.moss : A.stone);
      box(-1.5, 0, 0.4, 1.5, H, 1.6, A.water);
      return true;
    }
    case 'dripstone_cluster': {
      const dripT = A.dripstone ?? A.tc_brown;
      box(-6, -2, -6, 6, 7, 6, dripT);
      box(-3, 7, -3, 3, 20, 3, dripT);
      box(-1.5, 20, -1.5, 1.5, 30, 1.5, dripT);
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
    case 'shroom_grove':
      box(-1.5, -1, -1.5, 1.5, 11, 1.5, A.mush_stem);
      box(-5.5, 11, -5.5, 5.5, 14.5, 5.5, A.mush_red);
      box(-1.5, 10, -1.5, 1.5, 11, 1.5, A.shroomlight);
      box(4, 6, 1, 9, 8.5, 6, A.mush_brown);
      return true;
    case 'sailboat':
      box(-6, 0, -2, 6, 2, 2, A.planks);
      box(0, 2, -0.5, 4.5, 11, 0.8, A.wool_white);
      return true;
    case 'bridge':
      box(-2.5, 4, -36, 2.5, 7, 36, A.nether_brick);
      return true;
    case 'plains_cottage': case 'taiga_cabin': case 'coastal_villa': {
      const wall = st.type === 'coastal_villa' ? A.wool_white : st.type === 'taiga_cabin' ? A.pine : A.planks;
      const roof = st.type === 'coastal_villa' ? A.brick : st.type === 'taiga_cabin' ? A.pine_planks : A.darkoak;
      box(-5, -2, -4, 5, 5, 4, wall);
      box(-5.5, 5, -4.5, 5.5, 8, 4.5, roof);
      return true;
    }
    case 'woodland_tower':
      box(-4.5, -2, -4.5, 4.5, 11, 4.5, A.darkoak);
      box(-5.5, 11, -5.5, 5.5, 14, 5.5, A.cobble);
      return true;
    case 'cherry_pagoda':
      box(-5.5, -3, -5.5, 5.5, 5, 5.5, A.crimson_stem);
      box(-7.5, 5, -7.5, 7.5, 7, 7.5, A.darkoak);
      box(-4.2, 7, -4.2, 4.2, 13, 4.2, A.wool_white);
      box(-6, 13, -6, 6, 15, 6, A.cherry_leaves_o);
      box(-2.5, 15, -2.5, 2.5, 21, 2.5, A.crimson_stem);
      return true;
    case 'mineshaft_portal':
      box(-5, -2, -3, 5, 6, 3, A.tc_orange);
      box(-3, 0, 2.5, 3, 5, 4, A.darkoak);
      return true;
    case 'ruined_portal':
      box(-5, -1, -1.5, 5, 13, 1.5, A.obsidian);
      box(-2.5, 2, -1, 2.5, 10, 1, A.amethyst ?? A.coral_purple);
      return true;
    case 'stone_aqueduct':
      box(-16, 11, -2.5, 16, 14.5, 2.5, A.stone_brick);
      box(-15, -4, -2.2, -12, 11, 2.2, A.stone_brick);
      box(-2, -4, -2.2, 2, 11, 2.2, A.mossycobble);
      box(12, -4, -2.2, 15, 11, 2.2, A.stone_brick);
      box(-15.5, 14, -1, 15.5, 15, 1, A.water);
      return true;
    case 'stone_watchtower':
      box(-4.5, -4, -4.5, 4.5, 14, 4.5, A.stone_brick);
      box(-5.5, 14, -5.5, 5.5, 17, 5.5, A.cobble);
      box(-3, 17, -3, 3, 21, 3, A.pine_planks);
      box(-1.2, 17.5, -1.2, 1.2, 19.5, 1.2, A.lantern ?? A.glowstone);
      return true;
    case 'woodland_manor':
      box(-9, -4, -6, 9, 10, 6, A.darkoak);
      box(-9.5, 10, -6.5, 9.5, 15, 6.5, A.cobble);
      box(-3, 10, -7, 3, 17, 7, A.darkoak);
      box(-1.5, 3, -6.3, 1.5, 7, -5.8, A.glowstone);
      return true;
    case 'taiga_watchtower':
      box(-4, -4, -4, 4, 4, 4, A.mossycobble);
      box(-3, 4, -3, 3, 16, 3, A.pine);
      box(-5, 15, -5, 5, 17, 5, A.pine_planks);
      box(-4, 17, -4, 4, 21, 4, A.darkoak);
      return true;
    case 'alpine_castle':
      box(-7, -4, -6, 7, 10, 6, A.stone_brick);
      box(-6.5, 10, -5.5, -1.5, 20, -0.5, A.stone_brick);
      box(-7, 20, -6, -1, 23, 0, A.wool_red);
      box(-4.8, 16.5, -3.8, -3.2, 19, -2.2, A.glowstone);
      return true;
    case 'cherry_pavilion':
      box(-7, -3, -7, 7, 1, 7, A.stone_brick);
      box(-4.5, 1, -4.5, 4.5, 7, 4.5, A.crimson_stem);
      box(-6.5, 7, -6.5, 6.5, 9.5, 6.5, A.darkoak);
      box(-3.5, 9.5, -3.5, 3.5, 12, 3.5, A.cherry_leaves_o);
      return true;
    case 'alpine_observatory':
      box(-6, -4, -6, 6, 8, 6, A.stone_brick);
      box(-4.5, 8, -4.5, 4.5, 17, 4.5, A.packed_ice);
      box(-3.5, 17, -3.5, 3.5, 21.5, 3.5, A.sea_lantern ?? A.glowstone);
      box(-2, 21.5, -2, 2, 24, 2, A.snow);
      return true;
    case 'ice_cathedral':
      box(-8, -4, -6, 8, 12, 6, A.packed_ice);
      box(-7.5, 12, -4, -4, 23, 4, A.blue_ice);
      box(4, 12, -4, 7.5, 23, 4, A.blue_ice);
      box(-3, 12, -3, 3, 27, 3, A.blue_ice);
      box(-1.5, 15, -3.3, 1.5, 22, 3.3, A.sea_lantern ?? A.glowstone);
      return true;
    case 'frozen_beacon':
      box(-4.5, -4, -4.5, 4.5, 5, 4.5, A.stone_brick);
      box(-3.2, 5, -3.2, 3.2, 16, 3.2, A.packed_ice);
      box(-2.8, 16, -2.8, 2.8, 21, 2.8, A.sea_lantern ?? A.glowstone);
      box(-2.2, 21, -2.2, 2.2, 23.5, 2.2, A.snow);
      return true;
    case 'mineshaft_trestle':
      box(-14, 7, -2.2, 14, 9.5, 2.2, A.darkoak);
      box(-12, -4, -2, -9, 7, 2, A.darkoak);
      box(9, -4, -2, 12, 7, 2, A.darkoak);
      box(-3.5, 9.5, -3.5, 3.5, 17, 3.5, A.planks);
      box(-4, 17, -4, 4, 19.5, 4, A.tc_brown);
      return true;
    case 'desert_obelisk':
      box(-9, -4, -2.5, -5, 20, 2.5, A.sandstone_block);
      box(5, -4, -2.5, 9, 20, 2.5, A.sandstone_block);
      box(-8, 20, -1.5, -6, 22.5, 1.5, A.glowstone);
      box(6, 20, -1.5, 8, 22.5, 1.5, A.glowstone);
      return true;
    case 'jungle_ziggurat':
      box(-12, -4, -12, 12, 5, 12, A.mossycobble);
      box(-8.5, 5, -8.5, 8.5, 10, 8.5, A.stone_brick);
      box(-5, 10, -5, 5, 15, 5, A.mossycobble);
      box(-2.5, 15, -2.5, 2.5, 19, 2.5, A.shroomlight);
      return true;
    case 'bamboo_grove':
      box(-4, -2, -4, 4, 6, 4, A.jungle_planks);
      box(-5, 6, -5, 5, 8, 5, A.jungleleaves_o);
      box(-6, 0, -5, -4, 15, -3, A.cactus);
      box(4, 0, 3, 6, 16, 5, A.cactus);
      return true;
    case 'bastion_keep':
      box(-9, -4, -9, 9, 17, 9, A.blackstone ?? A.nether_brick);
      box(-9.5, 17, -9.5, -5, 23, -5, A.gilded_blackstone ?? A.nether_brick);
      box(5, 17, 5, 9.5, 23, 9.5, A.gilded_blackstone ?? A.nether_brick);
      box(-1.5, 0, -9.5, 1.5, 16, -8.5, A.lava);
      box(-1.5, 0, 8.5, 1.5, 16, 9.5, A.lava);
      return true;
    case 'shipwreck':
      box(-13, -1, -3.5, 13, 5, 3.5, A.pine_planks);
      box(-13, 4, -3.5, -7, 9, 3.5, A.sea_lantern ?? A.glowstone);
      box(-2, 5, -0.8, 0, 18, 0.8, A.tree);
      box(-2, 9, -4.5, 0, 16, 4.5, A.wool_white);
      return true;
  }
  return false;
}

export function pickStructure(world, gx, gz) {
  if (world._fixedStructs) {
    const fx = world._fixedStructs.get(gx + ',' + gz);
    if (fx) return fx;
  }
  const B = world.B, A = world.A, G = world.structGrid, seed = B.seed + 77;
  if (hash2(gx, gz, seed) > (SPAWN_CHANCE[world.st] ?? 0.72)) return null;
  const x = Math.floor(gx * G + G * 0.14 + hash2(gx, gz, seed + 1) * G * 0.72);
  const z = Math.floor(gz * G + G * 0.14 + hash2(gx, gz, seed + 2) * G * 0.72);
  const c = world.column(x, z);
  // Bring landmarks dramatically close to track shoulders while keeping clear track & camera clearance
  const minD = world.st === 'deepdark' ? 23 : world.st === 'shore' ? 22 : 25;
  if (c.d < minD || c.smooth) return null;
  const cr = world.track.cross;
  if (cr && Math.abs(x - cr.x) < 75 && Math.abs(z - cr.z) < 75) {
    if (world.track._nearWin(x + 0.5, z + 0.5, cr.iUp, world.track.qb).d < minD + 4) return null;
  }
  const r = hash2(gx, gz, seed + 3), dir = hash2(gx, gz, seed + 4) < 0.5 ? 0 : 1;
  let type = null;
  switch (world.st) {
    case 'desert':
      if (c.band) type = r < 0.38 ? 'desert_obelisk' : r < 0.80 ? 'sandstone_arch' : 'boulder';
      else type = r < 0.26 ? 'pyramid' : r < 0.48 ? 'desert_obelisk' : r < 0.68 ? 'desert_oasis' : r < 0.84 ? 'sandstone_arch' : r < 0.94 ? 'well' : 'fossil';
      break;
    case 'jungle':
      type = c.fluid ? null : r < 0.28 ? 'jungle_ziggurat' : r < 0.50 ? 'waterfall_cliff' : r < 0.70 ? 'temple' : r < 0.88 ? 'bamboo_grove' : 'mossy_arch';
      break;
    case 'taiga':
      type = c.fluid ? null : c.top === A.snow ? 'rock_spire' : r < 0.28 ? 'taiga_watchtower' : r < 0.52 ? 'taiga_cabin' : r < 0.74 ? 'waterfall_cliff' : r < 0.90 ? 'rock_spire' : 'stone_ruin';
      break;
    case 'nether': {
      const nz = typeof world.netherZone === 'function' ? world.netherZone(c.s) : 'crimson';
      if (c.fluid === 2) {
        type = nz === 'fortress' ? (r < 0.62 ? 'bastion_bridge' : r < 0.85 ? 'bridge' : 'lavaspire')
          : r < 0.36 ? 'bastion_bridge' : r < 0.58 ? 'bridge' : r < 0.82 ? 'lavaspire' : 'obsidian_spire';
      } else if (nz === 'fortress') {
        type = r < 0.38 ? 'bastion_keep' : r < 0.66 ? 'nether_fortress_arch' : r < 0.86 ? 'bastion_bridge' : 'ruined_portal';
      } else if (nz === 'soul') {
        type = r < 0.58 ? 'soul_fossil' : r < 0.82 ? 'basalt_cluster' : 'ruined_portal';
      } else if (nz === 'basalt') {
        type = r < 0.44 ? 'basalt_cluster' : r < 0.74 ? 'lavaspire' : 'obsidian_spire';
      } else {
        type = r < 0.28 ? 'bastion_keep' : r < 0.52 ? 'nether_fortress_arch' : r < 0.74 ? 'lavaspire' : r < 0.90 ? 'ruined_portal' : 'obsidian_spire';
      }
      break;
    }
    case 'shore':
      if (c.fluid === 1) {
        // Keep Monaco's inner harbor bay open & scenic (boats are strictly limited to the 6 curated yachts in _fixedStructs)
        const innerBay = x > -260 && x < 440 && z > 30 && z < 600;
        if (innerBay) type = (c.h < world.water - 4 && r < 0.22) ? 'reef' : null;
        else type = c.h < world.water - 3 ? (r < 0.35 ? 'sea_stack' : r < 0.60 ? 'reef' : r < 0.78 ? 'buoy' : null) : null;
      } else {
        // Exactly ONE lighthouse is placed on the harbor headland via _fixedStructs (never spawn random lighthouses!)
        type = r < 0.48 ? 'coastal_villa' : r < 0.76 ? 'waterfall_cliff' : 'rock_spire';
      }
      break;
    case 'ocean': {
      const oz = typeof world.oceanZone === 'function' ? world.oceanZone(c.s) : 'coral_reef';
      if (oz === 'coral_reef') {
        type = r < 0.36 ? 'coral_arch' : r < 0.72 ? 'reef' : r < 0.88 ? 'ruins' : 'prismarine_arch';
      } else if (oz === 'ruins') {
        type = r < 0.48 ? 'ruins' : r < 0.74 ? 'coral_arch' : r < 0.90 ? 'reef' : 'prismarine_arch';
      } else if (oz === 'kelp_shipwreck') {
        type = r < 0.46 ? 'shipwreck' : r < 0.74 ? 'reef' : r < 0.90 ? 'ruins' : 'coral_arch';
      } else {
        type = r < 0.42 ? 'monument' : r < 0.76 ? 'prismarine_arch' : 'ruins';
      }
      break;
    }
    case 'darkforest':
      type = c.fluid ? null : r < 0.28 ? 'woodland_manor' : r < 0.56 ? 'shroom_grove' : r < 0.80 ? 'woodland_tower' : r < 0.93 ? 'mossy_arch' : 'fallen_giant';
      break;
    case 'cherry':
      type = c.fluid ? null : r < 0.30 ? 'cherry_pagoda' : r < 0.56 ? 'torii_shrine' : r < 0.80 ? 'cherry_pavilion' : r < 0.92 ? 'waterfall_cliff' : 'cherry_pond';
      break;
    case 'meadow':
      type = c.fluid ? null : r < 0.28 ? 'alpine_castle' : r < 0.52 ? 'windmill' : r < 0.74 ? 'plains_cottage' : r < 0.90 ? 'waterfall_cliff' : 'stone_ruin';
      break;
    case 'plains':
      type = c.fluid ? null : r < 0.26 ? 'stone_aqueduct' : r < 0.52 ? 'windmill' : r < 0.72 ? 'stone_watchtower' : r < 0.90 ? 'plains_cottage' : 'stone_ruin';
      break;
    case 'peaks':
      type = c.fluid ? null : r < 0.26 ? 'alpine_observatory' : r < 0.52 ? 'glacial_ridge' : r < 0.72 ? 'ice_spire_cluster' : r < 0.88 ? 'ice_arch' : 'taiga_cabin';
      break;
    case 'badlands':
      type = c.fluid ? null : r < 0.26 ? 'mesa_arch' : r < 0.52 ? 'hoodoo' : r < 0.76 ? 'mineshaft_trestle' : r < 0.92 ? 'mineshaft_portal' : 'fossil';
      break;
    case 'arctic':
      type = c.top === A.ice
        ? (r < 0.28 ? 'ice_cathedral' : r < 0.56 ? 'iceberg' : r < 0.78 ? 'frozen_beacon' : 'ice_arch')
        : (r < 0.26 ? 'ice_cathedral' : r < 0.48 ? 'frozen_beacon' : r < 0.66 ? 'ice_spire_cluster' : r < 0.84 ? 'igloo' : 'ice_arch');
      break;
    case 'deepdark': {
      const sub = typeof world.caveSubZone === 'function' ? world.caveSubZone(c.s) : (typeof world.caveZone === 'function' ? world.caveZone(c.s) : 'ancient_city');
      if (sub === 'ancient_city') type = r < 0.44 ? 'ancient_portal' : r < 0.78 ? 'ancient_viaduct' : 'sculk_shrine';
      else if (sub === 'ancient_viaducts') type = r < 0.56 ? 'ancient_viaduct' : r < 0.84 ? 'ancient_portal' : 'sculk_shrine';
      else if (sub === 'dripstone_cathedral') type = r < 0.78 ? 'dripstone_cluster' : 'magma_fissure';
      else if (sub === 'lava_dripstone') type = r < 0.54 ? 'magma_fissure' : 'dripstone_cluster';
      else if (sub === 'amethyst_geode') type = r < 0.78 ? 'amethyst_geode' : 'dripstone_cluster';
      else type = r < 0.72 ? 'lush_waterfall' : 'dripstone_cluster';
      break;
    }
  }
  if (!type) return null;
  if (LARGE_STRUCTS.has(type) && c.d < 36) return null;
  if (type === 'ancient_portal' && c.d < 29) return null;
  if (type === 'bridge' || type === 'bastion_bridge') {
    for (const e of [-42, 42]) {
      const ex = dir ? x : x + e, ez = dir ? z + e : z;
      if (world.track.near(ex, ez, false).d < 34) return null;
    }
  } else if (type === 'stone_aqueduct' || type === 'mineshaft_trestle') {
    for (const e of [-18, 18]) {
      const ex = dir ? x : x + e, ez = dir ? z + e : z;
      if (world.track.near(ex, ez, false).d < 26) return null;
    }
  }
  const sy = (type === 'sailboat' || type === 'buoy') ? Math.floor(world.water) : Math.floor(c.h);
  return { type, x, z, y: sy, r, dir, key: gx + ',' + gz };
}

export function buildStructure(world, st) {
  const A = world.A, vox = new Map();
  const put = (dx, dy, dz, t) => { if (dx < -127 || dx > 127 || dz < -127 || dz > 127 || dy < -63 || dy > 190) return; vox.set(vkey(dx, dy, dz), t); };
  const del = (dx, dy, dz) => vox.delete(vkey(dx, dy, dz));
  const box = (x0, y0, z0, x1, y1, z1, t) => {
    const fn = typeof t === 'function';
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++)
        for (let z = z0; z <= z1; z++) put(x, y, z, fn ? t(x, y, z) : t);
  };
  const h = (a, b, c) => hash2(st.x + a * 7 + c * 3, st.z + b * 13 + c * 5, 31);
  const rot = (x, z) => (st.dir ? [z, x] : [x, z]);

  switch (st.type) {
    case 'pyramid': {
      // Monumental Stepped Sandstone Pyramid with glowing desert beacon summit, corner pylon braziers & ceremonial portal!
      const H = 18;
      const lanT = A.lantern ?? A.glowstone;
      box(-H, -6, -H, H, -1, H, A.sandstone);
      for (let l = 0; l <= H; l++) {
        const s = H - l;
        const t = l === 4 || l === 9 || l === 14 ? A.desert_stone_brick
          : l === 11 || l === 16 ? A.tc_orange
          : l === H ? A.gilded_blackstone ?? A.tc_yellow
          : A.sandstone_block;
        box(-s, l, -s, s, l, s, t);
      }
      // Glowing desert capstone beacon crown
      box(-1, H + 1, -1, 1, H + 1, 1, A.tc_orange);
      put(0, H + 2, 0, A.glowstone);
      put(0, H + 3, 0, A.shroomlight);
      // Recessed ceremonial entrance doorway framed by sandstone arch & twin blazing torch braziers
      for (let y = 0; y < 6; y++) for (let k = -2; k <= 2; k++) for (let d = 0; d < 6; d++) {
        if (Math.abs(k) === 2 && y === 5) continue;
        const [a, b] = rot(k, -H + d); del(a, y, b);
      }
      for (const s of [-3, 3]) {
        const [px, pz] = rot(s, -H - 1);
        for (let y = -2; y <= 6; y++) put(px, y, pz, y === 6 ? A.tc_orange : y % 3 === 0 ? A.desert_stone_brick : A.sandstone_block);
        put(px, 7, pz, A.glowstone); put(px, 8, pz, lanT);
      }
      // Four monumental sandstone corner pylon towers crowned with glowing desert braziers
      for (const [a, b] of [[-H, -H], [H, -H], [-H, H], [H, H]]) {
        box(a - 1, -3, b - 1, a + 1, 9, b + 1, (x, y) => (y === 9 ? A.tc_orange : y === 5 ? A.desert_stone_brick : A.desert_sandstone));
        put(a, 10, b, A.glowstone);
        put(a, 11, b, lanT);
      }
      break;
    }
    case 'well':
      box(-3, -3, -3, 3, 0, 3, A.sandstone); box(-2, 1, -2, 2, 1, 2, A.sandstone_block);
      del(0, 1, 0); del(0, 0, 0); put(0, 0, 0, A.water);
      for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) box(a, 2, b, a, 4, b, A.sandstone);
      box(-2, 5, -2, 2, 5, 2, A.sandstone_block);
      break;
    case 'temple': {
      const tiers = [[8, 5], [6, 4], [4, 4]];
      let y0 = 0;
      box(-9, -6, -9, 9, -1, 9, A.mossycobble);
      for (const [s, hh] of tiers) {
        box(-s, y0, -s, s, y0 + hh - 1, s, (x, y, z) => (h(x, z, y) < 0.5 ? A.mossycobble : A.cobble));
        y0 += hh;
      }
      for (let y = 0; y < 3; y++) for (let k = -1; k <= 1; k++) { const [a, b] = rot(k, -8); del(a, y, b); const [c, d] = rot(k, -7); del(c, y, d); }
      for (let i = 0; i < 32; i++) {
        const side = Math.floor(h(i, 1, 2) * 4), pos = Math.floor(h(i, 2, 3) * 15) - 7, len = 2 + Math.floor(h(i, 3, 4) * 6);
        const [a, b] = side === 0 ? [pos, -9] : side === 1 ? [pos, 9] : side === 2 ? [-9, pos] : [9, pos];
        for (let y = 0; y < len; y++) put(a, 5 - y, b, A.vine);
      }
      box(-1, y0, -1, 1, y0 + 1, 1, A.mossycobble);
      put(0, y0 + 2, 0, A.shroomlight);
      break;
    }
    case 'shipwreck': {
      // Grand Sunken Galleon Shipwreck with elevated sea-lantern captain's stern, twin broken masts, tattered sails & coral reef encrustation!
      const L = 12 + Math.floor(st.r * 4);
      const chestT = A.chest_front ?? A.planks;
      const slT = A.sea_lantern ?? A.glowstone;
      const lanT = A.lantern ?? slT;
      const cs = [A.coral_pink, A.coral_blue, A.coral_yellow, A.coral_purple, A.coral_red ?? A.coral_pink];
      for (let a = -L; a <= L; a++) {
        const w = a > L - 5 ? Math.max(0, 4 - (a - (L - 5))) : 4;
        if (h(a, 0, 1) < 0.06) continue;
        const tilt = Math.round((a + L) * 0.12);
        for (let b = -w; b <= w; b++) {
          const [px, pz] = rot(a, b), wall = Math.abs(b) === w;
          put(px, tilt - 1, pz, A.darkoak);
          put(px, tilt, pz, A.planks);
          if (wall || a === -L) {
            put(px, tilt + 1, pz, A.planks);
            put(px, tilt + 2, pz, h(a, b, 2) > 0.30 ? A.pine_planks : A.darkoak);
            if (a < -L + 7) put(px, tilt + 3, pz, A.pine_planks);
          }
        }
      }
      // Elevated glowing sea-lantern stern castle & captain's quarters
      for (let a = -L; a <= -L + 6; a++) {
        for (let b = -3; b <= 3; b++) {
          const wall = Math.abs(b) === 3 || a === -L || a === -L + 6;
          const [px, pz] = rot(a, b);
          for (let y = 3; y <= 7; y++) {
            if (!wall && y < 7) continue;
            const sternWin = a === -L && (y === 4 || y === 5) && Math.abs(b) <= 2;
            const sideWin = Math.abs(b) === 3 && y === 5 && a === -L + 3;
            put(px, y, pz, (sternWin || sideWin) ? slT : y === 7 ? A.darkoak : A.pine_planks);
          }
        }
      }
      // Stern rail sea-lantern beacons & treasure chests on deck
      for (const sb of [-3, 0, 3]) {
        const [lx, lz] = rot(-L, sb);
        put(lx, 8, lz, sb === 0 ? slT : lanT);
      }
      const [tx1, tz1] = rot(-L + 8, -1); put(tx1, 2, tz1, chestT);
      const [tx2, tz2] = rot(-L + 8, 1); put(tx2, 2, tz2, chestT); put(tx2, 3, tz2, slT);
      // Twin tall masts + billowing tattered red & white wool galleon sails!
      for (const [ma, mh, sw] of [[-1, 17, 4], [6, 13, 3]]) {
        const [mx, mz] = rot(ma, 0);
        for (let y = 2; y <= mh; y++) put(mx, y, mz, A.tree);
        for (let y = Math.floor(mh * 0.45); y <= mh - 2; y++) for (let s = -sw; s <= sw; s++) {
          if (h(s, y, ma + 5) < 0.24) continue;
          const [sx, sz] = rot(ma, s);
          put(sx, y, sz, (y === Math.floor(mh * 0.65) || Math.abs(s) === sw) ? A.wool_red : A.wool_white);
        }
      }
      // Vibrant coral & sea-pickle clusters encrusting the sunken hull
      for (let i = 0; i < 8; i++) {
        const ca = -L + 2 + Math.floor(h(i, 1, 22) * (L * 2 - 4));
        const cb = (i & 1) ? 4 : -4;
        const [cx, cz] = rot(ca, cb);
        const ct = cs[i % cs.length];
        put(cx, 1, cz, ct); put(cx, 2, cz, ct);
        if (A.sea_pickle != null) put(cx, 3, cz, A.sea_pickle);
      }
      break;
    }
    case 'ruins': {
      // Iconic Minecraft Underwater Sandstone & Stone-Brick Ocean Ruins with doorway, treasure chests, barrels & vibrant coral! (Screenshot #5!)
      const R = 5 + Math.floor(st.r * 2);
      const slT = A.sea_lantern ?? A.glowstone;
      const chestT = A.chest_front ?? A.planks;
      const cs = [A.coral_pink, A.coral_blue, A.coral_yellow, A.coral_purple, A.coral_red ?? A.coral_pink];
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        const edge = Math.abs(x) === R || Math.abs(z) === R;
        const door = z === R && Math.abs(x) <= 1;
        put(x, 0, z, h(x, z, 3) < 0.55 ? A.sandstone_block : A.stone_brick);
        if (edge && !door) {
          const corner = Math.abs(x) === R && Math.abs(z) === R;
          const top = (corner ? 6 : 3) + Math.floor(h(x, z, 4) * 3);
          for (let y = 1; y <= top; y++) {
            const tile = (y === 1 && h(x, y, z) < 0.25) ? A.mossycobble
              : (y === top && h(x, z, 8) < 0.35) ? cs[Math.floor(h(x, y, z) * 5)]
              : h(x, y, z) < 0.52 ? A.sandstone_block : A.stone_brick;
            put(x, y, z, tile);
          }
        }
      }
      // Partial weathered roof lintels + treasure chests & barrel inside the ruins courtyard!
      for (let x = -R + 1; x <= R - 1; x++) { put(x, 5, -R, A.sandstone); put(x, 4, R, Math.abs(x) <= 1 ? A.sandstone_block : A.stone_brick); }
      put(-2, 1, 0, chestT);
      put(2, 1, -1, chestT);
      put(0, 1, -2, A.planks);
      put(0, 1, 0, slT);
      // Vibrant coral clusters encrusting the outer ruin corners
      for (const [cx, cz] of [[-R - 1, R - 1], [R + 1, -R + 1], [R + 1, R - 1]]) {
        const ct = cs[Math.floor(h(cx, cz, 9) * 5)];
        put(cx, 0, cz, ct); put(cx, 1, cz, ct); put(cx, 2, cz, ct);
      }
      break;
    }
    case 'monument': {
      // Grand Prismarine Ocean Monument with carved prismarine bricks, colonnade archway wings, glowing aqua sea-lantern core & guardian towers!
      const pbT = A.prismarine_bricks ?? A.prismarine;
      const slT = A.sea_lantern ?? A.glowstone;
      const H = 13;
      // Stepped grand prismarine citadel pyramid
      for (let l = 0; l <= H; l++) {
        const sz = 17 - l;
        for (let x = -sz; x <= sz; x++) for (let z = -sz; z <= sz; z++) {
          if (l > 0 && Math.max(Math.abs(x), Math.abs(z)) < sz - 1) continue;
          // Recessed colonnade entrance archways on front & back
          if (l <= 5 && Math.abs(x) <= 3 && Math.abs(z) === sz && ((x & 1) === 0 || l <= 3)) continue;
          const lantern = (l === 3 || l === 7 || l === 11) && (Math.abs(x) === sz || Math.abs(z) === sz) && ((Math.abs(x) + Math.abs(z)) % 4 === 0);
          put(x, l, z, lantern ? slT : l % 3 === 2 ? A.dark_prismarine : (l & 1) ? pbT : A.prismarine);
        }
      }
      // Corner guardian spire towers crowned with blazing aqua sea-lantern cores
      for (const [a, b] of [[-16, -16], [16, -16], [-16, 16], [16, 16]]) {
        box(a - 1, -3, b - 1, a + 1, 16, b + 1, (x, y) => (y > 13 ? slT : (y % 3 === 0 ? A.dark_prismarine : pbT)));
        put(a, 17, b, A.dark_prismarine);
      }
      // Grand temple crown & multi-story glowing Sea Lantern guardian core!
      box(-5, H, -5, 5, H + 6, 5, (x, y, z) => {
        const edge = Math.abs(x) === 5 || Math.abs(z) === 5;
        const corner = Math.abs(x) === 5 && Math.abs(z) === 5;
        if (edge && !corner && y >= H + 1 && y <= H + 4 && (Math.abs(x) <= 2 || Math.abs(z) <= 2)) return slT;
        return edge ? ((y & 1) ? pbT : A.dark_prismarine) : slT;
      });
      box(-3, H + 7, -3, 3, H + 7, 3, A.dark_prismarine);
      put(0, H + 8, 0, slT);
      // Glowing sea-pickle & coral accents flanking the grand entrance
      for (const sx of [-5, 5]) for (const sz of [-18, 18]) {
        put(sx, 0, sz, A.coral_blue); put(sx, 1, sz, A.coral_pink);
        if (A.sea_pickle != null) put(sx, 2, sz, A.sea_pickle);
      }
      break;
    }
    case 'boulder': {
      const R = 2.2 + st.r * 2.8;
      for (let y = -2; y <= R; y++) for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) {
        if (x * x + z * z + (y * 1.3) ** 2 > R * R + h(x, z, y) * 3) continue;
        const k = world.st, v = h(x, y, z);
        const t = k === 'desert' ? (v < 0.5 ? A.sandstone : A.desert_stone) : k === 'badlands' ? (v < 0.5 ? A.tc_orange : A.tc_red)
          : k === 'arctic' || k === 'peaks' ? (y >= R - 1 ? A.snow : v < 0.5 ? A.stone : A.cobble) : k === 'ocean' || k === 'shore' ? (v < 0.4 ? A.mossycobble : A.stone)
          : v < 0.55 ? A.mossycobble : A.cobble;
        put(x, y, z, t);
      }
      break;
    }
    case 'rock_spire': {
      // dramatic craggy alpine/taiga/coastal rock pinnacle (mossy boulder cairn with trail lantern in taiga)
      const H = 10 + Math.floor(st.r * 14), baseR = 3.2 + st.r * 2.2;
      const snowTop = world.st === 'peaks' || world.st === 'arctic';
      const isTaiga = world.st === 'taiga';
      for (let y = -4; y <= H; y++) {
        const f = Math.max(0, 1 - y / (H + 1));
        const rr = baseR * Math.pow(f, 0.72);
        const lim = Math.ceil(rr + 2);
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          const n = h(x, z, y >> 1) * 1.4;
          if (x * x + z * z > (rr + n) * (rr + n)) continue;
          const v = h(x, y, z);
          const t = snowTop && y >= H - 2 ? A.snow
            : isTaiga && y === H ? A.moss
            : v < 0.25 ? A.cobble
            : v < (isTaiga ? 0.62 : 0.45) && world.st !== 'peaks' ? A.mossycobble
            : A.stone;
          put(x, y, z, t);
        }
      }
      if (isTaiga) {
        // Flanking mossy cairn boulders + glowing alpine trail lantern post
        for (const [bx, bz, bh] of [[-4, 2, 4], [4, -2, 3], [3, 3, 5]]) {
          for (let y = -2; y <= bh; y++) for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
            if (Math.abs(dx) + Math.abs(dz) > (y < bh ? 2 : 1)) continue;
            put(bx + dx, y, bz + dz, y === bh ? A.moss : h(bx + dx, y, bz + dz) < 0.6 ? A.mossycobble : A.cobble);
          }
        }
        const [lx, lz] = rot(0, Math.ceil(baseR) + 2);
        put(lx, 0, lz, A.mossycobble); put(lx, 1, lz, A.pine); put(lx, 2, lz, A.pine);
        put(lx, 3, lz, A.lantern ?? A.shroomlight);
      }
      break;
    }
    case 'sea_stack': {
      // Scenic Mediterranean coastal limestone sea stack with eroded tidal arch notch, mossy waterline & pine crest!
      const H = 11 + Math.floor(st.r * 11), baseR = 4.0 + st.r * 2.5;
      for (let y = -6; y <= H; y++) {
        const f = 1 - Math.max(0, y) / (H + 3);
        const rr = baseR * (0.48 + 0.52 * f);
        const lim = Math.ceil(rr + 2);
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          if (x * x + z * z > (rr + h(x, z, y) * 1.2) ** 2) continue;
          // Natural wave-carved tidal cave arch right above waterline
          const [rx, rz] = rot(x, z);
          if (y >= 0 && y <= 3 && Math.abs(rx) <= 1 && Math.abs(rz) <= Math.ceil(baseR)) continue;
          const v = h(x, y, z);
          put(x, y, z, y === H ? (v < 0.35 ? A.moss : A.grass) : y < 1 ? A.mossycobble : y % 4 === 0 ? A.sandstone : v < 0.25 ? A.cobble : A.stone);
        }
      }
      // Sculpted coastal umbrella pine perched atop the sea stack!
      for (let y = H + 1; y <= H + 4; y++) put(0, y, 0, A.pine);
      for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
        if (dx * dx + dz * dz > 5) continue;
        put(dx, H + 4, dz, A.pine_needles_o);
        if (dx * dx + dz * dz <= 2) put(dx, H + 5, dz, A.pine_needles_o);
      }
      break;
    }
    case 'mossy_arch': {
      // natural mossy stone arch with hanging vines/leaves
      const span = 5 + Math.floor(st.r * 3), H = 6 + Math.floor(st.r * 4);
      const isCherry = world.st === 'cherry', isJungle = world.st === 'jungle';
      for (let a = -span; a <= span; a++) {
        const archY = Math.round(H * Math.cos((a / (span + 1)) * (Math.PI * 0.5)));
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -3 : Math.max(archY - 2, 2);
        for (let y = yMin; y <= archY; y++) {
          for (let b = -1; b <= 1; b++) {
            if (Math.abs(b) === 1 && h(a, y, b) < 0.35) continue;
            const [px, pz] = rot(a, b);
            const v = h(a, y, b + 5);
            const t = y === archY && v < 0.45 ? (isCherry ? A.moss : A.grass) : v < 0.5 ? A.mossycobble : A.stone;
            put(px, y, pz, t);
          }
        }
        if (!pillar && (isJungle || isCherry) && h(a, 2, 9) < 0.45) {
          const [px, pz] = rot(a, h(a, 3, 9) < 0.5 ? -1 : 1);
          const len = 2 + Math.floor(h(a, 4, 9) * 4);
          for (let vy = 1; vy <= len; vy++) put(px, archY - 2 - vy, pz, isCherry ? A.cherry_leaves : A.vine);
        }
      }
      break;
    }
    case 'fallen_giant': {
      // massive hollow/mossy fallen ancient tree trunk
      const L = 7 + Math.floor(st.r * 5);
      const wood = world.st === 'taiga' ? A.pine : world.st === 'darkforest' ? A.darkoak : A.tree;
      for (let a = -L; a <= L; a++) {
        for (let b = -1; b <= 1; b++) {
          for (let y = 0; y <= 1; y++) {
            if (Math.abs(b) === 1 && y === 1 && h(a, b, y) < 0.4) continue;
            const [px, pz] = rot(a, b);
            put(px, y, pz, y === 1 && h(a, b, 7) < 0.3 ? A.moss : wood);
          }
        }
      }
      break;
    }
    case 'cherry_pond': {
      // serene stone-ringed natural spring with cherry blossom lantern boulders
      const R = 5;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        const d2 = x * x + z * z;
        if (d2 <= 10) { put(x, -1, z, A.clay); put(x, 0, z, A.water); }
        else if (d2 <= 22) {
          const v = h(x, z, 2);
          put(x, 0, z, v < 0.45 ? A.mossycobble : v < 0.75 ? A.stone : A.moss);
          if (v < 0.28) put(x, 1, z, v < 0.14 ? A.mossycobble : A.cherry_leaves);
        }
      }
      // small glowing shroomlight garden lantern on one rock
      put(3, 1, 0, A.cobble); put(3, 2, 0, A.shroomlight); put(3, 3, 0, A.cherry_leaves);
      break;
    }
    case 'shroom_grove': {
      // Colossal glowing Giant Mushroom Cathedral on a mossy forest floor with hanging vines & warm lanterns!
      const lanT = A.lantern ?? A.shroomlight;
      // Mossy mound base
      for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) {
        const d2 = x * x + z * z;
        if (d2 > 49) continue;
        put(x, -2, z, A.cobble); put(x, -1, z, A.mossycobble);
        if (d2 <= 36) put(x, 0, z, h(x, z, 2) < 0.65 ? A.moss : A.mossycobble);
      }
      // Towering central cathedral red mushroom (12-14m tall) with thick stem, glowing shroomlight gills & white-spotted dome cap
      const mainH = 11 + Math.floor(st.r * 3);
      for (let y = -1; y <= mainH; y++) {
        const sr = y <= 1 ? 2 : 1;
        for (let dx = -sr; dx <= sr; dx++) for (let dz = -sr; dz <= sr; dz++) {
          if (sr === 2 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
          put(dx, y, dz, A.mush_stem);
        }
      }
      // Glowing gill ring & hanging vines underneath the cathedral cap
      for (let dx = -4; dx <= 4; dx++) for (let dz = -4; dz <= 4; dz++) {
        const d2 = dx * dx + dz * dz;
        if (d2 >= 4 && d2 <= 16) {
          put(dx, mainH, dz, ((Math.abs(dx) + Math.abs(dz)) % 3 === 0) ? A.shroomlight : A.mush_stem);
        }
      }
      // Sculpted layered red mushroom dome cap with iconic white spots
      for (let layer = 0; layer <= 3; layer++) {
        const rad = layer === 0 ? 5 : layer === 1 ? 5 : layer === 2 ? 4 : 2;
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          const d2 = dx * dx + dz * dz;
          if (d2 > rad * rad + 2) continue;
          if (layer === 0 && d2 < (rad - 1) * (rad - 1)) continue; // hollow overhanging skirt
          const spot = h(dx, layer, dz) < 0.14 && layer >= 1;
          put(dx, mainH + layer, dz, spot ? A.wool_white : A.mush_red);
        }
      }
      // Draping vines & suspended glowing lanterns under the cap rim
      for (const [vx, vz] of [[4, 0], [-4, 0], [0, 4], [0, -4]]) {
        put(vx, mainH - 1, vz, A.chain ?? A.vine);
        put(vx, mainH - 2, vz, lanT);
      }
      for (const [vx, vz] of [[3, 3], [-3, 3], [3, -3], [-3, -3]]) {
        for (let k = 1; k <= 3; k++) put(vx, mainH - k, vz, A.vine);
      }
      // Flanking giant brown & red companion mushrooms
      const spots = [[6, 3, 7, false], [-6, -2, 8, true], [2, -6, 6, false]];
      for (let s = 0; s < spots.length; s++) {
        const [ox, oz, sh, isRed] = spots[s];
        const hh = sh + Math.floor(h(s, 1, 3) * 2);
        for (let y = -1; y < hh; y++) put(ox, y, oz, A.mush_stem);
        const rad = isRed ? 2 : 3;
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (dx * dx + dz * dz > rad * rad + 1) continue;
          put(ox + dx, hh, oz + dz, isRed ? (h(dx, s, dz) < 0.15 ? A.wool_white : A.mush_red) : A.mush_brown);
          if (isRed && (Math.abs(dx) === rad || Math.abs(dz) === rad)) put(ox + dx, hh - 1, oz + dz, A.mush_red);
        }
        put(ox, hh - 1, oz + (isRed ? 1 : -1), A.shroomlight);
      }
      break;
    }
    case 'hoodoo': {
      // Stepped Terracotta Hoodoo Cathedral: grand banded central hoodoo + 3 flanking eroded mesa spires on a red-rock plinth!
      const H = 18 + Math.floor(st.r * 8);
      const bands = [A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_orange, A.tc_brown, A.tc_red];
      // Stepped stratified red-sand & terracotta mesa plinth
      for (let y = -5; y <= 2; y++) {
        const rad = 7 - Math.max(0, y);
        const bt = bands[((y + 7) % bands.length)];
        for (let x = -rad; x <= rad; x++) for (let z = -rad; z <= rad; z++) {
          if (x * x + z * z > (rad + h(x, z, y) * 1.1) ** 2) continue;
          put(x, y, z, y === 2 && h(x, z, 5) < 0.3 ? A.red_sand : bt);
        }
      }
      // Sculpted central cathedral hoodoo with dramatic narrow eroded waist & wide overhanging caprock
      const buildSpire = (ox, oz, sh, scale) => {
        for (let y = 0; y <= sh; y++) {
          const fy = y / sh;
          const waist = fy > 0.36 && fy < 0.74 ? 1.5 * scale : fy >= 0.74 ? 3.5 * scale * (1 - (fy - 0.74) * 0.9) : 3.2 * scale * (1 - fy * 0.55);
          const lim = Math.ceil(waist + 1);
          const bt = bands[((Math.floor(y / 2) % bands.length) + bands.length) % bands.length];
          for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
            if (x * x + z * z > (waist + h(ox + x, oz + z, y >> 1) * 0.75) ** 2) continue;
            put(ox + x, y, oz + z, bt);
          }
        }
      };
      buildSpire(0, 0, H, 1.1);
      buildSpire(5, -2, Math.floor(H * 0.68), 0.75);
      buildSpire(-5, 3, Math.floor(H * 0.58), 0.72);
      buildSpire(2, 5, Math.floor(H * 0.46), 0.62);
      break;
    }
    case 'ice_arch': {
      // Sculpted arctic/peaks crystal blue-ice arch with hanging icicles, snow crest & glowing sea-lantern keystone!
      const slT = A.sea_lantern ?? A.glowstone;
      const span = 6 + Math.floor(st.r * 4), H = 10 + Math.floor(st.r * 6);
      for (let a = -span; a <= span; a++) {
        const archY = Math.round(H * Math.cos((a / (span + 1)) * (Math.PI * 0.5)));
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -4 : Math.max(archY - 3, 4);
        for (let y = yMin; y <= archY + 1; y++) {
          for (let b = -1; b <= 1; b++) {
            if (Math.abs(b) === 1 && !pillar && h(a, y, b) < 0.35) continue;
            const [px, pz] = rot(a, b);
            const keystone = a === 0 && b === 0 && y === archY - 1;
            put(px, y, pz, keystone ? slT : y > archY ? A.snow : h(a, y, b) < 0.42 ? A.blue_ice : A.packed_ice);
          }
        }
        // Hanging crystal icicle stalactites under the arch vault
        if (!pillar && Math.abs(a) % 2 === 1) {
          const [ix, iz] = rot(a, 0);
          const ilen = 1 + Math.floor(h(a, 5, 1) * 3);
          for (let k = 1; k <= ilen; k++) put(ix, yMin - k, iz, k === ilen ? A.ice : A.blue_ice);
        }
      }
      break;
    }
    case 'basalt_cluster': {
      // nether basalt columns with glowing magma/shroomlight core
      for (let k = 0; k < 9; k++) {
        const bx = Math.round((h(k, 1, 7) - 0.5) * 9), bz = Math.round((h(k, 2, 7) - 0.5) * 9);
        const bh = 5 + Math.floor(h(k, 3, 7) * 14);
        const rad = h(k, 4, 7) < 0.45 ? 1 : 0;
        for (let y = -3; y <= bh; y++) for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > rad) continue;
          put(bx + dx, y, bz + dz, y === bh ? A.basalt_top : h(bx + dx, y, bz + dz) < 0.08 ? A.shroomlight : A.basalt);
        }
      }
      put(0, 1, 0, A.glowstone);
      break;
    }
    case 'fossil': {
      const L = 4 + Math.floor(st.r * 4);
      for (let a = -L; a <= L; a++) { const [px, pz] = rot(a, 0); put(px, 0, pz, A.silver_sand); }
      for (let a = -L + 1; a < L; a += 2) for (let b = -3; b <= 3; b++) {
        const y = 3 - Math.round(Math.abs(b) * 0.9);
        const [px, pz] = rot(a, b); put(px, y, pz, A.silver_sand);
      }
      break;
    }
    case 'reef': {
      // Sprawling multi-color branching voxel coral garden (all 5 Minecraft coral colors + glowing sea lanterns!)
      const cs = [A.coral_blue, A.coral_pink, A.coral_purple, A.coral_yellow, A.coral_red ?? A.coral_pink];
      for (let m = 0; m < 8; m++) {
        const mx = Math.round((h(m, 1, 9) - 0.5) * 20), mz = Math.round((h(m, 2, 9) - 0.5) * 20), R = 2.2 + h(m, 3, 9) * 2.8, ct = cs[Math.floor(h(m, 4, 9) * 5)];
        const ct2 = cs[(Math.floor(h(m, 4, 9) * 5) + 2) % 5];
        for (let y = -1; y <= R; y++) for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) {
          if (x * x + z * z + (y * 1.4) ** 2 > R * R + h(x + mx, z + mz, y) * 2.5) continue;
          put(mx + x, y, mz + z, h(x, y, z + m) < 0.24 ? ct2 : ct);
        }
        for (let k = 0; k < 4; k++) {
          const bx = mx + Math.round((h(m, k, 11) - 0.5) * 5), bz = mz + Math.round((h(k, m, 12) - 0.5) * 5), len = 3 + Math.floor(h(m, k, 13) * 6);
          for (let y = 0; y < len; y++) {
            const ox = y >= len - 2 ? ((k & 1) ? 1 : -1) : 0;
            put(bx + ox, Math.floor(R) + y, bz, (k & 1) ? ct2 : ct);
          }
        }
      }
      put(0, 1, 0, A.sea_lantern ?? A.glowstone);
      break;
    }
    case 'igloo': {
      // Cozy lantern-lit Arctic Igloo with arched snow tunnel, glowing frosted windows, ice chimney & snow lantern post!
      const lanT = A.lantern ?? A.glowstone;
      const R = 5.0;
      box(-6, -4, -6, 6, -1, 6, A.snow);
      for (let y = 0; y <= 6; y++) for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) {
        const d2 = x * x + z * z + (y * 1.05) ** 2;
        if (d2 <= R * R && d2 >= (R - 1.35) ** 2) put(x, y, z, (y === 0 && h(x, z, 2) < 0.3) ? A.packed_ice : A.snow);
      }
      // Arched snow entry tunnel
      for (let d = -8; d <= -4; d++) for (let k = -2; k <= 2; k++) for (let y = 0; y <= 3; y++) {
        if (Math.abs(k) === 2 && y === 3) continue;
        const [a, b] = rot(k, d);
        put(a, y, b, (d === -8 && y === 3) ? A.packed_ice : A.snow);
      }
      for (let d = -8; d <= -3; d++) for (let k = -1; k <= 1; k++) for (let y = 0; y <= 2; y++) {
        if (Math.abs(k) === 1 && y === 2) continue;
        const [a, b] = rot(k, d); del(a, y, b);
      }
      // Warm cozy hearth glow peeking out of frosted ice windows & entryway lantern
      put(0, 1, 0, A.glowstone); put(0, 2, 0, A.glowstone);
      for (const s of [-4, 4]) { const [wx, wz] = rot(s, 0); put(wx, 2, wz, A.glass); put(wx, 1, wz, A.glass); }
      put(0, 6, 0, A.packed_ice); put(0, 7, 0, A.blue_ice);
      // Warm outdoor lantern post flanking the entrance
      const [lx, lz] = rot(3, -8);
      put(lx, 0, lz, A.packed_ice); put(lx, 1, lz, A.pine); put(lx, 2, lz, A.pine); put(lx, 3, lz, lanT);
      break;
    }
    case 'iceberg': {
      // Towering jagged arctic cathedral iceberg with crystalline blue-ice veins & snow crests!
      const R = 6 + st.r * 5, H = 13 + st.r * 13;
      const slT = A.sea_lantern ?? A.blue_ice;
      for (let y = -5; y <= H; y++) {
        const f = Math.max(0, 1 - Math.max(0, y) / (H + 2));
        const rr = R * Math.pow(f, 0.78);
        const lim = Math.ceil(rr + 3);
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          const n = h(x, z, y >> 2) * 2.1;
          if (x * x + z * z > (rr + n) * (rr + n)) continue;
          const vein = Math.abs(x - z) <= 1 && y > 2 && y < H - 2 && h(x, y, z) < 0.35;
          put(x, y, z, y >= H - 2 ? A.snow : vein ? A.blue_ice : h(x, y, z) < 0.25 ? A.blue_ice : A.packed_ice);
        }
      }
      // Twin dramatic secondary jagged ice ridges flanking the main spire
      for (const [ox, oz, sh] of [[4, 3, Math.floor(H * 0.62)], [-4, -3, Math.floor(H * 0.55)]]) {
        for (let y = -3; y <= sh; y++) {
          const rad = y < sh * 0.4 ? 2 : y < sh * 0.75 ? 1 : 0;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (Math.abs(dx) + Math.abs(dz) > rad) continue;
            put(ox + dx, y, oz + dz, y === sh ? A.snow : (dx === 0 && dz === 0) ? A.blue_ice : A.packed_ice);
          }
        }
      }
      put(0, Math.floor(H * 0.45), 0, slT);
      break;
    }
    case 'bridge': {
      const blkT = A.blackstone ?? A.basalt;
      const gildT = A.gilded_blackstone ?? blkT;
      const chT = A.chain;
      const lanT = A.lantern ?? A.shroomlight;
      const deck = Math.max(4, world.lava + 8 - st.y), L = 34;
      for (let d = -L; d <= L; d++) {
        for (let k = -2; k <= 2; k++) {
          const [a, b] = rot(k, d);
          put(a, deck, b, Math.abs(k) === 2 ? blkT : A.nether_brick);
        }
        if (d % 2 === 0) for (const k of [-2, 2]) {
          const [a, b] = rot(k, d);
          put(a, deck + 1, b, (d % 6 === 0) ? gildT : blkT);
          if (d % 4 === 0) put(a, deck + 2, b, A.nether_brick);
        }
        if (((d % 12) + 12) % 12 === 0) {
          const [a, b] = rot(0, d);
          const gh = Math.floor(world.column(st.x + a, st.z + b).h) - st.y;
          for (let y = Math.max(-40, gh - 2); y < deck; y++) for (let k = -1; k <= 1; k++) {
            const [c, e] = rot(k, d);
            put(c, y, e, (y % 4 === 0) ? blkT : A.nether_brick);
          }
          // Glowing lanterns suspended on chains beside bridge piers
          if (chT != null) {
            const [lx, lz] = rot(3, d);
            put(lx, deck, lz, blkT); put(lx, deck - 1, lz, chT); put(lx, deck - 2, lz, lanT);
          }
        }
      }
      break;
    }
    case 'bastion_bridge': {
      // Monumental Minecraft Nether Bastion / Fortress Bridge spanning over the glowing lava sea! (Screenshot #2!)
      // Dark blackstone + nether-brick deck, spiky battlements, gilded blackstone trim, draping iron chains, golden lanterns & twin lavafalls
      const blkT = A.blackstone ?? A.basalt;
      const gildT = A.gilded_blackstone ?? blkT;
      const chT = A.chain;
      const lanT = A.lantern ?? A.shroomlight;
      const deck = Math.max(5, world.lava + 9 - st.y);
      const L = 30;
      for (let d = -L; d <= L; d++) {
        for (let k = -3; k <= 3; k++) {
          const [a, b] = rot(k, d);
          const edge = Math.abs(k) === 3;
          const tile = edge ? (h(d, k, 1) < 0.22 ? gildT : blkT) : (Math.abs(k) === 2 ? A.nether_brick : (h(d, k, 2) < 0.25 ? A.wart : A.nether_brick));
          put(a, deck, b, tile);
          if (edge) {
            put(a, deck - 1, b, blkT);
            put(a, deck + 1, b, blkT);
            if ((d & 1) === 0) put(a, deck + 2, b, (d % 6 === 0) ? gildT : blkT); // jagged fortress battlements!
          }
        }
        // Heavy iron chains draping dramatically down toward the lava sea on either side of the bridge!
        if (chT != null && (d === -10 || d === 10)) {
          for (const side of [-4, 4]) {
            const [cx, cz] = rot(side, d);
            for (let cy = 0; cy <= 4; cy++) put(cx, deck - cy, cz, cy === 4 ? lanT : chT);
          }
        }
      }
      // Twin massive Bastion gate towers framing the bridge ends with glowing lanterns & pouring lavafalls!
      for (const end of [-L + 4, L - 4]) {
        for (let y = -18; y <= deck + 9; y++) {
          for (let k = -3; k <= 3; k++) for (let dd = -2; dd <= 2; dd++) {
            const rim = Math.abs(k) === 3 || Math.abs(dd) === 2;
            if (y > deck && y < deck + 6 && Math.abs(k) <= 1) continue; // open bridge gateway arch!
            if (y < deck && !rim && Math.abs(k) < 2) continue;
            const [px, pz] = rot(k, end + dd);
            const trim = (y === deck + 9 || y === deck + 6) && rim;
            put(px, y, pz, trim ? (h(k, y, dd) < 0.35 ? gildT : blkT) : (h(k, y, dd) < 0.58 ? blkT : A.nether_brick));
          }
        }
        // Blazing golden braziers atop the Bastion tower corners + lavafall pouring off the outer parapet
        for (const k of [-3, 3]) {
          const [bx, bz] = rot(k, end);
          put(bx, deck + 10, bz, A.shroomlight);
        }
        const [lx, lz] = rot(4, end);
        for (let y = -14; y <= deck + 4; y++) put(lx, y, lz, A.lava);
      }
      break;
    }
    case 'soul_fossil': {
      // Colossal Nether Soul Sand Valley Giant Ribcage Bone Fossil surrounded by blazing cyan soul-fire & soul-lantern braziers!
      const boneT = A.calcite ?? A.silver_sand;
      const blkT = A.blackstone ?? A.basalt;
      const soulF = A.soul_fire;
      const soulL = A.soul_lantern ?? A.blue_ice;
      const L = 10;
      // Monumental spine + soaring arched pale bone ribs (9-10m tall cathedral ribcage!)
      for (let a = -L; a <= L; a++) {
        const [px, pz] = rot(a, 0);
        put(px, -1, pz, A.soul_soil ?? blkT);
        put(px, 0, pz, boneT); put(px, 1, pz, boneT);
        if (Math.abs(a) % 2 === 0) put(px, 2, pz, boneT); // dorsal vertebrae ridge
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
      // Flanking blackstone & soul-soil ritual braziers burning with vivid cyan soul fire + soul lanterns
      for (const [a, b] of [[-L - 2, -4], [-L - 2, 4], [0, -6], [0, 6], [L + 2, -4], [L + 2, 4]]) {
        const [bx, bz] = rot(a, b);
        put(bx, -1, bz, blkT); put(bx, 0, bz, blkT); put(bx, 1, bz, blkT); put(bx, 2, bz, A.soul_soil ?? blkT);
        put(bx, 3, bz, soulF != null ? soulF : soulL);
        if (a === 0) put(bx, 4, bz, soulL);
      }
      break;
    }
    case 'lavaspire': {
      // Towering Volcanic Nether Lava Spire with jagged blackstone/basalt collar, glowing magma veins & twin cascading lavafalls!
      const blkT = A.blackstone ?? A.basalt;
      const magT = A.magma ?? A.glowstone;
      const H = 26 + Math.floor(st.r * 22);
      for (let y = -3; y < H; y++) {
        const w = Math.max(0, Math.round((1 - y / H) * 4.6));
        for (let x = -w; x <= w; x++) for (let z = -w; z <= w; z++) {
          if (x * x + z * z > w * w + 0.6) continue;
          const v = h(x, z, y);
          const t = y < 4 && v < 0.55 ? blkT : v < 0.08 ? A.glowstone : v < 0.18 ? magT : A.netherrack;
          put(x, y, z, t);
        }
      }
      for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) put(x, H, z, (x === 0 && z === 0) ? A.lava : A.glowstone);
      // Twin opposing cascading volcanic lavafalls + glowing magma-rimmed lava pool base
      const top = Math.floor(H * 0.78), side = Math.round((1 - top / H) * 4.6) + 1;
      for (const dirS of [1, -1]) {
        const [fx, fz] = rot(0, dirS * side);
        for (let y = top; y >= -1; y--) put(fx, y, fz, A.lava);
        const [px, pz] = rot(0, dirS * (side + 1));
        for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
          const rim = Math.abs(x) === 2 || Math.abs(z) === 2;
          put(px + x, -1, pz + z, rim ? magT : A.lava);
        }
      }
      break;
    }
    // ---- JEDDAH 7-ZONE CAVE LANDMARKS ----
    case 'ancient_portal': {
      // Colossal Minecraft Ancient City Warden-frame portal ruin with grand approach staircase, watchtowers & soul lanterns
      const sculkT = A.sculk ?? A.dark_prismarine, catT = A.sculk_catalyst ?? A.prismarine;
      const deepT = A.deepslate ?? A.basalt, brickT = A.deepslate_bricks ?? A.stone_brick;
      const soulT = A.soul_lantern ?? A.blue_ice, calT = A.calcite ?? A.tc_white;
      const span = 10, H = 20;
      // Stepped grand Ancient City dais & approach stairs
      box(-span - 4, -5, -5, span + 4, 0, 5, (x, y, z) => {
        const v = h(x, z, y);
        return v < 0.34 ? sculkT : v < 0.44 ? catT : v < 0.76 ? brickT : deepT;
      });
      box(-span - 2, 1, -4, span + 2, 1, 4, (x, y, z) => (Math.abs(z) === 4 ? sculkT : h(x, z, 2) < 0.22 ? catT : brickT));
      for (let stp = 0; stp < 3; stp++) {
        for (let a = -5; a <= 5; a++) {
          const [px, pz] = rot(a, 5 + stp);
          const [px2, pz2] = rot(a, -5 - stp);
          put(px, 1 - stp, pz, brickT);
          put(px2, 1 - stp, pz2, brickT);
        }
      }
      // Twin massive reinforced deepslate-brick portal pylons with soul-lantern niches
      for (let y = 2; y <= H; y++) {
        for (const s of [-span, span]) {
          for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
            if (Math.abs(dx) === 2 && Math.abs(dz) === 2 && y > 6) continue;
            const [px, pz] = rot(s + dx, dz);
            const isTrim = Math.abs(dz) === 2 && (y % 4 === 0);
            const isSoulSlot = dx === 0 && dz === 0 && (y === 6 || y === 12 || y === 17);
            put(px, y, pz, isSoulSlot ? soulT : isTrim ? sculkT : (y % 3 === 0 ? brickT : deepT));
          }
        }
      }
      // Iconic Warden-head horned crown lintel with glowing cyan eyes & calcite teeth
      for (let a = -span - 4; a <= span + 4; a++) {
        const crown = H + (Math.abs(a) > span - 2 ? 5 : Math.abs(a) < 3 ? 3 : 1);
        for (let y = H - 2; y <= crown; y++) {
          for (let b = -2; b <= 2; b++) {
            if (Math.abs(b) === 2 && y === crown) continue;
            const [px, pz] = rot(a, b);
            const soulEye = Math.abs(a) === 3 && y === H + 1 && Math.abs(b) === 2;
            const tooth = y === H - 2 && Math.abs(a) < span - 2 && ((a & 1) === 0) && Math.abs(b) <= 1;
            put(px, y, pz, soulEye ? soulT : tooth ? calT : y === crown ? brickT : (h(a, y, b) < 0.28 ? sculkT : deepT));
          }
        }
      }
      // Flanking cyan soul-fire braziers & suspended chain soul-lanterns lining the ceremonial walkway
      const soulF = A.soul_fire;
      const chT = A.chain;
      for (const s of [-span + 2, -4, 4, span - 2]) {
        for (const zSide of [-4, 4]) {
          const [lx, lz] = rot(s, zSide);
          put(lx, 2, lz, brickT); put(lx, 3, lz, A.soul_soil ?? sculkT);
          put(lx, 4, lz, soulF != null ? soulF : soulT);
          if (Math.abs(s) === 4) put(lx, 5, lz, soulT);
        }
      }
      // Hanging iron-chain soul lanterns suspended from the giant portal arch lintel
      if (chT != null) {
        for (const s of [-5, 0, 5]) {
          const [cx, cz] = rot(s, 0);
          put(cx, H - 3, cz, chT); put(cx, H - 4, cz, chT); put(cx, H - 5, cz, soulT);
        }
      }
      for (let i = 0; i < 48; i++) {
        const sx = Math.round((h(i, 1, 5) - 0.5) * (span * 2 + 8));
        const sz = Math.round((h(i, 2, 5) - 0.5) * 12);
        const [px, pz] = rot(sx, sz);
        put(px, 2, pz, h(i, 3, 5) < 0.24 ? catT : sculkT);
      }
      break;
    }
    case 'ancient_viaduct': {
      // Monumental Ancient City ruined multi-arch viaduct & broken watchtower with staircases & soul-lantern beacons!
      const sculkT = A.sculk ?? A.dark_prismarine, catT = A.sculk_catalyst ?? A.prismarine;
      const deepT = A.deepslate ?? A.basalt, brickT = A.deepslate_bricks ?? A.stone_brick;
      const soulT = A.soul_lantern ?? A.blue_ice;
      const deckY = 12, L = 14;
      // 3 towering stone viaduct piers anchored deep into the cavern floor/chasm
      for (const px0 of [-10, 0, 10]) {
        for (let y = -8; y <= deckY; y++) {
          const flare = y < 1 || y >= deckY - 2;
          for (let dx = -1; dx <= 1; dx++) for (let dz = -2; dz <= 2; dz++) {
            if (!flare && Math.abs(dz) === 2 && Math.abs(dx) === 1) continue;
            const [rx, rz] = rot(px0 + dx, dz);
            const alcove = dx === 0 && Math.abs(dz) === 2 && (y === 4 || y === 9);
            const tile = alcove ? soulT : (y <= 0 && h(px0 + dx, y, dz) < 0.42) ? (h(px0, dz, 3) < 0.2 ? catT : sculkT) : (y % 3 === 0 ? brickT : deepT);
            put(rx, y, rz, tile);
          }
        }
      }
      // Vaulted arches connecting the piers & ruined parapet deck
      for (let a = -L; a <= L; a++) {
        const dPier = Math.min(Math.abs(a + 10), Math.abs(a), Math.abs(a - 10));
        const archBot = deckY - Math.max(1, Math.round(4 - dPier * 0.65));
        // Ruined collapsed break near one end for dramatic ancient silhouette
        if (a > 6 && a < 9 && h(a, 1, 7) < 0.75) continue;
        for (let y = archBot; y <= deckY + 2; y++) {
          for (let b = -2; b <= 2; b++) {
            if (y > deckY && Math.abs(b) < 2) continue; // open walkway between parapets
            if (y === deckY + 2 && ((a & 1) === 1 || h(a, b, 9) < 0.35)) continue; // crumbled crenellations
            const [rx, rz] = rot(a, b);
            put(rx, y, rz, y === deckY ? brickT : h(a, y, b) < 0.22 ? sculkT : deepT);
          }
        }
      }
      // Ruined watchtower rising at the -10 pier with glowing soul-lantern beacon
      for (let y = deckY + 1; y <= deckY + 9; y++) {
        for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
          const edge = Math.abs(dx) === 2 || Math.abs(dz) === 2;
          if (!edge) continue;
          if (y > deckY + 6 && h(dx, y, dz) < 0.42) continue; // weathered broken tower crown
          const [rx, rz] = rot(-10 + dx, dz);
          put(rx, y, rz, y % 2 === 0 ? brickT : deepT);
        }
      }
      const [bx, bz] = rot(-10, 0);
      put(bx, deckY + 1, bz, sculkT); put(bx, deckY + 2, bz, brickT); put(bx, deckY + 3, bz, soulT);
      // Broken stone staircase descending from the central pier
      for (let s = 1; s <= 10; s++) {
        for (let w = -1; w <= 1; w++) {
          const [sx, sz] = rot(w, 2 + s);
          const sy = deckY - s;
          put(sx, sy, sz, brickT);
          if (sy > -2) put(sx, sy - 1, sz, deepT);
        }
      }
      break;
    }
    case 'sculk_shrine': {
      // Authentic Deep Dark sculk catalyst, shriekers & soul-lantern pillars on a deepslate brick dais
      const sculkT = A.sculk ?? A.dark_prismarine, catT = A.sculk_catalyst ?? A.prismarine;
      const deepT = A.deepslate ?? A.basalt, brickT = A.deepslate_bricks ?? A.stone_brick;
      const soulT = A.soul_lantern ?? A.blue_ice;
      const R = 6;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        const d2 = x * x + z * z;
        if (d2 > R * R) continue;
        const v = h(x, z, 2);
        put(x, 0, z, v < 0.45 ? sculkT : v < 0.65 ? catT : brickT);
        if (d2 <= 12) put(x, 1, z, v < 0.40 ? sculkT : deepT);
      }
      put(0, 2, 0, brickT); put(0, 3, 0, sculkT); put(0, 4, 0, catT); put(0, 5, 0, soulT); put(0, 6, 0, brickT);
      for (const [ox, oz] of [[4, 0], [-4, 0], [0, 4], [0, -4]]) {
        put(ox, 1, oz, brickT);
        put(ox, 2, oz, sculkT);
        put(ox, 3, oz, catT);
        put(ox, 4, oz, soulT);
      }
      break;
    }
    case 'dripstone_cluster': {
      // Towering Dripstone Cathedral spire cluster: 14 tapered stalagmites crowned with pointed dripstone + colossal 32m hourglass column!
      const dripT = A.dripstone ?? A.tc_brown, tuffT = A.tuff ?? A.stone, deepT = A.deepslate ?? A.stone;
      const tipT = A.pointed_dripstone_up ?? dripT;
      // Wet stepped tuff & shallow turquoise reflection basin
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
      // Colossal central hourglass dripstone cathedral column (30-36m tall!)
      const colH = 30 + Math.floor(st.r * 6);
      for (let y = -2; y <= colH; y++) {
        const f = Math.abs((y / colH) - 0.5) * 2;
        const rad = f > 0.70 ? 3 : f > 0.40 ? 2 : f > 0.14 ? 1 : 0;
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > rad + (f > 0.85 ? 1 : 0)) continue;
          const v = h(dx, y, dz);
          put(dx, y, dz, (y <= 1 && v < 0.35) ? tuffT : v < 0.82 ? dripT : A.tc_brown);
        }
      }
      // Ring of 14 dramatic tapered stalagmite spires with pointed dripstone tips!
      for (let k = 0; k < 14; k++) {
        const ang = (k / 14) * Math.PI * 2 + st.r * 2.5;
        const dist = 3.4 + h(k, 1, 14) * 5.2;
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
      // Subtle warm amber backlight accents tucked behind the cathedral spires
      put(4, 1, -3, A.shroomlight); put(-4, 1, 3, A.shroomlight);
      put(0, 2, 4, A.lantern ?? A.shroomlight);
      break;
    }
    case 'magma_fissure': {
      // Volcanic Dripstone Lava Gorge: towering lavafall backlighting jagged dripstone spires & basalt magma chasm!
      const dripT = A.dripstone ?? A.tc_brown, deepT = A.deepslate ?? A.basalt, tuffT = A.tuff ?? A.stone;
      const L = 9;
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
              const t = v < 0.08 ? A.shroomlight : v < 0.48 ? dripT : v < 0.78 ? A.basalt : tuffT;
              put(px, y, pz, t);
            }
          }
        }
      }
      // Twin jagged dripstone fangs flanking a 20m cascading volcanic lavafall!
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
      // Giant split-open glowing 3-layer Amethyst Geode: basalt/obsidian crust -> crisp white calcite -> hollow sparkling amethyst crystal cavern!
      const ameT = A.amethyst ?? A.coral_purple, cluT = A.amethyst_cluster ?? ameT, calT = A.calcite ?? A.tc_white, deepT = A.deepslate ?? A.basalt;
      const soulL = A.soul_lantern ?? A.shroomlight;
      const R = 9;
      for (let y = -2; y <= R * 2 - 1; y++) {
        const cy = y - R + 1;
        for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
          const d = Math.hypot(x, cy, z);
          if (d > R + 0.45 || d < R - 2.8) continue;
          const [rx, rz] = rot(x, z);
          if (rx > 1 && cy > -3) continue; // giant split-open grotto mouth revealing faceted amethyst crystal cathedral!
          if (d > R - 0.95) put(rx, y, rz, h(x, y, z) < 0.62 ? A.basalt : A.obsidian);
          else if (d > R - 1.85) put(rx, y, rz, calT); // crisp white calcite shell
          else put(rx, y, rz, (d < R - 2.35 && h(x, y, z) < 0.28) ? cluT : ameT); // sparkling faceted purple amethyst lining
        }
      }
      // Soaring interior faceted amethyst crystal spires + crystal buds + glowing reflection spring at mouth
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
      const [sx, sz] = rot(-2, 0);
      put(sx, 2, sz, soulL);
      break;
    }
    case 'lush_waterfall': {
      // Gorgeous Lush Caves glow-berry waterfall grotto: terraced stone/clay/moss cliff, hanging golden glow-berries, cascading turquoise falls & azalea canopy!
      const deepT = A.deepslate ?? A.stone, tuffT = A.tuff ?? A.stone, azaT = A.azalea_leaves ?? A.moss;
      const gbT = A.glow_berries ?? A.vine;
      const H = 19 + Math.floor(st.r * 8), W = 7;
      for (let y = -2; y <= H; y++) {
        const depth = Math.max(2, Math.round(5.5 - (y / (H + 2)) * 2.4));
        for (let a = -W; a <= W; a++) {
          if (Math.abs(a) === W && y > H * 0.65) continue;
          for (let b = -depth; b <= 0; b++) {
            const [px, pz] = rot(a, b);
            const v = h(a, y, b);
            const terrace = (y % 5 === 0) && b === 0;
            const t = (y >= H - 1) ? (v < 0.45 ? azaT : A.moss)
              : terrace ? A.moss
              : y <= 2 ? (v < 0.55 ? A.clay : A.moss)
              : v < 0.30 ? A.moss : v < 0.55 ? tuffT : v < 0.80 ? A.stone : deepT;
            put(px, y, pz, t);
          }
        }
      }
      // Flowering azalea trees perched gracefully on the mossy waterfall ledges!
      for (const [ta, tb, th] of [[-4, -1, 4], [4, -1, 3]]) {
        const [tx, tz] = rot(ta, tb);
        for (let y = H; y <= H + th; y++) put(tx, y, tz, A.tree);
        for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 0; dy <= 2; dy++) {
          if (dx * dx + dz * dz + dy * dy > 6) continue;
          put(tx + dx, H + th + dy, tz + dz, h(dx, dy, dz) < 0.72 ? azaT : A.moss);
        }
      }
      // Hanging golden glow-berry curtains draping down both sides of the grotto cliff!
      for (const ga of [-6, -4, -3, 3, 4, 6]) {
        const [vx, vz] = rot(ga, 1);
        const vlen = 4 + Math.floor(h(ga, 3, 17) * 6);
        for (let k = 1; k <= vlen; k++) put(vx, H - k, vz, gbT);
      }
      // Wide cascading turquoise waterfall curtain & glowing terraced clay spring basin
      for (let y = 0; y <= H; y++) {
        for (let a = -2; a <= 2; a++) {
          if (Math.abs(a) === 2 && y > H * 0.55) continue;
          const [wx, wz] = rot(a, 1);
          put(wx, y, wz, A.water);
        }
      }
      for (let a = -6; a <= 6; a++) for (let b = 1; b <= 7; b++) {
        const d2 = a * a * 0.75 + (b - 3.5) * (b - 3.5);
        if (d2 > 22) continue;
        const [px, pz] = rot(a, b);
        put(px, -1, pz, d2 <= 5 ? A.prismarine : A.clay);
        put(px, 0, pz, d2 <= 12 ? A.water : (h(a, b, 4) < 0.52 ? A.moss : A.clay));
      }
      // Warm recessed sunlit cave lanterns tucked inside the mossy cliff behind the waterfall mist
      const [gx, gz] = rot(0, 0);
      put(gx, 3, gz, A.glowstone);
      put(gx, H - 2, gz, A.shroomlight);
      break;
    }
    // ---- 110% BIOME LANDMARKS (ZERO GRANDSTANDS/PIT BUILDINGS) ----
    case 'lighthouse': {
      // Iconic Monaco Coastal Red-and-White Striped Lighthouse with bastion base, wrap-around gallery & blazing beacon!
      const lanT = A.lantern ?? A.glowstone;
      const H = 22;
      box(-5, -6, -5, 5, 2, 5, (x, y, z) => (y === 2 && (Math.abs(x) === 5 || Math.abs(z) === 5) ? A.stone_block : h(x, z, y) < 0.3 ? A.cobble : A.stone_brick));
      for (let y = 3; y <= H; y++) {
        const rad = y < 11 ? 3 : 2;
        const stripe = ((Math.floor(y / 3) & 1) === 0) ? A.wool_red : A.wool_white;
        for (let x = -rad; x <= rad; x++) for (let z = -rad; z <= rad; z++) {
          if (x * x + z * z > rad * rad + 1) continue;
          const win = (y === 7 || y === 14 || y === 19) && (x === 0 && Math.abs(z) === rad);
          put(x, y, z, win ? A.glass : stripe);
        }
      }
      put(0, 7, 0, A.glowstone); put(0, 14, 0, A.glowstone);
      // Overhanging stone-brick gallery deck with corner maritime lanterns & blazing beacon lantern room
      box(-4, H + 1, -4, 4, H + 1, 4, A.stone_brick);
      for (const [cx, cz] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) put(cx, H + 2, cz, lanT);
      for (let y = H + 2; y <= H + 5; y++) {
        for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
          const edge = Math.abs(x) === 2 || Math.abs(z) === 2;
          const corner = Math.abs(x) === 2 && Math.abs(z) === 2;
          put(x, y, z, corner ? A.wool_black : edge ? A.glass : A.glowstone);
        }
      }
      box(-3, H + 6, -3, 3, H + 6, 3, A.wool_red);
      box(-2, H + 7, -2, 2, H + 7, 2, A.wool_red);
      box(-1, H + 8, -1, 1, H + 8, 1, A.wool_red);
      put(0, H + 9, 0, A.glowstone);
      break;
    }
    case 'sailboat': {
      // Blocky coastal sailboat floating on the bay
      const L = 7;
      for (let a = -L; a <= L; a++) {
        const w = Math.abs(a) > L - 2 ? 0 : Math.abs(a) > L - 4 ? 1 : 2;
        for (let b = -w; b <= w; b++) {
          const [px, pz] = rot(a, b);
          put(px, 0, pz, A.planks);
          if (Math.abs(b) === w || Math.abs(a) === L) put(px, 1, pz, A.pine_planks);
        }
      }
      // Mast & billowing white/red sail
      for (let y = 1; y <= 11; y++) { const [px, pz] = rot(0, 0); put(px, y, pz, A.tree); }
      for (let y = 3; y <= 10; y++) {
        const sw = y < 5 ? 3 : y < 8 ? 4 : 2;
        for (let a = 1; a <= sw; a++) {
          const [px, pz] = rot(a, a === sw ? 1 : 0);
          put(px, y, pz, (y === 6 || y === 7) ? A.wool_red : A.wool_white);
        }
      }
      break;
    }
    case 'buoy': {
      // Maritime red/white buoy with glowing sea beacon
      box(-1, 0, -1, 1, 0, 1, A.wool_red);
      put(0, 1, 0, A.wool_white);
      put(0, 2, 0, A.wool_red);
      put(0, 3, 0, A.glowstone);
      break;
    }
    case 'torii_shrine': {
      // Grand Vermilion Japanese Torii Shrine with twin crimson pillars, upturned dark-oak kasagi roof, shrine stairs & glowing stone lanterns!
      const lanT = A.lantern ?? A.shroomlight;
      // Ceremonial stone-brick shrine terrace & steps
      for (let a = -7; a <= 7; a++) for (let b = -3; b <= 3; b++) {
        const [px, pz] = rot(a, b);
        put(px, -3, pz, A.cobble); put(px, -2, pz, A.stone_brick); put(px, -1, pz, A.stone_brick);
        if (Math.abs(b) <= 2) put(px, 0, pz, Math.abs(a) <= 3 ? A.stone_block : A.mossycobble);
      }
      // Twin thick vermilion crimson pillars with stone-brick pedestals & support struts
      for (const s of [-5, 5]) {
        const [px, pz] = rot(s, 0);
        box(px - 1, -3, pz - 1, px + 1, 1, pz + 1, A.obsidian);
        for (let y = 2; y <= 12; y++) {
          for (const da of [0, s < 0 ? 1 : -1]) {
            const [cx, cz] = rot(s + da, 0);
            put(cx, y, cz, A.crimson_stem);
          }
        }
        // Flanking buttress posts
        for (const sb of [-2, 2]) {
          const [bx, bz] = rot(s, sb);
          for (let y = 0; y <= 4; y++) put(bx, y, bz, y === 0 ? A.stone_brick : A.crimson_stem);
        }
      }
      // Lower nuki tie-beam, central gilded tablet & soaring upturned kasagi lintel roof!
      for (let a = -8; a <= 8; a++) {
        const [px, pz] = rot(a, 0);
        if (Math.abs(a) <= 7) put(px, 9, pz, A.crimson_stem);
        put(px, 12, pz, A.crimson_stem);
        const curve = Math.abs(a) >= 7 ? 2 : Math.abs(a) >= 5 ? 1 : 0;
        for (let b = -1; b <= 1; b++) {
          const [rx, rz] = rot(a, b);
          put(rx, 13 + curve, rz, Math.abs(a) >= 6 ? A.darkoak : A.obsidian);
        }
      }
      // Central ornate shrine plaque between tie-beam and lintel
      for (let y = 10; y <= 11; y++) {
        const [px, pz] = rot(0, 0);
        put(px, y, pz, y === 10 ? A.gilded_blackstone ?? A.tc_yellow : A.darkoak);
      }
      // Flanking mossy stone tōrō lanterns + blooming cherry boughs
      for (const s of [-7, 7]) for (const sb of [-3, 3]) {
        const [lx, lz] = rot(s, sb);
        put(lx, 0, lz, A.mossycobble); put(lx, 1, lz, A.stone_brick);
        put(lx, 2, lz, A.shroomlight); put(lx, 3, lz, A.stone_block);
        put(lx, 4, lz, lanT);
      }
      // Blooming cherry blossom bough framing one side
      const [tx, tz] = rot(-8, -2);
      for (let y = 0; y <= 7; y++) put(tx, y, tz, A.cherry_log);
      for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 0; dy <= 2; dy++) {
        if (dx * dx + dz * dz + dy * dy > 6) continue;
        put(tx + dx, 7 + dy, tz + dz, A.cherry_leaves_o);
      }
      break;
    }
    case 'obsidian_spire': {
      // Towering jagged obsidian monolith veined with shroomlight & lava
      const H = 22 + Math.floor(st.r * 18);
      for (let y = -3; y <= H; y++) {
        const rad = Math.max(0, Math.round((1 - y / (H + 2)) * 3.6));
        for (let x = -rad; x <= rad; x++) for (let z = -rad; z <= rad; z++) {
          if (x * x + z * z > rad * rad + 0.6) continue;
          const v = h(x, y, z);
          put(x, y, z, v < 0.08 ? A.shroomlight : v < 0.14 ? A.glowstone : v < 0.3 ? A.basalt : A.obsidian);
        }
      }
      put(0, H + 1, 0, A.glowstone);
      break;
    }
    case 'prismarine_arch': {
      // Glowing underwater ocean prismarine arch with aqua sea lanterns & carved prismarine bricks
      const pbT = A.prismarine_bricks ?? A.prismarine;
      const slT = A.sea_lantern ?? A.glowstone;
      const span = 6 + Math.floor(st.r * 3), H = 10 + Math.floor(st.r * 4);
      for (let a = -span; a <= span; a++) {
        const archY = Math.round(H * Math.cos((a / (span + 1)) * (Math.PI * 0.5)));
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -3 : Math.max(archY - 2, 3);
        for (let y = yMin; y <= archY; y++) {
          for (let b = -1; b <= 1; b++) {
            const [px, pz] = rot(a, b);
            const lantern = (b === 0 && y === archY && Math.abs(a) % 3 === 0);
            put(px, y, pz, lantern ? slT : ((a + y) & 1) ? pbT : A.dark_prismarine);
          }
        }
      }
      break;
    }
    case 'glacial_ridge': {
      // Colossal jagged Blue-Ice Glacial Ridge with swept alpine razor crests & luminous sea-lantern ice heart!
      const slT = A.sea_lantern ?? A.blue_ice;
      const L = 9 + Math.floor(st.r * 5);
      for (let a = -L; a <= L; a++) {
        const env = 1 - Math.abs(a) / (L + 2);
        const peak = Math.round(env * (19 + st.r * 11) + h(a, 1, 8) * 6);
        const lean = Math.round(a * 0.16);
        for (let y = -4; y <= peak; y++) {
          const w = y < peak * 0.42 ? 3 : y < peak * 0.76 ? 2 : y < peak - 2 ? 1 : 0;
          for (let b = -w; b <= w; b++) {
            const [px, pz] = rot(a, b + Math.round((y / Math.max(1, peak)) * lean));
            const heart = Math.abs(a) <= 1 && b === 0 && (y === Math.floor(peak * 0.5) || y === Math.floor(peak * 0.72));
            const t = heart ? slT : y >= peak - 2 ? A.snow : h(a, y, b) < 0.44 ? A.blue_ice : A.packed_ice;
            put(px, y, pz, t);
          }
        }
      }
      break;
    }
    case 'mesa_arch': {
      // Colossal Red-Rock Natural Mesa Arch with sculpted canyon buttress pillars & vivid terracotta strata!
      const span = 9 + Math.floor(st.r * 3), H = 14 + Math.floor(st.r * 6);
      const bands = [A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_brown, A.tc_orange, A.tc_red];
      for (let a = -span - 2; a <= span + 2; a++) {
        const norm = Math.min(1, Math.abs(a) / (span + 2.5));
        const archY = Math.round(H * Math.cos(norm * (Math.PI * 0.46)));
        const pillar = Math.abs(a) >= span - 2;
        const yMin = pillar ? -6 : Math.max(archY - 4, 4);
        const thick = pillar ? 2 : 1;
        for (let y = yMin; y <= archY; y++) {
          const bt = bands[((Math.floor(y / 2) % bands.length) + bands.length) % bands.length];
          for (let b = -thick; b <= thick; b++) {
            if (Math.abs(b) === 2 && y > H * 0.55 && h(a, y, b) < 0.5) continue;
            const [px, pz] = rot(a, b);
            put(px, y, pz, y === archY && h(a, b, 3) < 0.25 ? A.red_sand : bt);
          }
        }
      }
      break;
    }
    case 'bamboo_grove': {
      // Serene Jungle Bamboo Shrine surrounded by towering dense bamboo stalks, stone-brick shrine pavilion & glowing lanterns!
      const lanT = A.lantern ?? A.shroomlight;
      box(-4, -4, -4, 4, 0, 4, (x, y, z) => (h(x, z, y) < 0.5 ? A.mossycobble : A.stone_brick));
      // Central raised bamboo-framed jungle shrine pavilion
      for (const sx of [-3, 3]) for (const sz of [-3, 3]) {
        for (let y = 1; y <= 5; y++) put(sx, y, sz, A.jungletree);
      }
      box(-3, 1, -3, 3, 1, 3, (x, y, z) => (Math.abs(x) === 3 || Math.abs(z) === 3 ? A.jungle_planks : A.mossycobble));
      put(0, 2, 0, A.mossycobble); put(0, 3, 0, A.shroomlight); put(0, 4, 0, lanT);
      // Overhanging mossy jungle-plank & foliage pavilion roof
      for (let r = 0; r <= 2; r++) {
        const er = 4 - r;
        for (let a = -er; a <= er; a++) for (let b = -er; b <= er; b++) {
          if (r > 0 && Math.abs(a) < er && Math.abs(b) < er) continue;
          put(a, 6 + r, b, r === 2 ? A.moss : (Math.abs(a) === er && Math.abs(b) === er) ? A.jungleleaves_o : A.jungle_planks);
        }
      }
      for (const [lx, lz] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) put(lx, 5, lz, lanT);
      // Towering dense bamboo stalks ringing the shrine
      for (let k = 0; k < 18; k++) {
        const ang = (k / 18) * Math.PI * 2 + st.r * 3;
        const dist = 4.6 + h(k, 1, 15) * 4.5;
        const bx = Math.round(Math.cos(ang) * dist), bz = Math.round(Math.sin(ang) * dist);
        const bh = 9 + Math.floor(h(k, 3, 15) * 11);
        for (let y = -1; y <= bh; y++) put(bx, y, bz, y % 3 === 0 ? A.moss : A.cactus);
        put(bx + 1, bh - 1, bz, A.jungleleaves_o); put(bx - 1, bh, bz, A.jungleleaves_o); put(bx, bh + 1, bz, A.jungleleaves_o);
      }
      break;
    }
    case 'desert_oasis': {
      // Lush palm-ringed Desert Oasis Pool with sandstone terrace steps, 4 leaning palms & warm oasis camp lantern!
      const lanT = A.lantern ?? A.glowstone;
      const R = 7;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        const d2 = x * x + z * z;
        if (d2 <= 18) { put(x, -2, z, A.sandstone); put(x, -1, z, A.sand); put(x, 0, z, A.water); }
        else if (d2 <= 44) {
          put(x, -1, z, A.sandstone);
          put(x, 0, z, h(x, z, 6) < 0.55 ? A.grass : h(x, z, 7) < 0.78 ? A.moss : A.sandstone_block);
        }
      }
      // 4 tall leaning jungle-wood oasis palms with lush radiating fronds
      for (const [ox, oz, dx, dz, ph] of [[5, 3, 1, 0, 10], [-5, 2, -1, 0, 9], [1, -6, 0, -1, 11], [-4, -4, -1, -1, 8]]) {
        let px = ox, pz = oz;
        for (let y = 1; y <= ph; y++) {
          if (y === 4 || y === 7) { px += dx; pz += dz; }
          put(px, y, pz, A.jungletree);
        }
        for (const [fx, fz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
          put(px + fx, ph + 1, pz + fz, A.leaves_o);
          put(px + fx * 2, ph, pz + fz * 2, A.leaves_o);
          if (fx === 0 || fz === 0) put(px + fx * 3, ph - 1, pz + fz * 3, A.leaves_o);
        }
        put(px, ph + 1, pz, A.leaves_o);
      }
      // Warm carved sandstone oasis shrine lantern post beside the spring
      put(5, 1, -2, A.sandstone_block); put(5, 2, -2, A.desert_stone_brick); put(5, 3, -2, lanT);
      break;
    }
    case 'sandstone_arch': {
      // Monumental desert sandstone arch
      const span = 6 + Math.floor(st.r * 3), H = 9 + Math.floor(st.r * 4);
      for (let a = -span; a <= span; a++) {
        const archY = Math.round(H * Math.cos((a / (span + 1)) * (Math.PI * 0.5)));
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -3 : Math.max(archY - 2, 3);
        for (let y = yMin; y <= archY; y++) {
          for (let b = -1; b <= 1; b++) {
            const [px, pz] = rot(a, b);
            put(px, y, pz, y === archY ? A.desert_sandstone : (h(a, y, b) < 0.35 ? A.sandstone_block : A.sandstone));
          }
        }
      }
      break;
    }
    case 'windmill': {
      // Upgraded rustic stone & oak windmill with fuller multi-panel wool sails, glowing porch lantern & flower/hay yard
      const H = 16;
      const lanT = A.lantern ?? A.glowstone;
      const isMeadow = world.st === 'meadow';
      box(-4, -5, -4, 4, 2, 4, (x, y, z) => (h(x, z, y) < 0.35 ? A.cobble : A.stone_brick));
      for (let y = 3; y <= H; y++) {
        const r2 = y < 10 ? 3 : 2;
        for (let x = -r2; x <= r2; x++) for (let z = -r2; z <= r2; z++) {
          const edge = Math.abs(x) === r2 || Math.abs(z) === r2;
          if (!edge) continue;
          const corner = Math.abs(x) === r2 && Math.abs(z) === r2;
          const win = (y === 6 || y === 12) && ((x === 0 && Math.abs(z) === r2) || (z === 0 && Math.abs(x) === r2));
          put(x, y, z, corner ? A.tree : win ? A.glass : (y === 10 ? A.tree : A.planks));
        }
      }
      // Warm glowing interior loft lights
      put(0, 6, 0, A.glowstone); put(0, 12, 0, A.glowstone);
      // Conical timber cap roof
      for (let r = 0; r <= 3; r++) {
        const s = 3 - r;
        box(-s, H + 1 + r, -s, s, H + 1 + r, s, r === 0 ? A.darkoak : A.pine_planks);
      }
      // Front entrance porch with hanging glowing lantern
      const [px0, pz0] = rot(0, -4);
      put(px0, 3, pz0, A.tree);
      put(px0, 2, pz0, A.chain ?? A.tree);
      put(px0, 1, pz0, lanT);
      // Fuller 4-blade wool & timber sails (8 blocks radius, 2-block wide woven panels)
      const hubY = H - 2;
      const [hx, hz] = rot(0, -3);
      put(hx, hubY, hz, A.darkoak);
      const [hx2, hz2] = rot(0, -4);
      put(hx2, hubY, hz2, A.tree);
      for (let k = 1; k <= 8; k++) {
        const arms = [[k, 0, 0, 1], [-k, 0, 0, -1], [0, k, -1, 0], [0, -k, 1, 0]];
        for (const [da, dy, sa, sy] of arms) {
          const [sx, sz] = rot(da, -4);
          put(sx, hubY + dy, sz, A.darkoak);
          if (k >= 2) {
            const [w1x, w1z] = rot(da + sa, -4);
            put(w1x, hubY + dy + sy, w1z, A.wool_white);
            if (k >= 3 && k <= 7) {
              const [w2x, w2z] = rot(da + sa * 2, -4);
              put(w2x, hubY + dy + sy * 2, w2z, (k === 5) ? A.planks : A.wool_white);
            }
          }
        }
      }
      // Meadow flower-box planters or Plains hay bales around base
      for (const s of [-5, 5]) {
        for (let b = -2; b <= 2; b++) {
          const [fx, fz] = rot(s, b);
          put(fx, 0, fz, isMeadow ? A.moss : A.dry_grass);
          if (Math.abs(b) <= 1) put(fx, 1, fz, isMeadow ? (A.azalea_leaves ?? A.moss) : A.dry_grass);
        }
      }
      break;
    }
    case 'stone_ruin': {
      // Overgrown mossy stone ruin with broken pillars & archway
      const R = 4;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        if (h(x, z, 1) < 0.65) put(x, 0, z, h(x, z, 2) < 0.45 ? A.mossycobble : A.stone_brick);
      }
      for (const [px, pz] of [[-R, -R], [R, -R], [-R, R], [R, R]]) {
        const ph = 4 + Math.floor(h(px, pz, 3) * 5);
        for (let y = 1; y <= ph; y++) put(px, y, pz, h(px, y, pz) < 0.4 ? A.mossycobble : A.stone_brick);
      }
      for (let a = -R; a <= R; a++) { const [rx, rz] = rot(a, -R); put(rx, 5, rz, A.stone_brick); if (h(a, 5, 9) < 0.4) put(rx, 4, rz, A.vine); }
      break;
    }
    case 'waterfall_cliff': {
      // Dramatic rocky cliff face with cascading waterfall pouring into a frothy mossy basin (taller & vine-draped in Jungle & Taiga!)
      const isPeaks = world.st === 'peaks', isCherry = world.st === 'cherry', isJungle = world.st === 'jungle', isTaiga = world.st === 'taiga';
      const H = (isJungle ? 18 : 15) + Math.floor(st.r * 9), W = isJungle ? 6 : 5;
      for (let y = -4; y <= H; y++) {
        const depth = Math.max(2, Math.round(5.5 - (y / (H + 2)) * 2.5));
        for (let a = -W; a <= W; a++) {
          const edge = Math.abs(a) === W && y > H * 0.65;
          if (edge) continue;
          for (let b = -depth; b <= 0; b++) {
            const [px, pz] = rot(a, b);
            const v = h(a, y, b);
            const ledge = (y % 5 === 0) && b === 0 && (isJungle || isTaiga);
            const t = y === H ? (isPeaks ? A.snow : (isCherry || isJungle || isTaiga) ? A.moss : A.grass)
              : (isPeaks && y > H - 3) ? A.snow
              : ledge ? A.moss
              : v < (isTaiga || isJungle ? 0.42 : 0.25) ? A.mossycobble
              : v < 0.55 ? A.cobble : A.stone;
            put(px, y, pz, t);
          }
        }
      }
      // Cascading water curtain down the front face + froth splash pool + warm backlit reflection lantern
      for (let y = 0; y <= H; y++) {
        for (let a = -1; a <= 1; a++) {
          if (Math.abs(a) === 1 && y > H - 2) continue;
          const [wx, wz] = rot(a, 1);
          put(wx, y, wz, A.water);
        }
      }
      const [gx, gz] = rot(0, 0);
      put(gx, 3, gz, A.shroomlight);
      for (let a = -5; a <= 5; a++) for (let b = 1; b <= 6; b++) {
        const d2 = a * a + (b - 3) * (b - 3);
        if (d2 > 18) continue;
        const [px, pz] = rot(a, b);
        put(px, -1, pz, A.clay);
        put(px, 0, pz, d2 <= 9 ? A.water : (h(a, b, 4) < 0.32 ? A.snow : A.mossycobble));
      }
      // Framing foliage, vines or overhanging crest tree
      if (isCherry || isJungle || isTaiga) {
        for (const a of [-W + 1, W - 1]) {
          const [fx, fz] = rot(a, 1);
          const vlen = isJungle ? 7 : 4;
          for (let k = 1; k <= vlen; k++) put(fx, H - k, fz, isCherry ? A.cherry_leaves_o : A.vine);
        }
        if (isJungle || isTaiga) {
          const [tx, tz] = rot(-W + 2, -1);
          for (let y = H + 1; y <= H + 5; y++) put(tx, y, tz, isJungle ? A.jungletree : A.pine);
          for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 0; dy <= 2; dy++) {
            if (dx * dx + dz * dz + dy * dy > 5) continue;
            put(tx + dx, H + 5 + dy, tz + dz, isJungle ? A.jungleleaves_o : A.pine_needles_o);
          }
        }
      }
      break;
    }
    case 'nether_fortress_arch': {
      // Monumental Nether Brick & Blackstone Fortress archway with gilded battlements, hanging chains/lanterns & lava curtains
      const blkT = A.blackstone ?? A.basalt;
      const gildT = A.gilded_blackstone ?? blkT;
      const chT = A.chain;
      const lanT = A.lantern ?? A.shroomlight;
      const span = 7, H = 16;
      for (const s of [-span, span]) {
        for (let y = -5; y <= H + 2; y++) {
          for (let dx = -1; dx <= 1; dx++) for (let dz = -2; dz <= 2; dz++) {
            const [px, pz] = rot(s + dx, dz);
            const trim = y === H + 2 && (Math.abs(dx) === 1 || Math.abs(dz) === 2);
            put(px, y, pz, trim ? (h(s + dx, y, dz) < 0.35 ? gildT : blkT) : (h(s + dx, y, dz) < 0.32 ? blkT : A.nether_brick));
          }
        }
        const [bx, bz] = rot(s, 0);
        put(bx, H + 3, bz, A.shroomlight); put(bx, H + 4, bz, A.glowstone);
      }
      for (let a = -span; a <= span; a++) {
        for (let b = -2; b <= 2; b++) {
          const [px, pz] = rot(a, b);
          put(px, H - 2, pz, Math.abs(b) === 2 ? blkT : A.nether_brick);
          put(px, H - 1, pz, Math.abs(b) === 2 ? (h(a, b, 5) < 0.2 ? gildT : blkT) : A.nether_brick);
          if (Math.abs(b) === 2 && ((a & 1) === 0)) put(px, H, pz, blkT);
        }
        if (chT != null && (a === -3 || a === 0 || a === 3)) {
          const [cx, cz] = rot(a, 0);
          put(cx, H - 3, cz, chT); put(cx, H - 4, cz, chT); put(cx, H - 5, cz, lanT);
        }
      }
      for (const s of [-span + 2, span - 2]) {
        const [lx, lz] = rot(s, 0);
        for (let y = -2; y <= H - 3; y++) put(lx, y, lz, A.lava);
      }
      break;
    }
    case 'coral_arch': {
      // Soaring multi-color subsea Coral Cathedral Arch in all 5 coral colors with glowing sea lanterns, sea pickles & branching coral spires!
      const slT = A.sea_lantern ?? A.glowstone;
      const span = 8 + Math.floor(st.r * 3), H = 14 + Math.floor(st.r * 4);
      const cs = [A.coral_blue, A.coral_pink, A.coral_purple, A.coral_yellow, A.coral_red ?? A.coral_pink];
      for (let a = -span - 1; a <= span + 1; a++) {
        const norm = Math.min(1, Math.abs(a) / (span + 1.5));
        const archY = Math.round(H * Math.cos(norm * (Math.PI * 0.48)));
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -4 : Math.max(archY - 3, 4);
        const thick = pillar ? 2 : 1;
        for (let y = yMin; y <= archY + 1; y++) {
          for (let b = -thick; b <= thick; b++) {
            if (Math.abs(b) === 2 && h(a, y, b) < 0.45) continue;
            const [px, pz] = rot(a, b);
            const lantern = b === 0 && (y === archY || (pillar && y === 5)) && (Math.abs(a) % 3 === 0);
            const ct = cs[(((Math.floor((a + y + 24) / 2)) % 5) + 5) % 5];
            put(px, y, pz, lantern ? slT : ct);
          }
        }
        // Branching coral spire antlers & glowing sea pickles crowning the cathedral arch!
        if (Math.abs(a) % 3 === 0) {
          const [sx, sz] = rot(a, 0);
          const ct = cs[((Math.abs(a) + 2) % 5)];
          const sh = 2 + Math.floor(h(a, 7, 11) * 4);
          for (let k = 1; k <= sh; k++) put(sx, archY + 1 + k, sz, k === sh && A.sea_pickle != null ? A.sea_pickle : ct);
        }
      }
      break;
    }
    case 'ice_spire_cluster': {
      // Towering translucent blue-ice & packed-ice glacial spires with frosted lantern core
      for (let k = 0; k < 6; k++) {
        const sx = Math.round((h(k, 1, 27) - 0.5) * 11), sz = Math.round((h(k, 2, 27) - 0.5) * 11);
        const sh = 10 + Math.floor(h(k, 3, 27) * 16);
        for (let y = -2; y <= sh; y++) {
          const rad = y < sh * 0.3 ? 2 : y < sh * 0.68 ? 1 : 0;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (Math.abs(dx) + Math.abs(dz) > rad) continue;
            const tile = y >= sh - 1 ? A.snow : (dx === 0 && dz === 0 && y < sh - 2) ? A.blue_ice : A.packed_ice;
            put(sx + dx, y, sz + dz, tile);
          }
        }
      }
      put(0, 1, 0, A.packed_ice); put(0, 2, 0, A.glowstone); put(0, 3, 0, A.blue_ice);
      break;
    }
    case 'plains_cottage': {
      // Rustic oak & cobble Plains Village Cottage (or flower-trimmed Alpine Chalet in Meadow!) with chimney & glowing lanterns
      const isMeadow = world.st === 'meadow';
      const lanT = A.lantern ?? A.glowstone;
      const wallT = isMeadow ? A.wool_white : A.planks;
      const beamT = isMeadow ? A.darkoak : A.tree;
      const roofT = isMeadow ? A.darkoak : A.pine_planks;
      box(-5, -5, -4, 5, 0, 4, (x, y, z) => (h(x, z, y) < 0.45 ? A.cobble : A.stone_brick));
      const wallH = isMeadow ? 5 : 4;
      for (let y = 1; y <= wallH; y++) {
        for (let a = -4; a <= 4; a++) for (let b = -3; b <= 3; b++) {
          const edge = Math.abs(a) === 4 || Math.abs(b) === 3;
          if (!edge) continue;
          const corner = Math.abs(a) === 4 && Math.abs(b) === 3;
          const win = (y === 2 || y === 3) && ((Math.abs(a) === 2 && Math.abs(b) === 3) || (Math.abs(b) === 1 && Math.abs(a) === 4));
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? beamT : win ? A.glass : (y === 1 && isMeadow ? A.stone_brick : wallT));
        }
      }
      // Warm interior hearth glow + pitched gabled roof with overhanging eaves
      put(0, 2, 0, A.glowstone); put(0, 3, 0, A.glowstone);
      for (let r = 0; r <= 4; r++) {
        for (let a = -5; a <= 5; a++) {
          for (let b = -4 + r; b <= 4 - r; b++) {
            if (r > 0 && Math.abs(a) < 5 && Math.abs(b) < 4 - r) continue;
            const [px, pz] = rot(a, b);
            put(px, wallH + 1 + r, pz, Math.abs(a) === 5 ? beamT : roofT);
          }
        }
      }
      // Stone chimney + warm hanging lantern at the front eaves
      const [cx, cz] = rot(3, 2);
      for (let y = 1; y <= wallH + 6; y++) put(cx, y, cz, y % 3 === 0 ? A.cobble : A.stone_brick);
      const [lx, lz] = rot(0, -4);
      put(lx, wallH, lz, beamT); put(lx, wallH - 1, lz, lanT);
      // Alpine flower window boxes in Meadow, or golden hay-bale stack in Plains
      if (isMeadow) {
        for (const a of [-2, 2]) for (const b of [-4, 4]) {
          const [fx, fz] = rot(a, b);
          put(fx, 1, fz, A.azalea_leaves ?? A.moss);
        }
      } else {
        for (let hx = 5; hx <= 7; hx++) for (let hz = -2; hz <= 0; hz++) {
          const [px, pz] = rot(hx, hz);
          put(px, 1, pz, A.dry_grass);
          if (hx === 6 && hz === -1) put(px, 2, pz, A.dry_grass);
        }
      }
      break;
    }
    case 'coastal_villa': {
      // Crisp Mediterranean Cliffside Villa Terraces (Monaco Riviera!) with stepped stone terrace, white-stucco arches, terracotta roofs & warm lanterns!
      const lanT = A.lantern ?? A.glowstone;
      // Stepped stone-brick cliff retaining terrace & lush Mediterranean garden wall
      box(-7, -7, -5, 7, 0, 5, (x, y, z) => (h(x, z, y) < 0.35 ? A.cobble : A.stone_brick));
      for (let a = -7; a <= 7; a++) {
        const [px, pz] = rot(a, -5);
        put(px, 1, pz, (a % 3 === 0) ? A.sandstone_block : A.azalea_leaves ?? A.moss);
        if (a === -6 || a === 6) put(px, 2, pz, lanT);
      }
      // Lower villa wing + elevated upper Riviera belvedere tier
      for (let y = 1; y <= 6; y++) {
        for (let a = -6; a <= 6; a++) for (let b = -3; b <= 3; b++) {
          if (Math.abs(a) !== 6 && Math.abs(b) !== 3) continue;
          const corner = Math.abs(a) === 6 && Math.abs(b) === 3;
          const archWin = (y === 2 || y === 3 || y === 5) && (Math.abs(a) === 3 || a === 0 || Math.abs(b) === 1);
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? A.sandstone_block : archWin ? A.glass : A.wool_white);
        }
      }
      // Upper stepped Riviera terrace pavilion (shifted back for authentic cliffside stepped silhouette!)
      for (let y = 7; y <= 11; y++) {
        for (let a = -4; a <= 4; a++) for (let b = -1; b <= 4; b++) {
          if (Math.abs(a) !== 4 && b !== -1 && b !== 4) continue;
          const corner = Math.abs(a) === 4 && (b === -1 || b === 4);
          const win = (y === 8 || y === 9) && (Math.abs(a) === 2 || b === 1 || b === 2);
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? A.sandstone_block : win ? A.glass : A.wool_white);
        }
      }
      put(0, 2, 0, A.glowstone); put(0, 5, 0, A.glowstone); put(0, 8, 1, A.glowstone);
      // Warm Mediterranean terracotta & brick hipped roofs on both terrace tiers
      for (let r = 0; r <= 2; r++) {
        for (let a = -7 + r; a <= 7 - r; a++) for (let b = -4 + r; b <= 4 - r; b++) {
          if (b >= -1 && Math.abs(a) <= 4) continue;
          const [px, pz] = rot(a, b);
          put(px, 7 + r, pz, ((a + r) & 1) === 0 ? A.brick : A.tc_orange);
        }
      }
      for (let r = 0; r <= 3; r++) {
        for (let a = -5 + r; a <= 5 - r; a++) for (let b = -2 + r; b <= 5 - r; b++) {
          const [px, pz] = rot(a, b);
          put(px, 12 + r, pz, ((a + b) & 1) === 0 ? A.brick : A.tc_orange);
        }
      }
      // Warm Riviera terrace lanterns
      for (const s of [-4, 4]) {
        const [lx, lz] = rot(s, -2);
        put(lx, 7, lz, A.sandstone_block); put(lx, 8, lz, lanT);
      }
      break;
    }
    case 'taiga_cabin': {
      // Warm lantern-lit Alpine Spruce Lodge with mossy cobble plinth, grand stone hearth chimney & firewood stack
      const lanT = A.lantern ?? A.shroomlight;
      box(-6, -5, -5, 6, 0, 5, (x, y, z) => (h(x, z, y) < 0.5 ? A.mossycobble : A.cobble));
      for (let y = 1; y <= 5; y++) {
        for (let a = -5; a <= 5; a++) for (let b = -4; b <= 4; b++) {
          if (Math.abs(a) !== 5 && Math.abs(b) !== 4) continue;
          const corner = Math.abs(a) === 5 && Math.abs(b) === 4;
          const win = (y === 2 || y === 3) && ((Math.abs(a) === 2 && Math.abs(b) === 4) || (Math.abs(b) === 1 && Math.abs(a) === 5));
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? A.darkoak : win ? A.glass : (y === 1 ? A.mossycobble : A.pine));
        }
      }
      put(0, 2, 0, A.glowstone); put(0, 3, 0, A.glowstone);
      for (let r = 0; r <= 5; r++) {
        for (let a = -6; a <= 6; a++) for (let b = -5 + r; b <= 5 - r; b++) {
          if (r > 0 && Math.abs(a) < 6 && Math.abs(b) < 5 - r) continue;
          const [px, pz] = rot(a, b);
          put(px, 6 + r, pz, world.st === 'peaks' && r >= 2 ? A.snow : (Math.abs(a) === 6 ? A.darkoak : A.pine_planks));
        }
      }
      // Tall mossy stone hearth chimney
      const [cx, cz] = rot(4, 2);
      for (let y = 1; y <= 13; y++) {
        put(cx, y, cz, y % 3 === 0 ? A.mossycobble : A.cobble);
        if (y <= 6) { const [cx2, cz2] = rot(4, 3); put(cx2, y, cz2, A.stone_brick); }
      }
      // Front covered timber porch with twin warm glowing lanterns + firewood stack
      for (const s of [-2, 2]) {
        const [px, pz] = rot(s, -5);
        for (let y = 1; y <= 4; y++) put(px, y, pz, A.pine);
        put(px, 4, pz, A.darkoak);
        const [lx, lz] = rot(s, -6);
        put(lx, 3, lz, lanT);
      }
      for (let a = -2; a <= 2; a++) { const [px, pz] = rot(a, -5); put(px, 5, pz, A.pine_planks); }
      for (let fy = 1; fy <= 2; fy++) for (let fb = -1; fb <= 1; fb++) {
        const [wx, wz] = rot(-6, fb);
        put(wx, fy, wz, A.pine);
      }
      break;
    }
    case 'woodland_tower': {
      // Iconic Dark Forest mossy ruin watchtower with dark-oak framing, hanging vines & glowing corner lanterns
      const lanT = A.lantern ?? A.glowstone;
      box(-5, -5, -5, 5, 1, 5, (x, y, z) => (h(x, z, y) < 0.45 ? A.mossycobble : A.cobble));
      for (let y = 2; y <= 13; y++) {
        for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) {
          if (Math.abs(a) !== 4 && Math.abs(b) !== 4) continue;
          const corner = Math.abs(a) === 4 && Math.abs(b) === 4;
          const win = (y === 4 || y === 5 || y === 9 || y === 10) && (Math.abs(a) <= 1 || Math.abs(b) <= 1);
          const mossy = h(a, y, b) < 0.28;
          put(a, y, b, corner ? A.darkoak : win ? A.glass : (y === 7 ? A.darkoak : mossy ? A.mossycobble : A.stone_brick));
        }
      }
      put(0, 4, 0, A.glowstone); put(0, 9, 0, A.glowstone);
      // Overhanging dark-oak & mossy-cobble crenellated roof turret + hanging corner lanterns
      for (let r = 0; r <= 4; r++) {
        for (let a = -5 + r; a <= 5 - r; a++) for (let b = -5 + r; b <= 5 - r; b++) {
          put(a, 14 + r, b, r === 0 ? A.mossycobble : A.darkoak);
        }
      }
      for (const [cx, cz] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) {
        put(cx, 13, cz, A.chain ?? A.darkoak);
        put(cx, 12, cz, lanT);
      }
      // Draping moss vines down tower masonry
      for (const [vx, vz] of [[5, 1], [-5, -1], [2, 5], [-2, -5]]) {
        for (let y = 5; y <= 12; y++) if (h(vx, y, vz) < 0.72) put(vx, y, vz, A.vine);
      }
      break;
    }
    case 'cherry_pagoda': {
      // Ornate 4-tier Japanese Cherry Pagoda with crimson pillars, glowing shoji windows, upturned blossom eaves & hanging lanterns!
      const lanT = A.lantern ?? A.shroomlight;
      const chT = A.chain;
      box(-6, -5, -6, 6, 0, 6, (x, y, z) => (h(x, z, y) < 0.25 ? A.mossycobble : A.stone_brick));
      const tiers = [[5, 1, 4], [4, 6, 4], [3, 11, 4], [2, 16, 3]];
      for (const [rad, y0, hh] of tiers) {
        // Crimson corner pillars + white shoji screen walls with warm glowing lantern windows
        for (let y = y0; y < y0 + hh; y++) {
          for (let a = -rad; a <= rad; a++) for (let b = -rad; b <= rad; b++) {
            if (Math.abs(a) !== rad && Math.abs(b) !== rad) continue;
            const corner = Math.abs(a) === rad && Math.abs(b) === rad;
            const win = (y === y0 + 1 || y === y0 + 2) && (Math.abs(a) <= 1 || Math.abs(b) <= 1);
            put(a, y, b, corner ? A.crimson_stem : win ? A.glass : A.wool_white);
          }
        }
        put(0, y0 + 1, 0, A.glowstone); put(0, y0 + 2, 0, A.shroomlight);
        // Sweeping upturned dark-oak eaves accented with pink cherry blossoms + hanging corner lanterns!
        const er = rad + 2;
        for (let a = -er; a <= er; a++) for (let b = -er; b <= er; b++) {
          if (Math.max(Math.abs(a), Math.abs(b)) < rad) continue;
          const corner = Math.abs(a) === er && Math.abs(b) === er;
          const edge = Math.abs(a) === er || Math.abs(b) === er;
          put(a, y0 + hh + (corner ? 1 : 0), b, corner ? A.cherry_leaves_o : edge && ((a + b) & 1) === 0 ? A.cherry_leaves_o : A.darkoak);
        }
        if (rad >= 3) {
          for (const sx of [-er, er]) for (const sz of [-er, er]) {
            if (chT != null) put(sx, y0 + hh, sz, chT);
            put(sx, y0 + hh - 1, sz, lanT);
          }
        }
      }
      // Golden pagoda spire finial
      box(-1, 20, -1, 1, 20, 1, A.darkoak);
      put(0, 21, 0, A.shroomlight); put(0, 22, 0, A.crimson_stem); put(0, 23, 0, A.gilded_blackstone ?? A.tc_yellow);
      break;
    }
    case 'mineshaft_portal': {
      // Iconic Badlands Abandoned Mineshaft timber portal cut into a stratified terracotta bluff with gold ore, rail ties & chain lantern!
      const lanT = A.lantern ?? A.glowstone;
      const bands = [A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_brown];
      for (let y = -4; y <= 9; y++) {
        const bt = bands[((Math.floor(y / 2) % bands.length) + bands.length) % bands.length];
        for (let a = -6; a <= 6; a++) for (let b = -5; b <= 1; b++) {
          if (Math.abs(a) <= 2 && y >= 0 && y <= 4 && b >= -3) continue; // deep mine tunnel mouth
          if (y > 7 && (Math.abs(a) === 6 || b === 1)) continue;
          const [px, pz] = rot(a, b);
          put(px, y, pz, h(a, y, b) < 0.09 ? (A.gilded_blackstone ?? A.tc_yellow) : bt);
        }
      }
      // Dark-oak & oak timber support portal frames + rail cross-ties leading out of tunnel
      for (const zb of [-1, 2]) {
        for (const s of [-3, 3]) {
          for (let y = 0; y <= 5; y++) { const [px, pz] = rot(s, zb); put(px, y, pz, A.darkoak); }
        }
        for (let a = -3; a <= 3; a++) { const [px, pz] = rot(a, zb); put(px, 5, pz, A.darkoak); }
      }
      for (let b = -2; b <= 6; b++) {
        for (let a = -1; a <= 1; a++) {
          const [px, pz] = rot(a, b);
          put(px, 0, pz, (b & 1) === 0 ? A.planks : A.stone);
        }
      }
      const [lx, lz] = rot(0, 2);
      put(lx, 4, lz, A.chain ?? A.darkoak); put(lx, 3, lz, lanT);
      break;
    }
    case 'ruined_portal': {
      // Towering Ruined Obsidian Nether Portal with gilded blackstone altar, shimmering violet portal heart, magma fissures, weeping vines & chain lanterns!
      const coreT = A.amethyst ?? A.coral_purple;
      const gildT = A.gilded_blackstone ?? A.tc_yellow;
      const magT = A.magma ?? A.glowstone;
      const lanT = A.lantern ?? A.shroomlight;
      const chT = A.chain;
      const wvT = A.weeping_vines;
      box(-7, -4, -5, 7, 0, 5, (x, y, z) => {
        const v = h(x, z, y);
        return v < 0.24 ? A.netherrack : v < 0.48 ? A.obsidian : v < 0.64 ? magT : v < 0.78 ? A.blackstone ?? A.nether_brick : A.nether_brick;
      });
      // Ceremonial stepped obsidian & gilded-blackstone altar steps
      for (let a = -5; a <= 5; a++) for (let b = -2; b <= 2; b++) {
        const [px, pz] = rot(a, b);
        put(px, 1, pz, Math.abs(b) === 2 ? (A.blackstone ?? A.nether_brick) : (Math.abs(a) === 5 ? gildT : A.nether_brick));
      }
      // Colossal broken obsidian portal frame (16m tall!)
      for (let y = 1; y <= 16; y++) {
        for (const s of [-5, 5]) {
          for (const da of [0, s < 0 ? 1 : -1]) {
            const [px, pz] = rot(s + da, 0);
            if (y > 12 && s > 0 && h(s + da, y, 1) < 0.52) continue;
            put(px, y, pz, (y === 16 || y === 8) ? gildT : A.obsidian);
          }
        }
      }
      for (let a = -5; a <= 5; a++) {
        const [px, pz] = rot(a, 0);
        if (a <= 3) put(px, 16, pz, Math.abs(a) <= 1 ? gildT : A.obsidian);
        if (a <= 2 && wvT != null && (Math.abs(a) === 2)) {
          for (let k = 1; k <= 3; k++) put(px, 16 - k, pz, wvT);
        }
      }
      // Glowing shimmering violet amethyst & shroomlight portal core
      for (let y = 2; y <= 14; y++) for (let a = -3; a <= 3; a++) {
        if (y > 11 && a > 1) continue;
        const [px, pz] = rot(a, 0);
        put(px, y, pz, (a === 0 && (y === 5 || y === 10)) ? A.shroomlight : coreT);
      }
      // Flanking hanging iron-chain lanterns
      for (const s of [-6, 6]) {
        const [lx, lz] = rot(s, 0);
        put(lx, 11, lz, A.blackstone ?? A.obsidian);
        if (chT != null) put(lx, 10, lz, chT);
        put(lx, 9, lz, lanT);
      }
      break;
    }
    case 'stone_aqueduct': {
      // Grand Roman-Minecraft Stone Aqueduct Span with twin vaulted arches, flowing top water channel & hanging arch lanterns!
      const lanT = A.lantern ?? A.glowstone;
      const chT = A.chain;
      const deckY = 12, L = 16;
      // 3 grand mossy stone-brick aqueduct piers anchored deeply into rolling plains hills
      for (const p0 of [-13, 0, 13]) {
        for (let y = -7; y <= deckY; y++) {
          const flare = y < 1 || y >= deckY - 1;
          for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
            if (!flare && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
            const [rx, rz] = rot(p0 + dx, dz);
            const v = h(p0 + dx, y, dz);
            const tile = (y <= 1 && v < 0.45) ? A.mossycobble : (y % 4 === 0 ? A.stone_block : v < 0.25 ? A.cobble : A.stone_brick);
            put(rx, y, rz, tile);
          }
        }
      }
      // Sculpted semicircular vaulted stone arches + parapet trough with sparkling water channel!
      for (let a = -L; a <= L; a++) {
        const d1 = Math.abs(a + 6.5), d2 = Math.abs(a - 6.5);
        const archD = Math.min(d1, d2);
        const underArch = Math.abs(a) < 13;
        const archBot = underArch ? Math.min(deckY, Math.round(6 + Math.sqrt(Math.max(0, 24 - archD * archD)))) : deckY - 2;
        for (let y = archBot; y <= deckY + 2; y++) {
          for (let b = -2; b <= 2; b++) {
            const [rx, rz] = rot(a, b);
            if (y === deckY + 2) {
              // Open water channel down the middle with crenellated stone parapets on sides
              if (Math.abs(b) === 2 && ((a & 1) === 0)) put(rx, y, rz, A.stone_block);
              continue;
            }
            if (y === deckY + 1) {
              put(rx, y, rz, Math.abs(b) <= 1 ? A.water : A.stone_brick);
              continue;
            }
            const v = h(a, y, b);
            put(rx, y, rz, y === archBot ? A.stone_block : v < 0.22 ? A.mossycobble : A.stone_brick);
          }
        }
        // Draping ivy/vines along masonry edges
        if (Math.abs(a) % 5 === 2) {
          const [vx, vz] = rot(a, 3);
          for (let vy = deckY - 3; vy <= deckY; vy++) put(vx, vy, vz, A.vine);
        }
      }
      // Warm hanging iron-chain lanterns suspended at the apex of both arches + pier top beacons
      for (const apex of [-6, 7]) {
        const [lx, lz] = rot(apex, 0);
        if (chT != null) put(lx, deckY - 2, lz, chT);
        put(lx, deckY - 3, lz, lanT);
      }
      for (const p0 of [-13, 0, 13]) {
        for (const s of [-2, 2]) {
          const [bx, bz] = rot(p0, s);
          put(bx, deckY + 3, bz, lanT);
        }
      }
      break;
    }
    case 'stone_watchtower': {
      // Medieval Plains Stone-Brick Watchtower with overhanging timber turret, crimson banner & glowing beacon
      const lanT = A.lantern ?? A.glowstone;
      box(-5, -6, -5, 5, 1, 5, (x, y, z) => (h(x, z, y) < 0.35 ? A.cobble : A.stone_brick));
      for (let y = 2; y <= 14; y++) {
        for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) {
          if (Math.abs(a) !== 4 && Math.abs(b) !== 4) continue;
          const corner = Math.abs(a) === 4 && Math.abs(b) === 4;
          const slit = (y === 6 || y === 7 || y === 11 || y === 12) && (a === 0 || b === 0);
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? A.stone_block : slit ? A.glass : (h(a, y, b) < 0.22 ? A.mossycobble : A.stone_brick));
        }
      }
      put(0, 6, 0, A.glowstone); put(0, 11, 0, A.glowstone);
      // Crenellated machicolation parapet deck
      box(-5, 14, -5, 5, 15, 5, (x, y, z) => (Math.abs(x) === 5 || Math.abs(z) === 5 ? A.stone_brick : A.planks));
      for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) {
        if ((Math.abs(a) === 5 || Math.abs(b) === 5) && ((a + b) & 1) === 0) put(a, 16, b, A.stone_block);
      }
      // Timber lookout lantern turret & conical pine-plank spire
      for (const [cx, cz] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) {
        for (let y = 16; y <= 19; y++) put(cx, y, cz, A.tree);
      }
      put(0, 17, 0, A.glowstone); put(0, 18, 0, lanT);
      for (let r = 0; r <= 3; r++) {
        const s = 4 - r;
        box(-s, 19 + r, -s, s, 19 + r, s, r === 0 ? A.darkoak : A.pine_planks);
      }
      // Hanging crimson heraldic banner on the front face
      for (let y = 8; y <= 13; y++) {
        const [bx, bz] = rot(0, -5);
        put(bx, y, bz, y === 8 ? A.tc_yellow : A.wool_red);
      }
      break;
    }
    case 'woodland_manor': {
      // Gothic Dark-Forest Woodland Mansion Wing with steep dark-oak gables, tall glowing lantern windows & arched cobble portico!
      const lanT = A.lantern ?? A.glowstone;
      const chT = A.chain;
      box(-9, -6, -6, 9, 1, 6, (x, y, z) => (h(x, z, y) < 0.4 ? A.mossycobble : A.cobble));
      // Two-story Gothic dark-oak timber & plaster walls with buttressed corners
      for (let y = 2; y <= 10; y++) {
        for (let a = -8; a <= 8; a++) for (let b = -5; b <= 5; b++) {
          if (Math.abs(a) !== 8 && Math.abs(b) !== 5) continue;
          const pillar = Math.abs(a) === 8 || Math.abs(a) === 4 || (Math.abs(a) === 0 && Math.abs(b) === 5);
          const win = ((y >= 3 && y <= 5) || (y >= 7 && y <= 9)) && !pillar && ((Math.abs(a) === 2 || Math.abs(a) === 6) || (Math.abs(b) <= 2 && Math.abs(a) === 8));
          const [px, pz] = rot(a, b);
          const tile = (y === 6) ? A.darkoak
            : pillar ? A.darkoak
            : win ? A.glass
            : (y <= 3 && h(a, y, b) < 0.35 ? A.cobble : A.planks);
          put(px, y, pz, tile);
        }
      }
      // Warm glowing Gothic interior lights behind every window bay
      for (const a of [-6, -2, 2, 6]) {
        const [lx, lz] = rot(a, 0);
        put(lx, 4, lz, A.glowstone); put(lx, 8, lz, A.glowstone);
      }
      // Steep overhanging dark-oak gabled main roof with cobblestone trim
      for (let r = 0; r <= 5; r++) {
        for (let a = -9; a <= 9; a++) for (let b = -6 + r; b <= 6 - r; b++) {
          if (r > 0 && Math.abs(a) < 9 && Math.abs(b) < 6 - r) continue;
          const [px, pz] = rot(a, b);
          put(px, 11 + r, pz, (Math.abs(a) === 9 || r === 0) ? A.cobble : A.darkoak);
        }
      }
      // Central projecting Gothic cross-gable portico with arched entry & suspended chain lanterns
      for (let y = 2; y <= 14; y++) {
        for (let a = -3; a <= 3; a++) {
          const [px, pz] = rot(a, -6);
          const gableLimit = 14 - Math.abs(a);
          if (y > gableLimit) continue;
          const openArch = Math.abs(a) <= 1 && y <= 5;
          if (openArch) continue;
          const roseWin = Math.abs(a) <= 1 && y >= 8 && y <= 10;
          put(px, y, pz, y === gableLimit ? A.cobble : roseWin ? A.glass : A.darkoak);
        }
      }
      const [rx0, rz0] = rot(0, -5);
      put(rx0, 9, rz0, A.glowstone);
      for (const s of [-3, 3]) {
        const [lx, lz] = rot(s, -7);
        put(lx, 6, lz, A.darkoak);
        if (chT != null) put(lx, 5, lz, chT);
        put(lx, 4, lz, lanT);
      }
      break;
    }
    case 'taiga_watchtower': {
      // Towering Alpine Timber Watchtower with mossy cobble plinth, timber X-bracing, wrap-around balcony & glowing lookout beacon!
      const lanT = A.lantern ?? A.shroomlight;
      const chT = A.chain;
      box(-4, -6, -4, 4, 3, 4, (x, y, z) => (h(x, z, y) < 0.55 ? A.mossycobble : A.cobble));
      // Four sturdy spruce corner masts rising 17m with cross-bracing beams
      for (let y = 4; y <= 16; y++) {
        for (const sx of [-3, 3]) for (const sz of [-3, 3]) put(sx, y, sz, A.pine);
        if (y === 8 || y === 12 || y === 15) {
          for (let k = -3; k <= 3; k++) {
            put(k, y, -3, A.pine_planks); put(k, y, 3, A.pine_planks);
            put(-3, y, k, A.pine_planks); put(3, y, k, A.pine_planks);
          }
        }
        // Central spiral stair timber core
        put(0, y, 0, A.darkoak);
        if (y % 2 === 0) put(1, y, 0, A.pine_planks); else put(-1, y, 0, A.pine_planks);
      }
      // Wrap-around cantilevered lookout deck + railing + glowing hanging corner lanterns
      box(-5, 16, -5, 5, 16, 5, A.pine_planks);
      for (let k = -5; k <= 5; k++) {
        for (const s of [-5, 5]) {
          put(k, 17, s, (Math.abs(k) % 2 === 1) ? A.darkoak : A.pine_planks);
          put(s, 17, k, (Math.abs(k) % 2 === 1) ? A.darkoak : A.pine_planks);
        }
      }
      for (const [cx, cz] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) {
        put(cx, 18, cz, A.pine); put(cx, 19, cz, A.pine); put(cx, 20, cz, A.darkoak);
        if (chT != null) put(cx, 15, cz, chT);
        put(cx, 14, cz, lanT);
      }
      // Warm glass & lantern lookout cabin + steep pitched alpine dark-oak roof
      for (let y = 17; y <= 19; y++) {
        for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) {
          if (Math.abs(a) !== 2 && Math.abs(b) !== 2) continue;
          const corner = Math.abs(a) === 2 && Math.abs(b) === 2;
          put(a, y, b, corner ? A.pine : A.glass);
        }
      }
      put(0, 18, 0, A.glowstone); put(0, 19, 0, A.shroomlight);
      for (let r = 0; r <= 4; r++) {
        const s = 5 - r;
        box(-s, 20 + r, -s, s, 20 + r, s, r === 0 ? A.darkoak : A.pine_planks);
      }
      break;
    }
    case 'alpine_castle': {
      // Picturesque Meadow Alpine Stone Castle Keep & Towering Bell-Tower with arched glowing belfry, crimson spire & ivy vines!
      const lanT = A.lantern ?? A.glowstone;
      // Main terraced castle keep
      box(-7, -6, -6, 7, 1, 6, (x, y, z) => (h(x, z, y) < 0.35 ? A.mossycobble : A.cobble));
      for (let y = 2; y <= 10; y++) {
        for (let a = -6; a <= 6; a++) for (let b = -5; b <= 5; b++) {
          if (Math.abs(a) !== 6 && Math.abs(b) !== 5) continue;
          const corner = Math.abs(a) === 6 && Math.abs(b) === 5;
          const win = (y === 5 || y === 6) && ((Math.abs(a) === 2 && Math.abs(b) === 5) || (Math.abs(b) === 0 && Math.abs(a) === 6));
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? A.stone_block : win ? A.glass : (h(a, y, b) < 0.22 ? A.mossycobble : A.stone_brick));
        }
      }
      put(0, 5, 0, A.glowstone);
      // Crenellated castle keep parapet
      box(-6, 10, -5, 6, 10, 5, A.stone_brick);
      for (let a = -6; a <= 6; a++) for (let b = -5; b <= 5; b++) {
        if ((Math.abs(a) === 6 || Math.abs(b) === 5) && ((a + b) & 1) === 0) {
          const [px, pz] = rot(a, b);
          put(px, 11, pz, A.stone_block);
        }
      }
      // Soaring corner Alpine Bell-Tower (23m tall!) with open arched glowing belfry & crimson turret spire
      for (let y = 2; y <= 19; y++) {
        for (let a = -6; a <= -1; a++) for (let b = -5; b <= 0; b++) {
          if (a !== -6 && a !== -1 && b !== -5 && b !== 0) continue;
          const corner = (a === -6 || a === -1) && (b === -5 || b === 0);
          const belfryOpen = y >= 15 && y <= 18 && !corner && (a === -4 || a === -3 || b === -3 || b === -2);
          if (belfryOpen) continue;
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? A.stone_block : (h(a, y, b) < 0.20 ? A.mossycobble : A.stone_brick));
        }
      }
      // Glowing bell-chamber lantern suspended inside the open stone belfry
      const [bx, bz] = rot(-3, -2);
      put(bx, 18, bz, A.chain ?? A.darkoak);
      put(bx, 17, bz, A.glowstone);
      put(bx, 16, bz, lanT);
      // Steep red terracotta/wool alpine turret roof
      for (let r = 0; r <= 4; r++) {
        for (let a = -7 + r; a <= 0 - r; a++) for (let b = -6 + r; b <= 1 - r; b++) {
          const [px, pz] = rot(a, b);
          put(px, 20 + r, pz, r === 0 ? A.darkoak : (r % 2 === 1 ? A.wool_red : A.brick));
        }
      }
      // Lush alpine vines & flowering azalea hedge along castle base
      for (const [va, vb] of [[6, 3], [6, -3], [2, 5], [-2, 5]]) {
        const [vx, vz] = rot(va, vb + 1);
        for (let y = 3; y <= 9; y++) if (h(va, y, vb) < 0.65) put(vx, y, vz, A.vine);
        put(vx, 1, vz, A.azalea_leaves ?? A.moss);
      }
      break;
    }
    case 'cherry_pavilion': {
      // Tranquil Cherry Lantern Pavilion perched over a stone-rimmed koi pond with sweeping dark-oak & cherry blossom roof!
      const lanT = A.lantern ?? A.shroomlight;
      const chT = A.chain;
      // Serene mossy stone terrace & surrounding koi pond moat
      for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) {
        const d2 = x * x + z * z;
        if (d2 > 52) continue;
        put(x, -4, z, A.stone); put(x, -3, z, A.cobble); put(x, -2, z, A.clay);
        const core = Math.abs(x) <= 4 && Math.abs(z) <= 4;
        if (core) {
          put(x, -1, z, A.stone_brick);
          put(x, 0, z, (Math.abs(x) === 4 || Math.abs(z) === 4) ? A.stone_block : A.planks);
        } else if (d2 <= 40) {
          put(x, -1, z, A.clay);
          put(x, 0, z, A.water);
        } else {
          put(x, -1, z, A.mossycobble);
          put(x, 0, z, h(x, z, 3) < 0.55 ? A.moss : A.mossycobble);
        }
      }
      // Stone garden footbridge across the koi pond
      for (let b = 4; b <= 7; b++) for (let a = -1; a <= 1; a++) {
        const [px, pz] = rot(a, b);
        put(px, 0, pz, Math.abs(a) === 1 ? A.crimson_stem : A.stone_brick);
      }
      // Open-air vermilion crimson pavilion columns + glowing central shroomlight altar
      for (const sx of [-4, 4]) for (const sz of [-4, 4]) {
        for (let y = 1; y <= 6; y++) put(sx, y, sz, A.crimson_stem);
        put(sx, 1, sz, A.stone_brick);
      }
      put(0, 1, 0, A.stone_block); put(0, 2, 0, A.shroomlight); put(0, 3, 0, lanT);
      // Sweeping two-tier curved dark-oak & cherry-blossom roof + suspended corner lanterns!
      for (let r = 0; r <= 4; r++) {
        const er = 6 - r;
        for (let a = -er; a <= er; a++) for (let b = -er; b <= er; b++) {
          if (r > 0 && Math.abs(a) < er && Math.abs(b) < er) continue;
          const corner = Math.abs(a) === er && Math.abs(b) === er;
          const lift = (r === 0 && corner) ? 1 : 0;
          const tile = corner ? A.cherry_leaves_o : (r >= 3 ? A.cherry_leaves_o : A.darkoak);
          put(a, 7 + r + lift, b, tile);
        }
      }
      for (const sx of [-6, 6]) for (const sz of [-6, 6]) {
        if (chT != null) put(sx, 7, sz, chT);
        put(sx, 6, sz, lanT);
      }
      put(0, 12, 0, A.shroomlight); put(0, 13, 0, A.crimson_stem);
      // Leaning cherry blossom tree draping over the pond edge
      const [cx, cz] = rot(-6, -5);
      for (let y = 0; y <= 6; y++) put(cx, y, cz, A.cherry_log);
      for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 0; dy <= 2; dy++) {
        if (dx * dx + dz * dz + dy * dy > 6) continue;
        put(cx + dx, 6 + dy, cz + dz, A.cherry_leaves_o);
      }
      break;
    }
    case 'alpine_observatory': {
      // Dramatic Glacial Ice Citadel / Mountain Observatory Spire with blue-ice buttresses & glowing glass-and-sea-lantern dome!
      const slT = A.sea_lantern ?? A.glowstone;
      // Heavy alpine stone-brick & packed-ice fortress plinth anchored into mountain slopes
      box(-6, -6, -6, 6, 3, 6, (x, y, z) => (y === 3 ? A.snow : h(x, z, y) < 0.35 ? A.packed_ice : A.stone_brick));
      // Tapered crystalline tower shaft with glowing blue-ice corner buttresses
      for (let y = 4; y <= 15; y++) {
        const rad = y < 10 ? 5 : 4;
        for (let a = -rad; a <= rad; a++) for (let b = -rad; b <= rad; b++) {
          if (Math.abs(a) !== rad && Math.abs(b) !== rad) continue;
          const corner = Math.abs(a) === rad && Math.abs(b) === rad;
          const slit = (y === 7 || y === 8 || y === 12 || y === 13) && (Math.abs(a) <= 1 || Math.abs(b) <= 1);
          put(a, y, b, corner ? A.blue_ice : slit ? A.glass : (y % 4 === 0 ? A.stone_block : A.packed_ice));
        }
      }
      put(0, 7, 0, slT); put(0, 12, 0, slT);
      // Cantilevered observation ring gallery + twin snow-capped spire needles
      box(-5, 16, -5, 5, 16, 5, A.stone_brick);
      for (const [sx, sz] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) {
        for (let y = 17; y <= 21; y++) put(sx, y, sz, y === 21 ? A.snow : A.blue_ice);
      }
      // Luminous faceted glass & sea-lantern astronomical observatory dome!
      for (let y = 17; y <= 23; y++) {
        const dy = y - 17;
        const rad = dy <= 2 ? 4 : dy === 3 ? 3 : dy === 4 ? 2 : 1;
        for (let a = -rad; a <= rad; a++) for (let b = -rad; b <= rad; b++) {
          const d2 = a * a + b * b;
          if (d2 > rad * rad + 1) continue;
          const shell = d2 >= (rad - 1) * (rad - 1);
          const rib = a === 0 || b === 0;
          put(a, y, b, shell ? (rib ? A.blue_ice : A.glass) : slT);
        }
      }
      put(0, 24, 0, A.snow); put(0, 25, 0, slT);
      break;
    }
    case 'ice_cathedral': {
      // Colossal Arctic Blue-Ice Spire Cathedral with twin flanking crystalline towers, vaulted nave arch & glowing sea-lantern ice veins!
      const slT = A.sea_lantern ?? A.glowstone;
      // Glacial ice foundation plinth
      box(-9, -6, -6, 9, 1, 6, (x, y, z) => (y === 1 ? A.snow : h(x, z, y) < 0.32 ? A.blue_ice : A.packed_ice));
      // Vaulted central Gothic ice nave arch (open crystalline portal through the heart!)
      for (let y = 2; y <= 14; y++) {
        for (let a = -5; a <= 5; a++) for (let b = -4; b <= 4; b++) {
          if (Math.abs(a) !== 5 && Math.abs(b) !== 4) continue;
          const archOpen = Math.abs(a) <= 2 && y <= 10 - Math.abs(a);
          if (archOpen) continue;
          const [px, pz] = rot(a, b);
          const vein = (Math.abs(a) === 3 || Math.abs(b) === 0) && (y % 3 === 0);
          put(px, y, pz, vein ? slT : h(a, y, b) < 0.45 ? A.blue_ice : A.packed_ice);
        }
      }
      // Soaring central cathedral spire (28m tall!) with pulsing aqua sea-lantern crystal veins
      for (let y = 14; y <= 28; y++) {
        const f = 1 - (y - 14) / 15;
        const rad = Math.max(0, Math.round(f * 3.2));
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > rad + (rad >= 2 ? 1 : 0)) continue;
          const vein = dx === 0 && dz === 0 && (y % 2 === 0);
          put(dx, y, dz, vein ? slT : y >= 26 ? A.snow : (Math.abs(dx) === rad || Math.abs(dz) === rad) ? A.blue_ice : A.packed_ice);
        }
      }
      // Twin flanking needle-sharp bell towers (23m tall!) with glowing sea-lantern crowns
      for (const s of [-7, 7]) {
        for (let y = 2; y <= 23; y++) {
          const rad = y < 12 ? 2 : y < 19 ? 1 : 0;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (rad === 2 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
            const [px, pz] = rot(s + dx, dz);
            const glow = dx === 0 && dz === 0 && (y === 8 || y === 14 || y === 20);
            put(px, y, pz, glow ? slT : y >= 22 ? A.snow : h(s + dx, y, dz) < 0.48 ? A.blue_ice : A.packed_ice);
          }
        }
      }
      // Luminous crystal altar beacon inside the nave
      put(0, 2, 0, A.blue_ice); put(0, 3, 0, slT); put(0, 4, 0, A.glass);
      break;
    }
    case 'frozen_beacon': {
      // Towering Ice-Encrusted Arctic Frozen Beacon Lighthouse with icicle gallery, glowing glass beacon & snow-draped cap!
      const slT = A.sea_lantern ?? A.glowstone;
      box(-5, -6, -5, 5, 2, 5, (x, y, z) => (y === 2 ? A.snow : h(x, z, y) < 0.35 ? A.packed_ice : A.stone_brick));
      for (let y = 3; y <= 16; y++) {
        const rad = y < 9 ? 3 : 2;
        const band = ((Math.floor(y / 3) & 1) === 0);
        for (let x = -rad; x <= rad; x++) for (let z = -rad; z <= rad; z++) {
          if (x * x + z * z > rad * rad + 1) continue;
          const iceCoat = h(x, y, z) < 0.28;
          put(x, y, z, iceCoat ? A.blue_ice : band ? A.packed_ice : A.stone_brick);
        }
      }
      // Frozen observation gallery deck with hanging crystal icicles
      box(-4, 16, -4, 4, 16, 4, A.stone_brick);
      for (const [ix, iz] of [[-4, -2], [4, 2], [-2, 4], [2, -4], [-4, 3], [4, -3]]) {
        put(ix, 15, iz, A.blue_ice); put(ix, 14, iz, A.ice);
      }
      // Blazing dual-tone aqua sea-lantern + warm golden beacon lantern room behind frosted glass
      for (let y = 17; y <= 20; y++) {
        for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
          const edge = Math.abs(x) === 2 || Math.abs(z) === 2;
          const corner = Math.abs(x) === 2 && Math.abs(z) === 2;
          put(x, y, z, corner ? A.blue_ice : edge ? A.glass : (y === 18 || y === 19 ? A.glowstone : slT));
        }
      }
      box(-3, 21, -3, 3, 21, 3, A.packed_ice);
      box(-2, 22, -2, 2, 22, 2, A.snow);
      box(-1, 23, -1, 1, 23, 1, A.blue_ice);
      put(0, 24, 0, slT);
      break;
    }
    case 'mineshaft_trestle': {
      // Gold-Rush Badlands Timber Mineshaft Trestle & Stilted Wooden Water Tower with iron hoops, hanging lanterns & gold-veined mesa piers!
      const lanT = A.lantern ?? A.glowstone;
      const chT = A.chain;
      const deckY = 8, L = 14;
      // Stratified terracotta abutment mounds at both ends of the trestle
      for (const end of [-L, L]) {
        for (let y = -6; y <= deckY; y++) {
          const rad = y < 2 ? 3 : 2;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            const [px, pz] = rot(end + dx, dz);
            const bt = y % 3 === 0 ? A.tc_red : y % 3 === 1 ? A.tc_orange : A.tc_yellow;
            put(px, y, pz, h(end + dx, y, dz) < 0.08 ? (A.gilded_blackstone ?? A.tc_yellow) : bt);
          }
        }
      }
      // Tall cross-braced dark-oak timber trestle bents anchored into canyon ground
      for (const p0 of [-10, -4, 4, 10]) {
        for (let y = -6; y <= deckY; y++) {
          for (const s of [-2, 2]) {
            const [px, pz] = rot(p0, s);
            put(px, y, pz, A.darkoak);
          }
          if (y === 0 || y === 4 || y === deckY - 1) {
            for (let b = -2; b <= 2; b++) { const [px, pz] = rot(p0, b); put(px, y, pz, A.planks); }
          }
        }
      }
      // Elevated mine-cart timber trestle deck with cross-ties & hanging lanterns
      for (let a = -L; a <= L; a++) {
        for (let b = -2; b <= 2; b++) {
          const [px, pz] = rot(a, b);
          put(px, deckY, pz, Math.abs(b) === 2 ? A.darkoak : ((a & 1) === 0 ? A.planks : A.pine_planks));
          if (Math.abs(b) === 2 && (a % 3 === 0)) put(px, deckY + 1, pz, A.darkoak);
        }
        if (a === -7 || a === 7) {
          for (const s of [-2, 2]) {
            const [lx, lz] = rot(a, s);
            if (chT != null) put(lx, deckY - 1, lz, chT);
            put(lx, deckY - 2, lz, lanT);
          }
        }
      }
      // Towering Old-West Timber Water Tank perched over the center trestle span!
      for (let y = deckY + 1; y <= deckY + 8; y++) {
        const hoop = y === deckY + 2 || y === deckY + 6;
        for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) {
          const d2 = dx * dx + dz * dz;
          if (d2 > 11 || d2 < 5) continue;
          put(dx, y, dz, hoop ? A.basalt : A.planks);
        }
      }
      // Conical timber water-tower roof + pouring spout & glowing trackside beacon lantern
      for (let r = 0; r <= 3; r++) {
        const rad = 4 - r;
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (dx * dx + dz * dz > rad * rad + 1) continue;
          put(dx, deckY + 9 + r, dz, r === 0 ? A.darkoak : A.tc_brown);
        }
      }
      const [sx, sz] = rot(0, -4);
      put(sx, deckY + 3, sz, A.darkoak); put(sx, deckY + 2, sz, A.water); put(sx, deckY + 1, sz, A.water);
      const [bx, bz] = rot(0, 4);
      put(bx, deckY + 2, bz, A.darkoak); put(bx, deckY + 1, bz, lanT);
      break;
    }
    case 'desert_obelisk': {
      // Monumental Twin Desert Obelisks flanking a ceremonial avenue with terracotta/gold hieroglyph bands & glowing pyramidion beacons!
      const lanT = A.lantern ?? A.glowstone;
      const goldT = A.gilded_blackstone ?? A.tc_yellow;
      // Ceremonial carved sandstone terrace connecting the twin monoliths
      for (let a = -11; a <= 11; a++) for (let b = -4; b <= 4; b++) {
        const [px, pz] = rot(a, b);
        put(px, -4, pz, A.sandstone); put(px, -3, pz, A.sandstone); put(px, -2, pz, A.sandstone); put(px, -1, pz, A.sandstone);
        put(px, 0, pz, Math.abs(b) === 4 ? A.desert_stone_brick : (Math.abs(a) <= 3 ? A.sandstone_block : A.desert_sandstone));
      }
      // Twin soaring tapered sandstone obelisks (22m tall!)
      for (const s of [-7, 7]) {
        const [ox, oz] = rot(s, 0);
        // Stepped obelisk pedestal
        box(ox - 2, 0, oz - 2, ox + 2, 2, oz + 2, (x, y) => (y === 2 ? A.tc_orange : A.desert_stone_brick));
        for (let y = 3; y <= 19; y++) {
          const rad = y < 12 ? 2 : 1;
          const band = (y === 6 || y === 11 || y === 15) ? A.tc_orange
            : (y === 7 || y === 16) ? goldT
            : (y % 4 === 0) ? A.desert_stone_brick : A.sandstone_block;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (rad === 2 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
            put(ox + dx, y, oz + dz, band);
          }
        }
        // Gleaming glowing pyramidion beacon tip
        box(ox - 1, 20, oz - 1, ox + 1, 20, oz + 1, goldT);
        put(ox, 21, oz, A.glowstone);
        put(ox, 22, oz, A.shroomlight);
        // Flanking warm desert braziers at base of each obelisk
        for (const sb of [-3, 3]) {
          const [bx, bz] = rot(s, sb);
          put(bx, 1, bz, A.desert_stone_brick); put(bx, 2, bz, A.tc_orange); put(bx, 3, bz, lanT);
        }
      }
      break;
    }
    case 'jungle_ziggurat': {
      // Grand Overgrown 4-Tier Stepped Jungle Ziggurat with 4 grand staircases, hanging vine curtains & glowing shroomlight summit shrine!
      const lanT = A.lantern ?? A.shroomlight;
      box(-13, -7, -13, 13, -1, 13, (x, y, z) => (h(x, z, y) < 0.55 ? A.mossycobble : A.cobble));
      const tiers = [[12, 0, 4], [9, 4, 4], [6, 8, 4], [4, 12, 3]];
      for (const [rad, y0, hh] of tiers) {
        for (let y = y0; y < y0 + hh; y++) {
          for (let a = -rad; a <= rad; a++) for (let b = -rad; b <= rad; b++) {
            if (y > y0 && Math.abs(a) < rad - 1 && Math.abs(b) < rad - 1) continue;
            const corner = Math.abs(a) === rad && Math.abs(b) === rad;
            const topLip = y === y0 + hh - 1;
            const v = h(a, y, b);
            const tile = corner ? A.stone_block
              : topLip && v < 0.45 ? A.moss
              : v < 0.48 ? A.mossycobble
              : v < 0.80 ? A.stone_brick : A.cobble;
            put(a, y, b, tile);
          }
        }
        // Corner glowing temple braziers on each ziggurat terrace!
        for (const sx of [-rad, rad]) for (const sz of [-rad, rad]) {
          put(sx, y0 + hh, sz, A.mossycobble);
          put(sx, y0 + hh + 1, sz, rad >= 9 ? A.shroomlight : lanT);
        }
      }
      // Four grand ceremonial staircases ascending all 4 faces of the ziggurat
      for (let step = 0; step <= 14; step++) {
        const dist = 13 - Math.floor(step * 0.68);
        for (let w = -2; w <= 2; w++) {
          const rail = Math.abs(w) === 2;
          const tile = rail ? A.mossycobble : A.stone_brick;
          put(w, step, -dist, tile); put(w, step, dist, tile);
          put(-dist, step, w, tile); put(dist, step, w, tile);
        }
      }
      // Glowing mossy summit temple chamber crowned with blazing shroomlight beacon
      for (let y = 15; y <= 18; y++) {
        for (const sx of [-2, 2]) for (const sz of [-2, 2]) put(sx, y, sz, A.stone_brick);
      }
      box(-3, 19, -3, 3, 19, 3, (x, y, z) => (h(x, z, 2) < 0.4 ? A.moss : A.mossycobble));
      box(-1, 15, -1, 1, 17, 1, A.shroomlight);
      put(0, 20, 0, A.mossycobble); put(0, 21, 0, A.shroomlight);
      // Draping jungle vines cascading down the ziggurat faces
      for (let i = 0; i < 36; i++) {
        const side = i & 3, tier = i % 3;
        const rad = tier === 0 ? 12 : tier === 1 ? 9 : 6;
        const topY = tier === 0 ? 4 : tier === 1 ? 8 : 12;
        const pos = Math.round((h(i, 1, 19) - 0.5) * (rad * 1.6));
        if (Math.abs(pos) <= 2) continue;
        const [vx, vz] = side === 0 ? [pos, -rad - 1] : side === 1 ? [pos, rad + 1] : side === 2 ? [-rad - 1, pos] : [rad + 1, pos];
        const vlen = 2 + Math.floor(h(i, 2, 19) * 4);
        for (let k = 0; k < vlen; k++) put(vx, topY - k, vz, A.vine);
      }
      break;
    }
    case 'bastion_keep': {
      // Monumental Nether Gilded Blackstone Bastion Keep with pouring lava-fall banners, jagged battlements, hanging chains & blazing braziers!
      const blkT = A.blackstone ?? A.basalt;
      const gildT = A.gilded_blackstone ?? blkT;
      const magT = A.magma ?? A.glowstone;
      const chT = A.chain;
      const lanT = A.lantern ?? A.shroomlight;
      const wvT = A.weeping_vines;
      // Heavy stepped blackstone fortress plinth
      box(-10, -7, -10, 10, 1, 10, (x, y, z) => (h(x, z, y) < 0.16 ? magT : h(x, z, y + 1) < 0.65 ? blkT : A.nether_brick));
      // Colossal fortress keep walls (17m tall) with gilded bands & recessed lava-fall banner channels on front & back!
      for (let y = 2; y <= 17; y++) {
        for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) {
          if (Math.abs(a) !== 9 && Math.abs(b) !== 9) continue;
          const corner = Math.abs(a) >= 7 && Math.abs(b) >= 7;
          const lavaChannel = Math.abs(a) <= 1 && Math.abs(b) === 9 && y <= 15;
          if (lavaChannel) continue;
          const gateArch = Math.abs(b) <= 2 && Math.abs(a) === 9 && y <= 7;
          if (gateArch) continue;
          const [px, pz] = rot(a, b);
          const gildBand = (y === 6 || y === 12 || y === 16) && (corner || ((a + b) & 1) === 0);
          put(px, y, pz, gildBand ? gildT : (h(a, y, b) < 0.68 ? blkT : A.nether_brick));
        }
      }
      // Dramatic twin pouring lava-fall banners streaming down recessed channels on front & back facades!
      for (const side of [-9, 9]) {
        for (let y = 0; y <= 15; y++) {
          for (let a = -1; a <= 1; a++) {
            const [lx, lz] = rot(a, side);
            const [bx, bz] = rot(a, side > 0 ? side - 1 : side + 1);
            put(bx, y, bz, y % 4 === 0 ? gildT : blkT);
            if (a === 0 || y < 13) put(lx, y, lz, A.lava);
          }
        }
        // Glowing magma catch basin at the base of each lava banner
        for (let a = -2; a <= 2; a++) {
          const [px, pz] = rot(a, side > 0 ? side + 1 : side - 1);
          put(px, 0, pz, Math.abs(a) <= 1 ? A.lava : magT);
        }
      }
      // Four soaring corner Bastion towers (23m tall!) with jagged gilded battlements & blazing shroomlight beacons
      for (const sx of [-8, 8]) for (const sz of [-8, 8]) {
        for (let y = 17; y <= 23; y++) {
          for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
            const edge = Math.abs(dx) === 2 || Math.abs(dz) === 2;
            if (!edge && y > 18) continue;
            if (y === 23 && ((dx + dz) & 1) === 1) continue; // jagged fortress merlons
            const [px, pz] = rot(sx + dx, sz + dz);
            put(px, y, pz, (y === 21 || y === 23) && h(dx, y, dz) < 0.45 ? gildT : blkT);
          }
        }
        const [bx, bz] = rot(sx, sz);
        put(bx, 19, bz, A.nether_brick); put(bx, 20, bz, A.shroomlight); put(bx, 21, bz, A.glowstone);
      }
      // Hanging iron-chain lanterns & crimson weeping vines framing the fortress archway gates!
      for (const side of [-10, 10]) {
        for (const sb of [-3, 3]) {
          const [lx, lz] = rot(side, sb);
          put(lx, 12, lz, blkT);
          if (chT != null) { put(lx, 11, lz, chT); put(lx, 10, lz, chT); }
          put(lx, 9, lz, lanT);
        }
        if (wvT != null) {
          const [vx, vz] = rot(side, 0);
          for (let k = 0; k < 4; k++) put(vx, 15 - k, vz, wvT);
        }
      }
      break;
    }
  }
  return vox;
}
