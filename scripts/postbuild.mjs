// Post-build step for static hosts:
// 1) GitHub Pages serves 404.html for unknown paths — a copy of index.html lets
//    the SPA router (wouter) render the requested route instead of a bare 404.
// 2) Netlify / Cloudflare Pages read _redirects from the publish directory.
import { copyFile, writeFile, access } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const index = path.join(dist, "index.html");

await access(index);
await copyFile(index, path.join(dist, "404.html"));
await writeFile(path.join(dist, "_redirects"), "/*    /index.html   200\n", "utf-8");

console.log("[postbuild] dist/404.html and dist/_redirects created.");
