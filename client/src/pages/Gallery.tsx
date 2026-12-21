import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { brands } from "@/lib/data";
import { useSiteContent } from "@/lib/SiteContent";
import { asset } from "@/lib/asset";
import { usePageMeta } from "@/lib/usePageMeta";
import { groupByActivityCategory, selectGalleryEntries, type GalleryBrandId, type GalleryEntry } from "@/lib/portfolio";
import "./Gallery.css";

const entries: GalleryEntry[] = [
  {
    id: "a-new-view",
    brand: "club",
    type: "여행",
    title: "낯선 풍경, 새로운 시선",
    caption:
      "익숙한 일상에서 한 걸음 벗어나, 새로운 풍경을 만나는 여행의 분위기.",
    image: "/images/travel.jpg",
    alt: "여행과 새로운 풍경을 주제로 한 예시 이미지",
  },
  {
    id: "between-pages",
    brand: "club",
    type: "북살롱",
    title: "책장 사이로 이어지는 대화",
    caption:
      "한 권의 책에서 시작해 서로의 생각으로 이어지는, 느긋한 북살롱의 분위기.",
    image: "/images/books.jpg",
    alt: "독서와 북살롱의 분위기를 표현한 예시 이미지",
  },
  {
    id: "first-expression",
    brand: "movement",
    type: "연기교육",
    title: "나를 표현하는 첫 장면",
    caption: "호흡과 움직임으로 내 안의 표현을 발견하는 연기 연습의 분위기.",
    image: "/images/acting.jpg",
    alt: "연기와 표현 연습을 주제로 한 예시 이미지",
  },
  {
    id: "on-stage",
    brand: "movement",
    type: "연극 공연",
    title: "무대라는 또 하나의 세계",
    caption: "빛과 공간, 그리고 이야기가 어우러지는 공연 예술의 분위기.",
    image: "/images/theatre.jpg",
    alt: "극장과 공연 예술의 분위기를 표현한 예시 이미지",
  },
  {
    id: "my-own-pace",
    brand: "coaching",
    type: "개인 코칭",
    title: "나의 속도로, 나답게",
    caption: "자신을 이해하고 표현의 가능성을 탐색하는 배움의 분위기.",
    image: "/images/coaching.jpg",
    alt: "자기 이해와 코칭의 분위기를 표현한 예시 이미지",
  },
  {
    id: "a-time-to-listen",
    brand: "coaching",
    type: "그룹교육",
    title: "귀 기울일 때, 시작되는 연결",
    caption: "서로의 이야기를 듣고, 함께 소통의 감각을 키워가는 대화의 분위기.",
    image: "/images/conversation.jpg",
    alt: "대화와 소통 교육의 분위기를 표현한 예시 이미지",
  },
];
export default function Gallery() {
  usePageMeta(
    "활동 갤러리",
    "JUST BE(저스트비) 활동 갤러리 — JB Acting Movement, 연극 <거의, 다 왔다>, 단편영화 <제비연>의 기록."
  );
  const { portfolio, portfolioLoading, portfolioError } = useSiteContent();
  const displayEntries = selectGalleryEntries(portfolio, entries, portfolioLoading, portfolioError);
  const usingActualPortfolio = displayEntries.some(entry => entry.isActual);
  const displayBrands = usingActualPortfolio
    ? [{ id: "culture" as const, name: "JUST BE", short: "JUST BE" }]
    : brands;
  const activityTypes = Array.from(new Set(displayEntries.map(entry => entry.type)));
  const [brand, setBrand] = useState<GalleryBrandId | "all">("all");
  const [activityType, setActivityType] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const filtered = displayEntries.filter(
    entry =>
      (brand === "all" || entry.brand === brand) &&
      (activityType === "all" || entry.type === activityType)
  );
  const activityGroups = usingActualPortfolio
    ? groupByActivityCategory(filtered, entry => entry.type)
    : [];
  const lightboxEntries = usingActualPortfolio
    ? activityGroups.flatMap(group => group.items)
    : filtered;
  const selected = displayEntries.find(entry => entry.id === selectedId);
  const selectedIndex = lightboxEntries.findIndex(entry => entry.id === selectedId);
  const isOpen = Boolean(selected);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (dialog && !dialog.open) dialog.showModal();
    closeRef.current?.focus();
    return () => {
      if (dialog?.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  function navigateImage(direction: number) {
    if (lightboxEntries.length < 2) return;
    const next =
      (selectedIndex + direction + lightboxEntries.length) % lightboxEntries.length;
    setSelectedId(lightboxEntries[next].id);
  }

  function resetFilters() {
    setBrand("all");
    setActivityType("all");
  }

  function renderEntryCard(entry: GalleryEntry) {
    const brandShort = displayBrands.find(item => item.id === entry.brand)?.short ?? (entry.brand === "culture" ? "JUST BE" : "");
    const CardTitle = entry.isActual ? "h3" : "h2";
    return (
      <figure className={`gallery-card${entry.isActual ? " gallery-card-actual" : ""}`} key={entry.id}>
        {entry.image ? (
          <button
            type="button"
            className="gallery-image-button"
            aria-label={`${entry.title} 이미지 확대 보기`}
            aria-haspopup="dialog"
            onClick={event => {
              triggerRef.current = event.currentTarget;
              setSelectedId(entry.id);
            }}
          >
            <img src={asset(entry.image)} alt={entry.isActual ? entry.title : entry.alt} loading="lazy" />
            <span className="gallery-example-label">{entry.isActual ? "실제 활동 기록" : "참고 이미지"}</span>
            <span className="gallery-expand" aria-hidden="true">
              <ArrowUpRight size={23} strokeWidth={1.5} />
            </span>
          </button>
        ) : (
          <div className="gallery-image-placeholder" role="img" aria-label={entry.title}><span>{entry.type}</span></div>
        )}
        <figcaption>
          <div className="gallery-card-category">
            <span>{brandShort}</span>
            <span>{entry.type}</span>
          </div>
          <CardTitle className="serif">{entry.title}</CardTitle>
          <p>{entry.caption}</p>
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="gallery-page page-shell">
      <header className="gallery-header">
        <div>
          <p className="eyebrow">THE SCENES OF JUST BE</p>
          <h1 className="serif">
            삶이 장면이 되는 곳<span aria-hidden="true">.</span>
          </h1>
        </div>
        <p className="gallery-header-copy">
          함께 보고, 배우고, 표현하는 시간.
          <br />
          우리가 만들어갈 장면들을 만나보세요.
        </p>
      </header>
      <div className="gallery-layout">
        <aside className="gallery-sidebar" aria-label="갤러리 브랜드 필터">
          <div className="gallery-side-title">
            <span>GALLERY</span>
            <ArrowDown size={19} strokeWidth={1.4} aria-hidden="true" />
          </div>
          <p className="gallery-side-intro serif">
            평범한 하루가
            <br />
            특별한 기억으로.
          </p>
          <div
            className="gallery-brand-filters"
            role="group"
            aria-label="브랜드 선택"
          >
            <button
              type="button"
              aria-pressed={brand === "all"}
              onClick={() => setBrand("all")}
            >
              <span>모든 브랜드</span>
              <span className="gallery-filter-count">{String(displayEntries.length).padStart(2, "0")}</span>
            </button>
            {displayBrands.map(item => (
              <button
                type="button"
                key={item.id}
                aria-pressed={brand === item.id}
                onClick={() => setBrand(item.id)}
              >
                <span>{item.name}</span>
                <span className="gallery-filter-count">
                  {String(
                    displayEntries.filter(entry => entry.brand === item.id).length
                  ).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
          <div className="gallery-stock-note">
            <span className="gallery-note-kicker">이미지 안내</span>
            <p>
              {portfolioLoading
                ? "실제 활동 자료를 불러오고 있습니다."
                : portfolioError
                  ? "활동 자료를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요."
                  : usingActualPortfolio
                    ? "활동 갤러리에 등록된 사진은 실제 JUST BE 활동 기록입니다."
                    : "현재 표기된 카드는 분위기 전달용 연출·참고 이미지입니다. 실제 활동 기록이 등록되면 예시 카드를 대체합니다."}
            </p>
          </div>
        </aside>
        <section className="gallery-content" aria-label="갤러리 이미지 목록">
          <div className="gallery-toolbar">
            <div className="gallery-type-control">
              <SlidersHorizontal size={17} aria-hidden="true" />
              <label htmlFor="gallery-activity">활동 유형</label>
              <select
                id="gallery-activity"
                value={activityType}
                onChange={event => setActivityType(event.target.value)}
              >
                <option value="all">모든 활동</option>
                {activityTypes.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <p className="gallery-result-count" role="status">
              {String(filtered.length).padStart(2, "0")}개의 장면
            </p>
          </div>
          {(brand !== "all" || activityType !== "all") && (
            <div className="gallery-active-filters">
              <span>
                {brand === "all"
                  ? "모든 브랜드"
                  : brand === "culture"
                    ? "JUST BE"
                    : brands.find(item => item.id === brand)?.name}
                <span aria-hidden="true"> / </span>
                {activityType === "all" ? "모든 활동" : activityType}
              </span>
              <button type="button" onClick={resetFilters}>
                필터 초기화 <X size={14} aria-hidden="true" />
              </button>
            </div>
          )}
          {portfolioLoading ? (
            <div className="gallery-empty" role="status"><h2 className="serif">활동 기록을 불러오고 있습니다.</h2></div>
          ) : portfolioError ? (
            <div className="gallery-empty" role="alert"><h2 className="serif">활동 기록을 불러오지 못했습니다.</h2><p>잠시 후 다시 확인해 주세요.</p></div>
          ) : filtered.length > 0 ? usingActualPortfolio ? (
            <div className="gallery-activity-groups">
              {activityGroups.map((group, index) => (
                <section className="gallery-activity-group" key={group.category} aria-labelledby={`gallery-activity-${index}`}>
                  <div className="gallery-activity-heading">
                    <h2 id={`gallery-activity-${index}`}>{group.category}</h2>
                    <span>{String(group.items.length).padStart(2, "0")}개 기록</span>
                  </div>
                  <div className="gallery-grid">{group.items.map(renderEntryCard)}</div>
                </section>
              ))}
            </div>
          ) : (
            <div className="gallery-grid">{filtered.map(renderEntryCard)}</div>
          ) : (
            <div className="gallery-empty">
              <span className="gallery-empty-number">00</span>
              <h2 className="serif">아직 담긴 장면이 없습니다.</h2>
              <p>
                선택한 브랜드와 활동 유형에 맞는 이미지가 없습니다.
                <br />
                다른 필터로 새로운 장면을 만나보세요.
              </p>
              <button
                type="button"
                className="gallery-reset"
                onClick={resetFilters}
              >
                모든 장면 보기 <ArrowUpRight size={19} aria-hidden="true" />
              </button>
            </div>
          )}
          <div className="gallery-endnote">
            <span className="eyebrow">EVERY SCENE, A NEW POSSIBILITY</span>
            <p className="serif">다음 장면의 주인공은, 당신입니다.</p>
            <span aria-hidden="true">JB.</span>
          </div>
        </section>
      </div>
      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-labelledby="gallery-lightbox-title"
        aria-describedby="gallery-lightbox-caption gallery-lightbox-notice"
        onCancel={event => {
          event.preventDefault();
          setSelectedId(null);
        }}
        onClose={() => setSelectedId(null)}
        onClick={event => {
          if (event.target === event.currentTarget) setSelectedId(null);
        }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            navigateImage(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            navigateImage(1);
          }
        }}
      >
        {selected && (
          <div className="gallery-lightbox-inner">
            <div className="gallery-lightbox-top">
              <span>
                JUST BE · GALLERY{" "}
                <span className="gallery-lightbox-counter" aria-live="polite">
                  {selectedIndex + 1} / {filtered.length}
                </span>
              </span>
              <button
                type="button"
                ref={closeRef}
                onClick={() => setSelectedId(null)}
                aria-label="이미지 확대 보기 닫기"
              >
                <X size={27} strokeWidth={1.5} />
              </button>
            </div>
            <div className="gallery-lightbox-stage">
              <button
                type="button"
                className="gallery-lightbox-prev"
                aria-label="이전 이미지"
                disabled={filtered.length < 2}
                onClick={() => navigateImage(-1)}
              >
                <ChevronLeft size={29} strokeWidth={1.4} />
              </button>
              <img src={asset(selected.image)} alt={selected.alt} />
              <button
                type="button"
                className="gallery-lightbox-next"
                aria-label="다음 이미지"
                disabled={filtered.length < 2}
                onClick={() => navigateImage(1)}
              >
                <ChevronRight size={29} strokeWidth={1.4} />
              </button>
            </div>
            <div className="gallery-lightbox-caption">
              <div>
                <p className="gallery-lightbox-category">
                  {selected.brand === "culture" ? "JUST BE" : brands.find(item => item.id === selected.brand)?.name}{" "}
                  <span> / </span> {selected.type}
                </p>
                <h2 className="serif" id="gallery-lightbox-title">
                  {selected.title}
                </h2>
                <p id="gallery-lightbox-caption">{selected.caption}</p>
              </div>
              <p id="gallery-lightbox-notice">
                {selected.isActual ? "활동 갤러리에 등록된 실제 JUST BE 활동 기록입니다." : "JUST BE 분위기를 전하는 참고 이미지입니다."}
                <span>ESC 닫기 · ← → 이미지 이동</span>
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
