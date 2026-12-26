import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { useSiteContent } from "@/lib/SiteContent";
import { usePageMeta } from "@/lib/usePageMeta";
import { asset } from "@/lib/asset";
import type { Article } from "@/lib/data";
import NotFound from "./NotFound";
import "./Journal.css";

const categoryNames: Record<string, string> = {
  LIFESTYLE: "라이프스타일",
  "ART & CULTURE": "예술과 문화",
  GROWTH: "배움과 성장",
  INTERVIEW: "인터뷰",
  INSIGHT: "인사이트",
  ESSAY: "에세이",
  "THINK BIG": "롱블랙 인사이트",
};

function categoryLabel(article: Pick<Article, "category">) {
  return categoryNames[article.category] || article.category;
}

function ArticleCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  return (
    <article className={`journal-card${featured ? " journal-card-featured" : ""}`}>
      <Link
        href={`/magazine/${encodeURIComponent(article.id)}`}
        className="journal-card-link"
      >
        <div className="journal-card-image">
          <img
            src={asset(article.image)}
            alt={article.title.replace(/\n/g, " ")}
            loading={featured ? "eager" : "lazy"}
          />
          <span className="journal-image-label">
            {article.corner ? "LONGBLACK INSIGHT" : "JUST BE JOURNAL"}
          </span>
          <span className="journal-card-arrow" aria-hidden="true">
            <ArrowUpRight size={24} />
          </span>
        </div>
        <div className="journal-card-copy">
          <div className="journal-meta">
            <span>{categoryLabel(article)}</span>
            <span>{article.date}</span>
          </div>
          <h2 className="serif">{article.title}</h2>
          <p>{article.excerpt}</p>
          <span className="journal-read">
            이야기 읽기 <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

export default function Journal() {
  usePageMeta(
    "매거진 · 인사이트",
    "JUST BE(저스트비) 매거진 — 배우 이주리의 인터뷰와 에세이, 인스타그램 '마음 · 위로'에서 건진 문장, 그리고 롱블랙 인사이트 큐레이션."
  );
  const { articles } = useSiteContent();
  const [category, setCategory] = useState("all");
  const categories = Array.from(new Set(articles.map(article => article.category)));
  const activeCategory =
    category === "all" || categories.includes(category) ? category : "all";
  const filtered = articles.filter(
    article => activeCategory === "all" || article.category === activeCategory
  );
  const longblack = articles.find(article => article.series === "롱블랙 인사이트");

  return (
    <div className="journal-page page-shell">
      <header className="journal-header">
        <p className="eyebrow">JUST BE JOURNAL · 삶을 넓히는 이야기</p>
        <div className="journal-title-row">
          <h1 className="journal-masthead">
            JOURNAL<span aria-hidden="true">.</span>
          </h1>
          <p className="journal-intro">
            취향을 발견하고, 나를 표현하고.
            <br />
            조금 더 나다운 삶을 위한 읽는 시간.
          </p>
        </div>
        <div className="journal-header-bottom">
          <span>좋은 삶은, 좋은 이야기에서.</span>
          <BookOpen size={23} strokeWidth={1.3} aria-hidden="true" />
        </div>
      </header>

      {longblack && (
        <section className="journal-corner" aria-labelledby="longblack-corner-heading">
          <div>
            <span className="eyebrow">WEEKLY CURATION · 주 1회 코너</span>
            <h2 id="longblack-corner-heading" className="serif">
              롱블랙 인사이트
            </h2>
            <p>
              매주 한 편, 다른 곳의 좋은 글을 소개합니다. 원문은 짧게 요약하고 출처를 밝히며,
              JUST BE의 시선과 오늘의 질문을 덧붙입니다. 원문의 저작권은 원저자에게 있습니다.
            </p>
          </div>
          <div className="journal-corner-card">
            <span className="eyebrow">{longblack.corner || "롱블랙 인사이트"}</span>
            <h3 className="serif">{longblack.title.replace("\n", " ")}</h3>
            <p>{longblack.excerpt}</p>
            <Link href={`/magazine/${longblack.id}`} className="journal-read">
              이번 주 큐레이션 읽기 <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <section className="journal-stories" aria-label="저널 글 목록">
        <div className="journal-toolbar">
          <div className="journal-filters" role="group" aria-label="글 카테고리 필터">
            <button
              type="button"
              aria-pressed={activeCategory === "all"}
              onClick={() => setCategory("all")}
            >
              전체 이야기
            </button>
            {categories.map(item => (
              <button
                type="button"
                key={item}
                aria-pressed={activeCategory === item}
                onClick={() => setCategory(item)}
              >
                {categoryNames[item] || item}
              </button>
            ))}
          </div>
          <p className="journal-count" aria-live="polite">
            {String(filtered.length).padStart(2, "0")}개의 이야기
          </p>
        </div>
        {filtered.length > 0 ? (
          <div className="journal-grid">
            {filtered.map((article, index) => (
              <ArticleCard
                key={article.id}
                article={article}
                featured={index === 0 && activeCategory === "all"}
              />
            ))}
          </div>
        ) : (
          <div className="journal-empty">
            <BookOpen size={32} strokeWidth={1.2} aria-hidden="true" />
            <h2 className="serif">다음 이야기를 준비하고 있습니다.</h2>
            <p>새로운 취향과 배움의 이야기로 찾아올게요.</p>
          </div>
        )}
      </section>
      <aside className="journal-editor-note">
        <span className="eyebrow">A NOTE TO OUR READERS</span>
        <p>
          오늘 읽은 한 문장이
          <br />
          <span className="serif">내일의 작은 시작이 되기를.</span>
        </p>
        <span className="journal-editor-sign">JUST BE EDITORIAL</span>
      </aside>
    </div>
  );
}

export function ArticlePage({ id }: { id: string }) {
  const { articles } = useSiteContent();
  const article = articles.find(item => item.id === id);
  usePageMeta(article?.title.replace("\n", " "), article?.excerpt);
  if (!article) return <NotFound />;
  const related = [
    ...articles.filter(item => item.id !== id && item.category === article.category),
    ...articles.filter(item => item.id !== id && item.category !== article.category),
  ].slice(0, 2);

  return (
    <div className="journal-page journal-article-page page-shell">
      <Link href="/magazine" className="journal-back">
        <ArrowLeft size={19} aria-hidden="true" />
        저널 목록으로
      </Link>
      <article>
        <header className="journal-article-header">
          <div className="journal-meta">
            <span>{categoryLabel(article)}</span>
            <span>{article.date}</span>
          </div>
          <h1 className="serif">{article.title}</h1>
          <p className="journal-article-deck">{article.excerpt}</p>
          <div className="journal-byline">
            JUST BE EDITORIAL
            {article.series && (
              <>
                {" "}
                <span>·</span> {article.series}
              </>
            )}
          </div>
        </header>
        <figure className="journal-article-figure">
          <img
            src={asset(article.image)}
            alt={article.title.replace(/\n/g, " ")}
          />
          <figcaption>
            {article.corner || article.series || "JUST BE JOURNAL"}
            {article.imageCaption && (
              <span className="journal-image-caption">{article.imageCaption}</span>
            )}
          </figcaption>
        </figure>
        <div className="journal-article-layout">
          <aside className="journal-article-margin">
            <span className="eyebrow">THE JOURNAL</span>
            <span>
              삶에 새로운
              <br />
              장면을 더하다.
            </span>
            <span className="journal-margin-line" aria-hidden="true" />
          </aside>
          <div className="journal-article-body">
            {article.body.map((paragraph, index) => (
              <p key={`${article.id}-${index}`}>{paragraph}</p>
            ))}

            {article.practicalApplication && (
              <div className="journal-practical">
                <h3 className="serif">오늘의 실천</h3>
                <p>{article.practicalApplication}</p>
              </div>
            )}

            {article.links && article.links.length > 0 && (
              <section className="journal-links" aria-label="함께 보기">
                <h3 className="serif">함께 보기</h3>
                <ul>
                  {article.links.map(link => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {article.sourceNote && <p className="journal-source">{article.sourceNote}</p>}

            <div className="journal-endmark" aria-label="글 끝">
              JB.
            </div>
          </div>
        </div>
      </article>
      <div className="journal-article-footer">
        <Link href="/magazine" className="journal-back">
          <ArrowLeft size={19} aria-hidden="true" />
          모든 이야기 보기
        </Link>
        <span>당신의 다음 이야기를 기다립니다.</span>
      </div>
      {related.length > 0 && (
        <section className="journal-related" aria-labelledby="journal-related-heading">
          <div className="journal-related-heading">
            <div>
              <p className="eyebrow">KEEP READING</p>
              <h2 id="journal-related-heading" className="serif">
                함께 읽으면 좋은 이야기
              </h2>
            </div>
            <Link href="/magazine" className="journal-more">
              전체 보기 <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </div>
          <div className="journal-related-grid">
            {related.map(item => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
