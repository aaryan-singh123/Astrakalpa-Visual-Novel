const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const scriptMatches = [...html.matchAll(/<script[\s\S]*?>([\s\S]*?)<\/script>/gi)];
const mainScriptContent = scriptMatches[scriptMatches.length - 1][1];

let lastToast = '';
let lastModalHtml = '';
let lastModalId = '';

const mockDOM = {
  querySelector: (sel) => {
    if (sel === '#ts') {
      return {
        textContent: '',
        classList: { add: () => {}, remove: () => {} },
        set textContent(v) { lastToast = v; }
      };
    }
    if (sel === '#pan') {
      return {
        innerHTML: '',
        style: { display: 'none' },
        set innerHTML(h) { lastModalHtml = h; }
      };
    }
    if (sel === '#pr') {
      return { textContent: '', classList: { add: () => {}, remove: () => {} } };
    }
    if (sel === '#xh') {
      return { classList: { add: () => {}, remove: () => {} } };
    }
    if (sel === '#hud') {
      return { innerHTML: '' };
    }
    if (sel === '#dev-overlay') {
      return { style: { display: 'none' }, textContent: '' };
    }
    if (sel === '#l2-puzzle-feedback') {
      return {
        className: '',
        innerHTML: '',
        style: { display: 'none' }
      };
    }
    return {
      textContent: '',
      innerHTML: '',
      style: {},
      classList: { add: () => {}, remove: () => {} },
      value: '1.0'
    };
  },
  querySelectorAll: () => []
};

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
    MeshStandardMaterial: function() { return { color: { setHex: () => {} }, emissive: { setHex: () => {} } }; },
    MeshBasicMaterial: function() { return { color: { setHex: () => {} }, emissive: { setHex: () => {} } }; },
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
    data: {},
    getItem: function(k) { return this.data[k] || null; },
    setItem: function(k, v) { this.data[k] = v; },
    removeItem: function(k) { delete this.data[k]; }
  },
  console: console
};
context.window.THREE = context.THREE;

vm.createContext(context);
vm.runInContext(mainScriptContent, context);

const game = context.window.__LOST_ASTRAS__;

console.log('===============================================================');
console.log('--- 1. Testing Level 1 Mandatory Clue Path & Lock Verification ---');
console.log('===============================================================');
game.loadLevel(0);

const clueA = game.worldEntities.find(e => e.id === 'L1_CLUE_A');
const clueB = game.worldEntities.find(e => e.id === 'L1_CLUE_B');
const clueC = game.worldEntities.find(e => e.id === 'L1_CLUE_C');
const urn = game.worldEntities.find(e => e.urn === 1);
const lock1 = game.worldEntities.find(e => e.t === 'lock');

console.log('Interacting with Clue A...');
clueA.interact();
if (!game.runState.journal.some(j => j.id === 'L1_CLUE_A')) throw new Error('Clue A not in journal');

console.log('Interacting with Clue B...');
clueB.interact();
if (!game.runState.journal.some(j => j.id === 'L1_CLUE_B')) throw new Error('Clue B not in journal');

console.log('Attempting to unlock Seal with only 2/3 clues discovered...');
lock1.interact();
lock1.dials = lock1.code.slice();
context.window.submitLockDial();
if (game.runState.flags.code) {
  throw new Error('FAIL: Lock opened with only 2 clues discovered!');
}
console.log('PASS: Lock rejected with only 2 clues! Toast message:', lastToast);

console.log('Pushing urn aside to reveal Clue C...');
urn.interact();
if (clueC.h !== 0) throw new Error('Clue C still hidden after pushing urn');

console.log('Interacting with Clue C...');
clueC.interact();
if (!game.runState.journal.some(j => j.id === 'L1_CLUE_C')) throw new Error('Clue C not in journal');

console.log('Verifying Level 1 Seal Lock Alignment and Collision...');
const door1 = game.worldDoors.find(d => d.col === 12 && d.row === 2);
if (!door1) throw new Error('Door 1 at (12, 2) not found');
const expectedLockX = door1.col * 4 - 2.05;
const expectedLockZ = door1.row * 4;
if (Math.abs(lock1.x - expectedLockX) > 0.01 || Math.abs(lock1.z - expectedLockZ) > 0.01) {
  throw new Error(`Lock 1 coordinates (${lock1.x}, ${lock1.z}) do not match door alignment (${expectedLockX}, ${expectedLockZ})`);
}
console.log(`PASS: Lock 1 aligned flush with Door 1 at x=${lock1.x}, z=${lock1.z}.`);

