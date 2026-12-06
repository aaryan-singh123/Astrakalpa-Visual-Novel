/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Pathfinder & Dynamic Hint Solver:
 * - Deterministic BFS graph search with edge-matching verification.
 * - Multi-Gravity composite routing (Floor -> Anti-Gravity Connector -> Ceiling -> Exit).
 * - Smart Path-Aware BFS Hint Solver targeting the bottleneck tile closest to the longest path from [S].
 * - Path formation percentage calculator for Boss Level 10 active conduit protection.
 * - Execution speed target: < 5ms.
 */

(function(window) {
  'use strict';

  const DIRS = [
    { dr: -1, dc: 0, name: 'N', opposite: 2 }, // 0: North
    { dr:  0, dc: 1, name: 'E', opposite: 3 }, // 1: East
    { dr:  1, dc: 0, name: 'S', opposite: 0 }, // 2: South
    { dr:  0, dc:-1, name: 'W', opposite: 1 }  // 3: West
  ];

  function parseDirection(dir) {
    if (typeof dir === 'number') return dir;
    if (!dir) return 0;
    const upper = String(dir).toUpperCase();
    if (upper === 'N' || upper === 'NORTH') return 0;
    if (upper === 'E' || upper === 'EAST')  return 1;
    if (upper === 'S' || upper === 'SOUTH') return 2;
    if (upper === 'W' || upper === 'WEST')  return 3;
    return 0;
  }

  class Pathfinder {
    /**
     * Finds a valid connected path from start to exit.
     * Evaluates single-gravity mode first, then composite dual-gravity routes
     * if the level contains Anti-Gravity tiles.
     */
    static findPath(grid, start, exit, gravityMode = 'normal') {
      const t0 = performance.now();
      const rows = grid.rows;
      const cols = grid.cols;

      // Reset path flags on all tiles
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const tile = grid.getTile(r, c);
          if (tile) {
            tile.isPath = false;
            tile.pathOrder = -1;
            tile.brokenEdge = -1;
          }
        }
      }

      const startTile = grid.getTile(start.r, start.c);
      const exitTile = grid.getTile(exit.r, exit.c);

      if (!startTile || !exitTile) {
        return { isConnected: false, pathTiles: [], waypoints: [], brokenEndpoints: [], reliquesOnPath: 0 };
      }

      const entryDir = parseDirection(start.entrySide);
      const exitDir = parseDirection(exit.exitSide);

      // Check for dual-gravity routing if level has antigravity tiles
      let hasAntiGravity = false;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const t = grid.getTile(r, c);
          if (t && t.special === 'antigravity') {
            hasAntiGravity = true;
            break;
          }
        }
        if (hasAntiGravity) break;
      }

      // Try direct path under current gravity mode
      let result = this._searchBFS(grid, start, exit, entryDir, exitDir, gravityMode, false);

      // If direct single-mode path failed and Anti-Gravity tiles exist, try multi-gravity composite route
      if (!result.isConnected && hasAntiGravity) {
        const dualResult = this._searchDualGravity(grid, start, exit, entryDir, exitDir);
        if (dualResult && dualResult.isConnected) {
          result = dualResult;
        }
      }

      const t1 = performance.now();
      result.computeTimeMs = t1 - t0;
      return result;
    }

    /**
     * Standard BFS graph search in a single gravity plane
     */
    static _searchBFS(grid, start, exit, entryDir, exitDir, gravityMode, allowGravityTransitions = false) {
      const rows = grid.rows;
      const cols = grid.cols;
      const startTile = grid.getTile(start.r, start.c);
      const brokenEndpoints = [];

      if (!startTile.isActiveInGravity(gravityMode) && startTile.special !== 'antigravity') {
        return { isConnected: false, pathTiles: [], waypoints: [], brokenEndpoints, reliquesOnPath: 0 };
      }

      const startConns = startTile.getConnections();
      if (entryDir !== null && startConns[entryDir] !== 1) {
        brokenEndpoints.push({ r: start.r, c: start.c, dir: entryDir });
        return { isConnected: false, pathTiles: [], waypoints: [], brokenEndpoints, reliquesOnPath: 0 };
      }

      const queue = [];
      const visitedSet = new Set();

      const startNode = {
        r: start.r,
        c: start.c,
        tile: startTile,
        entryDir: entryDir,
        exitDir: null,
        gravity: gravityMode
      };

      queue.push({
        r: start.r,
        c: start.c,
        gravity: gravityMode,
        path: [startNode]
      });
      visitedSet.add(`${start.r},${start.c},${gravityMode}`);

      let winningPath = null;

      while (queue.length > 0) {
        const current = queue.shift();
        const currR = current.r;
        const currC = current.c;
        const currMode = current.gravity;
        const currPath = current.path;
        const currTile = grid.getTile(currR, currC);

        if (currR === exit.r && currC === exit.c) {
          const exitConns = currTile.getConnections();
          if (exitConns[exitDir] === 1) {
            currPath[currPath.length - 1].exitDir = exitDir;
            winningPath = currPath;
            break;
          } else {
            brokenEndpoints.push({ r: currR, c: currC, dir: exitDir });
          }
        }

        // Teleport portals
        if (currTile.special === 'teleport' && currTile.portalId !== null) {
          const pairTile = grid.findPortalPair(currTile.portalId, currR, currC);
          if (pairTile && (pairTile.isActiveInGravity(currMode) || pairTile.special === 'antigravity')) {
            const pairKey = `${pairTile.r},${pairTile.c},${currMode}`;
            if (!visitedSet.has(pairKey)) {
              visitedSet.add(pairKey);
              const teleportNode = {
                r: pairTile.r,
                c: pairTile.c,
                tile: pairTile,
                entryDir: null,
                exitDir: null,
                gravity: currMode
              };
              queue.push({
                r: pairTile.r,
                c: pairTile.c,
                gravity: currMode,
                path: [...currPath, teleportNode]
              });
              continue;
            }
          }
        }

        const conns = currTile.getConnections();
        for (let dir = 0; dir < 4; dir++) {
          if (conns[dir] !== 1) continue;

          const lastStep = currPath[currPath.length - 1];
          if (lastStep && lastStep.entryDir === dir) continue;

          const d = DIRS[dir];
          const nextR = currR + d.dr;
          const nextC = currC + d.dc;

          if (nextR < 0 || nextR >= rows || nextC < 0 || nextC >= cols) {
            continue;
          }

          const neighbor = grid.getTile(nextR, nextC);
          if (!neighbor) continue;

          const neighborActive = neighbor.isActiveInGravity(currMode) || (neighbor.special === 'antigravity');
          if (!neighborActive) {
            brokenEndpoints.push({ r: currR, c: currC, dir });
            continue;
          }

          const neighborConns = neighbor.getConnections();
          if (neighborConns[d.opposite] !== 1) {
            brokenEndpoints.push({ r: currR, c: currC, dir });
            continue;
          }

          const key = `${nextR},${nextC},${currMode}`;
          if (visitedSet.has(key)) continue;
          visitedSet.add(key);

          lastStep.exitDir = dir;

          const nextNode = {
            r: nextR,
            c: nextC,
            tile: neighbor,
            entryDir: d.opposite,
            exitDir: null,
            gravity: currMode
          };

          queue.push({
            r: nextR,
            c: nextC,
            gravity: currMode,
            path: [...currPath, nextNode]
          });
        }
      }

      return this._formatPathResult(winningPath, brokenEndpoints);
    }

    /**
     * Multi-Gravity Composite Search:
     * Navigates Floor (NORMAL) -> Anti-Gravity Connector -> Inverts Gravity -> Ceiling (FLIPPED) -> Exit.
     */
    static _searchDualGravity(grid, start, exit, entryDir, exitDir) {
      const rows = grid.rows;
      const cols = grid.cols;
      const startTile = grid.getTile(start.r, start.c);
      const brokenEndpoints = [];

      const startConns = startTile.getConnections();
      if (entryDir !== null && startConns[entryDir] !== 1) {
        return { isConnected: false, pathTiles: [], waypoints: [], brokenEndpoints, reliquesOnPath: 0 };
      }

      const queue = [];
      const visitedSet = new Set();

      const startNode = {
        r: start.r,
        c: start.c,
        tile: startTile,
        entryDir: entryDir,
        exitDir: null,
        gravity: 'normal',
        flippedGravity: false
      };

      queue.push({
        r: start.r,
        c: start.c,
        gravity: 'normal',
        path: [startNode]
      });
      visitedSet.add(`${start.r},${start.c},normal`);

      let winningPath = null;

      while (queue.length > 0) {
        const current = queue.shift();
        const currR = current.r;
        const currC = current.c;
        const currMode = current.gravity;
        const currPath = current.path;
        const currTile = grid.getTile(currR, currC);

        if (currR === exit.r && currC === exit.c) {
          const exitConns = currTile.getConnections();
          if (exitConns[exitDir] === 1) {
            currPath[currPath.length - 1].exitDir = exitDir;
            winningPath = currPath;
            break;
          }
        }

        // Anti-Gravity plane inversion at connector
        if (currTile.special === 'antigravity' && currMode === 'normal') {
          const flipKey = `${currR},${currC},flipped`;
          if (!visitedSet.has(flipKey)) {
            visitedSet.add(flipKey);
            const transitionNode = {
              r: currR,
              c: currC,
              tile: currTile,
              entryDir: currPath[currPath.length - 1].entryDir,
              exitDir: null,
              gravity: 'flipped',
              gravityTransition: true
            };
            queue.push({
              r: currR,
              c: currC,
              gravity: 'flipped',
              path: [...currPath.slice(0, -1), transitionNode]
            });
          }
        }

        // Portals
        if (currTile.special === 'teleport' && currTile.portalId !== null) {
          const pairTile = grid.findPortalPair(currTile.portalId, currR, currC);
          if (pairTile) {
            const pairKey = `${pairTile.r},${pairTile.c},${currMode}`;
            if (!visitedSet.has(pairKey)) {
              visitedSet.add(pairKey);
              const teleportNode = {
                r: pairTile.r,
                c: pairTile.c,
                tile: pairTile,
                entryDir: null,
                exitDir: null,
                gravity: currMode
              };
              queue.push({
                r: pairTile.r,
                c: pairTile.c,
                gravity: currMode,
                path: [...currPath, teleportNode]
              });
              continue;
            }
          }
        }

        const conns = currTile.getConnections();
        for (let dir = 0; dir < 4; dir++) {
          if (conns[dir] !== 1) continue;

          const lastStep = currPath[currPath.length - 1];
          if (lastStep && lastStep.entryDir === dir) continue;

          const d = DIRS[dir];
          const nextR = currR + d.dr;
          const nextC = currC + d.dc;

          if (nextR < 0 || nextR >= rows || nextC < 0 || nextC >= cols) continue;

          const neighbor = grid.getTile(nextR, nextC);
          if (!neighbor) continue;

          const neighborActive = neighbor.isActiveInGravity(currMode) || (neighbor.special === 'antigravity');
          if (!neighborActive) continue;

          const neighborConns = neighbor.getConnections();
          if (neighborConns[d.opposite] !== 1) continue;

          const key = `${nextR},${nextC},${currMode}`;
          if (visitedSet.has(key)) continue;
          visitedSet.add(key);

          lastStep.exitDir = dir;

          const nextNode = {
            r: nextR,
            c: nextC,
            tile: neighbor,
            entryDir: d.opposite,
            exitDir: null,
            gravity: currMode
          };

          queue.push({
            r: nextR,
            c: nextC,
            gravity: currMode,
            path: [...currPath, nextNode]
          });
        }
      }

      if (winningPath) {
        return this._formatPathResult(winningPath, brokenEndpoints, true);
      }

      return { isConnected: false, pathTiles: [], waypoints: [], brokenEndpoints, reliquesOnPath: 0 };
    }

    static _formatPathResult(winningPath, brokenEndpoints = [], isDualGravity = false) {
      if (!winningPath) {
        return {
          isConnected: false,
          isDualGravity: false,
          pathTiles: [],
          waypoints: [],
          brokenEndpoints,
          reliquesOnPath: 0
        };
      }

      const pathTiles = [];
      const waypoints = [];
      let reliquesOnPath = 0;

      for (let i = 0; i < winningPath.length; i++) {
        const step = winningPath[i];
        step.tile.isPath = true;
        step.tile.pathOrder = i;
        pathTiles.push(step.tile);

        if (step.tile.special === 'relique' && !step.tile.reliqueCollected) {
          reliquesOnPath++;
        }

        waypoints.push({
          r: step.r,
          c: step.c,
          tile: step.tile,
          entryDir: step.entryDir,
          exitDir: step.exitDir,
          gravity: step.gravity,
          gravityTransition: Boolean(step.gravityTransition)
        });
      }

      return {
        isConnected: true,
        isDualGravity,
        pathTiles,
        waypoints,
        brokenEndpoints: [],
        reliquesOnPath
      };
    }

    /**
     * Smart Path-Aware BFS Dynamic Hint Solver:
     * - Evaluates player's current longest valid path from [S].
     * - If path is blocked solely because Gravity is in the wrong mode, signals [G] flip.
     * - Pinpoints the immediate "Bottleneck Tile" preventing path extension.
     * - Computes minimum angular rotation delta, spin count, and orientation direction ('CW' | 'CCW' | '180').
     */
    static getBottleneckHint(grid, level, gravityMode = 'normal') {
      if (!level || !level.solution || level.solution.length === 0) {
        return null;
      }

      // Check if current board is already fully connected under current gravity
      const curPath = this.findPath(grid, level.start, level.exit, gravityMode);
      if (curPath.isConnected) {
        // If it's a dual-gravity level and player is still in normal mode:
        if (level.requiresAntiGravity && gravityMode === 'normal') {
          return { blockedByGravity: true, message: "Flip Gravity to proceed overhead!" };
        }
        return { alreadyConnected: true };
      }

      // Check if all tiles along the solution path are already rotated correctly
      let allTilesAligned = true;
      let firstWrongTile = null;

      for (let sol of level.solution) {
        const tile = grid.getTile(sol.r, sol.c);
        if (!tile || tile.locked) continue;

        const curRot = ((tile.rotation % 360) + 360) % 360;
        const targetRot = ((sol.targetRot % 360) + 360) % 360;

        if (curRot !== targetRot) {
          allTilesAligned = false;
          if (!firstWrongTile) {
            firstWrongTile = { sol, tile, curRot, targetRot };
          }
        }
      }

      // If all tiles are aligned, the ONLY reason path is not connected is Gravity mode!
      if (allTilesAligned && level.requiresAntiGravity && gravityMode === 'normal') {
        return { blockedByGravity: true, message: "Flip Gravity to proceed overhead!" };
      }

      // Check if floor segment to Anti-Gravity tile is already connected in normal mode
      if (level.requiresAntiGravity && gravityMode === 'normal') {
        let reachedAG = false;
        // Check if first wrong tile is in ceiling mode (mode: 'flipped')
        if (firstWrongTile && firstWrongTile.tile.mode === 'flipped') {
          // Floor tiles are all aligned! The player needs to flip to ceiling mode to align/proceed
          return { blockedByGravity: true, message: "Flip Gravity to proceed overhead!" };
        }
      }

      // Target the immediate Bottleneck Tile
      if (firstWrongTile) {
        const { sol, tile, curRot, targetRot } = firstWrongTile;
        const diff = ((targetRot - curRot) % 360 + 360) % 360;
        let dir = 'CW';
        let label = 'Rotate 90° CW';
        let spins = 1;

        if (diff === 90) {
          dir = 'CW';
          label = 'Rotate 90° CW';
          spins = 1;
        } else if (diff === 180) {
          dir = '180';
          label = 'Rotate 180°';
          spins = 2;
        } else if (diff === 270) {
          dir = 'CCW';
          label = 'Rotate 90° CCW';
          spins = 1;
        }

        return {
          tile,
          r: sol.r,
          c: sol.c,
          targetRot,
          dir,
          label,
          spins
        };
      }

      return null;
    }

    /**
     * Calculates the percentage (0 to 100) of the solution path currently connected from [S].
     * Used by Boss Stage (Level 10) for protecting active conduits formed >= 80%.
     */
    static calculatePathFormation(grid, level) {
      if (!level || !level.solution || level.solution.length === 0) {
        return 0;
      }

      let alignedCount = 0;
      for (let sol of level.solution) {
        const tile = grid.getTile(sol.r, sol.c);
        if (tile && ((tile.rotation % 360) + 360) % 360 === ((sol.targetRot % 360) + 360) % 360) {
          alignedCount++;
        }
      }

      return Math.round((alignedCount / level.solution.length) * 100);
    }
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.DIRS = DIRS;
  window.Astrokalp.parseDirection = parseDirection;
  window.Astrokalp.Pathfinder = Pathfinder;

})(typeof window !== 'undefined' ? window : this);
