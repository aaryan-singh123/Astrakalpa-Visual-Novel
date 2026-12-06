/**
 * The Lost Astras — Physics Engine
 * Robust AABB platformer physics with sub-step resolution, coyote time, jump buffering, and one-way platform handling.
 */
class PhysicsEngine {
  constructor() {
    this.gravity = 1480;         // px / s^2
    this.maxFallSpeed = 950;     // px / s
    this.moveSpeed = 310;        // px / s
    this.acceleration = 1900;    // px / s^2
    this.groundFriction = 1750;  // px / s^2
    this.airDrag = 850;          // px / s^2
    this.jumpForce = -575;       // px / s
    this.jumpCutMultiplier = 0.5; // When jump key released early
  }

  /**
   * Updates player physics against level platforms using sub-stepping to prevent tunnelling.
   */
  updatePlayer(player, level, input, dt) {
    if (player.isRecovering || dt <= 0) {
      if (player.isRecovering) {
        player.vx = 0;
        player.vy = 0;
      }
      return;
    }

    // --- Timers: Coyote time & Jump buffer ---
    if (player.onGround) {
      player.coyoteTimer = 0.12; // 120ms buffer after leaving edge
    } else {
      player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
    }

    if (input.wasJustPressed('jump')) {
      player.jumpBufferTimer = 0.15; // 150ms jump buffer
    } else {
      player.jumpBufferTimer = Math.max(0, player.jumpBufferTimer - dt);
    }

    // --- Horizontal Movement ---
    let moveDir = 0;
    if (input.isDown('left')) moveDir -= 1;
    if (input.isDown('right')) moveDir += 1;

    const currentFriction = player.onGround ? this.groundFriction : this.airDrag;

    if (moveDir !== 0) {
      player.facing = moveDir;
      player.vx += moveDir * this.acceleration * dt;
      if (Math.abs(player.vx) > this.moveSpeed) {
        player.vx = Math.sign(player.vx) * this.moveSpeed;
      }
    } else {
      // Decelerate toward zero
      if (Math.abs(player.vx) <= currentFriction * dt) {
        player.vx = 0;
      } else {
        player.vx -= Math.sign(player.vx) * currentFriction * dt;
      }
    }

    // --- Jump Handling (Single & Double Jump) ---
    const canGroundJump = player.onGround || player.coyoteTimer > 0;
    if (player.jumpBufferTimer > 0) {
      if (canGroundJump) {
        // First jump from ground or coyote time
        player.vy = this.jumpForce;
        player.onGround = false;
        player.coyoteTimer = 0;
        player.jumpBufferTimer = 0;
        player.jumpsRemaining = 1; // 1 double jump left
        player.state = 'jump';
        if (window.gameInstance && window.gameInstance.audio) {
          window.gameInstance.audio.playJump();
        }
        if (window.gameInstance && window.gameInstance.effects) {
          window.gameInstance.effects.spawnJumpDust(player.x + player.width / 2, player.y + player.height);
        }
      } else if (player.jumpsRemaining > 0 && input.wasJustPressed('jump')) {
        // Airborne Double Jump: works while rising or falling!
        player.vy = this.jumpForce * 0.94;
        player.jumpsRemaining = 0;
        player.jumpBufferTimer = 0;
        player.state = 'jump';
        if (window.gameInstance && window.gameInstance.audio) {
          window.gameInstance.audio.playJump();
        }
        if (window.gameInstance && window.gameInstance.effects) {
          window.gameInstance.effects.spawnDoubleJumpBurst(player.x + player.width / 2, player.y + player.height / 2);
        }
      }
    }

    // Variable jump height: release early cuts upward momentum
    if (!input.isDown('jump') && player.vy < 0) {
      player.vy += this.gravity * (1 - this.jumpCutMultiplier) * dt;
    }

    // --- Gravity ---
    player.vy += this.gravity * dt;
    if (player.vy > this.maxFallSpeed) {
      player.vy = this.maxFallSpeed;
    }

    // --- One-way platform drop through (S + Jump or Down) ---
    const dropThrough = input.isDown('down') && input.wasJustPressed('jump');
    if (dropThrough) {
      player.dropThroughTimer = 0.25; // 250ms ignore one-way tops
    } else {
      player.dropThroughTimer = Math.max(0, player.dropThroughTimer - dt);
    }

    // --- Movement Resolution with Sub-stepping ---
    const wasOnGround = player.onGround;

    // Convey with Moving Platform if stood upon on previous frame
    if (wasOnGround && player.standingPlatform && player.standingPlatform.isMoving) {
      player.x += (player.standingPlatform.vx || 0) * dt;
      player.y += (player.standingPlatform.vy || 0) * dt;
    }

    player.onGround = false;
    player.standingPlatform = null;

    const subSteps = 3;
    const subDt = dt / subSteps;

    for (let s = 0; s < subSteps; s++) {
      // Move Horizontally
      player.x += player.vx * subDt;
      this._resolveHorizontalCollisions(player, level.platforms);

      // Clamp to World Horizontal Bounds
      if (player.x < 10) {
        player.x = 10;
        player.vx = 0;
      } else if (player.x + player.width > level.width - 10) {
        player.x = level.width - 10 - player.width;
        player.vx = 0;
      }

      // Move Vertically
      const prevY = player.y;
      player.y += player.vy * subDt;
      this._resolveVerticalCollisions(player, level.platforms, prevY);
    }

    // Landing detection
    if (!wasOnGround && player.onGround) {
      player.jumpsRemaining = player.maxJumps; // Reset double-jump counter
      if (window.gameInstance && window.gameInstance.audio) {
        window.gameInstance.audio.playLand();
      }
      if (window.gameInstance && window.gameInstance.effects) {
        window.gameInstance.effects.spawnLandingDust(player.x + player.width / 2, player.y + player.height);
      }
      player.landSquash = 0.22; // trigger visual squash
    }

    // Fall into abyss / water hazard removes 1 life
    if (player.y > level.fallThreshold) {
      player.loseLife('Abyss Fall');
    }
  }

