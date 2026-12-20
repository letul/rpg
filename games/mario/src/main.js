(function (root) {
  'use strict';

  function initApp() {
    const canvas = document.getElementById('game-canvas');
    const stageWrapper = document.getElementById('game-viewport');
    if (!canvas || !stageWrapper) return;

    const { CONFIG, StarlightPostmanGame } = root.StarlightGame;
    canvas.width = CONFIG.LOGICAL_WIDTH;
    canvas.height = CONFIG.LOGICAL_HEIGHT;

    const game = new StarlightPostmanGame({ canvas });
    root.starlightGameInstance = game;

    // Responsive 16:9 aspect-ratio scaling that fills almost the entire browser window
    function resizeViewport() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const targetRatio = CONFIG.LOGICAL_WIDTH / CONFIG.LOGICAL_HEIGHT;
      let w = vw;
      let h = vw / targetRatio;

      if (h > vh) {
        h = vh;
        w = vh * targetRatio;
      }

      stageWrapper.style.width = `${Math.floor(w)}px`;
      stageWrapper.style.height = `${Math.floor(h)}px`;
    }

    window.addEventListener('resize', resizeViewport);
    document.addEventListener('fullscreenchange', resizeViewport);
    resizeViewport();

    function toggleFullscreen() {
      game.audio.playSfx('uiClick');
      const docEl = document.documentElement;
      if (!document.fullscreenElement) {
        if (docEl.requestFullscreen) {
          docEl.requestFullscreen().catch(() => {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    // Wire Title Screen buttons
    const bindClick = (id, fn) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          game.audio.unlock();
          fn();
        });
      }
    };

    bindClick('btn-start-game', () => {
      game.audio.playSfx('uiClick');
      game.loadStage(1);
    });

    bindClick('btn-continue', () => {
      const contStage = game.storage.getContinueStage();
      if (contStage) {
        game.audio.playSfx('uiClick');
        game.loadStage(contStage);
      }
    });

    bindClick('btn-open-stages', () => {
      game.audio.playSfx('uiClick');
      game.renderStageSelectCards();
      document.getElementById('stage-select-modal').classList.remove('hidden');
    });

    bindClick('btn-close-stages', () => {
      game.audio.playSfx('uiClick');
      document.getElementById('stage-select-modal').classList.add('hidden');
    });

    bindClick('btn-open-controls', () => {
      game.audio.playSfx('uiClick');
      document.getElementById('controls-modal').classList.remove('hidden');
    });

    bindClick('btn-close-controls', () => {
      game.audio.playSfx('uiClick');
      document.getElementById('controls-modal').classList.add('hidden');
    });

    const openSettings = () => {
      game.audio.playSfx('uiClick');
      game.syncSettingsControls();
      document.getElementById('settings-modal').classList.remove('hidden');
    };

    bindClick('btn-open-settings', openSettings);
    bindClick('btn-pause-settings', openSettings);

    bindClick('btn-close-settings', () => {
      game.audio.playSfx('uiClick');
      document.getElementById('settings-modal').classList.add('hidden');
    });

    // HUD top-right buttons (Pause & Fullscreen)
    bindClick('btn-hud-pause', () => {
      game.togglePause();
    });
    bindClick('btn-hud-fullscreen', toggleFullscreen);
    bindClick('btn-title-fullscreen', toggleFullscreen);

    // Pause menu buttons
    bindClick('btn-pause-resume', () => {
      game.togglePause();
    });

    bindClick('btn-pause-checkpoint', () => {
      game.audio.playSfx('uiClick');
      game.mode = 'playing';
      game.completeRespawnNow();
      game.syncMenuOverlays();
    });

    bindClick('btn-pause-title', () => {
      game.audio.playSfx('uiClick');
      game.returnToTitle();
    });

    // Stage Clear buttons
    bindClick('btn-next-stage', () => {
      game.audio.playSfx('uiClick');
      const nextId = Math.min(CONFIG.TOTAL_STAGES || 8, game.currentStageId + 1);
      game.loadStage(nextId);
    });

    bindClick('btn-retry-stage', () => {
      game.audio.playSfx('uiClick');
      game.loadStage(game.currentStageId);
    });

    bindClick('btn-clear-stages', () => {
      game.audio.playSfx('uiClick');
      game.returnToTitle();
      game.renderStageSelectCards();
      document.getElementById('stage-select-modal').classList.remove('hidden');
    });

    // Ending Screen buttons
    bindClick('btn-ending-replay', () => {
      game.audio.playSfx('uiClick');
      game.loadStage(1);
    });

    bindClick('btn-ending-stages', () => {
      game.audio.playSfx('uiClick');
      game.returnToTitle();
      game.renderStageSelectCards();
      document.getElementById('stage-select-modal').classList.remove('hidden');
    });

    bindClick('btn-ending-title', () => {
      game.audio.playSfx('uiClick');
      game.returnToTitle();
    });

    // Settings controls wiring
    const bgmSlider = document.getElementById('slider-bgm');
    const sfxSlider = document.getElementById('slider-sfx');
    const muteCheck = document.getElementById('check-mute');
    const shakeCheck = document.getElementById('check-shake');

    if (bgmSlider) {
      bgmSlider.addEventListener('input', () => {
        const val = Number(bgmSlider.value) / 100;
        const updated = game.storage.updateSettings({ bgmVolume: val });
        game.audio.updateSettings(updated);
        game.syncSettingsControls();
      });
    }

    if (sfxSlider) {
      sfxSlider.addEventListener('input', () => {
        const val = Number(sfxSlider.value) / 100;
        const updated = game.storage.updateSettings({ sfxVolume: val });
        game.audio.updateSettings(updated);
        game.syncSettingsControls();
      });
      sfxSlider.addEventListener('change', () => {
        game.audio.playSfx('star');
      });
    }

    if (muteCheck) {
      muteCheck.addEventListener('change', () => {
        const updated = game.storage.updateSettings({ muted: muteCheck.checked });
        game.audio.updateSettings(updated);
        game.syncSettingsControls();
      });
    }

    if (shakeCheck) {
      shakeCheck.addEventListener('change', () => {
        const updated = game.storage.updateSettings({ screenShake: shakeCheck.checked });
        game.camera.enableShake = Boolean(updated.screenShake);
        game.syncSettingsControls();
      });
    }

    game.startLoop();


  }

  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', initApp);
  }
})(typeof window !== 'undefined' ? window : globalThis);
