// =====================================================
//  SCRIPT.JS - Renders catalog, sagas, filters, progress,
//  episode-level checkboxes & partial progress, and modal
// =====================================================

(function () {
  const STORAGE_KEY = "marvelHubWatchedTitles";
  const EPISODE_STORAGE_KEY = "marvelHubWatchedEpisodes";

  const SAGAS = [
    {
      id: "infinity",
      name: "The Infinity Saga",
      subtitle: "Phases 1 – 3 • From Iron Man to Spider-Man: Far From Home",
      phases: [1, 2, 3]
    },
    {
      id: "multiverse",
      name: "The Multiverse Saga",
      subtitle: "Phases 4 – 6 • Movies, Series, Television Specials & Shorts",
      phases: [4, 5, 6]
    },
    {
      id: "mutant",
      name: "The Mutant Saga",
      subtitle: "Phase 7+ • Upcoming Era",
      phases: [7]
    }
  ];

  const TYPE_LABELS = {
    movie: "Movie",
    series: "Series",
    special: "TV Special",
    short: "Short"
  };

  const PLATFORM_INFO = {
    jiohotstar: { name: "JioHotstar", logo: "images/ott/jiohotstar.png" },
    netflix: { name: "Netflix", logo: "images/ott/netflix.png" },
    primevideo: { name: "Prime Video", logo: "images/ott/primevideo.png" },
    appletv: { name: "Apple TV", logo: "images/ott/appletv.png" }
  };

  // DOM Elements
  const catalogContainer = document.getElementById("catalog-container");
  const searchInput = document.getElementById("search");
  const typeSelect = document.getElementById("type");
  const phaseSelect = document.getElementById("phase");
  const platformSelect = document.getElementById("platform");
  const statusSelect = document.getElementById("status");
  const sortSelect = document.getElementById("sort");
  const randomBtn = document.getElementById("random-btn");
  const resetBtn = document.getElementById("reset-btn");
  const countEl = document.getElementById("count");
  const emptyEl = document.getElementById("empty");
  const sagaTabs = document.getElementById("saga-tabs");

  // Watch Progress DOM Elements
  const progressTitleEl = document.getElementById("progress-title");
  const watchPercentEl = document.getElementById("watch-percent");
  const progressTrackEl = document.getElementById("progress-track");
  const progressFillEl = document.getElementById("progress-fill");
  const watchedTimeEl = document.getElementById("watched-time");
  const totalTimeEl = document.getElementById("total-time");
  const watchedCountEl = document.getElementById("watched-count");
  const totalCountEl = document.getElementById("total-count");

  // Modal DOM Elements
  const modal = document.getElementById("modal");
  const modalContent = document.getElementById("modal-content");
  const closeModalBtn = document.getElementById("close");

  let activeSaga = "all";
  let activeModalItem = null;
  let watchedTitles = loadWatchedTitles();
  let watchedEpisodes = loadWatchedEpisodes();

  function loadWatchedTitles() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(saved) ? saved : []);
    } catch {
      return new Set();
    }
  }

  function saveWatchedTitles() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...watchedTitles]));
    } catch (err) {
      console.warn("Could not save watch progress:", err);
    }
  }

  // Stores { "Title": [0, 1, 2] } of watched episode indices
  function loadWatchedEpisodes() {
    try {
      const saved = JSON.parse(localStorage.getItem(EPISODE_STORAGE_KEY) || "{}");
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
      const normalized = {};
      Object.keys(saved).forEach(title => {
        if (Array.isArray(saved[title])) {
          normalized[title] = [...new Set(saved[title].map(Number).filter(n => Number.isInteger(n) && n >= 0))];
        }
      });
      return normalized;
    } catch {
      return {};
    }
  }

  function saveWatchedEpisodes() {
    try {
      localStorage.setItem(EPISODE_STORAGE_KEY, JSON.stringify(watchedEpisodes));
    } catch (err) {
      console.warn("Could not save episode progress:", err);
    }
  }

  function esc(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatType(type) {
    return TYPE_LABELS[type] || type;
  }

  function formatDate(dateStr) {
    if (!dateStr) return "TBA";
    const parsed = new Date(dateStr + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return dateStr;
    return parsed.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  // Parses strings like "2h 6m", "53m", or "5 episodes • 21m" into total minutes
  function parseMinutes(durationStr) {
    if (!durationStr) return 0;
    const text = String(durationStr);
    const relevantPart = text.includes("•") ? text.split("•").pop() : text;
    const hoursMatch = relevantPart.match(/(\d+)\s*h/i);
    const minsMatch = relevantPart.match(/(\d+)\s*m/i);
    const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
    const mins = minsMatch ? parseInt(minsMatch[1], 10) : 0;
    return hours * 60 + mins;
  }

  function formatMinutes(totalMins) {
    const h = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    return `${h}h ${m}m`;
  }

  function hasEpisodeList(item) {
    return Array.isArray(item.episodes) && item.episodes.length > 0;
  }

  // Keeps watchedTitles and watchedEpisodes in sync on load
  function syncEpisodeAndTitleState() {
    const allItems = Array.isArray(items) ? items : [];
    let changed = false;

    allItems.forEach(item => {
      if (!hasEpisodeList(item)) return;
      const totalEps = item.episodes.length;
      const savedList = watchedEpisodes[item.title] || [];

      if (watchedTitles.has(item.title) && savedList.length === 0) {
        watchedEpisodes[item.title] = item.episodes.map((_, i) => i);
        changed = true;
      } else if (savedList.length >= totalEps && !watchedTitles.has(item.title)) {
        watchedTitles.add(item.title);
        changed = true;
      }
    });

    if (changed) {
      saveWatchedTitles();
      saveWatchedEpisodes();
    }
  }

  // Returns watch state, episode counts, and watched minutes for any item
  function getItemWatchStats(item) {
    const totalMins = parseMinutes(item.duration);

    if (!hasEpisodeList(item)) {
      const isWatched = watchedTitles.has(item.title);
      return {
        isWatched,
        isPartial: false,
        watchedEpCount: isWatched ? 1 : 0,
        totalEpCount: 1,
        watchedMins: isWatched ? totalMins : 0,
        totalMins
      };
    }

    const totalEpCount = item.episodes.length;
    const watchedSet = new Set(
      (watchedEpisodes[item.title] || []).filter(idx => idx >= 0 && idx < totalEpCount)
    );
    const watchedEpCount = watchedSet.size;
    const isWatched = watchedEpCount === totalEpCount || watchedTitles.has(item.title);
    const isPartial = !isWatched && watchedEpCount > 0;

    let watchedMins = 0;
    if (isWatched) {
      watchedMins = totalMins;
    } else if (watchedEpCount > 0) {
      const epSum = item.episodes.reduce((acc, ep, idx) => {
        return watchedSet.has(idx) ? acc + parseMinutes(ep.duration) : acc;
      }, 0);
      watchedMins = epSum > 0
        ? Math.min(epSum, totalMins || epSum)
        : Math.round((watchedEpCount / totalEpCount) * totalMins);
    }

    return {
      isWatched,
      isPartial,
      watchedEpCount: isWatched ? totalEpCount : watchedEpCount,
      totalEpCount,
      watchedMins,
      totalMins
    };
  }

  function getItemSaga(item) {
    const phase = Number(item.phase);
    return SAGAS.find(s => s.phases.includes(phase))?.id || "multiverse";
  }

  function updateSagaCounts() {
    const allItems = Array.isArray(items) ? items : [];
    const countAllEl = document.getElementById("saga-count-all");
    if (countAllEl) countAllEl.textContent = allItems.length;

    SAGAS.forEach(saga => {
      const el = document.getElementById(`saga-count-${saga.id}`);
      if (el) {
        el.textContent = allItems.filter(item => saga.phases.includes(Number(item.phase))).length;
      }
    });
  }

  function getFilteredItems() {
    const allItems = Array.isArray(items) ? items : [];
    const query = searchInput.value.trim().toLowerCase();
    const selectedType = typeSelect.value;
    const selectedPhase = phaseSelect.value;
    const selectedPlatform = platformSelect.value;
    const selectedStatus = statusSelect.value;
    const selectedSort = sortSelect.value;

    const filtered = allItems.filter(item => {
      if (activeSaga !== "all" && getItemSaga(item) !== activeSaga) {
        return false;
      }

      if (selectedType !== "all" && item.type !== selectedType) {
        return false;
      }

      if (selectedPhase !== "all" && String(item.phase) !== selectedPhase) {
        return false;
      }

      if (selectedPlatform !== "all") {
        const links = Array.isArray(item.watch) ? item.watch : [];
        if (!links.some(w => w.platform === selectedPlatform)) {
          return false;
        }
      }

      const stats = getItemWatchStats(item);
      if (selectedStatus === "watched" && !stats.isWatched) return false;
      if (selectedStatus === "unwatched" && stats.isWatched) return false;
      if (selectedStatus === "in-progress" && !stats.isPartial) return false;

      if (query) {
        const titleMatch = (item.title || "").toLowerCase().includes(query);
        const plotMatch = (item.plot || "").toLowerCase().includes(query);
        const epMatch = hasEpisodeList(item) &&
          item.episodes.some(ep => (ep.title || "").toLowerCase().includes(query));
        if (!titleMatch && !plotMatch && !epMatch) {
          return false;
        }
      }

      return true;
    });

    filtered.sort((a, b) => {
      if (selectedSort === "az") {
        return a.title.localeCompare(b.title);
      }
      const dateA = new Date(a.date || "9999-12-31").getTime();
      const dateB = new Date(b.date || "9999-12-31").getTime();
      return selectedSort === "newest" ? dateB - dateA : dateA - dateB;
    });

    return filtered;
  }

  function updateWatchProgress() {
    const allItems = Array.isArray(items) ? items : [];
    const scopeItems = activeSaga === "all"
      ? allItems
      : allItems.filter(item => getItemSaga(item) === activeSaga);

    const sagaObj = SAGAS.find(s => s.id === activeSaga);
    progressTitleEl.textContent = sagaObj
      ? `${sagaObj.name} Watch Progress`
      : "Your Marvel Watch Progress";

    let totalMins = 0;
    let watchedMins = 0;
    let watchedCount = 0;

    scopeItems.forEach(item => {
      const stats = getItemWatchStats(item);
      totalMins += stats.totalMins;
      watchedMins += stats.watchedMins;
      if (stats.isWatched) {
        watchedCount += 1;
      }
    });

    const totalCount = scopeItems.length;
    const percent = totalMins > 0
      ? Math.round((watchedMins / totalMins) * 100)
      : (totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0);

    watchPercentEl.textContent = `${percent}%`;
    progressFillEl.style.width = `${percent}%`;
    progressTrackEl.setAttribute("aria-valuenow", percent);
    watchedTimeEl.textContent = formatMinutes(watchedMins);
    totalTimeEl.textContent = formatMinutes(totalMins);
    watchedCountEl.textContent = watchedCount;
    totalCountEl.textContent = totalCount;
  }

  function createCardHTML(item) {
    const stats = getItemWatchStats(item);
    const badgeLabel = formatType(item.type);

    let statusBadgeHTML = "";
    if (stats.isWatched) {
      statusBadgeHTML = `<div><span class="watched-tag">&#10003; Watched</span></div>`;
    } else if (stats.isPartial) {
      statusBadgeHTML = `<div><span class="watched-tag partial-tag">${stats.watchedEpCount} / ${stats.totalEpCount} eps</span></div>`;
    }

    return `
      <article class="card" tabindex="0" role="button" data-title="${esc(item.title)}" aria-label="View details for ${esc(item.title)}">
        <div class="poster">
          <div class="placeholder">${esc(item.title)}</div>
          ${item.poster ? `<img src="${esc(item.poster)}" alt="${esc(item.title)} poster" loading="lazy" onerror="this.remove()">` : ""}
          <span class="badge">${esc(badgeLabel)}</span>
        </div>
        <div class="card-info">
          <h3>${esc(item.title)}</h3>
          <small>${esc(formatDate(item.date))} &bull; Phase ${esc(item.phase)}</small>
          ${statusBadgeHTML}
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const filtered = getFilteredItems();
    updateWatchProgress();

    if (filtered.length === 0) {
      catalogContainer.innerHTML = "";
      countEl.textContent = "Showing 0 titles";
      emptyEl.hidden = false;
      randomBtn.disabled = true;
      return;
    }

    emptyEl.hidden = true;
    randomBtn.disabled = false;
    countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "title" : "titles"}`;

    const sagasToRender = activeSaga === "all"
      ? SAGAS
      : SAGAS.filter(s => s.id === activeSaga);

    catalogContainer.innerHTML = sagasToRender.map(saga => {
      const sagaItems = filtered.filter(item => saga.phases.includes(Number(item.phase)));
      if (sagaItems.length === 0 && activeSaga === "all") return "";

      return `
        <section class="saga-section" aria-label="${esc(saga.name)}">
          <div class="saga-header">
            <div>
              <h2>${esc(saga.name)}</h2>
              <p>${esc(saga.subtitle)}</p>
            </div>
            <span class="saga-pill">${sagaItems.length} ${sagaItems.length === 1 ? "title" : "titles"}</span>
          </div>
          ${
            sagaItems.length > 0
              ? `<div class="grid">${sagaItems.map(createCardHTML).join("")}</div>`
              : `<div class="saga-placeholder">No titles added in this saga yet.</div>`
          }
        </section>
      `;
    }).join("");
  }

  function openModal(item) {
    if (!item) return;
    activeModalItem = item;
    const stats = getItemWatchStats(item);
    const badgeLabel = formatType(item.type);

    const watchLinks = Array.isArray(item.watch) ? item.watch.filter(w => w && w.url) : [];
    const watchHTML = watchLinks.length > 0
      ? `
        <div class="ott-list">
          ${watchLinks.map(w => {
            const info = PLATFORM_INFO[w.platform] || { name: w.platform, logo: "" };
            return `
              <a class="ott-btn" href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">
                ${info.logo ? `<img class="ott-logo" src="${esc(info.logo)}" alt="" onerror="this.remove()">` : ""}
                <span>Watch on ${esc(info.name)}</span>
              </a>
            `;
          }).join("")}
        </div>
      `
      : "";

    const episodesHeading = item.type === "short" ? "Shorts / Episodes" : "Episodes";
    let episodesHTML = "";

    if (hasEpisodeList(item)) {
      const watchedSet = new Set(watchedEpisodes[item.title] || []);
      const epPercent = Math.round((stats.watchedEpCount / stats.totalEpCount) * 100);

      episodesHTML = `
        <div class="episodes-box">
          <div class="episodes-header">
            <h3>${episodesHeading} (${stats.watchedEpCount} / ${stats.totalEpCount} watched)</h3>
            <span class="episodes-percent">${epPercent}%</span>
          </div>
          <div class="episodes-mini-track" aria-hidden="true">
            <div class="episodes-mini-fill" style="width: ${epPercent}%"></div>
          </div>
          <ul class="episode-list">
            ${item.episodes.map((ep, idx) => {
              const epChecked = stats.isWatched || watchedSet.has(idx);
              return `
                <li class="episode-item${epChecked ? " is-watched" : ""}">
                  <label class="episode-check-label">
                    <input type="checkbox" class="episode-checkbox" data-ep-index="${idx}" ${epChecked ? "checked" : ""}>
                    <span class="episode-text-wrap">
                      <span class="episode-name">${esc(ep.title)}</span>
                      ${ep.duration ? `<span class="episode-duration">${esc(ep.duration)}</span>` : ""}
                    </span>
                  </label>
                </li>
              `;
            }).join("")}
          </ul>
        </div>
      `;
    }

    let toggleLabel = "Mark as Watched";
    if (stats.isWatched) {
      toggleLabel = "&#10003; Watched (Click to Undo)";
    } else if (hasEpisodeList(item) && stats.isPartial) {
      toggleLabel = `Mark All ${stats.totalEpCount} Watched`;
    }

    modalContent.innerHTML = `
      <div class="detail">
        <div class="poster">
          <div class="placeholder">${esc(item.title)}</div>
          ${item.poster ? `<img src="${esc(item.poster)}" alt="${esc(item.title)} poster" onerror="this.remove()">` : ""}
        </div>
        <div class="detail-text">
          <h2 id="modal-title">${esc(item.title)}</h2>
          <p class="meta">${esc(badgeLabel)} &bull; ${esc(formatDate(item.date))} &bull; Phase ${esc(item.phase)}</p>
          ${item.duration ? `<p class="watch-runtime">Runtime: <strong>${esc(item.duration)}</strong></p>` : ""}
          <p>${esc(item.plot)}</p>

          <button class="btn watched-toggle" id="modal-watch-toggle" type="button">
            ${toggleLabel}
          </button>

          ${watchHTML}
          ${episodesHTML}
        </div>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    activeModalItem = null;
  }

  function toggleWatched(item) {
    const stats = getItemWatchStats(item);

    if (hasEpisodeList(item)) {
      if (stats.isWatched) {
        watchedTitles.delete(item.title);
        delete watchedEpisodes[item.title];
      } else {
        watchedTitles.add(item.title);
        watchedEpisodes[item.title] = item.episodes.map((_, i) => i);
      }
      saveWatchedEpisodes();
    } else {
      if (stats.isWatched) {
        watchedTitles.delete(item.title);
      } else {
        watchedTitles.add(item.title);
      }
    }

    saveWatchedTitles();
    renderCatalog();
    if (activeModalItem && activeModalItem.title === item.title) {
      openModal(activeModalItem);
    }
  }

  function toggleEpisodeWatched(item, epIndex, isChecked) {
    if (!hasEpisodeList(item)) return;
    const totalEps = item.episodes.length;
    const currentSet = new Set(
      watchedTitles.has(item.title)
        ? item.episodes.map((_, i) => i)
        : (watchedEpisodes[item.title] || [])
    );

    if (isChecked) {
      currentSet.add(epIndex);
    } else {
      currentSet.delete(epIndex);
    }

    const updatedList = [...currentSet].filter(i => i >= 0 && i < totalEps).sort((a, b) => a - b);

    if (updatedList.length === 0) {
      delete watchedEpisodes[item.title];
      watchedTitles.delete(item.title);
    } else if (updatedList.length >= totalEps) {
      watchedEpisodes[item.title] = updatedList;
      watchedTitles.add(item.title);
    } else {
      watchedEpisodes[item.title] = updatedList;
      watchedTitles.delete(item.title);
    }

    saveWatchedEpisodes();
    saveWatchedTitles();
    renderCatalog();
    if (activeModalItem && activeModalItem.title === item.title) {
      openModal(activeModalItem);
    }
  }

  // Event Listeners
  sagaTabs.addEventListener("click", e => {
    const tab = e.target.closest(".saga-tab");
    if (!tab) return;
    activeSaga = tab.dataset.saga;
    sagaTabs.querySelectorAll(".saga-tab").forEach(btn => {
      btn.classList.toggle("active", btn === tab);
    });
    renderCatalog();
  });

  [searchInput, typeSelect, phaseSelect, platformSelect, statusSelect, sortSelect].forEach(el => {
    el.addEventListener("input", renderCatalog);
    el.addEventListener("change", renderCatalog);
  });

  randomBtn.addEventListener("click", () => {
    const filtered = getFilteredItems();
    if (filtered.length === 0) return;
    const pick = filtered[Math.floor(Math.random() * filtered.length)];
    openModal(pick);
  });

  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    typeSelect.value = "all";
    phaseSelect.value = "all";
    platformSelect.value = "all";
    statusSelect.value = "all";
    sortSelect.value = "oldest";
    activeSaga = "all";
    sagaTabs.querySelectorAll(".saga-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.saga === "all");
    });
    renderCatalog();
  });

  catalogContainer.addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (!card) return;
    const item = (items || []).find(i => i.title === card.dataset.title);
    if (item) openModal(item);
  });

  catalogContainer.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".card");
    if (!card) return;
    e.preventDefault();
    const item = (items || []).find(i => i.title === card.dataset.title);
    if (item) openModal(item);
  });

  modalContent.addEventListener("click", e => {
    const toggleBtn = e.target.closest("#modal-watch-toggle");
    if (toggleBtn && activeModalItem) {
      toggleWatched(activeModalItem);
    }
  });

  modalContent.addEventListener("change", e => {
    const checkbox = e.target.closest(".episode-checkbox");
    if (checkbox && activeModalItem) {
      toggleEpisodeWatched(activeModalItem, Number(checkbox.dataset.epIndex), checkbox.checked);
    }
  });

  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  window.addEventListener("storage", e => {
    if (e.key === STORAGE_KEY || e.key === EPISODE_STORAGE_KEY) {
      watchedTitles = loadWatchedTitles();
      watchedEpisodes = loadWatchedEpisodes();
      syncEpisodeAndTitleState();
      renderCatalog();
      if (activeModalItem) openModal(activeModalItem);
    }
  });

  // Initial Render
  syncEpisodeAndTitleState();
  updateSagaCounts();
  renderCatalog();
})();
