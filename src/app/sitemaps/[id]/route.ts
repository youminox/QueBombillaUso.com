import { getPublishedArticleIndex, getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function xmlEscape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\.xml$/i, "");

  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [];

  if (cleanId === "pages") {
    const published = getPublishedArticleIndex();
    const latestOverall = published.reduce(
      (max, a) => ((a.updatedAt || a.releaseAt) > max ? a.updatedAt || a.releaseAt : max),
      LAUNCH_DATE_ISO
    );

    urls.push(
      { loc: `${SITE_URL}/`, lastmod: latestOverall, changefreq: "daily", priority: "1.0" },
      { loc: `${SITE_URL}/calculadora/`, lastmod: LAUNCH_DATE_ISO, changefreq: "weekly", priority: "0.9" },
      { loc: `${SITE_URL}/guias/`, lastmod: latestOverall, changefreq: "daily", priority: "0.8" },
      { loc: `${SITE_URL}/sobre-nosotros/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.5" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.6" },
      { loc: `${SITE_URL}/aviso-afiliados-amazon/`, lastmod: LAUNCH_DATE_ISO, changefreq: "yearly", priority: "0.3" },
      { loc: `${SITE_URL}/politica-de-privacidad/`, lastmod: LAUNCH_DATE_ISO, changefreq: "yearly", priority: "0.3" },
      { loc: `${SITE_URL}/terminos-y-condiciones/`, lastmod: LAUNCH_DATE_ISO, changefreq: "yearly", priority: "0.3" },
      { loc: `${SITE_URL}/aviso-legal/`, lastmod: LAUNCH_DATE_ISO, changefreq: "yearly", priority: "0.3" }
    );

    const totalGuiasPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
    for (let p = 2; p <= totalGuiasPages; p++) {
      urls.push({
        loc: `${SITE_URL}/guias/pagina/${p}/`,
        lastmod: latestOverall,
        changefreq: "daily",
        priority: "0.6",
      });
    }

    for (const c of CLUSTERS) {
      const inCluster = getPublishedArticlesByCluster(c.id);
      const latest = inCluster.reduce(
        (max, a) => ((a.updatedAt || a.releaseAt) > max ? a.updatedAt || a.releaseAt : max),
        LAUNCH_DATE_ISO
      );
      urls.push({
        loc: `${SITE_URL}/categoria/${c.id}/`,
        lastmod: latest,
        changefreq: "daily",
        priority: "0.85",
      });
      const pages = Math.max(1, Math.ceil(inCluster.length / ITEMS_PER_HUB_PAGE));
      for (let p = 2; p <= pages; p++) {
        urls.push({
          loc: `${SITE_URL}/categoria/${c.id}/pagina/${p}/`,
          lastmod: latest,
          changefreq: "daily",
          priority: "0.6",
        });
      }
    }
  } else {
    const cluster = CLUSTERS.find((c) => c.id === cleanId);
    if (!cluster) {
      return new Response("Not Found", { status: 404 });
    }
    const articles = getPublishedArticlesByCluster(cluster.id);
    for (const a of articles) {
      urls.push({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || a.releaseAt || LAUNCH_DATE_ISO,
        changefreq: "monthly",
        priority: a.type === "transactional" ? "0.8" : "0.7",
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${xmlEscape(u.loc)}</loc><lastmod>${xmlEscape(u.lastmod)}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
