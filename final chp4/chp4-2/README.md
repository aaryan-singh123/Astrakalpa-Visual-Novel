# THE LOST ASTRAS — CHAPTER 4: AGNI AUR DHARTI KA YODDHA
## Earth–Fire Warrior Boss Fight
### A Real-Time 3D Third-Person Action Combat & Elemental Puzzle Encounter Built with Three.js, Vanilla JavaScript & HTML5/CSS3

![Agni aur Dharti ka Yoddha](assets/emberlit_ruins.png)

---

## 🎮 How to Play on Windows

### Option 1: 1-Click Launcher (Recommended)
1. Navigate to the game folder: `chp4-3/`
2. **Double-click `run_game.bat`** (or `play.bat`).
3. This automatically launches the lightweight local server and opens your default browser at `http://localhost:8084/index.html`.
4. Click **"ENTER ARENA"** to engage the encounter!

### Option 2: Stopping the Server
Double-click `stop.bat` to gracefully terminate any background server process.

---

## 🕹 Controls Guide

| Action | Control | Description |
|---|---|---|
| **Move** | <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | Camera-relative character movement with normalized speed |
| **Camera Orbit & Look** | <kbd>Mouse Move</kbd> | Orbits third-person camera smoothly around Aariv (Pointer Lock active on canvas click) |
| **Basic Astral Strike** | <kbd>Left Mouse Button</kbd> | 2-hit melee combo with glowing blue magical slash trails |
| **Heavy Astral Strike** | <kbd>Right Mouse Button</kbd> | Heavy 260 HP strike; breaks Dharti Shield Soldier guard! |
| **Dodge / Dash** | <kbd>Space</kbd> | Combat roll / evasive sprint with damage invulnerability (i-frames) |
| **Jal Astra (Water Projectile)** | <kbd>Q</kbd> | Casts water-energy projectile. Quenches Agni Seal, cools and inflicts 2x damage on Agni monsters |
| **Jal Astra (Water Burst)** | <kbd>R</kbd> | Radial water shockwave. Pushes back enemies, quenches flames |
| **Jal Astra (Water Trap)** | <kbd>T</kbd> | Drops an aquatic vortex zone that snares and slows enemies by 50% |
| **Vayu Astra (Wind Dash)** | <kbd>E</kbd> | High-speed forward wind dash with gale particles and brief invulnerability |
| **Vayu Astra (Wind Gust)** | <kbd>Z</kbd> | Conical gale blast that knocks back and staggers enemies |
| **Vayu Astra (Vortex Cyclone)** | <kbd>X</kbd> | Forward-moving cyclone vortex that pulls and shreds enemies |
| **Interact** | <kbd>F</kbd> | Attune ancient elemental mechanisms (Dharti, Agni, and Balance Seals) |
| **Face Boss / Lock-on** | <kbd>K</kbd> | Camera smoothly interpolates to face the boss or closest active enemy |
| **Character Codex** | <kbd>C</kbd> | Open 3D Character Inspector (Aariv, Kaaldhar, Aakash Guardian) |
| **Pause / Resume** | <kbd>Esc</kbd> | Opens or dismisses pause menu, frees mouse pointer |

---

## 🛡️ New 3D Enemies & Tactical Combat

### A. Dharti Soldiers (Ancient Indian Stone Temple Warriors)
Procedural 3D humanoid stone warriors sculpted with ancient Indian temple architecture, Vedic mukut crowns, cracked granite armor with glowing emerald/amber energy fissures, and glowing eyes.
1. **Basic Stone Soldier (130 HP):**
   - Wields a runic stone talwar.
   - Patrols, chases Aariv, and executes sword strikes with readable telegraph warnings.
2. **Shield Soldier (180 HP):**
   - Wields a heavy stone tower shield carved with the solar chakra emblem.
   - **Shield Defense:** Blocks frontal basic strikes with a metallic stone clank.
   - **Tactics:** Flank behind them, use **Right Click Heavy Strike** to shatter their guard, or blast with Jal/Vayu Astra!
3. **Heavy Soldier (280 HP):**
   - 1.35x scale titan carrying a massive stone greatclub/mace.
   - Delivers devastating overhead ground slams with expanding shockwaves.
4. **Elite Soldier (220 HP):**
   - Sleek dark basalt with blazing orange energy runes and twin blades.
   - Fast, aggressive flurry strikes requiring timely dodge rolls.

### B. Agni Monsters (Molten Magma Creatures)
Procedural jagged volcanic rock bodies with radiant lava fissures, flaming horns, fiery claws, and smoke particles.
1. **Fire Imp (90 HP):**
   - Fast, agile pack rusher with leaping claw attacks.
2. **Lava Beast (320 HP):**
   - Bulky volcanic brute with back volcano vents and heavy seismic ground slams.
3. **Ember Shooter (110 HP):**
   - Ranged pyromancer that charges and launches burning fire projectiles toward Aariv.
4. **Elite Flame Creature (240 HP):**
   - Aggressive magma demon with dual flame blades and fire charges.
5. **Elemental Synergy:**
   - **Jal Astra (<kbd>Q</kbd>, <kbd>R</kbd>, <kbd>T</kbd>)** deals **2x damage**, quenches their glowing molten cores with a cloud of steam, and slows them by 50%!

