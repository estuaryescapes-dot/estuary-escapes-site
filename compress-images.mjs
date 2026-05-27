/**
 * compress-images.mjs
 *
 * Batch-converts images in public/images/ to WebP format using Sharp.
 * Run with: npm run compress
 *
 * - Converts .jpg, .jpeg, .png → .webp
 * - Skips files that already have a .webp counterpart
 * - Preserves originals (delete manually if desired)
 * - Recursively processes subdirectories
 */

import sharp from 'sharp';
import { readdir, stat, writeFile } from 'fs/promises';
import { join, extname, basename } from 'path';

const INPUT_DIR = './public/images';
const QUALITY = 82; // WebP quality (0–100); 80–85 is a good balance

const SUPPORTED = new Set(['.jpg', '.jpeg', '.png']);

async function processDir(dir) {
  let entries;
  try {
    entries = await readdir(dir);
  } catch {
    console.log(`⚠️  Directory not found: ${dir}`);
    return;
  }

  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const info = await stat(fullPath);

    if (info.isDirectory()) {
      await processDir(fullPath);
      continue;
    }

    const ext = extname(entry).toLowerCase();
    if (!SUPPORTED.has(ext)) continue;

    const webpPath = fullPath.replace(/\.(jpg|jpeg|png)$/i, '.webp');

    try {
      await stat(webpPath);
      console.log(`  skip  ${webpPath} (already exists)`);
      continue;
    } catch {
      // doesn't exist yet — convert it
    }

    try {
      await sharp(fullPath).webp({ quality: QUALITY }).toFile(webpPath);
      const before = (info.size / 1024).toFixed(0);
      const afterInfo = await stat(webpPath);
      const after = (afterInfo.size / 1024).toFixed(0);
      console.log(`  ✓  ${basename(webpPath)}  (${before}KB → ${after}KB)`);
    } catch (err) {
      console.error(`  ✗  ${fullPath}:`, err.message);
    }
  }
}

console.log('Compressing images to WebP…\n');
await processDir(INPUT_DIR);
console.log('\nDone.');
