(function (root) {
  'use strict';

  const { CONFIG } = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.StarlightGame;

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawStarShape(ctx, cx, cy, spikes, outerR, innerR, rotation = 0) {
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = (i % 2 === 0) ? outerR : innerR;
      const angle = rotation + (i * Math.PI) / spikes - Math.PI * 0.5;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  class ArtRenderer {
    constructor(assets) {
      this.assets = assets || null;
      this.starsBg = [];
      for (let i = 0; i < 65; i++) {
        this.starsBg.push({
          x: (i * 197.3) % 1280,
          y: (i * 83.7) % 340,
          r: 0.6 + (i % 4) * 0.45,
          phase: i * 0.9
        });
      }
    }

    setAssets(assets) {
      this.assets = assets;
    }

    getImg(key) {
      return this.assets ? this.assets.get(key) : null;
    }

    /**
     * Renders the multi-layer parallax background with genuine painted illustrations:
     * - Layer 1 (0.05x): Deep night sky, cratered Moon with halo, varied stars
     * - Layer 2 (0.15x): Distant Conservatory Dome, Viaduct Bridge & Gothic Spire in mist
     * - Layer 3 (0.35x): Midground Victorian Greenhouse Facade with warm golden arched windows & palms
     * - Layer 4 (0.65x): Near atmospheric mist & floating botanical spores
     */
    drawParallaxBackground(ctx, theme, camX, camY, time) {
      const W = CONFIG.LOGICAL_WIDTH;
      const H = CONFIG.LOGICAL_HEIGHT;

      const paintedMap = {
        dawn: 'painted_bg_dawn',
        greenhouse: 'painted_bg_greenhouse',
        tower: 'painted_bg_tower',
        wind: 'painted_bg_wind',
        water: 'painted_bg_water',
        clock: 'painted_bg_clock',
        snow: 'painted_bg_snow',
        central: 'painted_bg_central'
      };
      const skyKey = theme === 'dawn' ? 'sky_moon_dawn' : (theme === 'tower' ? 'sky_moon_tower' : 'sky_moon_greenhouse');
      const paintedKey = paintedMap[theme] || 'painted_bg_greenhouse';
      const farKey = theme === 'dawn' ? 'bg_far_dawn' : (theme === 'tower' ? 'bg_far_tower' : 'bg_far_greenhouse');
      const midKey = theme === 'dawn' ? 'bg_mid_dawn' : (theme === 'tower' ? 'bg_mid_tower' : 'bg_mid_greenhouse');

      const skyImg = this.getImg(skyKey);
      const paintedImg = this.getImg(paintedKey);
      const farImg = this.getImg(farKey);
      const midImg = this.getImg(midKey);

      // =========================================================
      // LAYER 1: Far Sky & Moon (0.05x scroll)
      // =========================================================
      if (skyImg) {
        ctx.drawImage(skyImg, 0, 0, W, H);
      } else {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
        skyGrad.addColorStop(0, '#091021');
        skyGrad.addColorStop(1, '#243f63');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);
      }

      // Subtle twinkling on upper sky stars
      for (let i = 0; i < this.starsBg.length; i++) {
        const st = this.starsBg[i];
        const sx = ((st.x - camX * 0.05) % W + W) % W;
        const alpha = 0.20 + 0.55 * (0.5 + 0.5 * Math.sin(time * 2.0 + st.phase));
        ctx.fillStyle = `rgba(255, 250, 230, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // =========================================================
      // LAYER 2 & 3: Multi-Plane Parallax using Hand-Painted Illustrations
      // =========================================================
      if (paintedImg) {
        // Plane A (0.12x parallax): Distant Sky, Architecture & Horizon
        const pScroll = (camX * 0.12) % (W * 2);
        const baseOffset = -pScroll;
        ctx.save();
        for (let tile = -1; tile <= 2; tile++) {
          const tx = baseOffset + tile * W;
          if (tx + W < 0 || tx > W) continue;
          const flip = Math.abs(tile) % 2 === 1;
          ctx.save();
          if (flip) {
            ctx.translate(tx + W, 0);
            ctx.scale(-1, 1);
            ctx.drawImage(paintedImg, 0, 0, W, H);
          } else {
            ctx.drawImage(paintedImg, tx, 0, W, H);
          }
          ctx.restore();
        }
        ctx.restore();

        // Plane B (0.35x parallax): Theme-Specific Midground Architectural Accents
        const midPeriod = 1480;
        const midScroll = -((camX * 0.35) % midPeriod);
        ctx.save();
        for (let i = -1; i <= 1; i++) {
          const mx = midScroll + i * midPeriod;
          if (theme === 'clock') {
            // Stage 6: Purely decorative rotating brass clockwork gears in midground (no physics collision!)
            this.drawDecorativeClockGear(ctx, mx + 420, 250, 74, time * 0.35, 'rgba(215, 165, 85, 0.24)');
            this.drawDecorativeClockGear(ctx, mx + 530, 310, 48, -time * 0.54, 'rgba(185, 135, 65, 0.22)');
            this.drawDecorativeClockGear(ctx, mx + 1080, 220, 86, -time * 0.28, 'rgba(215, 165, 85, 0.20)');
          } else {
            // Wrought-iron garden arch on the right midground
            const ax = mx + 1155;
            const ay = 420;
            const ar = 104;
            ctx.strokeStyle = theme === 'wind' ? 'rgba(45, 88, 105, 0.45)' : 'rgba(28, 44, 68, 0.78)';
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.arc(ax, ay, ar, Math.PI, 0);
            ctx.stroke();
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(ax, ay, ar - 10, Math.PI, 0);
            ctx.stroke();
            ctx.lineWidth = 1.8;
            for (let px = ax - ar + 16; px <= ax + ar - 16; px += 16) {
              const dx = px - ax;
              const topY = ay - Math.sqrt(Math.max(0, (ar - 10) * (ar - 10) - dx * dx));
              ctx.beginPath();
              ctx.moveTo(px, topY);
              ctx.lineTo(px, 550);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      } else {
        if (farImg) {
          const farScroll = -((camX * 0.15) % 1600);
          ctx.drawImage(farImg, farScroll, 60, W, 640);
          ctx.drawImage(farImg, farScroll + 1600, 60, W, 640);
        }
        if (midImg) {
          const midPeriod = 1560;
          const midScroll = -((camX * 0.35) % midPeriod);
          for (let i = -1; i <= 1; i++) {
            ctx.drawImage(midImg, midScroll + i * midPeriod, 0, W, H);
          }
        }
      }

      // Atmospheric depth veil so background contrast never competes with Lumi, enemies, or platforms!
      const veil = ctx.createLinearGradient(0, 0, 0, H);
      if (theme === 'wind') {
        veil.addColorStop(0.0, 'rgba(12, 32, 48, 0.05)');
        veil.addColorStop(0.65, 'rgba(16, 36, 54, 0.14)');
        veil.addColorStop(1.0, 'rgba(14, 28, 46, 0.26)');
      } else {
        veil.addColorStop(0.0, 'rgba(8, 12, 26, 0.10)');
        veil.addColorStop(0.65, 'rgba(12, 18, 38, 0.22)');
        veil.addColorStop(1.0, 'rgba(10, 15, 32, 0.36)');
      }
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, W, H);

      // Layer 4 (0.65x parallax): Theme-specific subtle atmospheric motes
      const moteOffset = -(camX * 0.65) % 420;
      for (let i = -1; i < 4; i++) {
        const nx = moteOffset + i * 420;
        const moteX = nx + 160 + Math.sin(time * 1.2 + i * 2.1) * 32;
        const moteY = 440 + Math.cos(time * 0.9 + i * 1.7) * 38;
        const mGlow = ctx.createRadialGradient(moteX, moteY, 0.5, moteX, moteY, 8);
        if (theme === 'water') {
          mGlow.addColorStop(0, 'rgba(135, 250, 240, 0.72)');
          mGlow.addColorStop(1, 'rgba(135, 250, 240, 0)');
        } else if (theme === 'snow') {
          mGlow.addColorStop(0, 'rgba(220, 245, 255, 0.65)');
          mGlow.addColorStop(1, 'rgba(220, 245, 255, 0)');
        } else {
          mGlow.addColorStop(0, 'rgba(255, 244, 190, 0.75)');
          mGlow.addColorStop(1, 'rgba(255, 244, 190, 0)');
        }
        ctx.fillStyle = mGlow;
        ctx.beginPath();
        ctx.arc(moteX, moteY, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawDecorativeClockGear(ctx, cx, cy, radius, angle, color) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      const teeth = 12;
      for (let t = 0; t < teeth; t++) {
        const a = (t / teeth) * Math.PI * 2;
        ctx.save();
        ctx.rotate(a);
        ctx.fillRect(-5, -radius, 10, radius * 0.24);
        if (t % 3 === 0) {
          ctx.fillRect(-3, -radius * 0.78, 6, radius * 0.50);
        }
        ctx.restore();
      }
      ctx.restore();
    }

    /**
     * Draws world-anchored background botanical props & wrought-iron streetlamps behind terrain
     */
    drawWorldProps(ctx, level, time) {
      if (!level || !level.platforms) return;
      const propsImg = this.getImg('props_atlas');

      for (let i = 0; i < level.platforms.length; i++) {
        const p = level.platforms[i];
        if (p.oneWay || p.style === 'secret_interior') continue;

        // Giant White Moonflowers & Ornate Streetlamps behind raised stone parapets & wide garden terraces
        if (propsImg) {
          if (p.x === 0 && p.width >= 800) {
            // Ornate streetlamp beside the left parapet (x=292, y=660) like the reference image!
            this.drawPostalLamp(ctx, 292, p.y, time);
          } else if (p.x === 1090) {
            // Ornate streetlamp on the right terrace before the Spiky Chestnut Burr (x=1152, y=600) like the reference image!
            this.drawPostalLamp(ctx, 1152, p.y, time);
          } else if (p.width >= 380) {
            this.drawPostalLamp(ctx, p.x + 82, p.y, time);
            if (p.width >= 460 && p.x > 1600) {
              ctx.drawImage(propsImg, 0, 0, 340, 420, p.x + p.width - 240, p.y - 295, 220, 275);
            }
          }
        } else if (p.width >= 180) {
          this.drawPostalLamp(ctx, p.x + 68, p.y, time);
        }
      }
    }

    drawPostalLamp(ctx, x, y, time) {
      const propsImg = this.getImg('props_atlas');
      ctx.save();

      // Warm golden light reflection pool on the stone floor right beneath the lamp
      const pulse = 0.92 + 0.08 * Math.sin(time * 3.2 + x * 0.03);
      const floorGlow = ctx.createRadialGradient(x, y + 2, 4, x, y + 2, 68 * pulse);
      floorGlow.addColorStop(0.0, 'rgba(255, 215, 110, 0.45)');
      floorGlow.addColorStop(0.5, 'rgba(240, 165, 65, 0.18)');
      floorGlow.addColorStop(1.0, 'rgba(240, 165, 65, 0)');
      ctx.fillStyle = floorGlow;
      ctx.beginPath();
      ctx.ellipse(x, y + 2, 68 * pulse, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      if (propsImg) {
        // Draw ornate wrought-iron streetlamp sprite from props_atlas (350, 0, 160, 280)
        const dw = 92;
        const dh = 160;
        ctx.drawImage(propsImg, 350, 0, 160, 280, x - dw * 0.5, y - dh + 9, dw, dh);
      } else {
        ctx.fillStyle = '#ffe588';
        ctx.beginPath();
        ctx.arc(x, y - 70, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawGlowingFoliage(ctx, x, y, theme, time) {
      const propsImg = this.getImg('props_atlas');
      if (propsImg) {
        ctx.drawImage(propsImg, 0, 0, 340, 420, x - 60, y - 165, 140, 175);
      }
    }

    /**
     * Draws terrain platforms as detailed carved stone viaducts, ashlar masonry,
     * gothic relief parapets, moss/flower ledges, and volumetric cumulus clouds!
     * Preserves 100% of physical collision coordinates (p.x, p.y, p.width, p.height).
     */
    drawPlatform(ctx, p, time) {
      if (p.isActive && !p.isActive() && p.type !== 'crumbling_platform') return;

      ctx.save();
      const drawX = p.x + (p.shakeX || 0);
      const drawY = p.y + (p.fallOffsetY || 0);
      const w = p.width;
      const h = p.height;

      if (p.type === 'crumbling_platform' && p.state === 'fallen') {
        ctx.globalAlpha = Math.max(0, 1 - p.fallOffsetY / 90);
      }

      const cloudImg = this.getImg('cloud_platform');
      const terrainImg = this.getImg('terrain_atlas');

      // =========================================================
      // 1. VOLUMETRIC CUMULUS CLOUD PLATFORM
      // =========================================================
      if (p.style === 'cloud') {
        if (cloudImg) {
          // Align the cloud's top landing plane to y = drawY
          const padX = 18;
          const renderH = Math.max(54, h + 30);
          ctx.drawImage(
            cloudImg,
            0, 0, 320, 120,
            drawX - padX, drawY - 12,
            w + padX * 2, renderH
          );
        } else {
          ctx.fillStyle = '#f5effa';
          drawRoundedRect(ctx, drawX, drawY, w, h, 12);
          ctx.fill();
        }
        ctx.restore();
        return;
      }

      // =========================================================
      // 2. WOODEN POSTAL BRIDGE OR CLOCKWORK BRASS PLATFORM
      // =========================================================
      if (p.style === 'wood' || p.style === 'clock_brass') {
        const isBrass = p.style === 'clock_brass';
        const wGrad = ctx.createLinearGradient(0, drawY, 0, drawY + h);
        if (isBrass) {
          wGrad.addColorStop(0, '#d8a852');
          wGrad.addColorStop(0.45, '#8c5e26');
          wGrad.addColorStop(1, '#3d2510');
        } else {
          wGrad.addColorStop(0, '#8c5a3c');
          wGrad.addColorStop(0.4, '#5e3a26');
          wGrad.addColorStop(1, '#2e1b12');
        }
        ctx.fillStyle = wGrad;
        ctx.strokeStyle = '#17101c';
        ctx.lineWidth = 2.5;
        drawRoundedRect(ctx, drawX, drawY, w, h, 6);
        ctx.fill();
        ctx.stroke();

        // Top highlight & brass rivets
        ctx.strokeStyle = isBrass ? 'rgba(255, 240, 180, 0.85)' : 'rgba(215, 175, 125, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(drawX + 6, drawY + 2);
        ctx.lineTo(drawX + w - 6, drawY + 2);
        ctx.stroke();

        if (isBrass) {
          ctx.fillStyle = '#ffe596';
          for (let rx = drawX + 12; rx < drawX + w - 8; rx += 28) {
            ctx.beginPath();
            ctx.arc(rx, drawY + h * 0.5, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
        return;
      }

      // =========================================================
      // 2.5. TRANSLUCENT AURORA ICE PLATFORM (STAGE 7)
      // =========================================================
      if (p.style === 'ice' || p.isIce) {
        ctx.save();
        ctx.beginPath();
        drawRoundedRect(ctx, drawX, drawY, w, Math.min(h, 48), 8);
        const iceGrad = ctx.createLinearGradient(0, drawY, 0, drawY + Math.min(h, 48));
        iceGrad.addColorStop(0.0, '#d9fcff');
        iceGrad.addColorStop(0.35, '#7de2f5');
        iceGrad.addColorStop(0.85, '#3b8db5');
        iceGrad.addColorStop(1.0, '#225278');
        ctx.fillStyle = iceGrad;
        ctx.fill();
        ctx.strokeStyle = '#183754';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Diagonal crystal specular sheen
        ctx.save();
        ctx.clip();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
        for (let ix = drawX + 16; ix < drawX + w - 20; ix += 64) {
          ctx.beginPath();
          ctx.moveTo(ix, drawY);
          ctx.lineTo(ix + 18, drawY);
          ctx.lineTo(ix - 8, drawY + 48);
          ctx.lineTo(ix - 26, drawY + 48);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Crisp frost top rim
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(drawX + 3, drawY, w - 6, 3.5);
        ctx.restore();
        ctx.restore();
        return;
      }

      // =========================================================
      // 3. CRUMBLING STONE OR SNOW LEDGE
      // =========================================================
      if (p.type === 'crumbling_platform') {
        const warn = p.state === 'warning';
        const isSnow = p.style === 'snow';
        if (isSnow) {
          const sGrad = ctx.createLinearGradient(0, drawY, 0, drawY + h);
          sGrad.addColorStop(0.0, warn ? '#ffd6de' : '#f4fbff');
          sGrad.addColorStop(0.45, warn ? '#e09bb0' : '#bfdcf0');
          sGrad.addColorStop(1.0, '#4d6b8c');
          ctx.fillStyle = sGrad;
          ctx.strokeStyle = '#1e2f47';
          ctx.lineWidth = 2.2;
          drawRoundedRect(ctx, drawX, drawY, w, h, 8);
          ctx.fill();
          ctx.stroke();

          // Visible fracture lines & snow powder warning when stepped on
          if (warn) {
            ctx.strokeStyle = '#2d4263';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.moveTo(drawX + w * 0.3, drawY + 2);
            ctx.lineTo(drawX + w * 0.36, drawY + h * 0.55);
            ctx.lineTo(drawX + w * 0.28, drawY + h - 2);
            ctx.moveTo(drawX + w * 0.68, drawY + 2);
            ctx.lineTo(drawX + w * 0.62, drawY + h * 0.6);
            ctx.lineTo(drawX + w * 0.72, drawY + h - 2);
            ctx.stroke();
          }
          ctx.restore();
          return;
        }
        if (terrainImg) {
          ctx.save();
          ctx.beginPath();
          drawRoundedRect(ctx, drawX, drawY, w, h, 6);
          ctx.clip();
          ctx.drawImage(terrainImg, 0, 0, Math.min(512, w * 2), 90, drawX, drawY, w, h);
          if (warn) {
            ctx.fillStyle = 'rgba(255, 95, 110, 0.42)';
            ctx.fillRect(drawX, drawY, w, h);
          }
          ctx.restore();
        } else {
          ctx.fillStyle = warn ? '#d96b70' : '#574a78';
          drawRoundedRect(ctx, drawX, drawY, w, h, 6);
          ctx.fill();
        }
        ctx.strokeStyle = warn ? '#ff9aa2' : '#8ea2cc';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(drawX + 4, drawY + 1.5);
        ctx.lineTo(drawX + w - 4, drawY + 1.5);
        ctx.stroke();
        ctx.restore();
        return;
      }

      // =========================================================
      // 4. CARVED STONE ARCHITECTURE (VIADUCT BRIDGES, PIERS & PARAPETS)
      // =========================================================
      ctx.save();
      ctx.beginPath();
      ctx.rect(drawX, drawY, w, h);
      ctx.clip();

      if (terrainImg) {
        // 4a. Tile the hand-painted Ashlar Stone Masonry across the body
        const tileW = 256;
        const tileH = 140;
        for (let ty = drawY; ty < drawY + h; ty += tileH) {
          const rowIdx = Math.floor((ty - drawY) / tileH);
          const xShift = (rowIdx % 2 === 1) ? 96 : 0;
          for (let tx = drawX - xShift; tx < drawX + w; tx += tileW) {
            ctx.drawImage(terrainImg, 0, 0, 512, 256, tx, ty, tileW, tileH);
          }
        }

        // 4b. For wide walkways (w >= 320, h >= 200), carve Vaulted Stone Viaduct Arches underneath!
        if (w >= 320 && h >= 200 && p.style !== 'secret_interior') {
          const deckThickness = 38;
          const archBayW = 196;
          const archBayH = 220;
          const numArches = Math.max(1, Math.floor((w - 40) / archBayW));
          const startArchX = drawX + (w - numArches * archBayW) * 0.5;

          for (let a = 0; a < numArches; a++) {
            const ax = startArchX + a * archBayW;
            ctx.drawImage(terrainImg, 0, 270, 256, 260, ax, drawY + deckThickness, archBayW, archBayH);
          }

          // Moulded stone stringcourse ledge separating the upper bridge deck from the arches
          const stringGrad = ctx.createLinearGradient(0, drawY + deckThickness - 8, 0, drawY + deckThickness + 6);
          stringGrad.addColorStop(0, '#6c7da6');
          stringGrad.addColorStop(0.5, '#3b4666');
          stringGrad.addColorStop(1, '#121626');
          ctx.fillStyle = stringGrad;
          ctx.fillRect(drawX, drawY + deckThickness - 6, w, 10);
        }

        // 4c. For raised stone parapet blocks (h < 200) or narrow stone piers (w < 320), add Carved Gothic Frieze Panels!
        if (w >= 100 && (h < 200 || w < 320) && p.style !== 'secret_interior') {
          const panelW = Math.min(w - 20, 180);
          const panelH = Math.min(h - 26, 62);
          if (panelW >= 70 && panelH >= 32) {
            const px = drawX + (w - panelW) * 0.5;
            const py = drawY + 20;
            ctx.drawImage(terrainImg, 520, 0, 240, 120, px, py, panelW, panelH);
          }
        }

        // 4d. Vertical depth shading & ambient occlusion along left/right/bottom edges
        const vertShade = ctx.createLinearGradient(0, drawY, 0, drawY + Math.min(h, 260));
        vertShade.addColorStop(0.0, 'rgba(18, 24, 42, 0)');
        vertShade.addColorStop(0.65, 'rgba(10, 14, 28, 0.25)');
        vertShade.addColorStop(1.0, 'rgba(6, 8, 18, 0.68)');
        ctx.fillStyle = vertShade;
        ctx.fillRect(drawX, drawY, w, h);

        // Left & right chiseled stone edge bevels
        ctx.strokeStyle = 'rgba(165, 188, 230, 0.35)';
        ctx.lineWidth = 3;
        ctx.strokeRect(drawX + 1.5, drawY + 1.5, w - 3, h - 3);
        ctx.strokeStyle = '#0e1220';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(drawX, drawY, w, h);

        // 4e. Overhanging Carved Stone Top Slab Cornice (y = drawY..drawY+20)
        for (let sx = drawX; sx < drawX + w; sx += 240) {
          const sw = Math.min(240, drawX + w - sx);
          ctx.drawImage(terrainImg, 520, 135, sw * 2, 28, sx, drawY, sw, 18);
        }
      } else {
        ctx.fillStyle = '#384264';
        ctx.fillRect(drawX, drawY, w, h);
      }

      // Crisp moonlit top rim highlight right on the physical collision plane y = drawY
      const topRim = ctx.createLinearGradient(drawX, drawY, drawX + w, drawY);
      topRim.addColorStop(0.0, 'rgba(165, 192, 235, 0.70)');
      topRim.addColorStop(0.5, 'rgba(225, 240, 255, 0.95)');
      topRim.addColorStop(1.0, 'rgba(165, 192, 235, 0.70)');
      ctx.fillStyle = topRim;
      ctx.fillRect(drawX + 2, drawY, w - 4, 3);

      ctx.restore(); // end platform clip

      // =========================================================
      // 5. SURFACE MOSS, TINY WHITE FLOWERS, HANGING VINES & BLUE CRYSTALS
      // (Purely decorative overlays; player's boots rest on drawY)
      // =========================================================
      if (p.style !== 'secret_interior') {
        this.drawStoneBotanicalDetails(ctx, drawX, drawY, w, h, terrainImg, time);
      }

      ctx.restore();
    }

    drawStoneBotanicalDetails(ctx, x, y, w, h, terrainImg, time) {
      ctx.save();

      // 1. Low emerald/teal moss cushions & tiny glowing white flowers along top stone slabs
      const step = 86;
      for (let mx = x + 18; mx < x + w - 28; mx += step) {
        const hash = Math.abs(Math.sin(mx * 0.13 + y * 0.07));
        const mossW = 28 + hash * 26;

        // Dark emerald moss cushion base
        ctx.fillStyle = '#153838';
        ctx.beginPath();
        ctx.ellipse(mx + mossW * 0.5, y + 2, mossW * 0.5, 4.5, 0, Math.PI, 0);
        ctx.fill();

        // Mid-teal moss highlight
        ctx.fillStyle = '#28615c';
        ctx.beginPath();
        ctx.ellipse(mx + mossW * 0.45, y + 1, mossW * 0.35, 3.2, 0, Math.PI, 0);
        ctx.fill();

        // Tiny 4-petal white moon-blossoms on the moss
        if (hash > 0.32) {
          const fx = mx + mossW * 0.5;
          const fy = y - 2.5;
          ctx.fillStyle = '#fff9f0';
          ctx.beginPath();
          ctx.arc(fx - 2.5, fy, 2.0, 0, Math.PI * 2);
          ctx.arc(fx + 2.5, fy, 2.0, 0, Math.PI * 2);
          ctx.arc(fx, fy - 2.2, 2.0, 0, Math.PI * 2);
          ctx.arc(fx, fy + 1.8, 2.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffd86b';
          ctx.beginPath();
          ctx.arc(fx, fy, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Hanging Ivy & White Flower Garlands draping over stone edges
      if (h >= 70 && w >= 110) {
        const vineSpacing = 175;
        for (let vx = x + 28; vx < x + w - 24; vx += vineSpacing) {
          const vHash = Math.abs(Math.cos(vx * 0.09 + y * 0.05));
          const vineLen = Math.min(h - 12, 48 + vHash * 85);
          const sway = Math.sin(time * 1.6 + vx * 0.02) * 2.5;

          ctx.strokeStyle = '#163336';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(vx, y + 2);
          ctx.quadraticCurveTo(vx + sway * 0.5, y + vineLen * 0.5, vx + sway, y + vineLen);
          ctx.stroke();

          for (let ly = 10; ly < vineLen; ly += 13) {
            const lx = vx + (ly / vineLen) * sway;
            ctx.fillStyle = (ly % 26 === 10) ? '#1e4a47' : '#2b6660';
            ctx.beginPath();
            ctx.ellipse(lx - 4, y + ly, 5.5, 3.0, -0.5, 0, Math.PI * 2);
            ctx.ellipse(lx + 4, y + ly + 4, 5.5, 3.0, 0.5, 0, Math.PI * 2);
            ctx.fill();

            // Small cascading white blossoms on longer vines
            if (vHash > 0.45 && ly > 20) {
              ctx.fillStyle = '#fff8ee';
              ctx.beginPath();
              ctx.arc(lx, y + ly + 2, 2.8, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#ffd86b';
              ctx.beginPath();
              ctx.arc(lx, y + ly + 2, 1.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // 3. Bioluminescent Blue Crystal Clusters nestled in stone crevices & block bases
      if (terrainImg && h >= 60) {
        if (h < 180) {
          // Raised parapet block: place glowing blue crystals at bottom-left or bottom-right base corner!
          ctx.drawImage(terrainImg, 520, 270, 120, 100, x - 8, y + h - 38, 48, 40);
          if (w >= 140) {
            ctx.drawImage(terrainImg, 520, 270, 120, 100, x + w - 42, y + h - 38, 48, 40);
          }
        } else if (w >= 300) {
          // Wide bridge piers: place crystal clusters along the lower piers
          for (let cx = x + 135; cx < x + w - 100; cx += 280) {
            ctx.drawImage(terrainImg, 520, 270, 120, 100, cx, y + 68, 52, 44);
          }
        }
      }

      ctx.restore();
    }

    drawSecretZoneCover(ctx, sz, time) {
      const terrainImg = this.getImg('terrain_atlas');
      ctx.save();
      ctx.globalAlpha = sz.coverAlpha;

      if (terrainImg) {
        ctx.save();
        ctx.beginPath();
        drawRoundedRect(ctx, sz.x, sz.y, sz.width, sz.height, 8);
        ctx.clip();
        for (let tx = sz.x; tx < sz.x + sz.width; tx += 256) {
          ctx.drawImage(terrainImg, 0, 0, 512, 256, tx, sz.y, 256, sz.height);
        }
        ctx.fillStyle = 'rgba(12, 18, 34, 0.35)';
        ctx.fillRect(sz.x, sz.y, sz.width, sz.height);
        ctx.restore();
      } else {
        ctx.fillStyle = '#25384d';
        drawRoundedRect(ctx, sz.x, sz.y, sz.width, sz.height, 8);
        ctx.fill();
      }

      // Subtle starlight clue sparkles near entrance
      const pulse = 0.5 + 0.5 * Math.sin(time * 4 + sz.sparklePhase);
      ctx.fillStyle = `rgba(255, 232, 135, ${(0.45 + 0.45 * pulse).toFixed(2)})`;
      drawStarShape(ctx, sz.x + 18, sz.y + 26, 4, 6.5, 2.5, time * 1.5);
      ctx.fill();
      drawStarShape(ctx, sz.x + sz.width - 18, sz.y + 30, 4, 5.5, 2.2, -time * 1.5);
      ctx.fill();

      ctx.restore();
    }

    drawInteractiveEntities(ctx, game, time) {
      const propsImg = this.getImg('props_atlas');
      const uiImg = this.getImg('ui_collectibles');

      // 0a. Stage 4 & 8: WindZones & Updrafts (바람 구역 & 상승기류)
      if (Array.isArray(game.windZones)) {
        for (let i = 0; i < game.windZones.length; i++) {
          this.drawWindZone(ctx, game.windZones[i], time);
        }
      }

      // 0b. Stage 5 & 8: WaterGeysers (일정한 주기로 솟는 물기둥 발판)
      if (Array.isArray(game.waterGeysers)) {
        for (let i = 0; i < game.waterGeysers.length; i++) {
          this.drawWaterGeyser(ctx, game.waterGeysers[i], time);
        }
      }

      // 0c. Stage 6 & 8: LoopTrackPlatforms (경로 표시 + 수평 이동 발판)
      if (Array.isArray(game.loopPlatforms)) {
        for (let i = 0; i < game.loopPlatforms.length; i++) {
          const lp = game.loopPlatforms[i];
          this.drawLoopTrackGuide(ctx, lp);
          this.drawPlatform(ctx, lp, time);
        }
      }

      // 0d. Stage 6 & 8: TimedGates (일정한 주기로 열리고 닫히는 통로)
      if (Array.isArray(game.timedGates)) {
        for (let i = 0; i < game.timedGates.length; i++) {
          this.drawTimedGate(ctx, game.timedGates[i], time);
        }
      }

      // 1. Starlight Boxes (별빛 상자)
      for (let i = 0; i < game.starBoxes.length; i++) {
        const b = game.starBoxes[i];
        const by = b.y + (b.bumpOffset || 0);
        if (propsImg) {
          const sx = b.used ? 100 : 0;
          ctx.drawImage(propsImg, sx, 430, 96, 96, b.x - 2, by - 2, b.width + 4, b.height + 4);
        } else {
          ctx.fillStyle = b.used ? '#544d6e' : '#f7b731';
          drawRoundedRect(ctx, b.x, by, b.width, b.height, 8);
          ctx.fill();
        }
      }

      // 2. Old Crystal Blocks (낡은 수정 블록)
      for (let i = 0; i < game.crystalBlocks.length; i++) {
        const c = game.crystalBlocks[i];
        if (c.broken) continue;
        const shake = c.bumpTimer > 0 ? Math.sin(c.bumpTimer * 60) * 3 : 0;
        if (propsImg) {
          ctx.drawImage(propsImg, 200, 430, 104, 104, c.x + shake - 2, c.y - 2, c.width + 4, c.height + 4);
        } else {
          ctx.fillStyle = '#4ecdc4';
          drawRoundedRect(ctx, c.x + shake, c.y, c.width, c.height, 8);
          ctx.fill();
        }
      }

      // 3. Cloud Springs (구름 스프링)
      for (let i = 0; i < game.springs.length; i++) {
        const sp = game.springs[i];
        const compress = sp.animTimer > 0 ? Math.sin((sp.animTimer / 0.40) * Math.PI * 2) * 7 : 0;
        if (propsImg) {
          ctx.drawImage(
            propsImg,
            310, 430, 120, 80,
            sp.x - 4, sp.y - 6 + compress,
            sp.width + 8, sp.height + 8 - compress
          );
        } else {
          ctx.fillStyle = '#fff8f0';
          drawRoundedRect(ctx, sp.x, sp.y - compress, sp.width, 16, 8);
          ctx.fill();
        }
      }

      // 4. Checkpoints (별빛 우체통)
      for (let i = 0; i < game.checkpoints.length; i++) {
        this.drawCheckpoint(ctx, game.checkpoints[i], time);
      }

      // 5. Goal Mailbox (목표 우체통)
      if (game.goal) {
        this.drawGoalMailbox(ctx, game.goal, time);
      }

      // 6. Collectibles: 3D Faceted Golden Star Gems (별 조각)
      for (let i = 0; i < game.stars.length; i++) {
        const st = game.stars[i];
        if (st.collected) continue;
        const bobY = st.y + Math.sin(st.bobPhase) * 3.5;

        if (uiImg) {
          const frame = Math.floor((time * 5 + i) % 4);
          const drawSize = 48;
          ctx.drawImage(
            uiImg,
            frame * 96, 0, 96, 96,
            st.x - drawSize * 0.5, bobY - drawSize * 0.5,
            drawSize, drawSize
          );
        } else {
          ctx.fillStyle = '#ffe066';
          drawStarShape(ctx, st.x, bobY, 5, 12, 5.5, 0);
          ctx.fill();
        }
      }

      // 7. Collectibles: Lost Letters (잃어버린 편지)
      for (let i = 0; i < game.letters.length; i++) {
        const lt = game.letters[i];
        if (lt.collected) continue;
        const bobY = lt.y + Math.sin(lt.bobPhase) * 4.5;
        if (uiImg) {
          ctx.drawImage(uiImg, 0, 110, 96, 76, lt.x - 28, bobY - 22, 56, 44);
        } else {
          ctx.fillStyle = '#fff7e6';
          drawRoundedRect(ctx, lt.x - 17, bobY - 13, 34, 26, 4);
          ctx.fill();
        }
      }

      // 8. Powerup Items (별빛 망토 & 달빛 방울)
      for (let i = 0; i < game.powerups.length; i++) {
        const pw = game.powerups[i];
        if (pw.collected) continue;
        const cx = pw.x + pw.width * 0.5;
        const cy = pw.y + pw.height * 0.5 + Math.sin(pw.bobPhase) * 4;
        if (uiImg) {
          const sx = pw.powerupType === 'cape' ? 100 : 200;
          ctx.drawImage(uiImg, sx, 110, 96, 96, cx - 28, cy - 28, 56, 56);
        } else {
          ctx.fillStyle = pw.powerupType === 'cape' ? '#ffd86b' : '#9bf6ff';
          ctx.beginPath();
          ctx.arc(cx, cy, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    drawCheckpoint(ctx, cp) {
      const propsImg = this.getImg('props_atlas');
      const baseX = cp.x + cp.width * 0.5;
      const baseY = cp.y;

      if (propsImg) {
        const sx = cp.activated ? 660 : 520;
        const dw = 78;
        const dh = 122;
        ctx.drawImage(propsImg, sx, 0, 140, 220, baseX - dw * 0.5, baseY - dh + 8, dw, dh);
      } else {
        ctx.fillStyle = cp.activated ? '#354f8c' : '#4a4568';
        drawRoundedRect(ctx, baseX - 18, baseY - 68, 36, 68, 8);
        ctx.fill();
      }
    }

    drawGoalMailbox(ctx, goal) {
      const propsImg = this.getImg('props_atlas');
      const cx = goal.x + goal.width * 0.5;
      const by = goal.y;

      if (propsImg) {
        const dw = 124;
        const dh = 168;
        ctx.drawImage(propsImg, 800, 0, 220, 300, cx - dw * 0.5, by - dh + 8, dw, dh);
      } else {
        ctx.fillStyle = '#25386e';
        drawRoundedRect(ctx, cx - 24, by - 82, 48, 82, 12);
        ctx.fill();
      }
    }

    /**
     * Draws the 3 distinct enemy types from the 4x supersampled enemies_spritesheet.png
     */
    drawEnemy(ctx, enemy) {
      if (!enemy.alive && enemy.deathTimer <= 0) return;

      const enemiesImg = this.getImg('enemies_spritesheet');
      const cx = enemy.x + enemy.width * 0.5;
      const bottomY = enemy.y + enemy.height;

      ctx.save();
      if (!enemy.alive) {
        ctx.globalAlpha = Math.max(0, enemy.deathTimer / 0.35);
        ctx.translate(cx, bottomY);
        ctx.scale(1.3, 0.45);
        ctx.translate(-cx, -bottomY);
      }

      if (enemiesImg) {
        const frame = Math.floor((enemy.animTime * 6) % 4);
        const row = enemy.enemyType === 'slime' ? 0 : (enemy.enemyType === 'thorn' ? 1 : 2);
        const fw = 192;
        const fh = 160;

        // Display scale ~0.46x of the 4x supersampled 192x160 frame
        const dw = 88;
        const dh = 73;

        ctx.translate(cx, bottomY);
        ctx.scale(enemy.dir < 0 ? 1 : -1, 1);

        if (enemy.enemyType === 'moth') {
          const midY = -enemy.height * 0.5;
          ctx.drawImage(enemiesImg, frame * fw, row * fh, fw, fh, -dw * 0.5, midY - dh * 0.5, dw, dh);
        } else {
          // Foot pivot in 192x160 frame is (96, 144) -> 90% of height
          ctx.drawImage(enemiesImg, frame * fw, row * fh, fw, fh, -dw * 0.5, -dh * 0.90, dw, dh);
        }
        ctx.restore();
        return;
      }

      // Fallback if sprite sheet not yet loaded
      ctx.fillStyle = enemy.enemyType === 'thorn' ? '#ff5e6c' : '#6c519c';
      ctx.beginPath();
      ctx.arc(cx, bottomY - 16, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    /**
     * Draws Stage 4/8 WindZone & Updraft with fluttering postal pennant flags,
     * wind stream lines, and drifting windflower petals showing wind direction!
     */
    drawWindZone(ctx, wz, time) {
      ctx.save();
      const isUpdraft = wz.kind === 'updraft' || Math.abs(wz.vy) > Math.abs(wz.vx);
      const dirX = wz.vx > 0 ? 1 : (wz.vx < 0 ? -1 : 0);

      // Soft translucent wind volume tint
      const grad = isUpdraft
        ? ctx.createLinearGradient(wz.x, wz.y + wz.height, wz.x, wz.y)
        : ctx.createLinearGradient(wz.x, wz.y, wz.x + wz.width, wz.y);
      grad.addColorStop(0.0, 'rgba(135, 245, 230, 0.16)');
      grad.addColorStop(0.5, 'rgba(200, 255, 245, 0.09)');
      grad.addColorStop(1.0, 'rgba(135, 245, 230, 0.02)');
      ctx.fillStyle = grad;
      drawRoundedRect(ctx, wz.x, wz.y, wz.width, wz.height, 14);
      ctx.fill();

      // Animated wind stream lines & windflower petals inside zone
      ctx.save();
      ctx.beginPath();
      ctx.rect(wz.x, wz.y, wz.width, wz.height);
      ctx.clip();

      const streamCount = 6;
      for (let s = 0; s < streamCount; s++) {
        if (isUpdraft) {
          const sx = wz.x + ((s + 0.5) / streamCount) * wz.width;
          const travel = ((time * 165 + s * 67) % (wz.height + 60));
          const sy = wz.y + wz.height + 30 - travel;
          ctx.strokeStyle = 'rgba(215, 255, 248, 0.55)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(sx + Math.sin(time * 3 + s) * 5, sy);
          ctx.quadraticCurveTo(sx - Math.sin(time * 3 + s) * 6, sy - 26, sx, sy - 52);
          ctx.stroke();

          // Floating windflower petal rising in updraft
          const px = sx + Math.cos(time * 2.5 + s * 1.7) * 14;
          const py = sy - 18;
          ctx.fillStyle = s % 2 === 0 ? '#fffdf5' : '#9bf6e6';
          ctx.beginPath();
          ctx.ellipse(px, py, 4.5, 2.4, time * 2 + s, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const sy = wz.y + ((s + 0.5) / streamCount) * wz.height;
          const travel = ((time * 175 + s * 83) % (wz.width + 80));
          const sx = dirX >= 0 ? (wz.x - 40 + travel) : (wz.x + wz.width + 40 - travel);
          ctx.strokeStyle = 'rgba(215, 255, 248, 0.52)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(sx, sy + Math.sin(time * 3 + s) * 4);
          ctx.quadraticCurveTo(sx + dirX * 28, sy - 4, sx + dirX * 56, sy);
          ctx.stroke();

          // Drifting windflower petal
          const px = sx + dirX * 20;
          const py = sy + Math.cos(time * 2.4 + s) * 8;
          ctx.fillStyle = s % 2 === 0 ? '#fffdf5' : '#9bf6e6';
          ctx.beginPath();
          ctx.ellipse(px, py, 4.8, 2.4, dirX * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Small fluttering postal pennant flag at base corner showing wind direction!
      const flagX = isUpdraft ? wz.x + 14 : (dirX >= 0 ? wz.x + 14 : wz.x + wz.width - 14);
      const flagY = wz.y + wz.height;
      ctx.strokeStyle = '#d9b566';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(flagX, flagY);
      ctx.lineTo(flagX, flagY - 38);
      ctx.stroke();

      const flutter = Math.sin(time * 9) * 3.5;
      ctx.fillStyle = isUpdraft ? '#63e6be' : '#ffd86b';
      ctx.strokeStyle = '#241b35';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      if (isUpdraft) {
        ctx.moveTo(flagX - 6, flagY - 34);
        ctx.lineTo(flagX + 6, flagY - 34);
        ctx.lineTo(flagX + flutter * 0.5, flagY - 52);
      } else {
        const fDir = dirX || 1;
        ctx.moveTo(flagX, flagY - 36);
        ctx.lineTo(flagX + fDir * 24, flagY - 31 + flutter);
        ctx.lineTo(flagX, flagY - 24);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }

    /**
     * Draws Stage 5/8 WaterGeyser platform:
     * - Warn state: glowing water ripples & rising bubbles at baseY
     * - Rise / Hold / Fall: shimmering turquoise-amethyst water column & foamy top platform cap at geyser.y
     */
    drawWaterGeyser(ctx, g, time) {
      ctx.save();
      const cx = g.x + g.width * 0.5;

      // Base pool glowing ripple ring at g.baseY
      const pulse = 0.5 + 0.5 * Math.sin(time * 6);
      ctx.fillStyle = g.state === 'warn' ? 'rgba(135, 255, 245, 0.55)' : 'rgba(95, 215, 235, 0.30)';
      ctx.beginPath();
      ctx.ellipse(cx, g.baseY + 2, g.width * (0.55 + pulse * 0.12), 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Warning state bubbles before rising!
      if (g.state === 'warn' || g.state === 'idle') {
        const bubbleCount = g.state === 'warn' ? 7 : 2;
        for (let b = 0; b < bubbleCount; b++) {
          const bx = g.x + 12 + ((b * 23) % (g.width - 24)) + Math.sin(time * 8 + b) * 4;
          const by = g.baseY - ((time * 55 + b * 14) % (g.state === 'warn' ? 38 : 16));
          const br = g.state === 'warn' ? (3.5 + (b % 3) * 1.5) : 2.5;
          ctx.fillStyle = 'rgba(210, 255, 252, 0.85)';
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Active water spout column
      if (g.isActive()) {
        const colH = Math.max(8, g.baseY - g.y);
        const colGrad = ctx.createLinearGradient(g.x, g.y, g.x + g.width, g.baseY);
        colGrad.addColorStop(0.0, 'rgba(210, 255, 252, 0.90)');
        colGrad.addColorStop(0.35, 'rgba(88, 226, 235, 0.78)');
        colGrad.addColorStop(0.85, 'rgba(115, 130, 235, 0.65)');
        colGrad.addColorStop(1.0, 'rgba(85, 95, 195, 0.40)');
        ctx.fillStyle = colGrad;
        drawRoundedRect(ctx, g.x + 6, g.y + 6, g.width - 12, colH, 10);
        ctx.fill();

        // Upward-flowing water streaks inside column
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 2;
        for (let s = 0; s < 3; s++) {
          const sx = g.x + 18 + s * ((g.width - 36) / 2);
          const offset = (time * 140 + s * 30) % Math.max(20, colH);
          const sy = g.baseY - offset;
          if (sy > g.y + 10) {
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx, Math.max(g.y + 8, sy - 24));
            ctx.stroke();
          }
        }

        // Foaming top crest cap (the actual one-way landing surface at g.y)
        ctx.fillStyle = '#eafffe';
        ctx.strokeStyle = '#3ca8bd';
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, g.x - 4, g.y, g.width + 8, 16, 8);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }

    /**
     * Draws the brass loop track guide path behind a Stage 6/8 LoopTrackPlatform
     */
    drawLoopTrackGuide(ctx, lp) {
      if (!lp.waypoints || lp.waypoints.length < 2) return;
      ctx.save();
      ctx.strokeStyle = 'rgba(225, 185, 105, 0.32)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      for (let i = 0; i < lp.waypoints.length; i++) {
        const pt = lp.waypoints[i];
        const cx = pt.x + lp.width * 0.5;
        const cy = pt.y + lp.height * 0.5;
        if (i === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < lp.waypoints.length; i++) {
        const pt = lp.waypoints[i];
        ctx.fillStyle = 'rgba(235, 195, 110, 0.55)';
        ctx.beginPath();
        ctx.arc(pt.x + lp.width * 0.5, pt.y + lp.height * 0.5, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    /**
     * Draws Stage 6/8 TimedGate with a top clock dial indicator and sliding brass portcullis bars
     */
    drawTimedGate(ctx, gate, time) {
      ctx.save();
      const cx = gate.x + gate.width * 0.5;

      // Top clockwork housing & stone lintel
      ctx.fillStyle = '#2b253d';
      ctx.strokeStyle = '#d9b25f';
      ctx.lineWidth = 2.4;
      drawRoundedRect(ctx, gate.x - 6, gate.y - 26, gate.width + 12, 28, 6);
      ctx.fill();
      ctx.stroke();

      // Sliding brass portcullis bars when closing / closed
      const barH = Math.max(10, gate.fullHeight * gate.closeRatio);
      if (gate.closeRatio > 0.02) {
        const barGrad = ctx.createLinearGradient(gate.x, gate.y, gate.x + gate.width, gate.y + barH);
        barGrad.addColorStop(0, '#cfa04e');
        barGrad.addColorStop(0.5, '#7a5422');
        barGrad.addColorStop(1, '#3d2710');
        ctx.fillStyle = barGrad;
        ctx.strokeStyle = '#1c1208';
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, gate.x + 2, gate.y, gate.width - 4, barH, 4);
        ctx.fill();
        ctx.stroke();

        // Crossbars
        ctx.strokeStyle = '#ffe294';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(gate.x + 4, gate.y + barH - 8);
        ctx.lineTo(gate.x + gate.width - 4, gate.y + barH - 8);
        ctx.stroke();
      } else {
        // Faint side guide rails when open so player sees the gate doorway clearly
        ctx.strokeStyle = 'rgba(217, 178, 95, 0.28)';
        ctx.lineWidth = 2;
        ctx.strokeRect(gate.x + 3, gate.y, gate.width - 6, gate.fullHeight);
      }

      // Clock dial gauge at top center of gate
      const dialY = gate.y - 12;
      const statusColor = gate.state === 'open'
        ? '#63e6be'
        : (gate.state === 'warn' ? (Math.floor(time * 10) % 2 === 0 ? '#ffd86b' : '#ff9f43') : '#ff5e6c');
      ctx.fillStyle = '#141224';
      ctx.strokeStyle = '#ffe082';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, dialY, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Clock hand showing cycle progress
      const cycleProgress = (gate.elapsed % gate.totalCycle) / gate.totalCycle;
      const handAngle = cycleProgress * Math.PI * 2 - Math.PI * 0.5;
      ctx.strokeStyle = statusColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, dialY);
      ctx.lineTo(cx + Math.cos(handAngle) * 8, dialY + Math.sin(handAngle) * 8);
      ctx.stroke();

      ctx.restore();
    }

    /**
     * Draws Lumi from the 4x supersampled bidirectional lumi_spritesheet.png (208x256 per cell, 9 cols x 12 rows).
     * - Rows 0..5: Right Profile (facing = 1, satchel behind hip)
     * - Rows 6..11: Left Profile (facing = -1, satchel in front on left hip, strap across cape)
     * - Ground contact shadow is rendered separately on the ground surface below Lumi!
     */
    drawPlayer(ctx, player, time, solidPlatforms) {
      if (!player) return;

      const footX = player.x + player.width * 0.5;
      const footY = player.y + player.height;

      // 1. Separate Ground Contact Shadow rendered on the ground surface directly below Lumi
      if (player.state !== 'respawning') {
        let shadowY = footY;
        let distToGround = 0;
        if (!player.onGround && Array.isArray(solidPlatforms)) {
          let bestY = Infinity;
          for (let i = 0; i < solidPlatforms.length; i++) {
            const p = solidPlatforms[i];
            if (!p || (p.isActive && !p.isActive())) continue;
            if (footX >= p.x + 2 && footX <= p.x + p.width - 2 && p.y >= footY - 4) {
              if (p.y < bestY) bestY = p.y;
            }
          }
          if (bestY < Infinity) {
            shadowY = bestY;
            distToGround = Math.max(0, bestY - footY);
          } else {
            distToGround = 999;
          }
        }
        if (distToGround < 220) {
          const factor = Math.max(0.25, 1 - distToGround / 220);
          ctx.save();
          const sGrad = ctx.createRadialGradient(footX, shadowY, 2, footX, shadowY, 20 * factor);
          sGrad.addColorStop(0, `rgba(10, 12, 26, ${(0.46 * factor).toFixed(2)})`);
          sGrad.addColorStop(1, 'rgba(10, 12, 26, 0)');
          ctx.fillStyle = sGrad;
          ctx.beginPath();
          ctx.ellipse(footX, shadowY, 20 * factor, 5 * factor, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.save();

      if (player.invincibleTimer > 0 && Math.floor(player.invincibleTimer * 16) % 2 === 1) {
        ctx.globalAlpha = 0.58;
      }

      ctx.translate(footX, footY);
      const dir = player.facing < 0 ? -1 : 1;
      ctx.scale(dir * player.squashX, player.squashY);

      // Starlight Cape Golden Aura when active
      if (player.hasCape) {
        const aura = ctx.createRadialGradient(0, -28, 6, 0, -28, 40);
        aura.addColorStop(0, 'rgba(255, 228, 125, 0.45)');
        aura.addColorStop(1, 'rgba(255, 228, 125, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, -28, 40, 0, Math.PI * 2);
        ctx.fill();
      }

      const lumiAtlas = this.getImg('lumi_v3_atlas');
      const lumiIdleImg = this.getImg('lumi_standalone_idle');

      if (lumiAtlas) {
        const fw = 320;
        const fh = 280;
        let row = 0;
        let col = 0;

        switch (player.animState) {
          case 'idle':
            row = 0;
            col = player.animFrame % 6;
            break;
          case 'jump':
          case 'jumpRise':
            row = 0;
            col = 6 + (player.animFrame % 2);
            break;
          case 'walk':
            row = 1;
            col = player.animFrame % 8;
            break;
          case 'run':
            row = 2;
            col = player.animFrame % 8;
            break;
          case 'jumpPeak':
            row = 3;
            col = player.animFrame % 2;
            break;
          case 'fall':
            row = 3;
            col = 2 + (player.animFrame % 2);
            break;
          case 'glide':
            row = 3;
            col = 4 + (player.animFrame % 4);
            break;
          case 'land':
            row = 4;
            col = player.animFrame % 3;
            break;
          case 'hurt':
            row = 4;
            col = 3 + (player.animFrame % 3);
            break;
          case 'respawn':
            row = 4;
            col = 6 + (player.animFrame % 3);
            break;
          case 'clear':
            row = 5;
            col = player.animFrame % 6;
            break;
          default:
            row = 0;
            col = 0;
            break;
        }

        // Atlas cell is 320x280 (baked at 0.25x from 1024x935 source)
        // Foot sole center pivot in each 320x280 cell is (196, 254).
        // Display scale 0.384x -> 0.25 * 0.384 = 0.096x of 1024x935 source (86.1px visible ear-to-boot height)
        const displayScale = 0.384;
        const dw = fw * displayScale;
        const dh = fh * displayScale;
        const pivotOffsetX = 196 * displayScale;
        const pivotOffsetY = 254 * displayScale;

        ctx.drawImage(
          lumiAtlas,
          col * fw, row * fh, fw, fh,
          -pivotOffsetX, -pivotOffsetY, dw, dh
        );
      } else if (lumiIdleImg) {
        // Direct rendering from standalone 1024x935 RGBA idle texture
        // Foot sole center is at (708, 920), visible ear-to-sole height is 897px -> 86.1px at 0.096x scale
        const scale = 0.096;
        const dw = lumiIdleImg.naturalWidth * scale;
        const dh = lumiIdleImg.naturalHeight * scale;
        const pivotOffsetX = 708 * scale;
        const pivotOffsetY = 920 * scale;

        ctx.drawImage(
          lumiIdleImg,
          0, 0, lumiIdleImg.naturalWidth, lumiIdleImg.naturalHeight,
          -pivotOffsetX, -pivotOffsetY, dw, dh
        );
      } else if (typeof console !== 'undefined' && console.warn) {
        // Never silently revert to an old character sprite; log explicit asset loading warning if neither is ready
        if (!this._warnedMissingLumi) {
          this._warnedMissingLumi = true;
          console.warn('[StarlightPostman] Lumi texture (lumi_v3_atlas / lumi_standalone_idle) not yet loaded.');
        }
      }

      // Respawning starlight ring effect around Lumi
      if (player.state === 'respawning') {
        const progress = 1 - (player.respawnTimer / CONFIG.PLAYER.RESPAWN_ANIM_DURATION);
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2 + time * 5;
          const rad = Math.sin(progress * Math.PI) * 28;
          ctx.fillStyle = '#ffe588';
          drawStarShape(ctx, Math.cos(ang) * rad, -24 + Math.sin(ang) * rad, 4, 6, 2.5, ang);
          ctx.fill();
        }
      }

      // Moonlight Bubble Shield overlay when active
      if (player.hasShield) {
        const pulse = 1 + Math.sin(time * 5) * 0.03;
        ctx.save();
        ctx.translate(0, -28);
        ctx.scale(pulse, pulse);
        ctx.fillStyle = 'rgba(130, 238, 255, 0.20)';
        ctx.strokeStyle = 'rgba(185, 250, 255, 0.85)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }

    /**
     * Draws Foreground Out-of-Focus Botanical Vignette along screen corners
     */
    drawForegroundVignette(ctx, camX) {
      const fgImg = this.getImg('fg_vignette_foliage');
      if (!fgImg) return;
      ctx.save();
      const shiftX = -((camX * 0.85) % 160);
      ctx.drawImage(fgImg, shiftX * 0.2, 0, CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT);
      ctx.restore();
    }

    drawParticles(ctx, particles) {
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const alpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        if (pt.shape === 'star') {
          drawStarShape(ctx, pt.x, pt.y, 4, pt.size, pt.size * 0.42, pt.rot || 0);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * alpha, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ArtRenderer, drawRoundedRect, drawStarShape };
  }
  root.StarlightGame = root.StarlightGame || {};
  Object.assign(root.StarlightGame, { ArtRenderer, drawRoundedRect, drawStarShape });
})(typeof window !== 'undefined' ? window : globalThis);
