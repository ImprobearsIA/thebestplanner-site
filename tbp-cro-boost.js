/* TheBestPlanner 2027 — CRO Boost v3.2: WebView JS Shield, High-Intent ViewContent (Zero False Positives) & Zero-Thrash Mobile Perf */
(function () {
  if (typeof window === "undefined" || window.__TBP_CRO_BOOST__) return;
  window.__TBP_CRO_BOOST__ = true;

  /* 1. IG/FB/TikTok In-App Browser JS Error Shield (suppresses Android WebView postMessage & autoplay noise) */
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
      var SHIELD_RE = /ResizeObserver loop|Script error\.?|NotAllowedError|AbortError|play\(\)|java object is gone|error invoking postmessage/i;
      window.addEventListener("error", function (ev) {
        var msg = String((ev && (ev.message || (ev.error && ev.error.message))) || "");
        if (SHIELD_RE.test(msg)) {
          ev.preventDefault();
          if (typeof ev.stopImmediatePropagation === "function") ev.stopImmediatePropagation();
          return false;
        }
      }, true);
      window.addEventListener("unhandledrejection", function (ev) {
        var r = ev && ev.reason;
        var msg = String((r && (r.message || r.name)) || r || "");
        if (SHIELD_RE.test(msg)) {
          ev.preventDefault();
          if (typeof ev.stopImmediatePropagation === "function") ev.stopImmediatePropagation();
        }
      }, true);
    } catch (_) {}
  }

  function isPromoActive() {
    if (typeof window.TBP_HAS_INTRO50_OVERRIDE === "function" && window.TBP_HAS_INTRO50_OVERRIDE()) return true;
    return Date.now() < (window.TBP_PROMO_END_MS || 0);
  }

  function afterPaint(fn) {
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(function () { setTimeout(fn, 0); });
    } else {
      setTimeout(fn, 0);
    }
  }

  /* 2. HIGH-INTENT ONLY ViewContent (Meta + TikTok + GA4 + Clarity + CAPI)
        NO passive timer auto-fire! Requires genuine buying signal:
        (a) Scroll >= 25% AND >= 8s visible dwell, OR
        (b) Pricing section (#precios) visible for >= 1.2s, OR
        (c) Active product tap (lightbox zoom, interactive card, platform chip, or checkout CTA) */
  var vcFired = false;
  var pageStartTs = Date.now();
  var reachedScroll25 = false;
  var scrollCheckScheduled = false;

  function fireViewContent(src) {
    if (vcFired) return;
    if (document.visibilityState === "hidden") return;
    vcFired = true;
    try {
      var pref = window.tbpPreferredCurrency || (typeof window.tbpDetectPreferredCurrency === "function" ? window.tbpDetectPreferredCurrency() : "usd");
      var curr = pref === "mxn" ? "MXN" : "USD";
      var promo = isPromoActive();
      var x90 = Date.now() < (Number(window.TBP_XMAS90_END_MS) || 0);
      var vcVal = curr === "MXN" ? (x90 ? 79 : (promo ? 299 : 779)) : (x90 ? 3.9 : (promo ? 14.9 : 39));
      if (window.TBP_TRACK && typeof window.TBP_TRACK.viewContent === "function") {
        window.TBP_TRACK.viewContent("suite", "TheBestPlanner 2027 Complete Suite", vcVal, curr, { triggerSource: src });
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
        window.clarity("set", "vc_trigger", String(src || "engaged"));
      }
    } catch (_) {}
  }

  function tryScrollEngagedVC() {
    if (vcFired || !reachedScroll25) return;
    var elapsed = Date.now() - pageStartTs;
    if (elapsed >= 8000) {
      fireViewContent("scroll_25_dwell_8s");
    } else {
      setTimeout(function () {
        if (!vcFired && reachedScroll25 && document.visibilityState !== "hidden") {
          fireViewContent("scroll_25_dwell_8s");
        }
      }, 8000 - elapsed);
    }
  }

  window.addEventListener("scroll", function () {
    if (vcFired || reachedScroll25 || scrollCheckScheduled) return;
    scrollCheckScheduled = true;
    requestAnimationFrame(function () {
      scrollCheckScheduled = false;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if ((window.scrollY / max) >= 0.25) {
        reachedScroll25 = true;
        tryScrollEngagedVC();
      }
    });
  }, { passive: true });

  function observePricingSection() {
    var preciosEl = document.getElementById("precios");
    if (!preciosEl || typeof IntersectionObserver !== "function") return;
    var stayTimer = null;
    var pio = new IntersectionObserver(function (entries) {
      if (vcFired) { pio.disconnect(); return; }
      var visible = entries.some(function (en) { return en.isIntersecting; });
      if (visible && !stayTimer) {
        stayTimer = setTimeout(function () {
          stayTimer = null;
          if (!vcFired && document.visibilityState !== "hidden") {
            fireViewContent("pricing_section_viewed");
            pio.disconnect();
          }
        }, 1200);
      } else if (!visible && stayTimer) {
        clearTimeout(stayTimer);
        stayTimer = null;
      }
    }, { threshold: 0.20 });
    pio.observe(preciosEl);
  }

  /* Delegated InitiateCheckout & Clarity signal for direct Stripe payment links or checkout buttons */
  document.addEventListener("click", function (ev) {
    var chip = ev.target && ev.target.closest ? ev.target.closest("[data-jump-edition], [data-jump-target], .edition-pill, .cover-btn") : null;
    if (chip && !vcFired) afterPaint(function () { fireViewContent("product_explorer_tap"); });

    var t = ev.target && ev.target.closest ? ev.target.closest("[data-checkout], a[href*='buy.stripe.com']") : null;
    if (!t) return;
    try {
      var tier = t.getAttribute("data-checkout") || "suite";
      if (t.tagName === "A" && /buy\.stripe\.com/i.test(t.getAttribute("href") || "")) {
        window.clarity?.("event", "open_checkout_modal_" + tier);
        if (!window.__TBP_LAST_IC_TS__ || (Date.now() - window.__TBP_LAST_IC_TS__ > 2500)) {
          window.__TBP_LAST_IC_TS__ = Date.now();
          var pref = window.tbpPreferredCurrency || "usd";
          var curr = pref === "mxn" ? "MXN" : "USD";
          var promo = isPromoActive();
          var x90 = Date.now() < (Number(window.TBP_XMAS90_END_MS) || 0);
          var val = curr === "MXN" ? (x90 ? 79 : (promo ? 299 : 779)) : (x90 ? 3.9 : (promo ? 14.9 : 39));
          if (window.TBP_TRACK && typeof window.TBP_TRACK.initiateCheckout === "function") {
            window.TBP_TRACK.initiateCheckout(tier, "TheBestPlanner 2027 · " + tier, val, curr);
          } else {
            var evId = "ic_direct_" + tier + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
            window.ttq?.track("InitiateCheckout", {
              content_id: tier,
              content_type: "product",
              content_name: "TheBestPlanner 2027 · " + tier,
              value: val,
              currency: curr
            }, { event_id: evId });
          }
          window.clarity?.("event", "direct_stripe_link_checkout");
        }
      } else {
        afterPaint(function () { window.clarity?.("event", "open_checkout_modal_" + tier); });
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
    afterPaint(function () {
      fireViewContent("image_zoom_lightbox");
      window.clarity?.("event", "image_zoom_lightbox");
    });
    var existing = document.getElementById("tbpCroLightbox");
    if (existing) existing.remove();
    var ov = document.createElement("div");
    ov.id = "tbpCroLightbox";
    var blurCss = window.innerWidth <= 768 ? "" : "backdrop-filter:blur(8px);";
    ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(13,37,64,0.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;gap:14px;" + blurCss;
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
    /* Pass 1 (READ ONLY — zero layout thrashing): collect eligible images & cards */
    var imgs = Array.prototype.slice.call(document.querySelectorAll("img"));
    var zoomableImgs = [];
    imgs.forEach(function (img, idx) {
      if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
      if (idx > 2 && !img.getAttribute("loading") && !img.hasAttribute("data-eager")) {
        img.setAttribute("loading", "lazy");
      }
      if (img.dataset.tbpZoomBound || img.closest("a, button, nav, footer, #inspectorSlideDeck")) return;
      var cls = String(img.className || "");
      var isPreview = /preview|mockup|showcase|slide|gallery/i.test(cls) || (img.naturalWidth || img.width || 0) >= 120;
      if (isPreview) zoomableImgs.push(img);
    });

    /* Pass 2 (WRITE ONLY): bind zoom listeners without interleaving getBoundingClientRect */
    zoomableImgs.forEach(function (img) {
      img.dataset.tbpZoomBound = "1";
      img.style.cursor = "zoom-in";
      img.addEventListener("click", function (ev) {
        ev.stopPropagation();
        openZoomLightbox(img.currentSrc || img.src, img.alt || "TheBestPlanner 2027");
      });
    });

    /* Narrow selector for showcase/feature cards only — avoids scanning hundreds of tiny badges/pills */
    var candidateCards = Array.prototype.slice.call(
      document.querySelectorAll("article, figure, .edition-card, .feature-card, .platform-card, .module-card, .compare-card")
    );
    var eligibleCards = candidateCards.filter(function (el) {
      if (el.dataset.tbpCroCard || el.tagName === "BUTTON" || el.tagName === "A") return false;
      if (el.closest("a, button, nav, footer, #precios, form, .modal-backdrop")) return false;
      if (el.querySelector("a, button, input, select")) return false;
      return true;
    });

    eligibleCards.forEach(function (el) {
      el.dataset.tbpCroCard = "1";
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.style.cursor = "pointer";
      el.addEventListener("click", function () {
        var txt = (el.textContent || "").toLowerCase();
        if (/personaliz|studio|custom|oled|tipograf|logo/.test(txt)) {
          fireViewContent("card_tap");
          window.clarity?.("event", "cro_card_tap");
          var isEnPath = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 || window.location.pathname.indexOf("/en") === 0;
          var _q = (window.location.search || "").replace(/^\?/, "").replace(/(^|&)lang=[^&]*/g, "").replace(/^&/, "");
          var _base = isEnPath ? "/estudio.html?lang=en" : "/estudio.html";
          window.location.href = _base + (_q ? (isEnPath ? "&" : "?") + _q : "") + window.location.hash;
          return;
        }
        afterPaint(function () {
          fireViewContent("card_tap");
          window.clarity?.("event", "cro_card_tap");
        });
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
    observePricingSection();
    var scheduleEnhance = typeof window.requestIdleCallback === "function"
      ? function (fn) { window.requestIdleCallback(fn, { timeout: 1200 }); }
      : function (fn) { setTimeout(fn, 450); };
    scheduleEnhance(enhanceImagesAndCards);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
