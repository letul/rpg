(function (root) {
  'use strict';

  const ASSET_MANIFEST = {
    painted_bg_greenhouse: 'assets/painted_bg_greenhouse.jpg',
    painted_bg_dawn: 'assets/painted_bg_dawn.jpg',
    painted_bg_tower: 'assets/painted_bg_tower.jpg',
    painted_bg_wind: 'assets/painted_bg_wind.jpg',
    painted_bg_water: 'assets/painted_bg_water.jpg',
    painted_bg_clock: 'assets/painted_bg_clock.jpg',
    painted_bg_snow: 'assets/painted_bg_snow.jpg',
    painted_bg_central: 'assets/painted_bg_central.jpg',
    painted_stone_texture: 'assets/painted_stone_texture.jpg',

    sky_moon_greenhouse: 'assets/sky_moon_greenhouse.png',
    sky_moon_dawn: 'assets/sky_moon_dawn.png',
    sky_moon_tower: 'assets/sky_moon_tower.png',

    bg_far_greenhouse: 'assets/bg_far_greenhouse.png',
    bg_far_dawn: 'assets/bg_far_dawn.png',
    bg_far_tower: 'assets/bg_far_tower.png',

    bg_mid_greenhouse: 'assets/bg_mid_greenhouse.png',
    bg_mid_dawn: 'assets/bg_mid_dawn.png',
    bg_mid_tower: 'assets/bg_mid_tower.png',

    fg_vignette_foliage: 'assets/fg_vignette_foliage.png',
    cloud_platform: 'assets/cloud_platform.png',
    props_atlas: 'assets/props_atlas.png',
    ui_collectibles: 'assets/ui_collectibles.png',
    terrain_atlas: 'assets/terrain_atlas.png',
    lumi_standalone_idle: 'assets/lumi_standalone_idle.png',
    lumi_v3_atlas: 'assets/lumi_v3_atlas.png',
    enemies_spritesheet: 'assets/enemies_spritesheet.png'
  };

  class AssetManager {
    constructor() {
      this.images = {};
      this.loadedCount = 0;
      this.totalCount = Object.keys(ASSET_MANIFEST).length;
      this.ready = false;
    }

    loadAll(onComplete) {
      if (typeof Image === 'undefined') {
        this.ready = true;
        if (onComplete) onComplete();
        return;
      }

      const entries = Object.entries(ASSET_MANIFEST);
      if (entries.length === 0) {
        this.ready = true;
        if (onComplete) onComplete();
        return;
      }

      let finished = 0;
      const checkDone = () => {
        finished++;
        this.loadedCount = finished;
        if (finished >= entries.length && !this.ready) {
          this.ready = true;
          if (onComplete) onComplete();
        }
      };

      for (const [key, src] of entries) {
        const img = new Image();
        img.onload = () => {
          this.images[key] = img;
          checkDone();
        };
        img.onerror = () => {
          checkDone();
        };
        img.src = src;
      }
    }

    get(key) {
      const img = this.images[key];
      if (img && img.complete && img.naturalWidth > 0) {
        return img;
      }
      return null;
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AssetManager, ASSET_MANIFEST };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.AssetManager = AssetManager;
  root.StarlightGame.ASSET_MANIFEST = ASSET_MANIFEST;
})(typeof window !== 'undefined' ? window : globalThis);
