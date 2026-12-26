// Turns the week 1 post images into small WebP files for the tips rail.
// Usage: node scripts/tips.mjs "<path to '6 - Week 1 Content'>"
import { readdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const root = process.argv[2];
const jobs = readdirSync(root)
  .filter((name) => /^Day [235]/.test(name))
  .flatMap((dir) => {
    const day = dir.match(/^Day (\d)/)[1];
    const source = join(root, dir, `Day${day}-Post.png`);
    return [360, 680].map((width) => sharp(source).resize(width).webp({ quality: 82 }).toFile(`public/tips/day${day}-${width}.webp`));
  });
await Promise.all(jobs);
console.log(`${jobs.length} files written`);
