/**
 * LETUL TAROT 시각적 카드 셔플 연출 모듈 (tarot-shuffle.js)
 * - 실제 카드 추첨을 변경하거나 재추첨하지 않고 순수 시각적 연출만 수행합니다.
 * - 4단계 연출:
 *   1) 두 묶음으로 분리 ('두 묶음으로 나누는 중')
 *   2) 한 장씩 교차 ('카드를 한 장씩 교차해 섞는 중')
 *   3) 묶음 교환 ('묶음을 바꾸어 다시 섞는 중')
 *   4) 모아 펼치기 ('당신의 카드를 펼치는 중')
 * - 완료 시 true, 취소/중단 시 false를 반환합니다.
 */

class TarotShuffle {
  constructor({ dialog, stage, phase, progress, sound, reducedMotion = false }) {
    Object.assign(this, { dialog, stage, phase, progress, sound, reducedMotion });
    this.busy = false;
    this.animations = [];
    this.run = 0;
    this.previousFocus = null;
    this.cancelWait = null;

    if (this.dialog) {
      this.dialog.addEventListener("cancel", (e) => {
        e.preventDefault();
        this.cancel();
      });
      const cancelBtn = this.dialog.querySelector("#cancel-shuffle");
      if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
          if (this.sound) this.sound.play("tap", 0.4);
          this.cancel();
        });
      }
    }
  }

  async play(options = {}) {
    if (this.busy || !this.dialog || !this.stage) return false;
    this.busy = true;
    const token = ++this.run;
    this.previousFocus = document.activeElement;

    this.stage.replaceChildren();
    if (this.progress) {
      this.progress.style.width = "0%";
    }
    if (this.phase) {
      this.phase.textContent = "카드를 모으는 중";
    }

    for (let i = 0; i < 18; i++) {
      const card = document.createElement("div");
      card.className = "tl-motion-card";
      card.style.zIndex = String(i);
      card.style.transform = `translate(${i * 0.3}px, ${-i * 0.25}px)`;
      const img = document.createElement("img");
      img.src = "assets/card-back.webp";
      img.onerror = function () {
        this.onerror = null;
        this.src = "assets/card-back.png";
      };
      img.alt = "";
      img.draggable = false;
      card.appendChild(img);
      this.stage.appendChild(card);
    }

    if (!this.dialog.open) {
      try {
        this.dialog.showModal();
      } catch {
        this.dialog.setAttribute("open", "");
      }
    }
    if (this.sound) {
      this.sound.unlock();
    }

    const useReduced = options.reducedMotion === true || this.reducedMotion === true;

    try {
      if (useReduced) {
        if (this.phase) this.phase.textContent = "카드를 준비했어요";
        if (this.sound) this.sound.play("ready", 0.6);
        await this.wait(250, token);
        if (this.progress) this.progress.style.width = "100%";
        return token === this.run;
      }

      // 1단계: 두 묶음으로 분리
      if (this.phase) this.phase.textContent = "두 묶음으로 나누는 중";
      if (this.sound) this.sound.play("shuffle", 1);

      const width = this.stage.clientWidth || 380;
      const isCompactLandscape =
        (typeof window !== "undefined" && window.innerHeight <= 520) ||
        (typeof document !== "undefined" && document.body.classList.contains("mobile-landscape-ui"));
      const yScale = isCompactLandscape ? 0.45 : 1;
      const dx = isCompactLandscape
        ? Math.max(44, Math.min(78, width * 0.19))
        : Math.max(58, Math.min(108, width * 0.24));
      const cards = [...this.stage.children];

      const frames = cards.map((_, i) => {
        const sign = i % 2 ? 1 : -1;
        const layer = Math.floor(i / 2);
        return [
          { offset: 0, transform: `translate(${i * 0.3}px, ${-i * 0.25 * yScale}px) rotate(0deg)` },
          { offset: 0.13, transform: `translate(${sign * dx}px, ${(-20 - layer * 0.6) * yScale}px) rotate(${sign * 10}deg)` },
          { offset: 0.30, transform: `translate(${sign * dx}px, ${(-20 - layer * 0.6) * yScale}px) rotate(${sign * 10}deg)` },
          { offset: 0.31 + i * 0.012, transform: `translate(${(i - 9) * 0.45}px, ${-i * 0.45 * yScale}px) rotate(${sign * 0.5}deg)` },
          { offset: 0.57, transform: `translate(${i * 0.25}px, ${-i * 0.4 * yScale}px) rotate(0deg)` },
          { offset: 0.69, transform: `translate(${i < 9 ? -dx * 0.85 : dx * 0.3}px, ${(i < 9 ? -30 : 12) * yScale}px) rotate(${i < 9 ? -6 : 4}deg)` },
          { offset: 0.84, transform: `translate(${i * 0.3}px, ${-i * 0.3 * yScale}px) rotate(0deg)` },
          { offset: 1, transform: `translate(${(i - 8.5) * Math.min(isCompactLandscape ? 7.2 : 9, width / 37)}px, ${Math.abs(i - 8.5) * 1.4 * yScale}px) rotate(${(i - 8.5) * 2.6}deg)` }
        ];
      });

      this.animations = cards
        .map((c, i) =>
          typeof c.animate === "function"
            ? c.animate(frames[i], { duration: 3500, easing: "ease-in-out", fill: "forwards" })
            : null
        )
        .filter(Boolean);

      if (this.progress && typeof this.progress.animate === "function") {
        const bar = this.progress.animate([{ width: "0%" }, { width: "100%" }], {
          duration: 3500,
          fill: "forwards"
        });
        this.animations.push(bar);
      }

      const phases = [
        [1000, "카드를 한 장씩 교차해 섞는 중"],
        [2100, "묶음을 바꾸어 다시 섞는 중"],
        [2940, "당신의 카드를 펼치는 중"]
      ];

      let elapsed = 0;
      for (const [time, label] of phases) {
        if (!(await this.wait(time - elapsed, token))) return false;
        elapsed = time;
        if (this.phase) this.phase.textContent = label;
        if (this.progress) this.progress.style.width = `${Math.round((time / 3500) * 100)}%`;
      }

      if (!(await this.wait(560, token))) return false;
      if (this.progress) this.progress.style.width = "100%";
      if (this.sound) this.sound.play("ready", 0.6);
      return token === this.run;
    } finally {
      if (token === this.run) {
        this.finish();
      }
    }
  }

  wait(ms, token) {
    return new Promise((resolve) => {
      const id = setTimeout(() => {
        this.cancelWait = null;
        resolve(token === this.run);
      }, ms);
      this.cancelWait = () => {
        clearTimeout(id);
        this.cancelWait = null;
        resolve(false);
      };
    });
  }

  finish() {
    for (const a of this.animations) {
      try {
        a.cancel();
      } catch {}
    }
    this.animations = [];
    this.busy = false;
    if (this.dialog && this.dialog.open) {
      try {
        this.dialog.close();
      } catch {}
    }
    if (this.previousFocus && typeof this.previousFocus.focus === "function") {
      try {
        this.previousFocus.focus();
      } catch {}
    }
  }

  cancel() {
    if (!this.busy) return;
    this.run++;
    if (this.cancelWait) {
      this.cancelWait();
    }
    if (this.sound) {
      this.sound.stopEffects();
    }
    this.finish();
  }
}

if (typeof window !== "undefined") {
  window.TarotShuffle = TarotShuffle;
}
