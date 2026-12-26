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
- `app.js` — projects data, filters, accessible modals, menu, contact form
- `assets/` — F1 Slash Ö logo, mark, favicons (from the brand pack),
  Keren's public leadership portrait (responsive WebP + Open Graph crop)

## Notes
- Contact form composes a WhatsApp/email message; no server stores submissions.
- Hero and About use Keren's real public leadership portrait from the
  Örwin About page, optimized locally so the site has no runtime image
  dependency.
