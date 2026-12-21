import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description: `Condiciones de uso, exención de responsabilidad técnica y propiedad intelectual de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#a36012]">
            Inicio
          </Link>{" "}
          / Términos y Condiciones
        </nav>
        <h1 className="mt-3 font-display text-3xl font-black text-[#11141a]">
          Términos y Condiciones de Uso
        </h1>

        <div className="prose-qbu mt-6 rounded-3xl border border-[#e5e2d8] bg-white p-6 sm:p-8">
          <h2>1. Identificación del titular</h2>
          <p>
            El acceso y uso del portal <strong>{SITE_DOMAIN}</strong> implica la aceptación de las presentes condiciones. La titularidad corresponde a{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>, correo electrónico{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2>2. Carácter informativo y seguridad eléctrica</h2>
          <p>
            Los cálculos de lúmenes, consumo eléctrico mensual y guías de instalación publicados en {SITE_DOMAIN} tienen carácter estrictamente orientativo y educativo. Antes de manipular instalaciones eléctricas de 110V–240V, cablear interruptores, reguladores o trabajar en zonas húmedas (baños y exteriores), desconecta siempre el interruptor magnetotérmico general y consulta con un electricista autorizado conforme a la normativa vigente de tu país (REBT en España o códigos eléctricos nacionales en Latinoamérica).
          </p>

          <h2>3. Precios, disponibilidad y terceros</h2>
          <p>
            {SITE_DOMAIN} no vende productos directamente ni gestiona pedidos, envíos o garantías. Los precios, existencias y condiciones finales corresponden en todo momento a Amazon España, Amazon EE. UU. o los vendedores terceros mostrados en el momento de la compra.
          </p>

          <h2>4. Propiedad intelectual</h2>
          <p>
            Todos los textos, cálculos, código fuente, gráficos y contenidos editoriales originales de {SITE_DOMAIN} están protegidos por derechos de autor. Queda prohibida su reproducción masiva o raspado automatizado sin autorización expresa por escrito de {LEGAL_OWNER.name}.
          </p>
        </div>
      </div>
    </div>
  );
}
