// =====================================================
//  MOBILE-SCROLL-FIX.JS (v3) — Mobile Modal & Episode Scroll Fix
//  Fixes card/poster flickering and stuck touch scrolling
//  when viewing series episodes (such as WandaVision) in
//  mobile browsers across all Marvel Hub pages.
//  Include right before </body> on every HTML page:
//    <script src="mobile-scroll-fix.js"></script>
// =====================================================

(function () {
  if (window.__marvelMobileScrollFixV3Initialized) return;
  window.__marvelMobileScrollFixV3Initialized = true;

  const IS_TOUCH_OR_COARSE =
    (typeof window.matchMedia === "function" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(hover: none)").matches)) ||
    "ontouchstart" in window;

  // 1. Inject mobile-safe CSS for modals, drawers, episode lists,
  //    and poster/card surfaces on mobile viewports.
  const styleEl = document.createElement("style");
  styleEl.id = "marvel-mobile-scroll-fix-styles";
  styleEl.textContent = `
    html {
      scroll-behavior: auto !important;
      -webkit-text-size-adjust: 100%;
    }

    body {
      -webkit-overflow-scrolling: touch;
    }

    /* Modals, drawers, and episode lists: let native touch scrolling flow freely */
    [role="dialog"],
    .modal,
    .modal-content,
    .modal-dialog,
    .drawer,
    .xm-ep-list,
    .em-ep-list,
    .mt-ep-list,
    .nf-ep-list,
    .ep-list,
    .episodes-list,
    [class*="ep-list"],
    [class*="drawer-body"],
    [class*="modal-body"] {
      -webkit-overflow-scrolling: touch;
      overflow-anchor: none;
      touch-action: auto;
    }

    /* Episode rows, checkboxes, and action buttons inside modals */
    .xm-ep-row,
    .em-ep-row,
    .mt-ep-row,
    .nf-ep-row,
    .ep-row,
    [class*="ep-row"],
    [role="dialog"] label,
    [role="dialog"] button,
    [role="dialog"] input[type="checkbox"],
    .modal label,
    .modal button,
    .modal input[type="checkbox"],
    input[type="checkbox"] {
      touch-action: auto;
      -webkit-tap-highlight-color: transparent;
    }

    /* Prevent mobile GPU compositing flicker on posters, modals, and tilt cards */
    @media (hover: none), (pointer: coarse), (max-width: 900px) {
      body::before,
      body::after {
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

      [role="dialog"],
      [role="dialog"] *,
      .modal,
      .modal *,
      [data-mh-tilt="true"],
      [data-mh-reveal="pending"],
      [data-mh-reveal="visible"] {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        transform-style: flat !important;
        will-change: auto !important;
      }

      [data-mh-tilt="true"],
      [data-mh-reveal="pending"],
      [data-mh-reveal="visible"] {
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `;
  document.head.appendChild(styleEl);

  // 2. Track active touch gestures so we never fight the user's finger
  let isUserTouching = false;
  let lastTouchEndTime = 0;

  window.addEventListener(
    "touchstart",
    e => {
      isUserTouching = true;

      // Ensure any open modal/drawer or episode container is not stuck with overflow: hidden
      const modalOrList =
        e.target &&
        e.target.closest &&
        e.target.closest(
          '[role="dialog"], .modal, .modal-body, .drawer, .drawer-body, .xm-ep-list, .em-ep-list, .mt-ep-list, .nf-ep-list, .ep-list, .episodes-list, [class*="ep-list"]'
        );
      if (modalOrList) {
        const computed = window.getComputedStyle(modalOrList);
        if (computed.overflowY === "hidden") {
          modalOrList.style.overflowY = "auto";
        }
        modalOrList.style.webkitOverflowScrolling = "touch";
      }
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

  // 3. When toggling an episode checkbox inside a modal or list, blur focus so
  //    mobile Chrome/Android doesn't fight upward scrolling, and only restore
  //    scrollTop if a DOM re-render abruptly resets scrollTop to 0 while idle.
  document.addEventListener(
    "change",
    e => {
      const target = e.target;
      if (!target || target.tagName !== "INPUT" || target.type !== "checkbox") return;

      const scrollContainer =
        target.closest(
          '[role="dialog"], .modal-body, .modal, .drawer-body, .drawer, .xm-ep-list, .em-ep-list, .mt-ep-list, .nf-ep-list, .ep-list, .episodes-list, [class*="ep-list"]'
        ) || document.scrollingElement || document.documentElement;

      const savedScrollTop = scrollContainer ? scrollContainer.scrollTop : 0;

      if (typeof target.blur === "function") {
        target.blur();
      }

      setTimeout(() => {
        if (isUserTouching || Date.now() - lastTouchEndTime < 150) return;
        if (scrollContainer && savedScrollTop > 15 && scrollContainer.scrollTop === 0) {
          scrollContainer.scrollTop = savedScrollTop;
        }
      }, 20);
    },
    { passive: true }
  );

  // 4. Keep --mh-parallax-offset neutral on touch devices
  if (IS_TOUCH_OR_COARSE) {
    document.documentElement.style.setProperty("--mh-parallax-offset", "0px");
    window.addEventListener(
      "scroll",
      () => {
        document.documentElement.style.setProperty("--mh-parallax-offset", "0px");
      },
      { passive: true }
    );
  }
})();
