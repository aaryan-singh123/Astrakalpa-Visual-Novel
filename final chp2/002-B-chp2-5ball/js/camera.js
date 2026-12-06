/**
 * The Lost Astras — Camera Controller
 * Smooth lerp scrolling, horizontal deadzone, screen shake, and coordinate transformations.
 */
class Camera {
  constructor(viewportWidth = 960, viewportHeight = 540) {
    this.x = 0;
    this.y = 0;
    this.viewportWidth = viewportWidth;
    this.viewportHeight = viewportHeight;

    this.targetX = 0;
    this.targetY = 0;

    this.smoothSpeed = 5.0; // Lerp speed
    this.lookAhead = 80;    // Look ahead in direction of travel

    this.shakeDuration = 0;
    this.shakeIntensity = 0;
    this.shakeOffsetX = 0;
    this.shakeOffsetY = 0;
  }

  resize(width, height) {
    this.viewportWidth = width;
    this.viewportHeight = height;
  }

  shake(duration = 0.4, intensity = 8) {
    this.shakeDuration = duration;
    this.shakeIntensity = intensity;
  }

  update(player, level, dt) {
    // Screen shake update
    if (this.shakeDuration > 0) {
      this.shakeDuration -= dt;
      this.shakeOffsetX = (Math.random() * 2 - 1) * this.shakeIntensity;
      this.shakeOffsetY = (Math.random() * 2 - 1) * this.shakeIntensity;
    } else {
      this.shakeOffsetX = 0;
      this.shakeOffsetY = 0;
    }

    // Target position based on player center + look ahead
    const playerCenterX = player.x + player.width / 2;
    const playerCenterY = player.y + player.height / 2;

    const desiredX = playerCenterX - this.viewportWidth * 0.42 + player.facing * this.lookAhead;
    const desiredY = playerCenterY - this.viewportHeight * 0.58;

    // Smooth Lerp
    this.x += (desiredX - this.x) * Math.min(1, this.smoothSpeed * dt);
    this.y += (desiredY - this.y) * Math.min(1, (this.smoothSpeed * 0.75) * dt);

    // Clamp to level boundaries
    const maxX = Math.max(0, level.width - this.viewportWidth);
    const maxY = Math.max(0, level.height - this.viewportHeight);

    this.x = Math.max(0, Math.min(this.x, maxX));
    this.y = Math.max(0, Math.min(this.y, maxY));
  }

  apply(ctx) {
    ctx.save();
    ctx.translate(
      -Math.round(this.x + this.shakeOffsetX),
      -Math.round(this.y + this.shakeOffsetY)
    );
  }

  restore(ctx) {
    ctx.restore();
  }

  worldToScreen(wx, wy) {
    return {
      x: wx - (this.x + this.shakeOffsetX),
      y: wy - (this.y + this.shakeOffsetY)
    };
  }

  screenToWorld(sx, sy) {
    return {
      x: sx + (this.x + this.shakeOffsetX),
      y: sy + (this.y + this.shakeOffsetY)
    };
  }
}

window.Camera = Camera;
