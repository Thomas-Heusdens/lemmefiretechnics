// Makes web-sized copies of every photo in public/, so pages never download the
// multi-megabyte camera originals.
//
// For public/CFBT/cours.jpeg it writes public/_img/CFBT/cours-400.webp, -800, -1200 and -1920
// (never wider than the original), and lists them in src/data/images.json, which
// src/lib/images.ts reads to give every <img> a srcset the browser picks from.
//
// Runs before `vite` and `vite build` (package.json). Up-to-date copies are skipped, so
// only new or changed photos cost time. Both outputs are generated: don't commit them.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const outDir = path.join(publicDir, '_img');
const manifestFile = path.join(root, 'src', 'data', 'images.json');

const WIDTHS = [400, 800, 1200, 1920];
// Small images shown at a fixed size get their own widths (1x and 2x screens).
const WIDTHS_FOR = { '/logo.png': [48, 96] };
const QUALITY = 72;
const IMAGE = /\.(jpe?g|png|webp)$/i;

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (full !== outDir) yield* walk(full);
    } else if (IMAGE.test(entry.name)) {
      yield full;
    }
  }
}

const isFresh = async (out, srcMtime) => {
  try {
    return (await fs.stat(out)).mtimeMs >= srcMtime;
  } catch {
    return false;
  }
};

const started = Date.now();
const manifest = {};
let written = 0;
let total = 0;

for await (const file of walk(publicDir)) {
  const url = '/' + path.relative(publicDir, file).split(path.sep).join('/');
  const srcMtime = (await fs.stat(file)).mtimeMs;
  // Phone photos store their rotation in EXIF: autoOrient() applies it before measuring.
  const meta = await sharp(file).autoOrient().metadata();
  const width = meta.autoOrient?.width ?? meta.width;
  const height = meta.autoOrient?.height ?? meta.height;

  const wanted = WIDTHS_FOR[url] ?? WIDTHS;
  let widths = wanted.filter((w) => w < width);
  if (widths.length < wanted.length) widths.push(Math.min(width, wanted[wanted.length - 1]));
  widths = [...new Set(widths)];

  const base = url.replace(IMAGE, '');
  for (const w of widths) {
    const out = path.join(outDir, `${base}-${w}.webp`);
    total++;
    if (await isFresh(out, srcMtime)) continue;
    await fs.mkdir(path.dirname(out), { recursive: true });
    await sharp(file).autoOrient().resize({ width: w }).webp({ quality: QUALITY }).toFile(out);
    written++;
  }
  manifest[url] = { w: width, h: height, widths };
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(manifestFile, JSON.stringify(sorted, null, 1) + '\n');
console.log(
  `Images: ${Object.keys(manifest).length} photos, ${written}/${total} sizes written in ${((Date.now() - started) / 1000).toFixed(1)}s`
);
