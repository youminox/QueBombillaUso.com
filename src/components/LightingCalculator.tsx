"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getFeaturedProductForCluster } from "@/lib/amazon";
import { openChat, PREFILL_CALC_EVENT } from "@/lib/chat-constants";

interface RoomPreset {
  id: string;
  label: string;
  baseLux: number;
  kelvin: string;
  cri: string;
  defaultLength: number;
  defaultWidth: number;
  recommendedCluster: string;
}

const ROOM_PRESETS: RoomPreset[] = [
  {
    id: "salon",
    label: "Salón / Sala de estar",
    baseLux: 180,
    kelvin: "2700K – 3000K (Cálida)",
    cri: "CRI ≥ 90",
    defaultLength: 5,
    defaultWidth: 4,
    recommendedCluster: "bombillas-e-iluminacion-inteligente",
  },
  {
    id: "cocina",
    label: "Cocina (general + encimera)",
    baseLux: 350,
    kelvin: "4000K (Blanco Neutro)",
    cri: "CRI ≥ 90",
    defaultLength: 4,
    defaultWidth: 3,
    recommendedCluster: "plafones-downlights-e-iluminacion-interior",
  },
  {
    id: "dormitorio",
    label: "Dormitorio / Recámara",
    baseLux: 150,
    kelvin: "2700K (Cálida relajante)",
    cri: "CRI ≥ 85",
    defaultLength: 4,
    defaultWidth: 3.5,
    recommendedCluster: "lamparas-escritorio-lectura-y-dormitorio",
  },
  {
    id: "bano",
    label: "Baño y zona de espejo (IP44)",
    baseLux: 300,
    kelvin: "3000K – 4000K (Neutra)",
    cri: "CRI ≥ 90 (IP44+)",
    defaultLength: 2.8,
    defaultWidth: 2.2,
    recommendedCluster: "plafones-downlights-e-iluminacion-interior",
  },
  {
    id: "estudio",
    label: "Estudio / Teletrabajo",
    baseLux: 450,
    kelvin: "4000K (Neutra sin fatiga)",
    cri: "CRI ≥ 95 · UGR < 19",
    defaultLength: 3.5,
    defaultWidth: 3,
    recommendedCluster: "lamparas-escritorio-lectura-y-dormitorio",
  },
  {
    id: "comedor",
    label: "Comedor / Mesa principal",
    baseLux: 200,
    kelvin: "2700K (Cálida regulable)",
    cri: "CRI ≥ 90",
    defaultLength: 4,
    defaultWidth: 3.2,
    recommendedCluster: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    id: "pasillo",
    label: "Pasillo / Recibidor / Escalera",
    baseLux: 130,
    kelvin: "3000K (Cálida neutra)",
    cri: "CRI ≥ 80 (ideal con sensor)",
    defaultLength: 6,
    defaultWidth: 1.4,
    recommendedCluster: "sensores-movimiento-y-automatizacion",
  },
  {
    id: "terraza",
    label: "Terraza / Porche / Jardín IP65",
    baseLux: 100,
    kelvin: "2200K – 2700K (Menos insectos)",
    cri: "CRI ≥ 80 · IP65+",
    defaultLength: 5,
    defaultWidth: 3,
    recommendedCluster: "luces-solares-y-exterior-jardin",
  },
  {
    id: "oficina",
    label: "Oficina Comercial / Clínica",
    baseLux: 500,
    kelvin: "4000K (Neutra profesional)",
    cri: "CRI ≥ 90 · UGR < 19",
    defaultLength: 7,
    defaultWidth: 5,
    recommendedCluster: "iluminacion-comercial-estudio-y-cultivo",
  },
  {
    id: "garaje",
    label: "Garaje / Taller / Local Comercial",
    baseLux: 400,
    kelvin: "4000K – 5000K (Alta visibilidad)",
    cri: "CRI ≥ 80 · IP65 IK08",
    defaultLength: 6,
    defaultWidth: 4,
    recommendedCluster: "iluminacion-comercial-estudio-y-cultivo",
  },
];

interface FixturePreset {
  id: string;
  label: string;
  lumensPerUnit: number;
  wattsPerUnit: number;
  halogenEquivWatts: number;
  clusterOverride?: string;
}

