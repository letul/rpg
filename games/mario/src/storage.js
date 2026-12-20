(function (root) {
  'use strict';

  const { CONFIG } = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.StarlightGame;

  const TOTAL_STAGES = (CONFIG && CONFIG.TOTAL_STAGES) || 8;

  function createDefaultData() {
    const stages = {};
    for (let s = 1; s <= TOTAL_STAGES; s++) {
      stages[s] = { cleared: false, bestStars: 0, bestTime: null, letters: [false, false, false] };
    }
    return {
      version: 2,
      hasProgress: false,
      unlockedStage: 1,
      lastPlayedStage: 1,
      stages,
      settings: {
        bgmVolume: 0.65,
        sfxVolume: 0.80,
        muted: false,
        screenShake: true
      }
    };
  }

  function sanitizeData(raw) {
    const def = createDefaultData();
    if (!raw || typeof raw !== 'object') return def;

    const out = createDefaultData();
    const isLegacyV1 = !raw.version || raw.version < 2;
    out.hasProgress = Boolean(raw.hasProgress);
    out.unlockedStage = Math.max(1, Math.min(TOTAL_STAGES, Number.isInteger(raw.unlockedStage) ? raw.unlockedStage : 1));

    if (raw.stages && typeof raw.stages === 'object') {
      const maxReadStage = isLegacyV1 ? 3 : TOTAL_STAGES;
      for (let s = 1; s <= maxReadStage; s++) {
        const st = raw.stages[s];
        if (st && typeof st === 'object') {
          out.stages[s].cleared = Boolean(st.cleared);
          out.stages[s].bestStars = Math.max(0, Number.isFinite(st.bestStars) ? Math.floor(st.bestStars) : 0);
          out.stages[s].bestTime = (Number.isFinite(st.bestTime) && st.bestTime > 0) ? st.bestTime : null;
          if (Array.isArray(st.letters) && st.letters.length === 3) {
            out.stages[s].letters = st.letters.map(Boolean);
          }
          if (out.stages[s].cleared || out.stages[s].bestStars > 0 || out.stages[s].letters.some(Boolean)) {
            out.hasProgress = true;
          }
        }
      }
    }

    // Ensure any cleared stage unlocks the next stage (including v1 Stage 3 clear -> Stage 4 unlock!)
    for (let s = 1; s < TOTAL_STAGES; s++) {
      if (out.stages[s].cleared && out.unlockedStage < s + 1) {
        out.unlockedStage = s + 1;
      }
    }

    out.lastPlayedStage = Math.max(
      1,
      Math.min(out.unlockedStage, Number.isInteger(raw.lastPlayedStage) ? raw.lastPlayedStage : 1)
    );
    if (isLegacyV1 && out.stages[3].cleared && out.lastPlayedStage === 3) {
      out.lastPlayedStage = 4;
    }

    if (raw.settings && typeof raw.settings === 'object') {
      if (Number.isFinite(raw.settings.bgmVolume)) {
        out.settings.bgmVolume = Math.max(0, Math.min(1, raw.settings.bgmVolume));
      }
      if (Number.isFinite(raw.settings.sfxVolume)) {
        out.settings.sfxVolume = Math.max(0, Math.min(1, raw.settings.sfxVolume));
      }
      out.settings.muted = Boolean(raw.settings.muted);
      out.settings.screenShake = raw.settings.screenShake !== undefined ? Boolean(raw.settings.screenShake) : true;
    }

    return out;
  }

  class StorageManager {
    constructor(customStorage) {
      this.storage = customStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
      this.memoryFallback = null;
      this.data = this.load();
    }

    load() {
      try {
        const rawStr = this.storage
          ? this.storage.getItem(CONFIG.STORAGE_KEY)
          : this.memoryFallback;
        if (!rawStr) {
          this.data = createDefaultData();
          return this.data;
        }
        const parsed = JSON.parse(rawStr);
        this.data = sanitizeData(parsed);
        return this.data;
      } catch (e) {
        this.data = createDefaultData();
        return this.data;
      }
    }

    save() {
      try {
        const serialized = JSON.stringify(this.data);
        if (this.storage) {
          this.storage.setItem(CONFIG.STORAGE_KEY, serialized);
        } else {
          this.memoryFallback = serialized;
        }
        return true;
      } catch (e) {
        return false;
      }
    }

    markStageEntered(stageId) {
      if (stageId >= 1 && stageId <= this.data.unlockedStage) {
        this.data.hasProgress = true;
        this.data.lastPlayedStage = stageId;
        this.save();
      }
    }

    recordStageClear(stageId, starsCount, clearTimeSec, collectedLetters) {
      const st = this.data.stages[stageId];
      if (!st) return;

      this.data.hasProgress = true;
      st.cleared = true;
      if (starsCount > st.bestStars) {
        st.bestStars = starsCount;
      }
      if (Number.isFinite(clearTimeSec) && clearTimeSec > 0) {
        if (st.bestTime === null || clearTimeSec < st.bestTime) {
          st.bestTime = clearTimeSec;
        }
      }
      if (Array.isArray(collectedLetters)) {
        for (let i = 0; i < 3; i++) {
          if (collectedLetters[i]) {
            st.letters[i] = true;
          }
        }
      }
      if (stageId < TOTAL_STAGES && this.data.unlockedStage < stageId + 1) {
        this.data.unlockedStage = stageId + 1;
      }
      this.data.lastPlayedStage = Math.min(TOTAL_STAGES, Math.max(stageId, this.data.unlockedStage));
      this.save();
    }

    updateSettings(partialSettings) {
      Object.assign(this.data.settings, partialSettings);
      this.data = sanitizeData(this.data);
      this.save();
      return this.data.settings;
    }

    isStageUnlocked(stageId) {
      return stageId >= 1 && stageId <= this.data.unlockedStage;
    }

    getContinueStage() {
      if (!this.data.hasProgress) return null;
      return Math.max(1, Math.min(this.data.unlockedStage, this.data.lastPlayedStage || this.data.unlockedStage));
    }

    resetAll() {
      this.data = createDefaultData();
      this.save();
      return this.data;
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { StorageManager, createDefaultData, sanitizeData };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.StorageManager = StorageManager;
  root.StarlightGame.createDefaultData = createDefaultData;
  root.StarlightGame.sanitizeData = sanitizeData;
})(typeof window !== 'undefined' ? window : globalThis);
