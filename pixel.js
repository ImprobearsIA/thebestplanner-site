/* ==========================================================================
   THEBESTPLANNER 2027 — Unified Conversion Pixel, GA4, Clarity & UTM Bridge
   Meta Pixel: 1468937991987776 | TikTok Pixel: DCFID33C77U3TBBAG42G | GA4: G-3K358K07YY | Clarity: zo1pabjryt
   Portfolio ImproBears (114970068094918)
   ========================================================================== */
(function () {
  if (typeof window === "undefined" || window.__TBP_PIXEL_INIT__) return;
  window.__TBP_PIXEL_INIT__ = true;

  var META_PIXEL_ID = "1468937991987776";
  var GA4_ID = "G-3K358K07YY";
  var CLARITY_ID = "zo1pabjryt";
  var TIKTOK_PIXEL_ID = "DCFID33C77U3TBBAG42G";

  // 1. Capture & persist UTM attribution parameters for Stripe client_reference_id & Clarity tags
  var utmObj = {};
  try {
    var existing = sessionStorage.getItem("tbp_utm");
    if (existing) utmObj = JSON.parse(existing) || {};
  } catch (_) {}

  try {
    var sp = new URLSearchParams(window.location.search);
    var utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "ttclid"];
    var hasNew = false;
    utmKeys.forEach(function (k) {
      var v = sp.get(k);
      if (v) {
        utmObj[k] = v.replace(/[^a-zA-Z0-9_.-]/g, "").slice(0, 60);
        hasNew = true;
      }
    });
    if (hasNew) {
      sessionStorage.setItem("tbp_utm", JSON.stringify(utmObj));
    }
  } catch (_) {}

  function getUtmTag() {
    try {
      var raw = sessionStorage.getItem("tbp_utm");
      if (!raw) return "";
      var u = JSON.parse(raw);
      return [u.utm_source, u.utm_campaign, u.utm_content].filter(Boolean).join("-");
    } catch (_) {
      return "";
    }
  }

  function getUtmEventParams() {
    var out = {};
    if (utmObj.utm_source) out.ad_source = utmObj.utm_source;
    if (utmObj.utm_medium) out.ad_medium = utmObj.utm_medium;
    if (utmObj.utm_campaign) out.ad_campaign = utmObj.utm_campaign;
    if (utmObj.utm_content) out.ad_content = utmObj.utm_content;
    return out;
  }

  // 2. Meta Pixel base loader
  if (META_PIXEL_ID && !window.fbq) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }

  // 3. Google Analytics 4 base loader
  if (GA4_ID) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID, { send_page_view: true });
    var gs = document.createElement("script");
    gs.async = true;
    gs.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
    var fs = document.getElementsByTagName("script")[0];
    if (fs && fs.parentNode) fs.parentNode.insertBefore(gs, fs);
    else document.head.appendChild(gs);
  }

  // 4. Microsoft Clarity base loader
  if (CLARITY_ID && typeof window.clarity !== "function") {
    (function (c, l, a, r, i, t, y) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
  }

  try {
    if (typeof window.clarity === "function") {
      if (utmObj.utm_source) window.clarity("set", "utm_source", utmObj.utm_source);
      if (utmObj.utm_medium) window.clarity("set", "utm_medium", utmObj.utm_medium);
      if (utmObj.utm_campaign) window.clarity("set", "utm_campaign", utmObj.utm_campaign);
      if (utmObj.utm_content) window.clarity("set", "utm_content", utmObj.utm_content);
    }
  } catch (_) {}

  // 5. TikTok Pixel base loader (auto-activates once TIKTOK_PIXEL_ID is populated)
  if (TIKTOK_PIXEL_ID && !window.ttq) {
    !(function (w, d, t) {
      w.TiktokAnalyticsObject = t;
      var ttq = (w[t] = w[t] || []);
      ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"];
      ttq.setAndDefer = function (t, e) {
        t[e] = function () {
          t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
        };
      };
      for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.load = function (e) {
        var i = "https://analytics.tiktok.com/i18n/pixel/events.js";
        ttq._i = ttq._i || {};
        ttq._i[e] = [];
        ttq._i[e]._u = i;
        ttq._t = ttq._t || {};
        ttq._t[e] = +new Date();
        var o = d.createElement("script");
        o.type = "text/javascript";
        o.async = true;
        o.src = i + "?sdkid=" + e + "&lib=" + t;
        var a = d.getElementsByTagName("script")[0];
        a.parentNode.insertBefore(o, a);
      };
      ttq.load(TIKTOK_PIXEL_ID);
      ttq.page();
    })(window, document, "ttq");
  }

  // 6. Unified tracking API (Meta + GA4 + Clarity + TikTok)
  var TIER_VALUES = { single: 17, pack3: 29, suite: 39, teams: 99 };

  window.TBP_TRACK = {
    ids: { ga4: GA4_ID, clarity: CLARITY_ID, metaPixel: META_PIXEL_ID, tiktokPixel: TIKTOK_PIXEL_ID },
    getUtmTag: getUtmTag,
    viewContent: function (tierKey, name) {
      var val = TIER_VALUES[tierKey] || 29;
      if (window.fbq) {
        window.fbq("track", "ViewContent", {
          content_ids: [tierKey],
          content_name: name || tierKey,
          content_type: "product",
          value: val,
          currency: "USD"
        });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "view_item", Object.assign({
          currency: "USD",
          value: val,
          items: [{ item_id: tierKey, item_name: name || tierKey, price: val, quantity: 1 }]
        }, getUtmEventParams()));
      }
      if (typeof window.clarity === "function") {
        window.clarity("event", "view_item_" + tierKey);
      }
      if (window.ttq) {
        window.ttq.track("ViewContent", {
          content_id: tierKey,
          content_name: name || tierKey,
          value: val,
          currency: "USD"
        });
      }
    },
    initiateCheckout: function (tierKey, name) {
      var val = TIER_VALUES[tierKey] || 29;
      if (window.fbq) {
        window.fbq("track", "InitiateCheckout", {
          content_ids: [tierKey],
          content_name: name || tierKey,
          content_type: "product",
          num_items: 1,
          value: val,
          currency: "USD"
        });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "begin_checkout", Object.assign({
          currency: "USD",
          value: val,
          items: [{ item_id: tierKey, item_name: name || tierKey, price: val, quantity: 1 }]
        }, getUtmEventParams()));
      }
      if (typeof window.clarity === "function") {
        window.clarity("event", "begin_checkout");
        window.clarity("upgrade", "begin_checkout");
      }
      if (window.ttq) {
        window.ttq.track("InitiateCheckout", {
          content_id: tierKey,
          content_name: name || tierKey,
          value: val,
          currency: "USD"
        });
      }
    },
    purchase: function (tierKey, valueUsd, orderId) {
      var val = Number(valueUsd) || TIER_VALUES[tierKey] || 29;
      var tier = tierKey || "suite";
      if (window.fbq) {
        window.fbq("track", "Purchase", {
          content_ids: [tier],
          content_type: "product",
          value: val,
          currency: "USD"
        }, orderId ? { eventID: String(orderId) } : undefined);
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "purchase", Object.assign({
          transaction_id: String(orderId || Date.now()),
          currency: "USD",
          value: val,
          items: [{ item_id: tier, item_name: "TheBestPlanner 2027 · " + tier, price: val, quantity: 1 }]
        }, getUtmEventParams()));
      }
      if (typeof window.clarity === "function") {
        window.clarity("event", "purchase");
        window.clarity("upgrade", "purchase_completed");
      }
      if (window.ttq) {
        window.ttq.track("CompletePayment", {
          content_id: tier,
          value: val,
          currency: "USD"
        });
      }
    }
  };

  // 7. Delegated outbound clicks (Etsy, WhatsApp, downloads) & scroll depth
  document.addEventListener("click", function (e) {
    var link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!link) return;
    var href = (link.getAttribute("href") || "").trim();
    var label = (link.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
    if (/etsy\.com/i.test(href)) {
      if (typeof window.gtag === "function") window.gtag("event", "click_etsy_store", Object.assign({ link_label: label }, getUtmEventParams()));
      if (typeof window.clarity === "function") window.clarity("event", "click_etsy_store");
    } else if (/wa\.me|api\.whatsapp\.com/i.test(href)) {
      if (typeof window.gtag === "function") window.gtag("event", "click_whatsapp", Object.assign({ link_label: label }, getUtmEventParams()));
      if (window.fbq) window.fbq("track", "Contact", { content_name: "WhatsApp · TheBestPlanner" });
      if (typeof window.clarity === "function") window.clarity("upgrade", "whatsapp_click");
    } else if (/\.zip$|\.pdf$|\.xlsx$/i.test(href)) {
      if (typeof window.gtag === "function") window.gtag("event", "file_download", Object.assign({ file_name: href.split("/").pop(), link_label: label }, getUtmEventParams()));
    }
  });

  var scrollFired = {};
  var scrollTimer = null;
  window.addEventListener("scroll", function () {
    if (scrollTimer) return;
    scrollTimer = setTimeout(function () {
      scrollTimer = null;
      var doc = document.documentElement;
      var maxScroll = (doc.scrollHeight || 0) - (window.innerHeight || 0);
      if (maxScroll <= 100) return;
      var pct = Math.min(100, Math.round(((window.scrollY || window.pageYOffset || 0) / maxScroll) * 100));
      [25, 50, 75, 90].forEach(function (m) {
        if (pct >= m && !scrollFired[m]) {
          scrollFired[m] = true;
          if (typeof window.gtag === "function") {
            window.gtag("event", "scroll_depth", Object.assign({ percent_scrolled: m, page_path: window.location.pathname || "/" }, getUtmEventParams()));
          }
        }
      });
    }, 250);
  }, { passive: true });
})();