const FIXTURE_PRESETS: FixturePreset[] = [
  {
    id: "e27-standard",
    label: "Bombilla LED E27 Estándar (806 lm · 8.5W)",
    lumensPerUnit: 806,
    wattsPerUnit: 8.5,
    halogenEquivWatts: 60,
    clusterOverride: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    id: "e27-smart",
    label: "Bombilla Inteligente E27 Matter / Hue (1055 lm · 9W)",
    lumensPerUnit: 1055,
    wattsPerUnit: 9,
    halogenEquivWatts: 75,
    clusterOverride: "bombillas-e-iluminacion-inteligente",
  },
  {
    id: "e27-clase-a",
    label: "Bombilla Ultra Efficient Clase A E27 (840 lm · 4W)",
    lumensPerUnit: 840,
    wattsPerUnit: 4,
    halogenEquivWatts: 60,
    clusterOverride: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    id: "e14-vela",
    label: "Bombilla Vela / Esférica E14 (470 lm · 4.5W)",
    lumensPerUnit: 470,
    wattsPerUnit: 4.5,
    halogenEquivWatts: 40,
    clusterOverride: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    id: "gu10-foco",
    label: "Foco Empotrable LED GU10 (400 lm · 5W)",
    lumensPerUnit: 400,
    wattsPerUnit: 5,
    halogenEquivWatts: 50,
    clusterOverride: "bombillas-led-casquillos-y-eficiencia",
  },
  {
    id: "downlight-15w",
    label: "Downlight LED Empotrable Techo (1350 lm · 15W)",
    lumensPerUnit: 1350,
    wattsPerUnit: 15,
    halogenEquivWatts: 100,
    clusterOverride: "plafones-downlights-e-iluminacion-interior",
  },
  {
    id: "plafon-24w",
    label: "Plafón LED de Superficie Techo (2400 lm · 24W)",
    lumensPerUnit: 2400,
    wattsPerUnit: 24,
    halogenEquivWatts: 180,
    clusterOverride: "plafones-downlights-e-iluminacion-interior",
  },
  {
    id: "tubo-t8",
    label: "Tubo / Pantalla Estanca LED 120 cm (2000 lm · 18W)",
    lumensPerUnit: 2000,
    wattsPerUnit: 18,
    halogenEquivWatts: 58,
    clusterOverride: "iluminacion-comercial-estudio-y-cultivo",
  },
];

