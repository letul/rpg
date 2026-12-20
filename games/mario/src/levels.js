(function (root) {
  'use strict';

  /**
   * Helper to generate arcs or rows of star pieces cleanly
   */
  function starRow(startX, y, count, spacing = 36) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({ x: startX + i * spacing, y });
    }
    return arr;
  }

  function starArc(centerX, baseY, peakOffset, count = 5, span = 140) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const x = Math.round(centerX - span * 0.5 + span * t);
      const parabola = 4 * t * (1 - t);
      const y = Math.round(baseY - peakOffset * parabola);
      arr.push({ x, y });
    }
    return arr;
  }

  const LEVELS = {
    1: {
      id: 1,
      name: '스테이지 1: 새벽의 구름 정원',
      subtitle: '연분홍 새벽빛이 스며드는 부유섬 우편 정류장',
      theme: 'dawn',
      bgm: 'stage1',
      width: 4700,
      height: 920,
      deathY: 880,
      spawn: { x: 110, y: 552 },

      tutorials: [
        { x: 90, y: 470, radius: 220, text: 'A / D 또는 방향키로 이동, Shift를 누르면 달릴 수 있어요' },
        { x: 460, y: 460, radius: 210, text: 'Space를 짧게 누르면 낮은 점프, 길게 누르면 높은 점프!' },
        { x: 930, y: 450, radius: 220, text: '별빛 상자를 아래에서 머리로 치면 별 조각이나 아이템이 나와요' },
        { x: 1250, y: 460, radius: 230, text: '먹구름 슬라임은 위에서 밟으면 물리칠 수 있어요!' },
        { x: 2210, y: 510, radius: 200, text: '반짝이는 수풀 틈을 살펴보면 비밀 통로가 숨겨져 있어요' }
      ],

      platforms: [
        // 1. Safe flat starting meadow (no pit danger while learning movement & low/high jumps)
        { x: 0, y: 600, width: 1480, height: 320, style: 'grass' },
        // Low step and high step over safe ground to learn low vs high jump
        { x: 420, y: 540, width: 130, height: 60, style: 'stone' },
        { x: 610, y: 480, width: 140, height: 120, style: 'stone' },
        // Upper cloud perch above the first StarBoxes
        { x: 900, y: 390, width: 190, height: 26, style: 'cloud', oneWay: true },

        // 2. Gentle stepping islands across small gaps (gaps 95~115px, easily walked or jumped)
        { x: 1580, y: 580, width: 230, height: 340, style: 'grass' },
        { x: 1910, y: 530, width: 220, height: 390, style: 'grass' },
        // Upper exploration branch for Lost Letter #1
        { x: 1640, y: 430, width: 150, height: 26, style: 'cloud', oneWay: true },
        { x: 1380, y: 350, width: 180, height: 26, style: 'cloud', oneWay: true },

        // 3. Terrace with hidden secret chamber underneath
        // Upper main path (one-way cloud bridge entry so player can drop into secret passage on left or right)
        { x: 2190, y: 500, width: 110, height: 26, style: 'cloud', oneWay: true },
        { x: 2300, y: 500, width: 420, height: 40, style: 'grass' },
        // Secret room solid floor underneath the terrace (y=640, ceiling at y=540 -> 100px tall room!)
        { x: 2200, y: 640, width: 540, height: 280, style: 'secret_interior' },
        // Exit step from secret room back to normal path
        { x: 2740, y: 565, width: 110, height: 26, style: 'cloud', oneWay: true },

        // 4. Checkpoint #1 Plaza (wide, safe mail stop)
        { x: 2820, y: 520, width: 480, height: 400, style: 'grass' },

        // 5. Cloud garden bridges & elevation play
        { x: 3400, y: 490, width: 190, height: 28, style: 'cloud', oneWay: true },
        { x: 3680, y: 450, width: 260, height: 470, style: 'grass' },
        // High cloud bonus platform for Lost Letter #3
        { x: 3710, y: 340, width: 160, height: 26, style: 'cloud', oneWay: true },
        { x: 3930, y: 265, width: 170, height: 26, style: 'cloud', oneWay: true },

        // 6. Final approach & Dawn Mail Station Goal Plaza
        { x: 4035, y: 480, width: 185, height: 28, style: 'wood', oneWay: true },
        { x: 4290, y: 500, width: 410, height: 420, style: 'grass' }
      ],

      movingPlatforms: [],
      crumblingPlatforms: [],

      starBoxes: [
        { id: 's1_box1', x: 910, y: 485, rewardType: 'stars', rewardCount: 3 },
        { id: 's1_box2', x: 980, y: 485, rewardType: 'shield', rewardCount: 1 },
        { id: 's1_box3', x: 2990, y: 405, rewardType: 'stars', rewardCount: 4 }
      ],

      crystalBlocks: [],
      springs: [
        { id: 's1_spr1', x: 2670, y: 612 }
      ],

      secretZones: [
        { id: 's1_sec1', x: 2260, y: 535, width: 460, height: 108, style: 'grass' }
      ],

      checkpoints: [
        { id: 's1_cp1', x: 2910, y: 520, respawnX: 2910, respawnY: 472 }
      ],

      enemies: [
        // First slime on wide safe flat ground
        { id: 's1_e1', enemyType: 'slime', x: 1220, y: 568, minX: 1080, maxX: 1440, dir: -1 },
        // Slime on stepping island
        { id: 's1_e2', enemyType: 'slime', x: 1990, y: 498, minX: 1925, maxX: 2115, dir: 1 },
        // Slime on upper terrace
        { id: 's1_e3', enemyType: 'slime', x: 2520, y: 468, minX: 2330, maxX: 2690, dir: -1 },
        // Slime on late garden island
        { id: 's1_e4', enemyType: 'slime', x: 3790, y: 418, minX: 3700, maxX: 3920, dir: -1 }
      ],

      powerups: [],

      letters: [
        { id: 's1_let1', index: 0, x: 1470, y: 310, label: '구름 정원의 아침 안부 편지' },
        { id: 's1_let2', index: 1, x: 2490, y: 595, label: '오래된 나무뿌리 밑 비밀 편지' },
        { id: 's1_let3', index: 2, x: 4015, y: 225, label: '높은 구름 다리의 별빛 편지' }
      ],

      stars: [
        ...starRow(240, 560, 4, 42),
        ...starArc(485, 515, 45, 3, 90),
        ...starArc(680, 450, 50, 4, 110),
        ...starRow(930, 350, 4, 38),
        ...starArc(1530, 540, 65, 4, 100),
        ...starArc(1860, 510, 65, 4, 100),
        ...starRow(2360, 460, 5, 44),
        // Secret room bonus stars
        ...starRow(2330, 605, 6, 42),
        ...starArc(3350, 460, 60, 4, 110),
        ...starArc(3630, 425, 60, 4, 100),
        ...starRow(4065, 440, 3, 42),
        ...starRow(4330, 460, 3, 42)
      ],

      goal: { x: 4510, y: 500 }
    },

    2: {
      id: 2,
      name: '스테이지 2: 달빛 온실',
      subtitle: '거대한 유리 온실 유적과 빛나는 밤꽃의 정원',
      theme: 'greenhouse',
      bgm: 'stage2',
      width: 5100,
      height: 1000,
      deathY: 960,
      spawn: { x: 100, y: 612 },

      tutorials: [
        { x: 420, y: 540, radius: 230, text: '이동 발판 위에 서면 발판을 따라 함께 움직여요 (아래는 안전한 바닥!)' },
        { x: 1040, y: 510, radius: 220, text: '가시 밤송이는 위에서 밟아도 다쳐요! 타이밍을 봐서 점프로 넘어가세요' },
        { x: 1810, y: 560, radius: 220, text: '구름 스프링을 밟으면 높은 온실 테라스로 튀어 올라요!' },
        { x: 2560, y: 340, radius: 250, text: '별빛 망토 획득 중! 하강할 때 Space를 누르고 있으면 천천히 활강해요' }
      ],

      platforms: [
        // 1. Safe starting terrace + safe floor underneath the very first moving platform!
        { x: 0, y: 660, width: 920, height: 340, style: 'greenhouse' },
        { x: 320, y: 580, width: 110, height: 80, style: 'stone' },
        { x: 760, y: 580, width: 160, height: 80, style: 'stone' },

        // 2. Safe observation platform before first Spiky Chestnut Burr
        { x: 920, y: 540, width: 170, height: 420, style: 'greenhouse' },
        // Wide terrace where the first Spiky Chestnut Burr patrols slowly
        { x: 1090, y: 600, width: 480, height: 360, style: 'greenhouse' },
        // High optional perch above the thorn burr
        { x: 1230, y: 480, width: 170, height: 26, style: 'cloud', oneWay: true },

        // 3. Moving platform over gap -> Vertical Spring Atrium
        { x: 1850, y: 600, width: 320, height: 360, style: 'greenhouse' },
        // Vertical ascent platforms inside the glass atrium
        { x: 1930, y: 450, width: 180, height: 26, style: 'cloud', oneWay: true },
        { x: 2140, y: 390, width: 480, height: 570, style: 'greenhouse' },
        // Secret botanical alcove under the atrium terrace (entered from left side at x=2140, y=510)
        { x: 2050, y: 540, width: 110, height: 26, style: 'cloud', oneWay: true },
        { x: 2140, y: 540, width: 320, height: 140, style: 'secret_interior' },

        // 4. Dual-path section after Checkpoint #1:
        //    - Upper optional Glide & Crystal Block path (for Lost Letter #2 & bonus stars)
        //    - Lower mandatory safe platforming path (completable without powerups)
        { x: 2720, y: 460, width: 220, height: 28, style: 'wood', oneWay: true },
        { x: 3030, y: 490, width: 250, height: 470, style: 'greenhouse' },
        { x: 3370, y: 470, width: 210, height: 28, style: 'cloud', oneWay: true },
        // Upper glide bonus island
        { x: 2940, y: 290, width: 240, height: 26, style: 'cloud', oneWay: true },
        { x: 3320, y: 270, width: 220, height: 26, style: 'cloud', oneWay: true },

        // 5. Checkpoint #2 & Late Greenhouse Gardens (wide landing zones)
        { x: 3670, y: 460, width: 460, height: 500, style: 'greenhouse' },
        { x: 4460, y: 440, width: 640, height: 520, style: 'greenhouse' },
        // Upper arch for Lost Letter #3
        { x: 4520, y: 310, width: 190, height: 26, style: 'cloud', oneWay: true }
      ],

      movingPlatforms: [
        // First moving platform has solid floor (y=660) right underneath!
        { id: 's2_mp1', x: 460, y: 580, endX: 620, endY: 580, width: 120, height: 26, speed: 85, style: 'cloud' },
        // Second moving platform over gap
        { id: 's2_mp2', x: 1610, y: 590, endX: 1710, endY: 590, width: 125, height: 26, speed: 80, style: 'cloud' },
        // Late horizontal moving platform with generous landing zones
        { id: 's2_mp3', x: 4170, y: 455, endX: 4310, endY: 455, width: 135, height: 26, speed: 85, style: 'cloud' }
      ],

      crumblingPlatforms: [],

      starBoxes: [
        // Grants Starlight Cape at the top of the atrium!
        { id: 's2_box1', x: 2490, y: 275, rewardType: 'cape', rewardCount: 1 },
        // Grants Moonlight Bubble shield at Checkpoint #2
        { id: 's2_box2', x: 3820, y: 345, rewardType: 'shield', rewardCount: 1 }
      ],

      crystalBlocks: [
        // Placed above the upper bonus path; hitting from below while powered up shatters them!
        { id: 's2_crys1', x: 3010, y: 175, rewardStars: 3 },
        { id: 's2_crys2', x: 3062, y: 175, rewardStars: 3 }
      ],

      springs: [
        { id: 's2_spr1', x: 1995, y: 572 },
        { id: 's2_spr2', x: 4480, y: 412 }
      ],

      secretZones: [
        { id: 's2_sec1', x: 2140, y: 440, width: 300, height: 100, style: 'greenhouse' }
      ],

      checkpoints: [
        { id: 's2_cp1', x: 2350, y: 390, respawnX: 2350, respawnY: 342 },
        { id: 's2_cp2', x: 3730, y: 460, respawnX: 3730, respawnY: 412 }
      ],

      enemies: [
        // First Spiky Chestnut Burr on wide floor after safe observation ledge
        { id: 's2_e1', enemyType: 'thorn', x: 1245, y: 564, minX: 1170, maxX: 1490, dir: -1 },
        // Slime on atrium upper terrace
        { id: 's2_e2', enemyType: 'slime', x: 2260, y: 358, minX: 2170, maxX: 2330, dir: 1 },
        // Slime on lower middle island
        { id: 's2_e3', enemyType: 'slime', x: 3140, y: 458, minX: 3050, maxX: 3260, dir: -1 },
        // Spiky Chestnut Burr on late terrace with wide jump space
        { id: 's2_e4', enemyType: 'thorn', x: 3960, y: 424, minX: 3860, maxX: 4090, dir: -1 },
        // Slime before final greenhouse plaza
        { id: 's2_e5', enemyType: 'slime', x: 4680, y: 408, minX: 4570, maxX: 4790, dir: -1 }
      ],

      powerups: [
        // Extra Starlight Cape pickup for players who want to refresh glide on the upper path
        { id: 's2_pw1', powerupType: 'cape', x: 2560, y: 340 }
      ],

      letters: [
        { id: 's2_let1', index: 0, x: 2310, y: 500, label: '온실 비밀 화단의 달빛 편지' },
        { id: 's2_let2', index: 1, x: 3430, y: 225, label: '별빛 활강 길 끝의 편지' },
        { id: 's2_let3', index: 2, x: 4615, y: 265, label: '유리 지붕 꼭대기의 편지' }
      ],

      stars: [
        ...starRow(180, 620, 3, 42),
        ...starRow(480, 535, 4, 42),
        ...starArc(1315, 440, 40, 4, 110),
        ...starArc(1670, 540, 50, 4, 110),
        // Vertical spring star trail
        { x: 2022, y: 510 }, { x: 2022, y: 460 }, { x: 2022, y: 410 },
        // Secret room stars
        ...starRow(2180, 505, 3, 40),
        // Upper glide star trail
        ...starArc(2780, 300, 35, 5, 180),
        ...starRow(2980, 250, 4, 40),
        // Lower normal path stars
        ...starRow(2760, 420, 3, 42),
        ...starRow(3410, 430, 3, 42),
        ...starArc(4240, 405, 45, 4, 120),
        ...starRow(4760, 400, 3, 42)
      ],

      goal: { x: 4920, y: 440 }
    },

    3: {
      id: 3,
      name: '스테이지 3: 별비 우편탑',
      subtitle: '유성이 흐르는 밤하늘 끝, 별자리를 잇는 거대한 우편탑',
      theme: 'tower',
      bgm: 'stage3',
      width: 5300,
      height: 1020,
      deathY: 980,
      spawn: { x: 100, y: 612 },

      tutorials: [
        { x: 460, y: 520, radius: 240, text: '무너지는 발판은 밟으면 0.7초 뒤 떨어지고 잠시 후 복구돼요 (아래는 안전한 바닥!)' },
        { x: 1180, y: 470, radius: 240, text: '잉크 나방은 공중을 물결치듯 날아다녀요. 위에서 밟아 튀어 오를 수 있어요!' },
        { x: 3560, y: 410, radius: 240, text: '마지막 우편탑 전망대가 눈앞이에요! 침착하게 리듬을 타며 전진하세요' }
      ],

      platforms: [
        // 1. Safe starting terrace + solid safety floor underneath the first two Crumbling Platforms!
        { x: 0, y: 660, width: 1040, height: 360, style: 'tower' },
        { x: 290, y: 580, width: 120, height: 80, style: 'stone' },
        { x: 820, y: 580, width: 220, height: 80, style: 'stone' },

        // 2. First Ink Moth introduction over wide stone courtyard
        { x: 1130, y: 560, width: 460, height: 460, style: 'tower' },
        // Upper perch for Lost Letter #1 (reachable by bouncing off the Ink Moth or via the side cloud step)
        { x: 1470, y: 450, width: 110, height: 24, style: 'cloud', oneWay: true },
        { x: 1280, y: 360, width: 170, height: 26, style: 'cloud', oneWay: true },

        // 3. Crumbling stepping stones + safe islands toward Checkpoint #1
        { x: 1850, y: 540, width: 230, height: 480, style: 'tower' },
        { x: 2340, y: 520, width: 520, height: 500, style: 'tower' },
        // Secret Starlight Vault underneath Checkpoint #1 plaza
        { x: 2240, y: 640, width: 110, height: 26, style: 'cloud', oneWay: true },
        { x: 2340, y: 650, width: 370, height: 150, style: 'secret_interior' },

        // 4. Mid-stage Tower Ascent (Moving platforms + Springs + Moths)
        { x: 3170, y: 490, width: 280, height: 530, style: 'tower' },
        { x: 3510, y: 350, width: 470, height: 670, style: 'tower' },

        // 5. Final Combined Challenge after Checkpoint #2
        { x: 4230, y: 350, width: 230, height: 670, style: 'tower' },
        // Upper bonus crystal & letter ledge
        { x: 4260, y: 215, width: 170, height: 26, style: 'cloud', oneWay: true },

        // 6. Grand Observatory Summit (wide, safe vista for delivering the final letter!)
        { x: 4730, y: 330, width: 570, height: 690, style: 'tower' }
      ],

      movingPlatforms: [
        { id: 's3_mp1', x: 2920, y: 510, endX: 3030, endY: 510, width: 125, height: 26, speed: 85, style: 'cloud' },
        { id: 's3_mp2', x: 4510, y: 340, endX: 4590, endY: 340, width: 125, height: 26, speed: 85, style: 'cloud' }
      ],

      crumblingPlatforms: [
        // First two crumbling platforms have solid floor (y=660) underneath!
        { id: 's3_cp_plat1', x: 450, y: 580, width: 130, height: 28, style: 'stone' },
        { id: 's3_cp_plat2', x: 635, y: 580, width: 130, height: 28, style: 'stone' },
        // Over gaps (short, comfortable 85~95px gaps)
        { id: 's3_cp_plat3', x: 1675, y: 550, width: 120, height: 28, style: 'stone' },
        { id: 's3_cp_plat4', x: 2155, y: 530, width: 120, height: 28, style: 'stone' },
        { id: 's3_cp_plat5', x: 4045, y: 350, width: 125, height: 28, style: 'stone' }
      ],

      starBoxes: [
        { id: 's3_box1', x: 910, y: 465, rewardType: 'shield', rewardCount: 1 },
        { id: 's3_box2', x: 2620, y: 405, rewardType: 'cape', rewardCount: 1 },
        { id: 's3_box3', x: 3780, y: 235, rewardType: 'shield', rewardCount: 1 }
      ],

      crystalBlocks: [
        { id: 's3_crys1', x: 3840, y: 235, rewardStars: 4 }
      ],

      springs: [
        { id: 's3_spr1', x: 3360, y: 462 },
        { id: 's3_spr2', x: 4245, y: 322 }
      ],

      secretZones: [
        { id: 's3_sec1', x: 2340, y: 545, width: 350, height: 105, style: 'tower' }
      ],

      checkpoints: [
        { id: 's3_cp1', x: 2480, y: 520, respawnX: 2480, respawnY: 472 },
        { id: 's3_cp2', x: 3620, y: 350, respawnX: 3620, respawnY: 302 }
      ],

      enemies: [
        // First Ink Moth flying over safe courtyard
        { id: 's3_e1', enemyType: 'moth', x: 1290, y: 465, minX: 1180, maxX: 1450, ampY: 22, freqY: 2.4, dir: -1 },
        // Slime on mid island
        { id: 's3_e2', enemyType: 'slime', x: 1930, y: 508, minX: 1865, maxX: 2060, dir: 1 },
        // Spiky Chestnut Burr on Checkpoint #1 terrace (far to the right of respawn point!)
        { id: 's3_e3', enemyType: 'thorn', x: 2740, y: 484, minX: 2680, maxX: 2840, dir: -1 },
        // Ink Moth near tower ascent
        { id: 's3_e4', enemyType: 'moth', x: 3240, y: 410, minX: 3180, maxX: 3340, ampY: 20, freqY: 2.5, dir: 1 },
        // Ink Moth in final challenge
        { id: 's3_e5', enemyType: 'moth', x: 4540, y: 255, minX: 4460, maxX: 4680, ampY: 22, freqY: 2.5, dir: -1 }
      ],

      powerups: [
        { id: 's3_pw1', powerupType: 'cape', x: 3910, y: 295 }
      ],

      letters: [
        { id: 's3_let1', index: 0, x: 1365, y: 315, label: '잉크 나방 날개 너머의 편지' },
        { id: 's3_let2', index: 1, x: 2530, y: 605, label: '별비 우편탑 지하 서고의 편지' },
        { id: 's3_let3', index: 2, x: 4345, y: 170, label: '유성우 전망대 꼭대기의 편지' }
      ],

      stars: [
        ...starRow(170, 620, 3, 42),
        ...starRow(475, 535, 6, 44),
        ...starArc(1330, 440, 45, 5, 140),
        ...starArc(1735, 500, 40, 3, 90),
        ...starArc(2215, 480, 40, 3, 90),
        // Secret room stars
        ...starRow(2390, 610, 4, 42),
        ...starArc(2980, 460, 45, 4, 110),
        { x: 3387, y: 400 }, { x: 3387, y: 350 },
        ...starArc(4105, 300, 40, 3, 90),
        ...starRow(4800, 290, 5, 44)
      ],

      goal: { x: 5060, y: 330 }
    },

    // =========================================================================
    // STAGE 4: 바람꽃 공중 회랑 (Windflower Sky Corridor)
    // Gimmicks: Horizontal Wind Zones & Vertical Updrafts
    // =========================================================================
    4: {
      id: 4,
      name: '스테이지 4: 바람꽃 공중 회랑',
      subtitle: '풍차가 도는 청록빛 하늘길, 바람과 상승기류를 타고 건너는 회랑',
      theme: 'wind',
      bgm: 'stage1',
      width: 5200,
      height: 980,
      deathY: 940,
      spawn: { x: 100, y: 572 },

      tutorials: [
        { x: 460, y: 550, radius: 240, text: '바람꽃 깃발이 펄럭이는 구역에서는 부드러운 바람이 불어요!' },
        { x: 860, y: 520, radius: 240, text: '위로 솟는 상승기류에 들어가면 높은 회랑으로 떠오를 수 있어요' },
        { x: 3800, y: 420, radius: 240, text: '상승기류와 이동 구름 발판을 이어 타고 마지막 풍차 광장으로 건너가세요!' }
      ],

      platforms: [
        // 1. Safe Wind & Updraft Learning Corridor (solid floor underneath!)
        { x: 0, y: 620, width: 1160, height: 340, style: 'stone' },
        { x: 820, y: 440, width: 230, height: 26, style: 'cloud', oneWay: true },

        // 2. Updraft Practice & Secret Windflower Alcove
        { x: 1220, y: 580, width: 360, height: 380, style: 'stone' },
        // Safe catch floor under the practice updraft
        { x: 1580, y: 630, width: 220, height: 330, style: 'stone' },
        // High Sky Corridor terrace
        { x: 1790, y: 440, width: 570, height: 520, style: 'stone' },
        // Secret room interior under High Sky Corridor (entered from left at x=1790, y=540)
        { x: 1700, y: 560, width: 110, height: 26, style: 'cloud', oneWay: true },
        { x: 1790, y: 560, width: 320, height: 120, style: 'secret_interior' },

        // 3. Central Windmill Bridges & Optional Upper Aerial Route
        { x: 2740, y: 470, width: 460, height: 490, style: 'stone' },
        { x: 3280, y: 480, width: 380, height: 480, style: 'stone' },
        // Optional upper aerial islands for Lost Letter #2
        { x: 2920, y: 310, width: 200, height: 26, style: 'cloud', oneWay: true },
        { x: 3180, y: 260, width: 220, height: 26, style: 'cloud', oneWay: true },

        // 4. Late Combined Updraft + Moving Platform Challenge & Safe Goal Plaza
        { x: 3660, y: 540, width: 260, height: 420, style: 'stone' },
        { x: 4320, y: 430, width: 760, height: 530, style: 'stone' },
        { x: 4480, y: 300, width: 190, height: 26, style: 'cloud', oneWay: true }
      ],

      movingPlatforms: [
        { id: 's4_mp1', x: 2420, y: 465, endX: 2580, endY: 465, width: 135, height: 26, speed: 85, style: 'cloud' },
        { id: 's4_mp2', x: 3960, y: 420, endX: 4150, endY: 420, width: 150, height: 26, speed: 85, style: 'cloud' }
      ],

      crumblingPlatforms: [],

      windZones: [
        // 1. Safe tailwind over continuous starting floor
        { id: 's4_wz1', x: 320, y: 450, width: 340, height: 170, vx: 105, vy: 0, kind: 'wind' },
        // 2. Safe updraft over starting floor
        { id: 's4_wz2', x: 760, y: 410, width: 150, height: 210, vx: 0, vy: -330, kind: 'updraft' },
        // 3. Practice updraft with safe catch floor below
        { id: 's4_wz3', x: 1610, y: 390, width: 160, height: 240, vx: 0, vy: -340, kind: 'updraft' },
        // 4. Optional updraft to upper aerial route
        { id: 's4_wz4', x: 2790, y: 270, width: 140, height: 200, vx: 0, vy: -340, kind: 'updraft' },
        // 5. Mild headwind on wide stone bridge (easily overcome by normal walk/run)
        { id: 's4_wz5', x: 3310, y: 330, width: 240, height: 150, vx: -85, vy: 0, kind: 'wind' },
        // 6. Late updraft launching to moving platform s4_mp2
        { id: 's4_wz6', x: 3730, y: 340, width: 170, height: 200, vx: 0, vy: -345, kind: 'updraft' }
      ],

      starBoxes: [
        { id: 's4_sb1', x: 520, y: 495, rewardType: 'stars', rewardCount: 3 },
        { id: 's4_sb2', x: 2020, y: 315, rewardType: 'cape' },
        { id: 's4_sb3', x: 3420, y: 355, rewardType: 'shield' }
      ],

      crystalBlocks: [
        { id: 's4_cb1', x: 2110, y: 315, rewardStars: 4 }
      ],

      springs: [
        { id: 's4_spr1', x: 4380, y: 402 }
      ],

      secretZones: [
        { id: 's4_sec1', x: 1790, y: 460, width: 300, height: 100, style: 'stone' }
      ],

      checkpoints: [
        { id: 's4_cp1', x: 2220, y: 440, respawnX: 2220, respawnY: 392 },
        { id: 's4_cp2', x: 3560, y: 480, respawnX: 3560, respawnY: 432 }
      ],

      enemies: [
        { id: 's4_e1', enemyType: 'slime', x: 1380, y: 548, minX: 1260, maxX: 1520, dir: -1 },
        { id: 's4_e2', enemyType: 'moth', x: 2520, y: 360, rangeX: 65, rangeY: 16, speed: 1.7 },
        { id: 's4_e3', enemyType: 'moth', x: 3080, y: 230, rangeX: 60, rangeY: 15, speed: 1.8 },
        { id: 's4_e4', enemyType: 'slime', x: 4640, y: 398, minX: 4520, maxX: 4780, dir: -1 }
      ],

      powerups: [
        { id: 's4_pw1', powerupType: 'cape', x: 2770, y: 420 }
      ],

      letters: [
        { id: 's4_let1', index: 0, x: 1960, y: 520, label: '바람꽃 회랑 아치 아래의 편지' },
        { id: 's4_let2', index: 1, x: 3290, y: 215, label: '상승기류 꼭대기 풍차의 편지' },
        { id: 's4_let3', index: 2, x: 4575, y: 255, label: '바람꽃 종탑 위 편지' }
      ],

      stars: [
        ...starRow(220, 580, 4, 42),
        ...starRow(855, 395, 4, 42),
        ...starArc(1690, 420, 40, 4, 110),
        ...starRow(1840, 525, 3, 40),
        ...starArc(2500, 415, 40, 4, 110),
        ...starRow(2960, 265, 3, 42),
        ...starRow(3340, 440, 4, 42),
        ...starArc(4050, 365, 45, 4, 120),
        ...starRow(4720, 390, 4, 42)
      ],

      goal: { x: 4920, y: 430 }
    },

    // =========================================================================
    // STAGE 5: 수정빛 물길 정원 (Crystal Waterway Sanctuary)
    // Gimmicks: Periodic Water Geyser Platforms (예고 -> 상승 -> 유지 -> 하강)
    // =========================================================================
    5: {
      id: 5,
      name: '스테이지 5: 수정빛 물길 정원',
      subtitle: '보랏빛 수정과 물빛 반사가 일렁이는 수로, 물기둥을 타고 오르는 정원',
      theme: 'water',
      bgm: 'stage2',
      width: 5200,
      height: 980,
      deathY: 940,
      spawn: { x: 100, y: 592 },

      tutorials: [
        { x: 480, y: 560, radius: 250, text: '수면에 기포와 물결이 일면 잠시 후 물기둥 발판이 솟아올라요!' },
        { x: 1820, y: 500, radius: 240, text: '물기둥 상단에 올라타면 상승과 하강을 따라 안전하게 이동할 수 있어요' },
        { x: 4220, y: 440, radius: 240, text: '이동 구름 발판과 물기둥의 주기를 맞춰 수정 분수대 광장으로 건너가세요' }
      ],

      platforms: [
        // 1. Safe Water Geyser Learning Basin (continuous floor underneath so falling is 100% safe!)
        { x: 0, y: 640, width: 1240, height: 320, style: 'greenhouse' },
        { x: 580, y: 500, width: 190, height: 26, style: 'cloud', oneWay: true },
        { x: 980, y: 530, width: 150, height: 110, style: 'stone' },
        { x: 1130, y: 460, width: 570, height: 500, style: 'greenhouse' },

        // 2. Synchronized Geysers & Secret Waterfall Grotto (safe floor under geysers!)
        { x: 1700, y: 580, width: 420, height: 380, style: 'stone' },
        { x: 2120, y: 420, width: 560, height: 540, style: 'greenhouse' },
        // Secret room behind waterfall under Upper Crystal Sanctuary
        { x: 2020, y: 540, width: 110, height: 26, style: 'cloud', oneWay: true },
        { x: 2120, y: 540, width: 320, height: 120, style: 'secret_interior' },

        // 3. Tiered Aqueduct & Optional High Lotus Geyser Route
        { x: 2740, y: 460, width: 340, height: 500, style: 'greenhouse' },
        { x: 3080, y: 540, width: 240, height: 420, style: 'stone' },
        { x: 3320, y: 440, width: 540, height: 520, style: 'greenhouse' },
        // High lotus terrace for Lost Letter #2
        { x: 3560, y: 270, width: 230, height: 26, style: 'cloud', oneWay: true },

        // 4. Combined Moving Platform + Geyser Finale & Crystal Fountain Plaza
        { x: 4200, y: 520, width: 220, height: 440, style: 'stone' },
        { x: 4420, y: 420, width: 700, height: 540, style: 'greenhouse' },
        { x: 4540, y: 290, width: 190, height: 26, style: 'cloud', oneWay: true }
      ],

      movingPlatforms: [
        { id: 's5_mp1', x: 3920, y: 450, endX: 4080, endY: 450, width: 135, height: 26, speed: 80, style: 'cloud' }
      ],

      crumblingPlatforms: [],

      waterGeysers: [
        // 1 & 2. Safe learning geysers over continuous basin floor (y=640)
        { id: 's5_g1', x: 450, baseY: 640, topY: 495, width: 88, idleDuration: 0.6, warnDuration: 0.8, riseDuration: 0.7, holdDuration: 1.6, fallDuration: 0.8, phase: 0 },
        { id: 's5_g2', x: 830, baseY: 640, topY: 465, width: 88, idleDuration: 0.6, warnDuration: 0.8, riseDuration: 0.7, holdDuration: 1.6, fallDuration: 0.8, phase: 1.2 },
        // 3. Practice geyser over safe ledge (y=580 -> 420)
        { id: 's5_g3', x: 1860, baseY: 580, topY: 420, width: 92, idleDuration: 0.6, warnDuration: 0.8, riseDuration: 0.7, holdDuration: 1.7, fallDuration: 0.8, phase: 0.4 },
        // 4. Mid aqueduct geyser over safe catch platform (y=540 -> 410)
        { id: 's5_g4', x: 3150, baseY: 540, topY: 410, width: 90, idleDuration: 0.6, warnDuration: 0.8, riseDuration: 0.7, holdDuration: 1.6, fallDuration: 0.8, phase: 0.8 },
        // 5. Optional high geyser on sanctuary terrace (y=440 -> 270) for Lost Letter #2
        { id: 's5_g5', x: 3440, baseY: 440, topY: 270, width: 86, idleDuration: 0.6, warnDuration: 0.8, riseDuration: 0.7, holdDuration: 1.7, fallDuration: 0.8, phase: 0.2 },
        // 6. Late challenge geyser (y=520 -> 390)
        { id: 's5_g6', x: 4260, baseY: 520, topY: 390, width: 92, idleDuration: 0.5, warnDuration: 0.8, riseDuration: 0.7, holdDuration: 1.7, fallDuration: 0.8, phase: 0.5 }
      ],

      starBoxes: [
        { id: 's5_sb1', x: 1340, y: 335, rewardType: 'stars', rewardCount: 3 },
        { id: 's5_sb2', x: 2340, y: 295, rewardType: 'shield' },
        { id: 's5_sb3', x: 2880, y: 335, rewardType: 'cape' }
      ],

      crystalBlocks: [
        { id: 's5_cb1', x: 2420, y: 295, rewardStars: 4 }
      ],

      springs: [
        { id: 's5_spr1', x: 4470, y: 392 }
      ],

      secretZones: [
        { id: 's5_sec1', x: 2120, y: 440, width: 300, height: 100, style: 'greenhouse' }
      ],

      checkpoints: [
        { id: 's5_cp1', x: 2540, y: 420, respawnX: 2540, respawnY: 372 },
        { id: 's5_cp2', x: 3760, y: 440, respawnX: 3760, respawnY: 392 }
      ],

      enemies: [
        { id: 's5_e1', enemyType: 'slime', x: 1480, y: 428, minX: 1360, maxX: 1620, dir: -1 },
        { id: 's5_e2', enemyType: 'thorn', x: 2920, y: 424, minX: 2800, maxX: 3020, dir: -1 },
        { id: 's5_e3', enemyType: 'slime', x: 3620, y: 408, minX: 3520, maxX: 3720, dir: 1 },
        { id: 's5_e4', enemyType: 'slime', x: 4720, y: 388, minX: 4600, maxX: 4840, dir: -1 }
      ],

      powerups: [],

      letters: [
        { id: 's5_let1', index: 0, x: 2280, y: 500, label: '폭포 뒤 수정 동굴의 편지' },
        { id: 's5_let2', index: 1, x: 3675, y: 225, label: '수련 등불 테라스의 편지' },
        { id: 's5_let3', index: 2, x: 4635, y: 245, label: '수정 분수대 꼭대기의 편지' }
      ],

      stars: [
        ...starRow(220, 600, 4, 42),
        ...starRow(615, 455, 3, 42),
        ...starRow(1240, 420, 4, 42),
        ...starArc(1900, 390, 40, 4, 100),
        ...starRow(2170, 505, 3, 40),
        ...starArc(3190, 380, 40, 4, 100),
        ...starRow(3600, 230, 3, 42),
        ...starArc(4000, 400, 40, 4, 110),
        ...starRow(4740, 380, 4, 42)
      ],

      goal: { x: 4940, y: 420 }
    },

    // =========================================================================
    // STAGE 6: 황혼의 시계 우체국 (Twilight Clockwork Post Office)
    // Gimmicks: Timed Gates (anti-crush deferring) & Horizontal Loop-Track Platforms
    // =========================================================================
    6: {
      id: 6,
      name: '스테이지 6: 황혼의 시계 우체국',
      subtitle: '주황빛 황혼이 비치는 거대한 시계탑, 톱니 주기에 맞춰 열리는 우편 통로',
      theme: 'clock',
      bgm: 'stage3',
      width: 5250,
      height: 980,
      deathY: 940,
      spawn: { x: 100, y: 572 },

      tutorials: [
        { x: 480, y: 540, radius: 240, text: '시계 표시가 도는 통로는 일정한 주기로 열리고 닫혀요 (통로 안에서는 닫힘이 유예됩니다)' },
        { x: 920, y: 520, radius: 240, text: '점선 궤도를 따라 도는 황동 발판은 항상 수평을 유지하며 이동해요!' },
        { x: 3000, y: 400, radius: 250, text: '안전 지대에서 시계 바늘을 확인하고 열린 틈에 맞춰 통과하세요' }
      ],

      platforms: [
        // 1. Safe Timed Gate & Loop Platform Learning Hall (solid floor underneath!)
        { x: 0, y: 620, width: 1380, height: 340, style: 'tower' },
        // Roof over first learning TimedGate so player passes through the gate doorway
        { x: 470, y: 460, width: 140, height: 30, style: 'stone' },
        { x: 1200, y: 450, width: 420, height: 510, style: 'tower' },

        // 2. Loop Track Ascent & Secret Gear Room (safe catch bridge below loop platform!)
        { x: 1620, y: 540, width: 360, height: 420, style: 'stone' },
        { x: 1980, y: 420, width: 680, height: 540, style: 'tower' },
        // Secret Gear Room under Pendulum Hall
        { x: 1880, y: 540, width: 110, height: 26, style: 'cloud', oneWay: true },
        { x: 1980, y: 540, width: 320, height: 120, style: 'secret_interior' },

        // 3. Timed Corridor & Optional Upper Brass Conveyor Route
        { x: 2740, y: 460, width: 1140, height: 500, style: 'tower' },
        // Roof over the two timed gates (creates indoor clockwork passage AND optional upper rooftop path!)
        { x: 2980, y: 300, width: 540, height: 30, style: 'stone' },

        // 4. Final Loop Platform & Twilight Belfry Plaza
        { x: 3880, y: 530, width: 380, height: 430, style: 'stone' },
        { x: 4340, y: 410, width: 780, height: 550, style: 'tower' },
        { x: 4500, y: 280, width: 190, height: 26, style: 'cloud', oneWay: true }
      ],

      movingPlatforms: [],

      crumblingPlatforms: [],

      loopPlatforms: [
        // 1. Safe learning loop platform above solid floor (x=820..1040, y=540..450)
        {
          id: 's6_lp1',
          width: 130,
          height: 26,
          speed: 85,
          style: 'clock_brass',
          phase: 0,
          waypoints: [
            { x: 820, y: 545 },
            { x: 1030, y: 545 },
            { x: 1030, y: 450 },
            { x: 820, y: 450 }
          ]
        },
        // 2. Second loop platform over safe catch bridge (x=1650..1830, y=490..410)
        {
          id: 's6_lp2',
          width: 130,
          height: 26,
          speed: 88,
          style: 'clock_brass',
          phase: 0.25,
          waypoints: [
            { x: 1650, y: 495 },
            { x: 1830, y: 495 },
            { x: 1830, y: 415 },
            { x: 1650, y: 415 }
          ]
        },
        // 3. Final loop platform to Twilight Belfry Plaza
        {
          id: 's6_lp3',
          width: 135,
          height: 26,
          speed: 90,
          style: 'clock_brass',
          phase: 0.5,
          waypoints: [
            { x: 3940, y: 485 },
            { x: 4160, y: 485 },
            { x: 4160, y: 405 },
            { x: 3940, y: 405 }
          ]
        }
      ],

      timedGates: [
        // 1. Long, forgiving learning gate
        { id: 's6_gate1', x: 520, y: 490, width: 36, height: 130, openDuration: 2.8, warnDuration: 0.9, closedDuration: 1.4, phase: 0 },
        // 2 & 3. Sequential corridor gates with wide safe waiting zone between them
        { id: 's6_gate2', x: 3040, y: 330, width: 36, height: 130, openDuration: 2.4, warnDuration: 0.85, closedDuration: 1.5, phase: 0.2 },
        { id: 's6_gate3', x: 3420, y: 330, width: 36, height: 130, openDuration: 2.4, warnDuration: 0.85, closedDuration: 1.5, phase: 1.6 }
      ],

      starBoxes: [
        { id: 's6_sb1', x: 280, y: 495, rewardType: 'stars', rewardCount: 3 },
        { id: 's6_sb2', x: 2240, y: 295, rewardType: 'cape' },
        { id: 's6_sb3', x: 3230, y: 345, rewardType: 'shield' }
      ],

      crystalBlocks: [
        { id: 's6_cb1', x: 2330, y: 295, rewardStars: 4 }
      ],

      springs: [
        { id: 's6_spr1', x: 2860, y: 432 },
        { id: 's6_spr2', x: 4410, y: 382 }
      ],

      secretZones: [
        { id: 's6_sec1', x: 1980, y: 440, width: 300, height: 100, style: 'tower' }
      ],

      checkpoints: [
        { id: 's6_cp1', x: 2540, y: 420, respawnX: 2540, respawnY: 372 },
        { id: 's6_cp2', x: 3760, y: 460, respawnX: 3760, respawnY: 412 }
      ],

      enemies: [
        { id: 's6_e1', enemyType: 'slime', x: 1360, y: 418, minX: 1240, maxX: 1520, dir: -1 },
        { id: 's6_e2', enemyType: 'thorn', x: 2180, y: 384, minX: 2060, maxX: 2380, dir: 1 },
        { id: 's6_e3', enemyType: 'moth', x: 3250, y: 210, rangeX: 70, rangeY: 16, speed: 1.8 },
        { id: 's6_e4', enemyType: 'slime', x: 4720, y: 378, minX: 4580, maxX: 4860, dir: -1 }
      ],

      powerups: [],

      letters: [
        { id: 's6_let1', index: 0, x: 2140, y: 500, label: '시계탑 태엽실의 비밀 편지' },
        { id: 's6_let2', index: 1, x: 3250, y: 255, label: '황동 편지 레일 위의 편지' },
        { id: 's6_let3', index: 2, x: 4595, y: 235, label: '황혼 종탑 꼭대기의 편지' }
      ],

      stars: [
        ...starRow(360, 580, 3, 42),
        ...starRow(880, 410, 4, 42),
        ...starArc(1740, 375, 40, 4, 100),
        ...starRow(2030, 505, 3, 40),
        ...starRow(3140, 420, 4, 42),
        ...starRow(3160, 260, 4, 42),
        ...starArc(4050, 365, 45, 4, 110),
        ...starRow(4740, 370, 4, 42)
      ],

      goal: { x: 4960, y: 410 }
    },

    // =========================================================================
    // STAGE 7: 오로라 별빛 설원 (Aurora Starlight Snowfield)
    // Gimmicks: Controlled-Inertia Ice Sections & Crumbling Snow Platforms
    // =========================================================================
    7: {
      id: 7,
      name: '스테이지 7: 오로라 별빛 설원',
      subtitle: '청록빛 오로라 아래 눈 덮인 공중 섬, 얼음길과 눈 발판을 건너는 설원',
      theme: 'snow',
      bgm: 'stage2',
      width: 5250,
      height: 980,
      deathY: 940,
      spawn: { x: 100, y: 572 },

      tutorials: [
        { x: 520, y: 540, radius: 250, text: '얼음 바닥에서는 감속이 완만해져요! 일반 석재 바닥에 닿으면 바로 원래 감각으로 돌아옵니다' },
        { x: 1080, y: 460, radius: 240, text: '눈이 쌓인 발판은 밟으면 금이 가며 잠시 후 무너져요 (아래는 안전한 바닥!)' },
        { x: 4320, y: 380, radius: 240, text: '얼음 활주로의 관성을 이용해 설원 전망대 광장으로 도약하세요!' }
      ],

      platforms: [
        // 1. Wide Safe Ice Learning Terrace (stone -> ice -> stone, continuous floor!)
        { x: 0, y: 620, width: 420, height: 340, style: 'stone' },
        { x: 420, y: 620, width: 520, height: 340, style: 'ice', isIce: true },
        { x: 940, y: 620, width: 480, height: 340, style: 'stone' },

        // 2. Aurora Ice Bridges & Secret Ice Crystal Cave (bordered by stone braking lips!)
        { x: 1500, y: 560, width: 320, height: 400, style: 'stone' },
        { x: 1880, y: 530, width: 300, height: 430, style: 'ice', isIce: true },
        { x: 2180, y: 530, width: 480, height: 430, style: 'stone' },
        // Secret Ice Crystal Cave under the stone terrace
        { x: 2080, y: 645, width: 110, height: 26, style: 'cloud', oneWay: true },
        { x: 2180, y: 645, width: 300, height: 110, style: 'secret_interior' },

        // 3. Snow Crumbling Bridge with Safe Lower Recovery Floor & Optional Aurora Path
        { x: 2720, y: 610, width: 440, height: 350, style: 'stone' },
        { x: 3180, y: 470, width: 720, height: 490, style: 'stone' },
        // Optional upper aurora path for Lost Letter #2
        { x: 3320, y: 340, width: 220, height: 28, style: 'ice', isIce: true, oneWay: true },
        { x: 3580, y: 270, width: 210, height: 26, style: 'cloud', oneWay: true },

        // 4. Late Ice + Moving Platform & Lantern Overlook Plaza
        { x: 4280, y: 440, width: 260, height: 520, style: 'ice', isIce: true },
        { x: 4540, y: 440, width: 620, height: 520, style: 'stone' },
        { x: 4640, y: 300, width: 190, height: 26, style: 'cloud', oneWay: true }
      ],

      movingPlatforms: [
        { id: 's7_mp1', x: 3960, y: 455, endX: 4140, endY: 455, width: 140, height: 26, speed: 85, style: 'cloud' }
      ],

      crumblingPlatforms: [
        // Safe learning snow ledges over solid stone floor (x=940..1420)
        { id: 's7_cr1', x: 1020, y: 510, width: 130, height: 28, style: 'snow' },
        { id: 's7_cr2', x: 1200, y: 440, width: 130, height: 28, style: 'snow' },
        // Mid-stage snow crumbling bridge over safe recovery floor (x=2720..3160)
        { id: 's7_cr3', x: 2750, y: 490, width: 140, height: 28, style: 'snow' },
        { id: 's7_cr4', x: 2950, y: 480, width: 140, height: 28, style: 'snow' }
      ],

      starBoxes: [
        { id: 's7_sb1', x: 640, y: 495, rewardType: 'stars', rewardCount: 3 },
        { id: 's7_sb2', x: 2340, y: 405, rewardType: 'shield' },
        { id: 's7_sb3', x: 3260, y: 345, rewardType: 'cape' }
      ],

      crystalBlocks: [
        { id: 's7_cb1', x: 2430, y: 405, rewardStars: 4 }
      ],

      springs: [
        { id: 's7_spr1', x: 3080, y: 582 },
        { id: 's7_spr2', x: 4580, y: 412 }
      ],

      secretZones: [
        { id: 's7_sec1', x: 2180, y: 550, width: 280, height: 95, style: 'stone' }
      ],

      checkpoints: [
        { id: 's7_cp1', x: 2540, y: 530, respawnX: 2540, respawnY: 482 },
        { id: 's7_cp2', x: 3780, y: 470, respawnX: 3780, respawnY: 422 }
      ],

      enemies: [
        { id: 's7_e1', enemyType: 'slime', x: 1640, y: 528, minX: 1540, maxX: 1760, dir: -1 },
        { id: 's7_e2', enemyType: 'thorn', x: 3480, y: 434, minX: 3360, maxX: 3640, dir: -1 },
        { id: 's7_e3', enemyType: 'moth', x: 4050, y: 350, rangeX: 65, rangeY: 16, speed: 1.8 },
        { id: 's7_e4', enemyType: 'slime', x: 4800, y: 408, minX: 4680, maxX: 4900, dir: -1 }
      ],

      powerups: [],

      letters: [
        { id: 's7_let1', index: 0, x: 2330, y: 605, label: '얼음 수정 동굴의 편지' },
        { id: 's7_let2', index: 1, x: 3685, y: 225, label: '오로라 언덕 위의 편지' },
        { id: 's7_let3', index: 2, x: 4735, y: 255, label: '설원 전망대 등불의 편지' }
      ],

      stars: [
        ...starRow(220, 580, 3, 42),
        ...starRow(540, 580, 5, 44),
        ...starRow(1050, 470, 3, 40),
        ...starRow(1940, 490, 4, 42),
        ...starRow(2230, 610, 3, 40),
        ...starRow(2780, 450, 4, 44),
        ...starRow(3380, 300, 3, 42),
        ...starArc(4050, 405, 40, 4, 110),
        ...starRow(4760, 400, 4, 42)
      ],

      goal: { x: 4980, y: 440 }
    },

    // =========================================================================
    // STAGE 8: 새벽별 중앙 우편탑 (Dawn Star Central Postal Spire)
    // Grand Finale:
    // 1. Updraft + Moving Platform
    // 2. Water Geyser + Timed Gate (+ Secret Archive)
    // 3. Crumbling Platforms + Classic Enemies (+ Loop Track Bonus)
    // 4. Final Checkpoint (Full HP Heal)
    // 5. Short Summit Climb
    // 6. Final Letter Delivery & Grand Ending
    // =========================================================================
    8: {
      id: 8,
      name: '스테이지 8: 새벽별 중앙 우편탑',
      subtitle: '밤에서 새벽으로 밝아오는 하늘 끝, 모든 구름섬의 별자리를 잇는 중앙 우편탑',
      theme: 'central',
      bgm: 'stage3',
      width: 5500,
      height: 1020,
      deathY: 980,
      spawn: { x: 100, y: 592 },

      tutorials: [
        { x: 520, y: 560, radius: 240, text: '마지막 여정입니다! 상승기류와 이동 발판을 타고 중앙 우편탑을 올라가세요' },
        { x: 1620, y: 480, radius: 240, text: '물기둥을 타고 올라가 시계 통로의 열린 주기에 맞춰 지나가세요' },
        { x: 3820, y: 340, radius: 250, text: '최종 체크포인트! 체력이 모두 회복되었습니다. 첨탑 꼭대기 우체통이 눈앞이에요!' }
      ],

      platforms: [
        // 1. Section 1: Updraft + Moving Platform & Safe Rest Terrace #1
        { x: 0, y: 640, width: 820, height: 340, style: 'tower' },
        { x: 1140, y: 460, width: 360, height: 520, style: 'tower' },

        // 2. Section 2: Water Geyser + Timed Gate Gallery & Secret Archive
        { x: 1500, y: 560, width: 220, height: 420, style: 'stone' },
        { x: 1720, y: 400, width: 960, height: 580, style: 'tower' },
        // Roof over TimedGate s8_gate1
        { x: 2010, y: 240, width: 160, height: 30, style: 'stone' },
        // Secret Archive under Clockwork Gallery
        { x: 1620, y: 520, width: 110, height: 26, style: 'cloud', oneWay: true },
        { x: 1720, y: 520, width: 300, height: 120, style: 'secret_interior' },

        // 3. Section 3: Crumbling Platforms + Enemies & Safe Rest Terrace #2 (Final Checkpoint)
        // Safe lower catch gallery under the crumbling bridges!
        { x: 2680, y: 520, width: 440, height: 460, style: 'stone' },
        { x: 3120, y: 400, width: 840, height: 580, style: 'tower' },
        // Upper bonus perch for Lost Letter #2
        { x: 3600, y: 230, width: 210, height: 26, style: 'cloud', oneWay: true },

        // 4. Section 5: Short Final Climb to the Spire Summit (safe catch ledges below!)
        { x: 3960, y: 480, width: 240, height: 500, style: 'stone' },
        { x: 4520, y: 440, width: 240, height: 540, style: 'stone' },
        { x: 4600, y: 200, width: 190, height: 26, style: 'cloud', oneWay: true },

        // 5. Section 6: Dawn Star Summit Observatory Plaza & Final Goal Mailbox
        { x: 4760, y: 320, width: 640, height: 660, style: 'tower' }
      ],

      movingPlatforms: [
        { id: 's8_mp1', x: 840, y: 465, endX: 1000, endY: 465, width: 140, height: 26, speed: 85, style: 'cloud' },
        { id: 's8_mp2', x: 4220, y: 350, endX: 4380, endY: 350, width: 145, height: 26, speed: 85, style: 'cloud' }
      ],

      crumblingPlatforms: [
        { id: 's8_cr1', x: 2730, y: 400, width: 140, height: 28, style: 'stone' },
        { id: 's8_cr2', x: 2920, y: 400, width: 140, height: 28, style: 'stone' }
      ],

      windZones: [
        // Section 1 Updraft over safe entry floor
        { id: 's8_wz1', x: 600, y: 410, width: 170, height: 230, vx: 0, vy: -345, kind: 'updraft' },
        // Section 5 Summit Climb Updraft over safe ledge
        { id: 's8_wz2', x: 4010, y: 280, width: 165, height: 200, vx: 0, vy: -350, kind: 'updraft' }
      ],

      waterGeysers: [
        // Section 2 Water Geyser over safe ledge (y=560 -> 400)
        { id: 's8_g1', x: 1565, baseY: 560, topY: 400, width: 92, idleDuration: 0.5, warnDuration: 0.8, riseDuration: 0.7, holdDuration: 1.7, fallDuration: 0.8, phase: 0 },
        // Section 5 Summit Water Geyser over safe ledge (y=440 -> 310)
        { id: 's8_g2', x: 4595, baseY: 440, topY: 310, width: 92, idleDuration: 0.5, warnDuration: 0.8, riseDuration: 0.7, holdDuration: 1.7, fallDuration: 0.8, phase: 0.4 }
      ],

      timedGates: [
        // Section 2 Timed Gate with generous open window & player-yield safety
        { id: 's8_gate1', x: 2070, y: 270, width: 36, height: 130, openDuration: 2.6, warnDuration: 0.85, closedDuration: 1.4, phase: 0 }
      ],

      loopPlatforms: [
        // Optional upper loop platform in Section 3 for Lost Letter #2
        {
          id: 's8_lp1',
          width: 125,
          height: 26,
          speed: 85,
          style: 'clock_brass',
          phase: 0,
          waypoints: [
            { x: 3320, y: 315 },
            { x: 3480, y: 315 },
            { x: 3480, y: 235 },
            { x: 3320, y: 235 }
          ]
        }
      ],

      starBoxes: [
        { id: 's8_sb1', x: 360, y: 515, rewardType: 'stars', rewardCount: 3 },
        { id: 's8_sb2', x: 1280, y: 335, rewardType: 'shield' },
        { id: 's8_sb3', x: 2320, y: 275, rewardType: 'cape' },
        { id: 's8_sb4', x: 3740, y: 275, rewardType: 'shield' }
      ],

      crystalBlocks: [
        { id: 's8_cb1', x: 2410, y: 275, rewardStars: 4 }
      ],

      springs: [
        { id: 's8_spr1', x: 3040, y: 492 },
        { id: 's8_spr2', x: 4545, y: 412 }
      ],

      secretZones: [
        { id: 's8_sec1', x: 1720, y: 420, width: 300, height: 100, style: 'tower' }
      ],

      checkpoints: [
        { id: 's8_cp1', x: 2540, y: 400, respawnX: 2540, respawnY: 352 },
        // Final Checkpoint before Summit Climb (restores full 3 Hearts!)
        { id: 's8_cp2', x: 3820, y: 400, respawnX: 3820, respawnY: 352 }
      ],

      enemies: [
        { id: 's8_e1', enemyType: 'slime', x: 1320, y: 428, minX: 1180, maxX: 1440, dir: -1 },
        { id: 's8_e2', enemyType: 'slime', x: 2260, y: 368, minX: 2150, maxX: 2420, dir: 1 },
        { id: 's8_e3', enemyType: 'thorn', x: 3260, y: 364, minX: 3160, maxX: 3380, dir: -1 },
        { id: 's8_e4', enemyType: 'slime', x: 3560, y: 368, minX: 3440, maxX: 3680, dir: 1 },
        { id: 's8_e5', enemyType: 'moth', x: 4300, y: 250, rangeX: 65, rangeY: 16, speed: 1.8 }
      ],

      powerups: [
        { id: 's8_pw1', powerupType: 'cape', x: 3200, y: 350 }
      ],

      letters: [
        { id: 's8_let1', index: 0, x: 1870, y: 480, label: '중앙 우편탑 비밀 서고의 편지' },
        { id: 's8_let2', index: 1, x: 3705, y: 185, label: '별자리 회랑 상층의 편지' },
        { id: 's8_let3', index: 2, x: 4695, y: 155, label: '새벽별 첨탑 꼭대기의 편지' }
      ],

      stars: [
        ...starRow(200, 600, 4, 42),
        ...starArc(920, 415, 40, 4, 110),
        ...starRow(1220, 420, 3, 42),
        ...starRow(1770, 485, 3, 40),
        ...starRow(2160, 360, 4, 42),
        ...starRow(2760, 360, 4, 44),
        ...starRow(3630, 190, 3, 40),
        ...starArc(4300, 300, 40, 4, 110),
        ...starRow(4880, 280, 5, 44)
      ],

      goal: { x: 5160, y: 320 }
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LEVELS };
  }
  root.StarlightGame = root.StarlightGame || {};
  root.StarlightGame.LEVELS = LEVELS;
})(typeof window !== 'undefined' ? window : globalThis);
