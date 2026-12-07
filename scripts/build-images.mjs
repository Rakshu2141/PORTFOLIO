// Builds optimized portrait assets from the original photos in the project root (the originals are not stored in the repo).
// pic1.jpeg = high-resolution source, pic.png = background-removed cutout (same framing).
// The cutout's alpha mask is upscaled and applied to the high-res photo so the face stays sharp.
// Usage: npm run images   (it also rebuilds the share image through scripts/build-og.mjs)
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';

if (!existsSync('pic1.jpeg') || !existsSync('pic.png')) {
  console.error('Put pic1.jpeg and pic.png (the original photos, which are not stored in the repo) in the project root first.');
  process.exit(1);
}

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const hi = sharp('pic1.jpeg');
const { width, height } = await hi.metadata();

const alpha = await sharp('pic.png')
  .ensureAlpha()
  .extractChannel('alpha')
  .resize(width, height, { kernel: 'lanczos3' })
  .blur(0.8)
  .raw()
  .toBuffer();

const rgb = await sharp('pic1.jpeg').removeAlpha().raw().toBuffer();
const rgba = Buffer.alloc(width * height * 4);
for (let i = 0; i < width * height; i++) {
  rgba[i * 4] = rgb[i * 3];
  rgba[i * 4 + 1] = rgb[i * 3 + 1];
  rgba[i * 4 + 2] = rgb[i * 3 + 2];
  rgba[i * 4 + 3] = alpha[i];
}
const cutout = await sharp(rgba, { raw: { width, height, channels: 4 } }).png().toBuffer();

for (const w of [1100, 720, 420]) {
  await sharp(cutout).resize({ width: w }).webp({ quality: 86, alphaQuality: 90 }).toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630): composed from the portrait written above
await import('./build-og.mjs');
console.log('images built');
