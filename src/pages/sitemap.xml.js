export const prerender = false;

import slugify from "../utils/slugify";
import { fetchMatches } from "../utils/api";

export const GET = async () => {
  const PUBLIC_BASE_URL = import.meta.env.PUBLIC_BASE_URL;

  if (!PUBLIC_BASE_URL) {
    return new Response("PUBLIC_BASE_URL not configured", { status: 500 });
  }

  const now = new Date().toISOString();

  const staticPages = [
    { loc: "/", lastmod: now, priority: 1.0, changefreq: "hourly" },
    { loc: "/blog/", lastmod: now, priority: 0.7, changefreq: "daily" },
    { loc: "/rojadirecta/", lastmod: now, priority: 0.9, changefreq: "daily" },
    { loc: "/methstreams-alternative/", lastmod: now, priority: 0.9, changefreq: "daily" },
    { loc: "/buffstreams-alternative/", lastmod: now, priority: 0.8, changefreq: "daily" },
    { loc: "/crackstreams-alternative/", lastmod: now, priority: 0.8, changefreq: "daily" },
    { loc: "/totalsportek-alternative/", lastmod: now, priority: 0.8, changefreq: "daily" },
    { loc: "/sitemap-links/", lastmod: now, priority: 0.4, changefreq: "weekly" },
    { loc: "/contact-us/", lastmod: now, priority: 0.3, changefreq: "monthly" },
    { loc: "/privacy-policy/", lastmod: now, priority: 0.3, changefreq: "monthly" },
    { loc: "/dmca/", lastmod: now, priority: 0.3, changefreq: "monthly" },
  ];

  const dynamicPages = [];

  const blogPosts = [
    "rojadirecta-2026-best-free-sports-streams",
    "footybite-alternative-top-free-soccer-streams-2026",
    "methstreams-alternative-watch-sports-free-hd-2026"
  ];

  blogPosts.forEach(slug => {
    dynamicPages.push({
      loc: `/blog/${slug}/`,
      lastmod: now,
      priority: 0.7,
      changefreq: "weekly",
    });
  });

  try {
    const matchesData = await fetchMatches('all');
    if (matchesData.length > 0) {
      matchesData.forEach(match => {
        dynamicPages.push({
          loc: `/live/${slugify(match.category)}/${slugify(`${match.title}`)}/${match.id}/`,
          lastmod: now,
          priority: 0.8,
          changefreq: "hourly",
        });
      });
    }
  } catch (error) {
    console.error("Error fetching sitemap dynamic pages:", error);
  }

  const urls = [...staticPages, ...dynamicPages];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
      .map(
        (url) => `
  <url>
    <loc>${new URL(url.loc, PUBLIC_BASE_URL).toString()}</loc>
    ${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ""}
    <changefreq>${url.changefreq || "daily"}</changefreq>
    ${url.priority ? `<priority>${url.priority}</priority>` : ""}
  </url>
`,
      )
      .join("")}
</urlset>`;

  return new Response(body.trim(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
