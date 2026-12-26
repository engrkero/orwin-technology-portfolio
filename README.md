# Orwin Technology Ltd — Portfolio

Portfolio website for **Orwin Technology Ltd** / **Onen Keren Godwin**:
ICT · Software · Web · UI/UX · Graphics. *We build software that works.*

Static site — vanilla HTML/CSS/JS, no build step, no backend.

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on Render (Static Site)
1. Push this repo to GitHub (`orwin-technology-portfolio`, branch `main`).
2. Render Dashboard → New → Static Site → connect the GitHub repo.
3. Build command: *(leave empty)* · Publish directory: `.`
4. Deploy. `render.yaml` in this repo carries the same settings for Blueprint deploys.

## Structure
- `index.html` — page content and structure
- `styles.css` — F1 brand styling, responsive system
- `app.js` — projects data, interactive showcase/carousels, filters, accessible modals, menu, FormSubmit contact form
- `email-templates/` — branded HTML email templates kept for a future EmailJS upgrade (not wired up; see below)
- `thank-you.html` — branded success page FormSubmit redirects to after a real submission
- `assets/work/` — real project preview images (WebP) · `assets/downloads/` — brand pack ZIP, PDFs, SVG logos, 10 DOCX templates
- `assets/` — F1 Slash Ö logo, mark, favicons (from the brand pack),
  Keren's public leadership portrait (responsive WebP + Open Graph crop)

## Notes
- Contact form sends via **FormSubmit** (native POST, no backend);
  WhatsApp/email fallback buttons always work. No server of ours
  stores submissions.
- Hero and About use Keren's real public leadership portrait from the
  Örwin About page, optimized locally so the site has no runtime image
  dependency.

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
