import * as THREE from '../vendor/three.module.js';
import { DhartiType } from './EnemyManager.js';

/**
 * StageState: Explicit Progression State Machine
 * STAGE_1_WAVE_1 -> STAGE_1_WAVE_2 -> STAGE_1_WAVE_3 -> STAGE_1_COMPLETE ->
 * STAGE_2_WAVE_1 -> STAGE_2_WAVE_2 -> STAGE_2_WAVE_3 -> STAGE_2_WAVE_4 -> STAGE_2_COMPLETE ->
 * STAGE_3_BOSS_INTRO -> STAGE_3_ASTRA_1 -> STAGE_3_ASTRA_2 -> STAGE_3_ASTRA_3 -> STAGE_3_FINAL_BATTLE ->
 * CHAPTER_VICTORY
 */
export const StageState = {
  STAGE_1_WAVE_1: 'STAGE_1_WAVE_1',
  STAGE_1_WAVE_2: 'STAGE_1_WAVE_2',
  STAGE_1_WAVE_3: 'STAGE_1_WAVE_3',
  STAGE_1_COMPLETE: 'STAGE_1_COMPLETE',

  STAGE_2_WAVE_1: 'STAGE_2_WAVE_1',
  STAGE_2_WAVE_2: 'STAGE_2_WAVE_2',
  STAGE_2_WAVE_3: 'STAGE_2_WAVE_3',
  STAGE_2_WAVE_4: 'STAGE_2_WAVE_4',
  STAGE_2_COMPLETE: 'STAGE_2_COMPLETE',

  STAGE_3_BOSS_INTRO: 'STAGE_3_BOSS_INTRO',
  STAGE_3_ASTRA_1: 'STAGE_3_ASTRA_1',
  STAGE_3_ASTRA_2: 'STAGE_3_ASTRA_2',
  STAGE_3_ASTRA_3: 'STAGE_3_ASTRA_3',
  STAGE_3_FINAL_BATTLE: 'STAGE_3_FINAL_BATTLE',
  CHAPTER_VICTORY: 'CHAPTER_VICTORY'
};

export class StageManager {
  constructor(scene, enemyManager, boss, puzzle, world, audio, ui, hazardManager = null, arenaRadius = 30) {
    this.scene = scene;
    this.enemyManager = enemyManager;
    this.boss = boss;
    this.puzzle = puzzle;
    this.world = world;
    this.audio = audio;
    this.ui = ui;
    this.hazardManager = hazardManager;
    this.arenaRadius = (typeof hazardManager === 'number') ? hazardManager : arenaRadius;

    this.state = StageState.STAGE_1_WAVE_1;
    this.currentStage = 1; // 1, 2, or 3
    this.currentWave = 1;
    this.stateTimer = 0;
    this.isTransitioning = false;

    // Attack Coordination Token (prevents all enemies attacking simultaneously)
    this.attackTokenHolder = null;
    this.attackTokenTimer = 0;

    // Stage 3 Controlled Reinforcements
    this.stage3SoldierWave = 0;
    this.stage3SpawnCooldown = 3.5;
    this.stage3MaxWaves = 3;
    this.stage3TotalSpawned = 0;
    this.stage3MaxTotal = 6;
    this.stage3MaxAlive = 2;

    // Initial setup: Astra mechanisms and boss are strictly hidden during Stage 1 and 2
    this.lockAstraMechanisms();
    if (this.boss && this.boss.root) {
      this.boss.root.visible = false;
    }
    if (this.ui) {
      this.ui.hideBossHealth();
      this.ui.hidePuzzleTracker();
    }
  }

  setHazardManager(hazardManager) {
    this.hazardManager = hazardManager;
  }

  /**
   * Hide all 3 Astra activation objects and disable puzzle interaction
   */
  lockAstraMechanisms() {
    if (this.world && typeof this.world.hidePuzzleMechanisms === 'function') {
      this.world.hidePuzzleMechanisms();
    }
    if (this.puzzle) {
      this.puzzle.isUnlocked = false;
    }
    if (this.ui && typeof this.ui.hidePuzzleTracker === 'function') {
      this.ui.hidePuzzleTracker();
    }
  }

