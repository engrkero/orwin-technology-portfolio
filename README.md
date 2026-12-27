# Orwin Technology Limited

### We build software that works.

**ICT · Software · Web · UI/UX · Graphics**

Website: https://rivug.store/
WhatsApp: https://wa.me/2349015183471 (0901 518 3471)
Calabar, Cross River State, Nigeria

<img src="assets/work/web/portfolio-home-desktop.webp" alt="Orwin Technology Limited portfolio homepage — desktop screenshot" width="860">

## About

Portfolio website of **Orwin Technology Limited**, founded by **Onen Keren Godwin** in Calabar, Nigeria. Software, web, UI/UX, graphics and ICT — designed and built by one builder, with plain words, exact prices and honest timelines.

| Service | What it covers |
|---|---|
| Software development | Web apps, dashboards, admin systems, APIs |
| Web development | Fast, responsive, SEO-ready websites |
| UI/UX design | Interfaces people understand at first tap |
| Graphics & branding | Logo systems, print-ready packs |
| ICT & API integration | Payments, identity, bill payments, webhooks, reconciliation |

## Selected work

Project previews on the site are screenshots of actual webpages, or the actual files delivered. Status is written in plain words only.

| Project | Status |
|---|---|
| **Örwin Multipurpose Cooperative Society LTD** — member portal, Ajo, bill payments, Ezi AI, Admin Command Center (ojoro.site) | Active |
| **This portfolio website** — rivug.store | Active |
| **Orwin Technology Limited identity & brand pack** — logos, PDFs, SVG, DOCX, T-shirt print files | Finished |
| **Sentinel anti-theft module** | Prototype |
| **GreenDeck** | In progress |

## Features

- Builder's Bench design in the logo theme: Executive Navy #0B172A, Emerald #00B67A, Champagne Gold #C8A24A, Slate, white — workshop layout/type/3D deliberately separate from the Örwin Cooperative editorial site
- Light and dark themes with readable contrast in both
- Plain status words — Active, Finished, Prototype, In progress
- Real webpage screenshots (Örwin public pages, rivug.store), no invented previews
- Responsive first: checked at 360 / 390 / 430px and desktop, light and dark
- Expandable project index rows, keyboard-operable, Escape closes, reduced-motion support
- Interactive CSS-3D hero: the Slash Ö mark as Interface / System / Brand layers (static fallback for reduced-motion, data-saver and low-end phones)
- WhatsApp-only contact: prefilled chat button and project-type links
- SEO: canonical, Open Graph, Twitter cards, sitemap, robots, JSON-LD

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Render Static Site · branch `main` · build command empty · publish directory `.` · auto-deploy on commit.

## Structure

```text
index.html          page content, SEO, structured data
styles.css          Builder's Bench styling, light and dark themes
app.js              projects, previews, filters, expanders, theme, 3D bench
thank-you.html      plain page pointing to WhatsApp (noindex, not linked)
robots.txt          crawler rules
sitemap.xml         sitemap
assets/             logo, favicons, portrait
assets/work/web/    screenshots of actual webpages
assets/work/sentinel/ prototype diagrams
assets/downloads/   brand ZIP, PDFs, SVG logos, DOCX templates
proof/              responsive proof screenshots
```

## Contact — WhatsApp only

No contact form. The contact section is WhatsApp-only:

- Button opens `https://wa.me/2349015183471` prefilled with
  "Hello Orwin Technology Limited, I want to discuss a project."
- Project-type links (software/web app, website, UI/UX,
  logo/branding, ICT/API, something else) each open WhatsApp with a
  prefilled message for that type.
- Phone 0901 518 3471 and Calabar location shown.
