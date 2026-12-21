"use client";

import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  compact?: boolean;
}

export default function AmazonProductCard({
  product,
  compact = false,
}: AmazonProductCardProps) {
  return (
    <aside className="rounded-2xl border border-[#e5d5b5] bg-gradient-to-br from-[#fffdf8] via-white to-[#fdf6e7] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#11141a] px-3 py-1 font-mono text-[11px] font-bold text-[#fae8c8]">
          {product.badge}
        </span>
        <span className="font-mono text-[11px] text-slate-500">
          Amazon Afiliados · ES / Latam
        </span>
      </div>

      <h3 className="mt-3 font-display text-lg font-extrabold text-[#11141a] sm:text-xl">
        {product.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
        {product.subtitle}
      </p>

      {!compact && product.features?.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-xs text-slate-700 sm:text-sm">
          {product.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e09132]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4">
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          label={product.ctaLabel || "Ver precio en Amazon"}
        />
      </div>
    </aside>
  );
}
