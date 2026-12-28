/* Orwin Technology Limited — PWA install prompt (rivug.store)
 *
 * Integrator: load with <script src="install-prompt.js" defer></script>
 * alongside the service-worker registration. Self-contained: it builds its
 * own bench-styled banner and styles it via CSSOM using the site CSS
 * variables (CSP style-src 'self' does not block CSSOM assignments).
 *
 * Behaviour: only appears when the browser fires beforeinstallprompt
 * (i.e. the site is actually installable), never blocks content (fixed
 * bottom bar, dismissible), and a dismissal is remembered for 30 days.
 */
(function () {
  "use strict";

  var DISMISS_KEY = "orwin-install-dismissed";
  var DISMISS_DAYS = 30;
  var deferredPrompt = null;
  var banner = null;

  function isStandalone() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function recentlyDismissed() {
    try {
      var at = Number(window.localStorage.getItem(DISMISS_KEY) || 0);
      return at > 0 && Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
    } catch (e) {
      return false;
    }
  }

  function rememberDismissal() {
    try {
      window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch (e) { /* private mode: banner simply may reappear next visit */ }
  }

  function style(el, rules) {
    Object.keys(rules).forEach(function (prop) { el.style[prop] = rules[prop]; });
    return el;
  }

  function hide() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }

  function show() {
    if (!deferredPrompt || banner || isStandalone() || recentlyDismissed()) return;

    banner = document.createElement("div");
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Install Orwin Tech");
    style(banner, {
      position: "fixed",
      left: "12px",
      right: "12px",
      bottom: "12px",
      zIndex: "999",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      flexWrap: "wrap",
      padding: "14px 16px",
      background: "var(--panel, #FFFFFF)",
      color: "var(--ink, #0B172A)",
      border: "2px solid var(--line, #0B172A)",
      boxShadow: "6px 6px 0 var(--shadow, #0B172A)",
      font: "inherit"
    });

    var text = document.createElement("span");
    text.textContent = "Install Orwin Tech on this device for quick access.";
    style(text, { flex: "1 1 200px", fontWeight: "600" });

    var installBtn = document.createElement("button");
    installBtn.type = "button";
    installBtn.textContent = "Install";
    style(installBtn, {
      background: "var(--btn-bg, #0B172A)",
      color: "var(--btn-text, #FFFFFF)",
      border: "2px solid var(--line, #0B172A)",
      padding: "10px 18px",
      fontWeight: "700",
      cursor: "pointer",
      minHeight: "44px"
    });
    installBtn.addEventListener("click", function () {
      var promptEvent = deferredPrompt;
      deferredPrompt = null;
      hide();
      if (!promptEvent) return;
      promptEvent.prompt();
      if (promptEvent.userChoice) {
        promptEvent.userChoice.then(function (choice) {
          if (choice && choice.outcome !== "accepted") rememberDismissal();
        }).catch(function () { /* ignore */ });
      }
    });

    var dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.textContent = "Not now";
    dismissBtn.setAttribute("aria-label", "Dismiss install prompt");
    style(dismissBtn, {
      background: "transparent",
      color: "var(--ink, #0B172A)",
      border: "2px solid var(--line-soft, #B6C2D2)",
      padding: "10px 14px",
      fontWeight: "600",
      cursor: "pointer",
      minHeight: "44px"
    });
    dismissBtn.addEventListener("click", function () {
      rememberDismissal();
      hide();
    });

    banner.appendChild(text);
    banner.appendChild(installBtn);
    banner.appendChild(dismissBtn);
    document.body.appendChild(banner);
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault(); // stop the browser mini-infobar; we show our own
    deferredPrompt = event;
    show();
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    hide();
  });
})();
