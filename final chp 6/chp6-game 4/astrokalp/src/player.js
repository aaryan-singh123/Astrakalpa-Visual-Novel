/**
 * ASTROKALP — Awaken the Five Astras
 * Fully Volumetric 3D Character Rigs (Aariv & Lipika)
 * 
 * True 3D character meshes matching official character design:
 * - Aariv: 3D dark tousled hair, royal blue cowl, embossed bronze pauldrons, crossed leather chest straps,
 *   royal blue sash with gold trim, sheathed side sword, articulated arms with bronze bracers,
 *   jointed legs with knee bend and knee-high leather boots with bronze greaves.
 * - Lipika: 3D flowing silver hair, sculpted winged blindfold visor, sleek black-and-gold kintsugi armor,
 *   flowing animated cloak/cape, and open ancient grimoire held in hand.
 * - Dynamic locomotion: knee bending, arm swinging, spine lean, breathing, and footstep particles.
 */

import { audio } from "./audio.js";

export class Player {
  constructor(scene) {
    this.scene = scene;
    this.mesh = new THREE.Group();
    this.scene.add(this.mesh);

    // Initial position in central sanctuary chamber
    this.position = this.mesh.position;
    this.position.set(0, 0, 8);

    // Motion parameters
    this.velocity = new THREE.Vector3();
    this.speed = 0;
    this.walkSpeed = 4.8;
    this.runSpeed = 8.6;
    this.acceleration = 26.0;
    this.friction = 16.0;
    this.rotation = 0;
    this.targetRotation = 0;

    // State
    this.isRunning = false;
    this.isMoving = false;
    this.canMove = true;
    this.animTime = 0;
    this.footstepTimer = 0;

    // Build true 3D volumetric Aariv warrior
    this._build3DAariv();

    // Footstep dust particle pool
    this._buildFootDust();

    // Collision boundaries & obstacles
    this.colliders = [];
  }

