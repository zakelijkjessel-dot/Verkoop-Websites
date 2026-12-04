# VOORTGANG — nieuwe website Factory Gym

Logboek van de bouw volgens de masterprompt. Per fase: wat gedaan, welke bestanden, wat openstaat.

## Omgeving / randvoorwaarden
- Draait in een cloud-container (Linux, Node v22, Playwright voorgeïnstalleerd).
- De oude site stond achter een netwerkblokkade. Aparte cloud-omgeving **"Factory Gym website"** aangemaakt met toegang tot `factorygym.nl`, `www.factorygym.nl`, `fonts.googleapis.com`, `fonts.gstatic.com`. Sessie draait daar nu op.
- Projectroot = `factorygym-site/`.

---

## Fase 1 — Alles van de oude site ophalen ✅ KLAAR

**Gedaan**
- Mappen gemaakt: `_oud/html/`, `_oud/tekst/`, `_oud/fotos/`.
- HTML van alle 9 pagina's gedownload (HTTP 200) → `_oud/html/`:
  home, over-ons, impressie (/256877-2/), poseerruimte (/256938-2/),
  personal-training (/256924-2/), contact (/256950-2/), abonnementen-app (/factorygymapp/),
  privacy (/privacy-policy/), algemene-voorwaarden (/algemene-voorwaarden/).
  - De impressiepagina gaf eerst een bot-beschermingsscherm; na opnieuw proberen de echte pagina binnen (384 KB, 126 afbeeldingverwijzingen).
- Sitemaps gecontroleerd (`sitemap_index.xml`, `wp-sitemap.xml`, `page-sitemap1.xml`, `post-sitemap1.xml`):
  geen extra echte pagina's. Alleen WordPress-standaard `sample-page/` en post `hello-world` — genegeerd.
  `/impressie` geeft 404; echte impressie = `/256877-2/`.
