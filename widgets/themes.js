/* TheBestPlanner 2027 — Shared 7-Style Luxury Theme, 6-Language & Cloud Sync Engine for Live Notion /embed Widgets */
window.TBP_API_BASE = "https://thebestbrand-api-studio-production.up.railway.app";

window.TBP_THEMES = {
  cobalt: {
    name: "Cobalt Ejecutivo",
    bg: "#FFFFFF", surface: "#F5F8FC", border: "#D7E2F0",
    primary: "#0D2540", secondary: "#426EAE", accent: "#FF7A00", onAccent: "#0D2540",
    ink: "#0D2540", muted: "#5A6B82", track: "#E2EBF5", dark: false
  },
  midnight: {
    name: "Midnight OLED",
    bg: "#0B0E14", surface: "#141A26", border: "#253046",
    primary: "#F8FAFC", secondary: "#6AA2EC", accent: "#FF8C1A", onAccent: "#0B0E14",
    ink: "#F1F5F9", muted: "#94A3B8", track: "#1F2A3E", dark: true
  },
  blush: {
    name: "Rosa Pastel Aesthetic",
    bg: "#FFF9FB", surface: "#FDF2F6", border: "#F0D2DD",
    primary: "#8E3E5B", secondary: "#B96480", accent: "#D96B8C", onAccent: "#FFFFFF",
    ink: "#4A2030", muted: "#8C6574", track: "#F6DCE6", dark: false
  },
  beige: {
    name: "Aesthetic Beige & Latte",
    bg: "#FAF6F0", surface: "#F2EBE0", border: "#E1D5C5",
    primary: "#4A392E", secondary: "#735B4B", accent: "#C27A54", onAccent: "#FFFFFF",
    ink: "#35271F", muted: "#7D6A5C", track: "#E8DDD0", dark: false
  },
  rainbow: {
    name: "Clásico Multicolor",
    bg: "#FFFFFF", surface: "#F8FAFC", border: "#DCE3EC",
    primary: "#1E293B", secondary: "#2563EB", accent: "#F97316", onAccent: "#0F172A",
    ink: "#1E293B", muted: "#64748B", track: "#E2E8F0", dark: false,
    rainbow: "linear-gradient(90deg,#E11D48,#EA580C,#D97706,#65A30D,#059669,#0284C7,#4F46E5,#7C3AED,#C026D3)"
  },
  paper: {
    name: "Papel Algodón & Salvia",
    bg: "#FAF7F0", surface: "#F4EFE3", border: "#DDD5C4",
    primary: "#2E433A", secondary: "#486659", accent: "#C4664A", onAccent: "#FFFFFF",
    ink: "#252B28", muted: "#6B726D", track: "#E5DEC9", dark: false
  },
  moleskine: {
    name: "Moleskine Clásico",
    bg: "#F7F1E3", surface: "#EFE7D4", border: "#D9CEB8",
    primary: "#1D1C1A", secondary: "#4A463F", accent: "#B3261E", onAccent: "#FFFFFF",
    ink: "#1F1E1B", muted: "#6E685D", track: "#E2D8C1", dark: false
  }
};

window.TBP_QUOTES_I18N = {
  es: [
    "Enfócate en tus 3 prioridades; todo lo demás puede esperar.",
    "Un bloque de 25 minutos bien hecho vale más que un día disperso.",
    "La claridad mata la ansiedad: decide hoy tu paso #1.",
    "Protege tu primera hora del día antes de abrir mensajes.",
    "Hecho con calma siempre supera a perfecto pero pendiente.",
    "La constancia silenciosa siempre vence al apuro."
  ],
  en: [
    "Focus on your Daily Key 3; everything else can wait.",
    "One deep 25-minute block beats a scattered afternoon.",
    "Clarity eliminates anxiety: pick your #1 step right now.",
    "Protect your first hour before checking messages.",
    "Calm execution beats stalled perfection every single time.",
    "Quiet daily consistency compounds faster than intensity."
  ],
  de: [
    "Fokussiere dich auf deine 3 wichtigsten Prioritäten.",
    "Ein fokussierter 25-Minuten-Block schlägt einen zerstreuten Tag.",
    "Klarheit beendet Stress: Entscheide heute Schritt #1.",
    "Schütze deine erste Stunde vor Nachrichten und Meetings."
  ],
  pt: [
    "Foque nas suas 3 prioridades; todo o resto pode esperar.",
    "Um bloco de 25 minutos focado vale mais que um dia disperso.",
    "Clareza elimina ansiedade: escolha agora seu passo #1.",
    "Proteja sua primeira hora antes de abrir mensagens."
  ],
  fr: [
    "Concentrez-vous sur vos 3 priorités ; le reste peut attendre.",
    "Un bloc Deep Work de 25 min vaut mieux qu'une journée dispersée.",
    "La clarté supprime l'anxiété : choisissez votre étape n°1.",
    "Protégez votre première heure avant d'ouvrir vos messages."
  ],
  it: [
    "Concentrati sulle 3 priorità chiave; il resto può attendere.",
    "Un blocco di 25 minuti mirato batte una giornata dispersiva.",
    "La chiarezza elimina l'ansia: decidi ora il passo #1.",
    "Proteggi la tua prima ora prima di aprire i messaggi."
  ]
};
window.TBP_DAILY_QUOTES = window.TBP_QUOTES_I18N.es;

