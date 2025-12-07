// Professional image compression using Sharp
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'images');
const TARGET_SIZE = 200 * 1024; // 200KB

// Images that need compression
const imagesToCompress = [
  'residential-1.jpg',
  'residential-2.jpg',
  'shop-2.jpg',
  'tool-trailer.jpg'
];

async function compressImage(filename) {
  const filepath = path.join(imagesDir, filename);
  const backupPath = filepath + '.backup';

  try {
    // Create backup
    fs.copyFileSync(filepath, backupPath);

    const originalSize = fs.statSync(filepath).size;
    const originalSizeKB = (originalSize / 1024).toFixed(2);

    console.log(`\nCompressing ${filename} (${originalSizeKB} KB)...`);

    // Get image metadata
    const metadata = await sharp(filepath).metadata();

    // Progressive quality reduction
    let quality = 85;
    let compressed = false;
    let maxWidth = 1200;

    while (quality >= 60 && !compressed) {
      await sharp(filepath)
        .resize(maxWidth, null, {
          fit: 'inside',
          withoutEnlargement: true
        })
        .jpeg({
          quality: quality,
          progressive: true,
          mozjpeg: true
        })
        .toFile(filepath + '.tmp');

      const newSize = fs.statSync(filepath + '.tmp').size;
      const newSizeKB = (newSize / 1024).toFixed(2);

      if (newSize <= TARGET_SIZE) {
        fs.renameSync(filepath + '.tmp', filepath);
        fs.unlinkSync(backupPath);
        const savings = (((originalSize - newSize) / originalSize) * 100).toFixed(1);
        console.log(`✅ Compressed to ${newSizeKB} KB (${savings}% reduction, quality ${quality})`);
        compressed = true;
      } else {
        fs.unlinkSync(filepath + '.tmp');
        quality -= 5;

        // If quality gets too low, try reducing dimensions
        if (quality < 70 && maxWidth > 800) {
          maxWidth = 1000;
        }
      }
    }

    if (!compressed) {
      // Restore backup if we couldn't compress adequately
      fs.renameSync(backupPath, filepath);
      console.log(`⚠️  Could not compress to target size while maintaining quality`);
    }

  } catch (error) {
    console.error(`❌ Error compressing ${filename}:`, error.message);
    if (fs.existsSync(backupPath)) {
      fs.renameSync(backupPath, filepath);
    }
  }
}

async function main() {
  console.log('ThermoGuard Image Compression (Sharp)');
  console.log('=====================================');

  for (const filename of imagesToCompress) {
    await compressImage(filename);
  }

  console.log('\n\n📊 Final Image Summary:');
  console.log('========================\n');

  const allImages = [
    'residential-1.jpg',
    'residential-2.jpg',
    'residential-3.jpg',
    'shop-1.jpg',
    'shop-2.jpg',
    'tool-trailer.jpg',
    'hunting-trailer.jpg'
  ];

  let totalSize = 0;

  allImages.forEach(filename => {
    const filepath = path.join(imagesDir, filename);
    if (fs.existsSync(filepath)) {
      const size = fs.statSync(filepath).size;
      const sizeKB = (size / 1024).toFixed(2);
      totalSize += size;
      const status = size <= TARGET_SIZE ? '✅' : '⚠️';
      console.log(`${status} ${filename.padEnd(25)} ${sizeKB.padStart(8)} KB`);
    }
  });

  const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2);
  console.log(`\nTotal size: ${totalSizeMB} MB`);
  console.log('\n✅ Compression complete! Ready for deployment.');
}

main().catch(console.error);
