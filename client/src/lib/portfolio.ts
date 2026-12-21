import type { BrandId, ShowcaseItem } from "@/lib/data";

export type GalleryBrandId = BrandId | "culture";

export interface GalleryEntry {
  id: string;
  brand: GalleryBrandId;
  type: string;
  title: string;
  caption: string;
  image?: string;
  alt: string;
  isActual?: boolean;
}

export interface ActivityGroup<T> {
  category: string;
  items: T[];
}

const activityCategoryOrder = ["JB Acting Movement", "연극", "단편영화"];

export function groupByActivityCategory<T>(
  items: T[],
  getCategory: (item: T) => string
): ActivityGroup<T>[] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const category = getCategory(item).trim() || "활동 기록";
    const group = groups.get(category) ?? [];
    group.push(item);
    groups.set(category, group);
  }

  return [...groups].map(([category, groupedItems]) => ({
    category,
    items: groupedItems,
  })).sort((a, b) => {
    const aIndex = activityCategoryOrder.indexOf(a.category);
    const bIndex = activityCategoryOrder.indexOf(b.category);
    const aOrder = aIndex < 0 ? activityCategoryOrder.length : aIndex;
    const bOrder = bIndex < 0 ? activityCategoryOrder.length : bIndex;
    return aOrder - bOrder || a.category.localeCompare(b.category, "ko");
  });
}

export function mapPortfolioToGalleryEntries(items: ShowcaseItem[]): GalleryEntry[] {
  return items.map(item => ({
    id: item.id,
    brand: "culture",
    type: item.category || "활동 기록",
    title: item.title,
    caption: item.summary.trim() || item.body.join(" "),
    image: item.image || undefined,
    alt: item.title,
    isActual: true,
  }));
}

export function selectGalleryEntries(
  portfolio: ShowcaseItem[],
  fallback: GalleryEntry[],
  isLoading: boolean,
  isError: boolean
): GalleryEntry[] {
  if (isLoading || isError) return [];
  return portfolio.length > 0
    ? mapPortfolioToGalleryEntries(portfolio)
    : fallback;
}
