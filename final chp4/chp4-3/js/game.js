/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Game Engine & World Orchestrator: Complete 8-Stage Connected World & Final Cinematic
 */

import * as THREE from 'three';
import { PhysicsSystem } from './physics.js';
import { LevelBuilder } from './level.js';
import { Player } from './player.js';
import { ThirdPersonCamera } from './camera.js';
import { PlatformManager } from './platforms.js';
import { WindSystem } from './wind.js';
import { PuzzleManager } from './puzzles.js';
import { CheckpointManager } from './checkpoints.js';
import { InteractionManager } from './interaction.js';
import { UIManager } from './ui.js';
import { soundEngine } from './audio.js';

export class Game {
  constructor(canvas) {
    this.canvas = canvas;

    // Current Progression Stage (1 to 9)
    this.currentStage = 1;

    // Initialize Core Three.js
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.2, 1000);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: false,
      powerPreference: 'low-power',
      precision: 'mediump',
      stencil: false,
      depth: true,
      failIfMajorPerformanceCaveat: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(1);
    this.renderer.shadowMap.enabled = false;
    this.renderer.shadowMap.type = THREE.BasicShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    window.isCPUSupported = true;
    window.renderingEngine = 'CPU-Optimized Software WebGL';

    // Subsystems
    this.ui = new UIManager();
    this.physics = new PhysicsSystem(this.scene);
    this.level = new LevelBuilder(this.scene, this.physics);
    this.level.buildAll();

    this.platforms = new PlatformManager(this.scene, this.physics);
    this.platforms.buildAllPlatforms();

    this.player = new Player(this.scene, this.physics);
    this.tpsCamera = new ThirdPersonCamera(this.camera, this.canvas, this.physics);
    this.wind = new WindSystem(this.scene);
    this.puzzles = new PuzzleManager(this.scene, this.physics, this.level);
    this.checkpoints = new CheckpointManager(this.scene, this.player, this.ui);
    this.puzzles.setUI(this.ui);
    this.puzzles.setCheckpoints(this.checkpoints);
    this.interaction = new InteractionManager(this.player, this.platforms, this.puzzles, this.ui, this.checkpoints);

    // Final cinematic state
    this.isInEndingCinematic = false;
    this.endingStep = 0;
    this.wasSkippedGame = false;

    // Stage Progression Status: 'LOCKED', 'ACTIVE', 'COMPLETED', 'SKIPPED'
    this.stageStatuses = {
      1: 'ACTIVE',
      2: 'LOCKED',
      3: 'LOCKED',
      4: 'LOCKED',
      5: 'LOCKED',
      6: 'LOCKED',
      7: 'LOCKED',
      8: 'LOCKED',
      9: 'LOCKED'
    };

    // Hint Tracking per Puzzle (Puzzles 1 to 4)
    this.hintLevels = { 1: 1, 2: 1, 3: 1, 4: 1 };

