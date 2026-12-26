import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  HeartHandshake,
  Instagram,
  Phone,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";
import { CONTACT } from "@/lib/data";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Join() {
  usePageMeta(
    "JB 회원 안내",
    "JB CLUB·JB ACADEMY 회원 안내 — JUST BE와 함께하는 방법을 온라인 신청서, 전화 또는 인스타그램 DM으로 문의해 주세요."
  );
  return (
    <div className="form-shell">
      <div className="page-title">
        <span className="eyebrow">JOIN THE JUST BE</span>
        <h1>
          나다운 삶을,
          <br />
          함께 만들어 갑니다.
        </h1>
        <p>취향과 예술, 배움으로 연결되는 JUST BE 회원 안내입니다.</p>
      </div>

      <div className="benefits">
        <div>
          <HeartHandshake size={26} />
          <h3>취향으로 이어지는 만남</h3>
          <p>좋은 사람들과 함께하는 JB CLUB 커뮤니티의 새로운 가능성.</p>
        </div>
        <div>
          <BookOpen size={26} />
          <h3>다섯 가지 브랜드, 하나의 발견</h3>
          <p>문화와 예술, 자기성장 프로그램을 한눈에.</p>
        </div>
        <div>
          <Sparkles size={26} />
          <h3>내 일상을 위한 영감</h3>
          <p>라이프스타일과 배움의 이야기를 담은 매거진.</p>
        </div>
      </div>

      <div className="contact-card" style={{ marginTop: 34 }}>
        <h2 className="serif">회원 신청·문의</h2>
        <dl>
          <div>
            <dt>모집</dt>
            <dd>JB CLUB · JB ACADEMY 회원 및 프로그램 참여자</dd>
          </div>
          <div>
            <dt>방법</dt>
            <dd>온라인 신청서를 작성하시거나, 전화 또는 인스타그램 DM으로 이름과 관심 분야를 알려주세요.</dd>
          </div>
          <div>
            <dt>전화</dt>
            <dd>
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </dd>
          </div>
          <div>
            <dt>인스타그램</dt>
            <dd>
              <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
                {CONTACT.instagramHandle}
              </a>
            </dd>
          </div>
        </dl>
        <div className="contact-actions">
          <a
            className="button"
            href={CONTACT.applyFormUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ClipboardList size={19} aria-hidden="true" />
            온라인 신청서 작성하기
          </a>
          <a className="button button-outline" href={CONTACT.phoneHref}>
            <Phone size={19} aria-hidden="true" />
            전화 문의 {CONTACT.phoneDisplay}
          </a>
          <a
            className="button button-outline"
            href={CONTACT.instagramDmUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={19} aria-hidden="true" />
            인스타그램 DM 보내기
          </a>
        </div>
      </div>

      <Link href="/programs" className="button" style={{ width: "100%", marginTop: 22 }}>
        프로그램 먼저 둘러보기
        <ArrowRight size={20} />
      </Link>
      <p className="subtle-note" style={{ marginTop: 18 }}>
        홈페이지에서는 회원 계정을 만들지 않습니다. 온라인 신청서는 Google Forms로 접수되며,
        입력하신 이름·연락처는 신청 확인 및 안내 연락 목적으로만 사용하고 목적 달성 후
        파기합니다.
      </p>
    </div>
  );
}