  _build3DAariv() {
    this.characterGroup = new THREE.Group();
    this.mesh.add(this.characterGroup);

    // --- PBR Materials matching Aariv's artwork ---
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xc99163, // Tanned warrior skin
      roughness: 0.65,
      metalness: 0.05
    });
    const blueTunicMat = new THREE.MeshStandardMaterial({
      color: 0x193d78, // Royal Blue tunic
      roughness: 0.7,
      metalness: 0.05
    });
    const blueCowlMat = new THREE.MeshStandardMaterial({
      color: 0x122e5e, // Darker royal blue scarf/cowl
      roughness: 0.8
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xb88e4c, // Embossed bronze/gold armor
      roughness: 0.35,
      metalness: 0.75
    });
    const leatherMat = new THREE.MeshStandardMaterial({
      color: 0x332014, // Dark leather straps & boots
      roughness: 0.6,
      metalness: 0.15
    });
    const trousersMat = new THREE.MeshStandardMaterial({
      color: 0x181a1f, // Dark loose trousers
      roughness: 0.85
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x151210, // Tousled dark hair
      roughness: 0.9
    });
    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Golden sash embroidery & buckle
      roughness: 0.3,
      metalness: 0.8
    });

    // 1. Root Pelvis / Hips
    this.pelvis = new THREE.Group();
    this.pelvis.position.y = 1.15;
    this.characterGroup.add(this.pelvis);

    const hipsGeo = new THREE.BoxGeometry(0.58, 0.3, 0.38);
    const hipsMesh = new THREE.Mesh(hipsGeo, trousersMat);
    this.pelvis.add(hipsMesh);

    // Leather belt with gold buckle
    const beltGeo = new THREE.BoxGeometry(0.62, 0.14, 0.42);
    const beltMesh = new THREE.Mesh(beltGeo, leatherMat);
    this.pelvis.add(beltMesh);

    const buckleGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16);
    buckleGeo.rotateX(Math.PI / 2);
    const buckleMesh = new THREE.Mesh(buckleGeo, goldTrimMat);
    buckleMesh.position.set(0, 0, 0.22);
    this.pelvis.add(buckleMesh);

    // Layered Royal Blue Sash / Kilt hanging down
    const sashGeo = new THREE.BoxGeometry(0.54, 0.65, 0.08);
    sashGeo.translate(0, -0.3, 0.18);
    this.sash = new THREE.Mesh(sashGeo, blueTunicMat);
    this.pelvis.add(this.sash);

    // Gold trim at bottom of sash
    const trimGeo = new THREE.BoxGeometry(0.56, 0.08, 0.09);
    trimGeo.translate(0, -0.6, 0.18);
    const trimMesh = new THREE.Mesh(trimGeo, goldTrimMat);
    this.pelvis.add(trimMesh);

    // Sheathed Sword on Hip
    this.sword = new THREE.Group();
    this.sword.position.set(-0.35, 0, 0.05);
    this.sword.rotation.set(0.1, 0, 0.35); // Slanted across thigh

    const scabbardGeo = new THREE.BoxGeometry(0.08, 1.15, 0.08);
    const scabbardMesh = new THREE.Mesh(scabbardGeo, leatherMat);
    scabbardMesh.position.y = -0.45;
    this.sword.add(scabbardMesh);

    const guardGeo = new THREE.BoxGeometry(0.24, 0.05, 0.08);
    const guardMesh = new THREE.Mesh(guardGeo, bronzeMat);
    guardMesh.position.y = 0.14;
    this.sword.add(guardMesh);

    const gripGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8);
    const gripMesh = new THREE.Mesh(gripGeo, leatherMat);
    gripMesh.position.y = 0.26;
    this.sword.add(gripMesh);

    const pommelGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const pommelMesh = new THREE.Mesh(pommelGeo, bronzeMat);
    pommelMesh.position.y = 0.38;
    this.sword.add(pommelMesh);

    this.pelvis.add(this.sword);

    // 2. Spine & Torso
    this.spine = new THREE.Group();
    this.spine.position.y = 0.15;
    this.pelvis.add(this.spine);

    const chestGeo = new THREE.BoxGeometry(0.66, 0.55, 0.38);
    this.chest = new THREE.Mesh(chestGeo, blueTunicMat);
    this.chest.position.y = 0.28;
    this.chest.castShadow = true;
    this.spine.add(this.chest);

    // Crossed Leather Harness Straps across chest
    const strap1Geo = new THREE.BoxGeometry(0.68, 0.08, 0.4);
    strap1Geo.rotateZ(0.5);
    const strap1 = new THREE.Mesh(strap1Geo, leatherMat);
    strap1.position.y = 0.28;
    this.spine.add(strap1);

    const strap2Geo = new THREE.BoxGeometry(0.68, 0.08, 0.4);
    strap2Geo.rotateZ(-0.5);
    const strap2 = new THREE.Mesh(strap2Geo, leatherMat);
    strap2.position.y = 0.28;
    this.spine.add(strap2);

    // 3. Draped Blue Cowl/Scarf on Shoulders (Lowered completely to collar, NO MASK on face)
    const cowlGeo = new THREE.TorusGeometry(0.25, 0.06, 8, 16);
    cowlGeo.rotateX(Math.PI / 2);
    const cowlMesh = new THREE.Mesh(cowlGeo, blueCowlMat);
    cowlMesh.position.set(0, 0.4, 0); // Down on collar, completely clear of face
    this.spine.add(cowlMesh);

    // Draped scarf tail over shoulder
    const scarfTailGeo = new THREE.BoxGeometry(0.16, 0.45, 0.05);
    const scarfTail = new THREE.Mesh(scarfTailGeo, blueCowlMat);
    scarfTail.position.set(0.18, 0.2, 0.18);
    scarfTail.rotation.z = -0.2;
    this.spine.add(scarfTail);

    // 4. Head & Heroic Face (COMPLETELY CLEAR & UNMASKED - NO MASK)
    this.head = new THREE.Group();
    this.head.position.set(0, 0.78, 0);
    this.spine.add(this.head);

    // Clear neck
    const neckGeo = new THREE.CylinderGeometry(0.09, 0.1, 0.22, 8);
    const neck = new THREE.Mesh(neckGeo, skinMat);
    neck.position.y = -0.15;
    this.head.add(neck);

    // Face / Jaw
    const faceGeo = new THREE.BoxGeometry(0.32, 0.36, 0.32);
    const faceMesh = new THREE.Mesh(faceGeo, skinMat);
    faceMesh.castShadow = true;
    this.head.add(faceMesh);

    // Sculpted Nose
    const noseGeo = new THREE.BoxGeometry(0.06, 0.1, 0.07);
    const nose = new THREE.Mesh(noseGeo, skinMat);
    nose.position.set(0, -0.02, 0.17);
    this.head.add(nose);

    // Heroic Eyes & Eyebrows (Dark warrior eyes, open face)
    const browMat = new THREE.MeshBasicMaterial({ color: 0x110f0d });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x241d18 });

    const browLeft = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.02), browMat);
    browLeft.position.set(-0.07, 0.06, 0.165);
    this.head.add(browLeft);

    const browRight = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.02), browMat);
    browRight.position.set(0.07, 0.06, 0.165);
    this.head.add(browRight);

    const eyeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.02), eyeMat);
    eyeLeft.position.set(-0.07, 0.025, 0.165);
    this.head.add(eyeLeft);

    const eyeRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.02), eyeMat);
    eyeRight.position.set(0.07, 0.025, 0.165);
    this.head.add(eyeRight);

    // Determined Mouth Line
    const mouthMat = new THREE.MeshBasicMaterial({ color: 0x91553c });
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.02), mouthMat);
    mouth.position.set(0, -0.1, 0.165);
    this.head.add(mouth);

    // Tousled Dark Wavy Hair (Parted above forehead, full hair volume)
    const hairTopGeo = new THREE.SphereGeometry(0.22, 10, 10);
    hairTopGeo.scale(1.05, 0.9, 1.15);
    const hairTop = new THREE.Mesh(hairTopGeo, hairMat);
    hairTop.position.set(0, 0.14, -0.04);
    this.head.add(hairTop);

    // Hair strands at sides
    const hairSideL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.12), hairMat);
    hairSideL.position.set(-0.16, 0.02, 0.05);
    this.head.add(hairSideL);

    const hairSideR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.12), hairMat);
    hairSideR.position.set(0.16, 0.02, 0.05);
    this.head.add(hairSideR);

    // 5. Left Arm (Shoulder Pauldron, Arm, Bracer)
    this.leftShoulder = new THREE.Group();
    this.leftShoulder.position.set(-0.44, 0.45, 0);
    this.spine.add(this.leftShoulder);

    // Bronze Embossed Pauldron
    const pauldronGeo = new THREE.SphereGeometry(0.18, 12, 8, 0, Math.PI);
    pauldronGeo.rotateX(Math.PI / 2);
    const pauldronLeft = new THREE.Mesh(pauldronGeo, bronzeMat);
    pauldronLeft.scale.set(1.1, 1.2, 1.0);
    pauldronLeft.position.set(-0.06, 0.05, 0);
    this.leftShoulder.add(pauldronLeft);

    // Upper Arm
    const upperArmGeo = new THREE.CylinderGeometry(0.09, 0.08, 0.35, 8);
    const leftUpperArm = new THREE.Mesh(upperArmGeo, skinMat);
    leftUpperArm.position.y = -0.18;
    this.leftShoulder.add(leftUpperArm);

    // Elbow & Forearm with Bronze Bracer
    this.leftElbow = new THREE.Group();
    this.leftElbow.position.y = -0.35;
    this.leftShoulder.add(this.leftElbow);

    const forearmGeo = new THREE.CylinderGeometry(0.085, 0.075, 0.38, 8);
    const leftForearm = new THREE.Mesh(forearmGeo, bronzeMat);
    leftForearm.position.y = -0.19;
    this.leftElbow.add(leftForearm);

    const leftHandGeo = new THREE.BoxGeometry(0.09, 0.12, 0.08);
    const leftHand = new THREE.Mesh(leftHandGeo, leatherMat);
    leftHand.position.y = -0.42;
    this.leftElbow.add(leftHand);

    // 6. Right Arm (Shoulder Pauldron, Arm, Bracer)
    this.rightShoulder = new THREE.Group();
    this.rightShoulder.position.set(0.44, 0.45, 0);
    this.spine.add(this.rightShoulder);

    const pauldronRight = new THREE.Mesh(pauldronGeo, bronzeMat);
    pauldronRight.scale.set(1.1, 1.2, 1.0);
    pauldronRight.position.set(0.06, 0.05, 0);
    this.rightShoulder.add(pauldronRight);

    const rightUpperArm = new THREE.Mesh(upperArmGeo, skinMat);
    rightUpperArm.position.y = -0.18;
    this.rightShoulder.add(rightUpperArm);

    this.rightElbow = new THREE.Group();
    this.rightElbow.position.y = -0.35;
    this.rightShoulder.add(this.rightElbow);

    const rightForearm = new THREE.Mesh(forearmGeo, bronzeMat);
    rightForearm.position.y = -0.19;
    this.rightElbow.add(rightForearm);

    const rightHand = new THREE.Mesh(leftHandGeo, leatherMat);
    rightHand.position.y = -0.42;
    this.rightElbow.add(rightHand);

    // 7. Left Leg (Thigh, Knee, Shin, Boot with Bronze Greave)
    this.leftHip = new THREE.Group();
    this.leftHip.position.set(-0.2, -0.15, 0);
    this.pelvis.add(this.leftHip);

    const thighGeo = new THREE.CylinderGeometry(0.12, 0.1, 0.48, 8);
    const leftThigh = new THREE.Mesh(thighGeo, trousersMat);
    leftThigh.position.y = -0.24;
    leftThigh.castShadow = true;
    this.leftHip.add(leftThigh);

    this.leftKnee = new THREE.Group();
    this.leftKnee.position.y = -0.48;
    this.leftHip.add(this.leftKnee);

    const shinGeo = new THREE.CylinderGeometry(0.1, 0.085, 0.45, 8);
    const leftShin = new THREE.Mesh(shinGeo, leatherMat);
    leftShin.position.y = -0.22;
    leftShin.castShadow = true;
    this.leftKnee.add(leftShin);

    // Bronze Greave Armor plate on shin
    const greaveGeo = new THREE.BoxGeometry(0.12, 0.32, 0.06);
    const leftGreave = new THREE.Mesh(greaveGeo, bronzeMat);
    leftGreave.position.set(0, -0.2, 0.07);
    this.leftKnee.add(leftGreave);

    const bootGeo = new THREE.BoxGeometry(0.13, 0.14, 0.24);
    const leftBoot = new THREE.Mesh(bootGeo, leatherMat);
    leftBoot.position.set(0, -0.45, 0.05);
    this.leftKnee.add(leftBoot);

    // 8. Right Leg
    this.rightHip = new THREE.Group();
    this.rightHip.position.set(0.2, -0.15, 0);
    this.pelvis.add(this.rightHip);

    const rightThigh = new THREE.Mesh(thighGeo, trousersMat);
    rightThigh.position.y = -0.24;
    rightThigh.castShadow = true;
    this.rightHip.add(rightThigh);

    this.rightKnee = new THREE.Group();
    this.rightKnee.position.y = -0.48;
    this.rightHip.add(this.rightKnee);

    const rightShin = new THREE.Mesh(shinGeo, leatherMat);
    rightShin.position.y = -0.22;
    rightShin.castShadow = true;
    this.rightKnee.add(rightShin);

    const rightGreave = new THREE.Mesh(greaveGeo, bronzeMat);
    rightGreave.position.set(0, -0.2, 0.07);
    this.rightKnee.add(rightGreave);

    const rightBoot = new THREE.Mesh(bootGeo, leatherMat);
    rightBoot.position.set(0, -0.45, 0.05);
    this.rightKnee.add(rightBoot);

    // Dynamic ground shadow
    const shadowGeo = new THREE.RingGeometry(0.1, 0.65, 24);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    });
    this.groundShadow = new THREE.Mesh(shadowGeo, shadowMat);
    this.groundShadow.position.y = 0.02;
    this.characterGroup.add(this.groundShadow);
  }

  _buildFootDust() {
    this.dustParticles = [];
    const dustMat = new THREE.MeshBasicMaterial({
      color: 0xc49a45,
      transparent: true,
      opacity: 0.35
    });
    const dustGeo = new THREE.SphereGeometry(0.08, 6, 6);

    for (let i = 0; i < 6; i++) {
      const p = new THREE.Mesh(dustGeo, dustMat);
      p.visible = false;
      this.scene.add(p);
      this.dustParticles.push({ mesh: p, life: 0 });
    }
  }

  _spawnFootDust(x, z) {
    const free = this.dustParticles.find(p => p.life <= 0);
    if (!free) return;
    free.mesh.position.set(x + (Math.random() - 0.5) * 0.2, 0.05, z + (Math.random() - 0.5) * 0.2);
    free.mesh.scale.set(1, 1, 1);
    free.mesh.visible = true;
    free.life = 0.45;
  }

  update(inputState, cameraYaw, dt = 0.016) {
    if (!this.canMove) {
      this._animateIdle(dt);
      return;
    }

    let moveX = 0;
    let moveZ = 0;

    if (inputState.forward) moveZ -= 1;
    if (inputState.backward) moveZ += 1;
    if (inputState.left) moveX -= 1;
    if (inputState.right) moveX += 1;

    const inputMag = Math.hypot(moveX, moveZ);
    this.isMoving = inputMag > 0.01;
    this.isRunning = this.isMoving && inputState.run;

    const currentMaxSpeed = this.isRunning ? this.runSpeed : this.walkSpeed;

    if (this.isMoving) {
      moveX /= inputMag;
      moveZ /= inputMag;

      const cosY = Math.cos(cameraYaw);
      const sinY = Math.sin(cameraYaw);
      const worldX = moveX * cosY - moveZ * sinY;
      const worldZ = moveX * sinY + moveZ * cosY;

      this.speed = Math.min(currentMaxSpeed, this.speed + this.acceleration * dt);
      this.velocity.set(worldX * this.speed, 0, worldZ * this.speed);

      // Smooth body rotation to face movement vector
      this.targetRotation = Math.atan2(worldX, worldZ);
      let diff = this.targetRotation - this.rotation;
      while (diff < -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      this.rotation += diff * Math.min(1.0, dt * 14.0);
      this.characterGroup.rotation.y = this.rotation;

      // Realistic 3D skeletal-style walking / running gait
      this._animateMovement(dt);
    } else {
      this.speed = Math.max(0, this.speed - this.friction * dt);
      this.velocity.set(0, 0, 0);
      this._animateIdle(dt);
    }

    // Move & Collide
    const nextPos = this.position.clone().addScaledVector(this.velocity, dt);
    this._resolveCollisions(nextPos);

    // Update dust particle lifetimes
    this.dustParticles.forEach(p => {
      if (p.life > 0) {
        p.life -= dt;
        p.mesh.scale.multiplyScalar(1 + dt * 2);
        p.mesh.position.y += dt * 0.3;
        if (p.life <= 0) p.mesh.visible = false;
      }
    });
  }

  _resolveCollisions(desiredPos) {
    // Fixed Box Environment boundaries:
    desiredPos.x = Math.max(-5.8, Math.min(5.8, desiredPos.x));
    desiredPos.z = Math.max(-21.5, Math.min(13.8, desiredPos.z));

    for (const obs of this.colliders) {
      const dx = desiredPos.x - obs.x;
      const dz = desiredPos.z - obs.z;
      const dist = Math.hypot(dx, dz);
      const minDist = obs.radius + 0.45;

      if (dist < minDist) {
        const pushAngle = Math.atan2(dz, dx);
        desiredPos.x = obs.x + Math.cos(pushAngle) * minDist;
        desiredPos.z = obs.z + Math.sin(pushAngle) * minDist;
      }
    }

    this.position.copy(desiredPos);
  }

  _animateMovement(dt) {
    const freq = this.isRunning ? 13.5 : 8.5;
    this.animTime += dt * freq;

    const stride = Math.sin(this.animTime);
    const cosStride = Math.cos(this.animTime);

    // Natural Leg swing with knee bend
    const legAngle = stride * (this.isRunning ? 0.75 : 0.45);
    this.leftHip.rotation.x = -legAngle;
    this.rightHip.rotation.x = legAngle;

    // Knee flex on backswing
    this.leftKnee.rotation.x = legAngle > 0 ? legAngle * 0.8 : 0.05;
    this.rightKnee.rotation.x = legAngle < 0 ? -legAngle * 0.8 : 0.05;

    // Opposite Arm swings with natural elbow bend
    const armAngle = stride * (this.isRunning ? 0.7 : 0.42);
    this.leftShoulder.rotation.x = armAngle;
    this.rightShoulder.rotation.x = -armAngle;
    this.leftElbow.rotation.x = -0.3 + (armAngle > 0 ? -armAngle * 0.5 : 0);
    this.rightElbow.rotation.x = -0.3 + (armAngle < 0 ? armAngle * 0.5 : 0);

    // Torso vertical bounce & forward lean
    const bounce = Math.abs(cosStride) * (this.isRunning ? 0.09 : 0.05);
    this.pelvis.position.y = 1.15 + bounce;
    this.spine.rotation.x = this.isRunning ? 0.16 : 0.06;
    this.spine.rotation.y = -stride * 0.08; // Torso counter-twist

    // Sash and sword physics sway
    if (this.sash) this.sash.rotation.x = stride * 0.15;
    if (this.sword) this.sword.rotation.x = 0.1 + cosStride * 0.08;

    // Footstep audio & dust puff on downbeat
    this.footstepTimer += dt;
    const footstepInterval = this.isRunning ? 0.24 : 0.38;
    if (this.footstepTimer >= footstepInterval) {
      this.footstepTimer = 0;
      audio.playFootstep("stone");
      this._spawnFootDust(this.position.x, this.position.z);
    }
  }

  _animateIdle(dt) {
    this.animTime += dt * 2.0;
    const breathe = Math.sin(this.animTime) * 0.02;

    this.pelvis.position.y = 1.15;
    this.spine.position.y = 0.15 + breathe;
    this.spine.rotation.x = 0;
    this.spine.rotation.y = 0;

    // Return limbs to natural resting stance
    this.leftHip.rotation.x = THREE.MathUtils.lerp(this.leftHip.rotation.x, 0, dt * 8);
    this.rightHip.rotation.x = THREE.MathUtils.lerp(this.rightHip.rotation.x, 0, dt * 8);
    this.leftKnee.rotation.x = THREE.MathUtils.lerp(this.leftKnee.rotation.x, 0, dt * 8);
    this.rightKnee.rotation.x = THREE.MathUtils.lerp(this.rightKnee.rotation.x, 0, dt * 8);

    this.leftShoulder.rotation.x = breathe * 0.4;
    this.rightShoulder.rotation.x = -breathe * 0.4;
    this.leftElbow.rotation.x = -0.15;
    this.rightElbow.rotation.x = -0.15;

    if (this.sash) this.sash.rotation.x = 0;
  }
}

