/**
 * Massive Ancient Labyrinth Generator & Transformation Engine
 * Grid size: 80x60 cells (World: 5120x3840 pixels).
 * Features braided loops, wide chambers, sacred elemental sanctuaries,
 * 10-second dynamic reshaping, permanent connection trail locking,
 * and guaranteed solvability.
 */
class MazeSystem {
    constructor(cols = 80, rows = 60, cellSize = 64) {
        this.cols = cols;
        this.rows = rows;
        this.cellSize = cellSize;
        this.worldWidth = cols * cellSize;
        this.worldHeight = rows * cellSize;

        // Grid of cells: { col, row, walls: { top, right, bottom, left }, visited, isChamber, chamberType }
        this.grid = [];
        this.chambers = []; // Sanctuary chambers for elements and start

        // Permanent unlocked path cells (set of "col,row")
        this.permanentCells = new Set();
        this.permanentEdges = new Set(); // "c1,r1-c2,r2"

        // Dynamic transformation state
        this.isTransforming = false;
        this.transformProgress = 0; // 0 to 1 during shift
        this.transformDuration = 1.2; // seconds
        this.oldWalls = null; // Snapshot of walls before transform for smooth visual shift
        this.revealedCells = new Uint8Array(cols * rows); // Fog of war / discovered map

        this.initGrid();
    }

    initGrid() {
        this.grid = [];
        for (let r = 0; r < this.rows; r++) {
            const row = [];
            for (let c = 0; c < this.cols; c++) {
                row.push({
                    col: c,
                    row: r,
                    walls: { top: true, right: true, bottom: true, left: true },
                    isChamber: false,
                    chamberType: null,
                    isPermanent: false
                });
            }
            this.grid.push(row);
        }
    }

    getCell(col, row) {
        if (col < 0 || col >= this.cols || row < 0 || row >= this.rows) return null;
        return this.grid[row][col];
    }

    markDiscovered(col, row, radius = 2) {
        for (let dr = -radius; dr <= radius; dr++) {
            for (let dc = -radius; dc <= radius; dc++) {
                const c = col + dc;
                const r = row + dr;
                if (c >= 0 && c < this.cols && r >= 0 && r < this.rows) {
                    this.revealedCells[r * this.cols + c] = 1;
                }
            }
        }
    }

    isDiscovered(col, row) {
        if (col < 0 || col >= this.cols || row < 0 || row >= this.rows) return false;
        return this.revealedCells[row * this.cols + col] === 1;
    }

    /**
     * Carve sacred chambers (Start plaza + 5 elemental sanctuaries).
     * Chambers are 3x3 open areas with open internal walls.
     */
    carveChamber(startCol, startRow, width = 3, height = 3, type = 'shrine') {
        const chamberCells = [];
        for (let r = startRow; r < startRow + height; r++) {
            for (let c = startCol; c < startCol + width; c++) {
                const cell = this.getCell(c, r);
                if (cell) {
                    cell.isChamber = true;
                    cell.chamberType = type;
                    chamberCells.push(cell);

                    // Remove internal walls within chamber
                    if (c < startCol + width - 1) {
                        cell.walls.right = false;
                        const rightNeighbor = this.getCell(c + 1, r);
                        if (rightNeighbor) rightNeighbor.walls.left = false;
                    }
                    if (r < startRow + height - 1) {
                        cell.walls.bottom = false;
                        const bottomNeighbor = this.getCell(c, r + 1);
                        if (bottomNeighbor) bottomNeighbor.walls.top = false;
                    }
                }
            }
        }
        const centerCol = startCol + Math.floor(width / 2);
        const centerRow = startRow + Math.floor(height / 2);
        const chamberInfo = { startCol, startRow, width, height, centerCol, centerRow, type, cells: chamberCells };
        this.chambers.push(chamberInfo);
        return chamberInfo;
    }

    /**
     * Remove wall between two adjacent cells
     */
    removeWallBetween(c1, r1, c2, r2) {
        const cell1 = this.getCell(c1, r1);
        const cell2 = this.getCell(c2, r2);
        if (!cell1 || !cell2) return;

        if (c1 === c2) {
            if (r1 < r2) {
                cell1.walls.bottom = false;
                cell2.walls.top = false;
            } else {
                cell1.walls.top = false;
                cell2.walls.bottom = false;
            }
        } else if (r1 === r2) {
            if (c1 < c2) {
                cell1.walls.right = false;
                cell2.walls.left = false;
            } else {
                cell1.walls.left = false;
                cell2.walls.right = false;
            }
        }
    }

