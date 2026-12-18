(function () {
  const IMG_BASE = ["https://tmdb.org", "t", "p", "w780"].join("/");
  const HERO_IMG = ["https://tmdb.org", "t", "p", "original", "yDHYTfA3R0jFYba16jBB1ef8oIt.jpg"].join("/");

  let activeCategory = "all";
  let activeType = "movie";
  let activeId = "533535";
  let currentServerIdx = parseInt(localStorage.getItem("mh_defaultServer") || "0", 10);
  let loaderTimer = null;

  const STREAM_SERVERS = [
    {
      name: "Server 1 (VidFast)",
      movie: function (id) {
        return ["https://vidfast.pro", "movie", id].join("/") + "?theme=f59e0b&autoPlay=true";
      },
      tv: function (id, s, e) {
        return ["https://vidfast.pro", "tv", id, s, e].join("/") + "?theme=f59e0b&autoPlay=true&nextButton=true&autoNext=true";
      }
    },
    {
      name: "Server 2 (VidSrc.cc)",
      movie: function (id) {
        return ["https://vidsrc.cc", "v2", "embed", "movie", id].join("/");
      },
      tv: function (id, s, e) {
        return ["https://vidsrc.cc", "v2", "embed", "tv", id, s, e].join("/");
      }
    },
    {
      name: "Server 3 (VidSrc.xyz)",
      movie: function (id) {
        return ["https://vidsrc.xyz", "embed", "movie", id].join("/");
      },
      tv: function (id, s, e) {
        return ["https://vidsrc.xyz", "embed", "tv", id, s + "-" + e].join("/");
      }
    },
    {
      name: "Server 4 (2Embed)",
      movie: function (id) {
        return ["https://2embed.cc", "embed", id].join("/");
      },
      tv: function (id, s, e) {
        return ["https://2embed.cc", "embedtv", id].join("/") + "&s=" + s + "&e=" + e;
      }
    },
    {
      name: "Server 5 (AutoEmbed)",
      movie: function (id) {
        return ["https://autoembed.cc", "embed", "movie", id].join("/");
      },
      tv: function (id, s, e) {
        return ["https://autoembed.cc", "embed", "tv", id, s, e].join("/");
      }
    },
    {
      name: "Server 6 (MultiEmbed)",
      movie: function (id) {
        return "https://multiembed.mov" + id + "&tmdb=1";
      },
      tv: function (id, s, e) {
        return "https://multiembed.mov" + id + "&tmdb=1&s=" + s + "&e=" + e;
      }
    }
  ];

  const CATALOG = [
    { type: "movie", id: "533535", title: "Deadpool & Wolverine", rating: "7.8/10", img: "/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg" },
    { type: "tv", id: "66732", title: "Stranger Things", rating: "8.6/10", img: "/56v2KjBlU4XaOv9rVYEQypROD7P.jpg" },
    { type: "movie", id: "693134", title: "Dune: Part Two", rating: "8.3/10", img: "/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg" },
    { type: "tv", id: "1396", title: "Breaking Bad", rating: "8.9/10", img: "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg" },
    { type: "movie", id: "1022789", title: "Inside Out 2", rating: "7.6/10", img: "/stKGOm8UyhuLPR9sZLjs5AkmncA.jpg" },
    { type: "tv", id: "94605", title: "Arcane", rating: "8.7/10", img: "/q8eejQFX1b15E240u3xX4M3t2A5.jpg" },
    { type: "movie", id: "569094", title: "Spider-Man: Across the Spider-Verse", rating: "8.4/10", img: "/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg" },
    { type: "tv", id: "100088", title: "The Last of Us", rating: "8.6/10", img: "/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg" },
    { type: "movie", id: "157336", title: "Interstellar", rating: "8.4/10", img: "/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
    { type: "tv", id: "93405", title: "Squid Game", rating: "7.8/10", img: "/2meX1nMdScFOoV4370rqHWKmXhY.jpg" },
    { type: "movie", id: "299534", title: "Avengers: Endgame", rating: "8.3/10", img: "/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg" },
    { type: "tv", id: "60625", title: "Rick and Morty", rating: "8.7/10", img: "/uGy4DCmM33I7l86W7iCskNkvmLD.jpg" }
  ];

  const heroBanner = document.getElementById("heroBanner");
  if (heroBanner) {
    heroBanner.style.backgroundImage =
      "linear-gradient(to right, rgba(9, 11, 16, 0.94) 30%, rgba(9, 11, 16, 0.35) 100%), url('" + HERO_IMG + "')";
  }

  function showLoader(msg) {
    const loader = document.getElementById("serverLoader");
    const titleEl = document.getElementById("loaderStatusTitle");
    if (!loader) return;
    if (titleEl) titleEl.textContent = msg;
    loader.classList.add("visible");
    if (loaderTimer) clearTimeout(loaderTimer);
    loaderTimer = setTimeout(function () {
      loader.classList.remove("visible");
    }, 1500);
  }

  function loadCurrentStream() {
    const iframe = document.getElementById("mediaPlayer");
    if (!iframe) return;
    const srv = STREAM_SERVERS[currentServerIdx] || STREAM_SERVERS[0];
    if (activeType === "movie") {
      iframe.src = srv.movie(activeId);
    } else {
      const s = document.getElementById("seasonNum")?.value || 1;
      const e = document.getElementById("episodeNum")?.value || 1;
      iframe.src = srv.tv(activeId, s, e);
    }
  }

  function buildServerButtons() {
    const box = document.getElementById("serverButtons");
    if (!box) return;
    box.innerHTML = "";

    STREAM_SERVERS.forEach(function (srv, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-btn" + (idx === currentServerIdx ? " active" : "");
      btn.textContent = srv.name;
      btn.addEventListener("click", function () {
        currentServerIdx = idx;
        buildServerButtons();
        showLoader("Switching to " + srv.name + "...");
        loadCurrentStream();
      });
      box.appendChild(btn);
    });
  }

  function openPlayer(type, id, title) {
    activeType = type;
    activeId = id;

    document.getElementById("nowWatchingTitle").textContent = "Now Watching: " + title;
    document.getElementById("tvEpisodeControls").style.display = type === "tv" ? "flex" : "none";

    const sec = document.getElementById("playerSection");
    sec.classList.add("active");

    buildServerButtons();
    showLoader("Finding servers for " + title + "...");
    loadCurrentStream();
    sec.scrollIntoView({ behavior: "smooth" });
  }

  function renderCards() {
    const grid = document.getElementById("catalogPosterGrid");
    const searchEl = document.getElementById("mediaFilterInput");
    const query = (searchEl ? searchEl.value : "").toLowerCase().trim();
    if (!grid) return;
    grid.innerHTML = "";

    const filtered = CATALOG.filter(function (item) {
      const matchCat = activeCategory === "all" || item.type === activeCategory;
      const matchText = !query || item.title.toLowerCase().includes(query);
      return matchCat && matchText;
    });

    filtered.forEach(function (item) {
      const card = document.createElement("div");
      card.className = "poster-card";

      const img = document.createElement("img");
      img.src = IMG_BASE + item.img;
      img.alt = item.title;
      img.loading = "lazy";

      const overlay = document.createElement("div");
      overlay.className = "poster-overlay";

      const badge = document.createElement("span");
      badge.className = item.type === "tv" ? "badge-pill tv-badge" : "badge-pill";
      badge.textContent = (item.type === "tv" ? "TV • " : "MOVIE • ") + item.rating;

      const title = document.createElement("div");
      title.className = "poster-title";
      title.textContent = item.title;

      overlay.appendChild(badge);
      overlay.appendChild(title);
      card.appendChild(img);
      card.appendChild(overlay);

      card.addEventListener("click", function () {
        openPlayer(item.type, item.id, item.title);
      });
      grid.appendChild(card);
    });
  }

  document.getElementById("heroWatchBtn")?.addEventListener("click", function () {
    openPlayer("movie", "533535", "Deadpool & Wolverine");
  });

  document.getElementById("closePlayerBtn")?.addEventListener("click", function () {
    document.getElementById("mediaPlayer").src = "";
    document.getElementById("playerSection").classList.remove("active");
  });

  document.getElementById("playEpisodeBtn")?.addEventListener("click", function () {
    showLoader("Loading episode stream...");
    loadCurrentStream();
  });

  document.querySelectorAll(".media-filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.getAttribute("data-cat");
      document.querySelectorAll(".media-filter-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      renderCards();
    });
  });

  const searchBox = document.getElementById("mediaFilterInput");
  if (searchBox) {
    searchBox.value = "";
    searchBox.addEventListener("input", renderCards);
  }

  renderCards();
})();

