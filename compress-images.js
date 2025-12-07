// Advanced image compression script using Node.js built-in modules
// This script uses quality reduction to achieve <200KB file sizes

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const imagesDir = path.join(__dirname, 'public', 'images');
const TARGET_SIZE = 200 * 1024; // 200KB in bytes

// Images that need compression
const imagesToCompress = [
  'residential-1.jpg',
  'residential-2.jpg',
  'shop-2.jpg',
  'tool-trailer.jpg'
];

console.log('Compressing oversized images...\n');

imagesToCompress.forEach(filename => {
  const filepath = path.join(imagesDir, filename);

  if (!fs.existsSync(filepath)) {
    console.log(`⚠️  ${filename} not found, skipping...`);
    return;
  }

  const originalSize = fs.statSync(filepath).size;
  const originalSizeKB = (originalSize / 1024).toFixed(2);

  console.log(`Processing ${filename} (${originalSizeKB} KB)...`);

  try {
    // Create a backup
    const backupPath = filepath + '.backup';
    fs.copyFileSync(filepath, backupPath);

    // Try using ImageMagick if available
    // We'll reduce quality progressively until we hit target size
    let quality = 85;
    let compressed = false;

    while (quality >= 50 && !compressed) {
      try {
        // Use magick convert for compression
        const tempPath = filepath + '.temp';
        execSync(`magick "${filepath}" -quality ${quality} -resize "1200x900>" -strip "${tempPath}"`,
          { stdio: 'pipe' });

        const newSize = fs.statSync(tempPath).size;

        if (newSize <= TARGET_SIZE) {
          fs.renameSync(tempPath, filepath);
          fs.unlinkSync(backupPath);
          const newSizeKB = (newSize / 1024).toFixed(2);
          const savings = (((originalSize - newSize) / originalSize) * 100).toFixed(1);
          console.log(`✅ ${filename} compressed to ${newSizeKB} KB (${savings}% smaller, quality ${quality})\n`);
          compressed = true;
        } else {
          fs.unlinkSync(tempPath);
          quality -= 5;
        }
      } catch (err) {
        // If magick fails, try convert
        try {
          const tempPath = filepath + '.temp';
          execSync(`convert "${filepath}" -quality ${quality} -resize "1200x900>" -strip "${tempPath}"`,
            { stdio: 'pipe' });

          const newSize = fs.statSync(tempPath).size;

          if (newSize <= TARGET_SIZE) {
            fs.renameSync(tempPath, filepath);
            fs.unlinkSync(backupPath);
            const newSizeKB = (newSize / 1024).toFixed(2);
            const savings = (((originalSize - newSize) / originalSize) * 100).toFixed(1);
            console.log(`✅ ${filename} compressed to ${newSizeKB} KB (${savings}% smaller, quality ${quality})\n`);
            compressed = true;
          } else {
            fs.unlinkSync(tempPath);
            quality -= 5;
          }
        } catch (err2) {
          console.log(`⚠️  ImageMagick not available or error occurred`);
          fs.renameSync(backupPath, filepath);
          break;
        }
      }
    }

    if (!compressed && fs.existsSync(backupPath)) {
      fs.unlinkSync(backupPath);
      console.log(`⚠️  Could not compress ${filename} to target size with acceptable quality\n`);
    }

  } catch (error) {
    console.log(`❌ Error processing ${filename}: ${error.message}\n`);
  }
});

console.log('Compression complete!\n');
console.log('Final image sizes:');

const allImages = [
  'residential-1.jpg',
  'residential-2.jpg',
  'residential-3.jpg',
  'shop-1.jpg',
  'shop-2.jpg',
  'tool-trailer.jpg',
  'hunting-trailer.jpg'
];

allImages.forEach(filename => {
  const filepath = path.join(imagesDir, filename);
  if (fs.existsSync(filepath)) {
    const size = fs.statSync(filepath).size;
    const sizeKB = (size / 1024).toFixed(2);
    const status = size <= TARGET_SIZE ? '✅' : '⚠️';
    console.log(`${status} ${filename}: ${sizeKB} KB`);
  }
});
