const DEFAULT_TITLE = "StudyChase - Social Studies Science PE Language Arts Math Reading Spanish French And More";

const DISGUISE_PRESETS = {
  mcgraw: {
    name: "McGraw Hill",
    title: "McGraw Hill",
    icon: "https://google.com",
    accent: "#e11d48",
    subtitle: "ConnectED & Open Learning Portal",
    placeholder: "Search assignments, textbooks, or modules..."
  },
  clever: {
    name: "Clever",
    title: "Clever | Portal",
    icon: "https://google.com",
    accent: "#2563eb",
    subtitle: "District Single Sign-On Portal",
    placeholder: "Search your school apps and resources..."
  },
  google: {
    name: "Google",
    title: "Google",
    icon: "https://google.com",
    accent: "#4285f4",
    subtitle: "",
    placeholder: "Search Google or type a URL"
  },
  drive: {
    name: "Google Drive",
    title: "My Drive - Google Drive",
    icon: "https://google.com",
    accent: "#0f9d58",
    subtitle: "My Drive • Suggested Folders & Docs",
    placeholder: "Search in Drive"
  },
  canvas: {
    name: "Canvas",
    title: "Dashboard",
    icon: "https://google.com",
    accent: "#e63946",
    subtitle: "Published Courses • To Do List",
    placeholder: "Search courses, modules, or assignments..."
  },
  flocabulary: {
    name: "Flocabulary",
    title: "Flocabulary - Educational Hip-Hop",
    icon: "https://google.com",
    accent: "#f97316",
    subtitle: "Lessons • Vocabulary • Lyric Lab",
    placeholder: "Search lessons, standards, or topics..."
  },
  wikipedia: {
    name: "Wikipedia",
    title: "Wikipedia",
    icon: "https://google.com",
    accent: "#334155",
    subtitle: "The Free Encyclopedia",
    placeholder: "Search Wikipedia"
  },
  classroom: {
    name: "Google Classroom",
    title: "Home - Classroom",
    icon: "https://google.com",
    accent: "#16a34a",
    subtitle: "Enrolled Classes • Upcoming Work",
    placeholder: "Search classes or announcements..."
  }
};

window.openSettingsTab = function (tabName, btn) {
  document.querySelectorAll(".settings-tab-content").forEach(function (el) {
    el.classList.remove("active");
  });
  document.querySelectorAll(".tab-side-btn").forEach(function (b) {
    b.classList.remove("active");
  });
  const target = document.getElementById("tab-" + tabName);
  if (target) target.classList.add("active");
  if (btn) btn.classList.add("active");
};

window.saveSetting = function (key, value) {
  localStorage.setItem(key, value);
  syncSettingsUI();
};

