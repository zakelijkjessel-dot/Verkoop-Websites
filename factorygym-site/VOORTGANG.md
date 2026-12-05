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

## Fase 4 — Layout ✅ KLAAR

**Gedaan**
- `components/layout/SmoothScroll.tsx`: Lenis smooth scroll + soepele ankerlinks, uit bij `prefers-reduced-motion`.
- `components/layout/Header.tsx`: topbalk (desktop volledig: 24/7 open · adres · tel · e-mail · socials; mobiel: "24/7 open · Bel ons" + socials) + sticky navbar (transparant over hero, bij scrollen ink/85 + blur + rode onderlijn, actieve pagina rood streepje) + **fullscreen mobiel menu** met gestaggerde Anton-links en onderaan telefoon/WhatsApp/Word lid.
- `components/layout/Footer.tsx`: logo, "Bigger. Faster. Stronger.", socials, menu, contact (tel/e-mail/adres/"24/7 open met de Factory Gym App"), app-badges, Privacy + Algemene Voorwaarden, copyright "© 2026 Sportschool Waalwijk B.V. · KvK 63132443". Met **"JOIN THE MOVEMENT"** outline-marquee erboven.
- `components/layout/FloatingWhatsApp.tsx`: zwevende WhatsApp-knop rechtsonder, verschijnt na 400px scrollen.
- `app/not-found.tsx`: 404 "DEZE PAGINA IS AAN HET RUSTEN." + knop "Terug naar de vloer →" (wordt `404.html`).
- `public/_redirects`: 301-redirects van alle oude URL's (met én zonder slash) naar de nieuwe routes.
- Iconenset `components/ui/Icons.tsx`, `Logo.tsx`.

**Controle**
- Build foutloos. Screenshots `_screenshots/fase4/` (home 375/1440, 404, mobiel-menu) bekeken: topbalk/navbar/footer/marquee/WhatsApp correct, mobiel menu werkt.

---

## Fase 5 — Home ✅ KLAAR

**Gedaan** (secties in `components/sections/`)
- `Hero.tsx`: fullscreen slideshow van 4 vloerfoto's (Ken Burns + crossfade), donkere gradient, "BIGGER. FASTER. STRONGER." woord-voor-woord met rode diagonale streep, subtitel, 2 knoppen (dagkaart €9,99 + abonnementen), label "24/7 open · Factory Gym App", scroll-indicator.
- Rode feiten-marquee (`Marquee`).
- `Cijfers.tsx`: 24/7 · 300+ · 1.500 m² · 700+ (tellen op).
- `ProbeerZelf.tsx`: dagkaart-tekst + foto met parallax (`Parallax.tsx`).
- `KomInBeweging.tsx`: lichte sectie (betongrijs), 1500 m² Waalwijk.
- `WatWeBieden.tsx` + `FeatureCards.tsx`: 4 kaarten (hover: foto zoomt, rode onderlijn).
- `AbonnementenPreview.tsx`: lichte sectie "Al vanaf € 33,95 p/m" + 4 prijskaarten (lichte variant van `PriceCard`).
- `ImpressieStrip.tsx`: horizontale fotoscroll (GSAP pin+scrub op desktop, swipe op mobiel).
- `AppSectie.tsx`: telefoonmockup + tekst + store-badges.
- `ContactBlok.tsx` + `ContactForm.tsx` (Netlify Forms, honeypot, validatie, trainer-voorinvulling) + `MapEmbed.tsx` (kaart-na-klik met gebouwfoto + Route plannen).
- `DagkaartCTA.tsx`: rode eind-CTA met diagonale strepen.

**Controle**
- Build foutloos. Screenshots `_screenshots/fase5/` (375 + 1440) bekeken: samenhangend premium ontwerp, ritme met 2 lichte secties, **geen horizontale scroll** (gecontroleerd met script op 375 en 1440).

---

## Fase 6 — Abonnementen + App ✅ KLAAR

