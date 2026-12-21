/* ==========================================================================
   THEBESTPLANNER 2027 — Bespoke Swiss Architectural SVG Icons & Platform Logos
   Zero generic Unicode emojis. Pure crisp vector marks for luxury UI.
   ========================================================================== */
(function () {
  const LOGOS = {
    notion: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.98-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466l1.823 1.447zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952l1.448.327s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.887.747-.933l3.222-.187zM2.1 1.155L15.458.175c1.635-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.648c0-.839.374-1.54 1.4-1.493z"/></svg>`,

    onenote: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="2" width="18" height="20" rx="3" fill="#7719AA"/><rect x="15.5" y="5" width="4" height="3.2" rx=".8" fill="#CA64EA"/><rect x="15.5" y="10" width="4" height="3.2" rx=".8" fill="#AE4BD5"/><rect x="15.5" y="15" width="4" height="3.2" rx=".8" fill="#9332BF"/><rect x="1.5" y="5.5" width="12.5" height="13" rx="2.4" fill="#5E1189"/><path fill="#fff" d="M5.1 15.6V8.4h1.65l3.05 4.75V8.4h1.55v7.2H9.75L6.65 10.7v4.9H5.1z"/></svg>`,

    excel: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="17" height="20" rx="2.8" fill="#185C37"/><path fill="#21A366" d="M13.5 2H19.2A2.8 2.8 0 0 1 22 4.8V8.5H13.5V2z"/><path fill="#107C41" d="M13.5 8.5H22v7H13.5v-7z"/><path fill="#33C481" d="M5 4.8A2.8 2.8 0 0 1 7.8 2h5.7v6.5H5V4.8z"/><rect x="1.5" y="5.5" width="12.5" height="13" rx="2.4" fill="#107C41"/><path fill="#fff" d="M4.8 15.6l2.35-3.65L4.95 8.4h1.85l1.3 2.3 1.35-2.3h1.8l-2.2 3.55 2.4 3.65H9.6l-1.5-2.5-1.5 2.5H4.8z"/></svg>`,

    planner: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="5.6" height="18" rx="1.6" fill="#038387"/><rect x="9.2" y="3" width="5.6" height="13.5" rx="1.6" fill="#149FA3"/><rect x="16.4" y="3" width="5.6" height="9.2" rx="1.6" fill="#37C6D0"/></svg>`,

    sheets: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0F9D58" d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path fill="#87CEAC" d="M14.5 2v5.5H20L14.5 2z"/><path fill="#fff" d="M7.5 11h9v1.5h-9V11zm0 3h9v1.5h-9V14zm0 3h9v1.5h-9V17zm3.6-6h1.5v7.5h-1.5V11z"/></svg>`,

    gcal: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#fff" stroke="#E2E8F0" stroke-width="1"/><path fill="#4285F4" d="M2.5 6A3.5 3.5 0 0 1 6 2.5h12v4.2H6.7v10.6H2.5V6z"/><path fill="#EA4335" d="M18 2.5A3.5 3.5 0 0 1 21.5 6v1.2H18V2.5z"/><path fill="#FBBC04" d="M17.3 7.2h4.2V17.3h-4.2V7.2z"/><path fill="#34A853" d="M6 21.5h11.3v-4.2H6.7v4.2H6z"/><path fill="#188038" d="M17.3 17.3h4.2A3.5 3.5 0 0 1 18 21.5h-.7v-4.2z"/><text x="12" y="15.2" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="8.2" font-weight="800" fill="#1E293B">27</text></svg>`,

    outlook: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="15" height="18" rx="2.6" fill="#0078D4"/><path fill="#28A8EA" d="M7 9.5l7.5 4.8L22 9.5V5.6A2.6 2.6 0 0 0 19.4 3H9.6A2.6 2.6 0 0 0 7 5.6v3.9z"/><rect x="1.5" y="6" width="12" height="12" rx="2.4" fill="#0364B8"/><circle cx="7.5" cy="12" r="3.4" fill="none" stroke="#fff" stroke-width="1.9"/></svg>`,

    apple: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/></svg>`,

    applecal: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#fff" stroke="#CBD5E1" stroke-width="1"/><path fill="#EF4444" d="M2.5 7A4.5 4.5 0 0 1 7 2.5h10A4.5 4.5 0 0 1 21.5 7v1.5h-19V7z"/><text x="12" y="17.2" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="9.5" font-weight="800" fill="#0F172A">27</text></svg>`,

    goodnotes: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2" width="19" height="20" rx="4.5" fill="#0D2540"/><path d="M8 15.5l7.5-7.5 2 2-7.5 7.5-3 1 1-3z" fill="#FF7A00"/><circle cx="7.5" cy="7.5" r="1.5" fill="#4C9DE6"/></svg>`,

    notability: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2" width="19" height="20" rx="4.5" fill="#0EA5E9"/><path d="M7.5 16.5V7.5l9 9V7.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    remarkable: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2" width="19" height="20" rx="3" fill="#18181B"/><text x="12" y="15.3" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="10.5" font-weight="700" fill="#fff">rM</text></svg>`,

    stripe: `<svg class="tbp-logo tbp-logo-wide" viewBox="0 0 60 25" aria-hidden="true"><path fill="#635BFF" fill-rule="evenodd" d="M60 12.8c0-4.3-2.1-7.6-6.1-7.6-4 0-6.5 3.3-6.5 7.6 0 5 2.8 7.5 7 7.5 2 0 3.5-.4 4.7-1.1v-3.2c-1.1.6-2.4.9-4 .9-1.6 0-3-.6-3.2-2.5h8c0-.2.1-1 .1-1.6zm-8.1-1.6c.2-1.8 1.2-2.5 2.1-2.5.9 0 1.9.7 2 2.5h-4.1zM41.3 5.2c-1.6 0-2.6.8-3.2 1.3l-.2-1h-3.6v19.2l4-.9v-4.6c.6.4 1.5 1 2.9 1 2.9 0 5.6-2.4 5.6-7.6 0-4.8-2.7-7.4-5.5-7.4zm-1 11.4c-1 0-1.6-.4-2-.8v-6.1c.4-.5 1-.9 2-.9 1.5 0 2.6 1.7 2.6 3.9 0 2.2-1.1 3.9-2.6 3.9zM29.4 4.3l4-.9V.2l-4 .8v3.3zm0 1.2h4v14.5h-4V5.5zm-4.3 1.2l-.3-1.2h-3.5v14.5h4v-9.8c1-1.2 2.6-1 3.1-.8V5.5c-.5-.2-2.4-.6-3.3 1.2zm-8-4.8l-3.9.8v11.9c0 2.4 1.8 4.1 4.2 4.1 1.3 0 2.3-.2 2.8-.5v-3.2c-.5.2-3 .9-3-1.4V8.8h3V5.5h-3V1.9zM4.7 9.6c0-.7.6-1 1.5-1 1.3 0 3 .4 4.3 1.1V5.9C9 5.3 7.6 5.1 6.2 5.1 2.6 5.1.3 7 .3 10.1c0 4.9 6.7 4.1 6.7 6.2 0 .8-.7 1.1-1.7 1.1-1.5 0-3.4-.6-4.9-1.4v3.9c1.7.7 3.4 1 4.9 1 3.7 0 6.2-1.8 6.2-5 0-5.3-6.8-4.4-6.8-6.3z"/></svg>`,

    etsy: `<svg class="tbp-logo" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="#F1641E"/><text x="12" y="16.5" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="14" font-weight="700" fill="#fff">E</text></svg>`
  };

  const ICONS = {
    ipad: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><line x1="17.5" y1="10" x2="17.5" y2="14"/></svg>`,
    phone: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><line x1="10.5" y1="18.5" x2="13.5" y2="18.5"/></svg>`,
    calendar: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><line x1="3" y1="9.5" x2="21" y2="9.5"/><line x1="8" y1="2.5" x2="8" y2="6.5"/><line x1="16" y1="2.5" x2="16" y2="6.5"/></svg>`,
    grid: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1.8"/><rect x="13" y="3" width="8" height="8" rx="1.8"/><rect x="3" y="13" width="8" height="8" rx="1.8"/><rect x="13" y="13" width="8" height="8" rx="1.8"/></svg>`,
    spark: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.2 6.3L20.5 11l-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z"/></svg>`,
    moon: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>`,
    sun: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>`,
    clock: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
    target: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>`,
    link: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l2.5-2.5a5 5 0 0 0-7-7L11.5 5.5"/><path d="M14 11a5 5 0 0 0-7.5-.5L4 13a5 5 0 0 0 7 7l1.5-1.5"/></svg>`,
    copy: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    download: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M4 19.5h16"/></svg>`,
    sliders: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2" fill="currentColor"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="15" cy="17" r="2" fill="currentColor"/></svg>`,
    chart: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="19" x2="5" y2="11"/><line x1="12" y1="19" x2="12" y2="5"/><line x1="19" y1="19" x2="19" y2="8"/></svg>`,
    shield: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7.5 3v6c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6L12 3z"/><polyline points="9 12 11.2 14.2 15.5 9.8"/></svg>`,
    refresh: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.2 5.6"/><polyline points="20 4 20 11 13 11"/></svg>`,
    pause: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`,
    play: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5.2v13.6L19 12z"/></svg>`,
    layers: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 21 8 12 13 3 8 12 3"/><polyline points="3 12.5 12 17.5 21 12.5"/><polyline points="3 17 12 22 21 17"/></svg>`,
    arrowUpRight: `<svg class="tbp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>`
  };

  window.TBP_LOGOS = LOGOS;
  window.TBP_ICONS = ICONS;

  function hydrateIcons(root) {
    const scope = root && typeof root.querySelectorAll === "function" ? root : document;
    scope.querySelectorAll("[data-logo]").forEach((el) => {
      const k = el.getAttribute("data-logo");
      if (LOGOS[k]) el.innerHTML = LOGOS[k];
    });
    scope.querySelectorAll("[data-icon]").forEach((el) => {
      const k = el.getAttribute("data-icon");
      if (ICONS[k]) el.innerHTML = ICONS[k];
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hydrateIcons);
  } else {
    hydrateIcons();
  }
  window.hydrateTBPIcons = hydrateIcons;
})();
