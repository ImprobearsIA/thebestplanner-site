/* ==========================================================================
   THEBESTPLANNER 2027 — Interactive 6-Language Executive Storefront Engine
   ========================================================================== */

const TBP_LAUNCH50_END_MS = 1797314400000; // Tue Dec 15, 2026 00:00:00 CST (end of Mon Dec 14)
(function persistOfferParam() {
  try {
    const sp = new URLSearchParams(window.location.search || "");
    const ofr = (sp.get("offer") || sp.get("promo") || "").toLowerCase();
    if (ofr === "intro50" || ofr === "launch50") {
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
function tbpDetectPreferredCurrency() {
  try {
    const sp = new URLSearchParams(window.location.search || "");
    const qCurr = (sp.get("currency") || "").toLowerCase();
    if (qCurr === "mxn" || qCurr === "usd") {
      localStorage.setItem("tbp_pref_currency", qCurr);
      return qCurr;
    }
    const saved = localStorage.getItem("tbp_pref_currency");
    if (saved === "mxn" || saved === "usd") return saved;
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").toLowerCase();
    if (/mexico|monterrey|cancun|tijuana|merida|chihuahua|mazatlan|hermosillo|matamoros|ojinaga|bahia_banderas/.test(tz)) return "mxn";
    if ((navigator.language || "").toLowerCase() === "es-mx") return "mxn";
  } catch (_) {}
  return "usd";
}
window.tbpPreferredCurrency = tbpDetectPreferredCurrency();
window.tbpSetPreferredCurrency = function (curr) {
  const c = curr === "mxn" ? "mxn" : "usd";
  window.tbpPreferredCurrency = c;
  try { localStorage.setItem("tbp_pref_currency", c); } catch (_) {}
  try { if (typeof window.clarity === "function") window.clarity("event", "tbp_currency_" + c); } catch (_) {}
  const l50 = isLaunch50Active();
  const map = {
    single: c === "mxn" ? (l50 ? "$169 MXN" : "$339 MXN") : (l50 ? "$8.50 USD" : "$17 USD"),
    pack3: c === "mxn" ? (l50 ? "$289 MXN" : "$579 MXN") : (l50 ? "$14.50 USD" : "$29 USD"),
    suite: c === "mxn" ? (l50 ? "$389 MXN" : "$779 MXN") : (l50 ? "$19.50 USD" : "$39 USD"),
    teams: c === "mxn" ? (l50 ? "$989 MXN" : "$1,979 MXN") : (l50 ? "$49.50 USD" : "$99 USD"),
  };
  document.querySelectorAll("[data-tbp-price-tier]").forEach((el) => {
    const tk = el.getAttribute("data-tbp-price-tier");
    if (map[tk]) el.textContent = map[tk];
  });
  document.querySelectorAll("[data-tbp-curr-pill]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tbp-curr-pill") === c);
  });
};
function formatLaunch50Clock() {
  const diff = Math.max(0, TBP_LAUNCH50_END_MS - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const p2 = (n) => String(n).padStart(2, "0");
  return d > 0 ? `${d}d ${p2(h)}h ${p2(m)}m ${p2(s)}s` : `${p2(h)}h ${p2(m)}m ${p2(s)}s`;
}

const CHECKOUT_LINKS = {
  single: {
    price: "$17 USD",
    priceMxn: "$339 MXN",
    priceL50: "$8.50 USD",
    priceMxnL50: "$169 MXN",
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
    priceL50: "$14.50 USD",
    priceMxnL50: "$289 MXN",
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
    priceL50: "$19.50 USD",
    priceMxnL50: "$389 MXN",
    maxPick: 0,
    titleEs: "Suite Completa Todo Incluido 2027 + Regalo 2028 Gratis",
    titleEn: "Complete All-in-One Suite 2027 + FREE 2028 Gift",
    stripePaymentLink: "https://buy.stripe.com/00w7sL6rVbdz8VF9j7a7C02",
    etsyUrl: "https://improbearsai.etsy.com",
  },
  teams: {
    price: "$99 USD",
    priceMxn: "$1,979 MXN",
    priceL50: "$49.50 USD",
    priceMxnL50: "$989 MXN",
    maxPick: 0,
    titleEs: "Licencia Corporativa Equipos (10 Personas)",
    titleEn: "Corporate Teams License (10 Users)",
    stripePaymentLink: "https://buy.stripe.com/00w7sLaIbftP2xhdzna7C03",
    etsyUrl: "https://improbearsai.etsy.com",
  },
};

const PICKABLE_PRODUCTS = [
  { id: "ipad", logo: "goodnotes", es: "iPad & Tablets V2 (50 PDFs: Vertical, Horizontal, Zurdos, Letra Grande +30%, iPad Mini + 390 Stickers)", en: "iPad & Tablets V2 (50 PDFs: Portrait, Landscape, Left-Handed, Large Print +30%, iPad Mini + 390 Stickers)" },
  { id: "notion", logo: "notion", es: "Notion OS 2027 V2 (Duplicar en 1 Clic EN+ES · <250 bloques · 3 Temas + 5 Widgets en Vivo)", en: "Notion OS 2027 V2 (1-Click Duplicate EN+ES · <250 Blocks · 3 Themes + 5 Live Widgets)" },
  { id: "m365", logo: "excel", es: "Excel & Google Sheets V2 (22 Hojas · 6,119 Fórmulas · 15 Monedas) + OneNote Ultimate (4 Ediciones)", en: "Excel & Google Sheets V2 (22 Tabs · 6,119 Formulas · 15 Currencies) + OneNote Ultimate (4 Editions)" },
  { id: "remarkable", logo: "remarkable", es: "E-Ink Pro Pack V2 (7 Dispositivos: Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", en: "E-Ink Pro Pack V2 (7 Devices: Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)" },
  { id: "phone", logo: "apple", es: "Teléfono 9:16 Rellenable (Claro/OLED) + Imprimible Dúplex Carta/A4 (Letra Estándar y Grande +30%)", en: "Fillable Phone Pocket 9:16 (Light/OLED) + Duplex Printable Letter/A4 (Standard & Large Print +30%)" },
];

/* ---------- Interactive Page Inspector Data ---------- */
const EDITIONS = {
  cobalt_es: {
    bezelClass: "",
    pages: [
      { id: "daily", num: "P.092", titleKey: "daily", src: "assets/screens/cobalt_daily.jpg",
        hotspots: [
          { x: 89.2, y: 8.6, tKey: "gcal_t", dKey: "gcal_d" },
          { x: 47.0, y: 20.0, tKey: "key3_t", dKey: "key3_d" },
          { x: 78.0, y: 45.0, tKey: "grid_t", dKey: "grid_d" },
        ]
      },
      { id: "hub", num: "P.002", titleKey: "hub", src: "assets/screens/cobalt_hub.jpg",
        hotspots: [
          { x: 64.0, y: 29.0, tKey: "q14_t", dKey: "q14_d" },
          { x: 22.0, y: 66.0, tKey: "biz_t", dKey: "biz_d" },
        ]
      },
      { id: "cover", num: "P.001", titleKey: "cover", src: "assets/screens/cobalt_cover.jpg", hotspots: [] },
      { id: "year", num: "P.003", titleKey: "year", src: "assets/screens/cobalt_year.jpg", hotspots: [] },
      { id: "okrs", num: "P.005", titleKey: "okrs", src: "assets/screens/cobalt_okrs.jpg", hotspots: [] },
      { id: "jan", num: "P.015", titleKey: "jan", src: "assets/screens/cobalt_jan.jpg", hotspots: [] },
      { id: "habits", num: "P.016", titleKey: "habits", src: "assets/screens/cobalt_habits.jpg", hotspots: [] },
      { id: "week", num: "P.039", titleKey: "week", src: "assets/screens/cobalt_week.jpg", hotspots: [] },
      { id: "project", num: "P.460", titleKey: "project", src: "assets/screens/cobalt_project.jpg", hotspots: [] },
      { id: "meeting", num: "P.467", titleKey: "meeting", src: "assets/screens/cobalt_meeting.jpg", hotspots: [] },
      { id: "reset", num: "P.004", titleKey: "reset", src: "assets/screens/v3_brain_dump.jpg", hotspots: [] },
    ],
  },
  midnight_es: {
    bezelClass: "",
    pages: [
      { id: "daily", num: "P.092", titleKey: "mid_daily", src: "assets/screens/midnight_daily.jpg",
        hotspots: [
          { x: 97.5, y: 17.5, tKey: "oled_tab_t", dKey: "oled_tab_d" },
          { x: 89.2, y: 8.6, tKey: "oled_cal_t", dKey: "oled_cal_d" },
        ]
      },
      { id: "hub", num: "P.002", titleKey: "mid_hub", src: "assets/screens/midnight_hub.jpg", hotspots: [] },
      { id: "cover", num: "P.001", titleKey: "mid_cover", src: "assets/screens/midnight_cover.jpg", hotspots: [] },
      { id: "jan", num: "P.015", titleKey: "mid_jan", src: "assets/screens/midnight_jan.jpg", hotspots: [] },
      { id: "week", num: "P.039", titleKey: "mid_week", src: "assets/screens/midnight_week.jpg", hotspots: [] },
      { id: "meeting", num: "P.467", titleKey: "mid_meeting", src: "assets/screens/midnight_meeting.jpg", hotspots: [] },
    ],
  },
  blush_pastel: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "assets/screens/style_blush_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "assets/screens/style_blush_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "assets/screens/style_blush_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "assets/screens/style_blush_hub.jpg", hotspots: [] },
    ],
  },
  aesthetic_beige: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "assets/screens/style_beige_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "assets/screens/style_beige_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "assets/screens/style_beige_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "assets/screens/style_beige_hub.jpg", hotspots: [] },
    ],
  },
  rainbow_classic: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "assets/screens/style_rainbow_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "assets/screens/style_rainbow_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "assets/screens/style_rainbow_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "assets/screens/style_rainbow_hub.jpg", hotspots: [] },
    ],
  },
  paper_ring: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "assets/screens/style_paper_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "assets/screens/style_paper_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "assets/screens/style_paper_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "assets/screens/style_paper_hub.jpg", hotspots: [] },
    ],
  },
  moleskine: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "cover", src: "assets/screens/style_moleskine_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.106", titleKey: "daily", src: "assets/screens/style_moleskine_daily.jpg", hotspots: [] },
      { id: "jan", num: "P.016", titleKey: "jan", src: "assets/screens/style_moleskine_jan.jpg", hotspots: [] },
      { id: "hub", num: "P.002", titleKey: "hub", src: "assets/screens/style_moleskine_hub.jpg", hotspots: [] },
    ],
  },
  obsidian_en: {
    bezelClass: "",
    pages: [
      { id: "daily", num: "P.092", titleKey: "en_daily", src: "assets/screens/en_obsidian_daily.jpg",
        hotspots: [
          { x: 9.0, y: 27.0, tKey: "en12_t", dKey: "en12_d" },
          { x: 89.2, y: 8.6, tKey: "en_cal_t", dKey: "en_cal_d" },
        ]
      },
      { id: "hub", num: "P.002", titleKey: "en_hub", src: "assets/screens/en_obsidian_hub.jpg", hotspots: [] },
      { id: "cover", num: "P.001", titleKey: "en_cover", src: "assets/screens/en_obsidian_cover.jpg", hotspots: [] },
      { id: "dark_en", num: "P.092", titleKey: "en_dark", src: "assets/screens/en_midnight_daily.jpg", hotspots: [] },
    ],
  },
  intl6: {
    bezelClass: "",
    pages: [
      { id: "de", num: "DE", titleKey: "de_daily", src: "assets/screens/de_daily.jpg",
        hotspots: [{ x: 18.0, y: 9.0, tKey: "intl_de_t", dKey: "intl_de_d" }]
      },
      { id: "pt", num: "PT", titleKey: "pt_hub", src: "assets/screens/pt_hub_oled.jpg",
        hotspots: [{ x: 24.0, y: 26.0, tKey: "intl_pt_t", dKey: "intl_pt_d" }]
      },
      { id: "fr", num: "FR", titleKey: "fr_daily", src: "assets/screens/fr_daily.jpg",
        hotspots: [{ x: 18.0, y: 9.0, tKey: "intl_fr_t", dKey: "intl_fr_d" }]
      },
      { id: "it", num: "IT", titleKey: "it_daily", src: "assets/screens/it_daily_oled.jpg",
        hotspots: [{ x: 18.0, y: 9.0, tKey: "intl_it_t", dKey: "intl_it_d" }]
      },
    ],
  },
  zurdos: {
    bezelClass: "is-portrait",
    pages: [
      { id: "daily", num: "P.092", titleKey: "z_daily", src: "assets/screens/zurdos_daily.jpg",
        hotspots: [{ x: 3.2, y: 18.0, tKey: "left_t", dKey: "left_d" }]
      },
      { id: "hub", num: "P.002", titleKey: "z_hub", src: "assets/screens/zurdos_hub.jpg", hotspots: [] },
    ],
  },
  paperpro: {
    bezelClass: "is-portrait is-remarkable",
    pages: [
      { id: "daily", num: "P.092", titleKey: "pp_daily", src: "assets/screens/paperpro_daily.jpg",
        hotspots: [{ x: 4.5, y: 42.0, tKey: "pp_t", dKey: "pp_d" }]
      },
      { id: "cover", num: "P.001", titleKey: "pp_cover", src: "assets/screens/paperpro_cover.jpg", hotspots: [] },
      { id: "en_daily", num: "P.092", titleKey: "pp_en", src: "assets/screens/en_paperpro_daily.jpg", hotspots: [] },
    ],
  },
  undated: {
    bezelClass: "",
    pages: [
      { id: "cover", num: "P.001", titleKey: "u_cover", src: "assets/screens/undated_cover.jpg", hotspots: [] },
      { id: "daily", num: "P.051", titleKey: "u_daily", src: "assets/screens/undated_daily.jpg",
        hotspots: [{ x: 20.0, y: 9.0, tKey: "und_t", dKey: "und_d" }]
      },
    ],
  },
};

