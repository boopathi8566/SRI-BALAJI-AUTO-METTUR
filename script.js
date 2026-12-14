(() => {
  // =========================================================================
  // 0. MOBILE GATE
  // =========================================================================
  const isMobile = window.matchMedia("(max-width: 768px), (max-width: 1024px) and (pointer: coarse)").matches;

  // =========================================================================
  // ANIMATION TIMING CONSTANTS (Frame numbers converted to progress via frame / 299)
  // Scene: Yellow Sri Balaji truck near golden Gandhi statue pavilion
  // =========================================================================
  const TITLE_RISE_START_FRAME = 45; // Title starts climbing like a sun from below
  const TITLE_RISE_END_FRAME   = 72; // Title reaches final top position & full glow
  const BLOCK_IN_START_FRAME   = 55; // Mettur block begins sliding up & fading in
  const BLOCK_IN_END_FRAME     = 75; // Mettur block fully in place
  const TAGLINE_IN_START_FRAME = 60; // Tagline follows 5 frames after block starts
  const TAGLINE_IN_END_FRAME   = 80; // Tagline fully visible
  const HOLD_END_FRAME         = 98; // Everything stays fully visible until frame 98
  const FADE_OUT_START_FRAME   = 98; // Everything fades out smoothly as truck drives away
  const FADE_OUT_END_FRAME     = 112;// Everything gone by frame 112 (no text for later scenes)

  // Convert frame numbers to 0.0 - 1.0 progress thresholds
  const TITLE_RISE_START   = TITLE_RISE_START_FRAME / 299;
  const TITLE_RISE_END     = TITLE_RISE_END_FRAME / 299;
  const BLOCK_IN_START     = BLOCK_IN_START_FRAME / 299;
  const BLOCK_IN_END       = BLOCK_IN_END_FRAME / 299;
  const TAGLINE_IN_START   = TAGLINE_IN_START_FRAME / 299;
  const TAGLINE_IN_END     = TAGLINE_IN_END_FRAME / 299;
  const FADE_OUT_START     = FADE_OUT_START_FRAME / 299;
  const FADE_OUT_END       = FADE_OUT_END_FRAME / 299;

  // Scroll Down Hint: Fades out completely by frame 15
  const SCROLL_HINT_FADE_FRAME = 15;
  const SCROLL_HINT_FADE       = SCROLL_HINT_FADE_FRAME / 299;

  // =========================================================================
  // SECTION 2: BRIDGE SCENE TIMING CONSTANTS (Frames 112 to 180)
  // Scene 1 (Bridge Side View): Yellow truck driving left on bridge (Frames 112 - 150)
  // Scene 2 (River Rise): Camera rises over river, view before cut (Frames 150 - 180)
  // =========================================================================
  const BRIDGE_SECTION_START_FRAME   = 112; // Start of bridge section overlay
  const ONTIME_IN_START_FRAME        = 114; // "ON TIME" begins slide & fade in
  const ONTIME_IN_END_FRAME          = 124; // "ON TIME" fully in position
  const DAILYDUTY_IN_START_FRAME     = 120; // "DAILY DUTY" begins slide & fade in
  const DAILYDUTY_IN_END_FRAME       = 130; // "DAILY DUTY" fully in position
  const BRIDGE_DRIFT_END_FRAME       = 142; // Drift hold ends
  const BRIDGE_TEXT1_OUT_START_FRAME = 142; // TEXT 1 begins fade out
  const BRIDGE_TEXT1_OUT_END_FRAME   = 150; // TEXT 1 fully gone

  const BRIDGE_TEXT2_IN_START_FRAME  = 150; // TEXT 2 begins rising & fading in + countup
  const BRIDGE_TEXT2_IN_END_FRAME    = 160; // Reaches exactly 25 by frame 160 and holds
  const BRIDGE_TEXT2_HOLD_END_FRAME  = 172; // TEXT 2 hold ends
  const BRIDGE_TEXT2_OUT_START_FRAME = 172; // TEXT 2 begins fade out
  const BRIDGE_TEXT2_OUT_END_FRAME   = 180; // TEXT 2 fully gone before frame 182 cut

  // Convert bridge frame numbers to 0.0 - 1.0 progress thresholds
  const BRIDGE_SECTION_START   = BRIDGE_SECTION_START_FRAME / 299;
  const ONTIME_IN_START        = ONTIME_IN_START_FRAME / 299;
  const ONTIME_IN_END          = ONTIME_IN_END_FRAME / 299;
  const DAILYDUTY_IN_START     = DAILYDUTY_IN_START_FRAME / 299;
  const DAILYDUTY_IN_END       = DAILYDUTY_IN_END_FRAME / 299;
  const BRIDGE_DRIFT_END       = BRIDGE_DRIFT_END_FRAME / 299;
  const BRIDGE_TEXT1_OUT_START = BRIDGE_TEXT1_OUT_START_FRAME / 299;
  const BRIDGE_TEXT1_OUT_END   = BRIDGE_TEXT1_OUT_END_FRAME / 299;

  const BRIDGE_TEXT2_IN_START  = BRIDGE_TEXT2_IN_START_FRAME / 299;
  const BRIDGE_TEXT2_IN_END    = BRIDGE_TEXT2_IN_END_FRAME / 299;
  const BRIDGE_TEXT2_HOLD_END  = BRIDGE_TEXT2_HOLD_END_FRAME / 299;
  const BRIDGE_TEXT2_OUT_START = BRIDGE_TEXT2_OUT_START_FRAME / 299;
  const BRIDGE_TEXT2_OUT_END   = BRIDGE_TEXT2_OUT_END_FRAME / 299;

  // =========================================================================
  // SECTION 3: MECHERI SCENE TIMING CONSTANTS (Frames 190 to 256)
  // Scene: Rear view following truck, green "Mecheri / Salem" sign at top-left
  // =========================================================================
  const MECHERI_START_FRAME          = 190; // Section begins: block fades & slides in
  const MECHERI_BLOCK_IN_END_FRAME   = 200; // Block fully in place (~frame 200)
  const MECHERI_STATUS_SWAP_FRAME    = 226; // Status swaps from "ON THE WAY" to "REACHES MECHERI"
  const MECHERI_CLOCK_END_FRAME      = 232; // Clock reaches exactly "9:30 AM" and locks
  const MECHERI_GOODS_IN_START_FRAME = 240; // "ALL GOODS HANDED OVER" starts fade & slide up
  const MECHERI_GOODS_IN_END_FRAME   = 248; // "ALL GOODS HANDED OVER" fully in place
  const MECHERI_FADE_OUT_START_FRAME = 250; // Entire section begins fade out
  const MECHERI_FADE_OUT_END_FRAME   = 256; // Fully gone by frame 256 before crossfade at 258

  // Convert Mecheri frame numbers to 0.0 - 1.0 progress thresholds
  const MECHERI_START          = MECHERI_START_FRAME / 299;
  const MECHERI_BLOCK_IN_END   = MECHERI_BLOCK_IN_END_FRAME / 299;
  const MECHERI_STATUS_SWAP    = MECHERI_STATUS_SWAP_FRAME / 299;
  const MECHERI_CLOCK_END      = MECHERI_CLOCK_END_FRAME / 299;
  const MECHERI_GOODS_IN_START = MECHERI_GOODS_IN_START_FRAME / 299;
  const MECHERI_GOODS_IN_END   = MECHERI_GOODS_IN_END_FRAME / 299;
  const MECHERI_FADE_OUT_START = MECHERI_FADE_OUT_START_FRAME / 299;
  const MECHERI_FADE_OUT_END   = MECHERI_FADE_OUT_END_FRAME / 299;

  // =========================================================================
  // SECTION 4: OUR SERVICES & CONTACT TIMING CONSTANTS (Frames 258 to 299)
  // Scene: Yellow truck and passenger auto side-by-side
  // =========================================================================
  const SERVICES_WINDOW_START_FRAME   = 258; // Sunrise window activates
  const SERVICES_SUNRISE_START_FRAME  = 260; // Title begins climbing from behind vehicles
  const SERVICES_TITLE_FADE_END_FRAME = 274; // Title reaches full opacity (first half of climb)
  const SERVICES_SUNRISE_END_FRAME    = 288; // Title reaches final position (12-40% height) & scale 1.0
  const SERVICES_CARDS_START_FRAME    = 275; // Service cards & contact CTA begin sliding/fading in
  const SERVICES_CARDS_END_FRAME      = 292; // Cards fully in place

  // Convert Services frame numbers to 0.0 - 1.0 progress thresholds
  const SERVICES_WINDOW_START   = SERVICES_WINDOW_START_FRAME / 299;
  const SERVICES_SUNRISE_START  = SERVICES_SUNRISE_START_FRAME / 299;
  const SERVICES_TITLE_FADE_END = SERVICES_TITLE_FADE_END_FRAME / 299;
  const SERVICES_SUNRISE_END    = SERVICES_SUNRISE_END_FRAME / 299;
  const SERVICES_CARDS_START    = SERVICES_CARDS_START_FRAME / 299;
  const SERVICES_CARDS_END      = SERVICES_CARDS_END_FRAME / 299;

  // =========================================================================
  // Canvas & Frame Sequence Configuration
  // =========================================================================
  const FRAME_COUNT = 300;
  const IMAGE_DIR = "images/final-ezgif-split";
  // On mobile use LERP 0.16 for snappy direct tracking; desktop stays exactly 0.085
  const LERP_FACTOR = isMobile ? 0.16 : 0.085;

  const canvas = document.getElementById("sequence-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });

  // Overlay Elements
  const heroOverlay = document.getElementById("hero-overlay");
  const heroTitle = document.getElementById("hero-title");
  const heroSunGlow = document.getElementById("hero-sun-glow");
  const heroBottomRight = document.getElementById("hero-bottom-right");
  const heroScrim = document.getElementById("hero-bottom-right-scrim");
  const heroTagline = document.getElementById("hero-tagline-container");
  const scrollHint = document.getElementById("scroll-hint");

  // Section 2 Bridge Overlay Elements
  const bridgeOverlay   = document.getElementById("bridge-overlay");
  const bridgeOntime    = document.getElementById("bridge-ontime-block");
  const bridgeDailyduty = document.getElementById("bridge-dailyduty-block");
  const bridgeScrim     = document.getElementById("bridge-scrim");
  const bridgeExpBlock  = document.getElementById("bridge-experience-block");
  const bridgeExpNumber = document.getElementById("bridge-exp-number");

  // Section 3 Mecheri Overlay Elements
  const mecheriOverlay   = document.getElementById("mecheri-overlay");
  const mecheriScrim     = document.getElementById("mecheri-scrim");
  const mecheriBlock     = document.getElementById("mecheri-block");
  const mecheriStatus    = document.getElementById("mecheri-status");
  const mecheriTime      = document.getElementById("mecheri-time");
  const mecheriGoodsRow  = document.getElementById("mecheri-goods-row");

  // Section 4 Services & Contact Overlay Elements
  const servicesSunriseWindow = document.getElementById("services-sunrise-window");
  const servicesSunGlow       = document.getElementById("services-sun-glow");
  const servicesTitleWrap     = document.getElementById("services-title-wrap");
  const servicesTitle         = document.getElementById("services-title");
  const servicesBottomOverlay = document.getElementById("services-bottom-overlay");

  const images = new Array(FRAME_COUNT);
  const loaded = new Array(FRAME_COUNT).fill(false);

  let targetProgress = 0;
  let currentProgress = 0;
  let lastDrawnIndex = -1;
  let isRunning = false;

  // =========================================================================
  // MOBILE VIRTUAL CAMERA (Frames 215 to 300 on Mobile)
  // Seamlessly transitions from 9:16 center-crop (frame 214) to wide view (215+)
  // =========================================================================
  function smoothstep(min, max, value) {
    const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
    return x * x * (3 - 2 * x);
  }

  function getMobileCameraParams(frameNum, cw, ch, sw, sh) {
    const coverW = Math.min((cw / ch) * (sh / sw), 1.0);

    let w = coverW;
    let cx = 0.50;
    let vy = 0.50;

    if (frameNum <= 215) {
      w = coverW;
      cx = 0.50;
      vy = 0.50;
    } else if (frameNum <= 232) {
      const t = smoothstep(215, 232, frameNum);
      w = coverW + (0.80 - coverW) * t;
      cx = 0.50 + (0.45 - 0.50) * t;
      vy = 0.50 + (0.40 - 0.50) * t;
    } else if (frameNum <= 252) {
      w = 0.80;
      cx = 0.45;
      vy = 0.40;
    } else if (frameNum <= 262) {
      const t = smoothstep(252, 262, frameNum);
      w = 0.80 + (0.95 - 0.80) * t;
      cx = 0.45 + (0.50 - 0.45) * t;
      vy = 0.40 + (0.36 - 0.40) * t;
    } else {
      w = 0.95;
      cx = 0.50;
      vy = 0.36;
    }

    return { w, cx, vy, coverW };
  }

  function updateMobileSunriseCut() {
    if (!isMobile) return;
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    // Source frame 16:9 (1280x720). In final scene w = 0.95, vy = 0.36
    const pictureHeight = (cw * 720) / (0.95 * 1280);
    const pictureTop = 0.36 * ch - pictureHeight * 0.5;
    const cutPx = Math.round(pictureTop + 0.47 * pictureHeight);
    document.documentElement.style.setProperty("--sunrise-cut", `${cutPx}px`);
  }

  // On mobile, read track height and window size once on load and on real resize
  let cachedMaxScroll = 0;

  function updateCachedScrollDimensions() {
    const scrollTrack = document.getElementById("scroll-track");
    const trackHeight = scrollTrack ? scrollTrack.offsetHeight : 0;
    const winHeight = window.innerHeight;
    cachedMaxScroll = Math.max(trackHeight - winHeight, 0);
  }

  function getFramePath(index) {
    const num = String(index + 1).padStart(3, "0");
    if (isMobile) {
      if (index >= 214) {
        return `images/mobile-wide/frame-${num}.webp`;
      }
      return `images/mobile/frame-${num}.webp`;
    }
    return `${IMAGE_DIR}/ezgif-frame-${num}.jpg`;
  }

  // Calculate progress strictly from #scroll-track height so future sections won't distort it
  function getScrollProgress() {
    let maxScroll;
    if (isMobile) {
      if (cachedMaxScroll <= 0) {
        updateCachedScrollDimensions();
      }
      maxScroll = cachedMaxScroll;
    } else {
      const scrollTrack = document.getElementById("scroll-track");
      const trackHeight = scrollTrack ? scrollTrack.offsetHeight : 0;
      maxScroll = trackHeight - window.innerHeight;
    }

    if (maxScroll <= 0) return 0;
    const scrollY =
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    return Math.min(Math.max(scrollY / maxScroll, 0), 1);
  }

  function applySmoothing() {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
  }

  function resizeCanvas() {
    // On mobile cap DPR at 1.5; desktop stays as now (min(dpr, 2))
    const maxDpr = isMobile ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    applySmoothing();

    if (lastDrawnIndex >= 0) {
      drawFrame(lastDrawnIndex, true);
    }
  }

  // Mobile resize handler: ignores address bar show/hide (height-only changes), debounces 150ms
  let lastWindowWidth = window.innerWidth;
  let lastOrientation = window.screen && window.screen.orientation ? window.screen.orientation.type : window.orientation;
  let resizeDebounceTimer = null;

  function onWindowResize() {
    if (isMobile) {
      const currentWidth = window.innerWidth;
      const currentOrientation = window.screen && window.screen.orientation ? window.screen.orientation.type : window.orientation;

      // Ignore height-only change caused by mobile browser address bar showing / hiding
      if (currentWidth === lastWindowWidth && currentOrientation === lastOrientation) {
        return;
      }

      lastWindowWidth = currentWidth;
      lastOrientation = currentOrientation;

      clearTimeout(resizeDebounceTimer);
      resizeDebounceTimer = setTimeout(() => {
        updateCachedScrollDimensions();
        updateMobileSunriseCut();
        resizeCanvas();
      }, 150);
    } else {
      resizeCanvas();
    }
  }

  // Memory management on mobile: keep first 30 frames always + window of 40 frames around current frame
  function cleanupMobileMemory(currentIndex) {
    if (!isMobile) return;
    const keepWindow = 40;
    for (let i = 30; i < FRAME_COUNT; i++) {
      if (Math.abs(i - currentIndex) > keepWindow) {
        if (images[i]) {
          images[i].src = "";
          images[i] = null;
          loaded[i] = false;
        }
      }
    }
  }

  function getLoadedImage(index) {
    if (loaded[index] && images[index]) return images[index];

    // Nearest-neighbor fallback for zero-flicker scrubbing
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      const prev = index - offset;
      if (prev >= 0 && loaded[prev] && images[prev]) return images[prev];

      const next = index + offset;
      if (next < FRAME_COUNT && loaded[next] && images[next]) return images[next];
    }
    return null;
  }

  function drawFrame(index, force = false) {
    if (!force && index === lastDrawnIndex) return;

    const img = getLoadedImage(index);
    if (!img || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Mobile Virtual Camera for wide frames (215 to 300)
    if (isMobile && index >= 214) {
      const frameNum = index + 1;
      const { w, cx, vy, coverW } = getMobileCameraParams(frameNum, cw, ch, iw, ih);

      // 1. Cover background darkened with warm black tint
      const scaleBg = Math.max(cw / iw, ch / ih);
      const dwBg = iw * scaleBg;
      const dhBg = ih * scaleBg;
      const dxBg = (cw - dwBg) * 0.5;
      const dyBg = (ch - dhBg) * 0.5;
      ctx.drawImage(img, dxBg, dyBg, dwBg, dhBg);

      // Warm dark tint over letterbox area
      ctx.fillStyle = "rgba(10, 8, 4, 0.72)";
      ctx.fillRect(0, 0, cw, ch);

      // 2. Camera crop coordinates in source
      const sCropW = w * iw;
      const sCropH = ih;
      const sCenter = cx * iw;
      let sx = sCenter - sCropW * 0.5;
      sx = Math.max(0, Math.min(sx, iw - sCropW));
      const sy = 0;

      // 3. Destination coordinates on phone canvas
      const destW = cw;
      const destX = 0;
      const destH = cw / (w * (iw / ih));
      const destY = vy * ch - destH * 0.5;

      // Draw foreground camera picture
      ctx.drawImage(img, sx, sy, sCropW, sCropH, destX, destY, destW, destH);

      // 4. Soft fade / gradient alpha on top and bottom edges
      // Only introduce fade when w > coverW (smooth blend from 0 to 1)
      const blendDist = 0.80 - coverW;
      const blendFactor = blendDist > 0 ? Math.min(1.0, Math.max(0.0, (w - coverW) / blendDist)) : 1.0;

      if (blendFactor > 0.01 && destY > 0) {
        // Dark letterbox fill above and below picture
        ctx.fillStyle = "#0a0804";
        ctx.fillRect(0, 0, cw, Math.max(0, destY));
        if (destY + destH < ch) {
          ctx.fillRect(0, destY + destH, cw, ch - (destY + destH));
        }

        const fadeHeight = Math.min(32, destH * 0.12) * blendFactor;

        // Top gradient fade
        const topGrad = ctx.createLinearGradient(0, destY, 0, destY + fadeHeight);
        topGrad.addColorStop(0, "rgba(10, 8, 4, 1)");
        topGrad.addColorStop(1, "rgba(10, 8, 4, 0)");
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, destY, cw, fadeHeight);

        // Bottom gradient fade
        const botGrad = ctx.createLinearGradient(0, destY + destH - fadeHeight, 0, destY + destH);
        botGrad.addColorStop(0, "rgba(10, 8, 4, 0)");
        botGrad.addColorStop(1, "rgba(10, 8, 4, 1)");
        ctx.fillStyle = botGrad;
        ctx.fillRect(0, destY + destH - fadeHeight, cw, fadeHeight);
      }

      lastDrawnIndex = index;
      return;
    }

    // Default Cover-fit (Desktop & Mobile frames 0-213)
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawnIndex = index;
  }

  /**
   * Hero Overlay Animation:
   * - Progress < frame 45: Nothing visible.
   * - Frame 45 to 72: Title RISES LIKE A SUN (+70vh -> 0vh, scale 0.85 -> 1.0, glow strengthens).
   * - Frame 55 to 75: Mettur block on bottom-right slides up 30px & fades in with dark gradient scrim.
   * - Frame 60 to 80: Tagline follows 5 frames later.
   * - Frame 75/80 to 98: Constant hold (everything 100% visible while truck stands near pavilion).
   * - Frame 98 to 112: Smooth fade out (title sinks slightly) as truck drives away.
   * - After frame 112: Nothing visible (end of scroll / auto-truck scenes have no text).
   * - Fully reversible when scrolling up.
   */
  function updateHeroOverlay(progress) {
    if (!heroOverlay || !heroTitle || !heroSunGlow || !heroBottomRight || !heroScrim || !heroTagline) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Before frame 45 or after frame 112: Nothing from overlay is visible
    if (progress < TITLE_RISE_START || progress > FADE_OUT_END) {
      heroOverlay.style.visibility = "hidden";
      heroTitle.style.opacity = "0";
      heroTitle.style.transform = "translateY(70vh) scale(0.85) skewX(-8deg)";
      heroSunGlow.style.opacity = "0";
      heroTitle.style.setProperty("--sun-glow", "0");
      heroBottomRight.style.opacity = "0";
      heroBottomRight.style.transform = "translateY(30px)";
      heroScrim.style.opacity = "0";
      heroTagline.style.opacity = "0";
      heroTagline.style.transform = "translateY(15px)";
      return;
    }

    heroOverlay.style.visibility = "visible";

    // Reduced motion support: show static settled state without motion
    if (prefersReducedMotion) {
      if (progress >= TITLE_RISE_START && progress <= FADE_OUT_START) {
        heroTitle.style.opacity = "1";
        heroTitle.style.transform = "translateY(0vh) scale(1) skewX(-8deg)";
        heroSunGlow.style.opacity = "0.62";
        heroTitle.style.setProperty("--sun-glow", "1");
        heroBottomRight.style.opacity = "1";
        heroBottomRight.style.transform = "translateY(0px)";
        heroScrim.style.opacity = "0.85";
        heroTagline.style.opacity = "1";
        heroTagline.style.transform = "translateY(0px)";
      } else {
        const tFade = (progress - FADE_OUT_START) / (FADE_OUT_END - FADE_OUT_START);
        const opFade = Math.max(1 - tFade, 0);
        heroTitle.style.opacity = opFade.toFixed(3);
        heroSunGlow.style.opacity = (0.62 * opFade).toFixed(3);
        heroBottomRight.style.opacity = opFade.toFixed(3);
        heroScrim.style.opacity = (0.85 * opFade).toFixed(3);
        heroTagline.style.opacity = opFade.toFixed(3);
      }
      return;
    }

    // 2. Fade Out Phase: Frame 98 to 112 (everything fades out smoothly, title sinks slightly)
    if (progress >= FADE_OUT_START) {
      const tFade = (progress - FADE_OUT_START) / (FADE_OUT_END - FADE_OUT_START);
      const opFade = Math.max(1 - tFade, 0);
      const ySink = 25 * tFade; // Title sinks slightly while fading
      const yBlockOut = 15 * tFade;

      heroTitle.style.opacity = opFade.toFixed(3);
      heroTitle.style.transform = `translateY(${ySink.toFixed(2)}px) scale(1) skewX(-8deg)`;
      heroSunGlow.style.opacity = (0.62 * opFade).toFixed(3);
      heroSunGlow.style.transform = `translateY(${ySink.toFixed(2)}px)`;
      heroTitle.style.setProperty("--sun-glow", opFade.toFixed(3));

      heroBottomRight.style.opacity = opFade.toFixed(3);
      heroBottomRight.style.transform = `translateY(${yBlockOut.toFixed(2)}px)`;
      heroScrim.style.opacity = (0.85 * opFade).toFixed(3);

      heroTagline.style.opacity = opFade.toFixed(3);
      heroTagline.style.transform = `translateY(${yBlockOut.toFixed(2)}px)`;
      return;
    }

    // 3. Title Animation: RISES LIKE A SUN (Frame 45 to 72) & HOLD (Frame 72 to 98)
    if (progress <= TITLE_RISE_END) {
      const t = (progress - TITLE_RISE_START) / (TITLE_RISE_END - TITLE_RISE_START);
      // Smooth cubic ease-out
      const easeOut = 1 - Math.pow(1 - t, 3);

      const y = 70 * (1 - easeOut); // +70vh -> 0vh
      const scale = 0.85 + 0.15 * easeOut; // 0.85 -> 1.0
      const opacity = easeOut;
      const glow = easeOut; // yellow glow grows stronger as it rises

      heroTitle.style.opacity = opacity.toFixed(3);
      heroTitle.style.transform = `translateY(${y.toFixed(2)}vh) scale(${scale.toFixed(3)}) skewX(-8deg)`;
      heroSunGlow.style.opacity = (glow * 0.62).toFixed(3);
      heroSunGlow.style.transform = `translateY(${y.toFixed(2)}vh) scale(${scale.toFixed(3)})`;
      heroTitle.style.setProperty("--sun-glow", glow.toFixed(3));
    } else {
      // Hold top position until fade out
      heroTitle.style.opacity = "1";
      heroTitle.style.transform = "translateY(0vh) scale(1) skewX(-8deg)";
      heroSunGlow.style.opacity = "0.62";
      heroSunGlow.style.transform = "translateY(0vh) scale(1)";
      heroTitle.style.setProperty("--sun-glow", "1");
    }

    // 4. Bottom-Right Block: Fades in & slides up 30px (Frame 55 to 75) & HOLD (Frame 75 to 98)
    if (progress < BLOCK_IN_START) {
      heroBottomRight.style.opacity = "0";
      heroBottomRight.style.transform = "translateY(30px)";
      heroScrim.style.opacity = "0";
    } else if (progress <= BLOCK_IN_END) {
      const tBlock = (progress - BLOCK_IN_START) / (BLOCK_IN_END - BLOCK_IN_START);
      const easeBlock = 1 - Math.pow(1 - tBlock, 2.5);
      const yBlock = 30 * (1 - easeBlock);

      heroBottomRight.style.opacity = easeBlock.toFixed(3);
      heroBottomRight.style.transform = `translateY(${yBlock.toFixed(2)}px)`;
      heroScrim.style.opacity = (easeBlock * 0.85).toFixed(3);
    } else {
      heroBottomRight.style.opacity = "1";
      heroBottomRight.style.transform = "translateY(0px)";
      heroScrim.style.opacity = "0.85";
    }

    // 5. Tagline: Follows about 5 frames later (Frame 60 to 80) & HOLD (Frame 80 to 98)
    if (progress < TAGLINE_IN_START) {
      heroTagline.style.opacity = "0";
      heroTagline.style.transform = "translateY(15px)";
    } else if (progress <= TAGLINE_IN_END) {
      const tTag = (progress - TAGLINE_IN_START) / (TAGLINE_IN_END - TAGLINE_IN_START);
      const easeTag = 1 - Math.pow(1 - tTag, 2);
      const yTag = 15 * (1 - easeTag);

      heroTagline.style.opacity = easeTag.toFixed(3);
      heroTagline.style.transform = `translateY(${yTag.toFixed(2)}px)`;
    } else {
      heroTagline.style.opacity = "1";
      heroTagline.style.transform = "translateY(0px)";
    }
  }

  /**
   * Scroll Down Hint:
   * Visible at the opening clouds frames. Fades out smoothly by frame 15 (15/299)
   * and returns automatically if user scrolls back to top.
   */
  function updateScrollHint(progress) {
    if (!scrollHint) return;
    if (progress <= 0) {
      scrollHint.style.opacity = "1";
      scrollHint.style.visibility = "visible";
    } else if (progress < SCROLL_HINT_FADE) {
      const hintOp = Math.max(1 - (progress / SCROLL_HINT_FADE), 0);
      scrollHint.style.opacity = hintOp.toFixed(3);
      scrollHint.style.visibility = "visible";
    } else {
      scrollHint.style.opacity = "0";
      scrollHint.style.visibility = "hidden";
    }
  }

  /**
   * Section 2: Bridge Overlay Animation (Frames 112 to 180)
   * 
   * TEXT 1: Travels with truck (Frames 112 to 150)
   * - "ON TIME": Fades and slides in from right (~40px) at frames 114 to 124.
   * - "DAILY DUTY": Fades and slides in from right (~40px) at frames 120 to 130.
   * - Hold & Drift: During hold until frame 142, both drift slowly to LEFT by ~40px following truck.
   * - Fade out: Both fade out together at frames 142 to 150.
   * 
   * TEXT 2: Experience & Trust (Frames 150 to 180)
   * - "25" counting up from 0 to 25 while rising (~30px) & fading in at frames 150 to 162.
   * - Holds until frame 172.
   * - Fades out smoothly at frames 172 to 180.
   * 
   * All text fully gone before frame 182 cut.
   * Fully reversible when scrolling up.
   */
  // Base road perspective tilt transform for bridge truck labels
  const ROAD_TILT = "perspective(var(--road-perspective, 900px)) rotateX(var(--road-tilt-x, 28deg)) rotateZ(var(--road-tilt-z, -4deg)) translateY(-50%)";

  function updateBridgeOverlay(progress) {
    if (!bridgeOverlay || !bridgeOntime || !bridgeDailyduty || !bridgeScrim || !bridgeExpBlock || !bridgeExpNumber) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Before frame 112 or after frame 180: Entire bridge overlay is hidden
    if (progress < BRIDGE_SECTION_START || progress > BRIDGE_TEXT2_OUT_END) {
      bridgeOverlay.style.visibility = "hidden";
      bridgeOntime.style.opacity = "0";
      bridgeOntime.style.transform = `${ROAD_TILT} translateX(${isMobile ? 16 : 40}px)`;
      bridgeDailyduty.style.opacity = "0";
      bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(${isMobile ? 16 : 40}px)`;
      bridgeScrim.style.opacity = "0";
      bridgeExpBlock.style.opacity = "0";
      bridgeExpBlock.style.transform = "translateY(30px)";
      bridgeExpNumber.textContent = "0";
      return;
    }

    bridgeOverlay.style.visibility = "visible";

    // 2. Reduced motion support: simple fades without movement or number spinning
    if (prefersReducedMotion) {
      // TEXT 1:
      if (progress >= ONTIME_IN_START && progress <= BRIDGE_DRIFT_END) {
        bridgeOntime.style.opacity = "1";
        bridgeOntime.style.transform = `${ROAD_TILT} translateX(0px)`;
      } else if (progress > BRIDGE_DRIFT_END && progress <= BRIDGE_TEXT1_OUT_END) {
        const tOut = (progress - BRIDGE_DRIFT_END) / (BRIDGE_TEXT1_OUT_END - BRIDGE_DRIFT_END);
        bridgeOntime.style.opacity = Math.max(1 - tOut, 0).toFixed(3);
        bridgeOntime.style.transform = `${ROAD_TILT} translateX(0px)`;
      } else {
        bridgeOntime.style.opacity = "0";
        bridgeOntime.style.transform = `${ROAD_TILT} translateX(0px)`;
      }

      if (progress >= DAILYDUTY_IN_START && progress <= BRIDGE_DRIFT_END) {
        bridgeDailyduty.style.opacity = "1";
        bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(0px)`;
      } else if (progress > BRIDGE_DRIFT_END && progress <= BRIDGE_TEXT1_OUT_END) {
        const tOut = (progress - BRIDGE_DRIFT_END) / (BRIDGE_TEXT1_OUT_END - BRIDGE_DRIFT_END);
        bridgeDailyduty.style.opacity = Math.max(1 - tOut, 0).toFixed(3);
        bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(0px)`;
      } else {
        bridgeDailyduty.style.opacity = "0";
        bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(0px)`;
      }

      // TEXT 2:
      if (progress >= BRIDGE_TEXT2_IN_START && progress <= BRIDGE_TEXT2_HOLD_END) {
        bridgeExpBlock.style.opacity = "1";
        bridgeExpBlock.style.transform = "translateY(0px)";
        bridgeExpNumber.textContent = "25";
        bridgeScrim.style.opacity = "0.9";
      } else if (progress > BRIDGE_TEXT2_HOLD_END && progress <= BRIDGE_TEXT2_OUT_END) {
        const tOut = (progress - BRIDGE_TEXT2_HOLD_END) / (BRIDGE_TEXT2_OUT_END - BRIDGE_TEXT2_HOLD_END);
        const op = Math.max(1 - tOut, 0).toFixed(3);
        bridgeExpBlock.style.opacity = op;
        bridgeExpBlock.style.transform = "translateY(0px)";
        bridgeExpNumber.textContent = "25";
        bridgeScrim.style.opacity = (op * 0.9).toFixed(3);
      } else {
        bridgeExpBlock.style.opacity = "0";
        bridgeExpBlock.style.transform = "translateY(0px)";
        bridgeExpNumber.textContent = "25";
        bridgeScrim.style.opacity = "0";
      }
      return;
    }

    // 3. Normal animation:
    const slideDist = isMobile ? 16 : 40;
    const maxDrift  = isMobile ? 12 : 40;
    const outDrift  = isMobile ? 4  : 10;

    // --- TEXT 1: "ON TIME" (Frames 114 to 150) ---
    if (progress < ONTIME_IN_START) {
      bridgeOntime.style.opacity = "0";
      bridgeOntime.style.transform = `${ROAD_TILT} translateX(${slideDist}px)`;
    } else if (progress <= ONTIME_IN_END) {
      const t = (progress - ONTIME_IN_START) / (ONTIME_IN_END - ONTIME_IN_START);
      const ease = 1 - Math.pow(1 - t, 2.5);
      const slideX = slideDist * (1 - ease);
      bridgeOntime.style.opacity = ease.toFixed(3);
      bridgeOntime.style.transform = `${ROAD_TILT} translateX(${slideX.toFixed(2)}px)`;
    } else if (progress <= BRIDGE_DRIFT_END) {
      // Hold & drift slowly to the LEFT following the truck
      const tDrift = (progress - ONTIME_IN_END) / (BRIDGE_DRIFT_END - ONTIME_IN_END);
      const driftX = -maxDrift * tDrift;
      bridgeOntime.style.opacity = "1";
      bridgeOntime.style.transform = `${ROAD_TILT} translateX(${driftX.toFixed(2)}px)`;
    } else if (progress <= BRIDGE_TEXT1_OUT_END) {
      // Fade out together at frames 142 to 150
      const tOut = (progress - BRIDGE_TEXT1_OUT_START) / (BRIDGE_TEXT1_OUT_END - BRIDGE_TEXT1_OUT_START);
      const op = Math.max(1 - tOut, 0);
      const driftX = -maxDrift - (outDrift * tOut);
      bridgeOntime.style.opacity = op.toFixed(3);
      bridgeOntime.style.transform = `${ROAD_TILT} translateX(${driftX.toFixed(2)}px)`;
    } else {
      bridgeOntime.style.opacity = "0";
      bridgeOntime.style.transform = `${ROAD_TILT} translateX(${-(maxDrift + outDrift)}px)`;
    }

    // --- TEXT 1: "DAILY DUTY" (Frames 120 to 150) ---
    if (progress < DAILYDUTY_IN_START) {
      bridgeDailyduty.style.opacity = "0";
      bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(${slideDist}px)`;
    } else if (progress <= DAILYDUTY_IN_END) {
      const t = (progress - DAILYDUTY_IN_START) / (DAILYDUTY_IN_END - DAILYDUTY_IN_START);
      const ease = 1 - Math.pow(1 - t, 2.5);
      const slideX = slideDist * (1 - ease);
      bridgeDailyduty.style.opacity = ease.toFixed(3);
      bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(${slideX.toFixed(2)}px)`;
    } else if (progress <= BRIDGE_DRIFT_END) {
      // Hold & drift slowly to the LEFT following the truck
      const tDrift = (progress - DAILYDUTY_IN_END) / (BRIDGE_DRIFT_END - DAILYDUTY_IN_END);
      const driftX = -maxDrift * tDrift;
      bridgeDailyduty.style.opacity = "1";
      bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(${driftX.toFixed(2)}px)`;
    } else if (progress <= BRIDGE_TEXT1_OUT_END) {
      // Fade out together at frames 142 to 150
      const tOut = (progress - BRIDGE_TEXT1_OUT_START) / (BRIDGE_TEXT1_OUT_END - BRIDGE_TEXT1_OUT_START);
      const op = Math.max(1 - tOut, 0);
      const driftX = -maxDrift - (outDrift * tOut);
      bridgeDailyduty.style.opacity = op.toFixed(3);
      bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(${driftX.toFixed(2)}px)`;
    } else {
      bridgeDailyduty.style.opacity = "0";
      bridgeDailyduty.style.transform = `${ROAD_TILT} translateX(${-(maxDrift + outDrift)}px)`;
    }

    // --- TEXT 2: Experience & Trust (Frames 150 to 180) ---
    if (progress < BRIDGE_TEXT2_IN_START) {
      bridgeExpBlock.style.opacity = "0";
      bridgeExpBlock.style.transform = "translateY(30px)";
      bridgeExpNumber.textContent = "0";
      bridgeScrim.style.opacity = "0";
    } else if (progress <= BRIDGE_TEXT2_IN_END) {
      // Rises up ~30px while fading in & counting up from 0 to 25 (reaches exactly 25 by frame 160)
      const t = (progress - BRIDGE_TEXT2_IN_START) / (BRIDGE_TEXT2_IN_END - BRIDGE_TEXT2_IN_START);
      const ease = 1 - Math.pow(1 - t, 2.5);
      const riseY = 30 * (1 - ease);
      const count = Math.min(25, Math.max(0, Math.round(t * 25)));

      bridgeExpBlock.style.opacity = ease.toFixed(3);
      bridgeExpBlock.style.transform = `translateY(${riseY.toFixed(2)}px)`;
      bridgeExpNumber.textContent = String(count);
      bridgeScrim.style.opacity = (ease * 0.9).toFixed(3);
    } else if (progress <= BRIDGE_TEXT2_HOLD_END) {
      // Hold full, complete "25" from frame 160 until frame 172
      bridgeExpBlock.style.opacity = "1";
      bridgeExpBlock.style.transform = "translateY(0px)";
      bridgeExpNumber.textContent = "25";
      bridgeScrim.style.opacity = "0.9";
    } else if (progress <= BRIDGE_TEXT2_OUT_END) {
      // Fade out at frames 172 to 180 (number stays exactly 25)
      const tOut = (progress - BRIDGE_TEXT2_OUT_START) / (BRIDGE_TEXT2_OUT_END - BRIDGE_TEXT2_OUT_START);
      const op = Math.max(1 - tOut, 0);
      const sinkY = 15 * tOut;

      bridgeExpBlock.style.opacity = op.toFixed(3);
      bridgeExpBlock.style.transform = `translateY(-${sinkY.toFixed(2)}px)`;
      bridgeExpNumber.textContent = "25";
      bridgeScrim.style.opacity = (op * 0.9).toFixed(3);
    } else {
      // Fully gone before frame 182 cut
      bridgeExpBlock.style.opacity = "0";
      bridgeExpBlock.style.transform = "translateY(0px)";
      bridgeExpNumber.textContent = "25";
      bridgeScrim.style.opacity = "0";
    }
  }

  /**
   * Section 3: Mecheri Overlay Animation (Frames 190 to 256)
   * - Progress < frame 190 or > frame 256: Nothing visible.
   * - Frame 190 to 200: Block slides up ~30px & fades in with left scrim.
   * - Frame 190 to 232: Clock starts at 6:00 AM and counts minute-by-minute up to exactly 9:30 AM.
   * - Frame 232 onwards: Clock stays locked at 9:30 AM.
   * - Frame 190 to 225: Status label says "ON THE WAY".
   * - Frame 226 onwards: Status label switches to "REACHES MECHERI".
   * - Frame 240 to 248: "ALL GOODS HANDED OVER" slides up ~20px & fades in.
   * - Frame 248 to 250: Holds all elements fully visible.
   * - Frame 250 to 256: Everything fades out together cleanly before frame 258 crossfade.
   * - Fully reversible when scrolling back up.
   */
  function updateMecheriOverlay(progress) {
    if (!mecheriOverlay || !mecheriScrim || !mecheriBlock || !mecheriStatus || !mecheriTime || !mecheriGoodsRow) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Outside active frame range (before frame 190 or after frame 256): completely hidden
    if (progress < MECHERI_START || progress > MECHERI_FADE_OUT_END) {
      mecheriOverlay.style.visibility = "hidden";
      mecheriBlock.style.opacity = "0";
      mecheriBlock.style.transform = prefersReducedMotion ? "none" : "translateY(30px)";
      mecheriScrim.style.opacity = "0";
      mecheriGoodsRow.style.opacity = "0";
      mecheriGoodsRow.style.transform = prefersReducedMotion ? "none" : "translateY(20px)";
      mecheriTime.textContent = "6:00 AM";
      mecheriStatus.textContent = "ON THE WAY";
      return;
    }

    mecheriOverlay.style.visibility = "visible";

    // 2. Status text: "ON THE WAY" until frame 226, then "REACHES MECHERI"
    if (progress < MECHERI_STATUS_SWAP) {
      if (mecheriStatus.textContent !== "ON THE WAY") {
        mecheriStatus.textContent = "ON THE WAY";
      }
    } else {
      if (mecheriStatus.textContent !== "REACHES MECHERI") {
        mecheriStatus.textContent = "REACHES MECHERI";
      }
    }

    // 3. Clock time: 6:00 AM to 9:30 AM (span of 210 minutes from minute 360 to 570)
    if (progress <= MECHERI_START) {
      mecheriTime.textContent = "6:00 AM";
    } else if (progress >= MECHERI_CLOCK_END) {
      mecheriTime.textContent = "9:30 AM";
    } else {
      const tClock = (progress - MECHERI_START) / (MECHERI_CLOCK_END - MECHERI_START);
      const totalMinutes = 360 + Math.round(tClock * 210);
      const hours = Math.floor(totalMinutes / 60);
      const mins = totalMinutes % 60;
      const minsFormatted = mins < 10 ? "0" + mins : mins;
      mecheriTime.textContent = `${hours}:${minsFormatted} AM`;
    }

    // 4. Fade-out phase: Frame 250 to 256 (everything fades out together smoothly)
    if (progress >= MECHERI_FADE_OUT_START) {
      const tOut = (progress - MECHERI_FADE_OUT_START) / (MECHERI_FADE_OUT_END - MECHERI_FADE_OUT_START);
      const op = Math.max(1 - tOut, 0);

      mecheriBlock.style.opacity = op.toFixed(3);
      mecheriScrim.style.opacity = (op * 0.88).toFixed(3);
      if (!prefersReducedMotion) {
        const sinkY = 15 * tOut;
        mecheriBlock.style.transform = `translateY(-${sinkY.toFixed(2)}px)`;
      } else {
        mecheriBlock.style.transform = "none";
      }
      return;
    }

    // 5. Block Fade-in & Slide-up: Frame 190 to 200
    if (progress < MECHERI_BLOCK_IN_END) {
      const tIn = (progress - MECHERI_START) / (MECHERI_BLOCK_IN_END - MECHERI_START);
      const ease = 1 - Math.pow(1 - tIn, 2.5);

      mecheriBlock.style.opacity = ease.toFixed(3);
      mecheriScrim.style.opacity = (ease * 0.88).toFixed(3);
      if (!prefersReducedMotion) {
        const slideY = 30 * (1 - ease);
        mecheriBlock.style.transform = `translateY(${slideY.toFixed(2)}px)`;
      } else {
        mecheriBlock.style.transform = "none";
      }
    } else {
      // Fully visible and in position
      mecheriBlock.style.opacity = "1";
      mecheriScrim.style.opacity = "0.88";
      mecheriBlock.style.transform = prefersReducedMotion ? "none" : "translateY(0px)";
    }

    // 6. "ALL GOODS HANDED OVER" Row: Frame 240 to 248
    if (progress < MECHERI_GOODS_IN_START) {
      mecheriGoodsRow.style.opacity = "0";
      mecheriGoodsRow.style.transform = prefersReducedMotion ? "none" : "translateY(20px)";
    } else if (progress <= MECHERI_GOODS_IN_END) {
      const tGoods = (progress - MECHERI_GOODS_IN_START) / (MECHERI_GOODS_IN_END - MECHERI_GOODS_IN_START);
      const easeGoods = 1 - Math.pow(1 - tGoods, 2.5);

      mecheriGoodsRow.style.opacity = easeGoods.toFixed(3);
      if (!prefersReducedMotion) {
        const slideGoodsY = 20 * (1 - easeGoods);
        mecheriGoodsRow.style.transform = `translateY(${slideGoodsY.toFixed(2)}px)`;
      } else {
        mecheriGoodsRow.style.transform = "none";
      }
    } else {
      // Held fully visible until fade-out
      mecheriGoodsRow.style.opacity = "1";
      mecheriGoodsRow.style.transform = prefersReducedMotion ? "none" : "translateY(0px)";
    }
  }

  /**
   * Section 4: Our Services & Contact Overlay Animation (Frames 258 to 299)
   * - Before frame 258: Entire section hidden; title & sun glow below the window cut edge.
   * - Frames 260 to 288: "OUR SERVICES" rises like a sun from behind vehicles (roof cut at --sunrise-cut: 52vh).
   *   Climbs smoothly with ease-out (scale 0.85 -> 1.0; translateY down to 0vh; opacity 0 -> 1 over first half).
   * - Golden radial sun glow rises with the title, growing from small/faint to warm large glow.
   * - Frames 275 to 292: Two service cards and contact button slide up 25px & fade in.
   * - Frames 288 to 299: Held fully visible and interactive at end of scroll.
   * - Fully reversible when scrolling back up.
   */
  function updateServicesOverlay(progress) {
    if (!servicesSunriseWindow || !servicesSunGlow || !servicesTitleWrap || !servicesBottomOverlay) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Before frame 258: Everything hidden, title pushed below the window's bottom edge
    if (progress < SERVICES_WINDOW_START) {
      servicesSunriseWindow.style.visibility = "hidden";
      servicesTitleWrap.style.opacity = "0";
      servicesTitleWrap.style.transform = prefersReducedMotion
        ? "none"
        : "translateY(64vh) scale(0.85) skewX(-8deg)";
      servicesSunGlow.style.opacity = "0";
      servicesSunGlow.style.transform = prefersReducedMotion
        ? "none"
        : "translate(-50%, calc(64vh - 50%)) scale(0.5)";

      servicesBottomOverlay.style.visibility = "hidden";
      servicesBottomOverlay.style.opacity = "0";
      servicesBottomOverlay.style.transform = prefersReducedMotion
        ? "none"
        : "translateY(25px)";
      return;
    }

    servicesSunriseWindow.style.visibility = "visible";

    // 2. SUNRISE CLIMB (Frames 260 to 288)
    if (progress < SERVICES_SUNRISE_START) {
      // Frame 258 to 260: window active, title waiting below bottom cut line
      servicesTitleWrap.style.opacity = "0";
      servicesTitleWrap.style.transform = prefersReducedMotion
        ? "none"
        : "translateY(64vh) scale(0.85) skewX(-8deg)";
      servicesSunGlow.style.opacity = "0";
      servicesSunGlow.style.transform = prefersReducedMotion
        ? "none"
        : "translate(-50%, calc(64vh - 50%)) scale(0.5)";
    } else if (progress <= SERVICES_SUNRISE_END) {
      if (prefersReducedMotion) {
        servicesTitleWrap.style.opacity = "1";
        servicesTitleWrap.style.transform = "none";
        servicesSunGlow.style.opacity = "0.95";
        servicesSunGlow.style.transform = "translate(-50%, -50%) scale(1)";
      } else {
        const t = (progress - SERVICES_SUNRISE_START) / (SERVICES_SUNRISE_END - SERVICES_SUNRISE_START);
        const tEase = 1 - Math.pow(1 - t, 2.5);
        const yClimb = 64 * (1 - tEase);
        const scale = 0.85 + 0.15 * tEase;

        // Fades in from opacity 0 to 1 over first half of the climb (progress between 260 and 274)
        const tFade = Math.min(1, Math.max(0, (progress - SERVICES_SUNRISE_START) / (SERVICES_TITLE_FADE_END - SERVICES_SUNRISE_START)));

        servicesTitleWrap.style.opacity = tFade.toFixed(3);
        servicesTitleWrap.style.transform = `translateY(${yClimb.toFixed(2)}vh) scale(${scale.toFixed(3)}) skewX(-8deg)`;

        // Sun glow rises with title from faint/small to full warm glow
        const glowScale = 0.5 + 0.5 * tEase;
        const glowOpacity = 0.95 * tFade;
        servicesSunGlow.style.opacity = glowOpacity.toFixed(3);
        servicesSunGlow.style.transform = `translate(-50%, calc(${yClimb.toFixed(2)}vh - 50%)) scale(${glowScale.toFixed(3)})`;
      }
    } else {
      // Fully settled at top position (Frame 288 to 299)
      servicesTitleWrap.style.opacity = "1";
      servicesTitleWrap.style.transform = prefersReducedMotion ? "none" : "translateY(0vh) scale(1) skewX(-8deg)";
      servicesSunGlow.style.opacity = "0.95";
      servicesSunGlow.style.transform = "translate(-50%, -50%) scale(1)";
    }

    // 3. BOTTOM OVERLAY: Service Cards & Contact CTA (Frames 275 to 292)
    if (progress < SERVICES_CARDS_START) {
      servicesBottomOverlay.style.visibility = "hidden";
      servicesBottomOverlay.style.opacity = "0";
      servicesBottomOverlay.style.transform = prefersReducedMotion ? "none" : "translateY(25px)";
    } else if (progress <= SERVICES_CARDS_END) {
      servicesBottomOverlay.style.visibility = "visible";
      const tCards = (progress - SERVICES_CARDS_START) / (SERVICES_CARDS_END - SERVICES_CARDS_START);
      const easeCards = 1 - Math.pow(1 - tCards, 2.5);

      servicesBottomOverlay.style.opacity = easeCards.toFixed(3);
      if (!prefersReducedMotion) {
        const yCards = 25 * (1 - easeCards);
        servicesBottomOverlay.style.transform = `translateY(${yCards.toFixed(2)}px)`;
      } else {
        servicesBottomOverlay.style.transform = "none";
      }
    } else {
      // Fully visible & interactive at end of scroll
      servicesBottomOverlay.style.visibility = "visible";
      servicesBottomOverlay.style.opacity = "1";
      servicesBottomOverlay.style.transform = prefersReducedMotion ? "none" : "translateY(0px)";
    }
  }

  function onScroll() {
    targetProgress = getScrollProgress();
    if (!isRunning) {
      isRunning = true;
      requestAnimationFrame(tick);
    }
  }

  function tick() {
    const diff = targetProgress - currentProgress;

    if (Math.abs(diff) > 0.0001) {
      currentProgress += diff * LERP_FACTOR;
    } else {
      currentProgress = targetProgress;
    }

    // Direct, smooth 1:1 mapping across all 300 frames
    const frameIndex = Math.min(
      Math.max(Math.round(currentProgress * (FRAME_COUNT - 1)), 0),
      FRAME_COUNT - 1
    );

    drawFrame(frameIndex);

    // On mobile, release frames outside current window and prefetch nearby frames
    if (isMobile) {
      cleanupMobileMemory(frameIndex);
      const prefetchStart = Math.max(0, frameIndex - 12);
      const prefetchEnd = Math.min(FRAME_COUNT, frameIndex + 20);
      for (let p = prefetchStart; p < prefetchEnd; p++) {
        if (!images[p]) {
          preloadImage(p);
        }
      }
    }

    // Update text overlay and scroll hint animations driven strictly by progress
    updateHeroOverlay(currentProgress);
    updateScrollHint(currentProgress);
    updateBridgeOverlay(currentProgress);
    updateMecheriOverlay(currentProgress);
    updateServicesOverlay(currentProgress);

    if (Math.abs(targetProgress - currentProgress) > 0.0001) {
      requestAnimationFrame(tick);
    } else {
      isRunning = false;
    }
  }

  function preloadImage(index) {
    if (images[index]) return;

    const img = new Image();
    img.decoding = "async";
    img.src = getFramePath(index);

    // On mobile use img.decode() before drawing newly loaded frame
    if (isMobile && "decode" in img) {
      img.onload = () => {
        img.decode().then(() => {
          loaded[index] = true;
          if (
            Math.round(currentProgress * (FRAME_COUNT - 1)) === index &&
            lastDrawnIndex !== index
          ) {
            drawFrame(index, true);
          }
        }).catch(() => {
          loaded[index] = true;
          if (
            Math.round(currentProgress * (FRAME_COUNT - 1)) === index &&
            lastDrawnIndex !== index
          ) {
            drawFrame(index, true);
          }
        });
      };
    } else {
      img.onload = () => {
        loaded[index] = true;
        if (lastDrawnIndex === -1 && index === 0) {
          drawFrame(0, true);
        } else if (
          Math.round(currentProgress * (FRAME_COUNT - 1)) === index &&
          lastDrawnIndex !== index
        ) {
          drawFrame(index, true);
        }
      };
    }

    images[index] = img;
  }

  // Progressive preloader: prioritizes opening frames, keyframes, then fills remaining
  function startPreloading() {
    // 1. Immediately preload the opening 30 frames for instantaneous start
    const priorityCount = Math.min(30, FRAME_COUNT);
    for (let i = 0; i < priorityCount; i++) {
      preloadImage(i);
    }

    // On mobile, keep only opening 30 frames + initial 40 frames; others loaded dynamically
    if (isMobile) {
      for (let i = 30; i < Math.min(45, FRAME_COUNT); i++) {
        preloadImage(i);
      }
      return;
    }

    // 2. Preload hero sequence frames (45 to 115) and bridge sequence frames (112 to 182)
    for (let i = 45; i <= 115; i += 2) {
      preloadImage(i);
    }
    for (let i = 112; i <= 182; i += 2) {
      preloadImage(i);
    }
    // Section 3: Mecheri sequence frames (190 to 256)
    for (let i = 190; i <= 256; i += 2) {
      preloadImage(i);
    }
    // Section 4: Services sequence frames (258 to 299)
    for (let i = 258; i < FRAME_COUNT; i += 2) {
      preloadImage(i);
    }

    // 3. Preload keyframes evenly distributed across the entire sequence
    for (let i = priorityCount; i < FRAME_COUNT; i += 5) {
      preloadImage(i);
    }

    // 4. Fill in all remaining frames using idle callback / gentle batching
    let nextIndex = priorityCount;
    function loadRemainingBatch() {
      const batchLimit = Math.min(nextIndex + 10, FRAME_COUNT);
      for (; nextIndex < batchLimit; nextIndex++) {
        preloadImage(nextIndex);
      }
      if (nextIndex < FRAME_COUNT) {
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(loadRemainingBatch, { timeout: 200 });
        } else {
          setTimeout(loadRemainingBatch, 30);
        }
      }
    }

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadRemainingBatch, { timeout: 300 });
    } else {
      setTimeout(loadRemainingBatch, 50);
    }
  }

  function init() {
    if (isMobile) {
      updateCachedScrollDimensions();
      updateMobileSunriseCut();
    }
    resizeCanvas();
    window.addEventListener("resize", onWindowResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    // Initial draw & preloading
    preloadImage(0);
    startPreloading();

    // Trigger initial scroll position check
    targetProgress = getScrollProgress();
    currentProgress = targetProgress;
    const initialIndex = Math.round(currentProgress * (FRAME_COUNT - 1));
    drawFrame(initialIndex, true);
    updateHeroOverlay(currentProgress);
    updateScrollHint(currentProgress);
    updateBridgeOverlay(currentProgress);
    updateMecheriOverlay(currentProgress);
    updateServicesOverlay(currentProgress);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