    /**
     * Add edge to permanent trail
     */
    lockPermanentEdge(c1, r1, c2, r2) {
        this.removeWallBetween(c1, r1, c2, r2);
        this.permanentCells.add(`${c1},${r1}`);
        this.permanentCells.add(`${c2},${r2}`);
        this.permanentEdges.add(`${Math.min(c1,c2)},${Math.min(r1,r2)}-${Math.max(c1,c2)},${Math.max(r1,r2)}`);
        
        const cell1 = this.getCell(c1, r1);
        const cell2 = this.getCell(c2, r2);
        if (cell1) cell1.isPermanent = true;
        if (cell2) cell2.isPermanent = true;
    }

    /**
     * Snapshot current walls for smooth morphing animations
     */
    snapshotWalls() {
        this.oldWalls = [];
        for (let r = 0; r < this.rows; r++) {
            const row = [];
            for (let c = 0; c < this.cols; c++) {
                const w = this.grid[r][c].walls;
                row.push({ top: w.top, right: w.right, bottom: w.bottom, left: w.left });
            }
            this.oldWalls.push(row);
        }
    }

    /**
     * Generate the massive labyrinth:
     * - Preserves any permanent paths and chambers.
     * - Uses modified Randomized Kruskal's / Prim's with high branching.
     * - Removes dead-ends (braiding) to form multiple alternative routes and interconnected loops.
     */
    generateLabyrinth(preservePlayerCell = null) {
        this.snapshotWalls();

        // 1. Reset ALL cell walls to closed
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                this.grid[r][c].walls = { top: true, right: true, bottom: true, left: true };
            }
        }

        // 2. Open internal chamber walls and multi-corridor exits
        for (const chamber of this.chambers) {
            for (let r = chamber.startRow; r < chamber.startRow + chamber.height; r++) {
                for (let c = chamber.startCol; c < chamber.startCol + chamber.width; c++) {
                    if (c < chamber.startCol + chamber.width - 1) {
                        this.removeWallBetween(c, r, c + 1, r);
                    }
                    if (r < chamber.startRow + chamber.height - 1) {
                        this.removeWallBetween(c, r, c, r + 1);
                    }
                }
            }
            // Ensure at least 3 exits per chamber into the maze
            const exits = [
                { c: chamber.centerCol, r: chamber.startRow, dc: 0, dr: -1 },
                { c: chamber.centerCol, r: chamber.startRow + chamber.height - 1, dc: 0, dr: 1 },
                { c: chamber.startCol, r: chamber.centerRow, dc: -1, dr: 0 },
                { c: chamber.startCol + chamber.width - 1, r: chamber.centerRow, dc: 1, dr: 0 }
            ];
            for (const ex of exits) {
                const target = this.getCell(ex.c + ex.dc, ex.r + ex.dr);
                if (target) {
                    this.removeWallBetween(ex.c, ex.r, ex.c + ex.dc, ex.r + ex.dr);
                }
            }
        }

        // 3. Re-open all permanent locked edges
        for (const edge of this.permanentEdges) {
            const [p1, p2] = edge.split('-');
            const [c1, r1] = p1.split(',').map(Number);
            const [c2, r2] = p2.split(',').map(Number);
            this.removeWallBetween(c1, r1, c2, r2);
        }

        // 4. Generate maze using randomized Kruskal's with disjoint sets
        const sets = new Int32Array(this.cols * this.rows);
        for (let i = 0; i < sets.length; i++) sets[i] = i;

        const find = (i) => {
            let root = i;
            while (root !== sets[root]) root = sets[root];
            let curr = i;
            while (curr !== root) {
                const nxt = sets[curr];
                sets[curr] = root;
                curr = nxt;
            }
            return root;
        };

        const union = (i, j) => {
            const ri = find(i);
            const rj = find(j);
            if (ri !== rj) {
                sets[rj] = ri;
                return true;
            }
            return false;
        };

        // Merge cells that are already connected (chambers and permanent edges)
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const idx = r * this.cols + c;
                const cell = this.grid[r][c];
                if (!cell.walls.right && c < this.cols - 1) {
                    union(idx, idx + 1);
                }
                if (!cell.walls.bottom && r < this.rows - 1) {
                    union(idx, idx + this.cols);
                }
            }
        }

        // List all potential internal walls
        const wallList = [];
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (c < this.cols - 1) wallList.push({ c1: c, r1: r, c2: c + 1, r2: r });
                if (r < this.rows - 1) wallList.push({ c1: c, r1: r, c2: c, r2: r + 1 });
            }
        }

        // Shuffle walls with Fisher-Yates
        for (let i = wallList.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = wallList[i];
            wallList[i] = wallList[j];
            wallList[j] = tmp;
        }

        // Kruskal carving
        const extraLoops = [];
        for (const w of wallList) {
            const idx1 = w.r1 * this.cols + w.c1;
            const idx2 = w.r2 * this.cols + w.c2;
            if (union(idx1, idx2)) {
                this.removeWallBetween(w.c1, w.r1, w.c2, w.r2);
            } else {
                extraLoops.push(w);
            }
        }

        // 5. Braiding: Remove 12% of remaining walls to create alternate winding paths, cycles and loops
        const braidCount = Math.floor(extraLoops.length * 0.12);
        for (let i = 0; i < braidCount; i++) {
            const w = extraLoops[i];
            this.removeWallBetween(w.c1, w.r1, w.c2, w.r2);
        }

        // 6. Guarantee player's immediate cell is safe & open
        if (preservePlayerCell) {
            const pc = preservePlayerCell.col;
            const pr = preservePlayerCell.row;
            const dirs = [
                { dc: 0, dr: -1 }, { dc: 1, dr: 0 },
                { dc: 0, dr: 1 }, { dc: -1, dr: 0 }
            ];
            for (const d of dirs) {
                const target = this.getCell(pc + d.dc, pr + d.dr);
                if (target) {
                    this.removeWallBetween(pc, pr, pc + d.dc, pr + d.dr);
                    break;
                }
            }
        }

        // Outer boundaries must remain closed
        for (let c = 0; c < this.cols; c++) {
            this.grid[0][c].walls.top = true;
            this.grid[this.rows - 1][c].walls.bottom = true;
        }
        for (let r = 0; r < this.rows; r++) {
            this.grid[r][0].walls.left = true;
            this.grid[r][this.cols - 1].walls.right = true;
        }
    }

    /**
     * BFS Pathfinding: finds shortest path between (c1, r1) and (c2, r2).
     * Returns array of cells: [{col, row}, ...] or null if blocked.
     */
    findPath(c1, r1, c2, r2) {
        if (c1 === c2 && r1 === r2) return [{ col: c1, row: r1 }];

        const queue = [{ c: c1, r: r1 }];
        const cameFrom = new Map();
        const startKey = `${c1},${r1}`;
        const targetKey = `${c2},${r2}`;
        cameFrom.set(startKey, null);

        let found = false;

        while (queue.length > 0) {
            const curr = queue.shift();
            const currKey = `${curr.c},${curr.r}`;
            if (curr.c === c2 && curr.r === r2) {
                found = true;
                break;
            }

            const cell = this.getCell(curr.c, curr.r);
            if (!cell) continue;

            // Check 4 directions
            const neighbors = [];
            if (!cell.walls.top) neighbors.push({ c: curr.c, r: curr.r - 1 });
            if (!cell.walls.right) neighbors.push({ c: curr.c + 1, r: curr.r });
            if (!cell.walls.bottom) neighbors.push({ c: curr.c, r: curr.r + 1 });
            if (!cell.walls.left) neighbors.push({ c: curr.c - 1, r: curr.r });

            for (const n of neighbors) {
                const nKey = `${n.c},${n.r}`;
                if (!cameFrom.has(nKey)) {
                    cameFrom.set(nKey, curr);
                    queue.push(n);
                }
            }
        }

        if (!found) return null;

        // Reconstruct path
        const path = [];
        let cur = { c: c2, r: r2 };
        while (cur) {
            path.push({ col: cur.c, row: cur.r });
            cur = cameFrom.get(`${cur.c},${cur.r}`);
        }
        path.reverse();
        return path;
    }

    /**
     * Ensure solvability from player to active element, carving path if somehow blocked
     */
    ensureSolvability(playerCol, playerRow, targetCol, targetRow) {
        let path = this.findPath(playerCol, playerRow, targetCol, targetRow);
        if (!path) {
            // Direct carve A* corridor to guarantee solvability
            let currC = playerCol;
            let currR = playerRow;
            while (currC !== targetCol || currR !== targetRow) {
                let nextC = currC;
                let nextR = currR;
                if (Math.random() > 0.5 && currC !== targetCol) {
                    nextC += currC < targetCol ? 1 : -1;
                } else if (currR !== targetRow) {
                    nextR += currR < targetRow ? 1 : -1;
                } else {
                    nextC += currC < targetCol ? 1 : -1;
                }
                this.removeWallBetween(currC, currR, nextC, nextR);
                currC = nextC;
                currR = nextR;
            }
            path = this.findPath(playerCol, playerRow, targetCol, targetRow);
        }
        return path;
    }

    /**
     * Check collision of a circle (player) with maze walls in cell and neighbors.
     * Returns resolved { x, y } after sliding along walls.
     */
    resolveCollision(px, py, radius) {
        let x = px;
        let y = py;
        const cs = this.cellSize;
        const halfThick = 6; // Half of 12px wall thickness
        const effRadius = radius + halfThick;

        const cellCol = Math.floor(x / cs);
        const cellRow = Math.floor(y / cs);

        // Check 3x3 surrounding cells
        for (let r = cellRow - 1; r <= cellRow + 1; r++) {
            for (let c = cellCol - 1; c <= cellCol + 1; c++) {
                const cell = this.getCell(c, r);
                if (!cell) continue;

                const left = c * cs;
                const right = left + cs;
                const top = r * cs;
                const bottom = top + cs;

                // Wall line segment collision helper
                const checkSegment = (x1, y1, x2, y2) => {
                    const dx = x2 - x1;
                    const dy = y2 - y1;
                    const lenSq = dx * dx + dy * dy;
                    let t = ((x - x1) * dx + (y - y1) * dy) / lenSq;
                    t = Math.max(0, Math.min(1, t));
                    const projX = x1 + t * dx;
                    const projY = y1 + t * dy;
                    const distDx = x - projX;
                    const distDy = y - projY;
                    const dist = Math.hypot(distDx, distDy);

                    if (dist < effRadius && dist > 0.0001) {
                        const overlap = effRadius - dist;
                        x += (distDx / dist) * overlap;
                        y += (distDy / dist) * overlap;
                    }
                };

                if (cell.walls.top) checkSegment(left - halfThick, top, right + halfThick, top);
                if (cell.walls.bottom) checkSegment(left - halfThick, bottom, right + halfThick, bottom);
                if (cell.walls.left) checkSegment(left, top - halfThick, left, bottom + halfThick);
                if (cell.walls.right) checkSegment(right, top - halfThick, right, bottom + halfThick);
            }
        }

        // Clamp to world outer boundaries
        x = Math.max(effRadius + 2, Math.min(x, this.worldWidth - effRadius - 2));
        y = Math.max(effRadius + 2, Math.min(y, this.worldHeight - effRadius - 2));

        return { x, y };
    }

    /**
     * Trigger 10-second transformation
     */
    transform(playerCol, playerRow, nextElementCol, nextElementRow) {
        this.isTransforming = true;
        this.transformProgress = 0;

        // Re-generate non-permanent corridors
        this.generateLabyrinth({ col: playerCol, row: playerRow });

        // Ensure path remains open to active target
        if (nextElementCol !== undefined && nextElementRow !== undefined) {
            this.ensureSolvability(playerCol, playerRow, nextElementCol, nextElementRow);
        }
    }

    updateTransform(dt) {
        if (!this.isTransforming) return;
        this.transformProgress += dt / this.transformDuration;
        if (this.transformProgress >= 1) {
            this.transformProgress = 1;
            this.isTransforming = false;
            this.oldWalls = null;
        }
    }
}

window.MazeSystem = MazeSystem;