const COMPARATOR_PAIRS = {
  daily: { light: "assets/screens/cobalt_daily.jpg", dark: "assets/screens/midnight_daily.jpg" },
  hub: { light: "assets/screens/cobalt_hub.jpg", dark: "assets/screens/midnight_hub.jpg" },
  week: { light: "assets/screens/cobalt_week.jpg", dark: "assets/screens/midnight_week.jpg" },
  meeting: { light: "assets/screens/cobalt_meeting.jpg", dark: "assets/screens/midnight_meeting.jpg" },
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
  const l50 = isLaunch50Active();
  const QP6 = {
    es: {
      s1: l50 ? '1 Plataforma · <s>$17</s> <strong>$8.50</strong>' : '1 Plataforma · <strong>$17</strong>',
      s3: l50 ? 'Pack 3 · <s>$29</s> <strong>$14.50</strong>' : 'Pack 3 · <strong>$29</strong>',
      s5: l50 ? '★ Suite 5 + 2028 · <s>$39</s> <strong>$19.50</strong>' : '★ Suite 5 + 2028 Gratis · <strong>$39</strong>',
      jp: 'Ver Planes ↓',
      tr: '✓ Pago único ($0/mes) · ✓ Descarga CDN inmediata · ✓ Soporte Técnico 1-a-1 (<24h) · ✓ Cambio gratis de plataforma (7d) · ✓ Tarjeta, Apple Pay u OXXO',
      mp: l50 ? '50% OFF desde $8.50 ↓' : 'Planes desde $17 ↓',
      mb: l50 ? 'Suite 50% OFF · $19.50 →' : 'Suite 2027+28 · $39 →',
      l50Copy: 'Precio de Introducción Extendido (cierra Lunes 14 Dic, 23:59): Suite 5 + 2028 <s>$39</s> <strong>$19.50 USD</strong> · Individual <s>$17</s> <strong>$8.50</strong>',
      l50Cta: 'Aprovechar 50% →',
      heroCta: l50 ? 'Obtener Suite 2027 (50% OFF) — $19.50 USD' : null,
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
      s1: l50 ? '1 Platform · <s>$17</s> <strong>$8.50</strong>' : '1 Platform · <strong>$17</strong>',
      s3: l50 ? '3-Pack · <s>$29</s> <strong>$14.50</strong>' : '3-Pack · <strong>$29</strong>',
      s5: l50 ? '★ All-5 + Free 2028 · <s>$39</s> <strong>$19.50</strong>' : '★ All-5 Suite + Free 2028 · <strong>$39</strong>',
      jp: 'Compare Plans ↓',
      tr: '✓ One-time payment ($0/mo) · ✓ Instant CDN download · ✓ 1-on-1 Tech Support (<24h) · ✓ Free platform swap (7d) · ✓ Card & Apple Pay',
      mp: l50 ? '50% OFF from $8.50 ↓' : 'Plans from $17 ↓',
      mb: l50 ? 'All-5 Suite 50% OFF · $19.50 →' : 'All-5 Suite · $39 →',
      l50Copy: 'Intro Launch Extended (Ends Mon Dec 14, 23:59 CST): All-5 Suite + Free 2028 <s>$39</s> <strong>$19.50 USD</strong> · Single <s>$17</s> <strong>$8.50</strong>',
      l50Cta: 'Claim 50% OFF →',
      heroCta: l50 ? 'Get All-5 Suite (50% OFF) — $19.50 USD' : null,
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
  const setH = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setH("qpSingle", qp.s1);
  setH("qpPack3", qp.s3);
  setH("qpSuite", qp.s5);
  setT("qpJump", qp.jp);
  setT("heroTrustStrip", qp.tr);
  setT("mscPlansBtn", qp.mp);
  setT("mscBuyBtn", qp.mb);
  setT("gsKicker", qp.gsK);
  setT("gsTitle", qp.gsT);
  setT("gc1T", qp.g1T);
  setT("gc1D", qp.g1D);
  setT("gc2T", qp.g2T);
  setT("gc2D", qp.g2D);
  setT("gc3T", qp.g3T);
  setT("gc3D", qp.g3D);

  const l50Bar = document.getElementById("tbpLaunch50Bar");
  if (l50Bar) {
    l50Bar.style.display = l50 ? "flex" : "none";
    if (l50) {
      setH("tbpL50Copy", qp.l50Copy);
      setT("tbpL50Cta", qp.l50Cta);
      const clk = document.getElementById("tbpLaunch50Clock");
      if (clk) clk.textContent = formatLaunch50Clock();
    }
  }
  if (l50) {
    if (qp.heroCta) setT("heroPrimaryCta", qp.heroCta);
    setT("t1PriceNow", "$8.50");
    setT("t1PriceWas", "$17 USD");
    setT("t2PriceNow", "$14.50");
    setT("t2PriceWas", "$29 USD");
    setT("t3PriceNow", "$19.50");
    setT("t3PriceWas", "$39 USD");
    setT("t1Btn", lang === "es" ? "Elegir 1 Plataforma (50% OFF) — $8.50" : "Pick 1 Platform (50% OFF) — $8.50");
    setT("t2Btn", lang === "es" ? "Armar Pack de 3 (50% OFF) — $14.50" : "Build 3-Pack (50% OFF) — $14.50");
    setT("t3Btn", lang === "es" ? "Obtener Todo + 2028 Gratis (50% OFF) — $19.50" : "Get All-5 + Free 2028 (50% OFF) — $19.50");
    setH("teamsTitleEl", lang === "es" ? "¿Equipas a tu empresa? Todo Incluido 2027 + 2028 para 10 líderes — <s>$99</s> <strong>$49.50 USD</strong> (50% OFF extendido hasta Lun 14 Dic)" : "Equipping your team? All-In-One 2027 + 2028 for 10 leaders — <s>$99</s> <strong>$49.50 USD</strong> (50% OFF extended through Mon Dec 14)");
  } else {
    setT("t1PriceNow", "$17");
    setT("t1PriceWas", "$34 USD");
    setT("t2PriceNow", "$29");
    setT("t2PriceWas", "$51 USD");
    setT("t3PriceNow", "$39");
    setT("t3PriceWas", "$149 USD");
  }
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
    specWa.href = "https://wa.me/524421311937?text=" + encodeURIComponent(waPre[lang] || waPre.en);
  }
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
  // Pass ?lang= cleanly across ALL internal navigation, cards & footer links (runs AFTER data-i18n-html!)
  document.querySelectorAll('#footerLinks a, #notionDemoLink, #notionWidgetsLink, a[href^="ai-coach.html"], a[href^="notion-preview.html"], a[href^="soporte.html"], a[href^="empezar.html"]').forEach((a) => {
    const base = (a.getAttribute("href") || "").split("?")[0];
    if (base && !base.startsWith("http") && !base.startsWith("#")) a.setAttribute("href", `${base}?lang=${lang}`);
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
  if (currentPageIdx >= ed.pages.length) currentPageIdx = 0;
  const page = ed.pages[currentPageIdx];

  const bezel = document.getElementById("inspectorBezel");
  bezel.className = "tablet-bezel " + ed.bezelClass;

  document.querySelectorAll("#inspectorSlideDeck .insp-slide").forEach((slide) => {
    slide.classList.toggle("active", slide.dataset.src === page.src);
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
    picks: { ipad: "iPad & Tablets V2 (GoodNotes, Noteful, Notability, Vertical/Zurdos/Letra Grande + 390 Stickers)", remarkable: "E-Ink Pro Pack V2 (Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", notion: "Notion OS 2027 V2 (1-Clic EN+ES · <250 bloques · 3 Temas + 5 Widgets)", m365: "Excel & Google Sheets V2 (22 Hojas · 6,119 Fórmulas) + OneNote Ultimate (4 Ediciones)", phone: "Teléfono 9:16 Rellenable + Imprimible Dúplex Carta/A4 (Estándar y Letra Grande)" },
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
    selErr: "Selecciona las plataformas antes de continuar."
  },
  en: {
    titles: { single: "Single Edition 2027 V2 (1 Platform)", pack3: "Custom 3-Platform Pack V2 (-43%)", suite: "All-in-One Suite 2027 + Free 2028 Gift", teams: "Corporate Teams License (10 Leaders)" },
    picks: { ipad: "iPad & Tablets V2 (GoodNotes, Noteful, Notability · Portrait/LH/Large Print + 390 Stickers)", remarkable: "E-Ink Pro Pack V2 (Paper Pro Color, Paper Pro Move 7.3\", rM2, Supernote, Kindle Scribe)", notion: "Notion OS 2027 V2 (1-Click EN+ES · <250 Blocks · 3 Themes + 5 Live Widgets)", m365: "Excel & Google Sheets V2 (22 Tabs · 6,119 Formulas) + OneNote Ultimate (4 Editions)", phone: "Fillable Phone Pocket 9:16 + Duplex Printable Letter/A4 (Standard & Large Print)" },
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
    selErr: "Please select your platform(s) first."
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

function openCheckout(tierKey) {
  const cfg = CHECKOUT_LINKS[tierKey];
  if (!cfg) return;
  const dict = getDict();
  const isEs = currentLang === "es";
  const m = MODAL_I18N[currentLang] || MODAL_I18N.en;
  const stripeLogo = (window.TBP_LOGOS && window.TBP_LOGOS.stripe) || "Stripe";
  const shieldIco = (window.TBP_ICONS && window.TBP_ICONS.shield) || "";

  const modalTitleText = (m.titles && m.titles[tierKey]) || (isEs ? cfg.titleEs : cfg.titleEn);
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
  ` : "");

  const waMsg = `${modalTitleText} (${cfg.price}) — thebestplanner.app`;

  const ch = document.getElementById("checkoutChannels");
  let selectedCurrency = window.tbpPreferredCurrency || tbpDetectPreferredCurrency();
  if (!isEs && selectedCurrency === "mxn" && !(new URLSearchParams(window.location.search).get("currency"))) {
    selectedCurrency = "usd";
  }
  const l50 = isLaunch50Active();
  const activeUsd = l50 ? cfg.priceL50 : cfg.price;
  const activeMxn = l50 ? cfg.priceMxnL50 : cfg.priceMxn;
  const activeDisplay = selectedCurrency === "mxn" ? activeMxn : activeUsd;
  const isWebViewUA = /Instagram|FBAN|FBAV|BytedanceWebview|TikTok/i.test(navigator.userAgent || "");
  let savedBuyerEmail = "";
  try { savedBuyerEmail = localStorage.getItem("tbp_buyer_email") || ""; } catch (_) {}
  const guaranteeTxt = {
    es: "🛡️ Garantía de Funcionamiento e Instalación (Soporte Técnico 1-a-1 <24h) · Cambio gratis de plataforma/idioma (7 días) · Respaldo técnico 48h ante falla comprobada",
    en: "🛡️ 100% Working & Setup Guarantee (1-on-1 Tech Support <24h) · Free platform/language swap (7 days) · 48h technical fix or full refund",
    de: "🛡️ Funktions- & Installationsgarantie (1-zu-1 Technik-Support <24h) · Kostenloser Plattformwechsel (7 Tage) · 48h Technik-Garantie",
    pt: "🛡️ Garantia de Funcionamento e Instalação (Suporte Técnico 1-a-1 <24h) · Troca grátis de plataforma (7 dias) · Respaldo técnico 48h",
    fr: "🛡️ Garantie d'Installation (Support Technique 1-à-1 <24h) · Changement de plateforme gratuit (7 jours) · Garantie technique 48h",
    it: "🛡️ Garanzia di Funzionamento (Supporto Tecnico 1-a-1 <24h) · Cambio piattaforma gratuito (7 giorni) · Garanzia tecnica 48h"
  }[currentLang] || "🛡️ 100% Working & Setup Guarantee (1-on-1 Tech Support <24h) · Free platform swap (7d) · 48h technical protection";

  const l50ModalBanner = l50 ? `
    <div style="margin-bottom:10px;padding:8px 11px;border-radius:10px;background:linear-gradient(90deg,#0d2540 0%,#1d3d64 100%);color:#ffffff;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.75rem;font-weight:700;">
      <span>🔥 ${isEs ? `50% OFF Lanzamiento extendido (${cfg.price} → ${activeUsd}) · Cierra Lun 14 Dic 23:59` : `50% OFF Intro Launch extended (${cfg.price} → ${activeUsd}) · Ends Mon Dec 14 23:59`}</span>
      <span style="background:#ff7a00;color:#fff;padding:2px 7px;border-radius:999px;font-family:var(--font-mono);">-50%</span>
    </div>
  ` : "";

  const currSwitchHtml = `
    <div class="stripe-curr-switch" role="group" aria-label="Moneda de pago">
      <button type="button" class="curr-opt ${selectedCurrency === "mxn" ? "active" : ""}" data-curr="mxn">🇲🇽 MXN · ${activeMxn} (Tarjeta MX / Apple Pay / OXXO)</button>
      <button type="button" class="curr-opt ${selectedCurrency === "usd" ? "active" : ""}" data-curr="usd">🌎 USD · ${activeUsd} (Card / Apple Pay)</button>
    </div>
  `;
  const preEmailHtml = `
    <div style="margin:8px 0 10px;">
      <label for="tbpCheckoutEmail" style="display:block;font-size:0.74rem;font-weight:700;color:#0d2540;margin-bottom:4px;">
        ${isEs ? "📧 Tu correo para recibir descarga instantánea y respaldo:" : "📧 Your email for instant download link & backup:"}
      </label>
      <input id="tbpCheckoutEmail" type="email" autocomplete="email" inputmode="email"
        value="${savedBuyerEmail.replace(/"/g, "&quot;")}"
        placeholder="${isEs ? "tucorreo@ejemplo.com (opcional con Apple Pay)" : "you@example.com (optional with Apple Pay)"}"
        style="width:100%;padding:9px 12px;border-radius:10px;border:1.5px solid #cbd5e1;font-size:0.88rem;box-sizing:border-box;" />
    </div>
  `;
  const orderBumpHtml = `
    <label style="display:flex;align-items:flex-start;gap:8px;margin:8px 0 10px;padding:9px 11px;border-radius:10px;background:#fff8f1;border:1.5px dashed #ff7a00;cursor:pointer;font-size:0.77rem;color:#0d2540;">
      <input type="checkbox" id="tbpOrderBumpChk" style="margin-top:2px;accent-color:#ff7a00;" />
      <span><strong>${isEs ? "⚡ Oferta 1-Clic:" : "⚡ 1-Click Add-On:"}</strong> ${isEs
        ? `Añadir Kit Ejecutivo de Portada Personalizada con tu Nombre + Plantillas de Minutas B2B (+${selectedCurrency === "mxn" ? "$99 MXN" : "$5 USD"})`
        : "Add Custom Personalized Cover Kit + Executive B2B Meeting Templates (+$5 USD)"}</span>
    </label>
  `;
  const webViewEscapeHtml = isWebViewUA ? `
    <div style="margin-top:8px;font-size:0.73rem;color:#475569;text-align:center;">
      ${isEs
        ? "💡 ¿Navegando dentro de Instagram/TikTok? Arriba puedes pagar en 1 toque con Apple/Google Pay o <button type='button' id='tbpCopyCheckoutLinkBtn' style='background:none;border:none;color:#426eae;font-weight:800;text-decoration:underline;cursor:pointer;padding:0;'>copiar enlace seguro para Safari/Chrome</button>."
        : "💡 Inside Instagram/TikTok? Use Apple/Google Pay in 1 tap or <button type='button' id='tbpCopyCheckoutLinkBtn' style='background:none;border:none;color:#426eae;font-weight:800;text-decoration:underline;cursor:pointer;padding:0;'>copy secure link for Safari/Chrome</button>."}
    </div>
  ` : "";

  ch.innerHTML = `
    ${pickerHtml}
    <div class="stripe-box">
      <div class="stripe-box-top">
        <span class="stripe-brand-pill">${stripeLogo}</span>
        <span class="stripe-sec-tag">PCI-DSS · Apple Pay · Google Pay · OXXO</span>
      </div>
      ${l50ModalBanner}
      ${currSwitchHtml}
      ${preEmailHtml}
      ${orderBumpHtml}
      <button type="button" class="channel-btn primary stripe-pay-btn" id="stripePayBtn">
        <div>
          <strong style="font-size:1.06rem;">${m.payBtn}</strong>
          <small>${dict.ch_direct_s}</small>
        </div>
        <span id="stripePayAmt" style="font-family:var(--font-mono);color:#ffffff;background:rgba(13,37,64,0.22);padding:4px 10px;border-radius:999px;font-weight:800;font-size:0.98rem;white-space:nowrap;flex-shrink:0;margin-left:12px;">${activeDisplay} →</span>
      </button>
      ${webViewEscapeHtml}
      <div class="stripe-guarantee-pill">${guaranteeTxt}</div>
      <div style="margin-top:7px;font-size:0.74rem;color:#166534;background:#f0fdf4;border-radius:8px;padding:6px 9px;font-weight:600;">
        ★★★★★ ${isEs ? "Verificado en iPad Air (GoodNotes 6), reMarkable Paper Pro, Samsung Notes, Notion y Excel · <9 MB cero lag." : "Verified on iPad Air (GoodNotes 6), reMarkable Paper Pro, Samsung Notes, Notion & Excel · <9 MB zero lag."}
      </div>
      <p class="stripe-mxn-note">${isEs ? `Pago único (${activeMxn} con Tarjeta MX, Apple Pay u OXXO · ${activeUsd} internacional · $0/mes). Descarga directa CDN en 30 segundos.` : `One-time payment ${activeUsd} ($0/month). Instant direct CDN download in 30 seconds.`}</p>
      <p id="stripeStatusMsg" class="stripe-status" style="display:none;"></p>
    </div>
    <div class="modal-help-strip">
      <span class="modal-help-label">${m.helpLbl}</span>
      <div class="modal-help-actions">
        <button type="button" class="modal-help-btn" id="modalAskSpecialistBtn">${m.askBtn}</button>
        <a class="modal-help-btn wa" href="https://wa.me/524421812822?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener">${m.waBtn}</a>
      </div>
    </div>
  `;
  window.hydrateTBPIcons?.();

  document.getElementById("modalAskSpecialistBtn")?.addEventListener("click", () => {
    document.getElementById("checkoutModal")?.classList.remove("open");
    window.openBrandConcierge?.({ tier: `${modalTitleText} (${cfg.price})` });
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
      });
    });
    document.getElementById("upsellToSuiteBtn")?.addEventListener("click", () => openCheckout("suite"));
  }

  ch.querySelectorAll(".curr-opt").forEach((cBtn) => {
    cBtn.addEventListener("click", () => {
      selectedCurrency = cBtn.dataset.curr || "usd";
      window.tbpSetPreferredCurrency(selectedCurrency);
      ch.querySelectorAll(".curr-opt").forEach((b) => b.classList.toggle("active", b === cBtn));
      const amtEl = document.getElementById("stripePayAmt");
      if (amtEl) amtEl.textContent = (selectedCurrency === "mxn" ? activeMxn : activeUsd) + " →";
    });
  });

  async function buildStripeCheckoutUrl(copyOnly) {
    const emailVal = (document.getElementById("tbpCheckoutEmail")?.value || "").trim();
    if (emailVal && emailVal.includes("@")) {
      try { localStorage.setItem("tbp_buyer_email", emailVal); } catch (_) {}
    }
    const orderBump = Boolean(document.getElementById("tbpOrderBumpChk")?.checked);
    let studioPrefs = null;
    try { studioPrefs = JSON.parse(localStorage.getItem("tbp_studio_prefs") || "null"); } catch (_) {}
    const numVal = selectedCurrency === "mxn"
      ? parseFloat(activeMxn.replace(/[^0-9.]/g, ""))
      : parseFloat(activeUsd.replace(/[^0-9.]/g, ""));
    window.TBP_TRACK?.initiateCheckout(tierKey, cfg.titleEn || cfg.titleEs, numVal, selectedCurrency.toUpperCase());

    const resp = await fetch("https://thebestbrand-api-studio-production.up.railway.app/api/v1/tbp/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        plan_id: tierKey,
        selected_platforms: selected.length ? selected : ["ipad", "remarkable", "notion", "m365", "phone"],
        lang: currentLang,
        currency: selectedCurrency,
        email: emailVal,
        offer_code: isLaunch50Active() ? "intro50" : "",
        order_bump: orderBump,
        studio_prefs: studioPrefs || {},
        attribution: (window.TBP_GET_ATTRIBUTION && window.TBP_GET_ATTRIBUTION()) || {},
      }),
    });
    const data = await resp.json();
    if (resp.ok && data.ok && data.url) {
      if (copyOnly && navigator.clipboard) {
        await navigator.clipboard.writeText(data.url);
      }
      return data.url;
    }
    return "";
  }

  document.getElementById("tbpCopyCheckoutLinkBtn")?.addEventListener("click", async (ev) => {
    const b = ev.currentTarget;
    b.textContent = isEs ? "Generando enlace..." : "Generating link...";
    try {
      const u = await buildStripeCheckoutUrl(true);
      if (u) {
        b.textContent = isEs ? "✓ Enlace copiado — pégalo en Safari/Chrome" : "✓ Link copied — paste in Safari/Chrome";
        window.open(u, "_blank", "noopener");
      }
    } catch (_) {
      b.textContent = isEs ? "Usa el botón naranja principal arriba" : "Use main button above";
    }
  });

  const payBtn = document.getElementById("stripePayBtn");
  const statusEl = document.getElementById("stripeStatusMsg");
  payBtn.addEventListener("click", async () => {
    if (cfg.maxPick > 0 && selected.length < cfg.maxPick) {
      statusEl.style.display = "block";
      statusEl.textContent = m.selErr;
      return;
    }
    payBtn.disabled = true;
    statusEl.style.display = "block";
    statusEl.textContent = m.opening;

    // 1) Primary: Dynamic Stripe Checkout Session via Railway API (with email pre-capture, MXN/OXXO, CAPI attribution & zero B2C RFC friction)
    try {
      const checkoutUrl = await buildStripeCheckoutUrl(false);
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
        return;
      }
    } catch (_) { /* Graceful fallback to live Stripe Payment Link */ }

    // 2) Fallback: Direct Stripe Payment Link (auto-applies expiring INTRO50 promo code during 72h launch)
    if (cfg.stripePaymentLink) {
      const url = new URL(cfg.stripePaymentLink);
      if (isLaunch50Active()) url.searchParams.set("prefilled_promo_code", "INTRO50");
      const utmTag = window.TBP_TRACK?.getUtmTag?.() || "";
      const refParts = [tierKey, currentLang, ...(selected.length ? selected : ["all5"]), ...(utmTag ? [utmTag] : [])];
      url.searchParams.set("client_reference_id", refParts.join("_").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 180));
      url.searchParams.set("locale", currentLang === "pt" ? "pt-BR" : currentLang);
      window.location.href = url.toString();
      return;
    }
    payBtn.disabled = false;
  });

  window.TBP_TRACK?.viewContent(tierKey, cfg.titleEn || cfg.titleEs);
  document.getElementById("checkoutModal").classList.add("open");
}

/* ---------- Init Everything on DOM Ready ---------- */
document.addEventListener("DOMContentLoaded", () => {
  window.tbpSetPreferredCurrency(window.tbpPreferredCurrency);
  // 6-Language Switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });

  // Hero video controls + live ticking clock (safe against In-App browser autoplay/play rejections)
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
    heroVid.addEventListener("timeupdate", () => {
      const s = Math.floor(heroVid.currentTime || 0);
      restartBtn.textContent = `↺ 00:${String(s).padStart(2, "0")}`;
    });
    playBtn.addEventListener("click", () => {
      const dict = getDict();
      if (heroVid.paused) {
        safePlayMedia(heroVid);
        playBtn.textContent = dict.pause_btn;
      } else {
        heroVid.pause();
        playBtn.textContent = dict.play_btn;
      }
    });
    restartBtn.addEventListener("click", () => {
      heroVid.currentTime = 0;
      safePlayMedia(heroVid);
    });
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
    btn.addEventListener("click", () => openCheckout(btn.getAttribute("data-checkout")));
  });
  document.getElementById("modalClose").addEventListener("click", () => cModal.classList.remove("open"));
  cModal.addEventListener("click", (e) => { if (e.target === cModal) cModal.classList.remove("open"); });

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((q) => {
    q.addEventListener("click", () => {
      q.parentElement.classList.toggle("open");
    });
  });

  // Scroll Progress + Adaptive Dark/Light Nav + Mobile Sticky CTA
  const bar = document.getElementById("scrollProgress");
  const nav = document.getElementById("mainNav");
  const mSticky = document.getElementById("mobileStickyCta");
  const darkSections = Array.from(document.querySelectorAll("[data-dark-nav='true']"));

  window.addEventListener("scroll", () => {
    const sc = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (sc / max) * 100 : 0) + "%";

    const probeY = 44;
    const inDark = darkSections.some((sec) => {
      const r = sec.getBoundingClientRect();
      return r.top <= probeY && r.bottom >= probeY;
    });
    if (nav) nav.classList.toggle("is-dark-section", inDark);
    if (mSticky) mSticky.classList.toggle("visible", sc > 120);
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
        void target.offsetWidth;
        target.classList.add("tbp-focus-pulse");
      }
    });
  });

  initCurtain();
  const urlLang = (new URLSearchParams(location.search).get("lang") || "").slice(0, 2).toLowerCase();
  let savedLang = "";
  try { savedLang = (localStorage.getItem("tbp_lang_v1") || "").slice(0, 2).toLowerCase(); } catch (_) {}
  const navLang = (navigator.language || "es").slice(0, 2).toLowerCase();
  const supported = ["es", "en", "de", "pt", "fr", "it"];
  const initLang = supported.includes(urlLang) ? urlLang : (supported.includes(savedLang) ? savedLang : (supported.includes(navLang) ? navLang : "es"));
  applyLang(initLang, true);

  // Auto-open checkout modal when arriving from Studio (estudio.html?checkout=suite|single)
  const autoCheckout = (new URLSearchParams(location.search).get("checkout") || "").toLowerCase();
  if (autoCheckout && CHECKOUT_LINKS[autoCheckout]) {
    setTimeout(() => openCheckout(autoCheckout), 220);
  }

  // Live 1-second countdown ticker that auto-reverts prices at Mon Dec 14 00:00 CST
  if (isLaunch50Active()) {
    const l50Timer = setInterval(() => {
      const clk = document.getElementById("tbpLaunch50Clock");
      if (!isLaunch50Active()) {
        clearInterval(l50Timer);
        applyLang(currentLang, false);
        return;
      }
      if (clk) clk.textContent = formatLaunch50Clock();
    }, 1000);
  }
});
