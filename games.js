let ALL_GAMES = [];
let FILTERED_GAMES = [];
let visibleCount = 35;
const PAGE_SIZE = 35;

const FALLBACK_GAMES = [
  { title: "2048", category: "Puzzle", description: "Slide and combine numbers to reach 2048.", url: "https://play2048.co", thumb: "" },
  { title: "Hextris", category: "Arcade", description: "Fast-paced rotating hexagon puzzle game.", url: "https://hextris.io", thumb: "" },
  { title: "Slow Roads", category: "Driving", description: "Endless scenic procedural driving simulator.", url: "https://slowroads.io", thumb: "" },
  { title: "Little Alchemy 2", category: "Strategy", description: "Combine elements to discover new items.", url: "https://littlealchemy2.com", thumb: "" },
  { title: "Sandspiel", category: "Sandbox", description: "Interactive falling-sand physics simulator.", url: "https://sandspiel.club", thumb: "" },
  { title: "Wordle Unlimited", category: "Word", description: "Guess the hidden 5-letter word.", url: "https://wordleunlimited.org", thumb: "" }
];

async function fetchGamesCatalog() {
  // 1. Try local games.json first if uploaded to your repo
  try {
    const localRes = await fetch("games.json");
    if (localRes.ok) {
      const localData = await localRes.json();
      if (Array.isArray(localData) && localData.length > 0) {
        return normalizeGames(localData);
      }
    }
  } catch (e) {
    // Ignore if games.json is not present
  }

  // 2. Otherwise pull 2,500+ embeddable HTML5 games from GameMonetize
  try {
    const feedUrl = ["https://gamemonetize.com", "feed.php?format=0&num=2500"].join("/");
    const res = await fetch(feedUrl);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return normalizeGames(data);
      }
    }
  } catch (e) {
    // Fall back if offline or blocked
  }

  return FALLBACK_GAMES.slice();
}

function normalizeGames(rawList) {
  return rawList
    .map(function (item) {
      const cat = item.category || item.genre || "Arcade";
      return {
        title: item.title || item.name || "Untitled Game",
        category: Array.isArray(cat) ? cat[0] : cat,
        description: item.description || item.desc || "Play in browser.",
        url: item.url || item.link || item.embed || "",
        thumb: item.thumb || item.image || item.icon || ""
      };
    })
    .filter(function (g) {
      return g.url !== "";
    });
}

async function initGamesHub() {
  const gamesGrid = document.getElementById("gamesGrid");
  if (!gamesGrid) return;

  injectGamesStyles();
  createGamesHeaderAndControls(gamesGrid);
  createGameModal();

  gamesGrid.className = "square-games-grid";
  gamesGrid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1 / -1; text-align: center;">Loading games...</p>';

  ALL_GAMES = await fetchGamesCatalog();
  populateCategories();
  renderGameOfTheDay();
  applyGameFilters();
}

function injectGamesStyles() {
  if (document.getElementById("mhGamesCustomStyles")) return;
  const style = document.createElement("style");
  style.id = "mhGamesCustomStyles";
  style.textContent =
    ".games-top-controls { display: flex; flex-direction: column; align-items: center; gap: 1rem; margin-bottom: 1.75rem; }" +
    ".games-count-sub { color: var(--text-muted); font-size: 0.9rem; font-weight: 600; margin-top: -0.25rem; }" +
    ".games-search-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.65rem; width: 100%; max-width: 580px; }" +
    ".games-pill-input { flex: 1; min-width: 240px; background: rgba(15, 18, 26, 0.75); border: 1px solid var(--border); color: var(--text-main); padding: 0.65rem 1.25rem; border-radius: 999px; font-size: 0.95rem; }" +
    ".games-pill-select { background: rgba(15, 18, 26, 0.75); border: 1px solid var(--border); color: var(--text-main); padding: 0.65rem 1.15rem; border-radius: 999px; font-weight: 600; cursor: pointer; }" +
    ".gotd-banner { width: 100%; background: linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(15, 18, 26, 0.85)); border: 1px solid rgba(245, 158, 11, 0.35); border-radius: 22px; padding: 1.25rem 1.5rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.25rem; margin-bottom: 1.75rem; backdrop-filter: blur(18px); }" +
    ".gotd-left { display: flex; align-items: center; gap: 1.15rem; }" +
    ".gotd-thumb { width: 88px; height: 88px; border-radius: 16px; object-fit: cover; background: #1e293b; border: 1px solid rgba(255,255,255,0.15); }" +
    ".gotd-badge { font-size: 0.72rem; font-weight: 800; color: #f59e0b; letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 0.25rem; }" +
    ".gotd-play-btn { background: #f59e0b; color: #090b10; border: none; padding: 0.65rem 1.6rem; border-radius: 999px; font-weight: 800; font-size: 0.95rem; cursor: pointer; transition: transform 0.15s ease; }" +
    ".gotd-play-btn:hover { transform: scale(1.05); }" +
    ".square-games-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(165px, 1fr)); gap: 1.15rem; }" +
    ".game-tile { position: relative; aspect-ratio: 1 / 1; border-radius: 22px; overflow: hidden; border: 1px solid var(--border); background: #131824; cursor: pointer; transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease; }" +
    ".game-tile:hover { transform: translateY(-5px) scale(1.03); border-color: #f59e0b; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45); }" +
    ".game-tile img { width: 100%; height: 100%; object-fit: cover; display: block; }" +
    ".game-tile-fallback { width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 1rem; text-align: center; background: linear-gradient(135deg, #1e1b4b, #0f172a); }" +
    ".game-tile-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(9, 11, 16, 0.92) 8%, transparent 58%); display: flex; flex-direction: column; justify-content: flex-end; padding: 0.85rem; opacity: 0.95; }" +
    ".game-tile-title { color: #fff; font-weight: 800; font-size: 0.95rem; line-height: 1.2; }" +
    ".game-tile-cat { color: #f59e0b; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; margin-bottom: 0.2rem; }";
  document.head.appendChild(style);
}