window.updateFavicon = function (iconUrl) {
  let link = document.querySelector("link[rel*='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = iconUrl || "";
};

window.setDisguise = function (key) {
  const preset = DISGUISE_PRESETS[key];
  if (!preset) return;
  document.title = preset.title;
  window.updateFavicon(preset.icon);
  localStorage.setItem("mh_cloakKey", key);
  localStorage.setItem("mh_cloakTitle", preset.title);
  localStorage.setItem("mh_cloakIcon", preset.icon);
  localStorage.setItem("mh_autoDecoy", "true");
  syncSettingsUI();
};

window.applyCustomCloak = function () {
  const titleEl = document.getElementById("customCloakTitle");
  const iconEl = document.getElementById("customCloakIcon");
  const titleVal = titleEl ? titleEl.value.trim() : "";
  const iconVal = iconEl ? iconEl.value.trim() : "";

  if (!titleVal) {
    alert("Please enter a custom tab title first.");
    return;
  }
  document.title = titleVal;
  localStorage.setItem("mh_cloakKey", "custom");
  localStorage.setItem("mh_cloakTitle", titleVal);
  if (iconVal) {
    window.updateFavicon(iconVal);
    localStorage.setItem("mh_cloakIcon", iconVal);
  } else {
    localStorage.removeItem("mh_cloakIcon");
    window.updateFavicon("");
  }
};

window.resetDisguise = function () {
  localStorage.removeItem("mh_cloakKey");
  localStorage.removeItem("mh_cloakTitle");
  localStorage.removeItem("mh_cloakIcon");
  localStorage.setItem("mh_autoDecoy", "false");
  document.title = DEFAULT_TITLE;
  window.updateFavicon("");
  hideDecoyHomeScreen();
  syncSettingsUI();
};

// Auto-Decoy Home Screen When Tab Is Inactive
window.toggleAutoDecoy = function () {
  const current = localStorage.getItem("mh_autoDecoy") === "true";
  localStorage.setItem("mh_autoDecoy", (!current).toString());
  if (!current && !localStorage.getItem("mh_cloakKey")) {
    window.setDisguise("classroom");
  }
  syncSettingsUI();
};

function buildDecoyOverlay() {
  if (document.getElementById("autoDecoyOverlay")) return;
  const overlay = document.createElement("div");
  overlay.id = "autoDecoyOverlay";
  overlay.style.cssText =
    "display: none; position: fixed; inset: 0; z-index: 99999; background: #ffffff; color: #1e293b; font-family: Arial, sans-serif; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; text-align: center;";
  document.body.appendChild(overlay);
}

function showDecoyHomeScreen() {
  if (localStorage.getItem("mh_autoDecoy") !== "true") return;
  buildDecoyOverlay();

  const overlay = document.getElementById("autoDecoyOverlay");
  const key = localStorage.getItem("mh_cloakKey") || "google";
  const preset = DISGUISE_PRESETS[key] || {
    name: localStorage.getItem("mh_cloakTitle") || "Google",
    icon: localStorage.getItem("mh_cloakIcon") || "https://google.com",
    accent: "#2563eb",
    subtitle: "Student Portal",
    placeholder: "Search..."
  };

  const iconHtml = preset.icon
    ? '<img src="' + preset.icon + '" width="54" height="54" style="margin-bottom: 1rem; border-radius: 10px;" alt="" />'
    : "";

  overlay.innerHTML =
    '<div style="position:absolute;top:0;left:0;right:0;height:56px;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;padding:0 1.5rem;background:#f8fafc;">' +
      '<div style="display:flex;align-items:center;gap:0.6rem;font-weight:700;color:' + preset.accent + ';">' +
        (preset.icon ? '<img src="' + preset.icon + '" width="22" height="22" alt="" />' : "") +
        '<span>' + preset.name + '</span>' +
      '</div>' +
      '<span style="font-size:0.85rem;color:#64748b;">Signed in • Student Account</span>' +
    '</div>' +
    iconHtml +
    '<h1 style="font-size: 2.2rem; font-weight: 700; color: ' + preset.accent + '; margin-bottom: 0.4rem;">' + preset.name + '</h1>' +
    (preset.subtitle ? '<p style="color: #64748b; margin-bottom: 1.5rem; font-size: 0.95rem;">' + preset.subtitle + '</p>' : '<div style="height:1rem;"></div>') +
    '<div style="width: 100%; max-width: 520px; border: 1px solid #cbd5e1; border-radius: 999px; padding: 0.75rem 1.25rem; display: flex; align-items: center; box-shadow: 0 2px 10px rgba(0,0,0,0.06);">' +
      '<span style="color:#94a3b8;margin-right:0.65rem;">🔍</span>' +
      '<input type="text" placeholder="' + preset.placeholder + '" style="border:none;outline:none;width:100%;font-size:1rem;background:transparent;color:#0f172a;" />' +
    '</div>';

  overlay.style.display = "flex";
}

function hideDecoyHomeScreen() {
  const overlay = document.getElementById("autoDecoyOverlay");
  if (overlay) {
    overlay.style.display = "none";
  }
}

// Show decoy screen when leaving tab/window; automatically return to MediaHub when back
document.addEventListener("visibilitychange", function () {
  if (document.hidden) {
    showDecoyHomeScreen();
  } else {
    setTimeout(hideDecoyHomeScreen, 250);
  }
});

window.addEventListener("blur", function () {
  showDecoyHomeScreen();
});

window.addEventListener("focus", function () {
  setTimeout(hideDecoyHomeScreen, 250);
});

window.toggleClockFormat = function () {
  const is24 = localStorage.getItem("mh_clock24") === "true";
  localStorage.setItem("mh_clock24", (!is24).toString());
  updateClock();
};

window.toggleClockSeconds = function () {
  const hideSec = localStorage.getItem("mh_hideSeconds") === "true";
  localStorage.setItem("mh_hideSeconds", (!hideSec).toString());
  updateClock();
};

function updateClock() {
  const clockEl = document.getElementById("liveClock");
  if (!clockEl) return;
  const now = new Date();
  const use24 = localStorage.getItem("mh_clock24") === "true";
  const hideSec = localStorage.getItem("mh_hideSeconds") === "true";

  const options = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: !use24
  };
  if (!hideSec) options.second = "2-digit";

  clockEl.textContent = now.toLocaleTimeString([], options);
}

