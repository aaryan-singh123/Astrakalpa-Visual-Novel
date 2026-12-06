import * as THREE from '../vendor/three.module.js';

/**
 * ElementalPuzzleManager: Manages the 3 Elemental Astra Poles in Stage 3:
 * 1. Dharti (Earth) Astra Pole — East Terrace (x: 18, z: -4)
 * 2. Agni (Fire) Astra Pole — West Terrace (x: -18, z: -4)
 * 3. Balance (Celestial) Astra Pole — North Dais (x: 0, z: 16)
 * 
 * Rules:
 * - Each pole activates independently in ANY order.
 * - Robust proximity detection and guaranteed 'F' key interaction.
 * - Accurate counter tracking: 0/3, 1/3, 2/3, 3/3 (no duplicate increments).
 * - Proper visual state changes (runic flare, light beacons, energy beams).
 * - Boss vulnerability / core exposure unlocks ONLY after all 3 poles are activated (3/3).
 */
export class ElementalPuzzleManager {
  constructor(worldBuilder, boss, soundManager, uiManager) {
    this.world = worldBuilder;
    this.boss = boss;
    this.audio = soundManager;
    this.ui = uiManager;

    this.earthResonantActive = false;
    this.fireSealActive = false;
    this.balanceSealActive = false;

    this.isCoreExposed = false;
    this.exposureTimer = 0;
    this.exposureDuration = 16.0;

    // Generous, responsive interaction radius (in meters) from pole center
    this.interactRadius = 5.8;

    // Astra mechanisms unlocked strictly in Stage 3
    this.isUnlocked = false;
  }

  /**
   * Return number of currently activated Astra poles (0, 1, 2, or 3)
   */
  getActiveCount() {
    let count = 0;
    if (this.earthResonantActive) count++;
    if (this.fireSealActive) count++;
    if (this.balanceSealActive) count++;
    return count;
  }

  getProximityTarget(playerPos) {
    if (!playerPos || !this.isUnlocked) return null;

    // 1. Check Dharti (Earth) Astra Pole (East Terrace)
    if (this.world.dhartiSeal) {
      const d = Math.hypot(playerPos.x - this.world.dhartiSeal.position.x, playerPos.z - this.world.dhartiSeal.position.z);
      if (d <= this.interactRadius) {
        if (!this.earthResonantActive) {
          return {
            type: 'EARTH',
            name: 'Dharti Astra Pole',
            text: 'PRESS F — ACTIVATE DHARTI ASTRA POLE',
            canInteract: true
          };
        } else {
          return {
            type: 'EARTH',
            name: 'Dharti Astra Pole',
            text: 'DHARTI ASTRA POLE (ACTIVE)',
            canInteract: false
          };
        }
      }
    }

    // 2. Check Agni (Fire) Astra Pole (West Terrace)
    if (this.world.agniSeal) {
      const d = Math.hypot(playerPos.x - this.world.agniSeal.position.x, playerPos.z - this.world.agniSeal.position.z);
      if (d <= this.interactRadius) {
        if (!this.fireSealActive) {
          return {
            type: 'FIRE',
            name: 'Agni Astra Pole',
            text: 'PRESS F — ACTIVATE FIRE SEAL (AGNI ASTRA POLE)',
            canInteract: true,
            isFlaming: !this.world.agniSeal.isCooled
          };
        } else {
          return {
            type: 'FIRE',
            name: 'Agni Astra Pole',
            text: 'AGNI ASTRA POLE (ACTIVE)',
            canInteract: false
          };
        }
      }
    }

    // 3. Check Balance (Celestial) Astra Pole (North Dais)
    if (this.world.balanceSeal) {
      const d = Math.hypot(playerPos.x - this.world.balanceSeal.position.x, playerPos.z - this.world.balanceSeal.position.z);
      if (d <= this.interactRadius) {
        if (!this.balanceSealActive) {
          return {
            type: 'BALANCE',
            name: 'Balance Astra Pole',
            text: 'PRESS F — ACTIVATE BALANCE ASTRA POLE',
            canInteract: true
          };
        } else {
          return {
            type: 'BALANCE',
            name: 'Balance Astra Pole',
            text: 'BALANCE ASTRA POLE (ACTIVE)',
            canInteract: false
          };
        }
      }
    }

    return null;
  }

