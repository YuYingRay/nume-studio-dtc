"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatKlarnaInstallment, formatMoney } from "@/lib/geo-pricing";
import { MARKET_I18N } from "@/lib/i18n";

export function HomeHeroDynamicPrice() {
  const { locale, market, marketConfig } = useStore();
  const isZh = locale === "zh";
  const mText = MARKET_I18N[market][locale];
  const flagship = formatMoney(marketConfig.flagshipPrice, market, {
    includeCode: true,
  });
  const klarna = formatKlarnaInstallment(marketConfig.flagshipPrice, market);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/product/gat-nume"
          className="inline-flex items-center gap-2.5 bg-[#1E1815] text-[#F8F5F0] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-[#B87333] transition-colors"
        >
          <span>
            {isZh
              ? `预订创始批次 #01 — ${formatMoney(marketConfig.flagshipPrice, market)}`
              : `Reserve Batch #01 — ${formatMoney(marketConfig.flagshipPrice, market)}`}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="#patina"
          className="inline-flex items-center gap-2 border border-[#1E1815] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E1815] hover:bg-[#1E1815] hover:text-[#F8F5F0] transition-colors"
        >
          {isZh ? "体验养色时光滑块" : "Patina Timeline"}
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#6A5F56]">
        <span className="text-[#1E1815]">{flagship}</span>
        <span>·</span>
        <span className="text-[#B87333] font-sans sm:font-mono">{mText.taxBadge}</span>
        {marketConfig.klarnaEnabled && (
          <>
            <span>·</span>
            <span>
              {isZh ? `Klarna 4期免息 × ${klarna}` : `Klarna 4 × ${klarna}`}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
