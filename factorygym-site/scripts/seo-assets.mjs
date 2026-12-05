// Genereert OG-afbeelding + favicons.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const pub = path.join(root, "public");
const app = path.join(root, "app");

const favSrc = path.join(root, "_oud", "fotos", "2025_02_cropped-Favicon.png");
const heroSrc = path.join(pub, "images", "vloer", "vloer-01-1920.webp");
const logoSrc = path.join(pub, "images", "merk", "factory-gym-logo.webp");

// ---- Favicons ----
if (fs.existsSync(favSrc)) {
  await sharp(favSrc).resize(512, 512).png().toFile(path.join(app, "icon.png"));
  await sharp(favSrc).resize(180, 180).png().toFile(path.join(app, "apple-icon.png"));
  await sharp(favSrc).resize(48, 48).png().toFile(path.join(pub, "favicon.ico"));
  console.log("Favicons: app/icon.png, app/apple-icon.png, public/favicon.ico");
}

// ---- OG-afbeelding 1200x630 ----
const W = 1200, H = 630;

// Donkere gradient + rode diagonale streep + tekst als SVG-overlay
const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b0b0c" stop-opacity="0.55"/>
      <stop offset="60%" stop-color="#0b0b0c" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#0b0b0c" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="-40" y="470" width="1300" height="10" fill="#fa2a20" transform="rotate(-6 600 475)"/>
  <text x="70" y="430" font-family="Impact, 'Arial Narrow', sans-serif" font-size="118" font-weight="900" letter-spacing="2" fill="#ffffff">BIGGER. FASTER.</text>
  <text x="70" y="545" font-family="Impact, 'Arial Narrow', sans-serif" font-size="118" font-weight="900" letter-spacing="2" fill="#ffffff">STRONGER.</text>
  <text x="72" y="130" font-family="Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="6" fill="#fa2a20">FACTORY GYM · WAALWIJK</text>
</svg>`);

const base = await sharp(heroSrc)
  .resize(W, H, { fit: "cover", position: "center" })
  .modulate({ brightness: 0.92, saturation: 1.05 })
  .toBuffer();

const logo = await sharp(logoSrc).resize({ height: 54 }).png().toBuffer();
const logoMeta = await sharp(logo).metadata();

await sharp(base)
  .composite([
    { input: overlay, top: 0, left: 0 },
    { input: logo, top: 70, left: W - (logoMeta.width || 200) - 70 },
  ])
  .jpeg({ quality: 86 })
  .toFile(path.join(pub, "og.jpg"));

console.log("OG-afbeelding: public/og.jpg (1200x630)");
