// =====================================================
//  MOBILE-SCROLL-FIX.JS — Mobile Scroll & Checkbox Fix
//  Drop-in fix for mobile touch scrolling when checking
//  series episode checkboxes or scrolling episode lists /
//  drawers / modals across all Marvel Hub pages.
//  Include right before </body> on every HTML page:
//    <script src="mobile-scroll-fix.js"></script>
// =====================================================

(function () {
  if (window.__marvelMobileScrollFixInitialized) return;
  window.__marvelMobileScrollFixInitialized = true;

  // 1. Inject mobile-safe touch & scroll CSS across drawers,
  //    modals, episode lists, and the document body.
  const styleEl = document.createElement("style");
  styleEl.id = "marvel-mobile-scroll-fix-styles";
  styleEl.textContent = `
    html,
    body {
      max-width: 100%;
      overflow-x: clip;
      touch-action: pan-y pinch-zoom;
      -webkit-overflow-scrolling: touch;
    }

    /* Episode lists, drawers, and modals on mobile */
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
      -webkit-overflow-scrolling: touch;
      touch-action: pan-y;
      overscroll-behavior: contain;
    }

    /* Episode rows & checkboxes should never trap vertical touch panning */
    .xm-ep-row,
    .em-ep-row,
    .mt-ep-row,
    .nf-ep-row,
    .ep-row,
    [class*="ep-row"],
    input[type="checkbox"] {
      touch-action: manipulation;
    }

    input[type="checkbox"] {
      -webkit-tap-highlight-color: transparent;
    }
  `;
  document.head.appendChild(styleEl);

  // 2. Ensure checking/toggling an episode checkbox never locks
  //    body/html overflow or resets scroll position on mobile.
  function unlockScrollContainers() {
    const html = document.documentElement;
    const body = document.body;

    if (html && window.getComputedStyle(html).overflowY === "hidden") {
      // Only unlock if no open modal/drawer backdrop is actively visible
      const openBackdrop = document.querySelector(
        ".xm-drawer-backdrop.open, .em-drawer-backdrop.open, .mms-backdrop.open, .modal.open, .modal.active"
      );
      if (!openBackdrop) {
        html.style.overflowY = "";
      }
    }

    if (body) {
      const style = window.getComputedStyle(body);
      const openBackdrop = document.querySelector(
        ".xm-drawer-backdrop.open, .em-drawer-backdrop.open, .mms-backdrop.open, .modal.open, .modal.active"
      );
      if (!openBackdrop && (style.overflowY === "hidden" || style.position === "fixed")) {
        body.style.overflowY = "";
        body.style.position = "";
        body.style.width = "";
      }
    }
  }

  document.addEventListener(
    "change",
    e => {
      const target = e.target;
      if (!target || target.tagName !== "INPUT" || target.type !== "checkbox") return;

      // Preserve current scroll positions of page and any scrollable parent container
      const winY = window.scrollY || window.pageYOffset || 0;
      const scrollParent = target.closest(
        ".xm-ep-list, .em-ep-list, .mt-ep-list, .nf-ep-list, .ep-list, .episodes-list, [class*='drawer-body'], [class*='modal-body']"
      );
      const parentTop = scrollParent ? scrollParent.scrollTop : null;

      requestAnimationFrame(() => {
        unlockScrollContainers();
        if (scrollParent && parentTop !== null && Math.abs(scrollParent.scrollTop - parentTop) > 2) {
          scrollParent.scrollTop = parentTop;
        }
        const newWinY = window.scrollY || window.pageYOffset || 0;
        if (Math.abs(newWinY - winY) > 4 && !document.body.style.top) {
          window.scrollTo({ top: winY, behavior: "instant" });
        }
      });
    },
    { passive: true }
  );

  // Also ensure touchmove is never blocked by stray listeners on episode rows/checkboxes
  document.addEventListener(
    "touchstart",
    () => {
      unlockScrollContainers();
    },
    { passive: true }
  );
})();
