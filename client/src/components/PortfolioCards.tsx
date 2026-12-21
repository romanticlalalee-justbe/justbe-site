import { asset } from "@/lib/asset";
import type { ShowcaseItem } from "@/lib/data";

type Props = {
  items: ShowcaseItem[];
  className?: string;
};

export default function PortfolioCards({ items, className = "" }: Props) {
  return (
    <div className={`portfolio-card-grid ${className}`.trim()}>
      {items.map(item => {
        const description =
          item.summary.trim() ||
          item.body.find(paragraph => paragraph.trim()) ||
          "";
        return (
          <article className="portfolio-card" key={item.id}>
            {item.image && (
              <img src={asset(item.image)} alt={item.title} loading="lazy" />
            )}
            <div className="portfolio-card-copy">
              <div className="portfolio-card-meta">
                {item.category && <span>{item.category}</span>}
                {item.date && <time dateTime={item.date}>{item.date}</time>}
              </div>
              <h3>{item.title}</h3>
              {description && <p>{description}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
