// Post-build step for static hosts:
// 1) GitHub Pages serves 404.html for unknown paths — a copy of index.html lets
//    the SPA router (wouter) render the requested route instead of a bare 404.
// 2) For every sub-path listed in client/public/sitemap.xml, also emit
//    dist/<path>/index.html so GitHub Pages answers direct requests (e.g.
//    /programs, /magazine/aamoo-interview) with HTTP 200 instead of 404.
// 3) Netlify / Cloudflare Pages read _redirects from the publish directory.
// 4) /admin is intentionally left out of sitemap.xml; emit dist/admin/index.html
//    here so the private admin page also answers with HTTP 200.
import { copyFile, writeFile, access, readFile, mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const index = path.join(dist, "index.html");
const sitemap = path.join(root, "client", "public", "sitemap.xml");

await access(index);
await copyFile(index, path.join(dist, "404.html"));
await writeFile(path.join(dist, "_redirects"), "/*    /index.html   200\n", "utf-8");

const routes = ["admin"];
try {
  const xml = await readFile(sitemap, "utf-8");
  for (const match of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
    let pathname;
    try {
      pathname = new URL(match[1]).pathname;
    } catch {
      continue;
    }
    const clean = pathname.replace(/^\/+|\/+$/g, "");
    if (!clean) continue; // "/" is already served by dist/index.html
    if (clean.split("/").some((seg) => seg === ".." || seg === ".")) continue;
    if (!routes.includes(clean)) routes.push(clean);
  }
} catch (err) {
  if (err?.code !== "ENOENT") throw err;
}

for (const route of routes) {
  const dir = path.join(dist, route);
  await mkdir(dir, { recursive: true });
  await copyFile(index, path.join(dir, "index.html"));
}

console.log(
  `[postbuild] dist/404.html, dist/_redirects created; ${routes.length} route index.html files generated.`
);
