/**
 * js/combat.js
 * Combat System, Projectiles, Hit Detection, and Particle Effects for "Awakening of the Stone Soldiers"
 */

const THREE = window.THREE;

export class CombatSystem {
  constructor(scene, camera, audio, ui) {
    this.scene = scene;
    this.camera = camera;
    this.audio = audio;
    this.ui = ui;

    // Active Projectiles & AOE Spells
    this.projectiles = []; // Q: Water bolts
    this.waves = [];       // E: Water waves
    this.bursts = [];      // R: Water 360 bursts

    // Particle pool / active particle emitters
    this.particles = [];
  }

  // --- ATTACK EXECUTION ---

  // Basic Sword Slash Damage Check
  executeSwordAttack(player, enemies) {
    // Face the camera's forward aim direction
    const aimDir = player.getCameraForwardXZ();
    player.faceDirection(aimDir);

    const pPos = player.position;
    const forward = player.getForwardVector();
    const range = 4.2;
    const damage = 25;
    let hitCount = 0;

    enemies.forEach((enemy) => {
      if (enemy.isDead) return;

      const toEnemy = enemy.position.clone().sub(pPos);
      const dist = toEnemy.length();
      const effectiveRange = enemy.isCarrier ? (range + 0.6) : range;

      if (dist <= effectiveRange) {
        toEnemy.normalize();
        const dot = forward.dot(toEnemy);

        // Within 120 degree frontal arc
        if (dot > 0.32) {
          hitCount++;
          // Apply damage
          const isKilled = enemy.takeDamage(damage);
          // Apply knockback
          enemy.applyKnockback(toEnemy, 3.5);

          // Visual & audio feedback
          this.spawnStoneChips(enemy.position);
          this.audio.playEnemyHit();
          this.showScreenDamage(enemy.position, damage, 'enemy-hurt');

          if (isKilled) {
            this.handleEnemyKilled(enemy);
          }
        }
      }
    });

    return hitCount > 0;
  }

  // Heavy 360 Spin Strike Damage Check
  executeHeavyAttack(player, enemies) {
    const aimDir = player.getCameraForwardXZ();
    player.faceDirection(aimDir);

    const pPos = player.position;
    const range = 5.2;
    const damage = 50;
    let hitCount = 0;

    // Shockwave ring particle
    this.spawnRadialWave(pPos, range, 0xf7d560);

    enemies.forEach((enemy) => {
      if (enemy.isDead) return;

      const toEnemy = enemy.position.clone().sub(pPos);
      const dist = toEnemy.length();
      const effectiveRange = enemy.isCarrier ? (range + 0.6) : range;

      if (dist <= effectiveRange) {
        hitCount++;
        toEnemy.normalize();
        const isKilled = enemy.takeDamage(damage);
        enemy.applyKnockback(toEnemy, 7.5);

        this.spawnStoneChips(enemy.position, 18);
        this.audio.playEnemyHit();
        this.showScreenDamage(enemy.position, damage, 'enemy-hurt');

        if (isKilled) {
          this.handleEnemyKilled(enemy);
        }
      }
    });

    return hitCount > 0;
  }

