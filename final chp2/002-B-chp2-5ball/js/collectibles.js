/**
 * The Lost Astras — Collectible Astra Symbols & Interactive Objects
 * Glowing cyan runes, hovering animation, proximity triggers, and collection feedback.
 */
class AstraSymbol {
  constructor(id, name, x, y) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = y;
    this.width = 44;
    this.height = 44;
    this.collected = false;

    this.baseY = y;
    this.bobSpeed = 2.4;
    this.rotation = 0;
    this.rotationSpeed = 1.2;

    this.hoverRange = 12;
    this.interactRadius = 60;
    this.isWarning = false;
  }

  relocateTo(newX, newY) {
    if (this.collected) return;
    if (window.gameInstance && window.gameInstance.effects) {
      window.gameInstance.effects.spawnAstraCollectBurst(this.x, this.y);
    }
    this.x = newX;
    this.y = newY;
    this.baseY = newY;
    if (window.gameInstance && window.gameInstance.effects) {
      window.gameInstance.effects.spawnAstraCollectBurst(this.x, this.y);
    }
  }

  update(dt, player) {
    if (this.collected) return;

    const time = performance.now() * 0.001;
    this.y = this.baseY + Math.sin(time * this.bobSpeed + this.id * 1.5) * this.hoverRange;
    this.rotation += this.rotationSpeed * dt;

    // Check direct touch collision with player
    const playerBox = {
      x: player.x,
      y: player.y,
      w: player.width,
      h: player.height
    };
    const symbolBox = {
      x: this.x - this.width / 2,
      y: this.y - this.height / 2,
      w: this.width,
      h: this.height
    };

    if (this._intersects(playerBox, symbolBox)) {
      this.collect();
    }
  }

  isPlayerNear(player) {
    if (this.collected) return false;
    const dx = (player.x + player.width / 2) - this.x;
    const dy = (player.y + player.height / 2) - this.y;
    return Math.sqrt(dx * dx + dy * dy) < this.interactRadius;
  }

  collect() {
    if (this.collected) return;
    this.collected = true;

    if (window.gameInstance) {
      if (window.gameInstance.audio) {
        window.gameInstance.audio.playCollectAstra();
      }
      if (window.gameInstance.effects) {
        window.gameInstance.effects.spawnAstraCollectBurst(this.x, this.y);
      }
      if (window.gameInstance.ui) {
        window.gameInstance.ui.onAstraCollected(this);
      }
    }
  }

  _intersects(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  draw(ctx, symbolImage) {
    if (this.collected) return;

    ctx.save();
    ctx.translate(this.x, this.y);

    const time = performance.now() * 0.001;
    const pulseSpeed = this.isWarning ? 16 : 4;
    const pulseAmp = this.isWarning ? 0.22 : 0.08;
    const pulse = 1 + pulseAmp * Math.sin(time * pulseSpeed);

    // 1. Soft glowing outer aura (intensifies when preparing to relocate)
    const auraGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, this.isWarning ? 44 : 36);
    if (this.isWarning) {
      auraGrad.addColorStop(0, 'rgba(100, 255, 240, 0.75)');
      auraGrad.addColorStop(0.5, 'rgba(0, 240, 255, 0.4)');
      auraGrad.addColorStop(1, 'rgba(0, 180, 255, 0)');
    } else {
      auraGrad.addColorStop(0, 'rgba(0, 240, 255, 0.45)');
      auraGrad.addColorStop(0.6, 'rgba(0, 210, 255, 0.18)');
      auraGrad.addColorStop(1, 'rgba(0, 180, 255, 0)');
    }

    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, 0, (this.isWarning ? 44 : 36) * pulse, 0, Math.PI * 2);
    ctx.fill();

    // 2. Draw luminous cyan Astra rune (with screen blend mode so image black backdrop is transparent)
    ctx.save();
    ctx.rotate(this.rotation);
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 18;

    if (symbolImage && symbolImage.complete && symbolImage.naturalWidth > 0) {
      ctx.globalCompositeOperation = 'screen';
      ctx.drawImage(symbolImage, -24 * pulse, -24 * pulse, 48 * pulse, 48 * pulse);
    } else {
      // Procedural radiant glowing cyan rune
      ctx.strokeStyle = '#6ef6ff';
      ctx.lineWidth = 2.2;

      // Outer ring
      ctx.beginPath();
      ctx.arc(0, 0, 18 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      // Inner 8-pointed star
      ctx.fillStyle = 'rgba(180, 250, 255, 0.85)';
      ctx.beginPath();
      const points = 8;
      for (let i = 0; i < points * 2; i++) {
        const r = i % 2 === 0 ? 16 * pulse : 7 * pulse;
        const angle = (i * Math.PI) / points;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 3. Orbiting magical sparks
    for (let i = 0; i < 3; i++) {
      const orbitAngle = time * 2.5 + (i * Math.PI * 2) / 3;
      const ox = Math.cos(orbitAngle) * 26;
      const oy = Math.sin(orbitAngle) * 26;

      ctx.fillStyle = '#bdf9ff';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(ox, oy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

window.AstraSymbol = AstraSymbol;