**Gedaan**
- `app/abonnementen/page.tsx`: `PageHero` ("Lidmaatschappen", al vanaf € 33,95 p/m) + 4 prijskaarten (Pro uitgelicht) + uitleg (Sportivity-betaling, "van 10-rittenkaart tot halfjaarabonnement", "Neem contact op").
- `ZoWerktHet.tsx`: tijdlijn in 4 stappen met rode lijn die zich bij scrollen intekent.
- `AppFuncties.tsx`: lichte sectie met telefoonmockup + 6 app-functies (icoon-grid) + store-badges.
- Herbruikbare `PageHero.tsx` (met/zonder achtergrondfoto).

**Belangrijke bugfix (hele site)**
- Reveal-animaties lieten bij `prefers-reduced-motion` secties leeg: de server rende­rde `opacity:0` en de reduced-motion-tak verving dat door een gewone div zonder de opacity te resetten → inhoud bleef onzichtbaar. Opgelost met **`<MotionConfig reducedMotion="user">`** (motion regelt reduced-motion nu zelf: opacity faadt wél, transforms uit) en `Reveal` altijd als motion-component. Reduced-motion-gebruikers zien nu alle inhoud.
- `SectionLabel` kreeg een nette `onLight`-variant (leesbaar op betongrijs).

**Controle**
- Build foutloos. Screenshots `_screenshots/fase6/` (375 + 1440) bekeken: titel, prijskaarten, tijdlijn en app-functies correct, ook onder reduced-motion.

---

## Fase 7 — Over ons, Personal training, Poseerruimte ✅ KLAAR

