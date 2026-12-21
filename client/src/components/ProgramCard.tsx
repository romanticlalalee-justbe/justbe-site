import { Link } from "wouter";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { asset } from "@/lib/asset";
import {
  type Program,
  getBrand,
  getProgramBrandName,
  getProgramDateLabel,
  formatTimeLine,
} from "@/lib/data";

export function programImage(program: Program) {
  return (
    program.image ||
    (program.category === "북살롱"
      ? "/images/books.jpg"
      : program.category === "씨네살롱"
        ? "/images/theatre.jpg"
        : getBrand(program.brand).image)
  );
}

export default function ProgramCard({ program }: { program: Program }) {
  return (
    <Link href={`/programs/${program.id}`} className="program-card">
      <div className={`program-image${program.imageFit === "contain" ? " program-image-contain" : ""}`}>
        <img
          src={asset(programImage(program))}
          alt={`${program.title} 프로그램 안내 이미지`}
          loading="lazy"
        />
        <span className={`brand-badge badge-${program.brand}`}>
          {getProgramBrandName(program)}
        </span>
        {program.registrationOpen ? (
          <span className="image-note recruiting-note">모집 중</span>
        ) : (
          <span className="image-note">활동 기록</span>
        )}
      </div>
      <div className="program-meta">
        <span>{program.category}</span>
        <span>{getProgramDateLabel(program)}</span>
      </div>
      <h3>{program.title}</h3>
      <div className="program-bottom">
        <span>
          <Clock3 size={15} />
          {formatTimeLine(program)}
        </span>
        <ArrowUpRight size={22} />
      </div>
    </Link>
  );
}