function createGamesHeaderAndControls(gamesGrid) {
  if (document.getElementById("gamesTopControls")) return;

  const wrapper = document.createElement("div");
  wrapper.id = "gamesTopControls";
  wrapper.className = "games-top-controls";

  wrapper.innerHTML =
    '<div class="games-count-sub" id="gameCountBadge">0 games</div>' +
    '<div class="games-search-row">' +
      '<input type="text" id="gameSearchInput" class="games-pill-input" placeholder="search games..." />' +
      '<select id="gameCategorySelect" class="games-pill-select"><option value="ALL">All</option></select>' +
    '</div>' +
    '<div id="gotdContainer" style="width: 100%;"></div>';

  gamesGrid.parentNode.insertBefore(wrapper, gamesGrid);

  const loadMoreWrap = document.createElement("div");
  loadMoreWrap.id = "loadMoreWrap";
  loadMoreWrap.style.cssText = "text-align: center; margin-top: 2rem;";
  loadMoreWrap.innerHTML = '<button type="button" class="action-btn secondary-btn" id="loadMoreBtn" onclick="loadMoreGames()">Load More Games</button>';
  gamesGrid.parentNode.appendChild(loadMoreWrap);

  document.getElementById("gameSearchInput").addEventListener("input", applyGameFilters);
  document.getElementById("gameCategorySelect").addEventListener("change", applyGameFilters);
}

function renderGameOfTheDay() {
  const container = document.getElementById("gotdContainer");
  if (!container || ALL_GAMES.length === 0) return;

  // Pick a deterministic Game of the Day based on today's date
  const daySeed = Math.floor(Date.now() / 86400000);
  const featured = ALL_GAMES[daySeed % ALL_GAMES.length];

  const imgHtml = featured.thumb
    ? '<img src="' + featured.thumb + '" alt="' + featured.title + '" class="gotd-thumb" />'
    : '<div class="gotd-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.8rem;">🎮</div>';

  container.innerHTML =
    '<div class="gotd-banner" id="gotdBanner">' +
      '<div class="gotd-left">' +
        imgHtml +
        '<div>' +
          '<div class="gotd-badge">📅 GAME OF THE DAY</div>' +
          '<h3 style="font-size: 1.45rem; font-weight: 800; color: #fff; margin-bottom: 0.25rem;">' + featured.title + '</h3>' +
          '<span style="font-size: 0.85rem; color: var(--text-muted);">Category: ' + featured.category + '</span>' +
        '</div>' +
      '</div>' +
      '<div style="display: flex; align-items: center; gap: 0.85rem;">' +
        '<button type="button" class="gotd-play-btn" id="gotdPlayBtn">▶ Play</button>' +
        '<button type="button" class="action-btn secondary-btn" style="padding: 0.45rem 0.75rem;" onclick="document.getElementById(\'gotdBanner\').style.display=\'none\'">✕</button>' +
      '</div>' +
    '</div>';

  document.getElementById("gotdPlayBtn").addEventListener("click", function () {
    window.launchGame(featured);
  });
}

function populateCategories() {
  const select = document.getElementById("gameCategorySelect");
  if (!select) return;
  const categories = Array.from(new Set(ALL_GAMES.map(function (g) { return g.category; }))).sort();
  categories.forEach(function (cat) {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function applyGameFilters() {
  const query = (document.getElementById("gameSearchInput")?.value || "").toLowerCase().trim();
  const selectedCat = document.getElementById("gameCategorySelect")?.value || "ALL";

  FILTERED_GAMES = ALL_GAMES.filter(function (game) {
    const matchesCat = selectedCat === "ALL" || game.category === selectedCat;
    const matchesQuery =
      !query ||
      game.title.toLowerCase().includes(query) ||
      game.category.toLowerCase().includes(query);
