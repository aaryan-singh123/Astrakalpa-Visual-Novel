/**
 * ASTROKALP — Awaken the Five Astras
 * Canonical 100-Piece Ancient Sanctuary Jigsaw Puzzle Engine
 * 
 * Sliced with interlocking tabs and blanks from the Climax Sacrifice Scene:
 * Aariv releasing the Five Astras (Dharti, Jal, Vayu, Agni, Aakash).
 */

import { PIECES_DATA, SOURCE_W, SOURCE_H, GRID_ROWS, GRID_COLS, TOTAL_PIECES } from "./piecesData.js";
import { audio } from "./audio.js";

export class JigsawPuzzle {
  constructor(onCompleteCallback) {
    this.onComplete = onCompleteCallback;
    this.isOpen = false;
    this.isCompleted = false;
    this.placedCount = 0;
    this.gridRows = GRID_ROWS;
    this.gridCols = GRID_COLS;
    this.totalPieces = TOTAL_PIECES || PIECES_DATA.length;

    // Active drag piece
    this.activeDrag = null;
    this.lastClientX = 0;
    this.lastClientY = 0;

    // DOM Elements
    this.container = document.getElementById("puzzle-overlay");
    this.boardEl = document.getElementById("puzzle-board");
    this.placedContainer = document.getElementById("puzzle-placed-layer");
    this.gridGuide = document.getElementById("puzzle-grid-guide");
    this.refCanvas = document.getElementById("puzzle-reference-canvas");
    this.trayLeft = document.getElementById("tray-left");
    this.trayRight = document.getElementById("tray-right");
    this.counterEl = document.getElementById("puzzle-counter");
    this.progressBar = document.getElementById("puzzle-progress-bar");
    this.victoryModal = document.getElementById("puzzle-victory-modal");

    // Initialize
    this._buildGridGuide();
    this._renderReferenceArt();
    this._bindControls();
  }

  _buildGridGuide() {
    if (!this.gridGuide) return;
    this.gridGuide.style.gridTemplateColumns = `repeat(${this.gridCols}, 1fr)`;
    this.gridGuide.style.gridTemplateRows = `repeat(${this.gridRows}, 1fr)`;
    this.gridGuide.innerHTML = "";
    for (let i = 1; i <= this.totalPieces; i++) {
      const slot = document.createElement("div");
      slot.className = "grid-slot";
      slot.dataset.num = i;
      this.gridGuide.appendChild(slot);
    }
  }

