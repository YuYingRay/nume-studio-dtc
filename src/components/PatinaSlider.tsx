"use client";

import React, { useCallback, useRef, useState } from "react";
import { MoveHorizontal, Sun, Droplets, Sparkles } from "lucide-react";
import { PATINA_STAGES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { PATINA_ZH } from "@/lib/i18n";

interface PatinaSliderProps {
  compact?: boolean;
}

export function PatinaSlider({ compact = false }: PatinaSliderProps) {
  const { locale } = useStore();
  const isZh = locale === "zh";

  const [sliderVal, setSliderVal] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentDay =
    sliderVal <= 0
      ? 1
      : sliderVal === 50
        ? 90
        : sliderVal >= 100
          ? 180
          : Math.max(1, Math.round(1 + (sliderVal / 100) * 179));

  const stageIdx = sliderVal < 30 ? 0 : sliderVal < 75 ? 1 : 2;
  const baseStage = PATINA_STAGES[stageIdx];
  const zhStage = PATINA_ZH[stageIdx];

  const day90Opacity = Math.min(1, Math.max(0, sliderVal / 50));
  const day180Opacity = Math.min(1, Math.max(0, (sliderVal - 50) / 50));

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderVal(Math.min(100, Math.max(0, Math.round(pct))));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="patina"
      className={`${
        compact ? "py-14" : "py-24 sm:py-32"
      } bg-[#FFFFFF] border-y border-[#E6DFD5]`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
              {isZh
                ? "有生命的皮革 · 交互式植鞣养色实验室"
                : "LIVING MATERIAL · INTERACTIVE PATINA LAB"}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#1E1815] leading-[1.12]">
              {isZh ? (
                <>
                  左右拖拽时间，见证原皮包浆。
                  <span className="block italic text-[#6A5F56] font-normal mt-1">
                    从 Day 01 初生米白到 Day 180 深古铜光泽。
                  </span>
                </>
              ) : (
                <>
                  Drag time across raw leather.
                  <span className="block italic text-[#6A5F56] font-normal mt-1">
                    From Day 01 ivory to Day 180 burnished bronze.
                  </span>
                </>
              )}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right space-y-2">
            <p className="text-sm text-[#6A5F56] leading-relaxed">
              {isZh
                ? "普通喷漆白鞋穿半年便发黄龟裂；未经塑料涂饰的 1.5mm LWG 头层植鞣牛皮会自然吸收阳光、空气与蜂蜡，越穿越温润深邃。"
                : "Conventional white sneakers decay—paint cracks and synthetic soles yellow. Uncoated 1.5mm LWG vegetable-tanned cowhide absorbs sunlight, rainfall, and natural wax to become richer every week."}
            </p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#B87333]">
              {isZh
                ? "拖拽滑块或点击下方天数节点，实时对比皮质演变"
                : "植鞣养色时光滑块 · DRAG HANDLE OR SELECT MILESTONE"}
            </p>
          </div>
        </div>

        {/* Main Interactive Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E6DFD5] bg-[#F8F5F0]">
          {/* Left: Draggable Patina Canvas */}
          <div className="lg:col-span-8 relative border-b lg:border-b-0 lg:border-r border-[#E6DFD5]">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              data-testid="patina-slider-stage"
              className="relative aspect-[4/3] w-full overflow-hidden select-none touch-none cursor-ew-resize bg-[#F5F0E8]"
            >
              {/* Layer 1: Day 01 Raw Natural Nume */}
              <img
                src="/images/patina-day01.png"
                alt="Day 01 Raw Natural Nume Vegetable-Tanned Leather Sneaker"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Layer 2: Aged Patina Evolution */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: `inset(0 ${100 - sliderVal}% 0 0)`,
                }}
              >
                <img
                  src="/images/patina-day90.png"
                  alt="Day 90 Beeswax Amber Patina Sneaker"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-150"
                  style={{ opacity: Math.max(0.35, day90Opacity) }}
                />
                <img
                  src="/images/patina-day180.png"
                  alt="Day 180 Deep Aged Bronze Patina Sneaker"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-150"
                  style={{ opacity: day180Opacity }}
                />
              </div>

              {/* Vertical Hairline & Drag Handle */}
              <div
                className="absolute inset-y-0 z-20 pointer-events-none"
                style={{ left: `${sliderVal}%` }}
              >
                <div className="w-[1.5px] h-full bg-[#1E1815]/80 -translate-x-1/2" />
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#1E1815] text-[#F8F5F0] border-2 border-[#F8F5F0] shadow-xl flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4 stroke-[1.6]" />
                </div>
              </div>

              {/* Top Corner Editorial Badges */}
              <div className="absolute top-4 left-4 z-10 bg-[#1E1815]/88 text-[#F8F5F0] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] pointer-events-none">
                DAY {String(currentDay).padStart(3, "0")} ·{" "}
                {currentDay >= 135
                  ? isZh
                    ? "深古铜包浆"
                    : "DEEP BRONZE"
                  : currentDay >= 55
                    ? isZh
                      ? "琥珀蜜蜡"
                      : "BEESWAX AMBER"
                    : isZh
                      ? "初生原色"
                      : "EARLY WARMTH"}
              </div>
              <div className="absolute top-4 right-4 z-10 bg-[#FFFFFF]/92 text-[#1E1815] border border-[#E6DFD5] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] pointer-events-none">
                {isZh ? "DAY 001 · 初生原色" : "DAY 001 · RAW NATURAL"}
              </div>

              {/* Bottom Scrubber Bar */}
              <div
                className="absolute bottom-4 inset-x-4 z-20 bg-[#FFFFFF]/92 backdrop-blur-sm border border-[#E6DFD5] px-4 py-2.5 flex items-center gap-4"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6A5F56] shrink-0">
                  DAY 01
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderVal}
                  aria-label="Scrub vegetable-tanned leather patina timeline from Day 1 to Day 180"
                  data-testid="patina-range-input"
                  onChange={(e) => setSliderVal(Number(e.target.value))}
                  className="patina-range flex-1 h-[2px] bg-[#E6DFD5] cursor-ew-resize"
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B87333] shrink-0">
                  DAY 180
                </span>
              </div>
            </div>
          </div>

          {/* Right: Live Patina Telemetry & Stage Controls */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#FFFFFF]">
            <div className="space-y-6">
              {/* Preset Stage Buttons */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    id: "day-01",
                    label: "Day 01",
                    sub: isZh ? "初生原色" : "Raw",
                    val: 0,
                  },
                  {
                    id: "day-90",
                    label: "Day 90",
                    sub: isZh ? "琥珀蜜蜡" : "Amber",
                    val: 50,
                  },
                  {
                    id: "day-180",
                    label: "Day 180",
                    sub: isZh ? "深古铜" : "Bronze",
                    val: 100,
                  },
                ].map((preset) => {
                  const isActive =
                    (preset.val === 0 && sliderVal < 30) ||
                    (preset.val === 50 && sliderVal >= 30 && sliderVal < 75) ||
                    (preset.val === 100 && sliderVal >= 75);
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      data-testid={`patina-preset-${preset.id}`}
                      onClick={() => setSliderVal(preset.val)}
                      className={`py-2.5 px-2 border text-center transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                          : "border-[#E6DFD5] bg-[#F8F5F0] text-[#1E1815] hover:border-[#B87333]"
                      }`}
                    >
                      <span className="block font-mono text-[11px] uppercase tracking-[0.12em]">
                        {preset.label}
                      </span>
                      <span
                        className={`block text-[10px] mt-0.5 ${
                          isActive ? "text-[#C89D6C]" : "text-[#6A5F56]"
                        }`}
                      >
                        {preset.sub}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Readout */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-full border border-[#E6DFD5] shrink-0 transition-colors duration-300"
                    style={{ backgroundColor: baseStage.hex }}
                  />
                  <div>
                    <p
                      data-testid="patina-active-label"
                      className="font-serif text-2xl text-[#1E1815] leading-none"
                    >
                      {isZh ? zhStage.label : baseStage.label}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B87333] mt-1">
                      {baseStage.zhLabel} · {baseStage.hex}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#6A5F56] leading-relaxed">
                  {isZh ? zhStage.caption : baseStage.caption}
                </p>
              </div>

              {/* Technical Hide Metrics */}
              <div className="divide-y divide-[#E6DFD5] border-y border-[#E6DFD5]">
                <div className="py-3 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]">
                    <Sun className="w-3.5 h-3.5 text-[#B87333]" />
                    {isZh ? "日照氧化" : "UV Oxidation"}
                  </span>
                  <span className="font-mono text-[11px] text-[#1E1815]">
                    {isZh ? zhStage.uvHours : baseStage.uvHours}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]">
                    <Droplets className="w-3.5 h-3.5 text-[#B87333]" />
                    {isZh ? "油脂与蜂蜡" : "Wax & Oils"}
                  </span>
                  <span className="font-mono text-[11px] text-[#1E1815]">
                    {isZh ? zhStage.oilSaturation : baseStage.oilSaturation}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]">
                    <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
                    {isZh ? "皮质手感" : "Hand-Feel"}
                  </span>
                  <span className="font-mono text-[11px] text-[#1E1815]">
                    {isZh ? zhStage.suppleness : baseStage.suppleness}
                  </span>
                </div>
              </div>
            </div>

            {/* Color Spectrum Bar */}
            <div className="pt-6 space-y-2">
              <div className="flex justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#6A5F56]">
                <span>{isZh ? "#F2E6D3 初生" : "#F2E6D3 RAW"}</span>
                <span>{isZh ? "#B87333 琥珀" : "#B87333 AMBER"}</span>
                <span>{isZh ? "#6B3E20 古铜" : "#6B3E20 BRONZE"}</span>
              </div>
              <div
                className="h-2 w-full border border-[#E6DFD5]"
                style={{
                  background:
                    "linear-gradient(90deg, #F2E6D3 0%, #D9B07E 38%, #B87333 68%, #6B3E20 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
