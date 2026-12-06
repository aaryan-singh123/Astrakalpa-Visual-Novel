/* ==========================================================================
   ASTROKALP: Astra Pair Match - Game Logic
   Mythological Memory Matching Game
   Vanilla JavaScript (No libraries, no frameworks)
   ========================================================================== */

/**
 * --------------------------------------------------------------------------
 * 1. SANCTUM STATUS MESSAGES (No Game 3 spoilers)
 * --------------------------------------------------------------------------
 */
const SEAL_MESSAGE = "Reunite all 72 Astra pairs to unseal the Sanctuary.";
const WIN_COMPLETION_MESSAGE = "All 72 pairs have been reunited! Proceed to decode the Guardian's final inscription.";
const SKIP_COMPLETION_MESSAGE = "You skipped the pair-matching trial. Proceed to the Guardian's final inscription.";

/**
 * --------------------------------------------------------------------------
 * 2. SYMBOLS CONSTANT (Exactly 72 Unique Story-Linked Entries)
 * --------------------------------------------------------------------------
 * Astras (6), Prologue (14), Characters & World (14), War & Journey (14),
 * Nature & Sky (24) = 72 unique items.
 *
 * To swap icons with custom images later:
 * Replace any emoji string with a relative path or URL (e.g. 'images/dharti.png').
 * The renderTileIcon() function automatically detects image extensions/URLs.
 */
const SYMBOLS = [
  // Astras (6)
  { icon: "🌍", name: "Dharti Astra" },
  { icon: "💧", name: "Jal Astra" },
  { icon: "🌀", name: "Vayu Astra" },
  { icon: "🔥", name: "Agni Astra" },
  { icon: "🎆", name: "Aakash Astra" },
  { icon: "✨", name: "Divya Astra" },

  // Prologue (14)
  { icon: "🔱", name: "Trishul" },
  { icon: "🪷", name: "Mata Sati" },
  { icon: "🛕", name: "Shakti Peeth" },
  { icon: "🏵️", name: "Padma Mandala" },
  { icon: "🔆", name: "Sudarshan Chakra" },
  { icon: "🐍", name: "Naag" },
  { icon: "🌙", name: "Chandra" },
  { icon: "🪔", name: "Diya" },
  { icon: "🔔", name: "Ghanta" },
  { icon: "🥁", name: "Damaru" },
  { icon: "📿", name: "Mala" },
  { icon: "🦚", name: "Mor Pankh" },
  { icon: "🐚", name: "Shankh" },
  { icon: "🏺", name: "Kalash" },

  // Characters and world (14)
  { icon: "🧑", name: "Aariv" },
  { icon: "👵", name: "Daadi" },
  { icon: "👧", name: "Saathi" },
  { icon: "👹", name: "Kaaldhar" },
  { icon: "🏘️", name: "Gaon" },
  { icon: "✋", name: "Haath ke Nishaan" },
  { icon: "🗿", name: "Pathar Sainik" },
  { icon: "🪙", name: "Swarna Mudra" },
  { icon: "👑", name: "Satta" },
  { icon: "🔒", name: "Bandhan" },
  { icon: "👁️", name: "Drishti" },
  { icon: "🕯️", name: "Guardian ki Yaad" },
  { icon: "🧿", name: "Raksha" },
  { icon: "🦜", name: "Garud" },

  // War and journey (14)
  { icon: "🚩", name: "Yuddh" },
  { icon: "🛡️", name: "Kavach" },
  { icon: "🗡️", name: "Talwar" },
  { icon: "🏹", name: "Dhanush" },
  { icon: "📜", name: "Praacheen Lipi" },
  { icon: "🗺️", name: "Safar" },
  { icon: "🧭", name: "Disha" },
  { icon: "🔮", name: "Divya Darshan" },
  { icon: "💎", name: "Astra Ratn" },
  { icon: "🚪", name: "Darwaza" },
  { icon: "🔑", name: "Chaabi" },
  { icon: "⏳", name: "Samay" },
  { icon: "🏛️", name: "Praacheen Mandir" },
  { icon: "⛵", name: "Naukayan" },

  // Nature and sky (24)
  { icon: "🌻", name: "Surya Pushpa" },
  { icon: "🏔️", name: "Oonche Pahaad" },
  { icon: "💥", name: "Bhookamp" },
  { icon: "🌳", name: "Jungle" },
  { icon: "🏞️", name: "Nadi" },
  { icon: "🌊", name: "Samundar" },
  { icon: "💨", name: "Hawa" },
  { icon: "⚡", name: "Urja" },
  { icon: "🏮", name: "Jyoti Deep" },
  { icon: "🌟", name: "Tara" },
  { icon: "🌅", name: "Suryoday" },
  { icon: "🌕", name: "Purnima" },
  { icon: "🏝️", name: "Dweep" },
  { icon: "🧱", name: "Toota Stambh" },
  { icon: "🍃", name: "Patta" },
  { icon: "🌱", name: "Ankur" },
  { icon: "🌾", name: "Kheti" },
  { icon: "🦋", name: "Prana" },
  { icon: "🌈", name: "Indradhanush" },
  { icon: "🪐", name: "Grah" },
  { icon: "🌺", name: "Pushpa" },
  { icon: "🌸", name: "Vasant" },
  { icon: "🐝", name: "Madhumakkhi" },
  { icon: "🦢", name: "Shwet Pankh" }
];

