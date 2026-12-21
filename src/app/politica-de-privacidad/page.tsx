import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de privacidad, tratamiento de datos y cookies de ${SITE_DOMAIN}, titularidad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#a36012]">
            Inicio
          </Link>{" "}
          / Política de Privacidad
        </nav>
        <h1 className="mt-3 font-display text-3xl font-black text-[#11141a]">
          Política de Privacidad
        </h1>

        <div className="prose-qbu mt-6 rounded-3xl border border-[#e5e2d8] bg-white p-6 sm:p-8">
          <h2>1. Responsable del tratamiento</h2>
          <p>
            El responsable del sitio web <strong>{SITE_DOMAIN}</strong> es{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2>2. Datos que recopilamos y finalidad</h2>
          <p>
            La navegación por {SITE_DOMAIN} y el uso de nuestra calculadora interactiva de iluminación no requieren registro ni entrega de datos personales identificativos. Únicamente tratamos información técnica mínima cuando:
          </p>
          <ul>
            <li>
              <strong>Chat Asesor Online:</strong> Las consultas enviadas voluntariamente en el chat se almacenan de forma anonimizada bajo un identificador local de sesión para ofrecer respuestas técnicas contextuales y mejorar la calidad editorial del servicio. Recomendamos no introducir datos sensibles o bancarios en el chat.
            </li>
            <li>
              <strong>Contacto por correo electrónico:</strong> Los datos proporcionados al escribir a {LEGAL_OWNER.email} se utilizan exclusivamente para responder a tu solicitud.
            </li>
            <li>
              <strong>Detección regional local:</strong> Utilizamos la zona horaria del navegador exclusivamente en tu dispositivo para mostrar enlaces de Amazon España o Amazon EE. UU./Latam sin almacenar datos de ubicación precisa.
            </li>
          </ul>

          <h2>3. Publicidad de terceros (Google AdSense) y enlaces de afiliado</h2>
          <p>
            Este sitio puede mostrar anuncios gestionados por Google AdSense, que utiliza cookies para publicar anuncios basados en visitas previas del usuario. Puedes gestionar tus preferencias publicitarias en la configuración de anuncios de Google. Asimismo, al hacer clic en enlaces hacia Amazon.es o Amazon.com, dichos terceros aplican sus propias políticas de privacidad y cookies.
          </p>

          <h2>4. Derechos del usuario</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión u oposición respecto a cualquier comunicación enviada escribiendo a{" "}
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
