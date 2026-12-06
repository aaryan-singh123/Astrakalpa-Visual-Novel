/**
 * ASTROKALP — Awaken the Five Astras
 * Game State Manager & Main Game Controller
 * Manages the canonical progression:
 * MENU -> INTRO -> SANCTUARY -> PUZZLE -> PUZZLE_COMPLETE -> EXIT_SEQUENCE -> PEACEFUL_WORLD -> VILLAGE_RETURN -> ENDING
 */

import { Player, Companion } from "./player.js";
import { GameCamera } from "./camera.js";
import { EnvironmentManager } from "./environment.js";
import { JigsawPuzzle } from "./puzzle.js";
import { InteractionManager } from "./interaction.js";
import { UIManager } from "./ui.js";
import { audio } from "./audio.js";

export const GameState = {
  MENU: "MENU",
  INTRO: "INTRO",
  SANCTUARY: "SANCTUARY",
  PUZZLE: "PUZZLE",
  PUZZLE_COMPLETE: "PUZZLE_COMPLETE",
  EXIT_SEQUENCE: "EXIT_SEQUENCE",
  PEACEFUL_WORLD: "PEACEFUL_WORLD",
  VILLAGE_RETURN: "VILLAGE_RETURN",
  ENDING: "ENDING"
};

export class GameManager {
  constructor() {
    this.state = GameState.MENU;
    this.isPaused = false;

    // Three.js Core - Warm Earthy Stone Atmosphere
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x18120c);
    this.scene.fog = new THREE.FogExp2(0x22170f, 0.02);

