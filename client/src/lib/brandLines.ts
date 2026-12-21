import type { BrandId } from "@/lib/data";

export type BrandLineId = "club" | "academy" | "studio" | "style" | "life";

export interface BrandLine {
  id: BrandLineId;
  name: string;
  koreanName: string;
  category: string;
  description: string;
  detail: string;
  image: string;
  activities: string[];
  legacyProgramBrands: BrandId[];
}

export const brandLines: BrandLine[] = [
  {
    id: "club",
    name: "JB CLUB",
    koreanName: "커뮤니티",
    category: "COMMUNITY · 취향과 만남",
    description: "성장과 취향을 함께 나누는 라이프스타일 커뮤니티",
    detail: "좋은 사람들과 새로운 취향을 만나고, 여행과 문화·살롱·취미를 함께 누리며 나다운 일상의 장면을 만들어갑니다.",
    image: "/images/travel.jpg",
    activities: ["취향 커뮤니티", "살롱과 문화 모임", "여행과 웰니스", "취미와 페스티벌"],
    legacyProgramBrands: ["club"],
  },
  {
    id: "academy",
    name: "JB ACADEMY",
    koreanName: "표현·교육",
    category: "ACADEMY · 배움과 표현",
    description: "비즈니스 액팅, 리더십·스피치, 연기·자기표현 교육",
    detail: "연기 기반 훈련을 비즈니스 커뮤니케이션과 리더십, 스피치, 자기표현 교육으로 연결합니다. 기존 연기·코칭 프로그램을 한 곳에서 만날 수 있습니다.",
    image: "/images/acting.jpg",
    activities: ["비즈니스 액팅", "리더십과 커뮤니케이션", "스피치·프레젠테이션", "연기·자기표현"],
    legacyProgramBrands: ["movement", "coaching"],
  },
  {
    id: "studio",
    name: "JB STUDIO",
    koreanName: "영화·공연",
    category: "STUDIO · 영화와 공연",
    description: "영화·연극·영상 콘텐츠 제작",
    detail: "이야기를 함께 구상하고 장면으로 완성합니다. ‘우리의 첫 영화, 연극작품 만들기’ 프로젝트를 비롯해 영화·연극·영상 콘텐츠 제작을 다룹니다.",
    image: "/images/theatre.jpg",
    activities: ["단편영화 제작", "연극 작품 만들기", "공연과 무대", "영상 콘텐츠"],
    legacyProgramBrands: ["movement"],
  },
  {
    id: "style",
    name: "JB STYLE",
    koreanName: "패션·뷰티",
    category: "STYLE · 패션과 뷰티",
    description: "저스트비 감성의 의류·가방·소품 굿즈 및 스타일·뷰티 라이프",
    detail: "나를 표현하는 감각과 일상의 아름다움을 함께 탐색합니다. 의류·가방·소품과 스타일·뷰티 콘텐츠를 준비하는 영역입니다.",
    image: "/images/coaching.jpg",
    activities: ["스타일과 자기표현", "뷰티 라이프", "의류와 가방", "저스트비 감성 굿즈"],
    legacyProgramBrands: [],
  },
  {
    id: "life",
    name: "JB LIFE",
    koreanName: "여행·매거진",
    category: "LIFE · 여행과 영감",
    description: "웰니스, 여행, 영감과 일상을 담은 라이프스타일 매거진",
    detail: "여행과 웰니스, 생각과 영감의 이야기를 기록합니다. JB LIFE 매거진에서 삶을 넓히는 글과 일상의 시선을 만나보세요.",
    image: "/images/books.jpg",
    activities: ["웰니스", "여행과 문화", "라이프스타일 매거진", "영감과 일상"],
    legacyProgramBrands: ["club"],
  },
];

export function findBrandLine(id: string) {
  return brandLines.find(line => line.id === id);
}
