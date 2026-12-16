let allGames = [];
let filteredGames = [];
let visibleCount = 40; // Loads 40 games at a time for fast performance

// 1. Load your built-in starter games + 1,000+ games from the public HTML5 feed
async function loadGameCatalog() {
  const grid = document.getElementById('dynamic-game-grid');
  if (!grid) return;
  grid.innerHTML = '<p style="color: var(--muted);">Loading game library...</p>';

  // Built-in games that always stay at the top even if external feeds are offline
  const starterGames = [
    { title: "2048", category: "Puzzle", thumb: "", url: "https://play2048.co" },
    { title: "Hextris", category: "Arcade", thumb: "", url: "https://hextris.io" },
    { title: "Flappy Bird", category: "Arcade", thumb: "", url: "https://flappybird.io" },
    { title: "Chrome Dino", category: "Action", thumb: "", url: "https://chromedino.com" },
    { title: "Tetris", category: "Puzzle", thumb: "", url: "https://tetris.com" },
    { title: "Little Alchemy 2", category: "Puzzle", thumb: "", url: "https://littlealchemy2.com" }
  ];

  try {
    const res = await fetch('https://gamemonetize.com');
    const feedData = await res.json();

    const externalGames = feedData.map(g => ({
      title: g.title || "Untitled Game",
      category: g.category || "Arcade",
      thumb: g.thumb || "",
      url: g.url
    }));

    allGames = [...starterGames, ...externalGames];
  } catch (err) {
    // Falls back to starterGames cleanly if network blocks the feed
    allGames = starterGames;
  }

  filteredGames = allGames;
  renderGames();
}

