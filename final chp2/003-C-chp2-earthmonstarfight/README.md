# AWAKENING OF THE STONE SOLDIERS — 3D ACTION ADVENTURE GAME
### Chapter I: The Ancient Mountain Ruins (Scene V & VI)

> An ancient Indian mythology-inspired, 3D third-person action-adventure browser game developed with **HTML5, CSS3, JavaScript (ES Modules), Three.js, and the Web Audio API**.

---

## ⚔ Story & Objective

You play as **Aariv**, a young warrior who has ventured deep into the sacred mountain ruins following an ancient ancestral map. Upon setting foot on the consecrated temple ground, an ancient force awakens **50 Stone Soldiers** from their petrified slumber to safeguard the ruins.

Hidden amongst the 50 soldiers are **four special ancient relic stones**. Aariv must wield his **Ancient Guardian Sword** and master the **Power of Water** to defeat all 50 soldiers, manually discover and collect the four stones, and awaken the central **Ancient Stone Table**.

When all 50 soldiers have been vanquished and all four stones have seated into the table's sockets, the ancient subterranean gateway opens, leading directly into **Chapter I, Scene 6** (`next.html`).

---

## 🎮 Controls

| Action | Control / Key | Description |
| :--- | :--- | :--- |
| **Move Aariv** | <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | Camera-relative movement (W moves forward toward camera view) |
| **Sprint** | <kbd>SHIFT</kbd> | Run faster across the ruins battlefield |
| **Camera Orbit & Aim** | <kbd>Mouse</kbd> | Pointer Lock camera control (click inside canvas to lock) |
| **Basic Sword Attack** | <kbd>Left Click</kbd> | Swift combo slash aimed toward camera view (25 DMG) |
| **Heavy Strike** | <kbd>Right Click</kbd> | 360° spin cleave with golden shockwave & knockback (50 DMG) |
| **Water Projectile** | <kbd>Q</kbd> | Launches a surging water orb toward crosshair aim (45 DMG, AOE splash) |
| **Water Wave** | <kbd>E</kbd> | Unleashes a ground tidal wave piercing multiple enemies (40 DMG) |
| **360° Water Burst** | <kbd>R</kbd> | Releases a massive circular water shockwave repelling all surrounding foes (65 DMG) |
| **Supernatural Dash** | <kbd>SPACE</kbd> | High-velocity combat burst (Speed 46, ~14.7 units distance) with water wake & invulnerability |
| **Collect Special Stone** | <kbd>F</kbd> | Approach a dropped stone on the ground and press F to collect it |
| **Pause / Release Mouse** | <kbd>ESC</kbd> or <kbd>P</kbd> | Open pause menu or release mouse pointer lock |

---

## 💎 Core Gameplay Mechanics

### 1. Four Distinct Elemental Stones
The four special stones carried by stone soldiers possess unique elemental identities and consistent visual styling:
- **Stone 1 — Earth Stone (Emerald Green):** Vibrant green crystal gem, emerald Sanskrit rune ring, vertical emerald sky beacon, and green table socket.
- **Stone 2 — Water Stone (Bright Sapphire Blue):** Crystalline blue gem, azure water rune ring, brilliant sapphire sky pillar, and cyan table socket.
- **Stone 3 — Fire Stone (Ruby Red / Orange):** Fiery crimson-orange gem, amber Sanskrit ring, blazing red-orange vertical beacon, and ruby table socket.
- **Stone 4 — Air Stone (Silver / Light Cyan White):** Gleaming silver-white crystal, ethereal cyan ring, silver sky pillar, and light silver table socket.
Every stone maintains its unique elemental color throughout its ground drop, collection, Bezier sky flight, and seated socket activation on the Ancient Stone Table!

### 2. Exactly 50 Stone Soldiers & Fair Carrier Distribution
- Total enemy count: **Exactly 50 stone soldiers**.
- Four designated special stone carriers are selected using a **fair distribution algorithm**:
  - **Carrier 1:** Selected randomly between soldier #8 and #14 (never at the very start).
  - **Carrier 2:** Selected randomly between soldier #18 and #25.
  - **Carrier 3:** Selected randomly between soldier #29 and #37.
  - **Carrier 4:** Selected randomly between soldier #41 and #47.
