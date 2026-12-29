/* ==========================================================================
   THEBESTPLANNER 2027 — Interactive 6-Language Executive Storefront Engine
   ========================================================================== */

/* Fin INTERNO de la promo (no se muestra): ver /promo-config.js (única fuente). */
const TBP_LAUNCH50_END_MS = Number(window.TBP_PROMO_END_MS) || 0;
const TBP_XMAS90_END_MS = Number(window.TBP_XMAS90_END_MS) || 0;
function isXmas90Active() {
  return Date.now() < TBP_XMAS90_END_MS;
}
(function persistOfferParam() {
  try {
    const sp = new URLSearchParams(window.location.search || "");
    const ofr = (sp.get("offer") || sp.get("promo") || "").toLowerCase();
    if (ofr === "intro50" || ofr === "launch50" || ofr === "founders60" || ofr === "intro60") {
      localStorage.setItem("tbp_offer_override_exp", String(Date.now() + 7 * 86400000));
    }
  } catch (_) {}
})();
function isLaunch50Active() {
  try {
    const exp = Number(localStorage.getItem("tbp_offer_override_exp") || 0);
    if (exp > Date.now()) return true;
  } catch (_) {}
  return Date.now() < TBP_LAUNCH50_END_MS;
}
function tbpIsEnRoute() {
  try {
    return /^\/en(\/|$)/i.test(window.location.pathname || "");
  } catch (_) {
    return false;
  }
}
function tbpDetectPreferredCurrency() {
  try {
    const sp = new URLSearchParams(window.location.search || "");
    const qCurr = (sp.get("currency") || "").toLowerCase();
    const storeKey = tbpIsEnRoute() ? "tbp_pref_currency_en" : "tbp_pref_currency";
    if (qCurr === "mxn" || qCurr === "usd") {
      localStorage.setItem(storeKey, qCurr);
      return qCurr;
    }
    const saved = localStorage.getItem(storeKey);
    if (saved === "mxn" || saved === "usd") return saved;
    if (tbpIsEnRoute()) return "usd"; // /en/ muestra USD salvo elección explícita (selector)
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").toLowerCase();
    const isMxTz = /mexico|monterrey|cancun|tijuana|merida|chihuahua|mazatlan|hermosillo|matamoros|ojinaga|bahia_banderas|ciudad_juarez/.test(tz);
    const navLangs = [navigator.language || "", ...(navigator.languages || [])].map((x) => String(x || "").toLowerCase());
    const hasMxLocale = navLangs.some((l) => l.endsWith("-mx") || l === "es-mx");
    if (isMxTz || hasMxLocale) return "mxn";
    if (tbpIsEnRoute()) return "usd";
    const navLang = (navigator.language || "").toLowerCase();
    const tzOff = new Date().getTimezoneOffset();
    if (navLang.startsWith("es") && (tzOff === 360 || tzOff === 420) && !/chicago|winnipeg|regina|guatemala|costa_rica|el_salvador|tegucigalpa|managua|belize|bogota|lima|quito|panama|new_york|toronto/.test(tz)) return "mxn";
    const utmBlob = `${sp.get("utm_campaign") || ""} ${sp.get("utm_content") || ""}`.toLowerCase();
    if (/(?:^|[_\-\s])mx(?:$|[_\-\s])|mexico/.test(utmBlob)) return "mxn";
  } catch (_) {}
  return "usd";
}
window.tbpPreferredCurrency = tbpDetectPreferredCurrency();
function tbpHasExplicitCurrency() {
  try {
    const sp = new URLSearchParams(window.location.search || "");
    const q = (sp.get("currency") || "").toLowerCase();
    if (q === "mxn" || q === "usd") return true;
    const v = localStorage.getItem(tbpIsEnRoute() ? "tbp_pref_currency_en" : "tbp_pref_currency");
    return v === "mxn" || v === "usd";
  } catch (_) { return false; }
}

function getTbpPriceCatalog(curr, l50) {
  const isMxn = curr === "mxn";
  const x90 = isXmas90Active();
  if (isMxn) {
    if (x90) {
      return {
        code: "MXN",
        single: { num: 39, now: "$39", full: "$39 MXN", was: "$339 MXN", wasShort: "$339" },
        pack3:  { num: 59, now: "$59", full: "$59 MXN", was: "$579 MXN", wasShort: "$579" },
        suite:  { num: 79, now: "$79", full: "$79 MXN", was: "$779 MXN", wasShort: "$779" },
        teams:  { num: 199, now: "$199", full: "$199 MXN", was: "$1,979 MXN", wasShort: "$1,979" },
      };
    }
    return {
      code: "MXN",
      single: { num: l50 ? 149 : 339, now: l50 ? "$149" : "$339", full: l50 ? "$149 MXN" : "$339 MXN", was: l50 ? "$339 MXN" : "", wasShort: "$339" },
      pack3:  { num: l50 ? 229 : 579, now: l50 ? "$229" : "$579", full: l50 ? "$229 MXN" : "$579 MXN", was: l50 ? "$579 MXN" : "", wasShort: "$579" },
      suite:  { num: l50 ? 299 : 779, now: l50 ? "$299" : "$779", full: l50 ? "$299 MXN" : "$779 MXN", was: l50 ? "$779 MXN" : "", wasShort: "$779" },
      teams:  { num: l50 ? 789 : 1979, now: l50 ? "$789" : "$1,979", full: l50 ? "$789 MXN" : "$1,979 MXN", was: l50 ? "$1,979 MXN" : "", wasShort: "$1,979" },
    };
  }
  if (x90) {
    return {
      code: "USD",
      single: { num: 1.9, now: "$1.90", full: "$1.90 USD", was: "$17 USD", wasShort: "$17" },
      pack3:  { num: 2.9, now: "$2.90", full: "$2.90 USD", was: "$29 USD", wasShort: "$29" },
      suite:  { num: 3.9, now: "$3.90", full: "$3.90 USD", was: "$39 USD", wasShort: "$39" },
      teams:  { num: 9.9, now: "$9.90", full: "$9.90 USD", was: "$99 USD", wasShort: "$99" },
    };
  }
  return {
    code: "USD",
    single: { num: l50 ? 7.5 : 17, now: l50 ? "$7.50" : "$17", full: l50 ? "$7.50 USD" : "$17 USD", was: l50 ? "$17 USD" : "", wasShort: "$17" },
    pack3:  { num: l50 ? 11.9 : 29, now: l50 ? "$11.90" : "$29", full: l50 ? "$11.90 USD" : "$29 USD", was: l50 ? "$29 USD" : "", wasShort: "$29" },
    suite:  { num: l50 ? 14.9 : 39, now: l50 ? "$14.90" : "$39", full: l50 ? "$14.90 USD" : "$39 USD", was: l50 ? "$39 USD" : "", wasShort: "$39" },
    teams:  { num: l50 ? 39 : 99, now: l50 ? "$39" : "$99", full: l50 ? "$39 USD" : "$99 USD", was: l50 ? "$99 USD" : "", wasShort: "$99" },
  };
}

function formatTbpMoney(amount, curr) {
  const n = Number(amount) || 0;
  if (curr === "mxn") {
    return "$" + Math.round(n).toLocaleString("en-US") + " MXN";
  }
  return "$" + (Number.isInteger(n) ? String(n) : n.toFixed(2)) + " USD";
}

/* 6-language copy for every price-bearing control (ES/EN/DE/PT/FR/IT). Placeholders are filled in syncDisplayedPrices. */
const TBP_PRICE_I18N = {
  es: { p1: "1 Plataforma", p3: "Pack 3", suiteL: "★ Suite 5 + 2028", suiteN: "★ Suite 5 + 2028 Gratis", plansL: "60% OFF desde {a} ↓", plansN: "Planes desde {a} ↓", buyL: "Suite 60% OFF · {a} →", buyN: "Suite 2027+28 · {a} →",
    badge: "FUNDADORES · -60%", copy: "Edición Fundadores 2027 (precio de lanzamiento): Suite 5 + 2028 {was} {now} · Individual {sw} {sn}", cta: "Aprovechar -60% →",
    heroL: "Obtener Suite 2027 — {a}", heroN: "Obtener Suite 2027 — {a}",
    t1L: "Elegir 1 Plataforma — {a}", t2L: "Armar Pack de 3 — {a}", t3L: "Obtener Todo + 2028 Gratis — {a}", t1N: "Elegir 1 Plataforma — {a}", t2N: "Armar mi Pack de 3 — {a}", t3N: "Obtener Todo + Regalo 2028 — {a}",
    teamsL: "¿Equipas a tu empresa? Todo Incluido 2027 + 2028 para 10 líderes — {was} {now} (factura disponible)", teamsN: "¿Equipas a tu empresa? Todo Incluido 2027 + 2028 para 10 líderes — {now} (factura disponible)" },
  en: { p1: "1 Platform", p3: "3-Pack", suiteL: "★ All-5 + Free 2028", suiteN: "★ All-5 Suite + Free 2028", plansL: "60% OFF from {a} ↓", plansN: "Plans from {a} ↓", buyL: "All-5 Suite 60% OFF · {a} →", buyN: "All-5 Suite · {a} →",
    badge: "FOUNDERS · -60%", copy: "2027 Founders Edition (launch price): All-5 Suite + Free 2028 {was} {now} · Single {sw} {sn}", cta: "Claim 60% OFF →",
    heroL: "Get the All-5 Suite — {a}", heroN: "Get the Full 2027 Suite — {a}",
    t1L: "Pick 1 Platform — {a}", t2L: "Build 3-Pack — {a}", t3L: "Get All-5 + Free 2028 — {a}", t1N: "Pick 1 Platform — {a}", t2N: "Build My Pack of 3 — {a}", t3N: "Get All-In + Free 2028 — {a}",
    teamsL: "Equipping your team? All-In-One 2027 + 2028 for 10 leaders — {was} {now} (invoice available)", teamsN: "Equipping your team? All-In 2027 + 2028 for 10 leaders — {now} (invoice available)" },
  de: { p1: "1 Plattform", p3: "3er-Pack", suiteL: "★ Alle 5 + 2028 gratis", suiteN: "★ Alle 5 + 2028 gratis", plansL: "-60 % ab {a} ↓", plansN: "Pläne ab {a} ↓", buyL: "Komplett-Suite -60 % · {a} →", buyN: "Komplett-Suite · {a} →",
    badge: "GRÜNDER · -60 %", copy: "Gründer-Edition 2027 (Startpreis): Komplett-Suite + 2028 gratis {was} {now} · Einzeln {sw} {sn}", cta: "-60 % sichern →",
    heroL: "Komplett-Suite 2027 holen — {a}", heroN: "Komplett-Suite 2027 holen — {a}",
    t1L: "1 Plattform wählen — {a}", t2L: "3er-Pack bauen — {a}", t3L: "Alles + 2028 gratis — {a}", t1N: "1 Plattform wählen — {a}", t2N: "3er-Pack bauen — {a}", t3N: "Alles + 2028 gratis — {a}",
    teamsL: "Für Ihr Team? Alles inklusive 2027 + 2028 für 10 Führungskräfte — {was} {now} (Rechnung verfügbar)", teamsN: "Für Ihr Team? Alles inklusive 2027 + 2028 für 10 Führungskräfte — {now} (Rechnung verfügbar)" },
  pt: { p1: "1 Plataforma", p3: "Pack 3", suiteL: "★ Suíte 5 + 2028", suiteN: "★ Suíte 5 + 2028 grátis", plansL: "60% OFF a partir de {a} ↓", plansN: "Planos a partir de {a} ↓", buyL: "Suíte 60% OFF · {a} →", buyN: "Suíte 2027+28 · {a} →",
    badge: "FUNDADORES · -60%", copy: "Edição Fundadores 2027 (preço de lançamento): Suíte 5 + 2028 {was} {now} · Individual {sw} {sn}", cta: "Aproveitar -60% →",
    heroL: "Obter a Suíte 2027 — {a}", heroN: "Obter a Suíte 2027 — {a}",
    t1L: "Escolher 1 Plataforma — {a}", t2L: "Montar Pack de 3 — {a}", t3L: "Obter Tudo + 2028 grátis — {a}", t1N: "Escolher 1 Plataforma — {a}", t2N: "Montar meu Pack de 3 — {a}", t3N: "Obter Tudo + 2028 grátis — {a}",
    teamsL: "Equipando sua empresa? Tudo Incluído 2027 + 2028 para 10 líderes — {was} {now} (nota fiscal disponível)", teamsN: "Equipando sua empresa? Tudo Incluído 2027 + 2028 para 10 líderes — {now} (nota fiscal disponível)" },
  fr: { p1: "1 Plateforme", p3: "Pack 3", suiteL: "★ Suite 5 + 2028", suiteN: "★ Suite 5 + 2028 offert", plansL: "-60 % dès {a} ↓", plansN: "Offres dès {a} ↓", buyL: "Suite -60 % · {a} →", buyN: "Suite 2027+28 · {a} →",
    badge: "FONDATEURS · -60 %", copy: "Édition Fondateurs 2027 (prix de lancement) : Suite 5 + 2028 {was} {now} · Individuel {sw} {sn}", cta: "Profiter de -60 % →",
    heroL: "Obtenir la Suite 2027 — {a}", heroN: "Obtenir la Suite 2027 — {a}",
    t1L: "Choisir 1 Plateforme — {a}", t2L: "Composer mon Pack de 3 — {a}", t3L: "Tout obtenir + 2028 offert — {a}", t1N: "Choisir 1 Plateforme — {a}", t2N: "Composer mon Pack de 3 — {a}", t3N: "Tout obtenir + 2028 offert — {a}",
    teamsL: "Vous équipez votre entreprise ? Tout Inclus 2027 + 2028 pour 10 leaders — {was} {now} (facture disponible)", teamsN: "Vous équipez votre entreprise ? Tout Inclus 2027 + 2028 pour 10 leaders — {now} (facture disponible)" },
  it: { p1: "1 Piattaforma", p3: "Pack 3", suiteL: "★ Suite 5 + 2028", suiteN: "★ Suite 5 + 2028 gratis", plansL: "-60% da {a} ↓", plansN: "Piani da {a} ↓", buyL: "Suite -60% · {a} →", buyN: "Suite 2027+28 · {a} →",
    badge: "FONDATORI · -60%", copy: "Edizione Fondatori 2027 (prezzo di lancio): Suite 5 + 2028 {was} {now} · Singola {sw} {sn}", cta: "Approfitta del -60% →",
    heroL: "Ottieni la Suite 2027 — {a}", heroN: "Ottieni la Suite 2027 — {a}",
    t1L: "Scegli 1 Piattaforma — {a}", t2L: "Crea il Pack da 3 — {a}", t3L: "Ottieni Tutto + 2028 gratis — {a}", t1N: "Scegli 1 Piattaforma — {a}", t2N: "Crea il mio Pack da 3 — {a}", t3N: "Ottieni Tutto + 2028 gratis — {a}",
    teamsL: "Equipaggi la tua azienda? Tutto Incluso 2027 + 2028 per 10 leader — {was} {now} (fattura disponibile)", teamsN: "Equipaggi la tua azienda? Tutto Incluso 2027 + 2028 per 10 leader — {now} (fattura disponibile)" },
};

