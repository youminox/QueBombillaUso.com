"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
  label?: string;
  className?: string;
  showRegionToggle?: boolean;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label = "Ver oferta en Amazon",
  className = "",
  showRegionToggle = true,
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#e09132] px-4 py-2.5 font-display text-sm font-extrabold text-[#11141a] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#eab05e] ${className}`}
      >
        <span>{label}</span>
        <span className="rounded bg-[#11141a]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold">
          {region === "ES" ? "amazon.es" : "amazon.com"}
        </span>
      </a>
      {showRegionToggle && (
        <div
          className="inline-flex rounded-lg border border-slate-300 bg-white/90 p-0.5 font-mono text-[11px]"
          role="group"
          aria-label="Cambiar tienda de Amazon"
        >
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-md px-2 py-1 font-bold transition-colors ${
              region === "ES"
                ? "bg-[#11141a] text-[#fae8c8]"
                : "text-slate-600 hover:text-[#11141a]"
            }`}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-md px-2 py-1 font-bold transition-colors ${
              region === "US"
                ? "bg-[#11141a] text-[#fae8c8]"
                : "text-slate-600 hover:text-[#11141a]"
            }`}
          >
            US/Latam
          </button>
        </div>
      )}
    </div>
  );
}
