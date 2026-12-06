/**
 * Aariv - Playable Hero Character Controller (3D Presentation in 2D World)
 * - 3D Perspective Cast Shadows (ambient contact shadow + directional light projection)
 * - 3D Rotating Runic Base Pedestal tilted in perspective (miniature RPG depth)
 * - 3D Directional Lighting & Rim Highlight on Aariv's shoulders, armor & sword
 * - Solid multi-substep collision (zero wall penetration)
 * - Zero vibration, smooth 60fps kinematics
 */
class Player {
    constructor(startX, startY, cellSize = 64) {
        this.x = startX;
        this.y = startY;
        this.vx = 0;
        this.vy = 0;
        this.cellSize = cellSize;

        // Collision radius
        this.radius = 16;

        // Full, solid 3D character dimensions (proportional to 408x612 asset)
        this.renderWidth = 50;
        this.renderHeight = 76;

        // Movement speeds (WASD / Arrow keys only)
        this.baseSpeed = 195;
        this.sprintSpeed = 295;
        this.acceleration = 3200;
        this.friction = 0.82;

        // Direction & State
        this.facing = 'down'; // 'down', 'up', 'left', 'right'
        this.isMoving = false;
        this.isSprinting = false;

        // Kinematics & Animation
        this.idleTimer = 0;
        this.walkCycle = 0;
        this.distanceTraveled = 0;
        this.pedestalRotation = 0;

        // Discrete facing scale (1 for right/down/up, -1 for left)
        this.facingScaleX = 1;

        // Sprite loading
        this.imageLoaded = false;
        this.sprite = new Image();
        this.sprite.src = 'assets/aariv.png';
        this.sprite.onload = () => {
            this.imageLoaded = true;
            this.create3DLightingPasses();
        };

        // Face portrait loading for minimap marker
        this.faceImg = new Image();
        this.faceImg.src = 'assets/aariv_face.png';

        // Offscreen pre-rendered passes for 3D depth & lighting
        this.backViewCanvas = null;
        this.highlightCanvas = null;
    }

