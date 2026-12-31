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

  function isPromoActive() {
    return typeof window.TBP_PROMO_END_MS === "number" ? Date.now() < window.TBP_PROMO_END_MS : true;
  }

  function isXmas90Active() {
    const end = typeof window.TBP_XMAS90_END_MS === "number" ? window.TBP_XMAS90_END_MS : 0;
    return Date.now() < end;
  }

  function getDefaultCurrency() {
    try {
      const saved = (localStorage.getItem("tbp_currency") || "").toLowerCase();
      if (saved === "mxn" || saved === "usd") return saved;
    } catch (_) {}
    const l = getUiLang();
    if (l === "es") {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        if (/Mexico|Monterrey|Merida|Tijuana|Cancun|Chihuahua|Hermosillo|Mazatlan|Bahia_Banderas|Matamoros|Ojinaga/i.test(tz)) return "mxn";
      } catch (_) {}
      return "mxn";
    }
    return "usd";
  }

  function getSuiteDisplayPrice(curr) {
    const c = (curr || "mxn").toLowerCase();
    if (isXmas90Active()) return c === "mxn" ? "$79 MXN" : "$3.90 USD";
    if (isPromoActive()) return c === "mxn" ? "$299 MXN" : "$14.90 USD";
    return c === "mxn" ? "$779 MXN" : "$39 USD";
  }

  function getSuiteNumericPrice(curr) {
    const c = (curr || "mxn").toLowerCase();
    if (isXmas90Active()) return c === "mxn" ? 79 : 3.9;
    if (isPromoActive()) return c === "mxn" ? 299 : 14.9;
    return c === "mxn" ? 779 : 39;
  }

  function isPostPurchasePage() {
    try {
      return /(empezar|vip-welcome|academia-onenote|widgets|ai-coach|cal\.html)/i.test(window.location.pathname || "");
    } catch (_) {
      return false;
    }
  }

  function buildCopy() {
    const x90 = isXmas90Active();
    const promo = isPromoActive();
    return {
      es: {
        fab: "¿Dudas? Asesor del Planner",
        kicker: "ASISTENTE · THEBESTPLANNER 2027",
        title: "Especialista Técnico-Comercial",
        sub: "Enlace de pago por correo/WhatsApp, compatibilidad V2 e instalación en 60s.",
        welcome:
          "Hola. Soy el Especialista de TheBestPlanner 2027. ¿Quieres que te envíe el enlace de pago (Tarjeta, Apple/Google Pay u OXXO) a tu correo o WhatsApp para abrirlo con calma, o tienes alguna duda sobre tu dispositivo?",
        payChip: "Enviarme el enlace de pago por Correo o WhatsApp",
        chips: [
          "Enviarme el enlace de pago por Correo o WhatsApp",
          "¿Funciona en mi iPad, Notion o reMarkable?",
          x90 ? "¿Qué incluye la Edición Especial ($39–$79 MXN)?" : (promo ? "¿Qué plan me conviene ($199–$299 MXN)?" : "¿Qué plan me conviene ($199–$299 MXN / $9.90–$14.90 USD)?"),
          "¿Cómo recibo e instalo al pagar?",
        ],
        postChips: [
          "¿Cómo toco los hipervínculos sin rayar encima en GoodNotes?",
          "¿Cómo duplico la plantilla de Notion V3.5 en 1 clic?",
          "¿Cómo copio el bloc de OneNote a mi cuenta (sin .onepkg)?",
          "Compré en Etsy, ¿cómo activo mi portal y bono 2028?",
        ],
        placeholder: "Escribe tu pregunta o pide tu enlace de pago...",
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
        plTitle: "Recibe tu enlace directo de pago (Stripe)",
        plSub: "Suite 2027 + 2028 Gratis (5 plataformas) · Pago único · Tarjeta, Apple/Google Pay u OXXO.",
        plWaBtn: "Recibir enlace por WhatsApp →",
        plWaGen: "Generando enlace para WhatsApp...",
        plWaDone: "Listo. Si no abrió WhatsApp, toca el enlace directo abajo:",
        plEmailPh: "Tu correo (te llega en segundos)",
        plEmailBtn: "Enviar al correo",
        plEmailGen: "Enviando...",
        plEmailOk: "✓ Enlace de pago enviado a tu correo (revisa bandeja o spam).",
        plEmailErr: "Escribe un correo válido (ej. nombre@correo.com).",
        plOpenDirect: "Abrir pago ahora →",
        plErr: "No se pudo generar el enlace ahora. Intenta de nuevo o toca WhatsApp directo.",
        plReplyIntro: "Con gusto. Te dejo aquí las dos opciones en 1 toque para recibir tu enlace seguro de pago (Tarjeta, Apple/Google Pay u OXXO) y abrirlo cuando quieras en Safari o Chrome:",
      },
      en: {
        fab: "Questions? Brand Specialist",
        kicker: "BRAND LEAD · THEBESTPLANNER 2027",
        title: "Technical & Product Specialist",
        sub: "Payment link by Email/WhatsApp, V2 compatibility & 60-second setup.",
        welcome:
          "Hello! I am the TheBestPlanner 2027 Specialist. Would you like me to send your direct payment link (Card, Apple/Google Pay, or PayPal) to your Email or WhatsApp so you can open it easily, or do you have a question about your device?",
        payChip: "Send me the payment link by Email or WhatsApp",
        chips: [
          "Send me the payment link by Email or WhatsApp",
          "Does it work on iPad, Notion or reMarkable?",
          x90 ? "What's included in the Holiday Special ($1.90–$3.90)?" : (promo ? "Which plan fits me ($9.90–$14.90)?" : "Which plan fits me ($17, $29 or $39)?"),
          "How do I download and install after paying?",
        ],
        postChips: [
          "How do I tap hyperlinks in GoodNotes / Notability?",
          "How do I duplicate the Notion V3.5 template?",
          "How do I copy the OneNote notebook to OneDrive?",
          "I bought on Etsy — how do I activate my portal & 2028 bonus?",
        ],
        placeholder: "Ask a question or request your payment link...",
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
        plTitle: "Get your direct Stripe payment link",
        plSub: "All-In Suite 2027 + Free 2028 (5 platforms) · One-time payment · Card, Apple/Google Pay.",
        plWaBtn: "Send link via WhatsApp →",
        plWaGen: "Generating WhatsApp link...",
        plWaDone: "Ready. If WhatsApp didn't open, tap the direct checkout link below:",
        plEmailPh: "Your email (arrives in seconds)",
        plEmailBtn: "Email me link",
        plEmailGen: "Sending...",
        plEmailOk: "✓ Payment link sent to your inbox (check inbox or spam).",
        plEmailErr: "Please enter a valid email address.",
        plOpenDirect: "Open checkout now →",
        plErr: "Could not generate the link right now. Please try again or tap Direct WhatsApp.",
        plReplyIntro: "Gladly! Choose below to receive your secure Stripe payment link in 1 tap via WhatsApp or Email so you can finish comfortably in Safari or Chrome:",
      },
      de: {
        fab: "Fragen? Produktspezialist",
        kicker: "PRODUKTBERATUNG · THEBESTPLANNER 2027",
        title: "Technik- & Produktspezialist",
        sub: "Zahlungslink per E-Mail/WhatsApp, Kompatibilität & 60-Sek.-Setup.",
        welcome:
          "Hallo! Möchtest du, dass ich dir den direkten Zahlungslink per E-Mail oder WhatsApp sende, oder hast du eine Frage zur Kompatibilität (iPad, reMarkable, Notion, Excel, OneNote)?",
        payChip: "Zahlungslink per E-Mail oder WhatsApp senden",
        chips: [
          "Zahlungslink per E-Mail oder WhatsApp senden",
          "Funktioniert es auf iPad, Notion oder reMarkable?",
          x90 ? "Was enthält das Weihnachts-Special ($1.90–$3.90)?" : (promo ? "Welcher Plan passt zu mir ($9.90–$14.90)?" : "Welcher Plan passt zu mir ($17, $29 oder $39)?"),
          "Wie lade ich nach dem Kauf herunter?",
        ],
        placeholder: "Stelle eine Frage oder fordere den Zahlungslink an...",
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
        plTitle: "Direkten Stripe-Zahlungslink erhalten",
        plSub: "All-In Suite 2027 + 2028 Gratis (5 Plattformen) · Einmalzahlung.",
        plWaBtn: "Link per WhatsApp senden →",
        plWaGen: "Link wird erstellt...",
        plWaDone: "Fertig. Oder öffne den Link direkt:",
        plEmailPh: "Deine E-Mail-Adresse",
        plEmailBtn: "Per E-Mail senden",
        plEmailGen: "Wird gesendet...",
        plEmailOk: "✓ Zahlungslink wurde an deine E-Mail gesendet.",
        plEmailErr: "Bitte gib eine gültige E-Mail-Adresse ein.",
        plOpenDirect: "Jetzt bezahlen →",
        plErr: "Link konnte nicht erstellt werden. Bitte erneut versuchen.",
        plReplyIntro: "Sehr gerne! Wähle unten WhatsApp oder E-Mail, um deinen sicheren Stripe-Zahlungslink sofort zu erhalten:",
      },
      pt: {
        fab: "Dúvidas? Especialista",
        kicker: "CONSULTORIA · THEBESTPLANNER 2027",
        title: "Especialista Técnico e de Produto",
        sub: "Link de pagamento por E-mail/WhatsApp, compatibilidade e instalação em 60s.",
        welcome:
          "Olá! Quer que eu te envie o link direto de pagamento por E-mail ou WhatsApp para abrir com calma, ou tem alguma dúvida sobre compatibilidade (iPad, Notion, reMarkable, Excel, OneNote)?",
        payChip: "Enviar o link de pagamento por E-mail ou WhatsApp",
        chips: [
          "Enviar o link de pagamento por E-mail ou WhatsApp",
          "Funciona no iPad, Notion ou reMarkable?",
          x90 ? "O que inclui o Especial de Natal ($1.90–$3.90)?" : (promo ? "Qual plano vale mais a pena ($9.90–$14.90)?" : "Qual plano vale mais a pena ($17, $29 ou $39)?"),
          "Como recebo e instalo após pagar?",
        ],
        placeholder: "Digite sua dúvida ou peça o link de pagamento...",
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
        plTitle: "Receba seu link direto de pagamento (Stripe)",
        plSub: "Suite Completa 2027 + 2028 Grátis (5 plataformas) · Pagamento único.",
        plWaBtn: "Receber link pelo WhatsApp →",
        plWaGen: "Gerando link...",
        plWaDone: "Pronto! Ou abra o pagamento direto abaixo:",
        plEmailPh: "Seu e-mail (chega em segundos)",
        plEmailBtn: "Enviar por e-mail",
        plEmailGen: "Enviando...",
        plEmailOk: "✓ Link de pagamento enviado para seu e-mail.",
        plEmailErr: "Digite um e-mail válido.",
        plOpenDirect: "Abrir pagamento agora →",
        plErr: "Não foi possível gerar o link agora. Tente novamente.",
        plReplyIntro: "Claro! Escolha abaixo se prefere receber seu link seguro do Stripe pelo WhatsApp ou por E-mail em 1 toque:",
      },
      fr: {
        fab: "Questions ? Spécialiste",
        kicker: "CONSEIL PRODUIT · THEBESTPLANNER 2027",
        title: "Spécialiste Technique & Produit",
        sub: "Lien de paiement par E-mail/WhatsApp, compatibilité et installation 60s.",
        welcome:
          "Bonjour ! Souhaitez-vous recevoir le lien de paiement direct par E-mail ou WhatsApp pour payer tranquillement, ou avez-vous une question sur la compatibilité (iPad, Notion, reMarkable, Excel, OneNote) ?",
        payChip: "Recevoir le lien de paiement par E-mail ou WhatsApp",
        chips: [
          "Recevoir le lien de paiement par E-mail ou WhatsApp",
          "Est-ce compatible iPad, Notion ou reMarkable ?",
          x90 ? "Que comprend l'Offre Noël ($1.90–$3.90) ?" : (promo ? "Quelle formule choisir ($9.90–$14.90) ?" : "Quelle formule choisir ($17, $29 ou $39) ?"),
          "Comment télécharger après le paiement ?",
        ],
        placeholder: "Posez votre question ou demandez le lien...",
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
        plTitle: "Recevez votre lien de paiement Stripe",
        plSub: "Suite Complète 2027 + 2028 Offert (5 plateformes) · Paiement unique.",
        plWaBtn: "Recevoir sur WhatsApp →",
        plWaGen: "Création du lien...",
        plWaDone: "Prêt ! Ou ouvrez le paiement directement :",
        plEmailPh: "Votre e-mail (envoi instantané)",
        plEmailBtn: "Envoyer par e-mail",
        plEmailGen: "Envoi...",
        plEmailOk: "✓ Lien de paiement envoyé dans votre boîte mail.",
        plEmailErr: "Veuillez saisir un e-mail valide.",
        plOpenDirect: "Ouvrir le paiement →",
        plErr: "Impossible de générer le lien. Réessayez.",
        plReplyIntro: "Avec plaisir ! Choisissez ci-dessous WhatsApp ou E-mail pour recevoir votre lien de paiement Stripe sécurisé :",
      },
      it: {
        fab: "Domande? Specialista",
        kicker: "CONSULENZA PRODOTTO · THEBESTPLANNER 2027",
        title: "Specialista Tecnico & Prodotto",
        sub: "Link di pagamento via Email/WhatsApp, compatibilità e setup 60s.",
        welcome:
          "Ciao! Vuoi ricevere il link diretto di pagamento via Email o WhatsApp per completarlo con calma, o hai domande sulla compatibilità (iPad, Notion, reMarkable, Excel, OneNote)?",
        payChip: "Inviami il link di pagamento via Email o WhatsApp",
        chips: [
          "Inviami il link di pagamento via Email o WhatsApp",
          "Funziona su iPad, Notion o reMarkable?",
          x90 ? "Cosa include lo Speciale Natale ($1.90–$3.90)?" : (promo ? "Quale piano conviene ($9.90–$14.90)?" : "Quale piano conviene ($199–$299 MXN / $9.90–$14.90 USD)?"),
          "Come scarico e installo dopo il pagamento?",
        ],
        placeholder: "Scrivi una domanda o richiedi il link...",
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
        plTitle: "Ricevi il link diretto di pagamento (Stripe)",
        plSub: "Suite Completa 2027 + 2028 Gratis (5 piattaforme) · Pagamento unico.",
        plWaBtn: "Ricevi su WhatsApp →",
        plWaGen: "Generazione link...",
        plWaDone: "Pronto! Oppure apri subito il pagamento:",
        plEmailPh: "La tua email (arriva in pochi secondi)",
        plEmailBtn: "Invia via email",
        plEmailGen: "Invio...",
        plEmailOk: "✓ Link di pagamento inviato alla tua email.",
        plEmailErr: "Inserisci un'email valida.",
        plOpenDirect: "Apri pagamento ora →",
        plErr: "Impossibile generare il link ora. Riprova.",
        plReplyIntro: "Volentieri! Scegli qui sotto WhatsApp o Email per ricevere subito il tuo link sicuro Stripe:",
      },
    };
  }

  function getCopy() {
    const l = getUiLang();
    const map = buildCopy();
    return map[l] || map.en;
  }

  function localExpertFallback(msg, lang) {
    const m = (msg || "").toLowerCase();
    const l = ["es", "en", "de", "pt", "fr", "it"].includes(lang) ? lang : "en";
    const x90 = isXmas90Active();
    const pRange = x90 ? "$1.90–$3.90 USD (reg. $17–$39)" : (isPromoActive() ? "$9.90–$14.90 USD (reg. $17–$39)" : "$17–$39 USD");
    if (l === "de") return `TheBestPlanner 2027 V2 läuft auf iPad (GoodNotes, Notability, Samsung Notes — 496 Seiten, 17.880+ Links), 7 E-Ink-Geräten (reMarkable Paper Pro/Move/2, Supernote, Scribe), Notion OS V3.5 (10 Datenbanken + 8 Hubs), Excel/Google Sheets V2 (22 Blätter, 6.119 Formeln) + OneNote & Handy/Druck. Einmalzahlung ${pRange} (0 €/Mo, Stripe & PayPal) mit direktem CDN-Portal (empezar.html).`;
    if (l === "pt") return `O TheBestPlanner 2027 V2 funciona no iPad (GoodNotes, Notability, Samsung Notes — 496 págs, 17.880+ links), 7 dispositivos E-Ink (reMarkable Paper Pro/Move/2, Supernote, Scribe), Notion OS V3.5 (10 bases + 8 Centros), Excel/Google Sheets V2 (22 abas, 6.119 fórmulas) + OneNote e Celular/Imprimível. Pagamento único ${pRange} (R$0/mês, Stripe & PayPal) com portal CDN direto (empezar.html).`;
    if (l === "fr") return `TheBestPlanner 2027 V2 fonctionne sur iPad (GoodNotes, Notability, Samsung Notes — 496 pages, 17 880+ liens), 7 appareils E-Ink (reMarkable Paper Pro/Move/2, Supernote, Scribe), Notion OS V3.5 (10 bases + 8 Hubs), Excel/Google Sheets V2 (22 onglets, 6 119 formules) + OneNote et Mobile/Imprimable. Paiement unique ${pRange} (0 €/mois, Stripe & PayPal) avec portail CDN direct (empezar.html).`;
    if (l === "it") return `TheBestPlanner 2027 V2 funziona su iPad (GoodNotes, Notability, Samsung Notes — 496 pagine, 17.880+ link), 7 dispositivi E-Ink (reMarkable Paper Pro/Move/2, Supernote, Scribe), Notion OS V3.5 (10 database + 8 Hub), Excel/Google Sheets V2 (22 fogli, 6.119 formule) + OneNote e Mobile/Stampabile. Pagamento unico ${pRange} (0 €/mese, Stripe & PayPal) con portale CDN diretto (empezar.html).`;
    const isEn = l !== "es";
    if (/etsy|improbearsai|vip-welcome/.test(m)) {
      return isEn
        ? "If you bought on Etsy (ImproBearsAI), your starter files are in Etsy -> Purchases & reviews, and you can activate your 1-Click Multi-Device Download Portal + Free 2028 Bonus by entering your email and Etsy Order # at https://thebestplanner.app/vip-welcome.html."
        : "Si compraste en Etsy (ImproBearsAI), tus archivos iniciales están en Etsy -> Compras y reseñas, y puedes activar tu Portal 1-Clic multi-dispositivo + Bono Año 2028 Gratis ingresando tu correo y número de orden de Etsy en https://thebestplanner.app/vip-welcome.html.";
    }
    if (/onenote|one note|onepkg|etiles|academia-onenote/.test(m)) {
      return isEn
        ? "OneNote Ultimate V2 (521 pages, 365 daily sheets, Standard & Large Print +30%, Light & OLED) needs zero .onepkg files: open your 1-Click Master Notebook -> click 'Open in Desktop App' -> right-click each section -> 'Move or Copy' into your own OneDrive notebook (use 75% View on 13\" screens), or download the Direct PDF (no ZIP). Guide: https://thebestplanner.app/academia-onenote.html."
        : "OneNote Ultimate V2 (521 páginas reales, 365 hojas diarias, Letra Estándar y Grande +30%, Claro y OLED) no requiere archivos .onepkg: abre tu Bloc Maestro 1-Clic -> pulsa 'Abrir en la aplicación de escritorio' -> clic derecho en cada sección -> 'Mover o copiar' a tu bloc en OneDrive (usa Vista 75% en 13\"), o descarga el PDF Directo sin ZIP. Guía: https://thebestplanner.app/academia-onenote.html.";
    }
    if (/excel|sheets|f[oó]rmula|formula|22 hojas/.test(m)) {
      return isEn
        ? "Excel & Google Sheets V2 includes 22 connected plain-language tabs and 6,119 macro-free formulas (starting at 00_Start_Here, 01_Main_Dashboard, and 02_Mobile_Quick_Log) in 3 themes (Light, Midnight OLED, Calm Sage ADHD), With Examples & Clean editions, plus 1-Click Google Sheets Make a Copy."
        : "Excel y Google Sheets V2 incluye 22 hojas conectadas en lenguaje natural con 6,119 fórmulas automáticas sin macros (empezando en 00_Empieza_Aqui, 01_Resumen_General y 02_Registro_Movil) en 3 temas (Claro, Midnight OLED y Salvia Calma), versión Con Ejemplos y Limpia, más copia en 1 clic a Google Sheets.";
    }
    if (/notion|widget|database|base|plantilla|template|duplic/.test(m)) {
      return isEn
        ? "Notion OS Ultimate V3.5 runs 100% on the Free Notion plan ($0/mo) with 10 relational databases + 8 Command Hubs (~750 blocks) in 5 1-click themes (click the overlapping-squares Duplicate icon ⧉ at the top-right), 6-language .zip backups (8 CSV tables), and 5 live widgets. Simulator: https://thebestplanner.app/notion-preview.html."
        : "Notion OS Ultimate V3.5 funciona al 100% en Notion Gratis ($0/mes) con 10 bases relacionales + 8 Centros de Mando (~750 bloques) en 5 temas 1-clic (pulsa el ícono de dos cuadros superpuestos ⧉ arriba a la derecha para duplicar), respaldos .zip en 6 idiomas (8 tablas CSV) y 5 widgets en vivo. Simulador: https://thebestplanner.app/notion-preview.html.";
    }
    if (/hiperv|hyperlink|raya encima|no salta|modo lectura|l[aá]piz tachado/.test(m)) {
      return isEn
        ? "To tap any of the 17,880+ hyperlinks without drawing over them: in GoodNotes 5/6 tap the crossed-out pen icon at the top-right (Read-Only mode); in Notability select the Hand/Finger tool; in Samsung Notes tap the Book icon."
        : "Para tocar cualquiera de los 17,880+ hipervínculos sin rayar encima: en GoodNotes 5/6 pulsa el ícono de lápiz tachado arriba a la derecha (Modo Lectura); en Notability elige la herramienta Mano/Dedo; en Samsung Notes toca el ícono de Libro.";
    }
    if (/teor|metodolog|cienc|science|method|gtd|okr|deep work|cognit|adhd|tdah|fundament/.test(m)) {
      return isEn
        ? "TheBestPlanner 2027 combines five evidence-based frameworks: Cognitive Load Theory (Sweller) with a Swiss grid to remove visual noise, Rule of 3 / Daily Key 3 to prevent 40-task paralysis, Cal Newport's Time Blocking & Deep Work (25-min blocks + 2-day buffer), David Allen's GTD Guilt-Free Reset to prevent abandonment after missed days, and OKRs + Atomic Habits tracking."
        : "TheBestPlanner 2027 integra cinco fundamentos científicos: Teoría de la Carga Cognitiva (Sweller) con retícula suiza sin ruido visual, Regla de 3 / Daily Key 3 (elimina parálisis por listas interminables), Deep Work y Time Blocking (Cal Newport, bloques de 25 min + colchón de 2 días), GTD con Reinicio Hoy sin Culpa (David Allen) para no abandonar tras un día difícil, y OKRs + Hábitos Atómicos (James Clear).";
    }
    if (/precio|cuesta|plan|cost|price|mxn|peso|usd|dolar|suscrip|mensual|factura|cfdi|equipo|team|paypal|navidad|holiday/.test(m)) {
      if (x90) {
        return isEn
          ? "Special Offer -90% (one-time payment, $0/month forever, Card, Apple/Google Pay, or PayPal): Single $1.90 USD (reg. $17), Pack of 3 $2.90 USD (reg. $29), All-In Suite 2027 + Free 2028 + Studio $3.90 USD (reg. $39), or Teams (10 users) $9.90 USD (reg. $99). Use the buttons below to receive your payment link by Email or WhatsApp."
          : "Edición Especial -90% (pago único, $0/mes para siempre, con Tarjeta, Apple/Google Pay, PayPal u OXXO en MXN): Individual $39 MXN / $1.90 USD, Pack de 3 $59 MXN / $2.90 USD, Suite Completa 2027 + Studio + Regalo 2028 $79 MXN / $3.90 USD y Equipos (10 líderes) $199 MXN / $9.90 USD. Usa los botones de abajo para recibir tu enlace de pago por Correo o WhatsApp.";
      }
      if (isPromoActive()) {
        return isEn
          ? "Founders launch pricing (one-time payment, $0/month forever, Card, Apple/Google Pay, or PayPal): Single $9.90 USD (reg. $17), Pack of 3 $11.90 USD (reg. $29 — includes 390+ V2 stickers & 32 covers), All-In Suite 2027 + Free 2028 + Undated $14.90 USD (reg. $39), or Corporate Teams (10 users) $39 USD (reg. $99). Free 2027 PDF sample: https://thebestplanner.app/downloads/TheBestPlanner_2027_FREE_Interactive_Sampler_EN.pdf"
          : "Precios de lanzamiento Fundadores (pago único, $0/mes para siempre, con Tarjeta, Apple/Google Pay, PayPal y OXXO en MXN): Individual $9.90 USD / $199 MXN (regular $339), Pack de 3 $11.90 USD / $229 MXN (regular $579 — incluye 390+ stickers V2 y 32 portadas), Suite Completa 2027 + Regalo 2028 $14.90 USD / $299 MXN (regular $779) y Equipos (10 líderes) $39 USD / $789 MXN con CFDI 4.0. Muestra Gratis PDF: https://thebestplanner.app/downloads/TheBestPlanner_2027_Muestra_Gratis_7Dias.pdf";
      }
      return isEn
        ? "One-time payment ($0/month forever, Card, Apple/Google Pay, or PayPal): Single Platform $17 USD, Custom Pack of 3 $29 USD, All-In Suite 2027 + Free 2028 + Undated Lifetime $39 USD (all 5 platforms & 6 languages), or Corporate Teams (10 users) $99 USD with instant tax invoice / CFDI request inside the portal. Free 2027 PDF sample: https://thebestplanner.app/downloads/TheBestPlanner_2027_FREE_Interactive_Sampler_EN.pdf"
        : "Pago único sin suscripciones ($0/mes para siempre, Tarjeta, Apple/Google Pay, PayPal y OXXO): Individual $17 USD (~$339 MXN), Pack de 3 $29 USD (~$579 MXN), Todo Incluido 2027 + Regalo 2028 + Atemporal $39 USD (~$779 MXN, las 5 plataformas y 6 idiomas), y Licencia Equipos (10 personas) $99 USD con Factura CFDI 4.0 directo en el portal. Muestra Gratis PDF: https://thebestplanner.app/downloads/TheBestPlanner_2027_Muestra_Gratis_7Dias.pdf";
    }
    if (/recib|descarg|instal|pagar|stripe|airdrop|download|deliver|install|link|oxxo/.test(m)) {
      return isEn
        ? "Immediately after checkout via Stripe (Card, Apple/Google Pay, OXXO) or PayPal, you enter your Direct CDN Download Portal (https://thebestplanner.app/empezar.html) with instant links (no Google Drive login needed), email recovery on any device, 390+ V2 stickers (.collection + PNG) & 32 covers, 1-click Google Sheets Make a Copy, and 1-click OneNote Master Notebooks."
        : "Justo al completar tu pago en Stripe (Tarjeta, Apple/Google Pay u OXXO en MXN) o PayPal entras al instante a tu Portal de Descarga Directa CDN (https://thebestplanner.app/empezar.html) sin Google Drive, con recuperación por correo en cualquier dispositivo, 390+ stickers V2 (.collection y PNG) + 32 portadas, Google Sheets en 1 clic y Blocs Maestros OneNote 1-clic.";
    }
    return isEn
      ? `TheBestPlanner 2027 V2 runs on iPad/Tablets (GoodNotes 5/6, Notability, Samsung Notes — 496 vector pages, 17,880+ hyperlinks), 7 E-Ink devices (reMarkable Paper Pro/Move/2, Supernote, Scribe), Notion OS V3.5 (free plan), Excel/Google Sheets V2 (22 tabs, 6,119 formulas) + OneNote (521p), and Mobile/Printable for ${pRange} one-time. Tell me your device and goal and I will recommend the ideal plan.`
      : `TheBestPlanner 2027 V2 funciona en iPad/Tablets (GoodNotes 5/6, Notability, Samsung Notes — 496 páginas vectoriales, 17,880+ hipervínculos), 7 dispositivos E-Ink (reMarkable Paper Pro/Move/2, Supernote, Scribe), Notion OS V3.5 (plan gratis), Excel/Sheets V2 (22 hojas, 6,119 fórmulas) + OneNote (521 págs) y Móvil/Imprimible en pago único (${x90 ? "$39–$79 MXN / $1.90–$3.90 USD" : (isPromoActive() ? "$199–$299 MXN / $9.90–$14.90 USD" : "$17–$39 USD")}). Cuéntame qué dispositivo usas y te recomiendo la edición ideal.`;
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
        page_path: window.location.pathname || "/",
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
      .tbp-concierge-drawer{position:fixed;right:18px;bottom:70px;width:min(390px,calc(100vw - 24px));max-height:min(620px,calc(100dvh - 96px));background:#fff;border:1px solid #cbd5e1;border-radius:20px;box-shadow:0 28px 70px rgba(13,37,64,.28);display:flex;flex-direction:column;overflow:hidden;opacity:0;transform:translateY(14px) scale(.98);pointer-events:none;transition:opacity .2s ease,transform .2s ease}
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
      .tbp-c-chip-pay{border-color:#ff7a00;background:#fff7ed;color:#9a3412;font-weight:700}
      .tbp-c-chip-pay:hover{background:#ffedd5;border-color:#c25300}
      .tbp-c-paycard{max-width:96%;align-self:stretch;background:#fff;border:1.5px solid #fed7aa;border-radius:14px;padding:11px 12px;box-shadow:0 4px 14px rgba(13,37,64,.06);display:flex;flex-direction:column;gap:8px}
      .tbp-c-paycard-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .tbp-c-paycard-title{font-size:.79rem;font-weight:800;color:#0d2540}
      .tbp-c-paycard-curr{display:inline-flex;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;flex-shrink:0}
      .tbp-c-paycard-curr button{border:none;background:#fff;color:#475569;font-family:inherit;font-size:.66rem;font-weight:800;padding:3px 7px;cursor:pointer}
      .tbp-c-paycard-curr button.active{background:#0d2540;color:#fff}
      .tbp-c-paycard-sub{font-size:.71rem;color:#475569;line-height:1.35}
      .tbp-c-paycard-price{font-size:.78rem;font-weight:800;color:#c25300}
      .tbp-c-paycard-wa{width:100%;padding:8px 11px;border-radius:9px;border:none;background:#16a34a;color:#fff;font-family:inherit;font-size:.76rem;font-weight:800;cursor:pointer;text-align:center}
      .tbp-c-paycard-wa:hover{background:#15803d}
      .tbp-c-paycard-wa:disabled{opacity:.6;cursor:default}
      .tbp-c-paycard-row{display:flex;gap:6px}
      .tbp-c-paycard-input{flex:1 1 auto;min-width:0;padding:7px 9px;border-radius:8px;border:1px solid #cbd5e1;font-family:inherit;font-size:.75rem;color:#0f172a;outline:none}
      .tbp-c-paycard-input:focus{border-color:#0d2540}
      .tbp-c-paycard-emailbtn{padding:7px 10px;border-radius:8px;border:none;background:#0d2540;color:#fff;font-family:inherit;font-size:.73rem;font-weight:700;cursor:pointer;flex-shrink:0}
      .tbp-c-paycard-emailbtn:hover{background:#173a63}
      .tbp-c-paycard-emailbtn:disabled{opacity:.6;cursor:default}
      .tbp-c-paycard-status{font-size:.71rem;font-weight:700;line-height:1.35}
      .tbp-c-paycard-status.ok{color:#15803d}
      .tbp-c-paycard-status.err{color:#b91c1c}
      .tbp-c-paycard-direct{display:inline-block;margin-top:4px;font-size:.74rem;font-weight:800;color:#c25300;text-decoration:underline}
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
      @media(max-width:768px){.tbp-concierge-root{right:12px;bottom:14px}.tbp-concierge-root.has-sticky-bar{bottom:74px}.tbp-concierge-fab{width:46px;height:46px;padding:0;justify-content:center;border-radius:50%}.tbp-concierge-fab-label{display:none}.tbp-concierge-fab::after{content:"?";font-size:1.05rem;font-weight:900;color:#fff;margin-left:1px}.tbp-concierge-dot{position:absolute;top:2px;right:2px;width:9px;height:9px;box-shadow:0 0 0 2px #0d2540}.tbp-concierge-drawer{right:12px;bottom:68px;width:calc(100vw - 24px);max-height:calc(100dvh - 84px)}.tbp-concierge-root.has-sticky-bar .tbp-concierge-drawer{bottom:128px;max-height:calc(100dvh - 144px)}}
    `;
    document.head.appendChild(st);
  }

  function mountConcierge() {
    if (document.getElementById("tbpConciergeRoot")) return;
    injectConciergeCss();

    const root = document.createElement("div");
    root.id = "tbpConciergeRoot";
    root.className = "tbp-concierge-root" + ((document.getElementById("studioMobileStickyCta") || document.getElementById("mobileStickyCta")) ? " has-sticky-bar" : "");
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

    async function createConciergeCheckoutUrl(emailVal, curr) {
      let studioPrefs = {};
      try { studioPrefs = JSON.parse(localStorage.getItem("tbp_studio_prefs") || "{}") || {}; } catch (_) {}
      const lang = getUiLang();
      const resp = await fetch(API_BASE + "/api/v1/tbp/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_id: "suite",
          selected_platforms: ["ipad", "remarkable", "notion", "m365", "phone"],
          lang,
          currency: curr,
          email: emailVal || "",
          offer_code: isPromoActive() ? "founders60" : "",
          studio_prefs: studioPrefs,
          attribution: (window.TBP_GET_ATTRIBUTION && window.TBP_GET_ATTRIBUTION()) || {},
        }),
      });
      const data = await resp.json();
      if (resp.ok && data && data.ok && data.url) {
        const m = String(data.url).match(/(cs_(?:live|test)_[A-Za-z0-9_]+)/);
        return { url: data.url, sessionId: String(data.session_id || data.id || (m ? m[1] : "")).trim() };
      }
      return null;
    }

    function appendPayLinkCard() {
      const c = getCopy();
      let selectedCurr = getDefaultCurrency();
      let savedEmail = "";
      try { savedEmail = (localStorage.getItem("tbp_buyer_email") || "").trim(); } catch (_) {}

      const card = document.createElement("div");
      card.className = "tbp-c-paycard";
      card.innerHTML = `
        <div class="tbp-c-paycard-top">
          <div class="tbp-c-paycard-title"></div>
          <div class="tbp-c-paycard-curr">
            <button type="button" data-curr="mxn">MXN</button>
            <button type="button" data-curr="usd">USD</button>
          </div>
        </div>
        <div class="tbp-c-paycard-sub"><span class="tbp-c-paycard-price"></span> · <span class="tbp-c-paycard-subtxt"></span></div>
        <button type="button" class="tbp-c-paycard-wa"></button>
        <div class="tbp-c-paycard-row">
          <input type="email" class="tbp-c-paycard-input" autocomplete="email" maxlength="180" />
          <button type="button" class="tbp-c-paycard-emailbtn"></button>
        </div>
        <div class="tbp-c-paycard-status" style="display:none;"></div>
      `;

      const titleEl = card.querySelector(".tbp-c-paycard-title");
      const priceEl = card.querySelector(".tbp-c-paycard-price");
      const subEl = card.querySelector(".tbp-c-paycard-subtxt");
      const waBtn = card.querySelector(".tbp-c-paycard-wa");
      const emailIn = card.querySelector(".tbp-c-paycard-input");
      const emailBtn = card.querySelector(".tbp-c-paycard-emailbtn");
      const statusEl = card.querySelector(".tbp-c-paycard-status");
      const currBtns = card.querySelectorAll(".tbp-c-paycard-curr button");

      titleEl.textContent = c.plTitle;
      subEl.textContent = c.plSub;
      waBtn.textContent = c.plWaBtn;
      emailIn.placeholder = c.plEmailPh;
      if (savedEmail) emailIn.value = savedEmail;
      emailBtn.textContent = c.plEmailBtn;

      const syncPrice = () => {
        priceEl.textContent = getSuiteDisplayPrice(selectedCurr);
        currBtns.forEach((b) => b.classList.toggle("active", b.dataset.curr === selectedCurr));
      };
      syncPrice();

      currBtns.forEach((b) => {
        b.addEventListener("click", () => {
          selectedCurr = b.dataset.curr || "mxn";
          try { localStorage.setItem("tbp_currency", selectedCurr); } catch (_) {}
          syncPrice();
        });
      });

      const showDirectLink = (url, msg, isErr) => {
        statusEl.style.display = "block";
        statusEl.className = "tbp-c-paycard-status " + (isErr ? "err" : "ok");
        statusEl.textContent = msg;
        if (url) {
          const br = document.createElement("br");
          const a = document.createElement("a");
          a.href = url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.className = "tbp-c-paycard-direct";
          a.textContent = c.plOpenDirect;
          statusEl.appendChild(br);
          statusEl.appendChild(a);
        }
        msgBox.scrollTop = msgBox.scrollHeight;
      };

      waBtn.addEventListener("click", async () => {
        waBtn.disabled = true;
        waBtn.textContent = c.plWaGen;
        try {
          const sess = await createConciergeCheckoutUrl((emailIn.value || "").trim(), selectedCurr);
          if (sess && sess.url) {
            const pLbl = getSuiteDisplayPrice(selectedCurr);
            const lg = getUiLang();
            const waMap = {
              es: `Hola, aquí está mi enlace de pago para TheBestPlanner 2027 Suite (${pLbl}) para abrirlo en Chrome/Safari: ${sess.url}`,
              en: `Hi! Here is my direct checkout link for TheBestPlanner 2027 Suite (${pLbl}) to open in Safari/Chrome: ${sess.url}`,
              pt: `Olá! Aqui está meu link direto de pagamento para TheBestPlanner 2027 Suite (${pLbl}) no Chrome/Safari: ${sess.url}`,
              fr: `Bonjour ! Voici mon lien de paiement direct pour TheBestPlanner 2027 Suite (${pLbl}) à ouvrir dans Safari/Chrome : ${sess.url}`,
              de: `Hallo! Hier ist mein direkter Zahlungslink für die TheBestPlanner 2027 Suite (${pLbl}) für Safari/Chrome: ${sess.url}`,
              it: `Ciao! Ecco il mio link diretto di pagamento per TheBestPlanner 2027 Suite (${pLbl}) da aprire in Safari/Chrome: ${sess.url}`,
            };
            const waMsg = waMap[lg] || waMap.en;
            track("concierge_paylink_wa", { currency: selectedCurr, tier: "suite" });
            try {
              window.TBP_TRACK?.initiateCheckout("suite", "TheBestPlanner 2027 Suite", getSuiteNumericPrice(selectedCurr), selectedCurr.toUpperCase(), { eventId: sess.sessionId });
            } catch (_) {}
            sendLeadBeacon({
              email: (emailIn.value || "").trim(),
              question: `Solicitó enlace de pago por WhatsApp (${pLbl})`,
              tier: "suite",
              event_type: "concierge_paylink_wa",
            });
            showDirectLink(sess.url, c.plWaDone, false);
            window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(waMsg)}`, "_blank", "noopener");
          } else {
            showDirectLink("", c.plErr, true);
          }
        } catch (_) {
          showDirectLink("", c.plErr, true);
        }
        waBtn.disabled = false;
        waBtn.textContent = c.plWaBtn;
      });

      const sendEmailLink = async () => {
        const em = (emailIn.value || "").trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) {
          showDirectLink("", c.plEmailErr, true);
          emailIn.focus();
          return;
        }
        try { localStorage.setItem("tbp_buyer_email", em); } catch (_) {}
        emailBtn.disabled = true;
        emailBtn.textContent = c.plEmailGen;
        try {
          const sess = await createConciergeCheckoutUrl(em, selectedCurr);
          if (sess && sess.url) {
            const pLbl = getSuiteDisplayPrice(selectedCurr);
            const mailResp = await fetch(API_BASE + "/api/v1/tbp/cart/email-checkout-link", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: em,
                checkout_url: sess.url,
                product: "thebestplanner_2027",
                plan_id: "suite",
                amount_label: pLbl,
                lang: getUiLang(),
                utm: "concierge_chat_paylink",
              }),
            });
            track("concierge_paylink_email", { currency: selectedCurr, tier: "suite" });
            try {
              if (typeof window.fbq === "function") window.fbq("track", "Lead", { content_name: "Concierge Payment Link Email" });
              window.TBP_TRACK?.initiateCheckout("suite", "TheBestPlanner 2027 Suite", getSuiteNumericPrice(selectedCurr), selectedCurr.toUpperCase(), { eventId: sess.sessionId, email: em });
            } catch (_) {}
            sendLeadBeacon({
              email: em,
              question: `Solicitó enlace de pago por correo (${pLbl})`,
              tier: "suite",
              event_type: "concierge_paylink_email",
            });
            if (mailResp.ok) {
              showDirectLink(sess.url, c.plEmailOk, false);
            } else {
              showDirectLink(sess.url, c.plWaDone, false);
            }
          } else {
            showDirectLink("", c.plErr, true);
          }
        } catch (_) {
          showDirectLink("", c.plErr, true);
        }
        emailBtn.disabled = false;
        emailBtn.textContent = c.plEmailBtn;
      };

      emailBtn.addEventListener("click", sendEmailLink);
      emailIn.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          sendEmailLink();
        }
      });

      msgBox.appendChild(card);
      msgBox.scrollTop = msgBox.scrollHeight;
      return card;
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
        const activeChips = (isPostPurchasePage() && Array.isArray(c.postChips) && c.postChips.length) ? c.postChips : c.chips;
        activeChips.forEach((q, idx) => {
          const b = document.createElement("button");
          b.type = "button";
          const isPayChip = !isPostPurchasePage() && idx === 0 && q === c.payChip;
          b.className = "tbp-c-chip" + (isPayChip ? " tbp-c-chip-pay" : "");
          b.textContent = q;
          b.addEventListener("click", () => {
            if (isPayChip) {
              chipsBox.style.display = "none";
              appendMsg("user", q, false);
              appendMsg("assistant", c.plReplyIntro, false);
              appendPayLinkCard();
              history.push({ role: "user", text: q });
              history.push({ role: "assistant", text: c.plReplyIntro });
              track("concierge_paylink_chip", { lang: getUiLang() });
            } else {
              askQuestion(q);
            }
          });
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
            page_path: window.location.pathname || "/",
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
      if (!isPostPurchasePage() && /(enlace|link|pagar|pago|oxxo|whatsapp|correo|email|mail|m[aá]ndame|env[ií]ame|checkout|buy|pay|cuesta|precio|price|comprar)/i.test(text)) {
        appendPayLinkCard();
      }
      if (/muestra|sampler|gratis/i.test(text) && leadBox && leadBox.style.display === "none") {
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
      if (opts.openPayLink) {
        const c = getCopy();
        chipsBox.style.display = "none";
        appendMsg("assistant", c.plReplyIntro, false);
        appendPayLinkCard();
        track("concierge_paylink_direct_open", { lang: getUiLang() });
      } else if (opts.prefillQuestion) {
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

  /* --------------------------------------------------------------------------
     Non-blocking Top-Right "Open in Chrome / Safari ↗" Arrow Pill
     ONLY visible inside TikTok / Instagram / Facebook in-app WebViews
     (or when ?preview_wv=1 is present for QA). Zero CLS (position: fixed).
     -------------------------------------------------------------------------- */
  function mountWebViewBrowserPill() {
    if (document.getElementById("tbpWvArrowPill")) return;
    if (/estudio\.html/i.test(window.location.pathname || "")) return;
    const ua = navigator.userAgent || "";
    const forcePreview = /[?&]preview_wv=1/i.test(window.location.search || "");
    const isSocialWV = /Instagram|FBAN|FBAV|FBIOS|FB_IAB|BytedanceWebview|musical_ly|TikTok|LinkedInApp/i.test(ua);
    if (!isSocialWV && !forcePreview) return;
    try {
      if (!forcePreview && sessionStorage.getItem("tbp_wv_pill_closed") === "1") return;
    } catch (_) {}

    const isAndroid = /Android/i.test(ua);
    const isEn = getUiLang() !== "es";

    if (!document.getElementById("tbpWvPillCss")) {
      const st = document.createElement("style");
      st.id = "tbpWvPillCss";
      st.textContent = `
        @keyframes tbpWvArrowBounce{0%,100%{transform:translate(0,0)}50%{transform:translate(3px,-3px)}}
        .tbp-wv-pill{position:sticky;top:0;left:0;right:0;z-index:10050;width:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px 6px 12px;background:rgba(13,37,64,.98);color:#fff;border-bottom:1.5px solid #ff7a00;box-shadow:0 4px 14px rgba(13,37,64,.22);font-family:var(--font-body,'Plus Jakarta Sans',system-ui,sans-serif)}
        .tbp-wv-pill-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:1;min-width:0;background:transparent;border:none;color:#fff;padding:0;margin:0;text-align:left;cursor:pointer;font-family:inherit;font-size:.73rem;line-height:1.2}
        .tbp-wv-pill-btn strong{font-weight:800;color:#fff;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .tbp-wv-pill-sub{display:block;font-size:.64rem;color:#cbd5e1;font-weight:600;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .tbp-wv-pill-arrow{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:#ff7a00;color:#fff;font-size:.9rem;font-weight:900;flex-shrink:0;animation:tbpWvArrowBounce 1.2s ease-in-out infinite}
        .tbp-wv-pill-close{border:none;background:rgba(255,255,255,.12);color:#cbd5e1;width:24px;height:24px;border-radius:7px;font-size:.74rem;cursor:pointer;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center}
        .tbp-wv-pill-close:hover{background:rgba(255,255,255,.22);color:#fff}
      `;
      document.head.appendChild(st);
    }

    const pill = document.createElement("div");
    pill.id = "tbpWvArrowPill";
    pill.className = "tbp-wv-pill";
    pill.setAttribute("role", "region");
    pill.setAttribute("aria-label", isEn ? "Open in browser" : "Abrir en navegador");

    const mainTitle = isAndroid
      ? (isEn ? "Open in Chrome (1-tap payment)" : "Abrir en Chrome (pago en 1 toque)")
      : (isEn ? "Tap ⋯ top-right → Open in Safari" : "Toca ⋯ arriba → Abrir en Safari");
    const subTitle = isAndroid
      ? (isEn ? "Activates Google Pay & saved cards" : "Activa Google Pay y tarjetas guardadas")
      : (isEn ? "Activates Apple Pay & saved cards" : "Activa Apple Pay y tarjetas guardadas");

    pill.innerHTML = `
      <button type="button" class="tbp-wv-pill-btn" id="tbpWvPillAction">
        <div>
          <strong id="tbpWvPillMain"></strong>
          <span class="tbp-wv-pill-sub" id="tbpWvPillSub"></span>
        </div>
        <span class="tbp-wv-pill-arrow" aria-hidden="true">↗</span>
      </button>
      <button type="button" class="tbp-wv-pill-close" id="tbpWvPillClose" aria-label="${isEn ? "Close" : "Cerrar"}">✕</button>
    `;
    document.body.insertBefore(pill, document.body.firstChild);

    const mainEl = document.getElementById("tbpWvPillMain");
    const subEl = document.getElementById("tbpWvPillSub");
    mainEl.textContent = mainTitle;
    subEl.textContent = subTitle;

    track("wv_browser_pill_shown", { os: isAndroid ? "android" : "ios" });

    document.getElementById("tbpWvPillAction").addEventListener("click", () => {
      track("wv_browser_pill_tap", { os: isAndroid ? "android" : "ios" });
      if (isAndroid) {
        if (/BytedanceWebview|TikTok|musical_ly/i.test(ua)) {
          mainEl.textContent = isEn ? "Tap ⋯ / ⋮ top-right → Open in browser" : "Toca ⋯ / ⋮ arriba → Abrir en navegador";
          subEl.textContent = isEn ? "Or tap Pay below for instant Email/WhatsApp link" : "O toca Pagar abajo para recibir enlace por Correo/WhatsApp";
          return;
        }
        const currentUrl = window.location.href;
        const clean = currentUrl.replace(/^https?:\/\//i, "");
        const intentUrl = `intent://${clean}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(currentUrl)};end`;
        let left = false;
        const onVis = () => { if (document.hidden) left = true; };
        document.addEventListener("visibilitychange", onVis, { once: true });
        window.location.href = intentUrl;
        setTimeout(() => {
          document.removeEventListener("visibilitychange", onVis);
          if (!left) {
            mainEl.textContent = isEn ? "Tap ⋯ / ⋮ top-right → Open in browser" : "Toca ⋯ / ⋮ arriba → Abrir en navegador";
            subEl.textContent = isEn ? "Or ask chat for your Email/WhatsApp link" : "O pide tu enlace por Correo/WhatsApp en el chat";
          }
        }, 850);
      } else {
        mainEl.textContent = isEn ? "Look top-right ↗ tap ⋯ → Open in Safari" : "Mira arriba a la derecha ↗ toca ⋯ → Abrir en Safari";
        subEl.textContent = isEn ? "Or tap the chat below to receive the link by WhatsApp" : "O abre el chat abajo para recibir el enlace por WhatsApp";
      }
    });

    document.getElementById("tbpWvPillClose").addEventListener("click", () => {
      pill.remove();
      try { sessionStorage.setItem("tbp_wv_pill_closed", "1"); } catch (_) {}
      track("wv_browser_pill_close", { os: isAndroid ? "android" : "ios" });
    });
  }

  function bootAll() {
    if (/estudio\.html/i.test(window.location.pathname || "")) {
      if (!document.getElementById("tbpStudioHideFabCss")) {
        const st = document.createElement("style");
        st.id = "tbpStudioHideFabCss";
        st.textContent = "@media (max-width: 768px) { #tbpConciergeFab, .tbp-c-fab { display: none !important; visibility: hidden !important; pointer-events: none !important; } }";
        document.head.appendChild(st);
      }
    }
    mountConcierge();
    mountWebViewBrowserPill();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
