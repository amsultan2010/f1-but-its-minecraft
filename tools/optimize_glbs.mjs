#!/usr/bin/env node
// Optimizes docs/m_*.glb for fast browser loading & instant car switching while
// preserving razor-sharp livery visuals and exact body / wheel_XX node hierarchy.
//
// Usage:
//   node tools/optimize_glbs.mjs [--dry-run] [--file=m_aud26.glb]

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { NodeIO, Logger } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, quantize, meshopt } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);

const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    'meshopt.decoder': MeshoptDecoder,
    'meshopt.encoder': MeshoptEncoder,
  });

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const singleFile = args.find((a) => a.startsWith('--file='))?.slice('--file='.length) || null;

const DOCS_DIR = path.resolve('docs');
const files = (singleFile ? [singleFile] : fs.readdirSync(DOCS_DIR).filter((f) => /^m_.*\.glb$/.test(f)).sort());

const RE_HERO_LIVERY = /paint|decal|body|wing|carbody|extra|livery|chassis|nose|sidepod|halo|helmet/i;

function classifyTexture(tex) {
  let isBaseColor = false;
  let isHeroLivery = false;

  for (const parent of tex.listParents()) {
    if (parent.propertyType === 'Material') {
      const name = parent.getName() || '';
      if (parent.getBaseColorTexture() === tex) {
        isBaseColor = true;
        if (RE_HERO_LIVERY.test(name)) isHeroLivery = true;
      }
    }
  }

  if (isHeroLivery) return { maxDim: 1024, quality: 82, alphaQuality: 92 };
  if (isBaseColor) return { maxDim: 512, quality: 78, alphaQuality: 86 };
  // Normal, metallicRoughness, occlusion, specular, emissive maps
  return { maxDim: 512, quality: 75, alphaQuality: 80 };
}

function countGeo(doc) {
  let verts = 0;
  let tris = 0;
  for (const m of doc.getRoot().listMeshes()) {
    for (const p of m.listPrimitives()) {
      const pos = p.getAttribute('POSITION');
      if (pos) verts += pos.getCount();
      const idx = p.getIndices();
      if (idx) tris += idx.getCount() / 3;
      else if (pos) tris += pos.getCount() / 3;
    }
  }
  return { verts, tris: Math.round(tris) };
}

async function optimizeTextures(doc) {
  const textures = doc.getRoot().listTextures();
  let savedBytes = 0;
  for (const tex of textures) {
    const src = tex.getImage();
    if (!src || src.byteLength === 0) continue;

    const { maxDim, quality, alphaQuality } = classifyTexture(tex);
    const meta = await sharp(src).metadata();
    const needsResize = (meta.width || 0) > maxDim || (meta.height || 0) > maxDim;

    let pipe = sharp(src);
    if (needsResize) {
      pipe = pipe.resize({
        width: maxDim,
        height: maxDim,
        fit: 'inside',
        withoutEnlargement: true,
        kernel: sharp.kernel.lanczos3,
      });
    }
    const out = await pipe
      .webp({ quality, alphaQuality, effort: 5, smartSubsample: true })
      .toBuffer();

    if (needsResize || out.byteLength < src.byteLength) {
      savedBytes += src.byteLength - out.byteLength;
      tex.setImage(new Uint8Array(out)).setMimeType('image/webp');
    }
  }
  return savedBytes;
}

async function optimizeFile(filename) {
  const fullPath = path.join(DOCS_DIR, filename);
  const beforeBytes = fs.statSync(fullPath).size;

  const doc = await io.read(fullPath);
  doc.setLogger(new Logger(Logger.Verbosity.ERROR));
  const beforeGeo = countGeo(doc);

  // Snapshot root children & extras to guarantee hierarchy preservation
  const scene = doc.getRoot().listScenes()[0];
  const expectedNodes = scene.listChildren().map((n) => ({
    name: n.getName(),
    extras: JSON.parse(JSON.stringify(n.getExtras() || {})),
  }));

  await doc.transform(dedup(), prune());
  await optimizeTextures(doc);

  // Weld & gently simplify high-poly meshes while locking UV/mesh borders
  const targetTris = 75000;
  const ratio = beforeGeo.tris > targetTris ? Math.max(0.32, targetTris / beforeGeo.tris) : 0.78;
  const error = beforeGeo.tris > targetTris ? 0.0009 : 0.0005;

  await doc.transform(
    weld({ tolerance: 0.0001 }),
    simplify({
      simplifier: MeshoptSimplifier,
      ratio,
      error,
      lockBorder: true,
    }),
    prune(),
    quantize(),
    meshopt({ encoder: MeshoptEncoder, level: 'high' }),
  );

  // Verify exact body + wheel_XX hierarchy and restore extras if touched
  const outChildren = scene.listChildren();
  const outNames = new Set(outChildren.map((n) => n.getName()));
  for (const exp of expectedNodes) {
    if (!outNames.has(exp.name)) {
      throw new Error(`${filename}: missing expected node "${exp.name}" after optimization`);
    }
    const node = outChildren.find((n) => n.getName() === exp.name);
    if (Object.keys(exp.extras).length > 0) {
      node.setExtras(exp.extras);
    }
  }

  const afterGeo = countGeo(doc);
  const glbBytes = await io.writeBinary(doc);
  const afterBytes = glbBytes.byteLength;

  if (!dryRun) {
    const tmpPath = fullPath + '.tmp';
    fs.writeFileSync(tmpPath, glbBytes);
    fs.renameSync(tmpPath, fullPath);
  }

  const pct = (100 * (1 - afterBytes / beforeBytes)).toFixed(1);
  console.log(
    `${filename.padEnd(14)} ${(beforeBytes / 1e6).toFixed(2)}MB -> ${(afterBytes / 1e6).toFixed(2)}MB (-${pct}%) | tris ${beforeGeo.tris} -> ${afterGeo.tris}`,
  );
  return { filename, beforeBytes, afterBytes, beforeTris: beforeGeo.tris, afterTris: afterGeo.tris };
}

let totalBefore = 0;
let totalAfter = 0;
const results = [];

for (const f of files) {
  const r = await optimizeFile(f);
  results.push(r);
  totalBefore += r.beforeBytes;
  totalAfter += r.afterBytes;
}

const totalPct = (100 * (1 - totalAfter / totalBefore)).toFixed(1);
console.log(
  `\nTOTAL (${results.length} files${dryRun ? ', dry-run' : ''}): ${(totalBefore / 1e6).toFixed(2)}MB -> ${(totalAfter / 1e6).toFixed(2)}MB (-${totalPct}%)`,
);
