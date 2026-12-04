/* ==========================================================================
   THEBESTPLANNER 2027 — Conversion Pixel & UTM Attribution Bridge
   Meta Pixel ID: 1468937991987776 (Portfolio Improbears · 114970068094918)
   ========================================================================== */
(function () {
  const META_PIXEL_ID = "1468937991987776";
  const TIKTOK_PIXEL_ID = ""; // Set when TikTok Pixel is created

  // 1. Capture & persist UTM attribution parameters for Stripe client_reference_id
  try {
    const sp = new URLSearchParams(window.location.search);
    const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
    const found = {};
    let hasNew = false;
    utmKeys.forEach((k) => {
      const v = sp.get(k);
      if (v) {
        found[k] = v.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);
        hasNew = true;
      }
    });
    if (hasNew) {
      sessionStorage.setItem("tbp_utm", JSON.stringify(found));
    }
  } catch (_) {}

  function getUtmTag() {
    try {
      const raw = sessionStorage.getItem("tbp_utm");
      if (!raw) return "";
      const u = JSON.parse(raw);
      return [u.utm_source, u.utm_campaign, u.utm_content].filter(Boolean).join("-");
    } catch (_) {
      return "";
    }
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

  // 3. TikTok Pixel base loader (auto-activates once TIKTOK_PIXEL_ID is populated)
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

  // 4. Unified tracking API
  const TIER_VALUES = { single: 14, pack3: 24, suite: 29, teams: 99 };

  window.TBP_TRACK = {
    getUtmTag,
    viewContent(tierKey, name) {
      const val = TIER_VALUES[tierKey] || 29;
      if (window.fbq) {
        window.fbq("track", "ViewContent", {
          content_ids: [tierKey],
          content_name: name || tierKey,
          content_type: "product",
          value: val,
          currency: "USD",
        });
      }
      if (window.ttq) {
        window.ttq.track("ViewContent", {
          content_id: tierKey,
          content_name: name || tierKey,
          value: val,
          currency: "USD",
        });
      }
    },
    initiateCheckout(tierKey, name) {
      const val = TIER_VALUES[tierKey] || 29;
      if (window.fbq) {
        window.fbq("track", "InitiateCheckout", {
          content_ids: [tierKey],
          content_name: name || tierKey,
          content_type: "product",
          num_items: 1,
          value: val,
          currency: "USD",
        });
      }
      if (window.ttq) {
        window.ttq.track("InitiateCheckout", {
          content_id: tierKey,
          content_name: name || tierKey,
          value: val,
          currency: "USD",
        });
      }
    },
    purchase(tierKey, valueUsd, orderId) {
      const val = Number(valueUsd) || TIER_VALUES[tierKey] || 29;
      if (window.fbq) {
        window.fbq("track", "Purchase", {
          content_ids: [tierKey || "suite"],
          content_type: "product",
          value: val,
          currency: "USD",
        }, orderId ? { eventID: String(orderId) } : undefined);
      }
      if (window.ttq) {
        window.ttq.track("CompletePayment", {
          content_id: tierKey || "suite",
          value: val,
          currency: "USD",
        });
      }
    },
  };
})();
