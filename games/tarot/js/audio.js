/**
 * LETUL TAROT 로컬 MP3 사운드 매니저 (audio.js / tarot-sound.js)
 * - 첨부된 7종 MP3 사용:
 *   shuffle.mp3 (카드 섞기), flip.mp3 (뒤집기), select.mp3 (선택 확인),
 *   reveal.mp3 (마지막 카드 선택 완료), ready.mp3 (셔플 완료), tap.mp3 (버튼 조작),
 *   ambient-loop.mp3 (배경음악 48초 루프)
 * - 기존 합성음(Web Audio 신디사이저) 완전 제거로 중복 재생 원천 차단
 * - 배경음악(기본 22%)과 효과음(기본 65%) 볼륨 분리 조절, 음소거 및 localStorage('letul-ui-sound-v1') 저장
 * - 첫 사용자 조작 이후에만 배경음악 시작, 백그라운드(document.hidden) 전환 시 일시 정지
 * - 단일 배경음악 인스턴스 유지 및 부드러운 페이드인 적용
 */

class TarotSound {
  constructor(base = "assets/audio/") {
    this.base = base;
    this.enabled = true;
    this.musicVolume = 0.22;
    this.effectsVolume = 0.65;
    this.active = new Set();

    // 단일 배경음악 인스턴스 (화면 이동/재시작 시에도 인스턴스가 늘어나지 않음)
    this.music = new Audio(base + "ambient-loop.mp3");
    this.music.loop = true;
    this.music.preload = "auto";

    this.unlocked = false;
    this.wantMusic = false;
    this._fadeTimer = null;

    this.pool = {};
    for (const name of ["shuffle", "flip", "select", "reveal", "ready", "tap"]) {
      const audio = new Audio(base + name + ".mp3");
      audio.preload = "auto";
      this.pool[name] = audio;
    }

    try {
      const saved = JSON.parse(localStorage.getItem("letul-ui-sound-v1") || "null");
      if (saved && typeof saved === "object") {
        this.enabled = saved.enabled !== false;
        const m = Number(saved.music);
        const e = Number(saved.effects);
        this.musicVolume = Number.isFinite(m) ? Math.max(0, Math.min(1, m)) : 0.22;
        this.effectsVolume = Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0.65;
      }
    } catch {}

    this.music.volume = this.musicVolume;

    // 루프 경계에서 갑작스러운 볼륨 튐 방지
    this.music.addEventListener("timeupdate", () => {
      if (!this.enabled || this.music.paused || this._fadeTimer) return;
      const dur = this.music.duration;
      const cur = this.music.currentTime;
      if (Number.isFinite(dur) && dur > 1) {
        if (dur - cur < 0.35) {
          this.music.volume = Math.max(0, this.musicVolume * ((dur - cur) / 0.35));
        } else if (cur < 0.35) {
          this.music.volume = Math.min(this.musicVolume, this.musicVolume * (0.3 + (cur / 0.35) * 0.7));
        } else if (Math.abs(this.music.volume - this.musicVolume) > 0.01) {
          this.music.volume = this.musicVolume;
        }
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.pauseForBackground();
      } else {
        this.resumeFromBackground();
      }
    });

    window.addEventListener("pagehide", () => {
      this.pauseForBackground();
    });

    window.addEventListener("beforeunload", () => {
      this.destroy();
    });
  }

  pauseForBackground() {
    this._clearFade();
    this.music.pause();
    this.stopEffects();
  }

  resumeFromBackground() {
    try {
      const saved = JSON.parse(localStorage.getItem("letul-ui-sound-v1") || "null");
      if (saved && typeof saved === "object") {
        this.enabled = saved.enabled !== false;
        const m = Number(saved.music);
        const e = Number(saved.effects);
        if (Number.isFinite(m)) this.musicVolume = Math.max(0, Math.min(1, m));
        if (Number.isFinite(e)) this.effectsVolume = Math.max(0, Math.min(1, e));
      }
    } catch {}
    this.music.volume = this.musicVolume;
    if (this.enabled && this.wantMusic && this.unlocked && !document.hidden) {
      this._startMusicSmoothly();
    }
  }

