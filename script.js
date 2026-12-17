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
