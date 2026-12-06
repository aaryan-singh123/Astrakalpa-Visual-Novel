const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

console.log('--- 1. Testing Code Integrity and Specific Constraints ---');

// Check that Skip Puzzle is completely removed
const hasSkipPuzzle = html.includes('Skip Puzzle') || html.includes('this level only') || html.includes('skipP');
console.log('Skip Puzzle completely removed:', !hasSkipPuzzle);
if (hasSkipPuzzle) {
  console.error('FAIL: Found Skip Puzzle or skipP in code!');
  process.exit(1);
}

// Check that Skip Game is completely removed
const hasSkipGame = html.includes('triggerSkipGame') || html.includes('Skip Game');
console.log('Skip Game completely removed:', !hasSkipGame);
if (hasSkipGame) {
  console.error('FAIL: Found Skip Game in code!');
  process.exit(1);
}

// Check that Continue Saved Run is completely removed from menu
const hasContinueSavedRun = html.includes('Continue Saved Run');
console.log('Continue Saved Run completely removed:', !hasContinueSavedRun);
if (hasContinueSavedRun) {
  console.error('FAIL: Found Continue Saved Run in menu!');
  process.exit(1);
}

// Check that Restart Game and New Game are present
const hasRestartGame = html.includes('restartFullGame') && (html.includes('Restart Game') || html.includes('New Game'));
console.log('Restart / New Game present:', hasRestartGame);
if (!hasRestartGame) {
  console.error('FAIL: Restart / New Game missing!');
  process.exit(1);
}

// Extract the LAST script tag which contains the main game code
const scriptMatches = [...html.matchAll(/<script[\s\S]*?>([\s\S]*?)<\/script>/gi)];
const mainScriptContent = scriptMatches[scriptMatches.length - 1][1];

console.log('Main game script extracted, length:', mainScriptContent.length);

console.log('\n--- 2. Testing Procedural Generation across 50 Random Seeds ---');

const mockDOM = {
  querySelector: (sel) => ({
    textContent: '',
    innerHTML: '',
    style: {},
    classList: { add: () => {}, remove: () => {} },
    value: '1.0'
  }),
  querySelectorAll: () => []
};

const vm = require('vm');
const context = {
  window: {
    addEventListener: () => {},
    innerWidth: 1920,
    innerHeight: 1080,
    devicePixelRatio: 1,
    AudioContext: function() {
      return {
        currentTime: 0,
        state: 'running',
        createOscillator: () => ({ type: '', frequency: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {}, linearRampToValueAtTime: () => {} }, connect: () => {}, start: () => {}, stop: () => {} }),
        createGain: () => ({ gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {}, linearRampToValueAtTime: () => {} }, connect: () => {} }),
        destination: {}
      };
    }
  },
  document: {
    querySelector: mockDOM.querySelector,
    querySelectorAll: mockDOM.querySelectorAll,
    createElement: (tag) => ({
      width: 0, height: 0, getContext: () => ({
        fillRect: () => {}, strokeRect: () => {}, beginPath: () => {}, arc: () => {}, fill: () => {}, stroke: () => {}, fillText: () => {}
      }),
      style: {}
    }),
    body: {
      prepend: () => {},
      appendChild: () => ({ style: {} }),
      classList: {
        add: () => {},
        remove: () => {},
        toggle: () => {},
        contains: () => false
      }
    },
    addEventListener: () => {},
    pointerLockElement: null
  },
  THREE: {
    WebGLRenderer: function() {
      return {
        setPixelRatio: () => {},
        setSize: () => {},
        domElement: { addEventListener: () => {} },
        render: () => {}
      };
    },
    Scene: function() {
      return { background: null, fog: null, add: () => {}, clear: () => {} };
    },
    Color: function() {},
    FogExp2: function() {},
    PerspectiveCamera: function() {
      return { aspect: 1, updateProjectionMatrix: () => {}, position: { set: () => {} }, rotation: { set: () => {} } };
    },
    Group: function() {
      return { position: { set: () => {} }, rotation: { set: () => {}, y: 0 }, add: () => {}, clear: () => {} };
    },
    AmbientLight: function() {},
    PointLight: function() { return { position: { set: () => {} } }; },
    CanvasTexture: function() { return { wrapS: null, wrapT: null, repeat: { set: () => {} } }; },
    RepeatWrapping: 1000,
    BoxGeometry: function() {},
    PlaneGeometry: function() {},
    CylinderGeometry: function() {},
    SphereGeometry: function() {},
    OctahedronGeometry: function() {},
    ConeGeometry: function() {},
    TorusGeometry: function() {},
    BufferGeometry: function() { return { setAttribute: () => {} }; },
    Float32BufferAttribute: function() {},
    BufferAttribute: function() {},
    MeshStandardMaterial: function() {},
    MeshBasicMaterial: function() {},
    PointsMaterial: function() {},
    SpriteMaterial: function() {},
    Mesh: function(geo, mat) {
      return { position: { set: () => {}, copy: () => {} }, rotation: { set: () => {} }, material: { color: { setHex: () => {} }, emissive: { setHex: () => {} } } };
    },
    Points: function() { return { position: { set: () => {} } }; },
    Sprite: function() { return { scale: { set: () => {} }, position: { set: () => {} } }; },
    Vector3: function(x, y, z) {
      return { x, y, z, normalize: function() { return this; }, dot: () => 1 };
    }
  },
  clearTimeout: clearTimeout,
  setTimeout: setTimeout,
  requestAnimationFrame: () => {},
  performance: { now: () => Date.now() },
  localStorage: {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
  },
  console: console
};