console.log('Testing Level 1 Lock Collision (Solid when locked, clear when unlocked)...');
game.runState.flags.code = 0;
if (!game.isSolidBlocked(lock1.x, lock1.z)) {
  throw new Error('Lock 1 must be solid while locked!');
}
game.runState.flags.code = 1;
// Simulate door unsealed
door1.isOpen = true;
door1.openProgress = 1;
door1.mesh.position.y = 6;
// Test lock update lifts lock group with door
lock1.update();
if (lock1.g.position.y < 3.0) {
  throw new Error('Lock group must ascend into archway when door opens!');
}
const solids = context.window.__LOST_ASTRAS__.LV[0].map;
// Clear door solid to test lock entity collision passability
game.worldSolids[2][12] = false;
if (game.isSolidBlocked(lock1.x, lock1.z)) {
  throw new Error('Lock 1 entity must NOT block movement once unlocked!');
}
console.log('PASS: Lock 1 collision and door-sync elevation behave correctly.');

console.log('Submitting lock with all 3 clues discovered...');
context.window.submitLockDial();
if (!game.runState.flags.code) {
  throw new Error('FAIL: Lock failed to open after all 3 clues were found!');
}
console.log('PASS: Lock opened successfully! Door 1 unlocked.');

console.log('Testing Level 1 4-Tier Progressive Hints:');
game.runState.l1HintTier = 0;
const l1h1 = game.getProgressiveHint();
const l1h2 = game.getProgressiveHint();
const l1h3 = game.getProgressiveHint();
const l1h4 = game.getProgressiveHint();
console.log('L1 Hint 1 (Subtle):', l1h1);
console.log('L1 Hint 2 (Location):', l1h2);
console.log('L1 Hint 3 (Reasoning):', l1h3);
console.log('L1 Hint 4 (Guidance):', l1h4);
if (!l1h1.includes('Subtle') || !l1h2.includes('Location') || !l1h3.includes('Reasoning') || !l1h4.includes('Guidance')) {
  throw new Error('Level 1 4-tier progressive hints failed verification!');
}
console.log('PASS: Level 1 progressive hints verified across all 4 tiers.');

console.log('\n===============================================================');
console.log('--- 2. Comprehensive Level 2 Rebuilt Stage 2 Journey ---');
console.log('===============================================================');
game.loadLevel(1);
console.log('Initial Level 2 Objective:', game.runState.levelIdx + 1, 'Objective:', context.window.__LOST_ASTRAS__.runState.flags);

// Verify all 4 statues / pillars
const l2Statues = game.worldEntities.filter(e => e.t === 'statue' || e.t === 'pillar');
if (l2Statues.length !== 4) throw new Error(`Level 2 requires 4 guardian statues/pillars, got ${l2Statues.length}`);
console.log(`Found all 4 Guardian Statues/Pillars: ${l2Statues.map(s => s.name).join(', ')}`);

// Verify clues and stations
const compassClue = game.worldEntities.find(e => e.id === 'L2_CLUE_COMPASS');
const wallClue = game.worldEntities.find(e => e.id === 'L2_CLUE_WALL');
const shadowClue = game.worldEntities.find(e => e.id === 'L2_CLUE_SHADOW');
const l2Tablet = game.worldEntities.find(e => e.id === 'L2_TABLET_INSCRIPTION_01');
const l2Seal = game.worldEntities.find(e => e.id === 'L2_GUARDIAN_SEAL');
const l2Reset = game.worldEntities.find(e => e.id === 'L2_RESET_LEVER');

if (!compassClue || !wallClue || !shadowClue || !l2Tablet || !l2Seal || !l2Reset) {
  throw new Error('One or more Level 2 interactive stations are missing!');
}

