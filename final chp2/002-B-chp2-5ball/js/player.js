/**
 * The Lost Astras — Player Character: Eldrin the Wanderer
 * White-haired fantasy adventurer with dynamic multi-node cape cloth physics,
 * running stride cycles, landing squash/stretch, and recovery mechanics.
 */
class Player {
  constructor(x = 120, y = 560) {
    this.x = x;
    this.y = y;
    this.width = 38;
    this.height = 68;

    this.vx = 0;
    this.vy = 0;
    this.facing = 1; // 1 = right, -1 = left
    this.onGround = false;

    // Player Lives (Exactly 3)
    this.lives = 3;
    this.maxLives = 3;
    this.invulnerableTimer = 0;

    // Double Jump State
    this.jumpsRemaining = 2;
    this.maxJumps = 2;

    // Health & Energy
    this.health = 100;
    this.maxHealth = 100;
    this.energy = 100;
    this.maxEnergy = 100;

    // Timers
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.dropThroughTimer = 0;
    this.landSquash = 0;

    // State machine: 'idle', 'walk', 'run', 'jump', 'fall', 'land', 'interact', 'recover'
    this.state = 'idle';
    this.animTime = 0;
    this.isRecovering = false;
    this.recoveryTimer = 0;

    // Dynamic Cape Physics (Cloth Verlet nodes)
    this.capeNodes = [];
    const numNodes = 7;
    for (let i = 0; i < numNodes; i++) {
      this.capeNodes.push({
        x: this.x - this.facing * (i * 5),
        y: this.y + 20 + i * 7,
        oldX: this.x - this.facing * (i * 5),
        oldY: this.y + 20 + i * 7
      });
    }

    // Footstep timer
    this.stepTimer = 0;
  }

  update(dt, input) {
    if (this.invulnerableTimer > 0) {
      this.invulnerableTimer = Math.max(0, this.invulnerableTimer - dt);
    }

    if (this.isRecovering) {
      this.recoveryTimer -= dt;
      if (this.recoveryTimer <= 0) {
        this._finishRecovery();
      }
      return;
    }

    this.animTime += dt;

    // Landing squash decay
    if (this.landSquash > 0) {
      this.landSquash = Math.max(0, this.landSquash - dt * 2.5);
    }

    // Determine State
    if (!this.onGround) {
      this.state = this.vy < 0 ? 'jump' : 'fall';
    } else if (Math.abs(this.vx) > 180) {
      this.state = 'run';
    } else if (Math.abs(this.vx) > 15) {
      this.state = 'walk';
    } else {
      this.state = 'idle';
    }

    // Footstep audio during run/walk
    if (this.onGround && Math.abs(this.vx) > 20) {
      this.stepTimer += dt;
      const stepInterval = Math.abs(this.vx) > 180 ? 0.28 : 0.42;
      if (this.stepTimer >= stepInterval) {
        this.stepTimer = 0;
        if (window.gameInstance) {
          if (window.gameInstance.audio) window.gameInstance.audio.playStep();
          if (window.gameInstance.effects) {
            window.gameInstance.effects.spawnRunDust(
              this.x + this.width / 2,
              this.y + this.height,
              this.facing
            );
          }
        }
      }
    } else {
      this.stepTimer = 0;
    }

    // Update Cape Verlet Physics
    this._updateCapePhysics(dt);
  }

  _updateCapePhysics(dt) {
    const anchorX = this.x + (this.facing === 1 ? 12 : 26);
    const anchorY = this.y + 24;

    this.capeNodes[0].x = anchorX;
    this.capeNodes[0].y = anchorY;

    const gravity = 800;
    const wind = -this.facing * (Math.abs(this.vx) * 0.9 + 40);

    for (let i = 1; i < this.capeNodes.length; i++) {
      const node = this.capeNodes[i];
      const vx = (node.x - node.oldX) * 0.88;
      const vy = (node.y - node.oldY) * 0.88;

      node.oldX = node.x;
      node.oldY = node.y;

      node.x += vx + (wind + (this.vy < 0 ? -20 : 40)) * dt * 0.15;
      node.y += vy + gravity * dt * dt * 0.6;
    }

    // Constrain distance between consecutive nodes
    const segmentLen = 7.5;
    for (let iter = 0; iter < 4; iter++) {
      for (let i = 0; i < this.capeNodes.length - 1; i++) {
        const n1 = this.capeNodes[i];
        const n2 = this.capeNodes[i + 1];

        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
        const diff = (dist - segmentLen) / dist;

        if (i === 0) {
          n2.x -= dx * diff;
          n2.y -= dy * diff;
        } else {
          n1.x += dx * diff * 0.5;
          n1.y += dy * diff * 0.5;
          n2.x -= dx * diff * 0.5;
          n2.y -= dy * diff * 0.5;
        }
      }
    }
  }

