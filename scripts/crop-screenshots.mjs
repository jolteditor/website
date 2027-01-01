// Run npm run screenshots after capturing the 1280 × 800 Jolt workspace.
// The window and the display can both be scaled. Coordinates here are in workspace units.
import { copyFile } from 'node:fs/promises';
import sharp from 'sharp';
import crops from '../src/data/crops.json' with { type: 'json' };

for (const [feature, crop] of Object.entries(crops)) {
  const input = `screenshots/${feature}.png`;
  const output = `src/assets/screenshots/${feature}`;
  const image = sharp(input);
  const { width, height } = await image.metadata();
  if (width * 5 !== height * 8) throw new Error(`${input} needs a 16:10 window`);
  await copyFile(input, `${output}.png`);
  const [left, top, w, h] = crop.map((value) => Math.round((value * width) / 1280));
  await image.extract({ left, top, width: w, height: h }).png({ compressionLevel: 9 }).toFile(`${output}-phone.png`);
}
