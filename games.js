let ALL_GAMES = [];
let FILTERED_GAMES = [];
let visibleCount = 36;
const PAGE_SIZE = 36;

const FALLBACK_GAMES = [
  { title: "2048", category: "Puzzle", description: "Slide and combine numbers to reach 2048.", url: "https://play2048.co", thumb: "" },
  { title: "Hextris", category: "Arcade", description: "Fast-paced rotating hexagon puzzle game.", url: "https://hextris.io", thumb: "" }
];

async function fetchLocalGamesJson() {
  try {
    const res = await fetch("games.json");
    if (!res.ok) throw new Error("Could not load games.json");
    const data = await res.json();

    if (Array.isArray(data) && data.length > 0) {
      return data
        .map(function (item) {
          const rawDesc = item.description || item.desc || "Play instantly in your browser.";
          const cat = item.category || item.genre || "Arcade";
          const img = item.thumb || item.image || item.icon || "";
          return {
            title: item.title || item.name || "Untitled Game",
            category: Array.isArray(cat) ? cat[0] : cat,
            description: rawDesc.length > 90 ? rawDesc.slice(0, 90) + "..." : rawDesc,
            url: item.url || item.link || item.embed || "",
            thumb: img
          };
        })
        .filter(function (g) {
          return g.url !== "";
        });
    }
  } catch (e) {
    console.warn("Falling back to default games:", e);
  }
  return FALLBACK_GAMES.slice();
}

async function initGamesHub() {
  const gamesGrid = document.getElementById("gamesGrid");
  if (!gamesGrid) return;

  createGameControls(gamesGrid);
  createGameModal();
  gamesGrid.innerHTML = '<p style="color: var(--text-muted);">Loading games...</p>';

  ALL_GAMES = await fetchLocalGamesJson();
  populateCategories();
  applyGameFilters();
}
async function fetchLocalGamesJson() {
  try {
    // Pulls 2,500+ embeddable HTML5 games directly from GameMonetize
    const res = await fetch("https://gamemonetize.com");
    if (!res.ok) throw new Error("GameMonetize feed unavailable");
    const data = await res.json();

    if (Array.isArray(data) && data.length > 0) {
      return data
        .map(function (item) {
          const rawDesc = item.description || "Play instantly in your browser.";
          return {
            title: item.title || "Untitled Game",
            category: item.category || "Arcade",
            description: rawDesc.length > 90 ? rawDesc.slice(0, 90) + "..." : rawDesc,
            url: item.url || "",
            thumb: item.thumb || ""
          };
        })
        .filter(function (g) {
          return g.url !== "";
        });
    }
  } catch (e) {
    console.warn("Falling back to default games:", e);
  }
  return FALLBACK_GAMES.slice();
}