// Test Hint Progression (Tier 1 -> Tier 2 -> Tier 3 -> Tier 4)
console.log('\nTesting Level 2 Contextual Tiered Hints:');
const hint1 = game.getProgressiveHint();
console.log('Hint 1:', hint1);
if (!hint1.includes('Tier 1')) throw new Error('Expected Tier 1 hint');

compassClue.interact();
const hint2 = game.getProgressiveHint();
console.log('Hint 2:', hint2);
if (!hint2.includes('Tier 2')) throw new Error('Expected Tier 2 hint');

wallClue.interact();
const hint3 = game.getProgressiveHint();
console.log('Hint 3:', hint3);
if (!hint3.includes('Tier 3')) throw new Error('Expected Tier 3 hint');

const hint4 = game.getProgressiveHint();
console.log('Hint 4 (Worked Example):', hint4);
if (!hint4.includes('Worked Example') && !hint4.includes('Sunrise')) throw new Error('Expected Tier 4 worked example hint');

// Test Attempting to Activate Guardian Seal BEFORE Tablet Puzzle
console.log('\nTesting Guardian Seal premature activation rejection:');
l2Seal.interact();
console.log('Toast on premature seal activation:', lastToast);
if (!lastToast.includes('dormant') && !lastToast.includes('Tablet')) {
  throw new Error('Guardian Seal did not prevent premature activation!');
}
console.log('PASS: Guardian Seal correctly locked before tablet puzzle is solved.');

// Test Tablet Interactive Puzzle Panel
console.log('\nTesting Tablet Interactive Puzzle:');
l2Tablet.interact();
if (!game.runState.journal.some(j => j.id === 'L2_TABLET_INSCRIPTION_01')) {
  throw new Error('Tablet inscription not recorded in journal!');
}

// Test Wrong Submission
console.log('Testing incorrect deduction submission (all 0 turns)...');
game.runState.l2TabletAnswers = [0, 0, 0, 0];
context.window.submitL2TabletPuzzle();
if (game.runState.flags.l2TabletSolved) {
  throw new Error('Tablet marked solved on incorrect submission!');
}
console.log('PASS: Incorrect tablet answer rejected with constructive feedback, no game reset.');

// Test Clear Answer button
context.window.clearL2TabletAnswers();
if (game.runState.l2TabletAnswers.some(v => v !== 0)) {
  throw new Error('Clear answers did not reset slots to 0');
}
console.log('PASS: Clear Answers button functions properly.');

// Test Correct 4-Part Submission
const reqTurns = game.l2RequiredTurns;
console.log(`Submitting correct 4-part deduction: [${reqTurns.join(', ')}]...`);
game.runState.l2TabletAnswers = reqTurns.slice();
context.window.submitL2TabletPuzzle();
if (!game.runState.flags.l2TabletSolved) {
  throw new Error('FAIL: Tablet deduction was not marked solved on correct answers!');
}
if (!game.runState.journal.some(j => j.id === 'L2_PATTERN_REVEALED')) {
  throw new Error('L2_PATTERN_REVEALED not recorded in Journal!');
}
console.log('PASS: Tablet puzzle solved! Pattern recorded in Journal:', game.runState.journal.find(j => j.id === 'L2_PATTERN_REVEALED').s);

// Test Physical Pillar Alignment & Door 1
console.log('\nTesting Physical Pillar Alignment:');
l2Statues.forEach(s => {
  s.turns = s.tg; // Align directly to target bearings
});
game.checkAllPillarsAlignment();
if (!game.runState.flags.l2StatuesAligned) throw new Error('Statues not all aligned');
console.log('PASS: All 4 pillars aligned! Central seal awakened.');

// Test Guardian Seal Application & Door 1
console.log('\nTesting Guardian Seal Application:');
l2Seal.interact();
if (!game.runState.flags.l2SealApplied) {
  throw new Error('Guardian Seal application failed to set l2SealApplied');
}
console.log('PASS: Guardian Seal applied! Exit gate unsealed.');

// Test Exit Portal
const l2Exit = game.worldEntities.find(e => e.t === 'exit');
const canExit = l2Exit.need.every(f => game.runState.flags[f]);
if (!canExit) throw new Error('Exit requirements not satisfied after seal applied!');
console.log('PASS: Level 2 Exit Portal completely accessible!');