  _resolveHorizontalCollisions(player, platforms) {
    const box = {
      x: player.x,
      y: player.y + 4, // small inset to prevent snagging on floor
      w: player.width,
      h: player.height - 8
    };

    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      if (p.type === 'one-way') continue; // One-way platforms don't block sideways

      if (this._intersects(box, p)) {
        if (player.vx > 0) {
          player.x = p.x - player.width;
          player.vx = 0;
        } else if (player.vx < 0) {
          player.x = p.x + p.w;
          player.vx = 0;
        }
        box.x = player.x;
      }
    }
  }

  _resolveVerticalCollisions(player, platforms, prevY) {
    const box = {
      x: player.x + 3,
      y: player.y,
      w: player.width - 6,
      h: player.height
    };

    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];

      if (p.type === 'one-way') {
        if (player.dropThroughTimer > 0) continue;
        // Check if player's feet passed through platform top moving downwards
        const prevBottom = prevY + player.height;
        const currentBottom = player.y + player.height;

        if (
          player.vy >= 0 &&
          prevBottom <= p.y + 12 &&
          currentBottom >= p.y &&
          player.x + player.width > p.x + 4 &&
          player.x < p.x + p.w - 4
        ) {
          player.y = p.y - player.height;
          player.vy = 0;
          player.onGround = true;
          player.standingPlatform = p;
          box.y = player.y;
        }
      } else {
        // Solid platform
        if (this._intersects(box, p)) {
          const prevBottom = prevY + player.height;
          if (prevBottom <= p.y + 12 || player.vy > 0) {
            // Landing on top
            player.y = p.y - player.height;
            player.vy = 0;
            player.onGround = true;
            player.standingPlatform = p;
          } else if (player.vy < 0) {
            // Hitting ceiling
            player.y = p.y + p.h;
            player.vy = 0;
          }
          box.y = player.y;
        }
      }
    }
  }

  _intersects(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }
}

window.PhysicsEngine = PhysicsEngine;
