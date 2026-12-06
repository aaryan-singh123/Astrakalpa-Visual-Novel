# The Lost Astras — Chapter 5: The Lost Path of Aakash
### 3D Third-Person Adventure, Platforming & Celestial Puzzle Game
**Engine / Framework:** Three.js (ES Modules), HTML5, CSS3, Web Audio API  
**Developer Role:** Senior 3D Game Developer, Level Designer, Technical Artist & QA Engineer  

---

## 🌌 Overview & World Lore
Aariv has reached an ancient, mysterious temple hidden between towering peaks and the sky: the sacred **Aakash Shakti Peeth**, sanctum of the **Aakash Astra** (Celestial / Space Astra). 

Surrounded by moving cloud oceans, floating stone islands, carved Vedic toranas, and swirling violet-blue celestial wind currents, Aariv must conquer 4 treacherous platforming challenges and solve 4 sacred celestial puzzles across **ONE continuous connected level** to unlock the Grand Temple Sanctum.

> *Story Note: Kaaldhar has not yet appeared in this scene. This chapter focuses strictly on exploration, aerial platforming, and puzzle-solving.*

---

## 🎮 Gameplay Controls

| Action | Control Key | Description |
|---|---|---|
| **Move** | `W`, `A`, `S`, `D` / Arrows | Camera-relative character movement |
| **Sprint** | `Shift` (Hold) | Sprint with forward leaning & cloth physics |
| **Jump** | `Space` | First jump from ground |
| **Double Jump** | `Space` (in air) | Airborne double jump with celestial wind VFX ring |
| **Interact** | `E` | Contextual interaction (Stones, Symbols, Mirrors, Relics, Nodes) |
| **Puzzle Hint** | `H` / HUD Button | 3-step progressive contextual hint for active puzzle |
| **Skip Stage** | `K` / HUD Button | Skip current challenge with confirmation modal |
| **Quest Log** | `P` / HUD Button | Opens 9-Stage Progress Tracker & direct skip controls |
| **Respawn** | `R` | Respawn immediately at active checkpoint |
| **Camera Look** | Mouse / Click Canvas | Orbit camera / Left click to engage Pointer Lock |
| **Pause Menu** | `Esc` | Quality options (High/Med/Low), audio volume, sensitivity |

---

## 🗺️ The Continuous Level: 8 Challenges & Grand Finale

All stages exist physically in **one unified 3D coordinate space**:

1. **Stage 1: The Broken Sky Bridge** ($Z: 0 \to 95$)
   - 4 smoothly moving oscillating stone platforms.
   - 3 crumbling platforms with 3-second countdown, visual cracking shake, and collapse.
   - Rotating mandala platform.
   - Reaching Landing Terrace ($Z \ge 92$) saves Checkpoint 1 and unlocks Stage 2.

2. **Stage 2: The Wind Current Challenge** ($Z: 95 \to 215$)
   - Traversing a massive chasm above the clouds.
   - 3 physical wind current volumes with streaming particle ribbons and guide rings:
     - *Zone 1 (Aakash Updraft):* Upward physical lift ($+Y$).
     - *Zone 2 (Purva Vayu Stream):* Lateral right push ($+X, +Z$) towards mid-island.
     - *Zone 3 (Pashchima Vayu Stream):* Counter lateral push ($-X, +Z$) onto Island 2 cliff.
   - Reaching Cliff ($Z \ge 210, Y \ge 27$) saves Checkpoint 2 and unlocks Stage 3.

3. **Stage 3: The Falling Sky Stones** ($Z: 215 \to 310$)
   - Vertical floating rock climb between ancient ruins ($Y: 30 \to 65$).
   - 8+ stones: rotating megaliths, 3-second collapsing stones, moving ledges, and timed ethereal appearing/fading platforms.
   - Reaching Elevator Sanctuary Terrace ($Z \ge 306, Y \ge 62$) saves Checkpoint 3 and unlocks Stage 4.

4. **Stage 4: The Celestial Elevator** ($Z: 310 \to 395$)
   - 4 colossal inscribed Shakti pillars flanking an ancient elevator shaft.
   - 3 satellite platforms with Glowing Energy Stones:
     - *West Platform:* Agni-Shakti Rune Stone (Gold-Orange)
     - *East Platform:* Jala-Shakti Rune Stone (Cyan)
     - *North Platform:* Vayu-Shakti Rune Stone (Violet)
   - Channeling all 3 stones ignites the elevator crystal core and unlocks the elevator.
   - Player activates and rides elevator upward ($Y: 64.5 \to 124.5$) while dodging horizontal moving stone obstacles!
   - Elevator locks into Upper Temple Courtyard ($Y = 125$) and unlocks Puzzle 1.

5. **Puzzle 1: The Three Celestial Symbols** ($Z \approx 425$)
   - Inscribed stone doorway with 3 bas-relief pedestals: **Sun (Surya)**, **Moon (Chandra)**, and **Star (Tara)**.
   - Vedic Clue Inscription: *"Prakash se aarambh, raat mein vishraam, aur anant aakash mein antim pehchaan."*
   - Sequence: **SUN → MOON → STAR**.
   - Correct order illuminates symbols and opens the ancient sliding stone gateway. Incorrect sequence resets with error feedback.