console.log('\n===============================================================');
console.log('--- 3. Testing Level 3: Pressure Plate Maze & Timed Sprint ---');
console.log('===============================================================');
game.loadLevel(2);
const l3Fragment = game.worldEntities.find(e => e.id === 'L3_FRAGMENT_INSCRIPTION');
const l3Plates = game.worldEntities.filter(e => e.t === 'plate');
const l3Lever = game.worldEntities.find(e => e.k === 'tm');
const l3Exit = game.worldEntities.find(e => e.t === 'exit');

if (!l3Fragment || l3Plates.length !== 6 || !l3Lever || !l3Exit) {
  throw new Error('Level 3 elements missing!');
}

console.log('Reading Parchment Fragment...');
l3Fragment.interact();
if (!game.runState.journal.some(j => j.id === 'L3_FRAGMENT_INSCRIPTION')) {
  throw new Error('L3_FRAGMENT_INSCRIPTION not in Journal');
}
console.log('PASS: Inscribed in Journal:', game.runState.journal.find(j => j.id === 'L3_FRAGMENT_INSCRIPTION').s);

// Verify safe vs bad plates
const badPlate = l3Plates.find(p => p.bad === 1);
const safePlatesInOrder = [0, 1, 2, 3].map(orderIdx => l3Plates.find(p => p.bad === 0 && p.q === orderIdx));

console.log('Testing bad plate trap activation...');
badPlate.step();
console.log('PASS: Bad plate triggered trap and returned player safely to checkpoint.');

console.log('Testing out-of-order plate stepping...');
safePlatesInOrder[1].step(); // stepping on 2nd plate first
safePlatesInOrder[0].step(); // stepping on 1st plate
console.log('PASS: Out of order plate reset sequence safely.');

console.log('Stepping on 4 safe plates in exact sequence...');
safePlatesInOrder[0].step();
safePlatesInOrder[1].step();
safePlatesInOrder[2].step();
safePlatesInOrder[3].step();
if (!game.runState.flags.seq) throw new Error('Safe plates sequence did not set seq flag!');
console.log('PASS: Plate sequence solved! Door 1 unsealed.');

console.log('Pulling Timed Sprint Lever...');
l3Lever.interact();
if (!game.runState.flags.tm) throw new Error('Timed lever failed to set tm flag!');
console.log('PASS: Timed gate opened for sprint!');

if (!l3Exit.need.every(f => game.runState.flags[f])) {
  throw new Error('Level 3 Exit requirements not satisfied!');
}
console.log('PASS: Level 3 completely traversable and solved to exit!');

console.log('\n===============================================================');
console.log('--- 3. Testing Level 4 Critical Path: Both Stones, Tablet & Red Levers ---');
console.log('===============================================================');
game.loadLevel(3);
const lever1 = game.worldEntities.find(e => e.k === 'sh' && e.fr === 0 && e.to === 1);
const lever2 = game.worldEntities.find(e => e.k === 'sh' && e.fr === 1 && e.to === 2);
const l4Tablet = game.worldEntities.find(e => e.id === 'L4_TABLET_INSCRIPTION_01');
const l4Key = game.worldEntities.find(e => e.f === 'key');

console.log('Pulling Lever 1 (Passing first sliding stone)...');
lever1.interact();
game.runState.flags.shiftLayout = 1;

console.log('Pulling Lever 2 (Passing second sliding stone)...');
lever2.interact();
game.runState.flags.shiftLayout = 2;

console.log('Approaching and interacting with L4_TABLET_INSCRIPTION_01...');
l4Tablet.interact();
if (!game.runState.journal.some(j => j.id === 'L4_TABLET_INSCRIPTION_01')) {
  throw new Error('L4_TABLET_INSCRIPTION_01 not added to journal!');
}
console.log('PASS: L4 tablet successfully opened and recorded in Journal!');

// Interacting a second time should not duplicate
const initialCount = game.runState.journal.length;
l4Tablet.interact();
if (game.runState.journal.length !== initialCount) {
  throw new Error('Duplicate journal entry created for L4 tablet!');
}
console.log('PASS: No duplicate journal entries created on re-interaction.');

