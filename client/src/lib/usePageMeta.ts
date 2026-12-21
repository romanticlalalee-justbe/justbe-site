import { useEffect } from "react";

const SITE_TITLE = "JUST BE(저스트비) — 나답게, 더 풍요롭게";

/** SPA 페이지별 문서 제목·설명 갱신 */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | JUST BE(저스트비)` : SITE_TITLE;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", description);
    }
  }, [title, description]);
}
