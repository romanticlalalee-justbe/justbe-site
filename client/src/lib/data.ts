/**
 * JUST BE(저스트비) 공식 사이트 콘텐츠 — 정적 데이터 모듈.
 * 예전 시제품 시절 MySQL/tRPC로 제공하던 내용을 그대로 옮겨와, 서버 없이 빌드에 포함된다.
 * 내용을 고칠 때는 이 파일만 수정하면 된다.
 */

export type BrandId = "club" | "movement" | "coaching";
export type ProgramLineId = "club" | "academy" | "studio" | "style" | "life";
export type PublicationStatus = "draft" | "published" | "archived";
export type ShowcaseKind = "portfolio" | "notice" | "testimonial";

/** 공식 문의 채널 (신청·문의는 전화 또는 인스타그램 DM으로 연결) */
export const CONTACT = {
  phoneDisplay: "010-4300-2650",
  phoneHref: "tel:+821043002650",
  instagramHandle: "@actress_lala",
  instagramUrl: "https://www.instagram.com/actress_lala/",
  instagramDmUrl: "https://ig.me/m/actress_lala",
};

export interface Program {
  id: string;
  brand: BrandId;
  image?: string;
  /** 카드 썸네일이 세로형 포스터일 때 contain으로 표시 */
  imageFit?: "cover" | "contain";
  title: string;
  category: string;
  date: string;
  time: string;
  place: string;
  description: string;
  capacity: number;
  duration: string;
  audience?: string;
  learningOutcomes?: string;
  /** 줄바꿈으로 구분된 커리큘럼 회차 */
  curriculum?: string;
  deliveryFormat?: string;
  fee?: string;
  includes?: string;
  registrationOpen?: boolean;
  /** 상세 페이지에 함께 보여줄 추가 포스터 이미지 */
  posters?: string[];
  contactNote?: string;
  publicationStatus?: PublicationStatus;
}

export interface ArticleLink {
  label: string;
  url: string;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  body: string[];
  date: string;
  practicalApplication?: string;
  relatedProgramId?: string;
  series?: string;
  corner?: string;
  links?: ArticleLink[];
  sourceNote?: string;
  publicationStatus?: PublicationStatus;
}

export interface ShowcaseItem {
  id: string;
  kind: ShowcaseKind;
  title: string;
  category: string;
  summary: string;
  image: string;
  mediaUrl: string;
  body: string[];
  displayName: string;
  date: string;
  publicationStatus: PublicationStatus;
  displayConsent: boolean;
}

export const HERO_IMAGE = "/images/justbe-hero-1-lounge.png";

/** 기존 3개 사업 축(레거시 프로그램 brand 값과 호환) */
export const brands = [
  {
    id: "club" as BrandId,
    name: "JB CLUB",
    short: "CLUB",
    philosophy: "JUST LIVE",
    label: "함께 누리는 삶의 취향",
    description:
      "새로운 취향을 만나고, 좋은 사람들과 삶의 장면을 나눕니다. 연령에 한정되지 않는 프리미엄 라이프스타일 커뮤니티.",
    image: "/images/travel.jpg",
    color: "#4b573b",
    activities: [
      "국내외 여행",
      "문화",
      "취미",
      "북살롱",
      "씨네살롱",
      "토크살롱",
      "합창",
      "골프",
      "페스티벌",
      "특별행사",
    ],
    intro: "인생의 가장 좋은 시절은, 바로 지금.",
    detail:
      "책 한 권으로 시작된 대화, 오래 기억될 여행, 함께 부르는 노래. JB CLUB은 나이보다 취향으로 연결됩니다. 익숙한 일상에 작은 설렘을 더하며, 나다운 속도로 더 넓은 세상을 만나는 곳입니다.",
  },
  {
    id: "movement" as BrandId,
    name: "JB ACADEMY",
    short: "ACTING",
    philosophy: "JUST ACT",
    label: "무대 위에서 만나는 가능성",
    description:
      "배우고, 만들고, 무대에 오르는 시간. 연기를 통해 나만의 이야기를 세상에 펼칩니다.",
    image: "/images/acting.jpg",
    color: "#77584a",
    activities: [
      "연기 워크숍",
      "JB Acting Movement",
      "희곡 낭독",
      "연기 크루",
      "단편영화",
      "연극·무대공연",
      "오디션·프로필 지원",
    ],
    intro: "당신의 이야기가, 하나의 작품이 되도록.",
    detail:
      "기초 연기부터 영화와 연극 창작까지, 표현의 가능성을 함께 발견합니다. 처음 시작하는 분도, 배우의 길을 이어가는 분도 자신의 목소리와 몸으로 이야기를 완성해 갑니다.",
  },
  {
    id: "coaching" as BrandId,
    name: "JB ACADEMY",
    short: "COACHING",
    philosophy: "JUST BE",
    label: "나를 발견하는 새로운 배움",
    description:
      "연기의 힘으로 나를 이해하고 타인과 연결합니다. 일상과 일터의 소통과 자기표현을 다루는 성장 교육.",
    image: "/images/coaching.jpg",
    color: "#716d49",
    activities: [
      "비즈니스 커뮤니케이션",
      "리더 이미지 코칭",
      "자기표현·자신감",
      "스피치·프레젠테이션",
      "기업·기관 교육",
      "청소년 표현력 교육",
    ],
    intro: "더 잘하는 나보다, 더 나다운 나로.",
    detail:
      "연기는 타인을 이해하는 동시에 나를 알아가는 과정입니다. 역할 경험과 표현 훈련을 바탕으로 자신감, 소통, 공감과 리더십을 일상에 연결하는 교육을 만듭니다.",
  },
];

