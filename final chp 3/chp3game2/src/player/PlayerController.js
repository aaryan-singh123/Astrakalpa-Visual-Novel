const PlayerState = {
  GROUNDED: 'Grounded',
  RUNNING: 'Running',
  JUMPING: 'Jumping',
  FALLING: 'Falling',
  GLIDING: 'Gliding',
  WIND_BOOSTED: 'Wind Boosted',
  LANDING: 'Landing',
  DEAD: 'Dead'
};

/**
 * PlayerController: Assembles humanoid character model with glowing mystic glider,
 * manages delta-time kinematic flight physics, wind forces, energy drain/regen,
 * animations (bank angle, glider wing sweep, bobbing), and state transitions.
 */
class PlayerController {
  constructor(scene, cameraController, sounds) {
    this.scene = scene;
    this.cam = cameraController;
    this.sounds = sounds;

    // Movement & Physics constants
    this.walkSpeed = 9.0;
    this.sprintSpeed = 15.0;
    this.jumpForce = 13.5;
    this.gravity = 25.0;
    this.glideGravity = 1.35; // gentle aerodynamic glide descent
    this.glideMinSpeed = 12.0;
    this.glideMaxSpeed = 24.0;

    // Vitals
    this.maxHealth = 100;
    this.health = 100;
    this.maxEnergy = 100;
    this.energy = 100;
    this.energyDrainRate = 9.5; // per sec while gliding
    this.energyRegenRate = 35.0; // on ground

    // States
    this.state = PlayerState.GROUNDED;
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.isInvulnerable = false;
    this.invulnerableTimer = 0;

    // Input state
    this.keys = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      jump: false,
      sprint: false,
      interact: false
    };

    // 3D Character Model and Glider Setup
    this.modelLoader = new CharacterModelLoader(this.scene);
    this.mesh = this.buildCharacterMesh();
    this.scene.add(this.mesh);

    // Collision box dimensions (capsule approximation: height 1.8m, radius 0.55m)
    this.radius = 0.55;
    this.height = 1.8;

    this.windVelocityBoost = new THREE.Vector3();
    this.currentPlatform = null;
    this.isLaunchAscending = false;
    this.animTime = 0;

