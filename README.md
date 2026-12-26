<div align="center">

<img src="assets/work/brand/logo-primary.webp" alt="Orwin Technology Limited" width="520">

# Orwin Technology Limited

### We build software that works.

**ICT · Software · Web · UI/UX · Graphics**

[![Live Site](https://img.shields.io/badge/Live-orwin--technology--portfolio.onrender.com-00B67A?style=for-the-badge)](https://orwin-technology-portfolio.onrender.com)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-0901_518_3471-0B172A?style=for-the-badge)](https://wa.me/2349015183471)
[![Calabar](https://img.shields.io/badge/Calabar-Cross_River,_Nigeria-C8A24A?style=for-the-badge)](#about)

<img src="assets/work/portfolio/desktop.webp" alt="Orwin Technology Limited portfolio — desktop" width="860">

</div>

---

## About

Portfolio website of **Orwin Technology Limited**, founded by **Onen Keren Godwin** in Calabar, Nigeria. Software, web, UI/UX, graphics and ICT — designed and built by one builder, with plain words, exact prices and honest timelines.

| Service | What it covers |
|---|---|
| 💻 Software development | Web apps, dashboards, admin systems, APIs |
| 🌐 Web development | Fast, responsive, SEO-ready websites |
| 🎨 UI/UX design | Interfaces people understand at first tap |
| 🖌️ Graphics & branding | Logo systems, flyers, print-ready packs |
| 🔌 ICT & API integration | Payments, identity, VTU, webhooks, reconciliation |

## Selected work

<div align="center">

<img src="assets/work/orwin/app-home-v2.webp" alt="Örwin Multipurpose Cooperative Society LTD" width="280">
<img src="assets/work/brand/brand-sheet.webp" alt="Orwin Technology Limited brand pack" width="280">
<img src="assets/work/portfolio/phone.webp" alt="Portfolio on phone" width="160">

</div>

| Project | Status |
|---|---|
| **Örwin Multipurpose Cooperative Society LTD** — member portal, Ajo, VTU, Ezi AI, Admin Command Center | 🟢 Live |
| **Orwin Technology Limited identity & brand pack** — logos, PDFs, SVG, DOCX, T-shirt print files | ✅ Finished |
| **This portfolio website** — interactive showcase, galleries, downloads | 🟢 Live |
| **Marketing & occasion design systems** | ✅ Finished |
| **Sentinel anti-theft module** | 🧪 Prototype |
| **GreenDeck** | 🚧 In progress |

## Features

- ✨ Interactive motion: nav pill glide, hero parallax, FLIP project filters, process line-draw
- 🖼️ Real project slideshows, galleries, tabs and downloads — nothing forged
- 📱 Responsive first: checked at 360 / 390 / 430px and desktop
- ♿ Accessible modals, focus trap, reduced-motion support
- 📩 FormSubmit contact form with visitor autoresponse + WhatsApp fallback
- 🔎 SEO: canonical, Open Graph, Twitter cards, sitemap, robots, JSON-LD structured data
- ⭐ Favicon: SVG + ICO + Apple touch + app icons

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
styles.css          F1 brand styling + responsive system
app.js              projects, carousels, filters, modals, form
thank-you.html      FormSubmit success page (noindex)
robots.txt          crawler rules
sitemap.xml         sitemap
assets/             logo, favicons, portrait
assets/work/        real project previews
assets/downloads/   brand ZIP, PDFs, SVG logos, DOCX templates
email-templates/    branded HTML templates for future EmailJS upgrade
```

---

## Contact form — FormSubmit (live plan)

Keren chose free **FormSubmit** for Orwin. The existing EmailJS account
and its **GreenDeck templates are untouched** — the EmailJS free plan's
2-template limit is full, so no Orwin EmailJS templates exist and none
of GreenDeck's IDs are wired into this form.

How it works:

- Normal HTML `POST` to `https://formsubmit.co/kerenonen4@gmail.com`
  (no AJAX). This is required: FormSubmit's `_autoresponse` does **not**
  work with AJAX submissions or with captcha disabled.
- reCAPTCHA stays **enabled** (there is deliberately no
  `_captcha=false`); visitors may see a quick security check.
- Visitor email input is named exactly `email`, so FormSubmit uses it
  as the reply-to and autoresponse address.
- Hidden fields: `_subject` = "New project enquiry — Orwin
  Technologies", `_template` = `table`, `_honey` honeypot,
  `_next` = `https://orwin-technology-portfolio.onrender.com/thank-you.html`,
  `_autoresponse` = plain-English follow-up message (thank-you,
  received, copy/next steps, WhatsApp 0901 518 3471, email, Calabar,
  tagline).
- Honest limit: FormSubmit autoresponse is a custom plain-text message
  plus a copy of the submission — **not** full custom HTML. The branded
  HTML templates in `email-templates/` are kept for a future EmailJS
  upgrade and are not sent today.
- JavaScript validates and shows Processing / blocks duplicate submits
  before the native POST. Success is only shown on `thank-you.html`
  after FormSubmit redirects — never optimistically.
- WhatsApp/email fallback buttons are separate and never trigger
  FormSubmit.

### Activation (one time, required)

1. After deploy, send one real test enquiry from the live site.
2. FormSubmit sends an **activation email** to `kerenonen4@gmail.com` —
   Keren must click/confirm it before enquiries are delivered.
3. If FormSubmit then provides a random alias endpoint (so the Gmail
   address is not exposed in the form action), replace the form
   `action` email with that alias, commit, push, re-test.
4. Confirm: admin email arrives in Gmail, visitor autoresponse copy
   arrives, and the browser lands on `thank-you.html` (check
   Spam/Promotions on the first test).

### Future EmailJS upgrade (optional)

If Orwin later gets its own EmailJS templates (paid plan or a separate
account — never by deleting GreenDeck's), `email-templates/` holds the
branded admin-notification and visitor auto-reply HTML with variables
`{{from_name}}`, `{{from_email}}`, `{{reply_to}}`, `{{phone}}`,
`{{project_type}}`, `{{message}}`, `{{submitted_at}}`, `{{website}}`.
