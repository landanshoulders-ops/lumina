const audio = document.getElementById("audioEngine");
let currentSongs = [];
let currentIndex = -1;
let activeTab = "browse";
let isShuffle = false;
let isRepeat = false;

const AUDIUS_HOST = ["https://audius.co", "v1"].join("/");

function getFavs() {
  return JSON.parse(localStorage.getItem("mh_favSongs") || "[]");
}

function getRecent() {
  return JSON.parse(localStorage.getItem("mh_recentSongs") || "[]");
}

// Load Trending Full-Length Songs Automatically
async function loadTrendingSongs() {
  const grid = document.getElementById("songsGrid");
  if (grid) {
    grid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1 / -1;">Loading trending music...</p>';
  }

  try {
    const url = AUDIUS_HOST + "/tracks/trending?app_name=MediaHub&limit=24";
    const res = await fetch(url);
    const json = await res.json();
    currentSongs = mapAudiusTracks(json.data || []);
  } catch (e) {
    currentSongs = [];
  }

  renderSongsGrid(currentSongs);
}

// Search Any Song or Artist by Name
async function searchSongs(term) {
  const grid = document.getElementById("songsGrid");
  if (grid) {
    grid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1 / -1;">Searching "' + term + '"...</p>';
  }

  try {
    const url = AUDIUS_HOST + "/tracks/search?query=" + encodeURIComponent(term) + "&app_name=MediaHub&limit=24";
    const res = await fetch(url);
    const json = await res.json();
    currentSongs = mapAudiusTracks(json.data || []);
  } catch (e) {
    currentSongs = [];
  }

  renderSongsGrid(currentSongs);
}

function mapAudiusTracks(tracks) {
  return tracks.map(function (t) {
    const art = t.artwork ? (t.artwork["480x480"] || t.artwork["150x150"] || "") : "";
    return {
      id: t.id,
      title: t.title || "Untitled Track",
      artist: (t.user && t.user.name) ? t.user.name : "Unknown Artist",
      cover: art,
      audioUrl: AUDIUS_HOST + "/tracks/" + t.id + "/stream?app_name=MediaHub"
    };
  });
}

function renderSongsGrid(list) {
  const grid = document.getElementById("songsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  if (!list || list.length === 0) {
    grid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1 / -1;">No songs found here yet.</p>';
    return;
  }

  list.forEach(function (song, idx) {
    const card = document.createElement("div");
    card.className = "album-card";

    const coverWrap = document.createElement("div");
    coverWrap.className = "album-cover-wrap";

    if (song.cover) {
      const img = document.createElement("img");
      img.src = song.cover;
      img.alt = song.title;
      img.loading = "lazy";
      coverWrap.appendChild(img);
    }

    const badge = document.createElement("div");
    badge.className = "album-play-badge";
    badge.textContent = "▶";
    coverWrap.appendChild(badge);

    const titleDiv = document.createElement("div");
    titleDiv.className = "album-title";
    titleDiv.textContent = song.title;

    const artistDiv = document.createElement("div");
    artistDiv.className = "album-sub";
    artistDiv.textContent = song.artist;

    card.appendChild(coverWrap);
    card.appendChild(titleDiv);
    card.appendChild(artistDiv);

    card.addEventListener("click", function () {
      currentSongs = list;
      playSongAtIndex(idx);
    });

    grid.appendChild(card);
  });
}

function playSongAtIndex(idx) {
  const song = currentSongs[idx];
  if (!song || !audio) return;
  currentIndex = idx;

  audio.src = song.audioUrl;
  audio.play();

  const titleEl = document.getElementById("bottomSongTitle");
  const artistEl = document.getElementById("bottomSongArtist");
  const playBtn = document.getElementById("playPauseBtn");

  if (titleEl) titleEl.textContent = song.title;
  if (artistEl) artistEl.textContent = song.artist;
  if (playBtn) playBtn.textContent = "⏸";

  const img = document.getElementById("bottomCoverImg");
  const fallback = document.getElementById("bottomCoverFallback");
  if (img && fallback) {
    if (song.cover) {
      img.src = song.cover;
      img.style.display = "block";
      fallback.style.display = "none";
    } else {
      img.style.display = "none";
      fallback.style.display = "flex";
    }
  }

  const recent = getRecent().filter(function (s) {
    return s.id !== song.id;
  });
  recent.unshift(song);
  localStorage.setItem("mh_recentSongs", JSON.stringify(recent.slice(0, 24)));

  updateFavButtonState();
}