- Active enemies flank and surround Aariv from multiple directions with staggered attack cooldowns. Each carrier soldier features a subtle chest relic and ground rune aura matching its elemental stone color.

### 3. Manual Stone Collection & Magical Bezier Journey
- When a carrier is defeated, its elemental stone drops at its **actual death position** with a tall sky beam.
- The player navigates Aariv within 3.8 units, triggering **`PRESS [F] TO COLLECT [ELEMENTAL STONE]`**.
- Upon collection, the stone levitates into the sky and travels in a majestic **3D Quadratic Bezier arc** with matching elemental sparkle trail towards the **Ancient Stone Table**.
- The stone seats permanently into its designated socket, illuminating the rune ring, socket beacon, and energy channel in its elemental color.

### 4. Three-Life Respawn System vs Complete Restart
- Aariv starts with **3 Lives** and **100 Health**.
- **Player Respawn (Life 1 or 2):** Respawns Aariv at the center of the ruins with full health and a 2.2-second water shield. **All collected stones, placed stones, socket illuminations, and defeated soldiers remain permanently intact!**
- **Complete Game Restart:** Selecting **Restart Game**, **Play Again**, or restarting after **Game Over** completely cleans up all stone objects, removes old meshes and particles from the Three.js scene, resets the table to empty, resets the counter to `0 / 4`, and selects four brand-new carrier soldiers.

### 4. Central Victory Condition & Transition to Next.html
- Central victory function evaluates:
  $$\text{Defeated Soldiers} = 50 \quad \text{AND} \quad \text{Stones Placed} = 4$$
- Once both are met:
  - Combat immediately ceases.
  - The central crystal beacon ignites with radiant cyan light.
  - Triumphant ancient Indian pentatonic fanfare plays.
  - Victory modal displays full stats (50/50, 4/4, lives remaining, battle duration).
  - Clicking **CONTINUE JOURNEY** executes standard browser navigation to `next.html` (Chapter I: Scene VI).

---

## 📁 Project Structure

```
game/
├── index.html          # Main HTML5 entry & UI hierarchy
├── style.css           # Ancient Indian epic styling & HUD design
├── main.js             # Application bootstrap (ES Module)
├── next.html           # Chapter I: Scene VI continuation page
├── README.md           # Setup, architecture & guide
└── js/
    ├── audio.js        # Procedural Web Audio API sound synthesizer
    ├── ui.js           # Real-time HUD, modals, toasts & floating damage numbers
    ├── environment.js  # 3D Ruins arena, lighting, pillars & Ancient Stone Table
    ├── player.js       # Aariv stylized 3D character, animations & camera
    ├── combat.js       # Hit detection, sword combos, water spells & particle effects
    ├── enemies.js      # Exactly 50 Stone Soldiers, AI flanking & carrier distribution
    ├── collectibles.js # 4 Special Stones, manual collection & Bezier flight
    └── game.js         # Master game loop & state machine
```

---

## 🚀 How to Run the Game

1. **Option 1 (Recommended — VS Code Live Server):**
   - Open this folder in **VS Code**.
   - Right-click `index.html` and click **"Open with Live Server"**.
   - The game will open in your default browser at `http://127.0.0.1:5500/index.html`.

2. **Option 2 (Any Local Web Server):**
   - Run any local static file server in this folder:
     - E.g. Chrome Web Server extension, or any desktop web server tool.
   - Access `http://localhost:<port>/index.html`.

---

## 🎨 Visual & Audio Design
- **Theme:** Ancient Indian mythological fantasy with dark slate stone, burnished gold filigree, and radiant cyan/aquamarine water energy.
- **Audio:** 100% procedural Web Audio API synthesis (no external audio files required, zero loading delays, built-in mute option).
- **Performance:** Optimized procedural Three.js geometry, instancing, and shadow cascades maintaining steady 60 FPS on standard desktop hardware.
