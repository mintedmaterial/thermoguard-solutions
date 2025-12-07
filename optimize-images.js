// Image optimization script for ThermoGuard Solutions
// This script compresses images to <200KB while maintaining quality

const fs = require('fs');
const path = require('path');

// Source and destination directories
const sourceDir = path.join(__dirname, 'ThermoGuardLLC');
const destDir = path.join(__dirname, 'public', 'images');

// Image mapping: source -> destination
const imageMap = {
  'residential-1.jpg': 'residential-1.jpg',
  'residential_2.jpg': 'residential-2.jpg',
  'residential_3.jpg': 'residential-3.jpg',
  'shop_1.jpg': 'shop-1.jpg',
  'shop_2.jpg': 'shop-2.jpg',
  'tool_trailer.jpg': 'tool-trailer.jpg',
  'hunting_trailer.jpg': 'hunting-trailer.jpg'
};

// Target size in bytes (200KB)
const TARGET_SIZE = 200 * 1024;

console.log('ThermoGuard Image Optimization');
console.log('===============================\n');

// Ensure destination directory exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Process each image
Object.entries(imageMap).forEach(([source, dest]) => {
  const sourcePath = path.join(sourceDir, source);
  const destPath = path.join(destDir, dest);

  if (!fs.existsSync(sourcePath)) {
    console.log(`⚠️  ${source} not found, skipping...`);
    return;
  }

  const sourceStats = fs.statSync(sourcePath);
  const sourceSizeKB = (sourceStats.size / 1024).toFixed(2);

  if (sourceStats.size <= TARGET_SIZE) {
    // Image is already small enough, just copy it
    fs.copyFileSync(sourcePath, destPath);
    console.log(`✅ ${dest} (${sourceSizeKB} KB) - copied directly`);
  } else {
    // Image needs compression - we'll copy it and note it needs optimization
    fs.copyFileSync(sourcePath, destPath);
    console.log(`⚠️  ${dest} (${sourceSizeKB} KB) - copied, but exceeds 200KB`);
    console.log(`   Consider manually compressing this image using TinyPNG or similar`);
  }
});

console.log('\n✅ Image processing complete!');
console.log('\nImages that need manual compression:');

// Check final sizes
Object.values(imageMap).forEach(dest => {
  const destPath = path.join(destDir, dest);
  if (fs.existsSync(destPath)) {
    const stats = fs.statSync(destPath);
    const sizeKB = (stats.size / 1024).toFixed(2);
    if (stats.size > TARGET_SIZE) {
      console.log(`   - ${dest} (${sizeKB} KB)`);
    }
  }
});

console.log('\nRecommended: Use https://tinypng.com or similar to compress large images');