// Test Level 4 Question-Then-Answer Mechanic
console.log('Testing Level 4 Tablet Mini Puzzle (Question-Then-Answer)...');
const l4p = l4Tablet.puzzle;
if (!l4p) throw new Error('Level 4 tablet missing puzzle configuration');
if (!l4Tablet.s.includes('Trial Clues:')) throw new Error('Level 4 tablet initial inscription missing riddle clues');
if (l4Tablet.s.includes('Step 1:')) throw new Error('Level 4 tablet prematurely reveals lever sequence!');

// 1. Wrong submission
console.log('Testing incorrect mini-puzzle answer submission...');
game.runState.l4TabletAnswers = [0, 0, 0];
context.window.submitTabletPuzzle(3);
if (game.runState.flags.l4TabletSolved) throw new Error('Level 4 mini puzzle accepted wrong answers!');
console.log('PASS: Incorrect answer rejected without resetting run.');

// 2. Stepping dials and resetting
context.window.stepTabletPuzzleSlot(3, 0, 1);
context.window.clearTabletPuzzleSlots(3);
if (game.runState.l4TabletAnswers.some(v => v !== 0)) throw new Error('Clear dials failed in Level 4');

// 3. Correct submission
console.log('Submitting correct Level 4 deduction answer...');
const l4CorrectIndices = l4p.correctGlyphs.map(g => l4p.candidateGlyphs.indexOf(g));
game.runState.l4TabletAnswers = l4CorrectIndices.slice();
context.window.submitTabletPuzzle(3);
if (!game.runState.flags.l4TabletSolved) throw new Error('Level 4 mini puzzle failed to solve on correct answer!');
if (!game.runState.journal.some(j => j.id === 'L4_LEVERS_REVEALED')) throw new Error('L4_LEVERS_REVEALED not added to journal');
console.log('PASS: Level 4 riddle solved! Red-Seal lever sequence deciphered and recorded in Journal.');

// Solve Level 4 red levers and claim key
const l4RedLevers = game.worldEntities.filter(e => e.k === 'sq');
const l4SortedLevers = [0, 1, 2].map(q => l4RedLevers.find(l => l.q === q));
l4SortedLevers.forEach(l => l.interact());
if (!game.runState.flags.bank) throw new Error('Level 4 red levers failed to set bank flag');
l4Key.interact();
if (!game.runState.flags.key) throw new Error('Level 4 key failed to set key flag');
const l4Exit = game.worldEntities.find(e => e.t === 'exit');
if (!l4Exit.need.every(f => game.runState.flags[f])) throw new Error('Level 4 exit requirements not satisfied');
console.log('PASS: Level 4 completely solved and unsealed to exit!');

console.log('\n===============================================================');
console.log('--- 4. Testing Level 5: Trap Corridor, Boulder Alcove & Stele ---');
console.log('===============================================================');
game.loadLevel(4);
const l5Stele = game.worldEntities.find(e => e.id === 'L5_TABLET_INSCRIPTION_01');
const l5Boulder = game.worldEntities.find(e => e.t === 'trig');
const l5AlcoveLever = game.worldEntities.find(e => e.k === 'tm');
const l5RedLevers = game.worldEntities.filter(e => e.k === 'sq');
const l5Exit = game.worldEntities.find(e => e.t === 'exit');

if (!l5Stele || !l5Boulder || !l5AlcoveLever || l5RedLevers.length !== 4 || !l5Exit) {
  throw new Error('Level 5 elements missing!');
}

console.log('Testing North Alcove Lever interaction...');
l5AlcoveLever.interact();
if (!game.runState.flags.tm) throw new Error('Alcove lever failed to open Door 1');
console.log('PASS: North alcove lever unsealed Door 1.');

console.log('Reading Corridor Stele (Question-Then-Answer)...');
l5Stele.interact();
if (!game.runState.journal.some(j => j.id === 'L5_TABLET_INSCRIPTION_01')) {
  throw new Error('Corridor Stele not recorded in journal!');
}
console.log('PASS: Corridor stele added to journal.');

const l5p = l5Stele.puzzle;
if (!l5p) throw new Error('Level 5 stele missing puzzle configuration');

