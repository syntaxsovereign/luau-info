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
      "hero.kicker": "Game & Server Administrator · 2021–2026",
      "hero.lead": "2021'den beri Roblox için Luau anti-cheat sistemleri yazıyorum.",
      "hero.verified": "Doğrulanmış",
      "hero.cta": "Projeler",
      "hero.secondary": "İletişim →",

      "projects.title": "Projeler — luau.info",
      "projects.eyebrow": "01 · Projeler",
      "projects.heading": "Seçili Projeler.",
      "p1.type": "Roblox · Anti-Cheat",
      "p1.desc": "Sunucu tarafında çalışan, hile ve exploit denemelerini engelleyen Roblox koruma sistemi.",
      "p2.type": "Roblox · Admin Paneli",
      "p2.desc": "Yasaklama, kick ve yetkili loglarını tek panelde toplayan oyun içi yönetim sistemi.",
      "p3.type": "Discord · Güvenlik",
      "p3.desc": "Silinen kanal ve rolleri otomatik geri yükleyen, raid engellemeli Discord güvenlik botu.",
      "p4.type": "Discord · Yönetim",
      "p4.desc": "Yetkili mesai sürelerini ve ticket süreçlerini düzenleyen sade Discord yönetim botu.",

      "approach.title": "Hakkımda — luau.info",
      "approach.eyebrow": "02 · Hakkımda",
      "approach.manifesto": "Karmaşık değil, gerçekten çalışan sistemler.",
      "approach.sub": "2021’den beri Roblox geliştirme tarafında ağırlıklı olarak anti-cheat ve scripting üzerine çalışıyorum. Kodlamanın yanında web siteleri yapıyor, Grand Alfheim ve Beşiktaş sunucularında aktif moderatörlük yapıyorum.",
      "approach.stack": "Luau · Anti-Cheat · Exploit Analizi · Rojo · GitHub · HTML / CSS / JS · React · Node.js · Discord.js",

      "history.title": "Geçmiş — luau.info",
      "history.eyebrow": "03 · Geçmiş",
      "history.heading": "Görev Geçmişi.",
      "h.mod": "Moderatör",
      "h.exmod": "Eski Moderatör",
      "h.acadmin": "Anti-Cheat ve Admin",
      "h.ongoing": "Devam ediyor",
      "h.active": "Aktif",
      "h.past": "Geçmiş",

      "contact.title": "İletişim — luau.info",
      "contact.eyebrow": "04 · İletişim",
      "contact.heading": "İletişim.",
      "copy.email": "E-postayı kopyala",
      "copy.discord": "Discord: syntaxsovereign",
      "discord.server": "Discord Sunucusu ↗",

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
      "hero.kicker": "Game & Server Administrator · 2021–2026",
      "hero.lead": "Writing server-side Luau anti-cheat systems for Roblox since 2021.",
      "hero.verified": "Verified",
      "hero.cta": "Projects",
      "hero.secondary": "Contact →",

      "projects.title": "Projects — luau.info",
      "projects.eyebrow": "01 · Projects",
      "projects.heading": "Selected Projects.",
      "p1.type": "Roblox · Anti-Cheat",
      "p1.desc": "Server-side Roblox anti-cheat built to catch exploits and client tampering.",
      "p2.type": "Roblox · Admin Panel",
      "p2.desc": "In-game admin panel bringing bans, kicks, and staff logs into one place.",
      "p3.type": "Discord · Security",
      "p3.desc": "Discord security bot that restores deleted channels/roles and blocks raids.",
      "p4.type": "Discord · Management",
      "p4.desc": "Clean Discord bot for tracking staff shifts and handling support tickets.",

      "approach.title": "About — luau.info",
      "approach.eyebrow": "02 · About",
      "approach.manifesto": "Simple systems that actually hold up.",
      "approach.sub": "I've been working in Roblox development since 2021, mostly focused on anti-cheat and scripting. Alongside coding, I build websites and actively moderate Grand Alfheim and Beşiktaş.",
      "approach.stack": "Luau · Anti-Cheat · Exploit Analysis · Rojo · GitHub · HTML / CSS / JS · React · Node.js · Discord.js",

      "history.title": "History — luau.info",
      "history.eyebrow": "03 · History",
      "history.heading": "Server History.",
      "h.mod": "Moderator",
      "h.exmod": "Former Moderator",
      "h.acadmin": "Anti-Cheat & Admin",
      "h.ongoing": "Current",
      "h.active": "Active",
      "h.past": "Past",

      "contact.title": "Contact — luau.info",
      "contact.eyebrow": "04 · Contact",
      "contact.heading": "Get in Touch.",
      "copy.email": "Copy email",
      "copy.discord": "Discord: syntaxsovereign",
      "discord.server": "Discord Server ↗",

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

  /* ============================================================
     TRANSPARENT ANIMATED MONOCHROME SILK WAVES + SOFT LIGHT ORBS
     (zero stars — fully transparent canvas over deep black)
     ============================================================ */
  let ambientFirstFrame = false;
  let gatePaused = false;
  let resumeAmbient = null;

  (function initAmbientCanvas() {
    const canvas = document.getElementById("ambient-bg");
    if (!canvas) { ambientFirstFrame = true; return; }
    const ctx = canvas.getContext("2d");
    if (!ctx) { ambientFirstFrame = true; return; }

    let w = 0, h = 0, dpr = 1;
    let mx = 0.5, my = 0.45, tx = 0.5, ty = 0.45;
    let rafId = null;

    const orbs = [
      { bx: 0.22, by: 0.25, rx: 0.14, ry: 0.1, rad: 0.42, spd: 0.00022, ph: 0.0, a: 0.075 },
      { bx: 0.78, by: 0.34, rx: 0.12, ry: 0.13, rad: 0.38, spd: 0.00018, ph: 2.1, a: 0.062 },
      { bx: 0.5, by: 0.76, rx: 0.18, ry: 0.08, rad: 0.44, spd: 0.00015, ph: 4.2, a: 0.052 }
    ];

    const ribbons = [
      { yFrac: 0.36, amp: 46, freq: 0.0022, spd: 0.00042, lw: 1.1, a: 0.085, ph: 0.0 },
      { yFrac: 0.44, amp: 58, freq: 0.0018, spd: 0.00033, lw: 0.9, a: 0.06, ph: 1.4 },
      { yFrac: 0.54, amp: 42, freq: 0.0025, spd: 0.0005, lw: 1.0, a: 0.07, ph: 2.8 },
      { yFrac: 0.64, amp: 52, freq: 0.0016, spd: 0.00028, lw: 0.85, a: 0.05, ph: 4.1 },
      { yFrac: 0.72, amp: 38, freq: 0.0021, spd: 0.00038, lw: 0.75, a: 0.042, ph: 5.3 }
    ];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function frame(now) {
      mx += (tx - mx) * 0.035;
      my += (ty - my) * 0.035;

      // Always keep canvas background completely transparent
      ctx.clearRect(0, 0, w, h);

      const minDim = Math.max(w, h);

      // 1. Soft translucent monochrome light orbs
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        const t = REDUCED_MOTION.matches ? 0 : now * o.spd;
        const cx = w * (o.bx + Math.sin(t + o.ph) * o.rx) + (mx - 0.5) * 48;
        const cy = h * (o.by + Math.cos(t * 0.85 + o.ph) * o.ry) + (my - 0.5) * 36;
        const r = minDim * o.rad;

        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, `rgba(255, 255, 255, ${o.a})`);
        g.addColorStop(0.45, `rgba(220, 220, 230, ${(o.a * 0.35).toFixed(4)})`);
        g.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Flowing translucent silver wave ribbons (no harsh edges)
      for (let r = 0; r < ribbons.length; r++) {
        const b = ribbons[r];
        const t = REDUCED_MOTION.matches ? 0 : now * b.spd;
        const baseY = h * b.yFrac + (my - 0.5) * 26;

        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, "rgba(255, 255, 255, 0)");
        grad.addColorStop(0.28, `rgba(255, 255, 255, ${b.a})`);
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${(b.a * 1.45).toFixed(3)})`);
        grad.addColorStop(0.72, `rgba(255, 255, 255, ${b.a})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = b.lw;
        ctx.beginPath();

        const step = Math.max(16, Math.floor(w / 70));
        for (let x = -step; x <= w + step; x += step) {
          const wave =
            Math.sin(x * b.freq + t + b.ph) * b.amp +
            Math.cos(x * b.freq * 0.52 - t * 0.7 + b.ph) * (b.amp * 0.42) +
            Math.sin((x / Math.max(w, 1)) * Math.PI) * (mx - 0.5) * 28;
          const y = baseY + wave;
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 3. Soft translucent spotlight following pointer
      const sx = mx * w;
      const sy = my * h;
      const spotR = Math.min(w, h) * 0.42;
      const spot = ctx.createRadialGradient(sx, sy, 0, sx, sy, spotR);
      spot.addColorStop(0, "rgba(255, 255, 255, 0.055)");
      spot.addColorStop(0.55, "rgba(255, 255, 255, 0.015)");
      spot.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = spot;
      ctx.beginPath();
      ctx.arc(sx, sy, spotR, 0, Math.PI * 2);
      ctx.fill();

      ambientFirstFrame = true;

      if (!REDUCED_MOTION.matches && !gatePaused) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        rafId = null;
      }
    }

    resumeAmbient = () => {
      if (!REDUCED_MOTION.matches && !gatePaused && !document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX / Math.max(w, 1);
      ty = e.clientY / Math.max(h, 1);
    }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) { window.cancelAnimationFrame(rafId); rafId = null; }
      else if (!document.hidden && !REDUCED_MOTION.matches && !gatePaused && !rafId) { rafId = window.requestAnimationFrame(frame); }
    });
    if (REDUCED_MOTION.addEventListener) {
      REDUCED_MOTION.addEventListener("change", () => {
        if (REDUCED_MOTION.matches && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
          frame(0);
        } else if (!REDUCED_MOTION.matches && !rafId && !document.hidden) {
          rafId = window.requestAnimationFrame(frame);
        }
      });
    }

    resize();
    frame(performance.now());
  })();

  /* ============================================================
     IDENTITY & I18N
     ============================================================ */
  function readLang() {
    try { return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "tr"; }
    catch (_) { return "tr"; }
  }
  function saveLang(v) {
    try { window.localStorage.setItem(STORAGE_KEY, v); } catch (_) {}
  }

  let lang = readLang();
  let toastTimer = null;
  let swapTimer = null;
  let navigating = false;
  const pageCache = new Map();
  const routeStack = [window.location.href];

  const ui = (k) => (STRINGS[lang] && STRINGS[lang][k]) || k;

  function pageName(urlStr) {
    try {
      const p = new URL(urlStr, window.location.href).pathname;
      const file = p.split("/").pop();
      return file || "index.html";
    } catch (_) {
      return "index.html";
    }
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

  function syncHeaderForRoute(urlStr) {
    const current = pageName(urlStr);
    const backBtn = ensureHeaderBackButton();
    if (backBtn) backBtn.hidden = (current === "index.html");

    document.querySelectorAll(".nav-links a").forEach((a) => {
      const target = pageName(a.getAttribute("href") || "");
      if (target === current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function applyIdentity() {
    const year = new Date().getFullYear();
    const [a, b] = IDENTITY.domain.split(".");
    document.querySelectorAll('[data-id="brand"]').forEach((el) => { el.innerHTML = `${a}<span>.${b}</span>`; });
    document.querySelectorAll('[data-id="name"]').forEach((el) => { el.textContent = IDENTITY.name; });
    document.querySelectorAll('[data-id="email"]').forEach((el) => { el.textContent = IDENTITY.email; });
    document.querySelectorAll('[data-id="copyright"]').forEach((el) => { el.textContent = `© ${year} ${IDENTITY.name} (${IDENTITY.alias}) · ${IDENTITY.domain}`; });
    document.querySelectorAll('[data-href-id="githubUrl"]').forEach((el) => el.setAttribute("href", IDENTITY.githubUrl));
    document.querySelectorAll('[data-href-id="discordInvite"]').forEach((el) => el.setAttribute("href", IDENTITY.discordInvite));
    document.querySelectorAll('[data-href-id="robloxUrl"]').forEach((el) => el.setAttribute("href", IDENTITY.robloxUrl));
  }

  /* ============================================================
     PERSISTENT AUDIO + ENTRY GATE (survives PJAX page switches)
     ============================================================ */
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
    if (durationMs <= 0) {
      audioEl.volume = target;
      return;
    }
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      audioEl.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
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
    audioEl.src = "./assets/track.mp3";
    audioEl.loop = true;
    audioEl.preload = "auto";
    audioEl.volume = 0;
    document.body.appendChild(audioEl);

    audioCtrl = document.createElement("div");
    audioCtrl.className = "audio-ctrl";
    audioCtrl.innerHTML =
      '<div class="audio-slider-wrap">' +
        '<input type="range" class="audio-slider" min="0" max="100" step="1" value="45" />' +
      '</div>' +
      '<button type="button" class="audio-btn"></button>';
    document.body.appendChild(audioCtrl);

    audioBtn = audioCtrl.querySelector(".audio-btn");
    audioSlider = audioCtrl.querySelector(".audio-slider");

    audioBtn.addEventListener("click", () => {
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

    if (hasEnteredSession()) {
      // Already entered in this session: skip gate and keep sound toggle ready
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
    document.body.classList.add("is-enter-handoff");
    els.forEach((el) => el.classList.remove("is-in", "is-ready"));
    void document.body.offsetWidth;
    window.requestAnimationFrame(() => {
      els.forEach((el) => el.classList.add("is-in"));
    });
    window.setTimeout(() => {
      els.forEach((el) => el.classList.add("is-ready"));
      document.body.classList.remove("is-enter-handoff");
    }, 950);
  }

  function showEntryGate() {
    if (document.getElementById("enter-screen")) return;

    const gate = document.createElement("div");
    gate.id = "enter-screen";
    gate.className = "enter-screen";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("tabindex", "0");
    gate.setAttribute("aria-label", ui("enter.aria"));
    gate.innerHTML =
      '<div class="enter-mask">' +
        '<p class="enter-word" aria-label="Blessed">𝕭 𝖑 𝖊 𝖘 𝖘 𝖊 𝖉</p>' +
      '</div>';

    // Hold real page .enter items ready behind the curtain for seamless 150ms handoff
    document.body.classList.add("is-enter-handoff");
    document.querySelectorAll("main .enter").forEach((el) => el.classList.remove("is-in", "is-ready"));

    let entered = false;

    function runReveal() {
      // Pause canvas & vignette drift only for the 860ms pure transform/opacity exit
      gatePaused = true;
      document.body.classList.add("is-revealing");
      void document.body.offsetWidth;

      window.requestAnimationFrame(() => {
        gate.classList.add("is-leaving");
      });

      // Seamless handoff: underlying .enter elements take over at 150ms
      window.setTimeout(() => {
        triggerEnterHandoff();
        startTypewriter();
      }, 150);

      window.setTimeout(() => {
        if (audioCtrl) audioCtrl.classList.add("is-visible");
      }, 420);

      window.setTimeout(() => {
        document.body.classList.remove("is-revealing");
        unlockBodyScroll();
        gate.remove();
        gatePaused = false;
        if (resumeAmbient) resumeAmbient();
      }, 860);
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

      // Start music directly inside the user gesture with smooth 820ms fade-in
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
    document.body.appendChild(gate);
    window.requestAnimationFrame(() => gate.focus({ preventScroll: true }));
  }

  /* ============================================================
     HERO TYPEWRITER (seamless TR/EN, zero layout shift, PJAX-safe)
     ============================================================ */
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

  function startTypewriter() {
    stopTypewriter();
    const el = document.querySelector(".hero-lead");
    if (!el) return;

    const lines = TYPEWRITER_LINES[lang] || TYPEWRITER_LINES.tr;
    twIndex = 0;
    twChar = 0;
    twDeleting = false;

    el.innerHTML = '<span class="tw-text"></span><span class="tw-caret" aria-hidden="true"></span>';
    const span = el.querySelector(".tw-text");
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

  function applyLang() {
    document.documentElement.lang = lang;
    const tk = document.body.getAttribute("data-title-key");
    if (tk) document.title = ui(tk);
    const nav = document.querySelector(".nav-links");
    if (nav) nav.setAttribute("aria-label", ui("nav.aria"));
    const ls = document.querySelector(".lang-switch");
    if (ls) ls.setAttribute("aria-label", ui("lang.aria"));
    const gate = document.getElementById("enter-screen");
    if (gate) gate.setAttribute("aria-label", ui("enter.aria"));
    const verified = document.querySelector(".hero-verified");
    if (verified) verified.setAttribute("aria-label", ui("hero.verified"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.classList.contains("hero-lead")) return;
      const k = el.getAttribute("data-i18n");
      const v = ui(k);
      if (v && v !== k) el.textContent = v;
    });

    document.querySelectorAll(".lang-btn").forEach((b) => {
      const active = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    syncAudioUI();
    if (document.body.dataset.booted === "1" && !document.getElementById("enter-screen")) {
      startTypewriter();
    }
  }

  function triggerEnter() {
    const els = document.querySelectorAll("main .enter");
    if (REDUCED_MOTION.matches) {
      els.forEach((el) => el.classList.add("is-in", "is-ready"));
      return;
    }
    els.forEach((el) => el.classList.remove("is-in", "is-ready"));
    void document.body.offsetWidth;
    window.requestAnimationFrame(() => {
      els.forEach((el) => el.classList.add("is-in"));
    });
    window.setTimeout(() => {
      els.forEach((el) => el.classList.add("is-ready"));
    }, 900);
  }

  /* ============================================================
     ZERO-DROP SEAMLESS PJAX ROUTER (header & stars stay alive)
     ============================================================ */
  async function loadPageHtml(absUrl) {
    if (pageCache.has(absUrl)) return pageCache.get(absUrl);
    const res = await fetch(absUrl, { credentials: "same-origin" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    pageCache.set(absUrl, text);
    return text;
  }

  function prefetchAllNav() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    const seen = new Set();
    document.querySelectorAll('a[href^="./"]').forEach((a) => {
      const abs = new URL(a.getAttribute("href"), window.location.href).href;
      if (seen.has(abs) || pageCache.has(abs)) return;
      seen.add(abs);
      fetch(abs, { credentials: "same-origin" })
        .then((r) => (r.ok ? r.text() : null))
        .then((txt) => { if (txt) pageCache.set(abs, txt); })
        .catch(() => {});
    });
  }

  async function navigate(href, options) {
    const opts = options || {};
    const absUrl = new URL(href, window.location.href).href;
    if ((!opts.force && absUrl === window.location.href) || navigating) return;

    // File protocol cannot fetch local HTML reliably; fall back to normal navigation
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      window.location.href = absUrl;
      return;
    }

    navigating = true;
    stopTypewriter();
    const main = document.querySelector("main");
    const footer = document.querySelector(".site-footer");

    try {
      const fetchPromise = loadPageHtml(absUrl);
      const exitPromise = REDUCED_MOTION.matches
        ? Promise.resolve()
        : new Promise((resolve) => {
            if (main) main.classList.add("is-exiting");
            if (footer) footer.classList.add("is-exiting");
            window.setTimeout(resolve, 200);
          });

      const [html] = await Promise.all([fetchPromise, exitPromise]);
      const doc = new DOMParser().parseFromString(html, "text/html");
      const nextMain = doc.querySelector("main");
      const nextFooter = doc.querySelector(".site-footer");
      if (!nextMain) { window.location.href = absUrl; return; }

      // Update body metadata key
      const nextTitleKey = doc.body.getAttribute("data-title-key");
      if (nextTitleKey) document.body.setAttribute("data-title-key", nextTitleKey);
      else document.body.removeAttribute("data-title-key");

      // Snap main container back instantaneously (children animate in cleanly once)
      if (main) {
        main.style.transition = "none";
        main.innerHTML = nextMain.innerHTML;
        main.classList.remove("is-exiting");
        void main.offsetWidth;
        main.style.transition = "";
      }

      // Swap/toggle footer cleanly (home has none, inner pages have it)
      const curFooter = document.querySelector(".site-footer");
      if (nextFooter && curFooter) {
        curFooter.style.transition = "none";
        curFooter.innerHTML = nextFooter.innerHTML;
        curFooter.classList.remove("is-exiting");
        void curFooter.offsetWidth;
        curFooter.style.transition = "";
      } else if (nextFooter && !curFooter) {
        const toastEl = document.getElementById("toast");
        document.body.insertBefore(nextFooter.cloneNode(true), toastEl);
      } else if (!nextFooter && curFooter) {
        curFooter.remove();
      }

      if (opts.replace) {
        window.history.replaceState({ pjax: true }, "", absUrl);
      } else if (opts.push !== false) {
        window.history.pushState({ pjax: true }, "", absUrl);
        routeStack.push(absUrl);
      }

      window.scrollTo({ top: 0, behavior: "instant" });
      syncHeaderForRoute(absUrl);
      applyIdentity();
      applyLang();
      triggerEnter();
    } catch (_) {
      window.location.href = absUrl;
    } finally {
      navigating = false;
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

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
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
      if (v) copyText(v);
      return;
    }

    const re = e.target.closest("[data-replay-enter]");
    if (re) {
      e.preventDefault();
      showEntryGate();
      return;
    }

    const bb = e.target.closest("[data-back-btn]");
    if (bb) {
      e.preventDefault();
      if (routeStack.length > 1) {
        window.history.back();
      } else {
        navigate("./index.html");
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
      href.startsWith("http") ||
      href.startsWith("#") ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
    ) return;

    e.preventDefault();
    navigate(href);
  });

  window.addEventListener("popstate", () => {
    const cur = window.location.href;
    if (routeStack.length > 1 && routeStack[routeStack.length - 2] === cur) {
      routeStack.pop();
    } else if (routeStack[routeStack.length - 1] !== cur) {
      routeStack.push(cur);
    }
    navigate(cur, { push: false, force: true });
  });

  // Boot
  syncHeaderForRoute(window.location.href);
  applyIdentity();
  applyLang();
  pageCache.set(window.location.href, document.documentElement.outerHTML);
  initAudioAndGate();
  document.body.dataset.booted = "1";
  window.setTimeout(prefetchAllNav, 250);
})();
