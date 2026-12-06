/**
 * ProgressionManager: Implements the Five-Platform & 15-Ring Progression System.
 * - Exactly 5 required progression platforms in sequence.
 * - Exactly 3 required rings per platform (15 rings total).
 * - Rings must be traversed in legitimate sequence for that platform.
 * - Platforms activate ONLY after their 3 rings are traversed (not merely by landing).
 * - Final portal activates ONLY after all 5 platforms are activated.
 * - Victory triggers ONLY when entering the activated portal.
 */
class ProgressionManager {
  constructor(game) {
    this.game = game;
    this.platforms = [];
    this.activePlatformIndex = 0; // 0 to 4 (Platform 1 to 5)
    this.finalPortalActive = false;
    this.portalCenter = new THREE.Vector3(0, 58.0, 410);
    this.portalRadius = 6.5;
    this.isGameWon = false;
    this.totalRingsTraversed = 0;
  }

  setupProgression(platformsList, portalCoreMesh, portalPosition) {
    this.platforms = platformsList;
    this.portalCoreMesh = portalCoreMesh;
    if (portalPosition) {
      this.portalCenter.copy(portalPosition);
      // Portal vertical center is slightly above altar
      this.portalCenter.y = portalPosition.y + 7.5;
    }

    this.activePlatformIndex = 0;
    this.finalPortalActive = false;
    this.isGameWon = false;
    this.totalRingsTraversed = 0;

    // Initialize all platforms to inactive state
    this.platforms.forEach((p, idx) => {
      p.id = idx + 1;
      p.completedRings = 0;
      p.isActivated = false;
      p.rings.forEach((ring, rIdx) => {
        ring.platformId = p.id;
        ring.ringIndexInPlatform = rIdx;
        ring.reset();
      });
      p.setVisualActive(false);
    });

    this.updateRingHighlights();
  }

  updateRingHighlights() {
    // Only rings for the active platform are lit/interactive
    const activePlatform = this.platforms[this.activePlatformIndex];
    this.platforms.forEach((p, pIdx) => {
      p.rings.forEach((ring, rIdx) => {
        if (p.isActivated || ring.isTriggered) {
          // Already triggered ring stays emerald
          ring.setEmeraldState();
        } else if (pIdx === this.activePlatformIndex && rIdx === p.completedRings) {
          // Current target ring: bright glowing active beacon
          ring.setTargetHighlight(true);
        } else {
          // Future ring or waiting: soft neutral
          ring.setTargetHighlight(false);
        }
      });
    });
  }

  update(delta, prevPlayerPos, currentPlayerPos) {
    if (this.isGameWon) return;

    // 1. If final portal is active, check entry into the portal
    if (this.finalPortalActive) {
      const distToPortal = currentPlayerPos.distanceTo(this.portalCenter);
      if (distToPortal <= this.portalRadius) {
        this.triggerVictory();
        return;
      }
    }

    // 2. Check current platform ring traversal
    if (this.activePlatformIndex < this.platforms.length) {
      const currentPlatform = this.platforms[this.activePlatformIndex];
      const targetRingIndex = currentPlatform.completedRings;

      if (targetRingIndex < currentPlatform.rings.length) {
        const targetRing = currentPlatform.rings[targetRingIndex];

        if (targetRing.checkTraversal(prevPlayerPos, currentPlayerPos)) {
          // Ring traversed successfully
          this.totalRingsTraversed++;
          currentPlatform.completedRings++;
          this.game.ringsTraversed = this.totalRingsTraversed;

          // Traversal rewards: subtle aerodynamic lift refresh and stamina recovery to keep Rings 2 and 3 accessible
          if (this.game.player) {
            this.game.player.energy = Math.min(this.game.player.maxEnergy, this.game.player.energy + 25.0);
            if (this.game.player.velocity.y < 1.0) {
              this.game.player.velocity.y = 2.2;
            }
          }

          this.game.sounds?.playRingPass();
          this.game.ui.showAnnouncement(
            `Ring ${currentPlatform.completedRings}/3 Traversed (Platform ${currentPlatform.id})`
          );

          // Update HUD ring tracker
          this.game.ui.updateRingsTracker(
            currentPlatform.completedRings,
            3,
            currentPlatform.id,
            this.totalRingsTraversed
          );

          // Check if this platform's 3 rings are complete
          if (currentPlatform.completedRings >= 3) {
            this.activatePlatform(currentPlatform);
          } else {
            this.updateRingHighlights();
          }
        }
      }
    }
  }