  /**
   * Reveal all 3 Astra activation objects and enable puzzle interaction (Stage 3 only)
   */
  unlockAstraMechanisms() {
    if (this.world && typeof this.world.showPuzzleMechanisms === 'function') {
      this.world.showPuzzleMechanisms();
    }
    if (this.puzzle) {
      this.puzzle.isUnlocked = true;
    }
    if (this.ui && typeof this.ui.showPuzzleTracker === 'function') {
      this.ui.showPuzzleTracker();
    }
  }

  /**
   * Request attack token for coordinated enemy assault
   */
  requestAttackToken(soldier) {
    if (!this.attackTokenHolder || this.attackTokenHolder === soldier) {
      this.attackTokenHolder = soldier;
      this.attackTokenTimer = 1.35; // max hold duration
      return true;
    }
    return false;
  }

  releaseAttackToken(soldier) {
    if (this.attackTokenHolder === soldier) {
      this.attackTokenHolder = null;
      this.attackTokenTimer = 0.22;
    }
  }

  /**
   * Returns true if boss combat is actively engaged (Stage 3)
   */
  isBossActive() {
    return (
      this.state === StageState.STAGE_3_BOSS_INTRO ||
      this.state === StageState.STAGE_3_ASTRA_1 ||
      this.state === StageState.STAGE_3_ASTRA_2 ||
      this.state === StageState.STAGE_3_ASTRA_3 ||
      this.state === StageState.STAGE_3_FINAL_BATTLE ||
      this.state === StageState.CHAPTER_VICTORY
    );
  }

  getLivingSoldierCount() {
    if (!this.enemyManager) return 0;
    let count = 0;
    for (let i = 0; i < this.enemyManager.activeEnemies.length; i++) {
      const e = this.enemyManager.activeEnemies[i];
      if (!e.isDead && e.health > 0) {
        count++;
      }
    }
    return count;
  }

  // =========================================================================
  // STAGE 1: SOLDIER SURVIVAL (3 Sequential Waves)
  // =========================================================================
  startStage1() {
    this.currentStage = 1;
    this.currentWave = 1;
    this.isTransitioning = false;
    this.stateTimer = 0;
    this.attackTokenHolder = null;

    this.lockAstraMechanisms();
    if (this.boss && this.boss.root) {
      this.boss.root.visible = false;
    }
    if (this.ui) {
      this.ui.hideBossHealth();
    }

    this.startStage1Wave1();
  }

