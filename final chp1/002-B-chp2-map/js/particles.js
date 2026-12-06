/**
 * Ancient Mystical Particle System
 * Supports ambient dust, golden explorer trail, elemental effects,
 * dynamic labyrinth shift shockwaves, and connection triumphs.
 */
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.shockwaves = [];
        this.maxParticles = 800;
    }

    addParticle(config) {
        if (this.particles.length >= this.maxParticles) {
            // Drop oldest non-critical particle
            this.particles.shift();
        }
        this.particles.push({
            x: config.x,
            y: config.y,
            vx: config.vx || 0,
            vy: config.vy || 0,
            size: config.size || 3,
            color: config.color || '#ffdf73',
            alpha: config.alpha !== undefined ? config.alpha : 1,
            decay: config.decay || 0.02,
            gravity: config.gravity || 0,
            friction: config.friction || 0.98,
            rotation: config.rotation || Math.random() * Math.PI * 2,
            vRot: config.vRot || (Math.random() - 0.5) * 0.1,
            shape: config.shape || 'circle', // circle, star, diamond, rune
            glow: config.glow || true,
            layer: config.layer || 'world' // 'world' (drawn with camera) or 'screen'
        });
    }

    addShockwave(x, y, maxRadius, color = '#ffd700', duration = 1.2) {
        this.shockwaves.push({
            x, y,
            radius: 5,
            maxRadius: maxRadius || 400,
            color,
            alpha: 1,
            duration,
            elapsed: 0
        });
    }

    emitFootstep(x, y) {
        for (let i = 0; i < 3; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 0.5 + Math.random() * 1.5;
            this.addParticle({
                x: x + (Math.random() - 0.5) * 8,
                y: y + (Math.random() - 0.5) * 4,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed * 0.5,
                size: 1.5 + Math.random() * 2,
                color: Math.random() > 0.4 ? '#e5c07b' : '#ffea9f',
                alpha: 0.7,
                decay: 0.035,
                shape: 'diamond'
            });
        }
    }

    emitElementAura(x, y, elementIndex) {
        const palettes = [
            ['#ff4500', '#ffa500', '#ffd700', '#ff2200'], // Fire
            ['#00e5ff', '#00b0ff', '#40c4ff', '#80d8ff'], // Water
            ['#00e676', '#76ff03', '#ffd54f', '#69f0ae'], // Earth
            ['#e0f7fa', '#b2ebf2', '#80deea', '#ffffff'], // Wind
            ['#e040fb', '#7c4dff', '#b388ff', '#ffd700']  // Sky
        ];
        const colors = palettes[elementIndex % palettes.length];
        const color = colors[Math.floor(Math.random() * colors.length)];

        const angle = Math.random() * Math.PI * 2;
        const dist = 12 + Math.random() * 28;
        const px = x + Math.cos(angle) * dist;
        const py = y + Math.sin(angle) * dist;

        let vy = -0.6 - Math.random() * 1.2;
        let vx = (Math.random() - 0.5) * 0.8;
        if (elementIndex === 3) {
            // Wind swirls
            vx = -Math.sin(angle) * 1.8;
            vy = Math.cos(angle) * 1.8 - 0.5;
        }

        this.addParticle({
            x: px,
            y: py,
            vx, vy,
            size: 2 + Math.random() * 3.5,
            color,
            alpha: 0.85,
            decay: 0.018 + Math.random() * 0.02,
            shape: Math.random() > 0.5 ? 'star' : 'circle',
            glow: true
        });
    }

    emitConnectionBurst(x, y, color = '#ffd700') {
        for (let i = 0; i < 70; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 7;
            this.addParticle({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 3 + Math.random() * 4,
                color,
                alpha: 1,
                decay: 0.015 + Math.random() * 0.015,
                shape: Math.random() > 0.5 ? 'star' : 'diamond',
                friction: 0.96
            });
        }
        this.addShockwave(x, y, 350, color, 1.5);
    }

    emitTransformationDebris(x, y) {
        for (let i = 0; i < 4; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1 + Math.random() * 3;
            this.addParticle({
                x: x + (Math.random() - 0.5) * 30,
                y: y + (Math.random() - 0.5) * 30,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 2 + Math.random() * 3,
                color: Math.random() > 0.5 ? '#d4af37' : '#8b6914',
                alpha: 0.9,
                decay: 0.025,
                shape: 'diamond'
            });
        }
    }

    update(dt) {
        // Update particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= p.friction;
            p.vy *= p.friction;
            p.vy += p.gravity;
            p.rotation += p.vRot;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
            }
        }

        // Update shockwaves
        for (let i = this.shockwaves.length - 1; i >= 0; i--) {
            const sw = this.shockwaves[i];
            sw.elapsed += dt;
            const progress = sw.elapsed / sw.duration;
            if (progress >= 1) {
                this.shockwaves.splice(i, 1);
            } else {
                sw.radius = 5 + (sw.maxRadius - 5) * Math.sin(progress * Math.PI * 0.5);
                sw.alpha = 1 - progress;
            }
        }
    }

    render(ctx, camera) {
        // 1. Render shockwaves in world coordinates
        for (const sw of this.shockwaves) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
            ctx.strokeStyle = sw.color;
            ctx.globalAlpha = sw.alpha * 0.8;
            ctx.lineWidth = 4 * (1 - sw.elapsed / sw.duration) + 1;
            ctx.shadowColor = sw.color;
            ctx.shadowBlur = 15;
            ctx.stroke();

            // Inner secondary ring
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, sw.radius * 0.7, 0, Math.PI * 2);
            ctx.lineWidth = 2;
            ctx.globalAlpha = sw.alpha * 0.4;
            ctx.stroke();
            ctx.restore();
        }

        // 2. Render particles
        for (const p of this.particles) {
            // Viewport culling
            if (camera) {
                if (p.x < camera.x - 50 || p.x > camera.x + camera.width + 50 ||
                    p.y < camera.y - 50 || p.y > camera.y + camera.height + 50) {
                    continue;
                }
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
            ctx.fillStyle = p.color;

            if (p.glow) {
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 8;
            }

            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);

            if (p.shape === 'diamond') {
                ctx.beginPath();
                ctx.moveTo(0, -p.size);
                ctx.lineTo(p.size * 0.7, 0);
                ctx.lineTo(0, p.size);
                ctx.lineTo(-p.size * 0.7, 0);
                ctx.closePath();
                ctx.fill();
            } else if (p.shape === 'star') {
                ctx.beginPath();
                const spikes = 4;
                const outer = p.size;
                const inner = p.size * 0.4;
                for (let s = 0; s < spikes * 2; s++) {
                    const r = s % 2 === 0 ? outer : inner;
                    const a = (s * Math.PI) / spikes;
                    if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
                    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                }
                ctx.closePath();
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
        }
    }
}

window.particleSystem = new ParticleSystem();

