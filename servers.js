// Create Movie Player
const player = document.createElement("div");
player.className = "movie-player";

player.innerHTML = `
  <div class="server-list">
    <button class="server-btn active">
      Server 1
    </button>
  </div>

  <div class="video-container">
    <iframe
      src="https://player.vidfast.vc/movie/550"
      title="Movie Player - Server 1"
      allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
      allowfullscreen>
    </iframe>
  </div>
`;

document.body.appendChild(player);
