import { useEffect } from "react";
import { ArrowUpRight, Instagram } from "lucide-react";
import "./InstagramSection.css";

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

type InstagramUsername = "jb_acting_movement" | "jb_club_growingup";

const profiles: Record<InstagramUsername, { name: string; label: string }> = {
  jb_acting_movement: {
    name: "JB ACADEMY",
    label: "연기와 창작의 무대",
  },
  jb_club_growingup: {
    name: "JB CLUB",
    label: "함께 성장하는 라이프스타일",
  },
};

export function InstagramProfile({
  username,
}: {
  username: InstagramUsername;
}) {
  const account = profiles[username];
  const profileUrl = `https://www.instagram.com/${username}/`;
  const headingId = `instagram-heading-${username}`;

  useEffect(() => {
    const selector = 'script[data-jb-instagram-embed="true"]';
    const existing = document.querySelector<HTMLScriptElement>(selector);
    const processEmbeds = () => window.instgrm?.Embeds?.process();

    if (window.instgrm?.Embeds?.process) {
      processEmbeds();
      return;
    }

    if (existing) {
      existing.addEventListener("load", processEmbeds);
      return () => existing.removeEventListener("load", processEmbeds);
    }

    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.dataset.jbInstagramEmbed = "true";
    script.addEventListener("load", processEmbeds);
    document.body.appendChild(script);

    return () => script.removeEventListener("load", processEmbeds);
  }, [username]);

  return (
    <section
      className="section instagram-section instagram-brand-section"
      aria-labelledby={headingId}
    >
      <div className="section-heading instagram-heading">
        <div>
          <span className="eyebrow">FOLLOW OUR STORIES</span>
          <h2 id={headingId}>{account.name}와 함께하는 이야기</h2>
        </div>
        <p>
          {account.label}
          <br />
          게시물은 Instagram에서 직접 불러옵니다.
        </p>
      </div>

      <div className="instagram-profile-grid instagram-profile-grid-single">
        <article className="instagram-profile-card">
          <div className="instagram-profile-heading">
            <div>
              <h3>{account.name}</h3>
              <p>{account.label}</p>
            </div>
            <Instagram aria-hidden="true" size={23} />
          </div>
          <div className="instagram-embed-viewport">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={profileUrl}
              data-instgrm-version="14"
            >
              <a href={profileUrl} target="_blank" rel="noreferrer">
                @{username} Instagram 프로필 보기
              </a>
            </blockquote>
          </div>
          <a
            className="instagram-profile-link"
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${account.name} Instagram 프로필 새 창에서 열기`}
          >
            @{username} 프로필 보기 <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </article>
      </div>
      <p className="instagram-disclaimer">
        프로필 임베드는 공개 계정이고 Instagram에서 임베드를 허용한 경우에 표시됩니다.
        표시되지 않을 때는 프로필 링크를 이용해 주세요.
      </p>
    </section>
  );
}
