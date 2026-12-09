import fs from "fs";
import sharp from "sharp";

/**
 * HQ circular mark → rounded square of the same green.
 * Keeps the 45 / THE GREEN pixels exact; fills corner wedges with brand green.
 */
const srcPath = fs.existsSync("public/images/logo-mark-hq.png")
  ? "public/images/logo-mark-hq.png"
  : "public/images/logo-mark.png";

const size = 1024;
const radius = Math.round(size * 0.18);
const green = { r: 53, g: 174, b: 84, alpha: 1 }; // sampled from logo-mark-hq

const markBuf = await sharp(srcPath)
  .ensureAlpha()
  .resize(size, size, { fit: "cover", position: "centre" })
  .png()
  .toBuffer();

const square = await sharp({
  create: {
    width: size,
    height: size,
    channels: 4,
    background: green,
  },
})
  .png()
  .toBuffer();

const composited = await sharp(square)
  .composite([{ input: markBuf, gravity: "centre" }])
  .png()
  .toBuffer();

const maskSvg = Buffer.from(
  `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="#fff"/></svg>`,
);

const out = "public/images/logo-mark-square.png";
await sharp(composited)
  .composite([{ input: await sharp(maskSvg).png().toBuffer(), blend: "dest-in" }])
  .png({ compressionLevel: 6 })
  .toFile(out);

await sharp(out)
  .webp({ quality: 95, effort: 5 })
  .toFile("public/images/logo-mark-square.webp");

console.log(
  "ok",
  out,
  (fs.statSync(out).size / 1024).toFixed(1) + "KB",
  "from",
  srcPath,
);