window.toggleTheme = function () {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") !== "light";
  const newTheme = isDark ? "light" : "dark";
  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("mh_theme", newTheme);
  syncSettingsUI();
};

window.toggleAmbient = function () {
  const light = document.getElementById("ambientLight");
  if (!light) return;
  const isOff = light.style.opacity === "0";
  light.style.opacity = isOff ? "1" : "0";
  localStorage.setItem("mh_ambient", isOff ? "on" : "off");
};

window.setBgColor = function (color) {
  localStorage.removeItem("mh_wallpaper");
  localStorage.setItem("mh_bgColor", color);
  document.documentElement.style.setProperty("--bg-image", "none");
  document.documentElement.style.setProperty("--bg-color", color);
};

window.uploadWallpaper = function (event) {
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
const DEFAULT_TITLE = "StudyChase - Social Studies Science PE Language Arts Math Reading Spanish French And More";

const DISGUISE_PRESETS = {
  mcgraw: { title: "McGraw Hill", icon: "https://mheducation.com" },
  clever: { title: "Clever | Portal", icon: "https://clever.com" },
  google: { title: "Google", icon: "https://google.com" },
  drive: { title: "My Drive - Google Drive", icon: "https://gstatic.com" },
  canvas: { title: "Dashboard", icon: "https://cloudfront.net" },
  flocabulary: { title: "Flocabulary - Educational Hip-Hop", icon: "https://flocabulary.com" },
  wikipedia: { title: "Wikipedia", icon: "https://wikipedia.org" },
  classroom: { title: "Home - Classroom", icon: "https://gstatic.com" }
};

window.openSettingsTab = function (tabName, btn) {
  document.querySelectorAll(".settings-tab-content").forEach(function (el) {
    el.classList.remove("active");
  });
  document.querySelectorAll(".tab-side-btn").forEach(function (b) {
    b.classList.remove("active");
  });
  const target = document.getElementById("tab-" + tabName);
  if (target) target.classList.add("active");
  if (btn) btn.classList.add("active");
};

window.saveSetting = function (key, value) {
  localStorage.setItem(key, value);
  syncSettingsUI();
};

window.updateFavicon = function (iconUrl) {
  let link = document.querySelector("link[rel*='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = iconUrl || "";
};

window.setDisguise = function (key) {
  const preset = DISGUISE_PRESETS[key];
  if (!preset) return;
  document.title = preset.title;
  window.updateFavicon(preset.icon);
  localStorage.setItem("mh_cloakTitle", preset.title);
  localStorage.setItem("mh_cloakIcon", preset.icon);
};

window.applyCustomCloak = function () {
  const titleEl = document.getElementById("customCloakTitle");
  const iconEl = document.getElementById("customCloakIcon");
  const titleVal = titleEl ? titleEl.value.trim() : "";
  const iconVal = iconEl ? iconEl.value.trim() : "";

  if (!titleVal) {
    alert("Please enter a custom tab title first.");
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

window.resetDisguise = function () {
  localStorage.removeItem("mh_cloakTitle");
  localStorage.removeItem("mh_cloakIcon");
  document.title = DEFAULT_TITLE;
  window.updateFavicon("");
};

window.toggleClockFormat = function () {
  const is24 = localStorage.getItem("mh_clock24") === "true";
  localStorage.setItem("mh_clock24", (!is24).toString());
  updateClock();
};

window.toggleClockSeconds = function () {
  const hideSec = localStorage.getItem("mh_hideSeconds") === "true";
  localStorage.setItem("mh_hideSeconds", (!hideSec).toString());
  updateClock();
};

function updateClock() {
  const clockEl = document.getElementById("liveClock");
  if (!clockEl) return;
  const now = new Date();
  const use24 = localStorage.getItem("mh_clock24") === "true";
  const hideSec = localStorage.getItem("mh_hideSeconds") === "true";

  const options = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: !use24
  };
  if (!hideSec) options.second = "2-digit";

  clockEl.textContent = now.toLocaleTimeString([], options);
}

window.toggleTheme = function () {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") !== "light";
  const newTheme = isDark ? "light" : "dark";
  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("mh_theme", newTheme);
  syncSettingsUI();
};

window.toggleAmbient = function () {
  const light = document.getElementById("ambientLight");
  if (!light) return;
  const isOff = light.style.opacity === "0";
  light.style.opacity = isOff ? "1" : "0";
  localStorage.setItem("mh_ambient", isOff ? "on" : "off");
};

window.setBgColor = function (color) {
  localStorage.removeItem("mh_wallpaper");
  localStorage.setItem("mh_bgColor", color);
  document.documentElement.style.setProperty("--bg-image", "none");
  document.documentElement.style.setProperty("--bg-color", color);
};

window.uploadWallpaper = function (event) {
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
    localStorage.setItem("mh_wallpaper", dataUrl);
    document.documentElement.style.setProperty("--bg-image", "url('" + dataUrl + "')");
  };
  reader.readAsDataURL(file);
};

window.resetWallpaper = function () {
  localStorage.removeItem("mh_wallpaper");
  localStorage.removeItem("mh_bgColor");
  document.documentElement.style.setProperty("--bg-image", "none");
  document.documentElement.style.removeProperty("--bg-color");
};

window.openCloakedTab = function (redirectUrl) {
  const win = window.open("about:blank", "_blank");
  if (!win) {
    alert("Please allow pop-ups to use the Cloak button.");
    return;
  }
  const activeTitle = localStorage.getItem("mh_cloakTitle") || DEFAULT_TITLE;
  const activeIcon = localStorage.getItem("mh_cloakIcon") || "";
  const iconTag = activeIcon ? '<link rel="icon" href="' + activeIcon + '">' : "";

  const doc = win.document;
  doc.open();
  doc.write(
    "<!DOCTYPE html><html><head><title>" +
      activeTitle +
      "</title>" +
      iconTag +
      '</head><body style="margin:0;overflow:hidden;background:#000;"><iframe src="' +
      window.location.href +
      '" style="width:100vw;height:100vh;border:none;"></iframe></body></html>'
  );
  doc.close();
  window.location.replace(redirectUrl || "https://google.com");
};

window.cloakPage = function () {
  window.openCloakedTab("https://google.com");
};

window.decoyCloak = function () {
  const sel = document.getElementById("decoyDestination");
  const targetUrl = sel ? sel.value : "https://google.com";
  window.openCloakedTab(targetUrl);
};

window.triggerPanic = function () {
  const panicUrl = localStorage.getItem("mh_panicUrl") || "https://google.com";
  window.location.replace(panicUrl);
};

window.toggleAntiClose = function () {
  const current = localStorage.getItem("mh_antiClose") === "true";
  localStorage.setItem("mh_antiClose", (!current).toString());
  syncSettingsUI();
};

window.toggleAutoCloak = function () {
  const current = localStorage.getItem("mh_autoCloak") === "true";
  localStorage.setItem("mh_autoCloak", (!current).toString());
  syncSettingsUI();
};

window.addEventListener("beforeunload", function (e) {
  if (localStorage.getItem("mh_antiClose") === "true") {
    e.preventDefault();
    e.returnValue = "";
  }
});

window.exportSettings = function () {
  const data = JSON.stringify(localStorage, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mediahub-settings-backup.json";
  a.click();
  URL.revokeObjectURL(url);
};

window.clearAllData = function () {
  if (confirm("Reset all MediaHub settings, wallpapers, and disguises?")) {
    localStorage.clear();
    location.reload();
  }
};

document.addEventListener("keydown", function (e) {
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

  const panicKey = localStorage.getItem("mh_panicKey") || "`";
  if (e.key === panicKey) {
    e.preventDefault();
    window.triggerPanic();
  }

  if (e.altKey && e.key.toLowerCase() === "c") {
    e.preventDefault();
    window.cloakPage();
  }

  if (e.altKey && e.key.toLowerCase() === "t") {
    e.preventDefault();
    window.toggleTheme();
  }

  if (e.altKey && e.key.toLowerCase() === "s") {
    e.preventDefault();
    window.location.href = "extras.html";
  }
});

function syncSettingsUI() {
  const savedTheme = localStorage.getItem("mh_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) themeBtn.textContent = savedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";

  const antiCloseBtn = document.getElementById("antiCloseBtn");
  if (antiCloseBtn) {
    const on = localStorage.getItem("mh_antiClose") === "true";
    antiCloseBtn.textContent = on ? "Disable Anti-Close" : "Enable Anti-Close";
  }

  const autoCloakBtn = document.getElementById("autoCloakBtn");
  if (autoCloakBtn) {
    const on = localStorage.getItem("mh_autoCloak") === "true";
    autoCloakBtn.textContent = on ? "Disable Auto-Cloak" : "Enable Auto-Cloak";
  }

  const panicKeyInput = document.getElementById("panicKeyInput");
  const savedPanicKey = localStorage.getItem("mh_panicKey") || "`";
  if (panicKeyInput) panicKeyInput.value = savedPanicKey;

  const shortcutDisplay = document.getElementById("shortcutPanicDisplay");
  if (shortcutDisplay) shortcutDisplay.textContent = savedPanicKey;

  const panicUrlInput = document.getElementById("panicUrlInput");
  if (panicUrlInput) panicUrlInput.value = localStorage.getItem("mh_panicUrl") || "https://google.com";

  const searchSelect = document.getElementById("searchEngineSelect");
  if (searchSelect && localStorage.getItem("mh_searchEngine")) {
    searchSelect.value = localStorage.getItem("mh_searchEngine");
  }

  const serverSelect = document.getElementById("defaultServerSelect");
  if (serverSelect && localStorage.getItem("mh_defaultServer")) {
    serverSelect.value = localStorage.getItem("mh_defaultServer");
  }
}

function applySavedSettings() {
// Floating "Back to Top" Button Across All Pages
document.addEventListener("DOMContentLoaded", function () {
  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.textContent = "↑ Top";
  topBtn.style.cssText =
    "display:none;position:fixed;bottom:92px;right:24px;z-index:85;padding:0.55rem 1rem;border-radius:999px;border:1px solid var(--border);background:var(--surface);backdrop-filter:blur(16px);color:var(--text-main);font-weight:700;font-size:0.85rem;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,0.35);transition:transform 0.2s ease;";

  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.body.appendChild(topBtn);

  window.addEventListener("scroll", function () {
    topBtn.style.display = window.scrollY > 320 ? "block" : "none";
  });
});
window.setAccentColor = function (hexColor, glowColor) {
  localStorage.setItem("mh_accentColor", hexColor);
  localStorage.setItem("mh_accentGlow", glowColor || "rgba(245, 158, 11, 0.35)");
  document.documentElement.style.setProperty("--accent", hexColor);
  document.documentElement.style.setProperty("--accent-glow", glowColor || "rgba(245, 158, 11, 0.35)");
};

// Restore saved accent color on page load
(function () {
  const savedAccent = localStorage.getItem("mh_accentColor");
  const savedGlow = localStorage.getItem("mh_accentGlow");
  if (savedAccent) document.documentElement.style.setProperty("--accent", savedAccent);
  if (savedGlow) document.documentElement.style.setProperty("--accent-glow", savedGlow);
})();
window.launchWebApp = function (targetUrl) {
  window.open(targetUrl, "_blank", "noopener,noreferrer");
};
