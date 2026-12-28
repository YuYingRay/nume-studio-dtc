"use client";

import React, { useState } from "react";
import { Layers, ShieldCheck } from "lucide-react";
import { CUTAWAY_HOTSPOTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { CUTAWAY_ZH } from "@/lib/i18n";

export function AnatomicalCutaway() {
  const { locale } = useStore();
  const isZh = locale === "zh";
  const [activeId, setActiveId] = useState<string>(CUTAWAY_HOTSPOTS[0].id);

  const activeLayer =
    CUTAWAY_HOTSPOTS.find((h) => h.id === activeId) || CUTAWAY_HOTSPOTS[0];
  const zhLayer = CUTAWAY_ZH[activeLayer.id];

  return (
    <section
      id="cutaway"
      className="py-20 sm:py-28 bg-[#FFFFFF] border-y border-[#E6DFD5]"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
              {isZh
                ? "「一刀纵切」鞋身横截面交互解构 · ANATOMICAL CUTAWAY"
                : "ANATOMICAL CUTAWAY TEARDOWN · 「一刀纵切」结构实证"}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#1E1815] leading-[1.12]">
              {isZh
                ? "拒绝胶水遮掩，四层真材实料一览无余。"
                : "Nothing hidden behind glue or paint."}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#6A5F56] leading-relaxed">
              {isZh
                ? "我们将创始批次样鞋沿中轴线一刀纵切两半，供您在下单前逐层检视头层植鞣牛皮、无铬小牛皮内里、Ortholite 鞋垫与内嵌 EVA 缓震生胶底。点击下方编号热区查看详情。"
                : "We band-sawed a Founding Batch sample straight down the center so you can inspect all four structural layers before ordering. Click any numbered hotspot below."}
            </p>
          </div>
        </div>

        {/* Interactive Diagram + Spec Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E6DFD5] bg-[#F8F5F0]">
          {/* Left: Interactive Hotspot Image */}
          <div className="lg:col-span-7 relative border-b lg:border-b-0 lg:border-r border-[#E6DFD5] bg-[#F8F5F0]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src="/images/cutaway-teardown.png"
                alt="Longitudinal cutaway teardown showing 1.5mm veg-tan cowhide, calfskin lining, Ortholite arch footbed, and EVA cushioned crepe sole"
                className="w-full h-full object-cover"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 border border-[#1E1815]/5"
              />

              {/* Interactive Hotspots */}
              {CUTAWAY_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeLayer.id;
                const spotZh = CUTAWAY_ZH[spot.id];
                return (
                  <button
                    key={spot.id}
                    type="button"
                    data-testid={`cutaway-hotspot-${spot.id}`}
                    onClick={() => setActiveId(spot.id)}
                    style={{
                      left: `${spot.xPercent}%`,
                      top: `${spot.yPercent}%`,
                    }}
                    aria-label={
                      isZh
                        ? `查看第 ${spot.number} 层：${spotZh?.title || spot.zhTitle}`
                        : `Inspect layer ${spot.number}: ${spot.title}`
                    }
                    className="group absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <span className="relative flex h-9 w-9 items-center justify-center">
                      {isActive && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B87333]/45" />
                      )}
                      <span
                        className={`relative inline-flex h-8 w-8 rounded-full items-center justify-center font-mono text-[11px] font-medium border transition-colors ${
                          isActive
                            ? "bg-[#B87333] text-[#FFFFFF] border-[#FFFFFF] shadow-lg"
                            : "bg-[#1E1815]/90 text-[#F8F5F0] border-[#F8F5F0]/80 group-hover:bg-[#B87333]"
                        }`}
                      >
                        {spot.number}
                      </span>
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-3 left-4 bg-[#FFFFFF]/90 backdrop-blur-sm border border-[#E6DFD5] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6A5F56]">
                {isZh
                  ? "中轴纵切剖面 · EU 42 实拍样鞋 · 1:1 结构"
                  : "LONGITUDINAL SECTION · EU 42 SAMPLE · SCALE 1:1"}
              </div>
            </div>
          </div>

          {/* Right: Layer Selector & Engineering Detail */}
          <div className="lg:col-span-5 bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between gap-6">
            {/* 4 Layer Selector Strip */}
            <div className="grid grid-cols-4 gap-2">
              {CUTAWAY_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeLayer.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    data-testid={`cutaway-tab-${spot.id}`}
                    onClick={() => setActiveId(spot.id)}
                    className={`py-2.5 px-2 border font-mono text-[11px] transition-colors cursor-pointer ${
                      isActive
                        ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                        : "border-[#E6DFD5] bg-[#F8F5F0] text-[#6A5F56] hover:border-[#B87333] hover:text-[#1E1815]"
                    }`}
                  >
                    {isZh ? `第 ${spot.number} 层` : `LAYER ${spot.number}`}
                  </button>
                );
              })}
            </div>

            {/* Active Layer Detail */}
            <div
              data-testid="cutaway-active-detail"
              className="flex-1 flex flex-col justify-center space-y-4 py-2"
            >
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#B87333]">
                <Layers className="w-3.5 h-3.5" />
                <span>
                  {isZh
                    ? `结构层 ${activeLayer.number} · ${zhLayer?.metric || activeLayer.metric}`
                    : `LAYER ${activeLayer.number} · ${activeLayer.metric}`}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl text-[#1E1815] leading-tight">
                  {isZh ? zhLayer?.title || activeLayer.zhTitle : activeLayer.title}
                </h3>
                <p className="font-mono text-xs text-[#6A5F56] mt-1">
                  {isZh ? activeLayer.title : activeLayer.zhTitle}
                </p>
              </div>

              <p className="text-sm text-[#1E1815]/85 leading-relaxed">
                {isZh ? zhLayer?.summary : activeLayer.summary}
              </p>

              <p className="text-xs text-[#6A5F56] leading-relaxed border-l-2 border-[#B87333] pl-3.5">
                {isZh ? zhLayer?.engineeringDetail : activeLayer.engineeringDetail}
              </p>
            </div>

            {/* Supplier Certification Footer */}
            <div className="pt-4 border-t border-[#E6DFD5] flex items-center gap-2.5 font-mono text-[10.5px] text-[#6A5F56]">
              <ShieldCheck className="w-4 h-4 text-[#B87333] shrink-0" />
              <span>{isZh ? zhLayer?.supplierSpec : activeLayer.supplierSpec}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