// Startup assertion check: ensure exactly 72 unique entries
(function assertSymbols() {
  if (SYMBOLS.length !== 72) {
    console.error(`[ASTROKALP ASSERTION ERROR]: SYMBOLS length is ${SYMBOLS.length}, expected exactly 72.`);
  }
  const uniqueIcons = new Set(SYMBOLS.map((s) => s.icon));
  if (uniqueIcons.size !== 72) {
    console.error(`[ASTROKALP ASSERTION ERROR]: Duplicate icons found! Unique count is ${uniqueIcons.size}, expected 72.`);
  }
})();

// Total pairs in the game
const TOTAL_PAIRS = SYMBOLS.length; // 72

// Durations in milliseconds
const LEVEL_DURATION_MS = 25 * 60 * 1000; // 25 Minutes
const SKIP_DURATION_MS = 30 * 60 * 1000;  // 30 Minutes

/**
 * --------------------------------------------------------------------------
 * 3. STATE VARIABLES (Strictly as required)
 * --------------------------------------------------------------------------
 */
let firstTile = null;         // First flipped tile element in a turn
let secondTile = null;        // Second flipped tile element in a turn
let lockBoard = false;        // Locks clicks during matching checks/animations
let matchedPairs = 0;         // Number of matched pairs discovered
let moves = 0;                // Moves counter (1 move = 2 tiles flipped)
let levelEndTime = 0;         // Timestamp (Date.now()) when Level Timer expires (25m)
let skipUnlockTime = 0;       // Timestamp (Date.now()) when Skip unlocks (30m)

// Supporting runtime states
let timerIntervalId = null;   // Active tick interval ID
let gameStartTime = 0;        // Timestamp when player clicked Start Game
let captionTimeoutId = null;  // Timeout reference for hiding match caption
let matchTimeoutId = null;    // Timeout reference for match/unflip evaluation
let completionTriggered = false; // Ensures completion event executes only once
let isLevelTimingOut = false; // Prevents re-triggering timeoutAlert while alert is active
let lastLevelFormatted = "";  // Cached string to avoid layout thrashing in tick()
let lastSkipFormatted = "";   // Cached string to avoid layout thrashing in tick()

/**
 * --------------------------------------------------------------------------
 * 4. DOM REFERENCES
 * --------------------------------------------------------------------------
 */
const screenRules = document.getElementById("screenRules");
const screenGame = document.getElementById("screenGame");
const screenEnd = document.getElementById("screenEnd");

const startGameBtn = document.getElementById("startGameBtn");
const restartBoardBtn = document.getElementById("restartBoardBtn");
const skipBtn = document.getElementById("skipBtn");
const skipBtnText = document.getElementById("skipBtnText");
const playAgainBtn = document.getElementById("playAgainBtn");
const nextChapterBtn = document.getElementById("nextChapterBtn");