    // Renderer - CPU-Optimized for seamless performance
    this.renderer = new THREE.WebGLRenderer({
      canvas: document.getElementById("game-canvas"),
      antialias: false,
      powerPreference: "low-power",
      precision: "mediump",
      failIfMajorPerformanceCaveat: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
    this.renderer.shadowMap.enabled = false;

    // Camera & Lights
    this.gameCamera = new GameCamera();
    this._setupLights();

    // Game Systems
    this.environment = new EnvironmentManager(this.scene);
    this.player = new Player(this.scene);
    this.companion = new Companion(this.scene, this.player);

    // Register colliders from sanctuary pillars and pedestal
    this.player.colliders = [
      ...this.environment.pillars,
      { x: 0, z: 0, radius: 1.6 } // central pedestal
    ];

    // Jigsaw Puzzle
    this.puzzle = new JigsawPuzzle(() => this.onPuzzleCompleted());

    // Interactions
    this.interaction = new InteractionManager();
    this.interaction.onInteractCallback = (target) => this.handleInteraction(target);
    this.interaction.onPauseCallback = () => this.togglePause();

    // UI Manager
    this.ui = new UIManager(this);

    // Cinematic Particle System for Astra sacrifice
    this._setupAstraParticles();

    // Check for existing save
    this.hasSave = this._checkExistingSave();
    this.ui.updateContinueButton(this.hasSave);

    // Bind window resize
    window.addEventListener("resize", () => this._onResize());
  }

  _setupLights() {
    // Warm Ambient Light matching ancient stone temple reflections
    this.ambientLight = new THREE.AmbientLight(0x785a3a, 0.7);
    this.scene.add(this.ambientLight);

    // Primary Dual Skylight - Radiant Golden Godray Spotlight on Pedestal
    this.centerLight = new THREE.SpotLight(0xffdf88, 3.4);
    this.centerLight.position.set(0, 11, 0.5);
    this.centerLight.target.position.set(0, 1.2, 0);
    this.centerLight.angle = 0.65;
    this.centerLight.penumbra = 0.45;
    this.centerLight.castShadow = true;
    this.centerLight.shadow.mapSize.width = 1024;
    this.centerLight.shadow.mapSize.height = 1024;
    this.scene.add(this.centerLight);
    this.scene.add(this.centerLight.target);

    // Secondary Skylight Spot
    this.secondaryLight = new THREE.SpotLight(0xffe299, 2.2);
    this.secondaryLight.position.set(0, 11, -5.5);
    this.secondaryLight.target.position.set(0, 0, -5.5);
    this.secondaryLight.angle = 0.7;
    this.secondaryLight.penumbra = 0.5;
    this.scene.add(this.secondaryLight);
    this.scene.add(this.secondaryLight.target);

    // Warm bounce fill light
    this.fillLight = new THREE.DirectionalLight(0x8a6d45, 0.4);
    this.fillLight.position.set(-5, 6, 8);
    this.scene.add(this.fillLight);
  }

  _setupAstraParticles() {
    this.astraStreams = [];
    const astraColors = [
      0x85bb65, // Dharti - Earth (Muted Golden-Green)
      0x4de8ff, // Jal - Water (Flowing Blue)
      0xe0e6ed, // Vayu - Wind (Silver-White)
      0xff6b35, // Agni - Fire (Orange-Red)
      0xa855f7  // Aakash - Celestial Sky (Violet-Blue)
    ];

    astraColors.forEach((color, i) => {
      const pCount = 90;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(pCount * 3);
      for (let j = 0; j < pCount * 3; j += 3) {
        pos[j] = (Math.random() - 0.5) * 0.8;
        pos[j + 1] = Math.random() * 0.5 + 1.2;
        pos[j + 2] = (Math.random() - 0.5) * 0.8;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

      const mat = new THREE.PointsMaterial({
        color: color,
        size: 0.12,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending
      });

      const points = new THREE.Points(geo, mat);
      points.visible = false;
      this.scene.add(points);
      this.astraStreams.push({ points, color, index: i });
    });
  }

  _onResize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.gameCamera.camera.aspect = window.innerWidth / window.innerHeight;
    this.gameCamera.camera.updateProjectionMatrix();
  }

  _checkExistingSave() {
    try {
      const data = localStorage.getItem("astrokalp_save_v1");
      return !!data;
    } catch (e) {
      return false;
    }
  }

  saveCheckpoint(stageName) {
    try {
      const saveData = {
        stage: stageName,
        puzzleCompleted: this.puzzle.isCompleted,
        puzzlePlacedCount: this.puzzle.placedCount,
        timestamp: Date.now()
      };
      localStorage.setItem("astrokalp_save_v1", JSON.stringify(saveData));
      this.hasSave = true;
      this.ui.updateContinueButton(true);
    } catch (e) {
      console.warn("Could not save checkpoint:", e);
    }
  }

  loadCheckpoint() {
    try {
      const saved = localStorage.getItem("astrokalp_save_v1");
      if (!saved) return null;
      return JSON.parse(saved);
    } catch (e) {
      return null;
    }
  }

  // --- PROGRESSION & GAME STATES ---

  startNewGame() {
    // Launch directly into sanctuary exploration without intro cinematic
    audio.setAmbience("sanctuary");
    this.enterSanctuary(false);
  }

  continueGame() {
    const save = this.loadCheckpoint();
    if (!save) {
      this.startNewGame();
      return;
    }

    if (save.stage === GameState.PEACEFUL_WORLD) {
      this.enterPeacefulWorld();
    } else if (save.stage === GameState.VILLAGE_RETURN) {
      this.enterVillageReturn();
    } else if (save.stage === GameState.EXIT_SEQUENCE) {
      this.enterSanctuary(true);
    } else {
      this.enterSanctuary(false);
    }
  }

  _runIntroCinematic() {
    // Intro cinematic removed - enter sanctuary directly
    this.enterSanctuary(false);
  }

  _finishIntroCinematic() {
    this.enterSanctuary(false);
  }

  enterSanctuary(withDoorOpen = false) {
    this.state = withDoorOpen ? GameState.EXIT_SEQUENCE : GameState.SANCTUARY;
    this.environment.switchEnvironment("sanctuary");
    this.ui.showScreen("gameplay-screen");
    this.gameCamera.setThirdPerson();

    this.player.canMove = true;
    this.player.position.set(0, 0, 8.0);
    this.companion.position.set(1.8, 0, 9.5);

    if (withDoorOpen) {
      this.environment.openAncientDoor();
      this.ui.setObjective("Exit the sanctuary through the ancient opened doorway.");
    } else {
      this.ui.setObjective("Investigate the ancient pedestal tablet in the sanctuary corridor.");
      this.saveCheckpoint(GameState.SANCTUARY);
    }

    audio.setAmbience("sanctuary");
  }

  handleInteraction(target) {
    if (target === "TABLET" && (this.state === GameState.SANCTUARY || this.state === GameState.PUZZLE)) {
      this.openPuzzle();
    } else if (target === "EXIT_DOOR" && this.state === GameState.EXIT_SEQUENCE) {
      this.enterPeacefulWorld();
    } else if (target === "MOUNTAIN_PATH" && this.state === GameState.PEACEFUL_WORLD) {
      this.enterVillageReturn();
    } else if (target === "GRANDMOTHER" && this.state === GameState.VILLAGE_RETURN) {
      this.triggerEnding();
    }
  }

  openPuzzle() {
    this.state = GameState.PUZZLE;
    this.player.canMove = false;
    this.gameCamera.setCinematic(new THREE.Vector3(0, 3.8, 2.2), new THREE.Vector3(0, 1.2, 0), 0.05);
    this.puzzle.open();
  }

  onPuzzleCompleted() {
    this.state = GameState.EXIT_SEQUENCE;
    this.saveCheckpoint(GameState.EXIT_SEQUENCE);
    if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp6-g4');

    // Close 2D puzzle modal cleanly
    this.puzzle.close();

    // Navigate to next blank HTML page
    window.location.href = "next.html";
  }

  enterPeacefulWorld() {
    this.state = GameState.PEACEFUL_WORLD;
    this.saveCheckpoint(GameState.PEACEFUL_WORLD);

    this.environment.switchEnvironment("peaceful");
    this.player.position.set(0, 0, 18.0);
    this.companion.position.set(1.6, 0, 19.5);
    this.player.canMove = true;
    this.gameCamera.setThirdPerson();

    audio.setAmbience("peaceful");
    this.ui.setObjective("Shaant Hota Sansaar: Follow the peaceful mountain trail through the recovering realm.");
    this.ui.showSubtitle("Aariv", "The sky is calm again. Nature is beginning to heal.", 4.5);
  }

  enterVillageReturn() {
    this.state = GameState.VILLAGE_RETURN;
    this.saveCheckpoint(GameState.VILLAGE_RETURN);

    this.environment.switchEnvironment("village");
    this.player.position.set(0, 0, 16.0);
    this.companion.position.set(1.5, 0, 17.5);
    this.player.canMove = true;
    this.gameCamera.setThirdPerson();

    audio.setAmbience("village");
    this.ui.setObjective("Gaon Wapsi: Approach your home village courtyard.");
    this.ui.showSubtitle("Lipika", "Look, Aariv... the village fires are burning peacefully. You are home.", 5.0);
  }

  triggerEnding() {
    this.state = GameState.ENDING;
    this.player.canMove = false;

    // Cinematic camera framing Aariv and his Grandmother
    this.gameCamera.setCinematic(
      new THREE.Vector3(0, 2.5, -1.0),
      new THREE.Vector3(0, 1.6, -4.5),
      0.03
    );

    this.ui.showSubtitle("Grandmother", "Aariv, my child... you have returned.", 4.0);

    setTimeout(() => {
      this.ui.showSubtitle("Aariv", "Dadi... the war is over. The Astras have returned to their source. I have no divine powers anymore.", 5.0);
    }, 4500);

    setTimeout(() => {
      this.ui.showSubtitle("Grandmother", "True power was never the celestial fire in your palms, Aariv. It was the choices you made with your courage.", 6.0);
    }, 10000);

    setTimeout(() => {
      this.ui.showScreen("ending-screen");
      audio.playVictoryChime();
    }, 17000);
  }

  togglePause() {
    if (this.state === GameState.MENU || this.state === GameState.INTRO || this.state === GameState.ENDING) return;
    if (this.state === GameState.PUZZLE) {
      this.closePuzzle();
      return;
    }
    this.isPaused = !this.isPaused;
    this.player.canMove = !this.isPaused;
    this.ui.togglePause(this.isPaused);
  }

  closePuzzle() {
    if (this.state === GameState.PUZZLE) {
      this.state = GameState.SANCTUARY;
      this.player.canMove = true;
      this.gameCamera.setThirdPerson();
      this.puzzle.close();
    }
  }

  returnToMainMenu() {
    this.isPaused = false;
    this.state = GameState.MENU;
    this.puzzle.close();
    this.ui.togglePause(false);
    this.ui.showScreen("main-menu-screen");
    audio.setAmbience("none");
  }

  // --- GLOBAL UPDATE TICK ---

  update(dt = 0.016) {
    if (this.isPaused) return;

    // 1. Update Player movement
    if (this.player) {
      this.player.update(this.interaction.keys, this.gameCamera.yaw, dt);
    }

    // 2. Update Lipika Companion
    if (this.companion) {
      this.companion.update(dt);
    }

    // 3. Update Camera
    if (this.gameCamera && this.player) {
      this.gameCamera.update(this.player.position, dt);
    }

    // 4. Update Environments
    if (this.environment) {
      this.environment.update(dt);
    }

    // 5. Update Proximity Interactions
    if (this.interaction && this.player) {
      this.interaction.checkProximity(this.player.position, this.state);
    }

    // 6. Update Astra Sacrifice Particle streams (during Intro)
    if (this.state === GameState.INTRO && this.astraStreams) {
      this.astraStreams.forEach((stream, idx) => {
        const pos = stream.points.geometry.attributes.position;
        const time = performance.now() * 0.002;
        for (let i = 0; i < pos.count * 3; i += 3) {
          pos.array[i + 1] += dt * 2.5; // rising
          pos.array[i] += Math.sin(time + idx + i) * 0.02;
          pos.array[i + 2] += Math.cos(time + idx + i) * 0.02;

          if (pos.array[i + 1] > 9.0) {
            pos.array[i + 1] = 1.0;
            pos.array[i] = (Math.random() - 0.5) * 0.5;
            pos.array[i + 2] = (Math.random() - 0.5) * 0.5;
          }
        }
        pos.needsUpdate = true;
      });
    }

    // 7. Render 3D Scene
    this.renderer.render(this.scene, this.gameCamera.camera);
  }
}
