/**
 * The Lost Astras — Level Design: The Forgotten Ruins (Expanded 8300px Epic World)
 * Hand-crafted 8300px wide platforming world with 10 Astra symbols, moving energy barriers,
 * enchanted moving platforms, dual celestial checkpoints, cascading falls, and the Great Astral Gate.
 */
class Level {
  constructor() {
    this.width = 8300;
    this.height = 950;
    this.fallThreshold = 860;

    // Respawn / Checkpoint defaults
    this.spawnPoint = { x: 120, y: 560 };
    this.currentCheckpoint = { x: 120, y: 560 };
    this.checkpointReached = false;

    // Moving Platforms definitions
    this.movingPlatforms = [
      // Moving Platform 1: Crossing Storm Chasm (Zone 5 - after collecting 5 Astras)
      {
        x: 3820,
        y: 540,
        w: 150,
        h: 26,
        minX: 3800,
        maxX: 4120,
        speed: 85,
        dir: 1,
        vx: 85,
        vy: 0,
        type: 'one-way',
        style: 'floating-slab',
        isMoving: true,
        name: 'Storm Glider Platform'
      },
      // Moving Platform 2: Crossing Sunken Chasm (Zone 6)
      {
        x: 5200,
        y: 510,
        w: 140,
        h: 26,
        minX: 5180,
        maxX: 5540,
        speed: 90,
        dir: 1,
        vx: 90,
        vy: 0,
        type: 'one-way',
        style: 'floating-slab',
        isMoving: true,
        name: 'Sunken Ferry Platform'
      },
      // Moving Platform 3: Vertical elevator slab ascending to Zenith Spire (Zone 8)
      {
        x: 6920,
        y: 460,
        w: 130,
        h: 26,
        minY: 300,
        maxY: 510,
        speed: 80,
        dir: -1,
        vx: 0,
        vy: -80,
        type: 'one-way',
        style: 'floating-slab',
        isMoving: true,
        name: 'Zenith Ascender Slab'
      }
    ];

    // Static Platform definitions
    this.platforms = [
      // --- Zone 1: The Cascading Threshold (Spawn & Ruins Overlook) ---
      { x: 50, y: 640, w: 420, h: 220, type: 'solid', style: 'moss-ruin', name: 'Start Sanctuary' },
      { x: 380, y: 520, w: 150, h: 26, type: 'one-way', style: 'floating-slab', name: 'Overlook Step 1' },
      { x: 540, y: 440, w: 160, h: 26, type: 'one-way', style: 'floating-slab', name: 'Overlook Step 2' },
      { x: 740, y: 350, w: 220, h: 32, type: 'solid', style: 'moss-ruin', name: 'High Arch Overlook' },
      { x: 920, y: 390, w: 120, h: 24, type: 'one-way', style: 'floating-slab', name: 'Zephyr Stepping Slab' },
      { x: 1000, y: 280, w: 200, h: 34, type: 'solid', style: 'ancient-pillar', name: 'Zephyr Pinnacle' },
      { x: 560, y: 680, w: 210, h: 180, type: 'solid', style: 'moss-ruin', name: 'Lower Fall Step' },
      { x: 840, y: 690, w: 240, h: 180, type: 'solid', style: 'moss-ruin', name: 'Mid Chasm Platform' },

      // --- Zone 2: The Sunken Aqueduct & Waterfall Cove ---
      { x: 1140, y: 720, w: 220, h: 180, type: 'solid', style: 'moss-ruin', name: 'Aqueduct Pier 1' },
      { x: 1400, y: 730, w: 240, h: 180, type: 'solid', style: 'moss-ruin', name: 'Aqueduct Pier 2' },
      { x: 1220, y: 580, w: 150, h: 24, type: 'one-way', style: 'floating-slab', name: 'Cove Step' },
      { x: 1440, y: 530, w: 160, h: 24, type: 'one-way', style: 'floating-slab', name: 'Cove Ledge' },

      // --- Zone 3: The Ancient Celestial Bridge & Checkpoint 1 ---
      { x: 1700, y: 620, w: 340, h: 240, type: 'solid', style: 'ancient-bridge', name: 'Bridge West Approach' },
      { x: 2110, y: 620, w: 110, h: 40, type: 'solid', style: 'bridge-pillar', name: 'Bridge Pillar A' },
      { x: 2290, y: 610, w: 120, h: 40, type: 'solid', style: 'bridge-pillar', name: 'Bridge Pillar B' },
      { x: 2340, y: 470, w: 110, h: 24, type: 'one-way', style: 'floating-slab', name: 'Bridge High Perch' },
      { x: 2480, y: 600, w: 320, h: 260, type: 'solid', style: 'ancient-bridge', name: 'Bridge East Terrace' },

      // --- Zone 4: The High Sanctuary & Floating Ruins ---
      { x: 2620, y: 470, w: 140, h: 26, type: 'one-way', style: 'floating-slab', name: 'High Ascend 1' },
      { x: 2820, y: 390, w: 150, h: 26, type: 'one-way', style: 'floating-slab', name: 'High Ascend 2' },
      { x: 2720, y: 300, w: 130, h: 24, type: 'one-way', style: 'floating-slab', name: 'Celestial Spire Step' },
      { x: 2880, y: 670, w: 260, h: 200, type: 'solid', style: 'moss-ruin', name: 'Sanctuary Lowlands 1' },
      { x: 3200, y: 660, w: 240, h: 210, type: 'solid', style: 'moss-ruin', name: 'Sanctuary Lowlands 2' },
      { x: 3030, y: 320, w: 240, h: 36, type: 'solid', style: 'moss-ruin', name: 'Sanctuary Spire' },
      { x: 3320, y: 410, w: 150, h: 26, type: 'one-way', style: 'floating-slab', name: 'High Descent' },
      { x: 3480, y: 580, w: 180, h: 240, type: 'solid', style: 'moss-ruin', name: 'Sanctuary East Gatepost' },

      // --- Zone 5: The Storm Chasms & Moving Glider ---
      { x: 3700, y: 620, w: 160, h: 220, type: 'solid', style: 'ancient-bridge', name: 'Storm Chasm Pier' },
      // Moving Platform 1 sits here
      this.movingPlatforms[0],
      { x: 4100, y: 340, w: 200, h: 34, type: 'solid', style: 'ancient-pillar', name: 'Storm Pillar Arch' },
      { x: 4220, y: 660, w: 220, h: 200, type: 'solid', style: 'moss-ruin', name: 'Storm Low Ridge' },
      { x: 4400, y: 430, w: 130, h: 24, type: 'one-way', style: 'floating-slab', name: 'Storm High Stepping Slab' },
      { x: 4480, y: 610, w: 140, h: 240, type: 'solid', style: 'bridge-pillar', name: 'Storm Gorge Pillar' },
      { x: 4680, y: 590, w: 260, h: 260, type: 'solid', style: 'ancient-bridge', name: 'Storm East Terrace' },

      // --- Zone 6: The Sunken Hollow & Submerged Aqueduct (Checkpoint 2) ---
      { x: 4800, y: 690, w: 180, h: 200, type: 'solid', style: 'moss-ruin', name: 'Sunken Pier 1' },
      { x: 4880, y: 610, w: 140, h: 24, type: 'one-way', style: 'floating-slab', name: 'Submerged Cove Step' },
      { x: 5040, y: 600, w: 280, h: 260, type: 'solid', style: 'ancient-bridge', name: 'Sunken Dais' },
      // Moving Platform 2 sits here
      this.movingPlatforms[1],
      { x: 5400, y: 680, w: 240, h: 200, type: 'solid', style: 'moss-ruin', name: 'Sunken Lowlands' },
      { x: 5560, y: 440, w: 140, h: 24, type: 'one-way', style: 'floating-slab', name: 'Cavern Stepping Slab' },
      { x: 5660, y: 620, w: 200, h: 240, type: 'solid', style: 'moss-ruin', name: 'Hollow East Pier' },

      // --- Zone 7: The Mystic Abyss & Floating Slabs ---
      { x: 5800, y: 480, w: 140, h: 24, type: 'one-way', style: 'floating-slab', name: 'Mystic Slabs Step 1' },
      { x: 6000, y: 420, w: 140, h: 24, type: 'one-way', style: 'floating-slab', name: 'Mystic Slabs Step 2' },
      { x: 5920, y: 660, w: 120, h: 200, type: 'solid', style: 'bridge-pillar', name: 'Mystic Low Pillar A' },
      { x: 6120, y: 650, w: 130, h: 210, type: 'solid', style: 'bridge-pillar', name: 'Mystic Low Pillar B' },
      { x: 6320, y: 590, w: 240, h: 260, type: 'solid', style: 'ancient-bridge', name: 'Mystic Spire Base' },
      { x: 6480, y: 450, w: 140, h: 24, type: 'one-way', style: 'floating-slab', name: 'Whispering Ascent 1' },
      { x: 6640, y: 350, w: 150, h: 26, type: 'one-way', style: 'floating-slab', name: 'Whispering Ascent 2' },
      { x: 6680, y: 280, w: 180, h: 32, type: 'solid', style: 'moss-ruin', name: 'Whispering Pinnacle' },

      // --- Zone 8: The Sky Spire & Moving Zenith Ascender ---
      { x: 6800, y: 600, w: 220, h: 250, type: 'solid', style: 'ancient-bridge', name: 'High Plateau' },
      // Moving Platform 3 sits here
      this.movingPlatforms[2],
      { x: 7100, y: 610, w: 180, h: 240, type: 'solid', style: 'moss-ruin', name: 'Sky Spire Pier' },
      { x: 7260, y: 380, w: 140, h: 24, type: 'one-way', style: 'floating-slab', name: 'Sky Step' },
      { x: 7400, y: 260, w: 220, h: 34, type: 'solid', style: 'ancient-pillar', name: 'Zenith Spire' },
      { x: 7580, y: 440, w: 150, h: 26, type: 'one-way', style: 'floating-slab', name: 'Sky Descent' },

      // --- Zone 9: The Grand Dais & The Great Astral Gate ---
      { x: 7720, y: 610, w: 200, h: 45, type: 'solid', style: 'moss-ruin', name: 'Gate Ascent Step' },
      { x: 7900, y: 570, w: 380, h: 320, type: 'solid', style: 'ancient-bridge', name: 'The Astral Gate Dais' }
    ];

    // Moving Obstacle Barriers ("mooving beriag")
    this.movingBarriers = [
      // Barrier 1: Vertical pulsating celestial barrier (Zone 4 to 5 transition)
      {
        id: 1,
        type: 'vertical',
        x: 3620,
        minY: 420,
        maxY: 640,
        y: 420,
        speed: 110,
        dir: 1,
        width: 22,
        height: 70,
        color: '#ff2a6d',
        name: 'Corrupted Energy Barrier'
      },
      // Barrier 2: Horizontal patrolling barrier in Whispering Pillars (Zone 7)
      {
        id: 2,
        type: 'horizontal',
        minX: 6220,
        maxX: 6520,
        x: 6220,
        y: 440,
        speed: 140,
        dir: 1,
        width: 70,
        height: 22,
        color: '#ff3366',
        name: 'Celestial Plasma Barrier'
      },
      // Barrier 3: Vertical barrier guarding Zenith Spire ascent (Zone 8)
      {
        id: 3,
        type: 'vertical',
        x: 7120,
        minY: 260,
        maxY: 480,
        y: 260,
        speed: 120,
        dir: 1,
        width: 24,
        height: 80,
        color: '#ff2a6d',
        name: 'Astral Sentinel Barrier'
      }
    ];

    // Hanging decorative vines
    this.vines = [
      { x: 180, y: 640, len: 75 },
      { x: 310, y: 640, len: 95 },
      { x: 800, y: 382, len: 110 },
      { x: 910, y: 382, len: 70 },
      { x: 1060, y: 314, len: 120 },
      { x: 1780, y: 620, len: 85 },
      { x: 1950, y: 620, len: 105 },
      { x: 2540, y: 600, len: 90 },
      { x: 3110, y: 356, len: 115 },
      { x: 3750, y: 620, len: 90 },
      { x: 4180, y: 374, len: 100 },
      { x: 4720, y: 590, len: 85 },
      { x: 5120, y: 600, len: 95 },
      { x: 5720, y: 620, len: 100 },
      { x: 6380, y: 590, len: 90 },
      { x: 6740, y: 312, len: 110 },
      { x: 7460, y: 294, len: 105 },
      { x: 7950, y: 570, len: 80 },
      { x: 8150, y: 570, len: 100 }
    ];

    // Roaring Waterfalls (drawn in midground / world)
    this.waterfalls = [
      { x: 670, yTop: 0, w: 70, poolY: 780 },
      { x: 1030, yTop: 100, w: 110, poolY: 820 },
      { x: 2000, yTop: 50, w: 100, poolY: 800 },
      { x: 2750, yTop: 0, w: 85, poolY: 810 },
      { x: 3440, yTop: 120, w: 75, poolY: 800 },
      { x: 4420, yTop: 60, w: 90, poolY: 810 },
      { x: 5300, yTop: 40, w: 100, poolY: 820 },
      { x: 6400, yTop: 80, w: 85, poolY: 810 },
      { x: 7300, yTop: 20, w: 95, poolY: 810 }
    ];

    // Collectibles: The 10 Ancient Astra Symbols (Fixed positions across the 9 zones)
    this.astras = [
      new AstraSymbol(0, 'Astra of the Zephyr', 1080, 220),
      new AstraSymbol(1, 'Astra of the Torrent', 1440, 520),
      new AstraSymbol(2, 'Astra of the Sylvan Cascades', 2180, 460),
      new AstraSymbol(3, 'Astra of the Celestial Peak', 2700, 220),
      new AstraSymbol(4, 'Astra of the Ancients', 3200, 260),
      new AstraSymbol(5, 'Astra of the Storm Chasms', 4150, 260),
      new AstraSymbol(6, 'Astra of the Sunken Hollow', 4920, 560),
      new AstraSymbol(7, 'Astra of the Mystic Abyss', 5850, 360),
      new AstraSymbol(8, 'Astra of the Whispering Winds', 6720, 230),
      new AstraSymbol(9, 'Astra of the Eternal Zenith', 7460, 200)
    ];

    // Predefined safe platform locations for reference
    this.safeSpawnPoints = [
      { x: 440, y: 460 },
      { x: 800, y: 290 },
      { x: 1080, y: 220 },
      { x: 1440, y: 520 },
      { x: 2180, y: 460 },
      { x: 2700, y: 220 },
      { x: 3200, y: 260 },
      { x: 4150, y: 260 },
      { x: 4920, y: 560 },
      { x: 5850, y: 360 },
      { x: 6720, y: 230 },
      { x: 7460, y: 200 }
    ];
    this.relocationTimer = 0;

    // Checkpoint Monuments (Zone 3 Celestial Bridge and Zone 6 Sunken Sanctuary)
    this.checkpoints = [
      {
        id: 1,
        x: 2480,
        y: 520,
        w: 40,
        h: 80,
        activated: false,
        respawnX: 2480,
        respawnY: 520,
        name: 'Celestial Bridge Monument'
      },
      {
        id: 2,
        x: 5040,
        y: 520,
        w: 40,
        h: 80,
        activated: false,
        respawnX: 5040,
        respawnY: 520,
        name: 'Sunken Sanctuary Monument'
      }
    ];
    // Main reference to first checkpoint for compatibility
    this.checkpoint = this.checkpoints[0];

    // Flying hazards (Corrupted Astral Wisps)
    this.flyingHazards = [
      { id: 1, x: 1240, y: 640, minX: 1180, maxX: 1440, speed: 90, dir: 1, radius: 16 },
      { id: 2, x: 2200, y: 520, minY: 440, maxY: 580, speed: 75, dir: 1, radius: 16 },
      { id: 3, x: 2850, y: 320, minX: 2740, maxX: 3000, speed: 95, dir: -1, radius: 16 },
      // Hazard above Storm Glider Platform removed so player can safely ride across after 5 elements
      { id: 4, x: 4520, y: 560, minY: 460, maxY: 620, speed: 70, dir: -1, radius: 16 },
      { id: 5, x: 5880, y: 440, minX: 5780, maxX: 6100, speed: 110, dir: 1, radius: 16 },
      { id: 6, x: 6780, y: 360, minY: 280, maxY: 480, speed: 90, dir: 1, radius: 16 }
    ];

    // Overhead spikes (beneath selected ceilings)
    this.overheadSpikes = [
      { x: 770, y: 382, w: 160, h: 20 },
      { x: 3070, y: 356, w: 160, h: 20 },
      { x: 4140, y: 374, w: 140, h: 20 },
      { x: 5680, y: 654, w: 150, h: 20 },
      { x: 7420, y: 294, w: 160, h: 20 }
    ];

    // Controlled environmental traps (retractable floor spikes)
    this.traps = [
      { id: 1, x: 1880, y: 614, w: 64, h: 14, state: 'retracted', timer: 2.2 },
      { id: 2, x: 2960, y: 664, w: 64, h: 14, state: 'retracted', timer: 3.4 },
      { id: 3, x: 640, y: 674, w: 56, h: 14, state: 'retracted', timer: 1.8 },
      { id: 4, x: 1490, y: 724, w: 60, h: 14, state: 'retracted', timer: 2.6 },
      { id: 5, x: 2610, y: 594, w: 60, h: 14, state: 'retracted', timer: 1.5 },
      { id: 6, x: 3290, y: 654, w: 60, h: 14, state: 'retracted', timer: 2.8 },
      { id: 7, x: 4260, y: 654, w: 60, h: 14, state: 'retracted', timer: 2.1 },
      { id: 8, x: 4720, y: 584, w: 60, h: 14, state: 'retracted', timer: 3.0 },
      { id: 9, x: 5460, y: 674, w: 64, h: 14, state: 'retracted', timer: 1.7 },
      { id: 10, x: 6360, y: 584, w: 64, h: 14, state: 'retracted', timer: 2.4 },
      { id: 11, x: 6840, y: 594, w: 60, h: 14, state: 'retracted', timer: 1.9 },
      { id: 12, x: 7760, y: 604, w: 60, h: 14, state: 'retracted', timer: 2.5 }
    ];

    // Lore Inscription Monoliths (interactive via E)
    this.loreTablets = [
      {
        id: 1,
        x: 320,
        y: 570,
        w: 36,
        h: 70,
        title: 'Ancient Tablet I — The First Inscription',
        speaker: 'Ancient Inscription',
        text: '“When the skies fractured, ten celestial Astras scattered throughout the ruins. Only by gathering all ten shall the Great Celestial Gate awaken once more.”',
        inspected: false
      },
      {
        id: 2,
        x: 1890,
        y: 550,
        w: 36,
        h: 70,
        title: 'Ancient Tablet II — The Celestial Span',
        speaker: 'Ancient Inscription',
        text: '“Tread softly upon the shattered pillars over the thundering gorge. The resonance of the monument safeguards your spirit if you falter.”',
        inspected: false
      },
      {
        id: 3,
        x: 3080,
        y: 250,
        w: 36,
        h: 70,
        title: 'Ancient Tablet III — The Storm Horizon',
        speaker: 'Ancient Inscription',
        text: '“Beyond the sanctuary lie the perilous Storm Chasms. Heed the cadence of the moving barriers and time your strides through the astral plasma.”',
        inspected: false
      },
      {
        id: 4,
        x: 5060,
        y: 530,
        w: 36,
        h: 70,
        title: 'Ancient Tablet IV — The Sunken Caverns',
        speaker: 'Ancient Inscription',
        text: '“Here deep beneath the falls, ancient enchanted slabs glide across the abyss. Let their steady voyage carry your feet across the chasm.”',
        inspected: false
      },
      {
        id: 5,
        x: 7360,
        y: 190,
        w: 36,
        h: 70,
        title: 'Ancient Tablet V — The Zenith Gatekeeper',
        speaker: 'Ancient Inscription',
        text: '“Ahead stands the Portal of the Forebears. Present the ten reunited Astras to pierce the seal and step beyond the Forgotten Ruins.”',
        inspected: false
      }
    ];

    // Final Objective: The Great Astral Gate (at the far end of Zone 9)
    this.astralGate = {
      x: 8050,
      y: 370,
      radius: 95,
      active: false,
      interactRadius: 110,
      awakeningProgress: 0
    };
  }

