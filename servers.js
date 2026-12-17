let currentServer = parseInt(localStorage.getItem("mh_defaultServer") || "0", 10);

const servers = [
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

window.renderServerButtons = function (type) {
  const container = document.getElementById("serverButtons");
  if (!container) return;
  container.innerHTML = "";

  servers.forEach(function (server, index) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-btn server-btn" + (index === currentServer ? " active" : "");
    btn.textContent = server.name;
    btn.addEventListener("click", function () {
      currentServer = index;
      document.querySelectorAll(".server-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      window.loadMedia(type);
    });
    container.appendChild(btn);
  });
};

window.loadMedia = function (type) {
  const idInput = document.getElementById("mediaId");
  const player = document.getElementById("mediaPlayer");
  if (!idInput || !player) return;

  const id = idInput.value.trim();
  if (!id) return;

  const server = servers[currentServer] || servers[0];
  if (type === "movie") {
    player.src = server.movie(id);
  } else {
    const season = document.getElementById("seasonNum") ? document.getElementById("seasonNum").value || 1 : 1;
    const episode = document.getElementById("episodeNum") ? document.getElementById("episodeNum").value || 1 : 1;
    player.src = server.tv(id, season, episode);
  }
};