  loseLife(hazardName = 'Hazard') {
    if (this.isRecovering || this.invulnerableTimer > 0) return;

    this.lives = Math.max(0, this.lives - 1);
    this.invulnerableTimer = 2.0;

    if (window.gameInstance && window.gameInstance.ui) {
      window.gameInstance.ui.updateLives(this.lives);
    }

    if (this.lives <= 0) {
      if (window.gameInstance) {
        window.gameInstance.triggerGameOver();
      }
      return;
    }

    this.triggerFallRecovery(`Lost a life to ${hazardName}! (${this.lives} remaining)`);
  }

  triggerFallRecovery(customMsg) {
    if (this.isRecovering) return;
    this.isRecovering = true;
    this.recoveryTimer = 0.85;

    if (window.gameInstance) {
      if (window.gameInstance.audio) window.gameInstance.audio.playFallRecovery();
      if (window.gameInstance.effects) {
        window.gameInstance.effects.spawnAstraCollectBurst(this.x + this.width / 2, this.y + this.height / 2);
      }
      if (window.gameInstance.ui) {
        window.gameInstance.ui.showToast(customMsg || `Respawned at Checkpoint (${this.lives}/3 Lives)`);
      }
    }
  }

  _finishRecovery() {
    this.isRecovering = false;
    this.recoveryTimer = 0;
    if (window.gameInstance && window.gameInstance.respawnAtCheckpoint) {
      window.gameInstance.respawnAtCheckpoint();
    } else if (window.gameInstance && window.gameInstance.level) {
      const cp = window.gameInstance.level.checkpointReached ? window.gameInstance.level.currentCheckpoint : window.gameInstance.level.spawnPoint;
      this.x = cp.x;
      this.y = cp.y - 10;
      this.vx = 0;
      this.vy = 0;
      this.onGround = true;
      this.jumpsRemaining = this.maxJumps;
    }
  }

  // --- Rendering ---

