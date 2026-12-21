"use client";

import { useCallback, useRef, useState } from "react";
import { openChat, scrollToCalculator } from "@/lib/chat-constants";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

interface KelvinProfile {
  kelvin: number;
  label: string;
  rooms: string;
  effect: string;
  criTip: string;
  beamHex: string;
  wallTint: string;
  glowOpacity: number;
  badgeClass: string;
}

function getKelvinProfile(kelvin: number): KelvinProfile {
  if (kelvin < 2400) {
    return {
      kelvin,
      label: "Ámbar Vela / Descanso Profundo",
      rooms: "Mesitas de noche, lectura nocturna, terrazas sin insectos",
      effect: "Cero luz azul: preserva la melatonina 90 min antes de dormir.",
      criTip: "CRI ≥ 80 (ámbar decorativo o filamento vintage ST64)",
      beamHex: "#ff9e3d",
      wallTint: "#2d1d12",
      glowOpacity: 0.56,
      badgeClass: "bg-orange-500/20 text-orange-200 border-orange-400/40",
    };
  }
  if (kelvin < 3300) {
    return {
      kelvin,
      label: "Blanco Cálido Acogedor",
      rooms: "Salón / sala de estar, dormitorios, comedor y pasillos",
      effect: "Realza maderas, textiles y tonos cálidos con atmósfera relajada.",
      criTip: "CRI ≥ 90 recomendado para evitar amarilleos artificiales",
      beamHex: "#ffd28a",
      wallTint: "#261f18",
      glowOpacity: 0.48,
      badgeClass: "bg-amber-500/20 text-amber-200 border-amber-400/40",
    };
  }
  if (kelvin < 4800) {
    return {
      kelvin,
      label: "Blanco Neutro Natural",
      rooms: "Cocina, encimeras, baño/espejo, escritorio, oficinas y tiendas",
      effect: "Máxima nitidez y reproducción real de colores sin efecto clínico.",
      criTip: "CRI ≥ 90–95 clave en maquillaje, vestidores y alimentación",
      beamHex: "#fff7e8",
      wallTint: "#20252e",
      glowOpacity: 0.42,
      badgeClass: "bg-slate-200/20 text-slate-100 border-slate-300/40",
    };
  }
  return {
    kelvin,
    label: "Luz Día Fría / Alto Rendimiento",
    rooms: "Garajes, talleres, almacenes, clínicas y zonas de precisión",
    effect: "Estimula la alerta visual máxima; evita usarla en dormitorios.",
    criTip: "UGR < 19 + óptica difusa para evitar deslumbramiento ocular",
    beamHex: "#d6eeff",
    wallTint: "#16212e",
    glowOpacity: 0.44,
    badgeClass: "bg-sky-500/20 text-sky-200 border-sky-400/40",
  };
}

const PRESETS = [
  { label: "1800K Ámbar", value: 1800 },
  { label: "2700K Cálida", value: 2700 },
  { label: "4000K Neutra", value: 4000 },
  { label: "6500K Fría", value: 6500 },
];

