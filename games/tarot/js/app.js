/**
 * 타로 운세 게임 메인 컨트롤러 (app.js)
 * - Tarot_UI_Shuffle_Sound 통합:
 *   1. 시작 UI, 7개 SVG 아이콘(chat, balance, star, heart, book, coin, leaf), 추천 질문, 배열/역방향 옵션, 질문별 1장 배정 통합
 *   2. TarotShuffle 4단계 셔플 연출 (두 묶음 분리 → 한 장씩 교차 → 묶음 교환 → 모아 펼치기) 적용 및 완료 후에만 선택 화면 전환
 *   3. 셔플 중 중복 클릭/선택 잠금, 취소·뒤로가기 시 애니메이션·효과음 즉시 정리 및 질문 보존 (취소된 셔플이 선택 화면을 열지 않음)
 *   4. TarotSound 7종 MP3(shuffle, flip, select, reveal, ready, tap, ambient-loop) 적용, 배경음악/효과음 볼륨 분리, 음소거 및 localStorage 저장
 *   5. integration-adapter.js(connectTarotUI) 및 카드 ID 대응표(TAROT_CARD_ID_MAP)를 통해 기존 로컬 해석 엔진(TarotInterpreter)에 연결
 */

class TarotGameApp {
  constructor() {
    this.currentCategory = null;
    this.selectedTheme = "daily";
    this.userCustomQuestion = "";
    this.perCardQuestions = [];
    this.deck = [];
    this.drawnCards = [];
    this.maxDrawCount = 5;
    this.includeReversed = true;

    // 상태 잠금 플래그
    this.isShuffling = false;
    this.hasOpenedInterpretation = false;
    this.sessionToken = 0;
    this.readingHistory = [];

    // 도감 필터 상태
    this.catalogFilter = "all";

    // 사운드 매니저 (단일 인스턴스)
    this.sound = window.tarotSound || mysticAudio;

    // DOM Elements - Screens
    this.screenCategory = document.getElementById("screen-category");
    this.screenShuffle = document.getElementById("screen-shuffle");
    this.screenDraw = document.getElementById("screen-draw");
    this.screenInterpretation = document.getElementById("screen-interpretation");
    this.screenChat = document.getElementById("screen-chat");
    this.screenYesNo = document.getElementById("screen-yesno");

    // Header & Sound Controls
    this.soundToggleBtn = document.getElementById("btn-sound-toggle");
    this.musicVolumeInput = document.getElementById("music-volume");
    this.sfxVolumeInput = document.getElementById("sfx-volume");
    this.launchStatusEl = document.getElementById("launch-status");

    // Start Screen Question & Options
    this.questionForm = document.getElementById("question-form");
    this.customTopicInput = document.getElementById("custom-topic-input");
    this.btnCustomStart = document.getElementById("btn-custom-start");
    this.spreadSelect = document.getElementById("spread-select");
    this.reverseCheckbox = document.getElementById("reverse-checkbox");
    this.categoryInputStatus = document.getElementById("category-input-status");
    this.multiQuestionBuilder = document.getElementById("multi-question-builder");
    this.multiQuestionInputs = document.getElementById("multi-question-inputs");
    this.btnAddSubquestion = document.getElementById("btn-add-subquestion");

    // 4단계 셔플 모달 컨트롤러 (tarot-shuffle.js)
    this.shuffleDialog = document.getElementById("shuffle-dialog");
    this.shuffleController = new TarotShuffle({
      dialog: this.shuffleDialog,
      stage: document.getElementById("shuffle-stage"),
      phase: document.getElementById("shuffle-phase"),
      progress: document.getElementById("shuffle-progress"),
      sound: this.sound
    });

    // Draw Screen Elements
    this.themeTitleTag = document.getElementById("draw-theme-tag");
    this.remainingCountEl = document.getElementById("remaining-count");
    this.drawnCardsSection = document.getElementById("drawn-cards-section");
    this.drawnSectionTitle = document.getElementById("drawn-section-title");
    this.drawnSectionSub = document.getElementById("drawn-section-sub");
    this.drawnSlotsContainer = document.getElementById("drawn-slots-grid");
    this.spreadArcStage = document.getElementById("spread-arc-stage");
    this.spreadViewport = document.getElementById("spread-viewport");
    this.btnGoReading = document.getElementById("btn-go-reading");
    this.btnGoReadingLabel = document.getElementById("btn-go-reading-label");
    this.btnDrawReshuffle = document.getElementById("btn-draw-reshuffle");
    this.btnDrawHome = document.getElementById("btn-draw-home");

    // 모바일 세로 화면 78장 원형 회전 덱 요소
    this.mobileWheelDeck = document.getElementById("mobile-wheel-deck");
    this.wheelCandidateArea = document.getElementById("wheel-candidate-area");
    this.wheelCandidateCard = document.getElementById("wheel-candidate-card");
    this.wheelCandidateIndexPill = document.getElementById("wheel-candidate-index-pill");
    this.wheelCandidateNumLabel = document.getElementById("wheel-candidate-num-label");
    this.wheelCandidateSlotTarget = document.getElementById("wheel-candidate-slot-target");
    this.wheelStage = document.getElementById("wheel-stage");
    this.wheelRotor = document.getElementById("wheel-rotor");
    this.wheelHubCount = document.getElementById("wheel-hub-count");
    this.btnWheelPrev = document.getElementById("btn-wheel-prev");
    this.btnWheelDraw = document.getElementById("btn-wheel-draw");
    this.btnWheelDrawLabel = document.getElementById("btn-wheel-draw-label");
    this.btnWheelNext = document.getElementById("btn-wheel-next");
    this.wheelDeckGuide = document.getElementById("wheel-deck-guide");

    this.wheelRotationDeg = 0;
    this.wheelCandidateIndex = 0;
    this._wheelCardElements = [];
    this._wheelDragging = false;
    this._wheelMovedDuringDrag = false;
    this._wheelDragEndTimestamp = 0;
    this._suppressNextWheelTap = false;
    this._wheelAnimFrame = null;
    this._wheelAnimResolve = null;
    this._isConfirmingDraw = false;
    this._lastWheelTickTime = 0;

    // 풀이 화면 선택 카드 상세 해석 패널 요소
    this.selectedReadingCardIndex = 0;
    this.activeReadingTab = "card";
    this.readingMobileTabs = document.getElementById("reading-mobile-tabs");
    this.readingDetailScrollArea = document.getElementById("reading-detail-scroll-area");
    this.selectedCardDetailPanel = document.getElementById("selected-card-detail-panel");
    this.extraSuggestionsDetails = document.getElementById("extra-suggestions-details");

    // 키워드 안내 모달창 요소
    this.keywordModal = document.getElementById("card-keyword-modal");
    this.btnKeywordClose = document.getElementById("btn-keyword-close");
    this.btnKeywordConfirm = document.getElementById("btn-keyword-confirm");
    this.keywordSlotTag = document.getElementById("keyword-slot-tag");
    this.keywordCardVisual = document.getElementById("keyword-card-visual");
    this.keywordCardNum = document.getElementById("keyword-card-num");
    this.keywordCardName = document.getElementById("keyword-card-name");
    this.keywordCardEn = document.getElementById("keyword-card-en");
    this.keywordDirectionBadge = document.getElementById("keyword-direction-badge");
    this.keywordChipsContainer = document.getElementById("keyword-chips-container");
    this.keywordNarrativePreview = document.getElementById("keyword-narrative-preview");
    this.keywordPngLinks = document.getElementById("keyword-png-links");
    this.keywordBtnText = document.getElementById("keyword-btn-text");

    // 종합 해석 & 추가 질문 요소
    this.followupThreadList = document.getElementById("followup-thread-list");
    this.followForm = document.getElementById("follow-form");
    this.followInput = document.getElementById("follow");
    this.btnFollowSubmit = document.getElementById("btn-follow-submit");
    this.btnRetryAi = document.getElementById("btn-retry-ai");

    // 실시간 카드 소통(채팅) 요소
    this.chatMessagesContainer = document.getElementById("chat-messages-container");
    this.chatActiveCardBar = document.getElementById("chat-active-card-bar");
    this.chatInputForm = document.getElementById("chat-input-form");
    this.chatUserInput = document.getElementById("chat-user-input");
    this.btnChatSend = document.getElementById("btn-chat-send");
    this.btnChatBack = document.getElementById("btn-chat-back");
    this.btnChatReset = document.getElementById("btn-chat-reset");
    this.btnChatNewCard = document.getElementById("btn-chat-new-card");
    this.chatHistory = [];
    this.chatActiveCard = null;
    this.isChatProcessing = false;

    // YES or NO 타로 요소
    this.yesnoQuestionInput = document.getElementById("yesno-question-input");
    this.btnYesNoShuffle = document.getElementById("btn-yesno-shuffle");
    this.yesnoCardsGrid = document.getElementById("yesno-cards-grid");
    this.yesnoResultPanel = document.getElementById("yesno-result-panel");
    this.yesnoResultContent = document.getElementById("yesno-result-content");
    this.btnYesNoBack = document.getElementById("btn-yesno-back");
    this.btnYesNoRetry = document.getElementById("btn-yesno-retry");
    this.btnYesNoHome = document.getElementById("btn-yesno-home");
    this.yesnoData = null;
    this.yesnoSelected = false;
    this.yesnoLastSide = null;
    this.yesnoStreakCount = 0;

    // 78장 도감 모달 요소
    this.modalCatalog = document.getElementById("modal-catalog");
    this.btnCatalogModal = document.getElementById("btn-catalog-modal");
    this.btnCatalogClose = document.getElementById("btn-catalog-close");
    this.btnCatalogConfirm = document.getElementById("btn-catalog-confirm");
    this.catalogSearchInput = document.getElementById("catalog-search");
    this.catalogGrid = document.getElementById("catalog-grid");

    // integration-adapter.js (connectTarotUI) 연결
    if (typeof window.connectTarotUI === "function") {
      window.connectTarotUI({
        root: this.screenCategory || document.body,
        read: () => {
          if (!this.hasOpenedInterpretation) {
            this.openInterpretationScreen();
          }
        },
        chat: (payload) => {
          this.openCardChatMode(payload && payload.question);
        },
        yesno: (payload) => {
          this.openYesNoMode(payload && payload.question);
        }
      });
    }

    window.TarotLaunchKit = {
      root: this.screenCategory,
      sound: this.sound,
      shuffle: this.shuffleController,
      cancel: () => this.cancelActiveShuffle()
    };

    window.handleAppBackButton = () => this.handleBackAction();

    this._hasInitializedMobileDetails = false;
    this.updateLayoutEnvironment();
    window.addEventListener("resize", () => this.updateLayoutEnvironment());

    this.initCanvasBackground();
    this.syncAudioUI();
    this.bindEvents();
    this.restoreSessionState();
    this.switchScreen(this.screenCategory);
  }

  // 모바일 세로 화면(Android 앱 / 폭 768px 이하 / 터치 휴대폰 환경) 감지 — PC 레이아웃(1280x800 등)은 기존대로 유지
  isMobilePortraitMode() {
    const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    const isAndroid = /Android/i.test(ua) || Boolean(typeof window !== "undefined" && window.Capacitor);
    const w = typeof window !== "undefined" ? window.innerWidth : 1280;
    const isNarrowMobile = w <= 768;
    const isCoarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches &&
      w <= 768;
    return Boolean(isAndroid || isNarrowMobile || isCoarsePointer);
  }

  // 기존 호출 호환용 별칭
  isMobileLandscapeMode() {
    return this.isMobilePortraitMode();
  }

  updateLayoutEnvironment() {
    const isMobileUI = this.isMobilePortraitMode();
    document.body.classList.remove("mobile-landscape-ui");
    document.body.classList.toggle("mobile-portrait-ui", isMobileUI);
    if (this.extraSuggestionsDetails) {
      this.extraSuggestionsDetails.setAttribute("open", "");
    }
    this.updateWheelGeometry();
    if (this.deck && this.deck.length > 0 && this.screenDraw && this.screenDraw.style.display === "flex") {
      this.updateRemainingCounter();
    }
  }

  syncModalBodyLock() {
    const modalGuidebook = document.getElementById("modal-guidebook");
    const anyModalOpen =
      (this.keywordModal && this.keywordModal.classList.contains("active")) ||
      (this.modalCatalog && !this.modalCatalog.classList.contains("hidden")) ||
      (modalGuidebook && !modalGuidebook.classList.contains("hidden"));
    document.body.classList.toggle("modal-open", Boolean(anyModalOpen));
  }

  // Android 뒤로가기 및 브라우저 popstate 처리: 열린 모달을 먼저 닫고 이후 화면 흐름에 맞게 이동
  handleBackAction() {
    if (this.isShuffling || (this.shuffleDialog && this.shuffleDialog.open)) {
      this.cancelActiveShuffle();
      return true;
    }
    if (this.keywordModal && this.keywordModal.classList.contains("active")) {
      this.closeCardKeywordModal();
      return true;
    }
    if (this.modalCatalog && !this.modalCatalog.classList.contains("hidden")) {
      this.modalCatalog.classList.add("hidden");
      this.modalCatalog.setAttribute("aria-hidden", "true");
      this.syncModalBodyLock();
      return true;
    }
    const modalGuidebook = document.getElementById("modal-guidebook");
    if (modalGuidebook && !modalGuidebook.classList.contains("hidden")) {
      modalGuidebook.classList.add("hidden");
      modalGuidebook.setAttribute("aria-hidden", "true");
      this.syncModalBodyLock();
      return true;
    }
    const isSubScreen = [
      this.screenDraw,
      this.screenInterpretation,
      this.screenChat,
      this.screenYesNo
    ].some(s => s && (s.classList.contains("active") || s.style.display === "flex"));
    if (isSubScreen) {
      this.showCategoryScreen();
      return true;
    }
    return false;
  }

  saveSessionState() {
    try {
      const state = {
        question: this.customTopicInput ? this.customTopicInput.value : this.userCustomQuestion,
        spread: this.spreadSelect ? this.spreadSelect.value : String(this.maxDrawCount),
        includeReversed: this.reverseCheckbox ? this.reverseCheckbox.checked : this.includeReversed,
        currentCategory: this.currentCategory,
        selectedTheme: this.selectedTheme,
        userCustomQuestion: this.userCustomQuestion,
        perCardQuestions: this.perCardQuestions,
        maxDrawCount: this.maxDrawCount,
        hasOpenedInterpretation: this.hasOpenedInterpretation,
        drawnCards: (this.drawnCards || []).map(item => ({
          id: item.card ? item.card.id : item.id,
          isReversed: Boolean(item.isReversed)
        }))
      };
      localStorage.setItem("letul-tarot-session-v1", JSON.stringify(state));
    } catch {}
  }

  restoreSessionState() {
    try {
      const raw = localStorage.getItem("letul-tarot-session-v1");
      if (!raw) return;
      const state = JSON.parse(raw);
      if (!state || typeof state !== "object") return;
      if (this.customTopicInput && typeof state.question === "string" && state.question) {
        this.customTopicInput.value = state.question;
      }
      if (this.spreadSelect && typeof state.spread === "string") {
        this.spreadSelect.value = state.spread;
        if (this.multiQuestionBuilder) {
          this.multiQuestionBuilder.classList.toggle("hidden", state.spread !== "per_question");
        }
      }
      if (this.reverseCheckbox && typeof state.includeReversed === "boolean") {
        this.reverseCheckbox.checked = state.includeReversed;
        this.includeReversed = state.includeReversed;
      }
    } catch {}
  }

