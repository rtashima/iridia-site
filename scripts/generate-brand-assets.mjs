import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const portrait = await sharp("public/images/rafaela-tashima.jpg")
  .rotate()
  .resize(1024, 1024, { fit: "inside", withoutEnlargement: true })
  .jpeg({ quality: 82, mozjpeg: true })
  .toBuffer();
await writeFile("public/images/rafaela-tashima.jpg", portrait);

const logo = await readFile("public/brand/logo-reverse.svg");
const logoPng = await sharp(logo, { density: 300 }).resize({ height: 72 }).png().toBuffer();

const ogSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0B1B32"/>
  <text x="80" y="300" fill="#F4F0E8" font-family="Liberation Serif, DejaVu Serif, Times New Roman, serif" font-size="68">IRIDIA Consulting</text>
  <text x="80" y="368" fill="#D5DEE6" font-family="Liberation Sans, DejaVu Sans, Helvetica, Arial, sans-serif" font-size="28">Consultoria regulatória para operações complexas no Brasil</text>
  <rect x="80" y="430" width="96" height="2" fill="#3E5870"/>
  <text x="80" y="500" fill="#D5DEE6" font-family="Liberation Sans, DejaVu Sans, Helvetica, Arial, sans-serif" font-size="18" letter-spacing="1.5">ANAC   ·   RECEITA FEDERAL   ·   ANVISA   ·   VIGIAGRO   ·   POLÍCIA FEDERAL</text>
</svg>`;

const ogBase = await sharp(Buffer.from(ogSvg)).png().toBuffer();
await sharp(ogBase)
  .composite([{ input: logoPng, top: 78, left: 80 }])
  .png()
  .toFile("public/og-image.png");

const full = await sharp(await readFile("public/brand/logo.svg"), { density: 400 })
  .resize({ height: 512 })
  .png()
  .toBuffer();
const meta = await sharp(full).metadata();
const side = meta.height ?? 512;
const mark = await sharp(full).extract({ left: 0, top: 0, width: side, height: side }).png().toBuffer();

const icon = await sharp({
  create: { width: 512, height: 512, channels: 4, background: "#0B1B32" },
})
  .composite([{ input: await sharp(mark).resize(430, 430).png().toBuffer(), gravity: "centre" }])
  .png()
  .toBuffer();

await sharp(icon).resize(180, 180).png().toFile("public/apple-touch-icon.png");
const faviconPng = await sharp(icon).resize(32, 32).png().toBuffer();
await writeFile("public/favicon.ico", pngToIco(faviconPng, 32));

const markSvg = await readFile("public/brand/logo.svg", "utf8");
const markOnly = markSvg
  .replace(/viewBox="[^"]+"/, 'viewBox="40 40 980 940"')
  .replace(/<g transform="matrix\(1\.131[\s\S]*?<\/g>/, "");
await writeFile(
  "public/favicon.svg",
  markOnly.replace("<svg ", '<svg role="img" aria-label="IRIDIA" '),
);

function pngToIco(png, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, png]);
}

console.log("portrait", portrait.length, "og and icons written");
