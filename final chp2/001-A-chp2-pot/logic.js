// =============================================================================
// ASTROKALP Ch.2 - TEEN PILLAR GATE : CORE LOGIC & CONFIGURATION
// Zero dependencies - Works offline in browser and Node.js
// =============================================================================

// 1) STAGE DEFINITIONS & TIMING CONSTANTS (Vessel order left to right = A, B, C)
const STAGES = [
  { id: 1, name: "Patience", caps: [8, 5, 3], start: [8, 0, 0], target: [4, 4, 0], optimal: 7, timeLimit: 120 },
  { id: 2, name: "Understanding", caps: [12, 10, 3], start: [12, 0, 0], target: [6, 6, 0], optimal: 4, timeLimit: 150 },
  { id: 3, name: "Mind", caps: [14, 13, 3], start: [14, 0, 0], target: [7, 7, 0], optimal: 5, timeLimit: 210 },
  { id: 4, name: "Wisdom", caps: [18, 13, 3], start: [18, 0, 0], target: [14, 4, 0], optimal: 7, timeLimit: 270 },
  { id: 5, name: "Will", caps: [24, 19, 4], start: [24, 0, 0], target: [21, 3, 0], optimal: 9, timeLimit: 300 },
];

const SKIP_UNLOCK_SECONDS = 15 * 60; // 900 seconds (15 minutes) of active play

/**
 * Pour from vessel `from` into `to`.
 * Returns NEW array or null (never mutates).
 */
function pour(state, caps, from, to) {
  if (from === to || state[from] === 0 || state[to] === caps[to]) return null;
  const amt = Math.min(state[from], caps[to] - state[to]);
  const n = state.slice();
  n[from] -= amt;
  n[to] += amt;
  return n;
}

/**
 * Check if current state matches target.
 * Level-aware validation:
 * - Levels 1-3: exact match to target array ([4,4,0], [6,6,0], [7,7,0])
 * - Level 4: exact match to Level 4 target ([14,4,0])
 * - Level 5: exact match to Level 5 target ([23,1,0])
 */
function isWin(s, t, levelId) {
  if (!s || !t || s.length !== t.length) return false;

  // Level-specific validation
  if (levelId === 4) {
    return s[0] === 14 && s[1] === 4 && s[2] === 0;
  }
  if (levelId === 5) {
    return s[0] === 21 && s[1] === 3 && s[2] === 0;
  }

  // Levels 1-3 (and default fallback):
  return s.every((v, i) => v === t[i]);
}

/**
 * BFS shortest path from `state` to `target`.
 * Returns [{from, to}, ...] or null if unreachable.
 */
function solve(state, caps, target, stageId = null) {
  const key = (s) => s.join(",");
  const seen = new Map([[key(state), null]]);
  const q = [state];

  for (let h = 0; h < q.length; h++) {
    const cur = q[h];
    if (isWin(cur, target, stageId)) {
      const path = [];
      let k = key(cur);
      while (seen.get(k)) {
        const { prev, move } = seen.get(k);
        path.push(move);
        k = prev;
      }
      return path.reverse();
    }
    for (let i = 0; i < caps.length; i++) {
      for (let j = 0; j < caps.length; j++) {
        const n = pour(cur, caps, i, j);
        if (n && !seen.has(key(n))) {
          seen.set(key(n), { prev: key(cur), move: { from: i, to: j } });
          q.push(n);
        }
      }
    }
  }
  return null;
}

/**
 * Star rating calculation:
 * 3 stars: moves <= optimal + ceil(25%)
 * 2 stars: moves <= optimal * 2
 * 1 star: otherwise
 */
function stars(moves, optimal) {
  if (moves <= optimal + Math.ceil(optimal * 0.25)) return 3;
  if (moves <= optimal * 2) return 2;
  return 1;
}

