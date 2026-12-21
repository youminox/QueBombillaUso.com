import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular y canales de contacto oficial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#a36012]">
            Inicio
          </Link>{" "}
          / Aviso Legal y Contacto
        </nav>
        <h1 className="mt-3 font-display text-3xl font-black text-[#11141a]">
          Aviso Legal y Contacto
        </h1>

        <div className="prose-qbu mt-6 rounded-3xl border border-[#e5e2d8] bg-white p-6 sm:p-8">
          <h2>Datos identificativos del titular</h2>
          <ul>
            <li>
              <strong>Dominio web:</strong> {SITE_DOMAIN} ({SITE_URL})
            </li>
            <li>
              <strong>Titular:</strong> {LEGAL_OWNER.name}
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#a36012] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>

          <h2>Actividad y contacto editorial</h2>
          <p>
            {SITE_DOMAIN} es un portal independiente de divulgación técnica, cálculo fotométrico y comparativas comerciales sobre iluminación residencial, domótica y comercial. Para correcciones técnicas, consultas legales, solicitudes de privacidad o colaboración editorial, escribe directamente a{" "}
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