  startStage1Wave1() {
    this.state = StageState.STAGE_1_WAVE_1;
    this.currentWave = 1;
    this.isTransitioning = false;

    if (this.enemyManager) {
      this.enemyManager.clearAll();
      this.enemyManager.currentStage = 1;

      // Wave 1: 3 Basic Dharti Soldiers
      const s1 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(-6, 0, 4));
      const s2 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(0, 0, 2));
      const s3 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(6, 0, 4));

      [s1, s2, s3].forEach((s, idx) => {
        if (s) {
          s.stageManager = this;
          s.flankOffset = (idx - 1) * 0.75;
          s.maxHealth = 130;
          s.health = 130;
          s.damage = 16;
        }
      });
    }

    if (this.ui) {
      this.ui.showStageAnnouncement('STAGE 1: WAVE 1/3 — EXTREME DHARTI VANGUARD', 'Extreme Combat begins! Defend against fast Dash Strikes and Double-Strike combos.');
      this.ui.updateStageObjective(1, 'STAGE 1 – EXTREME COMBAT (WAVE 1/3)', 3, 3, 1, 3);
    }
  }

  startStage1Wave2() {
    this.state = StageState.STAGE_1_WAVE_2;
    this.currentWave = 2;
    this.isTransitioning = false;

    if (this.enemyManager) {
      this.enemyManager.clearAll();

      // Wave 2: 1 Shield Soldier + 1 Heavy Soldier + 2 Basic Soldiers
      const s1 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(-7, 0, 3));
      const s2 = this.enemyManager.spawnDhartiSoldier(DhartiType.HEAVY, new THREE.Vector3(6, 0, -2));
      const s3 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(0, 0, 5));
      const s4 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(-4, 0, -3));

      [s1, s2, s3, s4].forEach((s, idx) => {
        if (s) {
          s.stageManager = this;
          s.flankOffset = (idx - 1.5) * 0.8;
          if (s.type === DhartiType.SHIELD) {
            s.maxHealth = 220;
            s.health = 220;
            s.damage = 18;
          } else if (s.type === DhartiType.HEAVY) {
            s.maxHealth = 320;
            s.health = 320;
            s.damage = 30;
          } else {
            s.maxHealth = 160;
            s.health = 160;
            s.damage = 16;
          }
        }
      });
    }

    if (this.ui) {
      this.ui.showStageAnnouncement('STAGE 1: WAVE 2/3 — SHIELD BASH & HEAVY SMASH', 'Shield soldiers bash and counterattack! Heavies unleash ground slams. Time your dodges!');
      this.ui.updateStageObjective(1, 'STAGE 1 – EXTREME COMBAT (WAVE 2/3)', 4, 4, 2, 3);
    }
  }

  startStage1Wave3() {
    this.state = StageState.STAGE_1_WAVE_3;
    this.currentWave = 3;
    this.isTransitioning = false;

    if (this.enemyManager) {
      this.enemyManager.clearAll();

      // Wave 3: 2 Shield Soldiers + 1 Heavy Soldier + 2 Basic Soldiers
      const s1 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(-8, 0, 2));
      const s2 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(8, 0, 2));
      const s3 = this.enemyManager.spawnDhartiSoldier(DhartiType.HEAVY, new THREE.Vector3(0, 0, -4));
      const s4 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(-3, 0, 5));
      const s5 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(3, 0, 5));

      [s1, s2, s3, s4, s5].forEach((s, idx) => {
        if (s) {
          s.stageManager = this;
          s.flankOffset = (idx - 2) * 0.75;
          if (s.type === DhartiType.SHIELD) {
            s.maxHealth = 240;
            s.health = 240;
            s.damage = 20;
          } else if (s.type === DhartiType.HEAVY) {
            s.maxHealth = 350;
            s.health = 350;
            s.damage = 30;
          } else {
            s.maxHealth = 170;
            s.health = 170;
            s.damage = 18;
          }
        }
      });
    }

    if (this.ui) {
      this.ui.showStageAnnouncement('STAGE 1: WAVE 3/3 — EXTREME VANGUARD PHALANX', 'Final Stage 1 Vanguard! Multi-directional assault. Break shield formations with heavy strikes.');
      this.ui.updateStageObjective(1, 'STAGE 1 – EXTREME COMBAT (WAVE 3/3)', 5, 5, 3, 3);
    }
  }

  // =========================================================================
  // STAGE 2: ELITE WARFARE (4 Sequential Waves)
  // =========================================================================
  startStage2() {
    this.currentStage = 2;
    this.currentWave = 1;
    this.isTransitioning = false;
    this.stateTimer = 0;
    this.attackTokenHolder = null;

    this.lockAstraMechanisms();
    if (this.boss && this.boss.root) {
      this.boss.root.visible = false;
    }
    if (this.ui) {
      this.ui.hideBossHealth();
    }

    this.startStage2Wave1();
  }

  startStage2Wave1() {
    this.state = StageState.STAGE_2_WAVE_1;
    this.currentWave = 1;
    this.isTransitioning = false;

    if (this.enemyManager) {
      this.enemyManager.clearAll();
      this.enemyManager.currentStage = 2;

      // Wave 1: 2 Shield Soldiers + 1 Heavy Soldier + 1 Basic Soldier
      const s1 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(-7, 0, 3));
      const s2 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(7, 0, 3));
      const s3 = this.enemyManager.spawnDhartiSoldier(DhartiType.HEAVY, new THREE.Vector3(0, 0, -2));
      const s4 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(0, 0, 4));

      [s1, s2, s3, s4].forEach((s, idx) => {
        if (s) {
          s.stageManager = this;
          s.flankOffset = (idx - 1.5) * 0.85;
          if (s.type === DhartiType.SHIELD) {
            s.maxHealth = 240;
            s.health = 240;
            s.damage = 20;
          } else if (s.type === DhartiType.HEAVY) {
            s.maxHealth = 360;
            s.health = 360;
            s.damage = 30;
          } else {
            s.maxHealth = 180;
            s.health = 180;
            s.damage = 18;
          }
        }
      });
    }

    if (this.ui) {
      this.ui.showStageAnnouncement('STAGE 2: WAVE 1/4 — ADVANCED PHALANX', 'Elite Warfare begins! Shield wall guards heavy smashers. Use Vayu and heavy attacks.');
      this.ui.updateStageObjective(2, 'STAGE 2 – ELITE WARFARE (WAVE 1/4)', 4, 4, 1, 4);
    }
  }

  startStage2Wave2() {
    this.state = StageState.STAGE_2_WAVE_2;
    this.currentWave = 2;
    this.isTransitioning = false;

    if (this.enemyManager) {
      this.enemyManager.clearAll();

      // Wave 2: 2 Elite Soldiers + 1 Shield Soldier + 1 Basic Soldier
      const s1 = this.enemyManager.spawnDhartiSoldier(DhartiType.ELITE, new THREE.Vector3(-6, 0, 1));
      const s2 = this.enemyManager.spawnDhartiSoldier(DhartiType.ELITE, new THREE.Vector3(6, 0, 1));
      const s3 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(0, 0, 3));
      const s4 = this.enemyManager.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(0, 0, -3));

      [s1, s2, s3, s4].forEach((s, idx) => {
        if (s) {
          s.stageManager = this;
          s.flankOffset = (idx - 1.5) * 0.9;
          if (s.type === DhartiType.ELITE) {
            s.maxHealth = 260;
            s.health = 260;
            s.damage = 22;
            s.moveSpeed = 6.8;
          } else if (s.type === DhartiType.SHIELD) {
            s.maxHealth = 240;
            s.health = 240;
            s.damage = 20;
          } else {
            s.maxHealth = 180;
            s.health = 180;
            s.damage = 18;
          }
        }
      });
    }

    if (this.ui) {
      this.ui.showStageAnnouncement('STAGE 2: WAVE 2/4 — ELITE STONE CHAMPIONS', 'Dual-blade Elite Champions enter! Agile dodges, rapid dash thrusts, and chakra flurries.');
      this.ui.updateStageObjective(2, 'STAGE 2 – ELITE WARFARE (WAVE 2/4)', 4, 4, 2, 4);
    }
  }

  startStage2Wave3() {
    this.state = StageState.STAGE_2_WAVE_3;
    this.currentWave = 3;
    this.isTransitioning = false;

    if (this.enemyManager) {
      this.enemyManager.clearAll();

      // Wave 3: 1 Heavy Soldier + 2 Elite Soldiers + 1 Shield Soldier
      const s1 = this.enemyManager.spawnDhartiSoldier(DhartiType.HEAVY, new THREE.Vector3(0, 0, -4));
      const s2 = this.enemyManager.spawnDhartiSoldier(DhartiType.ELITE, new THREE.Vector3(-8, 0, 2));
      const s3 = this.enemyManager.spawnDhartiSoldier(DhartiType.ELITE, new THREE.Vector3(8, 0, 2));
      const s4 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(0, 0, 4));

      [s1, s2, s3, s4].forEach((s, idx) => {
        if (s) {
          s.stageManager = this;
          s.flankOffset = (idx - 1.5) * 0.95;
          if (s.type === DhartiType.HEAVY) {
            s.maxHealth = 380;
            s.health = 380;
            s.damage = 32;
          } else if (s.type === DhartiType.ELITE) {
            s.maxHealth = 280;
            s.health = 280;
            s.damage = 24;
            s.moveSpeed = 6.8;
          } else {
            s.maxHealth = 250;
            s.health = 250;
            s.damage = 20;
          }
        }
      });
    }

    // Activate selected arena falling rocks hazard during wave 3
    if (this.hazardManager) {
      this.hazardManager.start();
    }

    if (this.ui) {
      this.ui.showStageAnnouncement('STAGE 2: WAVE 3/4 — FLANK TEAM & FALLING ROCKS', 'Heavy & Elite flank team! Volcanic rocks crash from above. Evade ground tremors!');
      this.ui.updateStageObjective(2, 'STAGE 2 – ELITE WARFARE (WAVE 3/4)', 4, 4, 3, 4);
    }
  }

  startStage2Wave4() {
    this.state = StageState.STAGE_2_WAVE_4;
    this.currentWave = 4;
    this.isTransitioning = false;

    if (this.enemyManager) {
      this.enemyManager.clearAll();

      // Wave 4: 2 Shield Soldiers + 2 Elite Soldiers + 1 Heavy Soldier
      const s1 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(-7, 0, 3));
      const s2 = this.enemyManager.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(7, 0, 3));
      const s3 = this.enemyManager.spawnDhartiSoldier(DhartiType.ELITE, new THREE.Vector3(-4, 0, 0));
      const s4 = this.enemyManager.spawnDhartiSoldier(DhartiType.ELITE, new THREE.Vector3(4, 0, 0));
      const s5 = this.enemyManager.spawnDhartiSoldier(DhartiType.HEAVY, new THREE.Vector3(0, 0, -5));

      [s1, s2, s3, s4, s5].forEach((s, idx) => {
        if (s) {
          s.stageManager = this;
          s.flankOffset = (idx - 2) * 0.85;
          if (s.type === DhartiType.SHIELD) {
            s.maxHealth = 280;
            s.health = 280;
            s.damage = 22;
          } else if (s.type === DhartiType.ELITE) {
            s.maxHealth = 320;
            s.health = 320;
            s.damage = 24;
            s.moveSpeed = 6.8;
          } else if (s.type === DhartiType.HEAVY) {
            s.isMiniBoss = true;
            s.name = 'Dharti Stone Warlord';
            s.maxHealth = 550;
            s.health = 550;
            s.damage = 36;
            s.armorReduction = 0.35;
            s.root.scale.set(1.45, 1.45, 1.45);
          }
        }
      });
    }

    if (this.ui) {
      this.ui.showStageAnnouncement('STAGE 2: FINAL ENCOUNTER — STONE WARLORD', 'NIGHTMARE BATTLE: Stone Warlord Mini-Boss & Elite Vanguard! Survive the ultimate assault.');
      this.ui.updateStageObjective(2, 'STAGE 2 – NIGHTMARE FINAL ENCOUNTER (WAVE 4/4)', 5, 5, 4, 4);
    }
  }

  // =========================================================================
  // STAGE 3: THREE ASTRA ACTIVATION + FINAL BOSS
  // =========================================================================
  startBossIntro() {
    this.state = StageState.STAGE_3_BOSS_INTRO;
    this.currentStage = 3;
    this.stateTimer = 2.5;
    this.isTransitioning = true;
    this.attackTokenHolder = null;
    this.stage3SoldierWave = 0;
    this.stage3SpawnCooldown = 3.5;
    this.stage3TotalSpawned = 0;

    if (this.enemyManager) {
      this.enemyManager.clearAll();
      this.enemyManager.currentStage = 3;
    }

    // Stop arena hazards
    if (this.hazardManager) {
      this.hazardManager.clearAll();
    }

    // Boss colossus awakens
    if (this.boss) {
      this.boss.root.position.set(0, 0, -14);
      this.boss.root.visible = true;
      this.boss.state = 'IDLE';
    }

    // UNLOCK ALL 3 ASTRA MECHANISMS (Only in Stage 3!)
    this.unlockAstraMechanisms();

    if (this.audio && typeof this.audio.playRoundTransition === 'function') {
      this.audio.playRoundTransition();
    }

    if (this.ui) {
      this.ui.showStageAnnouncement('STAGE 3 – EARTH-FIRE WARRIOR', 'The Earth–Fire Warrior awakens! Harmonize the three Astra mechanisms.');
      this.ui.showBossHealth();
      this.ui.showPuzzleTracker();
      this.ui.updateBossHealth(this.boss.health, this.boss.maxHealth, this.boss.phase, false, this.boss.round);
    }
  }

  startStage3Astra1() {
    this.state = StageState.STAGE_3_ASTRA_1;
    this.isTransitioning = false;
    this.unlockAstraMechanisms();

    if (this.ui) {
      this.ui.showBossHealth();
      this.ui.showPuzzleTracker();
      this.ui.updateStageObjective(3, 'STAGE 3 – ASTRA POLES (0/3)', 0, 3);
      if (this.ui.elQuestText) this.ui.elQuestText.textContent = 'ASTRA POLES (0/3) — AWAKEN THE 3 POLES';
      if (this.ui.elQuestSubtext) this.ui.elQuestSubtext.textContent = 'Harmonize Dharti (East), Agni (West), and Balance (North) with [F].';
    }
  }

  spawnStage3SoldierWave() {
    if (!this.enemyManager) return;
    this.stage3SoldierWave++;
    this.stage3SpawnCooldown = 22.0;

    // Small controlled wave of 2 soldiers
    const type1 = (this.stage3SoldierWave === 2) ? DhartiType.SHIELD : DhartiType.BASIC;
    const type2 = DhartiType.BASIC;

    const s1 = this.enemyManager.spawnDhartiSoldier(type1, new THREE.Vector3(-10, 0, 6));
    const s2 = this.enemyManager.spawnDhartiSoldier(type2, new THREE.Vector3(10, 0, 6));

    [s1, s2].forEach((s, idx) => {
      if (s) {
        s.stageManager = this;
        s.flankOffset = (idx === 0) ? -0.8 : 0.8;
        // Balanced stats for combat pressure without overwhelming the player
        s.maxHealth = 55;
        s.health = 55;
        s.damage = 10;
        s.attackCooldown = 2.4;
      }
    });

    this.stage3TotalSpawned += 2;

    if (this.ui) {
      this.ui.showNotification('DHARTI REINFORCEMENTS! Soldiers advance alongside the colossus!');
    }
  }

  onAstra1Activated() {
    this.state = StageState.STAGE_3_ASTRA_2;
    if (this.ui) {
      this.ui.updateStageObjective(3, 'STAGE 3 – ASTRA POLES (1/3)', 1, 3);
    }
  }

  onAstra2Activated() {
    this.state = StageState.STAGE_3_ASTRA_3;
    if (this.ui) {
      this.ui.updateStageObjective(3, 'STAGE 3 – ASTRA POLES (2/3)', 2, 3);
    }
  }

  onAstra3Activated() {
    this.state = StageState.STAGE_3_FINAL_BATTLE;
    if (this.ui) {
      this.ui.updateStageObjective(3, 'STAGE 3 – CORE EXPOSED (3/3)', 3, 3);
      if (this.ui.elQuestText) this.ui.elQuestText.textContent = 'CORE EXPOSED! Strike the warrior\'s chest! (3/3)';
      if (this.ui.elQuestSubtext) this.ui.elQuestSubtext.textContent = 'All 3 Astra poles active! Strike the chest core before armor recovers!';
    }
  }

  onBossDefeated() {
    this.state = StageState.CHAPTER_VICTORY;
    if (this.enemyManager) {
      this.enemyManager.clearAll();
    }
  }

  // =========================================================================
  // MAIN UPDATE LOOP
  // =========================================================================
  update(delta, player, audio, ui) {
    // Attack token cooldown decay
    if (this.attackTokenTimer > 0) {
      this.attackTokenTimer -= delta;
      if (this.attackTokenTimer <= 0 && this.attackTokenHolder) {
        this.attackTokenHolder = null;
      }
    }

    // STAGE 1: Sequential Wave Updates
    if (this.state === StageState.STAGE_1_WAVE_1) {
      const living = this.getLivingSoldierCount();
      if (ui) ui.updateStageObjective(1, 'STAGE 1 – SOLDIER SURVIVAL (WAVE 1/3)', living, 3, 1, 3);
      if (living === 0 && !this.isTransitioning) {
        this.isTransitioning = true;
        this.stateTimer = 1.8;
      }
      if (this.isTransitioning) {
        this.stateTimer -= delta;
        if (this.stateTimer <= 0) {
          this.startStage1Wave2();
        }
      }
    }
    else if (this.state === StageState.STAGE_1_WAVE_2) {
      const living = this.getLivingSoldierCount();
      if (ui) ui.updateStageObjective(1, 'STAGE 1 – SOLDIER SURVIVAL (WAVE 2/3)', living, 4, 2, 3);
      if (living === 0 && !this.isTransitioning) {
        this.isTransitioning = true;
        this.stateTimer = 1.8;
      }
      if (this.isTransitioning) {
        this.stateTimer -= delta;
        if (this.stateTimer <= 0) {
          this.startStage1Wave3();
        }
      }
    }
    else if (this.state === StageState.STAGE_1_WAVE_3) {
      const living = this.getLivingSoldierCount();
      if (ui) ui.updateStageObjective(1, 'STAGE 1 – SOLDIER SURVIVAL (WAVE 3/3)', living, 5, 3, 3);
      if (living === 0 && !this.isTransitioning) {
        this.isTransitioning = true;
        this.state = StageState.STAGE_1_COMPLETE;
        this.stateTimer = 2.4;
        if (ui) ui.showStageAnnouncement('STAGE 1 COMPLETED!', 'Dharti Vanguard eliminated. Prepare for Elite Warfare.');
        if (audio && typeof audio.playVictory === 'function') audio.playVictory();
      }
    }
    else if (this.state === StageState.STAGE_1_COMPLETE) {
      this.stateTimer -= delta;
      if (this.stateTimer <= 0) {
        this.startStage2();
      }
    }

    // STAGE 2: Sequential Wave Updates
    else if (this.state === StageState.STAGE_2_WAVE_1) {
      const living = this.getLivingSoldierCount();
      if (ui) ui.updateStageObjective(2, 'STAGE 2 – ELITE WARFARE (WAVE 1/4)', living, 4, 1, 4);
      if (living === 0 && !this.isTransitioning) {
        this.isTransitioning = true;
        this.stateTimer = 1.8;
      }
      if (this.isTransitioning) {
        this.stateTimer -= delta;
        if (this.stateTimer <= 0) {
          this.startStage2Wave2();
        }
      }
    }
    else if (this.state === StageState.STAGE_2_WAVE_2) {
      const living = this.getLivingSoldierCount();
      if (ui) ui.updateStageObjective(2, 'STAGE 2 – ELITE WARFARE (WAVE 2/4)', living, 4, 2, 4);
      if (living === 0 && !this.isTransitioning) {
        this.isTransitioning = true;
        this.stateTimer = 1.8;
      }
      if (this.isTransitioning) {
        this.stateTimer -= delta;
        if (this.stateTimer <= 0) {
          this.startStage2Wave3();
        }
      }
    }
    else if (this.state === StageState.STAGE_2_WAVE_3) {
      const living = this.getLivingSoldierCount();
      if (ui) ui.updateStageObjective(2, 'STAGE 2 – ELITE WARFARE (WAVE 3/4)', living, 4, 3, 4);
      if (living === 0 && !this.isTransitioning) {
        this.isTransitioning = true;
        this.stateTimer = 1.8;
      }
      if (this.isTransitioning) {
        this.stateTimer -= delta;
        if (this.stateTimer <= 0) {
          this.startStage2Wave4();
        }
      }
    }
    else if (this.state === StageState.STAGE_2_WAVE_4) {
      const living = this.getLivingSoldierCount();
      if (ui) ui.updateStageObjective(2, 'STAGE 2 – ELITE WARFARE (WAVE 4/4)', living, 5, 4, 4);
      if (living === 0 && !this.isTransitioning) {
        this.isTransitioning = true;
        this.state = StageState.STAGE_2_COMPLETE;
        this.stateTimer = 2.6;
        if (ui) ui.showStageAnnouncement('STAGE 2 COMPLETED!', 'Elite Vanguard shattered! The ground trembles beneath you...');
        if (audio && typeof audio.playVictory === 'function') audio.playVictory();
      }
    }
    else if (this.state === StageState.STAGE_2_COMPLETE) {
      this.stateTimer -= delta;
      if (this.stateTimer <= 0) {
        this.startBossIntro();
      }
    }

    // STAGE 3: Boss Intro to Astra & Final Battle Updates
    else if (this.state === StageState.STAGE_3_BOSS_INTRO) {
      this.stateTimer -= delta;
      if (this.stateTimer <= 0) {
        this.startStage3Astra1();
      }
    }
    else if (
      this.state === StageState.STAGE_3_ASTRA_1 ||
      this.state === StageState.STAGE_3_ASTRA_2 ||
      this.state === StageState.STAGE_3_ASTRA_3
    ) {
      const activeCount = (this.puzzle && typeof this.puzzle.getActiveCount === 'function')
        ? this.puzzle.getActiveCount()
        : ((this.puzzle && this.puzzle.earthResonantActive ? 1 : 0) + (this.puzzle && this.puzzle.fireSealActive ? 1 : 0) + (this.puzzle && this.puzzle.balanceSealActive ? 1 : 0));

      if (this.puzzle && (this.puzzle.isCoreExposed || activeCount === 3)) {
        this.onAstra3Activated();
      } else if (activeCount === 2 && this.state !== StageState.STAGE_3_ASTRA_3) {
        this.state = StageState.STAGE_3_ASTRA_3;
        if (ui) ui.updateStageObjective(3, 'STAGE 3 – ASTRA POLES (2/3)', 2, 3);
      } else if (activeCount === 1 && this.state !== StageState.STAGE_3_ASTRA_2) {
        this.state = StageState.STAGE_3_ASTRA_2;
        if (ui) ui.updateStageObjective(3, 'STAGE 3 – ASTRA POLES (1/3)', 1, 3);
      } else if (activeCount === 0 && this.state !== StageState.STAGE_3_ASTRA_1) {
        this.state = StageState.STAGE_3_ASTRA_1;
        if (ui) ui.updateStageObjective(3, 'STAGE 3 – ASTRA POLES (0/3)', 0, 3);
      }

      // Controlled Stage 3 Dharti Soldier Spawns (attacks Aariv to create combat pressure without overwhelming)
      if (this.enemyManager && this.stage3TotalSpawned < this.stage3MaxTotal) {
        const living = this.getLivingSoldierCount();
        if (living < this.stage3MaxAlive) {
          if (this.stage3SpawnCooldown > 0) {
            this.stage3SpawnCooldown -= delta;
          }
          if (this.stage3SpawnCooldown <= 0) {
            this.spawnStage3SoldierWave();
          }
        }
      }
    }
    else if (this.state === StageState.STAGE_3_FINAL_BATTLE) {
      // During core exposure DPS window, clear soldiers so player can strike the vulnerable core
      if (this.enemyManager && this.enemyManager.activeEnemies.length > 0) {
        this.enemyManager.clearAll();
      }

      // If core exposure ended and boss is still standing, return to Astra pole phase
      if (this.puzzle && !this.puzzle.isCoreExposed && this.boss && this.boss.health > 0) {
        this.state = StageState.STAGE_3_ASTRA_1;
        this.stage3SpawnCooldown = 5.0;
        if (ui) ui.updateStageObjective(3, 'STAGE 3 – ASTRA POLES (0/3)', 0, 3);
      }
    }
  }

  /**
   * Reset encounter back to clean Stage 1 Wave 1
   */
  reset() {
    this.isTransitioning = false;
    this.stateTimer = 0;
    this.attackTokenHolder = null;
    this.attackTokenTimer = 0;
    this.stage3SoldierWave = 0;
    this.stage3SpawnCooldown = 3.5;
    this.stage3TotalSpawned = 0;

    if (this.enemyManager) {
      this.enemyManager.clearAll();
    }

    if (this.hazardManager) {
      this.hazardManager.reset();
    }

    if (this.boss) {
      if (this.boss.root) this.boss.root.visible = false;
      this.boss.state = 'IDLE';
    }

    this.lockAstraMechanisms();
    if (this.ui) {
      this.ui.hideBossHealth();
      this.ui.hidePuzzleTracker();
    }

    this.startStage1();
  }
}
