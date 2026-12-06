#!/usr/bin/env node
/**
 * ASTROKALP — Awaken the Five Astras
 * Jigsaw Puzzle Asset Re-Slicer & Bundle Sync Script
 *
 * Reconstructs the canonical 1376x768 artwork from the current PIECES_DATA
 * manifest (or an explicit master PNG), slices it into a rows x cols grid of
 * interlocking jigsaw pieces with smooth anti-aliased edges, writes the PNG
 * files into assets/puzzle/, regenerates src/piecesData.js, and updates bundle.js.
 *
 * Usage:
 *   node scripts/reslice-puzzle.mjs [rows] [cols]
 *   Default: 10 10 (100 pieces)
 */

import fs from "fs";
import path from "path";
import zlib from "zlib";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const ASSETS_PUZZLE_DIR = path.join(ROOT_DIR, "assets", "puzzle");
const PIECES_DATA_PATH = path.join(ROOT_DIR, "src", "piecesData.js");
const BUNDLE_PATH = path.join(ROOT_DIR, "bundle.js");

const ROWS = parseInt(process.argv[2] || "10", 10);
const COLS = parseInt(process.argv[3] || "10", 10);

if (!Number.isInteger(ROWS) || !Number.isInteger(COLS) || ROWS < 2 || COLS < 2) {
  console.error("Invalid grid dimensions. Usage: node scripts/reslice-puzzle.mjs <rows>=10 <cols>=10");
  process.exit(1);
}

// --- Minimal Pure-Node RGBA PNG Decoder & Encoder ---

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function decodePngRgba(buf) {
  let pos = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idatChunks = [];

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.slice(pos + 4, pos + 8).toString("ascii");
    const data = buf.slice(pos + 8, pos + 8 + len);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "IDAT") {
      idatChunks.push(data);
    }
    pos += 12 + len;
  }

  if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2)) {
    throw new Error(`Unsupported PNG format: bitDepth=${bitDepth}, colorType=${colorType}`);
  }

  const bpp = colorType === 6 ? 4 : 3;
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  const stride = width * bpp;
  const out = Buffer.alloc(width * height * 4);

  const paeth = (a, b, c) => {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    return (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
  };

  const prev = Buffer.alloc(stride);
  const curr = Buffer.alloc(stride);

  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const rowStart = y * (stride + 1) + 1;

    for (let x = 0; x < stride; x++) {
      const val = raw[rowStart + x];
      const a = x >= bpp ? curr[x - bpp] : 0;
      const b = y > 0 ? prev[x] : 0;
      const c = (x >= bpp && y > 0) ? prev[x - bpp] : 0;

      if (filter === 0) curr[x] = val;
      else if (filter === 1) curr[x] = (val + a) & 0xff;
      else if (filter === 2) curr[x] = (val + b) & 0xff;
      else if (filter === 3) curr[x] = (val + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) curr[x] = (val + paeth(a, b, c)) & 0xff;
    }

    curr.copy(prev);

    for (let px = 0; px < width; px++) {
      const si = px * bpp;
      const di = (y * width + px) * 4;
      out[di] = curr[si];
      out[di + 1] = curr[si + 1];
      out[di + 2] = curr[si + 2];
      out[di + 3] = bpp === 4 ? curr[si + 3] : 255;
    }
  }

  return { width, height, data: out };
}

