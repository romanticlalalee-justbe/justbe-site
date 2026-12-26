/**
 * JUST BE(저스트비) 공식 사이트 콘텐츠 — 정적 데이터 모듈.
 * 예전 시제품 시절 MySQL/tRPC로 제공하던 내용을 그대로 옮겨와, 서버 없이 빌드에 포함된다.
 * 프로그램·매거진·갤러리 콘텐츠는 client/src/content/*.json 으로 분리되어 있고,
 * Pages CMS(app.pagescms.org)에서 수정하면 JSON이 커밋되어 자동으로 재배포된다.
 * 이 파일은 타입·공통 정보(CONTACT·brands)·헬퍼 함수와 콘텐츠 JSON 재수출을 담당한다.
 */

import programsData from "../content/programs.json";
import magazineData from "../content/magazine.json";
import galleryData from "../content/gallery.json";

export type BrandId = "club" | "movement" | "coaching";
export type ProgramLineId = "club" | "academy" | "studio" | "style" | "life";
export type PublicationStatus = "draft" | "published" | "archived";
export type ShowcaseKind = "portfolio" | "notice" | "testimonial";

/** 공식 문의 채널 (신청·문의는 온라인 신청서, 전화 또는 인스타그램 DM으로 연결) */
export const CONTACT = {
  phoneDisplay: "010-4300-2650",
  phoneHref: "tel:+821043002650",
  instagramHandle: "@jb_just_be",
  instagramUrl: "https://www.instagram.com/jb_just_be/",
  instagramDmUrl: "https://ig.me/m/jb_just_be",
  /** 온라인 신청서 (Google Forms) — JUST BE 회원 가입 및 프로그램 신청 */
  applyFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfQ0nup3-flBrODfN65TRGaHJxtmq1sVh9RcjZOQgvz67d6ag/viewform",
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
  /** date 대신 화면에 표시할 일정 문구 (예: 2027년 1월 ~ 2월 말) */
  dateLabel?: string;
  /** 프로그램별 신청·문의처 이름 (예: 해오름국어논술학원) */
  contactName?: string;
  /** 프로그램별 신청·문의 전화번호 (없으면 CONTACT.phoneDisplay 사용) */
  contactPhone?: string;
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
  imageCaption?: string;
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


/* ─────────────────────────────────────────────────────────────
 *  콘텐츠 데이터 (Pages CMS에서 편집하는 JSON)
 *  - 프로그램 : client/src/content/programs.json
 *  - 매거진   : client/src/content/magazine.json
 *  - 갤러리   : client/src/content/gallery.json
 *  JSON 필드 정의는 .pages.yml, 타입은 위 Program · Article · ShowcaseItem 을 기준으로 합니다.
 * ───────────────────────────────────────────────────────────── */
export const initialPrograms: Program[] = programsData as unknown as Program[];

export const initialArticles: Article[] = magazineData as unknown as Article[];

/** 실제 활동 갤러리 (JB Acting Movement · 연극 · 단편영화) */
export const portfolioItems: ShowcaseItem[] = galleryData as unknown as ShowcaseItem[];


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

/** 일정 표시 — dateLabel이 있으면 그 문구를, 없으면 날짜를 형식에 맞춰 표시 */
export function getProgramDateLabel(program: Pick<Program, "date" | "dateLabel">) {
  return program.dateLabel?.trim() || formatDate(program.date);
}

/** 전화번호를 tel: 링크로 변환 (010-4300-2650 → tel:+821043002650) */
export function phoneToHref(phone: string) {
  const digits = phone.replace(/[^\d]/g, "");
  if (!digits) return CONTACT.phoneHref;
  return digits.startsWith("0") ? `tel:+82${digits.slice(1)}` : `tel:${digits}`;
}

/** 프로그램별 신청·문의 전화번호 (지정하지 않으면 JUST BE 대표 번호) */
export function getProgramContact(program: Pick<Program, "contactName" | "contactPhone">) {
  const phoneDisplay = program.contactPhone?.trim() || CONTACT.phoneDisplay;
  return {
    name: program.contactName?.trim() || "",
    phoneDisplay,
    phoneHref: phoneToHref(phoneDisplay),
  };
}