window.getTBPLang = function () {
  const params = new URLSearchParams(window.location.search);
  let saved = "";
  try { saved = (localStorage.getItem("tbp_lang") || "").slice(0, 2).toLowerCase(); } catch (_) {}
  const raw = (params.get("lang") || saved || navigator.language || "es").slice(0, 2).toLowerCase();
  return window.TBP_QUOTES_I18N[raw] ? raw : "en";
};

window.getTBPLocale = function (lang) {
  return { es: "es-MX", en: "en-US", de: "de-DE", pt: "pt-BR", fr: "fr-FR", it: "it-IT" }[lang] || "en-US";
};

/* Fix UTC wipe bug forever: always use user's LOCAL calendar date YYYY-MM-DD */
window.getLocalDateISO = function () {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};

/* Cross-Device & Team Cloud Sync (Neon PostgreSQL via Railway API, $0/mo, optional ?sync=CODE) */
window.TBPCloudSync = {
  getCode(namespace) {
    const params = new URLSearchParams(window.location.search);
    const urlCode = (params.get("sync") || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
    if (urlCode) {
      localStorage.setItem("tbp_sync_code_" + namespace, urlCode);
      return urlCode;
    }
    return localStorage.getItem("tbp_sync_code_" + namespace) || "";
  },
  setCode(namespace, code) {
    const clean = (code || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 32);
    if (clean) localStorage.setItem("tbp_sync_code_" + namespace, clean);
    else localStorage.removeItem("tbp_sync_code_" + namespace);
    return clean;
  },
  genCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let s = "TBP-";
    for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  },
  async pull(namespace, code) {
    if (!code) return null;
    try {
      const r = await fetch(`${window.TBP_API_BASE}/api/v1/tbp/sync/${encodeURIComponent(namespace + "_" + code)}`);
      if (!r.ok) return null;
      const j = await r.json();
      return j && j.ok && j.state ? j.state : null;
    } catch (_) { return null; }
  },
  async push(namespace, code, state) {
    if (!code) return false;
    try {
      const r = await fetch(`${window.TBP_API_BASE}/api/v1/tbp/sync/${encodeURIComponent(namespace + "_" + code)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state })
      });
      return r.ok;
    } catch (_) { return false; }
  }
};

window.applyTBPTheme = function (forcedKey) {
  const params = new URLSearchParams(window.location.search);
  const key = (forcedKey || params.get("theme") || "cobalt").toLowerCase();
  const lang = window.getTBPLang();
  const t = window.TBP_THEMES[key] || window.TBP_THEMES.cobalt;
  const r = document.documentElement.style;
  r.setProperty("--bg", t.bg);
  r.setProperty("--surface", t.surface);
  r.setProperty("--border", t.border);
  r.setProperty("--primary", t.primary);
  r.setProperty("--secondary", t.secondary);
  r.setProperty("--accent", t.accent);
  r.setProperty("--on-accent", t.onAccent || "#FFFFFF");
  r.setProperty("--ink", t.ink);
  r.setProperty("--muted", t.muted);
  r.setProperty("--track", t.track);
  r.setProperty("--bar", t.rainbow || ("linear-gradient(90deg," + t.secondary + "," + t.accent + ")"));
  document.documentElement.dataset.theme = key;
  document.documentElement.dataset.dark = t.dark ? "1" : "0";
  document.documentElement.style.colorScheme = t.dark ? "dark" : "light";
  document.documentElement.lang = lang;
  return { key, theme: t, lang };
};
