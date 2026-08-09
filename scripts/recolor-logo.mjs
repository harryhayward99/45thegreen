import fs from "fs";
import sharp from "sharp";

const source = "public/images/logo-source.svg";
const svg = fs.readFileSync(source, "utf8");
const matches = [...svg.matchAll(/xlink:href="data:image\/png;base64,([^"]+)"/g)];
if (!matches.length) {
  console.error("No embedded PNGs found");
  process.exit(1);
}

const buf = Buffer.from(matches[matches.length - 1][1], "base64");
const { data, info } = await sharp(buf)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

// Contact button / --forest
const TR = 0x1f;
const TG = 0x6b;
const TB = 0x45;

let greens = 0;
let cleared = 0;

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const a = data[i + 3];
  if (a < 8) {
    data[i] = data[i + 1] = data[i + 2] = 0;
    data[i + 3] = 0;
    continue;
  }

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lum = (r + g + b) / 3;

  // Outside circle / black fringe → transparent
  if (lum < 28 && max < 40) {
    data[i] = data[i + 1] = data[i + 2] = 0;
    data[i + 3] = 0;
    cleared += 1;
    continue;
  }

  // White / near-white text → keep white, preserve alpha for soft edges
  if (lum > 200 && max - min < 40) {
    data[i] = 255;
    data[i + 1] = 255;
    data[i + 2] = 255;
    continue;
  }

  // Soft white-on-green antialias: blend toward forest by darkness
  if (lum > 140 && g >= r - 5 && g >= b - 5) {
    const t = Math.min(1, Math.max(0, (255 - lum) / 90));
    data[i] = Math.round(255 * (1 - t) + TR * t);
    data[i + 1] = Math.round(255 * (1 - t) + TG * t);
    data[i + 2] = Math.round(255 * (1 - t) + TB * t);
    greens += 1;
    continue;
  }

  // Circle fill (any green / mid tone that isn't white text)
  if (g >= r - 10 && g >= b - 10) {
    // Edge pixels that mix with black: scale alpha by how "green" vs dark
    if (lum < 55) {
      const edge = Math.min(1, lum / 55);
      data[i] = TR;
      data[i + 1] = TG;
      data[i + 2] = TB;
      data[i + 3] = Math.round(a * edge);
      cleared += 1;
    } else {
      data[i] = TR;
      data[i + 1] = TG;
      data[i + 2] = TB;
      greens += 1;
    }
    continue;
  }

  // Fallback dark leftovers outside
  if (lum < 50) {
    data[i] = data[i + 1] = data[i + 2] = 0;
    data[i + 3] = 0;
    cleared += 1;
  }
}

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toFile("public/images/logo.png");

// Also write a larger favicon-friendly copy
await sharp("public/images/logo.png")
  .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile("public/images/logo-512.png");

console.log(
  `Done: ${greens} fill px, ${cleared} cleared → #1f6b45 (${info.width}x${info.height})`,
);