/**
 * LIPIKA — 3D Volumetric Mystic Scholar Rig
 * Complete 3D mesh with silver hair, winged blindfold visor, black/gold kintsugi armor,
 * flowing tattered cloak, and open grimoire scripture.
 */
export class Companion {
  constructor(scene, targetPlayer) {
    this.scene = scene;
    this.target = targetPlayer;
    this.mesh = new THREE.Group();
    this.scene.add(this.mesh);

    this.position = this.mesh.position;
    this.position.set(1.8, 0, 9.8);

    this.walkSpeed = 4.4;
    this.runSpeed = 8.2;
    this.rotation = 0;
    this.animTime = 0;

    this._build3DLipika();
  }

  _build3DLipika() {
    this.characterGroup = new THREE.Group();
    this.mesh.add(this.characterGroup);

    // --- PBR Materials matching Lipika's artwork ---
    const armorBlackMat = new THREE.MeshStandardMaterial({
      color: 0x111317, // Sleek black armor plates
      roughness: 0.3,
      metalness: 0.65
    });
    const goldKintsugiMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Glowing golden fractures & filigree
      roughness: 0.25,
      metalness: 0.85
    });
    const silverHairMat = new THREE.MeshStandardMaterial({
      color: 0xdde2ea, // Flowing silver-white hair
      roughness: 0.4,
      metalness: 0.2
    });
    const cloakBlackMat = new THREE.MeshStandardMaterial({
      color: 0x0c0e12, // Tattered black cloak
      roughness: 0.85,
      side: THREE.DoubleSide
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xe8cfbd, // Fair mystic scholar skin
      roughness: 0.6
    });
    const bookCoverMat = new THREE.MeshStandardMaterial({
      color: 0x4a2e18, // Ancient leather grimoire cover
      roughness: 0.5,
      metalness: 0.3
    });
    const bookPagesMat = new THREE.MeshStandardMaterial({
      color: 0xe6d5a8, // Gilded parchment pages
      roughness: 0.7
    });

    // 1. Pelvis & Hips
    this.pelvis = new THREE.Group();
    this.pelvis.position.y = 1.1;
    this.characterGroup.add(this.pelvis);

    const hipsGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.35, 12);
    const hipsMesh = new THREE.Mesh(hipsGeo, armorBlackMat);
    this.pelvis.add(hipsMesh);

    // Golden hip armor inlays
    const hipTrim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.02, 6, 16), goldKintsugiMat);
    hipTrim.rotateX(Math.PI / 2);
    this.pelvis.add(hipTrim);

    // 2. Spine & Sculpted Armored Cuirass
    this.spine = new THREE.Group();
    this.spine.position.y = 0.2;
    this.pelvis.add(this.spine);

    const chestGeo = new THREE.CylinderGeometry(0.25, 0.22, 0.52, 12);
    this.chest = new THREE.Mesh(chestGeo, armorBlackMat);
    this.chest.position.y = 0.26;
    this.chest.castShadow = true;
    this.spine.add(this.chest);

    // Golden Kintsugi filigree lines on breastplate
    const filigreeGeo = new THREE.BoxGeometry(0.38, 0.04, 0.3);
    const filigree = new THREE.Mesh(filigreeGeo, goldKintsugiMat);
    filigree.position.set(0, 0.3, 0.05);
    this.spine.add(filigree);

    // 3. Head, Winged Blindfold Visor & Silver Hair
    this.head = new THREE.Group();
    this.head.position.set(0, 0.72, 0);
    this.spine.add(this.head);

    const faceGeo = new THREE.BoxGeometry(0.26, 0.3, 0.26);
    const faceMesh = new THREE.Mesh(faceGeo, skinMat);
    this.head.add(faceMesh);

    // Sculpted Winged Feathered Blindfold Visor
    const visorGeo = new THREE.BoxGeometry(0.32, 0.12, 0.3);
    const visor = new THREE.Mesh(visorGeo, armorBlackMat);
    visor.position.set(0, 0.04, 0.06);
    this.head.add(visor);

    // Visor wing feathers extending outwards
    const wingLeft = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 4), goldKintsugiMat);
    wingLeft.rotation.set(0.2, 0, 1.2);
    wingLeft.position.set(-0.2, 0.06, 0);
    this.head.add(wingLeft);

    const wingRight = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 4), goldKintsugiMat);
    wingRight.rotation.set(0.2, 0, -1.2);
    wingRight.position.set(0.2, 0.06, 0);
    this.head.add(wingRight);

    // Flowing Long Silver-White Hair (Cascade down back past waist)
    this.silverHair = new THREE.Group();
    this.silverHair.position.set(0, 0.12, -0.1);
    this.head.add(this.silverHair);

    const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), silverHairMat);
    this.silverHair.add(hairCrown);

    const hairFlowGeo = new THREE.CylinderGeometry(0.16, 0.22, 1.35, 10);
    hairFlowGeo.translate(0, -0.65, -0.06);
    this.hairFlow = new THREE.Mesh(hairFlowGeo, silverHairMat);
    this.silverHair.add(this.hairFlow);

    // 4. Flowing Tattered Black Cloak / Cape
    this.cloak = new THREE.Group();
    this.cloak.position.set(0, 0.48, -0.16);
    this.spine.add(this.cloak);

    const cloakGeo = new THREE.PlaneGeometry(0.9, 1.6, 6, 8);
    cloakGeo.translate(0, -0.8, 0);
    this.cloakMesh = new THREE.Mesh(cloakGeo, cloakBlackMat);
    this.cloakMesh.castShadow = true;
    this.cloak.add(this.cloakMesh);

    // 5. Left Arm Holding Open Ancient Grimoire
    this.leftShoulder = new THREE.Group();
    this.leftShoulder.position.set(-0.35, 0.4, 0);
    this.spine.add(this.leftShoulder);

    const armGeo = new THREE.CylinderGeometry(0.07, 0.065, 0.35, 8);
    const leftArm = new THREE.Mesh(armGeo, armorBlackMat);
    leftArm.position.y = -0.16;
    this.leftShoulder.add(leftArm);

    // Forearm raised holding the grimoire
    this.leftForearm = new THREE.Group();
    this.leftForearm.position.y = -0.32;
    this.leftForearm.rotation.x = -1.1; // Raised forward
    this.leftForearm.rotation.y = 0.3;
    this.leftShoulder.add(this.leftForearm);

    const leftForearmMesh = new THREE.Mesh(armGeo, armorBlackMat);
    leftForearmMesh.position.y = -0.16;
    this.leftForearm.add(leftForearmMesh);

    // Open Gilded Grimoire / Book
    this.grimoire = new THREE.Group();
    this.grimoire.position.set(0, -0.36, 0.1);
    this.grimoire.rotation.x = 0.5;

    // Left page
    const pageL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.03), bookPagesMat);
    pageL.position.set(-0.11, 0, 0);
    pageL.rotation.y = 0.25;
    this.grimoire.add(pageL);

    // Right page
    const pageR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.03), bookPagesMat);
    pageR.position.set(0.11, 0, 0);
    pageR.rotation.y = -0.25;
    this.grimoire.add(pageR);

    // Book cover
    const spineCover = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.04), bookCoverMat);
    this.grimoire.add(spineCover);

    this.leftForearm.add(this.grimoire);

    // 6. Right Arm (Draped Gracefully)
    this.rightShoulder = new THREE.Group();
    this.rightShoulder.position.set(0.35, 0.4, 0);
    this.spine.add(this.rightShoulder);

    const rightArm = new THREE.Mesh(armGeo, armorBlackMat);
    rightArm.position.y = -0.16;
    this.rightShoulder.add(rightArm);

    this.rightForearm = new THREE.Group();
    this.rightForearm.position.y = -0.32;
    this.rightForearm.rotation.x = -0.2;
    this.rightShoulder.add(this.rightForearm);

    const rightForearmMesh = new THREE.Mesh(armGeo, armorBlackMat);
    rightForearmMesh.position.y = -0.16;
    this.rightForearm.add(rightForearmMesh);

    // 7. Left Leg (Armored Black/Gold Thigh & Knee-High Heeled Greaves)
    this.leftHip = new THREE.Group();
    this.leftHip.position.set(-0.16, -0.15, 0);
    this.pelvis.add(this.leftHip);

    const legGeo = new THREE.CylinderGeometry(0.1, 0.08, 0.45, 8);
    const leftThigh = new THREE.Mesh(legGeo, armorBlackMat);
    leftThigh.position.y = -0.22;
    this.leftHip.add(leftThigh);

    this.leftKnee = new THREE.Group();
    this.leftKnee.position.y = -0.45;
    this.leftHip.add(this.leftKnee);

    const leftShin = new THREE.Mesh(legGeo, armorBlackMat);
    leftShin.position.y = -0.22;
    this.leftKnee.add(leftShin);

    const leftHeel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.18), goldKintsugiMat);
    leftHeel.position.set(0, -0.44, 0.04);
    this.leftKnee.add(leftHeel);

    // 8. Right Leg
    this.rightHip = new THREE.Group();
    this.rightHip.position.set(0.16, -0.15, 0);
    this.pelvis.add(this.rightHip);

    const rightThigh = new THREE.Mesh(legGeo, armorBlackMat);
    rightThigh.position.y = -0.22;
    this.rightHip.add(rightThigh);

    this.rightKnee = new THREE.Group();
    this.rightKnee.position.y = -0.45;
    this.rightHip.add(this.rightKnee);

    const rightShin = new THREE.Mesh(legGeo, armorBlackMat);
    rightShin.position.y = -0.22;
    this.rightKnee.add(rightShin);

    const rightHeel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.18), goldKintsugiMat);
    rightHeel.position.set(0, -0.44, 0.04);
    this.rightKnee.add(rightHeel);

    // Ground Shadow
    const shadowGeo = new THREE.RingGeometry(0.1, 0.6, 24);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.4,
      depthWrite: false
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.position.y = 0.02;
    this.characterGroup.add(shadow);
  }

  update(dt = 0.016) {
    if (!this.target) return;

    const targetPos = this.target.position;
    const dx = targetPos.x - this.position.x;
    const dz = targetPos.z - this.position.z;
    const dist = Math.hypot(dx, dz);

    const followDist = 2.8;

    if (dist > followDist) {
      // Rotate body to face motion
      const angle = Math.atan2(dx, dz);
      let diff = angle - this.rotation;
      while (diff < -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      this.rotation += diff * Math.min(1.0, dt * 10.0);
      this.characterGroup.rotation.y = this.rotation;

      const currentSpeed = dist > 5.0 ? this.runSpeed : this.walkSpeed;
      this.position.x += Math.sin(angle) * currentSpeed * dt;
      this.position.x = Math.max(-5.2, Math.min(5.2, this.position.x));
      this.position.z = Math.max(-21.0, Math.min(13.5, this.position.z));

      // 3D Locomotion Walk cycle
      this.animTime += dt * 8.0;
      const stride = Math.sin(this.animTime);

      this.leftHip.rotation.x = -stride * 0.4;
      this.rightHip.rotation.x = stride * 0.4;
      this.leftKnee.rotation.x = stride > 0 ? stride * 0.5 : 0;
      this.rightKnee.rotation.x = stride < 0 ? -stride * 0.5 : 0;

      this.rightShoulder.rotation.x = -stride * 0.3; // Right arm gentle swing

      // Cloak and hair physics sway
      if (this.cloak) this.cloak.rotation.x = 0.15 + Math.abs(stride) * 0.15;
      if (this.hairFlow) this.hairFlow.rotation.x = 0.1 + Math.abs(stride) * 0.08;

      this.pelvis.position.y = 1.1 + Math.abs(Math.cos(this.animTime)) * 0.05;
    } else {
      // Idle breathing
      this.animTime += dt * 2.0;
      const breathe = Math.sin(this.animTime) * 0.02;

      this.pelvis.position.y = 1.1;
      this.spine.position.y = 0.2 + breathe;

      this.leftHip.rotation.x = THREE.MathUtils.lerp(this.leftHip.rotation.x, 0, dt * 6);
      this.rightHip.rotation.x = THREE.MathUtils.lerp(this.rightHip.rotation.x, 0, dt * 6);
      this.leftKnee.rotation.x = THREE.MathUtils.lerp(this.leftKnee.rotation.x, 0, dt * 6);
      this.rightKnee.rotation.x = THREE.MathUtils.lerp(this.rightKnee.rotation.x, 0, dt * 6);

      if (this.cloak) this.cloak.rotation.x = breathe * 0.5;
      if (this.hairFlow) this.hairFlow.rotation.x = breathe * 0.3;
    }
  }
}