// 2. Render game cards with lazy-loaded cover images
function renderGames() {
  const grid = document.getElementById('dynamic-game-grid');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const countLabel = document.getElementById('game-count');

  const slice = filteredGames.slice(0, visibleCount);
  if (countLabel) {
    countLabel.innerText = `Showing ${slice.length} of ${filteredGames.length} games`;
  }

  if (slice.length === 0) {
    grid.innerHTML = '<p style="color: var(--muted);">No games matched your search.</p>';
    if (loadMoreBtn) loadMoreBtn.style.display = 'none';
    return;
  }

  grid.innerHTML = slice.map(game => {
    const safeTitle = game.title.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const safeUrl = game.url.replace(/'/g, "\\'");
    return `
      <div class="card" style="padding: 12px; overflow: hidden;" onclick="launchDynamicGame('${safeUrl}', '${safeTitle}')">
        ${game.thumb
          ? `<img src="${game.thumb}" alt="${safeTitle}" loading="lazy" style="width:100%; height:115px; object-fit:cover; border-radius:8px; margin-bottom:10px; background:#090d16;">`
          : `<span class="card-icon" style="margin-top:18px;">🎮</span>`
        }
        <div style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${game.title}</div>
        <span class="sub">${game.category}</span>
      </div>
    `;
  }).join('');

  if (loadMoreBtn) {
    loadMoreBtn.style.display = (visibleCount < filteredGames.length) ? 'inline-block' : 'none';
  }
}

// 3. Load 40 more games
function loadMoreGames() {
  visibleCount += 40;
  renderGames();
}

// 4. Instant search across the entire catalog
function searchAllGames() {
  const q = document.getElementById('search').value.toLowerCase();
  filteredGames = allGames.filter(g =>
    g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
  );
  visibleCount = 40;
  renderGames();
}

// 5. Filter by category tag pill
function filterCategory(cat, btn) {
  document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  filteredGames = (cat === 'all')
    ? allGames
    : allGames.filter(g => g.category.toLowerCase().includes(cat.toLowerCase()));

  visibleCount = 40;
  renderGames();
}

// 6. Launch into your 5-server overlay (Server 1 = Direct Embed, Server 5 = about:blank Pop-out)
function launchDynamicGame(url, title) {
  if (typeof saveRecent === 'function') {
    saveRecent(url, title);
  }

  // Wire up Server 1 (Direct) and Server 5 (about:blank Cloak)
  if (typeof activeServers !== 'undefined') {
    activeServers = [url, "", "", "", url];
    for (let i = 1; i <= 5; i++) {
      const btn = document.getElementById('srv-' + i);
      if (btn) btn.style.display = activeServers[i - 1] ? 'inline-block' : 'none';
    }
    document.getElementById('embed-modal').style.display = 'flex';
    if (typeof selectServer === 'function') selectServer(1);
  } else {
    // Fallback if servers.js isn't loaded
    document.getElementById('embed-frame').src = url;
    document.getElementById('embed-modal').style.display = 'flex';
  }
}
let allGames = [];
let filteredGames = [];
let visibleCount = 40;

async function loadGameCatalog() {
  const grid = document.getElementById('dynamic-game-grid');
  if (!grid) return;
  grid.innerHTML = '<p style="color: var(--muted);">Loading 1,000+ games...</p>';

  // Built-in backup games that always load first
  const starterGames = [
    { title: "2048", category: "Puzzle", thumb: "", url: "https://play2048.co" },
    { title: "Hextris", category: "Arcade", thumb: "", url: "https://hextris.io" },
    { title: "Flappy Bird", category: "Arcade", thumb: "", url: "https://flappybird.io" },
    { title: "Chrome Dino", category: "Action", thumb: "", url: "https://chromedino.com" }
  ];

  try {
    // Fetches 1,000 embeddable HTML5 games from GameMonetize's public JSON feed
    const res = await fetch('https://gamemonetize.com');
    const feedData = await res.json();

    const externalGames = feedData.map(g => ({
      title: g.title || "Untitled Game",
      category: g.category || "Arcade",
      thumb: g.thumb || "",
      url: g.url
    }));

    allGames = [...starterGames, ...externalGames];
  } catch (err) {
    allGames = starterGames;
  }

  filteredGames = allGames;
  renderGames();
}

function renderGames() {
  const grid = document.getElementById('dynamic-game-grid');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const countLabel = document.getElementById('game-count');

  const slice = filteredGames.slice(0, visibleCount);
  if (countLabel) countLabel.innerText = `Showing ${slice.length} of ${filteredGames.length} games`;

  grid.innerHTML = slice.map(game => {
    const safeTitle = game.title.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    return `
      <div class="card" style="padding: 12px; overflow: hidden;" onclick="launchGame('${game.url}', '${safeTitle}')">
        ${game.thumb
          ? `<img src="${game.thumb}" alt="${safeTitle}" loading="lazy" style="width:100%; height:115px; object-fit:cover; border-radius:8px; margin-bottom:10px;">`
          : `<span class="card-icon" style="margin-top:18px;">🎮</span>`
        }
        <div style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${game.title}</div>
        <span class="sub">${game.category}</span>
      </div>
    `;
  }).join('');

  if (loadMoreBtn) {
    loadMoreBtn.style.display = (visibleCount < filteredGames.length) ? 'inline-block' : 'none';
  }
}

function loadMoreGames() {
  visibleCount += 40;
  renderGames();
}

function searchAllGames() {
  const q = document.getElementById('search').value.toLowerCase();
  filteredGames = allGames.filter(g => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q));
  visibleCount = 40;
  renderGames();
}

function filterCategory(cat, btn) {
  document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  filteredGames = (cat === 'all') ? allGames : allGames.filter(g => g.category.toLowerCase().includes(cat.toLowerCase()));
  visibleCount = 40;
  renderGames();
}

function launchGame(url, title) {
  if (typeof saveRecent === 'function') saveRecent(url, title);
  document.getElementById('embed-frame').src = url;
  document.getElementById('embed-modal').style.display = 'flex';
}

window.addEventListener('DOMContentLoaded', loadGameCatalog);

// Automatically load games when the page opens
window.addEventListener('DOMContentLoaded', loadGameCatalog);

