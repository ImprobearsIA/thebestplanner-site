/* TheBestPlanner 2027 — Shared 7-Style Luxury Theme Engine for Live Notion /embed Widgets */
window.TBP_THEMES = {
  cobalt: {
    name: "Cobalt Ejecutivo",
    bg: "#FFFFFF", surface: "#F5F8FC", border: "#D7E2F0",
    primary: "#0D2540", secondary: "#426EAE", accent: "#FF7A00",
    ink: "#0D2540", muted: "#5A6B82", track: "#E2EBF5", dark: false
  },
  midnight: {
    name: "Midnight OLED",
    bg: "#0B0E14", surface: "#141A26", border: "#253046",
    primary: "#F8FAFC", secondary: "#6AA2EC", accent: "#FF8C1A",
    ink: "#F1F5F9", muted: "#94A3B8", track: "#1F2A3E", dark: true
  },
  blush: {
    name: "Rosa Pastel Aesthetic",
    bg: "#FFF9FB", surface: "#FDF2F6", border: "#F0D2DD",
    primary: "#8E3E5B", secondary: "#B96480", accent: "#D96B8C",
    ink: "#4A2030", muted: "#8C6574", track: "#F6DCE6", dark: false
  },
  beige: {
    name: "Aesthetic Beige & Latte",
    bg: "#FAF6F0", surface: "#F2EBE0", border: "#E1D5C5",
    primary: "#4A392E", secondary: "#735B4B", accent: "#C27A54",
    ink: "#35271F", muted: "#7D6A5C", track: "#E8DDD0", dark: false
  },
  rainbow: {
    name: "Clásico Multicolor",
    bg: "#FFFFFF", surface: "#F8FAFC", border: "#DCE3EC",
    primary: "#1E293B", secondary: "#2563EB", accent: "#F97316",
    ink: "#1E293B", muted: "#64748B", track: "#E2E8F0", dark: false,
    rainbow: "linear-gradient(90deg,#E11D48,#EA580C,#D97706,#65A30D,#059669,#0284C7,#4F46E5,#7C3AED,#C026D3)"
  },
  paper: {
    name: "Papel Algodón & Salvia",
    bg: "#FAF7F0", surface: "#F4EFE3", border: "#DDD5C4",
    primary: "#2E433A", secondary: "#486659", accent: "#C4664A",
    ink: "#252B28", muted: "#6B726D", track: "#E5DEC9", dark: false
  },
  moleskine: {
    name: "Moleskine Clásico",
    bg: "#F7F1E3", surface: "#EFE7D4", border: "#D9CEB8",
    primary: "#1D1C1A", secondary: "#4A463F", accent: "#B3261E",
    ink: "#1F1E1B", muted: "#6E685D", track: "#E2D8C1", dark: false
  }
};

window.TBP_DAILY_QUOTES = [
  "Enfócate en tus 3 prioridades; todo lo demás puede esperar.",
  "Un bloque de 25 minutos bien hecho vale más que un día disperso.",
  "La claridad mata la ansiedad: decide hoy tu paso #1.",
  "Protege tu primera hora del día antes de abrir mensajes.",
  "Hecho con calma siempre supera a perfecto pero pendiente.",
  "Tu calendario refleja lo que realmente valoras.",
  "Simplifica hoy para ganar libertad mañana.",
  "La constancia silenciosa siempre vence al apuro.",
  "Cierra un frente abierto antes de abrir otro nuevo.",
  "Descansar a tiempo también es estrategia ejecutiva.",
  "Haz visible tu progreso y celebra el 1% de hoy.",
  "Menos ruido, más presencia, mejores decisiones."
];

window.applyTBPTheme = function (forcedKey) {
  const params = new URLSearchParams(window.location.search);
  const key = (forcedKey || params.get("theme") || "cobalt").toLowerCase();
  const t = window.TBP_THEMES[key] || window.TBP_THEMES.cobalt;
  const r = document.documentElement.style;
  r.setProperty("--bg", t.bg);
  r.setProperty("--surface", t.surface);
  r.setProperty("--border", t.border);
  r.setProperty("--primary", t.primary);
  r.setProperty("--secondary", t.secondary);
  r.setProperty("--accent", t.accent);
  r.setProperty("--ink", t.ink);
  r.setProperty("--muted", t.muted);
  r.setProperty("--track", t.track);
  r.setProperty("--bar", t.rainbow || ("linear-gradient(90deg," + t.secondary + "," + t.accent + ")"));
  document.documentElement.dataset.theme = key;
  document.documentElement.dataset.dark = t.dark ? "1" : "0";
  return { key, theme: t };
};
