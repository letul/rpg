/**
 * MOONLIT TAROT LIBRARY - Universal Self-Contained Bundle
 * 청화백자 & 백자개 동양풍 타로 서재 78장 전카드 통합 번들
 * (file:/// 로컬 파일 및 http:// 웹 서버 환경 모두에서 100% 즉시 구동)
 */
(function() {
"use strict";


// ==================== SOURCE: js/tarot-data.js ====================
/**
 * MOONLIT TAROT LIBRARY - Comprehensive 78 Tarot Cards Database
 * 청화백자 & 백자개 동양풍 타로 서재 78장 전카드 데이터베이스
 */

const ELEMENTS = {
  FIRE: { name: '불 (Fire)', suit: 'WANDS', color: '#D97746', desc: '열정, 행동, 창조, 추진력, 생명력' },
  WATER: { name: '물 (Water)', suit: 'CUPS', color: '#3B82A6', desc: '감정, 사랑, 관계, 직관, 내면의 흐름' },
  AIR: { name: '바람 (Air)', suit: 'SWORDS', color: '#7E9BB8', desc: '생각, 이성, 판단, 갈등, 진실, 소통' },
  EARTH: { name: '흙 (Earth)', suit: 'PENTACLES', color: '#688863', desc: '현실, 물질, 결실, 안정, 직업, 몸' }
};

const SUITS = {
  MAJOR: { id: 'MAJOR', name: '메이저 아르카나', nameEn: 'Major Arcana', desc: '인생의 거대한 전환점과 영혼의 원형적 여정' },
  WANDS: { id: 'WANDS', name: '완드 (지팡이)', nameEn: 'Wands', element: 'FIRE', desc: '열정과 행동, 창작과 의지의 발현' },
  CUPS: { id: 'CUPS', name: '컵 (잔)', nameEn: 'Cups', element: 'WATER', desc: '마음의 물결, 사랑과 유대, 정서적 교감' },
  SWORDS: { id: 'SWORDS', name: '소드 (검)', nameEn: 'Swords', element: 'AIR', desc: '명석한 지혜와 결단, 이성과 고뇌의 칼날' },
  PENTACLES: { id: 'PENTACLES', name: '펜타클 (동전)', nameEn: 'Pentacles', element: 'EARTH', desc: '대지의 결실, 재정적 안정과 구체적 성취' }
};

const TAROT_DATABASE = [
  // ==================== MAJOR ARCANA (0 ~ 21) ====================
  {
    CARD_ID: 'major_00',
    LETUL_ID: 'major_00_fool',
    NAME_SHORT_KO: '바보',
    ALIASES: ["바보 (광대)","바보","The Fool","광대"],
    UPRIGHT_SUMMARY: '새로운 시작 · 자유 · 모험',
    REVERSED_SUMMARY: '무모함 · 준비 부족',
    ART_PATH: 'assets/art/major_00_fool.webp',
    CARD_SVG_PATH: 'assets/cards/major_00_fool.svg',
    PNG_PATH: 'assets/cards/major_00_fool.png',
    NAME: 'The Fool',
    NAME_KO: '바보 (광대)',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 0,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['새로운 시작', '자유', '모험', '순수함', '가능성', '도전'],
    REVERSED_KEYWORDS: ['무모함', '충동', '준비 부족', '현실 도피', '방향 상실'],
    CORE_MEANING: '아직 정해지지 않은 미래로 첫발을 내딛는 순백의 순간.',
    SYMBOLS: '안개 낀 절벽 끝, 새벽의 여명, 하얀 꽃과 나비, 깃털 달린 지팡이, 길들여지지 않은 바람',
    LOVE_MEANING: '계산 없는 순수한 끌림, 새로운 인연의 시작, 속박 없는 가벼운 사랑.',
    CAREER_MEANING: '미지의 영역으로의 도전, 새로운 프로젝트나 이직, 기성 체계를 벗어난 창의적 기획.',
    MONEY_MEANING: '금전적 얽매임에서 벗어남, 다만 무계획한 지출과 충동적 투자에 대한 주의 필요.',
    RELATIONSHIP_MEANING: '편견 없이 사람을 대하는 태도, 자유롭지만 때로는 책임감이 옅을 수 있는 관계.',
    ADVICE: '두려움 없이 첫 발을 내딛되, 발밑의 낭떠러지를 한 번은 내려다보는 직관을 챙기세요.',
    SHADOW_MEANING: '자유를 핑계로 책임을 회피하고 있지는 않은지 돌아보아야 합니다.'
  },
  {
    CARD_ID: 'major_01',
    LETUL_ID: 'major_01_magician',
    NAME_SHORT_KO: '마법사',
    ALIASES: ["마법사","The Magician"],
    UPRIGHT_SUMMARY: '실행력 · 재능 · 창조',
    REVERSED_SUMMARY: '기만 · 재능 낭비',
    ART_PATH: 'assets/art/major_01_magician.webp',
    CARD_SVG_PATH: 'assets/cards/major_01_magician.svg',
    PNG_PATH: 'assets/cards/major_01_magician.png',
    NAME: 'The Magician',
    NAME_KO: '마법사',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 1,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['창조', '실행력', '재능', '의지', '자신감', '가능성'],
    REVERSED_KEYWORDS: ['재능 낭비', '조작', '자신감 부족', '계획만 세움', '속임수'],
    CORE_MEANING: '이미 가지고 있는 도구와 재능을 벼려 현실을 변화시키는 힘.',
    SYMBOLS: '사원소(완드·컵·검·동전)의 제단, 하늘과 땅을 잇는 손짓, 무한대(∞)의 띠, 붉은 도포와 흰 백합',
    LOVE_MEANING: '매력적인 언변과 주도권, 적극적인 호감 표현, 흥미진진한 새로운 관계의 형성.',
    CAREER_MEANING: '탁월한 기획력과 실행력, 다재다능한 능력 발휘, 주도적으로 판을 이끄는 역량.',
    MONEY_MEANING: '자신의 기술과 재능을 통해 실질적 부를 창출할 수 있는 잠재력과 시기.',
    RELATIONSHIP_MEANING: '화술과 매너로 사람을 사로잡는 관계, 솔직함이 동반될 때 진정한 신뢰 구축.',
    ADVICE: '모든 자원은 이미 준비되어 있습니다. 더 이상 망설이지 말고 의지를 행동으로 옮기세요.',
    SHADOW_MEANING: '화려한 겉포장이나 언변으로 본질적인 부족함을 감추려 하지 마세요.'
  },
  {
    CARD_ID: 'major_02',
    LETUL_ID: 'major_02_high_priestess',
    NAME_SHORT_KO: '여사제',
    ALIASES: ["여사제","The High Priestess","고위 여사제","여교황"],
    UPRIGHT_SUMMARY: '직관 · 내면 · 비밀',
    REVERSED_SUMMARY: '직관 무시 · 감춰진 사실',
    ART_PATH: 'assets/art/major_02_high_priestess.webp',
    CARD_SVG_PATH: 'assets/cards/major_02_high_priestess.svg',
    PNG_PATH: 'assets/cards/major_02_high_priestess.png',
    NAME: 'The High Priestess',
    NAME_KO: '여사제',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 2,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['직관', '비밀', '내면', '지혜', '침묵', '무의식'],
    REVERSED_KEYWORDS: ['직관 무시', '비밀의 폭로', '혼란', '감정 억압', '정보 부족'],
    CORE_MEANING: '아직 말로 다 설명할 수 없는 것을 느끼고 관조하는 고요한 내면의 지혜.',
    SYMBOLS: '두 개의 기둥(흑과 백), 초승달 발판, 닫힌 지혜의 서책, 석류와 연꽃 문양의 장막, 깊은 물결',
    LOVE_MEANING: '말하지 않아도 통하는 깊은 감정선, 짝사랑이나 숨겨진 감정, 영적인 교감.',
    CAREER_MEANING: '학문, 연구, 심리, 데이터 분석 등 은밀하고 깊이 있는 지적 활동에 적합한 흐름.',
    MONEY_MEANING: '드러나지 않은 정보, 조급한 투자보다는 관망하며 흐름을 읽는 통찰이 유리.',
    RELATIONSHIP_MEANING: '속마음을 쉽게 열지 않으나 한번 맺은 인연에 깊은 통찰을 건네는 신중한 관계.',
    ADVICE: '주변의 소음을 끄고 당신의 가장 깊은 내면의 목소리와 직관에 귀를 기울이세요.',
    SHADOW_MEANING: '차갑게 벽을 치거나 감정을 지나치게 억누르고 있지는 않은지 살피세요.'
  },
  {
    CARD_ID: 'major_03',
    LETUL_ID: 'major_03_empress',
    NAME_SHORT_KO: '여황제',
    ALIASES: ["여황제","The Empress"],
    UPRIGHT_SUMMARY: '풍요 · 돌봄 · 창조성',
    REVERSED_SUMMARY: '과잉보호 · 의존',
    ART_PATH: 'assets/art/major_03_empress.webp',
    CARD_SVG_PATH: 'assets/cards/major_03_empress.svg',
    PNG_PATH: 'assets/cards/major_03_empress.png',
    NAME: 'The Empress',
    NAME_KO: '여황제',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 3,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['풍요', '사랑', '창조성', '성장', '아름다움', '돌봄'],
    REVERSED_KEYWORDS: ['과잉보호', '의존', '창조성 정체', '질투', '풍요의 불균형'],
    CORE_MEANING: '생명을 따스하게 품어 키우고 사랑과 풍요를 현실에 꽃피우는 힘.',
    SYMBOLS: '탐스러운 석류와 복숭아 숲, 부드러운 비단 옷, 열두 개 별의 관, 흐르는 생명수 폭포',
    LOVE_MEANING: '따뜻한 모성적 배려, 깊은 안정감과 풍요로운 애정, 결실을 맺는 사랑.',
    CAREER_MEANING: '아이디어가 현실의 결실로 무르익는 시기, 예술적 감각과 생산성 극대화.',
    MONEY_MEANING: '물질적 안정과 번영, 노력의 결실이 손에 쥐어지는 여유로운 흐름.',
    RELATIONSHIP_MEANING: '상대를 편안하게 감싸주는 포용력, 서로의 성장을 축복하는 기름진 관계.',
    ADVICE: '스스로와 주변을 아낌없이 대접하고, 결실이 자연스레 무르익을 때까지 여유를 가지세요.',
    SHADOW_MEANING: '과도한 참견이나 감정적 의존으로 상대의 자립을 해치지 않도록 주의하세요.'
  },
  {
    CARD_ID: 'major_04',
    LETUL_ID: 'major_04_emperor',
    NAME_SHORT_KO: '황제',
    ALIASES: ["황제","The Emperor"],
    UPRIGHT_SUMMARY: '질서 · 책임 · 안정',
    REVERSED_SUMMARY: '독단 · 경직',
    ART_PATH: 'assets/art/major_04_emperor.webp',
    CARD_SVG_PATH: 'assets/cards/major_04_emperor.svg',
    PNG_PATH: 'assets/cards/major_04_emperor.png',
    NAME: 'The Emperor',
    NAME_KO: '황제',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 4,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['권위', '질서', '안정', '책임', '리더십', '구조'],
    REVERSED_KEYWORDS: ['독재', '통제', '고집', '권위 남용', '불안정한 기반'],
    CORE_MEANING: '혼란과 무질서 속에서 단단한 바위 같은 질서와 뼈대를 세우는 힘.',
    SYMBOLS: '돌로 깎은 옥좌, 붉은 산맥, 황금 홀과 보주, 숫양의 머리 조각, 갑옷 위의 비단 도포',
    LOVE_MEANING: '믿음직하고 책임감 있는 태도, 보호받는 안정감, 다만 감정 표현의 서투름 주의.',
    CAREER_MEANING: '조직의 중심축, 강력한 리더십, 명확한 체계 구축과 규율을 통한 성공.',
    MONEY_MEANING: '철저한 자산 관리, 흔들리지 않는 재정적 기반 구축과 체계적 운용.',
    RELATIONSHIP_MEANING: '기본 규칙과 신뢰가 분명한 관계, 한 사람이 과도하게 통제하려는 경향 조율 필요.',
    ADVICE: '흔들리지 않는 원칙과 규율로 현재의 영역을 수호하고 명확한 기준을 세우세요.',
    SHADOW_MEANING: '경직된 완고함이나 권위의식으로 소통의 문을 닫아걸지 마십시오.'
  },
  {
    CARD_ID: 'major_05',
    LETUL_ID: 'major_05_hierophant',
    NAME_SHORT_KO: '교황',
    ALIASES: ["교황 (대사제)","교황","The Hierophant","대사제","법황"],
    UPRIGHT_SUMMARY: '전통 · 배움 · 신념',
    REVERSED_SUMMARY: '관습의 속박 · 신념 재검토',
    ART_PATH: 'assets/art/major_05_hierophant.webp',
    CARD_SVG_PATH: 'assets/cards/major_05_hierophant.svg',
    PNG_PATH: 'assets/cards/major_05_hierophant.png',
    NAME: 'The Hierophant',
    NAME_KO: '교황 (대사제)',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 5,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['전통', '교육', '신념', '규칙', '조언', '제도'],
    REVERSED_KEYWORDS: ['관습에 대한 반항', '고정관념', '맹목적 믿음', '새로운 방식 필요'],
    CORE_MEANING: '시대를 건너온 배움과 전통, 사회적 합의와 올바른 스승의 가르침.',
    SYMBOLS: '삼중관, 교황의 십자가 지팡이, 열쇠 두 개, 두 명의 사제, 오래된 사원의 기둥',
    LOVE_MEANING: '공식적인 승인과 결실(결혼, 공인된 관계), 가치관이 일치하는 전통적 만남.',
    CAREER_MEANING: '멘토의 훌륭한 조언, 공인된 자격증 취득, 기존 시스템 내에서의 순조로운 승진.',
    MONEY_MEANING: '안전하고 정석적인 자산 증식, 보수적인 금융 상품, 법적 규범 준수.',
    RELATIONSHIP_MEANING: '서로에게 지혜를 주는 신뢰의 관계, 스승과 제자 같은 존중의 유대.',
    ADVICE: '경험 많은 이의 조언을 구하고, 검증된 도리와 순리를 따라 원칙대로 행하세요.',
    SHADOW_MEANING: '낡은 틀이나 타인의 시선에 갇혀 자신의 독창성을 잃지 않도록 분별하세요.'
  },
  {
    CARD_ID: 'major_06',
    LETUL_ID: 'major_06_lovers',
    NAME_SHORT_KO: '연인',
    ALIASES: ["연인","The Lovers"],
    UPRIGHT_SUMMARY: '관계 · 선택 · 조화',
    REVERSED_SUMMARY: '불화 · 가치관 충돌',
    ART_PATH: 'assets/art/major_06_lovers.webp',
    CARD_SVG_PATH: 'assets/cards/major_06_lovers.svg',
    PNG_PATH: 'assets/cards/major_06_lovers.png',
    NAME: 'The Lovers',
    NAME_KO: '연인',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 6,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['사랑', '선택', '조화', '관계', '가치관', '결합'],
    REVERSED_KEYWORDS: ['갈등', '잘못된 선택', '관계 불균형', '가치관 충돌', '이별'],
    CORE_MEANING: '단순한 로맨스를 넘어, 영혼의 온전한 결합과 가치관에 입각한 중요한 선택.',
    SYMBOLS: '빛을 비추는 천사, 생명나무와 지혜나무, 마주보는 두 영혼, 갈림길의 여명',
    LOVE_MEANING: '마음과 영혼이 깊이 통하는 이상적인 교감, 강렬한 끌림과 상호 헌신.',
    CAREER_MEANING: '마음이 맞는 이상적인 동업자와의 협력, 진정 가슴 뛰는 분야로의 진로 선택.',
    MONEY_MEANING: '상호 신뢰를 바탕으로 한 경제적 협력, 가치관에 부합하는 올바른 투자 결정.',
    RELATIONSHIP_MEANING: '거울처럼 서로를 비추는 동반자적 관계, 조화와 깊은 연대감.',
    ADVICE: '마음의 진실한 나침반을 따르되, 선택에 따르는 책임을 온전히 받아들이세요.',
    SHADOW_MEANING: '선택의 순간을 두려워해 갈등을 미루거나 피상적 유혹에 현혹되지 마세요.'
  },
  {
    CARD_ID: 'major_07',
    LETUL_ID: 'major_07_chariot',
    NAME_SHORT_KO: '전차',
    ALIASES: ["전차","The Chariot"],
    UPRIGHT_SUMMARY: '의지 · 전진 · 승리',
    REVERSED_SUMMARY: '통제 상실 · 방향 혼란',
    ART_PATH: 'assets/art/major_07_chariot.webp',
    CARD_SVG_PATH: 'assets/cards/major_07_chariot.svg',
    PNG_PATH: 'assets/cards/major_07_chariot.png',
    NAME: 'The Chariot',
    NAME_KO: '전차',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 7,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['전진', '의지', '승리', '목표', '통제', '추진력'],
    REVERSED_KEYWORDS: ['방향 상실', '과도한 추진', '갈등', '실패', '통제력 부족'],
    CORE_MEANING: '서로 다른 방향으로 날뛰는 힘들을 하나의 고삐로 쥐고 돌파하는 강철 같은 의지.',
    SYMBOLS: '별빛 캐노피의 전차, 흑과 백의 해태/스핑크스, 황금 갑옷, 성곽을 뒤로하고 달리는 모습',
    LOVE_MEANING: '목표를 향한 거침없는 직진, 난관을 극복하고 쟁취하는 열정적인 사랑.',
    CAREER_MEANING: '경쟁에서의 확고한 승리, 강력한 추진력으로 프로젝트 완수, 빠른 승진과 도약.',
    MONEY_MEANING: '공격적인 목표 달성, 단호한 결단을 통해 쟁취하는 실질적 재정 성과.',
    RELATIONSHIP_MEANING: '주도적으로 이끌어가는 관계, 상대방의 페이스를 배려하는 브레이크 조율 필요.',
    ADVICE: '목표에 시선을 고정하고 상반된 감정을 단단히 통제하며 흔들림 없이 돌파하세요.',
    SHADOW_MEANING: '속도에 취해 주변을 살피지 못하거나 폭주하지 않도록 고삐를 점검하세요.'
  },
  {
    CARD_ID: 'major_08',
    LETUL_ID: 'major_08_strength',
    NAME_SHORT_KO: '힘',
    ALIASES: ["힘","Strength"],
    UPRIGHT_SUMMARY: '용기 · 인내 · 온화한 힘',
    REVERSED_SUMMARY: '자신감 부족 · 충동',
    ART_PATH: 'assets/art/major_08_strength.webp',
    CARD_SVG_PATH: 'assets/cards/major_08_strength.svg',
    PNG_PATH: 'assets/cards/major_08_strength.png',
    NAME: 'Strength',
    NAME_KO: '힘',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 8,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['용기', '인내', '내면의 힘', '자제력', '온화함'],
    REVERSED_KEYWORDS: ['자신감 부족', '두려움', '감정 폭발', '인내심 부족'],
    CORE_MEANING: '거친 폭력이나 강압이 아니라 온화한 자비와 불굴의 인내로 맹수를 길들이는 힘.',
    SYMBOLS: '사자의 입을 부드럽게 어루만지는 여인, 머리 위의 무한대(∞) 관, 흰 백합꽃 넝쿨, 온화한 미소',
    LOVE_MEANING: '상대의 거친 면모를 따뜻하게 품어 안는 진정한 사랑, 인내로 피어나는 굳건한 신뢰.',
    CAREER_MEANING: '감정 소모가 큰 상황에서도 흔들리지 않는 침착함, 부드러운 카리스마로 사람을 설득함.',
    MONEY_MEANING: '충동적인 소비 욕구를 다스리는 자제력, 묵묵한 인내를 통해 얻는 재정적 안정.',
    RELATIONSHIP_MEANING: '갈등 앞에서 화를 내기보다 온화함과 진심으로 상대의 마음을 녹이는 관계.',
    ADVICE: '소리 지르지 않아도 진실은 힘이 있습니다. 부드러움이 가장 강한 무기임을 믿으세요.',
    SHADOW_MEANING: '속으로 끓어오르는 분노를 무조건 억누르다 자멸하지 말고 지혜롭게 어루만지세요.'
  },
  {
    CARD_ID: 'major_09',
    LETUL_ID: 'major_09_hermit',
    NAME_SHORT_KO: '은둔자',
    ALIASES: ["은둔자","The Hermit"],
    UPRIGHT_SUMMARY: '성찰 · 탐구 · 지혜',
    REVERSED_SUMMARY: '고립 · 회피',
    ART_PATH: 'assets/art/major_09_hermit.webp',
    CARD_SVG_PATH: 'assets/cards/major_09_hermit.svg',
    PNG_PATH: 'assets/cards/major_09_hermit.png',
    NAME: 'The Hermit',
    NAME_KO: '은둔자',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 9,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['고독', '성찰', '지혜', '탐구', '자기이해'],
    REVERSED_KEYWORDS: ['고립', '외로움', '지나친 생각', '현실 회피'],
    CORE_MEANING: '바깥세상의 소란을 뒤로하고 눈 덮인 산길에서 자신의 등불을 밝혀 내면을 비추는 시간.',
    SYMBOLS: '육각별이 빛나는 등불, 긴 지팡이, 눈 덮인 고요한 산봉우리, 회색 두루마기',
    LOVE_MEANING: '혼자만의 시간이 필요한 휴지기, 관계의 진정한 의미를 되돌아보는 깊은 성찰.',
    CAREER_MEANING: '전문 지식의 심화, 홀로 몰입하는 연구 및 집필, 장인정신과 내공의 축적.',
    MONEY_MEANING: '세속적 욕심을 내려놓고 본질적 가치에 집중, 소박하고 검소한 안정 유지.',
    RELATIONSHIP_MEANING: '많은 사람 속의 얕은 교류보다 깊이 있는 한 줄기 대화를 나누는 현명한 거리두기.',
    ADVICE: '주변의 기대에서 한 걸음 물러나 침묵 속에서 당신 자신의 진짜 목소리를 경청하세요.',
    SHADOW_MEANING: '고독이 두려워 스스로를 차가운 벽 속에 가두는 고립으로 변질되지 않게 주의하세요.'
  },
  {
    CARD_ID: 'major_10',
    LETUL_ID: 'major_10_wheel',
    NAME_SHORT_KO: '운명의 수레바퀴',
    ALIASES: ["운명의 수레바퀴","Wheel of Fortune"],
    UPRIGHT_SUMMARY: '전환 · 순환 · 기회',
    REVERSED_SUMMARY: '변화 저항 · 반복',
    ART_PATH: 'assets/art/major_10_wheel.webp',
    CARD_SVG_PATH: 'assets/cards/major_10_wheel.svg',
    PNG_PATH: 'assets/cards/major_10_wheel.png',
    NAME: 'Wheel of Fortune',
    NAME_KO: '운명의 수레바퀴',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 10,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['운명', '변화', '기회', '전환점', '순환', '행운'],
    REVERSED_KEYWORDS: ['불운', '반복되는 문제', '변화에 대한 저항', '정체'],
    CORE_MEANING: '모든 것이 영원히 머물지 않고 끊임없이 순환하며 상승하는 운명의 계절.',
    SYMBOLS: '거대한 청화백자 문양의 회전 바퀴, 네 귀퉁이의 날개 달린 사신수, 별자리 궤도, 운명의 밧줄',
    LOVE_MEANING: '운명적인 만남, 타이밍의 일치, 오랜 인연의 재회나 급격한 관계 발전.',
    CAREER_MEANING: '예상치 못한 천재일우의 기회, 흐름의 급반전, 판도가 바뀌는 결정적 분기점.',
    MONEY_MEANING: '재정적 흐름의 긍정적 전환, 뜻밖의 행운이나 보상, 타이밍을 잡아야 할 때.',
    RELATIONSHIP_MEANING: '거역할 수 없는 시절인연, 인연의 순환 속에서 배우는 겸손과 수용.',
    ADVICE: '거대한 변화의 파도가 밀려옵니다. 바퀴의 중심에 서서 평정심을 유지하며 올라타세요.',
    SHADOW_MEANING: '모든 것을 요행이나 운명 탓으로 돌리며 스스로의 선택권을 포기하지 마십시오.'
  },
  {
    CARD_ID: 'major_11',
    LETUL_ID: 'major_11_justice',
    NAME_SHORT_KO: '정의',
    ALIASES: ["정의","Justice"],
    UPRIGHT_SUMMARY: '균형 · 공정 · 책임',
    REVERSED_SUMMARY: '불공정 · 판단의 편향',
    ART_PATH: 'assets/art/major_11_justice.webp',
    CARD_SVG_PATH: 'assets/cards/major_11_justice.svg',
    PNG_PATH: 'assets/cards/major_11_justice.png',
    NAME: 'Justice',
    NAME_KO: '정의',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 11,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['공정함', '진실', '균형', '책임', '판단', '결과'],
    REVERSED_KEYWORDS: ['불공정', '책임 회피', '편견', '잘못된 판단'],
    CORE_MEANING: '뿌린 대로 거두는 인과의 법칙, 감정을 배제하고 진실의 거울로 무게를 다는 균형.',
    SYMBOLS: '황금 저울, 양날의 진실의 검, 보라색 휘장, 두 개의 반듯한 석조 기둥, 정면을 응시하는 눈',
    LOVE_MEANING: '서로 주고받는 정직한 기브 앤 테이크, 도덕적이고 투명한 관계, 법적 혼인 계약.',
    CAREER_MEANING: '공정한 평가와 보상, 계약서 검토, 분쟁의 명쾌한 해결, 객관적인 의사결정.',
    MONEY_MEANING: '합당한 대가와 정직한 정산, 세무와 법률 문제의 깔끔한 처리.',
    RELATIONSHIP_MEANING: '한쪽에 치우침 없는 평등한 존중, 감정적 왜곡 없이 팩트에 기반한 소통.',
    ADVICE: '사사로운 감정에 휘둘리지 말고 객관적 사실을 직시하며 자신의 행동에 책임을 지세요.',
    SHADOW_MEANING: '지나치게 결백하거나 매정하게 타인을 재단하여 인간미를 잃지 마십시오.'
  },
  {
    CARD_ID: 'major_12',
    LETUL_ID: 'major_12_hanged_man',
    NAME_SHORT_KO: '매달린 사람',
    ALIASES: ["매달린 사람","The Hanged Man"],
    UPRIGHT_SUMMARY: '관점 전환 · 멈춤 · 수용',
    REVERSED_SUMMARY: '정체 · 헛된 희생',
    ART_PATH: 'assets/art/major_12_hanged_man.webp',
    CARD_SVG_PATH: 'assets/cards/major_12_hanged_man.svg',
    PNG_PATH: 'assets/cards/major_12_hanged_man.png',
    NAME: 'The Hanged Man',
    NAME_KO: '매달린 사람',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 12,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['멈춤', '희생', '새로운 관점', '기다림', '내려놓음'],
    REVERSED_KEYWORDS: ['정체', '집착', '불필요한 희생', '변화 거부'],
    CORE_MEANING: '발버둥 치기를 멈추고 거꾸로 매달림으로써 세상을 완전히 다른 각도에서 통찰하는 깨달음.',
    SYMBOLS: 'T자형 푸른 소나무, 거꾸로 매달린 발목, 평온한 표정과 머리 뒤의 황금빛 후광, 엮인 다리',
    LOVE_MEANING: '상대를 위해 잠시 자신을 내려놓는 헌신, 관점의 전환으로 이해하게 되는 연인의 마음.',
    CAREER_MEANING: '당장 가시적 성과는 없으나 내부의 통찰이 무르익는 휴식기, 새로운 아이디어의 태동.',
    MONEY_MEANING: '금전의 흐름이 일시적으로 정체되나, 물질에 대한 집착을 비워내야 할 시점.',
    RELATIONSHIP_MEANING: '내 주장만 고집하기보다 상대의 눈높이로 세상을 바라보며 맺는 깊은 화해.',
    ADVICE: '억지로 강행하려 하지 말고 흐름에 몸을 맡긴 채, 세상을 다른 눈으로 관찰하세요.',
    SHADOW_MEANING: '아무런 의미 없는 자기연민이나 피해의식에 젖어 허송세월하지 않도록 경계하세요.'
  },
  {
    CARD_ID: 'major_13',
    LETUL_ID: 'major_13_death',
    NAME_SHORT_KO: '죽음',
    ALIASES: ["죽음 (변화와 종결)","죽음","Death"],
    UPRIGHT_SUMMARY: '마무리 · 변화 · 새 출발',
    REVERSED_SUMMARY: '변화 거부 · 미련',
    ART_PATH: 'assets/art/major_13_death.webp',
    CARD_SVG_PATH: 'assets/cards/major_13_death.svg',
    PNG_PATH: 'assets/cards/major_13_death.png',
    NAME: 'Death',
    NAME_KO: '죽음 (변화와 종결)',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 13,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['종결', '변화', '재탄생', '정리', '새로운 시작'],
    REVERSED_KEYWORDS: ['변화 거부', '집착', '과거에 머무름', '지연'],
    CORE_MEANING: '오래된 허물이 벗겨지고 마른 잎이 떨어져야만 새로운 싹이 움트는 거룩한 재생의 관문.',
    SYMBOLS: '검은 깃발의 신비한 백장미, 백마를 탄 형상, 수평선 너머 떠오르는 새벽 태양, 시든 꽃 옆의 새싹',
    LOVE_MEANING: '낡고 병든 관계의 마침표, 환골탈태하여 완전히 새로운 차원으로 거듭나는 애정.',
    CAREER_MEANING: '기존 프로젝트나 직무의 완전한 종결, 새로운 분야로의 전면적인 전환과 도약.',
    MONEY_MEANING: '오래된 부채나 잘못된 소비 습관의 청산, 백지에서 다시 시작하는 재정 설계.',
    RELATIONSHIP_MEANING: '수명을 다한 인연을 고요히 보내주는 성숙함, 더 나은 나를 위한 결단.',
    ADVICE: '이미 끝난 것을 억지로 붙들지 마세요. 문이 하나 닫혀야만 다음 문이 활짝 열립니다.',
    SHADOW_MEANING: '익숙함에 안주하여 썩어가는 과거의 잔해를 붙들고 새 생명을 가로막지 마세요.'
  },
  {
    CARD_ID: 'major_14',
    LETUL_ID: 'major_14_temperance',
    NAME_SHORT_KO: '절제',
    ALIASES: ["절제","Temperance"],
    UPRIGHT_SUMMARY: '조율 · 회복 · 균형',
    REVERSED_SUMMARY: '불균형 · 과도함',
    ART_PATH: 'assets/art/major_14_temperance.webp',
    CARD_SVG_PATH: 'assets/cards/major_14_temperance.svg',
    PNG_PATH: 'assets/cards/major_14_temperance.png',
    NAME: 'Temperance',
    NAME_KO: '절제',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 14,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['균형', '조화', '치유', '절제', '인내', '조율'],
    REVERSED_KEYWORDS: ['불균형', '과잉', '조급함', '감정 기복'],
    CORE_MEANING: '극단에 치우치지 않고 서로 다른 두 빛깔의 물을 하나의 조화로운 흐름으로 섞어내는 연금술.',
    SYMBOLS: '두 개의 청화 잔 사이를 흐르는 푸른 물줄기, 한 발은 물에 한 발은 흙에 둔 천사, 붓꽃과 아침 햇살',
    LOVE_MEANING: '극적인 갈등 없는 평온하고 잔잔한 애정, 서로의 차이를 서서히 융합해가는 성숙한 사랑.',
    CAREER_MEANING: '원활한 중재와 조율, 팀워크의 화합, 무리하지 않고 완급을 조절하는 현명한 진행.',
    MONEY_MEANING: '수입과 지출의 절묘한 균형, 극단적 투자를 피하고 안정된 흐름을 유지하는 절제.',
    RELATIONSHIP_MEANING: '상대방의 의견과 나의 주장을 적절히 배합하여 만들어내는 편안한 동행.',
    ADVICE: '조급함을 버리고 두 가지 가치 사이에서 중용을 지키며 서서히 스며들게 하세요.',
    SHADOW_MEANING: '좋은 게 좋은 것이라며 문제의 본질을 어물쩍 넘어가거나 우유부단해지지 마세요.'
  },
  {
    CARD_ID: 'major_15',
    LETUL_ID: 'major_15_devil',
    NAME_SHORT_KO: '악마',
    ALIASES: ["악마","The Devil"],
    UPRIGHT_SUMMARY: '집착 · 유혹 · 속박',
    REVERSED_SUMMARY: '해방 · 집착 자각',
    ART_PATH: 'assets/art/major_15_devil.webp',
    CARD_SVG_PATH: 'assets/cards/major_15_devil.svg',
    PNG_PATH: 'assets/cards/major_15_devil.png',
    NAME: 'The Devil',
    NAME_KO: '악마',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 15,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['집착', '욕망', '유혹', '물질', '중독', '속박'],
    REVERSED_KEYWORDS: ['해방', '집착에서 벗어남', '깨달음', '관계 정리'],
    CORE_MEANING: '스스로를 옭아매고 있다고 믿는 사슬의 실체를 직시하고 환영에서 깨어나는 순간.',
    SYMBOLS: '어둡고 화려한 누각, 목에 걸린 헐거운 쇠사슬, 횃불, 뿔 달린 형상, 유혹의 포도주 잔',
    LOVE_MEANING: '치명적인 육체적 끌림, 벗어나기 힘든 집착과 질투, 유독하지만 끊기 어려운 관계.',
    CAREER_MEANING: '과중한 업무에 묶인 노예 상태, 물질적 보상에 눈이 멀어 영혼을 소모하는 현실.',
    MONEY_MEANING: '과도한 탐욕, 도박이나 일확천금을 노리는 위험한 유혹, 물질 만능주의의 함정.',
    RELATIONSHIP_MEANING: '의존과 통제로 얼룩진 유대, 사슬의 고리는 사실 당신의 손으로 언제든 벗을 수 있습니다.',
    ADVICE: '당신을 묶고 있는 것이 외부의 힘인지, 아니면 당신 내면의 두려움과 욕망인지 직시하세요.',
    SHADOW_MEANING: '달콤한 독에 취해 스스로 자유의지를 포기하고 핑계만 대지 마십시오.'
  },
  {
    CARD_ID: 'major_16',
    LETUL_ID: 'major_16_tower',
    NAME_SHORT_KO: '탑',
    ALIASES: ["탑 (붕괴와 해방)","탑","The Tower"],
    UPRIGHT_SUMMARY: '충격 · 붕괴 · 진실',
    REVERSED_SUMMARY: '변화 회피 · 불안 누적',
    ART_PATH: 'assets/art/major_16_tower.webp',
    CARD_SVG_PATH: 'assets/cards/major_16_tower.svg',
    PNG_PATH: 'assets/cards/major_16_tower.png',
    NAME: 'The Tower',
    NAME_KO: '탑 (붕괴와 해방)',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 16,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['붕괴', '충격', '진실의 폭로', '급격한 변화', '해방'],
    REVERSED_KEYWORDS: ['변화 회피', '내면의 혼란', '늦어진 붕괴', '점진적 위기'],
    CORE_MEANING: '거짓된 기반 위에 쌓아 올린 바벨탑이 벼락에 무너지며 숨겨졌던 참된 진실이 드러나는 순간.',
    SYMBOLS: '번개에 갈라지는 높은 석탑, 떨어지는 황금 왕관, 화염과 연기, 무너진 틈 사이로 드러난 새벽빛',
    LOVE_MEANING: '충격적인 비밀의 폭로, 급작스러운 파경 혹은 관계를 완전히 뒤흔드는 근본적 격변.',
    CAREER_MEANING: '예상치 못한 프로젝트의 중단, 조직의 급격한 개편, 거짓된 거품이 걷히는 정화의 위기.',
    MONEY_MEANING: '갑작스러운 재정적 손실이나 충격, 무리하게 쌓아 올린 투자 구조의 붕괴.',
    RELATIONSHIP_MEANING: '겉으로만 유지되던 가식적인 평화가 깨지고 민낯이 드러나는 거친 정화.',
    ADVICE: '무너지는 것을 두려워하지 마세요. 잘못된 껍데기가 부서져야 단단한 새 터전이 열립니다.',
    SHADOW_MEANING: '언 발에 오줌 누기 식으로 위기를 덮으려다 더 큰 파국을 자초하지 마세요.'
  },
  {
    CARD_ID: 'major_17',
    LETUL_ID: 'major_17_star',
    NAME_SHORT_KO: '별',
    ALIASES: ["별","The Star"],
    UPRIGHT_SUMMARY: '희망 · 치유 · 영감',
    REVERSED_SUMMARY: '낙담 · 자신감 저하',
    ART_PATH: 'assets/art/major_17_star.webp',
    CARD_SVG_PATH: 'assets/cards/major_17_star.svg',
    PNG_PATH: 'assets/cards/major_17_star.png',
    NAME: 'The Star',
    NAME_KO: '별',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 17,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['희망', '치유', '영감', '꿈', '믿음', '미래'],
    REVERSED_KEYWORDS: ['절망', '자신감 부족', '꿈의 지연', '희망 상실'],
    CORE_MEANING: '폭풍우가 지나간 맑은 밤하늘, 어둠 속에서도 영원히 꺼지지 않는 영혼의 북극성.',
    SYMBOLS: '여덟 갈래의 거대한 은하수 별, 호수와 땅에 생명수를 붓는 여인, 지저귀는 백로, 고요한 밤의 호수',
    LOVE_MEANING: '순수한 이상과 무조건적인 치유의 사랑, 마음의 상처를 보듬는 따스한 미래의 빛.',
    CAREER_MEANING: '번뜩이는 예술적 영감, 대중의 마음을 울리는 비전, 장기적으로 결실을 맺을 유망한 꿈.',
    MONEY_MEANING: '위기를 지나 점차 안정과 회복세로 접어드는 재정, 미래를 향한 희망적인 투자.',
    RELATIONSHIP_MEANING: '서로에게 맑은 영감을 주고 상처를 씻어주는 순수하고 영적인 우정.',
    ADVICE: '자신의 본성을 신뢰하고 우주의 흐름을 믿으세요. 어둠이 짙을수록 당신의 별은 더 밝습니다.',
    SHADOW_MEANING: '비현실적인 몽상에만 취해 발밑의 진흙탕을 딛는 노력을 잊어서는 안 됩니다.'
  },
  {
    CARD_ID: 'major_18',
    LETUL_ID: 'major_18_moon',
    NAME_SHORT_KO: '달',
    ALIASES: ["달","The Moon"],
    UPRIGHT_SUMMARY: '불확실성 · 무의식 · 직감',
    REVERSED_SUMMARY: '혼란 해소 · 진실 발견',
    ART_PATH: 'assets/art/major_18_moon.webp',
    CARD_SVG_PATH: 'assets/cards/major_18_moon.svg',
    PNG_PATH: 'assets/cards/major_18_moon.png',
    NAME: 'The Moon',
    NAME_KO: '달',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 18,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['불안', '직관', '환상', '무의식', '비밀', '불확실성'],
    REVERSED_KEYWORDS: ['혼란 해소', '진실 발견', '두려움 극복', '숨겨진 것의 드러남'],
    CORE_MEANING: '보이는 형상과 가려진 진실 사이의 푸른 안개, 무의식의 심연을 건너는 시험.',
    SYMBOLS: '거대한 푸른 보름달, 짖고 있는 이리와 개, 심연의 물에서 기어 나오는 가재, 두 개의 돌탑, 굽이진 길',
    LOVE_MEANING: '상대의 진심을 확신하지 못해 겪는 의심과 불안, 모호한 감정의 안개 속 혼란.',
    CAREER_MEANING: '정보가 불투명한 프로젝트, 모호한 계약 조건, 뜬소문과 억측을 경계해야 할 시기.',
    MONEY_MEANING: '기만이나 사기의 위험, 뚜렷하지 않은 투자처는 안개가 걷힐 때까지 보류할 것.',
    RELATIONSHIP_MEANING: '서로 숨기는 비밀이나 오해로 인해 불안해지는 관계, 직관을 세워 실체를 볼 것.',
    ADVICE: '안개 속에서는 함부로 뛰지 마세요. 환영에 겁먹지 말고 당신 내면의 깊은 직관을 믿으세요.',
    SHADOW_MEANING: '스스로 지어낸 공포와 망상에 사로잡혀 있지도 않은 그림자에 떨지 마십시오.'
  },
  {
    CARD_ID: 'major_19',
    LETUL_ID: 'major_19_sun',
    NAME_SHORT_KO: '태양',
    ALIASES: ["태양","The Sun"],
    UPRIGHT_SUMMARY: '기쁨 · 활력 · 명료함',
    REVERSED_SUMMARY: '일시적 지연 · 과신',
    ART_PATH: 'assets/art/major_19_sun.webp',
    CARD_SVG_PATH: 'assets/cards/major_19_sun.svg',
    PNG_PATH: 'assets/cards/major_19_sun.png',
    NAME: 'The Sun',
    NAME_KO: '태양',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 19,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['행복', '성공', '기쁨', '활력', '명확함', '긍정'],
    REVERSED_KEYWORDS: ['지연된 성공', '과도한 낙관', '일시적인 실망', '피로'],
    CORE_MEANING: '모든 그림자와 안개를 일시에 걷어내는 찬란한 태양광, 순수한 생명력과 승리의 환희.',
    SYMBOLS: '황금빛으로 빛나는 태양 얼굴, 활짝 핀 해바라기 밭, 백마를 탄 천진난만한 아이, 붉은 승리의 깃발',
    LOVE_MEANING: '숨김없이 투명하고 밝은 사랑, 모두의 축복을 받는 행복한 결실과 즐거운 동행.',
    CAREER_MEANING: '최고의 인정과 성공, 세간에 환하게 드러나는 성과, 활기차고 막힘없는 전진.',
    MONEY_MEANING: '풍요롭고 명확한 금전운, 재정적 호황과 밝은 이익의 증대.',
    RELATIONSHIP_MEANING: '따뜻한 온기와 웃음이 넘치는 관계, 서로에게 건강한 활력소가 되어주는 결합.',
    ADVICE: '가슴을 활짝 펴고 당신의 빛을 당당히 드러내세요. 순수한 기쁨 속에 성공이 깃듭니다.',
    SHADOW_MEANING: '지나친 자만이나 무모한 낙관주의로 사소하지만 중요한 디테일을 간과하지 마세요.'
  },
  {
    CARD_ID: 'major_20',
    LETUL_ID: 'major_20_judgement',
    NAME_SHORT_KO: '심판',
    ALIASES: ["심판 (각성과 부활)","심판","Judgement"],
    UPRIGHT_SUMMARY: '각성 · 재평가 · 부름',
    REVERSED_SUMMARY: '자기 의심 · 결단 지연',
    ART_PATH: 'assets/art/major_20_judgement.webp',
    CARD_SVG_PATH: 'assets/cards/major_20_judgement.svg',
    PNG_PATH: 'assets/cards/major_20_judgement.png',
    NAME: 'Judgement',
    NAME_KO: '심판 (각성과 부활)',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 20,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['각성', '심판', '깨달음', '부활', '결단', '과거의 정리'],
    REVERSED_KEYWORDS: ['후회', '자기비판', '결단 회피', '과거 집착', '소명 거부'],
    CORE_MEANING: '하늘의 신령한 나팔소리에 맞춰 오랜 잠에서 깨어나 참된 자신으로 거듭나는 부활의 시간.',
    SYMBOLS: '새벽빛 속 천사의 황금 나팔, 무덤에서 두 팔을 벌리고 일어나는 영혼들, 파도치는 정화의 바다',
    LOVE_MEANING: '오랜 갈등의 매듭을 풀고 재회하거나, 진정한 관계의 소명을 깨닫고 거듭나는 사랑.',
    CAREER_MEANING: '노력에 대한 최종적 합격과 인정, 새로운 소명으로의 부름, 경력의 중대한 턴어라운드.',
    MONEY_MEANING: '묵혀두었던 자산의 회복, 과거의 투자에 대한 최종 결산과 새로운 기회.',
    RELATIONSHIP_MEANING: '서로에 대한 묵은 감정을 털어내고 새로운 이해와 존중으로 다시 태어나는 관계.',
    ADVICE: '과거의 낡은 후회를 벗어던지고 내면의 부름에 화답하세요. 이제 새로운 삶이 시작됩니다.',
    SHADOW_MEANING: '지난 과오에 매여 자책만 하느라 눈앞에 울려 퍼지는 새 출발의 기회를 놓치지 마세요.'
  },
  {
    CARD_ID: 'major_21',
    LETUL_ID: 'major_21_world',
    NAME_SHORT_KO: '세계',
    ALIASES: ["세계 (완성과 통합)","세계","The World"],
    UPRIGHT_SUMMARY: '완성 · 성취 · 통합',
    REVERSED_SUMMARY: '미완성 · 마무리 지연',
    ART_PATH: 'assets/art/major_21_world.webp',
    CARD_SVG_PATH: 'assets/cards/major_21_world.svg',
    PNG_PATH: 'assets/cards/major_21_world.png',
    NAME: 'The World',
    NAME_KO: '세계 (완성과 통합)',
    ARCANA: 'MAJOR',
    SUIT: null,
    NUMBER: 21,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['완성', '성취', '통합', '여행', '새로운 단계', '조화'],
    REVERSED_KEYWORDS: ['미완성', '마무리 부족', '반복', '다음 단계 지연'],
    CORE_MEANING: '영혼의 긴 순환을 마침내 완성하고, 더 넓고 높은 다음 차원의 세계로 나아가는 대단원.',
    SYMBOLS: '승리의 월계수 타원환, 두 개의 마법 봉을 든 춤추는 무희, 네 귀퉁이의 완성된 신수들, 우주의 보라색 띠',
    LOVE_MEANING: '이상적인 결실(결혼, 완전한 일체감), 서로의 모자람을 채워주는 완벽한 조화.',
    CAREER_MEANING: '장대한 프로젝트의 대성공, 국내외를 아우르는 성취, 마스터의 경지에 오름.',
    MONEY_MEANING: '재정적 풍요와 목표의 완벽한 달성, 안정적이고 지속 가능한 번영.',
    RELATIONSHIP_MEANING: '세상 누구보다 서로를 깊이 이해하는 완성된 동반자, 평화로운 연대.',
    ADVICE: '당신이 이룬 성취를 온전히 자축하고 만끽하세요. 하나의 문이 닫히며 더 큰 세상이 열립니다.',
    SHADOW_MEANING: '마지막 2%의 마무리를 소홀히 하여 거의 다 잡은 성공을 놓치지 않도록 주의하세요.'
  },

  // ==================== MINOR ARCANA: WANDS (FIRE) ====================
  {
    CARD_ID: 'wands_01',
    LETUL_ID: 'wands_01',
    NAME_SHORT_KO: '완드 에이스',
    ALIASES: ["완드 에이스","Ace of Wands","지팡이 에이스"],
    UPRIGHT_SUMMARY: '시작의 열정 · 창조',
    REVERSED_SUMMARY: '의욕 저하 · 지연',
    ART_PATH: 'assets/art/wands_01.webp',
    CARD_SVG_PATH: 'assets/cards/wands_01.svg',
    PNG_PATH: 'assets/cards/wands_01.png',
    NAME: 'Ace of Wands',
    NAME_KO: '완드 에이스',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 1,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['열정', '시작', '창조', '영감', '기회'],
    REVERSED_KEYWORDS: ['열정 부족', '지연', '창조성 막힘', '시작의 어려움'],
    CORE_MEANING: '마음속에 타오르는 불꽃 같은 영감과 창조의 순수한 첫 불씨.',
    SYMBOLS: '구름 속에서 뻗어 나온 손, 싹이 돋아난 불타는 지팡이, 먼 산의 성채, 푸른 대지',
    LOVE_MEANING: '첫눈에 타오르는 불꽃 같은 호감, 새로운 연애의 강렬한 시작.',
    CAREER_MEANING: '새로운 벤처, 혁신적인 프로젝트의 발족, 의욕 넘치는 도전.',
    MONEY_MEANING: '새로운 수입 창출의 기회, 적극적으로 잡아야 할 재정적 씨앗.',
    RELATIONSHIP_MEANING: '활력과 자극을 불어넣는 신선한 만남, 솔직하고 대담한 접근.',
    ADVICE: '마음속 불꽃이 사그라들기 전에 즉각 첫발을 내디디세요.',
    SHADOW_MEANING: '의욕만 앞서 준비 없이 불을 질렀다가 금세 꺼지지 않도록 하세요.'
  },
  {
    CARD_ID: 'wands_02',
    LETUL_ID: 'wands_02',
    NAME_SHORT_KO: '완드 2',
    ALIASES: ["완드 2","Two of Wands","지팡이 2"],
    UPRIGHT_SUMMARY: '계획 · 전망',
    REVERSED_SUMMARY: '망설임 · 좁은 시야',
    ART_PATH: 'assets/art/wands_02.webp',
    CARD_SVG_PATH: 'assets/cards/wands_02.svg',
    PNG_PATH: 'assets/cards/wands_02.png',
    NAME: 'Two of Wands',
    NAME_KO: '완드 2',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 2,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['계획', '선택', '미래', '확장', '가능성'],
    REVERSED_KEYWORDS: ['계획 부족', '두려움', '좁은 시야', '선택 회피'],
    CORE_MEANING: '성벽 위에 서서 손안의 지구본을 쥐고 더 먼 세계로의 진출을 모색하는 비전.',
    SYMBOLS: '성벽 위 인물, 작은 지구본, 두 개의 지팡이, 먼 바다와 산맥',
    LOVE_MEANING: '미래를 내다보는 관계의 설계, 장거리 연애의 고민 혹은 관계의 확장.',
    CAREER_MEANING: '해외 진출, 신사업 구상, 현재의 성과를 딛고 더 큰 판을 짜는 계획.',
    MONEY_MEANING: '장기적 안목의 자산 배분, 더 큰 이익을 향한 전략적 준비.',
    RELATIONSHIP_MEANING: '함께 미래를 의논하는 파트너십, 안주할 것인가 나아갈 것인가의 조율.',
    ADVICE: '우물 안을 벗어나 당신의 무대를 더 넓은 세계로 넓혀 설계하세요.',
    SHADOW_MEANING: '탁상공론에 갇혀 실행을 미루거나 막연한 두려움에 머무르지 마세요.'
  },
  {
    CARD_ID: 'wands_03',
    LETUL_ID: 'wands_03',
    NAME_SHORT_KO: '완드 3',
    ALIASES: ["완드 3","Three of Wands","지팡이 3"],
    UPRIGHT_SUMMARY: '확장 · 기다림',
    REVERSED_SUMMARY: '확장 지연 · 준비 부족',
    ART_PATH: 'assets/art/wands_03.webp',
    CARD_SVG_PATH: 'assets/cards/wands_03.svg',
    PNG_PATH: 'assets/cards/wands_03.png',
    NAME: 'Three of Wands',
    NAME_KO: '완드 3',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 3,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['확장', '기다림', '발전', '전망', '해외'],
    REVERSED_KEYWORDS: ['지연', '기대 이하의 결과', '준비 부족'],
    CORE_MEANING: '바다로 띄워 보낸 배들을 바라보며 결실을 기다리고 무대를 넓히는 호연지기.',
    SYMBOLS: '바다를 굽어보는 세 개의 지팡이, 항해하는 무역선들, 황금빛 바다',
    LOVE_MEANING: '서로의 세계를 넓혀주는 만남, 여행지에서의 인연, 장기적 신뢰의 축적.',
    CAREER_MEANING: '사업의 해외 확장, 무역 및 협력의 진전, 파견이나 글로벌 기회.',
    MONEY_MEANING: '과거의 투자가 결실을 맺어 돌아오는 흐름, 기대 이상의 성과 가시화.',
    RELATIONSHIP_MEANING: '넓은 도량을 가지고 서로의 꿈을 밀어주는 이상적인 지지 관계.',
    ADVICE: '시야를 넓게 두고 띄워 보낸 결실이 도착할 때까지 침착하게 준비하세요.',
    SHADOW_MEANING: '예상치 못한 바다의 풍랑에 대비하는 실질적 대책을 빼놓지 마세요.'
  },
  {
    CARD_ID: 'wands_04',
    LETUL_ID: 'wands_04',
    NAME_SHORT_KO: '완드 4',
    ALIASES: ["완드 4","Four of Wands","지팡이 4"],
    UPRIGHT_SUMMARY: '축하 · 안정',
    REVERSED_SUMMARY: '불안정 · 축하 지연',
    ART_PATH: 'assets/art/wands_04.webp',
    CARD_SVG_PATH: 'assets/cards/wands_04.svg',
    PNG_PATH: 'assets/cards/wands_04.png',
    NAME: 'Four of Wands',
    NAME_KO: '완드 4',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 4,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['축하', '안정', '집', '관계의 기쁨', '성취'],
    REVERSED_KEYWORDS: ['불안정', '가족 갈등', '축하의 지연', '어수선함'],
    CORE_MEANING: '네 개의 화환 기둥 아래에서 거두는 평화로운 안식과 결실의 축제.',
    SYMBOLS: '꽃과 포도넝쿨로 장식된 네 기둥, 축하하는 사람들, 평화로운 성채',
    LOVE_MEANING: '결혼, 동거, 가족의 축복을 받는 화목한 사랑, 평화로운 안식처.',
    CAREER_MEANING: '프로젝트 1차 성공 기념, 팀의 화합과 안정적인 조직 기반 확립.',
    MONEY_MEANING: '내 집 마련, 자산의 굳건한 안착, 축하할 만한 재정적 성취.',
    RELATIONSHIP_MEANING: '편안한 가족 같은 신뢰, 기쁨을 함께 나누는 따뜻한 커뮤니티.',
    ADVICE: '성취한 바를 소중한 이들과 기뻐하며 평화로운 기반을 다지세요.',
    SHADOW_MEANING: '잔치의 즐거움에 취해 본래 지켜야 할 일상의 규율을 놓치지 마세요.'
  },
  {
    CARD_ID: 'wands_05',
    LETUL_ID: 'wands_05',
    NAME_SHORT_KO: '완드 5',
    ALIASES: ["완드 5","Five of Wands","지팡이 5"],
    UPRIGHT_SUMMARY: '경쟁 · 의견 충돌',
    REVERSED_SUMMARY: '갈등 회피 · 조율',
    ART_PATH: 'assets/art/wands_05.webp',
    CARD_SVG_PATH: 'assets/cards/wands_05.svg',
    PNG_PATH: 'assets/cards/wands_05.png',
    NAME: 'Five of Wands',
    NAME_KO: '완드 5',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 5,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['경쟁', '갈등', '도전', '의견 충돌', '경합'],
    REVERSED_KEYWORDS: ['갈등 회피', '경쟁 종료', '내부 갈등', '타협'],
    CORE_MEANING: '서로 다른 지팡이를 부딪치며 자신의 주장을 펼치는 치열한 모의 전투.',
    SYMBOLS: '각기 다른 방향으로 지팡이를 휘두르는 청년들, 불규칙한 땅, 마찰의 불꽃',
    LOVE_MEANING: '주도권 다툼, 자존심 대결, 사소한 의견 차이로 인한 티격태격.',
    CAREER_MEANING: '치열한 입찰 경쟁, 회의실에서의 격론, 동료 간의 실력 겨루기.',
    MONEY_MEANING: '시장의 혼탁한 경쟁, 분산된 지출, 이익을 둘러싼 경합.',
    RELATIONSHIP_MEANING: '서로 자기주장만 하느라 소란스러운 관계, 규칙이 필요한 토론.',
    ADVICE: '소모적인 싸움으로 치닫지 않도록 규칙을 세우고 건강한 선의의 경쟁을 펼치세요.',
    SHADOW_MEANING: '오기나 자존심 때문에 정작 중요한 목표를 잊어버리지 않도록 하세요.'
  },
  {
    CARD_ID: 'wands_06',
    LETUL_ID: 'wands_06',
    NAME_SHORT_KO: '완드 6',
    ALIASES: ["완드 6","Six of Wands","지팡이 6"],
    UPRIGHT_SUMMARY: '인정 · 성과',
    REVERSED_SUMMARY: '인정 욕구 · 자만',
    ART_PATH: 'assets/art/wands_06.webp',
    CARD_SVG_PATH: 'assets/cards/wands_06.svg',
    PNG_PATH: 'assets/cards/wands_06.png',
    NAME: 'Six of Wands',
    NAME_KO: '완드 6',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 6,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['승리', '인정', '성공', '자신감', '명예'],
    REVERSED_KEYWORDS: ['실패', '인정 부족', '자만심', '자신감 하락'],
    CORE_MEANING: '월계관을 쓰고 백마에 올라 대중의 환호를 받으며 돌아오는 개선 장군.',
    SYMBOLS: '월계관을 쓴 기사와 백마, 지팡이에 걸린 승리의 관, 환호하는 군중',
    LOVE_MEANING: '연애에서의 당당한 승리, 주변의 부러움을 사는 커플, 고백의 성공.',
    CAREER_MEANING: '업적에 대한 공식적인 표창과 승진, 대중의 찬사와 탁월한 리더십.',
    MONEY_MEANING: '성공 보수, 명예에 따른 경제적 이익의 증대, 재정적 개가.',
    RELATIONSHIP_MEANING: '모두가 인정하는 든든한 존재, 리더로서 존경받는 관계.',
    ADVICE: '성취한 승리를 당당히 누리되, 함께 싸워준 이들에게 공을 돌리는 미덕을 잊지 마세요.',
    SHADOW_MEANING: '일시적인 칭찬에 도취되어 자만에 빠지지 않도록 마음을 다잡으세요.'
  },
  {
    CARD_ID: 'wands_07',
    LETUL_ID: 'wands_07',
    NAME_SHORT_KO: '완드 7',
    ALIASES: ["완드 7","Seven of Wands","지팡이 7"],
    UPRIGHT_SUMMARY: '방어 · 소신',
    REVERSED_SUMMARY: '압박 · 자신감 저하',
    ART_PATH: 'assets/art/wands_07.webp',
    CARD_SVG_PATH: 'assets/cards/wands_07.svg',
    PNG_PATH: 'assets/cards/wands_07.png',
    NAME: 'Seven of Wands',
    NAME_KO: '완드 7',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 7,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['방어', '용기', '경쟁', '입장 고수', '분투'],
    REVERSED_KEYWORDS: ['지침', '포기', '방어력 약화', '압도당함'],
    CORE_MEANING: '언덕 위에서 아래로부터 쇄도하는 도전들에 맞서 자신의 자리를 지켜내는 용기.',
    SYMBOLS: '언덕 위에서 여섯 지팡이를 막아내는 인물, 짝이 다른 신발, 결연한 표정',
    LOVE_MEANING: '주변의 반대나 장애물에도 불구하고 사랑을 지켜내는 굳은 의지.',
    CAREER_MEANING: '선두 자리를 지키기 위한 고군분투, 경쟁사의 공세에 맞선 결연한 방어.',
    MONEY_MEANING: '재정적 압박이나 요구에 굴하지 않고 자산을 수호하는 뚝심.',
    RELATIONSHIP_MEANING: '소신을 굽히지 않는 태도, 때로는 홀로 다수를 상대해야 하는 고독한 입장.',
    ADVICE: '당신이 유리한 고지를 점하고 있습니다. 한 발짝도 물러서지 말고 입장을 지키세요.',
    SHADOW_MEANING: '끝없는 방어전으로 몸과 마음이 고갈되지 않도록 완급을 조절하세요.'
  },
  {
    CARD_ID: 'wands_08',
    LETUL_ID: 'wands_08',
    NAME_SHORT_KO: '완드 8',
    ALIASES: ["완드 8","Eight of Wands","지팡이 8"],
    UPRIGHT_SUMMARY: '속도 · 소식',
    REVERSED_SUMMARY: '지연 · 성급함',
    ART_PATH: 'assets/art/wands_08.webp',
    CARD_SVG_PATH: 'assets/cards/wands_08.svg',
    PNG_PATH: 'assets/cards/wands_08.png',
    NAME: 'Eight of Wands',
    NAME_KO: '완드 8',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 8,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['속도', '소식', '이동', '빠른 변화', '급진전'],
    REVERSED_KEYWORDS: ['지연', '오해', '혼란', '진행 정체', '서두름'],
    CORE_MEANING: '허공을 가르며 날아가는 여덟 개의 화살 같은 지팡이, 막힘없는 가속도.',
    SYMBOLS: '청명한 하늘을 날아가는 여덟 지팡이, 평화로운 강과 녹색 들판',
    LOVE_MEANING: '갑작스러운 연락, 눈 깜짝할 사이에 타오르는 사랑, 빠른 관계의 진전.',
    CAREER_MEANING: '급물살을 타는 프로젝트, 쏟아지는 소식과 출장, 신속한 목표 달성.',
    MONEY_MEANING: '빠른 자금 회전, 신속한 결정이 가져다주는 뜻밖의 이익.',
    RELATIONSHIP_MEANING: '지체 없던 소통, 맑은 전파처럼 막힘없이 통하는 메시지 교환.',
    ADVICE: '타이밍이 생명입니다. 날아가는 화살처럼 망설임 없이 행동을 서두르세요.',
    SHADOW_MEANING: '너무 서두르다 발을 헛디디거나 오해를 사지 않도록 방향을 확인하세요.'
  },
  {
    CARD_ID: 'wands_09',
    LETUL_ID: 'wands_09',
    NAME_SHORT_KO: '완드 9',
    ALIASES: ["완드 9","Nine of Wands","지팡이 9"],
    UPRIGHT_SUMMARY: '끈기 · 경계',
    REVERSED_SUMMARY: '피로 · 방어 과잉',
    ART_PATH: 'assets/art/wands_09.webp',
    CARD_SVG_PATH: 'assets/cards/wands_09.svg',
    PNG_PATH: 'assets/cards/wands_09.png',
    NAME: 'Nine of Wands',
    NAME_KO: '완드 9',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 9,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['인내', '방어', '경험', '마지막 시련', '경계심'],
    REVERSED_KEYWORDS: ['피로', '포기', '경계심 과잉', '상처', '방전'],
    CORE_MEANING: '붕대를 감고도 지팡이를 짚은 채 마지막 방어선을 사수하는 역전의 용사.',
    SYMBOLS: '머리에 붕대를 맨 인물, 굳건히 세워진 여덟 지팡이 벽, 경계하는 시선',
    LOVE_MEANING: '과거의 상처로 인한 경계심, 마지막 위기를 견뎌내는 끈기 있는 사랑.',
    CAREER_MEANING: '완성을 목전에 둔 최종 점검, 피로가 극에 달했으나 포기할 수 없는 순간.',
    MONEY_MEANING: '힘겹게 지켜낸 재정적 보루, 방심하지 않고 지출을 걸어 잠그는 상태.',
    RELATIONSHIP_MEANING: '쉽게 마음을 열지 못하는 방어적 태도, 신뢰를 쌓기 위한 마지막 관문.',
    ADVICE: '조금만 더 버티세요. 종착지가 코앞입니다. 마지막 끈기를 발휘할 때입니다.',
    SHADOW_MEANING: '피해망상에 사로잡혀 우호적인 손길마저 적으로 오인하지 마세요.'
  },
  {
    CARD_ID: 'wands_10',
    LETUL_ID: 'wands_10',
    NAME_SHORT_KO: '완드 10',
    ALIASES: ["완드 10","Ten of Wands","지팡이 10"],
    UPRIGHT_SUMMARY: '부담 · 책임',
    REVERSED_SUMMARY: '과부하 · 부담 내려놓기',
    ART_PATH: 'assets/art/wands_10.webp',
    CARD_SVG_PATH: 'assets/cards/wands_10.svg',
    PNG_PATH: 'assets/cards/wands_10.png',
    NAME: 'Ten of Wands',
    NAME_KO: '완드 10',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 10,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['책임', '부담', '과로', '목표를 향한 노력', '압박'],
    REVERSED_KEYWORDS: ['부담 내려놓기', '책임 분산', '탈진', '번아웃'],
    CORE_MEANING: '열 개의 무거운 지팡이를 힘겹게 끌어안고 성채를 향해 걸어가는 과중한 책임.',
    SYMBOLS: '지팡이 묶음에 얼굴이 가려진 인물, 굽은 허리, 멀리 보이는 안식의 마을',
    LOVE_MEANING: '혼자서 모든 책임을 짊어진 무거운 연애, 지친 감정의 무게.',
    CAREER_MEANING: '과도한 업무 과중, 혼자 떠맡은 프로젝트, 번아웃 직전의 성실함.',
    MONEY_MEANING: '가장으로서의 무거운 재정적 부양 책임, 감당하기 버거운 부채.',
    RELATIONSHIP_MEANING: '상대방의 짐까지 떠안아 힘겨운 관계, 역할을 나눌 필요성.',
    ADVICE: '목적지가 가깝지만 혼자 다 질 수는 없습니다. 불필요한 짐은 내려놓으세요.',
    SHADOW_MEANING: '미련하게 모든 것을 쥐고 가려다 정작 목적지 문턱에서 쓰러지지 마세요.'
  },
  {
    CARD_ID: 'wands_11',
    LETUL_ID: 'wands_11',
    NAME_SHORT_KO: '완드 시종',
    ALIASES: ["완드 시종 (소년)","완드 시종","Page of Wands","완드 페이지","완드 소년","지팡이 시종","지팡이 페이지"],
    UPRIGHT_SUMMARY: '호기심 · 도전',
    REVERSED_SUMMARY: '산만함 · 미숙함',
    ART_PATH: 'assets/art/wands_11.webp',
    CARD_SVG_PATH: 'assets/cards/wands_11.svg',
    PNG_PATH: 'assets/cards/wands_11.png',
    NAME: 'Page of Wands',
    NAME_KO: '완드 시종 (소년)',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 11,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['호기심', '모험', '새로운 소식', '열정', '탐색'],
    REVERSED_KEYWORDS: ['충동', '미성숙', '계획 부족', '나쁜 소식', '우유부단'],
    CORE_MEANING: '손에 든 지팡이 싹을 호기심 어린 눈으로 바라보며 모험을 꿈꾸는 젊은 전령.',
    SYMBOLS: '지팡이를 경이롭게 바라보는 청년, 도롱뇽 문양의 옷, 붉은 깃털 모자, 사막',
    LOVE_MEANING: '설레는 호기심과 연락의 시작, 풋풋하고 장난기 어린 호감 표현.',
    CAREER_MEANING: '새로운 분야에 대한 배움의 열정, 흥미진진한 제안이나 소식의 도착.',
    MONEY_MEANING: '작지만 흥미로운 새로운 부업이나 투자 아이디어의 발견.',
    RELATIONSHIP_MEANING: '아이처럼 순수하고 솔직한 대화, 활력을 불어넣는 새로운 친구.',
    ADVICE: '호기심을 나침반 삼아 가벼운 마음으로 새로운 탐색을 시작하세요.',
    SHADOW_MEANING: '시작만 그럴싸하게 벌여놓고 끝을 맺지 못하는 변덕을 경계하세요.'
  },
  {
    CARD_ID: 'wands_12',
    LETUL_ID: 'wands_12',
    NAME_SHORT_KO: '완드 기사',
    ALIASES: ["완드 기사","Knight of Wands","지팡이 기사"],
    UPRIGHT_SUMMARY: '추진력 · 모험',
    REVERSED_SUMMARY: '성급함 · 충동',
    ART_PATH: 'assets/art/wands_12.webp',
    CARD_SVG_PATH: 'assets/cards/wands_12.svg',
    PNG_PATH: 'assets/cards/wands_12.png',
    NAME: 'Knight of Wands',
    NAME_KO: '완드 기사',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 12,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['행동력', '모험', '열정', '이동', '거침없음'],
    REVERSED_KEYWORDS: ['성급함', '충동', '불안정', '분노', '중도 하차'],
    CORE_MEANING: '불타는 갈기를 휘날리는 적토마를 타고 거침없이 돌진하는 불꽃의 기사.',
    SYMBOLS: '도약하는 붉은 군마, 불꽃 문양 갑옷, 손에 쥔 지팡이, 모래바람',
    LOVE_MEANING: '숨 가쁘게 다가오는 열정적인 구애, 모험적이고 뜨거운 로맨스.',
    CAREER_MEANING: '전광석화 같은 행동력, 거침없는 개척 정신, 출장과 이직 등 빠른 전환.',
    MONEY_MEANING: '과감한 결단과 빠른 회수, 다만 충동적 지출에는 주의.',
    RELATIONSHIP_MEANING: '함께 있으면 가슴 뛰는 흥미진진한 인연, 속도감 넘치는 동행.',
    ADVICE: '머뭇거릴 시간이 없습니다. 열정의 에너지를 믿고 과감하게 돌진하세요.',
    SHADOW_MEANING: '앞뒤 가리지 않는 무모함으로 주변을 불태우지 않도록 제어하세요.'
  },
  {
    CARD_ID: 'wands_13',
    LETUL_ID: 'wands_13',
    NAME_SHORT_KO: '완드 여왕',
    ALIASES: ["완드 여왕","Queen of Wands","지팡이 여왕"],
    UPRIGHT_SUMMARY: '자신감 · 매력',
    REVERSED_SUMMARY: '질투 · 자신감 흔들림',
    ART_PATH: 'assets/art/wands_13.webp',
    CARD_SVG_PATH: 'assets/cards/wands_13.svg',
    PNG_PATH: 'assets/cards/wands_13.png',
    NAME: 'Queen of Wands',
    NAME_KO: '완드 여왕',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 13,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['자신감', '매력', '독립성', '창조성', '사교성'],
    REVERSED_KEYWORDS: ['질투', '자신감 부족', '감정적 반응', '변덕', '지배욕'],
    CORE_MEANING: '해바라기를 손에 들고 따뜻한 카리스마로 좌중을 휘어잡는 태양의 여왕.',
    SYMBOLS: '사자 문양 옥좌, 해바라기 꽃, 검은 고양이, 당당한 미소',
    LOVE_MEANING: '매혹적인 자신감과 온기, 주도적이면서도 상대를 편안하게 하는 사랑.',
    CAREER_MEANING: '탁월한 리더십과 사교력, 스스로의 힘으로 영역을 일구는 당찬 성공.',
    MONEY_MEANING: '스스로의 재능과 인맥으로 부를 끌어당기는 자립적인 재정력.',
    RELATIONSHIP_MEANING: '주변을 밝히는 중심인물, 긍정적인 에너지를 전파하는 매력적인 친구.',
    ADVICE: '자신의 매력과 당당함을 믿고 태양처럼 환하게 중심을 잡으세요.',
    SHADOW_MEANING: '자기중심적인 태도나 사소한 일에 대한 질투심을 경계하세요.'
  },
  {
    CARD_ID: 'wands_14',
    LETUL_ID: 'wands_14',
    NAME_SHORT_KO: '완드 왕',
    ALIASES: ["완드 왕","King of Wands","지팡이 왕"],
    UPRIGHT_SUMMARY: '리더십 · 비전',
    REVERSED_SUMMARY: '독단 · 조급함',
    ART_PATH: 'assets/art/wands_14.webp',
    CARD_SVG_PATH: 'assets/cards/wands_14.svg',
    PNG_PATH: 'assets/cards/wands_14.png',
    NAME: 'King of Wands',
    NAME_KO: '완드 왕',
    ARCANA: 'MINOR',
    SUIT: 'WANDS',
    NUMBER: 14,
    ELEMENT: 'FIRE',
    UPRIGHT_KEYWORDS: ['리더십', '비전', '추진력', '성공', '결단력'],
    REVERSED_KEYWORDS: ['독단', '성급함', '권력 남용', '비현실적 기대'],
    CORE_MEANING: '도롱뇽과 사자의 옥좌에 앉아 원대한 비전을 현실의 왕국으로 구현하는 군주.',
    SYMBOLS: '불꽃 왕관, 불타는 지팡이, 사자와 도롱뇽 옥좌, 먼 곳을 응시하는 위엄',
    LOVE_MEANING: '믿음직하고 화끈한 리더십, 상대를 이끌어주는 책임감 있는 애정.',
    CAREER_MEANING: '창업가적 비전, 강력한 통솔력, 조직을 대승으로 이끄는 최고 지도자.',
    MONEY_MEANING: '큰 판을 읽는 투자 감각, 대담한 결단으로 일구어내는 막대한 성과.',
    RELATIONSHIP_MEANING: '의지할 수 있는 든든한 조언자, 영감을 불어넣어 주는 선구자.',
    ADVICE: '원대한 비전을 선포하고 사람들을 이끌어 거대한 목표를 달성하세요.',
    SHADOW_MEANING: '자신의 뜻만 강요하는 독선으로 주변의 충신들을 밀어내지 마세요.'
  },

  // ==================== MINOR ARCANA: CUPS (WATER) ====================
  {
    CARD_ID: 'cups_01',
    LETUL_ID: 'cups_01',
    NAME_SHORT_KO: '컵 에이스',
    ALIASES: ["컵 에이스","Ace of Cups","성배 에이스","잔 에이스"],
    UPRIGHT_SUMMARY: '새로운 감정 · 사랑',
    REVERSED_SUMMARY: '감정 억압 · 공허',
    ART_PATH: 'assets/art/cups_01.webp',
    CARD_SVG_PATH: 'assets/cards/cups_01.svg',
    PNG_PATH: 'assets/cards/cups_01.png',
    NAME: 'Ace of Cups',
    NAME_KO: '컵 에이스',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 1,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['사랑', '감정', '치유', '새로운 관계', '영적 충만'],
    REVERSED_KEYWORDS: ['감정 억압', '사랑의 상처', '감정적 공허', '실망'],
    CORE_MEANING: '잔에서 넘쳐흐르는 다섯 줄기 성스러운 물처럼 가슴속에 차오르는 순수한 사랑.',
    SYMBOLS: '구름 속 손 위의 황금 성배, 넘쳐흐르는 다섯 물줄기, 연꽃 핀 호수, 성체 비둘기',
    LOVE_MEANING: '가슴 벅찬 새로운 사랑의 시작, 마음이 통하는 깊은 정서적 연결.',
    CAREER_MEANING: '예술적 영감의 샘솟음, 진정으로 마음이 가는 보람찬 일의 시작.',
    MONEY_MEANING: '정서적 만족을 주는 재정 흐름, 마음에 평화를 주는 나눔.',
    RELATIONSHIP_MEANING: '무조건적인 호의와 따뜻한 공감, 상처를 어루만지는 치유의 유대.',
    ADVICE: '마음의 문을 활짝 열고 솟아나는 감정과 사랑의 물결을 온전히 받아들이세요.',
    SHADOW_MEANING: '감정이 메말라버린 척하거나 마음에 없는 가식으로 벽을 치지 마세요.'
  },
  {
    CARD_ID: 'cups_02',
    LETUL_ID: 'cups_02',
    NAME_SHORT_KO: '컵 2',
    ALIASES: ["컵 2","Two of Cups","성배 2","잔 2"],
    UPRIGHT_SUMMARY: '교감 · 파트너십',
    REVERSED_SUMMARY: '불균형 · 관계 불화',
    ART_PATH: 'assets/art/cups_02.webp',
    CARD_SVG_PATH: 'assets/cards/cups_02.svg',
    PNG_PATH: 'assets/cards/cups_02.png',
    NAME: 'Two of Cups',
    NAME_KO: '컵 2',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 2,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['사랑', '파트너십', '조화', '만남', '상호 신뢰'],
    REVERSED_KEYWORDS: ['갈등', '불균형', '관계 단절', '오해', '소통 부재'],
    CORE_MEANING: '두 사람이 서로의 잔을 맞대며 영혼의 계약을 맺는 아름다운 조화.',
    SYMBOLS: '잔을 맞대는 남녀, 날개 달린 사자 머리(헤르메스의 지팡이), 화합의 언덕',
    LOVE_MEANING: '서로에 대한 상호적 끌림, 완벽한 궁합, 고백과 화답의 연인 관계.',
    CAREER_MEANING: '동등하고 신뢰할 수 있는 1:1 파트너십 계약, 마음 맞는 동료와의 협업.',
    MONEY_MEANING: '공평한 이익 분배, 서로 윈윈하는 상호 협력적 금융 거래.',
    RELATIONSHIP_MEANING: '마음의 주파수가 일치하는 소울메이트, 진솔한 눈맞춤.',
    ADVICE: '동등한 존중과 솔직함으로 잔을 나누고 상호적인 유대를 단단히 하세요.',
    SHADOW_MEANING: '한 사람만 일방적으로 희생하거나 맞추는 불균형을 경계하세요.'
  },
  {
    CARD_ID: 'cups_03',
    LETUL_ID: 'cups_03',
    NAME_SHORT_KO: '컵 3',
    ALIASES: ["컵 3","Three of Cups","성배 3","잔 3"],
    UPRIGHT_SUMMARY: '우정 · 축하',
    REVERSED_SUMMARY: '소외 · 과도한 유흥',
    ART_PATH: 'assets/art/cups_03.webp',
    CARD_SVG_PATH: 'assets/cards/cups_03.svg',
    PNG_PATH: 'assets/cards/cups_03.png',
    NAME: 'Three of Cups',
    NAME_KO: '컵 3',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 3,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['우정', '축하', '즐거움', '커뮤니티', '환희'],
    REVERSED_KEYWORDS: ['과음', '소문', '관계 갈등', '제3자', '배제'],
    CORE_MEANING: '세 여인이 손에 잔을 높이 들고 수확의 기쁨을 함께 춤추며 나누는 축제.',
    SYMBOLS: '화관을 쓴 세 여인, 맞부딪치는 세 잔, 풍성한 포도와 과일들',
    LOVE_MEANING: '친구에서 연인으로의 발전, 주변 지인들의 축복을 받는 만남.',
    CAREER_MEANING: '팀 프로젝트의 성공적 마무리, 동료들과의 유쾌한 축하연, 네트워크 확장.',
    MONEY_MEANING: '공동의 결실에 따른 보너스, 함께 나누는 풍요로운 지출.',
    RELATIONSHIP_MEANING: '격의 없이 웃을 수 있는 따뜻한 친구들의 모임, 정서적 지지.',
    ADVICE: '기쁨은 나눌수록 커집니다. 친구들과 함께 웃고 축하하며 회포를 푸세요.',
    SHADOW_MEANING: '패거리 문화나 뒷담화, 삼각관계로 순수한 우정을 흐리지 마세요.'
  },
  {
    CARD_ID: 'cups_04',
    LETUL_ID: 'cups_04',
    NAME_SHORT_KO: '컵 4',
    ALIASES: ["컵 4","Four of Cups","성배 4","잔 4"],
    UPRIGHT_SUMMARY: '권태 · 재고',
    REVERSED_SUMMARY: '새로운 관심 · 기회 인식',
    ART_PATH: 'assets/art/cups_04.webp',
    CARD_SVG_PATH: 'assets/cards/cups_04.svg',
    PNG_PATH: 'assets/cards/cups_04.png',
    NAME: 'Four of Cups',
    NAME_KO: '컵 4',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 4,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['권태', '무관심', '내면 성찰', '기회 놓침', '피로'],
    REVERSED_KEYWORDS: ['새로운 관심', '감정 회복', '변화', '기회의 포착'],
    CORE_MEANING: '구름 속에서 내미는 새로운 잔을 외면한 채 팔짱을 끼고 앉아 있는 매너리즘.',
    SYMBOLS: '나무 아래 팔짱 낀 인물, 땅 위의 세 잔, 구름 속에서 건네는 네 번째 잔',
    LOVE_MEANING: '연애의 권태기, 새로운 대시나 호의에도 시큰둥한 무감각한 상태.',
    CAREER_MEANING: '일에 대한 의욕 상실, 번아웃, 눈앞의 제안을 귀찮아하며 지나침.',
    MONEY_MEANING: '가진 것에 만족하지 못하면서도 새로운 재정적 기회를 살피지 않음.',
    RELATIONSHIP_MEANING: '마음의 문을 닫고 멍하니 자기 생각에만 빠져 있는 침체기.',
    ADVICE: '불평을 멈추고 고개를 드세요. 생각지 못한 곳에서 새로운 잔이 내밀어지고 있습니다.',
    SHADOW_MEANING: '습관적인 냉소와 무기력으로 인생의 소중한 선물들을 걷어차지 마세요.'
  },
  {
    CARD_ID: 'cups_05',
    LETUL_ID: 'cups_05',
    NAME_SHORT_KO: '컵 5',
    ALIASES: ["컵 5","Five of Cups","성배 5","잔 5"],
    UPRIGHT_SUMMARY: '상실 · 후회',
    REVERSED_SUMMARY: '회복 · 수용',
    ART_PATH: 'assets/art/cups_05.webp',
    CARD_SVG_PATH: 'assets/cards/cups_05.svg',
    PNG_PATH: 'assets/cards/cups_05.png',
    NAME: 'Five of Cups',
    NAME_KO: '컵 5',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 5,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['상실', '후회', '슬픔', '실망', '비탄'],
    REVERSED_KEYWORDS: ['회복', '용서', '새로운 희망', '과거 털어내기'],
    CORE_MEANING: '쏟아진 세 개의 잔을 보며 슬퍼하지만, 등 뒤에는 아직 두 개의 온전한 잔이 남아있음.',
    SYMBOLS: '검은 망토를 두른 인물, 엎질러진 붉은 액체의 세 잔, 뒤편의 성한 두 잔, 강 건너 성채',
    LOVE_MEANING: '이별의 아픔, 지나간 인연에 대한 미련과 후회, 실망감.',
    CAREER_MEANING: '기대했던 계약의 무산, 실패에 대한 자책, 상실감에 젖은 시간.',
    MONEY_MEANING: '손실에 대한 안타까움, 이미 잃어버린 돈에 얽매여 현재를 놓침.',
    RELATIONSHIP_MEANING: '상처받은 마음에 사로잡혀 남아 있는 사람들의 위로를 보지 못함.',
    ADVICE: '충분히 슬퍼하되 뒤를 돌아보세요. 당신에게는 아직 소중한 두 개의 잔이 남아 있습니다.',
    SHADOW_MEANING: '이미 엎질러진 물을 붙들고 통곡하느라 남아 있는 축복마저 쏟지 마세요.'
  },
  {
    CARD_ID: 'cups_06',
    LETUL_ID: 'cups_06',
    NAME_SHORT_KO: '컵 6',
    ALIASES: ["컵 6","Six of Cups","성배 6","잔 6"],
    UPRIGHT_SUMMARY: '추억 · 순수함',
    REVERSED_SUMMARY: '과거 집착 · 성장',
    ART_PATH: 'assets/art/cups_06.webp',
    CARD_SVG_PATH: 'assets/cards/cups_06.svg',
    PNG_PATH: 'assets/cards/cups_06.png',
    NAME: 'Six of Cups',
    NAME_KO: '컵 6',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 6,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['추억', '과거', '순수함', '재회', '선물'],
    REVERSED_KEYWORDS: ['과거에 대한 집착', '성장 필요', '유치함', '과거로부터 독립'],
    CORE_MEANING: '흰 꽃이 담긴 잔을 어린 소녀에게 건네는 순수하고 아련한 고향의 추억.',
    SYMBOLS: '꽃이 꽂힌 여섯 개의 잔, 다정한 두 아이, 고요한 옛 성곽 마당',
    LOVE_MEANING: '옛 연인과의 재회, 어린 시절의 첫사랑 같은 티 없는 순수한 감정.',
    CAREER_MEANING: '과거 인맥의 도움, 예전에 배웠던 지식의 재활용, 향수를 자극하는 기획.',
    MONEY_MEANING: '가족의 유산이나 뜻밖의 증여, 과거의 선행이 보답으로 돌아옴.',
    RELATIONSHIP_MEANING: '오랜 친구와의 따뜻한 만남, 마음의 고향 같은 포근한 위로.',
    ADVICE: '순수했던 초심을 되살리고, 과거의 아름다운 온기를 현재의 자양분으로 삼으세요.',
    SHADOW_MEANING: '지나간 옛 영화에만 젖어 현실의 성장을 회피하지 마십시오.'
  },
  {
    CARD_ID: 'cups_07',
    LETUL_ID: 'cups_07',
    NAME_SHORT_KO: '컵 7',
    ALIASES: ["컵 7","Seven of Cups","성배 7","잔 7"],
    UPRIGHT_SUMMARY: '선택 · 환상',
    REVERSED_SUMMARY: '현실 인식 · 선택 정리',
    ART_PATH: 'assets/art/cups_07.webp',
    CARD_SVG_PATH: 'assets/cards/cups_07.svg',
    PNG_PATH: 'assets/cards/cups_07.png',
    NAME: 'Seven of Cups',
    NAME_KO: '컵 7',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 7,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['환상', '선택', '가능성', '욕망', '꿈'],
    REVERSED_KEYWORDS: ['현실 인식', '선택의 명확함', '망상 탈피', '명료한 결단'],
    CORE_MEANING: '구름 속 일곱 잔에 담긴 보물과 요괴를 바라보며 갈피를 잡지 못하는 상상의 미로.',
    SYMBOLS: '구름 속 일곱 잔(보석, 성채, 용, 해골, 화관 등), 검은 실루엣의 인물',
    LOVE_MEANING: '비현실적인 이상형에 대한 집착, 여러 사람 사이에서의 갈팡질팡, 백일몽.',
    CAREER_MEANING: '아이디어만 무성하고 실체가 없는 기획, 모호한 선택지 속에서의 방황.',
    MONEY_MEANING: '일확천금의 신기루, 허황된 투자 제안에 현혹될 위험.',
    RELATIONSHIP_MEANING: '상대방을 있는 그대로 보지 못하고 자신의 환상을 덧씌우는 관계.',
    ADVICE: '구름 위 신기루에서 내려와 발을 땅에 딛고, 진짜 실체가 있는 한 가지를 선택하세요.',
    SHADOW_MEANING: '헛된 망상에 취해 정작 손에 쥘 수 있는 현실의 기회를 흘려보내지 마세요.'
  },
  {
    CARD_ID: 'cups_08',
    LETUL_ID: 'cups_08',
    NAME_SHORT_KO: '컵 8',
    ALIASES: ["컵 8","Eight of Cups","성배 8","잔 8"],
    UPRIGHT_SUMMARY: '떠남 · 의미 탐색',
    REVERSED_SUMMARY: '미련 · 떠남의 망설임',
    ART_PATH: 'assets/art/cups_08.webp',
    CARD_SVG_PATH: 'assets/cards/cups_08.svg',
    PNG_PATH: 'assets/cards/cups_08.png',
    NAME: 'Eight of Cups',
    NAME_KO: '컵 8',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 8,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['떠남', '포기', '새로운 길', '감정적 성장', '초연함'],
    REVERSED_KEYWORDS: ['미련', '돌아감', '떠나지 못함', '정체'],
    CORE_MEANING: '차곡차곡 쌓아 올린 여덟 잔을 뒤로하고 지팡이를 짚은 채 어두운 달밤 산길을 오르는 여정.',
    SYMBOLS: '쌓아 올려진 여덟 컵, 등을 돌리고 산으로 떠나는 붉은 망토의 인물, 개기일식의 달',
    LOVE_MEANING: '마음이 다한 관계의 담담한 정리, 더 이상 채워지지 않는 인연을 놓아줌.',
    CAREER_MEANING: '안정적이지만 영혼이 메마른 직장을 떠나 진정한 가치를 찾아 나서는 결단.',
    MONEY_MEANING: '물질적 편안함보다 정신적 충만을 찾아 소비 방식을 전환함.',
    RELATIONSHIP_MEANING: '익숙하지만 성장이 멈춘 관계에서 한 걸음 물러나 고요를 찾는 시간.',
    ADVICE: '충분히 머물렀습니다. 이제 미련을 털고 더 높은 영혼의 길을 향해 담담히 떠나세요.',
    SHADOW_MEANING: '단순한 현실 도피나 책임 회피를 영적 성장으로 포장하지 마세요.'
  },
  {
    CARD_ID: 'cups_09',
    LETUL_ID: 'cups_09',
    NAME_SHORT_KO: '컵 9',
    ALIASES: ["컵 9","Nine of Cups","성배 9","잔 9"],
    UPRIGHT_SUMMARY: '만족 · 소망',
    REVERSED_SUMMARY: '허영 · 내적 불만',
    ART_PATH: 'assets/art/cups_09.webp',
    CARD_SVG_PATH: 'assets/cards/cups_09.svg',
    PNG_PATH: 'assets/cards/cups_09.png',
    NAME: 'Nine of Cups',
    NAME_KO: '컵 9',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 9,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['만족', '소원 성취', '즐거움', '풍요', '안도'],
    REVERSED_KEYWORDS: ['욕심', '불만족', '과도한 소비', '피상적 쾌락'],
    CORE_MEANING: '아홉 개의 황금 잔을 뒤에 진열해 두고 만족스러운 미소로 팔짱을 낀 소원 성취의 미소.',
    SYMBOLS: '원호 형태로 진열된 아홉 잔, 푸른 옷에 붉은 모자를 쓰고 만족스럽게 앉은 인물',
    LOVE_MEANING: '바라던 사랑의 성취, 정서적으로 더할 나위 없이 충만하고 안락한 상태.',
    CAREER_MEANING: '오랜 노력이 마침내 결실을 보아 얻는 뿌듯한 자부심과 인정.',
    MONEY_MEANING: '물질적 풍요와 여유, 맛있는 음식과 좋은 물건을 즐길 수 있는 호사.',
    RELATIONSHIP_MEANING: '누구에게도 아쉬울 것 없는 넉넉한 마음, 편안하고 유쾌한 교류.',
    ADVICE: '당신의 소원이 이루어지는 축복의 순간입니다. 마음껏 감사하고 기쁨을 누리세요.',
    SHADOW_MEANING: '자기만족에 빠져 남의 고통에 무감각해지는 안하무인을 경계하세요.'
  },
  {
    CARD_ID: 'cups_10',
    LETUL_ID: 'cups_10',
    NAME_SHORT_KO: '컵 10',
    ALIASES: ["컵 10","Ten of Cups","성배 10","잔 10"],
    UPRIGHT_SUMMARY: '행복 · 정서적 충만',
    REVERSED_SUMMARY: '가정 불화 · 기대 차이',
    ART_PATH: 'assets/art/cups_10.webp',
    CARD_SVG_PATH: 'assets/cards/cups_10.svg',
    PNG_PATH: 'assets/cards/cups_10.png',
    NAME: 'Ten of Cups',
    NAME_KO: '컵 10',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 10,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['행복', '가족', '사랑', '정서적 완성', '평화'],
    REVERSED_KEYWORDS: ['가족 갈등', '이상과 현실의 차이', '가정불화', '외로움'],
    CORE_MEANING: '하늘에 걸린 무지개 속 열 개의 잔 아래에서 서로 부둥켜안고 춤추는 영원한 축복.',
    SYMBOLS: '열 개의 잔이 뜬 찬란한 무지개, 손을 맞잡은 부부와 춤추는 아이들, 아늑한 전원주택',
    LOVE_MEANING: '결혼과 이상적인 가정의 완성, 변치 않는 깊은 신뢰와 축복받는 사랑.',
    CAREER_MEANING: '모두가 만족하는 조화로운 직장 분위기, 일과 삶의 완벽한 밸런스.',
    MONEY_MEANING: '가정의 안정과 대를 잇는 평온, 정서와 물질이 함께 충족되는 상태.',
    RELATIONSHIP_MEANING: '피를 나눈 가족보다 더 끈끈한 사랑의 공동체, 지극한 안식처.',
    ADVICE: '가장 소중한 행복은 이미 당신의 곁에 있습니다. 함께하는 이들과 감사를 나누세요.',
    SHADOW_MEANING: '남들에게 완벽한 쇼윈도 가정을 연출하느라 진짜 속마음을 숨기지 마세요.'
  },
  {
    CARD_ID: 'cups_11',
    LETUL_ID: 'cups_11',
    NAME_SHORT_KO: '컵 시종',
    ALIASES: ["컵 시종 (소년)","컵 시종","Page of Cups","컵 페이지","컵 소년","성배 시종","잔 시종","성배 페이지"],
    UPRIGHT_SUMMARY: '감수성 · 반가운 소식',
    REVERSED_SUMMARY: '감정 미숙 · 비현실성',
    ART_PATH: 'assets/art/cups_11.webp',
    CARD_SVG_PATH: 'assets/cards/cups_11.svg',
    PNG_PATH: 'assets/cards/cups_11.png',
    NAME: 'Page of Cups',
    NAME_KO: '컵 시종 (소년)',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 11,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['감성', '사랑의 소식', '순수함', '직관', '예술성'],
    REVERSED_KEYWORDS: ['감정적 미성숙', '예민함', '실망', '변덕', '상처'],
    CORE_MEANING: '잔 속에서 말을 건네는 물고기를 신기하게 바라보는 낭만적이고 순수한 소년.',
    SYMBOLS: '잔 안에서 고개를 내민 물고기, 연분홍 꽃무늬 옷, 물결치는 해변',
    LOVE_MEANING: '수줍고 다정한 고백의 메시지, 시적이고 감수성 풍부한 새로운 끌림.',
    CAREER_MEANING: '예술이나 문학, 창작 분야의 반짝이는 아이디어, 반가운 초대장.',
    MONEY_MEANING: '작은 감사의 선물, 마음을 전하기 위한 기분 좋은 지출.',
    RELATIONSHIP_MEANING: '마음이 여리고 순수한 친구, 따뜻한 위로와 감정적 교감을 주는 존재.',
    ADVICE: '동심의 눈으로 세상을 바라보며, 마음에 떠오르는 부드러운 감정을 솔직히 표현하세요.',
    SHADOW_MEANING: '사소한 한마디에 유리알처럼 상처받거나 삐치는 미성숙함을 다스리세요.'
  },
  {
    CARD_ID: 'cups_12',
    LETUL_ID: 'cups_12',
    NAME_SHORT_KO: '컵 기사',
    ALIASES: ["컵 기사","Knight of Cups","성배 기사","잔 기사"],
    UPRIGHT_SUMMARY: '낭만 · 제안',
    REVERSED_SUMMARY: '감정 기복 · 공허한 약속',
    ART_PATH: 'assets/art/cups_12.webp',
    CARD_SVG_PATH: 'assets/cards/cups_12.svg',
    PNG_PATH: 'assets/cards/cups_12.png',
    NAME: 'Knight of Cups',
    NAME_KO: '컵 기사',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 12,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['로맨스', '제안', '이상', '사랑', '매력'],
    REVERSED_KEYWORDS: ['감정적 불안정', '비현실적 기대', '변심', '사탕발발림'],
    CORE_MEANING: '강을 건너 성배를 정중히 내밀며 다가오는 낭만적인 백마 탄 음유시인 기사.',
    SYMBOLS: '날개 달린 투구, 성배를 든 백마 위의 기사, 고요히 흐르는 강물',
    LOVE_MEANING: '달콤한 프러포즈, 이상적인 로맨스의 도래, 다정하고 섬세한 연인의 모습.',
    CAREER_MEANING: '매력적인 프로젝트 제안, 외교적이고 조화로운 협상, 예술적 영감의 추구.',
    MONEY_MEANING: '우아하고 품위 있는 소비, 마음을 따르는 가치 지향적 지출.',
    RELATIONSHIP_MEANING: '듣기 좋은 말을 건네며 마음을 사로잡는 매너 좋은 동반자.',
    ADVICE: '진심 어린 감정을 정중하게 표현하고, 사랑과 평화의 메신저가 되어 다가가세요.',
    SHADOW_MEANING: '달콤한 겉모습 뒤에 책임감 없는 변덕이나 현실 도피가 숨어있지 않은지 살피세요.'
  },
  {
    CARD_ID: 'cups_13',
    LETUL_ID: 'cups_13',
    NAME_SHORT_KO: '컵 여왕',
    ALIASES: ["컵 여왕","Queen of Cups","성배 여왕","잔 여왕"],
    UPRIGHT_SUMMARY: '공감 · 직관',
    REVERSED_SUMMARY: '감정 소진 · 의존',
    ART_PATH: 'assets/art/cups_13.webp',
    CARD_SVG_PATH: 'assets/cards/cups_13.svg',
    PNG_PATH: 'assets/cards/cups_13.png',
    NAME: 'Queen of Cups',
    NAME_KO: '컵 여왕',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 13,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['공감', '직관', '사랑', '감정적 깊이', '치유'],
    REVERSED_KEYWORDS: ['감정 과잉', '의존', '자기희생', '히스테리', '비현실성'],
    CORE_MEANING: '닫힌 신비한 보석 성배를 응시하며 바다와 물결의 마음을 어루만지는 자비의 모후.',
    SYMBOLS: '정교한 천사 문양 성배, 조개껍데기 옥좌, 바다와 조약돌 해변, 깊은 눈망울',
    LOVE_MEANING: '끝없는 바다처럼 품어주는 헌신적인 사랑, 말하지 않아도 알아채는 텔레파시.',
    CAREER_MEANING: '상담, 심리, 예술, 간호 등 타인을 보살피고 공감하는 분야에서의 탁월함.',
    MONEY_MEANING: '물질보다 정서적 가치를 우선시하는 온화한 재정 태도.',
    RELATIONSHIP_MEANING: '모든 비밀을 털어놓을 수 있는 바다 같은 안식처, 영적인 멘토.',
    ADVICE: '당신의 깊은 직관과 공감 능력을 믿고, 따스한 사랑으로 주변을 치유하세요.',
    SHADOW_MEANING: '타인의 감정에 지나치게 휘둘려 자신을 잃어버리는 감정적 익사를 조심하세요.'
  },
  {
    CARD_ID: 'cups_14',
    LETUL_ID: 'cups_14',
    NAME_SHORT_KO: '컵 왕',
    ALIASES: ["컵 왕","King of Cups","성배 왕","잔 왕"],
    UPRIGHT_SUMMARY: '감정의 균형 · 포용',
    REVERSED_SUMMARY: '감정 억압 · 조종',
    ART_PATH: 'assets/art/cups_14.webp',
    CARD_SVG_PATH: 'assets/cards/cups_14.svg',
    PNG_PATH: 'assets/cards/cups_14.png',
    NAME: 'King of Cups',
    NAME_KO: '컵 왕',
    ARCANA: 'MINOR',
    SUIT: 'CUPS',
    NUMBER: 14,
    ELEMENT: 'WATER',
    UPRIGHT_KEYWORDS: ['감정 조절', '성숙함', '배려', '안정', '지혜'],
    REVERSED_KEYWORDS: ['감정 억압', '조종', '불안정', '냉소', '무책임'],
    CORE_MEANING: '성난 파도 위 옥좌에서도 물고기 목걸이를 걸고 감정의 바다를 다스리는 너그러운 군주.',
    SYMBOLS: '출렁이는 바다 위 석조 옥좌, 한 손의 홀과 한 손의 성배, 뛰어오르는 돌고래',
    LOVE_MEANING: '어떤 풍파에도 흔들리지 않는 든든하고 다정한 어른스러운 사랑.',
    CAREER_MEANING: '위기 속에서도 침착함을 유지하는 노련한 리더십, 뛰어난 감정 조율과 중재.',
    MONEY_MEANING: '감정에 휩쓸리지 않고 이성과 감성의 균형 속에 지켜내는 안정된 부.',
    RELATIONSHIP_MEANING: '모든 갈등을 포용으로 잠재우는 바다 같은 도량, 신뢰받는 멘토.',
    ADVICE: '감정의 파도에 휘말리지 말고 바다의 주인이 되어 차분하고 너그럽게 품으세요.',
    SHADOW_MEANING: '속으로는 곪아가면서 겉으로만 태연한 척 감정을 억누르고 있지는 않은지 살피세요.'
  },

  // ==================== MINOR ARCANA: SWORDS (AIR) ====================
  {
    CARD_ID: 'swords_01',
    LETUL_ID: 'swords_01',
    NAME_SHORT_KO: '소드 에이스',
    ALIASES: ["소드 에이스","Ace of Swords","검 에이스"],
    UPRIGHT_SUMMARY: '명료함 · 결단',
    REVERSED_SUMMARY: '혼란 · 날카로운 말',
    ART_PATH: 'assets/art/swords_01.webp',
    CARD_SVG_PATH: 'assets/cards/swords_01.svg',
    PNG_PATH: 'assets/cards/swords_01.png',
    NAME: 'Ace of Swords',
    NAME_KO: '소드 에이스',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 1,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['진실', '결단', '명확함', '새로운 생각', '승리'],
    REVERSED_KEYWORDS: ['혼란', '잘못된 판단', '거짓', '가혹함', '파괴적 언사'],
    CORE_MEANING: '구름 속에서 솟구친 강철 검이 황금 왕관을 꿰뚫으며 드러나는 서늘한 진실의 승리.',
    SYMBOLS: '왕관과 올리브 가지를 꿴 양날의 강철 검, 구름 속의 손, 험준한 산맥',
    LOVE_MEANING: '군더더기 없는 명확한 소통, 모호함을 끝내는 단호한 결단, 진실의 확인.',
    CAREER_MEANING: '복잡한 문제를 단칼에 베어버리는 명석한 통찰, 획기적인 아이디어의 승리.',
    MONEY_MEANING: '냉철한 이성에 기반한 계약 체결, 감정을 배제한 합리적 재정 정리.',
    RELATIONSHIP_MEANING: '가식 없는 솔직 담백한 대화, 오해의 사슬을 끊어내는 진실 규명.',
    ADVICE: '두려움 없이 진실의 칼을 빼어 들고, 망설임을 베어버리는 단호한 결단을 내리세요.',
    SHADOW_MEANING: '칼날이 너무 서슬 퍼러 주변 사람들의 가슴에 깊은 상처를 입히지 않도록 하세요.'
  },
  {
    CARD_ID: 'swords_02',
    LETUL_ID: 'swords_02',
    NAME_SHORT_KO: '소드 2',
    ALIASES: ["소드 2","Two of Swords","검 2"],
    UPRIGHT_SUMMARY: '교착 · 선택 유보',
    REVERSED_SUMMARY: '혼란 · 회피의 끝',
    ART_PATH: 'assets/art/swords_02.webp',
    CARD_SVG_PATH: 'assets/cards/swords_02.svg',
    PNG_PATH: 'assets/cards/swords_02.png',
    NAME: 'Two of Swords',
    NAME_KO: '소드 2',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 2,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['선택', '갈등', '보류', '균형', '침묵'],
    REVERSED_KEYWORDS: ['결정', '혼란 해소', '정보 부족', '강제된 폭로', '압도'],
    CORE_MEANING: '눈을 가린 채 가슴 앞에 두 자루의 검을 교차하고 바다 앞에서 침묵하는 팽팽한 교착.',
    SYMBOLS: '안대를 한 여인, 가슴 앞에 교차된 두 검, 초승달 아래 암초가 솟은 고요한 바다',
    LOVE_MEANING: '마음의 문을 걸어 잠근 방어 상태, 두 사람 혹은 두 갈래 길 사이의 망설임.',
    CAREER_MEANING: '결정을 내리지 못하고 교착 상태에 빠진 협상, 정보 수집을 위한 일시 보류.',
    MONEY_MEANING: '지출도 투자도 멈추고 현상을 유지하는 신중한 관망세.',
    RELATIONSHIP_MEANING: '충돌을 피하기 위해 말을 아끼고 냉전을 유지하는 상태.',
    ADVICE: '지금은 무리하게 움직일 때가 아닙니다. 내면의 평정을 찾을 때까지 잠시 숨을 고르세요.',
    SHADOW_MEANING: '진실을 보기 두려워 현실을 외면하는 눈가림으로 문제를 키우지 마세요.'
  },
  {
    CARD_ID: 'swords_03',
    LETUL_ID: 'swords_03',
    NAME_SHORT_KO: '소드 3',
    ALIASES: ["소드 3","Three of Swords","검 3"],
    UPRIGHT_SUMMARY: '상처 · 슬픔',
    REVERSED_SUMMARY: '치유 · 상처 수용',
    ART_PATH: 'assets/art/swords_03.webp',
    CARD_SVG_PATH: 'assets/cards/swords_03.svg',
    PNG_PATH: 'assets/cards/swords_03.png',
    NAME: 'Three of Swords',
    NAME_KO: '소드 3',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 3,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['상처', '이별', '슬픔', '배신', '비통함'],
    REVERSED_KEYWORDS: ['치유', '회복', '과거의 상처 극복', '용서', '화해'],
    CORE_MEANING: '폭풍우 치는 잿빛 하늘 아래 붉은 심장을 관통한 세 자루의 비수, 찢어지는 아픔.',
    SYMBOLS: '세 자루의 검에 찔린 붉은 심장, 먹구름과 쏟아지는 장대비',
    LOVE_MEANING: '가슴 아픈 실연과 배신의 충격, 삼각관계로 인한 비통한 눈물.',
    CAREER_MEANING: '갑작스러운 계약 파기, 동료의 배신이나 쓰라린 비판으로 인한 좌절.',
    MONEY_MEANING: '믿었던 이로 인한 금전적 손실, 가슴을 후벼 파는 재정적 타격.',
    RELATIONSHIP_MEANING: '날카로운 말 한마디로 깊게 패인 상처, 신뢰의 파탄.',
    ADVICE: '아픔을 억지로 참지 말고 눈물을 흘려보내세요. 비가 쏟아져야 하늘이 맑게 갭니다.',
    SHADOW_MEANING: '상처를 계속 곱씹으며 피해의식의 감옥에 스스로를 가두지 마십시오.'
  },
  {
    CARD_ID: 'swords_04',
    LETUL_ID: 'swords_04',
    NAME_SHORT_KO: '소드 4',
    ALIASES: ["소드 4","Four of Swords","검 4"],
    UPRIGHT_SUMMARY: '휴식 · 재정비',
    REVERSED_SUMMARY: '소진 · 복귀',
    ART_PATH: 'assets/art/swords_04.webp',
    CARD_SVG_PATH: 'assets/cards/swords_04.svg',
    PNG_PATH: 'assets/cards/swords_04.png',
    NAME: 'Four of Swords',
    NAME_KO: '소드 4',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 4,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['휴식', '회복', '정지', '명상', '요양'],
    REVERSED_KEYWORDS: ['회복 지연', '불안', '강제적인 움직임', '활동 재개'],
    CORE_MEANING: '성당의 석관 위에 두 손을 모으고 누워 전투의 피로를 씻어내는 영혼의 안식.',
    SYMBOLS: '벽에 걸린 세 검과 석관 옆의 한 검, 기도하는 자세의 기사 조각상, 스테인드글라스',
    LOVE_MEANING: '갈등 후의 냉각기, 서로 거리를 두고 에너지를 회복해야 할 침묵의 시간.',
    CAREER_MEANING: '치열한 프로젝트 후의 꿀맛 같은 휴가, 과부하를 막기 위한 강제적 휴식.',
    MONEY_MEANING: '재정 활동의 일시적 정지, 지출을 최소화하고 내실을 다지는 안정기.',
    RELATIONSHIP_MEANING: '더 이상 다투지 않고 서로에게 홀로 쉴 공간을 허락하는 배려.',
    ADVICE: '지금은 싸울 때가 아니라 상처를 꿰매고 기운을 차릴 때입니다. 푹 쉬세요.',
    SHADOW_MEANING: '무기력하게 침대에 누워 세상과의 연결을 영영 끊으려 하지 마세요.'
  },
  {
    CARD_ID: 'swords_05',
    LETUL_ID: 'swords_05',
    NAME_SHORT_KO: '소드 5',
    ALIASES: ["소드 5","Five of Swords","검 5"],
    UPRIGHT_SUMMARY: '갈등 · 대가 큰 승리',
    REVERSED_SUMMARY: '화해 · 미해결 감정',
    ART_PATH: 'assets/art/swords_05.webp',
    CARD_SVG_PATH: 'assets/cards/swords_05.svg',
    PNG_PATH: 'assets/cards/swords_05.png',
    NAME: 'Five of Swords',
    NAME_KO: '소드 5',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 5,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['갈등', '승리', '패배', '긴장', '상처뿐인 영광'],
    REVERSED_KEYWORDS: ['화해', '갈등 종료', '후회', '원한 내려놓기'],
    CORE_MEANING: '패배한 자들의 검을 빼앗아 들고 비열하게 웃지만, 결국 홀로 남겨진 상처뿐인 승리.',
    SYMBOLS: '비웃는 표정으로 검을 챙기는 남자, 등을 돌리고 우는 두 패배자, 거친 톱니 구름',
    LOVE_MEANING: '말로 상대를 굴복시켰으나 사랑은 파괴되어 버린 이기적인 승리.',
    CAREER_MEANING: '수단과 방법을 가리지 않고 쟁취했으나 신망을 잃어버린 사내 정치의 결과.',
    MONEY_MEANING: '남의 손해를 딛고 얻은 찜찜한 이익, 뒤탈이 따르는 재정 다툼.',
    RELATIONSHIP_MEANING: '누구 하나 꺾이지 않아 상처만 남긴 논쟁, 공허한 자존심 싸움.',
    ADVICE: '이기고도 지는 싸움이 있습니다. 관계를 파괴하는 무의미한 승패 다툼을 멈추세요.',
    SHADOW_MEANING: '비열한 편법으로 얻은 결과는 반드시 부메랑이 되어 돌아옴을 잊지 마세요.'
  },
  {
    CARD_ID: 'swords_06',
    LETUL_ID: 'swords_06',
    NAME_SHORT_KO: '소드 6',
    ALIASES: ["소드 6","Six of Swords","검 6"],
    UPRIGHT_SUMMARY: '이동 · 회복 과정',
    REVERSED_SUMMARY: '정체 · 미해결 문제',
    ART_PATH: 'assets/art/swords_06.webp',
    CARD_SVG_PATH: 'assets/cards/swords_06.svg',
    PNG_PATH: 'assets/cards/swords_06.png',
    NAME: 'Six of Swords',
    NAME_KO: '소드 6',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 6,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['이동', '회복', '변화', '과거에서 벗어남', '안정으로의 항해'],
    REVERSED_KEYWORDS: ['과거에 머무름', '변화 저항', '폭풍 속으로의 회귀', '지연'],
    CORE_MEANING: '거친 물결을 뒤로하고 검을 실은 나룻배를 저어 잔잔한 수역으로 나아가는 치유의 여정.',
    SYMBOLS: '여섯 자루의 검이 꽂힌 배, 웅크린 여인과 아이, 잔잔한 수평선을 향해 노 젓는 사공',
    LOVE_MEANING: '상처투성이였던 국면을 지나 함께 마음의 안정을 찾아 떠나는 성숙한 이동.',
    CAREER_MEANING: '어려웠던 고비를 넘기고 점차 순조로운 환경으로의 이전, 부서 이동이나 이직.',
    MONEY_MEANING: '재정적 위기를 서서히 벗어나 숨통이 트이기 시작하는 회복의 흐름.',
    RELATIONSHIP_MEANING: '묵은 갈등을 뒤로하고 조용히 새로운 평화의 지대를 향해 손잡고 나아감.',
    ADVICE: '슬픔은 지나가고 있습니다. 뒤돌아보지 말고 잔잔한 평온의 바다로 노를 저으세요.',
    SHADOW_MEANING: '낡은 상처의 기억을 배에 싣고 다니며 끊임없이 과거를 반추하지 마세요.'
  },
  {
    CARD_ID: 'swords_07',
    LETUL_ID: 'swords_07',
    NAME_SHORT_KO: '소드 7',
    ALIASES: ["소드 7","Seven of Swords","검 7"],
    UPRIGHT_SUMMARY: '전략 · 은밀함',
    REVERSED_SUMMARY: '고백 · 전략 재검토',
    ART_PATH: 'assets/art/swords_07.webp',
    CARD_SVG_PATH: 'assets/cards/swords_07.svg',
    PNG_PATH: 'assets/cards/swords_07.png',
    NAME: 'Seven of Swords',
    NAME_KO: '소드 7',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 7,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['전략', '비밀', '회피', '독립', '기지'],
    REVERSED_KEYWORDS: ['진실 폭로', '죄책감', '계획 실패', '정직한 조언 수용'],
    CORE_MEANING: '적진에서 다섯 자루의 검을 몰래 안고 살금살금 빠져나오며 뒤를 돌아보는 꾀와 술책.',
    SYMBOLS: '다섯 검을 안고 까치발로 걷는 인물, 진영에 남겨진 두 검, 텐트촌',
    LOVE_MEANING: '비밀스러운 만남, 솔직하지 못한 회피적 태도, 딴마음을 품고 있는 연애.',
    CAREER_MEANING: '정면 돌파 대신 우회 전략 사용, 기밀 유지, 편법이나 눈치작전.',
    MONEY_MEANING: '은밀한 투자 정보, 법망을 아슬아슬하게 피하는 편법에 대한 경고.',
    RELATIONSHIP_MEANING: '속마음을 다 털어놓지 않고 이익만 챙기려는 영악한 관계, 경계 필요.',
    ADVICE: '정면 대결이 불리하다면 지혜로운 전략을 세우되, 양심을 파는 속임수는 피하세요.',
    SHADOW_MEANING: '완벽하다고 믿었던 꼼수가 언젠가 대낮에 탄로 날 수 있음을 명심하세요.'
  },
  {
    CARD_ID: 'swords_08',
    LETUL_ID: 'swords_08',
    NAME_SHORT_KO: '소드 8',
    ALIASES: ["소드 8","Eight of Swords","검 8"],
    UPRIGHT_SUMMARY: '제약 · 무력감',
    REVERSED_SUMMARY: '해방 · 관점 전환',
    ART_PATH: 'assets/art/swords_08.webp',
    CARD_SVG_PATH: 'assets/cards/swords_08.svg',
    PNG_PATH: 'assets/cards/swords_08.png',
    NAME: 'Eight of Swords',
    NAME_KO: '소드 8',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 8,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['제한', '두려움', '자기구속', '무력감', '고립감'],
    REVERSED_KEYWORDS: ['해방', '두려움 극복', '새로운 관점', '탈출구 발견'],
    CORE_MEANING: '눈이 가려지고 밧줄에 묶인 채 여덟 검에 둘러싸여 있으나, 사실 발밑은 트여있는 감옥.',
    SYMBOLS: '헐겁게 묶인 눈가리개의 여인, 둘러쳐진 여덟 자루의 검, 질척이는 진흙탕, 트여있는 길',
    LOVE_MEANING: '이 관계를 벗어날 수 없다는 무력감, 스스로 만든 두려움의 덫에 갇힌 사랑.',
    CAREER_MEANING: '갑갑한 규제나 환경에 갇힌 느낌, 시도조차 해보지 않고 포기하는 소극성.',
    MONEY_MEANING: '재정적 진퇴양난의 공포, 그러나 생각보다 탈출구는 가까이에 있음.',
    RELATIONSHIP_MEANING: '상대방의 눈치만 보느라 스스로의 손발을 묶어버린 수동적인 태도.',
    ADVICE: '당신을 묶은 것은 세상이 아니라 당신 자신의 공포입니다. 눈가리개를 벗고 걸어 나오세요.',
    SHADOW_MEANING: '피해자라는 안락한 틀 뒤에 숨어 자유를 향한 책임을 방기하지 마세요.'
  },
  {
    CARD_ID: 'swords_09',
    LETUL_ID: 'swords_09',
    NAME_SHORT_KO: '소드 9',
    ALIASES: ["소드 9","Nine of Swords","검 9"],
    UPRIGHT_SUMMARY: '불안 · 걱정',
    REVERSED_SUMMARY: '불안 완화 · 도움 요청',
    ART_PATH: 'assets/art/swords_09.webp',
    CARD_SVG_PATH: 'assets/cards/swords_09.svg',
    PNG_PATH: 'assets/cards/swords_09.png',
    NAME: 'Nine of Swords',
    NAME_KO: '소드 9',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 9,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['불안', '걱정', '악몽', '죄책감', '불면의 밤'],
    REVERSED_KEYWORDS: ['회복', '걱정 감소', '현실 직면', '새벽의 빛'],
    CORE_MEANING: '한밤중 침대에서 일어나 얼굴을 감싸 쥐고 눈물 흘리는 불면의 밤, 머리맡에 걸린 아홉 검.',
    SYMBOLS: '머리를 감싸 쥐고 우는 인물, 침대 위 검은 벽에 나란히 걸린 아홉 검, 별자리 이불',
    LOVE_MEANING: '이별에 대한 극심한 공포, 의심과 질투로 인해 뜬눈으로 지새우는 고통.',
    CAREER_MEANING: '압박감과 스트레스로 인한 번아웃, 일어나지도 않은 실패에 대한 과도한 불안.',
    MONEY_MEANING: '재정적 파탄에 대한 극도의 공포, 밤새 계산기를 두드리며 겪는 불면.',
    RELATIONSHIP_MEANING: '혼자서 모든 최악의 시나리오를 상상하며 상대방을 괴롭히는 강박.',
    ADVICE: '걱정의 90%는 상상이 만든 허깨비입니다. 불을 켜고 현실의 아침을 맞이하세요.',
    SHADOW_MEANING: '머릿속의 부정적인 메아리에 영양분을 주며 스스로를 고문하지 마세요.'
  },
  {
    CARD_ID: 'swords_10',
    LETUL_ID: 'swords_10',
    NAME_SHORT_KO: '소드 10',
    ALIASES: ["소드 10","Ten of Swords","검 10"],
    UPRIGHT_SUMMARY: '종결 · 바닥',
    REVERSED_SUMMARY: '회복 · 끝의 수용',
    ART_PATH: 'assets/art/swords_10.webp',
    CARD_SVG_PATH: 'assets/cards/swords_10.svg',
    PNG_PATH: 'assets/cards/swords_10.png',
    NAME: 'Ten of Swords',
    NAME_KO: '소드 10',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 10,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['끝', '배신', '붕괴', '새로운 시작', '고통의 종식'],
    REVERSED_KEYWORDS: ['회복', '재생', '고통에서 벗어남', '바닥을 치고 반등'],
    CORE_MEANING: '열 자루의 검에 찔려 바닥에 쓰러졌으나, 저 먼 지평선 너머로 황금빛 새벽빛이 비쳐옴.',
    SYMBOLS: '등에 열 자루 검이 꽂혀 엎드린 인물, 붉은 피, 검은 먹구름 너머 트이는 노란 여명',
    LOVE_MEANING: '돌이킬 수 없는 완전한 파국, 더 이상 내려갈 곳 없는 비극의 종결.',
    CAREER_MEANING: '처참한 실패나 배신, 프로젝트의 완전한 침몰, 그러나 이제 최악은 끝남.',
    MONEY_MEANING: '바닥을 친 재정 상태, 더 이상 잃을 것이 없는 파산 상태이자 반등의 기점.',
    RELATIONSHIP_MEANING: '끝장난 관계의 잔해, 하지만 이로써 지긋지긋했던 고통도 영원히 마침표.',
    ADVICE: '더 이상 나빠질 것은 없습니다. 바닥을 쳤으니 이제 툭툭 털고 일어날 일만 남았습니다.',
    SHADOW_MEANING: '비극의 주인공 흉내를 내며 영원히 쓰러져 있으려 하지 마십시오.'
  },
  {
    CARD_ID: 'swords_11',
    LETUL_ID: 'swords_11',
    NAME_SHORT_KO: '소드 시종',
    ALIASES: ["소드 시종 (소년)","소드 시종","Page of Swords","소드 페이지","소드 소년","검 시종","검 페이지"],
    UPRIGHT_SUMMARY: '탐구 · 경계',
    REVERSED_SUMMARY: '말의 오해 · 성급한 판단',
    ART_PATH: 'assets/art/swords_11.webp',
    CARD_SVG_PATH: 'assets/cards/swords_11.svg',
    PNG_PATH: 'assets/cards/swords_11.png',
    NAME: 'Page of Swords',
    NAME_KO: '소드 시종 (소년)',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 11,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['호기심', '정보', '관찰', '소식', '기민함'],
    REVERSED_KEYWORDS: ['험담', '성급한 판단', '감시', '말실수', '의심'],
    CORE_MEANING: '바람 부는 언덕에서 두 손으로 검을 쥐고 주변을 날카롭게 경계하는 기민한 전령.',
    SYMBOLS: '검을 비껴든 민첩한 청년, 흩날리는 머리칼과 구름, 날아오르는 거친 새들',
    LOVE_MEANING: '상대의 SNS를 탐색하거나 주변을 맴도는 관찰, 지적인 호기심과 팽팽한 신경전.',
    CAREER_MEANING: '시장 조사, 새로운 지식 습득, 정보 수집과 민첩한 아이디어 포착.',
    MONEY_MEANING: '금융 정보에 대한 기민한 탐색, 작지만 유용한 팁의 획득.',
    RELATIONSHIP_MEANING: '눈치가 빠르고 명석하지만, 때로는 지나치게 캐묻거나 비판적인 친구.',
    ADVICE: '눈과 귀를 열어 정확한 사실을 수집하되, 성급하게 칼을 휘두르지는 마세요.',
    SHADOW_MEANING: '타인의 뒷조사나 가시 돋친 험담으로 신뢰를 갉아먹지 않도록 조심하세요.'
  },
  {
    CARD_ID: 'swords_12',
    LETUL_ID: 'swords_12',
    NAME_SHORT_KO: '소드 기사',
    ALIASES: ["소드 기사","Knight of Swords","검 기사"],
    UPRIGHT_SUMMARY: '신속함 · 결단력',
    REVERSED_SUMMARY: '무모함 · 공격성',
    ART_PATH: 'assets/art/swords_12.webp',
    CARD_SVG_PATH: 'assets/cards/swords_12.svg',
    PNG_PATH: 'assets/cards/swords_12.png',
    NAME: 'Knight of Swords',
    NAME_KO: '소드 기사',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 12,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['빠른 행동', '결단', '공격성', '돌진', '용맹'],
    REVERSED_KEYWORDS: ['충동', '무모함', '갈등', '독설', '자멸적 질주'],
    CORE_MEANING: '칼을 높이 치켜들고 거친 폭풍을 뚫으며 맹렬히 돌진하는 백마의 서슬 퍼런 기사.',
    SYMBOLS: '바람을 뚫고 질주하는 군마, 치켜든 날카로운 장검, 찢어지는 구름과 휘어진 나무',
    LOVE_MEANING: '물불 가리지 않고 쏟아붓는 거친 돌진, 다만 직설적인 화법으로 인한 충돌 주의.',
    CAREER_MEANING: '거침없는 기획 추진, 경쟁자를 단숨에 제압하는 속도전, 결단력 있는 돌파.',
    MONEY_MEANING: '단기적 승부를 노리는 과감한 결단, 신속한 이익 실현.',
    RELATIONSHIP_MEANING: '옳고 그름이 분명한 직설적인 태도, 에두르지 않는 칼날 같은 대화.',
    ADVICE: '망설임을 버리고 단호하게 돌진하세요. 명석한 두뇌와 결단력이 승리를 가져옵니다.',
    SHADOW_MEANING: '상대방의 마음을 난도질하는 독설과 무모한 과속으로 자폭하지 마세요.'
  },
  {
    CARD_ID: 'swords_13',
    LETUL_ID: 'swords_13',
    NAME_SHORT_KO: '소드 여왕',
    ALIASES: ["소드 여왕","Queen of Swords","검 여왕"],
    UPRIGHT_SUMMARY: '분별력 · 독립',
    REVERSED_SUMMARY: '냉정함 · 편견',
    ART_PATH: 'assets/art/swords_13.webp',
    CARD_SVG_PATH: 'assets/cards/swords_13.svg',
    PNG_PATH: 'assets/cards/swords_13.png',
    NAME: 'Queen of Swords',
    NAME_KO: '소드 여왕',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 13,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['지혜', '독립', '냉철함', '진실', '분별력'],
    REVERSED_KEYWORDS: ['냉정함', '비판', '원망', '가혹함', '외로움'],
    CORE_MEANING: '구름 위 옥좌에서 한 손엔 검을 곧게 세우고 다른 손을 내밀어 진실만을 가려내는 지성.',
    SYMBOLS: '곧게 선 장검, 나비 문양의 석조 옥좌, 뻗은 왼손, 단호하고 투명한 시선',
    LOVE_MEANING: '감상에 젖지 않는 쿨하고 독립적인 사랑, 솔직하고 투명한 소통.',
    CAREER_MEANING: '칼날 같은 분석력, 날카로운 피드백, 복잡한 이해관계를 명쾌하게 정리하는 능력.',
    MONEY_MEANING: '감정적 소비의 완전한 차단, 냉정하고 계산적인 완벽한 자산 통제.',
    RELATIONSHIP_MEANING: '거짓을 용납하지 않는 명쾌한 조언자, 때로는 다가가기 어려운 서늘한 품격.',
    ADVICE: '감정의 눈물을 닦고 이성의 눈으로 상황을 냉정하게 분석하여 선을 그으세요.',
    SHADOW_MEANING: '지나치게 비판적이고 차가운 태도로 사람들에게 상처를 주지 마세요.'
  },
  {
    CARD_ID: 'swords_14',
    LETUL_ID: 'swords_14',
    NAME_SHORT_KO: '소드 왕',
    ALIASES: ["소드 왕","King of Swords","검 왕"],
    UPRIGHT_SUMMARY: '논리 · 원칙',
    REVERSED_SUMMARY: '권위 남용 · 완고함',
    ART_PATH: 'assets/art/swords_14.webp',
    CARD_SVG_PATH: 'assets/cards/swords_14.svg',
    PNG_PATH: 'assets/cards/swords_14.png',
    NAME: 'King of Swords',
    NAME_KO: '소드 왕',
    ARCANA: 'MINOR',
    SUIT: 'SWORDS',
    NUMBER: 14,
    ELEMENT: 'AIR',
    UPRIGHT_KEYWORDS: ['논리', '권위', '판단', '지성', '공정함'],
    REVERSED_KEYWORDS: ['독선', '조작', '냉혹함', '권력 남용', '편협함'],
    CORE_MEANING: '진실의 검을 곧추세우고 차가운 이성과 법의 잣대로 천하를 재단하는 최고 심판관.',
    SYMBOLS: '옥좌에 앉아 검을 든 왕, 보라색 망토, 천사 조각, 흔들림 없는 정면 시선',
    LOVE_MEANING: '원칙이 분명한 진중한 태도, 감정 표현은 적으나 신뢰할 수 있는 지적 파트너십.',
    CAREER_MEANING: '법률, 의료, 컨설팅 등 전문 분야의 최고 권위, 객관적이고 공정한 리더십.',
    MONEY_MEANING: '철저한 법적 검토를 거친 계약, 논리적이고 빈틈없는 자산 운용.',
    RELATIONSHIP_MEANING: '감정에 치우치지 않고 정답을 짚어주는 냉철한 멘토, 공명정대한 태도.',
    ADVICE: '사리사욕을 버리고 오직 진실과 원칙에 입각하여 명확한 판결을 내리세요.',
    SHADOW_MEANING: '피도 눈물도 없는 차가운 독선으로 아랫사람을 억압하지 마십시오.'
  },

  // ==================== MINOR ARCANA: PENTACLES (EARTH) ====================
  {
    CARD_ID: 'pentacles_01',
    LETUL_ID: 'pentacles_01',
    NAME_SHORT_KO: '펜타클 에이스',
    ALIASES: ["펜타클 에이스","Ace of Pentacles","코인 에이스","동전 에이스","펜타클/코인 에이스"],
    UPRIGHT_SUMMARY: '현실적 기회 · 기반',
    REVERSED_SUMMARY: '기회 상실 · 준비 부족',
    ART_PATH: 'assets/art/pentacles_01.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_01.svg',
    PNG_PATH: 'assets/cards/pentacles_01.png',
    NAME: 'Ace of Pentacles',
    NAME_KO: '펜타클 에이스',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 1,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['기회', '돈', '안정', '현실적인 시작', '물질적 번영'],
    REVERSED_KEYWORDS: ['기회 상실', '재정 불안', '준비 부족', '욕심', '헛돈 쓰기'],
    CORE_MEANING: '구름 속 거룩한 손이 백합과 장미 정원 위로 내미는 황금 동전, 대지의 든든한 선물.',
    SYMBOLS: '황금빛 거대한 펜타클을 든 손, 풍요로운 꽃의 아치 정원, 먼 산의 산맥',
    LOVE_MEANING: '경제적으로 안정된 든든한 만남, 구체적인 결실(결혼, 보금자리)의 시작.',
    CAREER_MEANING: '확실한 수익이 보장된 새로운 사업 기회, 연봉 인상, 정규직 전환.',
    MONEY_MEANING: '새로운 현금 흐름의 창출, 확실한 자산 획득의 기회, 횡재수.',
    RELATIONSHIP_MEANING: '서로에게 현실적인 도움과 든든한 버팀목이 되어주는 실질적인 유대.',
    ADVICE: '하늘이 건네는 황금 씨앗을 두 손으로 꼭 쥐고, 정성껏 땅에 심어 가꾸세요.',
    SHADOW_MEANING: '눈앞의 이익에만 눈이 멀어 장기적인 신뢰와 건강을 해치지 마세요.'
  },
  {
    CARD_ID: 'pentacles_02',
    LETUL_ID: 'pentacles_02',
    NAME_SHORT_KO: '펜타클 2',
    ALIASES: ["펜타클 2","Two of Pentacles","코인 2","동전 2","펜타클/코인 2"],
    UPRIGHT_SUMMARY: '균형 조절 · 유연함',
    REVERSED_SUMMARY: '과부하 · 우선순위 혼란',
    ART_PATH: 'assets/art/pentacles_02.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_02.svg',
    PNG_PATH: 'assets/cards/pentacles_02.png',
    NAME: 'Two of Pentacles',
    NAME_KO: '펜타클 2',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 2,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['균형', '적응', '멀티태스킹', '변화', '유연성'],
    REVERSED_KEYWORDS: ['과부하', '불균형', '우선순위 혼란', '자금난', '방심'],
    CORE_MEANING: '출렁이는 파도 위의 범선들 앞에서 무한대 끈에 엮인 두 황금 동전을 저글링하는 곡예사.',
    SYMBOLS: '무한대(∞) 끈으로 엮인 두 동전을 돌리는 어릿광대, 출렁이는 바다와 배들',
    LOVE_MEANING: '일과 사랑 사이의 줄타기, 유쾌하고 변화무쌍하지만 가끔은 정신없는 연애.',
    CAREER_MEANING: '두 가지 프로젝트의 동시 진행, 유연한 상황 대처 능력, 멀티태스킹.',
    MONEY_MEANING: '돌려막기 혹은 자금의 유연한 회전, 수입과 지출의 아슬아슬한 균형.',
    RELATIONSHIP_MEANING: '상황에 따라 유연하게 맞춰가는 관계, 장난기 넘치고 융통성 있는 교류.',
    ADVICE: '상황이 요동치더라도 리듬을 타세요. 유연함과 유머 감각이 균형을 지켜줍니다.',
    SHADOW_MEANING: '욕심을 부려 너무 많은 공을 띄우다 전부 떨어뜨리는 과부하를 조심하세요.'
  },
  {
    CARD_ID: 'pentacles_03',
    LETUL_ID: 'pentacles_03',
    NAME_SHORT_KO: '펜타클 3',
    ALIASES: ["펜타클 3","Three of Pentacles","코인 3","동전 3","펜타클/코인 3"],
    UPRIGHT_SUMMARY: '협업 · 숙련',
    REVERSED_SUMMARY: '협업 부족 · 완성도 부족',
    ART_PATH: 'assets/art/pentacles_03.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_03.svg',
    PNG_PATH: 'assets/cards/pentacles_03.png',
    NAME: 'Three of Pentacles',
    NAME_KO: '펜타클 3',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 3,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['협업', '기술', '성장', '인정', '장인정신'],
    REVERSED_KEYWORDS: ['협업 문제', '실력 부족', '소통 부족', '불화', '날림 공사'],
    CORE_MEANING: '성당의 석공이 설계도를 든 건축가 및 수도사와 상의하며 걸작을 조각하는 전문적 협업.',
    SYMBOLS: '높은 아치 아래 조각하는 석공, 설계도를 든 두 인물, 새겨진 세 개의 황금 펜타클',
    LOVE_MEANING: '서로의 차이를 인정하며 함께 관계를 건축해가는 성숙한 신뢰.',
    CAREER_MEANING: '전문가들과의 팀워크, 실력을 공식적으로 인정받음, 높은 퀄리티의 결과물.',
    MONEY_MEANING: '기술과 전문성으로 벌어들이는 정당한 대가, 탄탄한 프로젝트 계약.',
    RELATIONSHIP_MEANING: '각자의 역할을 존중하며 시너지를 내는 훌륭한 파트너십.',
    ADVICE: '자신의 전문성을 벼리고, 동료들의 조언을 경청하며 함께 완성도를 높이세요.',
    SHADOW_MEANING: '실력도 없이 자존심만 내세우거나 팀워크를 깨뜨리는 행동을 삼가세요.'
  },
  {
    CARD_ID: 'pentacles_04',
    LETUL_ID: 'pentacles_04',
    NAME_SHORT_KO: '펜타클 4',
    ALIASES: ["펜타클 4","Four of Pentacles","코인 4","동전 4","펜타클/코인 4"],
    UPRIGHT_SUMMARY: '안정 추구 · 소유',
    REVERSED_SUMMARY: '집착 완화 · 불안',
    ART_PATH: 'assets/art/pentacles_04.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_04.svg',
    PNG_PATH: 'assets/cards/pentacles_04.png',
    NAME: 'Four of Pentacles',
    NAME_KO: '펜타클 4',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 4,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['안정', '소유', '절약', '보존', '통제'],
    REVERSED_KEYWORDS: ['집착', '인색함', '내려놓음', '손실의 공포', '과소비'],
    CORE_MEANING: '머리 위에 하나, 양발 아래 둘, 가슴에 하나를 품고 굳건히 앉아 지키는 소유의 성채.',
    SYMBOLS: '네 개의 동전을 온몸으로 움켜쥔 인물, 등 뒤의 분주한 도시 성채, 굳은 표정',
    LOVE_MEANING: '상대를 소유하려는 강한 집착, 감정 표현을 아끼는 인색함, 구속.',
    CAREER_MEANING: '현재의 지위나 자리를 결사 보위함, 변화를 거부하는 보수적인 태도.',
    MONEY_MEANING: '철저한 절약과 자산 축적, 손실을 극도로 두려워하는 현금 보유 성향.',
    RELATIONSHIP_MEANING: '손해 보지 않으려는 계산적인 태도, 마음을 열지 않고 움켜쥐는 경계.',
    ADVICE: '기반을 지키는 것은 좋으나 너무 꽉 쥐면 피가 통하지 않습니다. 조금은 숨통을 트세요.',
    SHADOW_MEANING: '돈과 지위에 영혼이 매여 주변 사람들을 모두 잃어버리는 수전노가 되지 마세요.'
  },
  {
    CARD_ID: 'pentacles_05',
    LETUL_ID: 'pentacles_05',
    NAME_SHORT_KO: '펜타클 5',
    ALIASES: ["펜타클 5","Five of Pentacles","코인 5","동전 5","펜타클/코인 5"],
    UPRIGHT_SUMMARY: '결핍 · 어려움',
    REVERSED_SUMMARY: '회복 · 지원 발견',
    ART_PATH: 'assets/art/pentacles_05.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_05.svg',
    PNG_PATH: 'assets/cards/pentacles_05.png',
    NAME: 'Five of Pentacles',
    NAME_KO: '펜타클 5',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 5,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['어려움', '가난', '소외', '불안', '시련'],
    REVERSED_KEYWORDS: ['회복', '도움', '새로운 기회', '위기 탈출', '희망의 서광'],
    CORE_MEANING: '눈보라 치는 밤에 목발을 짚고 지나가지만, 머리 위에는 따스한 성당의 불빛이 빛남.',
    SYMBOLS: '눈길을 걷는 누더기 차림의 두 부상자, 따뜻한 빛을 내뿜는 스테인드글라스 창문',
    LOVE_MEANING: '경제적 궁핍 속에서 겪는 사랑의 시련, 외로움과 소외감, 마음의 헐벗음.',
    CAREER_MEANING: '실직, 자금난, 프로젝트 중단, 조직에서 소외되는 고난의 시기.',
    MONEY_MEANING: '재정적 바닥, 긴축재정, 도움이 절실한 경제적 한파.',
    RELATIONSHIP_MEANING: '함께 추위를 견디는 끈끈함, 혹은 세상으로부터 고립된 외톨이의 심정.',
    ADVICE: '고개를 드세요. 바로 옆에 온기를 나누어줄 성당 문이 활짝 열려 있습니다.',
    SHADOW_MEANING: '자존심 때문에 마땅히 청해야 할 도움의 손길마저 거절하지 마세요.'
  },
  {
    CARD_ID: 'pentacles_06',
    LETUL_ID: 'pentacles_06',
    NAME_SHORT_KO: '펜타클 6',
    ALIASES: ["펜타클 6","Six of Pentacles","코인 6","동전 6","펜타클/코인 6"],
    UPRIGHT_SUMMARY: '나눔 · 도움',
    REVERSED_SUMMARY: '불균형 · 조건부 도움',
    ART_PATH: 'assets/art/pentacles_06.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_06.svg',
    PNG_PATH: 'assets/cards/pentacles_06.png',
    NAME: 'Six of Pentacles',
    NAME_KO: '펜타클 6',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 6,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['나눔', '도움', '균형', '지원', '자비'],
    REVERSED_KEYWORDS: ['불공평', '의존', '조건부 도움', '갑질', '착취'],
    CORE_MEANING: '한 손에는 공평한 저울을 들고 다른 손으로는 가난한 이들에게 은화를 베푸는 자선.',
    SYMBOLS: '공평한 황금 저울, 무릎 꿇은 이들에게 동전을 나눠주는 상인, 붉은 옷',
    LOVE_MEANING: '주고받는 정서적 균형, 어려울 때 아낌없이 지원해 주는 너그러운 사랑.',
    CAREER_MEANING: '정당한 보수와 성과급 지급, 투자 유치 성공, 후배를 이끌어주는 멘토링.',
    MONEY_MEANING: '뜻밖의 후원금, 장학금 수혜, 여유 자금을 사회에 환원하는 아름다운 순환.',
    RELATIONSHIP_MEANING: '우월감 없는 따뜻한 나눔, 도움을 주고받으며 두터워지는 상호 신뢰.',
    ADVICE: '가진 것을 기쁘게 나누세요. 베푼 선의는 반드시 더 큰 풍요가 되어 돌아옵니다.',
    SHADOW_MEANING: '시혜적인 태도로 상대를 조종하려 하거나, 무기력한 의존에 빠지지 마세요.'
  },
  {
    CARD_ID: 'pentacles_07',
    LETUL_ID: 'pentacles_07',
    NAME_SHORT_KO: '펜타클 7',
    ALIASES: ["펜타클 7","Seven of Pentacles","코인 7","동전 7","펜타클/코인 7"],
    UPRIGHT_SUMMARY: '인내 · 중간 점검',
    REVERSED_SUMMARY: '조급함 · 성과 재검토',
    ART_PATH: 'assets/art/pentacles_07.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_07.svg',
    PNG_PATH: 'assets/cards/pentacles_07.png',
    NAME: 'Seven of Pentacles',
    NAME_KO: '펜타클 7',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 7,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['기다림', '투자', '성장', '인내', '평가'],
    REVERSED_KEYWORDS: ['조급함', '투자 실패', '성과 부족', '게으름', '중도 포기'],
    CORE_MEANING: '포도 넝쿨에 주렁주렁 열린 일곱 동전을 괭이에 턱을 괴고 묵묵히 바라보는 중간 점검.',
    SYMBOLS: '괭이를 짚고 생각에 잠긴 농부, 넝쿨에 맺힌 일곱 개의 펜타클, 푸른 언덕',
    LOVE_MEANING: '그동안 공들인 관계를 차분히 돌아보는 시기, 미래를 위한 성숙한 기다림.',
    CAREER_MEANING: '현재까지의 성과 점검, 결실을 맺기 직전의 인내, 장기적 투자의 과정.',
    MONEY_MEANING: '수익을 거두기 전까지 묵혀두어야 할 시간, 차분한 장기 투자 마인드.',
    RELATIONSHIP_MEANING: '서로를 위해 쏟은 정성을 헤아려보며 더 깊은 신뢰로 나아가는 과정.',
    ADVICE: '조급하게 열매를 따지 마세요. 결실이 무르익을 때까지 조금만 더 인내심을 가지세요.',
    SHADOW_MEANING: '노력 없이 일확천금을 바라거나, 다 된 밥에 코 빠뜨리는 조급증을 버리세요.'
  },
  {
    CARD_ID: 'pentacles_08',
    LETUL_ID: 'pentacles_08',
    NAME_SHORT_KO: '펜타클 8',
    ALIASES: ["펜타클 8","Eight of Pentacles","코인 8","동전 8","펜타클/코인 8"],
    UPRIGHT_SUMMARY: '노력 · 기술 연마',
    REVERSED_SUMMARY: '태만 · 완벽주의',
    ART_PATH: 'assets/art/pentacles_08.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_08.svg',
    PNG_PATH: 'assets/cards/pentacles_08.png',
    NAME: 'Eight of Pentacles',
    NAME_KO: '펜타클 8',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 8,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['노력', '기술', '연습', '장인정신', '몰입'],
    REVERSED_KEYWORDS: ['반복적인 실수', '지루함', '집중력 부족', '날림 작업', '단순 노동'],
    CORE_MEANING: '나무 기둥에 조각한 동전들을 걸어두고 망치와 정으로 또 하나의 동전을 벼리는 장인.',
    SYMBOLS: '망치와 정을 든 장인, 기둥에 일렬로 걸린 동전들, 멀리 보이는 마을',
    LOVE_MEANING: '서로를 위해 꾸준히 정성을 쏟는 성실한 사랑, 신뢰를 쌓아가는 매일의 노력.',
    CAREER_MEANING: '묵묵한 전문 기술 연마, 디테일에 대한 집착, 자격증 취득 및 실력의 비약적 향상.',
    MONEY_MEANING: '정직한 노동의 대가, 땀 흘려 한 푼 두 푼 차곡차곡 모아가는 확실한 부.',
    RELATIONSHIP_MEANING: '말보다 행동으로 보여주는 꾸준함, 곁에서 묵묵히 힘이 되어주는 관계.',
    ADVICE: '지름길은 없습니다. 눈앞의 일에 깊이 몰입하여 장인처럼 완벽한 내공을 쌓으세요.',
    SHADOW_MEANING: '시야를 좁힌 채 맹목적인 기계적 반복에 갇혀 큰 그림을 놓치지 마세요.'
  },
  {
    CARD_ID: 'pentacles_09',
    LETUL_ID: 'pentacles_09',
    NAME_SHORT_KO: '펜타클 9',
    ALIASES: ["펜타클 9","Nine of Pentacles","코인 9","동전 9","펜타클/코인 9"],
    UPRIGHT_SUMMARY: '자립 · 풍요',
    REVERSED_SUMMARY: '과소비 · 의존',
    ART_PATH: 'assets/art/pentacles_09.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_09.svg',
    PNG_PATH: 'assets/cards/pentacles_09.png',
    NAME: 'Nine of Pentacles',
    NAME_KO: '펜타클 9',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 9,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['독립', '성공', '풍요', '자기만족', '우아함'],
    REVERSED_KEYWORDS: ['의존', '재정 불안', '외적인 성공에 대한 집착', '사치', '외로움'],
    CORE_MEANING: '포도밭 정원에서 사냥매를 손에 얹고 홀로 여유와 풍요를 만끽하는 품격 있는 귀부인.',
    SYMBOLS: '포도밭 속 비단 드레스의 여인, 손 위의 길들여진 매, 탐스러운 아홉 개의 동전, 작은 달팽이',
    LOVE_MEANING: '스스로 온전하기에 더 성숙한 사랑, 독립적이고 품격 있는 어른의 연애.',
    CAREER_MEANING: '스스로의 힘으로 일군 눈부신 성취, 경제적 자유와 전문직으로서의 확고한 성공.',
    MONEY_MEANING: '넉넉한 자산, 고급스러운 라이프스타일, 남에게 아쉬운 소리 하지 않는 경제력.',
    RELATIONSHIP_MEANING: '품위 있고 우아한 교류, 서로의 사생활과 독립성을 완벽히 존중하는 관계.',
    ADVICE: '당신의 피땀 어린 노력이 결실을 맺었습니다. 스스로를 자랑스러워하며 풍요를 즐기세요.',
    SHADOW_MEANING: '풍요 속에 갇혀 타인을 무시하거나 영혼의 외로움을 물질로 때우려 하지 마세요.'
  },
  {
    CARD_ID: 'pentacles_10',
    LETUL_ID: 'pentacles_10',
    NAME_SHORT_KO: '펜타클 10',
    ALIASES: ["펜타클 10","Ten of Pentacles","코인 10","동전 10","펜타클/코인 10"],
    UPRIGHT_SUMMARY: '유산 · 장기 안정',
    REVERSED_SUMMARY: '기반 불안 · 가족 갈등',
    ART_PATH: 'assets/art/pentacles_10.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_10.svg',
    PNG_PATH: 'assets/cards/pentacles_10.png',
    NAME: 'Ten of Pentacles',
    NAME_KO: '펜타클 10',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 10,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['재산', '가족', '안정', '장기적인 성공', '유산'],
    REVERSED_KEYWORDS: ['재정 문제', '가족 갈등', '기반 불안', '유산 분쟁', '가문 몰락'],
    CORE_MEANING: '고풍스러운 아치문 아래 삼대가 모여 풍요를 누리고 충직한 개들이 반기는 영원한 가문의 번영.',
    SYMBOLS: '성문 아래 노인과 부부, 아이, 두 마리의 사냥개, 생명나무 형태로 배치된 열 개의 동전',
    LOVE_MEANING: '가문의 축복을 받는 혼인, 세대를 잇는 깊고 단단한 결합, 영속적인 사랑.',
    CAREER_MEANING: '탄탄한 중견·대기업의 기반, 가업 승계, 영속적인 조직의 성공.',
    MONEY_MEANING: '막대한 부동산과 가문의 유산, 장기적인 부의 축적과 상속.',
    RELATIONSHIP_MEANING: '혈연처럼 끈끈하고 든든한 공동체, 영원히 든든한 배경이 되어주는 인연.',
    ADVICE: '장기적인 안목으로 튼튼한 기반을 세우고, 다음 세대까지 이어질 풍요의 뿌리를 내리세요.',
    SHADOW_MEANING: '가문의 명분이나 돈 문제로 가족 간에 칼을 겨누는 비극을 만들지 마세요.'
  },
  {
    CARD_ID: 'pentacles_11',
    LETUL_ID: 'pentacles_11',
    NAME_SHORT_KO: '펜타클 시종',
    ALIASES: ["펜타클 시종 (소년)","펜타클 시종","Page of Pentacles","펜타클 페이지","펜타클 소년","코인 시종","동전 시종","펜타클/코인 시종","코인 페이지"],
    UPRIGHT_SUMMARY: '학습 · 실용적 목표',
    REVERSED_SUMMARY: '실행 부족 · 집중 저하',
    ART_PATH: 'assets/art/pentacles_11.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_11.svg',
    PNG_PATH: 'assets/cards/pentacles_11.png',
    NAME: 'Page of Pentacles',
    NAME_KO: '펜타클 시종 (소년)',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 11,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['공부', '새로운 기회', '현실적인 계획', '성실함', '시작'],
    REVERSED_KEYWORDS: ['게으름', '준비 부족', '집중력 부족', '금전적 낭비', '비현실적 공상'],
    CORE_MEANING: '두 손으로 조심스레 황금 동전을 받쳐 들고 진지하게 응시하는 학구열 넘치는 청년.',
    SYMBOLS: '동전을 경건하게 받쳐 든 청년, 푸른 풀밭과 숲, 갈아놓은 비옥한 밭',
    LOVE_MEANING: '느리지만 진중한 호감, 말보다는 성실한 태도로 신뢰를 쌓아가는 만남.',
    CAREER_MEANING: '자격증 시험 준비, 새로운 기술 학습, 성실함으로 인정받는 인턴 및 신입.',
    MONEY_MEANING: '알뜰한 저축의 시작, 현실적인 재테크 공부, 소액 투자의 기회.',
    RELATIONSHIP_MEANING: '믿음직하고 한결같은 태도, 묵묵히 약속을 지키는 진솔한 친구.',
    ADVICE: '기본에 충실하세요. 성실하게 씨앗을 뿌리고 배우는 자에게 대지는 반드시 보답합니다.',
    SHADOW_MEANING: '머리로만 공부하고 현실의 행동으로 옮기지 않는 게으름을 털어내세요.'
  },
  {
    CARD_ID: 'pentacles_12',
    LETUL_ID: 'pentacles_12',
    NAME_SHORT_KO: '펜타클 기사',
    ALIASES: ["펜타클 기사","Knight of Pentacles","코인 기사","동전 기사","펜타클/코인 기사"],
    UPRIGHT_SUMMARY: '성실 · 꾸준함',
    REVERSED_SUMMARY: '정체 · 경직',
    ART_PATH: 'assets/art/pentacles_12.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_12.svg',
    PNG_PATH: 'assets/cards/pentacles_12.png',
    NAME: 'Knight of Pentacles',
    NAME_KO: '펜타클 기사',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 12,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['성실함', '꾸준함', '책임감', '안정', '우직함'],
    REVERSED_KEYWORDS: ['정체', '지나친 보수성', '지루함', '게으름', '융통성 결여'],
    CORE_MEANING: '갈아엎은 비옥한 들판 위에 흑마를 멈춰 세우고 황금 동전을 묵직하게 응시하는 뚝심의 기사.',
    SYMBOLS: '육중한 흑마 위에 앉은 철갑 기사, 손에 든 황금 펜타클, 비옥한 곡식 밭',
    LOVE_MEANING: '깜짝 이벤트는 없어도 세상 누구보다 믿음직한 사랑, 흔들리지 않는 한결같음.',
    CAREER_MEANING: '마감 엄수, 한 치의 오차 없는 실행력, 우직하게 맡은 바를 끝까지 해내는 능력.',
    MONEY_MEANING: '안전제일주의 자산 운용, 꾸준히 복리로 불어나는 안정적 재정 축적.',
    RELATIONSHIP_MEANING: '입에 발린 소리는 못 해도 필요할 때 언제나 그 자리에 있어 주는 우직한 벗.',
    ADVICE: '속도보다 방향과 인내가 중요합니다. 황소걸음으로 한 걸음씩 묵직하게 전진하세요.',
    SHADOW_MEANING: '지나치게 고지식하여 변화의 타이밍을 놓치거나 주변을 답답하게 만들지 마세요.'
  },
  {
    CARD_ID: 'pentacles_13',
    LETUL_ID: 'pentacles_13',
    NAME_SHORT_KO: '펜타클 여왕',
    ALIASES: ["펜타클 여왕","Queen of Pentacles","코인 여왕","동전 여왕","펜타클/코인 여왕"],
    UPRIGHT_SUMMARY: '돌봄 · 생활의 안정',
    REVERSED_SUMMARY: '자기 돌봄 부족 · 불균형',
    ART_PATH: 'assets/art/pentacles_13.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_13.svg',
    PNG_PATH: 'assets/cards/pentacles_13.png',
    NAME: 'Queen of Pentacles',
    NAME_KO: '펜타클 여왕',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 13,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['안정', '현실감각', '돌봄', '풍요', '자애로움'],
    REVERSED_KEYWORDS: ['과도한 걱정', '물질 집착', '자기희생', '인색함', '의심'],
    CORE_MEANING: '과실나무와 들토끼가 뛰노는 정원에서 동전을 소중히 품에 안은 대지의 자애로운 모후.',
    SYMBOLS: '풍성한 과일 조각의 옥좌, 무릎 위의 커다란 황금 펜타클, 뛰노는 산토끼, 붉은 장미 넝쿨',
    LOVE_MEANING: '맛있는 밥을 지어 먹이듯 세심하고 따뜻한 보살핌, 현실적이고 포근한 사랑.',
    CAREER_MEANING: '탁월한 살림꾼, 사업의 내실을 야무지게 다지는 총괄 관리자, 든든한 지원자.',
    MONEY_MEANING: '알뜰하고 지혜로운 자산 관리, 풍요로우면서도 낭비 없는 모범적 재정.',
    RELATIONSHIP_MEANING: '언제 찾아가도 따뜻한 밥 한 끼를 내어줄 것 같은 포근하고 넉넉한 인연.',
    ADVICE: '당신의 현실적인 감각과 따스한 손길로 주변의 삶을 풍요롭게 보살피세요.',
    SHADOW_MEANING: '물질적인 손해에 대한 지나친 걱정으로 스스로를 갉아먹지 않도록 하세요.'
  },
  {
    CARD_ID: 'pentacles_14',
    LETUL_ID: 'pentacles_14',
    NAME_SHORT_KO: '펜타클 왕',
    ALIASES: ["펜타클 왕","King of Pentacles","코인 왕","동전 왕","펜타클/코인 왕"],
    UPRIGHT_SUMMARY: '성취 · 현실적 리더십',
    REVERSED_SUMMARY: '물질 집착 · 고집',
    ART_PATH: 'assets/art/pentacles_14.webp',
    CARD_SVG_PATH: 'assets/cards/pentacles_14.svg',
    PNG_PATH: 'assets/cards/pentacles_14.png',
    NAME: 'King of Pentacles',
    NAME_KO: '펜타클 왕',
    ARCANA: 'MINOR',
    SUIT: 'PENTACLES',
    NUMBER: 14,
    ELEMENT: 'EARTH',
    UPRIGHT_KEYWORDS: ['성공', '부', '안정', '사업', '책임', '마스터'],
    REVERSED_KEYWORDS: ['물질주의', '탐욕', '권력 집착', '부패', '고집'],
    CORE_MEANING: '포도 넝쿨 옷을 입고 황소 머리 옥좌에 앉아 성채를 굽어보며 부의 제국을 다스리는 거상.',
    SYMBOLS: '황소 머리가 조각된 옥좌, 포도 무늬 로브, 황금 펜타클과 홀, 뒤편의 장대한 성채',
    LOVE_MEANING: '경제적으로 완벽한 든든함, 가족과 연인을 책임지는 관대하고 확고한 가장.',
    CAREER_MEANING: '사업적 성공의 정점, 노련한 금융가, 안정적인 기업을 이끄는 위대한 수장.',
    MONEY_MEANING: '최고조의 재정적 번영, 흔들리지 않는 거대한 자산, 확실한 투자 수익.',
    RELATIONSHIP_MEANING: '실질적인 조언과 힘을 실어줄 수 있는 든든한 거목 같은 동반자.',
    ADVICE: '마스터의 관록으로 안정된 왕국을 경영하고, 당신의 풍요를 널리 베풀어 번영을 공고히 하세요.',
    SHADOW_MEANING: '모든 것을 돈으로 환산하려는 물질만능주의의 노예가 되지 않도록 경계하십시오.'
  }
];

// Helper to look up by ID
function getCardById(id) {
  if (!id) return null;
  return TAROT_DATABASE.find(c => c.CARD_ID === id || c.LETUL_ID === id) || null;
}

// Spreads Configuration matching Section 21 & 22
const SPREADS = {
  SPREAD_1: {
    id: 'SPREAD_1',
    name: '1장 리딩',
    count: 1,
    desc: '오늘의 화두와 나침반',
    positions: [
      { index: 1, name: '오늘의 화두', desc: '지금 이 순간 당신에게 건네는 단 하나의 등불이자 중심 가르침' }
    ]
  },
  SPREAD_3_TIME: {
    id: 'SPREAD_3_TIME',
    name: '3장 - 과거 / 현재 / 미래',
    count: 3,
    desc: '시간의 강물과 흐름',
    positions: [
      { index: 1, name: '과거', desc: '지나온 발자취와 현재 상황을 잉태한 근원적 뿌리' },
      { index: 2, name: '현재', desc: '지금 당면한 상황의 핵심 에너지와 마음의 현주소' },
      { index: 3, name: '미래', desc: '현재의 흐름이 이어질 때 마주하게 될 다음 풍경' }
    ]
  },
  SPREAD_3_SITUATION: {
    id: 'SPREAD_3_SITUATION',
    name: '3장 - 상황 / 장애물 / 조언',
    count: 3,
    desc: '상황의 삼위일체 분석',
    positions: [
      { index: 1, name: '상황', desc: '당신이 서 있는 무대와 질문의 본질' },
      { index: 2, name: '장애물', desc: '흐름을 가로막거나 마주해야 할 내외적 시험' },
      { index: 3, name: '조언', desc: '달빛 서재가 건네는 관점의 전환과 해법' }
    ]
  },
  SPREAD_3_RELATION: {
    id: 'SPREAD_3_RELATION',
    name: '3장 - 나 / 상대 / 관계',
    count: 3,
    desc: '인연과 상호 작용',
    positions: [
      { index: 1, name: '나', desc: '이 관계 속에서 당신이 품은 마음과 태도' },
      { index: 2, name: '상대', desc: '상대방이 서 있는 상태와 뿜어내는 에너지' },
      { index: 3, name: '관계', desc: '두 사람 사이에 형성된 에너지의 공명과 미래' }
    ]
  },
  SPREAD_5_DEEP: {
    id: 'SPREAD_5_DEEP',
    name: '5장 - 깊은 이야기',
    count: 5,
    desc: '심층 5단계 종합 서사',
    positions: [
      { index: 1, name: '현재 상황', desc: '지금 이 순간 당신을 둘러싼 실질적 무대' },
      { index: 2, name: '과거의 원인', desc: '이 상황을 빚어낸 보이지 않는 뿌리와 기억' },
      { index: 3, name: '숨겨진 영향', desc: '의식하지 못했던 무의식의 작용과 외적 변수' },
      { index: 4, name: '앞으로의 흐름', desc: '에너지가 나아가고 있는 자연스러운 방향성' },
      { index: 5, name: '조언', desc: '지혜롭게 흐름을 타기 위해 품어야 할 태도' }
    ]
  },
  SPREAD_5_CAREER: {
    id: 'SPREAD_5_CAREER',
    name: '5장 - 커리어',
    count: 5,
    desc: '직업·진로·성취 나침반',
    positions: [
      { index: 1, name: '현재 직업 상황', desc: '당신의 업(業)과 현재 서 있는 발판' },
      { index: 2, name: '강점', desc: '돌파구가 되어줄 고유한 무기와 재능' },
      { index: 3, name: '장애물', desc: '성장을 가로막는 병목과 주의점' },
      { index: 4, name: '기회', desc: '운의 흐름 속에서 포착해야 할 문' },
      { index: 5, name: '조언', desc: '성취를 구체화하기 위한 실천적 제언' }
    ]
  },
  SPREAD_CUSTOM: {
    id: 'SPREAD_CUSTOM',
    name: '직접 배치',
    count: 3, // default 3, user selectable 1-10
    desc: '1~10장 자유 선택 배치',
    isCustom: true,
    positions: [
      { index: 1, name: '첫 번째 카드', desc: '자유 배열 첫 번째 카드' },
      { index: 2, name: '두 번째 카드', desc: '자유 배열 두 번째 카드' },
      { index: 3, name: '세 번째 카드', desc: '자유 배열 세 번째 카드' }
    ]
  }
};


// ==================== SOURCE: js/card-renderer.js ====================
/**
 * MOONLIT TAROT LIBRARY - Official Tarot Card Artwork & Card Back Renderer
 * - 공식 카드 뒷면 상수: OFFICIAL_CARD_BACK_SRC = 'assets/card-back.webp' (폴백: 'assets/card-back.png')
 * - 공식 비율: 400 x 600 (2 : 3)
 * - 앞면과 뒷면의 크기·모서리·비율을 2:3으로 완벽히 일치시키고,
 *   원본 테두리와 CSS 테두리가 중복되어 이중 테두리가 생기지 않도록 정밀 설계
 * - '뒷면->앞면 공개 회전(바깥 flip 요소)'과 '역방향 180도 회전(앞면 내부 .letul-card-art 요소)'을 완전히 분리
 */

const OFFICIAL_CARD_BACK_SRC = 'assets/card-back.webp';
const OFFICIAL_CARD_BACK_FALLBACK_SRC = 'assets/card-back.png';
const OFFICIAL_CARD_ASPECT_RATIO = '2 / 3';

function renderCardSVG(card, isReversed = false, options = {}) {
  const { width = '100%', height = '100%', showBack = false, usePng = false } = options;

  if (showBack) {
    return renderCardBackSVG(width, height);
  }

  const wStyle = typeof width === 'number' ? `${width}px` : width;
  const hStyle = typeof height === 'number' ? `${height}px` : height;

  if (usePng && card.PNG_PATH) {
    return `
      <div class="letul-card-face ${isReversed ? 'is-reversed' : ''}" style="width: ${wStyle}; height: ${hStyle};">
        <img src="${card.PNG_PATH}" alt="${escapeXML(card.NAME_KO)}" class="letul-card-png" decoding="async" />
      </div>
    `;
  }

  const artSrc = card.ART_PATH || `assets/art/${card.LETUL_ID || card.CARD_ID}.webp`;
  const koName = card.NAME_SHORT_KO || card.NAME_KO;
  const enName = card.NAME;
  const summary = isReversed
    ? (card.REVERSED_SUMMARY || (card.REVERSED_KEYWORDS || []).slice(0, 3).join(' · '))
    : (card.UPRIGHT_SUMMARY || (card.UPRIGHT_KEYWORDS || []).slice(0, 3).join(' · '));

  return `
  <div class="letul-card-face ${isReversed ? 'is-reversed' : ''}" style="width: ${wStyle}; height: ${hStyle};" data-card-id="${card.CARD_ID}" data-letul-id="${card.LETUL_ID || ''}">
    <div class="letul-card-art-wrap">
      <img src="${artSrc}" alt="${escapeXML(koName)} 카드 일러스트" class="letul-card-art ${isReversed ? 'art-reversed' : ''}" loading="eager" />
    </div>
    <div class="letul-card-divider" aria-hidden="true">
      <span class="letul-div-line"></span>
      <span class="letul-div-diamond">◇</span>
      <span class="letul-div-line"></span>
    </div>
    <div class="letul-card-caption">
      <strong class="letul-card-ko">${escapeXML(koName)}</strong>
      <small class="letul-card-en">${escapeXML(enName)}</small>
      <span class="letul-card-meaning ${isReversed ? 'meaning-reversed' : 'meaning-upright'}">${escapeXML(summary)}</span>
    </div>
  </div>
  `;
}

/**
 * 최신 공식 카드 뒷면 렌더러 (400x600, 2:3 비율)
 * 기존 아이보리색 임시 SVG 뒷면을 완전히 제거하고 공식 뒷면 이미지(assets/card-back.webp / .png)만 단일 상수로 렌더링합니다.
 */
function renderCardBackSVG(width = '100%', height = '100%') {
  const wStyle = typeof width === 'number' ? `${width}px` : width;
  const hStyle = typeof height === 'number' ? `${height}px` : height;

  return `
  <div class="official-card-back" style="width: ${wStyle}; height: ${hStyle};">
    <img
      src="${OFFICIAL_CARD_BACK_SRC}"
      onerror="this.onerror=null;this.src='${OFFICIAL_CARD_BACK_FALLBACK_SRC}';"
      alt="타로 카드 공식 뒷면"
      class="official-card-back-img"
      decoding="async"
    />
  </div>
  `;
}

function escapeXML(str) {
  if (!str) return '';
  return String(str).replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}


// ==================== SOURCE: js/ambient-audio.js ====================
/**
 * MOONLIT TAROT LIBRARY - Web Audio API SoundEngine
 * 달빛 타로 서재(MOONLIT TAROT) 전용 공간 리버브·배음 BGM·맞춤 폴리 효과음 엔진
 * 외부 오디오 파일 의존성 없이 로컬 index.html 단독 실행에서도 완벽히 동작
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.convolver = null;
    this.wetGain = null;
    this.dryGain = null;
    this.masterFilter = null;

    this.isPlaying = false;
    this.wasPlayingBeforeBackground = false;
    this.bgmGain = null;
    this.bgmPadNodes = [];
    this.bgmTimer = null;
    this.loadingTimer = null;

    // Load saved preference from localStorage (only auto-play after first user interaction or explicit toggle)
    this.savedPreference = false;
    try {
      this.savedPreference = localStorage.getItem('moonlit_bgm_enabled') === 'true';
    } catch (e) {
      this.savedPreference = false;
    }

    this._bindGlobalUnlock();
    this._bindVisibilityLifecycle();
  }

  _bindGlobalUnlock() {
    if (typeof window === 'undefined') return;
    const unlock = () => {
      if (this.ctx && this.ctx.state === 'suspended' && !document.hidden) {
        this.ctx.resume().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  /**
   * 백그라운드로 이동하면 배경음악과 효과음을 적절히 일시 중지하고, 복귀할 때 중복 재생 없이 깔끔하게 복원
   */
  _bindVisibilityLifecycle() {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      if (document.hidden) {
        this.pauseForBackground();
      } else {
        this.resumeFromBackground();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', () => this.pauseForBackground());
      window.addEventListener('pageshow', () => this.resumeFromBackground());
    }
  }

  pauseForBackground() {
    this.wasPlayingBeforeBackground = this.isPlaying;
    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  resumeFromBackground() {
    if (document.hidden) return;
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.wasPlayingBeforeBackground && this.isPlaying) {
      // Ensure no duplicate timer is scheduled
      if (this.bgmTimer) {
        clearTimeout(this.bgmTimer);
        this.bgmTimer = null;
      }
      this.scheduleNextNote();
    }
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Master Dynamics Compressor
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-20, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(24, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.01, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

      // Master Output Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.65, this.ctx.currentTime);

      // Soft Low-pass Filter (2800Hz) to remove harsh high frequencies
      this.masterFilter = this.ctx.createBiquadFilter();
      this.masterFilter.type = 'lowpass';
      this.masterFilter.frequency.setValueAtTime(2950, this.ctx.currentTime);
      this.masterFilter.Q.setValueAtTime(0.5, this.ctx.currentTime);

      // Artificial 2.4s Impulse Response ConvolverNode (Spatial Library Reverb)
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this._createImpulseResponse(2.4, 2.6);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.setValueAtTime(0.75, this.ctx.currentTime);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.setValueAtTime(0.45, this.ctx.currentTime);

      // Routing: masterFilter -> dryGain & convolver(->wetGain) -> compressor -> masterGain -> destination
      this.masterFilter.connect(this.dryGain);
      this.masterFilter.connect(this.convolver);
      this.convolver.connect(this.wetGain);

      this.dryGain.connect(this.compressor);
      this.wetGain.connect(this.compressor);
      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  /**
   * 2.4초 길이의 노이즈 감쇠 기반 인공 Impulse Response 생성
   */
  _createImpulseResponse(duration = 2.4, decay = 2.6) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = this.ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        // Smooth early pre-delay ramp + exponential tail decay
        const env = Math.min(1, i / (sampleRate * 0.015)) * Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // One-pole lowpass damping inside reverb tail for warm wooden library acoustics
        prev = prev * 0.72 + white * 0.28;
        channelData[i] = prev * env * 0.55;
      }
    }
    return impulse;
  }

  /**
   * '달빛 선율 켜기' BGM 토글 (1.5초 페이드 인/아웃 및 localStorage 저장)
   */
  toggle() {
    this.init();
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  start() {
    this.init();
    if (!this.ctx) return;
    this.isPlaying = true;
    try {
      localStorage.setItem('moonlit_bgm_enabled', 'true');
    } catch (e) {}

    const now = this.ctx.currentTime;

    // Clean up existing pad if fading out
    this._cleanupPadNodes();

    // BGM Master Sub-Gain for 1.5s Fade In/Out
    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.setValueAtTime(0.0001, now);
    this.bgmGain.gain.linearRampToValueAtTime(0.45, now + 1.5);
    this.bgmGain.connect(this.masterFilter);

    // Warm D minor 9 breathing pad (D2, A2, F3, C4, E4) with detuned sine + triangle and slow LFO filter
    this._startWarmPad(now);

    // Schedule pentatonic celesta / music-box bells (D4, F4, G4, A4, C5, D5)
    this.scheduleNextNote();
  }

  stop() {
    this.isPlaying = false;
    try {
      localStorage.setItem('moonlit_bgm_enabled', 'false');
    } catch (e) {}

    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }

    if (this.ctx && this.bgmGain) {
      const now = this.ctx.currentTime;
      const gainToFade = this.bgmGain;
      const nodesToStop = [...this.bgmPadNodes];
      this.bgmPadNodes = [];
      this.bgmGain = null;

      try {
        gainToFade.gain.cancelScheduledValues(now);
        gainToFade.gain.setValueAtTime(Math.max(0.0001, gainToFade.gain.value), now);
        gainToFade.gain.linearRampToValueAtTime(0.0001, now + 1.5);
      } catch (e) {}

      setTimeout(() => {
        nodesToStop.forEach(n => {
          try { n.stop(); } catch (e) {}
          try { n.disconnect(); } catch (e) {}
        });
        try { gainToFade.disconnect(); } catch (e) {}
      }, 1600);
    }
  }

  _cleanupPadNodes() {
    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.bgmPadNodes.forEach(n => {
      try { n.stop(); } catch (e) {}
      try { n.disconnect(); } catch (e) {}
    });
    this.bgmPadNodes = [];
    if (this.bgmGain) {
      try { this.bgmGain.disconnect(); } catch (e) {}
      this.bgmGain = null;
    }
  }

  _startWarmPad(now) {
    if (!this.ctx || !this.bgmGain) return;

    // D minor 9 chord frequencies: D2(73.42), A2(110.00), D3(146.83), F3(174.61), A3(220.00), C4(261.63), E4(329.63)
    const padVoices = [
      { freq: 73.42, type: 'sine', detune: -4, amp: 0.14 },
      { freq: 110.00, type: 'triangle', detune: 5, amp: 0.08 },
      { freq: 146.83, type: 'sine', detune: -6, amp: 0.11 },
      { freq: 174.61, type: 'triangle', detune: 4, amp: 0.06 },
      { freq: 220.00, type: 'sine', detune: -3, amp: 0.05 },
      { freq: 261.63, type: 'sine', detune: 6, amp: 0.04 },
      { freq: 329.63, type: 'sine', detune: -5, amp: 0.03 }
    ];

    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(520, now);
    padFilter.Q.setValueAtTime(0.7, now);

    // Slow breathing LFO (0.09 Hz -> ~11s breath cycle) modulating pad filter
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.09, now);
    lfoGain.gain.setValueAtTime(240, now);
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start(now);
    this.bgmPadNodes.push(lfo);

    padFilter.connect(this.bgmGain);

    padVoices.forEach(v => {
      const osc = this.ctx.createOscillator();
      const vGain = this.ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, now);
      osc.detune.setValueAtTime(v.detune, now);
      vGain.gain.setValueAtTime(v.amp, now);
      osc.connect(vGain);
      vGain.connect(padFilter);
      osc.start(now);
      this.bgmPadNodes.push(osc);
    });
  }

  /**
   * 펜타토닉 음계(D4, F4, G4, A4, C5, D5)의 맑은 오르골·첼레스타 벨 배음 (2.5~5초 간격)
   */
  scheduleNextNote() {
    if (!this.isPlaying || !this.ctx || !this.bgmGain) return;

    // D minor pentatonic: D4(293.66), F4(349.23), G4(392.00), A4(440.00), C5(523.25), D5(587.33)
    const pentatonic = [293.66, 349.23, 392.00, 440.00, 523.25, 587.33];
    const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];

    this.playCelestaBell(freq, this.bgmGain, 0.22);

    // Occasionally play a gentle companion fifth or octave after 350ms
    if (Math.random() < 0.35) {
      const companion = pentatonic[Math.floor(Math.random() * pentatonic.length)];
      setTimeout(() => {
        if (this.isPlaying && this.bgmGain) {
          this.playCelestaBell(companion, this.bgmGain, 0.14);
        }
      }, 360);
    }

    const delay = 2500 + Math.random() * 2500;
    this.bgmTimer = setTimeout(() => {
      this.scheduleNextNote();
    }, delay);
  }

  /**
   * 맑은 오르골·첼레스타 벨 배음 합성
   */
  playCelestaBell(freq, targetNode = null, peakGain = 0.18) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const out = targetNode || this.masterFilter;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, now);
    filter.connect(out);

    // Fundamental sine + soft triangle body + 3rd harmonic celesta chime
    const partials = [
      { ratio: 1, type: 'sine', amp: peakGain, decay: 3.2 },
      { ratio: 2, type: 'triangle', amp: peakGain * 0.35, decay: 1.8 },
      { ratio: 3.01, type: 'sine', amp: peakGain * 0.15, decay: 0.9 }
    ];

    partials.forEach(p => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.ratio, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(p.amp, now + 0.012); // 12ms click-free attack
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
  }

  /**
   * 1) 일반 버튼·탭·추천 질문 칩 클릭: 짧고 정갈한 유리/나무 물방울 톤의 소프트 틱 사운드
   */
  playSoftTick() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, now);
    filter.connect(this.masterFilter);

    // Wooden / glass water-drop harmonic pair
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(680, now);
    osc1.frequency.exponentialRampToValueAtTime(840, now + 0.065);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(1360, now);
    osc2.frequency.exponentialRampToValueAtTime(1020, now + 0.055);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.009); // 9ms soft attack
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(filter);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.16);
    osc2.stop(now + 0.16);
  }

  /**
   * 2) 스프레드 선택 및 모달 열기/닫기: 부드러운 바람결 스윕(Band-pass 필터링된 노이즈 스윕)과 잔잔한 5도 화음 벨
   */
  playSpreadAndModalSwish() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // 1. Soft Breeze Noise Sweep (Band-pass filtered white noise)
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.48);
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.Q.setValueAtTime(2.4, now);
    bandpass.frequency.setValueAtTime(420, now);
    bandpass.frequency.exponentialRampToValueAtTime(1450, now + 0.24);
    bandpass.frequency.exponentialRampToValueAtTime(580, now + 0.45);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.linearRampToValueAtTime(0.075, now + 0.08);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(this.masterFilter);
    noise.start(now);
    noise.stop(now + 0.48);

    // 2. Gentle Perfect 5th Chord Bell (D4 293.66Hz + A4 440.00Hz)
    const chord = [293.66, 440.00];
    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const startT = now + idx * 0.045;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startT);

      g.gain.setValueAtTime(0.0001, startT);
      g.gain.linearRampToValueAtTime(0.09, startT + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, startT + 1.45);

      osc.connect(g);
      g.connect(this.masterFilter);
      osc.start(startT);
      osc.stop(startT + 1.5);
    });
  }

  /**
   * 3) 카드 선택·배치 및 정/역방향 전환:
   * 실제 두꺼운 타로 카드를 서재 테이블에 쓸어 넘기는 듯한 종이 마찰 폴리음
   * (900~1800Hz 대역 필터 엔벨로프를 거친 짧은 노이즈 버스트 + 미세한 저역 바디감)
   */
  playCardFlipSound() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // A. Paper friction foley noise burst (900~1800Hz bandpass sweep)
    const dur = 0.19;
    const bufLen = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const out = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      // Textured paper grain envelope
      const t = i / bufLen;
      const grain = Math.sin(t * Math.PI) * (0.75 + 0.25 * Math.sin(i * 0.08));
      out[i] = (Math.random() * 2 - 1) * grain;
    }

    const noiseSrc = this.ctx.createBufferSource();
    noiseSrc.buffer = buf;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(1.8, now);
    bp.frequency.setValueAtTime(920, now);
    bp.frequency.exponentialRampToValueAtTime(1760, now + 0.09);
    bp.frequency.exponentialRampToValueAtTime(1050, now + dur);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2700, now);

    const foleyGain = this.ctx.createGain();
    foleyGain.gain.setValueAtTime(0.0001, now);
    foleyGain.gain.linearRampToValueAtTime(0.18, now + 0.012);
    foleyGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    noiseSrc.connect(bp);
    bp.connect(lp);
    lp.connect(foleyGain);
    foleyGain.connect(this.masterFilter);

    noiseSrc.start(now);
    noiseSrc.stop(now + dur + 0.01);

    // B. Subtle low-frequency wooden table body thud (145Hz -> 68Hz)
    const bodyOsc = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(145, now + 0.015);
    bodyOsc.frequency.exponentialRampToValueAtTime(68, now + 0.11);

    bodyGain.gain.setValueAtTime(0.0001, now + 0.015);
    bodyGain.gain.linearRampToValueAtTime(0.11, now + 0.025);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(this.masterFilter);
    bodyOsc.start(now + 0.015);
    bodyOsc.stop(now + 0.13);
  }

  /**
   * 4) 리딩 로딩 구간('질문의 핵심을 파악하고...'):
   * 싱잉볼(Singing Bowl)처럼 깊고 은은하게 공명하며 일렁이는 배음 사운드
   */
  playSingingBowl(freq = 293.66) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, now);
    filter.connect(this.masterFilter);

    // Tibetan Singing Bowl partials with gentle beating shimmer (fundamental, detuned twin, 2.76x, 5.4x)
    const partials = [
      { ratio: 1.0, detune: -3, amp: 0.15, attack: 0.045, decay: 4.2 },
      { ratio: 1.0, detune: 4, amp: 0.12, attack: 0.06, decay: 4.0 },
      { ratio: 2.756, detune: -2, amp: 0.055, attack: 0.03, decay: 3.1 },
      { ratio: 5.404, detune: 3, amp: 0.018, attack: 0.02, decay: 1.9 }
    ];

    partials.forEach(p => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * p.ratio, now);
      osc.detune.setValueAtTime(p.detune, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(p.amp, now + p.attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
  }

  /**
   * 5) 리딩 리포트 공개 순간:
   * 하프 글리산도처럼 부드럽게 피어나는 5음 아르페지오(D4 - F4 - A4 - C5 - E5, 음 간격 90ms)와 따뜻한 잔향
   */
  playReportRevealArpeggio() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // D4(293.66), F4(349.23), A4(440.00), C5(523.25), E5(659.25) - 90ms spacing
    const notes = [293.66, 349.23, 440.00, 523.25, 659.25];

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3100, now);
    filter.connect(this.masterFilter);

    notes.forEach((freq, idx) => {
      const startT = now + idx * 0.09; // 90ms interval
      const decay = 3.2 + idx * 0.25;

      // Warm Harp / Celesta dual oscillator per note
      const oscMain = this.ctx.createOscillator();
      const oscHarm = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      oscMain.type = 'triangle';
      oscMain.frequency.setValueAtTime(freq, startT);

      oscHarm.type = 'sine';
      oscHarm.frequency.setValueAtTime(freq * 2, startT);

      const harmGain = this.ctx.createGain();
      harmGain.gain.setValueAtTime(0.28, startT);

      gain.gain.setValueAtTime(0.0001, startT);
      gain.gain.linearRampToValueAtTime(0.13, startT + 0.012); // 12ms smooth attack
      gain.gain.exponentialRampToValueAtTime(0.0001, startT + decay);

      oscMain.connect(gain);
      oscHarm.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(filter);

      oscMain.start(startT);
      oscHarm.start(startT);
      oscMain.stop(startT + decay + 0.05);
      oscHarm.stop(startT + decay + 0.05);
    });
  }
}

const ambientSound = new SoundEngine();
if (typeof window !== 'undefined') {
  window.SoundEngine = SoundEngine;
  window.__soundEngine = ambientSound;
}


// ==================== SOURCE: js/engine.js ====================
/**
 * MOONLIT TAROT LIBRARY - Local Tarot Interpretation Engine
 * 
 * "질문을 읽고 실물 카드 배열을 이야기로 해석하는 로컬 리딩 시스템"
 * (유료 AI API나 외부 네트워크 연결 없이 100% 로컬에서 동작)
 * 
 * CORE ARCHITECTURE:
 * USER QUESTION -> SPREAD POSITION -> CARD -> UPRIGHT/REVERSED -> CARD SYMBOLISM -> CARD RELATIONSHIP -> OVERALL STORY -> ANSWER TO USER
 * 
 * 8-PART REPORT STRUCTURE:
 * 1. 🔮 THE ANSWER · 질문에 대한 직접적인 답 (2~4문장, 첫 문장에서 즉시 결론 제시)
 * 2. WHY? · 왜 그렇게 보이는가 (카드 흐름을 근거로 한 종합 이유, 2~4문장)
 * 3. CARD READING · 각 카드가 이 질문에 대해 말하는 것 (위치, 질문 연계, 실제 상황 발현)
 * 4. CARD CONNECTION · 카드들이 함께 말하는 것 (원인→결과, 대립, 보완, 서사적 연결)
 * 5. HIDDEN PATTERN · 카드 배열 속 숨겨진 흐름 (원소, 아르카나 비중, 방향 균형)
 * 6. REALISTIC ADVICE · 현실적인 조언 ([오늘 할 일], [이번 주 실천], [마음가짐])
 * 7. YOUR STORY · 당신의 상황을 바탕으로 엮은 이야기 (공감과 삶의 서사)
 * 8. FINAL MESSAGE · 내담자를 위한 마지막 한마디 (단 1~2문장의 핵심 메시지)
 */

const KOREAN_ORDINALS = [
  '첫 번째', '두 번째', '세 번째', '네 번째', '다섯 번째',
  '여섯 번째', '일곱 번째', '여덟 번째', '아홉 번째', '열 번째'
];

function getOrdinalCardName(idx) {
  return `${KOREAN_ORDINALS[idx] || `${idx + 1}번째`} 카드`;
}

class TarotInterpretationEngine {
  constructor() {
    this.questionCategories = {
      // 1. 상대방의 감정 / 속마음 / 호감
      LOVE_FEELING: [
        '좋아할까', '속마음', '어떻게 생각', '호감', '마음이 있을까', '날 좋아해', '관심', '진심', '짝사랑', '감정'
      ],
      // 2. 재회 / 과거 인연
      RECONNECTION: [
        '재회', '다시 만날', '돌아올까', '헤어진', '전남친', '전여친', '연락 올까', '다시 연락', '미련', '후회할까'
      ],
      // 3. 관계의 미래 / 썸 / 연애 발전 / 결혼
      RELATIONSHIP: [
        '우리 관계', '앞으로', '잘 될까', '연애운', '결혼', '썸', '인연', '갈등', '화해', '권태기', '싸움', '연인'
      ],
      // 4. 이직 / 퇴사 / 새로운 진로
      CAREER_MOVE: [
        '이직', '퇴사', '옮길까', '새 직장', '이직운', '회사를 그만', '부서 이동', '이직하는 게'
      ],
      // 5. 취업 / 시험 / 합격 / 승진 / 사업
      CAREER_ACHIEVE: [
        '취업', '합격', '면접', '승진', '시험', '공부', '프로젝트', '사업', '창업', '계약', '자격증', '취직'
      ],
      // 6. 돈 / 투자 / 재정 / 매매
      MONEY: [
        '돈', '금전', '재물', '투자', '주식', '부동산', '매매', '수익', '자산', '빚', '로또', '당첨', '재정'
      ],
      // 7. 선택 / 양자택일 / 진로 갈림길
      DECISION: [
        '선택', '결정', '어느 쪽', '고민', '어떻게 해야', 'A vs B', '포기', '도전', '할까 말까', '갈림길'
      ],
      // 8. 인생의 방향 / 내면 / 일반
      LIFE_PATH: [
        '인생', '방향', '미래', '삶', '운명', '길', '마음가짐', '내면', '치유', '불안', '상황'
      ]
    };
  }

  /**
   * Main Pipeline to generate the comprehensive Tarot Reading locally
   */
  generateReading({ question, additionalContext = '', spread, cards, orientations, cardQuestions = [], isFreePlacement = false }) {
    const cleanQuestion = (question || '').trim() || '지금 나의 상황에서 가장 중요한 흐름과 마주해야 할 방향은 무엇인가요?';
    const cleanAdditional = (additionalContext || '').trim();
    const intent = this.analyzeQuestionIntent(cleanQuestion + (cleanAdditional ? ' ' + cleanAdditional : ''));

    const effectiveFree = Boolean(isFreePlacement || !spread || spread.isFree || spread.id === 'SPREAD_FREE' || spread.id === 'SPREAD_CUSTOM');
    const resolvedSpread = spread || {
      id: 'SPREAD_FREE',
      name: '자유 배열',
      count: cards.length,
      isFree: true,
      desc: '특정 배열법을 지정하지 않고 실제 등록한 순서대로 해석하는 자유 배열',
      positions: cards.map((_, i) => ({
        index: i + 1,
        name: getOrdinalCardName(i),
        desc: `자유 배열 ${getOrdinalCardName(i)}`
      }))
    };

    // Build rich context for each card in the spread
    const cardContexts = cards.map((card, idx) => {
      const isReversed = orientations[idx] === 'REVERSED' || orientations[idx] === true;
      const assignedQ = (cardQuestions[idx] || '').trim();
      const rawPos = (!effectiveFree && resolvedSpread.positions && resolvedSpread.positions[idx])
        ? resolvedSpread.positions[idx]
        : null;

      const positionDef = rawPos || {
        index: idx + 1,
        name: getOrdinalCardName(idx),
        desc: `${getOrdinalCardName(idx)}의 자리`
      };

      const posType = this.classifyPositionType(positionDef.name, idx, cards.length, effectiveFree);

      return {
        card,
        isReversed,
        position: positionDef,
        posType,
        assignedQuestion: assignedQ,
        isFreePlacement: effectiveFree,
        element: card.ELEMENT || null,
        suit: card.SUIT || 'MAJOR',
        number: card.NUMBER,
        keywords: isReversed ? card.REVERSED_KEYWORDS : card.UPRIGHT_KEYWORDS,
        summaryMeaning: isReversed
          ? (card.REVERSED_SUMMARY || (card.REVERSED_KEYWORDS || []).slice(0, 3).join(' · '))
          : (card.UPRIGHT_SUMMARY || (card.UPRIGHT_KEYWORDS || []).slice(0, 3).join(' · '))
      };
    });

    // 1. Evaluate Overall Tone and Flow
    const toneEvaluation = this.evaluateReadingTone(cardContexts, intent);

    // 2. Structural Dynamics (Strictly calculated by code)
    const elementAnalysis = this.analyzeElements(cardContexts);
    const numberAnalysis = this.analyzeNumerology(cardContexts);
    const suitArcanaAnalysis = this.analyzeSuitsAndArcana(cardContexts);
    const reversalAnalysis = this.analyzeReversals(cardContexts);

    // 3. Section 1: THE ANSWER (Direct 2~4 sentences answering the user first)
    const theAnswer = this.buildTheAnswer({
      question: cleanQuestion,
      intent,
      tone: toneEvaluation,
      cardContexts
    });

    // 4. Section 2: WHY? (2~4 sentences explaining reasons based on all cards)
    const whyReason = this.buildWhyReason({
      question: cleanQuestion,
      intent,
      tone: toneEvaluation,
      cardContexts
    });

    // 5. Section 3: CARD READING (Each card: role, question link, real-life manifestation)
    const cardMessages = cardContexts.map((ctx, idx) =>
      this.buildCardReadingMessage(ctx, intent, cleanQuestion, cardContexts, idx)
    );

    // 6. Section 4: CARD CONNECTION (Card dynamics: Cause->Effect, Contrast, Timeline flow)
    const cardConnection = this.buildCardConnectionText({
      cardContexts,
      intent,
      tone: toneEvaluation
    });

    // 7. Section 5: HIDDEN PATTERN (Elements, Arcana proportion, Numbers, Reversals)
    const hiddenPattern = this.buildHiddenPatternReport({
      elementAnalysis,
      numberAnalysis,
      suitArcanaAnalysis,
      reversalAnalysis,
      cardContexts,
      intent
    });

    // 8. Section 6: REALISTIC ADVICE (Actionable: Today, This Week, Mindset)
    const whatToDo = this.buildWhatToDo({
      intent,
      cardContexts,
      tone: toneEvaluation
    });

    // 9. Section 7: YOUR STORY (Empathetic life narrative linking all cards)
    const yourStory = this.buildYourStory({
      question: cleanQuestion,
      intent,
      spread: resolvedSpread,
      cardContexts,
      tone: toneEvaluation,
      elementAnalysis
    });

    // 10. Section 8: FINAL MESSAGE (One memorable key sentence)
    const finalMessage = this.buildFinalMessage({
      intent,
      cardContexts,
      tone: toneEvaluation
    });

    return {
      timestamp: new Date().toISOString(),
      question: cleanQuestion,
      additionalContext: cleanAdditional,
      isFreePlacement: effectiveFree,
      intent,
      spread: resolvedSpread,
      cardContexts,
      stats: {
        elements: elementAnalysis,
        arcana: suitArcanaAnalysis,
        reversals: reversalAnalysis,
        numerology: numberAnalysis
      },
      toneEvaluation,
      theAnswer,
      whyReason,
      cardMessages,
      cardConnection,
      hiddenPattern,
      whatToDo,
      yourStory,
      finalMessage,
      // Backward compatibility aliases
      questionAnswer: theAnswer,
      keyMessage: whyReason,
      advice: whatToDo,
      oneSentence: finalMessage
    };
  }

  // -------------------------------------------------------------
  // Question Classification & Intent Analysis (Original 8-category branching)
  // -------------------------------------------------------------
  analyzeQuestionIntent(question) {
    const qLower = question.toLowerCase();
    let mainCategory = 'LIFE_PATH';

    // Priority matching
    if (this.questionCategories.LOVE_FEELING.some(kw => qLower.includes(kw))) {
      mainCategory = 'LOVE_FEELING';
    } else if (this.questionCategories.RECONNECTION.some(kw => qLower.includes(kw))) {
      mainCategory = 'RECONNECTION';
    } else if (this.questionCategories.RELATIONSHIP.some(kw => qLower.includes(kw))) {
      mainCategory = 'RELATIONSHIP';
    } else if (this.questionCategories.CAREER_MOVE.some(kw => qLower.includes(kw))) {
      mainCategory = 'CAREER_MOVE';
    } else if (this.questionCategories.CAREER_ACHIEVE.some(kw => qLower.includes(kw))) {
      mainCategory = 'CAREER_ACHIEVE';
    } else if (this.questionCategories.MONEY.some(kw => qLower.includes(kw))) {
      mainCategory = 'MONEY';
    } else if (this.questionCategories.DECISION.some(kw => qLower.includes(kw))) {
      mainCategory = 'DECISION';
    } else {
      mainCategory = 'LIFE_PATH';
    }

    const isYesNo = ['할 수 있을까', '될까', '일까', '인가요', '가능할까', '성공할까', '합격할까', '취업할까', '좋아할까', '이뤄질까', '맞을까', '괜찮을까', '잘 될까', '돌아올까', '생길까'].some(kw => qLower.includes(kw));

    return {
      category: mainCategory,
      isYesNo,
      rawQuestion: question
    };
  }

  /**
   * Classify position type based on explicit spread position name.
   * Note: When isFreePlacement is true (no spread selected), never auto-assign PAST/PRESENT/FUTURE just because totalCount === 3.
   */
  classifyPositionType(posName, idx, totalCount, isFreePlacement = false) {
    if (isFreePlacement) {
      return 'GENERAL';
    }
    const p = (posName || '').toLowerCase();
    if (p.includes('과거') || p.includes('원인') || p.includes('배경') || p.includes('출발')) return 'PAST';
    if (p.includes('현재') || p.includes('상대방') || p.includes('속마음') || p.includes('상황') || p.includes('중심')) return 'PRESENT';
    if (p.includes('미래') || p.includes('결과') || p.includes('결론') || p.includes('종착')) return 'FUTURE';
    if (p.includes('장애물') || p.includes('방해') || p.includes('문제') || p.includes('위험')) return 'OBSTACLE';
    if (p.includes('조언') || p.includes('해결') || p.includes('대안') || p.includes('방법')) return 'ADVICE';

    return 'GENERAL';
  }

  // -------------------------------------------------------------
  // Tone & Outcome Evaluation (Original scoring algorithm)
  // -------------------------------------------------------------
  evaluateReadingTone(cardContexts, intent) {
    let positiveScore = 0;
    let cautionScore = 0;

    const positiveCards = [
      'The Sun', 'The Star', 'The Empress', 'The Magician', 'The World', 'Wheel of Fortune',
      'The Chariot', 'Strength', 'The Lovers', 'Ace of Cups', 'Three of Cups', 'Ten of Cups', 'Two of Cups',
      'Ace of Pentacles', 'Three of Pentacles', 'Nine of Pentacles', 'Ten of Pentacles', 'Four of Wands', 'Six of Wands', 'Ace of Wands'
    ];

    const cautionCards = [
      'The Tower', 'Death', 'The Devil', 'Three of Swords', 'Five of Swords', 'Nine of Swords',
      'Ten of Swords', 'Five of Pentacles', 'Seven of Swords', 'Eight of Cups'
    ];

    const reflectiveCards = [
      'The High Priestess', 'The Hermit', 'The Hanged Man', 'Four of Swords', 'Four of Pentacles', 'Seven of Pentacles', 'Two of Swords'
    ];

    cardContexts.forEach(c => {
      const isPos = positiveCards.includes(c.card.NAME);
      const isChall = cautionCards.includes(c.card.NAME);
      const isReflect = reflectiveCards.includes(c.card.NAME);

      if (!c.isReversed) {
        if (isPos) positiveScore += 2;
        else if (isChall) cautionScore += 2;
        else if (isReflect) positiveScore += 0.8;
        else positiveScore += 1;
      } else {
        // Reversed cards signify internalised or delayed energy
        if (isPos) cautionScore += 1.2;
        else if (isChall) positiveScore += 1.2;
        else cautionScore += 1.4;
      }
    });

    let status = 'CONDITIONAL_POSITIVE';
    let statusLabel = '조건부 긍정 (방향 정비 필요)';

    if (positiveScore >= cautionScore + 2.5) {
      status = 'POSITIVE';
      statusLabel = '긍정적인 흐름 (가능성 높음)';
    } else if (cautionScore >= positiveScore + 2.5) {
      status = 'CAUTION';
      statusLabel = '신중한 접근 필요 (점검과 대비 우선)';
    } else {
      status = 'UNCERTAIN';
      statusLabel = '유동적인 상태 (전환점)';
    }

    return {
      status,
      statusLabel,
      positiveScore,
      cautionScore
    };
  }

  // -------------------------------------------------------------
  // 1. THE ANSWER (Original local 8-category response logic)
  // -------------------------------------------------------------
  buildTheAnswer({ question, intent, tone, cardContexts }) {
    // 1. LOVE_FEELING (그 사람이 나를 좋아할까?)
    if (intent.category === 'LOVE_FEELING') {
      const hasHeartConnection = cardContexts.some(c =>
        ['Two of Cups', 'The Lovers', 'Ace of Cups', 'The Empress', 'The Star', 'The Sun', 'Six of Cups', 'Ten of Cups'].includes(c.card.NAME)
      );
      const hasHesitation = cardContexts.some(c =>
        ['The High Priestess', 'The Hermit', 'The Moon', 'Four of Pentacles', 'Two of Swords', 'The Hanged Man'].includes(c.card.NAME) || c.isReversed
      );

      if (hasHeartConnection && hasHesitation) {
        return `현재 카드 흐름에서는 상대방에게 호감이 있을 가능성이 꽤 있어 보여요. 상대방에게 당신에 대한 감정이 전혀 없다고 보기는 어려우며, 오히려 마음 한구석에 호감이나 편안한 친밀감이 분명히 자리 잡고 있습니다. 다만 지금 당장 적극적으로 표현할 만큼 확신이 있는 상태라기보다는, 자신의 감정을 확인하면서 조심스럽게 지켜보는 모습에 가깝습니다. 서두르지 않고 안정적인 대화를 이어간다면 관계가 자연스럽게 가까워질 가능성이 열려 있습니다.`;
      } else if (tone.status === 'POSITIVE') {
        return `현재 카드 흐름에서는 상대방이 당신에게 뚜렷한 호감과 긍정적인 관심을 품고 있는 것으로 나타납니다. 당신과의 대화나 함께하는 시간에 편안함을 느끼고 있으며, 관계가 한 단계 더 발전하기를 기대하는 모습입니다. 상대방이 다가오기를 기다리기만 하기보다, 당신이 가벼운 안부나 미소로 틈을 열어준다면 관계의 진전이 훨씬 빨라질 것입니다.`;
      } else if (tone.status === 'CAUTION') {
        return `현재 카드 흐름으로 볼 때 상대방은 지금 누군가와 깊은 감정을 나누기보다, 개인적인 고민이나 심리적 방어에 에너지가 쏠려 있는 상태입니다. 당신을 싫어해서라기보다는 스스로의 여유가 부족해 마음의 문을 반쯤 닫아둔 모습으로 읽힙니다. 지금은 상대의 반응을 억지로 확인하려 하기보다, 적절한 심리적 거리를 유지하며 관망하는 것이 현명합니다.`;
      } else {
        return `상대방의 마음은 호감과 망설임이 공존하는 유동적인 상태에 놓여 있습니다. 당신에 대해 좋은 인상을 갖고는 있지만, 현실적인 조건이나 타이밍 때문에 감정을 겉으로 드러내기를 주저하고 있습니다. 상대방에게 명확한 확답을 다그치지 마시고, 편안하게 대화할 수 있는 일상의 안전지대를 만들어주는 것이 먼저입니다.`;
      }
    }

    // 2. RECONNECTION (전남친/전여친과 다시 만날 수 있을까?)
    if (intent.category === 'RECONNECTION') {
      if (tone.status === 'POSITIVE') {
        return `결론부터 말씀드리면, 현재 카드 흐름에서는 두 사람 사이에 다시 연락이 닿고 관계를 풀어갈 가능성이 열려 있습니다. 상대방 역시 과거의 기억이나 미련을 완전히 지우지 못한 채 당신과의 시간을 돌아보고 있는 모습입니다. 다만 감정에만 치우쳐 서두르기보다는, 이전의 갈등 원인을 차분히 인정하고 성숙한 태도로 접근해야 온전한 재회로 이어질 수 있습니다.`;
      } else if (tone.status === 'CONDITIONAL_POSITIVE') {
        return `두 사람 사이의 인연의 끈은 아직 남아 있으나, 당장 재회가 성사되기보다는 서로의 감정을 정리하는 시간이 조금 더 필요한 흐름입니다. 상대방이 과거의 서운함이나 방어 기제를 완전히 내려놓지 못했기 때문에, 일방적인 연락은 오히려 상대의 방어벽을 높일 수 있습니다. 지금은 각자의 일상을 회복하며 조금 더 시간을 두고 자연스러운 타이밍을 노리는 것이 유리합니다.`;
      } else {
        return `현재로서는 즉각적인 재회의 흐름이 다소 정체되어 있거나, 무리하게 연락을 시도할 경우 과거의 상처가 다시 건드려질 위험이 있습니다. 상대방은 현재 관계를 다시 시작하기보다 혼자만의 안정을 되찾는 데 집중하고 있습니다. 상대의 반응을 기다리며 스스로를 갉아먹기보다는, 일단 내 삶의 중심을 단단히 세우는 시간을 가지시길 권합니다.`;
      }
    }

    // 3. RELATIONSHIP (우리 관계가 어떻게 될까?)
    if (intent.category === 'RELATIONSHIP') {
      if (tone.status === 'POSITIVE') {
        return `두 사람의 관계는 서로에 대한 신뢰를 다지며 한층 더 깊어지는 긍정적인 흐름을 타고 있습니다. 사소한 불안이나 오해가 있었더라도 솔직한 대화를 통해 충분히 극복할 수 있는 힘이 카드에 깃들어 있습니다. 속마음을 숨기지 마시고 진솔하게 교감할 때 기대 이상의 안정과 행복을 마주하게 될 것입니다.`;
      } else if (tone.status === 'CAUTION') {
        return `현재 두 사람 사이에는 말하지 못한 서운함이나 서로 다른 기대감으로 인해 보이지 않는 긴장감이 흐르고 있습니다. 이 긴장은 감정이 식어서라기보다, 상대가 내 마음을 알아주기를 바라며 침묵하는 데서 비롯되었을 가능성이 큽니다. 자존심을 내려놓고 "나는 이럴 때 이런 마음이 들어"라는 담백한 소통으로 오해를 풀어내는 노력이 필요합니다.`;
      } else {
        return `관계는 지금 중요한 변곡점 위에 놓여 있으며, 어느 한쪽의 일방적인 노력보다는 서로의 균형을 맞추어야 할 시기입니다. 둘 사이의 관계를 당연하게 여기지 마시고, 서로가 원하는 현실적인 방향성을 다시 맞춰보는 조율의 시간을 가져보세요.`;
      }
    }

    // 4. CAREER_MOVE (이직하는 게 좋을까?)
    if (intent.category === 'CAREER_MOVE') {
      if (tone.status === 'POSITIVE') {
        return `결론부터 말씀드리면, 현재 카드 흐름에서는 이직을 시도해보는 쪽에 무게가 실립니다. 지금까지 쌓아온 경력과 실무 역량이 외부에서 충분히 경쟁력을 발휘할 수 있는 준비가 되어 있습니다. 다만 충동적으로 사표부터 내기보다는, 현 직장을 유지하며 신중하게 포트폴리오를 점검하고 최종 오퍼를 확인한 뒤 움직이는 전략이 안전합니다.`;
      } else if (tone.status === 'CONDITIONAL_POSITIVE') {
        return `이직의 문은 열려 있으나, 현재의 스트레스나 불만 때문에 도피하듯 이직하는 것은 경계해야 하는 흐름입니다. 이직 자체는 가능하지만 지원할 회사의 현실적 조건과 나의 핵심 역량을 명확히 일치시키는 사전 준비가 선행되어야 합니다. 최소 1~2개월간 이력서와 포트폴리오를 객관적으로 다듬은 뒤 단계적으로 도전하세요.`;
      } else {
        return `지금 당장 무리하게 이직이나 퇴사를 감행하기보다는, 현재 위치에서 실무 내실을 다지며 시장 상황을 관망하는 것이 유리합니다. 외부 채용 환경의 변수가 크거나 준비에 보완할 점이 남아 있으므로, 섣부른 이동보다 실력을 한 단계 더 끌어올리는 데 집중할 때입니다.`;
      }
    }

    // 5. CAREER_ACHIEVE (취업/합격/승진/프로젝트)
    if (intent.category === 'CAREER_ACHIEVE') {
      if (tone.status === 'POSITIVE') {
        return `질문하신 취업 및 합격의 가능성은 매우 긍정적인 흐름을 타고 있습니다. 그동안 성실하게 축적해온 노력과 준비가 구체적인 결실로 전환될 시기입니다. 여러 곳에 무작정 분산하기보다는 가장 자신 있는 핵심 목표에 집중하여 문을 두드릴 때 원하는 결과를 손에 쥘 수 있습니다.`;
      } else {
        return `합격이나 성취의 가능성은 충분히 살아있으나, 현재 방식의 준비로는 예상보다 시간이 조금 더 소요될 수 있습니다. 방향성이나 면접/시험 전략에서 취약한 부분을 냉정하게 보완하는 과정이 뒷받침되어야 최종 합격의 문을 열 수 있습니다.`;
      }
    }

    // 6. MONEY (금전/투자/재정)
    if (intent.category === 'MONEY') {
      if (question.includes('로또') || question.includes('당첨')) {
        return `타로 리딩은 복권 당첨이나 요행수를 예견하지 않으며, 이번 배열 역시 일확천금을 가리키지 않습니다. 오히려 지금 상황에서는 새어나가는 지출을 차단하고 실질적인 자금 흐름을 정비하는 현실적인 관리가 시급합니다.`;
      }
      if (tone.status === 'POSITIVE') {
        return `금전 흐름은 점진적인 안정과 회복의 궤도로 진입하고 있습니다. 성실한 노동이나 기존의 안전한 투자가 현실적인 결실로 이어질 수 있으나, 고위험 분산 투자보다는 손에 쥔 자산을 안정적으로 보존하는 태도가 필요합니다.`;
      } else {
        return `현재의 금전 흐름에서는 충동적인 투자나 무리한 지출을 각별히 주의해야 합니다. 달콤한 정보나 빠른 수익률에 현혹되지 마시고, 현금 비중을 확보하며 계약 서류를 면밀히 검토하는 방어적 재정 전략을 유지하세요.`;
      }
    }

    // 7. DECISION (A vs B / 선택과 결정)
    if (intent.category === 'DECISION') {
      if (tone.status === 'POSITIVE') {
        return `현재 카드 흐름에서는 내면에서 더 끌리고 의지를 불러일으키는 쪽에 분명한 무게가 실려 있습니다. 지나친 계산과 두려움으로 결정을 미루기보다, 자신의 가치관에 부합하는 선택을 믿고 첫 발을 내딛을 때 상황이 순조롭게 풀릴 것입니다.`;
      } else {
        return `지금은 성급하게 양자택일의 결론을 내리기보다, 아직 드러나지 않은 세부 조건과 대안을 한 번 더 점검해야 할 시점입니다. 서두르면 놓치기 쉬운 변수가 존재하므로, 최소 며칠간 주변 전문가의 조언을 구하며 시야를 넓히시길 권합니다.`;
      }
    }

    // 8. GENERAL / LIFE_PATH
    if (tone.status === 'POSITIVE') {
      return `질문하신 상황에 대해 전반적으로 긍정적인 추진력과 기회의 흐름이 감지됩니다. 이미 당신 안에 충분한 역량과 답이 준비되어 있으므로, 스스로를 신뢰하고 첫 발걸음을 떼는 결단이 좋은 결실로 이어질 것입니다.`;
    } else if (tone.status === 'CAUTION') {
      return `지금은 앞만 보고 질주하기보다 자신이 딛고 선 발판을 냉정하게 점검해야 할 시점입니다. 외부의 압박에 쫓겨 조급한 결정을 내리지 마시고, 신뢰할 수 있는 사실을 확인하며 속도를 늦추는 것이 지혜롭습니다.`;
    } else {
      return `현재의 상황은 새로운 국면으로 진입하기 직전의 균형 상태에 머물러 있습니다. 단기적인 일희일비에 흔들리지 마시고, 장기적으로 나에게 가장 가치 있는 현실적 기준이 무엇인지 중심을 잡는 것이 핵심입니다.`;
    }
  }

  // -------------------------------------------------------------
  // 2. WHY? (Original local reason synthesis)
  // -------------------------------------------------------------
  buildWhyReason({ question, intent, tone, cardContexts }) {
    const c1 = cardContexts[0];
    const cLast = cardContexts[cardContexts.length - 1];

    let text = `이렇게 해석되는 이유는 ${c1.position.name} 자리에 놓인 [${c1.card.NAME_KO}](${c1.isReversed ? '역' : '정'})가 질문의 배경과 출발점의 기운을 짚어주고 있기 때문입니다. `;

    if (cardContexts.length > 2) {
      const cMid = cardContexts[Math.floor(cardContexts.length / 2)];
      text += `상황이 전개되는 중심축(${cMid.position.name})에서 [${cMid.card.NAME_KO}](${cMid.isReversed ? '역' : '정'})가 작용하면서 현실적인 조율과 완급 조절의 필요성이 대두되며, `;
    }

    if (cardContexts.length > 1) {
      text += `마지막(${cLast.position.name}) 카드로 등장한 [${cLast.card.NAME_KO}](${cLast.isReversed ? '역' : '정'})가 이 흐름의 종착지에서 ${tone.statusLabel}의 방향성을 명확히 뒷받침하고 있습니다. `;
    }
    text += `단순한 요행이나 단정이 아니라, 내담자가 실제로 마주하고 있는 감정과 현실의 역학 관계가 이 배열에 투영된 결과입니다.`;

    return text;
  }

  // -------------------------------------------------------------
  // 3. CARD READING (Original local per-card interpretation)
  // -------------------------------------------------------------
  buildCardReadingMessage(ctx, intent, question, allContexts, idx) {
    const { card, isReversed, position, posType, assignedQuestion } = ctx;
    const dirStr = isReversed ? '역방향' : '정방향';

    // 1. Role in Position
    let roleSentence = '';
    if (posType === 'PAST') {
      roleSentence = `[${position.name}]에 놓인 ${card.NAME_KO} (${dirStr})은 이번 질문이 태동하게 된 근본적인 배경과 누적된 흐름을 비춥니다.`;
    } else if (posType === 'PRESENT') {
      roleSentence = `[${position.name}]의 자리에 등장한 ${card.NAME_KO} (${dirStr})은 지금 현재 내담자와 상대방이 직면하고 있는 심리적 현실과 태도를 여실히 드러냅니다.`;
    } else if (posType === 'FUTURE') {
      roleSentence = `[${position.name}]의 위치에 선 ${card.NAME_KO} (${dirStr})은 앞선 과정들이 거쳐 마침내 도달하게 될 현실적인 결말의 궤적을 가리킵니다.`;
    } else if (posType === 'OBSTACLE') {
      roleSentence = `[${position.name}]의 자리에 놓인 ${card.NAME_KO} (${dirStr})은 상황의 진전을 방해하거나 내담자가 각별히 주의해야 할 내외적 걸림돌을 짚어냅니다.`;
    } else if (posType === 'ADVICE') {
      roleSentence = `[${position.name}]의 자리에 선 ${card.NAME_KO} (${dirStr})은 이 국면을 지혜롭게 돌파하기 위해 취해야 할 핵심 행동 지침을 전합니다.`;
    } else {
      roleSentence = `[${position.name}]의 자리에서 ${card.NAME_KO} (${dirStr})은 상황을 입체적으로 조망하게 돕는 중요한 전환점을 상징합니다.`;
    }

    // 2. Specific Connection to the Question Category
    let questionSentence = '';
    let domainMeaning = '';

    if (intent.category === 'LOVE_FEELING' || intent.category === 'RECONNECTION' || intent.category === 'RELATIONSHIP') {
      domainMeaning = card.LOVE_MEANING || card.RELATIONSHIP_MEANING || card.CORE_MEANING;
      if (!isReversed) {
        questionSentence = `질문하신 애정의 맥락에서, 이 카드는 "${domainMeaning}"의 속성을 띱니다. 상대방이나 본인의 마음속에 정서적인 유대감과 가능성이 살아있음을 의미합니다.`;
      } else {
        questionSentence = `질문하신 애정의 맥락에서 역방향으로 놓인 이 카드는 감정이 없다는 뜻이 아니라, 감정이 너무 많이 개입되어 객관성을 잃었거나 속마음을 솔직하게 표현하지 못해 오해가 빚어지고 있는 상태를 뜻합니다.`;
      }
    } else if (intent.category === 'CAREER_MOVE' || intent.category === 'CAREER_ACHIEVE') {
      domainMeaning = card.CAREER_MEANING || card.CORE_MEANING;
      if (!isReversed) {
        questionSentence = `커리어와 직무의 관점에서 이 카드는 "${domainMeaning}"을 상징합니다. 실무 역량이 발휘되고 주도적인 실행력을 펼칠 수 있는 탄탄한 기반이 작동하고 있습니다.`;
      } else {
        questionSentence = `커리어의 관점에서 역방향은 역량의 부족이라기보다는 일시적인 방향성 혼선이나 조급함, 혹은 세부 서류와 실무 기본기의 재점검 필요성을 경고합니다.`;
      }
    } else if (intent.category === 'MONEY') {
      domainMeaning = card.MONEY_MEANING || card.CORE_MEANING;
      if (!isReversed) {
        questionSentence = `재정의 관점에서 이 카드는 "${domainMeaning}"의 현실적 결실을 암시합니다.`;
      } else {
        questionSentence = `재정의 관점에서 역방향은 뜻밖의 누수나 성급한 투자 판단의 위험을 주의하라는 안전 경고입니다.`;
      }
    } else {
      domainMeaning = card.CORE_MEANING;
      if (!isReversed) {
        questionSentence = `삶의 흐름에서 이 카드는 "${domainMeaning}"의 에너지를 건네며, 당신이 쥐고 있는 주도권의 건강함을 보여줍니다.`;
      } else {
        questionSentence = `이 카드의 역방향은 외부의 소음에 흔들려 내면의 중심을 놓치지 말라는 성찰의 신호입니다.`;
      }
    }

    // 3. Real-life manifestation
    let realLifeSentence = '';
    if (!isReversed) {
      realLifeSentence = `실제 일상에서는 혼자 끙끙 앓기보다 솔직하고 담백하게 대화하거나, 준비해 온 기획을 자신 있게 표현할 때 상황이 눈에 띄게 진전되는 모습으로 나타납니다.`;
    } else {
      realLifeSentence = `실제 현실에서는 연락 텀이 불규칙해지거나 겉으로는 덤덤한 척하지만 속으로는 고민이 깊어지는 신중한 행동 패턴으로 발현될 수 있습니다.`;
    }

    // 4. One-line reflection
    let oneLineReflection = `${position.name}: ${card.NAME_KO} (${dirStr}) - ${ctx.summaryMeaning || card.CORE_MEANING}`;
    if (posType === 'PAST') oneLineReflection = `${position.name}: 지나온 발자취와 현재를 만든 뿌리`;
    else if (posType === 'PRESENT') oneLineReflection = `${position.name}: 겉으로 드러난 태도 속 진솔한 마음의 온도`;
    else if (posType === 'FUTURE') oneLineReflection = `${position.name}: 차분한 준비 끝에 마주할 현실의 결실`;
    else if (posType === 'OBSTACLE') oneLineReflection = `${position.name}: 조급함을 내려놓고 점검해야 할 허점`;
    else if (posType === 'ADVICE') oneLineReflection = `${position.name}: 스스로의 중심을 지키는 현실적 실천`;

    const fullProse = `${roleSentence} ${questionSentence} ${realLifeSentence}`;

    return {
      card,
      position,
      direction: dirStr,
      assignedQuestion,
      oneLineReflection,
      text: fullProse
    };
  }

  // -------------------------------------------------------------
  // 4. CARD CONNECTION (Original local card dynamics narrative)
  // -------------------------------------------------------------
  buildCardConnectionText({ cardContexts, intent, tone }) {
    if (cardContexts.length === 1) {
      const c = cardContexts[0];
      return `단일 카드로 진행된 이번 리딩에서는 [${c.card.NAME_KO}](${c.isReversed ? '역' : '정'})의 에너지가 질문의 시작점이자 결론으로서 온전한 영향력을 행사합니다. 카드가 가리키는 메시지는 여러 갈래로 분산되지 않는 단 하나의 명쾌한 나침반 역할을 합니다. 다른 외적 변수에 흔들리지 말고 이 카드가 가리키는 현실적인 지침에 집중할 때 질문하신 사안이 명쾌하게 풀릴 것입니다.`;
    }

    const c1 = cardContexts[0];
    const cLast = cardContexts[cardContexts.length - 1];

    let narrative = '';

    // Conversational introduction
    narrative += `이 배열에서 가장 눈에 띄는 흐름은 ${c1.position.name}의 [${c1.card.NAME_KO}](${c1.isReversed ? '역' : '정'})에서 시작되어 ${cLast.position.name}의 [${cLast.card.NAME_KO}](${cLast.isReversed ? '역' : '정'})로 이어지는 서사의 유기적인 결합입니다. `;

    // Middle card tension / moderation
    if (cardContexts.length >= 3) {
      const cMid = cardContexts[Math.floor(cardContexts.length / 2)];
      narrative += `여기서 중요한 건 중간(${cMid.position.name})에 자리 잡은 [${cMid.card.NAME_KO}](${cMid.isReversed ? '역' : '정'})의 역할입니다. 이 카드가 조금 의외로 보일 수 있지만, 앞선 카드의 감정이나 에너지가 곧바로 결과로 치닫지 않도록 현실적인 완급 조절과 필터 역할을 해주고 있습니다. `;
    }

    // Contrast vs Concord
    const hasReversalMix = cardContexts.some(c => c.isReversed) && cardContexts.some(c => !c.isReversed);
    if (hasReversalMix) {
      narrative += `정방향과 역방향 카드가 함께 어우러져 있는 점도 눈여겨봐야 합니다. 밖으로 표출되는 행동과 안으로 삼키는 내면의 고민이 교차하고 있어, 겉으로 보이는 태도만으로 상황을 섣불리 단정해서는 안 된다는 점을 강력하게 시사합니다. `;
    } else {
      narrative += `카드들의 에너지가 한 방향으로 일관되게 정렬되어 있어, 상황의 전개 속도와 집중도가 매우 뚜렷합니다. 불필요한 망설임을 줄이고 정면으로 마주할 때 더욱 빠른 결실을 기대할 수 있습니다. `;
    }

    // Question integration & synthesis
    narrative += `이 카드들을 질문자의 상황에 대입해 연결하면, 앞선 카드의 흐름이 현재의 신중한 태도를 낳았고, 이 신중함이야말로 마지막 카드가 약속하는 안정된 결과로 나아가기 위한 필수적인 징검다리라는 사실을 알 수 있습니다. 중간 과정을 건너뛰려 조급해하지 마시고, 차분하게 순서를 밟아나가는 태도가 승패를 가릅니다.`;

    return narrative;
  }

  // -------------------------------------------------------------
  // 5. HIDDEN PATTERN (Elements, Arcana proportion, Numbers, Reversals)
  // -------------------------------------------------------------
  buildHiddenPatternReport({ elementAnalysis, numberAnalysis, suitArcanaAnalysis, reversalAnalysis, cardContexts, intent }) {
    const patterns = [];

    // 1. Dominant Element
    const domElem = elementAnalysis.dominant && elementAnalysis.dominant[1] > 0 ? elementAnalysis.dominant[0] : 'BALANCED';
    let domMeaning = '';
    if (domElem === 'FIRE') domMeaning = '생각에만 머물기보다 직접 몸을 움직여 행동으로 옮기는 적극성이 결과에 결정적인 영향을 미치는 흐름입니다.';
    else if (domElem === 'WATER') domMeaning = '냉정한 손익 계산보다 진솔한 감정의 교감, 공감, 그리고 인간적인 유대감을 먼저 확인할 때 상황이 풀립니다.';
    else if (domElem === 'AIR') domMeaning = '감정적 흥분을 가라앉히고 객관적인 사실과 명확한 의사소통, 이성적인 판단을 내리는 것이 핵심입니다.';
    else if (domElem === 'EARTH') domMeaning = '막연한 기대보다 실제 손에 쥔 조건과 자금, 현실적인 준비 상태를 기준으로 냉정하게 판단해야 할 때입니다.';
    else domMeaning = '사원소가 조화롭게 균형을 이루어, 외부 환경의 변화에 유연하고 탄력적으로 대처할 수 있는 안정된 기운입니다.';

    const elemCountsStr = `불(FIRE) ${elementAnalysis.counts.FIRE} · 물(WATER) ${elementAnalysis.counts.WATER} · 바람(AIR) ${elementAnalysis.counts.AIR} · 흙(EARTH) ${elementAnalysis.counts.EARTH}`;

    patterns.push({
      category: '주도 원소',
      summary: `주도 에너지: ${domElem} (${elemCountsStr})`,
      detail: domMeaning
    });

    // 2. Arcana Balance
    patterns.push({
      category: '아르카나 비중',
      summary: `메이저 ${suitArcanaAnalysis.majorCount}장 / 마이너 ${suitArcanaAnalysis.total - suitArcanaAnalysis.majorCount}장`,
      detail: suitArcanaAnalysis.isMajorDominant
        ? '메이저 카드의 비중이 높아 일상의 사소한 해프닝이 아닌, 인생의 중대한 방향 전환이나 깊은 교훈이 걸린 핵심 국면입니다.'
        : '마이너 카드의 비중이 높아 거창한 운명론보다 일상 속 세부적인 실천과 구체적인 대처, 작은 습관의 관리가 성패를 좌우합니다.'
    });

    // 3. Reversal Dynamics
    patterns.push({
      category: '방향 균형',
      summary: `정방향 ${reversalAnalysis.total - reversalAnalysis.reversedCount}장 / 역방향 ${reversalAnalysis.reversedCount}장`,
      detail: reversalAnalysis.reversedCount === 0
        ? '모든 카드가 정방향으로 서 있어 상황이 투명하게 드러나고 있으며, 적극적으로 발을 내딛기에 적합합니다.'
        : reversalAnalysis.reversedCount >= Math.ceil(reversalAnalysis.total / 2)
          ? '역방향 카드가 다수를 차지하여 외부 탓을 하기 전에 스스로의 내면 정리나 지연된 과제를 먼저 바로잡아야 할 시점입니다.'
          : '정방향과 역방향이 조화를 이루어 밖으로 나아갈 부분과 안으로 점검할 부분이 균형 있게 나뉘어 있습니다.'
    });

    return patterns;
  }

  // -------------------------------------------------------------
  // 6. REALISTIC ADVICE (Original local actionable items: Today, This Week, Mindset)
  // -------------------------------------------------------------
  buildWhatToDo({ intent, cardContexts, tone }) {
    const list = [];

    if (intent.category === 'CAREER_MOVE' || intent.category === 'CAREER_ACHIEVE') {
      list.push('[오늘 할 일] 목표 기업이나 관심 공고 1개를 선택해, 나의 이력서에서 가장 강조할 핵심 성과 3가지를 메모지에 구체적으로 정리해 보세요.');
      list.push('[이번 주 실천] 이력서와 포트폴리오의 첫 머리를 가다듬고, 신뢰할 수 있는 멘토나 현직자에게 보여주어 객관적인 피드백을 수렴하세요.');
      list.push('[마음가짐] 단기적인 서류 탈락에 일희일비하지 마시고, 매일 일정한 시간에 공부하고 루틴을 이어가는 기본기에 충실하세요.');
    } else if (intent.category === 'LOVE_FEELING' || intent.category === 'RECONNECTION' || intent.category === 'RELATIONSHIP') {
      list.push('[오늘 할 일] 상대방의 반응을 혼자 넘겨짚지 마시고, 오늘 하루는 상대의 SNS나 연락 여부에 얽매이지 말고 내 시간에 집중해 보세요.');
      list.push('[이번 주 실천] 서운함을 돌려 말하지 말고, "나는 이럴 때 이런 마음이 들어"라는 솔직하고 담백한 화법으로 대화를 건네보세요.');
      list.push('[마음가짐] 상대방에게 삶의 모든 기준을 맞추려 하지 마시고, 나만의 취미와 일상을 단단히 가꾸어 매력적인 내면의 여유를 회복하세요.');
    } else if (intent.category === 'MONEY') {
      list.push('[오늘 할 일] 최근 3개월간의 계좌 및 카드 명세서를 점검하여 불필요한 자동결제나 충동구매 항목을 하나 찾아 정리하세요.');
      list.push('[이번 주 실천] 원금이 보장되지 않는 고위험 투자는 보류하고, 비상시를 대비한 안전 현금 비중을 점검해 재정 방어벽을 세우세요.');
      list.push('[마음가짐] 금전 거래나 계약 시 작은 글씨의 세부 조항까지 두 번 이상 정독하고 현실적인 리스크를 차분히 계산하세요.');
    } else {
      list.push('[오늘 할 일] 오늘 당장 마무리할 수 있는 가장 작고 확실한 일 하나를 골라 1시간 안에 완료하고 작은 성취감을 회복하세요.');
      list.push('[이번 주 실천] 선택의 갈림길에서 어떤 선택을 하든 감수할 수 있는 대가가 무엇인지 종이에 적어보고 현실적인 우선순위를 매기세요.');
      list.push('[마음가짐] 타인의 기대나 조급함에 휘둘리지 마시고, 1년 뒤의 내가 돌아보았을 때 후회하지 않을 나만의 기준을 믿으세요.');
    }

    return list;
  }

  // -------------------------------------------------------------
  // 7. YOUR STORY (Original local empathetic narrative)
  // -------------------------------------------------------------
  buildYourStory({ question, intent, spread, cardContexts, tone, elementAnalysis }) {
    const cardNames = cardContexts.map(c => `${c.position.name}의 ${c.card.NAME_KO}(${c.isReversed ? '역' : '정'})`).join(', ');
    const firstCard = cardContexts[0];
    const lastCard = cardContexts[cardContexts.length - 1];

    let narrative = `당신이 던진 질문 "${question}"에 대해, 오늘 배열된 카드들(${cardNames})은 당신의 삶을 관통하는 한 편의 진솔한 이야기를 들려줍니다.\n\n`;

    narrative += `지금 카드는 당신에게 무작정 가만히 있으라거나 헛된 기대를 품으라고 말하지 않습니다. 오히려 마음속에서 이미 어느 정도 느끼고 있던 직관을, 조금 더 차분하고 현실적인 행동으로 옮겨보라고 조언하는 쪽에 가깝습니다. 출발점(${firstCard.position.name})에 놓인 [${firstCard.card.NAME_KO}]의 자리가 보여주듯, 지금 마주한 고민과 성찰은 다음 단계로 건너가기 위해 거쳐 가는 의미 있는 디딤돌입니다.\n\n`;

    if (cardContexts.length > 2) {
      const midCard = cardContexts[Math.floor(cardContexts.length / 2)];
      narrative += `여정의 중심축(${midCard.position.name})에 자리 잡은 [${midCard.card.NAME_KO}]는 이 과정에서 당신이 직면해야 할 중요한 전환점을 비춥니다. 조급한 마음에 쫓겨 스스로의 원칙을 허물지 마시고, 부족한 부분은 담담히 채우며 중심을 잡으세요. 당신에게는 이 상황을 지혜롭게 헤쳐 나갈 힘이 이미 충분히 갖추어져 있습니다.\n\n`;
    }

    narrative += `마침내 도달할 [${lastCard.card.NAME_KO}](${lastCard.position.name})의 자리는 이러한 준비와 조정을 거친 뒤 당신이 마주하게 될 결실의 방향을 가리킵니다. 상황의 주도권은 여전히 당신의 손안에 있으며, 현실에 발붙인 차분한 실천이 더해질 때 원하던 변화가 삶의 구체적인 결과로 자리 잡을 것입니다.`;

    return narrative;
  }

  // -------------------------------------------------------------
  // 8. FINAL MESSAGE (Original local one-sentence closing)
  // -------------------------------------------------------------
  buildFinalMessage({ intent, cardContexts, tone }) {
    if (intent.category === 'CAREER_MOVE' || intent.category === 'CAREER_ACHIEVE') {
      return '지금 필요한 것은 막연한 두려움을 키우는 것이 아니라, 이미 가진 실력을 신뢰하며 가장 확실한 한 걸음을 내딛는 것입니다.';
    } else if (intent.category === 'LOVE_FEELING' || intent.category === 'RECONNECTION' || intent.category === 'RELATIONSHIP') {
      return '지금 필요한 것은 상대의 침묵을 지레짐작하는 것이 아니라, 편안한 대화로 한 걸음씩 마음의 온도를 확인해보는 것입니다.';
    } else if (intent.category === 'MONEY') {
      return '지금 필요한 것은 요행을 기대하는 것이 아니라, 새어나가는 지출을 막고 손에 쥔 현실의 자산을 견고하게 지키는 것입니다.';
    } else {
      return '지금 필요한 것은 포기할 이유를 찾는 것이 아니라, 내 안의 확신이 설 때까지 차분하게 한 걸음씩 걸어가는 것입니다.';
    }
  }

  // -------------------------------------------------------------
  // Structural Helpers
  // -------------------------------------------------------------
  analyzeElements(cardContexts) {
    const counts = { FIRE: 0, WATER: 0, AIR: 0, EARTH: 0 };
    cardContexts.forEach(c => {
      if (c.element && counts[c.element] !== undefined) counts[c.element]++;
    });
    const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const missing = Object.entries(counts).filter(([_, cnt]) => cnt === 0).map(([elem]) => elem);
    return { counts, dominant, missing };
  }

  analyzeNumerology(cardContexts) {
    const numberCounts = {};
    cardContexts.forEach(c => {
      numberCounts[c.number] = (numberCounts[c.number] || 0) + 1;
    });
    const repeating = Object.entries(numberCounts).filter(([_, count]) => count >= 2);
    return { numberCounts, repeating };
  }

  analyzeSuitsAndArcana(cardContexts) {
    let majorCount = 0;
    cardContexts.forEach(c => {
      if (c.card.ARCANA === 'MAJOR') majorCount++;
    });
    const total = cardContexts.length;
    const majorRatio = total > 0 ? majorCount / total : 0;
    return {
      majorCount,
      minorCount: total - majorCount,
      majorRatio,
      isMajorDominant: majorRatio >= 0.4 || majorCount >= 2,
      total
    };
  }

  analyzeReversals(cardContexts) {
    const reversedCount = cardContexts.filter(c => c.isReversed).length;
    const total = cardContexts.length;
    return {
      uprightCount: total - reversedCount,
      reversedCount,
      total,
      ratio: total > 0 ? reversedCount / total : 0
    };
  }
}


// ==================== SOURCE: js/app.js ====================
/**
 * MOONLIT TAROT LIBRARY - Main Application Controller
 * 실물 카드 입력형 타로 해석 프로그램 (100% 로컬 해석 엔진)
 * - 흐름: 마음의 화두 입력 -> 스프레드 배열법 선택(또는 미선택 자유 배열) -> 실물 카드 등록 -> 해석
 * - 첫 진입 및 새 상담 시 스프레드 미선택(null), 기본 3장 슬롯 자동 생성 없음
 * - 자유 배열 시 과거/현재/미래 자동 부여 금지 ('첫 번째 카드, 두 번째 카드...' 사용)
 * - 스프레드 변경/해제 시 이미 입력한 카드 조용히 삭제 금지 (불일치 안내 및 사용자 정리 제공)
 * - 카드 변경 · 삭제 · 순서 조정(◀/▶) · 정역방향 설정 지원
 * - LETUL_TAROT 78장 원화(assets/art/*.webp) + 수정 가능한 텍스트 및 PNG 통합
 * - 유료 AI API / 네트워크 의존성 없이 100% 로컬 해석 엔진(TarotInterpretationEngine)으로 즉시 해석 및 재계산
 */





class MoonlitTarotApp {
  constructor() {
    this.engine = new TarotInterpretationEngine();

    // Core State: Initialize currentSpread strictly to null (no default 3-card selection!)
    this.currentSpread = null;
    this.customCardCount = null;
    this.selectedSlots = []; // Array of { card: Object|null, isReversed: boolean, isFlipped: boolean }
    this.activeSlotIndex = 0;
    this.pickerMode = 'SLOT'; // 'SLOT' | 'ADD_FREE'

    // Local Reading State
    this.currentReading = null;
    this.lastReadingSignature = null;
    this.isReadingInProgress = false;
    this.hasCompletedReadingInSession = false;

    // Run counter to cancel superseded flip timers on rapid clicks / resets / re-readings
    this.revealRunId = 0;

    // Filter & Search State
    this.cardFilter = 'ALL';
    this.searchQuery = '';

    // Codex Modal Detail State
    this.modalDetailCard = null;
    this.modalDetailReversed = false;

    // Collapsible Panel States & Modal Scroll Lock
    this.isStep1Collapsed = false;
    this.isStep2Collapsed = false;
    this.savedScrollY = 0;

    this.dom = {};
  }

  init() {
    this.cacheDom();
    this.ensureNoDefaultSpreadInDom();
    this.bindEvents();
    this.bindMobileAndNativeNavigation();
    this.initBackgroundCanvas();
    this.bindSpreadCards();
    this.syncSoundToggleUI();
    const restored = this.restoreWorkingSessionState();
    if (!restored) {
      this.renderSlots();
    }
    this.updateStepTracker();
    this.renderCodexCards();
    this.loadArchive();
  }

  cacheDom() {
    this.dom.navBtns = document.querySelectorAll('.nav-btn');
    this.dom.views = document.querySelectorAll('.view-section');
    this.dom.soundBtn = document.getElementById('sound-toggle-btn');
    this.dom.resetSessionBtn = document.getElementById('reset-session-btn');

    // Step Tracker
    this.dom.stepTrackerItems = {
      1: document.getElementById('step-track-1'),
      2: document.getElementById('step-track-2'),
      3: document.getElementById('step-track-3'),
      4: document.getElementById('step-track-4')
    };

    // Input Updated Banner
    this.dom.staleBanner = document.getElementById('stale-reading-banner');
    this.dom.staleBannerMsg = document.getElementById('stale-banner-msg');
    this.dom.reRunReadingBtn = document.getElementById('re-run-reading-btn');

    // Reading View
    this.dom.panelStep1 = document.getElementById('panel-step-1');
    this.dom.toggleStep1Btn = document.getElementById('toggle-step1-btn');
    this.dom.step1SummaryBar = document.getElementById('step1-summary-bar');
    this.dom.step1SummaryText = document.getElementById('step1-summary-text');
    this.dom.editStep1Btn = document.getElementById('edit-step1-btn');
    this.dom.step1BodyWrap = document.getElementById('step1-body-wrap');

    this.dom.panelStep2 = document.getElementById('panel-step-2');
    this.dom.toggleStep2Btn = document.getElementById('toggle-step2-btn');
    this.dom.step2SummaryBar = document.getElementById('step2-summary-bar');
    this.dom.step2SummaryText = document.getElementById('step2-summary-text');
    this.dom.summaryDeselectSpreadBtn = document.getElementById('summary-deselect-spread-btn');
    this.dom.editStep2Btn = document.getElementById('edit-step2-btn');
    this.dom.step2BodyWrap = document.getElementById('step2-body-wrap');

    this.dom.questionInput = document.getElementById('question-input');
    this.dom.additionalContextInput = document.getElementById('additional-context-input');
    this.dom.questionChips = document.querySelectorAll('.chip-btn');
    this.dom.spreadGrid = document.getElementById('spread-grid');
    this.dom.spreadStatus = document.getElementById('spread-selection-status');
    this.dom.deselectSpreadBtn = document.getElementById('deselect-spread-btn');
    this.dom.customCountPanel = document.getElementById('custom-count-panel');
    this.dom.customCountBtns = document.querySelectorAll('.count-btn');
    this.dom.mismatchBanner = document.getElementById('spread-mismatch-banner');
    this.dom.mismatchText = document.getElementById('spread-mismatch-text');
    this.dom.mismatchActions = document.getElementById('spread-mismatch-actions');

    this.dom.slotsContainer = document.getElementById('slots-container');
    this.dom.addFreeCardBtn = document.getElementById('add-free-card-btn');
    this.dom.clearSlotsBtn = document.getElementById('clear-slots-btn');
    this.dom.fullResetBtn = document.getElementById('full-reset-btn');
    this.dom.beginReadingBtn = document.getElementById('begin-reading-btn');
    this.dom.readingBtnStatusHint = document.getElementById('reading-btn-status-hint');

    this.dom.mobileStickyBar = document.getElementById('mobile-sticky-action-bar');
    this.dom.mobileStickyCountText = document.getElementById('mobile-sticky-count-text');
    this.dom.mobileStickyReasonText = document.getElementById('mobile-sticky-reason-text');
    this.dom.mobileBeginReadingBtn = document.getElementById('mobile-begin-reading-btn');

    // Ritual Screen
    this.dom.ritualView = document.getElementById('view-ritual');
    this.dom.ritualText = document.getElementById('ritual-loading-text');

    // Results View
    this.dom.resultsView = document.getElementById('view-results');
    this.dom.resultsContainer = document.getElementById('results-content-container');

    // Modals
    this.dom.pickerModal = document.getElementById('card-picker-modal');
    this.dom.pickerGrid = document.getElementById('picker-cards-grid');
    this.dom.pickerSearch = document.getElementById('picker-search-input');
    this.dom.pickerTabs = document.querySelectorAll('.picker-tab-btn');
    this.dom.pickerClose = document.getElementById('picker-close-btn');
    this.dom.pickerSubtitle = document.getElementById('picker-modal-subtitle');

    this.dom.detailModal = document.getElementById('card-detail-modal');
    this.dom.detailContent = document.getElementById('card-detail-content');
    this.dom.detailClose = document.getElementById('detail-close-btn');

    // Codex View
    this.dom.codexGrid = document.getElementById('codex-cards-grid');
    this.dom.codexSearch = document.getElementById('codex-search-input');
    this.dom.codexTabs = document.querySelectorAll('.codex-tab-btn');

    // Archive View
    this.dom.archiveGrid = document.getElementById('archive-grid');
    this.dom.archiveEmpty = document.getElementById('archive-empty-notice');
  }

  /**
   * Ensure zero spread cards are checked/active on initial load
   */
  ensureNoDefaultSpreadInDom() {
    this.currentSpread = null;
    this.customCardCount = null;
    if (this.dom.spreadGrid) {
      this.dom.spreadGrid.querySelectorAll('.spread-card').forEach(el => {
        el.classList.remove('active');
        el.setAttribute('aria-pressed', 'false');
      });
    }
    if (this.dom.customCountBtns) {
      this.dom.customCountBtns.forEach(b => b.classList.remove('active'));
    }
    if (this.dom.customCountPanel) {
      this.dom.customCountPanel.style.display = 'none';
    }
    this.updateSpreadToolbarUI();
  }

  syncSoundToggleUI() {
    if (!this.dom.soundBtn) return;
    const label = this.dom.soundBtn.querySelector('.sound-label');
    this.dom.soundBtn.classList.toggle('playing', ambientSound.isPlaying);
    if (label) {
      label.textContent = ambientSound.isPlaying ? '달빛 선율 끄기' : '달빛 선율 켜기';
    }
  }

  bindEvents() {
    // Navigation
    this.dom.navBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        const targetView = btn.dataset.view;
        this.switchView(targetView);
      });
    });

    // Sound Toggle
    if (this.dom.soundBtn) {
      this.dom.soundBtn.addEventListener('click', () => {
        const isPlaying = ambientSound.toggle();
        this.dom.soundBtn.classList.toggle('playing', isPlaying);
        const label = this.dom.soundBtn.querySelector('.sound-label');
        if (label) label.textContent = isPlaying ? '달빛 선율 끄기' : '달빛 선율 켜기';
      });
    }

    // Header "새 상담" & Step 3 "전체 초기화"
    if (this.dom.resetSessionBtn) {
      this.dom.resetSessionBtn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.resetEntireSession();
      });
    }
    if (this.dom.fullResetBtn) {
      this.dom.fullResetBtn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.resetEntireSession();
      });
    }

    // Deselect Spread Button
    if (this.dom.deselectSpreadBtn) {
      this.dom.deselectSpreadBtn.addEventListener('click', () => {
        this.deselectSpread();
      });
    }
    if (this.dom.summaryDeselectSpreadBtn) {
      this.dom.summaryDeselectSpreadBtn.addEventListener('click', () => {
        this.deselectSpread();
      });
    }

    // Collapsible Step 1 & Step 2 Controls (User-controlled, never auto-collapses while typing)
    if (this.dom.toggleStep1Btn) {
      this.dom.toggleStep1Btn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.setStep1Collapsed(!this.isStep1Collapsed);
      });
    }
    if (this.dom.editStep1Btn) {
      this.dom.editStep1Btn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.setStep1Collapsed(false);
        if (this.dom.questionInput) this.dom.questionInput.focus();
      });
    }
    if (this.dom.toggleStep2Btn) {
      this.dom.toggleStep2Btn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.setStep2Collapsed(!this.isStep2Collapsed);
      });
    }
    if (this.dom.editStep2Btn) {
      this.dom.editStep2Btn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.setStep2Collapsed(false);
      });
    }

    // Question Input & Additional Context tracking (and keyboard-open state for sticky bar)
    if (this.dom.questionInput) {
      this.dom.questionInput.addEventListener('input', () => {
        this.onInputChanged();
      });
      this.dom.questionInput.addEventListener('focus', () => document.body.classList.add('keyboard-input-active'));
      this.dom.questionInput.addEventListener('blur', () => document.body.classList.remove('keyboard-input-active'));
    }
    if (this.dom.additionalContextInput) {
      this.dom.additionalContextInput.addEventListener('input', () => {
        this.onInputChanged();
      });
      this.dom.additionalContextInput.addEventListener('focus', () => document.body.classList.add('keyboard-input-active'));
      this.dom.additionalContextInput.addEventListener('blur', () => document.body.classList.remove('keyboard-input-active'));
    }

    // Question Suggestion Chips
    this.dom.questionChips.forEach(chip => {
      chip.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.dom.questionInput.value = chip.dataset.prompt;
        this.dom.questionInput.focus();
        this.onInputChanged();
      });
    });

    // Custom Count Selection (1 to 10)
    this.dom.customCountBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        const count = parseInt(btn.dataset.count, 10);
        this.setCustomCardCount(count);
      });
    });

    // Add Free Card directly
    if (this.dom.addFreeCardBtn) {
      this.dom.addFreeCardBtn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.handleAddCardDirectly();
      });
    }

    // Clear All Cards
    if (this.dom.clearSlotsBtn) {
      this.dom.clearSlotsBtn.addEventListener('click', () => {
        this.clearAllSlots();
      });
    }

    // Begin Reading ("카드 해석 보기")
    if (this.dom.beginReadingBtn) {
      this.dom.beginReadingBtn.addEventListener('click', () => {
        this.startReadingRitual();
      });
    }
    if (this.dom.mobileBeginReadingBtn) {
      this.dom.mobileBeginReadingBtn.addEventListener('click', () => {
        this.startReadingRitual();
      });
    }

    // Re-run / View Updated Reading button
    if (this.dom.reRunReadingBtn) {
      this.dom.reRunReadingBtn.addEventListener('click', () => {
        if (this.isReadyToRead()) {
          this.startReadingRitual();
        }
      });
    }

    // Modal Close
    if (this.dom.pickerClose) {
      this.dom.pickerClose.addEventListener('click', () => this.closePickerModal());
    }
    if (this.dom.detailClose) {
      this.dom.detailClose.addEventListener('click', () => this.closeDetailModal());
    }

    // Picker Search & Filter Tabs
    if (this.dom.pickerSearch) {
      this.dom.pickerSearch.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        this.renderPickerCards();
      });
    }
    this.dom.pickerTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.dom.pickerTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.cardFilter = tab.dataset.filter;
        this.renderPickerCards();
      });
    });

    // Codex Search & Filter Tabs
    if (this.dom.codexSearch) {
      this.dom.codexSearch.addEventListener('input', (e) => {
        const activeTab = Array.from(this.dom.codexTabs).find(t => t.classList.contains('active'));
        const filter = activeTab ? activeTab.dataset.filter : 'ALL';
        this.renderCodexCards(e.target.value.trim().toLowerCase(), filter);
      });
    }
    this.dom.codexTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.dom.codexTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.dataset.filter;
        this.renderCodexCards((this.dom.codexSearch && this.dom.codexSearch.value.trim().toLowerCase()) || '', filter);
      });
    });

    // Close modals on overlay backdrop click
    [this.dom.pickerModal, this.dom.detailModal].forEach(modal => {
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            if (modal === this.dom.pickerModal) this.closePickerModal();
            if (modal === this.dom.detailModal) this.closeDetailModal();
          }
        });
      }
    });

    // Keyboard ESC to close modal
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.dom.pickerModal && this.dom.pickerModal.classList.contains('active')) {
          this.closePickerModal();
        }
        if (this.dom.detailModal && this.dom.detailModal.classList.contains('active')) {
          this.closeDetailModal();
        }
      }
    });
  }

  /**
   * Android back button, popstate, and mobile keyboard focus scroll handling
   */
  bindMobileAndNativeNavigation() {
    // Handle mobile keyboard visibility: keep active question / search input visible
    const scrollInputIntoView = (el) => {
      if (!el) return;
      setTimeout(() => {
        try {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch {}
      }, 220);
    };

    if (this.dom.questionInput) {
      this.dom.questionInput.addEventListener('focus', () => scrollInputIntoView(this.dom.questionInput));
    }
    if (this.dom.additionalContextInput) {
      this.dom.additionalContextInput.addEventListener('focus', () => scrollInputIntoView(this.dom.additionalContextInput));
    }

    // Unified Back Navigation handler (used by Android hardware back button & history popstate):
    // 1) Close open detail modal -> 2) Close open picker modal -> 3) Return from results/codex/archive to reading view
    this.handleHardwareBackButton = () => {
      if (this.dom.detailModal && this.dom.detailModal.classList.contains('active')) {
        this.closeDetailModal();
        return true;
      }
      if (this.dom.pickerModal && this.dom.pickerModal.classList.contains('active')) {
        this.closePickerModal();
        return true;
      }
      if (this.dom.resultsView && this.dom.resultsView.classList.contains('active')) {
        this.switchView('reading');
        return true;
      }
      const codexView = document.getElementById('view-codex');
      const archiveView = document.getElementById('view-archive');
      if ((codexView && codexView.classList.contains('active')) || (archiveView && archiveView.classList.contains('active'))) {
        this.switchView('reading');
        return true;
      }
      return false;
    };

    window.addEventListener('popstate', () => {
      this.handleHardwareBackButton();
    });

    // Capacitor App Plugin backButton listener if running inside Android Capacitor shell
    if (typeof window !== 'undefined' && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
      try {
        window.Capacitor.Plugins.App.addListener('backButton', ({ canGoBack }) => {
          const handled = this.handleHardwareBackButton();
          if (!handled && !canGoBack && window.Capacitor.Plugins.App.minimizeApp) {
            window.Capacitor.Plugins.App.minimizeApp();
          }
        });
      } catch {}
    }
  }

  /**
   * Persist working session state (entered question, additionalContext, explicitly selected spread, registered cards, order, orientations)
   * so closing & relaunching the app or rotating the screen restores the exact working state.
   * Never saves an automatic default 3-card spread if user hasn't entered or selected anything.
   */
  saveWorkingSessionState() {
    try {
      const q = (this.dom.questionInput && this.dom.questionInput.value) || '';
      const add = (this.dom.additionalContextInput && this.dom.additionalContextInput.value) || '';
      const spreadId = this.currentSpread ? this.currentSpread.id : null;
      const slotsData = this.selectedSlots.map(s => ({
        cardId: s.card ? s.card.CARD_ID : null,
        isReversed: Boolean(s.isReversed)
      }));

      const hasAnyData = q.trim().length > 0 || add.trim().length > 0 || spreadId !== null || slotsData.some(s => s.cardId !== null);
      if (!hasAnyData) {
        localStorage.removeItem('moonlit_working_session_v1');
        return;
      }

      const payload = {
        question: q,
        additionalContext: add,
        spreadId,
        customCardCount: this.customCardCount,
        slots: slotsData,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('moonlit_working_session_v1', JSON.stringify(payload));
    } catch (e) {}
  }

  clearWorkingSessionState() {
    try {
      localStorage.removeItem('moonlit_working_session_v1');
    } catch (e) {}
  }

  restoreWorkingSessionState() {
    try {
      const raw = localStorage.getItem('moonlit_working_session_v1');
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return false;

      const hasQuestion = typeof saved.question === 'string' && saved.question.trim().length > 0;
      const hasAdditional = typeof saved.additionalContext === 'string' && saved.additionalContext.trim().length > 0;
      const hasSpread = typeof saved.spreadId === 'string' && Boolean(SPREADS[saved.spreadId]);
      const hasCards = Array.isArray(saved.slots) && saved.slots.some(s => s && s.cardId);

      if (!hasQuestion && !hasAdditional && !hasSpread && !hasCards) {
        return false;
      }

      if (this.dom.questionInput && typeof saved.question === 'string') {
        this.dom.questionInput.value = saved.question;
      }
      if (this.dom.additionalContextInput && typeof saved.additionalContext === 'string') {
        this.dom.additionalContextInput.value = saved.additionalContext;
      }

      if (hasSpread) {
        const spreadDef = SPREADS[saved.spreadId];
        if (spreadDef.id === 'SPREAD_CUSTOM') {
          const count = saved.customCardCount || (Array.isArray(saved.slots) && saved.slots.length) || 1;
          this.customCardCount = count;
          if (this.dom.customCountPanel) this.dom.customCountPanel.style.display = 'block';
          this.dom.customCountBtns.forEach(btn => {
            btn.classList.toggle('active', parseInt(btn.dataset.count, 10) === count);
          });
          this.updateCustomPositions(count);
        } else {
          this.currentSpread = spreadDef;
        }
        const spreadEl = this.dom.spreadGrid && this.dom.spreadGrid.querySelector(`[data-spread-id="${saved.spreadId}"]`);
        if (spreadEl) {
          spreadEl.classList.add('active');
          spreadEl.setAttribute('aria-pressed', 'true');
        }
      } else {
        this.currentSpread = null;
        this.customCardCount = null;
      }

      if (Array.isArray(saved.slots) && saved.slots.length > 0) {
        this.selectedSlots = saved.slots.map(s => {
          const cardObj = s && s.cardId ? getCardById(s.cardId) : null;
          return {
            card: cardObj,
            isReversed: Boolean(s && s.isReversed),
            isFlipped: Boolean(cardObj)
          };
        });
      }

      this.updateSpreadToolbarUI();
      this.renderSlots();
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Compute a unique signature of the current inputs (question, additionalContext, spread, cards, order, orientations)
   */
  getInputSignature() {
    const q = (this.dom.questionInput && this.dom.questionInput.value.trim()) || '';
    const add = (this.dom.additionalContextInput && this.dom.additionalContextInput.value.trim()) || '';
    const spreadId = this.currentSpread ? this.currentSpread.id : 'FREE_NULL';
    const cardsSig = this.selectedSlots
      .filter(s => s.card !== null)
      .map((s, idx) => `${idx}:${s.card.CARD_ID}:${s.isReversed ? 'R' : 'U'}`)
      .join('|');
    return `${q}__${add}__${spreadId}__${cardsSig}`;
  }

  /**
   * Build the local reading object from current inputs
   */
  computeCurrentLocalReading() {
    const rawQuestion = (this.dom.questionInput && this.dom.questionInput.value.trim()) || '';
    const question = rawQuestion || '지금 나의 상황에서 가장 중요한 흐름과 마주해야 할 방향은 무엇인가요?';
    const additionalContext = (this.dom.additionalContextInput && this.dom.additionalContextInput.value.trim()) || '';

    const activeSlots = this.selectedSlots.filter(s => s.card !== null);
    const cards = activeSlots.map(s => s.card);
    const orientations = activeSlots.map(s => s.isReversed);
    const isFreePlacement = !this.currentSpread || this.currentSpread.id === 'SPREAD_CUSTOM' || this.currentSpread.isFree;

    return this.engine.generateReading({
      question,
      additionalContext,
      spread: this.currentSpread,
      cards,
      orientations,
      isFreePlacement
    });
  }

  /**
   * Requirement 7: 질문·카드·순서·정역방향·스프레드가 바뀌면 새 입력을 기준으로 로컬 해석을 다시 계산해.
   * 이전 입력의 결과를 현재 결과처럼 보여주지 마.
   */
  onInputChanged() {
    this.saveWorkingSessionState();
    this.updateCollapsibleSummaries();
    this.updateStepTracker();
    this.checkBeginReadingState();

    if (this.hasCompletedReadingInSession) {
      const currentSig = this.getInputSignature();
      if (this.isReadyToRead()) {
        if (currentSig !== this.lastReadingSignature) {
          this.currentReading = this.computeCurrentLocalReading();
          this.renderResults(this.currentReading);
          if (this.dom.staleBanner) {
            this.dom.staleBanner.style.display = 'flex';
          }
          if (this.dom.beginReadingBtn) {
            this.dom.beginReadingBtn.innerHTML = '<span>✦</span> 다시 해석하기 <span>✦</span>';
          }
          if (this.dom.mobileBeginReadingBtn) {
            this.dom.mobileBeginReadingBtn.textContent = '다시 해석하기';
          }
        } else {
          if (this.dom.staleBanner) {
            this.dom.staleBanner.style.display = 'none';
          }
        }
      } else {
        // Inputs are incomplete after removing cards -> clear old result so stale result is never shown as current
        this.currentReading = null;
        if (this.dom.resultsContainer) {
          this.dom.resultsContainer.innerHTML = '';
        }
        if (this.dom.staleBanner) {
          this.dom.staleBanner.style.display = 'none';
        }
      }
    }
  }

  setStep1Collapsed(collapsed) {
    this.isStep1Collapsed = Boolean(collapsed);
    if (this.dom.step1BodyWrap) {
      this.dom.step1BodyWrap.style.display = this.isStep1Collapsed ? 'none' : 'block';
    }
    if (this.dom.step1SummaryBar) {
      this.dom.step1SummaryBar.style.display = this.isStep1Collapsed ? 'flex' : 'none';
    }
    if (this.dom.toggleStep1Btn) {
      this.dom.toggleStep1Btn.textContent = this.isStep1Collapsed ? '펼치기 ▾' : '접기 ▴';
      this.dom.toggleStep1Btn.setAttribute('aria-expanded', String(!this.isStep1Collapsed));
    }
    if (this.dom.panelStep1) {
      this.dom.panelStep1.classList.toggle('is-collapsed', this.isStep1Collapsed);
    }
    this.updateCollapsibleSummaries();
  }

  setStep2Collapsed(collapsed) {
    this.isStep2Collapsed = Boolean(collapsed);
    if (this.dom.step2BodyWrap) {
      this.dom.step2BodyWrap.style.display = this.isStep2Collapsed ? 'none' : 'block';
    }
    if (this.dom.step2SummaryBar) {
      this.dom.step2SummaryBar.style.display = this.isStep2Collapsed ? 'flex' : 'none';
    }
    if (this.dom.toggleStep2Btn) {
      this.dom.toggleStep2Btn.textContent = this.isStep2Collapsed ? '펼치기 ▾' : '접기 ▴';
      this.dom.toggleStep2Btn.setAttribute('aria-expanded', String(!this.isStep2Collapsed));
    }
    if (this.dom.panelStep2) {
      this.dom.panelStep2.classList.toggle('is-collapsed', this.isStep2Collapsed);
    }
    this.updateCollapsibleSummaries();
  }

  updateCollapsibleSummaries() {
    if (this.dom.step1SummaryText) {
      const q = (this.dom.questionInput && this.dom.questionInput.value.trim()) || '';
      const add = (this.dom.additionalContextInput && this.dom.additionalContextInput.value.trim()) || '';
      if (q) {
        this.dom.step1SummaryText.textContent = add ? `"${q}" (${add})` : `"${q}"`;
      } else {
        this.dom.step1SummaryText.textContent = '질문 미입력 (기본 흐름 질문으로 해석)';
      }
    }
    if (this.dom.step2SummaryText) {
      const filledCount = this.selectedSlots.filter(s => s.card !== null).length;
      if (this.currentSpread) {
        this.dom.step2SummaryText.textContent = `${this.currentSpread.name} (${this.currentSpread.count}장)`;
      } else {
        this.dom.step2SummaryText.textContent = filledCount > 0
          ? `미선택 · 자유 배열 (${filledCount}장 등록됨)`
          : '미선택 (자유 배열 가능)';
      }
    }
    if (this.dom.summaryDeselectSpreadBtn) {
      this.dom.summaryDeselectSpreadBtn.style.display = this.currentSpread ? 'inline-flex' : 'none';
    }
  }

  switchView(viewName) {
    this.dom.views.forEach(v => v.classList.remove('active'));
    this.dom.navBtns.forEach(b => b.classList.remove('active'));

    const targetSection = document.getElementById(`view-${viewName}`);
    const targetNav = Array.from(this.dom.navBtns).find(b => b.dataset.view === viewName);

    if (targetSection) targetSection.classList.add('active');
    if (targetNav) targetNav.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'archive') {
      this.loadArchive();
    }
    if (viewName === 'reading') {
      this.updateStepTracker();
    }
  }

  // ==================== STEP PROGRESS TRACKER ====================
  updateStepTracker(isResultsActive = false) {
    if (!this.dom.stepTrackerItems[1]) return;

    const hasQuestion = Boolean(this.dom.questionInput && this.dom.questionInput.value.trim().length > 0);
    const hasSpread = Boolean(this.currentSpread !== null);
    const filledCards = this.selectedSlots.filter(s => s.card !== null);
    const allSlotsFilled = this.isReadyToRead();

    // Step 1: Question
    const s1 = this.dom.stepTrackerItems[1];
    if (hasQuestion) {
      s1.className = 'step-track-item completed';
      s1.querySelector('.step-indicator').textContent = '✓';
    } else {
      s1.className = 'step-track-item active';
      s1.querySelector('.step-indicator').textContent = '●';
    }

    // Step 2: Spread Selection
    const s2 = this.dom.stepTrackerItems[2];
    if (hasSpread) {
      s2.className = 'step-track-item completed';
      s2.querySelector('.step-indicator').textContent = '✓';
      s2.querySelector('.step-label').textContent = `STEP 02 ${this.currentSpread.name}`;
    } else if (filledCards.length > 0) {
      s2.className = 'step-track-item completed';
      s2.querySelector('.step-indicator').textContent = '✓';
      s2.querySelector('.step-label').textContent = `STEP 02 자유 배열 (${filledCards.length}장)`;
    } else {
      s2.className = 'step-track-item';
      s2.querySelector('.step-indicator').textContent = '○';
      s2.querySelector('.step-label').textContent = 'STEP 02 스프레드 선택';
    }

    // Step 3: Card Registration
    const s3 = this.dom.stepTrackerItems[3];
    if (allSlotsFilled) {
      s3.className = 'step-track-item completed';
      s3.querySelector('.step-indicator').textContent = '✓';
    } else if (hasQuestion || hasSpread || this.selectedSlots.length > 0) {
      s3.className = 'step-track-item active';
      s3.querySelector('.step-indicator').textContent = '●';
    } else {
      s3.className = 'step-track-item';
      s3.querySelector('.step-indicator').textContent = '○';
    }

    // Step 4: Reading
    const s4 = this.dom.stepTrackerItems[4];
    if (isResultsActive) {
      s4.className = 'step-track-item active';
      s4.querySelector('.step-indicator').textContent = '●';
    } else if (this.currentReading) {
      s4.className = 'step-track-item completed';
      s4.querySelector('.step-indicator').textContent = '✓';
    } else {
      s4.className = 'step-track-item';
      s4.querySelector('.step-indicator').textContent = '○';
    }
  }

  // ==================== SPREADS & SLOTS ====================
  bindSpreadCards() {
    if (!this.dom.spreadGrid) return;
    const cards = this.dom.spreadGrid.querySelectorAll('.spread-card');

    cards.forEach(cardEl => {
      const handleSelect = () => {
        const spreadId = cardEl.dataset.spreadId;
        const spreadDef = SPREADS[spreadId];
        if (!spreadDef) return;

        // Clicking an already active spread card toggles it off (deselects)
        if (this.currentSpread && this.currentSpread.id === spreadId) {
          this.deselectSpread();
          return;
        }
        this.selectSpread(spreadDef, cardEl);
      };

      cardEl.addEventListener('click', handleSelect);
      cardEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSelect();
        }
      });
    });
  }

  updateSpreadToolbarUI() {
    if (!this.dom.spreadStatus || !this.dom.deselectSpreadBtn) return;
    if (this.currentSpread) {
      this.dom.spreadStatus.textContent = `선택됨: ${this.currentSpread.name}`;
      this.dom.spreadStatus.classList.add('is-selected');
      this.dom.deselectSpreadBtn.style.display = 'inline-flex';
    } else {
      const filledCount = this.selectedSlots.filter(s => s.card !== null).length;
      this.dom.spreadStatus.textContent = filledCount > 0
        ? `현재 상태: 미선택 · 자유 배열 (${filledCount}장 등록됨)`
        : '현재 상태: 미선택 (배열법 선택 또는 아래에서 자유 카드 추가)';
      this.dom.spreadStatus.classList.remove('is-selected');
      this.dom.deselectSpreadBtn.style.display = 'none';
    }
  }

  hideMismatchBanner() {
    if (this.dom.mismatchBanner) {
      this.dom.mismatchBanner.style.display = 'none';
    }
  }

  /**
   * Select a spread. Never silently delete already registered cards!
   */
  selectSpread(spreadDef, cardElement) {
    ambientSound.playSpreadAndModalSwish();
    this.hideMismatchBanner();

    const allCards = this.dom.spreadGrid.querySelectorAll('.spread-card');
    allCards.forEach(c => {
      c.classList.remove('active');
      c.setAttribute('aria-pressed', 'false');
    });
    if (cardElement) {
      cardElement.classList.add('active');
      cardElement.setAttribute('aria-pressed', 'true');
    }

    if (spreadDef.id === 'SPREAD_CUSTOM') {
      if (this.dom.customCountPanel) {
        this.dom.customCountPanel.style.display = 'block';
      }
      const existingFilled = this.selectedSlots.filter(s => s.card !== null);
      const targetCount = this.customCardCount || (existingFilled.length > 0 ? existingFilled.length : 1);
      this.customCardCount = targetCount;
      this.dom.customCountBtns.forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.count, 10) === targetCount);
      });
      this.updateCustomPositions(targetCount);
      this.applyTargetSlotCount(targetCount);
    } else {
      if (this.dom.customCountPanel) {
        this.dom.customCountPanel.style.display = 'none';
      }
      this.currentSpread = spreadDef;
      this.applyTargetSlotCount(spreadDef.count);
    }

    this.updateSpreadToolbarUI();
    this.onInputChanged();
  }

  /**
   * Deselect current spread back to null.
   * Preserves any registered cards as Free Placement ('첫 번째 카드, 두 번째 카드...') without silently deleting them!
   */
  deselectSpread() {
    ambientSound.playSpreadAndModalSwish();
    this.hideMismatchBanner();
    this.currentSpread = null;
    this.customCardCount = null;

    if (this.dom.spreadGrid) {
      this.dom.spreadGrid.querySelectorAll('.spread-card').forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-pressed', 'false');
      });
    }
    if (this.dom.customCountBtns) {
      this.dom.customCountBtns.forEach(b => b.classList.remove('active'));
    }
    if (this.dom.customCountPanel) {
      this.dom.customCountPanel.style.display = 'none';
    }

    const filledSlots = this.selectedSlots.filter(s => s.card !== null);
    this.selectedSlots = filledSlots;

    this.updateSpreadToolbarUI();
    this.renderSlots();
    this.onInputChanged();
  }

  /**
   * Adjust slots to targetCount WITHOUT silently deleting already registered cards.
   */
  applyTargetSlotCount(targetCount) {
    const filledSlots = this.selectedSlots.filter(s => s.card !== null);

    if (filledSlots.length > targetCount) {
      this.selectedSlots = filledSlots;
      this.showMismatchNotice(filledSlots.length, targetCount);
    } else {
      const nextSlots = [...filledSlots];
      while (nextSlots.length < targetCount) {
        nextSlots.push({
          card: null,
          isReversed: false,
          isFlipped: false
        });
      }
      this.selectedSlots = nextSlots;
    }

    this.renderSlots();
  }

  showMismatchNotice(registeredCount, targetCount) {
    if (!this.dom.mismatchBanner || !this.dom.mismatchText || !this.dom.mismatchActions) return;
    const spreadName = this.currentSpread ? this.currentSpread.name : `${targetCount}장 배열`;
    this.dom.mismatchText.innerHTML = `
      <strong>⚠ 카드 수 불일치 안내:</strong> 현재 등록된 실물 카드는 <strong>${registeredCount}장</strong>이지만, 새로 선택하신 <strong>‘${escapeHtml(spreadName)}’</strong>은(는) <strong>${targetCount}장</strong> 배열입니다. 이미 입력하신 카드를 보호하기 위해 자동 삭제하지 않았습니다. 아래에서 정리 방식을 선택해 주세요.
    `;
    this.dom.mismatchActions.innerHTML = '';

    const keepFreeBtn = document.createElement('button');
    keepFreeBtn.type = 'button';
    keepFreeBtn.className = 'gold-pill-btn';
    keepFreeBtn.textContent = `${registeredCount}장 모두 유지 (자유 배열로 전환)`;
    keepFreeBtn.addEventListener('click', () => {
      ambientSound.playSoftTick();
      this.deselectSpread();
    });

    const trimBtn = document.createElement('button');
    trimBtn.type = 'button';
    trimBtn.className = 'aux-btn';
    trimBtn.textContent = `앞의 ${targetCount}장만 남기고 정리`;
    trimBtn.addEventListener('click', () => {
      ambientSound.playCardFlipSound();
      this.selectedSlots = this.selectedSlots.slice(0, targetCount);
      this.hideMismatchBanner();
      this.renderSlots();
      this.onInputChanged();
    });

    this.dom.mismatchActions.appendChild(keepFreeBtn);
    this.dom.mismatchActions.appendChild(trimBtn);
    this.dom.mismatchBanner.style.display = 'flex';
  }

  setCustomCardCount(count) {
    this.hideMismatchBanner();
    this.customCardCount = count;

    this.dom.customCountBtns.forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.count, 10) === count);
    });

    this.updateCustomPositions(count);
    this.applyTargetSlotCount(count);
    this.updateSpreadToolbarUI();
    this.onInputChanged();
  }

  updateCustomPositions(count) {
    SPREADS.SPREAD_CUSTOM.count = count;
    SPREADS.SPREAD_CUSTOM.positions = Array.from({ length: count }, (_, i) => ({
      index: i + 1,
      name: getOrdinalCardName(i),
      desc: `자유 배열 ${getOrdinalCardName(i)}`
    }));
    this.currentSpread = SPREADS.SPREAD_CUSTOM;
  }

  handleAddCardDirectly() {
    const emptyIdx = this.selectedSlots.findIndex(s => s.card === null);
    if (emptyIdx !== -1) {
      this.openPickerModal(emptyIdx, 'SLOT');
      return;
    }
    if (this.selectedSlots.length >= 10) {
      alert('실물 카드는 최대 10장까지 등록할 수 있습니다.');
      return;
    }
    this.openPickerModal(this.selectedSlots.length, 'ADD_FREE');
  }

  getSlotPositionInfo(index) {
    const isFree = !this.currentSpread || this.currentSpread.id === 'SPREAD_CUSTOM' || this.currentSpread.isFree;
    if (!isFree && this.currentSpread && this.currentSpread.positions && this.currentSpread.positions[index]) {
      return this.currentSpread.positions[index];
    }
    return {
      index: index + 1,
      name: getOrdinalCardName(index),
      desc: `자유 배열 · ${getOrdinalCardName(index)}`
    };
  }

  /**
   * Move card order left (-1) or right (+1)
   */
  moveCardSlot(index, delta) {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= this.selectedSlots.length) return;
    ambientSound.playCardFlipSound();
    const temp = this.selectedSlots[index];
    this.selectedSlots[index] = this.selectedSlots[targetIdx];
    this.selectedSlots[targetIdx] = temp;
    this.renderSlots();
    this.onInputChanged();
  }

  renderSlots() {
    if (!this.dom.slotsContainer) return;
    this.dom.slotsContainer.innerHTML = '';

    // Case 1: No spread selected AND no cards added yet -> Do NOT auto-create 3 empty slots! Show guidance banner.
    if (this.currentSpread === null && this.selectedSlots.length === 0) {
      const emptyGuide = document.createElement('div');
      emptyGuide.className = 'empty-spread-guide-box';
      emptyGuide.innerHTML = `
        <div class="empty-guide-icon">🂠</div>
        <div class="empty-guide-title">아직 선택된 배열법이나 등록된 실물 카드가 없습니다</div>
        <p class="empty-guide-desc">
          위의 <strong>STEP 02에서 스프레드 배열법을 선택</strong>하시거나,<br>
          특정 배열법 없이 뽑은 순서대로 해석받으시려면 아래 버튼을 눌러 <strong>실물 카드를 직접 추가(자유 배열)</strong>해 주세요.
        </p>
        <div class="empty-guide-actions">
          <button type="button" class="gold-pill-btn" id="guide-add-card-btn">
            <span>＋</span> 실물 카드 직접 추가 (자유 배열)
          </button>
        </div>
      `;
      this.dom.slotsContainer.appendChild(emptyGuide);
      const guideAddBtn = document.getElementById('guide-add-card-btn');
      if (guideAddBtn) {
        guideAddBtn.addEventListener('click', () => {
          ambientSound.playSoftTick();
          this.handleAddCardDirectly();
        });
      }
      this.checkBeginReadingState();
      return;
    }

    const ready = this.isReadyToRead();
    if (ready) {
      const banner = document.createElement('div');
      banner.className = 'all-cards-ready-banner';
      const modeLabel = (!this.currentSpread || this.currentSpread.id === 'SPREAD_CUSTOM')
        ? `자유 배열 (${this.selectedSlots.length}장)`
        : `${this.currentSpread.name}`;
      banner.innerHTML = `
        <span class="ready-sparkle">✦</span>
        <span><strong>${escapeHtml(modeLabel)}</strong> 실물 카드가 모두 준비되었습니다. 아래 버튼을 눌러 해석을 확인하세요.</span>
        <span class="ready-sparkle">✦</span>
      `;
      this.dom.slotsContainer.appendChild(banner);
    }

    const grid = document.createElement('div');
    grid.className = `slots-cards-flex-grid slots-count-${this.selectedSlots.length}`;

    this.selectedSlots.forEach((slot, index) => {
      const posDef = this.getSlotPositionInfo(index);
      const wrap = document.createElement('div');
      wrap.className = `card-slot-wrap ${slot.card ? 'slot-is-filled' : 'slot-is-empty'}`;

      // 1. Position Title Tag (과거/현재/미래 등 위치 이름)
      const posTag = document.createElement('div');
      posTag.className = 'slot-position-tag';
      posTag.textContent = posDef.name;
      wrap.appendChild(posTag);

      // 2. Card Slot Architecture: Wrapper (perspective) -> 3D Flipper (rotateY) -> Faces (backface-visibility: hidden)
      const wrapper = document.createElement('div');
      wrapper.className = `card-slot-wrapper ${slot.card ? 'has-card' : 'is-empty-slot'}`;
      wrapper.id = `slot-flipper-${index}`;
      wrapper.title = slot.card ? '클릭하여 다른 실물 카드로 변경' : '클릭하여 78장 서첩에서 실물 카드 선택';

      const inner = document.createElement('div');
      inner.className = `card-slot-3d ${slot.card ? 'is-flipped' : ''}`;
      inner.id = `slot-inner-${index}`;

      // (A) BACK FACE: Latest official card back (100% visible, no dark overlay covering the artwork!)
      const faceBack = document.createElement('div');
      faceBack.className = 'card-slot-face slot-face-back';
      faceBack.innerHTML = renderCardBackSVG('100%', '100%');

      // (B) FRONT FACE: Revealed LETUL_TAROT card artwork + upright text
      const faceFront = document.createElement('div');
      faceFront.className = 'card-slot-face slot-face-front';
      if (slot.card) {
        faceFront.innerHTML = renderCardSVG(slot.card, slot.isReversed, { width: '100%', height: '100%' });
      }

      inner.appendChild(faceBack);
      inner.appendChild(faceFront);
      wrapper.appendChild(inner);

      wrapper.addEventListener('click', () => {
        this.openPickerModal(index, 'SLOT');
      });

      wrap.appendChild(wrapper);

      // 3. Selected Card Name (or clean action button for empty slots — no duplicate redundant text!)
      if (slot.card) {
        const shortName = slot.card.NAME_SHORT_KO || slot.card.NAME_KO;
        const cardTitleBtn = document.createElement('button');
        cardTitleBtn.type = 'button';
        cardTitleBtn.className = `slot-card-title-badge ${slot.isReversed ? 'reversed' : 'upright'}`;
        cardTitleBtn.title = '클릭하여 다른 실물 카드로 변경';
        cardTitleBtn.innerHTML = `<span class="slot-card-name-ko">${escapeHtml(shortName)}</span>`;
        cardTitleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openPickerModal(index, 'SLOT');
        });
        wrap.appendChild(cardTitleBtn);

        // 4. Upright / Reversed Status & Toggle + Order / Delete Controls
        const controls = document.createElement('div');
        controls.className = 'slot-controls';

        // Primary toggle button: Upright / Reversed
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = `slot-btn slot-dir-toggle-btn ${slot.isReversed ? 'reversed' : 'upright'}`;
        toggleBtn.innerHTML = slot.isReversed ? '↺ 역방향' : '↻ 정방향';
        toggleBtn.title = '정방향 / 역방향 전환';
        toggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          slot.isReversed = !slot.isReversed;
          ambientSound.playCardFlipSound();
          this.renderSlots();
          this.onInputChanged();
        });
        controls.appendChild(toggleBtn);

        // Secondary action row: Change / Order (◀ ▶) / Delete (✕) separated so delete isn't accidentally tapped
        const subRow = document.createElement('div');
        subRow.className = 'slot-controls-sub-row';

        if (this.selectedSlots.length > 1) {
          const moveLeftBtn = document.createElement('button');
          moveLeftBtn.type = 'button';
          moveLeftBtn.className = 'slot-btn slot-icon-btn slot-order-btn';
          moveLeftBtn.innerHTML = '◀';
          moveLeftBtn.disabled = index === 0;
          moveLeftBtn.title = '순서 앞으로 이동';
          moveLeftBtn.setAttribute('aria-label', '순서 앞으로 이동');
          moveLeftBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.moveCardSlot(index, -1);
          });

          const moveRightBtn = document.createElement('button');
          moveRightBtn.type = 'button';
          moveRightBtn.className = 'slot-btn slot-icon-btn slot-order-btn';
          moveRightBtn.innerHTML = '▶';
          moveRightBtn.disabled = index === this.selectedSlots.length - 1;
          moveRightBtn.title = '순서 뒤로 이동';
          moveRightBtn.setAttribute('aria-label', '순서 뒤로 이동');
          moveRightBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.moveCardSlot(index, 1);
          });

          subRow.appendChild(moveLeftBtn);
          subRow.appendChild(moveRightBtn);
        }

        // Change card button
        const changeBtn = document.createElement('button');
        changeBtn.type = 'button';
        changeBtn.className = 'slot-btn slot-sub-change-btn';
        changeBtn.innerHTML = '변경';
        changeBtn.title = '다른 실물 카드로 변경';
        changeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openPickerModal(index, 'SLOT');
        });
        subRow.appendChild(changeBtn);

        // Delete / remove button (separated at right end)
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'slot-btn slot-icon-btn danger';
        removeBtn.innerHTML = '✕';
        removeBtn.title = '이 카드 제거';
        removeBtn.setAttribute('aria-label', '이 카드 제거');
        removeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.removeCardAtSlot(index);
        });
        subRow.appendChild(removeBtn);

        controls.appendChild(subRow);
        wrap.appendChild(controls);
      } else {
        const emptyControls = document.createElement('div');
        emptyControls.className = 'slot-empty-outside-controls';

        const pickBtn = document.createElement('button');
        pickBtn.type = 'button';
        pickBtn.className = 'slot-btn slot-register-btn';
        pickBtn.innerHTML = '＋ 카드 선택';
        pickBtn.title = '78장 서첩에서 실물 카드 선택';
        pickBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openPickerModal(index, 'SLOT');
        });

        emptyControls.appendChild(pickBtn);
        wrap.appendChild(emptyControls);
      }

      grid.appendChild(wrap);
    });

    // If in Free Placement mode (or custom spread) and < 10 cards, show a "+ 카드 추가" card tile
    const isFreeOrCustom = !this.currentSpread || this.currentSpread.id === 'SPREAD_CUSTOM';
    if (isFreeOrCustom && this.selectedSlots.length > 0 && this.selectedSlots.length < 10) {
      const addTile = document.createElement('button');
      addTile.type = 'button';
      addTile.className = 'free-add-slot-tile';
      addTile.innerHTML = `
        <div class="add-slot-plus">＋</div>
        <div class="add-slot-label">${getOrdinalCardName(this.selectedSlots.length)} 추가</div>
        <div class="add-slot-sub">자유 배열 카드 등록</div>
      `;
      addTile.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.openPickerModal(this.selectedSlots.length, 'ADD_FREE');
      });
      grid.appendChild(addTile);
    }

    this.dom.slotsContainer.appendChild(grid);
    this.checkBeginReadingState();
  }

  removeCardAtSlot(index) {
    ambientSound.playCardFlipSound();
    if (!this.currentSpread) {
      this.selectedSlots.splice(index, 1);
    } else if (this.currentSpread.id === 'SPREAD_CUSTOM' && this.selectedSlots.length > (this.customCardCount || 1)) {
      this.selectedSlots.splice(index, 1);
    } else if (this.currentSpread && this.selectedSlots.length > this.currentSpread.count) {
      this.selectedSlots.splice(index, 1);
      if (this.selectedSlots.length <= this.currentSpread.count) {
        this.hideMismatchBanner();
      }
    } else if (this.selectedSlots[index]) {
      this.selectedSlots[index].card = null;
      this.selectedSlots[index].isReversed = false;
      this.selectedSlots[index].isFlipped = false;
    }
    this.updateSpreadToolbarUI();
    this.renderSlots();
    this.onInputChanged();
  }

  isReadyToRead() {
    if (this.selectedSlots.length === 0) return false;
    const filledCount = this.selectedSlots.filter(s => s.card !== null).length;
    if (filledCount === 0) return false;

    if (this.currentSpread && this.currentSpread.id !== 'SPREAD_CUSTOM') {
      return this.selectedSlots.length === this.currentSpread.count && filledCount === this.currentSpread.count;
    }
    return filledCount === this.selectedSlots.length;
  }

  checkBeginReadingState() {
    const isReady = this.isReadyToRead() && !this.isReadingInProgress;
    if (this.dom.beginReadingBtn) {
      this.dom.beginReadingBtn.disabled = !isReady;
      this.dom.beginReadingBtn.classList.toggle('ready-pulse', isReady);
    }
    if (this.dom.mobileBeginReadingBtn) {
      this.dom.mobileBeginReadingBtn.disabled = !isReady;
      this.dom.mobileBeginReadingBtn.classList.toggle('ready-pulse', isReady);
    }

    const filledCount = this.selectedSlots.filter(s => s.card !== null).length;
    const totalCount = this.currentSpread
      ? this.currentSpread.count
      : this.selectedSlots.length;

    let countText = '0장 등록';
    let reasonText = '배열법 선택 또는 카드 추가';
    let desktopHintText = '카드를 등록하면 해석 버튼이 활성화됩니다';

    if (this.currentSpread) {
      countText = `${filledCount}/${totalCount}장 등록 (${this.currentSpread.name})`;
      if (filledCount === totalCount && totalCount > 0) {
        reasonText = '모든 카드가 준비되었습니다 · 해석 가능';
        desktopHintText = `${this.currentSpread.name} (${filledCount}/${totalCount}장) 등록 완료`;
      } else {
        const remaining = Math.max(0, totalCount - filledCount);
        reasonText = `${remaining}장 더 선택해 주세요`;
        desktopHintText = `${this.currentSpread.name}: ${filledCount}/${totalCount}장 등록됨 (${remaining}장 더 선택 필요)`;
      }
    } else {
      if (filledCount > 0) {
        countText = `자유 배열 · ${filledCount}장 등록됨`;
        reasonText = '해석 준비 완료 (카드를 더 추가할 수도 있습니다)';
        desktopHintText = `자유 배열 (${filledCount}장 등록 완료)`;
      } else {
        countText = '0장 등록 · 미선택';
        reasonText = '배열법을 선택하거나 카드를 1장 이상 추가해 주세요';
        desktopHintText = '스프레드를 선택하거나 실물 카드를 1장 이상 직접 추가하면 해석 버튼이 활성화됩니다';
      }
    }

    if (this.dom.mobileStickyCountText) {
      this.dom.mobileStickyCountText.textContent = countText;
    }
    if (this.dom.mobileStickyReasonText) {
      this.dom.mobileStickyReasonText.textContent = reasonText;
    }
    if (this.dom.readingBtnStatusHint) {
      this.dom.readingBtnStatusHint.textContent = desktopHintText;
    }
  }

  clearAllSlots() {
    ambientSound.playCardFlipSound();
    this.hideMismatchBanner();
    if (!this.currentSpread) {
      this.selectedSlots = [];
    } else {
      this.selectedSlots = Array.from({ length: this.currentSpread.count }, () => ({
        card: null,
        isReversed: false,
        isFlipped: false
      }));
    }
    this.updateSpreadToolbarUI();
    this.renderSlots();
    this.onInputChanged();
  }

  /**
   * '새 상담' or '전체 초기화': resets question, spread (to null/unselected), slots (to empty), and current reading
   */
  resetEntireSession() {
    this.revealRunId++;
    this.clearWorkingSessionState();
    this.hideMismatchBanner();
    this.currentSpread = null;
    this.customCardCount = null;
    this.selectedSlots = [];
    this.currentReading = null;
    this.lastReadingSignature = null;
    this.hasCompletedReadingInSession = false;
    this.isReadingInProgress = false;

    if (this.dom.questionInput) this.dom.questionInput.value = '';
    if (this.dom.additionalContextInput) this.dom.additionalContextInput.value = '';
    if (this.dom.staleBanner) this.dom.staleBanner.style.display = 'none';
    if (this.dom.beginReadingBtn) {
      this.dom.beginReadingBtn.innerHTML = '<span>✦</span> 카드 해석 보기 <span>✦</span>';
    }
    if (this.dom.mobileBeginReadingBtn) {
      this.dom.mobileBeginReadingBtn.textContent = '카드 해석 보기';
    }

    this.setStep1Collapsed(false);
    this.setStep2Collapsed(false);
    this.ensureNoDefaultSpreadInDom();
    this.renderSlots();
    this.updateCollapsibleSummaries();
    this.switchView('reading');
  }

  lockBackgroundScroll() {
    if (!document.body.classList.contains('modal-open')) {
      this.savedScrollY = window.scrollY || window.pageYOffset || 0;
      document.body.classList.add('modal-open');
    }
  }

  unlockBackgroundScrollIfNoModal() {
    const pickerOpen = this.dom.pickerModal && this.dom.pickerModal.classList.contains('active');
    const detailOpen = this.dom.detailModal && this.dom.detailModal.classList.contains('active');
    if (!pickerOpen && !detailOpen && document.body.classList.contains('modal-open')) {
      document.body.classList.remove('modal-open');
      window.scrollTo({ top: this.savedScrollY || 0, behavior: 'instant' });
    }
  }

  // ==================== CARD PICKER MODAL ====================
  openPickerModal(slotIndex, mode = 'SLOT') {
    ambientSound.playSpreadAndModalSwish();
    this.lockBackgroundScroll();
    this.activeSlotIndex = slotIndex;
    this.pickerMode = mode;
    this.searchQuery = '';
    if (this.dom.pickerSearch) this.dom.pickerSearch.value = '';
    this.cardFilter = 'ALL';
    this.dom.pickerTabs.forEach(t => t.classList.toggle('active', t.dataset.filter === 'ALL'));

    const posInfo = this.getSlotPositionInfo(slotIndex);
    if (this.dom.pickerSubtitle) {
      this.dom.pickerSubtitle.textContent = `[${posInfo.name}] 자리에 등록할 실물 카드를 검색하거나 분류에서 선택하세요.`;
    }

    this.renderPickerCards();
    this.dom.pickerModal.classList.add('active');
    // Only auto-focus search on desktop so mobile soft keyboard doesn't immediately cover the 3-column card grid
    if (window.innerWidth > 768) {
      setTimeout(() => {
        if (this.dom.pickerSearch) this.dom.pickerSearch.focus();
      }, 60);
    }
  }

  closePickerModal() {
    if (this.dom.pickerModal && this.dom.pickerModal.classList.contains('active')) {
      ambientSound.playSpreadAndModalSwish();
      this.dom.pickerModal.classList.remove('active');
      this.unlockBackgroundScrollIfNoModal();
    }
  }

  matchesCardQuery(card, q) {
    if (!q) return true;
    const haystacks = [
      card.NAME,
      card.NAME_KO,
      card.NAME_SHORT_KO || '',
      card.CARD_ID,
      card.LETUL_ID || '',
      card.UPRIGHT_SUMMARY || '',
      card.REVERSED_SUMMARY || '',
      ...(card.ALIASES || []),
      ...(card.UPRIGHT_KEYWORDS || []),
      ...(card.REVERSED_KEYWORDS || [])
    ];
    return haystacks.some(h => String(h).toLowerCase().includes(q));
  }

  renderPickerCards() {
    if (!this.dom.pickerGrid) return;
    this.dom.pickerGrid.innerHTML = '';

    let list = TAROT_DATABASE;

    if (this.cardFilter === 'MAJOR') {
      list = list.filter(c => c.ARCANA === 'MAJOR');
    } else if (['WANDS', 'CUPS', 'SWORDS', 'PENTACLES'].includes(this.cardFilter)) {
      list = list.filter(c => c.SUIT === this.cardFilter);
    }

    if (this.searchQuery) {
      list = list.filter(c => this.matchesCardQuery(c, this.searchQuery));
    }

    const usedIds = new Set(
      this.selectedSlots
        .map((s, idx) => (idx !== this.activeSlotIndex && s.card ? s.card.CARD_ID : null))
        .filter(Boolean)
    );

    list.forEach(card => {
      const isAlreadyUsed = usedIds.has(card.CARD_ID);
      const item = document.createElement('button');
      item.type = 'button';
      item.className = `picker-card-item ${isAlreadyUsed ? 'already-selected' : ''}`;
      item.innerHTML = `
        <div class="picker-thumb-wrap">
          ${renderCardSVG(card, false, { width: '100%', height: '100%' })}
          ${isAlreadyUsed ? '<span class="picker-used-badge">등록됨</span>' : ''}
        </div>
        <div class="picker-card-title">${escapeHtml(card.NAME_KO)}</div>
        <div class="picker-card-sub">${escapeHtml(card.NAME)}</div>
      `;
      item.addEventListener('click', () => {
        if (isAlreadyUsed) {
          alert(`‘${card.NAME_KO}’ 카드는 이미 다른 자리에 등록되어 있습니다. 실제 덱에서 뽑으신 다른 카드를 선택하거나 기존 자리의 카드를 먼저 변경해 주세요.`);
          return;
        }
        this.selectCardForSlot(card);
      });
      this.dom.pickerGrid.appendChild(item);
    });
  }

  selectCardForSlot(card) {
    ambientSound.playCardFlipSound();
    const slotIdx = this.activeSlotIndex;

    if (this.pickerMode === 'ADD_FREE' || !this.selectedSlots[slotIdx]) {
      this.selectedSlots.push({
        card,
        isReversed: false,
        isFlipped: true
      });
      if (this.currentSpread && this.currentSpread.id === 'SPREAD_CUSTOM') {
        this.customCardCount = this.selectedSlots.length;
        this.updateCustomPositions(this.customCardCount);
        this.dom.customCountBtns.forEach(btn => {
          btn.classList.toggle('active', parseInt(btn.dataset.count, 10) === this.customCardCount);
        });
      }
    } else {
      this.selectedSlots[slotIdx].card = card;
      this.selectedSlots[slotIdx].isFlipped = true;
    }

    this.dom.pickerModal.classList.remove('active');
    this.unlockBackgroundScrollIfNoModal();
    this.updateSpreadToolbarUI();
    this.renderSlots();
    this.onInputChanged();
  }

  /**
   * Wait for card back and front images inside a container to finish loading before starting 3D flip
   */
  async waitForImagesReady(container) {
    if (!container) return;
    const imgs = Array.from(container.querySelectorAll('img'));
    if (imgs.length === 0) return;

    await Promise.all(
      imgs.map(img => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise(resolve => {
          const done = () => {
            img.removeEventListener('load', done);
            img.removeEventListener('error', done);
            resolve();
          };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          setTimeout(done, 800);
        });
      })
    );
  }

  // ==================== LOCAL READING RITUAL & ENGINE ====================
  async startReadingRitual() {
    if (this.isReadingInProgress || !this.isReadyToRead()) return;

    const currentRunId = ++this.revealRunId;
    this.isReadingInProgress = true;
    this.checkBeginReadingState();

    // Switch to Ritual Loading View
    this.dom.views.forEach(v => v.classList.remove('active'));
    this.dom.ritualView.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Generate 100% local reading from current inputs
    const reading = this.computeCurrentLocalReading();

    // Atmospheric Singing Bowl loading steps
    const steps = [
      '질문의 핵심을 파악하고 등록하신 카드의 자리를 살피는 중입니다...',
      '각 카드가 당신의 질문에 건네는 직관적인 답을 읽고 있습니다...',
      '카드 사이의 연결과 정·역방향의 흐름을 분석하고 있습니다...',
      '원소의 조화와 현실적인 조언을 하나의 이야기로 엮고 있습니다...'
    ];

    const bowlFreqs = [293.66, 349.23, 392.00, 440.00];

    for (let i = 0; i < steps.length; i++) {
      if (currentRunId !== this.revealRunId) return;
      if (this.dom.ritualText) this.dom.ritualText.textContent = steps[i];
      ambientSound.playSingingBowl(bowlFreqs[i % bowlFreqs.length]);
      await new Promise(r => setTimeout(r, 420));
    }

    if (currentRunId !== this.revealRunId) return;

    this.currentReading = reading;
    this.lastReadingSignature = this.getInputSignature();
    this.hasCompletedReadingInSession = true;
    this.isReadingInProgress = false;

    if (this.dom.staleBanner) {
      this.dom.staleBanner.style.display = 'none';
    }
    if (this.dom.beginReadingBtn) {
      this.dom.beginReadingBtn.innerHTML = '<span>✦</span> 카드 해석 보기 <span>✦</span>';
    }
    if (this.dom.mobileBeginReadingBtn) {
      this.dom.mobileBeginReadingBtn.textContent = '카드 해석 보기';
    }

    // Save to Archive
    this.saveReadingToArchive(reading);

    // Render Results Screen
    this.renderResults(reading);

    // Switch to Results View & Play 5-note Harp Arpeggio (D4-F4-A4-C5-E5, 90ms)
    this.dom.views.forEach(v => v.classList.remove('active'));
    this.dom.resultsView.classList.add('active');
    this.updateStepTracker(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    ambientSound.playReportRevealArpeggio();

    // Trigger Sequential 3D Card Reveal Animation after images are loaded
    await this.triggerSequentialCardReveal(reading.cardContexts.length, currentRunId);
    this.checkBeginReadingState();
  }

  async triggerSequentialCardReveal(cardCount, runId = this.revealRunId) {
    await this.waitForImagesReady(this.dom.resultsContainer);
    if (runId !== this.revealRunId) return;

    // Force browser layout flush before starting sequential 3D flips
    if (this.dom.resultsContainer) {
      void this.dom.resultsContainer.offsetHeight;
    }

    for (let i = 0; i < cardCount; i++) {
      setTimeout(() => {
        if (runId !== this.revealRunId) return;
        const el = document.getElementById(`reveal-card-${i}`);
        if (el) {
          el.classList.add('flipped');
        }
      }, 180 + i * 260);
    }
  }

  renderResults(r) {
    if (!this.dom.resultsContainer) return;

    const html = `
      <div class="results-view-wrap">
        <!-- 1. YOUR TAROT READING HEADER & QUESTION SUMMARY -->
        <div class="results-header-banner">
          <div class="results-super-title">MOONLIT TAROT ARCHIVE · READING REPORT</div>
          <div class="results-meta-tags">
            <span>배열법: <strong>${escapeHtml(r.spread.name)}</strong></span>
            <span>·</span>
            <span>등록 카드: <strong>${r.cardContexts.length}장</strong></span>
            <span>·</span>
            <span>${new Date(r.timestamp).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div class="results-question-summary-block">
            <div class="section-eyebrow results-q-eyebrow">YOUR QUESTION</div>
            <h2 class="results-question-display">"${escapeHtml(r.question)}"</h2>
            ${r.additionalContext ? `<p class="results-additional-context">추가 설명: ${escapeHtml(r.additionalContext)}</p>` : ''}
          </div>
        </div>

        <!-- 2. YOUR CARDS -->
        <div class="results-cards-showcase">
          <div class="section-eyebrow">YOUR CARDS</div>
          <h3 class="section-headline">달빛 아래 현현한 실물 카드의 배열</h3>
          <p class="section-subtext results-cards-subtext">
            카드를 탭하면 앞·뒷면을 뒤집어보거나, ‘상세’ 버튼으로 원화와 상징을 자세히 볼 수 있습니다.
          </p>
          <div class="cards-array-row results-cards-count-${r.cardContexts.length}">
            ${r.cardContexts.map((ctx, idx) => `
              <div class="reveal-card-item">
                <div class="result-card-pos-header">
                  <span class="result-card-pos-badge">${escapeHtml(ctx.position.name)}</span>
                </div>
                <div class="reveal-card-wrapper" data-flip-idx="${idx}">
                  <div class="reveal-card-3d" id="reveal-card-${idx}">
                    <div class="reveal-card-face face-back">
                      ${renderCardBackSVG('100%', '100%')}
                    </div>
                    <div class="reveal-card-face face-front">
                      ${renderCardSVG(ctx.card, ctx.isReversed, { width: '100%', height: '100%' })}
                    </div>
                  </div>
                </div>
                <div class="result-card-badge-group">
                  <span class="result-card-dir-badge ${ctx.isReversed ? 'reversed' : 'upright'}">
                    ${escapeHtml(ctx.card.NAME_SHORT_KO || ctx.card.NAME_KO)} · ${ctx.isReversed ? '역방향' : '정방향'}
                  </span>
                </div>
                <div class="result-card-one-line">
                  "${escapeHtml((r.cardMessages[idx] && r.cardMessages[idx].oneLineReflection) || ctx.summaryMeaning)}"
                </div>
                <button type="button" class="aux-btn result-card-detail-btn" data-card-id="${ctx.card.CARD_ID}" data-reversed="${ctx.isReversed}">
                  🔍 상세 보기
                </button>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="celestial-section-divider" aria-hidden="true">
          <img src="assets/ui-section-divider.jpg" alt="" class="section-divider-img">
        </div>

        <!-- [2. THE ANSWER] -->
        <div class="question-answer-box">
          <div class="question-status-badge ${r.toneEvaluation.status}">
            <span>✦</span> ${escapeHtml(r.toneEvaluation.statusLabel)}
          </div>
          <div class="section-eyebrow" style="color: var(--color-bright-gold); text-align: left; margin-bottom: 0.5rem;">🔮 THE ANSWER · 질문에 대한 답변</div>
          <div class="question-answer-text">
            ${escapeHtml(r.theAnswer || r.questionAnswer).replace(/\n/g, '<br>')}
          </div>
        </div>

        <!-- [3. WHY?] -->
        <div class="key-message-box">
          <div class="section-eyebrow" style="color: var(--color-bright-gold); text-align: left; margin-bottom: 0.4rem;">WHY · 해석 근거</div>
          <div class="why-reason-text">
            ${escapeHtml(r.whyReason || r.keyMessage)}
          </div>
        </div>

        <!-- [4. CARD READING (Collapsible details per card, keeping 100% of interpretation prose intact)] -->
        <div class="reading-section-box">
          <div class="reading-section-header-row">
            <div>
              <div class="section-eyebrow">CARD READING</div>
              <h3>카드별 해석 · 각 카드가 이 질문에 대해 말하는 것</h3>
            </div>
            <button type="button" class="aux-btn toggle-all-cards-reading-btn" id="toggle-all-card-readings-btn">
              모두 펼치기
            </button>
          </div>
          <p class="card-reading-collapse-hint">각 카드를 눌러 상세 해석을 펼치거나 접을 수 있습니다.</p>
          <div class="card-message-cards-list">
            ${r.cardMessages.map((msg, i) => `
              <details class="card-msg-item-details" ${i === 0 ? 'open' : ''}>
                <summary class="card-msg-summary">
                  <div class="card-msg-thumb" data-card-id="${msg.card.CARD_ID}" data-reversed="${r.cardContexts[i].isReversed}" title="클릭하여 카드 상세 보기">
                    ${renderCardSVG(msg.card, r.cardContexts[i].isReversed, { width: '100%', height: '100%' })}
                  </div>
                  <div class="card-msg-summary-main">
                    <div class="card-msg-summary-badges">
                      <span class="result-card-pos-badge">${escapeHtml(msg.position.name)}</span>
                      <span class="result-card-dir-badge ${r.cardContexts[i].isReversed ? 'reversed' : 'upright'}">${escapeHtml(msg.direction)}</span>
                    </div>
                    <div class="card-msg-title">${escapeHtml(msg.card.NAME_KO)} <span class="card-msg-title-en">(${escapeHtml(msg.card.NAME)})</span></div>
                    <div class="card-msg-subinfo">
                      핵심 의미: ${escapeHtml(r.cardContexts[i].summaryMeaning)}
                    </div>
                    <div class="card-msg-oneline-preview">
                      "${escapeHtml(msg.oneLineReflection || r.cardContexts[i].summaryMeaning)}"
                    </div>
                  </div>
                  <span class="card-msg-chevron" aria-hidden="true">▾</span>
                </summary>
                <div class="card-msg-content">
                  <div class="card-msg-body">${escapeHtml(msg.text)}</div>
                  <div class="card-msg-detail-actions">
                    <button type="button" class="aux-btn result-card-detail-btn" data-card-id="${msg.card.CARD_ID}" data-reversed="${r.cardContexts[i].isReversed}">
                      🔍 ${escapeHtml(msg.card.NAME_SHORT_KO || msg.card.NAME_KO)} 원화·상징 상세 보기
                    </button>
                  </div>
                </div>
              </details>
            `).join('')}
          </div>
        </div>

        <!-- [5. CARD CONNECTION] -->
        <div class="reading-section-box">
          <div class="section-eyebrow">CARD CONNECTION</div>
          <h3>카드 사이의 연결 · 관계와 흐름의 서사</h3>
          <div class="pattern-detail reading-prose-block">
            ${escapeHtml(r.cardConnection)}
          </div>
        </div>

        <!-- [6. HIDDEN PATTERN] -->
        <div class="reading-section-box">
          <div class="section-eyebrow">HIDDEN PATTERN</div>
          <h3>카드 구성 정보 · 원소와 아르카나 및 정역방향 균형</h3>
          <div class="patterns-grid">
            ${r.hiddenPattern.map(p => `
              <div class="pattern-card">
                <div class="pattern-cat">${escapeHtml(p.category)}</div>
                <div class="pattern-summary">${escapeHtml(p.summary)}</div>
                <div class="pattern-detail">${escapeHtml(p.detail)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- [7. REALISTIC ADVICE] -->
        <div class="reading-section-box">
          <div class="section-eyebrow">REALISTIC ADVICE</div>
          <h3>현실적인 조언 · 지금 당신이 해야 할 행동 지침</h3>
          <div class="advice-bullet-list">
            ${(r.whatToDo || r.advice).map(pt => `
              <div class="advice-item">
                <span class="advice-icon">✦</span>
                <div class="advice-text">${escapeHtml(pt)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- [8. YOUR STORY] -->
        <div class="reading-section-box">
          <div class="section-eyebrow">YOUR STORY</div>
          <h3>당신의 이야기 · 질문을 바탕으로 엮은 삶의 서사</h3>
          <div class="story-scroll-box">
            <div class="story-prose reading-prose-block">${escapeHtml(r.yourStory)}</div>
          </div>
        </div>

        <!-- [9. FINAL MESSAGE] -->
        <div class="one-sentence-banner">
          <div class="one-sentence-eyebrow">FINAL MESSAGE · 내담자를 위한 마지막 한마디</div>
          <div class="one-sentence-quote">${escapeHtml(r.finalMessage || r.oneSentence)}</div>
        </div>

        <div class="celestial-section-divider" aria-hidden="true">
          <img src="assets/ui-section-divider.jpg" alt="" class="section-divider-img">
        </div>

        <!-- BOTTOM ACTIONS -->
        <div class="results-bottom-actions">
          <button type="button" class="aux-btn" id="back-to-edit-btn">
            <span>✎</span> 카드 수정
          </button>
          <button type="button" class="aux-btn" id="copy-reading-btn">
            <span>📋</span> 결과 복사
          </button>
          <button type="button" class="begin-reading-btn results-new-reading-btn" id="new-reading-btn">
            <span>↺</span> 새 해석
          </button>
        </div>
      </div>
    `;

    this.dom.resultsContainer.innerHTML = html;

    // Bind '모두 펼치기 / 접기' toggle for CARD READING details
    const toggleAllBtn = document.getElementById('toggle-all-card-readings-btn');
    const detailItems = Array.from(this.dom.resultsContainer.querySelectorAll('.card-msg-item-details'));
    const updateToggleAllLabel = () => {
      if (!toggleAllBtn || detailItems.length === 0) return;
      const allOpen = detailItems.every(d => d.open);
      toggleAllBtn.textContent = allOpen ? '모두 접기' : '모두 펼치기';
    };
    if (toggleAllBtn && detailItems.length > 0) {
      updateToggleAllLabel();
      toggleAllBtn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        const allOpen = detailItems.every(d => d.open);
        detailItems.forEach(d => {
          d.open = !allOpen;
        });
        updateToggleAllLabel();
      });
      detailItems.forEach(d => {
        d.addEventListener('toggle', updateToggleAllLabel);
      });
    }

    // Bind card 3D flip toggle on click
    this.dom.resultsContainer.querySelectorAll('.reveal-card-wrapper').forEach(wrapper => {
      wrapper.addEventListener('click', () => {
        ambientSound.playCardFlipSound();
        const inner = wrapper.querySelector('.reveal-card-3d');
        if (inner) inner.classList.toggle('flipped');
      });
    });

    // Bind detail modal triggers from results (only on explicit detail buttons & CARD READING thumbnails, so clicking YOUR CARDS 3D cards flips them)
    this.dom.resultsContainer.querySelectorAll('.result-card-detail-btn, .card-msg-thumb').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const card = getCardById(el.dataset.cardId);
        const isRev = el.dataset.reversed === 'true';
        if (card) {
          this.openDetailModal(card, isRev);
        }
      });
    });

    // Bind Back to edit button
    const backEditBtn = document.getElementById('back-to-edit-btn');
    if (backEditBtn) {
      backEditBtn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.switchView('reading');
      });
    }

    // Bind Copy button
    const copyBtn = document.getElementById('copy-reading-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        const textToCopy = `[MOONLIT TAROT LIBRARY]
질문: ${r.question}
스프레드: ${r.spread.name}

■ 질문에 대한 직접적인 답:
${r.questionAnswer}

■ 이번 리딩의 핵심:
${r.keyMessage}

■ 단 하나의 문장:
${r.oneSentence}

■ 현실을 위한 구체적 조언:
${(r.whatToDo || r.advice).join('\n')}

■ 당신의 이야기:
${r.yourStory}`;
        navigator.clipboard.writeText(textToCopy).then(() => {
          copyBtn.innerHTML = '<span>✓</span> 복사 완료';
          setTimeout(() => {
            copyBtn.innerHTML = '<span>📋</span> 결과 복사';
          }, 2500);
        });
      });
    }

    // Bind New Reading (Full Reset to unselected state)
    const newBtn = document.getElementById('new-reading-btn');
    if (newBtn) {
      newBtn.addEventListener('click', () => {
        ambientSound.playSoftTick();
        this.resetEntireSession();
      });
    }
  }

  // ==================== CODEX (도감) ====================
  renderCodexCards(query = '', filter = 'ALL') {
    if (!this.dom.codexGrid) return;
    this.dom.codexGrid.innerHTML = '';

    let list = TAROT_DATABASE;

    if (filter === 'MAJOR') {
      list = list.filter(c => c.ARCANA === 'MAJOR');
    } else if (['WANDS', 'CUPS', 'SWORDS', 'PENTACLES'].includes(filter)) {
      list = list.filter(c => c.SUIT === filter);
    }

    if (query) {
      list = list.filter(c => this.matchesCardQuery(c, query));
    }

    list.forEach(card => {
      const item = document.createElement('div');
      item.className = 'picker-card-item codex-card-thumb';
      item.innerHTML = `
        <div class="picker-thumb-wrap">
          ${renderCardSVG(card, false, { width: '100%', height: '100%' })}
        </div>
        <div class="picker-card-title">${escapeHtml(card.NAME_KO)}</div>
        <div class="picker-card-sub">${escapeHtml(card.NAME)}</div>
      `;
      item.addEventListener('click', () => {
        this.openDetailModal(card, false);
      });
      this.dom.codexGrid.appendChild(item);
    });
  }

  openDetailModal(card, initialReversed = false) {
    ambientSound.playSpreadAndModalSwish();
    this.lockBackgroundScroll();
    this.modalDetailCard = card;
    this.modalDetailReversed = Boolean(initialReversed);
    this.renderDetailModalContent();
    this.dom.detailModal.classList.add('active');
  }

  closeDetailModal() {
    if (this.dom.detailModal && this.dom.detailModal.classList.contains('active')) {
      ambientSound.playSpreadAndModalSwish();
      this.dom.detailModal.classList.remove('active');
      this.unlockBackgroundScrollIfNoModal();
    }
  }

  renderDetailModalContent() {
    if (!this.dom.detailContent || !this.modalDetailCard) return;
    const card = this.modalDetailCard;
    const isRev = this.modalDetailReversed;
    const summary = isRev
      ? (card.REVERSED_SUMMARY || (card.REVERSED_KEYWORDS || []).join(' · '))
      : (card.UPRIGHT_SUMMARY || (card.UPRIGHT_KEYWORDS || []).join(' · '));

    const html = `
      <div class="card-detail-layout">
        <div class="card-detail-visual">
          <div id="detail-card-svg-wrap" class="detail-card-art-showcase">
            ${renderCardSVG(card, isRev, { width: 240, height: 360 })}
          </div>
          <button type="button" id="detail-direction-toggle-btn" class="aux-btn" style="margin-top: 1rem; width: 100%; justify-content: center;">
            <span>↺</span> ${isRev ? '역방향 보는 중 (정방향으로 전환)' : '정방향 보는 중 (역방향으로 전환)'}
          </button>
          ${card.PNG_PATH ? `
            <a href="${card.PNG_PATH}" target="_blank" rel="noopener" class="aux-btn" style="margin-top: 0.5rem; width: 100%; justify-content: center; text-decoration: none; font-size: 0.82rem;">
              <span>🖼</span> 글씨 포함 원본 PNG 카드 보기 ↗
            </a>
          ` : ''}
        </div>

        <div class="card-detail-info">
          <div class="detail-card-header">
            <div>
              <h2 style="font-size: 1.6rem; color: var(--color-ivory); font-family: var(--font-serif);">${escapeHtml(card.NAME_KO)}</h2>
              <div style="font-size: 0.95rem; color: var(--color-bright-gold); font-family: var(--font-en-serif);">${escapeHtml(card.NAME)} · <span style="font-size: 0.8rem; color: var(--color-text-muted);">${escapeHtml(card.LETUL_ID || card.CARD_ID)}</span></div>
            </div>
            <div class="detail-arcana-pill">
              ${card.ARCANA === 'MAJOR' ? '메이저 아르카나' : card.SUIT + ' 수트'}
            </div>
          </div>

          <div class="detail-keywords-box" style="margin: 1rem 0;">
            <div class="keyword-sublabel" style="font-size: 0.82rem; color: var(--color-bright-gold); margin-bottom: 0.4rem;">
              ${isRev ? '역방향 핵심 의미' : '정방향 핵심 의미'} · ${escapeHtml(summary)}
            </div>
            <div class="keyword-chips-row" style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
              ${(isRev ? card.REVERSED_KEYWORDS : card.UPRIGHT_KEYWORDS).map(k => `
                <span class="pos-chip" style="background: rgba(230, 197, 128, 0.16); border: 1px solid rgba(230, 197, 128, 0.35); padding: 0.2rem 0.65rem; border-radius: 12px; font-size: 0.8rem;">${escapeHtml(k)}</span>
              `).join('')}
            </div>
          </div>

          <div class="detail-section-block">
            <h4 class="detail-block-title">✦ 카드의 본질적 화두</h4>
            <p class="detail-block-content">${escapeHtml(card.CORE_MEANING)}</p>
          </div>

          <div class="detail-section-block">
            <h4 class="detail-block-title">✦ 화폭 속의 상징</h4>
            <p class="detail-block-content">${escapeHtml(card.SYMBOLS)}</p>
          </div>

          <div class="detail-realm-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.85rem; margin: 1.2rem 0;">
            <div class="realm-item" style="background: rgba(13, 19, 40, 0.65); padding: 0.85rem; border-radius: 8px; border: 1px solid var(--color-border-subtle);">
              <strong style="color: var(--color-bright-gold); font-size: 0.85rem;">♥ 애정과 인연</strong>
              <div style="font-size: 0.88rem; margin-top: 0.25rem;">${escapeHtml(card.LOVE_MEANING)}</div>
            </div>
            <div class="realm-item" style="background: rgba(13, 19, 40, 0.65); padding: 0.85rem; border-radius: 8px; border: 1px solid var(--color-border-subtle);">
              <strong style="color: var(--color-bright-gold); font-size: 0.85rem;">⚔ 업과 진로</strong>
              <div style="font-size: 0.88rem; margin-top: 0.25rem;">${escapeHtml(card.CAREER_MEANING)}</div>
            </div>
            <div class="realm-item" style="background: rgba(13, 19, 40, 0.65); padding: 0.85rem; border-radius: 8px; border: 1px solid var(--color-border-subtle);">
              <strong style="color: var(--color-bright-gold); font-size: 0.85rem;">🪙 재물과 현실</strong>
              <div style="font-size: 0.88rem; margin-top: 0.25rem;">${escapeHtml(card.MONEY_MEANING)}</div>
            </div>
            <div class="realm-item" style="background: rgba(13, 19, 40, 0.65); padding: 0.85rem; border-radius: 8px; border: 1px solid var(--color-border-subtle);">
              <strong style="color: var(--color-bright-gold); font-size: 0.85rem;">⚖ 관계와 교감</strong>
              <div style="font-size: 0.88rem; margin-top: 0.25rem;">${escapeHtml(card.RELATIONSHIP_MEANING)}</div>
            </div>
          </div>

          <div class="detail-section-block" style="border-left: 3px solid var(--color-pale-gold); padding-left: 1rem; margin-top: 1.1rem;">
            <h4 class="detail-block-title">✦ 현실을 위한 조언 (정방향 지침)</h4>
            <p class="detail-block-content" style="color: var(--color-bright-gold);">${escapeHtml(card.ADVICE)}</p>
          </div>

          <div class="detail-section-block" style="border-left: 3px solid #E07A5F; padding-left: 1rem;">
            <h4 class="detail-block-title">✦ 주의할 점 (역방향 / 그림자)</h4>
            <p class="detail-block-content" style="color: var(--color-text-muted);">${escapeHtml(card.SHADOW_MEANING)}</p>
          </div>
        </div>
      </div>
    `;

    this.dom.detailContent.innerHTML = html;

    const toggleBtn = document.getElementById('detail-direction-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        ambientSound.playCardFlipSound();
        this.modalDetailReversed = !this.modalDetailReversed;
        this.renderDetailModalContent();
      });
    }
  }

  // ==================== ARCHIVE (서고) ====================
  saveReadingToArchive(reading) {
    try {
      const list = JSON.parse(localStorage.getItem('moonlit_tarot_archive') || '[]');
      list.unshift(reading);
      if (list.length > 50) list.pop();
      localStorage.setItem('moonlit_tarot_archive', JSON.stringify(list));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
  }

  /**
   * Explicitly restore a saved reading's spread, question, and cards ONLY when the user clicks to load it from Archive
   */
  restoreSavedConsultation(savedItem) {
    if (!savedItem) return;
    ambientSound.playSpreadAndModalSwish();
    this.hideMismatchBanner();

    if (this.dom.questionInput) {
      this.dom.questionInput.value = savedItem.question || '';
    }
    if (this.dom.additionalContextInput) {
      this.dom.additionalContextInput.value = savedItem.additionalContext || '';
    }

    const spreadId = savedItem.spread && savedItem.spread.id;
    const allSpreadCards = this.dom.spreadGrid ? this.dom.spreadGrid.querySelectorAll('.spread-card') : [];
    allSpreadCards.forEach(c => {
      c.classList.remove('active');
      c.setAttribute('aria-pressed', 'false');
    });

    if (savedItem.isFreePlacement || !spreadId || spreadId === 'SPREAD_FREE') {
      this.currentSpread = null;
      this.customCardCount = null;
      if (this.dom.customCountPanel) this.dom.customCountPanel.style.display = 'none';
    } else if (spreadId === 'SPREAD_CUSTOM') {
      this.customCardCount = (savedItem.cardContexts || []).length || 3;
      this.updateCustomPositions(this.customCardCount);
      if (this.dom.customCountPanel) this.dom.customCountPanel.style.display = 'block';
      this.dom.customCountBtns.forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.count, 10) === this.customCardCount);
      });
      const customEl = this.dom.spreadGrid && this.dom.spreadGrid.querySelector('[data-spread-id="SPREAD_CUSTOM"]');
      if (customEl) {
        customEl.classList.add('active');
        customEl.setAttribute('aria-pressed', 'true');
      }
    } else if (SPREADS[spreadId]) {
      this.currentSpread = SPREADS[spreadId];
      if (this.dom.customCountPanel) this.dom.customCountPanel.style.display = 'none';
      const spreadEl = this.dom.spreadGrid && this.dom.spreadGrid.querySelector(`[data-spread-id="${spreadId}"]`);
      if (spreadEl) {
        spreadEl.classList.add('active');
        spreadEl.setAttribute('aria-pressed', 'true');
      }
    } else {
      this.currentSpread = null;
    }

    this.selectedSlots = (savedItem.cardContexts || []).map(ctx => {
      const dbCard = getCardById(ctx.card && (ctx.card.CARD_ID || ctx.card.LETUL_ID)) || ctx.card;
      return {
        card: dbCard,
        isReversed: Boolean(ctx.isReversed),
        isFlipped: true
      };
    });

    this.currentReading = savedItem;
    this.lastReadingSignature = this.getInputSignature();
    this.hasCompletedReadingInSession = true;
    this.saveWorkingSessionState();
    if (this.dom.staleBanner) this.dom.staleBanner.style.display = 'none';

    this.updateSpreadToolbarUI();
    this.renderSlots();
    this.renderResults(savedItem);
    this.dom.views.forEach(v => v.classList.remove('active'));
    this.dom.resultsView.classList.add('active');
    this.updateStepTracker(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.triggerSequentialCardReveal((savedItem.cardContexts || []).length);
  }

  loadArchive() {
    if (!this.dom.archiveGrid) return;
    this.dom.archiveGrid.innerHTML = '';

    let list = [];
    try {
      list = JSON.parse(localStorage.getItem('moonlit_tarot_archive') || '[]');
    } catch (e) {
      list = [];
    }

    if (list.length === 0) {
      if (this.dom.archiveEmpty) this.dom.archiveEmpty.style.display = 'block';
      return;
    }

    if (this.dom.archiveEmpty) this.dom.archiveEmpty.style.display = 'none';

    list.forEach((item, index) => {
      const cardEl = document.createElement('div');
      cardEl.className = 'archive-entry-card';
      const dateStr = new Date(item.timestamp).toLocaleDateString('ko-KR', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      });

      cardEl.innerHTML = `
        <div>
          <div class="archive-header">
            <div class="archive-date">${dateStr}</div>
            <div class="archive-card-chip" style="color: var(--color-bright-gold); border-color: var(--color-border-gold);">
              ${escapeHtml((item.spread && item.spread.name) || '자유 배열')}
            </div>
          </div>
          <div class="archive-question">"${escapeHtml(item.question)}"</div>
          <div style="font-size: 0.88rem; color: var(--color-text-secondary); margin: 0.6rem 0; line-height: 1.55;">
            ${escapeHtml(item.finalMessage || item.oneSentence || '')}
          </div>
          <div class="archive-cards-preview">
            ${(item.cardContexts || []).map(ctx => `
              <span class="archive-card-chip">${escapeHtml(ctx.position ? ctx.position.name : '')} · ${escapeHtml(ctx.card.NAME_SHORT_KO || ctx.card.NAME_KO)} (${ctx.isReversed ? '역' : '정'})</span>
            `).join('')}
          </div>
        </div>
        <div class="archive-actions">
          <button type="button" class="gold-pill-btn archive-open-btn" style="padding: 0.4rem 0.95rem; font-size: 0.82rem;">
            <span>📖</span> 상담 복원 및 열람
          </button>
          <button type="button" class="slot-action-icon-btn archive-del-btn" title="기록 삭제" style="color: #E07A5F;">
            ✕
          </button>
        </div>
      `;

      cardEl.querySelector('.archive-open-btn').addEventListener('click', () => {
        this.restoreSavedConsultation(item);
      });

      cardEl.querySelector('.archive-del-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        ambientSound.playSoftTick();
        if (confirm('이 리딩 기록을 서고에서 삭제하시겠습니까?')) {
          list.splice(index, 1);
          localStorage.setItem('moonlit_tarot_archive', JSON.stringify(list));
          this.loadArchive();
        }
      });

      this.dom.archiveGrid.appendChild(cardEl);
    });
  }

  // ==================== BACKGROUND PARTICLES ====================
  initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const stardust = Array.from({ length: 42 }, () => ({
      type: 'star',
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.4,
      alpha: Math.random() * 0.55 + 0.2,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.11 - 0.04,
      pulse: Math.random() * Math.PI * 2
    }));

    const mistOrbs = Array.from({ length: 14 }, () => ({
      type: 'mist',
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 6 + 3,
      alpha: Math.random() * 0.11 + 0.04,
      vx: (Math.random() - 0.5) * 0.07,
      vy: (Math.random() - 0.5) * 0.05,
      pulse: Math.random() * Math.PI * 2
    }));

    const allParticles = [...stardust, ...mistOrbs];

    function loop() {
      ctx.clearRect(0, 0, width, height);

      allParticles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.018;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const currentAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));

        if (p.type === 'star') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.fillStyle = `rgba(230, 197, 128, ${currentAlpha})`;
          const r = p.radius * 2.2;
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(0, 0, r, 0);
          ctx.quadraticCurveTo(0, 0, 0, r);
          ctx.quadraticCurveTo(0, 0, -r, 0);
          ctx.quadraticCurveTo(0, 0, 0, -r);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, 0, p.radius * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha * 0.9})`;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(166, 226, 229, ${currentAlpha})`;
          ctx.fill();
        }
      });

      requestAnimationFrame(loop);
    }

    loop();
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new MoonlitTarotApp();
  app.init();
  window.__moonlitApp = app;
});


})();