const movesDisplay = document.getElementById("movesDisplay");
const pairsDisplay = document.getElementById("pairsDisplay");
const levelTimerDisplay = document.getElementById("levelTimerDisplay");

const matchCaption = document.getElementById("matchCaption");
const captionText = document.getElementById("captionText");

const riddleLayer = document.getElementById("riddleLayer");
const riddleTextDisplay = document.getElementById("riddleTextDisplay");

const boardGrid = document.getElementById("boardGrid");

const timeoutAlert = document.getElementById("timeoutAlert");
const skipConfirmModal = document.getElementById("skipConfirmModal");
const confirmSkipBtn = document.getElementById("confirmSkipBtn");
const cancelSkipBtn = document.getElementById("cancelSkipBtn");

const endBadgeIcon = document.getElementById("endBadgeIcon");
const endTitle = document.getElementById("endTitle");
const endSubtitle = document.getElementById("endSubtitle");
const endMoves = document.getElementById("endMoves");
const endTime = document.getElementById("endTime");
const endPairs = document.getElementById("endPairs");
const endMessageHeader = document.getElementById("endMessageHeader");
const endRiddleCompletionMsg = document.getElementById("endRiddleCompletionMsg");

/**
 * --------------------------------------------------------------------------
 * 5. HELPER FUNCTIONS
 * --------------------------------------------------------------------------
 */

/**
 * Formats milliseconds into MM:SS format.
 * @param {number} ms - Milliseconds
 * @returns {string} Formatted MM:SS string
 */
function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/**
 * Renders tile icon content (supports emojis or image paths).
 * @param {string} icon - Emoji string or image path
 * @returns {string} HTML markup
 */
function renderTileIcon(icon) {
  const isImage = typeof icon === "string" && (
    icon.startsWith("http://") ||
    icon.startsWith("https://") ||
    icon.startsWith("data:image/") ||
    icon.match(/\.(png|jpg|jpeg|svg|webp|gif)$/i)
  );

  if (isImage) {
    return `<img src="${icon}" alt="Symbol" class="tile-img" draggable="false" />`;
  }
  return `<span class="tile-icon">${icon}</span>`;
}

/**
 * --------------------------------------------------------------------------
 * 6. REQUIRED FUNCTIONS IMPLEMENTATION
 * --------------------------------------------------------------------------
 */

/**
 * 1. showScreen()
 * Displays only one screen at a time among Rules, Game, and End screen.
 * @param {string} screenId - ID of screen to activate ('screenRules', 'screenGame', 'screenEnd')
 */
function showScreen(screenId) {
  const screens = [screenRules, screenGame, screenEnd];
  screens.forEach((screen) => {
    if (screen.id === screenId) {
      screen.classList.add("active");
    } else {
      screen.classList.remove("active");
    }
  });
}

/**
 * 2. startGame()
 * Initiates the game session when player presses "Start Game" on Rules screen.
 * Starts Level Timer (25m) and Skip Timer (30m).
 */
function startGame() {
  gameStartTime = Date.now();
  completionTriggered = false;
  isLevelTimingOut = false;

  // Reset turn state and counters for a fresh game
  matchedPairs = 0;
  moves = 0;
  firstTile = null;
  secondTile = null;
  lockBoard = false;

  // Start both timers
  startLevelTimer();
  startSkipTimer();

  // Run tick immediately so displays and skip button status update instantly
  tick();

  // Begin continuous tick interval
  if (timerIntervalId) clearInterval(timerIntervalId);
  timerIntervalId = setInterval(tick, 500);

  // Initialize and populate board
  initBoard();

  // Switch to Game screen
  showScreen("screenGame");
}

/**
 * 3. initBoard()
 * Creates the 144-tile deck (72 pairs), shuffles it with Fisher-Yates,
 * builds the DOM tiles, and initializes the blurred riddle layer.
 */
