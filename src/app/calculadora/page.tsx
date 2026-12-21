import type { Metadata } from "next";
import Link from "next/link";
import LightingCalculator from "@/components/LightingCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Calculadora de Bombillas, Lúmenes y Consumo Eléctrico Mensual",
  description:
    "Calcula cuántos lúmenes y bombillas LED necesita tu salón, cocina, dormitorio, oficina o taller según dimensiones, altura de techo y tarifa kWh.",
  alternates: { canonical: `${SITE_URL}/calculadora/` },
  robots: { index: true, follow: true },
};

const LUX_TABLE = [
  ["Dormitorio / Pasillo / Recibidor", "120 – 150 lux", "2700K – 3000K", "CRI ≥ 85"],
  ["Salón / Comedor / Sala de estar", "150 – 200 lux", "2700K – 3000K", "CRI ≥ 90"],
  ["Baño general y zona de espejo", "250 – 350 lux", "3000K – 4000K", "CRI ≥ 90 · IP44"],
  ["Cocina general y encimera", "300 – 500 lux", "4000K", "CRI ≥ 90"],
  ["Estudio, escritorio y oficina", "400 – 500 lux", "4000K", "CRI ≥ 95 · UGR < 19"],
  ["Garaje, taller mecánico o almacén", "350 – 500 lux", "4000K – 5000K", "IP65 · IK08"],
];

export default function CalculadoraPage() {
  return (
    <div>
      <section className="dusk-stage border-b border-white/10 py-10 sm:py-14">
        <div className="dusk-grid" />
        <div className="wrap relative z-10">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-[#f5c16c]">
              Inicio
            </Link>{" "}
            / <span className="text-slate-200">Calculadora de Iluminación</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-black text-white sm:text-4xl">
            Calculadora de Bombillas, Lúmenes y Gasto Eléctrico Mensual
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Calcula de forma precisa el flujo lumínico total, el número de puntos de luz, su separación y el consumo mensual en kWh y euros o dólares.
          </p>
        </div>
      </section>

      <section className="wrap py-10 sm:py-14">
        <LightingCalculator />

        <div className="mt-12 rounded-3xl border border-[#e5e2d8] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-black text-[#11141a]">
            Tabla de referencia de lux, temperatura Kelvin y CRI por estancia
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Recuerda que <strong>1 lux = 1 lumen por metro cuadrado</strong>. Multiplica los metros cuadrados de tu ambiente por el valor de lux recomendado y aplica un factor de +18% a +42% si las paredes son oscuras o el techo supera 2,9 metros.
          </p>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-[#e5e2d8]">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#11141a] text-white">
                  <th className="px-4 py-3 font-display font-bold">Estancia / Uso</th>
                  <th className="px-4 py-3 font-display font-bold">Iluminancia (Lux)</th>
                  <th className="px-4 py-3 font-display font-bold">Kelvin Ideal</th>
                  <th className="px-4 py-3 font-display font-bold">Requisito Técnico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efece4]">
                {LUX_TABLE.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-[#faf8f3]"}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`px-4 py-3 ${i === 0 ? "font-bold text-[#11141a]" : "text-slate-700"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["bombillas-led-casquillos-y-eficiencia"]}
          />
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["plafones-downlights-e-iluminacion-interior"]}
          />
        </div>
      </section>
    </div>
  );
}
