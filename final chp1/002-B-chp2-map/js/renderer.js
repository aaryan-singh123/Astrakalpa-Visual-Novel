/**
 * Ancient Mystical Map Renderer
 * Renders the massive labyrinth as an ornate, ancient Indian fantasy parchment map.
 * Features:
 * - Weathered parchment & stone slab floor textures
 * - Gilded wall borders with ancient filigree corner motifs
 * - 3D wall depth drop-shadows & temple friezes
 * - Carved Sanskrit runic inscriptions glowing faintly
 * - Grand mandala rosettes at major junctions and Surya starting plaza
 * - Flickering corner torches emitting dynamic warm light
 * - Viewport culling for 60 FPS performance on massive 80x60 maps
 */
class MapRenderer {
    constructor(maze, cellSize = 64) {
        this.maze = maze;
        this.cellSize = cellSize;

        this.floorPattern = null;
        this.wallPattern = null;
        this.initTextures();

        // Flickering torchlights placed at key junctions
        this.torches = [];
        this.initTorches();
    }

    initTextures() {
        // 1. Offscreen Parchment Floor Tile
        const fc = document.createElement('canvas');
        fc.width = 128;
        fc.height = 128;
        const fctx = fc.getContext('2d');

        // Warm aged parchment gradient
        const fGrad = fctx.createRadialGradient(64, 64, 10, 64, 64, 90);
        fGrad.addColorStop(0, '#dfc8a0');
        fGrad.addColorStop(0.7, '#d3b88c');
        fGrad.addColorStop(1, '#c5a777');
        fctx.fillStyle = fGrad;
        fctx.fillRect(0, 0, 128, 128);

        // Aged paper grain & fibers
        fctx.fillStyle = 'rgba(120, 80, 40, 0.04)';
        for (let i = 0; i < 400; i++) {
            const rx = Math.random() * 128;
            const ry = Math.random() * 128;
            fctx.fillRect(rx, ry, Math.random() * 2 + 0.5, Math.random() * 2 + 0.5);
        }

        // Stone paving joints
        fctx.strokeStyle = 'rgba(110, 80, 45, 0.15)';
        fctx.lineWidth = 1;
        fctx.beginPath();
        fctx.rect(4, 4, 60, 60);
        fctx.rect(64, 4, 60, 60);
        fctx.rect(4, 64, 60, 60);
        fctx.rect(64, 64, 60, 60);
        fctx.stroke();

        this.floorPatternCanvas = fc;

        // 2. Offscreen Ancient Sandstone Wall Tile
        const wc = document.createElement('canvas');
        wc.width = 64;
        wc.height = 64;
        const wctx = wc.getContext('2d');

        // Dark temple stone
        const wGrad = wctx.createLinearGradient(0, 0, 64, 64);
        wGrad.addColorStop(0, '#38281d');
        wGrad.addColorStop(0.5, '#281c14');
        wGrad.addColorStop(1, '#1e140d');
        wctx.fillStyle = wGrad;
        wctx.fillRect(0, 0, 64, 64);

        // Weathered stone texture
        wctx.fillStyle = 'rgba(212, 175, 55, 0.06)';
        for (let i = 0; i < 150; i++) {
            wctx.fillRect(Math.random() * 64, Math.random() * 64, 1.5, 1.5);
        }

        this.wallPatternCanvas = wc;
    }

    initTorches() {
        this.torches = [];
        // Place torches at periodic intersections across the maze
        for (let r = 4; r < this.maze.rows - 4; r += 7) {
            for (let c = 4; c < this.maze.cols - 4; c += 8) {
                this.torches.push({
                    x: (c + 0.5) * this.cellSize,
                    y: (r + 0.5) * this.cellSize,
                    radius: 75 + Math.random() * 30,
                    flickerOffset: Math.random() * Math.PI * 2
                });
            }
        }
    }

    render(ctx, camera) {
        if (!this.floorPattern) {
            this.floorPattern = ctx.createPattern(this.floorPatternCanvas, 'repeat');
            this.wallPattern = ctx.createPattern(this.wallPatternCanvas, 'repeat');
        }

        const bounds = camera.getVisibleBounds(this.cellSize * 2);
        const minCol = Math.max(0, Math.floor(bounds.left / this.cellSize));
        const maxCol = Math.min(this.maze.cols - 1, Math.ceil(bounds.right / this.cellSize));
        const minRow = Math.max(0, Math.floor(bounds.top / this.cellSize));
        const maxRow = Math.min(this.maze.rows - 1, Math.ceil(bounds.bottom / this.cellSize));

        const time = Date.now() * 0.002;

        // 1. Draw Textured Parchment Floor for Visible Viewport
        ctx.fillStyle = this.floorPattern;
        ctx.fillRect(bounds.left, bounds.top, bounds.right - bounds.left, bounds.bottom - bounds.top);

        // 2. Sacred Mandalas at Special Chambers & Plazas
        this.renderPlazaMandalas(ctx, minCol, maxCol, minRow, maxRow, time);

        // 3. Dynamic Torch Light Radii
        this.renderTorches(ctx, bounds, time);

        // 4. Render Corridor Floor Inlays & Trail
        this.renderCorridorDetails(ctx, minCol, maxCol, minRow, maxRow);

        // 5. Render Walls with 3D Depth & Golden Filigree Borders
        this.renderWalls(ctx, minCol, maxCol, minRow, maxRow, time);

        // 6. Transformation Arcane Wave Overlay (when transforming)
        if (this.maze.isTransforming) {
            this.renderTransformationOverlay(ctx, bounds, time);
        }
    }

