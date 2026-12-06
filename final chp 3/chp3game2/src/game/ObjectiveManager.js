/**
 * Objective & Quest Manager for Chapter 3: The Vayu Astra
 */
const ObjectiveState = {
  LOCKED: 'LOCKED',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED'
};

class ObjectiveManager {
  constructor(game) {
    this.game = game;
    this.objectives = [
      {
        id: 'obj_platform_1',
        title: '1. Activate Platform 1: Sky Perch',
        desc: 'Leap from the Awakening Plateau and soar through 3 aerial rings to activate Platform 1.',
        state: ObjectiveState.ACTIVE,
        prereq: [],
        targetCount: 3,
        currentCount: 0
      },
      {
        id: 'obj_platform_2',
        title: '2. Activate Platform 2: Cloud Spire',
        desc: 'Harness the thermal gales and traverse 3 rings across the middle canyon to activate Platform 2.',
        state: ObjectiveState.LOCKED,
        prereq: ['obj_platform_1'],
        targetCount: 3,
        currentCount: 0
      },
      {
        id: 'obj_platform_3',
        title: '3. Activate Platform 3: Shrine Terrace',
        desc: 'Soar through 3 aerial rings to activate Platform 3 and attune the Celestial Shrine.',
        state: ObjectiveState.LOCKED,
        prereq: ['obj_platform_2'],
        targetCount: 3,
        currentCount: 0
      },
      {
        id: 'obj_platform_4',
        title: '4. Activate Platform 4: Puzzle Terrace',
        desc: 'Brave the storm winds and clear 3 rings to activate Platform 4.',
        state: ObjectiveState.LOCKED,
        prereq: ['obj_platform_3'],
        targetCount: 3,
        currentCount: 0
      },
      {
        id: 'obj_platform_5',
        title: '5. Activate Platform 5: Sanctuary Grand Terrace',
        desc: 'Ascend the soaring sanctuary geyser through 3 high rings to reach Platform 5.',
        state: ObjectiveState.LOCKED,
        prereq: ['obj_platform_4'],
        targetCount: 3,
        currentCount: 0
      },
      {
        id: 'obj_sanctuary_portal',
        title: '6. Enter the Vayu Astra Portal',
        desc: 'All 5 celestial platforms are active! Step into the radiant sun portal to complete your journey.',
        state: ObjectiveState.LOCKED,
        prereq: ['obj_platform_5']
      }
    ];

    this.currentIndex = 0;
  }

  getCurrentObjective() {
    return this.objectives[this.currentIndex];
  }

  completeObjective(id) {
    const obj = this.objectives.find(o => o.id === id);
    if (!obj || obj.state === ObjectiveState.COMPLETED) return;

    obj.state = ObjectiveState.COMPLETED;
    this.game.ui.showAnnouncement(`Objective Completed: ${obj.title}`);
    if (this.game.sounds) this.game.sounds.playCheckpoint();

    // Advance to next eligible objective
    const nextIdx = this.objectives.findIndex(o => o.state !== ObjectiveState.COMPLETED);
    if (nextIdx !== -1) {
      this.currentIndex = nextIdx;
      this.objectives[nextIdx].state = ObjectiveState.ACTIVE;
    } else {
      // All completed
      this.game.triggerVictory();
    }

    this.game.ui.updateQuestUI(this.getCurrentObjective());
    this.game.saveProgress();
  }

  updateProgress(id, amount = 1) {
    const obj = this.objectives.find(o => o.id === id);
    if (!obj || obj.state !== ObjectiveState.ACTIVE) return;

    if (obj.targetCount) {
      obj.currentCount = Math.min(obj.targetCount, (obj.currentCount || 0) + amount);
      this.game.ui.updateRingsTracker(obj.currentCount, obj.targetCount);
      if (obj.currentCount >= obj.targetCount) {
        this.completeObjective(id);
      }
    }
  }

  resetProgress() {
    this.objectives.forEach((obj, idx) => {
      obj.state = idx === 0 ? ObjectiveState.ACTIVE : ObjectiveState.LOCKED;
      if (obj.targetCount) {
        obj.currentCount = 0;
      }
    });
    this.currentIndex = 0;
    this.game.ui.updateQuestUI(this.getCurrentObjective());
  }

  loadProgress(savedIndex, completedIds = []) {
    completedIds.forEach(id => {
      const obj = this.objectives.find(o => o.id === id);
      if (obj) obj.state = ObjectiveState.COMPLETED;
    });

    const nextIdx = this.objectives.findIndex(o => o.state !== ObjectiveState.COMPLETED);
    if (nextIdx !== -1) {
      this.currentIndex = nextIdx;
      this.objectives[nextIdx].state = ObjectiveState.ACTIVE;
    }
    this.game.ui.updateQuestUI(this.getCurrentObjective());
  }
}
