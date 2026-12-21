import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { findBrandLine } from "@/lib/brandLines";
import { getProgramLine } from "@/lib/data";
import { asset } from "@/lib/asset";
import { useSiteContent } from "@/lib/SiteContent";
import { usePageMeta } from "@/lib/usePageMeta";
import ProgramCard from "@/components/ProgramCard";
import NotFound from "@/pages/NotFound";
import { InstagramProfile } from "@/components/InstagramSection";

export default function BrandLinePage({ id }: { id?: string }) {
  const line = id ? findBrandLine(id) : undefined;
  usePageMeta(line ? `${line.name} ${line.koreanName}` : undefined, line?.description);
  const { programs } = useSiteContent();
  if (!line) return <NotFound />;
  const related = programs
    .filter(program => {
      if (line.id === "studio") return getProgramLine(program) === "studio";
      if (line.id === "academy") return getProgramLine(program) === "academy";
      if (line.id === "club") return program.brand === "club";
      return false;
    })
    .sort(
      (a, b) =>
        Number(Boolean(b.registrationOpen)) - Number(Boolean(a.registrationOpen)) ||
        b.date.localeCompare(a.date)
    );
  const destination =
    line.id === "life" ? "/magazine" : line.id === "studio" ? "/gallery" : "/programs";
  return (
    <main className="brand-line-page">
      <section className="brand-line-hero">
        <img src={asset(line.image)} alt={`${line.name} ${line.koreanName}`} />
        <div className="brand-line-hero-copy">
          <span className="eyebrow">{line.category}</span>
          <p className="brand-line-master">JUST BE · 나답게, 더 풍요롭게.</p>
          <h1>{line.name}</h1>
          <h2>{line.koreanName}</h2>
          <p>{line.description}</p>
          <Link className="button" href={destination}>
            {line.id === "life"
              ? "매거진 둘러보기"
              : line.id === "studio"
                ? "활동 기록 보기"
                : "프로그램 살펴보기"}{" "}
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
      <section className="section brand-line-details">
        <span className="eyebrow">A FIELD OF JUST BE</span>
        <h2>{line.description}</h2>
        <p>{line.detail}</p>
        <div className="brand-line-activities">
          {line.activities.map((activity, index) => (
            <article key={activity}>
              <span>0{index + 1}</span>
              <strong>{activity}</strong>
            </article>
          ))}
        </div>
        {related.length > 0 && (
          <div className="brand-line-programs">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PROGRAMS</span>
                <h2>함께하는 배움과 활동</h2>
              </div>
              <Link className="text-link" href="/programs">
                전체 일정 <ArrowRight size={18} />
              </Link>
            </div>
            <div className="program-grid">
              {related.slice(0, 3).map(program => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          </div>
        )}
        <div className="brand-line-footer">
          <span>JUST BE — 나답게, 더 풍요롭게.</span>
          <Link href="/#brands">
            다섯 가지 브랜드 보기 <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      {line.id === "club" && <InstagramProfile username="jb_club_growingup" />}
      {line.id === "academy" && <InstagramProfile username="jb_acting_movement" />}
    </main>
  );
}