function initBoard() {
  // Clear any existing tiles and active timeouts
  if (matchTimeoutId) {
    clearTimeout(matchTimeoutId);
    matchTimeoutId = null;
  }
  boardGrid.innerHTML = "";

  // Reset turn state
  firstTile = null;
  secondTile = null;
  lockBoard = false;

  // Setup seal text in background layer (blurred during game)
  if (riddleLayer) riddleLayer.classList.add("blurred");
  if (riddleTextDisplay) riddleTextDisplay.textContent = SEAL_MESSAGE;

  // Duplicate SYMBOLS to create 144 items (72 identical pairs)
  const deck = [...SYMBOLS, ...SYMBOLS];

  // Shuffle using Fisher-Yates
  shuffle(deck);

  // Construct DOM elements for all 144 tiles using DocumentFragment for high performance
  const fragment = document.createDocumentFragment();

  deck.forEach((item, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile";
    tile.dataset.icon = item.icon;
    tile.dataset.name = item.name;
    tile.dataset.index = index;
    tile.setAttribute("aria-label", "Tile face-down");

    // Lightweight static Celestial Astral Sigil for smooth 144-tile rendering
    tile.innerHTML = `
      <div class="tile-inner">
        <div class="tile-face tile-back" aria-hidden="false">
          <svg class="tile-leaf-vein tile-celestial-rune" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20,4 L35,20 L20,36 L5,20 Z" stroke="rgba(200, 217, 234, 0.45)" stroke-width="1"/>
            <path d="M20,9 L30,20 L20,31 L10,20 Z" stroke="rgba(121, 223, 255, 0.72)" stroke-width="1.1" fill="rgba(7, 20, 38, 0.4)"/>
            <polygon points="20,14 25,20 20,26 15,20" fill="rgba(66, 207, 255, 0.35)" stroke="rgba(121, 223, 255, 0.85)" stroke-width="1"/>
            <polygon points="20,17 22.5,20 20,23 17.5,20" fill="#F2FAFF"/>
          </svg>
        </div>
        <div class="tile-face tile-front" aria-hidden="true">
          ${renderTileIcon(item.icon)}
        </div>
      </div>
    `;

    fragment.appendChild(tile);
  });

  boardGrid.appendChild(fragment);

  // Update top bar stats
  updateStats();
}

/**
 * 4. shuffle()
 * Shuffles array in-place using Fisher-Yates algorithm.
 * @param {Array} array
 * @returns {Array} Shuffled array
 */
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * 5. handleTileClick()
 * Manages player tile taps, enforces game rules, and coordinates 2-tile turns.
 * @param {HTMLElement} tile
 */
function handleTileClick(tile) {
  // Edge Case 1: Board is currently locked while verifying previous pair
  if (lockBoard) return;

  // Edge Case 2: Clicked an already face-up tile
  if (tile.classList.contains("is-flipped")) return;

  // Edge Case 3: Clicked an already matched/removed tile
  if (tile.classList.contains("is-matched")) return;

  // Edge Case 4: Clicked the exact same tile twice
  if (tile === firstTile) return;

  // Flip the clicked tile face-up immediately
  tile.classList.add("is-flipped");
  tile.setAttribute("aria-label", `Tile: ${tile.dataset.name}`);

  // If first tile in turn
  if (!firstTile) {
    firstTile = tile;
    return;
  }

  // Second tile in turn
  secondTile = tile;

  // 1 move = 2 tiles flipped
  moves++;
  updateStats();

  // Check if they match
  checkMatch();
}

/**
 * 6. checkMatch()
 * Evaluates whether the two flipped tiles match.
 * Locks the board during evaluation to prevent animation conflicts.
 */
