/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Player Character: Aariv — Warrior of the Astras
 * Procedural Indian Fantasy Model & 3rd-Person Controller
 */

import * as THREE from 'three';
import { soundEngine } from './audio.js';

export class Player {
  constructor(scene, physics) {
    this.scene = scene;
    this.physics = physics;

    // Movement parameters
    this.walkSpeed = 5.2;
    this.runSpeed = 9.4;
    this.currentSpeed = 0;
    this.acceleration = 18.0;
    this.deceleration = 22.0;
    this.turnSpeed = 11.0;

    // Jump & Air parameters
    this.jumpForce = 12.0;
    this.airControl = 0.72;
    this.velocity = new THREE.Vector3();
    this.isGrounded = false;
    this.wasGrounded = false;
    this.canJump = true;
    this.jumpCooldown = 0.12;
    this.jumpTimer = 0;
    this.jumpCount = 0; // 0 = on ground, 1 = first jump, 2 = double jump performed
    this.maxJumps = 2;
    this.vfxList = [];

    // Jump Enhancements: Coyote Time (140ms) & Jump Input Buffering (180ms)
    this.coyoteTimeDuration = 0.14; // 140ms window to perform a first jump after stepping off a platform
    this.coyoteTimer = 0;
    this.jumpBufferDuration = 0.18; // 180ms window to buffer jump input before touching ground
    this.jumpBufferTimer = 0;
    this.canBufferJump = true; // Prevents holding down Space from continuously firing jumps

    // Input state
    this.inputs = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      sprint: false,
      jump: false,
      interact: false
    };

    // External forces (e.g. Wind currents)
    this.externalForce = new THREE.Vector3();

    // Carried object (for Puzzle 2)
    this.carriedObject = null;

    // Animation state
    this.animTime = 0;
    this.stepTimer = 0;
    this.animState = 'idle'; // idle, walk, run, jump, fall

    // Build procedural 3D model
    this.mesh = new THREE.Group();
    this.buildCharacterModel();
    this.scene.add(this.mesh);

