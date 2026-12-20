(function (root) {
  'use strict';

  const { CONFIG } = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.StarlightGame;

  const { drawRoundedRect, drawStarShape } = (typeof module !== 'undefined' && module.exports)
    ? require('./art.js')
    : root.StarlightGame;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '--:--';
    const totalSec = Math.floor(sec);
    const mins = Math.floor(totalSec / 60);
    const rem = totalSec % 60;
    const tenths = Math.floor((sec - totalSec) * 10);
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}.${tenths}`;
  }

  class UIRenderer {
    constructor(game) {
      this.game = game;
      this.pauseButtonRect = { x: 1168, y: 14, w: 44, h: 44 };
      this.fullscreenButtonRect = { x: 1220, y: 14, w: 44, h: 44 };
    }

    /**
     * Draws an ornate dark-navy pill panel with double brass-gold borders
     * and delicate botanical scroll/star filigree on both ends
     */
    drawOrnateHudPill(ctx, x, y, w, h) {
      ctx.save();
      const r = h * 0.5;

      // Deep translucent midnight-indigo background
      drawRoundedRect(ctx, x, y, w, h, r);
      const bgGrad = ctx.createLinearGradient(x, y, x, y + h);
      bgGrad.addColorStop(0, 'rgba(14, 18, 38, 0.86)');
      bgGrad.addColorStop(1, 'rgba(8, 11, 26, 0.90)');
      ctx.fillStyle = bgGrad;
      ctx.fill();

      // Outer thin brass-gold border
      ctx.strokeStyle = '#d9b566';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Inner hairline brass border
      drawRoundedRect(ctx, x + 3.5, y + 3.5, w - 7, h - 7, r - 3.5);
      ctx.strokeStyle = 'rgba(217, 181, 102, 0.36)';
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Left & Right Botanical Scroll / Star Filigree Ornaments
      const cy = y + h * 0.5;
      for (const side of [-1, 1]) {
        const tipX = side < 0 ? x : x + w;
        ctx.save();
        ctx.translate(tipX, cy);
        ctx.scale(side, 1);

        ctx.strokeStyle = '#e3c173';
        ctx.fillStyle = '#e3c173';
        ctx.lineWidth = 1.4;

        // Tiny diamond finial at outer tip
        ctx.beginPath();
        ctx.moveTo(5, 0);
        ctx.lineTo(1, -3);
        ctx.lineTo(-2, 0);
        ctx.lineTo(1, 3);
        ctx.closePath();
        ctx.fill();

        // Upper & lower curved scroll leaves hugging the pill end
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.quadraticCurveTo(6, -11, 1, -15);
        ctx.moveTo(0, 3);
        ctx.quadraticCurveTo(6, 11, 1, 15);
        ctx.stroke();

        ctx.restore();
      }

      ctx.restore();
    }

    drawHUD(ctx, game) {
      const player = game.player;
      if (!player) return;

      const uiImg = game.art ? game.art.getImg('ui_collectibles') : null;
      ctx.save();

      // =========================================================
      // 1. TOP-LEFT: 3 Hearts Pill (x=22, y=14, w=172, h=44)
      // =========================================================
      this.drawOrnateHudPill(ctx, 22, 14, 172, 44);
      for (let i = 0; i < player.maxHp; i++) {
        const hx = 58 + i * 46;
        const hy = 36;
        const filled = i < player.hp;
        if (uiImg) {
          const sx = filled ? 0 : 64;
          ctx.drawImage(uiImg, sx, 220, 64, 64, hx - 18, hy - 18, 36, 36);
        } else {
          this.drawHeart(ctx, hx, hy, 12, filled);
        }
      }

      // =========================================================
      // 2. TOP-CENTER: Star Gem Counter & Stage Name Pill (x=496, y=14, w=288, h=44)
      // =========================================================
      this.drawOrnateHudPill(ctx, 496, 14, 288, 44);

      if (uiImg) {
        ctx.drawImage(uiImg, 0, 0, 96, 96, 520, 18, 36, 36);
      } else {
        ctx.fillStyle = '#ffe066';
        drawStarShape(ctx, 538, 36, 5, 11, 5, 0);
        ctx.fill();
      }

      ctx.fillStyle = '#fff9eb';
      ctx.font = '600 20px "Georgia", "Pretendard", "Malgun Gothic", serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${game.stageStars}`, 564, 37);

      // Delicate brass diamond divider (─── ✦ ───)
      const divX = 636;
      const divY = 36;
      ctx.strokeStyle = 'rgba(217, 181, 102, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(divX - 18, divY);
      ctx.lineTo(divX + 18, divY);
      ctx.stroke();
      ctx.fillStyle = '#e6c475';
      drawStarShape(ctx, divX, divY, 4, 4.5, 1.8, 0);
      ctx.fill();

      ctx.fillStyle = '#e8dfc8';
      ctx.font = '600 14px "Georgia", "Pretendard", "Malgun Gothic", serif';
      ctx.textAlign = 'right';
      ctx.fillText(`STAGE ${game.currentStageId}`, 756, 37);

      // =========================================================
      // 3. TOP-RIGHT: 3 Lost Letters Status Pill (x=974, y=14, w=178, h=44)
      // =========================================================
      this.drawOrnateHudPill(ctx, 974, 14, 178, 44);
      for (let i = 0; i < 3; i++) {
        const lx = 1015 + i * 48;
        const ly = 36;
        const has = Boolean(game.stageLetters[i]);
        this.drawLetterIcon(ctx, lx, ly, has);
      }

      // =========================================================
      // 4. ACTIVE POWERUP INDICATORS (Below Top-Left Hearts)
      // =========================================================
      let pyOffset = 68;
      if (player.hasCape && player.capeTimer > 0) {
        this.drawOrnateHudPill(ctx, 22, pyOffset, 214, 34);
        ctx.fillStyle = '#ffe588';
        ctx.font = '600 13px "Pretendard", "Malgun Gothic", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`별빛 망토 ${player.capeTimer.toFixed(1)}s`, 38, pyOffset + 17);

        const ratio = Math.max(0, Math.min(1, player.capeTimer / CONFIG.PLAYER.STARLIGHT_CAPE_DURATION));
        drawRoundedRect(ctx, 150, pyOffset + 11, 68, 12, 6);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
        ctx.fill();
        if (ratio > 0) {
          drawRoundedRect(ctx, 150, pyOffset + 11, Math.max(6, 68 * ratio), 12, 6);
          ctx.fillStyle = '#ffd86b';
          ctx.fill();
        }
        pyOffset += 42;
      }

      if (player.hasShield) {
        this.drawOrnateHudPill(ctx, 22, pyOffset, 176, 34);
        ctx.fillStyle = '#b8f7ff';
        ctx.font = '600 13px "Pretendard", "Malgun Gothic", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('달빛 방울 보호막 활성', 38, pyOffset + 17);
      }

      // =========================================================
      // 5. CONTEXTUAL TUTORIAL PROMPT (Subtle bottom pill when in tutorial radius)
      // =========================================================
      if (game.activeTutorialText) {
        ctx.save();
        ctx.font = '600 15px "Pretendard", "Malgun Gothic", sans-serif';
        const textW = Math.max(300, ctx.measureText(game.activeTutorialText).width + 54);
        const bx = (CONFIG.LOGICAL_WIDTH - textW) * 0.5;
        const by = CONFIG.LOGICAL_HEIGHT - 56;

        this.drawOrnateHudPill(ctx, bx, by, textW, 38);
        ctx.fillStyle = '#f5ecd4';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(game.activeTutorialText, CONFIG.LOGICAL_WIDTH * 0.5, by + 19);
        ctx.restore();
      }

      // =========================================================
      // 6. COMPACT, FADING STAGE ENTRY / CHECKPOINT RIBBON
      // Appears briefly and fades out cleanly without blocking the middle of the screen!
      // =========================================================
      if (game.bannerTimer > 0 && game.bannerText) {
        const alpha = Math.min(1, game.bannerTimer * 1.8);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = '600 15px "Pretendard", "Malgun Gothic", sans-serif';
        const bw = Math.max(240, ctx.measureText(game.bannerText).width + 56);
        const bh = 34;
        const bx = (CONFIG.LOGICAL_WIDTH - bw) * 0.5;
        const by = 68;

        this.drawOrnateHudPill(ctx, bx, by, bw, bh);
        ctx.fillStyle = '#ffe89e';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(game.bannerText, CONFIG.LOGICAL_WIDTH * 0.5, by + bh * 0.5);
        ctx.restore();
      }

      // =========================================================
      // 7. STAGE 3 INTERMEDIATE CONSTELLATION & STAGE 8 GRAND FINALE
      // =========================================================
      if (game.currentStageId === 3 && game.player && game.player.state === 'clear') {
        this.drawSkyConstellation(ctx, game.player.clearTimer);
      } else if (game.currentStageId === 8 && ((game.player && game.player.state === 'clear') || game.mode === 'ending')) {
        const timer = game.mode === 'ending' ? 2.5 + game.elapsedTime * 0.4 : game.player.clearTimer;
        this.drawCentralSpireFinale(ctx, timer);
      }

      ctx.restore();
    }

    drawHeart(ctx, cx, cy, size, filled) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      ctx.moveTo(0, size * 0.35);
      ctx.bezierCurveTo(-size * 0.9, -size * 0.3, -size * 0.5, -size * 0.95, 0, -size * 0.35);
      ctx.bezierCurveTo(size * 0.5, -size * 0.95, size * 0.9, -size * 0.3, 0, size * 0.35);
      ctx.closePath();

      ctx.fillStyle = filled ? '#ff5e7e' : 'rgba(90, 75, 115, 0.55)';
      ctx.strokeStyle = '#241734';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    drawLetterIcon(ctx, cx, cy, collected) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = collected ? 'rgba(255, 244, 210, 0.92)' : 'rgba(32, 36, 62, 0.55)';
      ctx.strokeStyle = collected ? '#f2c968' : 'rgba(165, 152, 195, 0.45)';
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, -13, -9, 26, 18, 3);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-12, -8);
      ctx.lineTo(0, 2);
      ctx.lineTo(12, -8);
      ctx.stroke();

      if (collected) {
        ctx.fillStyle = '#d9385a';
        ctx.beginPath();
        ctx.arc(0, 2, 3.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawSkyConstellation(ctx, timer) {
      const progress = Math.min(1, timer / 1.4);
      const pts = [
        { x: 460, y: 170 },
        { x: 540, y: 120 },
        { x: 640, y: 145 },
        { x: 740, y: 105 },
        { x: 830, y: 155 },
        { x: 760, y: 220 },
        { x: 620, y: 215 }
      ];

      ctx.save();
      ctx.strokeStyle = `rgba(255, 232, 135, ${(0.85 * progress).toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      const maxEdges = Math.floor(progress * pts.length);
      for (let i = 0; i <= maxEdges && i < pts.length; i++) {
        const p = pts[i];
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      if (progress >= 0.95) {
        ctx.lineTo(pts[0].x, pts[0].y);
      }
      ctx.stroke();

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        ctx.fillStyle = '#fff5b8';
        drawStarShape(ctx, p.x, p.y, 4, 9, 4, timer * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    /**
     * Stage 8 Grand Finale Sequence:
     * 1. Central Postal Spire windows light up sequentially from bottom to top.
     * 2. Golden constellation connecting all 8 islands appears across the dawn sky.
     */
    drawCentralSpireFinale(ctx, timer) {
      ctx.save();
      const winProgress = Math.min(1, timer / 1.0);
      const constProgress = Math.max(0, Math.min(1, (timer - 0.35) / 1.15));

      // 1. Central Spire arched windows lighting up from bottom to top
      const spireX = 960;
      const tiers = [
        { y: 265, w: 18, h: 34 },
        { y: 215, w: 16, h: 32 },
        { y: 165, w: 15, h: 30 },
        { y: 115, w: 14, h: 28 }
      ];
      for (let t = 0; t < tiers.length; t++) {
        const threshold = t / tiers.length;
        if (winProgress > threshold) {
          const alpha = Math.min(1, (winProgress - threshold) * 4);
          const tr = tiers[t];
          for (const dx of [-24, 0, 24]) {
            const wx = spireX + dx;
            const wy = tr.y;
            const glow = ctx.createRadialGradient(wx, wy, 2, wx, wy, 26);
            glow.addColorStop(0, `rgba(255, 236, 150, ${(0.85 * alpha).toFixed(2)})`);
            glow.addColorStop(1, 'rgba(255, 200, 90, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(wx, wy, 26, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(255, 248, 205, ${(0.92 * alpha).toFixed(2)})`;
            drawRoundedRect(ctx, wx - tr.w * 0.5, wy - tr.h * 0.5, tr.w, tr.h, tr.w * 0.5);
            ctx.fill();
          }
        }
      }

      // 2. 8-Island Grand Constellation across the dawn sky
      if (constProgress > 0) {
        const islandStars = [
          { x: 180, y: 210, name: '새벽 구름정원' },
          { x: 295, y: 150, name: '달빛 온실' },
          { x: 420, y: 185, name: '별비 우편탑' },
          { x: 545, y: 125, name: '바람꽃 회랑' },
          { x: 675, y: 170, name: '수정빛 정원' },
          { x: 790, y: 115, name: '시계 우체국' },
          { x: 905, y: 155, name: '오로라 설원' },
          { x: 1030, y: 95, name: '중앙 우편탑' }
        ];

        ctx.strokeStyle = `rgba(255, 232, 135, ${(0.88 * constProgress).toFixed(2)})`;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        const maxIdx = Math.floor(constProgress * (islandStars.length - 1));
        for (let i = 0; i <= maxIdx + 1 && i < islandStars.length; i++) {
          const pt = islandStars[i];
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        for (let i = 0; i < islandStars.length; i++) {
          if (constProgress >= i / islandStars.length) {
            const pt = islandStars[i];
            ctx.fillStyle = '#fff6c2';
            drawStarShape(ctx, pt.x, pt.y, 4, i === 7 ? 12 : 8.5, i === 7 ? 5 : 3.5, timer * 1.6 + i);
            ctx.fill();
          }
        }
      }

      ctx.restore();
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UIRenderer, formatTime };
  }
  root.StarlightGame = root.StarlightGame || {};
  Object.assign(root.StarlightGame, { UIRenderer, formatTime });
})(typeof window !== 'undefined' ? window : globalThis);
