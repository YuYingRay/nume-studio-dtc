"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Info, Sparkles } from "lucide-react";
import { ARCHIVE_ITEMS, LOOKBOOK_STORIES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatMoney } from "@/lib/geo-pricing";
import { ARCHIVE_ZH, LOOKBOOK_ZH } from "@/lib/i18n";

export function ArchiveClient() {
  const { locale, market, addItem, items } = useStore();
  const isZh = locale === "zh";
  const [sizeFilter, setSizeFilter] = useState<number | "all">("all");

  const availableSizes = Array.from(
    new Set(ARCHIVE_ITEMS.map((item) => item.euSize))
  ).sort((a, b) => a - b);

  const filteredArchive =
    sizeFilter === "all"
      ? ARCHIVE_ITEMS
      : ARCHIVE_ITEMS.filter((i) => i.euSize === sizeFilter);

  return (
    <div className="bg-[#F8F5F0]">
      {/* UPPER HALF: LOOKBOOK STORIES */}
      <section className="border-b border-[#E6DFD5]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-14 pb-20 sm:pt-20 sm:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-10 border-b border-[#E6DFD5]">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
                {isZh ? "NUME STORIES · 全球实穿穿搭型录" : "NUME STORIES · FIELD WEAR JOURNAL"}
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#1E1815] leading-[1.08]">
                {isZh ? (
                  <>
                    行走于城市石板，
                    <span className="block italic text-[#6A5F56] mt-1">
                      以温润肌理记录时光。
                    </span>
                  </>
                ) : (
                  <>
                    Worn across pavement,
                    <span className="block italic text-[#6A5F56] mt-1">
                      recorded in warm grain.
                    </span>
                  </>
                )}
              </h1>
            </div>
            <div className="lg:col-span-5 lg:text-right space-y-3">
              <p className="text-sm text-[#6A5F56] leading-relaxed">
                {isZh
                  ? "来自纽约、墨尔本与伦敦早期试穿者的无滤镜真实养色记录；页面下半部分同步开放 Studio Pre-Patina 微瑕样鞋回收特卖专区。"
                  : "Unretouched styling studies from early wear-testers in New York, Melbourne, and London—followed below by our circular Studio Pre-Patina Archive."}
              </p>
              <a
                href="#pre-patina-archive"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B87333] hover:text-[#1E1815]"
              >
                {isZh ? "直达 $95 微瑕养色特卖专区 ↓" : "Jump to $95 Pre-Patina Archive ↓"}
              </a>
            </div>
          </div>

          {/* Editorial Asymmetric Lookbook Grid */}
          <div className="space-y-20">
            {LOOKBOOK_STORIES.map((story, idx) => {
              const reverse = idx % 2 === 1;
              const zhStory = LOOKBOOK_ZH[story.id];
              return (
                <article
                  key={story.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  <div
                    className={`lg:col-span-7 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="bg-[#FFFFFF] border border-[#E6DFD5] p-3">
                      <div className="aspect-[4/5] sm:aspect-[16/13] overflow-hidden bg-[#F1ECE3]">
                        <img
                          src={story.image}
                          alt={isZh ? zhStory?.title || story.title : story.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#B87333] pb-3 border-b border-[#E6DFD5]">
                      <span>{isZh ? zhStory?.issueNumber : story.issueNumber}</span>
                      <span>{isZh ? zhStory?.patinaDay : story.patinaDay}</span>
                    </div>

                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6A5F56]">
                        {isZh ? zhStory?.location : story.location}
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1E1815] mt-1.5 leading-tight">
                        {isZh ? zhStory?.title : story.title}
                      </h2>
                    </div>

                    <p className="text-sm text-[#6A5F56] leading-[1.85]">
                      {isZh ? zhStory?.narrative : story.narrative}
                    </p>

                    <p className="text-xs text-[#1E1815]/80 border-l-2 border-[#C89D6C] pl-3.5 leading-relaxed">
                      {isZh ? zhStory?.stylingNote : story.stylingNote}
                    </p>

                    <div className="pt-2">
                      <Link
                        href={`/product/${story.featuredSlug}?color=${story.featuredColor}`}
                        className="inline-flex items-center gap-2 border border-[#1E1815] bg-[#FFFFFF] px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#1E1815] hover:bg-[#1E1815] hover:text-[#F8F5F0] transition-colors"
                      >
                        <span>
                          {isZh
                            ? `选购同款：${zhStory?.featuredLabel}`
                            : `Shop ${story.featuredLabel}`}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOWER HALF: STUDIO PRE-PATINA ARCHIVE ($95 FINAL SALE RECOVERY) */}
      <section
        id="pre-patina-archive"
        className="py-20 sm:py-28 bg-[#FFFFFF]"
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
                {isZh
                  ? "退货残值高价回收闭环 · STUDIO PRE-PATINA ARCHIVE"
                  : "CIRCULAR ATELIER RECOVERY · STUDIO PRE-PATINA ARCHIVE"}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#1E1815] leading-tight">
                {isZh ? "微瑕养色孤品特卖 — " : "Pre-Patina Studio Samples — "}
                <span className="italic text-[#B87333]">
                  {formatMoney(ARCHIVE_ITEMS[0].archivePrices[market], market)}
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F8F5F0] border border-[#E6DFD5] p-4 text-xs text-[#6A5F56] leading-relaxed flex gap-3">
                <Info className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
                <p>
                  {isZh ? (
                    <>
                      天然植鞣皮室内试穿极易产生轻微折痕。我们绝不销毁这些优质样鞋与换码回收鞋，而是经专业清洁与雪松木定型后在此诚实公示，以{" "}
                      <strong className="text-[#1E1815]">
                        {formatMoney(ARCHIVE_ITEMS[0].archivePrices[market], market)}（售出不退不换）
                      </strong>{" "}
                      回馈给养色同好。
                    </>
                  ) : (
                    <>
                      Because raw vegetable-tanned leather develops subtle try-on
                      creases immediately, indoor fitting returns and editorial
                      showroom samples are never destroyed—they are sanitized,
                      cedar-treed, and offered honestly here at{" "}
                      <strong className="text-[#1E1815]">
                        {formatMoney(ARCHIVE_ITEMS[0].archivePrices[market], market)}{" "}
                        (Final Sale · Non-Returnable)
                      </strong>
                      .
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Size Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E6DFD5]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6A5F56] mr-2">
                {isZh ? "按尺码筛选：" : "Filter Size:"}
              </span>
              <button
                type="button"
                onClick={() => setSizeFilter("all")}
                className={`px-3 py-1.5 border font-mono text-[10.5px] uppercase cursor-pointer ${
                  sizeFilter === "all"
                    ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                    : "border-[#E6DFD5] bg-[#F8F5F0] text-[#1E1815] hover:border-[#B87333]"
                }`}
              >
                {isZh ? `全部孤品 (${ARCHIVE_ITEMS.length})` : `All Pairs (${ARCHIVE_ITEMS.length})`}
              </button>
              {availableSizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSizeFilter(sz)}
                  className={`px-3 py-1.5 border font-mono text-[10.5px] uppercase cursor-pointer ${
                    sizeFilter === sz
                      ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                      : "border-[#E6DFD5] bg-[#F8F5F0] text-[#1E1815] hover:border-[#B87333]"
                  }`}
                >
                  EU {sz}
                </button>
              ))}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B87333]">
              {isZh
                ? "本地海外质检仓现货 · 3–5 天极速发出"
                : "SHIPS IN 3–5 DAYS FROM LOCAL INSPECTION HUBS"}
            </span>
          </div>

          {/* Archive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredArchive.map((item) => {
              const archiveKey = `archive-${item.id}`;
              const alreadyInBag = items.some((i) => i.key === archiveKey);
              const archivePrice = item.archivePrices[market];
              const retailPrice = item.retailPrices[market];
              const zhArch = ARCHIVE_ZH[item.id];

              return (
                <article
                  key={item.id}
                  data-testid={`archive-card-${item.id}`}
                  className="flex flex-col bg-[#F8F5F0] border border-[#E6DFD5]"
                >
                  <div className="relative aspect-[4/5] bg-[#F1ECE3] border-b border-[#E6DFD5] overflow-hidden">
                    <img
                      src={item.image}
                      alt={isZh ? zhArch?.title || item.title : item.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#1E1815] text-[#F8F5F0] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                      {item.archiveCode} · EU {item.euSize}
                    </span>
                    <span className="absolute bottom-3 left-3 bg-[#FFFFFF]/92 border border-[#E6DFD5] px-2.5 py-1 font-mono text-[9.5px] text-[#B87333]">
                      {isZh ? zhArch?.patinaAge : item.patinaAge}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-[#FFFFFF]">
                    <div className="space-y-2">
                      <h3 className="font-serif text-lg text-[#1E1815] leading-snug">
                        {isZh ? zhArch?.title : item.title}
                      </h3>

                      <div className="flex items-baseline gap-2.5 font-mono">
                        <span className="text-base font-medium text-[#B87333]">
                          {formatMoney(archivePrice, market)}
                        </span>
                        <span className="text-xs text-[#6A5F56] line-through">
                          {formatMoney(retailPrice, market)}
                        </span>
                        <span className="text-[10px] uppercase text-[#6A5F56]">
                          {isZh ? "不退不换" : "FINAL SALE"}
                        </span>
                      </div>

                      <p className="font-mono text-[10px] text-[#1E1815]">
                        EU {item.euSize} ({item.usSizeLabel}) ·{" "}
                        {isZh ? zhArch?.conditionGrade : item.conditionGrade}
                      </p>

                      <p className="text-xs text-[#6A5F56] leading-relaxed">
                        {isZh ? zhArch?.conditionNote : item.conditionNote}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={alreadyInBag}
                      data-testid={`archive-add-${item.id}`}
                      onClick={() =>
                        addItem(
                          {
                            key: archiveKey,
                            productId: item.id,
                            slug: item.productSlug,
                            name: `${isZh ? zhArch?.title || item.title : item.title} (${item.archiveCode})`,
                            colorwayName: isZh
                              ? zhArch?.colorwayName || item.colorwayName
                              : item.colorwayName,
                            euSize: item.euSize,
                            usSizeLabel: item.usSizeLabel,
                            prices: item.archivePrices,
                            image: item.image,
                            shippingNote: isZh
                              ? "微瑕养色孤品 · 售出不退换 · 3–5 天现货发出"
                              : "Pre-Patina Archive · Final Sale · Ships in 3–5 Days",
                            isArchive: true,
                          },
                          true
                        )
                      }
                      className={`w-full py-3 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        alreadyInBag
                          ? "bg-[#E6DFD5] text-[#6A5F56] cursor-default"
                          : "bg-[#1E1815] text-[#F8F5F0] hover:bg-[#B87333]"
                      }`}
                    >
                      {alreadyInBag ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{isZh ? "已锁入购物袋" : "Claimed in Bag"}</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>
                            {isZh
                              ? `锁定 1-of-1 孤品 — ${formatMoney(archivePrice, market)}`
                              : `Claim 1-of-1 Pair — ${formatMoney(archivePrice, market)}`}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
