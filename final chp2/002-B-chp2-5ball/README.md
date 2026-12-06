# The Lost Astras — Chapter 2: The Forgotten Ruins

A fully playable 2D fantasy side-scrolling platformer crafted in pure HTML5, CSS3, Vanilla JavaScript, and Canvas 2D.

![The Forgotten Ruins](assets/backgrounds/forgotten_ruins.jpg)

---

## 🎮 How to Play on Windows

### Option 1: Direct Double-Click (Zero Setup Required)
1. Open the game folder in Windows Explorer: `game2/`
2. **Double-click `index.html`** to launch in Google Chrome or Microsoft Edge.
3. Click **"Begin Journey"** on the title screen to start playing with full audio and controls!

### Option 2: Using the Windows Launcher
Double-click `run_game.bat` in the root folder to open the game in your default browser.

---

## 🕹️ Controls Guide

| Key | Action | Description |
|---|---|---|
| **A** or **←** | Move Left | Smooth horizontal acceleration and running stride |
| **D** or **→** | Move Right | Smooth horizontal acceleration and running stride |
| **Space** or **W** | Jump & Double Jump | Jump from ground, then press again airborne to execute a **Double Jump** |
| **S** + **Space** | Drop Down | Descend through semi-solid floating stone platforms |
| **E** | Interact | Collect nearby Astras, inspect Lore Tablets, and awaken the Astral Gate |
| **Esc** | Pause | Open the pause menu or dismiss open lore dialogues |
| **R** | Restart | Full level restart from starting position (restores all 3 lives) |

*On-screen touch controls are also available for touchscreen devices.*

---

## 🌟 Enhanced Gameplay Mechanics

1. **Airborne Double Jump:**
   - Jump once from the ground or during the 120ms coyote time window.
   - Press the jump key (`W` or `Space`) again while airborne to perform a snappy second jump with a distinct upward impulse and radiant cyan astral ring effect.
   - Works while rising or falling; resets upon landing on any solid or one-way platform.

2. **Ten Collectible Astra Symbols (0/10):**
   - **Astra 0 (Zephyr)** — Zephyr Pinnacle overlook (Zone 1).
   - **Astra 1 (Torrent)** — Hidden Waterfall Cove ledge (Zone 2).
   - **Astra 2 (Sylvan Cascades)** — Suspended high above Celestial Bridge gorge (Zone 3).
   - **Astra 3 (Celestial Peak)** — High floating Celestial Spire step (Zone 4 West).
   - **Astra 4 (Ancients)** — High atop Sanctuary Spire (Zone 4 East).
   - **Astra 5 (Storm Chasms)** — Atop the thundering Storm Pillar Arch (Zone 5).
   - **Astra 6 (Sunken Hollow)** — Deep within the Submerged Cove (Zone 6).
   - **Astra 7 (Mystic Abyss)** — Suspended above the Mystic Floating Slabs (Zone 7).
   - **Astra 8 (Whispering Winds)** — High perched atop Whispering Pinnacle (Zone 8).
   - **Astra 9 (Eternal Zenith)** — High peak of Zenith Spire before the Dais (Zone 9).

3. **Ten Fixed Astra Symbols & Single-Collection Enforcement:**
   - All 10 Astra symbols are placed at fixed, hand-crafted platform locations across the vast 8300px ruins.
   - Once collected, a symbol is permanently secured and disappears with a radiant particle burst.
   - Symbols never respawn, never relocate, and never reappear at previously collected locations.
   - A collected symbol cannot be collected again.
   - The Great Astral Gate remains sealed until all 10 unique Astras are gathered.

4. **Moving Obstacle Barriers & Enchanted Moving Platforms:**
   - **3 Moving Energy Barriers:** Pulsating celestial plasma beams and patrolling laser barriers that oscillate horizontally and vertically across key chasms (Zone 5 waterfall laser barrier removed so each gap has a single, fair obstacle).
   - **3 Enchanted Moving Platforms:** Floating rune slabs that convey the player across vast bottomless gaps in Zones 5, 6, and 8 (Zone 6 ferry is clear of hazards for smooth riding).

5. **Three Player Lives & Dual Checkpoints:**
   - The player starts with exactly **3 lives**, represented by illuminated celestial crystals (`✦ ✦ ✦`) in the top-left HUD.
   - Contact with lethal hazards (moving barriers, flying wisps, spikes, traps) or falling into the abyss deducts exactly 1 life with 2-second immunity.
   - **Two Celestial Checkpoints:**
     * Checkpoint 1 at Celestial Bridge Terrace (`x: 2480, y: 520`)
     * Checkpoint 2 at Sunken Sanctuary Dais (`x: 5040, y: 520`)
   - Respawn occurs at the latest activated checkpoint upon losing a life (when lives > 0).

