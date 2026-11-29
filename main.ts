// make.fun entry — "Sum up 28 November's world news in one image".
// The finished broadsheet for Saturday 28 November 2026 lives in news.png
// next to this script. This program checks it against the competition's
// image gate (PNG, at most 1 MiB, at most 1024x1024) and copies it to
// entry.png in the output directory, verifying the copy byte for byte.

import fs from 'node:fs';
import path from 'node:path';

const scriptDir = import.meta.dirname;
const sourceFile = path.join(scriptDir, 'news.png');
const imageBytes = fs.readFileSync(sourceFile);

// A PNG starts with 0x89 0x50 0x4E 0x47.
const magic = [0x89, 0x50, 0x4e, 0x47];
for (let i = 0; i < magic.length; i += 1) {
  if (imageBytes[i] !== magic[i]) {
    throw new Error('news.png does not start with the PNG signature');
  }
}

if (imageBytes.length > 1048576) {
  throw new Error(`news.png is ${imageBytes.length} bytes, over the 1 MiB limit`);
}

// Width and height are big-endian uint32s at offsets 16 and 20.
const width = imageBytes.readUInt32BE(16);
const height = imageBytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`news.png is ${width}x${height}, over the 1024x1024 limit`);
}

const outputDir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });

const entryFile = path.join(outputDir, 'entry.png');
fs.writeFileSync(entryFile, imageBytes);

const copied = fs.readFileSync(entryFile);
if (!copied.equals(imageBytes)) {
  throw new Error('entry.png does not match news.png after writing');
}

console.log(`Wrote ${entryFile}: ${imageBytes.length} bytes, ${width}x${height}`);