function checkMatch() {
  // Lock board to prevent rapid clicks during turn resolution
  lockBoard = true;

  const tileA = firstTile;
  const tileB = secondTile;
  const isMatch = tileA.dataset.icon === tileB.dataset.icon;

  if (isMatch) {
    // MATCH: increment counter, show story name caption, let Card 2 finish flipping, then vanish both together
    matchedPairs++;
    updateStats();

    // Show brief story name caption (e.g. "Dharti Astra")
    showCaption(tileA.dataset.name);

    // Wait 400ms so Card 2 finishes its 280ms flip and player sees both matched tiles
    matchTimeoutId = setTimeout(() => {
      removeTiles(tileA, tileB);

      // Wait 360ms for both matched tiles to finish their vanish animation together
      matchTimeoutId = setTimeout(() => {
        if (tileA) tileA.classList.add("is-vanished");
        if (tileB) tileB.classList.add("is-vanished");
        firstTile = null;
        secondTile = null;
        lockBoard = false;
        matchTimeoutId = null;

        // Check victory condition
        if (matchedPairs >= TOTAL_PAIRS && !completionTriggered) {
          endGame();
        }
      }, 360);
    }, 400);
  } else {
    // NO MATCH: wait 750ms (280ms flip + clear view), then flip both cards back together
    matchTimeoutId = setTimeout(() => {
      if (tileA) {
        tileA.classList.remove("is-flipped");
        tileA.setAttribute("aria-label", "Tile face-down");
      }
      if (tileB) {
        tileB.classList.remove("is-flipped");
        tileB.setAttribute("aria-label", "Tile face-down");
      }

      // Wait 280ms for simultaneous flip-back transition before unlocking
      matchTimeoutId = setTimeout(() => {
        firstTile = null;
        secondTile = null;
        lockBoard = false;
        matchTimeoutId = null;
      }, 280);
    }, 750);
  }
}

/**
 * 7. removeTiles()
 * Removes matched tiles with pop/fade animation and disables interactivity.
 * @param {HTMLElement} tileA
 * @param {HTMLElement} tileB
 */
function removeTiles(tileA, tileB) {
  [tileA, tileB].forEach((tile) => {
    tile.classList.add("is-matched");
    tile.disabled = true;
    tile.setAttribute("aria-hidden", "true");
    tile.setAttribute("tabindex", "-1");
  });
}

/**
 * 8. showCaption()
 * Briefly displays the story name of the matched symbol (e.g. "Dharti Astra").
 * @param {string} name
 */
function showCaption(name) {
  captionText.textContent = name;
  matchCaption.classList.add("show");

  if (captionTimeoutId) clearTimeout(captionTimeoutId);
  captionTimeoutId = setTimeout(() => {
    matchCaption.classList.remove("show");
  }, 1400);
}

/**
 * 9. updateStats()
 * Refreshes top bar stats (Moves and Pairs Found).
 */
function updateStats() {
  movesDisplay.textContent = moves;
  pairsDisplay.textContent = `${matchedPairs}/${TOTAL_PAIRS}`;
}

/**
 * 10. startLevelTimer()
 * Sets the 25-minute Level Timer expiration timestamp using Date.now().
 */
function startLevelTimer() {
  levelEndTime = Date.now() + LEVEL_DURATION_MS;
}

/**
 * 11. startSkipTimer()
 * Sets the 30-minute Skip Timer unlock timestamp using Date.now().
 * Must NOT reset when Level Timer restarts the game or Restart button is clicked.
 */
function startSkipTimer() {
  skipUnlockTime = Date.now() + SKIP_DURATION_MS;
}

/**
 * 12. tick()
 * Continuous timer tick using Date.now() to ensure accuracy even in background tabs.
 * Manages 25-minute countdown and 30-minute Skip unlock.
 */
