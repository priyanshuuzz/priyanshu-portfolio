import sharp from "sharp";
import { sculpture } from "../src/art/geometry.mjs";

const width = 1400;
await sharp("public/logo.jpg").resize(144).webp({quality: 88}).toFile("public/mascot.webp");
for (let k = 0; k < 3; ++k) {
  const {positions, colors, sizes} = sculpture(k);
  const out = new Float32Array(width * width * 3);
  for (let i = 0; i < sizes.length; i++) {
    const x = (1 + positions[i * 3]) * width / 2, y = (1 - positions[i * 3 + 1]) * width / 2;
    const radius = sizes[i] * width / 1250;
    for (let py = Math.floor(y-radius); py <= y+radius; ++py) {
      for (let px = Math.floor(x-radius); px <= x+radius; ++px) {
        if (px < 0 || py < 0 || px >= width || py >= width) continue;
        const d = Math.hypot(px-x, py-y) / radius;
        if (d >= 1) continue;
        const alpha = Math.min(1, (1-d)*1.9);
        for(let c=0; c<3; c++) out[(py * width + px)*3 + c] += alpha * colors[3*i + c];
      }
    }
  }
  const raster = Buffer.from(out.map(val => 255 * Math.exp(-val * 1.3)));
  const image = sharp(raster, { raw: { width, height:width, channels:3 } });
  await image.clone().resize(672).webp({quality:78, effort:5}).toFile("public/sculpture-"+k+"-small.webp");
  await image.resize(1120).webp({quality:86, effort:5}).toFile("public/sculpture-"+k+".webp");
}
