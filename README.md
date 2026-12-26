# JUST BE(저스트비) 공식 정적 웹사이트

나답게, 더 풍요롭게. — JB CLUB · JB ACADEMY · JB STUDIO · JB STYLE · JB LIFE  
React 19 + Vite 7 + TypeScript + wouter로 만든 **서버 없는 정적 사이트**입니다.  
Manus OAuth·`/api/trpc`·MySQL 의존성을 모두 제거했고, 콘텐츠는 `client/src/content/*.json`에 분리되어 있습니다(타입·공통 정보·헬퍼는 `client/src/lib/data.ts`). 관리자 페이지(`/admin`)에서 Pages CMS로 직접 수정할 수 있습니다.

## 빠른 시작

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/ (정적 산출물)
npm run preview    # dist/ 미리보기 (http://localhost:4173)
npm run check      # TypeScript 검사
```

> 이 작업 환경에는 Node가 PATH에 없어, 빌드할 때는  
> `export PATH=/workspace/.local/lib/python3.12/site-packages/nodejs_wheel/bin:$PATH` 후
> `node /workspace/.local/lib/python3.12/site-packages/nodejs_wheel/lib/node_modules/npm/bin/npm-cli.js install` 형태로 실행했습니다.  
> 일반 PC에서는 Node 20+ 와 npm만 있으면 위 명령 그대로 동작합니다.

## 산출물 구조

```
dist/
├─ index.html          # SPA 진입점 (해시 없음, 타이틀·OG·폰트 포함)
├─ 404.html            # index.html 복사본 — GitHub Pages 새로고침/직접 접근 대응
├─ _redirects          # Netlify · Cloudflare Pages SPA rewrite
├─ CNAME               # justbe.co.kr (GitHub Pages 커스텀 도메인용)
├─ robots.txt
├─ sitemap.xml
├─ assets/             # 해시된 JS·CSS
└─ images/             # 브랜드·프로그램·갤러리·매거진 이미지
```

`npm run build`는 `vite build` 뒤 `scripts/postbuild.mjs`를 실행해 `dist/index.html`을 `dist/404.html`로 복사하고 `dist/_redirects`를 만듭니다.

## 배포

### GitHub Pages (권장: 커스텀 도메인 `justbe.co.kr`)

1. 이 폴더를 Git 저장소로 만들어 GitHub에 푸시
2. Settings → Pages: Source = **GitHub Actions** (또는 `gh-pages` 브랜치에 `dist/` 푸시)
3. Custom domain에 `justbe.co.kr` 입력 (리포에 포함된 `client/public/CNAME`이 빌드 산출물로 복사됨)
4. DNS: `A @ 185.199.108.153 / .109 / .110 / .111`, `CNAME www → <계정>.github.io`
5. Actions 예시:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: github-pages }
    steps:
      - uses: actions/deploy-pages@v4
```

> `*.github.io/<저장소>/` 하위 경로로 임시 배포해야 할 때는 `VITE_BASE=/<저장소>/ npm run build`로
> 빌드하세요. 이미지 경로는 `asset()` 헬퍼가 BASE_URL 기준으로 풀어 줍니다.
> (앱 내부 route 링크는 루트 도메인 배포를 전제로 합니다.)

### Vercel

리포 루트의 `vercel.json`이 `npm run build` → `dist` 배포와 SPA rewrite를 설정합니다.  
프로젝트 Import → 도메인 `justbe.co.kr` 연결만 하면 됩니다.

### Cloudflare Pages / Netlify

- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback: `dist/_redirects` (`/* /index.html 200`)로 자동 처리됨

## 콘텐츠 수정 방법

### 관리자 페이지 (Pages CMS, 권장)

1. `https://justbe.co.kr/admin` 접속 → **관리자 화면 열기 (Pages CMS)**
2. GitHub 계정으로 로그인(최초 1회 저장소 접근 허용)
3. **프로그램 관리 · 매거진 · 인사이트 · 활동 갤러리 사진**을 추가·수정·삭제하고 저장 → 약 1분 뒤 자동 배포

