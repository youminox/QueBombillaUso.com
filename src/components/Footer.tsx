import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#11141a] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-white">
              <span>💡</span>
              <span>{SITE_DOMAIN}</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Guía independiente especializada en iluminación LED residencial, domótica y comercial para España y Latinoamérica. Calculamos lúmenes, temperatura de color Kelvin y gasto mensual real.
            </p>
            <p className="mt-3 rounded-lg border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-400">
              Participamos en el Programa de Afiliados de Amazon EU y Amazon Associates (EE. UU./Latam). Como afiliados de Amazon, percibimos ingresos por compras adscritas que cumplen los requisitos aplicables, sin coste adicional para ti.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#f5c16c]">
              Iluminación y Smart Home
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-white transition-colors">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#f5c16c]">
              Interior, Sensores y Exterior
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-white transition-colors">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#f5c16c]">
              Herramientas y Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/calculadora/" className="font-semibold text-white hover:text-[#f5c16c]">
                  Calculadora de Bombillas y Lúmenes
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="hover:text-white">
                  Todas las Guías y Rankings
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-white">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-white">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-white">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-white">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#f5c16c] underline decoration-[#f5c16c]/50 underline-offset-2 hover:text-white transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . ({LEGAL_OWNER.address}) ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
          <p className="font-mono text-[10px] text-slate-500">
            Amazon.es (España) · Amazon.com (USA / Latinoamérica)
          </p>
        </div>
      </div>
    </footer>
  );
}
