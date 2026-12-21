import type { Metadata } from "next";
import Link from "next/link";
import KelvinRoomHero from "@/components/KelvinRoomHero";
import LightingCalculator from "@/components/LightingCalculator";
import SocketOpticalGuide from "@/components/SocketOpticalGuide";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Calculadora de Bombillas, Lúmenes y Guías de Iluminación LED`,
  description:
    "Calcula cuántas bombillas y lúmenes necesita cada habitación y su consumo eléctrico mensual. Comparativas de Philips Hue, TP-Link Tapo, Govee, Xiaomi y OSRAM en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "Salón y dormitorios: 150–200 lux · Blanco cálido 2700K–3000K",
  "Cocina encimera y estudio: 350–500 lux · Blanco neutro 4000K",
  "Clase A Ultra Efficient: >210 lm/W · Hasta 50.000 horas útiles",
  "CRI ≥ 90 imprescindible en espejos de baño, vestidores y tiendas",
  "Tiras LED largas (>5 m): elige siempre 24V + perfil de aluminio",
  "Baño Zona 1–2: mínimo IP44–IP65 · Exterior lluvia directa: IP65/IP67",
  "Sin parpadeo invisible (Flicker-free IEEE 1789) para evitar fatiga ocular",
];

const TICKER_ROW_2 = [
  "Philips Hue White & Color · Philips Ultra Efficient Clase A · WarmGlow",
  "TP-Link Tapo L530E · Tapo L535E Matter · Tapo L630 GU10 · Tapo L930-5",
  "Govee Envisual T2 · Govee M1 Matter · Govee COB Pro · Floor Lamp 2",
  "Xiaomi Monitor Light Bar · Desk Lamp 1S · Yeelight Arwen 450S",
  "OSRAM / Ledvance Vintage 1906 · SubstiTUBE T8 · Damp Proof IP65",
  "Aqara Presence Sensor FP2 mmWave · Steinel IS 140-2 · Sonoff ZBMINIL2",
  "Amazon.es (España) y Amazon.com (USA / Latinoamérica)",
];

const COMMON_MISTAKES = [
  {
    mistake: "Comprar bombillas guiándote solo por los vatios (W) en vez de lúmenes (lm)",
    impact: "Habitaciones oscuras o sobreiluminadas",
    fix: "Una LED Clase A de 4 W da 840 lm mientras una LED económica de 9 W puede rendir solo 750 lm. Compara siempre lúmenes reales y eficacia lm/W.",
  },
  {
    mistake: "Mezclar luz fría (6000K) en dormitorios y salones de descanso",
    impact: "Ambiente clínico e inhibición de melatonina",
    fix: "Reserva 2700K–3000K para salones y dormitorios; deja 4000K para cocina, baño y teletrabajo, y 5000K–6500K solo para garajes o talleres.",
  },
  {
    mistake: "Instalar bombillas inteligentes sin resolver el interruptor físico de pared",
    impact: "Al apagar el interruptor quedan desconectadas",
    fix: "Combina bombillas smart con botones inalámbricos (Hue Dimmer / Tapo) o instala un relé oculto Zigbee sin neutro como Sonoff ZBMINIL2.",
  },
  {
    mistake: "Pegar tiras LED potentes directo sobre madera o yeso sin perfil de aluminio",
    impact: "Se despegan en semanas y pierden brillo por calor",
    fix: "Un perfil de aluminio con difusor opal disipa el calor de los chips LED, multiplica su vida útil y elimina el molesto efecto de puntos.",
  },
  {
    mistake: "Poner un sensor PIR clásico en un despacho o baño donde te quedas quieto",
    impact: "La luz se apaga mientras trabajas o lees",
    fix: "Usa un sensor de presencia humana radar mmWave (como Aqara FP2 o Sonoff SNZB-06P) que detecta incluso la respiración inmóvil.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Cuántos lúmenes por metro cuadrado necesita cada habitación de casa?",
    a: "Como referencia práctica basada en normativas UNE-EN e IES: dormitorios y pasillos requieren 120–150 lm/m² (lux), salones y comedores 150–200 lm/m², baños y cocinas 300–350 lm/m², y escritorios o zonas de estudio/oficina entre 400 y 500 lm/m². Si tus paredes son oscuras o el techo supera 2,9 metros, añade entre un 20% y un 40% adicional usando nuestra calculadora arriba.",
  },
  {
    q: "¿Qué diferencia real hay entre luz cálida (2700K), neutra (4000K) y fría (6000K)?",
    a: "Los grados Kelvin no miden potencia ni calor físico, sino el tono cromático de la luz. La luz cálida (2700K–3000K) tiene tono ámbar acogedor ideal para descansar; la luz neutra (4000K) reproduce los colores con naturalidad sin cansar la vista en cocinas, baños y oficinas; y la luz fría (5000K–6500K) aporta contraste máximo para talleres, garajes y almacenes.",
  },
  {
    q: "¿Conviene más comprar bombillas inteligentes Wi-Fi (TP-Link Tapo, WiZ, Govee) o Zigbee (Philips Hue)?",
    a: "Si vas a instalar entre 1 y 10 bombillas buscando el mejor precio sin comprar puente adicional, las bombillas Wi-Fi/Matter como TP-Link Tapo L535E, WiZ o Govee son la opción más directa. Si planeas domotizar toda la vivienda (15+ puntos de luz, sensores y mandos físicos con latencia instantánea y sin saturar el router), Philips Hue sobre Zigbee sigue siendo el estándar más estable.",
  },
  {
    q: "¿Por qué los enlaces a Amazon se abren en Amazon.es o Amazon.com?",
    a: "Detectamos automáticamente tu zona para dirigirte a la tienda con mejores envíos y voltaje compatible: España y Europa abren Amazon.es (220–240V E27) y Latinoamérica/EE. UU. abren Amazon.com (110–127V E26 o multivoltaje). Además, cada botón incluye un selector rápido ES / US-Latam.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(8);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Calculadora interactiva de bombillas, lúmenes y consumo eléctrico mensual, junto con guías técnicas y comparativas de iluminación LED, domótica, tiras RGBIC, sensores y luces solares en Amazon.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. INTERACTIVE KELVIN ARCHITECTURAL HERO (prunex1.com DayNightSlider engine adapted) */}
      <KelvinRoomHero publishedCount={published.length} />

      {/* 2. DUAL-DIRECTION 60FPS MARQUEE (prunex1.com engine) */}
      <div className="border-y border-[#e5e2d8] bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-[#11141a]"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#e09132]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a36012]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE BULB, LUMEN & MONTHLY ELECTRICITY CALCULATOR */}
      <section className="wrap py-12 sm:py-16" data-reveal>
        <LightingCalculator />
      </section>

      {/* 4. MANDATORY FEATURED PHOTO COMPARISONS GALLERY (STRICTLY ONLY THE 20 requiresImage: true .webp < 100 KB) */}
      {photoComparisons.length > 0 && (
        <section className="border-y border-[#e5e2d8] bg-white py-14 sm:py-20" data-reveal>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#11141a] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f5c16c]">
                  Rankings y Análisis Destacados
                </span>
                <h2 className="mt-2 font-display text-3xl font-black text-[#11141a] sm:text-4xl">
                  Comparativas estrella de iluminación en Amazon
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                  Selección visual de nuestras guías comerciales principales: bombillas LED Clase A, ecosistemas inteligentes, tiras COB y Ambilight TV, barras de monitor, plafones, sensores mmWave y luces solares IP65.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-xl border border-slate-300 bg-[#f8f6f0] px-4 py-2.5 font-display text-xs font-bold text-[#11141a] hover:border-[#e09132]"
              >
                Ver catálogo completo →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <article key={art.slug} className="bulb-card flex flex-col overflow-hidden">
                  <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#11141a]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a36012]">
                      {art.transactionalSubtype
                        ? SUBTYPE_LABELS[art.transactionalSubtype]
                        : "Comparativa"}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#11141a]">
                      <Link href={`/${art.slug}/`} className="hover:text-[#a36012]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {art.metaDescription}
                    </p>
                    <Link
                      href={`/${art.slug}/`}
                      className="mt-3 inline-flex items-center font-mono text-[11px] font-bold text-[#11141a] hover:text-[#a36012]"
                    >
                      Ver análisis →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 THEMATIC SILO HUBS */}
      <section className="wrap py-14 sm:py-20" data-reveal>
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-950">
            8 Categorías Especializadas
          </span>
          <h2 className="mt-2 font-display text-3xl font-black text-[#11141a] sm:text-4xl">
            Explora por tipo de bombilla, estancia o tecnología
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Cada categoría agrupa rankings actualizados, reseñas de modelos reales en Amazon y guías técnicas de instalación y cálculo.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/categoria/${c.id}/`}
              className="bulb-card flex flex-col p-5"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f8f6f0] text-2xl">
                  {c.icon}
                </span>
                <span className="rounded-full bg-[#11141a] px-2.5 py-1 font-mono text-[10px] font-bold text-[#f5c16c]">
                  {clusterCounts.get(c.id) || 0} guías
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold text-[#11141a]">
                {c.shortName}
              </h3>
              <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#a36012]">
                {c.badge}
              </p>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                {c.description}
              </p>
              <span className="mt-4 font-mono text-xs font-bold text-[#11141a]">
                Explorar categoría →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. INTERACTIVE SOCKET & OPTICAL GUIDE */}
      <section className="wrap pb-14 sm:pb-20" data-reveal>
        <SocketOpticalGuide />
      </section>

      {/* 7. 5 COSTLY LIGHTING MISTAKES TO AVOID */}
      <section className="border-y border-[#e5e2d8] bg-[#11141a] py-14 text-white sm:py-20" data-reveal>
        <div className="wrap">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#e09132]/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f5c16c]">
              Diagnóstico de Instalador
            </span>
            <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">
              5 errores de iluminación que arruinan un espacio (y cómo corregirlos)
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {COMMON_MISTAKES.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <span className="font-mono text-[11px] font-bold text-rose-300">
                  Error #{idx + 1} · {item.impact}
                </span>
                <h3 className="mt-2 font-display text-base font-extrabold text-white">
                  {item.mistake}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FOUNDATIONAL INFORMATIONAL GUIDES + AMAZON TOP PICKS */}
      <section className="wrap py-14 sm:py-20" data-reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-950">
              Guías Técnicas y Solución de Problemas
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-[#11141a] sm:text-4xl">
              Aprende a calcular, instalar y ahorrar en iluminación
            </h2>
          </div>
          <Link
            href="/guias/"
            className="font-mono text-xs font-bold text-[#a36012] hover:underline"
          >
            Ver todas las guías →
          </Link>
        </div>

        {featuredInfo.length > 0 && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredInfo.map((art) => (
              <article key={art.slug} className="bulb-card flex flex-col p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a36012]">
                  Guía Técnica · {art.readTime}
                </span>
                <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-[#11141a]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#a36012]">
                    {art.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>
                <Link
                  href={`/${art.slug}/`}
                  className="mt-4 font-mono text-xs font-bold text-[#11141a] hover:text-[#a36012]"
                >
                  Leer guía →
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["bombillas-e-iluminacion-inteligente"]}
          />
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["bombillas-led-casquillos-y-eficiencia"]}
          />
        </div>
      </section>

      {/* 9. HOME FAQS */}
      <section className="border-t border-[#e5e2d8] bg-white py-14 sm:py-20" data-reveal>
        <div className="wrap max-w-4xl">
          <h2 className="font-display text-3xl font-black text-[#11141a]">
            Preguntas frecuentes sobre bombillas, lúmenes y consumo
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((f, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="rounded-2xl border border-[#e5e2d8] bg-[#f8f6f0] p-5"
              >
                <summary className="cursor-pointer font-display text-base font-extrabold text-[#11141a]">
                  {f.q}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
