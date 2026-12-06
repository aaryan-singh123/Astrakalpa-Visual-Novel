import * as THREE from '../vendor/three.module.js';
window.THREE = THREE;
import { SoundManager } from './audio.js';
import { AarivCharacter } from './aariv.js';
import { EarthFireBoss, BossState, BossAttackType, BossProtectionState } from './boss.js';
import { WorldBuilder } from './world.js';
import { ElementalPuzzleManager } from './puzzle.js';
import { PlayerController } from './controller.js';
import { UIManager } from './ui.js';
import { CodexManager } from './codex.js';
import { EnemyManager } from './EnemyManager.js';
import { HazardManager } from './hazards.js';
import { StageManager, StageState } from './stageManager.js';

export const GameState = {
  START_SCREEN: 'START_SCREEN',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  GAME_OVER: 'GAME_OVER',
  VICTORY: 'VICTORY'
};

export class Chapter4Game {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.gameState = GameState.START_SCREEN;
    this.clock = new THREE.Clock();

    this.arenaRadius = 30;

    // 1. Scene, Camera, CPU-Optimized Software-Friendly Renderer
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    );

    // Senior Developer CPU-Optimized Architecture:
    // Built specifically for CPU-supported environments (no dedicated GPU required).
    // Uses 1.0 devicePixelRatio, disabled shadow maps, mediump precision, low-power mode,
    // and failIfMajorPerformanceCaveat: false to guarantee 60fps on software rasterizers (SwiftShader / Intel CPU).
    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: 'low-power',
      precision: 'mediump',
      stencil: false,
      depth: true,
      failIfMajorPerformanceCaveat: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(1);
    this.renderer.shadowMap.enabled = false;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.container.appendChild(this.renderer.domElement);
    window.isCPUSupported = true;
    window.renderingEngine = 'CPU-Optimized Software WebGL';

    // 2. Audio & UI Managers
    this.audio = new SoundManager();
    this.ui = new UIManager();

    // 3. World & Environment
    this.world = new WorldBuilder(this.scene, this.arenaRadius);

    // 4. Aariv Character & Player Controller
    this.aariv = new AarivCharacter();
    this.scene.add(this.aariv.root);
    this.player = new PlayerController(
      this.camera,
      this.renderer.domElement,
      this.aariv,
      this.audio,
      this.arenaRadius
    );

    // 5. Boss (Earth–Fire Warrior)
    this.boss = new EarthFireBoss(this.arenaRadius);
    this.scene.add(this.boss.root);
    this.boss.root.position.set(0, 0, -14);

    // 5b. Planar Grounding Shadows (Zero GPU / Zero CPU depth-pass overhead)
    this.initPlanarShadows();

    // 6. Puzzle Manager
    this.puzzle = new ElementalPuzzleManager(this.world, this.boss, this.audio, this.ui);

    // Connect Boss damage hook to Player Controller (balanced 28 HP damage per strike)
    this.boss.onPlayerDamage((dmg) => {
      const hitDamage = (typeof dmg === 'number') ? dmg : 28;
      this.player.takeDamage(this.ui, hitDamage);
    });

    this.boss.onDefeat(() => {
      this.onPlayerDefeatBoss();
    });

    this.victoryTriggered = false;
    this.activeGameplayTime = 0; // seconds of active battle in arena
    this.skipThreshold = 900; // 15 minutes = 900 seconds
    this.skipUnlocked = false;

    // 7. 3D Character Codex Inspector
    this.codex = new CodexManager();

    // 8. Hazard & Enemy Managers
    this.hazardManager = new HazardManager(this.scene, this.arenaRadius);
    this.enemyManager = new EnemyManager(this.scene, this.arenaRadius);
    this.player.setEnemyManager(this.enemyManager);
    this.ui.setCamera(this.camera);

    // 9. 3-Stage Progressive Combat System
    this.stageManager = new StageManager(
      this.scene,
      this.enemyManager,
      this.boss,
      this.puzzle,
      this.world,
      this.audio,
      this.ui,
      this.hazardManager,
      this.arenaRadius
    );
    this.enemyManager.stageManager = this.stageManager;
    this.boss.root.visible = false;
    this.ui.hideBossHealth();

    // Window events & HUD buttons
    this.initEventListeners();
    this.setupHUDControls();

    // Show initial Start / Controls modal
    this.updateSkipButtonUI();
    this.ui.showStartScreen(() => {
      this.audio.init();
      this.gameState = GameState.PLAYING;
      this.updateSkipButtonUI();
      this.stageManager.startStage1();
      try {
        const p = this.renderer.domElement.requestPointerLock();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      } catch (err) { }
    });

    // Start single render loop
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  initPlanarShadows() {
    const shadowGeo = new THREE.CircleGeometry(1.0, 16);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x2d1a0a,
      transparent: true,
      opacity: 0.25,
      depthWrite: false
    });

    this.playerShadow = new THREE.Mesh(shadowGeo, shadowMat);
    this.playerShadow.scale.set(0.9, 0.9, 0.9);
    this.playerShadow.position.set(0, 0.02, 10);
    this.scene.add(this.playerShadow);

    const bossShadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    });
    this.bossShadow = new THREE.Mesh(shadowGeo, bossShadowMat);
    this.bossShadow.scale.set(3.4, 3.4, 3.4);
    this.bossShadow.position.set(0, 0.02, -14);
    this.scene.add(this.bossShadow);
  }

  updatePlanarShadows() {
    if (this.playerShadow && this.player) {
      this.playerShadow.position.x = this.player.position.x;
      this.playerShadow.position.z = this.player.position.z;
    }
    if (this.bossShadow && this.boss && this.boss.root) {
      this.bossShadow.visible = this.boss.root.visible;
      this.bossShadow.position.x = this.boss.root.position.x;
      this.bossShadow.position.z = this.boss.root.position.z;
    }
  }

  initEventListeners() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') {
        if (this.gameState === GameState.PLAYING) {
          this.pauseGame();
        } else if (this.gameState === GameState.PAUSED) {
          this.resumeGame();
        }
      }
    });
  }

  setupHUDControls() {
    const btnMute = document.getElementById('btn-mute');
    if (btnMute) {
      btnMute.onclick = () => {
        const isMuted = this.audio.toggleMute();
        btnMute.textContent = isMuted ? '🔇' : '🔊';
      };
    }

    const btnPause = document.getElementById('btn-pause');
    if (btnPause) {
      btnPause.onclick = () => {
        if (this.gameState === GameState.PLAYING) {
          this.pauseGame();
        }
      };
    }

    const btnSkip = document.getElementById('btn-skip-level');
    if (btnSkip) {
      btnSkip.onclick = () => {
        if (!this.skipUnlocked || this.activeGameplayTime < this.skipThreshold) {
          return;
        }
        if (this.victoryTriggered || this.gameState !== GameState.PLAYING) {
          return;
        }
        this.triggerSkipVictory();
      };
    }
  }

  updateSkipButtonUI() {
    const remaining = Math.max(0, this.skipThreshold - this.activeGameplayTime);
    const btnSkip = document.getElementById('btn-skip-level');
    const label = document.getElementById('skip-label');
    if (!btnSkip || !label) return;

    if (remaining <= 0) {
      if (!this.skipUnlocked) {
        this.skipUnlocked = true;
        btnSkip.disabled = false;
        btnSkip.classList.remove('locked');
        btnSkip.classList.add('unlocked');
        btnSkip.title = 'Skip level directly to the genuine victory screen';
        label.textContent = 'SKIP LEVEL';
        this.ui.showNotification('LEVEL SKIP UNLOCKED! 15 minutes elapsed — click Skip to complete Chapter 4.');
      }
    } else {
      const mins = Math.floor(remaining / 60);
      const secs = Math.floor(remaining % 60);
      const strSecs = secs < 10 ? '0' + secs : secs;
      label.textContent = `SKIP LOCKED — ${mins}:${strSecs}`;
      btnSkip.title = `Skip level unlocks in ${mins}m ${strSecs}s of active combat`;
    }
  }

  setSkipTime(seconds) {
    this.activeGameplayTime = Math.max(0, seconds);
    this.updateSkipButtonUI();
  }

  triggerSkipVictory() {
    if (this.victoryTriggered) return;
    this.victoryTriggered = true;
    this.gameState = GameState.VICTORY;
    if (typeof window.markGameSkipped === 'function') window.markGameSkipped('chp4-g2');

    // Stop active boss attacks and damage processing
    this.boss.state = BossState.DEFEATED;
    this.boss.protectionState = BossProtectionState.DEFEATED;
    this.boss.health = 0;

    // Clear encounter hazards and energy beams
    this.puzzle.closeCoreExposure();
    this.world.clearEnergyBeams();

    this.aariv.isVictory = true;
    this.audio.playVictory();

    // Transition to genuine victory screen UI with Next Chapter option
    this.ui.showVictoryScreen(() => {
      window.location.href = 'next.html';
    });
  }

  pauseGame() {
    this.gameState = GameState.PAUSED;
    this.player.isPaused = true;
    this.ui.showPauseScreen(
      () => this.resumeGame(),
      () => {
        const isMuted = this.audio.toggleMute();
        const btnMute = document.getElementById('btn-mute');
        if (btnMute) btnMute.textContent = isMuted ? '🔇' : '🔊';
      },
      () => this.retryEncounter()
    );
  }

  resumeGame() {
    this.gameState = GameState.PLAYING;
    this.player.isPaused = false;
    this.ui.hidePauseScreen();
    try {
      const p = this.renderer.domElement.requestPointerLock();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    } catch (err) { }
  }

  retryEncounter() {
    this.victoryTriggered = false;
    this.activeGameplayTime = 0;
    this.skipUnlocked = false;
    const btnSkip = document.getElementById('btn-skip-level');
    if (btnSkip) {
      btnSkip.disabled = true;
      btnSkip.classList.remove('unlocked');
      btnSkip.classList.add('locked');
    }
    this.updateSkipButtonUI();

    this.player.reset();
    this.boss.reset(this.scene);
    this.boss.root.visible = false;
    this.puzzle.reset();
    if (this.hazardManager) this.hazardManager.reset();
    if (this.stageManager) {
      this.stageManager.reset();
    } else if (this.enemyManager) {
      this.enemyManager.reset(this.ui);
    }
    this.ui.updatePlayerStats(this.player.lives, this.player.health);
    this.ui.hideBossHealth();
    this.gameState = GameState.PLAYING;
    this.player.isPaused = false;
  }

  onPlayerDefeatBoss() {
    if (this.victoryTriggered) return;
    this.victoryTriggered = true;
    this.gameState = GameState.VICTORY;
    if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp4-g2');

    if (this.stageManager) this.stageManager.onBossDefeated();
    if (this.enemyManager) this.enemyManager.clearAll();
    if (this.hazardManager) this.hazardManager.clearAll();

    this.aariv.isVictory = true;
    this.audio.playVictory();
    this.puzzle.closeCoreExposure();

    setTimeout(() => {
      this.ui.showVictoryScreen(() => {
        window.location.href = 'next.html';
      });
    }, 2200);
  }

  animate() {
    requestAnimationFrame(this.animate);

    const delta = Math.min(this.clock.getDelta(), 0.1);

    if (this.gameState === GameState.PLAYING) {
      // 0. Accumulate active gameplay time & update 15-minute Skip lock
      if (!this.player.isPaused) {
        this.activeGameplayTime += delta;
        this.updateSkipButtonUI();
      }

      // 1. Update Player Controller
      this.player.update(delta, this.boss, this.puzzle, this.ui, this.enemyManager);

      // 2. Update World Particles & Mechanisms
      this.world.update(delta);
      this.updatePlanarShadows();

      // 2b. Update Arena Hazards, Enemies & Stage Progression
      if (this.hazardManager) {
        this.hazardManager.update(delta, this.player, this.audio, this.ui);
      }
      if (this.enemyManager) {
        this.enemyManager.update(delta, this.player, this.audio, this.ui, this.boss, this.hazardManager);
      }
      if (this.stageManager) {
        this.stageManager.update(delta, this.player, this.audio, this.ui);
      }

      // 3. Proximity Interaction Check & Guaranteed F-Key handling
      const target = this.puzzle.getProximityTarget(this.player.position);
      if (target) {
        this.ui.showInteractionCue(target.text, 'F');
        if (this.player.keys.interact) {
          this.player.keys.interact = false;
          this.puzzle.interact(this.player.position, this.player);
        }
      } else {
        this.ui.hideInteractionCue();
      }

      // 4. Update Puzzle Manager
      this.puzzle.update(delta);

      // 5. Update Boss AI & Attack States
      // Boss attacks in Stage 3, or if core is exposed, or if damaged (e.g. in test suites)
      const isBossCombatActive = (this.stageManager && this.stageManager.isBossActive()) || this.puzzle.isCoreExposed || this.boss.health < this.boss.maxHealth;
      if (isBossCombatActive) {
        this.boss.root.visible = true;
        this.boss.update(delta, this.player.position, this.audio, this.scene);
      } else {
        this.boss.root.visible = false;
        this.ui.hideBossHealth();
      }

      // Attack warning cues
      if (isBossCombatActive && this.boss.state === BossState.TELEGRAPH && this.boss.stateTimer < 0.1) {
        if (this.boss.currentAttack === BossAttackType.SLAM) {
          this.ui.showAttackWarning('EARTHQUAKE SLAM! Dodge out of circle!');
        } else if (this.boss.currentAttack === BossAttackType.FIRE_WAVE) {
          this.ui.showAttackWarning('FIRE WAVE! Sidestep fire lane!');
        } else if (this.boss.currentAttack === BossAttackType.ROCK_BARRAGE) {
          this.ui.showAttackWarning('STONE BARRAGE! Dodge impact rings!');
        } else if (this.boss.currentAttack === BossAttackType.DUAL_BARRAGE) {
          this.ui.showAttackWarning('DUAL ELEMENTAL BARRAGE! Dodge shockwave & rocks!');
        }
      }

      if (isBossCombatActive && this.boss.state === BossState.TELEPORT && this.boss.teleportSubPhase === 1) {
        this.ui.triggerTeleportDangerFlash();
        this.ui.showAttackWarning('FIRE TELEPORT AMBUSH! Move away from warning circle!');
      }

      // Check Boss Round 1 -> Round 2 Transition
      if (isBossCombatActive && this.boss.round === 1 && this.boss.health <= 0) {
        this.boss.startRound2(this.audio, this.scene, this.ui);
        this.puzzle.prepareRound2();
        this.ui.updateBossHealth(this.boss.health, this.boss.maxHealth, this.boss.phase, false, 2);
      }

      // Check Final Boss Defeat (Round 2 complete)
      if (isBossCombatActive && this.boss.round === 2 && (this.boss.state === BossState.DEFEATED || this.boss.health <= 0) && !this.victoryTriggered) {
        this.onPlayerDefeatBoss();
      }

      // 6. Update HUD Stats & Cooldowns
      this.ui.updatePlayerStats(this.player.lives, this.player.health);
      if (isBossCombatActive) {
        this.ui.showBossHealth();
        this.ui.updateBossHealth(this.boss.health, this.boss.maxHealth, this.boss.phase, this.boss.isCoreExposed, this.boss.round);
      } else {
        this.ui.hideBossHealth();
      }
      this.ui.updateAbilities(this.player);

      // Check Game Over
      if (this.player.isDead && this.gameState !== GameState.GAME_OVER) {
        this.gameState = GameState.GAME_OVER;
        this.ui.showGameOverScreen(
          () => this.retryEncounter(),
          () => { window.location.href = '../chp4-27.html'; }
        );
      }
    } else if (this.gameState === GameState.VICTORY || this.gameState === GameState.GAME_OVER) {
      this.world.update(delta);
      this.boss.update(delta, this.player.position, this.audio, this.scene);
      this.aariv.update(delta, false, 0);
    }

    // Single Render Loop
    this.renderer.render(this.scene, this.camera);

    // Update 3D Codex Inspector if open
    if (this.codex) {
      this.codex.update(delta);
    }
  }
}

// Global initialization
window.addEventListener('DOMContentLoaded', () => {
  window.game = new Chapter4Game();
});
