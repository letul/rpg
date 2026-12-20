(function (root) {
  'use strict';

  const { CONFIG } = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.StarlightGame;

  class Camera {
    constructor(width = CONFIG.LOGICAL_WIDTH, height = CONFIG.LOGICAL_HEIGHT) {
      this.width = width;
      this.height = height;
      this.x = 0;
      this.y = 0;
      this.lookaheadX = 0;
      this.levelWidth = width * 3;
      this.levelHeight = height;

      this.shakeTime = 0;
      this.shakeDuration = 0;
      this.shakeIntensity = 0;
      this.shakeOffsetX = 0;
      this.shakeOffsetY = 0;
      this.enableShake = true;
    }

    setLevelBounds(levelWidth, levelHeight) {
      this.levelWidth = Math.max(this.width, levelWidth || this.width);
      this.levelHeight = Math.max(this.height, levelHeight || this.height);
      this.clamp();
    }

    snapTo(target) {
      if (!target) return;
      const facing = target.facing || 1;
      this.lookaheadX = facing * CONFIG.CAMERA.LOOKAHEAD_X * 0.6;
      const centerX = target.x + target.width * 0.5 + this.lookaheadX;
      const footY = target.y + target.height;

      this.x = centerX - this.width * 0.45;
      this.y = footY - this.height * 0.62;
      this.shakeTime = 0;
      this.shakeOffsetX = 0;
      this.shakeOffsetY = 0;
      this.clamp();
    }

    triggerShake(intensity = 5, duration = 0.16) {
      if (!this.enableShake) return;
      this.shakeIntensity = Math.min(8, intensity);
      this.shakeDuration = Math.min(0.28, duration);
      this.shakeTime = this.shakeDuration;
    }

    update(dt, target) {
      if (!target) return;

      const movingSpeedRatio = Math.min(1, Math.abs(target.vx || 0) / CONFIG.PHYSICS.WALK_SPEED);
      const desiredLookahead = (target.facing || 1) * CONFIG.CAMERA.LOOKAHEAD_X * (0.35 + 0.65 * movingSpeedRatio);
      this.lookaheadX += (desiredLookahead - this.lookaheadX) * Math.min(1, dt * CONFIG.CAMERA.LOOKAHEAD_LERP);

      const targetCenterX = target.x + target.width * 0.5 + this.lookaheadX;
      const desiredX = targetCenterX - this.width * 0.46;
      this.x += (desiredX - this.x) * Math.min(1, dt * CONFIG.CAMERA.SMOOTH_X);

      // Vertical deadzone so normal jumps don't bob the camera
      const footY = target.y + target.height;
      const screenY = footY - this.y;
      let desiredY = this.y;

      if (target.onGround) {
        // When grounded, gently align floor to comfortable lower third if outside tight band
        const idealScreenY = this.height * 0.64;
        if (Math.abs(screenY - idealScreenY) > 48) {
          desiredY = footY - idealScreenY;
        }
      } else {
        if (screenY < CONFIG.CAMERA.DEADZONE_TOP) {
          desiredY = footY - CONFIG.CAMERA.DEADZONE_TOP;
        } else if (screenY > CONFIG.CAMERA.DEADZONE_BOTTOM) {
          desiredY = footY - CONFIG.CAMERA.DEADZONE_BOTTOM;
        }
      }

      this.y += (desiredY - this.y) * Math.min(1, dt * CONFIG.CAMERA.SMOOTH_Y);
      this.clamp();

      // Update gentle screen shake
      if (this.enableShake && this.shakeTime > 0) {
        this.shakeTime = Math.max(0, this.shakeTime - dt);
        const progress = this.shakeDuration > 0 ? (this.shakeTime / this.shakeDuration) : 0;
        const mag = this.shakeIntensity * progress;
        this.shakeOffsetX = Math.sin(this.shakeTime * 75) * mag;
        this.shakeOffsetY = Math.cos(this.shakeTime * 90) * mag * 0.7;
      } else {
        this.shakeTime = 0;
        this.shakeOffsetX = 0;
        this.shakeOffsetY = 0;
      }
    }

    clamp() {
      const maxX = Math.max(0, this.levelWidth - this.width);
      const maxY = Math.max(0, this.levelHeight - this.height);
      this.x = Math.max(0, Math.min(maxX, this.x));
      this.y = Math.max(0, Math.min(maxY, this.y));
    }

    getRenderOffset() {
      return {
        x: Math.round((this.x + this.shakeOffsetX) * 10) / 10,
        y: Math.round((this.y + this.shakeOffsetY) * 10) / 10
      };
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Camera };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.Camera = Camera;
})(typeof window !== 'undefined' ? window : globalThis);
