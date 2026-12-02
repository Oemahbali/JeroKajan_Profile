import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');

// The original full-resolution logo.png is no longer in the repo, so the committed
// logo-optimized.png is now the source of truth. This script regenerates the
// responsive WebP variants from it. AVIF was dropped: a single 500px AVIF was
// never served (the WebP <source> came first) and was larger than the
// correctly-sized WebP files, so it only added weight.
async function optimizeImages() {
  const inputPath = join(projectRoot, 'public', 'photo', 'logo-optimized.png');
  const outputDir = join(projectRoot, 'public', 'photo');

  if (!fs.existsSync(inputPath)) {
    console.error(`Source not found: ${inputPath}`);
    process.exit(1);
  }

  console.log('Regenerating responsive WebP variants...\n');

  const sizes = [
    { width: 108, name: 'logo-108w.webp' },  // profile picture 1x
    { width: 216, name: 'logo-216w.webp' },  // profile picture 2x
    { width: 168, name: 'logo-168w.webp' },  // popup modal 1x
    { width: 336, name: 'logo-336w.webp' },  // popup modal 2x
  ];

  try {
    for (const size of sizes) {
      const outputPath = join(outputDir, size.name);
      await sharp(inputPath)
        .resize(size.width, size.width, {
          fit: 'cover',
          position: 'center'
        })
        .webp({ quality: 85, effort: 6 })
        .toFile(outputPath);

      const stats = fs.statSync(outputPath);
      console.log(`  ${size.name}: ${(stats.size / 1024).toFixed(1)} KB`);
    }

    console.log('\nDone.');
  } catch (error) {
    console.error('Error optimizing images:', error);
    process.exit(1);
  }
}

optimizeImages();