    this.setupKeyboardListeners();
  }

  buildCharacterMesh() {
    const root = new THREE.Group();
    root.name = 'PlayerRoot';

    // Build the high-fidelity 3D Fantasy Warrior visual hierarchy
    const warriorData = this.modelLoader.createDefaultWarrior();
    this.warriorVisual = warriorData.visualGroup;
    this.bones = warriorData.bones;
    root.add(this.warriorVisual);

    // Backward-compatibility aliases if external queries exist
    this.leftLeg = this.bones.leftLeg;
    this.rightLeg = this.bones.rightLeg;

    // Probe asynchronously for optional custom external model only if configured
    if (typeof window !== 'undefined' && window.VAYU_CUSTOM_MODEL_URL) {
      this.modelLoader.probeCustomModel(window.VAYU_CUSTOM_MODEL_URL);
    }

    // --- Mystical Glider Wings (The Vayu Wings) ---
    // Mounted on the warrior's upper back between the bronze pauldrons
    this.gliderGroup = new THREE.Group();
    this.gliderGroup.position.set(0, 1.25, -0.05);

    // Wing frame (arched gold wings)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(2.4, 0.6);
    wingShape.lineTo(2.7, 0.1);
    wingShape.lineTo(1.8, -0.7);
    wingShape.lineTo(0, -0.3);
    wingShape.closePath();

    const wingGeo = new THREE.ShapeGeometry(wingShape);
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0x00d2ff,
      emissive: 0x00d2ff,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });

    const rightWingMesh = new THREE.Mesh(wingGeo, wingMat);
    rightWingMesh.rotation.x = Math.PI / 2;
    this.gliderGroup.add(rightWingMesh);

    // Mirrored left wing
    const leftWingMesh = rightWingMesh.clone();
    leftWingMesh.scale.x = -1;
    this.gliderGroup.add(leftWingMesh);

    // Center Glider Core Gem
    const gemGeo = new THREE.OctahedronGeometry(0.2, 0);
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0xf5b041,
      emissive: 0xf39c12,
      emissiveIntensity: 1.0,
      metalness: 0.9,
      roughness: 0.1
    });
    const gem = new THREE.Mesh(gemGeo, gemMat);
    gem.position.set(0, 0.1, -0.1);
    this.gliderGroup.add(gem);

    // Glider trails / glowing wing tips light
    this.wingLight = new THREE.PointLight(0x00d2ff, 1.2, 6);
    this.wingLight.position.set(0, 0.2, 0);
    this.gliderGroup.add(this.wingLight);

    this.gliderGroup.scale.set(0.001, 0.001, 0.001); // hidden initially
    this.gliderGroup.visible = false;
    root.add(this.gliderGroup);

    return root;
  }

  setupKeyboardListeners() {
    window.addEventListener('keydown', (e) => {
      // Don't capture inputs if typing inside an input element
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          this.keys.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          this.keys.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          this.keys.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          this.keys.right = true;
          break;
        case 'Space':
          this.keys.jump = true;
          if (this.state === PlayerState.GROUNDED) {
            this.executeJump();
          }
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          this.keys.sprint = true;
          break;
        case 'KeyE':
          this.keys.interact = true;
          break;
        case 'KeyR':
          this.sounds?.init();
          window.dispatchEvent(new CustomEvent('player-request-respawn'));
          break;
        case 'Escape':
          window.dispatchEvent(new CustomEvent('toggle-pause-menu'));
          break;
      }
    });

    window.addEventListener('keyup', (e) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          this.keys.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          this.keys.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          this.keys.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          this.keys.right = false;
          break;
        case 'Space':
          this.keys.jump = false;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          this.keys.sprint = false;
          break;
        case 'KeyE':
          this.keys.interact = false;
          break;
      }
    });
  }

  executeJump() {
    this.velocity.y = this.jumpForce;
    this.state = PlayerState.JUMPING;
    this.sounds?.playJump();
  }

  launchFromPad(pad) {
    if (!pad || !pad.isReady) return;

    // Trigger visual and cooldown activation on the pad
    pad.triggerActivation();

    // 1. Controlled upward velocity impulse
    this.velocity.y = pad.upwardForce;

    // 2. Controlled forward impulse directly toward the platform's ring route
    const targetDir = pad.targetDirection.clone().normalize();
    const forwardImpulse = targetDir.multiplyScalar(pad.forwardForce);

    this.velocity.x = forwardImpulse.x;
    this.velocity.z = forwardImpulse.z;

    // 3. Clear conflicting boost accumulator
    this.windVelocityBoost.set(0, 0, 0);

    // 4. Orient player toward launch trajectory
    const targetRotY = Math.atan2(this.velocity.x, this.velocity.z);
    this.mesh.rotation.y = targetRotY;

    // 5. Transition to airborne state so glider can deploy normally
    this.state = PlayerState.JUMPING;
    this.isLaunchAscending = true;

    // 6. Automatically align camera directly behind player facing the intended flight route ahead!
    if (this.cam && typeof this.cam.alignWithDirection === 'function') {
      this.cam.alignWithDirection(pad.targetDirection);
    }

    // 7. Sound & event
    this.sounds?.playJump();
    window.dispatchEvent(new CustomEvent('launch-pad-activated', { detail: pad }));
  }

  update(delta, colliders, windCurrents, hazardVolumes, launchPads = []) {
    if (this.state === PlayerState.DEAD) return;

    // Check contact with launch pads when player is grounded, running, or landing
    if (launchPads && launchPads.length > 0) {
      const isEligible = this.state === PlayerState.GROUNDED || 
                         this.state === PlayerState.RUNNING || 
                         (this.state === PlayerState.FALLING && this.velocity.y <= 1.0);
      if (isEligible) {
        for (const pad of launchPads) {
          if (pad.checkContact(this.mesh.position)) {
            this.launchFromPad(pad);
            break;
          }
        }
      }
    }

    // Handle temporary post-respawn invulnerability
    if (this.isInvulnerable) {
      this.invulnerableTimer -= delta;
      this.mesh.visible = Math.floor(Date.now() / 80) % 2 === 0;
      if (this.invulnerableTimer <= 0) {
        this.isInvulnerable = false;
        this.mesh.visible = true;
      }
    }

    // Direction vectors from camera
    const camForward = this.cam.getForwardDirection();
    const camRight = this.cam.getRightDirection();

    // Input steering vector
    const moveDir = new THREE.Vector3();
    if (this.keys.forward) moveDir.add(camForward);
    if (this.keys.backward) moveDir.sub(camForward);
    if (this.keys.right) moveDir.add(camRight);
    if (this.keys.left) moveDir.sub(camRight);

    const hasInput = moveDir.lengthSq() > 0.001;
    if (hasInput) moveDir.normalize();

    // Glider state trigger (Space held airborne and has energy)
    const airborne = this.state === PlayerState.JUMPING || this.state === PlayerState.FALLING || this.state === PlayerState.GLIDING || this.state === PlayerState.WIND_BOOSTED;
    const wantsToGlide = airborne && this.keys.jump && this.energy > 3;

    if (wantsToGlide && this.state !== PlayerState.GLIDING && this.state !== PlayerState.WIND_BOOSTED) {
      this.state = PlayerState.GLIDING;
      this.sounds?.playGliderOpen();
      // Cushion descent only if already falling downward fast
      if (this.velocity.y < -0.8) this.velocity.y = -0.8;
      // Provide forward flight momentum if below minimum glide speed
      const currentHoriz = Math.hypot(this.velocity.x, this.velocity.z);
      if (currentHoriz < this.glideMinSpeed) {
        const forwardDir = this.cam.getForwardDirection();
        this.velocity.x += forwardDir.x * 4.0;
        this.velocity.z += forwardDir.z * 4.0;
      }
    } else if (this.state === PlayerState.GLIDING && (!this.keys.jump || this.energy <= 0)) {
      this.state = PlayerState.FALLING;
    }

    // Kinematics and Movement logic based on state
    if (this.state === PlayerState.GLIDING || this.state === PlayerState.WIND_BOOSTED) {
      // Drain stamina
      this.energy = Math.max(0, this.energy - this.energyDrainRate * delta);

      // Controlled vertical flight:
      // While ascending on launch impulse, glider wings provide aerodynamic lift and smooth climb deceleration
      if (this.velocity.y > 0) {
        const climbDecel = this.keys.sprint ? 14.0 : 9.5;
        this.velocity.y -= climbDecel * delta;
        if (this.velocity.y <= 0) {
          this.isLaunchAscending = false;
        }
      } else {
        // Controlled glide descent rate: gentle sink rate of -0.95 m/s normally, or -3.0 m/s when diving with Shift
        const targetSink = this.keys.sprint ? -3.0 : -0.95;
        this.velocity.y = THREE.MathUtils.lerp(this.velocity.y, targetSink, delta * 2.5);
      }

      // Forward gliding velocity: maintain or cruise at target speed
      const currentHoriz = Math.hypot(this.velocity.x, this.velocity.z);
      const targetSpeed = this.keys.sprint ? this.glideMaxSpeed : Math.max(this.glideMinSpeed + 3.0, currentHoriz);

      if (hasInput) {
        // Player is actively steering with WASD: steer relative to camera
        const currentHorizontal = new THREE.Vector2(this.velocity.x, this.velocity.z);
        const targetHorizontal = new THREE.Vector2(moveDir.x, moveDir.z).multiplyScalar(targetSpeed);
        currentHorizontal.lerp(targetHorizontal, Math.min(1, delta * 4.0));

        this.velocity.x = currentHorizontal.x;
        this.velocity.z = currentHorizontal.y;
      } else {
        // Player is NOT holding WASD: preserve existing flight direction without abruptly turning with mouse
        if (currentHoriz > 0.5) {
          const dirX = this.velocity.x / currentHoriz;
          const dirZ = this.velocity.z / currentHoriz;
          const cruiseSpeed = THREE.MathUtils.lerp(currentHoriz, targetSpeed, delta * 2.0);
          this.velocity.x = dirX * cruiseSpeed;
          this.velocity.z = dirZ * cruiseSpeed;
        } else {
          // If starting glide from standing, accelerate in camera forward direction
          const camFwd = this.cam.getForwardDirection();
          this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, camFwd.x * targetSpeed, delta * 2.5);
          this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, camFwd.z * targetSpeed, delta * 2.5);
        }
      }

      // Smooth character bank angle and heading into actual movement direction
      const currentHorizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
      if (currentHorizSpeed > 0.8) {
        const targetRotY = Math.atan2(this.velocity.x, this.velocity.z);
        let diff = (targetRotY - this.mesh.rotation.y) % (Math.PI * 2);
        if (diff < -Math.PI) diff += Math.PI * 2;
        if (diff > Math.PI) diff -= Math.PI * 2;
        this.mesh.rotation.y += diff * Math.min(1, delta * 5.5);

        // Bank roll proportional to turn rate
        const bankRoll = Math.max(-0.4, Math.min(0.4, -diff * 1.2));
        this.mesh.rotation.z += (bankRoll - this.mesh.rotation.z) * Math.min(1, delta * 6.0);
        this.mesh.rotation.x = this.keys.sprint ? 0.28 : 0.12; // pitch down slightly
      }

      this.animateGlider(delta, true);
    } else if (airborne) {
      // Free falling / jumping: if launch ascending, use tuned launch gravity to preserve trajectory
      const effectiveGravity = (this.isLaunchAscending && this.velocity.y > 0) ? 9.8 : this.gravity;
      this.velocity.y -= effectiveGravity * delta;
      if (this.velocity.y <= 0) {
        this.isLaunchAscending = false;
      }

      // Air control
      const targetSpeed = this.walkSpeed * 0.85;
      if (hasInput) {
        this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, moveDir.x * targetSpeed, delta * 4);
        this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, moveDir.z * targetSpeed, delta * 4);

        const targetRot = Math.atan2(moveDir.x, moveDir.z);
        this.mesh.rotation.y += (targetRot - this.mesh.rotation.y) * Math.min(1, delta * 8);
      }

      this.mesh.rotation.x = 0;
      this.mesh.rotation.z = 0;
      this.animateGlider(delta, false);
    } else {
      // Grounded state
      this.energy = Math.min(this.maxEnergy, this.energy + this.energyRegenRate * delta);
      const currentSpeed = this.keys.sprint ? this.sprintSpeed : this.walkSpeed;

      if (hasInput) {
        this.velocity.x = moveDir.x * currentSpeed;
        this.velocity.z = moveDir.z * currentSpeed;
        this.state = this.keys.sprint ? PlayerState.RUNNING : PlayerState.GROUNDED;

        const targetRot = Math.atan2(moveDir.x, moveDir.z);
        this.mesh.rotation.y += (targetRot - this.mesh.rotation.y) * Math.min(1, delta * 12);
      } else {
        this.velocity.x = 0;
        this.velocity.z = 0;
        this.state = PlayerState.GROUNDED;
      }

      this.velocity.y = -1.0; // slight stick-to-ground downward force
      this.mesh.rotation.x = 0;
      this.mesh.rotation.z = 0;
      this.animateGlider(delta, false);
    }

    // Apply active wind currents
    this.processWindCurrents(windCurrents, delta);

    // Apply displacement
    const displacement = this.velocity.clone().multiplyScalar(delta);
    displacement.add(this.windVelocityBoost.clone().multiplyScalar(delta));

    // Dampen boost vector smoothly
    this.windVelocityBoost.lerp(new THREE.Vector3(0, 0, 0), delta * 2.5);

    this.mesh.position.add(displacement);

    // Collision Resolution with Platforms & Islands
    this.resolveWorldCollisions(colliders);

    // Check Hazards (lightning, storms)
    if (!this.isInvulnerable && this.state !== PlayerState.DEAD) {
      this.checkHazardIntersections(hazardVolumes);
    }

    // Death boundary (below cloud canopy y < -60)
    if (this.mesh.position.y < -60 && this.state !== PlayerState.DEAD) {
      this.triggerDeath('Plunged beneath the celestial cloud layer');
    }

    // Audio update for wind pitch
    const horizontalSpeed = Math.sqrt(this.velocity.x * this.velocity.x + this.velocity.z * this.velocity.z);
    this.sounds?.updateFlightWind(horizontalSpeed / this.glideMaxSpeed);

    // Update 3D Fantasy Warrior animations across all states (Idle, Walk/Run, Jump, Flight, Scarf physics)
    this.updateWarriorAnimations(delta);
  }

  retractGliderImmediate() {
    this.gliderGroup.scale.set(0.001, 0.001, 0.001);
    this.gliderGroup.visible = false;
    this.gliderGroup.rotation.z = 0;
  }

  animateGlider(delta, isOpen) {
    if (isOpen) {
      this.gliderGroup.visible = true;
      const targetScale = 1.0;
      this.gliderGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 14);
      // Gentle mystical wing flapping/swaying
      this.gliderGroup.rotation.z = Math.sin(Date.now() * 0.005) * 0.05;
    } else {
      this.gliderGroup.scale.lerp(new THREE.Vector3(0.001, 0.001, 0.001), delta * 16);
      if (this.gliderGroup.scale.x < 0.05 || this.state === PlayerState.GROUNDED || this.state === PlayerState.RUNNING) {
        this.gliderGroup.visible = false;
        this.gliderGroup.rotation.z = 0;
      }
    }
  }

  updateWarriorAnimations(delta) {
    if (!this.bones || !this.mesh) return;

    this.animTime = (this.animTime || 0) + delta;
    const t = this.animTime;
    const b = this.bones;
    const isMoving = (this.velocity.x * this.velocity.x + this.velocity.z * this.velocity.z) > 0.3;

    // Helper to safely update scarf joints with dual compatibility
    const applyScarfFlutter = (fn) => {
      if (!Array.isArray(b.scarfJoints)) return;
      b.scarfJoints.forEach((tail, idx) => {
        const joint = tail?.rotation ? tail : (tail?.part1 || tail?.joint);
        if (joint?.rotation) {
          fn(joint, idx);
        }
      });
    };

    if (this.state === PlayerState.GLIDING || this.state === PlayerState.WIND_BOOSTED) {
      // --- GLIDING / FLIGHT POSE ---
      // Aerodynamic horizontal flight pose: torso arches forward, head tilts up, arms forward, legs streamlined back
      const divePitch = this.keys.sprint ? 0.65 : 0.40;
      if (b.torso?.rotation) {
        b.torso.rotation.x = THREE.MathUtils.lerp(b.torso.rotation.x, divePitch, delta * 8.0);
        b.torso.rotation.y = THREE.MathUtils.lerp(b.torso.rotation.y, 0, delta * 8.0);
        b.torso.rotation.z = THREE.MathUtils.lerp(b.torso.rotation.z, 0, delta * 8.0);
      }

      // Head tilts up relative to torso to focus on the horizon and flight rings
      if (b.head?.rotation) {
        b.head.rotation.x = THREE.MathUtils.lerp(b.head.rotation.x, -divePitch * 0.85, delta * 8.0);
        b.head.rotation.y = THREE.MathUtils.lerp(b.head.rotation.y, 0, delta * 8.0);
      }

      // Arms outstretched forward and slightly wide grasping the glider handles
      const armForward = -1.25 + Math.sin(t * 3.0) * 0.05;
      if (b.leftArm?.rotation) {
        b.leftArm.rotation.x = THREE.MathUtils.lerp(b.leftArm.rotation.x, armForward, delta * 8.0);
        b.leftArm.rotation.y = THREE.MathUtils.lerp(b.leftArm.rotation.y, 0.2, delta * 8.0);
        b.leftArm.rotation.z = THREE.MathUtils.lerp(b.leftArm.rotation.z, -0.35, delta * 8.0);
      }
      if (b.leftForearm?.rotation) {
        b.leftForearm.rotation.x = THREE.MathUtils.lerp(b.leftForearm.rotation.x, -0.3, delta * 8.0);
      }

      if (b.rightArm?.rotation) {
        b.rightArm.rotation.x = THREE.MathUtils.lerp(b.rightArm.rotation.x, armForward, delta * 8.0);
        b.rightArm.rotation.y = THREE.MathUtils.lerp(b.rightArm.rotation.y, -0.2, delta * 8.0);
        b.rightArm.rotation.z = THREE.MathUtils.lerp(b.rightArm.rotation.z, 0.35, delta * 8.0);
      }
      if (b.rightForearm?.rotation) {
        b.rightForearm.rotation.x = THREE.MathUtils.lerp(b.rightForearm.rotation.x, -0.3, delta * 8.0);
      }

      // Legs streamlined backward with gentle aerodynamic sway
      const legStream = -0.55 + Math.sin(t * 2.5) * 0.04;
      if (b.leftLeg?.rotation) {
        b.leftLeg.rotation.x = THREE.MathUtils.lerp(b.leftLeg.rotation.x, legStream, delta * 8.0);
        b.leftLeg.rotation.z = THREE.MathUtils.lerp(b.leftLeg.rotation.z, -0.1, delta * 8.0);
      }
      if (b.leftLowerLeg?.rotation) {
        b.leftLowerLeg.rotation.x = THREE.MathUtils.lerp(b.leftLowerLeg.rotation.x, 0.35, delta * 8.0);
      }

      if (b.rightLeg?.rotation) {
        b.rightLeg.rotation.x = THREE.MathUtils.lerp(b.rightLeg.rotation.x, legStream, delta * 8.0);
        b.rightLeg.rotation.z = THREE.MathUtils.lerp(b.rightLeg.rotation.z, 0.1, delta * 8.0);
      }
      if (b.rightLowerLeg?.rotation) {
        b.rightLowerLeg.rotation.x = THREE.MathUtils.lerp(b.rightLowerLeg.rotation.x, 0.35, delta * 8.0);
      }

      // Scarf ribbons trailing fiercely backward in the slipstream
      applyScarfFlutter((joint, idx) => {
        const flutter = Math.sin(t * 22.0 + idx * 1.5) * 0.22;
        const sideFlutter = Math.cos(t * 18.0 + idx * 2.0) * 0.15;
        joint.rotation.x = -1.45 + flutter * 0.5;
        joint.rotation.y = sideFlutter;
      });

    } else if (this.state === PlayerState.JUMPING || (this.state === PlayerState.FALLING && this.velocity.y > 0)) {
      // --- JUMP / LAUNCH ASCENDING POSE ---
      if (b.torso?.rotation) {
        b.torso.rotation.x = THREE.MathUtils.lerp(b.torso.rotation.x, -0.15, delta * 8.0);
      }
      if (b.head?.rotation) {
        b.head.rotation.x = THREE.MathUtils.lerp(b.head.rotation.x, -0.35, delta * 8.0); // look up at target rings
      }

      // Reaching up
      if (b.leftArm?.rotation) {
        b.leftArm.rotation.x = THREE.MathUtils.lerp(b.leftArm.rotation.x, -0.9, delta * 8.0);
        b.leftArm.rotation.z = THREE.MathUtils.lerp(b.leftArm.rotation.z, -0.4, delta * 8.0);
      }
      if (b.rightArm?.rotation) {
        b.rightArm.rotation.x = THREE.MathUtils.lerp(b.rightArm.rotation.x, -0.7, delta * 8.0);
        b.rightArm.rotation.z = THREE.MathUtils.lerp(b.rightArm.rotation.z, 0.4, delta * 8.0);
      }

      // Dynamic knee tuck
      if (b.leftLeg?.rotation) {
        b.leftLeg.rotation.x = THREE.MathUtils.lerp(b.leftLeg.rotation.x, 0.5, delta * 8.0);
      }
      if (b.leftLowerLeg?.rotation) {
        b.leftLowerLeg.rotation.x = THREE.MathUtils.lerp(b.leftLowerLeg.rotation.x, -0.65, delta * 8.0);
      }
      if (b.rightLeg?.rotation) {
        b.rightLeg.rotation.x = THREE.MathUtils.lerp(b.rightLeg.rotation.x, 0.25, delta * 8.0);
      }
      if (b.rightLowerLeg?.rotation) {
        b.rightLowerLeg.rotation.x = THREE.MathUtils.lerp(b.rightLowerLeg.rotation.x, -0.4, delta * 8.0);
      }

      // Scarf tails flutter downward due to upward ascent
      applyScarfFlutter((joint, idx) => {
        const flutter = Math.sin(t * 16.0 + idx) * 0.2;
        joint.rotation.x = 0.5 + flutter;
      });

    } else if (this.state === PlayerState.FALLING) {
      // --- FREE FALL POSE ---
      if (b.torso?.rotation) {
        b.torso.rotation.x = THREE.MathUtils.lerp(b.torso.rotation.x, 0.1, delta * 6.0);
      }
      if (b.head?.rotation) {
        b.head.rotation.x = THREE.MathUtils.lerp(b.head.rotation.x, 0.2, delta * 6.0);
      }

      // Balancing arms
      if (b.leftArm?.rotation) {
        b.leftArm.rotation.x = THREE.MathUtils.lerp(b.leftArm.rotation.x, -0.3, delta * 6.0);
        b.leftArm.rotation.z = THREE.MathUtils.lerp(b.leftArm.rotation.z, -0.65, delta * 6.0);
      }
      if (b.rightArm?.rotation) {
        b.rightArm.rotation.x = THREE.MathUtils.lerp(b.rightArm.rotation.x, -0.3, delta * 6.0);
        b.rightArm.rotation.z = THREE.MathUtils.lerp(b.rightArm.rotation.z, 0.65, delta * 6.0);
      }

      if (b.leftLeg?.rotation) {
        b.leftLeg.rotation.x = THREE.MathUtils.lerp(b.leftLeg.rotation.x, 0.2, delta * 6.0);
      }
      if (b.leftLowerLeg?.rotation) {
        b.leftLowerLeg.rotation.x = THREE.MathUtils.lerp(b.leftLowerLeg.rotation.x, -0.3, delta * 6.0);
      }
      if (b.rightLeg?.rotation) {
        b.rightLeg.rotation.x = THREE.MathUtils.lerp(b.rightLeg.rotation.x, 0.1, delta * 6.0);
      }
      if (b.rightLowerLeg?.rotation) {
        b.rightLowerLeg.rotation.x = THREE.MathUtils.lerp(b.rightLowerLeg.rotation.x, -0.2, delta * 6.0);
      }

      // Scarf flutter upward
      applyScarfFlutter((joint, idx) => {
        const flutter = Math.sin(t * 18.0 + idx) * 0.25;
        joint.rotation.x = 0.8 + flutter;
      });

    } else if (isMoving) {
      // --- WALKING / RUNNING POSE ---
      const isSprint = this.keys.sprint;
      const freq = isSprint ? 15.0 : 9.5;
      const amp = isSprint ? 0.75 : 0.52;
      const cycle = Math.sin(t * freq);

      // Torso bobbing and counter-rotation
      if (b.torso?.position) {
        b.torso.position.y = Math.abs(cycle) * 0.035;
      }
      if (b.torso?.rotation) {
        b.torso.rotation.x = isSprint ? 0.22 : 0.10;
        b.torso.rotation.y = -cycle * 0.12; // shoulder twist opposite to legs
        b.torso.rotation.z = 0;
      }

      // Head stable facing forward
      if (b.head?.rotation) {
        b.head.rotation.x = isSprint ? -0.15 : -0.05;
        b.head.rotation.y = cycle * 0.06;
      }

      // Leg stride with natural knee flexion
      if (b.leftLeg?.rotation) {
        b.leftLeg.rotation.x = cycle * amp;
        b.leftLeg.rotation.z = 0;
      }
      if (b.leftLowerLeg?.rotation) {
        b.leftLowerLeg.rotation.x = cycle < 0 ? -Math.abs(cycle) * 0.65 : -0.1;
      }

      if (b.rightLeg?.rotation) {
        b.rightLeg.rotation.x = -cycle * amp;
        b.rightLeg.rotation.z = 0;
      }
      if (b.rightLowerLeg?.rotation) {
        b.rightLowerLeg.rotation.x = cycle > 0 ? -Math.abs(cycle) * 0.65 : -0.1;
      }

      // Arm swing with bent elbows
      if (b.leftArm?.rotation) {
        b.leftArm.rotation.x = -cycle * amp * 0.85;
        b.leftArm.rotation.z = -0.15;
      }
      if (b.leftForearm?.rotation) {
        b.leftForearm.rotation.x = -0.35 + Math.abs(cycle) * 0.3;
      }

      if (b.rightArm?.rotation) {
        b.rightArm.rotation.x = cycle * amp * 0.85;
        b.rightArm.rotation.z = 0.15;
      }
      if (b.rightForearm?.rotation) {
        b.rightForearm.rotation.x = -0.35 + Math.abs(cycle) * 0.3;
      }

      // Scarf fluttering back
      applyScarfFlutter((joint, idx) => {
        const flutter = Math.sin(t * 14.0 + idx * 1.2) * 0.25;
        joint.rotation.x = -0.65 + flutter * 0.4;
      });

    } else {
      // --- IDLE POSE ---
      // Gentle breathing oscillation
      const breath = Math.sin(t * 2.2);
      if (b.torso?.position) {
        b.torso.position.y = THREE.MathUtils.lerp(b.torso.position.y, breath * 0.015, delta * 5.0);
      }
      if (b.torso?.rotation) {
        b.torso.rotation.x = THREE.MathUtils.lerp(b.torso.rotation.x, 0, delta * 5.0);
        b.torso.rotation.y = THREE.MathUtils.lerp(b.torso.rotation.y, 0, delta * 5.0);
        b.torso.rotation.z = THREE.MathUtils.lerp(b.torso.rotation.z, 0, delta * 5.0);
      }

      // Inquisitive head micro-movements
      if (b.head?.rotation) {
        b.head.rotation.x = THREE.MathUtils.lerp(b.head.rotation.x, Math.sin(t * 1.1) * 0.04, delta * 4.0);
        b.head.rotation.y = THREE.MathUtils.lerp(b.head.rotation.y, Math.sin(t * 0.7) * 0.06, delta * 4.0);
      }

      // Arms resting relaxed by sides
      if (b.leftArm?.rotation) {
        b.leftArm.rotation.x = THREE.MathUtils.lerp(b.leftArm.rotation.x, breath * 0.04, delta * 5.0);
        b.leftArm.rotation.z = THREE.MathUtils.lerp(b.leftArm.rotation.z, -0.12, delta * 5.0);
      }
      if (b.leftForearm?.rotation) {
        b.leftForearm.rotation.x = THREE.MathUtils.lerp(b.leftForearm.rotation.x, -0.15, delta * 5.0);
      }

      if (b.rightArm?.rotation) {
        b.rightArm.rotation.x = THREE.MathUtils.lerp(b.rightArm.rotation.x, -breath * 0.04, delta * 5.0);
        b.rightArm.rotation.z = THREE.MathUtils.lerp(b.rightArm.rotation.z, 0.12, delta * 5.0);
      }
      if (b.rightForearm?.rotation) {
        b.rightForearm.rotation.x = THREE.MathUtils.lerp(b.rightForearm.rotation.x, -0.15, delta * 5.0);
      }

      // Legs planted firmly on platform
      if (b.leftLeg?.rotation) {
        b.leftLeg.rotation.x = THREE.MathUtils.lerp(b.leftLeg.rotation.x, 0, delta * 6.0);
        b.leftLeg.rotation.z = 0;
      }
      if (b.leftLowerLeg?.rotation) {
        b.leftLowerLeg.rotation.x = THREE.MathUtils.lerp(b.leftLowerLeg.rotation.x, 0, delta * 6.0);
      }

      if (b.rightLeg?.rotation) {
        b.rightLeg.rotation.x = THREE.MathUtils.lerp(b.rightLeg.rotation.x, 0, delta * 6.0);
        b.rightLeg.rotation.z = 0;
      }
      if (b.rightLowerLeg?.rotation) {
        b.rightLowerLeg.rotation.x = THREE.MathUtils.lerp(b.rightLowerLeg.rotation.x, 0, delta * 6.0);
      }

      // Scarf gently swaying in the mountain wind
      applyScarfFlutter((joint, idx) => {
        const windSway = Math.sin(t * 2.8 + idx * 1.4) * 0.14;
        joint.rotation.x = THREE.MathUtils.lerp(joint.rotation.x, -0.25 + windSway, delta * 5.0);
      });
    }
  }

  processWindCurrents(windCurrents, delta) {
    let inAnyCurrent = false;
    for (const wc of windCurrents) {
      if (wc.contains(this.mesh.position)) {
        inAnyCurrent = true;

        // Controlled upward lift toward intended altitude without runaway launching
        const targetLift = wc.liftForce || 14.0;
        const maxUpwardVel = targetLift + 1.5;
        if (this.velocity.y < targetLift) {
          this.velocity.y = THREE.MathUtils.lerp(this.velocity.y, targetLift, delta * 5.0);
        } else if (this.velocity.y > maxUpwardVel) {
          // Bounded ceiling: prevent excessive launch above the rings!
          this.velocity.y = THREE.MathUtils.lerp(this.velocity.y, maxUpwardVel, delta * 4.0);
        }

        // Controlled horizontal push
        const dir = wc.direction || wc.pushDirection || new THREE.Vector3(0, 1, 0);
        const pushHoriz = new THREE.Vector3(dir.x, 0, dir.z);
        const maxBoost = Math.min(10.0, wc.pushForce || 10.0);
        if (pushHoriz.lengthSq() > 0.001 && wc.pushForce > 0) {
          const targetPush = pushHoriz.normalize().multiplyScalar(maxBoost);
          // Lerp toward target boost without additive runaway accumulation
          this.windVelocityBoost.lerp(targetPush, Math.min(1, delta * 4.0));
        }

        // Refill energy in wind stream
        this.energy = Math.min(this.maxEnergy, this.energy + 50.0 * delta);

        if (this.state !== PlayerState.WIND_BOOSTED) {
          this.state = PlayerState.WIND_BOOSTED;
          this.sounds?.playWindCurrentEnter();
          window.dispatchEvent(new CustomEvent('wind-current-entered', { detail: wc }));
        }
      }
    }

    // When exiting all wind currents, cleanly transition back to gliding or falling
    if (!inAnyCurrent && this.state === PlayerState.WIND_BOOSTED) {
      if (this.keys.jump && this.energy > 3) {
        this.state = PlayerState.GLIDING;
      } else {
        this.state = PlayerState.FALLING;
      }
    }
  }

  resolveWorldCollisions(colliders) {
    const playerFeet = this.mesh.position.clone();
    const playerHead = this.mesh.position.clone().add(new THREE.Vector3(0, this.height, 0));

    let onGround = false;

    for (const collider of colliders) {
      // AABB Box intersection check
      const box = collider.box;
      if (!box) continue;

      // Expand box by player radius horizontally
      const minX = box.min.x - this.radius;
      const maxX = box.max.x + this.radius;
      const minZ = box.min.z - this.radius;
      const maxZ = box.max.z + this.radius;

      // Check horizontal footprint
      if (playerFeet.x >= minX && playerFeet.x <= maxX && playerFeet.z >= minZ && playerFeet.z <= maxZ) {
        const topY = box.max.y;
        const bottomY = box.min.y;

        // Check feet proximity to top of platform
        if (playerFeet.y >= topY - 1.2 && playerFeet.y <= topY + 0.6 && this.velocity.y <= 0) {
          // Snap on top of platform
          this.mesh.position.y = topY;
          this.velocity.y = 0;
          onGround = true;
          this.currentPlatform = collider;
          break;
        }

        // Side wall collision pushback
        if (playerFeet.y < topY - 0.2 && playerHead.y > bottomY + 0.2) {
          const overlapLeft = Math.abs(playerFeet.x - minX);
          const overlapRight = Math.abs(maxX - playerFeet.x);
          const overlapBack = Math.abs(playerFeet.z - minZ);
          const overlapFront = Math.abs(maxZ - playerFeet.z);

          const minOverlap = Math.min(overlapLeft, overlapRight, overlapBack, overlapFront);

          if (minOverlap === overlapLeft) this.mesh.position.x = minX;
          else if (minOverlap === overlapRight) this.mesh.position.x = maxX;
          else if (minOverlap === overlapBack) this.mesh.position.z = minZ;
          else if (minOverlap === overlapFront) this.mesh.position.z = maxZ;
        }
      }
    }

    if (onGround) {
      this.isLaunchAscending = false;
      if (this.state === PlayerState.GLIDING || this.state === PlayerState.FALLING || this.state === PlayerState.JUMPING || this.state === PlayerState.WIND_BOOSTED) {
        this.state = PlayerState.GROUNDED;
        this.windVelocityBoost.set(0, 0, 0);
        this.mesh.rotation.x = 0;
        this.mesh.rotation.z = 0;
        this.retractGliderImmediate();
      }
    } else {
      if (this.state === PlayerState.GROUNDED || this.state === PlayerState.RUNNING) {
        this.state = PlayerState.FALLING;
      }
    }
  }

  checkHazardIntersections(hazards) {
    for (const hazard of hazards) {
      if (hazard.contains(this.mesh.position)) {
        this.takeDamage(hazard.damage || 25, hazard.name || 'Lightning Storm Surge');
        break;
      }
    }
  }

  takeDamage(amount, reason = 'Hazard Damage') {
    if (this.isInvulnerable || this.state === PlayerState.DEAD) return;

    this.sounds?.playDamage();

    // Invulnerability frames
    this.isInvulnerable = true;
    this.invulnerableTimer = 1.2;

    this.triggerDeath(reason);
  }

  triggerDeath(reason) {
    if (this.state === PlayerState.DEAD) return;
    this.state = PlayerState.DEAD;
    this.velocity.set(0, 0, 0);
    this.windVelocityBoost.set(0, 0, 0);
    this.retractGliderImmediate();
    this.sounds?.playDamage();
    window.dispatchEvent(new CustomEvent('player-died', { detail: { reason } }));
  }

  respawnAt(checkpointPos) {
    // Validate checkpoint position
    if (checkpointPos && Number.isFinite(checkpointPos.x) && Number.isFinite(checkpointPos.y) && Number.isFinite(checkpointPos.z)) {
      this.mesh.position.copy(checkpointPos);
    } else {
      this.mesh.position.set(0, 1.5, 0);
    }

    this.velocity.set(0, 0, 0);
    this.windVelocityBoost.set(0, 0, 0);
    this.isLaunchAscending = false;
    this.retractGliderImmediate();

    // Reset keyboard state so keys don't get stuck down
    this.keys.forward = false;
    this.keys.backward = false;
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.keys.sprint = false;
    this.keys.interact = false;

    this.mesh.rotation.x = 0;
    this.mesh.rotation.z = 0;

    this.health = this.maxHealth;
    this.energy = this.maxEnergy;
    this.state = PlayerState.GROUNDED;
    this.isInvulnerable = true;
    this.invulnerableTimer = 2.5; // temporary shield after respawning
    this.mesh.visible = true;
    this.animTime = 0;
    if (this.bones) {
      this.bones.torso?.rotation?.set(0, 0, 0);
      this.bones.head?.rotation?.set(0, 0, 0);
      this.bones.leftArm?.rotation?.set(0, 0, -0.12);
      this.bones.rightArm?.rotation?.set(0, 0, 0.12);
      this.bones.leftLeg?.rotation?.set(0, 0, 0);
      this.bones.rightLeg?.rotation?.set(0, 0, 0);
    }
  }
}
