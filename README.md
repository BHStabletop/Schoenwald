# Schönwald

Website der Marke SCHÖNWALD (BHS tabletop AG) – aufgebaut wie Heart&Soul und Playground.
**Stand: Platzhalter** (Texte, Bilder, Logo, Farben, Schriften folgen mit dem Design).

Technik:
**Astro 7 + Tailwind CSS v4 + i18n (de/en)**, gehostet auf **Cloudflare Pages**
mit einer **Pages Function** als Instagram-Feed-Backend.

## 🚀 Lokal starten

```sh
npm install
npm run dev        # Dev-Server auf http://localhost:4321
```

Zum Testen der Cloudflare Function lokal:

```sh
npm run build
cp .dev.vars.example .dev.vars   # Werte eintragen
npx wrangler pages dev dist
```

## 📁 Struktur

```text
/
├── functions/
│   └── api/instagram.ts     # Cloudflare Pages Function (Instagram-Feed)
├── public/                  # Statische Assets (Favicon, robots.txt …)
├── src/
│   ├── components/          # InstagramFeed, CookieBanner …
│   ├── i18n/ui.ts           # Übersetzungen de/en
│   ├── layouts/Layout.astro # Grund-Layout (inkl. optionalem GTM)
│   ├── pages/               # index.astro (de) + en/index.astro
│   └── styles/global.css    # Design-Tokens (hier Branding anpassen)
├── astro.config.mjs
└── package.json
```

## 🧩 Was anzupassen ist

1. **Branding:** Farben/Fonts in `src/styles/global.css` (`:root`-Tokens).
2. **Texte:** `src/i18n/ui.ts` (de + en).
3. **Instagram-Profil:** `INSTAGRAM_HANDLE` in `src/consts.ts`.
4. **Analytics:** `GTM_ID` in `src/consts.ts` setzen (leer = GTM aus).
5. **Rechtliches:** Impressum-/Datenschutz-Seiten unter `src/pages/` ergänzen
   (das Cookie-Banner verlinkt bereits auf `/datenschutz`).

## ☁️ Deployment (Cloudflare Pages)

1. Dieses Repo im Cloudflare-Dashboard als neues Pages-Projekt verbinden.
2. Build-Befehl: `npm run build` — Output-Verzeichnis: `dist`.
3. Die Vorschau liest den veröffentlichten Schönwald-Feed von `https://schoenwald.pages.dev/api/instagram`. Bei leerem Feed zeigt die Startseite vier einzeln verlinkte Originalbeiträge aus der Instagram-Galerie der [Schönwald-Markenseite](https://www.bhs-tabletop.com/de-de/schoenwald/). Für eine direkte Meta-Anbindung als Secrets hinterlegen:
   - `IG_ACCESS_TOKEN` (Meta-Langzeit-Token, eigener Account)
   - `IG_BUSINESS_ID`
   - optional `IG_HASHTAG` (Filter; leer = alle Beiträge)

Eigene Domain anbinden: siehe Muster in `CUSTOM_DOMAIN_SETUP.md` des
Heart&Soul-Projekts.
