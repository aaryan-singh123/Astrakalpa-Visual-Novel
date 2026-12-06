# ASTRAKALP — The Unveiled Celestial Paheli
## Riddle Answer Submission Page

An ancient Indian mythological puzzle game riddle submission page crafted with cinematic dark navy-blue aesthetics, ancient Vedic temple architecture, glowing icy-cyan borders, atmospheric floating particles, and vanilla JavaScript answer validation.

---

### 🏛️ Visual & Atmospheric Architecture

1. **Atmosphere**: Deep abyssal navy-blue (`#030712`, `#061128`) layered with ambient star nebulae and volumetric god rays sweeping through the celestial temple ceiling.
2. **Temple Columns**: Monolithic stone pillars flanking the sanctum with ancient Vedic sacred glyphs (`ॐ`, `⚡`, `☸`, `✦`) with pulsing cyan illumination.
3. **Luminescent Frame**: Cyan and icy-blue glowing borders (`#00f0ff`, `#67e8f9`) with ancient architectural corner brackets and celestial crest.
4. **Cinematic Canvas Systems**:
   - **Dual-layer ambient particle engine**: Continuous slow-drifting celestial embers and stardust motes rising toward the heavens.
   - **Golden & Cyan celebration explosion**: Spawns radiant 4-point solar stars and astral cyan embers upon deciphering the sacred riddle.
5. **Harmonic Web Audio Synth**:
   - Zero external audio files or dependencies.
   - Harmonic major chord resonance on success (`C5-G5-C6-E6`).
   - Ancient low stone resonance on error.
   - Soft runic typing resonance.
   - Built-in sound toggle button in the top bar.

---

### 📜 Decoded Riddle & Answer Validation

- **Decoded Paheli**:
  > *"IF ASTRAS ARE FORCED TOGETHER, THEIR ENERGIES MAY CLASH WITH ONE ANOTHER."*

- **Correct Answer**:
  > `IF ASTRAS ARE FORCED TOGETHER THEIR ENERGIES MAY CLASH WITH ONE ANOTHER`

- **Validation Rules**:
  - Case-insensitive (accepts uppercase, lowercase, mixed case).
  - Punctuation-agnostic (commas, periods, quotes, exclamation marks, hyphens are automatically stripped).
  - Whitespace-tolerant (multiple spaces, leading/trailing spaces are normalized).

#### **Behavioral Feedback States**:
- **On Success**:
  - Displays: **"ANCIENT WISDOM RESTORED!"**
  - Displays: *"You have successfully decoded the celestial message."*
  - Frame illuminates in divine golden aura (`#ffd700`).
  - Triggers golden and cyan starburst particles.
  - Reveals and scrolls to the **CONTINUE YOUR DESTINY →** button.
  - Dispatches `astrakalp:riddleSolved` and updates local progression.

- **On Failure**:
  - Displays: **"THE MESSAGE REMAINS HIDDEN."**
  - Displays: *"The decoded message is incomplete. Try again."*
  - Illuminates with a mystical crimson glow and gentle stone tremor animation.
  - Keeps player on the same page with auto-refocus.

---

### 🎮 Integration with Existing ASTRAKALP Game

This page is designed to drop right into any existing game architecture:

#### 1. Custom DOM Events
```javascript
// Listen for successful riddle resolution
window.addEventListener('astrakalp:riddleSolved', (e) => {
  console.log('Riddle decoded:', e.detail);
});

// Listen for Chapter Progression
window.addEventListener('astrakalp:nextChapter', (e) => {
  console.log('Advancing to Chapter:', e.detail.chapter);
  // Navigate to your Chapter IV scene
});

// Listen for Back to Game
window.addEventListener('astrakalp:backToGame', () => {
  console.log('Returning to previous game state');
});
```

#### 2. Global Bridge Callback Interface (Optional)
If your game uses an object bridge:
```javascript
window.AstrakalpGame = {
  onBackToGame: function() {
    // Return to previous puzzle/temple view
  },
  onNextChapter: function(chapterNumber) {
    // Load next chapter
  }
};
```

---

### 🚀 How to Run & Preview

Open `index.html` directly in any web browser (Safari, Chrome, Edge, Firefox), or serve using any local static server:

```bash
# Example using Python 3
cd /Users/omkar/.gemini/antigravity/scratch/astrakalp
python3 -m http.server 8080
```
Then visit: `http://localhost:8080`

