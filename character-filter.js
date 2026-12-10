// =====================================================
//  CHARACTER-FILTER.JS — Character & Faction Spotlight
//  Self-contained drop-in journey tracker for Marvel Hub.
//  Include right before </body> on Timeline, MCU Sagas,
//  X-Men Universe, Films Before Doomsday, or Expanded Marvel:
//    <script src="character-filter.js"></script>
//
//  What it does:
//  - Injects a sleek, searchable Character & Faction bar right
//    above the main content / timeline grid.
//  - Selecting any hero, villain, or team (e.g. Loki,
//    Jane Foster, Spider-Man, Wolverine, Daredevil, Avengers,
//    Fantastic Four) highlights every movie & series they
//    appear in with a glowing border and dims unrelated cards.
//  - Includes a "Hide Unrelated" toggle for focused binge mode
//    and works seamlessly with dynamic tabs/filters.
// =====================================================

(function () {
  if (window.__marvelCharacterFilterInitialized) return;
  window.__marvelCharacterFilterInitialized = true;

  // Card / Row selectors across all Marvel Hub pages
  const CARD_SELECTORS = [
    ".tl-row",
    ".card",
    ".xm-card",
    ".nf-card",
    ".nf-season-poster-card",
    ".mt-card",
    ".em-card",
    ".film-card",
    ".trailer-card"
  ];
  const CARD_QUERY = CARD_SELECTORS.join(", ");

  // Character & Faction appearance mappings (lowercase title fragments / exact titles)
  const CHARACTERS = [
    {
      id: "all",
      name: "All Titles",
      group: "All",
      badge: "Reset",
      titles: []
    },
    // --- Factions / Teams ---
    {
      id: "avengers",
      name: "Avengers",
      group: "Factions",
      badge: "Team",
      titles: [
        "the avengers",
        "avengers: age of ultron",
        "captain america: civil war",
        "avengers: infinity war",
        "avengers: endgame",
        "avengers: doomsday",
        "avengers: secret wars",
        "what if...?",
        "marvel zombies"
      ]
    },
    {
      id: "xmen",
      name: "X-Men",
      group: "Factions",
      badge: "Team",
      titles: [
        "x-men",
        "x2",
        "x-men: the last stand",
        "x-men origins: wolverine",
        "x-men: first class",
        "the wolverine",
        "x-men: days of future past",
        "x-men: apocalypse",
        "logan",
        "dark phoenix",
        "deadpool 2",
        "deadpool & wolverine",
        "the marvels",
        "x-men '97",
        "avengers: doomsday"
      ]
    },
    {
      id: "fantastic-four",
      name: "Fantastic Four",
      group: "Factions",
      badge: "Team",
      titles: [
        "the fantastic four: first steps",
        "fantastic four",
        "fantastic four: rise of the silver surfer",
        "doctor strange in the multiverse of madness",
        "thunderbolts*",
        "avengers: doomsday",
        "avengers: secret wars"
      ]
    },
    {
      id: "guardians",
      name: "Guardians of the Galaxy",
      group: "Factions",
      badge: "Team",
      titles: [
        "guardians of the galaxy",
        "guardians of the galaxy vol. 2",
        "i am groot",
        "avengers: infinity war",
        "avengers: endgame",
        "thor: love and thunder",
        "the guardians of the galaxy holiday special",
        "guardians of the galaxy vol. 3"
      ]
    },
    {
      id: "defenders",
      name: "Defenders / Street-Level",
      group: "Factions",
      badge: "Team",
      titles: [
        "daredevil",
        "jessica jones",
        "luke cage",
        "iron fist",
        "the defenders",
        "the punisher",
        "spider-man: no way home",
        "hawkeye",
        "she-hulk: attorney at law",
        "echo",
        "daredevil: born again",
        "spider-man: brand new day"
      ]
    },
    // --- Core Heroes & Characters ---
    {
      id: "iron-man",
      name: "Iron Man (Tony Stark)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "iron man",
        "the incredible hulk",
        "iron man 2",
        "marvel one-shot: the consultant",
        "the avengers",
        "iron man 3",
        "avengers: age of ultron",
        "captain america: civil war",
        "spider-man: homecoming",
        "avengers: infinity war",
        "avengers: endgame",
        "what if...?",
        "your friendly neighborhood spider-man"
      ]
    },
    {
      id: "captain-america",
      name: "Captain America (Steve Rogers)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "captain america: the first avenger",
        "marvel one-shot: agent carter",
        "agent carter",
        "the avengers",
        "thor: the dark world",
        "captain america: the winter soldier",
        "avengers: age of ultron",
        "ant-man",
        "captain america: civil war",
        "spider-man: homecoming",
        "avengers: infinity war",
        "captain marvel",
        "avengers: endgame",
        "what if...?"
      ]
    },
    {
      id: "thor",
      name: "Thor",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "thor",
        "the avengers",
        "thor: the dark world",
        "avengers: age of ultron",
        "doctor strange",
        "thor: ragnarok",
        "avengers: infinity war",
        "avengers: endgame",
        "thor: love and thunder",
        "what if...?",
        "avengers: doomsday"
      ]
    },
    {
      id: "loki",
      name: "Loki",
      group: "Anti-Heroes",
      badge: "Character",
      titles: [
        "thor",
        "the avengers",
        "thor: the dark world",
        "thor: ragnarok",
        "avengers: infinity war",
        "avengers: endgame",
        "loki",
        "ant-man and the wasp: quantumania",
        "what if...?",
        "avengers: doomsday"
      ]
    },
    {
      id: "jane-foster",
      name: "Jane Foster (Mighty Thor)",
      group: "Heroes",
      badge: "Character",
      titles: [
        "thor",
        "thor: the dark world",
        "avengers: endgame",
        "thor: love and thunder",
        "what if...?"
      ]
    },
    {
      id: "spider-man",
      name: "Spider-Man (Peter Parker)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "captain america: civil war",
        "spider-man: homecoming",
        "avengers: infinity war",
        "avengers: endgame",
        "spider-man: far from home",
        "venom: let there be carnage",
        "spider-man: no way home",
        "spider-man: brand new day",
        "spider-man",
        "spider-man 2",
        "spider-man 3",
        "the amazing spider-man",
        "the amazing spider-man 2",
        "spider-man: into the spider-verse",
        "spider-man: across the spider-verse",
        "your friendly neighborhood spider-man"
      ]
    },
    {
      id: "doctor-strange",
      name: "Doctor Strange",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "doctor strange",
        "thor: ragnarok",
        "avengers: infinity war",
        "avengers: endgame",
        "spider-man: no way home",
        "doctor strange in the multiverse of madness",
        "what if...?",
        "avengers: doomsday"
      ]
    },
    {
      id: "wanda",
      name: "Wanda Maximoff (Scarlet Witch)",
      group: "Heroes",
      badge: "Character",
      titles: [
        "captain america: the winter soldier",
        "avengers: age of ultron",
        "captain america: civil war",
        "avengers: infinity war",
        "avengers: endgame",
        "wandavision",
        "doctor strange in the multiverse of madness",
        "what if...?",
        "marvel zombies"
      ]
    },
    {
      id: "black-widow",
      name: "Black Widow (Natasha Romanoff)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "iron man 2",
        "the avengers",
        "captain america: the winter soldier",
        "avengers: age of ultron",
        "captain america: civil war",
        "black widow",
        "avengers: infinity war",
        "captain marvel",
        "avengers: endgame",
        "what if...?"
      ]
    },
    {
      id: "hulk",
      name: "Hulk (Bruce Banner)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "the incredible hulk",
        "marvel one-shot: the consultant",
        "the avengers",
        "iron man 3",
        "avengers: age of ultron",
        "thor: ragnarok",
        "avengers: infinity war",
        "captain marvel",
        "avengers: endgame",
        "shang-chi and the legend of the ten rings",
        "she-hulk: attorney at law",
        "spider-man: brand new day"
      ]
    },
    {
      id: "wolverine",
      name: "Wolverine (Logan)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "x-men",
        "x2",
        "x-men: the last stand",
        "x-men origins: wolverine",
        "x-men: first class",
        "the wolverine",
        "x-men: days of future past",
        "x-men: apocalypse",
        "logan",
        "deadpool & wolverine",
        "avengers: doomsday"
      ]
    },
    {
      id: "deadpool",
      name: "Deadpool (Wade Wilson)",
      group: "Anti-Heroes",
      badge: "Anti-Hero",
      titles: [
        "x-men origins: wolverine",
        "deadpool",
        "deadpool 2",
        "deadpool & wolverine",
        "avengers: doomsday"
      ]
    },
    {
      id: "daredevil",
      name: "Daredevil (Matt Murdock)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "daredevil",
        "the defenders",
        "spider-man: no way home",
        "she-hulk: attorney at law",
        "echo",
        "daredevil: born again",
        "your friendly neighborhood spider-man"
      ]
    },
    {
      id: "peggy-carter",
      name: "Peggy Carter / Captain Carter",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "captain america: the first avenger",
        "marvel one-shot: agent carter",
        "agent carter",
        "agents of s.h.i.e.l.d.",
        "captain america: the winter soldier",
        "avengers: age of ultron",
        "ant-man",
        "avengers: endgame",
        "what if...?",
        "doctor strange in the multiverse of madness"
      ]
    },
    {
      id: "nick-fury",
      name: "Nick Fury",
      group: "Heroes",
      badge: "Director",
      titles: [
        "captain marvel",
        "iron man",
        "iron man 2",
        "thor",
        "captain america: the first avenger",
        "the avengers",
        "agents of s.h.i.e.l.d.",
        "captain america: the winter soldier",
        "avengers: age of ultron",
        "avengers: infinity war",
        "avengers: endgame",
        "spider-man: far from home",
        "secret invasion",
        "the marvels"
      ]
    },
    {
      id: "bucky",
      name: "Bucky Barnes (Winter Soldier)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "captain america: the first avenger",
        "captain america: the winter soldier",
        "ant-man",
        "captain america: civil war",
        "black panther",
        "avengers: infinity war",
        "avengers: endgame",
        "the falcon and the winter soldier",
        "captain america: brave new world",
        "thunderbolts*",
        "avengers: doomsday"
      ]
    },
    {
      id: "sam-wilson",
      name: "Sam Wilson (Captain America)",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "captain america: the winter soldier",
        "avengers: age of ultron",
        "ant-man",
        "captain america: civil war",
        "avengers: infinity war",
        "avengers: endgame",
        "the falcon and the winter soldier",
        "captain america: brave new world",
        "avengers: doomsday"
      ]
    },
    {
      id: "yelena",
      name: "Yelena Belova",
      group: "Anti-Heroes",
      badge: "Hero",
      titles: [
        "black widow",
        "hawkeye",
        "thunderbolts*",
        "marvel zombies",
        "avengers: doomsday"
      ]
    },
    {
      id: "shang-chi",
      name: "Shang-Chi",
      group: "Heroes",
      badge: "Hero",
      titles: [
        "shang-chi and the legend of the ten rings",
        "what if...?",
        "marvel zombies",
        "avengers: doomsday"
      ]
    },
    {
      id: "thanos",
      name: "Thanos",
      group: "Villains",
      badge: "Villain",
      titles: [
        "the avengers",
        "guardians of the galaxy",
        "avengers: age of ultron",
        "avengers: infinity war",
        "avengers: endgame",
        "what if...?"
      ]
    },
    {
      id: "doctor-doom",
      name: "Doctor Doom",
      group: "Villains",
      badge: "Villain",
      titles: [
        "fantastic four",
        "fantastic four: rise of the silver surfer",
        "the fantastic four: first steps",
        "avengers: doomsday",
        "avengers: secret wars"
      ]
    }
  ];

  let activeCharacterId = "all";
  let hideUnrelated = false;
  let searchQuery = "";

  // -----------------------------------------------------
  // 1. Inject Responsive CSS for Filter Bar & Card Highlighting
  // -----------------------------------------------------
  const styleEl = document.createElement("style");
  styleEl.id = "marvel-character-filter-styles";
  styleEl.textContent = `
    .mcf-wrapper {
      max-width: 1240px;
      margin: 18px auto 26px;
      padding: 0 20px;
      position: relative;
      z-index: 20;
    }

    .mcf-panel {
      background: rgba(16, 16, 21, 0.86);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 16px;
      padding: 16px 18px;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
    }

    .mcf-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }

    .mcf-title-group {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .mcf-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: var(--accent-soft, rgba(230, 36, 41, 0.2));
      border: 1px solid var(--red, #e62429);
      color: #f4f4f6;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .mcf-status {
      font-size: 0.88rem;
      color: #d4d4d8;
      font-weight: 600;
    }

    .mcf-status strong {
      color: #ffffff;
    }

    .mcf-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .mcf-search {
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(10, 10, 14, 0.85);
      color: #f4f4f6;
      font-size: 0.84rem;
      min-width: 190px;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .mcf-search:focus {
      border-color: var(--red, #e62429);
      box-shadow: 0 0 0 3px var(--accent-soft, rgba(230, 36, 41, 0.22));
    }

    .mcf-toggle-hide {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(255, 255, 255, 0.05);
      color: #e4e4e7;
      font-size: 0.8rem;
      font-weight: 700;
      transition: all 0.18s ease;
    }

    .mcf-toggle-hide:hover {
      border-color: var(--red, #e62429);
    }

    .mcf-toggle-hide.active {
      background: var(--red, #e62429);
      border-color: var(--red, #e62429);
      color: #ffffff;
    }

    .mcf-pills {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 4px;
      scrollbar-width: thin;
      scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
    }

    .mcf-pills::-webkit-scrollbar {
      height: 5px;
    }

    .mcf-pills::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.22);
      border-radius: 999px;
    }

    .mcf-pill {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 13px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(26, 26, 32, 0.9);
      color: #e4e4e7;
      font-size: 0.82rem;
      font-weight: 700;
      white-space: nowrap;
      transition: transform 0.16s ease, border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
    }

    .mcf-pill:hover {
      transform: translateY(-1px);
      border-color: var(--red, #e62429);
    }

    .mcf-pill.active {
      background: var(--red, #e62429);
      border-color: var(--red, #e62429);
      color: #ffffff;
      box-shadow: 0 4px 16px var(--accent-glow, rgba(230, 36, 41, 0.45));
    }

    html[data-marvel-theme="symbiote"] .mcf-pill.active,
    html[data-marvel-theme="symbiote"] .mcf-toggle-hide.active {
      color: #09090b !important;
    }

    .mcf-pill-tag {
      font-size: 0.66rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      opacity: 0.78;
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.28);
    }

    /* ---------- Highlight & Dimming States on Page Cards ---------- */
    .mcf-card-match,
    .mcf-card-match[data-mh-reveal="pending"] {
      opacity: 1 !important;
      transform: none !important;
      transition: opacity 0.28s ease, filter 0.28s ease, transform 0.28s ease, box-shadow 0.28s ease !important;
    }

    .mcf-card-match.card,
    .mcf-card-match.xm-card,
    .mcf-card-match.nf-card,
    .mcf-card-match.mt-card,
    .mcf-card-match.em-card,
    .mcf-card-match.film-card,
    .mcf-card-match.trailer-card,
    .tl-row.mcf-card-match .tl-card {
      border-color: var(--red, #e62429) !important;
      box-shadow: 0 0 0 1px var(--red, #e62429), 0 10px 28px var(--accent-glow, rgba(230, 36, 41, 0.42)) !important;
    }

    .tl-row.mcf-card-match .tl-node {
      transform: scale(1.22);
      border-color: var(--red, #e62429) !important;
      box-shadow: 0 0 0 5px var(--accent-soft, rgba(230, 36, 41, 0.25)), 0 0 16px var(--accent-glow, rgba(230, 36, 41, 0.6)) !important;
    }

    .mcf-card-dimmed {
      opacity: 0.22 !important;
      filter: grayscale(0.85) brightness(0.75) !important;
      transition: opacity 0.28s ease, filter 0.28s ease !important;
    }

    .mcf-card-dimmed:hover {
      opacity: 0.65 !important;
      filter: grayscale(0.3) brightness(0.95) !important;
    }

    .mcf-card-hidden {
      display: none !important;
    }

    @media (max-width: 640px) {
      .mcf-wrapper {
        padding: 0 12px;
      }
      .mcf-panel {
        padding: 12px 14px;
      }
      .mcf-search {
        width: 100%;
        min-width: 0;
      }
    }
  `;
  document.head.appendChild(styleEl);

  // -----------------------------------------------------
  // 2. Title Extraction & Matching Helpers
  // -----------------------------------------------------
  function normalizeTitle(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[–—]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function extractCardTitle(el) {
    if (!el) return "";
    if (el.dataset.title) return normalizeTitle(el.dataset.title);

    const heading = el.querySelector(
      "h2, h3, h4, .card-title, .tl-title, .xm-title, .nf-title, .mt-title, .em-title, .film-title, .trailer-title"
    );
    if (heading && heading.textContent.trim()) {
      return normalizeTitle(heading.textContent);
    }

    const img = el.querySelector("img[alt]");
    if (img && img.alt.trim()) {
      const altNorm = normalizeTitle(img.alt);
      if (altNorm && !/^season\s*\d+$/i.test(altNorm)) {
        return altNorm;
      }
    }

    // If this is a season poster card inside a series section/block, inherit the parent series title
    if (el.classList && el.classList.contains("nf-season-poster-card")) {
      const parentBlock = el.closest("section, article, .nf-series-block, .nf-show, .series-section, [data-series]");
      if (parentBlock) {
        if (parentBlock.dataset.series) return normalizeTitle(parentBlock.dataset.series);
        const parentHeading = parentBlock.querySelector("h1, h2, h3, h4, .nf-series-title");
        if (parentHeading && parentHeading.textContent.trim()) {
          return normalizeTitle(parentHeading.textContent);
        }
      }
    }

    return normalizeTitle(el.textContent.slice(0, 120));
  }

  function cardMatchesCharacter(cardTitle, charObj) {
    if (!charObj || charObj.id === "all") return true;
    if (!cardTitle) return false;

    const cleanedCard = cardTitle.replace(/^marvel's\s+/i, "").replace(/^the\s+/i, "").trim();

    return charObj.titles.some(target => {
      const normTarget = normalizeTitle(target);
      const cleanedTarget = normTarget.replace(/^marvel's\s+/i, "").replace(/^the\s+/i, "").trim();

      const candidates = [cardTitle, cleanedCard].filter(Boolean);
      const targets = [normTarget, cleanedTarget].filter(Boolean);

      for (const cTitle of candidates) {
        for (const t of targets) {
          if (cTitle === t) return true;
          if (cTitle.startsWith(t + " (")) return true;
          if (cTitle.startsWith(t + ":")) return true;
          if (cTitle.startsWith(t + " -")) return true;
          if (cTitle.startsWith(t + " season")) return true;
          if (cTitle.startsWith(t + " s0") || cTitle.startsWith(t + " s1") || cTitle.startsWith(t + " s2") || cTitle.startsWith(t + " s3")) return true;
          if (t === "x2" && cTitle.startsWith("x2")) return true;
        }
      }
      return false;
    });
  }

  // -----------------------------------------------------
  // 3. Apply Highlighting & Dimming to All Cards on Page
  // -----------------------------------------------------
  function applyCharacterFilter() {
    const charObj = CHARACTERS.find(c => c.id === activeCharacterId) || CHARACTERS[0];
    const cards = document.querySelectorAll(CARD_QUERY);
    let matchCount = 0;

    cards.forEach(card => {
      // Avoid double-processing nested cards (e.g. .tl-card inside .tl-row)
      if (card.classList.contains("tl-card") && card.closest(".tl-row")) return;

      if (charObj.id === "all") {
        card.classList.remove("mcf-card-match", "mcf-card-dimmed", "mcf-card-hidden");
        matchCount++;
        return;
      }

      const title = extractCardTitle(card);
      const isMatch = cardMatchesCharacter(title, charObj);

      if (isMatch) {
        matchCount++;
        card.classList.add("mcf-card-match");
        card.classList.remove("mcf-card-dimmed", "mcf-card-hidden");
      } else {
        card.classList.remove("mcf-card-match");
        if (hideUnrelated) {
          card.classList.add("mcf-card-hidden");
          card.classList.remove("mcf-card-dimmed");
        } else {
          card.classList.add("mcf-card-dimmed");
          card.classList.remove("mcf-card-hidden");
        }
      }
    });

    const statusEl = document.getElementById("mcf-status-text");
    if (statusEl) {
      if (charObj.id === "all") {
        statusEl.innerHTML = `Showing <strong>all ${cards.length}</strong> titles — pick a hero or team to trace their journey`;
      } else {
        statusEl.innerHTML = `<strong>${charObj.name}</strong> appears in <strong>${matchCount}</strong> ${matchCount === 1 ? "title" : "titles"} on this page`;
      }
    }

    document.querySelectorAll(".mcf-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.charId === activeCharacterId);
    });

    const hideBtn = document.getElementById("mcf-hide-btn");
    if (hideBtn) {
      hideBtn.classList.toggle("active", hideUnrelated);
      hideBtn.setAttribute("aria-pressed", String(hideUnrelated));
    }
  }

  // -----------------------------------------------------
  // 4. Render Searchable Character & Faction Bar
  // -----------------------------------------------------
  function renderPills() {
    const container = document.getElementById("mcf-pills-container");
    if (!container) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = CHARACTERS.filter(c => {
      if (c.id === "all") return true;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.badge.toLowerCase().includes(q)
      );
    });

    container.innerHTML = filtered
      .map(
        c => `
        <button
          type="button"
          class="mcf-pill${c.id === activeCharacterId ? " active" : ""}"
          data-char-id="${c.id}"
        >
          <span>${c.name}</span>
          ${c.id !== "all" ? `<span class="mcf-pill-tag">${c.badge}</span>` : ""}
        </button>
      `
      )
      .join("");
  }

  function mountFilterBar() {
    if (document.getElementById("marvel-character-filter")) return;

    // Only mount on pages that actually display title/timeline cards
    const hasCards = document.querySelector(CARD_QUERY);
    if (!hasCards) return;

    const wrapper = document.createElement("section");
    wrapper.id = "marvel-character-filter";
    wrapper.className = "mcf-wrapper";
    wrapper.setAttribute("aria-label", "Character and Faction Connection Filter");

    wrapper.innerHTML = `
      <div class="mcf-panel">
        <div class="mcf-header">
          <div class="mcf-title-group">
            <span class="mcf-eyebrow">&#9733; Character Journey Spotlight</span>
            <span class="mcf-status" id="mcf-status-text"></span>
          </div>
          <div class="mcf-actions">
            <input
              type="search"
              id="mcf-search-input"
              class="mcf-search"
              placeholder="Find hero or team (e.g. Loki, Jane)..."
              aria-label="Filter character buttons"
            />
            <button
              type="button"
              id="mcf-hide-btn"
              class="mcf-toggle-hide"
              aria-pressed="false"
              title="Hide non-matching titles instead of dimming them"
            >
              Hide Unrelated
            </button>
          </div>
        </div>
        <div class="mcf-pills" id="mcf-pills-container"></div>
      </div>
    `;

    // Insert right after the hero or controls bar, or right before the main content/grid
    const anchor =
      document.querySelector(".tl-controls, .xm-controls, .em-controls, .controls, .saga-tabs, .tl-hero, .xm-hero, .nf-hero, .em-hero, header") ||
      document.body.firstElementChild;

    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(wrapper, anchor.nextSibling);
    } else {
      document.body.prepend(wrapper);
    }

    renderPills();
    applyCharacterFilter();

    document.getElementById("mcf-pills-container").addEventListener("click", e => {
      const btn = e.target.closest(".mcf-pill");
      if (!btn) return;
      const chosenId = btn.dataset.charId;
      // Clicking the active character again toggles back to "All Titles"
      activeCharacterId = activeCharacterId === chosenId ? "all" : chosenId;
      applyCharacterFilter();
    });

    document.getElementById("mcf-search-input").addEventListener("input", e => {
      searchQuery = e.target.value;
      renderPills();
    });

    document.getElementById("mcf-hide-btn").addEventListener("click", () => {
      hideUnrelated = !hideUnrelated;
      applyCharacterFilter();
    });

    // Re-apply active character filter whenever tabs or dynamic grids re-render
    if (typeof MutationObserver !== "undefined") {
      let debounceTimer = null;
      const observer = new MutationObserver(() => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          applyCharacterFilter();
        }, 60);
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFilterBar);
  } else {
    mountFilterBar();
  }
})();
