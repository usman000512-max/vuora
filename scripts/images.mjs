// Turns every picture in images-src/ into AVIF and WebP at several widths.
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const SRC = 'images-src', OUT = 'public/img', WIDTHS = [360, 640, 960, 1440, 2160];
await mkdir(OUT, { recursive: true });
const manifest = {};
const fresh = async (from, to) => { try { return (await stat(to)).mtimeMs >= (await stat(from)).mtimeMs; } catch { return false; } };
for (const file of (await readdir(SRC)).sort()) {
  if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
  const name = file.replace(/\.\w+$/, ''), from = path.join(SRC, file);
  const { width, height } = await sharp(from).metadata();
  // Full-page pictures are very tall, so they get fewer, smaller versions.
  const full = name.endsWith('-full');
  const widths = full ? [480, 800, 1200] : [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, 2160)])];
  for (const w of widths) for (const [ext, opt] of [['avif', { quality: full ? 48 : 55, effort: 4 }], ['webp', { quality: full ? 70 : 78 }]]) {
    const to = `${OUT}/${name}-${w}.${ext}`;
    if (!(await fresh(from, to))) await sharp(from).resize(w).toFormat(ext, opt).toFile(to);
  }
  manifest[name] = { w: width, h: height, widths };
}
await writeFile('lib/images.json', JSON.stringify(manifest));
console.log(`${Object.keys(manifest).length} pictures ready`);
