// =====================================================
//  THEME-SWITCHER.JS — Character & Artifact Modes
//  Self-contained drop-in script for Marvel Hub pages.
//  Include right before </body> on any page:
//    <script src="theme-switcher.js"></script>
//
//  Overrides `--red` accent tokens, dynamically tints
//  hardcoded red glow/accent styles, and intercepts the
//  Mjolnir lightning canvas (`shadowColor` & `strokeStyle`)
//  so every tap/click strike matches the active artifact!
//
//  UI Placement: Tucked neatly in the TOP-RIGHT corner as
//  a compact circular dot/icon so it never blocks cards,
//  "Mark as Watched" buttons, Search, or the Sync pill.
// =====================================================

(function () {
  if (window.__marvelThemeSwitcherInitialized) return;
  window.__marvelThemeSwitcherInitialized = true;

  const STORAGE_KEY = "marvelHubActiveTheme";

  const THEMES = [
    {
      id: "default",
      name: "Mjolnir Classic",
      artifact: "Asgardian Storm",
      accent: "#e62429",
      accentHover: "#bd1018",
      accentSoft: "rgba(230, 36, 41, 0.22)",
      glow: "rgba(230, 36, 41, 0.42)",
      boltCore: "rgba(225, 247, 255, ALPHA)",
      boltGlow: "#38bdf8",
      swatch: "linear-gradient(135deg, #e62429 0%, #38bdf8 100%)"
    },
    {
      id: "stark",
      name: "Stark Tech",
      artifact: "Mark LXXXV • Red & Gold",
      artifactShort: "Mark LXXXV",
      accent: "#d92626",
      accentHover: "#f59e0b",
      accentSoft: "rgba(245, 158, 11, 0.20)",
      glow: "rgba(245, 158, 11, 0.46)",
      boltCore: "rgba(255, 243, 196, ALPHA)",
      boltGlow: "#f59e0b",
      swatch: "linear-gradient(135deg, #d92626 0%, #f59e0b 100%)"
    },
    {
      id: "loki",
      name: "Loki TVA",
      artifact: "God of Stories • Emerald & Gold",
      artifactShort: "TVA / Yggdrasil",
      accent: "#10b981",
      accentHover: "#059669",
      accentSoft: "rgba(16, 185, 129, 0.22)",
      glow: "rgba(234, 179, 8, 0.42)",
      boltCore: "rgba(220, 252, 231, ALPHA)",
      boltGlow: "#10b981",
      swatch: "linear-gradient(135deg, #10b981 0%, #eab308 100%)"
    },
    {
      id: "strange",
      name: "Doctor Strange",
      artifact: "Eye of Agamotto • Mystic Orange",
      artifactShort: "Eldritch Mandalas",
      accent: "#f97316",
      accentHover: "#ea580c",
      accentSoft: "rgba(249, 115, 22, 0.22)",
      glow: "rgba(251, 146, 60, 0.48)",
      boltCore: "rgba(255, 237, 213, ALPHA)",
      boltGlow: "#fb923c",
      swatch: "linear-gradient(135deg, #f97316 0%, #facc15 100%)"
    },
    {
      id: "doom",
      name: "Doctor Doom",
      artifact: "Latverian Sovereign • Emerald & Steel",
      artifactShort: "Doom Armor",
      accent: "#08bf7c",
      accentHover: "#00643d",
      accentSoft: "rgba(8, 191, 124, 0.22)",
      glow: "rgba(8, 191, 124, 0.45)",
      boltCore: "rgba(219, 252, 238, ALPHA)",
      boltGlow: "#08bf7c",
      swatch: "linear-gradient(135deg, #00643d 0%, #dbd8cc 100%)"
    },
    {
      id: "symbiote",
      name: "Symbiote",
      artifact: "Klyntar Suit • Monochrome",
      artifactShort: "Venom / Klyntar",
      accent: "#a1a1aa",
      accentHover: "#71717a",
      accentSoft: "rgba(255, 255, 255, 0.14)",
      glow: "rgba(255, 255, 255, 0.34)",
      boltCore: "rgba(255, 255, 255, ALPHA)",
      boltGlow: "#e4e4e7",
      swatch: "linear-gradient(135deg, #18181b 0%, #f4f4f5 100%)"
    }
  ];

  let activeTheme = THEMES[0];

  function getThemeById(id) {
    return THEMES.find(t => t.id === id) || THEMES[0];
  }

  function loadSavedThemeId() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "default";
    } catch {
      return "default";
    }
  }

  function saveThemeId(id) {
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch (err) {
      console.warn("Could not save theme preference:", err);
    }
  }

  // -----------------------------------------------------
  // 1. Hook CanvasRenderingContext2D so existing inline
  //    Mjolnir bolt scripts automatically adopt theme colors
  // -----------------------------------------------------
  const proto = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (proto && !proto.__marvelBoltHooked) {
    proto.__marvelBoltHooked = true;

    const shadowDesc = Object.getOwnPropertyDescriptor(proto, "shadowColor");
    if (shadowDesc && shadowDesc.set && shadowDesc.get) {
      Object.defineProperty(proto, "shadowColor", {
        get() {
          return shadowDesc.get.call(this);
        },
        set(val) {
          if (typeof val === "string" && val.toLowerCase() === "#38bdf8" && activeTheme.id !== "default") {
            return shadowDesc.set.call(this, activeTheme.boltGlow);
          }
          return shadowDesc.set.call(this, val);
        }
      });
    }

    const strokeDesc = Object.getOwnPropertyDescriptor(proto, "strokeStyle");
    if (strokeDesc && strokeDesc.set && strokeDesc.get) {
      Object.defineProperty(proto, "strokeStyle", {
        get() {
          return strokeDesc.get.call(this);
        },
        set(val) {
          if (
            typeof val === "string" &&
            val.startsWith("rgba(225, 247, 255,") &&
            activeTheme.id !== "default"
          ) {
            const alphaMatch = val.match(/rgba\(\s*225\s*,\s*247\s*,\s*255\s*,\s*([^)]+)\)/);
            if (alphaMatch) {
              const themedStroke = activeTheme.boltCore.replace("ALPHA", alphaMatch[1].trim());
              return strokeDesc.set.call(this, themedStroke);
            }
          }
          return strokeDesc.set.call(this, val);
        }
      });
    }
  }

  // -----------------------------------------------------
  // 2. Inject Dynamic Theme Override Styles & Widget UI CSS
  // -----------------------------------------------------
  const styleEl = document.createElement("style");
  styleEl.id = "marvel-theme-switcher-styles";
  styleEl.textContent = `
    :root {
      --accent-hover: #bd1018;
      --accent-soft: rgba(230, 36, 41, 0.22);
      --accent-glow: rgba(230, 36, 41, 0.42);
    }

    /* Apply active character/artifact accent glow across Hub, Cards, Timeline & Modals */
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .card:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .card:focus,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .hub-card:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .hub-card:focus-visible,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .xm-card:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .xm-card:focus-visible,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .mt-card:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .mt-card:focus-visible,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .mn-card:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .mn-card:focus-visible,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .em-card:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .em-card:focus-visible,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .trailer-card:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .trailer-card:focus-visible {
      border-color: var(--red) !important;
      box-shadow: 0 10px 28px var(--accent-glow) !important;
    }

    html[data-marvel-theme]:not([data-marvel-theme="default"]) .hero-btn-primary,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .back-link,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .yt-fallback,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .brand span,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .play {
      background: var(--red) !important;
      border-color: var(--red) !important;
    }

    html[data-marvel-theme]:not([data-marvel-theme="default"]) .hero-btn-primary:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .back-link:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .yt-fallback:hover,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .go-to-top:hover {
      background: var(--accent-hover) !important;
      border-color: var(--accent-hover) !important;
    }

    html[data-marvel-theme]:not([data-marvel-theme="default"]) .section-title,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .hub-section-header {
      border-left-color: var(--red) !important;
    }

    html[data-marvel-theme]:not([data-marvel-theme="default"]) .saga-header,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .xm-era-header {
      border-left-color: var(--red) !important;
      background: linear-gradient(90deg, var(--accent-soft), rgba(20, 20, 24, 0.88)) !important;
    }

    html[data-marvel-theme]:not([data-marvel-theme="default"]) .timeline-wrapper::before {
      background: linear-gradient(180deg, var(--accent-soft) 0%, var(--red) 12%, var(--accent-hover) 50%, var(--red) 88%, var(--accent-soft) 100%) !important;
      box-shadow: 0 0 18px var(--accent-glow) !important;
    }

    html[data-marvel-theme]:not([data-marvel-theme="default"]) .tl-node {
      border-color: var(--red) !important;
      box-shadow: 0 0 0 4px var(--accent-soft), 0 0 14px var(--accent-glow) !important;
    }

    html[data-marvel-theme]:not([data-marvel-theme="default"]) .tl-card:hover {
      border-color: var(--red) !important;
      box-shadow: 0 14px 30px var(--accent-glow) !important;
    }

    html[data-marvel-theme]:not([data-marvel-theme="default"]) #progress-fill,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) .episodes-mini-fill,
    html[data-marvel-theme]:not([data-marvel-theme="default"]) #season-ep-fill {
      background: linear-gradient(90deg, var(--accent-hover), var(--red)) !important;
    }

    /* Doctor Doom Latverian steel & cloak polish */
    html[data-marvel-theme="doom"] .mts-panel {
      border-color: rgba(219, 216, 204, 0.28);
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.88), 0 0 24px rgba(8, 191, 124, 0.18);
    }

    /* Symbiote high-contrast text on light silver accent badges/buttons */
    html[data-marvel-theme="symbiote"] header h1 span,
    html[data-marvel-theme="symbiote"] .hero-brand span,
    html[data-marvel-theme="symbiote"] .tl-nav-brand span,
    html[data-marvel-theme="symbiote"] .xm-nav-brand span,
    html[data-marvel-theme="symbiote"] .tl-hero h1 span,
    html[data-marvel-theme="symbiote"] .xm-hero h1 span,
    html[data-marvel-theme="symbiote"] .brand span,
    html[data-marvel-theme="symbiote"] .badge,
    html[data-marvel-theme="symbiote"] .btn,
    html[data-marvel-theme="symbiote"] .hero-btn-primary,
    html[data-marvel-theme="symbiote"] .back-link,
    html[data-marvel-theme="symbiote"] .saga-tab.active,
    html[data-marvel-theme="symbiote"] .xm-tab.active,
    html[data-marvel-theme="symbiote"] .control-btn-accent,
    html[data-marvel-theme="symbiote"] .go-to-top {
      color: #09090b !important;
    }

    /* ---------- Compact Floating Artifact Switcher (Top-Right) ---------- */
    .mts-root {
      position: fixed;
      top: 16px;
      right: 16px;
      left: auto;
      bottom: auto;
      z-index: 9999;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    }

    .mts-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      padding: 0;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(16, 16, 20, 0.86);
      color: #f4f4f6;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55), 0 0 12px var(--accent-soft);
      cursor: pointer;
      opacity: 0.78;
      transition: opacity 0.2s ease, transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .mts-toggle:hover,
    .mts-root.open .mts-toggle {
      opacity: 1;
      transform: scale(1.06);
      border-color: var(--red);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.7), 0 0 18px var(--accent-glow);
    }

    .mts-swatch-dot {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      flex-shrink: 0;
      border: 1.5px solid rgba(255, 255, 255, 0.82);
      box-shadow: 0 0 10px var(--accent-glow);
    }

    /* Dropdown opens DOWNWARD from top-right so it never covers bottom buttons */
    .mts-panel {
      position: absolute;
      right: 0;
      left: auto;
      top: calc(100% + 10px);
      bottom: auto;
      width: 268px;
      padding: 12px;
      border-radius: 14px;
      background: rgba(16, 16, 21, 0.96);
      border: 1px solid rgba(255, 255, 255, 0.16);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.85);
      display: flex;
      flex-direction: column;
      gap: 6px;
      opacity: 0;
      transform: translateY(-8px) scale(0.97);
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }

    .mts-root.open .mts-panel {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }

    .mts-panel-title {
      padding: 2px 6px 6px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 1.4px;
      text-transform: uppercase;
      color: #a1a1aa;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .mts-option {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: rgba(255, 255, 255, 0.03);
      color: #f2f2f5;
      text-align: left;
      cursor: pointer;
      transition: background 0.16s ease, border-color 0.16s ease;
    }

    .mts-option:hover {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(255, 255, 255, 0.16);
    }

    .mts-option.active {
      background: rgba(255, 255, 255, 0.1);
      border-color: var(--red);
    }

    .mts-option-swatch {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      flex-shrink: 0;
      border: 1.5px solid rgba(255, 255, 255, 0.6);
    }

    .mts-option-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }

    .mts-option-name {
      font-size: 0.86rem;
      font-weight: 700;
      line-height: 1.25;
    }

    .mts-option-sub {
      font-size: 0.72rem;
      color: #9ca3af;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mts-check {
      font-size: 0.85rem;
      font-weight: 800;
      color: var(--red);
      opacity: 0;
    }

    .mts-option.active .mts-check {
      opacity: 1;
    }

    @media (max-width: 600px) {
      .mts-root {
        top: 12px;
        right: 12px;
      }
      .mts-toggle {
        width: 36px;
        height: 36px;
      }
      .mts-swatch-dot {
        width: 16px;
        height: 16px;
      }
      .mts-panel {
        width: min(260px, calc(100vw - 24px));
      }
    }
  `;
  document.head.appendChild(styleEl);

  // -----------------------------------------------------
  // 3. Apply Theme Tokens to Document Root
  // -----------------------------------------------------
  function applyTheme(themeId, persist = true) {
    activeTheme = getThemeById(themeId);
    const root = document.documentElement;

    root.setAttribute("data-marvel-theme", activeTheme.id);
    root.style.setProperty("--red", activeTheme.accent);
    root.style.setProperty("--accent-hover", activeTheme.accentHover);
    root.style.setProperty("--accent-soft", activeTheme.accentSoft);
    root.style.setProperty("--accent-glow", activeTheme.glow);

    if (persist) saveThemeId(activeTheme.id);

    const toggleDot = document.getElementById("mts-active-dot");
    const toggleBtn = document.getElementById("mts-toggle-btn");
    if (toggleDot) toggleDot.style.background = activeTheme.swatch;
    if (toggleBtn) toggleBtn.title = `Theme: ${activeTheme.name} (Click to switch)`;

    document.querySelectorAll(".mts-option").forEach(btn => {
      const isSelected = btn.dataset.themeId === activeTheme.id;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });
  }

  // Apply saved theme immediately before DOMContentLoaded to avoid flash
  applyTheme(loadSavedThemeId(), false);

  // -----------------------------------------------------
  // 4. Build Compact Top-Right Artifact Mode Switcher
  // -----------------------------------------------------
  function mountSwitcherUI() {
    if (document.getElementById("marvel-theme-switcher")) return;

    const wrapper = document.createElement("div");
    wrapper.id = "marvel-theme-switcher";
    wrapper.className = "mts-root";

    wrapper.innerHTML = `
      <button
        type="button"
        class="mts-toggle"
        id="mts-toggle-btn"
        aria-haspopup="true"
        aria-expanded="false"
        aria-controls="mts-panel"
        aria-label="Switch Character or Artifact Theme"
        title="Theme: ${activeTheme.name} (Click to switch)"
      >
        <span class="mts-swatch-dot" id="mts-active-dot" style="background: ${activeTheme.swatch};"></span>
      </button>

      <div class="mts-panel" id="mts-panel" role="menu" aria-label="Choose Character or Artifact Theme">
        <div class="mts-panel-title">
          <span>Artifact Mode</span>
          <span>&#9889;</span>
        </div>
        ${THEMES.map(t => `
          <button
            type="button"
            class="mts-option${t.id === activeTheme.id ? " active" : ""}"
            role="menuitemradio"
            aria-checked="${t.id === activeTheme.id}"
            data-theme-id="${t.id}"
          >
            <span class="mts-option-swatch" style="background: ${t.swatch};"></span>
            <span class="mts-option-text">
              <span class="mts-option-name">${t.name}</span>
              <span class="mts-option-sub">${t.artifact}</span>
            </span>
            <span class="mts-check" aria-hidden="true">&#10003;</span>
          </button>
        `).join("")}
      </div>
    `;

    document.body.appendChild(wrapper);

    const toggleBtn = document.getElementById("mts-toggle-btn");
    const panel = document.getElementById("mts-panel");

    function setOpen(open) {
      wrapper.classList.toggle("open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
    }

    toggleBtn.addEventListener("click", e => {
      e.stopPropagation();
      setOpen(!wrapper.classList.contains("open"));
    });

    panel.addEventListener("click", e => {
      const opt = e.target.closest(".mts-option");
      if (!opt) return;
      applyTheme(opt.dataset.themeId, true);
      setOpen(false);
    });

    document.addEventListener("click", e => {
      if (!wrapper.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && wrapper.classList.contains("open")) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("storage", e => {
      if (e.key === STORAGE_KEY && e.newValue) {
        applyTheme(e.newValue, false);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSwitcherUI);
  } else {
    mountSwitcherUI();
  }
})();
