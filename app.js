(function () {
  "use strict";

  const slides = Array.isArray(window.SLIDES_DATA) ? window.SLIDES_DATA : [];
  if (!slides.length) return;

  const FONT_STEPS = [0.9, 1.0, 1.12, 1.24];
  const LAYOUT_LABELS = { coeso: "Coeso", cinema: "Cinema" };

  const AppState = {
    currentIndex: 1,
    mediaView: "art", // "art" | "video"
    videoExpanded: false,
    stageLayout: "coeso", // "coeso" | "cinema"
    fontStepIndex: 1,
    stepRevealMode: false,
    revealedCount: 3,
    focusedHighlight: -1,
    transitionMode: "book",
    didacticOpen: false,
    operatorOpen: false,
    gridOpen: false,
    curtainsClosed: false,
    blackoutActive: false,
    particlesEnabled: true,
    dockPinned: true,
    offlineVideos: {},
    pendingUploadVideoId: null,
    timerSeconds: 134,
    timerInitial: 134,
    timerRunning: false,
    timerInterval: null,
    activeGridFilter: "Todos",
    checklistState: {},
    bookPageIndex: {}
  };

  const els = {
    body: document.body,
    ambientBg: document.getElementById("ambient-bg"),
    slideViewport: document.getElementById("slide-viewport"),
    masterSlide: document.getElementById("master-slide"),
    slideUnifiedBody: document.querySelector(".slide-unified-body"),
    stripBadge: document.getElementById("strip-badge"),
    stripChapter: document.getElementById("strip-chapter"),
    stripCounter: document.getElementById("strip-counter"),
    mediaSwitcher: document.getElementById("media-switcher"),
    switchArtBtn: document.getElementById("switch-art-btn"),
    switchVideoBtn: document.getElementById("switch-video-btn"),
    fontDecBtn: document.getElementById("font-dec-btn"),
    fontIncBtn: document.getElementById("font-inc-btn"),
    stripLayoutBtn: document.getElementById("strip-layout-btn"),
    stripLayoutLabel: document.getElementById("strip-layout-label"),
    stripDidacticBtn: document.getElementById("strip-didactic-btn"),
    mediaStage: document.getElementById("media-stage"),
    slideImage: document.getElementById("slide-image"),
    artPlayPill: document.getElementById("art-play-pill"),
    artPlayLabel: document.getElementById("art-play-label"),
    inlineVideoSlot: document.getElementById("inline-video-slot"),
    unexpandVideoBtn: document.getElementById("unexpand-video-btn"),
    epigraphQuote: document.getElementById("epigraph-quote"),
    inlineVideoBar: document.getElementById("inline-video-bar"),
    ivbPlayToggle: document.getElementById("ivb-play-toggle"),
    ivbExpandBtn: document.getElementById("ivb-expand-btn"),
    ivbTimerPill: document.getElementById("ivb-timer-pill"),
    ivbTimerDisplay: document.getElementById("ivb-timer-display"),
    ivbTimerToggle: document.getElementById("ivb-timer-toggle"),
    inlineMp4Input: document.getElementById("inline-mp4-input"),
    ivbYtLink: document.getElementById("ivb-yt-link"),
    npEyebrow: document.getElementById("np-eyebrow"),
    stepRevealBtn: document.getElementById("step-reveal-btn"),
    npHeadline: document.getElementById("np-headline"),
    npNarration: document.getElementById("np-narration"),
    npHighlights: document.getElementById("np-highlights"),
    npClosing: document.getElementById("np-closing"),
    ccEyebrow: document.getElementById("cc-eyebrow"),
    ccQuote: document.getElementById("cc-quote"),
    ccClosing: document.getElementById("cc-closing"),
    // Drawers & Painel da Cabine
    didacticDrawer: document.getElementById("didactic-drawer"),
    closeDidacticBtn: document.getElementById("close-didactic-btn"),
    drawerTag: document.getElementById("drawer-tag"),
    drawerTitle: document.getElementById("drawer-title"),
    drawerSummary: document.getElementById("drawer-summary"),
    drawerAuthor: document.getElementById("drawer-author"),
    drawerQuote: document.getElementById("drawer-quote"),
    didacticWidget: document.getElementById("didactic-widget"),
    drawerVideoBox: document.getElementById("drawer-video-box"),
    drawerVideoTitle: document.getElementById("drawer-video-title"),
    drawerVideoCue: document.getElementById("drawer-video-cue"),
    drawerPlayVideoBtn: document.getElementById("drawer-play-video-btn"),
    drawerPrevBtn: document.getElementById("drawer-prev-btn"),
    drawerNextBtn: document.getElementById("drawer-next-btn"),
    operatorPanel: document.getElementById("operator-panel"),
    closeOperatorBtn: document.getElementById("close-operator-btn"),
    opAudio: document.getElementById("op-audio"),
    opStage: document.getElementById("op-stage"),
    opNext: document.getElementById("op-next"),
    layoutSelect: document.getElementById("layout-select"),
    opFontDec: document.getElementById("op-font-dec"),
    opFontInc: document.getElementById("op-font-inc"),
    opFontLabel: document.getElementById("op-font-label"),
    opStepModeBtn: document.getElementById("op-step-mode-btn"),
    opTimerDisplay: document.getElementById("op-timer-display"),
    timerPreset214: document.getElementById("timer-preset-214"),
    timerPreset400: document.getElementById("timer-preset-400"),
    timerToggleBtn: document.getElementById("timer-toggle-btn"),
    timerResetBtn: document.getElementById("timer-reset-btn"),
    transitionSelect: document.getElementById("transition-select"),
    toggleParticlesBtn: document.getElementById("toggle-particles-btn"),
    offlineVideoList: document.getElementById("offline-video-list"),
    openCurtainBtn: document.getElementById("open-curtain-btn"),
    // Dock
    progressTrack: document.getElementById("progress-track"),
    progressFill: document.getElementById("progress-fill"),
    progressDots: document.getElementById("progress-dots"),
    prevBtn: document.getElementById("prev-btn"),
    nextBtn: document.getElementById("next-btn"),
    counterCurrent: document.getElementById("counter-current"),
    counterTotal: document.getElementById("counter-total"),
    counterTitle: document.getElementById("counter-title"),
    videoBtn: document.getElementById("video-btn"),
    dockVideoLabel: document.getElementById("dock-video-label"),
    expandBtn: document.getElementById("expand-btn"),
    layoutBtn: document.getElementById("layout-btn"),
    dockLayoutLabel: document.getElementById("dock-layout-label"),
    didacticBtn: document.getElementById("didactic-btn"),
    curtainBtn: document.getElementById("curtain-btn"),
    blackoutBtn: document.getElementById("blackout-btn"),
    gridBtn: document.getElementById("grid-btn"),
    operatorBtn: document.getElementById("operator-btn"),
    pinDockBtn: document.getElementById("pin-dock-btn"),
    fullscreenBtn: document.getElementById("fullscreen-btn"),
    // Grade
    gridModal: document.getElementById("grid-modal"),
    gmCloseBtn: document.getElementById("gm-close-btn"),
    gmFilters: document.getElementById("gm-filters"),
    gmGrid: document.getElementById("gm-grid"),
    opFileInput: document.getElementById("op-file-input"),
    fxCanvas: document.getElementById("fx-canvas")
  };

  /* =========================================================
     CRONÔMETRO SINCRONIZADO
     ========================================================= */
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateTimerDisplays() {
    const formatted = formatTime(AppState.timerSeconds);
    els.opTimerDisplay.textContent = formatted;
    els.ivbTimerDisplay.textContent = formatted;
    const inlineTimer = document.getElementById("widget-timer-display");
    if (inlineTimer) inlineTimer.textContent = formatted;
    els.timerToggleBtn.textContent = AppState.timerRunning ? "⏸ Pausar" : "▶ Iniciar";
    els.ivbTimerToggle.textContent = AppState.timerRunning ? "⏸" : "▶";
  }

  function setTimerPreset(seconds) {
    stopTimer();
    AppState.timerInitial = seconds;
    AppState.timerSeconds = seconds;
    updateTimerDisplays();
  }

  function startTimer() {
    if (AppState.timerRunning) return;
    if (AppState.timerSeconds <= 0) AppState.timerSeconds = AppState.timerInitial;
    AppState.timerRunning = true;
    AppState.timerInterval = setInterval(() => {
      if (AppState.timerSeconds > 0) {
        AppState.timerSeconds -= 1;
        updateTimerDisplays();
      } else {
        stopTimer();
      }
    }, 1000);
    updateTimerDisplays();
  }

  function stopTimer() {
    AppState.timerRunning = false;
    if (AppState.timerInterval) {
      clearInterval(AppState.timerInterval);
      AppState.timerInterval = null;
    }
    updateTimerDisplays();
  }

  function toggleTimer() {
    if (AppState.timerRunning) stopTimer();
    else startTimer();
  }

  /* =========================================================
     PARTÍCULAS MÁGICAS
     ========================================================= */
  const ParticleEngine = (function () {
    const ctx = els.fxCanvas.getContext("2d");
    let particles = [];
    let celebration = [];
    let mode = "gold";
    let width = window.innerWidth;
    let height = window.innerHeight;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      els.fxCanvas.width = width;
      els.fxCanvas.height = height;
    }

    function createParticle() {
      if (mode === "ocean") return { x: Math.random() * width, y: height + Math.random() * 60, r: 1.5 + Math.random() * 3.5, vx: (Math.random() - 0.5) * 0.4, vy: -(0.35 + Math.random() * 0.75), alpha: 0.25 + Math.random() * 0.45, color: "#7dd3fc" };
      if (mode === "petals") return { x: Math.random() * width, y: -20, r: 2.5 + Math.random() * 3.5, vx: 0.4 + Math.random() * 0.7, vy: 0.5 + Math.random() * 0.8, alpha: 0.35 + Math.random() * 0.45, color: Math.random() > 0.5 ? "#f9a8d4" : "#fde047" };
      if (mode === "notes") return { x: Math.random() * width, y: height + 15, r: 14 + Math.random() * 8, vx: (Math.random() - 0.5) * 0.6, vy: -(0.6 + Math.random() * 0.8), alpha: 0.35 + Math.random() * 0.4, symbol: Math.random() > 0.5 ? "♪" : "♫", color: "#f5c542" };
      return { x: Math.random() * width, y: Math.random() * height, r: 1 + Math.random() * 2.4, vx: (Math.random() - 0.5) * 0.3, vy: -(0.18 + Math.random() * 0.45), alpha: 0.2 + Math.random() * 0.55, color: mode === "stars" && Math.random() > 0.5 ? "#ffffff" : "#f5c542" };
    }

    function setMode(newMode) {
      mode = newMode || "gold";
      particles = [];
      const count = mode === "none" ? 0 : 34;
      for (let i = 0; i < count; i++) particles.push(createParticle());
    }

    function triggerCelebration() {
      const colors = ["#f5c542", "#ef4444", "#38bdf8", "#a855f7", "#22c55e", "#ffffff"];
      for (let i = 0; i < 120; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 7.5;
        celebration.push({ x: width / 2, y: height * 0.55, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 3.5, r: 3 + Math.random() * 4.5, alpha: 1, color: colors[i % colors.length] });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      if (AppState.particlesEnabled) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -30 || p.y > height + 70 || p.x < -30 || p.x > width + 30) { particles[i] = createParticle(); continue; }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          if (p.symbol) { ctx.font = `${p.r}px Georgia, serif`; ctx.fillText(p.symbol, p.x, p.y); }
          else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        }
      }
      if (celebration.length) {
        for (let i = celebration.length - 1; i >= 0; i--) {
          const c = celebration[i];
          c.x += c.vx; c.y += c.vy; c.vy += 0.14; c.alpha -= 0.008;
          if (c.alpha <= 0) { celebration.splice(i, 1); continue; }
          ctx.save(); ctx.globalAlpha = c.alpha; ctx.fillStyle = c.color;
          ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(tick);
    return { setMode, triggerCelebration };
  })();

  /* =========================================================
     VÍDEO INTEGRADO DIRETO NO SLIDE (INLINE)
     ========================================================= */
  function stopInlineVideo() {
    els.inlineVideoSlot.innerHTML = "";
    els.inlineVideoSlot.classList.add("hidden");
  }

  function mountYoutubeInline(video, autoplay) {
    els.inlineVideoSlot.innerHTML = "";
    const iframe = document.createElement("iframe");
    const originParam = window.location.origin && window.location.origin !== "null"
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : "";
    iframe.src = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=${autoplay ? 1 : 0}&rel=0&modestbranding=1&playsinline=1&enablejsapi=1${originParam}`;
    iframe.title = video.title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    els.inlineVideoSlot.appendChild(iframe);
  }

  function renderInlineVideo(slide, userInitiated) {
    const v = slide?.video;
    if (!v) return;
    els.inlineVideoSlot.classList.remove("hidden");

    const offline = AppState.offlineVideos[v.id];
    if (offline) {
      els.inlineVideoSlot.innerHTML = "";
      const videoEl = document.createElement("video");
      videoEl.src = offline.url;
      videoEl.controls = true;
      videoEl.autoplay = Boolean(userInitiated);
      els.inlineVideoSlot.appendChild(videoEl);
      if (userInitiated && v.durationSeconds > 0) startTimer();
      return;
    }

    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    if (isHttp) {
      mountYoutubeInline(v, Boolean(userInitiated));
      if (userInitiated && v.durationSeconds > 0) startTimer();
    } else {
      // Em file://, o YouTube bloqueia embeds por ausência de Referer (Erro 153).
      // Exibimos um card cinematográfico limpo com miniatura do vídeo e ações 100% funcionais.
      const ytThumb = `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`;
      els.inlineVideoSlot.innerHTML = `
        <div class="inline-poster-player">
          <img class="inline-poster-bg" id="inline-poster-img" src="${ytThumb}" alt="${v.title}" />
          <div class="inline-poster-content">
            <h3>🎬 ${v.title}</h3>
            <p>
              Como este arquivo foi aberto diretamente em <strong>file://</strong>, o YouTube bloqueia o player incorporado (Erro 153).
              Use uma das opções abaixo para exibir o vídeo sem erro:
            </p>
            <div class="inline-poster-actions">
              <button type="button" id="inline-poster-popup-btn" class="btn-primary-gold">
                ▶ Assistir em Janela Limpa do YouTube
              </button>
              <button type="button" id="inline-poster-mp4-btn" class="btn-glass">
                📁 Carregar .MP4 Offline no Slide
              </button>
            </div>
            <p class="inline-poster-hint">
              💡 Dica: para tocar o YouTube direto dentro do slide, abra usando <strong>Abrir_Apresentacao_v3_Com_Videos.sh</strong> (ou <strong>iniciar_v3.sh</strong> / <strong>iniciar_v3.bat</strong>).
            </p>
          </div>
        </div>
      `;
      const bgImg = els.inlineVideoSlot.querySelector("#inline-poster-img");
      bgImg.addEventListener("error", () => { bgImg.src = slide.image; });

      els.inlineVideoSlot.querySelector("#inline-poster-popup-btn").addEventListener("click", () => {
        window.open(v.url, "ytStagePlayer", "width=1280,height=720,noopener");
        if (v.durationSeconds > 0) startTimer();
      });
      els.inlineVideoSlot.querySelector("#inline-poster-mp4-btn").addEventListener("click", () => {
        els.inlineMp4Input.value = "";
        els.inlineMp4Input.click();
      });
    }
  }

  function setMediaView(view, userInitiated) {
    const slide = slides[AppState.currentIndex];
    const hasVideo = Boolean(slide?.video);
    const target = hasVideo && view === "video" ? "video" : "art";
    AppState.mediaView = target;

    els.body.classList.toggle("media-video", target === "video");
    els.body.classList.toggle("media-art", target === "art");

    els.switchArtBtn.classList.toggle("active", target === "art");
    els.switchVideoBtn.classList.toggle("active", target === "video");

    if (hasVideo) {
      els.artPlayPill.classList.toggle("hidden", target === "video");
      els.videoBtn.classList.toggle("active", target === "video");
      els.dockVideoLabel.textContent = target === "video" ? "Ver Arte" : "Vídeo";
      els.ivbPlayToggle.textContent = target === "video" ? "🖼️ Voltar para Arte (V)" : "▶ Assistir no Slide (V)";
      els.expandBtn.classList.remove("hidden");
      els.ivbExpandBtn.classList.remove("hidden");
    } else {
      els.artPlayPill.classList.add("hidden");
      els.expandBtn.classList.add("hidden");
    }

    if (target === "video") {
      renderInlineVideo(slide, userInitiated);
    } else {
      stopInlineVideo();
      if (AppState.videoExpanded) toggleVideoExpanded(false);
    }
  }

  function toggleMediaView() {
    const slide = slides[AppState.currentIndex];
    if (!slide?.video) return;
    setMediaView(AppState.mediaView === "video" ? "art" : "video", true);
  }

  function toggleVideoExpanded(force) {
    const slide = slides[AppState.currentIndex];
    const next = typeof force === "boolean" ? force : !AppState.videoExpanded;
    if (next && slide?.video && AppState.mediaView !== "video") {
      setMediaView("video", true);
    }
    AppState.videoExpanded = next;
    els.body.classList.toggle("video-expanded", next);
    els.unexpandVideoBtn.classList.toggle("hidden", !next);
    els.expandBtn.classList.toggle("active", next);
  }

  /* =========================================================
     TEXTOS COESOS & LAYOUTS
     ========================================================= */
  function setStageLayout(layout) {
    if (!LAYOUT_LABELS[layout]) return;
    AppState.stageLayout = layout;
    els.body.classList.remove("layout-coeso", "layout-cinema");
    els.body.classList.add(`layout-${layout}`);
    els.stripLayoutLabel.textContent = LAYOUT_LABELS[layout];
    els.dockLayoutLabel.textContent = LAYOUT_LABELS[layout];
    els.layoutSelect.value = layout;
    els.layoutBtn.classList.toggle("active", layout === "coeso");
  }

  function toggleStageLayout() {
    setStageLayout(AppState.stageLayout === "coeso" ? "cinema" : "coeso");
  }

  function applyFontScale() {
    const scale = FONT_STEPS[AppState.fontStepIndex] || 1.0;
    document.documentElement.style.setProperty("--text-scale", String(scale));
    els.opFontLabel.textContent = `${Math.round(scale * 100)}%`;
  }

  function changeFontScale(delta) {
    AppState.fontStepIndex = Math.max(0, Math.min(FONT_STEPS.length - 1, AppState.fontStepIndex + delta));
    applyFontScale();
  }

  function toggleStepRevealMode() {
    AppState.stepRevealMode = !AppState.stepRevealMode;
    els.opStepModeBtn.classList.toggle("active", AppState.stepRevealMode);
    els.opStepModeBtn.textContent = `🪄 Revelar 1 Frase por Vez: ${AppState.stepRevealMode ? "ON" : "OFF"}`;
    const slide = slides[AppState.currentIndex];
    const total = slide.stageTexts?.highlights?.length || 3;
    AppState.revealedCount = AppState.stepRevealMode ? 1 : total;
    AppState.focusedHighlight = AppState.stepRevealMode ? 0 : -1;
    renderNarrativeHighlights(slide);
  }

  function advancePhraseFocusOrReveal() {
    const slide = slides[AppState.currentIndex];
    const highlights = slide.stageTexts?.highlights || [];
    if (!highlights.length) return;
    if (AppState.stepRevealMode) {
      if (AppState.revealedCount < highlights.length) {
        AppState.revealedCount += 1;
        AppState.focusedHighlight = AppState.revealedCount - 1;
      } else {
        AppState.revealedCount = 1;
        AppState.focusedHighlight = 0;
      }
    } else {
      AppState.focusedHighlight = (AppState.focusedHighlight + 1) % highlights.length;
    }
    renderNarrativeHighlights(slide);
  }

  function renderNarrativeHighlights(slide) {
    const highlights = slide.stageTexts?.highlights || [];
    els.npHighlights.innerHTML = "";
    highlights.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isLocked = AppState.stepRevealMode && idx >= AppState.revealedCount;
      const isFocused = idx === AppState.focusedHighlight;
      btn.className = `np-highlight-item${isLocked ? " is-locked" : ""}${isFocused ? " is-focused" : ""}`;
      btn.innerHTML = `<span class="np-num">0${idx + 1}</span><span class="np-icon">${item.icon}</span><span>${item.text}</span>`;
      btn.addEventListener("click", () => {
        AppState.focusedHighlight = AppState.focusedHighlight === idx ? -1 : idx;
        renderNarrativeHighlights(slide);
      });
      els.npHighlights.appendChild(btn);
    });
  }

  function renderCohesiveTexts(slide) {
    const t = slide.stageTexts;
    if (!t) return;
    els.epigraphQuote.textContent = t.leadQuote;
    els.npEyebrow.textContent = t.eyebrow;
    els.npHeadline.textContent = t.headline;
    els.npNarration.textContent = t.narration;
    els.npClosing.textContent = t.closingTag;

    AppState.revealedCount = AppState.stepRevealMode ? 1 : (t.highlights?.length || 3);
    AppState.focusedHighlight = AppState.stepRevealMode ? 0 : -1;
    renderNarrativeHighlights(slide);

    els.ccEyebrow.textContent = t.eyebrow;
    els.ccQuote.textContent = t.leadQuote;
    els.ccClosing.textContent = t.closingTag;
  }

  /* =========================================================
     WIDGETS DIDÁTICOS (DRAWER)
     ========================================================= */
  function renderDidacticWidget(slide) {
    const w = slide.didactic.interactiveWidget;
    const container = els.didacticWidget;
    container.innerHTML = "";
    if (!w) return;

    const title = document.createElement("h3");
    title.className = "widget-title";
    title.textContent = w.title;
    container.appendChild(title);

    if (w.instruction) {
      const inst = document.createElement("p");
      inst.className = "widget-instruction";
      inst.textContent = w.instruction;
      container.appendChild(inst);
    }

    if (w.kind === "checklist") {
      const list = document.createElement("div");
      list.className = "checklist-list";
      w.items.forEach((item, idx) => {
        const key = `${slide.id}-${idx}`;
        const checked = Boolean(AppState.checklistState[key]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `check-item${checked ? " checked" : ""}`;
        btn.innerHTML = `<span class="check-box">${checked ? "✓" : ""}</span><span>${item.icon} ${item.label}</span>`;
        btn.addEventListener("click", () => { AppState.checklistState[key] = !AppState.checklistState[key]; renderDidacticWidget(slide); });
        list.appendChild(btn);
      });
      container.appendChild(list);
    } else if (w.kind === "journey-map") {
      const grid = document.createElement("div");
      grid.className = "journey-grid";
      w.acts.forEach((act) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "journey-btn";
        btn.textContent = `${act.icon} ${act.label}`;
        btn.addEventListener("click", () => goToSlide(act.targetIndex));
        grid.appendChild(btn);
      });
      container.appendChild(grid);
    } else if (w.kind === "timer-cue") {
      const row = document.createElement("div");
      row.className = "drawer-timer-row";
      row.innerHTML = `
        <span id="widget-timer-display" class="drawer-timer-num">${formatTime(AppState.timerSeconds)}</span>
        <div class="op-timer-controls">
          <button type="button" class="btn-mini accent" id="widget-timer-toggle">${AppState.timerRunning ? "⏸ Pausar" : "▶ Iniciar"}</button>
          <button type="button" class="btn-mini" id="widget-timer-reset">↺</button>
        </div>
      `;
      container.appendChild(row);
      const presets = document.createElement("div");
      presets.className = "pills-wrap";
      w.presets.forEach((p) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "char-pill";
        b.textContent = p.label;
        b.addEventListener("click", () => setTimerPreset(p.seconds));
        presets.appendChild(b);
      });
      container.appendChild(presets);
      row.querySelector("#widget-timer-toggle").addEventListener("click", toggleTimer);
      row.querySelector("#widget-timer-reset").addEventListener("click", () => setTimerPreset(AppState.timerInitial));
    } else if (w.kind === "flip-cards") {
      const grid = document.createElement("div");
      grid.className = "flip-grid";
      w.cards.forEach((card) => {
        const el = document.createElement("div");
        el.className = "flip-card";
        el.innerHTML = `
          <div class="flip-card-inner">
            <div class="flip-front"><span>${card.front}</span><small>Clique para virar ↻</small></div>
            <div class="flip-back">${card.back}</div>
          </div>
        `;
        el.addEventListener("click", () => el.classList.toggle("flipped"));
        grid.appendChild(el);
      });
      container.appendChild(grid);
    } else if (w.kind === "magic-book") {
      if (AppState.bookPageIndex[slide.id] == null) AppState.bookPageIndex[slide.id] = 0;
      const idx = AppState.bookPageIndex[slide.id];
      const page = w.pages[idx];
      const card = document.createElement("div");
      card.className = "book-card";
      card.innerHTML = `
        <div class="book-page-title">${page.title}</div>
        <div class="book-page-text">${page.text}</div>
        <div class="book-controls">
          <button type="button" class="btn-mini" id="book-prev">◀ Página</button>
          <span>Página ${idx + 1} de ${w.pages.length}</span>
          <button type="button" class="btn-mini accent" id="book-next">Virar ▶</button>
        </div>
      `;
      card.querySelector("#book-prev").addEventListener("click", () => { AppState.bookPageIndex[slide.id] = (idx - 1 + w.pages.length) % w.pages.length; renderDidacticWidget(slide); });
      card.querySelector("#book-next").addEventListener("click", () => { AppState.bookPageIndex[slide.id] = (idx + 1) % w.pages.length; renderDidacticWidget(slide); });
      container.appendChild(card);
    } else if (w.kind === "tabs") {
      const bar = document.createElement("div");
      bar.className = "tabs-bar";
      const content = document.createElement("div");
      content.className = "tab-content";
      const activate = (tabIdx) => {
        bar.querySelectorAll(".tab-btn").forEach((b, i) => b.classList.toggle("active", i === tabIdx));
        const t = w.tabs[tabIdx];
        content.innerHTML = `<h4>${t.heading}</h4><p>${t.body}</p>`;
      };
      w.tabs.forEach((t, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tab-btn";
        b.textContent = t.label;
        b.addEventListener("click", () => activate(i));
        bar.appendChild(b);
      });
      container.appendChild(bar);
      container.appendChild(content);
      activate(0);
    } else if (w.kind === "characters" || w.kind === "poem-explorer") {
      const list = w.characters || w.elements;
      const pills = document.createElement("div");
      pills.className = "pills-wrap";
      const box = document.createElement("div");
      box.className = "tab-content";
      const select = (idx) => {
        pills.querySelectorAll(".char-pill").forEach((p, i) => p.classList.toggle("active", i === idx));
        const c = list[idx];
        box.innerHTML = `<h4>${c.name || c.item}</h4><p>${c.desc || c.meaning}</p>`;
      };
      list.forEach((c, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "char-pill";
        b.textContent = c.name || c.item;
        b.addEventListener("click", () => select(i));
        pills.appendChild(b);
      });
      container.appendChild(pills);
      container.appendChild(box);
      select(0);
    } else if (w.kind === "solo-launcher") {
      const grid = document.createElement("div");
      grid.className = "journey-grid";
      w.solos.forEach((solo) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "journey-btn";
        b.style.borderLeft = `4px solid ${solo.color}`;
        b.textContent = solo.label;
        b.addEventListener("click", () => goToSlide(solo.targetIndex));
        grid.appendChild(b);
      });
      container.appendChild(grid);
    } else if (w.kind === "traits" || w.kind === "pillars") {
      const list = w.traits || w.pillars;
      const grid = document.createElement("div");
      grid.className = "traits-grid";
      list.forEach((t) => {
        const box = document.createElement("div");
        box.className = "trait-box";
        box.innerHTML = `<strong>${t.icon ? `${t.icon} ` : ""}${t.title}</strong><span>${t.detail || t.text}</span>`;
        grid.appendChild(box);
      });
      container.appendChild(grid);
    } else if (w.kind === "two-step") {
      const stack = document.createElement("div");
      stack.className = "steps-stack";
      w.steps.forEach((s) => {
        const card = document.createElement("div");
        card.className = "step-card";
        card.innerHTML = `<span class="step-badge">${s.step}</span><div><strong>${s.title}</strong><p>${s.desc}</p></div>`;
        stack.appendChild(card);
      });
      container.appendChild(stack);
    } else if (w.kind === "finale-actions") {
      const msg = document.createElement("p");
      msg.className = "widget-instruction";
      msg.textContent = w.message;
      container.appendChild(msg);
      const stack = document.createElement("div");
      stack.className = "steps-stack";

      const celebrateBtn = document.createElement("button");
      celebrateBtn.type = "button";
      celebrateBtn.className = "btn-primary-gold full-width";
      celebrateBtn.textContent = "✨ Disparar Chuva de Estrelas (Aplausos)";
      celebrateBtn.addEventListener("click", () => ParticleEngine.triggerCelebration());

      const curtainBtn = document.createElement("button");
      curtainBtn.type = "button";
      curtainBtn.className = "btn-glass";
      curtainBtn.textContent = "🎭 Abrir / Fechar Cortinas Teatrais";
      curtainBtn.addEventListener("click", toggleCurtains);

      const restartBtn = document.createElement("button");
      restartBtn.type = "button";
      restartBtn.className = "btn-glass";
      restartBtn.textContent = "↺ Voltar para a Capa Oficial (Slide 01)";
      restartBtn.addEventListener("click", () => goToSlide(1));

      stack.appendChild(celebrateBtn);
      stack.appendChild(curtainBtn);
      stack.appendChild(restartBtn);
      container.appendChild(stack);
    }
  }

  /* =========================================================
     GERENCIADOR DE VÍDEOS OFFLINE .MP4 & TROCA DE LINK YOUTUBE
     ========================================================= */
  const CUSTOM_LINKS_KEY = "quando_livros_v3_custom_links";

  function extractYoutubeId(input) {
    if (!input) return null;
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const m = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function loadCustomVideoLinks() {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOM_LINKS_KEY) || "{}");
      slides.forEach((s) => {
        if (s.video && saved[s.video.id]) {
          s.video.youtubeId = saved[s.video.id];
          s.video.url = `https://youtu.be/${saved[s.video.id]}`;
        }
      });
    } catch (_) {}
  }

  function saveCustomVideoLink(videoId, youtubeId) {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOM_LINKS_KEY) || "{}");
      saved[videoId] = youtubeId;
      localStorage.setItem(CUSTOM_LINKS_KEY, JSON.stringify(saved));
    } catch (_) {}
  }

  function renderOfflineVideoManager() {
    els.offlineVideoList.innerHTML = "";
    slides.forEach((s) => {
      if (!s.video) return;
      const offline = AppState.offlineVideos[s.video.id];
      const item = document.createElement("div");
      item.className = "offline-item";
      item.innerHTML = `
        <div style="min-width:0;flex:1">
          <div class="offline-item-title"><strong>${s.orderLabel}</strong> · ${s.video.title}</div>
          <div class="offline-status ${offline ? "ready" : ""}">
            ${offline ? `✅ Integrado: ${offline.name}` : `🌐 YouTube (${s.video.youtubeId})`}
          </div>
        </div>
        <div style="display:flex;gap:4px;flex-shrink:0;">
          <button type="button" class="btn-mini" data-action="link" title="Trocar link do YouTube">🔗</button>
          <button type="button" class="btn-mini" data-action="mp4">${offline ? "Trocar" : "Anexar .MP4"}</button>
        </div>
      `;
      item.querySelector('[data-action="mp4"]').addEventListener("click", () => {
        AppState.pendingUploadVideoId = s.video.id;
        els.opFileInput.value = "";
        els.opFileInput.click();
      });
      item.querySelector('[data-action="link"]').addEventListener("click", () => {
        const pasted = window.prompt(`Cole o novo link do YouTube para "${s.video.title}":`, s.video.url);
        if (!pasted) return;
        const newId = extractYoutubeId(pasted);
        if (!newId) {
          window.alert("Link do YouTube inválido. Verifique a URL e tente novamente.");
          return;
        }
        s.video.youtubeId = newId;
        s.video.url = `https://youtu.be/${newId}`;
        saveCustomVideoLink(s.video.id, newId);
        renderOfflineVideoManager();
        if (slides[AppState.currentIndex].id === s.id) {
          els.ivbYtLink.href = s.video.url;
          if (AppState.mediaView === "video") setMediaView("video", false);
        }
      });
      els.offlineVideoList.appendChild(item);
    });
  }

  function handleMp4Selected(videoId, file) {
    if (!videoId || !file) return;
    if (AppState.offlineVideos[videoId]?.url) URL.revokeObjectURL(AppState.offlineVideos[videoId].url);
    const url = URL.createObjectURL(file);
    AppState.offlineVideos[videoId] = { url, name: file.name };
    renderOfflineVideoManager();
    if (slides[AppState.currentIndex].video?.id === videoId) {
      setMediaView("video", true);
    }
  }

  /* =========================================================
     MAPA VISUAL (GRADE)
     ========================================================= */
  function renderGridModal() {
    const chapters = ["Todos", ...new Set(slides.map((s) => s.chapter))];
    els.gmFilters.innerHTML = "";
    chapters.forEach((ch) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `tab-btn${AppState.activeGridFilter === ch ? " active" : ""}`;
      b.textContent = ch;
      b.addEventListener("click", () => { AppState.activeGridFilter = ch; renderGridModal(); });
      els.gmFilters.appendChild(b);
    });

    els.gmGrid.innerHTML = "";
    slides.forEach((s, idx) => {
      if (AppState.activeGridFilter !== "Todos" && s.chapter !== AppState.activeGridFilter) return;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `gm-card${idx === AppState.currentIndex ? " active" : ""}`;
      card.innerHTML = `
        <div class="gm-thumb-wrap">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
          <span class="gm-num">${s.orderLabel}</span>
          ${s.video ? '<span class="gm-vid-badge">🎬 INTEGRADO</span>' : ""}
        </div>
        <div class="gm-info">
          <div class="gm-chapter">${s.chapter}</div>
          <div class="gm-title">${s.title}</div>
        </div>
      `;
      card.addEventListener("click", () => { closeGridModal(); goToSlide(idx); });
      els.gmGrid.appendChild(card);
    });
  }

  function openGridModal() { AppState.gridOpen = true; renderGridModal(); els.gridModal.classList.remove("hidden"); }
  function closeGridModal() { AppState.gridOpen = false; els.gridModal.classList.add("hidden"); }

  /* =========================================================
     RENDERIZAÇÃO PRINCIPAL DO SLIDE
     ========================================================= */
  function buildProgressDots() {
    els.progressDots.innerHTML = "";
    slides.forEach((s, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `progress-dot${s.video ? " has-video" : ""}`;
      dot.title = `${s.orderLabel} — ${s.title}`;
      dot.addEventListener("click", (e) => { e.stopPropagation(); goToSlide(idx); });
      els.progressDots.appendChild(dot);
    });
  }

  function triggerTransitionAnim() {
    const vp = els.slideViewport;
    vp.classList.remove("anim-book", "anim-fade", "anim-zoom");
    void vp.offsetWidth;
    vp.classList.add(`anim-${AppState.transitionMode}`);
  }

  function renderSlide(index, overrideMediaView) {
    stopInlineVideo();
    if (AppState.videoExpanded) toggleVideoExpanded(false);

    const safeIdx = Math.max(0, Math.min(slides.length - 1, index));
    AppState.currentIndex = safeIdx;
    const s = slides[safeIdx];

    // Tema harmônico da cena
    document.documentElement.style.setProperty("--accent", s.accentColor || "#f5c542");
    if (s.theme) {
      document.documentElement.style.setProperty("--theme-start", s.theme.bgStart);
      document.documentElement.style.setProperty("--theme-end", s.theme.bgEnd);
      document.documentElement.style.setProperty("--theme-border", s.theme.borderTint);
    }

    els.slideImage.src = s.image;
    els.slideImage.alt = s.title;
    els.ambientBg.style.backgroundImage = `url("${s.image}")`;
    if (els.slideUnifiedBody) els.slideUnifiedBody.scrollTop = 0;
    triggerTransitionAnim();

    // Faixa superior unificada
    els.stripBadge.textContent = s.badge;
    els.stripChapter.textContent = s.chapter;
    els.stripCounter.textContent = `CENA ${s.orderLabel} / ${slides[slides.length - 1].orderLabel}`;

    const hasVideo = Boolean(s.video);
    els.mediaSwitcher.classList.toggle("hidden", !hasVideo);
    els.inlineVideoBar.classList.toggle("hidden", !hasVideo);
    els.videoBtn.classList.toggle("hidden", !hasVideo);

    if (hasVideo) {
      els.artPlayLabel.textContent = s.video.durationLabel === "02:14" ? "Reproduzir vídeo (02:14) aqui" : "Reproduzir vídeo aqui (V)";
      els.ivbYtLink.href = s.video.url;
      if (s.video.durationSeconds > 0) {
        setTimerPreset(s.video.durationSeconds);
        els.ivbTimerPill.classList.remove("hidden");
      } else {
        els.ivbTimerPill.classList.add("hidden");
      }
    }

    renderCohesiveTexts(s);

    // Media view padrão da cena (vídeo direto em 00 e 13, ou arte nos demais)
    const initialView = overrideMediaView || (hasVideo ? (s.defaultMediaView || "art") : "art");
    setMediaView(initialView, false);

    // Drawer Didático
    els.drawerTag.textContent = `${s.chapter} • SLIDE ${s.orderLabel}`;
    els.drawerTitle.textContent = s.didactic.headline;
    els.drawerSummary.textContent = s.didactic.summary;
    els.drawerAuthor.textContent = s.didactic.authorInfo;
    els.drawerQuote.textContent = s.didactic.quote;
    renderDidacticWidget(s);
    els.drawerVideoBox.classList.toggle("hidden", !hasVideo);
    if (hasVideo) {
      els.drawerVideoTitle.textContent = s.video.title;
      els.drawerVideoCue.textContent = s.video.cueNote;
    }

    // Cabine
    els.opAudio.textContent = s.operatorCue.audioChannel;
    els.opStage.textContent = s.operatorCue.stageDirection;
    els.opNext.textContent = s.operatorCue.nextHint;

    // Dock
    els.counterCurrent.textContent = s.orderLabel;
    els.counterTotal.textContent = slides[slides.length - 1].orderLabel;
    els.counterTitle.textContent = s.title;
    const pct = slides.length > 1 ? (safeIdx / (slides.length - 1)) * 100 : 100;
    els.progressFill.style.width = `${pct}%`;
    els.progressDots.querySelectorAll(".progress-dot").forEach((d, i) => d.classList.toggle("active", i === safeIdx));

    ParticleEngine.setMode(s.particles);

    const nextSlideObj = slides[safeIdx + 1];
    if (nextSlideObj?.image) {
      const preload = new Image();
      preload.src = nextSlideObj.image;
    }
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    renderSlide(index);
  }

  function nextSlide() { if (AppState.currentIndex < slides.length - 1) goToSlide(AppState.currentIndex + 1); }
  function prevSlide() { if (AppState.currentIndex > 0) goToSlide(AppState.currentIndex - 1); }

  function toggleDidactic(force) {
    AppState.didacticOpen = typeof force === "boolean" ? force : !AppState.didacticOpen;
    els.body.classList.toggle("didactic-open", AppState.didacticOpen);
    els.didacticDrawer.setAttribute("aria-hidden", String(!AppState.didacticOpen));
    els.didacticBtn.classList.toggle("active", AppState.didacticOpen);
  }

  function toggleOperator(force) {
    AppState.operatorOpen = typeof force === "boolean" ? force : !AppState.operatorOpen;
    els.body.classList.toggle("operator-open", AppState.operatorOpen);
    els.operatorPanel.setAttribute("aria-hidden", String(!AppState.operatorOpen));
    els.operatorBtn.classList.toggle("active", AppState.operatorOpen);
  }

  function toggleCurtains(force) {
    AppState.curtainsClosed = typeof force === "boolean" ? force : !AppState.curtainsClosed;
    els.body.classList.toggle("curtains-closed", AppState.curtainsClosed);
    els.curtainBtn.classList.toggle("active", AppState.curtainsClosed);
  }

  function toggleBlackout(force) {
    AppState.blackoutActive = typeof force === "boolean" ? force : !AppState.blackoutActive;
    els.body.classList.toggle("blackout-active", AppState.blackoutActive);
    els.blackoutBtn.classList.toggle("active", AppState.blackoutActive);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

  function toggleParticles() {
    AppState.particlesEnabled = !AppState.particlesEnabled;
    els.toggleParticlesBtn.classList.toggle("active", AppState.particlesEnabled);
    els.toggleParticlesBtn.textContent = `✨ ${AppState.particlesEnabled ? "ON" : "OFF"}`;
  }

  let idleTimer = null;
  function wakeUI() {
    els.body.classList.remove("ui-idle");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (!AppState.dockPinned && !AppState.didacticOpen && !AppState.operatorOpen && !AppState.gridOpen) {
        els.body.classList.add("ui-idle");
      }
    }, 3800);
  }

  function bindEvents() {
    els.prevBtn.addEventListener("click", prevSlide);
    els.nextBtn.addEventListener("click", nextSlide);
    els.drawerPrevBtn.addEventListener("click", prevSlide);
    els.drawerNextBtn.addEventListener("click", nextSlide);

    // Mídia Integrada no Slide
    els.switchArtBtn.addEventListener("click", () => setMediaView("art", false));
    els.switchVideoBtn.addEventListener("click", () => setMediaView("video", true));
    els.artPlayPill.addEventListener("click", () => setMediaView("video", true));
    els.ivbPlayToggle.addEventListener("click", toggleMediaView);
    els.videoBtn.addEventListener("click", toggleMediaView);
    els.ivbExpandBtn.addEventListener("click", () => toggleVideoExpanded());
    els.expandBtn.addEventListener("click", () => toggleVideoExpanded());
    els.unexpandVideoBtn.addEventListener("click", () => toggleVideoExpanded(false));
    els.drawerPlayVideoBtn.addEventListener("click", () => {
      toggleDidactic(false);
      setMediaView("video", true);
    });

    // Layout & Textos
    els.stripLayoutBtn.addEventListener("click", toggleStageLayout);
    els.layoutBtn.addEventListener("click", toggleStageLayout);
    els.layoutSelect.addEventListener("change", (e) => setStageLayout(e.target.value));
    els.fontDecBtn.addEventListener("click", () => changeFontScale(-1));
    els.fontIncBtn.addEventListener("click", () => changeFontScale(1));
    els.opFontDec.addEventListener("click", () => changeFontScale(-1));
    els.opFontInc.addEventListener("click", () => changeFontScale(1));
    els.stepRevealBtn.addEventListener("click", advancePhraseFocusOrReveal);
    els.opStepModeBtn.addEventListener("click", toggleStepRevealMode);

    // Didático & Cabine
    els.stripDidacticBtn.addEventListener("click", () => toggleDidactic());
    els.didacticBtn.addEventListener("click", () => toggleDidactic());
    els.closeDidacticBtn.addEventListener("click", () => toggleDidactic(false));
    els.operatorBtn.addEventListener("click", () => toggleOperator());
    els.closeOperatorBtn.addEventListener("click", () => toggleOperator(false));

    // Cronômetro
    els.timerPreset214.addEventListener("click", () => setTimerPreset(134));
    els.timerPreset400.addEventListener("click", () => setTimerPreset(240));
    els.timerToggleBtn.addEventListener("click", toggleTimer);
    els.timerResetBtn.addEventListener("click", () => setTimerPreset(AppState.timerInitial));
    els.ivbTimerToggle.addEventListener("click", toggleTimer);

    // Palco
    els.curtainBtn.addEventListener("click", () => toggleCurtains());
    els.openCurtainBtn.addEventListener("click", () => toggleCurtains(false));
    els.blackoutBtn.addEventListener("click", () => toggleBlackout());
    els.gridBtn.addEventListener("click", openGridModal);
    els.gmCloseBtn.addEventListener("click", closeGridModal);
    els.fullscreenBtn.addEventListener("click", toggleFullscreen);
    els.pinDockBtn.addEventListener("click", () => {
      AppState.dockPinned = !AppState.dockPinned;
      els.body.classList.toggle("dock-pinned", AppState.dockPinned);
      els.pinDockBtn.classList.toggle("active", AppState.dockPinned);
    });

    els.transitionSelect.addEventListener("change", (e) => { AppState.transitionMode = e.target.value; triggerTransitionAnim(); });
    els.toggleParticlesBtn.addEventListener("click", toggleParticles);

    // Uploads MP4
    els.inlineMp4Input.addEventListener("change", (e) => handleMp4Selected(slides[AppState.currentIndex].video?.id, e.target.files?.[0]));
    els.opFileInput.addEventListener("change", (e) => handleMp4Selected(AppState.pendingUploadVideoId, e.target.files?.[0]));

    els.progressTrack.addEventListener("click", (e) => {
      const rect = els.progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      goToSlide(Math.round(ratio * (slides.length - 1)));
    });
    els.gridModal.addEventListener("click", (e) => { if (e.target === els.gridModal) closeGridModal(); });

    ["mousemove", "mousedown", "touchstart"].forEach((ev) => window.addEventListener(ev, wakeUI, { passive: true }));

    let touchStartX = 0;
    let touchStartY = 0;
    let touchIgnored = false;
    window.addEventListener("touchstart", (e) => {
      const target = e.target;
      touchIgnored = Boolean(target?.closest?.(".dock-actions, .gm-filters, .progress-track, .offline-video-list, .tabs-bar, .pills-wrap, input, select, button"));
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    window.addEventListener("touchend", (e) => {
      if (AppState.gridOpen || AppState.didacticOpen || AppState.operatorOpen || touchIgnored) return;
      const dx = e.changedTouches[0].screenX - touchStartX;
      const dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0) nextSlide();
        else prevSlide();
      }
    }, { passive: true });

    window.addEventListener("keydown", (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      wakeUI();

      if (e.code === "Escape") {
        if (AppState.gridOpen) return closeGridModal();
        if (AppState.videoExpanded) return toggleVideoExpanded(false);
        if (AppState.blackoutActive) return toggleBlackout(false);
        if (AppState.didacticOpen) return toggleDidactic(false);
        if (AppState.operatorOpen) return toggleOperator(false);
        return;
      }

      if (AppState.gridOpen) {
        if (e.code === "KeyG") { e.preventDefault(); closeGridModal(); }
        return;
      }

      switch (e.code) {
        case "ArrowRight":
        case "Space":
        case "PageDown":
          e.preventDefault(); nextSlide(); break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault(); prevSlide(); break;
        case "Home":
          e.preventDefault(); goToSlide(0); break;
        case "End":
          e.preventDefault(); goToSlide(slides.length - 1); break;
        case "KeyV":
          e.preventDefault(); toggleMediaView(); break;
        case "KeyE":
          if (slides[AppState.currentIndex].video) { e.preventDefault(); toggleVideoExpanded(); }
          break;
        case "KeyL":
          e.preventDefault(); toggleStageLayout(); break;
        case "KeyN":
          e.preventDefault(); advancePhraseFocusOrReveal(); break;
        case "Equal":
        case "NumpadAdd":
          e.preventDefault(); changeFontScale(1); break;
        case "Minus":
        case "NumpadSubtract":
          e.preventDefault(); changeFontScale(-1); break;
        case "KeyD":
          e.preventDefault(); toggleDidactic(); break;
        case "KeyC":
          e.preventDefault(); toggleCurtains(); break;
        case "KeyB":
          e.preventDefault(); toggleBlackout(); break;
        case "KeyG":
        case "KeyM":
          e.preventDefault(); openGridModal(); break;
        case "KeyO":
          e.preventDefault(); toggleOperator(); break;
        case "KeyF":
          e.preventDefault(); toggleFullscreen(); break;
        case "KeyA":
          e.preventDefault(); toggleParticles(); break;
        default: break;
      }
    });
  }

  function init() {
    loadCustomVideoLinks();
    els.body.classList.add("dock-pinned");
    buildProgressDots();
    renderOfflineVideoManager();
    updateTimerDisplays();
    applyFontScale();
    bindEvents();

    const params = new URLSearchParams(window.location.search);
    const slideParam = parseInt(params.get("slide"), 10);
    const initialSlide = Number.isInteger(slideParam) && slideParam >= 0 && slideParam < slides.length ? slideParam : 1;

    const layoutParam = params.get("layout");
    setStageLayout(LAYOUT_LABELS[layoutParam] ? layoutParam : "coeso");

    const mediaParam = params.get("media");
    renderSlide(initialSlide, mediaParam === "video" || mediaParam === "art" ? mediaParam : undefined);

    if (params.get("expanded") === "1") toggleVideoExpanded(true);
    if (params.get("didactic") === "1") toggleDidactic(true);
    if (params.get("operator") === "1") toggleOperator(true);
    if (params.get("grid") === "1") openGridModal();

    wakeUI();
  }

  init();
})();
