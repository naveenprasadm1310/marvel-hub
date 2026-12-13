// =====================================================
//  MOBILE-SCROLL-FIX.JS (v6) — MCU & All-Pages Mobile
//  Series Modal Scroll & Anti-Flicker Fix
//  Specifically resolves nested episode scroll-traps and
//  compositing flicker on mcu.html series modals (and all
//  other pages) on mobile browsers.
//  Include right before </body> on every HTML page:
//    <script src="mobile-scroll-fix.js"></script>
// =====================================================

(function () {
  if (window.__marvelMobileScrollFixV6Initialized) return;
  window.__marvelMobileScrollFixV6Initialized = true;

  const IS_TOUCH_DEVICE =
    (typeof window.matchMedia === "function" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(hover: none)").matches)) ||
    "ontouchstart" in window;

  // 1. Inject mobile-safe CSS for mcu.html modals & all series drawers
  const styleEl = document.createElement("style");
  styleEl.id = "marvel-mobile-scroll-fix-styles";
  styleEl.textContent = `
    html {
      scroll-behavior: auto !important;
      -webkit-text-size-adjust: 100%;
    }

    @media (hover: none), (pointer: coarse), (max-width: 960px) {
      /* Stop fixed-backdrop & blur compositing flicker behind modals on mcu.html */
      body::before,
      body::after {
        transform: none !important;
        will-change: auto !important;
        animation: none !important;
      }

      .hero-content,
      .tl-hero,
      .xm-hero,
      .nf-hero,
      .em-hero {
        transform: none !important;
        will-change: auto !important;
      }

      /* Solidify modal surfaces & strip backdrop-filter on mobile so Android/iOS
         never flickers repaints while scrolling through episodes */
      [role="dialog"],
      .modal,
      .modal-box,
      .modal-card,
      .modal-content,
      .modal-dialog,
      [class*="modal-box"],
      [class*="modal-card"],
      [class*="modal-content"],
      [class*="modal-container"],
      .drawer,
      .drawer-panel,
      .xm-drawer,
      .em-drawer,
      .nf-drawer,
      .mt-drawer {
        background-color: #121218 !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        transform: none !important;
        transform-style: flat !important;
        will-change: auto !important;
        transition: none !important;
        animation: none !important;
      }

      /* Strip backdrop-filter from full-screen modal backdrops too */
      .modal-backdrop,
      .modal-overlay,
      [class*="modal-overlay"],
      [class*="modal-backdrop"],
      [class*="drawer-backdrop"] {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        background-color: rgba(5, 5, 8, 0.88) !important;
      }

      /* Disable 3D tilt transforms & pending reveal opacity on mobile cards */
      [data-mh-tilt="true"],
      [data-mh-reveal="pending"],
      [data-mh-reveal="visible"] {
        opacity: 1 !important;
        transform: none !important;
        transform-style: flat !important;
        will-change: auto !important;
      }

      /* Episode rows, labels & checkboxes pass vertical touch swipes cleanly */
      [class*="ep-row"],
      [class*="episode"],
      label,
      input[type="checkbox"] {
        touch-action: pan-y manipulation !important;
        -webkit-tap-highlight-color: transparent;
      }
    }
  `;
  document.head.appendChild(styleEl);

  // 2. Dynamically detect ANY nested scrollable episode container inside an open
  //    modal (regardless of its class name on mcu.html) and unify scrolling.
  function unifyModalScroll(root) {
    if (!IS_TOUCH_DEVICE && window.innerWidth > 960) return;
    const scope = root || document;

    // Find all potential modal/overlay containers
    const overlays = scope.querySelectorAll(
      '[role="dialog"], .modal, .modal-overlay, .modal-backdrop, [class*="modal"], [class*="drawer"]'
    );

    overlays.forEach(overlay => {
      const overlayStyle = window.getComputedStyle(overlay);
      if (overlayStyle.display === "none" || overlayStyle.visibility === "hidden") return;

      // Find any inner element inside this modal that has checkboxes (episode list)
      // or has its own overflow-y: auto/scroll box, and flatten it so only ONE
      // container scrolls.
      const descendants = overlay.querySelectorAll("*");
      let outerScroller = null;

      // Identify the primary modal card/scroller
      if (overlayStyle.overflowY === "auto" || overlayStyle.overflowY === "scroll") {
        outerScroller = overlay;
      }

      descendants.forEach(el => {
        const cs = window.getComputedStyle(el);
        const isScrollBox = cs.overflowY === "auto" || cs.overflowY === "scroll";
        const hasCheckboxes = el.querySelector && el.querySelector('input[type="checkbox"]');

        if (!outerScroller && isScrollBox && !hasCheckboxes) {
          outerScroller = el;
          el.style.webkitOverflowScrolling = "touch";
          el.style.overscrollBehaviorY = "contain";
          el.style.touchAction = "pan-y";
          return;
        }

        // If this inner element contains episode checkboxes and is a nested scroll box
        // (or has a max-height cap), expand it so it scrolls smoothly with the modal!
        if (hasCheckboxes && (isScrollBox || (cs.maxHeight && cs.maxHeight !== "none"))) {
          // Make sure an ancestor inside the modal is scrollable first
          let scrollerParent = el.parentElement;
          let foundScroller = false;
          while (scrollerParent && scrollerParent !== document.body) {
            const pStyle = window.getComputedStyle(scrollerParent);
            if (pStyle.overflowY === "auto" || pStyle.overflowY === "scroll") {
              scrollerParent.style.webkitOverflowScrolling = "touch";
              scrollerParent.style.overscrollBehaviorY = "contain";
              scrollerParent.style.touchAction = "pan-y";
              foundScroller = true;
              break;
            }
            scrollerParent = scrollerParent.parentElement;
          }

          if (!foundScroller && el.parentElement) {
            el.parentElement.style.overflowY = "auto";
            el.parentElement.style.webkitOverflowScrolling = "touch";
            el.parentElement.style.overscrollBehaviorY = "contain";
            el.parentElement.style.touchAction = "pan-y";
          }

          el.style.maxHeight = "none";
          el.style.height = "auto";
          el.style.overflowY = "visible";
          el.style.overflowAnchor = "none";
          el.style.touchAction = "pan-y";
        }
      });
    });
  }

  // 3. Track touch gestures & prevent checkbox focus-jump without fighting upward swipes
  let isTouching = false;
  let lastTouchTime = 0;

  window.addEventListener(
    "touchstart",
    e => {
      isTouching = true;
      lastTouchTime = Date.now();
      if (e.target && e.target.closest) {
        const modal = e.target.closest('[role="dialog"], .modal, [class*="modal"], [class*="drawer"]');
        if (modal) unifyModalScroll(modal.parentElement || document);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    () => {
      isTouching = true;
      lastTouchTime = Date.now();
    },
    { passive: true }
  );

  window.addEventListener(
    "touchend",
    () => {
      isTouching = false;
      lastTouchTime = Date.now();
    },
    { passive: true }
  );

  window.addEventListener(
    "touchcancel",
    () => {
      isTouching = false;
      lastTouchTime = Date.now();
    },
    { passive: true }
  );

  document.addEventListener(
    "change",
    e => {
      const target = e.target;
      if (!target || target.tagName !== "INPUT" || target.type !== "checkbox") return;

      // Find the active scroll container
      let scroller = target.parentElement;
      while (scroller && scroller !== document.body) {
        const cs = window.getComputedStyle(scroller);
        if (cs.overflowY === "auto" || cs.overflowY === "scroll") break;
        scroller = scroller.parentElement;
      }
      if (!scroller || scroller === document.body) {
        scroller = document.scrollingElement || document.documentElement;
      }

      const savedTop = scroller ? scroller.scrollTop : 0;

      if (typeof target.blur === "function") {
        target.blur();
      }

      setTimeout(() => {
        unifyModalScroll(document);
        if (isTouching || Date.now() - lastTouchTime < 180) return;
        if (scroller && savedTop > 15 && scroller.scrollTop === 0) {
          scroller.scrollTop = savedTop;
        }
      }, 25);
    },
    { passive: true }
  );

  // Watch for modal openings or episode list re-renders on mcu.html
  if (typeof MutationObserver !== "undefined" && document.body) {
    let rafScheduled = false;
    const observer = new MutationObserver(() => {
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(() => {
        rafScheduled = false;
        unifyModalScroll(document);
      });
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "open", "aria-hidden"]
    });
  }

  if (IS_TOUCH_DEVICE) {
    document.documentElement.style.setProperty("--mh-parallax-offset", "0px");
    window.addEventListener(
      "scroll",
      () => {
        document.documentElement.style.setProperty("--mh-parallax-offset", "0px");
      },
      { passive: true }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => unifyModalScroll(document));
  } else {
    unifyModalScroll(document);
  }
})();
