/**
 * Smooth 2D Camera System
 * Smoothly tracks character with delta-time lerp damping,
 * clamps to world boundaries (never reveals outside voids),
 * supports screen shake and viewport culling bounds.
 */
class Camera {
    constructor(worldWidth, worldHeight) {
        this.worldWidth = worldWidth;
        this.worldHeight = worldHeight;
        this.x = 0;
        this.y = 0;
        this.targetX = 0;
        this.targetY = 0;
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.zoom = 1.0;

        // Damping factor (snappy, responsive tracking)
        this.damping = 14.0;

        // Screen shake
        this.shakeTime = 0;
        this.shakeDuration = 0;
        this.shakeMagnitude = 0;
        this.shakeOffsetX = 0;
        this.shakeOffsetY = 0;
    }

    resize(w, h) {
        this.width = w;
        this.height = h;
    }

    setTarget(x, y) {
        this.targetX = x - this.width / (2 * this.zoom);
        this.targetY = y - this.height / (2 * this.zoom);
        this.clampTarget();
    }

    clampTarget() {
        const maxX = Math.max(0, this.worldWidth - this.width / this.zoom);
        const maxY = Math.max(0, this.worldHeight - this.height / this.zoom);
        this.targetX = Math.max(0, Math.min(this.targetX, maxX));
        this.targetY = Math.max(0, Math.min(this.targetY, maxY));
    }

    shake(magnitude = 8, duration = 0.5) {
        this.shakeMagnitude = magnitude;
        this.shakeDuration = duration;
        this.shakeTime = duration;
    }

    update(dt) {
        this.clampTarget();

        // Smooth exponential damping
        const t = 1 - Math.exp(-this.damping * dt);
        this.x += (this.targetX - this.x) * t;
        this.y += (this.targetY - this.y) * t;

        // Screen shake processing
        if (this.shakeTime > 0) {
            this.shakeTime -= dt;
            const progress = this.shakeTime / this.shakeDuration;
            const currentMag = this.shakeMagnitude * progress;
            this.shakeOffsetX = (Math.random() * 2 - 1) * currentMag;
            this.shakeOffsetY = (Math.random() * 2 - 1) * currentMag;
        } else {
            this.shakeOffsetX = 0;
            this.shakeOffsetY = 0;
        }

        // Final clamp
        const maxX = Math.max(0, this.worldWidth - this.width / this.zoom);
        const maxY = Math.max(0, this.worldHeight - this.height / this.zoom);
        this.x = Math.max(0, Math.min(this.x, maxX));
        this.y = Math.max(0, Math.min(this.y, maxY));
    }

    apply(ctx) {
        ctx.save();
        ctx.scale(this.zoom, this.zoom);
        ctx.translate(-Math.round(this.x + this.shakeOffsetX), -Math.round(this.y + this.shakeOffsetY));
    }

    restore(ctx) {
        ctx.restore();
    }

    toWorld(screenX, screenY) {
        return {
            x: screenX / this.zoom + this.x,
            y: screenY / this.zoom + this.y
        };
    }

    toScreen(worldX, worldY) {
        return {
            x: (worldX - this.x) * this.zoom,
            y: (worldY - this.y) * this.zoom
        };
    }

    /**
     * Get bounding box in world coordinates for viewport culling
     */
    getVisibleBounds(margin = 64) {
        return {
            left: Math.max(0, this.x - margin),
            top: Math.max(0, this.y - margin),
            right: Math.min(this.worldWidth, this.x + this.width / this.zoom + margin),
            bottom: Math.min(this.worldHeight, this.y + this.height / this.zoom + margin)
        };
    }
}

window.Camera = Camera;