function syncDisplayedPrices(langOverride) {
  const c = window.tbpPreferredCurrency === "mxn" ? "mxn" : "usd";
  const isMxn = c === "mxn";
  const l50 = isLaunch50Active();
  const x90 = isXmas90Active();
  const lang = langOverride || (typeof currentLang === "string" ? currentLang : "es");
  const baseT = TBP_PRICE_I18N[lang] || TBP_PRICE_I18N.en;
  const x90Map = {
    es: { plansL: "✨ 90% OFF desde {a} ↓", buyL: "✨ Suite -90% · {a} →", badge: "✨ ESPECIAL · -90%", copy: "Edición Especial 2027: Suite 5 + 2028 {was} {now} · Individual {sw} {sn}", cta: "Aprovechar -90% →" },
    en: { plansL: "✨ 90% OFF from {a} ↓", buyL: "✨ Suite 90% OFF · {a} →", badge: "✨ SPECIAL · -90%", copy: "2027 Special Offer: All-5 Suite + Free 2028 {was} {now} · Single {sw} {sn}", cta: "Claim 90% OFF →" },
    de: { plansL: "✨ -90 % ab {a} ↓", buyL: "✨ Suite -90 % · {a} →", badge: "✨ SPECIAL · -90 %", copy: "Sonderaktion 2027: Komplett-Suite + 2028 gratis {was} {now} · Einzeln {sw} {sn}", cta: "-90 % sichern →" },
    pt: { plansL: "✨ 90% OFF desde {a} ↓", buyL: "✨ Suíte -90% · {a} →", badge: "✨ ESPECIAL · -90%", copy: "Edição Especial 2027: Suíte 5 + 2028 {was} {now} · Individual {sw} {sn}", cta: "Aproveitar -90% →" },
    fr: { plansL: "✨ -90 % dès {a} ↓", buyL: "✨ Suite -90 % · {a} →", badge: "✨ SPÉCIAL · -90 %", copy: "Offre Spéciale 2027 : Suite 5 + 2028 {was} {now} · Individuel {sw} {sn}", cta: "Profiter de -90 % →" },
    it: { plansL: "✨ -90% da {a} ↓", buyL: "✨ Suite -90% · {a} →", badge: "✨ SPECIALE · -90%", copy: "Offerta Speciale 2027: Suite 5 + 2028 {was} {now} · Singola {sw} {sn}", cta: "Approfitta del -90% →" },
  };
  const T = x90 ? { ...baseT, ...(x90Map[lang] || x90Map.en) } : baseT;
  const p = getTbpPriceCatalog(c, l50);
  const setH = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const fill = (tpl, o) => String(tpl).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] !== undefined ? o[k] : ""));

  const tierMap = {
    single: p.single.full,
    pack3: p.pack3.full,
    suite: p.suite.full,
    teams: p.teams.full,
  };
  document.querySelectorAll("[data-tbp-price-tier]").forEach((el) => {
    const tk = el.getAttribute("data-tbp-price-tier");
    if (tierMap[tk]) el.textContent = tierMap[tk];
  });
  document.querySelectorAll("[data-tbp-curr-pill]").forEach((btn) => {
    const active = btn.getAttribute("data-tbp-curr-pill") === c;
    btn.classList.toggle("active", active);
    btn.style.background = active ? "#0D2540" : "transparent";
    btn.style.color = active ? "#FFFFFF" : "#0D2540";
  });

  const tag = isMxn ? " MXN" : "";
  const qp = (label, tier) => (l50 ? `${label} · <s>${tier.wasShort}</s> <strong>${tier.now}${tag}</strong>` : `${label} · <strong>${tier.now}${tag}</strong>`);
  setH("qpSingle", qp(T.p1, p.single));
  setH("qpPack3", qp(T.p3, p.pack3));
  setH("qpSuite", qp(l50 ? T.suiteL : T.suiteN, p.suite));

  const from = p.single.now + tag;
  const suiteNow = p.suite.now + tag;
  setT("mscPlansBtn", fill(l50 ? T.plansL : T.plansN, { a: from }));
  setT("mscBuyBtn", fill(l50 ? T.buyL : T.buyN, { a: suiteNow }));

  const l50Bar = document.getElementById("tbpLaunch50Bar");
  if (l50Bar) {
    l50Bar.style.display = l50 ? "flex" : "none";
    if (l50) {
      setT("tbpL50Badge", T.badge);
      setH("tbpL50Copy", fill(T.copy, {
        was: `<s>${p.suite.wasShort}</s>`, now: `<strong>${p.suite.full}</strong>`,
        sw: `<s>${p.single.wasShort}</s>`, sn: `<strong>${p.single.now}${tag}</strong>`,
      }));
      setT("tbpL50Cta", T.cta);
    }
  }

  setT("heroPrimaryCta", fill(l50 ? T.heroL : T.heroN, { a: p.suite.full }));

  ["t1PriceNow", "t2PriceNow", "t3PriceNow"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("is-mxn", isMxn);
  });
  setT("t1PriceNow", isMxn ? p.single.full : p.single.now);
  setT("t1PriceWas", p.single.was);
  setT("t2PriceNow", isMxn ? p.pack3.full : p.pack3.now);
  setT("t2PriceWas", p.pack3.was);
  setT("t3PriceNow", isMxn ? p.suite.full : p.suite.now);
  setT("t3PriceWas", p.suite.was);

  setT("t1Btn", fill(l50 ? T.t1L : T.t1N, { a: p.single.full }));
  setT("t2Btn", fill(l50 ? T.t2L : T.t2N, { a: p.pack3.full }));
  setT("t3Btn", fill(l50 ? T.t3L : T.t3N, { a: p.suite.full }));
  setH("teamsTitleEl", fill(l50 ? T.teamsL : T.teamsN, { was: `<s>${p.teams.wasShort}</s>`, now: `<strong>${p.teams.full}</strong>` }));

  // Dynamic "just +X more than Pack of 3" (replaces hardcoded "$10")
  const diffTxt = "+" + formatTbpMoney(p.suite.num - p.pack3.num, c);
  document.querySelectorAll('[data-i18n="t3_s"]').forEach((el) => {
    const tpl = (getDict().t3_s || "");
    if (tpl) el.textContent = tpl.replace("{diff}", diffTxt);
  });
}

window.tbpSetPreferredCurrency = function (curr, persist = true) {
  const c = curr === "mxn" ? "mxn" : "usd";
  window.tbpPreferredCurrency = c;
  syncDisplayedPrices();
  if (persist) {
    setTimeout(() => {
      try {
        const storeKey = tbpIsEnRoute() ? "tbp_pref_currency_en" : "tbp_pref_currency";
        localStorage.setItem(storeKey, c);
      } catch (_) {}
      try { if (typeof window.clarity === "function") window.clarity("event", "tbp_currency_" + c); } catch (_) {}
    }, 0);
  }
};

const CHECKOUT_LINKS = {
  single: {
    price: "$17 USD",
    priceMxn: "$339 MXN",
    priceL50: "$7.50 USD",
    priceMxnL50: "$149 MXN",
    maxPick: 1,
    defaultPick: ["ipad"],
    titleEs: "Edición Individual 2027 V2 (Elige 1 Plataforma)",
    titleEn: "Single Edition 2027 V2 (Pick 1 Platform)",
    stripePaymentLink: "https://buy.stripe.com/3cI6oH17Ba9vfk3eDra7C00",
    etsyUrl: "https://improbearsai.etsy.com",
  },
  pack3: {
    price: "$29 USD",
    priceMxn: "$579 MXN",
    priceL50: "$11.90 USD",
    priceMxnL50: "$229 MXN",
    maxPick: 3,
    defaultPick: ["ipad", "notion", "m365"],
    titleEs: "Pack de 3 a tu Medida V2 (Ahorras 43%)",
    titleEn: "Custom Pack of 3 V2 (Save 43%)",
    stripePaymentLink: "https://buy.stripe.com/4gMfZh9E75Tf6Nx66Va7C01",
    etsyUrl: "https://improbearsai.etsy.com",
  },
  suite: {
    price: "$39 USD",
    priceMxn: "$779 MXN",
    priceL50: "$14.90 USD",
    priceMxnL50: "$299 MXN",
    maxPick: 0,
    titleEs: "Suite Completa Todo Incluido 2027 + Regalo 2028 Gratis",
    titleEn: "Complete All-in-One Suite 2027 + FREE 2028 Gift",
    stripePaymentLink: "https://buy.stripe.com/00w7sL6rVbdz8VF9j7a7C02",
    etsyUrl: "https://improbearsai.etsy.com",
  },
  teams: {
    price: "$99 USD",
    priceMxn: "$1,979 MXN",
    priceL50: "$39 USD",
    priceMxnL50: "$789 MXN",
    maxPick: 0,
    titleEs: "Licencia Corporativa Equipos (10 Personas)",
    titleEn: "Corporate Teams License (10 Users)",
    stripePaymentLink: "https://buy.stripe.com/00w7sLaIbftP2xhdzna7C03",
    etsyUrl: "https://improbearsai.etsy.com",
  },
};

const PICKABLE_PRODUCTS = [
  { id: "ipad", logo: "goodnotes", es: "iPad & Tablets V2 (50 PDFs: Vertical, Horizontal, Zurdos, Letra Grande +30%, iPad Mini + 390 Stickers)", en: "iPad & Tablets V2 (50 PDFs: Portrait, Landscape, Left-Handed, Large Print +30%, iPad Mini + 390 Stickers)" },
  { id: "notion", logo: "notion", es: "Notion OS 2027 V2 (Duplicar en 1 Clic EN+ES · ~750 bloques · 3 Temas + 5 Widgets en Vivo)", en: "Notion OS 2027 V2 (1-Click Duplicate EN+ES · ~750 Blocks · 3 Themes + 5 Live Widgets)" },
  { id: "m365", logo: "excel", es: "Excel & Google Sheets V2 (22 Hojas · 6,119 Fórmulas · 15 Monedas) + OneNote Ultimate (4 Ediciones)", en: "Excel & Google Sheets V2 (22 Tabs · 6,119 Formulas · 15 Currencies) + OneNote Ultimate (4 Editions)" },
  { id: "remarkable", logo: "remarkable", es: "E-Ink Pro Pack V2 (7 Dispositivos: Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", en: "E-Ink Pro Pack V2 (7 Devices: Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)" },
  { id: "phone", logo: "apple", es: "Teléfono 9:16 Rellenable (Claro/OLED) + Imprimible Dúplex Carta/A4 (Letra Estándar y Grande +30%)", en: "Fillable Phone Pocket 9:16 (Light/OLED) + Duplex Printable Letter/A4 (Standard & Large Print +30%)" },
];

/* ---------- Interactive Page Inspector Data ---------- */
const EDITIONS = {
  cobalt_es: {
    bezelClass: "",
    pages: [
      { id: "daily", num: "P.092", titleKey: "daily", src: "/assets/screens/cobalt_daily.jpg",
        hotspots: [
          { x: 89.2, y: 8.6, tKey: "gcal_t", dKey: "gcal_d" },
          { x: 47.0, y: 20.0, tKey: "key3_t", dKey: "key3_d" },
          { x: 78.0, y: 45.0, tKey: "grid_t", dKey: "grid_d" },
        ]
      },
      { id: "hub", num: "P.002", titleKey: "hub", src: "/assets/screens/cobalt_hub.jpg",
        hotspots: [
          { x: 64.0, y: 29.0, tKey: "q14_t", dKey: "q14_d" },
          { x: 22.0, y: 66.0, tKey: "biz_t", dKey: "biz_d" },
        ]
      },
      { id: "cover", num: "P.001", titleKey: "cover", src: "/assets/screens/cobalt_cover.jpg", hotspots: [] },
      { id: "year", num: "P.003", titleKey: "year", src: "/assets/screens/cobalt_year.jpg", hotspots: [] },
      { id: "okrs", num: "P.005", titleKey: "okrs", src: "/assets/screens/cobalt_okrs.jpg", hotspots: [] },
      { id: "jan", num: "P.015", titleKey: "jan", src: "/assets/screens/cobalt_jan.jpg", hotspots: [] },
      { id: "habits", num: "P.016", titleKey: "habits", src: "/assets/screens/cobalt_habits.jpg", hotspots: [] },
      { id: "week", num: "P.039", titleKey: "week", src: "/assets/screens/cobalt_week.jpg", hotspots: [] },
      { id: "project", num: "P.460", titleKey: "project", src: "/assets/screens/cobalt_project.jpg", hotspots: [] },
      { id: "meeting", num: "P.467", titleKey: "meeting", src: "/assets/screens/cobalt_meeting.jpg", hotspots: [] },
      { id: "reset", num: "P.004", titleKey: "reset", src: "/assets/screens/v3_brain_dump.jpg", hotspots: [] },
    ],
  },
  midnight_es: {
    bezelClass: "",
    pages: [
      { id: "daily", num: "P.092", titleKey: "mid_daily", src: "/assets/screens/midnight_daily.jpg",
        hotspots: [
          { x: 97.5, y: 17.5, tKey: "oled_tab_t", dKey: "oled_tab_d" },
          { x: 89.2, y: 8.6, tKey: "oled_cal_t", dKey: "oled_cal_d" },
        ]
      },
      { id: "hub", num: "P.002", titleKey: "mid_hub", src: "/assets/screens/midnight_hub.jpg", hotspots: [] },
      { id: "cover", num: "P.001", titleKey: "mid_cover", src: "/assets/screens/midnight_cover.jpg", hotspots: [] },
      { id: "jan", num: "P.015", titleKey: "mid_jan", src: "/assets/screens/midnight_jan.jpg", hotspots: [] },
      { id: "week", num: "P.039", titleKey: "mid_week", src: "/assets/screens/midnight_week.jpg", hotspots: [] },
      { id: "meeting", num: "P.467", titleKey: "mid_meeting", src: "/assets/screens/midnight_meeting.jpg", hotspots: [] },
    ],
  },
  blush_pastel: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "/assets/screens/style_blush_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "/assets/screens/style_blush_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "/assets/screens/style_blush_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "/assets/screens/style_blush_hub.jpg", hotspots: [] },
    ],
  },
  aesthetic_beige: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "/assets/screens/style_beige_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "/assets/screens/style_beige_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "/assets/screens/style_beige_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "/assets/screens/style_beige_hub.jpg", hotspots: [] },
    ],
  },
  rainbow_classic: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "/assets/screens/style_rainbow_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "/assets/screens/style_rainbow_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "/assets/screens/style_rainbow_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "/assets/screens/style_rainbow_hub.jpg", hotspots: [] },
    ],
  },
  paper_ring: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "/assets/screens/style_paper_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "/assets/screens/style_paper_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.017", titleKey: "jan", src: "/assets/screens/style_paper_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "/assets/screens/style_paper_hub.jpg", hotspots: [] },
    ],
  },
  moleskine: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "/assets/screens/style_moleskine_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "/assets/screens/style_moleskine_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "/assets/screens/style_moleskine_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "/assets/screens/style_moleskine_hub.jpg", hotspots: [] },
    ],
  },
  obsidian_en: {
    bezelClass: "",
    pages: [
      { id: "daily", num: "P.092", titleKey: "en_daily", src: "/assets/screens/en_obsidian_daily.jpg",
        hotspots: [
          { x: 9.0, y: 27.0, tKey: "en12_t", dKey: "en12_d" },
          { x: 89.2, y: 8.6, tKey: "en_cal_t", dKey: "en_cal_d" },
        ]
      },
      { id: "hub", num: "P.002", titleKey: "en_hub", src: "/assets/screens/en_obsidian_hub.jpg", hotspots: [] },
      { id: "cover", num: "P.001", titleKey: "en_cover", src: "/assets/screens/en_obsidian_cover.jpg", hotspots: [] },
      { id: "dark_en", num: "P.092", titleKey: "en_dark", src: "/assets/screens/en_midnight_daily.jpg", hotspots: [] },
    ],
  },
  intl6: {
    bezelClass: "",
    pages: [
      { id: "de", num: "DE", titleKey: "de_daily", src: "/assets/screens/de_daily.jpg",
        hotspots: [{ x: 18.0, y: 9.0, tKey: "intl_de_t", dKey: "intl_de_d" }]
      },
      { id: "pt", num: "PT", titleKey: "pt_hub", src: "/assets/screens/pt_hub_oled.jpg",
        hotspots: [{ x: 24.0, y: 26.0, tKey: "intl_pt_t", dKey: "intl_pt_d" }]
      },
      { id: "fr", num: "FR", titleKey: "fr_daily", src: "/assets/screens/fr_daily.jpg",
        hotspots: [{ x: 18.0, y: 9.0, tKey: "intl_fr_t", dKey: "intl_fr_d" }]
      },
      { id: "it", num: "IT", titleKey: "it_daily", src: "/assets/screens/it_daily_oled.jpg",
        hotspots: [{ x: 18.0, y: 9.0, tKey: "intl_it_t", dKey: "intl_it_d" }]
      },
    ],
  },
  zurdos: {
    bezelClass: "is-portrait",
    pages: [
      { id: "daily", num: "P.092", titleKey: "z_daily", src: "/assets/screens/zurdos_daily.jpg",
        hotspots: [{ x: 3.2, y: 18.0, tKey: "left_t", dKey: "left_d" }]
      },
      { id: "hub", num: "P.002", titleKey: "z_hub", src: "/assets/screens/zurdos_hub.jpg", hotspots: [] },
    ],
  },
  paperpro: {
    bezelClass: "is-portrait is-remarkable",
    pages: [
      { id: "daily", num: "P.092", titleKey: "pp_daily", src: "/assets/screens/paperpro_daily.jpg",
        hotspots: [{ x: 4.5, y: 42.0, tKey: "pp_t", dKey: "pp_d" }]
      },
      { id: "cover", num: "P.001", titleKey: "pp_cover", src: "/assets/screens/paperpro_cover.jpg", hotspots: [] },
      { id: "en_daily", num: "P.092", titleKey: "pp_en", src: "/assets/screens/en_paperpro_daily.jpg", hotspots: [] },
    ],
  },
  undated: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "u_cover", src: "/assets/screens/undated_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.051", titleKey: "u_daily", src: "/assets/screens/undated_daily.jpg",
        hotspots: [{ x: 20.0, y: 9.0, tKey: "und_t", dKey: "und_d" }]
      },
    ],
  },
};

const COMPARATOR_PAIRS = {
  daily: { light: "/assets/screens/cobalt_daily.jpg", dark: "/assets/screens/midnight_daily.jpg" },
  hub: { light: "/assets/screens/cobalt_hub.jpg", dark: "/assets/screens/midnight_hub.jpg" },
  week: { light: "/assets/screens/cobalt_week.jpg", dark: "/assets/screens/midnight_week.jpg" },
  meeting: { light: "/assets/screens/cobalt_meeting.jpg", dark: "/assets/screens/midnight_meeting.jpg" },
};

/* ---------- Application State ---------- */
let currentLang = "es";
let currentEdition = "cobalt_es";
let currentPageIdx = 0;

function getDict() {
  return (window.TBP_I18N && window.TBP_I18N[currentLang]) || window.TBP_I18N.es;
}

function setActiveEdition(edKey, pageIdx = 0) {
  currentEdition = edKey;
  currentPageIdx = pageIdx;
  document.querySelectorAll(".edition-pill").forEach((p) => {
    const isAct = p.dataset.edition === edKey;
    p.classList.toggle("active", isAct);
    p.setAttribute("aria-selected", isAct ? "true" : "false");
  });
}

