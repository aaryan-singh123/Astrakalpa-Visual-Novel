// =============================================================================
// ASTROKALP Ch.2 - TEEN PILLAR GATE : GAME ENGINE & CANVAS 2D RENDERER
// Zero external libraries - 100% Offline - Works with file://
// =============================================================================

(function () {
  "use strict";

  // Check and run self-test on load; show error banner if failed
  try {
    if (typeof runSelfTests === "function") {
      runSelfTests();
    }
  } catch (err) {
    console.error("CRITICAL ERROR: Self-tests failed!", err);
    const banner = document.getElementById("criticalErrorBanner");
    if (banner) {
      banner.style.display = "block";
      document.getElementById("criticalErrorMsg").textContent = err.message + "\n" + (err.stack || "");
    }
    return;
  }

  // URL Dev Shortcuts
  const urlParams = new URLSearchParams(window.location.search);
  const IS_DEV_SKIP = urlParams.get("devskip") === "1";
  const IS_DEV_TIMER = urlParams.get("devtimer") === "1";
  const EFFECTIVE_SKIP_SECONDS = IS_DEV_SKIP ? 5 : SKIP_UNLOCK_SECONDS;

  // Canvas Setup
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  let parallaxX = 0, parallaxY = 0;
  let targetParallaxX = 0, targetParallaxY = 0;

  // Procedural Environment Time & Noise Anchors
  const envStartTime = performance.now();

  // Visual Particle Systems
  const mistParticles = [];
  for (let i = 0; i < 40; i++) {
    mistParticles.push({
      x: Math.random() * 2000,
      y: Math.random() * 1000,
      r: Math.random() * 65 + 35,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.07 + 0.03
    });
  }

  const fireflies = [];
  for (let i = 0; i < 26; i++) {
    fireflies.push({
      x: Math.random() * 2000,
      y: Math.random() * 1000,
      r: Math.random() * 2.2 + 0.8,
      phase: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.25
    });
  }

  const sparkleParticles = [];

  function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  window.addEventListener("pointermove", (e) => {
    const halfW = W / 2;
    const halfH = H / 2;
    targetParallaxX = ((e.clientX - halfW) / halfW) * 14;
    targetParallaxY = ((e.clientY - halfH) / halfH) * 8;
  });

  // ===========================================================================
  // GAME CONTROLLER CLASS
  // ===========================================================================
  class GameSession {
    constructor() {
      this.hasStarted = false; // Rules screen appears first on load
      this.stageIndex = 0; // 0 to 4 (5 levels)
      this.state = [];
      this.moves = 0;
      this.won = false;
      this.selectedVessel = null;
      this.isLocked = false;

      // Visual levels for smooth liquid interpolation
      this.visualLevels = [0, 0, 0];
      this.vesselShakes = [0, 0, 0];
      this.vesselLifts = [0, 0, 0];

      // Active Pour Animation Controller
      this.pourAnim = null;

      // Great Gate Opening Cinematic Controller
      this.cinematic = null;

      // Per-Level Countdown Timer
      this.levelTimeRemaining = 0;
      this.levelTimerRunning = false;
      this.stageSecondsSpent = [0, 0, 0, 0, 0];
      this.stageStars = [0, 0, 0, 0, 0];
      this.stageMoves = [0, 0, 0, 0, 0];

      // Accumulated Active Play Time for Skip Button (persisted across restarts)
      this.accumulatedPlayTime = 0;
      this.loadSkipStorage();

      // Master clock ticker
      this.lastTickTime = performance.now();
      this.isDocumentHidden = document.hidden;

      this.initLevel(0);
      this.renderTimeLimitsTable();
      this.setupDOM();
      this.startMasterClock();
    }

    get stage() {
      return STAGES[this.stageIndex];
    }

    loadSkipStorage() {
      try {
        const saved = localStorage.getItem("astrokalp_ch2_skip");
        if (saved !== null) {
          const val = parseFloat(saved);
          if (!isNaN(val) && val >= 0) {
            this.accumulatedPlayTime = val;
          }
        }
      } catch (e) {
        console.warn("Storage unavailable:", e);
      }
    }

    saveSkipStorage() {
      try {
        localStorage.setItem("astrokalp_ch2_skip", String(this.accumulatedPlayTime));
      } catch (e) {
        console.warn("Storage unavailable:", e);
      }
    }

    clearSkipStorage() {
      try {
        localStorage.removeItem("astrokalp_ch2_skip");
      } catch (e) {}
    }

    initLevel(idx) {
      this.stageIndex = idx;
      const st = this.stage;
      this.state = st.start.slice();
      this.visualLevels = st.start.slice();
      this.moves = 0;
      this.won = false;
      this.selectedVessel = null;
      this.isLocked = false;
      this.vesselShakes = [0, 0, 0];
      this.vesselLifts = [0, 0, 0];
      this.pourAnim = null;
      this.cinematic = null;

      // Reset level timer from config (only active if game has started)
      this.levelTimeRemaining = IS_DEV_TIMER ? 12 : st.timeLimit;
      this.levelTimerRunning = this.hasStarted;

      this.updateHUD();
      this.updateTracker();
    }

    restartWholeRun() {
      // Time's Up action: reset entire run to Level 1, clear stats, but preserve skip accumulation
      this.stageMoves = [0, 0, 0, 0, 0];
      this.stageStars = [0, 0, 0, 0, 0];
      this.stageSecondsSpent = [0, 0, 0, 0, 0];
      this.initLevel(0);
    }

    startMasterClock() {
      setInterval(() => {
        const now = performance.now();
        const delta = Math.min(1.0, (now - this.lastTickTime) / 1000);
        this.lastTickTime = now;

        const isRulesOpen = document.getElementById("rulesModal").classList.contains("open");
        const isAnyModalOpen =
          isRulesOpen ||
          document.getElementById("levelClearModal").classList.contains("open") ||
          document.getElementById("timesUpModal").classList.contains("open") ||
          document.getElementById("skipConfirmModal").classList.contains("open") ||
          document.getElementById("finalModal").classList.contains("open");

        const isActiveGameplay =
          this.hasStarted &&
          !this.isDocumentHidden &&
          !isAnyModalOpen &&
          !this.won &&
          !this.cinematic;

        // 1. Accumulate Active Play Time for Skip ONLY during active gameplay
        if (isActiveGameplay) {
          this.accumulatedPlayTime += delta;
          this.saveSkipStorage();
        }
        this.updateSkipButtonUI();

        // 2. Decrement Level Countdown Timer (paused during rules, dialogs, and pours)
        if (isActiveGameplay && !this.pourAnim && this.levelTimerRunning) {
          this.levelTimeRemaining = Math.max(0, this.levelTimeRemaining - delta);
          this.stageSecondsSpent[this.stageIndex] += delta;
          this.updateLevelTimerUI();

          if (this.levelTimeRemaining <= 0) {
            this.handleTimesUp();
          }
        }
      }, 250);
    }

    updateLevelTimerUI() {
      const el = document.getElementById("hudTimerVal");
      if (!el) return;

      const totalSecs = Math.ceil(this.levelTimeRemaining);
      const mins = Math.floor(totalSecs / 60);
      const secs = totalSecs % 60;
      el.textContent = `⏱️ ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

      const initialTime = IS_DEV_TIMER ? 12 : this.stage.timeLimit;
      el.classList.remove("timer-amber", "timer-red");

      if (totalSecs <= 15) {
        el.classList.add("timer-red");
      } else if (totalSecs <= initialTime * 0.25) {
        el.classList.add("timer-amber");
      }
    }

    updateSkipButtonUI() {
      const btn = document.getElementById("skipBtn");
      if (!btn) return;

      const remainingSkipSeconds = Math.max(0, EFFECTIVE_SKIP_SECONDS - this.accumulatedPlayTime);

      if (remainingSkipSeconds <= 0) {
        btn.disabled = false;
        btn.classList.add("unlocked");
        btn.textContent = "Skip Game";
        btn.title = "Skip to Chapter 3";
      } else {
        btn.disabled = true;
        btn.classList.remove("unlocked");
        const mins = Math.floor(remainingSkipSeconds / 60);
        const secs = Math.ceil(remainingSkipSeconds % 60);
        btn.textContent = `Skip in ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
        btn.title = "Skip unlocks after 15 minutes of play";
      }
    }

    handleTimesUp() {
      this.levelTimerRunning = false;
      this.isLocked = true;
      document.getElementById("timesUpModal").classList.add("open");
    }

    updateHUD() {
      document.getElementById("hudStageName").textContent = `Lock ${this.stage.id}: ${this.stage.name}`;
      document.getElementById("hudMovesVal").textContent = this.moves;

      // Update Target Plaque Chips
      const chipsContainer = document.getElementById("targetChips");
      chipsContainer.innerHTML = "";
      let allMatch = true;

      this.stage.caps.forEach((cap, i) => {
        const chip = document.createElement("div");
        chip.className = "target-chip";
        const matched = this.state[i] === this.stage.target[i];
        if (matched) {
          chip.classList.add("matched");
        } else {
          allMatch = false;
        }
        chip.innerHTML = `<span><strong>${cap}L</strong> : ${this.stage.target[i]}</span><span class="chip-check">✓</span>`;
        chipsContainer.appendChild(chip);
      });

      const plaque = document.querySelector(".target-tablet-banner");
      if (plaque) {
        if (allMatch) {
          plaque.classList.add("all-matched");
        } else {
          plaque.classList.remove("all-matched");
        }
      }

      this.updateLevelTimerUI();
    }

    updateTracker() {
      for (let i = 1; i <= 5; i++) {
        const node = document.getElementById(`lockNode-${i}`);
        if (!node) continue;
        node.classList.remove("active", "solved");

        const stageData = STAGES[i - 1];
        const isSolved = this.stageStars[i - 1] > 0;

        if (isSolved) {
          node.classList.add("solved");
          node.innerHTML = `<span>✓ Lock ${i}: ${stageData.name}</span>`;
        } else if (i === this.stage.id) {
          node.classList.add("active");
          node.innerHTML = `<span>🔑 Lock ${i}: ${stageData.name}</span>`;
        } else {
          node.innerHTML = `<span>🔒 Lock ${i}: ${stageData.name}</span>`;
        }
      }
    }

    showToast(msg, dur = 2200) {
      const box = document.getElementById("toastBox");
      box.textContent = msg;
      box.classList.add("show");
      if (this._toastTimer) clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => {
        box.classList.remove("show");
      }, dur);
    }

    handleVesselTap(idx) {
      if (!this.hasStarted || this.isLocked || this.won) return;
      if (document.getElementById("rulesModal").classList.contains("open")) return;

      // 1. None selected -> select this vessel as source
      if (this.selectedVessel === null) {
        if (this.state[idx] === 0) {
          this.vesselShakes[idx] = 0.35;
          this.showToast("This vessel is empty");
          return;
        }
        this.selectedVessel = idx;
        return;
      }

      // 2. Same selected -> deselect
      if (this.selectedVessel === idx) {
        this.selectedVessel = null;
        return;
      }

      // 3. Another selected -> attempt pour
      const from = this.selectedVessel;
      const to = idx;

      if (this.state[to] === this.stage.caps[to]) {
        this.vesselShakes[to] = 0.35;
        this.showToast("This vessel is full");
        this.selectedVessel = null;
        return;
      }

      const next = pour(this.state, this.stage.caps, from, to);
      if (!next) {
        this.selectedVessel = null;
        return;
      }

      // VALID POUR: Update logical state ATOMICALLY first
      const prevLevels = this.state.slice();
      this.state = next;
      this.moves++;
      this.isLocked = true;
      this.selectedVessel = null;

      // Calculate pour duration (1.0 to 1.6s scaled by amount transferred)
      const amount = Math.abs(next[from] - prevLevels[from]);
      const animDur = Math.max(1.0, Math.min(1.6, 1.0 + amount * 0.05));

      this.pourAnim = {
        from,
        to,
        startLevels: prevLevels,
        targetLevels: next,
        startTime: performance.now(),
        duration: animDur * 1000
      };

      this.updateHUD();
    }

    onPourAnimationComplete() {
      this.isLocked = false;
      this.pourAnim = null;
      // Lock visual levels to exact logical levels
      this.visualLevels = this.state.slice();

      // Check Win Condition (level-aware validation)
      if (isWin(this.state, this.stage.target, this.stage.id)) {
        this.handleWin();
      }
    }

    handleWin() {
      this.won = true;
      this.levelTimerRunning = false;

      const earnedStars = stars(this.moves, this.stage.optimal);
      this.stageStars[this.stageIndex] = earnedStars;
      this.stageMoves[this.stageIndex] = this.moves;

      this.updateTracker();
      this.updateHUD();

      if (this.stageIndex < 4) {
        // Locks 1 to 4: Show Level Clear modal
        setTimeout(() => {
          this.showLevelClearModal(earnedStars);
        }, 500);
      } else {
        // Lock 5 (Final): Great Gate opening cinematic (~5 seconds)
        this.startGateOpeningCinematic();
      }
    }

    showLevelClearModal(earnedStars) {
      document.getElementById("clearStageTitle").textContent = `Lock ${this.stage.id}: ${this.stage.name} Unlocked!`;
      document.getElementById("clearMovesVal").textContent = this.moves;
      document.getElementById("clearOptimalVal").textContent = this.stage.optimal;

      for (let i = 1; i <= 3; i++) {
        const s = document.getElementById(`cStar${i}`);
        s.classList.toggle("lit", i <= earnedStars);
      }

      document.getElementById("levelClearModal").classList.add("open");
    }

    startGateOpeningCinematic() {
      this.isLocked = true;
      this.cinematic = {
        startTime: performance.now(),
        duration: 5000,
        doorOpen: 0
      };

      setTimeout(() => {
        this.showFinalModal();
      }, 5000);
    }

    showFinalModal() {
      if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp2-g1');
      const totalStars = this.stageStars.reduce((a, b) => a + b, 0);
      const totalMoves = this.stageMoves.reduce((a, b) => a + b, 0);
      const totalSeconds = Math.round(this.stageSecondsSpent.reduce((a, b) => a + b, 0));

      document.getElementById("finalStarsVal").textContent = `${totalStars} / 15 ★`;
      document.getElementById("finalMovesVal").textContent = totalMoves;

      const mins = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;
      document.getElementById("finalTimeVal").textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

      const overallStars = totalStars >= 13 ? 3 : totalStars >= 8 ? 2 : 1;
      for (let i = 1; i <= 3; i++) {
        const s = document.getElementById(`fStar${i}`);
        s.classList.toggle("lit", i <= overallStars);
      }

      const ratingDesc = overallStars === 3
        ? "★★★ Master of Jal Astra (Flawless Balance)"
        : overallStars === 2
        ? "★★ Guardian of the Peeth (Great Understanding)"
        : "★ Persevering Seeker (Patience & Grit)";
      document.getElementById("finalRatingDesc").textContent = ratingDesc;

      document.getElementById("finalModal").classList.add("open");
    }

    resetCurrentLevel() {
      if (this.isLocked) return;
      const st = this.stage;
      this.state = st.start.slice();
      this.visualLevels = st.start.slice();
      this.moves = 0;
      this.selectedVessel = null;
      this.vesselShakes = [0, 0, 0];
      this.vesselLifts = [0, 0, 0];
      this.pourAnim = null;

      // Note: Reset does NOT reset the level timer!
      this.updateHUD();
      this.showToast("Level Reset");
    }

    renderTimeLimitsTable() {
      const container = document.getElementById("rulesTimeLimitsTable");
      if (!container || typeof STAGES === "undefined") return;
      container.innerHTML = STAGES.map((st) => {
        const mins = Math.floor(st.timeLimit / 60);
        const secs = String(st.timeLimit % 60).padStart(2, "0");
        return `<div class="time-limit-chip"><span class="tl-lock">Lock ${st.id}: ${st.name}</span><span class="tl-sep">-</span><span class="tl-time">${mins}:${secs}</span></div>`;
      }).join("");
    }

    openRulesModal() {
      this.levelTimerRunning = false;
      document.getElementById("rulesModal").classList.add("open");
      const btn = document.getElementById("startGameBtn");
      btn.textContent = "Resume";
      document.getElementById("rulesCloseX").style.display = "flex";
      btn.focus();
    }

    closeRulesModal() {
      document.getElementById("rulesModal").classList.remove("open");
      if (!this.hasStarted) {
        this.hasStarted = true;
        document.getElementById("rulesCloseX").style.display = "flex";
        document.getElementById("startGameBtn").textContent = "Resume";
      }
      this.levelTimerRunning = true;
    }

    setupDOM() {
      // 1. HUD Button Listeners
      document.getElementById("resetBtn").addEventListener("click", () => this.resetCurrentLevel());
      document.getElementById("rulesBtn").addEventListener("click", () => {
        this.openRulesModal();
      });

      // 2. Rules Modal Initial State
      document.getElementById("rulesModal").classList.add("open");
      const startGameBtn = document.getElementById("startGameBtn");
      startGameBtn.textContent = "Begin";
      document.getElementById("rulesCloseX").style.display = "none";
      setTimeout(() => startGameBtn.focus(), 80);

      document.getElementById("rulesCloseX").addEventListener("click", () => {
        this.closeRulesModal();
      });
      startGameBtn.addEventListener("click", () => {
        this.closeRulesModal();
      });

      // 3. Skip Button & Skip Confirm Modal
      const skipBtn = document.getElementById("skipBtn");
      const skipModal = document.getElementById("skipConfirmModal");
      const confirmSkipBtn = document.getElementById("confirmSkipBtn");
      const cancelSkipBtn = document.getElementById("cancelSkipBtn");

      skipBtn.addEventListener("click", () => {
        const remainingSkipSeconds = Math.max(0, EFFECTIVE_SKIP_SECONDS - this.accumulatedPlayTime);
        if (remainingSkipSeconds > 0) {
          this.showToast("Skip unlocks after 15 minutes of play");
        } else {
          skipModal.classList.add("open");
        }
      });

      cancelSkipBtn.addEventListener("click", () => {
        skipModal.classList.remove("open");
      });

      confirmSkipBtn.addEventListener("click", () => {
        if (this._skipConfirming || this.won) return;
        this._skipConfirming = true;
        skipModal.classList.remove("open");
        this.won = true;
        this.levelTimerRunning = false;
        this.isLocked = true;
        if (typeof window.markGameSkipped === 'function') window.markGameSkipped('chp2-g1');

        const totalMoves = this.stageMoves.reduce((a, b) => a + b, 0);
        const totalSeconds = Math.round(this.stageSecondsSpent.reduce((a, b) => a + b, 0));

        const payload = {
          type: "ASTROKALP_STAGE_CLEAR",
          chapter: 2,
          stars: 0,
          moves: totalMoves,
          seconds: totalSeconds,
          skipped: true
        };

        try {
          if (window.parent) {
            window.parent.postMessage(payload, "*");
            window.parent.postMessage({ ...payload, type: "ASTROKALP_CH2_COMPLETE" }, "*");
          }
        } catch (e) {}

        try {
          const ev1 = new CustomEvent("astrokalp_stage_clear", { detail: payload });
          const ev2 = new CustomEvent("astrokalp:ch2complete", { detail: payload });
          window.dispatchEvent(ev1);
          window.dispatchEvent(ev2);
          window.parent?.dispatchEvent?.(ev1);
          window.parent?.dispatchEvent?.(ev2);
        } catch (e) {}

        this.showFinalModal();
      });

      // 4. Time's Up Modal
      document.getElementById("restartFromL1Btn").addEventListener("click", () => {
        document.getElementById("timesUpModal").classList.remove("open");
        this.restartWholeRun();
      });

      // 5. Level Clear Modal: Next Lock
      document.getElementById("nextStageBtn").addEventListener("click", () => {
        document.getElementById("levelClearModal").classList.remove("open");
        if (this.stageIndex < 4) {
          this.initLevel(this.stageIndex + 1);
        }
      });

      // 6. Final Modal: Continue & Play Again
      document.getElementById("continueBtn").addEventListener("click", () => {
        const totalStars = this.stageStars.reduce((a, b) => a + b, 0);
        const totalMoves = this.stageMoves.reduce((a, b) => a + b, 0);
        const totalSeconds = Math.round(this.stageSecondsSpent.reduce((a, b) => a + b, 0));

        const payload = {
          type: "ASTROKALP_STAGE_CLEAR",
          chapter: 2,
          stars: totalStars,
          moves: totalMoves,
          seconds: totalSeconds,
          skipped: false
        };

        try {
          if (window.parent) {
            window.parent.postMessage(payload, "*");
            window.parent.postMessage({ ...payload, type: "ASTROKALP_CH2_COMPLETE" }, "*");
          }
        } catch (e) {}

        try {
          const ev1 = new CustomEvent("astrokalp_stage_clear", { detail: payload });
          const ev2 = new CustomEvent("astrokalp:ch2complete", { detail: payload });
          window.dispatchEvent(ev1);
          window.dispatchEvent(ev2);
          window.parent?.dispatchEvent?.(ev1);
          window.parent?.dispatchEvent?.(ev2);
        } catch (e) {}

        this.clearSkipStorage();
        window.location.href = "next.html";
      });

      document.getElementById("playAgainBtn").addEventListener("click", () => {
        document.getElementById("finalModal").classList.remove("open");
        this.clearSkipStorage();
        this.accumulatedPlayTime = 0;
        this.restartWholeRun();
      });

      // 7. Keyboard Shortcuts: Keys 1-3, R (Reset), Escape
      window.addEventListener("keydown", (e) => {
        const rulesOpen = document.getElementById("rulesModal").classList.contains("open");
        const clearOpen = document.getElementById("levelClearModal").classList.contains("open");
        const timesUpOpen = document.getElementById("timesUpModal").classList.contains("open");
        const skipOpen = skipModal.classList.contains("open");
        const finalOpen = document.getElementById("finalModal").classList.contains("open");

        if (e.key === "Escape") {
          if (rulesOpen && this.hasStarted) {
            this.closeRulesModal();
          }
          if (skipOpen) skipModal.classList.remove("open");
          if (this.selectedVessel !== null) this.selectedVessel = null;
          return;
        }

        if (rulesOpen) {
          if (e.key === "Enter" || e.key === " ") {
            this.closeRulesModal();
            e.preventDefault();
          }
          return;
        }

        if (!this.hasStarted || clearOpen || timesUpOpen || skipOpen || finalOpen) return;

        const key = e.key.toUpperCase();
        if (key === "1") this.handleVesselTap(0);
        else if (key === "2") this.handleVesselTap(1);
        else if (key === "3") this.handleVesselTap(2);
        else if (key === "R") this.resetCurrentLevel();
      });

      // 8. Canvas Pointer Interaction (Generous Hitboxes)
      canvas.addEventListener("pointerdown", (e) => {
        if (!this.hasStarted || document.getElementById("rulesModal").classList.contains("open")) return;
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        const hitIndex = this.getVesselHit(clickX, clickY);
        if (hitIndex !== null) {
          this.handleVesselTap(hitIndex);
        }
      });

      // 9. Document Visibility Change (Pause timers when tab is hidden)
      document.addEventListener("visibilitychange", () => {
        this.isDocumentHidden = document.hidden;
      });
    }

    getVesselHit(cx, cy) {
      const layout = computeVesselLayout();
      for (let i = 0; i < 3; i++) {
        const v = layout[i];
        if (
          cx >= v.x - v.w / 2 - 25 &&
          cx <= v.x + v.w / 2 + 25 &&
          cy >= v.y - v.h - 40 &&
          cy <= v.y + 35
        ) {
          return i;
        }
      }
      return null;
    }
  }

  // ===========================================================================
  // LAYOUT & POSITION COMPUTATION (RESERVED TOP BAND - ZERO OVERLAP)
  // ===========================================================================
  function computeVesselLayout() {
    // Reserve top band for HUD + Target Plaque (~115px)
    // Reserve bottom band for HUD (~85px)
    // Dais is anchored safely above bottom HUD
    const daisY = H * 0.77;
    const availableH = daisY - 145; // Height between bottom of target plaque and dais

    const caps = game.stage.caps;
    const maxCap = Math.max(...caps);

    const maxH = Math.min(220, Math.max(120, availableH * 0.68));
    const minH = maxH * 0.45; // Minimum height is 45% of maxH (4L is easily visible & tappable)

    const totalWidth = Math.min(W * 0.88, 700);
    const spacing = totalWidth / 2.6;
    const startX = W / 2 - spacing;

    const vessels = [];
    for (let i = 0; i < 3; i++) {
      const x = startX + i * spacing;
      const cap = caps[i];
      const h = minH + (cap / maxCap) * (maxH - minH);
      const w = Math.min(W * 0.22, 105) * (0.8 + 0.25 * (cap / maxCap));

      vessels.push({ x, y: daisY, w, h, cap, index: i });
    }
    return vessels;
  }

  // ===========================================================================
  // PROCEDURAL ANCIENT MYSTICAL WATER SANCTUARY (PURE CODE-GENERATED ENVIRONMENT)
  // Zero static background images - 100% Canvas 2D Procedural Geometry & Lighting
  // ===========================================================================
  function drawTempleBackground() {
    const t = (performance.now() - envStartTime) * 0.001;
    const pX = parallaxX;
    const pY = parallaxY;
    const daisY = H * 0.77;

    const leftPillarX = Math.max(W * 0.11, 75);
    const rightPillarX = Math.min(W * 0.89, W - 75);
    const pillarW = Math.min(W * 0.14, 130);

    const dialCenterX = W * 0.5 + pX * 0.35;
    const dialCenterY = H * 0.38 + pY * 0.25;
    const dialRadius = Math.min(W * 0.22, H * 0.31, 210);

    // -------------------------------------------------------------------------
    // 1. SACRED TEMPLE VAULT & APERTURE BACKDROP
    // -------------------------------------------------------------------------
    // Deep sanctuary vault atmosphere gradient centered around the mystical upper vault
    const vaultGrad = ctx.createRadialGradient(
      W * 0.5 + pX * 0.4, H * 0.32 + pY * 0.3, 40,
      W * 0.5, H * 0.45, Math.max(W, H) * 0.95
    );
    vaultGrad.addColorStop(0, "#0e292d");    // Mystic deep turquoise core
    vaultGrad.addColorStop(0.35, "#081a1f"); // Dark emerald-stone mid
    vaultGrad.addColorStop(0.7, "#040e12");  // Deep shadow stone
    vaultGrad.addColorStop(1, "#020608");    // Outer abyss
    ctx.fillStyle = vaultGrad;
    ctx.fillRect(0, 0, W, H);

    // Distant vaulted ceiling corbels / ribbed stone arches
    ctx.save();
    ctx.strokeStyle = "rgba(18, 48, 54, 0.45)";
    ctx.lineWidth = 2.5;
    for (let r = 0; r < 5; r++) {
      const archSpan = W * (0.55 + r * 0.2);
      const archPeakY = H * (0.01 + r * 0.035) + pY * 0.15;
      ctx.beginPath();
      ctx.ellipse(W * 0.5 + pX * 0.2, archPeakY, archSpan * 0.5, H * 0.42, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // -------------------------------------------------------------------------
    // 2. FULL-WIDTH ANCIENT ASHLAR STONE WALL & UPPER TEMPLE ENTABLATURE
    // -------------------------------------------------------------------------
    const entablatureY = Math.max(H * 0.10, 52);
    ctx.save();

    // Full-width background Ashlar masonry spanning across the sanctum behind pillars
    const wallGrad = ctx.createLinearGradient(0, entablatureY, 0, daisY);
    wallGrad.addColorStop(0, "#091c21");
    wallGrad.addColorStop(0.3, "#0d252b");
    wallGrad.addColorStop(0.75, "#09191d");
    wallGrad.addColorStop(1, "#050f12");
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, entablatureY, W, daisY - entablatureY);

    // Weathered Ashlar Stone Blocks with alternating color and bevel relief
    const blockRowH = 26;
    const numWallRows = Math.ceil((daisY - entablatureY) / blockRowH);
    for (let row = 0; row < numWallRows; row++) {
      const by = entablatureY + row * blockRowH;
      const rowOffset = (row % 2) * 32;

      // Horizontal joint mortar line
      ctx.strokeStyle = "rgba(4, 12, 15, 0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, by);
      ctx.lineTo(W, by);
      ctx.stroke();

      // Top edge stone bevel highlight
      ctx.strokeStyle = "rgba(40, 95, 105, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, by + 1);
      ctx.lineTo(W, by + 1);
      ctx.stroke();

      // Vertical ashlar stone block joints
      for (let bx = -64 + rowOffset; bx < W + 64; bx += 64) {
        // Individual stone block subtle color variation
        const blockHash = Math.sin(row * 17.3 + bx * 0.4) * 0.5 + 0.5;
        if (blockHash > 0.6) {
          ctx.fillStyle = blockHash > 0.8 ? "rgba(22, 60, 68, 0.15)" : "rgba(8, 22, 26, 0.2)";
          ctx.fillRect(bx, by + 2, 62, blockRowH - 3);
        }

        ctx.strokeStyle = "rgba(4, 12, 15, 0.85)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx, by + blockRowH);
        ctx.stroke();
      }
    }

    // Grand Upper Temple Entablature / Projecting Cornice (Chhajja)
    ctx.fillStyle = "#07171a";
    ctx.fillRect(0, entablatureY - 18, W, 22);
    ctx.strokeStyle = "rgba(50, 115, 125, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, entablatureY - 18, W, 22);

    // Carved stone dentils along upper cornice
    ctx.fillStyle = "#112e34";
    for (let dx = 8; dx < W; dx += 24) {
      ctx.fillRect(dx, entablatureY - 14, 12, 12);
      ctx.strokeStyle = "rgba(35, 80, 88, 0.6)";
      ctx.strokeRect(dx, entablatureY - 14, 12, 12);
    }

    // Hanging ancient lianas & leafy vines draped from the upper cornice
    ctx.strokeStyle = "rgba(32, 92, 52, 0.65)";
    ctx.lineWidth = 2;
    for (let v = 0; v < 8; v++) {
      const vx = W * (0.08 + v * 0.12);
      const vLen = 45 + (v % 3) * 25 + Math.sin(v * 2.3) * 15;
      ctx.beginPath();
      ctx.moveTo(vx, entablatureY + 4);
      ctx.bezierCurveTo(vx + 10, entablatureY + vLen * 0.4, vx - 12, entablatureY + vLen * 0.7, vx + 4, entablatureY + vLen);
      ctx.stroke();

      // Leaf clusters on vine
      ctx.fillStyle = "rgba(40, 125, 70, 0.55)";
      for (let lf = 0; lf < 3; lf++) {
        const ly = entablatureY + 15 + lf * (vLen / 3);
        ctx.beginPath();
        ctx.ellipse(vx + (lf % 2 === 0 ? 5 : -5), ly, 4, 7, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // -------------------------------------------------------------------------
    // 3. MID-GROUND RECESSED ARCHITECTURE (BETWEEN DIAL & FOREGROUND PILLARS)
    // -------------------------------------------------------------------------
    ctx.save();
    // 3A. LEFT MID-GROUND: SACRED PURNA-KALASHA SHRINE
    const leftMidLeft = leftPillarX + pillarW * 0.55;
    const leftMidRight = dialCenterX - dialRadius * 1.12;
    if (leftMidRight - leftMidLeft > 40) {
      const midCenterX = (leftMidLeft + leftMidRight) * 0.5;
      const midW = leftMidRight - leftMidLeft;

      // Recessed arched niche
      const nicheGrad = ctx.createLinearGradient(leftMidLeft, 0, leftMidRight, 0);
      nicheGrad.addColorStop(0, "#030a0c");
      nicheGrad.addColorStop(0.5, "#061518");
      nicheGrad.addColorStop(1, "#030a0c");
      ctx.fillStyle = nicheGrad;
      ctx.beginPath();
      ctx.roundRect(leftMidLeft + 8, H * 0.22, midW - 16, daisY - H * 0.22 - 20, [18, 18, 0, 0]);
      ctx.fill();
      ctx.strokeStyle = "rgba(45, 105, 115, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Mid-ground fluted column
      const colX = leftMidLeft + 18;
      const colW = Math.min(24, midW * 0.25);
      ctx.fillStyle = "#0c252a";
      ctx.fillRect(colX - colW * 0.5, H * 0.20, colW, daisY - H * 0.20 - 15);
      ctx.strokeStyle = "rgba(35, 80, 88, 0.5)";
      ctx.strokeRect(colX - colW * 0.5, H * 0.20, colW, daisY - H * 0.20 - 15);

      // Carved stone relief of Purna-Kumbha (sacred water pot overflowing with lotus)
      const potY = H * 0.44;
      ctx.strokeStyle = "rgba(196, 154, 69, 0.5)";
      ctx.fillStyle = "#102a30";
      ctx.lineWidth = 1.5;
      // Lotus flower blooming from pot mouth
      ctx.beginPath();
      ctx.moveTo(midCenterX - 14, potY - 14);
      ctx.quadraticCurveTo(midCenterX, potY - 30, midCenterX + 14, potY - 14);
      ctx.quadraticCurveTo(midCenterX, potY - 18, midCenterX - 14, potY - 14);
      ctx.fill();
      ctx.stroke();
      // Pot belly
      ctx.beginPath();
      ctx.arc(midCenterX, potY + 6, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Pot base
      ctx.fillRect(midCenterX - 10, potY + 20, 20, 6);
      ctx.strokeRect(midCenterX - 10, potY + 20, 20, 6);

      // Trickle of water flowing from pot down to floor sluice
      ctx.strokeStyle = "rgba(0, 229, 255, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(midCenterX, potY + 26);
      ctx.lineTo(midCenterX, daisY - 20);
      ctx.stroke();
    }

    // 3B. RIGHT MID-GROUND: CEREMONIAL WATER CONDUIT CORRIDOR
    const rightMidLeft = dialCenterX + dialRadius * 1.12;
    const rightMidRight = rightPillarX - pillarW * 0.55;
    if (rightMidRight - rightMidLeft > 40) {
      const rMidCenterX = (rightMidLeft + rightMidRight) * 0.5;
      const rMidW = rightMidRight - rightMidLeft;

      // Recessed arched corridor
      const rNicheGrad = ctx.createLinearGradient(rightMidLeft, 0, rightMidRight, 0);
      rNicheGrad.addColorStop(0, "#030a0c");
      rNicheGrad.addColorStop(0.5, "#061518");
      rNicheGrad.addColorStop(1, "#030a0c");
      ctx.fillStyle = rNicheGrad;
      ctx.beginPath();
      ctx.roundRect(rightMidLeft + 8, H * 0.22, rMidW - 16, daisY - H * 0.22 - 20, [18, 18, 0, 0]);
      ctx.fill();
      ctx.strokeStyle = "rgba(45, 105, 115, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Recessed ascending stone steps
      ctx.fillStyle = "#0c252a";
      for (let st = 0; st < 6; st++) {
        const sy = H * 0.42 + st * 16;
        const sw = rMidW - 28 - st * 4;
        const sx = rightMidLeft + 14 + st * 2;
        ctx.fillRect(sx, sy, sw, 12);
        ctx.strokeStyle = "rgba(35, 80, 88, 0.5)";
        ctx.strokeRect(sx, sy, sw, 12);
      }

      // Mid-ground fluted column
      const rColX = rightMidRight - 18;
      const rColW = Math.min(24, rMidW * 0.25);
      ctx.fillStyle = "#0c252a";
      ctx.fillRect(rColX - rColW * 0.5, H * 0.20, rColW, daisY - H * 0.20 - 15);
      ctx.strokeStyle = "rgba(35, 80, 88, 0.5)";
      ctx.strokeRect(rColX - rColW * 0.5, H * 0.20, rColW, daisY - H * 0.20 - 15);
    }
    ctx.restore();

    // -------------------------------------------------------------------------
    // 4. CELESTIAL VOLUMETRIC GOD RAYS (NATURAL LIGHTING STREAMING FROM ABOVE)
    // -------------------------------------------------------------------------
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const rayPulse1 = Math.sin(t * 0.8) * 0.03 + 0.11;
    const rayPulse2 = Math.cos(t * 0.95) * 0.03 + 0.09;
    const rayPulse3 = Math.sin(t * 0.65 + 1.2) * 0.02 + 0.08;

    // Center-left celestial god ray
    const rayGrad1 = ctx.createLinearGradient(W * 0.46 + pX * 0.5, 0, W * 0.35, H);
    rayGrad1.addColorStop(0, `rgba(200, 245, 255, ${rayPulse1})`);
    rayGrad1.addColorStop(0.4, `rgba(77, 243, 255, ${rayPulse1 * 0.5})`);
    rayGrad1.addColorStop(1, "rgba(0, 229, 255, 0)");
    ctx.fillStyle = rayGrad1;
    ctx.beginPath();
    ctx.moveTo(W * 0.44 + pX * 0.5, 0);
    ctx.lineTo(W * 0.52 + pX * 0.5, 0);
    ctx.lineTo(W * 0.64, daisY);
    ctx.lineTo(W * 0.28, daisY);
    ctx.closePath();
    ctx.fill();

    // Left auxiliary ray
    const rayGrad2 = ctx.createLinearGradient(W * 0.22, 0, W * 0.12, H);
    rayGrad2.addColorStop(0, `rgba(255, 235, 170, ${rayPulse2})`);
    rayGrad2.addColorStop(1, "rgba(255, 200, 100, 0)");
    ctx.fillStyle = rayGrad2;
    ctx.beginPath();
    ctx.moveTo(W * 0.18, 0);
    ctx.lineTo(W * 0.26, 0);
    ctx.lineTo(W * 0.38, H);
    ctx.lineTo(W * 0.05, H);
    ctx.closePath();
    ctx.fill();

    // Right auxiliary ray
    const rayGrad3 = ctx.createLinearGradient(W * 0.78, 0, W * 0.88, H);
    rayGrad3.addColorStop(0, `rgba(255, 235, 170, ${rayPulse3})`);
    rayGrad3.addColorStop(1, "rgba(255, 200, 100, 0)");
    ctx.fillStyle = rayGrad3;
    ctx.beginPath();
    ctx.moveTo(W * 0.74, 0);
    ctx.lineTo(W * 0.82, 0);
    ctx.lineTo(W * 0.95, H);
    ctx.lineTo(W * 0.62, H);
    ctx.closePath();
    ctx.fill();

    // Floating sacred water essence spores / ambient dust motes
    const numSpores = 32;
    for (let sp = 0; sp < numSpores; sp++) {
      const sporeSpeed = 16 + (sp % 5) * 6;
      const sporeBaseX = (sp * 73 + sp * sp * 19) % W;
      const sporeWave = Math.sin(t * 0.7 + sp) * 18;
      const sporeX = sporeBaseX + sporeWave;
      const sporeY = ((H * 0.85 - ((t * sporeSpeed + sp * 37) % (H * 0.75))) + H) % (H * 0.85);
      const sporeSize = 1.2 + (sp % 4) * 0.6;
      const sporeAlpha = 0.25 + Math.sin(t * 2 + sp) * 0.15;

      ctx.fillStyle = sp % 3 === 0
        ? `rgba(0, 229, 255, ${sporeAlpha})`
        : `rgba(255, 220, 140, ${sporeAlpha * 0.8})`;
      ctx.beginPath();
      ctx.arc(sporeX, sporeY, sporeSize, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // -------------------------------------------------------------------------
    // 5. CENTRAL ANCIENT WATER SANCTUARY (THE CELESTIAL WATER MECHANISM)
    // -------------------------------------------------------------------------
    const wallW = dialRadius * 2.8;
    const wallH = dialRadius * 2.4;
    const wallX = dialCenterX - wallW * 0.5;
    const wallY = dialCenterY - wallH * 0.52;

    // Sacred Stepped Temple Pediment above Sanctuary
    ctx.save();
    ctx.fillStyle = "#0c2024";
    ctx.strokeStyle = "rgba(32, 70, 78, 0.6)";
    ctx.lineWidth = 2;
    for (let step = 0; step < 4; step++) {
      const sw = wallW * (0.85 - step * 0.16);
      const sh = 14;
      const sx = dialCenterX - sw * 0.5;
      const sy = wallY - 14 - step * 13;
      ctx.fillRect(sx, sy, sw, sh);
      ctx.strokeRect(sx, sy, sw, sh);
    }
    ctx.restore();

    // THE ENORMOUS CIRCULAR STONE WATER MECHANISM
    ctx.save();
    // 3A. Outer Carved Stone Bevel Ring with Gear Brackets (24 Teeth)
    const numTeeth = 24;
    ctx.fillStyle = "#0a1719";
    ctx.strokeStyle = "#1a383d";
    ctx.lineWidth = 2;
    for (let i = 0; i < numTeeth; i++) {
      const angle = (i / numTeeth) * Math.PI * 2 + t * 0.05;
      const tx = dialCenterX + Math.cos(angle) * (dialRadius + 8);
      const ty = dialCenterY + Math.sin(angle) * (dialRadius + 8);
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(angle);
      ctx.fillRect(-6, -5, 12, 10);
      ctx.strokeRect(-6, -5, 12, 10);
      ctx.restore();
    }

    // Outer Heavy Stone Rim
    const rimGrad = ctx.createRadialGradient(
      dialCenterX, dialCenterY, dialRadius * 0.85,
      dialCenterX, dialCenterY, dialRadius + 5
    );
    rimGrad.addColorStop(0, "#0c1f23");
    rimGrad.addColorStop(0.7, "#142e34");
    rimGrad.addColorStop(1, "#071316");
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(dialCenterX, dialCenterY, dialRadius + 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(0, 229, 255, 0.35)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 3B. Concentric Ring: Ancient Sanskrit & Astrological Glyphs
    ctx.fillStyle = "#071417";
    ctx.beginPath();
    ctx.arc(dialCenterX, dialCenterY, dialRadius * 0.86, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(196, 154, 69, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Radial Ticks (48 divisions)
    for (let tick = 0; tick < 48; tick++) {
      const ta = (tick / 48) * Math.PI * 2;
      const isMajor = tick % 4 === 0;
      const r1 = dialRadius * (isMajor ? 0.74 : 0.79);
      const r2 = dialRadius * 0.85;
      ctx.strokeStyle = isMajor ? "rgba(0, 229, 255, 0.45)" : "rgba(35, 75, 82, 0.4)";
      ctx.lineWidth = isMajor ? 1.5 : 1;
      ctx.beginPath();
      ctx.moveTo(dialCenterX + Math.cos(ta) * r1, dialCenterY + Math.sin(ta) * r1);
      ctx.lineTo(dialCenterX + Math.cos(ta) * r2, dialCenterY + Math.sin(ta) * r2);
      ctx.stroke();
    }

    // 12 Glowing Mystical Vedic Water Runes
    const runes = ["✦", "☸", "◈", "⚡", "⊕", "⌘", "☼", "☿", "≋", "♒", "▲", "✧"];
    const glyphPulse = Math.sin(t * 1.8) * 0.25 + 0.75;
    ctx.font = `bold ${Math.max(10, Math.round(dialRadius * 0.085))}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let g = 0; g < 12; g++) {
      const ga = (g / 12) * Math.PI * 2 + t * 0.02;
      const gr = dialRadius * 0.79;
      const gx = dialCenterX + Math.cos(ga) * gr;
      const gy = dialCenterY + Math.sin(ga) * gr;

      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(ga + Math.PI * 0.5);
      ctx.fillStyle = `rgba(0, 229, 255, ${0.45 * glyphPulse})`;
      ctx.shadowColor = "#00e5ff";
      ctx.shadowBlur = 8;
      ctx.fillText(runes[g], 0, 0);
      ctx.restore();
    }

    // 3C. Concentric Ring: 12 Bronze Lotus Spokes & Interlocking Geometry
    ctx.strokeStyle = "rgba(196, 154, 69, 0.45)";
    ctx.lineWidth = 2;
    for (let s = 0; s < 12; s++) {
      const sa = (s / 12) * Math.PI * 2 - t * 0.03;
      const innerR = dialRadius * 0.36;
      const outerR = dialRadius * 0.72;

      // Spoke
      ctx.beginPath();
      ctx.moveTo(dialCenterX + Math.cos(sa) * innerR, dialCenterY + Math.sin(sa) * innerR);
      ctx.lineTo(dialCenterX + Math.cos(sa) * outerR, dialCenterY + Math.sin(sa) * outerR);
      ctx.stroke();

      // Lotus petal arch between spokes
      const saNext = ((s + 1) / 12) * Math.PI * 2 - t * 0.03;
      const midA = (sa + saNext) * 0.5;
      const archR = dialRadius * 0.65;
      ctx.beginPath();
      ctx.moveTo(dialCenterX + Math.cos(sa) * outerR, dialCenterY + Math.sin(sa) * outerR);
      ctx.quadraticCurveTo(
        dialCenterX + Math.cos(midA) * archR,
        dialCenterY + Math.sin(midA) * archR,
        dialCenterX + Math.cos(saNext) * outerR,
        dialCenterY + Math.sin(saNext) * outerR
      );
      ctx.strokeStyle = "rgba(0, 229, 255, 0.25)";
      ctx.stroke();
    }

    // 3D. Inner Swirling Water Conduit Ring
    const conduitR = dialRadius * 0.35;
    ctx.fillStyle = "#051316";
    ctx.beginPath();
    ctx.arc(dialCenterX, dialCenterY, conduitR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#00e5ff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 3E. Sacred Water Energy Core (The Central Sanctum Water Orb)
    const corePulse = Math.sin(t * 2.2) * 0.15 + 0.85;
    const coreR = dialRadius * 0.22 * corePulse;
    const coreGrad = ctx.createRadialGradient(
      dialCenterX, dialCenterY, 2,
      dialCenterX, dialCenterY, coreR
    );
    coreGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    coreGrad.addColorStop(0.3, "rgba(0, 229, 255, 0.85)");
    coreGrad.addColorStop(0.7, "rgba(0, 119, 182, 0.45)");
    coreGrad.addColorStop(1, "rgba(0, 30, 45, 0)");
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(dialCenterX, dialCenterY, coreR * 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Sacred concentric ripples expanding from core
    const rippleR1 = ((t * 25) % (dialRadius * 0.32));
    ctx.strokeStyle = `rgba(0, 229, 255, ${Math.max(0, 0.6 - rippleR1 / (dialRadius * 0.32))})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(dialCenterX, dialCenterY, rippleR1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // -------------------------------------------------------------------------
    // 6. WATER CASCADES & SACRED SUNKEN STEPWELL CISTERN (KUND / BAORI)
    // -------------------------------------------------------------------------
    const spillTopY = dialCenterY + dialRadius * 0.88;
    const cisternH = 34;
    const spillBotY = daisY - cisternH - 6;
    const spillW = dialRadius * 0.95;

    ctx.save();
    // Stepped stone weir steps cascading from mechanism
    const numSteps = 5;
    const stepH = (spillBotY - spillTopY) / numSteps;
    for (let st = 0; st < numSteps; st++) {
      const stepY = spillTopY + st * stepH;
      const stepProgW = spillW * (1.0 + st * 0.18);
      const stepLeft = dialCenterX - stepProgW * 0.5;

      ctx.fillStyle = st % 2 === 0 ? "#091b1e" : "#0d2428";
      ctx.fillRect(stepLeft, stepY, stepProgW, stepH);
      ctx.strokeStyle = "rgba(25, 60, 68, 0.6)";
      ctx.strokeRect(stepLeft, stepY, stepProgW, stepH);

      // Flanking stone balustrades (stepwell cheeks)
      ctx.fillStyle = "#112e34";
      ctx.fillRect(stepLeft - 10, stepY - 2, 10, stepH + 4);
      ctx.fillRect(stepLeft + stepProgW, stepY - 2, 10, stepH + 4);
      ctx.strokeStyle = "rgba(35, 80, 88, 0.5)";
      ctx.strokeRect(stepLeft - 10, stepY - 2, 10, stepH + 4);
      ctx.strokeRect(stepLeft + stepProgW, stepY - 2, 10, stepH + 4);

      // Shimmering animated water stream falling over step
      const waterOffset = Math.sin(t * 4 + st) * 4;
      const cascadeGrad = ctx.createLinearGradient(0, stepY, 0, stepY + stepH);
      cascadeGrad.addColorStop(0, "rgba(0, 229, 255, 0.45)");
      cascadeGrad.addColorStop(0.5, "rgba(0, 168, 150, 0.3)");
      cascadeGrad.addColorStop(1, "rgba(0, 229, 255, 0.55)");
      ctx.fillStyle = cascadeGrad;
      ctx.fillRect(stepLeft + 6 + waterOffset, stepY, stepProgW - 12, stepH * 0.7);

      // Foam edge line
      ctx.strokeStyle = "rgba(200, 250, 255, 0.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(stepLeft + 4, stepY + stepH);
      ctx.lineTo(stepLeft + stepProgW - 4, stepY + stepH);
      ctx.stroke();
    }

    // Sacred Sunken Stepwell Cistern Pool (Kund) at the base of cascades
    const cisternW = spillW * 2.0;
    const cisternX = dialCenterX - cisternW * 0.5;
    const cisternY = spillBotY;

    // Sunken stone basin coping
    ctx.fillStyle = "#07161a";
    ctx.fillRect(cisternX - 12, cisternY, cisternW + 24, cisternH + 8);
    ctx.strokeStyle = "rgba(45, 105, 115, 0.6)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cisternX - 12, cisternY, cisternW + 24, cisternH + 8);

    // Luminous turquoise water pool
    const poolGrad = ctx.createLinearGradient(0, cisternY, 0, cisternY + cisternH);
    poolGrad.addColorStop(0, "rgba(0, 168, 150, 0.6)");
    poolGrad.addColorStop(0.5, "rgba(0, 229, 255, 0.75)");
    poolGrad.addColorStop(1, "rgba(0, 90, 120, 0.85)");
    ctx.fillStyle = poolGrad;
    ctx.fillRect(cisternX, cisternY + 4, cisternW, cisternH);

    // Animated water caustic ripples inside pool
    for (let c = 0; c < 4; c++) {
      const cy = cisternY + 8 + c * 7;
      const waveShift = Math.sin(t * 3.2 + c * 1.5) * 12;
      ctx.strokeStyle = "rgba(220, 255, 255, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cisternX + 16 + waveShift, cy);
      ctx.lineTo(cisternX + cisternW - 16 - waveShift, cy);
      ctx.stroke();
    }
    ctx.restore();

    // -------------------------------------------------------------------------
    // 5. FLANKING ANCIENT INDIAN TEMPLE ARCHITECTURE (PILLARS, ARCHES, RELIEFS)
    // -------------------------------------------------------------------------
    // 5A. LEFT TEMPLE PILLAR & CARVED DEITY SHRINE
    ctx.save();
    // Recessed background arch niche on left wall
    const leftNicheW = leftPillarX + pillarW * 0.4;
    const leftNicheGrad = ctx.createLinearGradient(0, 0, leftNicheW, 0);
    leftNicheGrad.addColorStop(0, "#030a0d");
    leftNicheGrad.addColorStop(0.7, "#061519");
    leftNicheGrad.addColorStop(1, "#030a0d");
    ctx.fillStyle = leftNicheGrad;
    ctx.fillRect(0, H * 0.08, leftNicheW, daisY - H * 0.08);

    // Meditating Deity Relief Silhouette in left niche
    const deityX = leftPillarX * 0.48;
    const deityY = H * 0.42;
    ctx.fillStyle = "#0c2024";
    ctx.strokeStyle = "rgba(35, 75, 82, 0.5)";
    ctx.lineWidth = 1.5;
    // Deity Halo
    ctx.beginPath();
    ctx.arc(deityX, deityY - 32, 22, 0, Math.PI * 2);
    ctx.stroke();
    // Head / Crown (Mukuta)
    ctx.beginPath();
    ctx.moveTo(deityX - 9, deityY - 26);
    ctx.lineTo(deityX, deityY - 48);
    ctx.lineTo(deityX + 9, deityY - 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Seated Body / Cross-legged Padmasana
    ctx.beginPath();
    ctx.ellipse(deityX, deityY, 18, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(deityX, deityY + 22, 34, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Massive Carved Stone Pillar (Left)
    const pLeft = leftPillarX - pillarW * 0.5;
    const pRight = leftPillarX + pillarW * 0.5;
    const pillarGrad = ctx.createLinearGradient(pLeft, 0, pRight, 0);
    pillarGrad.addColorStop(0, "#081619");
    pillarGrad.addColorStop(0.2, "#132d33");
    pillarGrad.addColorStop(0.5, "#1d4047");
    pillarGrad.addColorStop(0.85, "#10262b");
    pillarGrad.addColorStop(1, "#061215");

    ctx.fillStyle = pillarGrad;
    ctx.fillRect(pLeft, 0, pillarW, daisY);
    ctx.strokeStyle = "rgba(45, 95, 105, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(pLeft, 0, pillarW, daisY);

    // Vertical pillar flutings (carved vertical stone channels)
    for (let f = 1; f < 5; f++) {
      const fx = pLeft + (f / 5) * pillarW;
      ctx.strokeStyle = "rgba(8, 20, 24, 0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fx, H * 0.12);
      ctx.lineTo(fx, daisY - 50);
      ctx.stroke();

      ctx.strokeStyle = "rgba(45, 95, 105, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(fx + 2, H * 0.12);
      ctx.lineTo(fx + 2, daisY - 50);
      ctx.stroke();
    }

    // Carved Relief Bands & Lotus Capital (Left)
    for (let b = 0; b < 4; b++) {
      const by = H * (0.16 + b * 0.18);
      ctx.fillStyle = "#16343a";
      ctx.fillRect(pLeft - 6, by - 8, pillarW + 12, 16);
      ctx.strokeStyle = "rgba(196, 154, 69, 0.4)";
      ctx.strokeRect(pLeft - 6, by - 8, pillarW + 12, 16);
    }

    // Pillar Plinth Base (Moulded Stone Pedestal)
    const baseW = pillarW * 1.35;
    const baseH = 46;
    ctx.fillStyle = "#0a1b1f";
    ctx.fillRect(leftPillarX - baseW * 0.5, daisY - baseH, baseW, baseH);
    ctx.strokeStyle = "rgba(35, 75, 82, 0.6)";
    ctx.strokeRect(leftPillarX - baseW * 0.5, daisY - baseH, baseW, baseH);

    // Ruined carved stone block resting beside left pillar base
    ctx.fillStyle = "#0c2227";
    ctx.fillRect(leftPillarX + baseW * 0.5 + 4, daisY - 24, 28, 24);
    ctx.strokeStyle = "rgba(35, 80, 88, 0.6)";
    ctx.strokeRect(leftPillarX + baseW * 0.5 + 4, daisY - 24, 28, 24);
    ctx.fillStyle = "rgba(38, 120, 68, 0.45)";
    ctx.beginPath();
    ctx.ellipse(leftPillarX + baseW * 0.5 + 18, daisY - 24, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Creeping Vines and Green Moss on Left Pillar
    ctx.strokeStyle = "rgba(42, 112, 60, 0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pLeft + 8, 0);
    ctx.bezierCurveTo(pLeft + 22, H * 0.25, pLeft - 4, H * 0.4, pLeft + 14, daisY - 60);
    ctx.stroke();
    // Moss clusters
    ctx.fillStyle = "rgba(38, 120, 68, 0.45)";
    for (let m = 0; m < 6; m++) {
      const mx = pLeft + 4 + (m % 2) * 12;
      const my = H * 0.15 + m * 55;
      ctx.beginPath();
      ctx.ellipse(mx, my, 8, 14, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 5B. RIGHT TEMPLE PILLAR & CEREMONIAL PASSAGEWAY
    ctx.save();
    // Recessed background passage on right wall
    const rightPassageX = rightPillarX - pillarW * 0.4;
    const rightPassageW = W - rightPassageX;
    const rightPassGrad = ctx.createLinearGradient(rightPassageX, 0, W, 0);
    rightPassGrad.addColorStop(0, "#030a0d");
    rightPassGrad.addColorStop(0.3, "#061519");
    rightPassGrad.addColorStop(1, "#02070a");
    ctx.fillStyle = rightPassGrad;
    ctx.fillRect(rightPassageX, H * 0.08, rightPassageW, daisY - H * 0.08);

    // Recessed stone steps ascending into the inner sanctum
    ctx.fillStyle = "#0c1f23";
    for (let step = 0; step < 8; step++) {
      const sy = H * 0.35 + step * 18;
      const sx = rightPassageX + 15 + step * 8;
      ctx.fillRect(sx, sy, rightPassageW, 14);
      ctx.strokeStyle = "rgba(30, 65, 72, 0.5)";
      ctx.strokeRect(sx, sy, rightPassageW, 14);
    }

    // Massive Carved Stone Pillar (Right)
    const prLeft = rightPillarX - pillarW * 0.5;
    const prRight = rightPillarX + pillarW * 0.5;
    const pillarGradR = ctx.createLinearGradient(prLeft, 0, prRight, 0);
    pillarGradR.addColorStop(0, "#061215");
    pillarGradR.addColorStop(0.15, "#10262b");
    pillarGradR.addColorStop(0.5, "#1d4047");
    pillarGradR.addColorStop(0.8, "#132d33");
    pillarGradR.addColorStop(1, "#081619");

    ctx.fillStyle = pillarGradR;
    ctx.fillRect(prLeft, 0, pillarW, daisY);
    ctx.strokeStyle = "rgba(45, 95, 105, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(prLeft, 0, pillarW, daisY);

    // Vertical flutings
    for (let f = 1; f < 5; f++) {
      const fx = prLeft + (f / 5) * pillarW;
      ctx.strokeStyle = "rgba(8, 20, 24, 0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fx, H * 0.12);
      ctx.lineTo(fx, daisY - 50);
      ctx.stroke();

      ctx.strokeStyle = "rgba(45, 95, 105, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(fx + 2, H * 0.12);
      ctx.lineTo(fx + 2, daisY - 50);
      ctx.stroke();
    }

    // Carved Relief Bands (Right)
    for (let b = 0; b < 4; b++) {
      const by = H * (0.16 + b * 0.18);
      ctx.fillStyle = "#16343a";
      ctx.fillRect(prLeft - 6, by - 8, pillarW + 12, 16);
      ctx.strokeStyle = "rgba(196, 154, 69, 0.4)";
      ctx.strokeRect(prLeft - 6, by - 8, pillarW + 12, 16);
    }

    // Plinth Base (Right)
    ctx.fillStyle = "#0a1b1f";
    ctx.fillRect(rightPillarX - baseW * 0.5, daisY - baseH, baseW, baseH);
    ctx.strokeStyle = "rgba(35, 75, 82, 0.6)";
    ctx.strokeRect(rightPillarX - baseW * 0.5, daisY - baseH, baseW, baseH);

    // Ruined carved stone block resting beside right pillar base
    ctx.fillStyle = "#0c2227";
    ctx.fillRect(rightPillarX - baseW * 0.5 - 32, daisY - 24, 28, 24);
    ctx.strokeStyle = "rgba(35, 80, 88, 0.6)";
    ctx.strokeRect(rightPillarX - baseW * 0.5 - 32, daisY - 24, 28, 24);
    ctx.fillStyle = "rgba(38, 120, 68, 0.45)";
    ctx.beginPath();
    ctx.ellipse(rightPillarX - baseW * 0.5 - 18, daisY - 24, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hanging Vines on Right Pillar
    ctx.strokeStyle = "rgba(42, 112, 60, 0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(prRight - 10, 0);
    ctx.bezierCurveTo(prRight - 28, H * 0.3, prRight + 2, H * 0.45, prRight - 16, daisY - 40);
    ctx.stroke();
    ctx.restore();

    // -------------------------------------------------------------------------
    // 6. WARM ARCHITECTURAL TEMPLE DIYAS / TORCHES ON PILLAR BRACKETS
    // -------------------------------------------------------------------------
    const torchY = H * 0.42;
    [
      { x: leftPillarX + pillarW * 0.5 + 16, y: torchY, isLeft: true },
      { x: rightPillarX - pillarW * 0.5 - 16, y: torchY, isLeft: false }
    ].forEach((torch, idx) => {
      const flicker = Math.sin(t * 8 + idx * 3.7) * 2.5 + Math.cos(t * 12 + idx) * 1.5;
      const torchCoreY = torchY + flicker;

      ctx.save();
      // Bronze Wall Sconce Bracket
      ctx.fillStyle = "#1b1408";
      ctx.strokeStyle = "#8c6f32";
      ctx.lineWidth = 2;
      const bx = torch.isLeft ? torch.x - 24 : torch.x;
      ctx.fillRect(bx, torchY + 8, 24, 6);
      ctx.strokeRect(bx, torchY + 8, 24, 6);
      // Diya Bowl
      ctx.fillStyle = "#2c200c";
      ctx.beginPath();
      ctx.ellipse(torch.x, torchY + 6, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Warm Golden Fire Flame (Multi-layered Additive Glow)
      ctx.globalCompositeOperation = "lighter";
      const flameGrad = ctx.createRadialGradient(
        torch.x, torchCoreY - 4, 2,
        torch.x, torch.y, 48
      );
      flameGrad.addColorStop(0, "rgba(255, 250, 210, 0.95)");
      flameGrad.addColorStop(0.25, "rgba(255, 183, 77, 0.65)");
      flameGrad.addColorStop(0.6, "rgba(255, 112, 67, 0.22)");
      flameGrad.addColorStop(1, "rgba(255, 87, 34, 0)");

      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.arc(torch.x, torch.y, 48, 0, Math.PI * 2);
      ctx.fill();

      // Flame core tear-drop
      ctx.fillStyle = "#fff8e1";
      ctx.beginPath();
      ctx.ellipse(torch.x, torchCoreY - 2, 5, 10 + Math.abs(flicker), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // -------------------------------------------------------------------------
    // 7. WATER-THEMED SIDE AQUEDUCT STREAMS & CARVED BASINS
    // -------------------------------------------------------------------------
    ctx.save();
    // Left stone water channel running forward
    const lChanTop = leftPillarX + pillarW * 0.45;
    const lChanBot = 0;
    ctx.fillStyle = "#061518";
    ctx.beginPath();
    ctx.moveTo(lChanTop, daisY - 15);
    ctx.lineTo(lChanTop + 35, daisY - 15);
    ctx.lineTo(W * 0.16, H);
    ctx.lineTo(lChanBot, H);
    ctx.closePath();
    ctx.fill();

    // Left stream water with animated turquoise ripples
    const lWaterGrad = ctx.createLinearGradient(lChanTop, daisY, W * 0.08, H);
    lWaterGrad.addColorStop(0, "rgba(0, 168, 150, 0.4)");
    lWaterGrad.addColorStop(0.5, "rgba(0, 229, 255, 0.65)");
    lWaterGrad.addColorStop(1, "rgba(0, 119, 182, 0.5)");
    ctx.fillStyle = lWaterGrad;
    ctx.beginPath();
    ctx.moveTo(lChanTop + 6, daisY - 10);
    ctx.lineTo(lChanTop + 28, daisY - 10);
    ctx.lineTo(W * 0.14, H);
    ctx.lineTo(lChanBot + 15, H);
    ctx.closePath();
    ctx.fill();

    // Right stone water channel
    const rChanTop = rightPillarX - pillarW * 0.45;
    const rChanBot = W;
    ctx.fillStyle = "#061518";
    ctx.beginPath();
    ctx.moveTo(rChanTop - 35, daisY - 15);
    ctx.lineTo(rChanTop, daisY - 15);
    ctx.lineTo(rChanBot, H);
    ctx.lineTo(W * 0.84, H);
    ctx.closePath();
    ctx.fill();

    // Right stream water
    ctx.fillStyle = lWaterGrad;
    ctx.beginPath();
    ctx.moveTo(rChanTop - 28, daisY - 10);
    ctx.lineTo(rChanTop - 6, daisY - 10);
    ctx.lineTo(rChanBot - 15, H);
    ctx.lineTo(W * 0.86, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // -------------------------------------------------------------------------
    // 8. DETAILED ANCIENT FLAGSTONE FLOOR & SACRED DAIS
    // -------------------------------------------------------------------------
    ctx.save();
    // Deep stone floor base
    const floorGrad = ctx.createLinearGradient(0, daisY, 0, H);
    floorGrad.addColorStop(0, "#081619");
    floorGrad.addColorStop(0.2, "#0b1f24");
    floorGrad.addColorStop(0.65, "#071417");
    floorGrad.addColorStop(1, "#030a0c");
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, daisY, W, H - daisY);

    // Dais Stone Curb Line with carved water scroll pattern
    ctx.strokeStyle = "rgba(40, 85, 95, 0.75)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, daisY);
    ctx.lineTo(W, daisY);
    ctx.stroke();

    // Consecrated Sacred Yantras (Carved Stone Altars directly under the 3 Vessels)
    const vesselTotalW = Math.min(W * 0.88, 700);
    const vesselSpacing = vesselTotalW / 2.6;
    const vesselStartX = W * 0.5 - vesselSpacing;
    for (let vi = 0; vi < 3; vi++) {
      const vx = vesselStartX + vi * vesselSpacing;
      const vy = daisY + 6;
      const yantraR = Math.min(W * 0.11, 58);

      ctx.save();
      // Outer carved circular mandala ring
      ctx.strokeStyle = "rgba(45, 105, 115, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(vx, vy, yantraR, yantraR * 0.35, 0, 0, Math.PI * 2);
      ctx.stroke();

      // 8 Inscribed sacred lotus petals
      ctx.strokeStyle = "rgba(196, 154, 69, 0.4)";
      ctx.lineWidth = 1;
      for (let p = 0; p < 8; p++) {
        const pa = (p / 8) * Math.PI * 2;
        const px = vx + Math.cos(pa) * (yantraR * 0.75);
        const py = vy + Math.sin(pa) * (yantraR * 0.27);
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Inner sacred water spiral ring with glowing cyan inlay
      ctx.strokeStyle = "rgba(0, 229, 255, 0.35)";
      ctx.beginPath();
      ctx.ellipse(vx, vy, yantraR * 0.45, yantraR * 0.16, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(0, 229, 255, 0.08)";
      ctx.beginPath();
      ctx.ellipse(vx, vy, yantraR * 0.45, yantraR * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Perspective Flagstone Joint Grid (6 Horizontal Rows)
    const numRows = 6;
    for (let r = 1; r <= numRows; r++) {
      const fy = daisY + (r / numRows) * (H - daisY);
      ctx.strokeStyle = "rgba(22, 52, 58, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, fy);
      ctx.lineTo(W, fy);
      ctx.stroke();

      // Weathered crack highlight on stone edge
      ctx.strokeStyle = "rgba(0, 229, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, fy - 1);
      ctx.lineTo(W, fy - 1);
      ctx.stroke();
    }

    // Staggered Vertical Flagstone Joints with Perspective
    for (let r = 0; r < numRows; r++) {
      const y1 = daisY + (r / numRows) * (H - daisY);
      const y2 = daisY + ((r + 1) / numRows) * (H - daisY);
      const rowOffset = (r % 2) * 45;

      for (let jx = -W * 0.2 + rowOffset; jx < W * 1.2; jx += 90) {
        // Perspective angle from center
        const topX = W * 0.5 + (jx - W * 0.5) * (0.85 + r * 0.12);
        const botX = W * 0.5 + (jx - W * 0.5) * (0.85 + (r + 1) * 0.12);

        ctx.strokeStyle = "rgba(15, 38, 43, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(topX, y1);
        ctx.lineTo(botX, y2);
        ctx.stroke();

        // Small moss cluster between pavers
        if ((jx + r) % 3 === 0) {
          ctx.fillStyle = "rgba(35, 100, 55, 0.35)";
          ctx.beginPath();
          ctx.ellipse((topX + botX) * 0.5, (y1 + y2) * 0.5, 6, 3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Wet Stone Floor Reflective Sheen (Mirroring Cyan Core & Torch Glows)
    ctx.globalCompositeOperation = "lighter";
    // Central cyan reflection
    const sheenGrad = ctx.createRadialGradient(
      W * 0.5, daisY + (H - daisY) * 0.45, 10,
      W * 0.5, daisY + (H - daisY) * 0.5, W * 0.35
    );
    sheenGrad.addColorStop(0, "rgba(0, 229, 255, 0.14)");
    sheenGrad.addColorStop(0.5, "rgba(0, 168, 150, 0.05)");
    sheenGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(W * 0.2, daisY, W * 0.6, H - daisY);

    // Left torch warm amber floor reflection
    const lTorchSheen = ctx.createRadialGradient(
      leftPillarX + 30, daisY + 35, 5,
      leftPillarX + 30, daisY + 45, 120
    );
    lTorchSheen.addColorStop(0, "rgba(255, 183, 77, 0.18)");
    lTorchSheen.addColorStop(1, "rgba(255, 112, 67, 0)");
    ctx.fillStyle = lTorchSheen;
    ctx.fillRect(0, daisY, leftPillarX + 150, H - daisY);

    // Right torch warm amber floor reflection
    const rTorchSheen = ctx.createRadialGradient(
      rightPillarX - 30, daisY + 35, 5,
      rightPillarX - 30, daisY + 45, 120
    );
    rTorchSheen.addColorStop(0, "rgba(255, 183, 77, 0.18)");
    rTorchSheen.addColorStop(1, "rgba(255, 112, 67, 0)");
    ctx.fillStyle = rTorchSheen;
    ctx.fillRect(rightPillarX - 150, daisY, W - (rightPillarX - 150), H - daisY);
    ctx.restore();

    // -------------------------------------------------------------------------
    // 9. READABILITY VIGNETTES (PRESERVES ENVIRONMENT WHILE KEEPING VESSELS CRISP)
    // -------------------------------------------------------------------------
    // Top Vignette behind Target Plaque and Navigation
    const topVignette = ctx.createLinearGradient(0, 0, 0, H * 0.22);
    topVignette.addColorStop(0, "rgba(2, 6, 8, 0.65)");
    topVignette.addColorStop(0.65, "rgba(2, 6, 8, 0.22)");
    topVignette.addColorStop(1, "rgba(2, 6, 8, 0)");
    ctx.fillStyle = topVignette;
    ctx.fillRect(0, 0, W, H * 0.22);

    // Ground Vignette behind the Vessels and Badges
    const vesselOverlayGrad = ctx.createLinearGradient(0, daisY - 140, 0, H);
    vesselOverlayGrad.addColorStop(0, "rgba(2, 6, 8, 0)");
    vesselOverlayGrad.addColorStop(0.4, "rgba(2, 6, 8, 0.24)");
    vesselOverlayGrad.addColorStop(1, "rgba(2, 6, 8, 0.48)");
    ctx.fillStyle = vesselOverlayGrad;
    ctx.fillRect(0, daisY - 140, W, H - (daisY - 140));

    // -------------------------------------------------------------------------
    // 10. FIVE LOCK SIGILS (LEVEL INDICATORS) IN CARVED STONE CARTOUCHE
    // -------------------------------------------------------------------------
    const gateW = Math.min(W * 0.78, 560);
    const gateX = W * 0.5 - gateW * 0.5 + pX * 0.35;
    const sigilY = H * 0.205 + pY * 0.2;

    ctx.save();
    // Translucent stone cartouche behind the 5 lock nodes
    ctx.fillStyle = "rgba(7, 18, 22, 0.65)";
    ctx.strokeStyle = "rgba(196, 154, 69, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(gateX + 24, sigilY - 18, gateW - 48, 36, 18);
    ctx.fill();
    ctx.stroke();

    for (let s = 0; s < 5; s++) {
      const sx = gateX + gateW * (0.16 + s * 0.17);
      const isSolved = game.stageStars[s] > 0;
      const isCurrent = s === game.stageIndex;

      ctx.save();
      ctx.translate(sx, sigilY);

      ctx.fillStyle = isSolved ? "#07202d" : "#0f1c28";
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isSolved ? "#00e5ff" : isCurrent ? "#f5c044" : "#243c50";
      ctx.lineWidth = isSolved || isCurrent ? 2 : 1;
      ctx.stroke();

      if (isSolved || isCurrent) {
        ctx.shadowColor = isSolved ? "#00e5ff" : "#f5c044";
        ctx.shadowBlur = 10;
        ctx.stroke();
      }

      ctx.fillStyle = isSolved ? "#00e5ff" : isCurrent ? "#f5c044" : "#6f889d";
      ctx.font = "bold 9px " + "Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(isSolved ? "✓" : String(s + 1), 0, 1);
      ctx.restore();
    }
    ctx.restore();

    // -------------------------------------------------------------------------
    // 11. GREAT MAHADWAR OPENING CINEMATIC (SACRED PORTAL AWAKENING)
    // -------------------------------------------------------------------------
    const doorOpen = game.cinematic ? game.cinematic.doorOpen : 0;
    if (doorOpen > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Radiant divine portal aura blooming from the circular mechanism core
      const portalGrad = ctx.createRadialGradient(
        dialCenterX, dialCenterY, 10,
        dialCenterX, dialCenterY, dialRadius * (1 + doorOpen * 1.5)
      );
      portalGrad.addColorStop(0, `rgba(255, 255, 255, ${doorOpen * 0.98})`);
      portalGrad.addColorStop(0.25, `rgba(128, 240, 255, ${doorOpen * 0.9})`);
      portalGrad.addColorStop(0.6, `rgba(0, 229, 255, ${doorOpen * 0.65})`);
      portalGrad.addColorStop(0.85, `rgba(0, 119, 182, ${doorOpen * 0.35})`);
      portalGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = portalGrad;
      ctx.beginPath();
      ctx.arc(dialCenterX, dialCenterY, dialRadius * (1 + doorOpen * 1.5), 0, Math.PI * 2);
      ctx.fill();

      // Expanding celestial light beam streaming outward across the sanctuary
      ctx.fillStyle = `rgba(180, 245, 255, ${doorOpen * 0.35})`;
      ctx.beginPath();
      ctx.moveTo(dialCenterX, dialCenterY);
      ctx.lineTo(-120, H + 120);
      ctx.lineTo(W + 120, H + 120);
      ctx.closePath();
      ctx.fill();

      // Pulsing celestial fan rays
      const numRays = 12;
      for (let r = 0; r < numRays; r++) {
        const angle = (Math.PI * 0.15) + (r / (numRays - 1)) * (Math.PI * 0.7);
        const rayLen = Math.max(W, H) * 1.35;
        ctx.strokeStyle = `rgba(200, 245, 255, ${doorOpen * 0.32})`;
        ctx.lineWidth = 14 * doorOpen;
        ctx.beginPath();
        ctx.moveTo(dialCenterX, dialCenterY);
        ctx.lineTo(dialCenterX + Math.cos(angle) * rayLen, dialCenterY + Math.sin(angle) * rayLen);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Draw an ancient Indian matka / urn (supports rotation and horizontal liquid)
  function drawMatka(v, level, maxCap, isSelected, shakeOffset, liftOffset, rotation = 0) {
    const x = v.x + shakeOffset;
    const y = v.y - liftOffset;
    const w = v.w;
    const h = v.h;

    // 1. Stone Platform Dais (Drawn at static base position)
    if (rotation === 0 && liftOffset < 5) {
      const daisW = w * 1.35;
      const daisH = 16;
      const daisGrad = ctx.createLinearGradient(x - daisW / 2, v.y, x + daisW / 2, v.y + daisH);
      daisGrad.addColorStop(0, "#0c1722");
      daisGrad.addColorStop(0.5, "#162838");
      daisGrad.addColorStop(1, "#0a131c");
      ctx.fillStyle = daisGrad;
      ctx.beginPath();
      ctx.roundRect(x - daisW / 2, v.y, daisW, daisH, [4, 4, 2, 2]);
      ctx.fill();
      ctx.strokeStyle = "#daa520";
      ctx.lineWidth = 1;
      ctx.stroke();

      if (level > 0) {
        ctx.fillStyle = "rgba(0, 229, 255, 0.12)";
        ctx.beginPath();
        ctx.ellipse(x, v.y + 8, daisW * 0.4, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      if (isSelected) {
        ctx.save();
        ctx.shadowColor = "#00e5ff";
        ctx.shadowBlur = 22;
        ctx.strokeStyle = "rgba(0, 229, 255, 0.9)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(x, v.y + 2, daisW * 0.52, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 2. Matka Body with Rotation Support
    ctx.save();
    ctx.translate(x, y);
    if (rotation !== 0) {
      // Rotate around the urn mouth/lip
      ctx.translate(0, -h);
      ctx.rotate(rotation);
      ctx.translate(0, h);
    }

    const neckY = -h * 0.78;
    const neckW = w * 0.55;
    const rimY = -h;
    const rimW = w * 0.68;
    const bellyY = -h * 0.38;
    const bellyW = w;
    const baseW = w * 0.65;

    // Create Path for Urn Silhouette
    function pathUrn() {
      ctx.beginPath();
      ctx.moveTo(-baseW / 2, 0);
      ctx.bezierCurveTo(-bellyW * 0.65, -h * 0.15, -bellyW * 0.65, bellyY, -bellyW / 2, bellyY);
      ctx.bezierCurveTo(-bellyW * 0.45, -h * 0.65, -neckW / 2, neckY * 0.9, -neckW / 2, neckY);
      ctx.lineTo(-rimW / 2, rimY);
      ctx.lineTo(rimW / 2, rimY);
      ctx.lineTo(neckW / 2, neckY);
      ctx.bezierCurveTo(neckW / 2, neckY * 0.9, bellyW * 0.45, -h * 0.65, bellyW / 2, bellyY);
      ctx.bezierCurveTo(bellyW * 0.65, bellyY, bellyW * 0.65, -h * 0.15, baseW / 2, 0);
      ctx.closePath();
    }

    pathUrn();

    // Clip to Inside of Glass Urn for Liquid
    ctx.save();
    ctx.clip();

    ctx.fillStyle = "rgba(10, 26, 38, 0.38)";
    ctx.fill();

    // WATER FILL: Height proportional to level / capacity
    const waterFraction = Math.max(0, Math.min(1.0, level / maxCap));
    if (waterFraction > 0.001) {
      const waterHeight = h * waterFraction;
      const waterTopY = -waterHeight;

      if (rotation === 0) {
        // Upright Vessel: Standard Wave Surface
        const waterGrad = ctx.createLinearGradient(0, waterTopY, 0, 0);
        waterGrad.addColorStop(0, "#48cae4");
        waterGrad.addColorStop(0.3, "#00b4d8");
        waterGrad.addColorStop(0.8, "#0077b6");
        waterGrad.addColorStop(1, "#03045e");
        ctx.fillStyle = waterGrad;

        const time = performance.now() * 0.004;
        ctx.beginPath();
        ctx.moveTo(-w, 0);
        ctx.lineTo(-w, waterTopY);
        const waveSegments = 16;
        for (let i = 0; i <= waveSegments; i++) {
          const wx = -w + (i / waveSegments) * (w * 2);
          const wy = waterTopY + Math.sin(time + i * 0.8) * 2.2;
          ctx.lineTo(wx, wy);
        }
        ctx.lineTo(w, 0);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "rgba(180, 245, 255, 0.85)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Small rising bubbles
        ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
        for (let b = 0; b < 3; b++) {
          const bx = Math.sin(time * 0.6 + b * 2) * (w * 0.25);
          const by = -(((time * 25 + b * 40) % (waterHeight - 8)) + 4);
          ctx.beginPath();
          ctx.arc(bx, by, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Tilted Vessel: The water inside the tilted source stays HORIZONTAL in world space!
        ctx.save();
        // Counteract local rotation around mouth to draw liquid strictly horizontal in world space
        ctx.translate(0, -h);
        ctx.rotate(-rotation);
        ctx.translate(0, h);

        const waterGrad = ctx.createLinearGradient(0, waterTopY, 0, 0);
        waterGrad.addColorStop(0, "#48cae4");
        waterGrad.addColorStop(0.35, "#00b4d8");
        waterGrad.addColorStop(1, "#03045e");
        ctx.fillStyle = waterGrad;

        ctx.fillRect(-w * 3, waterTopY, w * 6, h * 3);
        ctx.restore();
      }
    }

    ctx.restore(); // Exit water clip

    // Glass Vessel Shell & Outlines
    pathUrn();
    ctx.strokeStyle = isSelected
      ? "rgba(0, 229, 255, 0.95)"
      : "rgba(144, 202, 249, 0.55)";
    ctx.lineWidth = isSelected ? 2.5 : 1.5;
    ctx.stroke();

    // Specular Reflection Highlight
    ctx.beginPath();
    ctx.moveTo(-bellyW * 0.38, -h * 0.2);
    ctx.bezierCurveTo(-bellyW * 0.42, bellyY, -neckW * 0.4, -h * 0.6, -neckW * 0.38, neckY * 0.95);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Faint measurement tick marks
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 1;
    for (let t = 1; t < maxCap; t++) {
      const ty = -(h * (t / maxCap));
      ctx.beginPath();
      ctx.moveTo(neckW * 0.3, ty);
      ctx.lineTo(neckW * 0.42, ty);
      ctx.stroke();
    }

    // Gold Trim Bands on neck
    ctx.strokeStyle = "#daa520";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-neckW / 2, neckY);
    ctx.lineTo(neckW / 2, neckY);
    ctx.stroke();

    // Top Rim
    ctx.fillStyle = "#1e364a";
    ctx.beginPath();
    ctx.ellipse(0, rimY, rimW * 0.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#daa520";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore(); // Return to world coordinates

    // 3. CAPACITY & CURRENT LEVEL PLAQUES (Drawn upright above/below)
    if (rotation === 0) {
      const plaqueY = y - h - 34;
      ctx.save();
      ctx.font = "bold 11px " + "Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const capText = `CAP: ${maxCap}L`;
      const capTxtW = ctx.measureText(capText).width + 16;
      ctx.fillStyle = "rgba(10, 22, 33, 0.9)";
      ctx.beginPath();
      ctx.roundRect(x - capTxtW / 2, plaqueY - 9, capTxtW, 18, 9);
      ctx.fill();
      ctx.strokeStyle = "rgba(245, 192, 68, 0.6)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#ffd54f";
      ctx.fillText(capText, x, plaqueY);

      // Amount label ("7 / 14")
      const lvlText = `${Math.round(level)} / ${maxCap}`;
      const lvlTxtW = ctx.measureText(lvlText).width + 18;
      const lvlY = y - h - 14;

      ctx.font = "bold 13px system-ui, sans-serif";
      ctx.fillStyle = isSelected
        ? "rgba(0, 229, 255, 0.25)"
        : "rgba(6, 17, 26, 0.85)";
      ctx.beginPath();
      ctx.roundRect(x - lvlTxtW / 2, lvlY - 10, lvlTxtW, 20, 10);
      ctx.fill();
      ctx.strokeStyle = isSelected ? "#00e5ff" : "#48cae4";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.fillText(lvlText, x, lvlY + 1);

      // Vessel Name (A, B, C)
      const letter = ["A", "B", "C"][v.index];
      ctx.font = "bold 12px " + "Georgia, serif";
      ctx.fillStyle = "rgba(245, 192, 68, 0.9)";
      ctx.fillText(`VESSEL ${letter}`, x, y + 26);
      ctx.restore();
    }
  }

  // Draw smooth curved water stream during pour
  function drawPourStream(anim, vLayout) {
    const srcV = vLayout[anim.from];
    const dstV = vLayout[anim.to];

    const tiltDir = dstV.x > srcV.x ? 1 : -1;
    const lipX = anim.srcX + tiltDir * (srcV.w * 0.35);
    const lipY = anim.srcY - srcV.h;

    const dstMouthX = dstV.x;
    const dstMouthY = dstV.y - dstV.h;

    const midX = (lipX + dstMouthX) * 0.5;
    const midY = Math.min(lipY, dstMouthY) - 18;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    // Parabolic water stream
    ctx.strokeStyle = "rgba(0, 229, 255, 0.85)";
    ctx.lineWidth = 6.5 * anim.streamWidth;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lipX, lipY);
    ctx.quadraticCurveTo(midX, midY, dstMouthX, dstMouthY);
    ctx.stroke();

    // White highlight ribbon
    ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
    ctx.lineWidth = 2.5 * anim.streamWidth;
    ctx.stroke();

    // Splash droplets & ripple at destination mouth
    if (anim.streamWidth > 0.2) {
      ctx.fillStyle = "rgba(180, 245, 255, 0.85)";
      for (let sp = 0; sp < 4; sp++) {
        const ang = Math.random() * Math.PI * 2;
        const r = Math.random() * 12 * anim.streamWidth;
        ctx.beginPath();
        ctx.arc(dstMouthX + Math.cos(ang) * r, dstMouthY + Math.sin(ang) * r * 0.45, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ripple ring on destination rim
      ctx.strokeStyle = "rgba(0, 229, 255, 0.5)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(dstMouthX, dstMouthY, dstV.w * 0.32, 4, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawAtmosphere() {
    // 1. Drifting Mist
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    mistParticles.forEach((m) => {
      m.x += m.vx;
      m.y += m.vy;
      if (m.x < -100) m.x = W + 100;
      if (m.x > W + 100) m.x = -100;
      if (m.y < 0) m.y = H;
      if (m.y > H) m.y = 0;

      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
      g.addColorStop(0, `rgba(0, 229, 255, ${m.alpha})`);
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Glowing Fireflies
    const t = performance.now() * 0.003;
    fireflies.forEach((f) => {
      f.x += f.vx;
      f.y += f.vy;
      if (f.x < 0) f.x = W;
      if (f.x > W) f.x = 0;
      if (f.y < 0) f.y = H;
      if (f.y > H) f.y = 0;

      const pulse = Math.sin(t + f.phase) * 0.5 + 0.5;
      if (pulse > 0.1) {
        ctx.fillStyle = `rgba(255, 235, 150, ${pulse * 0.8})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();
  }

  // ===========================================================================
  // MAIN ANIMATION LOOP
  // ===========================================================================
  const game = new GameSession();
  window.game = game;
  let lastFrameTime = performance.now();

  function renderLoop(currentTime) {
    requestAnimationFrame(renderLoop);

    const delta = Math.min(0.1, (currentTime - lastFrameTime) / 1000);
    lastFrameTime = currentTime;

    // Smooth parallax interpolation
    parallaxX += (targetParallaxX - parallaxX) * Math.min(1.0, delta * 3.5);
    parallaxY += (targetParallaxY - parallaxY) * Math.min(1.0, delta * 3.5);

    // Decrement shake timers
    for (let i = 0; i < 3; i++) {
      if (game.vesselShakes[i] > 0) {
        game.vesselShakes[i] = Math.max(0, game.vesselShakes[i] - delta);
      }
    }

    // Smooth lift target interpolation
    for (let i = 0; i < 3; i++) {
      const isSel = game.selectedVessel === i;
      const targetLift = isSel ? 24 : 0;
      game.vesselLifts[i] += (targetLift - game.vesselLifts[i]) * Math.min(1.0, delta * 12);
    }

    // 1. Clear Screen
    ctx.clearRect(0, 0, W, H);

    // 2. Draw Temple Sanctuary & Mahadwar
    drawTempleBackground();

    // 3. Compute Vessels Layout
    const layout = computeVesselLayout();

    // 4. Update Pour Animation if running
    let activePourInfo = null;
    if (game.pourAnim) {
      const p = game.pourAnim;
      const progress = Math.min(1.0, (currentTime - p.startTime) / p.duration);

      const srcV = layout[p.from];
      const dstV = layout[p.to];
      const tiltDir = dstV.x > srcV.x ? 1 : -1;
      const maxTilt = (Math.PI / 180) * 62 * tiltDir; // 62 degrees rotation

      // Target position for source mouth: just beside and above destination mouth
      const destMouthX = dstV.x - tiltDir * (dstV.w * 0.45 + srcV.w * 0.35);
      const destMouthY = dstV.y - (dstV.h - srcV.h) + 10;

      if (progress < 0.25) {
        // Phase 1: Lift, translate and rotate toward destination
        const t1 = progress / 0.25;
        const ease1 = Math.sin(t1 * Math.PI * 0.5);

        activePourInfo = {
          from: p.from,
          to: p.to,
          srcX: srcV.x + (destMouthX - srcV.x) * ease1,
          srcY: srcV.y - (srcV.y - destMouthY) * ease1,
          rotation: maxTilt * ease1,
          streamWidth: 0
        };
        game.visualLevels = p.startLevels.slice();
      } else if (progress < 0.8) {
        // Phase 2: Water stream pours; levels smoothly transfer
        const t2 = (progress - 0.25) / 0.55;
        const streamWidth = Math.sin(t2 * Math.PI);

        activePourInfo = {
          from: p.from,
          to: p.to,
          srcX: destMouthX,
          srcY: destMouthY,
          rotation: maxTilt,
          streamWidth
        };

        game.visualLevels[p.from] = p.startLevels[p.from] + (p.targetLevels[p.from] - p.startLevels[p.from]) * t2;
        game.visualLevels[p.to] = p.startLevels[p.to] + (p.targetLevels[p.to] - p.startLevels[p.to]) * t2;
      } else {
        // Phase 3: Rotate back upright and return to dais
        const t3 = (progress - 0.8) / 0.2;
        const ease3 = Math.sin(t3 * Math.PI * 0.5);

        activePourInfo = {
          from: p.from,
          to: p.to,
          srcX: destMouthX + (srcV.x - destMouthX) * ease3,
          srcY: destMouthY + (srcV.y - destMouthY) * ease3,
          rotation: maxTilt * (1 - ease3),
          streamWidth: 0
        };
        game.visualLevels = p.targetLevels.slice();
      }

      if (progress >= 1.0) {
        game.onPourAnimationComplete();
      }
    }

    // 5. Update Mahadwar Opening Cinematic
    if (game.cinematic) {
      const c = game.cinematic;
      const progress = Math.min(1.0, (currentTime - c.startTime) / c.duration);
      c.doorOpen = Math.min(1.0, Math.pow(progress, 1.8));

      // Streaming celestial sparkles from portal
      if (Math.random() < 0.65) {
        sparkleParticles.push({
          x: W / 2 + (Math.random() - 0.5) * 220,
          y: H * 0.42 + (Math.random() - 0.5) * 160,
          vx: (Math.random() - 0.5) * 3.5,
          vy: -Math.random() * 3.5 - 1.2,
          life: 1.0
        });
      }
    }

    // 6. Draw Matkas: Draw non-moving vessels first, then moving source IN FRONT
    const movingIndex = activePourInfo ? activePourInfo.from : -1;

    layout.forEach((v, i) => {
      if (i === movingIndex) return; // Draw moving vessel last (in front)

      const shake = game.vesselShakes[i] > 0 ? Math.sin(game.vesselShakes[i] * 50) * 8 : 0;
      const lift = game.vesselLifts[i];

      drawMatka(
        v,
        game.visualLevels[i],
        v.cap,
        game.selectedVessel === i,
        shake,
        lift,
        0
      );
    });

    // Draw active water stream between vessels
    if (activePourInfo && activePourInfo.streamWidth > 0.05) {
      drawPourStream(activePourInfo, layout);
    }

    // Draw moving source vessel IN FRONT
    if (movingIndex !== -1 && activePourInfo) {
      const v = layout[movingIndex];
      const customV = { ...v, x: activePourInfo.srcX, y: activePourInfo.srcY };
      drawMatka(
        customV,
        game.visualLevels[movingIndex],
        v.cap,
        false,
        0,
        0,
        activePourInfo.rotation
      );
    }

    // 7. Atmosphere (Mist & Fireflies)
    drawAtmosphere();

    // 8. Sparkle Particles during Cinematic
    for (let sp = sparkleParticles.length - 1; sp >= 0; sp--) {
      const p = sparkleParticles[sp];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= delta * 0.65;
      if (p.life <= 0) {
        sparkleParticles.splice(sp, 1);
      } else {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = `rgba(0, 229, 255, ${p.life})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.8 * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  requestAnimationFrame(renderLoop);

  // ===========================================================================
  // ANIMATED DEMO IN RULES MODAL
  // ===========================================================================
  const demoCanvas = document.getElementById("demoCanvas");
  if (demoCanvas) {
    const dCtx = demoCanvas.getContext("2d");

    function renderDemo(time) {
      requestAnimationFrame(renderDemo);
      const dw = demoCanvas.width;
      const dh = demoCanvas.height;
      dCtx.clearRect(0, 0, dw, dh);

      // Background
      dCtx.fillStyle = "#06121c";
      dCtx.fillRect(0, 0, dw, dh);

      // 4.8s seamless animation cycle
      const cycle = (time % 4800) / 1000;

      let sLevel = 7;
      let dLevel = 2;
      let tilt = 0;
      let isStreaming = false;

      let sLabel = "Source: 7L";
      let dLabel = "Destination: 5L (already holds 2L)";

      if (cycle < 1.0) {
        // Phase 1: Initial state
        sLevel = 7;
        dLevel = 2;
        tilt = 0;
        sLabel = "Source: 7L";
        dLabel = "Dest: 2L / 5L";
      } else if (cycle < 2.8) {
        // Phase 2: Tilting & pouring 3L
        const p = (cycle - 1.0) / 1.8;
        const ease = p * p * (3 - 2 * p);
        tilt = Math.sin(p * Math.PI) * 0.58;
        sLevel = 7 - 3 * ease;
        dLevel = 2 + 3 * ease;
        isStreaming = true;
        sLabel = `Source: ${sLevel.toFixed(1)}L`;
        dLabel = `Dest: ${dLevel.toFixed(1)}L / 5L`;
      } else {
        // Phase 3: Pour complete (dest is full 5L, source keeps 4L)
        sLevel = 4;
        dLevel = 5;
        tilt = 0;
        sLabel = "Source: 4L";
        dLabel = "Dest: 5L (FULL)";
      }

      // Geometry coordinates
      const sX = 72;
      const sY = 82;
      const sW = 46;
      const sH = 60;

      const dX = 208;
      const dY = 82;
      const dW = 44;
      const dH = 50;

      // Draw Dais for both vessels
      dCtx.fillStyle = "#101d29";
      dCtx.strokeStyle = "#daa520";
      dCtx.lineWidth = 1;
      dCtx.fillRect(sX - sW * 0.65, sY, sW * 1.3, 8);
      dCtx.strokeRect(sX - sW * 0.65, sY, sW * 1.3, 8);
      dCtx.fillRect(dX - dW * 0.65, dY, dW * 1.3, 8);
      dCtx.strokeRect(dX - dW * 0.65, dY, dW * 1.3, 8);

      // Draw Destination Vessel (dX, dY)
      dCtx.save();
      dCtx.translate(dX, dY);
      // Fluid Fill
      const dFillRatio = dLevel / 5;
      const dWaterH = (dH - 6) * dFillRatio;
      dCtx.fillStyle = dLevel >= 4.9 ? "#00e5ff" : "#00b4d8";
      dCtx.fillRect(-dW / 2 + 2, -dWaterH, dW - 4, dWaterH);

      // Shell Outline
      dCtx.strokeStyle = dLevel >= 4.9 ? "#00e5ff" : "#48cae4";
      dCtx.lineWidth = dLevel >= 4.9 ? 2.5 : 1.5;
      if (dLevel >= 4.9) {
        dCtx.shadowColor = "#00e5ff";
        dCtx.shadowBlur = 12;
      }
      dCtx.strokeRect(-dW / 2, -dH, dW, dH);
      // Brass rim
      dCtx.fillStyle = "#ffd54f";
      dCtx.fillRect(-dW * 0.55, -dH - 2, dW * 1.1, 4);
      dCtx.restore();

      // Draw Source Vessel (sX, sY) with tilt around mouth
      dCtx.save();
      dCtx.translate(sX, sY);
      dCtx.translate(0, -sH);
      dCtx.rotate(tilt);
      dCtx.translate(0, sH);

      // Fluid Fill
      const sFillRatio = sLevel / 7;
      const sWaterH = (sH - 6) * sFillRatio;
      dCtx.fillStyle = "#00b4d8";
      dCtx.fillRect(-sW / 2 + 2, -sWaterH, sW - 4, sWaterH);

      // Shell Outline
      dCtx.strokeStyle = "#48cae4";
      dCtx.lineWidth = 1.5;
      dCtx.strokeRect(-sW / 2, -sH, sW, sH);
      // Brass rim
      dCtx.fillStyle = "#ffd54f";
      dCtx.fillRect(-sW * 0.55, -sH - 2, sW * 1.1, 4);
      dCtx.restore();

      // Draw Water Pour Stream during tilting phase
      if (isStreaming) {
        dCtx.save();
        dCtx.beginPath();
        const startX = sX + 22;
        const startY = sY - sH + 6;
        const endX = dX;
        const endY = dY - dH + 6;
        const ctrlX = (startX + endX) / 2;
        const ctrlY = Math.min(startY, endY) - 18;

        dCtx.moveTo(startX, startY);
        dCtx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        dCtx.strokeStyle = "#00e5ff";
        dCtx.lineWidth = 4;
        dCtx.shadowColor = "#00e5ff";
        dCtx.shadowBlur = 8;
        dCtx.stroke();

        dCtx.strokeStyle = "#ffffff";
        dCtx.lineWidth = 1.8;
        dCtx.stroke();
        dCtx.restore();
      }

      // Draw Labels
      dCtx.font = "bold 11px system-ui, sans-serif";
      dCtx.textAlign = "center";
      dCtx.fillStyle = "#ffea85";
      dCtx.fillText(sLabel, sX, sY + 22);

      dCtx.fillStyle = dLevel >= 4.9 ? "#00e5ff" : "#ffea85";
      dCtx.fillText(dLabel, dX, sY + 22);
    }
    requestAnimationFrame(renderDemo);
  }
})();