  activatePlatform(platform) {
    if (platform.isActivated) return;
    platform.isActivated = true;
    platform.setVisualActive(true);

    this.game.sounds?.playCheckpoint();
    this.game.ui.showAnnouncement(`PLATFORM ${platform.id} ACTIVATED!`, 3500);

    // Complete the objective corresponding to this platform
    this.game.objectives?.completeObjective(`obj_platform_${platform.id}`);

    // Advance to next platform
    this.activePlatformIndex++;

    if (this.activePlatformIndex >= this.platforms.length) {
      // All 5 platforms are activated! Activate Final Portal!
      this.activateFinalPortal();
    } else {
      // Highlight next platform's first ring
      this.updateRingHighlights();
      const nextPlatform = this.platforms[this.activePlatformIndex];
      this.game.ui.updateRingsTracker(0, 3, nextPlatform.id, this.totalRingsTraversed);
    }

    this.game.saveProgress();
  }

  skipEntireChapter() {
    if (this.isGameWon || this.game.isGameOver || !this.game.hasStarted) return false;

    // 1. Mark all five progression platforms as completed
    this.platforms.forEach((p) => {
      p.completedRings = 3;
      p.isActivated = true;
      p.setVisualActive(true);
      p.rings.forEach(ring => {
        ring.isTriggered = true;
        ring.setEmeraldState();
      });
    });
    this.activePlatformIndex = this.platforms.length; // 5

    // 2. Mark all 15 required aerial ring crossings as completed
    this.totalRingsTraversed = 15;
    this.game.ringsTraversed = 15;

    // 3. Mark final portal active with radiant cyan attunement
    this.finalPortalActive = true;
    if (this.portalCoreMesh) {
      this.portalCoreMesh.material.color.setHex(0x00ffff);
      this.portalCoreMesh.material.emissive.setHex(0x00d2ff);
      this.portalCoreMesh.material.emissiveIntensity = 3.0;
    }

    // 4. Mark all chapter objectives as completed
    if (this.game.objectives) {
      this.game.objectives.objectives.forEach(obj => {
        obj.state = 'COMPLETED';
        if (obj.targetCount) {
          obj.currentCount = obj.targetCount;
        }
      });
      this.game.objectives.currentIndex = this.game.objectives.objectives.length - 1;
    }

    // 5. Update HUD ring tracker to 15 / 15
    this.game.ui?.updateRingsTracker(3, 3, 5, 15);

    // 6. Stop and clean up Skip timer
    this.game.ui?.stopStageTimer();

    // 7. Save consistent progression state
    this.game.saveProgress();
    if (typeof window.markGameSkipped === 'function') window.markGameSkipped('chp3-g2');

    // 8. Trigger existing victory flow and display Chapter Complete screen
    this.triggerVictory();
    return true;
  }

  skipCurrentStage() {
    return this.skipEntireChapter();
  }

  activateFinalPortal() {
    this.finalPortalActive = true;

    // Light up portal core with brilliant celestial cyan
    if (this.portalCoreMesh) {
      this.portalCoreMesh.material.color.setHex(0x00ffff);
      this.portalCoreMesh.material.emissive.setHex(0x00d2ff);
      this.portalCoreMesh.material.emissiveIntensity = 3.0;
    }

    this.game.sounds?.playCheckpoint();
    this.game.ui.showAnnouncement('VAYU ASTRA PORTAL ACTIVATED! ENTER THE PORTAL', 4500);
    this.game.objectives?.completeObjective('obj_activate_all_platforms');
    this.game.ui.updateQuestUI({
      title: '6. Enter the Vayu Astra Portal',
      desc: 'All 5 celestial platforms are active! Step into the radiant sun portal to complete your journey.'
    });
  }

  triggerVictory() {
    if (this.isGameWon) return;
    this.isGameWon = true;
    if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp3-g2');

    this.game.ui?.stopStageTimer();
    this.game.saveProgress();

    this.game.sounds?.playVictory();
    if (document.exitPointerLock) document.exitPointerLock();

    this.game.ui.showVictoryScreen(
      this.game.collectedShards,
      this.game.totalShards,
      this.totalRingsTraversed,
      this.platforms.filter(p => p.isActivated).length,
      this.game.lives
    );
  }

  reset() {
    this.game.ui?.stopStageTimer();
    this.activePlatformIndex = 0;
    this.finalPortalActive = false;
    this.isGameWon = false;
    this.totalRingsTraversed = 0;

    this.platforms.forEach((p, idx) => {
      p.id = idx + 1;
      p.completedRings = 0;
      p.isActivated = false;
      p.rings.forEach(ring => {
        ring.reset();
      });
      p.setVisualActive(false);
    });

    if (this.portalCoreMesh) {
      this.portalCoreMesh.material.color.setHex(0x00d2ff);
      this.portalCoreMesh.material.emissive.setHex(0x00d2ff);
      this.portalCoreMesh.material.emissiveIntensity = 1.0;
    }

    this.updateRingHighlights();
  }
}
