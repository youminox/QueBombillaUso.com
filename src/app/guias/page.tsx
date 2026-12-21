import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Catálogo Completo de Guías y Comparativas de Iluminación",
  description:
    "Explora todas nuestras comparativas de bombillas LED, domótica, tiras RGBIC, lámparas, sensores y luces solares activas en QueBombillaUso.com.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasIndexPage() {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });

  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  const slice = published.slice(0, ITEMS_PER_HUB_PAGE);

  return (
    <div>
      <section className="dusk-stage border-b border-white/10 py-12">
        <div className="dusk-grid" />
        <div className="wrap relative z-10">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-[#f5c16c]">
              Inicio
            </Link>{" "}
            / <span className="text-slate-200">Todas las Guías</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-black text-white sm:text-4xl">
            Guías Técnicas y Comparativas de Iluminación ({published.length})
          </h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-[#f5c16c] hover:text-[#f5c16c]"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-10 sm:py-14">
        <div className="mb-8">
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["bombillas-e-iluminacion-inteligente"]}
            compact
          />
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
                    className="aspect-[3/2] w-full object-cover"
                  />
                </Link>
              ) : (
                <div className="border-b border-[#e5e2d8] bg-[#11141a] px-5 py-3 text-white">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#f5c16c]">
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Técnica"}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-lg font-extrabold leading-snug text-[#11141a]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#a36012]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#efece4] pt-3 font-mono text-[11px]">
                  <span className="text-slate-400">{art.readTime}</span>
                  <Link href={`/${art.slug}/`} className="font-bold text-[#11141a] hover:text-[#a36012]">
                    Leer →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación de guías"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                  p === 1
                    ? "bg-[#11141a] text-[#f5c16c]"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-[#e09132]"
                }`}
              >
                {p}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </div>
  );
}
