/* TheBestPlanner 2027 — CRO Boost v3.0: WebView JS Shield, Studio/Zoom Dead-Click Converter & Meta + TikTok + Clarity Signals */
(function () {
  if (typeof window === "undefined" || window.__TBP_CRO_BOOST__) return;
  window.__TBP_CRO_BOOST__ = true;

  /* 1. IG/FB/TikTok In-App Browser JS Error Shield (idempotent fallback if <head> shield has not run) */
  if (!window.__TBP_WEBVIEW_SHIELD__) {
    window.__TBP_WEBVIEW_SHIELD__ = true;
    try {
      var origPlay = HTMLMediaElement && HTMLMediaElement.prototype && HTMLMediaElement.prototype.play;
      if (origPlay) {
        HTMLMediaElement.prototype.play = function () {
          try {
            var p = origPlay.apply(this, arguments);
            return p && typeof p.catch === "function" ? p.catch(function () { return undefined; }) : p;
          } catch (_) {
            return Promise.resolve();
          }
        };
      }
      window.addEventListener("error", function (ev) {
        var msg = String((ev && ev.message) || "");
        if (/ResizeObserver loop|Script error\.|NotAllowedError|AbortError|play\(\)/i.test(msg)) {
          ev.preventDefault();
          return false;
        }
      }, true);
      window.addEventListener("unhandledrejection", function (ev) {
        var r = ev && ev.reason;
        var msg = String((r && (r.message || r.name)) || r || "");
        if (/NotAllowedError|AbortError|play\(\)|ResizeObserver/i.test(msg)) {
          ev.preventDefault();
        }
      });
    } catch (_) {}
  }

  function isPromoActive() {
    if (typeof window.TBP_HAS_INTRO50_OVERRIDE === "function" && window.TBP_HAS_INTRO50_OVERRIDE()) return true;
    return Date.now() < 1797314400000;
  }

  /* 2. Engaged Meta + TikTok + GA4 + Clarity + CAPI ViewContent at 6s, >=20% scroll, or showcase tap */
  var vcFired = false;
  function fireViewContent(src) {
    if (vcFired) return;
    vcFired = true;
    try {
      var pref = window.tbpPreferredCurrency || (typeof window.tbpDetectPreferredCurrency === "function" ? window.tbpDetectPreferredCurrency() : "usd");
      var curr = pref === "mxn" ? "MXN" : "USD";
      var promo = isPromoActive();
      var vcVal = curr === "MXN" ? (promo ? 389 : 779) : (promo ? 19.5 : 39);
      if (window.TBP_TRACK && typeof window.TBP_TRACK.viewContent === "function") {
        window.TBP_TRACK.viewContent("suite", "TheBestPlanner 2027 Complete Suite", vcVal, curr);
      } else {
        var evId = "vc_suite_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10);
        if (typeof window.fbq === "function") {
          window.fbq("track", "ViewContent", {
            content_ids: ["suite"],
            content_name: "TheBestPlanner 2027 Complete Suite",
            content_category: "Digital Planner",
            content_type: "product",
            value: vcVal,
            currency: curr,
            trigger_source: src
          }, { eventID: evId });
        }
        if (window.ttq && typeof window.ttq.track === "function") {
          window.ttq.track("ViewContent", {
            content_id: "suite",
            content_type: "product",
            content_name: "TheBestPlanner 2027 Complete Suite",
            value: vcVal,
            currency: curr
          }, { event_id: evId });
        }
        if (typeof window.gtag === "function") {
          window.gtag("event", "view_item", { item_name: "TheBestPlanner 2027", value: vcVal, currency: curr, trigger_source: src });
        }
      }
      if (typeof window.clarity === "function") {
        window.clarity("event", "engaged_view_content");
        window.clarity("set", "vc_trigger", String(src || "auto"));
      }
    } catch (_) {}
  }
  setTimeout(function () { fireViewContent("time_6s"); }, 6000);
  window.addEventListener("scroll", function () {
    if (vcFired) return;
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if ((window.scrollY / max) >= 0.20) fireViewContent("scroll_20pct");
  }, { passive: true });

  /* Delegated InitiateCheckout & Clarity signal for direct Stripe payment links or checkout buttons */
  document.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest("[data-checkout], a[href*='buy.stripe.com']") : null;
    if (!t) return;
    try {
      var tier = t.getAttribute("data-checkout") || "suite";
      window.clarity?.("event", "open_checkout_modal_" + tier);
      if (t.tagName === "A" && /buy\.stripe\.com/i.test(t.getAttribute("href") || "")) {
        if (!window.__TBP_LAST_IC_TS__ || (Date.now() - window.__TBP_LAST_IC_TS__ > 2500)) {
          window.__TBP_LAST_IC_TS__ = Date.now();
          var promo = isPromoActive();
          var val = promo ? 19.5 : 39;
          if (window.TBP_TRACK && typeof window.TBP_TRACK.initiateCheckout === "function") {
            window.TBP_TRACK.initiateCheckout(tier, "TheBestPlanner 2027 · " + tier, val, "USD");
          } else {
            var evId = "ic_direct_" + tier + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
            window.ttq?.track("InitiateCheckout", {
              content_id: tier,
              content_type: "product",
              content_name: "TheBestPlanner 2027 · " + tier,
              value: val,
              currency: "USD"
            }, { event_id: evId });
          }
          window.clarity?.("event", "direct_stripe_link_checkout");
        }
      }
    } catch (_) {}
  });

  /* 3. Ensure mobile sticky CTA becomes visible early (1.5s) on mobile so non-scrollers still see it */
  function activateStickyBar() {
    var mSticky = document.getElementById("mobileStickyCta");
    if (!mSticky) return;
    setTimeout(function () {
      mSticky.classList.add("visible");
      mSticky.classList.add("show");
      if (window.innerWidth <= 900 && getComputedStyle(mSticky).opacity === "0") {
        mSticky.style.opacity = "1";
        mSticky.style.transform = "translateY(0)";
        mSticky.style.pointerEvents = "auto";
      }
    }, 1500);
  }

  /* 4. Interactive Image Lightbox + Dead-Click Card-to-Button Converter */
  function openZoomLightbox(imgSrc, caption) {
    fireViewContent("image_zoom_lightbox");
    window.clarity?.("event", "image_zoom_lightbox");
    var existing = document.getElementById("tbpCroLightbox");
    if (existing) existing.remove();
    var ov = document.createElement("div");
    ov.id = "tbpCroLightbox";
    ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(13,37,64,0.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;gap:14px;backdrop-filter:blur(8px);";
    var isEnPage = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 || window.location.pathname.indexOf("/en") === 0;
    ov.innerHTML =
      '<button type="button" aria-label="' + (isEnPage ? "Close" : "Cerrar") + '" style="position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:999px;border:1px solid rgba(255,255,255,0.3);background:rgba(255,255,255,0.12);color:#fff;font-size:20px;cursor:pointer;">×</button>' +
      '<img src="' + imgSrc + '" alt="" style="max-width:94vw;max-height:72vh;border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,0.45);object-fit:contain;background:#fff;" />' +
      (caption ? '<div style="color:#E2ECF7;font-size:14px;text-align:center;max-width:560px;">' + caption.replace(/</g, "&lt;") + '</div>' : '') +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">' +
      '  <a href="#precios" id="tbpLbPricing" style="padding:12px 22px;border-radius:999px;background:#FF7A00;color:#FFFFFF;font-weight:800;text-decoration:none;font-size:14px;">' + (isEnPage ? "View Plans &amp; Download →" : "Ver planes y descargar →") + '</a>' +
      '  <button type="button" id="tbpLbClose" style="padding:12px 18px;border-radius:999px;background:rgba(255,255,255,0.14);color:#fff;border:1px solid rgba(255,255,255,0.28);font-weight:600;cursor:pointer;font-size:14px;">' + (isEnPage ? "Keep Exploring" : "Seguir explorando") + '</button>' +
      '</div>';
    document.body.appendChild(ov);
    var close = function () { ov.remove(); };
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    ov.querySelector("button[aria-label]").addEventListener("click", close);
    ov.querySelector("#tbpLbClose").addEventListener("click", close);
    ov.querySelector("#tbpLbPricing").addEventListener("click", function () {
      close();
      var p = document.getElementById("precios");
      if (p) p.scrollIntoView({ behavior: "smooth" });
    });
  }

  function enhanceImagesAndCards() {
    /* Add async decoding & lazy loading below fold (preserving eager slide 0 in #inspectorSlideDeck) */
    document.querySelectorAll("img").forEach(function (img, idx) {
      if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
      if (idx > 2 && !img.getAttribute("loading") && !img.hasAttribute("data-eager")) {
        img.setAttribute("loading", "lazy");
      }
      if (img.dataset.tbpZoomBound || img.closest("a, button, nav, footer, #inspectorSlideDeck")) return;
      var rect = img.getBoundingClientRect();
      if (rect.width >= 120 || img.className.indexOf("preview") !== -1 || img.className.indexOf("mockup") !== -1 || img.className.indexOf("showcase") !== -1) {
        img.dataset.tbpZoomBound = "1";
        img.style.cursor = "zoom-in";
        img.addEventListener("click", function (ev) {
          ev.stopPropagation();
          openZoomLightbox(img.currentSrc || img.src, img.alt || "TheBestPlanner 2027");
        });
      }
    });

    /* Convert static feature/platform/comparison/studio cards into interactive triggers */
    var cards = document.querySelectorAll('[class*="card"], [class*="badge"], [class*="pill"], [class*="edition"], [class*="feature"], [class*="stat"], [class*="compare"], [class*="platform"], [class*="module"], article, figure');
    cards.forEach(function (el) {
      if (el.dataset.tbpCroCard || el.tagName === "BUTTON" || el.tagName === "A") return;
      if (el.closest("a, button, nav, footer, #precios, form, .modal-backdrop")) return;
      if (el.querySelector("a, button, input, select")) return;
      var rect = el.getBoundingClientRect();
      if (rect.width < 44 || rect.height < 24 || rect.height > 620) return;
      el.dataset.tbpCroCard = "1";
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.style.cursor = "pointer";
      el.style.transition = (el.style.transition ? el.style.transition + ", " : "") + "transform 0.15s ease";
      el.addEventListener("click", function () {
        el.style.transform = "scale(0.985)";
        setTimeout(function () { el.style.transform = ""; }, 150);
        fireViewContent("card_tap");
        window.clarity?.("event", "cro_card_tap");
        var txt = (el.textContent || "").toLowerCase();
        if (/personaliz|studio|custom|color|oled|tipograf|logo/.test(txt)) {
          var isEnPath = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 || window.location.pathname.indexOf("/en") === 0;
          window.location.href = isEnPath ? "/estudio.html?lang=en" : "/estudio.html";
          return;
        }
        var img = el.querySelector("img");
        if (img && (img.currentSrc || img.src)) {
          openZoomLightbox(img.currentSrc || img.src, img.alt || (el.textContent || "").trim().slice(0, 90));
          return;
        }
        var p = document.getElementById("precios");
        if (p) p.scrollIntoView({ behavior: "smooth" });
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); }
      });
    });
  }

  function boot() {
    activateStickyBar();
    enhanceImagesAndCards();
    setTimeout(enhanceImagesAndCards, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
