/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * Procedural Canvas Texture Generator
 */

const TextureGenerator = {
  // Ancient weathered stone wall texture (Original)
  createStoneWallTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base dark stone
    ctx.fillStyle = '#222530';
    ctx.fillRect(0, 0, 512, 512);

    // Stone block brick grid
    const rows = 8;
    const cols = 4;
    const blockH = 512 / rows;
    const blockW = 512 / cols;

    for (let r = 0; r < rows; r++) {
      const offsetX = (r % 2 === 0) ? 0 : blockW * 0.5;
      for (let c = -1; c <= cols; c++) {
        const x = c * blockW + offsetX;
        const y = r * blockH;

        // Individual stone tone variation
        const shade = 32 + Math.floor(Math.random() * 20);
        const blueTint = 42 + Math.floor(Math.random() * 15);
        ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${blueTint})`;
        ctx.fillRect(x + 2, y + 2, blockW - 4, blockH - 4);

        // Mortar groove shadow & highlight
        ctx.strokeStyle = '#0e111a';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 1, y + 1, blockW - 2, blockH - 2);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 3, y + blockH - 3);
        ctx.lineTo(x + 3, y + 3);
        ctx.lineTo(x + blockW - 3, y + 3);
        ctx.stroke();

        // Subtle cracks and weather specks
        for (let s = 0; s < 18; s++) {
          const sx = x + 6 + Math.random() * (blockW - 12);
          const sy = y + 6 + Math.random() * (blockH - 12);
          ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.35)' : 'rgba(197, 164, 106, 0.08)';
          ctx.fillRect(sx, sy, 2 + Math.random() * 3, 2 + Math.random() * 3);
        }
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // MAZE A: Ancient Ruined Stone Wall entwined with Moss, Ivy Vines, and Carved Runes
  createAncientMossyWallTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Weathered greenish-slate stone base (clear, visible tone)
    ctx.fillStyle = '#34403b';
    ctx.fillRect(0, 0, 512, 512);

    // Large ancient cyclopean stone blocks
    const rows = 6;
    const cols = 3;
    const blockH = 512 / rows;
    const blockW = 512 / cols;

    for (let r = 0; r < rows; r++) {
      const offsetX = (r % 2 === 0) ? 0 : blockW * 0.45;
      for (let c = -1; c <= cols; c++) {
        const x = c * blockW + offsetX;
        const y = r * blockH;

        // Weathered stone tone variation (distinct slate, mossy olive)
        const g = 82 + Math.floor(Math.sin(r * 2.3 + c) * 16) + Math.floor(Math.random() * 20);
        const rVal = Math.floor(g * 0.85);
        const bVal = Math.floor(g * 0.90);
        ctx.fillStyle = `rgb(${rVal}, ${g}, ${bVal})`;
        ctx.fillRect(x + 2, y + 2, blockW - 4, blockH - 4);

        // Ancient chipped mortar seams
        ctx.strokeStyle = '#1e2623';
        ctx.lineWidth = 4;
        ctx.strokeRect(x + 1, y + 1, blockW - 2, blockH - 2);

        // Weathered highlight on upper edges
        ctx.strokeStyle = 'rgba(210, 240, 220, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x + 3, y + 3);
        ctx.lineTo(x + blockW - 3, y + 3);
        ctx.stroke();

        // Jagged stone fractures & fissures
        ctx.strokeStyle = 'rgba(25, 35, 30, 0.75)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const crackStartX = x + 12 + Math.random() * (blockW - 30);
        ctx.moveTo(crackStartX, y + 2);
        ctx.lineTo(crackStartX + (Math.random() - 0.5) * 16, y + blockH * 0.45);
        ctx.lineTo(crackStartX + (Math.random() - 0.5) * 24, y + blockH - 4);
        ctx.stroke();

        // Carved Ancient Glyphs & Runes on stone blocks
        if ((r + c) % 3 === 0) {
          ctx.strokeStyle = 'rgba(110, 245, 255, 0.75)'; // Glowing cyan rune
          ctx.lineWidth = 2.5;
          ctx.shadowColor = '#56e9ff';
          ctx.shadowBlur = 10;
          const rx = x + blockW * 0.5;
          const ry = y + blockH * 0.5;

          ctx.beginPath();
          // Ancient vertical runic stave
          ctx.moveTo(rx, ry - 18);
          ctx.lineTo(rx, ry + 18);
          ctx.moveTo(rx - 10, ry - 8);
          ctx.lineTo(rx + 10, ry + 8);
          ctx.moveTo(rx - 8, ry + 12);
          ctx.lineTo(rx + 8, ry - 12);
          ctx.stroke();

          ctx.shadowBlur = 0; // Reset shadow
        }

        // Creeping lush moss patches clinging to stone corners and mortar
        const mossCount = 12;
        for (let m = 0; m < mossCount; m++) {
          const mx = x + Math.random() * blockW;
          const my = y + (Math.random() > 0.4 ? blockH - 14 + Math.random() * 12 : Math.random() * 16);
          const mossRadius = 6 + Math.random() * 12;

          const mossGrad = ctx.createRadialGradient(mx, my, 2, mx, my, mossRadius);
          mossGrad.addColorStop(0, 'rgba(80, 165, 65, 0.92)'); // Rich emerald moss
          mossGrad.addColorStop(0.6, 'rgba(55, 125, 45, 0.7)');
          mossGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = mossGrad;
          ctx.beginPath();
          ctx.arc(mx, my, mossRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Creeping Ivy Vines trailing down the wall
        ctx.strokeStyle = '#22481c';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        const vineStartX = x + 10 + Math.random() * (blockW - 20);
        ctx.moveTo(vineStartX, y);
        let currVX = vineStartX;
        let currVY = y;
        while (currVY < y + blockH) {
          currVX += (Math.random() - 0.5) * 14;
          currVY += 8 + Math.random() * 10;
          ctx.lineTo(currVX, currVY);

          // Ivy leaves along vine
          ctx.fillStyle = Math.random() > 0.3 ? '#3b7c33' : '#559c4a';
          ctx.beginPath();
          ctx.ellipse(currVX + (Math.random() > 0.5 ? 4 : -4), currVY, 4, 2.5, Math.random() * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.stroke();
      }
    }

    // Bioluminescent fungal spore specks
    for (let f = 0; f < 35; f++) {
      const fx = Math.random() * 512;
      const fy = Math.random() * 512;
      ctx.fillStyle = 'rgba(75, 255, 220, 0.65)';
      ctx.fillRect(fx, fy, 2, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // MAZE A: Ancient Weathered Flagstones with Moss, Weeds, and Moonlit Water Puddle Reflections
  createMossyFlagstoneFloorTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Ancient earth and flagstone base (clear visible tone)
    ctx.fillStyle = '#2a3530';
    ctx.fillRect(0, 0, 512, 512);

    // Weathered flagstone slabs
    const grid = 4;
    const step = 512 / grid;

    for (let gx = 0; gx < grid; gx++) {
      for (let gy = 0; gy < grid; gy++) {
        const px = gx * step + 4;
        const py = gy * step + 4;
        const pw = step - 8;
        const ph = step - 8;

        // Flagstone stone shade (aged moonlit slate)
        const tone = 70 + Math.floor(Math.random() * 25);
        ctx.fillStyle = `rgb(${tone - 3}, ${tone + 5}, ${tone + 2})`;
        ctx.beginPath();
        // Slightly rounded/chipped polygon flagstone with safe fallback
        if (ctx.roundRect) {
          ctx.roundRect(px, py, pw, ph, 8);
        } else {
          ctx.beginPath();
          ctx.moveTo(px + 8, py);
          ctx.lineTo(px + pw - 8, py);
          ctx.quadraticCurveTo(px + pw, py, px + pw, py + 8);
          ctx.lineTo(px + pw, py + ph - 8);
          ctx.quadraticCurveTo(px + pw, py + ph, px + pw - 8, py + ph);
          ctx.lineTo(px + 8, py + ph);
          ctx.quadraticCurveTo(px, py + ph, px, py + ph - 8);
          ctx.lineTo(px, py + 8);
          ctx.quadraticCurveTo(px, py, px + 8, py);
          ctx.closePath();
        }
        ctx.fill();

        // Flagstone edge weathering highlight
        ctx.strokeStyle = 'rgba(210, 245, 230, 0.28)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Moss and creeping greenery in the flagstone mortar channels
        for (let m = 0; m < 8; m++) {
          const mx = px + (Math.random() > 0.5 ? Math.random() * 10 : pw - Math.random() * 10);
          const my = py + Math.random() * ph;
          ctx.fillStyle = 'rgba(65, 140, 55, 0.85)';
          ctx.beginPath();
          ctx.arc(mx, my, 5 + Math.random() * 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Reflective water puddle patches reflecting moon and cyan light
    for (let p = 0; p < 3; p++) {
      const pux = 80 + Math.random() * 350;
      const puy = 80 + Math.random() * 350;
      const purW = 45 + Math.random() * 55;
      const purH = 30 + Math.random() * 40;

      const puddleGrad = ctx.createRadialGradient(pux, puy, 4, pux, puy, purW);
      puddleGrad.addColorStop(0, 'rgba(55, 140, 160, 0.75)'); // Deep reflective water
      puddleGrad.addColorStop(0.5, 'rgba(75, 210, 230, 0.5)'); // Moonlit sheen
      puddleGrad.addColorStop(0.85, 'rgba(45, 95, 80, 0.35)');
      puddleGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = puddleGrad;
      ctx.beginPath();
      ctx.ellipse(pux, puy, purW, purH, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();

      // Subtle water ripple ring
      ctx.strokeStyle = 'rgba(140, 245, 255, 0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(pux, puy, purW * 0.5, purH * 0.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // Soft Mist Cloud Texture for low-lying floating fog planes
  createMistTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(128, 128, 15, 128, 128, 125);
    grad.addColorStop(0, 'rgba(140, 215, 235, 0.45)');
    grad.addColorStop(0.5, 'rgba(100, 180, 205, 0.22)');
    grad.addColorStop(0.8, 'rgba(60, 130, 160, 0.08)');
    grad.addColorStop(1.0, 'transparent');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  },

  // MAZE B: Dark Polished Stone Walls Carved with Glowing Crimson Runes & Arcane Sigils
  createDarkCrimsonRuneWallTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Polished dark basalt/obsidian stone base
    ctx.fillStyle = '#202430';
    ctx.fillRect(0, 0, 512, 512);

    // Stone masonry block grid
    const rows = 6;
    const cols = 3;
    const blockH = 512 / rows;
    const blockW = 512 / cols;

    for (let r = 0; r < rows; r++) {
      const offsetX = (r % 2 === 0) ? 0 : blockW * 0.5;
      for (let c = -1; c <= cols; c++) {
        const x = c * blockW + offsetX;
        const y = r * blockH;

        // Dark polished stone block tone variation
        const shade = 40 + Math.floor(Math.random() * 16);
        ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 8})`;
        ctx.fillRect(x + 2, y + 2, blockW - 4, blockH - 4);

        // Mortar groove
        ctx.strokeStyle = '#12141c';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 1, y + 1, blockW - 2, blockH - 2);

        // Specular sheen on top polished stone edge
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 3, y + 3);
        ctx.lineTo(x + blockW - 3, y + 3);
        ctx.stroke();

        // Surface micro-cracks
        for (let k = 0; k < 4; k++) {
          const cx1 = x + 8 + Math.random() * (blockW - 16);
          const cy1 = y + 8 + Math.random() * (blockH - 16);
          ctx.strokeStyle = 'rgba(10, 12, 18, 0.6)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx1, cy1);
          ctx.lineTo(cx1 + (Math.random() - 0.5) * 14, cy1 + Math.random() * 12);
          ctx.stroke();
        }

        // --- GLOWING CRIMSON RUNES & GEOMETRIC SYMBOLS ---
        const runesInBlock = 3 + Math.floor(Math.random() * 3);
        const runeSpacing = (blockH - 14) / runesInBlock;

        for (let ri = 0; ri < runesInBlock; ri++) {
          const rx = x + blockW * 0.5 + (Math.random() - 0.5) * 12;
          const ry = y + 12 + ri * runeSpacing;
          const runeType = (r * 7 + c * 5 + ri) % 8;

          // Outer crimson glow
          ctx.shadowColor = '#ff163e';
          ctx.shadowBlur = 12;
          ctx.strokeStyle = '#ff2850';
          ctx.lineWidth = 2.8;

          ctx.beginPath();
          if (runeType === 0) {
            // Crossed staves with chevrons
            ctx.moveTo(rx, ry - 10); ctx.lineTo(rx, ry + 10);
            ctx.moveTo(rx - 8, ry - 5); ctx.lineTo(rx + 8, ry + 5);
            ctx.moveTo(rx + 8, ry - 5); ctx.lineTo(rx - 8, ry + 5);
          } else if (runeType === 1) {
            // Arcane triangle with central dot
            ctx.moveTo(rx, ry - 9); ctx.lineTo(rx + 8, ry + 7);
            ctx.lineTo(rx - 8, ry + 7); ctx.closePath();
          } else if (runeType === 2) {
            // Algiz / Elhaz elk rune
            ctx.moveTo(rx, ry + 10); ctx.lineTo(rx, ry - 10);
            ctx.moveTo(rx, ry - 4); ctx.lineTo(rx - 8, ry - 10);
            ctx.moveTo(rx, ry - 4); ctx.lineTo(rx + 8, ry - 10);
          } else if (runeType === 3) {
            // Odal / Othala estate rune
            ctx.moveTo(rx, ry - 8); ctx.lineTo(rx + 7, ry); ctx.lineTo(rx, ry + 6);
            ctx.lineTo(rx - 7, ry); ctx.closePath();
            ctx.moveTo(rx - 7, ry); ctx.lineTo(rx - 10, ry + 10);
            ctx.moveTo(rx + 7, ry); ctx.lineTo(rx + 10, ry + 10);
          } else if (runeType === 4) {
            // Tiwaz arrow / spear rune
            ctx.moveTo(rx, ry + 10); ctx.lineTo(rx, ry - 10);
            ctx.moveTo(rx - 7, ry - 5); ctx.lineTo(rx, ry - 10); ctx.lineTo(rx + 7, ry - 5);
          } else if (runeType === 5) {
            // Occult hourglass / Dagaz
            ctx.moveTo(rx - 7, ry - 8); ctx.lineTo(rx + 7, ry + 8);
            ctx.lineTo(rx + 7, ry - 8); ctx.lineTo(rx - 7, ry + 8);
            ctx.closePath();
          } else if (runeType === 6) {
            // Mystic Eye Sigil
            ctx.arc(rx, ry, 6, 0, Math.PI * 2);
            ctx.moveTo(rx - 10, ry); ctx.lineTo(rx + 10, ry);
          } else {
            // Hexagram diamond with center horizontal bar
            ctx.moveTo(rx, ry - 9); ctx.lineTo(rx + 8, ry);
            ctx.lineTo(rx, ry + 9); ctx.lineTo(rx - 8, ry);
            ctx.closePath();
            ctx.moveTo(rx - 5, ry); ctx.lineTo(rx + 5, ry);
          }
          ctx.stroke();

          // Bright white-hot core
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#fff0f3';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // MAZE B: Wet Glossy Black Reflective Floor Tiles Mirroring Crimson Glow
  createWetReflectiveBlackFloorTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Polished stone slab base
    ctx.fillStyle = '#1c1f2a';
    ctx.fillRect(0, 0, 512, 512);

    // Large square polished floor tiles
    const grid = 4;
    const step = 512 / grid;

    for (let gx = 0; gx < grid; gx++) {
      for (let gy = 0; gy < grid; gy++) {
        const px = gx * step + 3;
        const py = gy * step + 3;
        const pw = step - 6;
        const ph = step - 6;

        // Individual polished tile tone
        const baseShade = 36 + Math.floor(Math.random() * 12);
        ctx.fillStyle = `rgb(${baseShade}, ${baseShade + 3}, ${baseShade + 8})`;
        ctx.fillRect(px, py, pw, ph);

        // Tile edge glossy beveled highlights
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 1, py + 1, pw - 2, ph - 2);

        // Wet puddles & glossy sheen reflecting crimson light
        const sheenGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
        sheenGrad.addColorStop(0, 'rgba(255, 30, 65, 0.08)');
        sheenGrad.addColorStop(0.4, 'rgba(255, 45, 80, 0.38)'); // Crimson mirror reflection
        sheenGrad.addColorStop(0.65, 'rgba(255, 80, 115, 0.45)'); // Hot reflection spot
        sheenGrad.addColorStop(1, 'rgba(255, 30, 65, 0.09)');
        ctx.fillStyle = sheenGrad;
        ctx.fillRect(px + 4, py + 4, pw - 8, ph - 8);

        // Specular water gleam lines
        ctx.strokeStyle = 'rgba(255, 150, 180, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px + 10, py + ph * 0.45);
        ctx.lineTo(px + pw - 10, py + ph * 0.45);
        ctx.stroke();
      }
    }

    // Tile mortar groove lines
    ctx.strokeStyle = '#0f1118';
    ctx.lineWidth = 5;
    for (let i = 1; i < grid; i++) {
      ctx.beginPath();
      ctx.moveTo(i * step, 0); ctx.lineTo(i * step, 512);
      ctx.moveTo(0, i * step); ctx.lineTo(512, i * step);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // MAZE B: Crimson Infinity Mirror Portal Texture (Nested Receding Portals)
  createCrimsonInfinityMirrorTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep void at the end of infinite corridor
    ctx.fillStyle = '#0c0004';
    ctx.fillRect(0, 0, 256, 512);

    // Multiple nested receding doorway frames
    const layers = 8;
    for (let l = 0; l < layers; l++) {
      const marginX = l * 14;
      const marginY = l * 28;
      const w = 256 - marginX * 2;
      const h = 512 - marginY * 2;

      if (w <= 0 || h <= 0) break;

      const alpha = 1.0 - (l / layers) * 0.65;
      const redVal = Math.floor(255 - l * 22);

      // Crimson neon door frame edge
      ctx.shadowColor = '#ff123e';
      ctx.shadowBlur = 12 - l;
      ctx.strokeStyle = `rgba(${redVal}, 25, 60, ${alpha})`;
      ctx.lineWidth = Math.max(1.5, 4 - l * 0.4);
      ctx.strokeRect(marginX, marginY, w, h);

      // Inner flame aura
      ctx.fillStyle = `rgba(${redVal}, 15, 50, ${0.12 - l * 0.012})`;
      ctx.fillRect(marginX + 2, marginY + 2, w - 4, h - 4);
    }

    // Center infinite vanishing point star / occult glyph
    ctx.shadowColor = '#ff2b56';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(128, 256, 8, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  },

  // Grand temple floor tile with gold inlays
  createFloorTileTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep obsidian-slate base
    ctx.fillStyle = '#111420';
    ctx.fillRect(0, 0, 512, 512);

    // Inner tile border
    ctx.strokeStyle = 'rgba(197, 164, 106, 0.35)'; // Antique gold
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, 472, 472);

    // Fine gold filigree lines
    ctx.strokeStyle = 'rgba(197, 164, 106, 0.2)';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, 440, 440);

    // Center sacred geometric diamond
    ctx.beginPath();
    ctx.moveTo(256, 40);
    ctx.lineTo(472, 256);
    ctx.lineTo(256, 472);
    ctx.lineTo(40, 256);
    ctx.closePath();
    ctx.strokeStyle = 'rgba(197, 164, 106, 0.4)';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Center circular seal
    ctx.beginPath();
    ctx.arc(256, 256, 80, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(86, 233, 255, 0.45)'; // Cyan magical accent
    ctx.lineWidth = 3;
    ctx.stroke();

    // Corner decorative corner brackets
    const corners = [[40, 40], [472, 40], [472, 472], [40, 472]];
    corners.forEach(([cx, cy]) => {
      ctx.fillStyle = 'rgba(197, 164, 106, 0.45)';
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
    });

    // Fine marble noise texture
    for (let i = 0; i < 400; i++) {
      const rx = Math.random() * 512;
      const ry = Math.random() * 512;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.fillRect(rx, ry, 2, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // Magical Rune Emblem (Cyan, Purple, or Gold)
  createRuneTexture: function(colorType = 'cyan') {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 256, 256);

    let mainColor = '#56E9FF';
    let glowColor = 'rgba(86, 233, 255, 0.5)';
    if (colorType === 'purple') {
      mainColor = '#8A42E8';
      glowColor = 'rgba(138, 66, 232, 0.55)';
    } else if (colorType === 'gold') {
      mainColor = '#C5A46A';
      glowColor = 'rgba(197, 164, 106, 0.55)';
    } else if (colorType === 'crimson') {
      mainColor = '#FF3366';
      glowColor = 'rgba(255, 51, 102, 0.5)';
    }

    // Outer glow ring
    ctx.shadowColor = mainColor;
    ctx.shadowBlur = 15;
    ctx.strokeStyle = mainColor;
    ctx.lineWidth = 5;

    ctx.beginPath();
    ctx.arc(128, 128, 100, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(128, 128, 85, 0, Math.PI * 2);
    ctx.stroke();

    // Ancient occult runic geometry (Astrokalp astral motif)
    ctx.beginPath();
    // 6-pointed star / astral compass
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const rOuter = 82;
      const rInner = 38;
      const x1 = 128 + Math.cos(angle) * rOuter;
      const y1 = 128 + Math.sin(angle) * rOuter;
      const x2 = 128 + Math.cos(angle + Math.PI / 6) * rInner;
      const y2 = 128 + Math.sin(angle + Math.PI / 6) * rInner;
      if (i === 0) ctx.moveTo(x1, y1);
      else ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
    }
    ctx.closePath();
    ctx.fillStyle = glowColor;
    ctx.fill();
    ctx.stroke();

    // Center eye / core orb
    ctx.beginPath();
    ctx.arc(128, 128, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  },

  // Ornate Gold Inlay / Mirror Frame Texture
  createGoldTrimTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, '#C5A46A');
    grad.addColorStop(0.35, '#8F7036');
    grad.addColorStop(0.5, '#E5C48A');
    grad.addColorStop(0.7, '#A5844A');
    grad.addColorStop(1, '#5E4820');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 6, 244, 244);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  },

  // Mountain Sky Dome Texture (Moonlit night with luminous full moon, clouds, and mountains)
  createSkyDomeTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep moonlit midnight sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 512);
    skyGrad.addColorStop(0, '#030814');
    skyGrad.addColorStop(0.35, '#07152d');
    skyGrad.addColorStop(0.65, '#122648'); // Moonlit deep cobalt
    skyGrad.addColorStop(0.9, '#1a3356');
    skyGrad.addColorStop(1.0, '#0d1829');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Distant mountain & ruined tower silhouettes
    ctx.fillStyle = '#060d18';
    ctx.beginPath();
    ctx.moveTo(0, 512);
    ctx.lineTo(0, 360);
    for (let x = 0; x <= 1024; x += 32) {
      const peak = 340 + Math.sin(x * 0.02) * 45 + Math.cos(x * 0.05) * 25;
      ctx.lineTo(x, peak);
    }
    ctx.lineTo(1024, 512);
    ctx.closePath();
    ctx.fill();

    // Distant ruined towers silhouette
    const towers = [180, 360, 640, 890];
    towers.forEach(tx => {
      ctx.fillRect(tx - 12, 310, 24, 60);
      ctx.fillRect(tx - 16, 300, 32, 10);
    });

    // Luminous Full Moon (center-right sky, high up)
    const moonX = 512;
    const moonY = 120;
    const moonR = 42;

    // Outer moon corona / ethereal glow
    const moonHalo = ctx.createRadialGradient(moonX, moonY, moonR * 0.8, moonX, moonY, moonR * 4.5);
    moonHalo.addColorStop(0, 'rgba(215, 242, 255, 0.85)');
    moonHalo.addColorStop(0.3, 'rgba(125, 195, 235, 0.45)');
    moonHalo.addColorStop(0.65, 'rgba(70, 140, 190, 0.18)');
    moonHalo.addColorStop(1, 'transparent');
    ctx.fillStyle = moonHalo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Solid Moon Disk
    const moonDisc = ctx.createRadialGradient(moonX - 8, moonY - 8, 2, moonX, moonY, moonR);
    moonDisc.addColorStop(0, '#ffffff');
    moonDisc.addColorStop(0.75, '#ebf6fc');
    moonDisc.addColorStop(1, '#c8e2f0');
    ctx.fillStyle = moonDisc;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();

    // Lunar Maria / Craters
    const craters = [
      [-10, -8, 11], [8, -14, 9], [14, 6, 12],
      [-14, 12, 10], [0, 8, 14], [-6, -2, 7]
    ];
    ctx.fillStyle = 'rgba(155, 185, 205, 0.35)';
    craters.forEach(([cx, cy, cr]) => {
      ctx.beginPath();
      ctx.arc(moonX + cx, moonY + cy, cr, 0, Math.PI * 2);
      ctx.fill();
    });

    // Moonlit silver-lit clouds drifting across sky
    for (let i = 0; i < 28; i++) {
      const cx = (i * 38 + (i % 3) * 60) % 1024;
      const cy = 60 + (i % 7) * 26;
      const cw = 90 + (i % 5) * 35;
      const ch = 24 + (i % 4) * 12;

      const cloudGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, cw * 0.7);
      cloudGrad.addColorStop(0, 'rgba(175, 215, 240, 0.28)');
      cloudGrad.addColorStop(0.5, 'rgba(110, 160, 200, 0.14)');
      cloudGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = cloudGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, cw, ch, (i % 2 === 0 ? 0.05 : -0.05), 0, Math.PI * 2);
      ctx.fill();
    }

    // Stars
    for (let s = 0; s < 300; s++) {
      const sx = Math.random() * 1024;
      const sy = Math.random() * 320;
      // Don't draw stars directly over the moon disc
      const dx = sx - moonX;
      const dy = sy - moonY;
      if (dx * dx + dy * dy < moonR * moonR * 1.5) continue;

      const brightness = Math.random();
      ctx.fillStyle = `rgba(220, 240, 255, ${brightness * 0.85})`;
      ctx.fillRect(sx, sy, brightness > 0.85 ? 2 : 1, brightness > 0.85 ? 2 : 1);
    }

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  },

  // MAZE C: Massive Mechanical Interlocking Stone & Metallic Cube Texture with Glowing Amber Runes
  createMechanicalCubeTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Weathered dark metallic-stone base (matching reference art)
    ctx.fillStyle = '#2f323a';
    ctx.fillRect(0, 0, 512, 512);

    // Heavy stone block border bevel
    const bevelGrad = ctx.createLinearGradient(0, 0, 512, 512);
    bevelGrad.addColorStop(0, '#585e6d');
    bevelGrad.addColorStop(0.5, '#3b404d');
    bevelGrad.addColorStop(1, '#242730');
    ctx.fillStyle = bevelGrad;
    ctx.fillRect(12, 12, 488, 488);

    // Deep recessed panel
    ctx.fillStyle = '#22252c';
    ctx.fillRect(36, 36, 440, 440);

    // Stepped concentric geometric relief frames
    const steps = [
      { inset: 56, color: '#3f4452', stroke: '#15171d', width: 4 },
      { inset: 88, color: '#2c3039', stroke: '#111317', width: 3 },
      { inset: 120, color: '#383d49', stroke: '#14161c', width: 3 }
    ];

    steps.forEach(s => {
      ctx.fillStyle = s.color;
      ctx.fillRect(s.inset, s.inset, 512 - s.inset * 2, 512 - s.inset * 2);
      ctx.strokeStyle = s.stroke;
      ctx.lineWidth = s.width;
      ctx.strokeRect(s.inset, s.inset, 512 - s.inset * 2, 512 - s.inset * 2);
    });

    // Metallic corner reinforcement plates & rivets
    const corners = [
      [36, 36], [476, 36], [476, 476], [36, 476]
    ];
    corners.forEach(([cx, cy]) => {
      ctx.fillStyle = '#5c6375';
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#181b22';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Metallic rivet
      ctx.fillStyle = '#b8c0d4';
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    // Diamond stepped relief frame
    ctx.beginPath();
    ctx.moveTo(256, 140);
    ctx.lineTo(372, 256);
    ctx.lineTo(256, 372);
    ctx.lineTo(140, 256);
    ctx.closePath();
    ctx.fillStyle = '#20232a';
    ctx.fill();
    ctx.strokeStyle = '#505666';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Central Glowing Amber/Gold Runic Aperture (matching the glowing orange diamonds in reference art)
    const glowGrad = ctx.createRadialGradient(256, 256, 10, 256, 256, 95);
    glowGrad.addColorStop(0, 'rgba(255, 240, 180, 0.95)'); // White-hot core
    glowGrad.addColorStop(0.3, 'rgba(255, 165, 30, 0.85)'); // Rich golden-amber
    glowGrad.addColorStop(0.7, 'rgba(255, 95, 15, 0.45)');  // Deep warm orange glow
    glowGrad.addColorStop(1, 'transparent');

    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(256, 256, 95, 0, Math.PI * 2);
    ctx.fill();

    // Glowing Runic Sigil & Circuit Geometry
    ctx.shadowColor = '#ff8800';
    ctx.shadowBlur = 18;
    ctx.strokeStyle = '#ffb030';
    ctx.lineWidth = 4;

    ctx.beginPath();
    // Inner diamond stave
    ctx.moveTo(256, 185); ctx.lineTo(327, 256); ctx.lineTo(256, 327); ctx.lineTo(185, 256);
    ctx.closePath();
    ctx.stroke();

    // Cross staves and arcane central sigil
    ctx.beginPath();
    ctx.moveTo(256, 195); ctx.lineTo(256, 317);
    ctx.moveTo(195, 256); ctx.lineTo(317, 256);
    ctx.moveTo(230, 230); ctx.lineTo(282, 282);
    ctx.moveTo(282, 230); ctx.lineTo(230, 282);
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Center brilliant core diamond
    ctx.fillStyle = '#fff7e0';
    ctx.beginPath();
    ctx.moveTo(256, 240); ctx.lineTo(272, 256); ctx.lineTo(256, 272); ctx.lineTo(240, 256);
    ctx.closePath();
    ctx.fill();

    // Stone micro-abrasion & mechanical conduits
    for (let c = 0; c < 8; c++) {
      const cy = 60 + c * 52;
      ctx.fillStyle = 'rgba(10, 12, 16, 0.55)';
      ctx.fillRect(40, cy, 14, 4);
      ctx.fillRect(458, cy, 14, 4);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // MAZE C: Suspended Walkway Metal Grating Catwalk Texture
  createCatwalkGratingTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Dark abyss / void gaps beneath metal grating
    ctx.fillStyle = '#0e1218';
    ctx.fillRect(0, 0, 256, 256);

    // Heavy side steel girder beams
    ctx.fillStyle = '#3a404c';
    ctx.fillRect(0, 0, 22, 256);
    ctx.fillRect(234, 0, 22, 256);

    // Girder bevel highlights
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, 0); ctx.lineTo(22, 256);
    ctx.moveTo(234, 0); ctx.lineTo(234, 256);
    ctx.stroke();

    // Girder rivets
    for (let r = 14; r < 256; r += 28) {
      ctx.fillStyle = '#8a94a6';
      ctx.beginPath();
      ctx.arc(11, r, 3.5, 0, Math.PI * 2);
      ctx.arc(245, r, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Parallel non-slip steel tread slats (grating)
    const slats = 24;
    const slatH = 256 / slats;
    for (let i = 0; i < slats; i++) {
      const y = i * slatH;

      // Metal slat bar
      ctx.fillStyle = (i % 2 === 0) ? '#4a5160' : '#3f4553';
      ctx.fillRect(24, y + 2, 208, slatH - 4);

      // Top edge highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(24, y + 2.5);
      ctx.lineTo(232, y + 2.5);
      ctx.stroke();

      // Slatted shadow beneath bar
      ctx.fillStyle = '#06080b';
      ctx.fillRect(24, y + slatH - 2, 208, 2);
    }

    // Center support spine
    ctx.fillStyle = '#2d323c';
    ctx.fillRect(124, 0, 8, 256);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // MAZE C: Golden Swirling Vortex Portal Texture (matching reference art portal)
  createMechanicalPortalTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Deep warm golden-amber void
    ctx.fillStyle = '#1c1004';
    ctx.fillRect(0, 0, 256, 512);

    const cx = 128, cy = 256;

    // Radiant outer amber halo
    const outerHalo = ctx.createRadialGradient(cx, cy, 30, cx, cy, 140);
    outerHalo.addColorStop(0, 'rgba(255, 210, 80, 0.95)');
    outerHalo.addColorStop(0.4, 'rgba(255, 140, 20, 0.7)');
    outerHalo.addColorStop(0.8, 'rgba(180, 70, 5, 0.35)');
    outerHalo.addColorStop(1, 'transparent');
    ctx.fillStyle = outerHalo;
    ctx.fillRect(0, 0, 256, 512);

    // Golden spiral vortex rays
    const arms = 12;
    for (let a = 0; a < arms; a++) {
      const baseAngle = (a / arms) * Math.PI * 2;
      ctx.strokeStyle = (a % 2 === 0) ? 'rgba(255, 220, 110, 0.75)' : 'rgba(255, 150, 30, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let r = 8; r < 125; r += 4) {
        const theta = baseAngle + (r * 0.045);
        const px = cx + Math.cos(theta) * r;
        const py = cy + Math.sin(theta) * (r * 1.5);
        if (r === 8) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // Sacred geometric script / concentric runes along edge of portal
    ctx.strokeStyle = 'rgba(255, 240, 180, 0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 95, 150, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, cy, 70, 110, 0, 0, Math.PI * 2);
    ctx.stroke();

    // White-hot swirling singularity center
    const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 35);
    coreGrad.addColorStop(0, '#ffffff');
    coreGrad.addColorStop(0.5, '#fff2c0');
    coreGrad.addColorStop(0.9, '#ffa215');
    coreGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 35, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  },

  // ==========================================
  // MAZE D: GRAND GOLDEN SANCTUM & COLONNADE TEXTURES
  // ==========================================

  // MAZE D: Ancient Golden Sandstone Pillar with Deeply Carved Glowing Cyan Runes
  createSandstoneRunicPillarTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Rich warm golden-honey sandstone base (matching reference art)
    const baseGrad = ctx.createLinearGradient(0, 0, 512, 0);
    baseGrad.addColorStop(0, '#66451a');
    baseGrad.addColorStop(0.15, '#855b23');
    baseGrad.addColorStop(0.5, '#9a6b2b');
    baseGrad.addColorStop(0.85, '#855b23');
    baseGrad.addColorStop(1, '#5e3e15');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 512, 1024);

    // Sandstone block courses (horizontal joint seams)
    const joints = [128, 256, 384, 512, 640, 768, 896];
    joints.forEach(jy => {
      // Mortar groove shadow & top highlight
      ctx.fillStyle = 'rgba(40, 24, 6, 0.75)';
      ctx.fillRect(0, jy - 3, 512, 6);
      ctx.fillStyle = 'rgba(255, 230, 170, 0.22)';
      ctx.fillRect(0, jy + 3, 512, 2);
    });

    // Vertical column fluting / convex fluted bands
    const flutes = 16;
    const fluteW = 512 / flutes;
    for (let f = 0; f < flutes; f++) {
      const fx = f * fluteW;
      const fluteGrad = ctx.createLinearGradient(fx, 0, fx + fluteW, 0);
      fluteGrad.addColorStop(0, 'rgba(50, 30, 8, 0.35)');
      fluteGrad.addColorStop(0.5, 'rgba(255, 240, 190, 0.14)');
      fluteGrad.addColorStop(1, 'rgba(50, 30, 8, 0.40)');
      ctx.fillStyle = fluteGrad;
      ctx.fillRect(fx, 0, fluteW, 1024);

      // Fluting groove line
      ctx.strokeStyle = 'rgba(45, 28, 8, 0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fx, 0);
      ctx.lineTo(fx, 1024);
      ctx.stroke();
    }

    // Weathered stone micro-grain and flecks
    for (let i = 0; i < 900; i++) {
      const gx = Math.random() * 512;
      const gy = Math.random() * 1024;
      const s = 1 + Math.random() * 3;
      ctx.fillStyle = Math.random() > 0.45 ? 'rgba(40, 22, 6, 0.25)' : 'rgba(255, 240, 200, 0.15)';
      ctx.fillRect(gx, gy, s, s);
    }

    // Deep stone cracks
    ctx.strokeStyle = 'rgba(50, 28, 8, 0.52)';
    ctx.lineWidth = 1.8;
    const cracks = [
      [[60, 180], [75, 220], [70, 250]],
      [[420, 410], [405, 450], [415, 490]],
      [[150, 670], [165, 710], [160, 740]],
      [[380, 820], [395, 860], [385, 890]]
    ];
    cracks.forEach(pts => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let p = 1; p < pts.length; p++) ctx.lineTo(pts[p][0], pts[p][1]);
      ctx.stroke();
    });

    // ⭐ GLOWING CYAN RUNIC INSCRIPTIONS (Vertical Column on pillar faces)
    const runeRows = 16;
    const runeSpacing = 1024 / runeRows;
    const colCenters = [128, 256, 384];

    colCenters.forEach(cx => {
      for (let r = 0; r < runeRows; r++) {
        const cy = r * runeSpacing + runeSpacing * 0.5;

        // Ambient cyan radial glow on sandstone behind rune
        const rGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 32);
        rGlow.addColorStop(0, 'rgba(0, 240, 255, 0.7)');
        rGlow.addColorStop(0.5, 'rgba(0, 180, 230, 0.35)');
        rGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = rGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 32, 0, Math.PI * 2);
        ctx.fill();

        // Carved rune trench shadow
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 16;
        ctx.strokeStyle = '#6bf7ff';
        ctx.lineWidth = 4.0;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        const glyphType = (r + (cx > 200 ? 3 : 1)) % 7;
        const s = 18; // Glyph half-size

        if (glyphType === 0) {
          ctx.moveTo(cx, cy - s); ctx.lineTo(cx, cy + s);
          ctx.moveTo(cx - s, cy); ctx.lineTo(cx + s, cy);
          ctx.moveTo(cx - s * 0.7, cy - s * 0.7); ctx.lineTo(cx + s * 0.7, cy + s * 0.7);
          ctx.moveTo(cx + s * 0.7, cy - s * 0.7); ctx.lineTo(cx - s * 0.7, cy + s * 0.7);
        } else if (glyphType === 1) {
          ctx.ellipse(cx, cy, s * 0.9, s * 0.5, 0, 0, Math.PI * 2);
          ctx.moveTo(cx, cy - s * 0.4); ctx.lineTo(cx, cy + s * 0.4);
        } else if (glyphType === 2) {
          ctx.moveTo(cx - s * 0.7, cy - s * 0.6); ctx.lineTo(cx, cy - s); ctx.lineTo(cx + s * 0.7, cy - s * 0.6);
          ctx.moveTo(cx, cy - s); ctx.lineTo(cx, cy + s);
          ctx.moveTo(cx - s * 0.5, cy + s * 0.4); ctx.lineTo(cx + s * 0.5, cy + s * 0.4);
        } else if (glyphType === 3) {
          ctx.moveTo(cx, cy - s); ctx.lineTo(cx + s * 0.6, cy); ctx.lineTo(cx, cy + s);
          ctx.lineTo(cx - s * 0.6, cy); ctx.closePath();
          ctx.moveTo(cx - s * 0.4, cy); ctx.lineTo(cx + s * 0.4, cy);
        } else if (glyphType === 4) {
          ctx.arc(cx, cy, s * 0.75, -Math.PI * 0.6, Math.PI * 0.6);
          ctx.moveTo(cx - s * 0.2, cy - s * 0.8); ctx.lineTo(cx + s * 0.8, cy);
          ctx.lineTo(cx - s * 0.2, cy + s * 0.8);
        } else if (glyphType === 5) {
          ctx.moveTo(cx - s * 0.6, cy - s); ctx.lineTo(cx + s * 0.6, cy - s * 0.3);
          ctx.lineTo(cx - s * 0.6, cy + s * 0.3); ctx.lineTo(cx + s * 0.6, cy + s);
          ctx.moveTo(cx, cy - s * 0.7); ctx.lineTo(cx, cy + s * 0.7);
        } else {
          ctx.moveTo(cx, cy - s); ctx.lineTo(cx, cy + s);
          ctx.moveTo(cx - s * 0.7, cy - s * 0.4); ctx.lineTo(cx - s * 0.7, cy + s * 0.2); ctx.lineTo(cx, cy + s * 0.2);
          ctx.moveTo(cx + s * 0.7, cy - s * 0.4); ctx.lineTo(cx + s * 0.7, cy + s * 0.2); ctx.lineTo(cx, cy + s * 0.2);
        }
        ctx.stroke();

        // White-hot core highlight in rune center
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 3.0, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // MAZE D: Sandstone Beam Walkway Floor Slab with Ornate Gilded Border & Glowing Cyan Glyphs
  createSandstoneBeamFloorTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base rich warm golden-ochre sandstone slab edge
    const slabGrad = ctx.createLinearGradient(0, 0, 512, 512);
    slabGrad.addColorStop(0, '#7a5220');
    slabGrad.addColorStop(0.5, '#996c2c');
    slabGrad.addColorStop(1, '#664215');
    ctx.fillStyle = slabGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Weathered stone flecks & marbling
    for (let i = 0; i < 400; i++) {
      const sx = Math.random() * 512;
      const sy = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(40, 22, 6, 0.28)' : 'rgba(255, 240, 200, 0.16)';
      ctx.fillRect(sx, sy, 2 + Math.random() * 3, 2 + Math.random() * 3);
    }

    // Outer Mortar Groove
    ctx.strokeStyle = '#201303';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 506, 506);

    // ⭐ HEAVY ORNATE GILDED BRONZE/GOLD BORDER (As seen on floor slabs in reference art)
    const goldGrad = ctx.createLinearGradient(0, 0, 512, 512);
    goldGrad.addColorStop(0, '#ffe596');
    goldGrad.addColorStop(0.25, '#c59a42');
    goldGrad.addColorStop(0.5, '#ffdc80');
    goldGrad.addColorStop(0.75, '#9e7320');
    goldGrad.addColorStop(1, '#ffd670');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(16, 16, 480, 480);

    // ⭐ INNER RECESSED DARK LAPIS-SLATE FIELD (deep mystic blue-grey backing the cyan runes in reference art)
    const innerSlabGrad = ctx.createLinearGradient(32, 32, 480, 480);
    innerSlabGrad.addColorStop(0, '#0c1b28');
    innerSlabGrad.addColorStop(0.45, '#122c42');
    innerSlabGrad.addColorStop(1, '#091520');
    ctx.fillStyle = innerSlabGrad;
    ctx.fillRect(36, 36, 440, 440);

    // Fine gold filigree inner frame
    ctx.strokeStyle = '#b88c30';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, 440, 440);
    ctx.strokeRect(52, 52, 408, 408);

    // Corner ornate brass rosettes
    const corners = [[36, 36], [476, 36], [476, 476], [36, 476]];
    corners.forEach(([cx, cy]) => {
      ctx.fillStyle = '#ffda7a';
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#855e15';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#4a320a';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // ⭐ GLOWING CYAN INLAID ASTRAL DIAGRAM & SACRED GLYPHS IN FLOOR
    // Matching the glowing turquoise inlay on the walkway slabs in the reference art!
    const cx = 256, cy = 256;

    // Ambient cyan floor reflection/glow
    const floorGlow = ctx.createRadialGradient(cx, cy, 20, cx, cy, 180);
    floorGlow.addColorStop(0, 'rgba(0, 240, 255, 0.45)');
    floorGlow.addColorStop(0.4, 'rgba(0, 200, 230, 0.25)');
    floorGlow.addColorStop(0.8, 'rgba(0, 160, 210, 0.08)');
    floorGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = floorGlow;
    ctx.fillRect(52, 52, 408, 408);

    // Glowing cyan runic staves
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 16;
    ctx.strokeStyle = '#4af3ff';
    ctx.lineWidth = 3.5;

    // Outer concentric celestial circles
    ctx.beginPath();
    ctx.arc(cx, cy, 145, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 125, 0, Math.PI * 2);
    ctx.stroke();

    // Sacred Inlaid Cross-Arrows & Diagonal Diamond Staves
    ctx.lineWidth = 3;
    ctx.beginPath();
    // Diamond
    ctx.moveTo(cx, cy - 120); ctx.lineTo(cx + 120, cy); ctx.lineTo(cx, cy + 120); ctx.lineTo(cx - 120, cy);
    ctx.closePath();
    ctx.stroke();

    // Diagonal staves with ornamental arrowheads
    const r1 = 155;
    ctx.beginPath();
    ctx.moveTo(cx - r1 * 0.7, cy - r1 * 0.7); ctx.lineTo(cx + r1 * 0.7, cy + r1 * 0.7);
    ctx.moveTo(cx + r1 * 0.7, cy - r1 * 0.7); ctx.lineTo(cx - r1 * 0.7, cy + r1 * 0.7);
    ctx.stroke();

    // 4 cardinal runic glyph loops
    [
      [cx, cy - 85], [cx + 85, cy], [cx, cy + 85], [cx - 85, cy]
    ].forEach(([gx, gy], idx) => {
      ctx.beginPath();
      ctx.arc(gx, gy, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gx - 10, gy); ctx.lineTo(gx + 10, gy);
      ctx.moveTo(gx, gy - 10); ctx.lineTo(gx, gy + 10);
      ctx.stroke();
    });

    // Center radiant sun / astral seal
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 240, 255, 0.3)';
    ctx.fill();
    ctx.stroke();

    // 8 sunburst rays
    for (let a = 0; a < 8; a++) {
      const ang = (a * Math.PI) / 4;
      const x1 = cx + Math.cos(ang) * 22;
      const y1 = cy + Math.sin(ang) * 22;
      const x2 = cx + Math.cos(ang) * 38;
      const y2 = cy + Math.sin(ang) * 38;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // White-hot center orb
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // MAZE D: Baroque Gilded Standing Mirror with Infinite Azure Reflections
  createBaroqueGildedMirrorTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 768;
    const ctx = canvas.getContext('2d');

    // Deep Infinite Azure Space / Hallway reflection
    const mirrorGrad = ctx.createLinearGradient(256, 0, 256, 768);
    mirrorGrad.addColorStop(0, '#031422');
    mirrorGrad.addColorStop(0.35, '#072e48');
    mirrorGrad.addColorStop(0.65, '#0d4c72');
    mirrorGrad.addColorStop(0.9, '#156b9c');
    mirrorGrad.addColorStop(1, '#051828');
    ctx.fillStyle = mirrorGrad;
    ctx.fillRect(0, 0, 512, 768);

    // Deep distant colonnade silhouettes inside mirror (infinite hall illusion)
    for (let depth = 3; depth >= 1; depth--) {
      const scale = depth / 3;
      const w = 512 * scale;
      const h = 768 * scale;
      const ox = (512 - w) * 0.5;
      const oy = (768 - h) * 0.5;

      ctx.strokeStyle = `rgba(0, 220, 255, ${0.15 + (3 - depth) * 0.15})`;
      ctx.lineWidth = 2 * scale;
      ctx.strokeRect(ox, oy, w, h);

      // Distant glowing cyan portal staves inside mirror
      ctx.beginPath();
      ctx.ellipse(256, 384, 40 * scale, 90 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Luminous ethereal cyan crystalline energy facets
    ctx.strokeStyle = 'rgba(100, 240, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(60, 100); ctx.lineTo(256, 280); ctx.lineTo(452, 120);
    ctx.moveTo(256, 280); ctx.lineTo(256, 620);
    ctx.moveTo(80, 650); ctx.lineTo(256, 490); ctx.lineTo(432, 630);
    ctx.stroke();

    // Diagonal crystalline glass specular sheen
    const glassSheen = ctx.createLinearGradient(0, 0, 512, 768);
    glassSheen.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    glassSheen.addColorStop(0.2, 'rgba(255, 255, 255, 0.12)');
    glassSheen.addColorStop(0.35, 'transparent');
    glassSheen.addColorStop(0.7, 'rgba(255, 255, 255, 0.08)');
    glassSheen.addColorStop(0.85, 'rgba(255, 255, 255, 0.25)');
    glassSheen.addColorStop(1, 'transparent');
    ctx.fillStyle = glassSheen;
    ctx.fillRect(30, 30, 452, 708);

    // Glowing cyan inner runic border along the glass edge
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 18;
    ctx.strokeStyle = '#42f5ff';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 440, 696);

    ctx.lineWidth = 1.5;
    ctx.strokeRect(48, 48, 416, 672);

    // Edge arcane glyphs along frame border
    for (let y = 70; y < 700; y += 45) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(42, y, 2.5, 0, Math.PI * 2);
      ctx.arc(470, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let x = 70; x < 450; x += 45) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, 42, 2.5, 0, Math.PI * 2);
      ctx.arc(x, 726, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Outer Antique Baroque Gilded Gold Frame
    ctx.shadowBlur = 0;
    const frameW = 28;
    const goldGrad = ctx.createLinearGradient(0, 0, 512, 768);
    goldGrad.addColorStop(0, '#ffe8a0');
    goldGrad.addColorStop(0.25, '#c99b42');
    goldGrad.addColorStop(0.5, '#ffd870');
    goldGrad.addColorStop(0.75, '#997018');
    goldGrad.addColorStop(1, '#ffe08a');
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = frameW;
    ctx.strokeRect(frameW * 0.5, frameW * 0.5, 512 - frameW, 768 - frameW);

    // Beveled frame highlights
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(frameW, frameW, 512 - frameW * 2, 768 - frameW * 2);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  },

  // MAZE D: Golden Sandstone Wall Texture with Carved Cyan Inscriptions
  createSandstoneWallTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base sandstone gradient
    ctx.fillStyle = '#d4a85c';
    ctx.fillRect(0, 0, 512, 512);

    // Ashlar block courses
    const rows = 4;
    const cols = 2;
    const blockH = 512 / rows;
    const blockW = 512 / cols;

    for (let r = 0; r < rows; r++) {
      const offsetX = (r % 2 === 0) ? 0 : blockW * 0.5;
      for (let c = -1; c <= cols; c++) {
        const x = c * blockW + offsetX;
        const y = r * blockH;

        // Block tone variation
        const toneGrad = ctx.createLinearGradient(x, y, x, y + blockH);
        toneGrad.addColorStop(0, '#e8c27a');
        toneGrad.addColorStop(0.6, '#deb468');
        toneGrad.addColorStop(1, '#c29240');
        ctx.fillStyle = toneGrad;
        ctx.fillRect(x + 2, y + 2, blockW - 4, blockH - 4);

        // Weathered cracks and flecks
        for (let i = 0; i < 25; i++) {
          const fx = x + 6 + Math.random() * (blockW - 12);
          const fy = y + 6 + Math.random() * (blockH - 12);
          ctx.fillStyle = Math.random() > 0.5 ? 'rgba(70, 45, 15, 0.18)' : 'rgba(255, 245, 215, 0.22)';
          ctx.fillRect(fx, fy, 2 + Math.random() * 2, 2 + Math.random() * 2);
        }

        // Mortar joint groove
        ctx.strokeStyle = '#4a3210';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 1, y + 1, blockW - 2, blockH - 2);

        // Glowing cyan rune frieze on alternating blocks
        if ((r + c) % 2 === 0) {
          const rx = x + blockW * 0.5;
          const ry = y + blockH * 0.5;

          ctx.shadowColor = '#00f0ff';
          ctx.shadowBlur = 10;
          ctx.strokeStyle = '#52f4ff';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(rx, ry, 16, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(rx - 10, ry); ctx.lineTo(rx + 10, ry);
          ctx.moveTo(rx, ry - 10); ctx.lineTo(rx, ry + 10);
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  },

  // Standard Authentic High-Clarity Mirror Glass Texture (Used uniformly for ALL normal mirrors)
  createNormalMirrorGlassTexture: function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 768;
    const ctx = canvas.getContext('2d');

    // Deep silvered polished glass gradient (silver-chrome to deep steel reflection)
    const glassGrad = ctx.createLinearGradient(0, 0, 512, 768);
    glassGrad.addColorStop(0, '#1c2633');
    glassGrad.addColorStop(0.25, '#28384a');
    glassGrad.addColorStop(0.5, '#3e566f');
    glassGrad.addColorStop(0.75, '#253545');
    glassGrad.addColorStop(1, '#16202b');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(0, 0, 512, 768);

    // Natural diagonal glass light reflection sheen
    const sheen = ctx.createLinearGradient(0, 0, 512, 768);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.40)');
    sheen.addColorStop(0.18, 'rgba(255, 255, 255, 0.12)');
    sheen.addColorStop(0.32, 'rgba(255, 255, 255, 0.0)');
    sheen.addColorStop(0.68, 'rgba(255, 255, 255, 0.04)');
    sheen.addColorStop(0.82, 'rgba(255, 255, 255, 0.25)');
    sheen.addColorStop(0.92, 'rgba(255, 255, 255, 0.35)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(16, 16, 480, 736);

    // Mirror beveled inner glass border highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, 488, 744);

    ctx.strokeStyle = 'rgba(180, 215, 245, 0.3)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, 476, 732);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }
};

window.TextureGenerator = TextureGenerator;
