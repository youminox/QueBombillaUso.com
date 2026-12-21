import type { Metadata } from "next";
import Link from "next/link";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Información de transparencia sobre el Programa de Afiliados de Amazon en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#a36012]">
            Inicio
          </Link>{" "}
          / Aviso de Afiliados de Amazon
        </nav>
        <h1 className="mt-3 font-display text-3xl font-black text-[#11141a]">
          Aviso de Afiliados de Amazon
        </h1>

        <div className="prose-qbu mt-6 rounded-3xl border border-[#e5e2d8] bg-white p-6 sm:p-8">
          <p>
            En cumplimiento de las directrices del Programa de Afiliados de Amazon y de transparencia comercial, informamos que <strong>{SITE_DOMAIN}</strong> (propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>) participa en:
          </p>
          <ul>
            <li>
              <strong>Programa de Afiliados de Amazon EU (Amazon.es):</strong> Identificador de rastreo <code>{AMAZON_TAG_ES}</code>, orientado a visitantes desde España y Europa.
            </li>
            <li>
              <strong>Amazon Services LLC Associates Program (Amazon.com):</strong> Identificador de rastreo <code>{AMAZON_TAG_US}</code>, orientado a visitantes desde Estados Unidos y Latinoamérica.
            </li>
          </ul>
          <p>
            <strong>En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong> Hacer clic en nuestros enlaces y adquirir un producto en Amazon no incrementa el precio final para el comprador ni modifica sus derechos de devolución o garantía oficial.
          </p>
          <p>
            Todos los enlaces comerciales salientes hacia Amazon en {SITE_DOMAIN} están etiquetados técnicamente con <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las políticas para webmasters de Google. Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus sociedades afiliadas.
          </p>
          <p>
            Para cualquier consulta relacionada con nuestra política de afiliación, puedes contactar con{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
