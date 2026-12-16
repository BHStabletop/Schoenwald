// Writes dist/sitemap.xml after every build from the pages Astro generated,
// with DE/EN hreflang alternates. Paths that public/_redirects redirects away
// are left out. No dependency needed. Identical in all BHS brand sites.
import { readFileSync, writeFileSync } from "node:fs";

export default function sitemap() {
  let site;
  return {
    name: "bhs-sitemap",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = config.site;
      },
      "astro:build:done": ({ dir, pages }) => {
        if (!site) return;
        let redirected = new Set();
        try {
          const rules = readFileSync(new URL("../public/_redirects", import.meta.url), "utf8");
          redirected = new Set(
            rules
              .split("\n")
              .map((l) => l.trim().split(/\s+/)[0])
              .filter((p) => p && p.startsWith("/"))
              .map((p) => p.replace(/\/?$/, "/")),
          );
        } catch {}

        const paths = pages
          .map((p) => "/" + p.pathname.replace(/^\/|\/$/g, "") + (p.pathname.replace(/^\/|\/$/g, "") ? "/" : ""))
          .filter((p) => p !== "/404/" && !redirected.has(p));
        const have = new Set(paths);
        const abs = (p) => new URL(p, site).href;
        const toDe = (p) => (p === "/en/" ? "/" : p.startsWith("/en/") ? p.slice(3) : p);
        const toEn = (p) => (p.startsWith("/en/") ? p : p === "/" ? "/en/" : "/en" + p);
        const today = new Date().toISOString().slice(0, 10);

        const urls = [...have].sort().map((p) => {
          const de = toDe(p);
          const en = toEn(p);
          const alt =
            have.has(de) && have.has(en)
              ? `\n    <xhtml:link rel="alternate" hreflang="de" href="${abs(de)}"/>` +
                `\n    <xhtml:link rel="alternate" hreflang="en" href="${abs(en)}"/>` +
                `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(de)}"/>`
              : "";
          return `  <url>\n    <loc>${abs(p)}</loc>${alt}\n    <lastmod>${today}</lastmod>\n  </url>`;
        });

        const xml =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
          urls.join("\n") +
          `\n</urlset>\n`;
        writeFileSync(new URL("sitemap.xml", dir), xml);
        console.log(`[bhs-sitemap] ${urls.length} URLs → sitemap.xml`);
      },
    },
  };
}