    // Initial position on starting island surface (Y = 10.0)
    this.mesh.position.set(0, 10.0, 0);
  }

  buildCharacterModel() {
    // Materials
    const navyMat = new THREE.MeshStandardMaterial({
      color: 0x141f36, // Navy blue warrior tunic
      roughness: 0.65,
      metalness: 0.1
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Antique Indian gold
      roughness: 0.35,
      metalness: 0.85
    });

    const leatherMat = new THREE.MeshStandardMaterial({
      color: 0x4a2e18, // Brown leather bracers/boots
      roughness: 0.7,
      metalness: 0.1
    });

    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xc68e64, // Warm tanned skin tone
      roughness: 0.8,
      metalness: 0.05
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x111115, // Dark raven hair
      roughness: 0.9,
      metalness: 0.05
    });

    const astraGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.5
    });

    const crimsonSashMat = new THREE.MeshStandardMaterial({
      color: 0x991b1b, // Vedic crimson sash
      roughness: 0.5,
      metalness: 0.1
    });

    // Root Hip & Spine hierarchy
    this.hips = new THREE.Group();
    this.hips.position.y = 0.95;
    this.mesh.add(this.hips);

    // Torso Tunic
    const torsoGeo = new THREE.CylinderGeometry(0.32, 0.26, 0.65, 8);
    const torsoMesh = new THREE.Mesh(torsoGeo, navyMat);
    torsoMesh.position.y = 0.32;
    torsoMesh.castShadow = true;
    this.hips.add(torsoMesh);

    // Antique Gold Chest Cuirass
    const chestArmorGeo = new THREE.BoxGeometry(0.55, 0.42, 0.38);
    const chestArmorMesh = new THREE.Mesh(chestArmorGeo, goldMat);
    chestArmorMesh.position.set(0, 0.38, 0.02);
    chestArmorMesh.castShadow = true;
    this.hips.add(chestArmorMesh);

    // Vedic Astra Crest on chest
    const crestGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.04, 6);
    const crestMesh = new THREE.Mesh(crestGeo, astraGlowMat);
    crestMesh.rotation.x = Math.PI / 2;
    crestMesh.position.set(0, 0.42, 0.22);
    this.hips.add(crestMesh);

    // Gold Shoulder Pauldrons
    [-0.38, 0.38].forEach(x => {
      const pauldronGeo = new THREE.SphereGeometry(0.18, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2);
      const pauldron = new THREE.Mesh(pauldronGeo, goldMat);
      pauldron.position.set(x, 0.55, 0);
      pauldron.rotation.z = x > 0 ? -0.4 : 0.4;
      this.hips.add(pauldron);
    });

    // Waist Belt & Sash
    const beltGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.12, 8);
    const beltMesh = new THREE.Mesh(beltGeo, leatherMat);
    beltMesh.position.y = 0.04;
    this.hips.add(beltMesh);

    const buckleGeo = new THREE.BoxGeometry(0.14, 0.14, 0.06);
    const buckleMesh = new THREE.Mesh(buckleGeo, goldMat);
    buckleMesh.position.set(0, 0.04, 0.28);
    this.hips.add(buckleMesh);

    // Flowing Crimson Sash
    this.sashPivot = new THREE.Group();
    this.sashPivot.position.set(0.12, 0.02, -0.22);
    const sashGeo = new THREE.BoxGeometry(0.18, 0.65, 0.03);
    const sashMesh = new THREE.Mesh(sashGeo, crimsonSashMat);
    sashMesh.position.y = -0.3;
    this.sashPivot.add(sashMesh);
    this.hips.add(this.sashPivot);

    // Sheathed Indian Talwar Sword on Back
    this.swordGroup = new THREE.Group();
    this.swordGroup.position.set(-0.16, 0.4, -0.24);
    this.swordGroup.rotation.set(0.2, 0.1, -0.75);

    // Scabbard
    const scabbardGeo = new THREE.CylinderGeometry(0.04, 0.03, 1.0, 6);
    const scabbardMesh = new THREE.Mesh(scabbardGeo, leatherMat);
    this.swordGroup.add(scabbardMesh);

    // Gold Scabbard Fittings
    const scabbardBandGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.08, 6);
    const scabbardBand1 = new THREE.Mesh(scabbardBandGeo, goldMat);
    scabbardBand1.position.y = 0.35;
    const scabbardBand2 = new THREE.Mesh(scabbardBandGeo, goldMat);
    scabbardBand2.position.y = -0.35;
    this.swordGroup.add(scabbardBand1, scabbardBand2);

    // Sword Hilt & Disc Pommel
    const hiltGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.25, 6);
    const hiltMesh = new THREE.Mesh(hiltGeo, goldMat);
    hiltMesh.position.y = 0.6;
    const pommelGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.03, 8);
    const pommelMesh = new THREE.Mesh(pommelGeo, goldMat);
    pommelMesh.position.y = 0.74;
    this.swordGroup.add(hiltMesh, pommelMesh);
    this.hips.add(this.swordGroup);

    // Neck & Head
    this.neck = new THREE.Group();
    this.neck.position.y = 0.65;
    this.hips.add(this.neck);

    const headGeo = new THREE.SphereGeometry(0.18, 12, 12);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.position.y = 0.18;
    headMesh.castShadow = true;
    this.neck.add(headMesh);

    // Topknot Hair
    const hairGeo = new THREE.SphereGeometry(0.2, 10, 10, 0, Math.PI * 2, 0, Math.PI / 1.7);
    const hairMesh = new THREE.Mesh(hairGeo, hairMat);
    hairMesh.position.set(0, 0.22, -0.04);
    this.neck.add(hairMesh);

    const bunGeo = new THREE.CylinderGeometry(0.08, 0.09, 0.12, 8);
    const bunMesh = new THREE.Mesh(bunGeo, hairMat);
    bunMesh.position.set(0, 0.38, -0.1);
    bunMesh.rotation.x = -0.4;
    this.neck.add(bunMesh);

    const bunBandGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.03, 8);
    const bunBand = new THREE.Mesh(bunBandGeo, goldMat);
    bunBand.position.set(0, 0.34, -0.08);
    bunBand.rotation.x = -0.4;
    this.neck.add(bunBand);

    // Arms
    // Left Arm Pivot
    this.leftArm = new THREE.Group();
    this.leftArm.position.set(-0.36, 0.52, 0);
    const armGeo = new THREE.CylinderGeometry(0.08, 0.07, 0.5, 6);
    const leftArmMesh = new THREE.Mesh(armGeo, skinMat);
    leftArmMesh.position.y = -0.22;
    this.leftArm.add(leftArmMesh);

    const bracerGeo = new THREE.CylinderGeometry(0.09, 0.085, 0.22, 6);
    const leftBracer = new THREE.Mesh(bracerGeo, leatherMat);
    leftBracer.position.y = -0.3;
    this.leftArm.add(leftBracer);
    this.hips.add(this.leftArm);

    // Right Arm Pivot (with Glowing Astra Mark)
    this.rightArm = new THREE.Group();
    this.rightArm.position.set(0.36, 0.52, 0);
    const rightArmMesh = new THREE.Mesh(armGeo, skinMat);
    rightArmMesh.position.y = -0.22;
    this.rightArm.add(rightArmMesh);

    const rightBracer = new THREE.Mesh(bracerGeo, leatherMat);
    rightBracer.position.y = -0.3;
    this.rightArm.add(rightBracer);

    // Astra Rune Mark on Right Hand
    const astraHandGeo = new THREE.SphereGeometry(0.05, 8, 8);
    this.astraHandMesh = new THREE.Mesh(astraHandGeo, astraGlowMat);
    this.astraHandMesh.position.set(0, -0.48, 0.03);
    this.rightArm.add(this.astraHandMesh);

    this.astraHandLight = new THREE.PointLight(0x38bdf8, 1.5, 4.0);
    this.astraHandLight.position.set(0, -0.48, 0.05);
    this.rightArm.add(this.astraHandLight);

    this.hips.add(this.rightArm);

    // Legs
    // Left Leg Pivot
    this.leftLeg = new THREE.Group();
    this.leftLeg.position.set(-0.16, 0.0, 0);
    const legGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.55, 6);
    const leftThigh = new THREE.Mesh(legGeo, navyMat);
    leftThigh.position.y = -0.26;
    this.leftLeg.add(leftThigh);

    const bootGeo = new THREE.CylinderGeometry(0.1, 0.08, 0.45, 6);
    const leftBoot = new THREE.Mesh(bootGeo, leatherMat);
    leftBoot.position.y = -0.68;
    this.leftLeg.add(leftBoot);

    const footGeo = new THREE.BoxGeometry(0.14, 0.1, 0.28);
    const leftFoot = new THREE.Mesh(footGeo, leatherMat);
    leftFoot.position.set(0, -0.9, 0.08);
    this.leftLeg.add(leftFoot);
    this.hips.add(this.leftLeg);

    // Right Leg Pivot
    this.rightLeg = new THREE.Group();
    this.rightLeg.position.set(0.16, 0.0, 0);
    const rightThigh = new THREE.Mesh(legGeo, navyMat);
    rightThigh.position.y = -0.26;
    this.rightLeg.add(rightThigh);

    const rightBoot = new THREE.Mesh(bootGeo, leatherMat);
    rightBoot.position.y = -0.68;
    this.rightLeg.add(rightBoot);

    const rightFoot = new THREE.Mesh(footGeo, leatherMat);
    rightFoot.position.set(0, -0.9, 0.08);
    this.rightLeg.add(rightFoot);
    this.hips.add(this.rightLeg);

    // Slot for holding picked up relics/weights
    this.carrySlot = new THREE.Group();
    this.carrySlot.position.set(0, 0.4, 0.65);
    this.hips.add(this.carrySlot);
  }

  // Update controller each frame
  update(dt, camera) {
    if (this.jumpTimer > 0) {
      this.jumpTimer -= dt;
    }
    if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer -= dt;
    }

    // Ground & Platform detection at start of frame
    const groundInfo = this.physics.checkGrounded(this.mesh.position);
    this.wasGrounded = this.isGrounded;

    if (groundInfo.isGrounded && this.velocity.y <= 0) {
      this.isGrounded = true;
      this.jumpCount = 0;
      this.coyoteTimer = this.coyoteTimeDuration;
      this.mesh.position.y = groundInfo.groundY;
      this.velocity.y = 0;
      this.velocity.x = 0; // Solid footing on platforms: kill residual external slide
      this.velocity.z = 0;

      // Moving platform parenting
      this.physics.applyPlatformMotion(this.mesh, groundInfo.object, dt);

      // Landing detection
      if (!this.wasGrounded) {
        soundEngine.playLanding();
      }
    } else {
      this.isGrounded = false;
      if (this.coyoteTimer > 0) {
        this.coyoteTimer -= dt;
      }
    }

    // Determine movement direction relative to camera
    const moveDir = new THREE.Vector3();
    const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), camera.yaw);
    const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), camera.yaw);

    if (this.inputs.forward) moveDir.add(forward);
    if (this.inputs.backward) moveDir.sub(forward);
    if (this.inputs.right) moveDir.add(right);
    if (this.inputs.left) moveDir.sub(right);

    const isMoving = moveDir.lengthSq() > 0.001;
    if (isMoving) moveDir.normalize();

    // Target Speed
    const targetMaxSpeed = this.inputs.sprint ? this.runSpeed : this.walkSpeed;
    const targetSpeed = isMoving ? targetMaxSpeed : 0;

    // Smooth speed acceleration
    if (this.currentSpeed < targetSpeed) {
      this.currentSpeed = Math.min(this.currentSpeed + this.acceleration * dt, targetSpeed);
    } else if (this.currentSpeed > targetSpeed) {
      this.currentSpeed = Math.max(this.currentSpeed - this.deceleration * dt, targetSpeed);
    }

    // Apply movement with air control
    const controlFactor = this.isGrounded ? 1.0 : this.airControl;
    const horizVelocity = moveDir.clone().multiplyScalar(this.currentSpeed * controlFactor);

    // Rotate Aariv smoothly towards movement direction
    if (isMoving && this.currentSpeed > 0.2) {
      const targetAngle = Math.atan2(moveDir.x, moveDir.z);
      // Angular shortest-arc interpolation
      let diff = targetAngle - this.mesh.rotation.y;
      while (diff < -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      this.mesh.rotation.y += diff * Math.min(1.0, this.turnSpeed * dt);
    }

    // Process Buffered Jump Execution (Ground Jump, Coyote-Time Jump, or Airborne Double Jump)
    if (this.jumpBufferTimer > 0 && this.jumpTimer <= 0) {
      // 1. First Jump: Grounded OR within Coyote Time window
      if (this.isGrounded || (this.coyoteTimer > 0 && this.jumpCount === 0)) {
        this.velocity.y = this.jumpForce;
        this.isGrounded = false;
        this.coyoteTimer = 0;
        this.jumpCount = 1;
        this.jumpTimer = this.jumpCooldown;
        this.jumpBufferTimer = 0; // Consume buffered input
        soundEngine.playJump();
      }
      // 2. Double Jump: Airborne with 1 jump remaining
      else if (this.jumpCount === 1) {
        this.velocity.y = this.jumpForce * 1.05;
        this.jumpCount = 2;
        this.jumpTimer = this.jumpCooldown;
        this.jumpBufferTimer = 0; // Consume buffered input
        this.spawnDoubleJumpVFX();
        soundEngine.playDoubleJump();
      }
    }

    // Apply Gravity
    if (!this.isGrounded) {
      this.velocity.y += this.physics.gravity * dt;
      if (this.velocity.y < this.physics.terminalVelocity) {
        this.velocity.y = this.physics.terminalVelocity;
      }
    }

    // Apply External Forces (Wind) with Aerodynamic Drag & Landing Footing
    if (this.isGrounded) {
      this.velocity.x = 0;
      this.velocity.z = 0;
    } else {
      // Natural aerodynamic drag on airborne external velocity
      const airDrag = Math.pow(0.86, dt * 60);
      this.velocity.x *= airDrag;
      this.velocity.z *= airDrag;

      // Add wind force
      this.velocity.add(this.externalForce.clone().multiplyScalar(dt));

      // Clamp max horizontal wind velocity to maintain predictable, tight air control
      const maxWindSpeed = 12.0;
      const horizWindSpeed = Math.sqrt(this.velocity.x * this.velocity.x + this.velocity.z * this.velocity.z);
      if (horizWindSpeed > maxWindSpeed) {
        const ratio = maxWindSpeed / horizWindSpeed;
        this.velocity.x *= ratio;
        this.velocity.z *= ratio;
      }
    }
    this.externalForce.set(0, 0, 0); // reset after each frame

    // Combine displacement
    const displacement = new THREE.Vector3(
      horizVelocity.x * dt + this.velocity.x * dt,
      this.velocity.y * dt,
      horizVelocity.z * dt + this.velocity.z * dt
    );

    // Wall collision checks
    const horizDist = new THREE.Vector2(displacement.x, displacement.z).length();
    const safeHorizDist = this.physics.checkLateralCollision(
      this.mesh.position,
      new THREE.Vector3(displacement.x, 0, displacement.z),
      horizDist
    );

    if (safeHorizDist < horizDist) {
      displacement.x *= (safeHorizDist / (horizDist || 1));
      displacement.z *= (safeHorizDist / (horizDist || 1));
    }

    // Apply displacement
    this.mesh.position.add(displacement);

    // Ground & Platform collision check after displacement
    const postGround = this.physics.checkGrounded(this.mesh.position);
    if (postGround.isGrounded && this.velocity.y <= 0) {
      this.isGrounded = true;
      this.jumpCount = 0;
      this.mesh.position.y = postGround.groundY;
      this.velocity.y = 0;
      this.velocity.x = 0; // Solid footing: immediately stop horizontal drift upon landing
      this.velocity.z = 0;
    }

    // Update active VFX (Double Jump wind rings)
    this.updateVFX(dt);

    // Procedural Animation System
    this.updateAnimations(dt, isMoving);
  }

  spawnDoubleJumpVFX() {
    const ringGeo = new THREE.TorusGeometry(0.75, 0.07, 8, 20);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.95
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.copy(this.mesh.position).add(new THREE.Vector3(0, 0.15, 0));
    this.scene.add(ring);

    this.vfxList.push({
      mesh: ring,
      time: 0,
      lifetime: 0.38,
      startScale: 0.6,
      endScale: 2.8
    });
  }

  updateVFX(dt) {
    for (let i = this.vfxList.length - 1; i >= 0; i--) {
      const v = this.vfxList[i];
      v.time += dt;
      const p = v.time / v.lifetime;
      if (p >= 1.0) {
        this.scene.remove(v.mesh);
        v.mesh.geometry.dispose();
        v.mesh.material.dispose();
        this.vfxList.splice(i, 1);
      } else {
        const s = THREE.MathUtils.lerp(v.startScale, v.endScale, p);
        v.mesh.scale.set(s, s, s);
        v.mesh.material.opacity = (1.0 - p) * 0.95;
      }
    }
  }

  updateAnimations(dt, isMoving) {
    this.animTime += dt;

    // Pulse glowing Astra hand mark
    if (this.astraHandLight) {
      const pulse = Math.sin(this.animTime * 4.0) * 0.3 + 1.2;
      this.astraHandLight.intensity = pulse;
    }

    if (!this.isGrounded) {
      // In-air / Jump animation
      this.animState = this.velocity.y > 0 ? 'jump' : 'fall';
      this.leftLeg.rotation.x = -0.4;
      this.rightLeg.rotation.x = 0.2;
      this.leftArm.rotation.x = 0.6;
      this.rightArm.rotation.x = -0.5;
      this.sashPivot.rotation.x = 0.6;
      return;
    }

    if (isMoving && this.currentSpeed > 0.4) {
      const isSprinting = this.inputs.sprint;
      this.animState = isSprinting ? 'run' : 'walk';

      const strideFreq = isSprinting ? 12.0 : 8.0;
      const legAmplitude = isSprinting ? 0.75 : 0.48;
      const armAmplitude = isSprinting ? 0.65 : 0.42;

      const cycle = Math.sin(this.animTime * strideFreq);

      // Leg swings
      this.leftLeg.rotation.x = cycle * legAmplitude;
      this.rightLeg.rotation.x = -cycle * legAmplitude;

      // Arm swings (opposite to legs)
      if (this.carriedObject) {
        // Holding object: arms bent forward
        this.leftArm.rotation.x = -0.8;
        this.rightArm.rotation.x = -0.8;
      } else {
        this.leftArm.rotation.x = -cycle * armAmplitude;
        this.rightArm.rotation.x = cycle * armAmplitude;
      }

      // Torso bob & sash trailing
      this.hips.position.y = 0.95 + Math.abs(Math.cos(this.animTime * strideFreq)) * 0.06;
      this.sashPivot.rotation.x = 0.3 + Math.sin(this.animTime * strideFreq * 2) * 0.15;

      // Footstep sound cadence
      this.stepTimer += dt * strideFreq;
      if (this.stepTimer >= Math.PI) {
        this.stepTimer = 0;
        soundEngine.playFootstep();
      }
    } else {
      // Idle Animation: gentle breathing and cloth sway
      this.animState = 'idle';
      const breath = Math.sin(this.animTime * 2.2);

      this.hips.position.y = 0.95 + breath * 0.015;
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;

      if (this.carriedObject) {
        this.leftArm.rotation.x = -0.8;
        this.rightArm.rotation.x = -0.8;
      } else {
        this.leftArm.rotation.x = breath * 0.04;
        this.rightArm.rotation.x = -breath * 0.04;
      }

      this.sashPivot.rotation.x = Math.sin(this.animTime * 1.5) * 0.08;
      this.stepTimer = 0;
    }
  }

  // Pick up puzzle object
  pickUp(objectMesh, puzzleData) {
    if (this.carriedObject) return false;
    this.carriedObject = { mesh: objectMesh, data: puzzleData };

    // Reparent into carry slot
    this.scene.remove(objectMesh);
    this.carrySlot.add(objectMesh);
    objectMesh.position.set(0, 0, 0);
    objectMesh.rotation.set(0, 0, 0);
    return true;
  }

  // Drop puzzle object
  drop() {
    if (!this.carriedObject) return null;
    const obj = this.carriedObject;
    this.carrySlot.remove(obj.mesh);
    this.scene.add(obj.mesh);

    // Place slightly in front of Aariv
    const forward = new THREE.Vector3(0, 0, 1.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.mesh.rotation.y);
    obj.mesh.position.copy(this.mesh.position).add(forward);
    obj.mesh.position.y += 0.3;

    this.carriedObject = null;
    return obj;
  }

  // Handle jump input buffering on key press
  pressJump() {
    this.inputs.jump = true;
    if (this.canBufferJump) {
      this.jumpBufferTimer = this.jumpBufferDuration;
      this.canBufferJump = false;
    }
  }

  // Release jump allows next jump press to buffer
  releaseJump() {
    this.inputs.jump = false;
    this.canBufferJump = true;
  }

  // Full safe reset of jump and physics velocity
  resetJumpState() {
    this.velocity.set(0, 0, 0);
    this.externalForce.set(0, 0, 0);
    this.isGrounded = true;
    this.jumpCount = 0;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.jumpTimer = 0;
    this.canBufferJump = true;
    this.inputs.jump = false;
  }
}
