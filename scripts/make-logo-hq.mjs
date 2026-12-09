import fs from "fs";
import sharp from "sharp";

const sources = [
  "public/images/logo-512.png",
  "public/images/logo-mark.png",
  "public/images/45 The Green (1).svg",
  "public/images/logo-source.svg",
];

for (const src of sources) {
  if (!fs.existsSync(src)) continue;
  try {
    const meta = await sharp(src, { density: 600 }).metadata();
    console.log(src, meta.width, "x", meta.height, meta.format);
  } catch (e) {
    console.log(src, e.message);
  }
}

// Best path: render SVG at high density into a crisp circular mark
const svgSrc = fs.existsSync("public/images/45 The Green (1).svg")
  ? "public/images/45 The Green (1).svg"
  : "public/images/logo-source.svg";

const rendered = await sharp(svgSrc, { density: 600 })
  .resize(2048, 2048, {
    fit: "cover",
    position: "centre",
  })
  .png({ compressionLevel: 6 })
  .toFile("public/images/logo-mark-hq.png");

console.log("wrote logo-mark-hq.png", rendered);

// Also write a WebP for efficient large delivery
await sharp("public/images/logo-mark-hq.png")
  .webp({ quality: 95, effort: 5 })
  .toFile("public/images/logo-mark-hq.webp");

console.log(
  "wrote logo-mark-hq.webp",
  (fs.statSync("public/images/logo-mark-hq.webp").size / 1024).toFixed(1),
  "KB",
);
