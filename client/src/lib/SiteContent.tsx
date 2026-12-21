import { createContext, useContext, type ReactNode } from "react";
import {
  initialPrograms,
  initialArticles,
  portfolioItems,
  type Article,
  type Program,
  type ShowcaseItem,
} from "./data";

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
 * `client/src/lib/data.ts` as plain TypeScript modules (no API, no DB).
 */
export function SiteContentProvider({ children }: { children: ReactNode }) {
  return (
    <ContentContext.Provider
      value={{
        programs: initialPrograms,
        articles: initialArticles,
        portfolio: portfolioItems,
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
