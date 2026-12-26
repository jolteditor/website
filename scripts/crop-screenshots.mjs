// Cuts the pictures on the site out of the screenshots in `screenshots`: `npm run screenshots`.
// The screenshots show a window of 1440 by 900 points, and the parts are in points as well.
import sharp from 'sharp';

const WINDOW = 1440;
const PARTS = [
  { from: 'editor', to: 'editor' },
  { from: 'search', to: 'search' },
  { from: 'git', to: 'git' },
  // Close enough to read the changed line.
  { from: 'agents', to: 'agents', part: [41, 43, 960, 600] },
  { from: 'editor', to: 'editor-phone', part: [427, 44, 453, 600] },
  { from: 'agents', to: 'agents-phone', part: [460, 293, 480, 573] },
  { from: 'search', to: 'search-phone', part: [371, 131, 480, 599] },
  { from: 'git', to: 'git-phone', part: [493, 612, 453, 256] },
];

for (const { from, to, part } of PARTS) {
  const image = sharp(`screenshots/${from}.png`);
  if (part) {
    const scale = (await image.metadata()).width / WINDOW;
    const [left, top, width, height] = part.map((value) => Math.round(value * scale));
    image.extract({ left, top, width, height });
  }
  await image.png({ compressionLevel: 9 }).toFile(`src/assets/screenshots/${to}.png`);
}
