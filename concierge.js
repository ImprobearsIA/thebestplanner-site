/* ==========================================================================
   TheBestPlanner 2027 — Technical-Commercial Brand Specialist Concierge
   Live Gemini Server-Side API (Railway) + Instant Deterministic Fallback
   + Voluntary Lead Capture (Neon) + Direct WhatsApp Handoff (+52 442 181 2822)
   ========================================================================== */
(function () {
  "use strict";

  const API_BASE = "https://thebestbrand-api-studio-production.up.railway.app";
  const WHATSAPP_NUM = "524421812822";
  const SESSION_KEY = "tbp_concierge_sid_v1";

  function getSessionId() {
    try {
      let sid = sessionStorage.getItem(SESSION_KEY);
      if (!sid) {
        sid = "tbp_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
        sessionStorage.setItem(SESSION_KEY, sid);
      }
      return sid;
    } catch (_) {
      return "tbp_" + Date.now().toString(36);
    }
  }

  function getUiLang() {
    try {
      const sel = document.getElementById("langSel");
      if (sel && sel.value) return sel.value.slice(0, 2).toLowerCase();
      const activeBtn = document.querySelector(".lang-btn.active");
      if (activeBtn && activeBtn.dataset.lang) return activeBtn.dataset.lang.toLowerCase();
      const htmlLang = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
      return htmlLang || "es";
    } catch (_) {
      return "es";
    }
  }

  function getUtmPayload() {
    try {
      const raw = localStorage.getItem("tbp_utm_v1");
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    try {
      const p = new URLSearchParams(window.location.search);
      const out = {};
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
        const v = p.get(k);
        if (v) out[k] = v;
      });
      return out;
    } catch (_) {
      return {};
    }
  }

  const COPY = {
    es: {
      fab: "¿Dudas? Asesor del Planner",
      kicker: "LÍDER DE MARCA · THEBESTPLANNER 2027",
      title: "Especialista Técnico-Comercial",
      sub: "Compatibilidad, arquitectura, metodología científica y elección de plan.",
      welcome:
        "Hola. Soy el Especialista Técnico-Comercial de TheBestPlanner 2027. Puedo resolver dudas sobre compatibilidad (iPad, GoodNotes, Notion, reMarkable, Excel), la teoría científica detrás del sistema, precios o instalación en 60 segundos. ¿Qué te gustaría saber?",
      chips: [
        "¿Funciona en mi iPad, Notion o reMarkable?",
        "¿En qué teoría científica se fundamenta?",
        Date.now() < (window.TBP_PROMO_END_MS || 0) ? "¿Qué plan me conviene (oferta de lanzamiento: $149–$299 MXN)?" : "¿Qué plan me conviene ($17, $29 o $39)?",
        "¿Cómo recibo e instalo al pagar?",
      ],
      placeholder: "Escribe tu pregunta técnica o comercial...",
      send: "Enviar",
      thinking: "Consultando especificaciones...",
      waBtn: "WhatsApp directo",
      plansBtn: "Ver planes",
      leadToggle: "¿Quieres recibir la Muestra Gratis 2027 por correo?",
      leadPlaceholder: "Tu correo o WhatsApp (te la enviamos al instante)",
      leadSend: "Enviar muestra",
      leadOk: "Listo. Si dejaste tu correo, ya te enviamos la Muestra Gratis PDF (revisa bandeja o spam) y avisamos a nuestro equipo.",
      leadErr: "Ingresa un correo o WhatsApp válido.",
      waPrefix: "Hola, estoy en thebestplanner.app y tengo una duda sobre TheBestPlanner 2027",
      ctxPrefix: "Estoy viendo el plan",
    },
    en: {
      fab: "Questions? Brand Specialist",
      kicker: "BRAND LEAD · THEBESTPLANNER 2027",
      title: "Technical & Product Specialist",
      sub: "Compatibility, 5–9.8 MB vector architecture, productivity science & plan guidance.",
      welcome:
        "Hello. I am the Technical & Product Specialist for TheBestPlanner 2027. Ask me anything about device compatibility (iPad, GoodNotes, Notion, reMarkable, Excel), the cognitive science behind the system, pricing, or 60-second setup. How can I help?",
      chips: [
        "Does it work on iPad, Notion or reMarkable?",
        "What productivity science backs this system?",
        Date.now() < (window.TBP_PROMO_END_MS || 0) ? "Which plan fits me (launch offer: $7.50–$14.90)?" : "Which plan fits me ($17, $29 or $39)?",
        "How do I download and install after paying?",
      ],
      placeholder: "Ask a technical or product question...",
      send: "Send",
      thinking: "Reviewing specifications...",
      waBtn: "Direct WhatsApp",
      plansBtn: "View plans",
      leadToggle: "Want the Free 2027 PDF Sampler by email?",
      leadPlaceholder: "Your email or WhatsApp (sent instantly)",
      leadSend: "Send sampler",
      leadOk: "Done. If you entered an email, we just sent the Free 2027 PDF Sampler (check inbox or spam) and alerted our team.",
      leadErr: "Please enter a valid email or WhatsApp number.",
      waPrefix: "Hi, I am on thebestplanner.app and have a question about TheBestPlanner 2027",
      ctxPrefix: "I am looking at the plan",
    },
    de: {
      fab: "Fragen? Produktspezialist",
      kicker: "PRODUKTBERATUNG · THEBESTPLANNER 2027",
      title: "Technik- & Produktspezialist",
      sub: "Kompatibilität (iPad, reMarkable, Notion, Excel), 60-Sek.-Setup & Planberatung.",
      welcome:
        "Hallo! Ich bin dein Technik- & Produktspezialist für TheBestPlanner 2027. Frag mich alles zu Kompatibilität (iPad, GoodNotes, Notion, reMarkable, Excel), Preisen oder dem direkten CDN-Download. Wie kann ich helfen?",
      chips: [
        "Funktioniert es auf iPad, Notion oder reMarkable?",
        "Welcher Plan passt zu mir ($17, $29 oder $39)?",
        "Wie lade ich nach dem Kauf herunter?",
      ],
      placeholder: "Stelle eine technische oder Produktfrage...",
      send: "Senden",
      thinking: "Prüfe Spezifikationen...",
      waBtn: "Direkt per WhatsApp",
      plansBtn: "Pläne ansehen",
      leadToggle: "Möchtest du eine Zusammenfassung per E-Mail?",
      leadPlaceholder: "Deine E-Mail oder WhatsApp (optional)",
      leadSend: "Kontakt speichern",
      leadOk: "Gespeichert! Unser Team meldet sich bei dir.",
      leadErr: "Bitte gib eine gültige E-Mail oder WhatsApp-Nummer ein.",
      waPrefix: "Hallo, ich bin auf thebestplanner.app und habe eine Frage zu TheBestPlanner 2027",
      ctxPrefix: "Ich schaue mir den Plan an",
    },
    pt: {
      fab: "Dúvidas? Especialista",
      kicker: "CONSULTORIA · THEBESTPLANNER 2027",
      title: "Especialista Técnico e de Produto",
      sub: "Compatibilidade (iPad, reMarkable, Notion, Excel), instalação em 60s e planos.",
      welcome:
        "Olá! Sou o Especialista Técnico do TheBestPlanner 2027. Posso tirar dúvidas sobre compatibilidade (iPad, GoodNotes, Notion, reMarkable, Excel), planos ($17–$39) ou download direto CDN. Como posso ajudar?",
      chips: [
        "Funciona no iPad, Notion ou reMarkable?",
        "Qual plano vale mais a pena ($17, $29 ou $39)?",
        "Como recebo e instalo após pagar?",
      ],
      placeholder: "Digite sua dúvida técnica ou comercial...",
      send: "Enviar",
      thinking: "Consultando especificações...",
      waBtn: "WhatsApp direto",
      plansBtn: "Ver planos",
      leadToggle: "Quer receber um resumo por e-mail ou WhatsApp?",
      leadPlaceholder: "Seu e-mail ou WhatsApp (opcional)",
      leadSend: "Salvar contato",
      leadOk: "Salvo! Nossa equipe pode te orientar diretamente.",
      leadErr: "Digite um e-mail ou WhatsApp válido.",
      waPrefix: "Olá, estou em thebestplanner.app e tenho uma dúvida sobre o TheBestPlanner 2027",
      ctxPrefix: "Estou vendo o plano",
    },
    fr: {
      fab: "Questions ? Spécialiste",
      kicker: "CONSEIL PRODUIT · THEBESTPLANNER 2027",
      title: "Spécialiste Technique & Produit",
      sub: "Compatibilité (iPad, reMarkable, Notion, Excel), installation 60s et offres.",
      welcome:
        "Bonjour ! Je suis le Spécialiste Produit TheBestPlanner 2027. Posez vos questions sur la compatibilité (iPad, GoodNotes, Notion, reMarkable, Excel), les tarifs ($17–$39) ou le téléchargement direct CDN. Comment puis-je vous aider ?",
      chips: [
        "Est-ce compatible iPad, Notion ou reMarkable ?",
        "Quelle formule choisir ($17, $29 ou $39) ?",
        "Comment télécharger après le paiement ?",
      ],
      placeholder: "Posez votre question technique ou produit...",
      send: "Envoyer",
      thinking: "Vérification des spécifications...",
      waBtn: "WhatsApp direct",
      plansBtn: "Voir les offres",
      leadToggle: "Souhaitez-vous recevoir un résumé par e-mail ?",
      leadPlaceholder: "Votre e-mail ou WhatsApp (optionnel)",
      leadSend: "Enregistrer",
      leadOk: "Enregistré ! Notre équipe reste à votre écoute.",
      leadErr: "Veuillez saisir un e-mail ou WhatsApp valide.",
      waPrefix: "Bonjour, je suis sur thebestplanner.app et j'ai une question sur TheBestPlanner 2027",
      ctxPrefix: "Je consulte l'offre",
    },
    it: {
      fab: "Domande? Specialista",
      kicker: "CONSULENZA PRODOTTO · THEBESTPLANNER 2027",
      title: "Specialista Tecnico & Prodotto",
      sub: "Compatibilità (iPad, reMarkable, Notion, Excel), setup 60s e piani.",
      welcome:
        "Ciao! Sono lo Specialista Prodotto di TheBestPlanner 2027. Chiedimi qualsiasi cosa su compatibilità (iPad, GoodNotes, Notion, reMarkable, Excel), prezzi ($17–$39) o download diretto CDN. Come posso aiutarti?",
      chips: [
        "Funziona su iPad, Notion o reMarkable?",
        "Quale piano conviene ($17, $29 o $39)?",
        "Come scarico e installo dopo il pagamento?",
      ],
      placeholder: "Scrivi la tua domanda tecnica o commerciale...",
      send: "Invia",
      thinking: "Controllo specifiche...",
      waBtn: "WhatsApp diretto",
      plansBtn: "Vedi i piani",
      leadToggle: "Vuoi ricevere un riepilogo via email?",
      leadPlaceholder: "La tua email o WhatsApp (opzionale)",
      leadSend: "Salva contatto",
      leadOk: "Salvato! Il nostro team può ricontattarti.",
      leadErr: "Inserisci un'email o WhatsApp valido.",
      waPrefix: "Ciao, sono su thebestplanner.app e ho una domanda su TheBestPlanner 2027",
      ctxPrefix: "Sto guardando il piano",
    },
  };

  function getCopy() {
    const l = getUiLang();
    return COPY[l] || COPY.en;
  }

  function localExpertFallback(msg, lang) {
    const m = (msg || "").toLowerCase();
    const l = ["es", "en", "de", "pt", "fr", "it"].includes(lang) ? lang : "en";
    if (l === "de") return "TheBestPlanner 2027 läuft auf iPad (GoodNotes, Notability, Samsung Notes, Penly), reMarkable Paper Pro (960×720 Landscape · 0 URIs), Notion OS (ohne Skripte), Excel/Google Sheets/OneNote (DE, EUR, ohne Makros) & Handy/Druck (19mm Duplex). Einmalzahlung $17–$39 USD (0 €/Mo) mit direktem CDN-Portal & Stripe PDF-Rechnung.";
    if (l === "pt") return "O TheBestPlanner 2027 funciona no iPad (GoodNotes, Notability, Samsung Notes, Penly), reMarkable Paper Pro (960×720 Landscape · 0 URIs), Notion OS (PT sem scripts), Excel/Google Sheets/OneNote (PT, BRL, sem macros) e Celular/Imprimível. Pagamento único $17–$39 USD (R$0/mês) com portal CDN direto e recibo Stripe.";
    if (l === "fr") return "TheBestPlanner 2027 fonctionne sur iPad (GoodNotes, Notability, Samsung Notes, Penly), reMarkable Paper Pro (960×720 Paysage · 0 URI), Notion OS (FR sans scripts), Excel/Google Sheets/OneNote (FR, EUR, sans macros) et Téléphone/Imprimable. Paiement unique $17–$39 USD (0 €/mois) avec portail CDN direct et facture Stripe.";
    if (l === "it") return "TheBestPlanner 2027 funziona su iPad (GoodNotes, Notability, Samsung Notes, Penly), reMarkable Paper Pro (960×720 Orizzontale · 0 URI), Notion OS (IT senza script), Excel/Google Sheets/OneNote (IT, EUR, senza macro) e Telefono/Stampabile. Pagamento unico $17–$39 USD (0 €/mese) con portale CDN diretto e fattura Stripe.";
    const isEn = l !== "es";
    if (/notion|widget|database|base|plantilla|template/.test(m)) {
      return isEn
        ? "Notion OS Ultimate V3.5 is included in Single ($17), Pack of 3 ($29), and All-In Suite ($39). Includes 1-click Notion templates in 5 themes (EN+ES · 10 relational databases + 8 Command Hubs, ~750 blocks, 100% Free-plan ready), 6-language .zip backups (8 CSV tables ready for Settings -> Import -> Markdown & CSV), and 5 live widgets. Test the simulator at thebestplanner.app/notion-preview.html."
        : "Notion OS Ultimate V3.5 viene incluido desde Individual ($17 USD), Pack de 3 ($29 USD) o Todo Incluido ($39 USD). Incluye plantillas 1-clic en 5 temas (ES+EN · 10 bases relacionales + 8 Centros de Mando, ~750 bloques, compatible con Notion Gratis), respaldos .zip en 6 idiomas (8 tablas ejecutivas en Configuración -> Importar -> Markdown & CSV) y 5 widgets en vivo. Prueba el simulador en thebestplanner.app/notion-preview.html.";
    }
    if (/teor|metodolog|cienc|science|method|gtd|okr|deep work|cognit|adhd|tdah|fundament/.test(m)) {
      return isEn
        ? "TheBestPlanner 2027 combines five evidence-based frameworks: Cognitive Load Theory (Sweller) with a Swiss grid to remove visual noise, Rule of 3 / Daily Key 3 to prevent 40-task paralysis, Cal Newport's Time Blocking & Deep Work (25-min blocks + 2-day buffer), David Allen's GTD Guilt-Free Reset to prevent abandonment after missed days, and OKRs + Atomic Habits tracking."
        : "TheBestPlanner 2027 integra cinco fundamentos científicos: Teoría de la Carga Cognitiva (Sweller) con retícula suiza sin ruido visual, Regla de 3 / Daily Key 3 (elimina parálisis por listas interminables), Deep Work y Time Blocking (Cal Newport, bloques de 25 min + colchón de 2 días), GTD con Reinicio Hoy sin Culpa (David Allen) para no abandonar tras un día difícil, y OKRs + Hábitos Atómicos (James Clear).";
    }
    if (/precio|cuesta|plan|cost|price|mxn|peso|usd|dolar|suscrip|mensual|factura|cfdi|equipo|team/.test(m)) {
      if (Date.now() < (window.TBP_PROMO_END_MS || 0)) {
        return isEn
          ? "Founders launch pricing (one-time payment, $0/month forever, auto-applied in Stripe): Single $7.50 USD (reg. $17), Pack of 3 $11.90 USD (reg. $29), All-In Suite 2027 + Free 2028 + Undated $14.90 USD (reg. $39), or Corporate Teams (10 users) $39 USD (reg. $99). Free 2027 PDF sample: https://thebestplanner.app/downloads/TheBestPlanner_2027_FREE_Interactive_Sampler_EN.pdf"
          : "Precios de lanzamiento Fundadores (pago único, $0/mes para siempre, automático en Stripe con Tarjeta, Apple/Google Pay y OXXO): Individual $7.50 USD / $149 MXN (regular $339), Pack de 3 $11.90 USD / $229 MXN (regular $579), Suite Completa 2027 + Regalo 2028 $14.90 USD / $299 MXN (regular $779) y Equipos (10 líderes) $39 USD / $789 MXN con CFDI 4.0. Muestra Gratis PDF: https://thebestplanner.app/downloads/TheBestPlanner_2027_Muestra_Gratis_7Dias.pdf";
      }
      return isEn
        ? "One-time payment ($0/month forever): Single Platform $17 USD, Custom Pack of 3 $29 USD (save 43%), All-In Suite 2027 + Free 2028 + Undated Lifetime $39 USD (all 5 platforms & 6 languages for +$10 more), or Corporate Teams (10 users) $99 USD with instant tax invoice / CFDI request inside the portal. Free 2027 PDF sample: https://thebestplanner.app/downloads/TheBestPlanner_2027_FREE_Interactive_Sampler_EN.pdf"
        : "Pago único sin suscripciones ($0/mes para siempre): Individual $17 USD (~$339 MXN, 1 plataforma), Pack de 3 $29 USD (~$579 MXN, -43%), Todo Incluido 2027 + Regalo 2028 + Atemporal $39 USD (~$779 MXN, las 5 plataformas y 6 idiomas por solo +$10 USD), y Licencia Equipos (10 personas) $99 USD con solicitud de factura CFDI 4.0 directo en tu portal. Muestra Gratis PDF: https://thebestplanner.app/downloads/TheBestPlanner_2027_Muestra_Gratis_7Dias.pdf";
    }
    if (/recib|descarg|instal|pagar|stripe|airdrop|download|deliver|install|link|hiperv/.test(m)) {
      return isEn
        ? "Immediately after secure Stripe checkout (Card, Apple Pay, or Google Pay), you land on your verified Direct Download Portal (empezar.html) with instant CDN links (no Google Drive login needed) and email recovery anytime. Includes GoodNotes .collection AND universal transparent PNG stickers for Notability, Samsung Notes & Penly, plus 1-click Google Sheets Make a Copy and zero-script OneNote."
        : "Justo al completar tu pago en Stripe (tarjeta, Apple Pay o Google Pay) entras al instante a tu Portal Verificado de Descarga Directa (empezar.html) con enlaces directos CDN (cero login de Google Drive) y recuperación por correo en cualquier momento. Incluye stickers .collection para GoodNotes y ZIP de 84 PNGs transparentes para Notability, Samsung Notes y Penly, Google Sheets Make a Copy en 1 clic y OneNote 100% sin scripts.";
    }
    return isEn
      ? "TheBestPlanner 2027 runs on iPad (GoodNotes 5/6, Notability, Samsung Notes), reMarkable 2/Paper Pro & Left-Handed, Notion OS (free plan), Excel/Google Sheets/OneNote/Planner, and Phone/Printable — 497 vector pages in 5–9.8 MB with 7 styles (Light + Midnight OLED) for $17–$39 USD one-time. Tell me your device and goal and I will recommend the ideal plan."
      : "TheBestPlanner 2027 funciona en iPad (GoodNotes 5/6, Notability, Samsung Notes), reMarkable Paper Pro y Zurdos, Notion OS (plan gratis), Excel/Sheets/OneNote y Teléfono/Imprimible: 497 páginas vectoriales en 5–9.8 MB, 7 estilos (Claro + Midnight OLED) y pago único ($17–$39 USD). Cuéntame qué dispositivo usas y te digo exactamente qué edición te conviene.";
  }

  function track(evName, params) {
    try {
      if (typeof window.clarity === "function") window.clarity("event", evName);
      if (typeof window.gtag === "function") window.gtag("event", evName, params || {});
    } catch (_) {}
  }

  function sendLeadBeacon(payload) {
    try {
      const body = JSON.stringify(Object.assign({
        session_id: getSessionId(),
        lang: getUiLang(),
        utm: getUtmPayload(),
      }, payload));
      fetch(API_BASE + "/api/v1/planner/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    } catch (_) {}
  }

  window.TBP_CAPTURE_LEAD = sendLeadBeacon;

  function injectConciergeCss() {
    if (document.getElementById("tbpConciergeCss")) return;
    const st = document.createElement("style");
    st.id = "tbpConciergeCss";
    st.textContent = `
      .tbp-concierge-root{position:fixed;right:18px;bottom:18px;z-index:950;font-family:var(--font-body,'Plus Jakarta Sans',system-ui,sans-serif)}
      .tbp-concierge-fab{display:inline-flex;align-items:center;gap:9px;padding:11px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:#0d2540;color:#fff;font-family:inherit;font-size:.82rem;font-weight:700;letter-spacing:-.01em;box-shadow:0 14px 34px rgba(13,37,64,.32);cursor:pointer;transition:transform .18s ease,box-shadow .18s ease,background .18s ease}
      .tbp-concierge-fab:hover{transform:translateY(-2px);background:#14365c;box-shadow:0 18px 40px rgba(13,37,64,.4)}
      .tbp-concierge-dot{width:9px;height:9px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.25);flex-shrink:0}
      .tbp-concierge-drawer{position:fixed;right:18px;bottom:70px;width:min(390px,calc(100vw - 24px));max-height:min(620px,calc(100vh - 96px));background:#fff;border:1px solid #cbd5e1;border-radius:20px;box-shadow:0 28px 70px rgba(13,37,64,.28);display:flex;flex-direction:column;overflow:hidden;opacity:0;transform:translateY(14px) scale(.98);pointer-events:none;transition:opacity .2s ease,transform .2s ease}
      .tbp-concierge-drawer.open{opacity:1;transform:translateY(0) scale(1);pointer-events:auto}
      .tbp-concierge-head{background:linear-gradient(135deg,#0d2540 0%,#173a63 100%);color:#fff;padding:15px 16px;display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
      .tbp-concierge-kicker{font-family:var(--font-mono,monospace);font-size:.64rem;font-weight:700;letter-spacing:.08em;color:#ff9a3d}
      .tbp-concierge-title{font-family:var(--font-display,inherit);font-size:1rem;font-weight:800;margin-top:2px}
      .tbp-concierge-sub{font-size:.74rem;color:#cbd5e1;margin-top:3px;line-height:1.35}
      .tbp-concierge-close{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#fff;width:28px;height:28px;border-radius:8px;font-size:.82rem;cursor:pointer;flex-shrink:0}
      .tbp-concierge-close:hover{background:rgba(255,255,255,.18)}
      .tbp-concierge-messages{flex:1 1 auto;overflow-y:auto;padding:13px 14px;display:flex;flex-direction:column;gap:10px;background:#f8fafc}
      .tbp-c-msg{max-width:90%;padding:10px 12px;border-radius:13px;font-size:.82rem;line-height:1.5;white-space:pre-wrap}
      .tbp-c-bot{align-self:flex-start;background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-bottom-left-radius:4px}
      .tbp-c-user{align-self:flex-end;background:#0d2540;color:#fff;border-bottom-right-radius:4px}
      .tbp-c-temp{opacity:.72;font-style:italic}
      .tbp-concierge-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 14px 4px;background:#f8fafc;border-top:1px solid #eef2f6}
      .tbp-c-chip{padding:6px 10px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#0d2540;font-family:inherit;font-size:.72rem;font-weight:600;cursor:pointer;text-align:left}
      .tbp-c-chip:hover{border-color:#c25300;background:#fff7ed}
      .tbp-concierge-form{display:flex;gap:7px;padding:10px 12px;background:#fff;border-top:1px solid #e2e8f0}
      .tbp-concierge-input{flex:1 1 auto;min-width:0;padding:9px 12px;border-radius:10px;border:1.5px solid #cbd5e1;font-family:inherit;font-size:.82rem;color:#0f172a;outline:none}
      .tbp-concierge-input:focus{border-color:#0d2540}
      .tbp-concierge-send{padding:9px 13px;border-radius:10px;border:none;background:#c25300;color:#fff;font-family:inherit;font-size:.8rem;font-weight:700;cursor:pointer;flex-shrink:0}
      .tbp-concierge-send:hover{background:#a84600}
      .tbp-concierge-send:disabled{opacity:.55;cursor:default}
      .tbp-concierge-followup{padding:6px 12px 8px;background:#fff;border-top:1px solid #f1f5f9}
      .tbp-concierge-lead-toggle{border:none;background:transparent;padding:0;font-family:inherit;font-size:.72rem;font-weight:700;color:#475569;text-decoration:underline;cursor:pointer}
      .tbp-concierge-lead-box{margin-top:7px;display:flex;flex-wrap:wrap;gap:6px}
      .tbp-concierge-lead-input{flex:1 1 160px;padding:7px 10px;border-radius:8px;border:1px solid #cbd5e1;font-family:inherit;font-size:.76rem}
      .tbp-concierge-lead-btn{padding:7px 10px;border-radius:8px;border:none;background:#0d2540;color:#fff;font-family:inherit;font-size:.74rem;font-weight:700;cursor:pointer}
      .tbp-concierge-lead-msg{width:100%;font-size:.72rem;font-weight:600}
      .tbp-concierge-lead-msg.ok{color:#15803d}
      .tbp-concierge-lead-msg.err{color:#b91c1c}
      .tbp-concierge-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;background:#f8fafc;border-top:1px solid #e2e8f0}
      .tbp-concierge-wa{font-size:.75rem;font-weight:700;color:#15803d;text-decoration:none;padding:5px 10px;border-radius:8px;background:#f0fdf4;border:1px solid #86efac}
      .tbp-concierge-wa:hover{background:#dcfce7}
      .tbp-concierge-plans{font-family:inherit;font-size:.75rem;font-weight:700;color:#0d2540;background:#fff;border:1px solid #cbd5e1;padding:5px 10px;border-radius:8px;cursor:pointer}
      .tbp-concierge-plans:hover{border-color:#0d2540}
      @media(max-width:520px){.tbp-concierge-root{right:12px;bottom:12px}.tbp-concierge-drawer{right:12px;bottom:64px;width:calc(100vw - 24px);max-height:calc(100vh - 84px)}}
    `;
    document.head.appendChild(st);
  }

  function mountConcierge() {
    if (document.getElementById("tbpConciergeRoot")) return;
    injectConciergeCss();

    const root = document.createElement("div");
    root.id = "tbpConciergeRoot";
    root.className = "tbp-concierge-root";
    root.innerHTML = `
      <button type="button" class="tbp-concierge-fab" id="tbpConciergeFab" aria-expanded="false" aria-controls="tbpConciergeDrawer">
        <span class="tbp-concierge-dot" aria-hidden="true"></span>
        <span class="tbp-concierge-fab-label" id="tbpConciergeFabLabel"></span>
      </button>

      <aside class="tbp-concierge-drawer" id="tbpConciergeDrawer" role="dialog" aria-label="Asesor de Marca TheBestPlanner 2027" aria-hidden="true">
        <div class="tbp-concierge-head">
          <div>
            <div class="tbp-concierge-kicker" id="tbpConciergeKicker"></div>
            <div class="tbp-concierge-title" id="tbpConciergeTitle"></div>
            <div class="tbp-concierge-sub" id="tbpConciergeSub"></div>
          </div>
          <button type="button" class="tbp-concierge-close" id="tbpConciergeClose" aria-label="Cerrar">✕</button>
        </div>

        <div class="tbp-concierge-messages" id="tbpConciergeMessages" aria-live="polite"></div>

        <div class="tbp-concierge-chips" id="tbpConciergeChips"></div>

        <form class="tbp-concierge-form" id="tbpConciergeForm">
          <input type="text" id="tbpConciergeInput" class="tbp-concierge-input" maxlength="600" autocomplete="off" />
          <button type="submit" id="tbpConciergeSend" class="tbp-concierge-send"></button>
        </form>

        <div class="tbp-concierge-followup">
          <button type="button" class="tbp-concierge-lead-toggle" id="tbpConciergeLeadToggle"></button>
          <div class="tbp-concierge-lead-box" id="tbpConciergeLeadBox" style="display:none;">
            <input type="text" id="tbpConciergeLeadInput" class="tbp-concierge-lead-input" maxlength="160" />
            <button type="button" id="tbpConciergeLeadBtn" class="tbp-concierge-lead-btn"></button>
            <div class="tbp-concierge-lead-msg" id="tbpConciergeLeadMsg"></div>
          </div>
        </div>

        <div class="tbp-concierge-foot">
          <a id="tbpConciergeWaLink" class="tbp-concierge-wa" target="_blank" rel="noopener"></a>
          <button type="button" id="tbpConciergePlansBtn" class="tbp-concierge-plans"></button>
        </div>
      </aside>
    `;
    document.body.appendChild(root);

    const fab = document.getElementById("tbpConciergeFab");
    const drawer = document.getElementById("tbpConciergeDrawer");
    const closeBtn = document.getElementById("tbpConciergeClose");
    const msgBox = document.getElementById("tbpConciergeMessages");
    const chipsBox = document.getElementById("tbpConciergeChips");
    const form = document.getElementById("tbpConciergeForm");
    const input = document.getElementById("tbpConciergeInput");
    const sendBtn = document.getElementById("tbpConciergeSend");
    const leadToggle = document.getElementById("tbpConciergeLeadToggle");
    const leadBox = document.getElementById("tbpConciergeLeadBox");
    const leadInput = document.getElementById("tbpConciergeLeadInput");
    const leadBtn = document.getElementById("tbpConciergeLeadBtn");
    const leadMsg = document.getElementById("tbpConciergeLeadMsg");
    const waLink = document.getElementById("tbpConciergeWaLink");
    const plansBtn = document.getElementById("tbpConciergePlansBtn");

    let history = [];
    let currentTierContext = "";
    let lastUserQuestion = "";
    let sending = false;

    function updateWaHref() {
      const c = getCopy();
      let txt = c.waPrefix;
      if (currentTierContext) txt += ` (${currentTierContext})`;
      if (lastUserQuestion) txt += `: "${lastUserQuestion.slice(0, 180)}"`;
      else txt += ".";
      waLink.href = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(txt)}`;
    }

    function formatSafeRichText(raw) {
      const escaped = String(raw || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
      const linkTokens = [];
      const makeAnchor = (href, label) => {
        const cleanHref = href.replace(/[.,;:!?\]\)]+$/, "");
        const idx = linkTokens.length;
        linkTokens.push(
          `<a href="${cleanHref}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;text-underline-offset:2px;word-break:break-word;">${label || cleanHref}</a>`
        );
        return `@@TBPLINK${idx}@@`;
      };
      // 1) Parse Markdown links [label](https://...) BEFORE bare URLs (prevents corrupted href="url](url" bug)
      let out = escaped.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s<>()\[\]"']+)\)/g, (_, label, url) => {
        return makeAnchor(url, label);
      });
      // 2) Bold formatting
      out = out.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
      // 3) Bare URLs (explicitly stop before ] ) [ ( quotes or whitespace)
      out = out.replace(/(https?:\/\/[^\s<>()\[\]"']+)/g, (url) => {
        const clean = url.replace(/[.,;:!?]+$/, "");
        const tail = url.slice(clean.length);
        return makeAnchor(clean, clean) + tail;
      });
      // 4) Restore safe anchor tokens
      return out.replace(/@@TBPLINK(\d+)@@/g, (_, i) => linkTokens[Number(i)] || "");
    }

    function appendMsg(role, text, isTemp) {
      const div = document.createElement("div");
      div.className = "tbp-c-msg " + (role === "user" ? "tbp-c-user" : "tbp-c-bot") + (isTemp ? " tbp-c-temp" : "");
      if (role === "user" || isTemp) {
        div.textContent = text;
      } else {
        div.innerHTML = formatSafeRichText(text);
      }
      msgBox.appendChild(div);
      msgBox.scrollTop = msgBox.scrollHeight;
      return div;
    }

    function syncCopy() {
      const c = getCopy();
      document.getElementById("tbpConciergeFabLabel").textContent = c.fab;
      document.getElementById("tbpConciergeKicker").textContent = c.kicker;
      document.getElementById("tbpConciergeTitle").textContent = c.title;
      document.getElementById("tbpConciergeSub").textContent = c.sub;
      drawer.setAttribute("aria-label", c.title + " — TheBestPlanner 2027");
      const closeLbl = { es: "Cerrar", en: "Close", de: "Schließen", pt: "Fechar", fr: "Fermer", it: "Chiudi" }[getUiLang()] || "Close";
      closeBtn.setAttribute("aria-label", closeLbl);
      input.placeholder = c.placeholder;
      sendBtn.textContent = c.send;
      leadToggle.textContent = c.leadToggle;
      leadInput.placeholder = c.leadPlaceholder;
      leadBtn.textContent = c.leadSend;
      waLink.textContent = c.waBtn + " →";
      plansBtn.textContent = c.plansBtn;
      updateWaHref();

      if (history.length === 0) {
        msgBox.innerHTML = "";
        appendMsg("assistant", c.welcome, false);
        chipsBox.innerHTML = "";
        c.chips.forEach((q) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "tbp-c-chip";
          b.textContent = q;
          b.addEventListener("click", () => askQuestion(q));
          chipsBox.appendChild(b);
        });
      }
    }

    function setOpen(open) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      fab.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        syncCopy();
        track("concierge_open", { tier: currentTierContext || "general" });
        setTimeout(() => input.focus(), 160);
      }
    }

    async function askQuestion(qText) {
      const text = (qText || "").trim();
      if (!text || sending) return;
      sending = true;
      lastUserQuestion = text;
      updateWaHref();
      chipsBox.style.display = "none";
      appendMsg("user", text, false);
      input.value = "";
      sendBtn.disabled = true;

      const c = getCopy();
      const lang = getUiLang();
      const typingEl = appendMsg("assistant", c.thinking, true);
      track("concierge_question", { lang, tier: currentTierContext || "general" });

      let reply = "";
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 14000);
        const resp = await fetch(API_BASE + "/api/v1/planner/concierge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            history: history.slice(-8),
            lang,
            context_tier: currentTierContext,
            session_id: getSessionId(),
            utm: getUtmPayload(),
          }),
          signal: controller.signal,
        });
        clearTimeout(timer);
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.ok && data.reply) reply = data.reply;
        }
      } catch (_) {}

      if (!reply) {
        reply = localExpertFallback(text, lang);
      }

      typingEl.remove();
      appendMsg("assistant", reply, false);
      if (/email|correo|mail|m[aá]ndame|env[ií]ame|whatsapp|muestra|enlace/i.test(text) && leadBox && leadBox.style.display === "none") {
        leadBox.style.display = "flex";
      }
      history.push({ role: "user", text });
      history.push({ role: "assistant", text: reply });
      sending = false;
      sendBtn.disabled = false;
      input.focus();
    }

    fab.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
    closeBtn.addEventListener("click", () => setOpen(false));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      askQuestion(input.value);
    });

    leadToggle.addEventListener("click", () => {
      const show = leadBox.style.display === "none";
      leadBox.style.display = show ? "flex" : "none";
      if (show) leadInput.focus();
    });

    leadBtn.addEventListener("click", () => {
      const c = getCopy();
      const val = (leadInput.value || "").trim();
      if (!val || val.length < 5) {
        leadMsg.textContent = c.leadErr;
        leadMsg.className = "tbp-concierge-lead-msg err";
        return;
      }
      const isEmail = val.includes("@");
      sendLeadBeacon({
        email: isEmail ? val : "",
        whatsapp: isEmail ? "" : val,
        question: lastUserQuestion || "Solicitó seguimiento desde el Asesor de Marca",
        tier: currentTierContext,
        event_type: "concierge_lead",
      });
      track("concierge_lead", { channel: isEmail ? "email" : "whatsapp" });
      try {
        if (typeof window.fbq === "function") window.fbq("track", "Lead", { content_name: "Brand Concierge Followup" });
      } catch (_) {}
      leadInput.value = "";
      leadMsg.textContent = c.leadOk;
      leadMsg.className = "tbp-concierge-lead-msg ok";
    });

    plansBtn.addEventListener("click", () => {
      setOpen(false);
      const pSec = document.getElementById("precios");
      if (pSec) pSec.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.location.href = `index.html?lang=${encodeURIComponent(getUiLang())}#precios`;
    });

    // Global hook so checkout modal or any CTA can open the Brand Specialist with context
    window.openBrandConcierge = function (opts) {
      opts = opts || {};
      if (opts.tier) currentTierContext = opts.tier;
      setOpen(true);
      if (opts.prefillQuestion) {
        askQuestion(opts.prefillQuestion);
      }
    };

    // React when visitor switches site language (buttons, portal .lp pills, OR #langSel dropdown)
    document.querySelectorAll(".lang-btn, .lp").forEach((btn) => {
      btn.addEventListener("click", () => setTimeout(syncCopy, 60));
    });
    const langSel = document.getElementById("langSel");
    if (langSel) {
      langSel.addEventListener("change", () => setTimeout(syncCopy, 60));
    }

    syncCopy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountConcierge);
  } else {
    mountConcierge();
  }
})();
