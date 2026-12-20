(function (root) {
  'use strict';

  const { CONFIG } = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.StarlightGame;

  function aabbOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  class Platform {
    constructor(def) {
      this.id = def.id || `plat_${def.x}_${def.y}`;
      this.type = 'platform';
      this.x = def.x;
      this.y = def.y;
      this.width = def.width;
      this.height = def.height || 32;
      this.style = def.style || 'grass';
      this.isIce = Boolean(def.isIce || def.style === 'ice');
      this.oneWay = Boolean(def.oneWay);
      this.dx = 0;
      this.dy = 0;
    }

    isActive() {
      return true;
    }

    update() {}
  }

  class MovingPlatform {
    constructor(def) {
      this.id = def.id || `mplat_${def.x}_${def.y}`;
      this.type = 'moving_platform';
      this.startX = def.x;
      this.startY = def.y;
      this.endX = def.endX !== undefined ? def.endX : def.x;
      this.endY = def.endY !== undefined ? def.endY : def.y;
      this.x = this.startX;
      this.y = this.startY;
      this.prevX = this.x;
      this.prevY = this.y;
      this.dx = 0;
      this.dy = 0;
      this.width = def.width || 120;
      this.height = def.height || 26;
      this.speed = def.speed || 95;
      this.style = def.style || 'cloud';
      this.oneWay = def.oneWay !== undefined ? Boolean(def.oneWay) : false;
      this.initialPhase = def.phase || 0;
      this.elapsed = this.initialPhase;

      const dist = Math.hypot(this.endX - this.startX, this.endY - this.startY);
      this.cycleDuration = dist > 0 ? (dist / this.speed) * 2 : 2;
    }

    isActive() {
      return true;
    }

    reset() {
      this.elapsed = this.initialPhase;
      this.x = this.startX;
      this.y = this.startY;
      this.prevX = this.x;
      this.prevY = this.y;
      this.dx = 0;
      this.dy = 0;
      this.update(0);
    }

    update(dt) {
      this.prevX = this.x;
      this.prevY = this.y;
      this.elapsed += dt;

      const progress = (this.elapsed % this.cycleDuration) / this.cycleDuration;
      // Smooth cosine wave ping-pong between start and end
      const t = 0.5 - 0.5 * Math.cos(progress * Math.PI * 2);

      this.x = this.startX + (this.endX - this.startX) * t;
      this.y = this.startY + (this.endY - this.startY) * t;
      this.dx = this.x - this.prevX;
      this.dy = this.y - this.prevY;
    }
  }

  class CrumblingPlatform {
    constructor(def) {
      this.id = def.id || `cplat_${def.x}_${def.y}`;
      this.type = 'crumbling_platform';
      this.baseX = def.x;
      this.baseY = def.y;
      this.x = def.x;
      this.y = def.y;
      this.width = def.width || 110;
      this.height = def.height || 28;
      this.style = def.style || 'stone';
      this.oneWay = false;
      this.dx = 0;
      this.dy = 0;

      this.state = 'idle'; // 'idle' | 'warning' | 'fallen'
      this.timer = 0;
      this.fallOffsetY = 0;
      this.shakeX = 0;
    }

    isActive() {
      return this.state !== 'fallen';
    }

    triggerWarning(game) {
      if (this.state !== 'idle') return;
      this.state = 'warning';
      this.timer = CONFIG.PLATFORM.CRUMBLE_WARN_TIME;
      if (game && game.audio) {
        game.audio.playSfx('box');
      }
    }

    reset() {
      this.state = 'idle';
      this.timer = 0;
      this.fallOffsetY = 0;
      this.shakeX = 0;
      this.x = this.baseX;
      this.y = this.baseY;
    }

    update(dt, player, game) {
      if (this.state === 'warning') {
        this.timer -= dt;
        this.shakeX = Math.sin(this.timer * 65) * 3.5;
        if (this.timer <= 0) {
          this.state = 'fallen';
          this.timer = CONFIG.PLATFORM.CRUMBLE_RESTORE_TIME;
          this.shakeX = 0;
          this.fallOffsetY = 0;
          if (game && game.spawnParticles) {
            game.spawnParticles('crumble', this.x + this.width * 0.5, this.y + this.height * 0.5, 10);
          }
        }
      } else if (this.state === 'fallen') {
        this.fallOffsetY = Math.min(90, this.fallOffsetY + 260 * dt);
        this.timer -= dt;
        if (this.timer <= 0) {
          // Ensure player does not get stuck inside when restoring
          if (player && aabbOverlap(player.x, player.y, player.width, player.height, this.baseX, this.baseY, this.width, this.height)) {
            if (player.y + player.height <= this.baseY + this.height * 0.65) {
              // Snap player safely on top
              player.y = this.baseY - player.height;
              player.vy = Math.min(0, player.vy);
              player.onGround = true;
              this.reset();
            } else {
              // Wait slightly until player moves out of the block volume
              this.timer = 0.15;
            }
          } else {
            this.reset();
          }
        }
      }
    }
  }

  class StarBox {
    constructor(def) {
      this.id = def.id || `sbox_${def.x}_${def.y}`;
      this.type = 'star_box';
      this.x = def.x;
      this.y = def.y;
      this.width = def.width || 44;
      this.height = def.height || 44;
      this.rewardType = def.rewardType || 'stars'; // 'stars' | 'cape' | 'shield'
      this.rewardCount = def.rewardCount || 3;
      this.used = false;
      this.bumpOffset = 0;
      this.bumpTimer = 0;
      this.dx = 0;
      this.dy = 0;
      this.oneWay = false;
    }

    isActive() {
      return true;
    }

    hitFromBelow(player, game) {
      if (this.used) return false;
      this.used = true;
      this.bumpTimer = 0.22;

      if (game) {
        if (game.audio) game.audio.playSfx('box');
        if (game.spawnParticles) {
          game.spawnParticles('starBurst', this.x + this.width * 0.5, this.y, 12);
        }
        if (this.rewardType === 'stars') {
          game.collectStars(this.rewardCount, this.x + this.width * 0.5, this.y - 16);
        } else if (this.rewardType === 'cape' || this.rewardType === 'shield') {
          game.spawnDynamicPowerup(this.rewardType, this.x + this.width * 0.5 - 18, this.y - 42);
        }
      }
      return true;
    }

    update(dt) {
      if (this.bumpTimer > 0) {
        this.bumpTimer = Math.max(0, this.bumpTimer - dt);
        const ratio = this.bumpTimer / 0.22;
        this.bumpOffset = -Math.sin(ratio * Math.PI) * 10;
      } else {
        this.bumpOffset = 0;
      }
    }

    getState() {
      return { used: this.used };
    }

    setState(st) {
      this.used = Boolean(st && st.used);
      this.bumpTimer = 0;
      this.bumpOffset = 0;
    }
  }

  class CrystalBlock {
    constructor(def) {
      this.id = def.id || `crys_${def.x}_${def.y}`;
      this.type = 'crystal_block';
      this.x = def.x;
      this.y = def.y;
      this.width = def.width || 48;
      this.height = def.height || 48;
      this.rewardStars = def.rewardStars || 2;
      this.broken = false;
      this.bumpTimer = 0;
      this.dx = 0;
      this.dy = 0;
      this.oneWay = false;
    }

    isActive() {
      return !this.broken;
    }

    hitFromBelow(player, game) {
      if (this.broken) return false;
      if (player && (player.hasCape || player.hasShield)) {
        this.broken = true;
        if (game) {
          if (game.audio) game.audio.playSfx('crystal');
          if (game.spawnParticles) {
            game.spawnParticles('crystalShard', this.x + this.width * 0.5, this.y + this.height * 0.5, 16);
          }
          if (this.rewardStars > 0) {
            game.collectStars(this.rewardStars, this.x + this.width * 0.5, this.y);
          }
        }
        return true;
      } else {
        this.bumpTimer = 0.16;
        if (game) {
          if (game.audio) game.audio.playSfx('land');
          game.showFloatingHint('별빛 망토나 달빛 방울 상태에서 아래에서 치면 깨집니다!', this.x + 24, this.y - 16);
        }
        return false;
      }
    }

    update(dt) {
      if (this.bumpTimer > 0) {
        this.bumpTimer = Math.max(0, this.bumpTimer - dt);
      }
    }

    getState() {
      return { broken: this.broken };
    }

    setState(st) {
      this.broken = Boolean(st && st.broken);
      this.bumpTimer = 0;
    }
  }

  class CloudSpring {
    constructor(def) {
      this.id = def.id || `spring_${def.x}_${def.y}`;
      this.type = 'cloud_spring';
      this.x = def.x;
      this.y = def.y;
      this.width = def.width || 54;
      this.height = def.height || 28;
      this.bounceVelocity = def.bounceVelocity || CONFIG.PHYSICS.SPRING_VELOCITY;
      this.animTimer = 0;
    }

    update(dt) {
      if (this.animTimer > 0) {
        this.animTimer = Math.max(0, this.animTimer - dt);
      }
    }

    checkTrigger(player, game) {
      if (!player || player.state === 'respawning') return false;
      if (player.vy < -100) return false; // Ignore if already rocketing upward

      const hitX = player.x + player.width > this.x + 4 && player.x < this.x + this.width - 4;
      const footY = player.y + player.height;
      const hitY = footY >= this.y - 4 && player.y < this.y + this.height;

      if (hitX && hitY) {
        player.y = this.y - player.height;
        player.vy = this.bounceVelocity;
        player.onGround = false;
        player.coyoteTimer = 0;
        player.springLaunched = true;
        this.animTimer = 0.40;
        if (game) {
          if (game.audio) game.audio.playSfx('spring');
          if (game.spawnParticles) {
            game.spawnParticles('cloudPuff', this.x + this.width * 0.5, this.y, 10);
          }
        }
        return true;
      }
      return false;
    }
  }

  class SecretZone {
    constructor(def) {
      this.id = def.id || `secret_${def.x}_${def.y}`;
      this.type = 'secret_zone';
      this.x = def.x;
      this.y = def.y;
      this.width = def.width;
      this.height = def.height;
      this.style = def.style || 'grass';
      this.discovered = false;
      this.coverAlpha = 1.0;
      this.sparklePhase = 0;
    }

    update(dt, player, game) {
      this.sparklePhase += dt * 3;
      const inside = player && aabbOverlap(
        player.x, player.y, player.width, player.height,
        this.x, this.y, this.width, this.height
      );
      if (inside) {
        if (!this.discovered) {
          this.discovered = true;
          if (game) {
            if (game.audio) game.audio.playSfx('star');
            game.showFloatingHint('비밀 통로를 발견했습니다!', this.x + this.width * 0.5, this.y + 24);
          }
        }
        this.coverAlpha = Math.max(0.12, this.coverAlpha - dt * 4.5);
      } else {
        this.coverAlpha = Math.min(1.0, this.coverAlpha + dt * 3.0);
      }
    }
  }

  class StarPiece {
    constructor(def) {
      this.id = def.id || `star_${def.x}_${def.y}`;
      this.type = 'star';
      this.x = def.x;
      this.y = def.y;
      this.radius = 14;
      this.collected = false;
      this.bobPhase = (def.x * 0.03 + def.y * 0.02) % (Math.PI * 2);
    }

    update(dt, player, game) {
      if (this.collected) return;
      this.bobPhase += dt * 3.5;

      if (player && player.state !== 'respawning') {
        const px = player.x + player.width * 0.5;
        const py = player.y + player.height * 0.5;
        const dx = px - this.x;
        const dy = py - this.y;
        if (dx * dx + dy * dy <= (this.radius + 22) * (this.radius + 22)) {
          this.collected = true;
          if (game) {
            game.collectStars(1, this.x, this.y);
          }
        }
      }
    }

    getState() {
      return { collected: this.collected };
    }

    setState(st) {
      this.collected = Boolean(st && st.collected);
    }
  }

  class LostLetter {
    constructor(def) {
      this.id = def.id || `letter_${def.index}`;
      this.type = 'letter';
      this.index = def.index || 0;
      this.x = def.x;
      this.y = def.y;
      this.width = 34;
      this.height = 26;
      this.label = def.label || `잃어버린 편지 #${this.index + 1}`;
      this.collected = false;
      this.bobPhase = this.index * 1.5;
    }

    update(dt, player, game) {
      if (this.collected) return;
      this.bobPhase += dt * 2.8;

      if (player && player.state !== 'respawning') {
        if (aabbOverlap(
          player.x - 4, player.y - 4, player.width + 8, player.height + 8,
          this.x - this.width * 0.5, this.y - this.height * 0.5, this.width, this.height
        )) {
          this.collected = true;
          if (game) {
            game.collectLetter(this.index, this.x, this.y, this.label);
          }
        }
      }
    }

    getState() {
      return { collected: this.collected };
    }

    setState(st) {
      this.collected = Boolean(st && st.collected);
    }
  }

  class PowerupItem {
    constructor(def) {
      this.id = def.id || `pw_${def.powerupType}_${def.x}_${def.y}`;
      this.type = 'powerup';
      this.powerupType = def.powerupType || 'cape'; // 'cape' | 'shield'
      this.x = def.x;
      this.y = def.y;
      this.width = 36;
      this.height = 36;
      this.collected = false;
      this.isDynamic = Boolean(def.isDynamic);
      this.bobPhase = 0;
    }

    update(dt, player, game) {
      if (this.collected) return;
      this.bobPhase += dt * 3.2;

      if (player && player.state !== 'respawning') {
        if (aabbOverlap(
          player.x, player.y, player.width, player.height,
          this.x, this.y, this.width, this.height
        )) {
          this.collected = true;
          if (game) {
            game.activatePowerup(this.powerupType, this.x + this.width * 0.5, this.y + this.height * 0.5);
          }
        }
      }
    }

    getState() {
      return { collected: this.collected };
    }

    setState(st) {
      this.collected = Boolean(st && st.collected);
    }
  }

  class Checkpoint {
    constructor(def) {
      this.id = def.id || `cp_${def.x}_${def.y}`;
      this.type = 'checkpoint';
      this.x = def.x;
      this.y = def.y; // Foot/ground Y
      this.width = 48;
      this.height = 76;
      // Safe respawn coordinates on solid ground
      this.respawnX = def.respawnX !== undefined ? def.respawnX : def.x + 8;
      this.respawnY = def.respawnY !== undefined ? def.respawnY : def.y - CONFIG.PLAYER.HITBOX_HEIGHT;
      this.activated = false;
      this.flagProgress = 0;
      this.glowPhase = 0;
    }

    update(dt, player, game) {
      this.glowPhase += dt * 3.5;
      if (this.activated) {
        this.flagProgress = Math.min(1, this.flagProgress + dt * 4.0);
      }

      if (!this.activated && player && player.state !== 'respawning') {
        if (aabbOverlap(
          player.x, player.y, player.width, player.height,
          this.x - 10, this.y - this.height, this.width + 20, this.height
        )) {
          this.activated = true;
          if (game) {
            game.activateCheckpoint(this);
          }
        }
      }
    }
  }

  class GoalMailbox {
    constructor(def) {
      this.x = def.x;
      this.y = def.y; // Ground Y
      this.width = 68;
      this.height = 96;
      this.delivered = false;
      this.animTimer = 0;
    }

    update(dt, player, game) {
      this.animTimer += dt;
      if (!this.delivered && player && player.state !== 'respawning' && player.state !== 'clear') {
        if (aabbOverlap(
          player.x, player.y, player.width, player.height,
          this.x - 8, this.y - this.height, this.width + 16, this.height
        )) {
          this.delivered = true;
          if (game) {
            game.triggerStageClear(this);
          }
        }
      }
    }
  }

  /**
   * Stage 4 & 8 Gimmick: WindZone (일정한 방향으로 부는 바람 구역 & 위로 밀어 올리는 상승기류)
   * - Applies force ONLY inside its bounding box.
   * - Ramps smoothly via player.windRamp and stops immediately upon leaving the zone.
   */
  class WindZone {
    constructor(def) {
      this.id = def.id || `wind_${def.x}_${def.y}`;
      this.type = 'wind_zone';
      this.x = def.x;
      this.y = def.y;
      this.width = def.width || 240;
      this.height = def.height || 220;
      this.vx = def.vx || 0; // Horizontal wind drift speed (px/s)
      this.vy = def.vy || 0; // Vertical updraft lift velocity (negative px/s)
      this.kind = def.kind || (Math.abs(this.vy) > Math.abs(this.vx) ? 'updraft' : 'wind');
      this.phase = 0;
    }

    reset() {
      this.phase = 0;
    }

    update(dt) {
      this.phase += dt * 3.2;
    }

    containsPlayer(player) {
      if (!player || player.state === 'respawning' || player.state === 'clear') return false;
      return aabbOverlap(
        player.x, player.y, player.width, player.height,
        this.x, this.y, this.width, this.height
      );
    }
  }

  /**
   * Stage 5 & 8 Gimmick: WaterGeyser (일정한 주기로 솟는 물기둥 발판)
   * Cycle order: idle -> warn (물결과 기포 예고) -> rise (상승) -> hold (유지) -> fall (하강)
   * Only the top cap acts as a one-way platform (`oneWay = true`) when active,
   * and carries the player smoothly upward and downward via `this.dy`.
   */
  class WaterGeyser {
    constructor(def) {
      this.id = def.id || `geyser_${def.x}_${def.baseY}`;
      this.type = 'water_geyser';
      this.x = def.x;
      this.width = def.width || 84;
      this.height = 24; // Top cap collision thickness
      this.baseY = def.baseY; // Water surface Y when lowered
      this.topY = def.topY !== undefined ? def.topY : def.baseY - 190; // Peak Y when risen
      this.idleDuration = def.idleDuration !== undefined ? def.idleDuration : 0.7;
      this.warnDuration = def.warnDuration !== undefined ? def.warnDuration : 0.85;
      this.riseDuration = def.riseDuration !== undefined ? def.riseDuration : 0.75;
      this.holdDuration = def.holdDuration !== undefined ? def.holdDuration : 1.5;
      this.fallDuration = def.fallDuration !== undefined ? def.fallDuration : 0.85;
      this.initialPhase = def.phase || 0;
      this.elapsed = this.initialPhase;
      this.style = 'geyser';
      this.oneWay = true;

      this.y = this.baseY;
      this.prevY = this.baseY;
      this.dx = 0;
      this.dy = 0;
      this.state = 'idle'; // 'idle' | 'warn' | 'rise' | 'hold' | 'fall'
      this.extension = 0; // 0 (at baseY) .. 1 (at topY)
      this.syncStateFromElapsed();
    }

    get totalCycle() {
      return this.idleDuration + this.warnDuration + this.riseDuration + this.holdDuration + this.fallDuration;
    }

    syncStateFromElapsed() {
      const t = ((this.elapsed % this.totalCycle) + this.totalCycle) % this.totalCycle;
      const tWarn = this.idleDuration;
      const tRise = tWarn + this.warnDuration;
      const tHold = tRise + this.riseDuration;
      const tFall = tHold + this.holdDuration;

      if (t < tWarn) {
        this.state = 'idle';
        this.extension = 0;
      } else if (t < tRise) {
        this.state = 'warn';
        this.extension = 0;
      } else if (t < tHold) {
        this.state = 'rise';
        const p = (t - tRise) / this.riseDuration;
        // Smooth ease-out rise
        this.extension = 0.5 - 0.5 * Math.cos(p * Math.PI);
      } else if (t < tFall) {
        this.state = 'hold';
        this.extension = 1;
      } else {
        this.state = 'fall';
        const p = (t - tFall) / this.fallDuration;
        this.extension = 0.5 + 0.5 * Math.cos(p * Math.PI);
      }

      this.y = this.baseY - (this.baseY - this.topY) * this.extension;
    }

    isActive() {
      // Only acts as a platform when the water spout has risen above its base pool
      return this.extension > 0.04;
    }

    reset() {
      this.elapsed = this.initialPhase;
      this.syncStateFromElapsed();
      this.prevY = this.y;
      this.dx = 0;
      this.dy = 0;
    }

    update(dt) {
      this.prevY = this.y;
      this.elapsed += dt;
      this.syncStateFromElapsed();
      this.dy = this.y - this.prevY;
    }
  }

  /**
   * Stage 6 & 8 Gimmick: TimedGate (일정한 주기로 열리고 닫히는 통로)
   * - Cycles through open -> warn -> closed.
   * - Displays a clock indicator and defers closing if Lumi is inside the doorway zone,
   *   so it NEVER crushes, wedges, or clips the player!
   */
  class TimedGate {
    constructor(def) {
      this.id = def.id || `gate_${def.x}_${def.y}`;
      this.type = 'timed_gate';
      this.x = def.x;
      this.y = def.y;
      this.width = def.width || 36;
      this.fullHeight = def.height || 130;
      this.height = this.fullHeight;
      this.openDuration = def.openDuration !== undefined ? def.openDuration : 2.3;
      this.warnDuration = def.warnDuration !== undefined ? def.warnDuration : 0.85;
      this.closedDuration = def.closedDuration !== undefined ? def.closedDuration : 1.65;
      this.initialPhase = def.phase || 0;
      this.elapsed = this.initialPhase;

      this.state = 'open'; // 'open' | 'warn' | 'closed'
      this.closeRatio = 0; // 0 = fully open, 1 = fully closed
      this.yieldDeferred = false;
      this.oneWay = false;
      this.dx = 0;
      this.dy = 0;
      this.syncFromElapsed(null);
    }

    get totalCycle() {
      return this.openDuration + this.warnDuration + this.closedDuration;
    }

    isPlayerInDoorway(player) {
      if (!player || player.state === 'respawning') return false;
      return aabbOverlap(
        player.x, player.y, player.width, player.height,
        this.x - 8, this.y, this.width + 16, this.fullHeight
      );
    }

    syncFromElapsed(player, dt = 0) {
      const t = ((this.elapsed % this.totalCycle) + this.totalCycle) % this.totalCycle;
      const tWarn = this.openDuration;
      const tClosed = tWarn + this.warnDuration;

      if (t < tWarn) {
        this.state = 'open';
        this.yieldDeferred = false;
        this.closeRatio = Math.max(0, this.closeRatio - (dt > 0 ? dt * 6 : 1));
      } else if (t < tClosed) {
        this.state = 'warn';
        this.yieldDeferred = false;
        this.closeRatio = Math.max(0, this.closeRatio - (dt > 0 ? dt * 6 : 1));
      } else {
        // Scheduled to close — check if player is currently standing inside the doorway!
        if (this.closeRatio < 0.8 && this.isPlayerInDoorway(player)) {
          // Defer closing until player steps clear of the doorway!
          this.state = 'warn';
          this.yieldDeferred = true;
          this.elapsed = tClosed - 0.05;
          this.closeRatio = 0.15;
        } else {
          this.state = 'closed';
          this.yieldDeferred = false;
          this.closeRatio = dt > 0 ? Math.min(1, this.closeRatio + dt * 8) : 1;
        }
      }
    }

    isActive() {
      return this.state === 'closed' && this.closeRatio >= 0.85;
    }

    reset() {
      this.elapsed = this.initialPhase;
      this.closeRatio = 0;
      this.yieldDeferred = false;
      this.syncFromElapsed(null, 0);
    }

    update(dt, player, game) {
      const prevState = this.state;
      this.elapsed += dt;
      this.syncFromElapsed(player, dt);
      if (prevState !== 'closed' && this.state === 'closed' && game && game.audio) {
        // Subtle mechanical click when gate closes nearby
        if (player && Math.abs(player.x - this.x) < 420) {
          game.audio.playSfx('land');
        }
      }
    }
  }

  /**
   * Stage 6 & 8 Gimmick: LoopTrackPlatform (수평을 유지하며 정해진 경로를 도는 발판)
   * Moves along a closed loop of waypoints at constant speed while keeping its top surface horizontal.
   */
  class LoopTrackPlatform {
    constructor(def) {
      this.id = def.id || `loop_${def.x || 0}_${def.y || 0}`;
      this.type = 'loop_track_platform';
      this.width = def.width || 120;
      this.height = def.height || 26;
      this.speed = def.speed || 90;
      this.style = def.style || 'clock_brass';
      this.oneWay = def.oneWay !== undefined ? Boolean(def.oneWay) : false;
      this.waypoints = Array.isArray(def.waypoints) && def.waypoints.length >= 2
        ? def.waypoints
        : [
            { x: def.x || 0, y: def.y || 0 },
            { x: (def.x || 0) + 160, y: def.y || 0 },
            { x: (def.x || 0) + 160, y: (def.y || 0) - 110 },
            { x: def.x || 0, y: (def.y || 0) - 110 }
          ];

      this.segments = [];
      this.totalLength = 0;
      for (let i = 0; i < this.waypoints.length; i++) {
        const a = this.waypoints[i];
        const b = this.waypoints[(i + 1) % this.waypoints.length];
        const len = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
        this.segments.push({ a, b, len, startDist: this.totalLength });
        this.totalLength += len;
      }

      this.initialPhase = def.phase || 0; // 0..1 fraction of loop
      this.distance = (this.initialPhase % 1) * this.totalLength;
      this.x = this.waypoints[0].x;
      this.y = this.waypoints[0].y;
      this.prevX = this.x;
      this.prevY = this.y;
      this.dx = 0;
      this.dy = 0;
      this.syncPosition();
      this.prevX = this.x;
      this.prevY = this.y;
    }

    isActive() {
      return true;
    }

    syncPosition() {
      const d = ((this.distance % this.totalLength) + this.totalLength) % this.totalLength;
      for (let i = 0; i < this.segments.length; i++) {
        const seg = this.segments[i];
        if (d <= seg.startDist + seg.len || i === this.segments.length - 1) {
          const localT = Math.max(0, Math.min(1, (d - seg.startDist) / seg.len));
          this.x = seg.a.x + (seg.b.x - seg.a.x) * localT;
          this.y = seg.a.y + (seg.b.y - seg.a.y) * localT;
          break;
        }
      }
    }

    reset() {
      this.distance = (this.initialPhase % 1) * this.totalLength;
      this.syncPosition();
      this.prevX = this.x;
      this.prevY = this.y;
      this.dx = 0;
      this.dy = 0;
    }

    update(dt) {
      this.prevX = this.x;
      this.prevY = this.y;
      this.distance = (this.distance + this.speed * dt) % this.totalLength;
      this.syncPosition();
      this.dx = this.x - this.prevX;
      this.dy = this.y - this.prevY;
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      aabbOverlap,
      Platform,
      MovingPlatform,
      CrumblingPlatform,
      StarBox,
      CrystalBlock,
      CloudSpring,
      SecretZone,
      StarPiece,
      LostLetter,
      PowerupItem,
      Checkpoint,
      GoalMailbox,
      WindZone,
      WaterGeyser,
      TimedGate,
      LoopTrackPlatform
    };
  }
  root.StarlightGame = root.StarlightGame || {};
  Object.assign(root.StarlightGame, {
    aabbOverlap,
    Platform,
    MovingPlatform,
    CrumblingPlatform,
    StarBox,
    CrystalBlock,
    CloudSpring,
    SecretZone,
    StarPiece,
    LostLetter,
    PowerupItem,
    Checkpoint,
    GoalMailbox,
    WindZone,
    WaterGeyser,
    TimedGate,
    LoopTrackPlatform
  });
})(typeof window !== 'undefined' ? window : globalThis);
