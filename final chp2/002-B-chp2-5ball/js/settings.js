/**
 * The Lost Astras — Settings & Persistence Manager
 */
class SettingsManager {
  constructor() {
    this.soundEnabled = true;
    this.quality = 'high'; // 'high' or 'medium'
    this.load();
  }

  load() {
    try {
      const saved = localStorage.getItem('the_lost_astras_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.soundEnabled !== undefined) this.soundEnabled = parsed.soundEnabled;
        if (parsed.quality !== undefined) this.quality = parsed.quality;
      }
    } catch (e) {
      // LocalStorage might be restricted on file:// in some browsers
    }
  }

  save() {
    try {
      localStorage.setItem('the_lost_astras_settings', JSON.stringify({
        soundEnabled: this.soundEnabled,
        quality: this.quality
      }));
    } catch (e) {}
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    this.save();
    return this.soundEnabled;
  }

  toggleQuality() {
    this.quality = this.quality === 'high' ? 'medium' : 'high';
    this.save();
    return this.quality;
  }
}

window.SettingsManager = SettingsManager;
