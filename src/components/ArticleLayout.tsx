import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getFeaturedProductForCluster } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
} from "@/lib/types";

interface ArticleLayoutProps {
  article: ArticleData;
  related: ArticleCardDTO[];
}

export default function ArticleLayout({ article, related }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto = Boolean(
    article.type === "transactional" && article.requiresImage && article.image
  );

  // Build Table of Contents anchors for Google Jump Links
  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla Comparativa Rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "analisis-modelos",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha Técnica y Rivales Directos"
          : "Análisis de Modelos en Amazon",
    });
  }
  for (const s of article.sections || []) {
    const id = s.id || slugifyHeading(s.heading);
    if ((s.level ?? 2) === 2) {
      tocItems.push({ id, label: s.heading });
    }
  }
  if (article.buyersGuide) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas Frecuentes" });
  }

  const fallbackAmazonCard = getFeaturedProductForCluster(article.cluster);

  // Clean Schema JSON-LD (BreadcrumbList + Article + ItemList when transactional; NO fake AggregateRating, NO spam FAQPage)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      ...(cluster
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: cluster.shortName,
              item: `${SITE_URL}/categoria/${cluster.id}/`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: cluster ? 3 : 2,
        name: article.title,
        item: `${SITE_URL}/${article.slug}/`,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    inLanguage: "es",
    datePublished: article.publishedAt || article.releaseAt,
    dateModified: article.updatedAt || article.releaseAt,
    mainEntityOfPage: `${SITE_URL}/${article.slug}/`,
    ...(hasPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
    author: {
      "@type": "Organization",
      name: `Equipo Editorial de ${SITE_NAME}`,
      url: `${SITE_URL}/sobre-nosotros/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
  };

  const itemListJsonLd =
    article.type === "transactional" && article.products && article.products.length > 1
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: article.products.length,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <article>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      {/* Editorial Header (Adapts seamlessly WITH photo vs WITHOUT photo) */}
      <header className="dusk-stage border-b border-white/10 py-10 sm:py-14">
        <div className="dusk-grid" />
        <div className="wrap relative z-10">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-[#f5c16c]">
              Inicio
            </Link>
            {cluster && (
              <>
                {" / "}
                <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#f5c16c]">
                  {cluster.shortName}
                </Link>
              </>
            )}
          </nav>

          <div
            className={`mt-5 grid items-center gap-8 ${
              hasPhoto ? "lg:grid-cols-12" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#e09132] px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-[#11141a]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Técnica"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-black leading-tight text-white sm:text-4xl lg:text-[2.65rem]">
                {article.title}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                <span>
                  Por <strong className="text-slate-200">Equipo Técnico {SITE_NAME}</strong>
                </span>
                <span>Actualizado: {article.updatedAt || article.releaseAt}</span>
                <span>{article.readTime}</span>
              </div>

              {article.lightingSpecBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.lightingSpecBadge.socketOrType && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#fae8c8]">
                      Casquillo/Tipo: {article.lightingSpecBadge.socketOrType}
                    </span>
                  )}
                  {article.lightingSpecBadge.lumensRange && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                      Flujo: {article.lightingSpecBadge.lumensRange}
                    </span>
                  )}
                  {article.lightingSpecBadge.kelvinRange && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                      Color: {article.lightingSpecBadge.kelvinRange}
                    </span>
                  )}
                  {article.lightingSpecBadge.criOrIp && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-sky-300">
                      Óptica/IP: {article.lightingSpecBadge.criOrIp}
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1a1f28] shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="wrap py-8 sm:py-12">
        {/* Affiliate Transparency Notice */}
        <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs text-amber-950">
          <strong>Transparencia editorial:</strong> Como afiliados de Amazon España y Amazon EE. UU./Latam, percibimos una comisión por compras adscritas a través de nuestros enlaces sin ningún coste adicional para ti.{" "}
          <Link href="/aviso-afiliados-amazon/" className="underline font-semibold">
            Más información
          </Link>
          .
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Article Body */}
          <div className="lg:col-span-8">
            {/* Direct Answer / Quick Verdict Box (Featured Snippets + Dwell Time) */}
            <section className="rounded-2xl border-l-4 border-[#e09132] bg-white p-6 shadow-xs">
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#a36012]">
                {article.type === "transactional"
                  ? "Veredicto Rápido del Especialista"
                  : "Respuesta Directa y Puntos Clave"}
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#11141a]">
                {article.directAnswer}
              </p>
              {article.lightingSpecBadge?.keyAlert && (
                <p className="mt-3 rounded-lg bg-[#f8f6f0] px-3.5 py-2 text-xs font-semibold text-slate-700">
                  ⚠️ <strong>Dato crítico:</strong> {article.lightingSpecBadge.keyAlert}
                </p>
              )}
            </section>

            {/* Mobile TOC */}
            {tocItems.length > 0 && (
              <details className="mt-6 rounded-2xl border border-[#e5e2d8] bg-white p-4 lg:hidden">
                <summary className="cursor-pointer font-display text-sm font-extrabold text-[#11141a]">
                  Índice de contenidos ({tocItems.length} secciones)
                </summary>
                <ol className="mt-3 space-y-1.5 pl-4 text-xs text-slate-700 list-decimal">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-[#a36012] hover:underline">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {/* Above-the-fold Comparison Table */}
            {article.comparisonTable && (
              <section id="tabla-comparativa" className="mt-8">
                <h2 className="font-display text-2xl font-black text-[#11141a]">
                  {article.comparisonTable.caption || "Tabla Comparativa de Especificaciones"}
                </h2>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e5e2d8] bg-white shadow-xs">
                  <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#11141a] text-white">
                        {article.comparisonTable.headers.map((h, i) => (
                          <th key={i} className="px-4 py-3 font-display font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#efece4]">
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx % 2 === 0 ? "bg-white" : "bg-[#faf8f3]"}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0 ? "font-bold text-[#11141a]" : "text-slate-700"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Products Analysis Blocks (Transactional primary OR Contextual card in Informational) */}
            {article.products && article.products.length > 0 ? (
              <section id="analisis-modelos" className="mt-10 space-y-6">
                <h2 className="font-display text-2xl font-black text-[#11141a]">
                  {article.type === "informational"
                    ? "Modelo Recomendado en Amazon para Esta Solución"
                    : article.transactionalSubtype === "single-product"
                      ? "Análisis Técnico del Modelo y Rivales Directos"
                      : article.transactionalSubtype === "vs-comparison"
                        ? "Modelos Enfrentados en Detalle"
                        : "Análisis Individual de los Mejores Modelos en Amazon"}
                </h2>

                {article.products.map((prod, idx) => (
                  <div
                    key={`${prod.name}-${idx}`}
                    className="rounded-2xl border border-[#e5e2d8] bg-white p-5 shadow-xs sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex rounded-full bg-[#11141a] px-3 py-1 font-mono text-[11px] font-bold text-[#f5c16c]">
                        {prod.badge || `Opción #${idx + 1}`}
                      </span>
                      {prod.priceRange && (
                        <span className="font-mono text-xs font-bold text-slate-600">
                          Gama aprox.: {prod.priceRange}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-xl font-extrabold text-[#11141a]">
                      {prod.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#a36012]">
                      Ideal para: {prod.bestFor}
                    </p>

                    {(prod.powerAndLumens || prod.kelvinAndCri || prod.protocolOrSocket) && (
                      <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
                        {prod.powerAndLumens && (
                          <span className="rounded-lg bg-[#f8f6f0] px-2.5 py-1 text-slate-700">
                            ⚡ {prod.powerAndLumens}
                          </span>
                        )}
                        {prod.kelvinAndCri && (
                          <span className="rounded-lg bg-[#f8f6f0] px-2.5 py-1 text-slate-700">
                            🎨 {prod.kelvinAndCri}
                          </span>
                        )}
                        {prod.protocolOrSocket && (
                          <span className="rounded-lg bg-[#f8f6f0] px-2.5 py-1 text-slate-700">
                            🔌 {prod.protocolOrSocket}
                          </span>
                        )}
                      </div>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{prod.analysis}</p>

                    {prod.keySpecs && prod.keySpecs.length > 0 && (
                      <ul className="mt-3 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                        {prod.keySpecs.map((sp) => (
                          <li key={sp} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e09132]" />
                            <span>{sp}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {(prod.pros?.length > 0 || prod.cons?.length > 0) && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                          <p className="font-mono text-[11px] font-bold uppercase text-emerald-900">
                            ✓ Puntos fuertes
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-emerald-950">
                            {prod.pros.map((p) => (
                              <li key={p}>• {p}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
                          <p className="font-mono text-[11px] font-bold uppercase text-rose-900">
                            ✕ Puntos mejorables
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-rose-950">
                            {prod.cons.map((c) => (
                              <li key={c}>• {c}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <div className="mt-5">
                      <AmazonButton
                        queryES={prod.queryES}
                        queryUS={prod.queryUS}
                        asinES={prod.asinES}
                        asinUS={prod.asinUS}
                        label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                      />
                    </div>
                  </div>
                ))}
              </section>
            ) : (
              <div className="mt-8">
                <AmazonProductCard product={fallbackAmazonCard} />
              </div>
            )}

            {/* Editorial Sections */}
            <div className="prose-qbu mt-10">
              {(article.sections || []).map((sec, idx) => {
                const secId = sec.id || slugifyHeading(sec.heading);
                const HeadingTag = sec.level === 3 ? "h3" : "h2";
                return (
                  <section key={`${secId}-${idx}`} id={secId}>
                    <HeadingTag>{sec.heading}</HeadingTag>
                    {(sec.paragraphs || []).map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul>
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {sec.callout && (
                      <div className="my-5 rounded-2xl border border-[#e5d5b5] bg-[#fdf8ed] p-4">
                        <p className="mb-1! font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#a36012]!">
                          💡 {sec.callout.label}
                        </p>
                        <p className="mb-0! text-sm! text-slate-800!">{sec.callout.text}</p>
                      </div>
                    )}
                    {sec.table && (
                      <div className="my-5 overflow-x-auto rounded-2xl border border-[#e5e2d8] bg-white">
                        <table className="w-full min-w-[480px] border-collapse text-left text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-[#11141a] text-white">
                              {sec.table.headers.map((h, i) => (
                                <th key={i} className="px-4 py-2.5 font-display font-bold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#efece4]">
                            {sec.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className={rIdx % 2 === 0 ? "bg-white" : "bg-[#faf8f3]"}
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-2.5 ${
                                      cIdx === 0 ? "font-bold text-[#11141a]" : "text-slate-700"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                );
              })}

              {article.buyersGuide && (
                <section
                  id="guia-de-compra"
                  className="mt-10 rounded-2xl border border-[#e5e2d8] bg-white p-6"
                >
                  <h2 className="mt-0!">{article.buyersGuide.heading}</h2>
                  {article.buyersGuide.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </section>
              )}
            </div>

            {/* Interactive Calculator Contextual Banner */}
            <div className="mt-10 rounded-2xl bg-[#11141a] p-6 text-white">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f5c16c]">
                ¿Dudas con la potencia o cantidad de bombillas?
              </p>
              <h3 className="mt-1.5 font-display text-xl font-black">
                Calcula lúmenes exactos y consumo mensual en euros o dólares
              </h3>
              <p className="mt-1.5 text-xs text-slate-300 sm:text-sm">
                Introduce largo, ancho, altura de techo y horas de uso diario para evitar habitaciones oscuras o sobrecostes eléctricos.
              </p>
              <Link
                href="/calculadora/"
                className="mt-4 inline-flex rounded-xl bg-[#e09132] px-4 py-2.5 font-display text-xs font-extrabold text-[#11141a] hover:bg-[#f0b458]"
              >
                Abrir Calculadora de Iluminación →
              </Link>
            </div>

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="mt-10">
                <h2 className="font-display text-2xl font-black text-[#11141a]">
                  Preguntas Frecuentes
                </h2>
                <div className="mt-4 space-y-3">
                  {article.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      open={idx === 0}
                      className="rounded-2xl border border-[#e5e2d8] bg-white p-5"
                    >
                      <summary className="cursor-pointer font-display text-base font-extrabold text-[#11141a]">
                        {faq.question}
                      </summary>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Editorial Methodology Box */}
            <aside className="mt-10 rounded-2xl border border-[#e5e2d8] bg-white p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#a36012]">
                Cómo evaluamos en {SITE_DOMAIN}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Contrastamos fichas fotométricas oficiales (flujo útil en lúmenes, eficacia lm/W, índice CRI/Ra, factor de potencia, grado IP y compatibilidad eléctrica 230V/120V) junto con normativas UNE-EN 12464-1 e IES y opiniones verificadas de compradores en Amazon España y Amazon EE. UU.{" "}
                <Link href="/sobre-nosotros/" className="font-bold text-[#11141a] underline">
                  Conoce nuestra metodología editorial
                </Link>
                .
              </p>
            </aside>
          </div>

          {/* Sticky Desktop Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="lg:sticky lg:top-20 space-y-6">
              {tocItems.length > 0 && (
                <div className="hidden rounded-2xl border border-[#e5e2d8] bg-white p-5 lg:block">
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    En este artículo
                  </p>
                  <ol className="mt-3 space-y-2 text-xs font-medium text-slate-700">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-2 py-1 hover:bg-[#f8f6f0] hover:text-[#a36012]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <AmazonProductCard product={fallbackAmazonCard} compact />

              {related.length > 0 && (
                <div className="rounded-2xl border border-[#e5e2d8] bg-white p-5">
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Guías y Rankings Relacionados
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((rel) => (
                      <li
                        key={rel.slug}
                        className="border-b border-[#f0ede5] pb-2.5 last:border-b-0 last:pb-0"
                      >
                        <Link
                          href={`/${rel.slug}/`}
                          className="block font-display text-sm font-bold leading-snug text-[#11141a] hover:text-[#a36012]"
                        >
                          {rel.title}
                        </Link>
                        <span className="mt-0.5 block font-mono text-[10px] text-slate-500">
                          {rel.type === "transactional" ? "Comparativa Amazon" : "Guía Técnica"} ·{" "}
                          {rel.readTime}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
