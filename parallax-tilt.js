// =====================================================
//  PARALLAX-TILT.JS — Scroll-Driven Parallax & 3D Card Tilt
//  Self-contained drop-in micro-interaction engine for Marvel Hub.
//  Include right before </body> on any page:
//    <script src="parallax-tilt.js"></script>
//
//  Features:
//  1. Cursor-reactive 3D perspective tilt + dynamic holographic
//     glare overlay across all hub, saga, movie, series,
//     trailer, and timeline cards (static & dynamically rendered).
//  2. Scroll-driven background/hero parallax & timeline spine
//     scroll-progress energy pulse (`--scroll-progress`).
//  3. Smooth IntersectionObserver scroll-reveal animations for
//     cards, era banners, and timeline rows, with automatic
//     support for `prefers-reduced-motion` and touch devices.
// =====================================================

(function () {
  if (window.__marvelParallaxTiltInitialized) return;
  window.__marvelParallaxTiltInitialized = true;

  const REDUCED_MOTION =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const HAS_FINE_POINTER =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // All card selectors used across index, mcu, timeline, trailers,
  // xmen-universe, marvel-netflix, marvel-television, expanded-marvel,
  // and films-before-doomsday
  const TILT_SELECTORS = [
    ".hub-card",
    ".card",
    ".tl-card",
    ".trailer-card",
    ".xm-card",
    ".nf-card",
    ".nf-season-poster-card",
    ".mt-card",
    ".em-card",
    ".film-card"
  ];

  // Elements that smoothly reveal as the user scrolls down the page
  const REVEAL_SELECTORS = [
    ".hub-card",
    ".card",
    ".tl-row",
    ".tl-era-banner",
    ".trailer-card",
    ".xm-card",
    ".nf-card",
    ".mt-card",
    ".em-card",
    ".film-card",
    ".saga-header",
    ".xm-era-header"
  ];

  const TILT_QUERY = TILT_SELECTORS.join(", ");
  const REVEAL_QUERY = REVEAL_SELECTORS.join(", ");

  // -----------------------------------------------------
  // 1. Inject Non-Destructive CSS for 3D Glare, Parallax & Reveal
  // -----------------------------------------------------
  const styleEl = document.createElement("style");
  styleEl.id = "marvel-parallax-tilt-styles";
  styleEl.textContent = `
    :root {
      --mh-scroll-y: 0px;
      --mh-parallax-offset: 0px;
      --mh-scroll-progress: 0%;
    }

    /* Subtle scroll-driven vertical drift on fixed cosmic/Yggdrasil backdrop */
    body::before {
      transform: translate3d(0, var(--mh-parallax-offset), 0) scale(1.06);
      transform-origin: center center;
      will-change: transform;
    }

    /* Hero content subtle counter-parallax */
    .hero-content,
    .tl-hero,
    .xm-hero,
    .nf-hero,
    .em-hero {
      transform: translate3d(0, calc(var(--mh-parallax-offset) * -0.35), 0);
      will-change: transform;
    }

    /* Top Multiverse Scroll Progress Hairline Bar */
    .mh-scroll-bar {
      position: fixed;
      top: 0;
      left: 0;
      width: var(--mh-scroll-progress);
      height: 3px;
      z-index: 120;
      pointer-events: none;
      background: linear-gradient(90deg, var(--red, #e62429), #f59e0b, #38bdf8);
      box-shadow: 0 0 12px var(--accent-glow, rgba(230, 36, 41, 0.65));
      transition: width 0.08s linear;
    }

    /* 3D Tilt Card Surface & Dynamic Glare Sheen */
    [data-mh-tilt="true"] {
      position: relative;
      transform-style: preserve-3d;
      will-change: transform;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  box-shadow 0.28s ease,
                  border-color 0.25s ease !important;
    }

    [data-mh-tilt="true"].mh-tilting {
      transition: transform 0.06s ease-out,
                  box-shadow 0.2s ease,
                  border-color 0.2s ease !important;
    }

    .mh-tilt-glare {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      z-index: 4;
      opacity: 0;
      background: radial-gradient(
        circle 240px at var(--glare-x, 50%) var(--glare-y, 50%),
        rgba(255, 255, 255, 0.22) 0%,
        rgba(255, 255, 255, 0.06) 42%,
        transparent 75%
      );
      mix-blend-mode: screen;
      transition: opacity 0.28s ease;
    }

    [data-mh-tilt="true"].mh-tilting .mh-tilt-glare {
      opacity: 1;
    }

    /* Scroll-Reveal Micro-Interactions */
    [data-mh-reveal="pending"] {
      opacity: 0;
      transform: translate3d(0, 22px, 0) scale(0.985);
    }

    [data-mh-reveal="visible"] {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
      transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
                  transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    @media (prefers-reduced-motion: reduce) {
      body::before,
      .hero-content,
      .tl-hero,
      .xm-hero,
      .nf-hero,
      .em-hero {
        transform: none !important;
      }
      [data-mh-reveal="pending"] {
        opacity: 1 !important;
        transform: none !important;
      }
      .mh-tilt-glare {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(styleEl);

  // -----------------------------------------------------
  // 2. Scroll-Driven Parallax & Progress Hairline
  // -----------------------------------------------------
  function initScrollParallax() {
    if (REDUCED_MOTION) return;

    if (!document.getElementById("mh-scroll-bar")) {
      const bar = document.createElement("div");
      bar.id = "mh-scroll-bar";
      bar.className = "mh-scroll-bar";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }

    let ticking = false;

    function updateParallax() {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      // Clamp background drift to +-28px so background edges never expose gaps
      const maxDrift = 28;
      const rawDrift = -scrollY * 0.045;
      const clampedDrift = Math.max(-maxDrift, Math.min(maxDrift, rawDrift));

      const root = document.documentElement;
      root.style.setProperty("--mh-scroll-y", `${scrollY.toFixed(1)}px`);
      root.style.setProperty("--mh-parallax-offset", `${clampedDrift.toFixed(2)}px`);
      root.style.setProperty("--mh-scroll-progress", `${progress.toFixed(2)}%`);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", updateParallax, { passive: true });
    updateParallax();
  }

  // -----------------------------------------------------
  // 3. 3D Perspective Card Tilt + Glare Engine
  // -----------------------------------------------------
  function bindTiltToCard(card) {
    if (REDUCED_MOTION || !HAS_FINE_POINTER) return;
    if (!card || card.dataset.mhTilt === "true") return;

    card.dataset.mhTilt = "true";

    // Ensure card has an internal glare layer without disrupting layout
    const computedPos = window.getComputedStyle(card).position;
    if (computedPos === "static") {
      card.style.position = "relative";
    }

    let glare = card.querySelector(":scope > .mh-tilt-glare");
    if (!glare) {
      glare = document.createElement("span");
      glare.className = "mh-tilt-glare";
      glare.setAttribute("aria-hidden", "true");
      card.appendChild(glare);
    }

    const MAX_TILT_DEG = 6.5; // Subtle, crisp tilt that keeps text & posters sharp
    const LIFT_PX = -4;
    let rafId = null;
    let lastEvent = null;

    function applyTiltFrame() {
      rafId = null;
      if (!lastEvent) return;

      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = Math.max(0, Math.min(1, (lastEvent.clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (lastEvent.clientY - rect.top) / rect.height));

      const rotateY = (relX - 0.5) * 2 * MAX_TILT_DEG;
      const rotateX = (0.5 - relY) * 2 * MAX_TILT_DEG;

      glare.style.setProperty("--glare-x", `${(relX * 100).toFixed(1)}%`);
      glare.style.setProperty("--glare-y", `${(relY * 100).toFixed(1)}%`);

      card.style.transform =
        `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, ${LIFT_PX}px, 0)`;
    }

    card.addEventListener("pointerenter", e => {
      if (e.pointerType !== "mouse") return;
      card.classList.add("mh-tilting");
    });

    card.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      lastEvent = e;
      if (!rafId) {
        rafId = requestAnimationFrame(applyTiltFrame);
      }
    });

    function resetTilt() {
      lastEvent = null;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      card.classList.remove("mh-tilting");
      card.style.transform = "";
    }

    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("pointercancel", resetTilt);
  }

  // -----------------------------------------------------
  // 4. IntersectionObserver Scroll-Reveal for Cards & Rows
  // -----------------------------------------------------
  let revealObserver = null;

  function ensureRevealObserver() {
    if (REDUCED_MOTION || revealObserver || typeof IntersectionObserver === "undefined") {
      return revealObserver;
    }

    revealObserver = new IntersectionObserver(
      entries => {
        let staggerIndex = 0;
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Math.min(staggerIndex * 45, 220);
          staggerIndex++;

          setTimeout(() => {
            el.dataset.mhReveal = "visible";
            // Clean up inline transition delay after reveal completes so hover tilt stays snappy
            setTimeout(() => {
              el.removeAttribute("data-mh-reveal");
            }, 600);
          }, delay);

          revealObserver.unobserve(el);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    return revealObserver;
  }

  function registerRevealElement(el) {
    if (REDUCED_MOTION) return;
    if (!el || el.dataset.mhRevealObserved === "true") return;
    el.dataset.mhRevealObserved = "true";

    const rect = el.getBoundingClientRect();
    // Elements already inside the initial viewport stay visible immediately
    if (rect.top < window.innerHeight * 0.95) {
      return;
    }

    const observer = ensureRevealObserver();
    if (!observer) return;

    el.dataset.mhReveal = "pending";
    observer.observe(el);
  }

  // -----------------------------------------------------
  // 5. Scan Existing DOM & Watch Dynamic Filter/Tab Renders
  // -----------------------------------------------------
  function scanAndEnhance(rootNode = document) {
    if (!rootNode || typeof rootNode.querySelectorAll !== "function") return;

    if (rootNode !== document && rootNode.matches) {
      if (rootNode.matches(TILT_QUERY)) bindTiltToCard(rootNode);
      if (rootNode.matches(REVEAL_QUERY)) registerRevealElement(rootNode);
    }

    rootNode.querySelectorAll(TILT_QUERY).forEach(bindTiltToCard);
    rootNode.querySelectorAll(REVEAL_QUERY).forEach(registerRevealElement);
  }

  function init() {
    initScrollParallax();
    scanAndEnhance(document);

    // Watch for dynamically injected cards when tabs, search, or filters re-render grids
    if (typeof MutationObserver !== "undefined" && document.body) {
      const domObserver = new MutationObserver(mutations => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (node.nodeType === 1) {
              scanAndEnhance(node);
            }
          }
        }
      });
      domObserver.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
