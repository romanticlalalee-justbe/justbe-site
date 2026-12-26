import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, X, ArrowUp, Plus, Minus, Share2 } from "lucide-react";
import { asset } from "@/lib/asset";
import { CONTACT } from "@/lib/data";

const links = [
  { path: "/brands/club", label: "JB CLUB" },
  { path: "/brands/academy", label: "JB ACADEMY" },
  { path: "/brands/studio", label: "JB STUDIO" },
  { path: "/brands/style", label: "JB STYLE" },
  { path: "/brands/life", label: "JB LIFE" },
  { path: "/programs", label: "프로그램" },
  { path: "/gallery", label: "갤러리" },
  { path: "/magazine", label: "매거진" },
];

export function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <img
      className={footer ? "brand-logo brand-logo-footer" : "brand-logo"}
      src={asset("/images/just-be-logo.png")}
      alt="JUST BE"
    />
  );
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  const [path] = useLocation();
  const [menu, setMenu] = useState(false);
  const [large, setLarge] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const shareMessageTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const announceShare = (message: string) => {
    setShareMessage(message);
    if (shareMessageTimer.current) clearTimeout(shareMessageTimer.current);
    shareMessageTimer.current = setTimeout(() => setShareMessage(""), 2800);
  };
  const copyPageUrl = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const field = document.createElement("textarea");
        field.value = url;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Clipboard copy failed");
      }
      announceShare("페이지 링크를 복사했습니다.");
    } catch {
      announceShare("복사할 수 없습니다. 주소창에서 링크를 복사해 주세요.");
    }
  };
  const sharePage = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: document.title || "JUST BE",
          text: "JUST BE — 나답게, 더 풍요롭게.",
          url: window.location.href,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copyPageUrl();
  };

  useEffect(
    () => () => {
      if (shareMessageTimer.current) clearTimeout(shareMessageTimer.current);
    },
    []
  );
  useEffect(() => {
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("large-text", large);
  }, [large]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        본문 바로가기
      </a>
      <div className="edition-bar">
        <span>THE ART OF LIVING, TOGETHER</span>
        <span>JUST BE · 나답게, 더 풍요롭게</span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" aria-label="JUST BE 홈">
            <Wordmark />
          </Link>
          <span className="header-brand-title" aria-hidden="true">
            JUST BE
          </span>
          <nav className="desktop-nav" aria-label="주요 메뉴">
            {links.map(l => (
              <Link
                key={l.path}
                href={l.path}
                className={path.startsWith(l.path) ? "active" : ""}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="font-toggle"
              onClick={() => setLarge(!large)}
              aria-label={large ? "기본 글씨 크기로" : "글씨 크게 보기"}
              aria-pressed={large}
            >
              <span>가</span>
              {large ? <Minus size={12} /> : <Plus size={12} />}
            </button>
            <Link href="/join" className="join-link">
              회원 안내
              <ArrowUpRight size={17} />
            </Link>
            <button
              ref={toggle}
              className="menu-toggle"
              aria-label={menu ? "메뉴 닫기" : "전체 메뉴 열기"}
              aria-expanded={menu}
              aria-controls="mobile-nav"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="모바일 메뉴">
            {links.map(l => (
              <Link key={l.path} href={l.path}>
                {l.label}
                <ArrowUpRight size={20} />
              </Link>
            ))}
            <Link href="/corporate">기업교육 문의</Link>
            <Link href="/join">회원 안내</Link>
            <a href={CONTACT.applyFormUrl} target="_blank" rel="noopener noreferrer">
              온라인 신청서 작성하기
            </a>
            <a href={CONTACT.phoneHref}>전화 문의 · {CONTACT.phoneDisplay}</a>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
              인스타그램 · {CONTACT.instagramHandle}
            </a>
          </nav>
        )}
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <Link href="/" aria-label="JUST BE 홈">
              <Wordmark footer />
            </Link>
            <p>
              나다운 오늘, 더 풍요로운 내일.
              <br />
              삶과 예술, 배움이 만나는 곳.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <span>OUR BRANDS</span>
              {links.slice(0, 5).map(l => (
                <Link key={l.path} href={l.path}>
                  {l.label}
                </Link>
              ))}
            </div>
            <div>
              <span>EXPLORE</span>
              <Link href="/programs">프로그램 안내</Link>
              <Link href="/magazine">매거진 · 인사이트</Link>
              <Link href="/gallery">활동 갤러리</Link>
              <Link href="/join">회원 안내</Link>
              <Link href="/corporate">기업교육 문의</Link>
            </div>
            <div>
              <span>CONTACT</span>
              <a href={CONTACT.applyFormUrl} target="_blank" rel="noopener noreferrer">
                온라인 신청서 작성하기
              </a>
              <a href={CONTACT.phoneHref}>전화 {CONTACT.phoneDisplay}</a>
              <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
                인스타그램 {CONTACT.instagramHandle}
              </a>
              <a href={CONTACT.instagramDmUrl} target="_blank" rel="noreferrer">
                인스타그램 DM 보내기
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 JUST BE(저스트비). 나답게, 더 풍요롭게. · 대표 이주리</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="페이지 맨 위로 이동"
          >
            BACK TO TOP <ArrowUp size={16} />
          </button>
        </div>
        <p className="footer-business-info">
          상호 저스트비 <span>·</span> 대표 이주리 <span>·</span> 사업자등록번호 525-53-01260
        </p>
        <p className="footer-disclaimer">
          JUST BE(저스트비) 공식 홈페이지입니다. 프로그램 신청·문의는 온라인 신청서, 전화{" "}
          {CONTACT.phoneDisplay} 또는 인스타그램 {CONTACT.instagramHandle} DM으로 받으며,
          홈페이지에서는 결제를 진행하지 않습니다. 온라인 신청서는 Google Forms로 접수되며,
          입력하신 이름·연락처는 신청 확인 및 안내 연락 목적으로만 사용합니다. 활동 갤러리의 사진은
          실제 JUST BE 활동 기록이고, 그 밖의 일부 이미지는 분위기를 전하는 연출·참고 이미지입니다.
        </p>
      </footer>
      <div className="site-share-control">
        {shareMessage && (
          <div className="share-feedback" role="status" aria-live="polite">
            {shareMessage}
          </div>
        )}
        <button
          type="button"
          className="site-share-button"
          onClick={() => void sharePage()}
          aria-label="현재 페이지 공유하기"
        >
          <Share2 size={20} aria-hidden="true" />
          <span>공유</span>
        </button>
      </div>
    </>
  );
}
