/**
 * Resolve a public asset path against Vite's BASE_URL.
 * With the default root deployment (https://justbe.co.kr) this is a no-op;
 * when built with VITE_BASE=/sub/ every image path still resolves correctly.
 */
export function asset(path: string | undefined | null): string {
  if (!path) return "";
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
