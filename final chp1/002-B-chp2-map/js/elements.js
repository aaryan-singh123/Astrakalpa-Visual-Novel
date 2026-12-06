/**
 * The Five Sacred Elemental Sanctuaries
 * 1. Agni (Fire) 2. Varuna (Water) 3. Prithvi (Earth) 4. Vayu (Wind) 5. Akasha (Sky)
 * Manages spatial distribution, animated visual identities, sequence validation,
 * dynamic shifting upon 5-minute transformation, radiant connection beams,
 * and glowing proximity guidance lines when Aariv approaches a sanctuary!
 */
class ElementManager {
    constructor(maze, cellSize = 64) {
        this.maze = maze;
        this.cellSize = cellSize;

        this.elements = [
            {
                id: 'fire',
                name: 'Fire (Agni)',
                label: 'FIRE',
                icon: '🔥',
                color: '#ff4500',
                glowColor: '#ffa500',
                secondaryColor: '#ffd700',
                col: 12,
                row: 10,
                connected: false,
                connectedOrder: -1,
                activationTime: 0,
                pulsePhase: 0
            },
            {
                id: 'water',
                name: 'Water (Varuna)',
                label: 'WATER',
                icon: '💧',
                color: '#00b0ff',
                glowColor: '#00e5ff',
                secondaryColor: '#80d8ff',
                col: 68,
                row: 12,
                connected: false,
                connectedOrder: -1,
                activationTime: 0,
                pulsePhase: 1.2
            },
            {
                id: 'earth',
                name: 'Earth (Prithvi)',
                label: 'EARTH',
                icon: '🌿',
                color: '#00e676',
                glowColor: '#76ff03',
                secondaryColor: '#ffd54f',
                col: 66,
                row: 48,
                connected: false,
                connectedOrder: -1,
                activationTime: 0,
                pulsePhase: 2.4
            },
            {
                id: 'wind',
                name: 'Wind (Vayu)',
                label: 'WIND',
                icon: '💨',
                color: '#e0f7fa',
                glowColor: '#80deea',
                secondaryColor: '#ffffff',
                col: 14,
                row: 48,
                connected: false,
                connectedOrder: -1,
                activationTime: 0,
                pulsePhase: 3.6
            },
            {
                id: 'sky',
                name: 'Sky (Akasha)',
                label: 'SKY',
                icon: '🌌',
                color: '#e040fb',
                glowColor: '#7c4dff',
                secondaryColor: '#ffd700',
                col: 40,
                row: 52,
                connected: false,
                connectedOrder: -1,
                activationTime: 0,
                pulsePhase: 4.8
            }
        ];

        this.currentIndex = 0; // Current required element in sequence
        this.connectionBeams = []; // Radiant line links between shrines
        this.startPoint = { col: 40, row: 30 }; // Central starting shrine

        this.distributeElementsInitially();
    }

    /**
     * Distribute elements into distant chambers far from start and each other
     */
    distributeElementsInitially() {
        const zones = [
            { minC: 6, maxC: 22, minR: 6, maxR: 20 },   // NW
            { minC: 58, maxC: 74, minR: 6, maxR: 20 },  // NE
            { minC: 56, maxC: 74, minR: 40, maxR: 54 }, // SE
            { minC: 6, maxC: 24, minR: 38, maxR: 54 },  // SW
            { minC: 30, maxC: 50, minR: 44, maxR: 56 }  // Deep South
        ];

        this.elements.forEach((elem, idx) => {
            const z = zones[idx];
            // Carve a 3x3 sanctuary chamber in this zone
            const chamberC = Math.floor(z.minC + Math.random() * (z.maxC - z.minC - 3));
            const chamberR = Math.floor(z.minR + Math.random() * (z.maxR - z.minR - 3));
            const chamber = this.maze.carveChamber(chamberC, chamberR, 3, 3, elem.id);

            elem.col = chamber.centerCol;
            elem.row = chamber.centerRow;
        });
    }

    getCurrentTarget() {
        return this.currentIndex < this.elements.length ? this.elements[this.currentIndex] : null;
    }

    /**
     * Called during 5-minute transformation.
     * Unconnected elements shift to alternative chambers/distant locations,
     * while connected elements maintain their fixed connections.
     */
    transformLocations(playerCol, playerRow) {
        const availableCells = [];
        for (let r = 5; r < this.maze.rows - 5; r += 4) {
            for (let c = 5; c < this.maze.cols - 5; c += 4) {
                // Must be at least 15 cells away from player
                const distToPlayer = Math.hypot(c - playerCol, r - playerRow);
                if (distToPlayer > 14) {
                    availableCells.push({ col: c, row: r });
                }
            }
        }

        // Shuffle candidate cells
        for (let i = availableCells.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = availableCells[i];
            availableCells[i] = availableCells[j];
            availableCells[j] = tmp;
        }

        let cellIdx = 0;
        this.elements.forEach((elem) => {
            if (!elem.connected && cellIdx < availableCells.length) {
                const newPos = availableCells[cellIdx++];
                elem.col = newPos.col;
                elem.row = newPos.row;

                const worldX = (elem.col + 0.5) * this.cellSize;
                const worldY = (elem.row + 0.5) * this.cellSize;
                if (window.particleSystem) {
                    window.particleSystem.emitElementAura(worldX, worldY, this.elements.indexOf(elem));
                }
            }
        });
    }