function encodePngRgba(width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);

  // Sub filter (type 1) compresses jigsaw pieces cleanly and quickly
  for (let y = 0; y < height; y++) {
    const dstRow = y * (stride + 1);
    const srcRow = y * stride;
    raw[dstRow] = 1;
    for (let x = 0; x < stride; x++) {
      const left = x >= 4 ? rgba[srcRow + x - 4] : 0;
      raw[dstRow + 1 + x] = (rgba[srcRow + x] - left) & 0xff;
    }
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  return Buffer.concat([
    sig,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", compressed),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

// --- Master Image Reconstruction ---

function reconstructMasterImage() {
  const manifestSrc = fs.readFileSync(PIECES_DATA_PATH, "utf8");
  const wMatch = manifestSrc.match(/SOURCE_W\s*=\s*(\d+)/);
  const hMatch = manifestSrc.match(/SOURCE_H\s*=\s*(\d+)/);
  const arrMatch = manifestSrc.match(/PIECES_DATA\s*=\s*(\[[\s\S]*?\]);/);

  if (!wMatch || !hMatch || !arrMatch) {
    throw new Error("Could not parse SOURCE_W, SOURCE_H, or PIECES_DATA from src/piecesData.js");
  }

  const width = parseInt(wMatch[1], 10);
  const height = parseInt(hMatch[1], 10);
  const existingPieces = JSON.parse(arrMatch[1]);
  const canvas = Buffer.alloc(width * height * 4, 0);

  for (const piece of existingPieces) {
    const filePath = path.join(ASSETS_PUZZLE_DIR, piece.filename);
    const pngBuf = fs.existsSync(filePath)
      ? fs.readFileSync(filePath)
      : Buffer.from(piece.dataUri.replace(/^data:image\/png;base64,/, ""), "base64");

    const decoded = decodePngRgba(pngBuf);
    for (let py = 0; py < decoded.height; py++) {
      const gy = piece.y0 + py;
      if (gy < 0 || gy >= height) continue;
      for (let px = 0; px < decoded.width; px++) {
        const gx = piece.x0 + px;
        if (gx < 0 || gx >= width) continue;
        const si = (py * decoded.width + px) * 4;
        const a = decoded.data[si + 3];
        if (a === 0) continue;

        const di = (gy * width + gx) * 4;
        const sa = a / 255;
        const da = canvas[di + 3] / 255;
        const outA = sa + da * (1 - sa);
        if (outA > 0) {
          canvas[di] = Math.round((decoded.data[si] * sa + canvas[di] * da * (1 - sa)) / outA);
          canvas[di + 1] = Math.round((decoded.data[si + 1] * sa + canvas[di + 1] * da * (1 - sa)) / outA);
          canvas[di + 2] = Math.round((decoded.data[si + 2] * sa + canvas[di + 2] * da * (1 - sa)) / outA);
          canvas[di + 3] = Math.round(outA * 255);
        }
      }
    }
  }

  return { width, height, data: canvas };
}

// --- Classic Interlocking Jigsaw Curve Generator ---

function cubicBezierPoint(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return [
    mt2 * mt * p0[0] + 3 * mt2 * t * p1[0] + 3 * mt * t2 * p2[0] + t2 * t * p3[0],
    mt2 * mt * p0[1] + 3 * mt2 * t * p1[1] + 3 * mt * t2 * p2[1] + t2 * t * p3[1]
  ];
}

function buildEdgePoints(x0, y0, x1, y1, dir, tabSize, stepsPerSeg = 20) {
  if (dir === 0) {
    return [[x0, y0], [x1, y1]];
  }

  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  // Right-hand normal relative to edge travel direction
  const nx = uy;
  const ny = -ux;

  // Classic 5-segment cubic Bezier jigsaw profile (u in [0, 1], v in tabSize units)
  const segments = [
    [[0.00, 0.00], [0.15, 0.00], [0.28, -0.06 * dir], [0.38, -0.06 * dir]],
    [[0.38, -0.06 * dir], [0.43, -0.06 * dir], [0.36, 0.28 * dir], [0.34, 0.56 * dir]],
    [[0.34, 0.56 * dir], [0.32, 1.14 * dir], [0.68, 1.14 * dir], [0.66, 0.56 * dir]],
    [[0.66, 0.56 * dir], [0.64, 0.28 * dir], [0.57, -0.06 * dir], [0.62, -0.06 * dir]],
    [[0.62, -0.06 * dir], [0.72, -0.06 * dir], [0.85, 0.00], [1.00, 0.00]]
  ];

  const pts = [];
  for (let s = 0; s < segments.length; s++) {
    const [p0, p1, p2, p3] = segments[s];
    const startStep = s === 0 ? 0 : 1;
    for (let i = startStep; i <= stepsPerSeg; i++) {
      const [u, v] = cubicBezierPoint(p0, p1, p2, p3, i / stepsPerSeg);
      const px = x0 + u * dx + v * tabSize * nx;
      const py = y0 + u * dy + v * tabSize * ny;
      pts.push([px, py]);
    }
  }
  return pts;
}

function pointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = ((yi > py) !== (yj > py)) &&
      (px < ((xj - xi) * (py - yi)) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function minDistToPolygonEdges(px, py, poly, cutoff = 2.0) {
  let minD2 = cutoff * cutoff;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const ax = poly[j][0], ay = poly[j][1];
    const bx = poly[i][0], by = poly[i][1];
    const minSx = ax < bx ? ax : bx;
    const maxSx = ax > bx ? ax : bx;
    if (px < minSx - cutoff || px > maxSx + cutoff) continue;
    const minSy = ay < by ? ay : by;
    const maxSy = ay > by ? ay : by;
    if (py < minSy - cutoff || py > maxSy + cutoff) continue;
    const abx = bx - ax, aby = by - ay;
    const len2 = abx * abx + aby * aby;
    let t = len2 > 0 ? ((px - ax) * abx + (py - ay) * aby) / len2 : 0;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const cx = ax + t * abx;
    const cy = ay + t * aby;
    const d2 = (px - cx) * (px - cx) + (py - cy) * (py - cy);
    if (d2 < minD2) minD2 = d2;
  }
  return Math.sqrt(minD2);
}

// Deterministic pseudo-random tab sign generator so grid re-slices consistently
function deterministicTabSign(r, c, orientation) {
  const seed = ((r + 1) * 73856093) ^ ((c + 1) * 19349663) ^ (orientation * 83492791);
  // Mix with checkerboard bias so pieces alternate naturally while remaining non-uniform
  const parity = (r + c + orientation) % 2 === 0 ? 1 : -1;
  return ((seed >>> 0) % 5 === 0) ? -parity : parity;
}

function slicePuzzlePieces(master, rows, cols) {
  const { width: W, height: H, data: src } = master;

  const colEdges = Array.from({ length: cols + 1 }, (_, c) => Math.round((c * W) / cols));
  const rowEdges = Array.from({ length: rows + 1 }, (_, r) => Math.round((r * H) / rows));

  const cellW = W / cols;
  const cellH = H / rows;
  const tabSize = Math.round(Math.min(cellW, cellH) * 0.22);

  // Horizontal seams: hDirs[r][c] for r = 0..rows (0 and rows are 0 = flat), c = 0..cols-1
  // Sign convention relative to clockwise boundary of piece (r, c):
  // Bottom edge goes right-to-left (x1 -> x0): outward normal points DOWN (+y)
  // Top edge goes left-to-right (x0 -> x1): outward normal points UP (-y)
  const hSeams = Array.from({ length: rows + 1 }, (_, r) =>
    Array.from({ length: cols }, (_, c) =>
      (r === 0 || r === rows) ? 0 : deterministicTabSign(r, c, 0)
    )
  );
  const vSeams = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols + 1 }, (_, c) =>
      (c === 0 || c === cols) ? 0 : deterministicTabSign(r, c, 1)
    )
  );

  const pieces = [];
  const totalDigits = String(rows * cols).length;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const id = r * cols + c + 1;
      const leftX = colEdges[c];
      const rightX = colEdges[c + 1];
      const topY = rowEdges[r];
      const bottomY = rowEdges[r + 1];

      // Build clockwise polygon using exact shared edge directions:
      // Top: (leftX, topY) -> (rightX, topY), outward normal = (0, -1). Using -hSeams[r][c] gives exact complement of bottom of (r-1, c)!
      // Right: (rightX, topY) -> (rightX, bottomY), outward normal = (+1, 0). Using vSeams[r][c+1].
      // Bottom: (rightX, bottomY) -> (leftX, bottomY), outward normal = (0, +1). Using hSeams[r+1][c].
      // Left: (leftX, bottomY) -> (leftX, topY), outward normal = (-1, 0). Using -vSeams[r][c].
      const topPts = buildEdgePoints(leftX, topY, rightX, topY, -hSeams[r][c], tabSize);
      const rightPts = buildEdgePoints(rightX, topY, rightX, bottomY, vSeams[r][c + 1], tabSize);
      const bottomPts = buildEdgePoints(rightX, bottomY, leftX, bottomY, hSeams[r + 1][c], tabSize);
      const leftPts = buildEdgePoints(leftX, bottomY, leftX, topY, -vSeams[r][c], tabSize);

      const poly = [
        ...topPts.slice(0, -1),
        ...rightPts.slice(0, -1),
        ...bottomPts.slice(0, -1),
        ...leftPts.slice(0, -1)
      ];

      // Compute tight integer bounding box from polygon + 1px AA margin
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const [px, py] of poly) {
        if (px < minX) minX = px;
        if (py < minY) minY = py;
        if (px > maxX) maxX = px;
        if (py > maxY) maxY = py;
      }

      const x0 = Math.max(0, Math.floor(minX) - 2);
      const y0 = Math.max(0, Math.floor(minY) - 2);
      const x1 = Math.min(W, Math.ceil(maxX) + 2);
      const y1 = Math.min(H, Math.ceil(maxY) + 2);
      const pw = x1 - x0;
      const ph = y1 - y0;

      const outRgba = Buffer.alloc(pw * ph * 4, 0);

      // Signed-distance anti-aliasing + 0.75px seam bleed so adjacent pieces lock with 100% opaque seams (zero hairline gaps)
      const seamBleed = 0.75;
      const aaWidth = 0.75;

      for (let ly = 0; ly < ph; ly++) {
        const gy = y0 + ly + 0.5;
        for (let lx = 0; lx < pw; lx++) {
          const gx = x0 + lx + 0.5;

          const inside = pointInPolygon(gx, gy, poly);
          let alpha = 0;

          // Quick interior check: if far from bounding box of edges, skip exact distance if needed;
          // polygon has ~400 vertices so direct check is already fast (<1s total for 60 pieces).
          const dist = minDistToPolygonEdges(gx, gy, poly);
          const signedDist = (inside ? dist : -dist) + seamBleed;

          if (signedDist >= aaWidth) {
            alpha = 255;
          } else if (signedDist > -aaWidth) {
            alpha = Math.round(((signedDist + aaWidth) / (2 * aaWidth)) * 255);
          }

          if (alpha > 0) {
            const srcX = Math.min(W - 1, Math.max(0, x0 + lx));
            const srcY = Math.min(H - 1, Math.max(0, y0 + ly));
            const si = (srcY * W + srcX) * 4;
            const di = (ly * pw + lx) * 4;
            outRgba[di] = src[si];
            outRgba[di + 1] = src[si + 1];
            outRgba[di + 2] = src[si + 2];
            outRgba[di + 3] = alpha;
          }
        }
      }

      const pngBuffer = encodePngRgba(pw, ph, outRgba);
      const idStr = String(id).padStart(totalDigits, "0");
      const filename = `piece_${idStr}_r${r + 1}_c${c + 1}.png`;
      const dataUri = `data:image/png;base64,${pngBuffer.toString("base64")}`;

      pieces.push({
        id,
        row: r,
        col: c,
        x0,
        y0,
        x1,
        y1,
        width: pw,
        height: ph,
        filename,
        dataUri,
        pngBuffer
      });
    }
  }

  return pieces;
}

