// =====================================================
//  MOBILE-SCROLL-FIX.JS (v2) — Smooth Mobile Scroll & Checkbox Fix
//  Fixes upward-scroll flickering, scroll bounce-back, and
//  episode-list re-render jumps on mobile devices across all
//  Marvel Hub pages.
//  Include right before </body> on every HTML page:
//    <script src="mobile-scroll-fix.js"></script>
// =====================================================

(function () {
  if (window.__marvelMobileScrollFixV2Initialized) return;
  window.__marvelMobileScrollFixV2Initialized = true;

  const IS_TOUCH_OR_COARSE =
    (typeof window.matchMedia === "function" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(hover: none)").matches)) ||
    "ontouchstart" in window;

  // 1. Inject mobile-safe CSS that stops GPU layer flicker,
  //    scroll-anchoring jumps, and stuck overflow locks.
  const styleEl = document.createElement("style");
  styleEl.id = "marvel-mobile-scroll-fix-styles";
  styleEl.textContent = `
    html {
      scroll-behavior: auto !important;
      -webkit-text-size-adjust: 100%;
    }

    html,
    body {
      max-width: 100%;
      overflow-x: hidden;
      -webkit-overflow-scrolling: touch;
    }

    /* Prevent browser scroll-anchoring from jumping/flickering when episode progress bars update */
    .xm-ep-list,
    .em-ep-list,
    .mt-ep-list,
    .nf-ep-list,
    .ep-list,
    .episodes-list,
    [class*="ep-list"],
    [class*="drawer-body"],
    [class*="modal-body"] {
      overflow-y: auto;
      overflow-anchor: none;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-y;
      overscroll-behavior-y: contain;
    }

    /* Allow smooth vertical touch panning even when finger starts on an episode row or checkbox */
    .xm-ep-row,
    .em-ep-row,
    .mt-ep-row,
    .nf-ep-row,
    .ep-row,
    [class*="ep-row"],
    .xm-ep-row label,
    .em-ep-row label,
    [class*="ep-row"] label,
    input[type="checkbox"] {
      touch-action: pan-y manipulation;
      -webkit-tap-highlight-color: transparent;
    }

    /* On touch / mobile viewports, disable heavy 3D layer transforms & fixed-backdrop repaint flicker */
    @media (hover: none), (pointer: coarse), (max-width: 900px) {
      body::before {
        transform: none !important;
        will-change: auto !important;
      }

      .hero-content,
      .tl-hero,
      .xm-hero,
      .nf-hero,
      .em-hero {
        transform: none !important;
        will-change: auto !important;
      }

      [data-mh-tilt="true"],
      [data-mh-reveal="pending"],
      [data-mh-reveal="visible"] {
        opacity: 1 !important;
        transform: none !important;
        transform-style: flat !important;
        will-change: auto !important;
      }
    }
  `;
  document.head.appendChild(styleEl);

  // 2. Track whether the user is actively touch-scrolling so we NEVER fight their finger
  let isUserTouching = false;
  let lastTouchEndTime = 0;

  window.addEventListener(
    "touchstart",
    () => {
      isUserTouching = true;
      unlockStuckScroll();
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    () => {
      isUserTouching = true;
    },
    { passive: true }
  );

  window.addEventListener(
    "touchend",
    () => {
      isUserTouching = false;
      lastTouchEndTime = Date.now();
    },
    { passive: true }
  );

  window.addEventListener(
    "touchcancel",
    () => {
      isUserTouching = false;
      lastTouchEndTime = Date.now();
    },
    { passive: true }
  );

  // 3. Unlock body/html if a drawer/modal closed or checkbox toggle left overflow hidden
  function unlockStuckScroll() {
    const openOverlay = document.querySelector(
      ".xm-drawer-backdrop.open, .em-drawer-backdrop.open, .mms-backdrop.open, .modal.open, .modal.active, [aria-modal='true']:not([hidden])"
    );

    // If an overlay IS open, ensure its internal scrollable body can still scroll
    if (openOverlay) {
      const scrollable = openOverlay.querySelector(
        ".xm-ep-list, .em-ep-list, .xm-drawer-body, .em-drawer-body, [class*='ep-list'], [class*='drawer-body'], [class*='modal-body']"
      );
      if (scrollable) {
        scrollable.style.overflowY = "auto";
        scrollable.style.webkitOverflowScrolling = "touch";
        scrollable.style.touchAction = "pan-y";
      }
      return;
    }

    const html = document.documentElement;
    const body = document.body;

    if (html && html.style.overflow === "hidden") html.style.overflow = "";
    if (html && html.style.overflowY === "hidden") html.style.overflowY = "";

    if (body) {
      if (body.style.overflow === "hidden") body.style.overflow = "";
      if (body.style.overflowY === "hidden") body.style.overflowY = "";
      if (body.style.position === "fixed") {
        body.style.position = "";
        body.style.top = "";
        body.style.width = "";
      }
    }
  }

  // 4. Prevent focus-scroll jumps & preserve scroll ONLY when a synchronous DOM re-render resets scrollTop to 0
  document.addEventListener(
    "pointerdown",
    e => {
      const target = e.target;
      if (!target) return;
      const checkbox =
        target.matches && target.matches('input[type="checkbox"]')
          ? target
          : target.closest && target.closest('label, [class*="ep-row"]')?.querySelector('input[type="checkbox"]');

      if (!checkbox) return;

      const scrollParent = checkbox.closest(
        ".xm-ep-list, .em-ep-list, .mt-ep-list, .nf-ep-list, .xm-drawer-body, .em-drawer-body, [class*='ep-list'], [class*='drawer-body'], [class*='modal-body']"
      );
      const savedTop = scrollParent ? scrollParent.scrollTop : null;
      const savedWinY = window.scrollY || window.pageYOffset || 0;

      // Blur checkbox right after change so mobile Safari/Chrome doesn't auto-scroll to keep a re-rendered input in view
      checkbox.addEventListener(
        "change",
        () => {
          if (typeof checkbox.blur === "function") {
            checkbox.blur();
          }

          // Only restore if the container abruptly jumped to 0 (caused by innerHTML re-render)
          // and the user is NOT actively dragging their finger
          setTimeout(() => {
            unlockStuckScroll();
            if (isUserTouching || Date.now() - lastTouchEndTime < 120) return;

            if (scrollParent && savedTop && savedTop > 10 && scrollParent.scrollTop === 0) {
              scrollParent.scrollTop = savedTop;
            }
            const curWinY = window.scrollY || window.pageYOffset || 0;
            if (savedWinY > 20 && curWinY === 0) {
              window.scrollTo(0, savedWinY);
            }
          }, 0);
        },
        { once: true }
      );
    },
    { passive: true }
  );

  // 5. On touch devices, prevent parallax-tilt.js from mutating CSS custom properties on every scrol
