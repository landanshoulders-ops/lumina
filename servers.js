let currentServer = 0;

const servers = [
  {
    name: "Server 1 (VidFast)",
    movie: (id) => `https://vidfast.pro{id}?theme=6366f1&autoPlay=true`,
    tv: (id, s, e) => `https://vidfast.pro{id}/${s}/${e}?theme=6366f1&autoPlay=true&nextButton=true&autoNext=true`
  },
  {
    name: "Server 2 (VidFast Alt)",
    movie: (id) => `https://vidfast.vc{id}?theme=6366f1&autoPlay=true`,
    tv: (id, s, e) => `https://vidfast.vc{id}/${s}/${e}?theme=6366f1&autoPlay=true`
  },
  {
    name: "Server 3 (VidSrc)",
    movie: (id) => `https://vidsrc.xyz{id}`,
    tv: (id, s, e) => `https://vidsrc.xyz{id}/${s}-${e}`
  },
  {
    name: "Server 4 (2Embed)",
    movie: (id) => `https://2embed.cc{id}`,
    tv: (id, s, e) => `https://2embed.cc{id}&s=${s}&e=${e}`
  },
  {
    name: "Server 5 (AutoEmbed)",
    movie: (id) => `https://autoembed.cc{id}`,
    tv: (id, s, e) => `https://autoembed.cc{id}/${s}/${e}`
  },
  {
    name: "Server 6 (MultiEmbed)",
    movie: (id) => `https://multiembed.mov{id}&tmdb=1`,
    tv: (id, s, e) => `https://multiembed.mov{id}&tmdb=1&s=${s}&e=${e}`
  }
];

function renderServerButtons(type) {
  const container = document.getElementById("serverButtons");
  if (!container) return;
  container.innerHTML = "";

  servers.forEach((server, index) => {
    const btn = document.createElement("button");
    btn.className = `nav-btn server-btn ${index === currentServer ? "active" : ""}`;
    btn.textContent = server.name;
    btn.onclick = () => {
      currentServer = index;
      document.querySelectorAll(".server-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      loadMedia(type);
    };
    container.appendChild(btn);
  });
}

function loadMedia(type) {
  const idInput = document.getElementById("mediaId");
  const player = document.getElementById("mediaPlayer");
  if (!idInput || !player) return;

  const id = idInput.value.trim();
  if (!id) return;

  const server = servers[currentServer];
  if (type === "movie") {
    player.src = server.movie(id);
  } else {
    const season = document.getElementById("seasonNum")?.value || 1;
    const episode = document.getElementById("episodeNum")?.value || 1;
    player.src = server.tv(id, season, episode);
  }
}