function tick() {
  const now = Date.now();

  // TIMER A: Level Timer (25:00 countdown)
  const levelRemainingMs = Math.max(0, levelEndTime - now);
  const formattedLevel = formatTime(levelRemainingMs);
  if (formattedLevel !== lastLevelFormatted) {
    levelTimerDisplay.textContent = formattedLevel;
    lastLevelFormatted = formattedLevel;
  }

  // If level time has expired before completing all pairs
  if (levelRemainingMs <= 0 && matchedPairs < TOTAL_PAIRS && !isLevelTimingOut) {
    isLevelTimingOut = true;
    // Show timeout alert and restart board
    timeoutAlert.classList.remove("hidden");
    setTimeout(() => {
      timeoutAlert.classList.add("hidden");
      isLevelTimingOut = false;
      restartBoard();
    }, 2200);
    return;
  }

  // TIMER B: Skip Timer (30:00 countdown)
  if (typeof window.hasAlreadySkipped === "function" && window.hasAlreadySkipped()) {
    if (!skipBtn.disabled) skipBtn.disabled = true;
    return;
  }
  const skipRemainingMs = Math.max(0, skipUnlockTime - now);
  if (skipRemainingMs > 0) {
    const formattedSkip = `Skip (unlocks in ${formatTime(skipRemainingMs)})`;
    if (!skipBtn.disabled) skipBtn.disabled = true;
    if (formattedSkip !== lastSkipFormatted) {
      skipBtnText.textContent = formattedSkip;
      lastSkipFormatted = formattedSkip;
    }
  } else {
    if (skipBtn.disabled) skipBtn.disabled = false;
    if (skipBtnText.textContent !== "Skip") {
      skipBtnText.textContent = "Skip";
      lastSkipFormatted = "Skip";
    }
  }
}

/**
 * 13. restartBoard()
 * Reshuffles and restarts the board:
 * matchedPairs = 0, moves = 0, and starts a fresh 25:00 Level Timer.
 * NOTE: Does NOT reset Skip Timer (Timer B continues uninterrupted).
 */
function restartBoard() {
  if (matchTimeoutId) {
    clearTimeout(matchTimeoutId);
    matchTimeoutId = null;
  }

  matchedPairs = 0;
  moves = 0;
  firstTile = null;
  secondTile = null;
  lockBoard = false;
  completionTriggered = false;
  isLevelTimingOut = false;

  // New 25:00 level timer
  startLevelTimer();

  // Refresh UI & recreate board
  updateStats();
  initBoard();
}

/**
 * 14. endGame()
 * Concludes the game when all 72 pairs are matched.
 * Stops timers, animates riddle blur to 0, and displays the End screen.
 */
function endGame() {
  // Ensure completion event executes only once
  if (completionTriggered) return;
  completionTriggered = true;

  if (matchTimeoutId) {
    clearTimeout(matchTimeoutId);
    matchTimeoutId = null;
  }

  // Stop timer loop
  if (timerIntervalId) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }

  // Calculate total time taken
  const totalElapsedMs = Math.max(0, Date.now() - gameStartTime);

  if (typeof window.markGameCompleted === "function") {
    window.markGameCompleted("chp5-g2");
  }

  // Smoothly reveal the seal behind the grid
  revealRiddle();

  // Wait for the dissolve animation before showing Winner Popup
  setTimeout(() => {
    endBadgeIcon.textContent = "🏆";
    endTitle.textContent = "YOU WIN!";
    endSubtitle.textContent = "Aariv has reunited all 72 celestial relic pairs and unlocked the Sanctum.";
    endMoves.textContent = moves;
    endTime.textContent = formatTime(totalElapsedMs);
    endPairs.textContent = `${matchedPairs}/${TOTAL_PAIRS}`;

    if (endMessageHeader) {
      endMessageHeader.textContent = "Sanctum Unsealed";
    }
    if (endRiddleCompletionMsg) {
      endRiddleCompletionMsg.textContent = WIN_COMPLETION_MESSAGE;
    }

    showScreen("screenEnd");
  }, 750);
}

/**
 * 15. revealRiddle()
 * Animates the CSS blur on the riddle layer from 20px to 0px.
 */
function revealRiddle() {
  riddleLayer.classList.remove("blurred");
}

/**
 * 16. onGameSkipped()
 * Triggered when Skip button is clicked and confirmed by the player.
 * Stops both timers, clearly reveals the riddle, and shows "Game Skipped".
 * Kept modular for connecting to the next story chapter.
 */
