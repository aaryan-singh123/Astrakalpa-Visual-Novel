// ============================================================================
//  TEMPLE ESCAPE — central game configuration
//  Everything that designers may want to tune lives in this file.
// ============================================================================

export const TOTAL_DISTANCE = 3000;
export const LANE_W = 2.6;              // metres between lane centres
export const LANES = [-LANE_W, 0, LANE_W];
export const CELL = 0.5;                // validator resolution (metres)

// Player physics (shared by both characters)
export const PHYS = {
  gravity: 30,
  jumpHeight: 1.5,
  highJumpMul: 1.32,      // jump velocity multiplier with HIGH JUMP power
  slideTime: 0.75,
  laneSwitchTime: 0.2,
  standH: 1.75,
  slideH: 0.82,
  halfW: 0.27,
  halfD: 0.3,
  formationX: 0.46,       // Aariv at -x, Lipika at +x inside the lane
  formationD: 0.95,       // Lipika runs this far behind Aariv
};

// ---------------------------------------------------------------------------
//  Single unified game mode — 12 m/s constant speed with all Hard obstacles.
// ---------------------------------------------------------------------------
export const DIFFICULTY = {
  standard: {
    label: 'Standard', speed: 12, speedRamp: 0, reaction: 0.72, minSpacing: 17,
    gapLens: [4, 4, 6], complexity: 3, dmgMul: 1.0, powerMul: 0.9,
    oxygen: 10, ropeWindow: 0.45, ropePeriod: 2.6, ropeRows: 7, ropeHoldLimit: 12,
    invuln: 1.1, brokenRopes: 0.30, movingAnchors: 0.20, powerEvery: 155,
    timedCycleMul: 0.85,
  },
};

// ---------------------------------------------------------------------------
//  Six environments — 500 m each, all inside one temple complex.
// ---------------------------------------------------------------------------
export const ENVIRONMENTS = [
  {
    id: 'stone', name: 'Collapsing Stone Temple', start: 0, end: 500,
    fog: 0x6b5a45, fogNear: 25, fogFar: 150, sky: 0x2a2016,
    hemiSky: 0xffe2b0, hemiGround: 0x6a5038, hemiI: 0.75,
    sun: 0xffd59a, sunI: 2.4, accent: 0xffb060, accentI: 0, holeKind: 'pit', exposure: 1.0
  },
  {
    id: 'water', name: 'Waterfall & Flood Chamber', start: 500, end: 1000,
    fog: 0x1a424d, fogNear: 18, fogFar: 130, sky: 0x0b222a,
    hemiSky: 0xa6e8ff, hemiGround: 0x123236, hemiI: 0.92,
    sun: 0xc8f0ff, sunI: 1.95, accent: 0x40d0ff, accentI: 1.6, holeKind: 'water', exposure: 1.08
  },
  {
    id: 'fire', name: 'Fire & Lava Chamber', start: 1000, end: 1500,
    fog: 0x4c1e10, fogNear: 26, fogFar: 138, sky: 0x220904,
    hemiSky: 0xffb478, hemiGround: 0x3b1408, hemiI: 0.92,
    sun: 0xff9e58, sunI: 1.9, accent: 0xff6a18, accentI: 2.6, holeKind: 'lava', exposure: 1.08
  },
  {
    id: 'rope', name: 'Hanging Rope Chamber', start: 1500, end: 2000,
    fog: 0x2c3036, fogNear: 22, fogFar: 160, sky: 0x111418,
    hemiSky: 0xc8d4e0, hemiGround: 0x1a1410, hemiI: 0.7,
    sun: 0xe8e0d0, sunI: 1.8, accent: 0xffc890, accentI: 0.8, holeKind: 'abyss', exposure: 1.0
  },
  {
    id: 'wind', name: 'Wind & Mechanism Chamber', start: 2000, end: 2500,
    fog: 0x5a5850, fogNear: 20, fogFar: 140, sky: 0x26241f,
    hemiSky: 0xf0e6d0, hemiGround: 0x4a4438, hemiI: 0.8,
    sun: 0xfff0d8, sunI: 2.0, accent: 0xd0c0a0, accentI: 0.4, holeKind: 'pit', exposure: 1.0
  },
  {
    id: 'crystal', name: 'Dark Crystal Temple', start: 2500, end: 3000,
    fog: 0x453278, fogNear: 30, fogFar: 155, sky: 0x1e1240,
    hemiSky: 0xe6d8ff, hemiGround: 0x523c84, hemiI: 1.35,
    sun: 0xefe8ff, sunI: 2.4, accent: 0x70f8ff, accentI: 3.4, holeKind: 'void', exposure: 1.25
  },
];
export function envIndexAt(d) {
  return Math.max(0, Math.min(5, Math.floor(d / 500)));
}

