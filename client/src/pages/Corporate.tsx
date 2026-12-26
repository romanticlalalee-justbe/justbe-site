import { ClipboardList, Instagram, Phone } from "lucide-react";
import { CONTACT } from "@/lib/data";
import { asset } from "@/lib/asset";
import { usePageMeta } from "@/lib/usePageMeta";

const programs = [
  {
    topic: "소통과 공감",
    detail: "역할 연습을 통해 상대의 입장을 경험하고 조직의 대화를 바꿉니다.",
  },
  {
    topic: "자신감과 표현",
    detail: "호흡·표정·시선·목소리를 다듬어 프레젠테이션과 스피치의 자신감을 키웁니다.",
  },
  {
    topic: "공감 리더십",
    detail: "리더의 말과 태도를 점검하고 구성원의 가능성을 이끌어내는 소통을 연습합니다.",
  },
  {
    topic: "팀워크와 협업",
    detail: "즉흥과 역할극으로 서로 다른 속도를 존중하며 함께 움직이는 방법을 찾습니다.",
  },
];

export default function Corporate() {
  usePageMeta(
    "기업·기관 교육 문의",
    "JUST BE(저스트비) 기업·기관 교육 — 연기 기반의 참여형 교육으로 소통, 공감, 리더십을 새롭게 연습합니다."
  );
  return (
    <div className="page-shell">
      <section className="corporate-intro">
        <div>
          <span className="eyebrow">JB ACADEMY · FOR ORGANIZATIONS</span>
          <h1>
            역할을 경험하면,
            <br />
            관계의 가능성이 열립니다.
          </h1>
          <p>
            연기 기반의 참여형 교육으로 소통, 공감, 리더십을 새롭게 연습합니다. 기업과 기관의
            목적에 맞는 배움의 경험을 함께 그려보세요.
          </p>
          <div className="corporate-types">
            <span>기업교육</span>
            <span>기관 특강</span>
            <span>그룹교육</span>
          </div>
        </div>
        <img
          src={asset("/images/coaching.jpg")}
          alt="원형으로 모여 대화하는 교육 분위기 참고 사진"
        />
      </section>

      <section className="section" aria-labelledby="corporate-programs-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PROGRAMS FOR TEAMS</span>
            <h2 id="corporate-programs-heading">이런 배움을 함께합니다</h2>
          </div>
          <p>대상과 인원, 시간에 맞추어 참여형 워크숍·특강·소그룹 코칭으로 구성합니다.</p>
        </div>
        <div className="brand-line-activities">
          {programs.map((item, index) => (
            <article key={item.topic}>
              <span>0{index + 1}</span>
              <strong>{item.topic}</strong>
              <p style={{ marginTop: 10, fontSize: "0.82rem", lineHeight: 1.7 }}>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="form-shell" style={{ paddingLeft: 0, paddingRight: 0, paddingBottom: 0 }}>
        <div className="contact-card">
          <h2 className="serif">기업·기관 교육 문의</h2>
          <dl>
            <div>
              <dt>문의 내용</dt>
              <dd>
                교육 대상·인원, 희망 주제, 일정과 장소를 알려주시면 맞춤 구성을 제안해
                드립니다.
              </dd>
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
          <p className="subtle-note">
            온라인 신청서의 신청 구분에서 '기업·단체 비즈니스 액팅/스피치 문의'를 선택하시거나,
            전화 또는 인스타그램 DM으로 직접 연결됩니다. 입력하신 내용은 문의 응대 목적으로만
            사용합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
