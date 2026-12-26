const STORAGE_KEY = "cocoa_series_tracker_v1";
    const PREFS_KEY = "shashati_prefs_v1";
    const LEGACY_PREFS_KEYS = ["cocoa_series_prefs_v1", "cocoa_prefs_v1"];
    (function shMigrateLegacyPrefs() {
      try {
        let merged = null;
        const curRaw = localStorage.getItem(PREFS_KEY);
        if (curRaw) {
          try { merged = JSON.parse(curRaw); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("prefsMigrateParse", e); }
        }
        let changed = false;
        for (const lk of LEGACY_PREFS_KEYS) {
          const raw = localStorage.getItem(lk);
          if (!raw) continue;
          try {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
              if (!merged || typeof merged !== "object") {
                merged = Object.assign({}, parsed);
                changed = true;
              } else {
                for (const k of Object.keys(parsed)) {
                  if (merged[k] === undefined || merged[k] === null || merged[k] === "") {
                    merged[k] = parsed[k];
                    changed = true;
                  }
                }
              }
            }
          } catch (e) { if (typeof window.shLogError === "function") window.shLogError("prefsMigrateLegacy", e); }
        }
        if (changed && merged) {
          localStorage.setItem(PREFS_KEY, JSON.stringify(merged));
          for (const lk of LEGACY_PREFS_KEYS) {
            try { localStorage.removeItem(lk); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("prefsMigrateClean", e); }
          }
        }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("prefsMigrate", e); }
    })();

    const THEMES = [
      {
        id: "shashati_aurora",
        name: "تدرج شاشتي (الافتراضي)",
        desc: "متناغم مع أيقونة التطبيق بتدرج فيروزي سماوي",
        swatches: ["#0c141b", "#f3fafb", "#000000", "#2eceb0"],
        modes: { dark: true, light: true, oled: true }
      },
      {
        id: "obsidian_amber",
        name: "الكهرمان",
        desc: "دافئ سينمائي متوازن للأوضاع الثلاثة",
        swatches: ["#0f1115", "#f4f6f9", "#000000", "#e5a95c"],
        modes: { dark: true, light: true, oled: true }
      },
      {
        id: "jade_coastal",
        name: "اليشم الساحلي",
        desc: "زمردي هادئ مريح للقراءة الطويلة",
        swatches: ["#0c1312", "#f2f7f5", "#000000", "#34d399"],
        modes: { dark: true, light: true, oled: true }
      },
      {
        id: "arctic_steel",
        name: "الفولاذ القطبي",
        desc: "كحلي وأزرق فولاذي حاد وواضح",
        swatches: ["#0c111a", "#f1f5f9", "#000000", "#60a5fa"],
        modes: { dark: true, light: true, oled: true }
      },
      {
        id: "royal_plum",
        name: "البنفسجي الملكي",
        desc: "إحساس سينمائي فاخر بتباين عال",
        swatches: ["#100d17", "#f5f3fa", "#000000", "#a78bfa"],
        modes: { dark: true, light: true, oled: true }
      },
      {
        id: "terracotta_copper",
        name: "النحاس الدافئ",
        desc: "إسبريسو ليلا وورق كريمي دافئ نهارا",
        swatches: ["#130e0b", "#f7f1e8", "#000000", "#fb923c"],
        modes: { dark: true, light: true, oled: true }
      },
      {
        id: "velvet_rose",
        name: "الياقوتي المخملي",
        desc: "طابع جريء وأنيق دون تشبّع مزعج",
        swatches: ["#140d11", "#fbf2f5", "#000000", "#fb7185"],
        modes: { dark: true, light: true, oled: true }
      }
    ];
    const VALID_COLOR_MODES = new Set(["dark", "light", "oled"]);

    const FONTS = [
      { id: "Cairo", label: "Cairo — عصري متوازن" },
      { id: "Tajawal", label: "Tajawal — هندسي ناعم" },
      { id: "IBM Plex Sans Arabic", label: "IBM Plex — تقني واضح" },
      { id: "Readex Pro", label: "Readex Pro — قراءة مريحة" },
      { id: "Noto Sans Arabic", label: "Noto Sans — أنيق قياسي" },
      { id: "Almarai", label: "Almarai — صاف وعملي" },
      { id: "Amiri", label: "Amiri — كلاسيكي أدبي" }
    ];

    const PLATFORMS = [
      { id: "ALL", label: "الكل", color: "#cfa36a" },
      { id: "Fandango", label: "Fandango", color: "#ff7300" },
      { id: "Apple TV+", label: "Apple TV+", color: "#e5e5e5" },
      { id: "Crunchyroll", label: "Crunchyroll", color: "#F47521" },
      { id: "Netflix", label: "Netflix", color: "#e50914" },
      { id: "Prime Video", label: "Prime Video", color: "#00a8e1" },
      { id: "Disney+", label: "Disney+", color: "#1d63ed" },
      { id: "HBO Max", label: "HBO Max", color: "#8c62d9" },
      { id: "Peacock", label: "Peacock", color: "#f5c518" },
      { id: "Hulu", label: "Hulu", color: "#1ce783" },
      { id: "Paramount+", label: "Paramount+", color: "#0064ff" },
      { id: "AMC+", label: "AMC+", color: "#8a99ad" },
      { id: "Acorn TV", label: "Acorn TV", color: "#4db8a3" },
      { id: "Other", label: "أخرى / تلفزيون", color: "#9c8f80" }
    ];

    const STATUS_LABELS = {
      watching: { label: "أتابعه حاليا", cls: "badge-amber" },
      completed: { label: "مكتمل", cls: "badge-sage" },
      planned: { label: "قائمة الانتظار", cls: "" },
      paused: { label: "متوقف مؤقتا", cls: "badge-rose" }
    };

    const INITIAL_SERIES = [];

    let prefs = { theme: "shashati_aurora", font: "Cairo", fontScale: "1", autoBackupOnClose: false, gistToken: "", gistId: "", gistAutoSync: false, gistLastSync: "", tmdbKey: "", omdbKey: "", customWatchUrl: "", prefsUpdatedAt: 0, syncAppearance: false };
    function getTmdbKey() { return (typeof prefs !== "undefined" && prefs && prefs.tmdbKey ? String(prefs.tmdbKey) : "").trim(); }
    function getOmdbKey() { return (typeof prefs !== "undefined" && prefs && prefs.omdbKey ? String(prefs.omdbKey) : "").trim(); }
    let state = {
      series: [], statusFilter: "all", platformFilter: "ALL", search: "",
      sort: "recent", viewMode: "rows", heroId: null, visibleCount: 24,
      importMode: "replace", syncRunning: false, syncStop: false, dirtySinceExport: false,
      fileHandle: null, lastLinkedSave: ""
    };

    function applyPrefs() {
      if (!THEMES.some((t) => t.id === prefs.theme)) prefs.theme = THEMES[0].id;
      if (!VALID_COLOR_MODES.has(prefs.colorMode)) prefs.colorMode = "dark";
      document.documentElement.setAttribute("data-theme", prefs.theme);
      document.documentElement.setAttribute("data-mode", prefs.colorMode);
      document.querySelectorAll("[data-mode-pick]").forEach((btn) => {
        const active = btn.getAttribute("data-mode-pick") === prefs.colorMode;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (typeof FONTS !== "undefined" && Array.isArray(FONTS) && !FONTS.some((f) => f.id === prefs.font)) prefs.font = FONTS[0].id;
      document.documentElement.style.setProperty("--app-font", `'${prefs.font}'`);
      document.documentElement.style.setProperty("--font-scale", prefs.fontScale || "1");
      const _fsEl = document.getElementById("fontScaleSelect"); if (_fsEl) _fsEl.value = prefs.fontScale || "1";
      const _abEl = document.getElementById("autoBackupOnClose"); if (_abEl) _abEl.checked = Boolean(prefs.autoBackupOnClose);
      const gt = document.getElementById("gistTokenInput");
      const gi = document.getElementById("gistIdInput");
      const ga = document.getElementById("gistAutoSync");
      if (gt) gt.value = prefs.gistToken || "";
      if (gi) gi.value = prefs.gistId || "";
      if (ga) ga.checked = Boolean(prefs.gistAutoSync);
      updateGistUi();
      renderThemePicker();
      renderFontPicker();
      requestAnimationFrame(positionTabSlider);
    }

    // IndexedDB asynchronous storage (with automatic localStorage migration & fallback)
    const IDB_NAME = "ShashatiDB";
    const IDB_STORE = "kv";
    let idbHandle = null;

    function openIDB() {
      return new Promise((resolve) => {
        if (!window.indexedDB) { resolve(null); return; }
        try {
          const req = indexedDB.open(IDB_NAME, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch (e) { resolve(null); }
      });
    }

    function idbGet(key) {
      return new Promise((resolve) => {
        if (!idbHandle) { resolve(undefined); return; }
        try {
          const tx = idbHandle.transaction(IDB_STORE, "readonly");
          const req = tx.objectStore(IDB_STORE).get(key);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(undefined);
        } catch (e) { resolve(undefined); }
      });
    }

    function idbSet(key, val) {
      if (!idbHandle) return;
      try {
        const tx = idbHandle.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(val, key);
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
    }

    function loadPrefs() {
      try {
        const raw = localStorage.getItem(PREFS_KEY);
        if (raw) Object.assign(prefs, JSON.parse(raw));
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      applyPrefs();
    }

    function savePrefs(stamp = true) {
      if (stamp) prefs.prefsUpdatedAt = Date.now();
      try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      idbSet("prefs", { theme: prefs.theme, font: prefs.font, fontScale: prefs.fontScale, autoBackupOnClose: prefs.autoBackupOnClose, layout: prefs.layout || "classic", gridDensity: prefs.gridDensity || "balanced", prefsUpdatedAt: Number(prefs.prefsUpdatedAt) || 0 });
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) { state.series = parsed; return; }
        }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      state.series = JSON.parse(JSON.stringify(INITIAL_SERIES));
      saveState(false);
    }

    async function hydrateFromIDB() {
      idbHandle = await openIDB();
      if (!idbHandle) return;
      const savedPrefs = await idbGet("prefs");
      if (savedPrefs && typeof savedPrefs === "object") {
        const localTs = Number(prefs.prefsUpdatedAt) || 0;
        const idbTs = Number(savedPrefs.prefsUpdatedAt) || 0;
        if (idbTs > localTs) {
          Object.assign(prefs, savedPrefs);
          try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
          applyPrefs();
        }
      }
      const savedSeries = await idbGet("series");
      if (Array.isArray(savedSeries) && savedSeries.length > 0) {
        const maxTs = (arr) => arr.reduce((m, x) => Math.max(m, Number(x && x.updatedAt) || 0), 0);
        if (!state.series.length || maxTs(savedSeries) > maxTs(state.series)) {
          state.series = savedSeries.map(normalizeSeriesRecord).filter(Boolean);
          renderAll();
          window.shRenderTonightShelf?.();
        }
      } else {
        // Migrate existing localStorage snapshot into IndexedDB once
        idbSet("series", state.series);
        idbSet("prefs", { theme: prefs.theme, font: prefs.font, fontScale: prefs.fontScale, autoBackupOnClose: prefs.autoBackupOnClose, layout: prefs.layout || "classic", gridDensity: prefs.gridDensity || "balanced", prefsUpdatedAt: Number(prefs.prefsUpdatedAt) || 0 });
      }
    }

    function buildBackupPayload() {
      const safePrefs = { theme: prefs.theme, font: prefs.font, fontScale: prefs.fontScale, autoBackupOnClose: prefs.autoBackupOnClose, layout: prefs.layout || "classic", prefsUpdatedAt: Number(prefs.prefsUpdatedAt) || 0 };
      let historyArr = [];
      try { const h = JSON.parse(localStorage.getItem("shashati_history_v1") || "[]"); if (Array.isArray(h)) historyArr = h.slice(0, 250); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      let deletedMap = {};
      try { deletedMap = JSON.parse(localStorage.getItem("shashati_deleted_v1") || "{}") || {}; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      let remindersArr = [];
      try { const r = JSON.parse(localStorage.getItem("shashati_reminders_v1") || "[]"); if (Array.isArray(r)) remindersArr = r; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      let streakObj = {};
      try { streakObj = JSON.parse(localStorage.getItem("shashati_streak_v1") || "{}") || {}; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      return { app: "Shashati Series Tracker", version: 2, exportedAt: new Date().toISOString(), prefs: safePrefs, series: state.series, history: historyArr, deleted: deletedMap, collections: Array.isArray(prefs.collections) ? prefs.collections : [], annualGoal: Number(prefs.annualGoal) || 24, reminders: remindersArr, streak: streakObj, movies: (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) ? _mvState.movies : [], deletedMovies: (() => { try { return JSON.parse(localStorage.getItem("shashati_mv_deleted_v1") || "{}") || {}; } catch (e) { return {}; } })() };
    }

    async function writeToLinkedFile(silent = true) {
      if (!state.fileHandle) return false;
      try {
        const writable = await state.fileHandle.createWritable();
        await writable.write(JSON.stringify(buildBackupPayload(), null, 2));
        await writable.close();
        state.dirtySinceExport = false;
        state.lastLinkedSave = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
        updateLinkedStatus();
        if (!silent) showToast("تم الحفظ مباشرة في ملفك المختار");
        return true;
      } catch (e) {
        if (!silent) showToast("تعذر الحفظ في الملف المرتبط");
        return false;
      }
    }

    function updateLinkedStatus() {
      const box = document.getElementById("linkedFileStatus");
      const btn = document.getElementById("saveNowToLinkedBtn");
      if (state.fileHandle) {
        box.textContent = `ملف الحفظ المرتبط: ${state.fileHandle.name}${state.lastLinkedSave ? " — آخر حفظ: " + state.lastLinkedSave : ""}`;
        box.classList.add("show");
        btn.style.display = "inline-flex";
      } else {
        box.classList.remove("show");
        btn.style.display = "none";
      }
    }

    function saveState(markDirty = true) {
      idbSet("series", state.series);
      try { (window.shSafeStorage ? window.shSafeStorage.set : localStorage.setItem.bind(localStorage))(STORAGE_KEY, JSON.stringify(state.series)); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      if (markDirty) {
        state.dirtySinceExport = true;
        if (state.fileHandle) writeToLinkedFile(true);
        if (prefs.gistAutoSync && prefs.gistToken) scheduleGistPush();
      }
    }

    function downloadBackupFile() {
      const blob = new Blob([JSON.stringify(buildBackupPayload(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `shashati-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      state.dirtySinceExport = false;
    }

    function showToast(msg, actionLabel = "", onAction = null) {
      const wrap = document.getElementById("toastWrap");
      const t = document.createElement("div");
      t.className = "toast";
      const span = document.createElement("span");
      span.textContent = msg;
      t.appendChild(span);
      if (actionLabel && typeof onAction === "function") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "toast-undo-btn";
        btn.textContent = actionLabel;
        btn.addEventListener("click", () => {
          onAction();
          t.remove();
        });
        t.appendChild(btn);
      }
      wrap.appendChild(t);
      const dur = actionLabel ? 6000 : 2800;
      setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity 0.25s"; setTimeout(() => t.remove(), 260); }, dur);
    }

    function esc(s) { return String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"); }
    function shSafeNavUrl(raw) {
      const u = String(raw ?? "").trim();
      if (!u) return "";
      try {
        const parsed = new URL(u);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
      } catch (e) {}
      return "";
    }
    function shSafeImgUrl(raw) {
      const u = String(raw ?? "").trim();
      if (!u) return "";
      if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,[A-Za-z0-9+/=\s]+$/i.test(u)) return u;
      if (/^\.\/(?!\.\.)[A-Za-z0-9_\-./?=&]+$/.test(u)) return u;
      return shSafeNavUrl(u);
    }
    function safeCssUrl(raw) {
      const u = shSafeImgUrl(raw);
      if (!u) return "";
      return u.replace(/[\\'"()\r\n]/g, (ch) => "%" + ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"));
    }
    window.shSafeNavUrl = shSafeNavUrl;
    window.shSafeImgUrl = shSafeImgUrl;
    window.safeCssUrl = safeCssUrl;
    window.shSafeUrl = function(raw) {
      const u = String(raw ?? "").trim();
      if (!u) return "";
      if (/^data:image\/svg/i.test(u)) return "";
      return shSafeImgUrl(u);
    };
    function sanitizePlainObject(obj) {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return {};
      const out = Object.create(null);
      for (const k of Object.keys(obj)) {
        if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
        const v = obj[k];
        if (v && typeof v === "object" && !Array.isArray(v)) out[k] = sanitizePlainObject(v);
        else out[k] = v;
      }
      return out;
    }
    function sanitizeImportedPrefs(rawPrefs) {
      const src = sanitizePlainObject(rawPrefs);
      const allowed = ["theme", "font", "fontScale", "layout", "gridDensity", "autoBackupOnClose", "prefsUpdatedAt"];
      const out = {};
      for (const k of allowed) {
        if (k in src && src[k] !== undefined) out[k] = src[k];
      }
      return out;
    }
    function getSafeExportPrefs() {
      return {
        theme: prefs.theme,
        font: prefs.font,
        fontScale: prefs.fontScale,
        autoBackupOnClose: prefs.autoBackupOnClose,
        layout: prefs.layout || "classic",
        gridDensity: prefs.gridDensity || "balanced",
        prefsUpdatedAt: Number(prefs.prefsUpdatedAt) || 0
      };
    }
    function normalizeSeriesRecord(raw) {
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
      const it = sanitizePlainObject(raw);
      const title = String(it.title ?? "").trim().slice(0, 200);
      if (!title) return null;
      const clampNum = (v, min, max, fallback) => {
        const n = Number(v);
        return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
      };
      const cleanObj = Object.assign({}, it);
      cleanObj.title = title;
      cleanObj.season = Math.round(clampNum(it.season, 1, 100, 1));
      cleanObj.episode = Math.round(clampNum(it.episode, 0, 9999, 0));
      if (it.rating !== undefined && it.rating !== "" && it.rating !== null) {
        cleanObj.rating = clampNum(it.rating, 0, 10, 0);
      }
      if (it.personalRating !== undefined && it.personalRating !== "" && it.personalRating !== null) {
        cleanObj.personalRating = clampNum(it.personalRating, 0, 10, 0);
      }
      if (cleanObj.cover) cleanObj.cover = shSafeImgUrl(cleanObj.cover);
      if (cleanObj.coverFull) cleanObj.coverFull = shSafeImgUrl(cleanObj.coverFull);
      if (cleanObj.backdrop) cleanObj.backdrop = shSafeImgUrl(cleanObj.backdrop);
      if (cleanObj.poster) cleanObj.poster = shSafeImgUrl(cleanObj.poster);
      if (cleanObj.watchUrl) cleanObj.watchUrl = shSafeNavUrl(cleanObj.watchUrl);
      if (cleanObj.imdbId && !/^tt\d+$/i.test(String(cleanObj.imdbId).trim())) cleanObj.imdbId = "";
      return cleanObj;
    }
    function getImdbUrl(item) { return (item.imdbId && /^tt\d+$/i.test(item.imdbId.trim())) ? `https://www.imdb.com/title/${item.imdbId.trim()}/` : `https://www.imdb.com/find/?q=${encodeURIComponent(item.title)}&s=tt&ttype=tv`; }
    function formatSE(item) { return `S${String(item.season||1).padStart(2,"0")} • E${String(item.episode||0).padStart(2,"0")}`; }
    function getInitials(title) {
      const w = String(title || "TV").replace(/[^A-Za-z0-9\s]/g, "").trim().split(/\s+/).filter(Boolean);
      return w.length >= 2 ? (w[0][0] + w[1][0]).toUpperCase() : (w[0] || "TV").slice(0, 2).toUpperCase();
    }
    function mapNetworkToPlatform(name) {
      if (!name) return null;
      const n = name.toLowerCase();
      if (n.includes("apple tv")) return "Apple TV+";
      if (n.includes("crunchyroll") || n.includes("funimation") || n.includes("hidive")) return "Crunchyroll";
      if (n.includes("netflix")) return "Netflix";
      if (n.includes("amazon") || n.includes("prime video")) return "Prime Video";
      if (n.includes("disney")) return "Disney+";
      if (n.includes("hbo") || n === "max" || n.includes("cinemax")) return "HBO Max";
      if (n.includes("peacock")) return "Peacock";
      if (n.includes("hulu")) return "Hulu";
      if (n.includes("paramount")) return "Paramount+";
      if (n.includes("amc")) return "AMC+";
      if (n.includes("acorn")) return "Acorn TV";
      if (n.includes("fandango")) return "Fandango";
      return null;
    }

    function renderThemePicker() {
      document.getElementById("themeGrid").innerHTML = THEMES.map((t) => `
        <button type="button" class="theme-card ${prefs.theme === t.id ? "active" : ""}" data-theme-pick="${t.id}">
          <div class="swatch-row">${t.swatches.map((c) => `<span class="swatch-dot" style="background:${c};"></span>`).join("")}</div>
          <div class="theme-name">${t.name}</div>
          <div class="theme-desc">${t.desc}</div>
        </button>`).join("");
    }

    function renderFontPicker() {
      document.getElementById("fontGrid").innerHTML = FONTS.map((f) => `
        <button type="button" class="font-card ${prefs.font === f.id ? "active" : ""}" data-font-pick="${esc(f.id)}">
          <div class="font-sample" style="font-family:'${esc(f.id)}', sans-serif;">شاشتي — متابعة المسلسلات</div>
          <div class="font-label">${esc(f.label)}</div>
        </button>`).join("");
    }

    function positionTabSlider() {
      const track = document.getElementById("statusTabs");
      const slider = document.getElementById("tabSlider");
      const activeBtn = track.querySelector(".tab-btn.active");
      if (!track || !slider || !activeBtn) return;
      const tr = track.getBoundingClientRect(), br = activeBtn.getBoundingClientRect();
      slider.style.width = `${br.width}px`; slider.style.left = "0px";
      slider.style.transform = `translateX(${br.left - tr.left}px)`;
    }


    // === Smart Search Engine v2 (Arabic Normalization + Numerals + Multi-token Highlight + Damerau-Fuzzy + Relevance Scoring + AR/EN Operators) ===
    const SH_RECENT_SEARCH_KEY = "shashati_recent_searches_v1";
    const _SH_EAST_AR_NUMS = "٠١٢٣٤٥٦٧٨٩";
    const _SH_PERSIAN_NUMS = "۰۱۲۳۴۵۶۷۸۹";
    window.shNormSearch = function(val) {
      let s = String(val || "");
      s = s.replace(/[٠-٩]/g, (d) => String(_SH_EAST_AR_NUMS.indexOf(d)));
      s = s.replace(/[۰-۹]/g, (d) => String(_SH_PERSIAN_NUMS.indexOf(d)));
      return s
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670\u0640\u200B-\u200F\uFEFF]/g, "")
        .replace(/[أإآٱ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/ؤ/g, "و")
        .replace(/ئ/g, "ي")
        .replace(/[«»"'`،؛:؟!.,()\[\]{}\/\\\-_–—]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    };
    const _SH_SYNONYM_GROUPS = [
      ["اكشن", "action"],
      ["رعب", "horror"],
      ["خيال علمي", "ساي فاي", "scifi", "sci fi", "science fiction"],
      ["كوميديا", "كوميدي", "comedy"],
      ["دراما", "drama"],
      ["غموض", "mystery"],
      ["اثاره", "تشويق", "thriller"],
      ["جريمه", "crime"],
      ["فانتازيا", "خيال", "fantasy"],
      ["انمي", "anime"],
      ["وثايقي", "وثائقي", "documentary"],
      ["رومانسي", "رومانسيه", "romance"],
      ["مغامره", "مغامرات", "adventure"],
      ["عايلي", "عائلي", "family"],
      ["تاريخي", "history", "historical"],
      ["حرب", "war"],
      ["نتفلكس", "نيتفلكس", "netflix"],
      ["ابل", "apple", "apple tv"],
      ["ديزني", "disney", "disney plus"],
      ["برايم", "امازون", "prime", "amazon"],
      ["شاهد", "shahid"],
      ["اتش بي او", "ماكس", "hbo", "max"],
      ["هولو", "hulu"]
    ];
    window.shExpandSynonyms = function(tok) {
      const nt = window.shNormSearch(tok);
      if (!nt) return [];
      const out = new Set([nt]);
      for (const grp of _SH_SYNONYM_GROUPS) {
        const ng = grp.map((x) => window.shNormSearch(x));
        if (ng.includes(nt)) ng.forEach((x) => out.add(x));
      }
      return [...out];
    };
    window.shMatchesQuery = function(haystack, query) {
      const nq = window.shNormSearch(query);
      if (!nq) return true;
      const nh = window.shNormSearch(haystack);
      // Phrase-level synonym check for multi-word terms like "خيال علمي"
      let rem = nq;
      for (const grp of _SH_SYNONYM_GROUPS) {
        const ng = grp.map((x) => window.shNormSearch(x)).filter((x) => x.includes(" "));
        for (const ph of ng) {
          if (rem.includes(ph)) {
            const anyMatch = grp.some((alt) => nh.includes(window.shNormSearch(alt)));
            if (!anyMatch) return false;
            rem = rem.replace(ph, " ").trim();
          }
        }
      }
      const tokens = rem.split(" ").filter(Boolean);
      return tokens.every((tk) => window.shExpandSynonyms(tk).some((alt) => nh.includes(alt)));
    };
    function _shTokenToArabicRegex(tok) {
      const norm = window.shNormSearch(tok);
      if (!norm || norm.length < 2) return "";
      const diac = "[\u064B-\u065F\u0670\u0640]*";
      return norm.split("").map((ch) => {
        if (ch === "ا") return `[اأإآٱ]${diac}`;
        if (ch === "ه") return `[هة]${diac}`;
        if (ch === "ي") return `[ييىئ]${diac}`;
        if (ch === "و") return `[وؤ]${diac}`;
        return ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + diac;
      }).join("");
    }
    window.shHighlightMatch = function(text, query) {
      const raw = String(text || "");
      const q = String(query || "").trim();
      if (!q || q.length < 2) return esc(raw);
      const parsed = (typeof _shParseQueryOps === "function") ? _shParseQueryOps(q) : { text: q };
      const qText = String(parsed.text || q).trim();
      const tokens = [...new Set(qText.split(/\s+/).map((t) => window.shNormSearch(t)).filter((t) => t.length >= 2))];
      if (!tokens.length) return esc(raw);
      const parts = tokens.map(_shTokenToArabicRegex).filter(Boolean).sort((a, b) => b.length - a.length);
      if (!parts.length) return esc(raw);
      try {
        const re = new RegExp(`(${parts.join("|")})`, "gi");
        let out = "";
        let last = 0;
        let m;
        while ((m = re.exec(raw)) !== null) {
          if (m.index > last) out += esc(raw.slice(last, m.index));
          out += `<mark class="sh-hl">${esc(m[0])}</mark>`;
          last = m.index + m[0].length;
          if (m[0].length === 0) re.lastIndex++;
        }
        if (last < raw.length) out += esc(raw.slice(last));
        return out || esc(raw);
      } catch (_) {
        return esc(raw);
      }
    };
    window.shGetRecentSearches = function() {
      try {
        const arr = JSON.parse(localStorage.getItem(SH_RECENT_SEARCH_KEY) || "[]");
        return Array.isArray(arr) ? arr.filter((x) => typeof x === "string" && x.trim()).slice(0, 10) : [];
      } catch (_) { return []; }
    };
    window.shAddRecentSearch = function(q) {
      const clean = String(q || "").trim();
      if (clean.length < 2) return;
      const norm = window.shNormSearch(clean);
      const prev = window.shGetRecentSearches().filter((x) => window.shNormSearch(x) !== norm);
      prev.unshift(clean);
      try {
        if (typeof window.shSafeStorage === "function") {
          window.shSafeStorage(SH_RECENT_SEARCH_KEY, JSON.stringify(prev.slice(0, 10)));
        } else {
          localStorage.setItem(SH_RECENT_SEARCH_KEY, JSON.stringify(prev.slice(0, 10)));
        }
      } catch (_) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", _); }
    };
    window.shClearRecentSearches = function() {
      try { localStorage.removeItem(SH_RECENT_SEARCH_KEY); } catch (_) { if (typeof window.shLogError === "function") window.shLogError("storageRemove", _); }
    };
    function _shSeriesHaystack(item) {
      const stLbl = (typeof STATUS_LABELS === "object" && STATUS_LABELS[item.status] && STATUS_LABELS[item.status].label) || item.status || "";
      const tags = Array.isArray(item.tags) ? item.tags.join(" ") : String(item.tags || "");
      const genres = Array.isArray(item.genres) ? item.genres.join(" ") : "";
      return `${item.title || ""} ${item.originalTitle || ""} ${item.year || ""} ${item.platform || ""} ${genres} ${tags} ${item.notes || ""} ${item.summary || ""} ${item.imdbId || ""} ${stLbl}`;
    }
    window.shScoreSearchMatch = function(item, nq) {
      if (!nq) return 0;
      const title = window.shNormSearch(item && typeof item === "object" ? item.title : item);
      const orig = (item && typeof item === "object") ? window.shNormSearch(item.originalTitle || "") : "";
      if (!title && !orig) return 0;
      let score = 0;
      if (title === nq || (orig && orig === nq)) score = 100;
      else if (title.startsWith(nq) || (orig && orig.startsWith(nq))) score = 75;
      else {
        const titleWords = title.split(" ").filter(Boolean);
        const origWords = orig ? orig.split(" ").filter(Boolean) : [];
        const qTokens = nq.split(" ").filter(Boolean);
        if (qTokens.length && qTokens.every((qt) => titleWords.some((tw) => tw.startsWith(qt)) || origWords.some((ow) => ow.startsWith(qt)))) score = 58;
        else if (title.includes(nq)) score = 42;
        else if (orig && orig.includes(nq)) score = 34;
        else if (item && typeof item === "object") {
          const meta = window.shNormSearch(`${item.platform || ""} ${Array.isArray(item.genres) ? item.genres.join(" ") : ""} ${Array.isArray(item.tags) ? item.tags.join(" ") : (item.tags || "")}`);
          if (meta && qTokens.every((qt) => meta.includes(qt))) score = 18;
          else score = 8;
        }
      }
      return score;
    };
    function _shTitleScore(title, nq) {
      return window.shScoreSearchMatch(title, nq);
    }

    // === Damerau-Levenshtein Fuzzy Matcher + Bilingual Smart Query Operators ===
    function _shDamerauDist(a, b, maxD) {
      const al = a.length, bl = b.length;
      if (Math.abs(al - bl) > maxD) return maxD + 1;
      const dp = Array.from({ length: al + 1 }, () => new Array(bl + 1).fill(0));
      for (let i = 0; i <= al; i++) dp[i][0] = i;
      for (let j = 0; j <= bl; j++) dp[0][j] = j;
      for (let i = 1; i <= al; i++) {
        let rowMin = maxD + 1;
        for (let j = 1; j <= bl; j++) {
          const cost = a[i - 1] === b[j - 1] ? 0 : 1;
          let val = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
          if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
            val = Math.min(val, dp[i - 2][j - 2] + 1);
          }
          dp[i][j] = val;
          if (val < rowMin) rowMin = val;
        }
        if (rowMin > maxD) return maxD + 1;
      }
      return dp[al][bl];
    }
    window.shFuzzyMatch = function(haystack, query) {
      const nq = window.shNormSearch(query);
      if (nq.length < 3) return false;
      const nh = window.shNormSearch(haystack);
      const words = nh.split(/[^a-z0-9ء-ي]+/).filter((w) => w.length >= 3);
      const qWords = nq.split(/\s+/).filter((w) => w.length >= 3);
      if (!qWords.length) return false;
      return qWords.every((qw) => {
        const maxD = qw.length >= 7 ? 2 : 1;
        return words.some((w) => w.includes(qw) || _shDamerauDist(qw, w, maxD) <= maxD);
      });
    };
    const _SH_OP_ALIASES = {
      rating: "rating", "تقييم": "rating", "تقيم": "rating", "rate": "rating",
      year: "year", "سنة": "year", "سنه": "year", "عام": "year",
      status: "status", "حالة": "status", "حاله": "status",
      platform: "platform", "منصة": "platform", "منصه": "platform",
      tag: "tag", "وسم": "tag", "نوع": "tag", "genre": "tag", "تصنيف": "tag",
      fav: "fav", "مفضلة": "fav", "مفضله": "fav", "favorite": "fav"
    };
    const _SH_STATUS_ALIASES = {
      "جاري": "watching", "مشاهدة": "watching", "مشاهده": "watching", "أتابعه": "watching", "اتابعه": "watching", "watching": "watching",
      "مكتمل": "completed", "منتهي": "completed", "completed": "completed", "done": "completed", "watched": "completed",
      "متوقف": "paused", "موقوف": "paused", "معلق": "paused", "paused": "paused",
      "مخطط": "planned", "لاحقا": "planned", "قائمة": "planned", "planned": "planned", "watchlist": "planned",
      "ملغى": "dropped", "ملغي": "dropped", "dropped": "dropped"
    };
    function _shParseQueryOps(raw) {
      const ops = [];
      const textParts = [];
      let s = String(raw || "").replace(/[٠-٩]/g, (d) => String(_SH_EAST_AR_NUMS.indexOf(d))).replace(/[۰-۹]/g, (d) => String(_SH_PERSIAN_NUMS.indexOf(d)));
      for (const tok of s.trim().split(/\s+/).filter(Boolean)) {
        const m = /^([^:\s]+):(.+)$/.exec(tok);
        if (m) {
          const canon = _SH_OP_ALIASES[window.shNormSearch(m[1])] || _SH_OP_ALIASES[m[1].toLowerCase()];
          if (canon) {
            ops.push({ k: canon, v: m[2].trim().toLowerCase(), raw: tok });
            continue;
          }
        }
        const nTok = window.shNormSearch(tok);
        if (nTok === "مفضله" || nTok === "المفضله" || nTok === "fav") {
          ops.push({ k: "fav", v: "1", raw: tok });
          continue;
        }
        textParts.push(tok);
      }
      // Phase 2: Natural Arabic phrase understanding
      let text = textParts.join(" ").trim();
      const nlpLabels = [];
      const mAbove = /(?:فوق|اعلي من|أعلى من|اكثر من|أكثر من)\s*(\d+(?:\.\d+)?)/.exec(text);
      if (mAbove) {
        ops.push({ k: "rating", v: `>=${mAbove[1]}`, raw: mAbove[0] });
        nlpLabels.push(`تقييم ${mAbove[1]}+`);
        text = text.replace(mAbove[0], " ").trim();
      }
      const mBelow = /(?:اقل من|أقل من|تحت)\s*(\d+(?:\.\d+)?)/.exec(text);
      if (mBelow) {
        ops.push({ k: "rating", v: `<${mBelow[1]}`, raw: mBelow[0] });
        nlpLabels.push(`تقييم <${mBelow[1]}`);
        text = text.replace(mBelow[0], " ").trim();
      }
      const mPlatPhr = /(?:علي|على|في)\s+(نتفلكس|نيتفلكس|netflix|ابل|apple|ديزني|disney|برايم|prime|شاهد|shahid|هولو|hulu|ماكس|max|hbo)/i.exec(text);
      if (mPlatPhr) {
        const pMap = { "نتفلكس": "netflix", "نيتفلكس": "netflix", "ابل": "apple", "ديزني": "disney", "برايم": "prime", "شاهد": "shahid", "هولو": "hulu", "ماكس": "max" };
        const pv = pMap[mPlatPhr[1].toLowerCase()] || mPlatPhr[1].toLowerCase();
        ops.push({ k: "platform", v: pv, raw: mPlatPhr[0] });
        nlpLabels.push(`منصة: ${mPlatPhr[1]}`);
        text = text.replace(mPlatPhr[0], " ").trim();
      }
      const leftToks = [];
      for (const tk of text.split(/\s+/).filter(Boolean)) {
        const ntk = window.shNormSearch(tk);
        if (["قصير", "قصيره"].includes(ntk)) {
          ops.push({ k: "short", v: "1", raw: tk });
          nlpLabels.push("قصير");
          continue;
        }
        if (/^(?:19[5-9]\d|20[0-3]\d)$/.test(ntk) && !ops.some((o) => o.k === "year")) {
          ops.push({ k: "year", v: ntk, raw: tk });
          nlpLabels.push(`سنة: ${ntk}`);
          continue;
        }
        if (["جاري", "اتابعه", "مكتمل", "منتهي", "متوقف", "مخطط", "ملغي"].includes(ntk) && !ops.some((o) => o.k === "status")) {
          ops.push({ k: "status", v: ntk, raw: tk });
          nlpLabels.push(`حالة: ${tk}`);
          continue;
        }
        leftToks.push(tk);
      }
      text = leftToks.join(" ").trim();
      return { ops, text, nlpLabels };
    }
    window.shParseSmartQuery = _shParseQueryOps;
    function _shMatchOps(item, ops) {
      for (const op of ops) {
        if (op.k === "short") {
          const isShortSeries = Number(item.totalSeasons) === 1 || (Number(item.season) === 1 && item.status !== "planned" && !item.runtime);
          const isShortMovie = Number(item.runtime) > 0 && Number(item.runtime) <= 95;
          if (!isShortSeries && !isShortMovie) return false;
        } else if (op.k === "fav") {
          if (!item.favorite) return false;
        } else if (op.k === "rating") {
          const r = Number(item.personalRating || item.myRating || item.rating || 0);
          let v = op.v;
          let sign = ">=";
          if (v.endsWith("+")) { v = v.slice(0, -1); sign = ">="; }
          const nm = /^(>=|<=|>|<|=)?(\d+(?:\.\d+)?)$/.exec(v);
          if (!nm) continue;
          sign = nm[1] || sign; const target = Number(nm[2]);
          if (sign === ">" && !(r > target)) return false;
          if (sign === ">=" && !(r >= target)) return false;
          if (sign === "<" && !(r < target)) return false;
          if (sign === "<=" && !(r <= target)) return false;
          if (sign === "=" && !(Math.abs(r - target) < 0.1)) return false;
        } else if (op.k === "year") {
          const y = parseInt(item.year) || 0;
          let v = op.v;
          let sign = "=";
          if (v.endsWith("+")) { v = v.slice(0, -1); sign = ">="; }
          const nm = /^(>=|<=|>|<|=)?(\d{4})$/.exec(v);
          if (!nm) continue;
          sign = nm[1] || sign; const target = Number(nm[2]);
          if (sign === ">" && !(y > target)) return false;
          if (sign === ">=" && !(y >= target)) return false;
          if (sign === "<" && !(y < target)) return false;
          if (sign === "<=" && !(y <= target)) return false;
          if (sign === "=" && !(y === target)) return false;
        } else if (op.k === "status") {
          const st = String(item.status || "").toLowerCase();
          const vNorm = window.shNormSearch(op.v);
          const mapped = _SH_STATUS_ALIASES[vNorm] || _SH_STATUS_ALIASES[op.v] || "";
          const lblNorm = window.shNormSearch((typeof STATUS_LABELS === "object" && STATUS_LABELS[st]?.label) || "");
          if (st !== op.v && st !== mapped && !lblNorm.includes(vNorm)) return false;
        } else if (op.k === "platform") {
          if (!window.shNormSearch(item.platform || "").includes(window.shNormSearch(op.v))) return false;
        } else if (op.k === "tag") {
          const tags = Array.isArray(item.tags) ? item.tags.join(" ") : String(item.tags || "");
          const genres = Array.isArray(item.genres) ? item.genres.join(" ") : String(item.genres || "");
          if (!window.shNormSearch(`${tags} ${genres}`).includes(window.shNormSearch(op.v))) return false;
        }
      }
      return true;
    }

    function getFilteredSeries() {
      const qRaw = state.search.trim();
      const { ops, text } = _shParseQueryOps(qRaw);
      const nq = window.shNormSearch(text);
      const basePool = state.series.filter((item) => {
        if (window.__smartFilter && window.__smartFilter !== "all") {
          const sf = window.__smartFilter;
          if (sf === "short" && !((Number(item.totalSeasons) === 1) || (Number(item.season) === 1 && item.status !== "planned"))) return false;
          if (sf === "top_planned" && !(item.status === "planned" && (Number(item.rating) || 0) >= 8)) return false;
          if (sf === "rated" && !((Number(item.personalRating) || 0) > 0)) return false;
          if (sf === "noted" && !String(item.notes || "").trim()) return false;
          if (sf === "new_eps" && !((item.status === "watching") && getAvailableNewEps(item) > 0)) return false;
        }
        if (state.statusFilter === "favorites" && !item.favorite) return false;
        else if (state.statusFilter !== "all" && state.statusFilter !== "favorites" && item.status !== state.statusFilter) return false;
        if (state.platformFilter !== "ALL" && item.platform !== state.platformFilter) return false;
        if (ops.length && !_shMatchOps(item, ops)) return false;
        return true;
      });
      let usedFuzzy = false;
      let out = nq ? basePool.filter((item) => window.shMatchesQuery(_shSeriesHaystack(item), nq)) : basePool;
      if (nq && out.length === 0 && nq.length >= 3) {
        const fuzzyHits = basePool.filter((item) => window.shFuzzyMatch(_shSeriesHaystack(item), nq));
        if (fuzzyHits.length) { out = fuzzyHits; usedFuzzy = true; }
      }
      out = out.sort((a, b) => {
        if (nq) {
          const sa = window.shScoreSearchMatch(a, nq);
          const sb = window.shScoreSearchMatch(b, nq);
          if (sb !== sa) return sb - sa;
        }
        if (state.sort === "alpha") return a.title.localeCompare(b.title);
        if (state.sort === "favorites") return (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0) || (b.sourceOrder||0) - (a.sourceOrder||0);
        if (state.sort === "personal_rating") return (Number(b.personalRating)||0) - (Number(a.personalRating)||0);
        if (state.sort === "rating") return (Number(b.rating)||0) - (Number(a.rating)||0);
        if (state.sort === "season") return (b.season||0) - (a.season||0) || (b.episode||0) - (a.episode||0);
        if (state.sort === "year_desc") return (parseInt(b.year)||0) - (parseInt(a.year)||0);
        return (b.sourceOrder||0) - (a.sourceOrder||0);
      });
      const cntPill = document.getElementById("shSearchCountPill");
      if (cntPill) {
        if (qRaw) {
          cntPill.textContent = out.length === 0 ? "لا توجد نتائج" : (usedFuzzy ? `${out.length} نتيجة تقريبية` : `${out.length} نتيجة`);
          cntPill.classList.add("show");
        } else {
          cntPill.classList.remove("show");
        }
      }
      return out;
    }

    function renderCountsAndStats() {
      const total = state.series.length;
      const c = { all: total, watching: 0, completed: 0, planned: 0, paused: 0 };
      let covers = 0, imdbs = 0;
      for (const s of state.series) {
        if (c[s.status] !== undefined) c[s.status]++;
        if (s.cover) covers++;
        if (s.imdbId) imdbs++;
      }
      document.getElementById("cnt-all").textContent = c.all;
      document.getElementById("cnt-watching").textContent = c.watching;
      document.getElementById("cnt-completed").textContent = c.completed;
      document.getElementById("cnt-planned").textContent = c.planned;
      document.getElementById("cnt-paused").textContent = c.paused;
      document.getElementById("statTotal").textContent = total;
      document.getElementById("statCovers").textContent = `${covers}/${total}`;
      document.getElementById("statImdb").textContent = `${imdbs}/${total}`;
      requestAnimationFrame(positionTabSlider);
    }

    function renderPlatforms() {
      document.getElementById("platformStrip").innerHTML = PLATFORMS.map((p) => {
        const count = p.id === "ALL" ? state.series.length : state.series.filter((s) => s.platform === p.id).length;
        const active = state.platformFilter === p.id ? "active" : "";
        const emptyCls = count === 0 && p.id !== "ALL" ? "is-empty" : "";
        return `<button type="button" class="platform-chip ${active} ${emptyCls}" data-platform="${esc(p.id)}" style="--pcolor:${p.color};">
          <span class="plat-dot" style="background:${p.color};"></span>
          <span class="plat-name" dir="ltr">${esc(p.label)}</span>
          <span class="plat-count">${count}</span>
        </button>`;
      }).join("");
    }

    function posterHtml(item, isHero = false, isMini = false) {
      const fbTitle = isMini ? esc(getInitials(item.title)) : esc(item.title);
      if (item.cover) {
        return `<img class="poster-img-fade" src="${esc(item.cover)}" alt="${esc(item.title)}" loading="${isHero ? "eager" : "lazy"}" decoding="async" fetchpriority="${isHero ? "high" : "auto"}" data-sh-img-err="hide-show-next" />
          <div class="poster-fallback" style="display:none;"><div class="poster-fallback-title">${fbTitle}</div><div class="poster-fallback-ep">${formatSE(item)}</div></div>`;
      }
      return `<div class="poster-fallback"><div class="poster-fallback-title">${fbTitle}</div><div class="poster-fallback-ep">${formatSE(item)}</div></div>`;
    }

    function renderHero() {
      const heroSec = document.getElementById("heroSection");
      const watching = state.series.filter((s) => s.status === "watching").sort((a, b) => (b.sourceOrder||0) - (a.sourceOrder||0));
      if (watching.length === 0) { heroSec.style.display = "none"; return; }
      heroSec.style.display = "block";
      const main = watching.find((w) => w.id === state.heroId) || watching[0];
      state.heroId = main.id;
      const pct = Math.min(100, Math.max(12, ((main.episode||1) / Math.max(main.episode||1, 10)) * 100));
      const bgStyle = main.cover && safeCssUrl(main.cover) ? `background-image:url('${safeCssUrl(main.cover)}');` : "";

      document.getElementById("heroGrid").innerHTML = `
        <div class="hero-main">
          <div class="hero-backdrop" style="${bgStyle}"></div>
          <div class="hero-poster-wrap hero-anim" data-poster-slot="${esc(main.id)}">${posterHtml(main, true)}</div>
          <div class="hero-info hero-anim">
            <div class="hero-eyebrow">
              <span class="badge badge-amber">أتابعه حاليا</span>
              <span class="badge badge-ltr">${esc(main.platform)}</span>
              ${main.quality ? `<span class="badge badge-ltr">${esc(main.quality)}</span>` : ""}
              <a class="imdb-link" data-imdb-slot="${esc(main.id)}" href="${esc(getImdbUrl(main))}" target="_blank" rel="noopener noreferrer">IMDb ↗</a>
            </div>
            <div class="hero-title">${esc(main.title)}</div>
            <div class="hero-meta">
              <span style="font-family:'Inter',sans-serif; color:var(--accent); font-weight:600; direction:ltr;">Season ${main.season} • Episode ${main.episode}</span>
              ${main.rating ? `<span>★ ${Number(main.rating).toFixed(1)}/10</span>` : ""}
              ${main.year ? `<span style="font-family:'Inter',sans-serif;">${esc(main.year)}</span>` : ""}
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
            <div class="hero-actions">
              <button class="btn btn-primary" type="button" data-action="inc" data-id="${esc(main.id)}">+1 حلقة</button>
              <button class="btn" type="button" data-action="edit" data-id="${esc(main.id)}">تفاصيل وتعديل</button>
              <button class="btn" type="button" data-action="complete" data-id="${esc(main.id)}">تحديد كمكتمل</button>
            </div>
          </div>
        </div>
        <div class="hero-side">
          ${watching.slice(0, 4).map((o) => `
            <div class="mini-up-card ${o.id === main.id ? "selected" : ""}" data-action="spotlight" data-id="${esc(o.id)}">
              <div class="mini-up-thumb" data-poster-mini="${esc(o.id)}">${posterHtml(o, false, true)}</div>
              <div class="mini-up-info">
                <div class="mini-up-title">${esc(o.title)}</div>
                <div class="mini-up-ep">${formatSE(o)} • ${esc(o.platform)}</div>
              </div>
              <button type="button" class="step-btn plus" data-action="inc" data-id="${esc(o.id)}">+1</button>
            </div>`).join("")}
        </div>`;
    }

    function renderGrid() {
      const container = document.getElementById("seriesGrid");
      const wrap = document.getElementById("loadMoreWrap");
      const filtered = getFilteredSeries();
      document.getElementById("resultsSubtitle").textContent = `عرض ${Math.min(state.visibleCount, filtered.length)} من أصل ${filtered.length} مسلسل`;
      if (filtered.length === 0) {
        container.className = "series-grid";
        if (state.series.length === 0) {
          container.innerHTML = `<div class="empty-state sh-welcome-empty">
            <div class="sh-welcome-icon" aria-hidden="true">📺</div>
            <h3>مكتبتك جاهزة للبداية</h3>
            <p>أضف مسلسلاتك بنفسك، أو استكشف الأعمال الشائعة وأضفها بنقرة، أو استورد نسختك الاحتياطية.</p>
            <div class="sh-welcome-actions">
              <button type="button" class="btn btn-primary" data-sh-click-id="openAddBtn">+ إضافة مسلسل</button>
              <button type="button" class="btn" data-sh-click-id="openDiscoverBtn">تصفح المسلسلات</button>
              <button type="button" class="btn" data-sh-click-id="openSettingsBtn">استيراد نسخة احتياطية</button>
            </div>
          </div>`;
        } else {
          container.innerHTML = (typeof window.shBuildZeroResultsRescue === "function") ? window.shBuildZeroResultsRescue(state.search, "series") : `<div class="empty-state">لا توجد مسلسلات مطابقة للبحث أو التصفية الحالية.</div>`;
        }
        wrap.innerHTML = ""; return;
      }
      const slice = filtered.slice(0, state.visibleCount);
      if (state.viewMode === "list") {
        container.className = "series-list";
        container.innerHTML = slice.map((item, idx) => {
          const st = STATUS_LABELS[item.status] || STATUS_LABELS.watching;
          return `<article class="list-row ${bulkSelected.has(item.id) ? "selected" : ""}" data-bulk-id="${esc(item.id)}" style="animation-delay:${Math.min(idx*15,240)}ms; position:relative;">
            <span class="bulk-check" aria-hidden="true">${bulkSelected.has(item.id) ? "✓" : ""}</span>
            <div class="list-thumb" data-poster-mini="${esc(item.id)}" data-action="edit" data-id="${esc(item.id)}">${posterHtml(item, false, true)}</div>
            <div class="list-info" data-action="edit" data-id="${esc(item.id)}">
              <div class="list-title">${esc(item.title)}</div>
              <div class="list-sub">
                <span style="color:var(--accent); font-weight:600;" dir="ltr">${formatSE(item)}</span>
                <span dir="ltr">${esc(item.platform === "Other" ? "TV" : item.platform)}</span>
                ${item.year ? `<span>${esc(item.year)}</span>` : ""}
                ${item.quality ? `<span>${esc(item.quality)}</span>` : ""}
              </div>
            </div>
            <div class="list-actions">
              <button type="button" aria-label="إضافة أو إزالة من المفضلة" class="fav-star-inline ${item.favorite ? "active" : ""}" data-action="fav" data-id="${esc(item.id)}" title="مفضلة">${item.favorite ? "★" : "☆"}</button>
              ${item.personalRating ? `<span class="badge badge-personal" style="font-size:0.68rem;">★ ${Number(item.personalRating).toFixed(1)}</span>` : ""}
              <a class="imdb-link" data-imdb-slot="${esc(item.id)}" href="${esc(getImdbUrl(item))}" target="_blank" rel="noopener noreferrer">IMDb</a>
              <span class="badge ${st.cls}" style="font-size:0.68rem;">${st.label}</span>
              <div class="stepper">
                <button type="button" class="step-btn" data-action="dec" data-id="${esc(item.id)}">-</button>
                <button type="button" class="step-btn plus" data-action="inc" data-id="${esc(item.id)}">+1</button>
              </div>
            </div>
          </article>`;
        }).join("");
      } else {
        container.className = "series-grid";
        container.innerHTML = slice.map((item, idx) => {
          const st = STATUS_LABELS[item.status] || STATUS_LABELS.watching;
          const barPct = item.status === "completed" ? 100 : Math.min(92, Math.max(12, ((item.episode||1)/12)*100));
          return `<article class="series-card ${bulkSelected.has(item.id) ? "selected" : ""}" data-bulk-id="${esc(item.id)}" style="animation-delay:${Math.min(idx*18,280)}ms">
            <div class="poster-box" data-action="edit" data-id="${esc(item.id)}">
              <div data-poster-slot="${esc(item.id)}" style="width:100%;height:100%;">${posterHtml(item)}</div>
              <span class="bulk-check" aria-hidden="true">${bulkSelected.has(item.id) ? "✓" : ""}</span>
              <div class="poster-overlay-top">
                <a class="imdb-link" data-imdb-slot="${esc(item.id)}" href="${esc(getImdbUrl(item))}" target="_blank" rel="noopener noreferrer" data-sh-stop="1">IMDb</a>
                ${item.quality ? `<span class="quality-pill">${esc(item.quality)}</span>` : ""}
              </div>
              ${(item.status === "watching" && getAvailableNewEps(item) > 0) ? `<span class="new-ep-pill">+${getAvailableNewEps(item)} جديدة</span>` : ((item.status === "completed" || item.status === "paused") && window.shHasUpcomingSeason && window.shHasUpcomingSeason(item)) ? `<span class="sh-next-season-pill">موسم قادم</span>` : ""}
              <button type="button" aria-label="إضافة أو إزالة من المفضلة" class="fav-star-btn ${item.favorite ? "active" : ""}" data-action="fav" data-id="${esc(item.id)}" title="مفضلة">${item.favorite ? "★" : "☆"}</button>
              ${item.personalRating ? `<span class="card-rating-pill" title="تقييمك الشخصي">★ ${Number(item.personalRating).toFixed(1)}</span>` : ""}
            </div>
            <div class="card-body">
              <div class="card-title" data-action="edit" data-id="${esc(item.id)}" title="${esc(item.title)}">${esc(item.title)}</div>
              <div class="card-meta-row">
                <span class="card-ep">${formatSE(item)}</span>
                <span class="card-plat" dir="ltr">${esc(item.platform === "Other" ? (item.year || "TV") : item.platform)}</span>
              </div>
              <div class="card-progress"><div class="card-progress-bar ${item.status === "completed" ? "completed" : ""}" style="width:${barPct}%;"></div></div>
              <div class="card-footer">
                <span class="badge ${st.cls}" style="font-size:0.68rem; padding:2px 7px;">${st.label}</span>
                <div class="stepper">
                  <button type="button" class="step-btn" data-action="dec" data-id="${esc(item.id)}">-</button>
                  <button type="button" class="step-btn plus" data-action="inc" data-id="${esc(item.id)}">+1</button>
                </div>
              </div>
            </div>
          </article>`;
        }).join("");
      }
      wrap.innerHTML = filtered.length > state.visibleCount
        ? `<button type="button" class="btn btn-primary" id="loadMoreBtn">عرض المزيد (${Math.min(24, filtered.length - state.visibleCount)} مسلسل)</button>
           <button type="button" class="btn" id="showAllBtn">عرض الكل (${filtered.length})</button>`
        : "";
    }

    function transitionStage(fn) {
      if (document.startViewTransition) {
        try {
          document.startViewTransition(() => { fn(); });
          return;
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }
      const stage = document.getElementById("libraryStage");
      stage.classList.add("switching");
      setTimeout(() => { fn(); stage.classList.remove("switching"); }, 150);
    }

    function renderAll() { renderCountsAndStats(); renderPlatforms(); renderHero(); renderGrid(); }

    // Update a single series poster/IMDb in-place without flickering the whole grid!
    function patchSeriesDomInPlace(item) {
      if (item.cover) {
        document.querySelectorAll(`[data-poster-slot="${item.id}"]`).forEach((el) => {
          el.innerHTML = posterHtml(item, false, false);
        });
        document.querySelectorAll(`[data-poster-mini="${item.id}"]`).forEach((el) => {
          el.innerHTML = posterHtml(item, false, true);
        });
        if (state.heroId === item.id) {
          const bg = document.querySelector(".hero-backdrop");
          if (bg) bg.style.backgroundImage = safeCssUrl(item.cover) ? `url('${safeCssUrl(item.cover)}')` : "";
        }
      }
      if (item.imdbId) {
        const url = getImdbUrl(item);
        document.querySelectorAll(`[data-imdb-slot="${CSS.escape(String(item.id))}"]`).forEach((a) => { a.href = url; });
      }
    }

    async function fetchMetadataForSeries(item, force = false) {
      if (!force && item.cover && item.imdbId) return false;
      try {
        const res = await fetchWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(item.query || item.title)}`, 12000);
        if (!res.ok) return false;
        const data = await res.json();
        let changed = false;
        if (data.image && (data.image.original || data.image.medium)) { item.cover = data.image.original || data.image.medium; changed = true; }
        if (data.externals && data.externals.imdb) { item.imdbId = data.externals.imdb; changed = true; }
        if (!item.year && data.premiered) { item.year = data.premiered.slice(0, 4); changed = true; }
        if ((!item.rating || item.rating === 0) && data.rating && data.rating.average) { item.rating = data.rating.average; changed = true; }
        if (Array.isArray(data.genres) && data.genres.length > 0) { item.genres = data.genres; changed = true; }
        if (data.summary && !item.summary) {
          const clean = String(data.summary).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
          if (clean) { item.summary = clean.length > 220 ? clean.slice(0, 217) + "..." : clean; changed = true; }
        }
        if (item.platform === "Other") {
          const mapped = mapNetworkToPlatform((data.webChannel && data.webChannel.name) || (data.network && data.network.name) || "");
          if (mapped) { item.platform = mapped; changed = true; }
        }
        if (changed) patchSeriesDomInPlace(item);
        return changed;
      } catch (e) { return false; }
    }

    function updateSyncBanner(done, total, currentTitle, etaSec, running) {
      const banner = document.getElementById("syncBanner");
      const pct = total > 0 ? Math.round((done / total) * 100) : 100;
      document.getElementById("syncProgressBar").style.width = `${pct}%`;
      document.getElementById("syncPct").textContent = `${pct}%`;
      document.getElementById("syncCountDetail").textContent = `تم فحص: ${done} من ${total}`;
      document.getElementById("syncCurrentTitle").textContent = currentTitle ? `(${currentTitle})` : "";
      document.getElementById("syncTopLabel").textContent = running ? `${pct}%` : `الأغلفة (${done}/${total})`;
      document.getElementById("syncPauseBtn").textContent = running ? "إيقاف مؤقت" : "استئناف";

      if (!running && done >= total) {
        banner.classList.add("done");
        document.getElementById("syncStatusHeading").textContent = "اكتمل تحميل جميع الأغلفة وروابط IMDb";
        document.getElementById("syncEta").textContent = "محفوظة محليا الآن";
      } else if (running) {
        banner.classList.remove("done");
        document.getElementById("syncStatusHeading").textContent = "جاري تحميل صور الأغلفة وروابط IMDb";
        document.getElementById("syncEta").textContent = etaSec > 0 ? `الوقت المتبقي تقريبا: ${etaSec} ثانية` : "جاري الإنهاء...";
      } else {
        banner.classList.remove("done");
        document.getElementById("syncStatusHeading").textContent = "توقف تحميل الأغلفة مؤقتا";
        document.getElementById("syncEta").textContent = "اضغط استئناف للمتابعة";
      }
    }

    async function runBatchSync() {
      const banner = document.getElementById("syncBanner");
      banner.classList.add("active");
      if (state.syncRunning) { state.syncStop = true; return; }
      const pending = state.series.filter((s) => !s.cover || !s.imdbId);
      const total = state.series.length;
      if (pending.length === 0) { updateSyncBanner(total, total, "", 0, false); return; }

      state.syncRunning = true; state.syncStop = false;
      let processed = total - pending.length;
      const startTime = Date.now();
      let doneThisRun = 0;

      const batchSize = 3;
      for (let i = 0; i < pending.length; i += batchSize) {
        if (state.syncStop) break;
        const chunk = pending.slice(i, i + batchSize);
        updateSyncBanner(processed, total, chunk[0].title, doneThisRun > 0 ? Math.round(((Date.now()-startTime)/doneThisRun)*(pending.length-doneThisRun)/1000) : 0, true);
        await Promise.all(chunk.map((item) => fetchMetadataForSeries(item, false)));
        processed += chunk.length;
        doneThisRun += chunk.length;
        saveState(false);
        renderCountsAndStats();
        const elapsed = (Date.now() - startTime) / 1000;
        const rate = doneThisRun / Math.max(elapsed, 0.5);
        const eta = Math.max(0, Math.round((pending.length - doneThisRun) / Math.max(rate, 0.1)));
        updateSyncBanner(processed, total, chunk[chunk.length - 1].title, eta, true);
        await new Promise((r) => setTimeout(r, 320));
      }
      state.syncRunning = false;
      updateSyncBanner(processed, total, "", 0, false);
      renderPlatforms();
    }

    window.__shPopClosing = false;
    window.__shIgnoreNextPop = 0;
    window.__shModalHistDepth = 0;
    window.addEventListener("popstate", () => {
      if (window.__shIgnoreNextPop > 0) {
        window.__shIgnoreNextPop--;
        return;
      }
      if (document.documentElement.classList.contains("studio-drawer-open") || document.body.classList.contains("studio-drawer-open")) {
        document.getElementById("studioDrawerCloseBtn")?.click();
        return;
      }
      const qsheet = document.querySelector(".sh-qsheet-backdrop.open");
      if (qsheet) {
        qsheet.classList.remove("open");
        return;
      }
      const openModals = [...document.querySelectorAll(".modal-backdrop.open, .discover-backdrop.open")].filter((el) => el.id && el.id !== "pinLockOverlay" && el.id !== "shActionDialogModal");
      if (openModals.length) {
        openModals.sort((a, b) => (parseInt(getComputedStyle(a).zIndex) || 0) - (parseInt(getComputedStyle(b).zIndex) || 0));
        const top = openModals[openModals.length - 1];
        window.__shPopClosing = true;
        if (window.__shModalHistDepth > 0) window.__shModalHistDepth--;
        try { closeModal(top.id); } finally { window.__shPopClosing = false; }
      }
    });
    window.__shModalReturnFocus = window.__shModalReturnFocus || new Map();
    function openModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      const wasOpen = el.classList.contains("open");
      if (!wasOpen && document.activeElement && document.activeElement !== document.body && !el.contains(document.activeElement)) {
        window.__shModalReturnFocus.set(id, document.activeElement);
      }
      el.classList.add("open");
      if (!wasOpen && id !== "pinLockOverlay") {
        setTimeout(() => {
          if (!el.classList.contains("open")) return;
          const focusable = el.querySelector('input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]):not(.modal-close), [href]');
          if (focusable && !el.contains(document.activeElement)) focusable.focus({ preventScroll: true });
        }, 30);
      }
      if (!wasOpen && id !== "pinLockOverlay" && id !== "shActionDialogModal" && typeof history !== "undefined" && history.pushState) {
        try {
          history.pushState({ shModal: id }, "");
          window.__shModalHistDepth = (window.__shModalHistDepth || 0) + 1;
        } catch (e) {}
      }
      if (id === "discoverModal") {
        document.body.classList.add("view-discover");
        if (typeof syncTopbarSegmented === "function") syncTopbarSegmented("discover");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
    function closeModal(id) {
      const el = document.getElementById(id);
      const wasOpen = Boolean(el && el.classList.contains("open"));
      if (el) el.classList.remove("open");
      if (id === "movieDetailModal") {
        const ts = document.getElementById("mvTrailerSlot");
        if (ts) ts.innerHTML = "";
      }
      if (id === "discoverModal") {
        document.body.classList.remove("view-discover");
        if (typeof syncTopbarSegmented === "function") syncTopbarSegmented("library");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      if (id === "trailerModal") {
        const fc = document.getElementById("trailerFrameContainer");
        if (fc) fc.innerHTML = "";
      }
      if (id === "discoverDetailModal" && typeof clearTmdbTrailerBox === "function") clearTmdbTrailerBox();
      if (wasOpen && window.__shModalReturnFocus && window.__shModalReturnFocus.has(id)) {
        const ret = window.__shModalReturnFocus.get(id);
        window.__shModalReturnFocus.delete(id);
        if (ret && ret.isConnected && typeof ret.focus === "function") {
          setTimeout(() => { try { ret.focus({ preventScroll: true }); } catch (_) {} }, 10);
        }
      }
      if (wasOpen && !window.__shPopClosing && el && id !== "pinLockOverlay" && id !== "shActionDialogModal" && (window.__shModalHistDepth || 0) > 0 && typeof history !== "undefined" && history.back) {
        const stillOpen = [...document.querySelectorAll(".modal-backdrop.open, .discover-backdrop.open")].filter((m) => m.id !== "pinLockOverlay" && m.id !== "shActionDialogModal").length;
        if (stillOpen < window.__shModalHistDepth) {
          window.__shModalHistDepth--;
          window.__shIgnoreNextPop = (window.__shIgnoreNextPop || 0) + 1;
          try { history.back(); } catch (e) { window.__shIgnoreNextPop = Math.max(0, (window.__shIgnoreNextPop || 1) - 1); }
        }
      }
    }

    function syncHybridMeter() {
      const s = Number(document.getElementById("fSeason").value) || 1;
      const e = Number(document.getElementById("fEpisode").value) || 0;
      const status = document.getElementById("fStatus").value;
      document.getElementById("hybridMeterText").textContent = `Season ${s} • Episode ${e}`;
      const pct = status === "completed" ? 100 : Math.min(95, Math.max(10, (e / Math.max(e, 10)) * 100));
      document.getElementById("hybridMeterBar").style.width = `${pct}%`;
      document.querySelectorAll(".h-status-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.hstatus === status);
      });
    }

    function openEditModal(id) {
      document.getElementById("seriesForm").reset();
      const delBtn = document.getElementById("deleteSeriesBtn");
      const acc = document.getElementById("hybridAccordion");
      const bg = document.getElementById("hybridBg");
      const pImg = document.getElementById("previewImg");
      const pFb = document.getElementById("previewFallback");
      const syn = document.getElementById("hybridSynopsis");
      const yBadge = document.getElementById("hybridYearBadge");
      const pBadge = document.getElementById("hybridPlatBadge");
      const qBadge = document.getElementById("hybridQualBadge");
      const imdbLink = document.getElementById("previewImdbLink");
      const refetchBtn = document.getElementById("refetchOneBtn");

      if (!id) {
        document.getElementById("hybridModalHeading").textContent = "إضافة مسلسل جديد";
        document.getElementById("fId").value = "";
        document.getElementById("fSeason").value = 1;
        document.getElementById("fEpisode").value = 1;
        document.getElementById("fStatus").value = "watching";
        bg.style.backgroundImage = "";
        pImg.style.display = "none";
        pFb.style.display = "flex";
        document.getElementById("previewFbTitle").textContent = "New Series";
        document.getElementById("previewFbEp").textContent = "S01 • E01";
        document.getElementById("previewGenres").textContent = "أدخل الاسم في الحقول أدناه";
        syn.style.display = "none";
        yBadge.style.display = "none"; pBadge.style.display = "none"; qBadge.style.display = "none";
        imdbLink.style.display = "none"; refetchBtn.style.display = "none";
        delBtn.style.display = "none";
        acc.classList.add("open");
        window.__pickedMeta = { genres: [], summary: "" };
        document.getElementById("searchPickerWrap").classList.remove("show");
        document.getElementById("searchPickerList").innerHTML = "";
      } else {
        const item = state.series.find((s) => s.id === id); if (!item) return;
        document.getElementById("hybridModalHeading").textContent = item.title;
        document.getElementById("fId").value = item.id;
        document.getElementById("fTitle").value = item.title;
        document.getElementById("fSeason").value = item.season;
        document.getElementById("fEpisode").value = item.episode;
        document.getElementById("fStatus").value = item.status;
        document.getElementById("fPlatform").value = item.platform || "Other";
        document.getElementById("fRating").value = item.rating || 0;
        document.getElementById("fYear").value = item.year || "";
        document.getElementById("fQuality").value = item.quality || "";
        document.getElementById("fImdb").value = item.imdbId || "";
        document.getElementById("fCover").value = item.cover || "";
        document.getElementById("fNotes").value = item.notes || "";

        bg.style.backgroundImage = item.cover && safeCssUrl(item.cover) ? `url('${safeCssUrl(item.cover)}')` : "";
        const safeEditCover = shSafeImgUrl(item.cover);
        if (safeEditCover) {
          pImg.src = safeEditCover;
          pImg.style.display = "block";
          pFb.style.display = "none";
        } else {
          pImg.style.display = "none";
          pFb.style.display = "flex";
          document.getElementById("previewFbTitle").textContent = item.title;
          document.getElementById("previewFbEp").textContent = formatSE(item);
        }
        document.getElementById("previewGenres").textContent = (item.genres || []).join(" • ") || "مسلسل تلفزيوني";
        if (item.summary) { syn.textContent = item.summary; syn.style.display = "block"; }
        else { syn.style.display = "none"; }

        imdbLink.style.display = "inline-flex";
        imdbLink.href = getImdbUrl(item);
        imdbLink.textContent = item.rating ? `IMDb ${Number(item.rating).toFixed(1)} ↗` : "IMDb ↗";
        yBadge.textContent = item.year || ""; yBadge.style.display = item.year ? "inline-flex" : "none";
        pBadge.textContent = item.platform === "Other" ? "TV" : item.platform; pBadge.style.display = "inline-flex";
        qBadge.textContent = item.quality || ""; qBadge.style.display = item.quality ? "inline-flex" : "none";
        refetchBtn.style.display = "inline-flex";
        delBtn.style.display = "inline-flex";
        acc.classList.remove("open");
        window.__pickedMeta = { genres: item.genres || [], summary: item.summary || "" };
        document.getElementById("searchPickerWrap").classList.remove("show");
        document.getElementById("searchPickerList").innerHTML = "";
      }
      syncHybridMeter();
      openModal("editModal");
    }

    document.getElementById("hybridAccBtn").addEventListener("click", () => {
      document.getElementById("hybridAccordion").classList.toggle("open");
    });
    document.getElementById("hSeasonDec").addEventListener("click", () => {
      const inp = document.getElementById("fSeason"); inp.value = Math.max(1, (Number(inp.value) || 1) - 1); syncHybridMeter();
    });
    document.getElementById("hSeasonInc").addEventListener("click", () => {
      const inp = document.getElementById("fSeason"); inp.value = Math.min(99, (Number(inp.value) || 1) + 1); syncHybridMeter();
    });
    document.getElementById("hEpDec").addEventListener("click", () => {
      const inp = document.getElementById("fEpisode"); inp.value = Math.max(0, (Number(inp.value) || 0) - 1); syncHybridMeter();
    });
    document.getElementById("hEpInc").addEventListener("click", () => {
      const inp = document.getElementById("fEpisode");
      const nextEp = Math.min(999, (Number(inp.value) || 0) + 1);
      inp.value = nextEp;
      const stSel = document.getElementById("fStatus");
      if (stSel && (stSel.value === "planned" || stSel.value === "paused") && nextEp > 0) {
        stSel.value = "watching";
        showToast("نُقلت الحالة تلقائيا إلى أتابعه حاليا — يمكنك إرجاعها قبل الحفظ");
      }
      syncHybridMeter();
    });
    document.getElementById("fSeason").addEventListener("input", syncHybridMeter);
    document.getElementById("fEpisode").addEventListener("input", () => {
      const inp = document.getElementById("fEpisode");
      const val = Number(inp.value) || 0;
      const stSel = document.getElementById("fStatus");
      if (stSel && (stSel.value === "planned" || stSel.value === "paused") && val > 0 && document.activeElement === inp) {
        stSel.value = "watching";
      }
      syncHybridMeter();
    });
    document.querySelectorAll(".h-status-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.getElementById("fStatus").value = pill.dataset.hstatus;
        syncHybridMeter();
      });
    });


    // Auto-search TVmaze candidates when adding/searching a series name
    let lookupTimer = null;
    let lookupResults = [];

    function applyPickedShow(show, idx) {
      const cover = (show.image && (show.image.original || show.image.medium)) || "";
      const imdbId = (show.externals && show.externals.imdb) || "";
      const year = show.premiered ? show.premiered.slice(0, 4) : "";
      const rating = (show.rating && show.rating.average) || 0;
      const netName = (show.webChannel && show.webChannel.name) || (show.network && show.network.name) || "";
      const platform = mapNetworkToPlatform(netName) || "Other";
      const genres = Array.isArray(show.genres) ? show.genres : [];
      const cleanSum = show.summary ? String(show.summary).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() : "";
      const summary = cleanSum.length > 220 ? cleanSum.slice(0, 217) + "..." : cleanSum;

      document.getElementById("fTitle").value = show.name || "";
      document.getElementById("fYear").value = year;
      document.getElementById("fRating").value = rating;
      document.getElementById("fPlatform").value = platform;
      document.getElementById("fImdb").value = imdbId;
      document.getElementById("fCover").value = cover;
      window.__pickedMeta = { genres, summary };

      document.getElementById("hybridModalHeading").textContent = show.name || "تفاصيل المسلسل";
      const bg = document.getElementById("hybridBg");
      const pImg = document.getElementById("previewImg");
      const pFb = document.getElementById("previewFallback");
      bg.style.backgroundImage = cover && safeCssUrl(cover) ? `url('${safeCssUrl(cover)}')` : "";
      if (cover) { pImg.src = cover; pImg.style.display = "block"; pFb.style.display = "none"; }
      else { pImg.style.display = "none"; pFb.style.display = "flex"; document.getElementById("previewFbTitle").textContent = show.name || ""; }

      document.getElementById("previewGenres").textContent = genres.join(" • ") || "مسلسل تلفزيوني";
      const syn = document.getElementById("hybridSynopsis");
      if (summary) { syn.textContent = summary; syn.style.display = "block"; } else { syn.style.display = "none"; }

      const imdbLink = document.getElementById("previewImdbLink");
      imdbLink.style.display = "inline-flex";
      imdbLink.href = imdbId ? `https://www.imdb.com/title/${imdbId}/` : `https://www.imdb.com/find/?q=${encodeURIComponent(show.name || "")}&s=tt&ttype=tv`;
      imdbLink.textContent = rating ? `IMDb ${Number(rating).toFixed(1)} ↗` : "IMDb ↗";

      const yBadge = document.getElementById("hybridYearBadge");
      const pBadge = document.getElementById("hybridPlatBadge");
      yBadge.textContent = year; yBadge.style.display = year ? "inline-flex" : "none";
      pBadge.textContent = platform === "Other" ? (netName || "TV") : platform; pBadge.style.display = "inline-flex";

      document.querySelectorAll(".pick-item").forEach((el, i) => el.classList.toggle("picked", i === idx));
      showToast(`تم اختيار: ${show.name}${year ? " (" + year + ")" : ""}`);
    }

    async function lookupSeriesCandidates(query) {
      const q = (query || "").trim();
      const wrap = document.getElementById("searchPickerWrap");
      const statusEl = document.getElementById("searchPickerStatus");
      const listEl = document.getElementById("searchPickerList");
      if (q.length < 2) { wrap.classList.remove("show"); return; }

      wrap.classList.add("show");
      statusEl.textContent = `جاري البحث عن "${q}"...`;
      listEl.innerHTML = "";
      try {
        const res = await fetchWithTimeout(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`, 12000);
        if (!res.ok) throw new Error();
        const data = await res.json();
        lookupResults = (Array.isArray(data) ? data : []).slice(0, 8).map((r) => r.show).filter(Boolean);

        if (lookupResults.length === 0) {
          statusEl.textContent = "لم يُعثر على نتائج مطابقة — يمكنك الإدخال يدويا";
          return;
        }
        statusEl.textContent = lookupResults.length === 1
          ? "تم العثور على مسلسل واحد — اضغط لاختياره:"
          : `تم العثور على ${lookupResults.length} مسلسلات — اختر المسلسل المقصود:`;

        listEl.innerHTML = lookupResults.map((show, idx) => {
          const thumb = (show.image && (show.image.medium || show.image.original)) || "";
          const yr = show.premiered ? show.premiered.slice(0, 4) : "—";
          const net = (show.webChannel && show.webChannel.name) || (show.network && show.network.name) || "TV";
          const rt = show.rating && show.rating.average ? `★ ${Number(show.rating.average).toFixed(1)}` : "";
          const gn = Array.isArray(show.genres) && show.genres.length ? show.genres.slice(0, 2).join(" • ") : "";
          const sum = show.summary ? String(show.summary).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() : "";
          return `<button type="button" class="pick-item" data-pick-idx="${idx}">
            <div class="pick-thumb">${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy" decoding="async" />` : `<div class="poster-fallback" style="padding:2px;"><div class="poster-fallback-title" style="font-size:0.65rem;margin:0;">${esc(getInitials(show.name))}</div></div>`}</div>
            <div class="pick-info">
              <div class="pick-title">${esc(show.name)} <span style="color:var(--text-dim); font-weight:500;">(${esc(yr)})</span></div>
              <div class="pick-meta">${esc(net)}${rt ? " • " + rt : ""}${gn ? " • " + esc(gn) : ""}</div>
              ${sum ? `<div class="pick-summary">${esc(sum)}</div>` : ""}
            </div>
          </button>`;
        }).join("");

        // If only 1 exact match, auto-apply immediately for seamless UX
        if (lookupResults.length === 1) applyPickedShow(lookupResults[0], 0);
      } catch (e) {
        statusEl.textContent = "تعذر الاتصال بخدمة البحث — يمكنك حفظ البيانات يدويا";
      }
    }

    document.getElementById("fTitle").addEventListener("input", (e) => {
      const isNew = !document.getElementById("fId").value;
      if (!isNew) return;
      const val = e.target.value;
      clearTimeout(lookupTimer);
      lookupTimer = setTimeout(() => lookupSeriesCandidates(val), 420);
    });
    document.getElementById("manualLookupBtn").addEventListener("click", () => {
      lookupSeriesCandidates(document.getElementById("fTitle").value);
    });
    document.getElementById("searchPickerList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick-idx]");
      if (!btn) return;
      const idx = Number(btn.dataset.pickIdx);
      if (lookupResults[idx]) applyPickedShow(lookupResults[idx], idx);
    });

    // Events
    let _mainScrollRaf = 0;
    window.addEventListener("scroll", () => {
      if (_mainScrollRaf) return;
      _mainScrollRaf = requestAnimationFrame(() => {
        _mainScrollRaf = 0;
        const y = window.scrollY || document.documentElement.scrollTop;
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const sp = document.getElementById("scrollProgress");
        if (sp) sp.style.transform = `scaleX(${docH > 0 ? Math.min(1, y / docH) : 0})`;
        document.getElementById("topbar")?.classList.toggle("scrolled", y > 24);
      });
    }, { passive: true });
    window.addEventListener("resize", () => requestAnimationFrame(positionTabSlider));

    // Auto-backup on close
    window.addEventListener("beforeunload", () => {
      if (prefs.autoBackupOnClose && state.dirtySinceExport) {
        if (state.fileHandle) {
          writeToLinkedFile(true);
        } else {
          downloadBackupFile();
        }
      }
    });

    document.getElementById("backTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.getElementById("brandHome").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.getElementById("openSettingsBtn").addEventListener("click", () => openModal("settingsModal"));
    document.getElementById("openAddBtn").addEventListener("click", () => openEditModal(null));
    document.getElementById("toggleSyncBtn").addEventListener("click", () => {
      const banner = document.getElementById("syncBanner");
      if (!banner.classList.contains("active")) { banner.classList.add("active"); if (!state.syncRunning) runBatchSync(); }
      else banner.classList.remove("active");
    });
    document.getElementById("syncPauseBtn").addEventListener("click", () => runBatchSync());
    document.getElementById("syncHideBtn").addEventListener("click", () => document.getElementById("syncBanner").classList.remove("active"));

    document.getElementById("viewGridBtn").addEventListener("click", () => {
      state.viewMode = "grid"; document.getElementById("viewGridBtn").classList.add("active");
      document.getElementById("viewListBtn").classList.remove("active"); transitionStage(renderGrid);
    });
    document.getElementById("viewListBtn").addEventListener("click", () => {
      state.viewMode = "list"; document.getElementById("viewListBtn").classList.add("active");
      document.getElementById("viewGridBtn").classList.remove("active"); transitionStage(renderGrid);
    });

    document.getElementById("fontScaleSelect").addEventListener("change", (e) => {
      prefs.fontScale = e.target.value; savePrefs(); applyPrefs(); showToast("تم تحديث حجم الخط");
    });
    document.getElementById("autoBackupOnClose").addEventListener("change", (e) => {
      prefs.autoBackupOnClose = e.target.checked; savePrefs();
      showToast(e.target.checked ? "تم تفعيل النسخ التلقائي عند الإغلاق" : "تم تعطيل النسخ التلقائي عند الإغلاق");
    });

    // File System Access API picker (for choosing exact local save path)
    document.getElementById("pickSaveFileBtn").addEventListener("click", async () => {
      if (!window.showSaveFilePicker) {
        showToast("متصفحك أو نافذة المعاينة لا تدعم تحديد مجلد مباشر — استخدم زر التحميل اليدوي");
        return;
      }
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: "shashati-library-backup.json",
          types: [{ description: "JSON Backup", accept: { "application/json": [".json"] } }]
        });
        state.fileHandle = handle;
        updateLinkedStatus();
        await writeToLinkedFile(false);
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
    });
    document.getElementById("saveNowToLinkedBtn").addEventListener("click", () => writeToLinkedFile(false));

    document.addEventListener("click", (e) => {
      const ct = e.target.closest("[data-close]"); if (ct) { closeModal(ct.dataset.close); return; }
      if (e.target.classList.contains("modal-backdrop")) { e.target.classList.remove("open"); return; }

      const st = e.target.closest("[data-stab]");
      if (st) {
        document.querySelectorAll(".s-tab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".s-panel").forEach((p) => p.classList.remove("active"));
        st.classList.add("active");
        document.getElementById("panel-" + st.dataset.stab).classList.add("active");
        return;
      }

      const tp = e.target.closest("[data-theme-pick]");
      if (tp) { prefs.theme = tp.dataset.themePick; savePrefs(); applyPrefs(); showToast("تم تطبيق لوحة الألوان"); return; }

      const fp = e.target.closest("[data-font-pick]");
      if (fp) { prefs.font = fp.dataset.fontPick; savePrefs(); applyPrefs(); showToast(`تم تطبيق خط ${prefs.font}`); return; }

      const tabBtn = e.target.closest(".tab-btn");
      if (tabBtn) {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        tabBtn.classList.add("active"); state.statusFilter = tabBtn.dataset.status; state.visibleCount = 24;
        positionTabSlider(); transitionStage(renderGrid); return;
      }

      const platBtn = e.target.closest(".platform-chip");
      if (platBtn) {
        state.platformFilter = platBtn.dataset.platform; state.visibleCount = 24;
        renderPlatforms(); transitionStage(renderGrid); return;
      }

      const actEl = e.target.closest("[data-action]");
      if (actEl) {
        const action = actEl.dataset.action, id = actEl.dataset.id;
        const item = state.series.find((s) => s.id === id); if (!item) return;
        if (action === "spotlight") { state.heroId = id; renderHero(); return; }
        if (action === "inc") { e.stopPropagation(); const _prevEp = Number(item.episode)||0; const _prevSt = item.status; const _prevOrd = item.sourceOrder; item.episode = _prevEp + 1; const moved = (item.status === "planned" || item.status === "paused"); if (moved) { item.status = "watching"; if (typeof pushHistory === "function") pushHistory(item, "نقل تلقائي إلى أتابعه حاليا"); } const _now = Date.now(); item.sourceOrder = _now; item.updatedAt = _now; saveState(); renderAll(); showToast(moved ? `نُقل «${item.title}» إلى أتابعه حاليا — ${formatSE(item)}` : `${item.title} — ${formatSE(item)}`, "تراجع", () => { const _uNow = Date.now(); item.episode = _prevEp; item.status = _prevSt; item.sourceOrder = _uNow; item.updatedAt = _uNow; saveState(); renderAll(); showToast(`تم التراجع عن تعديل «${item.title}»`); }); return; }
        if (action === "dec") { e.stopPropagation(); const _prevEp = Number(item.episode)||0; const _prevUp = item.updatedAt; if (_prevEp <= 0) return; const _dNow = Date.now(); item.episode = Math.max(0, _prevEp - 1); item.updatedAt = _dNow; item.sourceOrder = _dNow; saveState(); renderAll(); showToast(`${item.title} — ${formatSE(item)}`, "تراجع", () => { const _uNow = Date.now(); item.episode = _prevEp; item.updatedAt = _uNow; item.sourceOrder = _uNow; saveState(); renderAll(); }); return; }
        if (action === "complete") { e.stopPropagation(); const _prevSt = item.status; const _prevOrd = item.sourceOrder; const _prevUp = item.updatedAt; const _cNow = Date.now(); item.status = "completed"; item.sourceOrder = _cNow; item.updatedAt = _cNow; saveState(); renderAll(); showToast(`تم تحديد «${item.title}» كمكتمل`, "تراجع", () => { const _uNow = Date.now(); item.status = _prevSt; item.sourceOrder = _uNow; item.updatedAt = _uNow; saveState(); renderAll(); }); return; }
        if (action === "edit") { openEditModal(id); return; }
      }

      if (e.target.id === "loadMoreBtn") { state.visibleCount += 24; renderGrid(); }
      else if (e.target.id === "showAllBtn") { state.visibleCount = state.series.length; renderGrid(); }
    });

    let searchTimer = null;
    document.getElementById("searchInput").addEventListener("input", (e) => {
      const val = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.search = val;
        state.visibleCount = 24;
        transitionStage(renderGrid);
      }, 140);
    });
    document.getElementById("sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; transitionStage(renderGrid); });

    document.getElementById("seriesForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const id = document.getElementById("fId").value;
      const _nowSave = Date.now();
      const _prRaw = document.getElementById("fPersonalRating")?.value;
      const _prVal = _prRaw !== "" && _prRaw !== undefined ? Math.min(10, Math.max(0, Number(_prRaw) || 0)) : 0;
      const _pauseReasonVal = document.getElementById("fPauseReason")?.value || "";
      const _srObj = {
        story: Math.min(10, Math.max(0, Number(document.getElementById("fSrStory")?.value) || 0)),
        acting: Math.min(10, Math.max(0, Number(document.getElementById("fSrActing")?.value) || 0)),
        directing: Math.min(10, Math.max(0, Number(document.getElementById("fSrDir")?.value) || 0)),
        ending: Math.min(10, Math.max(0, Number(document.getElementById("fSrEnd")?.value) || 0))
      };
      const _hasSr = Boolean(_srObj.story || _srObj.acting || _srObj.directing || _srObj.ending);
      const payload = {
        title: document.getElementById("fTitle").value.trim(), query: document.getElementById("fTitle").value.trim(),
        season: Number(document.getElementById("fSeason").value)||1,         episode: Number(document.getElementById("fEpisode").value)||0,
        status: document.getElementById("fStatus").value, platform: document.getElementById("fPlatform").value,
        rating: Number(document.getElementById("fRating").value)||0, personalRating: _prVal, year: document.getElementById("fYear").value.trim(),
        quality: document.getElementById("fQuality").value, imdbId: document.getElementById("fImdb").value.trim(),
        cover: document.getElementById("fCover").value.trim(), notes: document.getElementById("fNotes").value.trim(), tags: parseTagsInput(document.getElementById("fTags")?.value || ""), sourceOrder: _nowSave, updatedAt: _nowSave
      };
      if (!payload.title) return;
      if (id) {
        const item = state.series.find((s) => s.id === id);
        if (item) {
          Object.assign(item, payload);
          if (item.status === "paused") item.pauseReason = _pauseReasonVal;
          if (_hasSr) item.subRatings = _srObj;
          if (typeof pushHistory === "function") pushHistory(item, "حفظ تعديلات المسلسل");
        }
        saveState(); closeModal("editModal"); renderAll(); showToast("تم حفظ التعديلات");
      } else {
        const meta = window.__pickedMeta || { genres: [], summary: "" };
        const n = { id: "s" + _nowSave, genres: meta.genres || [], summary: meta.summary || "", ...payload };
        if (n.status === "paused") n.pauseReason = _pauseReasonVal;
        if (_hasSr) n.subRatings = _srObj;
        state.series.unshift(n);
        if (typeof pushHistory === "function") pushHistory(n, "إضافة مسلسل جديد");
        saveState(); closeModal("editModal"); renderAll(); showToast("تمت إضافة المسلسل");
        if (!n.cover || !n.imdbId) { await fetchMetadataForSeries(n, false); saveState(false); renderCountsAndStats(); }
      }
    });

    document.getElementById("refetchOneBtn").addEventListener("click", async () => {
      const id = document.getElementById("fId").value;
      const item = state.series.find((s) => s.id === id); if (!item) return;
      showToast("جاري إعادة جلب الغلاف...");
      const ok = await fetchMetadataForSeries(item, true);
      if (ok) { saveState(false); openEditModal(id); showToast("تم تحديث الغلاف"); } else showToast("تعذر العثور على غلاف تلقائي");
    });

    document.getElementById("deleteSeriesBtn").addEventListener("click", function() {
      const id = document.getElementById("fId").value;
      const idx = state.series.findIndex((s) => s.id === id);
      if (idx === -1) return;
      if (this.dataset.confirmDelete !== id) {
        this.dataset.confirmDelete = id;
        const _origTxt = this.textContent;
        this.textContent = "تأكيد حذف المسلسل؟ (اضغط مرة أخرى)";
        clearTimeout(this._confirmTimer);
        this._confirmTimer = setTimeout(() => {
          delete this.dataset.confirmDelete;
          this.textContent = _origTxt || "حذف المسلسل";
        }, 3500);
        return;
      }
      clearTimeout(this._confirmTimer);
      delete this.dataset.confirmDelete;
      this.textContent = "حذف المسلسل";
      const removed = state.series[idx];
      state.series = state.series.filter((s) => s.id !== id);
      pushToTrash(removed); recordDeletionTombstone(removed.title);
      saveState(); closeModal("editModal"); renderAll();
      showToast(`نُقل "${removed.title}" إلى سلة المحذوفات`, "تراجع", () => {
        removeFromTrash(removed.id); clearDeletionTombstone(removed.title);
        state.series.splice(Math.min(idx, state.series.length), 0, removed);
        saveState(); renderAll(); showToast(`تمت استعادة "${removed.title}"`);
      });
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => { downloadBackupFile(); showToast("تم تحميل النسخة الاحتياطية"); });
    document.getElementById("importReplaceBtn").addEventListener("click", () => { state.importMode = "replace"; document.getElementById("importJsonInput").click(); });
    document.getElementById("importMergeBtn").addEventListener("click", () => { state.importMode = "merge"; document.getElementById("importJsonInput").click(); });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(reader.result);
          const rawList = Array.isArray(parsed) ? parsed : (parsed && parsed.series);
          if (!Array.isArray(rawList)) throw new Error();
          const list = rawList.map(normalizeSeriesRecord).filter(Boolean);
          const _curByTitle = new Map(state.series.map((s) => [String(s.title||"").toLowerCase(), s]));
          let _willAdd = 0, _willUpd = 0;
          for (const it of list) {
            const k = String(it.title||"").toLowerCase(); if (!k) continue;
            if (_curByTitle.has(k)) _willUpd++; else _willAdd++;
          }
          const _diffMsg = state.importMode === "replace"
            ? `معاينة الاستبدال:\nسيتم استبدال مكتبتك الحالية (${state.series.length} مسلسل) بالملف (${list.length} مسلسل).\nهل تريد المتابعة؟`
            : `معاينة الدمج:\nسيُضاف: ${_willAdd} مسلسل جديد\nسيتحدث: ${_willUpd} مسلسل موجود\nهل تريد المتابعة؟`;
          if (!(await window.shConfirmDialog(_diffMsg, { title: "معاينة الاستيراد", okText: "متابعة" }))) { e.target.value = ""; return; }
          if (parsed && parsed.prefs && typeof parsed.prefs === "object") {
            const safeInPrefs = sanitizeImportedPrefs(parsed.prefs);
            if (Object.keys(safeInPrefs).length) { Object.assign(prefs, safeInPrefs); savePrefs(); applyPrefs(); }
          }
          if (state.importMode === "replace") { state.series = list; showToast(`تم استرجاع ${list.length} مسلسلا`); }
          else {
            const byTitle = new Map(state.series.map((s) => [String(s.title||"").toLowerCase(), s])); let added = 0;
            for (const it of list) {
              const k = String(it.title||"").toLowerCase(); if (!k) continue;
              if (byTitle.has(k)) Object.assign(byTitle.get(k), it); else { state.series.push(it); added++; }
            }
            showToast(`تم دمج القائمة وإضافة ${added} مسلسلا`);
          }
          saveState(false); closeModal("settingsModal"); renderAll();
        } catch (err) { showToast("ملف النسخة الاحتياطية غير صالح"); }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    document.getElementById("importTxtBtn").addEventListener("click", () => document.getElementById("importTxtInput").click());
    document.getElementById("importTxtInput").addEventListener("change", (e) => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const lines = String(reader.result||"").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        let added = 0; const existing = new Map(state.series.map((s) => [s.title.toLowerCase(), s]));
        for (const line of lines) {
          const m = line.match(/[.\s_(-]*S(\d{1,2})[.\s]*E(\d{1,3})/i); if (!m) continue;
          const title = line.slice(0, m.index).replace(/[._]+/g, " ").trim();
          const season = parseInt(m[1], 10), episode = parseInt(m[2], 10); if (!title) continue;
          const key = title.toLowerCase();
          if (existing.has(key)) {
            const prev = existing.get(key);
            if (season > prev.season || (season === prev.season && episode > prev.episode)) { prev.season = season; prev.episode = episode; }
          } else {
            const n = { id: "s"+Date.now()+Math.random().toString(36).slice(2,6), title, query: title, season, episode,
              platform: /ATVP/i.test(line) ? "Apple TV+" : /\bNF\b/.test(line) ? "Netflix" : /\bHMAX|\bMAX\b/.test(line) ? "HBO Max" : /\bDSNP\b/.test(line) ? "Disney+" : /\bAMZN\b/.test(line) ? "Prime Video" : /\bPCOK\b/.test(line) ? "Peacock" : "Other",
              quality: line.includes("2160p") ? "4K" : line.includes("1080p") ? "1080p" : line.includes("720p") ? "720p" : "",
              year: "", status: "watching", rating: 0, notes: "", cover: "", imdbId: "", genres: [], sourceOrder: Date.now() };
            state.series.unshift(n); existing.set(key, n); added++;
          }
        }
        saveState(); closeModal("settingsModal"); renderAll(); showToast(`تم استيراد ${added} مسلسلا`); e.target.value = "";
      };
      reader.readAsText(file);
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      state.series = JSON.parse(JSON.stringify(INITIAL_SERIES));
      saveState(); closeModal("settingsModal"); renderAll(); showToast("تمت إعادة تعيين القائمة الأصلية");
    });


    // === GitHub Gist Private Cloud Sync with Smart Conflict-Free Merge ===
    const GIST_FILENAME = "shashati-backup.json";
    let gistPushTimer = null;
    let gistBusy = false;

    function updateGistUi(msg = "", isError = false) {
      const badge = document.getElementById("gistBadge");
      const status = document.getElementById("gistStatusText");
      if (!badge || !status) return;
      if (prefs.gistToken && prefs.gistId) {
        badge.textContent = prefs.gistAutoSync ? "مزامنة تلقائية" : "متصل";
        badge.className = "badge badge-sage";
      } else if (prefs.gistToken) {
        badge.textContent = "جاهز للإنشاء";
        badge.className = "badge badge-amber";
      } else {
        badge.textContent = "غير متصل";
        badge.className = "badge";
      }
      const finalMsg = msg || (prefs.gistLastSync ? `آخر مزامنة ناجحة: ${prefs.gistLastSync}` : "");
      if (finalMsg) {
        status.textContent = finalMsg;
        status.classList.add("show");
        status.style.color = isError ? "var(--rose)" : "var(--sage)";
        status.style.background = isError ? "var(--rose-soft)" : "var(--sage-soft)";
        status.style.borderColor = isError ? "rgba(207,137,128,0.32)" : "rgba(141,168,141,0.28)";
      } else {
        status.classList.remove("show");
      }
    }

    function extractGistId(raw) {
      const s = String(raw || "").trim();
      if (!s) return "";
      const m = s.match(/gist\.github\.com\/(?:[^\/]+\/)?([a-f0-9]{16,40})/i);
      if (m) return m[1];
      return s.replace(/^\/+|\/+$/g, "");
    }

    function readGistInputs() {
      const tokEl = document.getElementById("gistTokenInput");
      const idEl = document.getElementById("gistIdInput");
      const autoEl = document.getElementById("gistAutoSync");
      if (tokEl) prefs.gistToken = tokEl.value.trim();
      if (idEl) {
        const cleaned = extractGistId(idEl.value);
        prefs.gistId = cleaned;
        if (cleaned !== idEl.value.trim()) idEl.value = cleaned;
      }
      if (autoEl) prefs.gistAutoSync = autoEl.checked;
      savePrefs();
    }

    function smartMergeSeries(localList, remoteList) {
      const map = new Map();
      const upsert = (item) => {
        if (!item || !item.title) return;
        const key = String(item.title).toLowerCase().trim();
        if (!map.has(key)) { map.set(key, { ...item }); return; }
        const cur = map.get(key);
        const curProg = (Number(cur.season) || 1) * 10000 + (Number(cur.episode) || 0);
        const newProg = (Number(item.season) || 1) * 10000 + (Number(item.episode) || 0);
        const curTime = Math.max(Number(cur.updatedAt) || 0, Number(cur.sourceOrder) || 0);
        const newTime = Math.max(Number(item.updatedAt) || 0, Number(item.sourceOrder) || 0);
        const winner = (newTime > curTime || (newTime === curTime && newProg >= curProg)) ? item : cur;
        const other = winner === item ? cur : item;
        const sameTs = (newTime === curTime);
        map.set(key, {
          ...other,
          ...winner,
          cover: winner.cover || other.cover || "",
          imdbId: winner.imdbId || other.imdbId || "",
          summary: winner.summary || other.summary || "",
          notes: winner.notes || other.notes || "",
          year: winner.year || other.year || "",
          quality: winner.quality || other.quality || "",
          rating: (!sameTs && winner.rating != null && winner.rating !== "") ? (Number(winner.rating) || 0) : (Number(winner.rating) || Number(other.rating) || 0),
          personalRating: (!sameTs && winner.personalRating != null && winner.personalRating !== "") ? (Number(winner.personalRating) || 0) : (Number(winner.personalRating) || Number(other.personalRating) || 0),
          favorite: winner.favorite !== undefined ? Boolean(winner.favorite) : Boolean(other.favorite),
          tags: sameTs
            ? Array.from(new Set([...(Array.isArray(other.tags) ? other.tags : []), ...(Array.isArray(winner.tags) ? winner.tags : [])]))
            : (Array.isArray(winner.tags) ? winner.tags.slice() : (Array.isArray(other.tags) ? other.tags.slice() : [])),
          watchedEpisodes: sameTs
            ? { ...(other.watchedEpisodes || {}), ...(winner.watchedEpisodes || {}) }
            : (winner.watchedEpisodes ? { ...winner.watchedEpisodes } : { ...(other.watchedEpisodes || {}) }),
          seasonNotes: sameTs
            ? { ...(other.seasonNotes || {}), ...(winner.seasonNotes || {}) }
            : (winner.seasonNotes ? { ...winner.seasonNotes } : { ...(other.seasonNotes || {}) }),
          seasonRatings: sameTs
            ? { ...(other.seasonRatings || {}), ...(winner.seasonRatings || {}) }
            : (winner.seasonRatings ? { ...winner.seasonRatings } : { ...(other.seasonRatings || {}) }),
          platform: (winner.platform && winner.platform !== "Other") ? winner.platform : (other.platform || "Other"),
          genres: (Array.isArray(winner.genres) && winner.genres.length) ? winner.genres : (other.genres || [])
        });
      };
      (localList || []).forEach(upsert);
      (remoteList || []).forEach(upsert);
      return Array.from(map.values());
    }

    function gistHeaders(isWrite = false) {
      const h = {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${prefs.gistToken}`
      };
      if (isWrite) h["Content-Type"] = "application/json";
      return h;
    }

    function explainGistError(status, detail = "") {
      if (status === 401) return "خطأ 401: رمز GitHub Token غير صالح أو منتهي الصلاحية.";
      if (status === 403) return "خطأ 403: الرمز لا يملك صلاحية gist (فعّل خانة gist فقط عند إنشاء الرمز).";
      if (status === 404) return "خطأ 404: معرف Gist غير موجود أو ليس تابعا لحسابك. اتركه فارغا لإنشاء ملف جديد.";
      if (status === 422) return "خطأ 422: رفض GitHub صيغة الطلب " + (detail ? `(${detail})` : "");
      if (status) return `خطأ HTTP ${status}` + (detail ? `: ${detail}` : "");
      return "تعذر الاتصال بخادم GitHub — تحقق من الإنترنت أو مانع الإعلانات/التتبع في المتصفح.";
    }

    async function testGistConnection() {
      readGistInputs();
      if (!prefs.gistToken) { updateGistUi("أدخل رمز GitHub Token أولا", true); return; }
      updateGistUi("جاري اختبار الاتصال بـ GitHub...");
      try {
        const res = await fetchWithTimeout("https://api.github.com/user", 12000, null, { headers: gistHeaders(false) });
        if (!res.ok) {
          let errMsg = "";
          try { const j = await res.json(); errMsg = j.message || ""; } catch (_) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", _); }
          updateGistUi(explainGistError(res.status, errMsg), true);
          return;
        }
        const user = await res.json();
        const scopes = (res.headers.get("X-OAuth-Scopes") || "").toLowerCase();
        if (scopes && !scopes.includes("gist")) {
          updateGistUi(`متصل بحساب ${user.login}، لكن الرمز يفتقد صلاحية gist! أنشئ رمزا جديدا وفعل gist فقط.`, true);
          return;
        }
        updateGistUi(`تم الاتصال بنجاح بحساب: ${user.login} (صلاحية gist جاهزة)`);
        showToast(`متصل بـ GitHub (${user.login})`);
      } catch (e) {
        updateGistUi(explainGistError(0), true);
      }
    }

    async function findExistingShashatiGist() {
      if (!prefs.gistToken) return "";
      try {
        const res = await fetchWithTimeout(`https://api.github.com/gists?per_page=50&_t=${Date.now()}`, 12000, null, {
          headers: gistHeaders(false),
          cache: "no-store"
        });
        if (!res.ok) return "";
        const list = await res.json();
        if (!Array.isArray(list)) return "";
        const match = list.find((g) => g && g.files && g.files[GIST_FILENAME]);
        if (match && match.id) {
          prefs.gistId = match.id;
          const idEl = document.getElementById("gistIdInput");
          if (idEl) idEl.value = match.id;
          savePrefs();
          return match.id;
        }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("gist", e); }
      return "";
    }

    async function pullFromGist(silent = false) {
      readGistInputs();
      if (!prefs.gistToken) {
        if (!silent) updateGistUi("أدخل رمز GitHub Token أولا للسحب", true);
        return false;
      }
      if (!prefs.gistId) {
        await findExistingShashatiGist();
      }
      if (!prefs.gistId) {
        if (!silent) updateGistUi("لم يُعثر على ملف مزامنة سابق — اضغط «مزامنة ورفع الآن» لإنشائه.", true);
        return false;
      }
      try {
        const res = await fetchWithTimeout(`https://api.github.com/gists/${encodeURIComponent(prefs.gistId)}?_t=${Date.now()}`, 12000, null, { headers: gistHeaders(false), cache: "no-store" });
        if (!res.ok) {
          let errMsg = "";
          try { const j = await res.json(); errMsg = j.message || ""; } catch (_) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", _); }
          const msg = explainGistError(res.status, errMsg);
          updateGistUi(msg, true);
          if (!silent) showToast("تعذر السحب من Gist");
          return false;
        }
        const data = await res.json();
        const fileObj = (data.files && (data.files[GIST_FILENAME] || Object.values(data.files)[0])) || null;
        if (!fileObj) {
          updateGistUi("ملف Gist لا يحتوي أي بيانات صالحة.", true);
          return false;
        }
        let rawContent = fileObj.content || "";
        if ((fileObj.truncated || !rawContent) && fileObj.raw_url) {
          let validRaw = false;
          try {
            const parsedRaw = new URL(fileObj.raw_url);
            validRaw = parsedRaw.protocol === "https:" && parsedRaw.hostname === "gist.githubusercontent.com";
          } catch (e) {}
          if (validRaw) {
            const rawRes = await fetchWithTimeout(fileObj.raw_url, 12000, null, { cache: "no-store" });
            if (rawRes.ok) rawContent = await rawRes.text();
          }
        }
        if (!rawContent) {
          updateGistUi("ملف Gist فارغ أو لا يحتوي بيانات صالحة.", true);
          return false;
        }
        const parsed = JSON.parse(rawContent);
        if (!parsed || typeof parsed !== "object") {
          updateGistUi("بنية ملف النسخة داخل Gist غير صالحة.", true);
          return false;
        }
        const rawRemote = Array.isArray(parsed) ? parsed : parsed.series;
        if (!Array.isArray(rawRemote)) {
          updateGistUi("بنية ملف النسخة داخل Gist غير صالحة.", true);
          return false;
        }
        const remoteList = typeof normalizeSeriesRecord === "function" ? rawRemote.map(normalizeSeriesRecord).filter(Boolean) : rawRemote;
        const localBeforeMerge = state.series.length;
        state.series = smartMergeSeries(state.series, remoteList);
        try {
          const localDel = JSON.parse(localStorage.getItem("shashati_deleted_v1") || "{}") || {};
          const remoteDel = (parsed.deleted && typeof parsed.deleted === "object") ? parsed.deleted : {};
          const mergedDel = { ...localDel };
          Object.entries(remoteDel).forEach(([k, ts]) => {
            if (k === "__proto__" || k === "constructor" || k === "prototype") return;
            const n = Number(ts);
            if (!Number.isFinite(n) || n <= 0) return;
            if (!mergedDel[k] || n > Number(mergedDel[k])) mergedDel[k] = n;
          });
          const cutoff = Date.now() - 90 * 86400000;
          Object.keys(mergedDel).forEach((k) => {
            const v = Number(mergedDel[k]);
            if (!Number.isFinite(v) || v < cutoff) delete mergedDel[k];
          });
          (window.shSafeStorage ? window.shSafeStorage.set : localStorage.setItem.bind(localStorage))("shashati_deleted_v1", JSON.stringify(mergedDel));
          state.series = state.series.filter((s) => {
            const k = String(s.title || "").toLowerCase().trim();
            const delAt = Number(mergedDel[k]) || 0;
            return !(delAt > 0 && delAt > Math.max(Number(s.updatedAt) || 0, Number(s.sourceOrder) || 0));
          });
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
        window.__lastGistMergeStats = { local: localBeforeMerge, remote: remoteList.length, merged: state.series.length };
        if (Array.isArray(parsed.collections) && parsed.collections.length) {
          const localCols = Array.isArray(prefs.collections) ? prefs.collections : [];
          const colMap = new Map(localCols.map((c) => [c.id, { ...c, ids: [...(c.ids || [])] }]));
          for (const rc of parsed.collections) {
            if (!rc || !rc.id || !rc.name) continue;
            if (colMap.has(rc.id)) {
              const mergedIds = Array.from(new Set([...colMap.get(rc.id).ids, ...(rc.ids || [])]));
              colMap.set(rc.id, { ...colMap.get(rc.id), ids: mergedIds });
            } else {
              colMap.set(rc.id, { id: rc.id, name: rc.name, ids: [...(rc.ids || [])] });
            }
          }
          prefs.collections = Array.from(colMap.values());
          savePrefs(false);
        }
        if (Array.isArray(parsed.movies)) {
          try {
            const locM = JSON.parse(localStorage.getItem("shashati_movies_v1") || "[]");
            const mapM = new Map();
            (Array.isArray(locM) ? locM : []).forEach((m) => { if (m && (m.id || m.title)) mapM.set(String(m.id || m.tmdbId || m.title), m); });
            parsed.movies.forEach((m) => {
              if (!m || (!m.id && !m.title)) return;
              const k = String(m.id || m.tmdbId || m.title);
              const ex = mapM.get(k);
              if (!ex || Number(m.updatedAt || 0) >= Number(ex.updatedAt || 0)) mapM.set(k, m);
            });
            const delM = (() => { try { return JSON.parse(localStorage.getItem("shashati_mv_deleted_v1") || "{}") || {}; } catch (e) { return {}; } })();
            if (parsed.deletedMovies && typeof parsed.deletedMovies === "object") {
              Object.entries(parsed.deletedMovies).forEach(([dk, dt]) => {
                if (Number(dt || 0) > Number(delM[dk] || 0)) delM[dk] = Number(dt);
              });
              (window.shSafeStorage ? window.shSafeStorage.set : localStorage.setItem.bind(localStorage))("shashati_mv_deleted_v1", JSON.stringify(delM));
            }
            const mergedM = Array.from(mapM.values()).filter((m) => {
              const delAt = Number(delM[String(m.id || "")] || 0);
              return !(delAt > 0 && delAt >= Number(m.updatedAt || m.createdAt || 0));
            });
            (window.shSafeStorage ? window.shSafeStorage.set : localStorage.setItem.bind(localStorage))("shashati_movies_v1", JSON.stringify(mergedM));
            if (typeof _mvState !== "undefined") {
              _mvState.movies = mergedM;
              if (typeof renderMoviesLibrary === "function") renderMoviesLibrary();
              if (typeof syncMvViewButtons === "function") syncMvViewButtons();
              if (typeof updateNotifBell === "function") updateNotifBell();
            }
          } catch (e) { if (typeof window.shLogError === "function") window.shLogError("sync", e); }
        }
        if (Array.isArray(parsed.reminders)) {
          try {
            const locR = JSON.parse(localStorage.getItem("shashati_reminders_v1") || "[]");
            const mergedR = Array.from(new Set([...(Array.isArray(locR) ? locR : []), ...parsed.reminders].map(String)));
            localStorage.setItem("shashati_reminders_v1", JSON.stringify(mergedR));
            if (typeof updateUpTabBadge === "function") updateUpTabBadge();
          } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
        }
        if (parsed.streak && typeof parsed.streak === "object") {
          try {
            const locS = JSON.parse(localStorage.getItem("shashati_streak_v1") || "{}") || {};
            const rCount = Number(parsed.streak.count) || 0;
            const lCount = Number(locS.count) || 0;
            const rDate = String(parsed.streak.lastDate || "");
            const lDate = String(locS.lastDate || "");
            if (rDate > lDate || (rDate === lDate && rCount > lCount)) {
              localStorage.setItem("shashati_streak_v1", JSON.stringify({ count: rCount, lastDate: rDate }));
            }
          } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
        }
                if (parsed.annualGoal && Number(parsed.annualGoal) > 0 && !prefs.annualGoal) {
          prefs.annualGoal = Number(parsed.annualGoal);
          savePrefs(false);
        }
        if (Array.isArray(parsed.history)) {
          try {
            const localH = JSON.parse(localStorage.getItem("shashati_history_v1") || "[]");
            const seenH = new Set();
            const mergedH = [...(Array.isArray(localH) ? localH : []), ...parsed.history].filter((x) => {
              if (!x || !x.at) return false;
              const k = `${x.id}|${x.action}|${x.at}`;
              if (seenH.has(k)) return false;
              seenH.add(k); return true;
            }).sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(0, 250);
            localStorage.setItem("shashati_history_v1", JSON.stringify(mergedH));
          } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
        }
        if (parsed.prefs) {
          const remoteTs = Number(parsed.prefs.prefsUpdatedAt) || 0;
          const localTs = Number(prefs.prefsUpdatedAt) || 0;
          if (prefs.syncAppearance && !silent && remoteTs > localTs) {
            prefs.theme = parsed.prefs.theme || prefs.theme;
            prefs.font = parsed.prefs.font || prefs.font;
            prefs.fontScale = parsed.prefs.fontScale || prefs.fontScale;
            if (parsed.prefs.layout) prefs.layout = parsed.prefs.layout;
            prefs.prefsUpdatedAt = remoteTs;
            applyPrefs();
          }
        }
        saveState(false);
        renderAll();
        prefs.gistLastSync = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
        savePrefs(false);
        const stId = String(prefs.gistId || "").slice(-6);
        const stInfo = window.__lastGistMergeStats || { local: 0, remote: remoteList.length, merged: state.series.length };
        updateGistUi(`تم السحب والدمج (محلي: ${stInfo.local} | سحابي: ${stInfo.remote} | الناتج: ${stInfo.merged}) • معرف: …${stId}`);
        if (!silent) showToast("تم سحب أحدث نسخة ودمجها بنجاح");
        return true;
      } catch (e) {
        updateGistUi(explainGistError(0), true);
        return false;
      }
    }

    async function syncWithGist(silent = false) {
      readGistInputs();
      if (!prefs.gistToken) { if (!silent) updateGistUi("أدخل رمز GitHub Token أولا", true); return; }
      if (gistBusy) return;
      gistBusy = true;
      if (!silent) updateGistUi("جاري المزامنة السحابية...");
      else if (typeof setTopbarGistState === "function") setTopbarGistState("syncing", "جاري...");
      let finalMsg = "";
      let finalErr = false;
      try {
        if (!prefs.gistId) {
          await findExistingShashatiGist();
        }
        if (prefs.gistId) {
          const pulledOk = await pullFromGist(true);
          if (!pulledOk) {
            finalMsg = "توقف الرفع لحماية بياناتك السحابية لأن سحب النسخة الحالية من Gist تعذر.";
            finalErr = true;
            if (!silent) showToast("توقف الرفع لتعذر السحب");
            return;
          }
        }
        const payloadObj = buildBackupPayload();
        if (payloadObj.prefs) payloadObj.prefs.layout = prefs.layout || "classic";
        const body = JSON.stringify({
          description: "Shashati TV Series Tracker - Private Backup",
          public: false,
          files: {
            [GIST_FILENAME]: { content: JSON.stringify(payloadObj) }
          }
        });
        const url = prefs.gistId
          ? `https://api.github.com/gists/${encodeURIComponent(prefs.gistId)}`
          : "https://api.github.com/gists";
        const method = prefs.gistId ? "PATCH" : "POST";
        const res = await fetchWithTimeout(url, 15000, null, { method, headers: gistHeaders(true), body });
        if (!res.ok) {
          let errMsg = "";
          try { const j = await res.json(); errMsg = j.message || ""; } catch (_) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", _); }
          finalMsg = explainGistError(res.status, errMsg);
          finalErr = true;
          if (!silent) showToast("تعذرت المزامنة مع GitHub Gist");
        } else {
          const data = await res.json();
          if (!prefs.gistId && data.id) {
            prefs.gistId = data.id;
            const idEl = document.getElementById("gistIdInput");
            if (idEl) idEl.value = data.id;
          }
          state.dirtySinceExport = false;
          prefs.gistLastSync = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
          savePrefs();
          const stId = String(prefs.gistId || "").slice(-6);
          const ms = window.__lastGistMergeStats;
          finalMsg = ms
            ? `تمت المزامنة (محلي: ${ms.local} | سحابي: ${ms.remote} | الناتج: ${state.series.length}) • معرف: …${stId} • ${prefs.gistLastSync}`
            : `تمت المزامنة السحابية بنجاح (${state.series.length} مسلسلا) • معرف: …${stId} • ${prefs.gistLastSync}`;
          if (!silent) showToast(`تمت المزامنة (${state.series.length} مسلسلا)`);
        }
      } catch (e) {
        finalMsg = explainGistError(0);
        finalErr = true;
        if (!silent) showToast("تعذرت المزامنة مع GitHub Gist");
      } finally {
        gistBusy = false;
        updateGistUi(finalMsg, finalErr);
      }
    }

    function scheduleGistPush() {
      if (typeof window.shSetSyncDot === "function") window.shSetSyncDot("pending", "تعديلات بانتظار المزامنة...");
      clearTimeout(gistPushTimer);
      gistPushTimer = setTimeout(async () => {
        try {
          const ok = await syncWithGist(true);
          if (typeof window.shSetSyncDot === "function") window.shSetSyncDot(ok === false ? "error" : "ok", ok === false ? "تعذرت المزامنة" : "تمت المزامنة");
        } catch (err) {
          if (typeof window.shLogError === "function") window.shLogError("gistPush", err);
          if (typeof window.shSetSyncDot === "function") window.shSetSyncDot("error", "تعذرت المزامنة");
        }
      }, 1800);
    }

    document.getElementById("gistTestBtn").addEventListener("click", testGistConnection);
    document.getElementById("gistOpenWebBtn")?.addEventListener("click", () => {
      readGistInputs();
      if (!prefs.gistId) { showToast("لا يوجد معرف Gist بعد"); return; }
      window.open(`https://gist.github.com/${encodeURIComponent(prefs.gistId)}`, "_blank", "noopener,noreferrer");
    });
    document.getElementById("gistPullBtn").addEventListener("click", () => pullFromGist(false));
    document.getElementById("gistSyncNowBtn").addEventListener("click", () => syncWithGist(false));
    document.getElementById("gistTokenInput").addEventListener("change", () => { readGistInputs(); updateGistUi(); });
    document.getElementById("gistIdInput").addEventListener("change", () => { readGistInputs(); updateGistUi(); });
    document.getElementById("gistAutoSync").addEventListener("change", () => {
      readGistInputs(); updateGistUi();
      showToast(prefs.gistAutoSync ? "تم تفعيل المزامنة السحابية التلقائية" : "تم إيقاف المزامنة التلقائية");
    });

    // === Discover Latest TV Series Feature (Full-Screen Showcase + 10 Features) ===
    const discoverState = {
      mode: "streaming",
      platform: "ALL",
      genre: "ALL",
      sort: "rating",
      minRating: 0,
      yearFilter: "ALL",
      statusFilter: "ALL",
      langFilter: "ALL",
      viewMode: "grid",
      hideInLib: false,
      query: "",
      items: [],
      remoteItems: [],
      isRemoteMode: false,
      loaded: false,
      upcomingLoaded: false,
      loading: false,
      lastError: "",
      spotlightId: null,
      filtered: [],
      currentDetailId: null,
      detailCache: new Map()
    };

    const DISCOVER_PLATFORMS = ["ALL", "Netflix", "Apple TV+", "Prime Video", "HBO Max", "Disney+", "Hulu", "Paramount+", "Peacock", "AMC+", "Crunchyroll"];
    const DISCOVER_GENRES = ["ALL", "Drama", "Sci-Fi", "Thriller", "Crime", "Comedy", "Action", "Mystery", "Fantasy", "Horror", "Animation", "Documentary"];

    function getDismissedSet() {
      try {
        const arr = JSON.parse(localStorage.getItem("shashati_discover_dismissed") || "[]");
        return new Set(Array.isArray(arr) ? arr : []);
      } catch (e) { return new Set(); }
    }
    function saveDismissedSet(set) {
      try { localStorage.setItem("shashati_discover_dismissed", JSON.stringify(Array.from(set))); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
    }

    function fetchWithTimeout(url, ms = 12000, externalSignal = null, opts = null) {
      const controller = new AbortController();
      const onExtAbort = () => controller.abort();
      if (externalSignal) {
        if (externalSignal.aborted) controller.abort();
        else externalSignal.addEventListener("abort", onExtAbort, { once: true });
      }
      const timer = setTimeout(() => controller.abort(), ms);
      const reqOpts = Object.assign({}, opts || {}, { signal: controller.signal });
      return fetch(url, reqOpts).finally(() => {
        clearTimeout(timer);
        if (externalSignal) externalSignal.removeEventListener("abort", onExtAbort);
      });
    }

    async function downloadImageFile(url, filename) {
      if (!url) return;
      showToast("جاري تجهيز الصورة للتحميل...");
      try {
        const res = await fetchWithTimeout(url, 12000, null, { mode: "cors" });
        if (!res.ok) throw new Error("http");
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        const ext = (blob.type && blob.type.includes("png")) ? "png" : "jpg";
        a.download = `${String(filename || "shashati-image").replace(/[^a-zA-Z0-9_-]+/g, "_")}.${ext}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
        showToast("تم بدء تحميل الصورة");
      } catch (err) {
        window.open(url, "_blank", "noopener,noreferrer");
        showToast("فُتحت الصورة الأصلية بدقتها الكاملة في تبويب جديد للحفظ");
      }
    }

    function formatDaysUntil(dateStr) {
      if (!dateStr) return "";
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const target = new Date(dateStr + "T00:00:00");
      if (isNaN(target.getTime())) return "";
      const diff = Math.round((target - today) / 86400000);
      if (diff === 0) return "اليوم";
      if (diff === 1) return "غدا";
      if (diff > 1) return `بعد ${diff} أيام`;
      return "";
    }

    function normalizeDiscoverShow(show, airdate, isUpcoming = false) {
      if (!show || !show.name) return null;
      const rawNet = (show.webChannel && show.webChannel.name) || (show.network && show.network.name) || "";
      const mappedPlat = mapNetworkToPlatform(rawNet) || rawNet || "Other";
      const coverFull = (show.image && (show.image.original || show.image.medium)) || "";
      const cover = coverFull;
      const imdbId = (show.externals && show.externals.imdb) || "";
      const rating = (show.rating && show.rating.average) || 0;
      const year = show.premiered ? String(show.premiered).slice(0, 4) : "";
      const genres = Array.isArray(show.genres) ? [...show.genres] : [];
      if (show.type === "Documentary" && !genres.includes("Documentary")) genres.push("Documentary");
      if (show.type === "Animation" && !genres.includes("Animation")) genres.push("Animation");
      if (genres.includes("Science-Fiction") && !genres.includes("Sci-Fi")) genres.push("Sci-Fi");
      if (genres.includes("Anime") && !genres.includes("Animation")) genres.push("Animation");
      const summary = show.summary ? String(show.summary).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() : "";
      const isWeb = Boolean(show.webChannel);
      return {
        tvmazeId: show.id,
        title: show.name,
        platform: mappedPlat,
        rawNetwork: rawNet,
        isWeb,
        isUpcoming,
        status: show.status || "",
        language: show.language || "",
        showType: show.type || "",
        cover,
        coverFull,
        imdbId,
        rating,
        year,
        genres,
        summary,
        airdate: airdate || show.premiered || "",
        premiered: show.premiered || ""
      };
    }

    function renderDiscoverSkeletons() {
      const grid = document.getElementById("discoverGrid");
      const hero = document.getElementById("discoverHero");
      if (hero) hero.style.display = "none";
      if (grid) {
        grid.innerHTML = Array.from({ length: 12 }).map(() => `<div class="d-skeleton" aria-hidden="true"></div>`).join("");
      }
      const lbl = document.getElementById("discoverCountLabel");
      if (lbl) lbl.textContent = "جاري جلب أحدث العروض عالية الدقة من TVmaze...";
    }

    function addDaysIso(days) {
      const d = new Date();
      d.setDate(d.getDate() + days);
      return d.toISOString().slice(0, 10);
    }

    async function fetchDiscoverShows(force = false) {
      if (discoverState.loading) return;
      if (discoverState.loaded && !force) { renderDiscover(); return; }
      discoverState.loading = true;
      discoverState.lastError = "";
      discoverState.isRemoteMode = false;
      renderDiscoverSkeletons();

      try {
        const results = await Promise.allSettled([
          fetchWithTimeout("https://api.tvmaze.com/schedule/web").then((r) => (r.ok ? r.json() : Promise.reject(new Error("web")))),
          fetchWithTimeout("https://api.tvmaze.com/schedule?country=US").then((r) => (r.ok ? r.json() : Promise.reject(new Error("us")))),
          fetchWithTimeout(`https://api.tvmaze.com/schedule/web?date=${addDaysIso(2)}`).then((r) => (r.ok ? r.json() : [])),
          fetchWithTimeout(`https://api.tvmaze.com/schedule/web?date=${addDaysIso(5)}`).then((r) => (r.ok ? r.json() : []))
        ]);

        const webJson = results[0].status === "fulfilled" && Array.isArray(results[0].value) ? results[0].value : [];
        const usJson = results[1].status === "fulfilled" && Array.isArray(results[1].value) ? results[1].value : [];
        const up2Json = results[2].status === "fulfilled" && Array.isArray(results[2].value) ? results[2].value : [];
        const up5Json = results[3].status === "fulfilled" && Array.isArray(results[3].value) ? results[3].value : [];

        if (!webJson.length && !usJson.length && !up2Json.length && !up5Json.length) {
          throw new Error("no_data");
        }

        const map = new Map();
        const addEntry = (entry, isWebFlag, isUpFlag) => {
          const show = entry && (entry._embedded && entry._embedded.show ? entry._embedded.show : entry.show);
          if (!show || !show.id) return;
          if (show.type && !["Scripted", "Animation", "Documentary"].includes(show.type)) return;
          const norm = normalizeDiscoverShow(show, entry.airdate || "", isUpFlag);
          if (!norm) return;
          if (isWebFlag) norm.isWeb = true;
          const existing = map.get(show.id);
          if (!existing) {
            map.set(show.id, norm);
          } else {
            if (!existing.coverFull && norm.coverFull) { existing.cover = norm.coverFull; existing.coverFull = norm.coverFull; }
            if (!existing.imdbId && norm.imdbId) existing.imdbId = norm.imdbId;
            if (isUpFlag) existing.isUpcoming = true;
            if (norm.airdate > existing.airdate) existing.airdate = norm.airdate;
            if (isWebFlag) existing.isWeb = true;
          }
        };

        webJson.forEach((e) => addEntry(e, true, false));
        usJson.forEach((e) => addEntry(e, false, false));
        up2Json.forEach((e) => addEntry(e, true, true));
        up5Json.forEach((e) => addEntry(e, true, true));

        discoverState.items = Array.from(map.values());
        discoverState.loaded = true;
        discoverState.spotlightId = null;
      } catch (err) {
        discoverState.lastError = "تعذر جلب القائمة من TVmaze حاليا. تحقق من اتصال الإنترنت ثم اضغط تحديث.";
      } finally {
        discoverState.loading = false;
        renderDiscover();
      }
    }

    const _shExtSearchCache = new Map();
    const _SH_EXT_CACHE_TTL = 10 * 60 * 1000;
    let _shTvmAbort = null;
    let _shTvmSeq = 0;

    async function searchTVmazeArchive(query) {
      const q = String(query || "").trim();
      if (!q) {
        if (_shTvmAbort) { _shTvmAbort.abort(); _shTvmAbort = null; }
        discoverState.isRemoteMode = false;
        renderDiscover();
        return;
      }
      const cacheKey = "tvm:" + window.shNormSearch(q);
      const cached = _shExtSearchCache.get(cacheKey);
      if (cached && (Date.now() - cached.ts) < _SH_EXT_CACHE_TTL) {
        discoverState.remoteItems = cached.items;
        discoverState.isRemoteMode = true;
        discoverState.lastError = "";
        discoverState.loading = false;
        renderDiscover();
        return;
      }
      if (_shTvmAbort) _shTvmAbort.abort();
      const ctrl = new AbortController();
      _shTvmAbort = ctrl;
      const mySeq = ++_shTvmSeq;
      discoverState.loading = true;
      discoverState.lastError = "";
      renderDiscoverSkeletons();
      try {
        const res = await fetchWithTimeout(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`, 12000, ctrl.signal);
        if (mySeq !== _shTvmSeq) return;
        if (!res.ok) throw new Error("search");
        const arr = await res.json();
        if (mySeq !== _shTvmSeq) return;
        const seen = new Set();
        const mapped = [];
        for (const r of arr) {
          const m = normalizeDiscoverShow(r.show, r.show && r.show.premiered, false);
          if (!m || seen.has(m.tvmazeId)) continue;
          seen.add(m.tvmazeId);
          mapped.push(m);
        }
        _shExtSearchCache.set(cacheKey, { ts: Date.now(), items: mapped });
        discoverState.remoteItems = mapped;
        discoverState.isRemoteMode = true;
        mapped.forEach((m) => {
          if (!discoverState.items.some((x) => x.tvmazeId === m.tvmazeId)) discoverState.items.push(m);
        });
      } catch (e) {
        if (e && e.name === "AbortError") return;
        if (mySeq !== _shTvmSeq) return;
        discoverState.lastError = "تعذر البحث في أرشيف TVmaze حاليا.";
      } finally {
        if (mySeq === _shTvmSeq) {
          discoverState.loading = false;
          renderDiscover();
        }
      }
    }

    function matchesLanguageFilter(lang, filter) {
      if (!filter || filter === "ALL") return true;
      const val = String(lang || "").trim();
      if (filter === "OTHER") {
        return val && !["English", "Japanese", "Korean", "Spanish", "French", "German"].includes(val);
      }
      return val.toLowerCase() === filter.toLowerCase();
    }

    function getDiscoverPoolForCounts() {
      const dismissed = getDismissedSet();
      const baseList = discoverState.isRemoteMode ? discoverState.remoteItems : discoverState.items;
      return baseList.filter((item) => {
        if (dismissed.has(item.tvmazeId)) return false;
        if (!discoverState.isRemoteMode) {
          if (discoverState.mode === "streaming" && !item.isWeb) return false;
          if (discoverState.mode === "broadcast" && item.isWeb) return false;
          if (discoverState.mode === "upcoming" && !item.isUpcoming) return false;
        }
        return true;
      });
    }

    function renderDiscoverFilterChips() {
      const pool = getDiscoverPoolForCounts();
      const platCounts = { ALL: pool.length };
      const genreCounts = { ALL: pool.length };
      for (const item of pool) {
        const p = item.platform;
        if (p) platCounts[p] = (platCounts[p] || 0) + 1;
        if (Array.isArray(item.extraPlatforms)) {
          for (const ep of item.extraPlatforms) {
            if (ep && ep !== p) platCounts[ep] = (platCounts[ep] || 0) + 1;
          }
        }
        for (const g of DISCOVER_GENRES) {
          if (g !== "ALL" && typeof discoverGenreMatches === "function" && discoverGenreMatches(item, g)) {
            genreCounts[g] = (genreCounts[g] || 0) + 1;
          }
        }
      }

      const pWrap = document.getElementById("discoverPlatforms");
      if (pWrap) {
        pWrap.innerHTML = DISCOVER_PLATFORMS.map((p) => {
          const label = p === "ALL" ? "جميع المنصات" : p;
          const active = discoverState.platform === p ? "active" : "";
          const cnt = platCounts[p] || 0;
          const cntHtml = (cnt > 0 || p === "ALL") ? `<span class="d-chip-cnt">${cnt}</span>` : "";
          return `<button type="button" class="d-plat-chip ${active}" data-dplat="${esc(p)}" dir="${p === 'ALL' ? 'rtl' : 'ltr'}">${esc(label)}${cntHtml}</button>`;
        }).join("");
      }
      const gWrap = document.getElementById("discoverGenres");
      if (gWrap) {
        gWrap.innerHTML = DISCOVER_GENRES.map((g) => {
          const label = g === "ALL" ? "الكل" : g;
          const active = discoverState.genre === g ? "active" : "";
          const cnt = genreCounts[g] || 0;
          const cntHtml = (cnt > 0 || g === "ALL") ? `<span class="d-chip-cnt">${cnt}</span>` : "";
          return `<button type="button" class="d-genre-chip ${active}" data-dgenre="${esc(g)}" dir="${g === 'ALL' ? 'rtl' : 'ltr'}">${esc(label)}${cntHtml}</button>`;
        }).join("");
      }
      const dismissedCount = getDismissedSet().size;
      const restoreBtn = document.getElementById("discoverRestoreHiddenBtn");
      if (restoreBtn) {
        restoreBtn.style.display = dismissedCount > 0 ? "inline-flex" : "none";
        restoreBtn.textContent = `إظهار المخفي (${dismissedCount})`;
      }
    }

    function isSeriesInLibrary(title) {
      const key = String(title || "").trim().toLowerCase();
      return state.series.some((s) => String(s.title || "").trim().toLowerCase() === key);
    }

    function matchesYearFilter(yearStr, filter) {
      if (filter === "ALL") return true;
      const y = parseInt(yearStr, 10);
      if (!y) return false;
      if (filter === "2020-2023") return y >= 2020 && y <= 2023;
      if (filter === "older") return y < 2020;
      return String(y) === filter;
    }

    function renderDiscoverHero(item) {
      const hero = document.getElementById("discoverHero");
      if (!hero) return;
      if (!item) { hero.style.display = "none"; return; }
      hero.style.display = "flex";
      const bg = document.getElementById("discoverHeroBg");
      if (bg) bg.style.backgroundImage = item.coverFull && safeCssUrl(item.coverFull) ? `url("${safeCssUrl(item.coverFull)}")` : "none";
      const posterEl = document.getElementById("discoverHeroPoster");
      if (posterEl) {
        posterEl.innerHTML = item.coverFull
          ? `<img loading="lazy" src="${esc(item.coverFull)}" alt="${esc(item.title)}" decoding="async" />`
          : `<div class="poster-fallback" style="height:100%;"><div class="poster-fallback-title">${esc(item.title)}</div></div>`;
      }
      document.getElementById("discoverHeroTitle").textContent = item.title;
      const metaParts = [];
      if (item.rating > 0) metaParts.push(`<span class="discover-hero-rating">★ ${item.rating.toFixed(1)}</span>`);
      if (item.year) metaParts.push(`<span class="badge badge-ltr">${esc(item.year)}</span>`);
      if (item.platform && item.platform !== "Other") metaParts.push(`<span class="badge badge-ltr">${esc(item.platform)}</span>`);
      if (item.genres.length) metaParts.push(`<span style="color:var(--sh-muted-light);">${esc(item.genres.slice(0, 3).join(" • "))}</span>`);
      document.getElementById("discoverHeroMeta").innerHTML = metaParts.join("");
      const synEl = document.getElementById("discoverHeroSynopsis");
      if (synEl) {
        synEl.textContent = item.summary || "";
        synEl.style.display = item.summary ? "-webkit-box" : "none";
      }
      const inLib = isSeriesInLibrary(item.title);
      const trailerUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(item.title + " " + (item.year || "") + " official trailer")}`;
      document.getElementById("discoverHeroActions").innerHTML = `
        <button type="button" class="btn btn-primary" data-dspot="${item.tvmazeId}">عرض التفاصيل والصور</button>
        ${inLib
          ? `<span class="d-in-lib" style="flex:0 0 auto; padding:9px 16px;">في مكتبتك ✓</span>`
          : `<button type="button" class="btn" data-dadd="${item.tvmazeId}" data-dstatus="planned">+ لقائمة الانتظار</button>`}
        <a class="btn" href="${trailerUrl}" target="_blank" rel="noopener noreferrer">الإعلان (YouTube) ↗</a>
        
      `;
    }

    function renderDiscover() {
      renderDiscoverFilterChips();
      const grid = document.getElementById("discoverGrid");
      const lbl = document.getElementById("discoverCountLabel");
      if (!grid) return;

      if (discoverState.loading) { renderDiscoverSkeletons(); return; }
      if (discoverState.lastError) {
        renderDiscoverHero(null);
        if (lbl) lbl.textContent = "";
        grid.innerHTML = `<div class="discover-status">${esc(discoverState.lastError)}<br><br><button type="button" class="btn btn-primary btn-sm" id="discoverRetryBtn">إعادة المحاولة</button></div>`;
        return;
      }

      const dismissed = getDismissedSet();
      const baseList = discoverState.isRemoteMode ? discoverState.remoteItems : discoverState.items;

      let list = baseList.filter((item) => {
        if (dismissed.has(item.tvmazeId)) return false;
        if (!discoverState.isRemoteMode) {
          if (discoverState.mode === "streaming" && !item.isWeb) return false;
          if (discoverState.mode === "broadcast" && item.isWeb) return false;
          if (discoverState.mode === "upcoming" && !item.isUpcoming) return false;
          if (discoverState.mode === "crunchyroll" && item.platform !== "Crunchyroll" && !item.isCrunchyroll) return false;
        }
        if (discoverState.platform !== "ALL" && item.platform !== discoverState.platform && !(Array.isArray(item.extraPlatforms) && item.extraPlatforms.includes(discoverState.platform))) return false;
        if (discoverState.genre !== "ALL" && !discoverGenreMatches(item, discoverState.genre)) return false;
        if (discoverState.statusFilter && discoverState.statusFilter !== "ALL" && item.status !== discoverState.statusFilter) return false;
        if (discoverState.langFilter && discoverState.langFilter !== "ALL" && !matchesLanguageFilter(item.language, discoverState.langFilter)) return false;
        if (discoverState.minRating > 0 && (item.rating || 0) < discoverState.minRating) return false;
        if (!matchesYearFilter(item.year, discoverState.yearFilter)) return false;
        if (discoverState.hideInLib && isSeriesInLibrary(item.title)) return false;
        if (!discoverState.isRemoteMode && discoverState.query) {
          const hay = `${item.title} ${item.platform} ${item.genres.join(" ")}`;
          if (!window.shMatchesQuery(hay, discoverState.query) && !window.shFuzzyMatch(hay, discoverState.query)) return false;
        }
        return true;
      });

      if (discoverState.sort === "rating") {
        list.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.premiered || "").localeCompare(a.premiered || ""));
      } else if (discoverState.sort === "latest") {
        const _now = new Date();
        const _todayIso = `${_now.getFullYear()}-${String(_now.getMonth() + 1).padStart(2, "0")}-${String(_now.getDate()).padStart(2, "0")}`;
        const normDate = (val) => {
          const s = String(val || "").trim();
          if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
          if (/^\d{4}-\d{2}/.test(s)) return s.slice(0, 7) + "-01";
          if (/^\d{4}/.test(s)) return s.slice(0, 4) + "-01-01";
          return "";
        };
        const effDate = (it) => {
          const p = normDate(it.premiered || it.year);
          const a = normDate(it.airdate);
          const validP = (p && p <= _todayIso) ? p : "";
          const validA = (a && a <= _todayIso) ? a : "";
          return validP >= validA ? validP : validA;
        };
        list.sort((a, b) => {
          const db = effDate(b);
          const da = effDate(a);
          if (!db && !da) return (b.rating || 0) - (a.rating || 0);
          if (!db) return -1;
          if (!da) return 1;
          return db.localeCompare(da) || (b.rating || 0) - (a.rating || 0);
        });
      } else if (discoverState.sort === "airdate") {
        list.sort((a, b) => (b.airdate || "").localeCompare(a.airdate || "") || (b.premiered || "").localeCompare(a.premiered || ""));
      } else {
        list.sort((a, b) => a.title.localeCompare(b.title));
      }

      const totalMatched = list.length;
      discoverState.totalMatched = totalMatched;
      if (!discoverState.visibleCount || discoverState.visibleCount < 48) discoverState.visibleCount = 48;
      const shownList = list.slice(0, discoverState.visibleCount);
      discoverState.filtered = list;

      if (lbl) {
        const archTotal = discoverState.items.length;
        lbl.textContent = discoverState.isRemoteMode
          ? `نتائج البحث في أرشيف TVmaze: ${totalMatched} مسلسلا`
          : `عرض ${shownList.length} من أصل ${totalMatched} مسلسلا (الأرشيف المحمّل: ${archTotal})`;
      }

      if (!list.length) {
        renderDiscoverHero(null);
        const searchBtn = discoverState.query
          ? `<br><br><button type="button" class="btn btn-primary btn-sm" id="discoverEmptyRemoteBtn">ابحث عن "${esc(discoverState.query)}" في كامل أرشيف TVmaze</button>`
          : "";
        grid.innerHTML = `<div class="discover-status">لا توجد نتائج مطابقة للتصفية الحالية.${searchBtn}</div>`;
        return;
      }

      let spotlight = list.find((x) => x.tvmazeId === discoverState.spotlightId) || list.find((x) => x.coverFull) || list[0];
      discoverState.spotlightId = spotlight.tvmazeId;
      renderDiscoverHero(spotlight);

      grid.innerHTML = shownList.map((item) => {
        const inLib = isSeriesInLibrary(item.title);
        const imdbUrl = item.imdbId
          ? `https://www.imdb.com/title/${encodeURIComponent(item.imdbId)}/`
          : `https://www.imdb.com/find/?q=${encodeURIComponent(item.title)}&s=tt&ttype=tv`;
        const posterHtml = item.coverFull
          ? `<img src="${esc(item.coverFull)}" alt="${esc(item.title)}" loading="lazy" decoding="async" />`
          : `<div class="poster-fallback" style="height:100%;"><div class="poster-fallback-title">${esc(item.title)}</div></div>`;
        const ratingHtml = item.rating > 0 ? `<div class="d-rating-pill">★ ${item.rating.toFixed(1)}</div>` : "";
        const cdText = item.isUpcoming ? formatDaysUntil(item.airdate) : "";
        const cdHtml = cdText ? `<div class="d-countdown-pill">${esc(cdText)}</div>` : "";
        const platHtml = item.platform && item.platform !== "Other" ? `<div class="d-plat-pill">${esc(item.platform)}</div>` : "";
        const btnHtml = inLib
          ? `<div class="d-in-lib">في مكتبتك ✓</div>`
          : `<button type="button" class="btn btn-primary btn-sm d-add-btn" data-dadd="${item.tvmazeId}" data-dstatus="planned">+ إضافة</button>`;

        const stObj = (typeof translateShowStatus === "function" && item.status) ? translateShowStatus(item.status) : null;
        const stPillHtml = stObj ? `<span class="d-status-mini ${stObj.cls}">${esc(stObj.text)}</span>` : "";
        const quickAddHtml = inLib
          ? `<button type="button" aria-label="مضاف في مكتبتك" class="d-quick-add-btn in-lib" data-dquickadd="${item.tvmazeId}" title="موجود في مكتبتك" disabled>✓</button>`
          : `<button type="button" aria-label="إضافة سريعة إلى مكتبتك" class="d-quick-add-btn" data-dquickadd="${item.tvmazeId}" data-dstatus="planned" title="إضافة سريعة إلى خطتي">+</button>`;
        return `<article class="d-card" data-dspot="${item.tvmazeId}">
          <div class="d-poster">
            ${posterHtml}
            ${quickAddHtml}
            ${cdHtml}
            ${ratingHtml}
            ${platHtml}
            <button type="button" class="d-dismiss-mini" aria-label="إخفاء العمل" data-ddismiss="${item.tvmazeId}" title="لا يهمني (إخفاء)">&times;</button>
          </div>
          <div class="d-body">
            <div class="d-title" title="${esc(item.title)}">${esc(item.title)}</div>
            <div class="d-meta">
              ${item.year ? `<span>${esc(item.year)}</span>` : ""}
              ${item.genres.length ? `<span>• ${esc(item.genres[0])}</span>` : ""}
              ${stPillHtml}
            </div>
            ${item.airdate ? `<div class="d-airdate">عرض: ${esc(item.airdate)}</div>` : ""}
            <div class="d-actions">
              ${btnHtml}
              <a class="imdb-link" href="${imdbUrl}" target="_blank" rel="noopener noreferrer" style="padding:6px 9px; font-size:0.68rem;">IMDb</a>
            </div>
          </div>
        </article>`;
      }).join("");
    }

    function translateShowStatus(st) {
      if (st === "Running") return { text: "مستمر", cls: "running" };
      if (st === "Ended") return { text: "منتهي", cls: "ended" };
      if (st === "In Development") return { text: "قيد التطوير", cls: "" };
      if (st === "To Be Determined") return { text: "غير محدد بعد", cls: "" };
      return st ? { text: st, cls: "" } : null;
    }

    // === Full-Screen Image Lightbox Controller ===
    const lightboxState = { items: [], index: 0, zoomed: false };

    function renderLightbox() {
      const lb = document.getElementById("imageLightbox");
      if (!lb || !lightboxState.items.length) return;
      const idx = Math.max(0, Math.min(lightboxState.index, lightboxState.items.length - 1));
      lightboxState.index = idx;
      const cur = lightboxState.items[idx];

      const amb = document.getElementById("lbAmbientBg");
      if (amb) amb.style.backgroundImage = safeCssUrl(cur.url) ? `url("${safeCssUrl(cur.url)}")` : "none";
      const imgEl = document.getElementById("lbImg");
      imgEl.classList.add("lb-swapping");
      imgEl.onload = () => imgEl.classList.remove("lb-swapping");
      imgEl.src = cur.url;
      imgEl.alt = cur.title;
      setTimeout(() => imgEl.classList.remove("lb-swapping"), 180);
      lightboxState.zoomed = false;
      imgEl.classList.remove("is-zoomed");
      document.getElementById("lbZoomBtn").textContent = "تكبير +";

      document.getElementById("lbCounter").textContent = `${idx + 1} / ${lightboxState.items.length}`;
      const cSub = document.getElementById("lbCounterSub");
      if (cSub) cSub.textContent = `صورة ${idx + 1} من ${lightboxState.items.length}`;
      document.getElementById("lbTitle").textContent = cur.title;
      document.getElementById("lbTypeBadge").textContent = cur.type || "صورة";
      document.getElementById("lbResBadge").textContent = cur.res || "HD";
      document.getElementById("lbOpenOrigBtn").href = cur.url;

      const showNav = lightboxState.items.length > 1;
      document.getElementById("lbPrevBtn").style.display = showNav ? "grid" : "none";
      document.getElementById("lbNextBtn").style.display = showNav ? "grid" : "none";

      const dockEl = document.getElementById("lbDock");
      if (dockEl) dockEl.style.display = showNav ? "flex" : "none";
      const thumbsEl = document.getElementById("lbThumbs");
      thumbsEl.style.display = showNav ? "flex" : "none";
      if (showNav) {
        thumbsEl.innerHTML = lightboxState.items.map((it, i) => `
          <button type="button" class="lb-thumb ${i === idx ? "active" : ""}" data-lb-jump="${i}" aria-label="صورة ${i + 1}">
            <img src="${esc(it.url)}" alt="" loading="lazy" decoding="async" />
          </button>
        `).join("");
        const activeThumb = thumbsEl.querySelector(".lb-thumb.active");
        if (activeThumb) activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }

    function upgradeImgHiRes(u) {
      if (!u || typeof u !== "string") return "";
      if (u.includes("image.tmdb.org/t/p/")) return u.replace(/\/w\d+\//, "/original/");
      if (u.includes("static.tvmaze.com") && u.includes("/medium_portrait/")) return u.replace("/medium_portrait/", "/original_untouched/");
      return u;
    }
    function openLightbox(index = 0, caption = "") {
      if (typeof index === "string" && index.trim()) {
        const rawUrl = index.trim();
        const hi = upgradeImgHiRes(rawUrl);
        lightboxState.items = [{ url: hi || rawUrl, full: hi || rawUrl, src: hi || rawUrl, thumb: rawUrl, caption: String(caption || ""), title: String(caption || "") }];
        lightboxState.index = 0;
        renderLightbox();
        document.getElementById("imageLightbox")?.classList.add("open");
        return;
      }
      if (!lightboxState.items.length) return;
      lightboxState.index = Math.max(0, Math.min(Number(index) || 0, lightboxState.items.length - 1));
      renderLightbox();
      document.getElementById("imageLightbox")?.classList.add("open");
    }

    function closeLightbox() {
      const lb = document.getElementById("imageLightbox");
      if (lb) lb.classList.remove("open");
      lightboxState.zoomed = false;
      const imgEl = document.getElementById("lbImg");
      if (imgEl) imgEl.classList.remove("is-zoomed");
    }

    function stepLightbox(delta) {
      if (lightboxState.items.length <= 1) return;
      lightboxState.index = (lightboxState.index + delta + lightboxState.items.length) % lightboxState.items.length;
      renderLightbox();
    }

    function toggleLightboxZoom() {
      const imgEl = document.getElementById("lbImg");
      lightboxState.zoomed = !lightboxState.zoomed;
      imgEl.classList.toggle("is-zoomed", lightboxState.zoomed);
      document.getElementById("lbZoomBtn").textContent = lightboxState.zoomed ? "تصغير -" : "تكبير +";
    }

    document.getElementById("lbCloseBtn")?.addEventListener("click", closeLightbox);
    document.getElementById("lbPrevBtn")?.addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lbNextBtn")?.addEventListener("click", () => stepLightbox(1));
    document.getElementById("lbZoomBtn")?.addEventListener("click", toggleLightboxZoom);
    document.getElementById("lbImg")?.addEventListener("click", toggleLightboxZoom);
    document.getElementById("lbDownloadBtn")?.addEventListener("click", () => {
      const cur = lightboxState.items[lightboxState.index];
      if (cur) downloadImageFile(cur.url, `${cur.title}_${lightboxState.index + 1}`);
    });
    document.getElementById("lbStage")?.addEventListener("click", (e) => {
      if (e.target.id === "lbStage") closeLightbox();
    });
    // === Lightbox Extra Features: Mouse Wheel, Slideshow, Rotate, Fullscreen, Download All, Custom App BG ===
    let lbRotateDeg = 0;
    let lbPlayTimer = null;
    let lbWheelLock = false;
    const CUSTOM_BG_KEY = "shashati_custom_bg_v1";

    function applyCustomAppBg(url) {
      const el = document.getElementById("customAppBg");
      if (!el) return;
      if (url) {
        el.style.backgroundImage = safeCssUrl(url) ? `url("${safeCssUrl(url)}")` : "none";
        el.classList.add("active");
      } else {
        el.style.backgroundImage = "none";
        el.classList.remove("active");
      }
    }
    try { applyCustomAppBg(localStorage.getItem(CUSTOM_BG_KEY) || ""); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageRead", e); }

    function applyLbTransform() {
      const imgEl = document.getElementById("lbImg");
      if (!imgEl) return;
      const sc = lightboxState.zoomed ? 1.85 : 1;
      imgEl.style.transform = `scale(${sc}) rotate(${lbRotateDeg}deg)`;
      imgEl.style.cursor = lightboxState.zoomed ? "zoom-out" : "zoom-in";
    }

    function stopLbSlideshow() {
      if (lbPlayTimer) { clearInterval(lbPlayTimer); lbPlayTimer = null; }
      const b = document.getElementById("lbPlayBtn");
      if (b) { b.textContent = "تشغيل"; b.classList.remove("is-active"); }
    }

    document.getElementById("lbPlayBtn")?.addEventListener("click", () => {
      if (lbPlayTimer) { stopLbSlideshow(); return; }
      if (lightboxState.items.length <= 1) { showToast("توجد صورة واحدة فقط"); return; }
      const b = document.getElementById("lbPlayBtn");
      if (b) { b.textContent = "إيقاف"; b.classList.add("is-active"); }
      lbPlayTimer = setInterval(() => stepLightbox(1), 3500);
    });

    document.getElementById("lbRotateBtn")?.addEventListener("click", () => {
      lbRotateDeg = (lbRotateDeg + 90) % 360;
      applyLbTransform();
    });

    document.getElementById("lbFullBtn")?.addEventListener("click", async () => {
      const lb = document.getElementById("imageLightbox");
      try {
        if (!document.fullscreenElement) await (lb || document.documentElement).requestFullscreen();
        else await document.exitFullscreen();
      } catch (e) { showToast("ملء الشاشة غير مدعوم في هذه النافذة"); }
    });

    document.getElementById("lbSetBgBtn")?.addEventListener("click", () => {
      const cur = lightboxState.items[lightboxState.index];
      if (!cur) return;
      try { localStorage.setItem(CUSTOM_BG_KEY, cur.url); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      applyCustomAppBg(cur.url);
      showToast("تم تعيين الصورة كخلفية لموقع شاشتي");
    });

    document.getElementById("clearCustomBgBtn")?.addEventListener("click", () => {
      try { localStorage.removeItem(CUSTOM_BG_KEY); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageRemove", e); }
      applyCustomAppBg("");
      showToast("تمت إزالة الخلفية المخصصة");
    });

    document.getElementById("lbDownloadAllBtn")?.addEventListener("click", () => {
      const items = lightboxState.items || [];
      if (!items.length) return;
      showToast(`بدأ تحميل ${items.length} صورة بالتتابع...`);
      items.forEach((it, idx) => {
        setTimeout(() => downloadImageFile(it.url, `${it.title}_${idx + 1}`), idx * 650);
      });
    });

    // Mouse wheel navigation inside Lightbox stage (smoothly throttled)
    document.getElementById("imageLightbox")?.addEventListener("wheel", (e) => {
      if (e.target.closest("#lbThumbs")) return; // keep normal horizontal scroll on thumbnails
      if (lightboxState.zoomed || lightboxState.items.length <= 1) return;
      e.preventDefault();
      if (lbWheelLock) return;
      if (Math.abs(e.deltaY) < 8 && Math.abs(e.deltaX) < 8) return;
      lbWheelLock = true;
      const dir = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) > 0 ? 1 : -1;
      stepLightbox(dir);
      setTimeout(() => { lbWheelLock = false; }, 220);
    }, { passive: false });

    // Reset rotation & slideshow cleanly when rendering/closing/zooming
    const _origRenderLb = renderLightbox;
    renderLightbox = function() {
      lbRotateDeg = 0;
      _origRenderLb();
      applyLbTransform();
    };
    const _origCloseLb = closeLightbox;
    closeLightbox = function() {
      stopLbSlideshow();
      lbRotateDeg = 0;
      if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); } }
      _origCloseLb();
    };
    const _origToggleZoom = toggleLightboxZoom;
    toggleLightboxZoom = function() {
      _origToggleZoom();
      applyLbTransform();
    };

    // Touch swipe navigation for phones
    let lbTouchX = null;
    document.getElementById("lbStage")?.addEventListener("touchstart", (e) => {
      if (lightboxState.zoomed) return;
      lbTouchX = e.changedTouches[0].clientX;
    }, { passive: true });
    document.getElementById("lbStage")?.addEventListener("touchend", (e) => {
      if (lbTouchX === null || lightboxState.zoomed) return;
      const dx = e.changedTouches[0].clientX - lbTouchX;
      lbTouchX = null;
      if (Math.abs(dx) > 48) stepLightbox(dx > 0 ? -1 : 1);
    }, { passive: true });

    async function enrichDiscoverDetail(item) {
      const galSection = document.getElementById("ddGallerySection");
      const galGrid = document.getElementById("ddGalleryGrid");
      const galCount = document.getElementById("ddGalleryCount");
      let detail = discoverState.detailCache.get(item.tvmazeId);

      if (!detail) {
        try {
          const res = await fetchWithTimeout(`https://api.tvmaze.com/shows/${item.tvmazeId}?embed[]=seasons&embed[]=images&embed[]=cast&embed[]=nextepisode&embed[]=previousepisode`, 10000);
          if (res.ok) {
            detail = await res.json();
            discoverState.detailCache.set(item.tvmazeId, detail);
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }

      if (!detail || discoverState.currentDetailId !== item.tvmazeId) return;

      const badgesEl = document.getElementById("ddBadges");
      const extraBadges = [];
      const stObj = translateShowStatus(detail.status || item.status);
      if (stObj) extraBadges.push(`<span class="d-status-chip ${stObj.cls}">${esc(stObj.text)}</span>`);
      const seasons = (detail._embedded && Array.isArray(detail._embedded.seasons)) ? detail._embedded.seasons : [];
      if (seasons.length > 0) extraBadges.push(`<span class="badge">${seasons.length} ${seasons.length === 1 ? "موسم" : "مواسم"}</span>`);
      if (detail.runtime && Number.isFinite(Number(detail.runtime))) extraBadges.push(`<span class="badge">${Number(detail.runtime)} د</span>`);
      if (detail.language) extraBadges.push(`<span class="badge badge-ltr">${esc(detail.language)}</span>`);
      const nextEp = detail._embedded && detail._embedded.nextepisode;
      const prevEp = detail._embedded && detail._embedded.previousepisode;
      if (nextEp && nextEp.airdate) {
        extraBadges.push(`<span class="badge dd-next-ep">الحلقة القادمة: ${esc(nextEp.airdate)}</span>`);
      } else if (prevEp && prevEp.airdate) {
        extraBadges.push(`<span class="badge">آخر حلقة: ${esc(prevEp.airdate)}</span>`);
      }
      if (badgesEl && extraBadges.length) {
        badgesEl.insertAdjacentHTML("beforeend", extraBadges.join(""));
      }
      const castList = (detail._embedded && Array.isArray(detail._embedded.cast)) ? detail._embedded.cast.slice(0, 8) : [];
      const existingCast = document.getElementById("ddCastSection");
      if (existingCast) existingCast.remove();
      if (castList.length && badgesEl && badgesEl.parentElement) {
        const castHtml = castList.map((c) => {
          const pName = c && c.person && c.person.name ? String(c.person.name) : "";
          const cName = c && c.character && c.character.name ? String(c.character.name) : "";
          if (!pName) return "";
          return `<span class="dd-cast-chip">${esc(pName)}${cName ? ` <small>(${esc(cName)})</small>` : ""}</span>`;
        }).filter(Boolean).join("");
        if (castHtml) {
          badgesEl.insertAdjacentHTML("afterend", `<div id="ddCastSection" class="dd-cast-section"><div class="dd-cast-title">طاقم التمثيل</div><div class="dd-cast-chips">${castHtml}</div></div>`);
        }
      }

      const imgs = (detail._embedded && Array.isArray(detail._embedded.images)) ? detail._embedded.images : [];
      const gallery = imgs
        .filter((im) => im.resolutions && im.resolutions.original && im.resolutions.original.url)
        .sort((a, b) => (b.type === "background") - (a.type === "background"))
        .slice(0, 12);

      const lbItems = [];
      const mainPoster = item.coverFull || item.cover || "";
      if (mainPoster) {
        lbItems.push({ url: mainPoster, title: item.title, type: "غلاف رئيسي", res: "Original" });
      }
      gallery.forEach((im) => {
        const orig = im.resolutions.original;
        const tLabel = im.type === "background" ? "خلفية" : im.type === "poster" ? "غلاف" : (im.type === "banner" ? "بانر" : "صورة");
        const rLabel = (orig.width && orig.height) ? `${orig.width}×${orig.height}` : "HD";
        lbItems.push({ url: orig.url, title: item.title, type: tLabel, res: rLabel });
      });
      lightboxState.items = lbItems;

      if (gallery.length > 0 && galSection && galGrid) {
        galSection.style.display = "flex";
        if (galCount) galCount.textContent = `${gallery.length} صورة أصلية`;
        galGrid.innerHTML = gallery.map((im, idx) => {
          const orig = im.resolutions.original;
          const url = orig.url;
          const isPoster = im.type === "poster";
          const resLabel = (orig.width && orig.height) ? `${orig.width}×${orig.height}` : "HD";
          const typeLabel = im.type === "background" ? "خلفية" : im.type === "poster" ? "غلاف" : (im.type === "banner" ? "بانر" : "صورة");
          return `<div class="dd-gallery-item ${isPoster ? "is-poster" : ""}" data-lb-idx="${idx + 1}" title="اضغط لاستعراض الصورة بالحجم الكامل">
            <img src="${esc(url)}" alt="${esc(item.title)} image ${idx + 1}" loading="lazy" decoding="async" />
            <span class="dd-res-pill">${esc(resLabel)}</span>
            <button type="button" class="dd-dl-btn" data-ddl="${esc(url)}" data-ddlname="${esc(item.title + '_' + (idx + 1))}">تحميل</button>
          </div>`;
        }).join("");
      } else if (galSection) {
        galSection.style.display = "none";
      }
    }

    function openDiscoverDetail(tvmazeId) {
      const item = discoverState.items.find((x) => x.tvmazeId === tvmazeId);
      if (!item) return;
      discoverState.currentDetailId = tvmazeId;

      const img = item.coverFull || item.cover || "";
      document.getElementById("ddBg").style.backgroundImage = img && safeCssUrl(img) ? `url("${safeCssUrl(img)}")` : "none";
      lightboxState.items = img ? [{ url: img, title: item.title, type: "غلاف رئيسي", res: "Original" }] : [];
      document.getElementById("ddPoster").innerHTML = img
        ? `<img loading="lazy" src="${esc(img)}" alt="${esc(item.title)}" decoding="async" data-lb-idx="0" title="اضغط لاستعراض الغلاف بالحجم الكامل" />`
        : `<div class="poster-fallback" style="height:100%;"><div class="poster-fallback-title">${esc(item.title)}</div></div>`;
      const dlPosterBtn = document.getElementById("ddDownloadPosterBtn");
      if (dlPosterBtn) {
        dlPosterBtn.style.display = img ? "inline-flex" : "none";
        dlPosterBtn.onclick = () => downloadImageFile(img, item.title + "_poster");
      }

      document.getElementById("ddTitle").textContent = item.title;

      const badges = [];
      if (item.rating > 0) badges.push(`<span class="discover-hero-rating">★ ${item.rating.toFixed(1)}</span>`);
      if (item.year) badges.push(`<span class="badge badge-ltr">${esc(item.year)}</span>`);
      if (item.platform && item.platform !== "Other") badges.push(`<span class="badge badge-ltr">${esc(item.platform)}</span>`);
      document.getElementById("ddBadges").innerHTML = badges.join("");

      document.getElementById("ddGenres").innerHTML = (item.genres || [])
        .map((g) => `<span class="dd-genre-chip">${esc(g)}</span>`).join("");

      const airEl = document.getElementById("ddAir");
      const cd = item.isUpcoming ? formatDaysUntil(item.airdate) : "";
      airEl.textContent = item.airdate ? `تاريخ العرض: ${item.airdate}${cd ? " (" + cd + ")" : ""}` : "";
      airEl.style.display = item.airdate ? "block" : "none";

      const synEl = document.getElementById("ddSynopsis");
      const _synTxt = item.summary || "لا تتوفر نبذة حاليا لهذا المسلسل.";
      synEl.textContent = _synTxt;
      const _isArSyn = /[\u0600-\u06FF]/.test(_synTxt);
      synEl.setAttribute("dir", _isArSyn ? "rtl" : "ltr");
      synEl.style.direction = _isArSyn ? "rtl" : "ltr";
      synEl.style.textAlign = _isArSyn ? "right" : "left";

      const inLib = isSeriesInLibrary(item.title);
      const imdbUrl = item.imdbId
        ? `https://www.imdb.com/title/${encodeURIComponent(item.imdbId)}/`
        : `https://www.imdb.com/find/?q=${encodeURIComponent(item.title)}&s=tt&ttype=tv`;
      const trailerUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(item.title + " " + (item.year || "") + " official trailer")}`;

      document.getElementById("ddActions").innerHTML = `
        ${inLib
          ? `<span class="d-in-lib" style="flex:0 0 auto; padding:9px 16px;">في مكتبتك ✓</span>`
          : `<button type="button" class="btn btn-primary" data-dadd="${item.tvmazeId}" data-dstatus="planned">+ قائمة الانتظار</button>
             <button type="button" class="btn" data-dadd="${item.tvmazeId}" data-dstatus="watching">أتابعه الآن</button>`}
        <a class="btn" href="${trailerUrl}" target="_blank" rel="noopener noreferrer">الإعلان (YouTube) ↗</a>
        <a class="btn" href="${imdbUrl}" target="_blank" rel="noopener noreferrer">IMDb ↗</a>
        <button type="button" class="btn btn-sm" data-ddismiss="${item.tvmazeId}" style="color:var(--rose);">لا يهمني</button>
      `;

      const galSection = document.getElementById("ddGallerySection");
      if (galSection) galSection.style.display = "none";
      const oldCast = document.getElementById("ddCastSection");
      if (oldCast) oldCast.remove();
      openModal("discoverDetailModal");
      enrichDiscoverDetail(item);
    }

    const openDiscoverBtn = document.getElementById("openDiscoverBtn");
    if (openDiscoverBtn) {
      openDiscoverBtn.addEventListener("click", () => {
        if (typeof discoverState !== "undefined" && discoverState.mode === "upcoming") {
          discoverState.mode = "streaming";
          document.querySelectorAll(".d-tab").forEach((t) => t.classList.toggle("active", t.dataset.dmode === "streaming"));
        }
        document.body.classList.remove("view-upcoming");
        const upPanel = document.getElementById("upcomingRadarPanel");
        if (upPanel) upPanel.style.display = "none";
        if (typeof syncTopbarSegmented === "function") syncTopbarSegmented("discover");
        openModal("discoverModal");
        fetchDiscoverShows(false);
        if (typeof renderDiscover === "function") renderDiscover();
      });
    }
    const discoverRefreshBtn = document.getElementById("discoverRefreshBtn");
    if (discoverRefreshBtn) {
      discoverRefreshBtn.addEventListener("click", () => {
        discoverState.isRemoteMode = false;
        fetchDiscoverShows(true);
      });
    }
    const discoverRemoteSearchBtn = document.getElementById("discoverRemoteSearchBtn");
    if (discoverRemoteSearchBtn) {
      discoverRemoteSearchBtn.addEventListener("click", () => {
        const q = document.getElementById("discoverSearchInput").value.trim();
        searchTVmazeArchive(q);
      });
    }
    const discoverRandomBtn = document.getElementById("discoverRandomBtn");
    if (discoverRandomBtn) {
      discoverRandomBtn.addEventListener("click", () => {
        const dismissed = getDismissedSet();
        const pool = discoverState.items.filter((x) => !dismissed.has(x.tvmazeId) && !isSeriesInLibrary(x.title));
        const high = pool.filter((x) => (x.rating || 0) >= 7.0);
        const pickFrom = high.length ? high : pool;
        if (!pickFrom.length) { showToast("حمّل قائمة الاستكشاف أولا لاقتراح مسلسل"); return; }
        const pick = pickFrom[Math.floor(Math.random() * pickFrom.length)];
        openDiscoverDetail(pick.tvmazeId);
      });
    }
    const discoverRestoreHiddenBtn = document.getElementById("discoverRestoreHiddenBtn");
    if (discoverRestoreHiddenBtn) {
      discoverRestoreHiddenBtn.addEventListener("click", () => {
        saveDismissedSet(new Set());
        renderDiscover();
        showToast("أُعيد إظهار جميع المسلسلات المخفية");
      });
    }
    document.getElementById("discoverSortSelect")?.addEventListener("change", (e) => {
      discoverState.sort = e.target.value; discoverState.visibleCount = 48; renderDiscover();
    });
    document.getElementById("discoverMinRatingSelect")?.addEventListener("change", (e) => {
      discoverState.minRating = parseFloat(e.target.value) || 0; renderDiscover();
    });
    document.getElementById("discoverYearSelect")?.addEventListener("change", (e) => {
      discoverState.yearFilter = e.target.value; renderDiscover();
    });
    document.getElementById("discoverHideInLib")?.addEventListener("change", (e) => {
      discoverState.hideInLib = e.target.checked; renderDiscover();
    });
    const discoverSearchInput = document.getElementById("discoverSearchInput");
    if (discoverSearchInput) {
      let dTimer = null;
      discoverSearchInput.addEventListener("input", (e) => {
        clearTimeout(dTimer);
        dTimer = setTimeout(() => {
          const v = e.target.value.trim();
          discoverState.query = v;
          if (!v && discoverState.isRemoteMode) discoverState.isRemoteMode = false;
          renderDiscover();
        }, 160);
      });
      discoverSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          searchTVmazeArchive(discoverSearchInput.value.trim());
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      const lbEl = document.getElementById("imageLightbox");
      if (lbEl && lbEl.classList.contains("open")) {
        if (e.key === "ArrowLeft") { stepLightbox(1); return; }
        if (e.key === "ArrowRight") { stepLightbox(-1); return; }
      }
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("#discoverRetryBtn")) { fetchDiscoverShows(true); return; }
      if (e.target.closest("#discoverEmptyRemoteBtn")) {
        searchTVmazeArchive(discoverState.query);
        return;
      }
      if (e.target.closest("#discoverNextHeroBtn")) {
        const arr = discoverState.filtered;
        if (arr.length > 1) {
          const idx = arr.findIndex((x) => x.tvmazeId === discoverState.spotlightId);
          discoverState.spotlightId = arr[(idx + 1) % arr.length].tvmazeId;
          renderDiscover();
        }
        return;
      }
      const lbJump = e.target.closest("[data-lb-jump]");
      if (lbJump) {
        lightboxState.index = Number(lbJump.dataset.lbJump);
        renderLightbox();
        return;
      }
      const lbTrigger = e.target.closest("[data-lb-idx]");
      if (lbTrigger && !e.target.closest("[data-ddl]")) {
        openLightbox(Number(lbTrigger.dataset.lbIdx) || 0);
        return;
      }
      const dl = e.target.closest("[data-ddl]");
      if (dl) {
        e.stopPropagation();
        downloadImageFile(dl.dataset.ddl, dl.dataset.ddlname || "shashati");
        return;
      }
      const dms = e.target.closest("[data-ddismiss]");
      if (dms) {
        e.stopPropagation();
        const idNum = Number(dms.dataset.ddismiss);
        const set = getDismissedSet();
        set.add(idNum);
        saveDismissedSet(set);
        closeModal("discoverDetailModal");
        renderDiscover();
        showToast("تم إخفاء المسلسل من الاستكشاف");
        return;
      }
      const dt = e.target.closest("[data-dmode]");
      if (dt) {
        document.querySelectorAll(".d-tab").forEach((b) => b.classList.remove("active"));
        dt.classList.add("active");
        discoverState.mode = dt.dataset.dmode;
        discoverState.isRemoteMode = false;
        discoverState.spotlightId = null;
        const isTmdbMode = discoverState.mode === "tmdb_originals";
        const isUpMode = discoverState.mode === "upcoming";
        const upPanel = document.getElementById("upcomingRadarPanel");
        if (upPanel) upPanel.style.display = isUpMode ? "flex" : "none";
        const tPanel = document.getElementById("tmdbCatalogPanel");
        const fStack = document.getElementById("discoverFiltersStack");
        const dGrid = document.getElementById("discoverGrid");
        const dRows = document.getElementById("discoverRowsWrap");
        const dLoad = document.getElementById("discoverLoadMoreWrap");
        const dHero = document.getElementById("discoverHero");
        const dPresets = document.getElementById("discoverPresetsBar");
        if (tPanel) tPanel.style.display = isTmdbMode ? "flex" : "none";
        const hideStd = isTmdbMode || isUpMode;
        const dCountBar = document.querySelector(".discover-count-bar");
        if (dCountBar) dCountBar.style.display = hideStd ? "none" : "";
        if (fStack) fStack.style.display = hideStd ? "none" : "";
        if (dGrid) dGrid.style.display = hideStd ? "none" : "";
        if (dRows && hideStd) dRows.style.display = "none";
        if (dLoad && hideStd) dLoad.style.display = "none";
        if (dHero) dHero.style.display = hideStd ? "none" : "";
        if (dPresets) dPresets.style.display = hideStd ? "none" : "";
        if (isTmdbMode) {
          if (typeof initTmdbCatalogOnce === "function") initTmdbCatalogOnce();
          if (typeof fetchTmdbCatalog === "function") fetchTmdbCatalog(false);
          return;
        }
        if (isUpMode) {
          if (typeof initUpcomingRadarOnce === "function") initUpcomingRadarOnce();
          if (typeof loadUpcomingRadar === "function") loadUpcomingRadar(false);
          return;
        }
        renderDiscover();
        return;
      }
      const dp = e.target.closest("[data-dplat]");
      if (dp) {
        discoverState.platform = dp.dataset.dplat;
        discoverState.spotlightId = null;
        renderDiscover();
        return;
      }
      const dg = e.target.closest("[data-dgenre]");
      if (dg) {
        discoverState.genre = dg.dataset.dgenre;
        discoverState.spotlightId = null;
        renderDiscover();
        return;
      }
      const da = e.target.closest("[data-dadd]");
      if (da) {
        e.stopPropagation();
        const idNum = Number(da.dataset.dadd);
        const targetStatus = da.dataset.dstatus || "planned";
        const found = discoverState.items.find((x) => x.tvmazeId === idNum);
        if (!found) return;
        if (isSeriesInLibrary(found.title)) {
          showToast("المسلسل موجود بالفعل في مكتبتك");
          return;
        }
        const newEntry = {
          id: "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          title: found.title,
          query: found.title,
          season: 1,
          episode: 1,
          status: targetStatus,
          platform: found.platform || "Other",
          quality: "",
          year: found.year || "",
          rating: found.rating || 0,
          imdbId: found.imdbId || "",
          cover: found.coverFull || found.cover || "",
          genres: found.genres || [],
          summary: found.summary ? found.summary.slice(0, 220) : "",
          notes: "",
          sourceOrder: Date.now()
        };
        state.series.unshift(newEntry);
        saveState();
        renderAll();
        renderDiscover();
        if (document.getElementById("discoverDetailModal")?.classList.contains("open")) {
          openDiscoverDetail(found.tvmazeId);
        }
        showToast(targetStatus === "watching" ? `أُضيف "${found.title}" إلى أتابعه حاليا` : `أُضيف "${found.title}" إلى قائمة الانتظار`);
        return;
      }
      const ds = e.target.closest("[data-dspot]");
      if (ds && !e.target.closest("a")) {
        openDiscoverDetail(Number(ds.dataset.dspot));
        return;
      }
    });

            // === Copy Image URL inside Upgraded Lightbox ===
    document.getElementById("lbCopyUrlBtn")?.addEventListener("click", async () => {
      const cur = lightboxState.items[lightboxState.index];
      if (!cur) return;
      try {
        await navigator.clipboard.writeText(cur.url);
        showToast("تم نسخ رابط الصورة الأصلية");
      } catch (e) {
        showToast("تعذر النسخ التلقائي — افتح الصورة الأصلية لنسخ رابطها");
      }
    });

    // === Feature 4: Custom Tags & Collections ===
    const PRESET_TAGS = ["مفضلاتي", "موسم واحد", "عائلي", "كلاسيك", "أعدت مشاهدته"];
    function parseTagsInput(val) {
      return Array.from(new Set(String(val || "").split(/[,،]+/).map((s) => s.trim()).filter(Boolean)));
    }
    function renderTagPresets(activeTags) {
      const row = document.getElementById("tagPresetRow");
      if (!row) return;
      const set = new Set(activeTags || []);
      row.innerHTML = PRESET_TAGS.map((t) => `<button type="button" class="tag-preset-btn ${set.has(t) ? "active" : ""}" data-tag-preset="${esc(t)}">${esc(t)}</button>`).join("");
    }
    function renderTagStrip() {
      const strip = document.getElementById("tagStrip");
      if (!strip) return;
      const counts = new Map();
      state.series.forEach((s) => {
        (Array.isArray(s.tags) ? s.tags : []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
      });
      if (!counts.size) { strip.style.display = "none"; return; }
      strip.style.display = "flex";
      const cur = state.tagFilter || "ALL";
      const chips = [`<button type="button" class="tag-chip ${cur === "ALL" ? "active" : ""}" data-tag-filter="ALL">كل الوسوم</button>`];
      counts.forEach((cnt, tag) => {
        chips.push(`<button type="button" class="tag-chip ${cur === tag ? "active" : ""}" data-tag-filter="${esc(tag)}">${esc(tag)} (${cnt})</button>`);
      });
      strip.innerHTML = chips.join("");
    }
    const _origRenderAll = typeof renderAll === "function" ? renderAll : null;
    if (_origRenderAll) {
      renderAll = function() {
        _origRenderAll();
        renderTagStrip();
        renderLibraryDiagnostics();
      };
    }
    const _origGetFiltered = typeof getFilteredSeries === "function" ? getFilteredSeries : null;
    if (_origGetFiltered) {
      getFilteredSeries = function() {
        const list = _origGetFiltered();
        if (!state.tagFilter || state.tagFilter === "ALL") return list;
        return list.filter((s) => Array.isArray(s.tags) && s.tags.includes(state.tagFilter));
      };
    }

    // === Feature 2 & 7: Enrich Library Series Hybrid Modal (Status, Seasons, Ep Progress, Trailer, Gallery Lightbox) ===
    const libDetailCache = new Map();
    function updateHybridEpProgressBar(item) {
      const wrap = document.getElementById("hybridEpProgress");
      if (!wrap) return;
      const total = Number(item.totalEpisodes || 0);
      const curEp = Number(document.getElementById("fEpisode")?.value || item.episode || 0);
      if (total > 0) {
        const pct = Math.min(100, Math.round((curEp / total) * 100));
        wrap.style.display = "flex";
        document.getElementById("hybridEpProgressText").textContent = `تقدم الموسم الحالي: ${curEp} من ${total} حلقات`;
        document.getElementById("hybridEpProgressPct").textContent = `${pct}%`;
        document.getElementById("hybridEpProgressFill").style.width = `${pct}%`;
      } else {
        wrap.style.display = "none";
      }
    }
    async function enrichLibraryModal(item) {
      const stEl = document.getElementById("hybridShowStatus");
      const seEl = document.getElementById("hybridSeasonsBadge");
      const trEl = document.getElementById("hybridTrailerBtn");
      const glEl = document.getElementById("hybridGalleryBtn");
      const fTags = document.getElementById("fTags");
      const tags = Array.isArray(item.tags) ? item.tags : [];
      if (fTags) fTags.value = tags.join("، ");
      renderTagPresets(tags);
      updateHybridEpProgressBar(item);

      if (trEl) {
        trEl.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(item.title + " " + (item.year || "") + " official trailer")}`;
        trEl.style.display = "inline-flex";
      }
      if (stEl) stEl.style.display = "none";
      if (seEl) seEl.style.display = "none";
      if (glEl) glEl.style.display = "none";

      let detail = libDetailCache.get(item.id);
      if (!detail) {
        try {
          const r = await fetchWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(item.query || item.title)}&embed[]=seasons&embed[]=episodes&embed[]=images`, 10000);
          if (r && r.ok) {
            detail = await r.json();
            libDetailCache.set(item.id, detail);
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }
      if (!detail || document.getElementById("fId").value !== item.id) return;

      const stObj = translateShowStatus(detail.status);
      if (stEl && stObj) {
        stEl.className = `d-status-chip ${stObj.cls}`;
        stEl.textContent = stObj.text;
        stEl.style.display = "inline-flex";
      }
      const seasons = (detail._embedded && Array.isArray(detail._embedded.seasons)) ? detail._embedded.seasons : [];
      if (seEl && seasons.length) {
        seEl.textContent = `${seasons.length} ${seasons.length === 1 ? "موسم" : "مواسم"}`;
        seEl.style.display = "inline-flex";
      }
      const eps = (detail._embedded && Array.isArray(detail._embedded.episodes)) ? detail._embedded.episodes : [];
      const curSeason = Number(document.getElementById("fSeason")?.value || item.season || 1);
      const seasonEpCount = eps.filter((e) => Number(e.season) === curSeason).length;
      if (seasonEpCount > 0) {
        item.totalEpisodes = seasonEpCount;
        updateHybridEpProgressBar(item);
      }

      const imgs = (detail._embedded && Array.isArray(detail._embedded.images)) ? detail._embedded.images : [];
      const validImgs = imgs.filter((im) => im.resolutions && im.resolutions.original && im.resolutions.original.url);
      if (glEl && (validImgs.length || item.cover)) {
        glEl.style.display = "inline-flex";
        glEl.textContent = `معرض الصور (${validImgs.length || 1})`;
        glEl.onclick = () => {
          const lb = [];
          if (item.cover) lb.push({ url: item.cover, title: item.title, type: "غلاف رئيسي", res: "Original" });
          validImgs.slice(0, 14).forEach((im) => {
            const orig = im.resolutions.original;
            const tLabel = im.type === "background" ? "خلفية" : im.type === "poster" ? "غلاف" : "صورة";
            const rLabel = (orig.width && orig.height) ? `${orig.width}×${orig.height}` : "HD";
            lb.push({ url: orig.url, title: item.title, type: tLabel, res: rLabel });
          });
          lightboxState.items = lb;
          openLightbox(0);
        };
      }
    }

    const _origOpenEditModal = typeof openEditModal === "function" ? openEditModal : null;
    if (_origOpenEditModal) {
      openEditModal = function(id) {
        _origOpenEditModal(id);
        const item = state.series.find((s) => s.id === id);
        if (item) enrichLibraryModal(item);
      };
    }

    // Suggest marking completed when reaching last episode of season
    document.getElementById("hEpInc")?.addEventListener("click", () => {
      setTimeout(() => {
        const id = document.getElementById("fId").value;
        const item = state.series.find((s) => s.id === id);
        if (!item) return;
        updateHybridEpProgressBar(item);
        const curEp = Number(document.getElementById("fEpisode")?.value || 0);
        if (item.totalEpisodes > 0 && curEp >= item.totalEpisodes && item.status === "watching") {
          showToast(`وصلت لآخر حلقة (${curEp}/${item.totalEpisodes}) في هذا الموسم!`, "تحويل لمكتمل", () => {
            item.status = "completed";
            item.updatedAt = Date.now(); item.sourceOrder = Date.now();
            document.getElementById("fStatus").value = "completed";
            saveState(); renderAll(); openEditModal(id);
            showToast(`تم تحويل "${item.title}" إلى مكتمل`);
          });
        }
      }, 60);
    });

    // tags now saved atomically inside the primary #seriesForm submit handler

    // === Feature 3: Library Statistics Modal ===
    function renderStatsModal() {
      const body = document.getElementById("statsModalBody");
      if (!body) return;
      const total = state.series.length;
      const watching = state.series.filter((s) => s.status === "watching").length;
      const completed = state.series.filter((s) => s.status === "completed").length;
      const planned = state.series.filter((s) => s.status === "planned").length;
      const paused = state.series.filter((s) => s.status === "paused").length;
      const rated = state.series.filter((s) => Number(s.rating) > 0);
      const avgRating = rated.length ? (rated.reduce((a, b) => a + Number(b.rating), 0) / rated.length).toFixed(1) : "—";

      const barHtml = (label, count, max) => {
        const pct = max > 0 ? Math.round((count / max) * 100) : 0;
        return `<div class="sbar-row">
          <div class="sbar-top"><span>${esc(label)}</span><strong>${count} (${total ? Math.round((count / total) * 100) : 0}%)</strong></div>
          <div class="sbar-track"><div class="sbar-fill" style="width:${pct}%;"></div></div>
        </div>`;
      };

      const platCounts = new Map();
      const genreCounts = new Map();
      state.series.forEach((s) => {
        const pl = s.platform || "Other";
        platCounts.set(pl, (platCounts.get(pl) || 0) + 1);
        (Array.isArray(s.genres) ? s.genres : []).forEach((g) => genreCounts.set(g, (genreCounts.get(g) || 0) + 1));
      });
      const topPlats = Array.from(platCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
      const topGenres = Array.from(genreCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
      const rBuckets = [
        ["9.0 وأعلى", state.series.filter((s) => Number(s.rating) >= 9).length],
        ["8.0 – 8.9", state.series.filter((s) => Number(s.rating) >= 8 && Number(s.rating) < 9).length],
        ["7.0 – 7.9", state.series.filter((s) => Number(s.rating) >= 7 && Number(s.rating) < 8).length],
        ["أقل من 7.0", state.series.filter((s) => Number(s.rating) > 0 && Number(s.rating) < 7).length],
        ["بدون تقييم", state.series.filter((s) => !Number(s.rating)).length]
      ];

      body.innerHTML = `
        <div class="stats-kpi-grid">
          <div class="stats-kpi"><strong>${total}</strong><span>إجمالي المسلسلات</span></div>
          <div class="stats-kpi"><strong>${watching}</strong><span>أتابعه حاليا</span></div>
          <div class="stats-kpi"><strong>${completed}</strong><span>مكتمل</span></div>
          <div class="stats-kpi"><strong>${avgRating}</strong><span>متوسط التقييم</span></div>
        </div>
        <div class="stats-cols">
          <div class="stats-card">
            <h4>توزيع الحالات</h4>
            ${barHtml("أتابعه حاليا", watching, total)}
            ${barHtml("مكتمل", completed, total)}
            ${barHtml("قائمة الانتظار", planned, total)}
            ${barHtml("متوقف مؤقتا", paused, total)}
          </div>
          <div class="stats-card">
            <h4>أكثر المنصات متابعة</h4>
            ${topPlats.map(([k, v]) => barHtml(k === "Other" ? "غير محدد" : k, v, topPlats[0]?.[1] || 1)).join("")}
          </div>
          <div class="stats-card">
            <h4>أكثر التصنيفات حضورا</h4>
            ${topGenres.length ? topGenres.map(([k, v]) => barHtml(k, v, topGenres[0]?.[1] || 1)).join("") : `<div style="font-size:0.78rem; color:var(--text-muted);">تُملأ التصنيفات تلقائيا مع جلب الأغلفة</div>`}
          </div>
          <div class="stats-card">
            <h4>توزيع التقييمات</h4>
            ${rBuckets.map(([k, v]) => barHtml(k, v, Math.max(1, ...rBuckets.map((x) => x[1])))).join("")}
          </div>
        </div>`;
    }

    // === Feature 1: Weekly Episodes Calendar Modal ===
    const calCache = new Map();
    async function loadWeeklyCalendar(force = false) {
      const body = document.getElementById("calendarModalBody");
      if (!body) return;
      const watching = state.series.filter((s) => s.status === "watching");
      if (!watching.length) {
        body.innerHTML = `<div class="discover-status">لا توجد مسلسلات حاليا في قائمة «أتابعه حاليا».</div>`;
        return;
      }
      body.innerHTML = `<div class="discover-status">جاري فحص مواعيد الحلقات القادمة لـ ${watching.length} مسلسلا...</div>`;

      const entries = await Promise.all(watching.map(async (s) => {
        let info = force ? null : calCache.get(s.id);
        if (!info) {
          try {
            const r = await fetchWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(s.query || s.title)}&embed=nextepisode`, 8000);
            if (r.ok) {
              const data = await r.json();
              info = {
                status: data.status || "",
                next: data._embedded && data._embedded.nextepisode ? data._embedded.nextepisode : null
              };
              calCache.set(s.id, info);
            }
          } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
        }
        return { item: s, info };
      }));

      const today = new Date(); today.setHours(0, 0, 0, 0);
      const thisWeek = [];
      const later = [];
      const unscheduled = [];

      entries.forEach(({ item, info }) => {
        const ep = info && info.next;
        if (ep && ep.airdate) {
          const dt = new Date(ep.airdate + "T00:00:00");
          const days = Math.round((dt - today) / 86400000);
          if (days <= 7 && days >= -1) thisWeek.push({ item, ep, days });
          else later.push({ item, ep, days });
        } else {
          unscheduled.push({ item, status: info?.status || "" });
        }
      });

      thisWeek.sort((a, b) => a.days - b.days);
      later.sort((a, b) => a.days - b.days);

      const rowHtml = (item, ep, days) => {
        const cd = days === 0 ? "اليوم" : days === 1 ? "غدا" : days < 0 ? "عُرضت أمس" : `بعد ${days} أيام`;
        const epLabel = ep ? `S${String(ep.season).padStart(2,"0")}E${String(ep.number).padStart(2,"0")} • ${ep.airdate} (${cd})` : "لا يوجد موعد حلقة قادمة حاليا";
        const img = item.cover ? `<img decoding="async" class="cal-thumb" src="${esc(item.cover)}" alt="" loading="lazy" />` : `<div class="cal-thumb"></div>`;
        return `<div class="cal-row">
          ${img}
          <div class="cal-info">
            <div class="cal-title">${esc(item.title)}</div>
            <div class="cal-sub">${esc(epLabel)}</div>
          </div>
          <button type="button" class="btn btn-sm" data-cal-inc="${esc(item.id)}">+1 حلقة</button>
        </div>`;
      };

      const parts = [];
      if (thisWeek.length) {
        parts.push(`<div class="cal-group"><div class="cal-group-title">حلقات خلال هذا الأسبوع (${thisWeek.length})</div>${thisWeek.map((x) => rowHtml(x.item, x.ep, x.days)).join("")}</div>`);
      }
      if (later.length) {
        parts.push(`<div class="cal-group"><div class="cal-group-title">قادمة لاحقا (${later.length})</div>${later.map((x) => rowHtml(x.item, x.ep, x.days)).join("")}</div>`);
      }
      if (unscheduled.length) {
        parts.push(`<div class="cal-group"><div class="cal-group-title" style="color:var(--text-muted);">بانتظار إعلان موعد (${unscheduled.length})</div>${unscheduled.map((x) => rowHtml(x.item, null, 999)).join("")}</div>`);
      }
      body.innerHTML = parts.join("");
    }

    // === Feature 6: Library Diagnostics & Duplicate Cleaner ===
    function findDuplicateGroups() {
      const seen = new Map();
      let dups = 0;
      state.series.forEach((s) => {
        const key = String(s.title || "").trim().toLowerCase();
        if (seen.has(key)) dups++;
        else seen.set(key, s);
      });
      return dups;
    }
    function renderLibraryDiagnostics() {
      const grid = document.getElementById("diagGrid");
      if (!grid) return;
      const dups = findDuplicateGroups();
      const noCover = state.series.filter((s) => !s.cover).length;
      const noPlat = state.series.filter((s) => !s.platform || s.platform === "Other").length;
      const noYear = state.series.filter((s) => !s.year).length;
      grid.innerHTML = `
        <div class="diag-box"><strong>${dups}</strong><span>مكررة</span></div>
        <div class="diag-box"><strong>${noCover}</strong><span>بدون غلاف</span></div>
        <div class="diag-box"><strong>${noPlat}</strong><span>بدون منصة</span></div>
        <div class="diag-box"><strong>${noYear}</strong><span>بدون سنة</span></div>`;
    }

    document.getElementById("cleanDuplicatesBtn")?.addEventListener("click", () => {
      const snapshot = state.series.map((s) => ({ ...s }));
      const map = new Map();
      let merged = 0;
      state.series.forEach((s) => {
        const key = String(s.title || "").trim().toLowerCase();
        if (!map.has(key)) {
          map.set(key, { ...s });
        } else {
          merged++;
          const a = map.get(key);
          if ((s.season || 0) > (a.season || 0) || ((s.season || 0) === (a.season || 0) && (s.episode || 0) > (a.episode || 0))) {
            a.season = s.season; a.episode = s.episode;
          }
          if (!a.cover && s.cover) a.cover = s.cover;
          if (!a.imdbId && s.imdbId) a.imdbId = s.imdbId;
          if (!a.year && s.year) a.year = s.year;
          if ((!a.rating || a.rating === 0) && s.rating) a.rating = s.rating;
          if ((!a.platform || a.platform === "Other") && s.platform && s.platform !== "Other") a.platform = s.platform;
          if (!a.notes && s.notes) a.notes = s.notes;
        }
      });
      if (!merged) { showToast("مكتبتك نظيفة ولا توجد مسلسلات مكررة"); return; }
      state.series = Array.from(map.values());
      saveState(); renderAll();
      showToast(`تم دمج وحذف ${merged} نسخة مكررة`, "تراجع", () => {
        state.series = snapshot; saveState(); renderAll(); showToast("تم التراجع عن الدمج");
      });
    });

    document.getElementById("fillMissingBtn")?.addEventListener("click", () => {
      closeModal("settingsModal");
      if (typeof runBatchSync === "function") runBatchSync();
      showToast("بدأ فحص وجلب البيانات الناقصة تلقائيا");
    });

    // === Buttons & Global Delegation for New Features ===
    document.getElementById("openStatsBtn")?.addEventListener("click", () => {
      const uBtn = document.getElementById("openUnifiedStatsBtn");
      if (uBtn && document.getElementById("unifiedStatsModal")) {
        uBtn.click();
        return;
      }
      renderStatsModal();
      openModal("statsModal");
    });
    document.getElementById("openCalendarBtn")?.addEventListener("click", () => {
      const rc = document.getElementById("releaseCalModal");
      if (rc) {
        openModal("releaseCalModal");
        const weekBtn = rc.querySelector('[data-caltab="week"]');
        if (weekBtn) weekBtn.click();
        return;
      }
      openModal("calendarModal");
      loadWeeklyCalendar(false);
    });
    document.getElementById("calRefreshBtn")?.addEventListener("click", () => loadWeeklyCalendar(true));

    document.addEventListener("click", (e) => {
      const tf = e.target.closest("[data-tag-filter]");
      if (tf) {
        state.tagFilter = tf.dataset.tagFilter;
        state.visibleCount = 24;
        renderTagStrip();
        if (typeof renderGrid === "function") renderGrid();
        return;
      }
      const tp = e.target.closest("[data-tag-preset]");
      if (tp) {
        const tag = tp.dataset.tagPreset;
        const input = document.getElementById("fTags");
        if (!input) return;
        const list = parseTagsInput(input.value);
        const idx = list.indexOf(tag);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(tag);
        input.value = list.join("، ");
        renderTagPresets(list);
        return;
      }
      const ci = e.target.closest("[data-cal-inc]");
      if (ci) {
        const item = state.series.find((s) => s.id === ci.dataset.calInc);
        if (!item) return;
        const _calNow = Date.now();
        item.episode = (Number(item.episode) || 0) + 1;
        item.updatedAt = _calNow;
        item.sourceOrder = _calNow;
        const movedCal = (item.status === "planned" || item.status === "paused");
        if (movedCal) {
          item.status = "watching";
          if (typeof pushHistory === "function") pushHistory(item, "نقل تلقائي إلى أتابعه حاليا");
        }
        saveState(); renderAll();
        showToast(movedCal ? `نُقل «${item.title}» إلى أتابعه حاليا — الحلقة ${item.episode}` : `تمت زيادة "${item.title}" إلى الحلقة ${item.episode}`);
        return;
      }
    });

    // === Feature 8: Desktop Keyboard Shortcuts ===
    document.addEventListener("keydown", (e) => {
      const t = e.target;
      const tag = (t && t.tagName) ? t.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (t && t.isContentEditable) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector(".modal-backdrop.open, .discover-backdrop.open")) return;
      if (e.key === "/") {
        const lite = document.documentElement.getAttribute("data-layout") === "lite" || document.body.dataset.layout === "lite" || document.body.classList.contains("layout-lite");
        const sInp = lite ? document.getElementById("liteSearchInput") : document.getElementById("searchInput");
        if (sInp) { e.preventDefault(); sInp.focus(); }
      } else if (e.key.toLowerCase() === "n") {
        document.getElementById("openAddBtn")?.click();
      } else if (e.key.toLowerCase() === "d") {
        document.getElementById("openDiscoverBtn")?.click();
      } else if (e.key.toLowerCase() === "s") {
        document.getElementById("openSettingsBtn")?.click();
      } else if (e.key.toLowerCase() === "a") {
        document.getElementById("openStatsBtn")?.click();
      } else if (e.key.toLowerCase() === "c") {
        document.getElementById("openReleaseCalBtn")?.click();
      }
    });

    // === Security, Performance & Integration (5 Features) ===

    // 1) PWA Manifest Injection & Offline File Downloads
    (function initPwaManifest() {
      try {
        const manifest = {
          name: "شاشتي — متتبع المسلسلات",
          short_name: "شاشتي",
          start_url: ".",
          display: "standalone",
          dir: "rtl",
          lang: "ar",
          background_color: "#181513",
          theme_color: "#cfa36a"
        };
        const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: "application/manifest+json" });
        const link = document.createElement("link");
        link.rel = "manifest";
        link.href = URL.createObjectURL(blob);
        document.head.appendChild(link);
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      const pwaText = document.getElementById("pwaStatusText");
      if (pwaText && location.protocol.startsWith("http")) {
        pwaText.innerHTML += ` <strong style="color:var(--sage);">(متاح للتثبيت عبر HTTPS/localhost)</strong>`;
      }
    })();

    function downloadTextFile(content, filename, mime) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }

    document.getElementById("downloadManifestBtn")?.addEventListener("click", () => {
      const manifest = {
        name: "شاشتي — متتبع المسلسلات",
        short_name: "شاشتي",
        start_url: "./index.html",
        scope: "./",
        display: "standalone",
        dir: "rtl",
        lang: "ar",
        background_color: "#16110e",
        theme_color: "#101114",
        icons: [
          { src: "./icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
          { src: "./icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
        ]
      };
      downloadTextFile(JSON.stringify(manifest, null, 2), "manifest.json", "application/manifest+json");
      showToast("تم تحميل manifest.json");
    });

    document.getElementById("downloadSwBtn")?.addEventListener("click", () => {
      const swCode = `const CACHE_NAME = "shashati-v1.52.0";
const POSTER_CACHE = "shashati-posters-v1";
const CORE_ASSETS = ["./", "./index.html", "./style.css", "./app.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];
const BYPASS_API_HOSTS = new Set([
  "api.github.com",
  "gist.githubusercontent.com",
  "api.themoviedb.org",
  "api.tvmaze.com",
  "itunes.apple.com",
  "www.omdbapi.com"
]);
const ALLOWED_OPAQUE_IMG_HOSTS = new Set([
  "image.tmdb.org",
  "static.tvmaze.com",
  "is1-ssl.mzstatic.com",
  "is2-ssl.mzstatic.com",
  "is3-ssl.mzstatic.com",
  "is4-ssl.mzstatic.com",
  "is5-ssl.mzstatic.com"
]);

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS).catch(() => {}))
  );
  // Intentionally wait for SKIP_WAITING message so #shUpdateBanner appears reliably
});

self.addEventListener("message", (e) => {
  if (e.origin && e.origin !== self.location.origin) return;
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) =>
      Promise.all(ks.filter((k) => k !== CACHE_NAME && k !== POSTER_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const req = e.request;
  const url = new URL(req.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  // Never cache authenticated requests or external API/Gist responses
  if (req.headers.has("Authorization") || BYPASS_API_HOSTS.has(url.hostname)) return;

  const isSameOrigin = url.origin === self.location.origin;
  const isHtml = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  const isCodeAsset = isSameOrigin && /\\.(css|js|json)$/i.test(url.pathname);

  // Network-First for HTML navigations so users get latest release immediately
  if (isHtml) {
    if (!isSameOrigin) return;
    e.respondWith(
      fetch(req, { cache: "no-cache" }).then((res) => {
        if (res && res.ok && res.type !== "opaque") {
          const cloneIdx = res.clone();
          const cloneRoot = res.clone();
          caches.open(CACHE_NAME).then((c) => {
            c.put("./index.html", cloneIdx);
            c.put("./", cloneRoot);
          }).catch(() => {});
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then((m) => m || caches.match("./index.html"))
      )
    );
    return;
  }

  // Exact ?v= aware handling for same-origin CSS/JS/JSON assets:
  // - If exact versioned URL is already cached -> serve fast & revalidate in background
  // - If new ?v= URL is NOT cached yet -> fetch fresh immediately (no stale old code!)
  // - Fallback to ignoreSearch cached copy ONLY when offline
  if (isCodeAsset) {
    e.respondWith(
      caches.match(req).then((exactCached) => {
        const fetchOpts = url.search ? { cache: "no-cache" } : undefined;
        const net = fetch(req, fetchOpts).then((res) => {
          if (res && res.ok && res.type !== "opaque") {
            const cloneReq = res.clone();
            const cloneBase = res.clone();
            const baseKey = url.pathname.replace(/^\\/+/, "./");
            caches.open(CACHE_NAME).then((c) => {
              c.put(req, cloneReq);
              if (baseKey && baseKey !== "./") c.put(baseKey, cloneBase);
            }).catch(() => {});
          }
          return res;
        }).catch(() =>
          exactCached || caches.match(req, { ignoreSearch: true })
        );
        return exactCached || net;
      })
    );
    return;
  }

  if (req.destination === "image") {
    e.respondWith(
      caches.open(POSTER_CACHE).then((pCache) =>
        pCache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            const allowOpaque = res && res.type === "opaque" && ALLOWED_OPAQUE_IMG_HOSTS.has(url.hostname);
            if (res && ((res.ok && res.type !== "opaque") || allowOpaque)) {
              pCache.put(req, res.clone()).then(() => {
                pCache.keys().then((keys) => {
                  if (keys.length > 200) return Promise.all(keys.slice(0, keys.length - 280).map((k) => pCache.delete(k)));
                }).catch(() => {});
              }).catch(() => {});
            }
            return res;
          }).catch(() => cached || caches.match(req));
        })
      )
    );
    return;
  }

  // Only cache non-API, non-image resources if same-origin
  if (!isSameOrigin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok && res.type !== "opaque") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
`;
      downloadTextFile(swCode, "sw.js", "application/javascript");
      showToast("تم تحميل sw.js");
    });

    // 2) Persistent 30-Day Trash Bin
    const TRASH_KEY = "shashati_trash_v1";
    const TRASH_MAX_MS = 30 * 86400000;
    function loadTrash() {
      try {
        const raw = JSON.parse(localStorage.getItem(TRASH_KEY) || "[]");
        const now = Date.now();
        const valid = Array.isArray(raw) ? raw.filter((x) => x && x.item && (now - (x.deletedAt || now)) < TRASH_MAX_MS) : [];
        if (valid.length !== (Array.isArray(raw) ? raw.length : 0)) {
          localStorage.setItem(TRASH_KEY, JSON.stringify(valid));
        }
        return valid;
      } catch (e) { return []; }
    }
    function saveTrash(arr) {
      try { localStorage.setItem(TRASH_KEY, JSON.stringify(arr)); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      updateTrashBadge();
    }
    function pushToTrash(item) {
      const arr = loadTrash().filter((x) => x.item.id !== item.id);
      arr.unshift({ deletedAt: Date.now(), item });
      saveTrash(arr);
    }
    function removeFromTrash(id) {
      saveTrash(loadTrash().filter((x) => x.item.id !== id));
    }
    function updateTrashBadge() {
      const b = document.getElementById("trashCountBadge");
      if (b) b.textContent = String(loadTrash().length);
    }
    function renderTrashModal() {
      const body = document.getElementById("trashModalBody");
      if (!body) return;
      const arr = loadTrash();
      if (!arr.length) {
        body.innerHTML = `<div class="discover-status">سلة المحذوفات فارغة حاليا.</div>`;
        return;
      }
      body.innerHTML = arr.map((entry) => {
        const s = entry.item;
        const leftDays = Math.max(0, Math.ceil((TRASH_MAX_MS - (Date.now() - entry.deletedAt)) / 86400000));
        return `<div class="trash-row">
          <div class="trash-info">
            <div class="trash-title">${esc(s.title)}</div>
            <div class="trash-meta">S${s.season || 1}E${s.episode || 0} • متبقٍ ${leftDays} يوما قبل الحذف النهائي</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-primary btn-sm" data-trash-restore="${esc(s.id)}">استعادة</button>
            <button type="button" class="btn btn-sm" data-trash-purge="${esc(s.id)}" style="color:var(--rose);">حذف نهائي</button>
          </div>
        </div>`;
      }).join("");
    }
    document.getElementById("openTrashBtn")?.addEventListener("click", () => {
      renderTrashModal();
      openModal("trashModal");
    });
    document.getElementById("emptyTrashBtn")?.addEventListener("click", () => {
      if (!loadTrash().length) return;
      saveTrash([]);
      renderTrashModal();
      showToast("تم إفراغ سلة المحذوفات");
    });

    // 3) CSV & Markdown Export
    const STATUS_AR_MAP = { watching: "أتابعه حاليا", completed: "مكتمل", planned: "قائمة الانتظار", paused: "متوقف مؤقتا" };
    document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
      const headers = ["Title", "Status", "Season", "Episode", "Platform", "Rating", "Year", "IMDb", "Tags", "Notes"];
      const csvEsc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const rows = state.series.map((s) => [
        s.title,
        STATUS_AR_MAP[s.status] || s.status,
        s.season || 1,
        s.episode || 0,
        s.platform || "Other",
        s.rating || "",
        s.year || "",
        s.imdbId ? `https://www.imdb.com/title/${s.imdbId}/` : "",
        Array.isArray(s.tags) ? s.tags.join(", ") : "",
        s.notes || ""
      ].map(csvEsc).join(","));
      const csv = "\uFEFF" + headers.join(",") + "\n" + rows.join("\n");
      downloadTextFile(csv, "shashati-library.csv", "text/csv;charset=utf-8");
      showToast("تم تصدير القائمة بصيغة CSV");
    });

    document.getElementById("exportMdBtn")?.addEventListener("click", () => {
      const lines = [
        "# قائمة مسلسلاتي — شاشتي",
        "",
        "| المسلسل | الحالة | الموسم/الحلقة | المنصة | التقييم | السنة |",
        "| :--- | :--- | :---: | :--- | :---: | :---: |"
      ];
      state.series.forEach((s) => {
        const cleanTitle = String(s.title || "").replace(/\|/g, "/");
        lines.push(`| ${cleanTitle} | ${STATUS_AR_MAP[s.status] || s.status} | S${s.season || 1}E${s.episode || 0} | ${s.platform || "Other"} | ${s.rating || "—"} | ${s.year || "—"} |`);
      });
      downloadTextFile(lines.join("\n"), "shashati-library.md", "text/markdown;charset=utf-8");
      showToast("تم تصدير القائمة بصيغة Markdown");
    });

    // 4) Side-by-Side Series Comparison Modal
    function populateCompareSelects() {
      const sorted = [...state.series].sort((a, b) => a.title.localeCompare(b.title));
      const ids = ["cmpSel1", "cmpSel2", "cmpSel3"];
      ids.forEach((selId, i) => {
        const sel = document.getElementById(selId);
        if (!sel) return;
        const prev = sel.value;
        sel.innerHTML = `<option value="">${i === 2 ? "مسلسل ثالث (اختياري)" : "اختر مسلسلا..."}</option>` +
          sorted.map((s) => `<option value="${esc(s.id)}">${esc(s.title)}</option>`).join("");
        if (prev && sorted.some((s) => s.id === prev)) sel.value = prev;
        else if (!prev && i < 2 && sorted[i]) sel.value = sorted[i].id;
      });
    }
    function renderCompareGrid() {
      const grid = document.getElementById("compareGrid");
      if (!grid) return;
      const pickedIds = ["cmpSel1", "cmpSel2", "cmpSel3"]
        .map((id) => document.getElementById(id)?.value)
        .filter(Boolean);
      const unique = Array.from(new Set(pickedIds))
        .map((id) => state.series.find((s) => s.id === id))
        .filter(Boolean);
      if (!unique.length) {
        grid.innerHTML = `<div class="discover-status">اختر مسلسلين أو ثلاثة للمقارنة بينها.</div>`;
        return;
      }
      grid.innerHTML = unique.map((s) => {
        const poster = s.cover ? `<img decoding="async" src="${esc(s.cover)}" alt="${esc(s.title)}" loading="lazy" />` : `<div class="poster-fallback" style="height:100%;"><div class="poster-fallback-title">${esc(s.title)}</div></div>`;
        const imdbUrl = getImdbUrl(s);
        return `<div class="cmp-card">
          <div class="cmp-poster">${poster}</div>
          <div class="cmp-body">
            <div class="cmp-title">${esc(s.title)}</div>
            <div class="cmp-row"><span>التقييم</span><strong>${s.rating ? "★ " + Number(s.rating).toFixed(1) : "—"}</strong></div>
            <div class="cmp-row"><span>الحالة</span><strong>${esc(STATUS_AR_MAP[s.status] || s.status)}</strong></div>
            <div class="cmp-row"><span>التقدم</span><strong>S${s.season || 1}E${s.episode || 0}${s.totalEpisodes ? " / " + s.totalEpisodes : ""}</strong></div>
            <div class="cmp-row"><span>المنصة</span><strong dir="ltr">${esc(s.platform || "Other")}</strong></div>
            <div class="cmp-row"><span>السنة</span><strong>${esc(s.year || "—")}</strong></div>
            <div class="cmp-row"><span>الجودة</span><strong>${esc(s.quality || "—")}</strong></div>
            <a class="btn btn-sm" href="${imdbUrl}" target="_blank" rel="noopener noreferrer" style="margin-top:6px; justify-content:center;">IMDb ↗</a>
          </div>
        </div>`;
      }).join("");
    }
    document.getElementById("openCompareBtn")?.addEventListener("click", () => {
      populateCompareSelects();
      renderCompareGrid();
      openModal("compareModal");
    });
    ["cmpSel1", "cmpSel2", "cmpSel3"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", renderCompareGrid);
    });

    // 5) Optional PIN Lock (PBKDF2-SHA256 with random salt + lockout)
    const PIN_KEY = "shashati_pin_hash_v1";
    const PIN_SALT_KEY = "shashati_pin_salt_v1";
    const PIN_FAIL_KEY = "shashati_pin_fails_v1";
    const PIN_LOCK_UNTIL_KEY = "shashati_pin_lock_until_v1";
    let pinBuffer = "";
    function _getPinSaltBytes() {
      let s = "";
      try { s = localStorage.getItem(PIN_SALT_KEY) || ""; } catch (e) {}
      if (!s) return null;
      try { return b64ToBuf(s); } catch (e) { return null; }
    }
    async function _pbkdf2Pin(pin, saltBytes) {
      if (!window.crypto || !crypto.subtle) throw new Error("Web Crypto API unavailable");
      const baseKey = await crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode("shashati::" + pin),
        "PBKDF2",
        false,
        ["deriveBits"]
      );
      const bits = await crypto.subtle.deriveBits(
        { name: "PBKDF2", salt: saltBytes, iterations: 120000, hash: "SHA-256" },
        baseKey,
        256
      );
      return Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    async function hashPin(pin, newSalt) {
      if (!window.crypto || !crypto.subtle) throw new Error("Web Crypto API unavailable");
      if (newSalt) {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const h = await _pbkdf2Pin(pin, salt);
        return { hash: "pbkdf2$" + h, saltB64: bufToB64(salt) };
      }
      const stored = getStoredPinHash();
      if (stored.startsWith("pbkdf2$")) {
        const salt = _getPinSaltBytes();
        if (!salt) return "";
        return "pbkdf2$" + await _pbkdf2Pin(pin, salt);
      }
      // Legacy SHA-256 fallback verification only (upgraded on next save)
      const data = new TextEncoder().encode("shashati::" + pin);
      const buf = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    function _getPinLockRemainingSec() {
      try {
        const until = Number(localStorage.getItem(PIN_LOCK_UNTIL_KEY) || 0);
        const rem = Math.ceil((until - Date.now()) / 1000);
        return rem > 0 ? rem : 0;
      } catch (e) { return 0; }
    }
    function _recordPinFailure() {
      try {
        const fails = Number(localStorage.getItem(PIN_FAIL_KEY) || 0) + 1;
        localStorage.setItem(PIN_FAIL_KEY, String(fails));
        if (fails >= 5) {
          const waitSec = Math.min(300, 30 * Math.pow(2, Math.floor((fails - 5) / 2)));
          localStorage.setItem(PIN_LOCK_UNTIL_KEY, String(Date.now() + waitSec * 1000));
        }
      } catch (e) {}
    }
    function _resetPinFailures() {
      try {
        localStorage.removeItem(PIN_FAIL_KEY);
        localStorage.removeItem(PIN_LOCK_UNTIL_KEY);
      } catch (e) {}
    }
    function getStoredPinHash() {
      try { return localStorage.getItem(PIN_KEY) || ""; } catch (e) { return ""; }
    }
    function updatePinSettingsUi() {
      const has = Boolean(getStoredPinHash());
      const badge = document.getElementById("pinStatusBadge");
      if (badge) badge.textContent = has ? "مفعل 🔒" : "غير مفعل";
      const ln = document.getElementById("pinLockNowBtn");
      const rm = document.getElementById("pinRemoveBtn");
      if (ln) ln.style.display = has ? "inline-flex" : "none";
      if (rm) rm.style.display = has ? "inline-flex" : "none";
    }
    function renderPinDots() {
      const dots = document.getElementById("pinDots");
      if (!dots) return;
      const count = Math.max(4, pinBuffer.length);
      dots.innerHTML = Array.from({ length: count }).map((_, i) => `<span class="pin-dot ${i < pinBuffer.length ? "filled" : ""}"></span>`).join("");
    }
    function lockAppWithPin() {
      if (!getStoredPinHash()) return;
      pinBuffer = "";
      const errEl = document.getElementById("pinErr");
      const rem = _getPinLockRemainingSec();
      if (errEl) errEl.textContent = rem > 0 ? `تم قفل المحاولات مؤقتا (${rem} ثانية)` : "";
      renderPinDots();
      document.getElementById("pinLockOverlay")?.classList.add("open");
    }
    async function _verifyEnteredPin(pinVal) {
      const stored = getStoredPinHash();
      if (!stored) return true;
      if (!window.crypto || !crypto.subtle) return false;
      const h = await hashPin(pinVal, false);
      if (h && h === stored) {
        if (!stored.startsWith("pbkdf2$")) {
          // Transparently upgrade legacy SHA-256 PIN to PBKDF2-SHA256
          try {
            const upg = await hashPin(pinVal, true);
            localStorage.setItem(PIN_KEY, upg.hash);
            localStorage.setItem(PIN_SALT_KEY, upg.saltB64);
          } catch (e) {}
        }
        return true;
      }
      return false;
    }
    async function checkPinBuffer() {
      const stored = getStoredPinHash();
      if (!stored) return;
      const rem = _getPinLockRemainingSec();
      const errEl = document.getElementById("pinErr");
      if (rem > 0) {
        if (errEl) errEl.textContent = `تم قفل المحاولات مؤقتا (${rem} ثانية)`;
        pinBuffer = "";
        renderPinDots();
        return;
      }
      try {
        if (await _verifyEnteredPin(pinBuffer)) {
          _resetPinFailures();
          document.getElementById("pinLockOverlay")?.classList.remove("open");
          pinBuffer = "";
          return;
        }
      } catch (e) {
        if (errEl) errEl.textContent = "المتصفح لا يدعم التشفير المطلوب";
        pinBuffer = "";
        renderPinDots();
        return;
      }
      if (pinBuffer.length >= 6) {
        _recordPinFailure();
        const lockSec = _getPinLockRemainingSec();
        if (errEl) errEl.textContent = lockSec > 0 ? `تم قفل المحاولات مؤقتا (${lockSec} ثانية)` : "رمز المرور غير صحيح";
        const box = document.getElementById("pinBox");
        if (box) { box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake"); }
        pinBuffer = "";
        renderPinDots();
      }
    }
    async function _promptCurrentPinIfSet(actionLabel) {
      if (!getStoredPinHash()) return true;
      const rem = _getPinLockRemainingSec();
      if (rem > 0) { showToast(`انتظر ${rem} ثانية قبل المحاولة مجددا`); return false; }
      const cur = await window.shPromptDialog(`أدخل رمز المرور الحالي ${actionLabel}:`, "", { title: "تحقق من رمز المرور", okText: "تحقق", inputType: "password" });
      if (cur === null) return false;
      try {
        if (await _verifyEnteredPin(String(cur).trim())) { _resetPinFailures(); return true; }
      } catch (e) {}
      _recordPinFailure();
      showToast("رمز المرور الحالي غير صحيح");
      return false;
    }
    document.getElementById("pinSaveBtn")?.addEventListener("click", async () => {
      if (!window.crypto || !crypto.subtle) { showToast("متصفحك لا يدعم التشفير الآمن (Web Crypto API)"); return; }
      const val = (document.getElementById("pinSetupInput")?.value || "").trim();
      if (!/^\d{4,6}$/.test(val)) { showToast("أدخل رمزا مكونا من 4 إلى 6 أرقام فقط"); return; }
      if (!(await _promptCurrentPinIfSet("لتغيير الرمز"))) return;
      try {
        const res = await hashPin(val, true);
        localStorage.setItem(PIN_KEY, res.hash);
        localStorage.setItem(PIN_SALT_KEY, res.saltB64);
        _resetPinFailures();
      } catch (e) { window.shLogError?.("pinSave", e); showToast("تعذر حفظ رمز المرور بأمان"); return; }
      document.getElementById("pinSetupInput").value = "";
      updatePinSettingsUi();
      showToast("تم تفعيل قفل رمز المرور بنجاح");
    });
    document.getElementById("pinRemoveBtn")?.addEventListener("click", async () => {
      if (!(await _promptCurrentPinIfSet("لإزالة القفل"))) return;
      try {
        localStorage.removeItem(PIN_KEY);
        localStorage.removeItem(PIN_SALT_KEY);
        _resetPinFailures();
      } catch (e) { window.shLogError?.("pinRemove", e); }
      updatePinSettingsUi();
      showToast("تمت إزالة قفل رمز المرور");
    });
    document.getElementById("pinLockNowBtn")?.addEventListener("click", () => {
      closeModal("settingsModal");
      lockAppWithPin();
    });
    document.addEventListener("click", (e) => {
      const tr = e.target.closest("[data-trash-restore]");
      if (tr) {
        const id = tr.dataset.trashRestore;
        const found = loadTrash().find((x) => x.item.id === id);
        if (!found) return;
        removeFromTrash(id);
        state.series.unshift(found.item);
        saveState(); renderAll(); renderTrashModal();
        showToast(`تمت استعادة "${found.item.title}"`);
        return;
      }
      const tp = e.target.closest("[data-trash-purge]");
      if (tp) {
        removeFromTrash(tp.dataset.trashPurge);
        renderTrashModal();
        showToast("تم حذف المسلسل نهائيا");
        return;
      }
      const pk = e.target.closest("[data-pkey]");
      if (pk) {
        const k = pk.dataset.pkey;
        if (k === "clear") pinBuffer = "";
        else if (k === "back") pinBuffer = pinBuffer.slice(0, -1);
        else if (pinBuffer.length < 6) pinBuffer += k;
        if (_getPinLockRemainingSec() === 0) document.getElementById("pinErr").textContent = "";
        renderPinDots();
        if (pinBuffer.length >= 4) checkPinBuffer();
      }
    });

    updateTrashBadge();
    updatePinSettingsUi();
    if (getStoredPinHash()) lockAppWithPin();

    // === Local Storage Health, Persistent Storage, Rolling Snapshots & AES-GCM Encryption ===
    async function refreshStorageInfo() {
      const badge = document.getElementById("storagePersistBadge");
      const text = document.getElementById("storageQuotaText");
      const bar = document.getElementById("storageQuotaBar");
      const btn = document.getElementById("requestPersistBtn");

      if (navigator.storage && navigator.storage.persisted) {
        try {
          const isPersisted = await navigator.storage.persisted();
          if (badge) badge.textContent = isPersisted ? "دائم ومحمي ✓" : "غير محمي بعد";
          if (btn) btn.style.display = isPersisted ? "none" : "inline-flex";
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      } else if (badge) {
        badge.textContent = "غير مدعوم";
      }

      let lsBytes = 0;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i) || "";
          lsBytes += (k.length + (localStorage.getItem(k) || "").length) * 2;
        }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageRead", e); }
      const lsKb = (lsBytes / 1024).toFixed(1);

      if (navigator.storage && navigator.storage.estimate) {
        try {
          const est = await navigator.storage.estimate();
          const usedMb = ((est.usage || 0) / (1024 * 1024)).toFixed(2);
          const quotaMb = ((est.quota || 0) / (1024 * 1024)).toFixed(0);
          const pct = est.quota ? Math.min(100, Math.max(1, Math.round(((est.usage || 0) / est.quota) * 100))) : 0;
          if (text) text.textContent = `المستخدم في المتصفح: ${usedMb} ميغابايت من أصل ${quotaMb} ميغابايت (حجم localStorage: ${lsKb} كيلوبايت).`;
          if (bar) bar.style.width = `${pct}%`;
        } catch (e) {
          if (text) text.textContent = `حجم بيانات localStorage الحالي: ${lsKb} كيلوبايت.`;
        }
      } else if (text) {
        text.textContent = `حجم بيانات localStorage الحالي: ${lsKb} كيلوبايت.`;
      }
    }

    document.getElementById("requestPersistBtn")?.addEventListener("click", async () => {
      if (!navigator.storage || !navigator.storage.persist) {
        showToast("متصفحك لا يدعم طلب التخزين الدائم");
        return;
      }
      try {
        const granted = await navigator.storage.persist();
        refreshStorageInfo();
        showToast(granted ? "تم تفعيل التخزين الدائم لحماية مكتبتك" : "رفض المتصفح الطلب حاليا — أضف الموقع للمفضلة أو حاول مجددا");
      } catch (e) {
        showToast("تعذر طلب التخزين الدائم");
      }
    });

    document.getElementById("refreshStorageBtn")?.addEventListener("click", () => {
      refreshStorageInfo();
      showToast("تم تحديث معلومات المساحة");
    });

    document.getElementById("clearTempCacheBtn")?.addEventListener("click", () => {
      let cleared = 0;
      if (typeof discoverState !== "undefined" && discoverState.detailCache) {
        cleared += discoverState.detailCache.size;
        discoverState.detailCache.clear();
      }
      if (typeof libDetailCache !== "undefined") {
        cleared += libDetailCache.size;
        libDetailCache.clear();
      }
      if (typeof calCache !== "undefined") {
        cleared += calCache.size;
        calCache.clear();
      }
      refreshStorageInfo();
      showToast(`تم تنظيف الكاش المؤقت (${cleared} عنصر) دون المساس بمكتبتك`);
    });

    // Dedicated IndexedDB for rolling snapshots (max 5)
    const SNAP_DB = "shashati_snapshots_db";
    const SNAP_STORE = "snapshots";
    function openSnapDb() {
      return new Promise((resolve, reject) => {
        if (!window.indexedDB) return reject(new Error("no_idb"));
        const req = indexedDB.open(SNAP_DB, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(SNAP_STORE)) {
            db.createObjectStore(SNAP_STORE, { keyPath: "id" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    async function saveLocalSnapshot(manual = false) {
      try {
        const db = await openSnapDb();
        const tx = db.transaction(SNAP_STORE, "readwrite");
        const store = tx.objectStore(SNAP_STORE);
        const snap = {
          id: "snap_" + Date.now(),
          ts: Date.now(),
          count: state.series.length,
          series: JSON.parse(JSON.stringify(state.series))
        };
        store.put(snap);
        await new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = rej; });

        // Prune to latest 5
        const all = await listLocalSnapshots();
        if (all.length > 5) {
          const delTx = db.transaction(SNAP_STORE, "readwrite");
          const delStore = delTx.objectStore(SNAP_STORE);
          all.slice(5).forEach((old) => delStore.delete(old.id));
        }
        renderSnapshotsList();
        if (manual) showToast("تم حفظ لقطة أمان داخل المتصفح");
      } catch (e) {
        if (manual) showToast("تعذر حفظ اللقطة في IndexedDB");
      }
    }
    async function listLocalSnapshots() {
      try {
        const db = await openSnapDb();
        const tx = db.transaction(SNAP_STORE, "readonly");
        const req = tx.objectStore(SNAP_STORE).getAll();
        const list = await new Promise((res, rej) => { req.onsuccess = () => res(req.result || []); req.onerror = rej; });
        return list.sort((a, b) => (b.ts || 0) - (a.ts || 0));
      } catch (e) { return []; }
    }
    async function renderSnapshotsList() {
      const wrap = document.getElementById("snapshotsList");
      if (!wrap) return;
      const list = await listLocalSnapshots();
      if (!list.length) {
        wrap.innerHTML = `<div style="font-size:0.75rem; color:var(--text-dim);">لا توجد لقطات محفوظة بعد — اضغط «حفظ لقطة الآن» لإنشاء أول نسخة.</div>`;
        return;
      }
      wrap.innerHTML = list.map((sn) => {
        const dt = new Date(sn.ts).toLocaleString("ar-SA", { dateStyle: "short", timeStyle: "short" });
        return `<div class="trash-row" style="padding:8px 10px;">
          <div class="trash-info">
            <div style="font-size:0.8rem; font-weight:700; color:var(--text-main);">${esc(dt)}</div>
            <div class="trash-meta">${sn.count} مسلسلا</div>
          </div>
          <button type="button" class="btn btn-sm" data-snap-restore="${esc(sn.id)}">استعادة</button>
        </div>`;
      }).join("");
    }
    document.getElementById("saveSnapshotNowBtn")?.addEventListener("click", () => saveLocalSnapshot(true));
    document.addEventListener("click", async (e) => {
      const sr = e.target.closest("[data-snap-restore]");
      if (!sr) return;
      const all = await listLocalSnapshots();
      const found = all.find((x) => x.id === sr.dataset.snapRestore);
      if (!found || !Array.isArray(found.series)) return;
      const prev = JSON.parse(JSON.stringify(state.series));
      state.series = JSON.parse(JSON.stringify(found.series));
      saveState(); renderAll();
      showToast(`تمت استعادة لقطة (${found.count} مسلسلا)`, "تراجع", () => {
        state.series = prev; saveState(); renderAll(); showToast("تم التراجع عن استعادة اللقطة");
      });
    });

    // Auto-snapshot (throttled: max once every 10 minutes on save)
    let _lastAutoSnapTs = 0;
    const _origSaveStateSnap = typeof saveState === "function" ? saveState : null;
    if (_origSaveStateSnap) {
      saveState = function(...args) {
        _origSaveStateSnap.apply(this, args);
        if (Date.now() - _lastAutoSnapTs > 600000) {
          _lastAutoSnapTs = Date.now();
          saveLocalSnapshot(false);
        }
      };
    }

    // AES-GCM Backup Encryption / Decryption via Web Crypto API
    async function deriveEncKey(password, salt) {
      const baseKey = await crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(password),
        "PBKDF2",
        false,
        ["deriveKey"]
      );
      return crypto.subtle.deriveKey(
        { name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
      );
    }
    function bufToB64(buf) {
      const bytes = new Uint8Array(buf);
      let bin = "";
      bytes.forEach((b) => { bin += String.fromCharCode(b); });
      return btoa(bin);
    }
    function b64ToBuf(b64) {
      const bin = atob(b64);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }

    document.getElementById("exportEncBtn")?.addEventListener("click", async () => {
      const pass = (document.getElementById("encBackupPassword")?.value || "").trim();
      if (pass.length < 8) { showToast("أدخل كلمة مرور من 8 أحرف على الأقل"); return; }
      if (!window.crypto || !crypto.subtle) { showToast("متصفحك لا يدعم التشفير عبر Web Crypto API في هذا السياق"); return; }
      try {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const key = await deriveEncKey(pass, salt);
        const safePrefs = getSafeExportPrefs();
        const payload = JSON.stringify({ app: "shashati", exportedAt: new Date().toISOString(), prefs: safePrefs, series: state.series, movies: (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) ? _mvState.movies : [] });
        const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(payload));
        const outObj = {
          encrypted: true,
          alg: "AES-GCM-256",
          salt: bufToB64(salt),
          iv: bufToB64(iv),
          data: bufToB64(cipher)
        };
        downloadTextFile(JSON.stringify(outObj, null, 2), "shashati-backup.enc.json", "application/json");
        showToast("تم تصدير النسخة الاحتياطية المشفرة بنجاح");
      } catch (e) {
        showToast("حدث خطأ أثناء التشفير");
      }
    });

    document.getElementById("importEncBtn")?.addEventListener("click", () => {
      const pass = (document.getElementById("encBackupPassword")?.value || "").trim();
      if (pass.length < 8) { showToast("اكتب كلمة مرور التشفير (8 أحرف على الأقل) أولا ثم اضغط استيراد مشفر"); return; }
      document.getElementById("importEncInput")?.click();
    });

    document.getElementById("importEncInput")?.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      e.target.value = "";
      if (!file) return;
      const pass = (document.getElementById("encBackupPassword")?.value || "").trim();
      try {
        const raw = JSON.parse(await file.text());
        if (!raw.encrypted || !raw.salt || !raw.iv || !raw.data) { showToast("هذا الملف ليس نسخة مشفرة صالحة"); return; }
        const saltBuf = b64ToBuf(raw.salt);
        const ivBuf = b64ToBuf(raw.iv);
        if (saltBuf.length !== 16 || ivBuf.length !== 12) { showToast("معاملات التشفير في الملف غير صالحة"); return; }
        const key = await deriveEncKey(pass, saltBuf);
        const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv: ivBuf }, key, b64ToBuf(raw.data));
        const decoded = JSON.parse(new TextDecoder().decode(plainBuf));
        if (!Array.isArray(decoded.series)) throw new Error("bad");
        const safeSeries = decoded.series.map(normalizeSeriesRecord).filter(Boolean);
        const prev = JSON.parse(JSON.stringify(state.series));
        state.series = safeSeries;
        saveState(); renderAll();
        showToast(`تم فك التشفير واستعادة ${decoded.series.length} مسلسلا`, "تراجع", () => {
          state.series = prev; saveState(); renderAll(); showToast("تم التراجع");
        });
      } catch (err) {
        showToast("تعذر فك التشفير — تحقق من صحة كلمة المرور");
      }
    });

    document.getElementById("openSettingsBtn")?.addEventListener("click", () => {
      refreshStorageInfo();
      renderSnapshotsList();
    });

    // === Dual Layout Controller (Classic & Studio Sidebar) ===
    function applyLayoutPref() {
      const mode = (prefs.layout === "studio" || prefs.layout === "lite") ? prefs.layout : "classic";
      if (prefs.layout && prefs.layout !== mode) { prefs.layout = mode; try { savePrefs(); } catch (_) { if (typeof window.shLogError === "function") window.shLogError("save", _); } }
      document.documentElement.setAttribute("data-layout", mode);
      document.querySelectorAll("[data-layout-pick]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.layoutPick === mode);
      });
    }

    function syncStudioSidebar() {
      if (document.documentElement.dataset.layout !== "studio") return;
      const total = state.series.length;
      const counts = {
        all: total,
        watching: state.series.filter((s) => s.status === "watching").length,
        completed: state.series.filter((s) => s.status === "completed").length,
        planned: state.series.filter((s) => s.status === "planned").length,
        paused: state.series.filter((s) => s.status === "paused").length
      };
      Object.entries(counts).forEach(([k, v]) => {
        const el = document.getElementById("scnt-" + k);
        if (el) el.textContent = String(v);
      });
      const sub = document.getElementById("studioTotalSub");
      if (sub) sub.textContent = `${total} مسلسلا في مكتبتك`;

      document.querySelectorAll("[data-studio-status]").forEach((b) => {
        b.classList.toggle("active", b.dataset.studioStatus === state.statusFilter);
      });

      const platWrap = document.getElementById("studioPlatList");
      if (platWrap && typeof PLATFORM_LIST !== "undefined") {
        platWrap.innerHTML = ["ALL", ...PLATFORM_LIST].map((p) => {
          const label = p === "ALL" ? "الكل" : (p === "Other" ? "أخرى" : p);
          const active = state.platformFilter === p ? "active" : "";
          return `<button type="button" class="studio-plat-pill ${active}" data-studio-plat="${esc(p)}">${esc(label)}</button>`;
        }).join("");
      }
    }

    const _origApplyPrefsLayout = applyPrefs;
    applyPrefs = function() {
      _origApplyPrefsLayout();
      applyLayoutPref();
    };

    const _origRenderAllStudio = renderAll;
    renderAll = function() {
      _origRenderAllStudio();
      syncStudioSidebar();
    };

    document.getElementById("studioBackClassicBtn")?.addEventListener("click", () => {
      prefs.layout = "classic"; savePrefs(); applyLayoutPref();
      showToast("تم التبديل إلى النمط الكلاسيكي");
    });

    document.addEventListener("click", (e) => {
      const lp = e.target.closest("[data-layout-pick]");
      if (lp) {
        prefs.layout = ["studio", "lite"].includes(lp.dataset.layoutPick) ? lp.dataset.layoutPick : "classic";
        savePrefs();
        applyLayoutPref();
        syncStudioSidebar();
        window.scrollTo({ top: 0, behavior: "smooth" });
        const modeToast = prefs.layout === "lite"
          ? "تم تفعيل الوضع الخفيف"
          : prefs.layout === "studio"
            ? "تم تفعيل نمط استوديو العمود الجانبي"
            : "تم تفعيل النمط الكلاسيكي";
        showToast(modeToast);
        return;
      }
      const ss = e.target.closest("[data-studio-status]");
      if (ss) {
        if (document.body.classList.contains("view-discover")) closeModal("discoverModal");
        const st = ss.dataset.studioStatus;
        const tab = document.querySelector(`.tab-btn[data-status="${st}"]`);
        if (tab) tab.click();
        else { state.statusFilter = st; state.visibleCount = 24; renderAll(); }
        syncStudioSidebar();
        return;
      }
      const sp = e.target.closest("[data-studio-plat]");
      if (sp) {
        if (document.body.classList.contains("view-discover")) closeModal("discoverModal");
        state.platformFilter = sp.dataset.studioPlat;
        state.visibleCount = 24;
        renderPlatforms();
        if (typeof transitionStage === "function") transitionStage(renderGrid);
        else renderGrid();
        syncStudioSidebar();
        return;
      }
      const sc = e.target.closest("[data-studio-click]");
      if (sc) {
        document.getElementById(sc.dataset.studioClick)?.click();
      }
    });


    // === Patch Gaps 8 JS: Favorites, Personal Rating, History, Episode Checklist, TMDB, Bulk, Topbar Dropdown, Studio Drawer ===
    const HISTORY_KEY = "shashati_history_v1";
    const bulkSelected = new Set();
    let bulkMode = false;

    function loadHistory() {
      try {
        const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch (e) { return []; }
    }
    function pushHistory(item, actionLabel) {
      if (!item) return;
      const list = loadHistory();
      list.unshift({
        id: item.id,
        title: item.title,
        action: actionLabel,
        season: item.season || 1,
        episode: item.episode || 0,
        at: new Date().toISOString()
      });
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 200))); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
    }
    function renderHistoryModal() {
      const wrap = document.getElementById("historyList");
      if (!wrap) return;
      const q = (document.getElementById("historySearchInput")?.value || "").trim();
      const rows = loadHistory().filter((h) => !q || window.shMatchesQuery(`${h.title} ${h.action}`, q));
      if (!rows.length) {
        wrap.innerHTML = `<div class="empty-state" style="padding:24px;">لا توجد سجلات مشاهدة مطابقة بعد.</div>`;
        return;
      }
      wrap.innerHTML = rows.map((h) => {
        const d = new Date(h.at);
        const dt = isNaN(d.getTime()) ? "" : d.toLocaleString("ar-SA", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
        return `<div class="history-row">
          <div>
            <div class="history-row-title">${esc(h.title)}</div>
            <div class="history-row-sub">${esc(h.action)} • <span dir="ltr">S${String(h.season).padStart(2,"0")} E${String(h.episode).padStart(2,"0")}</span></div>
          </div>
          <div class="history-row-time">${esc(dt)}</div>
        </div>`;
      }).join("");
    }

    // Favorites Shelf
    function renderFavoritesShelf() {
      const shelf = document.getElementById("favoritesShelf");
      const strip = document.getElementById("favoritesStrip");
      const sub = document.getElementById("favoritesSub");
      if (!shelf || !strip) return;
      const favs = state.series.filter((s) => s.favorite);
      if (!favs.length) { shelf.classList.remove("show"); return; }
      shelf.classList.add("show");
      if (sub) sub.textContent = `${favs.length} مسلسل في المفضلة للوصول السريع`;
      strip.innerHTML = favs.map((item) => `
        <div class="fav-mini-card" data-action="edit" data-id="${esc(item.id)}">
          <div class="fav-mini-poster">${posterHtml(item, false, true)}</div>
          <div class="fav-mini-body">
            <div class="fav-mini-title" title="${esc(item.title)}">${esc(item.title)}</div>
            <div class="fav-mini-sub">${formatSE(item)}${item.personalRating ? " • ★" + Number(item.personalRating).toFixed(1) : ""}</div>
          </div>
        </div>`).join("");
    }

    // Extend renderAll & syncStudioSidebar
    const _origRenderAllGaps8 = renderAll;
    renderAll = function() {
      _origRenderAllGaps8();
      renderFavoritesShelf();
      const favCnt = document.getElementById("scnt-fav");
      if (favCnt) favCnt.textContent = String(state.series.filter((s) => s.favorite).length);
      updateBulkBar();
    };

    // Bulk Mode Helpers
    function updateBulkBar() {
      const bar = document.getElementById("bulkActionBar");
      const pill = document.getElementById("bulkCountPill");
      const stage = document.getElementById("seriesGrid");
      if (stage) stage.classList.toggle("bulk-active", bulkMode);
      if (bar) bar.classList.toggle("show", bulkMode);
      if (pill) pill.textContent = `${bulkSelected.size} محدد`;
    }
    function setBulkMode(on) {
      bulkMode = !!on;
      if (!bulkMode) bulkSelected.clear();
      updateBulkBar();
      renderGrid();
    }

    // Topbar Dropdown
    const moreWrap = document.getElementById("topbarMoreWrap");
    const moreBtn = document.getElementById("topbarMoreBtn");
    moreBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = moreWrap.classList.toggle("open");
      moreBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (moreWrap && !moreWrap.contains(e.target)) {
        moreWrap.classList.remove("open");
        moreBtn?.setAttribute("aria-expanded", "false");
      }
    });
    document.getElementById("topbarMoreMenu")?.addEventListener("click", () => {
      moreWrap?.classList.remove("open");
      moreBtn?.setAttribute("aria-expanded", "false");
    });

    // Studio Mobile Slide-over Drawer
    document.getElementById("studioMenuToggle")?.addEventListener("click", () => {
      document.documentElement.classList.toggle("studio-drawer-open");
    });
    document.getElementById("studioDrawerBackdrop")?.addEventListener("click", () => {
      document.documentElement.classList.remove("studio-drawer-open");
    });
    document.getElementById("studioSidebar")?.addEventListener("click", (e) => {
      if (e.target.closest("button") && window.innerWidth < 960) {
        document.documentElement.classList.remove("studio-drawer-open");
      }
    });

    // History Modal events
    document.getElementById("openHistoryBtn")?.addEventListener("click", () => {
      renderHistoryModal();
      openModal("historyModal");
    });
    (() => { let _ht = null; document.getElementById("historySearchInput")?.addEventListener("input", () => { clearTimeout(_ht); _ht = setTimeout(renderHistoryModal, 120); }); })();
    document.getElementById("historyClearBtn")?.addEventListener("click", () => {
      try { localStorage.removeItem(HISTORY_KEY); } catch (e) { window.shLogError?.("historyClear", e); }
      renderHistoryModal();
      showToast("تم مسح سجل المشاهدة");
    });

    // Bulk buttons
    document.getElementById("toggleBulkBtn")?.addEventListener("click", () => setBulkMode(!bulkMode));
    document.getElementById("bulkClearBtn")?.addEventListener("click", () => setBulkMode(false));
    document.getElementById("bulkSelectAllBtn")?.addEventListener("click", () => {
      const visible = getFilteredSeries().slice(0, state.visibleCount);
      visible.forEach((s) => bulkSelected.add(s.id));
      updateBulkBar(); renderGrid();
    });
    document.getElementById("bulkApplyStatusBtn")?.addEventListener("click", () => {
      if (!bulkSelected.size) return;
      const st = document.getElementById("bulkStatusSelect").value;
      const label = (STATUS_LABELS[st] || {}).label || st;
      const _bsNow = Date.now();
      let n = 0;
      state.series.forEach((s) => {
        if (bulkSelected.has(s.id)) { s.status = st; s.updatedAt = _bsNow; s.sourceOrder = _bsNow; pushHistory(s, `تغيير جماعي إلى: ${label}`); n++; }
      });
      saveState(); renderAll(); showToast(`تم تحديث حالة ${n} مسلسلا`);
    });
    document.getElementById("bulkApplyTagBtn")?.addEventListener("click", () => {
      const tag = (document.getElementById("bulkTagInput").value || "").trim();
      if (!tag || !bulkSelected.size) return;
      const _btNow = Date.now();
      let n = 0;
      state.series.forEach((s) => {
        if (bulkSelected.has(s.id)) {
          s.tags = Array.isArray(s.tags) ? s.tags : [];
          if (!s.tags.includes(tag)) s.tags.push(tag);
          s.updatedAt = _btNow;
          s.sourceOrder = _btNow;
          n++;
        }
      });
      document.getElementById("bulkTagInput").value = "";
      saveState(); renderAll(); showToast(`تمت إضافة الوسم "${tag}" إلى ${n} مسلسلا`);
    });
    document.getElementById("bulkFavBtn")?.addEventListener("click", () => {
      if (!bulkSelected.size) return;
      const _bfNow = Date.now();
      let n = 0;
      state.series.forEach((s) => {
        if (bulkSelected.has(s.id)) { s.favorite = true; s.updatedAt = _bfNow; s.sourceOrder = _bfNow; n++; }
      });
      saveState(); renderAll(); showToast(`أُضيف ${n} مسلسلا إلى المفضلة`);
    });
    document.getElementById("bulkDeleteBtn")?.addEventListener("click", () => {
      if (!bulkSelected.size) return;
      const removed = state.series.filter((s) => bulkSelected.has(s.id));
      state.series = state.series.filter((s) => !bulkSelected.has(s.id));
      removed.forEach((r) => { pushToTrash(r); if (typeof recordDeletionTombstone === "function") recordDeletionTombstone(r.title); });
      const prevIds = new Set(bulkSelected);
      setBulkMode(false);
      saveState(); renderAll();
      showToast(`نُقل ${removed.length} مسلسلا إلى سلة المحذوفات`, "تراجع", () => {
        removed.forEach((r) => { removeFromTrash(r.id); if (typeof clearDeletionTombstone === "function") clearDeletionTombstone(r.title); state.series.unshift(r); });
        saveState(); renderAll(); showToast("تمت استعادة المسلسلات المحذوفة");
      });
    });

    // Global capture click handler for Bulk selection & Favorite star & History tracking
    document.addEventListener("click", (e) => {
      if (bulkMode) {
        const card = e.target.closest("[data-bulk-id]");
        if (card && !e.target.closest("a")) {
          e.preventDefault(); e.stopPropagation();
          const id = card.dataset.bulkId;
          if (bulkSelected.has(id)) bulkSelected.delete(id);
          else bulkSelected.add(id);
          updateBulkBar(); renderGrid();
          return;
        }
      }
      const favBtn = e.target.closest('[data-action="fav"]');
      if (favBtn) {
        e.stopPropagation(); e.preventDefault();
        const item = state.series.find((s) => s.id === favBtn.dataset.id);
        if (!item) return;
        const _fvNow = Date.now();
        item.favorite = !item.favorite;
        item.updatedAt = _fvNow;
        item.sourceOrder = _fvNow;
        pushHistory(item, item.favorite ? "إضافة إلى المفضلة" : "إزالة من المفضلة");
        saveState(); renderAll();
        showToast(item.favorite ? `أُضيف "${item.title}" إلى المفضلة ★` : `أُزيل "${item.title}" من المفضلة`);
        return;
      }
      const incBtn = e.target.closest('[data-action="inc"]');
      if (incBtn) {
        const item = state.series.find((s) => s.id === incBtn.dataset.id);
        if (item) setTimeout(() => pushHistory(item, "تقدم حلقة (+1)"), 0);
      }
      const compBtn = e.target.closest('[data-action="complete"]');
      if (compBtn) {
        const item = state.series.find((s) => s.id === compBtn.dataset.id);
        if (item) setTimeout(() => pushHistory(item, "تحديد كمكتمل"), 0);
      }
    }, true);

    // Hybrid B Modal: Personal Rating, Favorite toggle, Per-Episode Checklist, Per-Season Notes
    let currentSeasonChecklistId = null;
    function renderSeasonChecklist(item) {
      const grid = document.getElementById("epChecklistGrid");
      const noteEl = document.getElementById("fSeasonNote");
      const sNum = Math.max(1, Number(document.getElementById("hSeasonToolSelect")?.value) || 1);
      const epCount = Math.min(40, Math.max(1, Number(document.getElementById("hSeasonEpCount")?.value) || 10));
      if (!grid || !noteEl || !item) return;
      const map = item.watchedEpisodes && typeof item.watchedEpisodes === "object" ? item.watchedEpisodes : {};
      let html = "";
      for (let i = 1; i <= epCount; i++) {
        const key = `S${sNum}E${i}`;
        const watched = !!map[key];
        html += `<label class="ep-chk-pill ${watched ? "watched" : ""}" data-ep-key="${key}">
          <input type="checkbox" ${watched ? "checked" : ""} />
          <span>E${String(i).padStart(2,"0")}</span>${watched ? " ✓" : ""}
        </label>`;
      }
      grid.innerHTML = html;
      const notesMap = item.seasonNotes && typeof item.seasonNotes === "object" ? item.seasonNotes : {};
      noteEl.value = notesMap[String(sNum)] || "";
    }

    const _origOpenEditModalGaps8 = openEditModal;
    openEditModal = function(id) {
      _origOpenEditModalGaps8(id);
      const item = id ? state.series.find((s) => s.id === id) : null;
      currentSeasonChecklistId = item ? item.id : null;
      const pRate = document.getElementById("fPersonalRating");
      const pBadge = document.getElementById("hybridPersonalBadge");
      const favBtn = document.getElementById("hybridFavBtn");
      const seasonTools = document.getElementById("hybridSeasonTools");
      const tmdbBtn = document.getElementById("hybridTmdbBtn");
      if (pRate) pRate.value = item && item.personalRating ? item.personalRating : "";
      if (pBadge) {
        if (item && item.personalRating) {
          pBadge.textContent = `تقييمي ${Number(item.personalRating).toFixed(1)} ★`;
          pBadge.style.display = "inline-flex";
        } else {
          pBadge.style.display = "none";
        }
      }
      if (favBtn) {
        const isFav = !!(item && item.favorite);
        favBtn.classList.toggle("active", isFav);
        favBtn.textContent = isFav ? "★" : "☆";
      }
      if (seasonTools) {
        seasonTools.style.display = item ? "block" : "none";
        if (item) {
          const sInp = document.getElementById("hSeasonToolSelect");
          if (sInp) sInp.value = item.season || 1;
          renderSeasonChecklist(item);
        }
      }
      if (tmdbBtn) {
        tmdbBtn.style.display = (item && prefs.tmdbKey) ? "inline-flex" : "none";
      }
    };

    document.getElementById("hybridFavBtn")?.addEventListener("click", () => {
      const id = document.getElementById("fId").value;
      const item = state.series.find((s) => s.id === id);
      if (!item) return;
      const _hfNow = Date.now();
      item.favorite = !item.favorite;
      item.updatedAt = _hfNow;
      item.sourceOrder = _hfNow;
      const btn = document.getElementById("hybridFavBtn");
      btn.classList.toggle("active", item.favorite);
      btn.textContent = item.favorite ? "★" : "☆";
      pushHistory(item, item.favorite ? "إضافة إلى المفضلة" : "إزالة من المفضلة");
      saveState(); renderAll();
    });

    document.getElementById("hSeasonToolSelect")?.addEventListener("change", () => {
      const item = state.series.find((s) => s.id === currentSeasonChecklistId);
      if (item) renderSeasonChecklist(item);
    });
    document.getElementById("hSeasonEpCount")?.addEventListener("change", () => {
      const item = state.series.find((s) => s.id === currentSeasonChecklistId);
      if (item) renderSeasonChecklist(item);
    });
    document.getElementById("epChecklistGrid")?.addEventListener("click", (e) => {
      const lbl = e.target.closest(".ep-chk-pill");
      if (!lbl) return;
      e.preventDefault();
      const item = state.series.find((s) => s.id === currentSeasonChecklistId);
      if (!item) return;
      item.watchedEpisodes = item.watchedEpisodes && typeof item.watchedEpisodes === "object" ? item.watchedEpisodes : {};
      const key = lbl.dataset.epKey;
      const next = !item.watchedEpisodes[key];
      let autoMovedToWatching = false;
      if (next) {
        item.watchedEpisodes[key] = true;
        pushHistory(item, `مشاهدة الحلقة ${key}`);
        const _km = /^S(\d+)E(\d+)$/.exec(key);
        if (_km) {
          const _s = Number(_km[1]), _e = Number(_km[2]);
          item.updatedAt = Date.now();
          item.sourceOrder = Date.now();
          if (_s > (Number(item.season) || 1) || (_s === (Number(item.season) || 1) && _e > (Number(item.episode) || 0))) {
            item.season = _s;
            item.episode = _e;
            const fsEl = document.getElementById("fSeason");
            const feEl = document.getElementById("fEpisode");
            if (fsEl) fsEl.value = _s;
            if (feEl) feEl.value = _e;
          }
        }
        if (item.status === "planned" || item.status === "paused") {
          item.status = "watching";
          autoMovedToWatching = true;
          item.sourceOrder = Date.now();
          const stEl = document.getElementById("fStatus");
          if (stEl) stEl.value = "watching";
          pushHistory(item, "نقل تلقائي إلى أتابعه حاليا");
        }
        if (typeof syncHybridMeter === "function") syncHybridMeter();
      } else {
        const _uwNow = Date.now();
        delete item.watchedEpisodes[key];
        item.updatedAt = _uwNow;
        item.sourceOrder = _uwNow;
      }
      saveState(false);
      renderSeasonChecklist(item);
      if (autoMovedToWatching) {
        renderAll();
        showToast(`نُقل «${item.title}» تلقائيا إلى أتابعه حاليا`);
      }
    });
    document.getElementById("hMarkSeasonAllBtn")?.addEventListener("click", () => {
      const item = state.series.find((s) => s.id === currentSeasonChecklistId);
      if (!item) return;
      const sNum = Math.max(1, Number(document.getElementById("hSeasonToolSelect")?.value) || 1);
      const epCount = Math.min(40, Math.max(1, Number(document.getElementById("hSeasonEpCount")?.value) || 10));
      item.watchedEpisodes = item.watchedEpisodes && typeof item.watchedEpisodes === "object" ? item.watchedEpisodes : {};
      for (let i = 1; i <= epCount; i++) item.watchedEpisodes[`S${sNum}E${i}`] = true;
      let movedAll = false;
      item.updatedAt = Date.now();
      item.sourceOrder = Date.now();
      if (sNum > (Number(item.season) || 1) || (sNum === (Number(item.season) || 1) && epCount > (Number(item.episode) || 0))) {
        item.season = sNum;
        item.episode = epCount;
        const fsEl = document.getElementById("fSeason");
        const feEl = document.getElementById("fEpisode");
        if (fsEl) fsEl.value = sNum;
        if (feEl) feEl.value = epCount;
      }
      if (item.status === "planned" || item.status === "paused") {
        item.status = "watching";
        movedAll = true;
        item.sourceOrder = Date.now();
        const stEl = document.getElementById("fStatus");
        if (stEl) stEl.value = "watching";
        pushHistory(item, "نقل تلقائي إلى أتابعه حاليا");
      }
      if (typeof syncHybridMeter === "function") syncHybridMeter();
      pushHistory(item, `تحديد الموسم ${sNum} كاملا`);
      saveState(false); renderSeasonChecklist(item);
      if (movedAll) { renderAll(); }
      showToast(movedAll ? `تم تحديد الموسم ${sNum} ونُقل «${item.title}» إلى أتابعه حاليا` : `تم تحديد جميع حلقات الموسم ${sNum}`);
    });
    document.getElementById("fSeasonNote")?.addEventListener("input", (e) => {
      const item = state.series.find((s) => s.id === currentSeasonChecklistId);
      if (!item) return;
      const sNum = String(Math.max(1, Number(document.getElementById("hSeasonToolSelect")?.value) || 1));
      item.seasonNotes = item.seasonNotes && typeof item.seasonNotes === "object" ? item.seasonNotes : {};
      const _snNow = Date.now();
      item.seasonNotes[sNum] = e.target.value;
      item.updatedAt = _snNow;
      item.sourceOrder = _snNow;
      saveState(false);
    });

    // personalRating & history now saved atomically inside the primary #seriesForm submit handler

    // TMDB Integration (optional Arabic synopses & fallback)
    async function fetchFromTMDB(query) {
      if (!prefs.tmdbKey) return null;
      const url = `https://api.themoviedb.org/3/search/tv?api_key=${encodeURIComponent(prefs.tmdbKey)}&query=${encodeURIComponent(query)}&language=ar-SA`;
      const res = await fetchWithTimeout(url, 10000);
      if (!res.ok) throw new Error("tmdb_http_" + res.status);
      const data = await res.json();
      return (data.results && data.results[0]) || null;
    }

    document.getElementById("tmdbKeyInput") && (document.getElementById("tmdbKeyInput").value = prefs.tmdbKey || "");
    document.getElementById("tmdbSaveBtn")?.addEventListener("click", () => {
      prefs.tmdbKey = (document.getElementById("tmdbKeyInput")?.value || "").trim();
      savePrefs();
      const st = document.getElementById("tmdbStatusText");
      if (st) st.textContent = prefs.tmdbKey ? "تم حفظ مفتاح TMDB محليا بنجاح." : "تم مسح المفتاح.";
      showToast(prefs.tmdbKey ? "تم حفظ مفتاح TMDB" : "تم مسح مفتاح TMDB");
      if (typeof _mvExploreCache !== "undefined") _mvExploreCache.clear();
      if (typeof _upRadarState !== "undefined") _upRadarState.loaded = false;
    });
    document.getElementById("tmdbClearBtn")?.addEventListener("click", () => {
      prefs.tmdbKey = "";
      if (document.getElementById("tmdbKeyInput")) document.getElementById("tmdbKeyInput").value = "";
      savePrefs();
      const st = document.getElementById("tmdbStatusText");
      if (st) st.textContent = "تمت إزالة مفتاح TMDB.";
    });
    document.getElementById("tmdbTestBtn")?.addEventListener("click", async () => {
      const k = (document.getElementById("tmdbKeyInput")?.value || prefs.tmdbKey || "").trim();
      const st = document.getElementById("tmdbStatusText");
      if (!k) { if (st) st.textContent = "أدخل مفتاح TMDB أولا."; return; }
      try {
        const res = await fetchWithTimeout(`https://api.themoviedb.org/3/configuration?api_key=${encodeURIComponent(k)}`, 12000);
        if (!res.ok) throw new Error("bad");
        prefs.tmdbKey = k; savePrefs();
        if (st) st.textContent = "الاتصال بـ TMDB ناجح!";
        showToast("تم التحقق من مفتاح TMDB");
      } catch (err) {
        if (st) st.textContent = "تعذر الاتصال بـ TMDB — تحقق من صحة المفتاح.";
      }
    });
    document.getElementById("omdbKeyInput") && (document.getElementById("omdbKeyInput").value = prefs.omdbKey || "");
    document.getElementById("omdbSaveBtn")?.addEventListener("click", () => {
      prefs.omdbKey = (document.getElementById("omdbKeyInput")?.value || "").trim();
      savePrefs();
      const st = document.getElementById("omdbStatusText");
      if (st) st.textContent = prefs.omdbKey ? "تم حفظ مفتاح OMDb محليا بنجاح." : "تم مسح المفتاح.";
      showToast(prefs.omdbKey ? "تم حفظ مفتاح OMDb" : "تم مسح مفتاح OMDb");
    });
    document.getElementById("omdbClearBtn")?.addEventListener("click", () => {
      prefs.omdbKey = "";
      if (document.getElementById("omdbKeyInput")) document.getElementById("omdbKeyInput").value = "";
      savePrefs();
      const st = document.getElementById("omdbStatusText");
      if (st) st.textContent = "تمت إزالة مفتاح OMDb.";
    });
    document.getElementById("omdbTestBtn")?.addEventListener("click", async () => {
      const k = (document.getElementById("omdbKeyInput")?.value || prefs.omdbKey || "").trim();
      const st = document.getElementById("omdbStatusText");
      if (!k) { if (st) st.textContent = "أدخل مفتاح OMDb أولا."; return; }
      try {
        const res = await fetchWithTimeout(`https://www.omdbapi.com/?apikey=${encodeURIComponent(k)}&t=Inception`, 12000);
        const j = await res.json();
        if (!res.ok || !j || j.Response === "False") throw new Error("bad");
        prefs.omdbKey = k; savePrefs();
        if (st) st.textContent = "الاتصال بـ OMDb ناجح!";
        showToast("تم التحقق من مفتاح OMDb");
      } catch (err) {
        if (st) st.textContent = "تعذر الاتصال بـ OMDb — تحقق من صحة المفتاح.";
      }
    });
    document.getElementById("mvTmdbPromptOpenBtn")?.addEventListener("click", () => {
      if (typeof openSettingsModal === "function") openSettingsModal();
      else {
        const sm = document.getElementById("settingsModal");
        if (sm) sm.classList.add("open");
      }
      setTimeout(() => {
        const ti = document.getElementById("tmdbKeyInput");
        if (ti) {
          ti.scrollIntoView({ behavior: "smooth", block: "center" });
          ti.focus();
        }
      }, 180);
    });
    document.getElementById("hybridTmdbBtn")?.addEventListener("click", async () => {
      const id = document.getElementById("fId").value;
      const item = state.series.find((s) => s.id === id);
      if (!item || !prefs.tmdbKey) return;
      showToast("جاري جلب الملخص العربي من TMDB...");
      try {
        const hit = await fetchFromTMDB(item.title);
        if (!hit) { showToast("لم يُعثر على نتائج مطابقة في TMDB"); return; }
        let changed = false;
        if (hit.overview) { item.summary = hit.overview; changed = true; }
        if (!item.cover && hit.poster_path) { item.cover = `https://image.tmdb.org/t/p/w780${hit.poster_path}`; changed = true; }
        if (!item.rating && hit.vote_average) { item.rating = Number(hit.vote_average.toFixed(1)); changed = true; }
        if (!item.year && hit.first_air_date) { item.year = hit.first_air_date.slice(0, 4); changed = true; }
        if (changed) { saveState(false); openEditModal(id); showToast("تم تحديث البيانات من TMDB (عربي)"); }
        else showToast("لا توجد بيانات جديدة متاحة في TMDB");
      } catch (err) {
        showToast("تعذر الجلب من TMDB — تحقق من المفتاح أو الاتصال");
      }
    });

    // Keyboard shortcut H for Watch History
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea, select")) return;
      if (e.key === "h" || e.key === "H") {
        renderHistoryModal();
        openModal("historyModal");
      }
    });

    // Sync TMDB input when opening settings
    document.getElementById("openSettingsBtn")?.addEventListener("click", () => {
      const ti = document.getElementById("tmdbKeyInput");
      if (ti) ti.value = prefs.tmdbKey || "";
      const oi = document.getElementById("omdbKeyInput");
      if (oi) oi.value = prefs.omdbKey || "";
    });


    // === Discover Redesign & Crunchyroll Live Feed ===
    const CRUNCHYROLL_ORIGINALS_SET = new Set([
      "tower of god", "the god of high school", "noblesse", "tonikawa",
      "so i'm a spider, so what?", "in/spectre", "shenmue the animation",
      "fena: pirate princess", "blade runner: black lotus", "high guardian spice",
      "onyx equinox", "freakangles", "meiji tokyo renka", "the ancient magus' bride"
    ]);
    const CRUNCHYROLL_SEEDS = [
      // Crunchyroll Originals / Co-productions
      "Tower of God", "The God of High School", "Noblesse", "In/Spectre",
      "So I'm a Spider, So What?", "Tonikawa", "Fena: Pirate Princess",
      "Blade Runner: Black Lotus", "Shenmue the Animation", "The Ancient Magus' Bride",
      // Licensed & Simulcast Hits Streaming on Crunchyroll
      "Solo Leveling", "Frieren Beyond Journey's End", "Jujutsu Kaisen",
      "Demon Slayer", "Chainsaw Man", "Dandadan", "Kaiju No 8",
      "Attack on Titan", "Spy x Family", "Vinland Saga", "Blue Lock",
      "Mob Psycho 100", "One Piece", "Mushoku Tensei", "My Hero Academia",
      "Dr Stone", "Black Clover", "Hell's Paradise", "Haikyu!!",
      "Hunter x Hunter", "Fullmetal Alchemist: Brotherhood", "Death Note",
      "Code Geass", "Steins;Gate", "Re:Zero", "Kaguya-sama: Love Is War",
      "Bocchi the Rock!", "Horimiya", "Mashle", "Wind Breaker",
      "Shangri-La Frontier", "The Apothecary Diaries", "Bungo Stray Dogs",
      "Overlord", "That Time I Got Reincarnated as a Slime", "Konosuba",
      "Fire Force", "JoJo's Bizarre Adventure", "Made in Abyss", "Dororo",
      "Parasyte", "Tokyo Ghoul", "Naruto Shippuden", "Dragon Ball Super",
      "Gintama", "Fruits Basket", "86 Eighty-Six", "Erased"
    ];
    let crOriginFilter = "all";
    let crunchyrollLoaded = false;
    let crunchyrollLoading = false;

    async function loadCrunchyrollShows(force = false) {
      if (crunchyrollLoading) return;
      if (crunchyrollLoaded && !force) { renderDiscover(); return; }
      crunchyrollLoading = true;
      discoverState.loading = true;
      renderDiscoverSkeletons();
      try {
        const fetched = await Promise.allSettled(
          CRUNCHYROLL_SEEDS.map((title) =>
            fetchWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(title)}`, 9000)
              .then((r) => (r.ok ? r.json() : null))
          )
        );
        const existingIds = new Set(discoverState.items.map((x) => x.tvmazeId));
        fetched.forEach((res) => {
          if (res.status !== "fulfilled" || !res.value || !res.value.id) return;
          const show = res.value;
          const norm = normalizeDiscoverShow(show, show.premiered || "", false);
          if (!norm) return;
          const crKey = String(show.name || norm.title || "").trim().toLowerCase();
          const isOrig = CRUNCHYROLL_ORIGINALS_SET.has(crKey) || Array.from(CRUNCHYROLL_ORIGINALS_SET).some((k) => crKey.includes(k));
          norm.platform = "Crunchyroll";
          norm.isWeb = true;
          norm.isCrunchyroll = true;
          norm.crType = isOrig ? "original" : "licensed";
          if (!norm.genres.includes("Animation")) norm.genres.push("Animation");
          if (existingIds.has(norm.tvmazeId)) {
            const idx = discoverState.items.findIndex((x) => x.tvmazeId === norm.tvmazeId);
            if (idx >= 0) {
              discoverState.items[idx].isCrunchyroll = true;
              discoverState.items[idx].platform = "Crunchyroll";
              discoverState.items[idx].crType = norm.crType;
            }
          } else {
            discoverState.items.push(norm);
            existingIds.add(norm.tvmazeId);
          }
        });
        crunchyrollLoaded = true;
      } catch (e) {
        showToast("تعذر جلب بعض مسلسلات Crunchyroll");
      } finally {
        crunchyrollLoading = false;
        discoverState.loading = false;
        renderDiscover();
      }
    }

    // Update Crunchyroll tab filter mode
    const _origRenderDiscoverCR = renderDiscover;
    renderDiscover = function() {
      _origRenderDiscoverCR();
      const counter = document.getElementById("dHeroCounter");
      const list = (discoverState.filtered || []).slice(0, 8);
      if (counter && list.length) {
        const idx = Math.max(0, list.findIndex((x) => x.tvmazeId === discoverState.spotlightId));
        counter.textContent = `${idx + 1} / ${list.length}`;
      }
      // Highlight Crunchyroll badges on cards
      document.querySelectorAll(".d-card").forEach((card) => {
        if (card.textContent.includes("Crunchyroll")) {
          card.querySelectorAll(".d-plat-badge, .badge").forEach((b) => {
            if (b.textContent.trim() === "Crunchyroll") b.classList.add("d-card-badge-cr");
          });
        }
      });
    };

    // Hero Spotlight Carousel Next / Prev
    function stepDiscoverHero(dir) {
      const list = (discoverState.filtered || []).slice(0, 8);
      if (!list.length) return;
      let idx = list.findIndex((x) => x.tvmazeId === discoverState.spotlightId);
      if (idx < 0) idx = 0;
      idx = (idx + dir + list.length) % list.length;
      discoverState.spotlightId = list[idx].tvmazeId;
      renderDiscoverHero(list[idx]);
      const counter = document.getElementById("dHeroCounter");
      if (counter) counter.textContent = `${idx + 1} / ${list.length}`;
    }
    document.getElementById("dHeroPrevBtn")?.addEventListener("click", () => stepDiscoverHero(-1));
    document.getElementById("dHeroNextBtn")?.addEventListener("click", () => stepDiscoverHero(1));

    // Collapsible advanced filters toggle (Bottom Sheet on mobile <= 768px)
    const advStack = document.getElementById("discoverFiltersStack");
    const advBtn = document.getElementById("discoverAdvToggleBtn");
    const advBackdrop = document.getElementById("discoverFiltersBackdrop");
    const advCloseBtn = document.getElementById("discoverFiltersCloseBtn");
    const syncAdvSheetUI = () => {
      if (!advStack || !advBtn) return;
      const collapsed = advStack.classList.contains("collapsed");
      // Preserve live filter count badge inside #discoverAdvToggleBtn
      let labelSpan = advBtn.querySelector(".sh-adv-label");
      let badgeSpan = document.getElementById("shDiscoverFilterBadge");
      if (!labelSpan) {
        advBtn.innerHTML = `<span class="sh-adv-label">${collapsed ? "فلاتر متقدمة" : "إغلاق الفلاتر"}</span>` +
          (badgeSpan ? badgeSpan.outerHTML : `<span id="shDiscoverFilterBadge" class="sh-filter-badge" style="display:none;" aria-label="عدد الفلاتر النشطة">0</span>`);
      } else {
        labelSpan.textContent = collapsed ? "فلاتر متقدمة" : "إغلاق الفلاتر";
      }
      advBtn.setAttribute("aria-expanded", String(!collapsed));
      // Design 3: unified slide-over drawer on desktop AND bottom sheet on mobile
      if (advBackdrop) advBackdrop.classList.toggle("open", !collapsed);
      document.body.classList.toggle("sh-scroll-lock", !collapsed);
      if (typeof window.__shSyncDiscoverFilterBadge === "function") {
        window.__shSyncDiscoverFilterBadge();
      }
    };
    const closeAdvSheet = () => {
      if (!advStack || advStack.classList.contains("collapsed")) return;
      advStack.classList.add("collapsed");
      syncAdvSheetUI();
    };
    // Start collapsed on ALL viewports (slide-over drawer on desktop, bottom sheet on mobile)
    if (advStack) advStack.classList.add("collapsed");
    syncAdvSheetUI();
    advBtn?.addEventListener("click", () => {
      if (!advStack) return;
      advStack.classList.toggle("collapsed");
      syncAdvSheetUI();
    });
    advBackdrop?.addEventListener("click", closeAdvSheet);
    advCloseBtn?.addEventListener("click", closeAdvSheet);

    let _advRzRaf = 0;
    window.addEventListener("resize", () => {
      if (_advRzRaf) return;
      _advRzRaf = requestAnimationFrame(() => {
        _advRzRaf = 0;
        if (window.innerWidth > 768 && advBackdrop) advBackdrop.classList.remove("open");
      });
    }, { passive: true });

    // Trigger Crunchyroll load when clicking Crunchyroll tab or platform chip
    document.addEventListener("click", (e) => {
      const dtab = e.target.closest('.d-tab[data-dmode="crunchyroll"]');
      if (dtab) {
        discoverState.mode = "crunchyroll";
        discoverState.isRemoteMode = false;
        discoverState.platform = "Crunchyroll";
        discoverState.spotlightId = null;
        document.querySelectorAll(".d-tab").forEach((b) => b.classList.toggle("active", b === dtab));
        loadCrunchyrollShows(false);
        return;
      }
      const otherTab = e.target.closest(".d-tab[data-dmode]");
      if (otherTab && otherTab.dataset.dmode !== "crunchyroll" && discoverState.platform === "Crunchyroll") {
        discoverState.platform = "ALL";
      }
      const crPlat = e.target.closest('.d-plat-chip[data-dplat="Crunchyroll"]');
      if (crPlat) {
        if (discoverState.mode === "broadcast" || discoverState.mode === "upcoming") {
          discoverState.mode = "all";
          document.querySelectorAll(".d-tab").forEach((t) => t.classList.toggle("active", t.dataset.dmode === "all"));
        }
        discoverState.platform = "Crunchyroll";
        loadCrunchyrollShows(false);
      }
    }, true);


    // === Version Indicator & Gentle What's New Banner ===
    const APP_VERSION = "1.52.0";
    const APP_RELEASE_DATE = "2026-12-25";
    const VERSION_KEY = "shashati_last_seen_version";
    const APP_CHANGELOG = [
      "صالة السينما المتكاملة لقسم الأفلام وتوسيع محتوى الأنمي (v1.52.0): (1) إعادة تصميم قسم الأفلام (التصميم الأول) ليتناسق تماما مع قسم المسلسلات: شريط تحكم زجاجي عائم موحد، وجمع أدوات المكتبة (التحديد المتعدد، إدارة القوائم، التصدير والاستيراد، تحديث البيانات) داخل قائمة «أدوات ⋯» أنيقة، ودرج فلاتر جانبي زجاجي على الحاسوب / لوحة سفلية مريحة للهاتف في تبويبي «أفلامي» و«استكشف الأفلام» مع عدادات حية للفلاتر النشطة، وإزالة إشعار «قريبا»، (2) قسم المسلسلات والأنمي: إزالة Crunchyroll من شريط الاختصارات العلوي وتحويله إلى زر «أنمي» عام، وتوسيع محتوى Crunchyroll داخل الفلاتر المتقدمة إلى 58 عملا مع وسم وفلتر يميز بين «إنتاج أصلي» و«مرخص / يعرض عليه».",
      "ترقية قسم المسلسلات الذكية والصقل البصري الشامل (v1.51.0): (1) قسم المسلسلات بحلة موحدة (التصميم الثالث): شريط تحكم زجاجي عائم يجمع البحث والأوضاع وزر «فلاتر متقدمة» مع عداد حي للفلاتر النشطة، وعرض مميز مدمج، ودرج فلاتر جانبي زجاجي على الحاسوب يتحول تلقائيا إلى لوحة سفلية مريحة للإبهام على الهاتف، (2) تابع المشاهدة الهجين المتكيف: شبكة من 3 أعمدة مع زر «عرض الكل / عرض أقل» على الحاسوب، وتمرير أفقي ناعم مع نقاط تنقل متزامنة على الهاتف دون أشرطة تمرير مرئية، (3) دفعتا الصقل البصري (I & II): أشرطة تمرير نحيفة مطابقة للثيم مع تلاشي جانبي، وبطاقات تركز على الملصق بنسبة 2/3 مع تكبير هادئ على الحاسوب، وتوحيد الطابع الزجاجي، وتلوين التحديد ومؤشر الكتابة وشرائط السحب بلون الثيم، وتوازن العناوين والأرقام المتوازنة (tabular-nums)، واستجابة لمسية موحدة، وصقل النوافذ والحالات الفارغة مع تعطيل الحركات في الوضع الخفيف وتقليل الحركة، (4) قريبا: إشعار للمتصفحين بأن قسم الأفلام قادم بحلة جديدة بالكامل في التحديث التالي.",
      "الهوية البصرية الجديدة وإصلاحات التصميم والأداء والأمان الشاملة (v1.50.0): (1) الهوية والثيم الافتراضي: إضافة ثيم «تدرج شاشتي» (shashati_aurora) المستمد من ألوان أيقونة التطبيق بالأوضاع الثلاثة (داكن وفاتح وOLED) وجعله الثيم الافتراضي مع استبدال أيقونة الشريط العلوي والشريط الجانبي لوضع ستوديو بأيقونة التطبيق الرسمية icon-192.png وتحديث لون manifest.json إلى #0c141b وضغط icon-512.png بنسبة 42.6%، (2) إصلاحات التصميم والتباين وOLED: إصلاح تباين الشرائح النشطة في وضع OLED (:not(.active))، وتحسين تباين الوضع الفاتح لثيم shashati_aurora (#0f766e و#0369a1) و.dd-next-ep و.mv-tmdb-prompt-copy strong و--text-dim الداكن (#88a0ae)، وتوحيد نقاط التوقف (959px) والوضع العرضي (--sh-mob-nav-h: 54px)، وإصلاح سلم طبقات z-index ووضع شاشة قفل PIN في الأعلى (12000)، (3) إصلاحات الوضع الخفيف والهاتف: إصلاح تموضع .lite-clear-btn وأهداف اللمس (44px) وتقليص will-change وحارس touchcancel وتفعيل صفوف .lite-row بلوحة المفاتيح وإغلاق #shQuickSheet بزر Escape ومنع تكدّس الضغط المطوّل ومزامنة _liteAdjustEp مع السلسلة والمزامنة السحابية وتمرير الصور عبر shSafeImgUrl()، (4) الأمان والأداء وPWA: إصلاح آلية التحديث applyUpdateAndReload() لمنع حذف الكاش المبكر وإعادة التحميل المزدوجة، وتنقية بيانات Gist وremoteDel من القيم غير الصالحة ومفاتيح __proto__، والتحقق من prefs.font وفحص res.ok قبل .json() في OMDb وiTunes، وإزالة مسح قسم طاقم التمثيل العالق، وتقليص سقف كاش الصور إلى 200 صورة ورفع الكاش إلى shashati-v1.52.0.",
      "إغناء محتوى الأفلام والمسلسلات والتحصين الأمني وتنظيف المراجع (v1.49.0): (1) إغناء المحتوى: ترقية TVmaze (بدون مفتاح) لجلب طاقم التمثيل والحلقة القادمة/السابقة في تفاصيل المسلسل، وتحسين بديل iTunes Movies باستعلامات أنظف وسنة ديناميكية وترقيم صفحات وتخزين صور mzstatic.com في عامل الخدمة، وإضافة دعم مفتاح OMDb المجاني في الإعدادات لجلب تقييمات ومعرف IMDb، وإضافة شريط إرشادي ذكي لإضافة مفتاح TMDB في استكشاف الأفلام مع رسائل حالة أوضح عند تعثر الاتصال، (2) الأمان وتنظيف الكود: تعتيم معامل apikey= داخل سجل الأخطاء shLogError لمنع تسرب مفاتيح OMDb، وحذف مراجع DOM الميتة غير المستخدمة (addSeriesBtn وmappSearchInput/mappSortSelect/mappShelves)، (3) التصميم والتباين: تحسين تباين شريط تنبيه TMDB وشارات الحلقة القادمة وطاقم التمثيل عبر الأوضاع الداكن والفاتح وOLED وتحديث ترويسة style.css ورفع الكاش إلى shashati-v1.49.0.",
      "الإصلاح الشامل لتدقيق الكود والأمان والتباين (v1.48.0): (1) إصلاحات الأمان والخصوصية: إضافة https://itunes.apple.com إلى CSP connect-src وBYPASS_API_HOSTS في عامل الخدمة لاستعادة بديل الأفلام المجاني، وإصلاح إخفاء حقل رمز المرور الحالي (inputType: password) في نافذة التحقق عند تغيير أو إزالة قفل PIN، والحفاظ على رسالة الحظر المؤقت أثناء القفل، وتمرير غلاف نافذة التعديل عبر shSafeImgUrl()، وتوسيع تعتيم shLogError() ليشمل token/access_token/ghp_/github_pat_، (2) إصلاحات الميزات والبيانات: إصلاح زر التعديل داخل المعاينة السريعة لتمرير item.id، وإصلاح فتح المعاينة بالضغط المطول على البطاقات (data-bulk-id)، وإصلاح قراءة رقم الحلقة (s.episode) في تصدير CSV و4 مواضع أخرى، وإضافة فحص الأحدث زمنا عند التحميل من IndexedDB، ومنع عودة تقييمات المواسم والوسوم المحذوفة عند المزامنة في smartMergeSeries() مع معالجة null في التقييم، وحفظ إعداد gridDensity في النسخ الاحتياطي وIndexedDB، وإضافة حارس منع تكرار التغليف لعداد التغييرات غير المتزامنة، وإعادة طي أرشيف ما الجديد عند مسح البحث، (3) إصلاحات التصميم وإمكانية الوصول وPWA: تحديث ترويسة style.css وتوحيد المتغيرات غير المعرفة وإصلاح فجوة درج ستوديو بين 901px و959px وتحسين تباين الوضع الفاتح وOLED وتوحيد ارتفاع landscape على dvh وإزالة src الفارغة من صور المعاينة وتحويل role=tablist غير المكتمل إلى role=group ومواءمة theme_color وbackground_color مع سمة obsidian_amber (#101114) وانتظار Promise.all عند تقليم ذاكرة الملصقات.",
      "إعادة تصميم لوحة الإعدادات وإصلاح الشريط السفلي للهاتف (v1.47.0): (1) إعادة تصميم لوحة الإعدادات على الحاسب والهاتف: عمود تنقل جانبي مرتب يمينا مع شريحة نشطة بلون التمييز وشريط بحث مستدير ومعاينة حية مدمجة وبطاقات إعدادات متوازنة تدعم الأوضاع الثلاثة (داكن/فاتح/OLED)، وتحويلها على الهاتف إلى نافذة سفلية بشريط تبويبات أفقي قابل للتمرير (scroll-snap) وأهداف لمس مريحة وشريط سفلي مثبت يحترم safe-area-inset-bottom، (2) إصلاح الشريط السفلي للهاتف (.mobile-bottom-nav): تثبيته ملاصقا لحافة الشاشة السفلية لمنع ظهور البطاقات أسفله، وموازنة الحشوة الداخلية حول الزر النشط، وإزالة الخط العلوي الزائد (.mbn-btn.active::after) ليبدو الشريط أكثر صفاء واتساقا.",
      "تحسين التصميم وتجربة الاستخدام الشاملة (v1.46.0): (1) إعادة تصميم قائمة ما الجديد (تصميم 1): بطاقة بارزة للإصدار الحالي بوسوم ملونة (أمان/واجهة/مزامنة/أداء) وأرشيف أكورديون مطوي للإصدارات السابقة مع حقل بحث وتصفية فوري يفتح الإصدار المطابق تلقائيا، (2) تبسيط نافذة التعديل وتقليص ارتفاعها: طي قسم أدوات وملاحظات الموسم داخل أكورديون أنيق قابل للفتح عند الحاجة للحفاظ على سرعة تعديل الحلقة والحالة، (3) تحسينات واجهة البطاقات والشريط العلوي: توحيد نصف قطر البطاقات عبر جميع الأوضاع وتقليل الشارات فوق الغلاف لشارتين كحد أقصى وتوازن الشريط العلوي للشاشات المتوسطة (960px-1280px) وإضافة أداة التحميل الهيكلي الموحدة (Skeleton)، (4) مميزات استخدام يومية جديدة: إضافة زر تبديل كثافة الشبكة مباشرة (مضغوط/متوازن/واسع) مع الحفظ التلقائي، ورف «جلسة مشاهدة الليلة» (20/45/90 دقيقة) لاقتراح أعمال نشطة مع زر +1 حلقة فوري، ومعاينة سريعة (Quick Glance) بالضغط المطول على البطاقة، وشارة عدد التعديلات غير المتزامنة بجانب زر GitHub Gist.",
      "التحصين الأمني وإصلاحات سطح المكتب والهاتف الشاملة (v1.45.0): (1) التحصين الأمني: تشديد سياسة أمان المحتوى (CSP) في index.html بإزالة unsafe-inline من السكربتات وإضافة object-src none وbase-uri self وform-action self وقصر frame-src على YouTube وإضافة referrer-policy، وترقية قفل رمز المرور (PIN) إلى PBKDF2-SHA256 (120,000 دورة مع ملح عشوائي مستقل لكل جهاز) وحظر المحاولات المتكررة مؤقتا وطلب الرمز الحالي قبل التغيير أو الإزالة، ورفع الحد الأدنى لكلمة مرور النسخة الاحتياطية المشفرة إلى 8 أحرف مع فحص أبعاد salt وiv وبنية السجلات، وتنقية تفضيلات التصدير السريع والمشفر والنسخة الاحتياطية وIndexedDB من أي مفاتيح أو توكنات حساسة (gistToken/tmdbKey/gistId)، وفصل فحص الروابط إلى shSafeNavUrl وshSafeImgUrl وsafeCssUrl لمنع روابط غير آمنة أو حقن SVG/CSS، وتنقية استيراد JSON من مفاتيح تلوث النماذج الأولية (__proto__/constructor/prototype) مع فحص نطاقات الأرقام، وحماية تصدير CSV من حقن الصيغ، وتعتيم المفاتيح والتوكنات في سجل الأخطاء، وتشديد عامل الخدمة (sw.js) بفحص المصدر وتجاوز تخزين واجهات API/Gist والطلبات الموثقة، وتوحيد rel=noopener noreferrer واستخدام CSS.escape وترقية تضمين الإعلانات إلى youtube-nocookie.com، (2) إصلاحات سطح المكتب في جميع الأوضاع: إصلاح خطأ dd غير المعرف في مسح البحث وإضافة defer لتحميل app.js وإصلاح حركة شريط التمرير وإتاحة تمرير قائمة المزيد وحصر تركيز لوحة المفاتيح (Focus Trap) داخل النوافذ وحماية اختصارات المفاتيح المفردة وتوجيه Enter في لوحة الأوامر إلى أول نتيجة وتحسين إتاحة البحث السريع وتخفيف ضبابية الأشرطة العلوية وتوسيع الوضع الخفيف على الشاشات الكبيرة مع تباين كامل للوضع الفاتح وOLED وتقنين ذاكرة الملصقات بـ 280 صورة، (3) إصلاحات الهاتف والأوضاع والتدقيقين 5 و6: تحديث طوابع updatedAt/sourceOrder ودمج seasonNotes وseasonRatings بدقة في smartMergeSeries() وتفعيل تأكيد الحذف بخطوتين وإصلاح تجاوز عرض قسم أدوات الموسم (#hybridSeasonTools) في نافذة التعديل وموازنة أهداف اللمس والهوامش السفلية وتنظيف المعرفات الميتة.",
      "الخطة الضخمة للهاتف وأيقونة اليشم القطبي وإصلاح المزامنة (v1.44.0): (1) إصلاح مزامنة المسلسلات مع GitHub Gist: تحويل smartMergeSeries إلى قاعدة الأحدث زمنا يفوز (Last-Write-Wins عبر Math.max(updatedAt, sourceOrder)) لمنع رجوع عدد الحلقات للأعلى أو عودة المسلسل من قائمة الانتظار إلى أتابعه، ومنع دمج watchedEpisodes فوق نسخة أحدث، وحفظ إزالة المفضلة، وتحديث updatedAt وsourceOrder في 13 موضعا لتعديل الحلقات والحالة والتراجع، (2) المرحلة 1 (التنقل السفلي والإيماءات): إصلاح إيماءة السحب للأسفل لإغلاق نافذة المسلسل بالمكتبة (#editModal) والمستكشف (#discoverDetailModal) على الهاتف أسوة بالأفلام، وإضافة مقبض سحب بصري (Grabber) أعلى النوافذ السفلية، وربط زر الرجوع في الهاتف (history.pushState / popstate) لإغلاق النافذة المفتوحة بدلا من الخروج من التطبيق، (3) المرحلتان 2 و3 (ستوديو والكلاسيكي والخفيف): تفعيل scroll-snap وإخفاء أشرطة التمرير في شرائط الحالة والمنصات، وموازنة شبكة العمودين (10px) بنسب صور ثابتة 2/3، وصقل إيماءات السحب وحركة الشريط العلوي عند التمرير، (4) المراحل 4 و5 و6 (الأوضاع الثلاثة والمتعة والأداء): تحسين تباين الوضع الفاتح وسواد OLED الخالص (#000000) في الشريط السفلي والعلوي وقائمة الإجراءات السريعة، ورفع رسائل Toast/Undo فوق شريط التنقل السفلي بمسافة safe-area-inset، وإضافة منحنيات حركة ناعمة مع احترام prefers-reduced-motion، وتحسين التمرير عبر content-visibility وcontain-intrinsic-size، (5) المرحلة 7 (الأيقونة الجديدة): اعتماد أيقونة «اليشم القطبي» الحديثة وتحديث icon-192.png وicon-512.png ومزامنة theme_color في manifest.json.",
      "إصلاحات الجولات التدقيقية المتعمقة 2 و3 و4 (v1.43.0): (1) التفاعلات والتوجيه وإدارة Escape: توحيد initEscapeStack() (LIFO) في طور الفقاعة مع stopImmediatePropagation() واستثناء #shActionDialogModal، وتصحيح معرف درج الفلاتر (#discoverFiltersStack) وحالة درج ستوديو (studio-drawer-open)، وتفريغ trailerFrameContainer عند إغلاق trailerModal مع حارس سباق _trailerReqId، ومنع تداخل حوارات _runDialog() المتزامنة، وحذف 5 مستمعات Escape مكررة، وتصحيح محدد تبويب التقويم ([data-caltab=week]) عند توجيه #openCalendarBtn إلى #releaseCalModal، وإعادة توجيه shRenderPhase4Analytics إلى #unifiedStatsModal .modal-body وتوجيه #openStatsBtn إليها، (2) الشبكة والأمان والتنظيف: تمرير جميع طلبات fetch() الـ 29 المتبقية عبر fetchWithTimeout()، وتوسيع fetchWithTimeout لقبول opts الكاملة، وتغليف كتابات localStorage المتبقية، وحماية روابط storeUrl بـ shSafeUrl() وترميز imdbId وتحويل detail.runtime عبر Number()، وتهريب قيم shRenderEmptyState، وحذف أجسام الدوال الميتة (renderCinemaLayout وrenderMobileAppLayout ومستمع #mbnCmdBtn)، وإصلاح خطأ null في loadMoviesExplore، (3) التنسيقات والأوضاع الثلاثة والتجاوب: إصلاح .d-rating-pill و.d-quick-add-btn، وإصلاح تراجع تباين شارات الجوال في الوضع الفاتح (--badge-bg-solid مع استثناء .d-match-pill والحالات الدلالية)، وإخراج @media (max-width: 420px) المتداخل، وتوحيد تسلسل @media تنازليا (780px حتى 420px)، واستبدال جميع إزاحات الشريط الجانبي 244px بـ var(--studio-sidebar-w, 228px)، وتوحيد var(--muted) إلى var(--text-muted)، وتحسين تباين الوضع الفاتح وOLED للشريط العلوي وشريط تمرير الإعدادات والظلال والألوان المضمنة، (4) إمكانية الوصول والأداء وPWA: إضافة aria-label وinputmode وautocomplete لعشرات الحقول والأزرار الديناميكية، وتوسيع أهداف اللمس (.step-btn إلى 36px و::after تحت pointer: coarse)، وإضافة حلقات :focus-visible لـ 5 مجموعات حقول، وتطبيق debounce على #cmdKInput و#historySearchInput و_sqInp، وفصل أيقونات manifest.json بين any وmaskable ومزامنة theme_color، وتوحيد مصطلح «إحصائيات».",
      "إصلاحات الفحص الشامل الثلاثي (v1.42.0): (1) المرحلة 1: تفعيل مفاتيح إخفاء أقسام الرئيسية الأربعة (.sh-hide-hero، .sh-hide-continue، .sh-hide-umv، .sh-hide-svbar)، وتوحيد عرض العمود الجانبي لوضع ستوديو (--studio-sidebar-w: 228px) لإلغاء فجوة الـ 16px، وإصلاح أمر تصدير النسخة الاحتياطية في Ctrl+K (#exportJsonBtn)، وتنظيف مراجع #topMovieSearchDrop و#shSearchOpsBar الميتة، وإضافة الفئات المفقودة (.btn-secondary، .btn-xs، .modal-actions، .mv-pane، .mv-insights-host، .is-pending، .is-error)، (2) المرحلة 2: تمرير fetchFromTMDB وطلبات المسلسلات والأفلام عبر fetchWithTimeout وتغليف 3 مواضع innerHTML متبقية بـ esc() وتحديث قيم الإصدار الثابتة في index.html، (3) المرحلة 3: إصلاح خطر التمرير الأفقي في .mv-cards-list على شاشات 360px وتحسين تباين الوضع النهاري في #settingsModal والشريط العلوي وشرائح المنصات وقائمة الفلاتر، (4) المرحلة 4: إضافة aria-label وinputmode لعشرات حقول الإدخال والأزرار الأيقونية ورفع أهداف اللمس على الهاتف إلى 36px+ ومنع تكبير iOS التلقائي على حقول password، وإضافة role=dialog لخلفيتي الدرج والفلاتر، (5) المرحلة 5: إزالة backdrop-filter الثقيل عن شارات البطاقات وتبسيط الظلال على الهاتف، وإضافة decoding=async/loading=lazy لصور الاقتراحات والبحث، (6) المرحلة 6: الفحص النهائي الشامل ورفع الإصدار إلى 1.42.0.",
      "ترقية البحث الذكي v3 وتوحيد القائمة المنسدلة (v1.41.0): (1) إصلاح تداخل قوائم البحث بحذف القائمة المكررة الميتة #topMovieSearchDrop وإزالة شريط الفلاتر المتعارض من الشريط العلوي ودمج المسلسلات والأفلام والفلاتر السريعة والاستكشاف الخارجي في قائمة واحدة موحدة #shMainSearchDrop، (2) المرحلة 1: قاموس مرادفات عربي/إنجليزي تلقائي للأنواع والمنصات (أكشن/Action، رعب/Horror، خيال علمي/Sci-Fi، نتفلكس/Netflix، ابل/Apple، ديزني/Disney...)، (3) المرحلة 2: فهم العبارات الطبيعية داخل البحث (فوق 8، اقل من 6، على نتفلكس، جاري/مكتمل/متوقف، قصيرة، والسنة) مع شارات توضّح ما فهمه البحث، (4) المرحلة 3: جلب اقتراحات حيّة تلقائية من TVmaze داخل القائمة المنسدلة عند قلة النتائج المحلية مع زر (+ إضافة) بلمسة واحدة، (5) المرحلة 4: شارة سبب التطابق (العنوان/المنصة/النوع/الوسم/الملاحظات/مطابقة تقريبية) وقسم (فتحتها مؤخرا) لآخر 4 أعمال، (6) المرحلة 5: تنظيف الكود القديم والفحص الشامل.",
      "تحسين شامل للهواتف والحواسيب وإصلاحات CSS (v1.40.0): (1) إصلاح 33 فئة CSS مفقودة عبر الأوضاع الثلاثة (ليلي/نهاري/OLED)، أبرزها شريط الفلاتر المحفوظة (.sh-smart-views-bar و.sh-sv-chip) ونوافذ مقارنة مسلسلين والجدول الزمني والإحصائيات والتقييمات الفرعية وشريط متابعة الأفلام الموحد، (2) نقل شريط التراجع والإعادة والتعتيم الليلي (#shMobileUndoBar) من موضعه العائم إلى بطاقة هادئة مدمجة أسفل الشبكة مع نص تعريفي واضح وتسمية صريحة لزر تعتيم الأغلفة، (3) المرحلة 1: خطوط عناوين متجاوبة (clamp) وكثافة شبكية متوازنة من 360px حتى شاشات 2K/4K (حد أقصى 1720px)، (4) المرحلة 2: توحيد هوامش safe-area-inset وطبقات z-index للعناصر العائمة وأزرار الصعود ورسائل Toast وشريط حالة الاتصال، (5) المرحلة 3: تحسين تحويم البطاقات للحاسوب وصف أدوات متوازن (>=1200px) وتوسيع نافذة اختصارات لوحة المفاتيح (/ وCtrl+Z وCtrl+Shift+Z)، (6) المراحل 4–6: تباين الأوضاع الثلاثة وثبات أبعاد الصور (CLS) ودعم prefers-reduced-motion والفحص الشامل.",
      "ترقية شاملة لمنظومة البحث الذكي (v1.39.0): (1) المرحلة 1: ترقية shNormSearch لتحويل الأرقام المشرقية والفارسية وتنظيف الترقيم والأحرف المخفية، وإضافة مطابقة تقريبية Damerau-Levenshtein داخل shFuzzyMatch، ودالة الترتيب الموزون حسب الصلة shScoreSearchMatch، وتمييز جميع الكلمات المتطابقة بمطابقة الهمزات والتاء المربوطة والألف المقصورة والتشكيل في shHighlightMatch، ورفع حد سجل البحث إلى 10 عناصر، (2) المرحلة 2: توحيد جميع حقول البحث (المستكشف المحلي، السجل، الإعدادات، الجوال، مكتبة الأفلام) على المحرك الموحد shMatchesQuery بدلا من includes الخام، وإضافة اختصار لوحة المفاتيح (/) للتركيز الفوري، (3) المرحلة 3: دعم عوامل البحث الثنائية اللغة (سنة:/year:، تقييم:/rating: بصيغة +، حالة:/status:، منصة:/platform:، وسم:/نوع:/genre:، مفضلة/fav) للمسلسلات والأفلام مع شريط شرائح الفلترة السريعة #shSearchOpsBar، (4) المرحلة 4: قائمة اقتراحات منسدلة فورية #shMainSearchDrop تعرض أحدث 10 عمليات بحث مع حذف فردي ومسح شامل وأفضل 5 نتائج بالبوستر والتنقل بلوحة المفاتيح، (5) المرحلة 5: تحصين بحث أرشيف TVmaze بإلغاء الطلبات القديمة عبر AbortController وحماية التسلسل وإزالة التكرار وذاكرة مؤقتة لمدة 10 دقائق، (6) المرحلة 6: بطاقة إنقاذ ذكية لحالات صفر نتائج تقترح أقرب عنوان (هل تقصد...؟) ومسح الفلاتر والبحث المباشر في أرشيف TVmaze أو استكشف الأفلام، (7) المرحلة 7: تحسين البحث على الهاتف (خط 16px لمنع تكبير iOS وتكييف القائمة مع لوحة المفاتيح وأهداف لمس مريحة) والفحص الشامل.",
      "إصلاح وضع ستوديو والخطة الضخمة الثانية للهواتف (v1.38.0): (1) إصلاح تعارض عرض العمود الجانبي لوضع ستوديو على الهاتف (<=900px) بإزالة الهامش الجانبي الخاطئ وإعادة الدرج المنزلق من اليمين وإظهار أشرطة الحالة والمنصات وشبكة عمودين متوازنة مع تباين كامل للأوضاع الثلاثة، (2) المرحلة 1: زر إغلاق واضح داخل رأس درج ستوديو (#studioDrawerCloseBtn)، إيماءة السحب من الحافة اليمنى لفتح الدرج والسحب لليمين لإغلاقه، وإغلاق تلقائي عند اختيار أي قسم، (3) المرحلة 2: زر مسح سريع للفلاتر النشطة (#shMobResetFiltersBtn) يظهر تلقائيا مع عداد الفلاتر، (4) المرحلة 3: تحسين محاذاة التمرير الأفقي (scroll-snap) في بطاقات «أكمل المشاهدة» والأفلام، (5) المرحلة 4: تحسين تجربة الإدخال والنماذج على شاشات 360px–420px ومنع تكبير iOS التلقائي بفرض 16px للحقول، (6) المرحلة 5: ضبط الوضع الأفقي للهاتف (Landscape) وتحسين وضوح مؤشر التركيز (:focus-visible) في القوائم والأزرار.",
      "ترقية شاملة لتجربة الهاتف وإصلاحات الواجهة (v1.37.0): (1) إصلاح خلفية نافذة المسلسل في الوضع النهاري ووضع OLED باستبدال التدرجات الداكنة الثابتة بأسطح ضبابية متكيفة، (2) إضافة تنسيقات CSS الكاملة المفقودة لأزرار +3 حلقات و+5 حلقات وبدء الموسم التالي وعدّاد إعادة المشاهدة (- / + إعادة) في جميع الأوضاع، (3) تحسين التنقل بالهاتف في جميع الأنماط: أشرطة منصات وحالات في صف واحد بالتمرير اللمسي، نوافذ سفلية أصلية (Bottom Sheets)، تبويبات إعدادات قابلة للتمرير، وزر صعود للأعلى شامل، (4) المرحلة 1: مقبض سحب بصري وإيماءة السحب للأسفل لإغلاق النوافذ السفلية، (5) المرحلة 2: قائمة إجراءات سريعة بالضغط المطوّل (#shQuickSheet) على بطاقات المسلسلات والأفلام في جميع الأنماط، (6) المرحلة 3: السحب للتحديث (#shPtrIndicator) ومؤشر حالة الاتصال (#shNetBanner)، (7) المرحلتان 4 و5: إخفاء الشريط السفلي والأزرار العائمة تلقائيا عند فتح لوحة مفاتيح الهاتف، وتحسين سرعة التمرير عبر content-visibility وتناسق الكثافة على شاشات 360px–430px.",
      "صقل وضبط الوضع الخفيف للهاتف (v1.36.0): (1) إزالة كلمة «لايت» بالكامل واستبدالها بتعريب خالص («خفيف» / «الوضع الخفيف»)، وإضافة أزرار الإضافة السريعة والعودة للنمط الكلاسيكي وشريحة «متوقف» وشارة التقييم وشريط تقدّم دقيق بالحلقات الفعلية، (2) المرحلة 1: مبدّل سريع مسلسلات/أفلام داخل الوضع الخفيف مع زر تحويل فوري لحالة الفيلم، وتصفية ديناميكية حسب المنصة، وزر مسح البحث بلمسة واحدة، (3) المرحلة 2: إيماءات السحب الأفقي على صفوف المسلسلات (يسارا +1 / يمينا -1) مع حماية التمرير العمودي، وزر تراجع سريع (-1)، واهتزاز لمسي خفيف، (4) المرحلة 3: تثبيت شريط البحث والتصفية بالأعلى (Sticky) بتناغم مع الثيمات الستة والأوضاع الثلاثة، وزر الصعود للأعلى تلقائيا، وضبط المسافات وأحجام اللمس وهوامش safe-area-inset للشاشات الصغيرة.",
      "تصميم جديد وبنية ثيمات ثلاثية الأوضاع (v1.35.0): (1) إعادة تصميم شريط المنصات بأسلوب المؤشر السفلي الملون (التصميم 9) بإزالة الإطار الكبسولي واللمعة وإبراز المنصة النشطة بشريط 3px بلون شعارها وإصلاح نقطة Apple TV+ في الوضع النهاري، (2) إطلاق بنية ثيمات قابلة للتوسعة تدعم ثلاثة أوضاع لكل ثيم عبر مفتاح وضع الإضاءة (#colorModeSwitcher: ليلي / نهاري / OLED) مع ترحيل تلقائي آمن للثيمات القديمة، (3) إضافة 5 ثيمات جديدة متكاملة إلى جانب الكهرمان الافتراضي (اليشم الساحلي، الفولاذ القطبي، البنفسجي الملكي، النحاس الدافئ، الياقوتي المخملي) — إجمالي 6 ثيمات × 3 أوضاع في شبكة متناسقة 2×3.",
      "ترقية شاملة — الخطة الضخمة (v1.34.0): (1) المرحلة 1: نافذة الترتيب اليدوي بالسحب والإفلات (draggable) وأزرار رفع/خفض للجوال لقائمة «أتابعه حاليا»، وتصدير CSV كامل متوافق مع Excel بترميز UTF-8 BOM، (2) المرحلة 2: حاسبة الماراثون (#shBingeModal) لحساب الحلقات المتبقية والساعات والأيام وتاريخ الإنهاء المتوقع مع مقترح العمل التالي المشابه تلقائيا، (3) المرحلة 3: توحيد مفاتيح التفضيلات القديمة الثلاثة تحت shashati_prefs_v1 مع ترحيل آمن لمرة واحدة، ومعالجة جميع كتل catch الصامتة الـ 47 المتبقية (0 متبقية)، وإضافة مؤشر استهلاك localStorage داخل لوحة النسخ المحلي، (4) المرحلة 4: توزيع التقييمات البياني (1–10) للمسلسلات والأفلام مع تصفية ومتوسط، ومقارنة النشاط الأسبوعي بين هذا الأسبوع والأسبوع الماضي، وتنسيقات طباعة نظيفة (@media print) مع زر طباعة، (5) المرحلة 5: أزرار تراجع وإعادة لمسية عائمة للجوال (Undo/Redo)، ووضع تركيز ليلي لتعتيم الأغلفة لراحة العين، وتحسين تباين المظهرين الفاتحين (الورق الكريمي والمرمر الأزرق).",
      "ترقية معمارية وميزات كبرى (v1.33.0): (1) إصلاح آلية تحديث التطبيق المثبت في sw.js وapp.js باحترام ?v= في ملفات CSS/JS/JSON وإزالة skipWaiting القسري وتفعيل updateViaCache: none والفحص التلقائي عند العودة للتطبيق، (2) المرحلة 1: عزل كاش الحلقات في IndexedDB مع ترحيل تلقائي آمن، تزامن فوري بين التبويبات عبر BroadcastChannel، وإزالة آخر 20 معالج on*= مدمج، (3) المرحلة 2: سجل تراجع وإعادة من 10 خطوات (Undo/Redo) باختصاري Ctrl+Z وCtrl+Shift+Z، حبس التركيز (Focus Trap) داخل النوافذ المنبثقة، وتجميع إعادة الرسم بـ requestAnimationFrame، (4) المرحلة 3: نافذة «ماذا أشاهد الليلة؟» الذكية، لوحة «صحة المكتبة»، زر مشاركة أصلية (Web Share API)، واستيراد قوائم CSV من IMDb وLetterboxd وTrakt مع معاينة قبل الدمج.",
      "صقل شامل للوحة الإعدادات والأداء والتجربة (v1.32.3): نقل صندوق البحث إلى الشريط العلوي دون قص وتوسيع النافذة إلى 820px بخلفية معتمة هادئة، تصغير الثيمات إلى شبكة أفقية متوازنة (2×5) وإصلاح رقم الإصدار القديم في التذييل، استبدال جميع نوافذ confirm وprompt البدائية بنافذة عربية مدمجة متناسقة مع الثيم (shActionDialogModal)، ترقية بحث الإعدادات (إخفاء العناوين الفارغة ورسالة عدم التطابق ومسح بـ Escape) وصقل باقي التبويبات، ربط 63 كتلة catch مهمة بسجل الأخطاء (shLogError)، تخفيف style.css بمقدار 69.4KB دون أي تغيير في القواعد، وإضافة شريط ملخص حي في تبويب النسخ المحلي لعدد المسلسلات والأفلام وتاريخ آخر نسخة احتياطية.",
      "إصلاحات الفحص الأمني والمنطقي (v1.32.2): إصلاح مسح سجل الأخطاء الفعلي في الذاكرة (shClearErrorLog)، ربط مؤشر حالة المزامنة بدالة Gist (scheduleGistPush)، توحيد theme_color في manifest.json إلى #101114، إضافة دالة تنقية الروابط (shSafeUrl) وسياسة Content-Security-Policy متوازنة، وتنظيف 23 كتلة CSS ميتة من الأنماط المحذوفة.",
      "صقل وتنسيق لوحة الإعدادات على الحاسوب (v1.32.1): عرض متوازن 740px، دمج البحث في سطر التبويبات، توحيد سطح البطاقات وإلغاء الإطارات المتداخلة والحدود القديمة، تحويل خيارات الرئيسية إلى شرائح أنيقة، توزيع الثيمات على 3 أعمدة مقروءة، وإظهار شريط المعاينة الحية داخل تبويب المظهر فقط.",
      "إعدادات الحاسوب (تصميم 4): نافذة عمود مركزي نحيف (660px) بتبويبات علوية مدمجة ومعاينة حية مصغّرة وشبكة ثيمات من 5 أعمدة مع إبقاء الشريط السفلي العائم للهاتف.",
      "المرحلة 1 (التتبع اليومي #1–#8): زر «بدء الموسم التالي»، أزرار +3 و+5 حلقات، عداد إعادة المشاهدة، ملاحظة مرتبطة بالحلقة الحالية، سبب التوقف، تقدير الوقت المتبقي، تقييمات تفصيلية اختيارية، وشارة «موسم قادم».",
      "المرحلة 2 (البحث والاكتشاف #9–#15): فلاتر بحث ذكية (rating:/year:/status:/platform:/tag:)، بحث تقريبي (Fuzzy)، اختصار بحث الممثلين والمخرجين في Ctrl+K، توصيات ذكية حسب أعلى تقييماتك، شريط الفلاتر المحفوظة، مقارنة مسلسلين، وتخزين عناوين الحلقات محليا.",
      "المرحلة 3 (توحيد الأفلام والمسلسلات #16–#19): حقل السلسلة المرتبطة (franchise)، شريط متابعة الأفلام الموحد في الرئيسية، نافذة الإكمال السريع للفيلم مع التقييم والتاريخ، وعرض الجدول الزمني للسنوات.",
      "المرحلة 4 (الإحصائيات وحصاد شاشتي #20–#23): خريطة نشاط المشاهدة (16 أسبوعا)، تصدير بطاقة «حصاد شاشتي» PNG، توزيع المنصات والتصنيفات، ومقارنة تقييمك الشخصي بمتوسط الجمهور.",
      "المرحلة 5 (المزامنة والأمان #24–#28 و#32): معاينة الفروقات قبل استيراد JSON، إعادة ضبط المظهر فقط، مؤشر حالة المزامنة في الشريط العلوي، كاشف التكرارات والدمج، تفريغ السلة الأقدم من 30 يوما وعرض حجمها، وعارض سجل الأخطاء.",
      "المرحلة 6 (الواجهة وPWA #29–#31 و#33–#34): تخصيص إظهار/إخفاء أقسام الرئيسية، إيماءات السحب على الهاتف (+1 يمين / تعديل يسار)، اختصارات أيقونة التطبيق في manifest.json، وضع الطباعة النظيف، وتوحيد عرض نوافذ التعديل على الحاسوب."
    ];








    // === Phase 6 Controller (#29 Home Shelves, #30 Mobile Swipe, #31 PWA Shortcuts) ===
    const SH_HOME_SEC_KEY = "shashati_home_sections_v1";
    function _shLoadHomeSec() {
      try {
        const o = JSON.parse(localStorage.getItem(SH_HOME_SEC_KEY) || "{}");
        return {
          hero: o.hero !== false,
          cont: o.cont !== false,
          umv: o.umv !== false,
          svbar: o.svbar !== false
        };
      } catch (_) { return { hero: true, cont: true, umv: true, svbar: true }; }
    }
    function _shApplyHomeSec() {
      const cfg = _shLoadHomeSec();
      document.body.classList.toggle("sh-hide-hero", !cfg.hero);
      document.body.classList.toggle("sh-hide-continue", !cfg.cont);
      document.body.classList.toggle("sh-hide-umv", !cfg.umv);
      document.body.classList.toggle("sh-hide-svbar", !cfg.svbar);
      const map = { shTogHero: "hero", shTogContinue: "cont", shTogUmv: "umv", shTogSvbar: "svbar" };
      for (const [id, k] of Object.entries(map)) {
        const el = document.getElementById(id);
        if (el) el.checked = cfg[k];
      }
    }
    ["shTogHero","shTogContinue","shTogUmv","shTogSvbar"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", () => {
        const cfg = {
          hero: Boolean(document.getElementById("shTogHero")?.checked),
          cont: Boolean(document.getElementById("shTogContinue")?.checked),
          umv: Boolean(document.getElementById("shTogUmv")?.checked),
          svbar: Boolean(document.getElementById("shTogSvbar")?.checked)
        };
        try { localStorage.setItem(SH_HOME_SEC_KEY, JSON.stringify(cfg)); } catch (_) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", _); }
        _shApplyHomeSec();
      });
    });
    _shApplyHomeSec();

    // #30 Mobile Swipe Actions on series cards (swipe right = +1 ep, swipe left = edit)
    (function initCardSwipe() {
      let sx = 0, sy = 0, card = null;
      document.addEventListener("touchstart", (e) => {
        const c = e.target.closest(".series-grid .card");
        if (!c || e.touches.length !== 1) { card = null; return; }
        card = c; sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      }, { passive: true });
      document.addEventListener("touchend", (e) => {
        if (!card || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        const targetCard = card; card = null;
        if (Math.abs(dx) < 76 || Math.abs(dy) > Math.abs(dx) * 0.65) return;
        const id = targetCard.dataset.id || targetCard.querySelector("[data-id]")?.dataset?.id;
        if (!id) return;
        if (dx > 0) {
          const incBtn = targetCard.querySelector('[data-action="inc"]');
          if (incBtn) {
            try { navigator.vibrate?.(18); } catch (_) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", _); }
            incBtn.click();
          }
        } else if (typeof openEditModal === "function") {
          openEditModal(id);
        }
      }, { passive: true });
    })();

    // #31 Handle PWA App Shortcut query params (?tab=watching|upcoming, ?action=search|add)
    setTimeout(() => {
      try {
        const sp = new URLSearchParams(window.location.search);
        const tab = sp.get("tab");
        const action = sp.get("action");
        if (tab === "watching") {
          state.statusFilter = "watching";
          document.querySelectorAll("#statusTabs .tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.status === "watching"));
          renderAll();
          if (typeof positionTabSlider === "function") positionTabSlider();
        } else if (tab === "upcoming") {
          document.getElementById("navUpcomingBtn")?.click();
        }
        if (action === "search") {
          document.getElementById("openCmdKBtn")?.click();
        } else if (action === "add") {
          document.getElementById("openAddBtn")?.click();
        }
      } catch (_) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", _); }
    }, 380);

    // === Phase 5 Controller (#25, #26, #27, #28, #32) ===
    window.shSetSyncDot = function(stateName, tip) {
      const dot = document.getElementById("shSyncStatusDot");
      if (!dot) return;
      dot.classList.toggle("is-pending", stateName === "pending");
      dot.classList.toggle("is-error", stateName === "error");
      dot.title = tip || (stateName === "error" ? "حالة المزامنة: غير متصل" : stateName === "pending" ? "حالة المزامنة: بانتظار الرفع" : "حالة المزامنة: متزامن");
    };
    function _shRefreshSyncDotOnline() {
      window.shSetSyncDot(navigator.onLine ? "ok" : "error", navigator.onLine ? "متصل بالإنترنت" : "غير متصل بالإنترنت");
    }
    window.addEventListener("online", _shRefreshSyncDotOnline);
    window.addEventListener("offline", _shRefreshSyncDotOnline);
    setTimeout(_shRefreshSyncDotOnline, 300);

    function _shScanDuplicates() {
      const groups = [];
      const seen = new Map();
      state.series.forEach((s) => {
        const key = (s.imdbId && String(s.imdbId).trim())
          ? "imdb:" + String(s.imdbId).trim().toLowerCase()
          : "t:" + (window.shNormSearch ? window.shNormSearch(s.title) : String(s.title||"").toLowerCase());
        if (!key || key === "t:") return;
        if (seen.has(key)) groups.push({ kind: "series", keep: seen.get(key), dup: s });
        else seen.set(key, s);
      });
      if (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) {
        const mSeen = new Map();
        _mvState.movies.forEach((m) => {
          const key = (m.tmdbId ? "tmdb:" + m.tmdbId : "mt:" + (window.shNormSearch ? window.shNormSearch(m.title) : String(m.title||"").toLowerCase()));
          if (!key || key === "mt:") return;
          if (mSeen.has(key)) groups.push({ kind: "movie", keep: mSeen.get(key), dup: m });
          else mSeen.set(key, m);
        });
      }
      return groups;
    }

    function shOpenDupesModal() {
      const body = document.getElementById("shDupesBody");
      if (!body) return;
      const dups = _shScanDuplicates();
      if (!dups.length) {
        body.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.82rem;">مكتبتك نظيفة — لا توجد تكرارات حاليا.</div>`;
      } else {
        body.innerHTML = dups.map((g, i) => `<div class="sh-dupe-row">
          <div><strong dir="auto">${esc(g.dup.title)}</strong> <span style="color:var(--text-muted);font-size:0.68rem;">(${g.kind === "series" ? "مسلسل" : "فيلم"})</span></div>
          <button type="button" class="btn btn-sm" data-sh-merge-dupe="${i}">دمج وحذف المكرر</button>
        </div>`).join("");
      }
      window._shLastDupes = dups;
      openModal("shDupesModal");
    }

    function _shUpdateTrashSizeHint() {
      const el = document.getElementById("shTrashSizeHint");
      if (!el) return;
      try {
        const raw = localStorage.getItem("shashati_trash_v1") || "[]";
        const arr = JSON.parse(raw);
        const kb = (raw.length / 1024).toFixed(1);
        el.textContent = `حجم سلة المحذوفات: ${Array.isArray(arr) ? arr.length : 0} عنصر (${kb} KB)`;
      } catch (_) { el.textContent = ""; }
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest("#shFindDupesBtn")) { shOpenDupesModal(); return; }
      const mergeBtn = e.target.closest("[data-sh-merge-dupe]");
      if (mergeBtn && Array.isArray(window._shLastDupes)) {
        const g = window._shLastDupes[Number(mergeBtn.dataset.shMergeDupe)];
        if (!g) return;
        if (g.kind === "series") {
          if ((Number(g.dup.episode)||0) > (Number(g.keep.episode)||0)) g.keep.episode = g.dup.episode;
          if (!g.keep.notes && g.dup.notes) g.keep.notes = g.dup.notes;
          state.series = state.series.filter((x) => x.id !== g.dup.id);
          saveState(); renderAll();
        } else if (typeof _mvState !== "undefined") {
          _mvState.movies = _mvState.movies.filter((x) => x.id !== g.dup.id);
          if (typeof saveMoviesState === "function") saveMoviesState();
          if (typeof renderMoviesAll === "function") renderMoviesAll();
        }
        shOpenDupesModal();
        showToast(`تم دمج «${g.dup.title}» وإزالة التكرار`);
        return;
      }
      if (e.target.closest("#shPurgeOldTrashBtn")) {
        try {
          const raw = localStorage.getItem("shashati_trash_v1") || "[]";
          const arr = JSON.parse(raw);
          const cutoff = Date.now() - 30 * 86400000;
          const kept = Array.isArray(arr) ? arr.filter((x) => (Number(x?.deletedAt) || Date.now()) >= cutoff) : [];
          const removed = (Array.isArray(arr) ? arr.length : 0) - kept.length;
          localStorage.setItem("shashati_trash_v1", JSON.stringify(kept));
          _shUpdateTrashSizeHint();
          showToast(removed > 0 ? `تم تفريغ ${removed} عنصر أقدم من 30 يوما` : "لا توجد عناصر أقدم من 30 يوما");
        } catch (_) { showToast("تعذر قراءة سلة المحذوفات"); }
        return;
      }
      if (e.target.closest("#shResetVisualPrefsBtn")) {
        window.shConfirmDialog("إعادة ضبط المظهر والخط ونمط التخطيط فقط دون المساس بالمكتبة أو المزامنة؟", { title: "إعادة ضبط الإعدادات البصرية", okText: "إعادة ضبط", danger: true }).then((ok) => {
          if (!ok) return;
          prefs.theme = "shashati_aurora";
          prefs.font = "cairo";
          prefs.layout = "classic";
          prefs.numerals = "latin";
          savePrefs();
          if (typeof applyPrefs === "function") applyPrefs();
          if (typeof shSyncSettingsLivePreview === "function") shSyncSettingsLivePreview();
          showToast("تمت إعادة ضبط الإعدادات البصرية");
        });
        return;
      }
      if (e.target.closest("#shOpenErrorLogBtn")) {
        const pre = document.getElementById("shErrorLogPre");
        const logs = typeof window.shGetErrorLog === "function" ? window.shGetErrorLog() : [];
        if (pre) pre.textContent = (Array.isArray(logs) && logs.length) ? JSON.stringify(logs, null, 2) : "لا توجد أخطاء مسجلة.";
        openModal("shErrorLogModal");
        return;
      }
      if (e.target.closest("#shCopyErrorLogBtn")) {
        const txt = document.getElementById("shErrorLogPre")?.textContent || "";
        navigator.clipboard?.writeText(txt).then(() => showToast("تم نسخ سجل الأخطاء")).catch(() => showToast("تعذر النسخ التلقائي"));
        return;
      }
      if (e.target.closest("#shClearErrorLogBtn")) {
        if (typeof window.shClearErrorLog === "function") window.shClearErrorLog(); else { try { localStorage.removeItem("shashati_error_log_v1"); } catch (_) { if (typeof window.shLogError === "function") window.shLogError("storageRemove", _); } }
        const pre = document.getElementById("shErrorLogPre");
        if (pre) pre.textContent = "لا توجد أخطاء مسجلة.";
        showToast("تم مسح سجل الأخطاء");
        return;
      }
    });
    document.getElementById("openSettingsBtn")?.addEventListener("click", () => setTimeout(_shUpdateTrashSizeHint, 60));

    // === Phase 4 Controller (#20-#23) ===
    function _shCollectAnalytics() {
      const series = state.series || [];
      let movies = [];
      try { movies = (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) ? _mvState.movies : (JSON.parse(localStorage.getItem("shashati_movies_v1") || "[]") || []); } catch (_) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", _); }
      let history = [];
      try { history = JSON.parse(localStorage.getItem("shashati_history_v1") || "[]") || []; } catch (_) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", _); }

      const completedS = series.filter((s) => s.status === "completed").length;
      const completedM = movies.filter((m) => m && m.status === "completed").length;
      const totalEps = series.reduce((sum, s) => sum + (Number(s.episode) || 0), 0);
      const estHours = Math.round((totalEps * 45 + completedM * 110) / 60);

      const platCounts = {}, genreCounts = {};
      series.forEach((s) => {
        const pl = s.platform && s.platform !== "Other" ? s.platform : "أخرى";
        platCounts[pl] = (platCounts[pl] || 0) + 1;
        (s.genres || []).forEach((g) => { genreCounts[g] = (genreCounts[g] || 0) + 1; });
      });
      const topPlats = Object.entries(platCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
      const topGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

      const pRates = series.map((s) => Number(s.personalRating || 0)).filter((n) => n > 0);
      const gRates = series.map((s) => Number(s.rating || 0)).filter((n) => n > 0);
      const avgP = pRates.length ? pRates.reduce((a, b) => a + b, 0) / pRates.length : 0;
      const avgG = gRates.length ? gRates.reduce((a, b) => a + b, 0) / gRates.length : 0;

      // Heatmap: last 112 days (16 weeks)
      const dayCounts = {};
      history.forEach((h) => {
        const raw = h?.at || (h?.ts ? new Date(h.ts).toISOString() : "");
        const d = raw ? String(raw).slice(0, 10) : "";
        if (d) dayCounts[d] = (dayCounts[d] || 0) + 1;
      });
      movies.forEach((m) => {
        const d = String(m?.watchedDate || "").slice(0, 10);
        if (d) dayCounts[d] = (dayCounts[d] || 0) + 1;
      });
      const days = [];
      const now = new Date();
      for (let i = 111; i >= 0; i--) {
        const dt = new Date(now.getTime() - i * 86400000);
        const key = dt.toISOString().slice(0, 10);
        days.push({ key, count: dayCounts[key] || 0 });
      }
      const best = [...series].sort((a, b) => (Number(b.personalRating || b.rating) || 0) - (Number(a.personalRating || a.rating) || 0))[0];
      return { totalSeries: series.length, totalMovies: movies.length, completedS, completedM, totalEps, estHours, topPlats, topGenres, avgP, avgG, days, best };
    }

    function shRenderAnalyticsModal() {
      const body = document.getElementById("shAnalyticsBody");
      if (!body) return;
      const d = _shCollectAnalytics();
      const maxP = d.topPlats[0]?.[1] || 1;
      const maxG = d.topGenres[0]?.[1] || 1;
      const delta = (d.avgP && d.avgG) ? (d.avgP - d.avgG) : 0;
      const deltaTxt = (!d.avgP || !d.avgG)
        ? "أضف تقييمات شخصية لبدء المقارنة"
        : Math.abs(delta) < 0.25
          ? "تميل للتقييم المتوازن مع الجمهور"
          : delta > 0
            ? `تقييمك أعلى من الجمهور بـ +${delta.toFixed(1)}`
            : `تقييمك أكثر صرامة من الجمهور بـ ${delta.toFixed(1)}`;
      const hmCells = d.days.map((x) => {
        const lvl = x.count >= 6 ? "l4" : x.count >= 4 ? "l3" : x.count >= 2 ? "l2" : x.count >= 1 ? "l1" : "";
        return `<div class="sh-hm-cell ${lvl}" title="${x.key}: ${x.count} نشاط"></div>`;
      }).join("");
      body.innerHTML = `
        <div class="sh-an-kpis">
          <div class="sh-an-kpi"><strong>${d.totalSeries}</strong><span>مسلسل</span></div>
          <div class="sh-an-kpi"><strong>${d.completedS + d.completedM}</strong><span>عمل مكتمل</span></div>
          <div class="sh-an-kpi"><strong>${d.estHours} س</strong><span>وقت تقديري</span></div>
        </div>
        <div class="sh-an-sec"><span>خريطة نشاط المشاهدة (آخر 16 أسبوعا)</span><span style="font-size:0.66rem;color:var(--text-muted);">مرّر لعرض اليوم</span></div>
        <div class="sh-hm-grid">${hmCells}</div>
        <div class="sh-an-sec"><span>متوسط تقييمك مقابل الجمهور</span></div>
        <div class="sh-delta-box">
          <span>شخصي: <strong style="color:var(--accent);">${d.avgP ? d.avgP.toFixed(1) : "—"}</strong> / الجمهور: <strong>${d.avgG ? d.avgG.toFixed(1) : "—"}</strong></span>
          <span style="color:var(--text-muted);font-size:0.72rem;">${deltaTxt}</span>
        </div>
        <div class="sh-an-sec"><span>أكثر المنصات حضورا</span></div>
        <div>${d.topPlats.length ? d.topPlats.map(([k, v]) => `<div class="sh-bar-row"><span dir="auto">${esc(k)}</span><div class="sh-bar-track"><div class="sh-bar-fill" style="width:${Math.round((v/maxP)*100)}%"></div></div><strong>${v}</strong></div>`).join("") : `<div style="color:var(--text-muted);font-size:0.74rem;">لا توجد بيانات كافية بعد.</div>`}</div>
        <div class="sh-an-sec"><span>أكثر التصنيفات</span></div>
        <div>${d.topGenres.length ? d.topGenres.map(([k, v]) => `<div class="sh-bar-row"><span dir="auto">${esc(k)}</span><div class="sh-bar-track"><div class="sh-bar-fill" style="width:${Math.round((v/maxG)*100)}%"></div></div><strong>${v}</strong></div>`).join("") : `<div style="color:var(--text-muted);font-size:0.74rem;">لا توجد بيانات كافية بعد.</div>`}</div>
      `;
    }

    function shExportHarvestPng() {
      const d = _shCollectAnalytics();
      const cv = document.createElement("canvas");
      cv.width = 1080; cv.height = 1350;
      const ctx = cv.getContext("2d");
      const cs = getComputedStyle(document.documentElement);
      const bg = cs.getPropertyValue("--bg-deep").trim() || "#101114";
      const accent = cs.getPropertyValue("--accent").trim() || "#e2b870";
      const txt = cs.getPropertyValue("--text-main").trim() || "#f3f1ed";
      const muted = cs.getPropertyValue("--text-muted").trim() || "#9a9ea8";

      ctx.fillStyle = bg; ctx.fillRect(0, 0, cv.width, cv.height);
      const grad = ctx.createRadialGradient(540, 260, 80, 540, 420, 760);
      grad.addColorStop(0, accent + "33"); grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, cv.width, cv.height);

      ctx.strokeStyle = accent + "55"; ctx.lineWidth = 3;
      ctx.strokeRect(56, 56, 968, 1238);

      ctx.textAlign = "center";
      ctx.fillStyle = accent; ctx.font = "bold 46px Cairo, system-ui, sans-serif";
      ctx.fillText("حصاد شاشتي", 540, 175);
      ctx.fillStyle = muted; ctx.font = "28px Cairo, system-ui, sans-serif";
      ctx.fillText(new Date().toISOString().slice(0, 10), 540, 228);

      const drawStat = (x, y, val, lbl) => {
        ctx.fillStyle = "rgba(255,255,255,0.05)";
        ctx.fillRect(x - 190, y - 90, 380, 180);
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.strokeRect(x - 190, y - 90, 380, 180);
        ctx.fillStyle = accent; ctx.font = "bold 66px Cairo, system-ui, sans-serif";
        ctx.fillText(String(val), x, y + 6);
        ctx.fillStyle = txt; ctx.font = "28px Cairo, system-ui, sans-serif";
        ctx.fillText(lbl, x, y + 58);
      };
      drawStat(320, 410, d.totalSeries, "مسلسل في المكتبة");
      drawStat(760, 410, d.totalMovies, "فيلم في المكتبة");
      drawStat(320, 640, d.completedS + d.completedM, "عمل مكتمل");
      drawStat(760, 640, d.estHours + " س", "وقت مشاهدة تقديري");

      ctx.fillStyle = muted; ctx.font = "30px Cairo, system-ui, sans-serif";
      ctx.fillText("أكثر منصة حضورا", 540, 860);
      ctx.fillStyle = txt; ctx.font = "bold 46px Cairo, system-ui, sans-serif";
      ctx.fillText(d.topPlats[0]?.[0] || "—", 540, 922);

      if (d.best) {
        ctx.fillStyle = muted; ctx.font = "30px Cairo, system-ui, sans-serif";
        ctx.fillText("الأعلى تقييما في مكتبتك", 540, 1035);
        ctx.fillStyle = accent; ctx.font = "bold 42px Cairo, system-ui, sans-serif";
        ctx.fillText(String(d.best.title).slice(0, 28), 540, 1098);
      }

      ctx.fillStyle = muted; ctx.font = "24px Cairo, system-ui, sans-serif";
      ctx.fillText("shashati • شاشتي", 540, 1235);

      const a = document.createElement("a");
      a.download = "shashati-harvest.png";
      a.href = cv.toDataURL("image/png");
      a.click();
      showToast("تم تصدير بطاقة حصاد شاشتي PNG");
    }

    window.shOpenAnalyticsModal = function() { shRenderAnalyticsModal(); openModal("shAnalyticsModal"); };
    document.getElementById("shExportHarvestPngBtn")?.addEventListener("click", shExportHarvestPng);
    document.addEventListener("click", (e) => {
      if (e.target.closest("#shOpenAnalyticsBtn")) window.shOpenAnalyticsModal();
    });

    // === Phase 3 Controller (#16-#19) ===
    let _shTlFilter = "all";

    function shRenderUnifiedMvStrip() {
      const strip = document.getElementById("shUnifiedMvStrip");
      if (!strip) return;
      let movies = [];
      try {
        if (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) movies = _mvState.movies;
        else {
          const raw = localStorage.getItem("shashati_movies_v1");
          const parsed = raw ? JSON.parse(raw) : [];
          if (Array.isArray(parsed)) movies = parsed;
        }
      } catch (_) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", _); }
      const today = new Date().toISOString().slice(0, 10);
      const picks = movies.filter((m) => m && (m.status === "watching" || (m.status === "planned" && m.releaseDate && m.releaseDate >= today))).slice(0, 8);
      if (!picks.length) { strip.classList.remove("show"); strip.innerHTML = ""; return; }
      strip.classList.add("show");
      strip.innerHTML = `<div class="sh-umv-head"><span>أفلام قيد المتابعة أو قريبا</span><span style="color:var(--text-muted);font-weight:600;">${picks.length}</span></div>
        <div class="sh-umv-track">${picks.map((m) => {
          const tag = m.status === "watching" ? "أشاهده الآن" : `قريبا • ${m.releaseDate}`;
          return `<button type="button" class="sh-umv-card" data-sh-umv-id="${esc(m.id)}">
            ${m.poster ? `<img src="${esc(m.poster)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />` : ""}
            <span class="sh-umv-meta"><strong dir="auto">${esc(m.title)}</strong><span>${esc(tag)}</span></span>
          </button>`;
        }).join("")}</div>`;
    }

    function shOpenQuickCompleteMovie(movie) {
      if (!movie) return;
      const idEl = document.getElementById("shQcmMovieId");
      const titleEl = document.getElementById("shQcmTitle");
      const rEl = document.getElementById("shQcmRating");
      const dEl = document.getElementById("shQcmDate");
      if (idEl) idEl.value = movie.id || "";
      if (titleEl) titleEl.textContent = `إكمال «${movie.title}»`;
      if (rEl) rEl.value = movie.personalRating || "";
      if (dEl) dEl.value = movie.watchedDate || new Date().toISOString().slice(0, 10);
      openModal("shQuickCompleteMovieModal");
    }

    function shRenderTimeline() {
      const body = document.getElementById("shTimelineBody");
      if (!body) return;
      let items = [];
      if (_shTlFilter === "all" || _shTlFilter === "series") {
        state.series.forEach((s) => {
          const y = parseInt(String(s.year || "").slice(0, 4)) || 0;
          if (y >= 1900) items.push({ kind: "series", id: s.id, title: s.title, year: y, label: "مسلسل" });
        });
      }
      if (_shTlFilter === "all" || _shTlFilter === "movies") {
        let mv = [];
        try { mv = (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) ? _mvState.movies : (JSON.parse(localStorage.getItem("shashati_movies_v1") || "[]") || []); } catch (_) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", _); }
        mv.forEach((m) => {
          const y = parseInt(String(m?.year || m?.releaseDate || "").slice(0, 4)) || 0;
          if (y >= 1900) items.push({ kind: "movie", id: m.id, title: m.title, year: y, label: "فيلم" });
        });
      }
      const byYear = {};
      items.forEach((it) => { (byYear[it.year] = byYear[it.year] || []).push(it); });
      const years = Object.keys(byYear).map(Number).sort((a, b) => b - a);
      if (!years.length) {
        body.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.8rem;">لا توجد أعمال بسنوات إصدار مسجلة بعد.</div>`;
        return;
      }
      body.innerHTML = years.map((y) => `<div class="sh-tl-year-grp">
        <div class="sh-tl-year-hdr"><span>${y}</span><span>${byYear[y].length} عمل</span></div>
        <div class="sh-tl-list">${byYear[y].map((it) =>
          `<button type="button" class="sh-tl-chip" data-tl-open-kind="${esc(it.kind)}" data-tl-open-id="${esc(it.id)}"><span dir="auto">${esc(it.title)}</span><i>${esc(it.label)}</i></button>`
        ).join("")}</div>
      </div>`).join("");
    }
    window.shOpenTimelineModal = function() { shRenderTimeline(); openModal("shTimelineModal"); };

    document.getElementById("shQcmSaveBtn")?.addEventListener("click", () => {
      const id = document.getElementById("shQcmMovieId")?.value;
      if (!id || typeof _mvState === "undefined") return;
      const m = _mvState.movies.find((x) => x.id === id);
      if (!m) return;
      const rVal = Number(document.getElementById("shQcmRating")?.value || 0);
      const dVal = document.getElementById("shQcmDate")?.value || new Date().toISOString().slice(0, 10);
      m.status = "completed";
      m.watchedDate = dVal;
      if (rVal > 0) m.personalRating = Math.min(10, rVal);
      if (typeof saveMoviesState === "function") saveMoviesState();
      if (typeof renderMoviesAll === "function") renderMoviesAll();
      closeModal("shQuickCompleteMovieModal");
      shRenderUnifiedMvStrip();
      showToast(`تم تسجيل «${m.title}» كمكتمل${rVal > 0 ? " بتقييم " + rVal : ""}`);
    });

    document.getElementById("fFranchise")?.addEventListener("input", (e) => {
      const id = document.getElementById("fId")?.value;
      const item = id ? state.series.find((x) => x.id === id) : null;
      if (item) { const _frNow = Date.now(); item.franchise = e.target.value.trim(); item.updatedAt = _frNow; item.sourceOrder = _frNow; saveState(false); }
    });

    document.addEventListener("click", (e) => {
      const umv = e.target.closest("[data-sh-umv-id]");
      if (umv) {
        const id = umv.dataset.shUmvId;
        if (typeof _mvState !== "undefined") {
          const m = _mvState.movies.find((x) => x.id === id);
          if (m && typeof openMovieEditModal === "function") {
            document.getElementById("navMoviesBtn")?.click();
            setTimeout(() => openMovieEditModal(m), 90);
          }
        }
        return;
      }
      const tlTab = e.target.closest("[data-tl-filter]");
      if (tlTab) {
        _shTlFilter = tlTab.dataset.tlFilter || "all";
        document.querySelectorAll("[data-tl-filter]").forEach((b) => b.classList.toggle("is-accent", b === tlTab));
        shRenderTimeline();
        return;
      }
      const tlOpen = e.target.closest("[data-tl-open-id]");
      if (tlOpen) {
        const kind = tlOpen.dataset.tlOpenKind, id = tlOpen.dataset.tlOpenId;
        closeModal("shTimelineModal");
        if (kind === "series" && typeof openEditModal === "function") openEditModal(id);
        else if (kind === "movie" && typeof _mvState !== "undefined") {
          const m = _mvState.movies.find((x) => x.id === id);
          if (m && typeof openMovieEditModal === "function") {
            document.getElementById("navMoviesBtn")?.click();
            setTimeout(() => openMovieEditModal(m), 90);
          }
        }
        return;
      }
      if (e.target.closest("#shOpenTimelineBtn")) {
        window.shOpenTimelineModal();
        return;
      }
    });

    // Include franchise in series search haystack & sync input in edit modal
    const _origHaystackP3 = _shSeriesHaystack;
    _shSeriesHaystack = function(item) {
      return `${_origHaystackP3(item)} ${item.franchise || ""}`;
    };
    const _origSyncP1ForP3 = shSyncPhase1Modal;
    shSyncPhase1Modal = function() {
      _origSyncP1ForP3();
      const id = document.getElementById("fId")?.value;
      const item = id ? state.series.find((x) => x.id === id) : null;
      const frEl = document.getElementById("fFranchise");
      if (frEl && document.activeElement !== frEl) frEl.value = item?.franchise || "";
    };
    const _origRenderAllP3 = renderAll;
    renderAll = function() {
      _origRenderAllP3();
      shRenderUnifiedMvStrip();
    };
    setTimeout(shRenderUnifiedMvStrip, 220);

    // === Phase 2 Controller (#11, #12, #13, #14, #15) ===
    const SH_SMART_VIEWS_KEY = "shashati_smart_views_v1";
    const SH_EP_CACHE_KEY = "shashati_ep_cache_v1";

    function _shLoadSmartViews() {
      try {
        const arr = JSON.parse(localStorage.getItem(SH_SMART_VIEWS_KEY) || "[]");
        return Array.isArray(arr) ? arr : [];
      } catch (_) { return []; }
    }
    function _shSaveSmartViews(arr) {
      try {
        const s = JSON.stringify(arr.slice(0, 8));
        if (typeof window.shSafeStorage === "function") window.shSafeStorage(SH_SMART_VIEWS_KEY, s);
        else localStorage.setItem(SH_SMART_VIEWS_KEY, s);
      } catch (_) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", _); }
    }
    function renderSmartViewsBar() {
      const bar = document.getElementById("shSmartViewsBar");
      if (!bar) return;
      const views = _shLoadSmartViews();
      const hasActive = Boolean(state.search.trim() || state.statusFilter !== "all" || state.platformFilter !== "ALL");
      const chips = views.map((v, i) =>
        `<button type="button" class="sh-sv-chip" data-sv-apply="${i}"><span>${esc(v.name)}</span><span class="sh-sv-del" data-sv-del="${i}" title="حذف">&times;</span></button>`
      ).join("");
      const saveBtn = hasActive ? `<button type="button" class="sh-sv-chip is-save" id="shSaveSmartViewBtn">+ حفظ الفلتر الحالي</button>` : "";
      const cmpBtn = state.series.length >= 2 ? `<button type="button" class="sh-sv-chip" id="shOpenCompareBtn">مقارنة مسلسلين</button>` : "";
      const tlBtn = `<button type="button" class="sh-sv-chip" id="shOpenTimelineBtn">الجدول الزمني</button>`;
      const anBtn = `<button type="button" class="sh-sv-chip" id="shOpenAnalyticsBtn">إحصائياتي</button>`;
      bar.innerHTML = chips + saveBtn + cmpBtn + tlBtn + anBtn;
    }

    // #14 Compare Two Series Modal
    function _shRenderCompare() {
      const selA = document.getElementById("shCmpSelA");
      const selB = document.getElementById("shCmpSelB");
      const body = document.getElementById("shCmpBody");
      if (!selA || !selB || !body) return;
      const a = state.series.find((x) => x.id === selA.value);
      const b = state.series.find((x) => x.id === selB.value);
      if (!a || !b) { body.innerHTML = ""; return; }
      const rA = Number(a.personalRating || a.rating || 0), rB = Number(b.personalRating || b.rating || 0);
      const card = (s, isWin) => {
        const stLbl = (STATUS_LABELS[s.status]?.label) || s.status;
        const eps = Number(s.totalEpisodes || 0);
        const rt = Math.max(15, Number(s.runtime || s.avgRuntime || 45));
        const hrs = eps ? ((eps * rt) / 60).toFixed(1) + " س" : "غير محدد";
        return `<div class="sh-cmp-card ${isWin ? "is-winner" : ""}">
          <strong style="font-size:0.88rem;color:var(--accent);" dir="auto">${esc(s.title)}</strong>
          <div class="sh-cmp-row"><span>الحالة</span><strong>${esc(stLbl)}</strong></div>
          <div class="sh-cmp-row"><span>التقييم</span><strong>${Number(s.personalRating || s.rating || 0).toFixed(1)} ★</strong></div>
          <div class="sh-cmp-row"><span>المنصة</span><strong>${esc(s.platform || "—")}</strong></div>
          <div class="sh-cmp-row"><span>السنة</span><strong>${esc(s.year || "—")}</strong></div>
          <div class="sh-cmp-row"><span>المواسم / الحلقات</span><strong>${Number(s.totalSeasons || s.season || 1)} / ${eps || "؟"}</strong></div>
          <div class="sh-cmp-row"><span>المدة التقديرية</span><strong>${esc(hrs)}</strong></div>
        </div>`;
      };
      body.innerHTML = card(a, rA > rB) + card(b, rB > rA);
    }
    window.shOpenCompareModal = function() {
      const selA = document.getElementById("shCmpSelA");
      const selB = document.getElementById("shCmpSelB");
      if (!selA || !selB || state.series.length < 2) { showToast("أضف مسلسلين على الأقل للمقارنة"); return; }
      const ordered = [...state.series].sort((x, y) => (x.status === "planned" ? 0 : 1) - (y.status === "planned" ? 0 : 1));
      const opts = ordered.map((s) => `<option value="${esc(s.id)}">${esc(s.title)}</option>`).join("");
      selA.innerHTML = opts; selB.innerHTML = opts;
      selA.value = ordered[0].id;
      selB.value = ordered[1].id;
      _shRenderCompare();
      openModal("shCompareModal");
    };
    document.getElementById("shCmpSelA")?.addEventListener("change", _shRenderCompare);
    document.getElementById("shCmpSelB")?.addEventListener("change", _shRenderCompare);

    // #15 Cached Episode Title Lookup & Hint
    window.shGetCachedEpisodeInfo = function(item, season, episode) {
      if (!item) return null;
      try {
        const cache = JSON.parse(localStorage.getItem(SH_EP_CACHE_KEY) || "{}");
        const list = cache[item.tvmazeId || item.id];
        if (!Array.isArray(list)) return null;
        return list.find((ep) => Number(ep.season) === Number(season) && Number(ep.number) === Number(episode)) || null;
      } catch (_) { return null; }
    };
    window.shCacheEpisodesForShow = function(showKey, episodes) {
      if (!showKey || !Array.isArray(episodes) || !episodes.length) return;
      try {
        const cache = JSON.parse(localStorage.getItem(SH_EP_CACHE_KEY) || "{}");
        cache[showKey] = episodes.slice(0, 180).map((e) => ({
          season: Number(e.season) || 1,
          number: Number(e.number) || 1,
          name: String(e.name || "").slice(0, 80),
          airdate: String(e.airdate || "").slice(0, 10)
        }));
        const keys = Object.keys(cache);
        if (keys.length > 25) delete cache[keys[0]];
        localStorage.setItem(SH_EP_CACHE_KEY, JSON.stringify(cache));
      } catch (_) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", _); }
    };
    function _shUpdateCachedEpHint() {
      const hint = document.getElementById("shEpCachedHint");
      if (!hint) return;
      const id = document.getElementById("fId")?.value;
      const item = id ? state.series.find((x) => x.id === id) : null;
      const s = Number(document.getElementById("fSeason")?.value) || 1;
      const e = Number(document.getElementById("fEpisode")?.value) || 1;
      const info = window.shGetCachedEpisodeInfo(item, s, e);
      if (info && (info.name || info.airdate)) {
        hint.textContent = `عنوان الحلقة محفوظ محليا: ${info.name || "بدون عنوان"}${info.airdate ? " • " + info.airdate : ""}`;
        hint.classList.add("show");
      } else {
        hint.classList.remove("show");
      }
    }

    // #12 Smart Recommendations from Top 3 Rated Titles
    window.shGetTopGenreHints = function() {
      const top = [...state.series]
        .filter((s) => (Number(s.personalRating || s.rating) || 0) >= 7.5)
        .sort((a, b) => (Number(b.personalRating || b.rating) || 0) - (Number(a.personalRating || a.rating) || 0))
        .slice(0, 5);
      const counts = {};
      for (const s of top) (s.genres || []).forEach((g) => { counts[g] = (counts[g] || 0) + 1; });
      return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]);
    };

    document.addEventListener("click", (e) => {
      const del = e.target.closest("[data-sv-del]");
      if (del) {
        e.stopPropagation();
        const idx = Number(del.dataset.svDel);
        const views = _shLoadSmartViews();
        views.splice(idx, 1);
        _shSaveSmartViews(views);
        renderSmartViewsBar();
        showToast("تم حذف الفلتر المحفوظ");
        return;
      }
      const ap = e.target.closest("[data-sv-apply]");
      if (ap) {
        const v = _shLoadSmartViews()[Number(ap.dataset.svApply)];
        if (!v) return;
        state.statusFilter = v.status || "all";
        state.platformFilter = v.platform || "ALL";
        state.search = v.search || "";
        state.sort = v.sort || state.sort;
        const si = document.getElementById("searchInput"); if (si) si.value = state.search;
        const ss = document.getElementById("sortSelect"); if (ss) ss.value = state.sort;
        renderAll();
        showToast(`تم تطبيق الفلتر «${v.name}»`);
        return;
      }
      if (e.target.closest("#shSaveSmartViewBtn")) {
        window.shPromptDialog("اكتب اسما قصيرا للفلتر المحفوظ:", "", { title: "حفظ فلتر سريع", placeholder: "مثال: دراما غير مكتملة", okText: "حفظ" }).then((name) => {
          if (!name || !name.trim()) return;
          const views = _shLoadSmartViews();
          views.unshift({
            name: name.trim().slice(0, 26),
            status: state.statusFilter,
            platform: state.platformFilter,
            search: state.search.trim(),
            sort: state.sort
          });
          _shSaveSmartViews(views);
          renderSmartViewsBar();
          showToast(`تم حفظ الفلتر «${name.trim()}»`);
        });
        return;
      }
      if (e.target.closest("#shOpenCompareBtn")) {
        window.shOpenCompareModal();
        return;
      }
    });

    const _origRenderAllP2 = renderAll;
    renderAll = function() {
      _origRenderAllP2();
      renderSmartViewsBar();
    };
    const _origSyncP1ForP2 = typeof shSyncPhase1Modal === "function" ? shSyncPhase1Modal : null;
    if (_origSyncP1ForP2) {
      shSyncPhase1Modal = function() {
        _origSyncP1ForP2();
        _shUpdateCachedEpHint();
      };
    }
    setTimeout(renderSmartViewsBar, 120);

    // === Phase 1 Controller (#1-#8) ===
    window.shHasUpcomingSeason = function(item) {
      if (!item) return false;
      const d = item.nextSeasonDate || item.nextEpisodeAirDate || "";
      if (!d || typeof d !== "string") return false;
      const today = new Date().toISOString().slice(0, 10);
      return d.slice(0, 10) >= today;
    };
    window.shCalcRemainingTime = function(item, curEpOverride) {
      if (!item) return "";
      const total = Number(item.totalEpisodes || 0);
      const cur = curEpOverride !== undefined ? Number(curEpOverride) : (Number(item.episode) || 0);
      if (total <= 0 || cur >= total) return "";
      const left = total - cur;
      const rt = Math.max(15, Number(item.runtime || item.avgRuntime || 45));
      const mins = left * rt;
      const h = Math.floor(mins / 60), m = mins % 60;
      return h > 0 ? `متبقي ≈ ${h} س${m ? " " + m + " د" : ""} (${left} ح)` : `متبقي ≈ ${m} د (${left} ح)`;
    };
    function _shEpKeyFromModal() {
      const s = Math.max(1, Number(document.getElementById("fSeason")?.value) || 1);
      const e = Math.max(1, Number(document.getElementById("fEpisode")?.value) || 1);
      return `S${s}E${e}`;
    }
    function _shSyncSubRateAvg() {
      const vals = ["fSrStory","fSrActing","fSrDir","fSrEnd"]
        .map((id) => parseFloat(document.getElementById(id)?.value || ""))
        .filter((n) => !isNaN(n) && n > 0);
      const el = document.getElementById("shSubRateAvg");
      if (el) el.textContent = vals.length ? `المتوسط ${(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1)}/10` : "—";
    }
    function shSyncPhase1Modal() {
      const id = document.getElementById("fId")?.value;
      const item = id ? state.series.find((x) => x.id === id) : null;
      const st = document.getElementById("fStatus")?.value || "planned";
      const prRow = document.getElementById("shPauseReasonRow");
      if (prRow) prRow.style.display = st === "paused" ? "flex" : "none";
      const prSel = document.getElementById("fPauseReason");
      if (prSel && item) prSel.value = item.pauseReason || "";

      const rwLbl = document.getElementById("shRewatchCountLbl");
      if (rwLbl) rwLbl.textContent = String(Number(item?.rewatchCount) || 0);

      const key = _shEpKeyFromModal();
      const noteLbl = document.getElementById("shEpNoteLbl");
      const noteInp = document.getElementById("fCurrentEpNote");
      if (noteLbl) noteLbl.textContent = `ملاحظة ${key}`;
      if (noteInp) {
        const notesMap = (item && item.episodeNotes && typeof item.episodeNotes === "object") ? item.episodeNotes : {};
        if (document.activeElement !== noteInp) noteInp.value = notesMap[key] || "";
      }

      const remEl = document.getElementById("shRemainingTimeBadge");
      if (remEl) {
        const curEp = Number(document.getElementById("fEpisode")?.value) || 0;
        const txt = item ? window.shCalcRemainingTime(item, curEp) : "";
        if (txt) { remEl.textContent = txt; remEl.style.display = "inline"; }
        else { remEl.style.display = "none"; }
      }

      if (item) {
        const sr = (item.subRatings && typeof item.subRatings === "object") ? item.subRatings : {};
        const map = { fSrStory: "story", fSrActing: "acting", fSrDir: "directing", fSrEnd: "ending" };
        for (const [elId, k] of Object.entries(map)) {
          const el = document.getElementById(elId);
          if (el && document.activeElement !== el) el.value = sr[k] ? sr[k] : "";
        }
      }
      _shSyncSubRateAvg();
    }

    // Bind Phase 1 controls
    document.addEventListener("click", (e) => {
      const binge = e.target.closest("[data-sh-binge]");
      if (binge) {
        const step = Number(binge.dataset.shBinge) || 1;
        const inp = document.getElementById("fEpisode");
        const stSel = document.getElementById("fStatus");
        if (!inp) return;
        const prevEp = Number(inp.value) || 0;
        const prevSt = stSel ? stSel.value : "watching";
        inp.value = Math.min(999, prevEp + step);
        if (stSel && (stSel.value === "planned" || stSel.value === "paused")) stSel.value = "watching";
        if (typeof syncHybridMeter === "function") syncHybridMeter();
        shSyncPhase1Modal();
        showToast(`تمت إضافة +${step} حلقات`, "تراجع", () => {
          inp.value = prevEp;
          if (stSel) stSel.value = prevSt;
          if (typeof syncHybridMeter === "function") syncHybridMeter();
          shSyncPhase1Modal();
        });
        return;
      }
      if (e.target.closest("#shNextSeasonBtn")) {
        const sInp = document.getElementById("fSeason");
        const eInp = document.getElementById("fEpisode");
        const stSel = document.getElementById("fStatus");
        if (!sInp || !eInp) return;
        const prevS = Number(sInp.value) || 1, prevE = Number(eInp.value) || 0;
        const prevSt = stSel ? stSel.value : "watching";
        sInp.value = Math.min(99, prevS + 1);
        eInp.value = 1;
        if (stSel && (stSel.value === "planned" || stSel.value === "paused")) stSel.value = "watching";
        const id = document.getElementById("fId")?.value;
        const item = id ? state.series.find((x) => x.id === id) : null;
        if (item && typeof pushHistory === "function") pushHistory(item, `إكمال الموسم ${prevS} وبدء الموسم ${prevS + 1}`);
        if (typeof syncHybridMeter === "function") syncHybridMeter();
        shSyncPhase1Modal();
        showToast(`انتقلت إلى الموسم ${prevS + 1} • الحلقة 1`, "تراجع", () => {
          sInp.value = prevS; eInp.value = prevE;
          if (stSel) stSel.value = prevSt;
          if (typeof syncHybridMeter === "function") syncHybridMeter();
          shSyncPhase1Modal();
        });
        return;
      }
      if (e.target.closest("#shRewatchIncBtn") || e.target.closest("#shRewatchDecBtn")) {
        const id = document.getElementById("fId")?.value;
        const item = id ? state.series.find((x) => x.id === id) : null;
        if (!item) { showToast("احفظ المسلسل أولا لتسجيل إعادة المشاهدة"); return; }
        const isInc = Boolean(e.target.closest("#shRewatchIncBtn"));
        const cur = Number(item.rewatchCount) || 0;
        item.rewatchCount = isInc ? cur + 1 : Math.max(0, cur - 1);
        item.rewatchDates = Array.isArray(item.rewatchDates) ? item.rewatchDates : [];
        if (isInc) {
          item.rewatchDates.push(new Date().toISOString().slice(0, 10));
          if (typeof pushHistory === "function") pushHistory(item, `إعادة مشاهدة #${item.rewatchCount}`);
        }
        const _rwNow = Date.now();
        item.updatedAt = _rwNow;
        item.sourceOrder = _rwNow;
        saveState(false);
        shSyncPhase1Modal();
        showToast(isInc ? `سُجّلت إعادة المشاهدة رقم ${item.rewatchCount}` : `تم تحديث عداد الإعادة إلى ${item.rewatchCount}`);
        return;
      }
    });

    document.getElementById("fPauseReason")?.addEventListener("change", (e) => {
      const id = document.getElementById("fId")?.value;
      const item = id ? state.series.find((x) => x.id === id) : null;
      if (item) { const _prNow = Date.now(); item.pauseReason = e.target.value; item.updatedAt = _prNow; item.sourceOrder = _prNow; saveState(false); }
    });
    document.getElementById("fCurrentEpNote")?.addEventListener("input", (e) => {
      const id = document.getElementById("fId")?.value;
      const item = id ? state.series.find((x) => x.id === id) : null;
      if (!item) return;
      const key = _shEpKeyFromModal();
      item.episodeNotes = (item.episodeNotes && typeof item.episodeNotes === "object") ? item.episodeNotes : {};
      const val = e.target.value.trim();
      const _enNow = Date.now();
      if (val) item.episodeNotes[key] = val; else delete item.episodeNotes[key];
      item.updatedAt = _enNow;
      item.sourceOrder = _enNow;
      saveState(false);
    });
    ["fSrStory","fSrActing","fSrDir","fSrEnd"].forEach((elId) => {
      document.getElementById(elId)?.addEventListener("input", _shSyncSubRateAvg);
    });
    // subRatings & pauseReason now persisted atomically inside the primary #seriesForm submit handler

    // Hook Phase 1 sync into syncHybridMeter and openEditModal
    const _origSyncHybridP1 = typeof syncHybridMeter === "function" ? syncHybridMeter : null;
    if (_origSyncHybridP1) {
      syncHybridMeter = function() {
        _origSyncHybridP1();
        shSyncPhase1Modal();
      };
    }
    const _origOpenEditP1 = typeof openEditModal === "function" ? openEditModal : null;
    if (_origOpenEditP1) {
      openEditModal = function(id) {
        _origOpenEditP1(id);
        setTimeout(shSyncPhase1Modal, 30);
      };
    }

    // === v1.31.0: Settings Live Preview Updater ===
    function shSyncSettingsLivePreview() {
      const nameEl = document.getElementById("shLpThemeName");
      const metaEl = document.getElementById("shLpMeta");
      const verEl = document.getElementById("shLpVerPill");
      if (!nameEl || !metaEl) return;
      if (verEl && typeof APP_VERSION !== "undefined") verEl.textContent = "v" + APP_VERSION;
      const thBtn = document.querySelector(`[data-theme-pick="${prefs.theme}"]`) || document.querySelector(".theme-card.active");
      let themeName = "الكهرمان الليلي";
      if (thBtn) {
        const strong = thBtn.querySelector("strong, .theme-name, .t-name");
        themeName = (strong ? strong.textContent : thBtn.textContent || "").trim().split("\n")[0].trim() || themeName;
      }
      const layoutLabel = prefs.layout === "studio" ? "الاستوديو الجانبي" : prefs.layout === "lite" ? "الوضع الخفيف" : "النمط الكلاسيكي";
      const fontLabel = (prefs.font || "cairo").toUpperCase();
      const useHindi = prefs.numerals === "arabic" || prefs.numerals === "hindi";
      const epTxt = useHindi ? "الحلقة ٥ من ٨" : "الحلقة 5 من 8";
      nameEl.textContent = themeName;
      metaEl.textContent = `${layoutLabel} • ${fontLabel} • ${epTxt}`;
    }
    const _origOpenSettingsLp = document.getElementById("openSettingsBtn");
    _origOpenSettingsLp?.addEventListener("click", () => setTimeout(shSyncSettingsLivePreview, 40));
    document.getElementById("settingsModal")?.addEventListener("click", () => setTimeout(shSyncSettingsLivePreview, 30));
    document.getElementById("settingsModal")?.addEventListener("change", () => setTimeout(shSyncSettingsLivePreview, 30));
    setTimeout(shSyncSettingsLivePreview, 250);

    // Hide Settings Live Preview strip when outside Appearance tab
    function _shSyncLpVisibility() {
      const split = document.querySelector("#settingsModal .settings-split");
      const activeTab = document.querySelector("#settingsModal .s-tab.active")?.dataset?.stab || "appearance";
      if (split) split.classList.toggle("sh-hide-lp", activeTab !== "appearance");
    }
    document.querySelectorAll("#settingsModal .s-tab").forEach((b) => {
      b.addEventListener("click", () => setTimeout(_shSyncLpVisibility, 10));
    });
    document.getElementById("openSettingsBtn")?.addEventListener("click", () => setTimeout(_shSyncLpVisibility, 20));


    function _parseChangelogEntry(rawText, fallbackVer) {
      const str = String(rawText ?? "").trim();
      const verMatch = str.match(/\((v\d+\.\d+\.\d+)\)/);
      const ver = verMatch ? verMatch[1] : (fallbackVer || "");
      const colonIdx = str.indexOf(":");
      let title = str;
      let body = "";
      if (colonIdx > -1) {
        title = str.slice(0, colonIdx).replace(/\s*\(v\d+\.\d+\.\d+\)\s*/g, " ").trim();
        body = str.slice(colonIdx + 1).trim();
      } else {
        title = str.replace(/\s*\(v\d+\.\d+\.\d+\)\s*/g, " ").trim();
      }
      const parts = [];
      if (body) {
        const re = /\((\d+)\)\s*([\s\S]*?)(?=(?:[,،]\s*\(\d+\)\s*)|$)/g;
        let m;
        while ((m = re.exec(body)) !== null) {
          const seg = m[2].replace(/[,،.\s]+$/, "").trim();
          if (seg) parts.push(seg);
        }
      }
      return { ver, title: title || ("الإصدار " + ver), body, parts };
    }

    function _inferChangelogTag(text) {
      const t = String(text || "");
      if (/أمان|الأمني|تشفير|CSP|PIN|PBKDF2|تنظيف/.test(t)) return { label: "أمان", cls: "sec" };
      if (/مزامنة|Gist|smartMerge|دمج|نسخة/.test(t)) return { label: "مزامنة", cls: "sync" };
      if (/أداء|ذاكرة|تخزين|debounce|blur|ضبابية/.test(t)) return { label: "أداء", cls: "perf" };
      if (/واجهة|تصميم|سطح المكتب|هاتف|وضع|أيقونة|ألوان|تباين|إتاحة/.test(t)) return { label: "واجهة", cls: "ui" };
      return { label: "تحديث", cls: "" };
    }

    function populateChangelogModal() {
      const vp = document.getElementById("changelogVerPill");
      const dt = document.getElementById("changelogDateText");
      const list = document.getElementById("changelogList");
      const sv = document.getElementById("settingsAppVer");
      if (vp) vp.textContent = "v" + APP_VERSION;
      if (sv) sv.textContent = "v" + APP_VERSION;
      if (dt) dt.textContent = APP_RELEASE_DATE;
      if (!list) return;

      const entries = Array.isArray(APP_CHANGELOG) ? APP_CHANGELOG : [];
      if (!entries.length) {
        list.innerHTML = `<div class="changelog-empty">لا توجد تغييرات مسجلة بعد.</div>`;
        return;
      }

      const latest = _parseChangelogEntry(entries[0], "v" + APP_VERSION);
      const latestItemsHtml = latest.parts.length
        ? latest.parts.map((seg) => {
            const cIdx = seg.indexOf(":");
            const lead = cIdx > 0 && cIdx < 36 ? seg.slice(0, cIdx).trim() : "";
            const rest = lead ? seg.slice(cIdx + 1).trim() : seg;
            const tag = _inferChangelogTag(lead || seg);
            return `<li class="cl-hero-item"><span class="cl-cat-tag ${tag.cls}">${esc(tag.label)}</span><span class="cl-hero-text">${lead ? `<strong>${esc(lead)}:</strong> ` : ""}${esc(rest)}</span></li>`;
          }).join("")
        : `<li class="cl-hero-item"><span class="cl-hero-text">${esc(latest.body || latest.title)}</span></li>`;

      const heroHtml = `
        <section class="cl-hero-card" aria-label="أحدث التغييرات">
          <div class="cl-hero-head">
            <span class="cl-hero-badge">الأحدث</span>
            <h3 class="cl-hero-title">${esc(latest.title)}</h3>
          </div>
          <ul class="cl-hero-list">${latestItemsHtml}</ul>
        </section>
      `;

      const archive = entries.slice(1).map((raw, i) => _parseChangelogEntry(raw, "")).filter((e) => e.title || e.body);
      const archiveHtml = archive.length ? `
        <div class="cl-archive-section">
          <div class="cl-archive-label">الإصدارات السابقة (${archive.length}) — اضغط لفتح التفاصيل</div>
          <div class="cl-search-wrap"><input type="search" id="clArchiveSearchInput" class="cl-search-input" placeholder="ابحث داخل الإصدارات السابقة (مثال: Gist أو أمان أو ستوديو)..." aria-label="بحث في أرشيف الإصدارات" /></div>
          <div class="cl-archive-list">
            ${archive.map((item, idx) => {
              const panelId = `clArchPanel_${idx}`;
              const bodyContent = item.parts.length
                ? `<ul class="cl-arch-bullets">${item.parts.map((seg) => `<li>${esc(seg)}</li>`).join("")}</ul>`
                : `<p class="cl-arch-text">${esc(item.body || item.title)}</p>`;
              return `
                <div class="cl-acc-item" data-cl-acc="${idx}">
                  <button type="button" class="cl-acc-head" aria-expanded="false" aria-controls="${panelId}">
                    <span class="cl-acc-meta">
                      ${item.ver ? `<span class="changelog-ver-pill cl-ver-muted" dir="ltr">${esc(item.ver)}</span>` : ""}
                      <span class="cl-acc-title">${esc(item.title)}</span>
                    </span>
                    <span class="cl-acc-chevron" aria-hidden="true">عرض</span>
                  </button>
                  <div class="cl-acc-panel" id="${panelId}" hidden>${bodyContent}</div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      ` : "";

      list.innerHTML = heroHtml + archiveHtml;
      list.querySelectorAll(".cl-acc-head").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.closest(".cl-acc-item");
          const panel = item?.querySelector(".cl-acc-panel");
          const chev = btn.querySelector(".cl-acc-chevron");
          if (!panel) return;
          const willOpen = panel.hasAttribute("hidden");
          if (willOpen) {
            panel.removeAttribute("hidden");
            btn.setAttribute("aria-expanded", "true");
            item.classList.add("is-open");
            if (chev) chev.textContent = "إخفاء";
          } else {
            panel.setAttribute("hidden", "");
            btn.setAttribute("aria-expanded", "false");
            item.classList.remove("is-open");
            if (chev) chev.textContent = "عرض";
          }
        });
      });
      const sInp = document.getElementById("clArchiveSearchInput");
      if (sInp) {
        sInp.addEventListener("input", () => {
          const q = sInp.value.trim().toLowerCase();
          list.querySelectorAll(".cl-acc-item").forEach((item) => {
            const txt = (item.textContent || "").toLowerCase();
            const match = !q || txt.includes(q);
            item.style.display = match ? "" : "none";
            const p = item.querySelector(".cl-acc-panel");
            const b = item.querySelector(".cl-acc-head");
            const c = item.querySelector(".cl-acc-chevron");
            if (q && match) {
              if (p) p.removeAttribute("hidden");
              if (b) b.setAttribute("aria-expanded", "true");
              item.classList.add("is-open");
              if (c) c.textContent = "إخفاء";
            } else if (!q) {
              if (p) p.setAttribute("hidden", "");
              if (b) b.setAttribute("aria-expanded", "false");
              item.classList.remove("is-open");
              if (c) c.textContent = "عرض";
            }
          });
        });
      }
    }

    function markVersionSeen() {
      try { localStorage.setItem(VERSION_KEY, APP_VERSION); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      document.getElementById("updateBanner")?.classList.remove("show");
    }

    function checkAppVersionBanner() {
      populateChangelogModal();
      let seen = "";
      try { seen = localStorage.getItem(VERSION_KEY) || ""; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageRead", e); }
      if (seen !== APP_VERSION) {
        const title = document.getElementById("updateBannerTitle");
        const sub = document.getElementById("updateBannerSub");
        if (title) title.textContent = `تم تحديث شاشتي إلى الإصدار v${APP_VERSION}`;
        if (sub) sub.textContent = seen ? `ترقية من v${seen} إلى v${APP_VERSION}` : "تعرّف على أبرز التحسينات والإضافات الجديدة.";
        setTimeout(() => {
          document.getElementById("updateBanner")?.classList.add("show");
        }, 900);
      }
    }

    document.getElementById("updateBannerDismissBtn")?.addEventListener("click", markVersionSeen);
    document.getElementById("updateBannerViewBtn")?.addEventListener("click", () => {
      markVersionSeen();
      openModal("changelogModal");
    });
    document.getElementById("changelogGotItBtn")?.addEventListener("click", () => {
      markVersionSeen();
      closeModal("changelogModal");
    });
    document.getElementById("openChangelogBtn")?.addEventListener("click", () => {
      populateChangelogModal();
      openModal("changelogModal");
    });


    // === Topbar Mini Gist Sync Indicator Controller ===
    function setTopbarGistState(stateName, labelText) {
      const dot = document.getElementById("topbarGistDot");
      const lbl = document.getElementById("topbarGistLabel");
      const btn = document.getElementById("topbarGistSyncBtn");
      if (!dot) return;
      dot.className = "gist-status-dot" + (stateName ? " " + stateName : "");
      if (lbl && labelText) lbl.textContent = labelText;
      if (btn) btn.title = labelText || "المزامنة السحابية";
    }
    const _origUpdateGistUiV101 = updateGistUi;
    updateGistUi = function(msg = "", isError = false) {
      _origUpdateGistUiV101(msg, isError);
      if (gistBusy) setTopbarGistState("syncing", "جاري...");
      else if (isError) setTopbarGistState("err", "خطأ");
      else if (prefs.gistToken && prefs.gistId) setTopbarGistState("ok", "متزامن");
      else if (prefs.gistToken) setTopbarGistState("syncing", "جاهز");
      else setTopbarGistState("", "سحابة");
    };
    document.getElementById("topbarGistSyncBtn")?.addEventListener("click", () => {
      if (!prefs.gistToken) {
        openModal("settingsModal");
        document.querySelector('.s-tab[data-stab="cloud"]')?.click();
        showToast("أدخل رمز GitHub Token لتفعيل المزامنة السحابية");
        return;
      }
      setTopbarGistState("syncing", "جاري...");
      syncWithGist(false);
    });


    // === Release v1.3.0 JS ===
    const DELETED_KEY = "shashati_deleted_v1";
    window.__smartFilter = "all";

    function recordDeletionTombstone(title) {
      const k = String(title || "").toLowerCase().trim();
      if (!k) return;
      try {
        const m = JSON.parse(localStorage.getItem(DELETED_KEY) || "{}") || {};
        m[k] = Date.now();
        localStorage.setItem(DELETED_KEY, JSON.stringify(m));
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
    }
    function clearDeletionTombstone(title) {
      const k = String(title || "").toLowerCase().trim();
      if (!k) return;
      try {
        const m = JSON.parse(localStorage.getItem(DELETED_KEY) || "{}") || {};
        delete m[k];
        localStorage.setItem(DELETED_KEY, JSON.stringify(m));
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
    }

    function getAvailableNewEps(item) {
      if (!item || !item.seasonEpCounts) return 0;
      const maxEp = Number(item.seasonEpCounts[String(item.season || 1)]) || 0;
      const curEp = Number(item.episode) || 0;
      return maxEp > curEp ? (maxEp - curEp) : 0;
    }

    function getPlatformWatchUrl(item) {
      const q = encodeURIComponent(item.title || "");
      const p = item.platform || "";
      if (p === "Netflix") return `https://www.netflix.com/search?q=${q}`;
      if (p === "Apple TV+") return `https://tv.apple.com/search?term=${q}`;
      if (p === "Prime Video") return `https://www.amazon.com/s?k=${q}&i=instant-video`;
      if (p === "Disney+") return `https://www.disneyplus.com/search?q=${q}`;
      if (p === "HBO Max") return `https://www.max.com/search?q=${q}`;
      if (p === "Hulu") return `https://www.hulu.com/search?q=${q}`;
      if (p === "Paramount+") return `https://www.paramountplus.com/search/?q=${q}`;
      if (p === "Peacock") return `https://www.peacocktv.com/search/${q}`;
      if (p === "Crunchyroll") return `https://www.crunchyroll.com/search?q=${q}`;
      return "";
    }

    // Smart Lists click handlers
    document.getElementById("smartListsBar")?.addEventListener("click", (e) => {
      const pill = e.target.closest(".smart-pill");
      if (!pill) return;
      window.__smartFilter = pill.dataset.smart || "all";
      document.querySelectorAll(".smart-pill").forEach((b) => b.classList.toggle("active", b === pill));
      state.visibleCount = 24;
      if (typeof transitionStage === "function") transitionStage(renderGrid);
      else renderGrid();
    });

    // Hybrid B: Watch links & Real TVmaze season episodes fetch
    const _origOpenEditV110 = openEditModal;
    openEditModal = function(id) {
      _origOpenEditV110(id);
      const item = id ? state.series.find((s) => s.id === id) : null;
      const wb = document.getElementById("hybridWatchBtn");
      const cwb = document.getElementById("hybridCustomWatchBtn");
      if (wb) {
        const u = item ? getPlatformWatchUrl(item) : "";
        if (u) {
          wb.href = u;
          wb.textContent = `فتح في ${item.platform} ↗`;
          wb.style.display = "inline-flex";
        } else wb.style.display = "none";
      }
      if (cwb) {
        if (item && prefs.customWatchUrl && prefs.customWatchUrl.includes("{title}")) {
          const safeWatch = shSafeNavUrl(prefs.customWatchUrl.replace("{title}", encodeURIComponent(item.title)));
          if (safeWatch) {
            cwb.href = safeWatch;
            cwb.style.display = "inline-flex";
          } else cwb.style.display = "none";
        } else cwb.style.display = "none";
      }
    };

    document.getElementById("hFetchSeasonEpsBtn")?.addEventListener("click", async () => {
      const id = document.getElementById("fId").value;
      const item = state.series.find((s) => s.id === id);
      if (!item) return;
      const sNum = Math.max(1, Number(document.getElementById("hSeasonToolSelect")?.value) || 1);
      showToast("جاري جلب حلقات الموسم من TVmaze...");
      try {
        const res = await fetchWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(item.title)}&embed=episodes`, 12000);
        if (!res.ok) throw new Error("http");
        const data = await res.json();
        const eps = (data._embedded && Array.isArray(data._embedded.episodes)) ? data._embedded.episodes : [];
        if (!eps.length) { showToast("لم تُوجد حلقات مسجلة لهذا المسلسل"); return; }
        const maxSeason = eps.reduce((m, ep) => Math.max(m, Number(ep.season) || 1), 1);
        item.totalSeasons = maxSeason;
        item.seasonEpCounts = item.seasonEpCounts && typeof item.seasonEpCounts === "object" ? item.seasonEpCounts : {};
        const seasonCounts = {};
        eps.forEach((ep) => {
          const sk = String(ep.season || 1);
          seasonCounts[sk] = (seasonCounts[sk] || 0) + 1;
        });
        Object.assign(item.seasonEpCounts, seasonCounts);
        const sEps = eps.filter((ep) => Number(ep.season) === sNum);
        const count = sEps.length || seasonCounts[String(sNum)] || 10;
        const cntEl = document.getElementById("hSeasonEpCount");
        if (cntEl) cntEl.value = count;
        saveState(false);
        renderAll();
        if (typeof renderSeasonChecklist === "function") renderSeasonChecklist(item);
        showToast(`تم جلب ${count} حلقة للموسم ${sNum} (إجمالي المواسم: ${maxSeason})`);
      } catch (e) {
        showToast("تعذر جلب الحلقات من TVmaze");
      }
    });

    // Wrapped / Year-in-Review Analytics
    function renderWrappedModal() {
      const body = document.getElementById("wrappedBody");
      if (!body) return;
      const total = state.series.length;
      const completed = state.series.filter((s) => s.status === "completed").length;
      const watching = state.series.filter((s) => s.status === "watching").length;
      let totalEps = 0;
      const platMap = {};
      const personalRated = [];
      const publicRated = [];
      state.series.forEach((s) => {
        const checked = s.watchedEpisodes ? Object.keys(s.watchedEpisodes).length : 0;
        const fallback = s.status === "completed" ? ((Number(s.season) || 1) * Math.max(8, Number(s.episode) || 8)) : (Number(s.episode) || 0);
        totalEps += Math.max(checked, fallback);
        const p = s.platform || "Other";
        platMap[p] = (platMap[p] || 0) + 1;
        if (Number(s.personalRating) > 0) personalRated.push(Number(s.personalRating));
        if (Number(s.rating) > 0) publicRated.push(Number(s.rating));
      });
      const estHours = Math.round((totalEps * 45) / 60);
      const avgPersonal = personalRated.length ? (personalRated.reduce((a, b) => a + b, 0) / personalRated.length).toFixed(1) : "—";
      const avgPublic = publicRated.length ? (publicRated.reduce((a, b) => a + b, 0) / publicRated.length).toFixed(1) : "—";
      const topPlats = Object.entries(platMap).sort((a, b) => b[1] - a[1]).slice(0, 6);
      const maxPlat = topPlats.length ? topPlats[0][1] : 1;
      const topPersonalShows = [...state.series].filter((s) => Number(s.personalRating) > 0).sort((a, b) => b.personalRating - a.personalRating).slice(0, 5);

      let histArr = [];
      try { histArr = JSON.parse(localStorage.getItem("shashati_history_v1") || "[]") || []; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      const monthCounts = {};
      histArr.forEach((h) => {
        if (!h || !h.at) return;
        const mk = String(h.at).slice(0, 7);
        monthCounts[mk] = (monthCounts[mk] || 0) + 1;
      });
      const months = Object.entries(monthCounts).sort((a, b) => a[0].localeCompare(b[0])).slice(-6);
      const maxM = months.length ? Math.max(...months.map((m) => m[1])) : 1;

      body.innerHTML = `
        <div class="wrapped-kpi-grid">
          <div class="wrapped-kpi"><strong>${estHours.toLocaleString("en-US")}</strong><span>ساعة مشاهدة مقدّرة</span></div>
          <div class="wrapped-kpi"><strong>${totalEps.toLocaleString("en-US")}</strong><span>حلقة مشاهَدة</span></div>
          <div class="wrapped-kpi"><strong>${completed}</strong><span>مسلسل مكتمل (من ${total})</span></div>
          <div class="wrapped-kpi"><strong>${watching}</strong><span>تتابعه حاليا</span></div>
        </div>
        <div class="wrapped-section">
          <h4>مقارنة متوسط التقييمات</h4>
          <div class="w-bar-row"><span class="w-bar-label">تقييمك الشخصي</span><div class="w-bar-track"><div class="w-bar-fill" style="width:${avgPersonal !== "—" ? (Number(avgPersonal)*10) : 0}%; background:#f4c150;"></div></div><span class="w-bar-val">${avgPersonal}</span></div>
          <div class="w-bar-row"><span class="w-bar-label">تقييم IMDb العام</span><div class="w-bar-track"><div class="w-bar-fill" style="width:${avgPublic !== "—" ? (Number(avgPublic)*10) : 0}%;"></div></div><span class="w-bar-val">${avgPublic}</span></div>
        </div>
        <div class="wrapped-section">
          <h4>أكثر المنصات حضورًا في مكتبتك</h4>
          ${topPlats.map(([p, c]) => `<div class="w-bar-row"><span class="w-bar-label" dir="ltr">${esc(p)}</span><div class="w-bar-track"><div class="w-bar-fill" style="width:${Math.round((c/maxPlat)*100)}%;"></div></div><span class="w-bar-val">${c}</span></div>`).join("")}
        </div>
        ${months.length ? `<div class="wrapped-section"><h4>نشاطك الشهري (من سجل المشاهدة)</h4>
          ${months.map(([m, c]) => `<div class="w-bar-row"><span class="w-bar-label" dir="ltr">${esc(m)}</span><div class="w-bar-track"><div class="w-bar-fill" style="width:${Math.round((c/maxM)*100)}%; background:#6bbf7b;"></div></div><span class="w-bar-val">${c}</span></div>`).join("")}
        </div>` : ""}
        ${topPersonalShows.length ? `<div class="wrapped-section"><h4>أعلى 5 مسلسلات في تقييمك الشخصي</h4>
          ${topPersonalShows.map((s) => `<div class="w-bar-row"><span class="w-bar-label" style="width:160px;" dir="ltr">${esc(s.title)}</span><div class="w-bar-track"><div class="w-bar-fill" style="width:${Math.min(100, Number(s.personalRating)*10)}%; background:#f4c150;"></div></div><span class="w-bar-val">★${Number(s.personalRating).toFixed(1)}</span></div>`).join("")}
        </div>` : ""}
      `;
    }
    document.getElementById("openWrappedBtn")?.addEventListener("click", () => {
      renderWrappedModal();
      openModal("wrappedModal");
    });

    // Smart Watchlist Picker
    function populatePickerPlatforms() {
      const sel = document.getElementById("pickerPlatSelect");
      if (!sel) return;
      const plats = Array.from(new Set(state.series.filter((s) => s.status === "planned").map((s) => s.platform || "Other"))).sort();
      sel.innerHTML = `<option value="ALL">كل المنصات</option>` + plats.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join("");
    }
    function spinWatchlistPicker() {
      const wrap = document.getElementById("pickerResultWrap");
      if (!wrap) return;
      const plat = document.getElementById("pickerPlatSelect")?.value || "ALL";
      const minR = Number(document.getElementById("pickerMinRating")?.value) || 0;
      const pool = state.series.filter((s) => s.status === "planned" && (plat === "ALL" || s.platform === plat) && ((Number(s.rating) || 0) >= minR));
      if (!pool.length) {
        wrap.innerHTML = `<div class="empty-state" style="margin-top:12px;">لا توجد مسلسلات في قائمة الانتظار مطابقة لهذا الفلتر.</div>`;
        return;
      }
      const pick = pool[Math.floor(Math.random() * pool.length)];
      wrap.innerHTML = `
        <div class="picker-result-card">
          <div class="picker-poster">${posterHtml(pick, false, true)}</div>
          <div style="flex:1; min-width:0;">
            <div style="font-size:1.15rem; font-weight:900; color:var(--text-main);" dir="ltr">${esc(pick.title)}</div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin:6px 0;">
              ${pick.platform ? `<span class="badge badge-ltr">${esc(pick.platform)}</span>` : ""}
              ${pick.rating ? `<span class="badge badge-amber">★ ${Number(pick.rating).toFixed(1)}</span>` : ""}
              ${pick.year ? `<span class="badge badge-ltr">${esc(pick.year)}</span>` : ""}
            </div>
            ${pick.summary ? `<p style="font-size:0.8rem; color:var(--text-muted); line-height:1.5; margin:6px 0 12px;">${esc(pick.summary.slice(0, 220))}${pick.summary.length > 220 ? "..." : ""}</p>` : ""}
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="pickerStartBtn" data-pick-id="${esc(pick.id)}">بدء المشاهدة الآن</button>
              <button type="button" class="btn btn-sm" id="pickerDetailsBtn" data-pick-id="${esc(pick.id)}">التفاصيل</button>
            </div>
          </div>
        </div>`;
      document.getElementById("pickerStartBtn")?.addEventListener("click", () => {
        const _pkNow = Date.now();
        pick.status = "watching";
        pick.sourceOrder = _pkNow;
        pick.updatedAt = _pkNow;
        pushHistory(pick, "بدء المشاهدة من المُختار الذكي");
        saveState(); closeModal("pickerModal"); renderAll();
        showToast(`بدأ الآن: ${pick.title}`);
      });
      document.getElementById("pickerDetailsBtn")?.addEventListener("click", () => {
        closeModal("pickerModal");
        openEditModal(pick.id);
      });
    }
    document.getElementById("openPickerBtn")?.addEventListener("click", () => {
      populatePickerPlatforms();
      openModal("pickerModal");
      spinWatchlistPicker();
    });
    document.getElementById("pickerSpinBtn")?.addEventListener("click", spinWatchlistPicker);

    // Custom Watch URL Settings
    document.getElementById("customWatchSaveBtn")?.addEventListener("click", () => {
      const rawUrl = (document.getElementById("customWatchUrlInput")?.value || "").trim();
      if (rawUrl && !shSafeNavUrl(rawUrl.replace("{title}", "test"))) {
        showToast("أدخل رابطا يبدأ بـ https:// أو http:// فقط");
        return;
      }
      prefs.customWatchUrl = rawUrl;
      savePrefs();
      showToast(prefs.customWatchUrl ? "تم حفظ رابط البحث المخصص" : "تم مسح الرابط");
    });
    document.getElementById("customWatchClearBtn")?.addEventListener("click", () => {
      prefs.customWatchUrl = "";
      const el = document.getElementById("customWatchUrlInput");
      if (el) el.value = "";
      savePrefs();
      showToast("تمت إزالة الرابط المخصص");
    });
    document.getElementById("openSettingsBtn")?.addEventListener("click", () => {
      const el = document.getElementById("customWatchUrlInput");
      if (el) el.value = prefs.customWatchUrl || "";
    });

    // Keyboard shortcut W for Wrapped
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea, select")) return;
      if (e.key === "w" || e.key === "W") {
        renderWrappedModal();
        openModal("wrappedModal");
      }
    });


    // === Rich Per-Platform Discover Loader (v1.3.0) ===
    const PLATFORM_DISCOVER_SEEDS = {
      "Netflix": [
        "Stranger Things", "Squid Game", "Black Mirror", "Wednesday", "The Witcher",
        "Ozark", "Dark", "Mindhunter", "Arcane", "Beef", "The Crown", "Bridgerton",
        "Adolescence", "The Diplomat", "One Piece", "3 Body Problem"
      ],
      "Apple TV+": [
        "Severance", "Slow Horses", "Silo", "Ted Lasso", "Foundation",
        "For All Mankind", "Pachinko", "Shrinking", "The Morning Show", "Presumed Innocent",
        "Dark Matter", "Bad Sisters", "Hijack", "The Studio"
      ],
      "Prime Video": [
        "The Boys", "Fallout", "Reacher", "Invincible", "Fleabag",
        "The Marvelous Mrs. Maisel", "Jack Ryan", "Gen V", "The Terminal List",
        "The Rings of Power", "Mr. & Mrs. Smith", "Bosch"
      ],
      "HBO Max": [
        "The Last of Us", "House of the Dragon", "Succession", "The White Lotus",
        "The Penguin", "True Detective", "Chernobyl", "Barry", "Hacks",
        "The Wire", "The Sopranos", "Euphoria", "Peacemaker", "Dune: Prophecy"
      ],
      "Disney+": [
        "Andor", "The Bear", "Shogun", "The Mandalorian", "Loki",
        "WandaVision", "Daredevil: Born Again", "Only Murders in the Building",
        "Agatha All Along", "Ahsoka", "X-Men '97"
      ],
      "Hulu": [
        "The Handmaid's Tale", "Only Murders in the Building", "The Bear",
        "Shogun", "Fargo", "Reservation Dogs", "Paradise", "Dopesick",
        "The Great", "Atlanta", "Under the Banner of Heaven"
      ],
      "Paramount+": [
        "Yellowjackets", "Tulsa King", "Lioness", "1923", "1883",
        "Star Trek: Strange New Worlds", "Evil", "Mayor of Kingstown",
        "Landman", "Dexter: Original Sin", "The Agency"
      ],
      "Peacock": [
        "Poker Face", "The Day of the Jackal", "Twisted Metal", "Based on a True Story",
        "Ted", "Dr. Death", "Mrs. Davis", "Bel-Air", "Apples Never Fall"
      ],
      "AMC+": [
        "Better Call Saul", "Interview with the Vampire", "Mad Men",
        "The Walking Dead: Daryl Dixon", "Dark Winds", "Breaking Bad",
        "Halt and Catch Fire", "Silo"
      ]
    };
    const loadedDiscoverPlatforms = new Set();
    let platformLoadingBusy = false;

    async function loadPlatformCatalog(plat) {
      if (!plat || plat === "ALL" || plat === "Crunchyroll") return;
      if (loadedDiscoverPlatforms.has(plat) || platformLoadingBusy) return;
      const seeds = PLATFORM_DISCOVER_SEEDS[plat];
      if (!seeds || !seeds.length) return;
      platformLoadingBusy = true;
      discoverState.loading = true;
      renderDiscoverSkeletons();
      try {
        const fetched = await Promise.allSettled(
          seeds.map((title) =>
            fetchWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(title)}`, 9000)
              .then((r) => (r.ok ? r.json() : null))
          )
        );
        const existingMap = new Map(discoverState.items.map((x) => [x.tvmazeId, x]));
        fetched.forEach((res) => {
          if (res.status !== "fulfilled" || !res.value || !res.value.id) return;
          const show = res.value;
          const norm = normalizeDiscoverShow(show, show.premiered || "", false);
          if (!norm) return;
          // Ensure this curated title shows cleanly under the selected platform tab
          norm.platform = plat;
          norm.isWeb = true;
          if (!existingMap.has(norm.tvmazeId)) {
            discoverState.items.push(norm);
            existingMap.set(norm.tvmazeId, norm);
          } else {
            const cur = existingMap.get(norm.tvmazeId);
            if (!cur.coverFull && norm.coverFull) { cur.cover = norm.coverFull; cur.coverFull = norm.coverFull; }
            if (!cur.premiered && norm.premiered) cur.premiered = norm.premiered;
            // Only reassign if not already explicitly matching the requested platform
            if (cur.platform !== plat) cur.extraPlatforms = Array.from(new Set([...(cur.extraPlatforms || []), plat]));
          }
        });
        loadedDiscoverPlatforms.add(plat);
      } catch (e) {
        showToast(`تعذر جلب بعض مسلسلات ${plat}`);
      } finally {
        platformLoadingBusy = false;
        discoverState.loading = false;
        renderDiscover();
      }
    }

    // Trigger platform loader when user picks any platform chip in Discover
    document.addEventListener("click", (e) => {
      const chip = e.target.closest(".d-plat-chip[data-dplat]");
      if (!chip) return;
      const p = chip.dataset.dplat;
      if (p && p !== "ALL" && p !== "Crunchyroll") {
        loadPlatformCatalog(p);
      }
    }, true);


    // === Release v1.3.0: Smart Genre Normalization & Per-Genre Live TVmaze Loaders ===
    function discoverGenreMatches(item, g) {
      if (!g || g === "ALL") return true;
      const list = Array.isArray(item.genres) ? item.genres.map((x) => String(x).toLowerCase()) : [];
      const target = String(g).toLowerCase();
      if (target === "sci-fi") return list.includes("sci-fi") || list.includes("science-fiction");
      if (target === "documentary") return list.includes("documentary") || String(item.showType || "").toLowerCase() === "documentary";
      if (target === "animation") return list.includes("animation") || list.includes("anime") || String(item.showType || "").toLowerCase() === "animation";
      return list.includes(target);
    }

    const GENRE_DISCOVER_SEEDS = {
      "Sci-Fi": [
        "Severance", "Silo", "Foundation", "Dark", "For All Mankind", "3 Body Problem",
        "Dark Matter", "Fallout", "Black Mirror", "Andor", "The Expanse", "Westworld",
        "Stranger Things", "Dune: Prophecy", "Doctor Who"
      ],
      "Documentary": [
        "Planet Earth", "Our Planet", "The Last Dance", "Chernobyl", "Formula 1: Drive to Survive",
        "The Jinx", "Making a Murderer", "Tiger King", "Cosmos", "Wild Wild Country",
        "Welcome to Wrexham", "Prehistoric Planet", "Night on Earth"
      ],
      "Drama": [
        "Succession", "The Last of Us", "Shogun", "Slow Horses", "The White Lotus",
        "Better Call Saul", "Mad Men", "The Crown", "Ozark", "Adolescence", "The Bear", "Pachinko"
      ],
      "Thriller": [
        "True Detective", "Mindhunter", "The Day of the Jackal", "The Night Manager",
        "Homeland", "Yellowjackets", "Presumed Innocent", "The Americans", "Bodyguard",
        "Killing Eve", "Hijack", "Tehran"
      ],
      "Crime": [
        "The Sopranos", "The Wire", "Fargo", "Breaking Bad", "Narcos", "The Penguin",
        "Peaky Blinders", "Bosch", "Broadchurch", "Reacher", "Mare of Easttown", "Poker Face"
      ],
      "Comedy": [
        "Ted Lasso", "Only Murders in the Building", "Shrinking", "Hacks", "Barry",
        "Fleabag", "Beef", "The Office", "The Studio", "Atlanta", "What We Do in the Shadows", "Succession"
      ],
      "Action": [
        "The Boys", "Reacher", "Fallout", "Invincible", "Jack Ryan", "Lioness",
        "Daredevil: Born Again", "The Mandalorian", "Gen V", "Warrior", "Banshee", "Tulsa King"
      ],
      "Mystery": [
        "Severance", "Dark", "Twin Peaks", "Poker Face", "From", "Lost", "Broadchurch",
        "The Sinner", "Only Murders in the Building", "Bad Sisters", "Sherlock", "True Detective"
      ],
      "Fantasy": [
        "House of the Dragon", "Game of Thrones", "The Rings of Power", "The Witcher",
        "Arcane", "The Sandman", "Agatha All Along", "Interview with the Vampire",
        "The Wheel of Time", "His Dark Materials", "Shadow and Bone"
      ],
      "Horror": [
        "The Last of Us", "From", "Yellowjackets", "The Haunting of Hill House",
        "Midnight Mass", "The Fall of the House of Usher", "Evil", "Hannibal",
        "The Walking Dead", "Interview with the Vampire", "Penny Dreadful"
      ],
      "Animation": [
        "Arcane", "Invincible", "X-Men '97", "Solo Leveling", "Frieren Beyond Journey's End",
        "Jujutsu Kaisen", "Attack on Titan", "Blue Eye Samurai", "BoJack Horseman",
        "Rick and Morty", "Castlevania", "Dandadan"
      ]
    };

    const loadedDiscoverGenres = new Set();
    let genreLoadingBusy = false;

    async function loadGenreCatalog(genre) {
      if (!genre || genre === "ALL") return;
      if (loadedDiscoverGenres.has(genre) || genreLoadingBusy) return;
      const seeds = GENRE_DISCOVER_SEEDS[genre];
      if (!seeds || !seeds.length) return;
      genreLoadingBusy = true;
      discoverState.loading = true;
      renderDiscoverSkeletons();
      try {
        const fetched = await Promise.allSettled(
          seeds.map((title) =>
            fetchWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(title)}`, 9000)
              .then((r) => (r.ok ? r.json() : null))
          )
        );
        const existingMap = new Map(discoverState.items.map((x) => [x.tvmazeId, x]));
        fetched.forEach((res) => {
          if (res.status !== "fulfilled" || !res.value || !res.value.id) return;
          const show = res.value;
          const norm = normalizeDiscoverShow(show, show.premiered || "", false);
          if (!norm) return;
          if (!norm.genres.some((x) => x.toLowerCase() === genre.toLowerCase())) {
            norm.genres.push(genre);
          }
          if (!existingMap.has(norm.tvmazeId)) {
            discoverState.items.push(norm);
            existingMap.set(norm.tvmazeId, norm);
          } else {
            const cur = existingMap.get(norm.tvmazeId);
            if (!cur.genres.some((x) => x.toLowerCase() === genre.toLowerCase())) cur.genres.push(genre);
            if (!cur.coverFull && norm.coverFull) { cur.cover = norm.coverFull; cur.coverFull = norm.coverFull; }
            if (!cur.premiered && norm.premiered) cur.premiered = norm.premiered;
          }
        });
        loadedDiscoverGenres.add(genre);
      } catch (e) {
        showToast(`تعذر جلب بعض أعمال تصنيف ${genre}`);
      } finally {
        genreLoadingBusy = false;
        discoverState.loading = false;
        renderDiscover();
      }
    }

    function renderDiscoverActiveChips() {
      const wrap = document.getElementById("discoverActiveFilters");
      const resetBtn = document.getElementById("discoverResetFiltersBtn");
      if (!wrap) return;
      const chips = [];
      if (discoverState.genre && discoverState.genre !== "ALL") chips.push({ key: "genre", label: discoverState.genre });
      if (discoverState.platform && discoverState.platform !== "ALL") chips.push({ key: "platform", label: discoverState.platform });
      if (discoverState.yearFilter && discoverState.yearFilter !== "ALL") chips.push({ key: "year", label: discoverState.yearFilter });
      if (Number(discoverState.minRating) > 0) chips.push({ key: "rating", label: `${discoverState.minRating}+` });
      if (discoverState.query) chips.push({ key: "query", label: discoverState.query });
      wrap.innerHTML = chips.map((c) => `<button type="button" aria-label="إزالة الفلتر" class="d-active-chip" data-clear-dfilter="${c.key}">${esc(c.label)} ×</button>`).join("");
      if (resetBtn) resetBtn.style.display = chips.length ? "inline-flex" : "none";
    }

    function resetAllDiscoverFilters() {
      discoverState.genre = "ALL";
      discoverState.platform = "ALL";
      discoverState.yearFilter = "ALL";
      discoverState.minRating = 0;
      discoverState.query = "";
      discoverState.isRemoteMode = false;
      const si = document.getElementById("discoverSearchInput");
      if (si) si.value = "";
      const ys = document.getElementById("discoverYearSelect");
      if (ys) ys.value = "ALL";
      const rs = document.getElementById("discoverMinRatingSelect");
      if (rs) rs.value = "0";
      renderDiscover();
    }

    const _origRenderDiscoverV112 = renderDiscover;
    renderDiscover = function() {
      _origRenderDiscoverV112();
      renderDiscoverActiveChips();
    };

    document.getElementById("discoverResetFiltersBtn")?.addEventListener("click", resetAllDiscoverFilters);
    document.getElementById("discoverShuffleBtn")?.addEventListener("click", () => {
      const list = discoverState.filtered || [];
      if (!list.length) { showToast("لا توجد نتائج حاليا"); return; }
      const pick = list[Math.floor(Math.random() * list.length)];
      discoverState.spotlightId = pick.tvmazeId;
      renderDiscoverHero(pick);
      document.getElementById("discoverHero")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      showToast(`اختير لك: ${pick.title}`);
    });

    document.addEventListener("click", (e) => {
      const gchip = e.target.closest(".d-genre-chip[data-dgenre]");
      if (gchip) {
        const g = gchip.dataset.dgenre;
        if (g && g !== "ALL") loadGenreCatalog(g);
        return;
      }
      const clr = e.target.closest("[data-clear-dfilter]");
      if (clr) {
        const k = clr.dataset.clearDfilter;
        if (k === "genre") discoverState.genre = "ALL";
        if (k === "platform") discoverState.platform = "ALL";
        if (k === "year") { discoverState.yearFilter = "ALL"; const ys = document.getElementById("discoverYearSelect"); if (ys) ys.value = "ALL"; }
        if (k === "rating") { discoverState.minRating = 0; const rs = document.getElementById("discoverMinRatingSelect"); if (rs) rs.value = "0"; }
        if (k === "query") { discoverState.query = ""; discoverState.isRemoteMode = false; const si = document.getElementById("discoverSearchInput"); if (si) si.value = ""; }
        renderDiscover();
      }
    }, true);


    // === Release v1.3.0: Paginated TVmaze Archive Engine (500 -> 1500+ Shows) ===
    discoverState.nextArchivePage = 0;
    discoverState.archiveLoading = false;
    discoverState.visibleCount = 48;
    discoverState.totalMatched = 0;

    async function loadTVmazeArchivePages(pages = [0, 1], silent = false) {
      if (discoverState.archiveLoading) return;
      discoverState.archiveLoading = true;
      try {
        const fetched = await Promise.allSettled(
          pages.map((pg) =>
            fetchWithTimeout(`https://api.tvmaze.com/shows?page=${pg}`, 14000)
              .then((r) => (r.ok ? r.json() : []))
          )
        );
        const existingMap = new Map(discoverState.items.map((x) => [x.tvmazeId, x]));
        let addedCount = 0;
        fetched.forEach((res) => {
          if (res.status !== "fulfilled" || !Array.isArray(res.value)) return;
          res.value.forEach((show) => {
            if (!show || !show.id) return;
            if (!show.image || !(show.image.original || show.image.medium)) return;
            const norm = normalizeDiscoverShow(show, show.premiered || "", false);
            if (!norm) return;
            if (!existingMap.has(norm.tvmazeId)) {
              discoverState.items.push(norm);
              existingMap.set(norm.tvmazeId, norm);
              addedCount++;
            }
          });
        });
        const maxPg = Math.max(...pages);
        if (maxPg >= discoverState.nextArchivePage) discoverState.nextArchivePage = maxPg + 1;
        if (!silent && addedCount > 0) {
          showToast(`تم تحميل +${addedCount} مسلسل جديد من أرشيف TVmaze (الإجمالي: ${discoverState.items.length})`);
        }
      } catch (e) {
        if (!silent) showToast("تعذر تحميل دفعة إضافية من أرشيف TVmaze");
      } finally {
        discoverState.archiveLoading = false;
        renderDiscover();
      }
    }

    function renderDiscoverLoadMoreBar() {
      const wrap = document.getElementById("discoverLoadMoreWrap");
      if (!wrap) return;
      if (discoverState.loading || discoverState.lastError) { wrap.style.display = "none"; return; }
      const total = discoverState.totalMatched || (discoverState.filtered || []).length;
      const shown = Math.min(discoverState.visibleCount || 48, total);
      const rem = Math.max(0, total - shown);
      const btns = [];
      if (rem > 0) {
        btns.push(`<button type="button" class="btn btn-primary btn-sm" id="discoverShowMoreBtn">عرض المزيد من النتائج (+${Math.min(48, rem)})</button>`);
      }
      if (!discoverState.isRemoteMode) {
        const lbl = discoverState.archiveLoading
          ? "جاري تحميل دفعة جديدة..."
          : `جلب +250 مسلسل إضافي من الأرشيف (صفحة ${discoverState.nextArchivePage + 1})`;
        btns.push(`<button type="button" class="btn btn-sm" id="discoverLoadArchiveBtn" ${discoverState.archiveLoading ? "disabled" : ""}>${lbl}</button>`);
      }
      btns.push(`<span class="d-archive-badge">المحمّل حاليا: ${discoverState.items.length} مسلسلا</span>`);
      wrap.innerHTML = btns.join("");
      wrap.style.display = "flex";
    }

    // Hook into renderDiscover & initial fetch
    const _origRenderDiscoverV120 = renderDiscover;
    renderDiscover = function() {
      _origRenderDiscoverV120();
      renderDiscoverLoadMoreBar();
    };

    const _origFetchDiscoverV120 = fetchDiscoverShows;
    fetchDiscoverShows = async function(force = false) {
      await _origFetchDiscoverV120(force);
      // Warm up TVmaze pages 0 & 1 (~500 real shows) right after schedule loads
      if (discoverState.nextArchivePage === 0) {
        loadTVmazeArchivePages([0, 1, 2], true);
      }
    };

    // Load more button delegation
    document.addEventListener("click", (e) => {
      if (e.target.id === "discoverShowMoreBtn") {
        discoverState.visibleCount = (discoverState.visibleCount || 48) + 48;
        renderDiscover();
        return;
      }
      if (e.target.id === "discoverLoadArchiveBtn") {
        const pg = discoverState.nextArchivePage || 2;
        loadTVmazeArchivePages([pg], false);
        return;
      }
      const presetBtn = e.target.closest(".d-preset-pill[data-dpreset]");
      if (presetBtn) {
        const p = presetBtn.dataset.dpreset;
        document.querySelectorAll(".d-preset-pill").forEach((b) => b.classList.toggle("active", b === presetBtn));
        discoverState.isRemoteMode = false;
        discoverState.visibleCount = 48;
        discoverState.query = "";
        const si = document.getElementById("discoverSearchInput");
        if (si) si.value = "";
        discoverState.mode = "all";
        discoverState.platform = "ALL";
        discoverState.genre = "ALL";
        discoverState.yearFilter = "ALL";
        discoverState.minRating = 0;
        discoverState.sort = "rating";

        if (p === "top") { discoverState.minRating = 8; discoverState.sort = "rating"; }
        else if (p === "new") { discoverState.yearFilter = "ALL"; discoverState.sort = "latest"; }
        else if (p === "scifi") { discoverState.genre = "Sci-Fi"; if (typeof loadGenreCatalog === "function") loadGenreCatalog("Sci-Fi"); }
        else if (p === "docs") { discoverState.genre = "Documentary"; if (typeof loadGenreCatalog === "function") loadGenreCatalog("Documentary"); }
        else if (p === "anime") { discoverState.mode = "all"; discoverState.platform = "ALL"; discoverState.genre = "Animation"; if (typeof loadCrunchyrollShows === "function") loadCrunchyrollShows(false); }
        else if (p === "comedy") { discoverState.genre = "Comedy"; if (typeof loadGenreCatalog === "function") loadGenreCatalog("Comedy"); }
        else if (p === "action") { discoverState.genre = "Action"; if (typeof loadGenreCatalog === "function") loadGenreCatalog("Action"); }

        const rs = document.getElementById("discoverMinRatingSelect");
        if (rs) rs.value = String(discoverState.minRating);
        const ss = document.getElementById("discoverSortSelect");
        if (ss) ss.value = discoverState.sort;
        const ys = document.getElementById("discoverYearSelect");
        if (ys) ys.value = discoverState.yearFilter;
        document.querySelectorAll(".d-tab").forEach((t) => t.classList.toggle("active", t.dataset.dmode === discoverState.mode));
        renderDiscover();
      }
    });

    // Discover Back-to-Top button
    const discBackdrop = document.getElementById("discoverModal");
    const discTopBtn = document.getElementById("discoverBackTopBtn");
    discBackdrop?.addEventListener("scroll", () => {
      if (discTopBtn) discTopBtn.classList.toggle("show", discBackdrop.scrollTop > 420);
    }, { passive: true });
    discTopBtn?.addEventListener("click", () => {
      discBackdrop?.scrollTo({ top: 0, behavior: "smooth" });
    });




    // === Release v1.3.0: 24h Discover IDB Cache + Per-Device Theme Toggle + Auto TMDB Arabic Synopsis ===
    const DISCOVER_CACHE_KEY = "discover_cache_v1";
    const DISCOVER_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
    const tmdbArCache = new Map();

    async function saveDiscoverCache() {
      try {
        if (!Array.isArray(discoverState.items) || discoverState.items.length < 20) return;
        const payload = {
          savedAt: Date.now(),
          nextArchivePage: discoverState.nextArchivePage || 0,
          items: discoverState.items.slice(0, 1200)
        };
        if (typeof idbSet === "function") await idbSet(DISCOVER_CACHE_KEY, payload);
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
    }

    async function loadDiscoverCache() {
      try {
        if (typeof idbGet !== "function") return null;
        const data = await idbGet(DISCOVER_CACHE_KEY);
        if (!data || !Array.isArray(data.items) || !data.items.length) return null;
        if ((Date.now() - (Number(data.savedAt) || 0)) > DISCOVER_CACHE_TTL_MS) return null;
        return data;
      } catch (e) { return null; }
    }

    // Wrap fetchDiscoverShows with instant 24h IDB cache
    const _origFetchDiscoverV130 = fetchDiscoverShows;
    fetchDiscoverShows = async function(force = false) {
      if (!force && !discoverState.loaded) {
        const cached = await loadDiscoverCache();
        if (cached) {
          discoverState.items = cached.items;
          discoverState.nextArchivePage = cached.nextArchivePage || 2;
          discoverState.loaded = true;
          discoverState.loading = false;
          renderDiscover();
          return;
        }
      }
      await _origFetchDiscoverV130(force);
      setTimeout(() => saveDiscoverCache(), 2600);
    };

    // Save cache after loading extra archive pages too
    const _origLoadArchiveV130 = loadTVmazeArchivePages;
    loadTVmazeArchivePages = async function(pages = [0, 1], silent = false) {
      await _origLoadArchiveV130(pages, silent);
      saveDiscoverCache();
    };

    // Per-device Theme Sync toggle binding
    const syncAppToggle = document.getElementById("syncAppearanceToggle");
    if (syncAppToggle) {
      syncAppToggle.checked = Boolean(prefs.syncAppearance);
      syncAppToggle.addEventListener("change", () => {
        prefs.syncAppearance = syncAppToggle.checked;
        savePrefs(false);
        showToast(prefs.syncAppearance ? "سيتم مزامنة المظهر والخطوط بين أجهزتك" : "تم تفعيل المظهر المستقل لكل جهاز");
      });
    }
    document.getElementById("openSettingsBtn")?.addEventListener("click", () => {
      const t = document.getElementById("syncAppearanceToggle");
      if (t) t.checked = Boolean(prefs.syncAppearance);
    });

    // Auto-fetch Arabic synopsis from TMDB inside Discover Detail Modal when tmdbKey is configured
    async function tryAutoArabicDiscoverSynopsis(title) {
      if (!prefs.tmdbKey || !title) return;
      const synEl = document.getElementById("ddSynopsis");
      if (!synEl) return;
      if (tmdbArCache.has(title)) {
        const cachedOverview = tmdbArCache.get(title);
        if (cachedOverview) {
          synEl.textContent = cachedOverview;
          const _isArC = /[\u0600-\u06FF]/.test(cachedOverview);
          synEl.setAttribute("dir", _isArC ? "rtl" : "ltr");
          synEl.style.direction = _isArC ? "rtl" : "ltr";
          synEl.style.textAlign = _isArC ? "right" : "left";
        }
        return;
      }
      try {
        const hit = await fetchFromTMDB(title);
        if (hit && hit.overview) {
          tmdbArCache.set(title, hit.overview);
          // Only update if modal is still showing this show
          const curTitle = (document.getElementById("ddTitle")?.textContent || "").trim();
          if (curTitle.toLowerCase() === String(title).trim().toLowerCase()) {
            synEl.textContent = hit.overview;
            const _isArL = /[\u0600-\u06FF]/.test(hit.overview);
            synEl.setAttribute("dir", _isArL ? "rtl" : "ltr");
            synEl.style.direction = _isArL ? "rtl" : "ltr";
            synEl.style.textAlign = _isArL ? "right" : "left";
          }
        }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
    }

    if (typeof openDiscoverDetail === "function") {
      const _origOpenDDV130 = openDiscoverDetail;
      openDiscoverDetail = function(id) {
        _origOpenDDV130(id);
        const item = discoverState.items.find((x) => x.tvmazeId === Number(id))
          || discoverState.remoteItems.find((x) => x.tvmazeId === Number(id));
        if (item && prefs.tmdbKey) tryAutoArabicDiscoverSynopsis(item.title);
      };
    }


    // === Release v1.4.0: Cinema Rows View, Quick-Add, Status/Language Filters ===
    function buildDiscoverCardMarkup(item) {
      const inLib = isSeriesInLibrary(item.title);
      const imdbUrl = item.imdbId
        ? `https://www.imdb.com/title/${encodeURIComponent(item.imdbId)}/`
        : `https://www.imdb.com/find/?q=${encodeURIComponent(item.title)}&s=tt&ttype=tv`;
      const posterHtml = item.coverFull
        ? `<img src="${esc(item.coverFull)}" alt="${esc(item.title)}" loading="lazy" decoding="async" />`
        : `<div class="poster-fallback" style="height:100%;"><div class="poster-fallback-title">${esc(item.title)}</div></div>`;
      const ratingHtml = item.rating > 0 ? `<div class="d-rating-pill">★ ${item.rating.toFixed(1)}</div>` : "";
      const cdText = item.isUpcoming ? formatDaysUntil(item.airdate) : "";
      const cdHtml = cdText ? `<div class="d-countdown-pill">${esc(cdText)}</div>` : "";
      const platHtml = item.platform && item.platform !== "Other" ? `<div class="d-plat-pill">${esc(item.platform)}</div>` : "";
      const stObj = (typeof translateShowStatus === "function" && item.status) ? translateShowStatus(item.status) : null;
      const stPillHtml = stObj ? `<span class="d-status-mini ${stObj.cls}">${esc(stObj.text)}</span>` : "";
      const quickAddHtml = inLib
        ? `<button type="button" aria-label="مضاف في مكتبتك" class="d-quick-add-btn in-lib" data-dquickadd="${item.tvmazeId}" title="موجود في مكتبتك" disabled>✓</button>`
        : `<button type="button" aria-label="إضافة سريعة إلى مكتبتك" class="d-quick-add-btn" data-dquickadd="${item.tvmazeId}" data-dstatus="planned" title="إضافة سريعة إلى خطتي">+</button>`;
      const btnHtml = inLib
        ? `<div class="d-in-lib">في مكتبتك ✓</div>`
        : `<button type="button" class="btn btn-primary btn-sm d-add-btn" data-dadd="${item.tvmazeId}" data-dstatus="planned">+ إضافة</button>`;
      return `<article class="d-card" data-dspot="${item.tvmazeId}">
        <div class="d-poster">
          ${posterHtml}
          ${quickAddHtml}
          ${cdHtml}
          ${ratingHtml}
          ${platHtml}
          <button type="button" class="d-dismiss-mini" aria-label="إخفاء العمل" data-ddismiss="${item.tvmazeId}" title="لا يهمني (إخفاء)">&times;</button>
        </div>
        <div class="d-body">
          <div class="d-title" title="${esc(item.title)}">${esc(item.title)}</div>
          <div class="d-meta">
            ${item.year ? `<span>${esc(item.year)}</span>` : ""}
            ${item.genres.length ? `<span>• ${esc(item.genres[0])}</span>` : ""}
            ${stPillHtml}
          </div>
          ${item.airdate ? `<div class="d-airdate">عرض: ${esc(item.airdate)}</div>` : ""}
          <div class="d-actions">
            ${btnHtml}
            <a class="imdb-link" href="${imdbUrl}" target="_blank" rel="noopener noreferrer" style="padding:6px 9px; font-size:0.68rem;">IMDb</a>
          </div>
        </div>
      </article>`;
    }

    function renderDiscoverCinemaRows() {
      const wrap = document.getElementById("discoverRowsWrap");
      const grid = document.getElementById("discoverGrid");
      const loadMore = document.getElementById("discoverLoadMoreWrap");
      if (!wrap || !grid) return;

      if (discoverState.viewMode !== "rows" || discoverState.loading || discoverState.lastError) {
        wrap.style.display = "none";
        grid.style.display = "";
        return;
      }

      const pool = (discoverState.filtered && discoverState.filtered.length) ? discoverState.filtered : [];
      if (!pool.length) {
        wrap.style.display = "none";
        grid.style.display = "";
        return;
      }

      grid.style.display = "none";
      if (loadMore) loadMore.style.display = "none";
      wrap.style.display = "flex";

      const byRating = [...pool].sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.premiered || "").localeCompare(a.premiered || ""));
      const byNewest = [...pool].sort((a, b) => (b.premiered || "").localeCompare(a.premiered || "") || (b.rating || 0) - (a.rating || 0));
      const allPool = discoverState.items.filter((x) => !getDismissedSet().has(x.tvmazeId));

      const sections = [
        { id: "top", title: "الأعلى تقييما", items: byRating.slice(0, 20) },
        { id: "newest", title: "أحدث الإصدارات", items: byNewest.slice(0, 20) },
        { id: "scifi", title: "خيال علمي وإثارة (Sci-Fi)", items: pool.filter((x) => discoverGenreMatches(x, "Sci-Fi")).slice(0, 20) },
        { id: "anime", title: "أنمي مختار", items: allPool.filter((x) => x.platform === "Crunchyroll" || x.isCrunchyroll || (Array.isArray(x.genres) && x.genres.some((g) => /anim/i.test(g)))).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 24) },
        { id: "docs", title: "وثائقيات مميزة", items: pool.filter((x) => discoverGenreMatches(x, "Documentary")).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 20) },
        { id: "comedy", title: "كوميديا", items: pool.filter((x) => discoverGenreMatches(x, "Comedy")).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 20) },
        { id: "action", title: "أكشن ومغامرة", items: pool.filter((x) => discoverGenreMatches(x, "Action")).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 20) }
      ].filter((s) => s.items.length >= 2);

      if (!sections.length) {
        sections.push({ id: "all", title: "نتائج التصفية الحالية", items: pool.slice(0, 30) });
      }

      wrap.innerHTML = sections.map((sec) => `
        <section class="d-cinema-row">
          <div class="d-cinema-row-head">
            <div class="d-cinema-row-title">${esc(sec.title)} <span class="d-cinema-row-count">(${sec.items.length})</span></div>
            <div class="d-cinema-row-nav">
              <button type="button" aria-label="تمرير القائمة" class="d-row-arrow" data-rowscroll="dtrack-${sec.id}" data-dir="right" aria-label="السابق"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></button>
              <button type="button" aria-label="تمرير القائمة" class="d-row-arrow" data-rowscroll="dtrack-${sec.id}" data-dir="left" aria-label="التالي"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg></button>
            </div>
          </div>
          <div class="d-cinema-track" id="dtrack-${sec.id}">
            ${sec.items.map(buildDiscoverCardMarkup).join("")}
          </div>
        </section>
      `).join("");
    }

    // Hook renderDiscover to support Cinema Rows & sync view toggle state
    const _origRenderDiscoverV140 = renderDiscover;
    renderDiscover = function() {
      _origRenderDiscoverV140();
      renderDiscoverCinemaRows();
      document.querySelectorAll(".d-view-btn[data-dview]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.dview === discoverState.viewMode);
      });
    };

    // Bind Status & Language filter dropdowns
    document.getElementById("discoverStatusSelect")?.addEventListener("change", (e) => {
      discoverState.statusFilter = e.target.value;
      discoverState.visibleCount = 48;
      renderDiscover();
    });
    document.getElementById("discoverLangSelect")?.addEventListener("change", (e) => {
      discoverState.langFilter = e.target.value;
      discoverState.visibleCount = 48;
      renderDiscover();
    });

    // Bind Reset Filters to clear status & language too
    if (typeof resetAllDiscoverFilters === "function") {
      const _origResetV140 = resetAllDiscoverFilters;
      resetAllDiscoverFilters = function() {
        discoverState.statusFilter = "ALL";
        discoverState.langFilter = "ALL";
        const stEl = document.getElementById("discoverStatusSelect");
        if (stEl) stEl.value = "ALL";
        const lgEl = document.getElementById("discoverLangSelect");
        if (lgEl) lgEl.value = "ALL";
        _origResetV140();
      };
    }

    // Delegated clicks for quick-add (+), view toggle, and cinema row scroll arrows
    document.addEventListener("click", (e) => {
      const qa = e.target.closest("[data-dquickadd]");
      if (qa) {
        e.stopPropagation();
        e.preventDefault();
        if (qa.disabled) return;
        const id = Number(qa.dataset.dquickadd);
        if (id && typeof addDiscoverShow === "function") {
          addDiscoverShow(id, "planned");
          qa.classList.add("in-lib");
          qa.textContent = "✓";
          qa.disabled = true;
          qa.title = "موجود في مكتبتك";
        }
        return;
      }
      const vb = e.target.closest(".d-view-btn[data-dview]");
      if (vb) {
        discoverState.viewMode = vb.dataset.dview === "rows" ? "rows" : "grid";
        if (discoverState.viewMode === "rows" && typeof loadCrunchyrollShows === "function") {
          loadCrunchyrollShows(true);
        }
        renderDiscover();
        return;
      }
      const arr = e.target.closest(".d-row-arrow[data-rowscroll]");
      if (arr) {
        const track = document.getElementById(arr.dataset.rowscroll);
        if (track) {
          const delta = arr.dataset.dir === "left" ? -520 : 520;
          track.scrollBy({ left: delta, behavior: "smooth" });
        }
        return;
      }
    }, true);


    // === Release v1.5.0: All 14 Major Upgrades + Global Scroll Lock Fix ===
    (function setupGlobalModalScrollLock() {
      function syncModalLock() {
        const anyOpen = Boolean(document.querySelector(".modal-backdrop.open, .lightbox-backdrop.open"));
        document.documentElement.classList.toggle("modal-open", anyOpen);
        document.body.classList.toggle("modal-open", anyOpen);
      }
      const mo = new MutationObserver(syncModalLock);
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"], subtree: true });
      window._syncModalLock = syncModalLock;
    })();

    // Offline indicator
    function updateOfflineIndicator() {
      document.body.classList.toggle("is-offline", !navigator.onLine);
    }
    window.addEventListener("online", updateOfflineIndicator);
    window.addEventListener("offline", updateOfflineIndicator);
    updateOfflineIndicator();

    // Ensure safe defaults for v1.5.0 prefs
    function ensureV150Prefs() {
      if (!Array.isArray(prefs.collections)) prefs.collections = [];
      if (!prefs.annualGoal) prefs.annualGoal = 24;
      if (!prefs.radarCache) prefs.radarCache = {};
      if (!prefs.activeCollectionId) prefs.activeCollectionId = "ALL";
    }

    // 1. Continue Watching Hybrid Adaptive Design (Desktop Grid + Mobile Clean Snap Carousel)
    let _lastCwUndo = null;
    let _cwExpanded = false;
    function renderContinueWatchingStrip() {
      ensureV150Prefs();
      const shelf = document.getElementById("continueShelf");
      const strip = document.getElementById("continueStrip");
      const sub = document.getElementById("continueSub");
      if (!shelf || !strip) return;
      const watching = state.series.filter((s) => s.status === "watching");
      let toggleWrap = document.getElementById("cwToggleWrap");
      let dotsWrap = document.getElementById("cwDots");
      if (!watching.length) {
        shelf.classList.remove("has-items");
        strip.innerHTML = "";
        if (toggleWrap) toggleWrap.style.display = "none";
        if (dotsWrap) dotsWrap.innerHTML = "";
        return;
      }
      shelf.classList.add("has-items");
      if (sub) sub.textContent = `${watching.length} مسلسلات تتابعها حاليا — تقدم بنقرة واحدة`;
      const visibleList = watching.slice(0, 18);
      strip.classList.toggle("is-expanded", _cwExpanded);
      strip.innerHTML = visibleList.map((s, idx) => {
        const curS = Number(s.season) || 1;
        const curE = Number(s.episode) || 0;
        const estTotal = Math.max(curE + 2, 10);
        const pct = Math.min(100, Math.round((curE / estTotal) * 100));
        const safeCov = s.cover ? (typeof window.shSafeImgUrl === "function" ? window.shSafeImgUrl(s.cover) : s.cover) : "";
        const cov = safeCov ? `<img decoding="async" src="${esc(safeCov)}" alt="${esc(s.title)}" loading="lazy" />` : `<div class="poster-fallback" style="height:100%;font-size:0.62rem;">${esc(s.title)}</div>`;
        const extraCls = idx >= 6 ? " cw-extra" : "";
        return `<div class="cw-card${extraCls}">
          <div class="cw-thumb" data-cwopen="${esc(s.id)}">${cov}</div>
          <div class="cw-info">
            <div class="cw-title" data-cwopen="${esc(s.id)}" title="${esc(s.title)}">${esc(s.title)}</div>
            <div class="cw-ep">الموسم ${curS} • الحلقة ${curE}</div>
            <div class="cw-bar"><div class="cw-bar-fill" style="width:${pct}%"></div></div>
            <button type="button" class="cw-plus-btn" data-cwplus="${esc(s.id)}">+1 حلقة</button>
          </div>
        </div>`;
      }).join("");

      // Desktop "Show All / Collapse" button
      if (!toggleWrap) {
        toggleWrap = document.createElement("div");
        toggleWrap.id = "cwToggleWrap";
        toggleWrap.className = "cw-toggle-wrap";
        strip.insertAdjacentElement("afterend", toggleWrap);
      }
      if (visibleList.length > 6) {
        toggleWrap.style.display = "flex";
        toggleWrap.innerHTML = `<button type="button" class="cw-expand-btn" id="cwExpandBtn">${_cwExpanded ? "عرض أقل ▴" : `عرض الكل (${watching.length}) ▾`}</button>`;
        const eb = document.getElementById("cwExpandBtn");
        if (eb) eb.onclick = () => {
          _cwExpanded = !_cwExpanded;
          strip.classList.toggle("is-expanded", _cwExpanded);
          eb.textContent = _cwExpanded ? "عرض أقل ▴" : `عرض الكل (${watching.length}) ▾`;
        };
      } else {
        toggleWrap.style.display = "none";
        toggleWrap.innerHTML = "";
      }

      // Mobile pagination dots (hidden scrollbar snap carousel)
      if (!dotsWrap) {
        dotsWrap = document.createElement("div");
        dotsWrap.id = "cwDots";
        dotsWrap.className = "cw-dots";
        toggleWrap.insertAdjacentElement("afterend", dotsWrap);
      }
      const dotCount = Math.min(8, visibleList.length);
      dotsWrap.innerHTML = dotCount > 1
        ? Array.from({ length: dotCount }, (_, i) => `<button type="button" class="cw-dot${i === 0 ? " is-active" : ""}" data-cw-dot="${i}" aria-label="عرض مسلسل ${i + 1}"></button>`).join("")
        : "";
      if (!strip._cwDotBound) {
        strip._cwDotBound = true;
        let _cwRaf = 0;
        strip.addEventListener("scroll", () => {
          if (_cwRaf) return;
          _cwRaf = requestAnimationFrame(() => {
            _cwRaf = 0;
            const dots = document.querySelectorAll("#cwDots .cw-dot");
            if (!dots.length || !strip.scrollWidth) return;
            const maxScroll = Math.max(1, strip.scrollWidth - strip.clientWidth);
            const ratio = Math.min(1, Math.max(0, Math.abs(strip.scrollLeft) / maxScroll));
            const activeIdx = Math.round(ratio * (dots.length - 1));
            dots.forEach((d, idx) => d.classList.toggle("is-active", idx === activeIdx));
          });
        }, { passive: true });
        dotsWrap.addEventListener("click", (ev) => {
          const btn = ev.target.closest("[data-cw-dot]");
          if (!btn) return;
          const idx = Number(btn.getAttribute("data-cw-dot")) || 0;
          const cards = strip.querySelectorAll(".cw-card");
          if (cards[idx]) cards[idx].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
        });
      }
    }

    function showUndoToast(msg, onUndo) { showToast(msg, "تراجع", onUndo); }

    document.addEventListener("click", (e) => {
      const plusBtn = e.target.closest("[data-cwplus]");
      if (plusBtn) {
        const s = state.series.find((x) => String(x.id) === String(plusBtn.dataset.cwplus));
        if (!s) return;
        const prevEp = Number(s.episode) || 0;
        const prevStatus = s.status;
        const prevOrd = s.sourceOrder;
        const prevUp = s.updatedAt;
        s.episode = prevEp + 1;
        const movedCw = (s.status === "planned" || s.status === "paused");
        if (movedCw) {
          s.status = "watching";
          s.sourceOrder = Date.now();
          if (typeof pushHistory === "function") pushHistory(s, "نقل تلقائي إلى أتابعه حاليا");
        }
        const _cwNow = Date.now();
        s.updatedAt = _cwNow;
        s.sourceOrder = _cwNow;
        try {
          const h = JSON.parse(localStorage.getItem("shashati_history_v1") || "[]");
          if (Array.isArray(h)) {
            h.unshift({ id: "h_" + Date.now(), seriesId: s.id, title: s.title, season: Number(s.season) || 1, episode: s.episode, action: `حلقة ${s.episode} (موسم ${Number(s.season)||1})`, at: new Date().toISOString(), ts: Date.now() });
            localStorage.setItem("shashati_history_v1", JSON.stringify(h.slice(0, 250)));
          }
        } catch (err) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", err); }
        saveState();
        renderAll();
        if (typeof scheduleGistPush === "function") scheduleGistPush();
        showUndoToast(movedCw ? `نُقل «${s.title}» إلى أتابعه حاليا — الحلقة ${s.episode}` : `تم تسجيل الحلقة ${s.episode} من ${s.title}`, () => {
          const _uNow = Date.now();
          s.episode = prevEp;
          s.status = prevStatus;
          s.updatedAt = _uNow;
          s.sourceOrder = _uNow;
          saveState();
          renderAll();
          if (typeof scheduleGistPush === "function") scheduleGistPush();
        });
        return;
      }
      const openEl = e.target.closest("[data-cwopen]");
      if (openEl) {
        const s = state.series.find((x) => String(x.id) === String(openEl.dataset.cwopen));
        if (s && typeof openEditModal === "function") openEditModal(s.id);
      }
    });

    // 2. Table View Mode
    let _isTableView = false;
    let _tableSortKey = "title";
    let _tableSortAsc = true;
    function renderTableViewIfActive() {
      const stage = document.getElementById("libraryStage");
      const grid = document.getElementById("seriesGrid");
      const tableBtn = document.getElementById("viewTableBtn");
      if (!stage || !grid) return;
      let existingWrap = document.getElementById("seriesTableWrap");
      if (!_isTableView) {
        grid.style.display = "";
        if (existingWrap) existingWrap.remove();
        tableBtn?.classList.remove("active");
        return;
      }
      grid.style.display = "none";
      tableBtn?.classList.add("active");
      document.getElementById("viewGridBtn")?.classList.remove("active");
      document.getElementById("viewListBtn")?.classList.remove("active");
      if (!existingWrap) {
        existingWrap = document.createElement("div");
        existingWrap.id = "seriesTableWrap";
        existingWrap.className = "series-table-wrap";
        stage.appendChild(existingWrap);
      }
      let rows = typeof getFiltered === "function" ? [...getFiltered()] : [...state.series];
      if (prefs.activeCollectionId && prefs.activeCollectionId !== "ALL") {
        const col = (prefs.collections || []).find((c) => c.id === prefs.activeCollectionId);
        if (col) rows = rows.filter((s) => col.ids.includes(String(s.id)));
      }
      rows.sort((a, b) => {
        const av = a[_tableSortKey] ?? "";
        const bv = b[_tableSortKey] ?? "";
        if (typeof av === "number" || typeof bv === "number") return _tableSortAsc ? (Number(av) - Number(bv)) : (Number(bv) - Number(av));
        return _tableSortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
      });
      const stLabels = { watching: "أشاهده", planned: "خطتي", completed: "مكتمل", paused: "موقوف" };
      existingWrap.innerHTML = `<table class="series-table">
        <thead><tr>
          <th>الغلاف</th>
          <th data-tsort="title">المسلسل</th>
          <th data-tsort="platform">المنصة</th>
          <th data-tsort="status">الحالة</th>
          <th data-tsort="season">الموسم / الحلقة</th>
          <th data-tsort="rating">التقييم</th>
          <th data-tsort="personalRating">تقييمي</th>
        </tr></thead>
        <tbody>${rows.map((s) => `<tr data-cwopen="${esc(s.id)}" style="cursor:pointer;">
          <td>${s.cover ? `<img decoding="async" class="st-mini-poster" src="${esc(s.cover)}" alt="" loading="lazy" />` : "—"}</td>
          <td style="font-weight:700;">${esc(s.title)}${s.favorite ? " ★" : ""}${prefs.radarCache && prefs.radarCache[s.id]?.hasNew ? ' <span class="radar-badge">موسم جديد</span>' : ""}</td>
          <td dir="ltr">${esc(s.platform || "—")}</td>
          <td>${esc(stLabels[s.status] || s.status)}</td>
          <td>م${Number(s.season)||1} ح${Number(s.episode)||0}</td>
          <td dir="ltr">${s.rating ? "★ " + Number(s.rating).toFixed(1) : "—"}</td>
          <td dir="ltr">${s.personalRating ? "♥ " + Number(s.personalRating).toFixed(1) : "—"}</td>
        </tr>`).join("")}</tbody>
      </table>`;
    }
    document.getElementById("viewTableBtn")?.addEventListener("click", () => {
      _isTableView = true;
      renderTableViewIfActive();
    });
    document.getElementById("viewGridBtn")?.addEventListener("click", () => { _isTableView = false; renderTableViewIfActive(); });
    document.getElementById("viewListBtn")?.addEventListener("click", () => { _isTableView = false; renderTableViewIfActive(); });
    document.addEventListener("click", (e) => {
      const th = e.target.closest("th[data-tsort]");
      if (th) {
        const k = th.dataset.tsort;
        if (_tableSortKey === k) _tableSortAsc = !_tableSortAsc;
        else { _tableSortKey = k; _tableSortAsc = k === "title"; }
        renderTableViewIfActive();
      }
    });

    // 3. Custom Collections
    function renderCollectionsBar() {
      ensureV150Prefs();
      const bar = document.getElementById("collectionsBar");
      if (!bar) return;
      if (!prefs.collections.length) { bar.style.display = "none"; return; }
      bar.style.display = "flex";
      bar.innerHTML = `<span style="font-size:0.74rem;color:var(--text-muted);font-weight:700;">قوائمي:</span>
        <button type="button" class="col-pill ${prefs.activeCollectionId === "ALL" ? "active" : ""}" data-colfilter="ALL">الكل</button>` +
        prefs.collections.map((c) => `<button type="button" class="col-pill ${prefs.activeCollectionId === c.id ? "active" : ""}" data-colfilter="${esc(c.id)}">${esc(c.name)} (${c.ids.length})</button>`).join("");
    }
    function renderCollectionsManager() {
      ensureV150Prefs();
      const wrap = document.getElementById("collectionsManagerList");
      if (!wrap) return;
      if (!prefs.collections.length) {
        wrap.innerHTML = `<div class="empty-state-nice"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg><div>لا توجد قوائم مخصصة بعد. أنشئ أول قائمة بالأعلى.</div></div>`;
        return;
      }
      wrap.innerHTML = prefs.collections.map((c) => {
        const itemsHtml = c.ids.length
          ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">` + c.ids.map((id) => {
              const s = state.series.find((x) => String(x.id) === String(id));
              if (!s) return "";
              return `<span style="display:inline-flex;align-items:center;gap:5px;font-size:0.72rem;padding:3px 8px;border-radius:999px;border:1px solid var(--border);background:var(--sh-subtle-overlay);">${esc(s.title)}<button type="button" data-colremove="${esc(c.id)}|${esc(id)}" style="border:none;background:transparent;color:var(--sh-danger-text);cursor:pointer;padding:0;font-weight:800;line-height:1;" title="إزالة من القائمة">&times;</button></span>`;
            }).join("") + `</div>`
          : "";
        return `<div style="border:1px solid var(--border);border-radius:12px;padding:12px;background:var(--sh-subtle-card);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <strong>${esc(c.name)} (${c.ids.length} مسلسل)</strong>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm" data-colrename="${esc(c.id)}">تعديل الاسم</button>
              <button type="button" class="btn btn-sm" data-coldel="${esc(c.id)}" style="color:var(--sh-danger-text);">حذف</button>
            </div>
          </div>
          <select class="sort-select" style="width:100%;" data-coladd="${esc(c.id)}">
            <option value="">+ إضافة مسلسل إلى هذه القائمة...</option>
            ${state.series.map((s) => `<option value="${esc(s.id)}">${esc(s.title)}</option>`).join("")}
          </select>
          ${itemsHtml}
        </div>`;
      }).join("");
    }
    document.getElementById("openCollectionsBtn")?.addEventListener("click", () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      renderCollectionsManager();
      openModal("collectionsModal");
    });
    document.getElementById("createColBtn")?.addEventListener("click", () => {
      ensureV150Prefs();
      const inp = document.getElementById("newColNameInput");
      const name = (inp?.value || "").trim();
      if (!name) return;
      prefs.collections.push({ id: "col_" + Date.now(), name, ids: [] });
      inp.value = "";
      savePrefs(false);
      renderCollectionsManager();
      renderCollectionsBar();
    });
    document.addEventListener("click", (e) => {
      const cf = e.target.closest("[data-colfilter]");
      if (cf) {
        prefs.activeCollectionId = cf.dataset.colfilter;
        renderCollectionsBar();
        if (prefs.activeCollectionId !== "ALL") {
          const col = prefs.collections.find((c) => c.id === prefs.activeCollectionId);
          document.querySelectorAll("#seriesGrid .card").forEach((card) => {
            const id = card.dataset.id;
            card.style.display = (!col || col.ids.includes(String(id))) ? "" : "none";
          });
        } else {
          document.querySelectorAll("#seriesGrid .card").forEach((c) => { c.style.display = ""; });
        }
        renderTableViewIfActive();
        return;
      }
      const cd = e.target.closest("[data-coldel]");
      if (cd) {
        prefs.collections = (prefs.collections || []).filter((c) => c.id !== cd.dataset.coldel);
        if (prefs.activeCollectionId === cd.dataset.coldel) prefs.activeCollectionId = "ALL";
        savePrefs(false);
        renderCollectionsManager();
        renderCollectionsBar();
      }
    });
    document.addEventListener("change", (e) => {
      const ca = e.target.closest("select[data-coladd]");
      if (ca && ca.value) {
        const col = (prefs.collections || []).find((c) => c.id === ca.dataset.coladd);
        if (col && !col.ids.includes(String(ca.value))) {
          col.ids.push(String(ca.value));
          savePrefs(false);
          renderCollectionsManager();
          renderCollectionsBar();
          showToast(`تمت الإضافة إلى قائمة «${col.name}»`);
        }
        ca.value = "";
      }
    });

    // 4. Watch Hours & Annual Goal
    function openGoalsModal() {
      ensureV150Prefs();
      const totalEps = state.series.reduce((sum, s) => {
        if (s.status === "completed") return sum + Math.max(Number(s.episode) || 0, (Number(s.season) || 1) * 10);
        return sum + (Number(s.episode) || 0) + Math.max(0, (Number(s.season) || 1) - 1) * 8;
      }, 0);
      const totalHours = Math.round(totalEps * 0.75);
      const totalDays = (totalHours / 24).toFixed(1);
      const completedCount = state.series.filter((s) => s.status === "completed").length;
      const goal = Math.max(1, Number(prefs.annualGoal) || 24);
      const pct = Math.min(100, Math.round((completedCount / goal) * 100));

      const kpi = document.getElementById("goalKpiGrid");
      if (kpi) {
        kpi.innerHTML = `
          <div class="goal-kpi"><div class="goal-kpi-val">${totalEps}</div><div class="goal-kpi-lbl">إجمالي الحلقات</div></div>
          <div class="goal-kpi"><div class="goal-kpi-val">${totalHours}</div><div class="goal-kpi-lbl">ساعة مشاهدة تقديرية</div></div>
          <div class="goal-kpi"><div class="goal-kpi-val">${totalDays}</div><div class="goal-kpi-lbl">يوما متواصلا</div></div>
          <div class="goal-kpi"><div class="goal-kpi-val">${completedCount}</div><div class="goal-kpi-lbl">مسلسل مكتمل</div></div>`;
      }
      const gi = document.getElementById("annualGoalInput");
      if (gi) gi.value = goal;
      const bar = document.getElementById("goalBarFill");
      if (bar) bar.style.width = pct + "%";
      const txt = document.getElementById("goalProgressText");
      if (txt) txt.textContent = `أنجزت ${completedCount} من أصل ${goal} مسلسلا (${pct}%)`;
      openModal("goalsModal");
    }
    document.getElementById("openGoalsBtn")?.addEventListener("click", () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      openGoalsModal();
    });
    document.getElementById("annualGoalInput")?.addEventListener("change", (e) => {
      prefs.annualGoal = Math.max(1, Math.min(500, Number(e.target.value) || 24));
      savePrefs(false);
      openGoalsModal();
    });

    // 5. Release Calendar & New Season Radar
    let _calTab = "week";
    function renderReleaseCalendarList() {
      ensureV150Prefs();
      const listEl = document.getElementById("releaseCalList");
      const stEl = document.getElementById("releaseCalStatus");
      if (!listEl) return;
      const entries = Object.values(prefs.radarCache || {}).filter(Boolean);
      const now = Date.now();
      let items = [];
      if (_calTab === "radar") {
        items = entries.filter((x) => x.hasNew);
      } else {
        const horizon = _calTab === "week" ? 7 : 30;
        items = entries.filter((x) => x.airstamp && x.airstamp >= now - 86400000 && x.airstamp <= now + horizon * 86400000)
          .sort((a, b) => a.airstamp - b.airstamp);
      }
      if (!items.length) {
        if (stEl) stEl.textContent = entries.length ? "لا توجد حلقات مجدولة ضمن هذا النطاق حاليا." : "اضغط «فحص التحديثات الآن» لجلب مواعيد الحلقات القادمة من TVmaze.";
        listEl.innerHTML = "";
        return;
      }
      if (stEl) stEl.textContent = `عرض ${items.length} عناصر`;
      listEl.innerHTML = items.map((x) => `<div class="cal-row">
        <div class="cal-row-main">
          <div class="cal-row-title">${esc(x.title)}</div>
          <div class="cal-row-ep">${esc(x.epLabel || "حلقة / موسم قادم")}</div>
        </div>
        <div class="cal-date-pill">${esc(x.airdate || "قريبا")}</div>
      </div>`).join("");
    }
    async function scanLibraryRadar() {
      ensureV150Prefs();
      const stEl = document.getElementById("releaseCalStatus");
      const targets = state.series.filter((s) => s.status === "watching" || s.status === "planned").slice(0, 20);
      if (!targets.length) { if (stEl) stEl.textContent = "لا توجد مسلسلات في قيد المشاهدة أو خطتي للفحص."; return; }
      if (stEl) stEl.textContent = `جاري فحص ${targets.length} مسلسلا عبر TVmaze...`;
      let foundNew = 0;
      for (const s of targets) {
        try {
          const r = await fetchWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(s.title)}&embed=nextepisode`, 10000);
          if (!r.ok) continue;
          const d = await r.json();
          const ne = d._embedded?.nextepisode;
          if (ne && ne.airdate) {
            const hasNew = Number(ne.season) > (Number(s.season) || 1);
            if (hasNew) foundNew++;
            prefs.radarCache[s.id] = {
              title: s.title,
              airdate: ne.airdate,
              airstamp: new Date(ne.airdate).getTime(),
              epLabel: `S${String(ne.season).padStart(2,"0")}E${String(ne.number||0).padStart(2,"0")} — ${ne.name || ""}`,
              hasNew
            };
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }
      savePrefs(false);
      renderReleaseCalendarList();
      if (stEl) stEl.textContent = `اكتمل الفحص! تم اكتشاف ${foundNew} مواسم جديدة.`;
      showToast(`اكتمل فحص الرادار (${foundNew} مواسم جديدة)`);
    }
    document.getElementById("openReleaseCalBtn")?.addEventListener("click", () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      renderReleaseCalendarList();
      openModal("releaseCalModal");
    });
    document.getElementById("scanRadarBtn")?.addEventListener("click", scanLibraryRadar);
    document.addEventListener("click", (e) => {
      const ct = e.target.closest("[data-caltab]");
      if (ct) {
        _calTab = ct.dataset.caltab;
        document.querySelectorAll("[data-caltab]").forEach((b) => b.classList.toggle("active", b === ct));
        renderReleaseCalendarList();
      }
    });

    // 6. Taste Engine ("لك خصيصا") in Discover Cinema Rows
    function getTasteProfile() {
      const genreScore = {};
      const platScore = {};
      for (const s of state.series) {
        const w = s.favorite ? 3 : ((Number(s.personalRating) || Number(s.rating) || 0) >= 8 ? 2 : 1);
        if (s.platform && s.platform !== "Other") platScore[s.platform] = (platScore[s.platform] || 0) + w;
        if (s.genre) String(s.genre).split(/[,/]/).forEach((g) => {
          const gg = g.trim();
          if (gg) genreScore[gg] = (genreScore[gg] || 0) + w;
        });
      }
      return { genreScore, platScore };
    }
    function computeMatchScore(item, profile) {
      let raw = (Number(item.rating) || 6.5) * 7;
      if (item.platform && profile.platScore[item.platform]) raw += Math.min(14, profile.platScore[item.platform] * 2);
      if (Array.isArray(item.genres)) {
        for (const g of item.genres) {
          if (profile.genreScore[g]) raw += Math.min(10, profile.genreScore[g] * 2);
        }
      }
      return Math.min(99, Math.max(62, Math.round(raw)));
    }
    if (typeof renderDiscoverCinemaRows === "function") {
      const _origRowsV150 = renderDiscoverCinemaRows;
      renderDiscoverCinemaRows = function() {
        _origRowsV150();
        const wrap = document.getElementById("discoverRowsWrap");
        if (!wrap || discoverState.viewMode !== "rows" || discoverState.loading) return;
        const prof = getTasteProfile();
        const candidates = discoverState.items
          .filter((x) => !isSeriesInLibrary(x.title) && !getDismissedSet().has(x.tvmazeId))
          .map((x) => ({ ...x, _match: computeMatchScore(x, prof) }))
          .sort((a, b) => b._match - a._match)
          .slice(0, 18);
        if (candidates.length >= 3 && !document.getElementById("dtrack-foryou")) {
          const sec = document.createElement("section");
          sec.className = "d-cinema-row";
          sec.innerHTML = `<div class="d-cinema-row-head">
              <div class="d-cinema-row-title">لك خصيصا — توافق مع ذوقك <span class="d-cinema-row-count">(${candidates.length})</span></div>
              <div class="d-cinema-row-nav">
                <button type="button" aria-label="تمرير القائمة" class="d-row-arrow" data-rowscroll="dtrack-foryou" data-dir="right">›</button>
                <button type="button" aria-label="تمرير القائمة" class="d-row-arrow" data-rowscroll="dtrack-foryou" data-dir="left">‹</button>
              </div>
            </div>
            <div class="d-cinema-track" id="dtrack-foryou">
              ${candidates.map((item) => {
                const html = buildDiscoverCardMarkup(item);
                return html.replace('<button type="button" class="d-dismiss-mini" aria-label="إخفاء العمل"', `<div class="d-match-pill">توافق ${item._match}%</div><button type="button" class="d-dismiss-mini" aria-label="إخفاء العمل"`);
              }).join("")}
            </div>`;
          wrap.prepend(sec);
        }
      };
    }

    // 7. Cast, Similar Shows & Inline Trailer Player inside #discoverDetailModal
    const _castCache = new Map();
    async function loadDiscoverCastAndExtras(item) {
      if (!item) return;
      // Add Trailer button in #ddActions
      const acts = document.getElementById("ddActions");
      if (acts && !acts.querySelector("#ddTrailerBtn")) {
        const tb = document.createElement("button");
        tb.type = "button";
        tb.id = "ddTrailerBtn";
        tb.className = "btn btn-sm";
        tb.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style="margin-inline-end:4px;vertical-align:-2px;"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>الإعلان الرسمي';
        tb.onclick = () => openTrailerModal(item.title);
        acts.querySelectorAll("a").forEach((a) => { if (a.textContent.includes("YouTube") || a.textContent.includes("الإعلان")) a.style.display = "none"; });
        acts.appendChild(tb);
      }
      // Similar shows
      const simSec = document.getElementById("ddSimilarSection");
      const simStrip = document.getElementById("ddSimilarStrip");
      if (simSec && simStrip) {
        const sims = discoverState.items.filter((x) => {
          if (x.tvmazeId === item.tvmazeId) return false;
          const sharedG = (x.genres || []).some((g) => (item.genres || []).includes(g));
          return sharedG || (item.platform && x.platform === item.platform);
        }).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 10);
        if (sims.length) {
          simSec.style.display = "block";
          simStrip.innerHTML = sims.map((s) => `<div class="dd-sim-card" data-simopen="${s.tvmazeId}">
            ${s.coverFull ? `<img decoding="async" src="${esc(s.coverFull)}" alt="${esc(s.title)}" loading="lazy" />` : `<div class="poster-fallback" style="aspect-ratio:2/3;font-size:0.65rem;">${esc(s.title)}</div>`}
            <div class="dd-sim-body">
              <div class="dd-sim-title" title="${esc(s.title)}">${esc(s.title)}</div>
              <button type="button" class="btn btn-primary btn-sm" style="padding:3px 6px;font-size:0.65rem;" data-dquickadd="${s.tvmazeId}">+ إضافة</button>
            </div>
          </div>`).join("");
        } else {
          simSec.style.display = "none";
        }
      }
      // Cast from TVmaze
      const castSec = document.getElementById("ddCastSection");
      const castStrip = document.getElementById("ddCastStrip");
      if (castSec && castStrip) {
        let cast = _castCache.get(item.tvmazeId);
        if (!cast) {
          castSec.style.display = "block";
          castStrip.innerHTML = Array.from({length: 6}).map(() => `<div style="flex:0 0 92px;text-align:center;"><div class="shimmer-block" style="width:72px;height:72px;border-radius:50%;margin:0 auto 6px;"></div><div class="shimmer-block" style="height:10px;width:70%;margin:0 auto;"></div></div>`).join("");
          try {
            const r = await fetchWithTimeout(`https://api.tvmaze.com/shows/${item.tvmazeId}/cast`, 10000);
            if (r.ok) {
              cast = (await r.json()).slice(0, 12);
              _castCache.set(item.tvmazeId, cast);
            }
          } catch (e) { cast = []; }
        }
        if (cast && cast.length) {
          castSec.style.display = "block";
          castStrip.innerHTML = cast.map((c) => {
            const name = c.person?.name || "";
            const ch = c.character?.name || "";
            const img = c.person?.image?.medium || "";
            return `<div class="dd-cast-card" data-castsearch="${esc(name)}">
              ${img ? `<img decoding="async" class="dd-cast-img" src="${esc(img)}" alt="${esc(name)}" loading="lazy" />` : `<div class="dd-cast-img" style="display:grid;place-items:center;font-weight:800;">${esc(name.slice(0,1))}</div>`}
              <div class="dd-cast-name">${esc(name)}</div>
              <div class="dd-cast-char">${esc(ch)}</div>
            </div>`;
          }).join("");
        } else {
          castSec.style.display = "none";
        }
      }
    }
    let _trailerReqId = 0;
    async function openTrailerModal(title) {
      const _tReq = ++_trailerReqId;
      document.getElementById("trailerModalTitle").textContent = `الإعلان الرسمي — ${title}`;
      const wrap = document.getElementById("trailerFrameContainer");
      const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(title + " official trailer")}`;
      wrap.innerHTML = `<div style="padding:14px;text-align:center;color:var(--text-muted);font-size:0.84rem;">جاري البحث عن الإعلان الرسمي...</div>`;
      openModal("trailerModal");
      if (prefs.tmdbKey) {
        try {
          const hit = await fetchFromTMDB(title);
          if (hit && hit.id) {
            const vr = await fetchWithTimeout(`https://api.themoviedb.org/3/tv/${hit.id}/videos?api_key=${encodeURIComponent(prefs.tmdbKey)}`, 12000);
            if (vr.ok) {
              const vd = await vr.json();
              const tr = (vd.results || []).find((v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")) || (vd.results || []).find((v) => v.site === "YouTube");
              if (tr && tr.key) {
                if (_tReq !== _trailerReqId || !document.getElementById("trailerModal")?.classList.contains("open")) return;
                wrap.innerHTML = `<div class="trailer-frame-wrap"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(tr.key)}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
                return;
              }
            }
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }
      wrap.innerHTML = `<div style="padding:20px;text-align:center;">
        <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px;">للتشغيل المباشر داخل التطبيق أضف مفتاح TMDB في الإعدادات، أو افتح الإعلان مباشرة على YouTube:</p>
        <a class="btn btn-primary" href="${esc(ytSearchUrl)}" target="_blank" rel="noopener noreferrer">مشاهدة الإعلان على YouTube ↗</a>
      </div>`;
    }
    if (typeof openDiscoverDetail === "function") {
      const _origOpenDDV150 = openDiscoverDetail;
      openDiscoverDetail = function(id) {
        _origOpenDDV150(id);
        const item = discoverState.items.find((x) => x.tvmazeId === Number(id)) || discoverState.remoteItems.find((x) => x.tvmazeId === Number(id));
        if (item) loadDiscoverCastAndExtras(item);
      };
    }
    document.addEventListener("click", (e) => {
      const sim = e.target.closest("[data-simopen]");
      if (sim && !e.target.closest("[data-dquickadd]")) {
        openDiscoverDetail(Number(sim.dataset.simopen));
        return;
      }
      const cs = e.target.closest("[data-castsearch]");
      if (cs) {
        const q = cs.dataset.castsearch;
        closeModal("discoverDetailModal");
        const si = document.getElementById("discoverSearchInput");
        if (si) si.value = q;
        if (typeof runRemoteDiscoverSearch === "function") runRemoteDiscoverSearch(q);
      }
    });

    // 8. Command Palette (Ctrl+K)
    function renderCmdK(query = "") {
      const list = document.getElementById("cmdKList");
      if (!list) return;
      const qRaw = String(query || "").trim();
      const nq = window.shNormSearch ? window.shNormSearch(qRaw) : qRaw.toLowerCase();
      const actions = [
        { type: "action", badge: "أمر", label: "إضافة مسلسل جديد", sub: "إدخال يدوي أو جلب تلقائي من TVmaze", run: () => document.getElementById("openAddBtn")?.click() },
        { type: "action", badge: "أمر", label: "قسم الأفلام", sub: "مكتبة الأفلام واستكشاف TMDB", run: () => document.getElementById("navMoviesBtn")?.click() },
        { type: "action", badge: "أمر", label: "قادمة قريبا", sub: "الحلقات والمواسم والأفلام القادمة", run: () => document.getElementById("navUpcomingBtn")?.click() },
        { type: "action", badge: "أمر", label: "فتح المسلسلات", sub: "تصفح الأرشيف وصفوف السينما", run: () => document.getElementById("openDiscoverBtn")?.click() },
        { type: "action", badge: "أمر", label: "تصدير نسخة احتياطية (JSON)", sub: "تنزيل بيانات مكتبتك فورا", run: () => document.getElementById("exportJsonBtn")?.click() },
        { type: "action", badge: "أمر", label: "تقويم الحلقات والرادار", sub: "مواعيد الحلقات والمواسم الجديدة", run: () => { renderReleaseCalendarList(); openModal("releaseCalModal"); } },
        { type: "action", badge: "أمر", label: "القوائم المخصصة", sub: "إنشاء وتنظيم قوائمك", run: () => { renderCollectionsManager(); openModal("collectionsModal"); } },
        { type: "action", badge: "أمر", label: "الساعات والأهداف السنوية", sub: "حاسبة وقت المشاهدة", run: () => openGoalsModal() },
        { type: "action", badge: "أمر", label: "ماذا أشاهد الليلة؟", sub: "اقتراح ذكي من قائمتك", run: () => document.getElementById("openPickerBtn")?.click() },
        { type: "action", badge: "أمر", label: "مقارنة مسلسلين", sub: "مقارنة سريعة جنبا إلى جنب", run: () => window.shOpenCompareModal?.() },
        { type: "action", badge: "أمر", label: "الجدول الزمني للسنوات", sub: "مسلسلات وأفلام مرتبة حسب السنة", run: () => window.shOpenTimelineModal?.() },
        { type: "action", badge: "أمر", label: "إحصائياتي وحصاد شاشتي", sub: "خريطة النشاط وتوزيع المنصات وPNG", run: () => window.shOpenAnalyticsModal?.() },
        { type: "action", badge: "أمر", label: "كشف التكرارات", sub: "فحص ودمج الأعمال المكررة", run: () => document.getElementById("shFindDupesBtn")?.click() },
        { type: "action", badge: "أمر", label: "سجل الأخطاء والتشخيص", sub: "عرض ونسخ آخر الأخطاء", run: () => document.getElementById("shOpenErrorLogBtn")?.click() },
        { type: "action", badge: "أمر", label: "أعمال مشابهة لما أعجبك", sub: "اقتراحات من أعلى تقييماتك", run: () => { const gs = window.shGetTopGenreHints?.() || []; document.getElementById("openDiscoverBtn")?.click(); if (gs[0]) setTimeout(() => { showToast(`توصية حسب ذوقك: ${gs.join(" • ")}`); }, 200); } },
        { type: "action", badge: "أمر", label: "مولد بطاقة المشاركة", sub: "تصدير صورة PNG لأفضل أعمالك", run: () => openModal("shareCardModal") },
        { type: "action", badge: "أمر", label: "استيراد CSV (IMDb / Trakt)", sub: "إضافة تاريخك وتقييماتك", run: () => openModal("csvImportModal") },
        { type: "action", badge: "أمر", label: "فتح الإعدادات والمظهر", sub: "الألوان والمزامنة", run: () => document.getElementById("openSettingsBtn")?.click() }
      ];
      const matchesAct = actions.filter((a) => !nq || window.shMatchesQuery(`${a.label} ${a.sub}`, nq));
      const matchesSeries = nq ? state.series
        .filter((s) => window.shMatchesQuery(_shSeriesHaystack(s), nq))
        .sort((a, b) => _shTitleScore(b.title, nq) - _shTitleScore(a.title, nq))
        .slice(0, 10)
        .map((s) => {
          const stLbl = (STATUS_LABELS[s.status] && STATUS_LABELS[s.status].label) || s.status;
          const seTxt = (s.status === "watching" && Number(s.episode) > 0) ? ` • م${Number(s.season)||1} ح${Number(s.episode)}` : "";
          return {
            type: "series",
            badge: "مسلسل",
            label: s.title,
            sub: `${stLbl}${seTxt}${s.platform && s.platform !== "Other" ? " • " + s.platform : ""}${s.year ? " • " + s.year : ""}`,
            run: () => {
              window.shAddRecentSearch(qRaw);
              if (typeof openEditModal === "function") openEditModal(s.id);
            }
          };
        }) : [];

      let matchesMovies = [];
      if (nq) {
        let mvArr = [];
        try {
          if (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) mvArr = _mvState.movies;
          else {
            const mvRaw = localStorage.getItem("shashati_movies_v1");
            const parsed = mvRaw ? JSON.parse(mvRaw) : [];
            if (Array.isArray(parsed)) mvArr = parsed;
          }
        } catch (_) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", _); }
        matchesMovies = mvArr
          .filter((m) => m && window.shMatchesQuery(`${m.title || ""} ${m.originalTitle || ""} ${m.year || ""} ${m.director || ""} ${(m.genres || []).join(" ")} ${m.notes || ""}`, nq))
          .sort((a, b) => _shTitleScore(b.title, nq) - _shTitleScore(a.title, nq))
          .slice(0, 6)
          .map((m) => ({
            type: "movie",
            badge: "فيلم",
            label: m.title,
            sub: `${m.status === "completed" ? "مكتمل" : m.status === "watching" ? "أشاهده" : m.status === "dropped" ? "متوقف" : "في الانتظار"}${m.year ? " • " + m.year : ""}`,
            run: () => {
              window.shAddRecentSearch(qRaw);
              document.getElementById("navMoviesBtn")?.click();
              setTimeout(() => {
                if (typeof openMovieEditModal === "function") openMovieEditModal(m);
                else if (typeof openMovieDetail === "function") openMovieDetail(m);
              }, 120);
            }
          }));
      }

      const onlineActions = qRaw.length >= 2 ? [
        {
          type: "online",
          badge: "TVmaze",
          label: `بحث عن «${qRaw}» في استكشاف المسلسلات`,
          sub: "نتائج خارج المكتبة ↗",
          run: () => {
            window.shAddRecentSearch(qRaw);
            document.getElementById("openDiscoverBtn")?.click();
            setTimeout(() => {
              const di = document.getElementById("discoverSearchInput");
              if (di) {
                di.value = qRaw;
                di.dispatchEvent(new Event("input", { bubbles: true }));
              }
            }, 140);
          }
        },
        {
          type: "online",
          badge: "شخص",
          label: `بحث عن الممثل أو المخرج «${qRaw}» في TMDB`,
          sub: "أعمال الفنان ↗",
          run: () => {
            window.shAddRecentSearch(qRaw);
            if (typeof syncTopbarSegmented === "function") syncTopbarSegmented("movies");
            if (typeof switchMoviesTab === "function") switchMoviesTab("explore");
            const es = document.getElementById("mvExploreSearch");
            if (es) { es.value = qRaw; es.dispatchEvent(new Event("input", { bubbles: true })); }
          }
        },
        {
          type: "online",
          badge: "TMDB",
          label: `بحث عن «${qRaw}» في استكشاف الأفلام`,
          sub: "نتائج خارج المكتبة ↗",
          run: () => {
            window.shAddRecentSearch(qRaw);
            if (typeof syncTopbarSegmented === "function") syncTopbarSegmented("movies");
            if (typeof _mvState !== "undefined") { _mvState.personId = ""; _mvState.personName = ""; _mvState.exploreQuery = qRaw; }
            const es = document.getElementById("mvExploreSearch");
            if (es) es.value = qRaw;
            if (typeof switchMoviesTab === "function") switchMoviesTab("explore");
            if (typeof loadMoviesExplore === "function") loadMoviesExplore(true, false);
          }
        }
      ] : [];

      const all = nq
        ? [...matchesSeries, ...matchesMovies, ...matchesAct, ...onlineActions]
        : matchesAct;

      let recentHtml = "";
      if (!nq) {
        const rec = window.shGetRecentSearches ? window.shGetRecentSearches() : [];
        if (rec.length) {
          recentHtml = `<div class="cmdk-recent-wrap">
            <span class="cmdk-recent-lbl">عمليات بحث أخيرة:</span>
            ${rec.map((r) => `<button type="button" class="cmdk-recent-chip" data-cmdk-recent="${esc(r)}">${esc(r)}</button>`).join("")}
            <button type="button" class="cmdk-recent-clear" id="cmdkRecentClearBtn">مسح</button>
          </div>`;
        }
      }

      list.innerHTML = recentHtml + (all.map((it, i) => {
        const cls = it.type === "series" ? "is-series" : it.type === "movie" ? "is-movie" : it.type === "online" ? "is-online" : "is-action";
        const titleHtml = (nq && it.type !== "online") ? window.shHighlightMatch(it.label, qRaw) : esc(it.label);
        return `<button type="button" class="cmdk-item" data-cmdi="${i}">
          <span class="cmdk-item-main">
            <span class="cmdk-badge ${cls}">${esc(it.badge || "أمر")}</span>
            <span class="cmdk-item-title" dir="auto">${titleHtml}</span>
          </span>
          <span class="cmdk-sub">${esc(it.sub)}</span>
        </button>`;
      }).join("") || `<div style="padding:14px;color:var(--text-muted);text-align:center;">لا توجد نتائج مطابقة</div>`);

      window._cmdKItems = all;
      if (typeof _cmdKActiveIdx !== "undefined") {
        _cmdKActiveIdx = (nq && all.length) ? 0 : -1;
        if (typeof syncCmdKActive === "function") syncCmdKActive();
      }
    }
    document.getElementById("openCmdKBtn")?.addEventListener("click", () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      renderCmdK("");
      openModal("cmdKModal");
      setTimeout(() => document.getElementById("cmdKInput")?.focus(), 80);
    });
    let _cmdKT = null; document.getElementById("cmdKInput")?.addEventListener("input", (e) => { clearTimeout(_cmdKT); const v = e.target.value; _cmdKT = setTimeout(() => renderCmdK(v), 120); });
    document.getElementById("cmdKList")?.addEventListener("click", (e) => {
      if (e.target.closest("#cmdkRecentClearBtn")) {
        e.stopPropagation();
        window.shClearRecentSearches();
        renderCmdK("");
        document.getElementById("cmdKInput")?.focus();
        return;
      }
      const rec = e.target.closest("[data-cmdk-recent]");
      if (rec) {
        e.stopPropagation();
        const inp = document.getElementById("cmdKInput");
        if (inp) { inp.value = rec.dataset.cmdkRecent; renderCmdK(inp.value); inp.focus(); }
        return;
      }
      const btn = e.target.closest("[data-cmdi]");
      if (!btn || !window._cmdKItems) return;
      const item = window._cmdKItems[Number(btn.dataset.cmdi)];
      closeModal("cmdKModal");
      item?.run();
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        renderCmdK("");
        openModal("cmdKModal");
        setTimeout(() => document.getElementById("cmdKInput")?.focus(), 80);
      }
    });

    // 9. CSV Import (IMDb / Trakt)
    function parseCsvLine(line) {
      const out = []; let cur = ""; let inQ = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') inQ = !inQ;
        else if (ch === "," && !inQ) { out.push(cur); cur = ""; }
        else cur += ch;
      }
      out.push(cur);
      return out;
    }
    document.getElementById("openCsvImportBtn")?.addEventListener("click", () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      openModal("csvImportModal");
    });
    document.getElementById("runCsvImportBtn")?.addEventListener("click", async () => {
      const f = document.getElementById("csvFileInput")?.files?.[0];
      const res = document.getElementById("csvImportResult");
      if (!f) { if (res) res.textContent = "اختر ملف CSV أولا."; return; }
      const txt = await f.text();
      const lines = txt.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) { if (res) res.textContent = "الملف فارغ أو غير صالح."; return; }
      const headers = parseCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
      const titleIdx = headers.findIndex((h) => h === "title" || h === "name" || h === "show");
      const rateIdx = headers.findIndex((h) => h.includes("your rating") || h === "rating" || h === "user_rating");
      const yearIdx = headers.findIndex((h) => h === "year");
      const defStatus = document.getElementById("csvDefaultStatus")?.value || "planned";
      if (titleIdx === -1) { if (res) res.textContent = "لم يتم العثور على عمود العنوان (Title) في الملف."; return; }
      const existing = new Set(state.series.map((s) => String(s.title || "").trim().toLowerCase()));
      let added = 0, skipped = 0;
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        const title = (cols[titleIdx] || "").trim();
        if (!title) continue;
        if (existing.has(title.toLowerCase())) { skipped++; continue; }
        const pr = rateIdx >= 0 ? (parseFloat(cols[rateIdx]) || 0) : 0;
        const yr = yearIdx >= 0 ? (cols[yearIdx] || "").trim() : "";
        state.series.push({
          id: "csv_" + Date.now() + "_" + i,
          title, platform: "Other", status: defStatus, season: 1, episode: 0,
          year: yr, rating: 0, personalRating: pr > 0 ? pr : undefined,
          notes: "مستورد عبر CSV", updatedAt: Date.now()
        });
        existing.add(title.toLowerCase());
        added++;
      }
      saveState();
      renderAll();
      if (res) res.innerHTML = `<strong style="color:var(--sh-mint-text);">تم بنجاح!</strong> تمت إضافة <strong>${added}</strong> مسلسلا جديدا، وتخطي <strong>${skipped}</strong> مكررا.`;
      showToast(`تم استيراد ${added} مسلسلا من CSV`);
    });

    // 10. Shareable Card Generator (Canvas PNG)
    async function generateShareCard() {
      try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("sync", e); }
      const mode = document.getElementById("shareCardMode")?.value || "top5";
      const fmt = document.getElementById("shareCardFormat")?.value || "square";
      const W = 1080, H = fmt === "story" ? 1920 : 1080;
      const canvas = document.getElementById("shareCardCanvas");
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#1c1512"); grad.addColorStop(1, "#0d0907");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(212,175,122,0.45)"; ctx.lineWidth = 6; ctx.strokeRect(44, 44, W - 88, H - 88);

      ctx.textAlign = "right";
      ctx.fillStyle = "#d4af7a";
      ctx.font = "bold 62px 'IBM Plex Sans Arabic', sans-serif";
      ctx.fillText(mode === "latest" ? "أحدث إضافاتي في شاشتي" : "أفضل مسلسلاتي في شاشتي", W - 96, fmt === "story" ? 210 : 150);
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.font = "34px 'IBM Plex Sans Arabic', sans-serif";
      ctx.fillText(`إجمالي مكتبتي: ${state.series.length} مسلسلا`, W - 96, fmt === "story" ? 275 : 208);

      const top5 = mode === "latest"
        ? [...state.series].sort((a, b) => (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0)).slice(0, 5)
        : [...state.series].sort((a, b) => (Number(b.personalRating || b.rating) || 0) - (Number(a.personalRating || a.rating) || 0)).slice(0, 5);
      const startY = fmt === "story" ? 440 : 320;
      const gapY = fmt === "story" ? 220 : 132;
      top5.forEach((s, idx) => {
        const y = startY + idx * gapY;
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fillRect(90, y - 62, W - 180, gapY - 22);
        ctx.fillStyle = "#d4af7a";
        ctx.font = "bold 46px sans-serif";
        ctx.fillText(`${idx + 1}.`, W - 120, y);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 40px 'IBM Plex Sans Arabic', sans-serif";
        ctx.fillText(String(s.title).slice(0, 32), W - 180, y);
        const rt = Number(s.personalRating || s.rating || 0);
        if (rt > 0) {
          ctx.textAlign = "left";
          ctx.fillStyle = "#f3c87b";
          ctx.font = "bold 36px sans-serif";
          ctx.fillText(`★ ${rt.toFixed(1)}`, 125, y);
          ctx.textAlign = "right";
        }
      });

      ctx.fillStyle = "rgba(212,175,122,0.85)";
      ctx.font = "30px 'IBM Plex Sans Arabic', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("شاشتي — Fahd-xx.github.io/Fh", W / 2, H - 82);

      const dataUrl = canvas.toDataURL("image/png");
      const prev = document.getElementById("shareCardPreview");
      const dl = document.getElementById("dlShareCardBtn");
      prev.src = dataUrl; prev.style.display = "block";
      dl.style.display = "inline-flex";
      dl.onclick = () => {
        const a = document.createElement("a");
        a.href = dataUrl; a.download = `shashati-top5-${fmt}.png`; a.click();
      };
    }
    document.getElementById("openShareCardBtn")?.addEventListener("click", () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      openModal("shareCardModal");
    });
    document.getElementById("genShareCardBtn")?.addEventListener("click", generateShareCard);

    // 11. Full Offline Snapshot (Cache API posters)
    document.getElementById("cacheOfflineBtn")?.addEventListener("click", async () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      if (!("caches" in window)) { showToast("المتصفح لا يدعم تخزين Cache API."); return; }
      const covers = state.series.map((s) => s.cover).filter((u) => u && u.startsWith("http")).slice(0, 120);
      showToast(`جاري حفظ ${covers.length} غلافا للعمل بدون إنترنت...`);
      try {
        const cache = await caches.open("shashati-posters-v1");
        let ok = 0;
        await Promise.allSettled(covers.map(async (u) => {
          try { await cache.add(new Request(u, { mode: "no-cors" })); ok++; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("sync", e); }
        }));
        showToast(`تم حفظ ${ok} غلافا بنجاح! مكتبتك جاهزة بدون إنترنت.`);
      } catch (e) {
        showToast("تعذر إتمام التخزين دون إنترنت.");
      }
    });

    // Hook into renderAll so Continue Watching, Collections & Table View always stay fresh
    const _origRenderAllV150 = renderAll;
    renderAll = function() {
      _origRenderAllV150();
      renderContinueWatchingStrip();
      renderCollectionsBar();
      renderTableViewIfActive();
    };


    // === Release v1.5.1: Polish Handlers ===
    // Collections: remove single item & rename
    document.addEventListener("click", (e) => {
      const rem = e.target.closest("[data-colremove]");
      if (rem) {
        const [colId, sId] = rem.dataset.colremove.split("|");
        const col = (prefs.collections || []).find((c) => c.id === colId);
        if (col) {
          col.ids = col.ids.filter((x) => String(x) !== String(sId));
          savePrefs(false);
          renderCollectionsManager();
          renderCollectionsBar();
          if (typeof scheduleGistPush === "function") scheduleGistPush();
        }
        return;
      }
      const ren = e.target.closest("[data-colrename]");
      if (ren) {
        const col = (prefs.collections || []).find((c) => c.id === ren.dataset.colrename);
        if (!col) return;
        const card = ren.closest("div[style*='border-radius:12px']");
        if (!card || card.querySelector(".col-rename-row")) return;
        const row = document.createElement("div");
        row.className = "col-rename-row";
        row.style.cssText = "display:flex;gap:6px;margin-bottom:8px;";
        row.innerHTML = `<input type="text" class="discover-search" style="flex:1;padding:5px 10px;font-size:0.8rem;" value="${esc(col.name)}" />
          <button type="button" class="btn btn-primary btn-sm" data-colsave>حفظ</button>`;
        card.prepend(row);
        const inp = row.querySelector("input");
        inp.focus();
        row.querySelector("[data-colsave]").onclick = () => {
          const v = inp.value.trim();
          if (v) {
            col.name = v;
            savePrefs(false);
            renderCollectionsManager();
            renderCollectionsBar();
            if (typeof scheduleGistPush === "function") scheduleGistPush();
          } else {
            row.remove();
          }
        };
        return;
      }
    });

    // Discover Detail Modal: status selector before adding
    if (typeof loadDiscoverCastAndExtras === "function") {
      const _origExtrasV151 = loadDiscoverCastAndExtras;
      loadDiscoverCastAndExtras = async function(item) {
        await _origExtrasV151(item);
        const acts = document.getElementById("ddActions");
        if (acts && item && !isSeriesInLibrary(item.title) && !acts.querySelector("#ddStatusPickerWrap")) {
          const w = document.createElement("span");
          w.id = "ddStatusPickerWrap";
          w.style.cssText = "display:inline-flex;gap:6px;align-items:center;";
          w.innerHTML = `<select id="ddStatusSelect" aria-label="حالة المشاهدة" class="sort-select" style="padding:5px 8px;font-size:0.75rem;">
              <option value="planned">في خطتي</option>
              <option value="watching">أشاهده الآن</option>
              <option value="completed">مكتمل</option>
            </select>
            <button type="button" class="btn btn-primary btn-sm" id="ddAddWithStatusBtn">إضافة بالحالة</button>`;
          acts.prepend(w);
          w.querySelector("#ddAddWithStatusBtn").onclick = () => {
            const st = w.querySelector("#ddStatusSelect").value || "planned";
            if (typeof addDiscoverShow === "function") {
              addDiscoverShow(item.tvmazeId, st);
              w.remove();
            }
          };
        }
      };
    }

    // CSV: show auto-fetch covers button after import
    document.getElementById("runCsvImportBtn")?.addEventListener("click", () => {
      setTimeout(() => {
        const b = document.getElementById("csvFetchCoversBtn");
        if (b) b.style.display = "inline-flex";
      }, 600);
    });
    document.getElementById("csvFetchCoversBtn")?.addEventListener("click", () => {
      closeModal("csvImportModal");
      if (typeof runBatchSync === "function") {
        showToast("جاري جلب الأغلفة من TVmaze للمسلسلات المستوردة...");
        runBatchSync();
      }
    });

    // Command Palette: ArrowUp / ArrowDown / Enter keyboard navigation
    let _cmdKActiveIdx = -1;
    function syncCmdKActive() {
      const items = document.querySelectorAll("#cmdKList .cmdk-item");
      items.forEach((el, i) => {
        const on = i === _cmdKActiveIdx;
        el.classList.toggle("active", on);
        if (on) el.scrollIntoView({ block: "nearest" });
      });
    }
    document.getElementById("cmdKInput")?.addEventListener("keydown", (e) => {
      const items = document.querySelectorAll("#cmdKList .cmdk-item");
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        _cmdKActiveIdx = (_cmdKActiveIdx + 1) % items.length;
        syncCmdKActive();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        _cmdKActiveIdx = (_cmdKActiveIdx - 1 + items.length) % items.length;
        syncCmdKActive();
      } else if (e.key === "Enter" && window._cmdKItems?.length) {
        const pickIdx = _cmdKActiveIdx >= 0 ? _cmdKActiveIdx : 0;
        const chosen = window._cmdKItems[pickIdx];
        if (!chosen) return;
        e.preventDefault();
        closeModal("cmdKModal");
        _cmdKActiveIdx = -1;
        chosen.run();
      }
    });
    document.getElementById("cmdKInput")?.addEventListener("input", () => { _cmdKActiveIdx = 0; syncCmdKActive(); });




    // === Fluid UX Polish JS: Discover Search Clear & Shortcuts (?) ===
    const dsi = document.getElementById("discoverSearchInput");
    const dsc = document.getElementById("discoverSearchClearBtn");
    function syncDsc() { if (dsc && dsi) dsc.classList.toggle("show", Boolean(dsi.value.trim())); }
    dsi?.addEventListener("input", syncDsc);
    dsc?.addEventListener("click", () => {
      if (!dsi) return;
      dsi.value = "";
      discoverState.query = "";
      discoverState.isRemoteMode = false;
      syncDsc();
      dsi.focus();
      renderDiscover();
    });

    document.getElementById("openShortcutsBtn")?.addEventListener("click", () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      openModal("shortcutsModal");
    });
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "?") {
        e.preventDefault();
        openModal("shortcutsModal");
      }
    });


    // === Release v1.6.0: Scroll Progress Bar, Library Search Clear, "/" Shortcut, Quick Backup ===
    const _spb = document.getElementById("scrollProgressBar");
    function updateScrollProgress() {
      if (!_spb) return;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / docH) * 100));
      _spb.style.width = pct.toFixed(1) + "%";
    }
    window.addEventListener("scroll", updateScrollProgress, { passive: true });

    const _libSi = document.getElementById("searchInput");
    const _libClr = document.getElementById("libSearchClearBtn");
    function syncLibClear() { if (_libClr && _libSi) _libClr.classList.toggle("show", Boolean(_libSi.value.trim())); }
    _libSi?.addEventListener("input", syncLibClear);
    _libClr?.addEventListener("click", () => {
      if (!_libSi) return;
      _libSi.value = "";
      state.search = "";
      syncLibClear();
      const _sd = document.getElementById("shMainSearchDrop");
      if (_sd) { _sd.classList.remove("is-open"); _sd.innerHTML = ""; }
      _libSi.setAttribute("aria-expanded", "false");
      _libSi.focus();
      renderAll();
    });
    _libSi?.addEventListener("keydown", (e) => {
      const _sd = document.getElementById("shMainSearchDrop");
      if (e.key === "Enter" && _libSi.value.trim().length >= 2) {
        window.shAddRecentSearch(_libSi.value.trim());
        if (_sd) _sd.classList.remove("is-open");
        _libSi.setAttribute("aria-expanded", "false");
      } else if (e.key === "Escape") {
        if (_sd && _sd.classList.contains("is-open")) { _sd.classList.remove("is-open"); _libSi.setAttribute("aria-expanded", "false"); e.stopPropagation(); }
      }
    });

    document.getElementById("quickBackupBtn")?.addEventListener("click", () => {
      document.getElementById("topbarMoreMenu")?.classList.remove("open");
      if (typeof buildBackupObject === "function") {
        const blob = new Blob([JSON.stringify(buildBackupObject(), null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `shashati-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        showToast("تم تحميل النسخة الاحتياطية بنجاح");
      } else {
        const blob = new Blob([JSON.stringify({ app: "Shashati", version: APP_VERSION, exportedAt: new Date().toISOString(), prefs: getSafeExportPrefs(), series: state.series, movies: (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) ? _mvState.movies : [] }, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `shashati-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        showToast("تم تحميل النسخة الاحتياطية بنجاح");
      }
    });


    // === Release v1.6.1: Live Search Filter inside Settings ===
    const _sfv = document.getElementById("settingsFooterVer");
    if (_sfv && typeof APP_VERSION !== "undefined") _sfv.textContent = "v" + APP_VERSION;
    const _sqInp = document.getElementById("settingsQuickSearch");
    const _applySettingsFilter = () => {
      if (!_sqInp) return;
      const q = (_sqInp.value || "").trim().toLowerCase();
      const contentEl = document.querySelector("#settingsModal .settings-content");
      const itemSel = ".theme-card, .layout-card, .layout-pick-card, .font-card, .settings-card, .toggle-row, .backup-option";
      let activeMatches = 0;
      document.querySelectorAll("#settingsModal .s-panel").forEach((panel) => {
        const isActive = panel.classList.contains("active");
        const items = panel.querySelectorAll(itemSel);
        let panelShown = 0;
        items.forEach((card) => {
          const hit = !q || window.shMatchesQuery(card.textContent, q);
          card.style.display = hit ? "" : "none";
          if (hit) panelShown++;
        });
        panel.querySelectorAll(".settings-section-head").forEach((head) => {
          if (!q) { head.style.display = ""; return; }
          let next = head.nextElementSibling;
          let anyVisible = false;
          while (next && !next.classList.contains("settings-section-head")) {
            if (next.matches && next.matches(itemSel) && next.style.display !== "none") { anyVisible = true; break; }
            if (next.querySelector && Array.from(next.querySelectorAll(itemSel)).some((c) => c.style.display !== "none")) { anyVisible = true; break; }
            next = next.nextElementSibling;
          }
          head.style.display = anyVisible ? "" : "none";
        });
        if (isActive) activeMatches = panelShown;
      });
      if (contentEl) {
        let emptyEl = document.getElementById("shSettingsSearchEmpty");
        if (!emptyEl) {
          emptyEl = document.createElement("div");
          emptyEl.id = "shSettingsSearchEmpty";
          emptyEl.className = "sh-settings-empty";
          contentEl.appendChild(emptyEl);
        }
        if (q && activeMatches === 0) {
          emptyEl.textContent = `لا توجد إعدادات مطابقة لـ «${_sqInp.value.trim()}» في هذا التبويب`;
          emptyEl.style.display = "block";
        } else {
          emptyEl.style.display = "none";
        }
      }
    };
    (() => { let _st = null; _sqInp?.addEventListener("input", () => { clearTimeout(_st); _st = setTimeout(_applySettingsFilter, 120); }); })();
    _sqInp?.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && _sqInp.value) {
        e.preventDefault(); e.stopPropagation();
        _sqInp.value = ""; _applySettingsFilter();
      }
    });
    document.querySelectorAll("#settingsModal .s-tab").forEach((btn) => {
      btn.addEventListener("click", () => setTimeout(_applySettingsFilter, 10));
    });


    // === Auto-enhance numeric inputs with sleek luxury (− / +) glass steppers ===
    (function enhanceNumberInputs() {
      const targetIds = ["fPersonalRating", "hSeasonToolSelect", "hSeasonEpCount", "fRating", "annualGoalInput"];
      targetIds.forEach((id) => {
        const inp = document.getElementById(id);
        if (!inp || inp.parentElement?.classList.contains("num-stepper")) return;
        const wrap = document.createElement("span");
        wrap.className = "num-stepper";
        const minus = document.createElement("button");
        minus.type = "button";
        minus.setAttribute("aria-label", "إنقاص");
        minus.textContent = "−";
        const plus = document.createElement("button");
        plus.type = "button";
        plus.setAttribute("aria-label", "زيادة");
        plus.textContent = "+";
        inp.parentNode.insertBefore(wrap, inp);
        wrap.appendChild(minus);
        wrap.appendChild(inp);
        wrap.appendChild(plus);

        function stepBy(dir) {
          const step = parseFloat(inp.step) || 1;
          const min = inp.min !== "" ? parseFloat(inp.min) : -Infinity;
          const max = inp.max !== "" ? parseFloat(inp.max) : Infinity;
          let cur = parseFloat(inp.value);
          if (isNaN(cur)) cur = min !== -Infinity ? min : 0;
          const next = Math.min(max, Math.max(min, Math.round((cur + dir * step) * 100) / 100));
          inp.value = String(next);
          inp.dispatchEvent(new Event("input", { bubbles: true }));
          inp.dispatchEvent(new Event("change", { bubbles: true }));
        }
        minus.addEventListener("click", () => stepBy(-1));
        plus.addEventListener("click", () => stepBy(1));
      });
    })();


    // === Release v1.7.0: Mobile Bottom Nav + Modern "What Should I Watch Tonight?" ===
    document.getElementById("mbnLibBtn")?.addEventListener("click", () => {
      if (document.body.classList.contains("view-discover")) closeModal("discoverModal");
      if (typeof syncTopbarSegmented === "function") syncTopbarSegmented("library");
      document.querySelectorAll(".modal-backdrop.open, .discover-backdrop.open").forEach((el) => {
        if (el.id) closeModal(el.id);
        else el.classList.remove("open");
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.getElementById("mbnDiscoverBtn")?.addEventListener("click", () => document.getElementById("openDiscoverBtn")?.click());

    // Upgrade spinWatchlistPicker to prioritize modern recent shows (2023+ / 2020+) & Discover archive
    const _origSpinV170 = typeof spinWatchlistPicker === "function" ? spinWatchlistPicker : null;
    if (_origSpinV170) {
      spinWatchlistPicker = function() {
        const wrap = document.getElementById("pickerResultWrap");
        if (!wrap) return;
        const source = document.getElementById("pickerSourceSelect")?.value || "planned";
        const era = document.getElementById("pickerEraSelect")?.value || "2023";
        const minYear = era === "ALL" ? 0 : Number(era);
        const plat = document.getElementById("pickerPlatSelect")?.value || "ALL";
        const minR = Number(document.getElementById("pickerMinRating")?.value) || 0;

        if (source === "discover") {
          const pool = (discoverState.items || []).filter((x) => {
            if (getDismissedSet().has(x.tvmazeId)) return false;
            const y = parseInt(x.year, 10) || 0;
            if (minYear && y < minYear) return false;
            if (plat !== "ALL" && x.platform !== plat) return false;
            if (minR > 0 && (x.rating || 0) < minR) return false;
            return true;
          }).sort((a, b) => ((parseInt(b.year,10)||0)*0.35 + (b.rating||0)*10) - ((parseInt(a.year,10)||0)*0.35 + (a.rating||0)*10));
          const topPool = pool.slice(0, Math.max(12, Math.floor(pool.length * 0.45)));
          if (!topPool.length) {
            wrap.innerHTML = `<div class="empty-state-nice" style="margin-top:12px;">لا توجد أعمال حديثة مطابقة — جرّب فتح المستكشف أو تغيير الفلتر.</div>`;
            return;
          }
          const pick = topPool[Math.floor(Math.random() * topPool.length)];
          wrap.innerHTML = `<div class="picker-result-card" style="margin-top:12px;">
            <div class="picker-poster">${pick.coverFull ? `<img decoding="async" loading="lazy" src="${esc(pick.coverFull)}" alt="${esc(pick.title)}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;" />` : ""}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:1rem;font-weight:800;margin-bottom:4px;">${esc(pick.title)}</div>
              <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:10px;">${esc(pick.year || "")} • ${esc(pick.platform || "")} ${pick.rating ? `• ★ ${pick.rating.toFixed(1)}` : ""}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" data-dquickadd="${pick.tvmazeId}">+ إضافة إلى خطتي</button>
                <button type="button" class="btn btn-sm" data-sh-picker-discover="${pick.tvmazeId}">التفاصيل</button>
              </div>
            </div>
          </div>`;
          return;
        }

        // Library mode: strongly prefer modern shows if era filter is active
        const modernPool = state.series.filter((s) => {
          if (s.status !== "planned") return false;
          const y = parseInt(s.year, 10) || 0;
          if (minYear && y > 0 && y < minYear) return false;
          if (plat !== "ALL" && s.platform !== plat) return false;
          if (minR > 0 && (Number(s.rating) || 0) < minR) return false;
          return true;
        });
        if (!modernPool.length) {
          _origSpinV170();
          return;
        }
        const pick = modernPool[Math.floor(Math.random() * modernPool.length)];
        wrap.innerHTML = `<div class="picker-result-card" style="margin-top:12px;">
          <div class="picker-poster">${posterHtml(pick, false, true)}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:1rem;font-weight:800;margin-bottom:4px;">${esc(pick.title)}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:10px;">${esc(pick.year || "حديث")} • ${esc(pick.platform || "")} ${pick.rating ? `• ★ ${Number(pick.rating).toFixed(1)}` : ""}</div>
            <button type="button" class="btn btn-primary btn-sm" data-sh-picker-edit="${esc(pick.id)}">ابدأ المشاهدة</button>
          </div>
        </div>`;
      };
    }

    // Override #discoverRandomBtn ("ماذا أشاهد الليلة؟") inside Discover to strongly prefer recent 2022+ high-rated shows
    document.getElementById("discoverRandomBtn")?.addEventListener("click", (e) => {
      e.stopImmediatePropagation();
      const base = (discoverState.items || []).filter((x) => !getDismissedSet().has(x.tvmazeId) && !isSeriesInLibrary(x.title));
      let modern = base.filter((x) => (parseInt(x.year, 10) || 0) >= 2022 && (x.rating || 0) >= 7.0);
      if (modern.length < 5) modern = base.filter((x) => (parseInt(x.year, 10) || 0) >= 2020);
      const pool = modern.length ? modern : base;
      if (!pool.length) { showToast("افتح المستكشف وانتظر تحميل الأعمال أولا."); return; }
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (typeof openDiscoverDetail === "function") openDiscoverDetail(pick.tvmazeId);
      showToast(`مقترح حديث لليلة: ${pick.title} (${pick.year || "جديد"})`);
    }, true);

    document.getElementById("pickerSourceSelect")?.addEventListener("change", () => {
      if (document.getElementById("pickerSourceSelect").value === "discover" && !discoverState.loaded && typeof fetchDiscoverShows === "function") {
        fetchDiscoverShows(false);
      }
      if (typeof spinWatchlistPicker === "function") spinWatchlistPicker();
    });
    document.getElementById("pickerEraSelect")?.addEventListener("change", () => {
      if (typeof spinWatchlistPicker === "function") spinWatchlistPicker();
    });


    // === Release v1.8.0: Editorial Cinema Layout (#3) Renderer ===
    let _cinemaHeroIdx = 0;
    function getCinemaFeaturedPool() {
      const watching = state.series.filter((s) => s.status === "watching" && s.cover);
      const favs = state.series.filter((s) => s.favorite && s.cover);
      const top = [...state.series].filter((s) => s.cover).sort((a, b) => (Number(b.personalRating || b.rating) || 0) - (Number(a.personalRating || a.rating) || 0));
      const merged = [...watching, ...favs, ...top];
      const seen = new Set();
      return merged.filter((s) => { if (seen.has(s.id)) return false; seen.add(s.id); return true; }).slice(0, 12);
    }

    function renderCinemaLayout() {}

    const _origRenderAllV180 = renderAll;
    renderAll = function() {
      _origRenderAllV180();
      renderCinemaLayout();
    };
    const _origApplyLayoutV180 = typeof applyLayoutPref === "function" ? applyLayoutPref : null;
    if (_origApplyLayoutV180) {
      applyLayoutPref = function() {
        _origApplyLayoutV180();
        renderCinemaLayout();
      };
    }


    // === Release v1.9.0: Watching Streak + Layout #4 (Apple TV Mobile) ===
    const STREAK_KEY = "shashati_streak_v1";
    function recordWatchStreak() {
      const today = new Date().toISOString().slice(0, 10);
      let data = { count: 0, lastDate: "" };
      try { data = JSON.parse(localStorage.getItem(STREAK_KEY) || "{}") || data; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      if (data.lastDate === today) return data.count || 1;
      const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      data.count = (data.lastDate === y) ? (Number(data.count) || 0) + 1 : 1;
      data.lastDate = today;
      try { localStorage.setItem(STREAK_KEY, JSON.stringify(data)); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      return data.count;
    }
    function getWatchStreak() {
      try {
        const data = JSON.parse(localStorage.getItem(STREAK_KEY) || "{}");
        const today = new Date().toISOString().slice(0, 10);
        const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        if (data.lastDate === today || data.lastDate === y) return Number(data.count) || 0;
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      return 0;
    }

    let _mappIdx = 0;
    let _mappFilter = "all";
    let _mappLastHeroId = null;
    let _mappTouchStartX = null;
    let _mappSwapTimer = null;

    function logMobileEpisodePlus(s) {
      if (!s) return;
      const prevEp = Number(s.episode) || 0;
      const prevStatus = s.status;
      const prevOrd = s.sourceOrder;
      const prevUpdatedAt = s.updatedAt;
      s.episode = prevEp + 1;
      const movedLite = (s.status === "planned" || s.status === "paused");
      if (movedLite) {
        s.status = "watching";
        s.sourceOrder = Date.now();
        if (typeof pushHistory === "function") pushHistory(s, "نقل تلقائي إلى أتابعه حاليا");
      }
      const _ltNow = Date.now();
      s.updatedAt = _ltNow;
      s.sourceOrder = _ltNow;
      if (typeof recordWatchStreak === "function") recordWatchStreak();
      try {
        const hk = "shashati_history_v1";
        const h = JSON.parse(localStorage.getItem(hk) || "[]");
        h.unshift({ id: s.id, title: s.title, season: Number(s.season) || 1, episode: s.episode, action: `حلقة ${s.episode} (موسم ${Number(s.season)||1})`, at: new Date().toISOString(), ts: Date.now() });
        localStorage.setItem(hk, JSON.stringify(h.slice(0, 120)));
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      saveState();
      if (typeof scheduleGistPush === "function") scheduleGistPush();
      renderAll();
      showToast(movedLite ? `نُقل «${s.title}» إلى أتابعه حاليا — الحلقة ${s.episode}` : `تم تسجيل الحلقة ${s.episode} من ${s.title}`, "تراجع", () => {
        const _uNow = Date.now();
        s.episode = prevEp;
        s.status = prevStatus;
        s.updatedAt = _uNow;
        s.sourceOrder = _uNow;
        saveState();
        if (typeof scheduleGistPush === "function") scheduleGistPush();
        renderAll();
      });
    }

    function mappCardHtml(s, opts = {}) {
      const e = Number(s.episode) || 0;
      const se = Number(s.season) || 1;
      const r = Number(s.personalRating || s.rating || 0);
      const p = s.status === "completed" ? 100 : Math.min(94, Math.round((e / Math.max(e + 2, 10)) * 100));
      const sub = s.status === "watching"
        ? `م${se} · ح${e}`
        : (r > 0 ? `★ ${r.toFixed(1)}` : (s.platform || ""));
      return `<div class="mapp-card" data-cwopen="${esc(s.id)}">
        <div class="mapp-card-poster">
          ${s.cover ? `<img decoding="async" src="${esc(s.cover)}" alt="${esc(s.title)}" loading="lazy" />` : `<div class="poster-fallback" style="height:100%;font-size:0.62rem;">${esc(s.title)}</div>`}
          ${opts.rank != null ? `<div class="mapp-rank-pill">${opts.rank + 1}</div>` : ""}
          ${s.status === "watching" ? `<button type="button" class="mapp-plus-btn" data-mapp-plus="${esc(s.id)}" aria-label="إضافة حلقة">+1</button>` : ""}
        </div>
        <div class="mapp-card-title" dir="auto">${esc(s.title)}</div>
        ${sub ? `<div class="mapp-card-sub">${esc(sub)}</div>` : ""}
        ${s.status === "watching" ? `<div class="mapp-card-bar"><div style="width:${p}%"></div></div>` : ""}
      </div>`;
    }

    function renderMobileAppLayout() {}

    document.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-mapp-dot]");
      if (dot) {
        _mappIdx = Number(dot.dataset.mappDot) || 0;
        renderMobileAppLayout();
        return;
      }
      const flt = e.target.closest("[data-mapp-filter]");
      if (flt) {
        _mappFilter = flt.dataset.mappFilter || "all";
        renderMobileAppLayout();
        return;
      }
      const plus = e.target.closest("[data-mapp-plus]");
      if (plus) {
        e.stopPropagation();
        e.preventDefault();
        const id = plus.dataset.mappPlus;
        const item = state.series.find((x) => x.id === id);
        if (item) logMobileEpisodePlus(item);
      }
    });

    // Record streak on Continue Watching +1 too
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-cwplus]")) recordWatchStreak();
    });

    // mobile cinematic layout removed (keep recordWatchStreak & logMobileEpisodePlus for Lite mode)

    // === v1.11.0: Lite Mode (Compact List) Controller ===
    let _liteFilter = "all";
    let _liteMedia = "series";
    let _litePlatform = "ALL";
    function _liteGetMovies() {
      try {
        if (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) return _mvState.movies;
        const raw = JSON.parse(localStorage.getItem("shashati_movies_v1") || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch (e) {
        if (typeof window.shLogError === "function") window.shLogError("liteMoviesRead", e);
        return [];
      }
    }
    function _liteSaveMovies(arr) {
      try {
        if (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) _mvState.movies = arr;
        localStorage.setItem("shashati_movies_v1", JSON.stringify(arr));
        if (typeof window.shNotifyTabs === "function") window.shNotifyTabs("series");
      } catch (e) {
        if (typeof window.shLogError === "function") window.shLogError("liteMoviesSave", e);
      }
    }
    function renderLiteAppLayout() {
      if (document.documentElement.dataset.layout !== "lite") return;
      const subEl = document.getElementById("liteSub");
      const chipsEl = document.getElementById("liteChips");
      const listEl = document.getElementById("liteList");
      const platSel = document.getElementById("litePlatformSelect");
      const searchInp = document.getElementById("liteSearchInput");
      const clearBtn = document.getElementById("liteSearchClearBtn");
      if (!chipsEl || !listEl) return;

      // Sync media switcher buttons
      document.querySelectorAll("[data-lite-media]").forEach((btn) => {
        const active = btn.getAttribute("data-lite-media") === _liteMedia;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      // Sync clear search button visibility
      const _liteQ = (searchInp?.value || "").trim().toLowerCase();
      if (clearBtn) {
        clearBtn.hidden = !_liteQ;
        if (!clearBtn._liteBound) {
          clearBtn._liteBound = true;
          clearBtn.addEventListener("click", () => {
          if (typeof _liteSearchT !== 'undefined' && _liteSearchT) { clearTimeout(_liteSearchT); _liteSearchT = null; }
            if (searchInp) { searchInp.value = ""; searchInp.focus(); }
            renderLiteAppLayout();
          });
        }
      }

      if (platSel && !platSel._liteBound) {
        platSel._liteBound = true;
        platSel.addEventListener("change", () => {
          _litePlatform = platSel.value || "ALL";
          renderLiteAppLayout();
        });
      }

      const addBtn = document.getElementById("liteAddBtn");
      if (addBtn && !addBtn._liteBound) {
        addBtn._liteBound = true;
        addBtn.addEventListener("click", () => {
          const trigger = document.getElementById("openAddBtn");
          if (trigger) trigger.click();
        });
      }
      const exitBtn = document.getElementById("liteExitBtn");
      if (exitBtn && !exitBtn._liteBound) {
        exitBtn._liteBound = true;
        exitBtn.addEventListener("click", () => {
          prefs.layout = "classic";
          document.documentElement.dataset.layout = "classic";
          if (typeof savePrefs === "function") savePrefs();
          if (typeof applyLayoutPref === "function") applyLayoutPref();
          if (typeof syncStudioSidebar === "function") syncStudioSidebar();
          if (typeof renderAll === "function") renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (typeof showToast === "function") showToast("تم التبديل إلى النمط الكلاسيكي");
        });
      }
      const sBtn = document.getElementById("liteSearchBtn");
      if (sBtn && !sBtn._liteBound) {
        sBtn._liteBound = true;
        sBtn.addEventListener("click", () => {
          const cmd = document.getElementById("cmdKModal");
          if (cmd && typeof openCmdK === "function") { openCmdK(); return; }
          const openBtn = document.getElementById("openDiscoverBtn");
          if (openBtn) openBtn.click();
        });
      }
      const setBtn = document.getElementById("liteSettingsBtn");
      if (setBtn && !setBtn._liteBound) {
        setBtn._liteBound = true;
        setBtn.addEventListener("click", () => {
          const t = document.getElementById("openSettingsBtn");
          if (t) t.click();
        });
      }

      const _liteSort = document.getElementById("liteSortSelect")?.value || "updated";

      // Helper to populate dynamic platform dropdown
      function _fillPlatSelect(items) {
        if (!platSel) return;
        const set = new Set();
        items.forEach((it) => { if (it && it.platform && it.platform !== "Other") set.add(it.platform); });
        const sorted = Array.from(set).sort((a, b) => a.localeCompare(b));
        if (_litePlatform !== "ALL" && !set.has(_litePlatform)) _litePlatform = "ALL";
        platSel.innerHTML = `<option value="ALL">كل المنصات</option>` + sorted.map((p) =>
          `<option value="${esc(p)}"${_litePlatform === p ? " selected" : ""}>${esc(p)}</option>`
        ).join("");
      }

      if (_liteMedia === "movies") {
        const movies = _liteGetMovies();
        _fillPlatSelect(movies);
        const watched = movies.filter((m) => m.status === "watched" || m.status === "completed");
        const planned = movies.filter((m) => m.status !== "watched" && m.status !== "completed");
        if (subEl) subEl.textContent = `وضع الأداء المخفف • ${watched.length} مشاهد • ${planned.length} في الانتظار • ${movies.length} فيلم`;
        if (!["all", "planned", "watched"].includes(_liteFilter)) _liteFilter = "all";

        const mChips = [
          ["all", "الكل", movies.length],
          ["planned", "انتظار", planned.length],
          ["watched", "شاهدته", watched.length]
        ];
        chipsEl.innerHTML = mChips.map(([k, lbl, n]) =>
          `<button type="button" class="lite-chip ${_liteFilter === k ? "active" : ""}" data-lite-filter="${k}" aria-pressed="${_liteFilter === k ? "true" : "false"}">${esc(lbl)} <span class="lite-chip-n">(${n})</span></button>`
        ).join("");

        let mPool = _liteFilter === "watched" ? watched : (_liteFilter === "planned" ? planned : [...movies]);
        if (_litePlatform !== "ALL") mPool = mPool.filter((m) => m.platform === _litePlatform);
        if (_liteQ) {
          mPool = mPool.filter((m) => window.shMatchesQuery(`${m.title || ""} ${m.platform || ""} ${m.year || ""} ${(m.genres || []).join(" ")} ${m.notes || ""}`, _liteQ));
        }
        if (_liteSort === "rating") mPool.sort((a, b) => (Number(b.personalRating || b.rating) || 0) - (Number(a.personalRating || a.rating) || 0));
        else if (_liteSort === "title") mPool.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
        else mPool.sort((a, b) => (Number(b.updatedAt || b.addedAt) || 0) - (Number(a.updatedAt || a.addedAt) || 0));

        if (!mPool.length) {
          listEl.innerHTML = `<div class="lite-empty">${(_liteQ || _litePlatform !== "ALL") ? "لا توجد أفلام مطابقة للتصفية." : "لا توجد أفلام في مكتبتك حاليا."}</div>`;
          return;
        }

        listEl.innerHTML = mPool.map((m) => {
          const done = m.status === "watched" || m.status === "completed";
          const rawImg = m.cover || m.poster || "";
          const img = typeof window.shSafeImgUrl === "function" ? window.shSafeImgUrl(rawImg) : rawImg;
          const rateNum = Number(m.personalRating || m.rating) || 0;
          const rateHtml = rateNum > 0 ? `<span class="lite-rate">★ ${rateNum.toFixed(1)}</span>` : "";
          const metaParts = [done ? "تمت المشاهدة" : "في الانتظار"];
          if (m.year) metaParts.push(m.year);
          if (m.platform && m.platform !== "Other") metaParts.push(m.platform);
          return `<div class="lite-row" data-lite-mv="${esc(m.id)}">
            <div class="lite-thumb">
              ${img ? `<img src="${esc(img)}" alt="${esc(m.title || "")}" loading="lazy" decoding="async" />` : `<div class="poster-fallback" style="height:100%;font-size:0.55rem;padding:2px;">${esc(m.title || "")}</div>`}
            </div>
            <div class="lite-info">
              <div class="lite-row-head">
                <div class="lite-row-title" dir="auto">${esc(m.title || "")}</div>
                ${rateHtml}
              </div>
              <div class="lite-row-meta">${esc(metaParts.join(" • "))}</div>
            </div>
            <button type="button" class="lite-mv-toggle ${done ? "is-done" : ""}" data-lite-mv-toggle="${esc(m.id)}" aria-label="${done ? "إرجاع للانتظار" : "تحديد كمشاهد"}: ${esc(m.title || "")}">${done ? "✓" : "○"}</button>
          </div>`;
        }).join("");
        return;
      }

      // Series mode
      _fillPlatSelect(state.series);
      const watching = state.series.filter((s) => s.status === "watching");
      const planned = state.series.filter((s) => s.status === "planned");
      const paused = state.series.filter((s) => s.status === "paused");
      const completed = state.series.filter((s) => s.status === "completed");
      if (subEl) subEl.textContent = `وضع الأداء المخفف • ${watching.length} نشط • ${paused.length} متوقف • ${state.series.length} إجمالي`;
      if (!["all", "watching", "planned", "paused", "completed"].includes(_liteFilter)) _liteFilter = "all";

      const chipDefs = [
        ["all", "الكل", state.series.length],
        ["watching", "أتابعه", watching.length],
        ["planned", "انتظار", planned.length],
        ["paused", "متوقف", paused.length],
        ["completed", "مكتمل", completed.length]
      ];
      chipsEl.innerHTML = chipDefs.map(([k, lbl, n]) =>
        `<button type="button" class="lite-chip ${_liteFilter === k ? "active" : ""}" data-lite-filter="${k}" aria-pressed="${_liteFilter === k ? "true" : "false"}">${esc(lbl)} <span class="lite-chip-n">(${n})</span></button>`
      ).join("");

      let pool = _liteFilter === "watching" ? watching
        : _liteFilter === "planned" ? planned
        : _liteFilter === "paused" ? paused
        : _liteFilter === "completed" ? completed
        : [...watching, ...planned, ...paused, ...completed, ...state.series.filter((s) => s.status !== "watching" && s.status !== "planned" && s.status !== "paused" && s.status !== "completed")];

      if (_litePlatform !== "ALL") pool = pool.filter((s) => s.platform === _litePlatform);
      if (_liteQ) {
        pool = pool.filter((s) => window.shMatchesQuery(`${s.title || ""} ${s.platform || ""} ${s.year || ""} ${(s.genres || []).join(" ")} ${(Array.isArray(s.tags)?s.tags.join(" "):s.tags||"")} ${s.notes || ""}`, _liteQ));
      }
      if (_liteSort === "rating") pool = [...pool].sort((a, b) => (Number(b.personalRating || b.rating) || 0) - (Number(a.personalRating || a.rating) || 0));
      else if (_liteSort === "title") pool = [...pool].sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
      else pool = [...pool].sort((a, b) => (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0));

      if (!pool.length) {
        listEl.innerHTML = `<div class="lite-empty">${(_liteQ || _litePlatform !== "ALL") ? "لا توجد نتائج مطابقة للتصفية." : "لا توجد مسلسلات في هذه القائمة حاليا."}</div>`;
        return;
      }

      listEl.innerHTML = pool.map((s) => {
        const ep = Number(s.episode) || 0;
        const se = Number(s.season) || 1;
        const realTotal = Number(s.totalEpisodes) || Number(s.seasonTotal) || 0;
        const totalEst = s.status === "completed"
          ? Math.max(ep, realTotal, 1)
          : (realTotal > 0 ? Math.max(ep, realTotal) : Math.max(ep + 2, 10));
        const pct = s.status === "completed" ? 100 : Math.min(98, Math.round((ep / totalEst) * 100));
        const platStr = (s.platform && s.platform !== "Other") ? ` • ${s.platform}` : "";
        const rateNum = Number(s.personalRating || s.rating) || 0;
        const rateHtml = rateNum > 0 ? `<span class="lite-rate">★ ${rateNum.toFixed(1)}</span>` : "";
        const meta = s.status === "watching"
          ? `الحلقة ${ep} • موسم ${se}${platStr}`
          : s.status === "completed"
            ? `مكتمل • ${ep ? ep + " حلقة" : "موسم " + se}${platStr}`
            : s.status === "paused"
              ? `متوقف مؤقتا • الحلقة ${ep}${platStr}`
              : `في الانتظار${platStr}`;
        const rightAction = (s.status === "watching" || s.status === "planned" || s.status === "paused")
          ? `<div class="lite-row-actions">
              <button type="button" class="lite-minus-btn" data-lite-minus="${esc(s.id)}" aria-label="إنقاص حلقة من ${esc(s.title)}"${ep <= 0 ? " disabled" : ""}>-1</button>
              <button type="button" class="lite-plus-btn" data-lite-plus="${esc(s.id)}" aria-label="إضافة حلقة لـ ${esc(s.title)}">+1</button>
            </div>`
          : `<span class="lite-status-dot ${esc(s.status || "planned")}" title="مكتمل"></span>`;
        const safeCover = s.cover ? (typeof window.shSafeImgUrl === "function" ? window.shSafeImgUrl(s.cover) : s.cover) : "";
        return `<div class="lite-row" data-cwopen="${esc(s.id)}" tabindex="0" role="button" aria-label="${esc(s.title)}">
          <div class="lite-thumb">
            ${safeCover ? `<img src="${esc(safeCover)}" alt="${esc(s.title)}" loading="lazy" decoding="async" />` : `<div class="poster-fallback" style="height:100%;font-size:0.55rem;padding:2px;">${esc(s.title)}</div>`}
          </div>
          <div class="lite-info">
            <div class="lite-row-head">
              <div class="lite-row-title" dir="auto">${esc(s.title)}</div>
              ${rateHtml}
            </div>
            <div class="lite-row-meta">${esc(meta)}</div>
            <div class="lite-bar-wrap">
              <div class="lite-bar"><div style="width:${pct}%"></div></div>
              <span class="lite-bar-txt">${ep}${s.status === "completed" ? "" : " / " + totalEst}</span>
            </div>
          </div>
          ${rightAction}
        </div>`;
      }).join("");
    }

    document.addEventListener("click", (e) => {
      const lf = e.target.closest("[data-lite-filter]");
      if (lf) {
        _liteFilter = lf.dataset.liteFilter || "all";
        renderLiteAppLayout();
        return;
      }
      const lp = e.target.closest("[data-lite-plus]");
      if (lp) {
        e.stopPropagation();
        e.preventDefault();
        const item = state.series.find((x) => x.id === lp.dataset.litePlus);
        if (item && typeof logMobileEpisodePlus === "function") logMobileEpisodePlus(item);
      }
    });

    const _origRenderAllV1110 = renderAll;
    renderAll = function() {
      _origRenderAllV1110();
      renderLiteAppLayout();
    };
    const _origApplyPrefV1110 = applyLayoutPref;
    applyLayoutPref = function() {
      _origApplyPrefV1110();
      renderLiteAppLayout();
    };

    // === v1.12.0: TMDB Originals Catalog Engine ===
    const TMDB_PLATFORMS = [
      { key: "ALL", name: "الكل معا", ids: "213|49|3186|2552|1024|2739|453|4330|3353|174|1112", color: "#d4aa70" },
      { key: "Netflix", name: "Netflix", ids: "213", color: "#e50914" },
      { key: "HBO Max", name: "HBO / Max", ids: "49|3186", color: "#9b51e0" },
      { key: "Apple TV+", name: "Apple TV+", ids: "2552", color: "#e6e6e6" },
      { key: "Prime Video", name: "Prime Video", ids: "1024", color: "#00a8e1" },
      { key: "Disney+", name: "Disney+", ids: "2739", color: "#1c5dff" },
      { key: "Hulu", name: "Hulu", ids: "453", color: "#1ce783" },
      { key: "Paramount+", name: "Paramount+", ids: "4330", color: "#0064ff" },
      { key: "Peacock", name: "Peacock", ids: "3353", color: "#f6c90e" },
      { key: "AMC+", name: "AMC", ids: "174", color: "#9aa8c7" },
      { key: "Crunchyroll", name: "Crunchyroll", ids: "1112", color: "#f47521" }
    ];
    const TMDB_GENRE_MAP = {
      18: "Drama", 10765: "Sci-Fi & Fantasy", 35: "Comedy", 80: "Crime",
      10759: "Action & Adventure", 9648: "Mystery", 16: "Animation",
      99: "Documentary", 10751: "Family", 10768: "War & Politics"
    };
    const _tmdbCatState = {
      platform: "Netflix",
      sort: "popularity.desc",
      genre: "",
      status: "",
      lang: "",
      era: "",
      query: "",
      page: 1,
      totalPages: 1,
      totalResults: 0,
      items: [],
      loading: false,
      inited: false,
      cache: new Map()
    };

    function tmdbBuildUrl(page) {
      const key = (prefs.tmdbKey || "").trim();
      const q = (_tmdbCatState.query || "").trim();
      if (q) {
        return `https://api.themoviedb.org/3/search/tv?api_key=${encodeURIComponent(key)}&language=en-US&query=${encodeURIComponent(q)}&page=${page}`;
      }
      const plat = TMDB_PLATFORMS.find((p) => p.key === _tmdbCatState.platform) || TMDB_PLATFORMS[0];
      const params = new URLSearchParams({
        api_key: key,
        language: "en-US",
        with_networks: plat.ids,
        sort_by: _tmdbCatState.sort,
        page: String(page),
        include_adult: "false"
      });
      if (_tmdbCatState.sort === "vote_average.desc") params.set("vote_count.gte", "50");
      if (_tmdbCatState.sort === "first_air_date.desc") params.set("first_air_date.lte", new Date().toISOString().slice(0, 10));
      if (_tmdbCatState.sort === "first_air_date.asc") params.set("first_air_date.gte", "1950-01-01");
      if (_tmdbCatState.genre) params.set("with_genres", _tmdbCatState.genre);
      if (_tmdbCatState.status) params.set("with_status", _tmdbCatState.status);
      if (_tmdbCatState.lang) params.set("with_original_language", _tmdbCatState.lang);
      if (_tmdbCatState.era === "2024-2026") { params.set("first_air_date.gte", "2024-01-01"); params.set("first_air_date.lte", "2026-12-31"); }
      else if (_tmdbCatState.era === "2020-2023") { params.set("first_air_date.gte", "2020-01-01"); params.set("first_air_date.lte", "2023-12-31"); }
      else if (_tmdbCatState.era === "2010-2019") { params.set("first_air_date.gte", "2010-01-01"); params.set("first_air_date.lte", "2019-12-31"); }
      else if (_tmdbCatState.era === "2000-2009") { params.set("first_air_date.gte", "2000-01-01"); params.set("first_air_date.lte", "2009-12-31"); }
      else if (_tmdbCatState.era === "pre2000") { params.set("first_air_date.lte", "1999-12-31"); }
      return `https://api.themoviedb.org/3/discover/tv?${params.toString()}`;
    }

    const _tmdbDetailCache = new Map();

    function tmdbTitlePair(it) {
      const en = (it && (it.name || it.title) || "").trim();
      const orig = (it && (it.original_name || it.original_title) || "").trim();
      const primary = en || orig || "Untitled";
      const hasDiff = orig && orig.toLowerCase() !== primary.toLowerCase();
      return { primary, orig: hasDiff ? orig : "" };
    }

    function tmdbIsInLibrary(item) {
      const { primary, orig } = tmdbTitlePair(item);
      const normP = primary.toLowerCase().trim();
      const normO = orig.toLowerCase().trim();
      return state.series.some((s) => {
        const st = (s.title || "").toLowerCase().trim();
        return st && (st === normP || (normO && st === normO));
      });
    }

    function renderTmdbPlatDock() {
      const dock = document.getElementById("tmdbPlatDock");
      if (!dock) return;
      dock.innerHTML = TMDB_PLATFORMS.map((p) => `
        <button type="button" class="tmdb-plat-chip ${_tmdbCatState.platform === p.key ? "active" : ""}" data-tmdb-plat="${esc(p.key)}">
          <span class="tmdb-plat-dot" style="background:${p.color};"></span>
          <span>${esc(p.name)}</span>
        </button>`).join("");
    }

    function renderTmdbCatalogGrid() {
      const grid = document.getElementById("tmdbCatGrid");
      const statusEl = document.getElementById("tmdbCatStatusText");
      const moreWrap = document.getElementById("tmdbCatMoreWrap");
      const resetBtn = document.getElementById("tmdbCatResetBtn");
      if (!grid) return;

      const hasFilters = !!(_tmdbCatState.genre || _tmdbCatState.status || _tmdbCatState.lang || _tmdbCatState.era || _tmdbCatState.query);
      if (resetBtn) resetBtn.style.display = hasFilters ? "inline-flex" : "none";

      if (statusEl) {
        if (_tmdbCatState.loading && !_tmdbCatState.items.length) {
          statusEl.textContent = "جاري جلب الأعمال الأصلية من TMDB...";
        } else {
          const platName = _tmdbCatState.query ? `نتائج البحث عن "${_tmdbCatState.query}"` : (TMDB_PLATFORMS.find((p) => p.key === _tmdbCatState.platform)?.name || "");
          statusEl.textContent = `${_tmdbCatState.totalResults.toLocaleString("en-US")} مسلسلا • عرض ${_tmdbCatState.items.length} من ${platName} (صفحة ${_tmdbCatState.page} من ${_tmdbCatState.totalPages})`;
        }
      }

      if (!_tmdbCatState.items.length) {
        grid.innerHTML = _tmdbCatState.loading
          ? Array.from({ length: 8 }).map(() => `<div class="d-card"><div class="d-poster shimmer-block" style="aspect-ratio:2/3;"></div></div>`).join("")
          : `<div class="empty-state-nice" style="grid-column:1/-1;">لم يتم العثور على نتائج مطابقة في TMDB.</div>`;
      } else {
        grid.innerHTML = _tmdbCatState.items.map((it) => {
          const { primary, orig } = tmdbTitlePair(it);
          const poster = it.poster_path ? `https://image.tmdb.org/t/p/w342${it.poster_path}` : "";
          const yr = (it.first_air_date || "").slice(0, 4);
          const rating = Number(it.vote_average || 0);
          const inLib = tmdbIsInLibrary(it);
          return `<article class="d-card" data-tmdb-open="${it.id}" style="cursor:pointer;">
            <div class="d-poster">
              ${poster ? `<img src="${esc(poster)}" alt="${esc(primary)}" loading="lazy" decoding="async" />` : `<div class="poster-fallback">${esc(primary)}</div>`}
              ${rating > 0 ? `<div class="d-rating-pill">★ ${rating.toFixed(1)}</div>` : ""}
              ${inLib ? `<div class="tmdb-inlib-badge">✓ في مكتبتك</div>` : `<button type="button" aria-label="إضافة سريعة إلى مكتبتك" class="d-quick-add-btn" aria-label="إضافة سريعة لقائمة المشاهدة" data-tmdb-add="${it.id}" title="إضافة سريعة لقائمة الانتظار" aria-label="إضافة سريعة">+</button>`}
            </div>
            <div class="d-body">
              <h4 class="d-title" dir="auto">${esc(primary)}</h4>
              ${orig ? `<div class="tmdb-orig-sub" dir="auto" title="${esc(orig)}">${esc(orig)}</div>` : ""}
              <div class="d-meta">
                ${yr ? `<span class="tmdb-card-year">${esc(yr)}</span>` : ""}
                <span class="badge" style="font-size:0.64rem;">${esc(_tmdbCatState.platform === "ALL" ? "TMDB" : _tmdbCatState.platform)}</span>
              </div>
            </div>
          </article>`;
        }).join("");
      }

      if (moreWrap) {
        moreWrap.style.display = _tmdbCatState.page < _tmdbCatState.totalPages ? "flex" : "none";
      }
      const moreBtn = document.getElementById("tmdbCatLoadMoreBtn");
      if (moreBtn) {
        moreBtn.disabled = _tmdbCatState.loading;
        moreBtn.textContent = _tmdbCatState.loading ? "جاري التحميل..." : `تحميل الصفحة ${_tmdbCatState.page + 1} من ${_tmdbCatState.totalPages}`;
      }
    }

    async function fetchTmdbCatalog(append = false) {
      const noKey = document.getElementById("tmdbNoKeyCard");
      const body = document.getElementById("tmdbCatBody");
      const key = (prefs.tmdbKey || "").trim();
      if (!key) {
        if (noKey) noKey.style.display = "flex";
        if (body) body.style.display = "none";
        return;
      }
      if (noKey) noKey.style.display = "none";
      if (body) body.style.display = "block";
      renderTmdbPlatDock();

      const targetPage = append ? _tmdbCatState.page + 1 : 1;
      const cacheKey = `${_tmdbCatState.platform}|${_tmdbCatState.sort}|${_tmdbCatState.genre}|${_tmdbCatState.status}|${_tmdbCatState.lang}|${_tmdbCatState.era}|${_tmdbCatState.query}|${targetPage}`;

      if (!append) {
        _tmdbCatState.page = 1;
        _tmdbCatState.items = [];
      }

      if (_tmdbCatState.cache.has(cacheKey)) {
        const cached = _tmdbCatState.cache.get(cacheKey);
        _tmdbCatState.page = cached.page;
        _tmdbCatState.totalPages = cached.totalPages;
        _tmdbCatState.totalResults = cached.totalResults;
        _tmdbCatState.items = append ? [..._tmdbCatState.items, ...cached.results] : [...cached.results];
        renderTmdbCatalogGrid();
        return;
      }

      _tmdbCatState.loading = true;
      renderTmdbCatalogGrid();
      try {
        const res = await fetchWithTimeout(tmdbBuildUrl(targetPage), 12000);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        const results = Array.isArray(data.results) ? data.results : [];
        const entry = {
          page: Number(data.page) || targetPage,
          totalPages: Math.min(500, Number(data.total_pages) || 1),
          totalResults: Number(data.total_results) || results.length,
          results
        };
        _tmdbCatState.cache.set(cacheKey, entry);
        _tmdbCatState.page = entry.page;
        _tmdbCatState.totalPages = entry.totalPages;
        _tmdbCatState.totalResults = entry.totalResults;
        _tmdbCatState.items = append ? [..._tmdbCatState.items, ...results] : results;
      } catch (e) {
        const statusEl = document.getElementById("tmdbCatStatusText");
        if (statusEl) statusEl.textContent = "تعذر الاتصال بـ TMDB. تحقق من مفتاح API أو الاتصال بالإنترنت.";
        showToast("تعذر تحميل مكتبة TMDB — تأكد من صحة المفتاح");
      } finally {
        _tmdbCatState.loading = false;
        renderTmdbCatalogGrid();
      }
    }

    function addTmdbItemToLibrary(it, status = "planned") {
      if (!it) return;
      const { primary } = tmdbTitlePair(it);
      const title = primary;
      if (tmdbIsInLibrary(it)) {
        showToast(`${title} موجود مسبقا في مكتبتك`);
        return;
      }
      const genres = (it.genre_ids || []).map((id) => TMDB_GENRE_MAP[id]).filter(Boolean);
      const newShow = {
        id: "s_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        title,
        status,
        platform: _tmdbCatState.platform === "ALL" ? "Other" : _tmdbCatState.platform,
        season: 1,
        episode: 0,
        rating: Number(it.vote_average || 0) ? Number(Number(it.vote_average).toFixed(1)) : 0,
        personalRating: 0,
        genres,
        cover: it.poster_path ? `https://image.tmdb.org/t/p/w500${it.poster_path}` : "",
        year: (it.first_air_date || "").slice(0, 4),
        notes: "",
        updatedAt: Date.now()
      };
      state.series.unshift(newShow);
      saveState();
      if (typeof scheduleGistPush === "function") scheduleGistPush();
      renderAll();
      renderTmdbCatalogGrid();
      showToast(`تمت إضافة ${title} إلى مكتبتك`);
    }

    function clearTmdbTrailerBox() {
      const old = document.getElementById("tmdbTrailerBox");
      if (old) old.remove();
    }

    function openTmdbCatalogDetail(it) {
      if (!it) return;
      clearTmdbTrailerBox();
      const { primary, orig } = tmdbTitlePair(it);
      const poster = it.poster_path ? `https://image.tmdb.org/t/p/w500${it.poster_path}` : "";
      const bg = it.backdrop_path ? `https://image.tmdb.org/t/p/w780${it.backdrop_path}` : poster;
      const yr = (it.first_air_date || "").slice(0, 4);
      const rating = Number(it.vote_average || 0);

      const ddBg = document.getElementById("ddBg");
      if (ddBg) ddBg.style.backgroundImage = bg && safeCssUrl(bg) ? `url("${safeCssUrl(bg)}")` : "none";
      const ddPoster = document.getElementById("ddPoster");
      if (ddPoster) ddPoster.innerHTML = poster ? `<img decoding="async" loading="lazy" src="${esc(poster)}" alt="${esc(primary)}" />` : `<div class="poster-fallback">${esc(primary)}</div>`;
      const ddTitle = document.getElementById("ddTitle");
      if (ddTitle) {
        ddTitle.innerHTML = orig
          ? `${esc(primary)}<div class="dd-orig-title" dir="auto">${esc(orig)}</div>`
          : esc(primary);
      }
      const ddBadges = document.getElementById("ddBadges");
      if (ddBadges) {
        ddBadges.innerHTML = [
          rating > 0 ? `<span class="badge">★ ${rating.toFixed(1)}</span>` : "",
          yr ? `<span class="badge">${esc(yr)}</span>` : "",
          _tmdbCatState.platform !== "ALL" ? `<span class="badge">${esc(_tmdbCatState.platform)}</span>` : "",
          it.original_language ? `<span class="badge">${esc(it.original_language.toUpperCase())}</span>` : ""
        ].filter(Boolean).join("");
      }
      const ddGenres = document.getElementById("ddGenres");
      if (ddGenres) {
        ddGenres.innerHTML = (it.genre_ids || []).map((id) => TMDB_GENRE_MAP[id]).filter(Boolean)
          .map((g) => `<span class="dd-genre-chip">${esc(g)}</span>`).join("");
      }
      const ddAir = document.getElementById("ddAir");
      if (ddAir) ddAir.textContent = it.first_air_date ? `تاريخ العرض الأول: ${it.first_air_date}` : "";
      const ddSyn = document.getElementById("ddSynopsis");
      if (ddSyn) {
        const synTxt = (it.overview || "").trim() || "جاري جلب النبذة والتفاصيل الكاملة من TMDB...";
        const hasAr = /[\u0600-\u06FF]/.test(synTxt);
        ddSyn.textContent = synTxt;
        ddSyn.setAttribute("dir", hasAr ? "rtl" : "ltr");
        ddSyn.style.textAlign = hasAr ? "right" : "left";
      }

      const renderActions = (extra = {}) => {
        const ddActions = document.getElementById("ddActions");
        if (!ddActions) return;
        const inLib = tmdbIsInLibrary(it);
        const imdbUrl = extra.imdbId
          ? `https://www.imdb.com/title/${encodeURIComponent(extra.imdbId)}/`
          : `https://www.imdb.com/find/?q=${encodeURIComponent(primary)}&s=tt&ttype=tv`;
        const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(primary + (yr ? " " + yr : "") + " TV series")}`;
        const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(primary + (yr ? " " + yr : "") + " official trailer")}`;
        ddActions.innerHTML = `
          ${inLib
            ? `<button type="button" class="btn btn-primary" disabled>✓ موجود في مكتبتك</button>`
            : `<button type="button" class="btn btn-primary" id="tmdbDetailAddPlan">+ قائمة الانتظار</button>
               <button type="button" class="btn" id="tmdbDetailAddWatch">أتابعه الآن</button>`}
          <div class="tmdb-ext-links" style="width:100%;">
            <a class="tmdb-ext-btn imdb" href="${esc(imdbUrl)}" target="_blank" rel="noopener noreferrer">${extra.imdbId ? "IMDb الرسمي ↗" : "بحث IMDb ↗"}</a>
            <a class="tmdb-ext-btn" href="${esc(googleUrl)}" target="_blank" rel="noopener noreferrer">بحث غوغل ↗</a>
            ${extra.trailerKey
              ? `<button type="button" class="tmdb-ext-btn trailer" id="tmdbPlayTrailerBtn">▶ تشغيل الإعلان الرسمي</button>`
              : `<a class="tmdb-ext-btn trailer" href="${esc(ytSearchUrl)}" target="_blank" rel="noopener noreferrer">إعلان YouTube ↗</a>`}
            <button type="button" class="tmdb-ext-btn" id="tmdbCopyInfoBtn">نسخ الاسم والرابط</button>
          </div>`;
        document.getElementById("tmdbDetailAddPlan")?.addEventListener("click", () => {
          addTmdbItemToLibrary({ ...it, imdbId: extra.imdbId || "" }, "planned");
          closeModal("discoverDetailModal");
        });
        document.getElementById("tmdbDetailAddWatch")?.addEventListener("click", () => {
          addTmdbItemToLibrary({ ...it, imdbId: extra.imdbId || "" }, "watching");
          closeModal("discoverDetailModal");
        });
        document.getElementById("tmdbPlayTrailerBtn")?.addEventListener("click", () => {
          const existing = document.getElementById("tmdbTrailerBox");
          if (existing) { existing.remove(); return; }
          const box = document.createElement("div");
          box.id = "tmdbTrailerBox";
          box.className = "tmdb-trailer-box";
          box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(extra.trailerKey)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" title="الإعلان الرسمي"></iframe>`;
          ddActions.insertAdjacentElement("afterend", box);
        });
        document.getElementById("tmdbCopyInfoBtn")?.addEventListener("click", async () => {
          const text = `${primary}${orig ? " (" + orig + ")" : ""}\n${imdbUrl}`;
          try {
            await navigator.clipboard.writeText(text);
            showToast("تم نسخ الاسم ورابط IMDb");
          } catch (e) {
            showToast("تعذر النسخ التلقائي");
          }
        });
      };

      renderActions({});
      const cs = document.getElementById("ddCastSection"); if (cs) cs.style.display = "none";
      const ss = document.getElementById("ddSimilarSection"); if (ss) ss.style.display = "none";
      const gs = document.getElementById("ddGallerySection"); if (gs) gs.style.display = "none";
      const dlBtn = document.getElementById("ddDownloadPosterBtn");
      if (dlBtn) {
        dlBtn.onclick = () => {
          const full = it.poster_path ? `https://image.tmdb.org/t/p/original${it.poster_path}` : poster;
          const safeFull = shSafeNavUrl(full); if (safeFull) window.open(safeFull, "_blank", "noopener,noreferrer");
        };
      }
      openModal("discoverDetailModal");

      // Fetch rich details in one single TMDB call
      const key = (prefs.tmdbKey || "").trim();
      if (!key) return;
      const cacheKey = String(it.id);
      const applyDetails = (d) => {
        if (!d) return;
        const enTitle = d.name || primary;
        const origTitle = (d.original_name && d.original_name.toLowerCase() !== enTitle.toLowerCase()) ? d.original_name : "";
        if (ddTitle) {
          ddTitle.innerHTML = origTitle
            ? `${esc(enTitle)}<div class="dd-orig-title" dir="auto">${esc(origTitle)}</div>`
            : esc(enTitle);
        }
        // Prefer Arabic overview from translations if available
        let arOverview = "";
        const trs = d.translations && Array.isArray(d.translations.translations) ? d.translations.translations : [];
        const arTr = trs.find((t) => t.iso_639_1 === "ar" && t.data && t.data.overview && t.data.overview.trim());
        if (arTr) arOverview = arTr.data.overview.trim();
        const finalSyn = arOverview || (d.overview || "").trim() || (it.overview || "").trim() || "لا تتوفر نبذة لهذا العمل حاليا.";
        if (ddSyn) {
          const hasAr = /[\u0600-\u06FF]/.test(finalSyn);
          ddSyn.textContent = finalSyn;
          ddSyn.setAttribute("dir", hasAr ? "rtl" : "ltr");
          ddSyn.style.textAlign = hasAr ? "right" : "left";
        }
        // Extra badges
        const stMap = { "Returning Series": "مستمر", "Ended": "منتهي", "In Production": "قيد الإنتاج", "Canceled": "ملغي", "Planned": "مخطط" };
        const netName = (Array.isArray(d.networks) && d.networks[0] && d.networks[0].name) || (_tmdbCatState.platform !== "ALL" ? _tmdbCatState.platform : "");
        const rt = Array.isArray(d.episode_run_time) && d.episode_run_time[0] ? `${d.episode_run_time[0]} د` : "";
        if (ddBadges) {
          ddBadges.innerHTML = [
            Number(d.vote_average || rating) > 0 ? `<span class="badge">★ ${Number(d.vote_average || rating).toFixed(1)}</span>` : "",
            yr ? `<span class="badge">${esc(yr)}</span>` : "",
            netName ? `<span class="badge">${esc(netName)}</span>` : "",
            d.status ? `<span class="badge">${esc(stMap[d.status] || d.status)}</span>` : "",
            d.number_of_seasons ? `<span class="badge">${d.number_of_seasons} مواسم${d.number_of_episodes ? " • " + d.number_of_episodes + " حلقة" : ""}</span>` : "",
            rt ? `<span class="badge">${esc(rt)}</span>` : ""
          ].filter(Boolean).join("");
        }
        // Trailer + IMDb
        const imdbId = (d.external_ids && d.external_ids.imdb_id) || "";
        const vids = (d.videos && Array.isArray(d.videos.results)) ? d.videos.results : [];
        const ytVid = vids.find((v) => v.site === "YouTube" && v.type === "Trailer")
          || vids.find((v) => v.site === "YouTube" && v.type === "Teaser")
          || vids.find((v) => v.site === "YouTube");
        renderActions({ imdbId, trailerKey: ytVid ? ytVid.key : "" });

        // Cast strip
        const cast = (d.credits && Array.isArray(d.credits.cast)) ? d.credits.cast.slice(0, 12) : [];
        const castStrip = document.getElementById("ddCastStrip");
        if (cs && castStrip && cast.length) {
          castStrip.innerHTML = cast.map((c) => {
            const p = c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : "";
            return `<div class="dd-cast-card" title="${esc(c.name || "")}">
              ${p ? `<img decoding="async" class="dd-cast-img" src="${esc(p)}" alt="${esc(c.name || "")}" loading="lazy" />` : `<div class="dd-cast-img" style="display:grid;place-items:center;font-size:0.68rem;">${esc((c.name || "?").slice(0, 1))}</div>`}
              <div class="dd-cast-name">${esc(c.name || "")}</div>
              <div class="dd-cast-char">${esc(c.character || "")}</div>
            </div>`;
          }).join("");
          cs.style.display = "block";
        }

        // Gallery (backdrops + posters)
        const bds = (d.images && Array.isArray(d.images.backdrops)) ? d.images.backdrops.slice(0, 8) : [];
        const gGrid = document.getElementById("ddGalleryGrid");
        const gCnt = document.getElementById("ddGalleryCount");
        if (gs && gGrid && bds.length) {
          if (gCnt) gCnt.textContent = `${bds.length} صور عالية الدقة`;
          gGrid.innerHTML = bds.map((img) => {
            const thumb = `https://image.tmdb.org/t/p/w500${img.file_path}`;
            const full = `https://image.tmdb.org/t/p/original${img.file_path}`;
            return `<div class="dd-gallery-item" data-lightbox-src="${esc(full)}" data-lightbox-cap="${esc(enTitle)}"><img decoding="async" src="${esc(thumb)}" alt="${esc(enTitle)}" loading="lazy" /></div>`;
          }).join("");
          gs.style.display = "flex";
        }

        // Similar shows
        const sims = (d.similar && Array.isArray(d.similar.results)) ? d.similar.results.slice(0, 10) : [];
        const simStrip = document.getElementById("ddSimilarStrip");
        if (ss && simStrip && sims.length) {
          simStrip.innerHTML = sims.map((sim) => {
            const sp = sim.poster_path ? `https://image.tmdb.org/t/p/w185${sim.poster_path}` : "";
            const st = tmdbTitlePair(sim).primary;
            return `<div class="dd-sim-card" data-tmdb-sim="${sim.id}">
              ${sp ? `<img decoding="async" src="${esc(sp)}" alt="${esc(st)}" loading="lazy" />` : `<div class="poster-fallback" style="aspect-ratio:2/3;font-size:0.62rem;">${esc(st)}</div>`}
              <div class="dd-sim-body">
                <div class="dd-sim-title" dir="auto">${esc(st)}</div>
              </div>
            </div>`;
          }).join("");
          simStrip.querySelectorAll("[data-tmdb-sim]").forEach((el) => {
            el.addEventListener("click", () => {
              const found = sims.find((x) => String(x.id) === String(el.dataset.tmdbSim));
              if (found) openTmdbCatalogDetail(found);
            });
          });
          ss.style.display = "block";
        }
      };

      if (_tmdbDetailCache.has(cacheKey)) {
        applyDetails(_tmdbDetailCache.get(cacheKey));
        return;
      }
      fetchWithTimeout(`https://api.themoviedb.org/3/tv/${encodeURIComponent(it.id)}?api_key=${encodeURIComponent(key)}&language=en-US&append_to_response=external_ids,videos,images,credits,similar,translations&include_image_language=en,null,ja,ar`, 12000)
        .then((r) => r.ok ? r.json() : null)
        .then((d) => {
          if (d) {
            _tmdbDetailCache.set(cacheKey, d);
            applyDetails(d);
          }
        })
        .catch(() => {});
    }

    function initTmdbCatalogOnce() {
      if (_tmdbCatState.inited) return;
      _tmdbCatState.inited = true;
      document.getElementById("tmdbGoSettingsBtn")?.addEventListener("click", () => {
        closeModal("discoverModal");
        document.getElementById("openSettingsBtn")?.click();
      });
      ["tmdbCatSort", "tmdbCatGenre", "tmdbCatStatus", "tmdbCatLang", "tmdbCatEra"].forEach((id) => {
        document.getElementById(id)?.addEventListener("change", (e) => {
          const map = { tmdbCatSort: "sort", tmdbCatGenre: "genre", tmdbCatStatus: "status", tmdbCatLang: "lang", tmdbCatEra: "era" };
          _tmdbCatState[map[id]] = e.target.value;
          fetchTmdbCatalog(false);
        });
      });
      let _tmdbSearchTimer = null;
      document.getElementById("tmdbCatSearch")?.addEventListener("input", (e) => {
        clearTimeout(_tmdbSearchTimer);
        _tmdbSearchTimer = setTimeout(() => {
          _tmdbCatState.query = e.target.value.trim();
          fetchTmdbCatalog(false);
        }, 380);
      });
      document.getElementById("tmdbCatResetBtn")?.addEventListener("click", () => {
        _tmdbCatState.genre = ""; _tmdbCatState.status = ""; _tmdbCatState.lang = ""; _tmdbCatState.era = ""; _tmdbCatState.query = "";
        ["tmdbCatGenre", "tmdbCatStatus", "tmdbCatLang", "tmdbCatEra", "tmdbCatSearch"].forEach((id) => {
          const el = document.getElementById(id); if (el) el.value = "";
        });
        fetchTmdbCatalog(false);
      });
      document.getElementById("tmdbCatLoadMoreBtn")?.addEventListener("click", () => {
        if (!_tmdbCatState.loading && _tmdbCatState.page < _tmdbCatState.totalPages) fetchTmdbCatalog(true);
      });
      document.addEventListener("click", (e) => {
        const pc = e.target.closest("[data-tmdb-plat]");
        if (pc) {
          _tmdbCatState.platform = pc.dataset.tmdbPlat;
          _tmdbCatState.query = "";
          const sEl = document.getElementById("tmdbCatSearch"); if (sEl) sEl.value = "";
          fetchTmdbCatalog(false);
          return;
        }
        const addBtn = e.target.closest("[data-tmdb-add]");
        if (addBtn) {
          e.stopPropagation();
          e.preventDefault();
          const it = _tmdbCatState.items.find((x) => String(x.id) === String(addBtn.dataset.tmdbAdd));
          if (it) addTmdbItemToLibrary(it, "planned");
          return;
        }
        const openCard = e.target.closest("[data-tmdb-open]");
        if (openCard) {
          const it = _tmdbCatState.items.find((x) => String(x.id) === String(openCard.dataset.tmdbOpen));
          if (it) openTmdbCatalogDetail(it);
        }
      });
    }


    document.addEventListener("click", (e) => {
      if (e.target.closest('[data-close="discoverDetailModal"]')) {
        if (typeof clearTmdbTrailerBox === "function") clearTmdbTrailerBox();
      }
      const lb = e.target.closest("[data-lightbox-src]");
      if (lb) {
        e.preventDefault();
        e.stopPropagation();
        const srcUrl = lb.dataset.lightboxSrc;
        const scope = lb.closest(".modal-body, .discover-detail-body, #upcomingRadarPanel, #upcomingViewSection, #discoverModal, main") || document;
        const siblings = Array.from(scope.querySelectorAll("[data-lightbox-src]")).filter((x) => x.dataset.lightboxSrc);
        if (siblings.length > 1 && typeof lightboxState !== "undefined" && typeof renderLightbox === "function") {
          lightboxState.items = siblings.map((x) => {
            const u = x.dataset.lightboxSrc;
            const hi = typeof upgradeImgHiRes === "function" ? upgradeImgHiRes(u) : u;
            return { url: hi, full: hi, src: hi, thumb: u, caption: x.dataset.lightboxCap || x.getAttribute("alt") || "", title: x.dataset.lightboxCap || "" };
          });
          const idx = Math.max(0, siblings.indexOf(lb));
          openLightbox(idx);
        } else if (typeof openLightbox === "function") {
          openLightbox(srcUrl, lb.dataset.lightboxCap || "");
        } else {
          const safeSrc = shSafeNavUrl(srcUrl); if (safeSrc) window.open(safeSrc, "_blank", "noopener,noreferrer");
        }
        return;
      }
    });
    // === v1.14.0: Upcoming Releases Radar Engine ===
    const UP_REMINDERS_KEY = "shashati_reminders_v1";
    const _upRadarState = {
      bucket: "all",
      mediaType: "all",
      search: "",
      platform: "ALL",
      sort: "soonest",
      items: [],
      loaded: false,
      loading: false,
      inited: false,
      source: ""
    };

    function getUpReminders() {
      try {
        const arr = JSON.parse(localStorage.getItem(UP_REMINDERS_KEY) || "[]");
        return new Set(Array.isArray(arr) ? arr.map(String) : []);
      } catch (e) { return new Set(); }
    }
    function saveUpReminders(set) {
      try { localStorage.setItem(UP_REMINDERS_KEY, JSON.stringify([...set])); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      updateUpTabBadge();
    }
    function updateUpTabBadge() {
      const b = document.getElementById("upTabBadge");
      if (!b) return;
      const n = getUpReminders().size;
      b.textContent = String(n);
      b.style.display = n > 0 ? "inline-flex" : "none";
    }

    function upDaysUntil(dateStr) {
      if (!dateStr) return 9999;
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const target = new Date(dateStr + "T00:00:00");
      if (isNaN(target.getTime())) return 9999;
      return Math.round((target - today) / 86400000);
    }

    function upCountdownLabel(days) {
      if (days <= 0) return { text: "اليوم!", cls: "today" };
      if (days === 1) return { text: "غدا", cls: "today" };
      if (days <= 7) return { text: `خلال ${days} أيام`, cls: "soon" };
      if (days <= 13) return { text: "الأسبوع القادم", cls: "soon" };
      if (days <= 30) return { text: `خلال ${days} يوما`, cls: "" };
      const months = Math.max(1, Math.round(days / 30));
      return { text: months === 1 ? "خلال شهر" : `خلال ${months} أشهر`, cls: "" };
    }

    const UP_VIEW_KEY = "shashati_up_view_v1";
    const _upViewExtra = {
      mode: (() => {
        try {
          const v = localStorage.getItem(UP_VIEW_KEY);
          return ["timeline", "spotlight", "calendar", "rows"].includes(v) ? v : "timeline";
        } catch (e) { return "timeline"; }
      })(),
      calYear: new Date().getFullYear(),
      calMonth: new Date().getMonth(),
      calSelectedDate: new Date().toISOString().slice(0, 10),
      countdownTimer: null
    };

    function getUpPlatColor(name) {
      if (typeof TMDB_PLATFORMS !== "undefined") {
        const found = TMDB_PLATFORMS.find((p) => p.key === name || p.name === name);
        if (found && found.color) return found.color;
      }
      const n = String(name || "").toLowerCase();
      if (n.includes("netflix")) return "#e50914";
      if (n.includes("apple")) return "#f5f5f7";
      if (n.includes("hbo") || n.includes("max")) return "#7b2cbf";
      if (n.includes("prime")) return "#00a8e1";
      if (n.includes("disney")) return "#1e66f5";
      if (n.includes("hulu")) return "#1ce783";
      if (n.includes("paramount")) return "#0064ff";
      if (n.includes("peacock")) return "#f5c518";
      if (n.includes("crunchy")) return "#f47521";
      return "var(--accent)";
    }

    function fmtArabicDateShort(dateStr) {
      if (!dateStr) return "قريبا";
      const d = new Date(dateStr + "T12:00:00");
      if (isNaN(d.getTime())) return dateStr;
      try {
        const numExt = getNumeralSystem() === "eastern" ? "arab" : "latn"; return d.toLocaleDateString(`ar-SA-u-nu-${numExt}`, { weekday: "short", day: "numeric", month: "short" });
      } catch (e) {
        return dateStr;
      }
    }

    function upBadgeLabel(days) {
      if (days <= 0) return "اليوم!";
      if (days === 1) return "غدا";
      if (days === 2) return "بعد يومين";
      if (days <= 10) return `خلال ${days} أيام`;
      return `خلال ${days} يوما`;
    }

    function upKindBadge(it) {
      if (it.isNewSeries) return `<span class="up-kind-pill is-new">عمل جديد</span>`;
      if (it.epLabel) return `<span class="up-kind-pill is-ep">${esc(it.epLabel)}</span>`;
      return `<span class="up-kind-pill is-ep">حلقة / موسم قادم</span>`;
    }

    function upPosterHtml(it, cls = "up-poster-img") {
      if (it.poster) {
        return `<img class="${cls}" src="${esc(it.poster)}" alt="${esc(it.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`;
      }
      return `<div class="up-poster-fallback">${esc(String(it.title || "?").slice(0, 26))}</div>`;
    }

    function startUpSpotlightCountdown(targetDateStr) {
      if (_upViewExtra.countdownTimer) {
        clearInterval(_upViewExtra.countdownTimer);
        _upViewExtra.countdownTimer = null;
      }
      const el = document.getElementById("upSpotCountdown");
      if (!el || !targetDateStr) return;
      const isUpActive = () => document.body.classList.contains("view-upcoming") && document.getElementById("upSpotCountdown");
      const update = () => {
        if (!isUpActive() && _upViewExtra.countdownTimer) {
          clearInterval(_upViewExtra.countdownTimer);
          _upViewExtra.countdownTimer = null;
          return;
        }
        const now = Date.now();
        const target = new Date(targetDateStr + "T20:00:00").getTime();
        const diff = Math.max(0, target - now);
        const days = Math.floor(diff / 86400000);
        const hrs = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const pad = (n) => String(n).padStart(2, "0");
        el.textContent = days > 0
          ? `${pad(days)} يوم : ${pad(hrs)} ساعة : ${pad(mins)} دقيقة`
          : (diff > 0 ? `${pad(hrs)} ساعة : ${pad(mins)} دقيقة` : "يُعرض اليوم!");
      };
      update();
      _upViewExtra.countdownTimer = setInterval(update, 30000);
    }

    function renderUpTimelineView(filtered, reminders) {
      const groups = [
        { title: "اليوم وغدا", items: filtered.filter((x) => x.days >= 0 && x.days <= 1) },
        { title: "هذا الأسبوع", items: filtered.filter((x) => x.days >= 2 && x.days <= 7) },
        { title: "هذا الشهر", items: filtered.filter((x) => x.days >= 8 && x.days <= 30) },
        { title: "الشهر القادم ولاحقا", items: filtered.filter((x) => x.days > 30) }
      ].filter((g) => g.items.length > 0);

      if (!groups.length) {
        return `<div class="up-empty-state">لا توجد إصدارات قادمة تطابق التصفية الحالية.</div>`;
      }

      return `<div class="up-timeline-wrap">` + groups.map((g) => `
        <div class="up-tl-group">
          <div class="up-tl-head">
            <span class="up-tl-dot" aria-hidden="true"></span>
            <h4>${esc(g.title)}</h4>
            <span class="up-tl-count">${g.items.length}</span>
          </div>
          <div class="up-tl-list">
            ${g.items.map((it) => {
              const isRem = reminders.has(String(it.uid));
              const pColor = getUpPlatColor(it.platform);
              return `
                <article class="up-tl-card" data-up-open="${esc(it.uid)}">
                  <div class="up-tl-poster">${upPosterHtml(it)}</div>
                  <div class="up-tl-info">
                    <div class="up-tl-title-row">
                      <h5 dir="auto">${esc(it.title)}</h5>
                      ${it.origTitle ? `<span class="up-tl-orig" dir="auto">${esc(it.origTitle)}</span>` : ""}
                    </div>
                    <div class="up-tl-meta">
                      <span class="up-plat-badge"><i style="background:${pColor};"></i>${esc(it.platform)}</span>
                      ${upKindBadge(it)}
                      <span class="up-date-txt">${esc(fmtArabicDateShort(it.date))}</span>
                      <span class="up-cd-pill ${it.days <= 1 ? "urgent" : ""}">${esc(upBadgeLabel(it.days))}</span>
                      ${it.rating > 0 ? `<span class="up-rate-pill">★ ${it.rating.toFixed(1)}</span>` : ""}
                    </div>
                  </div>
                  <div class="up-tl-actions">
                    <button type="button" class="up-rem-btn ${isRem ? "active" : ""}" data-up-bell="${esc(it.uid)}">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="${isRem ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                      <span>${isRem ? "تم التذكير" : "ذكرني"}</span>
                    </button>
                  </div>
                </article>`;
            }).join("")}
          </div>
        </div>`).join("") + `</div>`;
    }

    function renderUpSpotlightView(filtered, reminders) {
      if (!filtered.length) {
        return `<div class="up-empty-state">لا توجد إصدارات قادمة تطابق التصفية الحالية.</div>`;
      }
      const spot = [...filtered].sort((a, b) => (b.popularity - a.popularity) || (a.days - b.days))[0];
      const spotRem = reminders.has(String(spot.uid));
      const pColor = getUpPlatColor(spot.platform);
      const rest = filtered.filter((x) => x.uid !== spot.uid).slice(0, 40);

      setTimeout(() => startUpSpotlightCountdown(spot.date), 20);

      return `
        <div class="up-spot-wrap">
          <div class="up-spot-hero" data-up-open="${esc(spot.uid)}">
            ${spot.poster ? `<div class="up-spot-bg" style="background-image:url('${safeCssUrl(spot.backdrop || spot.poster)}');"></div>` : ""}
            <div class="up-spot-vignette"></div>
            <div class="up-spot-inner">
              <div class="up-spot-content">
                <div class="up-spot-kicker">الأكثر ترقبا • <i style="background:${pColor};"></i> ${esc(spot.platform)}</div>
                <h4 dir="auto">${esc(spot.title)}</h4>
                <div class="up-spot-meta">
                  ${upKindBadge(spot)}
                  <span>${esc(fmtArabicDateShort(spot.date))}</span>
                  ${spot.rating > 0 ? `<span class="up-rate-pill">★ ${spot.rating.toFixed(1)}</span>` : ""}
                </div>
                <div class="up-spot-timer" id="upSpotCountdown">جاري الحساب...</div>
                <div class="up-spot-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-up-bell="${esc(spot.uid)}">${spotRem ? "✓ التذكير مفعل" : "فعّل التذكير"}</button>
                  <button type="button" class="btn btn-sm" data-up-add="${esc(spot.uid)}">+ لقائمة الانتظار</button>
                </div>
              </div>
              <div class="up-spot-poster">${upPosterHtml(spot)}</div>
            </div>
          </div>
          <div class="up-spot-grid">
            ${rest.map((it) => {
              const isRem = reminders.has(String(it.uid));
              const c = getUpPlatColor(it.platform);
              return `
                <article class="up-grid-card" data-up-open="${esc(it.uid)}">
                  <div class="up-grid-poster">
                    ${upPosterHtml(it)}
                    <button type="button" class="up-corner-bell ${isRem ? "active" : ""}" data-up-bell="${esc(it.uid)}" title="${isRem ? "إلغاء التذكير" : "تفعيل التذكير"}" aria-label="تذكير">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="${isRem ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                    </button>
                    <span class="up-grid-cd ${it.days <= 1 ? "urgent" : ""}">${esc(upBadgeLabel(it.days))}</span>
                  </div>
                  <div class="up-grid-meta">
                    <h5 dir="auto">${esc(it.title)}</h5>
                    <div class="up-grid-sub">
                      <span><i class="up-mini-dot" style="background:${c};"></i>${esc(it.platform)}</span>
                      <span>${esc(fmtArabicDateShort(it.date))}</span>
                    </div>
                  </div>
                </article>`;
            }).join("")}
          </div>
        </div>`;
    }

    function renderUpCalendarView(filtered, reminders) {
      const y = _upViewExtra.calYear;
      const m = _upViewExtra.calMonth;
      const firstDay = new Date(y, m, 1);
      const lastDate = new Date(y, m + 1, 0).getDate();
      const startDow = firstDay.getDay(); // 0=Sun..6=Sat
      const _mvNow = new Date();
      const todayStr = `${_mvNow.getFullYear()}-${String(_mvNow.getMonth() + 1).padStart(2, "0")}-${String(_mvNow.getDate()).padStart(2, "0")}`;

      const byDate = {};
      filtered.forEach((it) => {
        if (!it.date) return;
        const k = String(it.date).slice(0, 10);
        if (!byDate[k]) byDate[k] = [];
        byDate[k].push(it);
      });

      const monthName = (() => {
        try { return firstDay.toLocaleDateString("ar-SA", { month: "long", year: "numeric" }); }
        catch (e) { return `${y}-${String(m + 1).padStart(2, "0")}`; }
      })();

      if (!byDate[_upViewExtra.calSelectedDate]) {
        const prefix = `${y}-${String(m + 1).padStart(2, "0")}-`;
        const firstInMonth = Object.keys(byDate).sort().find((k) => k.startsWith(prefix));
        if (firstInMonth) _upViewExtra.calSelectedDate = firstInMonth;
      }

      const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
      let cells = "";
      for (let i = 0; i < startDow; i++) cells += `<div class="up-cal-cell empty"></div>`;
      for (let d = 1; d <= lastDate; d++) {
        const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const list = byDate[key] || [];
        const isToday = key === todayStr;
        const isSel = key === _upViewExtra.calSelectedDate;
        const hasLib = list.some((x) => isUpItemInLibrary(x));
        const dots = list.slice(0, 3).map((x) => `<span class="up-cal-thumb" style="${x.poster ? `background-image:url('${safeCssUrl(x.poster)}');` : ""}"></span>`).join("");
        cells += `
          <button type="button" class="up-cal-cell ${isToday ? "today" : ""} ${isSel ? "selected" : ""} ${list.length ? "has-items" : ""} ${hasLib ? "has-lib" : ""}" data-up-cal-day="${key}">
            ${hasLib ? `<span class="up-cal-lib-dot" title="يضم عملا من مكتبتك"></span>` : ""}
            <span class="up-cal-num">${d}</span>
            ${list.length ? `<span class="up-cal-count">${list.length}</span>` : ""}
            ${dots ? `<span class="up-cal-thumbs">${dots}</span>` : ""}
          </button>`;
      }

      const selList = byDate[_upViewExtra.calSelectedDate] || [];
      return `
        <div class="up-cal-layout">
          <div class="up-cal-board">
            <div class="up-cal-nav">
              <button type="button" class="btn btn-sm" id="upCalPrevBtn" aria-label="الشهر السابق">‹</button>
              <h4>${esc(monthName)}</h4>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-sm" id="upCalTodayBtn" title="العودة للشهر الحالي">اليوم</button>
                <button type="button" class="btn btn-sm" id="upCalNextBtn" aria-label="الشهر التالي">›</button>
              </div>
            </div>
            <div class="up-cal-weekdays">${dayNames.map((n) => `<span>${n}</span>`).join("")}</div>
            <div class="up-cal-grid">${cells}</div>
          </div>
          <aside class="up-cal-side">
            <div class="up-cal-side-head">
              <h4>إصدارات ${esc(fmtArabicDateShort(_upViewExtra.calSelectedDate))}</h4>
              <span>${selList.length} ${selList.length === 1 ? "عمل" : "أعمال"}</span>
            </div>
            <div class="up-cal-side-list">
              ${selList.length ? selList.map((it) => {
                const isRem = reminders.has(String(it.uid));
                const c = getUpPlatColor(it.platform);
                return `
                  <article class="up-cal-item" data-up-open="${esc(it.uid)}">
                    <div class="up-cal-item-poster">${upPosterHtml(it)}</div>
                    <div class="up-cal-item-info"><div style="margin-bottom:3px;">${upTypeBadgeHtml(it)}</div>
                      <h5 dir="auto">${esc(it.title)}</h5>
                      <div class="up-cal-item-meta">
                        <span class="up-plat-badge"><i style="background:${c};"></i>${esc(it.platform)}</span>
                        ${upKindBadge(it)}
                      </div>
                      <button type="button" class="up-rem-btn sm ${isRem ? "active" : ""}" data-up-bell="${esc(it.uid)}">
                        ${isRem ? "تم التذكير" : "تذكير"}
                      </button>
                    </div>
                  </article>`;
              }).join("") : `<div class="up-empty-state sm">لا توجد إصدارات مسجلة في هذا اليوم. اختر يوما مميزا في التقويم.</div>`}
            </div>
          </aside>
        </div>`;
    }

    function renderUpRowsView(filtered, reminders) {
      if (!filtered.length) {
        return `<div class="up-empty-state">لا توجد إصدارات قادمة تطابق التصفية الحالية.</div>`;
      }
      const popular = [...filtered].sort((a, b) => (b.popularity - a.popularity) || (b.rating - a.rating)).slice(0, 14);
      const thisWeek = filtered.filter((x) => x.days >= 0 && x.days <= 7).slice(0, 16);
      const brandNew = filtered.filter((x) => x.isNewSeries).slice(0, 16);

      const renderRow = (title, items) => {
        if (!items.length) return "";
        return `
          <div class="up-row-section">
            <h4 class="up-row-title">${esc(title)}</h4>
            <div class="up-row-track">
              ${items.map((it) => {
                const isRem = reminders.has(String(it.uid));
                const c = getUpPlatColor(it.platform);
                const img = it.backdrop || it.poster || "";
                return `
                  <article class="up-wide-card" data-up-open="${esc(it.uid)}">
                    ${img ? `<img class="up-wide-img" src="${esc(img)}" alt="${esc(it.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />` : `<div class="up-wide-fallback"></div>`}
                    <div class="up-wide-grad"></div>
                    <button type="button" class="up-wide-bell ${isRem ? "active" : ""}" data-up-bell="${esc(it.uid)}">
                      ${isRem ? "✓ تم" : "تذكير"}
                    </button>
                    <span class="up-wide-date">${esc(fmtArabicDateShort(it.date))}</span>
                    <div class="up-wide-info">
                      <h5 dir="auto">${esc(it.title)}</h5>
                      <div class="up-wide-meta">
                        <span><i class="up-mini-dot" style="background:${c};"></i>${esc(it.platform)}</span>
                        ${it.isNewSeries ? `<span>• عمل جديد</span>` : (it.epLabel ? `<span>• ${esc(it.epLabel)}</span>` : "")}
                      </div>
                    </div>
                  </article>`;
              }).join("")}
            </div>
          </div>`;
      };

      return `<div class="up-rows-wrap">`
        + renderRow("الأكثر ترقبا ورواجا", popular)
        + renderRow("تصدر هذا الأسبوع", thisWeek)
        + renderRow("أعمال جديدة كليا قريبا", brandNew)
        + `</div>`;
    }

    function isUpItemInLibrary(it) {
      if (!it) return false;
      const tLow = String(it.title || "").trim().toLowerCase();
      if (it.mediaType === "movie") {
        if (typeof _mvState === "undefined" || !Array.isArray(_mvState.movies)) return false;
        return _mvState.movies.some((m) => (it.tmdbId && String(m.tmdbId) === String(it.tmdbId)) || String(m.title || "").trim().toLowerCase() === tLow);
      }
      if (typeof state === "undefined" || !Array.isArray(state.series)) return false;
      return state.series.some((s) => String(s.title || "").trim().toLowerCase() === tLow);
    }
    function upTypeBadgeHtml(it) {
      let b = "";
      if (it.mediaType === "movie") b += `<span class="up-kind-badge is-movie">فيلم قادم</span>`;
      else if (it.isNewSeries) b += `<span class="up-kind-badge is-premiere">عرض أول</span>`;
      else b += `<span class="up-kind-badge is-season">موسم جديد${it.epLabel ? " " + esc(it.epLabel) : ""}</span>`;
      if (isUpItemInLibrary(it)) b += `<span class="up-kind-badge is-lib">في مكتبتك</span>`;
      return b;
    }
    function renderUpRadar() {
      const host = document.getElementById("upRadarGrid");
      const subEl = document.getElementById("upRadarSub");
      const chipsEl = document.getElementById("upTimeChips");
      const dockEl = document.getElementById("upPlatDock");
      if (!host) return;

      // Sync view switcher buttons
      document.querySelectorAll("#upViewSwitcher [data-up-view]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.upView === _upViewExtra.mode);
      });

      const reminders = getUpReminders();
      const wkItems = _upRadarState.items.filter((x) => x.days >= 0 && x.days <= 7);
      const wkSum = document.getElementById("upWeekSummary");
      if (wkSum) {
        if (wkItems.length) {
          const wkTv = wkItems.filter((x) => x.mediaType !== "movie").length;
          const wkMv = wkItems.filter((x) => x.mediaType === "movie").length;
          const wkLib = wkItems.filter((x) => isUpItemInLibrary(x)).length;
          wkSum.style.display = "flex";
          wkSum.innerHTML = `<span>ملخص الأسبوع القادم:</span>
            <span class="up-week-pill">${wkTv} مسلسل / حلقة</span>
            <span class="up-week-pill">${wkMv} فيلم قادم</span>
            ${wkLib ? `<span class="up-week-pill is-lib">★ ${wkLib} من مكتبتك</span>` : ""}`;
        } else { wkSum.style.display = "none"; }
      }
      document.querySelectorAll("#upTypeChips [data-up-type]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.upType === (_upRadarState.mediaType || "all"));
      });
      const uq = String(_upRadarState.search || "").trim().toLowerCase();
      const baseItems = _upRadarState.items.filter((it) => {
        if (_upRadarState.mediaType === "tv" && it.mediaType === "movie") return false;
        if (_upRadarState.mediaType === "movie" && it.mediaType !== "movie") return false;
        if (_upRadarState.platform !== "ALL" && it.platform !== _upRadarState.platform) return false;
        if (uq && !String(it.title || "").toLowerCase().includes(uq) && !String(it.origTitle || "").toLowerCase().includes(uq) && !String(it.platform || "").toLowerCase().includes(uq)) return false;
        return true;
      });
      const counts = {
        all: baseItems.length,
        newOnly: baseItems.filter((x) => x.isNewSeries).length,
        week: baseItems.filter((x) => x.days >= 0 && x.days <= 7).length,
        month: baseItems.filter((x) => x.days >= 0 && x.days <= 30).length,
        reminded: baseItems.filter((x) => reminders.has(String(x.uid))).length
      };

      if (chipsEl) {
        const defs = [
          ["all", "الكل", counts.all],
          ["newOnly", "أعمال جديدة", counts.newOnly],
          ["week", "هذا الأسبوع", counts.week],
          ["month", "هذا الشهر", counts.month],
          ["reminded", "تذكيراتي", counts.reminded]
        ];
        chipsEl.innerHTML = defs.map(([k, lbl, n]) =>
          `<button type="button" class="up-chip ${_upRadarState.bucket === k ? "active" : ""}" data-up-bucket="${k}">${esc(lbl)} <span class="up-chip-n">(${n})</span></button>`
        ).join("");
      }

      if (dockEl && typeof TMDB_PLATFORMS !== "undefined") {
        dockEl.innerHTML = TMDB_PLATFORMS.map((p) =>
          `<button type="button" class="tmdb-plat-chip ${_upRadarState.platform === p.key ? "active" : ""}" data-up-plat="${esc(p.key)}">
            <span class="tmdb-plat-dot" style="background:${p.color};"></span>
            <span>${esc(p.name)}</span>
          </button>`
        ).join("");
      }

      let filtered = baseItems.filter((it) => {
        if (_upRadarState.bucket === "newOnly") return Boolean(it.isNewSeries);
        if (_upRadarState.bucket === "week") return it.days >= 0 && it.days <= 7;
        if (_upRadarState.bucket === "month") return it.days >= 0 && it.days <= 30;
        if (_upRadarState.bucket === "reminded") return reminders.has(String(it.uid));
        return true;
      });

      if (_upRadarState.sort === "soonest") filtered.sort((a, b) => (a.days - b.days) || (b.popularity - a.popularity));
      else if (_upRadarState.sort === "popularity") filtered.sort((a, b) => (b.popularity - a.popularity) || (a.days - b.days));
      else if (_upRadarState.sort === "rating") filtered.sort((a, b) => (b.rating - a.rating) || (a.days - b.days));

      if (subEl) {
        subEl.textContent = _upRadarState.loading
          ? "جاري جلب أحدث الإصدارات القادمة..."
          : `${filtered.length} عملا قادما • المصدر: ${_upRadarState.source || "—"}`;
      }

      if (_upRadarState.loading) {
        host.innerHTML = `<div class="up-spot-grid">${Array.from({ length: 10 }).map(() => `<div class="d-skeleton" aria-hidden="true"></div>`).join("")}</div>`;
        return;
      }

      if (_upViewExtra.countdownTimer && _upViewExtra.mode !== "spotlight") {
        clearInterval(_upViewExtra.countdownTimer);
        _upViewExtra.countdownTimer = null;
      }

      if (_upViewExtra.mode === "spotlight") host.innerHTML = renderUpSpotlightView(filtered, reminders);
      else if (_upViewExtra.mode === "calendar") host.innerHTML = renderUpCalendarView(filtered, reminders);
      else if (_upViewExtra.mode === "rows") host.innerHTML = renderUpRowsView(filtered, reminders);
      else host.innerHTML = renderUpTimelineView(filtered, reminders);
    }

    async function loadUpcomingRadar(force = false) {
      if (_upRadarState.loading) return;
      if (_upRadarState.loaded && !force) { renderUpRadar(); return; }
      _upRadarState.loading = true;
      renderUpRadar();

      const key = typeof getTmdbKey === "function" ? getTmdbKey() : "";
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStr = today.toISOString().slice(0, 10);
      const end = new Date(today.getTime() + 180 * 86400000);
      const endDate = end.toISOString().slice(0, 10);
      const results = [];
      const seen = new Set();

      if (key) {
        try {
          const plats = [
            ["Netflix", "213"],
            ["HBO / Max", "49|3186"],
            ["Apple TV+", "2552"],
            ["Prime Video", "1024"],
            ["Disney+", "2739"],
            ["Hulu", "453"],
            ["Paramount+", "4330"],
            ["Peacock", "3353"],
            ["Crunchyroll", "1112"]
          ];
          const pushTmdbTv = (raw, platName, isNew = true) => {
            const uid = "tmdb_" + raw.id;
            const existing = results.find((x) => x.uid === uid);
            if (existing) { if (platName && platName !== "TMDB" && existing.platform === "TMDB") existing.platform = platName; return; }
            const dStr = raw.first_air_date || "";
            const days = upDaysUntil(dStr);
            if (!dStr || days < 0) return;
            seen.add(uid);
            const title = (raw.name || raw.original_name || "Untitled").trim();
            const origTitle = (raw.original_name && raw.original_name.toLowerCase() !== title.toLowerCase()) ? raw.original_name : "";
            results.push({
              uid, mediaType: "tv", tmdbId: raw.id, isTmdb: true, isNewSeries: isNew, epLabel: "",
              raw, title, origTitle, date: dStr, days,
              rating: Number(raw.vote_average || 0), popularity: Number(raw.popularity || 0),
              poster: raw.poster_path ? `https://image.tmdb.org/t/p/w342${raw.poster_path}` : "",
              backdrop: raw.backdrop_path ? `https://image.tmdb.org/t/p/w780${raw.backdrop_path}` : "",
              platform: platName || "TMDB"
            });
          };
          const tvPages = [1, 2, 3].map(async (pg) => {
            const r = await fetchWithTimeout(`https://api.themoviedb.org/3/discover/tv?api_key=${encodeURIComponent(key)}&language=en-US&sort_by=popularity.desc&first_air_date.gte=${todayStr}&first_air_date.lte=${endDate}&page=${pg}`, 12000);
            if (!r.ok) return;
            ((await r.json()).results || []).forEach((raw) => pushTmdbTv(raw, "TMDB", true));
          });
          // Returning / airing soon seasons within next 30 days
          const soonEnd = new Date(today.getTime() + 30 * 86400000).toISOString().slice(0, 10);
          const retPages = [1, 2].map(async (pg) => {
            const r = await fetchWithTimeout(`https://api.themoviedb.org/3/discover/tv?api_key=${encodeURIComponent(key)}&language=en-US&sort_by=popularity.desc&air_date.gte=${todayStr}&air_date.lte=${soonEnd}&first_air_date.lte=${todayStr}&page=${pg}`, 12000);
            if (!r.ok) return;
            ((await r.json()).results || []).forEach((raw) => {
              const uid = "tmdb_" + raw.id;
              if (seen.has(uid)) return;
              seen.add(uid);
              const title = (raw.name || raw.original_name || "Untitled").trim();
              const origTitle = (raw.original_name && raw.original_name.toLowerCase() !== title.toLowerCase()) ? raw.original_name : "";
              results.push({
                uid, mediaType: "tv", tmdbId: raw.id, isTmdb: true, isNewSeries: false, epLabel: "",
                raw, title, origTitle, date: soonEnd, days: 7,
                rating: Number(raw.vote_average || 0), popularity: Number(raw.popularity || 0),
                poster: raw.poster_path ? `https://image.tmdb.org/t/p/w342${raw.poster_path}` : "",
                backdrop: raw.backdrop_path ? `https://image.tmdb.org/t/p/w780${raw.backdrop_path}` : "",
                platform: "موسم جديد"
              });
            });
          });
          // Upcoming Movies from TMDB directly inside Upcoming Radar!
          const mvPages = [1, 2].map(async (pg) => {
            const r = await fetchWithTimeout(`https://api.themoviedb.org/3/movie/upcoming?api_key=${encodeURIComponent(key)}&language=en-US&page=${pg}`);
            if (!r.ok) return;
            ((await r.json()).results || []).forEach((raw) => {
              const uid = "tm_mv_" + raw.id;
              if (seen.has(uid) || !raw.title) return;
              const dStr = raw.release_date || "";
              const days = upDaysUntil(dStr);
              if (!dStr || days < 0) return;
              seen.add(uid);
              const title = String(raw.title || raw.original_title || "").trim();
              const origTitle = (raw.original_title && raw.original_title.toLowerCase() !== title.toLowerCase()) ? raw.original_title : "";
              results.push({
                uid, mediaType: "movie", tmdbId: raw.id, isTmdb: true, isNewSeries: true, epLabel: "",
                raw, title, origTitle, date: dStr, days,
                rating: Number(raw.vote_average || 0), popularity: Number(raw.popularity || 0),
                poster: raw.poster_path ? `https://image.tmdb.org/t/p/w342${raw.poster_path}` : "",
                backdrop: raw.backdrop_path ? `https://image.tmdb.org/t/p/w780${raw.backdrop_path}` : "",
                platform: "سينما"
              });
            });
          });
          await Promise.all([...tvPages, ...retPages, ...mvPages]);
          const platReqs = plats.map(async ([name, ids]) => {
            const u = `https://api.themoviedb.org/3/discover/tv?api_key=${encodeURIComponent(key)}&language=en-US&with_networks=${encodeURIComponent(ids)}&sort_by=first_air_date.asc&first_air_date.gte=${todayStr}&first_air_date.lte=${endDate}&page=1`;
            const r = await fetchWithTimeout(u, 12000);
            if (!r.ok) return;
            ((await r.json()).results || []).slice(0, 12).forEach((raw) => {
              const uid = "tmdb_" + raw.id;
              const existing = results.find((x) => x.uid === uid);
              if (existing) { existing.platform = name; return; }
              const dStr = raw.first_air_date || "";
              const days = upDaysUntil(dStr);
              if (!dStr || days < 0) return;
              seen.add(uid);
              const title = (raw.name || raw.original_name || "Untitled").trim();
              const origTitle = (raw.original_name && raw.original_name.toLowerCase() !== title.toLowerCase()) ? raw.original_name : "";
              results.push({
                uid,
                isTmdb: true,
                isNewSeries: true,
                epLabel: "",
                raw,
                title,
                origTitle,
                date: dStr,
                days,
                rating: Number(raw.vote_average || 0),
                popularity: Number(raw.popularity || 0),
                poster: raw.poster_path ? `https://image.tmdb.org/t/p/w342${raw.poster_path}` : "",
                backdrop: raw.backdrop_path ? `https://image.tmdb.org/t/p/w780${raw.backdrop_path}` : "",
                platform: name
              });
            });
          });
          await Promise.all(platReqs);
          _upRadarState.source = "TMDB المباشر";
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }

      // Live TVmaze upcoming web-schedule fallback (REAL posters + REAL future air dates!)
      if (!results.length) {
        try {
          const offsets = [0, 1, 2, 3, 5, 7, 10, 14, 21, 30];
          const fetches = offsets.map(async (off) => {
            const dt = new Date(today.getTime() + off * 86400000).toISOString().slice(0, 10);
            const r = await fetchWithTimeout(`https://api.tvmaze.com/schedule/web?date=${dt}`, 12000);
            if (!r.ok) return [];
            return await r.json();
          });
          const batches = await Promise.all(fetches);
          batches.flat().forEach((ep) => {
            const show = ep && ep._embedded && ep._embedded.show ? ep._embedded.show : (ep && ep.show);
            if (!show || !show.id || !show.name) return;
            const airdate = (ep && ep.airdate) || "";
            const days = upDaysUntil(airdate);
            if (!airdate || days < 0) return;
            const img = (show.image && (show.image.medium || show.image.original)) || "";
            const backdrop = (show.image && (show.image.original || show.image.medium)) || "";
            if (!img) return; // skip posterless filler entries
            const uid = "tvm_" + show.id;
            if (seen.has(uid)) return;
            seen.add(uid);
            const rawNet = (show.webChannel && show.webChannel.name) || (show.network && show.network.name) || "";
            const mappedPlat = (typeof mapNetworkToPlatform === "function" ? mapNetworkToPlatform(rawNet) : "") || rawNet || "Other";
            const isNewSeries = Boolean(show.premiered && upDaysUntil(show.premiered) >= -3) || (ep.season === 1 && ep.number === 1);
            const epLabel = ep.season && ep.number ? `م${ep.season} ح${ep.number}` : "";
            results.push({
              uid,
              isTmdb: false,
              tvmazeId: show.id,
              isNewSeries,
              epLabel,
              raw: { tvmazeId: show.id, title: show.name, platform: mappedPlat, cover: img, coverFull: backdrop, premiered: show.premiered || "", airdate, summary: show.summary ? String(show.summary).replace(/<[^>]+>/g, "").trim() : "", rating: Number((show.rating && show.rating.average) || 0), year: show.premiered ? String(show.premiered).slice(0, 4) : "" },
              title: show.name,
              origTitle: "",
              date: airdate,
              days,
              rating: Number((show.rating && show.rating.average) || 0),
              popularity: Number(show.weight || ((show.rating && show.rating.average) || 0) * 10 || 10),
              poster: img,
              backdrop,
              platform: mappedPlat
            });
          });
          _upRadarState.source = "TVmaze المباشر (إصدارات قادمة)";
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }

      // Final safety fallback using discoverState.items (ONLY with valid poster + valid future airdate!)
      if (!results.length && typeof discoverState !== "undefined" && Array.isArray(discoverState.items)) {
        discoverState.items.forEach((it) => {
          const dStr = it.airdate || "";
          const days = upDaysUntil(dStr);
          const poster = it.cover || it.coverFull || it.poster || "";
          if (!dStr || days < 0 || !poster) return;
          const id = it.tvmazeId || it.id;
          const uid = "tvm_" + id;
          if (seen.has(uid)) return;
          seen.add(uid);
          const isNewSeries = Boolean(it.premiered && upDaysUntil(it.premiered) >= -7);
          results.push({
            uid,
            isTmdb: false,
            tvmazeId: id,
            isNewSeries,
            epLabel: "",
            raw: it,
            title: it.title || "Untitled",
            origTitle: "",
            date: dStr,
            days,
            rating: Number(it.rating || 0),
            popularity: Number(it.weight || it.rating || 0),
            poster,
            backdrop: it.coverFull || poster,
            platform: it.platform || "Other"
          });
        });
        _upRadarState.source = "TVmaze (ذاكرة محلية)";
      }

      _upRadarState.items = results;
      _upRadarState.loaded = true;
      _upRadarState.loading = false;
      renderUpRadar();
    }

    function initUpcomingRadarOnce() {
      if (_upRadarState.inited) return;
      _upRadarState.inited = true;
      updateUpTabBadge();
      document.getElementById("upRadarSort")?.addEventListener("change", (e) => {
        _upRadarState.sort = e.target.value;
        renderUpRadar();
      });
      document.getElementById("upRadarRefreshBtn")?.addEventListener("click", () => {
        loadUpcomingRadar(true);
      });
      document.addEventListener("click", (e) => {
        const vw = e.target.closest("[data-up-view]");
        if (vw) {
          _upViewExtra.mode = vw.dataset.upView;
          try { localStorage.setItem(UP_VIEW_KEY, _upViewExtra.mode); } catch (err) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", err); }
          renderUpRadar();
          return;
        }
        const calDay = e.target.closest("[data-up-cal-day]");
        if (calDay) {
          _upViewExtra.calSelectedDate = calDay.dataset.upCalDay;
          renderUpRadar();
          return;
        }
        if (e.target.closest("#upCalPrevBtn")) {
          _upViewExtra.calMonth--;
          if (_upViewExtra.calMonth < 0) { _upViewExtra.calMonth = 11; _upViewExtra.calYear--; }
          renderUpRadar();
          return;
        }
        if (e.target.closest("#upCalNextBtn")) {
          _upViewExtra.calMonth++;
          if (_upViewExtra.calMonth > 11) { _upViewExtra.calMonth = 0; _upViewExtra.calYear++; }
          renderUpRadar();
          return;
        }
        const bc = e.target.closest("[data-up-bucket]");
        if (bc) {
          _upRadarState.bucket = bc.dataset.upBucket;
          renderUpRadar();
          return;
        }
        const pc = e.target.closest("[data-up-plat]");
        if (pc) {
          _upRadarState.platform = pc.dataset.upPlat;
          renderUpRadar();
          return;
        }
        const bell = e.target.closest("[data-up-bell]");
        if (bell) {
          e.stopPropagation();
          e.preventDefault();
          const id = String(bell.dataset.upBell);
          const rem = getUpReminders();
          if (rem.has(id)) { rem.delete(id); showToast("تم إلغاء التذكير"); }
          else { rem.add(id); showToast("تم تفعيل التذكير لهذا المسلسل"); }
          saveUpReminders(rem);
          renderUpRadar();
          return;
        }
        const addBtn = e.target.closest("[data-up-add]");
        if (addBtn) {
          e.stopPropagation();
          e.preventDefault();
          const it = _upRadarState.items.find((x) => String(x.uid) === String(addBtn.dataset.upAdd));
          if (!it) return;
          if (it.isTmdb && typeof addTmdbItemToLibrary === "function") {
            addTmdbItemToLibrary(it.raw, "planned");
          } else {
            const newShow = {
              id: "s_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
              title: it.title,
              status: "planned",
              platform: it.platform || "Other",
              season: 1,
              episode: 0,
              rating: it.rating || 0,
              personalRating: 0,
              cover: it.poster || "",
              year: (it.date || "").slice(0, 4),
              updatedAt: Date.now()
            };
            state.series.unshift(newShow);
            saveState();
            if (typeof scheduleGistPush === "function") scheduleGistPush();
            renderAll();
            showToast(`تمت إضافة ${it.title} إلى قائمة الانتظار`);
          }
          renderUpRadar();
          return;
        }
        const openCard = e.target.closest("[data-up-open]");
        if (openCard) {
          const it = _upRadarState.items.find((x) => String(x.uid) === String(openCard.dataset.upOpen));
          if (!it) return;
          if (it.isTmdb && typeof openTmdbCatalogDetail === "function") openTmdbCatalogDetail(it.raw);
          else if (typeof openDiscoverDetail === "function" && it.tvmazeId) openDiscoverDetail(it.tvmazeId);
        }
      });
    }
    setTimeout(updateUpTabBadge, 400);

    document.getElementById("discoverTmdbLatestBtn")?.addEventListener("click", () => {
      const curPlat = (discoverState && discoverState.platform && discoverState.platform !== "ALL") ? discoverState.platform : "ALL";
      const tmdbTab = document.querySelector('.d-tab[data-dmode="tmdb_originals"]');
      if (typeof _tmdbCatState !== "undefined") {
        _tmdbCatState.platform = curPlat;
        _tmdbCatState.sort = "first_air_date.desc";
        _tmdbCatState.era = "2024-2026";
        _tmdbCatState.query = "";
        const sSel = document.getElementById("tmdbCatSort"); if (sSel) sSel.value = "first_air_date.desc";
        const eSel = document.getElementById("tmdbCatEra"); if (eSel) eSel.value = "2024-2026";
        const qInp = document.getElementById("tmdbCatSearch"); if (qInp) qInp.value = "";
      }
      if (tmdbTab) tmdbTab.click();
    });
    // === v1.15.0: All 8 Features Runtime ===
    const NEXT_EPS_CACHE_KEY = "shashati_next_eps_cache_v1";

    // (1) Active Shows Next-Episode Radar
    async function loadActiveEpsRadar(force = false) {
      const listEl = document.getElementById("activeEpsList");
      const subEl = document.getElementById("activeEpsSub");
      if (!listEl) return;
      const key = (prefs.tmdbKey || "").trim();
      if (!key) {
        listEl.innerHTML = `<div class="empty-state-nice">أضف مفتاح TMDB في الإعدادات لعرض مواعيد الحلقات القادمة لمسلسلاتك النشطة.</div>`;
        if (subEl) subEl.textContent = "مطلوب مفتاح TMDB";
        return;
      }
      try {
        const cached = JSON.parse(localStorage.getItem(NEXT_EPS_CACHE_KEY) || "null");
        if (!force && cached && cached.ts && Date.now() - cached.ts < 6 * 3600 * 1000 && Array.isArray(cached.items)) {
          renderActiveEpsList(cached.items);
          if (subEl) subEl.textContent = `${cached.items.length} مسلسلات نشطة بموعد حلقة قادمة (مخزن مؤقتا)`;
          return;
        }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }

      const watching = state.series.filter((s) => s.status === "watching").slice(0, 20);
      if (!watching.length) {
        listEl.innerHTML = `<div class="empty-state-nice">لا توجد مسلسلات قيد المتابعة حاليا.</div>`;
        if (subEl) subEl.textContent = "0 مسلسلات نشطة";
        return;
      }
      listEl.innerHTML = Array.from({ length: 4 }).map(() => `<div class="shimmer-block" style="height:76px;border-radius:14px;"></div>`).join("");
      if (subEl) subEl.textContent = `جاري فحص ${watching.length} مسلسلات من TMDB...`;

      const found = [];
      await Promise.all(watching.map(async (s) => {
        try {
          let tid = s.tmdbId;
          if (!tid) {
            const sr = await fetchWithTimeout(`https://api.themoviedb.org/3/search/tv?api_key=${encodeURIComponent(key)}&language=en-US&query=${encodeURIComponent(s.title || "")}`, 12000);
            if (!sr.ok) return;
            const sd = await sr.json();
            if (sd.results && sd.results[0]) {
              tid = sd.results[0].id;
              s.tmdbId = tid;
            }
          }
          if (!tid) return;
          const dr = await fetchWithTimeout(`https://api.themoviedb.org/3/tv/${encodeURIComponent(tid)}?api_key=${encodeURIComponent(key)}&language=en-US`, 12000);
          if (!dr.ok) return;
          const d = await dr.json();
          const ne = d.next_episode_to_air;
          if (ne && ne.air_date) {
            const days = typeof upDaysUntil === "function" ? upDaysUntil(ne.air_date) : 99;
            found.push({
              id: s.id,
              title: s.title,
              cover: s.cover || (d.poster_path ? `https://image.tmdb.org/t/p/w185${d.poster_path}` : ""),
              airDate: ne.air_date,
              season: ne.season_number || 1,
              episode: ne.episode_number || 1,
              epName: ne.name || "",
              days
            });
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }));
      found.sort((a, b) => a.days - b.days);
      saveState();
      try { localStorage.setItem(NEXT_EPS_CACHE_KEY, JSON.stringify({ ts: Date.now(), items: found })); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      renderActiveEpsList(found);
      if (subEl) subEl.textContent = found.length ? `تم العثور على ${found.length} حلقات قادمة قريبا` : "لا توجد حلقات جديدة مجدولة حاليا لمسلسلاتك النشطة.";
      updateNotifBell();
    }

    function renderActiveEpsList(items) {
      const listEl = document.getElementById("activeEpsList");
      if (!listEl) return;
      if (!items.length) {
        listEl.innerHTML = `<div class="empty-state-nice">لا توجد حلقات جديدة معلن عنها لمسلسلاتك النشطة حاليا.</div>`;
        return;
      }
      listEl.innerHTML = items.map((x) => {
        const cd = typeof upCountdownLabel === "function" ? upCountdownLabel(x.days) : { text: x.airDate, cls: "" };
        return `<div class="ae-row" data-cwopen="${esc(x.id)}">
          ${x.cover ? `<img decoding="async" class="ae-thumb" src="${esc(x.cover)}" alt="${esc(x.title)}" loading="lazy" />` : `<div class="ae-thumb"></div>`}
          <div class="ae-info">
            <div class="ae-title" dir="auto">${esc(x.title)}</div>
            <div class="ae-meta">موسم ${x.season} • حلقة ${x.episode}${x.epName ? " — " + esc(x.epName) : ""} (${esc(x.airDate)})</div>
          </div>
          <span class="ae-badge ${cd.cls}">${esc(cd.text)}</span>
        </div>`;
      }).join("");
    }

    // (2) Notification Bell & Center
    function collectNotifAlerts() {
      const alerts = [];
      try {
        const cached = JSON.parse(localStorage.getItem(NEXT_EPS_CACHE_KEY) || "null");
        if (cached && Array.isArray(cached.items)) {
          cached.items.filter((x) => x.days >= 0 && x.days <= 7).forEach((x) => {
            alerts.push({ id: x.id, title: x.title, desc: `حلقة جديدة: م${x.season} ح${x.episode} (${x.airDate})`, days: x.days, isLib: true });
          });
        }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      if (typeof getUpReminders === "function" && typeof _upRadarState !== "undefined" && Array.isArray(_upRadarState.items)) {
        const rem = getUpReminders();
        _upRadarState.items.filter((x) => rem.has(String(x.uid)) && x.days >= 0 && x.days <= 7).forEach((x) => {
          alerts.push({ uid: x.uid, title: x.title, desc: `تذكير عرض قادم: ${x.date}`, days: x.days, isLib: false });
        });
      }
      if (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) {
        const today = new Date().toISOString().slice(0, 10);
        const nowMs = new Date(today + "T00:00:00").getTime();
        _mvState.movies.forEach((m) => {
          if (!m || m.status === "completed" || !m.releaseDate || m.releaseDate < today) return;
          const days = Math.max(0, Math.ceil((new Date(m.releaseDate + "T00:00:00").getTime() - nowMs) / 86400000));
          if (days <= 14) {
            alerts.push({ id: m.id, mvId: m.id, title: m.title, desc: `فيلم منتظر: ${m.releaseDate}`, days, isLib: false, isMovie: true });
          }
        });
      }
      return alerts.sort((a, b) => a.days - b.days);
    }

    function updateNotifBell() {
      const b = document.getElementById("notifBellBadge");
      if (!b) return;
      const n = collectNotifAlerts().length;
      b.textContent = String(n);
      b.style.display = n > 0 ? "inline-flex" : "none";
    }

    function renderNotifCenter() {
      const list = document.getElementById("notifCenterList");
      if (!list) return;
      const alerts = collectNotifAlerts();
      if (!alerts.length) {
        list.innerHTML = `<div class="empty-state-nice">لا توجد تنبيهات عاجلة خلال الأيام السبعة المقبلة. اضغط على «حلقاتي القادمة» في الأدوات لفحص المواعيد.</div>`;
        return;
      }
      list.innerHTML = alerts.map((a) => {
        const cd = typeof upCountdownLabel === "function" ? upCountdownLabel(a.days) : { text: "", cls: "" };
        return `<div class="ae-row" ${a.isMovie ? `data-notif-mv="${esc(a.mvId)}"` : (a.isLib ? `data-cwopen="${esc(a.id)}"` : `data-notif-rem="${esc(a.uid)}"`)}>
          <div class="ae-info">
            <div class="ae-title" dir="auto">${esc(a.title)}</div>
            <div class="ae-meta">${esc(a.desc)}</div>
          </div>
          <span class="ae-badge ${cd.cls}">${esc(cd.text)}</span>
        </div>`;
      }).join("");
    }

    document.getElementById("openActiveEpsBtn")?.addEventListener("click", () => {
      openModal("activeEpsRadarModal");
      loadActiveEpsRadar(false);
    });
    document.getElementById("refreshActiveEpsBtn")?.addEventListener("click", () => loadActiveEpsRadar(true));
    document.getElementById("notifBellBtn")?.addEventListener("click", () => {
      renderNotifCenter();
      openModal("notifCenterModal");
    });
    document.getElementById("enableBrowserNotifBtn")?.addEventListener("click", async () => {
      if (!("Notification" in window)) {
        showToast("متصفحك لا يدعم إشعارات سطح المكتب");
        return;
      }
      const p = await Notification.requestPermission();
      if (p === "granted") {
        showToast("تم تفعيل إشعارات المتصفح بنجاح");
        const alerts = collectNotifAlerts();
        if (alerts.length) {
          try { new Notification("شاشتي — تنبيه حلقة قادمة", { body: `${alerts[0].title}: ${alerts[0].desc}` }); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
        }
      } else {
        showToast("تم رفض إذن الإشعارات");
      }
    });

    // (4) Per-Season Rating/Note + Rewatch Counter
    function getCurrentEditingItem() {
      const id = document.getElementById("fId")?.value;
      return id ? state.series.find((x) => x.id === id) : null;
    }
    function syncSeasonMetaFields() {
      const item = getCurrentEditingItem();
      const sNum = Number(document.getElementById("hSeasonToolSelect")?.value) || 1;
      const rInp = document.getElementById("hSeasonRatingInput");
      const sm = (item && item.seasonRatings && item.seasonRatings[sNum]) || {};
      if (rInp) rInp.value = sm.rating ? sm.rating : "";
    }
    function saveSeasonMetaFields() {
      const item = getCurrentEditingItem();
      if (!item) return;
      const sNum = Number(document.getElementById("hSeasonToolSelect")?.value) || 1;
      if (!item.seasonRatings) item.seasonRatings = {};
      const rv = Number(document.getElementById("hSeasonRatingInput")?.value) || 0;
      const _smNow = Date.now();
      item.seasonRatings[sNum] = { rating: rv };
      item.updatedAt = _smNow;
      item.sourceOrder = _smNow;
      saveState();
    }
    document.getElementById("hSeasonToolSelect")?.addEventListener("change", syncSeasonMetaFields);
    document.getElementById("hSeasonRatingInput")?.addEventListener("change", saveSeasonMetaFields);
    if (typeof openEditModal === "function") {
      const _origOpenEditV115 = openEditModal;
      openEditModal = function(id) {
        _origOpenEditV115(id);
        setTimeout(syncSeasonMetaFields, 40);
      };
    }

    // (5) One-Click TMDB Auto-Fill inside Edit Modal
    document.getElementById("tmdbAutoFillBtn")?.addEventListener("click", async () => {
      const key = (prefs.tmdbKey || "").trim();
      if (!key) { showToast("أضف مفتاح TMDB في الإعدادات أولا"); return; }
      const titleEl = document.getElementById("fTitle");
      const q = (titleEl?.value || "").trim();
      if (!q) { showToast("اكتب اسم المسلسل أولا"); return; }
      const btn = document.getElementById("tmdbAutoFillBtn");
      btn.disabled = true; btn.textContent = "جاري الجلب...";
      try {
        const sr = await fetchWithTimeout(`https://api.themoviedb.org/3/search/tv?api_key=${encodeURIComponent(key)}&language=en-US&query=${encodeURIComponent(q)}`, 12000);
        const sd = await sr.json();
        const hit = sd.results && sd.results[0];
        if (!hit) { showToast("لم يتم العثور على المسلسل في TMDB"); return; }
        const dr = await fetchWithTimeout(`https://api.themoviedb.org/3/tv/${hit.id}?api_key=${encodeURIComponent(key)}&language=en-US&append_to_response=external_ids,translations`, 12000);
        const d = await dr.json();
        const item = getCurrentEditingItem();
        if (d.poster_path && document.getElementById("fCover")) document.getElementById("fCover").value = `https://image.tmdb.org/t/p/w500${d.poster_path}`;
        if (d.first_air_date && document.getElementById("fYear")) document.getElementById("fYear").value = d.first_air_date.slice(0, 4);
        if (d.vote_average && document.getElementById("fRating")) document.getElementById("fRating").value = Number(d.vote_average).toFixed(1);
        if (d.external_ids && d.external_ids.imdb_id && document.getElementById("fImdb")) document.getElementById("fImdb").value = d.external_ids.imdb_id;
        if (item) {
          item.tmdbId = d.id;
          if (d.number_of_seasons) item.totalSeasons = d.number_of_seasons;
          if (d.poster_path) item.cover = `https://image.tmdb.org/t/p/w500${d.poster_path}`;
          if (d.first_air_date) item.year = d.first_air_date.slice(0, 4);
          if (d.vote_average) item.rating = Number(Number(d.vote_average).toFixed(1));
          if (d.external_ids && d.external_ids.imdb_id) item.imdbId = d.external_ids.imdb_id;
          if (Array.isArray(d.genres) && d.genres.length) item.genres = d.genres.map((g) => g.name);
          const trs = d.translations && Array.isArray(d.translations.translations) ? d.translations.translations : [];
          const arTr = trs.find((t) => t.iso_639_1 === "ar" && t.data && t.data.overview && t.data.overview.trim());
          if (!item.notes && (arTr || d.overview)) {
            item.notes = arTr ? arTr.data.overview.trim() : d.overview.trim();
            const nEl = document.getElementById("fNotes"); if (nEl) nEl.value = item.notes;
          }
          const _tmNow = Date.now();
          item.updatedAt = _tmNow;
          item.sourceOrder = _tmNow;
          saveState();
          renderAll();
        }
        showToast(`تم إكمال بيانات ${d.name || q} بنجاح (${d.number_of_seasons || 1} مواسم)`);
      } catch (e) {
        showToast("تعذر الجلب من TMDB");
      } finally {
        btn.disabled = false; btn.textContent = "إكمال تلقائي من TMDB";
      }
    });

    // (6) Shashati Wrapped Modal + PNG Export
    async function renderWrappedCardModal() {
      const grid = document.getElementById("wrappedStatsGrid");
      const canvas = document.getElementById("wrappedCanvas");
      if (!grid || !canvas) return;
      const total = state.series.length;
      const completed = state.series.filter((s) => s.status === "completed").length;
      const totalEps = state.series.reduce((sum, s) => sum + (Number(s.episode) || 0), 0);
      const estHours = Math.round(totalEps * 0.72);
      const platCount = new Map();
      const genreCount = new Map();
      state.series.forEach((s) => {
        if (s.platform && s.platform !== "Other") platCount.set(s.platform, (platCount.get(s.platform) || 0) + 1);
        (s.genres || []).forEach((g) => genreCount.set(g, (genreCount.get(g) || 0) + 1));
      });
      const topPlat = ([...platCount.entries()].sort((a, b) => b[1] - a[1])[0] || ["—"])[0];
      const topGenre = ([...genreCount.entries()].sort((a, b) => b[1] - a[1])[0] || ["—"])[0];
      const streak = typeof getWatchStreak === "function" ? getWatchStreak() : 0;
      const top5 = [...state.series].sort((a, b) => (Number(b.personalRating || b.rating) || 0) - (Number(a.personalRating || a.rating) || 0)).slice(0, 5);

      grid.innerHTML = [
        [total, "مسلسلا في مكتبتك"],
        [completed, "مكتملة"],
        [totalEps, "حلقة مسجلة"],
        [estHours + " س", "ساعات تقريبية"],
        [topPlat, "أكثر منصة"],
        [streak + " يوم", "سلسلة حالية"]
      ].map(([v, l]) => `<div class="wrapped-kpi"><strong>${esc(String(v))}</strong><span>${esc(l)}</span></div>`).join("");

      try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      const ctx = canvas.getContext("2d");
      const W = 1080, H = 1350;
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#1c1612");
      bg.addColorStop(1, "#0d0a08");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(212,170,112,0.45)";
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, W - 84, H - 84);

      ctx.fillStyle = "#d4aa70";
      ctx.textAlign = "right";
      ctx.font = "800 68px Cairo, sans-serif";
      ctx.fillText("ملخص شاشتي", W - 92, 165);
      ctx.fillStyle = "rgba(245,237,228,0.72)";
      ctx.font = "600 30px Cairo, sans-serif";
      ctx.fillText(`أفضل منصة: ${topPlat}  •  أبرز تصنيف: ${topGenre}`, W - 92, 222);

      const cards = [
        [String(total), "إجمالي الأعمال"],
        [String(totalEps), "حلقة مشاهدة"],
        [`${estHours} ساعة`, "وقت المشاهدة"],
        [String(completed), "أعمال مكتملة"]
      ];
      cards.forEach(([val, lbl], i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = 92 + col * 460;
        const y = 290 + row * 180;
        ctx.fillStyle = "rgba(255,255,255,0.05)";
        ctx.fillRect(x, y, 436, 152);
        ctx.strokeStyle = "rgba(212,170,112,0.28)";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, 436, 152);
        ctx.textAlign = "center";
        ctx.fillStyle = "#d4aa70";
        ctx.font = "800 54px Cairo, sans-serif";
        ctx.fillText(val, x + 218, y + 78);
        ctx.fillStyle = "rgba(245,237,228,0.78)";
        ctx.font = "600 26px Cairo, sans-serif";
        ctx.fillText(lbl, x + 218, y + 124);
      });

      ctx.textAlign = "right";
      ctx.fillStyle = "#d4aa70";
      ctx.font = "800 40px Cairo, sans-serif";
      ctx.fillText("أعلى 5 أعمال في مكتبتي", W - 92, 725);
      top5.forEach((s, i) => {
        const y = 795 + i * 86;
        ctx.fillStyle = "rgba(255,255,255,0.04)";
        ctx.fillRect(92, y - 48, W - 184, 68);
        ctx.fillStyle = "#f5ede4";
        ctx.textAlign = "right";
        ctx.font = "700 32px Cairo, sans-serif";
        ctx.fillText(`${i + 1}. ${s.title}`, W - 122, y);
        const r = Number(s.personalRating || s.rating || 0);
        if (r > 0) {
          ctx.fillStyle = "#d4aa70";
          ctx.textAlign = "left";
          ctx.fillText(`★ ${r.toFixed(1)}`, 122, y);
        }
      });

      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(245,237,228,0.45)";
      ctx.font = "600 24px Cairo, sans-serif";
      ctx.fillText(`شاشتي • الإصدار v${APP_VERSION}`, W / 2, H - 86);
    }

    document.getElementById("openWrappedCardBtn")?.addEventListener("click", () => {
      openModal("wrappedCardModal");
      renderWrappedCardModal();
    });
    document.getElementById("downloadWrappedPngBtn")?.addEventListener("click", () => {
      const c = document.getElementById("wrappedCanvas");
      if (!c) return;
      const a = document.createElement("a");
      a.href = c.toDataURL("image/png");
      a.download = `shashati-wrapped-${new Date().getFullYear()}.png`;
      a.click();
      showToast("تم حفظ صورة ملخص شاشتي");
    });

    // (7) Wire Lite & Mobile inline search/sort
    let _liteSearchT = null;
    document.getElementById("liteSearchInput")?.addEventListener("input", () => { clearTimeout(_liteSearchT); _liteSearchT = setTimeout(() => { if (typeof renderLiteAppLayout === "function") renderLiteAppLayout(); }, 160); });
    document.getElementById("liteSortSelect")?.addEventListener("change", () => { if (typeof renderLiteAppLayout === "function") renderLiteAppLayout(); });

    // (8) Mood Discovery Bar inside TMDB Originals Catalog
    document.addEventListener("click", (e) => {
      const mc = e.target.closest("[data-mood]");
      if (!mc || typeof _tmdbCatState === "undefined") return;
      document.querySelectorAll("[data-mood]").forEach((b) => b.classList.remove("active"));
      mc.classList.add("active");
      const m = mc.dataset.mood;
      _tmdbCatState.query = "";
      if (m === "short") { _tmdbCatState.genre = ""; _tmdbCatState.era = "2020-2023"; _tmdbCatState.sort = "vote_average.desc"; }
      else if (m === "thriller") { _tmdbCatState.genre = "80"; _tmdbCatState.era = ""; _tmdbCatState.sort = "popularity.desc"; }
      else if (m === "scifi") { _tmdbCatState.genre = "10765"; _tmdbCatState.era = ""; _tmdbCatState.sort = "vote_average.desc"; }
      else if (m === "comedy") { _tmdbCatState.genre = "35"; _tmdbCatState.era = ""; _tmdbCatState.sort = "popularity.desc"; }
      else if (m === "classic") { _tmdbCatState.genre = ""; _tmdbCatState.era = "pre2000"; _tmdbCatState.sort = "vote_average.desc"; }
      else if (m === "doc") { _tmdbCatState.genre = "99"; _tmdbCatState.era = ""; _tmdbCatState.sort = "vote_average.desc"; }
      const gSel = document.getElementById("tmdbCatGenre"); if (gSel) gSel.value = _tmdbCatState.genre;
      const eSel = document.getElementById("tmdbCatEra"); if (eSel) eSel.value = _tmdbCatState.era;
      const sSel = document.getElementById("tmdbCatSort"); if (sSel) sSel.value = _tmdbCatState.sort;
      if (typeof fetchTmdbCatalog === "function") fetchTmdbCatalog(false);
    });

    document.addEventListener("click", (e) => {
      const nmv = e.target.closest("[data-notif-mv]");
      if (nmv && typeof _mvState !== "undefined") {
        closeModal("notifCenterModal");
        const m = _mvState.movies.find((x) => String(x.id) === String(nmv.dataset.notifMv));
        if (m) {
          syncTopbarSegmented("movies");
          switchMoviesTab("library");
          openExploreMovieDetail({
            uid: m.id, keyId: String(m.tmdbId || m.title), isTmdb: Boolean(m.tmdbId), tmdbId: m.tmdbId || "",
            title: m.title, originalTitle: m.originalTitle || "", year: m.year || "", releaseDate: m.releaseDate || "",
            runtime: m.runtime || "", director: m.director || "", rating: Number(m.rating || m.myRating || 0),
            poster: m.poster || "", backdrop: m.backdrop || "", imdb: m.imdbId || "", overview: m.overview || ""
          });
        }
        return;
      }
      const nr = e.target.closest("[data-notif-rem]");
      if (!nr) return;
      closeModal("notifCenterModal");
      if (typeof _upRadarState !== "undefined") _upRadarState.bucket = "reminded";
      document.getElementById("navUpcomingBtn")?.click();
    });
    setTimeout(updateNotifBell, 800);
    function syncTopbarSegmented(activeKey) {
      const libBtn = document.getElementById("navLibBtn");
      const mvBtn = document.getElementById("navMoviesBtn");
      const discBtn = document.getElementById("openDiscoverBtn");
      const upBtn = document.getElementById("navUpcomingBtn");
      if (libBtn) libBtn.classList.toggle("active", activeKey === "library");
      if (mvBtn) mvBtn.classList.toggle("active", activeKey === "movies");
      if (discBtn) discBtn.classList.toggle("active", activeKey === "discover");
      if (upBtn) upBtn.classList.toggle("active", activeKey === "upcoming");
      document.getElementById("mbnLibBtn")?.classList.toggle("active", activeKey === "library");
      document.getElementById("mbnMoviesBtn")?.classList.toggle("active", activeKey === "movies");
      document.getElementById("mbnDiscoverBtn")?.classList.toggle("active", activeKey === "discover");
      document.getElementById("mbnUpcomingBtn")?.classList.toggle("active", activeKey === "upcoming");
      document.body.classList.toggle("view-upcoming", activeKey === "upcoming");
      document.body.classList.toggle("view-movies", activeKey === "movies");
      const mvSec = document.getElementById("moviesViewSection");
      if (mvSec) mvSec.style.display = activeKey === "movies" ? "block" : "none";
    }
    document.getElementById("navLibBtn")?.addEventListener("click", () => {
      if (document.body.classList.contains("view-discover")) closeModal("discoverModal");
      else window.scrollTo({ top: 0, behavior: "smooth" });
      syncTopbarSegmented("library");
    });
    document.getElementById("navUpcomingBtn")?.addEventListener("click", () => {
      if (!document.body.classList.contains("view-discover")) {
        openModal("discoverModal");
        fetchDiscoverShows(false);
      }
      if (typeof discoverState !== "undefined") discoverState.mode = "upcoming";
      syncTopbarSegmented("upcoming");
      const upPanel = document.getElementById("upcomingRadarPanel");
      if (upPanel) upPanel.style.display = "block";
      if (typeof initUpcomingRadarOnce === "function") initUpcomingRadarOnce();
      if (typeof loadUpcomingRadar === "function") loadUpcomingRadar(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.addEventListener("click", (ev) => {
      const dTab = ev.target.closest(".d-tab[data-dmode]");
      if (!dTab) return;
      if (document.body.classList.contains("view-discover")) {
        syncTopbarSegmented(dTab.dataset.dmode === "upcoming" ? "upcoming" : "discover");
      }
    });
    // Init
    loadPrefs();
    setTimeout(() => { if (typeof renderCinemaLayout === "function") renderCinemaLayout(); }, 120);
    loadState();
    renderAll();
    hydrateFromIDB();
    if (prefs.gistAutoSync && prefs.gistToken && prefs.gistId) {
      setTimeout(() => pullFromGist(true), 1100);
    }
    updateSyncBanner(state.series.filter((s) => s.cover).length, state.series.length, "", 0, false);
    setTimeout(() => positionTabSlider(), 80);
    setTimeout(() => { if (state.series.some((s) => !s.cover || !s.imdbId)) runBatchSync(); }, 700);
    checkAppVersionBanner();
  
    /* === v1.15.0: Numeral System Engine (Eastern ٠-٩ / Ghubari-Western 0-9) === */
    const NUM_SYS_KEY = "shashati_numeral_sys_v1";
    const _EASTERN_DIGITS = "٠١٢٣٤٥٦٧٨٩";
    const _NUM_SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "INPUT", "TEXTAREA", "SELECT", "OPTION", "CODE", "PRE"]);
    let _numObsTimer = null;
    let _numApplying = false;

    function getNumeralSystem() {
      try {
        return localStorage.getItem(NUM_SYS_KEY) === "eastern" ? "eastern" : "western";
      } catch (e) {
        return "western";
      }
    }

    function convertDigitsText(str, sys) {
      if (!str) return str;
      if (sys === "eastern") {
        // Convert standalone digits (skip tokens attached to Latin letters like tt123456, v1.15.0, S1E2, URLs)
        return str.replace(/https?:\/\/\S+|[A-Za-z_]+[0-9._-]+|[0-9]+[A-Za-z_]+[0-9A-Za-z_]*|[0-9]+/g, (tok) => {
          if (tok.startsWith("http") || /[A-Za-z_]/.test(tok)) return tok;
          return tok.replace(/[0-9]/g, (d) => _EASTERN_DIGITS[d.charCodeAt(0) - 48]);
        });
      }
      return str.replace(/[٠-٩]/g, (ch) => String(_EASTERN_DIGITS.indexOf(ch)));
    }

    function shouldSkipNumNode(node) {
      let el = node && node.parentElement;
      while (el) {
        if (_NUM_SKIP_TAGS.has(el.tagName)) return true;
        if (el.hasAttribute && (el.hasAttribute("data-no-num-conv") || el.isContentEditable)) return true;
        el = el.parentElement;
      }
      return false;
    }

    function applyNumeralSystemToDOM(root = document.body) {
      if (!root || _numApplying) return;
      _numApplying = true;
      const sys = getNumeralSystem();
      document.documentElement.dataset.numsys = sys;
      document.querySelectorAll("#numeralSysToggle [data-numsys]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.numsys === sys);
      });
      try {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        let node;
        while ((node = walker.nextNode())) {
          const val = node.nodeValue;
          if (!val) continue;
          if (sys === "eastern" ? !/[0-9]/.test(val) : !/[٠-٩]/.test(val)) continue;
          if (shouldSkipNumNode(node)) continue;
          const next = convertDigitsText(val, sys);
          if (next !== val) node.nodeValue = next;
        }
      } finally {
        _numApplying = false;
      }
    }

    function setNumeralSystem(sys) {
      const clean = sys === "eastern" ? "eastern" : "western";
      try { localStorage.setItem(NUM_SYS_KEY, clean); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      applyNumeralSystemToDOM(document.body);
      if (typeof renderUpRadar === "function" && document.getElementById("upcomingRadarPanel")?.style.display !== "none") {
        renderUpRadar();
      }
      if (typeof showToast === "function") {
        showToast(clean === "eastern" ? "تم التبديل إلى الأرقام العربية المشرقية (٠-٩)" : "تم التبديل إلى الأرقام العربية الغبارية (0-9)");
      }
    }

    document.addEventListener("click", (ev) => {
      const btn = ev.target.closest("#numeralSysToggle [data-numsys]");
      if (!btn) return;
      setNumeralSystem(btn.dataset.numsys);
    });

    (function initNumeralObserver() {
      applyNumeralSystemToDOM(document.body);
      try {
        const obs = new MutationObserver(() => {
          if (_numApplying) return;
          if (getNumeralSystem() !== "eastern") return;
          if (_numObsTimer) clearTimeout(_numObsTimer);
          _numObsTimer = setTimeout(() => applyNumeralSystemToDOM(document.body), 120);
        });
        obs.observe(document.body, { childList: true, subtree: true });
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
    })();

  
    /* === v1.17.0: Upgraded Movies Engine (3 Views + Spotlight + TMDB & Key-Free iTunes Fallback) === */
    const MOVIES_KEY = "shashati_movies_v1";
    const MV_VIEW_KEY = "shashati_mv_view_v1";
    const MV_PREFS_KEY = "shashati_mv_prefs_v1";
    function loadMvPrefs() {
      try {
        const p = JSON.parse(localStorage.getItem(MV_PREFS_KEY) || "{}") || {};
        if (["SA","AE","EG","US"].includes(p.watchRegion)) _mvState.watchRegion = p.watchRegion;
        if (["all","short","medium","long"].includes(p.runtimeFilter)) _mvState.runtimeFilter = p.runtimeFilter;
        if (typeof p.listFilter === "string") _mvState.listFilter = p.listFilter;
        if (["0","6","7","8"].includes(String(p.minRating))) _mvState.minRating = String(p.minRating);
        if (["en-US","ar-SA"].includes(p.dataLang)) _mvState.dataLang = p.dataLang;
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
    }
    function saveMvPrefs() {
      try {
        localStorage.setItem(MV_PREFS_KEY, JSON.stringify({
          watchRegion: _mvState.watchRegion,
          runtimeFilter: _mvState.runtimeFilter,
          listFilter: _mvState.listFilter,
          minRating: _mvState.minRating,
          dataLang: _mvState.dataLang
        }));
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
    }
    const _mvState = {
      tab: "explore",
      viewMode: (() => {
        try {
          const v = localStorage.getItem(MV_VIEW_KEY);
          return ["grid", "cards", "rows", "wide"].includes(v) ? v : "grid";
        } catch (e) { return "grid"; }
      })(),
      statusFilter: "all",
      runtimeFilter: "all",
      listFilter: "all",
      sort: "recent",
      search: "",
      cat: "all",
      exploreSort: "primary_release_date.desc",
      exploreYear: "ALL",
      exploreLang: "ALL",
      personId: "",
      personName: "",
      watchRegion: "SA",
      minRating: "0",
      dataLang: "en-US",
      explorePage: 1,
      exploreTotalPages: 1,
      exploreQuery: "",
      exploreItems: [],
      exploreSource: "",
      exploreLoading: false,
      batchMode: false,
      selectedIds: new Set(),
      movies: []
    };

    function loadMoviesStore() {
      try {
        const arr = JSON.parse(localStorage.getItem(MOVIES_KEY) || "[]");
        _mvState.movies = Array.isArray(arr) ? arr : [];
      } catch (e) { _mvState.movies = []; }
    }
    const MV_DELETED_KEY = "shashati_mv_deleted_v1";
    function loadMvDeletedMap() {
      try { return JSON.parse(localStorage.getItem(MV_DELETED_KEY) || "{}") || {}; } catch (e) { return {}; }
    }
    function markMvDeleted(id) {
      if (!id) return;
      try {
        const d = loadMvDeletedMap();
        d[String(id)] = Date.now();
        localStorage.setItem(MV_DELETED_KEY, JSON.stringify(d));
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
    }
    function clearMvDeleted(id) {
      if (!id) return;
      try {
        const d = loadMvDeletedMap();
        if (d[String(id)]) { delete d[String(id)]; localStorage.setItem(MV_DELETED_KEY, JSON.stringify(d)); }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
    }
    function saveMoviesStore(markDirty = true) {
      try { localStorage.setItem(MOVIES_KEY, JSON.stringify(_mvState.movies)); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      if (markDirty) {
        try {
          if (typeof prefs !== "undefined" && prefs.gistAutoSync && prefs.gistToken && typeof scheduleGistPush === "function") {
            scheduleGistPush();
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("gist", e); }
      }
    }
    function mvStatusLabel(st) {
      if (st === "completed") return "مكتمل";
      if (st === "watching") return "أشاهده";
      if (st === "dropped") return "متوقف";
      return "أرغب بمشاهدته";
    }
    function syncMvViewButtons() {
      document.querySelectorAll("#mvViewSwitcher [data-mv-view]").forEach((b) => {
        b.classList.toggle("active", b.dataset.mvView === _mvState.viewMode);
      });
      const libTab = document.querySelector('.mv-subtab[data-mv-tab="library"]');
      if (libTab) libTab.textContent = _mvState.movies.length ? `أفلامي (${_mvState.movies.length})` : "أفلامي";
    }
    function mvCardHtml(m, isExplore, savedSet) {
      const id = isExplore ? m.uid : m.id;
      const inLib = isExplore ? savedSet.has(String(m.keyId)) : (m.status === "completed");
      const rate = Number(m.myRating || m.rating || 0);
      const poster = m.poster || "";
      const openAttr = isExplore ? `data-mv-ex-open="${esc(id)}"` : `data-mv-open="${esc(id)}"`;
      const btnAttr = isExplore ? `data-mv-ex-add="${esc(id)}"` : `data-mv-toggle-done="${esc(id)}"`;
      const btnTitle = isExplore ? (inLib ? "مضاف لقائمتك" : "إضافة لقائمة أفلامي") : (inLib ? "مكتمل" : "تحديد كمكتمل");
      return `
        <article class="mv-card ${(!isExplore && _mvState.selectedIds && _mvState.selectedIds.has(String(id))) ? "is-selected" : ""}" ${openAttr}>
          <div class="mv-poster-wrap">
            ${poster ? `<img src="${esc(poster)}" alt="${esc(m.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-sh-img-err="mv-empty" />` : `<div class="mv-poster-empty">${esc(m.title)}</div>`}
            ${rate > 0 ? `<span class="mv-rate-badge">★ ${rate.toFixed(1)}</span>` : ""}
            <button type="button" class="mv-quick-btn ${inLib ? "done" : ""}" ${btnAttr} title="${btnTitle}">${inLib ? "✓" : (isExplore ? "+" : "○")}</button>
            ${!isExplore ? `<span class="mv-status-badge ${esc(m.status)}">${esc(mvStatusLabel(m.status))}</span>` : (m.genre ? `<span class="mv-status-badge">${esc(m.genre)}</span>` : "")}
          </div>
          <div class="mv-card-body">
            <h4 class="mv-card-title" dir="auto">${esc(m.title)}</h4>
            ${m.originalTitle ? `<div class="mv-card-orig" dir="auto">${esc(m.originalTitle)}</div>` : ""}
            <div class="mv-card-meta"><span>${esc(m.year || "—")}</span><span>${m.runtime ? esc(m.runtime + " د") : esc(isExplore ? (m.sourceLabel || "") : "")}</span></div>
            ${!isExplore ? `<div class="mv-mini-actions" data-sh-stop="1">
              <select class="mv-inline-status" data-mv-inline-status="${esc(id)}" aria-label="الحالة">
                <option value="planned" ${m.status === "planned" ? "selected" : ""}>انتظار</option>
                <option value="watching" ${m.status === "watching" ? "selected" : ""}>أشاهده</option>
                <option value="completed" ${m.status === "completed" ? "selected" : ""}>مكتمل</option>
                <option value="dropped" ${m.status === "dropped" ? "selected" : ""}>متوقف</option>
              </select>
              <button type="button" class="mv-inline-del" aria-label="حذف الفيلم" data-mv-inline-del="${esc(id)}" title="حذف الفيلم">&times;</button>
            </div>` : ""}
          </div>
        </article>`;
    }
    function mvHCardHtml(m, isExplore, savedSet) {
      const id = isExplore ? m.uid : m.id;
      const inLib = isExplore ? savedSet.has(String(m.keyId)) : (m.status === "completed");
      const rate = Number(m.myRating || m.rating || 0);
      const openAttr = isExplore ? `data-mv-ex-open="${esc(id)}"` : `data-mv-open="${esc(id)}"`;
      const btnAttr = isExplore ? `data-mv-ex-add="${esc(id)}"` : `data-mv-toggle-done="${esc(id)}"`;
      return `
        <article class="mv-hcard ${(!isExplore && _mvState.selectedIds && _mvState.selectedIds.has(String(id))) ? "is-selected" : ""}" ${openAttr}>
          <div class="mv-hcard-poster">${m.poster ? `<img src="${esc(m.poster)}" alt="${esc(m.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-sh-img-err="mv-empty" />` : `<div class="mv-poster-empty">${esc(m.title)}</div>`}</div>
          <div class="mv-hcard-info">
            <h4 dir="auto">${esc(m.title)}</h4>
            <div class="mv-hcard-meta">
              ${m.year ? `<span>${esc(m.year)}</span>` : ""}
              ${m.runtime ? `<span>• ${esc(m.runtime)} د</span>` : ""}
              ${rate > 0 ? `<span style="color:var(--sh-imdb-gold); font-weight:700;">★ ${rate.toFixed(1)}</span>` : ""}
              ${m.genre ? `<span>• ${esc(m.genre)}</span>` : ""}
              ${!isExplore ? `<span>• ${esc(mvStatusLabel(m.status))}</span>` : ""}
            </div>
            ${m.overview ? `<p class="mv-hcard-desc" dir="auto">${esc(m.overview)}</p>` : ""}
            <div class="mv-hcard-actions" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              ${isExplore
                ? `<button type="button" class="btn btn-sm ${inLib ? "" : "btn-primary"}" ${btnAttr}>${inLib ? "✓ مضاف" : "+ إضافة لقائمتي"}</button>`
                : `<select class="mv-inline-status" data-mv-inline-status="${esc(id)}" data-sh-stop="1" aria-label="تغيير حالة الفيلم">
                    <option value="planned" ${m.status === "planned" ? "selected" : ""}>أرغب بمشاهدته</option>
                    <option value="watching" ${m.status === "watching" ? "selected" : ""}>أشاهده</option>
                    <option value="completed" ${m.status === "completed" ? "selected" : ""}>مكتمل</option>
                    <option value="dropped" ${m.status === "dropped" ? "selected" : ""}>متوقف</option>
                  </select>
                  <button type="button" class="btn btn-sm" data-mv-edit-open="${esc(id)}" data-sh-stop="1">تعديل</button>
                  <button type="button" class="mv-inline-del" aria-label="حذف الفيلم" data-mv-inline-del="${esc(id)}" data-sh-stop="1" title="حذف الفيلم">حذف</button>`}
            </div>
          </div>
        </article>`;
    }
    function mvWideCardHtml(m, isExplore, savedSet) {
      const id = isExplore ? m.uid : m.id;
      const inLib = isExplore ? savedSet.has(String(m.keyId)) : (m.status === "completed");
      const rate = Number(m.myRating || m.rating || 0);
      const img = m.backdrop || m.poster || "";
      const openAttr = isExplore ? `data-mv-ex-open="${esc(id)}"` : `data-mv-open="${esc(id)}"`;
      const btnAttr = isExplore ? `data-mv-ex-add="${esc(id)}"` : `data-mv-toggle-done="${esc(id)}"`;
      return `
        <article class="mv-wide-card ${(!isExplore && _mvState.selectedIds && _mvState.selectedIds.has(String(id))) ? "is-selected" : ""}" ${openAttr}>
          <div class="mv-wide-img-wrap">
            ${img ? `<img src="${esc(img)}" alt="${esc(m.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-sh-img-err="dim" />` : ""}
            ${rate > 0 ? `<span class="mv-rate-badge">★ ${rate.toFixed(1)}</span>` : ""}
            <button type="button" class="mv-quick-btn ${inLib ? "done" : ""}" ${btnAttr} title="${isExplore ? (inLib ? "مضاف" : "إضافة سريعة") : (inLib ? "مكتمل" : "تحديد كمكتمل")}">${inLib ? "✓" : (isExplore ? "+" : "○")}</button>
          </div>
          <div class="mv-wide-body">
            <h4 class="mv-wide-title" dir="auto">${esc(m.title)}</h4>
            <div class="mv-wide-meta"><span>${esc(m.year || "—")}${m.runtime ? " • " + esc(m.runtime) + " د" : ""}</span><span>${esc(isExplore ? (m.genre || m.sourceLabel || "") : mvStatusLabel(m.status))}</span></div>
            ${!isExplore ? `<div class="mv-mini-actions" data-sh-stop="1">
              <select class="mv-inline-status" data-mv-inline-status="${esc(id)}" aria-label="الحالة">
                <option value="planned" ${m.status === "planned" ? "selected" : ""}>انتظار</option>
                <option value="watching" ${m.status === "watching" ? "selected" : ""}>أشاهده</option>
                <option value="completed" ${m.status === "completed" ? "selected" : ""}>مكتمل</option>
                <option value="dropped" ${m.status === "dropped" ? "selected" : ""}>متوقف</option>
              </select>
              <button type="button" class="mv-inline-del" aria-label="حذف الفيلم" data-mv-inline-del="${esc(id)}" title="حذف الفيلم">&times;</button>
            </div>` : ""}
          </div>
        </article>`;
    }
    function renderMoviesListInto(host, list, isExplore, savedSet) {
      if (_mvState.viewMode === "wide") {
        host.innerHTML = `<div class="mv-wide-grid">${list.map((m) => mvWideCardHtml(m, isExplore, savedSet)).join("")}</div>`;
      } else if (_mvState.viewMode === "cards") {
        host.innerHTML = `<div class="mv-cards-list">${list.map((m) => mvHCardHtml(m, isExplore, savedSet)).join("")}</div>`;
      } else if (_mvState.viewMode === "rows") {
        const groups = isExplore
          ? [
              ["المختارات الأبرز", list.slice(0, 12)],
              ["الأحدث إصدارا", [...list].sort((a, b) => Number(b.year || 0) - Number(a.year || 0)).slice(0, 12)],
              ["الأعلى تقييما وتوصية", [...list].sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0)).slice(0, 12)]
            ]
          : [
              ["أشاهده الآن", list.filter((x) => x.status === "watching")],
              ["أرغب بمشاهدته", list.filter((x) => x.status === "planned")],
              ["مكتملة", list.filter((x) => x.status === "completed")],
              ["متوقفة", list.filter((x) => x.status === "dropped")]
            ].filter((g) => g[1].length);
        if (!groups.length) {
          host.innerHTML = `<div class="mv-empty">لا توجد أفلام لعرضها حاليا.</div>`;
          return;
        }
        host.innerHTML = `<div class="mv-rows-wrap">${groups.map(([t, items]) => `
          <div><h4 class="mv-row-title">${esc(t)}</h4><div class="mv-row-track">${items.map((m) => mvCardHtml(m, isExplore, savedSet)).join("")}</div></div>`).join("")}</div>`;
      } else {
        host.innerHTML = `<div class="mv-grid">${list.map((m) => mvCardHtml(m, isExplore, savedSet)).join("")}</div>`;
      }
    }

    function renderMoviesUpcomingStrip() {
      const host = document.getElementById("mvUpcomingStrip");
      if (!host) return;
      const today = new Date().toISOString().slice(0, 10);
      const nowMs = new Date(today + "T00:00:00").getTime();
      const up = _mvState.movies
        .filter((m) => m.releaseDate && m.releaseDate >= today && m.status !== "completed")
        .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate))
        .slice(0, 8);
      if (!up.length) { host.style.display = "none"; host.innerHTML = ""; return; }
      host.style.display = "block";
      host.innerHTML = `<h4>العد التنازلي لأفلامك المنتظرة (${up.length})</h4><div class="mv-up-track">${up.map((m) => {
        const days = Math.max(0, Math.ceil((new Date(m.releaseDate + "T00:00:00").getTime() - nowMs) / 86400000));
        return `<div class="mv-up-card" data-mv-open="${esc(m.id)}">
          ${m.poster ? `<img loading="lazy" decoding="async" src="${esc(m.poster)}" alt="" referrerpolicy="no-referrer" data-sh-img-err="hide" />` : ""}
          <div style="min-width:0;">
            <div style="font-size:0.84rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" dir="auto">${esc(m.title)}</div>
            <div style="font-size:0.74rem;color:var(--text-muted);">${esc(m.releaseDate)}</div>
            <div class="mv-up-days">${days === 0 ? "يصدر اليوم" : `متبقي ${days} يوم`}</div>
          </div>
        </div>`;
      }).join("")}</div>`;
    }
    function syncMvCustomListFilter() {
      const sel = document.getElementById("mvListFilter");
      if (!sel) return;
      const cur = _mvState.listFilter || "all";
      const lists = [...new Set(_mvState.movies.map((m) => (m.customList || "").trim()).filter(Boolean))].sort();
      sel.innerHTML = `<option value="all">كل القوائم</option>` + lists.map((l) => `<option value="${esc(l)}">${esc(l)}</option>`).join("");
      sel.value = lists.includes(cur) ? cur : "all";
    }
    function renderMoviesStats() {
      const el = document.getElementById("mvStatsStrip");
      if (!el) return;
      const all = _mvState.movies;
      const completed = all.filter((m) => m.status === "completed");
      const planned = all.filter((m) => m.status === "planned");
      const rated = all.filter((m) => Number(m.myRating || 0) > 0);
      const avg = rated.length ? (rated.reduce((s, m) => s + Number(m.myRating), 0) / rated.length).toFixed(1) : "—";
      const mins = completed.reduce((s, m) => s + Number(m.runtime || 110) * (1 + Math.max(0, Number(m.rewatchCount || 0))), 0);
      const dirMap = {};
      completed.forEach((m) => { const d = (m.director || "").trim(); if (d) dirMap[d] = (dirMap[d] || 0) + 1; });
      const topDir = Object.entries(dirMap).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
      const yrMap = {};
      completed.forEach((m) => { const y = (m.year || "").trim(); if (y) yrMap[y] = (yrMap[y] || 0) + 1; });
      const topYr = Object.entries(yrMap).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
      el.innerHTML = [
        ["إجمالي الأفلام", all.length],
        ["تمت المشاهدة", completed.length],
        ["أرغب بمشاهدته", planned.length],
        ["متوسط تقييمي", avg],
        ["ساعات المشاهدة", Math.round(mins / 60) + " س"],
        [topDir ? "أكثر مخرج" : "أكثر سنة", topDir || topYr]
      ].map(([l, v]) => `<div class="mv-stat-card"><span class="mv-stat-val">${esc(String(v))}</span><span class="mv-stat-lbl">${esc(l)}</span></div>`).join("");
    }

    function renderMoviesLibrary() {
      syncMvViewButtons();
      renderMoviesStats();
      if (typeof renderMoviesInsights === "function") renderMoviesInsights();
      renderMoviesUpcomingStrip();
      if (typeof renderUpcomingMoviesIntoRadar === "function") renderUpcomingMoviesIntoRadar();
      syncMvCustomListFilter();
      const host = document.getElementById("mvLibraryGrid");
      if (!host) return;
      const q = _mvState.search.trim().toLowerCase();
      const rf = _mvState.runtimeFilter || "all";
      const lf = _mvState.listFilter || "all";
      let list = _mvState.movies.filter((m) => {
        if (_mvState.statusFilter !== "all" && m.status !== _mvState.statusFilter) return false;
        if (lf !== "all" && String(m.customList || "").trim() !== lf) return false;
        if (rf !== "all") {
          const rt = Number(m.runtime || 0);
          if (rf === "short" && !(rt > 0 && rt < 90)) return false;
          if (rf === "medium" && !(rt >= 90 && rt <= 140)) return false;
          if (rf === "long" && !(rt > 140)) return false;
        }
        if (q) {
          const { ops: mvOps, text: mvText } = _shParseQueryOps(q);
          if (mvOps.length && !_shMatchOps(m, mvOps)) return false;
          if (mvText) {
            const mvHay = `${m.title || ""} ${m.originalTitle || ""} ${m.director || ""} ${m.customList || ""} ${m.year || ""} ${Array.isArray(m.genres) ? m.genres.join(" ") : (m.genres || "")}`;
            if (!window.shMatchesQuery(mvHay, mvText) && !window.shFuzzyMatch(mvHay, mvText)) return false;
          }
        }
        return true;
      });
      if (_mvState.sort === "rating") list.sort((a, b) => (Number(b.myRating || b.rating || 0) - Number(a.myRating || a.rating || 0)));
      else if (_mvState.sort === "year") list.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
      else if (_mvState.sort === "title") list.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
      else list.sort((a, b) => Number(b.updatedAt || b.createdAt || 0) - Number(a.updatedAt || a.createdAt || 0));

      if (!list.length) {
        if (_mvState.movies.length && typeof window.shBuildZeroResultsRescue === "function") {
          host.innerHTML = window.shBuildZeroResultsRescue(_mvState.search, "movies");
        } else {
          host.innerHTML = `<div class="mv-empty">
            <h3>${_mvState.movies.length ? "لا توجد أفلام تطابق البحث أو التصفية" : "قائمة أفلامك فارغة حاليا"}</h3>
            <p>${_mvState.movies.length ? "جرّب تغيير الفلتر أو البحث." : "أضف أول فيلم يدويا أو اختر من تبويب «استكشف الأفلام»."}</p>
            <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:12px;">
              <button type="button" class="btn btn-primary btn-sm" id="mvEmptyAddBtn">+ إضافة فيلم</button>
              <button type="button" class="btn btn-sm" id="mvEmptyExploreBtn">استكشف الأفلام</button>
            </div>
          </div>`;
        }
        return;
      }
      renderMoviesListInto(host, list, false, new Set());
    }

    function renderMoviesSpotlight(items, savedSet) {
      const box = document.getElementById("mvSpotlightHost");
      if (!box) return;
      if (!items.length) { box.innerHTML = ""; return; }
      const spot = items[0];
      const inLib = savedSet.has(String(spot.keyId));
      box.innerHTML = `
        <div class="mv-spot-hero" data-mv-ex-open="${esc(spot.uid)}">
          ${spot.poster ? `<div class="mv-spot-bg" style="background-image:url('${safeCssUrl(spot.backdrop || spot.poster)}');"></div>` : ""}
          <div class="mv-spot-vignette"></div>
          <div class="mv-spot-inner">
            <div class="mv-spot-content">
              <div class="mv-spot-kicker">اختيار مميز • ${esc(spot.sourceLabel || "سينما")}</div>
              <h3 dir="auto">${esc(spot.title)}</h3>
              <div class="mv-spot-meta">
                ${spot.year ? `<span>${esc(spot.year)}</span>` : ""}
                ${spot.genre ? `<span>${esc(spot.genre)}</span>` : ""}
                ${spot.runtime ? `<span>${esc(spot.runtime)} دقيقة</span>` : ""}
                ${spot.rating > 0 ? `<span style="color:var(--sh-imdb-gold); font-weight:700;">★ ${Number(spot.rating).toFixed(1)}</span>` : ""}
              </div>
              ${spot.overview ? `<p class="mv-spot-desc" dir="auto">${esc(spot.overview)}</p>` : ""}
              <div class="mv-spot-actions">
                <button type="button" class="btn btn-primary btn-sm" data-mv-ex-add="${esc(spot.uid)}">${inLib ? "✓ في قائمة أفلامي" : "+ إضافة لقائمة أفلامي"}</button>
                <button type="button" class="btn btn-sm" data-mv-ex-open="${esc(spot.uid)}">التفاصيل</button>
              </div>
            </div>
            <div class="mv-spot-poster">${spot.poster ? `<img loading="lazy" src="${esc(spot.poster)}" alt="${esc(spot.title)}" decoding="async" referrerpolicy="no-referrer" data-sh-img-err="vis-hide" />` : ""}</div>
          </div>
        </div>`;
    }

    function renderMoviesExplore() {
      syncMvViewButtons();
      const host = document.getElementById("mvExploreGrid");
      const sub = document.getElementById("mvHeadSub");
      if (!host) return;
      if (sub && _mvState.exploreSource) {
        sub.textContent = `مكتبتك الشخصية للأفلام • المصدر الحالي: ${_mvState.exploreSource}`;
      }
      const tmdbPrompt = document.getElementById("mvTmdbPromptBanner");
      if (tmdbPrompt) {
        tmdbPrompt.style.display = getTmdbKey() ? "none" : "flex";
      }
      if (!_mvState.exploreItems.length) {
        host.innerHTML = `<div class="mv-empty">لا توجد نتائج مطابقة حاليا. جرّب كلمة بحث أخرى أو تصنيفا مختلفا.</div>`;
        renderMoviesSpotlight([], new Set());
        return;
      }
      syncMvExploreFilterState();
      const pb = document.getElementById("mvPersonBanner");
      if (pb) {
        if (_mvState.personId && _mvState.personName) {
          pb.style.display = "flex";
          pb.innerHTML = `<span>أعمال: ${esc(_mvState.personName)}</span><button type="button" class="btn btn-sm" id="mvClearPersonBtn">إلغاء التصفية</button>`;
        } else {
          pb.style.display = "none"; pb.innerHTML = "";
        }
      }
      const savedSet = new Set(_mvState.movies.map((m) => String(m.tmdbId || m.title || "")));
      renderMoviesSpotlight(_mvState.exploreItems, savedSet);
      renderMoviesListInto(host, _mvState.exploreItems, true, savedSet);
    }

    const _mvExploreCache = new Map();
    function syncMvExploreFilterState() {
      const fixed = ["now_playing", "upcoming"].includes(_mvState.cat) || Boolean(_mvState.personId);
      const hint = _mvState.personId
        ? "غير متاح أثناء عرض أعمال شخص محدد"
        : (["now_playing", "upcoming"].includes(_mvState.cat) ? "غير متاح مع قائمة TMDB الثابتة (في السينما الآن / تُعرض قريبا)" : "");
      ["mvExploreSort", "mvExploreLang", "mvExploreYear", "mvExploreMinRating"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.disabled = fixed;
        if (fixed) el.title = hint;
        else if (id === "mvExploreSort") el.title = "ترتيب أفلام TMDB";
        else if (id === "mvExploreLang") el.title = "تصفية حسب لغة الفيلم";
        else if (id === "mvExploreYear") el.title = "تصفية حسب سنة الإصدار";
      });
    }
    function updateMvLoadMoreUi() {
      const wrap = document.getElementById("mvLoadMoreWrap");
      if (!wrap) return;
      wrap.style.display = (_mvState.tab === "explore" && _mvState.explorePage < _mvState.exploreTotalPages) ? "flex" : "none";
    }
    async function loadMoviesExplore(forceSearch = false, append = false) {
      const host = document.getElementById("mvExploreGrid");
      if (!host) return;
      const key = typeof getTmdbKey === "function" ? getTmdbKey() : "";
      const q = _mvState.exploreQuery.trim();
      const cat = _mvState.cat;
      const sort = _mvState.exploreSort || "primary_release_date.desc";
      const yr = _mvState.exploreYear || "ALL";
      const lang = _mvState.exploreLang || "ALL";
      const minR = Number(_mvState.minRating || 0);
      const dataLang = _mvState.dataLang || "en-US";
      const page = append ? (_mvState.explorePage + 1) : 1;
      const cacheKey = `${key ? "tmdb" : "it"}|${dataLang}|${cat}|${sort}|${yr}|${lang}|r${minR}|${q.toLowerCase()}|p${page}`;

      if (!append && !forceSearch && _mvExploreCache.has(cacheKey)) {
        const hit = _mvExploreCache.get(cacheKey);
        _mvState.exploreItems = hit.items;
        _mvState.exploreSource = hit.source;
        _mvState.explorePage = page;
        _mvState.exploreTotalPages = hit.totalPages || 1;
        renderMoviesExplore();
        updateMvLoadMoreUi();
        return;
      }

      syncMvExploreFilterState();
      _mvState.exploreLoading = true;
      if (!append) {
        host.innerHTML = `<div class="mv-grid">${Array.from({ length: 10 }).map(() => `<div class="d-skeleton" aria-hidden="true"></div>`).join("")}</div>`;
      }
      let items = [];
      let totalPages = 1;
      const todayStr = new Date().toISOString().slice(0, 10);

      // 1. Primary: TMDB when API key is configured
      if (key) {
        try {
          let url = "";
          if (_mvState.personId) {
            const pr = await fetchWithTimeout(`https://api.themoviedb.org/3/person/${encodeURIComponent(_mvState.personId)}/movie_credits?api_key=${encodeURIComponent(key)}&language=en-US`, 12000);
            if (pr.ok) {
              const pj = await pr.json();
              const combined = [...(pj.cast || []), ...(pj.crew || []).filter((c) => c.job === "Director")];
              const seenP = new Set();
              items = combined.filter((x) => {
                if (!x || !x.id || !x.title || seenP.has(x.id)) return false;
                seenP.add(x.id); return true;
              }).sort((a, b) => Number(b.popularity || 0) - Number(a.popularity || 0)).slice(0, 40).map((raw) => ({
                uid: "tm_" + raw.id, keyId: String(raw.id), isTmdb: true, tmdbId: raw.id,
                title: raw.title || raw.original_title,
                originalTitle: (raw.original_title && raw.original_title.toLowerCase() !== raw.title.toLowerCase()) ? raw.original_title : "",
                year: raw.release_date ? String(raw.release_date).slice(0, 4) : "",
                releaseDate: raw.release_date || "",
                runtime: "", genre: "", director: "",
                rating: Number(raw.vote_average || 0),
                poster: raw.poster_path ? `https://image.tmdb.org/t/p/w500${raw.poster_path}` : "",
                backdrop: raw.backdrop_path ? `https://image.tmdb.org/t/p/w780${raw.backdrop_path}` : "",
                overview: raw.overview || "", sourceLabel: "TMDB", raw
              }));
              _mvState.exploreSource = `أعمال ${_mvState.personName}`;
              totalPages = 1;
            }
          } else if (q) {
            url = `https://api.themoviedb.org/3/search/movie?api_key=${encodeURIComponent(key)}&language=${encodeURIComponent(dataLang)}&query=${encodeURIComponent(q)}&page=${page}`;
          } else if (["now_playing", "upcoming"].includes(cat)) {
            url = `https://api.themoviedb.org/3/movie/${cat}?api_key=${encodeURIComponent(key)}&language=${encodeURIComponent(dataLang)}&page=${page}`;
          } else {
            const p = new URLSearchParams({
              api_key: key,
              language: dataLang,
              page: String(page),
              sort_by: sort
            });
            const isNicheMv = (lang && lang !== "ALL") || ["documentary", "horror", "animation"].includes(cat);
            if (sort === "primary_release_date.desc") {
              p.set("primary_release_date.lte", todayStr);
              p.set("with_release_type", "2|3|4");
              p.set("vote_count.gte", isNicheMv ? "10" : "25");
            } else if (sort === "vote_average.desc") {
              p.set("vote_count.gte", isNicheMv ? "80" : "200");
            }
            if (lang && lang !== "ALL") p.set("with_original_language", lang);
            if (minR > 0) {
              p.set("vote_average.gte", String(minR));
              const curVotes = parseInt(p.get("vote_count.gte") || "0", 10) || 0;
              p.set("vote_count.gte", String(Math.max(curVotes, isNicheMv ? 25 : 50)));
            }
            const gMap = { scifi: "878", thriller: "53", drama: "18", animation: "16", action: "28", adventure: "12", comedy: "35", horror: "27", romance: "10749", documentary: "99" };
            if (gMap[cat]) p.set("with_genres", gMap[cat]);
            if (yr === "2026" || yr === "2025" || yr === "2024") {
              p.set("primary_release_year", yr);
            } else if (yr === "2020-2023") {
              p.set("primary_release_date.gte", "2020-01-01");
              p.set("primary_release_date.lte", "2023-12-31");
            } else if (yr === "older") {
              p.set("primary_release_date.lte", "2019-12-31");
            }
            url = `https://api.themoviedb.org/3/discover/movie?${p.toString()}`;
          }
          const r = url ? await fetchWithTimeout(url, 12000) : null;
          if (r && r.ok) {
            const j = await r.json();
            totalPages = Math.min(Number(j.total_pages || 1), 20);
            items = (j.results || []).filter((x) => x && x.title).map((raw) => ({
              uid: "tm_" + raw.id,
              keyId: String(raw.id),
              isTmdb: true,
              tmdbId: raw.id,
              title: raw.title || raw.original_title,
              originalTitle: (raw.original_title && raw.original_title.toLowerCase() !== raw.title.toLowerCase()) ? raw.original_title : "",
              year: raw.release_date ? String(raw.release_date).slice(0, 4) : "",
              releaseDate: raw.release_date || "",
              runtime: "",
              genre: "",
              director: "",
              rating: Number(raw.vote_average || 0),
              poster: raw.poster_path ? `https://image.tmdb.org/t/p/w500${raw.poster_path}` : "",
              backdrop: raw.backdrop_path ? `https://image.tmdb.org/t/p/w780${raw.backdrop_path}` : "",
              overview: raw.overview || "",
              sourceLabel: "TMDB",
              raw
            }));
            _mvState.exploreSource = "TMDB المباشر";
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }

      // 2. Key-free fallback: improved iTunes Movies API with cleaner queries & paging
      if (!items.length && (!append || !getTmdbKey())) {
        try {
          const curYr = String(new Date().getFullYear());
          const termMap = {
            all: curYr,
            latest: curYr,
            popular: "feature film",
            top_rated: "classic",
            now_playing: curYr,
            upcoming: String(new Date().getFullYear() + 1),
            scifi: "Sci-Fi",
            thriller: "Thriller",
            drama: "Drama",
            action: "Action",
            adventure: "Adventure",
            comedy: "Comedy",
            horror: "Horror",
            romance: "Romance",
            documentary: "Documentary",
            animation: "Kids & Family"
          };
          const term = q || (year && year !== "ALL" && year !== "older" && year !== "2020-2023" ? year : termMap[cat] || "movie");
          const limit = Math.min(200, Math.max(40, page * 40));
          const r = await fetchWithTimeout(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=movie&entity=movie&limit=${limit}&country=US`, 12000);
          if (r.ok) {
            const j = await r.json();
            let mapped = (j.results || []).filter((x) => x && x.trackName).map((raw) => {
              const rawPoster = raw.artworkUrl100 ? String(raw.artworkUrl100).replace("100x100bb", "600x900bb") : "";
              const poster = typeof window.shSafeImgUrl === "function" ? window.shSafeImgUrl(rawPoster) : rawPoster;
              const mins = raw.trackTimeMillis ? Math.round(raw.trackTimeMillis / 60000) : "";
              return {
                uid: "it_" + raw.trackId,
                keyId: raw.trackName,
                isTmdb: false,
                tmdbId: "",
                title: raw.trackName,
                originalTitle: "",
                year: raw.releaseDate ? String(raw.releaseDate).slice(0, 4) : "",
                releaseDate: raw.releaseDate ? String(raw.releaseDate).slice(0, 10) : "",
                runtime: mins,
                genre: raw.primaryGenreName || "",
                director: raw.artistName || "",
                rating: 0,
                poster,
                backdrop: poster,
                overview: raw.longDescription || raw.shortDescription || "",
                imdbId: "",
                storeUrl: typeof window.shSafeNavUrl === "function" ? window.shSafeNavUrl(raw.trackViewUrl || "") : (raw.trackViewUrl || ""),
                sourceLabel: "iTunes Movies",
                raw
              };
            });
            if (year && year !== "ALL" && mapped.length) {
              const yFiltered = mapped.filter((m) => {
                const y = Number(m.year) || 0;
                if (year === "older") return y > 0 && y < 2020;
                if (year === "2020-2023") return y >= 2020 && y <= 2023;
                return m.year === year;
              });
              if (yFiltered.length) mapped = yFiltered;
            }
            if (append) {
              const prevUids = new Set(_mvState.exploreItems.map((x) => x.uid));
              items = mapped.filter((x) => !prevUids.has(x.uid)).slice(0, 40);
            } else {
              items = mapped.slice(0, 40);
            }
            totalPages = mapped.length >= limit && limit < 200 ? page + 1 : page;
            _mvState.exploreSource = "iTunes Movies (بديل بدون مفتاح)";
          } else {
            _mvState.exploreSource = "iTunes Movies (تعذر الاتصال)";
          }
        } catch (e) {
          if (typeof window.shLogError === "function") window.shLogError("itunesExplore", e);
          _mvState.exploreSource = "تعذر جلب البيانات من iTunes — تحقق من الاتصال أو أضف مفتاح TMDB";
        }
      }

      if (items.length) _mvExploreCache.set(cacheKey, { items, source: _mvState.exploreSource, totalPages });
      if (append) {
        const seen = new Set(_mvState.exploreItems.map((x) => x.uid));
        items.forEach((x) => { if (!seen.has(x.uid)) _mvState.exploreItems.push(x); });
      } else {
        _mvState.exploreItems = items;
      }
      _mvState.explorePage = page;
      _mvState.exploreTotalPages = totalPages;
      _mvState.exploreLoading = false;
      renderMoviesExplore();
      updateMvLoadMoreUi();
    }

    function openMovieEditModal(movie = null) {
      document.getElementById("mvEditTitle").textContent = movie ? "تعديل الفيلم" : "إضافة فيلم";
      document.getElementById("mvEditId").value = movie ? movie.id : "";
      document.getElementById("mvTmdbId").value = movie ? (movie.tmdbId || "") : "";
      document.getElementById("mvGlobalRating").value = movie ? (movie.rating || "") : "";
      document.getElementById("mvOrigTitle").value = movie ? (movie.originalTitle || "") : "";
      document.getElementById("mvTitleInput").value = movie ? (movie.title || "") : "";
      document.getElementById("mvYearInput").value = movie ? (movie.year || "") : "";
      document.getElementById("mvRuntimeInput").value = movie ? (movie.runtime || "") : "";
      document.getElementById("mvStatusInput").value = movie ? (movie.status || "planned") : "planned";
      document.getElementById("mvMyRatingInput").value = movie && movie.myRating ? movie.myRating : "";
      document.getElementById("mvImdbInput").value = movie ? (movie.imdbId || "") : "";
      document.getElementById("mvDirectorInput").value = movie ? (movie.director || "") : "";
      document.getElementById("mvWatchedDateInput").value = movie ? (movie.watchedDate || "") : "";
      document.getElementById("mvRewatchInput").value = movie && movie.rewatchCount ? movie.rewatchCount : "";
      document.getElementById("mvReleaseDateInput").value = movie ? (movie.releaseDate || "") : "";
      document.getElementById("mvCustomListInput").value = movie ? (movie.customList || "") : "";
      document.getElementById("mvPosterInput").value = movie ? (movie.poster || "") : "";
      document.getElementById("mvOverviewInput").value = movie ? (movie.overview || "") : "";
      document.getElementById("mvAutoQuery").value = "";
      document.getElementById("mvDeleteBtn").style.display = movie ? "inline-flex" : "none";
      openModal("movieEditModal");
    }

    async function autofillMovieFromTmdb() {
      const q = (document.getElementById("mvAutoQuery").value || document.getElementById("mvTitleInput").value || "").trim();
      const key = typeof getTmdbKey === "function" ? getTmdbKey() : "";
      if (!q) { showToast("اكتب اسم الفيلم أولا"); return; }
      const btn = document.getElementById("mvAutoFillBtn");
      if (btn) { btn.disabled = true; btn.textContent = "جاري الجلب..."; }
      try {
        if (key) {
          const r = await fetchWithTimeout(`https://api.themoviedb.org/3/search/movie?api_key=${encodeURIComponent(key)}&language=en-US&query=${encodeURIComponent(q)}`);
          const j = await r.json();
          const hit = (j.results || [])[0];
          if (hit) {
            const dr = await fetchWithTimeout(`https://api.themoviedb.org/3/movie/${hit.id}?api_key=${encodeURIComponent(key)}&language=en-US&append_to_response=credits,external_ids`);
            const d = dr.ok ? await dr.json() : hit;
            const dir = (d.credits && Array.isArray(d.credits.crew)) ? (d.credits.crew.find((c) => c.job === "Director")?.name || "") : "";
            document.getElementById("mvTmdbId").value = d.id || "";
            document.getElementById("mvTitleInput").value = d.title || d.original_title || "";
            document.getElementById("mvOrigTitle").value = (d.original_title && d.original_title !== d.title) ? d.original_title : "";
            document.getElementById("mvYearInput").value = d.release_date ? String(d.release_date).slice(0, 4) : "";
            document.getElementById("mvRuntimeInput").value = d.runtime || "";
            document.getElementById("mvGlobalRating").value = d.vote_average ? Number(d.vote_average).toFixed(1) : "";
            document.getElementById("mvImdbInput").value = (d.external_ids && d.external_ids.imdb_id) || d.imdb_id || "";
            document.getElementById("mvDirectorInput").value = dir;
            document.getElementById("mvPosterInput").value = d.poster_path ? `https://image.tmdb.org/t/p/w500${d.poster_path}` : "";
            if (!document.getElementById("mvOverviewInput").value.trim()) document.getElementById("mvOverviewInput").value = d.overview || "";
            showToast("تم جلب بيانات الفيلم من TMDB بنجاح");
            return;
          }
        }
        // Fallback 1: OMDb API (IMDb ratings & metadata when key is configured)
        const omdbKey = getOmdbKey();
        if (omdbKey) {
          try {
            const or = await fetchWithTimeout(`https://www.omdbapi.com/?apikey=${encodeURIComponent(omdbKey)}&t=${encodeURIComponent(q)}&plot=full`, 12000);
            if (!or.ok) throw new Error("omdb_http_" + or.status);
            const od = await or.json();
            if (or.ok && od && od.Response !== "False") {
              document.getElementById("mvTitleInput").value = od.Title || "";
              document.getElementById("mvYearInput").value = od.Year ? String(od.Year).slice(0, 4) : "";
              const rm = parseInt(String(od.Runtime || ""), 10);
              document.getElementById("mvRuntimeInput").value = Number.isFinite(rm) && rm > 0 ? rm : "";
              document.getElementById("mvGlobalRating").value = od.imdbRating && od.imdbRating !== "N/A" ? od.imdbRating : "";
              document.getElementById("mvImdbInput").value = od.imdbID && od.imdbID !== "N/A" ? od.imdbID : "";
              document.getElementById("mvDirectorInput").value = od.Director && od.Director !== "N/A" ? od.Director : "";
              document.getElementById("mvPosterInput").value = od.Poster && od.Poster !== "N/A" ? od.Poster : "";
              if (!document.getElementById("mvOverviewInput").value.trim() && od.Plot && od.Plot !== "N/A") {
                document.getElementById("mvOverviewInput").value = od.Plot;
              }
              showToast("تم جلب بيانات الفيلم وتقييم IMDb من OMDb");
              return;
            } else if (od && od.Error && /invalid api key|limit/i.test(String(od.Error))) {
              showToast("تحقق من صلاحية مفتاح OMDb أو الحصة اليومية");
            }
          } catch (oe) { if (typeof window.shLogError === "function") window.shLogError("omdbFetch", oe); }
        }
        // Fallback 2: iTunes Movies API
        const ir = await fetchWithTimeout(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=movie&entity=movie&limit=1&country=US`, 12000);
        if (!ir.ok) throw new Error("itunes_http_" + ir.status);
        const ij = await ir.json();
        const it = (ij.results || [])[0];
        if (!it) { showToast("لم يُعثر على الفيلم"); return; }
        document.getElementById("mvTitleInput").value = it.trackName || "";
        document.getElementById("mvYearInput").value = it.releaseDate ? String(it.releaseDate).slice(0, 4) : "";
        document.getElementById("mvRuntimeInput").value = it.trackTimeMillis ? Math.round(it.trackTimeMillis / 60000) : "";
        document.getElementById("mvDirectorInput").value = it.artistName || "";
        document.getElementById("mvPosterInput").value = it.artworkUrl100 ? String(it.artworkUrl100).replace("100x100bb", "600x900bb") : "";
        if (!document.getElementById("mvOverviewInput").value.trim()) document.getElementById("mvOverviewInput").value = it.longDescription || it.shortDescription || "";
        showToast("تم جلب بيانات الفيلم من iTunes Movies");
      } catch (e) {
        showToast("تعذر جلب بيانات الفيلم حاليا");
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = "جلب تلقائي"; }
      }
    }

    async function openExploreMovieDetail(item) {
      if (!item) return;
      const body = document.getElementById("mvDetailBody");
      const titleEl = document.getElementById("mvDetailTitle");
      if (!body) return;
      titleEl.textContent = item.title || "تفاصيل الفيلم";
      const already = _mvState.movies.find((m) => (item.tmdbId && String(m.tmdbId) === String(item.tmdbId)) || String(m.title).toLowerCase() === String(item.title).toLowerCase());
      const renderDetail = (info) => {
        const gUrl = `https://www.google.com/search?q=${encodeURIComponent((info.title || "") + " " + (info.year || "") + " movie")}`;
        const galBackdrops = Array.isArray(info.backdrops) ? info.backdrops : [];
        const galPosters = Array.isArray(info.posters) ? info.posters : [];
        const galAll = [...galBackdrops, ...galPosters];
        const fallbackPosterItem = info.poster ? [{ kind: "poster", thumb: info.poster, full: String(info.poster).replace("/w500/", "/original/").replace("/w342/", "/original/"), w500: info.poster }] : [];
        const lbPool = galAll.length ? galAll : fallbackPosterItem;
        const heroHtml = info.backdrop
          ? `<div class="mv-hero-banner" style="background-image:url('${safeCssUrl(info.backdrop)}');"><div class="mv-hero-banner-vignette"></div>${info.logoUrl ? `<img loading="lazy" decoding="async" class="mv-hero-logo" src="${esc(info.logoUrl)}" alt="" referrerpolicy="no-referrer" />` : ""}</div>`
          : "";
        const castHtml = (Array.isArray(info.cast) && info.cast.length)
          ? `<div class="mv-detail-section"><h4>طاقم التمثيل (اضغط لعرض أعمالهم)</h4><div class="mv-cast-strip">${info.cast.slice(0, 12).map((c) => `<div class="mv-cast-item ${c.id ? "is-clickable" : ""}" ${c.id ? `data-mv-person-id="${c.id}" data-mv-person-name="${esc(c.name)}"` : ""}><div class="mv-cast-name" dir="auto">${esc(c.name)}</div><div class="mv-cast-role" dir="auto">${esc(c.character || "")}</div></div>`).join("")}</div></div>`
          : "";
        const colHtml = (info.collection && Array.isArray(info.collection.parts) && info.collection.parts.length > 1)
          ? (() => {
              const savedIds = new Set(_mvState.movies.map((m) => String(m.tmdbId || "")));
              const doneCount = info.collection.parts.filter((p) => savedIds.has(String(p.id))).length;
              return `<div class="mv-detail-section"><h4>سلسلة: ${esc(info.collection.name)} (${doneCount}/${info.collection.parts.length} في مكتبتك)</h4><div class="mv-col-strip">${info.collection.parts.map((p) => `<div class="mv-col-card" data-mv-col-id="${p.id}">${savedIds.has(String(p.id)) ? `<span class="mv-col-saved">✓</span>` : ""}${p.poster ? `<img src="${esc(p.poster)}" alt="${esc(p.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-sh-img-err="dim" />` : ""}<div class="mv-col-title" dir="auto">${esc(p.title)} ${p.year ? `(${esc(p.year)})` : ""}</div></div>`).join("")}</div></div>`;
            })()
          : "";
        const provHtml = (() => {
          const allP = info.watchProviders || null;
          if (!allP) return "";
          const reg = _mvState.watchRegion || "SA";
          const data = allP[reg] || null;
          const regs = [["SA","السعودية"],["AE","الإمارات"],["EG","مصر"],["US","أمريكا"]];
          const grp = (lbl, arr) => (Array.isArray(arr) && arr.length) ? `<div class="mv-prov-group"><div class="mv-prov-lbl">${lbl}</div><div class="mv-prov-strip">${arr.slice(0,8).map((x)=>`<span class="mv-prov-chip" title="${esc(x.provider_name)}">${x.logo_path ? `<img loading="lazy" decoding="async" src="https://image.tmdb.org/t/p/w45${esc(x.logo_path)}" alt="" referrerpolicy="no-referrer" />` : ""}${esc(x.provider_name)}</span>`).join("")}</div></div>` : "";
          const inner = data ? (grp("بث مباشر", data.flatrate) + grp("استئجار", data.rent) + grp("شراء", data.buy)) : "";
          return `<div class="mv-detail-section"><div class="mv-prov-head"><h4 style="margin:0;">أين يُعرض الفيلم</h4><div style="display:flex;gap:4px;">${regs.map(([c,l])=>`<button type="button" class="mv-reg-btn ${reg===c?"active":""}" data-mv-reg="${c}">${l}</button>`).join("")}</div></div>${inner || `<div style="font-size:0.8rem;color:var(--text-muted);">لا تتوفر منصات مسجلة في هذه الدولة حاليا.</div>`}</div>`;
        })();
        const simHtml = (Array.isArray(info.similar) && info.similar.length)
          ? `<div class="mv-detail-section"><h4>أفلام مشابهة</h4><div class="mv-sim-strip">${info.similar.slice(0, 10).map((s) => `<div class="mv-sim-card" data-mv-sim-id="${esc(s.id)}">${s.poster ? `<img src="${esc(s.poster)}" alt="${esc(s.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-sh-img-err="hide" />` : ""}<div dir="auto">${esc(s.title)}</div></div>`).join("")}</div></div>`
          : "";
        const galHtml = galAll.length
          ? `<div class="mv-detail-section"><h4>معرض صور الفيلم (${galAll.length})</h4><div class="mv-gal-strip">${galAll.slice(0, 18).map((g, gi) => `<div class="mv-gal-thumb ${g.kind === "poster" ? "is-poster" : "is-backdrop"}" data-mv-gal-idx="${gi}" title="اضغط للتكبير"><img src="${esc(g.thumb)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" /></div>`).join("")}</div></div>`
          : "";
        const vids = Array.isArray(info.videosList) && info.videosList.length ? info.videosList : (info.yt ? [{ key: info.yt, name: "الإعلان الرسمي", type: "Trailer" }] : []);
        const vidChipsHtml = vids.length > 1
          ? `<div class="mv-vid-chips">${vids.map((v, vi) => `<button type="button" class="mv-vid-chip" aria-label="تشغيل الفيديو" data-mv-vid-key="${esc(v.key)}" data-mv-vid-idx="${vi}">▶ ${esc(v.type === "Teaser" ? "تشويقي" : (v.type === "Trailer" ? "إعلان" : v.type))}${vi > 0 ? " " + (vi + 1) : ""}</button>`).join("")}</div>`
          : "";
        body.innerHTML = `${heroHtml}
          <div class="mv-detail-layout">
            <div class="mv-detail-poster">${info.poster ? `<img loading="lazy" decoding="async" id="mvDetailMainPoster" src="${esc(info.poster)}" alt="${esc(info.title)}" title="اضغط للتكبير" referrerpolicy="no-referrer" />` : ""}</div>
            <div class="mv-detail-info">
              <h3 dir="auto">${esc(info.title || "")}</h3>
              ${info.tagline ? `<div class="mv-tagline" dir="auto">${esc(info.tagline)}</div>` : ""}
              <div class="mv-detail-pills">
                ${info.releaseDate ? `<span>${esc(info.releaseDate)}</span>` : (info.year ? `<span>${esc(info.year)}</span>` : "")}
                ${info.runtime ? `<span>${esc(info.runtime)} دقيقة</span>` : ""}
                ${info.genre ? `<span>${esc(info.genre)}</span>` : ""}
                ${info.rating > 0 ? `<span style="color:var(--sh-imdb-gold);">★ ${Number(info.rating).toFixed(1)}</span>` : ""}
                ${info.director ? `<span class="${info.directorId ? "mv-dir-pill" : ""}" ${info.directorId ? `data-mv-person-id="${info.directorId}" data-mv-person-name="${esc(info.director)}" title="اضغط لعرض أفلام المخرج"` : ""}>المخرج: ${esc(info.director)}</span>` : ""}
              </div>
              <p class="mv-detail-overview" dir="auto">${esc(info.overview || "لا تتوفر نبذة حاليا.")}</p>
              <div class="mv-detail-actions">
                <button type="button" class="btn btn-primary btn-sm" id="mvDetailAddBtn">${already ? "تعديل في قائمتي" : "+ إضافة لقائمة أفلامي"}</button>
                ${vids.length ? `<button type="button" class="btn btn-sm" id="mvPlayTrailerBtn">▶ شاهد الإعلان</button>` : ""}
                <button type="button" class="btn btn-sm" id="mvShareCardBtn">بطاقة مشاركة</button>
                ${info.imdb ? `<a class="btn btn-sm" href="https://www.imdb.com/title/${encodeURIComponent(info.imdb)}/" target="_blank" rel="noopener noreferrer">IMDb ↗</a>` : ""}
                <a class="btn btn-sm" href="${gUrl}" target="_blank" rel="noopener noreferrer">بحث غوغل ↗</a>
                <button type="button" class="btn btn-sm" id="mvCopyLinkBtn">نسخ الرابط</button>
                ${info.storeUrl ? `<a class="btn btn-sm" href="${esc(window.shSafeUrl ? window.shSafeUrl(info.storeUrl) : info.storeUrl)}" target="_blank" rel="noopener noreferrer">صفحة الفيلم ↗</a>` : ""}
              </div>
              ${vidChipsHtml}
              <div id="mvTrailerSlot"></div>
            </div>
          </div>${provHtml}${colHtml}${galHtml}${castHtml}${simHtml}`;

        const playYtKey = (ytKey) => {
          const slot = document.getElementById("mvTrailerSlot");
          if (!slot || !ytKey) return;
          slot.innerHTML = `<div style="display:flex;justify-content:flex-end;margin:6px 0 4px;"><button type="button" class="btn btn-sm" id="mvHideTrailerBtn">إخفاء الفيديو ×</button></div><div class="mv-trailer-box"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytKey)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div>`;
          document.getElementById("mvHideTrailerBtn")?.addEventListener("click", () => { slot.innerHTML = ""; });
        };

        document.getElementById("mvDetailAddBtn")?.addEventListener("click", () => {
          closeModal("movieDetailModal");
          if (already) openMovieEditModal(already);
          else addExploreMovieToLibrary(info);
        });
        document.getElementById("mvPlayTrailerBtn")?.addEventListener("click", () => playYtKey(vids[0]?.key));
        body.querySelectorAll("[data-mv-vid-key]").forEach((btn) => {
          btn.addEventListener("click", () => {
            body.querySelectorAll("[data-mv-vid-key]").forEach((b) => b.classList.toggle("active", b === btn));
            playYtKey(btn.dataset.mvVidKey);
          });
        });
        document.getElementById("mvDetailMainPoster")?.addEventListener("click", () => {
          if (lbPool.length) openMvImgLightbox(lbPool, 0, already ? already.id : null);
        });
        document.getElementById("mvShareCardBtn")?.addEventListener("click", () => downloadMovieShareCard(info, already));
        document.getElementById("mvCopyLinkBtn")?.addEventListener("click", () => {
          const lnk = info.imdb ? `https://www.imdb.com/title/${info.imdb}/` : (info.storeUrl || gUrl);
          const txt = `${info.title || ""}${info.year ? " (" + info.year + ")" : ""} — ${lnk}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(() => showToast("تم نسخ العنوان والرابط")).catch(() => showToast("تعذر النسخ"));
          } else showToast("تم تجهيز الرابط");
        });
        body.querySelectorAll("[data-mv-gal-idx]").forEach((el) => {
          el.addEventListener("click", () => {
            openMvImgLightbox(lbPool, Number(el.dataset.mvGalIdx) || 0, already ? already.id : null);
          });
        });
        body.querySelectorAll("[data-mv-reg]").forEach((btn) => {
          btn.addEventListener("click", () => { _mvState.watchRegion = btn.dataset.mvReg; saveMvPrefs(); renderDetail(info); });
        });
        body.querySelectorAll("[data-mv-person-id]").forEach((el) => {
          el.addEventListener("click", () => {
            _mvState.personId = el.dataset.mvPersonId;
            _mvState.personName = el.dataset.mvPersonName || "";
            _mvState.exploreQuery = "";
            closeModal("movieDetailModal");
            switchMoviesTab("explore");
            loadMoviesExplore(true, false);
          });
        });
        body.querySelectorAll("[data-mv-col-id]").forEach((el) => {
          el.addEventListener("click", () => {
            const p = (info.collection?.parts || []).find((x) => String(x.id) === String(el.dataset.mvColId));
            if (p) openExploreMovieDetail(p);
          });
        });
        body.querySelectorAll("[data-mv-sim-id]").forEach((el) => {
          el.addEventListener("click", () => {
            const sim = (info.similar || []).find((x) => String(x.id) === String(el.dataset.mvSimId));
            if (sim) openExploreMovieDetail(sim);
          });
        });
      };

      openModal("movieDetailModal");
      renderDetail(item);
      if (item.isTmdb && item.tmdbId) {
        const key = typeof getTmdbKey === "function" ? getTmdbKey() : "";
        if (!key) return;
        try {
          const dl = _mvState.dataLang || "en-US";
          const r = await fetchWithTimeout(`https://api.themoviedb.org/3/movie/${item.tmdbId}?api_key=${encodeURIComponent(key)}&language=${encodeURIComponent(dl)}&append_to_response=credits,external_ids,videos,similar,images,watch/providers&include_image_language=en,null,ar`);
          if (r.ok) {
            const d = await r.json();
            if (dl === "ar-SA" && !String(d.overview || "").trim()) {
              try {
                const er = await fetchWithTimeout(`https://api.themoviedb.org/3/movie/${item.tmdbId}?api_key=${encodeURIComponent(key)}&language=en-US`);
                if (er.ok) { const ed = await er.json(); if (ed.overview) d.overview = ed.overview; }
              } catch (ee) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", ee); }
            }
            const dirObj = (d.credits && Array.isArray(d.credits.crew)) ? d.credits.crew.find((c) => c.job === "Director") : null;
            const dir = dirObj ? dirObj.name : "";
            const dirId = dirObj ? dirObj.id : "";
            const ytList = (d.videos && Array.isArray(d.videos.results))
              ? d.videos.results.filter((v) => v.site === "YouTube").sort((a, b) => (a.type === "Trailer" ? -1 : 1) - (b.type === "Trailer" ? -1 : 1)).slice(0, 6)
              : [];
            const yt = ytList[0]?.key || "";
            const cast = (d.credits && Array.isArray(d.credits.cast)) ? d.credits.cast : [];
            const similar = (d.similar && Array.isArray(d.similar.results)) ? d.similar.results.map((s) => ({
              id: s.id, tmdbId: s.id, isTmdb: true, uid: "tm_" + s.id, keyId: String(s.id),
              title: s.title || s.original_title, year: s.release_date ? String(s.release_date).slice(0, 4) : "",
              releaseDate: s.release_date || "", rating: Number(s.vote_average || 0),
              poster: s.poster_path ? `https://image.tmdb.org/t/p/w342${s.poster_path}` : "", overview: s.overview || ""
            })) : [];
            const logos = (d.images && Array.isArray(d.images.logos)) ? d.images.logos : [];
            const bestLogo = logos.find((l) => l.iso_639_1 === "en") || logos[0];
            let collection = null;
            if (d.belongs_to_collection && d.belongs_to_collection.id) {
              try {
                const cr = await fetchWithTimeout(`https://api.themoviedb.org/3/collection/${d.belongs_to_collection.id}?api_key=${encodeURIComponent(key)}&language=en-US`, 12000);
                if (cr.ok) {
                  const cj = await cr.json();
                  collection = {
                    id: cj.id, name: cj.name || d.belongs_to_collection.name,
                    parts: (cj.parts || []).sort((a, b) => String(a.release_date || "").localeCompare(String(b.release_date || ""))).map((p) => ({
                      id: p.id, tmdbId: p.id, isTmdb: true, uid: "tm_" + p.id, keyId: String(p.id),
                      title: p.title || p.original_title, year: p.release_date ? String(p.release_date).slice(0, 4) : "",
                      releaseDate: p.release_date || "", rating: Number(p.vote_average || 0),
                      poster: p.poster_path ? `https://image.tmdb.org/t/p/w342${p.poster_path}` : "", overview: p.overview || ""
                    }))
                  };
                }
              } catch (ce) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", ce); }
            }
            renderDetail({
              ...item,
              tagline: d.tagline || "",
              releaseDate: d.release_date || item.releaseDate || "",
              runtime: d.runtime || "",
              director: dir,
              directorId: dirId,
              genre: (d.genres && d.genres.map((g) => g.name).slice(0, 2).join(" • ")) || "",
              imdb: (d.external_ids && d.external_ids.imdb_id) || d.imdb_id || "",
              yt, videosList: ytList, cast, similar, collection,
              logoUrl: bestLogo ? `https://image.tmdb.org/t/p/w500${bestLogo.file_path}` : "",
              backdrop: d.backdrop_path ? `https://image.tmdb.org/t/p/w780${d.backdrop_path}` : (item.backdrop || ""),
              watchProviders: (d["watch/providers"] && d["watch/providers"].results) || null,
              backdrops: ((d.images && Array.isArray(d.images.backdrops)) ? d.images.backdrops.slice(0, 12).map((im) => ({ kind: "backdrop", thumb: `https://image.tmdb.org/t/p/w500${im.file_path}`, full: `https://image.tmdb.org/t/p/original${im.file_path}` })) : []),
              posters: ((d.images && Array.isArray(d.images.posters)) ? d.images.posters.slice(0, 10).map((im) => ({ kind: "poster", thumb: `https://image.tmdb.org/t/p/w342${im.file_path}`, full: `https://image.tmdb.org/t/p/original${im.file_path}`, w500: `https://image.tmdb.org/t/p/w500${im.file_path}` })) : []),
              overview: d.overview || item.overview
            });
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }
    }

    function addExploreMovieToLibrary(item) {
      if (!item) return;
      const exists = _mvState.movies.find((m) => (item.tmdbId && String(m.tmdbId) === String(item.tmdbId)) || String(m.title).toLowerCase() === String(item.title).toLowerCase());
      if (exists) { showToast("الفيلم موجود بالفعل في قائمتك"); return; }
      _mvState.movies.unshift({
        id: "mv_" + Date.now(),
        tmdbId: item.tmdbId || "",
        title: item.title,
        originalTitle: item.originalTitle || "",
        year: item.year || "",
        runtime: item.runtime || "",
        director: item.director || "",
        rating: item.rating ? Number(item.rating).toFixed(1) : "",
        myRating: "",
        status: "planned",
        poster: item.poster || "",
        backdrop: item.backdrop || "",
        releaseDate: item.releaseDate || "",
        watchedDate: "",
        rewatchCount: 0,
        customList: "",
        imdbId: item.imdb || item.imdbId || "",
        overview: item.overview || "",
        createdAt: Date.now(),
        updatedAt: Date.now()
      });
      saveMoviesStore();
      renderMoviesExplore();
      syncMvViewButtons();
      showToast("أُضيف الفيلم إلى قائمة أفلامك");
    }

    function switchMoviesTab(tab) {
      _mvState.tab = tab;
      document.querySelectorAll(".mv-subtab").forEach((b) => b.classList.toggle("active", b.dataset.mvTab === tab));
      document.getElementById("mvLibraryPane").style.display = tab === "library" ? "block" : "none";
      document.getElementById("mvExplorePane").style.display = tab === "explore" ? "block" : "none";
      if (tab === "explore") {
        if (!_mvState.exploreItems.length) loadMoviesExplore();
        else renderMoviesExplore();
      } else {
        renderMoviesLibrary();
      }
    }

    // Init Upgraded Movies Section Events
    loadMoviesStore();
    loadMvPrefs();
    const _rfEl = document.getElementById("mvRuntimeFilter"); if (_rfEl) _rfEl.value = _mvState.runtimeFilter;
    const _mrEl = document.getElementById("mvExploreMinRating"); if (_mrEl) _mrEl.value = _mvState.minRating;
    const _dlEl = document.getElementById("mvDataLangSelect"); if (_dlEl) _dlEl.value = _mvState.dataLang;
    document.getElementById("navMoviesBtn")?.addEventListener("click", () => {
      if (document.body.classList.contains("view-discover")) closeModal("discoverModal");
      syncTopbarSegmented("movies");
      syncMvViewButtons();
      // Open Explore immediately if user hasn't added any movies yet so the section is NEVER blank!
      if (!_mvState.movies.length) switchMoviesTab("explore");
      else switchMoviesTab(_mvState.tab || "library");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.getElementById("mvAddBtn")?.addEventListener("click", () => openMovieEditModal(null));
    document.getElementById("mvAutoFillBtn")?.addEventListener("click", autofillMovieFromTmdb);
    let _mvSearchTimer = null;
    document.getElementById("mvSearchInput")?.addEventListener("input", (e) => {
      _mvState.search = e.target.value;
      if (_mvSearchTimer) clearTimeout(_mvSearchTimer);
      _mvSearchTimer = setTimeout(() => renderMoviesLibrary(), 160);
    });
    document.getElementById("mvSortSelect")?.addEventListener("change", (e) => {
      _mvState.sort = e.target.value;
      renderMoviesLibrary();
    });
    document.getElementById("mvExploreSort")?.addEventListener("change", (e) => {
      _mvState.exploreSort = e.target.value;
      _mvState.exploreQuery = "";
      loadMoviesExplore(false, false);
    });
    document.getElementById("mvExploreYear")?.addEventListener("change", (e) => {
      _mvState.exploreYear = e.target.value;
      _mvState.exploreQuery = "";
      loadMoviesExplore(false, false);
    });
    document.getElementById("mvLoadMoreBtn")?.addEventListener("click", () => {
      loadMoviesExplore(false, true);
    });
    document.getElementById("mvPickBtn")?.addEventListener("click", () => {
      const rf = _mvState.runtimeFilter || "all";
      const lf = _mvState.listFilter || "all";
      const planned = _mvState.movies.filter((m) => {
        if (m.status !== "planned") return false;
        if (lf !== "all" && String(m.customList || "").trim() !== lf) return false;
        if (rf !== "all") {
          const rt = Number(m.runtime || 0);
          if (rf === "short" && !(rt > 0 && rt < 90)) return false;
          if (rf === "medium" && !(rt >= 90 && rt <= 140)) return false;
          if (rf === "long" && !(rt > 140)) return false;
        }
        return true;
      });
      if (planned.length) {
        const pick = planned[Math.floor(Math.random() * planned.length)];
        showToast(`اقتراح الليلة: ${pick.title}`);
        openMovieEditModal(pick);
      } else if (_mvState.exploreItems.length) {
        const pool = _mvState.exploreItems.filter((m) => Number(m.rating || 0) >= 6.5);
        const srcPool = pool.length ? pool : _mvState.exploreItems;
        const pick = srcPool[Math.floor(Math.random() * srcPool.length)];
        showToast(`اقتراح الليلة: ${pick.title}`);
        openExploreMovieDetail(pick);
      } else {
        showToast("افتح استكشف الأفلام أولا لتحميل الاقتراحات");
      }
    });
    document.getElementById("mvExploreSearchBtn")?.addEventListener("click", () => {
      _mvState.exploreQuery = document.getElementById("mvExploreSearch").value || "";
      loadMoviesExplore(true);
    });
    document.getElementById("mvExploreSearch")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        _mvState.exploreQuery = e.target.value || "";
        loadMoviesExplore(true);
      }
    });
    document.getElementById("mvSaveBtn")?.addEventListener("click", () => {
      const title = document.getElementById("mvTitleInput").value.trim();
      if (!title) { showToast("أدخل اسم الفيلم أولا"); return; }
      const editId = document.getElementById("mvEditId").value;
      const obj = {
        id: editId || ("mv_" + Date.now()),
        tmdbId: document.getElementById("mvTmdbId").value || "",
        title,
        originalTitle: document.getElementById("mvOrigTitle").value.trim(),
        year: document.getElementById("mvYearInput").value.trim(),
        runtime: document.getElementById("mvRuntimeInput").value.trim(),
        status: document.getElementById("mvStatusInput").value || "planned",
        myRating: document.getElementById("mvMyRatingInput").value.trim(),
        rating: document.getElementById("mvGlobalRating").value.trim(),
        imdbId: document.getElementById("mvImdbInput").value.trim(),
        director: document.getElementById("mvDirectorInput").value.trim(),
        watchedDate: document.getElementById("mvWatchedDateInput").value || ((document.getElementById("mvStatusInput").value === "completed") ? new Date().toISOString().slice(0, 10) : ""),
        rewatchCount: Math.max(0, Number(document.getElementById("mvRewatchInput").value || 0)),
        releaseDate: document.getElementById("mvReleaseDateInput").value || "",
        customList: document.getElementById("mvCustomListInput").value.trim(),
        poster: document.getElementById("mvPosterInput").value.trim(),
        overview: document.getElementById("mvOverviewInput").value.trim(),
        updatedAt: Date.now()
      };
      clearMvDeleted(obj.id);
      if (editId) {
        const idx = _mvState.movies.findIndex((m) => m.id === editId);
        if (idx !== -1) _mvState.movies[idx] = { ..._mvState.movies[idx], ...obj };
        showToast("تم تحديث بيانات الفيلم");
      } else {
        obj.createdAt = Date.now();
        _mvState.movies.unshift(obj);
        showToast("تمت إضافة الفيلم بنجاح");
      }
      saveMoviesStore();
      closeModal("movieEditModal");
      switchMoviesTab("library");
    });
    document.getElementById("mvDeleteBtn")?.addEventListener("click", () => {
      const id = document.getElementById("mvEditId").value;
      if (!id) return;
      markMvDeleted(id);
      _mvState.movies = _mvState.movies.filter((m) => m.id !== id);
      saveMoviesStore();
      closeModal("movieEditModal");
      renderMoviesLibrary();
      showToast("تم حذف الفيلم");
    });
    document.addEventListener("click", (e) => {
      const vw = e.target.closest("#mvViewSwitcher [data-mv-view]");
      if (vw) {
        _mvState.viewMode = vw.dataset.mvView;
        try { localStorage.setItem(MV_VIEW_KEY, _mvState.viewMode); } catch (err) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", err); }
        syncMvViewButtons();
        if (_mvState.tab === "explore") renderMoviesExplore();
        else renderMoviesLibrary();
        return;
      }
      const st = e.target.closest(".mv-subtab[data-mv-tab]");
      if (st) { switchMoviesTab(st.dataset.mvTab); return; }
      const ch = e.target.closest("[data-mv-status]");
      if (ch) {
        _mvState.statusFilter = ch.dataset.mvStatus;
        document.querySelectorAll("[data-mv-status]").forEach((b) => b.classList.toggle("active", b === ch));
        renderMoviesLibrary();
        return;
      }
      const cat = e.target.closest("[data-mv-cat]");
      if (cat) {
        _mvState.cat = cat.dataset.mvCat;
        _mvState.exploreQuery = "";
        const sq = document.getElementById("mvExploreSearch");
        if (sq) sq.value = "";
        document.querySelectorAll("[data-mv-cat]").forEach((b) => b.classList.toggle("active", b === cat));
        loadMoviesExplore();
        return;
      }
      if (e.target.closest("#mvEmptyAddBtn")) { openMovieEditModal(null); return; }
      if (e.target.closest("#mvEmptyExploreBtn")) { switchMoviesTab("explore"); return; }
      const td = e.target.closest("[data-mv-toggle-done]");
      if (td) {
        e.stopPropagation();
        const m = _mvState.movies.find((x) => x.id === td.dataset.mvToggleDone);
        if (m) {
          m.status = m.status === "completed" ? "planned" : "completed";
          if (m.status === "completed" && !m.watchedDate) m.watchedDate = new Date().toISOString().slice(0, 10);
          m.updatedAt = Date.now();
          saveMoviesStore();
          renderMoviesLibrary();
        }
        return;
      }
      const exAdd = e.target.closest("[data-mv-ex-add]");
      if (exAdd) {
        e.stopPropagation();
        const item = _mvState.exploreItems.find((x) => x.uid === exAdd.dataset.mvExAdd);
        addExploreMovieToLibrary(item);
        return;
      }
      const editMv = e.target.closest("[data-mv-edit-open]");
      if (editMv) {
        const m = _mvState.movies.find((x) => x.id === editMv.dataset.mvEditOpen);
        if (m) openMovieEditModal(m);
        return;
      }
      const delMv = e.target.closest("[data-mv-inline-del]");
      if (delMv) {
        const id = delMv.dataset.mvInlineDel;
        markMvDeleted(id);
        _mvState.movies = _mvState.movies.filter((x) => x.id !== id);
        saveMoviesStore();
        renderMoviesLibrary();
        if (typeof updateNotifBell === "function") updateNotifBell();
        showToast("تم حذف الفيلم");
        return;
      }
      const openMv = e.target.closest("[data-mv-open]");
      if (openMv) {
        if (_mvState.batchMode) {
          const sid = String(openMv.dataset.mvOpen);
          if (_mvState.selectedIds.has(sid)) _mvState.selectedIds.delete(sid);
          else _mvState.selectedIds.add(sid);
          syncMvBatchBar();
          renderMoviesLibrary();
          return;
        }
        const m = _mvState.movies.find((x) => x.id === openMv.dataset.mvOpen);
        if (m) {
          openExploreMovieDetail({
            uid: m.id,
            keyId: String(m.tmdbId || m.title),
            isTmdb: Boolean(m.tmdbId),
            tmdbId: m.tmdbId || "",
            title: m.title,
            originalTitle: m.originalTitle || "",
            year: m.year || "",
            releaseDate: m.releaseDate || "",
            runtime: m.runtime || "",
            director: m.director || "",
            rating: Number(m.rating || m.myRating || 0),
            poster: m.poster || "",
            backdrop: m.backdrop || "",
            imdb: m.imdbId || "",
            overview: m.overview || ""
          });
        }
        return;
      }
      const openEx = e.target.closest("[data-mv-ex-open]");
      if (openEx) {
        const item = _mvState.exploreItems.find((x) => x.uid === openEx.dataset.mvExOpen);
        openExploreMovieDetail(item);
      }
    });

  
    /* === v1.19.0: Movie Image Lightbox & Language Filter === */
    const _mvLbState = { items: [], idx: 0, libMovieId: null };
    function renderMvImgLightbox() {
      const lb = document.getElementById("mvImgLightbox");
      const img = document.getElementById("mvLbImg");
      const cnt = document.getElementById("mvLbCounter");
      const orig = document.getElementById("mvLbOrigLink");
      const setBtn = document.getElementById("mvLbSetPosterBtn");
      if (!lb || !img || !_mvLbState.items.length) return;
      const cur = _mvLbState.items[_mvLbState.idx];
      img.src = cur.full || cur.thumb;
      if (cnt) cnt.textContent = `${_mvLbState.idx + 1} / ${_mvLbState.items.length}`;
      if (orig) orig.href = cur.full || cur.thumb;
      if (setBtn) setBtn.style.display = (_mvLbState.libMovieId && cur.kind === "poster") ? "inline-flex" : "none";
    }
    function openMvImgLightbox(items, idx = 0, libMovieId = null) {
      if (!Array.isArray(items) || !items.length) return;
      _mvLbState.items = items;
      _mvLbState.idx = Math.max(0, Math.min(idx, items.length - 1));
      _mvLbState.libMovieId = libMovieId;
      const lb = document.getElementById("mvImgLightbox");
      if (lb) { lb.classList.add("open"); lb.style.display = "flex"; }
      renderMvImgLightbox();
    }
    function closeMvImgLightbox() {
      const lb = document.getElementById("mvImgLightbox");
      if (lb) { lb.classList.remove("open"); lb.style.display = "none"; }
    }
    document.getElementById("mvImgLightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "mvImgLightbox" || e.target.classList.contains("mv-img-lb-stage")) closeMvImgLightbox();
    });
    document.getElementById("mvLbCloseBtn")?.addEventListener("click", closeMvImgLightbox);
    document.getElementById("mvLbPrevBtn")?.addEventListener("click", () => {
      if (!_mvLbState.items.length) return;
      _mvLbState.idx = (_mvLbState.idx - 1 + _mvLbState.items.length) % _mvLbState.items.length;
      renderMvImgLightbox();
    });
    document.getElementById("mvLbNextBtn")?.addEventListener("click", () => {
      if (!_mvLbState.items.length) return;
      _mvLbState.idx = (_mvLbState.idx + 1) % _mvLbState.items.length;
      renderMvImgLightbox();
    });
    document.getElementById("mvLbSetPosterBtn")?.addEventListener("click", () => {
      const cur = _mvLbState.items[_mvLbState.idx];
      const mv = _mvState.movies.find((m) => m.id === _mvLbState.libMovieId);
      if (cur && mv) {
        mv.poster = cur.w500 || cur.thumb || cur.full;
        mv.updatedAt = Date.now();
        saveMoviesStore();
        renderMoviesLibrary();
        showToast("تم اعتماد الصورة كبوستر للفيلم");
      }
    });
    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("mvImgLightbox");
      if (!lb || lb.style.display === "none") return;
      if (e.key === "ArrowLeft") document.getElementById("mvLbNextBtn")?.click();
      else if (e.key === "ArrowRight") document.getElementById("mvLbPrevBtn")?.click();
    });
    document.getElementById("mvExploreLang")?.addEventListener("change", (e) => {
      _mvState.exploreLang = e.target.value;
      _mvState.exploreQuery = "";
      loadMoviesExplore(false, false);
    });

  
    /* === v1.20.0: Filters, Person Clear, Share Card & Unified Top Search === */
    document.getElementById("mvRuntimeFilter")?.addEventListener("change", (e) => {
      _mvState.runtimeFilter = e.target.value;
      saveMvPrefs();
      renderMoviesLibrary();
    });
    document.getElementById("mvListFilter")?.addEventListener("change", (e) => {
      _mvState.listFilter = e.target.value;
      saveMvPrefs();
      renderMoviesLibrary();
    });
    document.getElementById("mvExploreMinRating")?.addEventListener("change", (e) => {
      _mvState.minRating = e.target.value;
      saveMvPrefs();
      loadMoviesExplore(false, false);
    });
    document.getElementById("mvDataLangSelect")?.addEventListener("change", (e) => {
      _mvState.dataLang = e.target.value;
      saveMvPrefs();
      loadMoviesExplore(true, false);
    });
    document.addEventListener("change", (e) => {
      const sel = e.target.closest("[data-mv-inline-status]");
      if (!sel) return;
      const m = _mvState.movies.find((x) => x.id === sel.dataset.mvInlineStatus);
      if (m) {
        if (sel.value === "completed" && m.status !== "completed" && typeof shOpenQuickCompleteMovie === "function") { shOpenQuickCompleteMovie(m); return; }
        m.status = sel.value;
        if (m.status === "completed" && !m.watchedDate) m.watchedDate = new Date().toISOString().slice(0, 10);
        m.updatedAt = Date.now();
        saveMoviesStore();
        renderMoviesLibrary();
        if (typeof updateNotifBell === "function") updateNotifBell();
        showToast("تم تحديث حالة الفيلم");
      }
    });
    document.getElementById("mvRefreshMetaBtn")?.addEventListener("click", async () => {
      const key = typeof getTmdbKey === "function" ? getTmdbKey() : "";
      if (!key) { showToast("أضف مفتاح TMDB في الإعدادات أولا"); return; }
      const targets = _mvState.movies.filter((m) => m.tmdbId && (!m.backdrop || !m.releaseDate || !m.runtime)).slice(0, 15);
      if (!targets.length) { showToast("بيانات جميع أفلامك مكتملة"); return; }
      showToast(`جاري تحديث بيانات ${targets.length} فيلم...`);
      let updated = 0;
      for (const m of targets) {
        try {
          const r = await fetchWithTimeout(`https://api.themoviedb.org/3/movie/${encodeURIComponent(m.tmdbId)}?api_key=${encodeURIComponent(key)}&language=${encodeURIComponent(_mvState.dataLang || "en-US")}`);
          if (r.ok) {
            const d = await r.json();
            if (!m.backdrop && d.backdrop_path) m.backdrop = `https://image.tmdb.org/t/p/w780${d.backdrop_path}`;
            if (!m.releaseDate && d.release_date) m.releaseDate = d.release_date;
            if (!m.runtime && d.runtime) m.runtime = String(d.runtime);
            if (!m.overview && d.overview) m.overview = d.overview;
            m.updatedAt = Date.now();
            updated++;
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }
      saveMoviesStore();
      renderMoviesLibrary();
      if (typeof updateNotifBell === "function") updateNotifBell();
      showToast(`تم تحديث بيانات ${updated} فيلم`);
    });
    document.addEventListener("click", (e) => {
      if (e.target.closest("#mvClearPersonBtn")) {
        _mvState.personId = ""; _mvState.personName = "";
        loadMoviesExplore(false, false);
      }
    });
    function downloadMovieShareCard(info, libMovie) {
      try {
        const W = 1080, H = 1350;
        const c = document.createElement("canvas");
        c.width = W; c.height = H;
        const ctx = c.getContext("2d");
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, "#121526"); g.addColorStop(0.55, "#1f2542"); g.addColorStop(1, "#0d0f1a");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = "rgba(145,168,255,0.35)"; ctx.lineWidth = 4;
        ctx.strokeRect(48, 48, W - 96, H - 96);
        ctx.direction = "rtl"; ctx.textAlign = "center";
        ctx.fillStyle = "#91a8ff"; ctx.font = "bold 36px system-ui, sans-serif";
        ctx.fillText("بطاقة فيلم • شاشتي", W / 2, 140);
        ctx.fillStyle = "#ffffff"; ctx.font = "bold 64px system-ui, sans-serif";
        const t = String(info.title || "").slice(0, 34);
        ctx.fillText(t, W / 2, 420);
        if (info.tagline) {
          ctx.fillStyle = "rgba(255,255,255,0.72)"; ctx.font = "italic 32px system-ui, sans-serif";
          ctx.fillText(String(info.tagline).slice(0, 58), W / 2, 495);
        }
        const meta = [info.year, info.runtime ? info.runtime + " دقيقة" : "", info.genre].filter(Boolean).join("  •  ");
        ctx.fillStyle = "#c9d4ff"; ctx.font = "36px system-ui, sans-serif";
        ctx.fillText(meta, W / 2, 600);
        const rVal = (libMovie && Number(libMovie.myRating) > 0) ? `تقييمي: ★ ${libMovie.myRating} / 10` : (Number(info.rating) > 0 ? `تقييم TMDB: ★ ${Number(info.rating).toFixed(1)}` : "");
        if (rVal) {
          ctx.fillStyle = "#f5c518"; ctx.font = "bold 52px system-ui, sans-serif";
          ctx.fillText(rVal, W / 2, 730);
        }
        if (info.director) {
          ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.font = "34px system-ui, sans-serif";
          ctx.fillText(`المخرج: ${info.director}`, W / 2, 840);
        }
        if (libMovie && libMovie.status) {
          ctx.fillStyle = "#91a8ff"; ctx.font = "bold 34px system-ui, sans-serif";
          ctx.fillText(`الحالة: ${mvStatusLabel(libMovie.status)}`, W / 2, 920);
        }
        ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.font = "28px system-ui, sans-serif";
        ctx.fillText(`شاشتي • الإصدار v${APP_VERSION}`, W / 2, H - 92);
        const noteSrc = String((libMovie && libMovie.overview) || info.overview || "").trim().slice(0, 110);
        if (noteSrc) {
          ctx.fillStyle = "rgba(255,255,255,0.72)"; ctx.font = "28px system-ui, sans-serif";
          ctx.fillText(noteSrc + (noteSrc.length >= 110 ? "..." : ""), W / 2, 1030);
        }
        const finalize = () => {
          const a = document.createElement("a");
          a.download = `shashati-movie-${(info.title || "card").replace(/[^a-zA-Z0-9؀-ۿ]+/g, "-").slice(0, 32)}.png`;
          a.href = c.toDataURL("image/png");
          a.click();
          showToast("تم تنزيل بطاقة الفيلم بنجاح");
        };
        if (info.poster) {
          const im = new Image();
          im.crossOrigin = "anonymous";
          im.onload = () => {
            try { ctx.drawImage(im, W / 2 - 90, 175, 180, 270); } catch (ie) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", ie); }
            finalize();
          };
          im.onerror = finalize;
          im.src = info.poster;
        } else {
          finalize();
        }
      } catch (e) { showToast("تعذر إنشاء بطاقة المشاركة"); }
    }


  
    /* === Universal Lightbox Support across Upcoming, Discover, Library & Movies === */
    document.addEventListener("click", (e) => {
      if (e.target.closest("#imageLightbox, #mvImgLightbox, button, a, input, select")) return;
      const img = e.target.closest("img");
      if (!img) return;
      const rawSrc = img.currentSrc || img.getAttribute("src") || "";
      if (!rawSrc || rawSrc.startsWith("data:image/svg")) return;
      // Already handled by explicit data-lb-idx or data-lightbox-src or movie gallery
      if (img.closest("[data-lb-idx], [data-lightbox-src], [data-mv-gal-idx], #mvDetailMainPoster")) return;
      const isUpcomingImg = false; // Keep card click opening show details in Upcoming Releases
      const isDiscoverDetailImg = Boolean(img.closest("#discoverDetailModal, .dd-hero, .d-detail-hero, .d-spot-poster"));
      const isMoviesSpotImg = Boolean(img.closest(".mv-spot-poster"));
      const isSeriesDetailPoster = Boolean(img.closest(".detail-hero-poster, .detail-cover, .modal-cover, .series-detail-poster, .hero-cover"));
      if (!isUpcomingImg && !isDiscoverDetailImg && !isMoviesSpotImg && !isSeriesDetailPoster) return;
      e.preventDefault();
      e.stopPropagation();
      const cap = img.getAttribute("alt") || img.getAttribute("title") || "";
      const hi = typeof upgradeImgHiRes === "function" ? upgradeImgHiRes(rawSrc) : rawSrc;
      if (isMoviesSpotImg && typeof openMvImgLightbox === "function") {
        openMvImgLightbox([{ kind: "poster", thumb: rawSrc, full: hi, w500: rawSrc }], 0, null);
      } else if (typeof openLightbox === "function") {
        openLightbox(hi, cap);
      }
    }, true);

  
    /* === Auto Update Detector & One-Click Reload Banner === */
    (function initAutoUpdateDetector() {
      if (typeof window === "undefined" || !/^https?:/.test(location.protocol)) return;
      const banner = document.getElementById("shUpdateBanner");
      const textEl = document.getElementById("shUpdateText");
      const nowBtn = document.getElementById("shUpdateNowBtn");
      const dismissBtn = document.getElementById("shUpdateDismissBtn");
      if (!banner || !nowBtn) return;

      let waitingWorker = null;
      let updateShown = false;
      let dismissed = false;
      let lastCheckAt = 0;
      let initialSwSig = null;
      let initialIdxSig = null;
      let reloading = false;

      function simpleHash(str) {
        let h = 5381;
        for (let i = 0; i < str.length; i++) h = ((h << 5) + h) ^ str.charCodeAt(i);
        return (h >>> 0).toString(36) + ":" + str.length;
      }

      function showUpdateBanner(msg) {
        if (dismissed) return;
        if (msg && textEl) textEl.textContent = msg;
        banner.classList.add("open");
        updateShown = true;
      }

      async function applyUpdateAndReload() {
        if (reloading) return;
        reloading = true;
        nowBtn.disabled = true;
        nowBtn.textContent = "جاري التحديث...";
        try {
          if (waitingWorker) {
            waitingWorker.postMessage({ type: "SKIP_WAITING" });
          } else if (navigator.serviceWorker) {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg && reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("swSkipWaiting", e); }
        setTimeout(() => {
          if (reloading) {
            reloading = false;
            location.reload();
          }
        }, 1500);
      }

      nowBtn.addEventListener("click", applyUpdateAndReload);
      dismissBtn?.addEventListener("click", () => {
        dismissed = true;
        banner.classList.remove("open");
      });

      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          if (reloading) {
            reloading = false;
            location.reload();
          }
        });
        navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((reg) => {
          let _lastSwUpdatePing = 0;
          const _pingSwUpdate = () => {
            const now = Date.now();
            if (now - _lastSwUpdatePing < 120000) return;
            _lastSwUpdatePing = now;
            reg.update().catch(() => {});
          };
          _pingSwUpdate();
          document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") _pingSwUpdate();
          });
          window.addEventListener("focus", _pingSwUpdate);
          if (reg.waiting && navigator.serviceWorker.controller) {
            waitingWorker = reg.waiting;
            showUpdateBanner("يتوفر تحديث جديد لشاشتي");
          }
          reg.addEventListener("updatefound", () => {
            const nw = reg.installing;
            if (!nw) return;
            nw.addEventListener("statechange", () => {
              if (nw.state === "installed" && navigator.serviceWorker.controller) {
                waitingWorker = nw;
                showUpdateBanner("يتوفر تحديث جديد لشاشتي");
              }
            });
          });
        }).catch(() => {});
      }

      async function checkRemoteSignature(isInitial = false) {
        const now = Date.now();
        if (!isInitial && now - lastCheckAt < 25000) return;
        lastCheckAt = now;
        try {
          if ("serviceWorker" in navigator) {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg) reg.update().catch(() => {});
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("gist", e); }
        try {
          const rSw = await fetchWithTimeout("./sw.js?t=" + now, 10000, null, { cache: "no-store" });
          if (rSw.ok) {
            const swTxt = await rSw.text();
            const m = swTxt.match(/CACHE_NAME\s*=\s*["']([^"']+)["']/);
            const sig = (m ? m[1] : "") + "|" + simpleHash(swTxt);
            if (isInitial || initialSwSig === null) initialSwSig = sig;
            else if (sig !== initialSwSig) {
              const verMatch = m && m[1] ? m[1].replace(/^shashati-/, "") : "";
              showUpdateBanner(verMatch ? `يتوفر تحديث جديد (${verMatch})` : "يتوفر تحديث جديد لشاشتي");
              return;
            }
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
        try {
          const rIdx = await fetchWithTimeout("./index.html?t=" + now, 10000, null, { cache: "no-store" });
          if (rIdx.ok) {
            const idxTxt = await rIdx.text();
            const sig = simpleHash(idxTxt);
            if (isInitial || initialIdxSig === null) initialIdxSig = sig;
            else if (sig !== initialIdxSig) {
              showUpdateBanner("يتوفر تحديث جديد للموقع");
            }
          }
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      }

      setTimeout(() => checkRemoteSignature(true), 2500);
      setInterval(() => {
        if (!updateShown && document.visibilityState === "visible") checkRemoteSignature(false);
      }, 5 * 60 * 1000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && !updateShown) checkRemoteSignature(false);
      });
      window.addEventListener("focus", () => {
        if (!updateShown) checkRemoteSignature(false);
      });
    })();

  
    /* === v1.21.0: Movie Insights, Custom Lists Manager, Batch Edit, Standalone Export/Import & Upcoming Radar Strip === */
    function renderMoviesInsights() {
      const host = document.getElementById("mvInsightsHost");
      if (!host) return;
      const all = _mvState.movies;
      if (!all.length) { host.innerHTML = ""; return; }

      // 1. Personal Rating distribution
      const rated = all.filter((m) => Number(m.myRating || 0) > 0);
      const rBands = [
        ["8.5–10", rated.filter((m) => Number(m.myRating) >= 8.5).length],
        ["7–8", rated.filter((m) => Number(m.myRating) >= 7 && Number(m.myRating) < 8.5).length],
        ["5–6.5", rated.filter((m) => Number(m.myRating) >= 5 && Number(m.myRating) < 7).length],
        ["< 5", rated.filter((m) => Number(m.myRating) < 5).length]
      ];
      const maxR = Math.max(1, ...rBands.map((x) => x[1]));

      // 2. Top release years
      const yMap = {};
      all.forEach((m) => { const y = String(m.year || "").trim(); if (y) yMap[y] = (yMap[y] || 0) + 1; });
      const topYears = Object.entries(yMap).sort((a, b) => b[1] - a[1]).slice(0, 5);
      const maxY = Math.max(1, ...topYears.map((x) => x[1]));

      // 3. Status stacked bar
      const st = {
        completed: all.filter((m) => m.status === "completed").length,
        watching: all.filter((m) => m.status === "watching").length,
        planned: all.filter((m) => m.status === "planned").length,
        dropped: all.filter((m) => m.status === "dropped").length
      };
      const pct = (n) => ((n / all.length) * 100).toFixed(1) + "%";

      host.innerHTML = `<div class="mv-insights-grid">
        <div class="mv-insight-card">
          <h4>توزيع تقييماتك الشخصية (${rated.length})</h4>
          ${rBands.map(([l, c]) => `<div class="mv-bar-row"><span class="lbl">${l}</span><div class="mv-bar-track"><div class="mv-bar-fill" style="width:${(c / maxR) * 100}%;"></div></div><span class="mv-bar-cnt">${c}</span></div>`).join("")}
        </div>
        <div class="mv-insight-card">
          <h4>أكثر السنوات في مكتبتك</h4>
          ${topYears.length ? topYears.map(([y, c]) => `<div class="mv-bar-row"><span class="lbl">${esc(y)}</span><div class="mv-bar-track"><div class="mv-bar-fill" style="width:${(c / maxY) * 100}%; background:#60a5fa;"></div></div><span class="mv-bar-cnt">${c}</span></div>`).join("") : `<div style="font-size:0.78rem;color:var(--text-muted);">أضف سنوات الإصدار لإظهار الرسم.</div>`}
        </div>
        <div class="mv-insight-card">
          <h4>توزيع حالات مكتبة الأفلام</h4>
          <div class="mv-stack-bar">
            ${st.completed ? `<div style="width:${pct(st.completed)};background:#4ade80;" title="مكتمل: ${st.completed}"></div>` : ""}
            ${st.watching ? `<div style="width:${pct(st.watching)};background:#60a5fa;" title="أشاهده: ${st.watching}"></div>` : ""}
            ${st.planned ? `<div style="width:${pct(st.planned)};background:#facc15;" title="انتظار: ${st.planned}"></div>` : ""}
            ${st.dropped ? `<div style="width:${pct(st.dropped)};background:#fb7185;" title="متوقف: ${st.dropped}"></div>` : ""}
          </div>
          <div class="mv-stack-legend">
            <span>● مكتمل: ${st.completed}</span>
            <span>● أشاهده: ${st.watching}</span>
            <span>● انتظار: ${st.planned}</span>
            <span>● متوقف: ${st.dropped}</span>
          </div>
        </div>
      </div>`;
    }

    function renderUpcomingMoviesIntoRadar() {
      const host = document.getElementById("upMoviesHost");
      if (!host) return;
      const today = new Date().toISOString().slice(0, 10);
      const nowMs = new Date(today + "T00:00:00").getTime();
      const up = _mvState.movies
        .filter((m) => m && m.status !== "completed" && m.releaseDate && m.releaseDate >= today)
        .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate))
        .slice(0, 10);
      if (!up.length) { host.style.display = "none"; host.innerHTML = ""; return; }
      host.style.display = "block";
      host.innerHTML = `<h4>الأفلام المنتظرة من مكتبتك (${up.length})</h4><div class="mv-up-track">${up.map((m) => {
        const days = Math.max(0, Math.ceil((new Date(m.releaseDate + "T00:00:00").getTime() - nowMs) / 86400000));
        return `<div class="mv-up-card" data-up-mv-open="${esc(m.id)}">
          ${m.poster ? `<img loading="lazy" decoding="async" src="${esc(m.poster)}" alt="${esc(m.title)}" referrerpolicy="no-referrer" data-sh-img-err="hide" />` : ""}
          <div style="min-width:0;">
            <div style="font-size:0.84rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" dir="auto">${esc(m.title)}</div>
            <div style="font-size:0.74rem;color:var(--text-muted);">${esc(m.releaseDate)}</div>
            <div class="mv-up-days">${days === 0 ? "يصدر اليوم" : `متبقي ${days} يوم`}</div>
          </div>
        </div>`;
      }).join("")}</div>`;
    }

    function syncMvBatchBar() {
      const bar = document.getElementById("mvBatchBar");
      const cnt = document.getElementById("mvBatchCount");
      const btn = document.getElementById("mvBatchToggleBtn");
      if (btn) btn.classList.toggle("btn-primary", Boolean(_mvState.batchMode));
      if (!bar) return;
      if (!_mvState.batchMode) { bar.style.display = "none"; return; }
      bar.style.display = "flex";
      if (cnt) cnt.textContent = `${_mvState.selectedIds.size} محدد`;
    }

    function renderMvListsModal() {
      const body = document.getElementById("mvListsBody");
      if (!body) return;
      const counts = {};
      _mvState.movies.forEach((m) => {
        const l = String(m.customList || "").trim();
        if (l) counts[l] = (counts[l] || 0) + 1;
      });
      const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      if (!entries.length) {
        body.innerHTML = `<div class="mv-empty" style="padding:18px;">لا توجد قوائم مخصصة حاليا. يمكنك إنشاء قائمة عبر حقل «القائمة المخصصة» داخل أي فيلم أو عبر التحديد المتعدد.</div>`;
        return;
      }
      body.innerHTML = entries.map(([name, c]) => `<div class="mv-list-mgr-row">
        <input type="text" class="mv-search" aria-label="إدخال تقييم أو مدة الفيلم" data-mv-lm-input="${esc(name)}" value="${esc(name)}" />
        <span style="font-size:0.78rem;color:var(--text-muted);white-space:nowrap;">${c} فيلم</span>
        <button type="button" class="btn btn-sm btn-primary" data-mv-lm-rename="${esc(name)}">إعادة تسمية</button>
        <button type="button" class="btn btn-sm mv-inline-del" data-mv-lm-remove="${esc(name)}">حذف القائمة</button>
      </div>`).join("");
    }

    document.getElementById("mvBatchToggleBtn")?.addEventListener("click", () => {
      _mvState.batchMode = !_mvState.batchMode;
      if (!_mvState.batchMode) _mvState.selectedIds.clear();
      syncMvBatchBar();
      renderMoviesLibrary();
      if (_mvState.batchMode) showToast("اضغط على البطاقات لتحديدها");
    });
    document.getElementById("mvBatchCancelBtn")?.addEventListener("click", () => {
      _mvState.batchMode = false;
      _mvState.selectedIds.clear();
      syncMvBatchBar();
      renderMoviesLibrary();
    });
    document.getElementById("mvBatchStatus")?.addEventListener("change", (e) => {
      const val = e.target.value;
      if (!val || !_mvState.selectedIds.size) { e.target.value = ""; return; }
      const today = new Date().toISOString().slice(0, 10);
      _mvState.movies.forEach((m) => {
        if (_mvState.selectedIds.has(String(m.id))) {
          m.status = val;
          if (val === "completed" && !m.watchedDate) m.watchedDate = today;
          m.updatedAt = Date.now();
        }
      });
      e.target.value = "";
      saveMoviesStore();
      renderMoviesLibrary();
      if (typeof updateNotifBell === "function") updateNotifBell();
      showToast("تم تحديث حالة الأفلام المحددة");
    });
    document.getElementById("mvBatchMoveListBtn")?.addEventListener("click", () => {
      const listName = (document.getElementById("mvBatchListInput")?.value || "").trim();
      if (!listName || !_mvState.selectedIds.size) { showToast("اختر أفلاما واكتب اسم القائمة أولا"); return; }
      _mvState.movies.forEach((m) => {
        if (_mvState.selectedIds.has(String(m.id))) {
          m.customList = listName;
          m.updatedAt = Date.now();
        }
      });
      saveMoviesStore();
      renderMoviesLibrary();
      showToast(`نُقلت الأفلام المحددة إلى «${listName}»`);
    });
    document.getElementById("mvBatchDeleteBtn")?.addEventListener("click", () => {
      if (!_mvState.selectedIds.size) return;
      const n = _mvState.selectedIds.size;
      _mvState.selectedIds.forEach((id) => markMvDeleted(id));
      _mvState.movies = _mvState.movies.filter((m) => !_mvState.selectedIds.has(String(m.id)));
      _mvState.selectedIds.clear();
      _mvState.batchMode = false;
      saveMoviesStore();
      syncMvBatchBar();
      renderMoviesLibrary();
      if (typeof updateNotifBell === "function") updateNotifBell();
      showToast(`تم حذف ${n} فيلم`);
    });

    document.getElementById("mvManageListsBtn")?.addEventListener("click", () => {
      renderMvListsModal();
      openModal("mvListsModal");
    });
    document.getElementById("mvListsBody")?.addEventListener("click", (e) => {
      const ren = e.target.closest("[data-mv-lm-rename]");
      if (ren) {
        const oldName = ren.dataset.mvLmRename;
        const row = ren.closest(".mv-list-mgr-row");
        const newName = (row?.querySelector("[data-mv-lm-input]")?.value || "").trim();
        if (!newName || newName === oldName) return;
        _mvState.movies.forEach((m) => {
          if (String(m.customList || "").trim() === oldName) {
            m.customList = newName; m.updatedAt = Date.now();
          }
        });
        if (_mvState.listFilter === oldName) _mvState.listFilter = newName;
        saveMoviesStore();
        renderMvListsModal();
        renderMoviesLibrary();
        showToast("تمت إعادة تسمية القائمة");
        return;
      }
      const rem = e.target.closest("[data-mv-lm-remove]");
      if (rem) {
        const oldName = rem.dataset.mvLmRemove;
        _mvState.movies.forEach((m) => {
          if (String(m.customList || "").trim() === oldName) {
            m.customList = ""; m.updatedAt = Date.now();
          }
        });
        if (_mvState.listFilter === oldName) _mvState.listFilter = "all";
        saveMoviesStore();
        renderMvListsModal();
        renderMoviesLibrary();
        showToast("تم حذف القائمة (مع بقاء الأفلام في مكتبتك)");
      }
    });

    // Standalone Movies Export (CSV & JSON) + Import JSON
    document.getElementById("mvExportCsvBtn")?.addEventListener("click", () => {
      if (!_mvState.movies.length) { showToast("قائمة أفلامك فارغة"); return; }
      const headers = ["Title","OriginalTitle","Year","Runtime","Status","MyRating","TMDBRating","Director","CustomList","ReleaseDate","WatchedDate","RewatchCount","IMDb"];
      const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const rows = _mvState.movies.map((m) => [m.title, m.originalTitle, m.year, m.runtime, m.status, m.myRating, m.rating, m.director, m.customList, m.releaseDate, m.watchedDate, m.rewatchCount || 0, m.imdbId].map(q).join(","));
      const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
      a.download = `shashati-movies-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      showToast("تم تصدير الأفلام بصيغة CSV");
    });
    document.getElementById("mvExportJsonBtn")?.addEventListener("click", () => {
      if (!_mvState.movies.length) { showToast("قائمة أفلامك فارغة"); return; }
      const payload = JSON.stringify({ app: "Shashati Movies", exportedAt: new Date().toISOString(), movies: _mvState.movies }, null, 2);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
      a.download = `shashati-movies-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      showToast("تم تصدير الأفلام بصيغة JSON");
    });
    document.getElementById("mvImportJsonBtn")?.addEventListener("click", () => {
      document.getElementById("mvImportFileInput")?.click();
    });
    document.getElementById("mvImportFileInput")?.addEventListener("change", (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.movies) ? parsed.movies : []);
          if (!arr.length) { showToast("الملف لا يحتوي أفلاما صالحة"); return; }
          const map = new Map(_mvState.movies.map((m) => [String(m.id || m.tmdbId || m.title), m]));
          let added = 0;
          arr.forEach((m) => {
            if (!m || !m.title) return;
            const id = m.id || ("mv_" + Date.now() + "_" + added);
            const k = String(id || m.tmdbId || m.title);
            clearMvDeleted(id);
            map.set(k, { ...m, id, updatedAt: Number(m.updatedAt || Date.now()) });
            added++;
          });
          _mvState.movies = Array.from(map.values());
          saveMoviesStore();
          renderMoviesLibrary();
          if (typeof updateNotifBell === "function") updateNotifBell();
          showToast(`تم استيراد ${added} فيلم`);
        } catch (err) { showToast("تعذر قراءة ملف JSON"); }
        e.target.value = "";
      };
      reader.readAsText(f);
    });

    // Click upcoming movie card inside top Upcoming tab
    document.addEventListener("click", (e) => {
      const u = e.target.closest("[data-up-mv-open]");
      if (!u) return;
      const m = _mvState.movies.find((x) => String(x.id) === String(u.dataset.upMvOpen));
      if (m) {
        syncTopbarSegmented("movies");
        switchMoviesTab("library");
        openExploreMovieDetail({
          uid: m.id, keyId: String(m.tmdbId || m.title), isTmdb: Boolean(m.tmdbId), tmdbId: m.tmdbId || "",
          title: m.title, originalTitle: m.originalTitle || "", year: m.year || "", releaseDate: m.releaseDate || "",
          runtime: m.runtime || "", director: m.director || "", rating: Number(m.rating || m.myRating || 0),
          poster: m.poster || "", backdrop: m.backdrop || "", imdb: m.imdbId || "", overview: m.overview || ""
        });
      }
    });
    document.getElementById("navUpcomingBtn")?.addEventListener("click", () => {
      setTimeout(() => { if (typeof renderUpcomingMoviesIntoRadar === "function") renderUpcomingMoviesIntoRadar(); }, 60);
    });
    setTimeout(() => { if (typeof renderUpcomingMoviesIntoRadar === "function") renderUpcomingMoviesIntoRadar(); }, 400);

  
    /* === v1.22.0: Unified Stats, Unified Wrapped PNG, IMDb/Letterboxd CSV Import & Shortcuts 1-4 === */
    function computeUnifiedStats() {
      const series = (typeof state !== "undefined" && Array.isArray(state.series)) ? state.series : [];
      const movies = (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) ? _mvState.movies : [];
      const sDone = series.filter((s) => s.status === "completed");
      const mDone = movies.filter((m) => m.status === "completed");

      const sEps = series.reduce((sum, s) => sum + Math.max(0, Number(s.episode || 0)), 0);
      const sHours = Math.round((sEps * 42) / 60);
      const mMins = mDone.reduce((sum, m) => sum + Math.max(20, Number(m.runtime || 110)) * (1 + Math.max(0, Number(m.rewatchCount || 0))), 0);
      const mHours = Math.round(mMins / 60);
      const totalHours = sHours + mHours;

      const sRated = series.filter((s) => Number(s.myRating || s.rating || 0) > 0);
      const sAvg = sRated.length ? (sRated.reduce((a, x) => a + Number(x.myRating || x.rating || 0), 0) / sRated.length) : 0;
      const mRated = movies.filter((m) => Number(m.myRating || 0) > 0);
      const mAvg = mRated.length ? (mRated.reduce((a, x) => a + Number(x.myRating || 0), 0) / mRated.length) : 0;

      const topSeries = [...series].sort((a, b) => Number(b.myRating || b.rating || 0) - Number(a.myRating || a.rating || 0))[0] || null;
      const topMovie = [...movies].sort((a, b) => Number(b.myRating || b.rating || 0) - Number(a.myRating || a.rating || 0))[0] || null;

      const dirMap = {};
      mDone.forEach((m) => { const d = String(m.director || "").trim(); if (d) dirMap[d] = (dirMap[d] || 0) + 1; });
      const topDir = Object.entries(dirMap).sort((a, b) => b[1] - a[1])[0]?.[0] || "";

      let streak = 0;
      try { const sk = JSON.parse(localStorage.getItem("shashati_streak_v1") || "{}") || {}; streak = Number(sk.count || 0); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }
      const annualGoal = Number((typeof prefs !== "undefined" && prefs.annualGoal) || 24);
      const goalPct = Math.min(100, Math.round(((sDone.length + mDone.length) / Math.max(1, annualGoal)) * 100));

      return { series, movies, sDone, mDone, sEps, sHours, mHours, totalHours, sAvg, mAvg, topSeries, topMovie, topDir, streak, annualGoal, goalPct };
    }

    function renderUnifiedStatsModal() {
      const body = document.getElementById("unifiedStatsBody");
      if (!body) return;
      const st = computeUnifiedStats();
      const sPct = st.totalHours ? Math.round((st.sHours / st.totalHours) * 100) : 50;
      const mPct = 100 - sPct;
      body.innerHTML = `
        <div class="us-kpi-grid">
          <div class="us-kpi"><span class="us-kpi-val">${st.series.length + st.movies.length}</span><span class="us-kpi-lbl">إجمالي الأعمال</span></div>
          <div class="us-kpi"><span class="us-kpi-val">${st.totalHours} س</span><span class="us-kpi-lbl">مجموع ساعات المشاهدة</span></div>
          <div class="us-kpi"><span class="us-kpi-val">${st.sDone.length} / ${st.mDone.length}</span><span class="us-kpi-lbl">مكتمل (مسلسلات / أفلام)</span></div>
          <div class="us-kpi"><span class="us-kpi-val">${st.sAvg ? st.sAvg.toFixed(1) : "—"}</span><span class="us-kpi-lbl">متوسط تقييم المسلسلات</span></div>
          <div class="us-kpi"><span class="us-kpi-val">${st.mAvg ? st.mAvg.toFixed(1) : "—"}</span><span class="us-kpi-lbl">متوسط تقييم الأفلام</span></div>
          <div class="us-kpi"><span class="us-kpi-val">${st.streak} يوم</span><span class="us-kpi-lbl">سلسلة المشاهدة</span></div>
        </div>
        <div class="mv-insight-card" style="margin-bottom:12px;">
          <h4>توزيع ساعات المشاهدة: المسلسلات (${st.sHours} س • ${sPct}%) مقابل الأفلام (${st.mHours} س • ${mPct}%)</h4>
          <div class="us-compare-bar">
            <div style="width:${sPct}%;background:#91a8ff;" title="مسلسلات: ${st.sHours} س"></div>
            <div style="width:${mPct}%;background:#4ade80;" title="أفلام: ${st.mHours} س"></div>
          </div>
          <div class="mv-stack-legend">
            <span>● المسلسلات (${st.sEps} حلقة تقديرا)</span>
            <span>● الأفلام (${st.mDone.length} فيلم مكتمل مع مرات الإعادة)</span>
          </div>
        </div>
        <div class="mv-insights-grid">
          <div class="mv-insight-card"><h4>أبرز مسلسل</h4><div style="font-weight:700;" dir="auto">${st.topSeries ? esc(st.topSeries.title) : "—"}</div></div>
          <div class="mv-insight-card"><h4>أبرز فيلم</h4><div style="font-weight:700;" dir="auto">${st.topMovie ? esc(st.topMovie.title) : "—"}</div></div>
          <div class="mv-insight-card"><h4>التقدم نحو الهدف السنوي (${st.goalPct}%)</h4><div class="mv-bar-track" style="height:10px;"><div class="mv-bar-fill" style="width:${st.goalPct}%;background:#facc15;"></div></div><div style="font-size:0.76rem;color:var(--text-muted);margin-top:5px;">${st.sDone.length + st.mDone.length} من ${st.annualGoal} عملا مكتملا</div></div>
        </div>
        ${st.topDir ? `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:6px;">أكثر مخرج مشاهدة في مكتبة أفلامك: <strong style="color:var(--text);">${esc(st.topDir)}</strong></div>` : ""}
        <div class="us-actions">
          <button type="button" class="btn btn-primary btn-sm" id="usDownloadWrappedBtn">تنزيل بطاقة الملخص الشاملة (PNG)</button>
        </div>`;
      document.getElementById("usDownloadWrappedBtn")?.addEventListener("click", downloadUnifiedWrappedPng);
    }

    function downloadUnifiedWrappedPng() {
      try {
        const st = computeUnifiedStats();
        const yr = new Date().getFullYear();
        const W = 1080, H = 1350;
        const c = document.createElement("canvas");
        c.width = W; c.height = H;
        const ctx = c.getContext("2d");
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, "#0f1224"); g.addColorStop(0.5, "#1b2447"); g.addColorStop(1, "#0b1322");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = "rgba(145,168,255,0.4)"; ctx.lineWidth = 5;
        ctx.strokeRect(46, 46, W - 92, H - 92);
        ctx.direction = "rtl"; ctx.textAlign = "center";

        ctx.fillStyle = "#91a8ff"; ctx.font = "bold 40px system-ui, sans-serif";
        ctx.fillText(`ملخص شاشتي الشامل • ${yr}`, W / 2, 145);
        ctx.fillStyle = "#ffffff"; ctx.font = "bold 116px system-ui, sans-serif";
        ctx.fillText(`${st.totalHours} ساعة`, W / 2, 315);
        ctx.fillStyle = "rgba(255,255,255,0.72)"; ctx.font = "36px system-ui, sans-serif";
        ctx.fillText(`مسلسلات: ${st.sHours} س  •  أفلام: ${st.mHours} س`, W / 2, 385);

        const boxes = [
          ["الأعمال المكتملة", `${st.sDone.length + st.mDone.length}`],
          ["المسلسلات / الأفلام", `${st.series.length} / ${st.movies.length}`],
          ["متوسط تقييم الأفلام", st.mAvg ? st.mAvg.toFixed(1) : "—"],
          ["سلسلة الأيام", `${st.streak} يوم`]
        ];
        boxes.forEach(([l, v], idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const bx = col === 0 ? 570 : 120;
          const by = 460 + row * 190;
          ctx.fillStyle = "rgba(255,255,255,0.06)";
          ctx.fillRect(bx, by, 390, 150);
          ctx.fillStyle = "#91a8ff"; ctx.font = "bold 54px system-ui, sans-serif";
          ctx.fillText(v, bx + 195, by + 76);
          ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.font = "28px system-ui, sans-serif";
          ctx.fillText(l, bx + 195, by + 122);
        });

        ctx.fillStyle = "#ffffff"; ctx.font = "bold 36px system-ui, sans-serif";
        if (st.topSeries) ctx.fillText(`أبرز مسلسل: ${String(st.topSeries.title).slice(0, 32)}`, W / 2, 930);
        if (st.topMovie) ctx.fillText(`أبرز فيلم: ${String(st.topMovie.title).slice(0, 32)}`, W / 2, 1005);
        if (st.topDir) {
          ctx.fillStyle = "#4ade80"; ctx.font = "34px system-ui, sans-serif";
          ctx.fillText(`أكثر مخرج مشاهدة: ${st.topDir}`, W / 2, 1085);
        }
        ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.font = "28px system-ui, sans-serif";
        ctx.fillText(`شاشتي • الإصدار v${APP_VERSION}`, W / 2, H - 90);

        const a = document.createElement("a");
        a.download = `shashati-unified-wrapped-${yr}.png`;
        a.href = c.toDataURL("image/png");
        a.click();
        showToast("تم تنزيل بطاقة الملخص الشاملة");
      } catch (e) { showToast("تعذر إنشاء بطاقة الملخص"); }
    }

    document.getElementById("openUnifiedStatsBtn")?.addEventListener("click", () => {
      renderUnifiedStatsModal();
      openModal("unifiedStatsModal");
    });
    document.getElementById("wrappedUnifiedPngBtn")?.addEventListener("click", downloadUnifiedWrappedPng);

    // IMDb / Letterboxd / Shashati CSV Importer for Movies
    function parseCsvLines(text) {
      const clean = String(text || "").replace(/^﻿/, "");
      const rows = [];
      let row = [], cur = "", inQ = false;
      for (let i = 0; i < clean.length; i++) {
        const ch = clean[i];
        const nxt = clean[i + 1];
        if (inQ) {
          if (ch === '"' && nxt === '"') { cur += '"'; i++; }
          else if (ch === '"') inQ = false;
          else cur += ch;
        } else {
          if (ch === '"') inQ = true;
          else if (ch === ",") { row.push(cur); cur = ""; }
          else if (ch === "\r" && nxt === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; i++; }
          else if (ch === "\n" || ch === "\r") { row.push(cur); rows.push(row); row = []; cur = ""; }
          else cur += ch;
        }
      }
      if (cur.length || row.length) { row.push(cur); rows.push(row); }
      return rows.filter((r) => r.some((cell) => String(cell).trim() !== ""));
    }

    document.getElementById("mvImportCsvBtn")?.addEventListener("click", () => {
      document.getElementById("mvImportCsvInput")?.click();
    });
    document.getElementById("mvImportCsvInput")?.addEventListener("change", (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const rows = parseCsvLines(String(reader.result || ""));
          if (rows.length < 2) { showToast("ملف CSV فارغ أو غير صالح"); return; }
          const headers = rows[0].map((h) => String(h || "").trim().toLowerCase());
          const idx = (names) => headers.findIndex((h) => names.includes(h));
          const iTitle = idx(["title", "name"]);
          if (iTitle === -1) { showToast("لم يُعثر على عمود Title أو Name"); return; }
          const iYear = idx(["year"]);
          const iMyR = idx(["your rating", "myrating", "rating"]);
          const iImdbR = idx(["imdb rating", "tmdbrating"]);
          const iConst = idx(["const", "imdb", "imdbid"]);
          const iRun = idx(["runtime (mins)", "runtime"]);
          const iDir = idx(["directors", "director"]);
          const iWatch = idx(["date rated", "watched date", "watcheddate", "date"]);
          const iList = idx(["customlist", "list", "tags"]);
          const iStatus = idx(["status"]);
          const isLetterboxd = headers.includes("letterboxd uri") || (headers.includes("name") && headers.includes("rating") && !headers.includes("your rating"));

          const byKey = new Map();
          _mvState.movies.forEach((m) => {
            if (m.imdbId) byKey.set(String(m.imdbId).toLowerCase(), m);
            byKey.set(String(m.title || "").toLowerCase() + "|" + String(m.year || ""), m);
          });

          let added = 0;
          rows.slice(1).forEach((r, ri) => {
            const title = String(r[iTitle] || "").trim();
            if (!title) return;
            const year = iYear >= 0 ? String(r[iYear] || "").trim() : "";
            const imdbId = iConst >= 0 ? String(r[iConst] || "").trim() : "";
            const k1 = imdbId ? imdbId.toLowerCase() : "";
            const k2 = title.toLowerCase() + "|" + year;
            if ((k1 && byKey.has(k1)) || byKey.has(k2)) return;

            let myRating = iMyR >= 0 ? String(r[iMyR] || "").trim() : "";
            if (isLetterboxd && myRating && Number(myRating) > 0 && Number(myRating) <= 5) {
              myRating = String(Number(myRating) * 2);
            }
            const watchedDate = iWatch >= 0 ? String(r[iWatch] || "").trim().slice(0, 10) : "";
            const rawStatus = iStatus >= 0 ? String(r[iStatus] || "").trim().toLowerCase() : "";
            const status = ["planned", "watching", "completed", "dropped"].includes(rawStatus)
              ? rawStatus
              : ((myRating || watchedDate) ? "completed" : "planned");
            const id = "mv_" + Date.now() + "_" + ri;
            const obj = {
              id,
              tmdbId: "",
              title,
              originalTitle: "",
              year,
              runtime: iRun >= 0 ? String(r[iRun] || "").trim() : "",
              status,
              myRating,
              rating: iImdbR >= 0 ? String(r[iImdbR] || "").trim() : "",
              imdbId,
              director: iDir >= 0 ? String(r[iDir] || "").trim() : "",
              customList: iList >= 0 ? String(r[iList] || "").trim() : (isLetterboxd ? "Letterboxd" : ""),
              watchedDate,
              rewatchCount: 0,
              releaseDate: "",
              poster: "",
              backdrop: "",
              overview: "",
              createdAt: Date.now(),
              updatedAt: Date.now()
            };
            clearMvDeleted(id);
            _mvState.movies.unshift(obj);
            if (k1) byKey.set(k1, obj);
            byKey.set(k2, obj);
            added++;
          });
          saveMoviesStore();
          renderMoviesLibrary();
          if (typeof updateNotifBell === "function") updateNotifBell();
          showToast(added ? `تم استيراد ${added} فيلم من CSV` : "لم توجد أفلام جديدة للاستيراد");
        } catch (err) { showToast("تعذر قراءة ملف CSV"); }
        e.target.value = "";
      };
      reader.readAsText(f);
    });

    // Unified Keyboard Shortcuts: 1=مكتبتي, 2=الأفلام, 3=المسلسلات, 4=قادمة قريبا
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) return;
      if (document.querySelector(".modal-backdrop.open, #mvImgLightbox.open, #imageLightbox.open")) return;
      if (e.key === "1") { e.preventDefault(); document.getElementById("navLibBtn")?.click(); }
      else if (e.key === "2") { e.preventDefault(); document.getElementById("navMoviesBtn")?.click(); }
      else if (e.key === "3") { e.preventDefault(); document.getElementById("openDiscoverBtn")?.click(); }
      else if (e.key === "4") { e.preventDefault(); document.getElementById("navUpcomingBtn")?.click(); }
    });

  
    /* === v1.23.0: Upcoming Radar Type/Search/Today Controls & Movie Click === */
    document.getElementById("upTypeChips")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-up-type]");
      if (!btn) return;
      _upRadarState.mediaType = btn.dataset.upType || "all";
      renderUpRadar();
    });
    let _upSrchT = null;
    document.getElementById("upSearchInput")?.addEventListener("input", (e) => {
      _upRadarState.search = e.target.value || "";
      if (_upSrchT) clearTimeout(_upSrchT);
      _upSrchT = setTimeout(() => renderUpRadar(), 140);
    });
    document.addEventListener("click", (e) => {
      if (e.target.closest("#upCalTodayBtn")) {
        const now = new Date();
        _upViewExtra.calYear = now.getFullYear();
        _upViewExtra.calMonth = now.getMonth();
        _upViewExtra.calSelectedDate = now.toISOString().slice(0, 10);
        renderUpRadar();
        return;
      }
      const upOpen = e.target.closest("[data-up-open]");
      if (upOpen && typeof _upRadarState !== "undefined") {
        const uid = upOpen.dataset.upOpen;
        if (uid && uid.startsWith("tm_mv_")) {
          const it = _upRadarState.items.find((x) => x.uid === uid);
          if (it && typeof openExploreMovieDetail === "function") {
            e.preventDefault();
            e.stopPropagation();
            openExploreMovieDetail({
              uid: "tm_" + it.tmdbId, keyId: String(it.tmdbId), isTmdb: true, tmdbId: it.tmdbId,
              title: it.title, originalTitle: it.origTitle || "",
              year: it.date ? String(it.date).slice(0, 4) : "", releaseDate: it.date || "",
              rating: it.rating || 0, poster: it.poster ? it.poster.replace("/w342/", "/w500/") : "",
              backdrop: it.backdrop || "", overview: (it.raw && it.raw.overview) || "", sourceLabel: "TMDB"
            });
          }
        }
      }
    }, true);

  
    /* === Mobile Bottom Nav Direct Tabs (Movies & Upcoming) === */
    document.getElementById("mbnMoviesBtn")?.addEventListener("click", () => {
      document.getElementById("navMoviesBtn")?.click();
    });
    document.getElementById("mbnUpcomingBtn")?.addEventListener("click", () => {
      document.getElementById("navUpcomingBtn")?.click();
    });

  
    /* === Round 2 Mobile Polish: Movie Lightbox Swipe, Modal Scroll-Lock & Scroll-to-Top FAB === */
    (function initMobilePolishR2() {
      // 1. Touch swipe navigation inside #mvImgLightbox
      const mvLb = document.getElementById("mvImgLightbox");
      if (mvLb) {
        let sx = 0, sy = 0;
        mvLb.addEventListener("touchstart", (e) => {
          const t = e.touches && e.touches[0];
          if (!t) return;
          sx = t.clientX; sy = t.clientY;
        }, { passive: true });
        mvLb.addEventListener("touchend", (e) => {
          const t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          const dx = t.clientX - sx;
          const dy = t.clientY - sy;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx > 0) document.getElementById("mvLbPrevBtn")?.click();
            else document.getElementById("mvLbNextBtn")?.click();
          }
        }, { passive: true });
      }

      // 2. Clean body scroll-lock whenever a modal or fullscreen lightbox is open
      function syncScrollLock() {
        const hasOpen = Boolean(document.querySelector(".modal-backdrop.open, #imageLightbox.open, #mvImgLightbox.open"));
        document.body.classList.toggle("sh-scroll-lock", hasOpen);
      }
      const mo = new MutationObserver(syncScrollLock);
      document.querySelectorAll(".modal-backdrop, .discover-backdrop, #imageLightbox, #mvImgLightbox").forEach((el) => {
        mo.observe(el, { attributes: true, attributeFilter: ["class"] });
      });
      syncScrollLock();

      // 3. Smart Scroll-to-Top floating button (passive scroll + rAF)
      const fab = document.getElementById("shScrollTopFab");
      if (fab) {
        let ticking = false;
        window.addEventListener("scroll", () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            fab.classList.toggle("show", window.scrollY > 520);
            ticking = false;
          });
        }, { passive: true });
        fab.addEventListener("click", () => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    })();

  
    /* === Round 3 Mobile Polish: #mvImgLightbox Zoom Toggle & Auto-Reset === */
    (function initMvLbZoom() {
      const img = document.getElementById("mvLbImg");
      if (!img) return;
      const resetZoom = () => img.classList.remove("is-zoomed");
      img.addEventListener("click", (e) => {
        e.stopPropagation();
        img.classList.toggle("is-zoomed");
      });
      document.getElementById("mvLbPrevBtn")?.addEventListener("click", resetZoom);
      document.getElementById("mvLbNextBtn")?.addEventListener("click", resetZoom);
      document.getElementById("mvLbCloseBtn")?.addEventListener("click", resetZoom);
      document.getElementById("mvImgLightbox")?.addEventListener("click", (e) => {
        if (e.target.id === "mvImgLightbox" || e.target.classList.contains("mv-img-lb-stage")) resetZoom();
      });
    })();


    /* === Stage 1 Mobile Polish: Collapsible Topbar Search Toggle === */
    (function initMobSearchToggle() {
      const btn = document.getElementById("mobSearchToggleBtn");
      const topbar = document.querySelector("header.topbar");
      const input = document.getElementById("searchInput");
      if (!btn || !topbar || !input) return;
      const setOpen = (open) => {
        topbar.classList.toggle("mob-search-open", open);
        btn.classList.toggle("is-active", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) setTimeout(() => { try { input.focus(); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); } }, 40);
      };
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setOpen(!topbar.classList.contains("mob-search-open"));
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && topbar.classList.contains("mob-search-open")) {
          setOpen(false);
        }
      });
      if (input.value && input.value.trim().length > 0 && window.innerWidth <= 768) {
        setOpen(true);
      }
    })();


    /* === Stage 4 Mobile Polish: Soft Keyboard Detection (Hide Bottom Nav While Typing) === */
    (function initMobKeyboardGuard() {
      const isMobileLike = () => window.innerWidth <= 768;
      const isTextField = (el) => {
        if (!el || !el.tagName) return false;
        const tag = el.tagName.toUpperCase();
        if (tag === "TEXTAREA") return true;
        if (tag === "INPUT") {
          const t = (el.type || "text").toLowerCase();
          return !["checkbox", "radio", "range", "button", "submit", "reset", "color", "file"].includes(t);
        }
        return !!el.isContentEditable;
      };
      const syncKb = () => {
        if (!isMobileLike()) {
          document.body.classList.remove("sh-kb-open");
          return;
        }
        const vv = window.visualViewport;
        const shrunk = vv ? (window.innerHeight - vv.height > 140) : false;
        const focusedText = isTextField(document.activeElement);
        document.body.classList.toggle("sh-kb-open", focusedText && (shrunk || vv == null));
      };
      document.addEventListener("focusin", () => setTimeout(syncKb, 60));
      document.addEventListener("focusout", () => setTimeout(syncKb, 120));
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", syncKb);
      }
      let _kbRzRaf = 0;
      window.addEventListener("resize", () => {
        if (_kbRzRaf) return;
        _kbRzRaf = requestAnimationFrame(() => { _kbRzRaf = 0; syncKb(); });
      }, { passive: true });
    })();


    // Desktop Tab focus trap for topmost open modal
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const openModals = [...document.querySelectorAll(".modal-backdrop.open, .discover-backdrop.open")].filter((m) => m.id !== "pinLockOverlay");
      if (!openModals.length) return;
      openModals.sort((a, b) => (parseInt(getComputedStyle(a).zIndex) || 0) - (parseInt(getComputedStyle(b).zIndex) || 0));
      const top = openModals[openModals.length - 1];
      const fList = [...top.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
      if (!fList.length) return;
      const first = fList[0];
      const last = fList[fList.length - 1];
      if (!top.contains(document.activeElement)) {
        e.preventDefault(); first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });

    /* === Batch 1 Stability & Performance Helpers === */
    (function initBatch1Helpers() {
      let lastQuotaToastAt = 0;
      const notifyStorageError = (msg) => {
        const now = Date.now();
        if (now - lastQuotaToastAt < 8000) return;
        lastQuotaToastAt = now;
        try {
          if (typeof showToast === "function") showToast(msg, "error");
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
      };

      // Safe localStorage wrapper preventing silent data loss on QuotaExceededError
      window.shSafeStorage = {
        get(key, fallback = null) {
          try {
            const val = localStorage.getItem(key);
            return val === null ? fallback : val;
          } catch (e) {
            return fallback;
          }
        },
        set(key, value) {
          try {
            localStorage.setItem(key, value);
            return true;
          } catch (err) {
            const isQuota = err && (err.name === "QuotaExceededError" || err.code === 22 || err.code === 1014);
            if (isQuota) {
              notifyStorageError("مساحة التخزين ممتلئة — يُنصح بتصدير نسخة احتياطية وتنظيف المحذوفات");
            }
            return false;
          }
        },
        remove(key) {
          try { localStorage.removeItem(key); return true; } catch (e) { return false; }
        }
      };

      // Fetch wrapper with AbortController timeout so slow APIs never freeze the UI
      window.shFetchWithTimeout = function shFetchWithTimeout(url, options = {}, timeoutMs = 12000) {
        if (typeof AbortController === "undefined") return fetch(url, options);
        const ctrl = new AbortController();
        const timer = setTimeout(() => { try { ctrl.abort(); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("fetch", e); } }, timeoutMs);
        const merged = Object.assign({}, options, { signal: options.signal || ctrl.signal });
        return fetch(url, merged).finally(() => clearTimeout(timer));
      };

      // On-demand Google Font loader (keeps initial paint lean with Cairo + Inter only)
      const FONT_URLS = {
        "Almarai": "https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&display=swap",
        "Amiri": "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap",
        "IBM Plex Sans Arabic": "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap",
        "Noto Sans Arabic": "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap",
        "Readex Pro": "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;500;600;700&display=swap",
        "Tajawal": "https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap"
      };
      const loadedFonts = new Set(["Cairo", "Inter"]);
      window.shEnsureFont = function shEnsureFont(fontId) {
        if (!fontId || loadedFonts.has(fontId) || !FONT_URLS[fontId]) return;
        loadedFonts.add(fontId);
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = FONT_URLS[fontId];
        link.dataset.shFont = fontId;
        document.head.appendChild(link);
      };

      // Load user's saved font immediately if different from default
      try {
        const rawPrefs = localStorage.getItem(PREFS_KEY);
        if (rawPrefs) {
          const p = JSON.parse(rawPrefs);
          if (p && p.font) window.shEnsureFont(p.font);
        }
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("jsonParse", e); }

      // Load fonts lazily when user clicks a font card or opens Settings modal
      document.addEventListener("click", (e) => {
        const fp = e.target.closest("[data-font-pick]");
        if (fp) {
          const fid = fp.getAttribute("data-font-pick");
          if (fid) window.shEnsureFont(fid);
        }
        if (e.target.closest("#openSettingsBtn")) {
          Object.keys(FONT_URLS).forEach((fid) => window.shEnsureFont(fid));
        }
      }, true);
    })();


    /* === Batch 2: Error Observability & API TTL Cache === */
    (function initBatch2Helpers() {
      const MAX_ERR_LOG = 30;
      const errLog = [];
      window.shLogError = function shLogError(scope, err) {
        const rawMsg = (err && (err.message || String(err))) || "Unknown error";
        const msg = String(rawMsg)
          .replace(/((?:api_key|apikey)=)[^&\s]+/gi, "$1[REDACTED]")
          .replace(/(Bearer\s+)[^\s]+/gi, "$1[REDACTED]")
          .replace(/((?:access_)?token=)[^&\s]+/gi, "$1[REDACTED]")
          .replace(/\b(?:gh[pousr]_[A-Za-z0-9_]+|github_pat_[A-Za-z0-9_]+)\b/g, "[REDACTED]");
        errLog.push({
          t: new Date().toISOString(),
          scope: String(scope || "app"),
          msg: msg.slice(0, 240)
        });
        if (errLog.length > MAX_ERR_LOG) errLog.shift();
      };
      window.shGetErrorLog = function shGetErrorLog() {
        return errLog.slice();
      };
      window.shClearErrorLog = function shClearErrorLog() {
        errLog.length = 0;
        try { localStorage.removeItem("shashati_error_log_v1"); } catch (_) { if (typeof window.shLogError === "function") window.shLogError("storageRemove", _); }
      };
      window.addEventListener("unhandledrejection", (ev) => {
        const reason = ev && ev.reason;
        if (reason && reason.name === "AbortError") return;
        window.shLogError("unhandledrejection", reason);
      });

      // TTL JSON fetch cache with in-memory Map + stale-offline fallback
      const memCache = new Map();
      const API_CACHE_PREFIX = "sh_apic_";
      const DEFAULT_TTL = 30 * 60 * 1000; // 30 minutes
      const MAX_MEM_ENTRIES = 80;

      const hashKey = (str) => {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
          h ^= str.charCodeAt(i);
          h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
        }
        return (h >>> 0).toString(36);
      };

      window.shCachedFetchJson = async function shCachedFetchJson(url, options = {}, ttlMs = DEFAULT_TTL, timeoutMs = 12000) {
        const now = Date.now();
        const key = API_CACHE_PREFIX + hashKey(String(url));
        const mem = memCache.get(url);
        if (mem && now - mem.ts < ttlMs) return mem.data;

        let stale = mem ? mem.data : null;
        if (!stale && window.shSafeStorage) {
          try {
            const raw = window.shSafeStorage.get(key);
            if (raw) {
              const parsed = JSON.parse(raw);
              if (parsed && parsed.data !== undefined) {
                if (now - parsed.ts < ttlMs) {
                  memCache.set(url, parsed);
                  return parsed.data;
                }
                stale = parsed.data;
              }
            }
          } catch (e) { window.shLogError("apiCacheRead", e); }
        }

        const fetcher = window.shFetchWithTimeout || fetch;
        try {
          const res = await fetcher(url, options, timeoutMs);
          if (!res.ok) throw new Error("HTTP " + res.status);
          const data = await res.json();
          const entry = { ts: now, data };
          memCache.set(url, entry);
          if (memCache.size > MAX_MEM_ENTRIES) {
            const firstKey = memCache.keys().next().value;
            memCache.delete(firstKey);
          }
          // Persist only compact payloads (< 60KB) so localStorage stays healthy
          if (window.shSafeStorage) {
            try {
              const s = JSON.stringify(entry);
              if (s.length < 60000) window.shSafeStorage.set(key, s);
            } catch (e) { window.shLogError("apiCacheWrite", e); }
          }
          return data;
        } catch (err) {
          window.shLogError("apiFetch", err);
          if (stale !== null) return stale;
          throw err;
        }
      };

      // Safety net: ensure dynamically inserted images always have lazy/async hints
      try {
        document.querySelectorAll("img").forEach((img) => {
          if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
          if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
        });
      } catch (e) { if (typeof window.shLogError === "function") window.shLogError("sync", e); }
    })();


    /* === Batch 4: Optional Data Saver (OFF by default), Focus Trap, Swipe-to-Dismiss & Smart Hide === */
    (function initBatch4() {
      const DS_KEY = "shashati_data_saver_v1";
      const dsToggle = document.getElementById("dataSaverToggle");

      const isDataSaverOn = () => {
        try {
          const getter = window.shSafeStorage ? window.shSafeStorage.get.bind(window.shSafeStorage) : localStorage.getItem.bind(localStorage);
          return getter(DS_KEY) === "1";
        } catch (e) {
          return false;
        }
      };
      window.shIsDataSaverOn = isDataSaverOn;

      const rewritePosterSrc = (src) => {
        if (!src || src.indexOf("image.tmdb.org/t/p/") === -1) return src;
        return src.replace(/\/t\/p\/(w500|w780|w1280|original)\//, "/t/p/w342/");
      };

      const applyDataSaver = () => {
        if (!isDataSaverOn()) return;
        document.querySelectorAll("img").forEach((img) => {
          if (img.closest("#mvImgLightbox, #imageLightbox")) return;
          const s = img.getAttribute("src") || "";
          const next = rewritePosterSrc(s);
          if (next !== s) img.setAttribute("src", next);
        });
      };

      if (dsToggle) {
        dsToggle.checked = isDataSaverOn(); // strictly false by default
        dsToggle.addEventListener("change", () => {
          const val = dsToggle.checked ? "1" : "0";
          try {
            const setter = window.shSafeStorage ? window.shSafeStorage.set.bind(window.shSafeStorage) : localStorage.setItem.bind(localStorage);
            setter(DS_KEY, val);
          } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
          if (dsToggle.checked) {
            applyDataSaver();
            if (typeof showToast === "function") showToast("تم تفعيل وضع توفير بيانات الصور (w342)");
          } else if (typeof showToast === "function") {
            showToast("تم إيقاف وضع توفير بيانات الصور — ستظهر الدقة العادية عند التحديث");
          }
        });
      }
      if (isDataSaverOn()) applyDataSaver();

      // Focus trap & return-focus for open modals (accessibility)
      let lastTriggerEl = null;
      const getFocusable = (root) =>
        Array.from(root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter((el) => el.offsetParent !== null);

      /* duplicate Tab focus trap removed; handled by z-index-aware trap above */

      const modalObs = new MutationObserver((muts) => {
        for (const m of muts) {
          if (m.type !== "attributes" || m.attributeName !== "class") continue;
          const el = m.target;
          if (!el.classList || !el.classList.contains("modal-backdrop")) continue;
          if (el.classList.contains("open")) {
            if (document.activeElement && !el.contains(document.activeElement)) {
              lastTriggerEl = document.activeElement;
            }
          } else if (lastTriggerEl && document.querySelectorAll(".modal-backdrop.open").length === 0) {
            try { lastTriggerEl.focus({ preventScroll: true }); } catch (e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", e); }
            lastTriggerEl = null;
          }
        }
      });
      document.querySelectorAll(".modal-backdrop").forEach((m) => {
        modalObs.observe(m, { attributes: true, attributeFilter: ["class"] });
      });

      // Swipe-to-Dismiss for #discoverFiltersStack Bottom Sheet on phones
      const advStack = document.getElementById("discoverFiltersStack");
      const sheetHead = advStack ? advStack.querySelector(".dfs-sheet-head") : null;
      if (advStack && sheetHead) {
        let startY = 0;
        let dragging = false;
        sheetHead.addEventListener("touchstart", (e) => {
          if (window.innerWidth > 768 || advStack.classList.contains("collapsed")) return;
          startY = e.touches[0].clientY;
          dragging = true;
        }, { passive: true });
        sheetHead.addEventListener("touchmove", (e) => {
          if (!dragging) return;
          const dy = e.touches[0].clientY - startY;
          if (dy > 0) advStack.style.transform = `translateY(${dy}px)`;
        }, { passive: true });
        sheetHead.addEventListener("touchend", (e) => {
          if (!dragging) return;
          dragging = false;
          const dy = e.changedTouches[0].clientY - startY;
          advStack.style.transform = "";
          if (dy > 72) {
            document.getElementById("discoverFiltersCloseBtn")?.click();
          }
        }, { passive: true });
      }

      // Smart Hide Topbar on Mobile Scroll (down = hide, up = show)
      const topbar = document.querySelector("header.topbar");
      if (topbar) {
        let lastY = window.scrollY || 0;
        let ticking = false;
        window.addEventListener("scroll", () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            ticking = false;
            const y = window.scrollY || 0;
            const isMob = window.innerWidth <= 768;
            const busy = topbar.classList.contains("mob-search-open") || document.body.classList.contains("sh-scroll-lock") || document.body.classList.contains("sh-kb-open");
            if (!isMob || busy || y < 120) {
              topbar.classList.remove("sh-head-hidden");
            } else if (y > lastY + 12) {
              topbar.classList.add("sh-head-hidden");
            } else if (y < lastY - 8) {
              topbar.classList.remove("sh-head-hidden");
            }
            lastY = y;
          });
        }, { passive: true });
      }
    })();


    /* === Global Escape Priority Stack (Unified LIFO Across All Overlays) === */
    (function initEscapeStack() {
      document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || e.defaultPrevented) return;
        const actionDlg = document.getElementById("shActionDialogModal");
        if (actionDlg && actionDlg.classList.contains("open")) return;
        const mvLb = document.getElementById("mvImgLightbox");
        if (mvLb && (mvLb.classList.contains("open") || (mvLb.style && mvLb.style.display && mvLb.style.display !== "none"))) {
          document.getElementById("mvLbCloseBtn")?.click();
          e.stopImmediatePropagation();
          return;
        }
        const imgLb = document.getElementById("imageLightbox");
        if (imgLb && imgLb.classList.contains("open")) {
          if (typeof closeLightbox === "function") closeLightbox();
          else if (typeof closeModal === "function") closeModal("imageLightbox");
          else imgLb.classList.remove("open");
          e.stopImmediatePropagation();
          return;
        }
        const moreWrap = document.getElementById("topbarMoreWrap");
        if (moreWrap && moreWrap.classList.contains("open")) {
          moreWrap.classList.remove("open");
          document.getElementById("topbarMoreBtn")?.setAttribute("aria-expanded", "false");
          e.stopImmediatePropagation();
          return;
        }
        const qsheet = document.querySelector(".sh-qsheet-backdrop.open");
        if (qsheet) {
          qsheet.classList.remove("open");
          e.stopImmediatePropagation();
          return;
        }
        const df = document.getElementById("discoverFiltersBackdrop");
        if (df && df.classList.contains("open")) {
          df.classList.remove("open");
          document.getElementById("discoverFiltersStack")?.classList.remove("open");
          e.stopImmediatePropagation();
          return;
        }
        const openModals = [...document.querySelectorAll(".modal-backdrop.open, .discover-backdrop.open")].filter((el) => el.id && el.id !== "pinLockOverlay" && el.id !== "shActionDialogModal");
        if (openModals.length) {
          openModals.sort((a, b) => (parseInt(getComputedStyle(a).zIndex) || 0) - (parseInt(getComputedStyle(b).zIndex) || 0));
          const top = openModals[openModals.length - 1];
          if (typeof closeModal === "function") closeModal(top.id);
          else top.classList.remove("open");
          e.stopImmediatePropagation();
          return;
        }
        const adv = document.getElementById("discoverFiltersStack");
        if (window.innerWidth <= 768 && adv && !adv.classList.contains("collapsed")) {
          if (typeof closeAdvSheet === "function") closeAdvSheet();
          else adv.classList.add("collapsed");
          e.stopImmediatePropagation();
          return;
        }
        if (document.documentElement.classList.contains("studio-drawer-open") || document.body.classList.contains("studio-drawer-open")) {
          document.getElementById("studioDrawerCloseBtn")?.click();
          e.stopImmediatePropagation();
          return;
        }
      }, false);
    })();


    /* === v1.29.0: Card Progress Bar, Backup Health, Reset Filters & Offline Helper === */
    (function initV129Features() {
      const BK_KEY = "shashati_last_backup_ts";

      // Unified Empty / Offline State helper
      window.shRenderEmptyState = function shRenderEmptyState(opts = {}) {
        const icon = opts.icon || "📭";
        const title = opts.title || "لا توجد نتائج";
        const desc = opts.desc || "";
        const btnText = opts.btnText || "";
        const btnId = opts.btnId || "";
        const _e = (v) => (typeof esc === "function" ? esc(String(v ?? "")) : String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
        return `<div class="sh-state-card">
          <span style="font-size:1.8rem;" aria-hidden="true">${_e(icon)}</span>
          <strong>${_e(title)}</strong>
          ${desc ? `<p>${_e(desc)}</p>` : ""}
          ${btnText ? `<button type="button" class="btn btn-sm btn-primary"${btnId ? ` id="${_e(btnId)}"` : ""}>${_e(btnText)}</button>` : ""}
        </div>`;
      };

      // Online / Offline instant status feedback
      window.addEventListener("offline", () => {
        if (typeof showToast === "function") showToast("انقطع الاتصال بالإنترنت — ستعمل مكتبتك والبيانات المخزنة محليا");
      });
      window.addEventListener("online", () => {
        if (typeof showToast === "function") showToast("عاد الاتصال بالإنترنت");
      });

      // Backup Health Tracker
      window.shRecordBackupNow = function shRecordBackupNow() {
        try {
          const setter = window.shSafeStorage ? window.shSafeStorage.set.bind(window.shSafeStorage) : localStorage.setItem.bind(localStorage);
          setter(BK_KEY, String(Date.now()));
          updateBackupHealth();
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", e); }
      };
      const updateBackupHealth = () => {
        const box = document.getElementById("shBackupHealth");
        const txt = document.getElementById("shBackupHealthText");
        if (!box || !txt) return;
        let ts = 0;
        try {
          const getter = window.shSafeStorage ? window.shSafeStorage.get.bind(window.shSafeStorage) : localStorage.getItem.bind(localStorage);
          ts = Number(getter(BK_KEY) || 0);
        } catch (e) { if (typeof window.shLogError === "function") window.shLogError("storageRead", e); }
        box.classList.remove("is-ok", "is-warn");
        if (!ts) {
          box.classList.add("is-warn");
          txt.textContent = "لم يتم أخذ نسخة احتياطية بعد — يُنصح بتصدير مكتبتك لحمايتها";
          return;
        }
        const days = Math.floor((Date.now() - ts) / 86400000);
        if (days <= 0) {
          box.classList.add("is-ok");
          txt.textContent = "آخر نسخة احتياطية: اليوم — مكتبتك آمنة";
        } else if (days <= 14) {
          box.classList.add("is-ok");
          txt.textContent = `آخر نسخة احتياطية: قبل ${days} ${days === 1 ? "يوم" : "أيام"}`;
        } else {
          box.classList.add("is-warn");
          txt.textContent = `آخر نسخة احتياطية: قبل ${days} يوما — يُنصح بالتحديث`;
        }
      };
      document.addEventListener("click", (e) => {
        if (e.target.closest("#exportBtn, #mvExportJsonBtn, #mvExportCsvBtn, #gistPushBtn")) {
          window.shRecordBackupNow();
        }
        if (e.target.closest("#openSettingsBtn")) updateBackupHealth();
      });
      updateBackupHealth();

      // Active filter counters + one-click Reset Filters
      const syncDiscoverResetBtn = () => {
        const btn = document.getElementById("shResetDiscoverFiltersBtn");
        if (!btn) return;
        let cnt = 0;
        const q = (document.getElementById("discoverSearchInput")?.value || "").trim();
        const yr = document.getElementById("discoverYearSelect")?.value || "ALL";
        const mr = Number(document.getElementById("discoverMinRatingSelect")?.value || 0);
        const st = document.getElementById("discoverStatusSelect")?.value || "ALL";
        if (q) cnt++;
        if (yr !== "ALL") cnt++;
        if (mr > 0) cnt++;
        if (st !== "ALL") cnt++;
        btn.style.display = cnt > 0 ? "inline-flex" : "none";
        btn.textContent = `مسح الفلاتر (${cnt})`;
      };
      document.getElementById("shResetDiscoverFiltersBtn")?.addEventListener("click", () => {
        const setVal = (id, v) => { const el = document.getElementById(id); if (el) { el.value = v; el.dispatchEvent(new Event("change", { bubbles: true })); } };
        const qEl = document.getElementById("discoverSearchInput");
        if (qEl) { qEl.value = ""; qEl.dispatchEvent(new Event("input", { bubbles: true })); }
        setVal("discoverYearSelect", "ALL");
        setVal("discoverMinRatingSelect", "0");
        setVal("discoverStatusSelect", "ALL");
        syncDiscoverResetBtn();
      });
      ["discoverSearchInput", "discoverYearSelect", "discoverMinRatingSelect", "discoverStatusSelect"].forEach((id) => {
        document.getElementById(id)?.addEventListener("input", syncDiscoverResetBtn);
        document.getElementById(id)?.addEventListener("change", syncDiscoverResetBtn);
      });
      syncDiscoverResetBtn();

      const syncMvResetBtn = () => {
        const btn = document.getElementById("shResetMvFiltersBtn");
        if (!btn) return;
        let cnt = 0;
        const yr = document.getElementById("mvExploreYear")?.value || "ALL";
        const mr = Number(document.getElementById("mvExploreMinRating")?.value || 0);
        const lg = document.getElementById("mvExploreLang")?.value || "ALL";
        const q = (document.getElementById("mvExploreSearch")?.value || "").trim();
        if (yr !== "ALL") cnt++;
        if (mr > 0) cnt++;
        if (lg !== "ALL") cnt++;
        if (q) cnt++;
        btn.style.display = cnt > 0 ? "inline-flex" : "none";
        btn.textContent = `مسح الفلاتر (${cnt})`;
      };
      document.getElementById("shResetMvFiltersBtn")?.addEventListener("click", () => {
        const setVal = (id, v) => { const el = document.getElementById(id); if (el) { el.value = v; el.dispatchEvent(new Event("change", { bubbles: true })); } };
        const qEl = document.getElementById("mvExploreSearch");
        if (qEl) qEl.value = "";
        setVal("mvExploreYear", "ALL");
        setVal("mvExploreMinRating", "0");
        setVal("mvExploreLang", "ALL");
        syncMvResetBtn();
      });
      ["mvExploreSearch", "mvExploreYear", "mvExploreMinRating", "mvExploreLang"].forEach((id) => {
        document.getElementById(id)?.addEventListener("input", syncMvResetBtn);
        document.getElementById(id)?.addEventListener("change", syncMvResetBtn);
      });
      syncMvResetBtn();

      // Subtle card progress bar on watching series cards
      const applyProgressBars = () => {
        if (typeof state === "undefined" || !Array.isArray(state.series)) return;
        const byId = new Map(state.series.map((s) => [String(s.id), s]));
        document.querySelectorAll(".series-card [data-action='edit'][data-id], .series-card[data-bulk-id]").forEach((el) => {
          const card = el.closest(".series-card");
          if (!card) return;
          const id = el.getAttribute("data-id") || card.getAttribute("data-bulk-id");
          const item = id ? byId.get(String(id)) : null;
          const poster = card.querySelector(".card-poster, .series-poster, .poster-wrap");
          if (!poster || !item) return;
          let bar = poster.querySelector(".sh-prog-bar");
          if (item.status !== "watching") {
            if (bar) bar.remove();
            return;
          }
          const checked = item.watchedEpisodes && typeof item.watchedEpisodes === "object"
            ? Object.keys(item.watchedEpisodes).length
            : 0;
          const ep = Math.max(checked, Number(item.episode) || 0);
          if (ep <= 0) { if (bar) bar.remove(); return; }
          const pct = Math.min(96, Math.max(12, Math.round((ep / Math.max(ep + 2, 10)) * 100)));
          if (!bar) {
            bar = document.createElement("div");
            bar.className = "sh-prog-bar";
            bar.innerHTML = '<div class="sh-prog-fill"></div>';
            poster.style.position = poster.style.position || "relative";
            poster.appendChild(bar);
          }
          const fill = bar.querySelector(".sh-prog-fill");
          if (fill) fill.style.width = pct + "%";
        });
      };
      const gridEl = document.getElementById("seriesGrid");
      if (gridEl) {
        let pTimer = null;
        new MutationObserver(() => {
          clearTimeout(pTimer);
          pTimer = setTimeout(applyProgressBars, 60);
        }).observe(gridEl, { childList: true });
        setTimeout(applyProgressBars, 120);
      }
    })();


    /* === Migrate legacy themes cleanly to single extensible theme + 3 color modes === */
    (function migrateThemeIds() {
      const validThemes = new Set(THEMES.map((t) => t.id));
      const lightLegacy = new Set(["paper_cream", "alabaster_slate"]);
      const oledLegacy = new Set(["oled_pure_teal"]);
      try {
        const raw = localStorage.getItem(PREFS_KEY);
        const p = raw ? JSON.parse(raw) : null;
        if (p && typeof p === "object") {
          let changed = false;
          if (!validThemes.has(p.theme)) {
            if (!VALID_COLOR_MODES.has(p.colorMode)) {
              p.colorMode = lightLegacy.has(p.theme) ? "light" : (oledLegacy.has(p.theme) ? "oled" : "dark");
            }
            p.theme = THEMES[0].id;
            changed = true;
          } else if (!VALID_COLOR_MODES.has(p.colorMode)) {
            p.colorMode = "dark";
            changed = true;
          }
          if (changed) localStorage.setItem(PREFS_KEY, JSON.stringify(p));
          document.documentElement.setAttribute("data-theme", p.theme);
          document.documentElement.setAttribute("data-mode", p.colorMode);
        } else {
          document.documentElement.setAttribute("data-theme", THEMES[0].id);
          document.documentElement.setAttribute("data-mode", "dark");
        }
      } catch (e) {
        if (typeof window.shLogError === "function") window.shLogError("themeMigrate", e);
      }
    })();


// === In-App Theme-Aware Confirm & Prompt Dialogs ===
(function () {
  let _activeDialogCancel = null;
  function _runDialog(opts) {
    if (typeof _activeDialogCancel === "function") { try { _activeDialogCancel(); } catch (e) {} _activeDialogCancel = null; }
    return new Promise((resolve) => {
      const modal = document.getElementById("shActionDialogModal");
      const titleEl = document.getElementById("shActionDialogTitle");
      const msgEl = document.getElementById("shActionDialogMsg");
      const inpEl = document.getElementById("shActionDialogInput");
      const okBtn = document.getElementById("shActionDialogOk");
      const cancelBtn = document.getElementById("shActionDialogCancel");
      const closeBtn = document.getElementById("shActionDialogClose");
      if (!modal || !titleEl || !msgEl || !inpEl || !okBtn || !cancelBtn) {
        resolve(opts.mode === "prompt" ? null : false);
        return;
      }
      titleEl.textContent = opts.title || (opts.mode === "prompt" ? "إدخال قيمة" : "تأكيد الإجراء");
      msgEl.textContent = opts.message || "";
      okBtn.textContent = opts.okText || (opts.mode === "prompt" ? "حفظ" : "متابعة");
      cancelBtn.textContent = opts.cancelText || "إلغاء";
      if (opts.danger) {
        okBtn.classList.add("is-danger");
      } else {
        okBtn.classList.remove("is-danger");
      }
      if (opts.mode === "prompt") {
        inpEl.style.display = "block";
        inpEl.type = opts.inputType || "text";
        inpEl.value = opts.defaultValue || "";
        inpEl.placeholder = opts.placeholder || "";
      } else {
        inpEl.style.display = "none";
        inpEl.type = "text";
        inpEl.value = "";
      }
      let done = false;
      const finish = (val) => {
        if (done) return;
        done = true;
        if (_activeDialogCancel === onCancel) _activeDialogCancel = null;
        inpEl.type = "text";
        modal.classList.remove("open");
        okBtn.removeEventListener("click", onOk);
        cancelBtn.removeEventListener("click", onCancel);
        closeBtn?.removeEventListener("click", onCancel);
        modal.removeEventListener("click", onBackdrop);
        document.removeEventListener("keydown", onKey, true);
        resolve(val);
      };
      const onOk = () => finish(opts.mode === "prompt" ? inpEl.value : true);
      const onCancel = () => finish(opts.mode === "prompt" ? null : false);
      const onBackdrop = (ev) => { if (ev.target === modal) onCancel(); };
      const onKey = (ev) => {
        if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); onCancel(); }
        else if (ev.key === "Enter" && (opts.mode === "prompt" || document.activeElement !== cancelBtn)) {
          ev.preventDefault(); ev.stopPropagation(); onOk();
        }
      };
      okBtn.addEventListener("click", onOk);
      cancelBtn.addEventListener("click", onCancel);
      closeBtn?.addEventListener("click", onCancel);
      modal.addEventListener("click", onBackdrop);
      document.addEventListener("keydown", onKey, true);
      _activeDialogCancel = onCancel;
      modal.classList.add("open");
      setTimeout(() => {
        if (opts.mode === "prompt") { inpEl.focus(); inpEl.select(); }
        else { okBtn.focus(); }
      }, 30);
    });
  }
  window.shConfirmDialog = (message, opts = {}) => _runDialog({ ...opts, mode: "confirm", message });
  window.shPromptDialog = (message, defaultValue = "", opts = {}) => _runDialog({ ...opts, mode: "prompt", message, defaultValue });
})();


// === Batch 3: Local Backup Live Summary ===
(function () {
  function _fmtBackupTs(raw) {
    const ts = Number(raw || 0);
    if (!ts || !isFinite(ts)) return "لم تُسجل بعد";
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "لم تُسجل بعد";
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  window.shUpdateLocalBackupSummary = function () {
    try {
      const sEl = document.getElementById("shBakSeriesCount");
      const mEl = document.getElementById("shBakMoviesCount");
      const dEl = document.getElementById("shBakLastDate");
      if (!sEl && !mEl && !dEl) return;
      let seriesCount = 0;
      if (typeof state !== "undefined" && Array.isArray(state.series)) {
        seriesCount = state.series.length;
      } else {
        try {
          const s = JSON.parse(localStorage.getItem("cocoa_series_tracker_v1") || "[]");
          seriesCount = Array.isArray(s) ? s.length : 0;
        } catch (_e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", _e); }
      }
      let moviesCount = 0;
      try {
        const mv = JSON.parse(localStorage.getItem("shashati_movies_v1") || "[]");
        moviesCount = Array.isArray(mv) ? mv.length : 0;
      } catch (_e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", _e); }
      const lastTs = localStorage.getItem("shashati_last_backup_ts");
      if (sEl) sEl.textContent = String(seriesCount);
      if (mEl) mEl.textContent = String(moviesCount);
      if (dEl) dEl.textContent = _fmtBackupTs(lastTs);
    } catch (err) {
      if (typeof window.shLogError === "function") window.shLogError("backupSummary", err);
    }
  };
  document.addEventListener("click", (ev) => {
    if (ev.target && ev.target.closest && ev.target.closest('[data-stab="local"], #settingsBtn, #openSettingsBtn, #liteSettingsBtn, #mappSettingsBtn')) {
      setTimeout(window.shUpdateLocalBackupSummary, 30);
    }
    if (ev.target && ev.target.closest && ev.target.closest("#exportBtn, #exportAllBtn, #backupBtn, #shExportJsonBtn")) {
      setTimeout(window.shUpdateLocalBackupSummary, 400);
    }
  });
  setTimeout(window.shUpdateLocalBackupSummary, 120);
})();


// === Phase 1: IndexedDB Cache, BroadcastChannel Sync & CSP-Safe Event Delegation ===
(function () {
  // 1) CSP-safe delegated image error & click handlers
  document.addEventListener("error", (ev) => {
    const img = ev.target;
    if (!img || img.tagName !== "IMG") return;
    const mode = img.getAttribute("data-sh-img-err");
    if (!mode) return;
    img.removeAttribute("data-sh-img-err");
    if (mode === "hide") {
      img.style.display = "none";
    } else if (mode === "dim") {
      img.style.opacity = "0.2";
    } else if (mode === "vis-hide") {
      img.style.visibility = "hidden";
    } else if (mode === "hide-show-next") {
      img.style.display = "none";
      if (img.nextElementSibling) img.nextElementSibling.style.display = "flex";
    } else if (mode === "mv-empty") {
      const d = document.createElement("div");
      d.className = "mv-poster-empty";
      d.textContent = img.alt || "";
      img.replaceWith(d);
    }
  }, true);

  document.addEventListener("click", (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;
    const stopEl = t.closest("[data-sh-stop]");
    if (stopEl) ev.stopPropagation();

    const clickIdEl = t.closest("[data-sh-click-id]");
    if (clickIdEl) {
      const id = clickIdEl.getAttribute("data-sh-click-id");
      if (id) document.getElementById(id)?.click();
      return;
    }
    const pdEl = t.closest("[data-sh-picker-discover]");
    if (pdEl) {
      const tid = Number(pdEl.getAttribute("data-sh-picker-discover"));
      if (typeof closeModal === "function") closeModal("pickerModal");
      if (tid && typeof openDiscoverDetail === "function") openDiscoverDetail(tid);
      return;
    }
    const peEl = t.closest("[data-sh-picker-edit]");
    if (peEl) {
      const pid = peEl.getAttribute("data-sh-picker-edit");
      if (typeof closeModal === "function") closeModal("pickerModal");
      if (pid && typeof openEditModal === "function") openEditModal(pid);
    }
  }, true);

  // 2) IndexedDB Cache Store (moves bulky episode caches out of localStorage)
  const IDB_NAME = "shashati_cache_idb";
  const IDB_STORE = "kv";
  const MIGRATE_KEYS = ["shashati_ep_cache_v1", "shashati_next_eps_cache_v1"];
  const memMirror = new Map();
  let dbPromise = null;

  function _openCacheDB() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === "undefined") return Promise.resolve(null);
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_e) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  window.shCacheDB = {
    async get(key) {
      if (memMirror.has(key)) return memMirror.get(key);
      const db = await _openCacheDB();
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, "readonly");
          const req = tx.objectStore(IDB_STORE).get(key);
          req.onsuccess = () => {
            const v = req.result !== undefined ? req.result : null;
            if (v !== null) memMirror.set(key, v);
            resolve(v);
          };
          req.onerror = () => resolve(null);
        } catch (_e) { resolve(null); }
      });
    },
    async set(key, value) {
      memMirror.set(key, value);
      const db = await _openCacheDB();
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).put(value, key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_e) { resolve(false); }
      });
    },
    async remove(key) {
      memMirror.delete(key);
      const db = await _openCacheDB();
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).delete(key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_e) { resolve(false); }
      });
    },
    getSync(key) {
      return memMirror.has(key) ? memMirror.get(key) : null;
    }
  };

  // One-time non-destructive migration of bulky episode caches from localStorage -> IndexedDB
  (async function _migrateCaches() {
    const db = await _openCacheDB();
    if (!db) return;
    for (const k of MIGRATE_KEYS) {
      try {
        const raw = localStorage.getItem(k);
        if (raw) {
          await window.shCacheDB.set(k, raw);
          localStorage.removeItem(k);
        } else {
          await window.shCacheDB.get(k);
        }
      } catch (err) {
        if (typeof window.shLogError === "function") window.shLogError("idbMigrate", err);
      }
    }
  })();

  // 3) BroadcastChannel Multi-Tab Live Sync (+ storage event fallback)
  const BC_NAME = "shashati_sync_v1";
  const TAB_ID = "tab_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now();
  let bc = null;
  let applyingRemote = false;

  try {
    if (typeof BroadcastChannel !== "undefined") bc = new BroadcastChannel(BC_NAME);
  } catch (_e) { bc = null; }

  window.shNotifyTabs = function (kind) {
    if (applyingRemote) return;
    const msg = { kind: kind || "state", sender: TAB_ID, t: Date.now() };
    try { if (bc) bc.postMessage(msg); } catch (_e) { if (typeof window.shLogError === "function") window.shLogError("silentCatch", _e); }
  };

  function _applyRemoteSync(kind) {
    if (applyingRemote) return;
    applyingRemote = true;
    try {
      if (kind === "series" || kind === "state") {
        const raw = localStorage.getItem(typeof STORAGE_KEY !== "undefined" ? STORAGE_KEY : "cocoa_series_tracker_v1");
        if (raw && typeof state !== "undefined") {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) state.series = parsed;
        }
      }
      if (kind === "prefs" || kind === "state") {
        const rawP = localStorage.getItem(PREFS_KEY);
        if (rawP && typeof prefs !== "undefined") {
          Object.assign(prefs, JSON.parse(rawP));
          if (typeof applyPrefs === "function") applyPrefs();
        }
      }
      if (typeof renderAll === "function") renderAll();
      if (typeof window.shUpdateLocalBackupSummary === "function") window.shUpdateLocalBackupSummary();
    } catch (err) {
      if (typeof window.shLogError === "function") window.shLogError("broadcastSync", err);
    } finally {
      setTimeout(() => { applyingRemote = false; }, 40);
    }
  }

  if (bc) {
    bc.addEventListener("message", (ev) => {
      const d = ev.data;
      if (!d || d.sender === TAB_ID) return;
      _applyRemoteSync(d.kind || "state");
    });
  }
  window.addEventListener("storage", (ev) => {
    if (!ev.key) return;
    if (ev.key === "cocoa_series_tracker_v1" || ev.key === "shashati_movies_v1") _applyRemoteSync("series");
    else if (ev.key === PREFS_KEY) _applyRemoteSync("prefs");
  });

  // Hook saveState & savePrefs once without stacking extra listeners
  if (typeof saveState === "function" && !saveState._shBcHooked) {
    const _origSaveState = saveState;
    saveState = function (...args) {
      const r = _origSaveState.apply(this, args);
      window.shNotifyTabs("series");
      return r;
    };
    saveState._shBcHooked = true;
  }
  if (typeof savePrefs === "function" && !savePrefs._shBcHooked) {
    const _origSavePrefs = savePrefs;
    savePrefs = function (...args) {
      const r = _origSavePrefs.apply(this, args);
      window.shNotifyTabs("prefs");
      return r;
    };
    savePrefs._shBcHooked = true;
  }
})();


// === Phase 2: 10-Step Undo/Redo, Modal Focus Trap & Coalesced Rendering ===
(function () {
  // 1) 10-Step Undo / Redo Snapshot Stack for state.series
  const MAX_STEPS = 10;
  const undoStack = [];
  const redoStack = [];
  let lastSnapshot = null;
  let restoring = false;

  function _snapSeries() {
    try {
      if (typeof state === "undefined" || !Array.isArray(state.series)) return null;
      return JSON.stringify(state.series);
    } catch (_e) { return null; }
  }

  // Seed initial baseline snapshot
  setTimeout(() => { lastSnapshot = _snapSeries(); }, 80);

  function _recordBeforeChange() {
    if (restoring) return;
    const cur = _snapSeries();
    if (!cur) return;
    if (lastSnapshot && lastSnapshot !== cur) {
      undoStack.push(lastSnapshot);
      if (undoStack.length > MAX_STEPS) undoStack.shift();
      redoStack.length = 0;
    }
    lastSnapshot = cur;
  }

  function _applySnapshot(snap, msg) {
    if (!snap || typeof state === "undefined") return false;
    restoring = true;
    try {
      const parsed = JSON.parse(snap);
      if (!Array.isArray(parsed)) return false;
      state.series = parsed;
      lastSnapshot = snap;
      if (typeof saveState === "function") saveState(false);
      if (typeof renderAll === "function") renderAll();
      if (typeof window.shUpdateLocalBackupSummary === "function") window.shUpdateLocalBackupSummary();
      if (typeof showToast === "function" && msg) showToast(msg);
      return true;
    } catch (err) {
      if (typeof window.shLogError === "function") window.shLogError("undoRedo", err);
      return false;
    } finally {
      restoring = false;
    }
  }

  window.shUndo = function () {
    if (!undoStack.length) {
      if (typeof showToast === "function") showToast("لا توجد خطوات سابقة للتراجع");
      return false;
    }
    const cur = _snapSeries();
    const prev = undoStack.pop();
    if (cur) {
      redoStack.push(cur);
      if (redoStack.length > MAX_STEPS) redoStack.shift();
    }
    return _applySnapshot(prev, `تم التراجع (${undoStack.length} متبقية)`);
  };

  window.shRedo = function () {
    if (!redoStack.length) {
      if (typeof showToast === "function") showToast("لا توجد خطوات للإعادة");
      return false;
    }
    const cur = _snapSeries();
    const next = redoStack.pop();
    if (cur) {
      undoStack.push(cur);
      if (undoStack.length > MAX_STEPS) undoStack.shift();
    }
    return _applySnapshot(next, `تمت الإعادة (${redoStack.length} متبقية)`);
  };

  window.shUndoStats = () => ({ undo: undoStack.length, redo: redoStack.length });

  // Hook saveState once to capture undo snapshots cleanly
  if (typeof saveState === "function" && !saveState._shUndoHooked) {
    const _origSaveForUndo = saveState;
    saveState = function (...args) {
      const r = _origSaveForUndo.apply(this, args);
      _recordBeforeChange();
      return r;
    };
    saveState._shUndoHooked = true;
  }

  // Ctrl+Z / Cmd+Z (Undo) & Ctrl+Shift+Z / Ctrl+Y (Redo)
  document.addEventListener("keydown", (ev) => {
    const tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (ev.target && ev.target.isContentEditable)) return;
    if (!(ev.ctrlKey || ev.metaKey)) return;
    const k = (ev.key || "").toLowerCase();
    if (k === "z" && !ev.shiftKey) {
      ev.preventDefault();
      window.shUndo();
    } else if ((k === "z" && ev.shiftKey) || k === "y") {
      ev.preventDefault();
      window.shRedo();
    }
  });

  // 2) Modal Focus Trap (keeps Tab / Shift+Tab cleanly inside topmost open modal)
  const FOCUSABLE = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Tab") return;
    const openModals = Array.from(document.querySelectorAll(".modal-backdrop.open"));
    if (!openModals.length) return;
    const top = openModals.sort((a, b) => (parseInt(getComputedStyle(a).zIndex || "0", 10) || 0) - (parseInt(getComputedStyle(b).zIndex || "0", 10) || 0))[openModals.length - 1];
    const items = Array.from(top.querySelectorAll(FOCUSABLE)).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (!top.contains(document.activeElement)) {
      ev.preventDefault();
      first.focus();
      return;
    }
    if (ev.shiftKey && document.activeElement === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && document.activeElement === last) {
      ev.preventDefault();
      first.focus();
    }
  });

  // 3) Coalesced requestAnimationFrame render scheduler (prevents burst re-renders)
  let _rafId = 0;
  window.shScheduleRender = function () {
    if (_rafId) return;
    _rafId = requestAnimationFrame(() => {
      _rafId = 0;
      if (typeof renderAll === "function") renderAll();
    });
  };
  if (typeof renderAll === "function" && !renderAll._shCoalesced) {
    const _baseRenderAll = renderAll;
    let _inRender = false;
    let _pendingRender = false;
    renderAll = function (...args) {
      if (_inRender) { _pendingRender = true; return; }
      _inRender = true;
      try {
        return _baseRenderAll.apply(this, args);
      } finally {
        _inRender = false;
        if (_pendingRender) {
          _pendingRender = false;
          window.shScheduleRender();
        }
      }
    };
    renderAll._shCoalesced = true;
  }
})();


// === Phase 3: What To Watch Tonight, Library Health, Web Share & CSV Importer ===
(function () {
  function _getMoviesArr() {
    try {
      const mv = JSON.parse(localStorage.getItem("shashati_movies_v1") || "[]");
      return Array.isArray(mv) ? mv : [];
    } catch (_e) { return []; }
  }
  function _escHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // 1) Native Web Share API with Clipboard Fallback
  window.shShareItem = async function (payload) {
    const title = (payload && payload.title) || "شاشتي";
    const text = (payload && payload.text) || "";
    const url = (payload && payload.url) || location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return true;
      } catch (err) {
        if (err && err.name === "AbortError") return false;
      }
    }
    try {
      await navigator.clipboard?.writeText(`${text}\n${url}`.trim());
      if (typeof showToast === "function") showToast("تم نسخ التوصية للمشاركة");
      return true;
    } catch (_e) {
      if (typeof showToast === "function") showToast("تعذرت المشاركة التلقائية");
      return false;
    }
  };

  // 2) Smart "What To Watch Tonight?" Picker
  let _lastPick = null;
  function _pickTonight(avoidId) {
    const timeVal = document.getElementById("shTonightTime")?.value || "any";
    const scopeVal = document.getElementById("shTonightScope")?.value || "active";
    const moodQ = (document.getElementById("shTonightMood")?.value || "").trim().toLowerCase();
    const resEl = document.getElementById("shTonightResult");
    const openBtn = document.getElementById("shTonightOpenBtn");
    const shareBtn = document.getElementById("shTonightShareBtn");
    if (!resEl) return;

    const candidates = [];
    if (timeVal !== "movie" && typeof state !== "undefined" && Array.isArray(state.series)) {
      for (const s of state.series) {
        if (!s || !s.title) continue;
        if (scopeVal === "watching" && s.status !== "watching") continue;
        if (scopeVal === "planned" && s.status !== "planned") continue;
        if (scopeVal === "active" && s.status !== "watching" && s.status !== "planned") continue;
        if (moodQ) {
          const hay = `${s.title} ${s.genre || ""} ${s.genres || ""} ${s.platform || ""} ${s.notes || ""}`.toLowerCase();
          if (!hay.includes(moodQ)) continue;
        }
        const rt = Number(s.runtime || s.avgRuntime || 45);
        if (timeVal === "30" && rt > 38) continue;
        if (timeVal === "60" && rt < 35) continue;
        const rate = Number(s.rating || s.imdbRating || 7);
        const boost = (s.status === "watching" ? 2.2 : s.status === "planned" ? 1.0 : 0);
        candidates.push({
          kind: "series",
          id: s.id,
          title: s.title,
          poster: s.poster || "",
          rating: rate,
          platform: s.platform || "غير محددة",
          meta: `مسلسل · ح ${(s.episode ?? s.currentEpisode ?? 0)}${s.totalEpisodes ? " / " + s.totalEpisodes : ""} · ★ ${rate.toFixed(1)}`,
          reason: s.status === "watching" ? "قيد المتابعة حاليا — أكمل الحلقة التالية" : "أعلى تقييم ضمن خياراتك المتاحة",
          score: rate + boost + Math.random() * 1.4
        });
      }
    }
    if (timeVal === "movie" || timeVal === "any") {
      for (const m of _getMoviesArr()) {
        if (!m || !m.title) continue;
        const st = m.status || "planned";
        if (scopeVal === "watching" && st !== "watching") continue;
        if (scopeVal === "planned" && st !== "planned") continue;
        if (scopeVal === "active" && st !== "watching" && st !== "planned") continue;
        if (moodQ) {
          const hay = `${m.title} ${m.originalTitle || ""} ${m.genres || ""} ${m.overview || ""}`.toLowerCase();
          if (!hay.includes(moodQ)) continue;
        }
        const rate = Number(m.voteAverage || m.rating || 7);
        candidates.push({
          kind: "movie",
          id: m.id,
          title: m.title,
          poster: m.poster || "",
          rating: rate,
          platform: m.year || "",
          meta: `فيلم${m.runtime ? " · " + m.runtime + " د" : ""} · ★ ${rate.toFixed(1)}`,
          reason: "اختيار مثالي لسهرة فيلم الليلة",
          score: rate + (st === "planned" ? 1.1 : 0.6) + Math.random() * 1.4
        });
      }
    }

    if (!candidates.length) {
      _lastPick = null;
      resEl.innerHTML = `<div class="sh-tonight-info"><div class="sh-tonight-title">لا توجد أعمال مطابقة</div><div class="sh-tonight-meta">جرّب توسيع الوقت المتاح أو مسح كلمة المزاج.</div></div>`;
      if (openBtn) openBtn.disabled = true;
      if (shareBtn) shareBtn.disabled = true;
      return;
    }

    candidates.sort((a, b) => b.score - a.score);
    let pick = candidates[0];
    if (avoidId && candidates.length > 1 && pick.id === avoidId) pick = candidates[1];
    _lastPick = pick;

    const safePoster = (typeof window.shSafeUrl === "function") ? window.shSafeUrl(pick.poster) : pick.poster;
    resEl.innerHTML = `
      ${safePoster ? `<img class="sh-tonight-poster" loading="lazy" decoding="async" src="${_escHtml(safePoster)}" alt="${_escHtml(pick.title)}" data-sh-img-err="hide" />` : ""}
      <div class="sh-tonight-info">
        <div class="sh-tonight-reason">${_escHtml(pick.reason)}</div>
        <div class="sh-tonight-title">${_escHtml(pick.title)}</div>
        <div class="sh-tonight-meta">${_escHtml(pick.meta)}${pick.platform ? " · " + _escHtml(pick.platform) : ""}</div>
      </div>`;
    if (openBtn) openBtn.disabled = false;
    if (shareBtn) shareBtn.disabled = false;
  }

  // 3) Library Health Dashboard
  let _healthFilter = "noposter";
  function _renderHealth() {
    const kpisEl = document.getElementById("shHealthKpis");
    const listEl = document.getElementById("shHealthList");
    if (!kpisEl || !listEl || typeof state === "undefined") return;
    const now = Date.now();
    const DAY180 = 180 * 86400000;
    const arr = Array.isArray(state.series) ? state.series : [];
    const buckets = {
      noposter: arr.filter((s) => s && !(s.poster || "").trim()),
      noplat: arr.filter((s) => s && !(s.platform || "").trim()),
      norating: arr.filter((s) => s && !Number(s.rating || 0)),
      stale: arr.filter((s) => s && s.updatedAt && (now - Number(s.updatedAt)) > DAY180 && s.status !== "completed"),
    };
    kpisEl.innerHTML = `
      <div class="sh-health-kpi"><strong>${buckets.noposter.length}</strong><span>بلا بوستر</span></div>
      <div class="sh-health-kpi"><strong>${buckets.noplat.length}</strong><span>بلا منصة</span></div>
      <div class="sh-health-kpi"><strong>${buckets.norating.length}</strong><span>بلا تقييم</span></div>
      <div class="sh-health-kpi"><strong>${buckets.stale.length}</strong><span>غير محدثة</span></div>`;
    const items = buckets[_healthFilter] || [];
    if (!items.length) {
      listEl.innerHTML = `<div class="sh-p3-hint" style="text-align:center;padding:18px;">ممتاز! لا توجد مشاكل في هذه الفئة.</div>`;
      return;
    }
    listEl.innerHTML = items.slice(0, 60).map((s) => `
      <div class="sh-health-row">
        <div style="min-width:0;">
          <div class="sh-health-row-title">${_escHtml(s.title)}</div>
          <div class="sh-health-row-meta">${_escHtml(s.platform || "بلا منصة")} · ${_escHtml(s.status || "")}</div>
        </div>
        <button type="button" class="btn btn-sm" data-sh-health-edit="${_escHtml(s.id)}">تعديل</button>
      </div>`).join("");
  }

  // 4) CSV Parser & Importer (IMDb / Letterboxd / Trakt)
  function _parseCsv(text) {
    const rows = [];
    let row = [], cur = "", inQ = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQ) {
        if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') inQ = false;
        else cur += ch;
      } else {
        if (ch === '"') inQ = true;
        else if (ch === ",") { row.push(cur); cur = ""; }
        else if (ch === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
        else if (ch !== "\r") cur += ch;
      }
    }
    if (cur.length || row.length) { row.push(cur); rows.push(row); }
    return rows.filter((r) => r.some((c) => c.trim() !== ""));
  }

  let _csvParsed = [];
  function _handleCsvFile(file) {
    const prevEl = document.getElementById("shCsvPreview");
    const confirmBtn = document.getElementById("shCsvConfirmBtn");
    if (!file || !prevEl || !confirmBtn) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rows = _parseCsv(String(reader.result || ""));
      if (rows.length < 2) {
        _csvParsed = [];
        prevEl.textContent = "الملف فارغ أو غير صالح.";
        confirmBtn.disabled = true;
        return;
      }
      const headers = rows[0].map((h) => h.trim().toLowerCase());
      const idx = (...names) => {
        for (const n of names) {
          const i = headers.indexOf(n);
          if (i !== -1) return i;
        }
        return -1;
      };
      const iTitle = idx("title", "name");
      const iYear = idx("year");
      const iRate = idx("your rating", "rating", "imdb rating");
      const iType = idx("title type", "type");
      if (iTitle === -1) {
        _csvParsed = [];
        prevEl.textContent = "لم يتم العثور على عمود Title أو Name في الملف.";
        confirmBtn.disabled = true;
        return;
      }
      const source = headers.includes("const") ? "IMDb" : (headers.includes("letterboxd uri") ? "Letterboxd" : (headers.includes("trakt_id") ? "Trakt" : "CSV"));
      const existingTitles = new Set((typeof state !== "undefined" && Array.isArray(state.series) ? state.series : []).map((s) => (s.title || "").toLowerCase()));
      const existingMovies = new Set(_getMoviesArr().map((m) => (m.title || "").toLowerCase()));
      const items = [];
      for (let r = 1; r < rows.length; r++) {
        const cols = rows[r];
        const title = (cols[iTitle] || "").trim();
        if (!title) continue;
        const typeRaw = iType !== -1 ? (cols[iType] || "").toLowerCase() : (source === "Letterboxd" ? "movie" : "");
        const isMovie = typeRaw.includes("movie") || typeRaw.includes("film") || source === "Letterboxd";
        const year = iYear !== -1 ? parseInt(cols[iYear], 10) || "" : "";
        let rating = iRate !== -1 ? parseFloat(cols[iRate]) || 0 : 0;
        if (source === "Letterboxd" && rating > 0 && rating <= 5) rating = rating * 2;
        const dup = isMovie ? existingMovies.has(title.toLowerCase()) : existingTitles.has(title.toLowerCase());
        items.push({ title, year, rating, isMovie, dup, source });
      }
      _csvParsed = items;
      const newCount = items.filter((x) => !x.dup).length;
      confirmBtn.disabled = newCount === 0;
      prevEl.innerHTML = `<div style="margin-bottom:8px;color:var(--text-main);font-weight:700;">المصدر المكتشف: ${source} · الإجمالي: ${items.length} · جديد للدمج: ${newCount}</div>` +
        items.slice(0, 25).map((x) => `<div class="sh-csv-row"><span>${_escHtml(x.title)} ${x.year ? "(" + x.year + ")" : ""}</span><span>${x.isMovie ? "فيلم" : "مسلسل"} · ${x.dup ? "موجود" : "جديد"}</span></div>`).join("") +
        (items.length > 25 ? `<div style="margin-top:6px;">...و${items.length - 25} عمل إضافي</div>` : "");
    };
    reader.readAsText(file, "utf-8");
  }

  // Wire UI Events via single delegated click listener
  document.addEventListener("click", (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest("#shOpenTonightBtn")) {
      if (typeof closeModal === "function") closeModal("settingsModal");
      _pickTonight();
      if (typeof openModal === "function") openModal("shTonightModal");
      return;
    }
    if (t.closest("#shTonightPickBtn")) {
      _pickTonight(_lastPick ? _lastPick.id : null);
      return;
    }
    if (t.closest("#shTonightOpenBtn") && _lastPick) {
      if (typeof closeModal === "function") closeModal("shTonightModal");
      if (_lastPick.kind === "series" && typeof openEditModal === "function") openEditModal(_lastPick.id);
      else if (_lastPick.kind === "movie" && typeof openMovieDetail === "function") openMovieDetail(_lastPick.id);
      return;
    }
    if (t.closest("#shTonightShareBtn") && _lastPick) {
      window.shShareItem({
        title: _lastPick.title,
        text: `ترشيح الليلة من شاشتي: ${_lastPick.title} (${_lastPick.meta})`,
      });
      return;
    }
    if (t.closest("#shOpenHealthBtn")) {
      if (typeof closeModal === "function") closeModal("settingsModal");
      _renderHealth();
      if (typeof openModal === "function") openModal("shHealthModal");
      return;
    }
    const hTab = t.closest("[data-hfilter]");
    if (hTab) {
      _healthFilter = hTab.getAttribute("data-hfilter") || "noposter";
      document.querySelectorAll("#shHealthTabs [data-hfilter]").forEach((b) => b.classList.toggle("active", b === hTab));
      _renderHealth();
      return;
    }
    const hEdit = t.closest("[data-sh-health-edit]");
    if (hEdit) {
      const id = hEdit.getAttribute("data-sh-health-edit");
      if (typeof closeModal === "function") closeModal("shHealthModal");
      if (id && typeof openEditModal === "function") openEditModal(id);
      return;
    }
    if (t.closest("#shOpenCsvImportBtn")) {
      if (typeof closeModal === "function") closeModal("settingsModal");
      if (typeof openModal === "function") openModal("shCsvImportModal");
      return;
    }
    if (t.closest("#shCsvConfirmBtn")) {
      const toAdd = _csvParsed.filter((x) => !x.dup);
      if (!toAdd.length) return;
      const runMerge = () => {
        let addedS = 0, addedM = 0;
        const movies = _getMoviesArr();
        for (const x of toAdd) {
          if (x.isMovie) {
            movies.push({ id: "csv_mv_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), title: x.title, year: x.year, rating: x.rating, status: "planned", addedAt: Date.now() });
            addedM++;
          } else if (typeof state !== "undefined" && Array.isArray(state.series)) {
            state.series.push({ id: "csv_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), title: x.title, year: x.year, rating: x.rating, status: "planned", currentEpisode: 0, totalEpisodes: 0, platform: "", updatedAt: Date.now() });
            addedS++;
          }
        }
        try { localStorage.setItem("shashati_movies_v1", JSON.stringify(movies)); } catch (err) { if (typeof window.shLogError === "function") window.shLogError("csvImport", err); }
        if (typeof saveState === "function") saveState(false);
        if (typeof renderAll === "function") renderAll();
        if (typeof window.shUpdateLocalBackupSummary === "function") window.shUpdateLocalBackupSummary();
        if (typeof closeModal === "function") closeModal("shCsvImportModal");
        if (typeof showToast === "function") showToast(`تم دمج ${addedS} مسلسلا و${addedM} فيلما`);
      };
      if (typeof window.shConfirmDialog === "function") {
        window.shConfirmDialog(`سيتم إضافة ${toAdd.length} عملا جديدا إلى مكتبتك. هل تريد المتابعة؟`, { title: "تأكيد استيراد CSV", okText: "دمج" }).then((ok) => { if (ok) runMerge(); });
      } else {
        runMerge();
      }
    }
  });

  document.getElementById("shCsvFileInput")?.addEventListener("change", (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (f) _handleCsvFile(f);
  });
  document.getElementById("shTonightTime")?.addEventListener("change", () => _pickTonight());
  document.getElementById("shTonightScope")?.addEventListener("change", () => _pickTonight());
})();


// === Mega Phase 1: Manual Drag-and-Drop Reorder & Full UTF-8 BOM CSV Export ===
(function () {
  function _esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function _csvCell(v) {
    let s = String(v == null ? "" : v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  // 1) Full Excel-Compatible UTF-8 BOM CSV Export (Series + Movies)
  window.shExportFullCsv = function () {
    try {
      const rows = [["النوع", "العنوان", "الحالة", "المنصة", "السنة", "الحلقة الحالية", "إجمالي الحلقات", "التقييم", "الملاحظات"]];
      const series = (typeof state !== "undefined" && Array.isArray(state.series)) ? state.series : [];
      for (const s of series) {
        rows.push(["مسلسل", s.title || "", s.status || "", s.platform || "", s.year || "", (s.episode ?? s.currentEpisode ?? 0), s.totalEpisodes || 0, s.rating || "", s.notes || ""]);
      }
      let movies = [];
      try {
        const mv = JSON.parse(localStorage.getItem("shashati_movies_v1") || "[]");
        if (Array.isArray(mv)) movies = mv;
      } catch (err) {
        if (typeof window.shLogError === "function") window.shLogError("csvExportMovies", err);
      }
      for (const m of movies) {
        rows.push(["فيلم", m.title || "", m.status || "planned", m.platform || "", m.year || "", "", "", m.rating || m.voteAverage || "", m.notes || ""]);
      }
      const csvBody = rows.map((r) => r.map(_csvCell).join(",")).join("\r\n");
      const blob = new Blob(["\uFEFF" + csvBody], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const d = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      a.href = url;
      a.download = `shashati_library_${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (typeof showToast === "function") showToast(`تم تصدير ${series.length} مسلسلا و${movies.length} فيلما (CSV)`);
    } catch (err) {
      if (typeof window.shLogError === "function") window.shLogError("csvExport", err);
      if (typeof showToast === "function") showToast("تعذر تصدير ملف CSV");
    }
  };

  // 2) Drag-and-Drop + Touch Buttons Reorder for "Watching" list
  let _reorderDraft = [];
  let _dragIdx = -1;

  function _renderReorderList() {
    const listEl = document.getElementById("shReorderList");
    if (!listEl) return;
    if (!_reorderDraft.length) {
      listEl.innerHTML = `<div class="sh-p3-hint" style="text-align:center;padding:20px;">لا توجد مسلسلات في قائمة «أتابعه حاليا» لترتيبها.</div>`;
      return;
    }
    listEl.innerHTML = _reorderDraft.map((item, idx) => `
      <div class="sh-reorder-row" draggable="true" data-ridx="${idx}">
        <span class="sh-reorder-handle" aria-hidden="true">⋮⋮</span>
        <span class="sh-reorder-num">${idx + 1}</span>
        <span class="sh-reorder-title">${_esc(item.title)}</span>
        <span class="sh-reorder-meta">ح ${item.currentEpisode || 0}</span>
        <span class="sh-reorder-btns">
          <button type="button" data-rmove="up" data-ridx="${idx}" ${idx === 0 ? "disabled" : ""} aria-label="رفع">↑</button>
          <button type="button" data-rmove="down" data-ridx="${idx}" ${idx === _reorderDraft.length - 1 ? "disabled" : ""} aria-label="خفض">↓</button>
        </span>
      </div>`).join("");
  }

  function _moveItem(from, to) {
    if (from < 0 || to < 0 || from >= _reorderDraft.length || to >= _reorderDraft.length || from === to) return;
    const [moved] = _reorderDraft.splice(from, 1);
    _reorderDraft.splice(to, 0, moved);
    _renderReorderList();
  }

  document.addEventListener("click", (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest("#shExportFullCsvBtn")) {
      window.shExportFullCsv();
      return;
    }
    if (t.closest("#shOpenReorderBtn")) {
      if (typeof closeModal === "function") closeModal("settingsModal");
      const arr = (typeof state !== "undefined" && Array.isArray(state.series)) ? state.series : [];
      _reorderDraft = arr
        .filter((s) => s && s.status === "watching")
        .slice()
        .sort((a, b) => (Number(a.manualOrder ?? a.sourceOrder ?? 9999)) - (Number(b.manualOrder ?? b.sourceOrder ?? 9999)));
      _renderReorderList();
      if (typeof openModal === "function") openModal("shReorderModal");
      return;
    }
    const mvBtn = t.closest("[data-rmove]");
    if (mvBtn) {
      const idx = Number(mvBtn.getAttribute("data-ridx"));
      const dir = mvBtn.getAttribute("data-rmove");
      _moveItem(idx, dir === "up" ? idx - 1 : idx + 1);
      return;
    }
    if (t.closest("#shReorderSaveBtn")) {
      if (typeof state !== "undefined" && Array.isArray(state.series)) {
        const orderMap = new Map(_reorderDraft.map((item, i) => [item.id, i + 1]));
        for (const s of state.series) {
          if (orderMap.has(s.id)) {
            s.manualOrder = orderMap.get(s.id);
            s.sourceOrder = orderMap.get(s.id);
            s.updatedAt = Date.now();
          }
        }
        if (typeof saveState === "function") saveState(false);
        if (typeof renderAll === "function") renderAll();
      }
      if (typeof closeModal === "function") closeModal("shReorderModal");
      if (typeof showToast === "function") showToast("تم حفظ الترتيب اليدوي بنجاح");
    }
  });

  document.addEventListener("dragstart", (ev) => {
    const row = ev.target && ev.target.closest ? ev.target.closest("#shReorderList .sh-reorder-row") : null;
    if (!row) return;
    _dragIdx = Number(row.getAttribute("data-ridx"));
    row.classList.add("is-dragging");
    if (ev.dataTransfer) ev.dataTransfer.effectAllowed = "move";
  });
  document.addEventListener("dragover", (ev) => {
    const row = ev.target && ev.target.closest ? ev.target.closest("#shReorderList .sh-reorder-row") : null;
    if (!row || _dragIdx < 0) return;
    ev.preventDefault();
    document.querySelectorAll("#shReorderList .is-over").forEach((el) => el.classList.remove("is-over"));
    row.classList.add("is-over");
  });
  document.addEventListener("drop", (ev) => {
    const row = ev.target && ev.target.closest ? ev.target.closest("#shReorderList .sh-reorder-row") : null;
    if (!row || _dragIdx < 0) return;
    ev.preventDefault();
    const toIdx = Number(row.getAttribute("data-ridx"));
    _moveItem(_dragIdx, toIdx);
    _dragIdx = -1;
  });
  document.addEventListener("dragend", () => {
    _dragIdx = -1;
    document.querySelectorAll("#shReorderList .is-dragging, #shReorderList .is-over").forEach((el) => el.classList.remove("is-dragging", "is-over"));
  });
})();


// === Mega Phase 2: Binge Planner & Next Similar Suggestions ===
(function () {
  function _esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.shSuggestNextSimilar = function (target) {
    if (!target || typeof state === "undefined" || !Array.isArray(state.series)) return [];
    const plat = (target.platform || "").toLowerCase();
    const gWords = String(target.genres || target.genre || "").toLowerCase().split(/[,،/\s]+/).filter((w) => w.length > 2);
    const franchise = (target.franchise || "").toLowerCase();
    return state.series
      .filter((s) => s && s.id !== target.id && (s.status === "planned" || s.status === "watching"))
      .map((s) => {
        let score = Number(s.rating || 0) * 0.25;
        if (franchise && (s.franchise || "").toLowerCase() === franchise) score += 8;
        if (plat && (s.platform || "").toLowerCase() === plat) score += 3;
        const sg = String(s.genres || s.genre || "").toLowerCase();
        for (const w of gWords) if (sg.includes(w)) score += 2;
        if (s.status === "planned") score += 1;
        return { s, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.s);
  };

  function _populateBingeSelect() {
    const sel = document.getElementById("shBingeSeriesSel");
    if (!sel || typeof state === "undefined" || !Array.isArray(state.series)) return;
    const list = state.series
      .filter((s) => s && s.status !== "completed")
      .slice()
      .sort((a, b) => (a.status === "watching" ? -1 : 1) - (b.status === "watching" ? -1 : 1));
    sel.innerHTML = list.length
      ? list.map((s) => `<option value="${_esc(s.id)}">${_esc(s.title)} (${(s.episode ?? s.currentEpisode ?? 0)}/${s.totalEpisodes || "؟"})</option>`).join("")
      : `<option value="">لا توجد مسلسلات غير مكتملة</option>`;
  }

  function _renderBingeCalc() {
    const sel = document.getElementById("shBingeSeriesSel");
    const pace = Math.max(1, Number(document.getElementById("shBingePace")?.value || 2));
    const runtime = Math.max(5, Number(document.getElementById("shBingeRuntime")?.value || 45));
    const kpis = document.getElementById("shBingeKpis");
    const nextEl = document.getElementById("shBingeNextList");
    if (!sel || !kpis || !nextEl) return;
    const s = (typeof state !== "undefined" && Array.isArray(state.series)) ? state.series.find((x) => String(x.id) === String(sel.value)) : null;
    if (!s) {
      kpis.innerHTML = "";
      nextEl.innerHTML = `<div class="sh-p3-hint">أضف مسلسلا غير مكتمل أولا لحساب الخطة.</div>`;
      return;
    }
    const cur = Number((s.episode ?? s.currentEpisode ?? 0));
    const tot = Number(s.totalEpisodes || 0);
    const rem = tot > cur ? (tot - cur) : (tot === 0 ? 10 : 0);
    const totalMins = rem * runtime;
    const hours = (totalMins / 60).toFixed(1);
    const days = Math.max(1, Math.ceil(rem / pace));
    const endDate = new Date(Date.now() + days * 86400000);
    const pad = (n) => String(n).padStart(2, "0");
    const endStr = `${endDate.getFullYear()}-${pad(endDate.getMonth() + 1)}-${pad(endDate.getDate())}`;
    kpis.innerHTML = `
      <div class="sh-health-kpi"><strong>${rem}</strong><span>حلقة متبقية${tot === 0 ? "*" : ""}</span></div>
      <div class="sh-health-kpi"><strong>${hours}</strong><span>ساعة مشاهدة</span></div>
      <div class="sh-health-kpi"><strong>${days} يوم</strong><span>حتى ${endStr}</span></div>`;

    const recs = window.shSuggestNextSimilar(s);
    nextEl.innerHTML = recs.length
      ? recs.map((r) => `
          <div class="sh-health-row">
            <div style="min-width:0;">
              <div class="sh-health-row-title">${_esc(r.title)}</div>
              <div class="sh-health-row-meta">${_esc(r.platform || "بلا منصة")} · ★ ${Number(r.rating || 0).toFixed(1)}</div>
            </div>
            <button type="button" class="btn btn-sm" data-sh-binge-open="${_esc(r.id)}">فتح</button>
          </div>`).join("")
      : `<div class="sh-p3-hint">لا توجد أعمال مقترحة مطابقة حاليا.</div>`;
  }

  document.addEventListener("click", (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest("#shOpenBingeBtn")) {
      if (typeof closeModal === "function") closeModal("settingsModal");
      _populateBingeSelect();
      _renderBingeCalc();
      if (typeof openModal === "function") openModal("shBingeModal");
      return;
    }
    const openRec = t.closest("[data-sh-binge-open]");
    if (openRec) {
      const id = openRec.getAttribute("data-sh-binge-open");
      if (typeof closeModal === "function") closeModal("shBingeModal");
      if (id && typeof openEditModal === "function") openEditModal(id);
    }
  });
  ["shBingeSeriesSel", "shBingePace", "shBingeRuntime"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", _renderBingeCalc);
    document.getElementById(id)?.addEventListener("input", _renderBingeCalc);
  });
})();
// === Mega Phase 3: LocalStorage Usage Indicator ===
(function () {
  const EST_QUOTA_BYTES = 5 * 1024 * 1024; // ~5 MB typical browser quota
  function fmtBytes(bytes) {
    if (bytes < 1024) return bytes + " بايت";
    const kb = bytes / 1024;
    if (kb < 1024) return (kb < 10 ? kb.toFixed(1) : Math.round(kb)) + " ك.ب";
    return (kb / 1024).toFixed(2) + " م.ب";
  }

  window.shUpdateStorageUsage = function () {
    const pctEl = document.getElementById("shStoragePct");
    const fillEl = document.getElementById("shStorageFill");
    const trackEl = document.getElementById("shStorageTrack");
    const sizeEl = document.getElementById("shStorageSizeText");
    const keysEl = document.getElementById("shStorageKeysText");
    if (!pctEl || !fillEl || !sizeEl || !keysEl) return;
    try {
      let totalBytes = 0;
      let keyCount = 0;
      let topKey = "";
      let topBytes = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        const v = localStorage.getItem(k) || "";
        const b = (k.length + v.length) * 2;
        totalBytes += b;
        keyCount++;
        if (b > topBytes) {
          topBytes = b;
          topKey = k;
        }
      }
      const pct = Math.min(100, Math.round((totalBytes / EST_QUOTA_BYTES) * 1000) / 10);
      const pctLabel = (pct < 1 && totalBytes > 0 ? pct.toFixed(1) : Math.round(pct)) + "%";
      pctEl.textContent = pctLabel;
      fillEl.style.width = Math.max(pct > 0 ? 1.5 : 0, Math.min(100, pct)) + "%";
      fillEl.classList.toggle("is-warn", pct >= 60 && pct < 85);
      fillEl.classList.toggle("is-danger", pct >= 85);
      if (trackEl) trackEl.setAttribute("aria-valuenow", String(Math.round(pct)));
      sizeEl.textContent = `${fmtBytes(totalBytes)} من ~5 م.ب`;
      keysEl.textContent = topKey
        ? `${keyCount} مفتاح • الأكبر: ${topKey} (${fmtBytes(topBytes)})`
        : `${keyCount} مفتاح`;
    } catch (err) {
      if (typeof window.shLogError === "function") window.shLogError("storageUsage", err);
    }
  };

  if (typeof window.shUpdateLocalBackupSummary === "function" && !window.shUpdateLocalBackupSummary._shStorageHooked) {
    const _origBackupSummary = window.shUpdateLocalBackupSummary;
    const wrapped = function (...args) {
      const res = _origBackupSummary.apply(this, args);
      window.shUpdateStorageUsage();
      return res;
    };
    wrapped._shStorageHooked = true;
    window.shUpdateLocalBackupSummary = wrapped;
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest("#shStorageRefreshBtn") || t.closest('[data-tab="panel-local"]') || t.closest("#settingsBtn")) {
      setTimeout(window.shUpdateStorageUsage, 40);
    }
  });
  window.addEventListener("storage", () => setTimeout(window.shUpdateStorageUsage, 60));
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(window.shUpdateStorageUsage, 120));
  } else {
    setTimeout(window.shUpdateStorageUsage, 120);
  }
})();
// === Mega Phase 4: Ratings Distribution (1-10) & Weekly Activity Comparison ===
(function () {
  let _histScope = "all"; // all | series | movies

  function _getMoviesList() {
    try {
      if (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) return _mvState.movies;
      const raw = JSON.parse(localStorage.getItem("shashati_movies_v1") || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      if (typeof window.shLogError === "function") window.shLogError("p4MoviesRead", e);
      return [];
    }
  }

  function _buildRatingsData(scope) {
    const counts = Array(10).fill(0);
    let total = 0;
    let sum = 0;
    const includeSeries = scope === "all" || scope === "series";
    const includeMovies = scope === "all" || scope === "movies";
    const items = [];
    if (includeSeries && typeof state !== "undefined" && Array.isArray(state.series)) items.push(...state.series);
    if (includeMovies) items.push(..._getMoviesList());
    for (const it of items) {
      const r = Number(it && it.rating);
      if (!r || r <= 0) continue;
      const bucket = Math.min(10, Math.max(1, Math.round(r)));
      counts[bucket - 1]++;
      total++;
      sum += r;
    }
    const maxCnt = Math.max(1, ...counts);
    const avg = total ? (sum / total).toFixed(2) : "—";
    return { counts, maxCnt, total, avg };
  }

  function _buildWeeklyData() {
    const hist = (typeof loadHistory === "function") ? loadHistory() : (() => {
      try {
        const raw = JSON.parse(localStorage.getItem("shashati_history_v1") || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch (e) {
        if (typeof window.shLogError === "function") window.shLogError("p4HistRead", e);
        return [];
      }
    })();
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const DAY = 24 * 60 * 60 * 1000;
    const curDays = Array(7).fill(0);
    const prevDays = Array(7).fill(0);
    let curTotal = 0;
    let prevTotal = 0;
    for (const h of hist) {
      if (!h || !h.at) continue;
      const t = new Date(h.at).getTime();
      if (isNaN(t)) continue;
      const diffDays = Math.floor((todayStart - t) / DAY);
      if (t >= todayStart) {
        curDays[6]++;
        curTotal++;
      } else if (diffDays >= 0 && diffDays < 6) {
        curDays[5 - diffDays]++;
        curTotal++;
      } else if (diffDays >= 6 && diffDays < 13) {
        prevDays[12 - diffDays]++;
        prevTotal++;
      }
    }
    const maxDay = Math.max(1, ...curDays, ...prevDays);
    const delta = curTotal - prevTotal;
    const dayLabels = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(todayStart - i * DAY);
      dayLabels.push(d.toLocaleDateString("ar-SA", { weekday: "short" }));
    }
    return { curDays, prevDays, curTotal, prevTotal, maxDay, delta, dayLabels };
  }

  window.shRenderPhase4Analytics = function () {
    const body = document.querySelector("#unifiedStatsModal .modal-body") || document.getElementById("statsModalBody");
    if (!body) return;
    let root = document.getElementById("shPhase4Analytics");
    if (!root) {
      root = document.createElement("div");
      root.id = "shPhase4Analytics";
      root.className = "sh-p4-analytics";
      body.appendChild(root);
    }
    const rd = _buildRatingsData(_histScope);
    const wk = _buildWeeklyData();
    const deltaCls = wk.delta > 0 ? "is-up" : (wk.delta < 0 ? "is-down" : "");
    const deltaText = wk.delta > 0 ? `▲ +${wk.delta}` : (wk.delta < 0 ? `▼ ${wk.delta}` : "متعادل");

    root.innerHTML = `
      <div class="sh-p4-card">
        <div class="sh-p4-head">
          <div>
            <div class="sh-p4-title">توزيع التقييمات (1–10)</div>
            <div class="sh-p4-sub">عدد الأعمال المقيّمة: ${rd.total} • المتوسط: ${rd.avg}</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <div class="sh-p4-pills" role="group" aria-label="تصفية توزيع التقييمات">
              <button type="button" class="sh-p4-pill ${_histScope === "all" ? "active" : ""}" data-p4scope="all">الكل</button>
              <button type="button" class="sh-p4-pill ${_histScope === "series" ? "active" : ""}" data-p4scope="series">مسلسلات</button>
              <button type="button" class="sh-p4-pill ${_histScope === "movies" ? "active" : ""}" data-p4scope="movies">أفلام</button>
            </div>
            <button type="button" class="btn btn-sm" id="shPrintStatsBtn">طباعة</button>
          </div>
        </div>
        <div class="sh-hist-grid" aria-label="مخطط توزيع التقييمات">
          ${rd.counts.map((c, idx) => {
            const pct = Math.round((c / rd.maxCnt) * 100);
            return `<div class="sh-hist-col" title="تقييم ${idx + 1}: ${c} عمل">
              <span class="sh-hist-cnt">${c || ""}</span>
              <div class="sh-hist-bar-wrap"><div class="sh-hist-bar" style="height:${c ? Math.max(8, pct) : 2}%"></div></div>
              <span class="sh-hist-lbl">${idx + 1}</span>
            </div>`;
          }).join("")}
        </div>
      </div>

      <div class="sh-p4-card">
        <div class="sh-p4-head">
          <div>
            <div class="sh-p4-title">مقارنة النشاط الأسبوعي</div>
            <div class="sh-p4-sub">آخر 7 أيام مقارنة بالأيام السبعة التي سبقتها</div>
          </div>
          <div class="sh-wk-legend">
            <span><i class="sh-wk-dot" style="background:var(--accent)"></i>هذا الأسبوع</span>
            <span><i class="sh-wk-dot" style="background:rgba(148,163,184,0.45)"></i>الأسبوع الماضي</span>
          </div>
        </div>
        <div class="sh-wk-kpis">
          <div class="sh-wk-kpi"><span class="sh-wk-val">${wk.curTotal}</span><span class="sh-wk-lbl">هذا الأسبوع</span></div>
          <div class="sh-wk-kpi"><span class="sh-wk-val">${wk.prevTotal}</span><span class="sh-wk-lbl">الأسبوع الماضي</span></div>
          <div class="sh-wk-kpi"><span class="sh-wk-val ${deltaCls}">${deltaText}</span><span class="sh-wk-lbl">الفرق</span></div>
        </div>
        <div class="sh-wk-bars" aria-label="مخطط النشاط الأسبوعي">
          ${wk.curDays.map((cur, i) => {
            const prev = wk.prevDays[i];
            const curPct = cur ? Math.max(10, Math.round((cur / wk.maxDay) * 100)) : 2;
            const prevPct = prev ? Math.max(10, Math.round((prev / wk.maxDay) * 100)) : 2;
            return `<div class="sh-wk-day" title="${wk.dayLabels[i]} — هذا الأسبوع: ${cur} | الأسبوع الماضي: ${prev}">
              <div class="sh-wk-pair">
                <div class="sh-wk-bar-cur" style="height:${curPct}%"></div>
                <div class="sh-wk-bar-prev" style="height:${prevPct}%"></div>
              </div>
              <span class="sh-hist-lbl">${wk.dayLabels[i]}</span>
            </div>`;
          }).join("")}
        </div>
      </div>
    `;
  };

  if (typeof renderStatsModal === "function" && !renderStatsModal._shP4Hooked) {
    const _origRenderStatsModal = renderStatsModal;
    renderStatsModal = function (...args) {
      const r = _origRenderStatsModal.apply(this, args);
      window.shRenderPhase4Analytics();
      return r;
    };
    renderStatsModal._shP4Hooked = true;
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const pill = t.closest("[data-p4scope]");
    if (pill) {
      _histScope = pill.getAttribute("data-p4scope") || "all";
      window.shRenderPhase4Analytics();
      return;
    }
    if (t.closest("#shPrintStatsBtn")) {
      window.print();
      return;
    }
    if (t.closest("#openStatsBtn") || t.closest("#openUnifiedStatsBtn")) {
      setTimeout(window.shRenderPhase4Analytics, 40);
    }
  });
})();
// === Mega Phase 5: Touch Undo/Redo Controls & Night-Dim Poster Focus Mode ===
(function () {
  function _readNightDimPref() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return false;
      const p = JSON.parse(raw);
      return Boolean(p && p.nightDim);
    } catch (e) {
      if (typeof window.shLogError === "function") window.shLogError("nightDimRead", e);
      return false;
    }
  }

  function _saveNightDimPref(enabled) {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      const p = raw ? JSON.parse(raw) : {};
      if (p && typeof p === "object") {
        p.nightDim = Boolean(enabled);
        localStorage.setItem(PREFS_KEY, JSON.stringify(p));
      }
      if (typeof prefs !== "undefined" && prefs && typeof prefs === "object") {
        prefs.nightDim = Boolean(enabled);
      }
    } catch (e) {
      if (typeof window.shLogError === "function") window.shLogError("nightDimSave", e);
    }
  }

  window.shApplyNightDim = function (enabled, persist) {
    const on = Boolean(enabled);
    document.body.classList.toggle("sh-night-dim", on);
    const tog = document.getElementById("shNightDimToggle");
    if (tog) tog.checked = on;
    const qbtn = document.getElementById("shNightDimQuickBtn");
    if (qbtn) {
      qbtn.classList.toggle("is-active", on);
      qbtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    if (persist) _saveNightDimPref(on);
  };

  window.shUpdateUndoBar = function () {
    const bar = document.getElementById("shMobileUndoBar");
    const uBtn = document.getElementById("shUndoTouchBtn");
    const rBtn = document.getElementById("shRedoTouchBtn");
    const uCnt = document.getElementById("shUndoCnt");
    const rCnt = document.getElementById("shRedoCnt");
    if (!bar || !uBtn || !rBtn) return;
    const st = (typeof window.shUndoStats === "function") ? window.shUndoStats() : { undo: 0, redo: 0 };
    const hasAny = (st.undo > 0 || st.redo > 0);
    bar.hidden = !hasAny;
    uBtn.disabled = st.undo === 0;
    rBtn.disabled = st.redo === 0;
    if (uCnt) uCnt.textContent = String(st.undo);
    if (rCnt) rCnt.textContent = String(st.redo);
  };

  // Hook saveState, shUndo, shRedo so touch bar stays live
  if (typeof saveState === "function" && !saveState._shUndoBarHooked) {
    const _origSave = saveState;
    saveState = function (...args) {
      const r = _origSave.apply(this, args);
      setTimeout(window.shUpdateUndoBar, 20);
      return r;
    };
    saveState._shUndoBarHooked = true;
  }
  if (typeof window.shUndo === "function" && !window.shUndo._shBarHooked) {
    const _origUndo = window.shUndo;
    const wrappedUndo = function (...args) {
      const r = _origUndo.apply(this, args);
      setTimeout(window.shUpdateUndoBar, 10);
      return r;
    };
    wrappedUndo._shBarHooked = true;
    window.shUndo = wrappedUndo;
  }
  if (typeof window.shRedo === "function" && !window.shRedo._shBarHooked) {
    const _origRedo = window.shRedo;
    const wrappedRedo = function (...args) {
      const r = _origRedo.apply(this, args);
      setTimeout(window.shUpdateUndoBar, 10);
      return r;
    };
    wrappedRedo._shBarHooked = true;
    window.shRedo = wrappedRedo;
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest("#shUndoTouchBtn")) {
      if (typeof window.shUndo === "function") window.shUndo();
      return;
    }
    if (t.closest("#shRedoTouchBtn")) {
      if (typeof window.shRedo === "function") window.shRedo();
      return;
    }
    if (t.closest("#shNightDimQuickBtn")) {
      const next = !document.body.classList.contains("sh-night-dim");
      window.shApplyNightDim(next, true);
      if (typeof showToast === "function") showToast(next ? "تم تفعيل وضع التركيز الليلي" : "تم إيقاف وضع التركيز الليلي");
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t && t.id === "shNightDimToggle") {
      window.shApplyNightDim(Boolean(t.checked), true);
      if (typeof showToast === "function") showToast(t.checked ? "تم تفعيل وضع التركيز الليلي" : "تم إيقاف وضع التركيز الليلي");
    }
  });

  const initP5 = () => {
    window.shApplyNightDim(_readNightDimPref(), false);
    window.shUpdateUndoBar();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(initP5, 80));
  } else {
    setTimeout(initP5, 80);
  }
})();
// === Color Mode Switcher (Dark / Light / OLED) ===
document.addEventListener("click", (e) => {
  const btn = e.target && e.target.closest ? e.target.closest("[data-mode-pick]") : null;
  if (!btn) return;
  const mode = btn.getAttribute("data-mode-pick");
  if (!mode || !["dark", "light", "oled"].includes(mode)) return;
  prefs.colorMode = mode;
  if (typeof savePrefs === "function") savePrefs();
  if (typeof applyPrefs === "function") applyPrefs();
  const labels = { dark: "الوضع الليلي", light: "الوضع النهاري", oled: "وضع OLED الأسود" };
  if (typeof showToast === "function") showToast(`تم التبديل إلى ${labels[mode]}`);
});
// === Lite Mode Polish Phase 1 Events ===
document.addEventListener("click", (e) => {
  const t = e.target;
  if (!t || !t.closest) return;
  const mb = t.closest("[data-lite-media]");
  if (mb) {
    _liteMedia = mb.getAttribute("data-lite-media") === "movies" ? "movies" : "series";
    _liteFilter = "all";
    _litePlatform = "ALL";
    renderLiteAppLayout();
    return;
  }
  const mt = t.closest("[data-lite-mv-toggle]");
  if (mt) {
    e.stopPropagation();
    const id = mt.getAttribute("data-lite-mv-toggle");
    const movies = _liteGetMovies();
    const mv = movies.find((x) => String(x.id) === String(id));
    if (mv) {
      const done = mv.status === "watched" || mv.status === "completed";
      mv.status = done ? "planned" : "watched";
      mv.updatedAt = Date.now();
      _liteSaveMovies(movies);
      renderLiteAppLayout();
      if (typeof showToast === "function") showToast(done ? `أُعيد «${mv.title}» إلى قائمة الانتظار` : `تم تحديد «${mv.title}» كمشاهد`);
    }
  }
});
// === Lite Mode Polish Phase 2: -1 Quick Step, Haptics & Swipe Gestures ===
(function () {
  function _liteVibrate(ms) {
    try { if (navigator && typeof navigator.vibrate === "function") navigator.vibrate(ms || 14); }
    catch (e) { if (typeof window.shLogError === "function") window.shLogError("liteVibrate", e); }
  }

  function _liteAdjustEp(id, delta) {
    if (typeof state === "undefined" || !Array.isArray(state.series)) return;
    const s = state.series.find((x) => String(x.id) === String(id));
    if (!s) return;
    const cur = Number(s.episode) || 0;
    const next = Math.max(0, cur + delta);
    if (next === cur) return;
    const _swNow = Date.now();
    s.episode = next;
    s.updatedAt = _swNow;
    s.sourceOrder = _swNow;
    if (delta > 0 && (s.status === "planned" || s.status === "paused")) s.status = "watching";
    if (typeof pushHistory === "function") pushHistory(s, delta > 0 ? "زيادة حلقة (+1)" : "تراجع حلقة (-1)");
    if (delta > 0 && typeof recordWatchStreak === "function") recordWatchStreak();
    if (typeof saveState === "function") saveState();
    if (typeof prefs !== "undefined" && prefs.gistAutoSync && prefs.gistToken && typeof scheduleGistPush === "function") scheduleGistPush();
    _liteVibrate(delta > 0 ? 16 : 10);
    if (typeof renderAll === "function") renderAll();
    else if (typeof renderLiteAppLayout === "function") renderLiteAppLayout();
    const escId = (typeof CSS !== "undefined" && CSS.escape) ? CSS.escape(String(id)) : String(id).replace(/"/g, '\"');
    const row = document.querySelector(`.lite-row[data-cwopen="${escId}"]`);
    if (row) {
      row.classList.add("is-pulse");
      if (row._pulseTimer) clearTimeout(row._pulseTimer);
      row._pulseTimer = setTimeout(() => row.classList.remove("is-pulse"), 260);
    }
    if (typeof showToast === "function") {
      showToast(delta > 0 ? `تم تسجيل الحلقة ${next} من «${s.title}»` : `تم التراجع إلى الحلقة ${next} في «${s.title}»`);
    }
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const mBtn = t.closest("[data-lite-minus]");
    if (mBtn) {
      e.stopPropagation();
      e.preventDefault();
      if (!mBtn.disabled) _liteAdjustEp(mBtn.getAttribute("data-lite-minus"), -1);
      return;
    }
    const pBtn = t.closest("[data-lite-plus]");
    if (pBtn) _liteVibrate(14);
    const mvBtn = t.closest("[data-lite-mv-toggle]");
    if (mvBtn) _liteVibrate(12);
  });

  // Swipe gestures on .lite-row[data-cwopen]
  let swipeRow = null;
  let startX = 0, startY = 0, dx = 0, activeSwipe = false;

  document.addEventListener("touchstart", (e) => {
    if (document.documentElement.dataset.layout !== "lite") return;
    const row = e.target && e.target.closest ? e.target.closest(".lite-row[data-cwopen]") : null;
    if (!row || e.target.closest("button")) return;
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    swipeRow = row;
    startX = touch.clientX;
    startY = touch.clientY;
    dx = 0;
    activeSwipe = false;
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!swipeRow) return;
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    const mx = touch.clientX - startX;
    const my = touch.clientY - startY;
    if (!activeSwipe) {
      if (Math.abs(my) > Math.abs(mx) * 0.85 && Math.abs(my) > 10) {
        swipeRow = null;
        return;
      }
      if (Math.abs(mx) > 14) {
        activeSwipe = true;
        swipeRow.classList.add("is-swiping");
      }
    }
    if (activeSwipe) {
      dx = Math.max(-110, Math.min(110, mx));
      swipeRow.style.transform = `translateX(${dx}px)`;
      swipeRow.classList.toggle("is-swipe-plus", dx <= -36);
      swipeRow.classList.toggle("is-swipe-minus", dx >= 36);
    }
  }, { passive: true });

  document.addEventListener("touchend", () => {
    if (!swipeRow) return;
    const row = swipeRow;
    const id = row.getAttribute("data-cwopen");
    const finalDx = dx;
    row.style.transform = "";
    row.classList.remove("is-swiping", "is-swipe-plus", "is-swipe-minus");
    swipeRow = null;
    activeSwipe = false;
    dx = 0;
    if (Math.abs(finalDx) >= 68 && id) {
      _liteAdjustEp(id, finalDx < 0 ? 1 : -1);
    }
  }, { passive: true });
})();
// === Lite Mode Polish Phase 3: Auto Scroll-to-Top Button ===
(function () {
  function _syncLiteScrollTop() {
    const btn = document.getElementById("liteScrollTopBtn");
    if (!btn) return;
    const isLite = document.documentElement.dataset.layout === "lite";
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    btn.hidden = !(isLite && y > 320);
  }
  window.addEventListener("scroll", _syncLiteScrollTop, { passive: true });
  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("#liteScrollTopBtn") : null;
    if (btn) window.scrollTo({ top: 0, behavior: "smooth" });
  });
  _syncLiteScrollTop();
})();
// === Universal Mobile Scroll-to-Top (Classic & Studio layouts) ===
(function () {
  function _ensureBtn() {
    let btn = document.getElementById("shGlobalScrollTop");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "shGlobalScrollTop";
      btn.className = "sh-global-scroll-top sh-no-print";
      btn.setAttribute("aria-label", "العودة للأعلى");
      btn.title = "العودة للأعلى";
      btn.textContent = "↑";
      btn.hidden = true;
      btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
      document.body.appendChild(btn);
    }
    return btn;
  }
  function _sync() {
    const btn = _ensureBtn();
    const isLite = document.documentElement.dataset.layout === "lite";
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    btn.hidden = isLite || y <= 420;
  }
  window.addEventListener("scroll", _sync, { passive: true });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _sync);
  } else {
    _sync();
  }
})();
// === Mobile Plan Phase 1: Swipe-Down-to-Close Bottom Sheets ===
(function () {
  let backdrop = null;
  let modal = null;
  let startY = 0;
  let startX = 0;
  let startTime = 0;
  let dy = 0;
  let dragging = false;

  function _isMobile() {
    return window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
  }

  document.addEventListener("touchstart", (e) => {
    if (!_isMobile()) return;
    const t = e.target;
    if (!t || !t.closest) return;
    // Do not hijack button/input/select taps inside header/modal
    if (t.closest("button, input, select, textarea, a, label")) return;
    const bd = t.closest(".modal-backdrop.open");
    if (!bd || bd.id === "pinLockOverlay" || bd.id === "shActionDialogModal") return;
    const m = bd.querySelector(":scope > .modal");
    if (!m) return;
    // Allow drag from any modal header OR from top of #editModal / #discoverDetailModal / scrolled-to-top modal body
    const inHeader = Boolean(t.closest(".modal-head, .hybrid-top-row, .hybrid-poster-col, .dd-top, .dd-poster-wrap"));
    if (!inHeader) {
      const scroller = t.closest(".modal-body, .modal-hybrid, .dd-modal, .modal") || m;
      if (scroller && scroller.scrollTop > 2) return;
      if (m.scrollTop > 2) return;
      // Only start body-swipe from top 220px of the visible modal to avoid fighting inner scrolling
      const rect = m.getBoundingClientRect();
      const firstTouch = e.touches && e.touches[0];
      if (!firstTouch || (firstTouch.clientY - rect.top) > 220) return;
    }
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    backdrop = bd;
    modal = m;
    startY = touch.clientY;
    startX = touch.clientX;
    startTime = Date.now();
    dy = 0;
    dragging = false;
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!modal || !backdrop) return;
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    const my = touch.clientY - startY;
    const mx = touch.clientX - startX;
    if (!dragging) {
      if (my < 6 || Math.abs(mx) > Math.abs(my) * 1.1) return;
      dragging = true;
      modal.classList.add("is-sheet-dragging");
    }
    dy = Math.max(0, my);
    modal.style.transform = `translateY(${dy}px)`;
    const fade = Math.max(0.25, 1 - dy / 340);
    backdrop.style.opacity = String(fade);
  }, { passive: true });

  document.addEventListener("touchend", () => {
    if (!modal || !backdrop) return;
    const bd = backdrop;
    const m = modal;
    const finalDy = dy;
    const elapsed = Math.max(1, Date.now() - startTime);
    const vel = finalDy / elapsed;
    const wasDragging = dragging;
    backdrop = null;
    modal = null;
    dragging = false;
    dy = 0;

    m.classList.remove("is-sheet-dragging");
    if (!wasDragging) return;

    const shouldClose = finalDy >= 90 || (finalDy >= 48 && vel > 0.55);
    if (shouldClose) {
      m.style.transform = "translateY(100%)";
      bd.style.opacity = "0";
      setTimeout(() => {
        m.style.transform = "";
        bd.style.opacity = "";
        if (!bd.classList.contains("open")) return;
        if (bd.id && typeof closeModal === "function") {
          closeModal(bd.id);
        } else {
          const closeBtn = bd.querySelector(".modal-close");
          if (closeBtn) closeBtn.click();
          else bd.classList.remove("open");
        }
      }, 170);
    } else {
      m.style.transform = "";
      bd.style.opacity = "";
    }
  }, { passive: true });

  document.addEventListener("touchcancel", () => {
    if (!modal || !backdrop) return;
    modal.classList.remove("is-sheet-dragging");
    modal.style.transform = "";
    backdrop.style.opacity = "";
    backdrop = null;
    modal = null;
    dragging = false;
    dy = 0;
  }, { passive: true });
})();
// === Mobile Plan Phase 2: Long-Press Quick Action Sheet ===
(function () {
  let _timer = null;
  let _sx = 0, _sy = 0;
  let _cur = null; // { kind: 'series'|'movie', item }

  function _vib(ms) {
    try { if (navigator && typeof navigator.vibrate === "function") navigator.vibrate(ms || 16); }
    catch (e) { if (typeof window.shLogError === "function") window.shLogError("qsheetVib", e); }
  }

  function _ensureSheet() {
    let bd = document.getElementById("shQuickSheet");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "shQuickSheet";
      bd.className = "sh-qsheet-backdrop sh-no-print";
      bd.setAttribute("role", "dialog");
      bd.setAttribute("aria-modal", "true");
      bd.innerHTML = `<div class="sh-qsheet">
        <div class="sh-qsheet-handle"></div>
        <div class="sh-qsheet-head">
          <div class="sh-qsheet-title" id="shQsTitle"></div>
          <div class="sh-qsheet-sub" id="shQsSub"></div>
        </div>
        <div class="sh-qsheet-grid" id="shQsActions"></div>
        <button type="button" class="sh-qsheet-cancel" id="shQsClose">إغلاق</button>
      </div>`;
      bd.addEventListener("click", (e) => {
        if (e.target === bd || e.target.closest("#shQsClose")) _close();
      });
      document.body.appendChild(bd);
    }
    return bd;
  }

  function _close() {
    const bd = document.getElementById("shQuickSheet");
    if (bd) bd.classList.remove("open");
    _cur = null;
  }

  function _findTarget(el) {
    if (!el || !el.closest) return null;
    if (el.closest("button, input, select, textarea, a")) return null;
    const mvCard = el.closest("[data-lite-mv], .mv-card[data-id], [data-mv-open]");
    if (mvCard) {
      const id = mvCard.getAttribute("data-lite-mv") || mvCard.getAttribute("data-id") || mvCard.getAttribute("data-mv-open");
      const list = (typeof _liteGetMovies === "function") ? _liteGetMovies() : (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies) ? _mvState.movies : []);
      const mv = list.find((x) => String(x.id) === String(id));
      if (mv) return { kind: "movie", item: mv };
    }
    const srCard = el.closest(".lite-row[data-cwopen], [data-cwopen], .series-card[data-id], .card[data-id]");
    if (srCard && typeof state !== "undefined" && Array.isArray(state.series)) {
      const id = srCard.getAttribute("data-cwopen") || srCard.getAttribute("data-id");
      const s = state.series.find((x) => String(x.id) === String(id));
      if (s) return { kind: "series", item: s };
    }
    return null;
  }

  function _open(target) {
    _cur = target;
    const bd = _ensureSheet();
    const titleEl = document.getElementById("shQsTitle");
    const subEl = document.getElementById("shQsSub");
    const grid = document.getElementById("shQsActions");
    const it = target.item;
    titleEl.textContent = it.title || "";

    if (target.kind === "movie") {
      const done = it.status === "watched" || it.status === "completed";
      subEl.textContent = done ? "فيلم • تمت المشاهدة" : "فيلم • في الانتظار";
      grid.innerHTML = `
        <button type="button" class="sh-qsheet-btn is-primary is-wide" data-qs-act="mv-toggle">${done ? "إرجاع إلى قائمة الانتظار" : "تحديد كمشاهد"}</button>
        <button type="button" class="sh-qsheet-btn is-wide" data-qs-act="share">مشاركة العمل</button>`;
    } else {
      const ep = Number(it.episode) || 0;
      const se = Number(it.season) || 1;
      const isDone = it.status === "completed";
      subEl.textContent = `مسلسل • الموسم ${se} • الحلقة ${ep}`;
      grid.innerHTML = `
        <button type="button" class="sh-qsheet-btn is-primary" data-qs-act="ep-plus">+1 حلقة</button>
        <button type="button" class="sh-qsheet-btn" data-qs-act="ep-minus"${ep <= 0 ? " disabled" : ""}>-1 حلقة</button>
        <button type="button" class="sh-qsheet-btn" data-qs-act="toggle-done">${isDone ? "إعادة لأتابعه" : "تحديد كمكتمل"}</button>
        <button type="button" class="sh-qsheet-btn" data-qs-act="pause">إيقاف مؤقت</button>
        <button type="button" class="sh-qsheet-btn" data-qs-act="share">مشاركة</button>
        <button type="button" class="sh-qsheet-btn" data-qs-act="edit">فتح التعديل</button>`;
    }
    _vib(18);
    bd.classList.add("open");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-qs-act]") : null;
    if (!btn || !_cur) return;
    const act = btn.getAttribute("data-qs-act");
    const { kind, item } = _cur;
    _close();

    if (act === "share") {
      if (typeof window.shShareItem === "function") window.shShareItem(item);
      else if (navigator.share) navigator.share({ title: item.title || "شاشتي", text: item.title || "" }).catch((err) => { if (typeof window.shLogError === "function") window.shLogError("qsShare", err); });
      return;
    }

    if (kind === "movie" && act === "mv-toggle") {
      const list = (typeof _liteGetMovies === "function") ? _liteGetMovies() : [];
      const mv = list.find((x) => String(x.id) === String(item.id));
      if (mv) {
        const done = mv.status === "watched" || mv.status === "completed";
        mv.status = done ? "planned" : "watched";
        mv.updatedAt = Date.now();
        if (typeof _liteSaveMovies === "function") _liteSaveMovies(list);
        if (typeof renderAll === "function") renderAll();
        if (typeof renderLiteAppLayout === "function") renderLiteAppLayout();
        if (typeof showToast === "function") showToast(done ? `أُعيد «${mv.title}» للانتظار` : `تم تحديد «${mv.title}» كمشاهد`);
      }
      return;
    }

    if (kind === "series") {
      if (act === "ep-plus" || act === "ep-minus") {
        const delta = act === "ep-plus" ? 1 : -1;
        const _qsNow = Date.now();
        item.episode = Math.max(0, (Number(item.episode) || 0) + delta);
        item.updatedAt = _qsNow;
        item.sourceOrder = _qsNow;
        if (delta > 0 && (item.status === "planned" || item.status === "paused")) item.status = "watching";
        if (typeof pushHistory === "function") pushHistory(item, delta > 0 ? "زيادة حلقة (+1)" : "تراجع حلقة (-1)");
        if (typeof saveState === "function") saveState();
        if (typeof renderAll === "function") renderAll();
        if (typeof renderLiteAppLayout === "function") renderLiteAppLayout();
        if (typeof showToast === "function") showToast(`الحلقة الحالية من «${item.title}»: ${item.episode}`);
      } else if (act === "toggle-done") {
        const _qdNow = Date.now();
        item.status = item.status === "completed" ? "watching" : "completed";
        item.updatedAt = _qdNow;
        item.sourceOrder = _qdNow;
        if (typeof saveState === "function") saveState();
        if (typeof renderAll === "function") renderAll();
        if (typeof renderLiteAppLayout === "function") renderLiteAppLayout();
        if (typeof showToast === "function") showToast(item.status === "completed" ? `اكتمل «${item.title}»` : `أُعيد «${item.title}» إلى أتابعه`);
      } else if (act === "pause") {
        const _qpNow = Date.now();
        item.status = "paused";
        item.updatedAt = _qpNow;
        item.sourceOrder = _qpNow;
        if (typeof saveState === "function") saveState();
        if (typeof renderAll === "function") renderAll();
        if (typeof renderLiteAppLayout === "function") renderLiteAppLayout();
        if (typeof showToast === "function") showToast(`أُوقف «${item.title}» مؤقتا`);
      } else if (act === "edit") {
        if (typeof openEditModal === "function") openEditModal(item.id);
        else {
          const el = document.querySelector(`[data-cwopen="${CSS.escape(String(item.id))}"]`);
          if (el) el.click();
        }
      }
      _vib(12);
    }
  });

  function _clear() {
    if (_timer) { clearTimeout(_timer); _timer = null; }
  }

  document.addEventListener("touchstart", (e) => {
    const t = e.touches && e.touches[0];
    if (!t) return;
    const target = _findTarget(e.target);
    if (!target) return;
    _sx = t.clientX;
    _sy = t.clientY;
    _clear();
    _timer = setTimeout(() => { _timer = null; _open(target); }, 500);
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!_timer) return;
    const t = e.touches && e.touches[0];
    if (!t) return;
    if (Math.abs(t.clientX - _sx) > 10 || Math.abs(t.clientY - _sy) > 10) _clear();
  }, { passive: true });

  document.addEventListener("touchend", _clear, { passive: true });
  document.addEventListener("touchcancel", _clear, { passive: true });
})();
// === Mobile Plan Phase 3: Pull-to-Refresh & Network Status Banner ===
(function () {
  // Connection Status Banner
  let _netTimer = null;
  function _ensureNetBanner() {
    let el = document.getElementById("shNetBanner");
    if (!el) {
      el = document.createElement("div");
      el.id = "shNetBanner";
      el.className = "sh-net-banner sh-no-print";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  }
  function _showOffline() {
    if (_netTimer) { clearTimeout(_netTimer); _netTimer = null; }
    const el = _ensureNetBanner();
    el.classList.remove("is-online");
    el.textContent = "أنت غير متصل بالإنترنت — تُحفظ تعديلاتك محليا";
    el.classList.add("is-open");
  }
  function _showOnline() {
    const el = _ensureNetBanner();
    el.classList.add("is-online");
    el.textContent = "عاد الاتصال بالإنترنت";
    el.classList.add("is-open");
    if (_netTimer) clearTimeout(_netTimer);
    _netTimer = setTimeout(() => { el.classList.remove("is-open"); }, 3000);
  }
  window.addEventListener("offline", _showOffline);
  window.addEventListener("online", _showOnline);
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", _showOffline);
    else _showOffline();
  }

  // Pull-to-Refresh
  let _ptrEl = null;
  let _startY = 0;
  let _startX = 0;
  let _pull = 0;
  let _active = false;
  let _loading = false;
  const THRESHOLD = 74;

  function _ensurePtr() {
    if (!_ptrEl) {
      _ptrEl = document.createElement("div");
      _ptrEl.id = "shPtrIndicator";
      _ptrEl.className = "sh-ptr-indicator sh-no-print";
      _ptrEl.innerHTML = `<span class="sh-ptr-spinner"></span><span id="shPtrText">اسحب للتحديث</span>`;
      document.body.appendChild(_ptrEl);
    }
    return _ptrEl;
  }

  async function _runRefresh() {
    if (_loading) return;
    _loading = true;
    const el = _ensurePtr();
    const txt = document.getElementById("shPtrText");
    el.classList.add("is-visible", "is-loading");
    el.classList.remove("is-ready");
    el.style.transform = "translate(-50%, 6px)";
    if (txt) txt.textContent = "جارٍ التحديث...";
    try {
      if (typeof renderAll === "function") renderAll();
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && typeof reg.update === "function") await reg.update();
      }
      if (typeof showToast === "function") showToast("تم تحديث الواجهة");
    } catch (err) {
      if (typeof window.shLogError === "function") window.shLogError("pullRefresh", err);
    } finally {
      setTimeout(() => {
        el.classList.remove("is-visible", "is-loading", "is-ready");
        el.style.transform = "";
        _loading = false;
      }, 480);
    }
  }

  document.addEventListener("touchstart", (e) => {
    if (_loading) return;
    if ((window.scrollY || document.documentElement.scrollTop || 0) > 2) return;
    if (document.body.classList.contains("studio-drawer-open") || document.documentElement.classList.contains("studio-drawer-open") || document.querySelector(".modal-backdrop.open, .discover-backdrop.open, .sh-qsheet-backdrop.open")) return;
    const t = e.touches && e.touches[0];
    if (!t) return;
    _startY = t.clientY;
    _startX = t.clientX;
    _pull = 0;
    _active = false;
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (_loading || !_startY) return;
    const t = e.touches && e.touches[0];
    if (!t) return;
    const dy = t.clientY - _startY;
    const dx = t.clientX - _startX;
    if (!_active) {
      if (dy < 16 || Math.abs(dx) > Math.abs(dy)) return;
      if ((window.scrollY || document.documentElement.scrollTop || 0) > 2) return;
      _active = true;
    }
    _pull = Math.min(120, dy * 0.65);
    const el = _ensurePtr();
    const txt = document.getElementById("shPtrText");
    el.classList.add("is-visible");
    el.classList.toggle("is-ready", _pull >= THRESHOLD);
    el.style.transform = `translate(-50%, ${Math.round(_pull - 58)}px)`;
    if (txt) txt.textContent = _pull >= THRESHOLD ? "اترك للتحديث" : "اسحب للتحديث";
  }, { passive: true });

  document.addEventListener("touchend", () => {
    if (!_active) { _startY = 0; return; }
    const shouldRefresh = _pull >= THRESHOLD;
    _active = false;
    _startY = 0;
    _pull = 0;
    if (shouldRefresh) {
      _runRefresh();
    } else if (_ptrEl) {
      _ptrEl.classList.remove("is-visible", "is-ready");
      _ptrEl.style.transform = "";
    }
  }, { passive: true });
})();
/* Mobile Plan Phase 4 keyboard guard unified into initMobKeyboardGuard() */
// === Mobile Plan #2 Phase 1: Studio Drawer Swipe, Close Btn & Auto-Close ===
(function () {
  function _isMobStudio() {
    return document.documentElement.dataset.layout === "studio" &&
      window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
  }
  function _setOpen(open) {
    document.documentElement.classList.toggle("studio-drawer-open", Boolean(open));
    document.body.classList.toggle("studio-drawer-open", Boolean(open));
  }
  function _isOpen() {
    return document.documentElement.classList.contains("studio-drawer-open") ||
      document.body.classList.contains("studio-drawer-open");
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest("#studioDrawerCloseBtn") || t.closest(".studio-drawer-backdrop")) {
      _setOpen(false);
      return;
    }
    // Auto-close when selecting any nav/status/platform item inside sidebar on mobile
    if (_isMobStudio() && _isOpen() && t.closest("#studioSidebar button:not(#studioDrawerCloseBtn)")) {
      setTimeout(() => _setOpen(false), 120);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && _isOpen()) _setOpen(false);
  });

  // Edge swipe: swipe left from right edge to open, swipe right on open drawer to close
  let sx = 0, sy = 0, edgeMode = null; // "open" | "close" | null
  document.addEventListener("touchstart", (e) => {
    if (!_isMobStudio()) { edgeMode = null; return; }
    if (document.querySelector(".modal-backdrop.open, .sh-qsheet-backdrop.open")) { edgeMode = null; return; }
    const t = e.touches && e.touches[0];
    if (!t) return;
    sx = t.clientX;
    sy = t.clientY;
    if (_isOpen()) {
      edgeMode = "close";
    } else if (sx >= window.innerWidth - 28) {
      edgeMode = "open";
    } else {
      edgeMode = null;
    }
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (!edgeMode) return;
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) { edgeMode = null; return; }
    const dx = t.clientX - sx;
    const dy = t.clientY - sy;
    if (Math.abs(dy) < Math.abs(dx) * 0.85) {
      if (edgeMode === "open" && dx <= -58) _setOpen(true);
      else if (edgeMode === "close" && dx >= 62) _setOpen(false);
    }
    edgeMode = null;
  }, { passive: true });
})();
// === Mobile Plan #2 Phase 2: One-Tap Active Filters Reset Pill ===
(function () {
  function _ensureResetBtn() {
    let btn = document.getElementById("shMobResetFiltersBtn");
    if (!btn) {
      const target = document.getElementById("platformStrip") || document.querySelector(".platforms-strip");
      if (!target || !target.parentElement) return null;
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "shMobResetFiltersBtn";
      btn.className = "sh-mob-reset-btn sh-no-print";
      btn.hidden = true;
      btn.addEventListener("click", () => {
        if (typeof state !== "undefined") {
          state.statusFilter = "all";
          state.platformFilter = "ALL";
          if ("searchQuery" in state) state.searchQuery = "";
          if ("tagFilter" in state) state.tagFilter = "";
        }
        const sInp = document.getElementById("searchInput");
        if (sInp) sInp.value = "";
        if (typeof renderAll === "function") renderAll();
        if (typeof showToast === "function") showToast("تم مسح جميع الفلاتر");
        _sync();
      });
      target.parentElement.insertBefore(btn, target);
    }
    return btn;
  }
  function _sync() {
    const btn = _ensureResetBtn();
    if (!btn || typeof state === "undefined") return;
    let cnt = 0;
    if (state.statusFilter && state.statusFilter !== "all") cnt++;
    if (state.platformFilter && state.platformFilter !== "ALL") cnt++;
    const sInp = document.getElementById("searchInput");
    if (sInp && sInp.value.trim()) cnt++;
    btn.hidden = cnt === 0;
    if (cnt > 0) btn.textContent = `مسح الفلاتر (${cnt})`;
  }
  document.addEventListener("click", () => setTimeout(_sync, 60));
  let _syncInpTimer = 0;
  document.addEventListener("input", () => { clearTimeout(_syncInpTimer); _syncInpTimer = setTimeout(_sync, 120); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(_sync, 150));
  else setTimeout(_sync, 150);
})();

    // === Smart Search Ops Chips Bar & '/' Shortcut (v1.38.x Search Plan Phases 2–3) ===
    (function initSearchOpsBarAndShortcut() {
      const inp = document.getElementById("searchInput");
      const bar = null; /* merged into #shMainSearchDrop */
      if (inp && bar) {
        const syncBar = () => {
          const hasText = Boolean((inp.value || "").trim());
          bar.classList.toggle("is-open", hasText || document.activeElement === inp);
          bar.querySelectorAll("[data-sh-op]").forEach((btn) => {
            const tok = btn.getAttribute("data-sh-op") || "";
            const active = tok && window.shNormSearch(inp.value).includes(window.shNormSearch(tok));
            btn.classList.toggle("is-active", active);
          });
        };
        inp.addEventListener("focus", syncBar);
        inp.addEventListener("input", syncBar);
        inp.addEventListener("blur", () => setTimeout(syncBar, 180));
        bar.addEventListener("mousedown", (e) => e.preventDefault());
        bar.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-sh-op]");
          if (!btn) return;
          const tok = btn.getAttribute("data-sh-op") || "";
          if (!tok) return;
          const cur = (inp.value || "").trim();
          const re = new RegExp(`(^|\\s)${tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=\\s|$)`, "i");
          let next;
          if (re.test(cur)) {
            next = cur.replace(re, " ").replace(/\s+/g, " ").trim();
          } else {
            next = cur ? `${cur} ${tok}` : tok;
          }
          inp.value = next;
          inp.dispatchEvent(new Event("input", { bubbles: true }));
          inp.focus();
          syncBar();
        });
        syncBar();
      }
      document.addEventListener("keydown", (e) => {
        if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
        const t = e.target;
        const tag = (t && t.tagName) ? t.tagName.toLowerCase() : "";
        if (tag === "input" || tag === "textarea" || tag === "select" || (t && t.isContentEditable)) return;
        const liteMode = document.documentElement.getAttribute("data-layout") === "lite" || document.body.dataset.layout === "lite" || document.body.classList.contains("layout-lite");
        const target = liteMode ? document.getElementById("liteSearchInput") : document.getElementById("searchInput");
        if (target && target.offsetParent !== null) {
          e.preventDefault();
          target.focus();
          target.select?.();
        }
      });
    })();

    // === Search Plan Phases 4 & 6: Live Dropdown + Smart Zero-Results Rescue (v1.38.x) ===
    window.shRemoveRecentSearch = function(q) {
      const norm = window.shNormSearch(q);
      const prev = window.shGetRecentSearches().filter((x) => window.shNormSearch(x) !== norm);
      try {
        if (typeof window.shSafeStorage === "function") window.shSafeStorage(SH_RECENT_SEARCH_KEY, JSON.stringify(prev.slice(0, 10)));
        else localStorage.setItem(SH_RECENT_SEARCH_KEY, JSON.stringify(prev.slice(0, 10)));
      } catch (_) { if (typeof window.shLogError === "function") window.shLogError("storageWrite", _); }
    };

    window.shFindClosestTitle = function(query, kind = "series") {
      const parsed = (typeof _shParseQueryOps === "function") ? _shParseQueryOps(query) : { text: query };
      const nq = window.shNormSearch(parsed.text || query);
      if (nq.length < 3) return "";
      const pool = (kind === "movies" && typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) ? _mvState.movies : (state.series || []);
      let best = "";
      let bestScore = Infinity;
      const maxD = nq.length >= 7 ? 3 : 2;
      for (const item of pool) {
        const rawT = String(item.title || "").trim();
        if (!rawT) continue;
        const nt = window.shNormSearch(rawT);
        if (!nt || nt === nq) continue;
        const dFull = _shDamerauDist(nq, nt, maxD);
        let dWord = maxD + 1;
        for (const w of nt.split(" ").filter((x) => x.length >= 3)) {
          const dw = _shDamerauDist(nq, w, maxD);
          if (dw < dWord) dWord = dw;
        }
        const cand = Math.min(dFull, dWord);
        if (cand <= maxD && cand < bestScore) {
          bestScore = cand;
          best = rawT;
        }
      }
      return best;
    };

    window.shBuildZeroResultsRescue = function(rawQuery, kind = "series") {
      const q = String(rawQuery || "").trim();
      const parsed = (typeof _shParseQueryOps === "function") ? _shParseQueryOps(q) : { text: q, ops: [] };
      const qText = String(parsed.text || q).trim();
      const didYou = qText ? window.shFindClosestTitle(qText, kind) : "";
      const isMovies = kind === "movies";
      const safeQ = esc(qText || q);
      return `<div class="sh-rescue-card" data-sh-rescue-kind="${isMovies ? "movies" : "series"}">
        <h3>${isMovies ? "لا توجد أفلام مطابقة" : "لا توجد مسلسلات مطابقة"}${q ? ` لـ «${safeQ}»` : ""}</h3>
        <p>${q ? "جرّب تقليل الكلمات أو مسح الفلاتر النشطة أو ابحث عنه مباشرة في الأرشيف الخارجي." : "الفلاتر النشطة تخفي جميع العناصر الحالية."}</p>
        ${didYou ? `<div class="sh-rescue-didyou">هل تقصد: <button type="button" class="btn btn-sm" data-sh-rescue="suggest" data-sh-suggest="${esc(didYou)}">${esc(didYou)}</button></div>` : ""}
        <div class="sh-rescue-actions">
          <button type="button" class="btn btn-sm" data-sh-rescue="clear">مسح الفلاتر والبحث</button>
          ${qText ? `<button type="button" class="btn btn-primary btn-sm" data-sh-rescue="${isMovies ? "explore-mv" : "explore-tv"}" data-sh-query="${esc(qText)}">${isMovies ? "ابحث في استكشف الأفلام" : "ابحث في أرشيف TVmaze"}</button>` : ""}
        </div>
      </div>`;
    };

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sh-rescue]");
      if (!btn) return;
      const card = btn.closest("[data-sh-rescue-kind]");
      const kind = card ? card.getAttribute("data-sh-rescue-kind") : "series";
      const act = btn.getAttribute("data-sh-rescue");
      if (act === "suggest") {
        const sug = btn.getAttribute("data-sh-suggest") || "";
        if (kind === "movies") {
          const inp = document.getElementById("mvSearchInput");
          if (inp) inp.value = sug;
          if (typeof _mvState !== "undefined") _mvState.search = sug;
          if (typeof renderMoviesLibrary === "function") renderMoviesLibrary();
        } else {
          const inp = document.getElementById("searchInput");
          if (inp) inp.value = sug;
          state.search = sug;
          state.visibleCount = 24;
          transitionStage(renderGrid);
        }
      } else if (act === "clear") {
        if (kind === "movies") {
          const inp = document.getElementById("mvSearchInput");
          if (inp) inp.value = "";
          if (typeof _mvState !== "undefined") { _mvState.search = ""; _mvState.statusFilter = "all"; _mvState.runtimeFilter = "all"; _mvState.listFilter = "all"; }
          if (typeof renderMoviesLibrary === "function") renderMoviesLibrary();
        } else {
          const resetBtn = document.getElementById("shMobResetFiltersBtn");
          if (resetBtn) resetBtn.click();
          else {
            const inp = document.getElementById("searchInput");
            if (inp) inp.value = "";
            state.search = ""; state.statusFilter = "all"; state.platformFilter = "ALL";
            window.__smartFilter = "all";
            transitionStage(renderGrid);
          }
        }
      } else if (act === "explore-tv") {
        const q = btn.getAttribute("data-sh-query") || "";
        if (q) window.shAddRecentSearch(q);
        const openBtn = document.getElementById("openDiscoverBtn");
        if (openBtn) openBtn.click();
        setTimeout(() => {
          const di = document.getElementById("discoverSearchInput");
          if (di) di.value = q;
          if (typeof discoverState !== "undefined") discoverState.query = q;
          if (typeof searchTVmazeArchive === "function") searchTVmazeArchive(q);
        }, 140);
      } else if (act === "explore-mv") {
        const q = btn.getAttribute("data-sh-query") || "";
        if (q) window.shAddRecentSearch(q);
        const tabBtn = document.querySelector('[data-mv-tab="explore"]');
        if (tabBtn) tabBtn.click();
        setTimeout(() => {
          const mi = document.getElementById("mvExploreSearch");
          if (mi) { mi.value = q; mi.dispatchEvent(new Event("input", { bubbles: true })); }
        }, 120);
      }
    });

    const _SH_RECENT_OPENED_KEY = "shashati_recent_opened_v1";
    window.shTrackRecentOpened = function(id) {
      if (!id) return;
      try {
        const cur = JSON.parse(localStorage.getItem(_SH_RECENT_OPENED_KEY) || "[]");
        const next = [String(id), ...(Array.isArray(cur) ? cur.filter((x) => String(x) !== String(id)) : [])].slice(0, 4);
        localStorage.setItem(_SH_RECENT_OPENED_KEY, JSON.stringify(next));
      } catch (_) { if (typeof window.shLogError === "function") window.shLogError("recentOpened", _); }
    };
    window.shGetRecentOpened = function() {
      try {
        const cur = JSON.parse(localStorage.getItem(_SH_RECENT_OPENED_KEY) || "[]");
        return Array.isArray(cur) ? cur.map((id) => state.series.find((s) => String(s.id) === String(id))).filter(Boolean).slice(0, 4) : [];
      } catch (_) { return []; }
    };
    window.shExplainMatch = function(item, nq, isFuzzy) {
      if (isFuzzy) return "مطابقة تقريبية";
      if (!nq) return "";
      const title = window.shNormSearch(item.title || "");
      const orig = window.shNormSearch(item.originalTitle || "");
      if (window.shMatchesQuery(title, nq) || (orig && window.shMatchesQuery(orig, nq))) return "العنوان";
      if (window.shMatchesQuery(item.platform || "", nq)) return "المنصة";
      const genres = Array.isArray(item.genres) ? item.genres.join(" ") : String(item.genres || "");
      if (genres && window.shMatchesQuery(genres, nq)) return "النوع";
      const tags = Array.isArray(item.tags) ? item.tags.join(" ") : String(item.tags || "");
      if (tags && window.shMatchesQuery(tags, nq)) return "الوسم";
      if (item.notes && window.shMatchesQuery(item.notes, nq)) return "الملاحظات";
      return "تطابق";
    };

    // Hook openDetails once to track recently opened series
    if (typeof openDetails === "function" && !window._shOpenDetailsHooked) {
      window._shOpenDetailsHooked = true;
      const _origOpenDetails = openDetails;
      openDetails = function(id) {
        if (id) window.shTrackRecentOpened(id);
        return _origOpenDetails.apply(this, arguments);
      };
    }

    (function initMainSearchDropdown() {
      const inp = document.getElementById("searchInput");
      const drop = document.getElementById("shMainSearchDrop");
      if (!inp || !drop) return;
      let activeIdx = -1;
      let liveT = null;
      let liveAbort = null;
      let liveSeq = 0;
      const liveItemsMap = new Map();
      const OP_CHIPS = ["حالة:جاري", "حالة:مكتمل", "حالة:متوقف", "تقييم:8+", "سنة:2024", "منصة:Netflix", "مفضلة"];

      function renderOpsRow(curVal) {
        return `<div class="sh-sd-sec-head"><span>فلاتر سريعة</span></div><div class="sh-sd-ops-row">` +
          OP_CHIPS.map((tok) => {
            const active = window.shNormSearch(curVal).includes(window.shNormSearch(tok));
            return `<button type="button" class="sh-op-chip${active ? " is-active" : ""}" data-sh-sd="toggle-op" data-sh-val="${esc(tok)}">${esc(tok)}</button>`;
          }).join("") + `</div>`;
      }

      function renderLiveBlock(items, qText) {
        if (!items || !items.length) return "";
        let h = `<div class="sh-sd-sec-head"><span>اقتراحات حيّة من TVmaze</span></div>`;
        for (const it of items.slice(0, 3)) {
          const inLib = state.series.some((s) => window.shNormSearch(s.title) === window.shNormSearch(it.title));
          const img = it.cover ? `<img class="sh-sd-thumb" decoding="async" src="${esc(it.cover)}" alt="" loading="lazy" />` : `<div class="sh-sd-thumb"></div>`;
          const key = String(it.tvmazeId || it.title);
          liveItemsMap.set(key, it);
          h += `<div class="sh-sd-item-wrap">
            <div class="sh-sd-item" style="cursor:default;">
              ${img}
              <div class="sh-sd-meta">
                <div class="sh-sd-title">${esc(it.title || "")}${inLib ? `<span class="sh-sd-inlib-badge">في مكتبتك</span>` : ""}</div>
                <div class="sh-sd-sub">${esc([it.platform, it.year, it.rating ? `★ ${it.rating}` : ""].filter(Boolean).join(" · "))}</div>
              </div>
            </div>
            ${inLib ? "" : `<button type="button" class="sh-sd-add-btn" data-sh-sd="live-add" data-sh-key="${esc(key)}">+ إضافة</button>`}
          </div>`;
        }
        return h;
      }

      function scheduleLiveTVmaze(extQ, localCount) {
        clearTimeout(liveT);
        if (liveAbort) { liveAbort.abort(); liveAbort = null; }
        const nq = window.shNormSearch(extQ);
        if (!nq || nq.length < 3 || localCount >= 3) return;
        const cKey = "tvm:" + nq;
        if (typeof _shExtSearchCache !== "undefined") {
          const cached = _shExtSearchCache.get(cKey);
          if (cached && (Date.now() - cached.ts) < 600000) {
            const box = drop.querySelector("#shSdLiveBox");
            if (box) box.innerHTML = renderLiveBlock(cached.items, extQ);
            return;
          }
        }
        const mySeq = ++liveSeq;
        liveT = setTimeout(async () => {
          const ctrl = new AbortController();
          liveAbort = ctrl;
          try {
            const res = await fetchWithTimeout(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(extQ)}`, 9000, ctrl.signal);
            if (mySeq !== liveSeq || !res.ok) return;
            const arr = await res.json();
            if (mySeq !== liveSeq) return;
            const mapped = arr.map((r) => (typeof normalizeDiscoverShow === "function" ? normalizeDiscoverShow(r.show, r.show && r.show.premiered, false) : null)).filter(Boolean);
            if (typeof _shExtSearchCache !== "undefined") _shExtSearchCache.set(cKey, { ts: Date.now(), items: mapped });
            const box = drop.querySelector("#shSdLiveBox");
            if (box && drop.classList.contains("is-open")) box.innerHTML = renderLiveBlock(mapped, extQ);
          } catch (e) {
            if (e && e.name !== "AbortError" && typeof window.shLogError === "function") window.shLogError("liveSearch", e);
          }
        }, 380);
      }

      function renderDrop() {
        const raw = (inp.value || "").trim();
        const parsed = (typeof _shParseQueryOps === "function") ? _shParseQueryOps(raw) : { text: raw, ops: [], nlpLabels: [] };
        const nq = window.shNormSearch(parsed.text || "");
        const recents = window.shGetRecentSearches();
        let html = renderOpsRow(raw);

        if (parsed.nlpLabels && parsed.nlpLabels.length) {
          html += `<div class="sh-sd-nlp-row"><span>فهمت بحثك:</span>` + parsed.nlpLabels.map((lbl) => `<span class="sh-sd-nlp-pill">${esc(lbl)}</span>`).join("") + `</div>`;
        }

        if (!raw) {
          const opened = window.shGetRecentOpened();
          if (opened.length) {
            html += `<div class="sh-sd-sec-head"><span>فتحتها مؤخرا</span></div>`;
            opened.forEach((s) => {
              const stLbl = (typeof STATUS_LABELS === "object" && STATUS_LABELS[s.status]?.label) || "";
              const img = s.cover ? `<img class="sh-sd-thumb" decoding="async" src="${esc(s.cover)}" alt="" loading="lazy" />` : `<div class="sh-sd-thumb"></div>`;
              html += `<button type="button" class="sh-sd-item" role="option" data-sh-sd="open-series" data-sh-id="${esc(s.id)}">
                ${img}
                <div class="sh-sd-meta">
                  <div class="sh-sd-title">${esc(s.title || "")}</div>
                  <div class="sh-sd-sub">${esc([s.platform, stLbl, s.year].filter(Boolean).join(" · "))}</div>
                </div>
              </button>`;
            });
          }
          if (recents.length) {
            html += `<div class="sh-sd-sec-head"><span>عمليات بحث أخيرة</span><button type="button" class="sh-sd-clear-all" data-sh-sd="clear-recents">مسح الكل</button></div><div class="sh-sd-recents">`;
            for (const r of recents) {
              html += `<span class="sh-sd-recent-chip"><button type="button" data-sh-sd="pick-recent" data-sh-val="${esc(r)}">${esc(r)}</button><button type="button" class="sh-sd-del" aria-label="حذف" data-sh-sd="del-recent" data-sh-val="${esc(r)}">&times;</button></span>`;
            }
            html += `</div>`;
          }
        }

        let localTotal = 0;
        if (raw) {
          const sPool = parsed.ops.length ? state.series.filter((s) => _shMatchOps(s, parsed.ops)) : state.series;
          let usedFuzzy = false;
          let sHits = nq ? sPool.filter((s) => window.shMatchesQuery(_shSeriesHaystack(s), nq)) : sPool;
          if (nq && !sHits.length && nq.length >= 3) {
            const fHits = sPool.filter((s) => window.shFuzzyMatch(_shSeriesHaystack(s), nq));
            if (fHits.length) { sHits = fHits; usedFuzzy = true; }
          }
          if (nq) sHits.sort((a, b) => window.shScoreSearchMatch(b, nq) - window.shScoreSearchMatch(a, nq));
          localTotal = sHits.length;
          const sTop = sHits.slice(0, 5);
          if (sTop.length) {
            html += `<div class="sh-sd-sec-head"><span>مسلسلات (${sHits.length})</span></div>`;
            sTop.forEach((s) => {
              const stLbl = (typeof STATUS_LABELS === "object" && STATUS_LABELS[s.status]?.label) || "";
              const reason = window.shExplainMatch(s, nq, usedFuzzy);
              const img = s.cover ? `<img class="sh-sd-thumb" decoding="async" src="${esc(s.cover)}" alt="" loading="lazy" />` : `<div class="sh-sd-thumb"></div>`;
              html += `<button type="button" class="sh-sd-item" role="option" data-sh-sd="open-series" data-sh-id="${esc(s.id)}">
                ${img}
                <div class="sh-sd-meta">
                  <div class="sh-sd-title">${window.shHighlightMatch(s.title || "", parsed.text || raw)}${reason ? `<span class="sh-sd-reason">${esc(reason)}</span>` : ""}</div>
                  <div class="sh-sd-sub">${esc([s.platform, stLbl, s.year].filter(Boolean).join(" · "))}</div>
                </div>
              </button>`;
            });
          }

          const mArr = (typeof _mvState !== "undefined" && Array.isArray(_mvState.movies)) ? _mvState.movies : [];
          if (mArr.length && (nq || parsed.ops.length)) {
            const mPool = parsed.ops.length ? mArr.filter((m) => _shMatchOps(m, parsed.ops)) : mArr;
            let mHits = nq ? mPool.filter((m) => window.shMatchesQuery(`${m.title || ""} ${m.originalTitle || ""} ${m.year || ""} ${m.director || ""} ${Array.isArray(m.genres) ? m.genres.join(" ") : (m.genres || "")}`, nq)) : mPool;
            if (nq && !mHits.length && nq.length >= 3) mHits = mPool.filter((m) => window.shFuzzyMatch(`${m.title || ""} ${m.originalTitle || ""} ${m.director || ""}`, nq));
            const mTop = mHits.slice(0, 3);
            if (mTop.length) {
              html += `<div class="sh-sd-sec-head"><span>أفلام (${mHits.length})</span></div>`;
              mTop.forEach((m) => {
                const img = m.poster ? `<img class="sh-sd-thumb" decoding="async" src="${esc(m.poster)}" alt="" loading="lazy" />` : `<div class="sh-sd-thumb"></div>`;
                html += `<button type="button" class="sh-sd-item" role="option" data-sh-sd="open-movie" data-sh-id="${esc(m.id)}">
                  ${img}
                  <div class="sh-sd-meta">
                    <div class="sh-sd-title">${window.shHighlightMatch(m.title || "", parsed.text || raw)}</div>
                    <div class="sh-sd-sub">${esc([m.year, m.director].filter(Boolean).join(" · ") || "فيلم في مكتبتك")}</div>
                  </div>
                </button>`;
              });
            }
          }

          const extQ = (parsed.text || raw).trim();
          html += `<div id="shSdLiveBox"></div>`;
          if (extQ.length >= 2) {
            html += `<div class="sh-sd-sec-head"><span>بحث خارجي</span></div>
              <div class="sh-sd-ext-row">
                <button type="button" class="sh-sd-ext-btn" data-sh-sd="explore-tv" data-sh-val="${esc(extQ)}">استكشاف المسلسلات: «${esc(extQ)}» ↗</button>
                <button type="button" class="sh-sd-ext-btn" data-sh-sd="explore-mv" data-sh-val="${esc(extQ)}">استكشاف الأفلام: «${esc(extQ)}» ↗</button>
              </div>`;
            scheduleLiveTVmaze(extQ, localTotal);
          }
        }

        drop.innerHTML = html;
        drop.classList.add("is-open");
        activeIdx = -1;
      }

      let _sdInpTimer = 0;
      inp.addEventListener("focus", () => { renderDrop(); inp.setAttribute("aria-expanded", drop.classList.contains("is-open") ? "true" : "false"); });
      inp.addEventListener("input", () => { clearTimeout(_sdInpTimer); _sdInpTimer = setTimeout(() => { renderDrop(); inp.setAttribute("aria-expanded", drop.classList.contains("is-open") ? "true" : "false"); }, 90); });
      inp.addEventListener("blur", () => setTimeout(() => drop.classList.remove("is-open"), 190));
      inp.addEventListener("keydown", (e) => {
        if (!drop.classList.contains("is-open")) {
          if (e.key === "Enter" && inp.value.trim().length >= 2) window.shAddRecentSearch(inp.value.trim());
          return;
        }
        const items = [...drop.querySelectorAll("button.sh-sd-item")];
        if (e.key === "ArrowDown" && items.length) {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % items.length;
          items.forEach((el, i) => el.classList.toggle("is-active", i === activeIdx));
          items[activeIdx].scrollIntoView({ block: "nearest" });
        } else if (e.key === "ArrowUp" && items.length) {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + items.length) % items.length;
          items.forEach((el, i) => el.classList.toggle("is-active", i === activeIdx));
          items[activeIdx].scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter") {
          if (activeIdx >= 0 && items[activeIdx]) {
            e.preventDefault();
            items[activeIdx].click();
          } else if (inp.value.trim().length >= 2) {
            window.shAddRecentSearch(inp.value.trim());
            drop.classList.remove("is-open");
          }
        } else if (e.key === "Escape") {
          drop.classList.remove("is-open");
          inp.setAttribute("aria-expanded", "false");
          e.stopPropagation();
        }
      });

      drop.addEventListener("mousedown", (e) => e.preventDefault());
      drop.addEventListener("click", (e) => {
        const el = e.target.closest("[data-sh-sd]");
        if (!el) return;
        const act = el.getAttribute("data-sh-sd");
        if (act === "toggle-op") {
          const tok = el.getAttribute("data-sh-val") || "";
          const cur = (inp.value || "").trim();
          const re = new RegExp(`(^|\\s)${tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=\\s|$)`, "i");
          inp.value = re.test(cur) ? cur.replace(re, " ").replace(/\s+/g, " ").trim() : (cur ? `${cur} ${tok}` : tok);
          inp.dispatchEvent(new Event("input", { bubbles: true }));
          inp.focus();
        } else if (act === "live-add") {
          const key = el.getAttribute("data-sh-key") || "";
          const it = liveItemsMap.get(key);
          if (!it) return;
          const newItem = {
            id: "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
            title: it.title,
            query: it.title,
            season: 1,
            episode: 0,
            status: "planned",
            platform: it.platform || "أخرى",
            rating: Number(it.rating) || 0,
            year: String(it.year || ""),
            cover: it.cover || "",
            summary: it.summary || "",
            genres: Array.isArray(it.genres) ? it.genres : [],
            tvmazeId: it.tvmazeId || "",
            sourceOrder: Date.now()
          };
          state.series.unshift(newItem);
          saveState();
          renderAll();
          el.textContent = "تمت الإضافة ✓";
          el.disabled = true;
          if (typeof showToast === "function") showToast(`أُضيف «${it.title}» إلى مكتبتك`);
        } else if (act === "clear-recents") {
          window.shClearRecentSearches();
          renderDrop();
        } else if (act === "del-recent") {
          window.shRemoveRecentSearch(el.getAttribute("data-sh-val") || "");
          renderDrop();
        } else if (act === "pick-recent") {
          const val = el.getAttribute("data-sh-val") || "";
          inp.value = val;
          inp.dispatchEvent(new Event("input", { bubbles: true }));
          inp.focus();
        } else if (act === "open-series") {
          const id = el.getAttribute("data-sh-id") || "";
          if (inp.value.trim().length >= 2) window.shAddRecentSearch(inp.value.trim());
          drop.classList.remove("is-open");
          if (typeof openDetails === "function" && id) openDetails(id);
        } else if (act === "open-movie") {
          const id = el.getAttribute("data-sh-id") || "";
          if (inp.value.trim().length >= 2) window.shAddRecentSearch(inp.value.trim());
          drop.classList.remove("is-open");
          if (typeof _mvState !== "undefined" && typeof openMovieEditModal === "function") {
            const m = _mvState.movies.find((x) => x.id === id);
            if (m) openMovieEditModal(m);
          }
        } else if (act === "explore-tv") {
          const q = el.getAttribute("data-sh-val") || "";
          if (q) window.shAddRecentSearch(q);
          drop.classList.remove("is-open");
          document.getElementById("openDiscoverBtn")?.click();
          setTimeout(() => {
            const di = document.getElementById("discoverSearchInput");
            if (di) di.value = q;
            if (typeof discoverState !== "undefined") discoverState.query = q;
            if (typeof searchTVmazeArchive === "function") searchTVmazeArchive(q);
          }, 140);
        } else if (act === "explore-mv") {
          const q = el.getAttribute("data-sh-val") || "";
          if (q) window.shAddRecentSearch(q);
          drop.classList.remove("is-open");
          if (typeof syncTopbarSegmented === "function") syncTopbarSegmented("movies");
          if (typeof _mvState !== "undefined") { _mvState.personId = ""; _mvState.personName = ""; _mvState.exploreQuery = q; }
          const es = document.getElementById("mvExploreSearch");
          if (es) es.value = q;
          if (typeof switchMoviesTab === "function") switchMoviesTab("explore");
          if (typeof loadMoviesExplore === "function") loadMoviesExplore(true, false);
        }
      });
    })();


/* === v1.46.0 UX & Design Feature Suite === */
(function initShashatiV146() {
  // 1) Unified Skeleton Loading Helper
  window.shRenderSkeletonGrid = function (count) {
    const n = Math.max(2, Math.min(18, Number(count) || 8));
    let out = '<div class="sh-skeleton-grid" aria-busy="true" aria-label="جار التحميل">';
    for (let i = 0; i < n; i++) {
      out += '<div class="sh-skel-card"><div class="sh-skel-poster"></div><div class="sh-skel-body"><div class="sh-skel-line"></div><div class="sh-skel-line short"></div></div></div>';
    }
    return out + "</div>";
  };

  // 2) Direct Grid Density Toggle (compact / balanced / spacious)
  const DENSITIES = [
    { key: "balanced", label: "متوازن" },
    { key: "compact", label: "مضغوط" },
    { key: "spacious", label: "واسع" }
  ];
  function applyDensity(key) {
    const found = DENSITIES.find((d) => d.key === key) || DENSITIES[0];
    document.documentElement.setAttribute("data-grid-density", found.key);
    const lbl = document.getElementById("gridDensityLabel");
    const btn = document.getElementById("gridDensityBtn");
    if (lbl) lbl.textContent = found.label;
    if (btn) btn.title = "كثافة الشبكة: " + found.label;
  }
  const savedDensity = (typeof prefs !== "undefined" && prefs.gridDensity) || "balanced";
  applyDensity(savedDensity);
  document.getElementById("gridDensityBtn")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-grid-density") || "balanced";
    const idx = DENSITIES.findIndex((d) => d.key === cur);
    const next = DENSITIES[(idx + 1) % DENSITIES.length];
    applyDensity(next.key);
    if (typeof prefs !== "undefined") {
      prefs.gridDensity = next.key;
      if (typeof savePrefs === "function") savePrefs();
    }
  });

  // 3) Pending Unsynced Changes Counter on Topbar Gist Button
  let pendingSyncCount = 0;
  function updatePendingBadge() {
    const b = document.getElementById("topbarGistPendingBadge");
    if (!b) return;
    if (pendingSyncCount > 0 && typeof prefs !== "undefined" && prefs.gistToken && prefs.gistId) {
      b.textContent = pendingSyncCount > 99 ? "99+" : String(pendingSyncCount);
      b.removeAttribute("hidden");
    } else {
      b.setAttribute("hidden", "");
    }
  }
  window.shMarkSyncPending = function (delta) {
    if (delta === 0) pendingSyncCount = 0;
    else pendingSyncCount = Math.max(0, pendingSyncCount + (Number(delta) || 1));
    updatePendingBadge();
  };
  if (typeof saveState === "function" && !saveState._shPendingHooked) {
    const origSave = saveState;
    saveState = function (markDirty = true) {
      if (markDirty && typeof prefs !== "undefined" && prefs.gistToken && prefs.gistId) window.shMarkSyncPending(1);
      return origSave.apply(this, arguments);
    };
    saveState._shPendingHooked = true;
  }
  if (typeof setTopbarGistState === "function" && !setTopbarGistState._shPendingHooked) {
    const origGistUi = setTopbarGistState;
    setTopbarGistState = function (stateName, labelText) {
      if (stateName === "ok") window.shMarkSyncPending(0);
      return origGistUi.apply(this, arguments);
    };
    setTopbarGistState._shPendingHooked = true;
  }

  // 4) Tonight Watch Session Shelf (20 / 45 / 90 min)
  let tonightMinutes = 45;
  function renderTonightShelf() {
    const wrap = document.getElementById("tonightCards");
    const sub = document.getElementById("tonightSub");
    if (!wrap || typeof state === "undefined" || !Array.isArray(state.series)) return;
    const watching = state.series.filter((s) => s && s.status === "watching");
    if (!watching.length) {
      wrap.innerHTML = '<div class="tonight-empty">أضف أعمالا إلى قائمة «أتابعه» لتظهر هنا اقتراحات سريعة لليلة.</div>';
      return;
    }
    const maxEps = tonightMinutes <= 25 ? 1 : (tonightMinutes <= 50 ? 2 : 3);
    const ranked = watching.slice().sort((a, b) => {
      const fa = a.favorite ? 1 : 0;
      const fb = b.favorite ? 1 : 0;
      if (fb !== fa) return fb - fa;
      return (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0);
    }).slice(0, 3);
    if (sub) sub.textContent = `مناسب لـ ${tonightMinutes} دقيقة (حتى ${maxEps} ${maxEps === 1 ? "حلقة" : "حلقات"})`;
    wrap.innerHTML = ranked.map((item) => {
      const poster = (window.shSafeImgUrl ? window.shSafeImgUrl(item.cover || item.poster) : "");
      const imgHtml = poster
        ? `<img class="tonight-thumb" src="${esc(poster)}" alt="" loading="lazy" decoding="async" />`
        : `<div class="tonight-thumb"></div>`;
      const epTxt = `S${String(item.season || 1).padStart(2, "0")} • E${String(item.episode || 0).padStart(2, "0")}`;
      return `<div class="tonight-card" data-tn-id="${esc(item.id)}">
        ${imgHtml}
        <div class="tonight-meta">
          <div class="tonight-name">${esc(item.title)}</div>
          <div class="tonight-ep">${esc(epTxt)}${item.platform ? " • " + esc(item.platform) : ""}</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-tn-plus="${esc(item.id)}">+1</button>
      </div>`;
    }).join("");
    wrap.querySelectorAll("[data-tn-plus]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-tn-plus");
        const target = state.series.find((s) => String(s.id) === String(id));
        if (!target) return;
        target.episode = (Number(target.episode) || 0) + 1;
        target.updatedAt = Date.now();
        if (typeof saveState === "function") saveState(true);
        if (typeof renderAll === "function") renderAll();
        renderTonightShelf();
        if (typeof showToast === "function") showToast(`تم التحديث إلى الحلقة ${target.episode} من ${target.title}`);
      });
    });
  }
  document.querySelectorAll("[data-tonight-min]").forEach((pill) => {
    pill.addEventListener("click", () => {
      tonightMinutes = Number(pill.getAttribute("data-tonight-min")) || 45;
      document.querySelectorAll("[data-tonight-min]").forEach((p) => p.classList.toggle("active", p === pill));
      renderTonightShelf();
    });
  });
  window.shRenderTonightShelf = renderTonightShelf;
  setTimeout(renderTonightShelf, 120);

  // 5) Collapsible Accordion Wrapper for #hybridSeasonTools inside #editModal
  const hst = document.getElementById("hybridSeasonTools");
  if (hst && hst.parentNode && !document.getElementById("editSeasonAccToggle")) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.id = "editSeasonAccToggle";
    toggle.className = "edit-sec-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = '<span>أدوات وملاحظات الموسم التفصيلية</span><span class="chev">عرض</span>';
    hst.parentNode.insertBefore(toggle, hst);
    hst.classList.add("edit-sec-collapsed");
    toggle.addEventListener("click", () => {
      const collapsed = hst.classList.toggle("edit-sec-collapsed");
      toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
      const ch = toggle.querySelector(".chev");
      if (ch) ch.textContent = collapsed ? "عرض" : "إخفاء";
    });
  }

  // 6) Quick Glance Mini Preview (long-press on touch cards)
  let _qgItemId = null;
  let _lpTimer = null;
  function openQuickGlance(item) {
    if (!item || typeof openModal !== "function") return;
    _qgItemId = item.id;
    const pEl = document.getElementById("qgPoster");
    const poster = window.shSafeImgUrl ? window.shSafeImgUrl(item.cover || item.poster) : "";
    if (pEl) { if (poster) { pEl.src = poster; pEl.style.display = ""; } else { pEl.removeAttribute("src"); pEl.style.display = "none"; } }
    const tEl = document.getElementById("qgTitle");
    if (tEl) tEl.textContent = item.title || "";
    const mEl = document.getElementById("qgMeta");
    const ep = `S${String(item.season || 1).padStart(2, "0")} • E${String(item.episode || 0).padStart(2, "0")}`;
    if (mEl) mEl.textContent = [ep, item.platform || "", item.rating ? `تقييم ${item.rating}` : ""].filter(Boolean).join(" • ");
    const sEl = document.getElementById("qgSummary");
    if (sEl) sEl.textContent = item.notes || item.summary || "لا توجد ملاحظات أو ملخص محفوظ لهذا العمل.";
    const favBtn = document.getElementById("qgFavBtn");
    if (favBtn) favBtn.textContent = item.favorite ? "إزالة من المفضلة" : "إضافة للمفضلة";
    openModal("quickGlanceModal");
  }
  window.shOpenQuickGlance = openQuickGlance;
  document.getElementById("qgNextEpBtn")?.addEventListener("click", () => {
    const item = state.series.find((s) => String(s.id) === String(_qgItemId));
    if (!item) return;
    item.episode = (Number(item.episode) || 0) + 1;
    item.updatedAt = Date.now();
    saveState(true); renderAll(); renderTonightShelf();
    openQuickGlance(item);
  });
  document.getElementById("qgFavBtn")?.addEventListener("click", () => {
    const item = state.series.find((s) => String(s.id) === String(_qgItemId));
    if (!item) return;
    item.favorite = !item.favorite;
    item.updatedAt = Date.now();
    saveState(true); renderAll();
    openQuickGlance(item);
  });
  document.getElementById("qgOpenEditBtn")?.addEventListener("click", () => {
    if (typeof closeModal === "function") closeModal("quickGlanceModal");
    const item = state.series.find((s) => String(s.id) === String(_qgItemId));
    if (item && typeof openEditModal === "function") openEditModal(item.id);
  });
  document.addEventListener("touchstart", (e) => {
    const card = e.target.closest(".series-card[data-bulk-id], .series-card[data-id]");
    if (!card || e.target.closest("button, a, input")) return;
    const id = card.getAttribute("data-bulk-id") || card.getAttribute("data-id");
    if (_lpTimer) clearTimeout(_lpTimer);
    _lpTimer = setTimeout(() => {
      if (document.querySelector(".sh-qsheet-backdrop.open, .modal-backdrop.open")) return;
      const item = typeof state !== "undefined" && state.series.find((s) => String(s.id) === String(id));
      if (item) openQuickGlance(item);
    }, 520);
  }, { passive: true });
  ["touchend", "touchmove", "touchcancel"].forEach((ev) => {
    document.addEventListener(ev, () => { if (_lpTimer) { clearTimeout(_lpTimer); _lpTimer = null; } }, { passive: true });
  });
})();


// === Lite & QuickSheet Global Escape + Keyboard Row Activation + Touchcancel Safety ===
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const qs = document.querySelector(".sh-qsheet-backdrop.open");
    if (qs) {
      qs.classList.remove("open");
      if (typeof syncScrollLock === "function") syncScrollLock();
    }
  }
  if ((e.key === "Enter" || e.key === " ") && e.target && e.target.classList && e.target.classList.contains("lite-row")) {
    e.preventDefault();
    e.target.click();
  }
});
document.addEventListener("touchcancel", () => {
  document.querySelectorAll(".lite-row.is-swiping").forEach((r) => {
    r.classList.remove("is-swiping", "is-swipe-plus", "is-swipe-minus");
    r.style.transform = "";
  });
}, { passive: true });

/* v1.51.0: Series Smart Filter Badge & Movies Redesign Teaser */
(function () {
  function syncDiscoverFilterBadge() {
    const badge = document.getElementById("shDiscoverFilterBadge");
    if (!badge) return;
    let count = 0;
    try {
      const sortSel = document.getElementById("discoverSortSelect");
      if (sortSel && sortSel.value && sortSel.selectedIndex > 0) count++;
      ["discoverMinRatingSelect", "discoverYearSelect", "discoverStatusSelect", "discoverLangSelect"].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.value && el.value !== "all" && el.value !== "0" && el.value !== "") count++;
      });
      const hideLib = document.getElementById("discoverHideInLib");
      if (hideLib && hideLib.checked) count++;
      const activeChips = document.querySelectorAll("#discoverGenres .active, #discoverPlatforms .active");
      activeChips.forEach(ch => {
        const v = (ch.dataset.genre || ch.dataset.platform || ch.dataset.plat || "").toLowerCase();
        if (v && v !== "all" && v !== "الكل") count++;
      });
    } catch (_) {}
    if (count > 0) {
      badge.textContent = String(count);
      badge.style.display = "inline-flex";
    } else {
      badge.style.display = "none";
    }
  }

  function initV151Enhancements() {
    // Movies redesign teaser dismiss persistence
    const teaser = document.getElementById("mvRedesignTeaserBanner");
    const closeBtn = document.getElementById("mvRedesignTeaserClose");
    const key = "shashati_mv_teaser_dismissed_v151";
    try {
      if (teaser && localStorage.getItem(key) === "1") {
        teaser.style.display = "none";
      }
    } catch (_) {}
    if (closeBtn && teaser) {
      closeBtn.addEventListener("click", () => {
        teaser.style.display = "none";
        try { localStorage.setItem(key, "1"); } catch (_) {}
      });
    }

    // Sync discover view toggle button to default "rows" (Smart Shelves)
    const dvt = document.getElementById("discoverViewToggle");
    if (dvt && typeof discoverState !== "undefined") {
      dvt.querySelectorAll("button").forEach(b => {
        const isActive = (b.dataset.dview || b.dataset.view) === discoverState.viewMode;
        b.classList.toggle("active", isActive);
      });
    }
    // Keep discover filter badge in sync
    const dModal = document.getElementById("discoverModal");
    if (dModal) {
      dModal.addEventListener("change", () => setTimeout(syncDiscoverFilterBadge, 40));
      dModal.addEventListener("click", (e) => {
        if (e.target && e.target.closest("#discoverGenres, #discoverPlatforms, #shResetDiscoverFiltersBtn, #discoverResetFiltersBtn, #discoverPresetsBar")) {
          setTimeout(syncDiscoverFilterBadge, 80);
        }
      });
      setTimeout(syncDiscoverFilterBadge, 400);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initV151Enhancements, { once: true });
  } else {
    initV151Enhancements();
  }
})();

/* Crunchyroll Original vs Licensed badge & filter strip */
(function () {
  function applyCrFilterAndBadges() {
    const bar = document.getElementById("shCrOriginBar");
    const isCr = (typeof discoverState !== "undefined") && (discoverState.platform === "Crunchyroll" || discoverState.mode === "crunchyroll");
    if (bar) bar.style.display = isCr ? "flex" : "none";

    // Decorate Crunchyroll cards with clear Original vs Licensed pill
    const cards = document.querySelectorAll("#discoverGrid .d-card, #discoverRowsWrap .d-card");
    if (typeof discoverState === "undefined" || !Array.isArray(discoverState.items)) return;
    const byId = new Map();
    discoverState.items.forEach((it) => { if (it && it.tvmazeId) byId.set(String(it.tvmazeId), it); });
    cards.forEach((card) => {
      const id = card.dataset.tvmazeId || card.dataset.id || "";
      const item = id ? byId.get(String(id)) : null;
      const oldBadge = card.querySelector(".sh-cr-type-badge");
      if (oldBadge) oldBadge.remove();
      if (!isCr && (!item || !item.isCrunchyroll)) {
        card.style.display = "";
        return;
      }
      const isCrunchy = item ? (item.platform === "Crunchyroll" || item.isCrunchyroll) : card.textContent.includes("Crunchyroll");
      if (!isCrunchy) { card.style.display = ""; return; }
      const crType = (item && item.crType) ? item.crType : "licensed";
      const badgeHost = card.querySelector(".d-card-badges, .d-card-meta, .d-card-body") || card;
      const b = document.createElement("span");
      b.className = "sh-cr-type-badge " + (crType === "original" ? "is-orig" : "is-lic");
      b.textContent = crType === "original" ? "أصلي" : "يعرض عليه";
      badgeHost.appendChild(b);

      if (isCr && typeof crOriginFilter !== "undefined" && crOriginFilter !== "all") {
        card.style.display = (crType === crOriginFilter) ? "" : "none";
      } else {
        card.style.display = "";
      }
    });
  }

  function initCrOriginFilter() {
    const bar = document.getElementById("shCrOriginBar");
    if (bar) {
      bar.addEventListener("click", (e) => {
        const chip = e.target.closest(".sh-cr-origin-chip");
        if (!chip) return;
        bar.querySelectorAll(".sh-cr-origin-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        if (typeof crOriginFilter !== "undefined") crOriginFilter = chip.dataset.crtype || "all";
        applyCrFilterAndBadges();
      });
    }
    const dModal = document.getElementById("discoverModal");
    if (dModal) {
      const mo = new MutationObserver(() => {
        clearTimeout(window.__shCrBadgeT);
        window.__shCrBadgeT = setTimeout(applyCrFilterAndBadges, 60);
      });
      const grid = document.getElementById("discoverGrid");
      const rows = document.getElementById("discoverRowsWrap");
      if (grid) mo.observe(grid, { childList: true });
      if (rows) mo.observe(rows, { childList: true });
      dModal.addEventListener("click", (e) => {
        if (e.target.closest("#discoverPlatforms, #discoverTabs, #discoverPresetsBar")) {
          setTimeout(applyCrFilterAndBadges, 120);
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCrOriginFilter, { once: true });
  } else {
    initCrOriginFilter();
  }
})();

/* v1.52.0: Movies Cinema Lounge (Tools Popover + Unified Filter Drawers + Badges) */
(function () {
  function syncMvFilterBadges() {
    // Explore badge
    const expBadge = document.getElementById("mvExploreFilterBadge");
    if (expBadge) {
      let c = 0;
      const s = document.getElementById("mvExploreSort");
      if (s && s.selectedIndex > 0) c++;
      ["mvExploreLang", "mvExploreMinRating", "mvExploreYear"].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.value && el.value !== "ALL" && el.value !== "0") c++;
      });
      const dl = document.getElementById("mvDataLangSelect");
      if (dl && dl.selectedIndex > 0) c++;
      expBadge.textContent = String(c);
      expBadge.style.display = c > 0 ? "inline-flex" : "none";
    }
    // Library badge
    const libBadge = document.getElementById("mvLibFilterBadge");
    if (libBadge) {
      let c = 0;
      ["mvRuntimeFilter", "mvListFilter"].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.value && el.value !== "ALL" && el.value !== "all" && el.value !== "") c++;
      });
      const so = document.getElementById("mvSortSelect");
      if (so && so.selectedIndex > 0) c++;
      libBadge.textContent = String(c);
      libBadge.style.display = c > 0 ? "inline-flex" : "none";
    }
  }

  function initMoviesCinemaLounge() {
    const backdrop = document.getElementById("mvFiltersBackdrop");
    const libDrawer = document.getElementById("mvLibFiltersDrawer");
    const expDrawer = document.getElementById("mvExploreFiltersDrawer");
    const libBtn = document.getElementById("mvLibFiltersToggleBtn");
    const expBtn = document.getElementById("mvExploreFiltersToggleBtn");
    const toolsBtn = document.getElementById("mvLibToolsToggleBtn");
    const toolsPop = document.getElementById("mvLibToolsPopover");

    function closeAllDrawers() {
      [libDrawer, expDrawer].forEach(d => d && d.classList.add("collapsed"));
      [libBtn, expBtn].forEach(b => b && b.setAttribute("aria-expanded", "false"));
      if (backdrop) backdrop.classList.remove("open");
      document.body.classList.remove("sh-scroll-lock");
    }

    function openDrawer(drawer, btn) {
      closeAllDrawers();
      if (toolsPop) { toolsPop.hidden = true; toolsBtn?.setAttribute("aria-expanded", "false"); }
      if (!drawer) return;
      drawer.classList.remove("collapsed");
      btn?.setAttribute("aria-expanded", "true");
      backdrop?.classList.add("open");
      document.body.classList.add("sh-scroll-lock");
    }

    libBtn?.addEventListener("click", () => {
      if (libDrawer?.classList.contains("collapsed")) openDrawer(libDrawer, libBtn);
      else closeAllDrawers();
    });
    expBtn?.addEventListener("click", () => {
      if (expDrawer?.classList.contains("collapsed")) openDrawer(expDrawer, expBtn);
      else closeAllDrawers();
    });
    ["mvLibFiltersCloseBtn", "mvLibFiltersApplyBtn", "mvExploreFiltersCloseBtn", "mvExploreFiltersApplyBtn"].forEach(id => {
      document.getElementById(id)?.addEventListener("click", closeAllDrawers);
    });
    backdrop?.addEventListener("click", closeAllDrawers);

    // Tools popover toggle
    toolsBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!toolsPop) return;
      const willOpen = toolsPop.hidden;
      toolsPop.hidden = !willOpen;
      toolsBtn.setAttribute("aria-expanded", String(willOpen));
    });
    toolsPop?.addEventListener("click", (e) => {
      if (e.target.closest("button")) {
        setTimeout(() => {
          toolsPop.hidden = true;
          toolsBtn?.setAttribute("aria-expanded", "false");
        }, 60);
      }
    });
    document.addEventListener("click", (e) => {
      if (toolsPop && !toolsPop.hidden && !e.target.closest(".mv-tools-menu-wrap")) {
        toolsPop.hidden = true;
        toolsBtn?.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllDrawers();
        if (toolsPop && !toolsPop.hidden) {
          toolsPop.hidden = true;
          toolsBtn?.setAttribute("aria-expanded", "false");
        }
      }
    });

    const mvSec = document.getElementById("moviesViewSection");
    if (mvSec) {
      mvSec.addEventListener("change", () => setTimeout(syncMvFilterBadges, 40));
      mvSec.addEventListener("click", (e) => {
        if (e.target.closest("#shResetMvFiltersBtn")) setTimeout(syncMvFilterBadges, 80);
      });
      setTimeout(syncMvFilterBadges, 350);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMoviesCinemaLounge, { once: true });
  } else {
    initMoviesCinemaLounge();
  }
})();