// ---------------------------------------------------------------------------
//  Obstacle catalogue — 54 types. `arch` is the gameplay archetype the
//  generator & validator understand; `answer` is the valid player response.
// ---------------------------------------------------------------------------
export const OBSTACLES = [
  // ---- ENV 1: Stone ----
  { id: 1, env: 0, key: 'floorGap', name: 'Broken floor gap', arch: 'gap', answer: 'jump' },
  { id: 2, env: 0, key: 'fallingStones', name: 'Falling ceiling stones', arch: 'fall', answer: 'jump / lane' },
  { id: 3, env: 0, key: 'fallenPillar', name: 'Fallen pillar', arch: 'low', answer: 'jump' },
  { id: 4, env: 0, key: 'lowArch', name: 'Low stone arch', arch: 'high', answer: 'slide' },
  { id: 5, env: 0, key: 'collapseBridge', name: 'Collapsing bridge', arch: 'bridge', answer: 'lane' },
  { id: 6, env: 0, key: 'swingStone', name: 'Swinging stone structure', arch: 'high', answer: 'slide' },
  { id: 7, env: 0, key: 'boulder', name: 'Rolling stone boulder', arch: 'roller', answer: 'lane' },
  { id: 8, env: 0, key: 'narrowCorridor', name: 'Narrow corridor', arch: 'wall', answer: 'lane' },
  { id: 9, env: 0, key: 'crumbleWall', name: 'Crumbling wall', arch: 'block', answer: 'lane' },
  { id: 10, env: 0, key: 'multiGap', name: 'Consecutive floor gaps', arch: 'gap', answer: 'jump x2' },
  // ---- ENV 2: Water ----
  { id: 11, env: 1, key: 'waterfallSlide', name: 'Waterfall slide', arch: 'high', answer: 'slide' },
  { id: 12, env: 1, key: 'submerged', name: 'Submerged passage', arch: 'dive', answer: 'dive' },
  { id: 14, env: 1, key: 'current', name: 'Strong water current', arch: 'zone', answer: 'react' },
  { id: 15, env: 1, key: 'waterWheel', name: 'Rotating water wheel', arch: 'block', answer: 'lane' },
  { id: 16, env: 1, key: 'waterPillar', name: 'Falling water pillar', arch: 'timed', answer: 'lane / timing' },
  { id: 17, env: 1, key: 'underArch', name: 'Underwater stone arch', arch: 'dive', answer: 'stay dived' },
  { id: 18, env: 1, key: 'waterBridge', name: 'Broken water bridge', arch: 'bridge', answer: 'lane' },
  { id: 19, env: 1, key: 'geyser', name: 'Water geyser', arch: 'timed', answer: 'lane / timing' },
  { id: 20, env: 1, key: 'rapidTunnel', name: 'Rapid water tunnel', arch: 'zone', answer: 'jump debris' },
  { id: 55, env: 1, key: 'floatingLog', name: 'Floating wooden log', arch: 'low', answer: 'jump' },
  { id: 56, env: 1, key: 'riverRock', name: 'Submerged river rock', arch: 'block', answer: 'lane' },
  { id: 57, env: 1, key: 'brokenWood', name: 'Broken wooden structure', arch: 'block', answer: 'lane' },
  // ---- ENV 3: Fire ----
  { id: 21, env: 2, key: 'lavaGap', name: 'Lava gap', arch: 'gap', answer: 'jump' },
  { id: 23, env: 2, key: 'fireJet', name: 'Fire jet', arch: 'timed', answer: 'lane / timing' },
  { id: 24, env: 2, key: 'burningArch', name: 'Burning stone arch', arch: 'high', answer: 'slide' },
  { id: 25, env: 2, key: 'fireRocks', name: 'Falling fire rocks', arch: 'fall', answer: 'jump / lane' },
  { id: 26, env: 2, key: 'lavaWave', name: 'Lava wave', arch: 'low', answer: 'jump' },
  { id: 27, env: 2, key: 'heatedBridge', name: 'Collapsing heated bridge', arch: 'bridge', answer: 'lane' },
  { id: 28, env: 2, key: 'fireWheel', name: 'Rotating fire wheel', arch: 'block', answer: 'lane' },
  { id: 29, env: 2, key: 'narrowLava', name: 'Narrow lava path', arch: 'bridge', answer: 'lane x2' },
  { id: 30, env: 2, key: 'multiJets', name: 'Multiple fire jets', arch: 'timed', answer: 'lane' },
  // ---- ENV 4: Rope ----
  { id: 31, env: 3, key: 'ropeFirst', name: 'First rope grab', arch: 'rope', answer: 'space' },
  { id: 33, env: 3, key: 'ropeBroken', name: 'Broken rope section', arch: 'rope', answer: 'choose rope' },
  { id: 34, env: 3, key: 'ropeSwing', name: 'Swinging ropes', arch: 'rope', answer: 'timing' },
  { id: 35, env: 3, key: 'ropeAnchor', name: 'Moving rope anchor', arch: 'rope', answer: 'track anchor' },
  { id: 36, env: 3, key: 'fallPlatform', name: 'Falling rope platform', arch: 'gap', answer: 'jump' },
  { id: 37, env: 3, key: 'ropeCross', name: 'Horizontal rope crossing', arch: 'high', answer: 'slide / jump' },
  { id: 38, env: 3, key: 'ropeFinal', name: 'Final rope-to-platform', arch: 'rope', answer: 'timing' },
  // ---- ENV 5: Wind ----
  { id: 39, env: 4, key: 'stoneWheel', name: 'Rotating stone wheel', arch: 'block', answer: 'lane' },
  { id: 40, env: 4, key: 'windZone', name: 'Strong wind zone', arch: 'zone', answer: 'react' },
  { id: 41, env: 4, key: 'movingBridge', name: 'Moving stone bridge', arch: 'bridge', answer: 'lane' },
  { id: 42, env: 4, key: 'rotPlatform', name: 'Rotating circular platform', arch: 'low', answer: 'jump' },
  { id: 43, env: 4, key: 'mechGate', name: 'Giant mechanical gate', arch: 'high', answer: 'slide / lane' },
  { id: 44, env: 4, key: 'windTunnel', name: 'Wind tunnel', arch: 'zone', answer: 'jump debris' },
  { id: 45, env: 4, key: 'movingWall', name: 'Moving stone wall', arch: 'block', answer: 'lane' },
  // ---- ENV 6: Crystal ----
  { id: 47, env: 5, key: 'vanishFloor', name: 'Disappearing floor', arch: 'gap', answer: 'jump' },
  { id: 48, env: 5, key: 'illusionWall', name: 'Illusion wall', arch: 'wall', answer: 'read clue' },
  { id: 49, env: 5, key: 'crystalBarrier', name: 'Crystal barrier', arch: 'magic', answer: 'lane / phase' },
  { id: 51, env: 5, key: 'falsePath', name: 'False pathway', arch: 'bridge', answer: 'read clue' },
  { id: 52, env: 5, key: 'energyBeam', name: 'Crystal energy beam', arch: 'magic', answer: 'jump / slide / phase' },
  { id: 53, env: 5, key: 'invisBridge', name: 'Invisible bridge', arch: 'bridge', answer: 'trust sparkles' },
  { id: 54, env: 5, key: 'illusionGates', name: 'Multiple illusion gates', arch: 'wall', answer: 'read clues' },
];