---

## 🌋 Real-Time Environmental Hazards

Managed by `HazardManager.js`:
1. **Falling Rocks:**
   - Circular warning decals warn of incoming ceiling collapse.
   - Crashing boulders explode with rock debris and shockwave damage.
2. **Lava Eruption Zones:**
   - Magma fissures hiss and glow bright yellow/orange (1.1s telegraph).
   - High-pressure molten geyser erupts into the air.
3. **Temporary Burning Ground:**
   - Lingering scorched earth dealing minor tick damage if traversed.

---

## ⚔️ 6-Stage Challenge Progression

Encounter pacing is driven by `EnemyManager.js`:
- **STAGE 1 — ARENA ENTRY:** Vanguard of Dharti Soldiers introduces sword combat and dodge rolls while the Earth-Fire Warrior observes from its dais.
- **STAGE 2 — EARTH DEFENCE:** Introduces Shield Soldiers and Heavy Soldiers, teaching guard-breaking and positioning.
- **STAGE 3 — FIRE INVASION:** Agni Imps and Ember Shooters invade; arena hazards activate. Teaches Jal Astra water quenching.
- **STAGE 4 — ELITE ENCOUNTER:** Lava Beasts and Elite Champions challenge the player to combine Jal and Vayu Astras.
- **STAGE 5 — BOSS BATTLE:** The Earth–Fire Warrior awakens! Solve the Dharti, Agni, and Balance Seals to expose its chest core. Tactical reinforcements guard the seals at 65% HP.
- **STAGE 6 — FINAL BOSS PHASE:** Boss revives in Round 2 with 1,000 HP, teleport ambushes, and awakened fury. At 50% HP, elite defenders rally for the final stand.

---

## 🧩 The Elemental Puzzle — Required to Win

To defeat the warrior, Aariv must disrupt the harmony between **Dharti Astra** and **Agni Astra**:
1. **Step 1: Awaken Dharti Seal:** Approach the eastern stone monolith (x: 18, z: -4) and press <kbd>F</kbd>.
2. **Step 2: Quench & Awaken Agni Seal:** Approach the western flaming altar (x: -18, z: -4). Extinguish the flame with **Jal Astra (<kbd>Q</kbd> / <kbd>R</kbd>)**, then press <kbd>F</kbd>.
3. **Step 3: Harmonize Balance Seal:** Stand upon the northern dais (x: 0, z: 16) and press <kbd>F</kbd>.
4. **Step 4: Expose & Strike the Core:**
   - 3 radiant elemental energy beams shoot from the seals into the warrior!
   - The warrior is staggered into `CORE_EXPOSED` state for 16 seconds (100% full vulnerability).
   - Strike the exposed core with <kbd>LMB</kbd>, <kbd>RMB</kbd>, or Astra spells to shatter the colossus!

---

## 📁 Directory Structure

```text
chp4-3/
├── index.html           # Main game shell, dark fantasy HUD, and modal dialogues
├── next.html            # Cinematic Chapter 5 story bridge and battle metrics
├── server.py            # Local Python server with strict ES Module MIME types
├── run_game.bat         # 1-click Windows launcher
├── play.bat             # Alias launcher
├── play.vbs             # Windowless silent launcher
├── stop.bat             # Process killer for background server
├── test_suite.py        # Automated verification test suite
├── verify_fixes.py      # Regression check script
├── README.md            # Encounter documentation and gameplay guide
├── css/
│   └── style.css        # Ornate dark fantasy HUD, health bars, docks, and floating combat text
├── vendor/
│   └── three.module.js  # Local Three.js ES module (offline standalone)
├── assets/
│   ├── emberlit_ruins.png     # Arena visual backdrop
│   ├── dialogue_interface.png # Ornate UI border
│   ├── agni_astra_banner.jpg  # Agni Astra rune banner
│   ├── aariv_portrait.jpg     # Aariv player HUD portrait
│   └── characters/            # Character concept artworks (Kaaldhar, Aakash Guardian, Aariv)
└── js/
    ├── game.js          # Master game loop, state machine, and scene manager
    ├── EnemyManager.js  # Dedicated 3D Enemy Manager, Dharti Soldiers, Agni Monsters, and 6 Stages
    ├── hazards.js       # Environmental Hazard Manager (falling rocks, lava eruptions, burning ground)
    ├── controller.js    # Third-person controller, camera orbit, 3 lives, and 6 Astra abilities
    ├── aariv.js         # Aariv 3D character model, astral sword, and animations
    ├── boss.js          # Earth–Fire Warrior 3D model, FSM, and 5 elemental attacks
    ├── world.js         # Volcanic ruined temple arena, lighting, particles, and 3 seals
    ├── puzzle.js        # 5-step elemental puzzle state machine and core overload
    ├── audio.js         # Web Audio API procedural sound synthesizer (100% offline)
    ├── codex.js         # 3D Character Inspector and Archives
    ├── kaaldhar.js      # Kaaldhar 3D model and eldritch tendril animations
    ├── aakashGuardian.js# Aakash Guardian 3D model and celestial staff
    └── ui.js            # HUD updates, cooldowns, attack warnings, stage banners, and floating damage
```
