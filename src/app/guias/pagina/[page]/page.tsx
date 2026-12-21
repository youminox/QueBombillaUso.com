import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const p = Number(page) || 1;
  return {
    title: `Guías y Comparativas de Iluminación — Página ${p}`,
    description: `Página ${p} del catálogo completo de análisis de bombillas LED, iluminación inteligente, tiras LED y soluciones de ahorro energético.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${p}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 2) notFound();

  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });

  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * ITEMS_PER_HUB_PAGE;
  const slice = published.slice(start, start + ITEMS_PER_HUB_PAGE);

  return (
    <div className="wrap py-12">
      <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:text-[#a36012]">
          Inicio
        </Link>{" "}
        /{" "}
        <Link href="/guias/" className="hover:text-[#a36012]">
          Guías
        </Link>{" "}
        / Página {pageNum}
      </nav>
      <h1 className="mt-3 font-display text-3xl font-black text-[#11141a]">
        Todas las Guías de Iluminación — Página {pageNum} de {totalPages}
      </h1>

      <div className="my-8">
        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["bombillas-led-casquillos-y-eficiencia"]}
          compact
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <article key={art.slug} className="bulb-card flex flex-col p-5">
            <span className="font-mono text-[10px] font-bold uppercase text-[#a36012]">
              {art.type === "transactional" && art.transactionalSubtype
                ? SUBTYPE_LABELS[art.transactionalSubtype]
                : "Guía Técnica"}
            </span>
            <h2 className="mt-2 font-display text-lg font-extrabold text-[#11141a]">
              <Link href={`/${art.slug}/`} className="hover:text-[#a36012]">
                {art.title}
              </Link>
            </h2>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-3">
              {art.metaDescription}
            </p>
            <Link
              href={`/${art.slug}/`}
              className="mt-4 font-mono text-xs font-bold text-[#11141a] hover:text-[#a36012]"
            >
              Leer análisis →
            </Link>
          </article>
        ))}
      </div>

      <nav
        aria-label="Paginación de guías"
        className="mt-12 flex flex-wrap items-center justify-center gap-2"
      >
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Link
            key={p}
            href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
            className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
              p === pageNum
                ? "bg-[#11141a] text-[#f5c16c]"
                : "border border-slate-300 bg-white text-slate-700 hover:border-[#e09132]"
            }`}
          >
            {p}
          </Link>
        ))}
      </nav>
    </div>
  );
}
