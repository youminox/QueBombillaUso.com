import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
  description:
    "Conoce a Carlos Eden Lingan Borja (Charlie Lingan), fundador y director editorial de QueBombillaUso.com, nuestra misión en cálculo fotométrico LED, trayectoria empresarial y contacto oficial.",
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
    description:
      "Identidad oficial del titular de QueBombillaUso.com, estándares E-E-A-T de iluminación LED y canal de contacto directo con Charlie Lingan.",
  },
  robots: { index: true, follow: true },
};

const ownerProfileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: CANONICAL_URL,
  name: `Carlos Eden Lingan Borja — Titular y Director Editorial de ${SITE_DOMAIN}`,
  inLanguage: "es",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    description:
      "Emprendedor digital y creador de proyectos especializados en consumo informado, responsable editorial de QueBombillaUso.com y constructor de marcas como You Minox, Venzzio y Proflimsa.",
  },
};

const VENTURES = [
  {
    name: "You Minox",
    focus: "Comercio electrónico especializado y posicionamiento de marca",
    detail:
      "Proyecto enfocado en catálogo técnico, experiencia de compra transparente y atención centrada en necesidades reales del cliente.",
  },
  {
    name: "Venzzio",
    focus: "Desarrollo de marca propia y validación de producto",
    detail:
      "Iniciativa orientada al diseño comercial riguroso, control de especificaciones y propuesta de valor sostenible en mercados competitivos.",
  },
  {
    name: "Proflimsa",
    focus: "Operación empresarial y soluciones profesionales",
    detail:
      "Experiencia aplicada en gestión comercial, estandarización técnica y suministro confiable para entornos exigentes.",
  },
];

