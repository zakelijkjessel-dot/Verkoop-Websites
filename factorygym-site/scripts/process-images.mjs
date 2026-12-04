// Fase 3 — foto's verwerken: resize naar AVIF+WebP (640/1280/1920) in
// public/images/<categorie>/, en content/_fotos.generated.ts schrijven.
// Gebruik: node scripts/process-images.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const SRC = path.join(root, "_oud", "fotos");
const OUT = path.join(root, "public", "images");
const WIDTHS = [640, 1280, 1920];

// Responsieve foto's: [bronbestand, categorie, id, alt, hero?]
const photos = [
  // VLOER / overzicht
  ["2025_01_Factory-gym-f1-1.webp", "vloer", "vloer-01", "Overzicht van de trainingsvloer van Factory Gym met de rode vloerstrepen", true],
  ["2025_02_Factory-gym-f3.webp", "vloer", "vloer-02", "Brede trainingsvloer van Factory Gym met het logo op de muur", true],
  ["2025_02_Factory-gym-f33.webp", "vloer", "vloer-03", "Trainingsvloer met de rode diagonale vloerstrepen en sporters aan het werk", true],
  ["2025_02_Factory-gym-f29.webp", "vloer", "vloer-04", "Ruime trainingsvloer van Factory Gym met rode vloerstreep", true],
  ["2025_02_Factory-gym-f1.webp", "vloer", "vloer-05", "Overzicht van de trainingsvloer met rijen toestellen"],
  ["2025_02_Factory-gym-f2.webp", "vloer", "vloer-06", "Sporters trainen op de vloer van Factory Gym"],
  ["2025_02_Factory-gym-f5.webp", "vloer", "vloer-07", "Trainingsvloer met toestellen en sporters"],
  ["2025_02_Factory-gym-f11.webp", "vloer", "vloer-08", "Sporter op de ruime trainingsvloer bij de muurschildering"],
  ["2025_02_Factory-gym-f12.webp", "vloer", "vloer-09", "Overzicht van de trainingsvloer met meerdere sporters"],
  ["2025_02_Factory-gym-f28.webp", "vloer", "vloer-10", "Sporter aan de kabelmachine op de brede vloer"],
  ["2025_02_Factory-gym-f31.webp", "vloer", "vloer-11", "Sporters aan de toestellen, overzicht van de vloer"],

  // MACHINES
  ["2025_02_Factory-gym-f4.webp", "machines", "machines-01", "Vrouw traint op een beentoestel"],
  ["2025_02_Factory-gym-f7.webp", "machines", "machines-02", "Sporter traint op een toestel met gewichten"],
  ["2025_02_Factory-gym-f8.webp", "machines", "machines-03", "Man traint op een rugtoestel"],
  ["2025_02_Factory-gym-f10.webp", "machines", "machines-04", "Sporters trainen op toestellen"],
  ["2025_02_Factory-gym-f13.webp", "machines", "machines-05", "Vrouw traint op een toestel"],
  ["2025_02_Factory-gym-f14.webp", "machines", "machines-06", "Vrouw traint op een toestel met gewichten"],
  ["2025_02_Factory-gym-f20.webp", "machines", "machines-07", "Vrouw traint op een schoudertoestel"],
  ["2025_02_Factory-gym-f22.webp", "machines", "machines-08", "Vrouw traint aan een kabelmachine"],
  ["2025_02_Factory-gym-f24.webp", "machines", "machines-09", "Vrouw bij een toestel in het zonlicht"],
  ["2025_02_Factory-gym-f27.webp", "machines", "machines-10", "Vrouw traint op een toestel"],
  ["2025_02_Factory-gym-f30.webp", "machines", "machines-11", "Man traint op een borsttoestel"],
  ["2025_02_Factory-gym-f32.webp", "machines", "machines-12", "Man traint aan een kabelmachine"],
  ["2025_02_Factory-gym-f34.webp", "machines", "machines-13", "Vrouw traint op een toestel"],
  ["2025_02_Factory-gym-f35.webp", "machines", "machines-14", "Vrouw traint op een toestel"],
  ["2025_02_Factory-gym-f36.webp", "machines", "machines-15", "Man traint aan een lat-pulldown"],
  ["2025_02_Factory-gym-f23.webp", "machines", "machines-16", "Man bij het functionele trainingsstation"],
  ["2025_02_DSC_5975-1.webp", "machines", "machines-17", "Sporters trainen op toestellen bij Factory Gym"],
  ["2025_02_DSC_5997.webp", "machines", "machines-18", "Sporter traint op een toestel"],
  ["2025_02_Factory-gym-f9.webp", "machines", "machines-19", "Vrouw traint zittend op een toestel"],
  ["2025_02_Factory-gym-f18.webp", "machines", "machines-20", "Vrouw traint op een banktoestel"],

  // VRIJE GEWICHTEN
  ["2025_02_Factory-gym-f15.webp", "vrije-gewichten", "vrije-gewichten-01", "Sporter op de bankdrukbank bij de vrije gewichten"],
  ["2025_02_Factory-gym-f19.webp", "vrije-gewichten", "vrije-gewichten-02", "Man traint staand met een halter"],
  ["2025_02_Factory-gym-f25.webp", "vrije-gewichten", "vrije-gewichten-03", "Man traint op een bank met gewichten"],
  ["2025_02_Factory-gym-f26.webp", "vrije-gewichten", "vrije-gewichten-04", "Man doet bankdrukken met een barbell"],
  ["2025_01_gym_36.jpg", "vrije-gewichten", "vrije-gewichten-05", "Close-up van een hand die een dumbbell oppakt"],
  ["2025_02_Factorygym-f19.jpg", "vrije-gewichten", "vrije-gewichten-06", "Man traint met een barbell"],

  // CARDIO
  ["2025_02_Factory-gym-f6.webp", "cardio", "cardio-01", "Vrouw traint op een hometrainer"],

  // MENSEN / personal training in actie
  ["2025_02_Factory-gym-f21.webp", "mensen", "pt-01", "Personal trainer begeleidt een sporter aan een toestel"],
  ["2025_02_Factory-gym-f37.webp", "mensen", "pt-02", "Personal trainer begeleidt een sporter bij de squatrack"],
  ["2025_02_Factorygym-f32.jpg", "mensen", "mensen-01", "Man traint geconcentreerd aan een kabelmachine"],
  ["2025_02_Factorygymoverons.webp", "mensen", "overons-01", "Factory Gym Waalwijk"],

  // POSEERRUIMTE (f38, f39, f41–f45)
  ["2025_02_Factory-gym-f38.webp", "poseerruimte", "poseerruimte-01", "Sporter poseert in de poseerruimte met spiegels"],
  ["2025_02_Factory-gym-f41.webp", "poseerruimte", "poseerruimte-02", "Twee sporters poseren in de poseerruimte"],
  ["2025_02_Factory-gym-f42.webp", "poseerruimte", "poseerruimte-03", "Sporters poseren in de poseerruimte"],
  ["2025_02_Factory-gym-f39.webp", "poseerruimte", "poseerruimte-04", "Groepsfoto van sporters bij Factory Gym"],
  ["2025_02_Factory-gym-f43.webp", "poseerruimte", "poseerruimte-05", "De ruime poseerruimte van Factory Gym"],
  ["2025_02_Factory-gym-f44.webp", "poseerruimte", "poseerruimte-06", "De poseerruimte van Factory Gym met spiegelwand"],
  ["2025_02_Factory-gym-f45.webp", "poseerruimte", "poseerruimte-07", "De poseerruimte van Factory Gym"],

  // TRAINERS (portretten)
  ["2025_02_Linda-Sengers.webp", "trainers", "trainer-linda-sengers", "Personal trainer Linda Sengers"],
  ["2025_02_Pawel-Jedras.webp", "trainers", "trainer-pawel-jedras", "Personal trainer Pawel Jedras"],
  ["2025_02_Kim-Daane.webp", "trainers", "trainer-kim-daane", "Personal trainer Kim Daane"],
];