  getCollectedAstraCount() {
    return this.astras.filter(a => a.collected).length;
  }

  allAstrasCollected() {
    return this.getCollectedAstraCount() === 10;
  }

  relocateUncollectedAstras(player) {
    // Relocation disabled: Each of the 10 Astra elements has a unique fixed platform position.
    // Once collected, an element is permanently secured and never respawns or reappears.
    return;
  }

  _intersects(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  update(dt, player) {
    // 1. Update Moving Platforms
    for (let i = 0; i < this.movingPlatforms.length; i++) {
      const mp = this.movingPlatforms[i];
      if (mp.minX !== undefined && mp.maxX !== undefined) {
        mp.x += mp.speed * mp.dir * dt;
        mp.vx = mp.speed * mp.dir;
        mp.vy = 0;
        if (mp.x > mp.maxX) { mp.x = mp.maxX; mp.dir = -1; }
        else if (mp.x < mp.minX) { mp.x = mp.minX; mp.dir = 1; }
      } else if (mp.minY !== undefined && mp.maxY !== undefined) {
        mp.y += mp.speed * mp.dir * dt;
        mp.vx = 0;
        mp.vy = mp.speed * mp.dir;
        if (mp.y > mp.maxY) { mp.y = mp.maxY; mp.dir = -1; }
        else if (mp.y < mp.minY) { mp.y = mp.minY; mp.dir = 1; }
      }

      // Convey player if standing on this moving platform
      if (player.onGround && player.standingPlatform === mp) {
        player.x += mp.vx * dt;
        player.y += mp.vy * dt;
      }
    }

    // 2. Update Moving Obstacle Barriers
    for (let i = 0; i < this.movingBarriers.length; i++) {
      const b = this.movingBarriers[i];
      if (b.type === 'horizontal') {
        b.x += b.speed * b.dir * dt;
        if (b.x > b.maxX) { b.x = b.maxX; b.dir = -1; }
        else if (b.x < b.minX) { b.x = b.minX; b.dir = 1; }
      } else if (b.type === 'vertical') {
        b.y += b.speed * b.dir * dt;
        if (b.y > b.maxY) { b.y = b.maxY; b.dir = -1; }
        else if (b.y < b.minY) { b.y = b.minY; b.dir = 1; }
      }

      // Collision with player
      const pBox = { x: player.x, y: player.y, w: player.width, h: player.height };
      const bBox = { x: b.x, y: b.y, w: b.width, h: b.height };
      if (this._intersects(pBox, bBox)) {
        player.loseLife(b.name || 'Moving Energy Barrier');
      }
    }

    // 3. Update Astra symbols (Fixed unique positions, no relocation or respawning)
    for (let i = 0; i < this.astras.length; i++) {
      this.astras[i].isWarning = false;
      this.astras[i].update(dt, player);
    }

          // 4. Checkpoint Activation Detection
          for (let i = 0; i < this.checkpoints.length; i++) {
            const cp = this.checkpoints[i];
            if (!cp.activated) {
              const dist = Math.abs((player.x + player.width / 2) - (cp.x + cp.w / 2));
              if (dist < 70 && Math.abs(player.y - cp.y) < 100) {
                cp.activated = true;
                this.checkpointReached = true;
                this.currentCheckpoint = { x: cp.respawnX, y: cp.respawnY };
                if (window.gameInstance) {
                  if (window.gameInstance.audio) window.gameInstance.audio.playCheckpoint();
                  if (window.gameInstance.ui) window.gameInstance.ui.showToast(`✦ Checkpoint Reached: ${cp.name}`);
                  if (window.gameInstance.effects) window.gameInstance.effects.spawnAstraCollectBurst(cp.x + 20, cp.y + 40);
                }
              }
            }
          }

          // 5. Update Flying Hazards (Corrupted Astral Wisps)
          for (let i = 0; i < this.flyingHazards.length; i++) {
            const h = this.flyingHazards[i];
            if (h.minX !== undefined) {
              h.x += h.speed * h.dir * dt;
              if (h.x > h.maxX) { h.x = h.maxX; h.dir = -1; }
              else if (h.x < h.minX) { h.x = h.minX; h.dir = 1; }
            } else if (h.minY !== undefined) {
              h.y += h.speed * h.dir * dt;
              if (h.y > h.maxY) { h.y = h.maxY; h.dir = -1; }
              else if (h.y < h.minY) { h.y = h.minY; h.dir = 1; }
            }

            // Check collision with player
            const pBox = { x: player.x, y: player.y, w: player.width, h: player.height };
            const hBox = { x: h.x - h.radius, y: h.y - h.radius, w: h.radius * 2, h: h.radius * 2 };
            if (this._intersects(pBox, hBox)) {
              player.loseLife('Corrupted Astral Wisp');
            }
          }

          // 6. Check Overhead Spikes Collision
          for (let i = 0; i < this.overheadSpikes.length; i++) {
            const sp = this.overheadSpikes[i];
            if (
              player.x + player.width > sp.x &&
              player.x < sp.x + sp.w &&
              player.y < sp.y + sp.h &&
              player.y + 18 > sp.y &&
              player.vy < 0
            ) {
              player.loseLife('Overhead Spikes');
            }
          }

          // 7. Update Environmental Traps
          for (let i = 0; i < this.traps.length; i++) {
            const tr = this.traps[i];
            tr.timer -= dt;
            if (tr.timer <= 0) {
              if (tr.state === 'retracted') {
                tr.state = 'warning';
                tr.timer = 1.0;
              } else if (tr.state === 'warning') {
                tr.state = 'extended';
                tr.timer = 1.8;
              } else {
                tr.state = 'retracted';
                tr.timer = 2.4;
              }
            }

            // Collision while extended
            if (tr.state === 'extended') {
              const pBox = { x: player.x, y: player.y, w: player.width, h: player.height };
              const trBox = { x: tr.x, y: tr.y - 20, w: tr.w, h: 24 };
              if (this._intersects(pBox, trBox)) {
                player.loseLife('Spike Trap');
              }
            }
          }

          // 8. Gate animation if active
          if (this.astralGate.active && this.astralGate.awakeningProgress < 1) {
            this.astralGate.awakeningProgress = Math.min(1, this.astralGate.awakeningProgress + dt * 0.8);
          }
        }

        // --- Drawing Methods ---

        draw(ctx, camera, bgImage, astraImage) {
          this._drawWaterfalls(ctx, camera);
          this._drawPlatforms(ctx, camera);
          this._drawOverheadSpikes(ctx, camera);
          this._drawTraps(ctx, camera);
          this._drawMovingBarriers(ctx, camera);
          this._drawVines(ctx, camera);
          this._drawLoreTablets(ctx, camera);
          this._drawCheckpoint(ctx, camera);
          this._drawAstralGate(ctx, camera);
          this._drawCollectibles(ctx, camera, astraImage);
          this._drawFlyingHazards(ctx, camera);
          this._drawLakeSurface(ctx, camera);
        }

        _drawWaterfalls(ctx, camera) {
          const time = performance.now() * 0.001;

          for (let i = 0; i < this.waterfalls.length; i++) {
            const wf = this.waterfalls[i];
            if (wf.x < camera.x - 200 || wf.x > camera.x + camera.viewportWidth + 200) continue;

            ctx.save();
            const wfGrad = ctx.createLinearGradient(wf.x, wf.yTop, wf.x + wf.w, wf.poolY);
            wfGrad.addColorStop(0, 'rgba(180, 245, 255, 0.45)');
            wfGrad.addColorStop(0.5, 'rgba(100, 230, 245, 0.65)');
            wfGrad.addColorStop(1, 'rgba(230, 255, 255, 0.85)');

            ctx.fillStyle = wfGrad;
            ctx.fillRect(wf.x, wf.yTop, wf.w, wf.poolY - wf.yTop);

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
            ctx.lineWidth = 2.5;
            for (let s = 0; s < 5; s++) {
              const sx = wf.x + 10 + s * (wf.w - 20) / 4;
              const offset = (time * (180 + s * 40)) % 120;
              ctx.beginPath();
              for (let y = wf.yTop + offset; y < wf.poolY; y += 70) {
                ctx.moveTo(sx, y);
                ctx.lineTo(sx, y + 45);
              }
              ctx.stroke();
            }

            ctx.fillStyle = 'rgba(220, 255, 255, 0.7)';
            ctx.beginPath();
            ctx.ellipse(wf.x + wf.w / 2, wf.poolY, wf.w * 0.8, 18 + Math.sin(time * 8 + i) * 4, 0, 0, Math.PI * 2);
            ctx.fill();

            if (Math.random() < 0.25 && window.gameInstance && window.gameInstance.effects) {
              window.gameInstance.effects.spawnMist(wf.x - 20, wf.poolY - 10, wf.w + 40);
            }

            ctx.restore();
          }
        }

        _drawPlatforms(ctx, camera) {
          const time = performance.now() * 0.001;

          for (let i = 0; i < this.platforms.length; i++) {
            const p = this.platforms[i];
            if (p.x + p.w < camera.x - 50 || p.x > camera.x + camera.viewportWidth + 50) continue;

            ctx.save();

            if (p.type === 'one-way') {
              // Floating Ancient Carved Stone Slabs
              const slabGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
              slabGrad.addColorStop(0, '#537568');
              slabGrad.addColorStop(0.3, '#2e4945');
              slabGrad.addColorStop(1, '#1b2f2d');

              ctx.fillStyle = slabGrad;
              ctx.beginPath();
              ctx.roundRect(p.x, p.y, p.w, p.h, 6);
              ctx.fill();

              // Lush moss cap on top
              ctx.fillStyle = '#6ab875';
              ctx.fillRect(p.x + 2, p.y, p.w - 4, 6);
              ctx.fillStyle = '#8ce08e';
              ctx.fillRect(p.x + 4, p.y, p.w - 8, 2);

              // Carved rune trim
              ctx.strokeStyle = '#88e0d4';
              ctx.lineWidth = 1.2;
              ctx.strokeRect(p.x + 4, p.y + 8, p.w - 8, p.h - 12);

              // Enchanted propulsion crystal under moving platforms
              if (p.isMoving) {
                const pulse = 0.5 + 0.5 * Math.sin(time * 6 + i);
                ctx.fillStyle = `rgba(0, 240, 255, ${0.4 + pulse * 0.5})`;
                ctx.shadowColor = '#00f0ff';
                ctx.shadowBlur = 12;
                ctx.beginPath();
                ctx.arc(p.x + p.w / 2, p.y + p.h + 2, 5, 0, Math.PI * 2);
                ctx.fill();
              }
            } else {
              // Massive Ancient Ruin Rock & Carved Masonry
              const stoneGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + Math.min(p.h, 160));
              stoneGrad.addColorStop(0, '#3a5851');
              stoneGrad.addColorStop(0.2, '#233834');
              stoneGrad.addColorStop(1, '#121e1c');

              ctx.fillStyle = stoneGrad;
              ctx.fillRect(p.x, p.y, p.w, p.h);

              // Stone brick division lines
              ctx.strokeStyle = 'rgba(10, 22, 20, 0.45)';
              ctx.lineWidth = 2;
              for (let bx = p.x + 60; bx < p.x + p.w; bx += 60) {
                ctx.beginPath();
                ctx.moveTo(bx, p.y + 12);
                ctx.lineTo(bx, p.y + Math.min(p.h, 180));
                ctx.stroke();
              }

              // Thick emerald moss overlay on top surface
              const mossGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + 16);
              mossGrad.addColorStop(0, '#75c87e');
              mossGrad.addColorStop(0.7, '#448b55');
              mossGrad.addColorStop(1, 'rgba(40, 95, 55, 0)');

              ctx.fillStyle = mossGrad;
              ctx.fillRect(p.x, p.y, p.w, 16);

              // Moss droplets / fringes hanging off edge
              ctx.fillStyle = '#448b55';
              for (let fx = p.x + 12; fx < p.x + p.w - 12; fx += 18) {
                const dropH = 6 + (Math.sin(fx * 0.1) + 1) * 5;
                ctx.beginPath();
                ctx.arc(fx, p.y + 12 + dropH, 3.5, 0, Math.PI * 2);
                ctx.fill();
              }

              // Gold ancient rune inlay on face
              ctx.strokeStyle = 'rgba(215, 195, 130, 0.35)';
              ctx.lineWidth = 1.5;
              ctx.strokeRect(p.x + 8, p.y + 20, p.w - 16, Math.min(30, p.h - 26));
            }

            ctx.restore();
          }
        }

        _drawMovingBarriers(ctx, camera) {
          const time = performance.now() * 0.001;

          for (let i = 0; i < this.movingBarriers.length; i++) {
            const b = this.movingBarriers[i];
            if (b.x + b.width < camera.x - 50 || b.x > camera.x + camera.viewportWidth + 50) continue;

            ctx.save();

            // Pulsing energy barrier glow
            const pulse = 0.8 + 0.2 * Math.sin(time * 12 + i * 2);
            ctx.shadowColor = b.color || '#ff2a6d';
            ctx.shadowBlur = 18 * pulse;

            // Outer forcefield aura
            ctx.fillStyle = 'rgba(255, 42, 109, 0.22)';
            ctx.beginPath();
            ctx.roundRect(b.x - 4, b.y - 4, b.width + 8, b.height + 8, 6);
            ctx.fill();

            // Main core energy beam
            const beamGrad = ctx.createLinearGradient(b.x, b.y, b.x + b.width, b.y + b.height);
            beamGrad.addColorStop(0, '#ff6699');
            beamGrad.addColorStop(0.5, '#ffffff');
            beamGrad.addColorStop(1, '#ff2a6d');

            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.roundRect(b.x, b.y, b.width, b.height, 4);
            ctx.fill();

            // Glowing emitter nodes at ends
            ctx.fillStyle = '#ffeedd';
            ctx.strokeStyle = '#ff2a6d';
            ctx.lineWidth = 2;

            if (b.type === 'vertical') {
              ctx.beginPath();
              ctx.arc(b.x + b.width / 2, b.y, 5, 0, Math.PI * 2);
              ctx.arc(b.x + b.width / 2, b.y + b.height, 5, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            } else {
              ctx.beginPath();
              ctx.arc(b.x, b.y + b.height / 2, 5, 0, Math.PI * 2);
              ctx.arc(b.x + b.width, b.y + b.height / 2, 5, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }

            // Crackling energy spark
            const sparkOffset = Math.sin(time * 24 + i) * 6;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            if (b.type === 'vertical') {
              ctx.moveTo(b.x + b.width / 2, b.y + 8);
              ctx.lineTo(b.x + b.width / 2 + sparkOffset, b.y + b.height / 2);
              ctx.lineTo(b.x + b.width / 2, b.y + b.height - 8);
            } else {
              ctx.moveTo(b.x + 8, b.y + b.height / 2);
              ctx.lineTo(b.x + b.width / 2, b.y + b.height / 2 + sparkOffset);
              ctx.lineTo(b.x + b.width - 8, b.y + b.height / 2);
            }
            ctx.stroke();

            ctx.restore();
          }
        }

        _drawVines(ctx, camera) {
          const time = performance.now() * 0.001;

          ctx.save();
          ctx.strokeStyle = '#2f6340';
          ctx.lineWidth = 3.2;

          for (let i = 0; i < this.vines.length; i++) {
            const v = this.vines[i];
            if (v.x < camera.x - 50 || v.x > camera.x + camera.viewportWidth + 50) continue;

            const sway = Math.sin(time * 1.8 + i) * 12;

            ctx.beginPath();
            ctx.moveTo(v.x, v.y);
            ctx.quadraticCurveTo(v.x + sway * 0.5, v.y + v.len * 0.5, v.x + sway, v.y + v.len);
            ctx.stroke();

            ctx.fillStyle = '#57aa68';
            for (let s = 0.25; s <= 1.0; s += 0.25) {
              const lx = v.x + sway * s;
              const ly = v.y + v.len * s;
              ctx.beginPath();
              ctx.ellipse(lx + 4, ly, 5, 2.5, Math.PI / 4, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          ctx.restore();
        }

        _drawLoreTablets(ctx, camera) {
          for (let i = 0; i < this.loreTablets.length; i++) {
            const t = this.loreTablets[i];
            if (t.x < camera.x - 50 || t.x > camera.x + camera.viewportWidth + 50) continue;

            ctx.save();
            ctx.fillStyle = '#324845';
            ctx.beginPath();
            ctx.roundRect(t.x, t.y, t.w, t.h, [8, 8, 2, 2]);
            ctx.fill();

            ctx.strokeStyle = '#6feee4';
            ctx.lineWidth = 2;
            ctx.shadowColor = '#00f0ff';
            ctx.shadowBlur = 10;

            ctx.beginPath();
            ctx.moveTo(t.x + 8, t.y + 15);
            ctx.lineTo(t.x + t.w - 8, t.y + 15);
            ctx.moveTo(t.x + 12, t.y + 26);
            ctx.lineTo(t.x + t.w - 12, t.y + 26);
            ctx.moveTo(t.x + 8, t.y + 38);
            ctx.lineTo(t.x + t.w - 8, t.y + 38);
            ctx.moveTo(t.x + 14, t.y + 50);
            ctx.lineTo(t.x + t.w - 14, t.y + 50);
            ctx.stroke();

            const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.003 + i);
            ctx.fillStyle = `rgba(110, 245, 255, ${0.4 * pulse})`;
            ctx.beginPath();
            ctx.arc(t.x + t.w / 2, t.y + 10, 6, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
          }
        }

        _drawCheckpoint(ctx, camera) {
          for (let i = 0; i < this.checkpoints.length; i++) {
            const cp = this.checkpoints[i];
            if (cp.x < camera.x - 50 || cp.x > camera.x + camera.viewportWidth + 50) continue;

            ctx.save();
            ctx.fillStyle = '#223835';
            ctx.beginPath();
            ctx.moveTo(cp.x + 8, cp.y);
            ctx.lineTo(cp.x + cp.w - 8, cp.y);
            ctx.lineTo(cp.x + cp.w, cp.y + cp.h);
            ctx.lineTo(cp.x, cp.y + cp.h);
            ctx.closePath();
            ctx.fill();

            const time = performance.now() * 0.001;
            const crystalY = cp.y + 28 + Math.sin(time * 3 + i) * 5;
            const isLit = cp.activated;

            ctx.fillStyle = isLit ? '#6effff' : '#457a7d';
            if (isLit) {
              ctx.shadowColor = '#00f0ff';
              ctx.shadowBlur = 20;
            }

            ctx.beginPath();
            ctx.moveTo(cp.x + cp.w / 2, crystalY - 14);
            ctx.lineTo(cp.x + cp.w / 2 + 10, crystalY);
            ctx.lineTo(cp.x + cp.w / 2, crystalY + 14);
            ctx.lineTo(cp.x + cp.w / 2 - 10, crystalY);
            ctx.closePath();
            ctx.fill();

            ctx.restore();
          }
        }

        _drawAstralGate(ctx, camera) {
          const gate = this.astralGate;
          if (gate.x < camera.x - 250 || gate.x > camera.x + camera.viewportWidth + 250) return;

          ctx.save();
          ctx.translate(gate.x, gate.y);

          const time = performance.now() * 0.001;

          // 1. Ancient Circular Stone Portal Arch
          ctx.strokeStyle = '#2b423d';
          ctx.lineWidth = 26;
          ctx.beginPath();
          ctx.arc(0, 0, gate.radius, 0, Math.PI * 2);
          ctx.stroke();

          // Inner gold engraved ring
          ctx.strokeStyle = '#cfb468';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, gate.radius - 16, 0, Math.PI * 2);
          ctx.stroke();

          // 10 Astra Lock Sockets (positioned at 36 degree offsets)
          const collectedCount = this.getCollectedAstraCount();
          const totalSockets = 10;
          for (let i = 0; i < totalSockets; i++) {
            const angle = (i * Math.PI * 2) / totalSockets - Math.PI / 2;
            const sx = Math.cos(angle) * (gate.radius - 16);
            const sy = Math.sin(angle) * (gate.radius - 16);

            const hasAstra = i < collectedCount;

            ctx.save();
            ctx.fillStyle = hasAstra ? '#00f0ff' : '#142728';
            ctx.strokeStyle = hasAstra ? '#ffffff' : '#889988';
            ctx.lineWidth = 2;

            if (hasAstra) {
              ctx.shadowColor = '#00f0ff';
              ctx.shadowBlur = 16;
            }

            ctx.beginPath();
            ctx.arc(sx, sy, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          // Portal Vortex (if awakened or active)
          if (gate.active || gate.awakeningProgress > 0) {
            const prog = gate.awakeningProgress;

            ctx.save();
            ctx.rotate(time * 0.8);

            const portalGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, (gate.radius - 20) * prog);
            portalGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
            portalGrad.addColorStop(0.3, 'rgba(0, 245, 255, 0.85)');
            portalGrad.addColorStop(0.7, 'rgba(0, 140, 220, 0.55)');
            portalGrad.addColorStop(1, 'rgba(0, 80, 180, 0)');

            ctx.fillStyle = portalGrad;
            ctx.shadowColor = '#00f0ff';
            ctx.shadowBlur = 30 * prog;
            ctx.beginPath();
            ctx.arc(0, 0, (gate.radius - 20) * prog, 0, Math.PI * 2);
            ctx.fill();

            // Swirling portal spirals
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
            ctx.lineWidth = 3;
            for (let s = 0; s < 4; s++) {
              ctx.beginPath();
              const startA = (s * Math.PI) / 2;
              ctx.arc(0, 0, (gate.radius - 35) * prog, startA, startA + 1.2);
              ctx.stroke();
            }

            ctx.restore();
          } else {
            // Idle dormant gate sheen
            ctx.fillStyle = 'rgba(8, 28, 36, 0.65)';
            ctx.beginPath();
            ctx.arc(0, 0, gate.radius - 20, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }

        _drawCollectibles(ctx, camera, astraImage) {
          for (let i = 0; i < this.astras.length; i++) {
            const a = this.astras[i];
            if (a.x < camera.x - 100 || a.x > camera.x + camera.viewportWidth + 100) continue;
            a.draw(ctx, astraImage);
          }
        }

        _drawLakeSurface(ctx, camera) {
          const time = performance.now() * 0.001;

          ctx.save();
          const lakeY = 820;

          const lakeGrad = ctx.createLinearGradient(0, lakeY, 0, this.height);
          lakeGrad.addColorStop(0, 'rgba(0, 195, 215, 0.85)');
          lakeGrad.addColorStop(0.3, 'rgba(0, 140, 175, 0.95)');
          lakeGrad.addColorStop(1, 'rgba(4, 30, 48, 1)');

          ctx.fillStyle = lakeGrad;
          ctx.fillRect(camera.x, lakeY, camera.viewportWidth, this.height - lakeY);

          ctx.strokeStyle = 'rgba(180, 255, 255, 0.65)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = camera.x; x < camera.x + camera.viewportWidth; x += 30) {
            const wave = Math.sin(x * 0.04 + time * 3) * 4;
            if (x === camera.x) ctx.moveTo(x, lakeY + wave);
            else ctx.lineTo(x, lakeY + wave);
          }
          ctx.stroke();

          ctx.restore();
        }

        _drawOverheadSpikes(ctx, camera) {
          for (let i = 0; i < this.overheadSpikes.length; i++) {
            const sp = this.overheadSpikes[i];
            if (sp.x + sp.w < camera.x - 50 || sp.x > camera.x + camera.viewportWidth + 50) continue;

            ctx.save();
            const numSpikes = Math.floor(sp.w / 16);
            const spikeW = sp.w / numSpikes;

            for (let s = 0; s < numSpikes; s++) {
              const sx = sp.x + s * spikeW;
              ctx.fillStyle = '#1c2825';
              ctx.strokeStyle = '#c49a45';
              ctx.lineWidth = 1.2;

              ctx.beginPath();
              ctx.moveTo(sx, sp.y);
              ctx.lineTo(sx + spikeW / 2, sp.y + sp.h);
              ctx.lineTo(sx + spikeW, sp.y);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = '#ff4d62';
              ctx.beginPath();
              ctx.arc(sx + spikeW / 2, sp.y + sp.h - 2, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        }

        _drawTraps(ctx, camera) {
          const time = performance.now() * 0.001;

          for (let i = 0; i < this.traps.length; i++) {
            const tr = this.traps[i];
            if (tr.x + tr.w < camera.x - 50 || tr.x > camera.x + camera.viewportWidth + 50) continue;

            ctx.save();

            ctx.fillStyle = '#152422';
            ctx.fillRect(tr.x, tr.y, tr.w, 6);
            ctx.strokeStyle = '#3d5c56';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(tr.x, tr.y, tr.w, 6);

            if (tr.state === 'warning') {
              const pulse = 0.5 + 0.5 * Math.sin(time * 18);
              ctx.fillStyle = `rgba(255, 170, 0, ${pulse * 0.8})`;
              ctx.shadowColor = '#ffaa00';
              ctx.shadowBlur = 10;
              ctx.fillRect(tr.x + 4, tr.y + 1, tr.w - 8, 4);

              ctx.fillStyle = `rgba(255, 200, 80, ${0.4 + pulse * 0.6})`;
              for (let k = 0; k < 3; k++) {
                const kx = tr.x + 14 + k * 16;
                ctx.beginPath();
                ctx.moveTo(kx, tr.y - 1);
                ctx.lineTo(kx + 4, tr.y - 6);
                ctx.lineTo(kx + 8, tr.y - 1);
                ctx.closePath();
                ctx.fill();
              }
            } else if (tr.state === 'extended') {
              const numSpikes = 4;
              const sw = tr.w / numSpikes;
              for (let s = 0; s < numSpikes; s++) {
                const sx = tr.x + s * sw;
                ctx.fillStyle = '#263b38';
                ctx.strokeStyle = '#e65c5c';
                ctx.lineWidth = 1.4;

                ctx.beginPath();
                ctx.moveTo(sx, tr.y);
                ctx.lineTo(sx + sw / 2, tr.y - 20);
                ctx.lineTo(sx + sw, tr.y);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#ff2b42';
                ctx.shadowColor = '#ff0033';
                ctx.shadowBlur = 8;
                ctx.beginPath();
                ctx.arc(sx + sw / 2, tr.y - 18, 2, 0, Math.PI * 2);
                ctx.fill();
              }
            }

            ctx.restore();
          }
        }

        _drawFlyingHazards(ctx, camera) {
          const time = performance.now() * 0.001;

          for (let i = 0; i < this.flyingHazards.length; i++) {
            const h = this.flyingHazards[i];
            if (h.x < camera.x - 60 || h.x > camera.x + camera.viewportWidth + 60) continue;

            ctx.save();
            ctx.translate(h.x, h.y);

            const aura = ctx.createRadialGradient(0, 0, 3, 0, 0, h.radius * 1.8);
            aura.addColorStop(0, 'rgba(255, 60, 120, 0.7)');
            aura.addColorStop(0.5, 'rgba(120, 0, 200, 0.4)');
            aura.addColorStop(1, 'rgba(30, 0, 60, 0)');
            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(0, 0, h.radius * 1.8, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#1c082b';
            ctx.shadowColor = '#ff2a6d';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(0, 0, h.radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.rotate(time * 3 + i);
            ctx.strokeStyle = '#ff3366';
            ctx.lineWidth = 2;
            const points = 5;
            ctx.beginPath();
            for (let p = 0; p < points * 2; p++) {
              const r = p % 2 === 0 ? h.radius + 6 : h.radius - 3;
              const angle = (p * Math.PI) / points;
              const px = Math.cos(angle) * r;
              const py = Math.sin(angle) * r;
              if (p === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();

            ctx.fillStyle = '#ffeedd';
            ctx.beginPath();
            ctx.arc(0, 0, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
          }
        }
      }

      window.Level = Level;
