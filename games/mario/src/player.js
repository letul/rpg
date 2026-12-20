(function (root) {
  'use strict';

  const { CONFIG } = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.StarlightGame;

  const { aabbOverlap } = (typeof module !== 'undefined' && module.exports)
    ? require('./entities.js')
    : root.StarlightGame;

  class Player {
    constructor(x = 100, y = 300) {
      this.width = CONFIG.PLAYER.HITBOX_WIDTH;
      this.height = CONFIG.PLAYER.HITBOX_HEIGHT;
      this.visualWidth = CONFIG.PLAYER.VISUAL_WIDTH;
      this.visualHeight = CONFIG.PLAYER.VISUAL_HEIGHT;

      this.resetAt(x, y);
    }

    resetAt(x, y, spawnProtect = false) {
      this.x = x;
      this.y = y;
      this.prevX = x;
      this.prevY = y;
      this.vx = 0;
      this.vy = 0;
      this.facing = 1; // 1 = right, -1 = left

      this.onGround = false;
      this.wasOnGround = false;
      this.groundPlatform = null;
      this.onIce = false;

      // Wind & Updraft state (ramped smoothly inside WindZone, cleared immediately outside)
      this.windRamp = 0;
      this.activeWindVx = 0;
      this.activeWindVy = 0;

      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.isJumpRising = false;
      this.springLaunched = false;

      this.hp = CONFIG.PLAYER.MAX_HP;
      this.maxHp = CONFIG.PLAYER.MAX_HP;
      this.invincibleTimer = spawnProtect ? CONFIG.PLAYER.RESPAWN_INVINCIBLE_DURATION : 0;
      this.hurtRecoilTimer = 0;

      // Powerups
      this.hasCape = false;
      this.capeTimer = 0;
      this.isGliding = false;
      this.hasShield = false;

      // State & animation
      this.state = 'normal'; // 'normal' | 'hurt' | 'respawning' | 'clear'
      this.respawnTimer = 0;
      this.clearTimer = 0;

      this.animState = 'idle';
      this.animTime = 0;
      this.animFrame = 0;
      this.landTimer = 0;
      this.squashX = 1;
      this.squashY = 1;
      this.runDustTimer = 0;
    }

    givePowerup(type) {
      if (type === 'cape') {
        this.hasCape = true;
        this.capeTimer = CONFIG.PLAYER.STARLIGHT_CAPE_DURATION;
      } else if (type === 'shield') {
        this.hasShield = true;
      }
    }

    clearPowerups() {
      this.hasCape = false;
      this.capeTimer = 0;
      this.isGliding = false;
      this.hasShield = false;
    }

    bounceFromStomp(jumpHeld) {
      this.vy = jumpHeld ? CONFIG.PHYSICS.STOMP_BOUNCE_HIGH : CONFIG.PHYSICS.STOMP_BOUNCE_VELOCITY;
      this.onGround = false;
      this.isJumpRising = true;
      this.springLaunched = false;
      this.coyoteTimer = 0;
      this.squashX = 1.18;
      this.squashY = 0.84;
    }

    takeDamage(sourceX, game) {
      if (this.state === 'respawning' || this.state === 'clear') return false;
      if (this.invincibleTimer > 0) return false;

      const knockDir = (sourceX !== undefined && sourceX > this.x + this.width * 0.5) ? -1 : 1;

      // Moonlight Bubble shield absorbs 1 hit of contact/spike damage
      if (this.hasShield) {
        this.hasShield = false;
        this.invincibleTimer = CONFIG.PLAYER.INVINCIBLE_DURATION;
        this.hurtRecoilTimer = 0.12;
        this.vx = knockDir * CONFIG.PLAYER.HURT_KNOCKBACK_X * 0.75;
        this.vy = CONFIG.PLAYER.HURT_KNOCKBACK_Y * 0.75;
        this.onGround = false;
        if (game) {
          if (game.audio) game.audio.playSfx('shieldBreak');
          if (game.spawnParticles) {
            game.spawnParticles('shieldBreak', this.x + this.width * 0.5, this.y + this.height * 0.5, 16);
          }
          if (game.camera) game.camera.triggerShake(4, 0.14);
          game.showFloatingHint('달빛 방울이 피해를 막아 주었습니다!', this.x + 14, this.y - 12);
        }
        return true;
      }

      this.hp = Math.max(0, this.hp - 1);
      this.invincibleTimer = CONFIG.PLAYER.INVINCIBLE_DURATION;
      this.hurtRecoilTimer = CONFIG.PLAYER.HURT_RECOIL_DURATION;
      this.vx = knockDir * CONFIG.PLAYER.HURT_KNOCKBACK_X;
      this.vy = CONFIG.PLAYER.HURT_KNOCKBACK_Y;
      this.onGround = false;
      this.isJumpRising = false;
      this.squashX = 1.22;
      this.squashY = 0.80;

      if (game) {
        if (game.audio) game.audio.playSfx('hurt');
        if (game.spawnParticles) {
          game.spawnParticles('hurtSpark', this.x + this.width * 0.5, this.y + this.height * 0.5, 10);
        }
        if (game.camera) game.camera.triggerShake(5.5, 0.18);
      }

      if (this.hp <= 0 && game) {
        game.startRespawnSequence('hp');
      }
      return true;
    }

    update(dt, input, platforms, game) {
      this.prevX = this.x;
      this.prevY = this.y;
      this.wasOnGround = this.onGround;

      // Update timers
      if (this.invincibleTimer > 0) {
        this.invincibleTimer = Math.max(0, this.invincibleTimer - dt);
      }
      if (this.hurtRecoilTimer > 0) {
        this.hurtRecoilTimer = Math.max(0, this.hurtRecoilTimer - dt);
      }
      if (this.hasCape) {
        this.capeTimer -= dt;
        if (this.capeTimer <= 0) {
          this.hasCape = false;
          this.capeTimer = 0;
          this.isGliding = false;
        }
      }

      // Recover squash & stretch smoothly
      this.squashX += (1 - this.squashX) * Math.min(1, dt * 14);
      this.squashY += (1 - this.squashY) * Math.min(1, dt * 14);

      if (this.state === 'respawning') {
        this.respawnTimer = Math.max(0, this.respawnTimer - dt);
        this.animState = 'respawn';
        this.animTime += dt;
        const progress = 1 - (this.respawnTimer / CONFIG.PLAYER.RESPAWN_ANIM_DURATION);
        this.animFrame = Math.min(2, Math.floor(progress * 3));
        return;
      }

      if (this.state === 'clear') {
        this.clearTimer += dt;
        this.vx *= Math.pow(0.01, dt);
        this.vy = Math.min(CONFIG.PHYSICS.MAX_FALL_SPEED, this.vy + CONFIG.PHYSICS.GRAVITY_FALL * dt);
        this.moveAndCollide(dt, platforms, game);
        this.animState = 'clear';
        this.animTime += dt;
        this.animFrame = Math.min(5, Math.floor(this.animTime * 4.5));
        return;
      }

      // 1. Carry player with moving platform / water geyser / loop platform if grounded on one
      this.onIce = Boolean(
        this.onGround &&
        this.groundPlatform &&
        (this.groundPlatform.isIce || this.groundPlatform.style === 'ice')
      );
      if (this.onGround && this.groundPlatform && this.groundPlatform.isActive && this.groundPlatform.isActive()) {
        const gp = this.groundPlatform;
        if (gp.dx || gp.dy) {
          this.x += gp.dx || 0;
          this.y += gp.dy || 0;
        }
      }

      // 2. Coyote time & Jump buffer
      if (this.onGround) {
        this.coyoteTimer = CONFIG.PHYSICS.COYOTE_TIME;
        this.springLaunched = false;
      } else {
        this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
      }

      if (input && input.jumpJustPressed) {
        this.jumpBufferTimer = CONFIG.PHYSICS.JUMP_BUFFER_TIME;
      } else {
        this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
      }

      // 3. Horizontal movement (smooth acceleration & deceleration; controlled inertia on Ice)
      const moveDir = input ? ((input.right ? 1 : 0) - (input.left ? 1 : 0)) : 0;
      const isRunning = Boolean(input && input.run);
      const maxSpeed = isRunning ? CONFIG.PHYSICS.RUN_SPEED : CONFIG.PHYSICS.WALK_SPEED;

      if (this.hurtRecoilTimer <= 0) {
        if (moveDir !== 0) {
          this.facing = moveDir;
          const groundAccel = this.onIce ? CONFIG.PHYSICS.ICE_ACCEL : CONFIG.PHYSICS.GROUND_ACCEL;
          const baseAccel = this.onGround ? groundAccel : CONFIG.PHYSICS.AIR_ACCEL;
          const turning = (this.vx !== 0 && Math.sign(this.vx) !== moveDir);
          const turnBoost = this.onIce ? 1.38 : 1.65;
          const accel = turning ? baseAccel * turnBoost : baseAccel;
          const targetVx = moveDir * maxSpeed;

          if (this.vx < targetVx) {
            this.vx = Math.min(targetVx, this.vx + accel * dt);
          } else if (this.vx > targetVx) {
            this.vx = Math.max(targetVx, this.vx - accel * dt);
          }
        } else {
          const groundDecel = this.onIce ? CONFIG.PHYSICS.ICE_DECEL : CONFIG.PHYSICS.GROUND_DECEL;
          const decel = this.onGround ? groundDecel : CONFIG.PHYSICS.AIR_DECEL;
          if (this.vx > 0) {
            this.vx = Math.max(0, this.vx - decel * dt);
          } else if (this.vx < 0) {
            this.vx = Math.min(0, this.vx + decel * dt);
          }
        }
      }

      // 4. Jump execution (uses Coyote Time + Jump Buffer; never auto-repeats while holding button)
      if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
        this.vy = CONFIG.PHYSICS.JUMP_VELOCITY;
        this.onGround = false;
        this.groundPlatform = null;
        this.onIce = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.isJumpRising = true;
        this.springLaunched = false;
        this.squashX = 0.86;
        this.squashY = 1.16;

        if (game) {
          if (game.audio) game.audio.playSfx('jump');
          if (game.spawnParticles) {
            game.spawnParticles('jumpDust', this.x + this.width * 0.5, this.y + this.height, 6);
          }
        }
      }

      // 5. Variable jump height cut when jump button is released early during ascent
      const jumpHeld = Boolean(input && input.jumpHeld);
      if (this.isJumpRising && !this.springLaunched) {
        if (this.vy >= 0) {
          this.isJumpRising = false;
        } else if (!jumpHeld) {
          this.vy = Math.max(this.vy * CONFIG.PHYSICS.JUMP_CUT_MULTIPLIER, -340);
          this.isJumpRising = false;
        }
      }

      // 6. Gravity, Starlight Cape Gliding & WindZone / Updraft Forces
      this.isGliding = false;
      const gravity = (this.vy < 0) ? CONFIG.PHYSICS.GRAVITY_RISE : CONFIG.PHYSICS.GRAVITY_FALL;
      this.vy += gravity * dt;

      // Check WindZone / Updraft overlap (Stage 4 & Stage 8)
      let insideWind = null;
      if (game && Array.isArray(game.windZones)) {
        for (let i = 0; i < game.windZones.length; i++) {
          const wz = game.windZones[i];
          if (wz && wz.containsPlayer(this)) {
            insideWind = wz;
            break;
          }
        }
      }

      if (insideWind) {
        // Ramp wind smoothly over ~0.20s so it never jerks the player abruptly
        this.windRamp = Math.min(1, this.windRamp + dt * 5.0);
        this.activeWindVx = (insideWind.vx || 0) * this.windRamp;
        this.activeWindVy = (insideWind.vy || 0) * this.windRamp;

        if (insideWind.vy < 0) {
          // Updraft lifts Lumi smoothly upward
          const targetLiftVy = insideWind.vy * (jumpHeld ? 1.15 : 0.92) * this.windRamp;
          if (this.vy > targetLiftVy) {
            this.vy = Math.max(targetLiftVy, this.vy - 2600 * dt);
          }
          if (this.vy < -40) {
            this.onGround = false;
            this.groundPlatform = null;
          }
        }
      } else {
        // Immediately stop applying extra wind acceleration once outside the wind zone!
        this.windRamp = 0;
        this.activeWindVx = 0;
        this.activeWindVy = 0;
      }

      if (this.hasCape && !this.onGround && this.vy > 0 && jumpHeld) {
        this.isGliding = true;
        if (this.vy > CONFIG.PHYSICS.GLIDE_MAX_FALL_SPEED) {
          this.vy = CONFIG.PHYSICS.GLIDE_MAX_FALL_SPEED;
        }
      } else if (this.vy > CONFIG.PHYSICS.MAX_FALL_SPEED) {
        this.vy = CONFIG.PHYSICS.MAX_FALL_SPEED;
      }

      // 7. Substepped movement & collision resolution
      const preFallVy = this.vy;
      this.moveAndCollide(dt, platforms, game);

      // Update onIce after collision resolution
      this.onIce = Boolean(
        this.onGround &&
        this.groundPlatform &&
        (this.groundPlatform.isIce || this.groundPlatform.style === 'ice')
      );

      // 8. Landing feedback
      if (!this.wasOnGround && this.onGround) {
        this.landTimer = 0.18;
        const impact = Math.min(1, Math.max(0.2, preFallVy / CONFIG.PHYSICS.MAX_FALL_SPEED));
        this.squashX = 1 + 0.18 * impact;
        this.squashY = 1 - 0.16 * impact;
        if (game && preFallVy > 180) {
          if (game.audio) game.audio.playSfx('land');
          if (game.spawnParticles) {
            game.spawnParticles('landDust', this.x + this.width * 0.5, this.y + this.height, 7);
          }
        }
      }

      // Running grass/leaf particles
      if (this.onGround && Math.abs(this.vx) > 180) {
        this.runDustTimer -= dt;
        if (this.runDustTimer <= 0) {
          this.runDustTimer = isRunning ? 0.11 : 0.18;
          if (game && game.spawnParticles) {
            game.spawnParticles('leafStep', this.x + this.width * 0.5, this.y + this.height, 2);
          }
        }
      }

      // 9. Update animation state & frame
      this.updateAnimation(dt);
    }

    moveAndCollide(dt, platforms, game) {
      const activePlatforms = Array.isArray(platforms)
        ? platforms.filter((p) => p && (!p.isActive || p.isActive()))
        : [];

      const totalDx = (this.vx + (this.activeWindVx || 0)) * dt;
      const totalDy = this.vy * dt;
      const maxDelta = Math.max(Math.abs(totalDx), Math.abs(totalDy));
      const steps = Math.max(1, Math.ceil(maxDelta / CONFIG.PHYSICS.SUBSTEP_MAX_DELTA_PX));
      const stepDx = totalDx / steps;
      const stepDy = totalDy / steps;

      this.onGround = false;
      this.groundPlatform = null;

      for (let s = 0; s < steps; s++) {
        // Horizontal step
        if (stepDx !== 0) {
          this.x += stepDx;
          for (let i = 0; i < activePlatforms.length; i++) {
            const p = activePlatforms[i];
            if (p.oneWay) continue;

            if (aabbOverlap(this.x, this.y, this.width, this.height, p.x, p.y, p.width, p.height)) {
              // Small ledge smoothing: if feet are within 4px of top of platform and not rising fast, step up
              const footOverlap = (this.y + this.height) - p.y;
              if (footOverlap > 0 && footOverlap <= 4 && this.vy >= 0) {
                this.y = p.y - this.height;
                continue;
              }

              if (stepDx > 0) {
                this.x = p.x - this.width;
              } else {
                this.x = p.x + p.width;
              }
              this.vx = 0;
            }
          }
        }

        // Vertical step
        const subPrevBottom = this.y + this.height;
        const subPrevTop = this.y;
        this.y += stepDy;

        for (let i = 0; i < activePlatforms.length; i++) {
          const p = activePlatforms[i];
          if (!p.isActive || !p.isActive()) continue;

          if (!aabbOverlap(this.x, this.y, this.width, this.height, p.x, p.y, p.width, p.height)) {
            continue;
          }

          if (this.vy < 0) {
            // Rising: ignore one-way platforms
            if (p.oneWay) continue;

            if (subPrevTop >= p.y + p.height - 12) {
              // Check corner correction so grazing a ceiling edge doesn't snag the jump
              const leftOverlap = (p.x + p.width) - this.x;
              const rightOverlap = (this.x + this.width) - p.x;
              const cc = CONFIG.PHYSICS.CORNER_CORRECTION_PX;

              if (leftOverlap > 0 && leftOverlap <= cc && !this.isBoxSolidAt(this.x + leftOverlap, this.y, activePlatforms)) {
                this.x += leftOverlap;
                continue;
              }
              if (rightOverlap > 0 && rightOverlap <= cc && !this.isBoxSolidAt(this.x - rightOverlap, this.y, activePlatforms)) {
                this.x -= rightOverlap;
                continue;
              }

              // Solid ceiling bonk
              this.y = p.y + p.height;
              this.vy = 0;
              this.isJumpRising = false;
              this.springLaunched = false;

              if (typeof p.hitFromBelow === 'function') {
                p.hitFromBelow(this, game);
              }
            }
          } else {
            // Falling or flat
            const tolerance = p.oneWay ? 10 : 16;
            if (subPrevBottom <= p.y + tolerance + Math.max(0, p.dy || 0)) {
              this.y = p.y - this.height;
              this.vy = 0;
              this.onGround = true;
              this.groundPlatform = p;
              this.isJumpRising = false;

              if (p.type === 'crumbling_platform' && typeof p.triggerWarning === 'function') {
                p.triggerWarning(game);
              }
            } else if (!p.oneWay) {
              // Deep overlap recovery (prevents ever getting wedged inside a moving block)
              const centerP = p.x + p.width * 0.5;
              const centerMe = this.x + this.width * 0.5;
              if (centerMe < centerP) {
                this.x = p.x - this.width;
              } else {
                this.x = p.x + p.width;
              }
            }
          }
        }
      }

      // Clamp left level boundary
      if (this.x < 0) {
        this.x = 0;
        if (this.vx < 0) this.vx = 0;
      }
      if (game && game.currentLevel && this.x + this.width > game.currentLevel.width) {
        this.x = game.currentLevel.width - this.width;
        if (this.vx > 0) this.vx = 0;
      }
    }

    isBoxSolidAt(testX, testY, activePlatforms) {
      for (let i = 0; i < activePlatforms.length; i++) {
        const p = activePlatforms[i];
        if (p.oneWay) continue;
        if (aabbOverlap(testX, testY, this.width, this.height, p.x, p.y, p.width, p.height)) {
          return true;
        }
      }
      return false;
    }

    updateAnimation(dt) {
      this.animTime += dt;
      if (this.landTimer > 0) {
        this.landTimer = Math.max(0, this.landTimer - dt);
      }

      const prevState = this.animState;
      const absVx = Math.abs(this.vx);

      if (this.hurtRecoilTimer > 0) {
        this.animState = 'hurt';
      } else if (!this.onGround) {
        if (this.isGliding) {
          this.animState = 'glide';
        } else if (this.vy < -130) {
          this.animState = 'jumpRise';
        } else if (this.vy <= 130) {
          this.animState = 'jumpPeak';
        } else {
          this.animState = 'fall';
        }
      } else if (this.landTimer > 0 && absVx < 65) {
        this.animState = 'land';
      } else if (absVx > 245) {
        this.animState = 'run';
      } else if (absVx > 15) {
        this.animState = 'walk';
      } else {
        this.animState = 'idle';
      }

      if (this.animState !== prevState) {
        this.animTime = 0;
      }

      switch (this.animState) {
        case 'idle':
          // 6 frames (breathing, blink on frame 4, slow tail sway)
          this.animFrame = Math.floor(this.animTime * 4.2) % 6;
          break;
        case 'walk':
          // 8 frames synced to movement speed so boots never slide on ground
          this.animFrame = Math.floor(this.animTime * (6.5 + (absVx / CONFIG.PHYSICS.WALK_SPEED) * 4.5)) % 8;
          break;
        case 'run':
          // 8 frames synced to run speed
          this.animFrame = Math.floor(this.animTime * (10.0 + (absVx / CONFIG.PHYSICS.RUN_SPEED) * 5.5)) % 8;
          break;
        case 'jumpRise':
        case 'jumpPeak':
        case 'fall':
          // 2 frames each
          this.animFrame = Math.floor(this.animTime * 8) % 2;
          break;
        case 'glide':
          // 4 frames
          this.animFrame = Math.floor(this.animTime * 7) % 4;
          break;
        case 'land': {
          // 3 frames (squash -> mid-recover -> upright)
          const p = 1 - Math.max(0, Math.min(1, this.landTimer / 0.18));
          this.animFrame = Math.min(2, Math.floor(p * 3));
          break;
        }
        case 'hurt':
          // 3 frames
          this.animFrame = Math.min(2, Math.floor(this.animTime * 12));
          break;
        case 'respawn':
          // 3 frames
          this.animFrame = Math.min(2, Math.floor(this.animTime * 5));
          break;
        case 'clear':
          // 6 frames
          this.animFrame = Math.min(5, Math.floor(this.animTime * 4.5));
          break;
        default:
          this.animFrame = 0;
          break;
      }
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Player };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.Player = Player;
})(typeof window !== 'undefined' ? window : globalThis);
