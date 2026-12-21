import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description:
    "Conoce el propósito de QueBombillaUso.com y nuestra metodología técnica para evaluar bombillas LED, domótica, tiras RGBIC, sensores y luminarias de Amazon.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#a36012]">
            Inicio
          </Link>{" "}
          / Sobre Nosotros
        </nav>
        <h1 className="mt-3 font-display text-3xl font-black text-[#11141a] sm:text-4xl">
          Sobre {SITE_DOMAIN} y Cómo Evaluamos la Iluminación
        </h1>

        <div className="prose-qbu mt-6 rounded-3xl border border-[#e5e2d8] bg-white p-6 sm:p-8">
          <p>
            <strong>{SITE_DOMAIN} ({SITE_NAME})</strong> es una publicación técnica e independiente dedicada a la iluminación residencial, inteligente y comercial para lectores de España y Latinoamérica. Nacimos para resolver un problema cotidiano: comprar bombillas, focos, tiras LED o proyectores solares basándose únicamente en los vatios o en fotos publicitarias suele acabar en habitaciones mal iluminadas, parpadeos molestos o incompatibilidades de voltaje y domótica.
          </p>

          <h2>Nuestra metodología de análisis y evaluación</h2>
          <p>
            Cada comparativa, reseña de modelo individual y guía técnica publicada en {SITE_DOMAIN} sigue criterios medibles y verificables antes de recomendar cualquier producto disponible en Amazon España o Amazon EE. UU.:
          </p>
          <ul>
            <li>
              <strong>Fotométrica real (Lúmenes, Lux y Eficacia lm/W):</strong> Comprobamos el flujo luminoso útil declarado en ficha oficial y su eficacia en lúmenes por vatio para diferenciar luminarias Clase A Ultra Efficient de modelos obsoletos.
            </li>
            <li>
              <strong>Calidad de luz y salud visual (CRI / Ra, Kelvin y Flicker):</strong> Priorizamos índices de reproducción cromática CRI ≥ 90 en estancias de vida y trabajo, coherencia en grados Kelvin y drivers libres de parpadeo invisible según la guía IEEE 1789.
            </li>
            <li>
              <strong>Compatibilidad eléctrica España y Latinoamérica:</strong> Distinguimos explícitamente tensión 220–240V (casquillos E27/E14/GU10) frente a 110–127V (E26/E12), necesidades de cable neutro en interruptores inteligentes y requisitos de transformadores LED de 12V/24V.
            </li>
            <li>
              <strong>Ecosistema y longevidad:</strong> Contrastamos protocolos (Zigbee, Matter, Thread, Wi-Fi), protección ambiental real (IP44/IP65/IP67/IP68), disipación térmica y patrones de fallos reportados en reseñas verificadas de compradores.
            </li>
          </ul>

          <h2>Titularidad e independencia editorial</h2>
          <p>
            Este sitio web es propiedad y está operado por <strong>{LEGAL_OWNER.name}</strong>, con domicilio en{" "}
            <strong>{LEGAL_OWNER.address}</strong>. Nos financiamos mediante publicidad contextual (Google AdSense) y enlaces de afiliación a Amazon España (<code>charlielingan-21</code>) y Amazon EE. UU./Latinoamérica (<code>charlielingan-20</code>). Ninguna marca paga por alterar nuestros rankings ni por ocultar defectos técnicos en nuestros análisis.
          </p>
          <p>
            Si detectas un dato técnico desactualizado o deseas proponer un modelo para análisis, escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#a36012] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>

        <div className="mt-8">
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["bombillas-led-casquillos-y-eficiencia"]}
            compact
          />
        </div>
      </div>
    </div>
  );
}