- Tekst + links per pagina geëxtraheerd (bs4) → `_oud/tekst/<pagina>.md` (koppen, alinea's, lijsten, knopteksten, prijzen, alle links).
- Alle **60** unieke afbeeldingen uit `wp-content/uploads` op volledige resolutie gedownload → `_oud/fotos/` (0 mislukt, 0 fallback nodig).
- **Rode accentkleur oude site: `#fa2a20`** — bevestigd: gebruikt als knop-achtergrond, rand én tekstkleur op meerdere pagina's (home, over-ons, impressie, contact, abonnementen). (Geen Elementor `--e-global-color`-variabelen inline gevonden; de felle WP-paletkleuren #cf2e2e/#ff6900/#fcb900/#f78da7 zijn standaard WordPress, niet het merk.)
- Logo: alleen `2025/01/Factory-gym-logo.webp` (geel). **Geen aparte witte logoversie en geen SVG** gevonden (header en footer gebruiken hetzelfde logo).
- `fotos-google/` in projectroot: **bestaat niet → 0 Google-foto's**.
- `_oud/INVENTARIS.md` gemaakt: per pagina koppen, prijzen, foto's en externe links als afvinklijst (272 afvinkpunten).

**Fotocontrole (checklist masterprompt — allemaal aanwezig):**
- Logo ✓
- Home: Factory-gym-f1-1, Factorygym-f19, Factorygym-f32, factorygymapp.png, FactoryGym-playstore.png, App-store.png ✓
- Over ons: Factorygymoverons, Factory-gym-f9, gym_36 ✓
- Impressie: Factory-gym-f1 t/m f37 (f16 en f17 bestaan niet — zoals verwacht), DSC_5975-1, DSC_5997 ✓
- Poseerruimte: f38, f39, f41, f42, f43, f44, f45 (f40 bestaat niet) ✓
- Trainers: Linda-Sengers, Pawel-Jedras, Kim-Daane ✓
- Extra meegekomen: 2025/01-versies (f1, gym-49, gym_41), cropped-Favicon.png.

**Melding aan eigenaar:** 9 pagina's · 60 foto's · rode kleur #fa2a20 · 0 Google-foto's.

---

## Fase 2 — Project en fundament ✅ KLAAR

**Gedaan**
- Next.js 14.2.35 (gepatcht i.v.m. beveiligingswaarschuwing op 14.2.33), TypeScript, App Router, **statische export** (`output: 'export'`, `trailingSlash: true`, `images.unoptimized`).
- Geïnstalleerd: `motion` (Framer Motion), `gsap`, `lenis`, `sharp`, dev: `playwright` (uitgelijnd op 1.63.0 zodat de voorgeïnstalleerde Chromium werkt, geen download), tailwind/postcss/autoprefixer, typescript.
- `app/globals.css`: kleuren als CSS-variabelen (rood #fa2a20, hover #ff3a30, glow 35%) + Tailwind-koppeling, knoppen, kaarten, sectielabels, diagonale rode streep, grain-overlay (3,5%), focus-states, `prefers-reduced-motion` reset.
- `tailwind.config.ts`: kleuren, fonts (Anton display / Inter body), h1/h2 clamp-groottes, marquee-keyframe.
- Lettertypes via `next/font/google`: **Anton** (koppen, hoofdletters) + **Inter** (tekst).
- Content-bestanden in `content/`: `site.ts`, `abonnementen.ts`, `trainers.ts`, `faciliteiten.ts`, `app.ts`, `fotos.ts` (foto's worden in Fase 3 gevuld).
- Basiscomponenten in `components/ui/`: Button, Badge, SectionLabel, StripeDivider/DiagonalStripe, Card, Picture (AVIF+WebP+srcset, lazy behalve hero), Marquee, Counter, Reveal/RevealStagger/RevealItem/RevealHeading, PriceCard, PhoneMockup. Helper `lib/clsx.ts`.
- Stijlpagina **`/stijl`** (noindex, niet in menu) met kleuren, typografie, knoppen, labels, badges, cijfers, prijskaarten, marquees.
- Screenshot-script `scripts/screenshots.mjs` (eigen statische server + Chromium, `prefers-reduced-motion`).

**Controle**
- `npm run build` foutloos; statische export in `out/`.
- Screenshots `_screenshots/fase2/stijl-375.png` en `-1440.png` bekeken: designsysteem strak, geen horizontale scroll, prijskaarten en knoppen correct op mobiel en desktop.

---

## Fase 3 — Foto's verwerken ✅ KLAAR

**Gedaan**
- Alle foto's bekeken via contactvellen en gecategoriseerd: vloer, machines, vrije-gewichten, cardio, poseerruimte, mensen (incl. personal training), trainers, app.
- `scripts/process-images.mjs`: elke foto omgezet naar **AVIF + WebP** in breedtes **640/1280/1920** (geen vergroting) → `public/images/<categorie>/` met nette namen (vloer-01, machines-01, poseerruimte-01, trainer-linda-sengers, …). 316 bestanden.
- `content/_fotos.generated.ts` met per foto: pad, categorie, breedte/hoogte, Nederlandse alt-tekst. `content/fotos.ts` koppelt dit + helpers + filters.
- **Hero** (4 scherpste, breedste vloer-overzichten): vloer-01 (f1-1), vloer-02 (f3), vloer-03 (f33), vloer-04 (f29).
- Consistente foto-look **met CSS**: `.pic--grade` (contrast 1.06, saturatie 1.04, helderheid 0.97) + subtiele radiale vignet. Losse bestanden (logo, badges, app-mockup) krijgen geen grade.
- Foto-paden in `faciliteiten.ts` en `trainers.ts` gekoppeld aan de echte basispaden.
- App-mockup: `factorygymapp.png` is al een telefoonrender → wordt direct gebruikt (geen dubbele telefoonlijst).

**Controle**
- `npm run build` foutloos; screenshot `_screenshots/fase3/stijl-1440.png` bekeken: foto's scherp genoeg, grade subtiel en consistent, geen rare uitsnedes.

---

## Aangepast t.o.v. oude site
(wordt per fase aangevuld)
- **Uitgesloten foto's**: `gym_41.jpg` (box-jump) en `gym-49.jpg` (touwklim) lijken stockfoto's (donkere studio-look, afwijkend van de echte gym, niet in de masterprompt-checklist) → weggelaten om de regel "geen stockfoto's van andere sportscholen" te respecteren. Ook een bijna-duplicaat (`2025/01 Factory-gym-f1`) weggelaten.
- **Impressie-filters**: het filter "Gebouw" is weggelaten omdat er geen echte gebouw-/buitenfoto's zijn (de brede lege-hal-foto's horen bij de poseerruimte-galerij). Filters: Alles · Vloer · Machines · Vrije gewichten · Cardio · Poseerruimte.
- **Dagkaart-prijs**: oude site had op poseerruimtepagina nog `€ 8,95` → overal **€ 9,99**.
- **Poseerruimte-prijs**: **€ 9,99** (zelfde als dagkaart, incl. toegang tot de rest van de gym).
- **Inschrijflink**: oude site had op de app-pagina nog een **Virtuagym-webshoplink** → overal vervangen door de **Sportivity**-registratielink.
- **E-mailadres**: oude Algemene Voorwaarden had `info@factory-gym.nl`, Privacy had placeholder `[e-mailadres van Factory Gym]` → overal **info@factorygym.nl**.
- **Spelfouten oude site** (worden rechtgezet): "Openingtijden" → Openingstijden, "Posseerruimte"/"Poseerruimte" consequent, "Eenmalig toeganf" → toegang, paginatitel "Pesrsonal Trainer" → Personal Trainer, "Bigger.Faster.Stronger" → "Bigger. Faster. Stronger.".