    update(dt, player) {
        this.elements.forEach((elem, idx) => {
            elem.pulsePhase += dt * 2.5;

            // Emit ambient particles around element
            const elemX = (elem.col + 0.5) * this.cellSize;
            const elemY = (elem.row + 0.5) * this.cellSize;
            if (Math.random() < 0.28 && window.particleSystem) {
                window.particleSystem.emitElementAura(elemX, elemY, idx);
            }

            // Check distance to player
            const dist = Math.hypot(player.x - elemX, player.y - elemY);

            // Proximity energy particles when Aariv is near active element
            if (idx === this.currentIndex && dist < this.cellSize * 7) {
                if (Math.random() < 0.35 && window.particleSystem) {
                    // Shimmering particle flowing toward player
                    const t = Math.random();
                    const lx = elemX + (player.x - elemX) * t;
                    const ly = elemY + (player.y - elemY) * t;
                    window.particleSystem.addParticle({
                        x: lx, y: ly,
                        size: 2.5,
                        color: elem.glowColor,
                        decay: 0.04,
                        shape: 'diamond'
                    });
                }
            }

            // Collision / Pickup trigger (within 32px)
            if (dist < 32 && !elem.connected) {
                if (idx === this.currentIndex) {
                    this.connectElement(idx, player);
                }
            }
        });
    }

    connectElement(index, player) {
        const elem = this.elements[index];
        elem.connected = true;
        elem.connectedOrder = this.currentIndex;
        elem.activationTime = Date.now();

        // Connect beam from previous anchor
        let fromPoint;
        if (this.currentIndex === 0) {
            fromPoint = { col: this.startPoint.col, row: this.startPoint.row };
        } else {
            const prevElem = this.elements[this.currentIndex - 1];
            fromPoint = { col: prevElem.col, row: prevElem.row };
        }

        // Lock path into permanent maze network so corridors remain open
        const path = this.maze.findPath(fromPoint.col, fromPoint.row, elem.col, elem.row);
        if (path && path.length > 1) {
            for (let i = 0; i < path.length - 1; i++) {
                this.maze.lockPermanentEdge(path[i].col, path[i].row, path[i + 1].col, path[i + 1].row);
            }
        }

        const elemX = (elem.col + 0.5) * this.cellSize;
        const elemY = (elem.row + 0.5) * this.cellSize;

        // Effects on connect (triumphant burst at altar)
        if (window.particleSystem) window.particleSystem.emitConnectionBurst(elemX, elemY, elem.glowColor);

        this.currentIndex++;

        // Check overall victory
        if (this.currentIndex >= this.elements.length) {
            if (window.onAllElementsConnected) window.onAllElementsConnected();
        }
    }

    render(ctx, camera, player) {
        const now = Date.now() * 0.003;

        // ==========================================================
        // Render Each Sanctuary Altar
        // ==========================================================
        this.elements.forEach((elem, idx) => {
            const centerX = (elem.col + 0.5) * this.cellSize;
            const centerY = (elem.row + 0.5) * this.cellSize;

            // Viewport culling
            if (camera) {
                if (centerX < camera.x - 120 || centerX > camera.x + camera.width + 120 ||
                    centerY < camera.y - 120 || centerY > camera.y + camera.height + 120) {
                    return;
                }
            }

            const isTarget = idx === this.currentIndex;
            const isConnected = elem.connected;

            ctx.save();
            ctx.translate(centerX, centerY);

            // Altar Base Stone Octagon
            ctx.beginPath();
            const baseRadius = 28;
            for (let a = 0; a < 8; a++) {
                const ang = (a * Math.PI) / 4 + (isConnected ? 0 : now * 0.2);
                const bx = Math.cos(ang) * baseRadius;
                const by = Math.sin(ang) * baseRadius;
                if (a === 0) ctx.moveTo(bx, by);
                else ctx.lineTo(bx, by);
            }
            ctx.closePath();
            ctx.fillStyle = isConnected ? 'rgba(212, 175, 55, 0.45)' : 'rgba(40, 30, 20, 0.65)';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = isConnected ? '#ffd700' : (isTarget ? elem.glowColor : '#8b7355');
            ctx.stroke();

            // Glowing Concentric Aura
            const pulse = Math.sin(elem.pulsePhase) * 4;
            const auraGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, 34 + pulse);
            auraGrad.addColorStop(0, elem.glowColor + (isTarget ? 'cc' : '66'));
            auraGrad.addColorStop(0.6, elem.color + '33');
            auraGrad.addColorStop(1, 'transparent');
            ctx.fillStyle = auraGrad;
            ctx.beginPath();
            ctx.arc(0, 0, 36 + pulse, 0, Math.PI * 2);
            ctx.fill();

            // Sacred Rotating Geometry (Halos)
            ctx.save();
            ctx.rotate(now * (idx % 2 === 0 ? 1 : -1));
            ctx.strokeStyle = elem.glowColor;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
                ctx.rect(-11, -11, 22, 22);
                ctx.rotate(Math.PI / 4);
            }
            ctx.stroke();
            ctx.restore();

            // Center Elemental Icon
            ctx.font = '24px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(elem.icon, 0, -1);

            // Floating English Rune Label Above Shrine
            ctx.font = 'bold 12px "Cinzel", serif';
            ctx.fillStyle = isTarget ? '#ffd700' : '#d5c4a1';
            ctx.shadowColor = elem.glowColor;
            ctx.shadowBlur = 8;
            ctx.fillText(elem.label, 0, -30);

            // Active Target Beacon Arrow
            if (isTarget) {
                const bounce = Math.sin(now * 5) * 4;
                ctx.fillStyle = '#ffd700';
                ctx.beginPath();
                ctx.moveTo(0, -44 + bounce);
                ctx.lineTo(-7, -54 + bounce);
                ctx.lineTo(7, -54 + bounce);
                ctx.closePath();
                ctx.fill();
            }

            ctx.restore();
        });
    }
}

window.ElementManager = ElementManager;