  interact(playerPos, playerController) {
    if (!this.isUnlocked) return;
    const target = this.getProximityTarget(playerPos);
    if (!target) return;

    if (target.type === 'EARTH') {
      if (target.canInteract) {
        this.activateEarthResonant();
      } else {
        if (this.ui) this.ui.showNotification('Dharti Astra Pole is already harmonized.');
      }
    } else if (target.type === 'FIRE') {
      if (target.canInteract) {
        this.activateFireSeal();
      } else {
        if (this.ui) this.ui.showNotification('Agni Astra Pole is already harmonized.');
      }
    } else if (target.type === 'BALANCE') {
      if (target.canInteract) {
        this.activateBalanceSeal();
      } else {
        if (this.ui) this.ui.showNotification('Balance Astra Pole is already harmonized.');
      }
    }
  }

  activateEarthResonant() {
    if (this.earthResonantActive) return; // Prevent duplicate activation
    this.isUnlocked = true;
    this.earthResonantActive = true;

    const s = this.world.dhartiSeal;
    if (s) {
      s.isActivated = true;
      if (s.runeMesh && s.runeMesh.material) {
        s.runeMesh.material.color.setHex(0x38ef7d);
        s.runeMesh.material.emissive.setHex(0x22c55e);
        s.runeMesh.material.emissiveIntensity = 2.4;
      }
      if (s.beaconMesh) {
        s.beaconMesh.visible = true;
      }
      if (s.light) {
        s.light.intensity = 3.5;
      }
      // Connect energy beam from Earth pole to arena center / Boss
      if (this.world.createEnergyBeam) {
        const fromPos = s.position.clone().setY(5.6);
        const toPos = (this.boss && this.boss.root) ? this.boss.root.position.clone().setY(2.8) : new THREE.Vector3(0, 2.8, -14);
        this.world.createEnergyBeam(fromPos, toPos, 0x22c55e);
      }
    }

    if (this.audio && typeof this.audio.playRuneActivated === 'function') {
      this.audio.playRuneActivated();
    }

    this.onPoleActivated('DHARTI ASTRA POLE ACTIVATED! Earth power resonated.');
  }

  activateFireSeal() {
    if (this.fireSealActive) return; // Prevent duplicate activation
    this.isUnlocked = true;
    this.fireSealActive = true;

    const s = this.world.agniSeal;
    if (s) {
      s.isCooled = true;
      s.isActivated = true;
      if (s.flamesMesh) s.flamesMesh.visible = false;
      if (s.runeMesh && s.runeMesh.material) {
        s.runeMesh.material.color.setHex(0xffaa00);
        s.runeMesh.material.emissive.setHex(0xff5500);
        s.runeMesh.material.emissiveIntensity = 2.4;
      }
      if (s.beaconMesh) {
        s.beaconMesh.visible = true;
      }
      if (s.light) {
        s.light.intensity = 3.8;
        s.light.color.setHex(0xff7700);
      }
      // Connect energy beam from Fire pole to arena center / Boss
      if (this.world.createEnergyBeam) {
        const fromPos = s.position.clone().setY(5.6);
        const toPos = (this.boss && this.boss.root) ? this.boss.root.position.clone().setY(2.8) : new THREE.Vector3(0, 2.8, -14);
        this.world.createEnergyBeam(fromPos, toPos, 0xff5500);
      }
    }

    if (this.audio && typeof this.audio.playRuneActivated === 'function') {
      this.audio.playRuneActivated();
    }

    this.onPoleActivated('AGNI ASTRA POLE ACTIVATED! Fire power harmonized.');
  }