6. **Puzzle 2: The Balance of the Sky** ($Z \approx 475$)
   - 3 suspended balance scale platforms over a mist abyss and 5 movable relics with assigned weights:
     - Heavy Stone Block (3), Sacred Relic (2), Star Iron Ingot (2), Celestial Crystal (1), Astra Core (1).
   - Press `E` to pick up and place relics. Platforms physically raise/lower based on weight difference.
   - Central balance mechanism activates when each platform equals target weight **3**. Opens Gateway 2.

7. **Puzzle 3: The Reflection of Stars** ($Z \approx 535$)
   - Dark celestial chamber with an energy beam emitter, 3 rotatable ancient prism mirrors, and a final receptor crystal.
   - Press `E` to rotate mirrors in $90^\circ$ increments.
   - True ray-march beam calculation reflects light: **Source → Mirror 1 → Mirror 2 → Mirror 3 → Final Receptor Crystal**.
   - Hitting the crystal lights it up with celestial bloom and opens Gateway 3.

8. **Puzzle 4: The Lost Constellation** ($Z \approx 595$)
   - Circular chamber with 7 star nodes on the floor and an ancient astronomical star map painting on the chamber wall.
   - Channeling dormant star nodes with `E` draws glowing celestial constellation lines.
   - Harmonizing all 7 nodes ignites the central Grand Aakash Crystal and unlocks the Grand Sanctum Entrance.

9. **Stage 9: The Aakash Temple Entrance (Grand Finale)** ($Z \approx 665$)
   - Requires all 8 stages to have `COMPLETED` or `SKIPPED` status.
   - The double golden temple portal grinds open with deep resonance.
   - Cinematic camera sweeps over the temple facade and focuses through the portal.
   - Aariv walks forward to the sacred threshold, beholding the floating, spinning **Aakash Astra** on its divine pedestal in the distance (Aariv does NOT collect it).
   - Hindi narration subtitles appear:
     > *"Ant mein Aariv Aakash Shakti Peeth tak pahunch gaya tha. Lekin use abhi nahi pata tha ki is mandir ki raksha karne wala sabse bada khatra pehle hi wahan pahunch chuka tha."*
   - Chapter 5 Scene Completed screen with options to Replay or Free Roam & Explore.

---

## ⚡ Add-On 3: Level Design, Jump Kinematics, Water Pool & Physics Overhaul

### 1. Kinematically Balanced Floating Stones
- **Aariv Physics Constants:** Jump impulse $v_0 = 12.0\text{ m/s}$, gravity $g = -26.0\text{ m/s}^2$, max jump height $h = \frac{v_0^2}{2|g|} = 2.77\text{ m}$, airtime on flat plane $T = 0.923\text{ s}$, horizontal jump reach $5.0\text{--}7.5\text{ m}$.
- **Stage 1 (The Broken Sky Bridge, $Z: 13 \to 96$):**
  - Platforms spaced at clear air gaps $\le 4.0\text{m}$ at constant elevation $Y = 10.0$.
  - 4 oscillating moving platforms, 3 collapsing platforms (3s delay), 1 rotating mandala platform.
  - Eliminates the previous $20\text{m}$ void gap at the bridge exit; Moving Platform 4 directly adjoins the landing island edge ($Z = 87$).
  - Every single mandatory platform is reachable using a standard normal jump without sprint.
- **Stage 2 (The Wind Current Challenge, $Z: 96 \to 215$):**
  - Added 6 intermediate floating stepping stones ($Z = 112, 126, 140, 170, 185, 200$) with gold mandala inlays.
  - Eliminates the long $60\text{m}$ chasm gaps and provides safe aerial footholds across the cloud ocean.
  - Wind forces balanced to assist natural glide ($+24.0 / +14.0$ upward lift, $+8.0 / +16.0$ forward thrust, controlled lateral guides).
  - Falling glide-cushion prevents abyss plunges while preserving full directional air control and jumping inside wind streams.
