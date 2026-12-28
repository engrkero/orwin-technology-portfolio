// Automated truth checks for the Orwin Technology Limited portfolio.
// Run: node scripts/check.mjs
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = f => readFileSync(join(root, f), "utf8");
const html = read("index.html"), css = read("styles.css"), js = read("app.js");
const thankyou = read("thank-you.html"), manifest = read("site.webmanifest");
const sitemap = read("sitemap.xml"), robots = read("robots.txt");
const readme = read("README.md");
let failures = 0;
const check = (name, ok) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
  if (!ok) failures++;
};

// 1. No "Live" status word in rendered strings (aria-live is an a11y
//    attribute, not a label, and is excluded deliberately).
const strip = s => s.replace(/aria-live/g, "");
check('no "Live" word in index.html', !/\blive\b/i.test(strip(html)));
check('no "Live" word in app.js strings', !/\blive\b/i.test(strip(js)));
check('no "Live" word in thank-you.html', !/\blive\b/i.test(strip(thankyou)));

// 2. Plain status words present, no status pills/dots classes.
for (const s of ["Active", "Finished", "Prototype", "In progress"])
  check(`status "${s}" present in app.js`, js.includes(`status:"${s}"`));
check("no status pill/dot markup", !/status-(pill|dot|badge)/.test(html + js + css));

// 3. Canonical / domain truth.
check("canonical is rivug.store", html.includes('<link rel="canonical" href="https://rivug.store/">'));
check("og:url is rivug.store", html.includes('<meta property="og:url" content="https://rivug.store/">'));
check("footer shows rivug.store", /rivug\.store/.test(html.split("<footer>")[1] || ""));
check("sitemap is rivug.store", sitemap.includes("https://rivug.store/"));
check("robots sitemap is rivug.store", robots.includes("https://rivug.store/sitemap.xml"));
check("no rivug.site anywhere", !/rivug\.site/.test(html + js + css + sitemap + robots + manifest));

// 4. Contact truth.
check("WhatsApp number wa.me/2349015183471", html.includes("wa.me/2349015183471"));
check("display number 0901 518 3471", html.includes("0901 518 3471"));
check("no email form / mailto (estimator form allowed)", !/mailto:|formsubmit/i.test(html));

// 5. Legal truth.
check("KGSC legal note present", js.includes("Kero Graphics Studio Code (KGSC), CAC BN 8007907"));
check("not-yet-incorporated stated", html.includes("not yet incorporated"));

// 6. No placeholders, no Google Fonts, no gradients/purple/glass.
check("no TODO/placeholder/lorem", !/TODO|placeholder|lorem/i.test(html + js + css));
check("no Google Fonts links", !/fonts\.googleapis|fonts\.gstatic/.test(html + css));
check("no linear-gradient", !/linear-gradient/.test(css));
check("no backdrop-filter glass", !/backdrop-filter/.test(css));