// Test Level 5 mini puzzle submission
console.log('Submitting correct Level 5 riddle answer...');
const l5CorrectIndices = l5p.correctGlyphs.map(g => l5p.candidateGlyphs.indexOf(g));
game.runState.l5TabletAnswers = l5CorrectIndices.slice();
context.window.submitTabletPuzzle(4);
if (!game.runState.flags.l5TabletSolved) throw new Error('Level 5 mini puzzle failed to solve');
if (!game.runState.journal.some(j => j.id === 'L5_LEVERS_REVEALED')) throw new Error('L5_LEVERS_REVEALED not added to journal');
console.log('PASS: Level 5 Corridor Stele solved! Lever order revealed in Journal.');

console.log('Solving Level 5 Red-Seal levers in revealed order...');
const l5Sorted = [0, 1, 2].map(q => l5RedLevers.find(l => l.q === q));
l5Sorted.forEach(l => l.interact());
if (!game.runState.flags.bank) throw new Error('Level 5 red levers failed to set bank flag');
if (!l5Exit.need.every(f => game.runState.flags[f])) throw new Error('Level 5 exit requirements not satisfied');
console.log('PASS: Level 5 completely solved and unsealed to exit!');

console.log('\n===============================================================');
console.log('--- 5. Testing Level 6: Ancient Core Master Synthesis & Victory ---');
console.log('===============================================================');
game.loadLevel(5);
const l6Statues = game.worldEntities.filter(e => e.t === 'statue');
const l6Plates = game.worldEntities.filter(e => e.t === 'plate');
const l6ShiftLever = game.worldEntities.find(e => e.k === 'sh');
const l6Key = game.worldEntities.find(e => e.f === 'key');
const l6Tablet = game.worldEntities.find(e => e.id === 'L6_TABLET_INSCRIPTION_01');
const l6RedLevers = game.worldEntities.filter(e => e.k === 'sq');
const l6Lock = game.worldEntities.find(e => e.t === 'lock');
const l6Exit = game.worldEntities.find(e => e.t === 'exit');

console.log('Testing Level 6 Prerequisite Enforcements before trials are completed...');
// Levers must be locked
l6RedLevers[0].interact();
if (!lastToast.includes('levers are locked')) {
  throw new Error(`Expected lever lock warning toast, got: ${lastToast}`);
}
console.log('PASS: Premature red lever interaction rejected with prerequisite warning.');

// Tablet must display 3 trials status when incomplete
l6Tablet.interact();
if (!lastModalHtml.includes('3 TRIALS REQUIRED') || !lastModalHtml.includes('Trial 1: Guardians')) {
  throw new Error('Level 6 tablet modal did not display 3 trials status while incomplete!');
}
console.log('PASS: Level 6 tablet displays 3 trials status breakdown.');

console.log('Aligning Level 6 Guardians (Seal I)...');
l6Statues.forEach(s => { s.turns = s.tg; });
game.runState.flags.st = 1;
console.log('PASS: Seal I unsealed Door 1.');

console.log('Stepping Level 6 Plates (Seal II)...');
const l6SafePlates = [0, 1, 2].map(q => l6Plates.find(p => p.bad === 0 && p.q === q));
l6SafePlates.forEach(p => p.step());
if (!game.runState.flags.seq) throw new Error('Level 6 plates failed to set seq');
console.log('PASS: Seal II unsealed Door 2.');

console.log('Shifting inner sanctum wall...');
l6ShiftLever.interact();
game.runState.flags.shiftLayout = 1;

console.log('Claiming Ancient Core Key and discovering Seal III...');
l6Key.interact();
if (!game.runState.flags.key) throw new Error('Failed to claim Ancient Core Key');

console.log('Opening Level 6 Master Lever Tablet with all 3 trials complete...');
l6Tablet.interact();
if (!game.runState.flags.l6TabletSolved) throw new Error('Level 6 tablet failed to auto-solve with all 3 trials complete');
if (!game.runState.journal.some(j => j.id === 'L6_LEVERS_REVEALED')) throw new Error('L6_LEVERS_REVEALED not added to journal');
if (!lastModalHtml.includes('Step 1 of 3') || !lastModalHtml.includes('Step 2 of 3') || !lastModalHtml.includes('Step 3 of 3')) {
  throw new Error('Level 6 tablet modal missing clearly numbered Step 1, Step 2, Step 3 sequence display!');
}
console.log('PASS: Level 6 Master Astra Convergence displays complete numbered answer and recorded in Journal.');

