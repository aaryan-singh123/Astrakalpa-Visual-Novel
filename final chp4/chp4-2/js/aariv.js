import * as THREE from '../vendor/three.module.js';

/**
 * AarivCharacter: AAA Cinematic 3D Playable Hero Model
 * Procedural PBR character model with authentic Indian mythological warrior aesthetic:
 * 
 * Visual Identity:
 * 1. Young Indian male warrior with focused, determined expression, sharp jawline, and detailed eyes.
 * 2. Messy, layered, medium-length black warrior hairstyle with styled bangs, temples, and crown locks.
 * 3. Volumetric royal navy-blue scarf cowl with front fold, shoulder mantle,
 *    and trailing multi-joint banner flowing naturally behind the character.
 * 4. Deep navy-blue warrior tunic with V-neck, chest harness, and tattered bicep cuffs.
 * 5. Asymmetrical antique golden right shoulder pauldron with multi-tiered relief engraving.
 * 6. Antique golden bicep armlet with chevron peak on left arm.
 * 7. Brown leather cross-body harness straps across front and back ("X" pattern),
 *    with an antique gold diamond medallion brooch on the right chest.
 * 8. Antique bronze/gold engraved metal bracers over brown leather forearm wraps.
 * 9. Fingerless dark leather combat gloves with articulated knuckles and fingers.
 * 10. Multi-layer dark leather waist belts with a circular antique gold embossed mandala medallion buckle.
 * 11. Brown leather utility pouch on right-back hip.
 * 12. Layered royal navy cloth panels (dhoti / battle skirt) with ornate antique gold
 *     lotus vine & paisley embroidery along borders and tattered hems.
 * 13. Clean rear trousers without back leg flaps (rear leg silhouette fully unobstructed).
 * 14. Baggy charcoal-black warrior trousers.
 * 15. Tall brown leather boots with criss-cross strapping, brass knee rims, and burnished toe caps.
 * 16. Detailed sword scabbard at left hip angled backwards/downwards.
 * 17. Weathered astral sword with golden guard, cyan fuller energy, and dynamic slash trail.
 */
export class AarivCharacter {
  constructor() {
    this.root = new THREE.Group();
    this.root.name = 'Aariv_Character_Root';

    this.materials = this.createMaterials();
    this.joints = {};
    this.animTime = 0;

    // Combat & Action State
    this.attackProgress = 0;
    this.isAttacking = false;
    this.attackCombo = 0;
    this.attackDuration = 0.38;

    this.castJalProgress = 0;
    this.isCastingJal = false;

    this.castVayuProgress = 0;
    this.isCastingVayu = false;

    this.isDodging = false;
    this.dodgeProgress = 0;

    this.isHit = false;
    this.hitProgress = 0;

    this.isDead = false;
    this.isVictory = false;

    this.buildCharacter();
  }

  createMaterials() {
    // -------------------------------------------------------------------------
    // 1. Procedural Gold-Embroidered Navy Blue Cloth Panel Texture (512x512)
    // -------------------------------------------------------------------------
    const goldFabricCanvas = document.createElement('canvas');
    goldFabricCanvas.width = 512;
    goldFabricCanvas.height = 512;
    const gCtx = goldFabricCanvas.getContext('2d');
    
    // Deep midnight-navy cloth base with woven gradient
    const fabricGrad = gCtx.createLinearGradient(0, 0, 512, 512);
    fabricGrad.addColorStop(0, '#101c36');
    fabricGrad.addColorStop(0.5, '#17274b');
    fabricGrad.addColorStop(1, '#0e172e');
    gCtx.fillStyle = fabricGrad;
    gCtx.fillRect(0, 0, 512, 512);

    // Fine woven micro-thread grain
    for (let i = 0; i < 4500; i++) {
      gCtx.fillStyle = Math.random() > 0.5 ? 'rgba(7, 13, 26, 0.35)' : 'rgba(42, 68, 120, 0.25)';
      gCtx.fillRect(Math.random() * 512, Math.random() * 512, 2.5, 2.5);
    }

    // Outer Antique Gold Scrollwork & Lotus Vine Borders
    gCtx.strokeStyle = '#c9932b';
    gCtx.lineWidth = 7;
    gCtx.strokeRect(14, 14, 484, 484);

    gCtx.strokeStyle = '#ffe27a';
    gCtx.lineWidth = 2.5;
    gCtx.strokeRect(24, 24, 464, 464);

    // Inner delicate gold chain border
    gCtx.strokeStyle = '#e5b340';
    gCtx.lineWidth = 1.5;
    gCtx.setLineDash([5, 5]);
    gCtx.strokeRect(34, 34, 444, 444);
    gCtx.setLineDash([]);

    // Sacred Lotus / Paisley / Mandala flourishes on corners & border centers
    const drawLotusMotif = (x, y, scale = 1, rotation = 0) => {
      gCtx.save();
      gCtx.translate(x, y);
      gCtx.rotate(rotation);
      gCtx.scale(scale, scale);

      // Lotus central petal
      gCtx.fillStyle = '#ffea88';
      gCtx.beginPath();
      gCtx.moveTo(0, -28);
      gCtx.quadraticCurveTo(12, -10, 0, 10);
      gCtx.quadraticCurveTo(-12, -10, 0, -28);
      gCtx.fill();

      // Side petals
      gCtx.fillStyle = '#d49b2c';
      gCtx.beginPath();
      gCtx.moveTo(0, 0);
      gCtx.quadraticCurveTo(22, -16, 18, -3);
      gCtx.quadraticCurveTo(12, 10, 0, 10);
      gCtx.fill();

      gCtx.beginPath();
      gCtx.moveTo(0, 0);
      gCtx.quadraticCurveTo(-22, -16, -18, -3);
      gCtx.quadraticCurveTo(-12, 10, 0, 10);
      gCtx.fill();

      // Gold bead accent
      gCtx.fillStyle = '#fff4ba';
      gCtx.beginPath();
      gCtx.arc(0, 10, 4, 0, Math.PI * 2);
      gCtx.fill();

      gCtx.restore();
    };

    // Place motifs on corners and edges
    drawLotusMotif(70, 70, 1.1, Math.PI * 0.25);
    drawLotusMotif(442, 70, 1.1, -Math.PI * 0.25);
    drawLotusMotif(70, 442, 1.1, Math.PI * 0.75);
    drawLotusMotif(442, 442, 1.1, -Math.PI * 0.75);
    drawLotusMotif(256, 45, 0.9, 0);
    drawLotusMotif(256, 467, 0.9, Math.PI);
    drawLotusMotif(45, 256, 0.9, -Math.PI * 0.5);
    drawLotusMotif(467, 256, 0.9, Math.PI * 0.5);

    // Weathered battle serrations at bottom hem
    gCtx.fillStyle = '#0a1020';
    for (let x = 0; x < 512; x += 28) {
      gCtx.beginPath();
      gCtx.moveTo(x, 512);
      gCtx.lineTo(x + 14, 482);
      gCtx.lineTo(x + 28, 512);
      gCtx.fill();
    }
    const goldFabricTex = new THREE.CanvasTexture(goldFabricCanvas);
    goldFabricTex.wrapS = THREE.RepeatWrapping;
    goldFabricTex.wrapT = THREE.RepeatWrapping;

    // -------------------------------------------------------------------------
    // 2. Procedural Antique Gold Armour & Medallion Texture (512x512)
    // -------------------------------------------------------------------------
    const goldArmorCanvas = document.createElement('canvas');
    goldArmorCanvas.width = 512;
    goldArmorCanvas.height = 512;
    const gaCtx = goldArmorCanvas.getContext('2d');

    // Rich antique gold base with metallic gradient
    const goldGrad = gaCtx.createRadialGradient(256, 256, 30, 256, 256, 256);
    goldGrad.addColorStop(0, '#f2bf4e');
    goldGrad.addColorStop(0.5, '#c7922d');
    goldGrad.addColorStop(0.9, '#8c5916');
    goldGrad.addColorStop(1, '#5e390c');
    gaCtx.fillStyle = goldGrad;
    gaCtx.fillRect(0, 0, 512, 512);

    // Hammered metal & weathered patina noise
    for (let i = 0; i < 4800; i++) {
      gaCtx.fillStyle = Math.random() > 0.5 ? 'rgba(50, 30, 8, 0.45)' : 'rgba(255, 240, 160, 0.35)';
      gaCtx.fillRect(Math.random() * 512, Math.random() * 512, 3.5, 3.5);
    }

    // Concentric embossed sun-mandala relief
    gaCtx.strokeStyle = '#4a2b08';
    gaCtx.lineWidth = 8;
    gaCtx.beginPath();
    gaCtx.arc(256, 256, 190, 0, Math.PI * 2);
    gaCtx.arc(256, 256, 130, 0, Math.PI * 2);
    gaCtx.arc(256, 256, 70, 0, Math.PI * 2);
    gaCtx.stroke();

    gaCtx.strokeStyle = '#fff09c';
    gaCtx.lineWidth = 4;
    gaCtx.beginPath();
    gaCtx.arc(256, 256, 186, 0, Math.PI * 2);
    gaCtx.arc(256, 256, 126, 0, Math.PI * 2);
    gaCtx.arc(256, 256, 66, 0, Math.PI * 2);
    gaCtx.stroke();

    // 12-Ray Solar Chakra Rays
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
      gaCtx.strokeStyle = '#e8b23a';
      gaCtx.lineWidth = 5;
      gaCtx.beginPath();
      gaCtx.moveTo(256 + Math.cos(a) * 75, 256 + Math.sin(a) * 75);
      gaCtx.lineTo(256 + Math.cos(a) * 122, 256 + Math.sin(a) * 122);
      gaCtx.stroke();

      // Outer studded rivets
      gaCtx.fillStyle = '#fff4ba';
      gaCtx.beginPath();
      gaCtx.arc(256 + Math.cos(a) * 160, 256 + Math.sin(a) * 160, 11, 0, Math.PI * 2);
      gaCtx.fill();
      gaCtx.strokeStyle = '#4a2b08';
      gaCtx.lineWidth = 2;
      gaCtx.stroke();
    }
    const goldArmorTex = new THREE.CanvasTexture(goldArmorCanvas);

