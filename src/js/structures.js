// Biome landmark structures & natural formations (temples, pyramids, ice arches, coral reefs,
// basalt clusters, lava spires, terracotta hoodoos, mossy arches, mushroom groves — zero grandstands/pit buildings).
import { hash2 } from './noise.js';

export const vkey = (dx, dy, dz) => ((dy + 64) << 16) | ((dz + 128) << 8) | (dx + 128);
export const vdec = (k) => [(k & 255) - 128, (k >> 16) - 64, ((k >> 8) & 255) - 128];

const SPAWN_CHANCE = {
  desert: 0.86,
  jungle: 0.88,
  taiga: 0.82,
  nether: 0.90,
  arctic: 0.88,
  shore: 0.88,
  plains: 0.78,
  darkforest: 0.86,
  cherry: 0.88,
  peaks: 0.86,
  ocean: 0.92,
  badlands: 0.88,
  meadow: 0.80,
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
]);
export function isMajorStructure(type) { return MAJOR_STRUCTS.has(type); }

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
      box(-15, -2, -15, 15, 5, 15, A.sandstone_block);
      box(-10, 5, -10, 10, 10, 10, A.desert_stone_brick);
      box(-5, 10, -5, 5, 15, 5, A.sandstone_block);
      box(-2, 15, -2, 2, 17, 2, A.tc_orange);
      return true;
    case 'temple':
      box(-9, -2, -9, 9, 5, 9, A.mossycobble);
      box(-6, 5, -6, 6, 9, 6, A.cobble);
      box(-4, 9, -4, 4, 13, 4, A.mossycobble);
      box(-1, 13, -1, 1, 16, 1, A.shroomlight);
      return true;
    case 'monument':
      box(-14, -1, -14, 14, 5, 14, A.prismarine);
      box(-9, 5, -9, 9, 10, 9, A.dark_prismarine);
      box(-3, 10, -3, 3, 14, 3, A.glowstone);
      return true;
    case 'lighthouse':
      box(-4, -3, -4, 4, 3, 4, A.stone_brick);
      box(-3, 3, -3, 3, 11, 3, A.wool_red);
      box(-2.5, 11, -2.5, 2.5, 20, 2.5, A.wool_white);
      box(-2.5, 20, -2.5, 2.5, 25, 2.5, A.glowstone);
      box(-2, 25, -2, 2, 27, 2, A.wool_red);
      return true;
    case 'windmill':
      box(-3.5, -2, -3.5, 3.5, 4, 3.5, A.stone_brick);
      box(-2.2, 4, -2.2, 2.2, 15, 2.2, A.planks);
      box(-6.5, 10.5, -3.5, 6.5, 13, -2.2, A.wool_white);
      box(-1.2, 6, -3.5, 1.2, 18, -2.2, A.wool_white);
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
      box(-8, 0, -4, 8, 7, 4, A.calcite ?? A.silver_sand);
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
      box(-5, -2, -1, -3, 10, 1, A.crimson_stem);
      box(3, -2, -1, 5, 10, 1, A.crimson_stem);
      box(-6.5, 8.5, -1.2, 6.5, 11, 1.2, A.crimson_stem);
      return true;
    case 'hoodoo': {
      const H = 12 + Math.floor(st.r * 10);
      box(-3, -2, -3, 3, H * 0.45, 3, A.tc_orange);
      box(-1.8, H * 0.45, -1.8, 1.8, H * 0.78, 1.8, A.tc_red);
      box(-3.2, H * 0.78, -3.2, 3.2, H + 1, 3.2, A.tc_yellow);
      return true;
    }
    case 'mesa_arch': case 'sandstone_arch': case 'ice_arch': case 'coral_arch': case 'prismarine_arch': {
      const span = 6 + Math.floor(st.r * 3), H = 8 + Math.floor(st.r * 5);
      const t = st.type === 'mesa_arch' ? A.tc_orange
        : st.type === 'sandstone_arch' ? A.sandstone_block
        : st.type === 'ice_arch' ? A.packed_ice
        : st.type === 'coral_arch' ? A.coral_pink : A.prismarine;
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
      box(-1, 0, -1, 1, 7, 1, A.mush_stem);
      box(-3, 7, -3, 3, 9.5, 3, A.mush_red);
      box(2, 5, 0, 6, 7, 4, A.mush_brown);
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
      box(-5, -2, -5, 5, 5, 5, A.crimson_stem);
      box(-6.5, 5, -6.5, 6.5, 7, 6.5, A.darkoak);
      box(-3.5, 7, -3.5, 3.5, 12, 3.5, A.cherry_leaves_o);
      box(-4.5, 12, -4.5, 4.5, 14, 4.5, A.darkoak);
      return true;
    case 'mineshaft_portal':
      box(-5, -2, -3, 5, 6, 3, A.tc_orange);
      box(-3, 0, 2.5, 3, 5, 4, A.darkoak);
      return true;
    case 'ruined_portal':
      box(-5, -1, -1.5, 5, 13, 1.5, A.obsidian);
      box(-2.5, 2, -1, 2.5, 10, 1, A.amethyst ?? A.coral_purple);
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
      if (c.band) type = r < 0.58 ? 'sandstone_arch' : 'boulder';
      else type = r < 0.28 ? 'pyramid' : r < 0.48 ? 'desert_oasis' : r < 0.68 ? 'sandstone_arch' : r < 0.82 ? 'well' : r < 0.92 ? 'fossil' : 'boulder';
      break;
    case 'jungle':
      type = c.fluid ? null : r < 0.28 ? 'temple' : r < 0.52 ? 'bamboo_grove' : r < 0.74 ? 'waterfall_cliff' : r < 0.92 ? 'mossy_arch' : 'boulder';
      break;
    case 'taiga':
      type = c.fluid ? null : c.top === A.snow ? 'rock_spire' : r < 0.28 ? 'taiga_cabin' : r < 0.50 ? 'rock_spire' : r < 0.72 ? 'waterfall_cliff' : r < 0.88 ? 'stone_ruin' : 'fallen_giant';
      break;
    case 'nether': {
      const nz = typeof world.netherZone === 'function' ? world.netherZone(c.s) : 'crimson';
      if (c.fluid === 2) {
        type = nz === 'fortress' ? (r < 0.62 ? 'bastion_bridge' : r < 0.85 ? 'bridge' : 'lavaspire')
          : r < 0.36 ? 'bastion_bridge' : r < 0.58 ? 'bridge' : r < 0.82 ? 'lavaspire' : 'obsidian_spire';
      } else if (nz === 'fortress') {
        type = r < 0.48 ? 'nether_fortress_arch' : r < 0.78 ? 'bastion_bridge' : 'ruined_portal';
      } else if (nz === 'soul') {
        type = r < 0.56 ? 'soul_fossil' : r < 0.82 ? 'basalt_cluster' : 'ruined_portal';
      } else if (nz === 'basalt') {
        type = r < 0.46 ? 'basalt_cluster' : r < 0.76 ? 'lavaspire' : 'obsidian_spire';
      } else {
        type = r < 0.34 ? 'nether_fortress_arch' : r < 0.60 ? 'lavaspire' : r < 0.82 ? 'ruined_portal' : 'obsidian_spire';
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
      type = c.fluid ? null : r < 0.38 ? 'shroom_grove' : r < 0.66 ? 'woodland_tower' : r < 0.86 ? 'mossy_arch' : 'fallen_giant';
      break;
    case 'cherry':
      type = c.fluid ? null : r < 0.30 ? 'torii_shrine' : r < 0.56 ? 'cherry_pagoda' : r < 0.78 ? 'cherry_pond' : 'waterfall_cliff';
      break;
    case 'meadow':
      type = c.fluid ? null : r < 0.32 ? 'windmill' : r < 0.58 ? 'plains_cottage' : r < 0.80 ? 'waterfall_cliff' : 'stone_ruin';
      break;
    case 'plains':
      type = c.fluid ? null : r < 0.38 ? 'plains_cottage' : r < 0.68 ? 'windmill' : r < 0.88 ? 'stone_ruin' : 'fallen_giant';
      break;
    case 'peaks':
      type = c.fluid ? null : r < 0.32 ? 'glacial_ridge' : r < 0.56 ? 'ice_spire_cluster' : r < 0.74 ? 'taiga_cabin' : r < 0.90 ? 'ice_arch' : 'waterfall_cliff';
      break;
    case 'badlands':
      type = c.fluid ? null : r < 0.36 ? 'hoodoo' : r < 0.64 ? 'mesa_arch' : r < 0.86 ? 'mineshaft_portal' : 'fossil';
      break;
    case 'arctic':
      type = c.top === A.ice
        ? (r < 0.42 ? 'ice_spire_cluster' : r < 0.72 ? 'iceberg' : 'ice_arch')
        : (r < 0.34 ? 'ice_spire_cluster' : r < 0.58 ? 'ice_arch' : r < 0.80 ? 'igloo' : 'iceberg');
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
  if ((type === 'pyramid' || type === 'temple' || type === 'monument' || type === 'bridge' || type === 'bastion_bridge' || type === 'lighthouse' || type === 'windmill' || type === 'desert_oasis' || type === 'waterfall_cliff' || type === 'lush_waterfall' || type === 'ancient_viaduct' || type === 'plains_cottage' || type === 'coastal_villa' || type === 'taiga_cabin' || type === 'woodland_tower' || type === 'cherry_pagoda' || type === 'mineshaft_portal' || type === 'ruined_portal') && c.d < 36) return null;
  if (type === 'bridge' || type === 'bastion_bridge') {
    for (const e of [-42, 42]) {
      const ex = dir ? x : x + e, ez = dir ? z + e : z;
      if (world.track.near(ex, ez, false).d < 34) return null;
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
      const H = 15;
      box(-H, -6, -H, H, -1, H, A.sandstone);
      for (let l = 0; l <= H; l++) {
        const s = H - l;
        const t = l === 4 || l === 9 || l === 13 ? A.desert_stone_brick : l === H ? A.tc_orange : A.sandstone_block;
        box(-s, l, -s, s, l, s, t);
      }
      for (let y = 0; y < 5; y++) for (let k = -1; k <= 1; k++) for (let d = 0; d < 5; d++) { const [a, b] = rot(k, -H + d); del(a, y, b); }
      for (const [a, b] of [[-H, -H], [H, -H], [-H, H], [H, H]]) box(a - 1, 0, b - 1, a + 1, 8, b + 1, (x, y) => (y === 8 ? A.tc_orange : y === 5 ? A.desert_stone_brick : A.desert_sandstone));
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
      // Dramatic tilted wooden sunken shipwreck with tall broken mast, tattered sail, cabin & treasure chest!
      const L = 10 + Math.floor(st.r * 5);
      const chestT = A.chest_front ?? A.planks;
      for (let a = -L; a <= L; a++) {
        const w = a > L - 4 ? Math.max(0, 3 - (a - (L - 4))) : 3;
        if (h(a, 0, 1) < 0.08) continue;
        const tilt = Math.round((a + L) * 0.14); // dramatic sunken tilt rising at the bow!
        for (let b = -w; b <= w; b++) {
          const [px, pz] = rot(a, b), wall = Math.abs(b) === w;
          put(px, tilt, pz, A.planks);
          if (wall || a === -L) {
            put(px, tilt + 1, pz, A.planks);
            put(px, tilt + 2, pz, h(a, b, 2) > 0.32 ? A.pine_planks : A.darkoak);
            if (a < -L + 5) put(px, tilt + 3, pz, A.pine_planks);
          }
        }
      }
      // Tall broken mast + tattered white/red sail planks
      const [mx, mz] = rot(-1, 0);
      for (let y = 1; y <= 14; y++) put(mx, y, mz, A.tree);
      for (let y = 6; y <= 12; y++) for (let s = -3; s <= 3; s++) {
        if (h(s, y, 5) < 0.28) continue;
        const [sx, sz] = rot(-1, s);
        put(sx, y, sz, (y === 9) ? A.wool_red : A.wool_white);
      }
      // Stern captain's cabin & glowing treasure chest!
      {
        const [cx, cz] = rot(-L + 3, 0);
        box(cx - 1, 1, cz - 1, cx + 1, 3, cz + 1, A.pine_planks);
        const [tx, tz] = rot(-L + 6, 0);
        put(tx, 2, tz, chestT);
        put(tx, 3, tz, A.sea_lantern ?? A.glowstone);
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
      // Iconic Minecraft Prismarine Ocean Monument with carved prismarine bricks, glowing aqua sea lanterns & colonnade wings!
      const pbT = A.prismarine_bricks ?? A.prismarine;
      const slT = A.sea_lantern ?? A.glowstone;
      const H = 11;
      for (let l = 0; l <= H; l++) {
        const sz = 16 - l;
        for (let x = -sz; x <= sz; x++) for (let z = -sz; z <= sz; z++) {
          if (l > 0 && Math.max(Math.abs(x), Math.abs(z)) < sz - 1) continue;
          const lantern = (l === 3 || l === 7) && (Math.abs(x) === sz || Math.abs(z) === sz) && ((Math.abs(x) + Math.abs(z)) % 4 === 0);
          put(x, l, z, lantern ? slT : l % 3 === 2 ? A.dark_prismarine : (l & 1) ? pbT : A.prismarine);
        }
      }
      // Corner guardian towers crowned with bright aqua sea lanterns
      for (const [a, b] of [[-15, -15], [15, -15], [-15, 15], [15, 15]]) {
        box(a - 1, -2, b - 1, a + 1, 14, b + 1, (x, y) => (y > 11 ? slT : (y % 3 === 0 ? A.dark_prismarine : pbT)));
      }
      // Grand temple crown & glowing Sea Lantern core
      box(-4, H, -4, 4, H + 5, 4, (x, y, z) => ((Math.abs(x) === 4 || Math.abs(z) === 4) ? ((y & 1) ? pbT : A.dark_prismarine) : slT));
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
      // dramatic craggy alpine/taiga/coastal rock pinnacle
      const H = 10 + Math.floor(st.r * 14), baseR = 3.2 + st.r * 2.2;
      const snowTop = world.st === 'peaks' || world.st === 'arctic';
      for (let y = -3; y <= H; y++) {
        const f = Math.max(0, 1 - y / (H + 1));
        const rr = baseR * Math.pow(f, 0.72);
        const lim = Math.ceil(rr + 2);
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          const n = h(x, z, y >> 1) * 1.4;
          if (x * x + z * z > (rr + n) * (rr + n)) continue;
          const v = h(x, y, z);
          const t = snowTop && y >= H - 2 ? A.snow : v < 0.25 ? A.cobble : v < 0.45 && world.st !== 'peaks' ? A.mossycobble : A.stone;
          put(x, y, z, t);
        }
      }
      break;
    }
    case 'sea_stack': {
      // coastal sea stack with mossy cap
      const H = 9 + Math.floor(st.r * 11), baseR = 3.5 + st.r * 2.5;
      for (let y = -6; y <= H; y++) {
        const f = 1 - Math.max(0, y) / (H + 3);
        const rr = baseR * (0.45 + 0.55 * f);
        const lim = Math.ceil(rr + 2);
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          if (x * x + z * z > (rr + h(x, z, y) * 1.2) ** 2) continue;
          put(x, y, z, y === H ? A.grass : y < 1 ? A.mossycobble : h(x, y, z) < 0.25 ? A.cobble : A.stone);
        }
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
      // dark forest cluster of 3 towering red & brown giant mushrooms on moss
      const spots = [[0, 0, 7, true], [4, 2, 5, false], [-3, -2, 6, true]];
      for (let s = 0; s < spots.length; s++) {
        const [ox, oz, sh, isRed] = spots[s];
        const hh = sh + Math.floor(h(s, 1, 3) * 3);
        for (let y = -1; y < hh; y++) put(ox, y, oz, A.mush_stem);
        const rad = isRed ? 2 : 3;
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (dx * dx + dz * dz > rad * rad + 1) continue;
          put(ox + dx, hh, oz + dz, isRed ? A.mush_red : A.mush_brown);
          if (isRed && (Math.abs(dx) === rad || Math.abs(dz) === rad)) put(ox + dx, hh - 1, oz + dz, A.mush_red);
        }
      }
      break;
    }
    case 'hoodoo': {
      // eroded badlands terracotta pillar with banded layers and wide caprock
      const H = 12 + Math.floor(st.r * 10);
      const bands = [A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_orange, A.tc_brown, A.tc_red];
      for (let y = -3; y <= H; y++) {
        const waist = y > H * 0.4 && y < H * 0.78 ? 1.4 : y >= H * 0.78 ? 2.8 : 2.6 * (1 - y / (H * 1.8));
        const lim = Math.ceil(waist + 1);
        const bt = bands[((Math.floor(y / 2) % bands.length) + bands.length) % bands.length];
        for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
          if (x * x + z * z > (waist + h(x, z, y >> 1) * 0.7) ** 2) continue;
          put(x, y, z, bt);
        }
      }
      break;
    }
    case 'ice_arch': {
      // sculpted arctic/peaks glacial blue-ice arch & crystal spikes
      const span = 5 + Math.floor(st.r * 3), H = 8 + Math.floor(st.r * 5);
      for (let a = -span; a <= span; a++) {
        const archY = Math.round(H * Math.cos((a / (span + 1)) * (Math.PI * 0.5)));
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -3 : Math.max(archY - 2, 3);
        for (let y = yMin; y <= archY + 1; y++) {
          for (let b = -1; b <= 1; b++) {
            if (Math.abs(b) === 1 && h(a, y, b) < 0.4) continue;
            const [px, pz] = rot(a, b);
            put(px, y, pz, y > archY ? A.snow : h(a, y, b) < 0.35 ? A.blue_ice : A.packed_ice);
          }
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
      const R = 4.5;
      box(-5, -3, -5, 5, -1, 5, A.snow);
      for (let y = 0; y <= 5; y++) for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) if (x * x + z * z + (y * 1.05) ** 2 <= R * R) put(x, y, z, A.snow);
      for (let d = -7; d <= -4; d++) for (let k = -1; k <= 1; k++) for (let y = 0; y <= 2; y++) { const [a, b] = rot(k, d); put(a, y, b, A.snow); }
      for (let d = -7; d <= -3; d++) for (let y = 0; y <= 1; y++) { const [a, b] = rot(0, d); del(a, y, b); }
      // Warm cozy interior hearth glow peeking out of frosted ice window
      put(0, 1, 0, A.glowstone);
      for (const s of [-4, 4]) { const [wx, wz] = rot(s, 0); put(wx, 1, wz, A.glass); }
      put(0, 6, 0, A.packed_ice);
      break;
    }
    case 'iceberg': {
      const R = 5 + st.r * 5, H = 7 + st.r * 12;
      for (let y = -4; y <= H; y++) {
        const rr = R * (1 - Math.max(0, y) / (H + 2)) ** 0.8;
        for (let x = -12; x <= 12; x++) for (let z = -12; z <= 12; z++) {
          const n = h(x, z, 0) * 1.6;
          if (x * x + z * z > (rr + n) * (rr + n)) continue;
          put(x, y, z, y >= H - 1 ? A.snow : h(x, y, z) < 0.22 ? A.blue_ice : A.packed_ice);
        }
      }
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
      // Colossal Minecraft Soul Sand Valley giant ribcage bone fossil surrounded by cyan soul-fire braziers!
      const boneT = A.calcite ?? A.silver_sand;
      const blkT = A.blackstone ?? A.basalt;
      const soulF = A.soul_fire;
      const L = 8;
      // Spine + arched giant pale ribs
      for (let a = -L; a <= L; a++) {
        const [px, pz] = rot(a, 0);
        put(px, 0, pz, boneT); put(px, 1, pz, boneT);
        if ((a & 1) === 0) {
          for (let s of [-1, 1]) {
            for (let k = 1; k <= 4; k++) {
              const [rx, rz] = rot(a, s * k);
              const ry = k <= 2 ? k + 1 : 6 - (k - 2);
              put(rx, ry, rz, boneT);
              if (k === 4) { put(rx, ry + 1, rz, boneT); put(rx, ry + 2, rz, boneT); }
            }
          }
        }
      }
      // Flanking basalt soul-fire braziers
      for (const [a, b] of [[-L - 2, -3], [-L - 2, 3], [L + 2, -3], [L + 2, 3]]) {
        const [bx, bz] = rot(a, b);
        put(bx, 0, bz, blkT); put(bx, 1, bz, blkT); put(bx, 2, bz, A.soul_soil ?? blkT);
        if (soulF != null) put(bx, 3, bz, soulF);
        else put(bx, 3, bz, A.soul_lantern ?? A.glowstone);
      }
      break;
    }
    case 'lavaspire': {
      const H = 24 + Math.floor(st.r * 22);
      for (let y = -2; y < H; y++) {
        const w = Math.max(0, Math.round((1 - y / H) * 4.2));
        for (let x = -w; x <= w; x++) for (let z = -w; z <= w; z++) if (x * x + z * z <= w * w + 0.5) put(x, y, z, h(x, z, y) < 0.1 ? A.glowstone : A.netherrack);
      }
      for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) put(x, H, z, A.glowstone);
      const top = Math.floor(H * 0.75), side = Math.round((1 - top / H) * 4.2) + 1;
      const [fx, fz] = rot(0, side);
      for (let y = top; y >= -1; y--) put(fx, y, fz, A.lava);
      const [px, pz] = rot(0, side + 1);
      for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) put(px + x, -1, pz + z, A.lava);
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
      // Flanking cyan soul-lantern braziers lining the ceremonial walkway
      for (const s of [-span + 2, -4, 4, span - 2]) {
        for (const zSide of [-4, 4]) {
          const [lx, lz] = rot(s, zSide);
          put(lx, 2, lz, brickT); put(lx, 3, lz, sculkT); put(lx, 4, lz, soulT); put(lx, 5, lz, brickT);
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
      // Grand Dripstone Cathedral spire cluster: 13 tapered stalagmites + colossal hourglass pillar rising from wet tuff/water terraces!
      const dripT = A.dripstone ?? A.tc_brown, tuffT = A.tuff ?? A.stone, deepT = A.deepslate ?? A.stone;
      // Wet stepped tuff & shallow turquoise reflection basin
      for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) {
        const d2 = x * x + z * z;
        if (d2 > 49) continue;
        if (d2 <= 18) {
          put(x, -1, z, deepT);
          put(x, 0, z, d2 <= 10 ? A.water : (h(x, z, 19) < 0.55 ? dripT : tuffT));
        } else if (h(x, z, 20) < 0.72) {
          put(x, 0, z, h(x, z, 21) < 0.55 ? dripT : tuffT);
        }
      }
      // Colossal central hourglass dripstone cathedral column (26-34m tall!)
      const colH = 26 + Math.floor(st.r * 8);
      for (let y = -2; y <= colH; y++) {
        const f = Math.abs((y / colH) - 0.5) * 2;
        const rad = f > 0.72 ? 3 : f > 0.42 ? 2 : f > 0.14 ? 1 : 0;
        for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
          if (Math.abs(dx) + Math.abs(dz) > rad + (f > 0.85 ? 1 : 0)) continue;
          const v = h(dx, y, dz);
          put(dx, y, dz, (y <= 1 && v < 0.35) ? tuffT : v < 0.82 ? dripT : A.tc_brown);
        }
      }
      // Ring of 12 dramatic tapered stalagmite spires of varied heights
      for (let k = 0; k < 12; k++) {
        const ang = (k / 12) * Math.PI * 2 + st.r * 2.5;
        const dist = 3.2 + h(k, 1, 14) * 4.8;
        const sx = Math.round(Math.cos(ang) * dist), sz = Math.round(Math.sin(ang) * dist);
        const sh = 6 + Math.floor(Math.pow(h(k, 3, 14), 1.15) * 18);
        for (let y = -2; y <= sh; y++) {
          const rad = y < sh * 0.25 ? 2 : y < sh * 0.62 ? 1 : 0;
          for (let dx = -rad; dx <= rad; dx++) for (let dz = -rad; dz <= rad; dz++) {
            if (Math.abs(dx) + Math.abs(dz) > rad) continue;
            const v = h(sx + dx, y, sz + dz);
            const tile = (y <= 0 && v < 0.38) ? tuffT : v < 0.82 ? dripT : A.tc_brown;
            put(sx + dx, y, sz + dz, tile);
          }
        }
      }
      // Subtle warm amber backlight accents tucked behind the cluster
      put(4, 1, -3, A.shroomlight); put(-4, 1, 3, A.shroomlight);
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
      // Grand cracked-open 3-layer Minecraft amethyst geode: basalt/obsidian shell -> crisp white calcite -> hollow faceted amethyst crystal cavern!
      const ameT = A.amethyst ?? A.coral_purple, calT = A.calcite ?? A.tc_white, deepT = A.deepslate ?? A.basalt;
      const R = 8;
      for (let y = -1; y <= R * 2 - 1; y++) {
        const cy = y - R + 1;
        for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
          const d = Math.hypot(x, cy, z);
          if (d > R + 0.45 || d < R - 2.6) continue;
          const [rx, rz] = rot(x, z);
          if (rx > 1 && cy > -2) continue; // dramatic cracked-open grotto mouth showing crystal interior!
          if (d > R - 0.90) put(rx, y, rz, h(x, y, z) < 0.62 ? A.basalt : A.obsidian);
          else if (d > R - 1.75) put(rx, y, rz, calT); // crisp white calcite shell
          else put(rx, y, rz, ameT); // sparkling faceted purple amethyst lining
        }
      }
      // Interior soaring amethyst crystal spires + subtle reflective pool at mouth
      for (const [cx, cz, ch] of [[0, 0, 5], [-2, 1, 4], [1, -2, 3], [-2, -2, 4], [-1, 3, 3]]) {
        const [rx, rz] = rot(cx, cz);
        for (let y = 1; y <= ch; y++) put(rx, y, rz, ameT);
      }
      for (let a = 1; a <= 4; a++) for (let b = -2; b <= 2; b++) {
        const [rx, rz] = rot(a, b);
        put(rx, -1, rz, deepT);
        if (Math.abs(b) <= 1 && a <= 3) put(rx, 0, rz, A.water);
      }
      put(0, 1, 0, A.shroomlight);
      break;
    }
    case 'lush_waterfall': {
      // Gorgeous Lush Caves terraced stone/clay/moss cliff with cascading turquoise waterfall, shallow lagoon & flowering azalea canopy!
      // (ZERO garish purple plaster & ZERO chunky solid green vine blocks!)
      const deepT = A.deepslate ?? A.stone, tuffT = A.tuff ?? A.stone, azaT = A.azalea_leaves ?? A.moss;
      const H = 18 + Math.floor(st.r * 8), W = 7;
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
      // Flowering azalea tree perched gracefully on the mossy waterfall ledge!
      const [tx, tz] = rot(-4, -1);
      for (let y = H; y <= H + 4; y++) put(tx, y, tz, A.tree);
      for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 0; dy <= 2; dy++) {
        if (dx * dx + dz * dz + dy * dy > 6) continue;
        put(tx + dx, H + 4 + dy, tz + dz, h(dx, dy, dz) < 0.72 ? azaT : A.moss);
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
      // Warm recessed sunlit cave lantern tucked inside the mossy cliff behind the waterfall mist
      const [gx, gz] = rot(0, 0);
      put(gx, 3, gz, A.glowstone);
      put(gx, H - 2, gz, A.shroomlight);
      break;
    }
    // ---- 110% BIOME LANDMARKS (ZERO GRANDSTANDS/PIT BUILDINGS) ----
    case 'lighthouse': {
      // Classic red-and-white striped Minecraft coastal lighthouse with glowing beacon
      const H = 20;
      box(-4, -5, -4, 4, 1, 4, (x, y, z) => (h(x, z, y) < 0.35 ? A.cobble : A.stone_brick));
      for (let y = 2; y <= H; y++) {
        const rad = y < 10 ? 3 : 2;
        const stripe = ((Math.floor(y / 3) & 1) === 0) ? A.wool_red : A.wool_white;
        for (let x = -rad; x <= rad; x++) for (let z = -rad; z <= rad; z++) {
          if (x * x + z * z > rad * rad + 1) continue;
          put(x, y, z, stripe);
        }
      }
      // Lantern gallery & glowing beacon
      box(-3, H + 1, -3, 3, H + 1, 3, A.stone_brick);
      for (let y = H + 2; y <= H + 4; y++) {
        for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
          const edge = Math.abs(x) === 2 || Math.abs(z) === 2;
          put(x, y, z, edge ? A.glass : A.glowstone);
        }
      }
      box(-2, H + 5, -2, 2, H + 5, 2, A.wool_red);
      box(-1, H + 6, -1, 1, H + 6, 1, A.wool_red);
      put(0, H + 7, 0, A.glowstone);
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
      // Iconic Japanese crimson Torii gate + mossy stone lanterns for Cherry biome
      for (const s of [-4, 4]) {
        const [px, pz] = rot(s, 0);
        box(px - 1, -3, pz - 1, px + 1, 0, pz + 1, A.stone_brick);
        for (let y = 1; y <= 9; y++) put(px, y, pz, A.crimson_stem);
      }
      for (let a = -6; a <= 6; a++) {
        const [px, pz] = rot(a, 0);
        put(px, 7, pz, A.crimson_stem);
        put(px, 9, pz, A.crimson_stem);
        put(px, 10, pz, Math.abs(a) >= 5 ? A.darkoak : A.obsidian);
        if (Math.abs(a) === 6) put(px, 11, pz, A.darkoak);
      }
      // Flanking mossy stone lanterns with shroomlight glow
      for (const s of [-6, 6]) {
        const [lx, lz] = rot(s, 3);
        put(lx, 0, lz, A.mossycobble); put(lx, 1, lz, A.cobble); put(lx, 2, lz, A.shroomlight); put(lx, 3, lz, A.stone_brick);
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
      // Dramatic jagged wall of snow-capped blue-ice alpine spires
      const L = 7 + Math.floor(st.r * 4);
      for (let a = -L; a <= L; a++) {
        const peak = Math.round((1 - Math.abs(a) / (L + 2)) * (14 + st.r * 10) + h(a, 1, 8) * 5);
        for (let y = -3; y <= peak; y++) {
          const w = y < peak * 0.45 ? 2 : y < peak * 0.8 ? 1 : 0;
          for (let b = -w; b <= w; b++) {
            const [px, pz] = rot(a, b);
            const t = y >= peak - 1 ? A.snow : h(a, y, b) < 0.35 ? A.blue_ice : A.packed_ice;
            put(px, y, pz, t);
          }
        }
      }
      break;
    }
    case 'mesa_arch': {
      // Sculpted layered terracotta natural arch
      const span = 6 + Math.floor(st.r * 3), H = 8 + Math.floor(st.r * 5);
      const bands = [A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_brown, A.tc_orange];
      for (let a = -span; a <= span; a++) {
        const archY = Math.round(H * Math.cos((a / (span + 1)) * (Math.PI * 0.5)));
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -3 : Math.max(archY - 3, 2);
        for (let y = yMin; y <= archY; y++) {
          const bt = bands[((Math.floor(y / 2) % bands.length) + bands.length) % bands.length];
          for (let b = -1; b <= 1; b++) {
            const [px, pz] = rot(a, b);
            put(px, y, pz, bt);
          }
        }
      }
      break;
    }
    case 'bamboo_grove': {
      // Dense towering jungle bamboo stalks around mossy stone
      box(-2, -1, -2, 2, 0, 2, A.mossycobble);
      for (let k = 0; k < 14; k++) {
        const bx = Math.round((h(k, 1, 15) - 0.5) * 10), bz = Math.round((h(k, 2, 15) - 0.5) * 10);
        const bh = 8 + Math.floor(h(k, 3, 15) * 10);
        for (let y = 0; y <= bh; y++) put(bx, y, bz, y % 3 === 0 ? A.moss : A.cactus);
        put(bx + 1, bh - 1, bz, A.jungleleaves); put(bx - 1, bh, bz, A.jungleleaves); put(bx, bh + 1, bz, A.jungleleaves);
      }
      break;
    }
    case 'desert_oasis': {
      // Lush desert spring ringed with grass, sandstone, and 3 leaning palms
      const R = 6;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        const d2 = x * x + z * z;
        if (d2 <= 14) { put(x, -1, z, A.sand); put(x, 0, z, A.water); }
        else if (d2 <= 32) put(x, 0, z, h(x, z, 6) < 0.7 ? A.grass : A.sandstone);
      }
      for (const [ox, oz, dx] of [[4, 2, 1], [-4, 1, -1], [0, -5, 1]]) {
        let px = ox;
        for (let y = 1; y <= 8; y++) { if (y === 5) px += dx; put(px, y, oz, A.jungletree); }
        for (const [fx, fz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]) {
          put(px + fx, 9, oz + fz, A.leaves); put(px + fx * 2, 8, oz + fz * 2, A.leaves);
        }
        put(px, 9, oz, A.leaves);
      }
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
      // Classic rustic Minecraft stone & oak windmill with wool sails
      const H = 14;
      box(-3, -4, -3, 3, 2, 3, (x, y, z) => (h(x, z, y) < 0.4 ? A.cobble : A.stone_brick));
      for (let y = 3; y <= H; y++) {
        const r2 = y < 9 ? 2 : 1;
        for (let x = -r2; x <= r2; x++) for (let z = -r2; z <= r2; z++) {
          const corner = Math.abs(x) === r2 && Math.abs(z) === r2;
          put(x, y, z, corner ? A.tree : A.planks);
        }
      }
      box(-2, H + 1, -2, 2, H + 1, 2, A.pine_planks);
      put(0, H + 2, 0, A.pine_planks);
      // 4 wool sails on front face
      const hubY = H - 2;
      const [hx, hz] = rot(0, -3);
      put(hx, hubY, hz, A.tree);
      for (let k = 1; k <= 6; k++) {
        for (const [da, dy] of [[k, 0], [-k, 0], [0, k], [0, -k]]) {
          const [sx, sz] = rot(da, -3);
          put(sx, hubY + dy, sz, A.tree);
          if (k >= 2) {
            const [wx, wz] = rot(da + (dy ? 1 : 0), -3);
            put(wx, hubY + dy + (da ? 1 : 0), wz, A.wool_white);
          }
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
      // Dramatic Minecraft rocky cliff face with cascading waterfall pouring into a frothy mossy basin
      const H = 14 + Math.floor(st.r * 9), W = 5;
      const isPeaks = world.st === 'peaks', isCherry = world.st === 'cherry', isJungle = world.st === 'jungle';
      for (let y = -3; y <= H; y++) {
        const depth = Math.max(2, Math.round(5 - (y / (H + 2)) * 2.5));
        for (let a = -W; a <= W; a++) {
          const edge = Math.abs(a) === W && y > H * 0.65;
          if (edge) continue;
          for (let b = -depth; b <= 0; b++) {
            const [px, pz] = rot(a, b);
            const v = h(a, y, b);
            const t = y === H ? (isPeaks ? A.snow : isCherry ? A.moss : A.grass)
              : (isPeaks && y > H - 3) ? A.snow
              : v < 0.25 ? A.mossycobble : v < 0.45 ? A.cobble : A.stone;
            put(px, y, pz, t);
          }
        }
      }
      // Cascading water curtain down the front face + froth splash pool
      for (let y = 0; y <= H; y++) {
        for (let a = -1; a <= 1; a++) {
          if (Math.abs(a) === 1 && y > H - 2) continue;
          const [wx, wz] = rot(a, 1);
          put(wx, y, wz, A.water);
        }
      }
      for (let a = -4; a <= 4; a++) for (let b = 1; b <= 5; b++) {
        const d2 = a * a + (b - 2.5) * (b - 2.5);
        if (d2 > 13) continue;
        const [px, pz] = rot(a, b);
        put(px, -1, pz, A.clay);
        put(px, 0, pz, d2 <= 6 ? A.water : (h(a, b, 4) < 0.32 ? A.snow : A.mossycobble));
      }
      // Framing foliage on crest
      if (isCherry || isJungle) {
        for (const a of [-W + 1, W - 1]) {
          const [fx, fz] = rot(a, 0);
          for (let k = 1; k <= 4; k++) put(fx, H - k, fz, isCherry ? A.cherry_leaves : A.vine);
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
      // Towering colorful subsea coral reef arch in all 5 coral colors with glowing aqua sea lanterns
      const slT = A.sea_lantern ?? A.glowstone;
      const span = 7 + Math.floor(st.r * 3), H = 11 + Math.floor(st.r * 4);
      const cs = [A.coral_blue, A.coral_pink, A.coral_purple, A.coral_yellow, A.coral_red ?? A.coral_pink];
      for (let a = -span; a <= span; a++) {
        const archY = Math.round(H * Math.cos((a / (span + 1)) * (Math.PI * 0.5)));
        const pillar = Math.abs(a) >= span - 1;
        const yMin = pillar ? -3 : Math.max(archY - 2, 3);
        for (let y = yMin; y <= archY + 1; y++) {
          for (let b = -1; b <= 1; b++) {
            const [px, pz] = rot(a, b);
            const lantern = b === 0 && y === archY && (Math.abs(a) % 3 === 0);
            const ct = cs[(((Math.floor((a + y + 20) / 2)) % 5) + 5) % 5];
            put(px, y, pz, lantern ? slT : ct);
          }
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
      // Iconic Minecraft Plains Village oak & cobble house with pitched roof, glowing windows & hay bale yard!
      box(-5, -4, -4, 5, 0, 4, (x, y, z) => (h(x, z, y) < 0.45 ? A.cobble : A.stone_brick));
      for (let y = 1; y <= 4; y++) {
        for (let a = -4; a <= 4; a++) for (let b = -3; b <= 3; b++) {
          const edge = Math.abs(a) === 4 || Math.abs(b) === 3;
          if (!edge) continue;
          const corner = Math.abs(a) === 4 && Math.abs(b) === 3;
          const win = (y === 2 || y === 3) && ((Math.abs(a) === 2 && Math.abs(b) === 3) || (Math.abs(b) === 1 && Math.abs(a) === 4));
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? A.tree : win ? A.glass : A.planks);
        }
      }
      // Interior warm light + pitched gabled spruce-plank roof
      put(0, 2, 0, A.glowstone); put(0, 3, 0, A.glowstone);
      for (let r = 0; r <= 4; r++) {
        for (let a = -5; a <= 5; a++) {
          for (let b = -4 + r; b <= 4 - r; b++) {
            if (r > 0 && Math.abs(a) < 5 && Math.abs(b) < 4 - r) continue;
            const [px, pz] = rot(a, b);
            put(px, 5 + r, pz, Math.abs(a) === 5 ? A.tree : A.pine_planks);
          }
        }
      }
      // Hay bale stack beside the cottage
      for (let hx = 5; hx <= 7; hx++) for (let hz = -2; hz <= 0; hz++) {
        const [px, pz] = rot(hx, hz);
        put(px, 1, pz, A.dry_grass);
        if (hx === 6 && hz === -1) put(px, 2, pz, A.dry_grass);
      }
      break;
    }
    case 'coastal_villa': {
      // Sun-washed Mediterranean white-wool & terracotta-brick cliffside Minecraft villa (Monaco Riviera!)
      box(-5, -5, -4, 5, 0, 4, (x, y, z) => (h(x, z, y) < 0.4 ? A.cobble : A.stone_brick));
      for (let y = 1; y <= 6; y++) {
        for (let a = -4; a <= 4; a++) for (let b = -3; b <= 3; b++) {
          if (Math.abs(a) !== 4 && Math.abs(b) !== 3) continue;
          const corner = Math.abs(a) === 4 && Math.abs(b) === 3;
          const win = (y === 2 || y === 5) && (Math.abs(a) === 2 || Math.abs(b) === 1);
          const [px, pz] = rot(a, b);
          put(px, y, pz, corner ? A.sandstone_block : win ? A.glass : A.wool_white);
        }
      }
      put(0, 2, 0, A.glowstone); put(0, 5, 0, A.glowstone);
      for (let r = 0; r <= 3; r++) {
        for (let a = -5 + r; a <= 5 - r; a++) for (let b = -4 + r; b <= 4 - r; b++) {
          const [px, pz] = rot(a, b);
          put(px, 7 + r, pz, A.brick);
        }
      }
      break;
    }
    case 'taiga_cabin': {
      // Cozy Minecraft Taiga spruce-log cabin with mossy cobble foundation, stone chimney & glowing hearth
      box(-5, -4, -4, 5, 0, 4, (x, y, z) => (h(x, z, y) < 0.5 ? A.mossycobble : A.cobble));
      for (let y = 1; y <= 4; y++) {
        for (let a = -4; a <= 4; a++) for (let b = -3; b <= 3; b++) {
          if (Math.abs(a) !== 4 && Math.abs(b) !== 3) continue;
          const win = y === 2 && (Math.abs(a) === 1 || Math.abs(b) === 0);
          const [px, pz] = rot(a, b);
          put(px, y, pz, win ? A.glass : (y === 1 ? A.mossycobble : A.pine));
        }
      }
      put(0, 2, 0, A.glowstone);
      for (let r = 0; r <= 4; r++) {
        for (let a = -5; a <= 5; a++) for (let b = -4 + r; b <= 4 - r; b++) {
          const [px, pz] = rot(a, b);
          put(px, 5 + r, pz, world.st === 'peaks' && r >= 2 ? A.snow : A.pine_planks);
        }
      }
      // Stone chimney + warm lantern porch
      const [cx, cz] = rot(3, 2);
      for (let y = 1; y <= 11; y++) put(cx, y, cz, y % 3 === 0 ? A.mossycobble : A.cobble);
      const [lx, lz] = rot(0, -4);
      put(lx, 1, lz, A.pine); put(lx, 2, lz, A.shroomlight);
      break;
    }
    case 'woodland_tower': {
      // Iconic Minecraft Dark Forest Woodland Mansion watchtower (dark oak framing, cobble base, glowing windows)
      box(-5, -4, -5, 5, 1, 5, (x, y, z) => (h(x, z, y) < 0.4 ? A.mossycobble : A.cobble));
      for (let y = 2; y <= 11; y++) {
        for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) {
          if (Math.abs(a) !== 4 && Math.abs(b) !== 4) continue;
          const corner = Math.abs(a) === 4 && Math.abs(b) === 4;
          const win = (y === 4 || y === 5 || y === 8 || y === 9) && (Math.abs(a) <= 1 || Math.abs(b) <= 1);
          put(a, y, b, corner ? A.darkoak : win ? A.glass : (y === 6 ? A.darkoak : A.planks));
        }
      }
      put(0, 4, 0, A.glowstone); put(0, 8, 0, A.glowstone);
      // Overhanging dark oak gabled roof
      for (let r = 0; r <= 4; r++) {
        for (let a = -5 + r; a <= 5 - r; a++) for (let b = -5 + r; b <= 5 - r; b++) {
          put(a, 12 + r, b, r === 0 ? A.cobble : A.darkoak);
        }
      }
      break;
    }
    case 'cherry_pagoda': {
      // Multi-tiered Japanese Minecraft Cherry Grove pagoda with crimson pillars, dark eaves & shroomlight lanterns
      box(-5, -3, -5, 5, 0, 5, A.stone_brick);
      const tiers = [[4, 1, 4], [3, 6, 4], [2, 11, 3]];
      for (const [rad, y0, hh] of tiers) {
        for (let y = y0; y < y0 + hh; y++) {
          for (const sx of [-rad, rad]) for (const sz of [-rad, rad]) put(sx, y, sz, A.crimson_stem);
          if (y === y0 + 1) put(0, y, 0, A.shroomlight);
        }
        // Flared curved roof eaves
        const er = rad + 2;
        for (let a = -er; a <= er; a++) for (let b = -er; b <= er; b++) {
          if (Math.max(Math.abs(a), Math.abs(b)) < rad) continue;
          const corner = Math.abs(a) === er && Math.abs(b) === er;
          put(a, y0 + hh + (corner ? 1 : 0), b, corner ? A.cherry_leaves : A.darkoak);
        }
      }
      put(0, 15, 0, A.shroomlight); put(0, 16, 0, A.crimson_stem);
      break;
    }
    case 'mineshaft_portal': {
      // Iconic Minecraft Badlands Abandoned Mineshaft timber portal cut into a terracotta bluff with gold ore!
      const bands = [A.tc_orange, A.tc_red, A.tc_yellow, A.tc_white, A.tc_brown];
      for (let y = -2; y <= 7; y++) {
        const bt = bands[((Math.floor(y / 2) % bands.length) + bands.length) % bands.length];
        for (let a = -5; a <= 5; a++) for (let b = -4; b <= 1; b++) {
          if (Math.abs(a) <= 2 && y >= 0 && y <= 4 && b >= -2) continue; // dark mine tunnel mouth
          const [px, pz] = rot(a, b);
          put(px, y, pz, h(a, y, b) < 0.08 ? A.coral_yellow : bt);
        }
      }
      // Dark-oak mine timber frame & glowing lantern
      for (const s of [-3, 3]) {
        for (let y = 0; y <= 5; y++) { const [px, pz] = rot(s, 2); put(px, y, pz, A.darkoak); }
      }
      for (let a = -3; a <= 3; a++) { const [px, pz] = rot(a, 2); put(px, 5, pz, A.darkoak); }
      const [lx, lz] = rot(0, 2);
      put(lx, 4, lz, A.glowstone);
      break;
    }
    case 'ruined_portal': {
      // Iconic Minecraft Ruined Nether Portal: colossal obsidian arch, glowing purple portal core, magma & gold!
      const coreT = A.amethyst ?? A.coral_purple;
      box(-6, -3, -4, 6, 0, 4, (x, y, z) => {
        const v = h(x, z, y);
        return v < 0.25 ? A.netherrack : v < 0.48 ? A.obsidian : v < 0.60 ? A.glowstone : A.nether_brick;
      });
      for (let y = 1; y <= 13; y++) {
        for (const s of [-4, 4]) {
          const [px, pz] = rot(s, 0);
          if (y > 10 && s > 0 && h(s, y, 1) < 0.5) continue; // dramatic ruined broken top corner!
          put(px, y, pz, y === 13 ? A.coral_yellow : A.obsidian);
        }
      }
      for (let a = -4; a <= 4; a++) {
        const [px, pz] = rot(a, 0);
        if (a <= 2) put(px, 13, pz, a === 0 ? A.coral_yellow : A.obsidian);
      }
      // Glowing shimmering violet portal interior
      for (let y = 1; y <= 11; y++) for (let a = -3; a <= 3; a++) {
        if (y > 9 && a > 1) continue;
        const [px, pz] = rot(a, 0);
        put(px, y, pz, coreT);
      }
      break;
    }
  }
  return vox;
}