    this.init();
  }

  init() {
    // Hook UI events
    this.ui.onRestartCheckpoint = () => {
      this.checkpoints.respawnPlayer();
    };

    this.ui.onSkipStage = (stageNum) => {
      this.skipStage(stageNum !== undefined ? stageNum : this.currentStage);
    };

    this.ui.onRequestHint = () => {
      this.requestHint();
    };

    this.ui.onSensitivityChange = (val) => {
      this.tpsCamera.sensitivity = val;
    };

    this.ui.onQualityChange = (quality) => {
      if (quality === 'low') {
        this.renderer.shadowMap.enabled = false;
        this.renderer.setPixelRatio(1);
      } else if (quality === 'medium') {
        this.renderer.shadowMap.enabled = false;
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.15));
      } else {
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.BasicShadowMap;
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      }
    };

    // Skip Game (20-minute) Confirmation Callback
    this.ui.onSkipGameConfirmed = () => {
      if (window.hasAlreadySkipped && window.hasAlreadySkipped()) {
        this.ui.showToast('SKIP UNAVAILABLE', 'Only 1 game skip is permitted across the entire journey.');
        return;
      }
      this.skipGameToEnding();
    };

    // Expose dev/test helper to unlock Skip Game immediately without waiting
    window.unlockSkipGame = () => {
      this.ui.unlockSkipGameNow();
      console.log("[DEV] Skip Game button unlocked!");
    };

    // Initial Quest Setup
    this.setStage(1);

    // Initial audio resume on user interaction
    const initAudio = () => {
      soundEngine.init();
      window.removeEventListener('click', initAudio);
      window.removeEventListener('keydown', initAudio);
    };
    window.addEventListener('click', initAudio);
    window.addEventListener('keydown', initAudio);
  }

  setStage(stageNum) {
    this.currentStage = stageNum;

    const stageData = {
      1: {
        title: "The Broken Sky Bridge",
        objective: "Cross the collapsing floating bridge above the celestial clouds."
      },
      2: {
        title: "The Wind Current Challenge",
        objective: "Ride the mystical vertical and lateral wind currents to cross the sky chasm."
      },
      3: {
        title: "The Falling Sky Stones",
        objective: "Scale the dangerous floating stone staircase to reach the elevator sanctuary."
      },
      4: {
        title: "The Celestial Elevator",
        objective: "Activate all 3 Shakti Energy Stones and ride the Celestial Elevator to the upper temple."
      },
      5: {
        title: "The Three Celestial Symbols",
        objective: "Memorize the random celestial blinking sequence and activate the symbols in order."
      },
      6: {
        title: "The Balance of the Sky",
        objective: "Equalize the weights on all three celestial balance platforms to the sacred octave (Target: 8 each). Beware decoy relics!"
      },
      7: {
        title: "The Reflection of Stars",
        objective: "Rotate the 20 ancient celestial mirrors (45°) to weave the sacred cosmic mandala and strike the central crystal."
      },
      8: {
        title: "The Lost Constellation",
        objective: "Channel the sacred star diamonds to form the 6 cosmic constellations shown on the wall fresco (Phase 1: Azure Sceptre, Emerald Anchor, Amethyst Ray | Phase 2: Sapphire Nova, Ruby Wing, Radiant Astra)."
      },
      9: {
        title: "The Aakash Temple Entrance",
        objective: "Approach the divine portal of the Aakash Shakti Peeth."
      }
    };

    const cur = stageData[stageNum] || stageData[1];
    if (this.stageStatuses[stageNum] === 'LOCKED') {
      this.stageStatuses[stageNum] = 'ACTIVE';
    }
    this.ui.setStage(stageNum, cur.title, cur.objective, this.stageStatuses);
    this.ui.showToast(`STAGE ${stageNum} UNLOCKED`, cur.title);
  }

  // ==========================================================================
  // LEVEL SKIP SYSTEM (Stages 1 through 8)
  // Safely advances stage, state, colliders, and teleports player to avoid soft-locks
  // ==========================================================================
  skipStage(stageNum) {
    if (stageNum < 1 || stageNum > 8) return;

    // Mark current stage as SKIPPED
    this.stageStatuses[stageNum] = 'SKIPPED';
    soundEngine.playInteract();

    switch (stageNum) {
      case 1: // Broken Sky Bridge -> Landing Checkpoint 1
        this.player.mesh.position.set(0, 10.0, 129);
        this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[1];
        this.checkpoints.checkpoints[1].reached = true;
        this.setStage(2);
        break;

      case 2: // Wind Current Challenge -> Island 2 Checkpoint 2
        this.player.mesh.position.set(0, 30.5, 215);
        this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[2];
        this.checkpoints.checkpoints[2].reached = true;
        this.setStage(3);
        break;

      case 3: // Falling Sky Stones -> Elevator Terrace Checkpoint 3
        this.player.mesh.position.set(0, 63.0, 310);
        this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[3];
        this.checkpoints.checkpoints[3].reached = true;
        this.setStage(4);
        break;

      case 4: // Celestial Elevator -> Activate all 3 stones, ascend & Upper Temple Checkpoint 4
        this.platforms.activateEnergyStone(1);
        this.platforms.activateEnergyStone(2);
        this.platforms.activateEnergyStone(3);
        if (this.platforms.elevator) {
          this.platforms.elevator.mesh.position.y = 124.5;
          this.platforms.elevator.coreMesh.position.y = 125.15;
          this.platforms.elevator.isAscended = true;
          this.platforms.elevator.isRising = false;
        }
        this.player.mesh.position.set(0, 125.5, 335);
        this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[4];
        this.checkpoints.checkpoints[4].reached = true;
        this.setStage(5);
        break;

      case 5: // Puzzle 1 (Celestial Symbols) -> Light up symbols, open Door 1, Checkpoint 5
        this.puzzles.completed.puzzle1 = true;
        this.puzzles.puzzle1.symbols.forEach(s => {
          s.isLit = true;
          s.emblem.material.emissive.setHex(s.color);
          s.emblem.material.emissiveIntensity = 2.5;
          s.light.intensity = 2.0;
        });
        this.puzzles.openDoor(this.level.door1);
        this.player.mesh.position.set(0, 125.5, 445);
        this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[5];
        this.checkpoints.checkpoints[5].reached = true;
        this.setStage(6);
        break;

      case 6: // Puzzle 2 (Balance) -> Balance mechanism activated, open Door 2, Checkpoint 6
        this.puzzles.completed.puzzle2 = true;
        this.puzzles.mechCoreMesh.material.color.setHex(0x38bdf8);
        this.puzzles.mechCoreMesh.material.emissive.setHex(0x0284c7);
        this.puzzles.mechCoreMesh.material.emissiveIntensity = 2.5;
        this.puzzles.puzzle2.platforms.forEach(p => {
          if (p.beamMesh) p.beamMesh.visible = true;
        });
        this.puzzles.openDoor(this.level.door2);
        this.player.mesh.position.set(0, 125.5, 505);
        this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[6];
        this.checkpoints.checkpoints[6].reached = true;
        this.setStage(7);
        break;

      case 7: // Puzzle 3 (Mirrors) -> Orient mirrors in star pattern, activate beam, open Door 3, Checkpoint 7
        this.puzzles.completed.puzzle3 = true;
        this.puzzles.puzzle3.mirrors.forEach(m => {
          m.angle = m.correctAngle;
          m.rotator.rotation.y = m.correctAngle;
        });
        this.puzzles.updateBeams();
        this.puzzles.openDoor(this.level.door3);
        this.player.mesh.position.set(0, 125.5, 565);
        this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[7];
        this.checkpoints.checkpoints[7].reached = true;
        this.setStage(8);
        break;

      case 8: // Puzzle 4 (Constellation) -> Harmonize all patterns, central crystal, open Door 4, Checkpoint 8
        this.puzzles.solveAllPatterns();
        this.puzzles.openDoor(this.level.door4);
        this.player.mesh.position.set(0, 125.5, 635);
        this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[8];
        this.checkpoints.checkpoints[8].reached = true;
        this.setStage(9);
        break;
    }

    // Safety resets on teleport
    this.player.velocity.set(0, 0, 0);
    this.player.externalForce.set(0, 0, 0);
    this.player.isGrounded = true;
    this.player.jumpCount = 0;

    this.ui.showToast(`STAGE ${stageNum} SKIPPED`, `Safely progressed to Stage ${this.currentStage}`);
    this.checkProgression();
  }

  // ==========================================================================
  // CONTEXTUAL HINT SYSTEM (Puzzles 1 through 4)
  // Delivers 3-step progressive hints without modifying or resetting puzzle state
  // ==========================================================================
  requestHint() {
    let puzzleId = null;
    const pz = this.player.mesh.position.z;

    // Detect active puzzle by current stage or player position
    if (this.currentStage === 5 || (pz >= 400 && pz <= 440)) puzzleId = 1;
    else if (this.currentStage === 6 || (pz >= 445 && pz <= 500)) puzzleId = 2;
    else if (this.currentStage === 7 || (pz >= 505 && pz <= 560)) puzzleId = 3;
    else if (this.currentStage === 8 || (pz >= 565 && pz <= 625)) puzzleId = 4;

    if (puzzleId !== null) {
      const currentLevel = this.hintLevels[puzzleId] || 1;
      const hintData = this.puzzles.getHint(puzzleId, currentLevel);
      const puzzleInfo = this.puzzles.getPuzzleHintData(puzzleId);

      this.ui.showHintModal(puzzleInfo.title, hintData.type, hintData.text, currentLevel, () => {
        // Next hint cycle
        this.hintLevels[puzzleId] = (currentLevel % 3) + 1;
        this.requestHint();
      });
      soundEngine.playInteract();
    } else {
      this.ui.showToast(
        "HINTS UNAVAILABLE",
        "Celestial hints are available during the 4 temple puzzles (Stages 5 to 8)."
      );
    }
  }

  update(dt, elapsedTime) {
    if (this.ui.isPaused) return;

    // 1. Wind forces applied to Aariv
    this.wind.applyWindForces(this.player, dt);

    // 2. Physics & Falling Platforms
    this.physics.updateFallingPlatforms(dt);
    this.physics.updateMovingPlatforms(dt, elapsedTime);

    // 3. Player Movement & Animations
    if (!this.isInEndingCinematic) {
      this.player.update(dt, this.tpsCamera);
    }

    // 4. Third-Person Camera Follow
    this.tpsCamera.update(dt, this.player.mesh.position);

    // 5. Platforms & Puzzles Animation & Logic
    this.platforms.update(dt, elapsedTime);
    this.wind.update(dt, elapsedTime);
    this.puzzles.update(dt, elapsedTime);
    this.level.update(dt, elapsedTime);

    // 6. Checkpoints & Fall Plane Detection (falling through hollow chasms triggers respawn)
    this.checkpoints.update(dt, elapsedTime);

    // 7. Interaction Prompts
    if (!this.isInEndingCinematic) {
      this.interaction.update(dt);
    }

    // 8. Progress & Stage Transition Checks
    this.checkProgression();

    // 9. Update HUD Indicators & Skip Game 20-min Timer
    this.ui.updateJumpIndicator(this.player.jumpCount, this.player.maxJumps);
    this.ui.updateSkipGameTimer(dt);

    // 10. Render Scene
    this.renderer.render(this.scene, this.camera);
  }

  checkProgression() {
    const pz = this.player.mesh.position.z;
    const py = this.player.mesh.position.y;

    // Stage 1 -> Stage 2: Crossing the broken bridge
    if (this.currentStage === 1 && pz >= 92.0) {
      if (this.stageStatuses[1] !== 'SKIPPED') this.stageStatuses[1] = 'COMPLETED';
      this.setStage(2);
    }

    // Stage 2 -> Stage 3: Reaching the far island after wind currents
    if (this.currentStage === 2 && pz >= 210.0 && py >= 27.0) {
      if (this.stageStatuses[2] !== 'SKIPPED') this.stageStatuses[2] = 'COMPLETED';
      this.setStage(3);
    }

    // Stage 3 -> Stage 4: Scaling the floating stones to elevator base
    if (this.currentStage === 3 && pz >= 306.0 && py >= 62.0) {
      if (this.stageStatuses[3] !== 'SKIPPED') this.stageStatuses[3] = 'COMPLETED';
      this.setStage(4);
    }

    // Stage 4 -> Stage 5 (Puzzle 1): Elevator reaches upper temple
    if (this.currentStage === 4 && this.platforms.elevator && this.platforms.elevator.isAscended) {
      if (this.stageStatuses[4] !== 'SKIPPED') this.stageStatuses[4] = 'COMPLETED';
      this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[4];
      this.checkpoints.checkpoints[4].reached = true;
      this.setStage(5);
    }

    // Stage 5 -> Stage 6: Puzzle 1 (Celestial Symbols) solved
    if (this.currentStage === 5 && this.puzzles.completed.puzzle1) {
      if (this.stageStatuses[5] !== 'SKIPPED') this.stageStatuses[5] = 'COMPLETED';
      this.setStage(6);
    }

    // Stage 6 -> Stage 7: Puzzle 2 (Balance) solved
    if (this.currentStage === 6 && this.puzzles.completed.puzzle2) {
      if (this.stageStatuses[6] !== 'SKIPPED') this.stageStatuses[6] = 'COMPLETED';
      this.setStage(7);
    }

    // Stage 7 -> Stage 8: Puzzle 3 (Mirrors) solved
    if (this.currentStage === 7 && this.puzzles.completed.puzzle3) {
      if (this.stageStatuses[7] !== 'SKIPPED') this.stageStatuses[7] = 'COMPLETED';
      this.setStage(8);
    }

    // Stage 8 -> Stage 9: Puzzle 4 (Constellation) solved
    if (this.currentStage === 8 && this.puzzles.completed.puzzle4) {
      if (this.stageStatuses[8] !== 'SKIPPED') this.stageStatuses[8] = 'COMPLETED';
      this.setStage(9);
    }

    // Final Temple Gate Requirement: All 8 stages must have COMPLETED or SKIPPED status
    const allEightDone = [1, 2, 3, 4, 5, 6, 7, 8].every(
      s => this.stageStatuses[s] === 'COMPLETED' || this.stageStatuses[s] === 'SKIPPED'
    );

    if (this.currentStage === 9 && allEightDone && !this.isInEndingCinematic) {
      this.triggerFinalTempleCinematic();
    }
  }

  // ==========================================================================
  // TELEMETRY HELPER
  // ==========================================================================
  recordOutcomeTelemetry(isSkipped = false) {
    try {
      const gameId = 'chp4-g3';
      if (isSkipped) {
        if (typeof window.markGameSkipped === 'function') {
          window.markGameSkipped(gameId);
        } else {
          localStorage.setItem('astrakalp_has_skipped', 'true');
          const skipped = JSON.parse(localStorage.getItem('astrakalp_games_skipped') || '[]');
          if (!skipped.includes(gameId)) {
            skipped.push(gameId);
            localStorage.setItem('astrakalp_games_skipped', JSON.stringify(skipped));
          }
        }
      } else {
        const completed = JSON.parse(localStorage.getItem('astrakalp_games_completed') || '[]');
        if (!completed.includes(gameId)) {
          completed.push(gameId);
          localStorage.setItem('astrakalp_games_completed', JSON.stringify(completed));
        }
      }
      if (localStorage.getItem('astrakalp_current_game_id') === gameId) {
        localStorage.removeItem('astrakalp_current_game');
        localStorage.removeItem('astrakalp_current_game_id');
      }
      localStorage.setItem('astrakalp_last_active_time', new Date().toLocaleString());
    } catch (e) {}
  }

  // ==========================================================================
  // SKIP FULL GAME TO CHAPTER ENDING (Unlocked after 20 minutes)
  // ==========================================================================
  skipGameToEnding() {
    if (window.hasAlreadySkipped && window.hasAlreadySkipped()) {
      return;
    }
    this.wasSkippedGame = true;
    this.recordOutcomeTelemetry(true);

    // 1. Mark all trial stages 1-8 as skipped/completed
    for (let s = 1; s <= 8; s++) {
      if (this.stageStatuses[s] !== 'COMPLETED') {
        this.stageStatuses[s] = 'SKIPPED';
      }
    }
    this.puzzles.completed.puzzle1 = true;
    this.puzzles.completed.puzzle2 = true;
    this.puzzles.completed.puzzle3 = true;
    this.puzzles.completed.puzzle4 = true;

    // 2. Teleport Aariv directly before the Grand Sanctum at Stage 9
    this.player.mesh.position.set(0, 134.0, 625);
    this.checkpoints.activeCheckpoint = this.checkpoints.checkpoints[7];
    this.checkpoints.checkpoints[7].reached = true;
    this.setStage(9);

    // 3. Trigger Grand Temple portal opening and smooth direct ending sequence
    this.triggerFinalTempleCinematic();
  }

  // ==========================================================================
  // FINAL TEMPLE ENTRANCE CINEMATIC & DIRECT SMOOTH ENDING SEQUENCE
  // ==========================================================================
  triggerFinalTempleCinematic() {
    if (this.isInEndingCinematic) return;
    this.isInEndingCinematic = true;

    if (!this.wasSkippedGame) {
      this.recordOutcomeTelemetry(false);
    }

    if (document.pointerLockElement && document.exitPointerLock) {
      try { document.exitPointerLock(); } catch (e) {}
    }

    // Enable cinematic letterbox bars & audio
    this.ui.setCinematicMode(true);
    soundEngine.playDoorOpen();

    // 1. Grand Temple Portal doors slide open smoothly
    let doorOffset = 0;
    const doorInterval = setInterval(() => {
      doorOffset += 0.2;
      if (this.level.grandLeftDoor && this.level.grandRightDoor) {
        this.level.grandLeftDoor.position.x = -3 - doorOffset;
        this.level.grandRightDoor.position.x = 3 + doorOffset;
      }
      if (doorOffset >= 4.5) clearInterval(doorInterval);
    }, 20);

    // 2. Swift, majestic 1.2s camera sweep towards the illuminated Grand Sanctum
    const cameraEndPos = new THREE.Vector3(0, 134, 648);
    const cameraLookAt = new THREE.Vector3(0, 138, 665);

    this.tpsCamera.startCinematic(cameraEndPos, cameraLookAt, 1.2, () => {
      // 3. Direct smooth transition into the Grand End Completion Page!
      setTimeout(() => {
        if (document.pointerLockElement && document.exitPointerLock) {
          try { document.exitPointerLock(); } catch (e) {}
        }
        this.ui.showCompletionScreen(
          // Replay callback
          () => {
            window.location.reload();
          },
          // Free roam callback
          () => {
            this.ui.setCinematicMode(false);
            this.ui.hideSubtitle();
            this.isInEndingCinematic = false;
          },
          // Next Chapter / Sacred Gate callback
          () => {
            this.recordOutcomeTelemetry(this.wasSkippedGame);
            window.location.href = 'next.html';
          }
        );
      }, 300);
    });
  }

  handleResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }
}
