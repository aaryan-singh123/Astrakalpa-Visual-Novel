/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Puzzles Manager: All 4 Interactive Celestial Puzzles
 * 1. The Three Celestial Symbols
 * 2. The Balance of the Sky
 * 3. The Reflection of Stars
 * 4. The Lost Constellation
 */

import * as THREE from 'three';
import { soundEngine } from './audio.js';

export class PuzzleManager {
  constructor(scene, physics, level) {
    this.scene = scene;
    this.physics = physics;
    this.level = level;
    this.ui = null;
    this.checkpoints = null;

    // Puzzle completion flags
    this.completed = {
      puzzle1: false,
      puzzle2: false,
      puzzle3: false,
      puzzle4: false
    };

    // Shared Materials
    this.stoneMat = new THREE.MeshStandardMaterial({ color: 0x7c7365, roughness: 0.8 });
    this.goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.35, metalness: 0.85 });
    this.activeRuneMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 2.5
    });

    // Subsystem data
    this.puzzle1 = {
      symbols: [],
      currentSequence: [],
      targetSequence: [],
      isDisplaying: false,
      hasPlayedSequence: false
    };
    this.puzzle2 = { platforms: [], objects: [], targetWeight: 8, mechanism: null, gaugePillars: [], energyBeams: [] };
    this.puzzle3 = { source: null, mirrors: [], targetCrystal: null, beamLines: [] };
    this.puzzle4 = {
      patterns: [
        // PHASE 1: PATTERNS 1, 2, 3 (From User Image 1, Row 1)
        {
          id: 0,
          name: "Azure Sceptre",
          phase: 1,
          starsNeeded: 8,
          requiredNodes: [0, 1, 2, 3, 5, 6, 7, 8], // 8 nodes of 3x3 (node 4 empty)
          connections: [
            [0, 3], [3, 6], [6, 7],               // Left & bottom L-hook frame
            [3, 5],                               // Horizontal mid beam
            [1, 5],                               // Angular top-center to mid-right ray
            [7, 2],                               // Diagonal from bottom-center to top-right
            [1, 8]                                // Diagonal from top-center to bottom-right
          ],
          color: 0x38bdf8,
          emissive: 0x0284c7,
          cssColor: "#38bdf8"
        },
        {
          id: 1,
          name: "Emerald Anchor",
          phase: 1,
          starsNeeded: 9,
          requiredNodes: [0, 1, 2, 3, 4, 5, 6, 7, 8], // All 9 nodes
          connections: [
            [0, 3], [3, 6], [6, 7],               // Left & bottom L-hook frame
            [7, 4],                               // Upright from bottom-center to center
            [4, 8], [4, 5],                       // Center radiating to bottom-right & mid-right
            [4, 3],                               // Center to mid-left
            [4, 1], [4, 2],                       // Center radiating to top-center & top-right
            [2, 5]                                // Right vertical column
          ],
          color: 0x22c55e,
          emissive: 0x15803d,
          cssColor: "#22c55e"
        },
        {
          id: 2,
          name: "Amethyst Ray",
          phase: 1,
          starsNeeded: 6,
          requiredNodes: [0, 3, 4, 5, 6, 8],     // 6 nodes (nodes 1, 2, 7 empty)
          connections: [
            [0, 3],                               // Left top vertical
            [0, 4],                               // Diagonal top-left to center
            [3, 4], [4, 5],                       // Horizontal cross through center
            [6, 4],                               // Diagonal bottom-left to center
            [8, 4]                                // Diagonal bottom-right to center
          ],
          color: 0xc084fc,
          emissive: 0x9333ea,
          cssColor: "#c084fc"
        },
        // PHASE 2: PATTERNS 4, 5, 6 (From User Image 1, Row 2)
        {
          id: 3,
          name: "Sapphire Nova",
          phase: 2,
          starsNeeded: 7,
          requiredNodes: [0, 2, 3, 4, 5, 6, 8], // 7 nodes (nodes 1, 7 empty)
          connections: [
            [0, 4], [2, 4],                       // Upper diagonals to center
            [0, 5], [2, 3],                       // Intersecting diagonals
            [3, 4], [4, 5],                       // Horizontal cross
            [6, 4], [8, 4]                        // Lower diagonals to center
          ],
          color: 0x818cf8,
          emissive: 0x4f46e5,
          cssColor: "#818cf8"
        },
        {
          id: 4,
          name: "Ruby Wing",
          phase: 2,
          starsNeeded: 7,
          requiredNodes: [0, 2, 3, 4, 5, 6, 8], // 7 nodes (nodes 1, 7 empty)
          connections: [
            [0, 3],                               // Left vertical wing
            [2, 5],                               // Right vertical wing
            [0, 4], [2, 4],                       // Upper diagonal wings to center
            [3, 4], [4, 5],                       // Horizontal body cross
            [6, 4], [8, 4]                        // Lower diagonal legs
          ],
          color: 0xf43f5e,
          emissive: 0xbe123c,
          cssColor: "#f43f5e"
        },
        {
          id: 5,
          name: "Radiant Astra",
          phase: 2,
          starsNeeded: 9,
          requiredNodes: [0, 1, 2, 3, 4, 5, 6, 7, 8], // All 9 nodes
          connections: [
            [4, 0], [4, 1], [4, 2], [4, 3],       // 8-way starburst radiating from center
            [4, 5], [4, 6], [4, 7], [4, 8],
            [0, 5], [2, 3],                       // Cross-diagonal outer rays
            [6, 1], [8, 1]                        // Lower diagonal convergence
          ],
          color: 0xfbbf24,
          emissive: 0xd97706,
          cssColor: "#fbbf24"
        }
      ],
      currentPatternIndex: 0,
      currentPhase: 1,
      completedPatterns: [false, false, false, false, false, false],
      nodes: [],
      // 22 Decoy / Confusion Diamond Indices (Indices 9 through 30)
      decoyIndices: Array.from({ length: 22 }, (_, i) => i + 9),
      targetConnections: [
        [0, 3], [3, 6], [6, 7], [3, 5], [1, 5], [7, 2], [1, 8]
      ],
      centralCrystal: null,
      connectionLines: [],
      altarPos: new THREE.Vector3(-8.5, 125, 575),
      altarMesh: null,
      muralGroup: null,
      muralPanels: [],
      headerMesh: null,
      headerCanvas: null,
      activePanelBorder: null
    };

    // 3-Step Contextual Hint System for All 4 Puzzles
    this.puzzleHints = {
      1: {
        title: "Puzzle 1: The Celestial Memory Echo",
        hints: [
          { level: 1, type: "Subtle Clue", text: "Observe the symbols closely from the entrance beacon: each celestial symbol flashes 4 times in a random 12-step sequence." },
          { level: 2, type: "Approach", text: "Each object (Sun, Moon, Star) blinks exactly 4 times in random order (12 blinks total). Memorize the full order. If you make a mistake, a new pattern will be generated!" },
          { level: 3, type: "Exact Solution", text: "Watch the random blinking pattern carefully at the beacon, then press E on each pedestal in that exact sequence to open the gate." }
        ]
      },
      2: {
        title: "Puzzle 2: The Balance of the Sky",
        hints: [
          { level: 1, type: "Subtle Clue", text: "The celestial balance requires absolute equilibrium. The central mechanism awakens when all three platforms bear a total weight of exactly 8." },
          { level: 2, type: "Approach", text: "There are 11 ancient relics totaling 33 in weight across the chamber's shrines, but each scale needs only 8 (total 24). Exactly 9 weight units are decoys that should NOT be placed on any scale!" },
          { level: 3, type: "Exact Solution", text: "Place balanced sets of 8: Platform 1 = Monolith (6) + Astra Core (2). Platform 2 = Sun Urn (5) + Sacred Relic (3). Platform 3 = Star Ingot (4) + Chandra Urn (4). Leave the remaining 5 relics on the floor!" }
        ]
      },
      3: {
        title: "Puzzle 3: The Reflection of Stars",
        hints: [
          { level: 1, type: "Subtle Clue", text: "The five ancient mirrors are arranged in a sacred pentagram star formation across the temple chamber floor." },
          { level: 2, type: "Approach", text: "Rotate each mirror in 90-degree increments so the reflected beam draws the complete 5-pointed star pattern into the central crystal." },
          { level: 3, type: "Exact Solution", text: "Align the 5 mirrors in star order (M1 -> M3 -> M5 -> M2 -> M4) to guide the beam into the central altar crystal." }
        ]
      },
      4: {
        title: "Puzzle 4: The Lost Constellation",
        hints: [
          { level: 1, type: "Subtle Clue", text: "Study the grand celestial wall fresco. It reveals 6 sacred constellations across two distinct phases (Phase 1: Azure Sceptre, Emerald Anchor, Amethyst Ray | Phase 2: Sapphire Nova, Ruby Wing, Radiant Astra)." },
          { level: 2, type: "Approach", text: "Connect only the required diamonds on the 3x3 core grid (X = -5, 0, 5; Z = 582, 593, 604). Beware the 22 decoy diamonds scattered between and around the grid—activating a false star will destabilize the constellation!" },
          { level: 3, type: "Exact Solution", text: "Phase 1: Pattern 1 = 8 nodes (leave center empty); Pattern 2 = all 9 nodes; Pattern 3 = 6 nodes (0, 3, 4, 5, 6, 8). Phase 2: Pattern 4 = 7 nodes; Pattern 5 = 7 nodes (Ruby Butterfly); Pattern 6 = all 9 nodes (Radiant 8-way Astra). Extinguish any decoy stars!" }
        ]
      }
    };

    this.buildAllPuzzles();
  }

  setUI(ui) {
    this.ui = ui;
  }

  setCheckpoints(checkpoints) {
    this.checkpoints = checkpoints;
  }

  getHint(puzzleId, hintLevel = 1) {
    const p = this.puzzleHints[puzzleId];
    if (!p) return null;
    const clampedLevel = Math.max(1, Math.min(3, hintLevel));
    return p.hints[clampedLevel - 1];
  }

  getPuzzleHintData(puzzleId) {
    return this.puzzleHints[puzzleId] || null;
  }

  buildAllPuzzles() {
    this.buildPuzzle1();
    this.buildPuzzle2();
    this.buildPuzzle3();
    this.buildPuzzle4();
  }

  // ==========================================================================
  // PUZZLE 1: THE CELESTIAL MEMORY ECHO (Z ~ 420, Y = 125)
  // Symbols blink in a random sequence; player must remember & repeat in order.
  // Activated by pressing [E] on the Celestial Memory Beacon at (0, 125.5, 395).
  // ==========================================================================
  buildPuzzle1() {
    this.puzzle1.beaconPos = new THREE.Vector3(0, 125.5, 395);

    // Decorative celestial floor rune aura ring around the entrance beacon
    const auraRingGeo = new THREE.RingGeometry(1.5, 1.85, 32);
    const auraRingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.5,
      side: THREE.DoubleSide
    });
    const auraRing = new THREE.Mesh(auraRingGeo, auraRingMat);
    auraRing.rotation.x = -Math.PI / 2;
    auraRing.position.set(0, 125.12, 395);
    this.scene.add(auraRing);
    this.puzzle1.beaconAuraRing = auraRing;

    const symbolDefs = [
      { id: 'star', name: 'Tara (Star)', pos: new THREE.Vector3(-5.5, 125, 420), color: 0xa855f7, symbolShape: 'star' },
      { id: 'moon', name: 'Chandra (Moon)', pos: new THREE.Vector3(0, 125, 420), color: 0x38bdf8, symbolShape: 'crescent' },
      { id: 'sun', name: 'Surya (Sun)', pos: new THREE.Vector3(5.5, 125, 420), color: 0xf59e0b, symbolShape: 'circle' }
    ];

    symbolDefs.forEach(def => {
      const group = new THREE.Group();
      group.position.copy(def.pos);

      // Grand Stone Pedestal
      const pedGeo = new THREE.CylinderGeometry(1.1, 1.35, 1.8, 8);
      const ped = new THREE.Mesh(pedGeo, this.stoneMat);
      ped.position.y = 0.9;
      group.add(ped);
      this.physics.registerCollider(ped);

      // Carved Emblem on top - starts dormant dark celestial slate
      const emblemGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.2, 16);
      const emblemMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        emissive: 0x000000,
        emissiveIntensity: 0,
        roughness: 0.5,
        metalness: 0.3
      });
      const emblem = new THREE.Mesh(emblemGeo, emblemMat);
      emblem.position.y = 1.9;
      group.add(emblem);

      // Floating Celestial Icon - large, distinct, starts dormant
      let iconGeo;
      if (def.symbolShape === 'circle') iconGeo = new THREE.SphereGeometry(0.65, 16, 16);
      else if (def.symbolShape === 'crescent') iconGeo = new THREE.TorusGeometry(0.6, 0.16, 8, 16, Math.PI * 1.5);
      else iconGeo = new THREE.OctahedronGeometry(0.65, 0);

      const iconMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        emissive: 0x000000,
        emissiveIntensity: 0,
        roughness: 0.3,
        metalness: 0.4
      });
      const icon = new THREE.Mesh(iconGeo, iconMat);
      icon.position.y = 2.85;
      group.add(icon);

      const light = new THREE.PointLight(def.color, 0, 14);
      light.position.y = 2.85;
      group.add(light);

      this.scene.add(group);

      this.puzzle1.symbols.push({
        id: def.id,
        name: def.name,
        group: group,
        emblem: emblem,
        icon: icon,
        light: light,
        color: def.color,
        isLit: false,
        interactPos: def.pos.clone().add(new THREE.Vector3(0, 1.5, 0))
      });
    });

    // Generate random memory sequence (each of the 3 symbols blinks 4 times = 12 total blinks)
    this.generatePuzzle1Sequence();
  }

  generatePuzzle1Sequence() {
    // Each object ('star', 'moon', 'sun') appears exactly 4 times in random sequence (12 blinks total)
    const pool = [
      'star', 'star', 'star', 'star',
      'moon', 'moon', 'moon', 'moon',
      'sun', 'sun', 'sun', 'sun'
    ];
    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    this.puzzle1.targetSequence = pool;
    this.puzzle1.currentSequence = [];
    this.puzzle1.isDisplaying = false;
    this.puzzle1.hasPlayedSequence = false;
  }

  // Triggered when player presses [E] on the Celestial Memory Beacon at (0, 125.5, 395)
  triggerBeacon() {
    if (this.completed.puzzle1 || this.puzzle1.isDisplaying) return;
    soundEngine.playInteract();

    // Pulse beacon crystal in checkpoints if available
    if (this.checkpoints) {
      const b = this.checkpoints.beacons.find(beacon => beacon.cp.id === 4);
      if (b) {
        b.crystal.material.color.setHex(0x38bdf8);
        b.crystal.material.emissive.setHex(0x38bdf8);
        b.crystal.material.emissiveIntensity = 4.0;
        b.light.intensity = 3.5;
        setTimeout(() => {
          if (b.cp.reached) {
            b.crystal.material.emissiveIntensity = 2.5;
            b.light.intensity = 2.0;
          }
        }, 800);
      }
    }

    if (this.puzzle1.beaconAuraRing) {
      this.puzzle1.beaconAuraRing.material.emissiveIntensity = 3.5;
    }

    this.playBlinkSequence();
  }

  playBlinkSequence(onComplete = null) {
    if (this.puzzle1.isDisplaying || this.completed.puzzle1) return;
    this.puzzle1.isDisplaying = true;
    this.resetPuzzle1();

    const seq = this.puzzle1.targetSequence;
    let step = 0;
    const noteMap = { star: 0, moon: 1, sun: 2 };

    const blinkNext = () => {
      if (this.completed.puzzle1) {
        this.puzzle1.isDisplaying = false;
        return;
      }
      if (step >= seq.length) {
        this.resetPuzzle1();
        this.puzzle1.isDisplaying = false;
        this.puzzle1.hasPlayedSequence = true;
        if (this.puzzle1.beaconAuraRing) {
          this.puzzle1.beaconAuraRing.material.emissiveIntensity = 1.5;
        }
        if (this.ui) this.ui.showToast("SEQUENCE OBSERVED", "All symbols have blinked 4 times! Now activate them in order.");
        if (onComplete) onComplete();
        return;
      }

      const symId = seq[step];
      const sym = this.puzzle1.symbols.find(s => s.id === symId);
      if (sym) {
        // Flash celestial symbol with bright colors and light
        sym.emblem.material.color.setHex(sym.color);
        sym.emblem.material.emissive.setHex(sym.color);
        sym.emblem.material.emissiveIntensity = 4.5;
        sym.icon.material.color.setHex(sym.color);
        sym.icon.material.emissive.setHex(sym.color);
        sym.icon.material.emissiveIntensity = 4.5;
        sym.light.color.setHex(sym.color);
        sym.light.intensity = 4.0;
        soundEngine.playRuneBlink(noteMap[symId] ?? step);

        setTimeout(() => {
          sym.emblem.material.color.setHex(0x334155);
          sym.emblem.material.emissive.setHex(0x000000);
          sym.emblem.material.emissiveIntensity = 0;
          sym.icon.material.color.setHex(0x334155);
          sym.icon.material.emissive.setHex(0x000000);
          sym.icon.material.emissiveIntensity = 0;
          sym.light.intensity = 0;

          step++;
          setTimeout(blinkNext, 250);
        }, 550);
      } else {
        step++;
        blinkNext();
      }
    };

    setTimeout(blinkNext, 400);
  }

  interactPuzzle1(symbolId) {
    if (this.completed.puzzle1 || this.puzzle1.isDisplaying) return;

    if (!this.puzzle1.hasPlayedSequence) {
      if (this.ui) this.ui.showToast("CELESTIAL BEACON", "Activate the beacon at the entrance first to reveal the sequence!");
      return;
    }

    const sym = this.puzzle1.symbols.find(s => s.id === symbolId);
    if (!sym) return;

    const currentIdx = this.puzzle1.currentSequence.length;
    const expectedId = this.puzzle1.targetSequence[currentIdx];

    if (symbolId === expectedId) {
      // Correct input in sequence!
      this.puzzle1.currentSequence.push(symbolId);
      sym.isLit = true;
      sym.emblem.material.color.setHex(sym.color);
      sym.emblem.material.emissive.setHex(sym.color);
      sym.emblem.material.emissiveIntensity = 4.5;
      sym.icon.material.color.setHex(sym.color);
      sym.icon.material.emissive.setHex(sym.color);
      sym.icon.material.emissiveIntensity = 4.5;
      sym.light.color.setHex(sym.color);
      sym.light.intensity = 4.0;
      const noteMap = { star: 0, moon: 1, sun: 2 };
      soundEngine.playRuneBlink(noteMap[symbolId] ?? currentIdx);

      // Settle down after 300ms so subsequent presses on the same symbol visibly flash again
      setTimeout(() => {
        if (!this.completed.puzzle1 && !this.puzzle1.isDisplaying) {
          sym.emblem.material.emissiveIntensity = 2.0;
          sym.icon.material.emissiveIntensity = 2.0;
          sym.light.intensity = 2.0;
        }
      }, 300);

      // Check if full 12-step sequence completed
      if (this.puzzle1.currentSequence.length === this.puzzle1.targetSequence.length) {
        this.completed.puzzle1 = true;
        this.puzzle1.symbols.forEach(s => {
          s.isLit = true;
          s.emblem.material.color.setHex(s.color);
          s.emblem.material.emissive.setHex(s.color);
          s.emblem.material.emissiveIntensity = 4.5;
          s.icon.material.color.setHex(s.color);
          s.icon.material.emissive.setHex(s.color);
          s.icon.material.emissiveIntensity = 4.5;
          s.light.color.setHex(s.color);
          s.light.intensity = 4.0;
        });
        soundEngine.playPuzzleSolved();
        soundEngine.playDoorOpen();
        this.openDoor(this.level.door1);
        if (this.ui) this.ui.showToast("STAGE 5 COMPLETE", "All 12 celestial echoes matched! Gate opened!");
      }
    } else {
      // Wrong sequence!
      soundEngine.playPuzzleError();
      this.puzzle1.symbols.forEach(s => {
        s.emblem.material.color.setHex(0xef4444);
        s.emblem.material.emissive.setHex(0xef4444);
        s.emblem.material.emissiveIntensity = 4.0;
        s.icon.material.color.setHex(0xef4444);
        s.icon.material.emissive.setHex(0xef4444);
        s.icon.material.emissiveIntensity = 4.0;
        s.light.color.setHex(0xef4444);
        s.light.intensity = 4.0;
      });

      this.puzzle1.isDisplaying = true;
      if (this.ui) this.ui.showToast("PATTERN RESET", "Incorrect order! A new sequence has formed. Press [E] at the beacon to observe.");
      setTimeout(() => {
        this.resetPuzzle1();
        // GENERATE A BRAND NEW RANDOM SEQUENCE EVERY TIME THE PLAYER FAILS!
        this.generatePuzzle1Sequence();
        this.puzzle1.hasPlayedSequence = false;
        this.puzzle1.isDisplaying = false;
      }, 950);
    }
  }

  resetPuzzle1() {
    this.puzzle1.currentSequence = [];
    this.puzzle1.symbols.forEach(s => {
      s.isLit = false;
      s.emblem.material.color.setHex(0x334155);
      s.emblem.material.emissive.setHex(0x000000);
      s.emblem.material.emissiveIntensity = 0;
      s.icon.material.color.setHex(0x334155);
      s.icon.material.emissive.setHex(0x000000);
      s.icon.material.emissiveIntensity = 0;
      s.light.color.setHex(s.color);
      s.light.intensity = 0;
    });
  }

  // ==========================================================================
  // PUZZLE 2: THE BALANCE OF THE SKY (STAGE 6) (Z ~ 475, Y = 125)
  // 3 Balance Platforms (Surya, Soma, Vayu), 11 ancient relics with weights totaling 33:
  // Target weight = 8 on each platform! (Total 24 required on scales)
  // Exactly 9 weight units of decoy relics must remain on the sanctuary floor!
  // Features:
  // - Real-time vertical scale displacement
  // - 3 Glowing Rune Gauge Pillars with 8-level pips and overload warnings
  // - 3 Harmonic Energy Laser Beams converging into Central Celestial Core
  // - Sanskrit Wisdom Riddle Stele & 11 carved shrine pedestals
  // ==========================================================================
  buildPuzzle2() {
    this.puzzle2.targetWeight = 8;
    this.puzzle2.platforms = [];
    this.puzzle2.objects = [];
    this.puzzle2.gaugePillars = [];
    this.puzzle2.energyBeams = [];

    const platDefs = [
      { id: 1, name: 'Surya Scale (Solar Left)', pos: new THREE.Vector3(-8, 125, 475), color: 0xf59e0b, emissive: 0xd97706 },
      { id: 2, name: 'Soma Scale (Lunar Center)', pos: new THREE.Vector3(0, 125, 475), color: 0x38bdf8, emissive: 0x0284c7 },
      { id: 3, name: 'Vayu Scale (Wind Right)', pos: new THREE.Vector3(8, 125, 475), color: 0xa855f7, emissive: 0x7e22ce }
    ];

    platDefs.forEach(def => {
      const group = new THREE.Group();
      group.position.copy(def.pos);

      // Floating balance pan with dual-tiered rim
      const panGeo = new THREE.CylinderGeometry(2.6, 2.2, 0.45, 14);
      const panMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        roughness: 0.35,
        metalness: 0.75
      });
      const pan = new THREE.Mesh(panGeo, panMat);
      pan.position.y = 0.22;
      group.add(pan);
      this.physics.registerCollider(pan);

      // Element Sigil Inlay Medallion
      const sigilGeo = new THREE.CylinderGeometry(1.5, 1.5, 0.04, 12);
      const sigilMat = new THREE.MeshStandardMaterial({
        color: def.color,
        emissive: def.emissive,
        emissiveIntensity: 0.8,
        roughness: 0.2
      });
      const sigil = new THREE.Mesh(sigilGeo, sigilMat);
      sigil.position.y = 0.45;
      group.add(sigil);

      // Suspender chain with glowing anchor ring
      const chainGeo = new THREE.CylinderGeometry(0.06, 0.06, 6.5, 6);
      const chain = new THREE.Mesh(chainGeo, this.goldMat);
      chain.position.y = 3.5;
      group.add(chain);

      const ringGeo = new THREE.TorusGeometry(0.5, 0.08, 8, 16);
      const ringMat = new THREE.MeshStandardMaterial({ color: def.color, emissive: def.emissive, emissiveIntensity: 1.0 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 6.6;
      ring.rotation.x = Math.PI / 2;
      group.add(ring);

      this.scene.add(group);

      // --- Vedic Gauge Pillar behind each scale ---
      const pillarPos = new THREE.Vector3(def.pos.x, 125, def.pos.z + 4.2);
      const pillarGroup = new THREE.Group();
      pillarGroup.position.copy(pillarPos);

      // Tall Stone Column
      const colGeo = new THREE.BoxGeometry(1.2, 5.0, 1.0);
      const col = new THREE.Mesh(colGeo, this.stoneMat);
      col.position.y = 2.5;
      pillarGroup.add(col);

      // Gold capital on top
      const capGeo = new THREE.BoxGeometry(1.6, 0.4, 1.4);
      const cap = new THREE.Mesh(capGeo, this.goldMat);
      cap.position.y = 5.2;
      pillarGroup.add(cap);

      // 8 Vertical Crystal Gauge Pips (Levels 1 to 8)
      const gaugePips = [];
      for (let p = 0; p < 8; p++) {
        const pipGeo = new THREE.BoxGeometry(0.45, 0.24, 0.15);
        const pipMat = new THREE.MeshStandardMaterial({
          color: 0x334155,
          emissive: 0x000000,
          roughness: 0.2
        });
        const pipMesh = new THREE.Mesh(pipGeo, pipMat);
        pipMesh.position.set(0, 0.8 + p * 0.48, -0.52); // Facing south towards player
        pillarGroup.add(pipMesh);
        gaugePips.push(pipMesh);
      }

      // Apex Crown Pip (Lights up on Overload > 8)
      const crownGeo = new THREE.OctahedronGeometry(0.28, 0);
      const crownMat = new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x000000 });
      const crownMesh = new THREE.Mesh(crownGeo, crownMat);
      crownMesh.position.set(0, 5.6, -0.2);
      pillarGroup.add(crownMesh);

      this.scene.add(pillarGroup);
      this.puzzle2.gaugePillars.push(pillarGroup);

      // --- Harmonic Energy Laser Beam connecting Scale to Mechanism Core ---
      const corePos = new THREE.Vector3(0, 128.8, 485);
      const startBeamPos = new THREE.Vector3(def.pos.x, 125.5, def.pos.z);
      const beamMesh = this.createEnergyBeam(startBeamPos, corePos);
      this.puzzle2.energyBeams.push(beamMesh);

      this.puzzle2.platforms.push({
        id: def.id,
        name: def.name,
        pos: def.pos.clone(),
        group: group,
        panMesh: pan,
        sigilMesh: sigil,
        beamMesh: beamMesh,
        gaugePips: gaugePips,
        crownMesh: crownMesh,
        currentWeight: 0,
        placedObjects: [],
        baseY: 125,
        targetY: 125
      });
    });

    // --- Sanskrit Wisdom Riddle Stele in Center Courtyard ---
    const steleGroup = new THREE.Group();
    steleGroup.position.set(0, 125.0, 469.0);

    const steleBaseGeo = new THREE.CylinderGeometry(1.8, 2.2, 0.6, 8);
    const steleBase = new THREE.Mesh(steleBaseGeo, this.stoneMat);
    steleBase.position.y = 0.3;
    steleGroup.add(steleBase);

    const steleStoneGeo = new THREE.BoxGeometry(2.4, 2.2, 0.5);
    const steleStone = new THREE.Mesh(steleStoneGeo, this.stoneMat);
    steleStone.position.y = 1.6;
    steleGroup.add(steleStone);
    this.physics.registerCollider(steleStone);

    // Inscribed Gold Plaque
    const plaqueGeo = new THREE.PlaneGeometry(2.1, 1.8);
    const plaqueMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.3,
      metalness: 0.8
    });
    const plaque = new THREE.Mesh(plaqueGeo, plaqueMat);
    plaque.position.set(0, 1.6, -0.27);
    plaque.rotation.y = Math.PI;
    steleGroup.add(plaque);

    const steleGemGeo = new THREE.OctahedronGeometry(0.35, 0);
    const steleGem = new THREE.Mesh(steleGemGeo, new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.5
    }));
    steleGem.position.set(0, 3.0, 0);
    steleGroup.add(steleGem);

    this.scene.add(steleGroup);

    // --- 11 Ancient Relics with Distinct Geometries & Weights (Total Weight: 33) ---
    // Target = 8 per platform (3 x 8 = 24 required, exactly 9 weight of decoys left on floor)
    const objectDefs = [
      // 1. Heavy Obsidian Monolith (Weight: 6) - Tall dark monolith
      { id: 'heavy_monolith', name: 'Heavy Obsidian Monolith', weight: 6, geo: new THREE.BoxGeometry(0.85, 1.35, 0.85), color: 0x27272a, startPos: new THREE.Vector3(-8.0, 125.6, 461.0) },
      // 2. Ancient Sun Urn (Weight: 5) - Golden Solar Vessel
      { id: 'sun_urn', name: 'Ancient Sun Urn', weight: 5, geo: new THREE.CylinderGeometry(0.48, 0.6, 1.1, 8), color: 0xf59e0b, startPos: new THREE.Vector3(-5.5, 125.6, 459.0) },
      // 3. Star Iron Ingot (Weight: 4) - Heavy metallic star bar
      { id: 'star_ingot', name: 'Star Iron Ingot', weight: 4, geo: new THREE.BoxGeometry(0.95, 0.45, 0.55), color: 0x475569, startPos: new THREE.Vector3(0.0, 125.6, 458.0) },
      // 4. Chandra Silver Urn (Weight: 4) - Luminous Silver Urn
      { id: 'chandra_urn', name: 'Chandra Silver Urn', weight: 4, geo: new THREE.CylinderGeometry(0.42, 0.55, 1.05, 8), color: 0x94a3b8, startPos: new THREE.Vector3(5.5, 125.6, 459.0) },
      // 5. Agni Fire Prism (Weight: 3) - Triangular Crimson Wedge
      { id: 'agni_prism', name: 'Agni Fire Prism', weight: 3, geo: new THREE.CylinderGeometry(0.48, 0.48, 0.85, 3), color: 0xef4444, startPos: new THREE.Vector3(-2.8, 125.6, 464.0) },
      // 6. Sacred Relic (Weight: 3) - Bronze Temple Relic
      { id: 'sacred_relic', name: 'Sacred Relic', weight: 3, geo: new THREE.CylinderGeometry(0.45, 0.38, 0.95, 8), color: 0xd97706, startPos: new THREE.Vector3(-7.5, 125.6, 466.0) },
      // 7. Astra Core (Weight: 2) - Amethyst 12-sided Dodecahedron
      { id: 'astra_core', name: 'Astra Core', weight: 2, geo: new THREE.DodecahedronGeometry(0.44, 0), color: 0xa855f7, startPos: new THREE.Vector3(8.0, 125.6, 461.0) },
      // 8. Vayu Wind Octahedron (Weight: 2) - Emerald Octahedron
      { id: 'vayu_prism', name: 'Vayu Wind Octahedron', weight: 2, geo: new THREE.OctahedronGeometry(0.44, 0), color: 0x10b981, startPos: new THREE.Vector3(7.5, 125.6, 466.0) },
      // 9. Celestial Crystal (Weight: 2) - Sapphire 20-sided Icosahedron
      { id: 'celestial_crystal', name: 'Celestial Crystal', weight: 2, geo: new THREE.IcosahedronGeometry(0.44, 0), color: 0x0284c7, startPos: new THREE.Vector3(10.0, 125.5, 463.0) },
      // 10. Moon Shard (Weight: 1) - Silvery White Cone
      { id: 'moon_shard', name: 'Moon Shard', weight: 1, geo: new THREE.ConeGeometry(0.35, 0.85, 6), color: 0xf8fafc, startPos: new THREE.Vector3(2.8, 125.5, 464.0) },
      // 11. Astral Pebble (Weight: 1) - White Geodesic Sphere
      { id: 'astral_pebble', name: 'Astral Pebble', weight: 1, geo: new THREE.DodecahedronGeometry(0.34, 1), color: 0xe2e8f0, startPos: new THREE.Vector3(-10.0, 125.5, 463.0) }
    ];

    objectDefs.forEach(def => {
      // Build small carved pedestal stand beneath relic
      const pedGeo = new THREE.CylinderGeometry(0.65, 0.75, 0.35, 8);
      const ped = new THREE.Mesh(pedGeo, this.stoneMat);
      ped.position.set(def.startPos.x, 125.18, def.startPos.z);
      this.scene.add(ped);

      // Gold rim trim
      const rimGeo = new THREE.TorusGeometry(0.6, 0.04, 6, 12);
      const rim = new THREE.Mesh(rimGeo, this.goldMat);
      rim.position.set(def.startPos.x, 125.36, def.startPos.z);
      rim.rotation.x = Math.PI / 2;
      this.scene.add(rim);

      const mat = new THREE.MeshStandardMaterial({
        color: def.color,
        roughness: 0.35,
        metalness: 0.65
      });
      const mesh = new THREE.Mesh(def.geo, mat);
      mesh.position.copy(def.startPos);
      mesh.castShadow = true;
      this.scene.add(mesh);

      this.puzzle2.objects.push({
        id: def.id,
        name: def.name,
        weight: def.weight,
        mesh: mesh,
        currentPlatform: null,
        isCarried: false
      });
    });

    // Central Mechanism (Balance Pillar & Core Sphere)
    const mechGeo = new THREE.CylinderGeometry(1.2, 1.6, 3.5, 8);
    const mech = new THREE.Mesh(mechGeo, this.stoneMat);
    mech.position.set(0, 126.7, 485);
    this.scene.add(mech);
    this.physics.registerCollider(mech);

    const mechCoreGeo = new THREE.SphereGeometry(0.7, 14, 14);
    this.mechCoreMesh = new THREE.Mesh(mechCoreGeo, new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0x000000,
      roughness: 0.2
    }));
    this.mechCoreMesh.position.set(0, 128.8, 485);
    this.scene.add(this.mechCoreMesh);
    this.puzzle2.mechanism = this.mechCoreMesh;
  }

  // Helper: Create an energy beam cylinder between two 3D vectors
  createEnergyBeam(startPos, endPos) {
    const dir = new THREE.Vector3().subVectors(endPos, startPos);
    const length = dir.length();
    const halfDir = dir.clone().multiplyScalar(0.5);
    const center = new THREE.Vector3().addVectors(startPos, halfDir);

    const geo = new THREE.CylinderGeometry(0.08, 0.08, length, 8);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 2.0,
      transparent: true,
      opacity: 0.85
    });
    const beam = new THREE.Mesh(geo, mat);
    beam.position.copy(center);

    const up = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
    beam.quaternion.copy(quat);
    beam.visible = false;
    this.scene.add(beam);
    return beam;
  }

  // Place carried object on nearest platform or floor
  placeObjectOnPlatform(player, platformId) {
    if (!player.carriedObject) return;

    const plat = this.puzzle2.platforms.find(p => p.id === platformId);
    if (!plat) return;

    const carried = player.drop();
    if (!carried) return;

    const obj = this.puzzle2.objects.find(o => o.mesh === carried.mesh);
    if (obj) {
      obj.currentPlatform = plat;
      plat.placedObjects.push(obj);

      this.repositionPlatformObjects(plat);
      this.recalculateWeights();
      soundEngine.playInteract();
    }
  }

  repositionPlatformObjects(plat) {
    const count = plat.placedObjects.length;
    const radius = count > 1 ? 0.85 : 0;
    plat.placedObjects.forEach((o, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      const ox = Math.cos(angle) * radius;
      const oz = Math.sin(angle) * radius;
      o.mesh.position.set(plat.pos.x + ox, plat.group.position.y + 0.65, plat.pos.z + oz);
    });
  }

  pickUpRelic(player, relicMesh) {
    if (player.carriedObject) return false;

    const obj = this.puzzle2.objects.find(o => o.mesh === relicMesh);
    if (!obj) return false;

    // Remove from platform if it was on one
    if (obj.currentPlatform) {
      const idx = obj.currentPlatform.placedObjects.indexOf(obj);
      if (idx !== -1) obj.currentPlatform.placedObjects.splice(idx, 1);
      obj.currentPlatform = null;
      this.recalculateWeights();
    }

    player.pickUp(obj.mesh, obj);
    soundEngine.playInteract();
    return true;
  }

  recalculateWeights() {
    this.puzzle2.platforms.forEach(plat => {
      plat.currentWeight = plat.placedObjects.reduce((acc, o) => acc + o.weight, 0);

      // Adjust platform vertical displacement based on weight relative to targetWeight (8):
      const diff = plat.currentWeight - this.puzzle2.targetWeight;
      const clampedDiff = Math.max(-8, Math.min(6, diff));
      plat.targetY = plat.baseY - clampedDiff * 0.32;

      // Update gauge pillar pips & crown
      if (plat.gaugePips) {
        plat.gaugePips.forEach((pip, idx) => {
          const pipLevel = idx + 1;
          if (plat.currentWeight === this.puzzle2.targetWeight) {
            // Exactly Balanced (8): Radiant Cyan Glow
            pip.material.color.setHex(0x38bdf8);
            pip.material.emissive.setHex(0x0284c7);
            pip.material.emissiveIntensity = 2.5;
          } else if (plat.currentWeight > this.puzzle2.targetWeight) {
            // Overloaded (> 8): Warning Amber Pulse
            pip.material.color.setHex(0xf97316);
            pip.material.emissive.setHex(0xc2410c);
            pip.material.emissiveIntensity = 2.0;
          } else {
            // Underloaded (< 8): Soft Gold up to current weight
            if (pipLevel <= plat.currentWeight) {
              pip.material.color.setHex(0xfacc15);
              pip.material.emissive.setHex(0xca8a04);
              pip.material.emissiveIntensity = 1.2;
            } else {
              // Dormant Dark Slate
              pip.material.color.setHex(0x334155);
              pip.material.emissive.setHex(0x000000);
              pip.material.emissiveIntensity = 0;
            }
          }
        });

        // Crown pip lights on overload
        if (plat.crownMesh) {
          if (plat.currentWeight > this.puzzle2.targetWeight) {
            plat.crownMesh.material.color.setHex(0xef4444);
            plat.crownMesh.material.emissive.setHex(0xb91c1c);
            plat.crownMesh.material.emissiveIntensity = 3.0;
          } else {
            plat.crownMesh.material.color.setHex(0x334155);
            plat.crownMesh.material.emissive.setHex(0x000000);
            plat.crownMesh.material.emissiveIntensity = 0;
          }
        }
      }

      // Update individual platform beam visibility
      if (plat.beamMesh) {
        plat.beamMesh.visible = (plat.currentWeight === this.puzzle2.targetWeight);
        if (plat.currentWeight === this.puzzle2.targetWeight) {
          plat.beamMesh.material.emissiveIntensity = 2.5;
        }
      }
    });

    // Check if all 3 platforms equal target weight (8, 8, 8)
    const isBalanced = this.puzzle2.platforms.every(p => p.currentWeight === this.puzzle2.targetWeight);

    if (isBalanced && !this.completed.puzzle2) {
      this.completed.puzzle2 = true;
      this.mechCoreMesh.material.color.setHex(0x38bdf8);
      this.mechCoreMesh.material.emissive.setHex(0x0284c7);
      this.mechCoreMesh.material.emissiveIntensity = 3.5;

      // Make all 3 energy beams glow intensely
      this.puzzle2.platforms.forEach(p => {
        if (p.beamMesh) {
          p.beamMesh.visible = true;
          p.beamMesh.material.emissiveIntensity = 4.0;
        }
      });

      soundEngine.playPuzzleSolved();
      soundEngine.playDoorOpen();
      this.openDoor(this.level.door2);

      if (this.ui) {
        this.ui.showToast('STAGE 6 HARMONIZED!', 'The Scales of Surya, Soma, and Vayu are in perfect equilibrium (8, 8, 8)!');
      }
    }
  }

  // ==========================================================================
  // PUZZLE 3: THE CELESTIAL SACRED MANDALA (Z ~ 540, Y = 125)
  // 20 Ancient Mirrors filling the entire Courtyard:
  // - 8 Outer Ring Mirrors (R = 12.5m)
  // - 8 Inner Ring Mirrors (R = 6.5m, 22.5° Staggered)
  // - 4 Corner Sanctuary & Gateway Bastion Mirrors
  // Player rotates mirrors by 45° to weave the cosmic sacred mandala and ignite the central crystal!
  // ==========================================================================
  buildPuzzle3() {
    // Energy Source (Emits beam eastward-southeast into Outer North Mirror M1)
    const sourceGeo = new THREE.CylinderGeometry(0.8, 1.0, 2.0, 8);
    const sourceMesh = new THREE.Mesh(sourceGeo, this.goldMat);
    sourceMesh.position.set(-12.0, 126, 521.0);
    this.scene.add(sourceMesh);

    const srcDir = new THREE.Vector3(12.0, 0, 6.5).normalize();
    this.puzzle3.source = {
      pos: new THREE.Vector3(-12.0, 126.8, 521.0),
      dir: srcDir
    };

    // 20 Rotating Mirrors across the courtyard:
    // Outer Ring (8), Inner Ring (8), and 4 Corner Bastions filling all empty space
    const mirrorConfigs = [
      // Outer Ring (8 Mirrors at R = 12.5m)
      { id: 1, name: "Outer North Mirror", pos: new THREE.Vector3(0.00, 125, 527.50), correctAngle: 2.99710 },
      { id: 2, name: "Outer Northeast Mirror", pos: new THREE.Vector3(8.84, 125, 531.16), correctAngle: 2.15992 },
      { id: 3, name: "Outer East Mirror", pos: new THREE.Vector3(12.50, 125, 540.00), correctAngle: -2.94516 },
      { id: 4, name: "Outer Southeast Mirror", pos: new THREE.Vector3(8.84, 125, 548.84), correctAngle: 0.00000 },
      { id: 5, name: "Outer South Mirror", pos: new THREE.Vector3(0.00, 125, 552.50), correctAngle: -1.57080 },
      { id: 6, name: "Outer Southwest Mirror", pos: new THREE.Vector3(-8.84, 125, 548.84), correctAngle: 0.00000 },
      { id: 7, name: "Outer West Mirror", pos: new THREE.Vector3(-12.50, 125, 540.00), correctAngle: 0.00000 },
      { id: 8, name: "Outer Northwest Mirror", pos: new THREE.Vector3(-8.84, 125, 531.16), correctAngle: 0.32587 },

      // Inner Ring (8 Mirrors at R = 6.5m, 22.5° Staggered)
      { id: 9, name: "Inner North-Northeast Mirror", pos: new THREE.Vector3(2.49, 125, 533.99), correctAngle: 0.00000 },
      { id: 10, name: "Inner East-Northeast Mirror", pos: new THREE.Vector3(6.01, 125, 537.51), correctAngle: 0.00000 },
      { id: 11, name: "Inner East-Southeast Mirror", pos: new THREE.Vector3(6.01, 125, 542.49), correctAngle: -2.81572 },
      { id: 12, name: "Inner South-Southeast Mirror", pos: new THREE.Vector3(2.49, 125, 546.01), correctAngle: 0.00000 },
      { id: 13, name: "Inner South-Southwest Mirror", pos: new THREE.Vector3(-2.49, 125, 546.01), correctAngle: 0.00000 },
      { id: 14, name: "Inner West-Southwest Mirror", pos: new THREE.Vector3(-6.01, 125, 542.49), correctAngle: -0.19639 },
      { id: 15, name: "Inner West-Northwest Mirror", pos: new THREE.Vector3(-6.01, 125, 537.51), correctAngle: 0.00000 },
      { id: 16, name: "Inner North-Northwest Mirror", pos: new THREE.Vector3(-2.49, 125, 533.99), correctAngle: 0.00000 },

      // Courtyard Corners & Flanks (4 Mirrors filling empty perimeter spaces)
      { id: 17, name: "Northwest Sanctuary Mirror", pos: new THREE.Vector3(-13.00, 125, 524.00), correctAngle: 0.00000 },
      { id: 18, name: "Northeast Sanctuary Mirror", pos: new THREE.Vector3(13.00, 125, 524.00), correctAngle: 0.00000 },
      { id: 19, name: "Southeast Gateway Mirror", pos: new THREE.Vector3(13.00, 125, 556.00), correctAngle: 0.00000 },
      { id: 20, name: "Southwest Gateway Mirror", pos: new THREE.Vector3(-13.00, 125, 556.00), correctAngle: 0.00000 }
    ];

    // Floor is completely clean ancient stone - no lines giving away the solution!

    mirrorConfigs.forEach(cfg => {
      const group = new THREE.Group();
      group.position.copy(cfg.pos);

      // Pedestal
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 1.6, 8), this.stoneMat);
      ped.position.y = 0.8;
      group.add(ped);
      this.physics.registerCollider(ped);

      // Rotating Mirror Bracket & Crystal Surface
      const mirrorRotator = new THREE.Group();
      mirrorRotator.position.y = 1.8;

      const mirrorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 1.5), this.goldMat);
      mirrorRotator.add(mirrorFrame);

      const mirrorGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        metalness: 0.95,
        roughness: 0.05
      }));
      mirrorGlass.rotation.y = Math.PI / 2;
      mirrorGlass.position.x = 0.08;
      mirrorRotator.add(mirrorGlass);

      group.add(mirrorRotator);
      this.scene.add(group);

      // Initial misaligned angle (offset by random multiple of 45 degrees)
      const misalignSteps = 1 + Math.floor(Math.random() * 6);
      let initialAngle = cfg.correctAngle + misalignSteps * (Math.PI / 4);
      while (initialAngle > Math.PI) initialAngle -= Math.PI * 2;
      while (initialAngle < -Math.PI) initialAngle += Math.PI * 2;

      this.puzzle3.mirrors.push({
        id: cfg.id,
        name: cfg.name,
        group: group,
        rotator: mirrorRotator,
        pos: cfg.pos.clone().add(new THREE.Vector3(0, 1.8, 0)),
        angle: initialAngle,
        correctAngle: cfg.correctAngle
      });

      mirrorRotator.rotation.y = initialAngle;
    });

    // Central Energy Crystal Receptor in the Heart of the Mandala
    const receptorAltar = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.4, 2.0, 8), this.stoneMat);
    receptorAltar.position.set(0, 126, 540);
    this.scene.add(receptorAltar);
    this.physics.registerCollider(receptorAltar);

    const crystalGeo = new THREE.OctahedronGeometry(0.85, 0);
    this.receptorCrystal = new THREE.Mesh(crystalGeo, new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0x000000,
      roughness: 0.2
    }));
    this.receptorCrystal.position.set(0, 127.8, 540);
    this.scene.add(this.receptorCrystal);

    this.puzzle3.targetCrystal = {
      pos: new THREE.Vector3(0, 127.8, 540),
      mesh: this.receptorCrystal
    };

    // Calculate initial light beam
    this.updateBeams();
  }

  rotateMirror(mirrorId) {
    const mirror = this.puzzle3.mirrors.find(m => m.id === mirrorId);
    if (!mirror) return;

    mirror.angle += Math.PI / 4; // Rotate 45 degrees
    // Normalize to [-PI, PI]
    while (mirror.angle > Math.PI) mirror.angle -= Math.PI * 2;
    while (mirror.angle < -Math.PI) mirror.angle += Math.PI * 2;

    // Precise snap if within threshold of correct reflection angle
    const diff = Math.abs(mirror.angle - mirror.correctAngle);
    if (diff < 0.08 || Math.abs(diff - Math.PI * 2) < 0.08) {
      mirror.angle = mirror.correctAngle;
    }

    mirror.rotator.rotation.y = mirror.angle;
    soundEngine.playInteract();

    this.updateBeams();
  }

  updateBeams() {
    // Clear old visual beam lines
    this.puzzle3.beamLines.forEach(line => this.scene.remove(line));
    this.puzzle3.beamLines = [];

    let currentPos = this.puzzle3.source.pos.clone();
    let currentDir = this.puzzle3.source.dir.clone();
    const beamSegments = [currentPos.clone()];

    let hitsReceptor = false;
    const maxBounces = 25;

    for (let bounce = 0; bounce < maxBounces; bounce++) {
      let closestHit = null;
      let minT = Infinity;

      // Check all mirrors for intersection
      for (const mirror of this.puzzle3.mirrors) {
        const toObj = mirror.pos.clone().sub(currentPos);
        const tProj = toObj.dot(currentDir);
        if (tProj > 0.4) {
          const perpDist = toObj.clone().sub(currentDir.clone().multiplyScalar(tProj)).length();
          if (perpDist < 1.2 && tProj < minT) {
            minT = tProj;
            closestHit = { type: 'mirror', obj: mirror, t: tProj };
          }
        }
      }

      // Check receptor crystal for intersection
      const toReceptor = this.puzzle3.targetCrystal.pos.clone().sub(currentPos);
      const tReceptorProj = toReceptor.dot(currentDir);
      if (tReceptorProj > 0.4) {
        const perpDist = toReceptor.clone().sub(currentDir.clone().multiplyScalar(tReceptorProj)).length();
        if (perpDist < 1.3 && tReceptorProj < minT) {
          minT = tReceptorProj;
          closestHit = { type: 'receptor', obj: this.puzzle3.targetCrystal, t: tReceptorProj };
        }
      }

      if (closestHit) {
        const hitPos = currentPos.clone().add(currentDir.clone().multiplyScalar(closestHit.t));
        beamSegments.push(hitPos);

        if (closestHit.type === 'mirror') {
          currentPos = hitPos;
          const mirror = closestHit.obj;

          // Normal vector in X-Z plane (use snapped correctAngle if aligned)
          const ang = (Math.abs(mirror.angle - mirror.correctAngle) < 0.08) ? mirror.correctAngle : mirror.angle;
          const mirrorNormal = new THREE.Vector3(
            Math.cos(ang),
            0,
            Math.sin(ang)
          ).normalize();

          // Reflect: r = d - 2*(d.n)*n
          const dot = currentDir.dot(mirrorNormal);
          currentDir = currentDir.clone().sub(mirrorNormal.clone().multiplyScalar(2 * dot)).normalize();
        } else if (closestHit.type === 'receptor') {
          hitsReceptor = true;
          break;
        }
      } else {
        // No hit, beam extends into distance
        beamSegments.push(currentPos.clone().add(currentDir.clone().multiplyScalar(22)));
        break;
      }
    }

    // Draw glowing Three.js cylinders for each beam segment
    for (let i = 0; i < beamSegments.length - 1; i++) {
      const p1 = beamSegments[i];
      const p2 = beamSegments[i + 1];
      const dist = p1.distanceTo(p2);
      if (dist < 0.1) continue;

      const beamMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, dist, 8),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 4.0
        })
      );
      beamMesh.position.copy(p1).lerp(p2, 0.5);
      beamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
      this.scene.add(beamMesh);
      this.puzzle3.beamLines.push(beamMesh);
    }

    // Success check
    if (hitsReceptor && !this.completed.puzzle3) {
      this.completed.puzzle3 = true;
      this.receptorCrystal.material.color.setHex(0x38bdf8);
      this.receptorCrystal.material.emissive.setHex(0x0284c7);
      this.receptorCrystal.material.emissiveIntensity = 3.5;

      soundEngine.playPuzzleSolved();
      soundEngine.playDoorOpen();
      this.openDoor(this.level.door3);
    }
  }

  // ==========================================================================
  // PUZZLE 4: THE LOST CONSTELLATION (Z ~ 595, Y = 125)
  // Multi-Pattern Sacred Astrological Puzzle:
  // - 6 Sacred Constellations in 2 Phases (Phase 1: Patterns 1-3 | Phase 2: Patterns 4-6)
  // - 3x3 Primary Grid (9 Star Diamonds) + 22 Decoy / Confusion Diamonds (31 total!)
  //   dense confusing field of diamonds requiring careful star matching
  // - Dynamic 3-Panel Wall Fresco Mural updating across Phase 1 and Phase 2
  // - Real-time glowing beam connection lines on the floor matching the wall mural
  // - Celestial Altar for manual pattern cycling & star reset
  // ==========================================================================
  buildPuzzle4() {
    // 3x3 Primary Constellation Grid on Courtyard Floor (Z = 582..604, X = -5..5)
    const gridCoords = [
      [-5.0, 604], [0.0, 604], [5.0, 604], // Row 0 (Far / Top) - Nodes 0, 1, 2
      [-5.0, 593], [0.0, 593], [5.0, 593], // Row 1 (Mid)       - Nodes 3, 4, 5
      [-5.0, 582], [0.0, 582], [5.0, 582]  // Row 2 (Near / Bot) - Nodes 6, 7, 8
    ];

    // 22 Decoy / Confusion Diamonds scattered across the courtyard
    // including deceptive grid-interstitial nodes and surrounding clusters
    const decoyCoords = [
      // Deceptive In-Between Grid Nodes (Interstitial decoys right inside the grid)
      [-2.5, 604.0], [2.5, 604.0],          // Interstitial Row 0 (Nodes 9, 10)
      [-2.5, 593.0], [2.5, 593.0],          // Interstitial Row 1 (Nodes 11, 12)
      [-2.5, 582.0], [2.5, 582.0],          // Interstitial Row 2 (Nodes 13, 14)
      [ 0.0, 598.5], [0.0, 587.5],          // Column 1 Vertical Interstitials (Nodes 15, 16)
      [-5.0, 598.5], [-5.0, 587.5],        // Column 0 Vertical Interstitials (Nodes 17, 18)
      [ 5.0, 598.5], [ 5.0, 587.5],        // Column 2 Vertical Interstitials (Nodes 19, 20)

      // Outer Left & Right Flank Clusters
      [-10.0, 604.0], [-10.0, 593.0], [-10.0, 582.0], // Left Flank (Nodes 21, 22, 23)
      [ 10.0, 604.0], [ 10.0, 593.0], [ 10.0, 582.0], // Right Flank (Nodes 24, 25, 26)

      // Courtyard Entry Row (Front Approach)
      [-4.0, 574.0], [ 4.0, 574.0],         // Entry Flanks (Nodes 27, 28)

      // Rear Altar Approach & Sanctuary Threshold
      [-3.0, 609.5], [ 3.0, 609.5]          // Rear Threshold (Nodes 29, 30)
    ];

    const allCoords = [...gridCoords, ...decoyCoords];
    this.puzzle4.nodes = [];

    // Construct 31 Floor Star Diamond Pedestals
    allCoords.forEach((coord, idx) => {
      const isDecoy = idx >= 9;
      const pos = new THREE.Vector3(coord[0], 125, coord[1]);

      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(pos);

      // Tiered Vedic Octagonal Star Base Disc
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.18, 8), this.goldMat);
      disc.position.y = 0.09;
      disc.receiveShadow = true;
      nodeGroup.add(disc);

      // Concentric Astronomical Runic Inscription Ring
      const ringGeo = new THREE.RingGeometry(0.35, 0.75, 8);
      const ringMat = new THREE.MeshStandardMaterial({
        color: isDecoy ? 0x1e293b : 0x0f172a,
        roughness: 0.7,
        metalness: 0.3
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.185;
      nodeGroup.add(ring);

      // Floating Sacred Diamond Crystal (Octahedron)
      const starGeo = new THREE.OctahedronGeometry(0.42, 0);
      const starMat = new THREE.MeshStandardMaterial({
        color: 0x475569,
        emissive: 0x000000,
        emissiveIntensity: 0,
        roughness: 0.15,
        metalness: 0.2
      });
      const starMesh = new THREE.Mesh(starGeo, starMat);
      starMesh.position.y = 0.55;
      starMesh.castShadow = true;
      nodeGroup.add(starMesh);

      // Dynamic Point Light Aura
      const light = new THREE.PointLight(0xa855f7, 0, 4.5);
      light.position.y = 0.85;
      nodeGroup.add(light);

      this.scene.add(nodeGroup);

      this.puzzle4.nodes.push({
        id: idx,
        isDecoy: isDecoy,
        pos: pos,
        mesh: starMesh,
        light: light,
        isActive: false,
        baseY: 0.55
      });
    });

    // Celestial Pattern Inscription Altar Monolith (Near Entrance: X = -8.5, Z = 575)
    this.buildConstellationAltar();

    // Central Sanctum Mechanism Crystal (activates on full solve)
    const centralGeo = new THREE.OctahedronGeometry(1.3, 0);
    this.puzzle4CentralCrystal = new THREE.Mesh(centralGeo, new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x000000,
      roughness: 0.2,
      metalness: 0.5
    }));
    this.puzzle4CentralCrystal.position.set(0, 129, 612);
    this.scene.add(this.puzzle4CentralCrystal);

    // Build the Grand 3-Panel Wall Fresco Mural
    this.buildWallFrescoMural();

    // Initial beam sync
    this.drawConstellationLines();
  }

  // Build the Celestial Pattern Altar Monolith at chamber entrance
  buildConstellationAltar() {
    const altarGroup = new THREE.Group();
    altarGroup.position.copy(this.puzzle4.altarPos);

    // Pedestal Base
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.8, 1.4), this.stoneMat);
    base.position.y = 0.9;
    altarGroup.add(base);
    this.physics.registerCollider(base);

    // Golden Capital
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.2, 1.6), this.goldMat);
    cap.position.y = 1.9;
    altarGroup.add(cap);

    // Angled Celestial Inscription Slab
    const slabGeo = new THREE.BoxGeometry(1.3, 0.1, 1.3);
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.4
    });
    const slab = new THREE.Mesh(slabGeo, slabMat);
    slab.position.set(0, 2.2, 0);
    slab.rotation.x = -Math.PI / 6;
    altarGroup.add(slab);

    // Floating Astra Rune Crystal
    const runeGeo = new THREE.OctahedronGeometry(0.3, 0);
    const runeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 3.0
    });
    const rune = new THREE.Mesh(runeGeo, runeMat);
    rune.position.set(0, 2.8, 0);
    altarGroup.add(rune);

    this.scene.add(altarGroup);
    this.puzzle4.altarMesh = rune;
  }

  // Build Grand 3-Panel Wall Fresco Mural at Z = 614.5
  buildWallFrescoMural() {
    const muralGroup = new THREE.Group();
    muralGroup.position.set(0, 131, 614.5);
    muralGroup.rotation.y = Math.PI; // Face towards player approaching from -Z

    // Massive Obsidian Wall Slate (Width 19.2m, Height 7.0m)
    const slateGeo = new THREE.PlaneGeometry(19.2, 7.0);
    const slateMat = new THREE.MeshStandardMaterial({
      color: 0x080c16,
      roughness: 0.7,
      metalness: 0.1
    });
    const slate = new THREE.Mesh(slateGeo, slateMat);
    muralGroup.add(slate);

    // Master Ornate Gold Border Frame
    const frameGeo = new THREE.BoxGeometry(19.6, 7.4, 0.18);
    const frame = new THREE.Mesh(frameGeo, this.goldMat);
    frame.position.z = -0.1;
    muralGroup.add(frame);

    // Top Header Banner Slab: Phase 1 & 2 Header
    const headerCanvas = document.createElement('canvas');
    headerCanvas.width = 1024;
    headerCanvas.height = 128;
    this.drawHeaderCanvas(headerCanvas, 1);

    const headerTex = new THREE.CanvasTexture(headerCanvas);
    const headerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(18.0, 1.1),
      new THREE.MeshStandardMaterial({ map: headerTex, roughness: 0.4 })
    );
    headerMesh.position.set(0, 2.85, 0.03);
    muralGroup.add(headerMesh);
    this.puzzle4.headerMesh = headerMesh;
    this.puzzle4.headerCanvas = headerCanvas;

    // 3 Distinct Panels (Panel 0: X = -6.1, Panel 1: X = 0.0, Panel 2: X = 6.1)
    const panelPositions = [-6.1, 0.0, 6.1];
    this.puzzle4.muralPanels = [];

    // Local 3x3 coords on each panel
    this.puzzle4.frescoGrid = [
      [-1.35,  1.35], [ 0.0,  1.35], [ 1.35,  1.35], // Row 0
      [-1.35,  0.0 ], [ 0.0,  0.0 ], [ 1.35,  0.0 ], // Row 1
      [-1.35, -1.35], [ 0.0, -1.35], [ 1.35, -1.35]  // Row 2
    ];

    panelPositions.forEach((px, pIdx) => {
      const pat = this.puzzle4.patterns[pIdx];
      const panelGroup = new THREE.Group();
      panelGroup.position.set(px, -0.65, 0.02);

      // Panel Canvas & Texture
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      this.drawPanelCanvas(canvas, pIdx, pIdx === 0, false);

      const panelTex = new THREE.CanvasTexture(canvas);
      const panelMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(5.4, 5.4),
        new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.4 })
      );
      panelGroup.add(panelMesh);

      // Panel Gold Border
      const panelFrame = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 5.6, 0.08),
        this.goldMat
      );
      panelFrame.position.z = -0.05;
      panelGroup.add(panelFrame);

      // 3D Spherical Star Nodes on Mural Fresco (Local 3x3 coords)
      const dotMeshes = [];
      this.puzzle4.frescoGrid.forEach((fg, dotIdx) => {
        const isRequired = pat.requiredNodes.includes(dotIdx);
        const dotGeo = new THREE.SphereGeometry(0.13, 10, 10);
        const dotMat = new THREE.MeshStandardMaterial({
          color: isRequired ? pat.color : 0x334155,
          emissive: isRequired ? pat.emissive : 0x000000,
          emissiveIntensity: isRequired ? 2.8 : 0,
          roughness: 0.3
        });
        const dot = new THREE.Mesh(dotGeo, dotMat);
        dot.position.set(fg[0], fg[1], 0.08);
        panelGroup.add(dot);
        dotMeshes.push(dot);
      });

      // 3D Luminous Cylinder Beams on Mural Fresco Connecting Dots
      const lineMeshes = [];
      pat.connections.forEach(([d1, d2]) => {
        const p1 = new THREE.Vector3(this.puzzle4.frescoGrid[d1][0], this.puzzle4.frescoGrid[d1][1], 0.08);
        const p2 = new THREE.Vector3(this.puzzle4.frescoGrid[d2][0], this.puzzle4.frescoGrid[d2][1], 0.08);
        const dist = p1.distanceTo(p2);

        const beamMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, dist, 8),
          new THREE.MeshStandardMaterial({
            color: pat.color,
            emissive: pat.emissive,
            emissiveIntensity: 3.2,
            roughness: 0.2
          })
        );
        beamMesh.position.copy(p1).lerp(p2, 0.5);
        beamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
        panelGroup.add(beamMesh);
        lineMeshes.push(beamMesh);
      });

      // Harmonized Checkmark Emblem (initially hidden)
      const checkGeo = new THREE.TorusGeometry(0.65, 0.1, 8, 24);
      const checkMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 3.5
      });
      const checkMesh = new THREE.Mesh(checkGeo, checkMat);
      checkMesh.position.set(0, 0, 0.25);
      checkMesh.visible = false;
      panelGroup.add(checkMesh);

      muralGroup.add(panelGroup);
      this.puzzle4.muralPanels.push({
        group: panelGroup,
        canvas: canvas,
        texture: panelTex,
        dots: dotMeshes,
        lines: lineMeshes,
        check: checkMesh,
        panelX: px
      });
    });

    // Active Target Highlight Frame (moves to current target panel)
    const activeBorderGeo = new THREE.BoxGeometry(5.8, 5.8, 0.12);
    const activeBorderMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x38bdf8,
      emissiveIntensity: 3.2,
      roughness: 0.2
    });
    this.puzzle4.activePanelBorder = new THREE.Mesh(activeBorderGeo, activeBorderMat);
    this.puzzle4.activePanelBorder.position.set(panelPositions[0], -0.65, 0.08);
    muralGroup.add(this.puzzle4.activePanelBorder);

    this.scene.add(muralGroup);
    this.puzzle4.muralGroup = muralGroup;
  }

  // Draw Header Banner Canvas for Phase 1 or Phase 2
  drawHeaderCanvas(canvas, phase) {
    const hctx = canvas.getContext('2d');
    hctx.fillStyle = '#0b1329';
    hctx.fillRect(0, 0, 1024, 128);
    hctx.strokeStyle = '#d4af37';
    hctx.lineWidth = 6;
    hctx.strokeRect(6, 6, 1012, 116);
    hctx.fillStyle = '#fef08a';
    hctx.font = 'bold 38px sans-serif';
    hctx.textAlign = 'center';
    hctx.textBaseline = 'middle';
    const titleText = phase === 1
      ? 'SACRED CELESTIAL STAR MAP — PHASE I (PATTERNS 1-3)'
      : 'SACRED CELESTIAL STAR MAP — PHASE II (PATTERNS 4-6)';
    hctx.fillText(titleText, 512, 64);
  }

  // Dynamically update wall fresco panels between Phase 1 (patterns 0..2) and Phase 2 (patterns 3..5)
  updateWallFrescoPhase(phase) {
    this.puzzle4.currentPhase = phase;
    const phaseOffset = (phase - 1) * 3;

    // 1. Update header banner
    if (this.puzzle4.headerCanvas && this.puzzle4.headerMesh) {
      this.drawHeaderCanvas(this.puzzle4.headerCanvas, phase);
      this.puzzle4.headerMesh.material.map.needsUpdate = true;
    }

    // 2. Update each of the 3 mural panels
    this.puzzle4.muralPanels.forEach((p, pIdx) => {
      const globalPatIdx = phaseOffset + pIdx;
      const pat = this.puzzle4.patterns[globalPatIdx];
      if (!pat) return;

      // Update 3D dots
      this.puzzle4.frescoGrid.forEach((fg, dotIdx) => {
        const isRequired = pat.requiredNodes.includes(dotIdx);
        const dotMesh = p.dots[dotIdx];
        if (dotMesh) {
          dotMesh.material.color.setHex(isRequired ? pat.color : 0x334155);
          dotMesh.material.emissive.setHex(isRequired ? pat.emissive : 0x000000);
          dotMesh.material.emissiveIntensity = isRequired ? 2.8 : 0;
        }
      });

      // Remove old 3D beams and create new 3D beams
      p.lines.forEach(l => p.group.remove(l));
      p.lines = [];

      pat.connections.forEach(([d1, d2]) => {
        const p1 = new THREE.Vector3(this.puzzle4.frescoGrid[d1][0], this.puzzle4.frescoGrid[d1][1], 0.08);
        const p2 = new THREE.Vector3(this.puzzle4.frescoGrid[d2][0], this.puzzle4.frescoGrid[d2][1], 0.08);
        const dist = p1.distanceTo(p2);

        const beamMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, dist, 8),
          new THREE.MeshStandardMaterial({
            color: pat.color,
            emissive: pat.emissive,
            emissiveIntensity: 3.2,
            roughness: 0.2
          })
        );
        beamMesh.position.copy(p1).lerp(p2, 0.5);
        beamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
        p.group.add(beamMesh);
        p.lines.push(beamMesh);
      });

      // Update 2D canvas
      const isActive = globalPatIdx === this.puzzle4.currentPatternIndex;
      const isDone = this.puzzle4.completedPatterns[globalPatIdx];
      this.drawPanelCanvas(p.canvas, globalPatIdx, isActive, isDone);
      p.texture.needsUpdate = true;
      p.check.visible = isDone;
    });
  }

  // Draw high-resolution canvas graphics for each mural panel
  drawPanelCanvas(canvas, pIdx, isActive, isCompleted) {
    const ctx = canvas.getContext('2d');
    const pat = this.puzzle4.patterns[pIdx];
    if (!pat) return;

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 512);
    bgGrad.addColorStop(0, '#060a14');
    bgGrad.addColorStop(1, '#0c1529');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Decorative astrological grid circles
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(256, 256, 210, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 256, 140, 0, Math.PI * 2);
    ctx.stroke();

    // Outer border
    ctx.strokeStyle = isActive ? '#38bdf8' : (isCompleted ? '#d4af37' : 'rgba(212, 175, 55, 0.4)');
    ctx.lineWidth = isActive ? 8 : 4;
    ctx.strokeRect(10, 10, 492, 492);

    // Header Title
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText(`${pIdx + 1}. ${pat.name.toUpperCase()}`, 256, 24);

    // Subtitle: Stars Required
    ctx.font = 'bold 22px sans-serif';
    ctx.fillStyle = pat.cssColor;
    ctx.fillText(`[ ${pat.starsNeeded} STAR DIAMONDS ]`, 256, 68);

    // Draw 2D Pattern Connecting Lines
    const gridPx = [
      [140, 150], [256, 150], [372, 150], // Row 0
      [140, 266], [256, 266], [372, 266], // Row 1
      [140, 382], [256, 382], [372, 382]  // Row 2
    ];

    ctx.save();
    ctx.strokeStyle = pat.cssColor;
    ctx.lineWidth = 8;
    ctx.shadowColor = pat.cssColor;
    ctx.shadowBlur = 18;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    pat.connections.forEach(([d1, d2]) => {
      ctx.beginPath();
      ctx.moveTo(gridPx[d1][0], gridPx[d1][1]);
      ctx.lineTo(gridPx[d2][0], gridPx[d2][1]);
      ctx.stroke();
    });
    ctx.restore();

    // Draw 3x3 Dot Sockets
    gridPx.forEach((pt, dIdx) => {
      const isReq = pat.requiredNodes.includes(dIdx);
      ctx.save();
      if (isReq) {
        ctx.fillStyle = pat.cssColor;
        ctx.shadowColor = pat.cssColor;
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 20, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 16, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    });

    // Bottom Status Banner
    ctx.textBaseline = 'bottom';
    if (isCompleted) {
      ctx.fillStyle = '#4ade80';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('✓ HARMONIZED', 256, 490);
    } else if (isActive) {
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('▶ ACTIVE REQUIREMENT ◀', 256, 490);
    } else {
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('DORMANT', 256, 490);
    }
  }

  // Update Mural Highlight & Panel Textures
  updateMuralHighlight() {
    const curIdx = this.puzzle4.currentPatternIndex;
    const curPat = this.puzzle4.patterns[curIdx];
    if (!curPat) return;

    // Check if phase shifted
    const phase = Math.floor(curIdx / 3) + 1;
    if (this.puzzle4.currentPhase !== phase) {
      this.updateWallFrescoPhase(phase);
    }

    const localIdx = curIdx % 3;
    const phaseOffset = (phase - 1) * 3;

    // Move active highlight border
    if (this.puzzle4.activePanelBorder && this.puzzle4.muralPanels[localIdx]) {
      this.puzzle4.activePanelBorder.position.x = this.puzzle4.muralPanels[localIdx].panelX;
      this.puzzle4.activePanelBorder.material.emissive.setHex(curPat.color);
    }

    // Refresh panel canvases & checkmarks for current phase
    this.puzzle4.muralPanels.forEach((p, idx) => {
      const globalPatIdx = phaseOffset + idx;
      const isActive = globalPatIdx === curIdx;
      const isDone = this.puzzle4.completedPatterns[globalPatIdx];
      this.drawPanelCanvas(p.canvas, globalPatIdx, isActive, isDone);
      p.texture.needsUpdate = true;
      p.check.visible = isDone;
    });

    // Sync target connections for line rendering
    this.puzzle4.targetConnections = curPat.connections;
    this.drawConstellationLines();
  }

  // Toggle Star Node on [E] Interaction
  toggleStarNode(nodeId) {
    if (this.completed.puzzle4) return;

    const node = this.puzzle4.nodes[nodeId];
    if (!node) return;

    node.isActive = !node.isActive;
    const curPat = this.puzzle4.patterns[this.puzzle4.currentPatternIndex];

    if (node.isActive) {
      if (node.isDecoy) {
        // Decoy node activated - warning state
        node.mesh.material.color.setHex(0xef4444);
        node.mesh.material.emissive.setHex(0xdc2626);
        node.mesh.material.emissiveIntensity = 3.5;
        node.light.color.setHex(0xef4444);
        node.light.intensity = 2.5;

        soundEngine.playPuzzleError(); // Dissonant warning tone
        if (this.ui) {
          this.ui.showToast('DECOY STAR IGNITED', '⚠ False star destabilizes the constellation! Extinguish it with [E].');
        }
      } else {
        // Grid star activated
        node.mesh.material.color.setHex(curPat.color);
        node.mesh.material.emissive.setHex(curPat.emissive);
        node.mesh.material.emissiveIntensity = 3.0;
        node.light.color.setHex(curPat.color);
        node.light.intensity = 2.2;

        soundEngine.playInteract();
      }
    } else {
      // Extinguished
      node.mesh.material.color.setHex(0x475569);
      node.mesh.material.emissive.setHex(0x000000);
      node.mesh.material.emissiveIntensity = 0;
      node.light.intensity = 0;

      soundEngine.playInteract();
    }

    this.drawConstellationLines();
    this.checkConstellationSolved();
  }

  // Check if current constellation pattern is harmonized
  checkConstellationSolved() {
    if (this.completed.puzzle4) return;

    const curIdx = this.puzzle4.currentPatternIndex;
    const curPat = this.puzzle4.patterns[curIdx];

    // 1. Are all required grid diamonds active?
    const allRequiredActive = curPat.requiredNodes.every(idx => this.puzzle4.nodes[idx]?.isActive);

    // 2. Are any decoy diamonds active?
    const anyDecoyActive = this.puzzle4.decoyIndices.some(idx => this.puzzle4.nodes[idx]?.isActive);

    // 3. Are any incorrect grid diamonds active?
    const anyExtraGridActive = [0, 1, 2, 3, 4, 5, 6, 7, 8]
      .filter(idx => !curPat.requiredNodes.includes(idx))
      .some(idx => this.puzzle4.nodes[idx]?.isActive);

    if (allRequiredActive && !anyDecoyActive && !anyExtraGridActive) {
      // Pattern Harmonized!
      this.puzzle4.completedPatterns[curIdx] = true;
      soundEngine.playPuzzleSolved();

      // Pulse connection lines with divine radiance
      this.puzzle4.connectionLines.forEach(l => {
        l.material.emissiveIntensity = 5.5;
        l.scale.set(1.4, 1.0, 1.4);
      });

      if (this.ui) {
        this.ui.showToast('CONSTELLATION HARMONIZED!', `Pattern ${curIdx + 1} (${curPat.name}) successfully aligned!`);
      }

      this.updateMuralHighlight();

      // Phase 1 Completion (Patterns 1, 2, 3 solved) -> Shift to Phase 2 (Patterns 4, 5, 6)
      if (curIdx === 2) {
        if (this.ui) {
          setTimeout(() => {
            this.ui.showToast('PHASE I COMPLETE!', 'The celestial fresco reveals Phase II: The Rising Constellations!');
          }, 600);
        }
        setTimeout(() => {
          if (this.completed.puzzle4) return;
          this.advanceToNextPattern();
        }, 1600);
      } else if (curIdx < this.puzzle4.patterns.length - 1) {
        // Transition to next pattern after short delay
        setTimeout(() => {
          if (this.completed.puzzle4) return;
          this.advanceToNextPattern();
        }, 1400);
      } else {
        // All 6 patterns harmonized! Final sanctum unlock!
        this.completed.puzzle4 = true;
        this.puzzle4CentralCrystal.material.color.setHex(0x38bdf8);
        this.puzzle4CentralCrystal.material.emissive.setHex(0x0284c7);
        this.puzzle4CentralCrystal.material.emissiveIntensity = 4.5;

        soundEngine.playDoorOpen();
        this.openDoor(this.level.door4);

        if (this.ui) {
          this.ui.showToast('ALL 6 CONSTELLATIONS RESTORED', 'All sacred patterns harmonized! The Temple Sanctum is open!');
        }
      }
    }
  }

  // Advance to next constellation pattern
  advanceToNextPattern() {
    this.puzzle4.currentPatternIndex++;
    const nextPat = this.puzzle4.patterns[this.puzzle4.currentPatternIndex];

    // Reset floor nodes to dormant for new pattern
    this.puzzle4.nodes.forEach(n => {
      n.isActive = false;
      n.mesh.material.color.setHex(0x475569);
      n.mesh.material.emissive.setHex(0x000000);
      n.mesh.material.emissiveIntensity = 0;
      n.light.intensity = 0;
    });

    // Check if phase shifted to Phase 2
    const phase = Math.floor(this.puzzle4.currentPatternIndex / 3) + 1;
    if (this.puzzle4.currentPhase !== phase) {
      this.updateWallFrescoPhase(phase);
    }

    this.updateMuralHighlight();

    if (this.ui) {
      this.ui.showToast(`NEXT CONSTELLATION: ${nextPat.name} (${this.puzzle4.currentPatternIndex + 1}/6)`, `Channel the ${nextPat.starsNeeded} star diamonds matching the wall fresco!`);
    }
  }

  // Manually cycle to next target pattern via Altar
  cyclePattern() {
    this.puzzle4.currentPatternIndex = (this.puzzle4.currentPatternIndex + 1) % this.puzzle4.patterns.length;
    const curPat = this.puzzle4.patterns[this.puzzle4.currentPatternIndex];

    const phase = Math.floor(this.puzzle4.currentPatternIndex / 3) + 1;
    if (this.puzzle4.currentPhase !== phase) {
      this.updateWallFrescoPhase(phase);
    }

    this.resetFloorStars();
    this.updateMuralHighlight();

    if (this.ui) {
      this.ui.showToast(`TARGET CONSTELLATION: ${curPat.name} (${this.puzzle4.currentPatternIndex + 1}/6)`, `Pattern ${this.puzzle4.currentPatternIndex + 1}: ${curPat.starsNeeded} Diamonds Required`);
    }
  }

  // Reset all floor stars back to dormant
  resetFloorStars() {
    this.puzzle4.nodes.forEach(n => {
      n.isActive = false;
      n.mesh.material.color.setHex(0x475569);
      n.mesh.material.emissive.setHex(0x000000);
      n.mesh.material.emissiveIntensity = 0;
      n.light.intensity = 0;
    });
    this.drawConstellationLines();
    soundEngine.playInteract();
  }

  // Auto-solve all patterns (for testing & skip system)
  solveAllPatterns() {
    this.puzzle4.completedPatterns = [true, true, true, true, true, true];
    this.completed.puzzle4 = true;
    this.puzzle4.currentPatternIndex = 5;
    this.updateWallFrescoPhase(2);
    const curPat = this.puzzle4.patterns[5];

    this.puzzle4.nodes.forEach((n, idx) => {
      n.isActive = curPat.requiredNodes.includes(idx);
      if (n.isActive) {
        n.mesh.material.color.setHex(curPat.color);
        n.mesh.material.emissive.setHex(curPat.emissive);
        n.mesh.material.emissiveIntensity = 3.0;
        n.light.color.setHex(curPat.color);
        n.light.intensity = 2.0;
      } else {
        n.mesh.material.color.setHex(0x475569);
        n.mesh.material.emissive.setHex(0x000000);
        n.mesh.material.emissiveIntensity = 0;
        n.light.intensity = 0;
      }
    });

    this.updateMuralHighlight();

    if (this.puzzle4CentralCrystal) {
      this.puzzle4CentralCrystal.material.color.setHex(0x38bdf8);
      this.puzzle4CentralCrystal.material.emissive.setHex(0x0284c7);
      this.puzzle4CentralCrystal.material.emissiveIntensity = 4.5;
    }

    if (this.level.door4) {
      this.openDoor(this.level.door4);
    }
  }

  // Render radiant floor laser beams connecting active pattern dots
  drawConstellationLines() {
    this.puzzle4.connectionLines.forEach(l => this.scene.remove(l));
    this.puzzle4.connectionLines = [];

    const curPat = this.puzzle4.patterns[this.puzzle4.currentPatternIndex];
    if (!curPat) return;

    curPat.connections.forEach(([n1, n2]) => {
      const nodeA = this.puzzle4.nodes[n1];
      const nodeB = this.puzzle4.nodes[n2];

      if (nodeA && nodeB && nodeA.isActive && nodeB.isActive) {
        const p1 = nodeA.pos.clone().add(new THREE.Vector3(0, 0.55, 0));
        const p2 = nodeB.pos.clone().add(new THREE.Vector3(0, 0.55, 0));
        const dist = p1.distanceTo(p2);

        const lineMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, dist, 8),
          new THREE.MeshStandardMaterial({
            color: curPat.color,
            emissive: curPat.emissive,
            emissiveIntensity: 3.5,
            roughness: 0.1
          })
        );
        lineMesh.position.copy(p1).lerp(p2, 0.5);
        lineMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
        this.scene.add(lineMesh);
        this.puzzle4.connectionLines.push(lineMesh);
      }
    });
  }

  // Smooth sliding door opening
  openDoor(door) {
    if (!door || door.isOpen) return;
    door.isOpen = true;

    // Slide down into floor completely
    const startY = door.doorSlab.position.y;
    const targetY = startY - 14.5;
    let t = 0;

    const animate = () => {
      t += 0.02;
      door.doorSlab.position.y = THREE.MathUtils.lerp(startY, targetY, Math.min(1.0, t));
      if (t < 1.0) {
        requestAnimationFrame(animate);
      } else {
        // Remove from physics colliders once fully opened
        const idx = this.physics.colliders.indexOf(door.doorSlab);
        if (idx !== -1) this.physics.colliders.splice(idx, 1);
      }
    };
    animate();
  }

  update(dt, elapsedTime) {
    // Animate Stage 5 Pedestal floating icons & beacon aura ring
    this.puzzle1.symbols.forEach((s, idx) => {
      s.icon.rotation.y += 1.2 * dt;
      s.icon.position.y = 2.85 + Math.sin(elapsedTime * 2.5 + idx * 1.5) * 0.12;
    });

    if (this.puzzle1.beaconAuraRing) {
      this.puzzle1.beaconAuraRing.rotation.z += 0.5 * dt;
    }

    // Smooth platform vertical height lerp in Puzzle 2 & sync placed relic heights
    this.puzzle2.platforms.forEach(plat => {
      plat.group.position.y = THREE.MathUtils.lerp(plat.group.position.y, plat.targetY, 6.0 * dt);
      const count = plat.placedObjects.length;
      const radius = count > 1 ? 0.75 : 0;
      plat.placedObjects.forEach((o, idx) => {
        const angle = (idx / count) * Math.PI * 2;
        const ox = Math.cos(angle) * radius;
        const oz = Math.sin(angle) * radius;
        o.mesh.position.set(plat.pos.x + ox, plat.group.position.y + 0.6, plat.pos.z + oz);
      });
    });

    // Animate central constellation crystal & altar rune
    if (this.puzzle4CentralCrystal) {
      this.puzzle4CentralCrystal.rotation.y += 0.8 * dt;
      this.puzzle4CentralCrystal.rotation.z += 0.4 * dt;
    }
    if (this.puzzle4.altarMesh) {
      this.puzzle4.altarMesh.rotation.y += 1.5 * dt;
      this.puzzle4.altarMesh.position.y = 2.8 + Math.sin(elapsedTime * 2.0) * 0.1;
    }

    // Animate all 19 floor star diamond crystals with floating bobbing & rotation
    this.puzzle4.nodes.forEach((n, idx) => {
      if (n.mesh) {
        n.mesh.rotation.y += (n.isActive ? 2.0 : 0.8) * dt;
        n.mesh.rotation.z += (n.isActive ? 1.0 : 0.4) * dt;
        n.mesh.position.y = n.baseY + Math.sin(elapsedTime * 2.5 + idx * 0.6) * 0.08;
      }
    });

    // Pulse active mural panel border glow
    if (this.puzzle4.activePanelBorder) {
      const pulse = 2.5 + Math.sin(elapsedTime * 4.0) * 1.0;
      this.puzzle4.activePanelBorder.material.emissiveIntensity = pulse;
    }
  }
}