    renderPlazaMandalas(ctx, minCol, maxCol, minRow, maxRow, time) {
        // Central Surya Mandir Starting Plaza (col: 40, row: 30)
        const sc = 40;
        const sr = 30;
        if (sc >= minCol - 2 && sc <= maxCol + 2 && sr >= minRow - 2 && sr <= maxRow + 2) {
            const cx = (sc + 0.5) * this.cellSize;
            const cy = (sr + 0.5) * this.cellSize;

            ctx.save();
            ctx.translate(cx, cy);

            // Concentric Golden Yantra Rings
            ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 52, 0, Math.PI * 2);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(0, 0, 38, 0, Math.PI * 2);
            ctx.stroke();

            // 12 Sun Petals
            ctx.save();
            ctx.rotate(time * 0.15);
            for (let i = 0; i < 12; i++) {
                ctx.rotate((Math.PI * 2) / 12);
                ctx.beginPath();
                ctx.moveTo(0, 38);
                ctx.lineTo(8, 48);
                ctx.lineTo(0, 52);
                ctx.lineTo(-8, 48);
                ctx.closePath();
                ctx.fillStyle = 'rgba(255, 215, 0, 0.22)';
                ctx.fill();
                ctx.stroke();
            }
            ctx.restore();

            // Center Golden Central Plaza Inscription (English)
            ctx.font = 'bold 12px "Cinzel", serif';
            ctx.fillStyle = 'rgba(180, 140, 40, 0.6)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('CENTRAL PLAZA', 0, 0);

            ctx.restore();
        }
    }

    renderTorches(ctx, bounds, time) {
        for (const t of this.torches) {
            if (t.x < bounds.left - 100 || t.x > bounds.right + 100 ||
                t.y < bounds.top - 100 || t.y > bounds.bottom + 100) {
                continue;
            }

            const flicker = Math.sin(time * 6 + t.flickerOffset) * 4 + Math.cos(time * 11 + t.flickerOffset) * 2;
            const r = Math.max(20, t.radius + flicker);

            const grad = ctx.createRadialGradient(t.x, t.y, 4, t.x, t.y, r);
            grad.addColorStop(0, 'rgba(255, 180, 60, 0.28)');
            grad.addColorStop(0.5, 'rgba(255, 120, 20, 0.1)');
            grad.addColorStop(1, 'transparent');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(t.x, t.y, r, 0, Math.PI * 2);
            ctx.fill();

            // Tiny glowing ember core
            ctx.fillStyle = 'rgba(255, 230, 150, 0.85)';
            ctx.beginPath();
            ctx.arc(t.x, t.y, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    renderCorridorDetails(ctx, minCol, maxCol, minRow, maxRow) {
        const cs = this.cellSize;
        ctx.strokeStyle = 'rgba(180, 140, 70, 0.12)';
        ctx.lineWidth = 1;

        for (let r = minRow; r <= maxRow; r++) {
            for (let c = minCol; c <= maxCol; c++) {
                const cell = this.maze.getCell(c, r);
                if (!cell) continue;

                const x = c * cs;
                const y = r * cs;

                // Subtle center diamond ornament at open intersections
                const openCount = (!cell.walls.top ? 1 : 0) + (!cell.walls.right ? 1 : 0) +
                                  (!cell.walls.bottom ? 1 : 0) + (!cell.walls.left ? 1 : 0);
                if (openCount >= 3) {
                    ctx.beginPath();
                    ctx.moveTo(x + cs * 0.5, y + cs * 0.35);
                    ctx.lineTo(x + cs * 0.65, y + cs * 0.5);
                    ctx.lineTo(x + cs * 0.5, y + cs * 0.65);
                    ctx.lineTo(x + cs * 0.35, y + cs * 0.5);
                    ctx.closePath();
                    ctx.stroke();
                }
            }
        }
    }

    renderWalls(ctx, minCol, maxCol, minRow, maxRow, time) {
        const cs = this.cellSize;
        const wallThickness = 12; // Solid ancient wall thickness
        const halfThick = wallThickness / 2;

        ctx.save();

        // 1. First Pass: 3D Wall Drop-Shadows (depth realism)
        ctx.fillStyle = 'rgba(20, 12, 6, 0.35)';
        for (let r = minRow; r <= maxRow; r++) {
            for (let c = minCol; c <= maxCol; c++) {
                const cell = this.maze.getCell(c, r);
                if (!cell) continue;

                const x = c * cs;
                const y = r * cs;
                const shadowDepth = 6;

                if (cell.walls.top) {
                    ctx.fillRect(x - halfThick, y - halfThick + shadowDepth, cs + wallThickness, wallThickness);
                }
                if (cell.walls.bottom) {
                    ctx.fillRect(x - halfThick, y + cs - halfThick + shadowDepth, cs + wallThickness, wallThickness);
                }
                if (cell.walls.left) {
                    ctx.fillRect(x - halfThick + shadowDepth, y - halfThick, wallThickness, cs + wallThickness);
                }
                if (cell.walls.right) {
                    ctx.fillRect(x + cs - halfThick + shadowDepth, y - halfThick, wallThickness, cs + wallThickness);
                }
            }
        }

        // 2. Second Pass: Stone Wall Bodies
        ctx.fillStyle = this.wallPattern;
        for (let r = minRow; r <= maxRow; r++) {
            for (let c = minCol; c <= maxCol; c++) {
                const cell = this.maze.getCell(c, r);
                if (!cell) continue;

                const x = c * cs;
                const y = r * cs;

                if (cell.walls.top) {
                    ctx.fillRect(x - halfThick, y - halfThick, cs + wallThickness, wallThickness);
                }
                if (cell.walls.bottom) {
                    ctx.fillRect(x - halfThick, y + cs - halfThick, cs + wallThickness, wallThickness);
                }
                if (cell.walls.left) {
                    ctx.fillRect(x - halfThick, y - halfThick, wallThickness, cs + wallThickness);
                }
                if (cell.walls.right) {
                    ctx.fillRect(x + cs - halfThick, y - halfThick, wallThickness, cs + wallThickness);
                }
            }
        }

        // 3. Third Pass: Ornate Golden Borders & Sacred Sanskrit Glyphs
        ctx.strokeStyle = '#c59b27'; // Ancient gold
        ctx.lineWidth = 1.5;

        for (let r = minRow; r <= maxRow; r++) {
            for (let c = minCol; c <= maxCol; c++) {
                const cell = this.maze.getCell(c, r);
                if (!cell) continue;

                const x = c * cs;
                const y = r * cs;

                // Top Wall Gilded Edge
                if (cell.walls.top) {
                    ctx.beginPath();
                    ctx.moveTo(x, y + halfThick);
                    ctx.lineTo(x + cs, y + halfThick);
                    ctx.stroke();
                }

                // Bottom Wall Gilded Edge
                if (cell.walls.bottom) {
                    ctx.beginPath();
                    ctx.moveTo(x, y + cs - halfThick);
                    ctx.lineTo(x + cs, y + cs - halfThick);
                    ctx.stroke();
                }

                // Left Wall Gilded Edge
                if (cell.walls.left) {
                    ctx.beginPath();
                    ctx.moveTo(x + halfThick, y);
                    ctx.lineTo(x + halfThick, y + cs);
                    ctx.stroke();
                }

                // Right Wall Gilded Edge
                if (cell.walls.right) {
                    ctx.beginPath();
                    ctx.moveTo(x + cs - halfThick, y);
                    ctx.lineTo(x + cs - halfThick, y + cs);
                    ctx.stroke();
                }

                // Filigree Corner Brackets
                if (cell.walls.top && cell.walls.left) {
                    ctx.strokeRect(x + halfThick, y + halfThick, 4, 4);
                }
                if (cell.walls.top && cell.walls.right) {
                    ctx.strokeRect(x + cs - halfThick - 4, y + halfThick, 4, 4);
                }
                if (cell.walls.bottom && cell.walls.left) {
                    ctx.strokeRect(x + halfThick, y + cs - halfThick - 4, 4, 4);
                }
                if (cell.walls.bottom && cell.walls.right) {
                    ctx.strokeRect(x + cs - halfThick - 4, y + cs - halfThick - 4, 4, 4);
                }
            }
        }

        ctx.restore();
    }

    renderTransformationOverlay(ctx, bounds, time) {
        const prog = this.maze.transformProgress;
        const waveY = bounds.top + (bounds.bottom - bounds.top) * prog;

        // Radiant Golden Transformation Wave
        ctx.save();
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#ffd700';
        ctx.shadowBlur = 20;
        ctx.globalAlpha = (1 - prog) * 0.8;

        ctx.beginPath();
        for (let x = bounds.left; x <= bounds.right; x += 30) {
            const wy = waveY + Math.sin(x * 0.05 + time * 10) * 14;
            if (x === bounds.left) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
        }
        ctx.stroke();
        ctx.restore();
    }
}

window.MapRenderer = MapRenderer;