// Losse bestanden (geen responsive set): [bron, submap, uitnaam]
const plain = [
  ["2025_02_factorygymapp.png", "app", "factorygymapp.png"],
  ["2025_02_FactoryGym-playstore.png", "app", "google-play.png"],
  ["2025_02_App-store.png", "app", "app-store.png"],
  ["2025_01_Factory-gym-logo.webp", "merk", "factory-gym-logo.webp"],
];

async function run() {
  let made = 0;
  const data = [];

  for (const [src, cat, id, alt, hero] of photos) {
    const srcPath = path.join(SRC, src);
    if (!fs.existsSync(srcPath)) {
      console.error("ONTBREEKT:", src);
      continue;
    }
    const meta = await sharp(srcPath).metadata();
    const catDir = path.join(OUT, cat);
    fs.mkdirSync(catDir, { recursive: true });

    for (const w of WIDTHS) {
      const base = sharp(srcPath).resize({ width: w, withoutEnlargement: true });
      await base
        .clone()
        .webp({ quality: 80 })
        .toFile(path.join(catDir, `${id}-${w}.webp`));
      await base
        .clone()
        .avif({ quality: 58 })
        .toFile(path.join(catDir, `${id}-${w}.avif`));
      made += 2;
    }

    data.push({
      src: `/images/${cat}/${id}`,
      categorie: cat,
      breedte: meta.width,
      hoogte: meta.height,
      alt,
      hero: !!hero,
    });
  }

  for (const [src, sub, name] of plain) {
    const srcPath = path.join(SRC, src);
    if (!fs.existsSync(srcPath)) {
      console.error("ONTBREEKT (plain):", src);
      continue;
    }
    const subDir = path.join(OUT, sub);
    fs.mkdirSync(subDir, { recursive: true });
    const ext = path.extname(name).toLowerCase();
    const img = sharp(srcPath);
    if (ext === ".png") await img.png({ quality: 90 }).toFile(path.join(subDir, name));
    else if (ext === ".webp") await img.webp({ quality: 90 }).toFile(path.join(subDir, name));
    else await img.toFile(path.join(subDir, name));
    made += 1;
  }

  // content/_fotos.generated.ts schrijven
  const header =
    "// AUTOGEGENEREERD door scripts/process-images.mjs — niet handmatig aanpassen.\n" +
    'import type { Foto } from "./fotos";\n\n';
  const body =
    "export const generatedFotos: Foto[] = " +
    JSON.stringify(data, null, 2) +
    ";\n";
  fs.writeFileSync(path.join(root, "content", "_fotos.generated.ts"), header + body);

  const heroCount = data.filter((d) => d.hero).length;
  console.log(`Bestanden geschreven: ${made}`);
  console.log(`Foto's in data: ${data.length} (waarvan hero: ${heroCount})`);
  console.log("content/_fotos.generated.ts bijgewerkt.");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
