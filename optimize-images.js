/**
 * Generates WebP variants and logo PNG sizes from source assets in /public and /src/assets.
 * Run: npm run optimize:images
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function webpFromFile(inputPath, outputPath, { maxWidth = null, quality = 82 } = {}) {
  let pipeline = sharp(inputPath);
  if (maxWidth) {
    pipeline = pipeline.resize(maxWidth, null, {
      withoutEnlargement: true,
      fit: 'inside',
    });
  }
  await pipeline.webp({ quality }).toFile(outputPath);
}

async function ensureLogoVariants(publicDir) {
  const logoInput = path.join(publicDir, 'logo.png');
  const logo64Png = path.join(publicDir, 'logo-64.png');
  if (!fs.existsSync(logoInput)) {
    console.log('⚠ public/logo.png not found — skipping logo variants');
    return;
  }

  console.log('Creating logo-64.png + WebP…');
  await sharp(logoInput)
    .resize(64, 64, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(logo64Png);

  await sharp(logo64Png).webp({ quality: 88 }).toFile(path.join(publicDir, 'logo-64.webp'));

  for (const size of [32, 48]) {
    const outp = path.join(publicDir, `logo-${size}.png`);
    await sharp(logoInput)
      .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(outp);
    await sharp(outp).webp({ quality: 88 }).toFile(path.join(publicDir, `logo-${size}.webp`));
    console.log(`✓ logo-${size}.png / logo-${size}.webp`);
  }
  console.log('✓ logo-64.png / logo-64.webp');
}

async function optimizeImages() {
  const publicDir = path.join(__dirname, 'public');
  const logosDir = path.join(publicDir, 'logos');
  const assetsDir = path.join(__dirname, 'src', 'assets');

  console.log('Starting image optimization…');

  await ensureLogoVariants(publicDir);

  const pngToWebp = [
    { input: path.join(publicDir, 'fulllogo.png'), output: path.join(publicDir, 'fulllogo.webp'), maxWidth: 560 },
    { input: path.join(assetsDir, 'fulllogo.png'), output: path.join(assetsDir, 'fulllogo.webp'), maxWidth: 560 },
    { input: path.join(publicDir, 'fulllogo-alt.png'), output: path.join(publicDir, 'fulllogo-alt.webp'), maxWidth: 560 },
    { input: path.join(logosDir, 'future-expenses.png'), output: path.join(logosDir, 'future-expenses.webp'), maxWidth: 800 },
  ];

  for (const job of pngToWebp) {
    try {
      if (!fs.existsSync(job.input)) {
        console.log(`⚠ Skipped (missing): ${path.relative(__dirname, job.input)}`);
        continue;
      }
      const stats = fs.statSync(job.input);
      const beforeMb = (stats.size / (1024 * 1024)).toFixed(2);
      await webpFromFile(job.input, job.output, { maxWidth: job.maxWidth, quality: 85 });
      const afterMb = (fs.statSync(job.output).size / (1024 * 1024)).toFixed(2);
      console.log(`✓ ${path.basename(job.output)}  (${beforeMb}MB PNG → ${afterMb}MB WebP)`);
    } catch (e) {
      console.error(`✗ ${job.input}`, e.message);
    }
  }

  console.log('Image optimization complete.');
}

optimizeImages().catch(console.error);
