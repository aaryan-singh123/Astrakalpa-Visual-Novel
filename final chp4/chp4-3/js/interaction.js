/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Interaction System: Proximity & Crosshair Detection for [E] Interactions
 */

import * as THREE from 'three';

export class InteractionManager {
  constructor(player, platforms, puzzles, ui, checkpoints = null) {
    this.player = player;
    this.platforms = platforms;
    this.puzzles = puzzles;
    this.ui = ui;
    this.checkpoints = checkpoints;

    this.currentInteractable = null;
    this.interactDistance = 3.8;
  }

  update(dt) {
    const playerPos = this.player.mesh.position;
    let closestTarget = null;
    let closestDist = this.interactDistance;

    // 1. Check Energy Stones (Stage 4)
    this.platforms.energyStones.forEach(stone => {
      if (!stone.activated) {
        const dist = playerPos.distanceTo(stone.pos);
        if (dist < closestDist) {
          closestDist = dist;
          closestTarget = {
            type: 'energy_stone',
            id: stone.id,
            label: `Activate ${stone.name}`,
            subtext: 'Channel divine astra energy',
            action: () => this.platforms.activateEnergyStone(stone.id)
          };
        }
      }
    });

    // 2. Check Elevator Core (Stage 4)
    if (this.platforms.elevator && !this.platforms.elevator.isRising && !this.platforms.elevator.isAscended) {
      const elevatorPos = new THREE.Vector3(0, 63.0, 335);
      const dist = playerPos.distanceTo(elevatorPos);
      if (dist < 4.5) {
        const allActivated = this.platforms.energyStones.every(s => s.activated);
        if (allActivated && dist < closestDist) {
          closestDist = dist;
          closestTarget = {
            type: 'elevator',
            label: 'Activate Celestial Elevator',
            subtext: 'Ascend to the upper temple sanctuary',
            action: () => this.platforms.startElevatorAscent()
          };
        }
      }
    }

    // 3A. Check Celestial Memory Beacon (Stage 5 Trigger at (0, 125.5, 395))
    if (!this.puzzles.completed.puzzle1) {
      const beaconPos = this.puzzles.puzzle1.beaconPos || new THREE.Vector3(0, 125.5, 395);
      const distBeacon = playerPos.distanceTo(beaconPos);
      if (distBeacon < 4.2 && distBeacon < closestDist) {
        closestDist = distBeacon;
        const isDisp = this.puzzles.puzzle1.isDisplaying;
        const hasPlayed = this.puzzles.puzzle1.hasPlayedSequence;
        const curLen = this.puzzles.puzzle1.currentSequence.length;
        const totalSteps = this.puzzles.puzzle1.targetSequence.length || 12;
        closestTarget = {
          type: 'puzzle1_beacon',
          label: isDisp ? 'Observing Sequence...' : (hasPlayed ? '[E] Replay Celestial Sequence' : '[E] Reveal Celestial Sequence'),
          subtext: isDisp ? 'Watch each pedestal blink 4 times randomly' : (hasPlayed ? `Current: ${curLen}/${totalSteps} — Press E to re-watch pattern` : 'Press E to watch each pedestal blink 4 times randomly'),
          action: () => {
            if (!this.puzzles.puzzle1.isDisplaying) {
              this.puzzles.triggerBeacon();
            }
          }
        };
      }
    }

    // 3B. Check Puzzle 1 Symbols (Star, Moon, Sun pedestals at Z ~ 420)
    if (!this.puzzles.completed.puzzle1) {
      this.puzzles.puzzle1.symbols.forEach(sym => {
        const dist = playerPos.distanceTo(sym.interactPos);
        if (dist < closestDist) {
          closestDist = dist;
          const isDisp = this.puzzles.puzzle1.isDisplaying;
          const hasPlayed = this.puzzles.puzzle1.hasPlayedSequence;
          const stepNum = this.puzzles.puzzle1.currentSequence.length + 1;
          const totalSteps = this.puzzles.puzzle1.targetSequence.length;

          if (isDisp) {
            closestTarget = {
              type: 'puzzle1_symbol',
              id: sym.id,
              label: 'Observing Sequence...',
              subtext: 'Watch and memorize the sequence',
              action: () => {}
            };
          } else if (!hasPlayed) {
            closestTarget = {
              type: 'puzzle1_symbol',
              id: sym.id,
              label: `${sym.name} (Dormant)`,
              subtext: 'Press E at the Celestial Beacon at the entrance first',
              action: () => {
                if (this.ui) this.ui.showToast('CELESTIAL BEACON', 'Press [E] at the beacon at the courtyard entrance to reveal the pattern!');
              }
            };
          } else {
            closestTarget = {
              type: 'puzzle1_symbol',
              id: sym.id,
              label: `Activate ${sym.name}`,
              subtext: `Step ${stepNum} of ${totalSteps}`,
              action: () => this.puzzles.interactPuzzle1(sym.id)
            };
          }
        }
      });
    }

    // 4. Check Puzzle 2 Movable Objects & Platforms
    if (!this.puzzles.completed.puzzle2) {
      if (this.player.carriedObject) {
        // Player is holding an object; check proximity to balance platforms to place it
        const platNames = ['Surya Scale (Left)', 'Soma Scale (Center)', 'Vayu Scale (Right)'];
        this.puzzles.puzzle2.platforms.forEach((plat, idx) => {
          const dist = playerPos.distanceTo(plat.pos);
          if (dist < 4.2 && dist < closestDist) {
            closestDist = dist;
            const name = plat.name || platNames[idx] || `Platform ${plat.id}`;
            const isBalanced = plat.currentWeight === this.puzzles.puzzle2.targetWeight;
            const isOverloaded = plat.currentWeight > this.puzzles.puzzle2.targetWeight;
            const statusTag = isBalanced ? ' [BALANCED ✓]' : (isOverloaded ? ' [OVERLOAD ⚠]' : '');
            closestTarget = {
              type: 'place_weight',
              label: `Place on ${name} (${plat.currentWeight}/${this.puzzles.puzzle2.targetWeight})${statusTag}`,
              subtext: isBalanced ? 'Scale in divine equilibrium' : (isOverloaded ? 'Warning: Excess weight destabilizes scale' : 'Balance celestial scale to 8'),
              action: () => this.puzzles.placeObjectOnPlatform(this.player, plat.id)
            };
          }
        });

        // If not near any platform, allow dropping on floor
        if (!closestTarget) {
          closestTarget = {
            type: 'drop_relic',
            label: `Drop ${this.player.carriedObject.data.name}`,
            subtext: 'Place relic on ground',
            action: () => this.player.drop()
          };
        }
      } else {
        // Not holding; check proximity to movable relics to pick up
        this.puzzles.puzzle2.objects.forEach(obj => {
          const dist = playerPos.distanceTo(obj.mesh.position);
          if (dist < 3.2 && dist < closestDist) {
            closestDist = dist;
            closestTarget = {
              type: 'pickup_relic',
              label: `Pick Up ${obj.name} [Weight: ${obj.weight}]`,
              subtext: 'Carry ancient balance weight',
              action: () => this.puzzles.pickUpRelic(this.player, obj.mesh)
            };
          }
        });
      }
    }

    // 5. Check Puzzle 3 Mirrors
    if (!this.puzzles.completed.puzzle3) {
      this.puzzles.puzzle3.mirrors.forEach(mirror => {
        const dist = playerPos.distanceTo(mirror.pos);
        if (dist < 3.2 && dist < closestDist) {
          closestDist = dist;
          closestTarget = {
            type: 'rotate_mirror',
            label: `Rotate ${mirror.name} (45°)`,
            subtext: 'Align the celestial mandala beam',
            action: () => this.puzzles.rotateMirror(mirror.id)
          };
        }
      });
    }

    // 6. Check Puzzle 4 Star Diamonds & Constellation Altar
    if (!this.puzzles.completed.puzzle4) {
      this.puzzles.puzzle4.nodes.forEach(node => {
        const dist = playerPos.distanceTo(node.pos);
        if (dist < 3.2 && dist < closestDist) {
          closestDist = dist;
          const curPat = this.puzzles.puzzle4.patterns[this.puzzles.puzzle4.currentPatternIndex];
          const isDecoy = node.isDecoy;
          const nodeName = `Star Diamond #${node.id + 1}`;
          const statusText = node.isActive ? 'Extinguish' : 'Channel';

          closestTarget = {
            type: 'star_node',
            label: `${statusText} ${nodeName}`,
            subtext: isDecoy
              ? (node.isActive ? '⚠ Extinguish false star to balance constellation' : `Press [E] to connect energy to ${curPat.name}`)
              : (node.isActive ? `Aligned with ${curPat.name} — Press [E] to turn off` : `Press [E] to connect energy to ${curPat.name}`),
            action: () => this.puzzles.toggleStarNode(node.id)
          };
        }
      });

      // Check Celestial Inscription Altar Monolith
      if (this.puzzles.puzzle4.altarPos) {
        const distAltar = playerPos.distanceTo(this.puzzles.puzzle4.altarPos);
        if (distAltar < 3.8 && distAltar < closestDist) {
          closestDist = distAltar;
          const curPat = this.puzzles.puzzle4.patterns[this.puzzles.puzzle4.currentPatternIndex];
          closestTarget = {
            type: 'constellation_altar',
            label: `[E] Celestial Altar: Cycle Pattern (${curPat.name})`,
            subtext: `Target: ${curPat.starsNeeded} Diamonds — Press E to cycle pattern or reset floor`,
            action: () => this.puzzles.cyclePattern()
          };
        }
      }
    }

    // Update UI prompt
    this.currentInteractable = closestTarget;
    if (closestTarget) {
      this.ui.showInteractionPrompt(closestTarget.label, closestTarget.subtext);
    } else {
      this.ui.hideInteractionPrompt();
    }
  }

  // Triggered when user presses [E]
  triggerInteract() {
    if (this.currentInteractable && this.currentInteractable.action) {
      this.currentInteractable.action();
    }
  }
}

