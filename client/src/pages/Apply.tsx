import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight, ClipboardList, Info, Instagram, Phone } from "lucide-react";
import {
  CONTACT,
  getProgramBrandName,
  getProgramContact,
  getProgramDateLabel,
} from "@/lib/data";
import { useSiteContent } from "@/lib/SiteContent";
import { usePageMeta } from "@/lib/usePageMeta";
import NotFound from "./NotFound";

export default function Apply({ id }: { id: string }) {
  const { programs } = useSiteContent();
  const program = programs.find(p => p.id === id);
  usePageMeta(
    program ? `${program.title.replace("\n", " ")} 신청·문의` : undefined,
    program?.description.slice(0, 120)
  );
  if (!program) return <NotFound />;
  const contact = getProgramContact(program);

  const rows: [string, string][] = [
    ["프로그램", program.title],
    ["브랜드", getProgramBrandName(program)],
    ["일정", `${getProgramDateLabel(program)} ${program.time}`.trim()],
  ];
  if (program.duration) rows.push(["소요 시간", program.duration]);
  rows.push(["장소", program.place]);
  if (program.audience) rows.push(["대상", program.audience]);
  if (program.capacity > 0) rows.push(["정원", `${program.capacity}명`]);
  if (program.fee) rows.push(["참가비", program.fee]);
  if (program.includes) rows.push(["포함 사항", program.includes]);

  return (
    <div className="page-shell">
      <div className="breadcrumbs">
        <Link href="/programs">프로그램</Link>
        <span>/</span>
        <span>{program.title}</span>
      </div>
      <div className="page-title">
        <span className="eyebrow">
          {program.registrationOpen ? "PROGRAM APPLICATION · 신청 안내" : "PROGRAM ARCHIVE"}
        </span>
        <h1>
          {program.registrationOpen ? (
            <>
              새로운 만남을 위한
              <br />
              작은 첫걸음.
            </>
          ) : (
            <>
              함께했던 시간,
              <br />
              활동 기록.
            </>
          )}
        </h1>
        <p>
          {program.registrationOpen
            ? `온라인 신청서를 작성하시거나 ${
                contact.name ? `${contact.name} ${contact.phoneDisplay}` : "전화"
              } 또는 인스타그램 DM으로 편하게 신청·문의해 주세요. 홈페이지에서는 결제가 진행되지 않습니다.`
            : "이 프로그램은 이미 진행이 끝났습니다. 다음 일정이 열리면 프로그램 페이지와 인스타그램으로 안내합니다."}
        </p>
      </div>

      <div className="detail-layout">
        <div className="contact-card">
          <h2 className="serif">{program.title}</h2>
          <dl>
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {program.registrationOpen ? (
            <>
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
                <a className="button button-outline" href={contact.phoneHref}>
                  <Phone size={19} aria-hidden="true" />
                  {contact.name
                    ? `${contact.name} ${contact.phoneDisplay}`
                    : `전화 문의 ${contact.phoneDisplay}`}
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
              <div className="demo-note">
                <Info size={20} />
                <span>
                  {program.contactNote ||
                    `신청 및 문의: 전화 ${CONTACT.phoneDisplay} 또는 인스타그램 ${CONTACT.instagramHandle} DM.`}
                </span>
              </div>
            </>
          ) : (
            <div className="contact-actions">
              <Link className="button button-outline" href="/programs">
                <ArrowLeft size={19} aria-hidden="true" />
                다른 프로그램 보기
              </Link>
              <a
                className="button"
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={19} aria-hidden="true" />
                인스타그램 {CONTACT.instagramHandle}
              </a>
            </div>
          )}
        </div>

        <aside className="detail-panel">
          <h2>이렇게 신청합니다</h2>
          <ol className="apply-steps">
            <li>
              <strong>온라인 신청서 · 전화 · DM</strong>
              <span>
                위의 온라인 신청서를 작성하시거나{" "}
                {contact.name
                  ? `${contact.name} ${contact.phoneDisplay}`
                  : contact.phoneDisplay}
                로 전화하시거나 인스타그램 {CONTACT.instagramHandle}로 DM을 보내 주세요.
              </span>
            </li>
            <li>
              <strong>일정·자리 확인</strong>
              <span>원하시는 회차와 자리 여부를 확인해 드립니다.</span>
            </li>
            <li>
              <strong>안내 및 확정</strong>
              <span>참가비 안내와 함께 신청이 확정되면 상세 안내를 보내드립니다.</span>
            </li>
          </ol>
          <div className="contact-actions">
            <a
              className="button button-outline"
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              {CONTACT.instagramHandle} 프로필 보기 <ArrowUpRight size={18} />
            </a>
          </div>
          <p>
            결제는 홈페이지에서 진행하지 않습니다. 온라인 신청서에 입력하신 이름·연락처는
            신청 확인 및 안내 연락 목적으로만 사용합니다.
          </p>
        </aside>
      </div>
    </div>
  );
}