export const initialPrograms: Program[] = [
  /* ─────────────────────────────────────────────────────────────
   *  현재 모집 중 (2027년 1월)
   * ───────────────────────────────────────────────────────────── */
  {
    id: "bni-acting-8week",
    brand: "coaching",
    title: "JUST BE × BNI 1기 · 비즈니스 액팅 & 스피치 8주 프로그램",
    category: "비즈니스 액팅",
    date: "2027-01-12",
    time: "11:00 ~ 14:00",
    duration: "매주 화요일 · 3시간 · 총 8주 (2/9 설 휴강)",
    place: "하남 소재 스튜디오 (상세 주소는 신청 확정 후 개별 안내)",
    capacity: 8,
    audience: "BNI 멤버 · 소수정예 선착순 8명",
    deliveryFormat: "8주 프로그램 · 오프라인 그룹 트레이닝 (회당 3시간, 총 24시간)",
    fee: "정가 100만 원 → BNI 멤버 30% 할인 70만 원",
    includes:
      "가벼운 점심 대용 다과 제공 · 8주차 개인 비즈니스 소개 영상 제공",
    description:
      "대표의 말과 태도가 매출이 되는 비즈니스 액팅 & 스피치 8주 실전 트레이닝.\nBNI 위클리 발표, 1:1 미팅, 릴스 카메라 실전까지 — 표정·시선·호흡·말의 속도·즉흥 대응을 연기 훈련으로 다듬어, 내 비즈니스를 설득력 있게 전하는 태도를 만듭니다.",
    learningOutcomes:
      "자기소개 피칭과 첫인상 점검 · 호흡·발성·딕션 교정 · 신뢰감을 주는 표정과 시선 · 예상치 못한 질문에 대한 즉흥 대응 · 30초·1분 BNI 위클리 발표 대본 완성 · 카메라 앞 실전 리허설 · 8주차 개인 비즈니스 소개 영상",
    curriculum: [
      "01 JUST BE – 나를 발견하다 | 자기소개 피칭 · 카메라·무대 긴장 이완 · 첫인상 점검",
      "02 나의 목소리를 찾다 | 호흡·발성·딕션 교정 · 설득력을 높이는 말의 속도 훈련",
      "03 감정과 태도에도 연기가 있다 | 신뢰감을 주는 표정·시선 처리 · 비즈니스 에티튜드",
      "04 즉흥과 순발력, 대화를 이끌다 | 예상치 못한 질문·미팅 대응력 · 즉흥 스피치 훈련",
      "05 고객의 시선으로 나를 보다 | 고객·파트너 입장 분석 · 내 강점 스토리 구조화",
      "06 나만의 비즈니스 대본을 쓰다 | 30초·1분 BNI 위클리 발표문 & 릴스 시그니처 대본 완성",
      "07 JUST ACT – 카메라 앞에 서다 | 1:1 맞춤 디렉팅 · 실전 카메라 리허설 및 모니터링",
      "08 세상 앞에 당당히 서다 | 최종 실전 발표 & 피드백 · 비즈니스 소개 영상 완성",
    ].join("\n"),
    image: "/images/justbe-bni-poster.png",
    imageFit: "contain",
    posters: ["/images/justbe-bni-curriculum.png"],
    registrationOpen: true,
    contactNote:
      "신청 및 문의: 전화 010-4300-2650 또는 인스타그램 @actress_lala DM. 선착순 8명 마감.",
    publicationStatus: "published",
  },
  {
    id: "jb-new-year-2027",
    brand: "club",
    title: "2027 JUST BE 신년회",
    category: "JB CLUB",
    date: "2027-01-08",
    time: "18:00 ~ 22:00",
    duration: "4시간",
    place: "강남 파티룸",
    capacity: 11,
    audience: "JB 회원 누구나 (현재 11명 신청 중)",
    deliveryFormat: "오프라인 모임 · 회비 1/N",
    fee: "1/N (참석 인원수로 나누어 정산)",
    description:
      "새해를 함께 여는 JUST BE 신년회.\n좋은 사람들과 한 해의 첫 인사를 나누고, 나답게 더 풍요로워질 2027년을 함께 이야기합니다.",
    image: "/images/programs/year-end-party.jpg",
    registrationOpen: true,
    contactNote:
      "신청 및 문의: 전화 010-4300-2650 또는 인스타그램 @actress_lala DM. 현재 11명 신청 중.",
    publicationStatus: "published",
  },

  /* ─────────────────────────────────────────────────────────────
   *  JB CLUB 활동 기록 (2026)
   * ───────────────────────────────────────────────────────────── */
  {
    id: "art-walk",
    brand: "club",
    title: "제비 첫 엠티",
    category: "MT",
    date: "2026-03-13",
    time: "10:00",
    duration: "1박",
    place: "홍천 소노펠리체",
    capacity: 15,
    audience: "JB CLUB 회원",
    description:
      "JB 클럽이 2026년 2월에 결성되고 첫 MT를 갔어요. 홍천 소노펠리체로 1박을 하면서 너무나 즐겁고 행복한 시간을 보냈습니다.",
    image: "/images/programs/art-walk.jpg",
    publicationStatus: "published",
  },
  {
    id: "tracking",
    brand: "club",
    title: "트래킹",
    category: "건강",
    date: "2026-04-14",
    time: "10:00",
    duration: "2시간",
    place: "수원 광교산",
    capacity: 10,
    audience: "제비클럽 회원",
    description: "함께 트래킹하고 맛난 점심과 차 한잔.\n건강한 삶.",
    image: "/images/programs/tracking.jpg",
    publicationStatus: "published",
  },
  {
    id: "zorba-dance",
    brand: "club",
    title: "조르바댄스",
    category: "댄스",
    date: "2026-05-07",
    time: "11:00",
    duration: "2시간",
    place: "JB 라운지",
    capacity: 10,
    description: "그리스인 조르바처럼 자유롭게 춤추자.",
    image: "/images/programs/zorba-dance.jpg",
    publicationStatus: "published",
  },
  {
    id: "book-salon",
    brand: "club",
    title: "책과 미식의 만찬",
    category: "북살롱",
    date: "2026-05-13",
    time: "16:00",
    duration: "3시간",
    place: "다이닝 레스토랑 춈",
    capacity: 20,
    description:
      "장편소설 <선이언니>의 김정아 작가님을 모시고 다이닝 레스토랑 \"Chome 춈\"에서 북토크를 진행했습니다.",
    image: "/images/programs/book-salon.jpg",
    publicationStatus: "published",
  },
  {
    id: "cruise",
    brand: "club",
    title: "크루즈 11박 12일",
    category: "여행",
    date: "2026-06-01",
    time: "",
    duration: "11박 12일",
    place: "아시아",
    capacity: 11,
    description:
      "일본 4개항, 중국 상하이까지 도는 11박 12일 크루즈 여행을 떠났습니다.",
    image: "/images/programs/cruise.jpg",
    publicationStatus: "published",
  },
  {
    id: "cine-salon",
    brand: "club",
    title: "영화가 끝나고 시작되는 대화",
    category: "씨네살롱",
    date: "2026-06-15",
    time: "13:00",
    duration: "3시간",
    place: "사직동",
    capacity: 25,
    description:
      "같은 영화를 보고도 서로 다른 장면을 기억하는 우리. 작품 속 인물과 삶의 이야기를 나누는 씨네살롱입니다.\n영화 \"마이클 잭슨\"",
    image: "/images/programs/cine-salon.jpg",
    publicationStatus: "published",
  },
  {
    id: "jebi-sebasi",
    brand: "club",
    title: "제비 세바시",
    category: "토크살롱",
    date: "2026-08-30",
    time: "15:00",
    duration: "2시간",
    place: "대학로 나인진홀 3관 5층",
    capacity: 25,
    description:
      "평범한 사람들의 특별한 이야기.\n내 삶의 스토리를 무대에서 들려드립니다.",
    image: "/images/programs/jebi-sebasi.jpg",
    publicationStatus: "published",
  },
  {
    id: "autumn-picnic",
    brand: "club",
    title: "가을 소풍",
    category: "MT",
    date: "2026-09-08",
    time: "11:00",
    duration: "1박",
    place: "홍천 소노펠리체",
    capacity: 15,
    description: "우리의 가을을 만나러 가요.",
    image: "/images/programs/autumn-picnic.jpg",
    publicationStatus: "published",
  },
  {
    id: "jb-festival",
    brand: "club",
    title: "JB 페스티벌",
    category: "페스티벌",
    date: "2026-11-01",
    time: "11:00",
    duration: "5시간",
    place: "용산구 청파로93길 49-29",
    capacity: 50,
    description:
      "플리마켓, 패션쇼, 먹거리 등 축제를 열고 수익금의 일부를 장애인 단체 \"샬롬의집\"에 기부합니다.",
    image: "/images/programs/jb-festival.jpg",
    publicationStatus: "published",
  },
  {
    id: "year-end-party",
    brand: "club",
    title: "JB 연말파티",
    category: "파티",
    date: "2026-12-03",
    time: "15:00",
    duration: "5시간",
    place: "강남 더스카이 파티룸",
    capacity: 15,
    description: "올 한 해를 아름답게 마무리하고 2027년 새해를 만나요.",
    image: "/images/programs/year-end-party.jpg",
    publicationStatus: "published",
  },
];

