import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { usePageMeta } from "@/lib/usePageMeta";

export function About() {
  usePageMeta(
    "ABOUT JUST BE",
    "JUST BE(저스트비) — 삶과 예술, 배움이 만나 더 나다운 일상을 만듭니다. JUST BE · JUST ACT · JUST LIVE."
  );
  return (
    <div className="page-shell">
      <section className="about-intro">
        <span className="eyebrow">ABOUT JUST BE</span>
        <h1>
          삶과 예술, 배움이 만나
          <br />더 나다운 일상을 만듭니다.
        </h1>
        <p>
          JUST BE는 다섯 개의 브랜드 축을 하나의 철학으로 연결합니다.
          <br />
          좋아하는 것을 함께 누리고, 자신을 자유롭게 표현하고,
          <br />
          새로운 가능성을 발견하는 일. 그 모든 순간을 위한 플랫폼입니다.
        </p>
      </section>
      <section className="about-philosophy">
        <div>
          <span className="eyebrow">01 · 나를 발견하는 시간</span>
          <h2>
            JUST <em>BE.</em>
          </h2>
          <h3>있는 그대로의 나로</h3>
          <p>
            자신을 이해하고 마음의 목소리에 귀 기울입니다. JB ACADEMY와 함께 나다운 성장의
            방향을 찾아갑니다.
          </p>
        </div>
        <div>
          <span className="eyebrow">02 · 나를 표현하는 시간</span>
          <h2>
            JUST <em>ACT.</em>
          </h2>
          <h3>생각을 넘어, 표현으로</h3>
          <p>
            내 안의 이야기를 움직임과 목소리로 꺼냅니다. JB ACADEMY에서 배우고 창작하며 예술의
            한 장면이 됩니다.
          </p>
        </div>
        <div>
          <span className="eyebrow">03 · 함께 누리는 시간</span>
          <h2>
            JUST <em>LIVE.</em>
          </h2>
          <h3>더 깊이, 더 풍요롭게</h3>
          <p>
            여행과 문화, 새로운 취미를 함께 누립니다. JB CLUB은 50~70대의 취향과 일상을
            풍요롭게 연결합니다.
          </p>
        </div>
      </section>
      <section className="about-founder">
        <div className="about-founder-head">
          <span className="eyebrow">FOUNDER · LEE JU RI</span>
          <h2>
            배우이자 연출가,
            <br />
            그리고 교육사업가 이주리
          </h2>
          <p>
            이주리 대표는 연기와 창작, 교육을 잇는 JUST BE를 이끌고 있습니다. 배우로서의 표현,
            연출가로서의 시선, 교육사업가로서의 가능성을 다섯 개 브랜드에 담습니다.
          </p>
          <p>
            JUST BE는 누군가의 정답을 따르기보다 자신의 이야기를 발견하고 싶은 분들을 위한
            공간입니다. 삶의 경험이 예술이 되고, 새로운 배움이 일상으로 이어지는 만남을
            지향합니다.
          </p>
        </div>
        <div className="about-founder-story">
          <div className="about-founder-media">
            <img
              src={asset("/images/justbe-founder-stage.webp")}
              alt="JUST BE 대표 이주리 프로필 사진"
              width={2480}
              height={1856}
              loading="lazy"
            />
          </div>
          <div className="founder-copy about-founder-copy">
            <span className="eyebrow">FROM THE FOUNDER</span>
            <p className="founder-lead">
              안녕하세요, 배우이자 연출가, 그리고 사람의 가능성을 깨우는 이주리입니다.
            </p>
            <p className="founder-body">
              무대와 카메라 앞에서 수많은 작품을 마주하며 제가 배운 가장 큰 깨달음이 있습니다.
              관객의 마음을 움직이는 것은 화려한 기교가 아니라, 한 사람의 단단한 존재감과 진심이
              담긴 태도라는 사실입니다.
            </p>
            <p className="founder-body">
              이제 그 현장의 온기와 에너지를 비즈니스와 삶의 무대로 확장합니다.
            </p>
            <p className="founder-body">
              JB클럽의 더 큰 지붕이 되어줄 이름, JUST BE(저스트비)는 사람과 예술이 만나 서로의
              가능성을 응원하는 따뜻한 문화 공간을 지향합니다. 슬로건 'Just Be(있는 그대로
              존재하라)'처럼, 각자가 이미 품고 있는 고유한 빛과 진심이 자연스럽게 드러나도록
              곁에서 돕겠습니다.
            </p>
            <p className="founder-body">
              JB CLUB의 따뜻한 커뮤니티, JB ACADEMY의 표현과 배움, JB STUDIO의 작품, JB STYLE의
              감각, JB LIFE의 여행과 이야기를 통해 다섯 가지 무대에서 따뜻하게 동행하겠습니다.
            </p>
            <div className="founder-sign">
              <span>JUST BE 대표</span>
              <strong>이주리</strong>
            </div>
            <Link href="/programs" className="button" style={{ marginTop: 20 }}>
              나의 다음 만남 찾아보기
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
