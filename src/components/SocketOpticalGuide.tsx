"use client";

import Link from "next/link";
import { useState } from "react";

interface SocketItem {
  code: string;
  name: string;
  voltage: string;
  measure: string;
  typicalUse: string;
  commonMistake: string;
  clusterSlug: string;
}

const SOCKETS: SocketItem[] = [
  {
    code: "E27 / E26",
    name: "Rosca Edison Grande (Estándar)",
    voltage: "220–240V (E27) · 110–127V (E26)",
    measure: "27 mm / 26 mm de diámetro",
    typicalUse: "Lámparas colgantes, de pie, plafones clásicos y bombillas inteligentes.",
    commonMistake: "Comprar modelos 230V de Europa para redes 120V de México/Colombia (o viceversa) sin verificar rango multivoltaje.",
    clusterSlug: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    code: "E14",
    name: "Rosca Fina / Mignon (Vela y Esférica)",
    voltage: "220–240V directo",
    measure: "14 mm de diámetro",
    typicalUse: "Apliques de pared, lámparas de araña, mesitas de noche y campanas.",
    commonMistake: "Elegir bombillas demasiado largas que sobresalen de la tulipa o no comprobar si admiten dimmer.",
    clusterSlug: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    code: "GU10",
    name: "Foco Empotrable Bipín con Giro",
    voltage: "220–240V directo (sin transformador)",
    measure: "10 mm entre pines con cabeza ancha",
    typicalUse: "Ojos de buey empotrados en techos de pladur/escayola en cocinas, baños y pasillos.",
    commonMistake: "Elegir ángulo cerrado de 36° para luz general (crea conos marcados en vez de baño uniforme de 60°–120°).",
    clusterSlug: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    code: "G9",
    name: "Cápsula Bipín Lazo Compacta",
    voltage: "220–240V directo",
    measure: "9 mm entre lazos metálicos",
    typicalUse: "Apliques de diseño, espejos de baño y lámparas con tulipas de cristal estrechas.",
    commonMistake: "Comprar G9 LED económicas con silicona gruesa que no caben en la tulipa o parpadean a 100 Hz.",
    clusterSlug: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    code: "R7s",
    name: "Lineal Doble Contacto (78 / 118 mm)",
    voltage: "220–240V directo",
    measure: "Longitud exacta: 78 mm o 118 mm",
    typicalUse: "Lámparas de pie indirectas hacia el techo y proyectores antiguos.",
    commonMistake: "No medir el diámetro disponible en el reflector (las LED R7s son más gruesas que el tubo halógeno fino).",
    clusterSlug: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    code: "MR16 / G4",
    name: "Baja Tensión 12V (Pines Finos)",
    voltage: "12V AC/DC (requiere driver LED)",
    measure: "5.3 mm (MR16) · 4 mm (G4)",
    typicalUse: "Techos antiguos con transformador, vitrinas, muebles, barcos y autocaravanas.",
    commonMistake: "Conectar bombillas LED 12V a transformadores halógenos antiguos con carga mínima de 20W: parpadean o se queman.",
    clusterSlug: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    code: "COB / RGBIC",
    name: "Tiras LED 24V y Ambilight TV",
    voltage: "12V o 24V DC (fuente externa)",
    measure: "Ancho 8–12 mm · corte cada 2.5–10 cm",
    typicalUse: "Foseados de falso techo, bajo muebles de cocina, estanterías y retroiluminación TV.",
    commonMistake: "Instalar tiradas > 5 metros a 12V sin inyección de corriente ni perfil de aluminio disipador.",
    clusterSlug: "tiras-led-rgbic-y-ambilight-tv",
  },
  {
    code: "T8 / IP65",
    name: "Tubos LED y Pantallas Estancas",
    voltage: "220–240V (1 o 2 extremos)",
    measure: "60 cm · 120 cm · 150 cm (G13)",
    typicalUse: "Garajes, cocinas amplias, talleres, oficinas y locales comerciales.",
    commonMistake: "Colocar un tubo LED sin cambiar el cebador por puente LED o sin anular el balasto electrónico antiguo.",
    clusterSlug: "iluminacion-comercial-estudio-y-cultivo",
  },
];

export default function SocketOpticalGuide() {
  const [selected, setSelected] = useState(0);
  const current = SOCKETS[selected];

  return (
    <div className="rounded-3xl border border-[#e5e2d8] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-950">
            Guía Visual de Casquillos y Ópticas
          </span>
          <h2 className="mt-2 font-display text-2xl font-black text-[#11141a] sm:text-3xl">
            Identifica tu casquillo antes de comprar en Amazon
          </h2>
        </div>
        <Link
          href={`/categoria/${current.clusterSlug}/`}
          className="font-mono text-xs font-bold text-[#a36012] hover:underline"
        >
          Ver guías de esta categoría →
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {SOCKETS.map((s, idx) => (
          <button
            key={s.code}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-xl px-3.5 py-2 font-mono text-xs font-extrabold transition-all ${
              idx === selected
                ? "bg-[#11141a] text-[#f5c16c] shadow-sm"
                : "border border-[#e5e2d8] bg-[#f8f6f0] text-slate-700 hover:border-[#e09132]"
            }`}
          >
            {s.code}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 rounded-2xl border border-[#e5e2d8] bg-[#f8f6f0] p-5 md:grid-cols-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Formato y Voltaje
          </p>
          <h3 className="mt-1 font-display text-lg font-extrabold text-[#11141a]">
            {current.name}
          </h3>
          <p className="mt-2 text-xs text-slate-700">
            <strong>Tensión:</strong> {current.voltage}
          </p>
          <p className="mt-1 text-xs text-slate-700">
            <strong>Medida física:</strong> {current.measure}
          </p>
        </div>

        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Dónde se instala habitualmente
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{current.typicalUse}</p>
        </div>

        <div className="rounded-xl border border-amber-300/70 bg-amber-50 p-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-900">
            ⚠️ Error más caro a evitar
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-amber-950">
            {current.commonMistake}
          </p>
        </div>
      </div>
    </div>
  );
}