  _renderReferenceArt() {
    if (!this.refCanvas) return;
    this.refCanvas.width = SOURCE_W;
    this.refCanvas.height = SOURCE_H;
    const ctx = this.refCanvas.getContext("2d");

    let loaded = 0;
    PIECES_DATA.forEach((p) => {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, p.x0, p.y0, p.width, p.height);
        loaded++;
        if (loaded === PIECES_DATA.length) {
          const victoryArt = document.getElementById("victory-art-img");
          if (victoryArt) {
            victoryArt.src = this.refCanvas.toDataURL("image/png");
          }
        }
      };
      img.src = `assets/puzzle/${p.filename}`;
      img.onerror = () => {
        img.src = p.dataUri;
      };
    });
  }

  _bindControls() {
    // Close / Resume Later
    const closeBtn = document.getElementById("puzzle-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", () => this.close());

    // Guide Toggle
    const guideBtn = document.getElementById("puzzle-guide-btn");
    if (guideBtn && this.refCanvas) {
      guideBtn.addEventListener("click", () => {
        const cur = parseFloat(getComputedStyle(this.refCanvas).opacity);
        this.refCanvas.style.opacity = cur > 0.05 ? "0.0" : "0.35";
      });
    }

    // Auto-Snap 1 piece
    const autoSnapBtn = document.getElementById("puzzle-autosnap-btn");
    if (autoSnapBtn) autoSnapBtn.addEventListener("click", () => this.autoSnapOne());

    // Reset button
    const resetBtn = document.getElementById("puzzle-reset-btn");
    if (resetBtn) resetBtn.addEventListener("click", () => this.resetPuzzle());

    // Drag-over window handlers
    window.addEventListener("mousemove", (e) => {
      this.lastClientX = e.clientX;
      this.lastClientY = e.clientY;
      if (!this.activeDrag) return;
      this.activeDrag.element.style.left = `${e.clientX}px`;
      this.activeDrag.element.style.top = `${e.clientY}px`;
    });

    window.addEventListener("mouseup", (e) => {
      this._onEndDrag(e.clientX, e.clientY);
    });

    window.addEventListener("touchmove", (e) => {
      if (!this.activeDrag || e.touches.length === 0) return;
      e.preventDefault();
      const t = e.touches[0];
      this.lastClientX = t.clientX;
      this.lastClientY = t.clientY;
      this.activeDrag.element.style.left = `${t.clientX}px`;
      this.activeDrag.element.style.top = `${t.clientY}px`;
    }, { passive: false });

    window.addEventListener("touchend", (e) => {
      const t = (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]);
      const x = t ? t.clientX : this.lastClientX;
      const y = t ? t.clientY : this.lastClientY;
      this._onEndDrag(x, y);
    });

    window.addEventListener("touchcancel", () => {
      this._onEndDrag(this.lastClientX, this.lastClientY);
    });

    window.addEventListener("resize", () => {
      this._rescalePlacedPieces();
    });
  }

  open() {
    this.isOpen = true;
    if (this.container) this.container.classList.remove("hidden");

    if (this.pieces === undefined || this.pieces.length === 0) {
      this.initGame();
    } else {
      this._rescalePlacedPieces();
    }
  }

  close() {
    this.isOpen = false;
    if (this.container) this.container.classList.add("hidden");
  }

  initGame() {
    if (!this.boardEl || !this.placedContainer || !this.trayLeft || !this.trayRight) return;

    this.placedContainer.innerHTML = "";
    this.trayLeft.innerHTML = "";
    this.trayRight.innerHTML = "";
    this.placedCount = 0;
    this.isCompleted = false;
    this.activeDrag = null;

    // Shuffle pieces thoroughly on spawn using Fisher-Yates
    const shuffledData = [...PIECES_DATA];
    for (let i = shuffledData.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledData[i], shuffledData[j]] = [shuffledData[j], shuffledData[i]];
    }

    this.pieces = shuffledData.map((data, index) => {
      const el = document.createElement("img");
      el.className = "puzzle-piece";
      el.src = `assets/puzzle/${data.filename}`;
      el.alt = `Piece ${data.id}`;
      el.draggable = false;
      el.dataset.id = data.id;

      el.onerror = () => {
        el.src = data.dataUri;
      };

      const traySide = index % 2 === 0 ? "left" : "right";
      const pieceObj = {
        ...data,
        element: el,
        traySide,
        isPlaced: false
      };

      this._bindPieceEvents(el, pieceObj);

      // Distribute shuffled pieces evenly into left and right trays
      if (traySide === "left") {
        this.trayLeft.appendChild(el);
      } else {
        this.trayRight.appendChild(el);
      }

      return pieceObj;
    });

    this._updateProgress();
  }

  _bindPieceEvents(el, piece) {
    const startDrag = (clientX, clientY) => {
      if (piece.isPlaced || !this.isOpen) return;

      audio.playFootstep("stone"); // pick click
      this.activeDrag = piece;
      this.lastClientX = clientX;
      this.lastClientY = clientY;

      el.classList.add("is-dragging");
      document.body.appendChild(el);

      const boardRect = this.boardEl.getBoundingClientRect();
      const scale = boardRect.width / SOURCE_W;

      el.style.width = `${piece.width * scale}px`;
      el.style.height = `${piece.height * scale}px`;
      el.style.left = `${clientX}px`;
      el.style.top = `${clientY}px`;
    };

    el.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      startDrag(e.clientX, e.clientY);
    });

    el.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        e.preventDefault();
        startDrag(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });
  }

  _onEndDrag(clientX, clientY) {
    if (!this.activeDrag) return;
    const piece = this.activeDrag;
    const el = piece.element;
    this.activeDrag = null;

    const boardRect = this.boardEl.getBoundingClientRect();
    const scale = boardRect.width / SOURCE_W;

    // Target coordinates on the board (top-left)
    const targetX = piece.x0 * scale;
    const targetY = piece.y0 * scale;

    // Target center coordinates relative to board
    const targetCenterX = targetX + (piece.width * scale) / 2;
    const targetCenterY = targetY + (piece.height * scale) / 2;

    // Current mouse position relative to board
    const mouseBoardX = clientX - boardRect.left;
    const mouseBoardY = clientY - boardRect.top;

    // Estimated piece top-left relative to board (since cursor is at center)
    const pieceTopLeftX = mouseBoardX - (piece.width * scale) / 2;
    const pieceTopLeftY = mouseBoardY - (piece.height * scale) / 2;

    // Distances
    const centerDist = Math.hypot(mouseBoardX - targetCenterX, mouseBoardY - targetCenterY);
    const cornerDist = Math.hypot(pieceTopLeftX - targetX, pieceTopLeftY - targetY);
    const effectiveDist = Math.min(centerDist, cornerDist);

    // Dynamically scaled snap tolerance based on grid cell dimensions on the board
    const cellW = boardRect.width / this.gridCols;
    const cellH = boardRect.height / this.gridRows;
    const SNAP_THRESHOLD = Math.max(10, Math.min(cellW, cellH) * 0.48);

    el.classList.remove("is-dragging");

    if (effectiveDist <= SNAP_THRESHOLD) {
      // Magnetic Snap!
      this.snapPiece(piece, targetX, targetY, scale);
    } else {
      // Return to tray
      this._returnToTray(piece);
    }
  }

  _returnToTray(piece) {
    const el = piece.element;
    el.style.width = "";
    el.style.height = "";
    el.style.left = "";
    el.style.top = "";

    if (piece.traySide === "right") {
      this.trayRight.appendChild(el);
    } else {
      this.trayLeft.appendChild(el);
    }
  }

  snapPiece(piece, targetX, targetY, scale) {
    piece.isPlaced = true;
    this.placedCount++;
    this._updateProgress();

    const el = piece.element;
    el.className = "puzzle-piece is-snapped";
    el.style.position = "absolute";
    el.style.left = `${targetX}px`;
    el.style.top = `${targetY}px`;
    el.style.width = `${piece.width * scale}px`;
    el.style.height = `${piece.height * scale}px`;
    el.style.pointerEvents = "none";

    this.placedContainer.appendChild(el);

    // Stone click audio + spark
    audio.playPieceSnap();
    const boardRect = this.boardEl.getBoundingClientRect();
    this._spawnSpark(
      boardRect.left + targetX + (piece.width * scale) / 2,
      boardRect.top + targetY + (piece.height * scale) / 2
    );

    // Victory check
    if (this.placedCount === this.totalPieces) {
      this._onVictory();
    }
  }

  _rescalePlacedPieces() {
    if (!this.boardEl || !this.pieces) return;
    const boardRect = this.boardEl.getBoundingClientRect();
    if (boardRect.width <= 0) return;
    const scale = boardRect.width / SOURCE_W;

    this.pieces.forEach((piece) => {
      if (!piece.isPlaced) return;
      const el = piece.element;
      el.style.left = `${piece.x0 * scale}px`;
      el.style.top = `${piece.y0 * scale}px`;
      el.style.width = `${piece.width * scale}px`;
      el.style.height = `${piece.height * scale}px`;
    });
  }

  autoSnapOne() {
    const unplaced = this.pieces.filter((p) => !p.isPlaced);
    if (unplaced.length === 0) return;

    const piece = unplaced[0];
    const boardRect = this.boardEl.getBoundingClientRect();
    const scale = boardRect.width / SOURCE_W;
    const targetX = piece.x0 * scale;
    const targetY = piece.y0 * scale;

    this.snapPiece(piece, targetX, targetY, scale);
  }

  _spawnSpark(x, y) {
    for (let i = 0; i < 8; i++) {
      const spark = document.createElement("div");
      spark.className = "snap-spark";
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      const angle = (Math.PI * 2 / 8) * i;
      const distance = 25 + Math.random() * 20;
      spark.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
      spark.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 600);
    }
  }

  _updateProgress() {
    if (this.counterEl) {
      this.counterEl.textContent = `${this.placedCount}/${this.totalPieces} Pieces Completed`;
    }
    if (this.progressBar) {
      const pct = (this.placedCount / this.totalPieces) * 100;
      this.progressBar.style.width = `${pct}%`;
    }
  }

  _onVictory() {
    this.isCompleted = true;
    audio.playVictoryChime();

    setTimeout(() => {
      if (this.victoryModal) this.victoryModal.classList.remove("hidden");
    }, 700);

    const continueBtn = document.getElementById("victory-continue-btn");
    if (continueBtn) {
      continueBtn.onclick = () => {
        if (this.victoryModal) this.victoryModal.classList.add("hidden");
        this.close();
        if (typeof this.onComplete === "function") {
          this.onComplete();
        }
        window.location.href = "next.html";
      };
    }
  }

  resetPuzzle() {
    this.initGame();
  }
}