// ---------------------------------------------------------------------------
//  Powers — six magical powers, no coins anywhere.
// ---------------------------------------------------------------------------
export const POWERS = {
  speed: { name: 'Speed Boost', dur: 10, color: 0xffd040, icon: '⚡', desc: 'Faster & shrug off ordinary obstacles' },
  slow: { name: 'Time Slow', dur: 8, color: 0x60a0ff, icon: '⌛', desc: 'Moving hazards slow down' },
  jump: { name: 'High Jump', dur: 8, color: 0x60ff90, icon: '⤊', desc: 'Leap over tall barriers' },
  shield: { name: 'Astra Shield', dur: 10, color: 0xffa0ff, icon: '◈', desc: 'Absorbs one collision' },
  dash: { name: 'Wind Dash', dur: 5, color: 0xc8f4ff, icon: '➹', desc: 'Forward burst of wind' },
  phase: { name: 'Phase Power', dur: 5, color: 0xb070ff, icon: '◎', desc: 'Pass magical barriers' },
};
export const POWER_KEYS = Object.keys(POWERS);

// Character look — edit to match your reference photos (used by the
// built-in fallback models; real GLB models override all of this).
export const CHARACTER_LOOKS = {
  aariv: {
    name: 'Aariv', height: 1.78, build: 'male',
    skin: 0xb8825c, hair: 0x120e0c, hairStyle: 'short',
    top: 0x1b3b78, topDetail: 0xc89a3e, bottom: 0x22242a, shoes: 0x3d281a,
    accessory: 0x152f66, accessoryType: 'scarf',
  },
  lipika: {
    name: 'Lipika', height: 1.64, build: 'female',
    skin: 0xdfc4b4, hair: 0xd0d4de, hairStyle: 'braid',
    top: 0x1e2024, topDetail: 0xc8a448, bottom: 0x181a1e, shoes: 0x181a1e,
    accessory: 0x1a1c20, accessoryType: 'scarf',
  },
};

// Clip names the game looks for inside GLB files (case-insensitive, fuzzy).
export const ANIM_NAMES = ['idle', 'run', 'sprint', 'jump', 'land', 'slide', 'dive',
  'ropeGrab', 'ropeSwing', 'ropeTransfer', 'fall', 'hit', 'victory'];

export const QUALITY = {
  low: { pixelRatio: 0.75, shadows: false, shadowSize: 512, particles: 0.35, texSize: 256, drawDist: 110, antialias: false, chunksAhead: 5 },
  medium: { pixelRatio: 1.0, shadows: true, shadowSize: 1024, particles: 0.7, texSize: 512, drawDist: 140, antialias: false, chunksAhead: 6 },
  high: { pixelRatio: 1.5, shadows: true, shadowSize: 2048, particles: 1.0, texSize: 1024, drawDist: 170, antialias: true, chunksAhead: 7 },
};
