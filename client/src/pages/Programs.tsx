import { useEffect, useMemo, useState } from "react";
import { Link, useSearch } from "wouter";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Info,
  List,
  Search,
} from "lucide-react";
import {
  CONTACT,
  getProgramBrandName,
  getProgramBrandPath,
  getProgramContact,
  getProgramDateLabel,
  getProgramLine,
  formatTimeLine,
  type Program,
} from "@/lib/data";
import { asset } from "@/lib/asset";
import { useSiteContent } from "@/lib/SiteContent";
import { usePageMeta } from "@/lib/usePageMeta";
import ProgramCard, { programImage } from "@/components/ProgramCard";
import NotFound from "./NotFound";

export default function Programs() {
  usePageMeta(
    "프로그램",
    "JUST BE(저스트비) 프로그램 일정 — JB CLUB·JB ACADEMY·JB STUDIO의 모집 중인 프로그램과 활동 기록."
  );
  const { programs } = useSiteContent();
  const query = useSearch();
  const [brand, setBrand] = useState("all");
  const brandFilters = [
    { id: "club", name: "JB CLUB" },
    { id: "academy", name: "JB ACADEMY" },
    { id: "studio", name: "JB STUDIO" },
  ];
  const [month, setMonth] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [view, setView] = useState<"list" | "calendar">("list");
  const [calendarMonth, setCalendarMonth] = useState("2027-01");
  useEffect(() => {
    const value = new URLSearchParams(query).get("brand");
    setBrand(
      value === "movement" || value === "coaching"
        ? "academy"
        : brandFilters.some(b => b.id === value)
          ? value!
          : "all"
    );
  }, [query]);
  const months = Array.from(new Set(programs.map(p => p.date.slice(0, 7)))).sort();
  const filtered = useMemo(
    () =>
      programs
        .filter(
          p =>
            (brand === "all" || getProgramLine(p) === brand) &&
            (month === "all" || p.date.startsWith(month)) &&
            (!keyword ||
              `${p.title} ${p.category} ${p.place}`
                .toLowerCase()
                .includes(keyword.toLowerCase()))
        )
        .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)),
    [programs, brand, month, keyword]
  );
  const reset = () => {
    setBrand("all");
    setMonth("all");
    setKeyword("");
  };
  return (
    <div className="page-shell">
      <div className="page-title">
        <span className="eyebrow">FIND YOUR NEXT MOMENT</span>
        <h1>
          당신의 일상에,
          <br />
          새로운 만남을 더하세요.
        </h1>
        <p>
          취향을 나누는 모임부터 나를 발견하는 배움까지.
          <br />
          JB CLUB·JB ACADEMY·JB STUDIO의 프로그램을 한곳에서 만나보세요.
        </p>
      </div>
      <div className="demo-note">
        <Info size={20} />
        <span>
          모집 중인 프로그램은{" "}
          <a
            href={CONTACT.applyFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline", textUnderlineOffset: 4, fontWeight: 600 }}
          >
            온라인 신청서
          </a>
          , 전화 {CONTACT.phoneDisplay} 또는 인스타그램{" "}
          {CONTACT.instagramHandle} DM으로 신청·문의할 수 있습니다. 지난 프로그램은
          JB의 활동 기록으로 남겨 두었습니다.
        </span>
      </div>
      <section className="filters-panel" aria-label="프로그램 검색 및 필터">
        <div className="filter-row">
          <button
            className={`filter-chip ${brand === "all" ? "active" : ""}`}
            onClick={() => setBrand("all")}
            aria-pressed={brand === "all"}
          >
            전체 브랜드
          </button>
          {brandFilters.map(b => (
            <button
              key={b.id}
              className={`filter-chip ${brand === b.id ? "active" : ""}`}
              onClick={() => setBrand(b.id)}
              aria-pressed={brand === b.id}
            >
              {b.name}
            </button>
          ))}
        </div>
        <div className="filter-tools">
          <label>
            일정 선택
            <select
              aria-label="프로그램 월 선택"
              value={month}
              onChange={e => {
                setMonth(e.target.value);
                if (e.target.value !== "all") setCalendarMonth(e.target.value);
              }}
            >
              <option value="all">전체 일정</option>
              {months.map(m => (
                <option key={m} value={m}>
                  {m.replace("-", "년 ")}월
                </option>
              ))}
            </select>
          </label>
          <label className="search-field">
            <Search size={17} />
            <input
              type="search"
              placeholder="프로그램 검색"
              aria-label="프로그램 이름 또는 활동 검색"
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
            />
          </label>
          <div className="view-switch">
            <button
              className={view === "list" ? "active" : ""}
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
            >
              <List size={17} />
              목록
            </button>
            <button
              className={view === "calendar" ? "active" : ""}
              onClick={() => setView("calendar")}
              aria-pressed={view === "calendar"}
            >
              <CalendarDays size={17} />
              달력
            </button>
          </div>
        </div>
      </section>
      {view === "list" ? (
        <>
          <p className="result-count" aria-live="polite">
            총 <strong>{filtered.length}개</strong>의 프로그램
          </p>
          {filtered.length ? (
            <div className="program-list-grid">
              {filtered.map(p => (
                <ProgramCard key={p.id} program={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <CalendarDays size={32} style={{ margin: "auto" }} />
              <h3>선택한 조건의 프로그램이 없습니다.</h3>
              <p>브랜드나 날짜를 바꾸어 다시 찾아보세요.</p>
              <button
                className="button button-outline"
                style={{ marginTop: 20 }}
                onClick={reset}
              >
                필터 초기화
              </button>
            </div>
          )}
        </>
      ) : (
        <Calendar
          programs={filtered}
          month={calendarMonth}
          onChange={m => {
            setCalendarMonth(m);
            setMonth("all");
          }}
        />
      )}
    </div>
  );
}

function Calendar({
  programs,
  month,
  onChange,
}: {
  programs: Program[];
  month: string;
  onChange: (month: string) => void;
}) {
  const [year, monthNumber] = month.split("-").map(Number);
  const first = new Date(year, monthNumber - 1, 1).getDay();
  const days = new Date(year, monthNumber, 0).getDate();
  const cells = Array.from(
    { length: Math.ceil((first + days) / 7) * 7 },
    (_, i) => i - first + 1
  );
  const matches = programs.filter(p => p.date.startsWith(month));
  const move = (delta: number) => {
    const date = new Date(year, monthNumber - 1 + delta, 1);
    onChange(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`);
  };
  return (
    <section aria-label="월간 프로그램 달력">
      <div className="calendar-top">
        <h2>
          {year}. {String(monthNumber).padStart(2, "0")}
        </h2>
        <div>
          <button onClick={() => move(-1)} aria-label="이전 달">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => move(1)} aria-label="다음 달">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <p className="result-count" aria-live="polite">
        이번 달 <strong>{matches.length}개</strong> · 제목을 누르면 상세 내용을 확인할 수
        있습니다.
      </p>
      <div className="calendar-grid">
        {["일", "월", "화", "수", "목", "금", "토"].map(d => (
          <div className="calendar-day-label" key={d}>
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          const date = `${month}-${String(day).padStart(2, "0")}`;
          return day < 1 || day > days ? (
            <div className="calendar-cell blank" key={i} />
          ) : (
            <div className="calendar-cell" key={i}>
              <span>{day}</span>
              {matches
                .filter(p => p.date === date)
                .map(p => (
                  <Link
                    className="calendar-event"
                    href={`/programs/${p.id}`}
                    key={p.id}
                    aria-label={`${getProgramDateLabel(p)} ${p.time} ${p.title}`}
                  >
                    {p.time}
                    <br />
                    {p.title}
                  </Link>
                ))}
            </div>
          );
        })}
      </div>
      {!matches.length && (
        <p className="subtle-note">
          이 달에 등록된 프로그램이 없습니다. 다른 달을 선택해 주세요.
        </p>
      )}
    </section>
  );
}

export function ProgramDetail({ id }: { id: string }) {
  const { programs } = useSiteContent();
  const program = programs.find(p => p.id === id);
  usePageMeta(program?.title.replace("\n", " "), program?.description.slice(0, 120));
  if (!program) return <NotFound />;
  const publicBrandName = getProgramBrandName(program);
  const publicBrandPath = getProgramBrandPath(program);
  const contact = getProgramContact(program);
  const curriculum = (program.curriculum || "")
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [head, ...rest] = line.split("|");
      return { head: head.trim(), detail: rest.join("|").trim() };
    });

  return (
    <div className="page-shell">
      <div className="breadcrumbs">
        <Link href="/programs">프로그램</Link>
        <ChevronRight size={14} />
        <span>{program.category}</span>
      </div>
      <div className="page-title">
        <span className="eyebrow">
          {publicBrandName} · {program.category}
          {program.registrationOpen ? " · 모집 중" : ""}
        </span>
        <h1>{program.title}</h1>
        <p>
          {program.registrationOpen
            ? "지금 신청할 수 있는 프로그램입니다."
            : "JUST BE가 함께한 활동 기록입니다."}
        </p>
      </div>
      <div className="detail-layout">
        <div>
          <div
            className={`detail-visual${
              program.imageFit === "contain" ? " detail-visual-poster" : ""
            }`}
          >
            <img
              src={asset(programImage(program))}
              alt={`${program.title} 안내 이미지`}
            />
          </div>
          <span className="eyebrow">ABOUT THE PROGRAM</span>
          <h2 style={{ fontSize: "1.5rem", marginBottom: 20 }}>
            이런 시간을 함께합니다
          </h2>
          <p className="detail-description">{program.description}</p>

          {program.includes && (
            <div className="program-includes">
              <strong>포함 사항</strong>
              <p>{program.includes}</p>
            </div>
          )}

          {program.learningOutcomes && (
            <div className="program-block">
              <h3>이런 것을 배우고 가져갑니다</h3>
              <p>{program.learningOutcomes}</p>
            </div>
          )}

          {curriculum.length > 0 && (
            <div className="program-block">
              <h3>{curriculum.length}회차 커리큘럼</h3>
              <ol className="program-curriculum">
                {curriculum.map(item => (
                  <li key={item.head}>
                    <strong>{item.head}</strong>
                    {item.detail && <span>{item.detail}</span>}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {program.posters?.map(poster => (
            <figure className="program-poster" key={poster}>
              <img src={asset(poster)} alt={`${program.title} 안내 포스터`} loading="lazy" />
            </figure>
          ))}

          {!program.registrationOpen && (
            <div className="demo-note" style={{ marginTop: 30 }}>
              <Info size={20} />
              <span>
                이 프로그램은 이미 진행된 JB의 활동 기록입니다. 다음 일정이 열리면 프로그램
                페이지와 인스타그램 {CONTACT.instagramHandle}로 안내합니다.
              </span>
            </div>
          )}

          <Link href={publicBrandPath} className="text-link" style={{ marginTop: 20 }}>
            {publicBrandName} 알아보기
            <ArrowUpRight size={20} />
          </Link>
        </div>
        <aside className="detail-panel">
          <h2>프로그램 안내</h2>
          <dl>
            <div>
              <dt>일정</dt>
              <dd>{getProgramDateLabel(program)}</dd>
            </div>
            {formatTimeLine(program) && (
              <div>
                <dt>시간</dt>
                <dd>{formatTimeLine(program)}</dd>
              </div>
            )}
            <div>
              <dt>장소</dt>
              <dd>{program.place}</dd>
            </div>
            {program.audience && (
              <div>
                <dt>대상</dt>
                <dd>{program.audience}</dd>
              </div>
            )}
            {program.capacity > 0 && (
              <div>
                <dt>정원</dt>
                <dd>{program.capacity}명</dd>
              </div>
            )}
            {program.deliveryFormat && (
              <div>
                <dt>진행 방식</dt>
                <dd>{program.deliveryFormat}</dd>
              </div>
            )}
            {program.fee && (
              <div>
                <dt>참가비</dt>
                <dd>{program.fee}</dd>
              </div>
            )}
          </dl>
          {program.registrationOpen ? (
            <>
              <Link href={`/apply/${id}`} className="button">
                신청·문의하기
                <ArrowUpRight size={20} />
              </Link>
              <p>
                {contact.name && (
                  <>
                    <strong>{contact.name}</strong>
                    <br />
                  </>
                )}
                전화 {contact.phoneDisplay}
                <br />
                인스타그램 {CONTACT.instagramHandle} DM
                {program.contactNote && (
                  <>
                    <br />
                    {program.contactNote.replace(/^(?:수강\s*)?신청 및 문의\s*[:：]\s*/, "")}
                  </>
                )}
              </p>
            </>
          ) : (
            <p>
              종료된 프로그램입니다.
              <br />
              문의: 전화 {CONTACT.phoneDisplay}
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