  _clearFade() {
    if (this._fadeTimer) {
      clearInterval(this._fadeTimer);
      this._fadeTimer = null;
    }
  }

  _startMusicSmoothly() {
    if (!this.enabled || !this.unlocked || !this.wantMusic || document.hidden) return;
    if (!this.music.paused) {
      this.music.volume = this.musicVolume;
      return;
    }
    this._clearFade();
    const target = this.musicVolume;
    this.music.volume = Math.min(target, 0.02);
    const playPromise = this.music.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          let step = 0;
          const totalSteps = 8;
          this._fadeTimer = setInterval(() => {
            step++;
            if (!this.enabled || this.music.paused || step >= totalSteps) {
              this.music.volume = this.musicVolume;
              this._clearFade();
              return;
            }
            this.music.volume = Math.min(this.musicVolume, (this.musicVolume * step) / totalSteps);
          }, 35);
        })
        .catch(() => {
          this._clearFade();
        });
    }
  }

  save() {
    try {
      localStorage.setItem(
        "letul-ui-sound-v1",
        JSON.stringify({
          enabled: this.enabled,
          music: this.musicVolume,
          effects: this.effectsVolume
        })
      );
    } catch {}
  }

  unlock() {
    this.unlocked = true;
    this.wantMusic = true;
    if (this.enabled && !document.hidden) {
      this._startMusicSmoothly();
    }
  }

  play(name, volume = 1) {
    if (!this.enabled || !this.unlocked || document.hidden || !this.pool[name]) return null;
    if (this.effectsVolume <= 0) return null;
    const a = this.pool[name].cloneNode();
    a.volume = Math.max(0, Math.min(1, this.effectsVolume * volume));
    this.active.add(a);
    const cleanup = () => this.active.delete(a);
    a.onended = cleanup;
    a.onerror = cleanup;
    a.play().catch(cleanup);
    return a;
  }

  stopEffects() {
    for (const a of this.active) {
      try {
        a.pause();
        a.currentTime = 0;
      } catch {}
    }
    this.active.clear();
  }

  setEnabled(v) {
    this.enabled = Boolean(v);
    if (!this.enabled) {
      this._clearFade();
      this.music.pause();
      this.stopEffects();
    } else if (this.unlocked && this.wantMusic && !document.hidden) {
      this._startMusicSmoothly();
    }
    this.save();
  }

  setVolumes(m, e) {
    const nextM = Number(m);
    const nextE = Number(e);
    if (Number.isFinite(nextM)) {
      this.musicVolume = Math.max(0, Math.min(1, nextM));
    }
    if (Number.isFinite(nextE)) {
      this.effectsVolume = Math.max(0, Math.min(1, nextE));
    }
    this._clearFade();
    this.music.volume = this.musicVolume;
    this.save();
  }

  toggleMute() {
    this.setEnabled(!this.enabled);
    if (this.enabled) {
      this.unlock();
    }
    return !this.enabled;
  }

  destroy() {
    this.wantMusic = false;
    this._clearFade();
    this.music.pause();
    this.stopEffects();
  }

  // 기존 코드 호출 호환용 래퍼 (중복 합성음 없이 단일 MP3로만 연결)
  playButtonPress() {
    this.unlock();
    return this.play("tap", 0.45);
  }

  playShuffle() {
    this.unlock();
    return this.play("shuffle", 1);
  }

  playCardFlip() {
    this.unlock();
    return this.play("flip", 0.8);
  }

  playCardSelect() {
    this.unlock();
    return this.play("select", 0.35);
  }

  playCardDraw() {
    this.unlock();
    return this.play("flip", 0.8);
  }

  playReady() {
    this.unlock();
    return this.play("ready", 0.65);
  }

  playCompleteChord() {
    this.unlock();
    return this.play("reveal", 0.55);
  }

  startAmbientBgm() {
    this.unlock();
  }

  stopAmbientBgm() {
    this._clearFade();
    this.music.pause();
  }
}

const mysticAudio = new TarotSound("assets/audio/");
if (typeof window !== "undefined") {
  window.TarotSound = TarotSound;
  window.tarotSound = mysticAudio;
  window.mysticAudio = mysticAudio;
}