// 7. Every local asset referenced in html/js/css exists on disk.
const refs = new Set();
for (const src of [html, js, css, thankyou]) {
  for (const m of src.matchAll(/(?:src|href)="((?:assets|scripts)\/[^"]+|favicon\.ico|site\.webmanifest|styles\.css|app\.js|index\.html)"/g))
    refs.add(m[1].split("#")[0]);
  for (const m of src.matchAll(/url\("([^"]+)"\)/g)) refs.add(m[1]);
  for (const m of src.matchAll(/"(assets\/[^"]+)"/g)) refs.add(m[1]);
}
const missing = [...refs].map(r => r.split(" ")[0]).filter(r => r && !existsSync(join(root, r)));
check(`all ${refs.size} local asset references exist`, missing.length === 0);
if (missing.length) console.log("  missing:", missing.join(", "));

// 8. Preview logic: screenshot previews + open links; no iframe embeds
//    (ojoro.site sends X-Frame-Options: SAMEORIGIN + frame-ancestors 'self').
check("no iframe embeds (embedding blocked / self-embed avoided)", !/<iframe/i.test(html + js));
check("ojoro.site open link present", js.includes('link:"https://ojoro.site"'));
check("rivug.store open link present", js.includes('link:"https://rivug.store"'));
check("screenshot preview note for ojoro", js.includes("ojoro.site blocks embedding"));

// 9. 3D hero + fallbacks wired.
check("3D stage markup present", html.includes('id="stage"') && html.includes("layer-interface"));
check("reduced-motion / saveData / low-end fallback in JS",
  js.includes("prefers-reduced-motion") && js.includes("saveData") && js.includes("deviceMemory"));
check("IntersectionObserver pause wired", js.includes("IntersectionObserver"));

// 10. Fonts self-hosted.
check("Archivo + Plex Mono @font-face self-hosted",
  css.includes("assets/fonts/archivo-var.woff2") && css.includes("assets/fonts/plexmono-400.woff2"));

// 11. Logo-theme colours; previous warm palette fully removed.
for (const hex of ["#0B172A", "#00B67A", "#C8A24A", "#475569"])
  check(`logo hex ${hex} in styles.css`, css.toUpperCase().includes(hex));
const oldPalette = new RegExp(["E457"+"2E","C743"+"1D","B23A"+"14","FF8A"+"5C","F3EC"+"DF","1916"+"12","oran"+"ge"].join("|"), "i");
check("no previous-palette hexes or colour word in source",
  !oldPalette.test(html + js + css + thankyou + manifest + readme));
check("theme-color matches light ground", html.includes('name="theme-color" content="#F8FAFC"'));
const manifestJson = JSON.parse(manifest);
check("manifest colours match logo theme",
  manifestJson.background_color === "#F8FAFC" && manifestJson.theme_color === "#0B172A");

// 12. Upgrades 2026-12-28: OG bench image, pages, estimator, downloads, PWA.
check("og:image is bench share image", html.includes("https://rivug.store/assets/og-bench-1200x630.png") && existsSync(join(root,"assets/og-bench-1200x630.png")));
check("FAQ structured data present", html.includes('"FAQPage"'));
check("pricing + estimator sections present", html.includes('id="pricing"') && html.includes('id="estimator"') && html.includes('id="estimatorForm"'));
check("estimator WhatsApp summary wired", js.includes("wa.me/2349015183471") && /estimator/i.test(js));
const priceRanges = ["₦350,000 – ₦850,000","₦850,000 – ₦2,500,000","₦1,800,000 – ₦6,000,000+","₦3,500,000 – ₦10,000,000+","₦400,000 – ₦1,500,000","₦250,000 – ₦900,000","From ₦250,000 per integration"];
for (const r of priceRanges) check(`homepage price range present: ${r}`, html.includes(r));
check("estimator shows matching starting range", html.includes('id="summaryRange"') && js.includes("estimatorRange") && js.includes("₦3,500,000 – ₦10,000,000+"));
check("third-party costs separate at cost stated", /Third-party costs/.test(html) && /separate/.test(html));
for (const [pg, r] of [["services/software-development.html","₦1,800,000 – ₦6,000,000+"],["services/web-development.html","₦350,000 – ₦850,000"],["services/ui-ux-design.html","₦400,000 – ₦1,500,000"],["services/graphics-branding.html","₦250,000 – ₦900,000"]])
  check(`service page range: ${pg}`, read(pg).includes(r));
check("company profile + CV downloads linked and exist",
  html.includes("assets/downloads/orwin-technology-company-profile.pdf") &&
  html.includes("assets/downloads/onen-keren-godwin-builder-cv.pdf") &&
  existsSync(join(root,"assets/downloads/orwin-technology-company-profile.pdf")) &&
  existsSync(join(root,"assets/downloads/onen-keren-godwin-builder-cv.pdf")));
const pages = ["work/orwin-cooperative.html","services/software-development.html","services/web-development.html","services/ui-ux-design.html","services/graphics-branding.html","notes/index.html","notes/cooperative-before-going-digital.html","notes/money-rules-in-the-database.html","offline.html"];
for (const pg of pages) {
  const body = existsSync(join(root,pg)) ? read(pg) : "";
  check(`page exists + no Live label: ${pg}`, body.length > 500 && !/\blive\b/i.test(strip(body)));
}
for (const u of ["/work/orwin-cooperative","/services/software-development","/services/web-development","/services/ui-ux-design","/services/graphics-branding","/notes/","/notes/cooperative-before-going-digital","/notes/money-rules-in-the-database"])
  check(`sitemap has ${u}`, sitemap.includes(`https://rivug.store${u}<`));
check("case study linked from work row data", js.includes('caseStudy:"/work/orwin-cooperative"'));
check("service worker + install prompt + analytics wired",
  html.includes("/install-prompt.js") && html.includes("/analytics.js") && html.includes('register("/sw.js")') &&
  existsSync(join(root,"sw.js")) && existsSync(join(root,"install-prompt.js")) && existsSync(join(root,"analytics.js")));
check("analytics disabled by default", /enabled\s*:\s*false/.test(read("analytics.js")));
const renderYaml = read("render.yaml");
check("render headers + clean-url rewrites, no catch-all",
  renderYaml.includes("Content-Security-Policy") && renderYaml.includes("/work/orwin-cooperative.html") &&
  !/source:\s*\/\*\s*\n\s*destination:\s*\/index\.html/.test(renderYaml));

console.log(failures ? `\n${failures} check(s) FAILED` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
