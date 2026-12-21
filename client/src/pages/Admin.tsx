import { useEffect } from "react";
import { Link } from "wouter";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Github,
  Image as ImageIcon,
  MousePointerClick,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { usePageMeta } from "@/lib/usePageMeta";
import "./Admin.css";

/** Pages CMS 관리 화면 (GitHub 로그인 필요) */
const ADMIN_URL = "https://app.pagescms.org/romanticlalalee-justbe/justbe-site";
const REPO_URL = "https://github.com/romanticlalalee-justbe/justbe-site";

const steps = [
  {
    number: "01",
    title: "GitHub로 로그인",
    description:
      "새 탭에서 'Sign in with GitHub'를 누르고 주리님의 GitHub 계정으로 로그인합니다. (Gmail로 만든 계정이면 Google 로그인으로 이어서 로그인할 수 있어요.) 처음 한 번만 Pages CMS가 justbe-site 저장소에 접근하도록 허용하면, 다음부터는 바로 열립니다.",
    icon: Github,
  },
  {
    number: "02",
    title: "수정할 항목 · 사진 선택 후 저장",
    description:
      "왼쪽 메뉴에서 '프로그램 관리', '매거진 · 인사이트', '활동 갤러리 사진' 중 하나를 골라 추가 · 수정 · 삭제한 뒤 저장(Save)을 누릅니다.",
    icon: MousePointerClick,
  },
  {
    number: "03",
    title: "약 1분 뒤 justbe.co.kr 자동 반영",
    description:
      "저장하면 GitHub에 자동으로 기록되고, 배포가 끝나는 약 1분 뒤 홈페이지에 그대로 반영됩니다. 새로고침해서 확인해 보세요.",
    icon: RefreshCw,
  },
];

const editableSections = [
  {
    title: "프로그램 관리",
    description:
      "제목, 모집 중 여부, 일정 · 장소 · 정원 · 참가비, 커리큘럼, 대표 이미지와 추가 포스터를 고칩니다.",
    icon: CalendarDays,
  },
  {
    title: "매거진 · 인사이트",
    description:
      "새 글을 쓰거나 제목, 카테고리, 날짜, 요약, 본문 문단, 함께 보기 링크, 대표 이미지를 고칩니다.",
    icon: BookOpen,
  },
  {
    title: "활동 갤러리 사진",
    description:
      "사진을 새로 올리거나 지우고, 제목 · 카테고리(활동 유형) · 캡션을 다듬습니다.",
    icon: ImageIcon,
  },
];

export default function Admin() {
  usePageMeta(
    "관리자",
    "JUST BE(저스트비) 관리자 페이지 — Pages CMS에서 프로그램, 매거진, 갤러리 사진을 직접 수정합니다."
  );

  // 검색엔진에 노출되지 않도록 이 페이지에만 noindex를 붙입니다.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);

  return (
    <div className="admin-page page-shell">
      <header className="admin-header">
        <span className="eyebrow">JUST BE ADMIN · 관리자 안내</span>
        <h1 className="serif">
          JUST BE 관리자<span aria-hidden="true">.</span>
        </h1>
        <p className="admin-lead">
          홈페이지의 프로그램, 매거진 글, 활동 갤러리 사진을
          <br />
          GitHub 로그인만으로 직접 추가 · 수정 · 삭제할 수 있습니다.
        </p>
      </header>

      <section className="admin-launch" aria-labelledby="admin-launch-heading">
        <div className="admin-launch-copy">
          <span className="admin-launch-label">PAGES CMS</span>
          <h2 className="serif" id="admin-launch-heading">
            관리자 화면 열기
          </h2>
          <p>
            새 탭에서 Pages CMS 관리 화면이 열립니다.
            <br />
            GitHub 계정으로 로그인해 주세요.
          </p>
        </div>
        <a
          className="button button-ivory admin-launch-button"
          href={ADMIN_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          관리자 화면 열기 (Pages CMS)
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>
      </section>

      <section className="admin-section" aria-labelledby="admin-steps-heading">
        <div className="admin-section-heading">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2 className="serif" id="admin-steps-heading">
            이렇게 사용하세요
          </h2>
        </div>
        <ol className="admin-steps">
          {steps.map(step => {
            const Icon = step.icon;
            return (
              <li className="admin-step" key={step.number}>
                <span className="admin-step-number serif" aria-hidden="true">
                  {step.number}
                </span>
                <span className="admin-step-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <h3 className="serif">{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="admin-section" aria-labelledby="admin-edit-heading">
        <div className="admin-section-heading">
          <span className="eyebrow">WHAT YOU CAN EDIT</span>
          <h2 className="serif" id="admin-edit-heading">
            무엇을 바꿀 수 있나요?
          </h2>
        </div>
        <div className="admin-edit-grid">
          {editableSections.map(item => {
            const Icon = item.icon;
            return (
              <article className="admin-edit-card" key={item.title}>
                <span className="admin-edit-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.4} />
                </span>
                <h3 className="serif">{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
        <p className="admin-image-note">
          <ImageIcon size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>
            사진은 어떤 이미지 칸에서든 <strong>Upload</strong>로 새로 올리거나 보관함에서
            고를 수 있습니다. 올린 사진은 사이트의 <code>/images</code> 폴더에 저장됩니다.
          </span>
        </p>
      </section>

      <section className="admin-notes" aria-labelledby="admin-notes-heading">
        <div className="admin-notes-title">
          <ShieldCheck size={21} strokeWidth={1.5} aria-hidden="true" />
          <h2 id="admin-notes-heading">알아 두세요</h2>
        </div>
        <ul>
          <li>
            이 페이지는 홈페이지 메뉴에 나오지 않습니다. 주소(<code>/admin</code>)를 아는
            분만 열 수 있고, 실제 내용 수정은 GitHub에 로그인한 주리님 계정만 할 수 있습니다.
          </li>
          <li>
            저장하면 GitHub에 기록이 남아 실수해도 되돌릴 수 있습니다. 사이트 반영까지는 약
            1분이 걸립니다.
          </li>
          <li>
            항목의 <strong>공개 상태</strong>를 '임시저장'이나 '보관'으로 바꾸면 홈페이지에서는
            숨겨집니다. 다시 '공개'로 바꾸면 나타납니다.
          </li>
          <li>
            관리자 화면이 열리지 않으면 GitHub 로그인 상태와 justbe-site 저장소 접근 허용
            여부를 먼저 확인해 주세요.
          </li>
        </ul>
      </section>

      <div className="admin-footer-links">
        <Link href="/" className="text-link">
          홈페이지 보기 <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
        <a
          href={REPO_URL}
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub 저장소 보기 <ArrowUpRight size={19} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