- **Stage 3 (The Falling Sky Stones, $Z: 241 \to 310, Y: 29.2 \to 63.0$):**
  - Replaced steep $+4\text{m}$ to $+8\text{m}$ gaps with 13 continuous ascending stones.
  - Vertical rise per step strictly $\le 2.4\text{m}$ (well below Aariv's $2.77\text{m}$ normal jump apex).
  - Added a wide Safe Resting Terrace Sanctuary halfway up at $(0, 42.8, 272)$.
  - Features 3 falling platforms, 3 rotating mandala megaliths, 2 moving platforms (horizontal and vertical), and 2 timed ethereal platforms (4.5s cycle).

### 2. Sacred Water Pool Sanctuary ("Amrita Pushkarini", $Z: 216 \to 242$)
- Located on the Stage 2 Destination Island before the Stage 3 rock climb.
- Translucent shimmering cyan water surface with flanking carved stone ghat terraces and Vedic lamp pillars.
- 5 lotus-carved stepping stones spaced comfortably across the pool (clear gap $< 1.5\text{m}$).
- Multi-point water contact probe detects surface penetration ($Y \le 27.4, Z \in [218, 242]$).
- Triggers immediate, penalty-free water recovery back to the dry pool deck terrace at $(0, 29.5, 216.5)$ with sound and jump state reset.

### 3. Root-Cause Jump Fix & Input Buffering
- **5-Point Capsule Probe:** Raycasts down from center $(0, 0.8, 0)$ plus 4 perimeter points $(\pm 0.24, 0.8, 0)$ and $(0, 0.8, \pm 0.24)$, preventing false airborne drop-offs when standing on platform edges.
- **Coyote Time ($140\text{ms}$):** Allows executing a normal grounded jump up to $140\text{ms}$ after stepping off any platform ledge.
- **Jump Input Buffering ($180\text{ms}$):** Buffers Space-bar presses up to $180\text{ms}$ before touchdown, automatically firing the jump upon contact.
- **Discrete Key Handling:** `pressJump()` and `releaseJump()` with `canBufferJump` flag prevent infinite or unintended jumps from held Space input.
- **Reliable Jump Counter Reset:** Jump counter strictly resets to `0` upon grounded landing, checkpoint reload, water recovery, pause, and restart.

### 4. Level Skip System
- Dedicated **Skip Stage** button on the HUD (`K` key) and individual **Skip** buttons in the Quest Log panel for all 8 stages.
- Shows a confirmation modal before skipping.
- On confirmation:
  - Sets stage status to `SKIPPED`.
  - Safely teleports Aariv to the destination checkpoint.
  - Automatically resolves puzzle states, ascents, and door openings to guarantee **zero soft-locks**.
  - Skipped stages count toward final temple gate progression.

### 5. Contextual 3-Step Hint System
- Dedicated **Hint** button on the HUD (`H` key) when playing or near any of the 4 puzzles.
- Progressive 3-step hierarchy:
  - **Hint 1:** Subtle atmospheric clue pointing the player in the right direction.
  - **Hint 2:** Approach and mechanics explanation.
  - **Hint 3:** Exact step-by-step solution.
- Never alters puzzle state or auto-solves. Allows switching between tabs or cycling with `H`.

### 6. Double Jump Mechanic
- First `Space` press performs a grounded jump.
- Second `Space` press while airborne executes an acrobatic double jump with upward velocity boost.
- Spawns a glowing cyan celestial wind vortex ring at Aariv's feet.
- Allows exactly 2 jumps per airtime; resets counter immediately upon touching ground.
- HUD indicator displays available jump charges in real time (`[● ●]` -> `[○ ●]` -> `[○ ○]`).

---

## 🚀 How to Run the Game Locally

Because the game uses vanilla JavaScript ES Modules (`import`/`export`), modern browsers require it to be served via HTTP(S) rather than opened directly as a `file://` URL.

### Recommended (Using Python):
1. Open PowerShell / Command Prompt in `d:\chp5`.
2. Run:
   ```bash
   python server.py
   ```
   *(Or `python -m http.server 8000`)*
3. Open your browser and navigate to:
   ```
   http://127.0.0.1:8000/index.html
   ```

### Running the QA Test Suite:
Navigate to:
```
http://127.0.0.1:8000/test_runner.html
```
All 79 automated unit & integration tests will execute and report live results.

---

## 🧪 QA & Verification Summary
- **Total Test Cases:** 79
- **Passed:** 79 / 79 (100% Pass Rate)
- **Verified Capabilities:**
  - 20 consecutive normal jumps with 100% input registration.
  - 20 consecutive double jumps with 100% input registration and VFX rings.
  - Coyote time mid-air leap execution ($140\text{ms}$ window).
  - Jump input buffering auto-trigger on touchdown ($180\text{ms}$ window).
  - Jumping from moving platforms and lateral platform motion parenting.
  - Water surface contact detection and safe dry-deck recovery.
  - Stage 1 platform reachability ($\le 4.5\text{m}$ clear air gap, all normal-jump reachable).
  - Stage 3 vertical step rise ($\le 2.4\text{m}$, below $2.77\text{m}$ normal jump apex).
  - 3 physical wind current forces (updraft, lateral right, counter left).
  - Energy stones activation and elevator ascent lock validation.
  - 3-step hint system accuracy for Puzzles 1, 2, 3, and 4.
  - Normal puzzle validation logic (Sun-Moon-Star order, weight balance 3/3/3, ray-marched mirror reflections, 7-star constellation).
  - Complete Level Skip System (Stage 1 to 8 safe teleportation, door opening, and soft-lock prevention).
  - Final temple gate requirement: opens only when all 8 stages are `COMPLETED` or `SKIPPED`.
  - Final cinematic camera interpolation, Hindi narration, and completion screen.

