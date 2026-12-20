(function (root) {
  'use strict';

  const { CONFIG } = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.StarlightGame;

  const { aabbOverlap } = (typeof module !== 'undefined' && module.exports)
    ? require('./entities.js')
    : root.StarlightGame;

  class Enemy {
    constructor(def) {
      this.id = def.id || `enemy_${def.enemyType}_${def.x}_${def.y}`;
      this.enemyType = def.enemyType || 'slime'; // 'slime' | 'thorn' | 'moth'
      this.spawnX = def.x;
      this.spawnY = def.y;
      this.x = def.x;
      this.y = def.y;

      if (this.enemyType === 'slime') {
        this.width = 40;
        this.height = 32;
        this.speed = def.speed || 68;
        this.stompable = true;
      } else if (this.enemyType === 'thorn') {
        this.width = 42;
        this.height = 36;
        this.speed = def.speed || 44;
        this.stompable = false;
      } else {
        // 'moth'
        this.width = 42;
        this.height = 34;
        this.speed = def.speed || 82;
        this.stompable = true;
      }

      this.minX = def.minX !== undefined ? def.minX : this.spawnX - 110;
      this.maxX = def.maxX !== undefined ? def.maxX : this.spawnX + 110;
      this.baseY = this.spawnY;
      this.ampY = def.ampY !== undefined ? def.ampY : 26;
      this.freqY = def.freqY !== undefined ? def.freqY : 2.6;

      this.initialDir = def.dir || -1;
      this.dir = this.initialDir;
      this.alive = true;
      this.deathTimer = 0;
      this.animTime = (def.x * 0.05) % 6.28;
    }

    reset() {
      this.x = this.spawnX;
      this.y = this.spawnY;
      this.dir = this.initialDir;
      this.alive = true;
      this.deathTimer = 0;
      this.animTime = 0;
    }

    defeat() {
      this.alive = false;
      this.deathTimer = 0.35;
    }

    update(dt, platforms) {
      if (!this.alive) {
        if (this.deathTimer > 0) {
          this.deathTimer = Math.max(0, this.deathTimer - dt);
        }
        return;
      }

      this.animTime += dt;

      if (this.enemyType === 'moth') {
        this.x += this.dir * this.speed * dt;
        if (this.x <= this.minX) {
          this.x = this.minX;
          this.dir = 1;
        } else if (this.x + this.width >= this.maxX) {
          this.x = this.maxX - this.width;
          this.dir = -1;
        }
        this.y = this.baseY + Math.sin(this.animTime * this.freqY) * this.ampY;
        return;
      }

      // Ground patrol for slime & thorn
      const nextX = this.x + this.dir * this.speed * dt;

      if (nextX <= this.minX) {
        this.x = this.minX;
        this.dir = 1;
        return;
      }
      if (nextX + this.width >= this.maxX) {
        this.x = this.maxX - this.width;
        this.dir = -1;
        return;
      }

      // Check wall collision & floor ledge ahead if platforms provided
      if (Array.isArray(platforms) && platforms.length > 0) {
        const probeX = this.dir > 0 ? nextX + this.width + 2 : nextX - 2;
        const footY = this.y + this.height;
        let hitWall = false;
        let hasGroundAhead = false;

        for (let i = 0; i < platforms.length; i++) {
          const p = platforms[i];
          if (!p.isActive || !p.isActive()) continue;

          // Wall check
          if (!p.oneWay && aabbOverlap(nextX, this.y + 4, this.width, this.height - 8, p.x, p.y, p.width, p.height)) {
            hitWall = true;
            break;
          }

          // Floor ahead probe
          if (probeX >= p.x && probeX <= p.x + p.width && Math.abs(footY - p.y) <= 10) {
            hasGroundAhead = true;
          }
        }

        if (hitWall || !hasGroundAhead) {
          this.dir = -this.dir;
          return;
        }
      }

      this.x = nextX;
    }

    /**
     * Evaluates collision between player and enemy.
     * Returns 'none' | 'stomp' | 'damage'
     */
    checkInteraction(player) {
      if (!this.alive || !player || player.state === 'respawning' || player.state === 'clear') {
        return 'none';
      }

      // Slightly forgiving inner hurtbox for fair gameplay
      const ex = this.x + 3;
      const ey = this.y + 3;
      const ew = this.width - 6;
      const eh = this.height - 4;

      if (!aabbOverlap(player.x, player.y, player.width, player.height, ex, ey, ew, eh)) {
        return 'none';
      }

      // Spiky Chestnut Burr ('thorn') can NEVER be stomped!
      if (!this.stompable) {
        return 'damage';
      }

      // Stomp check uses:
      // 1) Current downward velocity (player is falling: vy > 0)
      // 2) Previous frame foot position (prevBottom) relative to enemy top
      // 3) Current vertical/horizontal alignment so side hits are never stomps
      const prevBottom = (player.prevY !== undefined ? player.prevY : player.y) + player.height;
      const currBottom = player.y + player.height;
      const enemyMidY = this.y + this.height * 0.52;

      const wasAbove = prevBottom <= this.y + this.height * 0.48 + 4;
      const isFalling = player.vy > 0;
      const isInTopHalf = currBottom <= enemyMidY + Math.max(8, player.vy * 0.03);

      if (isFalling && wasAbove && isInTopHalf) {
        return 'stomp';
      }

      return 'damage';
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Enemy };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.Enemy = Enemy;
})(typeof window !== 'undefined' ? window : globalThis);