export const initialArticles: Article[] = [
  /* ─────────────────────────────────────────────────────────────
   *  JUST BE 매거진 · 인사이트
   * ───────────────────────────────────────────────────────────── */
  {
    id: "aamoo-interview",
    title: "아무도 아무나가 되지 않는다\n— 나를 살아 있게 하는 호기심",
    category: "INTERVIEW",
    excerpt:
      "독립 웹진 《아무 AAMOO》와 나눈 두 시간 가까이의 인터뷰. 평범한 사람들의 특별한 이야기, 그리고 나를 살아 있게 하는 호기심에 대하여.",
    image: "/images/justbe-founder-stage.webp",
    date: "2026.12.21",
    body: [
      "독립 웹진 《아무 AAMOO》가 추구하는 방향은 '평범한 사람들의 특별한 이야기, 아무도 아무나가 되지 않는 이야기'입니다. 두 시간 가까이 이야기를 나누며, 내가 추구하는 삶의 철학과 많이 닮아 있다고 느꼈습니다.",
      "오랜 기자·편집자 커리어를 가진 발행인과의 대화는 유명세나 화려한 이력이 아닌, 한 사람이 살아온 시간과 그 안에 담긴 고유한 가치를 들여다보는 일이었습니다. 나는 연기를 통해 사람 안에 잠재된 가능성을 끌어내고, 그녀는 질문과 기록을 통해 한 사람의 삶에 담긴 특별함을 발견합니다. 방법은 다르지만 결국 우리가 사랑하는 것은 '사람'이었습니다.",
      "나를 살아 있게 하는 에너지의 원천은 호기심입니다. \"저 사람은 어떤 삶을 살아왔을까. 무엇을 좋아하고, 어떤 꿈을 품고 있을까.\" 젊었을 때는 내가 잘할 수 있는 일, 내가 성공할 수 있는 일에 집중했다면, 지금은 일을 고르는 기준이 달라졌습니다. 이 일이 나를 살아 있게 하는가. 그리고 나와 함께하는 사람에게도 의미 있는 경험으로 남을 수 있는가.",
      "나 혼자 빛나는 것보다 함께 빛나는 일이 더 즐거워진 나이. 누군가의 가능성을 발견하는 일이 또 다른 나의 가능성을 발견하는 일이기도 하기에, 나는 여전히 사람이 궁금하고 세상이 재미있습니다.",
      "연기를 그만두겠다고 마음먹었던 순간도 있었습니다. 예전에는 꺾이지 않는 것이 강함이라고 생각했는데, 살아보니 꺾이지 않고 살아가는 사람이 과연 몇이나 될까요. 꺾이기도 하고, 울기도 하고, 때로는 나 자신이 한없이 초라하게 느껴져도 다시 좋아하는 일을 향해 한 걸음 내딛는 것. 그것이 제가 생각하는 진짜 강함입니다. 매번 용기가 있어서 다시 시작하는 건 아니에요. 그냥 여전히 하고 싶은 일이니까요. 아직 그 일이 나를 설레게 하니까요.",
      "일을 대하는 태도에 대해서도 이야기했습니다. 완벽하게 준비하고 시작하기보다 일단 해보는 사람에 가깝다는 것, 큰 틀을 만들고 방향을 정했다면 우선 한 걸음 내딛고 경험하면서 부족한 부분을 수정하고 보완해 완성해 간다는 것. 준비가 끝나야 시작하는 것이 아니라, 시작하면서 준비를 완성해 가는 것입니다.",
      "연극 연출을 하며 가장 어려웠던 건 작품을 만드는 기술보다 서로 다른 사람을 이해하고 각자의 속도를 존중하며 기다려주는 일이었습니다. 누군가의 가능성을 꺼내주는 일을 하면서 정작 성장하고 있는 사람은 저인지도 모르겠습니다. 좋은 배우, 좋은 연출가이기 이전에 사람을 깊이 이해할 줄 아는 사람이 되고 싶습니다. 아직도 배우는 중입니다.",
      "특별해야만 가치 있는 삶이 아니라, 저마다의 고유함으로 이미 가치 있는 삶. 세상의 모든 '아무'를 응원합니다.",
    ],
    links: [
      {
        label: "릴스 ① 아무도 아무나가 되지 않는 이야기 (12/8)",
        url: "https://www.instagram.com/reel/Dgr2lbxtbWY/",
      },
      {
        label: "릴스 ② 나를 살아 있게 하는 에너지, 호기심 (12/9)",
        url: "https://www.instagram.com/reel/Dgun2v5u6Aq/",
      },
      {
        label: "릴스 ③ 중꺾그마 — 중요한 건 꺾여도 그냥 하는 마음 (12/11)",
        url: "https://www.instagram.com/reel/Dgzs6jJhAFj/",
      },
      {
        label: "릴스 ④ Q. 어떻게 그렇게 많은 일을 동시에 하세요? (12/11)",
        url: "https://www.instagram.com/reel/Dgy2c5EBXW0/",
      },
      {
        label: "릴스 ⑤ 사람을 이해한다는 것, 그리고 기다려준다는 것 (12/13)",
        url: "https://www.instagram.com/reel/Dg3foEpT4h3/",
      },
      {
        label: "아무 AAMOO 웹진 · www.aamoo.co.kr",
        url: "https://www.aamoo.co.kr",
      },
    ],
    sourceNote:
      "독립 웹진 《아무 AAMOO》(@aamoo2026)와의 인터뷰를 바탕으로 정리했습니다. 인터뷰 영상은 @actress_lala 인스타그램 릴스에서 볼 수 있으며, 웹진 정식 기사는 발행 후 이곳에 연결됩니다.",
    publicationStatus: "published",
  },
  {
    id: "only-one-person",
    title: "하나밖에 없는 사람이 되어라",
    category: "INSIGHT",
    excerpt:
      "남과 다른 것이 아니라, 나만이 할 수 있는 것. 내 인생을 나보다 사랑해줄 사람은 나뿐이니, 오늘도 나를 위해 한 걸음을.",
    image: "/images/jb-culture-hero.jpg",
    date: "2026.12.20",
    body: [
      "\"그 사람만이 할 수 있는 일이 있어요. 하나밖에 없는 사람이 되어라.\"",
      "이어령 선생의 이 말을 처음 마음에 담았을 때, '나답게'라는 화두가 조금 더 선명해졌습니다. 남보다 잘하는 사람이 아니라, 남이 대신할 수 없는 한 사람. 그 사람이 되라는 말로 다가왔습니다.",
      "우리는 쉽게 남과 비교하며 부족함을 느낍니다. 그런데 지나온 시간과 쌓아온 경험, 사람을 바라보는 시선과 웃는 모양까지 — 하나같이 같은 사람은 이 세상에 없습니다.",
      "내 인생을 나보다 사랑하는 사람은 없습니다. 행복도 누가 대신 만들어줄 수 없습니다. 그래서 오늘의 한 걸음은 나를 위해, 나만의 속도로 내디뎌 보려 합니다.",
    ],
    links: [
      {
        label: "원문 인용: 인스타그램 하이라이트 '마음 · 위로'",
        url: "https://www.instagram.com/stories/highlights/18331917214191688/",
      },
    ],
    sourceNote:
      "인스타그램 @actress_lala 하이라이트 '마음 · 위로'에 담아 둔 문장들을 바탕으로 저스트비의 시선을 덧붙였습니다. 외부 인용은 짧게 소개하고 출처를 밝힙니다.",
    publicationStatus: "published",
  },
  {
    id: "magic-of-words",
    title: "생각을 조심하라,\n결국 말이 되고 내 삶이 된다",
    category: "INSIGHT",
    excerpt:
      "내가 쓰는 말이 곧 나의 하루를 만든다는 생각으로, 오늘의 한 마디를 골라 해보는 일에 대하여.",
    image: "/images/books.jpg",
    date: "2026.12.19",
    body: [
      "\"생각을 조심하라. 결국 '말'이 된다.\n말을 조심하라. 말은 결국 행동을 하게 만들고,\n행동은 습관이 되고, 습관은 성격이 되고, 성격은 결국 내 삶이 된다.\"",
      "오래 마음에 담아 둔 문장입니다. 하이라이트 '마음 · 위로'에 이 문장을 넣어 둔 것도, \"내가 쓰는 말이 곧 나의 하루를 만든다\"는 생각이 들었기 때문이었습니다.",
      "'Just Be(있는 그대로 존재하라)'라는 말을 슬로건으로 삼고 있지만, '있는 그대로'는 가만히 두면 그대로 굳어버리기도 합니다. 그래서 저는 매일 조금씩 제 말과 생각을 다듬으려 합니다.",
      "어느 칠판에 적혀 있던 문장이 떠오릅니다. \"말에는 힘이 있다. 건네는 말이 사소하다고 치부하는 순간부터 보잘것없는 관계가 되고, 건네는 말이 소중하다고 느끼는 순간부터 귀중한 관계로 태어나게 한다.\"",
      "나답게 산다는 건 거창한 결심이 아니었습니다. 오늘 내가 하는 말을 한 번 더 골라서 하는 일이었습니다.",
    ],
    links: [
      {
        label: "원문 인용: 인스타그램 하이라이트 '마음 · 위로'",
        url: "https://www.instagram.com/stories/highlights/18331917214191688/",
      },
    ],
    sourceNote:
      "인스타그램 @actress_lala 하이라이트 '마음 · 위로'의 문장 카드(2024.07.05)와 칠판 문구를 바탕으로 정리했습니다.",
    publicationStatus: "published",
  },
  {
    id: "jungkkeokgeuma",
    title: "중꺾그마 —\n중요한 건 꺾여도 그냥 하는 마음",
    category: "ESSAY",
    excerpt:
      "연기를 그만두겠다고 마음먹었던 순간도 있었다. 잘하는 사람보다 오래 하는 사람으로, 다시 일어나는 사람으로.",
    image: "/images/acting.jpg",
    date: "2026.12.16",
    body: [
      "\"저라고 왜 포기하고 싶은 순간이 없었겠어요.\"",
      "연기를 그만두겠다고 마음먹었던 순간도 있었습니다. 예전에는 꺾이지 않는 것이 강함이라고 생각했습니다. 그런데 살아보니 꺾이지 않고 살아가는 사람이 과연 몇이나 될까요. 꺾이기도 하고, 울기도 하고, 때로는 나 자신이 한없이 초라하게 느껴져도 다시 좋아하는 일을 향해 한 걸음 내딛는 것. 그것이 제가 생각하는 진짜 강함입니다.",
      "매번 용기가 있어서 다시 시작하는 건 아닙니다. 그냥 여전히 하고 싶은 일이니까요. 아직 그 일이 나를 설레게 하니까요. 잘하는 사람보다 오래 하는 사람으로, 상처받지 않는 사람보다 다시 일어나는 사람으로 살아가고 싶습니다.",
      "'지는 것도 연습'이라는 말을 좋아합니다. 잘 넘어지는 법, 잘 치고 일어나는 법. 새로운 일을 시작할 때마다 완벽함보다 실행력을, 실패하지 않는 것보다는 경험하는 것을 더 중요하게 생각하게 됩니다.",
      "준비가 끝나야 시작하는 것이 아니라, 시작하면서 준비를 완성해 가는 것. 오늘도 그렇게 살아갑니다. 중꺾그마.",
    ],
    links: [
      {
        label: "관련 릴스: AAMOO INTERVIEW EP.04 「중꺾그마」",
        url: "https://www.instagram.com/reel/Dgzs6jJhAFj/",
      },
    ],
    publicationStatus: "published",
  },
  {
    id: "longblack-failure",
    title: "실패 계산으로 버틴 10년",
    category: "THINK BIG",
    series: "롱블랙 인사이트",
    corner: "롱블랙 인사이트 · VOL. 001",
    excerpt:
      "평범한 과일 가게를 특별한 브랜드로 성장시킨 프루토 프루타. 작은 시작과 차별화된 시선, 자신만의 철학을 지키며 지속 가능한 성장을 만들어가는 이야기에서 삶과 비즈니스의 지혜를 발견합니다.",
    image: "/images/journal/longblack-failure.jpg",
    date: "2026.12.09",
    body: [
      "평범한 과일 가게는 어떻게 특별한 브랜드가 되었을까?",
      "우리는 흔히 성공하려면 남들이 하지 않는 특별한 무언가를 찾아야 한다고 생각합니다. 하지만 이미 우리 곁에 있는 평범한 것들을 새로운 시선으로 바라보는 것만으로도 충분히 새로운 가치를 만들 수 있습니다. 과일 브랜드 프루토 프루타의 성장 이야기에서 지속 가능한 사업과 삶의 태도를 생각해 봅니다.",
      "KEY INSIGHT 01 · 평범함을 특별함으로\n같은 상품이라도 어떤 시선으로 바라보고 어떤 경험을 제공하느냐에 따라 전혀 다른 가치를 만들어낼 수 있습니다.",
      "KEY INSIGHT 02 · 작게 시작하는 용기\n처음부터 모든 것을 갖출 필요는 없습니다. 실패하더라도 다시 일어설 수 있는 범위에서 시작하고, 고객의 반응을 통해 발전시키는 것이 중요합니다.",
      "KEY INSIGHT 03 · 위기를 기회로 전환하기\n문제라고 생각했던 것이 새로운 가능성의 출발점이 될 수 있습니다. 익숙한 방식에서 벗어나 다른 쓰임을 발견해 보세요.",
      "KEY INSIGHT 04 · 모방할 수 없는 나만의 가치\n상품과 기술은 모방할 수 있지만, 오랜 시간 쌓아온 경험과 철학, 정성까지 쉽게 따라 할 수는 없습니다.",
      "KEY INSIGHT 05 · 지속 가능한 성장\n좋은 상품을 만드는 것과 좋은 사업을 운영하는 것은 다릅니다. 꾸준히 유지할 수 있는 시스템과 구조가 필요합니다.",
      "KEY INSIGHT 06 · 확장이 반드시 성장은 아니다\n더 많은 것을 소유하고 더 큰 규모를 만드는 것만이 성공은 아닙니다. 자신의 본질을 지키며 오래 지속하는 것 또한 성장입니다.",
      "JUST BE's VIEW · 우리의 생각\n인생도 사업도 마찬가지입니다. 남들보다 앞서가기 위해 무리하기보다는, 내가 가진 것을 제대로 발견하고 그것을 나만의 방식으로 발전시키는 것이 중요합니다. 나이가 들수록 우리가 쌓아온 경험은 더욱 귀중한 자산이 됩니다. 지나온 시간 속에 새로운 가능성이 숨어 있을지도 모릅니다. 성장이란 무조건 커지는 것이 아니라, 시간이 지날수록 더욱 나다워지는 것인지도 모릅니다.",
      "TODAY'S QUESTION · 오늘의 질문\n내가 이미 가지고 있지만, 아직 제대로 활용하지 못하고 있는 자산은 무엇인가요?",
    ],
    practicalApplication:
      "① 내가 가진 경험과 재능 중 새로운 가치로 발전시킬 수 있는 것을 찾아보세요.\n② 완벽한 준비를 기다리기보다 감당할 수 있는 작은 규모로 시작해 보세요.\n③ 실패나 단점을 새로운 기회로 전환할 방법을 생각해 보세요.\n④ 무조건적인 확장보다 나만의 차별화된 가치를 만드는 데 집중하세요.\n⑤ 오늘 배운 것 중 한 가지를 선택해 직접 실행해 보세요.",
    links: [
      {
        label: "원문 보기: 롱블랙 — 실패 계산으로 버틴 10년",
        url: "https://longblack.co/note/2202",
      },
    ],
    sourceNote:
      "이 글은 롱블랙의 공개 콘텐츠를 소개하고 JUST BE의 시선과 실천 질문을 덧붙인 큐레이션입니다. 원문의 저작권은 롱블랙에 있습니다.",
    publicationStatus: "published",
  },

  /* ─────────────────────────────────────────────────────────────
   *  JUST BE 에디토리얼
   * ───────────────────────────────────────────────────────────── */
  {
    id: "listen-to-me",
    title: "좋은 대화의 시작,\n나에게 귀 기울이기",
    category: "GROWTH",
    excerpt: "표현과 공감 사이, 연기에서 찾은 자기성장의 실마리.",
    image: "/images/coaching.jpg",
    date: "2026.12.05",
    body: [
      "누군가를 잘 이해하고 싶을 때, 우리는 먼저 상대의 말에 집중합니다. 그런데 때로는 나의 마음이 어떤 상태인지 알아차리는 일도 필요합니다.",
      "긴장한 몸과 짧아진 호흡을 느끼는 것만으로도 잠시 멈출 여유가 생깁니다. 표현 훈련은 마음을 평가하기보다 지금의 상태를 관찰하는 데서 시작합니다.",
      "역할을 바꾸어 대화해 보면 같은 상황이 다르게 보이기도 합니다. 나와 다른 생각을 가진 사람의 문장을 말해 보며 새로운 질문을 만나는 것입니다.",
      "오늘 하루, 누군가의 말에 답하기 전에 나의 호흡을 한번 느껴보세요. 좋은 대화는 나에게 귀 기울이는 작은 멈춤에서 시작됩니다.",
    ],
    publicationStatus: "published",
  },
  {
    id: "first-scene",
    title: "무대 위의 첫걸음이\n일상을 바꾸는 순간",
    category: "ART & CULTURE",
    excerpt: "연기를 잘하기 전에, 나를 자유롭게 표현하는 경험에 대하여.",
    image: "/images/acting.jpg",
    date: "2026.12.03",
    body: [
      "처음 무대에 서는 순간은 누구에게나 낯섭니다. 어디에 손을 두어야 할지, 어떤 목소리를 내야 할지 망설여지기도 합니다.",
      "연기 연습은 그 낯섦을 천천히 받아들이는 과정입니다. 호흡을 느끼고 몸을 움직이고 상대의 말에 귀를 기울이는 동안, 정답을 찾기보다 순간에 머무는 법을 배웁니다.",
      "좋은 표현은 반드시 큰 목소리에서 나오지 않습니다. 자신의 이야기를 솔직하게 전하고 상대의 반응을 바라보는 것, 그 작은 시작이 장면을 만듭니다.",
      "무대 밖의 일상에도 그런 순간이 있습니다. 하고 싶었던 말을 건네는 날, 새로운 모임에 들어서는 날. 자신에게 작은 용기를 허락해 보세요.",
    ],
    publicationStatus: "published",
  },
  {
    id: "a-life-of-taste",
    title: "좋아하는 것이 있는 삶은,\n언제나 청춘이다",
    category: "LIFESTYLE",
    excerpt:
      "새로운 취향을 만나는 데 늦은 때란 없습니다. 일상의 작은 설렘에 관한 이야기.",
    image: "/images/travel.jpg",
    date: "2026.12.01",
    body: [
      "우리가 좋아하는 것들은 우리를 조금 더 나답게 만듭니다. 아침의 차 한 잔, 오래 마음에 남는 영화 한 장면, 새로운 풍경을 향한 발걸음처럼요.",
      "취향은 완성해야 할 숙제가 아닙니다. 낯선 것을 한 번 경험하고, 좋아하는 것을 한 번 더 해보는 시간 속에서 자연스럽게 깊어집니다. 중요한 것은 잘하는 일이 아니라 나를 기분 좋게 만드는 일을 알아가는 것입니다.",
      "혼자 누리는 취향도 좋지만, 함께 나누면 또 다른 이야기가 시작됩니다. 같은 책에서 다른 문장을 발견하고, 같은 풍경 앞에서 서로의 기억을 꺼내는 일. 그 만남이 일상에 새로운 색을 더합니다.",
      "이번 주에는 오래 미뤄둔 작은 관심에 시간을 내어보면 어떨까요. 삶의 새로운 장면은 생각보다 가까이 있을지 모릅니다.",
    ],
    publicationStatus: "published",
  },
];