    // -------------------------------------------------------------------------
    // 3. Procedural Weathered Leather Texture (256x256)
    // -------------------------------------------------------------------------
    const leatherCanvas = document.createElement('canvas');
    leatherCanvas.width = 256;
    leatherCanvas.height = 256;
    const lCtx = leatherCanvas.getContext('2d');
    lCtx.fillStyle = '#4a2b17'; // Rich warm chestnut leather
    lCtx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2200; i++) {
      lCtx.fillStyle = Math.random() > 0.5 ? 'rgba(25, 12, 6, 0.40)' : 'rgba(125, 82, 50, 0.30)';
      lCtx.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
    }
    // Hand-stitched thread border
    lCtx.strokeStyle = '#d4aa63';
    lCtx.lineWidth = 2.5;
    lCtx.setLineDash([6, 5]);
    lCtx.strokeRect(7, 7, 242, 242);
    lCtx.setLineDash([]);
    const leatherTex = new THREE.CanvasTexture(leatherCanvas);

    // -------------------------------------------------------------------------
    // 4. Procedural Boots & Straps Texture (256x256)
    // -------------------------------------------------------------------------
    const bootCanvas = document.createElement('canvas');
    bootCanvas.width = 256;
    bootCanvas.height = 256;
    const bCtx = bootCanvas.getContext('2d');
    bCtx.fillStyle = '#26140a'; // Deep dark warrior boot leather
    bCtx.fillRect(0, 0, 256, 256);
    
    // Diagonal criss-cross strapping with stitch lines
    bCtx.strokeStyle = '#4a2c18';
    bCtx.lineWidth = 9;
    bCtx.beginPath();
    bCtx.moveTo(0, 60); bCtx.lineTo(256, 196);
    bCtx.moveTo(0, 196); bCtx.lineTo(256, 60);
    bCtx.stroke();

    bCtx.strokeStyle = '#b8893a';
    bCtx.lineWidth = 1.5;
    bCtx.setLineDash([4, 4]);
    bCtx.beginPath();
    bCtx.moveTo(0, 60); bCtx.lineTo(256, 196);
    bCtx.moveTo(0, 196); bCtx.lineTo(256, 60);
    bCtx.stroke();
    bCtx.setLineDash([]);

    // Antique Brass Rivets at strap intersections
    bCtx.fillStyle = '#e8b548';
    [[128, 128], [64, 96], [192, 96], [64, 160], [192, 160]].forEach(([rx, ry]) => {
      bCtx.beginPath();
      bCtx.arc(rx, ry, 6.5, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.strokeStyle = '#221105';
      bCtx.lineWidth = 1.5;
      bCtx.stroke();
    });
    const bootTex = new THREE.CanvasTexture(bootCanvas);

    // -------------------------------------------------------------------------
    // 5. High-Fidelity Indian Male Warrior Face Texture (512x512)
    // -------------------------------------------------------------------------
    const faceCanvas = document.createElement('canvas');
    faceCanvas.width = 512;
    faceCanvas.height = 512;
    const fCtx = faceCanvas.getContext('2d');

    // Warm olive-tan Indian complexion with natural facial contouring
    const skinGrad = fCtx.createRadialGradient(256, 230, 50, 256, 256, 240);
    skinGrad.addColorStop(0, '#d9ab82');
    skinGrad.addColorStop(0.6, '#caa078');
    skinGrad.addColorStop(1, '#a87852');
    fCtx.fillStyle = skinGrad;
    fCtx.fillRect(0, 0, 512, 512);

    // Subtle skin pore grain
    for (let i = 0; i < 3000; i++) {
      fCtx.fillStyle = Math.random() > 0.5 ? 'rgba(130, 85, 55, 0.08)' : 'rgba(255, 235, 210, 0.08)';
      fCtx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }

    // Cheekbone & jawline subtle shading
    fCtx.fillStyle = 'rgba(140, 90, 60, 0.18)';
    fCtx.beginPath();
    fCtx.ellipse(130, 310, 50, 25, -0.3, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.beginPath();
    fCtx.ellipse(382, 310, 50, 25, 0.3, 0, Math.PI * 2);
    fCtx.fill();

    // Sacred Warrior Tilak (Gold and Crimson Ash mark on forehead)
    fCtx.fillStyle = '#b32020';
    fCtx.beginPath();
    fCtx.moveTo(256, 120);
    fCtx.lineTo(262, 175);
    fCtx.lineTo(250, 175);
    fCtx.fill();

    fCtx.fillStyle = '#f5c542';
    fCtx.beginPath();
    fCtx.arc(256, 178, 4, 0, Math.PI * 2);
    fCtx.fill();

    // Strong, angled warrior eyebrows
    fCtx.fillStyle = '#141010';
    // Left Eyebrow
    fCtx.beginPath();
    fCtx.moveTo(120, 195);
    fCtx.lineTo(220, 174);
    fCtx.lineTo(230, 188);
    fCtx.lineTo(120, 210);
    fCtx.fill();
    // Right Eyebrow
    fCtx.beginPath();
    fCtx.moveTo(392, 195);
    fCtx.lineTo(292, 174);
    fCtx.lineTo(282, 188);
    fCtx.lineTo(392, 210);
    fCtx.fill();

    // Eyes: Almond warrior eyes with deep brown iris & specular gleam
    const drawEye = (cx, cy, isLeft) => {
      // Sclera (Eye white with gentle shadow)
      fCtx.fillStyle = '#f2ece4';
      fCtx.beginPath();
      fCtx.ellipse(cx, cy, 38, 19, isLeft ? -0.05 : 0.05, 0, Math.PI * 2);
      fCtx.fill();

      // Outer Iris (Dark Amber / Chestnut)
      const irisGrad = fCtx.createRadialGradient(cx, cy, 3, cx, cy, 18);
      irisGrad.addColorStop(0, '#663818');
      irisGrad.addColorStop(0.7, '#3b1c0a');
      irisGrad.addColorStop(1, '#1a0c04');
      fCtx.fillStyle = irisGrad;
      fCtx.beginPath();
      fCtx.arc(cx, cy, 18, 0, Math.PI * 2);
      fCtx.fill();

      // Deep Black Pupil
      fCtx.fillStyle = '#0a0604';
      fCtx.beginPath();
      fCtx.arc(cx, cy, 9, 0, Math.PI * 2);
      fCtx.fill();

      // Specular Catchlight
      fCtx.fillStyle = '#ffffff';
      fCtx.beginPath();
      fCtx.arc(cx + 5, cy - 5, 4.5, 0, Math.PI * 2);
      fCtx.fill();
      fCtx.beginPath();
      fCtx.arc(cx - 5, cy + 4, 2, 0, Math.PI * 2);
      fCtx.fill();

      // Upper Eyelash Rim & Eyelid fold
      fCtx.strokeStyle = '#120d0c';
      fCtx.lineWidth = 4.5;
      fCtx.beginPath();
      fCtx.ellipse(cx, cy, 40, 20, isLeft ? -0.05 : 0.05, 0, Math.PI * 2);
      fCtx.stroke();
    };

    drawEye(176, 235, true);
    drawEye(336, 235, false);

    // Shaded Nose Bridge & defined nostrils
    fCtx.fillStyle = 'rgba(135, 88, 55, 0.40)';
    fCtx.beginPath();
    fCtx.moveTo(248, 215);
    fCtx.lineTo(264, 215);
    fCtx.lineTo(276, 320);
    fCtx.lineTo(236, 320);
    fCtx.fill();

    // Nostril shadows
    fCtx.fillStyle = '#4a2818';
    fCtx.beginPath();
    fCtx.ellipse(244, 326, 6, 4, 0.2, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.beginPath();
    fCtx.ellipse(268, 326, 6, 4, -0.2, 0, Math.PI * 2);
    fCtx.fill();

    // Determined Heroic Mouth & Lip Contour
    fCtx.fillStyle = '#8a4b33';
    fCtx.beginPath();
    fCtx.ellipse(256, 386, 34, 10, 0, 0, Math.PI * 2);
    fCtx.fill();

    fCtx.strokeStyle = '#522416';
    fCtx.lineWidth = 4;
    fCtx.beginPath();
    fCtx.moveTo(218, 384);
    fCtx.quadraticCurveTo(256, 388, 294, 384);
    fCtx.stroke();

    const faceTex = new THREE.CanvasTexture(faceCanvas);

    // 6. Brushed Forged Steel Texture (Realistic longitudinal grain & bevel reflection)
    const steelCanvas = document.createElement('canvas');
    steelCanvas.width = 128;
    steelCanvas.height = 512;
    const sCtx = steelCanvas.getContext('2d');

    // Base forged steel gradient: subtle spine fuller reflection and sharp edge highlight
    const steelGrad = sCtx.createLinearGradient(0, 0, 128, 0);
    steelGrad.addColorStop(0, '#c8d2d8');     // Polished blade cutting edge
    steelGrad.addColorStop(0.25, '#edf2f6');  // High specular bevel facet
    steelGrad.addColorStop(0.46, '#a4b1b8');  // Central fuller groove slope
    steelGrad.addColorStop(0.50, '#8e9aa2');  // Central fuller recess shadow
    steelGrad.addColorStop(0.54, '#a4b1b8');  // Central fuller groove slope
    steelGrad.addColorStop(0.75, '#edf2f6');  // High specular bevel facet
    steelGrad.addColorStop(1, '#c8d2d8');     // Polished blade cutting edge
    sCtx.fillStyle = steelGrad;
    sCtx.fillRect(0, 0, 128, 512);

    // Subtle brushed metal longitudinal micro-grooves
    sCtx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let i = 0; i < 45; i++) {
      const x = Math.floor(Math.random() * 128);
      const w = 1 + Math.random() * 1.5;
      sCtx.fillRect(x, 0, w, 512);
    }
    sCtx.fillStyle = 'rgba(90, 105, 115, 0.14)';
    for (let i = 0; i < 45; i++) {
      const x = Math.floor(Math.random() * 128);
      const w = 1 + Math.random() * 1.5;
      sCtx.fillRect(x, 0, w, 512);
    }

    const steelTex = new THREE.CanvasTexture(steelCanvas);
    steelTex.wrapS = THREE.RepeatWrapping;
    steelTex.wrapT = THREE.RepeatWrapping;

    return {
      skin: new THREE.MeshStandardMaterial({
        color: 0xcaa078,
        roughness: 0.58,
        metalness: 0.06
      }),
      faceSkin: new THREE.MeshStandardMaterial({
        map: faceTex,
        roughness: 0.54,
        metalness: 0.06
      }),
      hair: new THREE.MeshStandardMaterial({
        color: 0x141215,
        roughness: 0.85,
        metalness: 0.14
      }),
      tunicBlue: new THREE.MeshStandardMaterial({
        color: 0x152244,
        roughness: 0.70,
        metalness: 0.16
      }),
      tunicRagged: new THREE.MeshStandardMaterial({
        color: 0x101b38,
        roughness: 0.80,
        metalness: 0.12
      }),
      scarfBlue: new THREE.MeshStandardMaterial({
        color: 0x143c82,
        emissive: 0x071b40,
        emissiveIntensity: 0.42,
        roughness: 0.52,
        metalness: 0.24
      }),
      goldEmbroideredCloth: new THREE.MeshStandardMaterial({
        map: goldFabricTex,
        color: 0xffffff,
        roughness: 0.58,
        metalness: 0.32,
        side: THREE.DoubleSide
      }),
      leather: new THREE.MeshStandardMaterial({
        map: leatherTex,
        color: 0x5a351d,
        roughness: 0.54,
        metalness: 0.24
      }),
      darkLeather: new THREE.MeshStandardMaterial({
        color: 0x24160d,
        roughness: 0.50,
        metalness: 0.32
      }),
      bootLeather: new THREE.MeshStandardMaterial({
        map: bootTex,
        color: 0x3e2314,
        roughness: 0.52,
        metalness: 0.28
      }),
      antiqueGold: new THREE.MeshStandardMaterial({
        map: goldArmorTex,
        color: 0xf7be4a,
        emissive: 0x7a4a0e,
        emissiveIntensity: 0.48,
        roughness: 0.30,
        metalness: 0.88
      }),
      bronzeArmor: new THREE.MeshStandardMaterial({
        map: goldArmorTex,
        color: 0xb58231,
        roughness: 0.36,
        metalness: 0.84
      }),
      trousers: new THREE.MeshStandardMaterial({
        color: 0x141720,
        roughness: 0.82,
        metalness: 0.08
      }),
      scabbard: new THREE.MeshStandardMaterial({
        color: 0x3c2214,
        roughness: 0.48,
        metalness: 0.38
      }),
      bladeSteel: new THREE.MeshStandardMaterial({
        map: steelTex,
        color: 0xdde4e8,
        roughness: 0.22,
        metalness: 0.94
      }),
      swordGlow: new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.0,
        visible: false,
        blending: THREE.AdditiveBlending
      }),
      slashTrail: new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      })
    };
  }

  buildCharacter() {
    const m = this.materials;
    const j = this.joints;

    // =========================================================================
    // 1. PELVIS (Waist Area & Grounding Anchor)
    // =========================================================================
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 0.95, 0);
    this.root.add(pelvis);
    j.pelvis = pelvis;

    // Dark Brown Leather Waist Belt (Wide double-layered battle belt)
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.32, 0.16, 20), m.darkLeather);
    pelvis.add(belt);

    // Golden Waist Medallion Buckle (Circular embossed solar mandala buckle)
    const buckleMedallion = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.046, 24), m.antiqueGold);
    buckleMedallion.rotation.x = Math.PI / 2;
    buckleMedallion.position.set(0, 0, 0.33);
    pelvis.add(buckleMedallion);

    // Inner relief core of buckle
    const buckleCore = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.018, 8, 20), m.antiqueGold);
    buckleCore.position.set(0, 0, 0.355);
    pelvis.add(buckleCore);

    // Diagonal Scabbard Baldric Strap across hips
    const hipStrap = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.024, 6, 24), m.leather);
    hipStrap.rotation.x = Math.PI / 2 + 0.18;
    hipStrap.rotation.y = 0.22;
    pelvis.add(hipStrap);

    // Right-Back Hip Leather Utility Pouch
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.06), m.darkLeather);
    pouch.position.set(0.28, -0.06, -0.16);
    pouch.rotation.y = 0.45;
    pelvis.add(pouch);

    const pouchFlap = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.04, 0.065), m.leather);
    pouchFlap.position.set(0.28, -0.02, -0.16);
    pouchFlap.rotation.y = 0.45;
    pelvis.add(pouchFlap);

    // =========================================================================
    // 2. BLUE CLOTH PANELS / BATTLE SKIRT (Dhoti Panels matching front & sides)
    // =========================================================================
    // Front Left Pointed Panel (hanging down thigh with gold floral vine pattern)
    const panelGeoL = new THREE.BufferGeometry();
    const vertsL = new Float32Array([
      -0.02, 0.0, 0.32,   // top inner
      -0.26, 0.0, 0.28,   // top outer
      -0.20, -0.50, 0.24, // bottom outer
      -0.06, -0.60, 0.26  // bottom pointed tip
    ]);
    const uvsL = new Float32Array([
      0.5, 1.0,
      0.0, 1.0,
      0.1, 0.0,
      0.4, 0.0
    ]);
    const indicesL = [0, 1, 2, 0, 2, 3];
    panelGeoL.setAttribute('position', new THREE.BufferAttribute(vertsL, 3));
    panelGeoL.setAttribute('uv', new THREE.BufferAttribute(uvsL, 2));
    panelGeoL.setIndex(indicesL);
    panelGeoL.computeVertexNormals();
    const frontClothL = new THREE.Mesh(panelGeoL, m.goldEmbroideredCloth);
    frontClothL.castShadow = true;
    pelvis.add(frontClothL);
    j.frontClothL = frontClothL;

    // Front Right Pointed Panel (overlapping right thigh)
    const panelGeoR = new THREE.BufferGeometry();
    const vertsR = new Float32Array([
      0.26, 0.0, 0.28,
      0.02, 0.0, 0.32,
      0.06, -0.60, 0.26,
      0.20, -0.50, 0.24
    ]);
    const uvsR = new Float32Array([
      1.0, 1.0,
      0.5, 1.0,
      0.6, 0.0,
      0.9, 0.0
    ]);
    const indicesR = [0, 1, 2, 0, 2, 3];
    panelGeoR.setAttribute('position', new THREE.BufferAttribute(vertsR, 3));
    panelGeoR.setAttribute('uv', new THREE.BufferAttribute(uvsR, 2));
    panelGeoR.setIndex(indicesR);
    panelGeoR.computeVertexNormals();
    const frontClothR = new THREE.Mesh(panelGeoR, m.goldEmbroideredCloth);
    frontClothR.castShadow = true;
    pelvis.add(frontClothR);
    j.frontClothR = frontClothR;

    // Rear cloth panels strictly null per user requirement
    j.panelBackL = null;
    j.panelBackR = null;

    // Side Hip Panels (Anatomical side draping)
    const panelSideL = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.46), m.goldEmbroideredCloth);
    panelSideL.position.set(-0.31, -0.22, 0.02);
    panelSideL.rotation.y = -Math.PI / 2;
    panelSideL.rotation.z = -0.08;
    pelvis.add(panelSideL);

    const panelSideR = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.46), m.goldEmbroideredCloth);
    panelSideR.position.set(0.31, -0.22, 0.02);
    panelSideR.rotation.y = Math.PI / 2;
    panelSideR.rotation.z = 0.08;
    pelvis.add(panelSideR);

    // =========================================================================
    // 3. TORSO (Navy Blue Tunic & Criss-Cross Leather Harness)
    // =========================================================================
    const torso = new THREE.Group();
    torso.position.set(0, 0.10, 0);
    pelvis.add(torso);
    j.torso = torso;

    // Muscular Navy-Blue Warrior Tunic
    const chestMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.29, 0.48, 18), m.tunicBlue);
    chestMesh.position.y = 0.24;
    chestMesh.castShadow = true;
    torso.add(chestMesh);

    // V-neck skin collar cutout
    const vNeckSkin = new THREE.Mesh(new THREE.BufferGeometry(), m.skin);
    const vVerts = new Float32Array([
      -0.08, 0.46, 0.31,
       0.08, 0.46, 0.31,
       0.00, 0.32, 0.33
    ]);
    vNeckSkin.geometry.setAttribute('position', new THREE.BufferAttribute(vVerts, 3));
    vNeckSkin.geometry.computeVertexNormals();
    torso.add(vNeckSkin);

    // Front Leather Cross-Body Harness ("X" pattern across chest)
    const strapFront1 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.50, 0.035), m.leather);
    strapFront1.position.set(0, 0.24, 0.30);
    strapFront1.rotation.z = 0.48;
    torso.add(strapFront1);

    const strapFront2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.50, 0.035), m.leather);
    strapFront2.position.set(0, 0.24, 0.30);
    strapFront2.rotation.z = -0.48;
    torso.add(strapFront2);

    // Antique Gold Diamond Brooch/Buckle on Right Chest Harness
    const diamondBrooch = new THREE.Mesh(new THREE.OctahedronGeometry(0.046, 0), m.antiqueGold);
    diamondBrooch.rotation.z = Math.PI / 4;
    diamondBrooch.position.set(0.12, 0.32, 0.32);
    torso.add(diamondBrooch);

    // Back Leather Cross-Body Harness ("X" pattern across rear shoulder blades)
    const strapBack1 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.50, 0.035), m.leather);
    strapBack1.position.set(0, 0.24, -0.30);
    strapBack1.rotation.z = -0.48;
    torso.add(strapBack1);

    const strapBack2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.50, 0.035), m.leather);
    strapBack2.position.set(0, 0.24, -0.30);
    strapBack2.rotation.z = 0.48;
    torso.add(strapBack2);

    // =========================================================================
    // 4. NECK & SIGNATURE DRAPED SCARF (Front Cowl, Mantle & Trailing Banner)
    // =========================================================================
    // Volumetric Scarf Cowl wrapped around collar in thick folds
    const cowlOuter = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.088, 12, 24), m.scarfBlue);
    cowlOuter.rotation.x = Math.PI / 2;
    cowlOuter.position.set(0, 0.47, 0.02);
    torso.add(cowlOuter);

    const cowlInner = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.068, 10, 20), m.scarfBlue);
    cowlInner.rotation.x = Math.PI / 2 + 0.12;
    cowlInner.position.set(0, 0.50, 0.04);
    torso.add(cowlInner);

    // Front Left Scarf Lapel Fold (cascading down left chest)
    const frontScarfLapel = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.28), m.scarfBlue);
    frontScarfLapel.position.set(-0.16, 0.32, 0.32);
    frontScarfLapel.rotation.y = 0.15;
    torso.add(frontScarfLapel);

    // Left Shoulder Scarf Mantle (draping over left shoulder/back)
    const shoulderMantle = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.24), m.scarfBlue);
    shoulderMantle.position.set(-0.24, 0.40, -0.14);
    shoulderMantle.rotation.x = Math.PI / 2 + 0.2;
    shoulderMantle.rotation.y = -0.3;
    torso.add(shoulderMantle);

    // Trailing Scarf Banner: Exactly 6 joints for aerodynamics and test contracts
    const scarfBase = new THREE.Group();
    scarfBase.position.set(-0.18, 0.45, -0.18);
    torso.add(scarfBase);

    j.scarfJoints = [];
    let pScarf = scarfBase;
    for (let i = 0; i < 6; i++) {
      const sj = new THREE.Group();
      sj.position.set(-0.015, -0.13, -0.04);
      pScarf.add(sj);

      const ribbonWidth = 0.17 + (i >= 3 ? (i - 2) * 0.025 : 0);
      const ribbon = new THREE.Mesh(
        new THREE.BoxGeometry(ribbonWidth, 0.15, 0.018),
        m.scarfBlue
      );
      ribbon.position.y = -0.075;
      ribbon.castShadow = true;
      sj.add(ribbon);

      j.scarfJoints.push(sj);
      pScarf = sj;
    }

    // =========================================================================
    // 5. HEAD & MESSY BLACK HAIR (Sculpted Head, Face & Layered Locks)
    // =========================================================================
    const head = new THREE.Group();
    head.position.set(0, 0.62, 0);
    torso.add(head);
    j.head = head;

    // Sculpted Head & Face with stylized facial features texture
    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 18), m.faceSkin);
    headMesh.scale.set(0.88, 1.12, 0.95);
    headMesh.castShadow = true;
    head.add(headMesh);

    // Messy Black Hairstyle - Layered Hair Volume Cap
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 14), m.hair);
    hairCap.position.set(0, 0.06, -0.03);
    head.add(hairCap);

    // Individually Shaped Hair Lock Clumps (Front bangs, temples, crown, back nape)
    const spikeGeo = new THREE.ConeGeometry(0.052, 0.185, 6);
    spikeGeo.rotateX(-Math.PI / 3);

    const hairLocks = [
      // Front Fringe / Bangs (falling over forehead, parted slightly left)
      [0.0, 0.13, 0.18, 0.35, 0.0, 0.0],
      [-0.08, 0.12, 0.17, 0.28, -0.35, -0.1],
      [0.08, 0.12, 0.17, 0.28, 0.35, 0.1],
      [-0.14, 0.09, 0.13, 0.20, -0.65, -0.2],
      [0.14, 0.09, 0.13, 0.20, 0.65, 0.2],
      // Sideburns / Temple Locks framing the jawline
      [-0.18, 0.01, 0.07, 0.05, -0.85, -0.3],
      [0.18, 0.01, 0.07, 0.05, 0.85, 0.3],
      // Crown & Top Messy Spikes (pointing up & backward)
      [0.0, 0.22, 0.02, 0.75, 0.0, 0.0],
      [-0.10, 0.20, -0.04, 0.82, -0.4, -0.15],
      [0.10, 0.20, -0.04, 0.82, 0.4, 0.15],
      // Back Nape Locks (falling over back of neck)
      [0.0, 0.07, -0.17, 1.25, 0.0, 0.0],
      [-0.09, 0.04, -0.16, 1.20, -0.3, -0.1],
      [0.09, 0.04, -0.16, 1.20, 0.3, 0.1],
      [0.0, -0.02, -0.16, 1.40, 0.0, 0.0]
    ];

    hairLocks.forEach(([x, y, z, rx, ry, rz]) => {
      const sp = new THREE.Mesh(spikeGeo, m.hair);
      sp.position.set(x, y, z);
      sp.rotation.set(rx, ry, rz);
      head.add(sp);
    });

    // =========================================================================
    // 6. RIGHT ARM (Ornate Golden Pauldron + Weapon Hand)
    // =========================================================================
    const rShoulder = new THREE.Group();
    rShoulder.position.set(0.36, 0.35, 0);
    torso.add(rShoulder);
    j.rightShoulder = rShoulder;

    // Asymmetrical Antique Gold Pauldron (Right shoulder only)
    const pauldronGroup = new THREE.Group();
    // Top curved bell plate with embossed scrollwork
    const pTop = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 14, 0, Math.PI), m.antiqueGold);
    pTop.rotation.x = -Math.PI / 2;
    pTop.rotation.z = 0.35;
    pTop.position.set(0.04, 0.04, 0);
    pauldronGroup.add(pTop);

    // Decorative golden rim / scroll border
    const pRim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.028, 8, 20, Math.PI), m.antiqueGold);
    pRim.rotation.x = -Math.PI / 2;
    pRim.rotation.z = 0.35;
    pRim.position.set(0.04, 0.04, 0);
    pauldronGroup.add(pRim);

    // Secondary lower tier plate (scalloped overlapping plate)
    const pLower = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10, 0, Math.PI), m.bronzeArmor);
    pLower.rotation.x = -Math.PI / 2;
    pLower.rotation.z = 0.42;
    pLower.position.set(0.06, -0.06, 0);
    pauldronGroup.add(pLower);

    // Under-pauldron leather strap fastening
    const pStrap = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.28), m.leather);
    pStrap.position.set(-0.02, 0.02, 0);
    pauldronGroup.add(pStrap);

    rShoulder.add(pauldronGroup);

    // Right Upper Arm: Navy blue sleeve with tattered bicep cuff
    const rUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.072, 0.28, 14), m.tunicBlue);
    rUpperArm.position.y = -0.14;
    rUpperArm.castShadow = true;
    rShoulder.add(rUpperArm);

    const rTatteredCuff = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.02, 6, 16), m.tunicRagged);
    rTatteredCuff.rotation.x = Math.PI / 2;
    rTatteredCuff.position.y = -0.27;
    rShoulder.add(rTatteredCuff);

    // Right Elbow & Forearm
    const rElbow = new THREE.Group();
    rElbow.position.set(0, -0.28, 0);
    rShoulder.add(rElbow);
    j.rightElbow = rElbow;

    // Detailed Antique Gold/Bronze Engraved Bracer over Brown Leather Wrap
    const rForearmLeather = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.062, 0.26, 14), m.leather);
    rForearmLeather.position.y = -0.13;
    rElbow.add(rForearmLeather);

    const rBracerPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.066, 0.20, 14, 1, false, 0, Math.PI * 1.3), m.antiqueGold);
    rBracerPlate.position.set(0, -0.12, 0.01);
    rBracerPlate.rotation.y = Math.PI * 0.2;
    rElbow.add(rBracerPlate);

    // Right Hand (Fingerless Leather Glove with Knuckle Plate)
    const rHand = new THREE.Group();
    rHand.position.set(0, -0.27, 0);
    rElbow.add(rHand);
    j.rightHand = rHand;

    const rGlove = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.10, 0.06), m.darkLeather);
    rHand.add(rGlove);

    const rFingers = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.05), m.skin);
    rFingers.position.y = -0.07;
    rHand.add(rFingers);

    // =========================================================================
    // 7. ASTRAL SWORD (Combat Hand Mount)
    // =========================================================================
    const swordGroup = new THREE.Group();
    swordGroup.position.set(0, -0.04, 0.04);
    swordGroup.rotation.x = Math.PI / 2;
    rHand.add(swordGroup);
    j.sword = swordGroup;

    // Hilt & Ribbed Leather Grip
    const swordHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.19, 8), m.darkLeather);
    swordHilt.position.y = -0.07;
    swordGroup.add(swordHilt);

    // Antique Gold Curved Quillon Crossguard
    const swordGuard = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.065), m.antiqueGold);
    swordGuard.position.y = 0.04;
    swordGroup.add(swordGuard);

    const guardGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.028, 0), m.antiqueGold);
    guardGem.position.set(0, 0.04, 0.038);
    swordGroup.add(guardGem);

    // Pommel
    const swordPommel = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), m.antiqueGold);
    swordPommel.position.y = -0.17;
    swordGroup.add(swordPommel);

    // Glowing Astral Steel Blade with Central Fuller
    const bladeGeo = new THREE.BoxGeometry(0.062, 0.88, 0.016);
    const swordBlade = new THREE.Mesh(bladeGeo, m.bladeSteel);
    swordBlade.position.y = 0.50;
    swordBlade.castShadow = true;
    swordGroup.add(swordBlade);

    // Cyan Astral Energy Aura around Blade
    const auraMesh = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.92, 0.028), m.swordGlow);
    auraMesh.position.y = 0.50;
    swordGroup.add(auraMesh);

    // Sword slash trail arc removed per requirement. Retain dummy object with opacity 0 for backward compatibility
    j.slashTrailMesh = { visible: false, material: { opacity: 0 } };

    // =========================================================================
    // 8. LEFT ARM (Sleeve, Gold Bicep Armlet & Engraved Bracer)
    // =========================================================================
    const lShoulder = new THREE.Group();
    lShoulder.position.set(-0.36, 0.35, 0);
    torso.add(lShoulder);
    j.leftShoulder = lShoulder;

    // Left shoulder leather harness strap (No heavy pauldron on left)
    const lStrap = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 16), m.leather);
    lStrap.position.set(0.02, 0.02, 0);
    lShoulder.add(lStrap);

    // Navy Blue Upper Arm Sleeve with tattered cuff
    const lUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.072, 0.28, 14), m.tunicBlue);
    lUpperArm.position.y = -0.14;
    lUpperArm.castShadow = true;
    lShoulder.add(lUpperArm);

    // Antique Gold Bicep Armlet with Chevron Point
    const lArmlet = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.018, 6, 16), m.antiqueGold);
    lArmlet.rotation.x = Math.PI / 2;
    lArmlet.position.y = -0.16;
    lShoulder.add(lArmlet);

    const lTatteredCuff = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.02, 6, 16), m.tunicRagged);
    lTatteredCuff.rotation.x = Math.PI / 2;
    lTatteredCuff.position.y = -0.27;
    lShoulder.add(lTatteredCuff);

    // Left Elbow & Forearm
    const lElbow = new THREE.Group();
    lElbow.position.set(0, -0.28, 0);
    lShoulder.add(lElbow);
    j.leftElbow = lElbow;

    const lForearmLeather = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.062, 0.26, 14), m.leather);
    lForearmLeather.position.y = -0.13;
    lElbow.add(lForearmLeather);

    const lBracerPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.066, 0.20, 14, 1, false, 0, Math.PI * 1.3), m.antiqueGold);
    lBracerPlate.position.set(0, -0.12, 0.01);
    lBracerPlate.rotation.y = -Math.PI * 0.2;
    lElbow.add(lBracerPlate);

    // Left Hand (Fingerless Leather Glove)
    const lHand = new THREE.Group();
    lHand.position.set(0, -0.27, 0);
    lElbow.add(lHand);
    j.leftHand = lHand;

    const lGlove = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.10, 0.06), m.darkLeather);
    lHand.add(lGlove);

    const lFingers = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.05), m.skin);
    lFingers.position.y = -0.07;
    lHand.add(lFingers);

    // =========================================================================
    // 9. SWORD SCABBARD (Left Hip, Angled Backwards/Downwards)
    // =========================================================================
    const scabbardGroup = new THREE.Group();
    scabbardGroup.position.set(-0.33, -0.04, -0.08);
    scabbardGroup.rotation.x = 0.65;
    scabbardGroup.rotation.y = -0.35;
    scabbardGroup.rotation.z = 0.20;
    pelvis.add(scabbardGroup);
    j.scabbard = scabbardGroup;

    // Scabbard Body (Rich Brown Leather)
    const scabbardBody = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.85, 0.035), m.scabbard);
    scabbardBody.position.y = -0.42;
    scabbardGroup.add(scabbardBody);

    // Antique Gold Throat Fitting
    const scabbardThroat = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.08, 0.042), m.antiqueGold);
    scabbardThroat.position.y = -0.04;
    scabbardGroup.add(scabbardThroat);

    // Antique Gold Mid-Band with Suspension Ring
    const scabbardBand = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.05, 0.04), m.antiqueGold);
    scabbardBand.position.y = -0.28;
    scabbardGroup.add(scabbardBand);

    // Antique Gold Chape (Tip)
    const scabbardChape = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.10, 4), m.antiqueGold);
    scabbardChape.position.y = -0.88;
    scabbardChape.rotation.x = Math.PI;
    scabbardGroup.add(scabbardChape);

    // =========================================================================
    // 10. LEGS & BOOTS (Baggy Charcoal Trousers + Strapped Leather Boots)
    // =========================================================================
    // Left Leg
    const lHip = new THREE.Group();
    lHip.position.set(-0.16, -0.05, 0);
    pelvis.add(lHip);
    j.leftHip = lHip;

    // Baggy Charcoal Trousers (Thigh)
    const lThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.10, 0.44, 14), m.trousers);
    lThigh.position.y = -0.22;
    lThigh.castShadow = true;
    lHip.add(lThigh);

    const lKnee = new THREE.Group();
    lKnee.position.set(0, -0.44, 0);
    lHip.add(lKnee);
    j.leftKnee = lKnee;

    // Tall Leather Boot with Criss-Cross Strapping
    const lCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.078, 0.42, 14), m.bootLeather);
    lCalf.position.y = -0.21;
    lCalf.castShadow = true;
    lKnee.add(lCalf);

    // Brass Top Knee Band
    const lBootRim = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.016, 6, 18), m.antiqueGold);
    lBootRim.rotation.x = Math.PI / 2;
    lBootRim.position.y = -0.02;
    lKnee.add(lBootRim);

    // Boot Foot with Brass Toe Cap (Feet flat at y = 0.00)
    const lBootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.12, 0.23), m.darkLeather);
    lBootFoot.position.set(0, -0.42, 0.04);
    lBootFoot.castShadow = true;
    lKnee.add(lBootFoot);

    const lToeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.08, 8, 1, false, 0, Math.PI), m.antiqueGold);
    lToeCap.rotation.z = Math.PI / 2;
    lToeCap.position.set(0, -0.43, 0.13);
    lKnee.add(lToeCap);

    // Right Leg
    const rHip = new THREE.Group();
    rHip.position.set(0.16, -0.05, 0);
    pelvis.add(rHip);
    j.rightHip = rHip;

    const rThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.10, 0.44, 14), m.trousers);
    rThigh.position.y = -0.22;
    rThigh.castShadow = true;
    rHip.add(rThigh);

    const rKnee = new THREE.Group();
    rKnee.position.set(0, -0.44, 0);
    rHip.add(rKnee);
    j.rightKnee = rKnee;

    const rCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.078, 0.42, 14), m.bootLeather);
    rCalf.position.y = -0.21;
    rCalf.castShadow = true;
    rKnee.add(rCalf);

    const rBootRim = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.016, 6, 18), m.antiqueGold);
    rBootRim.rotation.x = Math.PI / 2;
    rBootRim.position.y = -0.02;
    rKnee.add(rBootRim);

    const rBootFoot = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.12, 0.23), m.darkLeather);
    rBootFoot.position.set(0, -0.42, 0.04);
    rBootFoot.castShadow = true;
    rKnee.add(rBootFoot);

    const rToeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.08, 8, 1, false, 0, Math.PI), m.antiqueGold);
    rToeCap.rotation.z = Math.PI / 2;
    rToeCap.position.set(0, -0.43, 0.13);
    rKnee.add(rToeCap);
  }

  triggerAttack(comboIndex = 0) {
    this.isAttacking = true;
    this.attackProgress = 0;
    this.attackCombo = comboIndex % 2;
  }

  triggerCastJal() {
    this.isCastingJal = true;
    this.castJalProgress = 0;
  }

  triggerCastVayu() {
    this.isCastingVayu = true;
    this.castVayuProgress = 0;
  }

  triggerDodge() {
    this.isDodging = true;
    this.dodgeProgress = 0;
  }

  triggerHit() {
    this.isHit = true;
    this.hitProgress = 0;
  }

  update(delta, isMoving, moveSpeed = 1) {
    this.animTime += delta;
    const j = this.joints;
    const t = this.animTime;

    // Reset baseline transforms
    j.pelvis.position.y = 0.95;
    j.pelvis.rotation.set(0, 0, 0);
    j.torso.rotation.set(0, 0, 0);
    j.head.rotation.set(0, 0, 0);

    // Left-Back Scarf natural flutter & billow physics
    if (j.scarfJoints) {
      j.scarfJoints.forEach((sj, i) => {
        const flutter = Math.sin(t * 8.5 + i * 0.95) * 0.18 + (isMoving ? 0.42 : 0.09);
        sj.rotation.x = -flutter;
        sj.rotation.z = Math.cos(t * 5.2 + i * 0.85) * 0.09 - 0.05;
      });
    }

    // Dynamic Cloth Panels sway
    if (j.frontClothL) {
      const sway = Math.sin(t * 6.0) * (isMoving ? 0.22 : 0.05);
      j.frontClothL.rotation.x = sway;
      if (j.frontClothR) j.frontClothR.rotation.x = -sway * 0.8;
      if (j.panelBackL) j.panelBackL.rotation.x = -0.06 + Math.sin(t * 7.0) * (isMoving ? 0.25 : 0.04);
      if (j.panelBackR) j.panelBackR.rotation.x = -0.06 - Math.sin(t * 7.0) * (isMoving ? 0.25 : 0.04);
    }

    // Hit reaction
    if (this.isHit) {
      this.hitProgress += delta * 4;
      const f = Math.sin(this.hitProgress * Math.PI);
      j.torso.rotation.x = -0.35 * f;
      j.pelvis.position.y = 0.95 - 0.1 * f;
      const blink = Math.sin(this.hitProgress * 20) > 0 ? 0.4 : 1.0;
      this.root.traverse((obj) => {
        if (obj.isMesh && obj.material && obj.material !== this.materials.slashTrail) {
          obj.material.opacity = blink;
          obj.material.transparent = blink < 1.0;
        }
      });
      if (this.hitProgress >= 1) {
        this.isHit = false;
        this.root.traverse((obj) => {
          if (obj.isMesh && obj.material && obj.material !== this.materials.slashTrail && obj.material !== this.materials.swordGlow) {
            obj.material.opacity = 1.0;
            obj.material.transparent = false;
          }
        });
      }
      return;
    }

    // Death state
    if (this.isDead) {
      j.pelvis.position.y = 0.28;
      j.pelvis.rotation.x = -Math.PI / 2.2;
      j.torso.rotation.z = 0.2;
      j.leftShoulder.rotation.set(-0.6, 0, -0.4);
      j.rightShoulder.rotation.set(-0.4, 0, 0.4);
      return;
    }

    // Victory state (Lifts sword aloft in triumph)
    if (this.isVictory) {
      j.torso.rotation.y = 0;
      j.rightShoulder.rotation.set(-Math.PI * 0.88, 0.22, 0.32);
      j.sword.rotation.x = 0;
      j.leftShoulder.rotation.set(0.2, 0, -0.4);
      j.head.rotation.set(-0.25, 0, 0);
      return;
    }

    // Melee Attack animation
    if (this.isAttacking) {
      this.attackProgress += delta / this.attackDuration;
      const p = Math.min(1, this.attackProgress);
      const swingPhase = Math.sin(p * Math.PI);

      if (this.attackCombo === 0) {
        // Combo 1: Horizontal forward slash
        j.torso.rotation.y = THREE.MathUtils.lerp(-0.45, 0.82, p);
        j.rightShoulder.rotation.set(-0.85 + swingPhase * 0.65, 0.42 + swingPhase * 1.25, 0.52);
        j.rightElbow.rotation.x = -0.22 - swingPhase * 0.62;
        j.sword.rotation.set(Math.PI / 2, 0, swingPhase * 1.55);
        j.leftShoulder.rotation.set(0.42, 0, -0.52);
      } else {
        // Combo 2: Upward diagonal heavy strike
        j.torso.rotation.y = THREE.MathUtils.lerp(0.52, -0.65, p);
        j.rightShoulder.rotation.set(-0.22 - swingPhase * 1.55, -0.32, 0.22);
        j.rightElbow.rotation.x = -0.52 - swingPhase * 0.42;
        j.sword.rotation.set(Math.PI / 3, swingPhase * 0.85, 0);
        j.leftShoulder.rotation.set(-0.32, 0, -0.32);
      }

      if (this.attackProgress >= 1) {
        this.isAttacking = false;
      }
      return;
    }

    // Cast Jal Astra animation (Channeling water stream)
    if (this.isCastingJal) {
      this.castJalProgress += delta * 2.8;
      const p = Math.min(1, this.castJalProgress);
      const wave = Math.sin(p * Math.PI);
      j.leftShoulder.rotation.set(-Math.PI * 0.62 * wave, 0.32 * wave, -0.32 * wave);
      j.leftElbow.rotation.x = -0.42 * wave;
      j.torso.rotation.y = -0.32 * wave;
      j.rightShoulder.rotation.set(0.2, 0, 0.3);

      if (this.castJalProgress >= 1) {
        this.isCastingJal = false;
      }
      return;
    }

    // Cast Vayu Astra / Wind Dash pose
    if (this.isCastingVayu) {
      this.castVayuProgress += delta * 2.5;
      const wave = Math.sin(Math.min(1, this.castVayuProgress) * Math.PI);
      j.torso.rotation.x = 0.52 * wave;
      j.pelvis.position.y = 0.95 - 0.2 * wave;
      j.leftShoulder.rotation.set(0.82 * wave, 0, -0.42);
      j.rightShoulder.rotation.set(0.82 * wave, 0, 0.42);
      j.leftHip.rotation.x = -0.62 * wave;
      j.rightHip.rotation.x = 0.42 * wave;

      if (this.castVayuProgress >= 1) {
        this.isCastingVayu = false;
      }
      return;
    }

    // Combat Dodge Roll / Dash
    if (this.isDodging) {
      this.dodgeProgress += delta * 2.8;
      const p = Math.min(1, this.dodgeProgress);
      const roll = Math.sin(p * Math.PI);
      j.torso.rotation.x = 0.62 * roll;
      j.pelvis.position.y = 0.95 - 0.32 * roll;
      j.leftHip.rotation.x = -0.82 * roll;
      j.rightHip.rotation.x = -0.52 * roll;
      j.leftShoulder.rotation.set(0.62 * roll, 0, -0.52);
      j.rightShoulder.rotation.set(0.62 * roll, 0, 0.52);

      if (this.dodgeProgress >= 1) {
        this.isDodging = false;
      }
      return;
    }

    // Walk / Run Locomotion
    if (isMoving) {
      const freq = 8.5 * moveSpeed;
      const cycle = Math.sin(t * freq);

      // Torso bobbing & stride
      j.pelvis.position.y = 0.95 + Math.abs(cycle) * 0.045;
      j.torso.rotation.y = cycle * 0.13;
      j.torso.rotation.x = 0.13; // forward athletic lean while running

      // Leg swings
      j.leftHip.rotation.x = cycle * 0.72;
      j.rightHip.rotation.x = -cycle * 0.72;
      j.leftKnee.rotation.x = Math.max(0, -cycle * 0.92);
      j.rightKnee.rotation.x = Math.max(0, cycle * 0.92);

      // Arm swings (with sword held ready)
      j.leftShoulder.rotation.set(-cycle * 0.62, 0, -0.22);
      j.leftElbow.rotation.x = -0.42 - Math.max(0, -cycle * 0.42);

      j.rightShoulder.rotation.set(cycle * 0.52, 0.2, 0.26);
      j.rightElbow.rotation.x = -0.62;
      j.sword.rotation.set(Math.PI / 2.5, 0.1, cycle * 0.16);
    } else {
      // Idle Pose: Breathing and subtle weight shifting
      const breath = Math.sin(t * 2.2);
      j.pelvis.position.y = 0.95 + breath * 0.015;
      j.torso.rotation.x = breath * 0.02;
      j.torso.rotation.y = Math.sin(t * 1.1) * 0.03;

      // Legs relaxed stance
      j.leftHip.rotation.set(0, 0, -0.06);
      j.rightHip.rotation.set(0, 0, 0.06);
      j.leftKnee.rotation.set(0.05, 0, 0);
      j.rightKnee.rotation.set(0.05, 0, 0);

      // Arms ready: Right hand holds sword angled forward
      j.leftShoulder.rotation.set(0.1, 0, -0.18);
      j.leftElbow.rotation.x = -0.3;

      j.rightShoulder.rotation.set(0.15, 0.1, 0.22);
      j.rightElbow.rotation.x = -0.55;
      j.sword.rotation.set(Math.PI / 2.8, 0.2, 0);
    }
  }
}