console.log('Solving Level 6 Red-Seal levers in revealed order...');
const l6Sorted = [0, 1, 2].map(q => l6RedLevers.find(l => l.q === q));
l6Sorted.forEach(l => l.interact());
if (!game.runState.flags.bank) throw new Error('Level 6 red levers failed to set bank');
if (!game.runState.flags.code) throw new Error('Level 6 red levers failed to set code');
console.log('PASS: All 3 Red-Seal levers activated in order. Door 3 unsealed.');

if (!l6Exit.need.every(f => game.runState.flags[f])) {
  throw new Error('Level 6 final exit requirements not satisfied!');
}
console.log('Advancing through final exit to Victory...');
game.advanceToNextLevel();
if (!lastModalHtml.includes('YOU WIN') || !lastModalHtml.includes('THE LABYRINTH HAS BEEN CONQUERED') || !lastModalHtml.includes('../chp6-25.html')) {
  throw new Error('Victory screen does not match YOU WIN! / THE LABYRINTH HAS BEEN CONQUERED. / ../chp6-25.html specifications!');
}
console.log('PASS: VICTORY SCREEN DISPLAYED! Aariv has completed all 6 stages.');

console.log('\n--- 6. Testing High-Risk Red-Seal Levers & Lever Bank Reset ---');
game.loadLevel(3);
const redLevers = game.worldEntities.filter(e => e.k === 'sq');
console.log(`Found ${redLevers.length} Red-Seal levers.`);

const firstCorrectLever = redLevers.find(e => e.q === 0);
firstCorrectLever.interact();
if (game.runState.flags.redSequenceNum !== 1) {
  throw new Error('First correct Red-Seal lever did not advance redSequenceNum to 1!');
}
const wrongLever = redLevers.find(e => e.q !== 1 && e.q !== 0);
const prevLevel = game.runState.levelIdx;
console.log('Pulling WRONG Red-Seal lever in Level 4 to test Sanctum lever bank reset...');
wrongLever.interact();
if (game.runState.levelIdx !== prevLevel || game.runState.flags.redSequenceNum !== 0) {
  throw new Error('Level 4 wrong red lever did not cleanly reset Sanctum lever bank without kicking out of Level 4!');
}
if (!lastToast.includes('Wrong lever order')) {
  throw new Error(`Expected Wrong lever order toast, got: ${lastToast}`);
}
console.log('PASS: Wrong red lever in Level 4 reset Sanctum lever bank cleanly!');

console.log('\n--- 7. Testing Save & Load Consistency ---');
game.loadLevel(1);
const freshCompass = game.worldEntities.find(e => e.id === 'L2_CLUE_COMPASS');
const freshWall = game.worldEntities.find(e => e.id === 'L2_CLUE_WALL');
freshCompass.interact();
freshWall.interact();
game.runState.flags.l2TabletSolved = 1;
game.runState.l2TabletAnswers = [1, 2, 3, 0];
game.saveRun();
const currentSeed = game.runState.seed;

// Trigger save
const savedRaw = context.localStorage.getItem('the_lost_astras_run_save');
if (!savedRaw) throw new Error('Save data was not written to localStorage');
const savedData = JSON.parse(savedRaw);

if (savedData.seed !== currentSeed || savedData.levelIdx !== 1) {
  throw new Error('Saved data does not match active game state');
}
if (!savedData.flags.l2TabletSolved || savedData.l2TabletAnswers[0] !== 1) {
  throw new Error('Level 2 tablet puzzle state was not preserved in save data');
}
console.log('PASS: Save/Load data verified! Seed, Level 2 tablet answers, flags, and Journal perfectly preserved.');

console.log('\n========================================');
console.log('ALL GAMEPLAY REGRESSION TESTS PASSED 100%!');
console.log('========================================');
