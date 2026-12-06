# ASTROKALP — AWAKEN THE FIVE ASTRAS
### Cinematic 3D Fantasy Adventure + 27-Piece Jigsaw Puzzle

Welcome to the official, playable implementation of **ASTROKALP — Awaken the Five Astras**, built with HTML5, CSS3, JavaScript ES modules, Three.js, and Web Audio API.

---

## 🌟 Story Context & Continuity
The protagonist is **Aariv**, a young Indian warrior. 
The Five Astras are:
1. **Dharti** — Earth (Muted Golden-Green energy)
2. **Jal** — Water (Flowing Blue water particles)
3. **Vayu** — Wind (Silver-White wind ribbons)
4. **Agni** — Fire (Orange-Red flames and embers)
5. **Aakash** — Celestial Sky (Violet-Blue cosmic energy)

After the climactic confrontation with Kaaldhar, Aariv returns the Divya Astra to its primordial source. Kaaldhar's shadow is severed, and Aariv willingly sacrifices all his divine Astra powers. He is now an ordinary warrior relying solely on courage, wisdom, observation, and determination.

**Strict Story Continuity**: Completing the 27-piece jigsaw puzzle restores the *ancient memory* of the sacrifice; Aariv does **not** regain his elemental powers. The ancient mechanism unlocks independently, allowing Aariv and his loyal companion Lipika to step into the peaceful recovering world and return home.

---

## 🎮 Game Progression & States
The game features a strict, robust state machine:
1. **MENU**: Cinematic main menu with ancient temple silhouettes, moving dust particles, and celestial glows.
2. **INTRO**: Opening cinematic sequence showing the Five Astras departing from Aariv and returning to the celestial ceiling source.
3. **SANCTUARY**: Real-time 3D exploration of the ancient Indian sanctuary corridor, complete with carved granite pillars, relief walls, floating dust, volumetric godrays, and the ancient pedestal.
4. **PUZZLE**: The canonical **27-Piece Interlocking Jigsaw Puzzle** depicting the sacrifice scene.
5. **PUZZLE_COMPLETE**: Memory restored, celestial victory cue, narrative revelation.
6. **EXIT_SEQUENCE**: The ancient mechanism activates; the heavy stone doors slide open with a low rumble and dust particles.
7. **PEACEFUL_WORLD (Shaant Hota Sansaar)**: Outdoor exploration through recovering mountain passes, flowing streams, and overgrown ancient ruins.
8. **VILLAGE_RETURN (Gaon Wapsi)**: Winding mountain trail leading to Aariv's home village under warm late-afternoon sunlight.
9. **ENDING**: Emotional reunion in the village courtyard with Aariv's Grandmother. Concluding message: *"True power is not what we possess, but the choices we make."*

---

## 🕹️ Controls Guide

| Action | Control (Desktop) | Touchscreen (Mobile / Tablet) |
| :--- | :--- | :--- |
| **Move Aariv** | `W`, `A`, `S`, `D` / Arrow Keys | On-screen navigation / directional tap |
| **Sprint / Run** | `Shift` (Hold) | Automatic when moving continuously |
| **Interact (Tablet / Exit / Dadi)** | `E` Key | Tap the on-screen `[E]` Prompt badge |
| **Orbit Camera** | Right-Click / Left-Click Drag | Touch & Drag on background |
| **Drag Puzzle Pieces** | Click & Drag | Touch & Drag pieces from trays |
| **Pause Menu** | `Escape` Key | On-screen Pause button |

---

## 🧩 The 27-Piece Jigsaw Puzzle Features
- **Authentic 27 Interlocking Pieces**: Sliced from the canonical Astra sacrifice artwork (`piece_01_r1_c1.png` to `piece_27_r3_c9.png`).
- **Balanced Canvas Aspect Ratio**: Built on the native 1376 × 768 coordinate system.
- **Magnetic Snapping**: Bringing a piece near its correct target automatically locks it into place with a stone-click sound and a golden particle spark!
- **Dual Trays**: Scrambled pieces are organized in accessible side trays.
- **Helper Tools**: 
  - `👁 Guide`: Toggles faint reference overlay under the board.
  - `✨ Auto-Snap 1`: Automatically solves one piece if stuck.
  - `↺ Reset`: Re-scrambles unplaced pieces.
  - `Resume Later`: Closes the puzzle modal without losing placement progress.
- **Save System**: Progress and placements are automatically preserved in `localStorage`.

---

## 📁 Project Directory Structure
```
astrokalp/
├── index.html                   # Master game shell & UI overlays
├── style.css                    # Cinematic ancient Indian design system
├── package.json                 # Project configuration
├── README.md                    # Documentation & run guide
├── assets/
│   ├── characters/              # Custom GLB models (aariv.glb, lipika.glb)
│   ├── environments/            # Environmental concept art & backgrounds
│   ├── puzzle/                  # 27 transparent PNG jigsaw pieces
│   │   ├── piece_01_r1_c1.png ... piece_27_r3_c9.png
│   │   ├── astra_release_scene.png
│   │   └── tablet_reference.png
│   ├── audio/                   # Optional audio file drops
│   └── textures/                # Optional custom PBR textures
└── src/
    ├── main.js                  # Entry point & animation loop
    ├── game.js                  # Game State Manager & checkpoints
    ├── player.js                # Aariv & Lipika 3D procedural rigs & physics
    ├── camera.js                # 3rd-person follow & cinematic camera
    ├── interaction.js           # Key input & distance proximity prompts
    ├── puzzle.js                # 27-piece jigsaw puzzle engine
    ├── piecesData.js            # Canonical coordinate manifest & data fallbacks
    ├── environment.js           # 3D Sanctuary, Mountain Valley & Village
    ├── audio.js                 # Web Audio API sound synthesis engine
    └── ui.js                    # HUD, Settings, Subtitles & Modals
```

---

## 🚀 How to Run Locally

### Option A: Local Dev Server (Recommended)
From the project folder or root directory:
```bash
npx -y serve astrokalp
```
or
```bash
npm start
```
Then open `http://localhost:3000` (or the URL displayed) in Chrome, Edge, Safari, or Firefox.

### Option B: Direct Browser Open
Double-click `astrokalp/index.html` or `index.html` to open directly in any modern web browser.
*(All 27 pieces contain embedded fallback data URIs in `src/piecesData.js`, guaranteeing 100% functionality even when opened from local filesystem without a web server).*

---

## 🎨 Asset Replacement & Customization Instructions
1. **Custom 3D Models**:
   - Aariv: Place your custom GLTF/GLB model at `assets/characters/aariv.glb`.
   - Lipika: Place your custom model at `assets/characters/lipika.glb`.
   - If missing, the game automatically uses the built-in procedural rigged 3D models with animated joints!
2. **Custom Puzzle Artwork**:
   - You can replace or supply your artwork at `assets/puzzle/astra_release_scene.png`.
   - The game dynamically reconstructs reference thumbnails from the 27 pieces if no standalone file is present.
3. **Custom Audio**:
   - Place audio files inside `assets/audio/`.
   - The built-in procedural Web Audio API synthesizer generates all ambient drones, footsteps, stone rumbles, clicks, and chimes automatically without external audio files!