  randomInt(n) {
    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
      const a = new Uint32Array(1);
      const lim = Math.floor(4294967296 / n) * n;
      do {
        crypto.getRandomValues(a);
      } while (a[0] >= lim);
      return a[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  setStatusText(text, isWarn = false) {
    if (this.categoryInputStatus) {
      this.categoryInputStatus.textContent = text;
      this.categoryInputStatus.classList.toggle("warn", Boolean(isWarn));
    }
    if (this.launchStatusEl) {
      this.launchStatusEl.textContent = text;
    }
  }

  syncAudioUI() {
    if (this.soundToggleBtn) {
      this.soundToggleBtn.textContent = this.sound.enabled ? "♫ 소리 켜짐" : "🔇 소리 꺼짐";
      this.soundToggleBtn.setAttribute("aria-pressed", String(this.sound.enabled));
      this.soundToggleBtn.title = this.sound.enabled ? "소리 끄기" : "소리 켜기";
    }
    if (this.musicVolumeInput) {
      this.musicVolumeInput.value = String(Math.round(this.sound.musicVolume * 100));
    }
    if (this.sfxVolumeInput) {
      this.sfxVolumeInput.value = String(Math.round(this.sound.effectsVolume * 100));
    }
  }

  cancelActiveShuffle() {
    if (this.shuffleController && this.shuffleController.busy) {
      this.shuffleController.cancel();
    }
    if (this.isShuffling) {
      this.sessionToken++;
      this.isShuffling = false;
      this.setInputLock(false);
      this.setStatusText("섞기를 취소했어요. 질문은 그대로 남아 있어요.");
    }
  }

  // 1. 천문대 배경 위 별빛 파티클 캔버스 초기화
  initCanvasBackground() {
    const canvas = document.getElementById("star-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let stars = [];
    const createStars = () => {
      stars = [];
      const starCount = Math.floor((width * height) / 6500);
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.4 + 0.4,
          alpha: Math.random(),
          speed: Math.random() * 0.012 + 0.004,
          color: Math.random() > 0.65 ? "#e9d5ff" : Math.random() > 0.35 ? "#bae6fd" : "#fff8db"
        });
      }
    };

    createStars();

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      createStars();
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.alpha += s.speed;
        if (s.alpha > 1 || s.alpha < 0.15) {
          s.speed = -s.speed;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, s.alpha));
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(render);
    };

    render();
  }

  // 2. 이벤트 바인딩 (마우스 호버 효과음 없음, 첫 조작 이후 배경음악 시작)
  bindEvents() {
    // 사운드 켜기/끄기 토글 버튼
    if (this.soundToggleBtn) {
      this.soundToggleBtn.addEventListener("click", () => {
        this.sound.setEnabled(!this.sound.enabled);
        if (this.sound.enabled) {
          this.sound.unlock();
          this.sound.play("tap", 0.4);
        }
        this.syncAudioUI();
      });
    }

    // 배경음악 / 효과음 볼륨 슬라이더 분리 조절
    const handleVolumeInput = () => {
      const m = this.musicVolumeInput ? Number(this.musicVolumeInput.value) / 100 : this.sound.musicVolume;
      const e = this.sfxVolumeInput ? Number(this.sfxVolumeInput.value) / 100 : this.sound.effectsVolume;
      this.sound.setVolumes(m, e);
    };
    if (this.musicVolumeInput) {
      this.musicVolumeInput.addEventListener("input", handleVolumeInput);
    }
    if (this.sfxVolumeInput) {
      this.sfxVolumeInput.addEventListener("input", handleVolumeInput);
    }

    // 브라우저/안드로이드 뒤로가기(popstate) 시 열린 모달을 먼저 닫고 이후 화면 흐름에 맞게 처리
    window.addEventListener("popstate", () => {
      this.handleBackAction();
    });

    // 모바일 소프트 키보드가 입력란과 진행 버튼을 가리지 않도록 포커스 시 장식 영역 축소 및 중앙 스크롤
    document.addEventListener("focusin", (e) => {
      const el = e.target;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
        const type = (el.getAttribute("type") || "text").toLowerCase();
        if (type === "text" || type === "search") {
          document.body.classList.add("keyboard-open");
          setTimeout(() => {
            try {
              el.scrollIntoView({ behavior: "smooth", block: "center" });
            } catch {}
          }, 220);
        }
      }
    });

    document.addEventListener("focusout", () => {
      setTimeout(() => {
        const active = document.activeElement;
        const isTextInput =
          active &&
          (active.tagName === "INPUT" || active.tagName === "TEXTAREA") &&
          ["text", "search"].includes((active.getAttribute("type") || "text").toLowerCase());
        if (!isTextInput) {
          document.body.classList.remove("keyboard-open");
          try {
            const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            if (window.scrollY > maxScroll) {
              window.scrollTo(0, maxScroll);
            }
          } catch {}
        }
      }, 150);
    });

    if (this.customTopicInput) {
      this.customTopicInput.addEventListener("input", () => this.saveSessionState());
    }

    // 모바일 세로 화면 78장 원형 회전 덱: 손가락 각도 드래그 회전 · 관성 정렬 · 이전/뽑기/다음 조작
    if (this.btnWheelPrev) {
      this.btnWheelPrev.addEventListener("click", () => {
        if (this.isShuffling || this._isConfirmingDraw || this.drawnCards.length >= this.maxDrawCount) return;
        this.sound.unlock();
        this.sound.play("tap", 0.35);
        this.stepWheelByCard(-1);
      });
    }

    if (this.btnWheelNext) {
      this.btnWheelNext.addEventListener("click", () => {
        if (this.isShuffling || this._isConfirmingDraw || this.drawnCards.length >= this.maxDrawCount) return;
        this.sound.unlock();
        this.sound.play("tap", 0.35);
        this.stepWheelByCard(1);
      });
    }

    if (this.btnWheelDraw) {
      this.btnWheelDraw.addEventListener("click", () => {
        if (this.isShuffling || this._isConfirmingDraw) return;
        this.sound.unlock();
        if (this.drawnCards.length >= this.maxDrawCount) {
          this.sound.play("tap", 0.4);
          this.openInterpretationScreen();
          return;
        }
        this.confirmWheelCandidateDraw();
      });
    }

    if (this.wheelCandidateCard) {
      this.wheelCandidateCard.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.isShuffling || this._isConfirmingDraw || this.drawnCards.length >= this.maxDrawCount) return;
        if (this._wheelDragging || this._suppressNextWheelTap || performance.now() - this._wheelDragEndTimestamp < 260) {
          return;
        }
        this.sound.unlock();
        this.confirmWheelCandidateDraw();
      });
    }

    if (this.wheelStage) {
      let startX = 0;
      let startY = 0;
      let centerX = 0;
      let centerY = 0;
      let prevAngle = 0;
      let totalMovePx = 0;
      let totalAngleDelta = 0;
      let angularVelocity = 0;
      let lastMoveTime = 0;
      let activePointerId = null;

      const onWheelStart = (clientX, clientY, pointerId = null) => {
        if (this.isShuffling || this._isConfirmingDraw || this.drawnCards.length >= this.maxDrawCount) return;
        this.stopWheelAnimation();
        const rect = this.wheelStage.getBoundingClientRect();
        centerX = rect.left + rect.width / 2;
        centerY = rect.top + rect.height / 2;
        startX = clientX;
        startY = clientY;
        prevAngle = Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
        totalMovePx = 0;
        totalAngleDelta = 0;
        angularVelocity = 0;
        lastMoveTime = performance.now();
        activePointerId = pointerId;
        this._wheelDragging = true;
        this._wheelMovedDuringDrag = false;
      };

      const onWheelMove = (clientX, clientY, ev) => {
        if (!this._wheelDragging) return;
        if (ev && ev.cancelable) {
          ev.preventDefault();
        }
        const now = performance.now();
        const dt = Math.max(8, now - lastMoveTime);
        const dxStart = clientX - startX;
        const dyStart = clientY - startY;
        totalMovePx = Math.max(totalMovePx, Math.hypot(dxStart, dyStart));
        if (totalMovePx > 6) {
          this._wheelMovedDuringDrag = true;
        }

        const dx = clientX - centerX;
        const dy = clientY - centerY;
        const dist = Math.hypot(dx, dy);
        const curAngle = Math.atan2(dy, dx) * (180 / Math.PI);

        // 원 중심 근처 데드존(반지름 22px 이내)에서는 작은 손가락 떨림으로 과도하게 회전하지 않도록 차단
        if (dist < 22) {
          prevAngle = curAngle;
          lastMoveTime = now;
          return;
        }

        // -180도 <-> +180도 각도 경계를 지날 때 반대로 튀거나 한 바퀴 도는 오류 방지
        let delta = curAngle - prevAngle;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;

        // 중심 부근(22~48px)에서는 부드럽게 감쇠 적용
        if (dist < 48) {
          delta *= (dist - 22) / (48 - 22);
        }

        // 단일 프레임 급격한 점프 제한
        delta = Math.max(-24, Math.min(24, delta));
        prevAngle = curAngle;
        lastMoveTime = now;

        totalAngleDelta += Math.abs(delta);
        if (totalAngleDelta > 2.2) {
          this._wheelMovedDuringDrag = true;
        }

        const instVel = delta / dt;
        angularVelocity = angularVelocity * 0.65 + instVel * 0.35;
        angularVelocity = Math.max(-0.32, Math.min(0.32, angularVelocity));

        this.setWheelRotation(this.wheelRotationDeg + delta, true);
      };

      const onWheelEnd = () => {
        if (!this._wheelDragging) return;
        this._wheelDragging = false;
        activePointerId = null;
        const now = performance.now();

        if (this._wheelMovedDuringDrag) {
          this._wheelDragEndTimestamp = now;
          this._suppressNextWheelTap = true;
          setTimeout(() => {
            this._suppressNextWheelTap = false;
          }, 280);

          // 손을 떼기 직전 멈춰 있었다면 관성 제거
          if (now - lastMoveTime > 90) {
            angularVelocity = 0;
          }
          // 짧고 부드러운 관성 투사(최대 약 ±40도 범위) 후 가장 가까운 미선택 카드를 12시 방향에 정렬
          const coastDeg = Math.max(-40, Math.min(40, angularVelocity * 105));
          const targetIdx = this.findNearestUndrawnCardIndex(this.wheelRotationDeg + coastDeg);
          this.animateWheelToIndex(targetIdx, 220);
        } else {
          // 드래그가 아닌 정지 상태의 가까운 미선택 카드로 정렬 유지
          const targetIdx = this.findNearestUndrawnCardIndex(this.wheelRotationDeg);
          this.animateWheelToIndex(targetIdx, 120);
        }
      };

      this.wheelStage.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        try {
          this.wheelStage.setPointerCapture(e.pointerId);
        } catch {}
        onWheelStart(e.clientX, e.clientY, e.pointerId);
      });
      this.wheelStage.addEventListener("pointermove", (e) => {
        if (activePointerId !== null && e.pointerId !== activePointerId) return;
        onWheelMove(e.clientX, e.clientY, e);
      });
      this.wheelStage.addEventListener("pointerup", (e) => {
        try {
          this.wheelStage.releasePointerCapture(e.pointerId);
        } catch {}
        onWheelEnd();
      });
      this.wheelStage.addEventListener("pointercancel", () => onWheelEnd());

      this.wheelStage.addEventListener("touchstart", (e) => {
        if (this._wheelDragging) return;
        if (e.touches && e.touches[0]) {
          onWheelStart(e.touches[0].clientX, e.touches[0].clientY, null);
        }
      }, { passive: true });
      this.wheelStage.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) {
          onWheelMove(e.touches[0].clientX, e.touches[0].clientY, e);
        }
      }, { passive: false });
      this.wheelStage.addEventListener("touchend", () => onWheelEnd(), { passive: true });
      this.wheelStage.addEventListener("touchcancel", () => onWheelEnd(), { passive: true });
    }

    // 풀이 화면 탭 전환 (🃏 선택한 카드 해석 / 🌌 종합 풀이 · 조언 / 💬 추가 질문)
    if (this.readingMobileTabs) {
      this.readingMobileTabs.querySelectorAll(".reading-tab-btn").forEach(tabBtn => {
        tabBtn.addEventListener("click", () => {
          this.sound.unlock();
          this.sound.play("tap", 0.35);
          const tab = tabBtn.dataset.readingTab || "card";
          this.setReadingTab(tab);
        });
      });
    }

    // 로고 클릭 -> 셔플 중이면 취소 후 홈으로
    const logoArea = document.querySelector(".logo-area");
    if (logoArea) {
      logoArea.addEventListener("click", () => {
        if (this.isShuffling) {
          this.cancelActiveShuffle();
        }
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.showCategoryScreen();
      });
      logoArea.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (this.isShuffling) {
            this.cancelActiveShuffle();
          }
          this.sound.unlock();
          this.sound.play("tap", 0.4);
          this.showCategoryScreen();
        }
      });
    }

    // 78장 카드 도감 모달 열기/닫기
    const openCatalog = () => {
      this.sound.unlock();
      this.sound.play("tap", 0.4);
      this.renderCatalog();
      if (this.modalCatalog) {
        this.modalCatalog.classList.remove("hidden");
        this.modalCatalog.setAttribute("aria-hidden", "false");
        const body = this.modalCatalog.querySelector(".guidebook-body");
        if (body) body.scrollTop = 0;
      }
      this.syncModalBodyLock();
    };

    const closeCatalog = () => {
      this.sound.unlock();
      this.sound.play("tap", 0.4);
      if (this.modalCatalog) {
        this.modalCatalog.classList.add("hidden");
        this.modalCatalog.setAttribute("aria-hidden", "true");
      }
      this.syncModalBodyLock();
    };

    if (this.btnCatalogModal) this.btnCatalogModal.addEventListener("click", openCatalog);
    if (this.btnCatalogClose) this.btnCatalogClose.addEventListener("click", closeCatalog);
    if (this.btnCatalogConfirm) this.btnCatalogConfirm.addEventListener("click", closeCatalog);
    if (this.modalCatalog) {
      this.modalCatalog.addEventListener("click", (e) => {
        if (e.target === this.modalCatalog) closeCatalog();
      });
    }
    if (this.catalogSearchInput) {
      this.catalogSearchInput.addEventListener("input", () => this.renderCatalog());
    }
    document.querySelectorAll(".catalog-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.35);
        this.catalogFilter = btn.dataset.suit || "all";
        document.querySelectorAll(".catalog-filter-btn").forEach(b => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        this.renderCatalog();
      });
    });

    // 타로 해석 가이드북 모달 열기/닫기
    const btnGuideModal = document.getElementById("btn-guide-modal");
    const modalGuidebook = document.getElementById("modal-guidebook");
    const btnGuideClose = document.getElementById("btn-guide-close");
    const btnGuideConfirm = document.getElementById("btn-guide-confirm");

    const openGuidebook = () => {
      this.sound.unlock();
      this.sound.play("tap", 0.4);
      if (modalGuidebook) {
        modalGuidebook.classList.remove("hidden");
        modalGuidebook.setAttribute("aria-hidden", "false");
        const body = modalGuidebook.querySelector(".guidebook-body");
        if (body) body.scrollTop = 0;
      }
      this.syncModalBodyLock();
    };

    const closeGuidebook = () => {
      this.sound.unlock();
      this.sound.play("tap", 0.4);
      if (modalGuidebook) {
        modalGuidebook.classList.add("hidden");
        modalGuidebook.setAttribute("aria-hidden", "true");
      }
      this.syncModalBodyLock();
    };

    if (btnGuideModal) btnGuideModal.addEventListener("click", openGuidebook);
    if (btnGuideClose) btnGuideClose.addEventListener("click", closeGuidebook);
    if (btnGuideConfirm) btnGuideConfirm.addEventListener("click", closeGuidebook);
    if (modalGuidebook) {
      modalGuidebook.addEventListener("click", (e) => {
        if (e.target === modalGuidebook) closeGuidebook();
      });
    }

    // ESC 키로 열린 모달 닫기
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (this.modalCatalog && !this.modalCatalog.classList.contains("hidden")) {
          closeCatalog();
        }
        if (modalGuidebook && !modalGuidebook.classList.contains("hidden")) {
          closeGuidebook();
        }
        if (this.keywordModal && this.keywordModal.classList.contains("active")) {
          this.closeCardKeywordModal();
        }
      }
    });

    // 배열 선택 변경 이벤트 (질문별 1장 배정 모드 토글)
    if (this.spreadSelect) {
      this.spreadSelect.addEventListener("change", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.35);
        const val = this.spreadSelect.value;
        if (this.multiQuestionBuilder) {
          if (val === "per_question") {
            this.multiQuestionBuilder.classList.remove("hidden");
          } else {
            this.multiQuestionBuilder.classList.add("hidden");
          }
        }
      });
    }

    if (this.reverseCheckbox) {
      this.reverseCheckbox.addEventListener("change", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.35);
      });
    }

    // 질문별 1장 배정 칸 추가 버튼 (최대 5개)
    if (this.btnAddSubquestion && this.multiQuestionInputs) {
      this.btnAddSubquestion.addEventListener("click", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        const rows = this.multiQuestionInputs.querySelectorAll(".multi-q-row");
        if (rows.length >= 5) return;
        const nextIdx = rows.length;
        const row = document.createElement("div");
        row.className = "multi-q-row";
        row.innerHTML = `
          <span class="multi-q-badge">${nextIdx + 1}번째 카드 질문</span>
          <input type="text" class="multi-q-input" data-q-index="${nextIdx}" placeholder="${nextIdx + 1}번째 카드에 배정할 질문을 입력하세요 (선택)" maxlength="250">
        `;
        this.multiQuestionInputs.appendChild(row);
      });
    }

    // 질문 폼 제출 / "카드 섞기 ✦" 버튼
    const handleCustomStart = (e) => {
      if (e) e.preventDefault();
      if (this.isShuffling) return;

      this.sound.unlock();
      const spreadMode = this.spreadSelect ? this.spreadSelect.value : "5";
      let mainQuery = this.customTopicInput ? this.customTopicInput.value.trim() : "";
      let subQuestions = [];

      if (spreadMode === "per_question" && this.multiQuestionInputs) {
        subQuestions = Array.from(this.multiQuestionInputs.querySelectorAll(".multi-q-input"))
          .map(inp => inp.value.trim())
          .filter(Boolean);
        if (subQuestions.length === 0 && mainQuery) {
          subQuestions = [mainQuery];
        }
        if (subQuestions.length > 0 && !mainQuery) {
          mainQuery = subQuestions.join(" / ");
        }
      }

      if (!mainQuery && subQuestions.length === 0) {
        this.sound.play("tap", 0.4);
        if (this.customTopicInput) this.customTopicInput.focus();
        this.setStatusText("먼저 궁금한 내용을 적어주세요.", true);
        return;
      }

      this.startReadingForCategory("custom", mainQuery, subQuestions);
    };

    if (this.questionForm) {
      this.questionForm.addEventListener("submit", handleCustomStart);
    } else if (this.btnCustomStart) {
      this.btnCustomStart.addEventListener("click", handleCustomStart);
    }

    // 추천 질문 태그 클릭 시 입력창 자동 완성
    document.querySelectorAll(".quick-tag-btn").forEach(tagBtn => {
      tagBtn.addEventListener("click", () => {
        if (this.isShuffling) return;
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        const q = tagBtn.dataset.question || tagBtn.dataset.query || "";
        if (this.customTopicInput) {
          this.customTopicInput.value = q;
          this.customTopicInput.focus();
        }
        this.setStatusText("추천 질문을 입력했어요. '카드 섞기 ✦'를 눌러주세요.", false);
      });
    });

    // 상담 방식(카드 소통 / YES or NO) 및 5대 운세 테마 선택 버튼
    document.querySelectorAll(".category-card-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (this.isShuffling) return;
        const catKey = btn.dataset.category;
        this.sound.unlock();

        if (catKey === "chat") {
          this.sound.play("tap", 0.4);
          document.querySelectorAll(".tl-mode").forEach(m => m.setAttribute("aria-pressed", String(m === btn)));
          const prefill = this.customTopicInput ? this.customTopicInput.value.trim() : "";
          this.openCardChatMode(prefill);
        } else if (catKey === "yesno") {
          this.sound.play("tap", 0.4);
          document.querySelectorAll(".tl-mode").forEach(m => m.setAttribute("aria-pressed", String(m === btn)));
          const prefill = this.customTopicInput ? this.customTopicInput.value.trim() : "";
          this.openYesNoMode(prefill);
        } else {
          // 5대 운세 테마: aria-pressed 상태 갱신 후 바로 4단계 셔플 연출 시작 (shuffle.mp3만 단독 재생하여 tap과 겹치지 않음)
          this.selectedTheme = catKey;
          document.querySelectorAll(".theme-card-btn").forEach(t => t.setAttribute("aria-pressed", String(t === btn)));
          document.querySelectorAll(".tl-mode").forEach(m => m.setAttribute("aria-pressed", "false"));
          const customQ = this.customTopicInput ? this.customTopicInput.value.trim() : "";
          this.startReadingForCategory(catKey, customQ);
        }
      });
    });

    // 뽑기 화면 액션 버튼 ("카드 해석 보기 ✦", "다시 섞기", "질문 다시 적기")
    if (this.btnGoReading) {
      this.btnGoReading.addEventListener("click", () => {
        if (this.isShuffling) return;
        if (this.drawnCards.length !== this.maxDrawCount) return;
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.openInterpretationScreen();
      });
    }

    if (this.btnDrawReshuffle) {
      this.btnDrawReshuffle.addEventListener("click", () => {
        if (this.isShuffling) return;
        this.sound.unlock();
        this.startReadingForCategory(this.currentCategory, this.userCustomQuestion, this.perCardQuestions);
      });
    }

    if (this.btnDrawHome) {
      this.btnDrawHome.addEventListener("click", () => {
        if (this.isShuffling) {
          this.cancelActiveShuffle();
        }
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.showCategoryScreen();
      });
    }

    // 키워드 모달 창 닫기 및 확인 이벤트
    if (this.btnKeywordClose) {
      this.btnKeywordClose.addEventListener("click", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.closeCardKeywordModal();
      });
    }
    if (this.btnKeywordConfirm) {
      this.btnKeywordConfirm.addEventListener("click", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.closeCardKeywordModal();
      });
    }
    if (this.keywordModal) {
      this.keywordModal.addEventListener("click", (e) => {
        if (e.target === this.keywordModal) {
          this.sound.unlock();
          this.sound.play("tap", 0.4);
          this.closeCardKeywordModal();
        }
      });
    }

    // 종합 해석 화면: 추가 질문 폼 & 추천 칩 & 다시 해석하기 버튼 (로컬 해석 방식)
    if (this.followForm) {
      this.followForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!this.followInput) return;
        const val = this.followInput.value.trim();
        if (!val) {
          this.followInput.focus();
          return;
        }
        this.handleLocalFollowup(val);
      });
    }

    document.querySelectorAll(".followup-chip-btn").forEach(chip => {
      chip.addEventListener("click", () => {
        const q = chip.dataset.followup || "";
        if (this.followInput) {
          this.followInput.value = q;
        }
        if (q) {
          this.handleLocalFollowup(q);
        }
      });
    });

    if (this.btnRetryAi) {
      this.btnRetryAi.addEventListener("click", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.renderLocalComprehensiveReading(true);
      });
    }

    // [기능 1] 카드 소통 (실시간 1:1 상담) 이벤트 바인딩
    if (this.chatInputForm) {
      this.chatInputForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = this.chatUserInput ? this.chatUserInput.value : "";
        this.handleChatSubmit(text);
      });
    }

    if (this.btnChatBack) {
      this.btnChatBack.addEventListener("click", () => {
        if (this.isChatProcessing) return;
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.showCategoryScreen();
      });
    }

    if (this.btnChatReset) {
      this.btnChatReset.addEventListener("click", () => {
        if (this.isChatProcessing) return;
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.resetChatMode();
      });
    }

    if (this.btnChatNewCard) {
      this.btnChatNewCard.addEventListener("click", () => {
        if (this.isChatProcessing) return;
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.chatActiveCard = null;
        this.updateChatActiveCardBar();

        const noticeRow = document.createElement("div");
        noticeRow.className = "chat-row master";
        noticeRow.innerHTML = `
          <div class="chat-avatar">🔮</div>
          <div class="chat-bubble">
            <div class="chat-narrative-bubble">
              <p class="chat-lead">🃏 새로운 카드를 뽑을 준비가 되었습니다. 다음 질문을 입력하시면 새 카드를 추첨하여 풀이해 드립니다.</p>
            </div>
          </div>
        `;
        if (this.chatMessagesContainer) {
          this.chatMessagesContainer.appendChild(noticeRow);
          this.scrollChatToBottom();
        }
      });
    }

    document.querySelectorAll(".chat-quick-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (this.isChatProcessing) return;
        const msg = btn.dataset.msg;
        if (this.chatUserInput) {
          this.chatUserInput.value = msg;
        }
        this.handleChatSubmit(msg);
      });
    });

    // [기능 2] YES or NO 타로 모드 이벤트 바인딩
    if (this.btnYesNoBack) {
      this.btnYesNoBack.addEventListener("click", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.showCategoryScreen();
      });
    }
    if (this.btnYesNoHome) {
      this.btnYesNoHome.addEventListener("click", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.showCategoryScreen();
      });
    }
    if (this.btnYesNoShuffle) {
      this.btnYesNoShuffle.addEventListener("click", () => {
        this.sound.unlock();
        this.setupYesNoRound(true);
      });
    }
    if (this.btnYesNoRetry) {
      this.btnYesNoRetry.addEventListener("click", () => {
        this.sound.unlock();
        this.setupYesNoRound(true);
      });
    }

    document.querySelectorAll(".yesno-card-wrapper").forEach(wrap => {
      wrap.addEventListener("click", () => {
        const idx = parseInt(wrap.dataset.cardIdx, 10);
        this.handleYesNoCardSelect(idx);
      });
      wrap.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const idx = parseInt(wrap.dataset.cardIdx, 10);
          this.handleYesNoCardSelect(idx);
        }
      });
    });
  }

  // 3. 78장 카드 도감 렌더링 (글씨 포함 PNG 사용)
  renderCatalog() {
    if (!this.catalogGrid) return;
    const query = (this.catalogSearchInput ? this.catalogSearchInput.value : "").toLowerCase().trim();
    this.catalogGrid.replaceChildren();

    const filtered = TAROT_CARDS.filter(c => {
      const suitMatch = this.catalogFilter === "all" || c.suit === this.catalogFilter;
      if (!suitMatch) return false;
      if (!query) return true;
      const haystack = `${c.nameKo} ${c.legacyNameKo || ""} ${c.nameEn} ${c.coreUpright} ${c.coreReversed} ${c.upright} ${c.reversed}`.toLowerCase();
      return haystack.includes(query);
    });

    for (const c of filtered) {
      const item = document.createElement("article");
      item.className = "catalog-card";

      const img = new Image();
      img.loading = "lazy";
      img.src = TarotCardArt.getPngPath(c);
      img.alt = `${c.nameKo} (${c.nameEn}): ${c.coreUpright}`;

      const title = document.createElement("h3");
      title.textContent = c.nameKo;

      const en = document.createElement("span");
      en.className = "catalog-en";
      en.textContent = c.nameEn;

      const pUp = document.createElement("p");
      pUp.textContent = `정방향 · ${c.coreUpright}`;

      const pRev = document.createElement("p");
      pRev.textContent = `역방향 · ${c.coreReversed}`;

      const links = document.createElement("div");
      links.className = "catalog-card-links";

      const aPng = document.createElement("a");
      aPng.textContent = "글씨 포함 PNG ↗";
      aPng.href = TarotCardArt.getPngPath(c);
      aPng.target = "_blank";
      aPng.rel = "noopener";

      const aSvg = document.createElement("a");
      aSvg.textContent = "수정용 SVG ↗";
      aSvg.href = TarotCardArt.getSvgCardPath(c);
      aSvg.target = "_blank";
      aSvg.rel = "noopener";

      links.append(aPng, aSvg);
      item.append(img, title, en, pUp, pRev, links);
      this.catalogGrid.appendChild(item);
    }
  }

  // 입력 잠금/해제 헬퍼
  setInputLock(locked) {
    if (this.customTopicInput) this.customTopicInput.disabled = locked;
    if (this.btnCustomStart) this.btnCustomStart.disabled = locked;
    if (this.spreadSelect) this.spreadSelect.disabled = locked;
    if (this.reverseCheckbox) this.reverseCheckbox.disabled = locked;
    if (this.btnDrawReshuffle) this.btnDrawReshuffle.disabled = locked;
    if (this.btnDrawHome) this.btnDrawHome.disabled = locked;
    document.querySelectorAll(".category-card-btn, .quick-tag-btn, .multi-q-input").forEach(el => {
      el.disabled = locked;
    });
  }

  // 4. 화면 전환 유틸리티 (활성 화면만 레이아웃에 참여하고 비활성 화면은 높이/여백 0으로 완전 숨김)
  switchScreen(targetScreen) {
    document.body.classList.remove("keyboard-open");
    if (this.keywordModal && this.keywordModal.classList.contains("active")) {
      this.closeCardKeywordModal();
    }

    [
      this.screenCategory,
      this.screenShuffle,
      this.screenDraw,
      this.screenInterpretation,
      this.screenChat,
      this.screenYesNo
    ].forEach(s => {
      if (s && s !== targetScreen) {
        s.classList.remove("active");
        s.style.display = "none";
        s.setAttribute("aria-hidden", "true");
      }
    });

    if (targetScreen) {
      targetScreen.style.display = "flex";
      targetScreen.classList.add("active");
      targetScreen.setAttribute("aria-hidden", "false");
      try {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      } catch {}
      if (targetScreen !== this.screenCategory) {
        try {
          history.pushState({ screen: targetScreen.id }, "");
        } catch {}
      }
      this.saveSessionState();
    }
  }

  showCategoryScreen() {
    if (this.isShuffling) {
      this.cancelActiveShuffle();
    } else {
      this.sessionToken++;
      this.setInputLock(false);
    }
    this.hasOpenedInterpretation = false;
    this.switchScreen(this.screenCategory);
    this.currentCategory = null;
    this.drawnCards = [];
    this.readingHistory = [];
  }

  // ==========================================================================
  // [기능 1] 카드 소통 모드 (1:1 실시간 타로 마스터 채팅 상담)
  // ==========================================================================
  openCardChatMode(prefillQuestion = "") {
    if (this.isShuffling) {
      this.cancelActiveShuffle();
    }
    this.switchScreen(this.screenChat);
    this.resetChatMode();
    if (this.chatUserInput) {
      if (prefillQuestion) {
        this.chatUserInput.value = prefillQuestion;
      }
      setTimeout(() => this.chatUserInput.focus(), 200);
    }
  }

  updateChatActiveCardBar() {
    if (!this.chatActiveCardBar) return;
    if (!this.chatActiveCard) {
      this.chatActiveCardBar.classList.add("hidden");
      this.chatActiveCardBar.innerHTML = "";
      return;
    }
    const { card, isReversed } = this.chatActiveCard;
    const dirText = isReversed ? "역방향" : "정방향";
    const coreMeaning = isReversed ? card.coreReversed : card.coreUpright;
    this.chatActiveCardBar.classList.remove("hidden");
    this.chatActiveCardBar.innerHTML = `
      <span>✦ 현재 상담 유지 카드: <strong style="color:var(--gold-bright);">${card.nameKo} (${card.nameEn}) · ${dirText}</strong> — ${coreMeaning}</span>
      <span style="color:#94a3b8; font-size:0.78rem;">추가 질문은 이 카드를 유지하여 답합니다. 카드를 바꾸려면 상단의 '🃏 새 카드 뽑기'를 눌러주세요.</span>
    `;
  }

  resetChatMode() {
    this.chatHistory = [];
    this.chatActiveCard = null;
    this.isChatProcessing = false;
    this.updateChatActiveCardBar();

    if (this.chatMessagesContainer) {
      this.chatMessagesContainer.innerHTML = "";

      const welcomeBubble = document.createElement("div");
      welcomeBubble.className = "chat-row master";
      welcomeBubble.innerHTML = `
        <div class="chat-avatar">🔮</div>
        <div class="chat-bubble">
          <div class="chat-narrative-bubble">
            <p class="chat-lead">별빛과 78장의 타로가 숨 쉬는 실시간 1:1 상담실에 오신 것을 환영합니다.</p>
            <div class="chat-card-insight">
              마음속에 품고 계신 고민이나 궁금한 점(연애, 진로, 시험, 인간관계 등)을 아래 채팅창에 편하게 적어주세요.<br><br>
              첫 질문에 운명의 카드를 <strong>1장 추첨</strong>하여 조언을 전해 드리며, 이어지는 <strong>추가 질문에는 다시 뽑기를 누르기 전까지 뽑은 카드와 상담 맥락을 그대로 유지</strong>하여 깊이 있게 답해 드립니다.
            </div>
            <div class="chat-followup-prompt">
              <span>💬 아래 추천 질문 칩을 누르거나, 궁금한 것을 직접 채팅창에 입력해 보세요.</span>
            </div>
          </div>
        </div>
      `;
      this.chatMessagesContainer.appendChild(welcomeBubble);
    }
    if (this.chatUserInput) {
      this.chatUserInput.value = "";
    }
  }

  handleChatSubmit(userText) {
    if (!userText || !userText.trim()) return;
    if (this.isChatProcessing) return;
    this.isChatProcessing = true;

    const query = userText.trim();
    if (this.chatUserInput) {
      this.chatUserInput.value = "";
    }
    if (this.btnChatSend) this.btnChatSend.disabled = true;

    this.sound.unlock();

    // 1. 사용자 메시지 말풍선 추가
    const userRow = document.createElement("div");
    userRow.className = "chat-row user";
    userRow.innerHTML = `
      <div class="chat-avatar">👤</div>
      <div class="chat-bubble">${this.escapeHTML(query)}</div>
    `;
    this.chatMessagesContainer.appendChild(userRow);
    this.scrollChatToBottom();

    // 2. 기존 카드 유지 여부 확인
    let isFollowupTurn = false;
    if (!this.chatActiveCard) {
      const randomCard = TAROT_CARDS[this.randomInt(TAROT_CARDS.length)];
      const includeRev = this.reverseCheckbox ? this.reverseCheckbox.checked : true;
      const isReversed = includeRev ? this.randomInt(2) === 1 : false;
      this.chatActiveCard = {
        card: randomCard,
        isReversed,
        initialQuestion: query
      };
      isFollowupTurn = false;
      this.sound.play("flip", 0.8);
    } else {
      isFollowupTurn = true;
      this.sound.play("select", 0.35);
    }

    this.updateChatActiveCardBar();

    const { card: activeCard, isReversed } = this.chatActiveCard;
    const dirText = isReversed ? "역방향" : "정방향";
    const coreMeaning = isReversed ? activeCard.coreReversed : activeCard.coreUpright;
    const visualDesc = TarotInterpreter.getCardVisualDescription(activeCard);

    // 3. 타이핑 인디케이터 말풍선 표시
    const typingRow = document.createElement("div");
    typingRow.className = "chat-row master";
    typingRow.id = "chat-typing-row";
    typingRow.innerHTML = `
      <div class="chat-avatar">🔮</div>
      <div class="chat-bubble chat-typing-bubble">
        <div class="chat-typing-indicator">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span style="font-size:0.82rem; color:#fde047; margin-left:6px;">
            ${isFollowupTurn ? `유지된 카드(${activeCard.nameKo} · ${dirText})로 이어지는 해석을 준비하는 중...` : "타로 마스터가 운명의 카드를 뽑아 해석하는 중..."}
          </span>
        </div>
      </div>
    `;
    this.chatMessagesContainer.appendChild(typingRow);
    this.scrollChatToBottom();

    setTimeout(() => {
      const consultationHTML = TarotInterpreter.getSingleCardConsultation(
        activeCard,
        isReversed,
        query,
        this.chatHistory
      );

      typingRow.remove();

      const cardFrontHTML = this.getCardFrontHTML(activeCard, isReversed, false);
      const masterRow = document.createElement("div");
      masterRow.className = "chat-row master";
      masterRow.innerHTML = `
        <div class="chat-avatar">🔮</div>
        <div class="chat-bubble">
          <div class="chat-card-embed-box">
            <div class="chat-card-embed-visual">
              <div class="tarot-card" style="width:148px; height:236px; box-shadow:0 8px 24px rgba(0,0,0,0.8);">
                <div class="card-inner flipped ${isReversed ? "is-reversed" : ""}">
                  <div class="card-face card-front">
                    ${cardFrontHTML}
                  </div>
                </div>
              </div>
            </div>
            <div class="chat-card-embed-info">
              <span class="chat-card-title-text">${activeCard.nameKo} (${activeCard.nameEn}) · ${dirText}</span>
              <span class="chat-card-keywords-text">핵심 의미: ${coreMeaning} · 상징: ${visualDesc}</span>
              ${isFollowupTurn ? `<span style="font-size:0.74rem; color:#86efac;">✦ 기존 카드 유지 (추가 질문 해석)</span>` : ""}
            </div>
          </div>
          ${consultationHTML}
        </div>
      `;

      this.chatMessagesContainer.appendChild(masterRow);
      this.sound.play("reveal", 0.45);
      this.scrollChatToBottom();

      this.chatHistory.push({ role: "user", text: query });
      this.chatHistory.push({ role: "assistant", card: activeCard, isReversed, text: query });

      this.isChatProcessing = false;
      if (this.btnChatSend) this.btnChatSend.disabled = false;
      if (this.chatUserInput) {
        this.chatUserInput.focus();
      }
    }, 450);
  }

  scrollChatToBottom() {
    if (this.chatMessagesContainer) {
      setTimeout(() => {
        this.chatMessagesContainer.scrollTo({
          top: this.chatMessagesContainer.scrollHeight,
          behavior: "smooth"
        });
      }, 50);
    }
  }

  escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // ==========================================================================
  // [기능 2] YES or NO 타로 모드 (선택 장애 양자택일)
  // ==========================================================================
  openYesNoMode(prefillQuestion = "") {
    if (this.isShuffling) {
      this.cancelActiveShuffle();
    }
    this.switchScreen(this.screenYesNo);
    if (this.yesnoQuestionInput && prefillQuestion) {
      this.yesnoQuestionInput.value = prefillQuestion;
    }
    this.setupYesNoRound(false);
  }

  setupYesNoRound(playAudio = false) {
    this.yesnoSelected = false;

    if (this.yesnoResultPanel) {
      this.yesnoResultPanel.classList.add("hidden");
    }
    if (this.yesnoResultContent) {
      this.yesnoResultContent.innerHTML = "";
    }

    const badge = document.getElementById("yesno-instruction-badge");
    if (badge) {
      badge.innerHTML = `<span>🃏 카드를 셔플하는 중입니다... 잠시만 기다려 주세요 🔮</span>`;
    }

    if (playAudio) {
      this.sound.play("shuffle", 0.8);
    }

    if (this.yesnoCardsGrid) {
      this.yesnoCardsGrid.classList.add("shuffling");
    }

    [0, 1].forEach(idx => {
      const cardWrap = document.getElementById(`yesno-card-${idx}`);
      const cardInner = document.getElementById(`yesno-inner-${idx}`);
      if (cardWrap) {
        cardWrap.classList.remove("selected-yes", "selected-no", "dimmed", "disabled");
      }
      if (cardInner) {
        cardInner.classList.remove("flipped", "is-reversed");
      }
    });

    const { cards, isYesLeft } = TarotInterpreter.getYesNoCards(
      this.yesnoLastSide,
      this.yesnoStreakCount
    );

    const currentSide = isYesLeft ? "left" : "right";
    if (this.yesnoLastSide === currentSide) {
      this.yesnoStreakCount += 1;
    } else {
      this.yesnoLastSide = currentSide;
      this.yesnoStreakCount = 1;
    }

    this.yesnoData = { cards, isYesLeft };

    setTimeout(() => {
      if (this.yesnoCardsGrid) {
        this.yesnoCardsGrid.classList.remove("shuffling");
      }

      if (badge) {
        badge.innerHTML = `<span>👇 마음을 비우고 둘 중 한 장의 카드를 선택하세요 👇</span>`;
      }

      [0, 1].forEach(idx => {
        const cardBack = document.getElementById(`yesno-back-${idx}`);
        const cardFront = document.getElementById(`yesno-front-${idx}`);

        if (cardBack) {
          cardBack.innerHTML = this.getCardBackHTML();
        }
        if (cardFront) {
          cardFront.innerHTML = this.getCardFrontHTML(cards[idx].card, cards[idx].isReversed, false);
        }
      });
    }, 420);
  }

  handleYesNoCardSelect(selectedIdx) {
    if (this.yesnoSelected || !this.yesnoData) return;
    this.yesnoSelected = true;

    const selectedItem = this.yesnoData.cards[selectedIdx];
    const otherIdx = selectedIdx === 0 ? 1 : 0;

    this.sound.unlock();
    this.sound.play("flip", 0.8);

    const selectedWrap = document.getElementById(`yesno-card-${selectedIdx}`);
    const selectedInner = document.getElementById(`yesno-inner-${selectedIdx}`);
    const otherWrap = document.getElementById(`yesno-card-${otherIdx}`);
    const otherInner = document.getElementById(`yesno-inner-${otherIdx}`);

    if (selectedInner) {
      selectedInner.classList.add("flipped");
    }
    if (selectedWrap) {
      selectedWrap.classList.add(selectedItem.isYes ? "selected-yes" : "selected-no");
      selectedWrap.classList.add("disabled");
    }

    const badge = document.getElementById("yesno-instruction-badge");
    if (badge) {
      if (selectedItem.isYes) {
        badge.innerHTML = `<span style="color:#86efac; font-weight:800;">🟢 당신의 선택은 [YES (긍정)] 카드를 뽑았습니다!</span>`;
      } else {
        badge.innerHTML = `<span style="color:#fca5a5; font-weight:800;">🔴 당신의 선택은 [NO (신중/점검)] 카드를 뽑았습니다!</span>`;
      }
    }

    setTimeout(() => {
      if (otherInner) {
        otherInner.classList.add("flipped");
      }
      if (otherWrap) {
        otherWrap.classList.add("dimmed", "disabled");
      }
    }, 400);

    setTimeout(() => {
      const question = this.yesnoQuestionInput ? this.yesnoQuestionInput.value.trim() : "";
      const resultHTML = TarotInterpreter.getYesNoDetailedInterpretation(selectedItem, question);

      if (this.yesnoResultContent) {
        this.yesnoResultContent.innerHTML = resultHTML;
      }
      if (this.yesnoResultPanel) {
        this.yesnoResultPanel.classList.remove("hidden");
        this.yesnoResultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      this.sound.play("reveal", 0.5);
    }, 650);
  }

  // ==========================================================================
  // 운세 프로세스 시작 & TarotShuffle 4단계 셔플 연출
  // - 묶음 분리 → 한 장씩 교차 → 묶음 교환 → 모아 펼치기 완료 후에만 카드 선택 화면으로 전환
  // - 취소 시에는 효과음/애니메이션을 정리하고 질문을 보존하며 선택 화면을 열지 않음
  // ==========================================================================
  async startReadingForCategory(categoryKey, customQuestion = "", perCardQuestions = []) {
    if (this.isShuffling || (this.shuffleController && this.shuffleController.busy)) return;

    const currentToken = ++this.sessionToken;
    this.currentCategory = categoryKey;
    this.drawnCards = [];
    this.readingHistory = [];
    this.hasOpenedInterpretation = false;
    this.includeReversed = this.reverseCheckbox ? this.reverseCheckbox.checked : true;

    const defaultCategoryQuestions = {
      daily: "오늘 하루 나를 둘러싼 전반적인 운세 흐름과 실천 조언이 궁금해요.",
      love: "현재 나의 연애와 관계 흐름, 그리고 서로를 위해 필요한 조언이 궁금해요.",
      study: "지금 준비하는 학업이나 시험에서 집중할 점과 성취 흐름이 궁금해요.",
      wealth: "현재 나의 금전·재물 흐름과 주의할 리스크, 재정 관리 조언이 궁금해요.",
      health: "지금 나의 몸과 마음의 활력 상태와 회복을 위한 조언이 궁금해요."
    };

    const spreadMode = this.spreadSelect ? this.spreadSelect.value : "5";
    this.perCardQuestions = Array.isArray(perCardQuestions) ? perCardQuestions.filter(Boolean) : [];

    if (categoryKey === "custom" && this.perCardQuestions.length === 0 && customQuestion.includes("\n")) {
      const lines = customQuestion.split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 5);
      if (lines.length >= 2) {
        this.perCardQuestions = lines;
      }
    }

    this.userCustomQuestion =
      customQuestion.trim() ||
      defaultCategoryQuestions[categoryKey] ||
      "앞으로 펼쳐질 흐름과 나에게 필요한 조언이 궁금해요.";

    let catData = READING_CATEGORIES[categoryKey];
    if (!catData || categoryKey === "custom") {
      const intent = TarotInterpreter.analyzeTopicIntent(this.userCustomQuestion);
      let dynamicPositions;

      if (this.perCardQuestions.length > 0) {
        this.maxDrawCount = Math.min(5, Math.max(1, this.perCardQuestions.length));
        dynamicPositions = this.perCardQuestions.slice(0, this.maxDrawCount).map((q, idx) => ({
          name: `질문 ${idx + 1}`,
          desc: q,
          assignedQuestion: q
        }));
      } else {
        const count = [1, 2, 3, 4, 5].includes(Number(spreadMode)) ? Number(spreadMode) : 5;
        this.maxDrawCount = count;
        if (count === 5) {
          dynamicPositions = TarotInterpreter.getDynamicPositions(intent, this.userCustomQuestion);
        } else {
          const fallbackPresets = {
            1: [{ name: "핵심 조언", desc: "질문에 대한 중심 조언" }],
            2: [
              { name: "현재 상태", desc: "질문을 둘러싼 현재 에너지" },
              { name: "나아갈 방향", desc: "선택과 실천을 위한 조언" }
            ],
            3: [
              { name: "현재 상황", desc: "지금 마주한 흐름" },
              { name: "핵심 변수", desc: "주목해야 할 내·외면의 영향" },
              { name: "실천 조언", desc: "앞으로의 방향과 조언" }
            ],
            4: [
              { name: "현재 상황", desc: "지금 마주한 흐름" },
              { name: "내면과 배경", desc: "마음속 영향과 원인" },
              { name: "주의할 점", desc: "균형 있게 살펴야 할 변수" },
              { name: "실천 조언", desc: "나아갈 방향과 해결책" }
            ]
          };
          dynamicPositions = (window.SPREAD_PRESETS && window.SPREAD_PRESETS[count]) || fallbackPresets[count] || fallbackPresets[1];
        }
      }

      catData = {
        id: "custom",
        title: `‘${this.userCustomQuestion}’`,
        icon: intent.icon,
        badge: this.perCardQuestions.length > 0 ? `질문별 1장 맞춤 배정 (${this.maxDrawCount}장)` : intent.badge,
        positions: dynamicPositions
      };
      this.customCatData = catData;
    } else {
      this.maxDrawCount = 5;
      this.customCatData = null;
    }

    // 1. 기존 추첨 로직으로 78장 덱 1회 셔플 (연출 때문에 재추첨하지 않으며 sessionToken을 변경하지 않음)
    this.prepareShuffledDeck();

    // 2. 섞는 동안 입력 및 선택 잠금
    this.isShuffling = true;
    this.setInputLock(true);
    if (this.btnGoReading) this.btnGoReading.disabled = true;
    this.setStatusText("카드를 섞고 있어요…", false);

    let completed = false;
    let shuffleError = null;
    try {
      if (this.shuffleController && typeof this.shuffleController.play === "function") {
        completed = await this.shuffleController.play();
      } else {
        completed = true;
      }
    } catch (err) {
      shuffleError = err;
      console.error("[TarotShuffle Error]", err);
    } finally {
      if (currentToken === this.sessionToken) {
        this.isShuffling = false;
        this.setInputLock(false);
      }
    }

    // 오류 발생 시 취소로 처리하지 않고 로그 및 재시도 안내 표시
    if (shuffleError) {
      this.setStatusText("카드 연출을 시작하지 못했어요. 다시 시도해 주세요.", true);
      return;
    }

    // 사용자가 명시적으로 취소했거나 다른 세션으로 전환된 경우에만 선택 화면을 열지 않음
    if (!completed || currentToken !== this.sessionToken) {
      this.setStatusText("섞기를 취소했어요. 질문은 그대로 남아 있어요.", false);
      return;
    }

    // 3. 모션이 정상 완료된 뒤에만 카드 선택 화면 열기 (단 1회 전환)
    this.setStatusText("준비됐어요. 마음이 가는 카드를 골라주세요.", false);
    this.openDrawScreen();
  }

  prepareShuffledDeck() {
    const rawDeck = TAROT_CARDS.map(c => ({
      card: c,
      isReversed: this.includeReversed ? (this.randomInt(2) === 1) : false,
      drawn: false
    }));

    for (let i = rawDeck.length - 1; i > 0; i--) {
      const j = this.randomInt(i + 1);
      [rawDeck[i], rawDeck[j]] = [rawDeck[j], rawDeck[i]];
    }

    this.deck = rawDeck;
  }

  // ==========================================================================
  // 78장 펼치기 & 직접 선택 & 뒤집기 화면
  // - PC: 78장 곡선 부채꼴 스프레드
  // - 모바일 세로: 78장 방사형 원형 회전 덱(#mobile-wheel-deck) + 12시 방향 선택 후보 + 공통 미니 카드 슬롯
  // ==========================================================================
  openDrawScreen() {
    this.stopWheelAnimation();
    this._isConfirmingDraw = false;
    this._wheelDragging = false;
    this._suppressNextWheelTap = false;
    document.querySelectorAll(".wheel-flying-card").forEach(el => el.remove());

    this.switchScreen(this.screenDraw);
    const catData = this.customCatData || READING_CATEGORIES[this.currentCategory];

    if (this.themeTitleTag && catData) {
      this.themeTitleTag.innerHTML = `<span>${catData.icon}</span> <span>${this.escapeHTML(catData.title)}</span>`;
    }

    this.updateWheelGeometry();
    this.renderTopSlots();
    this.render78ArcCards();
    this.renderMobileWheelDeck();
    this.updateRemainingCounter();

    setTimeout(() => {
      if (!this.isMobilePortraitMode() && this.spreadViewport && this.spreadArcStage) {
        const scrollTarget = (this.spreadArcStage.scrollWidth - this.spreadViewport.clientWidth) / 2;
        this.spreadViewport.scrollTo({ left: scrollTarget, behavior: "smooth" });
      }
    }, 150);
  }

  // 공통 작은 카드 컴포넌트 (선택 화면 슬롯 & 풀이 화면 카드 목록에서 동일하게 사용)
  // 순서: ① 순서 또는 배열 위치 -> ② 원본 비율(2:3) 카드 이미지 -> ③ 한글 카드 이름(2줄 고정 높이) -> ④ 정방향/역방향 표시
  buildUnifiedMiniCardHTML({
    slotIdx,
    posTitle,
    fullTitle = "",
    card = null,
    isReversed = false,
    isEmpty = false,
    isSelected = false
  }) {
    const orderNum = slotIdx + 1;
    const shortTitle = posTitle || `${orderNum}번째 카드`;
    const headerLabel = shortTitle.startsWith(`${orderNum}.`)
      ? shortTitle
      : `${orderNum}. ${shortTitle}`;
    const tooltipTitle = fullTitle || headerLabel;

    if (isEmpty || !card) {
      return `
        <div class="unified-mini-card is-empty-slot" data-slot-idx="${slotIdx}">
          <div class="umc-pos-label" title="${this.escapeHTML(tooltipTitle)}">${this.escapeHTML(headerLabel)}</div>
          <div class="umc-art-frame is-empty-frame">
            <span class="umc-empty-num">${orderNum}</span>
            <span class="umc-empty-sub">선택 전</span>
          </div>
          <div class="umc-card-name is-empty-name">선택 전</div>
          <div class="umc-dir-row">
            <span class="umc-dir-badge is-empty-badge">선택 전</span>
          </div>
        </div>
      `;
    }

    const dirText = isReversed ? "역방향" : "정방향";
    const dirClass = isReversed ? "reversed" : "upright";
    const artPath = TarotCardArt.getArtPath(card);
    const nameKo = card.nameKo || card.name || "";

    return `
      <div class="unified-mini-card is-filled-slot ${isSelected ? "is-selected-umc" : ""}" data-slot-idx="${slotIdx}" data-card-id="${card.id}">
        <div class="umc-pos-label" title="${this.escapeHTML(tooltipTitle)}">${this.escapeHTML(headerLabel)}</div>
        <div class="umc-art-frame">
          <img class="umc-art-img ${isReversed ? "is-reversed-art" : ""}" src="${artPath}" alt="${this.escapeHTML(nameKo)}" draggable="false">
        </div>
        <div class="umc-card-name" title="${this.escapeHTML(nameKo)}">${this.escapeHTML(nameKo)}</div>
        <div class="umc-dir-row">
          <span class="umc-dir-badge ${dirClass}">${dirText}</span>
        </div>
      </div>
    `;
  }

  getShortSlotPositionTitle(pos, idx) {
    if (!pos) return `${idx + 1}번째 카드`;
    if (pos.assignedQuestion || (this.perCardQuestions && this.perCardQuestions[idx])) {
      return `질문 ${idx + 1}`;
    }
    return pos.name || `${idx + 1}번째 카드`;
  }

  renderTopSlots() {
    const catData = this.customCatData || READING_CATEGORIES[this.currentCategory];
    if (!this.drawnSlotsContainer || !catData) return;
    this.drawnSlotsContainer.innerHTML = "";
    this.drawnSlotsContainer.setAttribute("data-total-slots", String(this.maxDrawCount));

    const positions = catData.positions.slice(0, this.maxDrawCount);
    positions.forEach((pos, idx) => {
      const slotBox = document.createElement("div");
      slotBox.className = "slot-container";
      const shortPosTitle = this.getShortSlotPositionTitle(pos, idx);
      const fullTooltip = pos.assignedQuestion || pos.desc || pos.name || shortPosTitle;
      const pcLabelText = pos.assignedQuestion
        ? `${idx + 1}. ${pos.assignedQuestion.slice(0, 14)}${pos.assignedQuestion.length > 14 ? "…" : ""}`
        : `${idx + 1}. ${pos.name}`;

      slotBox.innerHTML = `
        <div class="slot-title" title="${this.escapeHTML(fullTooltip)}">${this.escapeHTML(pcLabelText)}</div>
        <div class="card-slot ${idx === 0 ? "active-slot" : ""}" id="slot-${idx}" data-index="${idx}">
          <span class="slot-placeholder-icon">${idx + 1}</span>
          ${this.buildUnifiedMiniCardHTML({
            slotIdx: idx,
            posTitle: shortPosTitle,
            fullTitle: fullTooltip,
            isEmpty: true
          })}
        </div>
      `;
      slotBox.addEventListener("click", () => {
        if (this.drawnCards[idx]) {
          this.showCardKeywordModal(this.drawnCards[idx]);
        }
      });
      this.drawnSlotsContainer.appendChild(slotBox);
    });
  }

  updateRemainingCounter() {
    const drawnCount = this.drawnCards.length;
    const totalCount = this.maxDrawCount;
    const remaining = Math.max(0, totalCount - drawnCount);
    const isMobileUI = this.isMobilePortraitMode();

    if (this.remainingCountEl) {
      if (isMobileUI) {
        this.remainingCountEl.innerHTML = `선택 <span class="count-highlight">${drawnCount} / ${totalCount}장</span>`;
      } else {
        if (remaining > 0) {
          this.remainingCountEl.innerHTML = `마음이 가는 카드를 골라주세요 · 남은 뽑기: <span class="count-highlight">${remaining}장</span> / ${totalCount}장 (${drawnCount} / ${totalCount})`;
        } else {
          this.remainingCountEl.innerHTML = `<span class="count-highlight" style="color:#86efac;">${totalCount}장 모두 선택 완료! 카드 해석을 확인해 보세요.</span>`;
        }
      }
    }

    if (this.drawnSectionTitle) {
      this.drawnSectionTitle.textContent = `선택한 카드 ${drawnCount} / ${totalCount}`;
    }
    if (this.drawnSectionSub) {
      this.drawnSectionSub.textContent =
        remaining > 0
          ? `남은 선택 ${remaining}장 · 카드를 탭하면 확대해 볼 수 있어요`
          : `모두 골랐어요! 아래 '풀이 보기 ✦'를 눌러주세요`;
    }

    if (this.wheelDeckGuide) {
      this.wheelDeckGuide.textContent =
        remaining > 0
          ? "카드를 돌려 맨 위의 카드를 골라 주세요."
          : "필요한 카드를 모두 뽑았어요. '풀이 보기 ✦'를 눌러주세요.";
    }

    const allPicked = drawnCount >= totalCount;
    if (this.btnGoReading) {
      this.btnGoReading.disabled = !allPicked;
      this.btnGoReading.classList.toggle("is-ready-to-read", allPicked);
    }
    if (this.btnGoReadingLabel) {
      this.btnGoReadingLabel.textContent = isMobileUI ? "풀이 보기 ✦" : "카드 해석 보기 ✦";
    }

    const currentActiveIdx = drawnCount;
    for (let i = 0; i < totalCount; i++) {
      const slotEl = document.getElementById(`slot-${i}`);
      if (slotEl) {
        slotEl.classList.toggle("active-slot", i === currentActiveIdx);
      }
    }

    this.updateWheelControlsAndCandidateUI();
  }

  // ==========================================================================
  // 모바일 세로 화면 전용: 78장 방사형 원형 회전 덱 (#mobile-wheel-deck)
  // - 78장의 카드 뒷면을 원둘레를 따라 일정 간격(360/78도) 방사형 배치
  // - 회전 중 DOM 재생성 없이 #wheel-rotor 단일 transform과 12시 후보 클래스만 갱신
  // - 12시 방향에 가장 가까운 미선택 카드가 후보가 되며, 원 위쪽에 똑바로 선 확대 뒷면 표시
  // - 뽑기 전 앞면/이름 절대 비공개, 선택된 카드는 원래 자리에서 빈 자리/흐린 표시로 유지
  // ==========================================================================
  updateWheelGeometry() {
    if (!this.mobileWheelDeck) return;
    const vw = typeof window !== "undefined" ? window.innerWidth : 390;
    const vh = typeof window !== "undefined" ? window.innerHeight : 844;
    const isShortScreen = vh <= 680;
    const isNarrowScreen = vw <= 372;

    let cardW = 28;
    let cardH = 42;
    let radius = 102;

    if (isShortScreen) {
      cardW = 23;
      cardH = 34.5;
      radius = 82;
    } else if (isNarrowScreen) {
      cardW = 25;
      cardH = 37.5;
      radius = 93;
    } else if (vw >= 405) {
      cardW = 29;
      cardH = 43.5;
      radius = 107;
    }

    // 휴대폰 화면 너비 안에 양옆(3시/9시)과 맨 위(12시 후보 상승분 포함) 카드가 절대 잘리지 않도록 반지름 안전 클램프
    const maxAllowedOuter = Math.max(196, Math.min(vw - 44, 316));
    const neededOuter = 2 * radius + cardH + 22;
    if (neededOuter > maxAllowedOuter) {
      radius = Math.max(74, Math.floor((maxAllowedOuter - cardH - 22) / 2));
    }
    const stageSize = Math.ceil(2 * radius + cardH + 22);

    this.mobileWheelDeck.style.setProperty("--wheel-card-w", `${cardW}px`);
    this.mobileWheelDeck.style.setProperty("--wheel-card-h", `${cardH}px`);
    this.mobileWheelDeck.style.setProperty("--wheel-radius", `${radius}px`);
    this.mobileWheelDeck.style.setProperty("--wheel-stage-size", `${stageSize}px`);
  }

  renderMobileWheelDeck() {
    if (!this.wheelRotor || !this.deck || this.deck.length === 0) return;
    this.stopWheelAnimation();
    this.updateWheelGeometry();
    this.wheelRotor.replaceChildren();
    this._wheelCardElements = [];

    const total = this.deck.length;
    const stepDeg = 360 / total;

    for (let idx = 0; idx < total; idx++) {
      const deckItem = this.deck[idx];
      const baseAngle = idx * stepDeg;
      const cardBtn = document.createElement("button");
      cardBtn.type = "button";
      cardBtn.className = "wheel-card-item";
      cardBtn.dataset.deckIndex = String(idx);
      cardBtn.dataset.cardId = deckItem && deckItem.card ? String(deckItem.card.id) : "";
      cardBtn.dataset.baseAngle = baseAngle.toFixed(4);
      cardBtn.style.setProperty("--card-angle", `${baseAngle.toFixed(4)}deg`);
      cardBtn.setAttribute("aria-label", `${idx + 1}번 타로 카드 뒷면`);

      cardBtn.innerHTML = `
        <span class="wheel-card-face">
          <img class="wheel-card-back-img" src="assets/card-back.webp" onerror="this.onerror=null;this.src='assets/card-back.png';" alt="" draggable="false">
        </span>
      `;

      // 회전이 멈추고 정렬된 상태에서 12시 방향 선택 후보 카드를 탭하면 뽑기 확정
      cardBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.isShuffling || this._isConfirmingDraw || this.drawnCards.length >= this.maxDrawCount) return;
        if (this._wheelDragging || this._suppressNextWheelTap || performance.now() - this._wheelDragEndTimestamp < 260) {
          return;
        }
        const clickedIdx = Number(cardBtn.dataset.deckIndex);
        if (!this.deck[clickedIdx] || this.deck[clickedIdx].drawn) return;

        this.sound.unlock();
        if (clickedIdx === this.wheelCandidateIndex && !this._wheelAnimFrame) {
          this.confirmWheelCandidateDraw();
        } else {
          // 다른 위치의 미선택 카드를 가볍게 탭한 경우에는 해당 카드를 12시 후보 위치로 먼저 부드럽게 회전 정렬
          this.sound.play("tap", 0.25);
          this.animateWheelToIndex(clickedIdx, 200);
        }
      });

      this.wheelRotor.appendChild(cardBtn);
      this._wheelCardElements.push(cardBtn);
    }

    this.wheelRotationDeg = 0;
    this.wheelCandidateIndex = 0;
    this.syncWheelDrawnClasses();
    this.setWheelRotation(0, false);
  }

  // 원형 덱의 회전 각도에서 12시 방향(0도)에 가장 가까운 '미선택' 카드 인덱스 탐색
  findNearestUndrawnCardIndex(rotationDeg = this.wheelRotationDeg) {
    if (!this.deck || this.deck.length === 0) return 0;
    const total = this.deck.length;
    const stepDeg = 360 / total;
    let bestIdx = -1;
    let bestDist = Infinity;

    for (let i = 0; i < total; i++) {
      const item = this.deck[i];
      if (!item || item.drawn) continue;
      const raw = (i * stepDeg + rotationDeg) % 360;
      const signedOffset = ((raw + 540) % 360) - 180;
      const dist = Math.abs(signedOffset);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx >= 0 ? bestIdx : 0;
  }

  // 특정 카드(targetIdx)가 12시 방향(0도)에 오도록 현재 회전각에서 가장 짧은 각도 경로로 목표 회전각 계산
  getTargetRotationForIndex(targetIdx, fromRotationDeg = this.wheelRotationDeg) {
    const total = (this.deck && this.deck.length) || 78;
    const stepDeg = 360 / total;
    const raw = (targetIdx * stepDeg + fromRotationDeg) % 360;
    const signedOffset = ((raw + 540) % 360) - 180;
    return fromRotationDeg - signedOffset;
  }

  setWheelRotation(deg, playTick = false) {
    this.wheelRotationDeg = Number.isFinite(deg) ? deg : 0;
    if (this.wheelRotor) {
      this.wheelRotor.style.transform = `rotate3d(0, 0, 1, ${this.wheelRotationDeg.toFixed(3)}deg)`;
    }

    const prevCandidate = this.wheelCandidateIndex;
    const nextCandidate = this.findNearestUndrawnCardIndex(this.wheelRotationDeg);
    this.wheelCandidateIndex = nextCandidate;

    if (prevCandidate !== nextCandidate) {
      if (this._wheelCardElements[prevCandidate]) {
        this._wheelCardElements[prevCandidate].classList.remove("is-wheel-candidate");
      }
      if (playTick && this.sound) {
        const now = performance.now();
        if (now - this._lastWheelTickTime >= 85) {
          this._lastWheelTickTime = now;
          this.sound.play("tap", 0.14);
        }
      }
    }

    const allPicked = this.drawnCards.length >= this.maxDrawCount;
    if (this._wheelCardElements[nextCandidate]) {
      this._wheelCardElements[nextCandidate].classList.toggle(
        "is-wheel-candidate",
        !allPicked && Boolean(this.deck[nextCandidate] && !this.deck[nextCandidate].drawn)
      );
    }

    this.updateWheelControlsAndCandidateUI();
  }

  syncWheelDrawnClasses() {
    if (!this.deck || !this._wheelCardElements) return;
    const allPicked = this.drawnCards.length >= this.maxDrawCount;
    let remainingUndrawn = 0;

    for (let i = 0; i < this.deck.length; i++) {
      const item = this.deck[i];
      const el = this._wheelCardElements[i];
      const isDrawn = Boolean(item && item.drawn);
      if (!isDrawn) remainingUndrawn++;
      if (!el) continue;

      el.classList.toggle("is-drawn", isDrawn);
      el.classList.toggle("is-wheel-candidate", !allPicked && !isDrawn && i === this.wheelCandidateIndex);
      el.disabled = isDrawn || allPicked;
      el.setAttribute("aria-disabled", String(isDrawn || allPicked));
    }

    if (this.wheelHubCount) {
      this.wheelHubCount.textContent = `${remainingUndrawn} / ${this.deck.length}`;
    }
  }

  updateWheelControlsAndCandidateUI() {
    if (!this.deck || this.deck.length === 0) return;
    const drawnCount = this.drawnCards.length;
    const totalCount = this.maxDrawCount;
    const allPicked = drawnCount >= totalCount;
    const candIdx = this.wheelCandidateIndex;

    if (this.wheelCandidateIndexPill) {
      this.wheelCandidateIndexPill.textContent = allPicked ? "완료" : `#${candIdx + 1}`;
    }
    if (this.wheelCandidateNumLabel) {
      this.wheelCandidateNumLabel.textContent = allPicked
        ? `선택 ${drawnCount} / ${totalCount}장 완료`
        : `78장 원형 덱 · #${candIdx + 1}번 카드`;
    }
    if (this.wheelCandidateSlotTarget) {
      if (allPicked) {
        this.wheelCandidateSlotTarget.textContent = "모든 카드 선택 완료";
      } else {
        const catData = this.customCatData || READING_CATEGORIES[this.currentCategory];
        const pos = catData && catData.positions && catData.positions[drawnCount];
        const shortPos = this.getShortSlotPositionTitle(pos, drawnCount);
        this.wheelCandidateSlotTarget.textContent = `${drawnCount + 1}번째 자리 (${shortPos}) 후보`;
      }
    }

    if (this.wheelCandidateCard) {
      this.wheelCandidateCard.disabled = allPicked || this._isConfirmingDraw;
      this.wheelCandidateCard.classList.toggle("is-completed", allPicked);
    }
    if (this.btnWheelPrev) {
      this.btnWheelPrev.disabled = allPicked || this._isConfirmingDraw;
    }
    if (this.btnWheelNext) {
      this.btnWheelNext.disabled = allPicked || this._isConfirmingDraw;
    }
    if (this.btnWheelDraw) {
      this.btnWheelDraw.disabled = this._isConfirmingDraw;
      this.btnWheelDraw.classList.toggle("is-ready-to-read", allPicked);
    }
    if (this.btnWheelDrawLabel) {
      this.btnWheelDrawLabel.textContent = allPicked ? "풀이 보기 ✦" : "이 카드 뽑기 ✦";
    }
  }

  stopWheelAnimation() {
    if (this._wheelAnimFrame !== null) {
      cancelAnimationFrame(this._wheelAnimFrame);
      this._wheelAnimFrame = null;
    }
    if (typeof this._wheelAnimResolve === "function") {
      const r = this._wheelAnimResolve;
      this._wheelAnimResolve = null;
      r(false);
    }
  }

  animateWheelToIndex(targetIdx, durationMs = 200) {
    this.stopWheelAnimation();
    if (!this.deck || !this.deck[targetIdx] || this.deck[targetIdx].drawn) {
      targetIdx = this.findNearestUndrawnCardIndex(this.wheelRotationDeg);
    }

    const startDeg = this.wheelRotationDeg;
    const endDeg = this.getTargetRotationForIndex(targetIdx, startDeg);
    const diff = endDeg - startDeg;

    if (Math.abs(diff) < 0.08 || durationMs <= 0) {
      this.setWheelRotation(endDeg, false);
      return Promise.resolve(true);
    }

    return new Promise((resolve) => {
      this._wheelAnimResolve = resolve;
      const startTime = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        this.setWheelRotation(startDeg + diff * eased, t < 0.85);
        if (t < 1) {
          this._wheelAnimFrame = requestAnimationFrame(step);
        } else {
          this._wheelAnimFrame = null;
          this._wheelAnimResolve = null;
          this.setWheelRotation(endDeg, false);
          resolve(true);
        }
      };
      this._wheelAnimFrame = requestAnimationFrame(step);
    });
  }

  // 보조 조작 버튼: 이전 카드(-1) / 다음 카드(+1) 정확히 미선택 한 칸씩 회전
  stepWheelByCard(stepDirection) {
    if (!this.deck || this.deck.length === 0 || this.drawnCards.length >= this.maxDrawCount) return;
    this.stopWheelAnimation();
    const total = this.deck.length;
    const curIdx = this.findNearestUndrawnCardIndex(this.wheelRotationDeg);
    const dir = stepDirection >= 0 ? 1 : -1;

    let targetIdx = curIdx;
    for (let s = 1; s <= total; s++) {
      const candidate = (curIdx + dir * s + total * 10) % total;
      if (this.deck[candidate] && !this.deck[candidate].drawn) {
        targetIdx = candidate;
        break;
      }
    }

    const stepDeg = 360 / total;
    // targetIdx가 현재 후보와 같지 않다면 방향(dir)에 맞춰 회전 목표각 계산
    let deltaIdx = (targetIdx - curIdx) * dir;
    if (deltaIdx <= 0) deltaIdx += total;
    const targetDeg = this.getTargetRotationForIndex(curIdx, this.wheelRotationDeg) - dir * deltaIdx * stepDeg;

    const startDeg = this.wheelRotationDeg;
    const diff = targetDeg - startDeg;
    const durationMs = 170;

    return new Promise((resolve) => {
      this._wheelAnimResolve = resolve;
      const startTime = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        this.setWheelRotation(startDeg + diff * eased, false);
        if (t < 1) {
          this._wheelAnimFrame = requestAnimationFrame(tick);
        } else {
          this._wheelAnimFrame = null;
          this._wheelAnimResolve = null;
          this.setWheelRotation(targetDeg, false);
          resolve(true);
        }
      };
      this._wheelAnimFrame = requestAnimationFrame(tick);
    });
  }

  // 12시 방향 선택 후보 뽑기 확정 (회전 중이면 먼저 12시로 정렬한 뒤 단 1장만 확정 + 슬롯 이동 애니메이션)
  async confirmWheelCandidateDraw() {
    if (this._isConfirmingDraw || this.isShuffling || this.drawnCards.length >= this.maxDrawCount) return;
    if (!this.deck || this.deck.length === 0) return;

    this._isConfirmingDraw = true;
    this.updateWheelControlsAndCandidateUI();

    try {
      // 회전 애니메이션 중이거나 후보 카드가 12시 정위치에서 벗어나 있으면 먼저 후보를 12시에 정렬
      const targetCandidateIdx = this.findNearestUndrawnCardIndex(this.wheelRotationDeg);
      const targetAlignedDeg = this.getTargetRotationForIndex(targetCandidateIdx, this.wheelRotationDeg);
      if (this._wheelAnimFrame !== null || Math.abs(targetAlignedDeg - this.wheelRotationDeg) > 0.35) {
        await this.animateWheelToIndex(targetCandidateIdx, 110);
      }

      const pickIdx = this.wheelCandidateIndex;
      const item = this.deck[pickIdx];
      if (!item || item.drawn || this.drawnCards.length >= this.maxDrawCount) {
        return;
      }

      const slotIndex = this.drawnCards.length;

      // 원형 덱과 후보 카드, 이동 이미지에 같은 카드가 중복으로 떠 있지 않도록 원형 덱 슬롯을 즉시 빈 자리(.is-drawn)로 표시
      const wheelCardEl = this._wheelCardElements[pickIdx];
      if (wheelCardEl) {
        wheelCardEl.classList.remove("is-wheel-candidate");
        wheelCardEl.classList.add("is-drawn");
      }

      await this.flyCandidateCardToSlot(slotIndex);

      const arcBtn = this.spreadArcStage
        ? this.spreadArcStage.querySelector(`[data-deck-index="${pickIdx}"]`)
        : null;
      this.handleCardSelection(pickIdx, arcBtn, { fromWheel: true });
    } finally {
      document.querySelectorAll(".wheel-flying-card").forEach(el => el.remove());
      if (this.wheelCandidateCard) {
        this.wheelCandidateCard.classList.remove("is-flying-out");
      }
      this._isConfirmingDraw = false;
      this.syncWheelDrawnClasses();
      // 현재 회전 위치를 그대로 유지하면서 가장 가까운 남은 미선택 카드를 다음 후보로 지정 (원형 덱 재배열 없음)
      const nextCand = this.findNearestUndrawnCardIndex(this.wheelRotationDeg);
      this.wheelCandidateIndex = nextCand;
      this.syncWheelDrawnClasses();
      this.updateWheelControlsAndCandidateUI();
    }
  }

  // 확정한 후보 카드의 실제 화면 위치(getBoundingClientRect)에서 해당 빈 슬롯의 실제 위치로 280ms 이동
  async flyCandidateCardToSlot(slotIndex) {
    document.querySelectorAll(".wheel-flying-card").forEach(el => el.remove());

    const useReducedMotion =
      (typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
      (this.shuffleController && this.shuffleController.reducedMotion === true);

    const targetSlot = document.getElementById(`slot-${slotIndex}`);
    if (!targetSlot || useReducedMotion || !this.isMobilePortraitMode()) {
      return;
    }

    const slotArtFrame = targetSlot.querySelector(".umc-art-frame") || targetSlot;
    const startEl = this.wheelCandidateCard;
    if (!startEl || !slotArtFrame) return;

    const startRect = startEl.getBoundingClientRect();
    const endRect = slotArtFrame.getBoundingClientRect();

    // 도착 슬롯이 현재 화면 밖에 있다면 화면을 강제로 스크롤하거나 긴 거리로 날리지 않고 슬롯 내 짧은 등장 효과로 처리
    const viewportH = typeof window !== "undefined" ? window.innerHeight : 844;
    const isSlotInViewport =
      endRect.width > 0 &&
      endRect.height > 0 &&
      endRect.bottom > 48 &&
      endRect.top < viewportH - 8;

    if (!isSlotInViewport || startRect.width <= 0) {
      targetSlot.classList.add("slot-offscreen-appear");
      setTimeout(() => targetSlot.classList.remove("slot-offscreen-appear"), 260);
      return;
    }

    startEl.classList.add("is-flying-out");

    const flyEl = document.createElement("div");
    flyEl.className = "wheel-flying-card";
    flyEl.setAttribute("aria-hidden", "true");
    flyEl.style.left = `${startRect.left.toFixed(1)}px`;
    flyEl.style.top = `${startRect.top.toFixed(1)}px`;
    flyEl.style.width = `${startRect.width.toFixed(1)}px`;
    flyEl.style.height = `${startRect.height.toFixed(1)}px`;
    flyEl.innerHTML = `<img src="assets/card-back.webp" onerror="this.onerror=null;this.src='assets/card-back.png';" alt="" draggable="false">`;
    document.body.appendChild(flyEl);

    const dx = (endRect.left + endRect.width / 2) - (startRect.left + startRect.width / 2);
    const dy = (endRect.top + endRect.height / 2) - (startRect.top + startRect.height / 2);
    const scaleX = endRect.width / Math.max(1, startRect.width);
    const scaleY = endRect.height / Math.max(1, startRect.height);
    const uniformScale = ((scaleX + scaleY) / 2).toFixed(3);

    try {
      if (typeof flyEl.animate === "function") {
        const anim = flyEl.animate(
          [
            { transform: "translate3d(0px, 0px, 0) scale(1)", opacity: 1 },
            { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${uniformScale})`, opacity: 0.96 }
          ],
          {
            duration: 280,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards"
          }
        );
        await new Promise((res) => {
          const timer = setTimeout(res, 295);
          anim.onfinish = () => {
            clearTimeout(timer);
            res();
          };
          anim.oncancel = () => {
            clearTimeout(timer);
            res();
          };
        });
      }
    } finally {
      flyEl.remove();
      startEl.classList.remove("is-flying-out");
    }
  }

  render78ArcCards() {
    if (!this.spreadArcStage) return;
    this.spreadArcStage.innerHTML = "";
    const totalCards = this.deck.length;

    const totalAngle = 54;
    const angleStep = totalAngle / (totalCards - 1);
    const startAngle = -totalAngle / 2;
    const stageWidth = 1050;
    const centerX = stageWidth / 2;
    const arcRadius = 900;

    this.deck.forEach((deckItem, index) => {
      const cardEl = document.createElement("button");
      cardEl.type = "button";
      cardEl.className = "spread-card tarot-card";
      cardEl.dataset.deckIndex = index;
      cardEl.setAttribute("aria-label", `${index + 1}번째 카드 선택`);

      const currentAngle = startAngle + index * angleStep;
      const rad = (currentAngle * Math.PI) / 180;
      const posX = centerX + Math.sin(rad) * arcRadius - 34;
      const posY = (1 - Math.cos(rad)) * (arcRadius * 0.35);

      cardEl.style.left = `${posX}px`;
      cardEl.style.setProperty("--base-y", `${posY}px`);
      cardEl.style.setProperty("--rot", `${currentAngle}deg`);
      cardEl.style.setProperty("--z-idx", index + 1);

      cardEl.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-back">
            ${this.getCardBackHTML()}
          </div>
        </div>
      `;

      cardEl.addEventListener("click", (e) => {
        e.stopPropagation();
        this.handleCardSelection(index, cardEl);
      });

      cardEl.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = this.spreadArcStage.querySelector(`[data-deck-index="${Math.min(totalCards - 1, index + 1)}"]:not(:disabled)`);
          if (next) next.focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = this.spreadArcStage.querySelector(`[data-deck-index="${Math.max(0, index - 1)}"]:not(:disabled)`);
          if (prev) prev.focus();
        }
      });

      this.spreadArcStage.appendChild(cardEl);
    });
  }

  handleCardSelection(deckIndex, cardEl, options = {}) {
    if (this.isShuffling) return;
    if (this.drawnCards.length >= this.maxDrawCount) return;
    const item = this.deck[deckIndex];
    if (!item || item.drawn || (cardEl && cardEl.disabled)) return;

    item.drawn = true;
    if (cardEl) {
      cardEl.disabled = true;
      cardEl.classList.add("drawn");
      cardEl.setAttribute("aria-disabled", "true");
    }

    this.sound.unlock();
    this.sound.play("flip", 0.8);

    const currentSlotIndex = this.drawnCards.length;
    const catData = this.customCatData || READING_CATEGORIES[this.currentCategory];
    const posInfo = (catData && catData.positions[currentSlotIndex]) || {
      name: `${currentSlotIndex + 1}번째 카드`,
      desc: "질문에 대한 카드의 상징"
    };

    const assignedQuestion = posInfo.assignedQuestion || this.perCardQuestions[currentSlotIndex] || "";

    const drawnItem = {
      card: item.card,
      isReversed: item.isReversed,
      slotIndex: currentSlotIndex,
      deckIndex: deckIndex,
      posInfo: posInfo,
      assignedQuestion: assignedQuestion
    };

    this.drawnCards.push(drawnItem);

    // 슬롯에 카드 안착 (PC: 3D 플립 카드 / 모바일 세로: 공통 작은 카드 컴포넌트 .unified-mini-card)
    const targetSlot = document.getElementById(`slot-${currentSlotIndex}`);
    if (targetSlot) {
      targetSlot.classList.add("filled", "just-placed");
      const shortPosTitle = this.getShortSlotPositionTitle(posInfo, currentSlotIndex);
      const fullTooltip = assignedQuestion || posInfo.desc || posInfo.name || shortPosTitle;

      targetSlot.innerHTML = `
        <div class="tarot-card slot-card-anim" style="width: 100%; height: 100%;">
          <div class="card-inner" id="slot-inner-${currentSlotIndex}">
            <div class="card-face card-back">
              ${this.getCardBackHTML()}
            </div>
            <div class="card-face card-front mini">
              ${this.getCardFrontHTML(drawnItem.card, drawnItem.isReversed, true)}
            </div>
          </div>
        </div>
        ${this.buildUnifiedMiniCardHTML({
          slotIdx: currentSlotIndex,
          posTitle: shortPosTitle,
          fullTitle: fullTooltip,
          card: drawnItem.card,
          isReversed: drawnItem.isReversed,
          isEmpty: false
        })}
      `;

      setTimeout(() => {
        const inner = document.getElementById(`slot-inner-${currentSlotIndex}`);
        if (inner) {
          inner.classList.add("flipped");
          if (drawnItem.isReversed) {
            inner.classList.add("is-reversed");
          }
        }
      }, 40);
    }

    // 원형 덱 회전 위치를 유지한 채 뽑힌 카드 슬롯만 빈 자리(.is-drawn)로 갱신하고 가까운 미선택 카드를 다음 후보로 지정
    this.syncWheelDrawnClasses();
    if (this.drawnCards.length < this.maxDrawCount) {
      const nextCand = this.findNearestUndrawnCardIndex(this.wheelRotationDeg);
      this.wheelCandidateIndex = nextCand;
      this.syncWheelDrawnClasses();
    }
    this.updateRemainingCounter();
    this.saveSessionState();

    // 선택 사운드 구분: 마지막 카드가 아니면 select, 마지막 카드 완료면 reveal
    if (this.drawnCards.length >= this.maxDrawCount) {
      if (this.spreadArcStage) {
        this.spreadArcStage.querySelectorAll(".spread-card").forEach(btn => {
          btn.disabled = true;
          btn.classList.add("locked-deck");
        });
      }

      this.sound.play("reveal", 0.5);

      // PC 화면에서는 기존처럼 800ms 후 자동 전환하고, 모바일 세로 화면에서는 추가 선택을 막고 '풀이 보기 ✦' 버튼을 표시하여 사용자가 모인 카드를 확인한 뒤 전환 가능하게 함
      if (!this.isMobilePortraitMode()) {
        const token = this.sessionToken;
        setTimeout(() => {
          if (this.sessionToken !== token || this.hasOpenedInterpretation) return;
          const payload = {
            question: this.userCustomQuestion,
            mode: "reading",
            theme: this.currentCategory || "overall",
            count: this.maxDrawCount,
            allowReversed: this.includeReversed,
            cards: this.drawnCards.map((d, idx) => ({
              id: d.card.kitId,
              numId: d.card.id,
              name: d.card.nameKo,
              reversed: d.isReversed,
              index: idx
            }))
          };
          const rootEl = this.screenCategory || document.body;
          rootEl.dispatchEvent(new CustomEvent("tarot:draw-complete", { detail: payload, bubbles: true }));
          if (!this.hasOpenedInterpretation) {
            this.openInterpretationScreen();
          }
        }, 800);
      }
    } else {
      this.sound.play("select", 0.25);
    }
  }

  // ==========================================================================
  // 신비로운 카드 키워드/확대 안내창 (Card Keyword / Zoom Modal)
  // ==========================================================================
  showCardKeywordModal(drawnItem) {
    if (!this.keywordModal || !drawnItem) return;

    const card = drawnItem.card;
    const isReversed = drawnItem.isReversed;
    const slotIdx = drawnItem.slotIndex;
    const posInfo = drawnItem.posInfo;
    const coreMeaning = isReversed ? card.coreReversed : card.coreUpright;

    if (this.keywordSlotTag) {
      const tagTitle = drawnItem.assignedQuestion
        ? `✦ ${slotIdx + 1}번째 카드 · ${drawnItem.assignedQuestion} ✦`
        : `✦ ${slotIdx + 1}번째 카드 · ${posInfo.name} ✦`;
      this.keywordSlotTag.textContent = tagTitle;
    }

    if (this.keywordCardVisual) {
      this.keywordCardVisual.innerHTML = `
        <div class="tarot-card keyword-zoom-card">
          <div class="card-inner flipped ${isReversed ? "is-reversed" : ""}">
            <div class="card-face card-front">
              ${this.getCardFrontHTML(card, isReversed, false)}
            </div>
          </div>
        </div>
      `;
    }

    if (this.keywordCardNum) this.keywordCardNum.textContent = `[${card.number}]`;
    if (this.keywordCardName) this.keywordCardName.textContent = card.nameKo;
    if (this.keywordCardEn) this.keywordCardEn.textContent = `(${card.nameEn})`;
    if (this.keywordDirectionBadge) {
      this.keywordDirectionBadge.textContent = isReversed ? "역방향" : "정방향";
      this.keywordDirectionBadge.className = `card-direction-badge ${isReversed ? "reversed" : "upright"}`;
    }

    if (this.keywordChipsContainer) {
      const rawKeywords = `${coreMeaning}, ${isReversed ? card.reversed : card.upright}`;
      const keywordsList = Array.from(new Set(rawKeywords.split(/[,·]/).map(k => k.trim()).filter(Boolean)));
      this.keywordChipsContainer.innerHTML = keywordsList.map(kw => `
        <span class="keyword-chip">${this.escapeHTML(kw)}</span>
      `).join("");
    }

    if (this.keywordNarrativePreview) {
      const narrative = TarotInterpreter.getContextualNarrative(
        this.currentCategory,
        slotIdx,
        card,
        isReversed,
        drawnItem.assignedQuestion || this.userCustomQuestion
      );
      this.keywordNarrativePreview.innerHTML = narrative;
    }

    if (this.keywordPngLinks) {
      this.keywordPngLinks.innerHTML = `
        <a href="${TarotCardArt.getPngPath(card)}" target="_blank" rel="noopener">글씨 포함 PNG 카드 열기 ↗</a>
        <a href="${TarotCardArt.getSvgCardPath(card)}" target="_blank" rel="noopener">수정용 SVG 카드 열기 ↗</a>
      `;
    }

    if (this.keywordBtnText) {
      this.keywordBtnText.innerHTML = `확인하고 닫기 ✦`;
    }

    this.keywordModal.classList.add("active");
    const modalBody = this.keywordModal.querySelector(".keyword-window-body");
    if (modalBody) modalBody.scrollTop = 0;
    this.syncModalBodyLock();
    this.sound.unlock();
    this.sound.play("flip", 0.7);
  }

  closeCardKeywordModal() {
    if (this.keywordModal) {
      this.keywordModal.classList.remove("active");
    }
    this.syncModalBodyLock();
  }

  // ==========================================================================
  // 종합 해석 화면 (PC 기존 레이아웃 + 모바일 가로 30:70 좌우 분할 · 탭 전환 · 카드 확대 분리)
  // ==========================================================================
  openInterpretationScreen() {
    if (this.drawnCards.length === 0) return;
    this.hasOpenedInterpretation = true;
    this.selectedReadingCardIndex = 0;
    this.activeReadingTab = "card";
    this.switchScreen(this.screenInterpretation);

    if (this.followupThreadList) {
      this.followupThreadList.replaceChildren();
    }

    this.renderLocalComprehensiveReading(false);
    this.setReadingTab("card");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  setReadingTab(tabName) {
    this.activeReadingTab = tabName || "card";
    if (this.screenInterpretation) {
      this.screenInterpretation.setAttribute("data-active-tab", this.activeReadingTab);
    }
    if (this.readingMobileTabs) {
      this.readingMobileTabs.querySelectorAll(".reading-tab-btn").forEach(btn => {
        const isMatch = btn.dataset.readingTab === this.activeReadingTab;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", String(isMatch));
      });
    }
    if (this.readingDetailScrollArea) {
      this.readingDetailScrollArea.scrollTop = 0;
    }
  }

  selectReadingCard(idx, switchToCardTab = true) {
    if (!this.currentBaseReading || !this.drawnCards[idx]) return;
    this.selectedReadingCardIndex = idx;

    const galleryEl = document.getElementById("reading-cards-gallery");
    if (galleryEl) {
      galleryEl.querySelectorAll(".gallery-card-item").forEach((el, i) => {
        const isSel = i === idx;
        el.classList.toggle("is-selected-card", isSel);
        el.setAttribute("aria-current", isSel ? "true" : "false");
        const umc = el.querySelector(".unified-mini-card");
        if (umc) {
          umc.classList.toggle("is-selected-umc", isSel);
        }
      });
    }

    this.renderSelectedCardDetailPanel(idx);
    // 모바일 세로 화면에서는 카드를 변경할 때 페이지를 맨 위로 보내거나 스크롤을 강제로 이동시키지 않음
    if (!this.isMobilePortraitMode()) {
      if (switchToCardTab) {
        this.setReadingTab("card");
      } else if (this.readingDetailScrollArea) {
        this.readingDetailScrollArea.scrollTop = 0;
      }
    }
  }

  formatNarrativeHTML(rawHtml) {
    if (!rawHtml) return "";
    return String(rawHtml).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  renderSelectedCardDetailPanel(idx) {
    if (!this.selectedCardDetailPanel || !this.currentBaseReading) return;
    const drawnItem = this.drawnCards[idx];
    const p = this.currentBaseReading.detailedPositions[idx];
    if (!drawnItem || !p) return;

    const assignedQHtml = p.assignedQuestion
      ? `<div class="selected-card-assigned-q">📌 배정된 질문: ${this.escapeHTML(p.assignedQuestion)}</div>`
      : "";
    const titleLabel = p.positionDesc && p.positionDesc !== p.assignedQuestion
      ? `${p.positionTitle} (${p.positionDesc})`
      : p.positionTitle;

    const total = this.drawnCards.length;
    const prevDisabled = idx <= 0 ? "disabled" : "";
    const nextDisabled = idx >= total - 1 ? "disabled" : "";

    this.selectedCardDetailPanel.innerHTML = `
      <div class="selected-card-detail-head">
        <div class="selected-card-head-titles">
          <span class="selected-card-pos-badge">${p.positionNumber}번째 카드 · ${this.escapeHTML(titleLabel)}</span>
          <h3 class="selected-card-main-name">
            <strong>${this.escapeHTML(p.cardNameKo)}</strong>
            <small>(${this.escapeHTML(p.cardNameEn)})</small>
            <span class="selected-card-dir-tag ${drawnItem.isReversed ? "reversed" : "upright"}">${this.escapeHTML(p.direction)}</span>
          </h3>
        </div>
        <button type="button" class="btn-open-card-zoom" id="btn-detail-card-zoom" title="카드 원화 크게 보기">
          🔍 크게 보기
        </button>
      </div>
      ${assignedQHtml}
      <div class="pos-keywords selected-card-keywords">
        📜 <strong>핵심 의미:</strong> ${this.escapeHTML(p.coreMeaning)} · <strong>키워드:</strong> ${this.escapeHTML(p.meaning)}
      </div>
      <div class="pos-narrative-text selected-card-narrative">${this.formatNarrativeHTML(p.narrative)}</div>
      ${total > 1 ? `
        <div class="selected-card-nav-row">
          <button type="button" class="selected-card-step-btn" id="btn-prev-reading-card" ${prevDisabled}>◀ 이전 카드 해석</button>
          <span class="selected-card-step-count">${idx + 1} / ${total}장</span>
          <button type="button" class="selected-card-step-btn" id="btn-next-reading-card" ${nextDisabled}>다음 카드 해석 ▶</button>
        </div>
      ` : ""}
    `;

    const zoomBtn = this.selectedCardDetailPanel.querySelector("#btn-detail-card-zoom");
    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => {
        this.sound.unlock();
        this.sound.play("tap", 0.35);
        this.showCardKeywordModal(drawnItem);
      });
    }
    const prevBtn = this.selectedCardDetailPanel.querySelector("#btn-prev-reading-card");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (idx > 0) {
          this.sound.unlock();
          this.sound.play("tap", 0.35);
          this.selectReadingCard(idx - 1, true);
        }
      });
    }
    const nextBtn = this.selectedCardDetailPanel.querySelector("#btn-next-reading-card");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (idx < total - 1) {
          this.sound.unlock();
          this.sound.play("tap", 0.35);
          this.selectReadingCard(idx + 1, true);
        }
      });
    }
  }

  renderLocalComprehensiveReading(scrollToTop = false) {
    const reading = TarotInterpreter.generateComprehensiveReading(
      this.currentCategory,
      this.drawnCards,
      this.userCustomQuestion
    );
    this.currentBaseReading = reading;

    const catBadge = document.getElementById("reading-cat-badge");
    const summaryQuote = document.getElementById("reading-summary-quote");
    if (catBadge) {
      if (this.userCustomQuestion) {
        catBadge.innerHTML = `<span>${reading.categoryIcon}</span> <span>${this.escapeHTML(reading.categoryTitle)} · ${this.escapeHTML(reading.categoryBadge)}</span>`;
      } else {
        catBadge.innerHTML = `<span>${reading.categoryIcon}</span> <span>${this.escapeHTML(reading.categoryTitle)} 종합 운세</span>`;
      }
    }
    if (summaryQuote) {
      summaryQuote.textContent = `“ ${reading.summaryOneLine} ”`;
    }

    // 1. 뽑은 카드 갤러리 (모바일 세로: 선택 화면과 동일한 공통 작은 카드 컴포넌트 .unified-mini-card & 최대 3열/5장 3+2 배치)
    const galleryEl = document.getElementById("reading-cards-gallery");
    if (galleryEl) {
      galleryEl.innerHTML = "";
      galleryEl.setAttribute("data-total-slots", String(this.drawnCards.length));

      this.drawnCards.forEach((drawnItem, idx) => {
        const posItem = reading.detailedPositions[idx];
        const isSelected = idx === this.selectedReadingCardIndex;
        const itemEl = document.createElement("div");
        itemEl.className = `gallery-card-item ${isSelected ? "is-selected-card" : ""}`;
        itemEl.dataset.slotIdx = String(idx);
        itemEl.setAttribute("role", "button");
        itemEl.setAttribute("tabindex", "0");
        itemEl.setAttribute("aria-current", isSelected ? "true" : "false");

        const fullHeader = drawnItem.assignedQuestion
          ? `${idx + 1}. ${drawnItem.assignedQuestion}`
          : `${posItem.positionNumber}. ${posItem.positionTitle}`;
        const shortPosTitle = drawnItem.assignedQuestion
          ? `질문 ${idx + 1}`
          : posItem.positionTitle;
        const dirText = drawnItem.isReversed ? "역방향" : "정방향";
        const coreMeaning = drawnItem.isReversed ? drawnItem.card.coreReversed : drawnItem.card.coreUpright;

        itemEl.innerHTML = `
          <div class="gallery-slot-label" title="${this.escapeHTML(fullHeader)}">${this.escapeHTML(fullHeader)}</div>
          <div class="gallery-card-body">
            <div class="tarot-card gallery-tarot-card" style="width: 154px; height: 242px;">
              <div class="card-inner flipped ${drawnItem.isReversed ? "is-reversed" : ""}">
                <div class="card-face card-front">
                  ${this.getCardFrontHTML(drawnItem.card, drawnItem.isReversed, false)}
                </div>
              </div>
            </div>
            <div class="gallery-card-meta">
              <div class="gallery-meta-name-row">
                <strong class="gallery-meta-name">${this.escapeHTML(drawnItem.card.nameKo)}</strong>
                <span class="gallery-meta-dir ${drawnItem.isReversed ? "reversed" : "upright"}">${dirText}</span>
              </div>
              <small class="gallery-meta-en">${this.escapeHTML(drawnItem.card.nameEn)}</small>
              <p class="gallery-meta-core">${this.escapeHTML(coreMeaning)}</p>
              <div class="gallery-meta-actions">
                <span class="gallery-active-indicator">● 현재 해석 중</span>
                <button type="button" class="btn-zoom-card" title="카드 이미지 확대 보기">🔍 크게 보기</button>
              </div>
            </div>
          </div>
          ${this.buildUnifiedMiniCardHTML({
            slotIdx: idx,
            posTitle: shortPosTitle,
            fullTitle: fullHeader,
            card: drawnItem.card,
            isReversed: drawnItem.isReversed,
            isEmpty: false,
            isSelected: isSelected
          })}
        `;

        const zoomBtn = itemEl.querySelector(".btn-zoom-card");
        if (zoomBtn) {
          zoomBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.sound.unlock();
            this.sound.play("tap", 0.35);
            this.showCardKeywordModal(drawnItem);
          });
        }

        itemEl.addEventListener("click", () => {
          this.sound.unlock();
          this.sound.play("tap", 0.35);
          if (this.isMobilePortraitMode()) {
            // 모바일 세로 화면: 큰 팝업을 자동으로 띄우거나 스크롤을 맨 위로 튀게 하지 않고 아래 상세 해석 영역만 즉시 갱신
            this.selectReadingCard(idx, false);
          } else {
            // PC 화면: 선택 상태 갱신 및 기존 상세 모달 표시
            this.selectReadingCard(idx, false);
            this.showCardKeywordModal(drawnItem);
          }
        });

        itemEl.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            itemEl.click();
          }
        });

        galleryEl.appendChild(itemEl);
      });
    }

    this.renderSelectedCardDetailPanel(this.selectedReadingCardIndex);

    // 2. ‘🌌 당신을 향한 별들의 조언’
    const overviewText = document.getElementById("reading-energy-overview");
    if (overviewText) {
      overviewText.innerHTML = `
        <p style="margin-bottom:10px;"><strong>🌟 운세의 전체 흐름:</strong> ${reading.energyTone}</p>
        <p style="margin-bottom:10px;"><strong>🔮 운명의 영향력:</strong> ${reading.destinyWeight}</p>
        ${reading.dominantElement ? `<p><strong>⚡ 지배적인 원소:</strong> ${reading.dominantElement}</p>` : ""}
      `;
    }

    // 3. 위치별 / 질문별 심층 리딩
    const posHeading = document.getElementById("position-panel-heading");
    if (posHeading) {
      posHeading.textContent = this.perCardQuestions.length > 0
        ? `🔮 질문별로 배정된 ${this.drawnCards.length}장의 서사`
        : `🔮 별의 궤적으로 엮어낸 ${this.drawnCards.length}장의 서사`;
    }

    const posListEl = document.getElementById("position-reading-list");
    if (posListEl) {
      posListEl.innerHTML = "";
      reading.detailedPositions.forEach(p => {
        const posCard = document.createElement("div");
        posCard.className = "position-item-card";
        const assignedQHtml = p.assignedQuestion
          ? `<div style="font-size:0.84rem; color:#fde047; margin-bottom:6px;">📌 배정된 질문: ${this.escapeHTML(p.assignedQuestion)}</div>`
          : "";
        const titleLabel = p.positionDesc && p.positionDesc !== p.assignedQuestion
          ? `${p.positionTitle} (${p.positionDesc})`
          : p.positionTitle;

        posCard.innerHTML = `
          <div class="position-num-badge">${p.positionNumber}</div>
          <div class="position-content">
            <div class="position-header">
              <span class="pos-title-text">${this.escapeHTML(titleLabel)}</span>
              <span class="pos-card-info">
                <strong style="color:var(--gold-bright);">${this.escapeHTML(p.cardNameKo)}</strong>
                <span style="font-size:0.8rem; color:#94a3b8;">(${this.escapeHTML(p.cardNameEn)})</span>
                [${p.direction}]
              </span>
            </div>
            ${assignedQHtml}
            <div class="pos-narrative-text">${this.formatNarrativeHTML(p.narrative)}</div>
            <div class="pos-keywords">📜 카드 핵심 의미: ${this.escapeHTML(p.coreMeaning)} · 원문 키워드: ${this.escapeHTML(p.meaning)}</div>
          </div>
        `;
        posListEl.appendChild(posCard);
      });
    }

    // 4. 카테고리 특화 특별 조언 및 솔루션
    const solutionText = document.getElementById("special-solution-text");
    if (solutionText) {
      solutionText.innerHTML = reading.categoryAdvice;
    }

    // 5. 행운의 가이드
    const luckyGrid = document.getElementById("lucky-guide-grid");
    if (luckyGrid) {
      luckyGrid.innerHTML = `
        <div class="lucky-card">
          <div class="lucky-label">행운의 컬러</div>
          <div class="lucky-val">${this.escapeHTML(reading.luckyGuide.luckyColor)}</div>
        </div>
        <div class="lucky-card">
          <div class="lucky-label">행운의 힐링 행동</div>
          <div class="lucky-val">${this.escapeHTML(reading.luckyGuide.luckyItem)}</div>
        </div>
        <div class="lucky-card">
          <div class="lucky-label">오늘의 핵심 키워드</div>
          <div class="lucky-val">${this.escapeHTML(reading.luckyGuide.keyKeyword)}</div>
        </div>
      `;
    }

    this.bindInterpretationButtons(reading);

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (this.readingDetailScrollArea) {
        this.readingDetailScrollArea.scrollTop = 0;
      }
    }
  }

  handleLocalFollowup(followupText) {
    if (!followupText || !followupText.trim() || this.drawnCards.length === 0) return;
    const query = followupText.trim();
    this.sound.unlock();
    this.sound.play("select", 0.35);

    const followupHTML = TarotInterpreter.getSpreadFollowupConsultation(
      this.drawnCards,
      query,
      this.readingHistory
    );

    const turnEl = document.createElement("div");
    turnEl.className = "followup-turn-card";
    turnEl.innerHTML = `
      <div class="followup-turn-question">💬 추가 질문 · ${this.escapeHTML(query)}</div>
      ${followupHTML}
    `;

    if (this.followupThreadList) {
      this.followupThreadList.appendChild(turnEl);
      turnEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    this.readingHistory.push({ role: "user", text: query });
    if (this.followInput) {
      this.followInput.value = "";
    }
  }

  bindInterpretationButtons(reading) {
    const btnRetrySame = document.getElementById("btn-retry-same");
    const btnChangeCat = document.getElementById("btn-change-category");
    const btnCopy = document.getElementById("btn-copy-reading");

    if (btnRetrySame) {
      btnRetrySame.onclick = () => {
        this.sound.unlock();
        this.startReadingForCategory(this.currentCategory, this.userCustomQuestion, this.perCardQuestions);
      };
    }

    if (btnChangeCat) {
      btnChangeCat.onclick = () => {
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        this.showCategoryScreen();
      };
    }

    if (btnCopy) {
      btnCopy.onclick = () => {
        this.sound.unlock();
        this.sound.play("tap", 0.4);
        const copyText = `[타로 운세 결과 - ${reading.categoryTitle}]\n${reading.summaryOneLine}\n\n` +
          reading.detailedPositions.map(p => `${p.positionNumber}. ${p.positionTitle}: ${p.cardNameKo}(${p.direction}) - ${p.coreMeaning} (${p.meaning})`).join("\n") +
          `\n\n${reading.categoryAdvice.replace(/<[^>]+>/g, "").replace(/[*#]/g, "")}\n행운의 색상: ${reading.luckyGuide.luckyColor} / 행운의 행동: ${reading.luckyGuide.luckyItem}`;

        navigator.clipboard.writeText(copyText).then(() => {
          const originalText = btnCopy.innerHTML;
          btnCopy.innerHTML = `<span>✅ 복사되었습니다!</span>`;
          setTimeout(() => {
            btnCopy.innerHTML = originalText;
          }, 2000);
        });
      };
    }
  }

  // ==========================================================================
  // 카드 HTML 템플릿 제너레이터
  // ==========================================================================
  getCardBackHTML() {
    return `
      <div class="card-back-art-wrap">
        <img
          class="card-back-img"
          src="assets/card-back.webp"
          onerror="this.onerror=null;this.src='assets/card-back.png';"
          alt="금빛 별자리 타로 카드 뒷면"
          draggable="false"
        />
      </div>
    `;
  }

  getCardFrontHTML(card, isReversed, isMini = false) {
    const dirClass = isReversed ? "reversed" : "upright";
    const dirText = isReversed ? "역방향" : "정방향";
    const artworkHTML = TarotCardArt.getArtworkSVG(card, isReversed, isMini);
    const nameKo = card.nameKo || card.name || "";
    const nameEn = card.nameEn || card.english || "";
    const coreMeaning = isReversed
      ? (card.coreReversed || card.reversed || "")
      : (card.coreUpright || card.upright || "");
    const miniClass = isMini ? "mini" : "";

    return `
      <div class="card-front-inner-border ${miniClass}">
        <div class="card-main-art-box ${miniClass}">
          ${artworkHTML}
        </div>
        <div class="card-footer-bottom ${miniClass}">
          <div class="card-title-row ${miniClass}">
            <strong class="card-name-ko ${miniClass}">${this.escapeHTML(nameKo)}</strong>
            <span class="card-direction-pill ${dirClass} ${miniClass}">${dirText}</span>
          </div>
          <small class="card-name-en ${miniClass}">${this.escapeHTML(nameEn)}</small>
          <span class="card-core-meaning ${miniClass}">${this.escapeHTML(coreMeaning)}</span>
        </div>
      </div>
    `;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.tarotApp = new TarotGameApp();
});
