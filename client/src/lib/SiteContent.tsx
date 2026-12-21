import { createContext, useContext, type ReactNode } from "react";
import {
  initialPrograms,
  initialArticles,
  portfolioItems,
  type Article,
  type Program,
  type PublicationStatus,
  type ShowcaseItem,
} from "./data";

/**
 * Pages CMS의 '공개 상태'가 draft/archived인 항목은 사이트에서 숨깁니다.
 * (값이 없는 기존 항목은 공개로 취급)
 */
function isPublished(item: { publicationStatus?: PublicationStatus }) {
  return !item.publicationStatus || item.publicationStatus === "published";
}

const publishedPrograms = initialPrograms.filter(isPublished);
const publishedArticles = initialArticles.filter(isPublished);
const publishedPortfolio = portfolioItems.filter(isPublished);

interface SiteContent {
  programs: Program[];
  articles: Article[];
  portfolio: ShowcaseItem[];
  portfolioLoading: boolean;
  portfolioError: boolean;
  notices: ShowcaseItem[];
  testimonials: ShowcaseItem[];
  isLoading: boolean;
  isError: boolean;
}

const ContentContext = createContext<SiteContent | null>(null);

/**
 * Static content provider — everything the site shows lives in
 * `client/src/content/*.json` (re-exported through `client/src/lib/data.ts`)
 * as plain static files (no API, no DB). Edits are made in Pages CMS.
 */
export function SiteContentProvider({ children }: { children: ReactNode }) {
  return (
    <ContentContext.Provider
      value={{
        programs: publishedPrograms,
        articles: publishedArticles,
        portfolio: publishedPortfolio,
        portfolioLoading: false,
        portfolioError: false,
        notices: [],
        testimonials: [],
        isLoading: false,
        isError: false,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useSiteContent() {
  const value = useContext(ContentContext);
  if (!value) throw new Error("Content provider is required");
  return value;
}