export default function OwnerProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerProfileSchema) }}
      />

      {/* Dusk Header Band — Native QueBombillaUso.com Palette (Layout Variant 2) */}
      <section className="dusk-stage border-b border-white/10 py-14 sm:py-20">
        <div className="dusk-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            aria-label="Ruta de navegación"
            className="font-mono text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#f5c16c] transition-colors">
              Inicio
            </Link>
            <span className="mx-2 text-slate-600">/</span>
            <span className="text-[#f5c16c]">Carlos Eden Lingan Borja</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e09132]/40 bg-[#e09132]/15 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f5c16c]">
                <span>Titularidad Verificada</span>
                <span className="text-[#e09132]">·</span>
                <span>E-E-A-T &amp; Transparencia</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
                CARLOS EDEN LINGAN BORJA{" "}
                <span className="block text-xl font-bold text-[#f5c16c] sm:mt-1 sm:text-2xl">
                  Charlie Lingan — Fundador y Director Editorial de {SITE_DOMAIN}
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Página institucional de identificación del propietario legal y responsable editorial de{" "}
                <strong className="text-white">{SITE_DOMAIN}</strong> ({SITE_NAME}), publicada en
                cumplimiento de las políticas de transparencia de Google AdSense, el Acuerdo
                Operativo de Amazon Afiliados y los estándares E-E-A-T de Google.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#f5c16c]">
                  Ficha de Responsabilidad
                </p>
                <dl className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Propietario legal</dt>
                    <dd className="text-right font-semibold text-white">
                      {LEGAL_OWNER.name}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Nombre público</dt>
                    <dd className="text-right font-semibold text-white">Charlie Lingan</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Dominio oficial</dt>
                    <dd className="text-right font-mono text-[#f5c16c]">{SITE_DOMAIN}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-slate-400">Correo oficial</dt>
                    <dd className="text-right">
                      <a
                        href="mailto:info@charlielingan.com"
                        className="font-mono text-[#f5c16c] underline decoration-[#f5c16c]/50 underline-offset-2 hover:text-white"
                      >
                        info@charlielingan.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content — Asymmetric Editorial Grid (Variant 2: Sidebar Left / Content Right on Desktop) */}
      <section className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Sticky Rail: Credentials + Direct Contact + Founder Reference */}
          <aside className="space-y-6 lg:col-span-5 lg:order-2">
            {/* Business Trajectory Credential Card */}
            <div className="bulb-card p-6 sm:p-7">
              <span className="inline-block rounded-full bg-[#fae8c8] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a36012]">
                Credenciales Empresariales
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#11141a]">
                Trayectoria emprendedora detrás de {SITE_DOMAIN}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
                Además de liderar este portal de cálculo fotométrico y comparativas LED, Charlie
                Lingan es emprendedor digital y constructor de marcas consolidadas. Su experiencia
                práctica analizando especificaciones técnicas, proveedores y decisiones de compra
                se sustenta en el desarrollo de marcas y operaciones como{" "}
                <strong className="text-[#11141a]">You Minox</strong>,{" "}
                <strong className="text-[#11141a]">Venzzio</strong> y{" "}
                <strong className="text-[#11141a]">Proflimsa</strong>.
              </p>

              <div className="mt-5 space-y-3">
                {VENTURES.map((venture) => (
                  <div
                    key={venture.name}
                    className="rounded-xl border border-[#e5e2d8] bg-[#f8f6f0] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-extrabold text-[#11141a]">
                        {venture.name}
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[#a36012]">
                        Marca de referencia
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#11141a]/80">
                      {venture.focus}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                      {venture.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Contact Card */}
            <div className="rounded-[20px] border border-[#11141a]/10 bg-[#11141a] p-6 text-slate-200 sm:p-7">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f5c16c]">
                Canal Directo con Dirección
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                Contacto oficial del editor de {SITE_DOMAIN}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Si encuentras un dato fotométrico desactualizado, deseas sugerir una bombilla LED o
                luminaria inteligente para analizar, o tienes una consulta legal, editorial o
                comercial vinculada a {SITE_DOMAIN}, puedes escribir directamente a nuestro correo
                oficial:
              </p>
              <div className="mt-5 rounded-xl border border-[#e09132]/35 bg-white/5 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Correo verificado del titular
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 inline-block font-mono text-base font-bold text-[#f5c16c] underline decoration-[#f5c16c]/60 underline-offset-4 hover:text-white transition-colors"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>
          </aside>

          {/* Right Main Column: Owner Identity, Niche Mission, Editorial Standards & Single Dofollow Reference */}
          <div className="space-y-6 lg:col-span-7 lg:order-1">
            {/* Section 1: Owner Identity & Compliance */}
            <article className="bulb-card p-6 sm:p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#a36012]">
                01 · Identidad y Propiedad Legal
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#11141a] sm:text-3xl">
                ¿Quién es el propietario y director editorial de {SITE_DOMAIN}?
              </h2>
              <div className="prose-qbu mt-4">
                <p>
                  El sitio web <strong>{SITE_DOMAIN}</strong> es propiedad íntegra de{" "}
                  <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>, quien
                  actúa como fundador, propietario legal y director editorial responsable de cada
                  calculadora, ficha comparativa y guía técnica publicada en el dominio.
                </p>
                <p>
                  Esta declaración pública responde a nuestro compromiso de máxima transparencia con
                  los lectores y se alinea con las directrices de calidad <strong>E-E-A-T</strong>{" "}
                  (Experiencia, Conocimiento, Autoridad y Confianza) de Google, las políticas de
                  editores de <strong>Google AdSense</strong> y el{" "}
                  <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon Associates Operating
                  Agreement). Toda recomendación de iluminación que aparece en estas páginas mantiene
                  independencia editorial respecto a fabricantes y distribuidores.
                </p>
              </div>
            </article>

            {/* Section 2: Real Purpose Adapted to QueBombillaUso.com */}
            <article className="bulb-card p-6 sm:p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#a36012]">
                02 · Propósito Técnico en Iluminación LED
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#11141a] sm:text-3xl">
                Por qué creamos {SITE_NAME} para calcular lúmenes y elegir bombillas LED
              </h2>
              <div className="prose-qbu mt-4">
                <p>
                  <strong>{SITE_DOMAIN}</strong> nació al comprobar lo frecuente que resulta comprar
                  iluminación doméstica o de oficina a ciegas: muchos compradores eligen todavía por
                  vatios antiguos sin medir los lúmenes necesarios por metro cuadrado, mezclan
                  temperaturas de color Kelvin inadecuadas entre dormitorio y cocina o adquieren
                  bombillas inteligentes incompatibles con su casquillo E27, E14, GU10 o red domótica.
                </p>
                <p>
                  Nuestro objetivo es traducir la fotometría práctica en herramientas claras y datos
                  verificables. Con nuestra{" "}
                  <Link
                    href="/calculadora/"
                    className="font-semibold text-[#a36012] underline decoration-[#e09132]/60 underline-offset-2 hover:text-[#11141a]"
                  >
                    calculadora de bombillas, lúmenes y gasto eléctrico mensual
                  </Link>{" "}
                  y nuestras{" "}
                  <Link
                    href="/guias/"
                    className="font-semibold text-[#a36012] underline decoration-[#e09132]/60 underline-offset-2 hover:text-[#11141a]"
                  >
                    guías comparativas de iluminación LED e inteligente
                  </Link>
                  , ayudamos a cada lector en España y Latinoamérica a acertar a la primera en flujo
                  luminoso, índice CRI, ausencia de parpadeo y consumo real en kWh, ahorrando tiempo
                  y dinero antes de comprar en Amazon.
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#e5e2d8] bg-[#f8f6f0] p-4">
                  <p className="font-mono text-xs font-bold text-[#a36012]">Lúmenes &amp; Lux</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                    Dimensionamiento por estancia, altura de techo y actividad visual real.
                  </p>
                </div>
                <div className="rounded-xl border border-[#e5e2d8] bg-[#f8f6f0] p-4">
                  <p className="font-mono text-xs font-bold text-[#a36012]">Gasto Eléctrico</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                    Estimación transparente de consumo mensual y retorno frente a halógenas.
                  </p>
                </div>
                <div className="rounded-xl border border-[#e5e2d8] bg-[#f8f6f0] p-4">
                  <p className="font-mono text-xs font-bold text-[#a36012]">Smart &amp; CRI 90+</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                    Compatibilidad Matter, Zigbee, Wi-Fi y fidelidad cromática contrastada.
                  </p>
                </div>
              </div>
            </article>

            {/* Section 3: Personal Website Reference (Single Dofollow External Link) */}
            <article className="bulb-card p-6 sm:p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#a36012]">
                03 · Perfil Oficial del Fundador
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#11141a] sm:text-3xl">
                El ecosistema editorial de Charlie Lingan más allá de {SITE_DOMAIN}
              </h2>
              <div className="prose-qbu mt-4">
                <p>
                  Si deseas conocer en detalle la trayectoria profesional completa de Carlos Eden
                  Lingan Borja, su enfoque en comercio electrónico, analítica de producto y el resto
                  de publicaciones especializadas que dirige más allá de la iluminación LED de{" "}
                  {SITE_DOMAIN}, puedes visitar la{" "}
                  <a
                    href="https://charlielingan.com"
                    className="font-bold text-[#a36012] underline decoration-[#e09132] underline-offset-4 hover:text-[#11141a]"
                  >
                    web oficial de Charlie Lingan
                  </a>
                  , donde centraliza su portafolio editorial, proyectos activos y recursos
                  empresariales.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#e5e2d8] pt-5 text-xs">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full border border-[#e5e2d8] bg-[#f8f6f0] px-4 py-2 font-semibold text-[#11141a] hover:border-[#e09132] hover:text-[#a36012] transition-colors"
                >
                  Metodología Editorial →
                </Link>
                <Link
                  href="/aviso-afiliados-amazon/"
                  className="rounded-full border border-[#e5e2d8] bg-[#f8f6f0] px-4 py-2 font-semibold text-[#11141a] hover:border-[#e09132] hover:text-[#a36012] transition-colors"
                >
                  Aviso de Afiliados →
                </Link>
                <Link
                  href="/aviso-legal/"
                  className="rounded-full border border-[#e5e2d8] bg-[#f8f6f0] px-4 py-2 font-semibold text-[#11141a] hover:border-[#e09132] hover:text-[#a36012] transition-colors"
                >
                  Aviso Legal →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
