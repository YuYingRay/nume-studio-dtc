"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ColorwayId, Product } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatMoney } from "@/lib/geo-pricing";
import { COLORWAY_I18N, MARKET_I18N, PRODUCT_ZH } from "@/lib/i18n";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { locale, market } = useStore();
  const [selectedColorId, setSelectedColorId] = useState<ColorwayId>(
    product.colorways[0].id
  );
  const [isHovered, setIsHovered] = useState(false);

  const isZh = locale === "zh";
  const mText = MARKET_I18N[market][locale];
  const zhProd = PRODUCT_ZH[product.slug];

  const activeColor =
    product.colorways.find((c) => c.id === selectedColorId) ||
    product.colorways[0];
  const colorText = COLORWAY_I18N[activeColor.id][locale];

  const price = product.prices[market];
  const productUrl = `/product/${product.slug}?color=${activeColor.id}`;
  const remaining = product.batchTotal - product.batchReserved;

  return (
    <article
      className="group flex flex-col bg-[#FFFFFF] border border-[#E6DFD5] transition-colors hover:border-[#C89D6C]"
      data-testid={`product-card-${product.slug}`}
    >
      {/* Gallery Image Stage with Smooth Hover Angle Switch */}
      <Link
        href={productUrl}
        className="relative block aspect-[4/5] bg-[#F8F5F0] overflow-hidden border-b border-[#E6DFD5]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Subtle Index Badge */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase bg-[#F8F5F0]/90 backdrop-blur-sm border border-[#E6DFD5] px-2 py-1 text-[#1E1815]">
            {product.indexCode} · {product.lastCode.split(" ")[1]}
          </span>
        </div>

        {/* Batch Scarcity Whisper */}
        <div className="absolute top-4 right-4 z-10">
          <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6A5F56] bg-[#F8F5F0]/90 backdrop-blur-sm px-2 py-1 border border-[#E6DFD5]">
            {isZh ? `首批余 ${remaining} 双` : `${remaining} Left · Batch #01`}
          </span>
        </div>

        {/* Primary Angle */}
        <img
          src={activeColor.primaryImage}
          alt={`${product.name} in ${colorText.name}`}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            isHovered && activeColor.hoverImage !== activeColor.primaryImage
              ? "opacity-0 scale-[1.03]"
              : "opacity-100 scale-100 group-hover:scale-[1.03]"
          }`}
        />

        {/* Alternate Hover Angle */}
        {activeColor.hoverImage !== activeColor.primaryImage && (
          <img
            src={activeColor.hoverImage}
            alt={`${product.name} alternate angle in ${colorText.name}`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
              isHovered ? "opacity-100 scale-[1.02]" : "opacity-0 scale-100"
            }`}
          />
        )}

        {/* Quiet Hover Action Bar */}
        <div
          className={`absolute bottom-0 inset-x-0 bg-[#1E1815]/92 text-[#F8F5F0] px-4 py-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] transition-transform duration-300 ${
            isHovered ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <span>{isZh ? "查看鞋型详情与一刀纵切结构" : "Inspect Silhouette & Cutaway"}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#C89D6C]" />
        </div>
      </Link>

      {/* Architectural Metadata Footer */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-3">
            <Link href={productUrl} className="group/title">
              <h3 className="font-serif text-[22px] tracking-[0.02em] text-[#1E1815] group-hover/title:text-[#B87333] transition-colors">
                {product.name}
              </h3>
            </Link>
            <span
              data-testid={`product-price-${product.slug}`}
              className="font-mono text-sm font-medium text-[#1E1815] shrink-0"
            >
              {formatMoney(price, market)}
            </span>
          </div>

          <p className="text-xs text-[#6A5F56] leading-relaxed">
            {isZh
              ? `${zhProd?.subtitle || product.zhTitle} · ${product.subtitle}`
              : `${product.subtitle} · ${product.zhTitle}`}
          </p>

          <p className="text-[10.5px] tracking-[0.06em] text-[#B87333]">
            {market === "UK"
              ? isZh
                ? "英国 £134 免关税卡位 · 已含 20% VAT"
                : "UK £134 Duty-Free Cap · VAT Included"
              : mText.shortTaxBadge}
          </p>
        </div>

        {/* Swatch Selector + Selected Leather Note */}
        <div className="pt-4 border-t border-[#E6DFD5] space-y-2.5">
          <div className="flex items-center justify-between">
            <div
              className="flex items-center gap-2.5"
              role="radiogroup"
              aria-label={`Colorways for ${product.name}`}
            >
              {product.colorways.map((color) => {
                const isSelected = color.id === activeColor.id;
                const cLabel = COLORWAY_I18N[color.id][locale];
                return (
                  <button
                    key={color.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={cLabel.name}
                    data-testid={`swatch-${product.slug}-${color.id}`}
                    onClick={() => setSelectedColorId(color.id)}
                    className={`w-6 h-6 rounded-full p-[2px] border transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#1E1815] scale-110"
                        : "border-[#E6DFD5] hover:border-[#B87333]"
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full border border-black/10"
                      style={{ backgroundColor: color.swatchHex }}
                    />
                  </button>
                );
              })}
            </div>

            <span
              data-testid={`active-color-${product.slug}`}
              className="font-mono text-[10.5px] tracking-[0.1em] text-[#6A5F56]"
            >
              {colorText.name}
            </span>
          </div>

          <p className="text-[11.5px] text-[#6A5F56]/90 leading-relaxed min-h-[34px]">
            {colorText.patinaNote}
          </p>
        </div>
      </div>
    </article>
  );
}