  draw(ctx) {
    if (this.isRecovering) {
      // Swirling dissolution effect during recovery
      const time = performance.now() * 0.005;
      ctx.save();
      ctx.fillStyle = '#6effff';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 18;
      for (let i = 0; i < 8; i++) {
        const a = time + (i * Math.PI) / 4;
        const r = 16 * (this.recoveryTimer / 0.85);
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2 + Math.cos(a) * r, this.y + this.height / 2 + Math.sin(a) * r, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    ctx.save();

    // Damage immunity flashing
    if (this.invulnerableTimer > 0) {
      if (Math.floor(this.invulnerableTimer * 14) % 2 === 0) {
        ctx.globalAlpha = 0.35;
      }
    }

    ctx.translate(this.x + this.width / 2, this.y + this.height);

    // Landing Squash & Stretch
    let scaleX = 1;
    let scaleY = 1;
    if (this.landSquash > 0) {
      scaleX = 1 + this.landSquash * 0.45;
      scaleY = 1 - this.landSquash * 0.45;
    } else if (!this.onGround) {
      scaleX = 0.92;
      scaleY = 1.08;
    }

    ctx.scale(this.facing * scaleX, scaleY);
    ctx.translate(0, -this.height);

    // 1. Draw Flowing Cape (behind character)
    this._drawCape(ctx);

    // 2. Draw Legs & Stride Animation
    this._drawLegs(ctx);

    // 3. Draw Adventurer Tunic, Belt & Pauldron
    this._drawTorso(ctx);

    // 4. Draw Head, Silver Hair & Face
    this._drawHead(ctx);

    // 5. Draw Arms & Hands
    this._drawArms(ctx);

    ctx.restore();
  }

  _drawCape(ctx) {
    ctx.save();
    // Cape gradient: Royal Midnight Blue to Deep Azure
    const capeGrad = ctx.createLinearGradient(0, 20, 0, 65);
    capeGrad.addColorStop(0, '#132c4a');
    capeGrad.addColorStop(0.5, '#0c1b30');
    capeGrad.addColorStop(1, '#07101e');

    ctx.fillStyle = capeGrad;
    ctx.strokeStyle = '#22557c';
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(0, 22);

    // Follow nodes offset relative to player center
    for (let i = 1; i < this.capeNodes.length; i++) {
      const node = this.capeNodes[i];
      const relX = (node.x - (this.x + this.width / 2)) * this.facing;
      const relY = node.y - this.y;
      const widthSpread = (i / this.capeNodes.length) * 14;

      ctx.lineTo(relX - widthSpread, relY);
    }

    for (let i = this.capeNodes.length - 1; i >= 1; i--) {
      const node = this.capeNodes[i];
      const relX = (node.x - (this.x + this.width / 2)) * this.facing;
      const relY = node.y - this.y;
      const widthSpread = (i / this.capeNodes.length) * 14;

      ctx.lineTo(relX + widthSpread, relY);
    }

    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawLegs(ctx) {
    ctx.save();
    const cycle = (this.state === 'walk' || this.state === 'run')
      ? Math.sin(this.animTime * (this.state === 'run' ? 16 : 11))
      : 0;

    // Dark trousers
    ctx.strokeStyle = '#1b2d3d';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';

    // Left leg
    const lFootX = -5 + cycle * 12;
    const lFootY = 66 - Math.max(0, cycle) * 8;
    ctx.beginPath();
    ctx.moveTo(-4, 42);
    ctx.lineTo(lFootX, lFootY);
    ctx.stroke();

    // Right leg
    const rFootX = 5 - cycle * 12;
    const rFootY = 66 - Math.max(0, -cycle) * 8;
    ctx.beginPath();
    ctx.moveTo(4, 42);
    ctx.lineTo(rFootX, rFootY);
    ctx.stroke();

    // Sturdy leather boots with brass buckles
    ctx.fillStyle = '#442d20';
    ctx.fillRect(lFootX - 4, lFootY - 6, 9, 7);
    ctx.fillRect(rFootX - 4, rFootY - 6, 9, 7);

    ctx.fillStyle = '#e5c46e';
    ctx.fillRect(lFootX - 2, lFootY - 4, 3, 3);
    ctx.fillRect(rFootX - 2, rFootY - 4, 3, 3);

    ctx.restore();
  }

  _drawTorso(ctx) {
    ctx.save();
    // Dark Teal Adventurer Tunic
    const tunicGrad = ctx.createLinearGradient(-10, 20, 10, 44);
    tunicGrad.addColorStop(0, '#1c4a52');
    tunicGrad.addColorStop(0.6, '#13353b');
    tunicGrad.addColorStop(1, '#0c2226');

    ctx.fillStyle = tunicGrad;
    ctx.beginPath();
    ctx.roundRect(-10, 22, 20, 24, [4, 4, 2, 2]);
    ctx.fill();

    // Crossed leather chest harness
    ctx.strokeStyle = '#573d27';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-9, 23);
    ctx.lineTo(7, 42);
    ctx.moveTo(7, 23);
    ctx.lineTo(-9, 42);
    ctx.stroke();

    // Heavy leather belt with ornate brass buckle
    ctx.fillStyle = '#3a2618';
    ctx.fillRect(-10, 40, 20, 5);
    ctx.fillStyle = '#f0d277';
    ctx.fillRect(-3, 39, 6, 7);

    // Pauldron on shoulder (leather armor with gold trim)
    ctx.fillStyle = '#4e3827';
    ctx.beginPath();
    ctx.arc(6, 23, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#eed382';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.restore();
  }

  _drawHead(ctx) {
    ctx.save();

    // Face / Head skin tone
    ctx.fillStyle = '#e8cbb0';
    ctx.beginPath();
    ctx.arc(0, 14, 8.5, 0, Math.PI * 2);
    ctx.fill();

    // Determined eye & eye brow
    ctx.fillStyle = '#223c4d';
    ctx.fillRect(3, 12, 3, 2);
    ctx.fillStyle = '#59d8e8'; // cyan glowing iris
    ctx.fillRect(4, 13, 2, 1.5);

    // Glowing cyan rune earring
    ctx.fillStyle = '#00f5ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.arc(-4, 16, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Flowing Silver / White Hair
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#f2f8fc';
    const hairBob = Math.sin(this.animTime * 6) * 1.5;

    ctx.beginPath();
    ctx.moveTo(-8, 14);
    ctx.quadraticCurveTo(-7, 4, 0, 5);
    ctx.quadraticCurveTo(8, 4, 8, 12);
    ctx.lineTo(7, 16);
    ctx.lineTo(4, 11);
    ctx.lineTo(1, 15);
    ctx.lineTo(-2, 10);
    ctx.lineTo(-5, 16);
    ctx.closePath();
    ctx.fill();

    // Long silver mane flowing back in wind
    const hairWind = -this.facing * (Math.abs(this.vx) * 0.05 + 5);
    ctx.beginPath();
    ctx.moveTo(-6, 10);
    ctx.quadraticCurveTo(-14 + hairWind, 12 + hairBob, -18 + hairWind, 22 + hairBob);
    ctx.quadraticCurveTo(-10, 18, -4, 16);
    ctx.closePath();
    ctx.fill();

    // Hair highlights
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3, 6);
    ctx.lineTo(4, 7);
    ctx.stroke();

    ctx.restore();
  }

  _drawArms(ctx) {
    ctx.save();
    const cycle = (this.state === 'walk' || this.state === 'run')
      ? Math.sin(this.animTime * (this.state === 'run' ? 16 : 11))
      : 0;

    ctx.strokeStyle = '#1a434c';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';

    // Front arm
    const handX = 7 - cycle * 8;
    const handY = 32 + Math.abs(cycle) * 6;

    ctx.beginPath();
    ctx.moveTo(5, 24);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    // Leather bracer / hand
    ctx.fillStyle = '#573d27';
    ctx.beginPath();
    ctx.arc(handX, handY, 3, 0, Math.PI * 2);
    ctx.fill();

    // If player is interacting, spark of cyan magic at fingertips
    if (this.state === 'interact') {
      ctx.fillStyle = '#6effff';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(handX + 3, handY - 2, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

window.Player = Player;
