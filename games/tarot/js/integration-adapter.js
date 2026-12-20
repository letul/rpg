/**
 * LETUL TAROT 로컬 해석 연결 어댑터 (integration-adapter.js)
 * - tarot:draw-complete 이벤트를 수신하여 문자열 카드 ID(major_00_fool 등)와
 *   기존 숫자 카드 ID(0~77) 대응표(TAROT_CARD_ID_MAP / getTarotCardById)로 변환한 뒤
 *   기존 프로젝트의 로컬 해석 함수(read / chat / yesno)로 전달합니다.
 */

window.connectTarotUI = function ({
  root = document.querySelector("#tarot-launcher") || document.body,
  read,
  chat,
  yesno
} = {}) {
  const resolveCard = (idOrCard) => {
    if (!idOrCard && idOrCard !== 0) return null;
    if (typeof idOrCard === "object" && idOrCard.nameKo) return idOrCard;
    if (typeof window.getTarotCardById === "function") {
      return window.getTarotCardById(idOrCard);
    }
    if (window.TAROT_CARDS_BY_ID) {
      return window.TAROT_CARDS_BY_ID.get(idOrCard) || null;
    }
    return null;
  };

  const handle = (e) => {
    const payload = e.detail || {};
    const mappedCards = Array.isArray(payload.cards)
      ? payload.cards.map((item, idx) => {
          const cardObj = resolveCard(item.card || item.id || item.numId);
          return {
            ...item,
            id: cardObj ? cardObj.kitId : item.id,
            numId: cardObj ? cardObj.id : item.numId,
            card: cardObj || item.card,
            isReversed: Boolean(item.reversed ?? item.isReversed),
            reversed: Boolean(item.reversed ?? item.isReversed),
            index: typeof item.index === "number" ? item.index : idx
          };
        })
      : [];

    const enrichedPayload = {
      ...payload,
      cards: mappedCards
    };

    const fn =
      payload.mode === "chat"
        ? chat
        : payload.mode === "yesno"
        ? yesno
        : read;

    if (typeof fn !== "function") {
      console.warn("해당 모드의 기존 로컬 해석 함수를 연결해 주세요.");
      return;
    }
    fn(enrichedPayload);
  };

  root.addEventListener("tarot:draw-complete", handle);
  return () => root.removeEventListener("tarot:draw-complete", handle);
};
