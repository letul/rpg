(function (root) {
  'use strict';

  const { CONFIG } = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.StarlightGame;

  const { StorageManager } = (typeof module !== 'undefined' && module.exports)
    ? require('./storage.js')
    : root.StarlightGame;

  const { AudioManager } = (typeof module !== 'undefined' && module.exports)
    ? require('./audio.js')
    : root.StarlightGame;

  const { Camera } = (typeof module !== 'undefined' && module.exports)
    ? require('./camera.js')
    : root.StarlightGame;

  const {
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
  } = (typeof module !== 'undefined' && module.exports)
    ? require('./entities.js')
    : root.StarlightGame;

  const { Enemy } = (typeof module !== 'undefined' && module.exports)
    ? require('./enemies.js')
    : root.StarlightGame;

  const { Player } = (typeof module !== 'undefined' && module.exports)
    ? require('./player.js')
    : root.StarlightGame;

  const { LEVELS } = (typeof module !== 'undefined' && module.exports)
    ? require('./levels.js')
    : root.StarlightGame;

  const { AssetManager } = (typeof module !== 'undefined' && module.exports)
    ? require('./assets.js')
    : root.StarlightGame;

  const { ArtRenderer } = (typeof module !== 'undefined' && module.exports)
    ? require('./art.js')
    : root.StarlightGame;

  const { UIRenderer, formatTime } = (typeof module !== 'undefined' && module.exports)
    ? require('./ui.js')
    : root.StarlightGame;

  class StarlightPostmanGame {
    constructor(options = {}) {
      this.canvas = options.canvas || null;
      this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
      this.storage = options.storage || new StorageManager();
      this.audio = options.audio || new AudioManager(this.storage.data.settings);
      this.camera = new Camera(CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT);
      this.camera.enableShake = Boolean(this.storage.data.settings.screenShake);
      this.assets = options.assets || (AssetManager ? new AssetManager() : null);
      this.art = new ArtRenderer(this.assets);
      this.ui = new UIRenderer(this);

      this.mode = 'title'; // 'title' | 'playing' | 'paused' | 'stageClear' | 'ending'
      this.currentStageId = 1;
      this.currentLevel = null;

      this.player = new Player(100, 300);
      this.titleDemoPlayer = new Player(220, 492);
      this.platforms = [];
      this.movingPlatforms = [];
      this.crumblingPlatforms = [];
      this.windZones = [];
      this.waterGeysers = [];
      this.timedGates = [];
      this.loopPlatforms = [];
      this.starBoxes = [];
      this.crystalBlocks = [];
      this.springs = [];
      this.secretZones = [];
      this.checkpoints = [];
      this.enemies = [];
      this.stars = [];
      this.letters = [];
      this.powerups = [];
      this.goal = null;

      this.stageStars = 0;
      this.stageLetters = [false, false, false];
      this.stageTime = 0;
      this.elapsedTime = 0;
      this.accumulator = 0;

      this.activeCheckpointId = null;
      this.checkpointSnapshot = null;

      this.particles = [];
      this.floatingHints = [];
      this.bannerText = '';
      this.bannerTimer = 0;
      this.activeTutorialText = '';

      this.input = {
        left: false,
        right: false,
        run: false,
        jumpHeld: false,
        jumpJustPressed: false
      };
      this.jumpKeyPhysicalDown = false;

      this.boundKeyDown = null;
      this.boundKeyUp = null;
      this.boundVisibility = null;
      this.boundBlur = null;
      this.rafId = null;
      this.lastFrameTime = 0;

      if (this.assets && typeof this.assets.loadAll === 'function') {
        this.assets.loadAll(() => {
          this.render();
        });
      }
    }

    /**
     * Resets all held input flags so player never auto-moves after respawn or menu transitions
     */
    resetInputState() {
      this.input.left = false;
      this.input.right = false;
      this.input.run = false;
      this.input.jumpHeld = false;
      this.input.jumpJustPressed = false;
      this.jumpKeyPhysicalDown = false;
    }

    /**
     * Loads and initializes a stage by ID (1..3).
     * Blocks entering locked stages unless `allowLocked` is true (for automated verification).
     */
    loadStage(stageId, allowLocked = false) {
      const def = LEVELS[stageId];
      if (!def) return false;
      if (!allowLocked && !this.storage.isStageUnlocked(stageId)) {
        return false;
      }

      this.resetInputState();
      this.currentStageId = stageId;
      this.currentLevel = def;
      this.storage.markStageEntered(stageId);

      // Build entity arrays cleanly (no leftover collision objects from previous stage)
      this.platforms = (def.platforms || []).map((p) => new Platform(p));
      this.movingPlatforms = (def.movingPlatforms || []).map((p) => new MovingPlatform(p));
      this.crumblingPlatforms = (def.crumblingPlatforms || []).map((p) => new CrumblingPlatform(p));
      this.windZones = (def.windZones || []).map((wz) => new WindZone(wz));
      this.waterGeysers = (def.waterGeysers || []).map((g) => new WaterGeyser(g));
      this.timedGates = (def.timedGates || []).map((tg) => new TimedGate(tg));
      this.loopPlatforms = (def.loopPlatforms || []).map((lp) => new LoopTrackPlatform(lp));
      this.starBoxes = (def.starBoxes || []).map((b) => new StarBox(b));
      this.crystalBlocks = (def.crystalBlocks || []).map((c) => new CrystalBlock(c));
      this.springs = (def.springs || []).map((s) => new CloudSpring(s));
      this.secretZones = (def.secretZones || []).map((z) => new SecretZone(z));
      this.checkpoints = (def.checkpoints || []).map((cp) => new Checkpoint(cp));
      this.enemies = (def.enemies || []).map((e) => new Enemy(e));
      this.stars = (def.stars || []).map((st, idx) => new StarPiece({ ...st, id: `star_${stageId}_${idx}` }));
      this.letters = (def.letters || []).map((lt) => new LostLetter(lt));
      this.powerups = (def.powerups || []).map((pw) => new PowerupItem(pw));
      this.goal = def.goal ? new GoalMailbox(def.goal) : null;

      this.particles = [];
      this.floatingHints = [];
      this.stageStars = 0;
      // Start with previously saved letter status displayed or track fresh + saved
      this.stageLetters = [false, false, false];
      this.stageTime = 0;
      this.bannerText = `${def.name}`;
      this.bannerTimer = 1.4;
      this.activeTutorialText = '';

      this.player.resetAt(def.spawn.x, def.spawn.y, false);
      // Settle player onto spawn floor if within a few pixels
      this.player.moveAndCollide(CONFIG.FIXED_DT, this.getAllSolidPlatforms(), this);

      this.camera.setLevelBounds(def.width, def.height);
      this.camera.snapTo(this.player);

      this.activeCheckpointId = null;
      this.checkpointSnapshot = this.createSnapshot(def.spawn.x, def.spawn.y);

      this.mode = 'playing';
      this.audio.playBgm(def.bgm, true);
      this.syncMenuOverlays();
      return true;
    }

    getAllSolidPlatforms() {
      return [
        ...this.platforms,
        ...this.movingPlatforms,
        ...this.crumblingPlatforms,
        ...this.waterGeysers,
        ...this.loopPlatforms,
        ...this.timedGates,
        ...this.starBoxes,
        ...this.crystalBlocks
      ];
    }

    /**
     * Captures a snapshot of collectibles and interactive blocks at stage start or checkpoint activation
     */
    createSnapshot(respawnX, respawnY) {
      return {
        respawnX,
        respawnY,
        stageStars: this.stageStars,
        stageLetters: [...this.stageLetters],
        stars: this.stars.map((s) => ({ id: s.id, state: s.getState() })),
        letters: this.letters.map((l) => ({ id: l.id, state: l.getState() })),
        starBoxes: this.starBoxes.map((b) => ({ id: b.id, state: b.getState() })),
        crystalBlocks: this.crystalBlocks.map((c) => ({ id: c.id, state: c.getState() })),
        powerups: this.powerups.filter((p) => !p.isDynamic).map((p) => ({ id: p.id, state: p.getState() }))
      };
    }

    /**
     * Restores the stage to the latest checkpoint snapshot so post-checkpoint items cannot be farmed
     */
    restoreSnapshot(snap) {
      if (!snap) return;

      this.stageStars = snap.stageStars;
      this.stageLetters = [...snap.stageLetters];

      const starMap = new Map(snap.stars.map((s) => [s.id, s.state]));
      this.stars.forEach((s) => {
        if (starMap.has(s.id)) s.setState(starMap.get(s.id));
      });

      const letterMap = new Map(snap.letters.map((l) => [l.id, l.state]));
      this.letters.forEach((l) => {
        if (letterMap.has(l.id)) l.setState(letterMap.get(l.id));
      });

      const boxMap = new Map(snap.starBoxes.map((b) => [b.id, b.state]));
      this.starBoxes.forEach((b) => {
        if (boxMap.has(b.id)) b.setState(boxMap.get(b.id));
      });

      const crysMap = new Map(snap.crystalBlocks.map((c) => [c.id, c.state]));
      this.crystalBlocks.forEach((c) => {
        if (crysMap.has(c.id)) c.setState(crysMap.get(c.id));
      });

      // Remove dynamically spawned powerups and restore placed powerups
      this.powerups = this.powerups.filter((p) => !p.isDynamic);
      const pwMap = new Map(snap.powerups.map((p) => [p.id, p.state]));
      this.powerups.forEach((p) => {
        if (pwMap.has(p.id)) p.setState(pwMap.get(p.id));
      });

      // Reset enemies and all moving/crumbling/gimmick platforms to safe initial states
      this.enemies.forEach((e) => e.reset());
      this.movingPlatforms.forEach((mp) => mp.reset());
      this.crumblingPlatforms.forEach((cp) => cp.reset());
      this.windZones.forEach((wz) => wz.reset());
      this.waterGeysers.forEach((g) => g.reset());
      this.timedGates.forEach((tg) => tg.reset());
      this.loopPlatforms.forEach((lp) => lp.reset());

      // Reset player at checkpoint with full 3 Hearts, cleared temporary powerups, and spawn protection
      this.resetInputState();
      this.player.resetAt(snap.respawnX, snap.respawnY, true);
      this.player.clearPowerups();
      this.player.moveAndCollide(CONFIG.FIXED_DT, this.getAllSolidPlatforms(), this);
      this.camera.snapTo(this.player);
    }

    activateCheckpoint(cp) {
      this.activeCheckpointId = cp.id;
      this.player.hp = this.player.maxHp;
      this.checkpointSnapshot = this.createSnapshot(cp.respawnX, cp.respawnY);
      this.bannerText = '체크포인트 활성화! 체력이 모두 회복되었습니다';
      this.bannerTimer = 2.4;
      this.audio.playSfx('checkpoint');
      this.spawnParticles('checkpointGlow', cp.x + cp.width * 0.5, cp.y - 48, 18);
    }

    startRespawnSequence() {
      if (this.player.state === 'respawning' || this.player.state === 'clear') return;
      this.resetInputState();
      this.player.state = 'respawning';
      this.player.respawnTimer = CONFIG.PLAYER.RESPAWN_ANIM_DURATION;
      this.player.vx = 0;
      this.player.vy = 0;
      this.audio.playSfx('hurt');
      this.spawnParticles('starBurst', this.player.x + this.player.width * 0.5, this.player.y + 24, 16);
      this.bannerText = '체크포인트로 돌아갑니다... (R 키로 즉시 재시작)';
      this.bannerTimer = 1.4;
    }

    completeRespawnNow() {
      if (!this.checkpointSnapshot) return;
      this.restoreSnapshot(this.checkpointSnapshot);
      this.spawnParticles('checkpointGlow', this.player.x + this.player.width * 0.5, this.player.y + 24, 14);
      this.bannerText = '체크포인트에서 다시 출발합니다!';
      this.bannerTimer = 1.6;
    }

    collectStars(count, x, y) {
      this.stageStars += count;
      this.audio.playSfx('star');
      this.spawnParticles('starBurst', x, y, Math.min(12, 5 + count * 2));
    }

    collectLetter(index, x, y, label) {
      if (index >= 0 && index < 3) {
        this.stageLetters[index] = true;
      }
      this.audio.playSfx('letter');
      this.spawnParticles('starBurst', x, y, 16);
      this.bannerText = `특별 수집품 발견: ${label}`;
      this.bannerTimer = 2.5;
    }

    spawnDynamicPowerup(powerupType, x, y) {
      const pw = new PowerupItem({
        id: `dyn_pw_${Date.now()}_${Math.random()}`,
        powerupType,
        x,
        y,
        isDynamic: true
      });
      this.powerups.push(pw);
      this.spawnParticles('starBurst', x + 18, y + 18, 8);
    }

    activatePowerup(powerupType, x, y) {
      this.player.givePowerup(powerupType);
      this.audio.playSfx('powerup');
      this.spawnParticles('starBurst', x, y, 14);
      if (powerupType === 'cape') {
        this.bannerText = '별빛 망토 활성화! 공중에서 Space를 누르면 활강합니다';
      } else {
        this.bannerText = '달빛 방울 보호막 활성화! 피해 1회를 막아 줍니다';
      }
      this.bannerTimer = 2.4;
    }

    showFloatingHint(text) {
      this.bannerText = text;
      this.bannerTimer = 2.2;
    }

    triggerStageClear(goal) {
      this.resetInputState();
      this.player.state = 'clear';
      this.player.clearTimer = 0;
      this.player.vx = 0;
      this.player.facing = 1;
      this.audio.playSfx('clear');
      this.spawnParticles('clearConfetti', goal.x + goal.width * 0.5, goal.y - 60, 28);
      this.bannerText = '편지 배달 완료!';
      this.bannerTimer = 2.0;

      // Save progress immediately
      this.storage.recordStageClear(
        this.currentStageId,
        this.stageStars,
        this.stageTime,
        this.stageLetters
      );
    }

    spawnParticles(kind, x, y, count = 8) {
      for (let i = 0; i < count; i++) {
        if (this.particles.length >= CONFIG.PARTICLES.MAX_COUNT) {
          this.particles.shift();
        }
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        let speed = 40 + Math.random() * 90;
        let vyBias = -30;
        let color = '#ffe066';
        let size = 4 + Math.random() * 3;
        let life = 0.35 + Math.random() * 0.25;
        let shape = 'circle';

        if (kind === 'jumpDust' || kind === 'landDust' || kind === 'cloudPuff') {
          color = '#fff6eb';
          speed = 25 + Math.random() * 55;
          vyBias = -15;
          size = 5 + Math.random() * 3;
        } else if (kind === 'leafStep') {
          color = '#63e6be';
          speed = 20 + Math.random() * 40;
          vyBias = -25;
          size = 3.5;
        } else if (kind === 'starBurst' || kind === 'checkpointGlow' || kind === 'clearConfetti') {
          color = (i % 2 === 0) ? '#ffe066' : '#fff5b8';
          if (kind === 'clearConfetti' && i % 3 === 0) color = '#ff8fab';
          speed = 55 + Math.random() * 110;
          vyBias = -60;
          size = 5 + Math.random() * 3;
          life = 0.45 + Math.random() * 0.30;
          shape = 'star';
        } else if (kind === 'crystalShard' || kind === 'shieldBreak') {
          color = '#9bf6ff';
          speed = 65 + Math.random() * 100;
          vyBias = -50;
          size = 4.5;
        } else if (kind === 'stompRing') {
          color = '#d8cff0';
          speed = 70 + Math.random() * 70;
          vyBias = -20;
          size = 5;
        } else if (kind === 'hurtSpark') {
          color = '#ff6b8b';
          speed = 65 + Math.random() * 80;
          vyBias = -40;
          size = 4.5;
        } else if (kind === 'crumble') {
          color = '#8d7fb3';
          speed = 30 + Math.random() * 50;
          vyBias = 20;
          size = 4.5;
        }

        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed + vyBias,
          color,
          size,
          life,
          maxLife: life,
          shape,
          rot: Math.random() * Math.PI * 2
        });
      }
    }

    /**
     * Advances simulation by a single fixed timestep `dt`
     */
    stepPhysics(dt) {
      this.elapsedTime += dt;

      if (this.mode === 'title') {
        // Animate Lumi on the title screen preview
        this.titleDemoPlayer.vx = 135;
        this.titleDemoPlayer.onGround = true;
        this.titleDemoPlayer.updateAnimation(dt);
        return;
      }

      if (this.mode !== 'playing') {
        // When paused, stageClear, or ending, freeze all gameplay timers & entities!
        return;
      }

      if (this.bannerTimer > 0) {
        this.bannerTimer = Math.max(0, this.bannerTimer - dt);
      }

      // 1. Update Moving & Crumbling platforms, Gimmicks, StarBoxes, CrystalBlocks, Springs
      for (let i = 0; i < this.movingPlatforms.length; i++) {
        this.movingPlatforms[i].update(dt);
      }
      for (let i = 0; i < this.crumblingPlatforms.length; i++) {
        this.crumblingPlatforms[i].update(dt, this.player, this);
      }
      for (let i = 0; i < this.windZones.length; i++) {
        this.windZones[i].update(dt);
      }
      for (let i = 0; i < this.waterGeysers.length; i++) {
        this.waterGeysers[i].update(dt);
      }
      for (let i = 0; i < this.loopPlatforms.length; i++) {
        this.loopPlatforms[i].update(dt);
      }
      for (let i = 0; i < this.timedGates.length; i++) {
        this.timedGates[i].update(dt, this.player, this);
      }
      for (let i = 0; i < this.starBoxes.length; i++) {
        this.starBoxes[i].update(dt);
      }
      for (let i = 0; i < this.crystalBlocks.length; i++) {
        this.crystalBlocks[i].update(dt);
      }
      for (let i = 0; i < this.springs.length; i++) {
        this.springs[i].update(dt);
      }

      // 2. Update Player physics & movement
      const allSolidPlatforms = this.getAllSolidPlatforms();
      this.player.update(dt, this.input, allSolidPlatforms, this);
      this.input.jumpJustPressed = false;

      // Handle Respawn completion
      if (this.player.state === 'respawning') {
        if (this.player.respawnTimer <= 0) {
          this.completeRespawnNow();
        }
        this.updateParticles(dt);
        return;
      }

      // Handle Stage Clear transition after celebration animation
      // Stages 1..7 transition to 'stageClear' (Stage 3 keeps its intermediate constellation celebration);
      // Only Stage 8 transitions to the final 'ending'!
      if (this.player.state === 'clear') {
        this.updateParticles(dt);
        const totalStages = CONFIG.TOTAL_STAGES || 8;
        const requiredClearAnim = (this.currentStageId === totalStages) ? 1.55 : 1.55;
        if (this.player.clearTimer >= requiredClearAnim) {
          this.mode = (this.currentStageId === totalStages) ? 'ending' : 'stageClear';
          if (this.mode === 'ending') {
            this.audio.playBgm('ending', true);
          }
          this.syncMenuOverlays();
        }
        return;
      }

      this.stageTime += dt;

      // 3. Pitfall death boundary check
      if (this.currentLevel && this.player.y > this.currentLevel.deathY) {
        this.startRespawnSequence('fall');
        return;
      }

      // 4. Check Cloud Springs
      for (let i = 0; i < this.springs.length; i++) {
        this.springs[i].checkTrigger(this.player, this);
      }

      // 5. Update Enemies & Check Stomp vs Damage
      for (let i = 0; i < this.enemies.length; i++) {
        const enemy = this.enemies[i];
        enemy.update(dt, allSolidPlatforms);
        const result = enemy.checkInteraction(this.player);
        if (result === 'stomp') {
          enemy.defeat();
          this.player.bounceFromStomp(this.input.jumpHeld);
          this.audio.playSfx('stomp');
          this.spawnParticles('stompRing', enemy.x + enemy.width * 0.5, enemy.y + enemy.height * 0.5, 12);
        } else if (result === 'damage') {
          this.player.takeDamage(enemy.x + enemy.width * 0.5, this);
        }
      }

      // 6. Update Secret Zones, Collectibles, Powerups, Checkpoints, Goal
      for (let i = 0; i < this.secretZones.length; i++) {
        this.secretZones[i].update(dt, this.player, this);
      }
      for (let i = 0; i < this.stars.length; i++) {
        this.stars[i].update(dt, this.player, this);
      }
      for (let i = 0; i < this.letters.length; i++) {
        this.letters[i].update(dt, this.player, this);
      }
      for (let i = 0; i < this.powerups.length; i++) {
        this.powerups[i].update(dt, this.player, this);
      }
      for (let i = 0; i < this.checkpoints.length; i++) {
        this.checkpoints[i].update(dt, this.player, this);
      }
      if (this.goal) {
        this.goal.update(dt, this.player, this);
      }

      // 7. Update Contextual Tutorial Prompt
      this.activeTutorialText = '';
      if (this.currentLevel && Array.isArray(this.currentLevel.tutorials)) {
        const px = this.player.x + this.player.width * 0.5;
        const py = this.player.y + this.player.height * 0.5;
        for (let i = 0; i < this.currentLevel.tutorials.length; i++) {
          const tut = this.currentLevel.tutorials[i];
          if (Math.hypot(px - tut.x, py - tut.y) <= (tut.radius || 220)) {
            this.activeTutorialText = tut.text;
            break;
          }
        }
      }

      // 8. Update Camera & Particles
      this.camera.update(dt, this.player);
      this.updateParticles(dt);
    }

    updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 180 * dt;
        if (pt.rot !== undefined) pt.rot += dt * 3;
      }
    }

    /**
     * Renders current game frame onto the 1280×720 logical canvas
     */
    render() {
      if (!this.ctx) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, CONFIG.LOGICAL_WIDTH, CONFIG.LOGICAL_HEIGHT);

      if (this.mode === 'title') {
        this.renderTitleBackground(ctx);
        return;
      }

      const theme = (this.currentLevel && this.currentLevel.theme) || 'dawn';
      const camOffset = this.camera.getRenderOffset();

      // 1. 4-Layer Parallax Background
      this.art.drawParallaxBackground(ctx, theme, camOffset.x, camOffset.y, this.elapsedTime);

      // 2. World-Space Rendering
      ctx.save();
      ctx.translate(-camOffset.x, -camOffset.y);

      // Background props (streetlamps, glowing foliage) behind terrain
      this.art.drawWorldProps(ctx, this.currentLevel, this.elapsedTime);

      // Static, Moving, and Crumbling Platforms
      for (let i = 0; i < this.platforms.length; i++) {
        this.art.drawPlatform(ctx, this.platforms[i], this.elapsedTime);
      }
      for (let i = 0; i < this.movingPlatforms.length; i++) {
        this.art.drawPlatform(ctx, this.movingPlatforms[i], this.elapsedTime);
      }
      for (let i = 0; i < this.crumblingPlatforms.length; i++) {
        this.art.drawPlatform(ctx, this.crumblingPlatforms[i], this.elapsedTime);
      }

      // Interactive Blocks, Springs, Checkpoints, Goal, Collectibles, Powerups
      this.art.drawInteractiveEntities(ctx, this, this.elapsedTime);

      // Enemies
      for (let i = 0; i < this.enemies.length; i++) {
        this.art.drawEnemy(ctx, this.enemies[i], this.elapsedTime);
      }

      // Protagonist Lumi (with separate ground contact shadow)
      this.art.drawPlayer(ctx, this.player, this.elapsedTime, this.getAllSolidPlatforms());

      // Secret Passage Cover Layer (fades smoothly when Lumi enters)
      for (let i = 0; i < this.secretZones.length; i++) {
        this.art.drawSecretZoneCover(ctx, this.secretZones[i], this.elapsedTime);
      }

      // Particles
      this.art.drawParticles(ctx, this.particles);

      ctx.restore();

      // 2.5. Foreground Out-of-Focus Botanical Vignette Framing
      this.art.drawForegroundVignette(ctx, camOffset.x);

      // 3. Screen-Space HUD
      this.ui.drawHUD(ctx, this);
    }

    renderTitleBackground(ctx) {
      const scrollX = this.elapsedTime * 48;
      this.art.drawParallaxBackground(ctx, 'dawn', scrollX, 0, this.elapsedTime);

      // Foreground scenic island & mail station for the title screen
      const previewPlat = { x: 120, y: 540, width: 420, height: 220, style: 'grass' };
      this.art.drawPostalLamp(ctx, 195, 540, this.elapsedTime);
      this.art.drawGlowingFoliage(ctx, 430, 540, 'dawn', this.elapsedTime);
      this.art.drawPlatform(ctx, previewPlat, this.elapsedTime);
      this.art.drawGoalMailbox(ctx, { x: 340, y: 540, width: 68, height: 96 }, this.elapsedTime);
      this.art.drawPlayer(ctx, this.titleDemoPlayer, this.elapsedTime);
    }

    togglePause() {
      if (this.mode === 'playing') {
        this.mode = 'paused';
        this.resetInputState();
        this.audio.playSfx('uiClick');
        this.syncMenuOverlays();
      } else if (this.mode === 'paused') {
        this.mode = 'playing';
        this.resetInputState();
        this.audio.playSfx('uiClick');
        this.syncMenuOverlays();
      }
    }

    returnToTitle() {
      this.resetInputState();
      this.mode = 'title';
      this.audio.playBgm('title', false);
      this.syncMenuOverlays();
    }

    /**
     * Connects keyboard, visibility, and DOM UI listeners (idempotent: never duplicates listeners)
     */
    attachBrowserEvents() {
      if (typeof window === 'undefined' || this.boundKeyDown) return;

      this.boundKeyDown = (e) => {
        this.audio.unlock();
        const code = e.code;

        // Prevent page scrolling on Space and Arrow keys
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
          if (document.activeElement && document.activeElement.tagName === 'INPUT') {
            // Allow range sliders in settings if focused
          } else {
            e.preventDefault();
          }
        }

        if (code === 'Escape' || code === 'KeyP') {
          if (this.mode === 'playing' || this.mode === 'paused') {
            e.preventDefault();
            this.togglePause();
            return;
          }
        }

        if (code === 'KeyR') {
          if (this.mode === 'playing' && (this.player.state === 'respawning' || this.checkpointSnapshot)) {
            e.preventDefault();
            this.completeRespawnNow();
            return;
          }
        }

        if (this.mode !== 'playing') return;

        if (code === 'KeyA' || code === 'ArrowLeft') {
          this.input.left = true;
        } else if (code === 'KeyD' || code === 'ArrowRight') {
          this.input.right = true;
        } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
          this.input.run = true;
        } else if (code === 'Space' || code === 'KeyW' || code === 'ArrowUp') {
          if (!this.jumpKeyPhysicalDown) {
            this.input.jumpJustPressed = true;
            this.jumpKeyPhysicalDown = true;
          }
          this.input.jumpHeld = true;
        }
      };

      this.boundKeyUp = (e) => {
        const code = e.code;
        if (code === 'KeyA' || code === 'ArrowLeft') {
          this.input.left = false;
        } else if (code === 'KeyD' || code === 'ArrowRight') {
          this.input.right = false;
        } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
          this.input.run = false;
        } else if (code === 'Space' || code === 'KeyW' || code === 'ArrowUp') {
          this.input.jumpHeld = false;
          this.jumpKeyPhysicalDown = false;
        }
      };

      this.boundVisibility = () => {
        if (typeof document !== 'undefined' && document.hidden) {
          this.resetInputState();
          if (this.mode === 'playing') {
            this.mode = 'paused';
            this.syncMenuOverlays();
          }
          this.audio.pauseAll();
        } else {
          this.lastFrameTime = performance.now();
          this.audio.resumeAll();
        }
      };

      this.boundBlur = () => {
        this.resetInputState();
      };

      window.addEventListener('keydown', this.boundKeyDown, { passive: false });
      window.addEventListener('keyup', this.boundKeyUp);
      window.addEventListener('blur', this.boundBlur);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', this.boundVisibility);
      }
    }

    startLoop() {
      this.attachBrowserEvents();
      this.syncMenuOverlays();
      this.audio.playBgm('title', false);
      this.lastFrameTime = (typeof performance !== 'undefined') ? performance.now() : Date.now();

      const loop = (now) => {
        const rawDt = (now - this.lastFrameTime) / 1000;
        this.lastFrameTime = now;
        const clampedDt = Math.max(0, Math.min(CONFIG.MAX_FRAME_DT, rawDt));

        this.accumulator += clampedDt;
        while (this.accumulator >= CONFIG.FIXED_DT) {
          this.stepPhysics(CONFIG.FIXED_DT);
          this.accumulator -= CONFIG.FIXED_DT;
        }

        this.render();
        this.rafId = requestAnimationFrame(loop);
      };

      this.rafId = requestAnimationFrame(loop);
    }

    /**
     * Synchronizes HTML overlay panels with the current game mode & saved progress
     */
    syncMenuOverlays() {
      if (typeof document === 'undefined') return;

      const setVisible = (id, show) => {
        const el = document.getElementById(id);
        if (el) {
          el.classList.toggle('hidden', !show);
        }
      };

      setVisible('title-overlay', this.mode === 'title');
      setVisible('hud-top-buttons', this.mode === 'playing' || this.mode === 'paused');
      setVisible('pause-overlay', this.mode === 'paused');
      setVisible('clear-overlay', this.mode === 'stageClear');
      setVisible('ending-overlay', this.mode === 'ending');

      // Update Continue button state on Title Screen
      const btnContinue = document.getElementById('btn-continue');
      if (btnContinue) {
        const contStage = this.storage.getContinueStage();
        btnContinue.disabled = !contStage;
        btnContinue.textContent = contStage
          ? `이어하기 (스테이지 ${contStage})`
          : '이어하기 (저장 기록 없음)';
      }

      const totalStages = CONFIG.TOTAL_STAGES || 8;

      // Populate Stage Clear summary if in stageClear mode
      if (this.mode === 'stageClear' && this.currentLevel) {
        const titleEl = document.getElementById('clear-stage-name');
        const subEl = document.getElementById('clear-stage-subtitle');
        const starsEl = document.getElementById('clear-stars');
        const lettersEl = document.getElementById('clear-letters');
        const timeEl = document.getElementById('clear-time');
        const nextBtn = document.getElementById('btn-next-stage');

        if (titleEl) titleEl.textContent = this.currentLevel.name;
        if (subEl) {
          subEl.textContent = this.currentStageId === 3
            ? '첫 세 구역의 별자리가 이어졌습니다! 이제 공중 회랑 너머 새로운 섬으로 배달을 이어가세요.'
            : '따뜻한 마음이 담긴 편지를 무사히 전달했습니다.';
        }
        if (starsEl) starsEl.textContent = `${this.stageStars} 개`;
        const foundCount = this.stageLetters.filter(Boolean).length;
        if (lettersEl) lettersEl.textContent = `${foundCount} / 3 통`;
        if (timeEl) timeEl.textContent = formatTime(this.stageTime);
        if (nextBtn) {
          nextBtn.style.display = this.currentStageId < totalStages ? 'inline-flex' : 'none';
        }
      }

      // Populate Ending summary if in ending mode (only after Stage 8!)
      if (this.mode === 'ending') {
        const endSummary = document.getElementById('ending-stats');
        const endBonus = document.getElementById('ending-all-letters-bonus');
        const stData = this.storage.data.stages;
        let totalBestStars = 0;
        let totalLetters = 0;
        const maxLetters = totalStages * 3;
        for (let s = 1; s <= totalStages; s++) {
          if (stData[s]) {
            totalBestStars += stData[s].bestStars || 0;
            totalLetters += stData[s].letters.filter(Boolean).length;
          }
        }
        if (endSummary) {
          endSummary.textContent = `최고 별 조각 합계: ${totalBestStars}개  |  발견한 특별 편지: ${totalLetters} / ${maxLetters}통`;
        }
        if (endBonus) {
          if (totalLetters >= maxLetters) {
            endBonus.classList.remove('hidden');
            endBonus.textContent = '★ 전설의 별빛 우체부 달성! 8개 구름섬의 숨겨진 특별 편지 24통을 모두 찾아 완벽하게 배달했습니다! ★';
          } else {
            endBonus.classList.remove('hidden');
            endBonus.textContent = `남은 특별 편지 ${maxLetters - totalLetters}통도 스테이지 선택에서 언제든 다시 찾아볼 수 있어요!`;
          }
        }
      }

      this.renderStageSelectCards();
      this.syncSettingsControls();
    }

    renderStageSelectCards() {
      if (typeof document === 'undefined') return;
      const container = document.getElementById('stage-cards-container');
      if (!container) return;

      const totalStages = CONFIG.TOTAL_STAGES || 8;
      container.innerHTML = '';
      for (let s = 1; s <= totalStages; s++) {
        const def = LEVELS[s];
        const rec = this.storage.data.stages[s];
        if (!def || !rec) continue;
        const unlocked = this.storage.isStageUnlocked(s);

        const card = document.createElement('div');
        card.className = `stage-card ${unlocked ? 'unlocked' : 'locked'}`;

        const letterBadges = rec.letters
          .map((has) => `<span class="letter-badge ${has ? 'collected' : ''}">✉</span>`)
          .join('');

        card.innerHTML = `
          <div class="stage-card-header">
            <span class="stage-badge">STAGE ${s}</span>
            <span class="stage-status">${rec.cleared ? '배달 완료 ★' : (unlocked ? '도전 가능' : '잠김 🔒')}</span>
          </div>
          <h3>${def.name.replace(/^스테이지 \d+:\s*/, '')}</h3>
          <p class="stage-desc">${def.subtitle}</p>
          <div class="stage-records">
            <div>최고 별 조각: <strong>${rec.bestStars}</strong></div>
            <div>최고 기록: <strong>${rec.bestTime ? formatTime(rec.bestTime) : '--:--'}</strong></div>
            <div class="letter-row">잃어버린 편지: ${letterBadges}</div>
          </div>
          <button class="menu-btn primary stage-play-btn" ${unlocked ? '' : 'disabled'} data-stage="${s}">
            ${unlocked ? '출발하기' : '이전 스테이지 클리어 필요'}
          </button>
        `;

        const btn = card.querySelector('.stage-play-btn');
        if (btn && unlocked) {
          btn.addEventListener('click', () => {
            this.audio.playSfx('uiClick');
            document.getElementById('stage-select-modal').classList.add('hidden');
            this.loadStage(s);
          });
        }

        container.appendChild(card);
      }
    }

    syncSettingsControls() {
      if (typeof document === 'undefined') return;
      const s = this.storage.data.settings;
      const bgmSlider = document.getElementById('slider-bgm');
      const sfxSlider = document.getElementById('slider-sfx');
      const muteCheck = document.getElementById('check-mute');
      const shakeCheck = document.getElementById('check-shake');
      const bgmVal = document.getElementById('val-bgm');
      const sfxVal = document.getElementById('val-sfx');

      if (bgmSlider) bgmSlider.value = String(Math.round(s.bgmVolume * 100));
      if (sfxSlider) sfxSlider.value = String(Math.round(s.sfxVolume * 100));
      if (bgmVal) bgmVal.textContent = `${Math.round(s.bgmVolume * 100)}%`;
      if (sfxVal) sfxVal.textContent = `${Math.round(s.sfxVolume * 100)}%`;
      if (muteCheck) muteCheck.checked = Boolean(s.muted);
      if (shakeCheck) shakeCheck.checked = Boolean(s.screenShake);
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { StarlightPostmanGame };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.StarlightPostmanGame = StarlightPostmanGame;
})(typeof window !== 'undefined' ? window : globalThis);