function applyLang(lang, syncInspector = true) {
  if (!window.TBP_I18N || !window.TBP_I18N[lang]) return;
  currentLang = lang;
  try { localStorage.setItem("tbp_lang_v1", lang); } catch (_) {}
  document.documentElement.lang = lang;
  const dict = getDict();
  if (dict.page_title) document.title = dict.page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const UI6 = {
    es: { hint: "Toca cualquier plataforma para verla por dentro:", sk: "ASESORÍA TÉCNICO-COMERCIAL EN VIVO", st: "¿Dudas sobre compatibilidad, metodología o qué plan te conviene antes de pagar?", sb: "Preguntar al Especialista →", sw: "WhatsApp Directo" },
    en: { hint: "Tap any platform to preview inside:", sk: "LIVE TECHNICAL & PRODUCT SPECIALIST", st: "Questions on device compatibility, methodology, or which plan fits you best?", sb: "Ask Brand Specialist →", sw: "Direct WhatsApp" },
    de: { hint: "Tippe auf eine Plattform für die Live-Vorschau:", sk: "LIVE TECHNIK- & PRODUKTBERATUNG", st: "Fragen zu Kompatibilität (iPad, reMarkable, Notion, Excel) oder dem passenden Plan?", sb: "Spezialist fragen →", sw: "WhatsApp Support" },
    pt: { hint: "Toque em qualquer plataforma para ver por dentro:", sk: "CONSULTORIA TÉCNICA AO VIVO", st: "Dúvidas sobre compatibilidade, metodologia ou qual plano escolher antes de pagar?", sb: "Falar com Especialista →", sw: "WhatsApp Direto" },
    fr: { hint: "Touchez une plateforme pour l’aperçu en direct :", sk: "CONSEIL TECHNIQUE & PRODUIT EN DIRECT", st: "Questions sur la compatibilité (iPad, reMarkable, Notion, Excel) ou la formule idéale ?", sb: "Demander au Spécialiste →", sw: "WhatsApp Direct" },
    it: { hint: "Tocca una piattaforma per l’anteprima dal vivo:", sk: "CONSULENZA TECNICA IN TEMPO REALE", st: "Domande su compatibilità (iPad, reMarkable, Notion, Excel) o sul piano più adatto?", sb: "Chiedi allo Specialista →", sw: "WhatsApp Diretto" }
  };
  const u6 = UI6[lang] || UI6.en;
  const QP6 = {
    es: {
      jp: 'Ver Planes ↓',
      tr: '✓ Pago único ($0/mes) · ✓ Descarga CDN inmediata · ✓ Soporte Técnico 1-a-1 (<24h) · ✓ Cambio gratis de plataforma (7d) · ✓ Tarjeta, Apple Pay u OXXO',
      gsK: 'ESCUDO DE COMPRA SIN OBJECIONES · SOPORTE HUMANO REAL',
      gsT: 'Garantía de Funcionamiento e Instalación 100% en tu Dispositivo',
      g1T: 'Instalación acompañada sin fricción',
      g1D: 'Te garantizamos que tu agenda abre y funciona en GoodNotes, Noteful, reMarkable, Notion, Excel u OneNote. Si te trabas en cualquier paso, nuestro equipo técnico te guía 1-a-1 por WhatsApp o correo (soporte@thebestplanner.app).',
      g2T: 'Cambio de plataforma o idioma sin costo',
      g2D: '¿Elegiste iPad y prefieres Notion o reMarkable, o necesitabas Letra Grande (+30%)? Te cambiamos tu edición sin costo adicional dentro de los primeros 7 días.',
      g3T: 'Protección real ante fallas técnicas',
      g3D: 'Al ser archivos digitales de descarga inmediata no aplican devoluciones por cambio de opinión; sin embargo, si presentaras una falla técnica comprobada que nuestro soporte no resuelva en 48h, te reembolsamos el 100%.'
    },
    en: {
      jp: 'Compare Plans ↓',
      tr: '✓ One-time payment ($0/mo) · ✓ Instant CDN download · ✓ 1-on-1 Tech Support (<24h) · ✓ Free platform swap (7d) · ✓ Card & Apple Pay',
      gsK: 'ZERO-OBJECTION BUYER SHIELD · REAL HUMAN TECH SUPPORT',
      gsT: '100% Working & Device Setup Guarantee',
      g1T: '1-on-1 Human Setup Support (<24h)',
      g1D: 'We guarantee your planner opens and works seamlessly on GoodNotes, Noteful, reMarkable, Notion, Excel, or OneNote. Need help importing or linking calendars? Our tech team guides you 1-on-1 via WhatsApp or soporte@thebestplanner.app.',
      g2T: 'Free Platform or Language Swap (7 Days)',
      g2D: 'Picked iPad and want Notion, reMarkable, or Large Print (+30%) instead? We swap your edition free of charge within 7 days.',
      g3T: '48h Technical Resolution Protection',
      g3D: 'Because these are instant-download digital files, change-of-mind returns do not apply; however, for any verified technical issue our support team cannot resolve within 48 hours, you receive a 100% refund.'
    }
  };
  const qp = QP6[lang] || QP6.en;
  const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setT("qpJump", qp.jp);
  setT("heroTrustStrip", qp.tr);
  setT("gsKicker", qp.gsK);
  setT("gsTitle", qp.gsT);
  setT("gc1T", qp.g1T);
  setT("gc1D", qp.g1D);
  setT("gc2T", qp.g2T);
  setT("gc2D", qp.g2D);
  setT("gc3T", qp.g3T);
  setT("gc3D", qp.g3D);
  const hintEl = document.getElementById("brandLogosHint");
  if (hintEl) hintEl.textContent = u6.hint;
  const specKicker = document.getElementById("specialistBannerKicker");
  if (specKicker) specKicker.textContent = u6.sk;
  const specTitle = document.getElementById("specialistBannerTitle");
  if (specTitle) specTitle.textContent = u6.st;
  const specBtn = document.getElementById("specialistBannerBtn");
  if (specBtn) specBtn.textContent = u6.sb;
  const specWa = document.getElementById("specialistBannerWa");
  if (specWa) {
    specWa.textContent = u6.sw;
    const waPre = {
      es: "Hola, estoy en thebestplanner.app y tengo una duda antes de comprar TheBestPlanner 2027.",
      en: "Hi, I'm on thebestplanner.app and have a quick question before buying TheBestPlanner 2027.",
      de: "Hallo, ich bin auf thebestplanner.app und habe eine Frage vor dem Kauf von TheBestPlanner 2027.",
      pt: "Olá, estou em thebestplanner.app e tenho uma dúvida antes de comprar o TheBestPlanner 2027.",
      fr: "Bonjour, je suis sur thebestplanner.app et j'ai une question avant d'acheter TheBestPlanner 2027.",
      it: "Ciao, sono su thebestplanner.app e ho una domanda prima di acquistare TheBestPlanner 2027."
    };
    specWa.href = "https://wa.me/524421812822?text=" + encodeURIComponent(waPre[lang] || waPre.en);
  }
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
  // Muestra gratis: ES -> PDF en español; resto de idiomas -> versión inglesa
  document.querySelectorAll('a[href*="Muestra_Gratis_7Dias"], a[href*="FREE_Interactive_Sampler_EN"]').forEach((a) => {
    if (a.id === "tbpSampleOpenBtn") return;
    a.setAttribute("href", lang === "es" ? "/downloads/TheBestPlanner_2027_Muestra_Gratis_7Dias.pdf" : "/downloads/TheBestPlanner_2027_FREE_Interactive_Sampler_EN.pdf");
  });
  // Sin elección explícita: idioma distinto de ES => USD; ES => detección por país/zona horaria
  if (!tbpHasExplicitCurrency()) {
    window.tbpPreferredCurrency = lang === "es" ? tbpDetectPreferredCurrency() : "usd";
  }
  // Respect active currency (MXN or USD) across all pricing cards, buttons & banners
  syncDisplayedPrices(lang);
  // Pass ?lang= cleanly across ALL internal navigation, cards & footer links (runs AFTER data-i18n-html!)
  document.querySelectorAll('#footerLinks a, #notionDemoLink, #notionWidgetsLink, a[href^="ai-coach.html"], a[href^="/ai-coach.html"], a[href^="notion-preview.html"], a[href^="/notion-preview.html"], a[href^="soporte.html"], a[href^="/soporte.html"], a[href^="empezar.html"], a[href^="/empezar.html"], a[href^="estudio.html"], a[href^="/estudio.html"]').forEach((a) => {
    const parts = (a.getAttribute("href") || "").split("?");
    const base = parts[0];
    if (base && !base.startsWith("http") && !base.startsWith("#")) {
      const qp = new URLSearchParams(parts[1] || "");
      qp.set("lang", lang);
      a.setAttribute("href", `${base}?${qp.toString()}`);
    }
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  // Update play/pause label
  const heroVid = document.getElementById("heroVideo");
  const playBtn = document.getElementById("heroPlayToggle");
  if (heroVid && playBtn) {
    playBtn.textContent = heroVid.paused ? dict.play_btn : dict.pause_btn;
  }

  // Auto-showcase that language's real spread in the Interactive Inspector
  if (syncInspector) {
    if (lang === "es") setActiveEdition("cobalt_es", 0);
    else if (lang === "en") setActiveEdition("obsidian_en", 0);
    else if (lang === "de") setActiveEdition("intl6", 0);
    else if (lang === "pt") setActiveEdition("intl6", 1);
    else if (lang === "fr") setActiveEdition("intl6", 2);
    else if (lang === "it") setActiveEdition("intl6", 3);
  }

  renderInspector();
}

/* ---------- Render Interactive Inspector ---------- */
function renderInspector() {
  const dict = getDict();
  const ed = EDITIONS[currentEdition];
  if (!ed || !document.getElementById("inspectorBezel")) return; // evita TypeError (null) en páginas/estados sin inspector
  if (currentPageIdx >= ed.pages.length) currentPageIdx = 0;
  const page = ed.pages[currentPageIdx];

  const bezel = document.getElementById("inspectorBezel");
  bezel.className = "tablet-bezel " + ed.bezelClass;

  const normPath = (p) => String(p || "").replace(/^\/+/, "");
  document.querySelectorAll("#inspectorSlideDeck .insp-slide").forEach((slide) => {
    const isAct = normPath(slide.dataset.src) === normPath(page.src);
    if (isAct && !slide.getAttribute("src") && slide.dataset.src) {
      slide.setAttribute("src", slide.dataset.src);
    }
    slide.classList.toggle("active", isAct);
  });

  // Build rail tabs
  const rail = document.getElementById("pageRailButtons");
  rail.innerHTML = "";
  ed.pages.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "page-tab-btn" + (idx === currentPageIdx ? " active" : "");
    const titleTxt = (dict.pages && dict.pages[p.titleKey]) || p.titleKey;
    btn.innerHTML = `<span class="page-tab-title">${titleTxt}</span><span class="page-tab-num">${p.num}</span>`;
    btn.addEventListener("click", () => {
      currentPageIdx = idx;
      renderInspector();
    });
    rail.appendChild(btn);
  });

  // Render interactive hotspots
  const layer = document.getElementById("hotspotLayer");
  const tip = document.getElementById("hotspotTooltip");
  const tipTitle = document.getElementById("hotspotTitle");
  const tipDesc = document.getElementById("hotspotDesc");
  layer.innerHTML = "";

  if (page.hotspots && page.hotspots.length > 0) {
    tip.style.display = "flex";
    const showHotspot = (h, btnEl) => {
      layer.querySelectorAll(".hotspot").forEach((el) => el.classList.remove("active"));
      if (btnEl) btnEl.classList.add("active");
      tipTitle.textContent = (dict.hs && dict.hs[h.tKey]) || "";
      tipDesc.textContent = (dict.hs && dict.hs[h.dKey]) || "";
    };
    page.hotspots.forEach((h, hi) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hotspot" + (hi === 0 ? " active" : "");
      dot.style.left = h.x + "%";
      dot.style.top = h.y + "%";
      dot.setAttribute("aria-label", (dict.hs && dict.hs[h.tKey]) || "");
      dot.addEventListener("click", () => showHotspot(h, dot));
      layer.appendChild(dot);
      if (hi === 0) showHotspot(h, dot);
    });
  } else {
    tip.style.display = "none";
  }
}

/* ---------- Light / Midnight OLED Curtain Comparator ---------- */
function initCurtain() {
  const stage = document.getElementById("curtainStage");
  const lightLayer = document.getElementById("curtainLightLayer");
  const handle = document.getElementById("curtainHandle");
  let dragging = false;

  function setPct(pct) {
    const clamped = Math.max(4, Math.min(96, pct));
    lightLayer.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    handle.style.left = clamped + "%";
  }

  function updateFromEvent(clientX) {
    const rect = stage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPct(pct);
  }

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    stage.setPointerCapture(e.pointerId);
    updateFromEvent(e.clientX);
  });
  stage.addEventListener("pointermove", (e) => {
    if (dragging) updateFromEvent(e.clientX);
  });
  stage.addEventListener("pointerup", () => { dragging = false; });
  stage.addEventListener("pointercancel", () => { dragging = false; });

  document.querySelectorAll(".comp-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".comp-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const pair = COMPARATOR_PAIRS[tab.dataset.comp];
      document.getElementById("curtainLightImg").src = pair.light;
      document.getElementById("curtainDarkImg").src = pair.dark;
    });
  });
}

