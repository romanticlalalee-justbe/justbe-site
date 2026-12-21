import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_IMAGE } from "@/lib/data";
import { asset } from "@/lib/asset";
import { brandLines } from "@/lib/brandLines";
import { groupByActivityCategory } from "@/lib/portfolio";
import { useSiteContent } from "@/lib/SiteContent";
import { usePageMeta } from "@/lib/usePageMeta";
import ProgramCard from "@/components/ProgramCard";
import PortfolioCards from "@/components/PortfolioCards";

export default function Home() {
  usePageMeta();
  const { programs, articles, portfolio, testimonials, notices } = useSiteContent();
  const recruitingPrograms = programs.filter(program => program.registrationOpen);
  const publishedArticles = [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const portfolioGroups = groupByActivityCategory(portfolio, item => item.category);

  return (
    <>
      <section className="hero-wrap">
        <div className="hero">
          <img
            className="hero-image"
            src={asset(HERO_IMAGE)}
            alt="JUST BE 라이프스타일을 표현한 대문 이미지"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <span className="eyebrow light">A NEW CHAPTER OF YOUR LIFE</span>
            <h1>
              나답게, 더<br />
              풍요롭게.
            </h1>
            <p>
              좋은 사람, 새로운 배움, 오래 남을 순간.
              <br />
              당신의 다음 이야기가 여기서 시작됩니다.
            </p>
            <Link href="#jb-life-intro" className="button button-ivory">
              JUST BE 알아보기 <ArrowUpRight size={21} />
            </Link>
          </div>
          <div className="hero-bottom">
            <span>JUST BE. JUST ACT. JUST LIVE.</span>
            <span>
              01 <i /> JUST BE, 새로운 시작
            </span>
          </div>
          <div className="hero-vertical">LIFE IS A WORK OF ART</div>
        </div>
      </section>

      <section className="section" id="jb-life-intro">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ABOUT JUST BE</span>
            <h2>
              사람의 가능성을 발견하고,
              <br />
              자신만의 풍요로운 삶을 만들어갑니다.
            </h2>
          </div>
          <p>
            문화·예술·교육·자기성장과 콘텐츠 제작이
            <br />
            한 사람의 일상에서 만나는 라이프 플랫폼.
          </p>
        </div>
        <div className="philosophy-strip">
          <p>나답게, 더 풍요롭게</p>
          <span>
            JUST <em>BE.</em>
          </span>
          <i />
          <span>
            JUST <em>ACT.</em>
          </span>
          <i />
          <span>
            JUST <em>LIVE.</em>
          </span>
          <Link href="/about" aria-label="JUST BE 철학 알아보기">
            <ArrowUpRight size={25} />
          </Link>
        </div>
      </section>

      <section className="section brands-section" id="brands">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR FIELDS</span>
            <h2>삶을 풍요롭게 하는 다섯 가지 영역</h2>
          </div>
          <p>
            취향으로 연결되고, 예술로 표현하며,
            <br />
            배움과 이야기로 더 나다워지는 시간.
          </p>
        </div>
        <div className="brand-grid">
          {brandLines.map((brand, i) => (
            <Link href={`/brands/${brand.id}`} key={brand.id} className="brand-card">
              <div className="brand-image">
                <img src={asset(brand.image)} alt={`${brand.name} ${brand.koreanName}`} loading="lazy" />
                <span className="brand-number">0{i + 1}</span>
                <span className="brand-philosophy">{brand.category}</span>
                <span className="brand-arrow">
                  <ArrowUpRight size={24} />
                </span>
              </div>
              <div className="brand-copy">
                <span className="brand-label">{brand.koreanName}</span>
                <h3>{brand.name}</h3>
                <p>{brand.description}</p>
                <span className="text-link">
                  브랜드 만나보기 <ArrowRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="programs-section section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT'S NEXT</span>
            <h2>지금 함께할 수 있는 프로그램</h2>
          </div>
          <Link href="/programs" className="text-link">
            전체 프로그램 보기 <ArrowUpRight size={21} />
          </Link>
        </div>
        {recruitingPrograms.length ? (
          <div className="program-grid">
            {recruitingPrograms.slice(0, 3).map(program => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        ) : (
          <div className="home-empty">
            <strong>현재 모집 중인 프로그램이 없습니다.</strong>
            <p>새로운 일정과 모집 정보가 등록되면 이곳에 소개합니다.</p>
            <Link href="/programs">
              전체 프로그램 일정 살펴보기 <ArrowUpRight size={18} />
            </Link>
          </div>
        )}
      </section>

      <section className="section journal-home">
        <div className="section-heading">
          <div>
            <span className="eyebrow">JB LIFE</span>
            <h2>삶과 일에 관한 새로운 시선</h2>
          </div>
          <Link href="/magazine" className="text-link">
            JB LIFE 전체 보기 <ArrowUpRight size={21} />
          </Link>
        </div>
        {publishedArticles.length ? (
          <div className="home-article-grid">
            {publishedArticles.map((article, i) => (
              <Link
                className={`home-article home-article-${i}`}
                href={`/magazine/${article.id}`}
                key={article.id}
              >
                <div className="article-img">
                  <img
                    src={asset(article.image)}
                    alt={article.title.replace("\n", " ")}
                    loading="lazy"
                  />
                </div>
                <span className="eyebrow">
                  {article.category} <i /> {article.date}
                </span>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="text-link">
                  이야기 읽기 <ArrowUpRight size={19} />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="home-empty">
            <strong>인사이트 콘텐츠를 준비하고 있습니다.</strong>
            <p>새로운 글이 등록되면 공개합니다.</p>
          </div>
        )}
      </section>

      <section className="section home-showcase-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WORKS & MOMENTS</span>
            <h2>활동과 제작의 기록</h2>
          </div>
          <Link href="/gallery" className="text-link">
            아카이브 보기 <ArrowUpRight size={21} />
          </Link>
        </div>
        {portfolio.length ? (
          <div className="home-portfolio-groups">
            {portfolioGroups.map(group => (
              <section
                className="home-portfolio-group"
                key={group.category}
                aria-label={`${group.category} 포트폴리오`}
              >
                <div className="home-portfolio-group-heading">
                  <h3>{group.category}</h3>
                  <span>{String(group.items.length).padStart(2, "0")}개 기록</span>
                </div>
                <PortfolioCards items={group.items} className="portfolio-card-grid-home" />
              </section>
            ))}
          </div>
        ) : (
          <div className="home-empty">
            <strong>등록된 포트폴리오가 없습니다.</strong>
            <p>실제 작품과 활동 자료가 확인되면 소개합니다.</p>
          </div>
        )}
      </section>

      <section className="section home-testimonial-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">VOICES</span>
            <h2>함께한 사람들의 이야기</h2>
          </div>
        </div>
        {testimonials.length ? (
          <div className="home-showcase-grid">
            {testimonials.slice(0, 3).map(item => (
              <article className="home-testimonial" key={item.id}>
                <span>“</span>
                <blockquote>{item.summary || item.body.join(" ")}</blockquote>
                <p>
                  {item.displayName || "참가자"}
                  {item.date ? ` · ${item.date}` : ""}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="home-empty">
            <strong>공개 동의가 확인된 후기가 아직 없습니다.</strong>
            <p>실제 참가자의 문구와 게시 동의가 확인된 경우에만 소개합니다.</p>
          </div>
        )}
      </section>

      <section className="founder-section">
        <div className="founder-art">
          <img
            src={asset("/images/justbe-founder-stage.webp")}
            alt="JUST BE 대표 이주리 프로필 사진"
            width={2480}
            height={1856}
            loading="lazy"
          />
        </div>
        <div className="founder-copy">
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <h2>
            삶이라는 무대 위에서,
            <br />
            가장 나다운 당신으로.
          </h2>
          <p className="founder-lead">
            안녕하세요, 배우이자 연출가, 그리고 사람의 가능성을 깨우는 이주리입니다.
          </p>
          <p className="founder-body">
            무대와 카메라 앞에서 수많은 작품을 마주하며 제가 배운 가장 큰 깨달음이 있습니다.
            관객의 마음을 움직이는 것은 화려한 기교가 아니라, 한 사람의 단단한 존재감과 진심이
            담긴 태도라는 사실입니다.
          </p>
          <p className="founder-body">이제 그 현장의 온기와 에너지를 비즈니스와 삶의 무대로 확장합니다.</p>
          <p className="founder-body">
            JB클럽의 더 큰 지붕이 되어줄 이름, JUST BE(저스트비)는 사람과 예술이 만나 서로의
            가능성을 응원하는 따뜻한 문화 공간을 지향합니다. 슬로건 'Just Be(있는 그대로
            존재하라)'처럼, 각자가 이미 품고 있는 고유한 빛과 진심이 자연스럽게 드러나도록 곁에서
            돕겠습니다.
          </p>
          <p className="founder-body">
            JB CLUB의 따뜻한 커뮤니티, JB ACADEMY의 표현과 배움, JB STUDIO의 작품, JB STYLE의
            감각, JB LIFE의 여행과 이야기를 통해 다섯 가지 무대에서 따뜻하게 동행하겠습니다.
          </p>
          <div className="founder-sign">
            <span>JUST BE 대표</span>
            <strong>이주리</strong>
          </div>
          <Link href="/about" className="text-link">
            ABOUT JUST BE <ArrowUpRight size={21} />
          </Link>
        </div>
      </section>

      {notices.length > 0 && (
        <section className="section home-notices">
          <div className="section-heading">
            <div>
              <span className="eyebrow">NOTICE</span>
              <h2>새 소식</h2>
            </div>
            <Link href="/gallery" className="text-link">
              활동 소식 보기 <ArrowUpRight size={18} />
            </Link>
          </div>
          <ul>
            {notices.slice(0, 3).map(item => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <span>{item.date}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="corporate-banner">
        <div>
          <span className="eyebrow light">FOR YOUR ORGANIZATION</span>
          <h2>
            사람의 가능성을 발견하는 배움,
            <br />
            조직의 다음 장면을 함께 만듭니다.
          </h2>
          <p>기업·기관 교육, 콘텐츠 제작과 제휴를 상담해 보세요.</p>
        </div>
        <Link href="/corporate" className="button button-ivory">
          기업·기관 문의 <ArrowUpRight size={22} />
        </Link>
      </section>
    </>
  );
}
