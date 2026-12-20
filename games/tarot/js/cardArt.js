/**
 * LETUL TAROT 78장 원화 및 카드 비주얼 렌더러 (cardArt.js)
 * - 단순 도형/절차적 생성을 사용하지 않고 첨부된 개별 카드 원화(assets/art/*.webp),
 *   단일 이미지용 글씨 포함 PNG(assets/cards/*.png), 카드 뒷면(assets/card-back.webp)을 사용합니다.
 * - 역방향(isReversed)일 때는 그림(원화 이미지)만 180도 회전하며, 카드 이름과 뜻은 똑바로 표시합니다.
 */

class TarotCardArt {
  /**
   * 카드의 원화 이미지 경로 반환 (assets/art/<kitId>.webp)
   */
  static getArtPath(card) {
    if (!card) return "assets/card-back.webp";
    if (card.art) return card.art;
    if (card.kitId) return `assets/art/${card.kitId}.webp`;
    if (typeof window !== "undefined" && window.TAROT_CARD_ID_MAP && window.TAROT_CARD_ID_MAP[card.id]) {
      return `assets/art/${window.TAROT_CARD_ID_MAP[card.id]}.webp`;
    }
    return "assets/card-back.webp";
  }

  /**
   * 단일 이미지가 필요한 곳(도감, 단독 미리보기 등)을 위한 글씨 포함 PNG 경로 반환 (assets/cards/<kitId>.png)
   */
  static getPngPath(card) {
    if (!card) return "assets/card-back.png";
    if (card.png) return card.png;
    if (card.kitId) return `assets/cards/${card.kitId}.png`;
    if (typeof window !== "undefined" && window.TAROT_CARD_ID_MAP && window.TAROT_CARD_ID_MAP[card.id]) {
      return `assets/cards/${window.TAROT_CARD_ID_MAP[card.id]}.png`;
    }
    return "assets/card-back.png";
  }

  /**
   * 수정용 SVG 카드 경로 반환 (assets/cards/<kitId>.svg)
   */
  static getSvgCardPath(card) {
    if (!card) return "";
    if (card.card) return card.card;
    if (card.kitId) return `assets/cards/${card.kitId}.svg`;
    if (typeof window !== "undefined" && window.TAROT_CARD_ID_MAP && window.TAROT_CARD_ID_MAP[card.id]) {
      return `assets/cards/${window.TAROT_CARD_ID_MAP[card.id]}.svg`;
    }
    return "";
  }

  /**
   * 글씨 없는 원화 이미지 HTML 반환 (역방향일 때 그림만 180도 회전)
   */
  static getArtworkSVG(card, isReversed, isMini = false) {
    const artSrc = this.getArtPath(card);
    const pngFallback = this.getPngPath(card);
    const nameKo = card ? (card.nameKo || card.name || "") : "타로 카드";
    const nameEn = card ? (card.nameEn || card.english || "") : "";
    const revClass = isReversed ? "is-reversed-art" : "is-upright-art";
    const miniClass = isMini ? "mini" : "";

    return `
      <div class="tarot-art-frame ${revClass} ${miniClass}">
        <img
          class="tarot-art-img ${revClass}"
          src="${artSrc}"
          onerror="this.onerror=null;this.src='${pngFallback}';"
          alt="${nameKo} (${nameEn}) 카드 일러스트"
          draggable="false"
        />
      </div>
    `;
  }
}

if (typeof window !== "undefined") {
  window.TarotCardArt = TarotCardArt;
}