/** 실제 활동 갤러리 (JB Acting Movement · 연극 · 단편영화) */
export const portfolioItems: ShowcaseItem[] = [
  {
    id: "jb-gallery-01",
    kind: "portfolio",
    title: "JB 액팅 무브먼트 · 움직임 수업",
    category: "JB Acting Movement",
    summary:
      "몸의 감각을 깨우는 움직임 수업. 각자의 속도로 몸을 열어가는 시간입니다.",
    image: "/images/gallery/jb-gallery-01.jpg",
    mediaUrl: "",
    body: ["JB 액팅 무브먼트 정규 워크숍의 움직임 수업 현장입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-02",
    kind: "portfolio",
    title: "JB 액팅 무브먼트 · 연기 워크숍",
    category: "JB Acting Movement",
    summary: "마주 보고 호흡을 맞추는 연기 워크숍의 한 장면.",
    image: "/images/gallery/jb-gallery-02.jpg",
    mediaUrl: "",
    body: ["파트너와 눈을 맞추며 감정을 나누는 워크숍 장면입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-03",
    kind: "portfolio",
    title: "JB 액팅 무브먼트 · 워크숍 단체 사진",
    category: "JB Acting Movement",
    summary: "워크숍을 마친 참가자들과 함께한 기념 사진.",
    image: "/images/gallery/jb-gallery-03.jpg",
    mediaUrl: "",
    body: ["수업을 마친 참가자들이 함께한 단체 사진입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-04",
    kind: "portfolio",
    title: "JB 액팅 무브먼트 · 수업을 마치며",
    category: "JB Acting Movement",
    summary: "한 해의 수업을 함께 마친 참가자들.",
    image: "/images/gallery/jb-gallery-04.jpg",
    mediaUrl: "",
    body: ["JB 액팅 무브먼트 수업의 마지막 날, 참가자들과 함께한 기록입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-05",
    kind: "portfolio",
    title: "단편영화 · 야외 촬영 현장",
    category: "단편영화",
    summary: "야외 로케이션에서 진행된 단편영화 촬영 현장.",
    image: "/images/gallery/jb-gallery-05.jpg",
    mediaUrl: "",
    body: ["카메라와 스태프가 함께한 야외 촬영 현장입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-06",
    kind: "portfolio",
    title: "단편영화 · 촬영 컷",
    category: "단편영화",
    summary: "촬영 현장의 배우들.",
    image: "/images/gallery/jb-gallery-06.jpg",
    mediaUrl: "",
    body: ["단편영화 촬영 중 배우들의 모습입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-07",
    kind: "portfolio",
    title: "단편영화 <제비연> 촬영 현장",
    category: "단편영화",
    summary: "시니어 배우들의 이야기를 담은 단편영화 촬영 현장.",
    image: "/images/gallery/jb-gallery-07.jpg",
    mediaUrl: "",
    body: ["JB 액팅 무브먼트 단편영화 <제비연> 촬영 현장입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-08",
    kind: "portfolio",
    title: "단편영화 상영회 현장",
    category: "단편영화",
    summary: "단편영화 상영회가 열린 현장.",
    image: "/images/gallery/jb-gallery-08.jpg",
    mediaUrl: "",
    body: ["JB 액팅 무브먼트 단편영화 상영회 현장입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-09",
    kind: "portfolio",
    title: "단편영화 · 야외 촬영 준비",
    category: "단편영화",
    summary: "야외 촬영을 준비하는 현장.",
    image: "/images/gallery/jb-gallery-09.jpg",
    mediaUrl: "",
    body: ["야외 촬영 세트와 배우의 모습입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-10",
    kind: "portfolio",
    title: "연극 <거의, 다 왔다> · 무대",
    category: "연극",
    summary: "각본·연출 이주리, 연극 <거의, 다 왔다>의 무대 장면.",
    image: "/images/gallery/jb-gallery-10.jpg",
    mediaUrl: "",
    body: ["2026년 11월 공연한 연극 <거의, 다 왔다>(제비연극)의 무대입니다. 각본·연출 이주리."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-11",
    kind: "portfolio",
    title: "연극 <거의, 다 왔다> · 무대 세트와 조명",
    category: "연극",
    summary: "공연을 위해 꾸민 무대 세트와 조명.",
    image: "/images/gallery/jb-gallery-11.jpg",
    mediaUrl: "",
    body: ["연극 <거의, 다 왔다>의 무대 세트와 조명입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-12",
    kind: "portfolio",
    title: "연극 <거의, 다 왔다> · 티켓박스",
    category: "연극",
    summary: "공연장 티켓박스에 걸린 <거의, 다 왔다> 포스터.",
    image: "/images/gallery/jb-gallery-12.jpg",
    mediaUrl: "",
    body: ["2026년 11월 6일~8일 공연한 연극 <거의, 다 왔다>(제비연극)의 포스터입니다. 각본·연출 이주리."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-13",
    kind: "portfolio",
    title: "연극 <거의, 다 왔다> · 배우의 장면",
    category: "연극",
    summary: "무대 위 두 배우의 연기 장면.",
    image: "/images/gallery/jb-gallery-13.jpg",
    mediaUrl: "",
    body: ["연극 <거의, 다 왔다>의 한 장면입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
  {
    id: "jb-gallery-14",
    kind: "portfolio",
    title: "연극 <거의, 다 왔다> · 공연을 마치고",
    category: "연극",
    summary: "공연을 마친 배우와 관객이 함께한 기념 사진.",
    image: "/images/gallery/jb-gallery-14.jpg",
    mediaUrl: "",
    body: ["공연 후 관객과 배우가 함께한 단체 사진입니다."],
    displayName: "",
    date: "",
    publicationStatus: "published",
    displayConsent: false,
  },
];

export function getBrand(id: BrandId) {
  return brands.find(b => b.id === id) ?? brands[0];
}

export function getProgramLine(program: Pick<Program, "brand" | "category">): ProgramLineId {
  if (program.brand === "club") return "club";
  if (program.category.includes("영화") || program.category.includes("작품 제작")) return "studio";
  return "academy";
}

export function getProgramBrandName(program: Pick<Program, "brand" | "category">) {
  const line = getProgramLine(program);
  if (line === "club") return "JB CLUB";
  if (line === "studio") return "JB STUDIO";
  return "JB ACADEMY";
}

export function getProgramBrandPath(program: Pick<Program, "brand" | "category">) {
  const line = getProgramLine(program);
  if (line === "club") return "/brands/club";
  if (line === "studio") return "/brands/studio";
  return "/brands/academy";
}

export function formatDate(date: string) {
  if (!date) return "일정 미정";
  const d = new Date(`${date}T12:00:00`);
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(d);
}

export function formatTimeLine(program: Pick<Program, "time" | "duration">) {
  return [program.time, program.duration].filter(Boolean).join(" · ");
}
