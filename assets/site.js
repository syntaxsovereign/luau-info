(function () {
  "use strict";

  const STORAGE_KEY = "luau_lang";
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

  const IDENTITY = {
    name: "Syntaxsovereign",
    alias: "duce",
    domain: "luau.info",
    email: "syntaxsovereign@gmail.com",
    discordHandle: "syntaxsovereign",
    discordInvite: "https://discord.gg/4EnVAV6RV2",
    githubUrl: "https://github.com/syntaxsovereign",
    robloxUrl: "https://www.roblox.com/users/1665326183/profile"
  };

  const STRINGS = {
    tr: {
      "nav.aria": "Ana gezinme",
      "lang.aria": "Dil seçimi",
      "nav.projects": "Projeler",
      "nav.approach": "Hakkımda",
      "nav.history": "Geçmiş",
      "nav.contact": "İletişim",
      "back.label": "Geri",
      "footer.status": "İş tekliflerine açık",
      "copied": "Kopyalandı:",

      "home.title": "luau.info — Syntaxsovereign",
      "hero.lead": "2021'den beri Roblox için Luau anti-cheat sistemleri yazıyorum.",
      "hero.verified": "Doğrulanmış",
      "hero.cta": "Projeler",
      "hero.secondary": "İletişim →",

      "projects.title": "Projeler — luau.info",
      "projects.heading": "Seçili Projeler.",
      "projects.more": "İncele →",
      "drawer.close": "Kapat",
      "drawer.problem": "Sorun",
      "drawer.approach": "Yaklaşım",
      "drawer.stack": "Araçlar",
      "p1.type": "Roblox",
      "p1.desc": "Sunucu tarafında çalışan, hile ve exploit denemelerini engelleyen Roblox koruma sistemi.",
      "p2.type": "Roblox",
      "p2.desc": "Yasaklama, kick ve yetkili loglarını tek panelde toplayan oyun içi yönetim sistemi.",
      "p3.type": "Discord",
      "p3.desc": "Silinen kanal ve rolleri otomatik geri yükleyen, raid engellemeli Discord güvenlik botu.",
      "p4.type": "Discord",
      "p4.desc": "Yetkili mesai sürelerini ve ticket süreçlerini düzenleyen sade Discord yönetim botu.",

      "approach.title": "Hakkımda — luau.info",
      "approach.manifesto": "Karmaşık değil, gerçekten çalışan sistemler.",
      "approach.sub": "2021’den beri Roblox geliştirme tarafında ağırlıklı olarak anti-cheat ve scripting üzerine çalışıyorum. Kodlamanın yanında web siteleri yapıyor, Grand Alfheim ve Beşiktaş sunucularında aktif moderatörlük yapıyorum.",
      "approach.stack": "Luau · Anti-Cheat · Exploit Analizi · Rojo · GitHub · HTML / CSS / JS · React · Node.js · Discord.js",
      "pil1.title": "Anti-Cheat",
      "pil1.desc": "Exploit analizi, istemci güvenliği ve sunucu tarafı doğrulama.",
      "pil2.title": "Web & Bot",
      "pil2.desc": "Sade web arayüzleri, React/Node.js servisleri ve Discord botları.",
      "pil3.title": "Sunucu Yönetimi",
      "pil3.desc": "Aktif oyun topluluklarında moderasyon ve yetkili düzeni.",

      "history.title": "Geçmiş — luau.info",
      "history.heading": "Görev Geçmişi.",
      "h.col.org": "Sunucu",
      "h.col.role": "Rol",
      "h.col.period": "Dönem",
      "h.col.status": "Durum",
      "h.mod": "Moderatör",
      "h.exmod": "Eski Moderatör",
      "h.acadmin": "Anti-Cheat ve Admin",
      "h.ongoing": "Devam ediyor",
      "h.active": "Aktif",
      "h.past": "Geçmiş",

      "contact.title": "İletişim — luau.info",
      "contact.heading": "İletişim.",
      "copy.email": "E-postayı kopyala",
      "copy.discord": "Discord: syntaxsovereign",
      "copy.done": "✓ Kopyalandı",
      "discord.server": "Discord Sunucusu ↗",
      "contact.note": "Roblox anti-cheat, özel script, Discord botu ve web projeleri · Genelde 24 saat içinde dönüş.",
      "nf.title": "404 — luau.info",
      "nf.heading": "Sayfa bulunamadı.",
      "nf.sub": "Aradığın adres taşınmış veya hiç oluşturulmamış olabilir.",
      "nf.home": "Ana sayfaya dön",

      "enter.aria": "Siteye giriş",
      "audio.mute": "Sesi kapat",
      "audio.unmute": "Sesi aç",
      "audio.volume": "Ses seviyesi"
    },
    en: {
      "nav.aria": "Primary navigation",
      "lang.aria": "Language switcher",
      "nav.projects": "Projects",
      "nav.approach": "About",
      "nav.history": "History",
      "nav.contact": "Contact",
      "back.label": "Back",
      "footer.status": "Available for work",
      "copied": "Copied:",

      "home.title": "luau.info — Syntaxsovereign",
      "hero.lead": "Writing server-side Luau anti-cheat systems for Roblox since 2021.",
      "hero.verified": "Verified",
      "hero.cta": "Projects",
      "hero.secondary": "Contact →",

      "projects.title": "Projects — luau.info",
      "projects.heading": "Selected Projects.",
      "projects.more": "Details →",
      "drawer.close": "Close",
      "drawer.problem": "Problem",
      "drawer.approach": "Approach",
      "drawer.stack": "Stack",
      "p1.type": "Roblox",
      "p1.desc": "Server-side Roblox anti-cheat built to catch exploits and client tampering.",
      "p2.type": "Roblox",
      "p2.desc": "In-game admin panel bringing bans, kicks, and staff logs into one place.",
      "p3.type": "Discord",
      "p3.desc": "Discord security bot that restores deleted channels/roles and blocks raids.",
      "p4.type": "Discord",
      "p4.desc": "Clean Discord bot for tracking staff shifts and handling support tickets.",

      "approach.title": "About — luau.info",
      "approach.manifesto": "Simple systems that actually hold up.",
      "approach.sub": "I've been working in Roblox development since 2021, mostly focused on anti-cheat and scripting. Alongside coding, I build websites and actively moderate Grand Alfheim and Beşiktaş.",
      "approach.stack": "Luau · Anti-Cheat · Exploit Analysis · Rojo · GitHub · HTML / CSS / JS · React · Node.js · Discord.js",
      "pil1.title": "Anti-Cheat",
      "pil1.desc": "Exploit analysis, client hardening, and server-side validation.",
      "pil2.title": "Web & Bots",
      "pil2.desc": "Clean web interfaces, React/Node.js services, and Discord bots.",
      "pil3.title": "Server Admin",
      "pil3.desc": "Active moderation and staff coordination across game communities.",

      "history.title": "History — luau.info",
      "history.heading": "Server History.",
      "h.col.org": "Server",
      "h.col.role": "Role",
      "h.col.period": "Period",
      "h.col.status": "Status",
      "h.mod": "Moderator",
      "h.exmod": "Former Moderator",
      "h.acadmin": "Anti-Cheat & Admin",
      "h.ongoing": "Current",
      "h.active": "Active",
      "h.past": "Past",

      "contact.title": "Contact — luau.info",
      "contact.heading": "Get in Touch.",
      "copy.email": "Copy email",
      "copy.discord": "Discord: syntaxsovereign",
      "copy.done": "✓ Copied",
      "discord.server": "Discord Server ↗",
      "contact.note": "Roblox anti-cheat, custom scripting, Discord bots, and web projects · Replies within 24 hours.",
      "nf.title": "404 — luau.info",
      "nf.heading": "Page not found.",
      "nf.sub": "The page you are looking for may have moved or never existed.",
      "nf.home": "Back to home",

      "enter.aria": "Enter site",
      "audio.mute": "Mute audio",
      "audio.unmute": "Unmute audio",
      "audio.volume": "Volume"
    }
  };

  const TYPEWRITER_LINES = {
    tr: [
      "2021'den beri Roblox için Luau anti-cheat sistemleri yazıyorum.",
      "Exploit analizi ve sunucu güvenliği üzerine çalışıyorum.",
      "Büyük oyun sunucularında yöneticilik ve moderasyon yapıyorum.",
      "Grand Alfheim ve Beşiktaş sunucularında aktif moderatörüm.",
      "Oyun araçlarından web sitelerine kadar temiz sistemler kuruyorum."
    ],
    en: [
      "Writing server-side Luau anti-cheat systems for Roblox since 2021.",
      "Focused on exploit analysis and keeping game servers clean.",
      "Experienced game & server administrator across active communities.",
      "Currently moderating Grand Alfheim and Beşiktaş.",
      "Building reliable in-game systems, Discord tools, and web apps."
    ]
  };

  const PROJECT_DETAILS = {
    p1: {
      num: "01",
      title: "Aegis Anti-Cheat",
      typeKey: "p1.type",
      summaryKey: "p1.desc",
      stack: ["Luau", "Anti-Cheat", "Roblox Studio", "Exploit Analysis"],
      tr: {
        problem: "İstemci tarafına güvenen oyunlarda hız, uçma ve remote suistimalleri oyun deneyimini kısa sürede bozuyordu.",
        approach: "Hareket, zamanlama ve remote isteklerini tamamen sunucu tarafında doğrulayan hafif bir Luau koruma katmanı kuruldu. Hatalı pozitifleri en aza indirmek için eşikli uyarı, otomatik kayıt ve istemci manipülasyon tespiti tek yapıda birleştirildi."
      },
      en: {
        problem: "Games relying on client checks quickly break down under speed, fly, and remote-event abuse.",
        approach: "Built a lightweight server-side Luau validation layer verifying movement, timing, and remote calls against server authority. Combined thresholded flags, tamper detection, and clean logging to catch exploits while keeping false positives low."
      }
    },
    p2: {
      num: "02",
      title: "Syntax Admin Panel",
      typeKey: "p2.type",
      summaryKey: "p2.desc",
      stack: ["Luau", "GUI", "Command Parser", "Moderation"],
      tr: {
        problem: "Dağınık sohbet komutları yetkili ekibinin hızlı müdahale etmesini ve geçmiş işlemleri takip etmesini zorlaştırıyordu.",
        approach: "Ban, kick ve temel yetkili işlemlerini tek bir sade arayüzde toplayan oyun içi yönetim paneli geliştirildi. Rol tabanlı yetki kontrolü, tutarlı komut ayrıştırıcı ve otomatik işlem kayıtları ile ekip içi müdahale süreci düzenli hâle getirildi."
      },
      en: {
        problem: "Scattered chat commands slowed down moderation and made tracking past staff actions unreliable.",
        approach: "Created a clean in-game management panel consolidating bans, kicks, and moderation workflows in one interface. Backed by role-based permission checks, a predictable command parser, and structured staff action logs for reliable auditing."
      }
    },
    p3: {
      num: "03",
      title: "Syntax Bot Ecosystem",
      typeKey: "p3.type",
      summaryKey: "p3.desc",
      stack: ["Node.js", "TypeScript", "discord.js v14", "SQLite WAL"],
      media: [
        { kind: "video", src: "/assets/media/syntax-bot-demo.mp4", poster: "/assets/media/syntax-bot-poster.jpg", labelTr: "Demo Video", labelEn: "Demo Video", meta: "1080P · 60FPS" },
        { kind: "image", src: "/assets/media/01-guard-bot-live.png", labelTr: "Guard Bot · Anti-Nuke", labelEn: "Guard Bot · Anti-Nuke", meta: "#guard-log" },
        { kind: "image", src: "/assets/media/02-activity-shift-live.png", labelTr: "Activity Bot · Mesai Paneli", labelEn: "Activity Bot · Shift Panel", meta: "#shift-panel" },
        { kind: "image", src: "/assets/media/03-activity-report-live.png", labelTr: "Activity Bot · Haftalık Rapor", labelEn: "Activity Bot · Weekly Report", meta: "#activity-reports" },
        { kind: "image", src: "/assets/media/04-moderation-cases-live.png", labelTr: "Moderation Bot · Sicil & AutoMod", labelEn: "Moderation Bot · Cases & AutoMod", meta: "#mod-log" },
        { kind: "image", src: "/assets/media/05-ticket-system-live.png", labelTr: "Moderation Bot · Ticket Sistemi", labelEn: "Moderation Bot · Ticket System", meta: "#create-a-ticket" },
        { kind: "image", src: "/assets/media/06-ticket-transcript-html.png", labelTr: "HTML Ticket Transcript", labelEn: "HTML Ticket Transcript", meta: "ARCHIVE" }
      ],
      tr: {
        problem: "Yüksek trafikli sunucularda güvenlik, yetkili takibi ve moderasyonu tek botta toplamak hata ve rate-limit riski yaratıyordu.",
        approach: "3 izole Node.js process'i (Guard, Activity, Moderation) ve paylaşımlı SQLite WAL veritabanı (9 tablo) ile kurulan üretim seviyesi Discord ekosistemi. Anti-nuke snapshot kurtarma, bellek tamponlu ses/mesaj analitiği, butonlu mesai paneli, 4 kademeli AutoMod, atomik sicil sistemi ve HTML/TXT ticket arşivleme içerir."
      },
      en: {
        problem: "Combining security, staff analytics, and moderation inside one bot created rate-limit contention and single points of failure.",
        approach: "Engineered as three isolated Node.js processes (Guard, Activity, Moderation) sharing a concurrent SQLite WAL database (9 tables). Delivers anti-nuke snapshot recovery, buffered voice/message analytics, button-driven shift tracking, 4-tier AutoMod, atomic case numbering, and HTML/TXT ticket transcripts."
      }
    },
    p4: {
      num: "04",
      title: "Departman Bot",
      typeKey: "p4.type",
      summaryKey: "p4.desc",
      stack: ["Node.js", "Discord.js", "JSON"],
      tr: {
        problem: "Aktif topluluklarda yetkili mesai takibi ve destek talepleri manuel yürütüldüğünde karışıklık çıkıyordu.",
        approach: "Yetkili giriş-çıkış mesai kayıtlarını ve destek ticket süreçlerini tek bot altında toplayan hafif bir Discord yönetim aracı geliştirildi. Yapılandırılmış JSON depolama sayesinde ek veritabanı yükü olmadan kolay kurulum ve düzenli takip sağlar."
      },
      en: {
        problem: "Tracking staff shift hours and support tickets manually becomes messy quickly inside active communities.",
        approach: "Built a lightweight Discord operations bot combining shift check-in tracking and organized support ticket channels in one tool. Uses structured JSON storage for zero-overhead deployment and clean, readable staff history."
      }
    }
  };

  let ambientFirstFrame = false;
  let gatePaused = false;
  let resumeAmbient = null;

  (function initAmbientCanvas() {
    const vig = document.querySelector(".bg-vignette");
    if (vig && !document.querySelector(".mist-layer")) {
      const layer = document.createElement("div");
      layer.className = "mist-layer";
      layer.setAttribute("aria-hidden", "true");
      layer.innerHTML =
        '<span class="mist-band mist-1"></span>' +
        '<span class="mist-band mist-2"></span>' +
        '<span class="mist-band mist-3"></span>';
      vig.parentNode.insertBefore(layer, vig);
    }
    ambientFirstFrame = true;
    resumeAmbient = () => {};
  })();

  function readLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "tr" || saved === "en") return saved;
    } catch (_) {}

    const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "en"];
    return String(langs[0] || "en").toLowerCase().startsWith("tr") ? "tr" : "en";
  }
  function saveLang(v) {
    try { window.localStorage.setItem(STORAGE_KEY, v); } catch (_) {}
  }

  let lang = readLang();
  let toastTimer = null;
  let swapTimer = null;
  let navSeq = 0;
  let ghostTimer = null;
  let routeBarDelayTimer = null;
  const pageCache = new Map();
  const preloadedImages = new Map();
  const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";

  function normalizeRoute(urlStr) {
    try {
      let p = new URL(urlStr, window.location.href).pathname;
      p = p.replace(/\/index\.html$/i, "/").replace(/\.html$/i, "");
      if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
      return p || "/";
    } catch (_) {
      return "/";
    }
  }

  function cleanAbsUrl(urlStr) {
    try {
      const u = new URL(urlStr, window.location.href);
      if (isHttp && u.origin === window.location.origin) {
        u.pathname = normalizeRoute(u.href);
      }
      return u.href;
    } catch (_) {
      return urlStr;
    }
  }

  if (isHttp) {
    const cleanPath = normalizeRoute(window.location.href);
    if (cleanPath !== window.location.pathname) {
      window.history.replaceState(
        window.history.state,
        "",
        cleanPath + window.location.search + window.location.hash
      );
    }
  }

  const routeStack = [cleanAbsUrl(window.location.href)];

  const ui = (k) => (STRINGS[lang] && STRINGS[lang][k]) || k;

  function syncHeaderForRoute(urlStr) {
    const current = normalizeRoute(urlStr);
    const backBtn = ensureHeaderBackButton();
    if (backBtn) {
      const shouldHide = (current === "/");
      if (backBtn.hidden !== shouldHide) backBtn.hidden = shouldHide;
    }

    document.querySelectorAll(".nav-links a").forEach((a) => {
      const target = normalizeRoute(a.getAttribute("href") || "");
      const isCur = a.getAttribute("aria-current") === "page";
      if (target === current && !isCur) a.setAttribute("aria-current", "page");
      else if (target !== current && isCur) a.removeAttribute("aria-current");
    });
  }

  function ensureHeaderBackButton() {
    const left = document.querySelector(".header-left");
    if (!left) {
      const inner = document.querySelector(".header-inner");
      const brand = inner && inner.querySelector(".brand");
      if (!inner || !brand) return null;
      const wrap = document.createElement("div");
      wrap.className = "header-left";
      brand.parentNode.insertBefore(wrap, brand);
      wrap.appendChild(brand);
      return ensureHeaderBackButton();
    }
    let btn = left.querySelector(".header-back");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "header-back";
      btn.setAttribute("data-back-btn", "");
      btn.innerHTML = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-i18n="back.label">${ui("back.label")}</span>`;
      left.insertBefore(btn, left.firstChild);
    }
    return btn;
  }

  let hasProjectCards = Boolean(document.querySelector(".project-card"));

  function applyIdentity(root) {
    const scope = root || document;
    if (!root) hasProjectCards = Boolean(document.querySelector(".project-card"));
    const year = new Date().getFullYear();
    const [a, b] = IDENTITY.domain.split(".");
    scope.querySelectorAll('[data-id="brand"]').forEach((el) => { el.innerHTML = `${a}<span>.${b}</span>`; });
    scope.querySelectorAll('[data-id="name"]').forEach((el) => {
      el.textContent = IDENTITY.name;
      el.setAttribute("data-text", IDENTITY.name);
    });
    scope.querySelectorAll('[data-id="email"]').forEach((el) => { el.textContent = IDENTITY.email; });
    scope.querySelectorAll('[data-id="copyright"]').forEach((el) => { el.textContent = `© ${year} ${IDENTITY.name} (${IDENTITY.alias}) · ${IDENTITY.domain}`; });
    scope.querySelectorAll('[data-href-id="githubUrl"]').forEach((el) => el.setAttribute("href", IDENTITY.githubUrl));
    scope.querySelectorAll('[data-href-id="discordInvite"]').forEach((el) => el.setAttribute("href", IDENTITY.discordInvite));
    scope.querySelectorAll('[data-href-id="robloxUrl"]').forEach((el) => el.setAttribute("href", IDENTITY.robloxUrl));
  }

  const AUDIO_VOL_KEY = "luau_volume";
  const ENTER_SESSION_KEY = "luau_entered";
  const DEFAULT_VOL = 0.45;
  let audioEl = null;
  let audioCtrl = null;
  let audioBtn = null;
  let audioSlider = null;
  let audioFadeRaf = null;
  let savedVolume = DEFAULT_VOL;
  let isMuted = false;

  function hasEnteredSession() {
    try { return window.sessionStorage.getItem(ENTER_SESSION_KEY) === "1"; }
    catch (_) { return false; }
  }

  function markEnteredSession() {
    try { window.sessionStorage.setItem(ENTER_SESSION_KEY, "1"); } catch (_) {}
  }

  function readSavedVolume() {
    try {
      const str = window.localStorage.getItem(AUDIO_VOL_KEY);
      if (str === null) return DEFAULT_VOL;
      const raw = parseFloat(str);
      if (!Number.isNaN(raw) && raw >= 0 && raw <= 1) return raw;
    } catch (_) {}
    return DEFAULT_VOL;
  }

  function writeSavedVolume(v) {
    try { window.localStorage.setItem(AUDIO_VOL_KEY, String(Number(v.toFixed(2)))); } catch (_) {}
  }

  function speakerSvg(muted, vol) {
    if (muted || vol <= 0.001) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>';
    }
    if (vol < 0.45) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  }

  function syncAudioUI() {
    if (!audioCtrl || !audioBtn || !audioSlider) return;
    const effectiveVol = isMuted ? 0 : savedVolume;
    audioBtn.innerHTML = speakerSvg(isMuted, effectiveVol);
    const label = isMuted ? ui("audio.unmute") : ui("audio.mute");
    audioBtn.setAttribute("aria-label", label);
    audioBtn.setAttribute("title", label);
    audioBtn.setAttribute("aria-pressed", String(isMuted));
    audioSlider.setAttribute("aria-label", ui("audio.volume"));
    audioSlider.value = String(Math.round(effectiveVol * 100));
    audioSlider.style.setProperty("--vol-pct", `${Math.round(effectiveVol * 100)}%`);
    audioCtrl.classList.toggle("is-muted", isMuted || effectiveVol <= 0.001);
  }

  function cancelAudioFade() {
    if (audioFadeRaf !== null) {
      window.cancelAnimationFrame(audioFadeRaf);
      audioFadeRaf = null;
    }
  }

  function fadeVolumeTo(target, durationMs) {
    if (!audioEl) return;
    cancelAudioFade();
    const startVol = audioEl.volume;
    const startTime = performance.now();
    let lastTick = 0;
    if (durationMs <= 0) {
      audioEl.volume = target;
      return;
    }
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      if (t >= 1 || now - lastTick >= 36) {
        lastTick = now;
        const eased = 1 - Math.pow(1 - t, 3);
        audioEl.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      }
      if (t < 1) audioFadeRaf = window.requestAnimationFrame(step);
      else audioFadeRaf = null;
    };
    audioFadeRaf = window.requestAnimationFrame(step);
  }

  function initAudioAndGate() {
    savedVolume = readSavedVolume();
    isMuted = savedVolume <= 0;

    audioEl = document.createElement("audio");
    audioEl.id = "bg-audio";
    audioEl.src = isHttp ? "/assets/track.mp3" : "./assets/track.mp3";
    audioEl.loop = true;
    audioEl.preload = "metadata";
    audioEl.volume = 0;
    document.body.appendChild(audioEl);

    audioCtrl = document.createElement("div");
    audioCtrl.className = "audio-ctrl";
    audioCtrl.innerHTML =
      '<div class="audio-slider-wrap">' +
        '<input type="range" class="audio-slider" min="0" max="100" step="1" value="45" />' +
      '</div>' +
      '<button type="button" class="audio-btn"></button>' +
      '<span class="audio-progress" aria-hidden="true"><span class="audio-progress-fill"></span></span>';
    document.body.appendChild(audioCtrl);

    const progressFill = audioCtrl.querySelector(".audio-progress-fill");
    audioEl.addEventListener("timeupdate", () => {
      if (!progressFill || !audioEl.duration) return;
      progressFill.style.transform = `scaleX(${Math.min(1, audioEl.currentTime / audioEl.duration).toFixed(4)})`;
    });

    audioBtn = audioCtrl.querySelector(".audio-btn");
    audioSlider = audioCtrl.querySelector(".audio-slider");

    function toggleAudioMute() {
      if (!audioEl) return;
      cancelAudioFade();
      if (!isMuted && !audioEl.paused) {
        isMuted = true;
        audioEl.pause();
      } else {
        isMuted = false;
        if (savedVolume <= 0) {
          savedVolume = DEFAULT_VOL;
          writeSavedVolume(savedVolume);
        }
        audioEl.volume = savedVolume;
        const p = audioEl.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
      syncAudioUI();
    }

    audioBtn.addEventListener("click", toggleAudioMute);

    document.addEventListener("keydown", (e) => {
      if (e.key !== "m" && e.key !== "M") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (document.getElementById("enter-screen")) return;
      toggleAudioMute();
    });

    audioSlider.addEventListener("input", () => {
      if (!audioEl) return;
      cancelAudioFade();
      const v = Math.max(0, Math.min(1, Number(audioSlider.value) / 100));
      if (v <= 0.001) {
        isMuted = true;
        audioEl.volume = 0;
        if (!audioEl.paused) audioEl.pause();
      } else {
        isMuted = false;
        savedVolume = v;
        writeSavedVolume(v);
        audioEl.volume = v;
        if (audioEl.paused) {
          const p = audioEl.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      }
      syncAudioUI();
    });

    syncAudioUI();

    if (document.body.getAttribute("data-title-key") === "nf.title") {
      audioCtrl.classList.add("is-visible");
      return;
    }

    if (hasEnteredSession()) {

      const existingGate = document.getElementById("enter-screen");
      if (existingGate) existingGate.remove();
      document.documentElement.classList.remove("enter-skip");
      isMuted = true;
      syncAudioUI();
      audioCtrl.classList.add("is-visible");
      triggerEnter();
      startTypewriter();
      return;
    }

    showEntryGate();
  }

  function lockBodyScroll() {
    const sbw = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.documentElement.style.setProperty("--scrollbar-comp", `${sbw}px`);
    document.body.classList.add("is-scroll-locked");
  }

  function unlockBodyScroll() {
    document.body.classList.remove("is-scroll-locked");
    document.documentElement.style.removeProperty("--scrollbar-comp");
  }

  function triggerEnterHandoff() {

    const els = document.querySelectorAll("main .enter");
    for (let i = 0; i < els.length; i++) {
      els[i].classList.add("is-in");
    }
    window.setTimeout(() => {
      for (let i = 0; i < els.length; i++) {
        els[i].classList.add("is-ready");
      }
      document.body.classList.remove("is-enter-handoff");
    }, 960);
  }

  function showEntryGate() {
    let gate = document.getElementById("enter-screen");
    if (gate && gate.dataset.bound === "1") return;

    document.documentElement.classList.remove("enter-skip");

    if (!gate) {
      gate = document.createElement("div");
      gate.id = "enter-screen";
      gate.className = "enter-screen";
      gate.setAttribute("role", "dialog");
      gate.setAttribute("aria-modal", "true");
      gate.setAttribute("tabindex", "0");
      gate.innerHTML =
        '<span class="enter-half enter-half-top" aria-hidden="true"></span>' +
        '<span class="enter-half enter-half-bot" aria-hidden="true"></span>' +
        '<div class="enter-mask">' +
          '<p class="enter-word" aria-label="Blessed">𝕭 𝖑 𝖊 𝖘 𝖘 𝖊 𝖉</p>' +
        '</div>';
      document.body.appendChild(gate);
    } else if (!gate.querySelector(".enter-half-top")) {
      const top = document.createElement("span");
      top.className = "enter-half enter-half-top";
      top.setAttribute("aria-hidden", "true");
      const bot = document.createElement("span");
      bot.className = "enter-half enter-half-bot";
      bot.setAttribute("aria-hidden", "true");
      gate.insertBefore(bot, gate.firstChild);
      gate.insertBefore(top, gate.firstChild);
    }

    gate.dataset.bound = "1";
    gate.setAttribute("aria-label", ui("enter.aria"));

    document.body.classList.add("is-enter-handoff");
    document.querySelectorAll("main .enter").forEach((el) => el.classList.remove("is-in", "is-ready"));
    const leadEl = document.querySelector(".hero-lead");
    if (leadEl) {
      const lines = TYPEWRITER_LINES[lang] || TYPEWRITER_LINES.tr;
      leadEl.innerHTML = '<span class="tw-text"></span><span class="tw-caret" aria-hidden="true"></span>';
      leadEl.setAttribute("aria-label", lines[0]);
    }

    let entered = false;

    function runReveal() {

      gatePaused = true;
      document.body.classList.add("is-revealing");

      window.requestAnimationFrame(() => {
        gate.classList.add("is-leaving");
      });

      window.setTimeout(triggerEnterHandoff, 180);

      window.setTimeout(() => {
        if (audioCtrl) audioCtrl.classList.add("is-visible");
      }, 540);

      window.setTimeout(() => {
        startTypewriter(true);
      }, 580);

      window.setTimeout(() => {
        document.body.classList.remove("is-revealing");
        unlockBodyScroll();
        gate.remove();
      }, 810);

      window.setTimeout(() => {
        gatePaused = false;
        if (resumeAmbient) resumeAmbient();
      }, 900);
    }

    function waitForCanvasThenReveal() {
      if (ambientFirstFrame) {
        runReveal();
      } else {
        window.requestAnimationFrame(waitForCanvasThenReveal);
      }
    }

    function enterSite() {
      if (entered) return;
      entered = true;
      markEnteredSession();

      if (audioEl) {
        isMuted = false;
        audioEl.volume = 0;
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.then(() => {
            fadeVolumeTo(savedVolume, 820);
          }).catch(() => {
            isMuted = true;
            syncAudioUI();
          });
        } else {
          fadeVolumeTo(savedVolume, 820);
        }
        syncAudioUI();
      }

      waitForCanvasThenReveal();
    }

    gate.addEventListener("click", enterSite);
    gate.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterSite();
      }
    });

    lockBodyScroll();
    window.requestAnimationFrame(() => gate.focus({ preventScroll: true }));
  }

  function initCustomCursor() {
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const aura = document.createElement("div");
    aura.className = "cur-aura";
    aura.setAttribute("aria-hidden", "true");

    const ring = document.createElement("div");
    ring.className = "cur-ring";
    ring.setAttribute("aria-hidden", "true");

    const dot = document.createElement("div");
    dot.className = "cur-dot";
    dot.setAttribute("aria-hidden", "true");

    document.body.appendChild(aura);
    document.body.appendChild(ring);
    document.body.appendChild(dot);
    document.body.classList.add("has-custom-cursor");

    let tx = -100, ty = -100;
    let ringScale = 1, dotScale = 1;
    let targetRingScale = 1, targetDotScale = 1;
    let visible = false;
    let hovering = false;
    let down = false;
    let lastTarget = null;
    let dirty = false;
    let rafId = null;

    const INTERACTIVE = 'a, button, input, [role="button"], .project-card, #enter-screen, .drawer-close, .peek-main.is-zoomable';

    function flush() {
      rafId = null;
      const ds = targetDotScale - dotScale;
      const rs = targetRingScale - ringScale;
      dotScale = Math.abs(ds) < 0.004 ? targetDotScale : dotScale + ds * 0.34;
      ringScale = Math.abs(rs) < 0.004 ? targetRingScale : ringScale + rs * 0.28;

      if (dirty || Math.abs(ds) >= 0.004 || Math.abs(rs) >= 0.004) {
        dirty = false;
        dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${dotScale.toFixed(3)})`;
        ring.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${ringScale.toFixed(3)})`;
        aura.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }

      if (Math.abs(targetDotScale - dotScale) >= 0.004 || Math.abs(targetRingScale - ringScale) >= 0.004) {
        rafId = window.requestAnimationFrame(flush);
      }
    }

    function schedule() {
      if (rafId === null) rafId = window.requestAnimationFrame(flush);
    }

    function updateScaleTargets() {
      targetRingScale = down ? 0.8 : hovering ? 1.48 : 1;
      targetDotScale = hovering ? 0.6 : 1;
      schedule();
    }

    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      dirty = true;

      if (!visible) {
        visible = true;
        document.body.classList.add("is-cur-visible");
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        const nextHover = Boolean(e.target && e.target.closest && e.target.closest(INTERACTIVE));
        if (nextHover !== hovering) {
          hovering = nextHover;
          document.body.classList.toggle("is-cur-hover", hovering);
          updateScaleTargets();
        }
      }

      schedule();
    }, { passive: true });

    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      document.body.classList.add("is-cur-down");
      updateScaleTargets();
    }, { passive: true });

    document.addEventListener("pointerup", () => {
      down = false;
      document.body.classList.remove("is-cur-down");
      updateScaleTargets();
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      visible = false;
      hovering = false;
      down = false;
      lastTarget = null;
      document.body.classList.remove("is-cur-visible", "is-cur-hover", "is-cur-down");
      updateScaleTargets();
    });

    document.addEventListener("mouseenter", () => {
      if (tx >= 0 && ty >= 0) {
        visible = true;
        document.body.classList.add("is-cur-visible");
        dirty = true;
        schedule();
      }
    });
  }

  let twTimer = null;
  let twIndex = 0;
  let twChar = 0;
  let twDeleting = false;

  function stopTypewriter() {
    if (twTimer !== null) {
      window.clearTimeout(twTimer);
      twTimer = null;
    }
  }

  function startTypewriter(reuseDom) {
    stopTypewriter();
    const el = document.querySelector(".hero-lead");
    if (!el) return;

    const lines = TYPEWRITER_LINES[lang] || TYPEWRITER_LINES.tr;
    twIndex = 0;
    twChar = 0;
    twDeleting = false;

    let span = reuseDom ? el.querySelector(".tw-text") : null;
    if (!span) {
      el.innerHTML = '<span class="tw-text"></span><span class="tw-caret" aria-hidden="true"></span>';
      span = el.querySelector(".tw-text");
    } else {
      span.textContent = "";
    }
    el.setAttribute("aria-label", lines[0]);

    function tick() {
      if (document.hidden) {
        twTimer = window.setTimeout(tick, 220);
        return;
      }
      if (!document.body.contains(span)) {
        stopTypewriter();
        return;
      }

      const full = lines[twIndex];
      if (!twDeleting) {
        twChar += 1;
        span.textContent = full.slice(0, twChar);
        if (twChar === full.length) {
          twDeleting = true;
          twTimer = window.setTimeout(tick, 2200);
          return;
        }
        const ch = full.charAt(twChar - 1);
        const delay = ch === "." || ch === "," ? 140 : 38;
        twTimer = window.setTimeout(tick, delay);
      } else {
        twChar -= 1;
        span.textContent = full.slice(0, twChar);
        if (twChar <= 0) {
          twDeleting = false;
          twIndex = (twIndex + 1) % lines.length;
          el.setAttribute("aria-label", lines[twIndex]);
          twTimer = window.setTimeout(tick, 320);
          return;
        }
        twTimer = window.setTimeout(tick, 20);
      }
    }

    twTimer = window.setTimeout(tick, 40);
  }

  function syncStackMarquee(root) {
    const wrap = (root || document).querySelector("[data-stack-marquee]");
    if (!wrap) return;
    const raw = ui("approach.stack");
    const items = raw.split(" · ").map((s) => s.trim()).filter(Boolean);
    wrap.querySelectorAll("[data-stack-group]").forEach((group) => {
      group.textContent = "";
      items.forEach((label) => {
        const span = document.createElement("span");
        span.className = "stack-item";
        span.textContent = label;
        const sep = document.createElement("span");
        sep.className = "stack-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        group.appendChild(span);
        group.appendChild(sep);
      });
    });
  }

  function applyLang(opts) {
    const skipCycle = Boolean(opts && opts.skipCycle);
    const scope = (opts && opts.root) || document;
    document.documentElement.lang = lang;
    const tk = document.body.getAttribute("data-title-key");
    if (tk) document.title = ui(tk);
    if (!opts || !opts.root) {
      const nav = document.querySelector(".nav-links");
      if (nav) nav.setAttribute("aria-label", ui("nav.aria"));
      const ls = document.querySelector(".lang-switch");
      if (ls) ls.setAttribute("aria-label", ui("lang.aria"));
      const gate = document.getElementById("enter-screen");
      if (gate) gate.setAttribute("aria-label", ui("enter.aria"));
      document.querySelectorAll(".lang-btn").forEach((b) => {
        const active = b.getAttribute("data-lang") === lang;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      syncAudioUI();
    }
    const verified = scope.querySelector(".hero-verified");
    if (verified) verified.setAttribute("aria-label", ui("hero.verified"));
    if (drawerOpenId && (!opts || !opts.root)) renderProjectDrawer(drawerOpenId);
    if (!skipCycle) syncProjectCycle(true);
    syncStackMarquee(scope);

    scope.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.classList.contains("hero-lead")) return;
      const k = el.getAttribute("data-i18n");
      const v = ui(k);
      if (v && v !== k) el.textContent = v;
    });

    if (document.body.dataset.booted === "1" && !document.getElementById("enter-screen") && (!opts || !opts.root)) {
      const fromRoute = document.body.dataset.routeTransition === "1";
      document.body.dataset.routeTransition = "0";
      window.clearTimeout(twTimer);
      const leadNow = document.querySelector(".hero-lead");
      if (leadNow) {
        if (fromRoute) {
          leadNow.innerHTML = '<span class="tw-text"></span><span class="tw-caret" aria-hidden="true"></span>';
          twTimer = window.setTimeout(() => startTypewriter(true), 300);
        } else {
          startTypewriter();
        }
      }
    }
  }

  function triggerEnter() {
    const els = document.querySelectorAll("main .enter");
    els.forEach((el) => el.classList.remove("is-in", "is-ready"));
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        els.forEach((el) => el.classList.add("is-in"));
      });
    });
    window.setTimeout(() => {
      els.forEach((el) => el.classList.add("is-ready"));
    }, 620);
  }

  function parsePage(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const nextMain = doc.querySelector("main");
    const nextFooter = doc.querySelector(".site-footer");
    return {
      titleKey: doc.body.getAttribute("data-title-key"),
      mainHtml: nextMain ? nextMain.innerHTML : null,
      footerNode: nextFooter ? nextFooter.cloneNode(true) : null
    };
  }

  async function loadPageData(absUrl) {
    const key = normalizeRoute(absUrl);
    if (pageCache.has(key)) return pageCache.get(key);
    const res = await fetch(absUrl, { credentials: "same-origin" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = parsePage(await res.text());
    pageCache.set(key, parsed);
    return parsed;
  }

  function warmMediaUrl(src) {
    if (!isHttp || !src || preloadedImages.has(src)) return;
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    preloadedImages.set(src, img);
    if (typeof img.decode === "function") img.decode().catch(() => {});
  }

  function warmProjectMedia() {
    if (!isHttp) return;
    const first = [];
    const rest = [];
    PROJECT_ORDER.forEach((pid, pIdx) => {
      const p = PROJECT_DETAILS[pid];
      if (!p || !Array.isArray(p.media)) return;
      p.media.forEach((item, mIdx) => {
        const u = item.kind === "video" ? item.poster : item.src;
        if (!u) return;
        if (pIdx === 0 && (mIdx === 0 || mIdx === 1 || mIdx === p.media.length - 1)) first.push(u);
        else rest.push(u);
      });
    });
    first.forEach(warmMediaUrl);
    if (rest.length) {
      window.setTimeout(() => rest.forEach(warmMediaUrl), 350);
    }
  }

  function prefetchAllNav() {
    if (!isHttp) return;
    const seen = new Set();
    document.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("//") || a.target === "_blank") return;
      let u;
      try { u = new URL(href, window.location.href); } catch (_) { return; }
      if (u.origin !== window.location.origin) return;
      const key = normalizeRoute(u.href);
      if (seen.has(key) || pageCache.has(key)) return;
      seen.add(key);
      fetch(cleanAbsUrl(u.href), { credentials: "same-origin" })
        .then((r) => (r.ok ? r.text() : null))
        .then((txt) => { if (txt) pageCache.set(key, parsePage(txt)); })
        .catch(() => {});
    });
    warmProjectMedia();
  }

  let routeBarEl = null;
  let routeBarTimer = null;

  function ensureRouteChrome() {
    if (!routeBarEl) {
      routeBarEl = document.createElement("div");
      routeBarEl.className = "route-bar";
      routeBarEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(routeBarEl);
    }
  }

  function startRouteChrome() {
    ensureRouteChrome();
    window.clearTimeout(routeBarTimer);
    routeBarEl.style.transition = "none";
    routeBarEl.classList.remove("is-done", "is-loading");
    routeBarEl.style.opacity = "";
    window.requestAnimationFrame(() => {
      if (!routeBarEl) return;
      routeBarEl.style.transition = "";
      routeBarEl.classList.add("is-loading");
    });
  }

  function finishRouteChrome() {
    window.clearTimeout(routeBarDelayTimer);
    if (!routeBarEl || !routeBarEl.classList.contains("is-loading")) return;
    routeBarEl.classList.remove("is-loading");
    routeBarEl.classList.add("is-done");
    window.clearTimeout(routeBarTimer);
    routeBarTimer = window.setTimeout(() => {
      if (routeBarEl) {
        routeBarEl.style.opacity = "0";
        window.setTimeout(() => {
          if (routeBarEl) {
            routeBarEl.classList.remove("is-done");
            routeBarEl.style.opacity = "";
          }
        }, 200);
      }
    }, 150);
  }

  function spawnGhost(mainEl) {
    document.querySelectorAll(".page-ghost").forEach((n) => n.remove());
    window.clearTimeout(ghostTimer);
    if (!mainEl) return null;

    const r = mainEl.getBoundingClientRect();
    const cs = window.getComputedStyle(mainEl);
    const ghost = document.createElement("div");
    ghost.className = "page-ghost";
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.top = `${r.top}px`;
    ghost.style.left = `${r.left}px`;
    ghost.style.width = `${r.width}px`;
    ghost.style.height = `${r.height}px`;
    ghost.style.paddingTop = cs.paddingTop;
    ghost.style.paddingBottom = cs.paddingBottom;

    const clone = document.createDocumentFragment();
    Array.from(mainEl.childNodes).forEach((node) => {
      clone.appendChild(node.cloneNode(true));
    });
    ghost.appendChild(clone);

    ghost.querySelectorAll("video").forEach((v) => {
      const poster = v.getAttribute("poster");
      if (poster) {
        const img = document.createElement("img");
        img.src = poster;
        img.alt = "";
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "contain";
        img.style.display = "block";
        v.replaceWith(img);
      } else {
        v.remove();
      }
    });
    ghost.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    ghost.querySelectorAll(".enter").forEach((el) => el.classList.add("is-in", "is-ready"));

    document.body.appendChild(ghost);
    return ghost;
  }

  async function navigate(href, options) {
    const opts = options || {};
    const absUrl = cleanAbsUrl(href);
    const curClean = cleanAbsUrl(window.location.href);
    if (!opts.force && absUrl === curClean) return;

    if (!isHttp) {
      window.location.href = new URL(href, window.location.href).href;
      return;
    }

    const token = ++navSeq;
    closeProjectDrawer();
    stopTypewriter();
    const activeVid = document.querySelector("main video");
    if (activeVid && !activeVid.paused) {
      try { activeVid.pause(); } catch (_) {}
    }

    const key = normalizeRoute(absUrl);
    const isCached = pageCache.has(key);
    window.clearTimeout(routeBarDelayTimer);
    if (!isCached) {
      routeBarDelayTimer = window.setTimeout(() => {
        if (token === navSeq) startRouteChrome();
      }, 120);
    }

    try {
      const data = isCached ? pageCache.get(key) : await loadPageData(absUrl);
      if (token !== navSeq) return;
      if (!data || !data.mainHtml) { window.location.href = absUrl; return; }

      const main = document.querySelector("main");
      const ghost = spawnGhost(main);

      if (data.titleKey) document.body.setAttribute("data-title-key", data.titleKey);
      else document.body.removeAttribute("data-title-key");

      const stageWrap = document.createElement("div");
      stageWrap.innerHTML = data.mainHtml;
      applyIdentity(stageWrap);
      applyLang({ root: stageWrap, skipCycle: true });
      const leadDraft = stageWrap.querySelector(".hero-lead");
      if (leadDraft) {
        leadDraft.innerHTML = '<span class="tw-text"></span><span class="tw-caret" aria-hidden="true"></span>';
      }
      stageWrap.querySelectorAll(".enter").forEach((el) => {
        el.classList.add("is-in", "is-ready");
      });

      if (main) {
        main.classList.add("is-route-enter");
        main.replaceChildren(...stageWrap.childNodes);
      }

      hasProjectCards = Boolean(main && main.querySelector(".project-card"));

      const curFooter = document.querySelector(".site-footer");
      let activeFooter = null;
      if (data.footerNode && curFooter) {
        const fDraft = data.footerNode.cloneNode(true);
        applyIdentity(fDraft);
        applyLang({ root: fDraft, skipCycle: true });
        curFooter.classList.remove("is-exiting", "is-entering");
        curFooter.replaceChildren(...fDraft.childNodes);
      } else if (data.footerNode && !curFooter) {
        const toastEl = document.getElementById("toast");
        const nextF = data.footerNode.cloneNode(true);
        applyIdentity(nextF);
        applyLang({ root: nextF, skipCycle: true });
        nextF.classList.add("is-entering");
        document.body.insertBefore(nextF, toastEl);
        activeFooter = nextF;
      } else if (!data.footerNode && curFooter) {
        curFooter.remove();
      }

      if (opts.replace) {
        window.history.replaceState({ pjax: true }, "", absUrl);
      } else if (opts.push !== false) {
        window.history.pushState({ pjax: true }, "", absUrl);
        routeStack.push(absUrl);
      }

      if (window.scrollY !== 0) window.scrollTo({ top: 0, behavior: "instant" });
      syncHeaderForRoute(absUrl);
      syncProjectCycle(true);

      const leadNow = document.querySelector(".hero-lead");
      if (leadNow && !document.getElementById("enter-screen")) {
        window.clearTimeout(twTimer);
        twTimer = window.setTimeout(() => {
          if (token === navSeq) startTypewriter(true);
        }, 200);
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (token !== navSeq) return;
          if (ghost) ghost.classList.add("is-leaving");
          if (main) main.classList.remove("is-route-enter");
          if (activeFooter) activeFooter.classList.remove("is-entering");
        });
      });

      ghostTimer = window.setTimeout(() => {
        if (ghost && ghost.isConnected) ghost.remove();
      }, 220);

      finishRouteChrome();
    } catch (_) {
      if (token !== navSeq) return;
      finishRouteChrome();
      window.location.href = absUrl;
    }
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.remove("is-shown");
    void toast.offsetWidth;
    toast.classList.add("is-shown");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-shown"), 2100);
  }

  async function copyText(val) {
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(val); ok = true; } catch (_) {}
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = val;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (_) {}
    }
    if (ok) showToast(`${ui("copied")} ${val}`);
  }

  let cardSpotRaf = null;
  let lastCardEvent = null;
  document.addEventListener("pointermove", (e) => {
    if (!hasProjectCards) return;
    lastCardEvent = e;
    if (cardSpotRaf !== null) return;
    cardSpotRaf = window.requestAnimationFrame(() => {
      cardSpotRaf = null;
      const ev = lastCardEvent;
      if (!ev || !ev.target || typeof ev.target.closest !== "function") return;
      const card = ev.target.closest(".project-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      card.style.setProperty("--my", `${ev.clientY - r.top}px`);
    });
  }, { passive: true });

  document.addEventListener("click", (e) => {
    const lb = e.target.closest("[data-lang]");
    if (lb) {
      const next = lb.getAttribute("data-lang");
      if ((next === "tr" || next === "en") && next !== lang) {
        lang = next;
        saveLang(lang);
        const main = document.querySelector("main");
        const navLinks = document.querySelector(".nav-links");
        if (REDUCED_MOTION.matches) { applyLang(); return; }
        window.clearTimeout(swapTimer);
        if (main) main.classList.add("is-lang-swap");
        if (navLinks) navLinks.classList.add("is-lang-swap");
        swapTimer = window.setTimeout(() => {
          applyLang();
          window.requestAnimationFrame(() => {
            if (main) main.classList.remove("is-lang-swap");
            if (navLinks) navLinks.classList.remove("is-lang-swap");
          });
        }, 160);
      }
      return;
    }

    const cb = e.target.closest("[data-copy-id]");
    if (cb) {
      const v = IDENTITY[cb.getAttribute("data-copy-id")];
      if (v) {
        copyText(v);
        const origKey = cb.getAttribute("data-i18n");
        cb.textContent = ui("copy.done");
        window.clearTimeout(cb._copyT);
        cb._copyT = window.setTimeout(() => {
          if (origKey) cb.textContent = ui(origKey);
        }, 1600);
      }
      return;
    }

    const pcard = e.target.closest("[data-project]");
    if (pcard) {
      openProjectDrawer(pcard.getAttribute("data-project"), pcard);
      return;
    }

    const bb = e.target.closest("[data-back-btn]");
    if (bb) {
      e.preventDefault();
      if (routeStack.length > 1) {
        window.history.back();
      } else {
        navigate("/");
      }
      return;
    }

    const link = e.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (
      !href ||
      link.target === "_blank" ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#") ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
    ) return;
    try {
      const targetUrl = new URL(href, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;
    } catch (_) {
      return;
    }

    e.preventDefault();
    navigate(href);
  });

  window.addEventListener("popstate", () => {
    const cur = cleanAbsUrl(window.location.href);
    if (routeStack.length > 1 && routeStack[routeStack.length - 2] === cur) {
      routeStack.pop();
    } else if (routeStack[routeStack.length - 1] !== cur) {
      routeStack.push(cur);
    }
    navigate(cur, { push: false, force: true });
  });

  const PROJECT_ORDER = ["p3", "p1", "p2"];
  const PROJECT_INTERVAL = 5500;
  let activeProjectIndex = 0;
  let activeMediaIndex = 0;
  let projCycleRaf = null;
  let projCycleSwapTimer = null;
  let projCycleLastTs = 0;
  let projCycleElapsed = 0;
  let projCycleHoldUntil = 0;
  let projCyclePaused = false;
  let projMediaPlaying = false;
  let wasBgPlayingBeforeVideo = false;
  let projCycleBoundEl = null;
  let lightboxEl = null;
  let lightboxOpen = false;

  function mediaLabel(item) {
    return lang === "tr" ? (item.labelTr || item.labelEn || "") : (item.labelEn || item.labelTr || "");
  }

  let projCycleHoldTimer = null;

  function restartProjBar(fill, delayMs) {
    if (!fill) return;
    fill.classList.remove("is-running");
    fill.style.animation = "none";
    window.clearTimeout(projCycleHoldTimer);
    window.requestAnimationFrame(() => {
      if (!fill.isConnected) return;
      fill.style.animation = "";
      if (delayMs > 0) {
        projCycleHoldTimer = window.setTimeout(() => {
          if (!projCyclePaused && !projMediaPlaying && !lightboxOpen && !document.hidden) {
            fill.classList.add("is-running");
          }
        }, delayMs);
      } else if (!projCyclePaused && !projMediaPlaying && !lightboxOpen && !document.hidden) {
        window.requestAnimationFrame(() => {
          if (!projCyclePaused && !projMediaPlaying && !lightboxOpen && !document.hidden) {
            fill.classList.add("is-running");
          }
        });
      }
    });
  }

  function updateProjBarPause() {
    const fill = document.getElementById("proj-progress-fill");
    if (!fill) return;
    const shouldRun = !projCyclePaused && !projMediaPlaying && !lightboxOpen && !document.hidden;
    fill.classList.toggle("is-running", shouldRun);
  }

  function handleVideoPlay() {
    projMediaPlaying = true;
    updateProjBarPause();
    if (audioEl && !audioEl.paused) {
      wasBgPlayingBeforeVideo = true;
      audioEl.pause();
    }
  }

  function handleVideoStop() {
    projMediaPlaying = false;
    updateProjBarPause();
    if (wasBgPlayingBeforeVideo && audioEl && !isMuted) {
      wasBgPlayingBeforeVideo = false;
      const p = audioEl.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }

  function buildPeekNode(item, isMain) {
    if (item.src) {
      if (item.kind === "video") {
        if (isMain) {
          const vid = document.createElement("video");
          vid.src = item.src;
          if (item.poster) vid.poster = item.poster;
          vid.controls = true;
          vid.playsInline = true;
          vid.preload = "none";
          vid.addEventListener("play", handleVideoPlay);
          vid.addEventListener("pause", handleVideoStop);
          vid.addEventListener("ended", handleVideoStop);
          return vid;
        }
        const wrap = document.createElement("div");
        wrap.className = "peek-mock peek-mock-video";
        wrap.style.padding = "0";
        if (item.poster) {
          const pImg = document.createElement("img");
          pImg.src = item.poster;
          pImg.alt = mediaLabel(item);
          wrap.appendChild(pImg);
        }
        const badge = document.createElement("span");
        badge.className = "peek-play-badge";
        const play = document.createElement("span");
        play.className = "peek-play";
        play.innerHTML = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.8l9 5.2-9 5.2V2.8z"/></svg>';
        badge.appendChild(play);
        wrap.appendChild(badge);
        return wrap;
      }
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = mediaLabel(item);
      img.loading = isMain ? "eager" : "lazy";
      img.decoding = "async";
      return img;
    }

    const mock = document.createElement("div");
    mock.className = "peek-mock" + (item.kind === "video" ? " peek-mock-video" : "");

    if (item.kind === "video") {
      const play = document.createElement("span");
      play.className = "peek-play";
      play.innerHTML = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.8l9 5.2-9 5.2V2.8z"/></svg>';
      mock.appendChild(play);
      const lbl = document.createElement("span");
      lbl.className = "peek-mock-label";
      lbl.textContent = mediaLabel(item);
      mock.appendChild(lbl);
      const meta = document.createElement("span");
      meta.className = "peek-mock-meta";
      meta.textContent = item.meta || "MP4";
      mock.appendChild(meta);
    } else {
      const bars = document.createElement("div");
      bars.className = "peek-mock-bars";
      const head = document.createElement("div");
      head.className = "peek-mock-head";
      head.textContent = item.kind === "log" ? "#audit-logs" : item.kind === "embed" ? "SYSTEM RESTORED" : "/guard config";
      bars.appendChild(head);
      const b1 = document.createElement("span");
      b1.className = "peek-bar hi";
      const b2 = document.createElement("span");
      b2.className = "peek-bar";
      const b3 = document.createElement("span");
      b3.className = "peek-bar dim";
      bars.appendChild(b1);
      bars.appendChild(b2);
      bars.appendChild(b3);
      mock.appendChild(bars);
      const lbl = document.createElement("span");
      lbl.className = "peek-mock-label";
      lbl.textContent = mediaLabel(item);
      mock.appendChild(lbl);
      const meta = document.createElement("span");
      meta.className = "peek-mock-meta";
      meta.textContent = item.meta || "SCREENSHOT";
      mock.appendChild(meta);
    }
    return mock;
  }

  function renderProjectPeek(stage, p, animate) {
    const peek = stage && stage.querySelector("#proj-peek");
    if (!peek) return;
    const list = p && Array.isArray(p.media) ? p.media : [];
    stage.classList.toggle("has-media", list.length > 0);
    if (!list.length) {
      peek.hidden = true;
      return;
    }

    peek.hidden = false;
    activeMediaIndex = ((activeMediaIndex % list.length) + list.length) % list.length;
    const prevIdx = (activeMediaIndex - 1 + list.length) % list.length;
    const nextIdx = (activeMediaIndex + 1) % list.length;

    const prevBtn = peek.querySelector("#peek-prev");
    const mainBox = peek.querySelector("#peek-main");
    const nextBtn = peek.querySelector("#peek-next");
    const cap = peek.querySelector("#peek-caption");

    function paint() {
      if (prevBtn) {
        prevBtn.textContent = "";
        prevBtn.appendChild(buildPeekNode(list[prevIdx], false));
        prevBtn.setAttribute("aria-label", mediaLabel(list[prevIdx]));
      }
      if (mainBox) {
        mainBox.textContent = "";
        mainBox.appendChild(buildPeekNode(list[activeMediaIndex], true));
        mainBox.classList.toggle("is-zoomable", Boolean(list[activeMediaIndex].src && list[activeMediaIndex].kind !== "video"));
      }
      if (nextBtn) {
        nextBtn.textContent = "";
        nextBtn.appendChild(buildPeekNode(list[nextIdx], false));
        nextBtn.setAttribute("aria-label", mediaLabel(list[nextIdx]));
      }
      if (cap) {
        cap.textContent = mediaLabel(list[activeMediaIndex]) + " · " + (list[activeMediaIndex].meta || "");
      }
    }

    if (!animate || !mainBox) {
      paint();
      return;
    }
    mainBox.classList.add("is-swap");
    window.setTimeout(() => {
      paint();
      window.requestAnimationFrame(() => mainBox.classList.remove("is-swap"));
    }, 150);
  }

  function stepActiveMedia(delta, animate) {
    const root = document.querySelector("[data-proj-cycle]");
    const stage = root && root.querySelector("#proj-stage");
    const fill = root && root.querySelector("#proj-progress-fill");
    const p = PROJECT_DETAILS[PROJECT_ORDER[activeProjectIndex]];
    if (!root || !stage || !p || !Array.isArray(p.media) || !p.media.length) return;
    handleVideoStop();
    activeMediaIndex = (activeMediaIndex + delta + p.media.length) % p.media.length;
    restartProjBar(fill, 0);
    renderProjectPeek(stage, p, animate);
    if (lightboxOpen && lightboxEl) {
      const item = p.media[activeMediaIndex];
      lightboxEl.querySelector(".lightbox-label").textContent = mediaLabel(item);
      const box = lightboxEl.querySelector(".lightbox-stage");
      box.textContent = "";
      box.appendChild(buildPeekNode(item, true));
    }
  }

  function closeMediaLightbox() {
    if (!lightboxEl || !lightboxOpen) return;
    lightboxOpen = false;
    updateProjBarPause();
    handleVideoStop();
    const stage = lightboxEl.querySelector(".lightbox-stage");
    if (stage) stage.textContent = "";
    lightboxEl.classList.remove("is-open");
    lightboxEl.setAttribute("aria-hidden", "true");
    projCycleLastTs = 0;
  }

  function openMediaLightbox(item) {
    if (!item || !item.src) return;
    if (!lightboxEl) {
      lightboxEl = document.createElement("div");
      lightboxEl.className = "media-lightbox";
      lightboxEl.setAttribute("role", "dialog");
      lightboxEl.setAttribute("aria-modal", "true");
      lightboxEl.setAttribute("aria-hidden", "true");
      lightboxEl.innerHTML =
        '<div class="lightbox-inner">' +
          '<div class="lightbox-top">' +
            '<span class="lightbox-label"></span>' +
            '<div class="lightbox-actions">' +
              '<button type="button" class="drawer-close lightbox-prev" aria-label="Previous">←</button>' +
              '<button type="button" class="drawer-close lightbox-next" aria-label="Next">→</button>' +
              '<button type="button" class="drawer-close lightbox-close"></button>' +
            '</div>' +
          '</div>' +
          '<div class="lightbox-stage"></div>' +
        '</div>';
      lightboxEl.addEventListener("click", (ev) => {
        if (ev.target === lightboxEl || ev.target.closest(".lightbox-close")) {
          closeMediaLightbox();
        } else if (ev.target.closest(".lightbox-prev")) {
          stepActiveMedia(-1, false);
        } else if (ev.target.closest(".lightbox-next")) {
          stepActiveMedia(1, false);
        }
      });
      document.body.appendChild(lightboxEl);
    }
    lightboxOpen = true;
    updateProjBarPause();
    lightboxEl.querySelector(".lightbox-label").textContent = mediaLabel(item);
    lightboxEl.querySelector(".lightbox-close").textContent = ui("drawer.close");
    const box = lightboxEl.querySelector(".lightbox-stage");
    box.textContent = "";
    box.appendChild(buildPeekNode(item, true));
    lightboxEl.setAttribute("aria-hidden", "false");
    lightboxEl.classList.add("is-open");
  }

  function stopProjectCycle() {
    window.clearTimeout(projCycleHoldTimer);
    projCycleHoldTimer = null;
    window.clearTimeout(projCycleSwapTimer);
    projCycleSwapTimer = null;
    handleVideoStop();
    closeMediaLightbox();
  }

  function fillProjectStage(stage, id) {
    const p = PROJECT_DETAILS[id];
    if (!p || !stage) return;
    const copy = p[lang] || p.en || p.tr;
    const plat = stage.querySelector("#proj-platform");
    const title = stage.querySelector("#proj-title");
    const desc = stage.querySelector("#proj-desc");
    const stack = stage.querySelector("#proj-stack");
    if (plat) plat.textContent = ui(p.typeKey);
    if (title) title.textContent = p.title;
    if (desc) desc.textContent = copy.approach;
    if (stack) stack.textContent = p.stack.join(" · ");
    renderProjectPeek(stage, p, false);
  }

  let projLastPct = -1;

  function renderProjectDots(root) {
    const wrap = root && root.querySelector("#proj-dots");
    if (!wrap) return;
    if (wrap.children.length !== PROJECT_ORDER.length) {
      wrap.textContent = "";
      PROJECT_ORDER.forEach((pid, idx) => {
        const p = PROJECT_DETAILS[pid];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "proj-dot" + (idx === activeProjectIndex ? " is-active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(idx === activeProjectIndex));
        btn.setAttribute("aria-label", p ? p.title : pid);
        btn.setAttribute("title", p ? p.title : pid);
        btn.addEventListener("click", () => jumpToProject(idx));
        wrap.appendChild(btn);
      });
      return;
    }
    Array.from(wrap.children).forEach((btn, idx) => {
      const act = idx === activeProjectIndex;
      btn.classList.toggle("is-active", act);
      btn.setAttribute("aria-selected", String(act));
    });
  }

  function jumpToProject(targetIdx) {
    const root = document.querySelector("[data-proj-cycle]");
    const stage = root && root.querySelector("#proj-stage");
    const fill = root && root.querySelector("#proj-progress-fill");
    if (!root || !stage) return;
    const nextIdx = ((targetIdx % PROJECT_ORDER.length) + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    if (nextIdx === activeProjectIndex) {
      restartProjBar(fill, 0);
      return;
    }
    handleVideoStop();
    activeProjectIndex = nextIdx;
    activeMediaIndex = 0;
    const nextId = PROJECT_ORDER[activeProjectIndex];
    renderProjectDots(root);
    restartProjBar(fill, 260);

    stage.classList.add("is-leaving");
    window.clearTimeout(projCycleSwapTimer);
    projCycleSwapTimer = window.setTimeout(() => {
      fillProjectStage(stage, nextId);
      stage.classList.remove("is-leaving");
      stage.classList.add("is-entering");
      void stage.offsetWidth;
      window.requestAnimationFrame(() => {
        stage.classList.remove("is-entering");
      });
    }, 240);
  }

  function advanceProjectCycle() {
    jumpToProject(activeProjectIndex + 1);
  }

  function syncProjectCycle(keepPosition) {
    const root = document.querySelector("[data-proj-cycle]");
    if (!root) {
      stopProjectCycle();
      projCycleBoundEl = null;
      return;
    }

    const stage = root.querySelector("#proj-stage");
    const fill = root.querySelector("#proj-progress-fill");
    const isNewMount = projCycleBoundEl !== root;

    if (isNewMount) {
      projCycleBoundEl = root;
      activeProjectIndex = 0;
      activeMediaIndex = 0;
      projCyclePaused = false;
      projMediaPlaying = false;
      root.addEventListener("pointerenter", () => { projCyclePaused = true; updateProjBarPause(); });
      root.addEventListener("pointerleave", () => { projCyclePaused = false; updateProjBarPause(); });
      if (fill) {
        fill.addEventListener("animationend", (ev) => {
          if (ev.animationName === "projFill" && !projCyclePaused && !projMediaPlaying && !lightboxOpen) {
            advanceProjectCycle();
          }
        });
      }

      const projPrev = root.querySelector("#proj-prev");
      const projNext = root.querySelector("#proj-next");
      if (projPrev) projPrev.addEventListener("click", () => jumpToProject(activeProjectIndex - 1));
      if (projNext) projNext.addEventListener("click", () => jumpToProject(activeProjectIndex + 1));

      const prevBtn = root.querySelector("#peek-prev");
      const nextBtn = root.querySelector("#peek-next");
      const mainBox = root.querySelector("#peek-main");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => stepActiveMedia(-1, true));
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => stepActiveMedia(1, true));
      }
      if (mainBox) {
        mainBox.addEventListener("click", () => {
          const p = PROJECT_DETAILS[PROJECT_ORDER[activeProjectIndex]];
          const item = p && Array.isArray(p.media) ? p.media[activeMediaIndex] : null;
          if (item && item.src && item.kind !== "video") openMediaLightbox(item);
        });
      }
      fillProjectStage(stage, PROJECT_ORDER[activeProjectIndex]);
      renderProjectDots(root);
      restartProjBar(fill, 460);
      return;
    }

    fillProjectStage(stage, PROJECT_ORDER[activeProjectIndex]);
    renderProjectDots(root);
    if (!keepPosition) restartProjBar(fill, 0);
  }

  let drawerBackdrop = null;
  let drawerEl = null;
  let drawerLastFocus = null;
  let drawerOpenId = null;

  function ensureProjectDrawer() {
    if (drawerEl) return;
    drawerBackdrop = document.createElement("div");
    drawerBackdrop.className = "drawer-backdrop";
    drawerBackdrop.setAttribute("aria-hidden", "true");
    drawerBackdrop.addEventListener("click", closeProjectDrawer);

    drawerEl = document.createElement("aside");
    drawerEl.id = "project-drawer";
    drawerEl.className = "project-drawer";
    drawerEl.setAttribute("role", "dialog");
    drawerEl.setAttribute("aria-modal", "true");
    drawerEl.setAttribute("aria-hidden", "true");
    drawerEl.innerHTML =
      '<div class="drawer-top">' +
        '<span class="drawer-meta"></span>' +
        '<button type="button" class="drawer-close"></button>' +
      '</div>' +
      '<h2 class="drawer-title"></h2>' +
      '<p class="drawer-summary"></p>' +
      '<div class="drawer-section">' +
        '<p class="drawer-label" data-dl="problem"></p>' +
        '<p class="drawer-text" data-dt="problem"></p>' +
      '</div>' +
      '<div class="drawer-section">' +
        '<p class="drawer-label" data-dl="approach"></p>' +
        '<p class="drawer-text" data-dt="approach"></p>' +
      '</div>' +
      '<div class="drawer-section">' +
        '<p class="drawer-label" data-dl="stack"></p>' +
        '<div class="drawer-stack"></div>' +
      '</div>';

    drawerEl.querySelector(".drawer-close").addEventListener("click", closeProjectDrawer);
    document.body.appendChild(drawerBackdrop);
    document.body.appendChild(drawerEl);
  }

  function renderProjectDrawer(id) {
    const p = PROJECT_DETAILS[id];
    if (!p || !drawerEl) return;
    const copy = p[lang] || p.tr;
    drawerEl.querySelector(".drawer-meta").textContent = ui(p.typeKey);
    drawerEl.querySelector(".drawer-close").textContent = ui("drawer.close");
    drawerEl.querySelector(".drawer-title").textContent = p.title;
    drawerEl.querySelector(".drawer-summary").textContent = ui(p.summaryKey);
    drawerEl.querySelector('[data-dl="problem"]').textContent = ui("drawer.problem");
    drawerEl.querySelector('[data-dt="problem"]').textContent = copy.problem;
    drawerEl.querySelector('[data-dl="approach"]').textContent = ui("drawer.approach");
    drawerEl.querySelector('[data-dt="approach"]').textContent = copy.approach;
    drawerEl.querySelector('[data-dl="stack"]').textContent = ui("drawer.stack");
    const stackWrap = drawerEl.querySelector(".drawer-stack");
    stackWrap.innerHTML = p.stack.map((s) => `<span class="drawer-chip">${s}</span>`).join("");
  }

  function setBackgroundInert(flag) {
    [".site-header", "main", ".site-footer", ".audio-ctrl"].forEach((sel) => {
      const node = document.querySelector(sel);
      if (node) node.inert = Boolean(flag);
    });
  }

  function openProjectDrawer(id, triggerEl) {
    if (!PROJECT_DETAILS[id]) return;
    ensureProjectDrawer();
    drawerLastFocus = triggerEl || document.activeElement;
    drawerOpenId = id;
    renderProjectDrawer(id);
    drawerEl.setAttribute("aria-hidden", "false");
    drawerBackdrop.classList.add("is-open");
    drawerEl.classList.add("is-open");
    setBackgroundInert(true);
    lockBodyScroll();
    window.requestAnimationFrame(() => {
      drawerEl.querySelector(".drawer-close").focus({ preventScroll: true });
    });
  }

  function closeProjectDrawer() {
    if (!drawerEl || !drawerOpenId) return;
    drawerOpenId = null;
    drawerEl.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.remove("is-open");
    drawerEl.classList.remove("is-open");
    setBackgroundInert(false);
    unlockBodyScroll();
    if (drawerLastFocus && typeof drawerLastFocus.focus === "function") {
      drawerLastFocus.focus({ preventScroll: true });
    }
    drawerLastFocus = null;
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightboxOpen) {
      closeMediaLightbox();
      return;
    }
    if (lightboxOpen && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      stepActiveMedia(e.key === "ArrowRight" ? 1 : -1, false);
      return;
    }
    if (e.key === "Escape" && drawerOpenId) {
      closeProjectDrawer();
      return;
    }
    if (e.key === "Tab" && drawerOpenId && drawerEl) {
      const btn = drawerEl.querySelector(".drawer-close");
      if (btn) { e.preventDefault(); btn.focus(); }
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && e.target && e.target.closest) {
      const card = e.target.closest("[data-project]");
      if (card && !drawerOpenId) {
        e.preventDefault();
        openProjectDrawer(card.getAttribute("data-project"), card);
      }
    }
  });

  syncHeaderForRoute(window.location.href);
  applyIdentity();
  applyLang();
  pageCache.set(normalizeRoute(window.location.href), parsePage(document.documentElement.outerHTML));
  initAudioAndGate();
  initCustomCursor();
  document.body.dataset.booted = "1";
  window.setTimeout(prefetchAllNav, 250);
})();
