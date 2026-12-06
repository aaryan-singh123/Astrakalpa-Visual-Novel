/**
 * Ancient Labyrinth Main Game Loop & Controller
 * Features:
 * - 5-minute dynamic transformation cycle
 * - 15-minute skip button timer navigating to next.html
 * - Redesigned astrolabe minimap with distinct 5 elemental symbols & Aariv hero crest
 * - Multi-substep collision (impossible to penetrate walls with Sprint)
 * - Zero audio / sound calls (completely silent as requested)
 * - English-only interface with no Hindi / Sanskrit text
 */
class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');

        this.minimapCanvas = document.getElementById('minimapCanvas');
        this.minimapCtx = this.minimapCanvas.getContext('2d');

        // Setup world dimensions: 80 cols x 60 rows, 64px cells = 5120x3840 px world!
        this.cols = 80;
        this.rows = 60;
        this.cellSize = 64;

        this.maze = new MazeSystem(this.cols, this.rows, this.cellSize);
        this.camera = new Camera(this.maze.worldWidth, this.maze.worldHeight);

        // Aariv starts at central Central Plaza chamber (col: 40, row: 30)
        this.startCol = 40;
        this.startRow = 30;
        this.maze.carveChamber(this.startCol - 1, this.startRow - 1, 3, 3, 'start');

        // Elements Manager (carves 5 elemental sanctuary chambers into the maze)
        this.elements = new ElementManager(this.maze, this.cellSize);
        this.elements.startPoint = { col: this.startCol, row: this.startRow };

        // Generate labyrinth with all chambers seamlessly integrated
        this.maze.generateLabyrinth();

        const startX = (this.startCol + 0.5) * this.cellSize;
        const startY = (this.startRow + 0.5) * this.cellSize;
        this.player = new Player(startX, startY, this.cellSize);

        // Renderer
        this.renderer = new MapRenderer(this.maze, this.cellSize);

        // Dynamic 40-Second Transformation Timer
        this.transformInterval = 40.0;
        this.transformTimer = this.transformInterval;

        // Skip Button with 15-Minute Countdown Timer (900 seconds)
        this.skipInterval = 900.0;
        this.skipTimer = this.skipInterval;

        // Input state
        this.input = {
            up: false,
            down: false,
            left: false,
            right: false,
            sprint: false
        };

        // Tap-to-move / Mouse target
        this.targetPos = null;

        // Minimap state
        this.isMapExpanded = false;

        // Timing
        this.lastTime = performance.now();
        this.gameStarted = false;
        this.gameWon = false;

        this.initDOM();
        this.initInputs();
        this.handleResize();

        // Reveal initial area around start
        this.maze.markDiscovered(this.startCol, this.startRow, 4);

        // Initial camera position
        this.camera.setTarget(this.player.x, this.player.y);
        this.camera.x = this.camera.targetX;
        this.camera.y = this.camera.targetY;

        window.onAllElementsConnected = () => this.handleVictory();

        // Start animation frame
        requestAnimationFrame((t) => this.loop(t));
    }

    initDOM() {
        this.hudTimerText = document.getElementById('hudTimerText');
        this.hudTimerRing = document.getElementById('hudTimerProgress');
        this.shiftAlert = document.getElementById('shiftAlert');
        this.compassNeedle = document.getElementById('compassNeedle');
        this.compassDist = document.getElementById('compassDistance');
        this.compassName = document.getElementById('compassElementName');
        this.victoryModal = document.getElementById('victoryModal');
        this.startScreen = document.getElementById('startScreen');

        // Skip Button
        this.skipBtn = document.getElementById('skipQuestBtn');
        if (this.skipBtn) {
            this.skipBtn.disabled = true;
            this.skipBtn.addEventListener('click', () => {
                if (this.skipTimer <= 0) {
                    if (typeof window.markGameSkipped === 'function') window.markGameSkipped('chp1-g2');
                    window.location.href = 'next.html';
                }
            });
        }
    }

    initInputs() {
        window.addEventListener('resize', () => this.handleResize());

        // Keyboard controls
        window.addEventListener('keydown', (e) => {
            if (!this.gameStarted) {
                this.startGame();
            }

            switch (e.code) {
                case 'KeyW':
                case 'ArrowUp':
                    this.input.up = true;
                    this.targetPos = null;
                    break;
                case 'KeyS':
                case 'ArrowDown':
                    this.input.down = true;
                    this.targetPos = null;
                    break;
                case 'KeyA':
                case 'ArrowLeft':
                    this.input.left = true;
                    this.targetPos = null;
                    break;
                case 'KeyD':
                case 'ArrowRight':
                    this.input.right = true;
                    this.targetPos = null;
                    break;
                case 'ShiftLeft':
                case 'ShiftRight':
                    this.input.sprint = true;
                    break;
                case 'KeyM':
                    this.toggleMapExpand();
                    break;
            }
        });

        window.addEventListener('keyup', (e) => {
            switch (e.code) {
                case 'KeyW':
                case 'ArrowUp':
                    this.input.up = false;
                    break;
                case 'KeyS':
                case 'ArrowDown':
                    this.input.down = false;
                    break;
                case 'KeyA':
                case 'ArrowLeft':
                    this.input.left = false;
                    break;
                case 'KeyD':
                case 'ArrowRight':
                    this.input.right = false;
                    break;
                case 'ShiftLeft':
                case 'ShiftRight':
                    this.input.sprint = false;
                    break;
            }
        });

        // Pointer down only starts the game if not started, but mouse does NOT move player (Keyboard WASD / Arrows only)
        this.canvas.addEventListener('pointerdown', () => {
            if (!this.gameStarted) {
                this.startGame();
            }
        });

        // Virtual Joystick for Mobile / Touch
        this.initVirtualJoystick();

        // Map toggle button
        const mapBtn = document.getElementById('mapToggleBtn');
        if (mapBtn) {
            mapBtn.addEventListener('click', () => this.toggleMapExpand());
        }

        // Sprint button for mobile
        const sprintBtn = document.getElementById('sprintBtn');
        if (sprintBtn) {
            sprintBtn.addEventListener('pointerdown', () => { this.input.sprint = true; });
            sprintBtn.addEventListener('pointerup', () => { this.input.sprint = false; });
            sprintBtn.addEventListener('pointerleave', () => { this.input.sprint = false; });
        }

        // Start button
        const playBtn = document.getElementById('beginJourneyBtn');
        if (playBtn) {
            playBtn.addEventListener('click', () => this.startGame());
        }

        // Play again button
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                window.location.href = 'next.html';
            });
        }
    }

    startGame() {
        if (this.gameStarted) return;
        this.gameStarted = true;
        if (this.startScreen) {
            this.startScreen.classList.add('fade-out');
            setTimeout(() => { this.startScreen.style.display = 'none'; }, 600);
        }
    }

    initVirtualJoystick() {
        const joyBase = document.getElementById('joystickBase');
        const joyThumb = document.getElementById('joystickThumb');
        if (!joyBase || !joyThumb) return;

        let active = false;
        let startX = 0, startY = 0;
        const maxDist = 38;

        const handlePointer = (clientX, clientY) => {
            const dx = clientX - startX;
            const dy = clientY - startY;
            const dist = Math.hypot(dx, dy);
            const clampedDist = Math.min(maxDist, dist);
            const angle = Math.atan2(dy, dx);

            const tx = Math.cos(angle) * clampedDist;
            const ty = Math.sin(angle) * clampedDist;

            joyThumb.style.transform = `translate(${tx}px, ${ty}px)`;

            const threshold = 10;
            this.input.left = dx < -threshold;
            this.input.right = dx > threshold;
            this.input.up = dy < -threshold;
            this.input.down = dy > threshold;
        };

        joyBase.addEventListener('pointerdown', (e) => {
            active = true;
            this.targetPos = null;
            if (!this.gameStarted) this.startGame();
            const rect = joyBase.getBoundingClientRect();
            startX = rect.left + rect.width / 2;
            startY = rect.top + rect.height / 2;
            handlePointer(e.clientX, e.clientY);
        });

        window.addEventListener('pointermove', (e) => {
            if (!active) return;
            handlePointer(e.clientX, e.clientY);
        });

        const endJoystick = () => {
            if (!active) return;
            active = false;
            joyThumb.style.transform = 'translate(0px, 0px)';
            this.input.left = false;
            this.input.right = false;
            this.input.up = false;
            this.input.down = false;
        };

        window.addEventListener('pointerup', endJoystick);
        window.addEventListener('pointercancel', endJoystick);
    }

    toggleMapExpand() {
        this.isMapExpanded = !this.isMapExpanded;
        const container = document.getElementById('minimapContainer');
        if (container) {
            if (this.isMapExpanded) {
                container.classList.add('expanded');
                this.minimapCanvas.width = 460;
                this.minimapCanvas.height = 345;
            } else {
                container.classList.remove('expanded');
                this.minimapCanvas.width = 240;
                this.minimapCanvas.height = 180;
            }
        }
    }

    handleResize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.camera.resize(window.innerWidth, window.innerHeight);

        if (this.isMapExpanded) {
            this.minimapCanvas.width = 460;
            this.minimapCanvas.height = 345;
        } else {
            this.minimapCanvas.width = 240;
            this.minimapCanvas.height = 180;
        }
    }

    update(dt) {
        // Update Aariv (Movement driven exclusively by Keyboard WASD / Arrows)
        this.player.update(dt, this.input, this.maze);

        // Update Camera
        this.camera.setTarget(this.player.x, this.player.y);
        this.camera.update(dt);

        // Update Elements
        this.elements.update(dt, this.player);

        // Update Dynamic 5-Minute Transformation
        if (!this.gameWon) {
            this.transformTimer -= dt;
            if (this.transformTimer <= 0) {
                this.triggerLabyrinthShift();
                this.transformTimer = this.transformInterval;
            }
        }

        // Update 15-Minute Skip Timer
        if (this.skipTimer > 0) {
            this.skipTimer -= dt;
            if (this.skipTimer <= 0) {
                this.skipTimer = 0;
            }
        }

        this.maze.updateTransform(dt);

        // Update Particles
        if (window.particleSystem) {
            window.particleSystem.update(dt);
        }

        // Update UI
        this.updateHUD();
    }

    triggerLabyrinthShift() {
        const pCol = Math.floor(this.player.x / this.cellSize);
        const pRow = Math.floor(this.player.y / this.cellSize);

        // Relocate unconnected elements first so target destination is known
        this.elements.transformLocations(pCol, pRow);

        const currentTarget = this.elements.getCurrentTarget();
        const targetCol = currentTarget ? currentTarget.col : 40;
        const targetRow = currentTarget ? currentTarget.row : 30;

        // Shift maze walls while preserving player coordinate and permanent trail
        this.maze.transform(pCol, pRow, targetCol, targetRow);

        // Camera tremor
        this.camera.shake(8, 0.6);

        // Transformation shockwave centered at Aariv
        if (window.particleSystem) {
            window.particleSystem.addShockwave(this.player.x, this.player.y, 420, '#ffd700', 1.4);
            window.particleSystem.emitTransformationDebris(this.player.x, this.player.y);
        }

        // Show Shift Alert Banner in English
        if (this.shiftAlert) {
            this.shiftAlert.classList.add('active');
            setTimeout(() => {
                this.shiftAlert.classList.remove('active');
            }, 2500);
        }
    }

    updateHUD() {
        // Transformation countdown ring & text (format: Xs, e.g. 40s, 25s)
        if (this.hudTimerText) {
            const secs = Math.ceil(this.transformTimer);
            this.hudTimerText.textContent = `${secs}s`;
        }
        if (this.hudTimerRing) {
            const progress = (this.transformTimer / this.transformInterval);
            const offset = 100 - progress * 100;
            this.hudTimerRing.style.strokeDashoffset = offset;
        }

        // Update Skip Button (15-Minute countdown)
        if (this.skipBtn) {
            if (this.skipTimer > 0) {
                const sMins = Math.floor(this.skipTimer / 60);
                const sSecs = Math.floor(this.skipTimer % 60);
                this.skipBtn.textContent = `Skip (${sMins}:${sSecs < 10 ? '0' : ''}${sSecs})`;
                this.skipBtn.disabled = true;
                this.skipBtn.classList.remove('ready');
            } else {
                this.skipBtn.textContent = 'Skip Quest ➔';
                this.skipBtn.disabled = false;
                this.skipBtn.classList.add('ready');
            }
        }

        // Sequence badge states
        const badges = document.querySelectorAll('.element-badge');
        badges.forEach((badge, idx) => {
            const elem = this.elements.elements[idx];
            badge.classList.remove('connected', 'active', 'locked');
            if (elem.connected) {
                badge.classList.add('connected');
            } else if (idx === this.elements.currentIndex) {
                badge.classList.add('active');
            } else {
                badge.classList.add('locked');
            }
        });

        // Astrolabe Compass towards active element
        const target = this.elements.getCurrentTarget();
        if (target && this.compassNeedle && this.compassDist && this.compassName) {
            const tx = (target.col + 0.5) * this.cellSize;
            const ty = (target.row + 0.5) * this.cellSize;
            const angle = Math.atan2(ty - this.player.y, tx - this.player.x);
            const distCells = Math.round(Math.hypot(tx - this.player.x, ty - this.player.y) / this.cellSize);

            this.compassNeedle.style.transform = `rotate(${angle * (180 / Math.PI) + 90}deg)`;
            this.compassDist.textContent = `${distCells} paces`;
            this.compassName.textContent = target.name;
            this.compassName.style.color = target.glowColor;
        }
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Apply Camera Transform
        this.camera.apply(this.ctx);

        // 1. Ancient Map World (Floor, Walls, Torches, Mandalas)
        this.renderer.render(this.ctx, this.camera);

        // 2. Elemental Sanctuaries & Radiant Beams
        // 2. Elemental Sanctuaries & Radiant Beams (with proximity glowing guidance line to player)
        this.elements.render(this.ctx, this.camera, this.player);

        // 3. Playable Hero - Aariv (Solid, Grounded, 3D presentation)
        this.player.render(this.ctx);

        // 4. World Particles
        if (window.particleSystem) {
            window.particleSystem.render(this.ctx, this.camera);
        }

        this.camera.restore(this.ctx);

        // 5. Render Player-Centric Astrolabe Minimap Radar
        this.renderMinimap();
    }

    renderMinimap() {
        const mctx = this.minimapCtx;
        const mw = this.minimapCanvas.width;
        const mh = this.minimapCanvas.height;

        mctx.clearRect(0, 0, mw, mh);

        // Dark ancient parchment background
        mctx.fillStyle = '#1c130d';
        mctx.fillRect(0, 0, mw, mh);

        const now = Date.now() * 0.003;

        if (!this.isMapExpanded) {
            // ==============================================================
            // COMPACT MODE: DYNAMIC TRACKING RADAR (FOLLOWS AARIV STRICTLY)
            // ==============================================================
            const centerX = mw / 2;
            const centerY = mh / 2;
            const radarCellSize = 13; // 13px per cell (clean, legible corridors)
            const scale = radarCellSize / this.cellSize;

            // Player cell
            const pCol = Math.floor(this.player.x / this.cellSize);
            const pRow = Math.floor(this.player.y / this.cellSize);

            // Draw visible discovered corridor cells within tracking radius
            const colRange = Math.ceil(mw / (2 * radarCellSize)) + 1;
            const rowRange = Math.ceil(mh / (2 * radarCellSize)) + 1;

            const minC = Math.max(0, pCol - colRange);
            const maxC = Math.min(this.maze.cols - 1, pCol + colRange);
            const minR = Math.max(0, pRow - rowRange);
            const maxR = Math.min(this.maze.rows - 1, pRow + rowRange);

            // Draw discovered pathways and floors
            mctx.fillStyle = '#9c8152';
            for (let r = minR; r <= maxR; r++) {
                for (let c = minC; c <= maxC; c++) {
                    if (this.maze.isDiscovered(c, r)) {
                        const rx = centerX + (c * this.cellSize - this.player.x) * scale;
                        const ry = centerY + (r * this.cellSize - this.player.y) * scale;
                        mctx.fillRect(rx, ry, radarCellSize + 0.5, radarCellSize + 0.5);
                    }
                }
            }

            // Draw walls around discovered cells in tracking view
            mctx.strokeStyle = '#38281d';
            mctx.lineWidth = 2;
            for (let r = minR; r <= maxR; r++) {
                for (let c = minC; c <= maxC; c++) {
                    if (this.maze.isDiscovered(c, r)) {
                        const cell = this.maze.getCell(c, r);
                        if (!cell) continue;
                        const rx = centerX + (c * this.cellSize - this.player.x) * scale;
                        const ry = centerY + (r * this.cellSize - this.player.y) * scale;

                        if (cell.walls.top) {
                            mctx.beginPath();
                            mctx.moveTo(rx, ry);
                            mctx.lineTo(rx + radarCellSize, ry);
                            mctx.stroke();
                        }
                        if (cell.walls.bottom) {
                            mctx.beginPath();
                            mctx.moveTo(rx, ry + radarCellSize);
                            mctx.lineTo(rx + radarCellSize, ry + radarCellSize);
                            mctx.stroke();
                        }
                        if (cell.walls.left) {
                            mctx.beginPath();
                            mctx.moveTo(rx, ry);
                            mctx.lineTo(rx, ry + radarCellSize);
                            mctx.stroke();
                        }
                        if (cell.walls.right) {
                            mctx.beginPath();
                            mctx.moveTo(rx + radarCellSize, ry);
                            mctx.lineTo(rx + radarCellSize, ry + radarCellSize);
                            mctx.stroke();
                        }
                    }
                }
            }

            // Render elements or clamp edge pointers
            this.elements.elements.forEach((elem, idx) => {
                const elemX = (elem.col + 0.5) * this.cellSize;
                const elemY = (elem.row + 0.5) * this.cellSize;
                const ex = centerX + (elemX - this.player.x) * scale;
                const ey = centerY + (elemY - this.player.y) * scale;
                const isTarget = idx === this.elements.currentIndex;

                const margin = 18;
                const isInside = ex >= margin && ex <= mw - margin && ey >= margin && ey <= mh - margin;

                mctx.save();
                if (isInside) {
                    mctx.translate(ex, ey);

                    if (isTarget) {
                        const pulse = 10 + Math.sin(now * 4) * 3;
                        mctx.beginPath();
                        mctx.arc(0, 0, pulse, 0, Math.PI * 2);
                        mctx.strokeStyle = '#ffd700';
                        mctx.lineWidth = 2;
                        mctx.stroke();
                    }

                    mctx.beginPath();
                    mctx.arc(0, 0, 9, 0, Math.PI * 2);
                    mctx.fillStyle = elem.connected ? '#00e676' : (isTarget ? '#2a1a0c' : '#181008');
                    mctx.fill();
                    mctx.strokeStyle = elem.glowColor;
                    mctx.lineWidth = isTarget ? 2 : 1.5;
                    mctx.stroke();

                    mctx.font = '12px sans-serif';
                    mctx.textAlign = 'center';
                    mctx.textBaseline = 'middle';
                    mctx.fillText(elem.icon, 0, 1);
                } else if (isTarget) {
                    // Off-screen edge pointer for active target element!
                    const angle = Math.atan2(ey - centerY, ex - centerX);
                    const edgeX = Math.max(margin, Math.min(mw - margin, centerX + Math.cos(angle) * (mw / 2 - margin)));
                    const edgeY = Math.max(margin, Math.min(mh - margin, centerY + Math.sin(angle) * (mh / 2 - margin)));

                    mctx.translate(edgeX, edgeY);
                    mctx.beginPath();
                    mctx.arc(0, 0, 11, 0, Math.PI * 2);
                    mctx.fillStyle = '#22140a';
                    mctx.fill();
                    mctx.strokeStyle = '#ffd700';
                    mctx.lineWidth = 2;
                    mctx.shadowColor = '#ffd700';
                    mctx.shadowBlur = 8;
                    mctx.stroke();

                    mctx.font = '12px sans-serif';
                    mctx.textAlign = 'center';
                    mctx.textBaseline = 'middle';
                    mctx.fillText(elem.icon, 0, 1);
                }
                mctx.restore();
            });

            // ==============================================================
            // AARIV's FACE MARKER AT RADAR CENTER (ALWAYS IN CENTER!)
            // ==============================================================
            mctx.save();
            mctx.translate(centerX, centerY);

            const faceRadius = 14;

            // Outer golden pulsing aura
            mctx.beginPath();
            mctx.arc(0, 0, faceRadius + 4 + Math.sin(now * 4) * 2, 0, Math.PI * 2);
            mctx.strokeStyle = 'rgba(255, 215, 0, 0.6)';
            mctx.lineWidth = 1.8;
            mctx.stroke();

            // Circular clip for Aariv's face portrait
            mctx.save();
            mctx.beginPath();
            mctx.arc(0, 0, faceRadius, 0, Math.PI * 2);
            mctx.clip();

            if (this.player.faceImg && this.player.faceImg.complete && this.player.faceImg.naturalWidth > 0) {
                mctx.drawImage(this.player.faceImg, -faceRadius, -faceRadius, faceRadius * 2, faceRadius * 2);
            } else if (this.player.sprite && this.player.sprite.complete && this.player.sprite.naturalWidth > 0) {
                mctx.drawImage(this.player.sprite, 145, 10, 118, 118, -faceRadius, -faceRadius, faceRadius * 2, faceRadius * 2);
            } else {
                mctx.fillStyle = '#1e3799';
                mctx.fill();
            }
            mctx.restore();

            // Ornate golden frame around face
            mctx.beginPath();
            mctx.arc(0, 0, faceRadius, 0, Math.PI * 2);
            mctx.strokeStyle = '#ffd700';
            mctx.lineWidth = 2.5;
            mctx.stroke();

            // Directional pointer arrow on face rim
            let angle = 0;
            if (this.player.facing === 'up') angle = -Math.PI / 2;
            else if (this.player.facing === 'down') angle = Math.PI / 2;
            else if (this.player.facing === 'left') angle = Math.PI;
            else if (this.player.facing === 'right') angle = 0;

            mctx.rotate(angle);
            mctx.beginPath();
            mctx.moveTo(faceRadius + 6, 0);
            mctx.lineTo(faceRadius + 1, -4);
            mctx.lineTo(faceRadius + 1, 4);
            mctx.closePath();
            mctx.fillStyle = '#ffd700';
            mctx.fill();

            mctx.restore();

        } else {
            // ==============================================================
            // EXPANDED MODE: FULL WORLD OVERVIEW WITH AARIV'S FACE
            // ==============================================================
            const scaleX = mw / this.maze.cols;
            const scaleY = mh / this.maze.rows;

            // Draw discovered corridors across full kingdom
            mctx.fillStyle = '#9c8152';
            for (let r = 0; r < this.maze.rows; r += 2) {
                for (let c = 0; c < this.maze.cols; c += 2) {
                    if (this.maze.isDiscovered(c, r)) {
                        mctx.fillRect(c * scaleX, r * scaleY, scaleX * 2, scaleY * 2);
                    }
                }
            }

            // Draw all 5 elements
            this.elements.elements.forEach((elem, idx) => {
                const ex = (elem.col + 0.5) * scaleX;
                const ey = (elem.row + 0.5) * scaleY;
                const isTarget = idx === this.elements.currentIndex;
                const badgeRadius = 12;

                mctx.save();
                mctx.translate(ex, ey);

                if (isTarget) {
                    const pulseR = badgeRadius + 4 + Math.sin(now * 4) * 3;
                    mctx.beginPath();
                    mctx.arc(0, 0, pulseR, 0, Math.PI * 2);
                    mctx.strokeStyle = '#ffd700';
                    mctx.lineWidth = 2;
                    mctx.stroke();
                }

                mctx.beginPath();
                mctx.arc(0, 0, badgeRadius, 0, Math.PI * 2);
                mctx.fillStyle = elem.connected ? '#00e676' : (isTarget ? '#2a1a0c' : '#181008');
                mctx.fill();
                mctx.strokeStyle = elem.glowColor;
                mctx.lineWidth = isTarget ? 2 : 1.5;
                mctx.stroke();

                mctx.font = '14px sans-serif';
                mctx.textAlign = 'center';
                mctx.textBaseline = 'middle';
                mctx.fillText(elem.icon, 0, 1);

                mctx.font = 'bold 9px "Cinzel", serif';
                mctx.fillStyle = isTarget ? '#ffd700' : '#d5c4a1';
                mctx.shadowColor = elem.glowColor;
                mctx.shadowBlur = 4;
                mctx.fillText(elem.label, 0, badgeRadius + 9);

                mctx.restore();
            });

            // Draw Aariv's face at exact world coordinates
            const px = (this.player.x / this.cellSize) * scaleX;
            const py = (this.player.y / this.cellSize) * scaleY;
            const faceRadius = 12;

            mctx.save();
            mctx.translate(px, py);

            mctx.save();
            mctx.beginPath();
            mctx.arc(0, 0, faceRadius, 0, Math.PI * 2);
            mctx.clip();
            if (this.player.faceImg && this.player.faceImg.complete && this.player.faceImg.naturalWidth > 0) {
                mctx.drawImage(this.player.faceImg, -faceRadius, -faceRadius, faceRadius * 2, faceRadius * 2);
            } else if (this.player.sprite && this.player.sprite.complete && this.player.sprite.naturalWidth > 0) {
                mctx.drawImage(this.player.sprite, 145, 10, 118, 118, -faceRadius, -faceRadius, faceRadius * 2, faceRadius * 2);
            }
            mctx.restore();

            mctx.beginPath();
            mctx.arc(0, 0, faceRadius, 0, Math.PI * 2);
            mctx.strokeStyle = '#ffd700';
            mctx.lineWidth = 2.5;
            mctx.stroke();

            mctx.font = 'bold 9px "Cinzel", serif';
            mctx.fillStyle = '#00e5ff';
            mctx.textAlign = 'center';
            mctx.fillText('AARIV', 0, -faceRadius - 3);

            mctx.restore();
        }

        // Minimap Ornate Gilded Border
        mctx.strokeStyle = '#c59b27';
        mctx.lineWidth = 3;
        mctx.strokeRect(0, 0, mw, mh);
    }

    handleVictory() {
        this.gameWon = true;
        if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp1-g2');
        if (this.victoryModal) {
            this.victoryModal.classList.add('visible');
        }
    }

    loop(currentTime) {
        const dt = Math.min(0.08, (currentTime - this.lastTime) / 1000);
        this.lastTime = currentTime;

        this.update(dt);
        this.render();

        requestAnimationFrame((t) => this.loop(t));
    }
}

window.Game = Game;

// Initialize on DOM load
window.addEventListener('DOMContentLoaded', () => {
    window.game = new Game();
});
