import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getFeaturedProductForCluster } from "@/lib/amazon";
import { ITEMS_PER_HUB_PAGE, SITE_URL, type ClusterMeta } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

interface ClusterHubViewProps {
  cluster: ClusterMeta;
  articles: ArticleCardDTO[];
  currentPage: number;
}

export default function ClusterHubView({
  cluster,
  articles,
  currentPage,
}: ClusterHubViewProps) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const slice = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const featuredProduct = getFeaturedProductForCluster(cluster.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster.shortName,
        item: `${SITE_URL}/categoria/${cluster.id}/`,
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="dusk-stage border-b border-white/10 py-12 sm:py-16">
        <div className="dusk-grid" />
        <div className="wrap relative z-10">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-[#f5c16c]">
              Inicio
            </Link>{" "}
            / <span className="text-slate-200">{cluster.shortName}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">
              {cluster.icon}
            </span>
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f5c16c]">
                {cluster.badge}
              </span>
              <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
                {cluster.name}
              </h1>
            </div>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {cluster.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs text-slate-300">
            <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1">
              {articles.length} guías y análisis publicados
            </span>
            <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1">
              Página {safePage} de {totalPages}
            </span>
          </div>
        </div>
      </section>

      <section className="wrap py-10 sm:py-14">
        <div className="mb-10">
          <AmazonProductCard product={featuredProduct} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((art) => (
            <article key={art.slug} className="bulb-card flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image ? (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#11141a]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              ) : (
                <div className="border-b border-[#e5e2d8] bg-gradient-to-r from-[#11141a] to-[#1e2430] px-5 py-3.5 text-white">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#f5c16c]">
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Técnica"}
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-500">
                  <span className="font-bold uppercase text-[#a36012]">
                    {art.type === "transactional" ? "Comparativa Amazon" : "Informativo"}
                  </span>
                  <span>{art.readTime}</span>
                </div>

                <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#11141a]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#a36012]">
                    {art.title}
                  </Link>
                </h2>

                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[#efece4] pt-3">
                  <span className="font-mono text-[10px] text-slate-400">{art.releaseAt}</span>
                  <Link
                    href={`/${art.slug}/`}
                    className="font-mono text-xs font-bold text-[#11141a] hover:text-[#a36012]"
                  >
                    Leer análisis →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación de categoría"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              const href =
                p === 1
                  ? `/categoria/${cluster.id}/`
                  : `/categoria/${cluster.id}/pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                    p === safePage
                      ? "bg-[#11141a] text-[#f5c16c]"
                      : "border border-slate-300 bg-white text-slate-700 hover:border-[#e09132]"
                  }`}
                >
                  {p}
                </Link>
              );
            })}
          </nav>
        )}
      </section>
    </div>
  );
}
