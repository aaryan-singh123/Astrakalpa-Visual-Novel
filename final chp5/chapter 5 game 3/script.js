/**
 * ASTRAKALP - The Unveiled Celestial Paheli
 * Riddle Answer Submission Page Controller
 * Vanilla JavaScript (ES6+), Web Audio API, Canvas Particle System
 */

(function () {
  'use strict';

  // =========================================================================
  // Target Riddle & Validation Config
  // =========================================================================
  const TARGET_ANSWER = "IF ASTRAS ARE FORCED TOGETHER THEIR ENERGIES MAY CLASH WITH ONE ANOTHER";

  // DOM Elements
  const answerTextarea = document.getElementById('player-answer-input');
  const submitBtn = document.getElementById('submit-answer-btn');
  const clearBtn = document.getElementById('clear-btn');
  const backBtn = document.getElementById('back-to-game-btn');
  const charCounter = document.getElementById('char-counter');
  const feedbackBanner = document.getElementById('status-announcement');
  const feedbackTitle = document.getElementById('feedback-title');
  const feedbackSubtext = document.getElementById('feedback-subtext');
  const feedbackIcon = document.getElementById('feedback-icon');
  const nextChapterContainer = document.getElementById('next-chapter-container');
  const nextChapterBtn = document.getElementById('next-chapter-btn');
  const sanctumFrame = document.getElementById('sanctum-frame');
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  const soundIconOn = document.getElementById('sound-icon-on');
  const soundIconOff = document.getElementById('sound-icon-off');

  // Cipher Inscription Element
  const cipherDisplay = document.getElementById('riddle-cipher-display');

  // Modal elements
  const modalBackdrop = document.getElementById('game-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalMessage = document.getElementById('modal-message');
  const modalConfirmBtn = document.getElementById('modal-confirm-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const modalIcon = document.getElementById('modal-icon');

  // Game state
  let isAnswerSolved = false;
  let audioMuted = false;
  let audioCtx = null;

  // =========================================================================
  // String Normalization (Case-insensitive, strip punctuation & extra spaces)
  // =========================================================================
  function normalizeText(text) {
    if (!text) return '';
    return text
      .toUpperCase()
      .replace(/[^A-Z0-9\s]/g, ' ') // Strip punctuation/symbols to whitespace
      .trim()
      .replace(/\s+/g, ' ');        // Collapse consecutive whitespaces
  }

  // =========================================================================
  // Web Audio API Synthesizer (Zero asset dependencies)
  // =========================================================================
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playSound(type) {
    if (audioMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (type === 'type') {
      // Soft crystalline click/resonance
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800 + Math.random() * 200, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } 
    else if (type === 'success') {
      // Celestial harmonic major chord (C5 - G5 - C6 - E6) with bell decay
      const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        gain.gain.setValueAtTime(0, now + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.06 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 2.2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 2.3);
      });
    } 
    else if (type === 'error') {
      // Mystical low warning stone resonance
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(85, now + 0.45);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, now);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.5);
    } 
    else if (type === 'click') {
      // Crisp temple seal pulse
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.1);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  }

  // =========================================================================
  // Ambient Canvas Particles (Stardust & Floating Mana)
  // =========================================================================
  const ambientCanvas = document.getElementById('ambient-canvas');
  const ambientCtx = ambientCanvas.getContext('2d');
  let ambientParticles = [];
  const PARTICLE_COUNT = 45;

  function resizeAmbientCanvas() {
    ambientCanvas.width = window.innerWidth;
    ambientCanvas.height = window.innerHeight;
  }

  class AmbientParticle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * ambientCanvas.width;
      this.y = initial ? Math.random() * ambientCanvas.height : ambientCanvas.height + 15;
      this.size = Math.random() * 2.2 + 0.8;
      this.speedY = Math.random() * 0.45 + 0.15;
      this.speedX = (Math.random() - 0.5) * 0.25;
      this.baseAlpha = Math.random() * 0.45 + 0.25;
      this.pulseSpeed = Math.random() * 0.02 + 0.01;
      this.pulseOffset = Math.random() * Math.PI * 2;
      this.color = Math.random() > 0.4 ? 'rgba(0, 240, 255,' : 'rgba(103, 232, 249,';
    }

    update(time) {
      this.y -= this.speedY;
      this.x += this.speedX;
      if (this.y < -20 || this.x < -20 || this.x > ambientCanvas.width + 20) {
        this.reset();
      }
      this.alpha = this.baseAlpha + Math.sin(time * this.pulseSpeed + this.pulseOffset) * 0.2;
      this.alpha = Math.max(0.05, Math.min(0.9, this.alpha));
    }

    draw() {
      ambientCtx.save();
      ambientCtx.beginPath();
      ambientCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ambientCtx.fillStyle = `${this.color}${this.alpha})`;
      ambientCtx.shadowBlur = 10;
      ambientCtx.shadowColor = '#00f0ff';
      ambientCtx.fill();
      ambientCtx.restore();
    }
  }

  function initAmbientParticles() {
    resizeAmbientCanvas();
    ambientParticles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      ambientParticles.push(new AmbientParticle());
    }
  }

  let lastTime = 0;
  function animateAmbient(time) {
    ambientCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
    for (const p of ambientParticles) {
      p.update(time * 0.001);
      p.draw();
    }
    requestAnimationFrame(animateAmbient);
  }

  // =========================================================================
  // Celebration Canvas Particles (Golden Solar & Cyan Astral Burst)
  // =========================================================================
  const celebCanvas = document.getElementById('celebration-canvas');
  const celebCtx = celebCanvas.getContext('2d');
  let celebrationParticles = [];

  function resizeCelebCanvas() {
    celebCanvas.width = window.innerWidth;
    celebCanvas.height = window.innerHeight;
  }

  class BurstParticle {
    constructor(originX, originY) {
      this.x = originX;
      this.y = originY;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - Math.random() * 2;
      this.gravity = 0.12;
      this.drag = 0.96;
      this.size = Math.random() * 4 + 2;
      this.life = 1;
      this.decay = Math.random() * 0.015 + 0.008;
      this.isGold = Math.random() > 0.45;
      this.color = this.isGold ? '#ffd700' : '#00f0ff';
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.2;
    }

    update() {
      this.vx *= this.drag;
      this.vy = this.vy * this.drag + this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotSpeed;
      this.life -= this.decay;
    }

    draw() {
      if (this.life <= 0) return;
      celebCtx.save();
      celebCtx.translate(this.x, this.y);
      celebCtx.rotate(this.rotation);
      celebCtx.globalAlpha = Math.max(0, this.life);
      celebCtx.fillStyle = this.color;
      celebCtx.shadowBlur = 12;
      celebCtx.shadowColor = this.color;

      if (this.isGold) {
        // 4-point star for Vedic celestial gold
        celebCtx.beginPath();
        for (let i = 0; i < 4; i++) {
          celebCtx.lineTo(Math.cos((i * Math.PI) / 2) * this.size * 2, Math.sin((i * Math.PI) / 2) * this.size * 2);
          celebCtx.lineTo(Math.cos((i * Math.PI) / 2 + Math.PI / 4) * (this.size * 0.6), Math.sin((i * Math.PI) / 2 + Math.PI / 4) * (this.size * 0.6));
        }
        celebCtx.closePath();
        celebCtx.fill();
      } else {
        // Glowing cyan circle or diamond
        celebCtx.beginPath();
        celebCtx.arc(0, 0, this.size, 0, Math.PI * 2);
        celebCtx.fill();
      }
      celebCtx.restore();
    }
  }

  function triggerCelebrationParticles() {
    const rect = sanctumFrame.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height * 0.4;

    for (let i = 0; i < 90; i++) {
      celebrationParticles.push(new BurstParticle(originX, originY));
    }
  }

  function animateCelebration() {
    if (celebrationParticles.length > 0) {
      celebCtx.clearRect(0, 0, celebCanvas.width, celebCanvas.height);
      for (let i = celebrationParticles.length - 1; i >= 0; i--) {
        const p = celebrationParticles[i];
        p.update();
        p.draw();
        if (p.life <= 0) {
          celebrationParticles.splice(i, 1);
        }
      }
    }
    requestAnimationFrame(animateCelebration);
  }

  // =========================================================================
  // Answer Validation Handler
  // =========================================================================
  function validateAnswer() {
    playSound('click');
    const rawInput = answerTextarea.value;
    const cleanInput = normalizeText(rawInput);
    const cleanTarget = normalizeText(TARGET_ANSWER);

    if (!cleanInput) {
      // Empty input: gentle warning
      showError("THE MESSAGE REMAINS HIDDEN.", "The decoded message is incomplete. Try again.");
      return;
    }

    if (cleanInput === cleanTarget) {
      // SUCCESS!
      handleSuccess();
    } else {
      // INCORRECT!
      handleFailure();
    }
  }

  function handleSuccess() {
    isAnswerSolved = true;
    playSound('success');

    // UI Updates per requirements:
    // Display "ANCIENT WISDOM RESTORED!"
    feedbackTitle.textContent = "ANCIENT WISDOM RESTORED!";
    // Display success message: "You have successfully decoded the celestial message."
    feedbackSubtext.textContent = "You have successfully decoded the celestial message.";
    feedbackIcon.textContent = "✦";

    feedbackBanner.className = 'feedback-banner success';
    feedbackBanner.classList.remove('hidden');

    // Transform sanctum glow to celestial gold
    sanctumFrame.style.boxShadow = '0 0 55px rgba(255, 215, 0, 0.4), inset 0 0 30px rgba(0, 240, 255, 0.15)';
    sanctumFrame.style.borderColor = 'rgba(255, 215, 0, 0.6)';

    // Awaken cipher words with golden solar radiance
    const words = document.querySelectorAll('.cipher-word');
    words.forEach(w => {
      w.style.borderColor = 'rgba(255, 215, 0, 0.8)';
      w.style.color = '#fef08a';
      w.style.textShadow = '0 0 14px rgba(255, 215, 0, 0.7)';
      w.style.background = 'rgba(255, 215, 0, 0.14)';
    });

    // Trigger golden and cyan particles
    triggerCelebrationParticles();
    // Additional secondary burst
    setTimeout(triggerCelebrationParticles, 350);

    // Unlock Continue Destiny button only upon verified correct answer
    if (nextChapterBtn) {
      nextChapterBtn.disabled = false;
      nextChapterBtn.classList.remove('locked');
      nextChapterBtn.setAttribute('aria-disabled', 'false');
      const destinyLockIcon = document.getElementById('destiny-lock-icon');
      if (destinyLockIcon) {
        destinyLockIcon.textContent = '⚡';
      }
    }

    if (nextChapterContainer) {
      nextChapterContainer.classList.remove('hidden');
    }

    // Save state in localStorage for session persistence
    try {
      localStorage.setItem('astrakalp_riddle_solved', 'true');
      localStorage.setItem('astrakalp_active_chapter', '4');
    } catch (e) {
      // ignore in restricted environments
    }

    // Dispatch custom game event for parent engine integration
    if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp5-g3');
    window.dispatchEvent(new CustomEvent('astrakalp:riddleSolved', {
      detail: {
        riddle: TARGET_ANSWER,
        timestamp: Date.now()
      }
    }));
  }

  function handleFailure() {
    playSound('error');

    // UI Updates per requirements:
    // Display "THE MESSAGE REMAINS HIDDEN."
    // Show a subtle red glow.
    // Display: "The decoded message is incomplete. Try again."
    // Keep the player on the same page.
    feedbackTitle.textContent = "THE MESSAGE REMAINS HIDDEN.";
    feedbackSubtext.textContent = "The decoded message is incomplete. Try again.";
    feedbackIcon.textContent = "❖";

    feedbackBanner.className = 'feedback-banner error';
    feedbackBanner.classList.remove('hidden');

    // Subtle red pulse on sanctum frame
    sanctumFrame.style.boxShadow = '0 0 45px rgba(239, 68, 68, 0.4), inset 0 0 20px rgba(239, 68, 68, 0.1)';
    sanctumFrame.style.borderColor = 'rgba(239, 68, 68, 0.5)';

    setTimeout(() => {
      if (!isAnswerSolved) {
        sanctumFrame.style.boxShadow = '';
        sanctumFrame.style.borderColor = '';
      }
    }, 1800);

    answerTextarea.focus();
  }

  function showError(title, message) {
    playSound('error');
    feedbackTitle.textContent = title;
    feedbackSubtext.textContent = message;
    feedbackIcon.textContent = "❖";

    feedbackBanner.className = 'feedback-banner error';
    feedbackBanner.classList.remove('hidden');
    answerTextarea.focus();
  }

  // =========================================================================
  // Input Events & Counter
  // =========================================================================
  answerTextarea.addEventListener('input', function () {
    const len = this.value.length;
    charCounter.textContent = `${len} rune${len === 1 ? '' : 's'} entered`;
    
    // Play light typing rune whisper
    if (len > 0) {
      playSound('type');
    }

    // Reset error banner on typing if it was previously in error state
    if (feedbackBanner.classList.contains('error')) {
      feedbackBanner.classList.add('hidden');
      sanctumFrame.style.boxShadow = '';
      sanctumFrame.style.borderColor = '';
    }

    // Re-lock if user changes answer text
    if (isAnswerSolved) {
      isAnswerSolved = false;
      if (nextChapterBtn) {
        nextChapterBtn.disabled = true;
        nextChapterBtn.classList.add('locked');
        nextChapterBtn.setAttribute('aria-disabled', 'true');
        const destinyLockIcon = document.getElementById('destiny-lock-icon');
        if (destinyLockIcon) {
          destinyLockIcon.textContent = '🔒';
        }
      }
    }
  });

  // Enter / Cmd+Enter shortcut to submit
  answerTextarea.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      validateAnswer();
    }
  });

  // Clear button handler
  clearBtn.addEventListener('click', function () {
    playSound('click');
    answerTextarea.value = '';
    charCounter.textContent = '0 runes entered';
    if (feedbackBanner.classList.contains('error')) {
      feedbackBanner.classList.add('hidden');
    }
    // Re-lock Continue Destiny
    isAnswerSolved = false;
    if (nextChapterBtn) {
      nextChapterBtn.disabled = true;
      nextChapterBtn.classList.add('locked');
      nextChapterBtn.setAttribute('aria-disabled', 'true');
      const destinyLockIcon = document.getElementById('destiny-lock-icon');
      if (destinyLockIcon) {
        destinyLockIcon.textContent = '🔒';
      }
    }
    answerTextarea.focus();
  });

  submitBtn.addEventListener('click', validateAnswer);

  // =========================================================================
  // Navigation & Modals (Back to Game & Continue Destiny)
  // =========================================================================
  function showModal(title, message, iconText, onConfirm) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalIcon.textContent = iconText || '❖';
    modalBackdrop.classList.remove('hidden');

    const handleConfirm = () => {
      modalBackdrop.classList.add('hidden');
      modalConfirmBtn.removeEventListener('click', handleConfirm);
      modalCancelBtn.removeEventListener('click', handleCancel);
      if (typeof onConfirm === 'function') onConfirm();
    };

    const handleCancel = () => {
      modalBackdrop.classList.add('hidden');
      modalConfirmBtn.removeEventListener('click', handleConfirm);
      modalCancelBtn.removeEventListener('click', handleCancel);
    };

    modalConfirmBtn.addEventListener('click', handleConfirm);
    modalCancelBtn.addEventListener('click', handleCancel);
  }

  backBtn.addEventListener('click', function () {
    playSound('click');
    // Dispatch game event for integration
    window.dispatchEvent(new CustomEvent('astrakalp:backToGame'));

    if (window.AstrakalpGame && typeof window.AstrakalpGame.onBackToGame === 'function') {
      window.AstrakalpGame.onBackToGame();
      return;
    }

    // Standalone fallback modal / history navigation
    showModal(
      'RETURN TO SANCTUARY',
      'Do you wish to step back to the trial chamber and preserve your inscription state?',
      '←',
      () => {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          showModal(
            'SANCTUM PORTAL',
            'Portal linked to ASTRAKALP Hub. In full game mode, this navigates to the previous trial map.',
            '❖'
          );
        }
      }
    );
  });

  nextChapterBtn.addEventListener('click', function (e) {
    if (!isAnswerSolved || nextChapterBtn.disabled || nextChapterBtn.classList.contains('locked')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      playSound('error');
      return false;
    }
    playSound('click');
    // Dispatch game event for integration
    window.dispatchEvent(new CustomEvent('astrakalp:nextChapter', {
      detail: {
        chapter: 4,
        chapterName: 'SANCTUM OF CLASHING ENERGIES',
        timestamp: Date.now()
      }
    }));

    if (window.AstrakalpGame && typeof window.AstrakalpGame.onNextChapter === 'function') {
      window.AstrakalpGame.onNextChapter(4);
      return;
    }

    // Navigate to next chapter page
    window.location.href = 'next.html';
  });

  // =========================================================================
  // Audio Controls & Soundscape
  // =========================================================================
  const templeVideo = document.getElementById('temple-video');
  const templeBg = document.getElementById('temple-bg');

  soundToggleBtn.addEventListener('click', function () {
    audioMuted = !audioMuted;
    if (audioMuted) {
      soundIconOn.classList.add('hidden');
      soundIconOff.classList.remove('hidden');
      if (templeVideo) {
        templeVideo.muted = true;
      }
    } else {
      soundIconOn.classList.remove('hidden');
      soundIconOff.classList.add('hidden');
      playSound('click');
      if (templeVideo) {
        templeVideo.muted = false;
        templeVideo.volume = 0.35;
      }
    }
  });

  // Video fallback error handling
  if (templeVideo) {
    templeVideo.addEventListener('error', () => {
      if (templeBg) templeBg.style.display = 'block';
    });
    // Ensure video plays smoothly
    const playPromise = templeVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay policy handled gracefully
      });
    }
  }

  // =========================================================================
  // Cinematic Parallax Mouse Effect
  // =========================================================================
  let mouseX = 0;
  let mouseY = 0;
  let currentBgX = 0;
  let currentBgY = 0;

  window.addEventListener('mousemove', (e) => {
    const normX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
    const normY = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
    mouseX = normX;
    mouseY = normY;
  });

  function updateParallax() {
    // Smooth lerp (linear interpolation) for cinematic weight
    const targetBgX = mouseX * 12;
    const targetBgY = mouseY * 9;
    currentBgX += (targetBgX - currentBgX) * 0.05;
    currentBgY += (targetBgY - currentBgY) * 0.05;

    if (templeVideo) {
      templeVideo.style.transform = `translate(calc(-50% + ${currentBgX.toFixed(2)}px), calc(-50% + ${currentBgY.toFixed(2)}px)) scale(1.06)`;
    } else if (templeBg) {
      templeBg.style.transform = `scale(1.04) translate3d(${currentBgX.toFixed(2)}px, ${currentBgY.toFixed(2)}px, 0)`;
    }

    requestAnimationFrame(updateParallax);
  }

  // =========================================================================
  // Window Resizing & Initialization
  // =========================================================================
  window.addEventListener('resize', () => {
    resizeAmbientCanvas();
    resizeCelebCanvas();
  });

  // Initialize
  window.addEventListener('DOMContentLoaded', () => {
    initAmbientParticles();
    resizeCelebCanvas();
    requestAnimationFrame(animateAmbient);
    requestAnimationFrame(animateCelebration);
    requestAnimationFrame(updateParallax);

    // Ensure Continue Destiny button is strictly locked until correct answer
    if (nextChapterBtn) {
      nextChapterBtn.disabled = true;
      nextChapterBtn.classList.add('locked');
      nextChapterBtn.setAttribute('aria-disabled', 'true');
    }

    // Global hook for parent integration
    window.AstrakalpCelestialPaheli = {
      validate: validateAnswer,
      setAnswer: (val) => {
        answerTextarea.value = val;
        answerTextarea.dispatchEvent(new Event('input'));
      },
      reset: () => clearBtn.click()
    };
  });

})();

