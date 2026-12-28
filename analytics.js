/* Orwin Technology Limited — privacy-first analytics integration point.
 *
 * STATUS: DISABLED. Nothing is loaded, no external request is made, and no
 * tracker runs until Keren chooses a provider and fills in the config below.
 *
 * Why privacy-first only: the options below use no cookies and collect no
 * personal data (no fingerprinting, no cross-site tracking), so no cookie
 * banner is needed. Do not swap in Google Analytics / Meta Pixel without a
 * fresh decision — those set cookies and would need consent handling.
 *
 * Options considered (from knowledge, verify current pricing before signup):
 *  1. Cloudflare Web Analytics — free, unlimited-ish for a small site,
 *     no cookies. Needs a free Cloudflare account with rivug.store added
 *     as a site (DNS can stay where it is; the JS snippet mode works
 *     without moving DNS to Cloudflare). RECOMMENDED: $0, one snippet.
 *  2. Umami Cloud — free tier (limited events/websites, check current
 *     limits), no cookies, clean dashboard. Paid tiers if traffic grows.
 *  3. GoatCounter — free for non-commercial / donation-supported use;
 *     this is a business site, so a small paid/donation plan is the
 *     honest route. Very lightweight, no cookies.
 *  4. Plausible — polished, no cookies, but paid only (from ~$9/month).
 *  5. Self-hosted Umami — software is free, but needs a server + database
 *     running 24/7 (VPS cost + maintenance + backups). Not worth it yet.
 *
 * To enable (after Keren's decision):
 *  1. Create the account, add rivug.store, copy the site/token id.
 *  2. Set enabled: true, provider, and siteId below.
 *  3. In render.yaml CSP, add the provider origin to script-src and
 *     connect-src (e.g. https://static.cloudflareinsights.com and
 *     https://cloudflareinsights.com for Cloudflare; https://cloud.umami.is
 *     for Umami Cloud; https://gc.zgo.at for GoatCounter).
 *  4. Integrator adds <script src="analytics.js" defer></script> to pages.
 * Visitors with Do Not Track / Global Privacy Control are never counted.
 */
(function () {
  "use strict";

  var CONFIG = {
    enabled: false,          // <-- Keren decision required; keep false until then
    provider: "",            // "cloudflare" | "umami" | "goatcounter" | "plausible"
    siteId: ""               // token / website id / domain from the provider
  };

  if (!CONFIG.enabled || !CONFIG.provider || !CONFIG.siteId) return;

  // Respect the visitor's privacy signals even after enabling.
  if (
    navigator.doNotTrack === "1" ||
    window.doNotTrack === "1" ||
    navigator.globalPrivacyControl === true
  ) {
    return;
  }

  function loadScript(src, attrs) {
    var s = document.createElement("script");
    s.src = src;
    s.defer = true;
    Object.keys(attrs || {}).forEach(function (k) { s.setAttribute(k, attrs[k]); });
    document.head.appendChild(s);
  }

  switch (CONFIG.provider) {
    case "cloudflare":
      loadScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: CONFIG.siteId })
      });
      break;
    case "umami":
      loadScript("https://cloud.umami.is/script.js", {
        "data-website-id": CONFIG.siteId
      });
      break;
    case "goatcounter":
      loadScript("https://gc.zgo.at/count.js", {
        "data-goatcounter": "https://" + CONFIG.siteId + ".goatcounter.com/count"
      });
      break;
    case "plausible":
      loadScript("https://plausible.io/js/script.js", {
        "data-domain": CONFIG.siteId
      });
      break;
    default:
      break; // unknown provider: load nothing
  }
})();
