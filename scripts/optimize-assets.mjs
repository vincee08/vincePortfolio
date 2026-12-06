import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const assets = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "assets");
const portraits = [
  ["Buladaco__John_Vincent_P._CRB_1680-removebg-preview.png", "hero-portrait.webp", 960],
  ["Buladaco__John_Vincent_P.__TGA_9327-removebg-preview.png", "about-portrait.webp", 960],
  ["certificates/Deployment Accomplishment Certfiicate.png", "certificates/deployment-accomplishment.webp", 2400],
];

Promise.all(portraits.map(async ([source, output, width]) => {
  const input = path.join(assets, source);
  const target = path.join(assets, output);
  await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 85, effort: 6 }).toFile(target);
  const info = await sharp(target).metadata();
  process.stdout.write(`${output}: ${info.width} × ${info.height} pixels\n`);
})).catch((error) => { console.error(error); process.exitCode = 1; });
