import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function xmlEscape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const published = getPublishedArticleIndex();
  const latestOverall = published.reduce(
    (max, a) => ((a.updatedAt || a.releaseAt) > max ? a.updatedAt || a.releaseAt : max),
    LAUNCH_DATE_ISO
  );

  const entries: { loc: string; lastmod: string }[] = [
    { loc: `${SITE_URL}/sitemaps/pages.xml`, lastmod: latestOverall },
  ];

  for (const c of CLUSTERS) {
    const inCluster = published.filter((a) => a.cluster === c.id);
    if (inCluster.length === 0) continue;
    const latest = inCluster.reduce(
      (max, a) => ((a.updatedAt || a.releaseAt) > max ? a.updatedAt || a.releaseAt : max),
      LAUNCH_DATE_ISO
    );
    entries.push({
      loc: `${SITE_URL}/sitemaps/${c.id}.xml`,
      lastmod: latest,
    });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) =>
      `  <sitemap><loc>${xmlEscape(e.loc)}</loc><lastmod>${xmlEscape(e.lastmod)}</lastmod></sitemap>`
  )
  .join("\n")}
</sitemapindex>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