    create3DLightingPasses() {
        const w = this.sprite.width;
        const h = this.sprite.height;

        // 1. Shaded Back / Upward perspective pass
        const bc = document.createElement('canvas');
        bc.width = w;
        bc.height = h;
        const bctx = bc.getContext('2d');
        bctx.drawImage(this.sprite, 0, 0);
        bctx.globalCompositeOperation = 'source-atop';
        const bGrad = bctx.createLinearGradient(0, 0, 0, h);
        bGrad.addColorStop(0, 'rgba(12, 18, 38, 0.5)');
        bGrad.addColorStop(0.5, 'rgba(10, 15, 30, 0.3)');
        bGrad.addColorStop(1, 'rgba(0, 0, 0, 0.2)');
        bctx.fillStyle = bGrad;
        bctx.fillRect(0, 0, w, h);
        this.backViewCanvas = bc;

        // 2. 3D Front Specular / Rim Lighting pass (gives depth and volume)
        const hc = document.createElement('canvas');
        hc.width = w;
        hc.height = h;
        const hctx = hc.getContext('2d');
        hctx.drawImage(this.sprite, 0, 0);
        hctx.globalCompositeOperation = 'source-atop';
        const hGrad = hctx.createLinearGradient(0, 0, w, h);
        hGrad.addColorStop(0, 'rgba(255, 235, 170, 0.22)'); // Golden sunlight rim on shoulders
        hGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0.08)');
        hGrad.addColorStop(0.8, 'rgba(0, 0, 0, 0.15)');      // Depth shading on boots
        hctx.fillStyle = hGrad;
        hctx.fillRect(0, 0, w, h);
        this.highlightCanvas = hc;
    }

    update(dt, input, maze) {
        this.idleTimer += dt;
        this.pedestalRotation += dt * 1.2;

        // Keyboard vector only (WASD / Arrows)
        let moveX = 0;
        let moveY = 0;
        if (input.left) moveX -= 1;
        if (input.right) moveX += 1;
        if (input.up) moveY -= 1;
        if (input.down) moveY += 1;

        const len = Math.hypot(moveX, moveY);
        if (len > 0) {
            moveX /= len;
            moveY /= len;
            this.isMoving = true;

            if (Math.abs(moveX) > Math.abs(moveY)) {
                this.facing = moveX > 0 ? 'right' : 'left';
            } else {
                this.facing = moveY > 0 ? 'down' : 'up';
            }
            this.facingScaleX = (this.facing === 'left') ? -1 : 1;
        } else {
            this.isMoving = false;
        }

        this.isSprinting = input.sprint || false;
        const currentMaxSpeed = this.isSprinting ? this.sprintSpeed : this.baseSpeed;

        // Clean acceleration & deceleration (no vibration)
        if (this.isMoving) {
            this.vx += moveX * this.acceleration * dt;
            this.vy += moveY * this.acceleration * dt;

            const currentSpeed = Math.hypot(this.vx, this.vy);
            if (currentSpeed > currentMaxSpeed) {
                this.vx = (this.vx / currentSpeed) * currentMaxSpeed;
                this.vy = (this.vy / currentSpeed) * currentMaxSpeed;
            }
        } else {
            this.vx *= Math.pow(this.friction, dt * 60);
            this.vy *= Math.pow(this.friction, dt * 60);
            if (Math.hypot(this.vx, this.vy) < 4) {
                this.vx = 0;
                this.vy = 0;
            }
        }

        // Substep collision (solid, zero wall pass-through)
        const totalDx = this.vx * dt;
        const totalDy = this.vy * dt;
        const moveDist = Math.hypot(totalDx, totalDy);

        if (moveDist > 0.01) {
            const maxStepSize = 3.0;
            const steps = Math.max(1, Math.ceil(moveDist / maxStepSize));
            const subDx = totalDx / steps;
            const subDy = totalDy / steps;

            for (let s = 0; s < steps; s++) {
                const targetX = this.x + subDx;
                const targetY = this.y + subDy;
                const resolved = maze.resolveCollision(targetX, targetY, this.radius);
                this.x = resolved.x;
                this.y = resolved.y;
            }

            this.distanceTraveled += moveDist;
            this.walkCycle = this.distanceTraveled * 0.18;

            if (Math.random() < 0.25 && window.particleSystem) {
                window.particleSystem.emitFootstep(this.x, this.y + 14);
            }
        } else {
            this.walkCycle = 0;
        }

        // Reveal discovered fog of war on map
        const curCol = Math.floor(this.x / this.cellSize);
        const curRow = Math.floor(this.y / this.cellSize);
        maze.markDiscovered(curCol, curRow, 2);
    }

    render(ctx) {
        const px = Math.round(this.x);
        const py = Math.round(this.y);

        ctx.save();
        ctx.translate(px, py);

        // ==========================================================
        // 1. 3D DIRECTIONAL CAST SHADOW (Perspective projection onto floor)
        // ==========================================================
        // Directional shadow tilted at 45° representing top-left light source
        ctx.save();
        ctx.transform(1, 0, -0.45, 0.45, 0, 18);
        ctx.beginPath();
        ctx.ellipse(6, 0, 22, 10, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(12, 8, 4, 0.38)';
        ctx.fill();
        ctx.restore();

        // Contact ambient occlusion shadow (directly under boots)
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 18, 18, 6.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10, 5, 2, 0.65)';
        ctx.fill();
        ctx.restore();

        // ==========================================================
        // 2. 3D TILTED RUNIC BASE PEDESTAL (Miniature RPG Depth Effect)
        // ==========================================================
        ctx.save();
        ctx.translate(0, 18);
        ctx.scale(1.0, 0.38); // 3D tilt perspective

        // Rotating golden rune ring
        ctx.rotate(this.pedestalRotation);
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Compass tick marks on 3D pedestal
        for (let a = 0; a < 4; a++) {
            ctx.rotate(Math.PI / 2);
            ctx.fillStyle = '#ffd700';
            ctx.fillRect(18, -1.5, 6, 3);
        }
        ctx.restore();

        // ==========================================================
        // 3. 3D CHARACTER SPRITE WITH STRIDE KINEMATICS & VOLUME
        // ==========================================================
        let offsetY = 0;
        let walkTilt = 0;

        if (this.isMoving) {
            // Vertical physical elevation bobbing
            offsetY = -Math.abs(Math.sin(this.walkCycle * 2)) * 4.0;
            // Alternating hip/shoulder weight tilt
            walkTilt = Math.sin(this.walkCycle) * 0.035;
        } else {
            // Subtle breathing motion
            offsetY = Math.sin(this.idleTimer * 2.2) * 1.0;
        }

        ctx.translate(0, offsetY);
        ctx.scale(this.facingScaleX, 1);
        ctx.rotate(walkTilt);

        const drawW = this.renderWidth;
        const drawH = this.renderHeight;
        const drawX = -drawW / 2;
        const drawY = -drawH + 18; // Anchored at ground feet

        if (this.imageLoaded) {
            // Select appropriate 3D lighting pass based on direction
            let baseImg = this.sprite;
            if (this.facing === 'up' && this.backViewCanvas) {
                baseImg = this.backViewCanvas;
            } else if (this.highlightCanvas) {
                baseImg = this.highlightCanvas;
            }

            // Draw primary 3D character sprite
            ctx.drawImage(baseImg, drawX, drawY, drawW, drawH);

            // 3D Rim lighting glint on shoulder pauldron
            if (this.facing !== 'up') {
                ctx.save();
                ctx.globalAlpha = 0.35;
                const glintGrad = ctx.createRadialGradient(drawX + 14, drawY + 22, 1, drawX + 14, drawY + 22, 12);
                glintGrad.addColorStop(0, '#ffffff');
                glintGrad.addColorStop(1, 'transparent');
                ctx.fillStyle = glintGrad;
                ctx.beginPath();
                ctx.arc(drawX + 14, drawY + 22, 10, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            // Upward / North cloak perspective accent
            if (this.facing === 'up') {
                ctx.save();
                ctx.globalAlpha = 0.45;
                ctx.fillStyle = '#172b85';
                ctx.beginPath();
                ctx.arc(0, drawY + 24, 12, 0, Math.PI, true);
                ctx.fill();
                ctx.restore();
            }
        } else {
            // Fallback while loading
            ctx.fillStyle = '#1e3799';
            ctx.fillRect(drawX, drawY, drawW, drawH);
        }

        ctx.restore();
    }
}

window.Player = Player;