/* ---------- Production Stripe Checkout + Interactive 1 / 3 / All-In Picker Modal (6 Languages) ---------- */
const MODAL_I18N = {
  es: {
    titles: { single: "Edición Individual 2027 V2 (1 Plataforma)", pack3: "Pack de 3 Plataformas V2 (-43%)", suite: "Suite Completa 2027 + Regalo 2028 Gratis", teams: "Licencia Corporativa Equipos (10 Líderes)" },
    picks: { ipad: "iPad & Tablets V2 (GoodNotes, Noteful, Notability, Vertical/Zurdos/Letra Grande + 390 Stickers)", remarkable: "E-Ink Pro Pack V2 (Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", notion: "Notion OS 2027 V2 (1-Clic EN+ES · ~750 bloques · 3 Temas + 5 Widgets)", m365: "Excel & Google Sheets V2 (22 Hojas · 6,119 Fórmulas) + OneNote Ultimate (4 Ediciones)", phone: "Teléfono 9:16 Rellenable + Imprimible Dúplex Carta/A4 (Estándar y Letra Grande)" },
    pick1: "Selecciona tu plataforma y accede al instante (descarga directa CDN).",
    pick3: "Arma tu combo eligiendo exactamente 3 plataformas completas.",
    lbl1: "Elige 1 plataforma:", lbl3: "Elige tus 3 plataformas:",
    upsell: "<strong>TIP DE AHORRO:</strong> Por solo <strong>+$10 USD</strong> llévate las 5 plataformas + <strong>REGALO 2028 Completo Gratis</strong>",
    upsellBtn: "Cambiar a Todo Incluido ($39) →",
    gift: "<strong>REGALO INCLUIDO:</strong> Año 2028 Completo (497 págs ES/EN + 6 idiomas) + Atemporal Claro/OLED + 118+ Archivos V2 + 5 Plataformas.",
    stripeNote: "Pago único {price} (tu banco convierte automático · $0/mes). Descarga directa CDN inmediata sin cuenta de Google Drive.",
    payBtn: "Pagar",
    opening: "Abriendo página de pago...",
    helpLbl: "¿Tienes alguna duda antes de pagar?",
    askBtn: "Preguntar al Especialista (en vivo)",
    waBtn: "Dudas por WhatsApp →",
    selErr: "Selecciona las plataformas antes de continuar.",
    emailLbl: "📧 Tu correo electrónico (obligatorio para recibir tu descarga inmediata y respaldo):",
    emailPh: "tucorreo@ejemplo.com",
    emailHint: "Disponible Apple Pay, Google Pay, Tarjeta u OXXO en el siguiente paso.",
    emailErr: "Ingresa un correo electrónico válido (ej. nombre@dominio.com) para recibir tu descarga inmediata."
  },
  en: {
    titles: { single: "Single Edition 2027 V2 (1 Platform)", pack3: "Custom 3-Platform Pack V2 (-43%)", suite: "All-in-One Suite 2027 + Free 2028 Gift", teams: "Corporate Teams License (10 Leaders)" },
    picks: { ipad: "iPad & Tablets V2 (GoodNotes, Noteful, Notability · Portrait/LH/Large Print + 390 Stickers)", remarkable: "E-Ink Pro Pack V2 (Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", notion: "Notion OS 2027 V2 (1-Click EN+ES · ~750 Blocks · 3 Themes + 5 Live Widgets)", m365: "Excel & Google Sheets V2 (22 Tabs · 6,119 Formulas) + OneNote Ultimate (4 Editions)", phone: "Fillable Phone Pocket 9:16 + Duplex Printable Letter/A4 (Standard & Large Print)" },
    pick1: "Pick 1 complete V2 platform with instant direct CDN delivery (zero Google Drive).",
    pick3: "Build your custom bundle by choosing any 3 complete V2 platforms.",
    lbl1: "Pick 1 platform:", lbl3: "Pick your 3 platforms:",
    upsell: "<strong>SMART UPGRADE:</strong> For just <strong>+$10 USD</strong> unlock all 5 platforms + <strong>FREE Full 2028 Gift</strong>",
    upsellBtn: "Switch to All-In Suite ($39) →",
    gift: "<strong>INCLUDED BONUS:</strong> Full 2028 Planner (497p EN & ES + 6 languages) + Lifetime Undated (Light & OLED) + All 5 Platforms + 118+ V2 Files.",
    stripeNote: "One-time payment {price} (auto-converted by your card · $0/mo). Instant direct CDN portal + Stripe PDF invoice — zero Google Drive login.",
    payBtn: "Pay",
    opening: "Opening payment page...",
    helpLbl: "Have a question before checking out?",
    askBtn: "Ask Brand Specialist (live)",
    waBtn: "WhatsApp Support →",
    selErr: "Please select your platform(s) first.",
    emailLbl: "📧 Your email address (required for instant CDN download link & backup):",
    emailPh: "you@example.com",
    emailHint: "Apple Pay, Google Pay & Card remain available in Stripe Checkout right after.",
    emailErr: "Please enter a valid email address (e.g. name@domain.com) so we can deliver your download link."
  },
  de: {
    titles: { single: "Einzel-Edition 2027 V2 (1 Plattform)", pack3: "3-Plattformen-Paket V2 (-43%)", suite: "Komplett-Suite 2027 + 2028 Bonus", teams: "Firmenlizenz Teams (10 Führungskräfte)" },
    picks: { ipad: "iPad & Tablets V2 (GoodNotes, Noteful, Notability, Hoch-/Querformat, Großdruck + 390 Sticker)", remarkable: "E-Ink Pro Pack V2 (Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", notion: "Notion OS 2027 V2 (1-Klick EN+ES + DE · 5 Cloud-Sync Widgets)", m365: "Excel & Google Sheets V2 (22 Tabs · 6.119 Formeln) + OneNote Ultimate", phone: "Handy Pocket 9:16 + A4/Letter Duplex-Druck (Standard & Großdruck)" },
    pick1: "Wähle 1 Plattform mit sofortigem Direkt-Download (ohne Google Drive Login).",
    pick3: "Stelle dein individuelles 3-Plattformen-Paket zusammen.",
    lbl1: "1 Plattform wählen:", lbl3: "3 Plattformen wählen:",
    upsell: "<strong>SPAR-TIPP:</strong> Für nur <strong>+$10 USD</strong> alle 5 Plattformen + <strong>2028 BONUS GRATIS</strong>",
    upsellBtn: "Zu Komplett-Suite ($39) wechseln →",
    gift: "<strong>BONUS INKLUSIVE:</strong> 2028 Kalender & OKRs + Undatiert Hell/OLED + 6 Sprachen + alle 5 Plattformen + 118+ V2 Dateien.",
    stripeNote: "Einmalzahlung {price} (automatische EUR-Umrechnung · 0 €/Mo). Sofortiger CDN-Download + Stripe PDF-Rechnung — kein Google Drive.",
    payBtn: "Bezahlen",
    opening: "Zahlungsseite wird geöffnet...",
    helpLbl: "Noch eine Frage vor dem Kauf?",
    askBtn: "Spezialist fragen (live)",
    waBtn: "WhatsApp Support →",
    selErr: "Bitte Plattform(en) auswählen."
  },
  pt: {
    titles: { single: "Edição Individual 2027 V2 (1 Plataforma)", pack3: "Pacote de 3 Plataformas V2 (-43%)", suite: "Suíte Completa 2027 + Bônus 2028", teams: "Licença Corporativa Equipes (10 Líderes)" },
    picks: { ipad: "iPad & Tablets V2 (GoodNotes, Noteful, Notability, Vertical/Canhotos/Letra Grande + 390 Stickers)", remarkable: "E-Ink Pro Pack V2 (Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", notion: "Notion OS 2027 V2 (1-Clique EN+ES + PT · 5 Widgets Cloud Sync)", m365: "Excel & Google Sheets V2 (22 Abas · 6.119 Fórmulas) + OneNote Ultimate", phone: "Celular Pocket 9:16 + Imprimível Duplex 19mm (Padrão e Letra Grande)" },
    pick1: "Escolha 1 plataforma com download direto CDN imediato (sem login Google Drive).",
    pick3: "Monte seu combo escolhendo 3 plataformas completas.",
    lbl1: "Escolha 1 plataforma:", lbl3: "Escolha 3 plataformas:",
    upsell: "<strong>DICA DE ECONOMIA:</strong> Por apenas <strong>+$10 USD</strong> leve todas as 5 plataformas + <strong>BÔNUS 2028</strong>",
    upsellBtn: "Mudar para Suíte Completa ($39) →",
    gift: "<strong>BÔNUS INCLUSO:</strong> Ano 2028 Completo + Atemporal Claro/OLED + 6 Idiomas + 5 Plataformas + 118+ Arquivos V2.",
    stripeNote: "Pagamento único {price} (conversão automática · R$0/mês). Download direto CDN imediato + recibo Stripe PDF — sem Google Drive.",
    payBtn: "Pagar",
    opening: "Abrindo página de pagamento...",
    helpLbl: "Alguma dúvida antes de finalizar?",
    askBtn: "Falar com Especialista (ao vivo)",
    waBtn: "Suporte WhatsApp →",
    selErr: "Selecione suas plataformas antes de continuar."
  },
  fr: {
    titles: { single: "Édition Individuelle 2027 V2 (1 Plateforme)", pack3: "Pack 3 Plateformes V2 (-43%)", suite: "Suite Complète 2027 + Bonus 2028", teams: "Licence Équipes B2B (10 Leaders)" },
    picks: { ipad: "iPad & Tablettes V2 (GoodNotes, Noteful, Notability, Portrait/Gauchers/Gros Caractères + 390 Stickers)", remarkable: "E-Ink Pro Pack V2 (Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", notion: "Notion OS 2027 V2 (1-Clic EN+ES + FR · 5 Widgets Cloud Sync)", m365: "Excel & Google Sheets V2 (22 Onglets · 6 119 Formules) + OneNote Ultimate", phone: "Téléphone Pocket 9:16 + Imprimable Recto-Verso 19mm (Standard & Gros Caractères)" },
    pick1: "Choisissez 1 plateforme avec téléchargement direct CDN immédiat (sans compte Google Drive).",
    pick3: "Composez votre pack sur mesure de 3 plateformes complètes.",
    lbl1: "Choisir 1 plateforme :", lbl3: "Choisir 3 plateformes :",
    upsell: "<strong>ASTUCE :</strong> Pour seulement <strong>+$10 USD</strong> obtenez les 5 plateformes + <strong>BONUS 2028 OFFERT</strong>",
    upsellBtn: "Passer à la Suite Complète ($39) →",
    gift: "<strong>BONUS INCLUS :</strong> Année 2028 Complète + Non Daté Clair/OLED + 6 Langues + 5 Plateformes + 118+ Fichiers V2.",
    stripeNote: "Paiement unique {price} (conversion EUR automatique · 0 €/mois). Téléchargement direct CDN + facture Stripe PDF — sans Google Drive.",
    payBtn: "Payer",
    opening: "Ouverture de la page de paiement...",
    helpLbl: "Une question avant de commander ?",
    askBtn: "Demander au Spécialiste (direct)",
    waBtn: "Support WhatsApp →",
    selErr: "Veuillez sélectionner vos plateformes."
  },
  it: {
    titles: { single: "Edizione Singola 2027 V2 (1 Piattaforma)", pack3: "Pacchetto 3 Piattaforme V2 (-43%)", suite: "Suite Completa 2027 + Bonus 2028", teams: "Licenza Aziendale Team (10 Leader)" },
    picks: { ipad: "iPad & Tablet V2 (GoodNotes, Noteful, Notability, Verticale/Mancini/Caratteri Grandi + 390 Sticker)", remarkable: "E-Ink Pro Pack V2 (Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", notion: "Notion OS 2027 V2 (1-Clic EN+ES + IT · 5 Widget Cloud Sync)", m365: "Excel & Google Sheets V2 (22 Schede · 6.119 Formule) + OneNote Ultimate", phone: "Telefono Pocket 9:16 + Stampabile Fronte-Retro 19mm (Standard & Grandi)" },
    pick1: "Scegli 1 piattaforma con download diretto CDN immediato (senza login Google Drive).",
    pick3: "Componi il tuo pacchetto con 3 piattaforme complete.",
    lbl1: "Scegli 1 piattaforma:", lbl3: "Scegli 3 piattaforme:",
    upsell: "<strong>CONSIGLIO:</strong> Con soli <strong>+$10 USD</strong> ottieni tutte e 5 le piattaforme + <strong>BONUS 2028 GRATIS</strong>",
    upsellBtn: "Passa alla Suite Completa ($39) →",
    gift: "<strong>OMAGGIO INCLUSO:</strong> Anno 2028 Completo + Perpetuo Chiaro/OLED + 6 Lingue + 5 Piattaforme + 118+ File V2.",
    stripeNote: "Pagamento unico {price} (conversione EUR automatica · 0 €/mese). Download diretto CDN + fattura Stripe PDF — zero Google Drive.",
    payBtn: "Paga",
    opening: "Apertura pagina di pagamento...",
    helpLbl: "Hai domande prima dell'acquisto?",
    askBtn: "Chiedi allo Specialista (live)",
    waBtn: "Supporto WhatsApp →",
    selErr: "Seleziona prima le piattaforme."
  }
};

  // Apple Pay / Google Pay dentro del sitio (Stripe Express Checkout Element). Clave publicable.
  const TBP_STRIPE_PK = "pk_live_51UgA1CHo1Rg61Tm4J7St6QV1AN5KXOGgvxTk4L6CDRXNQKmtaqKAVNxr2qJqwlUk4eRJ7wxLHCPjYwlvvl2MWDA700Y9kvy0yj";
  let tbpStripeJs = null;
  let tbpExpressSeq = 0, tbpExpressTimer = null;
  const tbpLoadStripeJs = () => tbpStripeJs || (tbpStripeJs = new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = "https://js.stripe.com/endive/stripe.js";
    s.onload = () => ok(window.Stripe);
    s.onerror = () => { tbpStripeJs = null; fail(new Error("stripe_js")); };
    document.head.appendChild(s);
  }));
  const tbpIsSocialWebView = () => /Instagram|FBAN|FBAV|FBIOS|FB_IAB|BytedanceWebview|musical_ly|TikTok/i.test(navigator.userAgent || "");
  const tbpWalletPossible = () => true;
  // Monta el boton oficial en "box". Si algo falla, quedan los botones con redireccion.
  const tbpMountWallet = async ({ box, secret, getEmail, onReady, onPay, onError }) => {
    const Stripe = await tbpLoadStripeJs();
    const checkout = Stripe(TBP_STRIPE_PK).initCheckoutElementsSdk({ clientSecret: secret });
    const el = checkout.createExpressCheckoutElement({ buttonHeight: 50, paymentMethods: { applePay: "auto", googlePay: "auto", link: "auto" } });
    // El boton propio solo se oculta cuando Apple Pay / Google Pay de verdad se ven (no solo por Link).
    let hasApple = false, hasGoogle = false, hasLink = false;
    const sync = () => {
      const tall = box.getBoundingClientRect().height >= 40;
      onReady({
        any: (hasApple || hasGoogle || hasLink) && tall,
        wallet: (hasApple || hasGoogle) && tall,
      });
    };
    el.on("availablepaymentmethodschange", ({ paymentMethods }) => {
      hasApple = !!(paymentMethods && (paymentMethods.applePay === true || (paymentMethods.applePay && paymentMethods.applePay.available)));
      hasGoogle = !!(paymentMethods && (paymentMethods.googlePay === true || (paymentMethods.googlePay && paymentMethods.googlePay.available)));
      hasLink = !!(paymentMethods && (paymentMethods.link === true || (paymentMethods.link && paymentMethods.link.available)));
      sync();
    });
    if (window.ResizeObserver) new ResizeObserver(sync).observe(box);
    el.mount(box);
    const loaded = await checkout.loadActions();
    if (loaded.type !== "success") return;
    el.on("confirm", async (event) => {
      onPay();
      const opts = { expressCheckoutConfirmEvent: event };
      const email = getEmail() || (event.billingDetails && event.billingDetails.email) || "";
      if (email) opts.email = email;
      const res = await loaded.actions.confirm(opts);
      if (res && res.type === "error") onError(res.error && res.error.message);
    });
  };