**Gedaan**
- `app/over-ons/page.tsx`: hero "Since 2015 / Over ons", "Wie zijn wij" (incl. quote + teamfoto), cijfers 300+/700+, Fitness Programma (4 tegels), "Make a Change — Echte mensen. Echte resultaten." (lichte sectie met 2 foto's), dagkaart-CTA. Teksten ingekort/verbeterd uit de oude pagina, niets verzonnen.
- `app/personal-training/page.tsx`: hero, coaching-tekst, 3 trainerkaarten (`TrainerCard`: zwart-wit → kleur bij hover, rode streep onder de naam, "Boek bij <voornaam>" → `/contact?trainer=<slug>`), "Neem contact op". Lege specialisatie/bio worden niet getoond.
- `app/poseerruimte/page.tsx`: hero "Poseerruimte / De enige in de Benelux", **spotlight-sectie** (`Spotlight.tsx`: lichtcirkel volgt de muis, op mobiel langzaam bewegend), 4 blokken, prijsblok **€ 9,99** (was €8,95), knoppen "Boek nu" (Sportivity) + "Neem contact op", galerij met de 7 poseerruimtefoto's.

**Controle**
- Build foutloos. Screenshots `_screenshots/fase7/` (375 + 1440) bekeken. Geen horizontale scroll op alle pagina's (script).

---

## Fase 8 — Impressie ✅ KLAAR

**Gedaan**
- `app/impressie/page.tsx`: hero + feitenbalk (300+ toestellen · 24/7 open · 1500 m² · personal training · poseerruimte) + galerij.
- `Galerij.tsx`: **masonry-grid** (CSS columns) met filters (Alles · Vloer · Machines · Vrije gewichten · Cardio · Poseerruimte) en een soepele fade-layout-animatie bij filteren.
- `Lightbox.tsx`: fullscreen, pijltjes, swipe (touch), toetsenbord (←, →, Esc), teller "x / 49", bijschrift, scroll-lock.
- `Picture` kreeg een `natural`-modus (behoudt eigen hoogte) voor de masonry.

**Controle**
- Build foutloos. Getest: filter "Poseerruimte" → 7 foto's; lightbox opent (teller 1/49), ArrowRight → 2/49. Screenshots `_screenshots/fase8/` bekeken.

---

## Fase 9 — Contact, bedankt, privacy, voorwaarden ✅ KLAAR

**Gedaan**
- `app/contact/page.tsx`: hero "Probeer het eens zelf." + knop "Probeer", `ContactBlok` met gegevens, **"Bekijk reviews op Google"**-knop, kaart-na-klik (gebouwfoto + Route plannen), formulier (Netlify Forms) met trainer-voorinvulling.
- `app/bedankt/page.tsx`: bedankpagina (noindex) met terugknoppen.
- `app/privacy/page.tsx` + `content/privacy.ts`: privacy letterlijk overgenomen, placeholder → **info@factorygym.nl**.
- `app/algemene-voorwaarden/page.tsx` + `content/voorwaarden.ts`: 15 artikelen letterlijk, **info@factory-gym.nl → info@factorygym.nl** (Artikel 2).
- `LegalDoc.tsx`: smalle leeskolom (max 720px), inhoudsopgave met ankerlinks, elke kop een id.

**Controle**
- Build foutloos (12 routes). Netlify-formulier staat correct met alle attributen in de statische HTML (contact + home). Trainer-voorinvulling getest (`?trainer=linda-sengers` → "Je vraag gaat naar Linda Sengers"). Screenshots `_screenshots/fase9/` bekeken.

---

## Fase 10 — Animaties afmaken ✅ KLAAR

**Gedaan**
- `IntroOverlay.tsx`: intro alleen bij eerste bezoek (sessionStorage in try/catch), max ~1,2s: zwart scherm, rode diagonale streep schiet over het scherm, logo schaalt in, daarna schuift het weg en opent de site. Niet bij `prefers-reduced-motion`.
- `app/template.tsx`: paginaovergang = korte rode diagonale wipe (0,5s), alleen bij navigeren (niet bij eerste load), uit bij reduced-motion.
- `Interactions.tsx`: custom cursor (subtiel rood puntje, groeit boven links, toont "Bekijk" boven galerijfoto's via `data-cursor="view"`) + magnetische knoppen (`.btn` trekt naar de muis). Alleen desktop (`hover: hover`), uit bij reduced-motion/touch.

**Controle**
- Build foutloos. Getest: intro speelt en verdwijnt volledig (geen blokkerende overlay na ~2s), navigatie blokkeert scroll niet, reduced-motion slaat intro/overgang/cursor over en toont alle inhoud. Intro-frame visueel bekeken.

---

## Aangepast t.o.v. oude site
(wordt per fase aangevuld)
- **Logo**: het echte logobestand van de oude site is **wit** (op transparant), niet geel. Zo gebruikt op de donkere site (niets verzonnen). De gele-logo-aanname uit de masterprompt gaat voor dit bestand dus niet op.
- **Uitgesloten foto's**: `gym_41.jpg` (box-jump) en `gym-49.jpg` (touwklim) lijken stockfoto's (donkere studio-look, afwijkend van de echte gym, niet in de masterprompt-checklist) → weggelaten om de regel "geen stockfoto's van andere sportscholen" te respecteren. Ook een bijna-duplicaat (`2025/01 Factory-gym-f1`) weggelaten.
- **Impressie-filters**: het filter "Gebouw" is weggelaten omdat er geen echte gebouw-/buitenfoto's zijn (de brede lege-hal-foto's horen bij de poseerruimte-galerij). Filters: Alles · Vloer · Machines · Vrije gewichten · Cardio · Poseerruimte.
- **Dagkaart-prijs**: oude site had op poseerruimtepagina nog `€ 8,95` → overal **€ 9,99**.
- **Poseerruimte-prijs**: **€ 9,99** (zelfde als dagkaart, incl. toegang tot de rest van de gym).
- **Inschrijflink**: oude site had op de app-pagina nog een **Virtuagym-webshoplink** → overal vervangen door de **Sportivity**-registratielink.
- **E-mailadres**: oude Algemene Voorwaarden had `info@factory-gym.nl`, Privacy had placeholder `[e-mailadres van Factory Gym]` → overal **info@factorygym.nl**.
- **Spelfouten oude site** (worden rechtgezet): "Openingtijden" → Openingstijden, "Posseerruimte"/"Poseerruimte" consequent, "Eenmalig toeganf" → toegang, paginatitel "Pesrsonal Trainer" → Personal Trainer, "Bigger.Faster.Stronger" → "Bigger. Faster. Stronger.".
