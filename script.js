
// 8. Tab Cloaker & about:blank Launcher (Saves automatically)
function setCloak(title, iconUrl) {
  document.title = title;
  document.getElementById('favicon').href = iconUrl;
  localStorage.setItem('velo-cloak', JSON.stringify({ title, iconUrl }));
}

function openCloaked() {
  const win = window.open('about:blank', '_blank');
  if (win) {
    const iframe = win.document.createElement('iframe');
    iframe.style.cssText = 'width:100%; height:100%; border:none; position:fixed; inset:0;';
    iframe.src = window.location.href;
    win.document.body.appendChild(iframe);
  }
}

// 9. Panic Key (Press ESC to redirect immediately)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.location.replace('https://google.com');
  }
});

// Load saved theme, wallpaper & cloak when page opens
window.onload = () => {
  const savedTheme = JSON.parse(localStorage.getItem('velo-theme'));
  if (savedTheme) setTheme(savedTheme.bgColor, savedTheme.accentColor);
  
  const savedWallpaper = localStorage.getItem('velo-wallpaper');
  if (savedWallpaper) document.body.style.backgroundImage = `url('${savedWallpaper}')`;

  const savedCloak = JSON.parse(localStorage.getItem('velo-cloak'));
  if (savedCloak) setCloak(savedCloak.title, savedCloak.iconUrl);
};