function openCheckout(tierKey) {
  const cfg = CHECKOUT_LINKS[tierKey];
  if (!cfg) return;
  const dict = getDict();
  const isEs = currentLang === "es";
  const m = MODAL_I18N[currentLang] || MODAL_I18N.en;
  const stripeLogo = (window.TBP_LOGOS && window.TBP_LOGOS.stripe) || "Stripe";
  const shieldIco = (window.TBP_ICONS && window.TBP_ICONS.shield) || "";

  const modalTitleText = (m.titles && m.titles[tierKey]) || (isEs ? cfg.titleEs : cfg.titleEn);
  if (!document.getElementById("modalKicker")) return;
  document.getElementById("modalKicker").textContent = dict.modal_kicker;
  document.getElementById("modalTitle").textContent = modalTitleText;
  document.getElementById("modalDesc").textContent =
    cfg.maxPick === 1 ? m.pick1 : cfg.maxPick === 3 ? m.pick3 : dict.modal_desc;
  document.getElementById("modalFoot").innerHTML = `${shieldIco} ${dict.modal_foot}`;

  let selected = Array.isArray(cfg.defaultPick) ? [...cfg.defaultPick] : [];

  const pickerHtml = cfg.maxPick > 0 ? `
    <div class="picker-box">
      <div class="picker-head">
        <span>${cfg.maxPick === 1 ? m.lbl1 : m.lbl3}</span>
        <strong id="pickerCounter">${selected.length} / ${cfg.maxPick}</strong>
      </div>
      <div class="picker-list" id="pickerList">
        ${PICKABLE_PRODUCTS.map((p) => `
          <button type="button" class="picker-opt ${selected.includes(p.id) ? "active" : ""}" data-pid="${p.id}">
            <span class="picker-check">${selected.includes(p.id) ? "✓" : ""}</span>
            <span data-logo="${p.logo}"></span>
            <span class="picker-label">${(m.picks && m.picks[p.id]) || (isEs ? p.es : p.en)}</span>
          </button>
        `).join("")}
      </div>
      ${(tierKey === "pack3" || tierKey === "single") ? `
        <button type="button" class="upsell-strip" id="upsellToSuiteBtn">
          <span>${tierKey === "single"
            ? (isEs
              ? (window.tbpPreferredCurrency === "mxn" ? "💡 Por solo +$220 MXN llévate las 5 Plataformas + Año 2028 Gratis" : "💡 For just +$11 USD unlock All 5 Platforms + FREE 2028 Year")
              : "💡 For just +$11 USD unlock All 5 Platforms + FREE 2028 Year")
            : (isEs
              ? (window.tbpPreferredCurrency === "mxn" ? "💡 Por solo +$100 MXN desbloquea las 5 Plataformas + Año 2028 Gratis" : "💡 For just +$5 USD unlock All 5 Platforms + FREE 2028 Year")
              : "💡 For just +$5 USD unlock All 5 Platforms + FREE 2028 Year")}</span>
          <span class="upsell-cta">${m.upsellBtn}</span>
        </button>
      ` : ""}
    </div>
  ` : (tierKey === "suite" ? `
    <div class="gift-banner">${m.gift}</div>
    <button type="button" class="modal-upsell" id="upsellToTeamsBtn" style="margin-top:6px;">
      <span id="upsellTeamsLead">${isEs
        ? "👥 ¿Lo usarán en pareja, familia o equipo? Sube a Licencia 10 Personas + OKRs + Factura CFDI"
        : "👥 Sharing with family or a team? Upgrade to 10-Seat Team License + OKRs + Tax Invoice"}</span>
      <span class="upsell-cta" id="upsellTeamsCta">${isEs ? "Ver Licencia 10 Personas →" : "Switch to 10-Seat License →"}</span>
    </button>
  ` : (tierKey === "teams" ? `
    <div style="margin-bottom:6px;text-align:left;">
      <button type="button" id="backToSuiteFromTeamsBtn" style="background:none;border:0;color:#426eae;font-size:0.75rem;font-weight:800;cursor:pointer;padding:2px 0;text-decoration:underline;">
        ${isEs ? "← Volver a Suite Personal (1 persona)" : "← Back to Personal Suite (1 person)"}
      </button>
    </div>
  ` : ""));

  const tbpWaMsg = (curr) => `${modalTitleText} (${getTbpPriceCatalog(curr, isLaunch50Active())[tierKey === 'single' || tierKey === 'pack3' || tierKey === 'teams' ? tierKey : 'suite'].full}) — thebestplanner.app`;
  const tx6 = (o) => (o && (o[currentLang] || o.en)) || '';

  const ch = document.getElementById("checkoutChannels");
  let selectedCurrency = window.tbpPreferredCurrency === "mxn" ? "mxn" : "usd";
  const l50 = isLaunch50Active();
  const catMxn = getTbpPriceCatalog("mxn", l50);
  const catUsd = getTbpPriceCatalog("usd", l50);
  const tkEntryMxn = catMxn[tierKey];
  const tkEntryUsd = catUsd[tierKey];
  const activeMxn = (tkEntryMxn && tkEntryMxn.full) ? tkEntryMxn.full : (l50 ? cfg.priceMxnL50 : cfg.priceMxn);
  const activeUsd = (tkEntryUsd && tkEntryUsd.full) ? tkEntryUsd.full : (l50 ? cfg.priceL50 : cfg.price);
  const wasMxn = (tkEntryMxn && tkEntryMxn.was) ? tkEntryMxn.was : cfg.priceMxn;
  const wasUsd = (tkEntryUsd && tkEntryUsd.was) ? tkEntryUsd.was : cfg.price;
  const isWebViewUA = tbpIsSocialWebView();
  let savedBuyerEmail = "";
  try {
    const qEm = (new URLSearchParams(location.search || "").get("email") || "").trim();
    if (qEm && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(qEm)) {
      savedBuyerEmail = qEm.toLowerCase();
      sessionStorage.setItem("tbp_session_email", savedBuyerEmail);
      localStorage.setItem("tbp_buyer_email", savedBuyerEmail);
    } else {
      const sesEm = (sessionStorage.getItem("tbp_session_email") || "").trim();
      if (sesEm && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(sesEm)) {
        savedBuyerEmail = sesEm;
      }
    }
  } catch (_) {}
  const guaranteeTxt = {
    es: "🛡️ Garantía de Funcionamiento e Instalación (Soporte Técnico 1-a-1 <24h) · Cambio gratis de plataforma/idioma (7 días) · Respaldo técnico 48h ante falla comprobada",
    en: "🛡️ 100% Working & Setup Guarantee (1-on-1 Tech Support <24h) · Free platform/language swap (7 days) · 48h technical fix or full refund",
    de: "🛡️ Funktions- & Installationsgarantie (1-zu-1 Technik-Support <24h) · Kostenloser Plattformwechsel (7 Tage) · 48h Technik-Garantie",
    pt: "🛡️ Garantia de Funcionamento e Instalação (Suporte Técnico 1-a-1 <24h) · Troca grátis de plataforma (7 dias) · Respaldo técnico 48h",
    fr: "🛡️ Garantie d'Installation (Support Technique 1-à-1 <24h) · Changement de plateforme gratuit (7 jours) · Garantie technique 48h",
    it: "🛡️ Garanzia di Funzionamento (Supporto Tecnico 1-a-1 <24h) · Cambio piattaforma gratuito (7 giorni) · Garanzia tecnica 48h"
  }[currentLang] || "🛡️ 100% Working & Setup Guarantee (1-on-1 Tech Support <24h) · Free platform swap (7d) · 48h technical protection";

  const x90 = isXmas90Active();
  const tbpBannerTxt = () => {
    const pr = selectedCurrency === "mxn" ? `${wasMxn} → ${activeMxn}` : `${wasUsd} → ${activeUsd}`;
    if (x90) {
      return tx6({ es: `Edición Especial 2027 (-90%: ${pr})`, en: `2027 Special Offer (90% OFF: ${pr})`, de: `Sonderaktion 2027 (-90 %: ${pr})`, pt: `Edição Especial 2027 (-90%: ${pr})`, fr: `Offre Spéciale 2027 (-90 % : ${pr})`, it: `Offerta Speciale 2027 (-90%: ${pr})` });
    }
    return tx6({ es: `Edición Fundadores 2027 (-60%: ${pr})`, en: `2027 Founders Edition (60% OFF: ${pr})`, de: `Gründer-Edition 2027 (-60 %: ${pr})`, pt: `Edição Fundadores 2027 (-60%: ${pr})`, fr: `Édition Fondateurs 2027 (-60 % : ${pr})`, it: `Edizione Fondatori 2027 (-60%: ${pr})` });
  };
  const l50ModalBanner = l50 ? `
    <div id="l50ModalBanner" role="note" style="margin-bottom:10px;padding:7px 11px;border-radius:10px;background:#f4f8fc;border:1px solid #dce6f2;color:#0d2540;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.74rem;font-weight:700;">
      <span id="l50ModalBannerTxt">${x90 ? "✨" : "🔥"} ${tbpBannerTxt()}</span>
      <span style="background:#fff3e6;color:#c25600;border:1px solid #ffd5ad;padding:1px 7px;border-radius:999px;font-family:var(--font-mono);font-size:0.7rem;white-space:nowrap;">${x90 ? "-90%" : "-60%"}</span>
    </div>
  ` : "";

  const currSwitchHtml = `
    <div class="stripe-curr-switch" role="group" aria-label="${isEs ? "Moneda de pago" : "Payment currency"}">
      <button type="button" class="curr-opt ${selectedCurrency === "mxn" ? "active" : ""}" data-curr="mxn">🇲🇽 MXN · ${activeMxn}</button>
      <button type="button" class="curr-opt ${selectedCurrency === "usd" ? "active" : ""}" data-curr="usd">🌎 USD · ${activeUsd}</button>
    </div>
  `;
  const emailLblTxt = tx6({
    es: "Tu correo, ahí te llega la agenda al instante",
    en: "Your email — instant delivery goes here",
    de: "Deine E-Mail — Sofort-Zugang kommt hierhin",
    pt: "Seu e-mail — sua agenda chega aqui na hora",
    fr: "Votre e-mail — votre agenda arrive ici à l'instant",
    it: "La tua email — la tua agenda arriva qui subito"
  });
  const emailPhTxt = m.emailPh || (isEs ? "nombre@correo.com" : "name@email.com");
  const emailErrTxt = tx6({ es: "Ingresa un correo válido para enviarte tu descarga inmediata y respaldo 2028.", en: "Enter a valid email so we can deliver your instant download & 2028 backup.", de: "Bitte gib eine gültige E-Mail ein, damit wir dir Download und 2028-Backup senden können.", pt: "Informe um e-mail válido para enviarmos seu download imediato e backup 2028.", fr: "Saisissez un e-mail valide pour recevoir votre téléchargement et la sauvegarde 2028.", it: "Inserisci un'email valida per ricevere il download immediato e il backup 2028." });
  const emailNudgeTxt = tx6({ es: "Escribe tu correo arriba para entregarte tus archivos al instante y guardar tu enlace de pago.", en: "Enter your email above so we can deliver your files immediately & save your checkout link.", de: "Gib oben deine E-Mail ein, damit wir dir die Dateien sofort senden.", pt: "Digite seu e-mail acima para entregarmos seus arquivos na hora.", fr: "Saisissez votre e-mail ci-dessus pour recevoir vos fichiers immédiatement.", it: "Inserisci la tua email qui sopra per ricevere subito i file." });
  const emailReadyTxt = tx6({
    es: "✓ Listo, ahí te enviaremos tu acceso inmediato y Bono 2028.",
    en: "✓ Ready — your instant access & Free 2028 Bonus will arrive here.",
    de: "✓ Bereit — dein Sofort-Zugang & 2028-Bonus kommen an diese Adresse.",
    pt: "✓ Pronto — seu acesso imediato e Bônus 2028 chegarão aqui.",
    fr: "✓ Prêt — votre accès immédiat et le Bonus 2028 arriveront ici.",
    it: "✓ Pronto — l'accesso immediato e il Bonus 2028 arriveranno qui."
  });

  const preEmailHtml = `
    <div class="tbp-checkout-email-box">
      <label class="tbp-inline-email-lbl" for="tbpCheckoutEmail" style="margin-bottom:5px;">
        <span>${emailLblTxt}</span>
        <span class="tbp-opt-pill">${isEs ? "1 toque · opcional" : "1-tap · optional"}</span>
      </label>
      <div class="tbp-inline-email-field-wrap">
        <input id="tbpCheckoutEmail" name="email" type="email" autocomplete="email" inputmode="email"
          autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go"
          class="tbp-inline-email-input ${savedBuyerEmail ? "is-valid" : ""}"
          value="${savedBuyerEmail.replace(/"/g, "&quot;")}"
          placeholder="${emailPhTxt}" />
        <button type="button" class="tbp-inline-email-clear" id="tbpCheckoutEmailClear" aria-label="${isEs ? "Cambiar correo" : "Clear email"}" ${savedBuyerEmail ? "" : "hidden"}>✕</button>
      </div>
      <p id="tbpCheckoutEmailOk" class="tbp-email-ok-hint" ${savedBuyerEmail ? "" : "hidden"} style="margin-top:4px;">${emailReadyTxt}</p>
      <p id="tbpCheckoutEmailErr" role="alert" style="display:none;margin:4px 0 0;font-size:0.73rem;font-weight:700;color:#b45309;line-height:1.35;"></p>
    </div>
  `;
  const isAndroidWV = isWebViewUA && /Android/i.test(navigator.userAgent || "");
  const isTikTokAndroid = isAndroidWV && /BytedanceWebview|musical_ly|TikTok/i.test(navigator.userAgent || "");
  const isIosWV = isWebViewUA && /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  const webViewEscapeHtml = isWebViewUA ? `
    <div id="tbpWebViewPinza" style="margin:8px 0 6px;padding:10px 12px;border-radius:12px;background:#f4f8fc;border:1px solid #cbd5e1;text-align:left;">
      <div style="font-size:0.73rem;font-weight:800;color:#0d2540;margin-bottom:6px;">
        ${isTikTokAndroid
          ? (isEs ? "⚡ ¿Prefieres abrir fuera de TikTok para pagar con tarjetas guardadas?" : "⚡ Prefer opening outside TikTok to pay with saved cards?")
          : (isEs ? "⚡ ¿No tienes tu tarjeta a la mano en TikTok/IG? Abre con tus tarjetas guardadas:" : "⚡ Inside TikTok/IG without saved cards? Pay in 1 tap with autofill:")}
      </div>
      ${isIosWV ? `<p style="margin:0 0 6px;font-size:0.71rem;font-weight:700;color:#0d2540;line-height:1.35;">${isEs ? "En iPhone: toca ··· arriba a la derecha → Abrir en Safari (Apple Pay)" : "On iPhone: tap ··· top-right → Open in Safari (Apple Pay)"}</p>` : ""}
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${isAndroidWV ? `<button type="button" id="tbpChromeBreakoutBtn" style="width:100%;padding:9px 12px;border-radius:9px;border:1.5px solid #0d2540;background:#0d2540;color:#ffffff;font-size:0.78rem;font-weight:800;cursor:pointer;text-align:center;">${isTikTokAndroid ? (isEs ? "Abrir fuera de TikTok (copiar link / WhatsApp) →" : "Open outside TikTok (copy link / WhatsApp) →") : `🌐 ${isEs ? "Abrir pago en Google Chrome (Google Pay / Autorelleno)" : "Open Checkout in Google Chrome (Google Pay / Autofill)"} →`}</button>` : ""}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button type="button" id="tbpEmailLinkBtn" style="padding:8px 10px;border-radius:9px;border:1px solid #426eae;background:#ffffff;color:#0d2540;font-size:0.73rem;font-weight:800;cursor:pointer;">📩 ${isEs ? "Enviarme link al correo" : "Email me payment link"}</button>
          <button type="button" id="tbpCopyCheckoutLinkBtn" style="padding:8px 10px;border-radius:9px;border:1px solid #cbd5e1;background:#ffffff;color:#426eae;font-size:0.73rem;font-weight:800;cursor:pointer;">💬 ${isEs ? "Abrir vía WhatsApp" : "Send via WhatsApp"}</button>
        </div>
      </div>
      <p id="tbpWebViewPinzaMsg" style="display:none;margin:6px 0 0;font-size:0.72rem;font-weight:700;color:#166534;line-height:1.35;"></p>
    </div>
  ` : "";

  const teamsFieldsHtml = tierKey === "teams" ? `
    <div id="tbpTeamsMeta" style="margin:4px 0 8px;padding:9px 11px;border-radius:10px;background:#f8fafc;border:1px solid #dce3ec;">
      <div style="font-size:0.74rem;font-weight:800;color:#0d2540;margin-bottom:6px;">${tx6({ es: "Datos de tu equipo (opcionales, para tu factura)", en: "Your team details (optional, for your invoice)", de: "Teamdaten (optional, für Ihre Rechnung)", pt: "Dados da equipe (opcionais, para a nota fiscal)", fr: "Infos de votre équipe (facultatif, pour la facture)", it: "Dati del team (facoltativi, per la fattura)" })}</div>
      <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;">
        <input id="tbpTeamsSeats" type="number" min="1" max="500" inputmode="numeric" placeholder="${tx6({ es: "Nº de asientos (10)", en: "Seats (10)", de: "Anzahl Lizenzen (10)", pt: "Nº de assentos (10)", fr: "Nb de licences (10)", it: "N. licenze (10)" })}" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;font-size:0.82rem;" />
        <input id="tbpTeamsCompany" type="text" maxlength="120" autocomplete="organization" placeholder="${tx6({ es: "Empresa", en: "Company", de: "Firma", pt: "Empresa", fr: "Entreprise", it: "Azienda" })}" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;font-size:0.82rem;" />
      </div>
      <input id="tbpTeamsRfc" type="text" maxlength="20" autocapitalize="characters" placeholder="${tx6({ es: "RFC / ID fiscal para factura (opcional)", en: "Tax ID / RFC for invoice (optional)", de: "Steuer-ID für Rechnung (optional)", pt: "ID fiscal / RFC para nota (opcional)", fr: "N° fiscal / RFC pour facture (facultatif)", it: "Partita IVA / RFC per fattura (facoltativo)" })}" style="width:100%;box-sizing:border-box;margin-top:6px;padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;font-size:0.82rem;" />
    </div>
  ` : "";
  const tbpPayLogo = (name, label, cls) => `<img class="tbp-pay-logo ${cls || ""}" src="/assets/pay/${name}.svg" alt="${label}" loading="lazy" decoding="async" />`;
  const TBP_LOGO_STRIPE = tbpPayLogo("stripe", "Stripe", "is-stripe");
  const TBP_LOGO_PAYPAL = tbpPayLogo("paypal", "PayPal", "is-paypal");
  const payWithLbl = tx6({ es: "Pagar con", en: "Pay with", de: "Zahlen mit", pt: "Pagar com", fr: "Payer avec", it: "Paga con" });
  const payMethodsLbl = tx6({ es: "Paga con", en: "Pay with", de: "Zahle mit", pt: "Pague com", fr: "Payez avec", it: "Paga con" });
  const payMethodsAria = tx6({ es: "Métodos de pago aceptados con Stripe", en: "Payment methods accepted through Stripe", de: "Mit Stripe akzeptierte Zahlungsmethoden", pt: "Métodos de pagamento aceitos com Stripe", fr: "Moyens de paiement acceptés via Stripe", it: "Metodi di pagamento accettati con Stripe" });
  const payOrLbl = tx6({ es: "o", en: "or", de: "oder", pt: "ou", fr: "ou", it: "o" });
  const paySecureLbl = tx6({ es: "Pago seguro · SSL 256-bit", en: "Secure payment · SSL 256-bit", de: "Sichere Zahlung · SSL 256-Bit", pt: "Pagamento seguro · SSL 256-bit", fr: "Paiement sécurisé · SSL 256-bit", it: "Pagamento sicuro · SSL 256-bit" });
  // Un boton por forma de pago (mismo nivel que PayPal). Apple Pay solo donde el dispositivo lo soporta.
  const tbpHasApplePay = !!window.ApplePaySession;
  const tbpHasGooglePay = !tbpHasApplePay && !/iPhone|iPad|iPod/.test(navigator.userAgent);
  const tbpPayMethodBtn = (name, label, cls) =>
    `<button type="button" class="tbp-pay-btn tbp-pay-method" data-method="${name}" aria-label="${payWithLbl} ${label}"><span class="tbp-pay-lbl">${payWithLbl}</span>${tbpPayLogo(name, label, cls)}</button>`;
  const renderPayMethodLogos = (curr) =>
    `${tbpHasApplePay ? tbpPayMethodBtn("applepay", "Apple Pay") : ""}${tbpHasGooglePay ? tbpPayMethodBtn("googlepay", "Google Pay") : ""}${curr === "mxn" ? tbpPayMethodBtn("oxxo", "OXXO", "is-oxxo") : ""}`;
  const payCardLbl = tx6({ es: "Pagar con tarjeta", en: "Pay by card", de: "Mit Karte zahlen", pt: "Pagar com cartão", fr: "Payer par carte", it: "Paga con carta" });
  const payStripeNote = tx6({ es: "Tarjeta y billeteras: pago procesado por Stripe", en: "Cards and wallets are processed by Stripe", de: "Karten und Wallets werden über Stripe abgewickelt", pt: "Cartões e carteiras processados pela Stripe", fr: "Cartes et portefeuilles traités par Stripe", it: "Carte e wallet elaborati da Stripe" });
  const lockSvg = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;

  const paypalBtnHtml = `
    <div class="tbp-pay-or" id="tbpPaypalOr" hidden><span>${payOrLbl}</span></div>
    <button type="button" class="tbp-pay-btn" id="tbpPaypalBtn" hidden aria-label="${payWithLbl} PayPal">
      <span class="tbp-pay-lbl">${payWithLbl}</span>${TBP_LOGO_PAYPAL}<span class="tbp-pay-amt" id="tbpPaypalAmt"></span>
    </button>
    <p id="tbpPaypalHint" hidden style="margin:4px 0 0;text-align:center;font-size:0.68rem;color:#707070;line-height:1.3;">${tx6({ es: "Si dejas vacío el correo, tu acceso llega al de tu cuenta PayPal.", en: "If you leave the email empty, access goes to your PayPal account email.", de: "Ohne E-Mail kommt der Zugang an deine PayPal-E-Mail.", pt: "Se deixar o e-mail vazio, o acesso chega ao da sua conta PayPal.", fr: "Si l'e-mail est vide, l'accès arrive à celui de votre compte PayPal.", it: "Se lasci vuota l'email, l'accesso arriva a quella del tuo account PayPal." })}</p>
  `;

  const computeModalTotal = () => {
    const cat = getTbpPriceCatalog(selectedCurrency, l50);
    const tierEntry = cat[tierKey] || cat.suite;
    const totalNum = tierEntry.num;
    return { totalNum, display: formatTbpMoney(totalNum, selectedCurrency) };
  };

  const initTotals = (() => {
    const cat = getTbpPriceCatalog(selectedCurrency, l50);
    const tierEntry = cat[tierKey] || cat.suite;
    return { totalNum: tierEntry.num, display: formatTbpMoney(tierEntry.num, selectedCurrency) };
  })();

  ch.innerHTML = `
    ${pickerHtml}
    <div class="stripe-box">
      ${l50ModalBanner}
      ${currSwitchHtml}
      ${teamsFieldsHtml}
      <form id="tbpCheckoutEmailForm" class="tbp-checkout-email-form" method="post" action="#checkout" autocomplete="on" novalidate>
        ${preEmailHtml}
        <button type="submit" class="tbp-pay-btn tbp-pay-btn-primary" id="stripePayBtn" aria-label="${payCardLbl}">
          <span class="tbp-pay-lbl">${payCardLbl}</span><span class="tbp-pay-amt" id="stripePayAmt">${initTotals.display}</span><span class="tbp-pay-card-badges">${tbpPayLogo("visa", "Visa")}${tbpPayLogo("mastercard", "Mastercard")}</span><span class="tbp-pay-arrow">→</span>
        </button>
      </form>
      <div id="tbpExpress"></div>
      <div class="tbp-pay-methods" id="tbpPayLogos" aria-label="${payMethodsAria}">${renderPayMethodLogos(selectedCurrency)}</div>
      ${paypalBtnHtml}
      <p class="tbp-pay-note">${payStripeNote}</p>
      ${webViewEscapeHtml}
      <p id="stripeStatusMsg" class="stripe-status" style="display:none;"></p>
      <div class="stripe-guarantee-pill">${guaranteeTxt}</div>
      <div class="tbp-pay-secure">${lockSvg}<span>${paySecureLbl}</span></div>
      <p class="stripe-mxn-note">${isEs ? `Pago único ($0/mes) · Descarga CDN inmediata.` : `One-time payment ($0/month) · Instant CDN download.`}</p>
    </div>
    <div class="modal-help-strip">
      <span class="modal-help-label">${m.helpLbl}</span>
      <div class="modal-help-actions">
        <button type="button" class="modal-help-btn" id="modalAskSpecialistBtn">${m.askBtn}</button>
        <a class="modal-help-btn wa" id="tbpModalWa" href="https://wa.me/524421812822?text=${encodeURIComponent(tbpWaMsg(selectedCurrency))}" target="_blank" rel="noopener">${m.waBtn}</a>
      </div>
    </div>
  `;
  const cModalEl = document.getElementById("checkoutModal");
  window.hydrateTBPIcons?.(cModalEl || ch);

  let _lastModalCurr = selectedCurrency;
  const syncModalPricing = (forceExpress = false) => {
    const totals = computeModalTotal();
    const amtEl = document.getElementById("stripePayAmt");
    if (amtEl) amtEl.textContent = totals.display;
    const currChanged = _lastModalCurr !== selectedCurrency;
    if (currChanged || forceExpress) {
      _lastModalCurr = selectedCurrency;
      const logosEl = document.getElementById("tbpPayLogos");
      if (logosEl) logosEl.innerHTML = renderPayMethodLogos(selectedCurrency);
      scheduleExpress();
    }
    const waEl = document.getElementById("tbpModalWa");
    if (waEl) waEl.href = "https://wa.me/524421812822?text=" + encodeURIComponent(tbpWaMsg(selectedCurrency));
    const ppAmt = document.getElementById("tbpPaypalAmt");
    const ppHint = document.getElementById("tbpPaypalHint");
    const catU = getTbpPriceCatalog("usd", l50);
    const eU = catU[tierKey] || catU.suite;
    const usdStr = formatTbpMoney(eU.num, "usd");
    if (ppAmt) ppAmt.textContent = usdStr;
    if (ppHint) {
      ppHint.textContent = selectedCurrency === "mxn" && currentLang === "es"
        ? `PayPal cobra en ${usdStr}. Para pagar en MXN usa Tarjeta u OXXO.`
        : tx6({
            es: `Cobro único en ${usdStr}. Sin correo arriba, llega al de tu cuenta PayPal.`,
            en: `One-time charge in ${usdStr}. Leave email empty to use your PayPal email.`,
            de: `Einmalzahlung in ${usdStr}. Ohne E-Mail kommt der Zugang an PayPal.`,
            pt: `Cobrança única em ${usdStr}. Sem e-mail acima, chega ao do seu PayPal.`,
            fr: `Paiement unique en ${usdStr}. Sans e-mail, envoyé à celui de PayPal.`,
            it: `Addebito unico in ${usdStr}. Senza email, arriva a quella di PayPal.`
          });
    }
    const bannerTxt = document.getElementById("l50ModalBannerTxt");
    if (bannerTxt && l50) {
      bannerTxt.textContent = `${x90 ? "✨" : "🔥"} ${tbpBannerTxt()}`;
    }
    const upsellBtn = document.getElementById("upsellToSuiteBtn");
    if (upsellBtn) {
      const cat = getTbpPriceCatalog(selectedCurrency, l50);
      const diff = Math.max(1, cat.suite.num - (cat[tierKey]?.num || 0));
      const diffLbl = formatTbpMoney(diff, selectedCurrency);
      const sp = upsellBtn.querySelector("span:first-child");
      if (sp) {
        sp.textContent = isEs
          ? `💡 Por solo +${diffLbl} desbloquea las 5 Plataformas + Año 2028 Gratis`
          : `💡 For just +${diffLbl} unlock All 5 Platforms + FREE 2028 Year`;
      }
      const ctaSp = upsellBtn.querySelector(".upsell-cta");
      if (ctaSp) {
        ctaSp.textContent = isEs
          ? `Cambiar a Todo Incluido (${cat.suite.full}) →`
          : `Switch to All-In Suite (${cat.suite.full}) →`;
      }
    }
    const teamsUpsellBtn = document.getElementById("upsellToTeamsBtn");
    if (teamsUpsellBtn) {
      const cat = getTbpPriceCatalog(selectedCurrency, l50);
      const tCta = document.getElementById("upsellTeamsCta");
      if (tCta && cat.teams) {
        tCta.textContent = isEs
          ? `Cambiar a Licencia 10 Personas (${cat.teams.full}) →`
          : `Switch to 10-Seat License (${cat.teams.full}) →`;
      }
    }
  };
  syncModalPricing(false);

  document.getElementById("upsellToTeamsBtn")?.addEventListener("click", () => openCheckout("teams"));
  document.getElementById("backToSuiteFromTeamsBtn")?.addEventListener("click", () => openCheckout("suite"));
  document.getElementById("tbpModalWa")?.addEventListener("click", (ev) => {
    ev.preventDefault();
    const waUrl = ev.currentTarget.href;
    let opened = null;
    try { opened = window.open(waUrl, "_blank", "noopener,noreferrer"); } catch (_) { opened = null; }
    if (!opened && (isWebViewUA || /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent || ""))) {
      const host = document.querySelector("#checkoutModal .modal-help-strip") || document.getElementById("checkoutChannels");
      if (host) {
        let helper = document.getElementById("tbpModalWaHelper");
        if (!helper) {
          helper = document.createElement("div");
          helper.id = "tbpModalWaHelper";
          helper.style.cssText = "margin-top:8px;padding:9px 10px;border-radius:10px;background:#FFFFFF;border:1.5px solid #25D366;font-size:0.74rem;line-height:1.4;color:#0D2540;text-align:left;";
          host.appendChild(helper);
        }
        const safeHref = String(waUrl).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        helper.innerHTML =
          `<div style="font-weight:800;margin-bottom:5px;">${isEs ? "Tu pantalla de pago sigue abierta aquí:" : "Your checkout screen stays open right here:"}</div>` +
          `<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">` +
          `<a href="${safeHref}" target="_blank" rel="noopener noreferrer" style="padding:6px 10px;border-radius:8px;background:#25D366;color:#FFFFFF;font-weight:800;text-decoration:none;">${isEs ? "Abrir WhatsApp ↗" : "Open WhatsApp ↗"}</a>` +
          `<button type="button" id="tbpCopyWaPhoneBtn" style="padding:6px 10px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;color:#0D2540;font-weight:800;cursor:pointer;">${isEs ? "Copiar +52 442 181 2822" : "Copy +52 442 181 2822"}</button>` +
          `</div>`;
        const copyBtn = document.getElementById("tbpCopyWaPhoneBtn");
        if (copyBtn) {
          copyBtn.onclick = () => {
            const done = () => { copyBtn.textContent = isEs ? "Copiado ✓" : "Copied ✓"; };
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText("+524421812822").then(done).catch(done);
            } else {
              done();
            }
          };
        }
      }
    }
  });

  document.getElementById("modalAskSpecialistBtn")?.addEventListener("click", () => {
    document.getElementById("checkoutModal")?.classList.remove("open");
    window.openBrandConcierge?.({ tier: `${modalTitleText} (${cfg.price})` });
  });
  document.getElementById("l50ModalBanner")?.addEventListener("click", () => {
    const payEl = document.getElementById("stripePayBtn");
    if (!payEl) return;
    try { payEl.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (_) {}
    payEl.classList.remove("tbp-pay-pulse");
    void payEl.offsetWidth;
    payEl.classList.add("tbp-pay-pulse");
    try { payEl.focus({ preventScroll: true }); } catch (_) {}
  });

  // Wire interactive 1 / 3 product picker
  if (cfg.maxPick > 0) {
    const syncPickerUI = () => {
      document.querySelectorAll("#pickerList .picker-opt").forEach((b) => {
        const on = selected.includes(b.dataset.pid);
        b.classList.toggle("active", on);
        b.querySelector(".picker-check").textContent = on ? "✓" : "";
      });
      const cnt = document.getElementById("pickerCounter");
      if (cnt) cnt.textContent = `${selected.length} / ${cfg.maxPick}`;
    };
    document.querySelectorAll("#pickerList .picker-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.pid;
        if (cfg.maxPick === 1) {
          selected = [pid];
        } else if (selected.includes(pid)) {
          if (selected.length > 1) selected = selected.filter((x) => x !== pid);
        } else {
          if (selected.length >= cfg.maxPick) selected.shift();
          selected.push(pid);
        }
        syncPickerUI();
        scheduleExpress();
      });
    });
    document.getElementById("upsellToSuiteBtn")?.addEventListener("click", () => openCheckout("suite"));
  }

  ch.querySelectorAll(".curr-opt").forEach((cBtn) => {
    cBtn.addEventListener("click", () => {
      const nextCurr = cBtn.dataset.curr === "mxn" ? "mxn" : "usd";
      if (nextCurr === selectedCurrency) return;
      selectedCurrency = nextCurr;
      window.tbpSetPreferredCurrency(selectedCurrency, true);
      ch.querySelectorAll(".curr-opt").forEach((b) => b.classList.toggle("active", b === cBtn));
      syncModalPricing(true);
    });
  });

  syncModalPricing(false);

  const emailInputEl = document.getElementById("tbpCheckoutEmail");
  const emailErrEl = document.getElementById("tbpCheckoutEmailErr");
  // En Safari/Chrome normales el correo es opcional (1-tap Apple Pay / Google Pay). Dentro de WebViews sociales (TikTok/FB/IG) se requiere para entrega + enlace de respaldo.
  const validateCheckoutEmail = (opts) => {
    const requireEmail = Boolean(opts && opts.requireEmail);
    const raw = (emailInputEl?.value || "").trim();
    if (!raw) {
      if (requireEmail) {
        if (emailInputEl) {
          emailInputEl.style.borderColor = "#ff7a00";
          emailInputEl.style.background = "#fff8f1";
          try { emailInputEl.scrollIntoView({ block: "center" }); } catch (_) {}
          emailInputEl.focus();
        }
        if (emailErrEl) {
          emailErrEl.textContent = isEs
            ? "📧 Escribe tu correo arriba para entregarte tus archivos y enviarte también tu enlace de pago de respaldo antes de abrir Stripe."
            : emailNudgeTxt;
          emailErrEl.style.display = "block";
        }
        return { ok: false, email: "" };
      }
      if (emailErrEl) {
        emailErrEl.style.display = "none";
        emailErrEl.textContent = "";
      }
      return { ok: true, email: "" };
    }
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
    if (!ok) {
      if (emailInputEl) {
        emailInputEl.style.borderColor = "#dc2626";
        emailInputEl.style.background = "#fef2f2";
        try { emailInputEl.scrollIntoView({ block: "center" }); } catch (_) {}
        emailInputEl.focus();
      }
      if (emailErrEl) {
        emailErrEl.textContent = emailErrTxt;
        emailErrEl.style.display = "block";
      }
      return { ok: false, email: "" };
    }
    if (emailInputEl) {
      emailInputEl.style.borderColor = "#16a34a";
      emailInputEl.style.background = "#ffffff";
    }
    if (emailErrEl) {
      emailErrEl.style.display = "none";
      emailErrEl.textContent = "";
    }
    try {
      sessionStorage.setItem("tbp_session_email", raw);
      localStorage.setItem("tbp_buyer_email", raw);
    } catch (_) {}
    window.tbpBroadcastAutofillEmail?.(raw, emailInputEl);
    return { ok: true, email: raw };
  };
  // Guardado instantáneo al usar Autocompletar de 1 toque en iOS/Android o al salir del campo
  const saveCartEmail = () => {
    const raw = (emailInputEl?.value || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw)) return;
    try {
      sessionStorage.setItem("tbp_session_email", raw);
      localStorage.setItem("tbp_buyer_email", raw);
    } catch (_) {}
    window.tbpBroadcastAutofillEmail?.(raw, emailInputEl);
    const planKey = String(tierKey || "suite");
    const saveKey = raw + "|" + planKey;
    try {
      if (localStorage.getItem("tbp_cart_saved") === saveKey) return;
      localStorage.setItem("tbp_cart_saved", saveKey);
    } catch (_) {}
    let utm = "";
    try {
      const q = new URLSearchParams(location.search);
      const attr = (window.TBP_GET_ATTRIBUTION && window.TBP_GET_ATTRIBUTION()) || {};
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ttclid", "fbclid"];
      utm = keys
        .map((k) => [k, q.get(k) || attr[k] || ""])
        .filter(([, v]) => v)
        .map(([k, v]) => k + "=" + encodeURIComponent(String(v)))
        .join("&");
    } catch (_) {}
    try {
      fetch("https://thebestbrand-api-studio-production.up.railway.app/api/v1/tbp/cart/capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: raw, plan_id: planKey, lang: (document.documentElement.lang || "es").slice(0, 2), utm }),
        keepalive: true,
      }).catch(() => {});
      window.clarity?.("event", "autofill_modal_email_captured");
    } catch (_) {}
  };
  const emailOkEl = document.getElementById("tbpCheckoutEmailOk");
  const emailClearBtn = document.getElementById("tbpCheckoutEmailClear");
  let modalEmailDebounce = null;
  const syncModalEmailState = () => {
    const val = (emailInputEl?.value || "").trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
    if (emailClearBtn) emailClearBtn.hidden = !val;
    if (emailOkEl) emailOkEl.hidden = !valid;
    if (emailInputEl) emailInputEl.classList.toggle("is-valid", valid);
    if (valid) {
      clearTimeout(modalEmailDebounce);
      modalEmailDebounce = setTimeout(saveCartEmail, 320);
    }
  };
  emailClearBtn?.addEventListener("click", () => {
    if (!emailInputEl) return;
    emailInputEl.value = "";
    emailInputEl.classList.remove("is-valid");
    emailInputEl.style.borderColor = "";
    emailInputEl.style.background = "";
    if (emailOkEl) emailOkEl.hidden = true;
    emailClearBtn.hidden = true;
    try { sessionStorage.removeItem("tbp_session_email"); } catch (_) {}
    window.tbpBroadcastAutofillEmail?.("", emailInputEl);
    try { emailInputEl.focus(); } catch (_) {}
  });
  emailInputEl?.addEventListener("blur", saveCartEmail);
  emailInputEl?.addEventListener("change", () => { syncModalEmailState(); saveCartEmail(); });
  if (emailInputEl && emailInputEl.value) saveCartEmail();

  emailInputEl?.addEventListener("input", () => {
    if (emailErrEl && emailErrEl.style.display !== "none") {
      emailErrEl.style.display = "none";
      emailInputEl.style.borderColor = "";
      emailInputEl.style.background = "";
    }
    syncModalEmailState();
  });
  document.getElementById("tbpCheckoutEmailForm")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
  });

  const collectTeamsMeta = () => {
    if (tierKey !== "teams") return null;
    const g = (id) => (document.getElementById(id)?.value || "").trim();
    const seats = parseInt(g("tbpTeamsSeats"), 10);
    const meta = { seats: Number.isFinite(seats) && seats > 0 ? seats : null, company: g("tbpTeamsCompany"), rfc: g("tbpTeamsRfc").toUpperCase() };
    return (meta.seats || meta.company || meta.rfc) ? meta : null;
  };

  async function createStripeCheckoutSession(emailVal, copyOnly, ui) {
    const teamsMeta = collectTeamsMeta();
    let studioPrefs = null;
    try { studioPrefs = JSON.parse(localStorage.getItem("tbp_studio_prefs") || "null"); } catch (_) {}

    const resp = await fetch("https://thebestbrand-api-studio-production.up.railway.app/api/v1/tbp/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        plan_id: tierKey,
        selected_platforms: selected.length ? selected : ["ipad", "remarkable", "notion", "m365", "phone"],
        lang: currentLang,
        currency: selectedCurrency,
        email: emailVal,
        ...(ui ? { ui } : {}),
        offer_code: isLaunch50Active() ? "founders60" : "",
        ...(teamsMeta ? { teams_meta: teamsMeta } : {}),
        studio_prefs: studioPrefs || {},
        attribution: (window.TBP_GET_ATTRIBUTION && window.TBP_GET_ATTRIBUTION()) || {},
      }),
    });
    const data = await resp.json();
    if (ui) return resp.ok && data.client_secret ? { clientSecret: data.client_secret, sessionId: data.session_id } : null;
    if (resp.ok && data.ok && data.url) {
      const urlMatch = String(data.url).match(/cs_(?:live|test)_[A-Za-z0-9]+/);
      const sessionId = String(data.session_id || data.id || (urlMatch ? urlMatch[0] : "")).trim();
      if (copyOnly && navigator.clipboard) {
        try { await navigator.clipboard.writeText(data.url); } catch (_) {}
      }
      return { url: data.url, sessionId };
    }
    return null;
  }

  // Pago directo con Apple Pay / Google Pay. Solo planes sin seleccion de plataformas ni datos extra.
  // Agrupa redibujos y espera al siguiente frame pintado del modal para no penalizar INP
  function scheduleExpress() {
    clearTimeout(tbpExpressTimer);
    tbpExpressTimer = setTimeout(mountExpress, 180);
  }
  async function mountExpress() {
    const host = document.getElementById("tbpExpress");
    if (!host) return;
    const seq = ++tbpExpressSeq;
    host.innerHTML = "";
    if (tierKey === "teams" || tierKey === "suite_upgrade" || (cfg.maxPick > 0 && selected.length < cfg.maxPick) || !tbpWalletPossible()) return;
    try {
      const session = await createStripeCheckoutSession("", false, "elements");
      if (!session || !session.clientSecret || seq !== tbpExpressSeq) return;
      const box = document.createElement("div");
      host.appendChild(box);
      await tbpMountWallet({
        box,
        secret: session.clientSecret,
        getEmail: () => ((emailInputEl?.value || "").trim()),
        onReady: (state) => {
          const showAny = !!(state && state.any);
          const hideWalletFallback = !!(state && state.wallet);
          document.querySelectorAll('#tbpPayLogos [data-method="applepay"], #tbpPayLogos [data-method="googlepay"]').forEach((b) => { b.style.display = hideWalletFallback ? "none" : ""; });
          host.style.marginBottom = showAny ? "8px" : "";
        },
        onPay: () => {
          saveCartEmail();
          const totals = computeModalTotal();
          try { window.clarity?.("event", "checkout_wallet_confirm"); } catch (_) {}
          window.TBP_TRACK?.initiateCheckout(tierKey, cfg.titleEn || cfg.titleEs, totals.totalNum, selectedCurrency.toUpperCase(), { eventId: session.sessionId, email: (emailInputEl?.value || "").trim() });
        },
        onError: (msg) => { statusEl.style.display = "block"; statusEl.textContent = msg || m.selErr; },
      });
    } catch (_) { /* quedan los botones con redireccion */ }
  }
  scheduleExpress();

  const dispatchEmailCheckoutLinkBg = (emailVal, checkoutUrl) => {
    if (!emailVal || !checkoutUrl || !checkoutUrl.startsWith("https://checkout.stripe.com/")) return Promise.resolve(false);
    const totals = computeModalTotal();
    return fetch("https://thebestbrand-api-studio-production.up.railway.app/api/v1/tbp/cart/email-checkout-link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: emailVal,
        checkout_url: checkoutUrl,
        product: "thebestplanner_2027",
        plan_id: String(tierKey || "suite"),
        amount_label: totals.display || "",
        lang: currentLang,
      }),
      keepalive: true,
    }).then((r) => r.ok).catch(() => false);
  };

  const launchAndroidChromeIntent = (httpsUrl) => {
    // Strip any #fragment (e.g. Stripe #fid...) before #Intent; so Android Intent.parseUri never truncates on the first '#'
    const noHash = String(httpsUrl || "").split("#")[0];
    const clean = noHash.replace(/^https?:\/\//i, "");
    const intentUrl = `intent://${clean}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(noHash)};end`;
    let leftPage = false;
    const onVis = () => { if (document.hidden) leftPage = true; };
    document.addEventListener("visibilitychange", onVis, { once: true });
    window.location.href = intentUrl;
    setTimeout(() => {
      document.removeEventListener("visibilitychange", onVis);
      if (!leftPage) window.location.href = httpsUrl;
    }, 950);
  };

  const pinzaMsgEl = document.getElementById("tbpWebViewPinzaMsg");

  document.getElementById("tbpChromeBreakoutBtn")?.addEventListener("click", async (ev) => {
    if (cfg.maxPick > 0 && selected.length < cfg.maxPick) {
      statusEl.style.display = "block";
      statusEl.textContent = m.selErr;
      return;
    }
    const rawEm = (emailInputEl?.value || "").trim().toLowerCase();
    if (rawEm && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEm)) {
      saveCartEmail();
      createStripeCheckoutSession(rawEm, false).then((s) => {
        if (s && s.url) dispatchEmailCheckoutLinkBg(rawEm, s.url);
      }).catch(() => {});
    }
    const b = ev.currentTarget;
    const qOut = new URLSearchParams();
    qOut.set("checkout", String(tierKey || "suite"));
    qOut.set("currency", selectedCurrency);
    qOut.set("lang", currentLang);
    if (rawEm && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEm)) qOut.set("email", rawEm);
    try {
      const curQs = new URLSearchParams(location.search || "");
      const savedAttr = (window.TBP_GET_ATTRIBUTION && window.TBP_GET_ATTRIBUTION()) || {};
      ["fbclid", "ttclid", "gclid", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
        const v = curQs.get(k) || savedAttr[k] || "";
        if (v) qOut.set(k, String(v));
      });
    } catch (_) {}
    const breakoutUrl = `https://thebestplanner.app/${currentLang === "en" ? "en/" : ""}?${qOut.toString()}`;
    if (isTikTokAndroid) {
      try { window.clarity?.("event", "webview_tiktok_copy_link"); } catch (_) {}
      const showCopied = () => {
        if (pinzaMsgEl) {
          pinzaMsgEl.style.display = "block";
          pinzaMsgEl.textContent = isEs
            ? "Enlace copiado. Pégalo en Chrome o usa 'Abrir vía WhatsApp' abajo."
            : "Link copied. Paste it in Chrome or tap 'Send via WhatsApp' below.";
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(breakoutUrl).then(showCopied).catch(() => {
          try {
            const ta = document.createElement("textarea");
            ta.value = breakoutUrl;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
          } catch (_) {}
          showCopied();
        });
      } else {
        try {
          const ta = document.createElement("textarea");
          ta.value = breakoutUrl;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        } catch (_) {}
        showCopied();
      }
      return;
    }
    b.disabled = true;
    b.textContent = isEs ? "Abriendo Google Chrome..." : "Opening Google Chrome...";
    try { window.clarity?.("event", "webview_chrome_intent"); } catch (_) {}
    launchAndroidChromeIntent(breakoutUrl);
  });

  document.getElementById("tbpEmailLinkBtn")?.addEventListener("click", async (ev) => {
    if (cfg.maxPick > 0 && selected.length < cfg.maxPick) {
      statusEl.style.display = "block";
      statusEl.textContent = m.selErr;
      return;
    }
    const check = validateCheckoutEmail({ requireEmail: true });
    if (!check.ok) return;
    saveCartEmail();
    const b = ev.currentTarget;
    b.disabled = true;
    b.textContent = isEs ? "Enviando..." : "Sending...";
    try {
      const session = await createStripeCheckoutSession(check.email, true);
      if (session && session.url) {
        await dispatchEmailCheckoutLinkBg(check.email, session.url);
        try { window.clarity?.("event", "webview_email_link_sent"); } catch (_) {}
        b.textContent = isEs ? "✓ Enviado a tu correo" : "✓ Sent to your email";
        if (pinzaMsgEl) {
          pinzaMsgEl.style.display = "block";
          pinzaMsgEl.textContent = isEs
            ? `✓ Te enviamos el enlace a ${check.email}. Ábrelo desde tu app de Correo para pagar en Safari/Chrome con Apple Pay, Google Pay o tarjetas guardadas.`
            : `✓ Payment link sent to ${check.email}. Open it from your Mail app to pay in Safari/Chrome with Apple Pay, Google Pay or saved cards.`;
        }
        return;
      }
    } catch (_) {}
    b.disabled = false;
    b.textContent = isEs ? "📩 Enviarme link al correo" : "📩 Email me payment link";
  });

  document.getElementById("tbpCopyCheckoutLinkBtn")?.addEventListener("click", async (ev) => {
    if (cfg.maxPick > 0 && selected.length < cfg.maxPick) {
      statusEl.style.display = "block";
      statusEl.textContent = m.selErr;
      return;
    }
    const check = validateCheckoutEmail({ requireEmail: false });
    if (!check.ok) return;
    const emailVal = check.email;
    saveCartEmail();
    const b = ev.currentTarget;
    b.textContent = isEs ? "Generando enlace..." : "Generating link...";
    try {
      const session = await createStripeCheckoutSession(emailVal, true);
      if (session && session.url) {
        dispatchEmailCheckoutLinkBg(emailVal, session.url);
        try {
          window.clarity?.("event", "copy_checkout_link");
          if (typeof window.gtag === "function") window.gtag("event", "copy_checkout_link", { tier: tierKey });
        } catch (_) {}
        const lg = String((typeof currentLang !== "undefined" && currentLang) || (isEs ? "es" : "en")).slice(0, 2).toLowerCase();
        const waMap = {
          es: `Hola, quiero completar mi compra de TheBestPlanner 2027 (${emailVal}). Aquí está mi enlace de pago para abrirlo en Safari/Chrome: ${session.url}`,
          en: `Hi! Completing my TheBestPlanner 2027 order (${emailVal}). Direct Safari/Chrome payment link: ${session.url}`,
          pt: `Olá! Quero concluir minha compra do TheBestPlanner 2027 (${emailVal}). Link direto para abrir no Safari/Chrome: ${session.url}`,
          fr: `Bonjour ! Je finalise ma commande TheBestPlanner 2027 (${emailVal}). Lien direct Safari/Chrome : ${session.url}`,
          de: `Hallo! Ich schließe meine TheBestPlanner 2027 Bestellung ab (${emailVal}). Direkter Link für Safari/Chrome: ${session.url}`,
          it: `Ciao! Sto completando il mio ordine TheBestPlanner 2027 (${emailVal}). Link diretto per Safari/Chrome: ${session.url}`,
        };
        const waMsg = waMap[lg] || waMap.en;
        b.textContent = isEs ? "✓ Abriendo WhatsApp..." : "✓ Opening WhatsApp...";
        window.location.href = "https://wa.me/524421812822?text=" + encodeURIComponent(waMsg);
      } else {
        b.textContent = isEs ? "Usa el botón naranja abajo" : "Use main button below";
      }
    } catch (_) {
      b.textContent = isEs ? "Usa el botón naranja abajo" : "Use main button below";
    }
  });

  // Capability probe: PayPal stays hidden unless the server confirms it (fail-closed); deferred post-paint for crisp INP.
  const TBP_API_BASE = "https://thebestbrand-api-studio-production.up.railway.app";
  const runPostModalPaintTasks = () => {
    fetch(TBP_API_BASE + "/api/v1/tbp/paypal/config").then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (j && j.enabled === true) {
        const orEl = document.getElementById("tbpPaypalOr");
        if (orEl) orEl.hidden = false;
        const b = document.getElementById("tbpPaypalBtn");
        if (b) b.hidden = false;
        const h = document.getElementById("tbpPaypalHint");
        if (h) h.hidden = false;
        syncModalPricing();
      }
    }).catch(() => {});
    window.TBP_TRACK?.viewContent(tierKey, cfg.titleEn || cfg.titleEs, initTotals.totalNum, selectedCurrency.toUpperCase(), { triggerSource: "checkout_modal_open" });
  };

  const payBtn = document.getElementById("stripePayBtn");
  const statusEl = document.getElementById("stripeStatusMsg");
  document.getElementById("tbpPayLogos")?.addEventListener("click", (ev) => {
    if (ev.target.closest(".tbp-pay-method")) payBtn?.click();
  });
  payBtn.addEventListener("click", async () => {
    if (cfg.maxPick > 0 && selected.length < cfg.maxPick) {
      statusEl.style.display = "block";
      statusEl.textContent = m.selErr;
      return;
    }
    const check = validateCheckoutEmail({ requireEmail: false });
    if (!check.ok) {
      statusEl.style.display = "none";
      return;
    }
    const emailVal = check.email;
    if (emailVal) saveCartEmail();
    try { window.clarity?.("event", emailVal ? "checkout_email_captured" : "checkout_express_blank_email"); } catch (_) {}

    payBtn.disabled = true;
    statusEl.style.display = "block";
    statusEl.textContent = m.opening;
    const totals = computeModalTotal();

    // 1) Primary: Dynamic Stripe Checkout Session via Railway API (direct navigation in all browsers; WebView captures email + sends backup link before opening Stripe)
    try {
      const session = await createStripeCheckoutSession(emailVal, false);
      if (session && session.url) {
        if (isWebViewUA && emailVal) dispatchEmailCheckoutLinkBg(emailVal, session.url);
        const evId = session.sessionId || window.TBP_TRACK?.makeEventId?.("ic_" + tierKey) || ("ic_" + tierKey + "_" + Date.now());
        window.TBP_TRACK?.initiateCheckout(tierKey, cfg.titleEn || cfg.titleEs, totals.totalNum, selectedCurrency.toUpperCase(), {
          eventId: evId,
          email: emailVal,
        });
        await new Promise((r) => setTimeout(r, 90));
        window.location.href = session.url;
        return;
      }
    } catch (_) { /* Graceful fallback to live Stripe Payment Link */ }

    // 2) Fallback: Direct Stripe Payment Link (passes prefilled_email if entered & auto-applies INTRO50 promo code)
    if (cfg.stripePaymentLink) {
      const url = new URL(cfg.stripePaymentLink);
      if (emailVal) url.searchParams.set("prefilled_email", emailVal);
      if (isLaunch50Active()) url.searchParams.set("prefilled_promo_code", "INTRO50");
      const utmTag = window.TBP_TRACK?.getUtmTag?.() || "";
      const refParts = [tierKey, currentLang, ...(selected.length ? selected : ["all5"]), ...(utmTag ? [utmTag] : [])];
      url.searchParams.set("client_reference_id", refParts.join("_").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 180));
      url.searchParams.set("locale", currentLang === "pt" ? "pt-BR" : currentLang);
      const fbEvId = window.TBP_TRACK?.makeEventId?.("ic_pl_" + tierKey) || ("ic_pl_" + tierKey + "_" + Date.now());
      window.TBP_TRACK?.initiateCheckout(tierKey, cfg.titleEn || cfg.titleEs, totals.totalNum, selectedCurrency.toUpperCase(), {
        eventId: fbEvId,
        email: emailVal,
      });
      await new Promise((r) => setTimeout(r, 80));
      window.location.href = url.toString();
      return;
    }
    payBtn.disabled = false;
  });

  // PayPal (redirect flow, no JS SDK): create order -> approve_url -> PayPal -> empezar.html?paypal=1&token=<order_id> -> capture
  document.getElementById("tbpPaypalBtn")?.addEventListener("click", async () => {
    if (cfg.maxPick > 0 && selected.length < cfg.maxPick) {
      statusEl.style.display = "block";
      statusEl.textContent = m.selErr;
      return;
    }
    const check = validateCheckoutEmail({ requireEmail: false });
    if (!check.ok) { statusEl.style.display = "none"; return; }
    if (check.email) saveCartEmail();
    const ppBtn = document.getElementById("tbpPaypalBtn");
    ppBtn.disabled = true;
    statusEl.style.display = "block";
    statusEl.textContent = tx6({ es: "Abriendo PayPal...", en: "Opening PayPal...", de: "PayPal wird geöffnet...", pt: "Abrindo o PayPal...", fr: "Ouverture de PayPal...", it: "Apertura di PayPal..." });
    let studioPrefs = null;
    try { studioPrefs = JSON.parse(localStorage.getItem("tbp_studio_prefs") || "null"); } catch (_) {}
    try {
      const resp = await fetch(TBP_API_BASE + "/api/v1/tbp/paypal/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_id: tierKey,
          selected_platforms: selected.length ? selected : ["ipad", "remarkable", "notion", "m365", "phone"],
          lang: currentLang,
          email: check.email,
          offer_code: isLaunch50Active() ? "founders60" : "",
          ...(collectTeamsMeta() ? { teams_meta: collectTeamsMeta() } : {}),
          studio_prefs: studioPrefs || {},
          attribution: (window.TBP_GET_ATTRIBUTION && window.TBP_GET_ATTRIBUTION()) || {},
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data && data.approve_url) {
        try { window.TBP_TRACK?.initiateCheckout(tierKey, cfg.titleEn || cfg.titleEs, getTbpPriceCatalog("usd", l50)[tierKey]?.num || 0, "USD", { eventId: "ic_pp_" + (data.order_id || Date.now()), email: check.email }); } catch (_) {}
        await new Promise((r) => setTimeout(r, 80));
        window.location.href = data.approve_url;
        return;
      }
    } catch (_) {}
    ppBtn.disabled = false;
    statusEl.textContent = tx6({ es: "No pudimos abrir PayPal. Intenta con tarjeta o escríbenos por WhatsApp.", en: "We couldn't open PayPal. Try card payment or message us on WhatsApp.", de: "PayPal konnte nicht geöffnet werden. Bitte Karte nutzen oder WhatsApp schreiben.", pt: "Não foi possível abrir o PayPal. Use cartão ou fale no WhatsApp.", fr: "Impossible d'ouvrir PayPal. Essayez la carte ou écrivez-nous sur WhatsApp.", it: "Impossibile aprire PayPal. Usa la carta o scrivici su WhatsApp." });
  });

  if (cModalEl) cModalEl.classList.add("open");
  if (typeof window.requestAnimationFrame === "function") {
    window.requestAnimationFrame(() => setTimeout(runPostModalPaintTasks, 0));
  } else {
    setTimeout(runPostModalPaintTasks, 0);
  }
}