- 설정 파일: 저장소 루트의 `.pages.yml` (https://app.pagescms.org/romanticlalalee-justbe/justbe-site)
- 이미지 업로드: `client/public/images/`에 저장되고 `/images/...` 경로로 사이트에 연결됩니다.
- **공개 상태**가 `draft`/`archived`인 항목은 사이트에서 숨겨집니다.
- `/admin`은 메뉴·사이트맵에 노출되지 않고(`robots.txt` 차단 + `noindex`), `dist/admin/index.html`로 200 응답합니다.

### 코드로 직접 수정할 때

| 무엇 | 어디 |
|---|---|
| 모집 중/지난 프로그램 | `client/src/content/programs.json` (`registrationOpen: true`면 홈·프로그램 상단 '모집 중'과 신청 페이지가 열림) |
| 매거진·인사이트 글 | `client/src/content/magazine.json` (`links` = 관련 릴스·원문 링크, `sourceNote` = 출처 안내, `series: "롱블랙 인사이트"` = 주 1회 코너) |
| 활동 갤러리 | `client/src/content/gallery.json` (JB Acting Movement · 연극 · 단편영화) |
| 타입 · 연락처 · 브랜드 · 헬퍼 | `client/src/lib/data.ts` (`CONTACT`, `brands`, `initialPrograms`, `initialArticles`, `portfolioItems`) |
| 5개 브랜드 라인업 | `client/src/lib/brandLines.ts` |
| 한 줄 소개·철학·대표 소개 | `client/src/pages/Brand.tsx`, `client/src/pages/Home.tsx` |
| 푸터 표기 | `client/src/components/SiteLayout.tsx` |

### 새 프로그램 추가 예시 (JSON 항목)

```jsonc
{
  id: "my-program",                 // URL /programs/my-program
  brand: "coaching",                // club | movement(academy) | coaching(academy)
  title: "프로그램 이름",
  category: "8주 프로그램",
  date: "2027-03-02",
  time: "11:00 ~ 14:00",
  duration: "매주 화요일 · 3시간 · 총 8주",
  place: "장소",
  capacity: 8,
  audience: "대상",
  fee: "참가비",
  description: "소개\n줄바꿈 가능",
  image: "/images/programs/xxx.jpg", // client/public/images/... 에 파일을 넣고 경로 기입
  registrationOpen: true,             // true면 '신청·문의하기' 버튼(/apply/:id) 표시
  contactNote: "신청 및 문의: 전화 010-4300-2650 또는 @jb_just_be DM",
}
```

- 포스터처럼 글자가 있는 세로 이미지를 카드에 쓸 때는 `imageFit: "contain"`을 주면 잘리지 않습니다.
- 추가 포스터(커리큘럼 이미지 등)는 `posters: ["/images/...png"]`로 상세 페이지에 붙입니다.
- 프로그램·글 이미지는 `client/public/images/` 아래에 두면 `dist/images/...`로 그대로 복사됩니다.
  큰 휴대폰 사진은 긴 변 1600px·JPEG 품질 82 정도로 줄여 두는 것을 권장합니다 (현재 모든 이미지 정리 완료, 전체 약 15MB).

### 새 글 추가 예시 (JSON 항목)

```jsonc
{
  id: "new-story",
  title: "제목\n부제",
  category: "INSIGHT",              // JOURNAL 필터: INTERVIEW · INSIGHT · ESSAY · THINK BIG · GROWTH · ART & CULTURE · LIFESTYLE
  excerpt: "한두 문장 요약",
  image: "/images/....jpg",
  date: "2026.12.24",
  body: ["문단1", "문단2\n줄바꿈 유지"],
  links: [{ label: "관련 릴스", url: "https://www.instagram.com/reel/..." }],
  sourceNote: "출처·인용 안내",
  practicalApplication: "① ...\n② ...", // 선택 — '오늘의 실천' 박스로 표시
  series: "롱블랙 인사이트",          // 선택 — Journal 상단 코너 카드에 연결됨
}
```

## 구현 메모

- **라우팅**: wouter. `/programs`, `/programs/:id`, `/apply/:id`, `/magazine`, `/magazine/:id`, `/gallery`, `/about`, `/brands/:id`, `/join`, `/corporate`, `/admin`. 기존 주소(`/acting`, `/coaching`, `/studio`, `/insight`, `/brands/movement`, `/brands/coaching`)는 리다이렉트로 호환.
- **관리자**: `/admin`은 Pages CMS 바로가기·사용 안내 페이지입니다. Manus OAuth·이미지 업로드 API·서버(Express·Drizzle·MySQL) 등 기존 Manus 기능은 제거되었고, 콘텐츠 편집은 Pages CMS가 GitHub에 커밋(→ GitHub Actions 자동 배포)하는 방식입니다.
- **신청·문의**: 가짜 결제/DB 저장 없이 온라인 신청서(`CONTACT.applyFormUrl`, Google Forms), `tel:+821043002650`, `https://ig.me/m/jb_just_be`로 연결합니다. 온라인 신청서는 Google Forms로 접수되며 이름·연락처는 신청 확인 및 안내 연락 목적으로만 사용합니다. 홈페이지 자체는 결제를 진행하지 않습니다.
- **SEO**: `client/index.html`에 기본 title·description·OG·Twitter 카드, 페이지 이동 시 `usePageMeta`로 문서 제목을 갱신합니다. 정적 HTML은 SPA 셸이라, 검색 노출을 더 강화하려면 추후 프리렌더(예: `vite-plugin-ssg`/`react-snap`)를 추가할 수 있습니다.
- **디자인**: 기존 아이보리(`#f7f5ef`)·딥올리브(`#38432f`)·잉크(`#242820`), Cormorant Garamond + Noto Serif KR + Noto Sans KR, 5개 라인업 카드·갤러리·대표 소개·푸터를 유지했습니다.