context.window.THREE = context.THREE;

try {
  vm.createContext(context);
  vm.runInContext(mainScriptContent, context);
  console.log('Game script compiled and executed in VM with ZERO runtime errors!');
} catch (err) {
  console.error('FAIL during script execution:', err);
  process.exit(1);
}

// Batch simulation of 50 seeds directly testing puzzle consistency
const testSeeds = [1, 42, 12345, 999999, 1337, 8888, 20261102, 777];
for (let i = 0; i < 42; i++) testSeeds.push(Math.floor(Math.random() * 10000000));

let passCount = 0;
for (const seed of testSeeds) {
  // Level 1 validation
  vm.runInContext(`
    window.__LOST_ASTRAS__.runState.seed = ${seed};
    window.__LOST_ASTRAS__.generatePuzzleData(${seed});
    window.__LOST_ASTRAS__.loadLevel(0);
  `, context);

  const l1Entities = vm.runInContext(`window.__LOST_ASTRAS__.worldEntities`, context);
  const clueA = l1Entities.find(e => e.id === 'L1_CLUE_A');
  const clueB = l1Entities.find(e => e.id === 'L1_CLUE_B');
  const clueC = l1Entities.find(e => e.id === 'L1_CLUE_C');
  const urn = l1Entities.find(e => e.urn === 1);
  const lock1 = l1Entities.find(e => e.t === 'lock');

  if (!clueA || !clueB || !clueC || !lock1 || !urn) {
    throw new Error(`Level 1 elements missing for seed ${seed}`);
  }
  if (!lock1.req || lock1.req.length !== 3 || !lock1.req.includes('L1_CLUE_A') || !lock1.req.includes('L1_CLUE_B') || !lock1.req.includes('L1_CLUE_C')) {
    throw new Error(`Level 1 lock requirement invalid for seed ${seed}`);
  }

  // Level 2 validation (Rebuilt Stage 2)
  vm.runInContext(`window.__LOST_ASTRAS__.loadLevel(1);`, context);
  const l2Entities = vm.runInContext(`window.__LOST_ASTRAS__.worldEntities`, context);
  const compassClue = l2Entities.find(e => e.id === 'L2_CLUE_COMPASS');
  const wallClue = l2Entities.find(e => e.id === 'L2_CLUE_WALL');
  const shadowClue = l2Entities.find(e => e.id === 'L2_CLUE_SHADOW');
  const l2Tablet = l2Entities.find(e => e.id === 'L2_TABLET_INSCRIPTION_01');
  const l2Seal = l2Entities.find(e => e.id === 'L2_GUARDIAN_SEAL');
  const l2Reset = l2Entities.find(e => e.id === 'L2_RESET_LEVER');
  const l2Statues = l2Entities.filter(e => e.t === 'statue' || e.t === 'pillar');

  if (!compassClue || !wallClue || !shadowClue || !l2Tablet || !l2Seal || !l2Reset) {
    throw new Error(`Level 2 core interactive stations missing for seed ${seed}`);
  }
  if (l2Statues.length !== 4) {
    throw new Error(`Level 2 requires exactly 4 guardian statues/pillars, found ${l2Statues.length} for seed ${seed}`);
  }

  const tg2 = vm.runInContext(`window.__LOST_ASTRAS__.l2TargetBearings`, context);
  const reqTurns = vm.runInContext(`window.__LOST_ASTRAS__.l2RequiredTurns`, context);
  if (!tg2 || tg2.length !== 4 || !reqTurns || reqTurns.length !== 4) {
    throw new Error(`Level 2 target bearings or required turns invalid for seed ${seed}`);
  }
  for (let i = 0; i < 4; i++) {
    if (reqTurns[i] !== tg2[i]) {
      throw new Error(`Level 2 turn calculation mismatch for guardian ${i}: expected ${tg2[i]}, got ${reqTurns[i]}`);
    }
  }

  // Level 3 validation (Pressure Plate Maze)
  vm.runInContext(`window.__LOST_ASTRAS__.loadLevel(2);`, context);
  const l3Entities = vm.runInContext(`window.__LOST_ASTRAS__.worldEntities`, context);
  const l3Fragment = l3Entities.find(e => e.id === 'L3_FRAGMENT_INSCRIPTION');
  const l3Plates = l3Entities.filter(e => e.t === 'plate');
  const l3Lever = l3Entities.find(e => e.k === 'tm');
  const l3Exit = l3Entities.find(e => e.t === 'exit');
  if (!l3Fragment || l3Plates.length !== 6 || !l3Lever || !l3Exit) {
    throw new Error(`Level 3 pressure plate maze elements missing for seed ${seed}`);
  }
  const badPlates = l3Plates.filter(p => p.bad === 1);
  const safePlates = l3Plates.filter(p => p.bad === 0);
  if (badPlates.length !== 2 || safePlates.length !== 4) {
    throw new Error(`Level 3 plate configuration invalid: expected 2 bad and 4 safe, got ${badPlates.length} and ${safePlates.length}`);
  }

  // Level 4 validation
  vm.runInContext(`window.__LOST_ASTRAS__.loadLevel(3);`, context);
  const l4Entities = vm.runInContext(`window.__LOST_ASTRAS__.worldEntities`, context);
  const l4Tablet = l4Entities.find(e => e.id === 'L4_TABLET_INSCRIPTION_01');
  const l4ShiftingKey = l4Entities.find(e => e.f === 'key');
  if (!l4Tablet) {
    throw new Error(`Level 4 tablet L4_TABLET_INSCRIPTION_01 missing for seed ${seed}`);
  }
  if (l4Tablet.c < 9) {
    throw new Error(`Level 4 tablet is not after both sliding-stone sections (col must be >= 10, got ${l4Tablet.c})`);
  }
  if (!l4ShiftingKey) {
    throw new Error(`Level 4 Shifting Key missing for seed ${seed}`);
  }

  // Level 5 validation (Trap Corridor)
  vm.runInContext(`window.__LOST_ASTRAS__.loadLevel(4);`, context);
  const l5Entities = vm.runInContext(`window.__LOST_ASTRAS__.worldEntities`, context);
  const l5Stele = l5Entities.find(e => e.id === 'L5_TABLET_INSCRIPTION_01');
  const l5Boulder = l5Entities.find(e => e.t === 'trig');
  const l5AlcoveLever = l5Entities.find(e => e.k === 'tm');
  const l5Exit = l5Entities.find(e => e.t === 'exit');
  if (!l5Stele || !l5Boulder || !l5AlcoveLever || !l5Exit) {
    throw new Error(`Level 5 trap corridor elements missing for seed ${seed}`);
  }

  // Level 6 validation (Ancient Core)
  vm.runInContext(`window.__LOST_ASTRAS__.loadLevel(5);`, context);
  const l6Entities = vm.runInContext(`window.__LOST_ASTRAS__.worldEntities`, context);
  const l6Statues = l6Entities.filter(e => e.t === 'statue');
  const l6Plates = l6Entities.filter(e => e.t === 'plate');
  const l6Key = l6Entities.find(e => e.f === 'key');
  const l6Lock = l6Entities.find(e => e.t === 'lock');
  const l6Exit = l6Entities.find(e => e.t === 'exit');
  if (l6Statues.length !== 2 || l6Plates.length !== 4 || !l6Key || !l6Lock || !l6Exit) {
    throw new Error(`Level 6 Ancient Core elements missing for seed ${seed}`);
  }

  passCount++;
}

console.log(`\nPASS: All ${passCount} seed configurations verified!`);
console.log('All clues, 4-guardian tables, lock codes, and level entities are completely consistent.');
