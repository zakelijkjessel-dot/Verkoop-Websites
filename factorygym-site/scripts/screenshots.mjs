// Screenshots van de statische export (out/) met de voorgeïnstalleerde Chromium.
// Gebruik: node scripts/screenshots.mjs <fase> <naam:/pad/> [<naam:/pad/> ...] [--widths=375,1440]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "out");

const args = process.argv.slice(2);
const fase = args[0] || "fase";
let widths = [375, 1440];
const pairs = [];
for (const a of args.slice(1)) {
  if (a.startsWith("--widths=")) {
    widths = a.replace("--widths=", "").split(",").map((n) => parseInt(n, 10));
  } else if (a.includes(":")) {
    const idx = a.indexOf(":");
    pairs.push([a.slice(0, idx), a.slice(idx + 1)]);
  }
}
if (pairs.length === 0) {
  console.error("Geen pagina's opgegeven. Bv: node scripts/screenshots.mjs fase2 stijl:/stijl/");
  process.exit(1);
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ico": "image/x-icon",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let urlPath = decodeURIComponent(req.url.split("?")[0]);
      let filePath = path.join(outDir, urlPath);
      try {
        if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
          filePath = path.join(filePath, "index.html");
        }
        if (!fs.existsSync(filePath)) {
          // probeer .html variant
          if (fs.existsSync(filePath + ".html")) filePath = filePath + ".html";
          else {
            res.writeHead(404);
            res.end("not found");
            return;
          }
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
        fs.createReadStream(filePath).pipe(res);
      } catch (e) {
        res.writeHead(500);
        res.end(String(e));
      }
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let total = 0;
      const step = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        total += step;
        if (total >= document.body.scrollHeight + 1000) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 40);
    });
  });
}

const server = await serve();
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const shotDir = path.join(root, "_screenshots", fase);
fs.mkdirSync(shotDir, { recursive: true });

const browser = await chromium.launch();
const results = [];
for (const [name, urlPath] of pairs) {
  for (const w of widths) {
    const context = await browser.newContext({
      viewport: { width: w, height: w < 500 ? 740 : 900 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(base + urlPath, { waitUntil: "networkidle", timeout: 60000 });
    await autoScroll(page);
    await page.waitForTimeout(500);
    // Betrouwbaarder dan fullPage: zet viewport op paginahoogte en maak gewone capture.
    const pageHeight = await page.evaluate(() =>
      Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      )
    );
    await page.setViewportSize({ width: w, height: Math.min(pageHeight, 16000) });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(350);
    const file = path.join(shotDir, `${name}-${w}.png`);
    await page.screenshot({ path: file });
    results.push(file);
    await context.close();
  }
}
await browser.close();
server.close();
console.log("Screenshots:");
for (const r of results) console.log(" -", r);
