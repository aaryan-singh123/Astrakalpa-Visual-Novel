/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Platforms System: Moving, Falling, Rotating & Celestial Elevator
 */

import * as THREE from 'three';
import { soundEngine } from './audio.js';

export class PlatformManager {
  constructor(scene, physics) {
    this.scene = scene;
    this.physics = physics;

    this.movingPlatforms = [];
    this.fallingPlatforms = [];
    this.rotatingPlatforms = [];
    this.timedStones = [];
    this.approachPlatforms = [];

    // Stage 4 Elevator state
    this.elevator = null;
    this.elevatorObstacles = [];
    this.energyStones = [
      { id: 1, name: "Agni-Shakti Rune Stone", activated: false, pos: new THREE.Vector3(-22, 63.0, 335), color: 0xf59e0b },
      { id: 2, name: "Jala-Shakti Rune Stone", activated: false, pos: new THREE.Vector3(22, 63.0, 335), color: 0x06b6d4 },
      { id: 3, name: "Vayu-Shakti Rune Stone", activated: false, pos: new THREE.Vector3(0, 63.0, 360), color: 0x8b5cf6 }
    ];

    this.initSharedMaterials();
  }

  initSharedMaterials() {
    this.stoneMat = new THREE.MeshStandardMaterial({
      color: 0x8e8271,
      roughness: 0.85,
      metalness: 0.15
    });

    this.goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.35,
      metalness: 0.85
    });

    this.crackedMat = new THREE.MeshStandardMaterial({
      color: 0x6e6355,
      roughness: 0.9,
      metalness: 0.1
    });

    this.darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x3e3831,
      roughness: 0.9,
      metalness: 0.1
    });

    this.etherealMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.5,
      transparent: true,
      opacity: 0.85,
      roughness: 0.2
    });
  }

  buildAllPlatforms() {
    this.buildStage1Platforms();
    this.buildStage2Platforms();
    this.buildStage3Platforms();
    this.buildStage4Elevator();
    this.buildUpperTempleApproachPlatforms();
  }

  // ==========================================================================
  // STAGE 1: THE BROKEN SKY BRIDGE (Z: 15 -> 129, Y: 10.0 -> 14.5 -> 9.8)
  // Dynamic Wide S-Curve Course (14 High-Altitude Platforms):
  // - High gaps requiring DOUBLE JUMP (Air gaps 3.6m - 5.7m)
  // - Amplified multi-axis movement:
  //   * Horizontal sways (Delta X = 6.0m - 7.0m)
  //   * Towering vertical elevators (Delta Y = 4.7m - 5.5m)
  //   * Longitudinal chasm surge (Delta Z = 8.0m)
  // - Wide non-straight route: Swings far West (X = -13.5m) -> High Center Cross ->
  //   Far East (X = +14.5m) -> Center Landing Island (Z = 129m)
  // ==========================================================================
  buildStage1Platforms() {
    // 1. Moving Platforms (6 amplified multi-axis platforms)
    const movingConfigs = [
      // Platform 1: West Swaying Ferry (Horizontal sway X: -4.5 -> -10.5, Z = 19.5)
      { start: new THREE.Vector3(-4.5, 10.0, 19.5), end: new THREE.Vector3(-10.5, 10.0, 19.5), speed: 0.9, size: [3.4, 0.8, 3.2] },
      // Platform 3: West Towering Elevator 1 (Vertical travel Y: 9.8 -> 14.5, X = -13.5, Z = 34.5)
      { start: new THREE.Vector3(-13.5, 9.8, 34.5), end: new THREE.Vector3(-13.5, 14.5, 34.5), speed: 0.85, size: [3.4, 0.8, 3.4] },
      // Platform 7: Cross-Sky Longitudinal Surging Ferry (Surges along Z: 63.5 -> 71.5, X = 3.5, Y = 12.0)
      { start: new THREE.Vector3(3.5, 12.0, 63.5), end: new THREE.Vector3(3.5, 12.0, 71.5), speed: 0.85, size: [3.4, 0.8, 3.4] },
      // Platform 9: East Wide Lateral Shifter (Horizontal sway X: 9.0 -> 14.5, Y = 11.2, Z = 85.5)
      { start: new THREE.Vector3(9.0, 11.2, 85.5), end: new THREE.Vector3(14.5, 11.2, 85.5), speed: 0.9, size: [3.4, 0.8, 3.4] },
      // Platform 11: East Towering Elevator 2 (Vertical travel Y: 9.8 -> 13.5, X = 9.5, Z = 100.0)
      { start: new THREE.Vector3(9.5, 9.8, 100.0), end: new THREE.Vector3(9.5, 13.5, 100.0), speed: 0.85, size: [3.4, 0.8, 3.4] },
      // Platform 13: Rapid Cross-Shuttle (Fast sway X: 3.5 -> -3.5, Y = 9.8, Z = 114.0)
      { start: new THREE.Vector3(3.5, 9.8, 114.0), end: new THREE.Vector3(-3.5, 9.8, 114.0), speed: 1.25, size: [3.4, 0.8, 3.4] }
    ];

    movingConfigs.forEach((cfg, idx) => {
      const geo = new THREE.BoxGeometry(...cfg.size);
      const mesh = new THREE.Mesh(geo, this.stoneMat);
      mesh.position.copy(cfg.start);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);

      const mp = {
        mesh: mesh,
        startPos: cfg.start.clone(),
        endPos: cfg.end.clone(),
        speed: cfg.speed,
        phase: idx * 1.35,
        deltaPos: new THREE.Vector3(),
        lastPos: cfg.start.clone(),
        update: (dt, time) => {
          const t = (Math.sin(time * mp.speed + mp.phase) + 1.0) / 2.0;
          const target = new THREE.Vector3().lerpVectors(mp.startPos, mp.endPos, t);
          mp.deltaPos.subVectors(target, mp.mesh.position);
          mp.mesh.position.copy(target);
        }
      };

      this.movingPlatforms.push(mp);
      this.physics.registerMovingPlatform(mp);
    });

    // 2. Crumbling / Falling Platforms (4 platforms with 2.0s collapse timer)
    const fallingPositions = [
      new THREE.Vector3(-12.5, 10.2, 27.0), // Platform 2 (West Crumbling Step 1)
      new THREE.Vector3( -6.0, 13.5, 49.0), // Platform 5 (High Crumbling Step 2)
      new THREE.Vector3(  8.5, 11.5, 78.5), // Platform 8 (East Crumbling Step 3)
      new THREE.Vector3(  0.0,  9.8, 121.5) // Platform 14 (Final Crumbling Threshold Step)
    ];

    fallingPositions.forEach(pos => {
      const geo = new THREE.BoxGeometry(3.2, 0.75, 3.2);
      const mesh = new THREE.Mesh(geo, this.crackedMat.clone());
      mesh.position.copy(pos);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);

      const fp = {
        mesh: mesh,
        originalPos: pos.clone(),
        active: true,
        isTriggered: false,
        hasFallen: false,
        timer: 2.0,
        respawnTimer: 4.5,
        fallSpeed: 0
      };

      this.fallingPlatforms.push(fp);
      this.physics.registerFallingPlatform(fp);
    });

    // 3. Rotating Vedic Mandala Ring Platforms (2 platforms with opposing rotation)
    const rotatingConfigs = [
      // Platform 6: First Rotating Disc (Z = 56.0, X = -1.5, Y = 12.8, rotSpeed 0.8)
      { pos: new THREE.Vector3(-1.5, 12.8, 56.0), radius: 2.8, rotSpeed: 0.8 },
      // Platform 12: Second Rotating Ring (Z = 107.0, X = 4.5, Y = 9.8, rotSpeed -0.8)
      { pos: new THREE.Vector3(4.5, 9.8, 107.0), radius: 2.8, rotSpeed: -0.8 }
    ];

    rotatingConfigs.forEach(cfg => {
      const rotGeo = new THREE.CylinderGeometry(cfg.radius, cfg.radius * 0.9, 0.8, 14);
      const rotMesh = new THREE.Mesh(rotGeo, this.goldTrimMat);
      rotMesh.position.copy(cfg.pos);
      this.scene.add(rotMesh);

      const rp = {
        mesh: rotMesh,
        rotSpeed: cfg.rotSpeed,
        deltaPos: new THREE.Vector3(),
        deltaRotY: 0,
        update: (dt) => {
          const dRot = rp.rotSpeed * dt;
          rp.mesh.rotation.y += dRot;
          rp.deltaRotY = dRot;
        }
      };
      this.rotatingPlatforms.push(rp);
      this.physics.registerMovingPlatform(rp);
    });

    // 4. Solid Rest Turret Platforms (2 safe islands on the curves to pause, observe, and time leaps)
    const restTurrets = [
      // Platform 4: West High Cliff Rest Turret (X = -10.5, Y = 14.2, Z = 42.0)
      { pos: new THREE.Vector3(-10.5, 14.2, 42.0), size: [4.2, 1.0, 4.2] },
      // Platform 10: East High Cliff Rest Turret (X = 14.0, Y = 12.0, Z = 93.0)
      { pos: new THREE.Vector3(14.0, 12.0, 93.0), size: [4.2, 1.0, 4.2] }
    ];

    restTurrets.forEach(turret => {
      const geo = new THREE.BoxGeometry(...turret.size);
      const mesh = new THREE.Mesh(geo, this.stoneMat);
      mesh.position.copy(turret.pos);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      this.physics.registerCollider(mesh);

      // Gold carved trim medallion
      const rimGeo = new THREE.CylinderGeometry(turret.size[0] * 0.35, turret.size[0] * 0.35, 0.05, 12);
      const rim = new THREE.Mesh(rimGeo, this.goldTrimMat);
      rim.position.set(turret.pos.x, turret.pos.y + turret.size[1] / 2 + 0.02, turret.pos.z);
      this.scene.add(rim);

      // Stone support column underneath
      const colGeo = new THREE.CylinderGeometry(1.6, 2.2, 22, 8);
      const col = new THREE.Mesh(colGeo, this.stoneMat);
      col.position.set(turret.pos.x, turret.pos.y - 11.5, turret.pos.z);
      this.scene.add(col);
    });
  }

  // ==========================================================================
  // STAGE 2: WIND CURRENT STEPPING STONES (Z: 129 -> 215, Y: 12.0 -> 28.0)
  // Expanded sky route with 10 floating stepping stones:
  // - Features the two prominent Green Inverted Cone Platforms drawn in Image 2!
  // - Inter-platform wind currents catch airborne leapers while landed players have solid footing
  // - Lengthy, winding ascent across the vast celestial chasm
  // ==========================================================================
  buildStage2Platforms() {
    const stage2Stones = [
      // 1. Launch stone out of Checkpoint 1 landing
      { pos: new THREE.Vector3(0, 12.5, 137), size: [4.6, 0.8, 4.4] },
      // 2. Ascending stone before Updraft Zone 1
      { pos: new THREE.Vector3(0, 14.5, 145), size: [4.6, 0.8, 4.4] },
      // 3. Right-branching transition stone
      { pos: new THREE.Vector3(4.5, 16.5, 153), size: [4.6, 0.8, 4.4] },
      // 4. FIRST GREEN FLOATING CONE PLATFORM (User Image 2 - Lower Green Cone)
      { pos: new THREE.Vector3(10.5, 18.5, 161), size: [4.8, 0.8, 4.6], isGreenCone: true },
      // 5. Mid-chasm floating sanctuary step
      { pos: new THREE.Vector3(16.0, 20.0, 170), size: [5.0, 0.8, 4.8] },
      // 6. SECOND GREEN FLOATING CONE PLATFORM (User Image 2 - Upper Green Cone)
      { pos: new THREE.Vector3(12.5, 22.0, 178), size: [4.8, 0.8, 4.6], isGreenCone: true },
      // 7. East Jet Stream approach stone
      { pos: new THREE.Vector3(14.0, 23.5, 187), size: [4.6, 0.8, 4.4] },
      // 8. Counter-current crossing stone
      { pos: new THREE.Vector3(8.0, 25.0, 196), size: [4.6, 0.8, 4.4] },
      // 9. Upper wind pillar step
      { pos: new THREE.Vector3(4.0, 26.5, 204), size: [4.6, 0.8, 4.4] },
      // 10. Final approach threshold stone leading onto Destination Island
      { pos: new THREE.Vector3(1.0, 27.5, 210), size: [5.2, 0.8, 4.6] }
    ];

    stage2Stones.forEach(cfg => {
      const geo = new THREE.BoxGeometry(...cfg.size);
      const mesh = new THREE.Mesh(geo, this.stoneMat);
      mesh.position.copy(cfg.pos);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      this.physics.registerCollider(mesh);

      // Gold / Jade inlay trim
      const rimMat = cfg.isGreenCone
        ? new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x15803d, emissiveIntensity: 1.8, roughness: 0.3 })
        : this.goldTrimMat;
      const rimGeo = new THREE.CylinderGeometry(cfg.size[0] * 0.35, cfg.size[0] * 0.35, 0.05, 12);
      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.position.set(cfg.pos.x, cfg.pos.y + cfg.size[1] / 2 + 0.02, cfg.pos.z);
      this.scene.add(rim);

      // Inverted floating stone cone underneath (with special green glow for user's drawn cone platforms)
      const coneMat = cfg.isGreenCone
        ? new THREE.MeshStandardMaterial({ color: 0x15803d, emissive: 0x166534, emissiveIntensity: 1.2, roughness: 0.5 })
        : this.crackedMat;
      const coneHeight = cfg.isGreenCone ? 6.2 : 5.0;
      const coneGeo = new THREE.ConeGeometry(cfg.size[0] * 0.46, coneHeight, 7);
      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.set(cfg.pos.x, cfg.pos.y - coneHeight / 2 - 0.3, cfg.pos.z);
      cone.rotation.x = Math.PI;
      cone.castShadow = true;
      this.scene.add(cone);
    });
  }

  // ==========================================================================
  // STAGE 3: THE FALLING SKY STONES (Z: 241 -> 310, Y: 29.2 -> 63.0)
  // Kinematically balanced: Vertical rise per step <= 2.4m (normal jump reaches 2.77m)
  // Every mandatory stone is normal-jump reachable, with Double Jump providing aerial flexibility
  // ==========================================================================
  buildStage3Platforms() {
    const stoneConfigs = [
      // Stone 1: Rotating stone
      { type: 'rotating', pos: new THREE.Vector3(-2.0, 31.4, 246), size: 4.0, rotSpeed: 0.4 },
      // Stone 2: Falling stone (3s countdown)
      { type: 'falling', pos: new THREE.Vector3(2.0, 33.6, 251), size: 4.0 },
      // Stone 3: Moving stone horizontally
      { type: 'moving', start: new THREE.Vector3(-3.5, 35.8, 256), end: new THREE.Vector3(3.5, 35.8, 256), speed: 0.7, size: [4.2, 0.8, 4.0] },
      // Stone 4: Rotating stone
      { type: 'rotating', pos: new THREE.Vector3(-1.8, 38.0, 261), size: 4.0, rotSpeed: -0.4 },
      // Stone 5: Falling stone (3s countdown)
      { type: 'falling', pos: new THREE.Vector3(1.8, 40.4, 266), size: 4.0 },
      // Stone 6: Safe resting terrace sanctuary halfway up
      { type: 'safe', pos: new THREE.Vector3(0.0, 42.8, 272), size: [7.0, 1.2, 6.0] },
      // Stone 7: Timed Ethereal appearing/disappearing stone (4.5s cycle)
      { type: 'timed', pos: new THREE.Vector3(-2.2, 45.2, 277), size: 4.0, period: 4.5 },
      // Stone 8: Falling stone (3s countdown)
      { type: 'falling', pos: new THREE.Vector3(2.2, 47.6, 282), size: 4.0 },
      // Stone 9: Rotating stone
      { type: 'rotating', pos: new THREE.Vector3(-1.8, 50.0, 286.5), size: 4.0, rotSpeed: 0.4 },
      // Stone 10: Moving stone vertically
      { type: 'moving', start: new THREE.Vector3(0.0, 52.0, 291.0), end: new THREE.Vector3(0.0, 54.0, 291.0), speed: 0.8, size: [4.2, 0.8, 4.0] },
      // Stone 11: Timed Ethereal appearing/disappearing stone (4.5s cycle)
      { type: 'timed', pos: new THREE.Vector3(2.0, 56.4, 295.5), size: 4.0, period: 4.5 },
      // Stone 12: Falling stone (3s countdown)
      { type: 'falling', pos: new THREE.Vector3(-1.8, 58.8, 300.0), size: 4.0 },
      // Stone 13: Safe approach step into elevator landing
      { type: 'safe', pos: new THREE.Vector3(0.0, 61.0, 304.5), size: [5.2, 1.0, 3.8] }
    ];

    stoneConfigs.forEach((cfg, idx) => {
      if (cfg.type === 'rotating') {
        const geo = new THREE.CylinderGeometry(cfg.size, cfg.size * 0.9, 0.8, 8);
        const mesh = new THREE.Mesh(geo, this.stoneMat);
        mesh.position.copy(cfg.pos);
        this.scene.add(mesh);

        const rp = {
          mesh: mesh,
          rotSpeed: cfg.rotSpeed,
          deltaPos: new THREE.Vector3(),
          deltaRotY: 0,
          update: (dt) => {
            const dr = rp.rotSpeed * dt;
            rp.mesh.rotation.y += dr;
            rp.deltaRotY = dr;
          }
        };
        this.rotatingPlatforms.push(rp);
        this.physics.registerMovingPlatform(rp);

      } else if (cfg.type === 'falling') {
        const geo = new THREE.BoxGeometry(cfg.size, 0.8, cfg.size);
        const mesh = new THREE.Mesh(geo, this.crackedMat.clone());
        mesh.position.copy(cfg.pos);
        this.scene.add(mesh);

        const fp = {
          mesh: mesh,
          originalPos: cfg.pos.clone(),
          active: true,
          isTriggered: false,
          hasFallen: false,
          timer: 3.0,
          respawnTimer: 5.0,
          fallSpeed: 0
        };
        this.fallingPlatforms.push(fp);
        this.physics.registerFallingPlatform(fp);

      } else if (cfg.type === 'moving') {
        const geo = new THREE.BoxGeometry(...cfg.size);
        const mesh = new THREE.Mesh(geo, this.stoneMat);
        mesh.position.copy(cfg.start);
        this.scene.add(mesh);

        const mp = {
          mesh: mesh,
          startPos: cfg.start.clone(),
          endPos: cfg.end.clone(),
          speed: cfg.speed,
          phase: idx * 1.2,
          deltaPos: new THREE.Vector3(),
          update: (dt, time) => {
            const t = (Math.sin(time * mp.speed + mp.phase) + 1.0) / 2.0;
            const target = new THREE.Vector3().lerpVectors(mp.startPos, mp.endPos, t);
            mp.deltaPos.subVectors(target, mp.mesh.position);
            mp.mesh.position.copy(target);
          }
        };
        this.movingPlatforms.push(mp);
        this.physics.registerMovingPlatform(mp);

      } else if (cfg.type === 'timed') {
        const geo = new THREE.BoxGeometry(cfg.size, 0.8, cfg.size);
        const mesh = new THREE.Mesh(geo, this.etherealMat.clone());
        mesh.position.copy(cfg.pos);
        this.scene.add(mesh);
        this.physics.registerCollider(mesh);

        this.timedStones.push({
          mesh: mesh,
          period: cfg.period,
          active: true,
          update: (dt, time) => {
            const cycle = (time % cfg.period) / cfg.period;
            // Stone solid for first 65% of cycle, fades for 35%
            const isSolid = cycle < 0.65;
            mesh.material.opacity = isSolid ? (cycle > 0.5 ? 0.35 : 0.85) : 0.1;
            // Toggle collider
            const inColliders = this.physics.colliders.includes(mesh);
            if (isSolid && !inColliders) {
              this.physics.registerCollider(mesh);
            } else if (!isSolid && inColliders) {
              const i = this.physics.colliders.indexOf(mesh);
              if (i !== -1) this.physics.colliders.splice(i, 1);
            }
          }
        });

      } else if (cfg.type === 'safe') {
        const geo = new THREE.BoxGeometry(...cfg.size);
        const mesh = new THREE.Mesh(geo, this.stoneMat);
        mesh.position.copy(cfg.pos);
        this.scene.add(mesh);
        this.physics.registerCollider(mesh);
      }
    });
  }

  // ==========================================================================
  // STAGE 4: THE CELESTIAL ELEVATOR & ENERGY STONES
  // ==========================================================================
  buildStage4Elevator() {
    // Large circular floating elevator platform (sits flush on terrace floor Y = 63.0, top surface = 62.4 + 0.6 = 63.0)
    const elevatorGeo = new THREE.CylinderGeometry(6.5, 5.8, 1.2, 16);
    const elevatorMesh = new THREE.Mesh(elevatorGeo, this.goldTrimMat);
    elevatorMesh.position.set(0, 62.4, 335);
    elevatorMesh.castShadow = true;
    elevatorMesh.receiveShadow = true;
    this.scene.add(elevatorMesh);

    // Glowing Central Core in Elevator Floor
    const coreGeo = new THREE.CylinderGeometry(1.8, 1.8, 0.25, 12);
    this.elevatorCoreMesh = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0x000000,
      roughness: 0.2
    }));
    this.elevatorCoreMesh.position.set(0, 63.02, 335);
    this.scene.add(this.elevatorCoreMesh);

    // Elevator platform state object
    this.elevator = {
      mesh: elevatorMesh,
      coreMesh: this.elevatorCoreMesh,
      startY: 62.4,
      targetY: 124.5,
      isRising: false,
      isAscended: false,
      speed: 8.5,
      deltaPos: new THREE.Vector3(),
      update: (dt) => {
        if (!this.elevator.isRising) return;

        const currentY = this.elevator.mesh.position.y;
        if (currentY < this.elevator.targetY) {
          const moveY = Math.min(this.elevator.speed * dt, this.elevator.targetY - currentY);
          this.elevator.deltaPos.set(0, moveY, 0);
          this.elevator.mesh.position.y += moveY;
          this.elevator.coreMesh.position.y += moveY;

          // Sound rumble effect
          soundEngine.playElevatorHum?.();
        } else {
          this.elevator.isRising = false;
          this.elevator.isAscended = true;
          this.elevator.deltaPos.set(0, 0, 0);
          soundEngine.playPuzzleSolved();
        }
      }
    };

    this.physics.registerMovingPlatform(this.elevator);

    // Build 3 Glowing Energy Stones on Satellite Platforms
    this.energyStones.forEach(stone => {
      const stoneGroup = new THREE.Group();
      stoneGroup.position.copy(stone.pos);

      // Pedestal
      const pedGeo = new THREE.CylinderGeometry(0.8, 1.1, 1.6, 6);
      const ped = new THREE.Mesh(pedGeo, this.stoneMat);
      ped.position.y = 0.8;
      stoneGroup.add(ped);

      // Floating Crystal Core
      const crystalGeo = new THREE.OctahedronGeometry(0.65, 0);
      const crystalMat = new THREE.MeshStandardMaterial({
        color: stone.color,
        emissive: stone.color,
        emissiveIntensity: 1.8,
        roughness: 0.2
      });
      const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
      crystalMesh.position.y = 2.2;
      stoneGroup.add(crystalMesh);

      const light = new THREE.PointLight(stone.color, 1.5, 8.0);
      light.position.y = 2.2;
      stoneGroup.add(light);

      this.scene.add(stoneGroup);
      stone.group = stoneGroup;
      stone.crystal = crystalMesh;
      stone.light = light;

      // Energy ray to elevator base (created when activated)
      stone.beam = null;
    });

    // Moving Stone Obstacles sweeping horizontally during ascent (dodge mechanics)
    const obstacleHeights = [80, 95, 110];
    obstacleHeights.forEach((y, i) => {
      const obsGeo = new THREE.BoxGeometry(3.5, 1.5, 3.5);
      const obsMesh = new THREE.Mesh(obsGeo, this.crackedMat);
      obsMesh.position.set(-8, y, 335);
      this.scene.add(obsMesh);
      this.physics.registerCollider(obsMesh);

      this.elevatorObstacles.push({
        mesh: obsMesh,
        y: y,
        startX: -7,
        endX: 7,
        speed: 1.6 + i * 0.4,
        phase: i * 2.0,
        update: (dt, time) => {
          const t = (Math.sin(time * 2.2 + i * 1.5) + 1) / 2;
          obsMesh.position.x = THREE.MathUtils.lerp(-6.5, 6.5, t);
        }
      });
    });
  }

  // ==========================================================================
  // UPPER TEMPLE APPROACH: CELESTIAL SKY STEPS (Z: 341.5 -> 385.0, Y: ~125.0)
  // Bridges the sky chasm between the Celestial Elevator top and Stage 5 Temple
  // 6 Floating Vedic Stepping Stones across the empty space
  // ==========================================================================
  buildUpperTempleApproachPlatforms() {
    const approachTiles = [
      // Tile 1: Elevator Exit Threshold Step
      { pos: new THREE.Vector3(0.0, 124.8, 347.0), size: [4.8, 0.8, 3.8], type: 'rect', glowColor: 0x38bdf8 },
      // Tile 2: West Celestial Stepping Stone
      { pos: new THREE.Vector3(-3.2, 125.0, 354.5), size: [4.2, 0.8, 3.8], type: 'rect', glowColor: 0x818cf8 },
      // Tile 3: Central Floating Vedic Mandala Disc
      { pos: new THREE.Vector3(0.0, 125.2, 362.5), radius: 2.6, height: 0.8, type: 'circle', rotSpeed: 0.35, glowColor: 0xf59e0b },
      // Tile 4: East Celestial Stepping Stone
      { pos: new THREE.Vector3(3.2, 125.0, 370.5), size: [4.2, 0.8, 3.8], type: 'rect', glowColor: 0xa855f7 },
      // Tile 5: North Alignment Step
      { pos: new THREE.Vector3(0.0, 124.8, 378.0), size: [4.6, 0.8, 3.8], type: 'rect', glowColor: 0x38bdf8 },
      // Tile 6: Temple Grand Portal Threshold Step (seamlessly joins Courtyard at Z = 385)
      { pos: new THREE.Vector3(0.0, 125.0, 384.0), size: [6.0, 0.8, 3.8], type: 'rect', glowColor: 0xd4af37 }
    ];

    approachTiles.forEach((tile) => {
      let mesh;
      if (tile.type === 'circle') {
        const geo = new THREE.CylinderGeometry(tile.radius, tile.radius * 0.9, tile.height, 16);
        mesh = new THREE.Mesh(geo, this.goldTrimMat);
        mesh.position.copy(tile.pos);
        this.scene.add(mesh);

        // Center lotus inlay
        const inlayGeo = new THREE.CylinderGeometry(tile.radius * 0.6, tile.radius * 0.6, 0.05, 12);
        const inlayMat = new THREE.MeshStandardMaterial({
          color: tile.glowColor,
          emissive: tile.glowColor,
          emissiveIntensity: 1.5,
          roughness: 0.3
        });
        const inlay = new THREE.Mesh(inlayGeo, inlayMat);
        inlay.position.set(0, tile.height / 2 + 0.02, 0);
        mesh.add(inlay);

        // Rotating platform
        const rp = {
          mesh: mesh,
          rotSpeed: tile.rotSpeed,
          deltaPos: new THREE.Vector3(),
          deltaRotY: 0,
          update: (dt) => {
            const dRot = rp.rotSpeed * dt;
            rp.mesh.rotation.y += dRot;
            rp.deltaRotY = dRot;
          }
        };
        this.rotatingPlatforms.push(rp);
        this.physics.registerMovingPlatform(rp);
      } else {
        const geo = new THREE.BoxGeometry(...tile.size);
        mesh = new THREE.Mesh(geo, this.stoneMat);
        mesh.position.copy(tile.pos);
        this.scene.add(mesh);
        this.physics.registerCollider(mesh);

        // Gold carved trim medallion
        const rimMat = new THREE.MeshStandardMaterial({
          color: tile.glowColor,
          emissive: tile.glowColor,
          emissiveIntensity: 0.9,
          roughness: 0.35,
          metalness: 0.6
        });
        const rimGeo = new THREE.CylinderGeometry(tile.size[0] * 0.3, tile.size[0] * 0.3, 0.05, 12);
        const rim = new THREE.Mesh(rimGeo, rimMat);
        rim.position.set(0, tile.size[1] / 2 + 0.02, 0);
        mesh.add(rim);
      }

      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.approachPlatforms.push(mesh);

      // Inverted floating rock base underneath
      const baseWidth = tile.type === 'circle' ? tile.radius * 1.6 : tile.size[0] * 0.85;
      const baseGeo = new THREE.ConeGeometry(baseWidth / 2, 6.0, 6);
      const base = new THREE.Mesh(baseGeo, this.darkStoneMat || this.stoneMat);
      base.position.set(tile.pos.x, tile.pos.y - 3.4, tile.pos.z);
      base.rotation.x = Math.PI;
      this.scene.add(base);

      // Ethereal guide beacon light on each tile
      const light = new THREE.PointLight(tile.glowColor, 0.9, 7.0);
      light.position.set(tile.pos.x, tile.pos.y + 1.2, tile.pos.z);
      this.scene.add(light);
    });
  }

  // Activate an Energy Stone
  activateEnergyStone(stoneId) {
    const stone = this.energyStones.find(s => s.id === stoneId);
    if (!stone || stone.activated) return false;

    stone.activated = true;
    soundEngine.playInteract();

    // Beam of energy to elevator base
    const beamGeo = new THREE.CylinderGeometry(0.12, 0.12, 1, 8);
    const beamMat = new THREE.MeshStandardMaterial({
      color: stone.color,
      emissive: stone.color,
      emissiveIntensity: 3.0
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);

    const startPos = stone.pos.clone().add(new THREE.Vector3(0, 2.2, 0));
    const targetPos = new THREE.Vector3(0, 63.0, 335);
    const dist = startPos.distanceTo(targetPos);
    beam.scale.set(1, dist, 1);
    beam.position.copy(startPos).lerp(targetPos, 0.5);
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), targetPos.clone().sub(startPos).normalize());

    this.scene.add(beam);
    stone.beam = beam;

    // Check if all 3 stones are activated
    const allActivated = this.energyStones.every(s => s.activated);
    if (allActivated) {
      // Light up elevator core
      this.elevatorCoreMesh.material.color.setHex(0x38bdf8);
      this.elevatorCoreMesh.material.emissive.setHex(0x0284c7);
      this.elevatorCoreMesh.material.emissiveIntensity = 2.5;
      soundEngine.playPuzzleSolved();
    }

    return true;
  }

  // Activate elevator to ascend
  startElevatorAscent() {
    if (!this.elevator || this.elevator.isRising || this.elevator.isAscended) return false;
    const allActivated = this.energyStones.every(s => s.activated);
    if (!allActivated) return false;

    this.elevator.isRising = true;
    soundEngine.playDoorOpen();
    return true;
  }

  update(dt, elapsedTime) {
    // Update rotating platforms
    for (const rp of this.rotatingPlatforms) {
      rp.update(dt);
    }

    // Update timed ethereal platforms
    for (const tp of this.timedStones) {
      tp.update(dt, elapsedTime);
    }

    // Update elevator
    if (this.elevator) {
      this.elevator.update(dt);
    }

    // Update elevator obstacles
    if (this.elevator && this.elevator.isRising) {
      for (const obs of this.elevatorObstacles) {
        obs.update(dt, elapsedTime);
      }
    }

    // Pulse activated energy stone crystals
    this.energyStones.forEach(stone => {
      if (stone.crystal) {
        stone.crystal.rotation.y += 1.2 * dt;
        stone.crystal.rotation.x += 0.6 * dt;
      }
    });
  }
}