export default function KelvinRoomHero({ publishedCount }: { publishedCount: number }) {
  const [kelvin, setKelvin] = useState(2700);
  const sceneRef = useRef<HTMLDivElement | null>(null);

  const profile = getKelvinProfile(kelvin);
  const t = clamp((kelvin - 1800) / (6500 - 1800));

  const updateFromClientX = useCallback((clientX: number) => {
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width);
    const nextK = Math.round((1800 + ratio * (6500 - 1800)) / 100) * 100;
    setKelvin(nextK);
  }, []);

  return (
    <section className="kelvin-hero-stage border-b border-white/10 text-white">
      <div className="dusk-grid" />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(ellipse 72% 55% at 62% 18%, ${profile.beamHex}30 0%, rgba(17,20,26,0.92) 60%, #0e1117 100%)`,
        }}
      />

      <div className="wrap relative z-10 py-10 sm:py-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy & Conversion CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold text-[#fae8c8]">
              <span className="h-2 w-2 rounded-full bg-[#e09132]" />
              <span>Guía Técnica de Iluminación · España y Latinoamérica</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.2rem] lg:leading-[1.06]">
              Elige la <span className="text-[#f5c16c]">bombilla exacta</span>, los lúmenes reales y ahorra en tu factura
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Calcula cuántas bombillas y lúmenes necesita cada habitación según sus dimensiones, altura de techo y uso, simula la temperatura de color en vivo y compara los mejores modelos de{" "}
              <strong className="text-white">Philips Hue, TP-Link Tapo, Govee, Xiaomi y OSRAM/Ledvance</strong> en Amazon.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCalculator()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#e09132] px-5 py-3 font-display text-sm font-extrabold text-[#11141a] shadow-lg shadow-amber-900/30 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#f0b458]"
              >
                <span>Calcular Bombillas y Consumo</span>
                <span aria-hidden="true">↓</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  openChat(
                    "Necesito ayuda para elegir bombillas LED y temperatura Kelvin para mi casa."
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 font-display text-sm font-bold text-white transition-colors hover:border-[#f5c16c]/60 hover:bg-white/10"
              >
                <span>💬 Preguntar al Asesor IA</span>
              </button>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-xs">
              <div>
                <p className="font-mono text-lg font-extrabold text-[#f5c16c]">
                  {publishedCount}+
                </p>
                <p className="text-slate-400">Guías y comparativas activas</p>
              </div>
              <div>
                <p className="font-mono text-lg font-extrabold text-white">UNE · IES</p>
                <p className="text-slate-400">Fórmulas de lux y kWh reales</p>
              </div>
              <div>
                <p className="font-mono text-lg font-extrabold text-sky-300">ES · Latam</p>
                <p className="text-slate-400">230V E27 y 120V E26 cubiertos</p>
              </div>
            </div>
          </div>

          {/* Right Interactive Kelvin Architectural Simulator (inspired by prunex1.com DayNightSlider) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#141821] shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Simulador Kelvin en Vivo (Arrastra la escena)
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-extrabold ${profile.badgeClass}`}
                >
                  {kelvin}K · {profile.label}
                </span>
              </div>

              <div
                ref={sceneRef}
                className="relative aspect-[16/10] cursor-ew-resize select-none overflow-hidden"
                onPointerDown={(e) => {
                  if (e.pointerType === "mouse") e.preventDefault();
                  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                  updateFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (
                    (e.buttons === 1 || e.pointerType === "touch") &&
                    (e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)
                  ) {
                    updateFromClientX(e.clientX);
                  }
                }}
                role="slider"
                aria-label="Simulador de temperatura de color en grados Kelvin"
                aria-valuemin={1800}
                aria-valuemax={6500}
                aria-valuenow={kelvin}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") setKelvin((k) => Math.min(6500, k + 200));
                  if (e.key === "ArrowLeft") setKelvin((k) => Math.max(1800, k - 200));
                }}
              >
                <svg
                  viewBox="0 0 800 500"
                  preserveAspectRatio="xMidYMid slice"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="qbu-spot-beam" cx="50%" cy="0%" r="85%">
                      <stop offset="0%" stopColor={profile.beamHex} stopOpacity={profile.glowOpacity + 0.25} />
                      <stop offset="55%" stopColor={profile.beamHex} stopOpacity={profile.glowOpacity * 0.45} />
                      <stop offset="100%" stopColor={profile.beamHex} stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="qbu-floor-lamp" cx="50%" cy="50%" r="55%">
                      <stop offset="0%" stopColor={profile.beamHex} stopOpacity="0.85" />
                      <stop offset="100%" stopColor={profile.beamHex} stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="qbu-cove" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={profile.beamHex} stopOpacity="0.6" />
                      <stop offset="100%" stopColor={profile.beamHex} stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Room architecture */}
                  <rect width="800" height="500" fill={profile.wallTint} />
                  <rect x="0" y="0" width="800" height="72" fill="#0f1218" />
                  {/* Indirect LED cove strip */}
                  <rect x="60" y="72" width="680" height="6" fill={profile.beamHex} opacity="0.92" />
                  <rect x="60" y="78" width="680" height="64" fill="url(#qbu-cove)" />

                  {/* 3 Recessed GU10 ceiling beams */}
                  {[210, 400, 590].map((cx) => (
                    <g key={cx}>
                      <polygon
                        points={`${cx - 18},72 ${cx + 18},72 ${cx + 135},415 ${cx - 135},415`}
                        fill="url(#qbu-spot-beam)"
                      />
                      <ellipse cx={cx} cy="72" rx="18" ry="5" fill={profile.beamHex} />
                    </g>
                  ))}

                  {/* Pendant Edison/E27 lamp center */}
                  <line x1="400" y1="72" x2="400" y2="185" stroke="#334155" strokeWidth="3" />
                  <path d="M372 185 Q400 165 428 185 L436 218 L364 218 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                  <circle cx="400" cy="222" r="14" fill={profile.beamHex} />
                  <circle cx="400" cy="228" r="95" fill="url(#qbu-floor-lamp)" opacity="0.52" />

                  {/* Floor lamp corner left */}
                  <line x1="125" y1="220" x2="125" y2="395" stroke="#475569" strokeWidth="5" />
                  <ellipse cx="125" cy="396" rx="34" ry="8" fill="#1e293b" />
                  <circle cx="125" cy="215" r="78" fill="url(#qbu-floor-lamp)" opacity="0.45" />
                  <path d="M100 188 L150 188 L160 232 L90 232 Z" fill={profile.beamHex} opacity="0.88" />

                  {/* Modern Desk & Monitor right */}
                  <rect x="530" y="315" width="190" height="12" rx="3" fill="#334155" />
                  <rect x="545" y="327" width="8" height="68" fill="#1e293b" />
                  <rect x="698" y="327" width="8" height="68" fill="#1e293b" />
                  <rect x="572" y="242" width="106" height="62" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="3" />
                  {/* Monitor Light Bar */}
                  <rect x="588" y="236" width="74" height="5" rx="2" fill={profile.beamHex} />

                  {/* Minimalist Sofa center-left */}
                  <rect x="235" y="322" width="235" height="64" rx="14" fill="#1e2430" stroke="#334155" strokeWidth="2" />
                  <rect x="225" y="352" width="255" height="38" rx="10" fill="#27303f" />
                  {/* Wall framed art */}
                  <rect x="285" y="135" width="90" height="115" rx="4" fill="#181c24" stroke="#475569" strokeWidth="3" />
                  <circle cx="330" cy="192" r="24" fill={profile.beamHex} opacity="0.35" />

                  {/* Floor */}
                  <rect x="0" y="395" width="800" height="105" fill="#101319" />
                  <line x1="0" y1="395" x2="800" y2="395" stroke={profile.beamHex} strokeOpacity="0.25" strokeWidth="2" />
                </svg>

                {/* Subtle draggable position indicator */}
                <div
                  className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-[#0d1016]/80 px-3.5 py-2.5 backdrop-blur-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-white">Ideal para: {profile.rooms}</span>
                    <span className="font-mono text-[#f5c16c]">{profile.criTip}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-300">{profile.effect}</p>
                </div>
              </div>

              {/* Kelvin Presets & Range Slider */}
              <div className="border-t border-white/10 bg-[#10131a] p-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-bold text-orange-300">1800K</span>
                  <input
                    type="range"
                    min={1800}
                    max={6500}
                    step={100}
                    value={kelvin}
                    onChange={(e) => setKelvin(Number(e.target.value))}
                    aria-label="Seleccionar temperatura de color en Kelvin"
                    className="h-2 flex-1 cursor-pointer appearance-none rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #ff922b 0%, #ffd480 28%, #fff8eb 56%, #bae6fd 100%)",
                    }}
                  />
                  <span className="font-mono text-[11px] font-bold text-sky-300">6500K</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {PRESETS.map((p) => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => setKelvin(p.value)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                        Math.abs(kelvin - p.value) <= 150
                          ? "bg-[#e09132] text-[#11141a]"
                          : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                  <span className="ml-auto self-center font-mono text-[10px] text-slate-400">
                    Escala: {Math.round(t * 100)}% hacia luz día
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