function rebuildBundle() {
  const orderedFiles = [
    "environmentAssets.js",
    "characterAssets.js",
    "piecesData.js",
    "audio.js",
    "camera.js",
    "player.js",
    "environment.js",
    "puzzle.js",
    "interaction.js",
    "ui.js",
    "game.js",
    "main.js"
  ];

  const parts = ["/** ASTROKALP BUNDLE - Autonomous Standalone Runner **/\n(function() {\n"];
  for (const fname of orderedFiles) {
    const filePath = path.join(ROOT_DIR, "src", fname);
    let content = fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");
    content = content
      .replace(/^import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
      .replace(/^export\s+/gm, "");
    parts.push(`/* --- astrokalp/src/${fname} --- */\n${content.trim()}\n\n`);
  }
  parts.push("})();\n");

  fs.writeFileSync(BUNDLE_PATH, parts.join(""), "utf8");
}

function main() {
  console.log(`Reconstructing master image from ${PIECES_DATA_PATH}...`);
  const master = reconstructMasterImage();
  console.log(`Master image reconstructed: ${master.width}x${master.height}`);

  console.log(`Slicing into ${ROWS}x${COLS} (${ROWS * COLS} pieces)...`);
  const pieces = slicePuzzlePieces(master, ROWS, COLS);

  // Remove old piece_*.png files in assets/puzzle/ before writing the new grid
  for (const existing of fs.readdirSync(ASSETS_PUZZLE_DIR)) {
    if (/^piece_\d+_r\d+_c\d+\.png$/i.test(existing)) {
      fs.unlinkSync(path.join(ASSETS_PUZZLE_DIR, existing));
    }
  }

  const manifestEntries = pieces.map(({ pngBuffer, ...meta }) => {
    fs.writeFileSync(path.join(ASSETS_PUZZLE_DIR, meta.filename), pngBuffer);
    return meta;
  });

  const manifestContent = [
    "/**",
    " * ASTROKALP: Awaken the Five Astras",
    ` * ${ROWS * COLS}-Piece Jigsaw Puzzle Manifest (${ROWS} rows x ${COLS} columns)`,
    ` * Canonical slice data for the ${ROWS * COLS} interlocking pieces`,
    " */",
    `export const SOURCE_W = ${master.width};`,
    `export const SOURCE_H = ${master.height};`,
    `export const GRID_ROWS = ${ROWS};`,
    `export const GRID_COLS = ${COLS};`,
    `export const TOTAL_PIECES = ${ROWS * COLS};`,
    `export const PIECES_DATA = ${JSON.stringify(manifestEntries)};`,
    ""
  ].join("\n");

  fs.writeFileSync(PIECES_DATA_PATH, manifestContent, "utf8");
  console.log(`Updated ${PIECES_DATA_PATH} (${manifestEntries.length} pieces).`);

  if (fs.existsSync(BUNDLE_PATH)) {
    rebuildBundle();
    console.log(`Rebuilt ${BUNDLE_PATH}.`);
  }
}

main();
