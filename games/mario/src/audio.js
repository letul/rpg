(function (root) {
  'use strict';

  const STAGE_THEMES = {
    title: {
      tempo: 96,
      melody: [523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25, 440.00, 523.25, 659.25, 587.33],
      bass: [261.63, 261.63, 220.00, 220.00, 174.61, 174.61, 196.00, 196.00],
      padWave: 'sine',
      leadWave: 'triangle'
    },
    stage1: {
      tempo: 112,
      melody: [
        587.33, 659.25, 783.99, 880.00, 1046.50, 880.00, 783.99, 659.25,
        587.33, 783.99, 659.25, 523.25, 440.00, 523.25, 587.33, 659.25
      ],
      bass: [174.61, 261.63, 220.00, 329.63, 196.00, 293.66, 261.63, 392.00],
      padWave: 'triangle',
      leadWave: 'sine'
    },
    stage2: {
      tempo: 102,
      melody: [
        622.25, 783.99, 932.33, 1046.50, 932.33, 783.99, 698.46, 622.25,
        523.25, 622.25, 783.99, 698.46, 587.33, 523.25, 466.16, 523.25
      ],
      bass: [155.56, 233.08, 196.00, 293.66, 174.61, 261.63, 130.81, 196.00],
      padWave: 'sine',
      leadWave: 'triangle'
    },
    stage3: {
      tempo: 120,
      melody: [
        659.25, 783.99, 987.77, 1174.66, 1046.50, 987.77, 783.99, 659.25,
        587.33, 659.25, 880.00, 783.99, 659.25, 587.33, 493.88, 523.25
      ],
      bass: [164.81, 246.94, 196.00, 293.66, 174.61, 261.63, 146.83, 220.00],
      padWave: 'triangle',
      leadWave: 'sine'
    },
    ending: {
      tempo: 92,
      melody: [
        523.25, 659.25, 783.99, 1046.50, 987.77, 880.00, 783.99, 659.25,
        698.46, 880.00, 1046.50, 1318.51, 1174.66, 1046.50, 880.00, 1046.50
      ],
      bass: [130.81, 196.00, 220.00, 164.81, 174.61, 261.63, 196.00, 261.63],
      padWave: 'sine',
      leadWave: 'sine'
    }
  };

  class AudioManager {
    constructor(settings = {}) {
      this.ctx = null;
      this.bgmGain = null;
      this.sfxGain = null;
      this.bgmVolume = settings.bgmVolume !== undefined ? settings.bgmVolume : 0.65;
      this.sfxVolume = settings.sfxVolume !== undefined ? settings.sfxVolume : 0.80;
      this.muted = Boolean(settings.muted);
      this.unlocked = false;

      this.currentTrack = null;
      this.bgmTimer = null;
      this.bgmStep = 0;
      this.paused = false;
    }

    initContext() {
      if (this.ctx) return true;
      const AudioCtx = (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
      if (!AudioCtx) return false;

      try {
        this.ctx = new AudioCtx();
        this.bgmGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();
        this.bgmGain.connect(this.ctx.destination);
        this.sfxGain.connect(this.ctx.destination);
        this.applyVolumes();
        return true;
      } catch (e) {
        this.ctx = null;
        return false;
      }
    }

    unlock() {
      if (!this.initContext()) return;
      if (this.ctx.state === 'suspended' && !this.paused) {
        this.ctx.resume().catch(() => {});
      }
      if (!this.unlocked) {
        this.unlocked = true;
        if (this.currentTrack && !this.bgmTimer && !this.paused) {
          this.startBgmLoop(this.currentTrack);
        }
      }
    }

    applyVolumes() {
      if (!this.ctx || !this.bgmGain || !this.sfxGain) return;
      const now = this.ctx.currentTime;
      const effBgm = this.muted ? 0 : this.bgmVolume * 0.25;
      const effSfx = this.muted ? 0 : this.sfxVolume * 0.42;
      this.bgmGain.gain.setTargetAtTime(effBgm, now, 0.02);
      this.sfxGain.gain.setTargetAtTime(effSfx, now, 0.02);
    }

    updateSettings(settings) {
      if (settings.bgmVolume !== undefined) this.bgmVolume = Math.max(0, Math.min(1, settings.bgmVolume));
      if (settings.sfxVolume !== undefined) this.sfxVolume = Math.max(0, Math.min(1, settings.sfxVolume));
      if (settings.muted !== undefined) this.muted = Boolean(settings.muted);
      this.applyVolumes();
    }

    playTone(freq, duration, type = 'sine', slideFreq = null, gainScale = 1, delay = 0, targetGain = null) {
      if (!this.ctx || this.muted || this.paused) return;
      try {
        const start = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        if (slideFreq !== null) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideFreq), start + duration);
        }

        const peak = Math.max(0.001, gainScale);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(peak, start + Math.min(0.015, duration * 0.25));
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(targetGain || this.sfxGain);

        osc.start(start);
        osc.stop(start + duration + 0.02);
      } catch (e) {
        // Ignore audio scheduling errors
      }
    }

    playSfx(name) {
      this.unlock();
      if (!this.ctx || this.muted || this.paused) return;

      switch (name) {
        case 'jump':
          this.playTone(310, 0.14, 'sine', 620, 0.55);
          this.playTone(460, 0.10, 'triangle', 760, 0.30, 0.02);
          break;
        case 'land':
          this.playTone(150, 0.07, 'triangle', 85, 0.35);
          break;
        case 'star':
          this.playTone(880, 0.10, 'sine', 1174.66, 0.45);
          this.playTone(1318.5, 0.16, 'triangle', 1567.98, 0.38, 0.05);
          break;
        case 'letter':
          this.playTone(587.33, 0.12, 'triangle', null, 0.50, 0);
          this.playTone(783.99, 0.12, 'triangle', null, 0.50, 0.09);
          this.playTone(1046.50, 0.16, 'sine', null, 0.55, 0.18);
          this.playTone(1318.51, 0.28, 'sine', null, 0.55, 0.27);
          break;
        case 'box':
          this.playTone(240, 0.08, 'square', 420, 0.32);
          this.playTone(660, 0.15, 'sine', 880, 0.42, 0.04);
          break;
        case 'crystal':
          this.playTone(920, 0.09, 'sawtooth', 420, 0.30);
          this.playTone(1240, 0.14, 'triangle', 620, 0.35, 0.03);
          this.playTone(680, 0.18, 'sine', 280, 0.30, 0.06);
          break;
        case 'spring':
          this.playTone(260, 0.24, 'sine', 880, 0.60);
          this.playTone(390, 0.22, 'triangle', 1120, 0.35, 0.04);
          break;
        case 'stomp':
          this.playTone(220, 0.09, 'triangle', 120, 0.50);
          this.playTone(520, 0.13, 'sine', 780, 0.45, 0.03);
          break;
        case 'hurt':
          this.playTone(340, 0.16, 'sawtooth', 150, 0.45);
          this.playTone(240, 0.20, 'triangle', 110, 0.45, 0.05);
          break;
        case 'shieldBreak':
          this.playTone(780, 0.12, 'sine', 390, 0.50);
          this.playTone(540, 0.18, 'triangle', 260, 0.40, 0.05);
          break;
        case 'powerup':
          this.playTone(523.25, 0.11, 'sine', null, 0.45, 0.00);
          this.playTone(659.25, 0.11, 'sine', null, 0.45, 0.07);
          this.playTone(783.99, 0.11, 'sine', null, 0.45, 0.14);
          this.playTone(1046.50, 0.25, 'triangle', 1174.66, 0.50, 0.21);
          break;
        case 'checkpoint':
          this.playTone(440.00, 0.12, 'triangle', null, 0.48, 0.00);
          this.playTone(554.37, 0.12, 'triangle', null, 0.48, 0.09);
          this.playTone(659.25, 0.14, 'sine', null, 0.50, 0.18);
          this.playTone(880.00, 0.28, 'sine', null, 0.55, 0.27);
          break;
        case 'clear':
          this.playTone(523.25, 0.14, 'triangle', null, 0.55, 0.00);
          this.playTone(659.25, 0.14, 'triangle', null, 0.55, 0.12);
          this.playTone(783.99, 0.14, 'triangle', null, 0.55, 0.24);
          this.playTone(1046.50, 0.42, 'sine', null, 0.60, 0.36);
          break;
        case 'uiClick':
          this.playTone(660, 0.06, 'sine', 820, 0.30);
          break;
        default:
          break;
      }
    }

    playBgm(trackName, forceRestart = false) {
      if (!STAGE_THEMES[trackName]) return;
      if (this.currentTrack === trackName && this.bgmTimer && !forceRestart) {
        return;
      }
      this.stopBgm();
      this.currentTrack = trackName;
      this.bgmStep = 0;

      if (this.unlocked && !this.paused) {
        this.startBgmLoop(trackName);
      }
    }

    startBgmLoop(trackName) {
      this.clearBgmTimer();
      const theme = STAGE_THEMES[trackName];
      if (!theme) return;

      const stepMs = Math.round((60 / theme.tempo) * 500); // Eighth-note feel
      const tick = () => {
        if (this.paused || !this.unlocked || !this.ctx || this.currentTrack !== trackName) return;
        const step = this.bgmStep++;
        const note = theme.melody[step % theme.melody.length];
        if (note) {
          // Soft celesta bell tone
          this.playTone(note, (stepMs / 1000) * 0.9, theme.leadWave, null, 0.42, 0, this.bgmGain);
          // Subtle harmonic shimmer
          this.playTone(note * 2, (stepMs / 1000) * 0.45, 'sine', null, 0.11, 0.01, this.bgmGain);
        }
        if (step % 2 === 0) {
          const bassNote = theme.bass[(step >> 1) % theme.bass.length];
          if (bassNote) {
            this.playTone(bassNote, (stepMs / 1000) * 1.7, theme.padWave, null, 0.32, 0, this.bgmGain);
          }
        }
      };

      tick();
      this.bgmTimer = setInterval(tick, stepMs);
    }

    clearBgmTimer() {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
    }

    stopBgm() {
      this.clearBgmTimer();
      this.currentTrack = null;
    }

    pauseAll() {
      this.paused = true;
      this.clearBgmTimer();
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    }

    resumeAll() {
      this.paused = false;
      if (this.ctx && this.ctx.state === 'suspended' && this.unlocked) {
        this.ctx.resume().catch(() => {});
      }
      if (this.currentTrack && this.unlocked && !this.bgmTimer) {
        this.startBgmLoop(this.currentTrack);
      }
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AudioManager, STAGE_THEMES };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.AudioManager = AudioManager;
})(typeof window !== 'undefined' ? window : globalThis);
