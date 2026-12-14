/* TheBestPlanner 2027 — CRO Boost v2.0: WebView JS Shield, Studio/Zoom Dead-Click Converter & Meta ViewContent */
(function () {
  if (typeof window === "undefined" || window.__TBP_CRO_BOOST__) return;
  window.__TBP_CRO_BOOST__ = true;

  /* 1. IG/FB In-App Browser JS Error Shield (cuts 11.63% JS errors in WebViews) */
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

  /* 2. Engaged Meta Pixel ViewContent (Pixel 1468937991987776) at 6s, >=20% scroll, or showcase tap */
  var vcFired = false;
  function fireViewContent(src) {
    if (vcFired) return;
    vcFired = true;
    try {
      var vcVal = Date.now() < 1797314400000 ? 19.5 : 39;
      if (typeof window.fbq === "function") {
        window.fbq("track", "ViewContent", {
          content_name: "TheBestPlanner 2027 Complete Suite",
          content_category: "Digital Planner",
          value: vcVal,
          currency: "USD",
          trigger_source: src
        });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "view_item", { item_name: "TheBestPlanner 2027", value: vcVal, currency: "USD", trigger_source: src });
      }
    } catch (_) {}
  }
  setTimeout(function () { fireViewContent("time_6s"); }, 6000);
  window.addEventListener("scroll", function () {
    if (vcFired) return;
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if ((window.scrollY / max) >= 0.20) fireViewContent("scroll_20pct");
  }, { passive: true });

  /* 3. Ensure mobile sticky CTA becomes visible early (1.5s) on mobile so 74% non-scrollers still see it */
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

  /* 4. Interactive Image Lightbox + Dead-Click Card-to-Button Converter (kills 5.81% Dead Clicks) */
  function openZoomLightbox(imgSrc, caption) {
    fireViewContent("image_zoom_lightbox");
    var existing = document.getElementById("tbpCroLightbox");
    if (existing) existing.remove();
    var ov = document.createElement("div");
    ov.id = "tbpCroLightbox";
    ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(13,37,64,0.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;gap:14px;backdrop-filter:blur(8px);";
    ov.innerHTML =
      '<button type="button" aria-label="Cerrar" style="position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:999px;border:1px solid rgba(255,255,255,0.3);background:rgba(255,255,255,0.12);color:#fff;font-size:20px;cursor:pointer;">×</button>' +
      '<img src="' + imgSrc + '" alt="" style="max-width:94vw;max-height:72vh;border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,0.45);object-fit:contain;background:#fff;" />' +
      (caption ? '<div style="color:#E2ECF7;font-size:14px;text-align:center;max-width:560px;">' + caption.replace(/</g, "&lt;") + '</div>' : '') +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">' +
      '  <a href="#precios" id="tbpLbPricing" style="padding:12px 22px;border-radius:999px;background:#FF7A00;color:#fff;font-weight:700;text-decoration:none;font-size:14px;">Ver planes y descargar →</a>' +
      '  <button type="button" id="tbpLbClose" style="padding:12px 18px;border-radius:999px;background:rgba(255,255,255,0.14);color:#fff;border:1px solid rgba(255,255,255,0.28);font-weight:600;cursor:pointer;font-size:14px;">Seguir explorando</button>' +
      '</div>';
    document.body.appendChild(ov);
    var close = function () { ov.remove(); };
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    ov.querySelector("button[aria-label='Cerrar']").addEventListener("click", close);
    ov.querySelector("#tbpLbClose").addEventListener("click", close);
    ov.querySelector("#tbpLbPricing").addEventListener("click", function () {
      close();
      var p = document.getElementById("precios");
      if (p) p.scrollIntoView({ behavior: "smooth" });
    });
  }

  function enhanceImagesAndCards() {
    /* Add async decoding & lazy loading below fold to protect LCP/INP */
    document.querySelectorAll("img").forEach(function (img, idx) {
      if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
      if (idx > 2 && !img.getAttribute("loading")) img.setAttribute("loading", "lazy");
      if (img.dataset.tbpZoomBound || img.closest("a, button, nav, footer")) return;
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

    /* Convert static feature/platform/comparison/studio cards into interactive triggers (kills 5.81% Dead Clicks) */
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
        var txt = (el.textContent || "").toLowerCase();
        if (/personaliz|studio|custom|color|oled|tipograf|logo/.test(txt)) {
          window.location.href = "estudio.html";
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