window.togglePlayPause = function () {
  if (!audio || !audio.src) return;
  const playBtn = document.getElementById("playPauseBtn");
  if (audio.paused) {
    audio.play();
    if (playBtn) playBtn.textContent = "⏸";
  } else {
    audio.pause();
    if (playBtn) playBtn.textContent = "▶";
  }
};

window.nextSong = function () {
  if (currentSongs.length === 0) return;
  if (isShuffle && currentSongs.length > 1) {
    let randIdx = currentIndex;
    while (randIdx === currentIndex) {
      randIdx = Math.floor(Math.random() * currentSongs.length);
    }
    playSongAtIndex(randIdx);
  } else {
    playSongAtIndex((currentIndex + 1) % currentSongs.length);
  }
};

window.prevSong = function () {
  if (currentSongs.length === 0) return;
  if (audio && audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  playSongAtIndex((currentIndex - 1 + currentSongs.length) % currentSongs.length);
};

window.toggleShuffle = function (btn) {
  isShuffle = !isShuffle;
  if (btn) btn.style.color = isShuffle ? "#f59e0b" : "#cbd5e1";
};

window.toggleRepeat = function (btn) {
  isRepeat = !isRepeat;
  if (btn) btn.style.color = isRepeat ? "#f59e0b" : "#cbd5e1";
};

window.setMusicVolume = function (val) {
  if (audio) audio.volume = parseFloat(val);
};

window.seekAudio = function (e) {
  if (!audio || !audio.duration) return;
  const bar = document.getElementById("progressBarBg");
  if (!bar) return;
  const rect = bar.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audio.currentTime = ratio * audio.duration;
};

if (audio) {
  audio.addEventListener("timeupdate", function () {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    const fill = document.getElementById("progressBarFill");
    if (fill) fill.style.width = pct + "%";
  });

  audio.addEventListener("ended", function () {
    if (isRepeat) {
      audio.currentTime = 0;
      audio.play();
    } else {
      window.nextSong();
    }
  });
}

window.toggleCurrentFav = function () {
  const song = currentSongs[currentIndex];
  if (!song) return;
  let favs = getFavs();
  const exists = favs.some(function (f) {
    return f.id === song.id;
  });
  if (exists) {
    favs = favs.filter(function (f) {
      return f.id !== song.id;
    });
  } else {
    favs.unshift(song);
  }
  localStorage.setItem("mh_favSongs", JSON.stringify(favs));
  updateFavButtonState();
  if (activeTab === "favourites") renderSongsGrid(favs);
};

function updateFavButtonState() {
  const song = currentSongs[currentIndex];
  const btn = document.getElementById("favSongBtn");
  if (!song || !btn) return;
  const isFav = getFavs().some(function (f) {
    return f.id === song.id;
  });
  btn.textContent = isFav ? "❤️ Saved" : "🤍 Fav";
}

window.switchMusicTab = function (tab, btn) {
  activeTab = tab;
  document.querySelectorAll(".side-item").forEach(function (el) {
    el.classList.remove("active");
  });
  if (btn) btn.classList.add("active");

  const heading = document.getElementById("musicViewTitle");
  if (tab === "favourites") {
    if (heading) heading.textContent = "Favourites";
    currentSongs = getFavs();
    renderSongsGrid(currentSongs);
  } else if (tab === "recent") {
    if (heading) heading.textContent = "Recent";
    currentSongs = getRecent();
    renderSongsGrid(currentSongs);
  } else {
    if (heading) heading.textContent = "Top Hits";
    loadTrendingSongs();
  }
};

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("musicSearchForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const q = (document.getElementById("musicSearchInput")?.value || "").trim();
      if (!q) return;
      const heading = document.getElementById("musicViewTitle");
      if (heading) heading.textContent = 'Results for "' + q + '"';
      searchSongs(q);
    });
  }
  loadTrendingSongs();
});