function onGameSkipped() {
  if (typeof window.hasAlreadySkipped === "function" && window.hasAlreadySkipped()) return;
  if (typeof window.markGameSkipped === "function") {
    window.markGameSkipped("chp5-g2");
  }
  completionTriggered = true;
  lockBoard = false;
  isLevelTimingOut = false;

  if (matchTimeoutId) {
    clearTimeout(matchTimeoutId);
    matchTimeoutId = null;
  }

  // Stop timers
  if (timerIntervalId) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }

  const totalElapsedMs = Math.max(0, Date.now() - gameStartTime);

  // Clearly reveal the riddle
  revealRiddle();

  // Populate Skip Popup
  endBadgeIcon.textContent = "⏭️";
  endTitle.textContent = "YOU SKIPPED";
  endSubtitle.textContent = "You chose to skip the pair-matching trial to continue the journey.";
  endMoves.textContent = moves;
  endTime.textContent = formatTime(totalElapsedMs);
  endPairs.textContent = `${matchedPairs}/${TOTAL_PAIRS}`;

  if (endMessageHeader) {
    endMessageHeader.textContent = "Trial Bypassed";
  }
  if (endRiddleCompletionMsg) {
    endRiddleCompletionMsg.textContent = SKIP_COMPLETION_MESSAGE;
  }

  // Switch to End popup
  showScreen("screenEnd");
}

/**
 * --------------------------------------------------------------------------
 * 7. EVENT LISTENERS INITIALIZATION
 * --------------------------------------------------------------------------
 */
function initEvents() {
  // Screen 1: Start Game button
  startGameBtn.addEventListener("click", startGame);

  // Screen 2: Board Grid delegation (single listener for all 144 tiles)
  boardGrid.addEventListener("click", (e) => {
    const tile = e.target.closest(".tile");
    if (!tile || !boardGrid.contains(tile)) return;
    handleTileClick(tile);
  });

  // Screen 2: Restart Board button
  restartBoardBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to reshuffle the board and restart the level timer?")) {
      restartBoard();
    }
  });

  // Screen 2: Skip button & Confirmation modal
  skipBtn.addEventListener("click", () => {
    if (typeof window.hasAlreadySkipped === "function" && window.hasAlreadySkipped()) return;
    if (!skipBtn.disabled) {
      skipConfirmModal.classList.remove("hidden");
    }
  });

  confirmSkipBtn.addEventListener("click", () => {
    skipConfirmModal.classList.add("hidden");
    onGameSkipped();
  });

  cancelSkipBtn.addEventListener("click", () => {
    skipConfirmModal.classList.add("hidden");
  });

  // Screen 3: Play Again button
  playAgainBtn.addEventListener("click", () => {
    showScreen("screenRules");
  });

  // Screen 3: Next Chapter button navigation guard (prevents multiple navigation triggers)
  if (nextChapterBtn) {
    let isNavigating = false;
    nextChapterBtn.addEventListener("click", (e) => {
      if (isNavigating) {
        e.preventDefault();
        return;
      }
      isNavigating = true;
    });
  }
}

/**
 * --------------------------------------------------------------------------
 * 8. ANCIENT CELESTIAL BACKGROUND INITIALIZATION
 * Spawns drifting celestial stardust and rising cyan/ice-blue motes
 * --------------------------------------------------------------------------
 */
function initAncientBackground() {
  const container = document.getElementById("ancientParticles");
  if (!container) return;

  container.innerHTML = "";

  // Spawn 8 lightweight ambient motes to keep GPU compositing minimal
  const emberCount = 8;
  for (let i = 0; i < emberCount; i++) {
    const ember = document.createElement("div");
    ember.className = "rising-agni-ember celestial-mote";
    ember.style.left = `${(6 + i * 12 + Math.random() * 6).toFixed(1)}%`;

    const size = Math.floor(3 + (i % 3));
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.animationDuration = `${(10 + (i % 4) * 2).toFixed(1)}s`;
    ember.style.animationDelay = `${(-i * 1.4).toFixed(1)}s`;

    container.appendChild(ember);
  }
}

// Attach event listeners and initialize moving ancient background
document.addEventListener("DOMContentLoaded", () => {
  initEvents();
  initAncientBackground();

  // Start directly if explicitly requested via autostart
  const params = new URLSearchParams(window.location.search);
  if (params.get("screen") === "game" || params.get("autostart") === "1") {
    startGame();
  }
});
