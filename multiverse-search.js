// =====================================================
//  MULTIVERSE-SEARCH.JS — Global Spotlight Command Palette
//  Self-contained cross-page search engine for Marvel Hub.
//  Include right before </body> on every HTML page:
//    <script src="multiverse-search.js"></script>
//
//  What it does:
//  - Opens via Ctrl+K (Windows/Linux), Cmd+K (Mac), "/" key,
//    or clicking the floating bottom-right Search trigger pill.
//  - Searches across ALL Marvel Hub pages (MCU Sagas, Timeline,
//    X-Men Universe, Marvel Netflix, Marvel Television,
//    Expanded Marvel, Films Before Doomsday, Trailers) by
//    title, character, team, phase, year, or keyword.
//  - Jumping to a result navigates straight to that page and
//    automatically scrolls to & spotlights the matching card!
// =====================================================

(function () {
  if (window.__marvelMultiverseSearchInitialized) return;
  window.__marvelMultiverseSearchInitialized = true;

  // Cross-page catalog covering your Marvel Hub pages
  const CATALOG = [
    // --- Hub Pages & Quick Destinations ---
    {
      title: "Home — Marvel Hub Portal",
      page: "index.html",
      section: "Hub Portal",
      type: "Page",
      year: "Hub",
      keywords: "home landing countdown hub portal menu"
    },
    {
      title: "MCU Sagas — Infinity & Multiverse Saga",
      page: "mcu.html",
      section: "MCU Sagas",
      type: "Page",
      year: "2008–2027",
      keywords: "phase 1 phase 2 phase 3 phase 4 phase 5 phase 6 infinity saga multiverse saga"
    },
    {
      title: "MCU Chronological Timeline (Yggdrasil)",
      page: "timeline.html",
      section: "Timeline",
      type: "Page",
      year: "Order",
      keywords: "chronological order timeline yggdrasil sacred timeline"
    },
    {
      title: "Films & Series to Watch Before Doomsday",
      page: "films-before-doomsday.html",
      section: "Doomsday Prep",
      type: "Page",
      year: "2026",
      keywords: "essential watch guide prep before avengers doomsday"
    },
    {
      title: "Trailers & Teasers Vault",
      page: "trailers.html",
      section: "Trailers",
      type: "Page",
      year: "Videos",
      keywords: "trailers teasers videos previews doomsday"
    },
    {
      title: "X-Men Universe & Mutant Saga",
      page: "xmen-universe.html",
      section: "X-Men",
      type: "Page",
      year: "2000–2026",
      keywords: "x-men fox mutants wolverine deadpool magneto professor x"
    },
    {
      title: "Marvel Netflix — Defenders Saga",
      page: "marvel-netflix.html",
      section: "Defenders",
      type: "Page",
      year: "2015–2019",
      keywords: "netflix daredevil jessica jones luke cage iron fist defenders punisher"
    },
    {
      title: "Marvel Television Legacy",
      page: "marvel-television.html",
      section: "Marvel TV",
      type: "Page",
      year: "2013–2020",
      keywords: "agents of shield agent carter runaways cloak dagger inhumans"
    },
    {
      title: "Expanded Marvel Multiverse (Sony & Legacy)",
      page: "expanded-marvel.html",
      section: "Expanded",
      type: "Page",
      year: "Multiverse",
      keywords: "sony spider-verse venom tobey maguire andrew garfield blade ghost rider fantastic four"
    },

    // --- Phase 1, 2, 3 (Infinity Saga) ---
    {
      title: "Iron Man",
      page: "mcu.html",
      section: "Phase 1 · Infinity Saga",
      type: "Movie",
      year: "2008",
      keywords: "tony stark robert downey jr obadiah stane pepper potts nick fury"
    },
    {
      title: "The Incredible Hulk",
      page: "mcu.html",
      section: "Phase 1 · Infinity Saga",
      type: "Movie",
      year: "2008",
      keywords: "bruce banner edward norton abomination thunderbolt ross"
    },
    {
      title: "Iron Man 2",
      page: "mcu.html",
      section: "Phase 1 · Infinity Saga",
      type: "Movie",
      year: "2010",
      keywords: "tony stark black widow natasha romanoff war machine rhodey whiplash"
    },
    {
      title: "Thor",
      page: "mcu.html",
      section: "Phase 1 · Infinity Saga",
      type: "Movie",
      year: "2011",
      keywords: "thor odinson loki jane foster asgard odin heimdall"
    },
    {
      title: "Captain America: The First Avenger",
      page: "timeline.html",
      section: "Phase 1 · Infinity Saga",
      type: "Movie",
      year: "2011",
      keywords: "steve rogers peggy carter bucky barnes red skull hydra tesseract"
    },
    {
      title: "The Avengers",
      page: "mcu.html",
      section: "Phase 1 · Infinity Saga",
      type: "Movie",
      year: "2012",
      keywords: "iron man captain america thor hulk black widow hawkeye loki thanos battle of new york"
    },
    {
      title: "Iron Man 3",
      page: "mcu.html",
      section: "Phase 2 · Infinity Saga",
      type: "Movie",
      year: "2013",
      keywords: "tony stark mandarin aldrich killian pepper potts"
    },
    {
      title: "Thor: The Dark World",
      page: "mcu.html",
      section: "Phase 2 · Infinity Saga",
      type: "Movie",
      year: "2013",
      keywords: "thor loki jane foster malekith aether reality stone"
    },
    {
      title: "Captain America: The Winter Soldier",
      page: "mcu.html",
      section: "Phase 2 · Infinity Saga",
      type: "Movie",
      year: "2014",
      keywords: "steve rogers bucky barnes natasha romanoff sam wilson falcon nick fury hydra shield"
    },
    {
      title: "Guardians of the Galaxy",
      page: "mcu.html",
      section: "Phase 2 · Infinity Saga",
      type: "Movie",
      year: "2014",
      keywords: "star-lord peter quill gamora drax rocket groot ronan thanos power stone"
    },
    {
      title: "Avengers: Age of Ultron",
      page: "mcu.html",
      section: "Phase 2 · Infinity Saga",
      type: "Movie",
      year: "2015",
      keywords: "ultron vision wanda maximoff scarlet witch pietro quicksilver sokovia"
    },
    {
      title: "Ant-Man",
      page: "mcu.html",
      section: "Phase 2 · Infinity Saga",
      type: "Movie",
      year: "2015",
      keywords: "scott lang hank pym hope van dyne yellowjacket"
    },
    {
      title: "Captain America: Civil War",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2016",
      keywords: "steve rogers tony stark bucky spider-man black panther tchalla zemo sokovia accords"
    },
    {
      title: "Doctor Strange",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2016",
      keywords: "stephen strange ancient one wong dormammu time stone kamar-taj"
    },
    {
      title: "Guardians of the Galaxy Vol. 2",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2017",
      keywords: "ego peter quill nebula yondu mantis baby groot"
    },
    {
      title: "Spider-Man: Homecoming",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2017",
      keywords: "peter parker tony stark vulture adrian toomes ned mj"
    },
    {
      title: "Thor: Ragnarok",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2017",
      keywords: "thor loki hulk hela valkyrie grandmaster sakaar"
    },
    {
      title: "Black Panther",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2018",
      keywords: "tchalla killmonger shuri okoye nakia wakanda vibranium"
    },
    {
      title: "Avengers: Infinity War",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2018",
      keywords: "thanos infinity stones snap blip iron man thor strange guardians"
    },
    {
      title: "Ant-Man and the Wasp",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2018",
      keywords: "scott lang hope van dyne ghost quantum realm"
    },
    {
      title: "Captain Marvel",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2019",
      keywords: "carol danvers nick fury skrulls talos kree goose"
    },
    {
      title: "Avengers: Endgame",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2019",
      keywords: "time heist portals iron man captain america thor hulk black widow hawkeye thanos"
    },
    {
      title: "Spider-Man: Far From Home",
      page: "mcu.html",
      section: "Phase 3 · Infinity Saga",
      type: "Movie",
      year: "2019",
      keywords: "peter parker mysterio quentin beck nick fury europe"
    },

    // --- Phase 4, 5, 6 (Multiverse Saga) ---
    {
      title: "WandaVision",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Series",
      year: "2021",
      keywords: "wanda maximoff scarlet witch vision agatha harkness monica rambeau westview"
    },
    {
      title: "The Falcon and the Winter Soldier",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Series",
      year: "2021",
      keywords: "sam wilson bucky barnes john walker us agent zemo"
    },
    {
      title: "Loki (Seasons 1 & 2)",
      page: "timeline.html",
      section: "Phase 4–5 · Multiverse Saga",
      type: "Series",
      year: "2021–2023",
      keywords: "loki sylvie mobius tva he who remains god of stories yggdrasil"
    },
    {
      title: "Black Widow",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Movie",
      year: "2021",
      keywords: "natasha romanoff yelena belova red guardian taskmaster"
    },
    {
      title: "Shang-Chi and the Legend of the Ten Rings",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Movie",
      year: "2021",
      keywords: "shang-chi wenwu mandarin katy xialing ten rings"
    },
    {
      title: "Eternals",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Movie",
      year: "2021",
      keywords: "ikaris sersi thena makkari druig celestials arishem tiamut"
    },
    {
      title: "Spider-Man: No Way Home",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Movie",
      year: "2021",
      keywords: "peter parker tobey maguire andrew garfield green goblin doc ock doctor strange daredevil"
    },
    {
      title: "Doctor Strange in the Multiverse of Madness",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Movie",
      year: "2022",
      keywords: "stephen strange wanda maximoff scarlet witch america chavez illuminati reed richards"
    },
    {
      title: "Thor: Love and Thunder",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Movie",
      year: "2022",
      keywords: "thor jane foster mighty thor gorr the god butcher valkyrie"
    },
    {
      title: "Black Panther: Wakanda Forever",
      page: "mcu.html",
      section: "Phase 4 · Multiverse Saga",
      type: "Movie",
      year: "2022",
      keywords: "shuri namor talokan ironheart riri williams wakanda"
    },
    {
      title: "Ant-Man and the Wasp: Quantumania",
      page: "mcu.html",
      section: "Phase 5 · Multiverse Saga",
      type: "Movie",
      year: "2023",
      keywords: "scott lang kang the conqueror cassie modok quantum realm"
    },
    {
      title: "Guardians of the Galaxy Vol. 3",
      page: "mcu.html",
      section: "Phase 5 · Multiverse Saga",
      type: "Movie",
      year: "2023",
      keywords: "rocket peter quill gamora adam warlock high evolutionary"
    },
    {
      title: "The Marvels",
      page: "mcu.html",
      section: "Phase 5 · Multiverse Saga",
      type: "Movie",
      year: "2023",
      keywords: "carol danvers kamala khan ms marvel monica rambeau beast x-men"
    },
    {
      title: "Deadpool & Wolverine",
      page: "mcu.html",
      section: "Phase 5 · Multiverse Saga",
      type: "Movie",
      year: "2024",
      keywords: "deadpool wade wilson wolverine logan cassandra nova tva void x-23 blade gambit"
    },
    {
      title: "Agatha All Along",
      page: "mcu.html",
      section: "Phase 5 · Multiverse Saga",
      type: "Series",
      year: "2024",
      keywords: "agatha harkness billy maximoff wiccan witches road"
    },
    {
      title: "Captain America: Brave New World",
      page: "mcu.html",
      section: "Phase 5 · Multiverse Saga",
      type: "Movie",
      year: "2025",
      keywords: "sam wilson red hulk thunderbolt ross leader joaquin torres adamantium"
    },
    {
      title: "Daredevil: Born Again",
      page: "mcu.html",
      section: "Phase 5–6 · Multiverse Saga",
      type: "Series",
      year: "2025–2026",
      keywords: "matt murdock daredevil kingpin wilson fisk punisher frank castle karen foggy"
    },
    {
      title: "Thunderbolts*",
      page: "mcu.html",
      section: "Phase 5 · Multiverse Saga",
      type: "Movie",
      year: "2025",
      keywords: "yelena belova bucky barnes sentry bob red guardian ghost us agent new avengers"
    },
    {
      title: "The Fantastic Four: First Steps",
      page: "mcu.html",
      section: "Phase 6 · Multiverse Saga",
      type: "Movie",
      year: "2025",
      keywords: "reed richards sue storm johnny storm ben grimm galactus silver surfer"
    },
    {
      title: "Eyes of Wakanda",
      page: "timeline.html",
      section: "Phase 6 · Timeline Start",
      type: "Series",
      year: "2025",
      keywords: "wakanda hatut zeraze ancient history"
    },
    {
      title: "Wonder Man",
      page: "mcu.html",
      section: "Phase 6 · Multiverse Saga",
      type: "Series",
      year: "2026",
      keywords: "simon williams trevor slattery"
    },
    {
      title: "Spider-Man: Brand New Day",
      page: "mcu.html",
      section: "Phase 6 · Multiverse Saga",
      type: "Movie",
      year: "2026",
      keywords: "peter parker spider-man tom holland phase 6"
    },
    {
      title: "VisionQuest",
      page: "mcu.html",
      section: "Phase 6 · Multiverse Saga",
      type: "Series",
      year: "2026",
      keywords: "white vision ultron paul bettany"
    },
    {
      title: "Avengers: Doomsday",
      page: "films-before-doomsday.html",
      section: "Phase 6 · Multiverse Saga",
      type: "Movie",
      year: "2026",
      keywords: "doctor doom victor von doom robert downey jr russo brothers x-men fantastic four avengers"
    },
    {
      title: "Avengers: Secret Wars",
      page: "mcu.html",
      section: "Phase 6 · Multiverse Saga",
      type: "Movie",
      year: "2027",
      keywords: "battleworld doctor doom multiverse saga finale"
    },

    // --- X-Men, Netflix & Television Highlights ---
    {
      title: "X-Men (2000)",
      page: "xmen-universe.html",
      section: "X-Men Universe",
      type: "Movie",
      year: "2000",
      keywords: "wolverine rogue professor x magneto cyclops storm jean grey"
    },
    {
      title: "X2: X-Men United",
      page: "xmen-universe.html",
      section: "X-Men Universe",
      type: "Movie",
      year: "2003",
      keywords: "nightcrawler stryker weapon x wolverine magneto"
    },
    {
      title: "X-Men: First Class",
      page: "xmen-universe.html",
      section: "X-Men Universe",
      type: "Movie",
      year: "2011",
      keywords: "charles xavier erik lehnsherr mystique beast sebastian shaw"
    },
    {
      title: "X-Men: Days of Future Past",
      page: "xmen-universe.html",
      section: "X-Men Universe",
      type: "Movie",
      year: "2014",
      keywords: "sentinels time travel wolverine quicksilver magneto"
    },
    {
      title: "Logan",
      page: "xmen-universe.html",
      section: "X-Men Universe",
      type: "Movie",
      year: "2017",
      keywords: "wolverine laura x-23 professor x"
    },
    {
      title: "X-Men '97",
      page: "xmen-universe.html",
      section: "X-Men Universe",
      type: "Series",
      year: "2024",
      keywords: "animated cyclops jean grey gambit rogue magneto"
    },
    {
      title: "Daredevil (Netflix)",
      page: "marvel-netflix.html",
      section: "Marvel Netflix",
      type: "Series",
      year: "2015–2018",
      keywords: "matt murdock wilson fisk kingpin elektra bullseye punisher"
    },
    {
      title: "Jessica Jones",
      page: "marvel-netflix.html",
      section: "Marvel Netflix",
      type: "Series",
      year: "2015–2019",
      keywords: "jessica jones kilgrave luke cage trish walker"
    },
    {
      title: "Luke Cage",
      page: "marvel-netflix.html",
      section: "Marvel Netflix",
      type: "Series",
      year: "2016–2018",
      keywords: "carl lucas harlem cottonmouth misty knight"
    },
    {
      title: "Iron Fist",
      page: "marvel-netflix.html",
      section: "Marvel Netflix",
      type: "Series",
      year: "2017–2018",
      keywords: "danny rand kun lun colleen wing"
    },
    {
      title: "The Defenders",
      page: "marvel-netflix.html",
      section: "Marvel Netflix",
      type: "Series",
      year: "2017",
      keywords: "daredevil jessica jones luke cage iron fist the hand"
    },
    {
      title: "The Punisher",
      page: "marvel-netflix.html",
      section: "Marvel Netflix",
      type: "Series",
      year: "2017–2019",
      keywords: "frank castle jon bernthal billy russo micro"
    },
    {
      title: "Agents of S.H.I.E.L.D.",
      page: "marvel-television.html",
      section: "Marvel Television",
      type: "Series",
      year: "2013–2020",
      keywords: "phil coulson daisy johnson quake fitz simmons may ghost rider"
    },
    {
      title: "Agent Carter",
      page: "marvel-television.html",
      section: "Marvel Television",
      type: "Series",
      year: "2015–2016",
      keywords: "peggy carter edwin jarvis howard stark ssr"
    },
    {
      title: "Runaways",
      page: "marvel-television.html",
      section: "Marvel Television",
      type: "Series",
      year: "2017–2019",
      keywords: "nico minoru karolina dean pride"
    }
  ];

  // Also index any cards currently rendered in the live DOM so custom/new cards are always searchable
  function getCombinedIndex() {
    const map = new Map();
    CATALOG.forEach(item => {
      map.set(item.title.toLowerCase(), { ...item });
    });

    const currentPage =
      (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

    const selectors =
      ".tl-row, .card, .xm-card, .nf-card, .nf-season-poster-card, .mt-card, .em-card, .film-card, .trailer-card";
    document.querySelectorAll(selectors).forEach(el => {
      const heading = el.querySelector(
        "h2, h3, h4, .card-title, .tl-title, .xm-title, .nf-title, .mt-title, .em-title, .film-title, .trailer-title"
      );
      const rawTitle = (el.dataset.title || (heading && heading.textContent) || "").trim();
      if (!rawTitle || rawTitle.length < 2) return;
      const key = rawTitle.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          title: rawTitle,
          page: currentPage,
          section: "This Page",
          type: "Title",
          year: "",
          keywords: el.textContent.slice(0, 180).toLowerCase()
        });
      }
    });

    return Array.from(map.values());
  }

  // -----------------------------------------------------
  // 1. Inject Spotlight Modal & Trigger Styles
  // -----------------------------------------------------
  const styleEl = document.createElement("style");
  styleEl.id = "marvel-multiverse-search-styles";
  styleEl.textContent = `
    .mms-trigger {
      position: fixed;
      right: 20px;
      bottom: 76px;
      z-index: 95;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(16, 16, 22, 0.9);
      color: #f4f4f6;
      font-size: 0.84rem;
      font-weight: 700;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
      transition: transform 0.18s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .mms-trigger:hover {
      transform: translateY(-2px);
      border-color: var(--red, #e62429);
      box-shadow: 0 10px 28px var(--accent-glow, rgba(230, 36, 41, 0.45));
    }

    .mms-kbd {
      font-size: 0.72rem;
      padding: 2px 6px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #d4d4d8;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }

    .mms-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      align-items: flex-start;
      justify-content: center;
      padding: 8vh 16px 24px;
      background: rgba(5, 5, 8, 0.78);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }

    .mms-backdrop.open {
      display: flex;
      animation: mmsFadeIn 0.16s ease-out;
    }

    @keyframes mmsFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .mms-modal {
      width: 100%;
      max-width: 660px;
      border-radius: 18px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: #121218;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.8), 0 0 0 1px var(--accent-soft, rgba(230, 36, 41, 0.25));
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .mms-input-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 18px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .mms-search-icon {
      color: var(--red, #e62429);
      font-size: 1.15rem;
      flex-shrink: 0;
    }

    .mms-input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #ffffff;
      font-size: 1.02rem;
      font-weight: 500;
    }

    .mms-input::placeholder {
      color: #71717a;
    }

    .mms-close-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #d4d4d8;
      border-radius: 8px;
      padding: 4px 9px;
      font-size: 0.75rem;
      font-weight: 700;
    }

    .mms-chips {
      display: flex;
      gap: 6px;
      padding: 10px 18px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      overflow-x: auto;
    }

    .mms-chip {
      flex-shrink: 0;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.04);
      color: #d4d4d8;
      font-size: 0.75rem;
      font-weight: 600;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .mms-chip:hover {
      border-color: var(--red, #e62429);
      background: var(--accent-soft, rgba(230, 36, 41, 0.18));
      color: #ffffff;
    }

    .mms-results {
      max-height: 52vh;
      overflow-y: auto;
      padding: 8px;
    }

    .mms-item {
      width: 100%;
      text-align: left;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1px solid transparent;
      background: transparent;
      color: #f4f4f6;
      transition: background 0.12s ease, border-color 0.12s ease;
    }

    .mms-item:hover,
    .mms-item.selected {
      background: rgba(255, 255, 255, 0.07);
      border-color: var(--red, #e62429);
    }

    .mms-item-main {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }

    .mms-item-title {
      font-size: 0.95rem;
      font-weight: 700;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mms-item-sub {
      font-size: 0.78rem;
      color: #a1a1aa;
    }

    .mms-item-badges {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .mms-badge {
      font-size: 0.7rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 3px 8px;
      border-radius: 999px;
      background: var(--accent-soft, rgba(230, 36, 41, 0.2));
      border: 1px solid var(--red, #e62429);
      color: #f4f4f6;
    }

    .mms-year {
      font-size: 0.76rem;
      color: #a1a1aa;
      font-weight: 600;
    }

    .mms-empty {
      padding: 32px 16px;
      text-align: center;
      color: #a1a1aa;
      font-size: 0.9rem;
    }

    .mms-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 9px 18px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.74rem;
      color: #71717a;
      background: rgba(0, 0, 0, 0.25);
    }

    /* Spotlight pulse when jumping to a card */
    .mms-jump-highlight {
      outline: 2px solid var(--red, #e62429) !important;
      box-shadow: 0 0 0 6px var(--accent-soft, rgba(230, 36, 41, 0.3)), 0 14px 36px var(--accent-glow, rgba(230, 36, 41, 0.65)) !important;
      transition: box-shadow 0.3s ease, outline 0.3s ease !important;
    }

    @media (max-width: 600px) {
      .mms-trigger {
        right: 14px;
        bottom: 70px;
        padding: 9px 12px;
      }
      .mms-kbd {
        display: none;
      }
    }
  `;
  document.head.appendChild(styleEl);

  // -----------------------------------------------------
  // 2. Spotlight Highlight Handler on Target Page Load
  // -----------------------------------------------------
  function highlightTargetFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const targetTitle = params.get("mh_find");
    if (!targetTitle) return;

    const normTarget = targetTitle.toLowerCase().trim();
    const selectors =
      ".tl-row, .card, .xm-card, .nf-card, .nf-season-poster-card, .mt-card, .em-card, .film-card, .trailer-card";

    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      const cards = Array.from(document.querySelectorAll(selectors));
      const match = cards.find(el => {
        const heading = el.querySelector(
          "h2, h3, h4, .card-title, .tl-title, .xm-title, .nf-title, .mt-title, .em-title, .film-title, .trailer-title"
        );
        const text = (el.dataset.title || (heading && heading.textContent) || el.textContent.slice(0, 100))
          .toLowerCase()
          .trim();
        return text === normTarget || text.includes(normTarget) || normTarget.includes(text);
      });

      if (match) {
        clearInterval(interval);
        match.scrollIntoView({ behavior: "smooth", block: "center" });
        match.classList.add("mms-jump-highlight");
        setTimeout(() => match.classList.remove("mms-jump-highlight"), 3200);
      } else if (attempts >= 20) {
        clearInterval(interval);
      }
    }, 150);
  }

  // -----------------------------------------------------
  // 3. Build Modal UI, Keyboard Navigation & Search Logic
  // -----------------------------------------------------
  let selectedIndex = 0;
  let currentResults = [];

  function navigateToItem(item) {
    if (!item) return;
    const currentPage =
      (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

    if (item.type === "Page") {
      window.location.href = item.page;
      return;
    }

    const encoded = encodeURIComponent(item.title);
    if (currentPage === item.page.toLowerCase()) {
      closePalette();
      const url = new URL(window.location.href);
      url.searchParams.set("mh_find", item.title);
      window.history.replaceState({}, "", url.toString());
      highlightTargetFromUrl();
    } else {
      window.location.href = `${item.page}?mh_find=${encoded}`;
    }
  }

  function renderResults(query) {
    const listEl = document.getElementById("mms-results-list");
    if (!listEl) return;

    const q = (query || "").trim().toLowerCase();
    const allItems = getCombinedIndex();

    if (!q) {
      // Show curated quick jumps when query is empty
      currentResults = allItems.slice(0, 12);
    } else {
      const tokens = q.split(/\s+/);
      currentResults = allItems
        .map(item => {
          const hay = `${item.title} ${item.section} ${item.type} ${item.year} ${item.keywords}`.toLowerCase();
          const allMatch = tokens.every(tok => hay.includes(tok));
          if (!allMatch) return null;
          let score = 0;
          if (item.title.toLowerCase() === q) score += 100;
          else if (item.title.toLowerCase().startsWith(q)) score += 60;
          else if (item.title.toLowerCase().includes(q)) score += 35;
          else score += 15;
          return { item, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score)
        .slice(0, 20)
        .map(entry => entry.item);
    }

    selectedIndex = 0;

    if (!currentResults.length) {
      listEl.innerHTML = `<div class="mms-empty">No matching titles, characters, or phases found for "<strong>${query.replace(/</g, "&lt;")}</strong>".</div>`;
      return;
    }

    listEl.innerHTML = currentResults
      .map(
        (item, idx) => `
        <button type="button" class="mms-item${idx === 0 ? " selected" : ""}" data-idx="${idx}">
          <div class="mms-item-main">
            <span class="mms-item-title">${item.title}</span>
            <span class="mms-item-sub">${item.section} &bull; ${item.page}</span>
          </div>
          <div class="mms-item-badges">
            ${item.year ? `<span class="mms-year">${item.year}</span>` : ""}
            <span class="mms-badge">${item.type}</span>
          </div>
        </button>
      `
      )
      .join("");
  }

  function updateSelectionHighlight() {
    const items = document.querySelectorAll("#mms-results-list .mms-item");
    items.forEach((el, idx) => {
      el.classList.toggle("selected", idx === selectedIndex);
      if (idx === selectedIndex) {
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function openPalette(presetQuery = "") {
    const backdrop = document.getElementById("mms-backdrop");
    const input = document.getElementById("mms-search-input");
    if (!backdrop || !input) return;

    backdrop.classList.add("open");
    input.value = presetQuery;
    renderResults(presetQuery);
    setTimeout(() => input.focus(), 10);
  }

  function closePalette() {
    const backdrop = document.getElementById("mms-backdrop");
    if (backdrop) backdrop.classList.remove("open");
  }

  function initMultiverseSearch() {
    if (document.getElementById("mms-backdrop")) return;

    const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
    const shortcutLabel = isMac ? "⌘K" : "Ctrl+K";

    // Floating Search Trigger Pill
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "mms-trigger";
    trigger.setAttribute("aria-label", "Open Multiverse Search");
    trigger.innerHTML = `
      <span>&#128269; Search</span>
      <span class="mms-kbd">${shortcutLabel}</span>
    `;
    trigger.addEventListener("click", () => openPalette(""));
    document.body.appendChild(trigger);

    // Command Palette Modal
    const backdrop = document.createElement("div");
    backdrop.id = "mms-backdrop";
    backdrop.className = "mms-backdrop";
    backdrop.innerHTML = `
      <div class="mms-modal" role="dialog" aria-modal="true" aria-label="Multiverse Search">
        <div class="mms-input-row">
          <span class="mms-search-icon">&#128269;</span>
          <input
            type="text"
            id="mms-search-input"
            class="mms-input"
            placeholder="Search movies, series, characters, or phases (e.g. Doctor Doom, Daredevil, Phase 6)..."
            autocomplete="off"
          />
          <button type="button" id="mms-close-btn" class="mms-close-btn">ESC</button>
        </div>
        <div class="mms-chips" id="mms-quick-chips">
          <button type="button" class="mms-chip" data-q="Doomsday">Avengers: Doomsday</button>
          <button type="button" class="mms-chip" data-q="Phase 6">Phase 6</button>
          <button type="button" class="mms-chip" data-q="X-Men">X-Men</button>
          <button type="button" class="mms-chip" data-q="Daredevil">Daredevil</button>
          <button type="button" class="mms-chip" data-q="Spider-Man">Spider-Man</button>
          <button type="button" class="mms-chip" data-q="Fantastic Four">Fantastic Four</button>
          <button type="button" class="mms-chip" data-q="Loki">Loki</button>
        </div>
        <div class="mms-results" id="mms-results-list"></div>
        <div class="mms-footer">
          <span>&uarr;&darr; Navigate &bull; Enter to Jump</span>
          <span>Multiverse Command Palette</span>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const input = document.getElementById("mms-search-input");
    const closeBtn = document.getElementById("mms-close-btn");
    const resultsList = document.getElementById("mms-results-list");
    const chipsBar = document.getElementById("mms-quick-chips");

    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) closePalette();
    });
    closeBtn.addEventListener("click", closePalette);

    input.addEventListener("input", e => renderResults(e.target.value));

    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentResults.length) {
          selectedIndex = (selectedIndex + 1) % currentResults.length;
          updateSelectionHighlight();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentResults.length) {
          selectedIndex = (selectedIndex - 1 + currentResults.length) % currentResults.length;
          updateSelectionHighlight();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (currentResults[selectedIndex]) {
          navigateToItem(currentResults[selectedIndex]);
        }
      } else if (e.key === "Escape") {
        closePalette();
      }
    });

    resultsList.addEventListener("click", e => {
      const btn = e.target.closest(".mms-item");
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      if (currentResults[idx]) navigateToItem(currentResults[idx]);
    });

    chipsBar.addEventListener("click", e => {
      const chip = e.target.closest(".mms-chip");
      if (!chip) return;
      const q = chip.dataset.q || "";
      input.value = q;
      renderResults(q);
      input.focus();
    });

    // Global Ctrl+K / Cmd+K / "/" shortcut
    document.addEventListener("keydown", e => {
      const isK = e.key && e.key.toLowerCase() === "k";
      if ((e.ctrlKey || e.metaKey) && isK) {
        e.preventDefault();
        if (backdrop.classList.contains("open")) closePalette();
        else openPalette("");
        return;
      }

      // Press "/" when not typing in an input/textarea
      const tag = (e.target && e.target.tagName) || "";
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || e.target.isContentEditable;
      if (!isTyping && e.key === "/" && !backdrop.classList.contains("open")) {
        e.preventDefault();
        openPalette("");
      }
    });

    highlightTargetFromUrl();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMultiverseSearch);
  } else {
    initMultiverseSearch();
  }
})();
