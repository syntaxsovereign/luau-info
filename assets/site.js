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
      "projects.more": "İncele →",
      "drawer.close": "Kapat",
      "drawer.problem": "Sorun",
      "drawer.approach": "Yaklaşım",
      "drawer.stack": "Araçlar",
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
      "pil1.title": "Anti-Cheat",
      "pil1.desc": "Exploit analizi, istemci güvenliği ve sunucu tarafı doğrulama.",
      "pil2.title": "Web & Bot",
      "pil2.desc": "Sade web arayüzleri, React/Node.js servisleri ve Discord botları.",
      "pil3.title": "Sunucu Yönetimi",
      "pil3.desc": "Aktif oyun topluluklarında moderasyon ve yetkili düzeni.",

      "history.title": "Geçmiş — luau.info",
      "history.eyebrow": "03 · Geçmiş",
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
      "contact.eyebrow": "04 · İletişim",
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
      "hero.kicker": "Game & Server Administrator · 2021–2026",
      "hero.lead": "Writing server-side Luau anti-cheat systems for Roblox since 2021.",
      "hero.verified": "Verified",
      "hero.cta": "Projects",
      "hero.secondary": "Contact →",

      "projects.title": "Projects — luau.info",
      "projects.eyebrow": "01 · Projects",
      "projects.heading": "Selected Projects.",
      "projects.more": "Details →",
      "drawer.close": "Close",
      "drawer.problem": "Problem",
      "drawer.approach": "Approach",
      "drawer.stack": "Stack",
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
      "pil1.title": "Anti-Cheat",
      "pil1.desc": "Exploit analysis, client hardening, and server-side validation.",
      "pil2.title": "Web & Bots",
      "pil2.desc": "Clean web interfaces, React/Node.js services, and Discord bots.",
      "pil3.title": "Server Admin",
      "pil3.desc": "Active moderation and staff coordination across game communities.",

      "history.title": "History — luau.info",
      "history.eyebrow": "03 · History",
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
      "contact.eyebrow": "04 · Contact",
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
        approach: "Hareket, zamanlama ve remote isteklerini tamamen sunucu tarafında doğrulayan hafif bir kontrol yapısı kuruldu; hatalı pozitifleri en aza indirmek için eşikli uyarı ve kayıt mantığı eklendi."
      },
      en: {
        problem: "Games relying on client checks quickly break down under speed, fly, and remote-event abuse.",
        approach: "Built a lightweight server-side validation layer checking movement, timing, and remote calls with thresholded flags and logging to keep false positives low."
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
        approach: "Ban, kick ve temel yetkili işlemlerini tek bir arayüzde toplayan, yetki seviyesine göre filtrelenen ve yapılan her işlemi kaydeden sade bir panel geliştirildi."
      },
      en: {
        problem: "Scattered chat commands slowed down moderation and made tracking past staff actions unreliable.",
        approach: "Created a clean in-game panel consolidating bans, kicks, and staff logs behind role-based permission checks and a predictable command parser."
      }
    },
    p3: {
      num: "03",
      title: "Process Guard Bot",
      typeKey: "p3.type",
      summaryKey: "p3.desc",
      stack: ["Node.js", "Discord.js", "Audit Log"],
      tr: {
        problem: "Yetkili hesaplarının ele geçirilmesi veya toplu silme girişimleri Discord sunucularında kanal ve rol kaybına yol açıyordu.",
        approach: "Audit Log olaylarını dinleyerek izinsiz kanal/rol silme denemelerini algılayan, ilgili yapıyı geri yükleyen ve raid davranışlarını engelleyen koruma botu kurgulandı."
      },
      en: {
        problem: "Compromised staff accounts or mass-delete raids could wipe channels and roles across active Discord servers.",
        approach: "Built an Audit Log driven protection bot that detects unauthorized deletions, restores lost structure, and stops rapid raid patterns."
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
        approach: "Giriş-çıkış mesai kayıtlarını ve ticket kanallarını düzenli biçimde tutan, kurulumu kolay ve hafif bir Discord botu geliştirildi."
      },
      en: {
        problem: "Tracking staff shift hours and support tickets manually becomes messy quickly inside active communities.",
        approach: "Built a lightweight, easy-to-deploy Discord bot that organizes shift logs and support tickets cleanly in structured JSON storage."
      }
    }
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

    let w = 0, h = 0;
    let mx = 0.5, my = 0.45, tx = 0.5, ty = 0.45;
    let rafId = null;
    let ribbonGrads = [];

    // Pre-render soft monochrome orb once (avoids radial gradient allocation per frame)
    const orbSprite = document.createElement("canvas");
    orbSprite.width = 192;
    orbSprite.height = 192;
    const octx = orbSprite.getContext("2d");
    const og = octx.createRadialGradient(96, 96, 0, 96, 96, 96);
    og.addColorStop(0, "rgba(255, 255, 255, 1)");
    og.addColorStop(0.45, "rgba(220, 220, 230, 0.35)");
    og.addColorStop(1, "rgba(255, 255, 255, 0)");
    octx.fillStyle = og;
    octx.fillRect(0, 0, 192, 192);

    const orbs = [
      { bx: 0.22, by: 0.25, rx: 0.14, ry: 0.1, rad: 0.38, spd: 0.00022, ph: 0.0, a: 0.08 },
      { bx: 0.78, by: 0.34, rx: 0.12, ry: 0.13, rad: 0.34, spd: 0.00018, ph: 2.1, a: 0.068 },
      { bx: 0.5, by: 0.76, rx: 0.18, ry: 0.08, rad: 0.4, spd: 0.00015, ph: 4.2, a: 0.056 }
    ];

    const ribbons = [
      { yFrac: 0.36, amp: 24, freq: 0.0044, spd: 0.00042, lw: 0.85, a: 0.095, ph: 0.0 },
      { yFrac: 0.45, amp: 30, freq: 0.0036, spd: 0.00033, lw: 0.75, a: 0.068, ph: 1.4 },
      { yFrac: 0.55, amp: 22, freq: 0.005, spd: 0.0005, lw: 0.8, a: 0.078, ph: 2.8 },
      { yFrac: 0.65, amp: 26, freq: 0.0032, spd: 0.00028, lw: 0.7, a: 0.058, ph: 4.1 },
      { yFrac: 0.73, amp: 20, freq: 0.0042, spd: 0.00038, lw: 0.65, a: 0.048, ph: 5.3 }
    ];

    function buildGrads() {
      ribbonGrads = ribbons.map((b) => {
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, "rgba(255, 255, 255, 0)");
        grad.addColorStop(0.28, `rgba(255, 255, 255, ${b.a})`);
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${(b.a * 1.45).toFixed(3)})`);
        grad.addColorStop(0.72, `rgba(255, 255, 255, ${b.a})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        return grad;
      });
    }

    function resize() {
      // Soft ambient waves/orbs render at 0.45x resolution (5x fewer pixels, silkier look!)
      const scale = 0.45;
      w = Math.max(320, Math.floor(window.innerWidth * scale));
      h = Math.max(200, Math.floor(window.innerHeight * scale));
      canvas.width = w;
      canvas.height = h;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      buildGrads();
    }

    function frame(now) {
      // Uncapped native display refresh rate (60 / 120 / 144 / 240Hz — no artificial 30fps limiter)
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;

      // Always keep canvas background completely transparent
      ctx.clearRect(0, 0, w, h);

      const minDim = Math.max(w, h);

      // 1. Soft translucent monochrome light orbs (cached sprite drawImage)
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        const t = REDUCED_MOTION.matches ? 0 : now * o.spd;
        const cx = w * (o.bx + Math.sin(t + o.ph) * o.rx) + (mx - 0.5) * 18;
        const cy = h * (o.by + Math.cos(t * 0.85 + o.ph) * o.ry) + (my - 0.5) * 14;
        const r = minDim * o.rad;
        ctx.globalAlpha = o.a;
        ctx.drawImage(orbSprite, cx - r, cy - r, r * 2, r * 2);
      }

      // 2. Flowing translucent silver wave ribbons (cached gradients, zero allocations)
      ctx.globalAlpha = 1;
      const step = Math.max(18, Math.floor(w / 32));
      for (let r = 0; r < ribbons.length; r++) {
        const b = ribbons[r];
        const t = REDUCED_MOTION.matches ? 0 : now * b.spd;
        const baseY = h * b.yFrac + (my - 0.5) * 10;

        ctx.strokeStyle = ribbonGrads[r];
        ctx.lineWidth = b.lw;
        ctx.beginPath();

        for (let x = -step; x <= w + step; x += step) {
          const wave =
            Math.sin(x * b.freq + t + b.ph) * b.amp +
            Math.cos(x * b.freq * 0.52 - t * 0.7 + b.ph) * (b.amp * 0.42);
          const y = baseY + wave;
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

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
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "tr" || saved === "en") return saved;
    } catch (_) {}
    // Default to English unless the browser's primary language preference is Turkish
    const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "en"];
    return String(langs[0] || "en").toLowerCase().startsWith("tr") ? "tr" : "en";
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

    // Keyboard shortcut: M toggles mute/unmute (when not typing in a field)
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
      // Already entered in this session: remove static gate cleanly and keep sound toggle ready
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
    // Elements are already pre-staged at opacity:0 / translateY(14px) under the curtain — zero reflow needed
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

    // Pre-stage real page .enter items & typewriter DOM while hidden behind curtain (zero layout thrash on click)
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
      // Pause canvas & vignette drift cleanly during the exit animation
      gatePaused = true;
      document.body.classList.add("is-revealing");

      window.requestAnimationFrame(() => {
        gate.classList.add("is-leaving");
      });

      // Pure GPU handoff: underlying .enter elements glide up right as halves part
      window.setTimeout(triggerEnterHandoff, 180);

      // Reveal sound control after main curtain clears
      window.setTimeout(() => {
        if (audioCtrl) audioCtrl.classList.add("is-visible");
      }, 540);

      // Start text-only typewriter after transition settles (zero innerHTML mutation mid-exit)
      window.setTimeout(() => {
        startTypewriter(true);
      }, 580);

      // Tear down gate cleanly once split curtain (640ms + 110ms) finishes
      window.setTimeout(() => {
        document.body.classList.remove("is-revealing");
        unlockBodyScroll();
        gate.remove();
      }, 810);

      // Resume canvas 90ms later so first wave redraw never competes with gate removal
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
    window.requestAnimationFrame(() => gate.focus({ preventScroll: true }));
  }

  /* ============================================================
     CUSTOM CURSOR (instant 1:1 tracking — zero lerp lag, 0% idle CPU)
     Desktop fine-pointer only
     ============================================================ */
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
    let visible = false;
    let hovering = false;

    const INTERACTIVE = 'a, button, input, [role="button"], .project-card, #enter-screen, .drawer-close';

    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      const tr = `translate3d(${tx}px, ${ty}px, 0)`;
      dot.style.transform = tr;
      ring.style.transform = tr;
      aura.style.transform = tr;

      if (!visible) {
        visible = true;
        document.body.classList.add("is-cur-visible");
      }
      const nextHover = Boolean(e.target && e.target.closest && e.target.closest(INTERACTIVE));
      if (nextHover !== hovering) {
        hovering = nextHover;
        document.body.classList.toggle("is-cur-hover", hovering);
      }
    }, { passive: true });

    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") document.body.classList.add("is-cur-down");
    }, { passive: true });

    document.addEventListener("pointerup", () => {
      document.body.classList.remove("is-cur-down");
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      visible = false;
      hovering = false;
      document.body.classList.remove("is-cur-visible", "is-cur-hover", "is-cur-down");
    });

    document.addEventListener("mouseenter", () => {
      if (tx >= 0 && ty >= 0) {
        visible = true;
        document.body.classList.add("is-cur-visible");
      }
    });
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
    if (drawerOpenId) renderProjectDrawer(drawerOpenId);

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
    if (pageCache.has(absUrl)) return pageCache.get(absUrl);
    const res = await fetch(absUrl, { credentials: "same-origin" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = parsePage(await res.text());
    pageCache.set(absUrl, parsed);
    return parsed;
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
        .then((txt) => { if (txt) pageCache.set(abs, parsePage(txt)); })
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
    closeProjectDrawer();
    stopTypewriter();
    const main = document.querySelector("main");
    const footer = document.querySelector(".site-footer");

    try {
      const dataPromise = loadPageData(absUrl);
      const exitPromise = REDUCED_MOTION.matches
        ? Promise.resolve()
        : new Promise((resolve) => {
            if (main) main.classList.add("is-exiting");
            if (footer) footer.classList.add("is-exiting");
            window.setTimeout(resolve, 165);
          });

      const [data] = await Promise.all([dataPromise, exitPromise]);
      if (!data || !data.mainHtml) { window.location.href = absUrl; return; }

      // Update body metadata key
      if (data.titleKey) document.body.setAttribute("data-title-key", data.titleKey);
      else document.body.removeAttribute("data-title-key");

      // Snap main container cleanly without extra DOMParser work
      if (main) {
        main.style.transition = "none";
        main.innerHTML = data.mainHtml;
        main.classList.remove("is-exiting");
        main.style.transition = "";
      }

      // Swap/toggle footer cleanly (home has none, inner pages have it)
      const curFooter = document.querySelector(".site-footer");
      if (data.footerNode && curFooter) {
        curFooter.style.transition = "none";
        curFooter.innerHTML = data.footerNode.innerHTML;
        curFooter.classList.remove("is-exiting");
        curFooter.style.transition = "";
      } else if (data.footerNode && !curFooter) {
        const toastEl = document.getElementById("toast");
        document.body.insertBefore(data.footerNode.cloneNode(true), toastEl);
      } else if (!data.footerNode && curFooter) {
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

  let cardSpotRaf = null;
  let lastCardEvent = null;
  document.addEventListener("pointermove", (e) => {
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

  /* ============================================================
     PROJECT DETAIL DRAWER (pure GPU transform + opacity, Escape + focus trap)
     ============================================================ */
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
    drawerEl.querySelector(".drawer-meta").textContent = `${p.num} · ${ui(p.typeKey)}`;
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

  // Boot
  syncHeaderForRoute(window.location.href);
  applyIdentity();
  applyLang();
  pageCache.set(window.location.href, parsePage(document.documentElement.outerHTML));
  initAudioAndGate();
  initCustomCursor();
  document.body.dataset.booted = "1";
  window.setTimeout(prefetchAllNav, 250);
})();
