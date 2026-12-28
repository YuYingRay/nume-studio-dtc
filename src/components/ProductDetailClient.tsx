"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ChevronDown,
  Ruler,
  ShieldCheck,
  Check,
  Sparkles,
  ArrowRight,
  Clock,
} from "lucide-react";
import {
  PRODUCTS,
  UNISEX_SIZE_CHART,
  type ColorwayId,
  type Product,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatKlarnaInstallment, formatMoney } from "@/lib/geo-pricing";
import {
  ACCORDIONS_ZH,
  COLORWAY_I18N,
  MARKET_I18N,
  PRODUCT_ZH,
} from "@/lib/i18n";
import { FitFinderModal } from "@/components/FitFinderModal";
import { AnatomicalCutaway } from "@/components/AnatomicalCutaway";
import { PatinaSlider } from "@/components/PatinaSlider";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
}

const ACCORDION_EN = [
  {
    id: "provenance",
    title: "Dongguan Artisanal Atelier Provenance · 透明东莞工坊溯源",
    body: [
      "Every Founding Batch pair is cut, skived, lasted, and 360°-sidewall stitched at our partner family-owned workshop in Houjie, Dongguan—the same heritage footwear district trusted by leading European contemporary labels.",
      "Because natural vegetable-tanned cowhide has zero plastic pigment coating to hide scars, our cutters inspect every full hide under angled daylight and manually bypass belly grain and growth marks (~28% natural yield loss, 3.55 sq.ft per pair). Each finished pair undergoes AQL 1.5 pair-by-pair tonal matching before entering its linen dust bag.",
    ],
  },
  {
    id: "care",
    title: "Veg-Tan Leather Waterproofing & Patina Care · 植鞣皮防水养护须知",
    body: [
      "Our 1.5mm LWG cowhide receives a light factory semi-waxed treatment using natural plant and beeswax emulsions—repelling incidental coffee splashes and light urban drizzle while remaining 100% breathable for sunlight patina.",
      "Indoor Try-On Note: Raw veg-tan leather develops character creases rapidly. Please try on over a clean indoor carpet first before taking your pair outdoors. Apply a light veil of natural beeswax balm every 45–60 days and store with aromatic cedar shoe trees after rain.",
    ],
  },
  {
    id: "returns",
    title: "14-Day Unworn Return & Free Size Exchange · PANE 对标退换规则",
    body: [
      "Free Size Exchanges: Need a half-step roomier or snugger fit? Exchanges for another EU size or store credit are 100% free via our local return hubs in Los Angeles, London, Melbourne, and Rotterdam.",
      "14-Day Unworn Returns: Unworn pairs in original packaging (carpet tried-on, uncreased vamp, pristine crepe outsole) may be returned within 14 days of delivery. Standard cash refunds deduct a modest local hub label fee ($10 US / £8 UK / A$14 AU / €10 EU) to prevent wasteful bulk bracketing and protect our $175 direct pricing.",
    ],
  },
];

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const searchParams = useSearchParams();
  const { locale, market, addItem } = useStore();
  const isZh = locale === "zh";
  const mText = MARKET_I18N[market][locale];
  const zhProd = PRODUCT_ZH[product.slug];

  const initialColor =
    (searchParams.get("color") as ColorwayId) || product.colorways[0].id;
  const validInitialColor = product.colorways.some((c) => c.id === initialColor)
    ? initialColor
    : product.colorways[0].id;

  const [selectedColorId, setSelectedColorId] =
    useState<ColorwayId>(validInitialColor);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [selectedEu, setSelectedEu] = useState<number>(42);
  const [sizeView, setSizeView] = useState<"usMen" | "usWomen" | "cm">("usMen");
  const [isFitFinderOpen, setIsFitFinderOpen] = useState<boolean>(false);
  const [openAccordion, setOpenAccordion] = useState<string>("provenance");
  const [justAdded, setJustAdded] = useState<boolean>(false);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [selectedColorId]);

  const activeColor =
    product.colorways.find((c) => c.id === selectedColorId) ||
    product.colorways[0];
  const activeColorI18n = COLORWAY_I18N[activeColor.id][locale];

  const activeSizeObj =
    UNISEX_SIZE_CHART.find((s) => s.eu === selectedEu) || UNISEX_SIZE_CHART[6];

  const price = product.prices[market];
  const klarnaInstallment = formatKlarnaInstallment(price, market);
  const batchProgressPct = Math.round(
    (product.batchReserved / product.batchTotal) * 100
  );
  const remainingPairs = product.batchTotal - product.batchReserved;

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug);
  const activeSpecs = isZh && zhProd ? zhProd.specs : product.specs;
  const accordions = isZh ? ACCORDIONS_ZH : ACCORDION_EN;

  const handleAddToBag = () => {
    const usLabel = `US ${activeSizeObj.usMen}M / ${activeSizeObj.usWomen}W`;
    addItem(
      {
        key: `${product.id}-${activeColor.id}-eu${selectedEu}`,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        colorwayName: activeColorI18n.name,
        euSize: selectedEu,
        usSizeLabel: usLabel,
        prices: product.prices,
        image: activeColor.primaryImage,
        shippingNote: isZh
          ? `${zhProd?.batchCode || product.batchCode} · ${zhProd?.shipsWindow || product.shipsWindow}`
          : `${product.batchCode} · ${product.shipsWindow}`,
      },
      true
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="bg-[#F8F5F0]">
      {/* Breadcrumb Strip */}
      <div className="border-b border-[#E6DFD5] bg-[#F8F5F0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-11 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6A5F56]">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-[#1E1815]">
              {isZh ? "首页工坊" : "Atelier"}
            </Link>
            <span>/</span>
            <Link href="/#collection" className="hover:text-[#1E1815]">
              {isZh ? "创始批次 #01" : "Founding Batch #01"}
            </Link>
            <span>/</span>
            <span className="text-[#1E1815]">{product.name}</span>
          </div>
          <span className="hidden sm:inline text-[#B87333]">
            {product.lastCode} · {isZh ? "1.5MM LWG 头层植鞣牛皮" : product.leatherSpec}
          </span>
        </div>
      </div>

      {/* MAIN PDP HERO: GALLERY + STICKY GOLDEN BUY BOX */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Editorial Photo Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-[#FFFFFF] border border-[#E6DFD5] p-3">
              <div className="relative aspect-[4/5] bg-[#F8F5F0] overflow-hidden">
                <img
                  src={activeColor.gallery[activeImageIdx] || activeColor.primaryImage}
                  alt={`${product.name} — ${activeColorI18n.name}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#F8F5F0]/90 backdrop-blur-sm border border-[#E6DFD5] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1E1815]">
                  {activeColorI18n.name}
                </div>
              </div>
            </div>

            {/* Thumbnail Rail */}
            <div className="grid grid-cols-4 gap-3">
              {activeColor.gallery.map((src, idx) => {
                const isSelected = idx === activeImageIdx;
                return (
                  <button
                    key={`${activeColor.id}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-[4/4] bg-[#FFFFFF] border p-1.5 overflow-hidden transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#1E1815]"
                        : "border-[#E6DFD5] hover:border-[#B87333]"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover bg-[#F8F5F0]"
                    />
                  </button>
                );
              })}
            </div>

            {/* Technical Specs Sheet */}
            <div className="bg-[#FFFFFF] border border-[#E6DFD5] p-6 mt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B87333] mb-4">
                {isZh ? "匠心工艺参数明细 · TECHNICAL LEDGER" : "TECHNICAL SPECIFICATION LEDGER"}
              </p>
              <dl className="divide-y divide-[#E6DFD5]">
                {activeSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs"
                  >
                    <dt className="sm:col-span-4 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#6A5F56]">
                      {spec.label}
                    </dt>
                    <dd className="sm:col-span-8 text-[#1E1815] leading-relaxed">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* RIGHT: Sticky Golden Buy Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E6DFD5] p-6 sm:p-8 space-y-6">
              {/* Title & Geo-Pinned Price */}
              <div className="space-y-2 pb-5 border-b border-[#E6DFD5]">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#B87333]">
                  <span>{isZh ? zhProd?.batchCode || product.batchCode : product.batchCode}</span>
                  <span>
                    ★ {product.rating.toFixed(1)} ({product.reviewCount}{" "}
                    {isZh ? "条养色实测" : "Wear Logs"})
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#1E1815]">
                    {product.name}
                  </h1>
                  <p
                    data-testid="pdp-price-display"
                    className="font-mono text-2xl font-medium text-[#1E1815] shrink-0"
                  >
                    {formatMoney(price, market)}
                  </p>
                </div>

                <p className="text-xs text-[#6A5F56]">
                  {isZh
                    ? `${zhProd?.subtitle || product.zhTitle} · ${product.subtitle}`
                    : `${product.subtitle} · ${product.zhTitle}`}
                </p>

                {/* Market Tax & Klarna Strip */}
                <div className="pt-2 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 bg-[#F8F5F0] border border-[#E6DFD5] px-2.5 py-1 text-[11px] text-[#1E1815]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#B87333]" />
                    <span data-testid="pdp-tax-badge">{mText.taxBadge}</span>
                  </div>
                  <p className="text-[11.5px] text-[#6A5F56]">
                    {isZh ? (
                      <>
                        支持 <span className="font-mono text-[#1E1815]">Klarna</span> 4 期免息分期，每期仅{" "}
                        <span
                          data-testid="pdp-klarna-amount"
                          className="font-mono text-[#1E1815] font-medium"
                        >
                          {klarnaInstallment}
                        </span>
                      </>
                    ) : (
                      <>
                        Or 4 interest-free payments of{" "}
                        <span
                          data-testid="pdp-klarna-amount"
                          className="font-mono text-[#1E1815] font-medium"
                        >
                          {klarnaInstallment}
                        </span>{" "}
                        with <span className="text-[#1E1815]">Klarna</span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Founding Batch #01 Live Pre-Order Reservation Bar */}
              <div
                data-testid="batch-progress-card"
                className="bg-[#F8F5F0] border border-[#E6DFD5] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between font-mono text-[10.5px]">
                  <span className="text-[#1E1815] font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#B87333]" />
                    {isZh
                      ? `已预订 ${product.batchReserved} / ${product.batchTotal} 双`
                      : `${product.batchReserved} / ${product.batchTotal} Pairs Reserved`}
                  </span>
                  <span className="text-[#B87333] uppercase">
                    {isZh ? `仅余 ${remainingPairs} 双名额` : `${remainingPairs} Slots Left`}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#E6DFD5] overflow-hidden">
                  <div
                    className="h-full bg-[#B87333] transition-all duration-700"
                    style={{ width: `${batchProgressPct}%` }}
                  />
                </div>
                <p className="text-[11px] text-[#6A5F56]">
                  {isZh ? (
                    <>
                      东莞厚街工坊先单后产 ·{" "}
                      <span className="text-[#1E1815] font-medium">
                        {zhProd?.shipsWindow || product.shipsWindow}
                      </span>{" "}
                      · 全程 DDP 包税直达
                    </>
                  ) : (
                    <>
                      Dongguan Small-Batch Made-to-Order ·{" "}
                      <span className="text-[#1E1815]">{product.shipsWindow}</span>{" "}
                      via DDP Express
                    </>
                  )}
                </p>
              </div>

              {/* Colorway Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em]">
                  <span className="text-[#6A5F56]">
                    {isZh ? "皮料色泽" : "Leather State"}
                  </span>
                  <span className="text-[#1E1815]">{activeColorI18n.name}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {product.colorways.map((c) => {
                    const active = c.id === activeColor.id;
                    const cText = COLORWAY_I18N[c.id][locale];
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedColorId(c.id)}
                        className={`p-2.5 border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                          active
                            ? "border-[#1E1815] bg-[#F8F5F0]"
                            : "border-[#E6DFD5] bg-[#FFFFFF] hover:border-[#B87333]"
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: c.swatchHex }}
                        />
                        <span className="text-[11px] text-[#1E1815] leading-tight truncate">
                          {cText.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#6A5F56] leading-relaxed">
                  {activeColorI18n.patinaNote}
                </p>
              </div>

              {/* Unisex Dual-Track Size Selector + Cross-Brand Fit Finder */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]">
                      {isZh ? "男女同款尺码" : "Unisex Size"}
                    </span>
                    <div className="inline-flex border border-[#E6DFD5] bg-[#F8F5F0] text-[9.5px] font-mono">
                      {(
                        [
                          { id: "usMen", label: isZh ? "美男" : "US M" },
                          { id: "usWomen", label: isZh ? "美女" : "US W" },
                          { id: "cm", label: "CM" },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setSizeView(tab.id)}
                          className={`px-2 py-0.5 uppercase cursor-pointer ${
                            sizeView === tab.id
                              ? "bg-[#1E1815] text-[#F8F5F0]"
                              : "text-[#6A5F56] hover:text-[#1E1815]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    data-testid="open-fit-finder-button"
                    onClick={() => setIsFitFinderOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#B87333] hover:text-[#1E1815] underline underline-offset-4 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    {isZh
                      ? "跨品牌智能尺码换算（Nike / Samba / NB / CP）"
                      : "Find Your Fit (Nike / Samba / NB / CP)"}
                  </button>
                </div>

                {/* Size Grid EU 36-46 */}
                <div
                  className="grid grid-cols-4 sm:grid-cols-6 gap-1.5"
                  role="radiogroup"
                  aria-label="Select EU Size"
                >
                  {UNISEX_SIZE_CHART.map((s) => {
                    const active = s.eu === selectedEu;
                    const secondary =
                      sizeView === "usMen"
                        ? `M ${s.usMen}`
                        : sizeView === "usWomen"
                          ? `W ${s.usWomen}`
                          : `${s.footLengthCm}`;
                    return (
                      <button
                        key={s.eu}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-testid={`size-option-eu-${s.eu}`}
                        onClick={() => setSelectedEu(s.eu)}
                        className={`relative py-2.5 px-1 border text-center transition-colors cursor-pointer ${
                          active
                            ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                            : "border-[#E6DFD5] bg-[#FFFFFF] text-[#1E1815] hover:border-[#B87333]"
                        }`}
                      >
                        <span className="block font-mono text-xs font-medium">
                          {s.eu}
                        </span>
                        <span
                          className={`block font-mono text-[9px] mt-0.5 ${
                            active ? "text-[#C89D6C]" : "text-[#6A5F56]"
                          }`}
                        >
                          {secondary}
                        </span>
                        {s.lowStock && !active && (
                          <span
                            title="High demand size in Batch #01"
                            className="absolute top-1 right-1 w-1 h-1 rounded-full bg-[#B87333]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <p
                  data-testid="selected-size-summary"
                  className="font-mono text-[10.5px] text-[#6A5F56]"
                >
                  {isZh ? "当前已选：" : "Selected: "}
                  <span className="text-[#1E1815] font-medium">
                    EU {activeSizeObj.eu}
                  </span>{" "}
                  · {isZh ? "男码" : "US Men"} {activeSizeObj.usMen} /{" "}
                  {isZh ? "女码" : "US Women"} {activeSizeObj.usWomen} · UK{" "}
                  {activeSizeObj.uk} · {activeSizeObj.footLengthCm} cm
                </p>
              </div>

              {/* Primary Add to Bag CTA */}
              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  data-testid="pdp-add-to-bag-button"
                  onClick={handleAddToBag}
                  className="w-full py-4 px-6 bg-[#1E1815] text-[#F8F5F0] font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-[#B87333] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{isZh ? "已加入工坊购物袋" : "Reserved in Bag"}</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {isZh
                          ? `立即预订 Batch #01 — ${formatMoney(price, market)}`
                          : `Reserve Batch #01 — ${formatMoney(price, market)}`}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between text-[10.5px] text-[#6A5F56] pt-1">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#B87333]" />
                    {isZh ? "随盒附赠迷你蜂蜡护皮膏小样" : "Mini Beeswax Sample Included"}
                  </span>
                  <span>
                    {isZh ? "免费换码 · 14 天未穿可退" : "Free Size Exchange · 14-Day Return"}
                  </span>
                </div>
              </div>

              {/* Editorial Story Copy */}
              <div className="pt-4 border-t border-[#E6DFD5] space-y-3 text-xs leading-relaxed text-[#6A5F56]">
                <p className="text-[#1E1815]">
                  {isZh ? zhProd?.description || product.description : product.description}
                </p>
                <p>
                  {isZh ? zhProd?.editorialNote || product.editorialNote : product.editorialNote}
                </p>
              </div>

              {/* Collapsible Editorial Accordions */}
              <div className="divide-y divide-[#E6DFD5] border-t border-[#E6DFD5]">
                {accordions.map((item) => {
                  const isOpen = openAccordion === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        data-testid={`accordion-trigger-${item.id}`}
                        onClick={() => setOpenAccordion(isOpen ? "" : item.id)}
                        aria-expanded={isOpen}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1E1815]">
                          {item.title}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#6A5F56] shrink-0 transition-transform ${
                            isOpen ? "rotate-180 text-[#B87333]" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-5 space-y-2.5 text-xs text-[#6A5F56] leading-relaxed">
                          {item.body.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANATOMICAL CUTAWAY TEARDOWN */}
      <AnatomicalCutaway />

      {/* INTERACTIVE PATINA LAB */}
      <PatinaSlider compact />

      {/* RELATED LAUNCH SILHOUETTES */}
      <section className="py-20 bg-[#F8F5F0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B87333]">
                {isZh ? "共享东莞欧美缓震生胶大底" : "SHARED EUROPEAN CREPE PLATFORM"}
              </p>
              <h2 className="font-serif text-3xl text-[#1E1815] mt-1">
                {isZh ? "同系列创始批次鞋型" : "Also in Founding Batch #01"}
              </h2>
            </div>
            <Link
              href="/archive"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6A5F56] hover:text-[#1E1815]"
            >
              {isZh ? "前往 $95 微瑕特卖专区 →" : "View Pre-Patina Archive →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      <FitFinderModal
        isOpen={isFitFinderOpen}
        onClose={() => setIsFitFinderOpen(false)}
        onApplySize={(eu) => setSelectedEu(eu)}
      />
    </div>
  );
}
