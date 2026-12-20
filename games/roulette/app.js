(() => {
  'use strict';

  // --- 첫 화면(scene/intro.webp, 1672x941) 원본 기하 상수 ---
  // 새 일러스트에서 점술가의 얼굴과 수정구는 이미 가로 중앙(cx=50%)에 위치함.
  // 수정구 중심: cx = 50%, cy = 63%, 반지름: r = 높이의 22% (지름 = 높이의 44%)
  const INTRO_W = 1672;
  const INTRO_H = 941;
  const INTRO_ASPECT = INTRO_W / INTRO_H; // 1.776833
  const CROWN_Y_RATIO = 32 / INTRO_H;     // 0.034006 (캐릭터 머리 꼭대기)
  const ORB_CX_RATIO = 0.50;              // 수정구 중심 X (50%)
  const ORB_CY_RATIO = 0.63;              // 수정구 중심 Y (63%)
  const ORB_R_H_RATIO = 0.22;             // 수정구 반지름 / 높이 (22%)
  const ORB_DIAM_H_RATIO = ORB_R_H_RATIO * 2; // 수정구 지름 / 높이 (44%)
  const ORB_BOTTOM_Y_RATIO = ORB_CY_RATIO + ORB_R_H_RATIO; // 0.85

  // 첫 진입 시 빈 입력칸 2개 기본 표시 (최소 2개 ~ 최대 10개)
  const DEFAULT_ITEM_COUNT = 2;
  const MIN_ITEMS = 2;
  const MAX_ITEMS = 10;

  // --- 10개 원소 정의 (구슬: orbs/*.webp, 결과 일러스트: assets/*.webp, 음악: audio/*.ogg) ---
  // 안개 색상(mistInnerRgb -> mistEdgeRgb):
  // - 장미(rose): 짙은 장밋빛 → 연분홍
  // - 나비(butterfly): 살구 주황 → 복숭앗빛
  // - 물(water): 깊은 바다색 → 맑은 청록
  // - 달(moon): 자수정 보라 → 라일락
  // - 태양(sun): 호박색 → 연한 금빛
  // - 불꽃(fire): 주홍 → 따뜻한 귤빛
  // - 숲(forest): 에메랄드 → 연둣빛
  // - 얼음(ice): 서리 청색 → 옅은 하늘색
  // - 바람(wind): 비취색 → 맑은 민트
  // - 별빛(star): 은회색 → 은백색
  const ORACLE_ELEMENTS = [
    {
      key: 'rose',
      orbSrc: 'orbs/rose.webp',
      artSrc: 'assets/rose.webp',
      audioSrc: 'music/rose.ogg',
      colorName: '장밋빛',
      quote: '“가장 예쁜 송이는 네 몫이야.”',
      body: '#f43f5e',
      rgb: [244, 63, 94],
      mistInnerRgb: [188, 20, 72],   // 짙은 장밋빛
      mistEdgeRgb: [255, 198, 222],  // 연분홍
      resultSide: 'left',
      bubbleX: '48%',
      bubbleY: '16%',
      bubbleTail: 'right',
      resultX: '24%',
      resultY: '54%',
      resultW: '38%',
      charFocusX: '54%',
      charFocusY: '40%',
      mobileFocusX: '70%',
      mobileFocusY: '36%',
      mobileBubbleX: '30%',
      mobileBubbleY: '8%'
    },
    {
      key: 'butterfly',
      orbSrc: 'orbs/butterfly.webp',
      artSrc: 'assets/butterfly.webp',
      audioSrc: 'music/butterfly.ogg',
      colorName: '살구빛',
      quote: '“어머, 이 아이가 네 이름에 내려앉았네?”',
      body: '#fb923c',
      rgb: [251, 146, 60],
      mistInnerRgb: [228, 96, 34],   // 살구 주황
      mistEdgeRgb: [255, 210, 180],  // 복숭앗빛
      resultSide: 'right',
      bubbleX: '50%',
      bubbleY: '16%',
      bubbleTail: 'left',
      resultX: '74%',
      resultY: '54%',
      resultW: '40%',
      charFocusX: '46%',
      charFocusY: '40%',
      mobileFocusX: '28%',
      mobileFocusY: '42%',
      mobileBubbleX: '70%',
      mobileBubbleY: '8%'
    },
    {
      key: 'water',
      orbSrc: 'orbs/water.webp',
      artSrc: 'assets/water.webp',
      audioSrc: 'music/water.ogg',
      colorName: '푸른빛',
      quote: '“들려? 마지막 음이 너한테 닿았어.”',
      body: '#2563eb',
      rgb: [59, 130, 246],
      mistInnerRgb: [18, 72, 184],   // 깊은 바다색
      mistEdgeRgb: [116, 234, 255],  // 맑은 청록
      resultSide: 'left',
      bubbleX: '56%',
      bubbleY: '14%',
      bubbleTail: 'right',
      resultX: '23%',
      resultY: '54%',
      resultW: '36%',
      charFocusX: '54%',
      charFocusY: '40%',
      mobileFocusX: '70%',
      mobileFocusY: '36%',
      mobileBubbleX: '30%',
      mobileBubbleY: '8%'
    },
    {
      key: 'moon',
      orbSrc: 'orbs/moon.webp',
      artSrc: 'assets/moon.webp',
      audioSrc: 'music/moon.ogg',
      colorName: '보랏빛',
      quote: '“여기 봐. 네 별에 표시해 뒀어.”',
      body: '#9333ea',
      rgb: [168, 85, 247],
      mistInnerRgb: [114, 38, 186],  // 자수정 보라
      mistEdgeRgb: [226, 192, 255],  // 라일락
      resultSide: 'right',
      bubbleX: '47%',
      bubbleY: '16%',
      bubbleTail: 'left',
      resultX: '74%',
      resultY: '54%',
      resultW: '40%',
      charFocusX: '46%',
      charFocusY: '40%',
      mobileFocusX: '28%',
      mobileFocusY: '44%',
      mobileBubbleX: '70%',
      mobileBubbleY: '8%'
    },
    {
      key: 'sun',
      orbSrc: 'orbs/sun.webp',
      artSrc: 'assets/sun.webp',
      audioSrc: 'music/sun.ogg',
      colorName: '금빛',
      quote: '“기다렸지? 첫 햇살은 네 거야.”',
      body: '#eab308',
      rgb: [234, 179, 8],
      mistInnerRgb: [214, 120, 10],  // 호박색
      mistEdgeRgb: [255, 238, 146],  // 연한 금빛
      resultSide: 'left',
      bubbleX: '45%',
      bubbleY: '16%',
      bubbleTail: 'right',
      resultX: '23%',
      resultY: '54%',
      resultW: '36%',
      charFocusX: '54%',
      charFocusY: '40%',
      mobileFocusX: '72%',
      mobileFocusY: '36%',
      mobileBubbleX: '30%',
      mobileBubbleY: '8%'
    },
    {
      key: 'fire',
      orbSrc: 'orbs/fire.webp',
      artSrc: 'assets/fire.webp',
      audioSrc: 'music/fire.ogg',
      colorName: '주홍빛',
      quote: '“자, 마지막 불꽃은 너에게!”',
      body: '#ef4444',
      rgb: [239, 68, 68],
      mistInnerRgb: [222, 42, 22],   // 주홍
      mistEdgeRgb: [255, 176, 78],   // 따뜻한 귤빛
      resultSide: 'right',
      bubbleX: '45%',
      bubbleY: '15%',
      bubbleTail: 'left',
      resultX: '78%',
      resultY: '55%',
      resultW: '36%',
      charFocusX: '46%',
      charFocusY: '40%',
      mobileFocusX: '34%',
      mobileFocusY: '44%',
      mobileBubbleX: '70%',
      mobileBubbleY: '8%'
    },
    {
      key: 'forest',
      orbSrc: 'orbs/forest.webp',
      artSrc: 'assets/forest.webp',
      audioSrc: 'music/forest.ogg',
      colorName: '에메랄드빛',
      quote: '“숲이 길을 열었어. 네 차례야.”',
      body: '#10b981',
      rgb: [16, 185, 129],
      mistInnerRgb: [10, 134, 90],   // 에메랄드
      mistEdgeRgb: [170, 244, 148],  // 연둣빛
      resultSide: 'right',
      bubbleX: '44%',
      bubbleY: '16%',
      bubbleTail: 'left',
      resultX: '73%',
      resultY: '54%',
      resultW: '40%',
      charFocusX: '46%',
      charFocusY: '40%',
      mobileFocusX: '26%',
      mobileFocusY: '38%',
      mobileBubbleX: '70%',
      mobileBubbleY: '8%'
    },
    {
      key: 'ice',
      orbSrc: 'orbs/ice.webp',
      artSrc: 'assets/ice.webp',
      audioSrc: 'music/ice.ogg',
      colorName: '얼음 하늘빛',
      quote: '“서리 위에 새겨진 이름, 그대였군.”',
      body: '#38bdf8',
      rgb: [56, 189, 248],
      mistInnerRgb: [34, 130, 204],  // 서리 청색
      mistEdgeRgb: [206, 242, 255],  // 옅은 하늘색
      resultSide: 'left',
      bubbleX: '55%',
      bubbleY: '16%',
      bubbleTail: 'right',
      resultX: '25%',
      resultY: '54%',
      resultW: '38%',
      charFocusX: '54%',
      charFocusY: '40%',
      mobileFocusX: '75%',
      mobileFocusY: '38%',
      mobileBubbleX: '30%',
      mobileBubbleY: '8%'
    },
    {
      key: 'wind',
      orbSrc: 'orbs/wind.webp',
      artSrc: 'assets/wind.webp',
      audioSrc: 'music/wind.ogg',
      colorName: '청록빛',
      quote: '“모자 꼭 잡아! 네 소식이 도착했어.”',
      body: '#14b8a6',
      rgb: [20, 184, 166],
      mistInnerRgb: [14, 146, 124],  // 비취색
      mistEdgeRgb: [168, 250, 228],  // 맑은 민트
      resultSide: 'right',
      bubbleX: '46%',
      bubbleY: '16%',
      bubbleTail: 'left',
      resultX: '74%',
      resultY: '54%',
      resultW: '40%',
      charFocusX: '46%',
      charFocusY: '40%',
      mobileFocusX: '25%',
      mobileFocusY: '42%',
      mobileBubbleX: '70%',
      mobileBubbleY: '8%'
    },
    {
      key: 'star',
      orbSrc: 'orbs/star.webp',
      artSrc: 'assets/star.webp',
      audioSrc: 'music/star.ogg',
      colorName: '은백빛',
      quote: '“내 등불이 네 앞에서 멈췄어.”',
      body: '#cbd5e1',
      rgb: [226, 232, 240],
      mistInnerRgb: [120, 136, 168], // 은회색
      mistEdgeRgb: [244, 248, 255],  // 은백색
      resultSide: 'left',
      bubbleX: '42%',
      bubbleY: '14%',
      bubbleTail: 'right',
      resultX: '23%',
      resultY: '55%',
      resultW: '36%',
      charFocusX: '54%',
      charFocusY: '40%',
      mobileFocusX: '70%',
      mobileFocusY: '36%',
      mobileBubbleX: '28%',
      mobileBubbleY: '8%'
    }
  ];

  // --- 수학 유틸리티 ---
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeOutBack = (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  function randomFloat() {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      return arr[0] / 4294967296;
    }
    return Math.random();
  }

  function randomInt(min, maxExclusive) {
    return min + Math.floor(randomFloat() * (maxExclusive - min));
  }

  function shuffleArrayUniform(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = randomInt(0, i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // --- 이미지 에셋 사전 로딩 (scene/intro.webp, orbs/*.webp, assets/*.webp, fx/mist.webp) ---
  const orbSpriteCache = new Map();
  const resultArtCache = new Map();
  const tintedMistCache = new Map();
  let introImageObj = null;
  let mistBaseImageObj = null;

  function loadSingleImage(src) {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    return img;
  }

  function preloadOracleAssets() {
    introImageObj = loadSingleImage('scene/intro.webp');
    mistBaseImageObj = loadSingleImage('fx/mist.webp');
    ORACLE_ELEMENTS.forEach((el) => {
      orbSpriteCache.set(el.key, loadSingleImage(el.orbSrc));
      resultArtCache.set(el.key, loadSingleImage(el.artSrc));
    });
  }

  function waitForImageReady(img, timeoutMs = 4000) {
    if (!img) return Promise.resolve();
    if (img.complete && img.naturalWidth > 0) return Promise.resolve();
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      const timer = setTimeout(finish, timeoutMs);
      img.addEventListener('load', () => {
        clearTimeout(timer);
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(finish);
        } else {
          finish();
        }
      }, { once: true });
      img.addEventListener('error', () => {
        clearTimeout(timer);
        finish();
      }, { once: true });
    });
  }

  preloadOracleAssets();

  // --- fx/mist.webp 투톤(어두운 안쪽 결 vs 빛 받는 가장자리) 알파 보존 염색 및 오프스크린 캐싱 ---
  // 흰 연기에 반투명 색 사각형을 덧대는 방식을 쓰지 않고,
  // 원본 fx/mist.webp의 알파 채널을 보존한 채 휘도(luminance)에 따라 어두운 결(mistInnerRgb)과 밝은 가장자리(mistEdgeRgb)를 직접 염색
  function getTintedMistCanvas(element) {
    if (!element) return null;
    if (tintedMistCache.has(element.key)) {
      return tintedMistCache.get(element.key);
    }
    if (!mistBaseImageObj || !mistBaseImageObj.complete || mistBaseImageObj.naturalWidth <= 0) {
      return null;
    }

    const targetW = 887;
    const targetH = 444;
    const offCanvas = document.createElement('canvas');
    offCanvas.width = targetW;
    offCanvas.height = targetH;
    const offCtx = offCanvas.getContext('2d', { willReadFrequently: true });

    offCtx.clearRect(0, 0, targetW, targetH);
    offCtx.drawImage(mistBaseImageObj, 0, 0, targetW, targetH);

    const [inR, inG, inB] = element.mistInnerRgb;
    const [edR, edG, edB] = element.mistEdgeRgb;

    try {
      const imgData = offCtx.getImageData(0, 0, targetW, targetH);
      const data = imgData.data;

      // 256단계 휘도 룩업 테이블 생성: 어두운 결(t->0)은 mistInnerRgb, 밝은 가장자리/별빛(t->1)은 mistEdgeRgb
      const lutR = new Uint8Array(256);
      const lutG = new Uint8Array(256);
      const lutB = new Uint8Array(256);
      for (let lum = 0; lum < 256; lum++) {
        const normL = lum / 255;
        // fx/mist.webp의 실제 안개 결 휘도 분포(0.36 ~ 0.96)를 0..1로 매핑하여 안쪽 결과 밝은 테두리 대비를 선명하게 분리
        const t = clamp((normL - 0.36) / 0.58, 0, 1);
        const curvedT = Math.pow(t, 0.92);
        lutR[lum] = Math.round(lerp(inR, edR, curvedT));
        lutG[lum] = Math.round(lerp(inG, edG, curvedT));
        lutB[lum] = Math.round(lerp(inB, edB, curvedT));
      }

      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a === 0) continue;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const lumIdx = Math.min(255, (r * 77 + g * 150 + b * 29) >> 8);
        data[i] = lutR[lumIdx];
        data[i + 1] = lutG[lumIdx];
        data[i + 2] = lutB[lumIdx];
        // 원본 알파의 미세한 결을 보존하면서 중간 농도를 살짝 보강
        data[i + 3] = Math.min(255, Math.round(Math.pow(a / 255, 0.80) * 255));
      }

      offCtx.putImageData(imgData, 0, 0);
    } catch (_err) {
      // 로컬 file:// 환경 등에서 getImageData가 제한될 때의 알파 보존 투톤 합성 폴백
      offCtx.globalCompositeOperation = 'multiply';
      const grad = offCtx.createRadialGradient(
        targetW * 0.5, targetH * 0.5, targetH * 0.08,
        targetW * 0.5, targetH * 0.5, targetH * 0.48
      );
      grad.addColorStop(0, `rgb(${inR}, ${inG}, ${inB})`);
      grad.addColorStop(1, `rgb(${edR}, ${edG}, ${edB})`);
      offCtx.fillStyle = grad;
      offCtx.fillRect(0, 0, targetW, targetH);

      offCtx.globalCompositeOperation = 'destination-in';
      offCtx.drawImage(mistBaseImageObj, 0, 0, targetW, targetH);
      offCtx.globalCompositeOperation = 'source-over';
    }

    tintedMistCache.set(element.key, offCanvas);
    return offCanvas;
  }

  // mistBaseImageObj가 로드되는 즉시 10개 원소의 염색 안개 캔버스를 미리 준비
  if (mistBaseImageObj) {
    mistBaseImageObj.addEventListener('load', () => {
      ORACLE_ELEMENTS.forEach((el) => {
        getTintedMistCanvas(el);
      });
    }, { once: true });
  }

  // --- 오디오 엔진 (music/intro.ogg, music/{element}.ogg, sfx/form.ogg, sfx/swell.ogg, sfx/reveal.ogg) ---
  // 합성 비프음(Web Audio Oscillator)이나 구버전 BGM 이중 재생 없이 오직 새 오디오 에셋만 단일 경로로 제어
  class SoundEngine {
    constructor() {
      this.volume = 0.75;
      this.muted = false;

      // 1) 첫 화면 및 대기곡 (music/intro.ogg)
      this.introAudio = new Audio('music/intro.ogg');
      this.introAudio.preload = 'auto';
      this.introAudio.loop = true;
      this.introLevel = 1.0; // 덕킹/페이드 배율 (0..1)
      this.introFadeRaf = 0;

      // 2) 효과음 원본: 구슬 생성음(sfx/form.ogg), 공개 2초 전 고조음(sfx/swell.ogg), 결과 공개음(sfx/reveal.ogg)
      this.formTemplate = new Audio('sfx/form.ogg');
      this.formTemplate.preload = 'auto';
      this.activeFormSfx = new Set();
      this.maxConcurrentFormSfx = 3; // 10개 추첨 시 생성음이 겹쳐 날카로워지지 않도록 동시 재생 수 제한

      this.swellAudio = new Audio('sfx/swell.ogg');
      this.swellAudio.preload = 'auto';
      this.swellAudio.loop = false;
      this.swellLevel = 1.0;
      this.swellFadeRaf = 0;

      this.revealAudio = new Audio('sfx/reveal.ogg');
      this.revealAudio.preload = 'auto';
      this.revealAudio.loop = false;
      this.revealUnitGain = 0.74; // 공개음의 첫 타격은 또렷하게 들리되 첫 선율을 덮지 않는 균형 게인

      // 3) 원소별 결과곡 캐시 (music/{key}.ogg) — 추첨 시작 시 미리 준비하여 무음 구간 방지
      this.elementAudios = new Map();
      ORACLE_ELEMENTS.forEach((el) => {
        const a = new Audio(el.audioSrc);
        a.preload = 'auto';
        a.loop = true;
        try {
          a.load();
        } catch (_e) {}
        this.elementAudios.set(el.key, a);
      });

      this.currentBgmKey = 'intro'; // 'intro' | element.key
      this.activeElementAudio = null;
      this.elementLevel = 0;
      this.elementFadeRaf = 0;

      // 결과곡이 짧게 페이드아웃되는 동안 관리하는 핸들
      this.fadingOutElementAudio = null;
      this.fadingOutElementLevel = 0;
      this.fadingOutElementRaf = 0;

      // 진단 및 검증용 기록
      this.lastPlayedFormSrc = '';
      this.lastPlayedSwellSrc = '';
      this.lastPlayedRevealSrc = '';
      this.lastPlayedElementBgmSrc = '';
      this.formPlayHistory = [];
      this.swellTriggerCount = 0;
      this.revealTriggerCount = 0;
      this.introPlayStartCount = 0;

      this.introAudio.addEventListener('play', () => {
        this.introPlayStartCount++;
      });

      this.syncAllVolumes();
    }

    baseIntroBgmVolume() {
      return this.muted ? 0 : clamp(this.volume * 0.36, 0, 1);
    }

    baseElementBgmVolume() {
      return this.muted ? 0 : clamp(this.volume * 0.46, 0, 1);
    }

    syncAllVolumes() {
      // 대기곡 (music/intro.ogg)
      if (this.introAudio) {
        this.introAudio.muted = this.muted;
        this.introAudio.volume = clamp(this.baseIntroBgmVolume() * this.introLevel, 0, 1);
      }
      // 활성 당첨 결과곡 (music/{element}.ogg)
      if (this.activeElementAudio) {
        this.activeElementAudio.muted = this.muted;
        this.activeElementAudio.volume = clamp(this.baseElementBgmVolume() * this.elementLevel, 0, 1);
      }
      // 페이드아웃 중인 이전 결과곡
      if (this.fadingOutElementAudio && this.fadingOutElementAudio !== this.activeElementAudio) {
        this.fadingOutElementAudio.muted = this.muted;
        this.fadingOutElementAudio.volume = clamp(this.baseElementBgmVolume() * this.fadingOutElementLevel, 0, 1);
      }
      // 고조음 (sfx/swell.ogg)
      if (this.swellAudio) {
        this.swellAudio.muted = this.muted;
        this.swellAudio.volume = this.muted ? 0 : clamp(this.volume * 0.56 * this.swellLevel, 0, 1);
      }
      // 결과 공개음 (sfx/reveal.ogg)
      if (this.revealAudio) {
        this.revealAudio.muted = this.muted;
        this.revealAudio.volume = this.muted ? 0 : clamp(this.volume * this.revealUnitGain, 0, 1);
      }
      // 재생 중인 구슬 생성음들 (sfx/form.ogg)
      this.activeFormSfx.forEach((rec) => {
        rec.audio.muted = this.muted;
        rec.audio.volume = this.muted ? 0 : clamp(this.volume * rec.unitGain, 0, 1);
      });
    }

    setVolume(val) {
      this.volume = clamp(val, 0, 1);
      this.syncAllVolumes();
    }

    toggleMute() {
      this.muted = !this.muted;
      this.syncAllVolumes();
      return this.muted;
    }

    // 당첨 원소 결과곡을 추첨 시작 시 미리 준비해 두어 공개 시점(popTime)에 지연이나 무음이 생기지 않게 보장
    prepareElementBgm(elementKey) {
      const audio = this.elementAudios.get(elementKey);
      if (!audio) return Promise.resolve();
      if (audio.readyState >= 2) return Promise.resolve();
      return new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        const timer = setTimeout(finish, 1200);
        audio.addEventListener('canplay', () => {
          clearTimeout(timer);
          finish();
        }, { once: true });
        audio.addEventListener('error', () => {
          clearTimeout(timer);
          finish();
        }, { once: true });
        try {
          audio.load();
        } catch (_e) {
          clearTimeout(timer);
          finish();
        }
      });
    }

    // 첫 화면 준비 즉시 또는 첫 입력칸 클릭·키 입력 시 music/intro.ogg를 낮은 음량으로 자연스럽게 시작하고 반복
    // 이미 재생 중이면 처음부터 다시 재생하지 않고 그대로 이어서 재생
    ensureIntroBgmPlaying() {
      if (this.currentBgmKey !== 'intro') return;
      if (!this.introAudio) return;

      this.syncAllVolumes();
      if (!this.introAudio.paused) {
        return;
      }

      const playPromise = this.introAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // 브라우저 자동재생 차단 시 첫 입력칸 클릭/터치/키 입력에서 즉시 시작됨
        });
      }
    }

    // '돌리기'를 눌렀을 때:
    // - 이미 대기곡(music/intro.ogg)이 재생 중이면 currentTime을 0으로 되돌리지 않고 수정구가 확대되는 동안 그대로 이어서 재생
    // - 결과 화면에서 '한 번 더'를 눌러 재추첨을 시작한 경우에만 이전 결과곡을 짧게 페이드아웃하고 대기곡으로 복귀
    continueOrRestoreIntroForDraw() {
      this.cancelSwellAndRevealTimers();

      if (this.currentBgmKey === 'intro' && !this.activeElementAudio) {
        if (this.introFadeRaf) {
          cancelAnimationFrame(this.introFadeRaf);
          this.introFadeRaf = 0;
        }
        // 대기곡의 현재 재생 위치를 유지한 채 볼륨 배율만 1.0으로 자연스럽게 복원
        const startLvl = this.introLevel;
        if (Math.abs(1.0 - startLvl) > 0.02 && !this.introAudio.paused) {
          const t0 = performance.now();
          const restoreTick = (now) => {
            const t = clamp((now - t0) / 240, 0, 1);
            this.introLevel = lerp(startLvl, 1.0, t);
            this.syncAllVolumes();
            if (t < 1 && this.currentBgmKey === 'intro') {
              this.introFadeRaf = requestAnimationFrame(restoreTick);
            } else {
              this.introFadeRaf = 0;
            }
          };
          this.introFadeRaf = requestAnimationFrame(restoreTick);
        } else {
          this.introLevel = 1.0;
          this.syncAllVolumes();
        }
        this.ensureIntroBgmPlaying();
        return;
      }

      // 이전 판 결과곡이 재생 중이었다면 짧게 페이드아웃하고 대기곡으로 복귀
      this.switchToIntroBgm(280);
    }

    // 결과 화면에서 입력 화면으로 돌아가거나 재추첨할 때: 결과곡을 짧게 페이드아웃하고 대기곡(music/intro.ogg)으로 복귀
    switchToIntroBgm(fadeMs = 320) {
      this.currentBgmKey = 'intro';
      this.fadeOutActiveElementBgm(Math.min(260, fadeMs));

      if (this.introFadeRaf) {
        cancelAnimationFrame(this.introFadeRaf);
        this.introFadeRaf = 0;
      }

      if (!this.introAudio) return;
      const wasPaused = this.introAudio.paused;
      const startLevel = wasPaused ? 0.18 : this.introLevel;
      this.introLevel = startLevel;
      this.syncAllVolumes();

      if (wasPaused) {
        const p = this.introAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }

      const startTime = performance.now();
      const tick = (now) => {
        if (this.currentBgmKey !== 'intro') {
          this.introFadeRaf = 0;
          return;
        }
        const t = clamp((now - startTime) / Math.max(80, fadeMs), 0, 1);
        this.introLevel = lerp(startLevel, 1.0, easeOutCubic(t));
        this.syncAllVolumes();
        if (t < 1) {
          this.introFadeRaf = requestAnimationFrame(tick);
        } else {
          this.introFadeRaf = 0;
          this.enforceSingleBgmInvariant();
        }
      };
      this.introFadeRaf = requestAnimationFrame(tick);
    }

    // 활성 결과곡을 짧게 페이드아웃한 뒤 완전히 정지 (빠른 재추첨 시에도 두 곡이 동시에 남지 않게 보장)
    fadeOutActiveElementBgm(fadeMs = 240) {
      if (this.elementFadeRaf) {
        cancelAnimationFrame(this.elementFadeRaf);
        this.elementFadeRaf = 0;
      }
      if (this.fadingOutElementRaf) {
        cancelAnimationFrame(this.fadingOutElementRaf);
        this.fadingOutElementRaf = 0;
      }
      if (this.fadingOutElementAudio && this.fadingOutElementAudio !== this.activeElementAudio) {
        try {
          this.fadingOutElementAudio.pause();
          this.fadingOutElementAudio.currentTime = 0;
        } catch (_e) {}
        this.fadingOutElementAudio = null;
      }

      const target = this.activeElementAudio;
      this.activeElementAudio = null;
      const startLvl = this.elementLevel;
      this.elementLevel = 0;

      if (!target || target.paused || fadeMs <= 0) {
        this.stopAllElementAudios();
        return;
      }

      this.fadingOutElementAudio = target;
      this.fadingOutElementLevel = startLvl;
      const t0 = performance.now();

      const tick = (now) => {
        if (this.fadingOutElementAudio !== target) {
          this.fadingOutElementRaf = 0;
          return;
        }
        const t = clamp((now - t0) / Math.max(60, fadeMs), 0, 1);
        this.fadingOutElementLevel = lerp(startLvl, 0, t);
        this.syncAllVolumes();
        if (t < 1) {
          this.fadingOutElementRaf = requestAnimationFrame(tick);
        } else {
          this.fadingOutElementRaf = 0;
          try {
            target.pause();
            target.currentTime = 0;
          } catch (_e) {}
          this.fadingOutElementAudio = null;
          this.fadingOutElementLevel = 0;
          this.enforceSingleBgmInvariant();
        }
      };
      this.fadingOutElementRaf = requestAnimationFrame(tick);
    }

    stopAllElementAudios() {
      if (this.elementFadeRaf) {
        cancelAnimationFrame(this.elementFadeRaf);
        this.elementFadeRaf = 0;
      }
      if (this.fadingOutElementRaf) {
        cancelAnimationFrame(this.fadingOutElementRaf);
        this.fadingOutElementRaf = 0;
      }
      this.activeElementAudio = null;
      this.fadingOutElementAudio = null;
      this.elementLevel = 0;
      this.fadingOutElementLevel = 0;
      this.elementAudios.forEach((audio) => {
        if (!audio.paused) {
          try {
            audio.pause();
          } catch (_e) {}
        }
        try {
          audio.currentTime = 0;
        } catch (_e) {}
      });
    }

    // 탭 전환 후 복귀하거나 빠른 연속 조작 시에도 절대 두 BGM이 동시에 재생되지 않도록 강제
    enforceSingleBgmInvariant() {
      if (this.currentBgmKey === 'intro') {
        this.elementAudios.forEach((audio) => {
          if (audio !== this.fadingOutElementAudio && !audio.paused) {
            try {
              audio.pause();
            } catch (_e) {}
          }
        });
      } else {
        const expected = this.elementAudios.get(this.currentBgmKey);
        this.elementAudios.forEach((audio) => {
          if (audio !== expected && !audio.paused) {
            try {
              audio.pause();
            } catch (_e) {}
          }
        });
        if (this.introAudio && !this.introAudio.paused && this.introFadeRaf === 0) {
          try {
            this.introAudio.pause();
          } catch (_e) {}
        }
      }
    }

    // 구슬 문양이 실제로 나타나는 프레임에 sfx/form.ogg 재생:
    // - 첫 구슬(index === 0)은 또렷하게(0.58), 이후 구슬(index >= 1)은 조금 작게(0.18~0.34)
    // - 10개 추첨에서 생성음이 겹쳐 날카로워지지 않도록 동시 재생 수(최대 3개) 제한
    playOrbCondense(index, totalCount) {
      const isFirstOrb = index === 0;
      const unitGain = isFirstOrb
        ? 0.58
        : clamp(0.35 / Math.sqrt(Math.max(1, (totalCount - 1) * 0.42)), 0.18, 0.34);

      while (this.activeFormSfx.size >= this.maxConcurrentFormSfx) {
        const oldest = this.activeFormSfx.values().next().value;
        if (!oldest) break;
        try {
          oldest.audio.pause();
        } catch (_e) {}
        this.activeFormSfx.delete(oldest);
      }

      const formAudio = this.formTemplate.cloneNode();
      formAudio.preload = 'auto';
      formAudio.muted = this.muted;
      formAudio.volume = this.muted ? 0 : clamp(this.volume * unitGain, 0, 1);

      const record = { audio: formAudio, unitGain, index };
      this.activeFormSfx.add(record);
      this.lastPlayedFormSrc = 'sfx/form.ogg';
      this.formPlayHistory.push({
        index,
        totalCount,
        unitGain: Number(unitGain.toFixed(3)),
        concurrentCount: this.activeFormSfx.size
      });

      const cleanup = () => {
        this.activeFormSfx.delete(record);
      };
      formAudio.addEventListener('ended', cleanup, { once: true });
      formAudio.addEventListener('error', cleanup, { once: true });

      const p = formAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(cleanup);
      }
    }

    // 공개 약 2초 전(popTime - 2.0s):
    // sfx/swell.ogg를 한 번 시작하고 대기곡(music/intro.ogg) 음량을 2초에 걸쳐 서서히 낮춤
    playSwellAndDuckIntro(durationMs = 2000) {
      if (this.swellFadeRaf) {
        cancelAnimationFrame(this.swellFadeRaf);
        this.swellFadeRaf = 0;
      }
      if (this.swellAudio) {
        try {
          this.swellAudio.pause();
          this.swellAudio.currentTime = 0;
        } catch (_e) {}
        this.swellLevel = 1.0;
        this.swellAudio.muted = this.muted;
        this.swellAudio.volume = this.muted ? 0 : clamp(this.volume * 0.56, 0, 1);
        this.lastPlayedSwellSrc = 'sfx/swell.ogg';
        this.swellTriggerCount++;
        const sp = this.swellAudio.play();
        if (sp && typeof sp.catch === 'function') {
          sp.catch(() => {});
        }
      }

      // 대기곡(music/intro.ogg) 음량을 2초 동안 1.0 -> 0.14로 서서히 낮춤
      if (!this.introAudio || this.introAudio.paused) return;
      if (this.introFadeRaf) {
        cancelAnimationFrame(this.introFadeRaf);
        this.introFadeRaf = 0;
      }
      const startLevel = this.introLevel;
      const targetLevel = 0.14;
      const startTime = performance.now();
      const tick = (now) => {
        if (this.currentBgmKey !== 'intro') {
          this.introFadeRaf = 0;
          return;
        }
        const t = clamp((now - startTime) / Math.max(100, durationMs), 0, 1);
        this.introLevel = lerp(startLevel, targetLevel, easeInOutCubic(t));
        this.syncAllVolumes();
        if (t < 1) {
          this.introFadeRaf = requestAnimationFrame(tick);
        } else {
          this.introFadeRaf = 0;
        }
      };
      this.introFadeRaf = requestAnimationFrame(tick);
    }

    // 구슬의 빛이 정점에 도달하고 당첨색 안개가 처음 퍼지는 공개 시점(popTime):
    // 1) sfx/reveal.ogg를 한 번 또렷하게 재생하고 대기곡(music/intro.ogg)을 마무리
    // 2) 당첨 결과곡(music/{elementKey}.ogg)을 같은 공개 시점에 낮은 음량(0.12)으로 시작해 약 0.8초(800ms) 동안 1.0으로 올림
    playRevealAndStartElementBgm(elementKey) {
      this.currentBgmKey = elementKey;

      // 1) 고조음(sfx/swell.ogg)이 남아 있으면 150ms 동안 부드럽게 정리하여 reveal.ogg 첫 타격이 선명하게 들리게 함
      if (this.swellFadeRaf) {
        cancelAnimationFrame(this.swellFadeRaf);
        this.swellFadeRaf = 0;
      }
      if (this.swellAudio && !this.swellAudio.paused) {
        const startSwell = this.swellLevel;
        const s0 = performance.now();
        const fadeSwell = (now) => {
          const t = clamp((now - s0) / 150, 0, 1);
          this.swellLevel = lerp(startSwell, 0, t);
          this.syncAllVolumes();
          if (t < 1) {
            this.swellFadeRaf = requestAnimationFrame(fadeSwell);
          } else {
            this.swellFadeRaf = 0;
            try {
              this.swellAudio.pause();
            } catch (_e) {}
          }
        };
        this.swellFadeRaf = requestAnimationFrame(fadeSwell);
      }

      // 2) 대기곡(music/intro.ogg) 마무리 및 정지
      if (this.introFadeRaf) {
        cancelAnimationFrame(this.introFadeRaf);
        this.introFadeRaf = 0;
      }
      if (this.introAudio && !this.introAudio.paused) {
        const startLvl = this.introLevel;
        const t0 = performance.now();
        const finishIntro = (now) => {
          if (this.currentBgmKey === 'intro') {
            this.introFadeRaf = 0;
            return;
          }
          const t = clamp((now - t0) / 220, 0, 1);
          this.introLevel = lerp(startLvl, 0, t);
          this.syncAllVolumes();
          if (t < 1) {
            this.introFadeRaf = requestAnimationFrame(finishIntro);
          } else {
            this.introFadeRaf = 0;
            try {
              this.introAudio.pause();
            } catch (_e) {}
          }
        };
        this.introFadeRaf = requestAnimationFrame(finishIntro);
      }

      // 3) sfx/reveal.ogg 1회 재생 (첫 타격 또렷하게)
      if (this.revealAudio) {
        try {
          this.revealAudio.currentTime = 0;
        } catch (_e) {}
        this.revealAudio.muted = this.muted;
        this.revealAudio.volume = this.muted ? 0 : clamp(this.volume * this.revealUnitGain, 0, 1);
        this.lastPlayedRevealSrc = 'sfx/reveal.ogg';
        this.revealTriggerCount++;
        const rp = this.revealAudio.play();
        if (rp && typeof rp.catch === 'function') {
          rp.catch(() => {});
        }
      }

      // 4) 같은 공개 시점에 당첨 결과곡(music/{elementKey}.ogg)을 낮은 음량(0.12)으로 시작해 0.8초(800ms) 동안 1.0으로 올림
      this.startElementBgm(elementKey, 800);
    }

    startElementBgm(elementKey, fadeInMs = 800) {
      // 다른 결과곡이 켜져 있다면 즉시 정지하여 절대 두 결과곡이 겹치지 않게 보장
      if (this.elementFadeRaf) {
        cancelAnimationFrame(this.elementFadeRaf);
        this.elementFadeRaf = 0;
      }
      if (this.fadingOutElementRaf) {
        cancelAnimationFrame(this.fadingOutElementRaf);
        this.fadingOutElementRaf = 0;
      }
      this.elementAudios.forEach((audio, key) => {
        if (key !== elementKey && !audio.paused) {
          try {
            audio.pause();
            audio.currentTime = 0;
          } catch (_e) {}
        }
      });
      this.fadingOutElementAudio = null;
      this.fadingOutElementLevel = 0;

      const targetAudio = this.elementAudios.get(elementKey);
      if (!targetAudio) return;

      this.currentBgmKey = elementKey;
      this.activeElementAudio = targetAudio;
      // 공개음('펑')의 첫 타격을 가리지 않고 잔향 속에서 첫 선율이 들리도록 낮은 음량(0.12)에서 시작
      const initialLevel = 0.12;
      this.elementLevel = initialLevel;
      this.lastPlayedElementBgmSrc = `music/${elementKey}.ogg`;

      try {
        targetAudio.currentTime = 0;
      } catch (_e) {}
      targetAudio.loop = true;
      this.syncAllVolumes();

      const p = targetAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }

      // 약 0.8초(800ms) 동안 부드럽게 목표 음량(1.0)까지 올려 안개가 걷혀 얼굴이 보일 때 음악이 자리 잡게 함
      const startTime = performance.now();
      const tick = (now) => {
        if (this.activeElementAudio !== targetAudio || this.currentBgmKey !== elementKey) {
          this.elementFadeRaf = 0;
          return;
        }
        const t = clamp((now - startTime) / Math.max(100, fadeInMs), 0, 1);
        this.elementLevel = lerp(initialLevel, 1.0, easeInOutCubic(t));
        this.syncAllVolumes();
        if (t < 1) {
          this.elementFadeRaf = requestAnimationFrame(tick);
        } else {
          this.elementFadeRaf = 0;
          this.enforceSingleBgmInvariant();
        }
      };
      this.elementFadeRaf = requestAnimationFrame(tick);
    }

    cancelSwellAndRevealTimers() {
      if (this.swellFadeRaf) {
        cancelAnimationFrame(this.swellFadeRaf);
        this.swellFadeRaf = 0;
      }
      if (this.swellAudio && !this.swellAudio.paused) {
        try {
          this.swellAudio.pause();
          this.swellAudio.currentTime = 0;
        } catch (_e) {}
      }
      if (this.revealAudio && !this.revealAudio.paused) {
        try {
          this.revealAudio.pause();
          this.revealAudio.currentTime = 0;
        } catch (_e) {}
      }
    }

    stopAllSfx() {
      this.activeFormSfx.forEach((record) => {
        try {
          record.audio.pause();
        } catch (_e) {}
      });
      this.activeFormSfx.clear();
      this.cancelSwellAndRevealTimers();
    }


  }

  const sound = new SoundEngine();

  // 브라우저 자동재생이 막히면 첫 클릭·터치·키 입력(입력칸 클릭 포함)에서 즉시 music/intro.ogg 시작
  function onFirstUserGesture() {
    if (currentMode === 'input' || (currentMode === 'drawing' && activeSession && !activeSession.popTriggered)) {
      sound.ensureIntroBgmPlaying();
    } else if (currentMode === 'result' && activeSession) {
      if (sound.activeElementAudio && sound.activeElementAudio.paused) {
        sound.activeElementAudio.play().catch(() => {});
      }
    }
  }

  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((evtName) => {
    window.addEventListener(evtName, onFirstUserGesture, { capture: true, passive: true });
  });

  // 탭을 옮겼다 돌아왔을 때도 두 곡이 동시에 남지 않도록 단일 BGM 불변식 유지
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      sound.enforceSingleBgmInvariant();
    }
  });
  window.addEventListener('focus', () => {
    sound.enforceSingleBgmInvariant();
  });

  // --- DOM 참조 ---
  const viewportEl = document.getElementById('game-viewport');
  const worldLayer = document.getElementById('world-layer');
  const groundWideBackdrop = document.getElementById('ground-wide-backdrop');
  const groundBackdropImage = document.getElementById('ground-backdrop-image');
  const groundContainer = document.getElementById('ground-container');
  const orbSceneImage = document.getElementById('orb-scene-image');
  const orbIdleGlow = document.getElementById('orb-idle-glow');
  const orbRimGlow = document.getElementById('orb-rim-glow');

  const orbAnchor = document.getElementById('orb-anchor');
  const inputPanel = document.getElementById('orb-input-panel');
  const itemListScroll = document.getElementById('item-list-scroll');
  const validationMsg = document.getElementById('validation-msg');
  const addItemBtn = document.getElementById('add-item-btn');
  const itemCountBadge = document.getElementById('item-count-badge');
  const drawBtn = document.getElementById('draw-btn');

  const resultScene = document.getElementById('result-scene');
  const resultArtBackdrop = document.getElementById('result-art-backdrop');
  const resultArtImage = document.getElementById('result-art-image');
  const resultSpeechBubble = document.getElementById('result-speech-bubble');
  const resultDialogueText = document.getElementById('result-dialogue-text');
  const resultOverlayArea = document.getElementById('result-overlay-area');
  const winnerNameEl = document.getElementById('winner-name');
  const retryBtn = document.getElementById('retry-btn');
  const editBtn = document.getElementById('edit-btn');

  const muteBtn = document.getElementById('mute-btn');
  const muteIcon = document.getElementById('mute-icon');
  const volumeSlider = document.getElementById('volume-slider');

  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d', { alpha: true });

  // --- 장면 기하 및 카메라 확대 상태 (scene/intro.webp: cx=50%, cy=63%, r=22%H) ---
  const sceneGeo = {
    vw: 1280,
    vh: 720,
    dpr: 1,
    imgLeft: 0,
    imgTop: 0,
    renderW: 1280,
    renderH: 720,
    baseOrbCenterX: 640,
    baseOrbCenterY: 453.6,
    baseOrbRadius: 158.4,
    zoomProgress: 0,
    zoomScale: 1,
    zoomTx: 0,
    zoomTy: 0,
    targetZoomScale: 1.56,
    currentOrbScreenX: 640,
    currentOrbScreenY: 453.6,
    currentOrbScreenR: 158.4
  };

  function applyZoomTransform(zoomProgress) {
    const zp = clamp(zoomProgress, 0, 1);
    sceneGeo.zoomProgress = zp;

    // 추첨 중에는 수정구 중심 좌표(baseOrbCenterX, baseOrbCenterY)를 기준으로 장면 전체를 한 덩어리로 부드럽게 확대
    const scale = lerp(1.0, sceneGeo.targetZoomScale, zp);
    const targetScreenX = sceneGeo.vw * 0.50;
    const targetScreenY = sceneGeo.vh * 0.54;
    const tx = (targetScreenX - sceneGeo.baseOrbCenterX) * zp;
    const ty = (targetScreenY - sceneGeo.baseOrbCenterY) * zp;

    sceneGeo.zoomScale = scale;
    sceneGeo.zoomTx = tx;
    sceneGeo.zoomTy = ty;

    worldLayer.style.transformOrigin = `${sceneGeo.baseOrbCenterX}px ${sceneGeo.baseOrbCenterY}px`;
    if (zp <= 0.0001) {
      worldLayer.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
    } else {
      worldLayer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px) scale(${scale.toFixed(4)})`;
    }

    sceneGeo.currentOrbScreenX = sceneGeo.baseOrbCenterX + tx;
    sceneGeo.currentOrbScreenY = sceneGeo.baseOrbCenterY + ty;
    sceneGeo.currentOrbScreenR = sceneGeo.baseOrbRadius * scale;
  }

  function updateSceneGeometry() {
    const rect = viewportEl.getBoundingClientRect();
    const vw = Math.max(320, Math.round(rect.width || window.innerWidth));
    const vh = Math.max(320, Math.round(rect.height || window.innerHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    sceneGeo.vw = vw;
    sceneGeo.vh = vh;
    sceneGeo.dpr = dpr;

    // 1) 캐릭터 머리 위에 약간의 여유(~4.8%)가 생기도록 배치하면서 수정구 하단 여유 확보
    const topHeadMargin = vh * 0.048;
    const bottomOrbMargin = vh * 0.052;
    const spanRatio = ORB_BOTTOM_Y_RATIO - CROWN_Y_RATIO; // 0.85 - 0.034 = 0.816
    let renderH = Math.round((vh - topHeadMargin - bottomOrbMargin) / spanRatio);
    renderH = Math.max(vh, renderH);

    // 좁은 세로 화면에서 수정구와 점술가의 양손이 좌우로 잘리지 않도록 보호
    const maxOrbDiamForWidth = vw * 0.90;
    const maxRenderHForNarrow = Math.round(maxOrbDiamForWidth / ORB_DIAM_H_RATIO);
    if (vw < vh && renderH > maxRenderHForNarrow) {
      renderH = Math.max(vh, maxRenderHForNarrow);
    }

    const renderW = Math.round(renderH * INTRO_ASPECT);

    // 머리 위 여유를 보장하면서 상하 빈틈이 없도록 정렬
    let imgTop = Math.round(topHeadMargin - renderH * CROWN_Y_RATIO);
    imgTop = clamp(imgTop, vh - renderH, 0);

    // 가로 위치: 새 그림(scene/intro.webp)에서 얼굴과 수정구는 이미 가로 중앙(50%)에 있으므로
    // 이전 이미지용 좌측 오프셋을 제거하고 항상 가로 중앙 정렬
    const imgLeft = Math.round((vw - renderW) * 0.5);
    if (renderW >= vw) {
      groundWideBackdrop.style.opacity = '0';
      groundContainer.classList.remove('wide-feathered');
    } else {
      groundWideBackdrop.style.opacity = '1';
      groundContainer.classList.add('wide-feathered');
      const coverW = vw;
      const coverH = Math.max(vh, Math.round(vw / INTRO_ASPECT));
      groundBackdropImage.style.width = `${coverW}px`;
      groundBackdropImage.style.height = `${coverH}px`;
      groundBackdropImage.style.left = '0px';
      groundBackdropImage.style.top = `${Math.round((vh - coverH) * 0.5)}px`;
    }

    orbSceneImage.style.width = `${renderW}px`;
    orbSceneImage.style.height = `${renderH}px`;
    orbSceneImage.style.left = `${imgLeft}px`;
    orbSceneImage.style.top = `${imgTop}px`;

    // 입력 UI, 구슬 궤적, 유리 마스크, 카메라 줌이 공유하는 수정구 중심(cx=50%, cy=63%)과 반지름(r=22%H)
    const baseOrbCenterX = imgLeft + renderW * ORB_CX_RATIO;
    const baseOrbCenterY = imgTop + renderH * ORB_CY_RATIO;
    const baseOrbRadius = renderH * ORB_R_H_RATIO;
    const orbDiameter = baseOrbRadius * 2;

    sceneGeo.imgLeft = imgLeft;
    sceneGeo.imgTop = imgTop;
    sceneGeo.renderW = renderW;
    sceneGeo.renderH = renderH;
    sceneGeo.baseOrbCenterX = baseOrbCenterX;
    sceneGeo.baseOrbCenterY = baseOrbCenterY;
    sceneGeo.baseOrbRadius = baseOrbRadius;

    // 추첨 확대 시 수정구가 화면의 약 74~80% 크기로 차오르도록 목표 배율 설정
    const idealZoomDiam = Math.min(vw * 0.84, vh * 0.76);
    sceneGeo.targetZoomScale = clamp(idealZoomDiam / Math.max(120, orbDiameter), 1.38, 1.74);

    // #orb-anchor, #orb-idle-glow, #orb-rim-glow 위치 동기화 (리사이즈 시에도 어긋나지 않음)
    document.documentElement.style.setProperty('--orb-size', `${orbDiameter.toFixed(1)}px`);
    orbAnchor.style.left = `${baseOrbCenterX.toFixed(1)}px`;
    orbAnchor.style.top = `${baseOrbCenterY.toFixed(1)}px`;
    orbAnchor.style.width = `${orbDiameter.toFixed(1)}px`;
    orbAnchor.style.height = `${orbDiameter.toFixed(1)}px`;

    const idleGlowSize = orbDiameter * 0.96;
    orbIdleGlow.style.left = `${(baseOrbCenterX - idleGlowSize * 0.5).toFixed(1)}px`;
    orbIdleGlow.style.top = `${(baseOrbCenterY - idleGlowSize * 0.5).toFixed(1)}px`;
    orbIdleGlow.style.width = `${idleGlowSize.toFixed(1)}px`;
    orbIdleGlow.style.height = `${idleGlowSize.toFixed(1)}px`;

    const rimGlowSize = orbDiameter * 1.16;
    orbRimGlow.style.left = `${(baseOrbCenterX - rimGlowSize * 0.5).toFixed(1)}px`;
    orbRimGlow.style.top = `${(baseOrbCenterY - rimGlowSize * 0.5).toFixed(1)}px`;
    orbRimGlow.style.width = `${rimGlowSize.toFixed(1)}px`;
    orbRimGlow.style.height = `${rimGlowSize.toFixed(1)}px`;

    // 효과 캔버스(#fx-canvas) 고해상도 버퍼 동기화
    const fxBufW = Math.round(vw * dpr);
    const fxBufH = Math.round(vh * dpr);
    if (fxCanvas.width !== fxBufW || fxCanvas.height !== fxBufH) {
      fxCanvas.width = fxBufW;
      fxCanvas.height = fxBufH;
    }

    applyZoomTransform(sceneGeo.zoomProgress);
  }

  // 대기 중 수정구 내부의 은은한 빛 강도 호흡 업데이트 (손·소매·머리카락·배경은 정지 그림으로 유지)
  function updateIdleOrbBreathing(nowMs) {
    if (currentMode === 'input' && !isDrawing) {
      const tSec = nowMs * 0.001;
      const breath = 0.5 + 0.5 * Math.sin(tSec * 1.6);
      orbIdleGlow.style.opacity = (0.28 + breath * 0.34).toFixed(3);
      orbRimGlow.style.opacity = (0.10 + breath * 0.18).toFixed(3);
    }
  }

  // --- 항목 입력 관리 (초기 빈 입력칸 2개, + 항목 추가 시에도 빈 칸, 유효 항목 2~10개일 때만 돌리기 활성화) ---
  let nextRowUid = 1;

  function countValidNonEmptyInputs() {
    const inputs = itemListScroll.querySelectorAll('.item-input');
    let validCount = 0;
    inputs.forEach((inp) => {
      if (inp.value.trim().length > 0) {
        validCount++;
      }
    });
    return validCount;
  }

  function updateDrawButtonState() {
    if (isDrawing || drawRequestLock) {
      drawBtn.disabled = true;
      drawBtn.classList.add('disabled');
      return;
    }
    const validCount = countValidNonEmptyInputs();
    const canDraw = validCount >= MIN_ITEMS && validCount <= MAX_ITEMS;
    drawBtn.disabled = !canDraw;
    drawBtn.classList.toggle('disabled', !canDraw);
  }

  function createItemRow(initialValue = '') {
    const rowId = `input-row-${nextRowUid++}`;
    const row = document.createElement('div');
    row.className = 'item-row';
    row.setAttribute('role', 'listitem');
    row.dataset.rowId = rowId;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'item-input';
    input.maxLength = 80;
    input.value = initialValue;
    input.autocomplete = 'off';
    input.spellcheck = false;

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'delete-row-btn';
    delBtn.innerHTML = '&times;';
    delBtn.title = '항목 삭제';
    delBtn.setAttribute('aria-label', '항목 삭제');

    input.addEventListener('focus', () => {
      sound.ensureIntroBgmPlaying();
    });

    input.addEventListener('input', () => {
      hideValidation();
      updateDrawButtonState();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (countValidNonEmptyInputs() >= MIN_ITEMS) {
          startDrawSequence();
        } else {
          showValidation('내용이 있는 항목을 최소 2개 이상 입력해 주세요.');
        }
      }
    });

    delBtn.addEventListener('click', () => {
      const rows = itemListScroll.querySelectorAll('.item-row');
      if (rows.length <= MIN_ITEMS) {
        showValidation('최소 2개의 입력칸이 필요합니다.');
        return;
      }
      row.remove();
      syncItemRowUI();
      hideValidation();
    });

    row.appendChild(input);
    row.appendChild(delBtn);
    return row;
  }

  function syncItemRowUI() {
    const rows = Array.from(itemListScroll.querySelectorAll('.item-row'));
    const count = rows.length;
    rows.forEach((row, idx) => {
      const input = row.querySelector('.item-input');
      const delBtn = row.querySelector('.delete-row-btn');
      if (input) {
        input.placeholder = '';
        input.setAttribute('aria-label', `추첨 항목 ${idx + 1}`);
      }
      if (delBtn) {
        delBtn.disabled = count <= MIN_ITEMS;
        delBtn.style.opacity = count <= MIN_ITEMS ? '0.28' : '';
        delBtn.style.pointerEvents = count <= MIN_ITEMS ? 'none' : 'auto';
      }
    });

    itemCountBadge.textContent = `${count}/${MAX_ITEMS}`;
    addItemBtn.disabled = count >= MAX_ITEMS;
    addItemBtn.classList.toggle('disabled', count >= MAX_ITEMS);
    addItemBtn.setAttribute('aria-label', `항목 추가 (현재 ${count}개, 최대 ${MAX_ITEMS}개)`);
    updateDrawButtonState();
  }

  // 첫 진입 시 빈 입력칸 2개만 생성 (예시 이름·음식·테스트 문구 자동 입력 금지)
  function initDefaultItems() {
    itemListScroll.innerHTML = '';
    for (let i = 0; i < DEFAULT_ITEM_COUNT; i++) {
      itemListScroll.appendChild(createItemRow(''));
    }
    syncItemRowUI();
  }

  function showValidation(msg) {
    validationMsg.textContent = msg;
    validationMsg.classList.add('visible');
  }

  function hideValidation() {
    validationMsg.textContent = '';
    validationMsg.classList.remove('visible');
  }

  addItemBtn.addEventListener('click', () => {
    if (isDrawing) return;
    const rows = itemListScroll.querySelectorAll('.item-row');
    if (rows.length >= MAX_ITEMS) {
      showValidation(`최대 ${MAX_ITEMS}개까지만 추가할 수 있습니다.`);
      return;
    }
    const newRow = createItemRow('');
    itemListScroll.appendChild(newRow);
    syncItemRowUI();
    hideValidation();
    requestAnimationFrame(() => {
      itemListScroll.scrollTop = itemListScroll.scrollHeight;
      const inp = newRow.querySelector('.item-input');
      if (inp) inp.focus();
    });
  });

  // --- 추첨 데이터 확정 및 상태 관리 ---
  let currentMode = 'input'; // 'input' | 'drawing' | 'result'
  let isDrawing = false;
  let drawRequestLock = false;
  let activeDrawId = 0;
  let activeSession = null;
  let orbs = [];
  let innerSparkles = [];
  // 버튼을 누른 순간 유효 입력을 ID와 함께 복사해 한 판의 데이터를 확정 (빈 줄 제외)
  function snapshotValidEntriesFromDOM(drawId) {
    const rows = Array.from(itemListScroll.querySelectorAll('.item-row'));
    const valid = [];
    rows.forEach((row, domIdx) => {
      const inp = row.querySelector('.item-input');
      const rawText = inp ? inp.value.trim() : '';
      if (rawText.length > 0) {
        valid.push({
          id: `entry-${drawId}-${valid.length + 1}`,
          rowId: row.dataset.rowId || `row-${domIdx + 1}`,
          domIndex: domIdx,
          text: rawText
        });
      }
    });
    return valid;
  }

  // 한 판의 추첨 세션 생성:
  // 1) 10개 원소 전체를 균등 셔플한 뒤 유효 입력 수만큼 중복 없이 꺼내 순서대로 짝지음
  // 2) 당첨 입력과 원소 ID를 한 번만 확정하여 구슬 문양, 안개 색, 결과 음악, 결과 일러스트, 대사, 당첨 문구가 모두 같은 값을 참조
  function createDrawSession(validEntries, drawId) {
    const count = validEntries.length;
    let shuffledElements = shuffleArrayUniform(ORACLE_ELEMENTS).slice(0, count);
    let winnerIndex = randomInt(0, count);

    const pairedEntries = validEntries.map((entry, idx) => ({
      entryId: entry.id,
      rowId: entry.rowId,
      text: entry.text,
      orderIndex: idx,
      element: shuffledElements[idx]
    }));

    const winnerPair = pairedEntries[winnerIndex];

    // 연출 타임라인:
    // - 0 ~ 1.4s: 수정구 중심으로 장면 전체를 부드럽게 확대
    // - 0.36s부터 0.20s 간격으로 수정구 안에서 문양 구슬(orbs/*.webp)이 하나씩 맺힘
    // - 마지막 구슬 생성 후 약 2.0s 동안 각 구슬이 서서히 커지며 수정구 내부를 입체 궤도로 회전
    // - 수정구 밝기가 최고조에 달하는 순간(popTime) audio/reveal.ogg 재생 + 당첨 원소색 안개(fx/mist.webp) 확산 + 원소 음악 페이드인
    // - 안개가 가장 짙을 때(fogPeakTime) 결과 일러스트(assets/*.webp)로 교체 후 약 1.2s 동안 안개가 좌우로 갈라지며 결과 공개
    const zoomDuration = 1.40;
    const firstBirthStart = 0.36;
    const birthInterval = 0.20;
    const birthCondenseDuration = 0.28;
    const lastBirthEndTime = firstBirthStart + (count - 1) * birthInterval + birthCondenseDuration;

    const orbitGrowStartTime = Math.max(zoomDuration, lastBirthEndTime);
    const orbitGrowDuration = 2.00;
    const popTime = orbitGrowStartTime + orbitGrowDuration;

    const fogCoverDuration = 0.54;
    const fogPeakTime = popTime + fogCoverDuration;
    const fogClearDuration = 1.20;
    const totalDuration = fogPeakTime + fogClearDuration;

    return {
      drawId,
      itemCount: count,
      pairedEntries,
      winnerIndex,
      winnerEntryId: winnerPair.entryId,
      winnerPair,
      winnerElement: winnerPair.element,
      winnerText: winnerPair.text,
      winnerQuote: winnerPair.element.quote,
      winnerImageSrc: winnerPair.element.artSrc,
      winnerOrbSrc: winnerPair.element.orbSrc,
      winnerAudioSrc: winnerPair.element.audioSrc,
      winnerColorName: winnerPair.element.colorName,
      timeline: {
        zoomDuration,
        firstBirthStart,
        birthInterval,
        birthCondenseDuration,
        lastBirthEndTime,
        orbitGrowStartTime,
        orbitGrowDuration,
        popTime,
        fogCoverDuration,
        fogPeakTime,
        fogClearDuration,
        totalDuration
      },
      startTimeMs: 0,
      elapsedSec: 0,
      swellTriggered: false,
      popTriggered: false,
      sceneSwappedAtPeakFog: false,
      fogCurrentAlpha: 0
    };
  }

  // 수정구 내부 3D 궤도 문양 구슬 및 입자 초기화
  function initOrbsAndParticlesForSession(session) {
    const count = session.itemCount;
    const tl = session.timeline;

    orbs = session.pairedEntries.map((pair, idx) => {
      const birthStart = tl.firstBirthStart + idx * tl.birthInterval;
      const birthEnd = birthStart + tl.birthCondenseDuration;
      const baseAngle = (idx / count) * Math.PI * 2 - Math.PI * 0.5;
      const tiltPitch = ((idx % 3) - 1) * 0.22;
      // 구슬들이 수정구 안쪽에서 여유 있게 돌고 절대 유리 밖으로 나가지 않도록 궤도 반경 설정
      const radiusFactor = count <= 3 ? 0.42 : (count <= 6 ? 0.48 : 0.52);

      return {
        id: pair.entryId,
        orderIndex: idx,
        text: pair.text,
        element: pair.element,
        isWinner: pair.entryId === session.winnerEntryId,
        birthStart,
        birthEnd,
        birthSoundPlayed: false,
        birthCompletedLogged: false,
        isBorn: false,
        condenseProgress: 0,
        growthScale: 0.4,
        baseAngle,
        tiltPitch,
        radiusFactor,
        nx: 0,
        ny: 0,
        nz: 0,
        screenX: sceneGeo.currentOrbScreenX,
        screenY: sceneGeo.currentOrbScreenY,
        screenR: 12,
        depthScale: 1,
        depthBrightness: 1,
        alpha: 0,
        trail: []
      };
    });

    // 수정구 내부 부유 빛가루
    innerSparkles = Array.from({ length: 32 }, (_, i) => {
      const el = session.pairedEntries[i % count].element;
      return {
        angle: (i / 32) * Math.PI * 2,
        rNorm: 0.14 + (i % 7) * 0.10,
        yBias: ((i % 5) - 2) * 0.13,
        speed: 0.75 + (i % 4) * 0.32,
        size: 1.5 + (i % 3) * 1.0,
        rgb: el.rgb
      };
    });
  }

  // 결과 화면에 당첨 원소 일러스트(assets/*.webp), 대사 말풍선, 반대편 한글 손글씨 당첨 문구 반영
  function applyWinnerToResultDOM(session) {
    const el = session.winnerElement;
    const imgObj = resultArtCache.get(el.key);
    const resolvedSrc = (imgObj && imgObj.complete && imgObj.naturalWidth > 0 && imgObj.src)
      ? imgObj.src
      : el.artSrc;

    resultArtImage.src = resolvedSrc;
    resultArtImage.alt = `${el.colorName} 원소 캐릭터 일러스트`;
    resultArtBackdrop.src = resolvedSrc;

    resultDialogueText.textContent = el.quote;
    resultSpeechBubble.setAttribute('data-tail', el.bubbleTail);
    resultOverlayArea.setAttribute('data-side', el.resultSide);

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--winner-color', el.body);
    rootStyle.setProperty('--winner-rgb', el.rgb.join(', '));
    rootStyle.setProperty('--bubble-x', el.bubbleX);
    rootStyle.setProperty('--bubble-y', el.bubbleY);
    rootStyle.setProperty('--result-x', el.resultX);
    rootStyle.setProperty('--result-y', el.resultY);
    rootStyle.setProperty('--result-w', el.resultW);
    rootStyle.setProperty('--char-focus-x', el.charFocusX);
    rootStyle.setProperty('--char-focus-y', el.charFocusY);
    rootStyle.setProperty('--mobile-focus-x', el.mobileFocusX);
    rootStyle.setProperty('--mobile-focus-y', el.mobileFocusY);
    rootStyle.setProperty('--mobile-bubble-x', el.mobileBubbleX);
    rootStyle.setProperty('--mobile-bubble-y', el.mobileBubbleY);

    const text = session.winnerText;
    winnerNameEl.textContent = text;
    const len = text.length;
    if (len > 36) {
      winnerNameEl.style.fontSize = 'clamp(20px, 2.2vw, 30px)';
    } else if (len > 20) {
      winnerNameEl.style.fontSize = 'clamp(24px, 2.7vw, 38px)';
    } else if (len > 10) {
      winnerNameEl.style.fontSize = 'clamp(28px, 3.2vw, 46px)';
    } else {
      winnerNameEl.style.fontSize = '';
    }
  }

  function cleanupPreviousDrawState() {
    sound.stopAllSfx();
    orbs = [];
    innerSparkles = [];
    orbRimGlow.style.opacity = '0';
  }

  // --- 추첨 시작 ---
  async function startDrawSequence() {
    if (isDrawing || drawRequestLock) return;

    const nextDrawId = activeDrawId + 1;
    const validEntries = snapshotValidEntriesFromDOM(nextDrawId);
    if (validEntries.length < MIN_ITEMS) {
      showValidation('내용이 있는 항목을 최소 2개 이상 입력해 주세요.');
      updateDrawButtonState();
      return;
    }

    hideValidation();
    drawRequestLock = true;
    drawBtn.disabled = true;
    retryBtn.disabled = true;

    activeDrawId = nextDrawId;
    cleanupPreviousDrawState();
    sound.formPlayHistory = [];

    // 돌리기를 눌러도 대기곡(music/intro.ogg)은 처음부터 다시 재생하지 않고 이어서 들려줌
    // (재추첨 '한 번 더'로 진입한 경우에는 이전 결과곡을 짧게 페이드아웃하고 대기곡으로 복귀)
    sound.continueOrRestoreIntroForDraw();

    // 이번 판 데이터 확정 (입력·원소 매핑·당첨 원소 ID 단 한 번 확정)
    const session = createDrawSession(validEntries, nextDrawId);
    activeSession = session;

    // 인트로, 당첨 결과 일러스트, 구슬 스프라이트, 안개 텍스처, 당첨 결과곡(music/{id}.ogg)을 미리 준비해 중간 무음 방지
    const winnerArtImg = resultArtCache.get(session.winnerElement.key);
    const orbPromises = session.pairedEntries.map((p) =>
      waitForImageReady(orbSpriteCache.get(p.element.key), 2500)
    );
    await Promise.all([
      waitForImageReady(orbSceneImage, 2500),
      waitForImageReady(introImageObj, 2500),
      waitForImageReady(mistBaseImageObj, 2500),
      waitForImageReady(winnerArtImg, 3000),
      sound.prepareElementBgm(session.winnerElement.key),
      ...orbPromises
    ]);

    if (activeDrawId !== nextDrawId) {
      drawRequestLock = false;
      return;
    }

    // 첫 안개 프레임을 그리기 전에 당첨 원소 색상으로 fx/mist.webp 오프스크린 염색 및 캐시 완료
    getTintedMistCanvas(session.winnerElement);

    // 결과 DOM에 미리 당첨 일러스트·대사·당첨 문구 세팅
    applyWinnerToResultDOM(session);

    // 인트로 화면으로 전환 후 입력 패널 페이드 아웃
    resultScene.classList.add('hidden');
    worldLayer.classList.remove('hidden');
    inputPanel.classList.add('fading-out');
    applyZoomTransform(0);

    initOrbsAndParticlesForSession(session);


    isDrawing = true;
    drawRequestLock = false;
    currentMode = 'drawing';
    session.startTimeMs = performance.now();
    session.elapsedSec = 0;

  }

  // 입력 수정 화면으로 복귀 (같은 세션에서 직접 입력한 항목은 유지하고 결과곡은 짧게 페이드아웃 후 대기곡으로 복귀)
  function returnToInputScreen() {
    if (drawRequestLock) return;
    activeDrawId++;
    isDrawing = false;
    activeSession = null;
    cleanupPreviousDrawState();

    currentMode = 'input';
    resultScene.classList.add('hidden');
    worldLayer.classList.remove('hidden');
    applyZoomTransform(0);

    inputPanel.classList.remove('hidden', 'fading-out');
    retryBtn.disabled = false;
    syncItemRowUI();
    sound.switchToIntroBgm(320);
  }

  drawBtn.addEventListener('click', () => {
    startDrawSequence();
  });

  retryBtn.addEventListener('click', () => {
    if (isDrawing || drawRequestLock) return;
    startDrawSequence();
  });

  editBtn.addEventListener('click', () => {
    returnToInputScreen();
  });

  // 오디오 컨트롤 이벤트 (BGM과 효과음 모두에 적용)
  muteBtn.addEventListener('click', () => {
    const muted = sound.toggleMute();
    muteIcon.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', String(muted));
  });

  volumeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value) / 100;
    sound.setVolume(val);
    if (val > 0 && sound.muted) {
      sound.toggleMute();
    }
    muteIcon.textContent = (sound.muted || val === 0) ? '🔇' : '🔊';
  });

  window.addEventListener('resize', () => {
    updateSceneGeometry();
  });

  // --- 추첨 프레임 업데이트 ---
  function updateDrawingSequence(nowMs) {
    const session = activeSession;
    if (!session) return;

    const elapsed = Math.max(0, (nowMs - session.startTimeMs) / 1000);
    session.elapsedSec = elapsed;
    const tl = session.timeline;
    const count = session.itemCount;

    // 1) 0 ~ 1.4초: 수정구 중심으로 장면 전체를 한 덩어리로 부드럽게 확대
    const zoomRaw = clamp(elapsed / tl.zoomDuration, 0, 1);
    const zoomProgress = easeInOutCubic(zoomRaw);
    if (!session.sceneSwappedAtPeakFog) {
      applyZoomTransform(zoomProgress);
    }

    // 2) 수정구 내부 빛 강도 및 테두리 반사광 고조
    if (elapsed < tl.popTime) {
      const gatherIn = smoothstep(0.0, 0.55, elapsed);
      const crescendo = smoothstep(tl.orbitGrowStartTime, tl.popTime, elapsed);
      orbIdleGlow.style.opacity = (0.35 + gatherIn * 0.25 + crescendo * 0.38).toFixed(3);
      orbRimGlow.style.opacity = (0.22 + crescendo * 0.68).toFixed(3);
    } else {
      const relax = 1 - smoothstep(tl.popTime, tl.fogPeakTime, elapsed);
      orbIdleGlow.style.opacity = (relax * 0.5).toFixed(3);
      orbRimGlow.style.opacity = (relax * 0.5).toFixed(3);
    }

    // 3) 공개 약 2초 전(popTime - 2.0s): sfx/swell.ogg를 한 번 시작하고 대기곡(music/intro.ogg) 음량을 서서히 낮춤
    if (elapsed >= tl.popTime - 2.00 && !session.swellTriggered) {
      session.swellTriggered = true;
      sound.playSwellAndDuckIntro(2000);
    }

    // 4) 수정구 내부 문양 구슬(orbs/*.webp) 응축 및 3D 공전 업데이트
    const orbCx = sceneGeo.currentOrbScreenX;
    const orbCy = sceneGeo.currentOrbScreenY;
    const orbR = sceneGeo.currentOrbScreenR;

    const orbitGrowProgress = clamp(
      (elapsed - tl.orbitGrowStartTime) / Math.max(0.01, tl.orbitGrowDuration),
      0,
      1
    );
    const baseSpinAngle = elapsed * 1.62 + Math.pow(orbitGrowProgress, 1.65) * 3.35;

    // 작은 화면에서도 구슬 내부 문양(불꽃, 눈결정, 나비, 초승달, 꽃송이 등)이 선명하게 식별되도록 크기 확보
    const baseSingleOrbR = orbR * clamp(0.175 - count * 0.0052, 0.118, 0.168);

    orbs.forEach((orb, idx) => {
      if (elapsed < orb.birthStart) {
        orb.isBorn = false;
        orb.alpha = 0;
        return;
      }

      if (!orb.birthSoundPlayed) {
        orb.birthSoundPlayed = true;
        sound.playOrbCondense(idx, count);
      }

      orb.isBorn = true;
      const birthT = clamp((elapsed - orb.birthStart) / Math.max(0.05, tl.birthCondenseDuration), 0, 1);
      orb.condenseProgress = birthT;

      if (birthT >= 1 && !orb.birthCompletedLogged) {
        orb.birthCompletedLogged = true;
      }

      const birthScale = birthT < 1
        ? lerp(0.24, 1.0, easeOutBack(birthT))
        : 1.0;
      const growMultiplier = lerp(0.84, 1.44, easeInOutCubic(orbitGrowProgress));
      orb.growthScale = birthScale * growMultiplier;

      // 3D 구면 내부 공전 궤도 (구슬은 반드시 수정구 유리 내부에서만 움직임)
      const theta = orb.baseAngle + baseSpinAngle + idx * 0.08 * Math.sin(elapsed * 1.8);
      const orbitR = orb.radiusFactor * lerp(0.74, 0.96, smoothstep(0, 0.7, orbitGrowProgress));
      const rawX = Math.cos(theta) * orbitR;
      const rawZ = Math.sin(theta); // -1(뒤) .. +1(앞)
      const rawY = Math.sin(theta) * 0.22 * orbitR + Math.sin(theta * 2 + idx) * orb.tiltPitch * 0.28;

      orb.nx = rawX;
      orb.ny = rawY;
      orb.nz = rawZ;

      orb.depthScale = lerp(0.76, 1.26, (rawZ + 1) * 0.5);
      orb.depthBrightness = lerp(0.68, 1.14, (rawZ + 1) * 0.5);

      const perspective = 1 + rawZ * 0.14;
      const unclampedX = orbCx + rawX * orbR * perspective;
      const unclampedY = orbCy + rawY * orbR * perspective;
      orb.screenR = baseSingleOrbR * orb.growthScale * orb.depthScale;

      // 구슬 중심이 수정구 내벽을 절대 넘어가지 않도록 안전 반경 클램프
      const maxCenterDist = Math.max(10, orbR * 0.92 - orb.screenR * 0.95);
      const dx = unclampedX - orbCx;
      const dy = unclampedY - orbCy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxCenterDist) {
        const ratio = maxCenterDist / dist;
        orb.screenX = orbCx + dx * ratio;
        orb.screenY = orbCy + dy * ratio;
      } else {
        orb.screenX = unclampedX;
        orb.screenY = unclampedY;
      }

      if (elapsed > tl.popTime) {
        const popFade = 1 - smoothstep(tl.popTime, tl.fogPeakTime, elapsed);
        orb.alpha = popFade;
      } else {
        orb.alpha = smoothstep(0, 0.22, birthT) * lerp(0.82, 1.0, (rawZ + 1) * 0.5);
      }

      orb.trail.push({ x: orb.screenX, y: orb.screenY, r: orb.screenR, alpha: orb.alpha });
      if (orb.trail.length > 6) {
        orb.trail.shift();
      }
    });

    // 5) 수정구 밝기 최고조 순간(popTime): audio/reveal.ogg 1회 재생 + 첫 안개와 함께 당첨 원소 음악(audio/{id}.ogg) 시작
    if (elapsed >= tl.popTime && !session.popTriggered) {
      session.popTriggered = true;
      sound.playRevealAndStartElementBgm(session.winnerElement.key);
    }

    // 6) 안개 농도가 가장 짙을 때(fogPeakTime) 배경을 당첨 결과 일러스트(assets/*.webp)로 교체
    if (elapsed >= tl.fogPeakTime && !session.sceneSwappedAtPeakFog) {
      session.sceneSwappedAtPeakFog = true;
      inputPanel.classList.add('hidden');
      worldLayer.classList.add('hidden');
      resultScene.classList.remove('hidden');
    }

    // 7) 안개 농도 계산 (popTime ~ fogPeakTime 동안 0->1 확산, fogPeakTime ~ totalDuration(1.2s) 동안 좌우로 갈라지며 걷힘)
    if (elapsed < tl.popTime) {
      session.fogCurrentAlpha = 0;
    } else if (elapsed <= tl.fogPeakTime) {
      const coverT = clamp((elapsed - tl.popTime) / Math.max(0.05, tl.fogCoverDuration), 0, 1);
      session.fogCurrentAlpha = easeOutCubic(coverT);
    } else {
      const clearT = clamp((elapsed - tl.fogPeakTime) / Math.max(0.05, tl.fogClearDuration), 0, 1);
      session.fogCurrentAlpha = 1 - easeInOutCubic(clearT);
    }

    // 8) 1.2초 안개 걷힘 완료 시 결과 화면 확정
    if (elapsed >= tl.totalDuration) {
      session.fogCurrentAlpha = 0;
      isDrawing = false;
      currentMode = 'result';
      updateDrawButtonState();
      retryBtn.disabled = false;
    }
  }

  // --- 효과 캔버스(#fx-canvas) 렌더링: 문양 원소 구슬(orbs/*.webp), 유리 반사광, 당첨 원소색 안개(fx/mist.webp) ---
  function renderSingleElementOrb(ctx, orb, energyBoost) {
    if (!orb.isBorn || orb.alpha <= 0.005) return;

    const { screenX: x, screenY: y, screenR: r, element: el, depthBrightness, condenseProgress } = orb;
    const [er, eg, eb] = el.rgb;
    const alpha = clamp(orb.alpha, 0, 1);
    const spriteImg = orbSpriteCache.get(el.key);

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // 1) 짧은 원소색 잔상 궤적
    for (let i = 0; i < orb.trail.length - 1; i++) {
      const pt = orb.trail[i];
      const frac = (i + 1) / orb.trail.length;
      const trAlpha = alpha * frac * 0.20 * depthBrightness;
      if (trAlpha <= 0.01) continue;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r * frac * 0.58, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${er}, ${eg}, ${eb}, ${trAlpha.toFixed(3)})`;
      ctx.fill();
    }

    // 2) 구슬 뒤를 받치는 은은한 원소색 광채 (단색 원 대체 경로는 제거하고 실제 스프라이트 뒤의 후광만 부여)
    const haloR = r * (1.55 + energyBoost * 0.28);
    const haloGrad = ctx.createRadialGradient(x, y, r * 0.18, x, y, haloR);
    const haloPeak = clamp(alpha * 0.48 * depthBrightness, 0, 0.78);
    haloGrad.addColorStop(0, `rgba(${er}, ${eg}, ${eb}, ${haloPeak.toFixed(3)})`);
    haloGrad.addColorStop(0.58, `rgba(${er}, ${eg}, ${eb}, ${(haloPeak * 0.36).toFixed(3)})`);
    haloGrad.addColorStop(1, `rgba(${er}, ${eg}, ${eb}, 0)`);
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(x, y, haloR, 0, Math.PI * 2);
    ctx.fill();

    // 3) orbs/{id}.webp 문양 구슬 스프라이트를 선명하게 렌더링
    // orbs/*.webp(397x397)는 유리 구체 바깥에 자체 후광 여백이 포함되어 있으므로 drawR = r * 1.38로 그려 내부 문양(불꽃, 눈결정, 나비, 초승달, 꽃송이 등)이 또렷하게 보이게 함
    if (spriteImg && spriteImg.complete && spriteImg.naturalWidth > 0) {
      const drawR = r * 1.38;
      ctx.globalAlpha = alpha;
      ctx.drawImage(spriteImg, x - drawR, y - drawR, drawR * 2, drawR * 2);

      // 뒤쪽 궤도 통과 시(depthBrightness < 0.90) 얇은 심도 음영을 입혀 입체감 부여
      if (depthBrightness < 0.90) {
        const shadeAlpha = clamp((0.90 - depthBrightness) * 0.72, 0, 0.36);
        ctx.beginPath();
        ctx.arc(x, y, r * 0.96, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(12, 8, 30, ${shadeAlpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    // 4) 생성 초기(condenseProgress < 1) 응축 빛 링
    if (condenseProgress < 1) {
      const ringR = r * lerp(1.75, 0.98, condenseProgress);
      const ringAlpha = alpha * (1 - condenseProgress) * 0.85;
      ctx.beginPath();
      ctx.arc(x, y, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${er}, ${eg}, ${eb}, ${ringAlpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(1.5, r * 0.14);
      ctx.stroke();
    }

    ctx.restore();
  }

  function renderCrystalInteriorAndOrbs(ctx, session, nowMs) {
    const cx = sceneGeo.currentOrbScreenX;
    const cy = sceneGeo.currentOrbScreenY;
    const r = sceneGeo.currentOrbScreenR;
    const innerGlassR = r * 0.96;
    const elapsed = session.elapsedSec;
    const tl = session.timeline;

    const orbitGrowProgress = clamp(
      (elapsed - tl.orbitGrowStartTime) / Math.max(0.01, tl.orbitGrowDuration),
      0,
      1
    );

    // 피크 직전 수정구 내부가 최고조로 밝아지는 플래시 강도
    const peakFlash = elapsed >= tl.orbitGrowStartTime
      ? Math.pow(smoothstep(tl.popTime - 0.38, tl.popTime, elapsed), 1.6)
      : 0;

    ctx.save();

    // 1) 수정구 유리 내부 원형 마스크 클리핑 (구슬과 빛가루는 수정구 안에서만 움직임)
    ctx.beginPath();
    ctx.arc(cx, cy, innerGlassR, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // 유리 구체 내부 심도 그라데이션
    const depthGrad = ctx.createRadialGradient(cx, cy - innerGlassR * 0.12, innerGlassR * 0.15, cx, cy, innerGlassR);
    depthGrad.addColorStop(0, `rgba(48, 28, 102, ${(0.08 + orbitGrowProgress * 0.14).toFixed(3)})`);
    depthGrad.addColorStop(0.72, 'rgba(18, 10, 44, 0.18)');
    depthGrad.addColorStop(1, 'rgba(8, 4, 24, 0.50)');
    ctx.fillStyle = depthGrad;
    ctx.fillRect(cx - innerGlassR, cy - innerGlassR, innerGlassR * 2, innerGlassR * 2);

    // 부유하는 미세 원소 빛가루
    const tSec = nowMs * 0.001;
    innerSparkles.forEach((sp, idx) => {
      const a = sp.angle + tSec * sp.speed;
      const rad = sp.rNorm * innerGlassR;
      const sx = cx + Math.cos(a) * rad;
      const sy = cy + Math.sin(a * 1.3 + idx) * rad * 0.65 + sp.yBias * innerGlassR;
      const [sr, sg, sb] = sp.rgb;
      const spAlpha = 0.26 + 0.24 * Math.sin(tSec * 3 + idx);
      ctx.beginPath();
      ctx.arc(sx, sy, sp.size * sceneGeo.zoomScale, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${sr}, ${sg}, ${sb}, ${spAlpha.toFixed(3)})`;
      ctx.fill();
    });

    // 2) 뒤쪽 궤도(nz < 0)부터 앞쪽 궤도(nz > 0) 순서로 깊이 정렬 후 문양 구슬 렌더링
    const sortedOrbs = orbs.slice().sort((a, b) => a.nz - b.nz);
    sortedOrbs.forEach((orb) => {
      renderSingleElementOrb(ctx, orb, orbitGrowProgress);
    });

    // 3) 수정구 밝기 최고조(popTime) 직전 당첨 원소 빛 응축 플래시
    if (peakFlash > 0.01) {
      const [ edgeR, edgeG, edgeB ] = session.winnerElement.mistEdgeRgb;
      const [ inR, inG, inB ] = session.winnerElement.mistInnerRgb;
      const flashGrad = ctx.createRadialGradient(cx, cy, innerGlassR * 0.04, cx, cy, innerGlassR);
      flashGrad.addColorStop(0, `rgba(255, 255, 255, ${(peakFlash * 0.88).toFixed(3)})`);
      flashGrad.addColorStop(0.45, `rgba(${edgeR}, ${edgeG}, ${edgeB}, ${(peakFlash * 0.72).toFixed(3)})`);
      flashGrad.addColorStop(1, `rgba(${inR}, ${inG}, ${inB}, ${(peakFlash * 0.45).toFixed(3)})`);
      ctx.fillStyle = flashGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, innerGlassR, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4) 수정구 유리 표면 반사광 호 & 프레넬 내부 림
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.42);
    const topSpecGrad = ctx.createRadialGradient(0, -innerGlassR * 0.68, innerGlassR * 0.04, 0, -innerGlassR * 0.62, innerGlassR * 0.52);
    topSpecGrad.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
    topSpecGrad.addColorStop(0.45, 'rgba(235, 220, 255, 0.11)');
    topSpecGrad.addColorStop(1, 'rgba(235, 220, 255, 0)');
    ctx.fillStyle = topSpecGrad;
    ctx.beginPath();
    ctx.ellipse(0, -innerGlassR * 0.66, innerGlassR * 0.45, innerGlassR * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const rimGrad = ctx.createRadialGradient(cx, cy, innerGlassR * 0.78, cx, cy, innerGlassR);
    rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    rimGrad.addColorStop(0.75, 'rgba(230, 210, 255, 0.08)');
    rimGrad.addColorStop(0.94, 'rgba(255, 248, 255, 0.30)');
    rimGrad.addColorStop(1, 'rgba(216, 180, 254, 0.44)');
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, innerGlassR, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // --- 당첨 원소의 빛을 머금은 안개(fx/mist.webp) 2겹 확산 및 좌우 갈라짐 렌더링 ---
  // '펑' 소리(audio/reveal.ogg)와 함께 수정구 중심에서 원소색 안개가 퍼져 나오며,
  // 앞쪽 안개는 더 크고 빠르게, 뒤쪽 안개는 조금 느리게 퍼지고(크기·위치·좌우 반전 다르게 적용),
  // 안개 농도가 가장 짙을 때 배경을 결과 일러스트로 바꾼 뒤 약 1.2초 동안 안개가 좌우로 갈라지며 인물의 얼굴이 드러남
  function renderWinnerFogOverlay(ctx, session) {
    const fogAlpha = session.fogCurrentAlpha;
    if (fogAlpha <= 0.002) return;

    const vw = sceneGeo.vw;
    const vh = sceneGeo.vh;
    const tl = session.timeline;
    const elapsed = session.elapsedSec;
    const isClearing = elapsed > tl.fogPeakTime;
    const coverProgress = clamp((elapsed - tl.popTime) / Math.max(0.05, tl.fogCoverDuration), 0, 1);
    const clearProgress = isClearing
      ? clamp((elapsed - tl.fogPeakTime) / Math.max(0.05, tl.fogClearDuration), 0, 1)
      : 0;

    const el = session.winnerElement;
    const [inR, inG, inB] = el.mistInnerRgb;
    const [edR, edG, edB] = el.mistEdgeRgb;
    const tintedMist = getTintedMistCanvas(el);

    const originX = lerp(sceneGeo.currentOrbScreenX, vw * 0.5, smoothstep(0, 0.7, coverProgress));
    const originY = lerp(sceneGeo.currentOrbScreenY, vh * 0.5, smoothstep(0, 0.7, coverProgress));
    const maxDim = Math.hypot(vw, vh);

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // 1) 피크 교체 순간 장면 전환 이음새를 감싸는 원소 투톤 대기층 (어두운 안쪽 결 inRgb + 밝은 가장자리 edRgb)
    // 안개가 좌우로 갈라지는 동안 중앙부터 부드럽게 열려 인물의 얼굴이 선명하게 드러나도록 함
    const veilAlpha = isClearing
      ? Math.pow(1 - clearProgress, 1.35) * 0.96
      : Math.pow(fogAlpha, 0.85) * 0.98;

    if (veilAlpha > 0.005) {
      const partGap = isClearing ? easeInOutCubic(clearProgress) * vw * 0.46 : 0;
      const rad = isClearing
        ? maxDim * (0.95 + clearProgress * 0.25)
        : lerp(sceneGeo.currentOrbScreenR * 0.65, maxDim * 0.95, easeOutCubic(coverProgress));

      // 좌·우 두 갈래의 원소 대기 구름이 피크에서는 하나로 합쳐져 화면을 완전히 덮고,
      // 걷힐 때는 좌우로 갈라지며 중앙의 캐릭터 얼굴을 먼저 드러냄
      [-1, 1].forEach((dir) => {
        const lobeX = originX + dir * partGap;
        const lobeY = originY + dir * (isClearing ? clearProgress * vh * 0.03 : 0);
        const lobeGrad = ctx.createRadialGradient(lobeX, lobeY, rad * 0.06, lobeX, lobeY, Math.max(40, rad * 0.85));
        lobeGrad.addColorStop(0, `rgba(${inR}, ${inG}, ${inB}, ${veilAlpha.toFixed(3)})`);
        lobeGrad.addColorStop(0.55, `rgba(${Math.round((inR + edR) * 0.5)}, ${Math.round((inG + edG) * 0.5)}, ${Math.round((inB + edB) * 0.5)}, ${(veilAlpha * 0.92).toFixed(3)})`);
        lobeGrad.addColorStop(1, `rgba(${edR}, ${edG}, ${edB}, ${(veilAlpha * 0.35).toFixed(3)})`);
        ctx.fillStyle = lobeGrad;
        ctx.fillRect(0, 0, vw, vh);
      });
    }

    // 2) 염색된 fx/mist.webp 텍스처 2겹 (뒤쪽 안개: 조금 느리게 퍼지고 좌우 반전 scale(-1, 1) / 앞쪽 안개: 더 크고 빠르게 퍼짐)
    if (tintedMist) {
      const baseMistW = Math.max(vw * 1.45, vh * 2.1);
      const baseMistH = baseMistW * 0.5;
      const clearSlide = easeInOutCubic(clearProgress);

      // (A) 뒤쪽 안개 레이어 (조금 느리게 퍼지며, 좌우 반전 scale(-1, 1) 적용, 걷힐 때 왼쪽으로 갈라짐)
      const backGrow = easeOutCubic(coverProgress);
      const backScale = lerp(0.52, 1.82, backGrow) + clearSlide * 0.42;
      const backX = originX - vw * 0.04 - clearSlide * vw * 0.44;
      const backY = originY + vh * 0.03 - clearSlide * vh * 0.04;
      const backAlpha = clamp(fogAlpha * 0.94, 0, 1);

      ctx.save();
      ctx.globalAlpha = backAlpha;
      ctx.translate(backX, backY);
      ctx.scale(-backScale, backScale); // 좌우 반전!
      ctx.rotate(-0.08 - clearSlide * 0.12);
      ctx.drawImage(tintedMist, -baseMistW * 0.5, -baseMistH * 0.5, baseMistW, baseMistH);
      ctx.restore();

      // (B) 앞쪽 안개 레이어 (더 크고 빠르게 퍼지며, 정방향 scale(1, 1) 적용, 걷힐 때 오른쪽으로 갈라짐)
      const frontGrow = Math.pow(coverProgress, 0.58); // 앞쪽 안개는 더 빠르게 확산
      const frontScale = lerp(0.68, 2.32, frontGrow) + clearSlide * 0.56;
      const frontX = originX + vw * 0.04 + clearSlide * vw * 0.46;
      const frontY = originY - vh * 0.02 + clearSlide * vh * 0.04;
      const frontAlpha = clamp(fogAlpha * 0.98, 0, 1);

      ctx.save();
      ctx.globalAlpha = frontAlpha;
      ctx.translate(frontX, frontY);
      ctx.scale(frontScale, frontScale);
      ctx.rotate(0.06 + clearSlide * 0.14);
      ctx.drawImage(tintedMist, -baseMistW * 0.5, -baseMistH * 0.5, baseMistW, baseMistH);
      ctx.restore();

      // (C) 피크 전후 안개 결의 풍성함을 더해 주는 보조 좌우 대칭 결 (동일한 염색 fx/mist.webp 사용)
      const wispAlpha = clamp(fogAlpha * 0.78, 0, 0.88);
      if (wispAlpha > 0.02) {
        // 좌측 상단으로 갈라지는 결
        ctx.save();
        ctx.globalAlpha = wispAlpha;
        ctx.translate(originX - vw * (0.14 + clearSlide * 0.48), originY - vh * (0.08 + clearSlide * 0.10));
        ctx.scale(backScale * 0.92, -backScale * 0.92);
        ctx.drawImage(tintedMist, -baseMistW * 0.5, -baseMistH * 0.5, baseMistW, baseMistH);
        ctx.restore();

        // 우측 하단으로 갈라지는 결
        ctx.save();
        ctx.globalAlpha = wispAlpha;
        ctx.translate(originX + vw * (0.14 + clearSlide * 0.48), originY + vh * (0.08 + clearSlide * 0.10));
        ctx.scale(-frontScale * 0.88, frontScale * 0.88);
        ctx.drawImage(tintedMist, -baseMistW * 0.5, -baseMistH * 0.5, baseMistW, baseMistH);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function renderFxFrame(nowMs) {
    const dpr = sceneGeo.dpr;
    fxCtx.setTransform(1, 0, 0, 1, 0, 0);
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

    if (!activeSession) return;
    if (!isDrawing && activeSession.fogCurrentAlpha <= 0.002) return;

    fxCtx.save();
    fxCtx.scale(dpr, dpr);

    // 결과 일러스트로 교체되기 전까지는 수정구 내부 문양 구슬과 유리 반사광을 렌더링
    if (!activeSession.sceneSwappedAtPeakFog) {
      renderCrystalInteriorAndOrbs(fxCtx, activeSession, nowMs);
    }

    // 당첨 원소색 안개 전환 레이어 렌더링
    if (activeSession.fogCurrentAlpha > 0.002) {
      renderWinnerFogOverlay(fxCtx, activeSession);
    }

    fxCtx.restore();
  }

  // --- 메인 애니메이션 루프 ---
  function mainTick(nowMs) {
    if (isDrawing && activeSession) {
      updateDrawingSequence(nowMs);
    } else {
      updateIdleOrbBreathing(nowMs);
    }
    renderFxFrame(nowMs);
    requestAnimationFrame(mainTick);
  }

  // --- 초기화 실행 ---
  function boot() {
    initDefaultItems();
    updateSceneGeometry();
    if (orbSceneImage.complete && orbSceneImage.naturalWidth > 0) {
      updateSceneGeometry();
    } else {
      orbSceneImage.addEventListener('load', () => {
        updateSceneGeometry();
      }, { once: true });
    }
    // 장면이 준비되면 낮은 볼륨으로 intro.ogg 루프 재생 시도
    sound.ensureIntroBgmPlaying();
    requestAnimationFrame(mainTick);
  }

  boot();
})();
