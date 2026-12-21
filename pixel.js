/* ==========================================================================
   THEBESTPLANNER 2027 — Unified Conversion Pixel, GA4, Clarity, TikTok & 30d Attribution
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

  var ATTR_KEY = "tbp_attr_v1";
  var ATTR_TTL_MS = 30 * 86400000; // 30 days
  var PROMO_KEY = "tbp_promo_override_v1";
  var PROMO_TTL_MS = 7 * 86400000; // 7 days

  function readCookie(name) {
    try {
      var escName = name.replace(/([.$?*|{}()[\]\\/+^])/g, "\\$1");
      var m = document.cookie.match(new RegExp("(?:^|;\\s*)" + escName + "=([^;]*)"));
      return m ? decodeURIComponent(m[1]) : "";
    } catch (_) {
      return "";
    }
  }

  function cleanParam(val, maxLen) {
    return String(val || "").replace(/[^a-zA-Z0-9_.-]/g, "").slice(0, maxLen || 120);
  }

  function isSocialWebView() {
    try {
      return /Instagram|FBAN|FBAV|FBIOS|FB_IAB|BytedanceWebview|TikTok|musical_ly|Line\/|MicroMessenger/i.test(navigator.userAgent || "");
    } catch (_) {
      return false;
    }
  }

  // 0. Persist ?offer=intro50 or ?promo=launch50 for 7 days in localStorage
  try {
    var spPromo = new URLSearchParams(window.location.search);
    var rawOffer = (spPromo.get("offer") || "").toLowerCase();
    var rawPromo = (spPromo.get("promo") || "").toLowerCase();
    if (rawOffer === "intro50" || rawPromo === "launch50" || rawOffer === "launch50" || rawPromo === "intro50") {
      localStorage.setItem(PROMO_KEY, JSON.stringify({
        code: "intro50",
        saved_at: Date.now(),
        expires_at: Date.now() + PROMO_TTL_MS
      }));
    }
  } catch (_) {}

  window.TBP_HAS_INTRO50_OVERRIDE = function () {
    try {
      var spCheck = new URLSearchParams(window.location.search);
      var o = (spCheck.get("offer") || "").toLowerCase();
      var p = (spCheck.get("promo") || "").toLowerCase();
      if (o === "intro50" || p === "launch50" || o === "launch50" || p === "intro50") return true;
      var raw = localStorage.getItem(PROMO_KEY);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.code === "intro50" && Number(parsed.expires_at) > Date.now()) return true;
      localStorage.removeItem(PROMO_KEY);
    } catch (_) {}
    return false;
  };

  window.TBP_GET_OFFER_CODE = function () {
    return window.TBP_HAS_INTRO50_OVERRIDE() ? "intro50" : "";
  };

  // 1. Capture & persist 30-day attribution (first_touch + last_touch + fbc + _fbp + _ttp)
  var utmObj = {};
  var attrStore = null;
  var nowTs = Date.now();

  try {
    var rawStore = localStorage.getItem(ATTR_KEY);
    if (rawStore) {
      var parsedStore = JSON.parse(rawStore);
      if (parsedStore && Number(parsedStore.expires_at) > nowTs) {
        attrStore = parsedStore;
      } else {
        localStorage.removeItem(ATTR_KEY);
      }
    }
  } catch (_) {}

  try {
    var existingSess = sessionStorage.getItem("tbp_utm");
    if (existingSess) utmObj = JSON.parse(existingSess) || {};
  } catch (_) {}

  try {
    var sp = new URLSearchParams(window.location.search);
    var utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "ttclid"];
    var incoming = {};
    var hasNew = false;

    utmKeys.forEach(function (k) {
      var v = sp.get(k);
      if (v) {
        var maxL = (k === "fbclid" || k === "ttclid" || k === "gclid") ? 240 : 80;
        var cl = cleanParam(v, maxL);
        if (cl) {
          incoming[k] = cl;
          utmObj[k] = cl;
          hasNew = true;
        }
      }
    });

    if (!attrStore) {
      var initTouch = Object.assign({
        ts: nowTs,
        landing_path: window.location.pathname || "/",
        referrer: (document.referrer || "").slice(0, 180)
      }, incoming);
      attrStore = {
        created_at: nowTs,
        updated_at: nowTs,
        expires_at: nowTs + ATTR_TTL_MS,
        first_touch: initTouch,
        last_touch: Object.assign({}, initTouch),
        fbc: "",
        fbp: "",
        ttp: ""
      };
    } else if (hasNew) {
      attrStore.updated_at = nowTs;
      attrStore.expires_at = nowTs + ATTR_TTL_MS;
      attrStore.last_touch = Object.assign({}, attrStore.last_touch || {}, incoming, {
        ts: nowTs,
        landing_path: window.location.pathname || "/"
      });
    }

    // Synthesize fbc (fb.1.<ts>.<fbclid>) when fbclid arrives, or read _fbc cookie
    var cookieFbc = readCookie("_fbc");
    if (incoming.fbclid) {
      attrStore.fbc = "fb.1." + nowTs + "." + incoming.fbclid;
    } else if (cookieFbc) {
      attrStore.fbc = cookieFbc;
    }

    var cookieFbp = readCookie("_fbp");
    if (cookieFbp) attrStore.fbp = cookieFbp;

    var cookieTtp = readCookie("_ttp");
    if (cookieTtp) attrStore.ttp = cookieTtp;

    // Keep utmObj hydrated from last_touch / first_touch
    var mergedTouch = Object.assign({}, attrStore.first_touch || {}, attrStore.last_touch || {}, utmObj);
    utmKeys.forEach(function (k) {
      if (mergedTouch[k]) utmObj[k] = mergedTouch[k];
    });

    localStorage.setItem(ATTR_KEY, JSON.stringify(attrStore));
    sessionStorage.setItem("tbp_utm", JSON.stringify(utmObj));
  } catch (_) {}

  window.TBP_GET_ATTRIBUTION = function () {
    var current = attrStore || {};
    try {
      var saved = localStorage.getItem(ATTR_KEY);
      if (saved) {
        var p = JSON.parse(saved);
        if (p && Number(p.expires_at) > Date.now()) current = p;
      }
    } catch (_) {}

    var liveFbp = readCookie("_fbp") || current.fbp || "";
    var liveFbc = readCookie("_fbc") || current.fbc || "";
    var liveTtp = readCookie("_ttp") || current.ttp || "";
    var ft = current.first_touch || {};
    var lt = current.last_touch || {};

    if (!liveFbc && (lt.fbclid || ft.fbclid)) {
      liveFbc = "fb.1." + (lt.ts || ft.ts || Date.now()) + "." + (lt.fbclid || ft.fbclid);
    }

    // Persist refreshed pixel cookies back into 30d storage if newly populated
    try {
      if (current && current.expires_at && (liveFbp !== current.fbp || liveFbc !== current.fbc || liveTtp !== current.ttp)) {
        current.fbp = liveFbp;
        current.fbc = liveFbc;
        current.ttp = liveTtp;
        localStorage.setItem(ATTR_KEY, JSON.stringify(current));
      }
    } catch (_) {}

    return {
      utm_source: lt.utm_source || ft.utm_source || utmObj.utm_source || "",
      utm_medium: lt.utm_medium || ft.utm_medium || utmObj.utm_medium || "",
      utm_campaign: lt.utm_campaign || ft.utm_campaign || utmObj.utm_campaign || "",
      utm_content: lt.utm_content || ft.utm_content || utmObj.utm_content || "",
      utm_term: lt.utm_term || ft.utm_term || utmObj.utm_term || "",
      fbclid: lt.fbclid || ft.fbclid || utmObj.fbclid || "",
      ttclid: lt.ttclid || ft.ttclid || utmObj.ttclid || "",
      gclid: lt.gclid || ft.gclid || utmObj.gclid || "",
      fbc: liveFbc,
      fbp: liveFbp,
      ttp: liveTtp,
      offer_code: window.TBP_GET_OFFER_CODE(),
      is_webview: isSocialWebView(),
      first_touch: ft,
      last_touch: lt
    };
  };

  function getUtmTag() {
    try {
      var a = window.TBP_GET_ATTRIBUTION();
      return [a.utm_source, a.utm_campaign, a.utm_content].filter(Boolean).join("-");
    } catch (_) {
      return "";
    }
  }

  function getUtmEventParams() {
    var out = {};
    var a = window.TBP_GET_ATTRIBUTION();
    if (a.utm_source) out.ad_source = a.utm_source;
    if (a.utm_medium) out.ad_medium = a.utm_medium;
    if (a.utm_campaign) out.ad_campaign = a.utm_campaign;
    if (a.utm_content) out.ad_content = a.utm_content;
    return out;
  }

  // 2. Meta Pixel base loader (skips if inline <head> bootstrap already initialized window.fbq)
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
      var att = window.TBP_GET_ATTRIBUTION();
      if (att.utm_source) window.clarity("set", "utm_source", att.utm_source);
      if (att.utm_medium) window.clarity("set", "utm_medium", att.utm_medium);
      if (att.utm_campaign) window.clarity("set", "utm_campaign", att.utm_campaign);
      if (att.utm_content) window.clarity("set", "utm_content", att.utm_content);
      if (att.is_webview) window.clarity("set", "in_app_webview", "true");
    }
  } catch (_) {}

  // 5. TikTok Pixel base loader (skips if inline <head> bootstrap already initialized window.ttq)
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
      ttq.instance = function (t) {
        for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
        return e;
      };
      ttq.load = function (e) {
        var i = "https://analytics.tiktok.com/i18n/pixel/events.js";
        ttq._i = ttq._i || {};
        ttq._i[e] = [];
        ttq._i[e]._u = i;
        ttq._t = ttq._t || {};
        ttq._t[e] = +new Date();
        ttq._o = ttq._o || {};
        ttq._o[e] = {};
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

  // 6. Unified tracking API (Meta + GA4 + Clarity + TikTok + Server-Side CAPI backup) with 1:1 deduplication
  var TRACKING_CAPI_URL = "https://thebestbrand-api-studio-production.up.railway.app/api/v1/tracking/event";
  var TIER_VALUES_USD = { single: 17, pack3: 29, suite: 39, suite_upgrade: 11, teams: 99 };
  var TIER_VALUES_MXN = { single: 339, pack3: 579, suite: 779, suite_upgrade: 220, teams: 1979 };

  function resolveValue(tierKey, amount, curr) {
    var num = Number(amount);
    if (!isNaN(num) && num > 0) return num;
    return curr === "MXN" ? (TIER_VALUES_MXN[tierKey] || 299) : (TIER_VALUES_USD[tierKey] || 29);
  }

  function makeEventId(prefix) {
    return String(prefix || "tbp") + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10);
  }

  function afterPaint(fn) {
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(function () { setTimeout(fn, 0); });
    } else {
      setTimeout(fn, 0);
    }
  }

  function getStoredBuyerEmail() {
    try {
      return String(localStorage.getItem("tbp_buyer_email") || "").trim();
    } catch (_) {
      return "";
    }
  }

  function sendServerEvent(eventName, opts) {
    try {
      var o = opts || {};
      var att = window.TBP_GET_ATTRIBUTION ? window.TBP_GET_ATTRIBUTION() : {};
      var evId = String(o.event_id || o.eventId || makeEventId(String(eventName || "ev").toLowerCase()));
      var email = String(o.email || getStoredBuyerEmail() || "").trim();
      var valNum = Number(o.value);
      var payload = {
        brand: "thebestplanner",
        event_name: String(eventName || ""),
        event_id: evId,
        event_source_url: String(o.event_source_url || window.location.href || ""),
        value: !isNaN(valNum) ? valNum : 0,
        currency: String(o.currency || "USD").toUpperCase(),
        email: email,
        fbp: att.fbp || "",
        fbc: att.fbc || "",
        ttp: att.ttp || "",
        ttclid: att.ttclid || "",
        content_ids: Array.isArray(o.content_ids) ? o.content_ids : (o.content_id ? [String(o.content_id)] : []),
        content_name: String(o.content_name || "")
      };
      if (typeof fetch === "function") {
        fetch(TRACKING_CAPI_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(function () {});
      }
      return evId;
    } catch (_) {
      return "";
    }
  }

  window.TBP_TRACK = {
    ids: { ga4: GA4_ID, clarity: CLARITY_ID, metaPixel: META_PIXEL_ID, tiktokPixel: TIKTOK_PIXEL_ID },
    getUtmTag: getUtmTag,
    getAttribution: window.TBP_GET_ATTRIBUTION,
    makeEventId: makeEventId,
    sendServerEvent: sendServerEvent,
    viewContent: function (tierKey, name, value, currency, eventIdOrOpts) {
      var tier = tierKey || "suite";
      var curr = String(currency || "USD").toUpperCase();
      var val = resolveValue(tier, value, curr);
      var opts = typeof eventIdOrOpts === "string" ? { eventId: eventIdOrOpts } : (eventIdOrOpts || {});
      var triggerSrc = String(opts.triggerSource || opts.trigger_source || "");
      // Deduplicate ViewContent per tier within the same page view (prevents CRO boost + modal double-fire)
      window.__TBP_VC_SENT__ = window.__TBP_VC_SENT__ || {};
      if (!opts.force && window.__TBP_VC_SENT__[tier]) return window.__TBP_VC_SENT__[tier];
      var evId = String(opts.eventId || opts.event_id || makeEventId("vc_" + tier));
      window.__TBP_VC_SENT__[tier] = evId;
      var cName = name || tier;
      var emailSnap = opts.email || "";
      afterPaint(function () {
        if (window.fbq) {
          window.fbq("track", "ViewContent", {
            content_ids: [tier],
            content_name: cName,
            content_type: "product",
            value: val,
            currency: curr
          }, { eventID: evId });
        }
        if (typeof window.gtag === "function") {
          window.gtag("event", "view_item", Object.assign({
            currency: curr,
            value: val,
            trigger_source: triggerSrc || "engaged",
            items: [{ item_id: tier, item_name: cName, price: val, quantity: 1 }]
          }, getUtmEventParams()));
        }
        if (typeof window.clarity === "function") {
          window.clarity("event", "view_item_" + tier);
        }
        if (window.ttq && typeof window.ttq.track === "function") {
          window.ttq.track("ViewContent", {
            content_id: tier,
            content_type: "product",
            content_name: cName,
            value: val,
            currency: curr
          }, { event_id: evId });
        }
        sendServerEvent("ViewContent", {
          event_id: evId,
          value: val,
          currency: curr,
          email: emailSnap,
          content_ids: [tier],
          content_name: cName
        });
      });
      return evId;
    },
    initiateCheckout: function (tierKey, name, value, currency, eventIdOrOpts) {
      var tier = tierKey || "suite";
      var curr = String(currency || "USD").toUpperCase();
      var val = resolveValue(tier, value, curr);
      var opts = typeof eventIdOrOpts === "string" ? { eventId: eventIdOrOpts } : (eventIdOrOpts || {});
      var evId = String(opts.eventId || opts.event_id || makeEventId("ic_" + tier));
      var cName = name || tier;
      window.__TBP_LAST_IC_TS__ = Date.now();
      if (window.fbq) {
        window.fbq("track", "InitiateCheckout", {
          content_ids: [tier],
          content_name: cName,
          content_type: "product",
          num_items: 1,
          value: val,
          currency: curr
        }, { eventID: evId });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "begin_checkout", Object.assign({
          currency: curr,
          value: val,
          items: [{ item_id: tier, item_name: cName, price: val, quantity: 1 }]
        }, getUtmEventParams()));
      }
      if (typeof window.clarity === "function") {
        window.clarity("event", "begin_checkout");
        window.clarity("upgrade", "begin_checkout");
      }
      if (window.ttq && typeof window.ttq.track === "function") {
        window.ttq.track("InitiateCheckout", {
          content_id: tier,
          content_type: "product",
          content_name: cName,
          value: val,
          currency: curr
        }, { event_id: evId });
      }
      sendServerEvent("InitiateCheckout", {
        event_id: evId,
        value: val,
        currency: curr,
        email: opts.email || "",
        content_ids: [tier],
        content_name: cName
      });
      return evId;
    },
    purchase: function (planId, amountPaid, orderId, currency) {
      var tier = planId || "suite";
      var curr = String(currency || "USD").toUpperCase();
      var dedupId = String(orderId || "").trim();

      // SessionStorage deduplication lock (prevents reload double-counting & matches Server-Side CAPI event_id)
      if (dedupId) {
        try {
          var lockKey = "tbp_pur_dedup_" + dedupId;
          if (sessionStorage.getItem(lockKey) === "1") return;
          sessionStorage.setItem(lockKey, "1");
        } catch (_) {}
      }

      var val = resolveValue(tier, amountPaid, curr);
      var txId = dedupId || ("tbp_" + Date.now());

      if (window.fbq) {
        window.fbq("track", "Purchase", {
          content_ids: [tier],
          content_name: "TheBestPlanner 2027 · " + tier,
          content_type: "product",
          value: val,
          currency: curr
        }, { eventID: txId });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "purchase", Object.assign({
          transaction_id: txId,
          currency: curr,
          value: val,
          items: [{ item_id: tier, item_name: "TheBestPlanner 2027 · " + tier, price: val, quantity: 1 }]
        }, getUtmEventParams()));
      }
      if (typeof window.clarity === "function") {
        window.clarity("set", "transaction_id", txId);
        window.clarity("event", "purchase");
        window.clarity("upgrade", "purchase_completed");
      }
      if (window.ttq && typeof window.ttq.track === "function") {
        window.ttq.track("CompletePayment", {
          content_id: tier,
          content_type: "product",
          content_name: "TheBestPlanner 2027 · " + tier,
          value: val,
          currency: curr
        }, { event_id: txId });
      }
    }
  };

  // 7. Delegated outbound clicks (Etsy Share & Save, WhatsApp, downloads) & scroll depth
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
      if (window.ttq && typeof window.ttq.track === "function") window.ttq.track("Contact", { content_name: "WhatsApp · TheBestPlanner" });
      if (typeof window.clarity === "function") {
        window.clarity("event", "click_whatsapp");
        window.clarity("upgrade", "whatsapp_click");
      }
    } else if (/\.zip$|\.pdf$|\.xlsx$|\.ics$/i.test(href)) {
      if (typeof window.gtag === "function") window.gtag("event", "file_download", Object.assign({ file_name: href.split("/").pop(), link_label: label }, getUtmEventParams()));
      if (typeof window.clarity === "function") window.clarity("event", "file_download");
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
          if (typeof window.clarity === "function") {
            window.clarity("event", "scroll_depth_" + m);
          }
        }
      });
    }, 250);
  }, { passive: true });
})();