/* ---------- Init Everything on DOM Ready ---------- */
document.addEventListener("DOMContentLoaded", () => {
  window.tbpSetPreferredCurrency(window.tbpPreferredCurrency, false);
  // Direct jump to plan cards (#planes) with lazy-image layout settle guard
  document.querySelectorAll('a[href="#planes"], a[href="#precios"]').forEach((lnk) => {
    lnk.addEventListener("click", (ev) => {
      const target = document.getElementById("planes") || document.getElementById("precios");
      if (!target) return;
      ev.preventDefault();
      let userMoved = false;
      const cancel = () => { userMoved = true; };
      ["wheel", "touchstart", "keydown"].forEach((e) => window.addEventListener(e, cancel, { passive: true, once: true }));
      const scrollToPlans = (behavior) => {
        if (userMoved) return;
        target.classList.add("in-view");
        const nav = document.getElementById("mainNav");
        const offset = (nav ? nav.getBoundingClientRect().height : 72) + 14;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), behavior });
      };
      scrollToPlans("smooth");
      setTimeout(() => scrollToPlans("auto"), 420);
      setTimeout(() => scrollToPlans("auto"), 850);
    });
  });
  // 6-Language Switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });

  // Hero video controls + live ticking clock (preload="none" keeps mobile LCP fast; desktop auto-starts gently after paint)
  const heroVid = document.getElementById("heroVideo");
  function safePlayMedia(vid) {
    try {
      const p = vid && typeof vid.play === "function" ? vid.play() : null;
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }

  const playBtn = document.getElementById("heroPlayToggle");
  const restartBtn = document.getElementById("heroRestart");
  if (heroVid && playBtn && restartBtn) {
    const syncHeroPlayLbl = () => {
      const dict = getDict();
      playBtn.textContent = heroVid.paused ? dict.play_btn : dict.pause_btn;
    };
    heroVid.addEventListener("play", syncHeroPlayLbl);
    heroVid.addEventListener("pause", syncHeroPlayLbl);
    heroVid.addEventListener("timeupdate", () => {
      const s = Math.floor(heroVid.currentTime || 0);
      restartBtn.textContent = `↺ 00:${String(s).padStart(2, "0")}`;
    });
    playBtn.addEventListener("click", () => {
      if (heroVid.paused) {
        safePlayMedia(heroVid);
      } else {
        heroVid.pause();
      }
    });
    restartBtn.addEventListener("click", () => {
      heroVid.currentTime = 0;
      safePlayMedia(heroVid);
    });
    const isSocialWV = /Instagram|FBAN|FBAV|FBIOS|FB_IAB|BytedanceWebview|TikTok/i.test(navigator.userAgent || "");
    if (!isSocialWV && window.innerWidth > 768) {
      window.addEventListener("load", () => {
        setTimeout(() => safePlayMedia(heroVid), 800);
      }, { once: true });
    }
  }

  // Ensure Studio video autoplays cleanly when visible
  const studioVid = document.getElementById("studioVideo");
  if (studioVid && "IntersectionObserver" in window) {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) safePlayMedia(studioVid);
      });
    }, { threshold: 0.2 });
    vio.observe(studioVid);
  }

  // Edition switcher
  document.querySelectorAll(".edition-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      setActiveEdition(pill.dataset.edition, 0);
      renderInspector();
    });
  });

  // Cover swapper (instant 0ms crossfade across preloaded lossless PNG covers)
  document.querySelectorAll(".cover-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.cover;
      document.querySelectorAll(".cover-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".cover-slide").forEach((img) => {
        img.classList.toggle("active", img.dataset.coverId === targetId);
      });
    });
  });

  // Executive Blocks Lightbox
  const lb = document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lightboxImg");
  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lbImg.src = btn.getAttribute("data-lightbox");
      lb.classList.add("open");
    });
  });
  document.getElementById("lightboxClose").addEventListener("click", () => lb.classList.remove("open"));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });

  // Checkout Modal triggers
  const cModal = document.getElementById("checkoutModal");
  document.querySelectorAll("[data-checkout]").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      if (btn.getAttribute("type") === "submit") ev.preventDefault();
      openCheckout(btn.getAttribute("data-checkout"));
    });
  });
  document.getElementById("modalClose").addEventListener("click", () => cModal.classList.remove("open"));
  cModal.addEventListener("click", (e) => { if (e.target === cModal) cModal.classList.remove("open"); });

  // iOS 1-Tap Native Contact Autofill inline boxes (Hero & #planes)
  (function initTbpInlineAutofillForms() {
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const COPY = {
      es: { lbl: "Tu correo, ahí te llega la agenda al instante", opt: "1 toque · opcional", ph: "nombre@correo.com", ok: "✓ Listo, ahí te llegará tu acceso inmediato.", planesBtn: "Continuar con Suite →" },
      en: { lbl: "Your email — instant delivery goes here", opt: "1-tap · optional", ph: "name@email.com", ok: "✓ Ready — your instant access will arrive here.", planesBtn: "Continue with Suite →" },
      de: { lbl: "Deine E-Mail — Sofort-Zugang kommt hierhin", opt: "1 Tipp · optional", ph: "name@email.de", ok: "✓ Bereit — dein Sofort-Zugang kommt hierhin.", planesBtn: "Weiter mit Suite →" },
      pt: { lbl: "Seu e-mail — sua agenda chega aqui na hora", opt: "1 toque · opcional", ph: "nome@email.com", ok: "✓ Pronto — seu acesso imediato chegará aqui.", planesBtn: "Continuar com Suite →" },
      fr: { lbl: "Votre e-mail — votre agenda arrive ici à l'instant", opt: "1 geste · facultatif", ph: "nom@email.fr", ok: "✓ Prêt — votre accès immédiat arrivera ici.", planesBtn: "Continuer avec Suite →" },
      it: { lbl: "La tua email — la tua agenda arriva qui subito", opt: "1 tocco · facoltativo", ph: "nome@email.it", ok: "✓ Pronto — il tuo accesso immediato arriverà qui.", planesBtn: "Continua con Suite →" },
    };
    const fields = [
      { formId: "tbpHeroEmailForm", inputId: "tbpHeroEmail", clearId: "tbpHeroEmailClear", okId: "tbpHeroEmailOk", lblTxtId: "tbpHeroEmailLblTxt", optId: "tbpHeroEmailOpt" },
      { formId: "tbpPlanesEmailForm", inputId: "tbpPlanesEmail", clearId: "tbpPlanesEmailClear", okId: "tbpPlanesEmailOk", lblTxtId: "tbpPlanesEmailLblTxt", optId: "tbpPlanesEmailOpt", btnId: "tbpPlanesEmailBtn" },
    ];
    let captureTimer = null;
    const captureInlineEmail = (rawEmail) => {
      const clean = String(rawEmail || "").trim().toLowerCase();
      if (!EMAIL_RE.test(clean)) return;
      try {
        sessionStorage.setItem("tbp_session_email", clean);
        localStorage.setItem("tbp_buyer_email", clean);
      } catch (_) {}
      const saveKey = clean + "|suite";
      try {
        if (localStorage.getItem("tbp_cart_saved") === saveKey) return;
        localStorage.setItem("tbp_cart_saved", saveKey);
      } catch (_) {}
      let utm = "";
      try {
        const q = new URLSearchParams(location.search);
        const attr = (window.TBP_GET_ATTRIBUTION && window.TBP_GET_ATTRIBUTION()) || {};
        utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ttclid", "fbclid"]
          .map((k) => [k, q.get(k) || attr[k] || ""])
          .filter(([, v]) => v)
          .map(([k, v]) => k + "=" + encodeURIComponent(String(v)))
          .join("&");
      } catch (_) {}
      try {
        fetch("https://thebestbrand-api-studio-production.up.railway.app/api/v1/tbp/cart/capture", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: clean, plan_id: "suite", lang: (currentLang || "es").slice(0, 2), utm }),
          keepalive: true,
        }).catch(() => {});
        window.clarity?.("event", "inline_autofill_email_captured");
      } catch (_) {}
    };

    const updateFieldVisual = (f) => {
      const inp = document.getElementById(f.inputId);
      if (!inp) return;
      const val = (inp.value || "").trim();
      const valid = EMAIL_RE.test(val);
      inp.classList.toggle("is-valid", valid);
      const clr = document.getElementById(f.clearId);
      if (clr) clr.hidden = !val;
      const ok = document.getElementById(f.okId);
      if (ok) ok.hidden = !valid;
    };

    window.tbpBroadcastAutofillEmail = (val, originEl) => {
      fields.forEach((f) => {
        const inp = document.getElementById(f.inputId);
        if (inp && inp !== originEl) inp.value = val;
        updateFieldVisual(f);
      });
      const modalInp = document.getElementById("tbpCheckoutEmail");
      if (modalInp && modalInp !== originEl) {
        modalInp.value = val;
        const valid = EMAIL_RE.test((val || "").trim());
        modalInp.classList.toggle("is-valid", valid);
        const mClr = document.getElementById("tbpCheckoutEmailClear");
        if (mClr) mClr.hidden = !val;
        const mOk = document.getElementById("tbpCheckoutEmailOk");
        if (mOk) mOk.hidden = !valid;
      }
      const smpInp = document.getElementById("tbpSampleEmail");
      if (smpInp && smpInp !== originEl && val) smpInp.value = val;
    };

    const syncInlineLangCopy = (lg) => {
      const c = COPY[(lg || currentLang || "es").slice(0, 2).toLowerCase()] || COPY.en;
      fields.forEach((f) => {
        const lt = document.getElementById(f.lblTxtId);
        if (lt) lt.textContent = c.lbl;
        const op = document.getElementById(f.optId);
        if (op) op.textContent = c.opt;
        const inp = document.getElementById(f.inputId);
        if (inp) inp.placeholder = c.ph;
        const ok = document.getElementById(f.okId);
        if (ok) ok.textContent = c.ok;
        if (f.btnId) {
          const b = document.getElementById(f.btnId);
          if (b) b.textContent = c.planesBtn;
        }
      });
    };

    let initSes = "";
    try {
      const qEm = (new URLSearchParams(location.search || "").get("email") || "").trim();
      const sEm = (sessionStorage.getItem("tbp_session_email") || "").trim();
      const cand = qEm || sEm;
      if (EMAIL_RE.test(cand)) initSes = cand.toLowerCase();
    } catch (_) {}

    fields.forEach((f) => {
      const form = document.getElementById(f.formId);
      const inp = document.getElementById(f.inputId);
      const clr = document.getElementById(f.clearId);
      if (!inp) return;
      if (initSes) inp.value = initSes;
      updateFieldVisual(f);

      const onChanged = (immediate) => {
        const val = (inp.value || "").trim();
        updateFieldVisual(f);
        window.tbpBroadcastAutofillEmail?.(val, inp);
        if (EMAIL_RE.test(val)) {
          try {
            sessionStorage.setItem("tbp_session_email", val.toLowerCase());
            localStorage.setItem("tbp_buyer_email", val.toLowerCase());
          } catch (_) {}
          clearTimeout(captureTimer);
          if (immediate) captureInlineEmail(val);
          else captureTimer = setTimeout(() => captureInlineEmail(val), 320);
        }
      };

      inp.addEventListener("input", () => onChanged(false));
      inp.addEventListener("change", () => onChanged(true));
      inp.addEventListener("blur", () => onChanged(true));

      clr?.addEventListener("click", () => {
        inp.value = "";
        try { sessionStorage.removeItem("tbp_session_email"); } catch (_) {}
        window.tbpBroadcastAutofillEmail?.("", inp);
        updateFieldVisual(f);
        try { inp.focus(); } catch (_) {}
      });

      form?.addEventListener("submit", (ev) => {
        ev.preventDefault();
        onChanged(true);
        if (!cModal.classList.contains("open")) openCheckout("suite");
      });
    });

    syncInlineLangCopy(currentLang);
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.addEventListener("click", () => setTimeout(() => syncInlineLangCopy(b.dataset.lang), 0));
    });
  })();

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((q) => {
    q.addEventListener("click", () => {
      q.parentElement.classList.toggle("open");
    });
  });

  // Scroll Progress + Adaptive Dark/Light Nav + Mobile Sticky CTA (rAF-throttled, GPU-composited)
  const bar = document.getElementById("scrollProgress");
  const nav = document.getElementById("mainNav");
  const mSticky = document.getElementById("mobileStickyCta");
  const darkSections = Array.from(document.querySelectorAll("[data-dark-nav='true']"));
  let scrollRafPending = false;
  let lastNavCheckTs = 0;

  if (nav && darkSections.length > 0 && typeof IntersectionObserver === "function") {
    const visibleDark = new Set();
    const darkIo = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) visibleDark.add(en.target);
        else visibleDark.delete(en.target);
      });
      nav.classList.toggle("is-dark-section", visibleDark.size > 0);
    }, { rootMargin: "-44px 0px -90% 0px", threshold: 0 });
    darkSections.forEach((sec) => darkIo.observe(sec));
  }
  window.addEventListener("scroll", () => {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      const sc = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) {
        const ratio = max > 0 ? Math.min(1, Math.max(0, sc / max)) : 0;
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (mSticky) mSticky.classList.toggle("visible", sc > 120);
    });
  }, { passive: true });

  // Choreographed Scroll Reveal Observer
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in-view");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Interactive Signature Style Gallery cards & Hero Platform chips jump smoothly (respecting active language!)
  document.querySelectorAll("[data-jump-edition]").forEach((btn) => {
    btn.addEventListener("click", () => {
      let ed = btn.getAttribute("data-jump-edition");
      let pgIdx = 0;
      const jumpPg = btn.getAttribute("data-jump-page");
      if (jumpPg && EDITIONS[ed]) { const ix = EDITIONS[ed].pages.findIndex((pp) => pp.id === jumpPg); if (ix >= 0) pgIdx = ix; }
      if (btn.classList.contains("brand-chip-btn") && (ed === "cobalt_es" || ed === "midnight_es") && currentLang !== "es") {
        if (currentLang === "en") { pgIdx = (ed === "midnight_es") ? 3 : 0; ed = "obsidian_en"; }
        else {
          ed = "intl6";
          pgIdx = { de: 0, pt: 1, fr: 2, it: 3 }[currentLang] || 0;
        }
      }
      if (EDITIONS[ed]) {
        setActiveEdition(ed, pgIdx);
        renderInspector();
        const target = document.getElementById("inspector");
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  document.querySelectorAll("[data-jump-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sel = btn.getAttribute("data-jump-target");
      const target = sel ? document.querySelector(sel) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.remove("tbp-focus-pulse");
        requestAnimationFrame(() => target.classList.add("tbp-focus-pulse"));
      }
    });
  });

  initCurtain();
  const isEnRoute = tbpIsEnRoute();
  const urlLang = (new URLSearchParams(location.search).get("lang") || "").slice(0, 2).toLowerCase();
  let savedLang = "";
  try { savedLang = (localStorage.getItem("tbp_lang_v1") || "").slice(0, 2).toLowerCase(); } catch (_) {}
  const navLang = (navigator.language || "es").slice(0, 2).toLowerCase();
  const supported = ["es", "en", "de", "pt", "fr", "it"];
  const initLang = supported.includes(urlLang)
    ? urlLang
    : (isEnRoute ? "en" : (supported.includes(savedLang) ? savedLang : (supported.includes(navLang) ? navLang : "es")));
  applyLang(initLang, true);

  // Auto-open checkout modal when arriving from Studio (estudio.html?checkout=suite|single)
  const autoCheckout = (new URLSearchParams(location.search).get("checkout") || "").toLowerCase();
  if (autoCheckout && CHECKOUT_LINKS[autoCheckout]) {
    setTimeout(() => openCheckout(autoCheckout), 220);
  }

});