export default function LightingCalculator() {
  const [roomId, setRoomId] = useState<string>("salon");
  const [lengthM, setLengthM] = useState<number>(5);
  const [widthM, setWidthM] = useState<number>(4);
  const [heightM, setHeightM] = useState<number>(2.6);
  const [intensity, setIntensity] = useState<"low" | "standard" | "high">("standard");
  const [wallTone, setWallTone] = useState<"light" | "medium" | "dark">("light");
  const [fixtureId, setFixtureId] = useState<string>("e27-smart");
  const [hoursPerDay, setHoursPerDay] = useState<number>(5);
  const [currency, setCurrency] = useState<"EUR" | "USD">("EUR");
  const [kwhPrice, setKwhPrice] = useState<number>(0.18);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (ev as CustomEvent<{ room?: string; fixture?: string }>).detail;
      if (detail?.room && ROOM_PRESETS.some((r) => r.id === detail.room)) {
        const preset = ROOM_PRESETS.find((r) => r.id === detail.room)!;
        setRoomId(preset.id);
        setLengthM(preset.defaultLength);
        setWidthM(preset.defaultWidth);
      }
      if (detail?.fixture && FIXTURE_PRESETS.some((f) => f.id === detail.fixture)) {
        setFixtureId(detail.fixture);
      }
    };
    window.addEventListener(PREFILL_CALC_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_CALC_EVENT, onPrefill);
  }, []);

  const room = ROOM_PRESETS.find((r) => r.id === roomId) || ROOM_PRESETS[0];
  const fixture = FIXTURE_PRESETS.find((f) => f.id === fixtureId) || FIXTURE_PRESETS[0];

  const result = useMemo(() => {
    const safeL = Math.max(1, Number(lengthM) || 1);
    const safeW = Math.max(1, Number(widthM) || 1);
    const safeH = Math.max(2, Number(heightM) || 2.5);
    const areaM2 = safeL * safeW;

    const intensityFactor = intensity === "low" ? 0.8 : intensity === "high" ? 1.3 : 1.0;
    const wallFactor = wallTone === "dark" ? 1.42 : wallTone === "medium" ? 1.18 : 1.0;
    const heightFactor = safeH > 3.5 ? 1.35 : safeH > 2.9 ? 1.18 : 1.0;
    const maintenanceFactor = 1.12; // pérdida óptica real de difusor y envejecimiento

    const targetLux = Math.round(room.baseLux * intensityFactor);
    const totalLumens = Math.round(
      areaM2 * targetLux * wallFactor * heightFactor * maintenanceFactor
    );

    const bulbCount = Math.max(1, Math.ceil(totalLumens / fixture.lumensPerUnit));
    const installedLumens = bulbCount * fixture.lumensPerUnit;
    const totalWattsLed = Number((bulbCount * fixture.wattsPerUnit).toFixed(1));
    const totalWattsHalogen = bulbCount * fixture.halogenEquivWatts;

    // Separación aproximada entre puntos de luz en techo
    const spacingM = Number(Math.sqrt(areaM2 / bulbCount).toFixed(2));
    const safeHours = Math.max(0.5, Number(hoursPerDay) || 1);
    const safeRate = Math.max(0.01, Number(kwhPrice) || 0.15);

    const monthlyKwh = Number(((totalWattsLed * safeHours * 30) / 1000).toFixed(2));
    const monthlyCost = Number((monthlyKwh * safeRate).toFixed(2));
    const annualCost = Number((monthlyCost * 12).toFixed(2));

    const halogenMonthlyKwh = (totalWattsHalogen * safeHours * 30) / 1000;
    const annualSavings = Number(((halogenMonthlyKwh - monthlyKwh) * 12 * safeRate).toFixed(2));

    return {
      areaM2: Number(areaM2.toFixed(1)),
      targetLux,
      totalLumens,
      bulbCount,
      installedLumens,
      totalWattsLed,
      totalWattsHalogen,
      spacingM,
      monthlyKwh,
      monthlyCost,
      annualCost,
      annualSavings,
    };
  }, [room, lengthM, widthM, heightM, intensity, wallTone, fixture, hoursPerDay, kwhPrice]);

  const currencySymbol = currency === "EUR" ? "€" : "$";
  const recommendedProduct = getFeaturedProductForCluster(
    fixture.clusterOverride || room.recommendedCluster
  );

  return (
    <div
      id="calculadora"
      className="overflow-hidden rounded-3xl border border-[#e5e2d8] bg-white shadow-xl shadow-slate-900/5"
    >
      <div className="border-b border-[#e5e2d8] bg-[#11141a] px-6 py-6 text-white sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex rounded-full bg-[#e09132]/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f5c16c]">
              Herramienta Gratuita · UNE-EN 12464-1 / IES
            </span>
            <h2 className="mt-2 font-display text-2xl font-black sm:text-3xl">
              Calculadora de Bombillas, Lúmenes y Consumo Mensual
            </h2>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Estima los lúmenes reales, cuántas bombillas o focos necesitas, su separación y cuánto pagarás cada mes en la factura eléctrica.
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-white/15 bg-white/5 p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => {
                setCurrency("EUR");
                setKwhPrice(0.18);
              }}
              className={`rounded-lg px-3 py-1.5 font-bold ${
                currency === "EUR" ? "bg-[#e09132] text-[#11141a]" : "text-slate-300"
              }`}
            >
              🇪🇸 España (€)
            </button>
            <button
              type="button"
              onClick={() => {
                setCurrency("USD");
                setKwhPrice(0.16);
              }}
              className={`rounded-lg px-3 py-1.5 font-bold ${
                currency === "USD" ? "bg-[#e09132] text-[#11141a]" : "text-slate-300"
              }`}
            >
              🌎 Latam / USA ($)
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
        {/* Inputs column */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label className="block font-display text-xs font-extrabold uppercase tracking-wider text-slate-600">
              1. Tipo de ambiente (residencial o comercial)
            </label>
            <select
              value={roomId}
              onChange={(e) => {
                const next = ROOM_PRESETS.find((r) => r.id === e.target.value);
                setRoomId(e.target.value);
                if (next) {
                  setLengthM(next.defaultLength);
                  setWidthM(next.defaultWidth);
                }
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#f8f6f0] px-3.5 py-2.5 text-sm font-semibold text-[#11141a] focus:border-[#e09132] focus:outline-none"
            >
              {ROOM_PRESETS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label} ({r.baseLux} lux base)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-mono text-[11px] font-bold uppercase text-slate-600">
                Largo (m)
              </label>
              <input
                type="number"
                min={1}
                max={50}
                step={0.1}
                value={lengthM}
                onChange={(e) => setLengthM(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-[#f8f6f0] px-3 py-2 font-mono text-sm font-bold text-[#11141a]"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] font-bold uppercase text-slate-600">
                Ancho (m)
              </label>
              <input
                type="number"
                min={1}
                max={50}
                step={0.1}
                value={widthM}
                onChange={(e) => setWidthM(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-[#f8f6f0] px-3 py-2 font-mono text-sm font-bold text-[#11141a]"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] font-bold uppercase text-slate-600">
                Altura techo (m)
              </label>
              <input
                type="number"
                min={2}
                max={10}
                step={0.1}
                value={heightM}
                onChange={(e) => setHeightM(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-[#f8f6f0] px-3 py-2 font-mono text-sm font-bold text-[#11141a]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block font-display text-xs font-extrabold uppercase tracking-wider text-slate-600">
                2. Nivel de iluminación deseado
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {[
                  { id: "low", label: "Suave" },
                  { id: "standard", label: "Estándar" },
                  { id: "high", label: "Intenso" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setIntensity(opt.id as "low" | "standard" | "high")}
                    className={`rounded-xl border px-2 py-2 text-xs font-bold transition-colors ${
                      intensity === opt.id
                        ? "border-[#11141a] bg-[#11141a] text-[#fae8c8]"
                        : "border-slate-300 bg-white text-slate-700 hover:border-[#e09132]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-display text-xs font-extrabold uppercase tracking-wider text-slate-600">
                3. Color de paredes y techo
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {[
                  { id: "light", label: "Claras" },
                  { id: "medium", label: "Medias" },
                  { id: "dark", label: "Oscuras" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWallTone(opt.id as "light" | "medium" | "dark")}
                    className={`rounded-xl border px-2 py-2 text-xs font-bold transition-colors ${
                      wallTone === opt.id
                        ? "border-[#11141a] bg-[#11141a] text-[#fae8c8]"
                        : "border-slate-300 bg-white text-slate-700 hover:border-[#e09132]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block font-display text-xs font-extrabold uppercase tracking-wider text-slate-600">
              4. Tipo de bombilla o luminaria LED
            </label>
            <select
              value={fixtureId}
              onChange={(e) => setFixtureId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#f8f6f0] px-3.5 py-2.5 text-sm font-semibold text-[#11141a] focus:border-[#e09132] focus:outline-none"
            >
              {FIXTURE_PRESETS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 rounded-2xl border border-[#e5e2d8] bg-[#f8f6f0] p-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Horas encendidas / día</span>
                <span className="font-mono text-[#a36012]">{hoursPerDay} h/día</span>
              </div>
              <input
                type="range"
                min={1}
                max={16}
                step={0.5}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="mt-2 w-full accent-[#e09132]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Tarifa eléctrica ({currencySymbol}/kWh)
              </label>
              <input
                type="number"
                min={0.02}
                max={1.5}
                step={0.01}
                value={kwhPrice}
                onChange={(e) => setKwhPrice(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm font-bold text-[#11141a]"
              />
            </div>
          </div>
        </div>

        {/* Results column */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="rounded-2xl bg-[#11141a] p-5 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#f5c16c]">
                Resultado Fotométrico ({result.areaM2} m²)
              </span>
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px]">
                {result.targetLux} lux objetivo
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="font-mono text-[10px] uppercase text-slate-400">
                  Bombillas / Puntos LED
                </p>
                <p className="mt-1 font-display text-3xl font-black text-[#f5c16c]">
                  {result.bulbCount} uds
                </p>
                <p className="mt-0.5 text-[11px] text-slate-300">
                  Separación aprox.: {result.spacingM} m
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="font-mono text-[10px] uppercase text-slate-400">
                  Flujo Lumínico Necesario
                </p>
                <p className="mt-1 font-display text-3xl font-black text-white">
                  {result.totalLumens.toLocaleString("es-ES")} lm
                </p>
                <p className="mt-0.5 text-[11px] text-slate-300">
                  Instalados: {result.installedLumens.toLocaleString("es-ES")} lm
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Temperatura recomendada:</span>
                <strong className="text-white">{room.kelvin}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Índice cromático / IP:</span>
                <strong className="text-[#f5c16c]">{room.cri}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Potencia LED total vs Halógeno:</span>
                <strong className="font-mono text-white">
                  {result.totalWattsLed} W vs {result.totalWattsHalogen} W
                </strong>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2">
                <span className="text-slate-300">Consumo y coste mensual:</span>
                <strong className="font-mono text-emerald-300">
                  {result.monthlyKwh} kWh · {currencySymbol}
                  {result.monthlyCost.toFixed(2)}/mes
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Ahorro anual frente a halógenos:</span>
                <strong className="font-mono text-[#f5c16c]">
                  +{currencySymbol}
                  {Math.max(0, result.annualSavings).toFixed(2)}/año
                </strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openChat(
                  `Mi ${room.label} mide ${lengthM}x${widthM} m (altura ${heightM} m) y la calculadora me sugiere ${result.bulbCount} unidades (${result.totalLumens} lúmenes totales) con ${fixture.label}. ¿Qué modelo exacto de Amazon me recomiendas?`
                )
              }
              className="mt-4 w-full rounded-xl border border-[#e09132]/50 bg-[#e09132]/15 px-4 py-2.5 font-display text-xs font-bold text-[#fae8c8] transition-colors hover:bg-[#e09132] hover:text-[#11141a]"
            >
              💬 Afina este cálculo con el Asesor IA
            </button>
          </div>

          <AmazonProductCard product={recommendedProduct} compact />
        </div>
      </div>
    </div>
  );
}
