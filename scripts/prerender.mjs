/**
 * Bakes the rendered page into dist/index.html so the first response already
 * contains every project, heading and link. The client then hydrates it.
 *
 * Absolute URLs (canonical, og:image) come from SITE_URL, or from Vercel's
 * production URL when building there. Without either they stay relative.
 */
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const site = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")
).replace(/\/$/, "");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const appHtml = render();

let html = await readFile(path.join(dist, "index.html"), "utf8");
if (!html.includes("<!--app-->")) throw new Error("dist/index.html has no <!--app--> placeholder");

// Preload the two faces the hero needs on first paint.
const assets = await readdir(path.join(dist, "assets"));
const preloads = [/^archivo-latin-wdth-normal-.*\.woff2$/, /^instrument-serif-latin-400-italic-.*\.woff2$/]
  .map((re) => assets.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join("\n    ");

html = html
  .replace("</title>", `</title>\n    ${preloads}`)
  .replace("<!--app-->", appHtml)
  .replaceAll("%SITE_URL%", site)
  .replace("<!--canonical-->", site ? `<link rel="canonical" href="${site}/" />\n    <meta property="og:url" content="${site}/" />` : "");

await writeFile(path.join(dist, "index.html"), html);

if (site) {
  const today = new Date().toISOString().slice(0, 10);
  await writeFile(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
  );
  await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
}

await rm(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${Math.round(appHtml.length / 1024)} KB of HTML${site ? ` for ${site}` : " (relative URLs: set SITE_URL for absolute ones)"}`);
