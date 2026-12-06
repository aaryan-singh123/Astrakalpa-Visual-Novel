/**
 * SaveManager: persists checkpoints, unlocked objectives, and collectibles in localStorage
 */
const STORAGE_KEY = 'vayu_astra_chp3_save';

class SaveManager {
  static getSaveData() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.warn('LocalStorage load error:', e);
      return null;
    }
  }

  static saveGame(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...data,
        timestamp: Date.now()
      }));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }

  static clearSave() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('LocalStorage clear error:', e);
    }
  }
}
