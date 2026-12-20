(function (root) {
  'use strict';

  const CONFIG = {
    TITLE: '별빛 우체부: 구름섬의 편지',
    SUBTITLE: 'Starlight Postman: Letters of Cloud Island',
    LOGICAL_WIDTH: 1280,
    LOGICAL_HEIGHT: 720,
    TOTAL_STAGES: 8,
    FIXED_DT: 1 / 60,
    MAX_FRAME_DT: 0.05, // Clamp large delta on tab switch

    PHYSICS: {
      WALK_SPEED: 220,
      RUN_SPEED: 340,
      GROUND_ACCEL: 1800,
      GROUND_DECEL: 2200,
      ICE_ACCEL: 920,
      ICE_DECEL: 420,
      AIR_ACCEL: 1200,
      AIR_DECEL: 1350,
      GRAVITY_RISE: 1650,
      GRAVITY_FALL: 1920,
      JUMP_VELOCITY: -650,
      JUMP_CUT_MULTIPLIER: 0.58,
      MAX_FALL_SPEED: 900,
      GLIDE_MAX_FALL_SPEED: 135,
      COYOTE_TIME: 0.10,        // 100ms
      JUMP_BUFFER_TIME: 0.12,   // 120ms
      STOMP_BOUNCE_VELOCITY: -500,
      STOMP_BOUNCE_HIGH: -620,
      SPRING_VELOCITY: -920,
      CORNER_CORRECTION_PX: 8,
      SUBSTEP_MAX_DELTA_PX: 10  // Prevent floor/wall tunneling at high speed
    },

    PLAYER: {
      VISUAL_WIDTH: 48,
      VISUAL_HEIGHT: 64,
      HITBOX_WIDTH: 28,
      HITBOX_HEIGHT: 48,
      MAX_HP: 3,
      INVINCIBLE_DURATION: 1.2,
      RESPAWN_INVINCIBLE_DURATION: 1.5,
      HURT_RECOIL_DURATION: 0.18,
      HURT_KNOCKBACK_X: 190,
      HURT_KNOCKBACK_Y: -340,
      RESPAWN_ANIM_DURATION: 0.65,
      STARLIGHT_CAPE_DURATION: 12.0
    },

    PLATFORM: {
      CRUMBLE_WARN_TIME: 0.7,
      CRUMBLE_RESTORE_TIME: 3.0
    },

    CAMERA: {
      LOOKAHEAD_X: 110,
      LOOKAHEAD_LERP: 3.5,
      SMOOTH_X: 7.5,
      SMOOTH_Y: 6.0,
      DEADZONE_TOP: 220,
      DEADZONE_BOTTOM: 470,
      DEFAULT_SHAKE_DECAY: 6.0
    },

    PARTICLES: {
      MAX_COUNT: 140
    },

    STORAGE_KEY: 'starlight_postman_save_v1',

    PALETTE: {
      LUMI_CREAM: '#fff4dc',
      LUMI_SHADOW: '#e8d2b0',
      LUMI_EAR_TIP: '#3b2d66',
      LUMI_CAPE: '#1c254a',
      LUMI_CAPE_LIGHT: '#2e3d73',
      LUMI_BAG: '#8c533e',
      LUMI_GOLD: '#ffd86b',
      LUMI_BLUSH: '#ff9aa2',
      STAR_GOLD: '#ffe066',
      STAR_GLOW: '#fff5b8',
      DANGER_CORAL: '#ff5e6c',
      DANGER_PLUM: '#521e42',
      SLIME_BODY: '#4b3670',
      SLIME_LIGHT: '#6c519c',
      MOTH_WING: '#222845',
      MOTH_GLOW: '#9bf6ff',
      MINT_GRASS: '#48c9b0',
      TEAL_LEAF: '#1f8a70',
      EARTH_CLIFF: '#4a3b5c',
      EARTH_DARK: '#322640',
      CLOUD_IVORY: '#fff9f2',
      CLOUD_LAVENDER: '#d8cff0'
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.CONFIG = CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