// =============================================================================
// SELF-TEST SUITE (Runs on load; halts with error banner if any check fails)
// =============================================================================
function runSelfTests() {
  const assert = (condition, msg) => {
    if (!condition) throw new Error("Self-Test Assertion Failed: " + msg);
  };

  const expectedOptimal = [7, 4, 5, 7, 9];

  // 1. Check each level: solve() length, replay path to isWin, random conservation, and reachable states
  STAGES.forEach((st, idx) => {
    // Check optimal moves
    const path = solve(st.start, st.caps, st.target, st.id);
    assert(path && path.length === expectedOptimal[idx], `Level ${st.id} (${st.name}) optimal must be ${expectedOptimal[idx]}, got ${path ? path.length : null}`);

    // Replay solver path
    let cur = st.start.slice();
    for (const m of path) {
      cur = pour(cur, st.caps, m.from, m.to);
      assert(cur !== null, `Step in solver path invalid for Level ${st.id}`);
    }
    assert(isWin(cur, st.target, st.id), `Replaying solver path must win Level ${st.id}`);

    // Water conservation over 2000 random valid pours
    let randState = st.start.slice();
    const initTotal = randState.reduce((a, b) => a + b, 0);
    for (let r = 0; r < 2000; r++) {
      const f = Math.floor(Math.random() * 3);
      const t = Math.floor(Math.random() * 3);
      const nxt = pour(randState, st.caps, f, t);
      if (nxt) {
        randState = nxt;
        assert(randState.reduce((a, b) => a + b, 0) === initTotal, `Water conservation failed in Level ${st.id}`);
        assert(randState.every((v, k) => v >= 0 && v <= st.caps[k]), `Water out of vessel bounds in Level ${st.id}`);
      }
    }

    // Reachable states check: from EVERY reachable state, target is reachable (no dead ends)
    const key = (s) => s.join(",");
    const reachable = new Map([[key(st.start), st.start]]);
    const q = [st.start];
    for (let h = 0; h < q.length; h++) {
      const c = q[h];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const nxt = pour(c, st.caps, i, j);
          if (nxt && !reachable.has(key(nxt))) {
            reachable.set(key(nxt), nxt);
            q.push(nxt);
          }
        }
      }
    }
    for (const s of reachable.values()) {
      assert(solve(s, st.caps, st.target, st.id) !== null, `Dead-end state found in Level ${st.id}: [${s.join(",")}]`);
    }
  });

  // 2. Manual solutions verification (A=0, B=1, C=2)
  const manualSequences = [
    // L1: A>B, B>C, C>A, B>C, A>B, B>C, C>A (7 moves)
    [[0, 1], [1, 2], [2, 0], [1, 2], [0, 1], [1, 2], [2, 0]],
    // L2: A>C, C>B, A>C, C>B (4 moves)
    [[0, 2], [2, 1], [0, 2], [2, 1]],
    // L3: A>B, B>C, C>A, B>C, C>A (5 moves)
    [[0, 1], [1, 2], [2, 0], [1, 2], [2, 0]],
    // L4: A>B, B>C, C>A, B>C, C>A, B>C, C>A (7 moves)
    [[0, 1], [1, 2], [2, 0], [1, 2], [2, 0], [1, 2], [2, 0]],
    // L5: A>B, B>C, C>A, B>C, C>A, B>C, C>A, B>C, C>A (9 moves)
    [[0, 1], [1, 2], [2, 0], [1, 2], [2, 0], [1, 2], [2, 0], [1, 2], [2, 0]],
  ];

  manualSequences.forEach((moves, idx) => {
    const st = STAGES[idx];
    let cur = st.start.slice();
    for (const [f, t] of moves) {
      cur = pour(cur, st.caps, f, t);
      assert(cur !== null, `Manual move step failed in Level ${st.id}`);
    }
    assert(isWin(cur, st.target, st.id), `Manual solution failed to win Level ${st.id} (${st.name})`);
  });

  console.log("✓ Teen Pillar Gate self-tests passed cleanly (all 5 levels, BFS optimal, water conservation, no dead-ends, manual solutions).");
  return true;
}

// Auto-run if executed in Node.js
if (typeof process !== "undefined" && process.versions && process.versions.node) {
  runSelfTests();
}

// Global scope export for browser <script src="logic.js">
if (typeof window !== "undefined") {
  window.STAGES = STAGES;
  window.SKIP_UNLOCK_SECONDS = SKIP_UNLOCK_SECONDS;
  window.pour = pour;
  window.isWin = isWin;
  window.solve = solve;
  window.stars = stars;
  window.runSelfTests = runSelfTests;
}
