// Rebuilds the 1200x630 social share image from the portrait that is already in the repo.
// Usage: npm run og   (needs only public/assets/portrait-1100.webp - no original photos required)
import sharp from 'sharp';

const OUT = process.env.OG_OUT ?? 'public/assets';
const portrait = await sharp('public/assets/portrait-1100.webp').resize({ height: 600 }).png().toBuffer();

const svg = (inner) => Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`);

await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: svg(`<defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/>`),
    },
    { input: portrait, gravity: 'southeast' },
    {
      input: svg(`
        <text x="72" y="250" font-family="Impact, 'Arial Narrow', sans-serif" font-size="128" fill="#f4f1ec" letter-spacing="4">SHREE</text>
        <text x="72" y="370" font-family="Impact, 'Arial Narrow', sans-serif" font-size="128" fill="#f4f1ec" letter-spacing="4">RAKSHA</text>
        <text x="78" y="430" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="28" fill="#ff3d5a" letter-spacing="14">THE SERIES</text>
        <text x="78" y="490" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="34" fill="#f4f1ec" letter-spacing="3">DATA ANALYST</text>
        <text x="78" y="532" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="25" fill="#c9c8cf" letter-spacing="2">DATA MIGRATION • AI INTEGRATION</text>`),
    },
  ])
  .jpeg({ quality: 85 })
  .toFile(`${OUT}/og-image.jpg`);
console.log('og-image written to', OUT);
