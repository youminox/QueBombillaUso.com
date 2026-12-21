"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#11141a]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#f5c16c] to-[#d98a2b] text-lg font-black text-[#11141a] shadow-inner">
            💡
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-tight text-white">
              {SITE_DOMAIN}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#f5c16c]">
              Lúmenes · LED · Domótica
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-semibold text-slate-200 lg:flex">
          <Link href="/calculadora/" className="hover:text-[#f5c16c] transition-colors">
            Calculadora
          </Link>
          <Link
            href="/categoria/bombillas-led-casquillos-y-eficiencia/"
            className="hover:text-[#f5c16c] transition-colors"
          >
            Casquillos LED
          </Link>
          <Link
            href="/categoria/bombillas-e-iluminacion-inteligente/"
            className="hover:text-[#f5c16c] transition-colors"
          >
            Inteligente
          </Link>
          <Link
            href="/categoria/tiras-led-rgbic-y-ambilight-tv/"
            className="hover:text-[#f5c16c] transition-colors"
          >
            Tiras y TV
          </Link>
          <Link
            href="/categoria/luces-solares-y-exterior-jardin/"
            className="hover:text-[#f5c16c] transition-colors"
          >
            Exterior y Solar
          </Link>
          <Link href="/guias/" className="hover:text-[#f5c16c] transition-colors">
            Todas las Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden rounded-xl border border-[#e09132]/50 bg-[#e09132]/15 px-3.5 py-2 font-display text-xs font-bold text-[#fae8c8] transition-colors hover:bg-[#e09132] hover:text-[#11141a] sm:inline-flex"
          >
            Asesor IA
          </button>
          <Link
            href="/calculadora/"
            className="rounded-xl bg-[#e09132] px-3.5 py-2 font-display text-xs font-extrabold text-[#11141a] transition-transform hover:-translate-y-0.5 hover:bg-[#f0b458]"
          >
            Calcular Lúmenes
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-200 lg:hidden"
            aria-label="Abrir menú de navegación"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#141821] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm">
            <Link
              href="/calculadora/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 font-bold text-[#f5c16c] hover:bg-white/5"
            >
              Calculadora de Bombillas y Consumo
            </Link>
            <Link
              href="/guias/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 font-semibold text-white hover:bg-white/5"
            >
              Catálogo Completo de Guías
            </Link>
            <div className="my-1 border-t border-white/10 pt-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Categorías
            </div>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-1.5 text-slate-200 hover:bg-white/5"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
