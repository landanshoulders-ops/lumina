const DEFAULT_TITLE = "StudyChase - Social Studies Science PE Language Arts Math Reading Spanish French And More";

const DISGUISE_PRESETS = {
  mcgraw: {
    title: "McGraw Hill",
    icon: "https://mheducation.com"
  },
  clever: {
    title: "Clever | Portal",
    icon: "https://clever.com"
  },
  google: {
    title: "Google",
    icon: "https://google.com"
  },
  drive: {
    title: "My Drive - Google Drive",
    icon: "https://gstatic.com"
  },
  canvas: {
    title: "Dashboard",
    icon: "https://cloudfront.net"
  },
  flocabulary: {
    title: "Flocabulary - Educational Hip-Hop",
    icon: "https://flocabulary.com"
  },
  wikipedia: {
    title: "Wikipedia",
    icon: "https://wikipedia.org"
  },
  classroom: {
    title: "Home - Classroom",
    icon: "https://gstatic.com"
  }
};

// Update Browser Tab Icon
window.updateFavicon = function (iconUrl) {
  let link = document.querySelector("link[rel*='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = iconUrl || "";
};

// Tab Disguise Presets
window.setDisguise = function (key) {
  const preset = DISGUISE_PRESETS[key];
  if (!preset) return;
  document.title = preset.title;
  window.updateFavicon(preset.icon);
  localStorage.setItem("mh_cloakTitle", preset.title);
  localStorage.setItem("mh_cloakIcon", preset.icon);
};

// Custom Cloak Title & Icon
window.applyCustomCloak = function () {
  const titleEl = document.getElementById("customCloakTitle");
  const iconEl = document.getElementById("customCloakIcon");
  const titleVal = titleEl ? titleEl.value.trim() : "";
  const iconVal = iconEl ? iconEl.value.trim() : "";

  if (!titleVal) {
    alert("Type a custom tab title first!");
    return;
  }

  document.title = titleVal;
  localStorage.setItem("mh_cloakTitle", titleVal);

  if (iconVal) {
    window.updateFavicon(iconVal);
    localStorage.setItem("mh_cloakIcon", iconVal);
  } else {
    localStorage.removeItem("mh_cloakIcon");
    window.updateFavicon("");
  }
};

// Reset Tab Disguise to StudyChase Default
window.resetDisguise = function () {
  localStorage.removeItem("mh_cloakTitle");
  localStorage.removeItem("mh_cloakIcon");
  document.title = DEFAULT_TITLE;
  window.updateFavicon("");
};

// Dark / Light Mode Toggle
window.toggleTheme = function () {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") !== "light";
  const newTheme = isDark ? "light" : "dark";
  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("mh_theme", newTheme);

  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.textContent = newTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  }
};

// Ambient Lighting Glow Toggle
window.toggleAmbient = function () {
  const light = document.getElementById("ambientLight");
  if (!light) return;
  const isOff = light.style.opacity === "0";
  light.style.opacity = isOff ? "1" : "0";
  localStorage.setItem("mh_ambient", isOff ? "on" : "off");
};

// Background Color Setter
window.setBgColor = function (color) {
  localStorage.removeItem("mh_wallpaper");
  localStorage.setItem("mh_bgColor", color);
  document.documentElement.style.setProperty("--bg-image", "none");
  document.documentElement.style.setProperty("--bg-color", color);
};

// Custom Wallpaper Image Upload
window.uploadWallpaper = function (event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
    localStorage.setItem("mh_wallpaper", dataUrl);
    document.documentElement.style.setProperty("--bg-image", `url('${dataUrl}')`);
  };
  reader.readAsDataURL(file);
};

// Reset Wallpaper & Color
window.resetWallpaper = function () {
  localStorage.removeItem("mh_wallpaper");
  localStorage.removeItem("mh_bgColor");
  document.documentElement.style.setProperty("--bg-image", "none");
  document.documentElement.style.removeProperty("--bg-color");
};

// Shared about:blank Cloak Opener
window.openCloakedTab = function (redirectUrl) {
  const win = window.open("about:blank", "_blank");
  if (!win) {
    alert("Pop-up blocked! Please allow pop-ups for this site so the Cloak button can open.");
    return;
  }

  const activeTitle = localStorage.getItem("mh_cloakTitle") || DEFAULT_TITLE;
  const activeIcon = localStorage.getItem("mh_cloakIcon") || "";
  const iconTag = activeIcon ? `<link rel="icon" href="${activeIcon}">` : "";

  const doc = win.document;
  doc.open();
  doc.write(`<!DOCTYPE html>
    <html>
    <head>
      <title>${activeTitle}</title>
      ${iconTag}
    </head>
    <body style="margin:0;overflow:hidden;background:#000;">
      <iframe src="${window.location.href}" style="width:100vw;height:100vh;border:none;"></iframe>
    </body>
    </html>`);
  doc.close();
  window.location.replace(redirectUrl || "https://google.com");
};

// Top Bar Cloak Button
window.cloakPage = function () {
  window.openCloakedTab("https://google.com");
};

// Settings Decoy Cloak Button
window.decoyCloak = function () {
  const decoySelect = document.getElementById("decoyDestination");
  const targetUrl = decoySelect ? decoySelect.value : "https://google.com";
  window.openCloakedTab(targetUrl);
};

// Live Clock Updater
function updateClock() {
  const clockEl = document.getElementById("liveClock");
  if (!clockEl) return;
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

// Restore Saved Settings
function applySavedSettings() {
  const savedTheme = localStorage.getItem("mh_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const savedColor = localStorage.getItem("mh_bgColor");
  if (savedColor) {
    document.documentElement.style.setProperty("--bg-color", savedColor);
  }

  const savedWallpaper = localStorage.getItem("mh_wallpaper");
  if (savedWallpaper) {
    document.documentElement.style.setProperty("--bg-image", `url('${savedWallpaper}')`);
  }

  const savedAmbient = localStorage.getItem("mh_ambient");
  const light = document.getElementById("ambientLight");
  if (light && savedAmbient === "off") {
    light.style.opacity = "0";
  }

  const savedTitle = localStorage.getItem("mh_cloakTitle");
  if (savedTitle) {
    document.title = savedTitle;
  }

  const savedIcon = localStorage.getItem("mh_cloakIcon");
  if (savedIcon) {
    window.updateFavicon(savedIcon);
  }

  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.textContent = savedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  }
}

// Wire Up All Buttons & Inputs Automatically Once Page Loads
document.addEventListener("DOMContentLoaded", () => {
  applySavedSettings();
  updateClock();
  setInterval(updateClock, 1000);

  // Backup listener for any [data-disguise] buttons
  document.querySelectorAll("[data-disguise]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.setDisguise(btn.getAttribute("data-disguise"));
    });
  });

  // Backup listener for any [data-color] swatches
  document.querySelectorAll("[data-color]").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      window.setBgColor(swatch.getAttribute("data-color"));
    });
  });
});
if (window.location.hash === "#docs") {
  const aboutBtn = document.querySelector(".tab-side-btn[onclick*='about']");
  if (aboutBtn) aboutBtn.click();
}