  activateBalanceSeal() {
    if (this.balanceSealActive) return; // Prevent duplicate activation
    this.isUnlocked = true;
    this.balanceSealActive = true;

    const s = this.world.balanceSeal;
    if (s) {
      s.isActivated = true;
      if (s.coreMesh && s.coreMesh.material) {
        s.coreMesh.material.color.setHex(0x00ffff);
        s.coreMesh.material.emissive.setHex(0x00e5ff);
        s.coreMesh.material.emissiveIntensity = 2.4;
      }
      if (s.ringMesh && s.ringMesh.material) {
        s.ringMesh.material.opacity = 0.95;
      }
      if (s.ringMesh2 && s.ringMesh2.material) {
        s.ringMesh2.material.opacity = 0.95;
      }
      if (s.beaconMesh) {
        s.beaconMesh.visible = true;
      }
      if (s.light) {
        s.light.intensity = 3.8;
      }
      // Connect energy beam from Balance pole to arena center / Boss
      if (this.world.createEnergyBeam) {
        const fromPos = s.position.clone().setY(5.8);
        const toPos = (this.boss && this.boss.root) ? this.boss.root.position.clone().setY(2.8) : new THREE.Vector3(0, 2.8, -14);
        this.world.createEnergyBeam(fromPos, toPos, 0x00ffff);
      }
    }

    if (this.audio && typeof this.audio.playRuneActivated === 'function') {
      this.audio.playRuneActivated();
    }

    this.onPoleActivated('BALANCE ASTRA POLE ACTIVATED! Celestial harmony established.');
  }

  coolFireSealFromDistance() {
    if (!this.isUnlocked || !this.world.agniSeal) return;
    this.activateFireSeal();
  }

  /**
   * Internal hook called whenever any Astra pole activates
   */
  onPoleActivated(msg) {
    const activeCount = this.getActiveCount();

    if (this.ui) {
      this.ui.updatePuzzleStatus(this.earthResonantActive, this.fireSealActive, this.balanceSealActive, activeCount);
      this.ui.showNotification(`${msg} (${activeCount}/3 Astra Poles)`);
    }

    // Check if ALL THREE poles are successfully activated
    if (activeCount === 3 && !this.isCoreExposed) {
      this.triggerCoreExposure();
    }
  }

  triggerCoreExposure() {
    this.isCoreExposed = true;
    this.exposureTimer = this.exposureDuration;

    if (this.audio && typeof this.audio.playCoreExposed === 'function') {
      this.audio.playCoreExposed();
    }

    if (this.boss) {
      this.boss.exposeCore();
    }

    if (this.ui) {
      this.ui.showCoreExposedBanner(true);
      this.ui.showNotification('ALL 3 ASTRA POLES ACTIVATED! BOSS CORE EXPOSED — STRIKE NOW!');
    }
  }

  closeCoreExposure() {
    this.isCoreExposed = false;
    this.exposureTimer = 0;
    if (this.boss) {
      this.boss.closeCore();
    }
    if (this.world) {
      this.world.clearEnergyBeams();
    }
    if (this.ui) {
      this.ui.showCoreExposedBanner(false);
    }

    // Reset puzzle poles for next attempt if boss is still standing
    if (this.boss && this.boss.state !== 'DEFEATED') {
      this.earthResonantActive = false;
      this.fireSealActive = false;
      this.balanceSealActive = false;
      if (this.world) {
        this.world.reset();
      }
      if (this.ui) {
        this.ui.updatePuzzleStatus(false, false, false, 0);
        this.ui.showNotification('Golem armor restored! Re-activate the 3 Astra poles (0/3).');
      }
    }
  }

  prepareRound2() {
    this.earthResonantActive = false;
    this.fireSealActive = false;
    this.balanceSealActive = false;
    this.isCoreExposed = false;
    this.exposureTimer = 0;
    if (this.world) {
      this.world.reset();
    }
    if (this.ui) {
      this.ui.updatePuzzleStatus(false, false, false, 0);
      this.ui.showCoreExposedBanner(false);
    }
  }

  update(delta) {
    if (this.isCoreExposed) {
      this.exposureTimer -= delta;
      if (this.exposureTimer <= 0 || !this.boss.isCoreExposed) {
        this.closeCoreExposure();
      }
    }
  }

  reset() {
    this.isUnlocked = false;
    this.earthResonantActive = false;
    this.fireSealActive = false;
    this.balanceSealActive = false;
    this.isCoreExposed = false;
    this.exposureTimer = 0;
    if (this.world) {
      this.world.reset();
    }
    if (this.ui) {
      this.ui.updatePuzzleStatus(false, false, false, 0);
      this.ui.showCoreExposedBanner(false);
    }
  }
}
