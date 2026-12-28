"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { PatinaSlider } from "@/components/PatinaSlider";
import { HomeHeroDynamicPrice } from "@/components/HomeHeroDynamicPrice";

interface HomeClientProps {
  products: Product[];
}

export function HomeClient({ products }: HomeClientProps) {
  const { locale } = useStore();
  const isZh = locale === "zh";

  return (
    <div className="bg-[#F8F5F0]">
      {/* 1. ARCHITECTURAL EDITORIAL HERO */}
      <section className="relative border-b border-[#E6DFD5] bg-[#F8F5F0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-10 pb-16 sm:pt-14 sm:pb-24">
          {/* Top Technical Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E6DFD5] font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6A5F56]">
            <span>
              {isZh ? "第 01 期 · FOUNDING BATCH #01 创始发售" : "ISSUE 01 · FOUNDING BATCH #01"}
            </span>
            <span className="hidden sm:inline">
              {isZh
                ? "1.5MM LWG 头层植鞣牛皮 · 欧美专楦 EU-D26"
                : "1.5MM LWG VEG-TAN COWHIDE · LAST EU-D26"}
            </span>
            <span className="text-[#B87333]">
              {isZh ? "东莞厚街工坊 · 小批量先单后产" : "DONGGUAN ATELIER · SMALL-BATCH MTO"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
                  {isZh
                    ? "SECOND SKIN, SHAPED BY TIME"
                    : "时间养成的第二层皮肤"}
                </p>
                <h1 className="font-serif text-5xl sm:text-6xl xl:text-[64px] font-light text-[#1E1815] leading-[1.06] tracking-[-0.01em]">
                  {isZh ? (
                    <>
                      时间养成的
                      <span className="block italic font-normal text-[#B87333] mt-1.5">
                        第二层皮肤。
                      </span>
                    </>
                  ) : (
                    <>
                      Second skin,
                      <span className="block italic font-normal text-[#B87333] mt-1">
                        shaped by time.
                      </span>
                    </>
                  )}
                </h1>
              </div>

              <p className="text-sm sm:text-[15px] leading-[1.85] text-[#6A5F56] max-w-md">
                {isZh
                  ? "未涂饰的 1.5mm LWG 头层天然植鞣牛皮，将日照与步履忠实铭刻为温润琥珀包浆；内部藏入 EVA 缓震生胶杯状大底，开箱即享每日 15,000 步软弹脚感。"
                  : "Undyed 1.5mm vegetable-tanned leather that records sunlight and distance in living honey-amber patina—united with a hidden EVA cushioned natural crepe sole engineered for 15,000 daily steps."}
              </p>

              {/* Dynamic Geo-Pinned Hero Price & Batch CTA */}
              <HomeHeroDynamicPrice />

              {/* Spec Trio */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E6DFD5]">
                <div>
                  <p className="font-mono text-base text-[#1E1815]">1.5mm</p>
                  <p className="text-[10.5px] tracking-[0.08em] text-[#6A5F56] mt-0.5">
                    {isZh ? "LWG 头层植鞣皮" : "LWG Veg-Tan Hide"}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-base text-[#1E1815]">0%</p>
                  <p className="text-[10.5px] tracking-[0.08em] text-[#6A5F56] mt-0.5">
                    {isZh ? "重金属铬 / 塑料涂层" : "Chrome / Plastic"}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-base text-[#1E1815]">15–18d</p>
                  <p className="text-[10.5px] tracking-[0.08em] text-[#6A5F56] mt-0.5">
                    {isZh ? "小批工坊排产交付" : "Batch Craft Lead"}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Architectural Gallery Frame */}
            <div className="lg:col-span-7">
              <div className="relative bg-[#FFFFFF] p-3 sm:p-4 border border-[#E6DFD5]">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F1ECE3]">
                  <img
                    src="/images/hero-editorial.png"
                    alt="NUME STUDIO 01 / GAT Nume natural vegetable-tanned leather sneakers on travertine plinth"
                    className="w-full h-full object-cover"
                  />
                  {/* Quiet Caption Plaque */}
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#F8F5F0]/92 backdrop-blur-sm border border-[#E6DFD5] px-4 py-3 flex items-center justify-between gap-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B87333]">
                        {isZh ? "作品 01 · 原色初生 NUME" : "OBJECT 01 · NATURAL NUME"}
                      </p>
                      <p className="font-serif text-base text-[#1E1815] mt-0.5">
                        {isZh
                          ? "01 / GAT Nume 解构植鞣德训鞋 · 创始批次 #01"
                          : "01 / GAT Nume — Founding Batch #01"}
                      </p>
                    </div>
                    <Link
                      href="/product/gat-nume"
                      className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#1E1815] hover:text-[#B87333] inline-flex items-center gap-1 shrink-0"
                    >
                      {isZh ? "查看" : "Inspect"}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LAUNCH 3-SILHOUETTE MATRIX */}
      <section id="collection" className="py-24 sm:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
                {isZh
                  ? "首发黄金三剑客 · 共享东莞欧美缓震生胶大底"
                  : "THE LAUNCH TRIO · SHARED EUROPEAN CREPE PLATFORM"}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#1E1815] leading-tight">
                {isZh ? "三款廓形，同一张会呼吸的原皮。" : "Three silhouettes. One living hide."}
              </h2>
            </div>
            <p className="text-sm text-[#6A5F56] max-w-md leading-relaxed">
              {isZh
                ? "三款首发鞋型共用经欧美脚型验证的缓震生胶大底（LAST EU-D26）与 1.5mm LWG 头层植鞣牛皮。悬停切换视角，点击色卡实时预览原色、胡桃棕与茶芯黑。"
                : "Every silhouette shares our Dongguan European-contoured cushioned cupsole (LAST EU-D26) and 1.5mm LWG vegetable-tanned upper. Hover to inspect form; toggle swatches to preview leather states."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PATINA TIME SLIDER */}
      <PatinaSlider />

      {/* 4. TRANSPARENT CRAFT & BENCHMARK COMPARISON */}
      <section className="py-24 sm:py-28 bg-[#F8F5F0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
                {isZh
                  ? "混合工艺破局 · 拒绝 $800 收藏溢价与木板硬底"
                  : "HYBRID ENGINEERING · NO $800 TAX, NO RIGID WOODEN SOLE"}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#1E1815] leading-[1.12]">
                {isZh
                  ? "保留手工植鞣灵魂，兼得现代开箱舒适。"
                  : "Artisanal soul without the collector penalty."}
              </h2>
              <p className="text-sm leading-[1.85] text-[#6A5F56]">
                {isZh
                  ? "日本顶级手工植鞣球鞋动辄 $800 以上，且采用全皮硬底——既磨脚不防滑又畏惧雨水；欧洲奢侈品德训鞋售价 $650，却在铬鞣皮表面喷涂厚重塑料漆，永远无法养成温润包浆。"
                  : "Japanese collector vegetable-tanned sneakers cost $800+ and rely on slippery stacked-leather outsoles unfit for rain or long city commutes. Luxury European GATs cost $650 yet spray thick plastic pigment over chrome-tanned hides that never develop patina."}
              </p>
              <p className="text-sm leading-[1.85] text-[#6A5F56]">
                {isZh
                  ? "我们直连东莞厚街合作外贸真皮鞋厂，以小批量先单后产消灭库存浪费，把 45% 物料成本全部砸进 LWG 金级植鞣牛皮与 Ortholite® + EVA 复合缓震系统，最终定价锚定 $175 USD（英区 £134 免关税）。"
                  : "By cutting directly inside our partner artisanal workshop in Houjie, Dongguan—on a made-to-order Founding Batch cadence—we invest 45% of BOM strictly into LWG Gold full-grain hide and Ortholite® + EVA cushioning."}
              </p>
              <div className="pt-2">
                <Link
                  href="/product/gat-nume#cutaway"
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#1E1815] border-b border-[#1E1815] pb-1 hover:text-[#B87333] hover:border-[#B87333] transition-colors"
                >
                  {isZh ? "查看「一刀纵切」横截面结构实证" : "Inspect Longitudinal Cutaway Teardown"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#FFFFFF] p-3 border border-[#E6DFD5]">
                <div className="aspect-[16/10] overflow-hidden bg-[#F1ECE3]">
                  <img
                    src="/images/atelier-craft.png"
                    alt="Dongguan artisanal footwear workshop inspecting natural vegetable-tanned cowhide leather"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-2 pt-3 pb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#6A5F56]">
                  <span>{isZh ? "广东东莞 · 厚街合作匠人工坊" : "HOUJIE ATELIER · DONGGUAN"}</span>
                  <span>{isZh ? "3.55 尺避瑕耗皮 · AQL 1.5 全检" : "3.55 SQ.FT HIDE / PAIR · AQL 1.5 QC"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Objective GEO-Readable Comparison Ledger */}
          <div className="bg-[#FFFFFF] border border-[#E6DFD5] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#E6DFD5] font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6A5F56]">
                  <th className="py-4 px-6">{isZh ? "核心参数维度" : "Specification"}</th>
                  <th className="py-4 px-6 bg-[#1E1815] text-[#F8F5F0]">
                    NUME STUDIO (01 / GAT)
                  </th>
                  <th className="py-4 px-6">
                    {isZh ? "日本手工植鞣收藏鞋" : "Tokyo Collector Veg-Tan"}
                  </th>
                  <th className="py-4 px-6">
                    {isZh ? "奢侈品设计师德训鞋" : "Luxury Designer GAT"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6DFD5] text-xs">
                <tr>
                  <td className="py-4 px-6 font-mono text-[11px] text-[#6A5F56]">
                    {isZh ? "官网直销定价" : "DIRECT PRICE"}
                  </td>
                  <td className="py-4 px-6 font-mono font-medium text-[#1E1815] bg-[#F8F5F0]">
                    {isZh ? "$175 USD / £134 英国免关税" : "$175 USD / £134 UK Duty-Free"}
                  </td>
                  <td className="py-4 px-6 text-[#6A5F56]">$540 – $1,100+</td>
                  <td className="py-4 px-6 text-[#6A5F56]">$650 – $720</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-mono text-[11px] text-[#6A5F56]">
                    {isZh ? "鞋面皮料工艺" : "UPPER LEATHER"}
                  </td>
                  <td className="py-4 px-6 text-[#1E1815] bg-[#F8F5F0]">
                    {isZh
                      ? "1.5mm LWG 头层微蜡植鞣牛皮（0% 铬鞣）"
                      : "1.5mm LWG Semi-Waxed Veg-Tan (0% Chrome)"}
                  </td>
                  <td className="py-4 px-6 text-[#6A5F56]">
                    {isZh ? "无防护素色植鞣皮（遇水易留印）" : "Raw Undyed Veg-Tan (Unprotected)"}
                  </td>
                  <td className="py-4 px-6 text-[#6A5F56]">
                    {isZh ? "重金属铬鞣喷漆覆盖小牛皮" : "Chrome-Tanned Pigment-Coated Calf"}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-mono text-[11px] text-[#6A5F56]">
                    {isZh ? "鞋底与通勤脚感" : "OUTSOLE & COMFORT"}
                  </td>
                  <td className="py-4 px-6 text-[#1E1815] bg-[#F8F5F0]">
                    {isZh
                      ? "360° 车线天然生胶底 + 内嵌 EVA + Ortholite®"
                      : "Stitched Natural Crepe + Embedded EVA + Ortholite®"}
                  </td>
                  <td className="py-4 px-6 text-[#6A5F56]">
                    {isZh ? "纯皮硬底（脚感僵硬、雨天打滑）" : "Rigid Stacked Leather (Slippery / Hard)"}
                  </td>
                  <td className="py-4 px-6 text-[#6A5F56]">
                    {isZh ? "常规平底橡胶杯状底" : "Standard Flat Rubber Cupsole"}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-mono text-[11px] text-[#6A5F56]">
                    {isZh ? "时间养色潜力" : "PATINA POTENTIAL"}
                  </td>
                  <td className="py-4 px-6 text-[#B87333] font-medium bg-[#F8F5F0]">
                    {isZh
                      ? "180 天完整蜜蜡琥珀 → 深古铜包浆"
                      : "Full 180-Day Amber-Bronze Evolution"}
                  </td>
                  <td className="py-4 px-6 text-[#6A5F56]">
                    {isZh ? "可养色（惧水且不易打理）" : "Full Patina (Water Sensitive)"}
                  </td>
                  <td className="py-4 px-6 text-[#6A5F56]">
                    {isZh ? "无法养色（表面漆膜隔绝氧化）" : "None (Coated Surface)"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. DUAL EDITORIAL PORTALS */}
      <section className="border-t border-[#E6DFD5] bg-[#FFFFFF]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E6DFD5]">
          <Link
            href="/archive"
            className="group p-10 sm:p-16 flex flex-col justify-between gap-8 hover:bg-[#F8F5F0] transition-colors"
          >
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B87333]">
                {isZh ? "穿搭型录与退货残值循环回收" : "STORIES & ZERO-WASTE RECOVERY"}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#1E1815]">
                {isZh ? "Lookbook 型录 & 微瑕养色特卖专区" : "Lookbook & Studio Pre-Patina Archive"}
              </h3>
              <p className="text-sm text-[#6A5F56] max-w-md leading-relaxed">
                {isZh
                  ? "浏览纽约、墨尔本与伦敦实穿养色档案，并在 Studio Pre-Patina Archive 以 $95（不退不换）捡漏室内试穿微折痕孤品。"
                  : "Explore lived-in wear journals across New York, Melbourne, and London—plus one-of-one indoor try-on studio pairs transparently offered at $95 (final sale)."}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#1E1815] group-hover:text-[#B87333] transition-colors">
              {isZh ? "进入型录与 $95 微瑕专区" : "Enter Stories & $95 Archive"}
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            href="/wholesale"
            className="group p-10 sm:p-16 flex flex-col justify-between gap-8 hover:bg-[#F8F5F0] transition-colors"
          >
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B87333]">
                {isZh ? "全球独立买手店与原牛店 B2B 试销" : "GLOBAL BOUTIQUE STOCKISTS · B2B"}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#1E1815]">
                {isZh ? "12–15 双精品买手店轻量试销包" : "12–15 Pairs Boutique Starter Pack"}
              </h3>
              <p className="text-sm text-[#6A5F56] max-w-md leading-relaxed">
                {isZh
                  ? "专为欧美澳独立男装、赤耳原牛与先锋买手店打造：$88/双批发价，东莞直发 DDP 包税到店，免费附赠 90 天养色陈列样鞋。"
                  : "Designed for independent menswear, selvedge denim, and concept stores. $88/pair wholesale with DDP door-to-door air express and complimentary patinated display pair."}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#1E1815] group-hover:text-[#B87333] transition-colors">
              {isZh ? "申请买手店试销配额" : "Apply for Boutique Allocation"}
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