6. **Expanded 8300px Multi-Zone World:**
   - Nine distinct hand-crafted platforming zones spanning 8300px from starting sanctuary to the Great Astral Dais.
   - 6 Patrolling Corrupted Wisps (hazard above Zone 5 moving platform removed), 12 Retractable Spike Traps, 5 Overhead Stalactite Spikes, and 5 Ancient Lore Tablets.

---

## 📁 Project Directory Structure

```text
The-Lost-Astras/
├── index.html           # Canvas shell, fantasy HUD, lives display, and modals
├── style.css            # Fantasy UI design system with ornate gold and cyan styling
├── README.md            # Comprehensive documentation and controls guide
├── run_game.bat         # 1-click Windows launcher
├── the-lost-astras.zip  # Complete packaged ZIP archive
├── assets/
│   ├── backgrounds/     # High-resolution ruins backdrop (forgotten_ruins.jpg)
│   ├── collectibles/    # Glowing cyan Astra rune asset (astra_symbol.jpg)
│   ├── ui/              # White-haired adventurer HUD portrait (portrait.jpg)
│   └── audio/           # Local audio fallbacks
└── js/
    ├── main.js          # DOM lifecycle and game initialization
    ├── game.js          # 60 FPS loop, state machine, and parallax rendering
    ├── input.js         # Multi-key state tracking, edge triggers, and scroll prevention
    ├── player.js        # Adventurer with dynamic cloth cape physics, lives, and recovery
    ├── physics.js       # AABB collision engine with coyote time, buffering, and double jump
    ├── camera.js        # Smooth lerp camera tracking, look-ahead, and screen shake
    ├── level.js         # 10 Astras, 8300px world, 3 moving barriers, 3 moving platforms, 2 checkpoints
    ├── collectibles.js  # AstraSymbol with single-collection enforcement and particle burst
    ├── ui.js            # HUD sync, lives display, quest tracker (0/10), and game over modal
    ├── dialogue.js      # Typewriter effect dialogue system for 5 ancient lore tablets
    ├── settings.js      # Settings persistence (sound toggle, quality mode)
    ├── effects.js       # Particle systems, double jump burst, sunbeams, and mist
    └── audio.js         # Synthesized sound effects & ambient soundscape via Web Audio API
```

---

## 🧪 Verification & Testing Checklist

- [x] **Double Jump**: Player can jump once from ground and once in air; third jump is impossible before landing.
- [x] **Double Jump Reset**: Jump counter resets to 2 upon landing on any valid platform.
- [x] **10 Astra Symbols**: 10 distinct collectible symbols placed across varied vertical elevations across the 9 zones.
- [x] **Quest Counter**: Accurately tracks progression from `(0/10)` to `(10/10)`.
- [x] **Single-Collection Enforcement**: Once collected, an Astra cannot be taken again.
- [x] **Permanent Collection (No Respawn / No Relocation)**: Collected symbols never reappear or return to previous spots.
- [x] **Expanded 8300px World**: Huge multi-zone world requiring extensive journey and platforming mastery.
- [x] **Moving Obstacle Barriers**: 3 animated moving energy barriers that challenge jump timing.
- [x] **Enchanted Moving Platforms**: 3 floating slabs that ferry the player across bottomless chasms.
- [x] **Dual Checkpoints**: Checkpoint 1 at Celestial Bridge and Checkpoint 2 at Sunken Sanctuary.
- [x] **Gate Awakening Prerequisite**: The Astral Gate remains sealed and cannot complete the chapter until all 10 Astras are collected.
- [x] **Pause Freezes Timers**: Pausing halts gameplay and trap countdowns.
- [x] **Exactly 3 Lives**: Player starts with 3 lives displayed in the HUD.
- [x] **Damage Deduction & Immunity**: Exactly 1 life removed per lethal event; 2s invulnerability prevents repeat hits.
- [x] **Flying Hazards & Traps**: Corrupted Wisps, retractable traps, and overhead spikes operate with clear telegraphs.
- [x] **Game Over & Retry**: Reaching 0 lives displays the Out of Lives screen; retry restores 3 lives and resets level state.
- [x] **Zero External Dependencies**: Works 100% offline directly via `file:///` in Google Chrome and Microsoft Edge.