  // Q: Launch Water Projectile
  castWaterProjectile(player) {
    if (!player.canCastQ()) return;
    player.consumeQ();

    // Turn character toward horizontal aim direction
    const horizontalAim = player.getCameraForwardXZ();
    player.faceDirection(horizontalAim);

    // Aim 3D vector from camera through target
    const aim3D = player.getCameraAimDirection();
    const shootDir = new THREE.Vector3(
      aim3D.x,
      Math.max(-0.25, Math.min(0.28, aim3D.y)),
      aim3D.z
    ).normalize();

    const spawnPos = player.position.clone().add(new THREE.Vector3(0, 1.4, 0)).addScaledVector(horizontalAim, 1.0);

    // 3D Mesh for water bolt
    const group = new THREE.Group();
    const coreGeo = new THREE.SphereGeometry(0.38, 12, 12);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      emissive: 0x0088cc,
      emissiveIntensity: 1.4,
      roughness: 0.1,
      transparent: true,
      opacity: 0.92
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Orbiting water ring
    const ringGeo = new THREE.TorusGeometry(0.55, 0.09, 6, 16);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x80e5ff });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    group.add(ring);

    group.position.copy(spawnPos);
    this.scene.add(group);

    this.projectiles.push({
      mesh: group,
      core: core,
      ring: ring,
      position: spawnPos,
      direction: shootDir,
      speed: 36.0,
      lifetime: 2.2,
      damage: 45,
      splashRadius: 4.8
    });

    this.audio.playWaterShoot();
    this.ui.showToast("Water Projectile unleashed!", 1500);
  }

  // E: Cast Water Wave
  castWaterWave(player) {
    if (!player.canCastE()) return;
    player.consumeE();

    // Forward direction from camera horizontal angle
    const forward = player.getCameraForwardXZ();
    player.faceDirection(forward);

    const spawnPos = player.position.clone().addScaledVector(forward, 1.5);
    spawnPos.y = 0.5;

    // Crescent surge wave mesh
    const waveGeo = new THREE.CylinderGeometry(3.8, 4.4, 1.2, 18, 1, true, -Math.PI / 2.8, (2 * Math.PI) / 2.8);
    const waveMat = new THREE.MeshStandardMaterial({
      color: 0x0088cc,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.position.copy(spawnPos);
    const rotY = Math.atan2(forward.x, forward.z);
    waveMesh.rotation.y = rotY + Math.PI;

    this.scene.add(waveMesh);

    this.waves.push({
      mesh: waveMesh,
      position: spawnPos,
      direction: forward.clone(),
      speed: 20.0,
      lifetime: 1.5,
      damage: 40,
      hitEnemies: new Set()
    });

    this.audio.playWaterWave();
    this.ui.showToast("Tidal Wave surges through the ruins!", 1500);
  }

  // R: 360-Degree Water Burst
  castWaterBurst(player, enemies) {
    if (!player.canCastR()) return;
    player.consumeR();

    const pPos = player.position.clone();
    const maxRadius = 12.5; // Large combat radius protecting Aariv
    const damage = 65;

    // Create visual expanding ring on ground
    const ringGeo = new THREE.RingGeometry(0.8, 2.2, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.set(pPos.x, 0.4, pPos.z);
    this.scene.add(ringMesh);

    this.bursts.push({
      mesh: ringMesh,
      currentRadius: 1.0,
      maxRadius: maxRadius,
      expandSpeed: 28.0,
      opacity: 1.0
    });

    // Burst water droplet particles in all 360 degrees
    this.spawnWaterExplosion(pPos, 40);
    this.audio.playWaterBurst();

    // Damage all surrounding enemies in 360 degrees (front, back, left, right)
    enemies.forEach((enemy) => {
      if (enemy.isDead) return;

      const dx = enemy.position.x - pPos.x;
      const dz = enemy.position.z - pPos.z;
      const dist = Math.hypot(dx, dz);

      if (dist <= maxRadius) {
        const toEnemy = new THREE.Vector3(dx, 0, dz).normalize();
        const isKilled = enemy.takeDamage(damage);
        enemy.applyKnockback(toEnemy, 9.5);

        this.spawnStoneChips(enemy.position, 16);
        this.showScreenDamage(enemy.position, damage, 'water-hurt');

        if (isKilled) {
          this.handleEnemyKilled(enemy);
        }
      }
    });

    this.ui.showToast("360° Water Burst repels the stone legion!", 1800);
  }

  // --- UPDATE & COLLISION LOOPS ---

  update(dt, enemies) {
    // 1. Update Water Projectiles (Q)
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.lifetime -= dt;

      // Move forward
      p.position.addScaledVector(p.direction, p.speed * dt);
      p.mesh.position.copy(p.position);
      p.ring.rotation.x += dt * 10;
      p.ring.rotation.y += dt * 8;

      let collided = false;

      // Check collision with any active enemy (accounting for enemy body height)
      for (let j = 0; j < enemies.length; j++) {
        const enemy = enemies[j];
        if (enemy.isDead) continue;

        const dx = p.position.x - enemy.position.x;
        const dz = p.position.z - enemy.position.z;
        const horizDist = Math.hypot(dx, dz);
        const vertDist = Math.abs(p.position.y - (enemy.position.y + (enemy.isCarrier ? 1.8 : 1.2)));
        const maxH = enemy.isCarrier ? 2.8 : 2.0;
        const maxV = enemy.isCarrier ? 2.6 : 1.9;

        if (horizDist < maxH && vertDist < maxV) {
          collided = true;
          this.triggerProjectileExplosion(p, enemies);
          break;
        }
      }

      // Check collision with arena borders (radius 48) or lifetime expiration
      if (!collided && (p.position.length() > 46 || p.lifetime <= 0)) {
        collided = true;
        this.triggerProjectileExplosion(p, enemies);
      }

      if (collided) {
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    // 2. Update Water Waves (E)
    for (let i = this.waves.length - 1; i >= 0; i--) {
      const w = this.waves[i];
      w.lifetime -= dt;

      w.position.addScaledVector(w.direction, w.speed * dt);
      w.mesh.position.copy(w.position);
      w.mesh.scale.x += dt * 0.95; // Expands outward

      // Check hit with enemies in front of wave
      enemies.forEach((enemy) => {
        if (enemy.isDead || w.hitEnemies.has(enemy)) return;

        const dx = enemy.position.x - w.position.x;
        const dz = enemy.position.z - w.position.z;
        const dist = Math.hypot(dx, dz);

        if (dist < (3.8 * w.mesh.scale.x)) {
          const toEnemy = new THREE.Vector3(dx, 0, dz).normalize();
          if (w.direction.dot(toEnemy) > -0.3) {
            w.hitEnemies.add(enemy);
            const isKilled = enemy.takeDamage(w.damage);
            enemy.applyKnockback(w.direction, 6.0);

            this.spawnWaterExplosion(enemy.position, 14);
            this.showScreenDamage(enemy.position, w.damage, 'water-hurt');

            if (isKilled) {
              this.handleEnemyKilled(enemy);
            }
          }
        }
      });

      if (w.lifetime <= 0) {
        this.scene.remove(w.mesh);
        this.waves.splice(i, 1);
      }
    }

    // 3. Update Water Bursts (R)
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.currentRadius += b.expandSpeed * dt;
      b.opacity -= dt * 1.5;

      const scale = b.currentRadius;
      b.mesh.scale.set(scale, scale, scale);
      b.mesh.material.opacity = Math.max(0, b.opacity);

      if (b.opacity <= 0 || b.currentRadius >= b.maxRadius) {
        this.scene.remove(b.mesh);
        this.bursts.splice(i, 1);
      }
    }

    // 4. Update Particle Systems
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const part = this.particles[i];
      part.lifetime -= dt;

      part.position.addScaledVector(part.velocity, dt);
      part.mesh.position.copy(part.position);

      if (part.mesh.material.opacity !== undefined) {
        part.mesh.material.opacity = Math.max(0, part.lifetime / part.maxLifetime);
      }

      if (part.lifetime <= 0) {
        this.scene.remove(part.mesh);
        this.particles.splice(i, 1);
      }
    }
  }

  triggerProjectileExplosion(p, enemies) {
    this.audio.playWaterExplosion();
    this.spawnWaterExplosion(p.position, 28);

    // Area of effect damage
    enemies.forEach((enemy) => {
      if (enemy.isDead) return;
      const dx = enemy.position.x - p.position.x;
      const dz = enemy.position.z - p.position.z;
      const horizDist = Math.hypot(dx, dz);

      if (horizDist <= p.splashRadius) {
        const falloff = 1 - (horizDist / p.splashRadius) * 0.35;
        const finalDmg = Math.round(p.damage * Math.max(0.65, falloff));
        const isKilled = enemy.takeDamage(finalDmg);

        const pushDir = new THREE.Vector3(dx || 0.01, 0, dz || 0.01).normalize();
        enemy.applyKnockback(pushDir, 5.5);

        this.showScreenDamage(enemy.position, finalDmg, 'water-hurt');

        if (isKilled) {
          this.handleEnemyKilled(enemy);
        }
      }
    });
  }

  handleEnemyKilled(enemy) {
    this.audio.playEnemyDeath();
    this.spawnStoneCrumbleDebris(enemy.position);
  }

  // --- VISUAL PARTICLES ---

  spawnStoneChips(pos, count = 10) {
    for (let i = 0; i < count; i++) {
      const geo = new THREE.BoxGeometry(0.12, 0.12, 0.12);
      const mat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos).add(new THREE.Vector3(0, 1.2, 0));

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 6,
        Math.random() * 5 + 1.5,
        (Math.random() - 0.5) * 6
      );

      this.scene.add(mesh);
      this.particles.push({
        mesh,
        position: mesh.position.clone(),
        velocity: vel,
        lifetime: 0.55,
        maxLifetime: 0.55
      });
    }
  }

  spawnStoneCrumbleDebris(pos) {
    for (let i = 0; i < 18; i++) {
      const geo = new THREE.DodecahedronGeometry(0.18 + Math.random() * 0.15, 0);
      const mat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos).add(new THREE.Vector3(
        (Math.random() - 0.5) * 1.2,
        Math.random() * 1.5 + 0.2,
        (Math.random() - 0.5) * 1.2
      ));

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 4,
        Math.random() * 4 + 0.5,
        (Math.random() - 0.5) * 4
      );

      this.scene.add(mesh);
      this.particles.push({
        mesh,
        position: mesh.position.clone(),
        velocity: vel,
        lifetime: 0.85,
        maxLifetime: 0.85
      });
    }
  }

  spawnWaterExplosion(pos, count = 20) {
    for (let i = 0; i < count; i++) {
      const geo = new THREE.SphereGeometry(0.14, 6, 6);
      const mat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.85 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos).add(new THREE.Vector3(0, 1.0, 0));

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 9,
        Math.random() * 7 + 2,
        (Math.random() - 0.5) * 9
      );

      this.scene.add(mesh);
      this.particles.push({
        mesh,
        position: mesh.position.clone(),
        velocity: vel,
        lifetime: 0.6,
        maxLifetime: 0.6
      });
    }
  }

  spawnRadialWave(pos, radius, colorHex) {
    const geo = new THREE.RingGeometry(0.2, radius, 24);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(pos.x, 0.2, pos.z);
    this.scene.add(mesh);

    this.particles.push({
      mesh,
      position: mesh.position,
      velocity: new THREE.Vector3(0, 0, 0),
      lifetime: 0.35,
      maxLifetime: 0.35
    });
  }

  // Floating screen-space damage numbers
  showScreenDamage(worldPos, amount, type) {
    const p = worldPos.clone().add(new THREE.Vector3(0, 2.2, 0));
    p.project(this.camera);

    // Behind camera check
    if (p.z > 1) return;

    const x = (p.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-(p.y * 0.5) + 0.5) * window.innerHeight;

    this.ui.showFloatingDamage(amount, { x, y }, type);
  }

  clearAll() {
    this.projectiles.forEach(p => this.scene.remove(p.mesh));
    this.waves.forEach(w => this.scene.remove(w.mesh));
    this.bursts.forEach(b => this.scene.remove(b.mesh));
    this.particles.forEach(pt => this.scene.remove(pt.mesh));
    this.projectiles = [];
    this.waves = [];
    this.bursts = [];
    this.particles = [];
  }
}
