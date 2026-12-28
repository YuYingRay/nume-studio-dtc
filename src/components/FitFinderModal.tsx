"use client";

import React, { useMemo, useState } from "react";
import { X, Ruler, Check } from "lucide-react";
import { UNISEX_SIZE_CHART, type SizeMapping } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

type ReferenceBrand =
  | "nike"
  | "adidas_samba"
  | "new_balance"
  | "common_projects";
type FootWidth = "narrow" | "standard" | "wide";

interface FitFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplySize: (euSize: number) => void;
}

const BRAND_OPTIONS: Array<{
  id: ReferenceBrand;
  name: string;
  zhName: string;
  fitNote: string;
  zhFitNote: string;
  euOffset: number;
}> = [
  {
    id: "nike",
    name: "Nike (AF1 / Dunk / Cortez)",
    zhName: "Nike（AF1 / Dunk / Cortez）",
    fitNote: "True-to-size benchmark against our EU-D26 last.",
    zhFitNote: "与我们的 EU-D26 欧美标准楦尺码基准完全一致。",
    euOffset: 0,
  },
  {
    id: "adidas_samba",
    name: "Adidas Samba / Gazelle",
    zhName: "Adidas Samba / Gazelle 德训",
    fitNote: "Samba runs narrow in the forefoot; our EU-D26 offers natural toe splay.",
    zhFitNote: "Samba 前掌偏瘦窄；我们的 EU-D26 欧美楦前掌更具自然松弛感。",
    euOffset: 0,
  },
  {
    id: "new_balance",
    name: "New Balance (574 / 990 / 550)",
    zhName: "New Balance（574 / 990 / 550）",
    fitNote: "Balanced D/E width matching our European cushioned last.",
    zhFitNote: "D/E 适中脚宽基准，与我们的缓震欧美楦高度契合。",
    euOffset: 0,
  },
  {
    id: "common_projects",
    name: "Common Projects (Achilles Low)",
    zhName: "Common Projects（Achilles 小白鞋）",
    fitNote: "Common Projects Margom last runs ~1 full EU size long.",
    zhFitNote: "Common Projects 意大利 Margom 鞋楦普遍偏大 1 个欧码。",
    euOffset: 1,
  },
];

const US_MEN_INPUTS: Array<{ label: string; baseEu: number }> = [
  { label: "US 5M / 6.5W (EU 37)", baseEu: 37 },
  { label: "US 6M / 7.5W (EU 38)", baseEu: 38 },
  { label: "US 6.5M / 8W (EU 39)", baseEu: 39 },
  { label: "US 7M / 8.5W (EU 40)", baseEu: 40 },
  { label: "US 8M / 9.5W (EU 41)", baseEu: 41 },
  { label: "US 9M / 10.5W (EU 42)", baseEu: 42 },
  { label: "US 10M / 11.5W (EU 43)", baseEu: 43 },
  { label: "US 11M / 12.5W (EU 44)", baseEu: 44 },
  { label: "US 12M / 13.5W (EU 45)", baseEu: 45 },
  { label: "US 13M / 14.5W (EU 46)", baseEu: 46 },
];

export function FitFinderModal({
  isOpen,
  onClose,
  onApplySize,
}: FitFinderModalProps) {
  const { locale } = useStore();
  const isZh = locale === "zh";

  const [brand, setBrand] = useState<ReferenceBrand>("nike");
  const [baseEu, setBaseEu] = useState<number>(42);
  const [width, setWidth] = useState<FootWidth>("standard");

  const recommendation = useMemo(() => {
    const brandCfg =
      BRAND_OPTIONS.find((b) => b.id === brand) || BRAND_OPTIONS[0];

    let delta = brandCfg.euOffset;
    if (width === "wide") {
      delta += 1;
    } else if (width === "narrow" && brand === "adidas_samba") {
      delta -= 1;
    }

    const rawEu = Math.min(46, Math.max(36, baseEu + delta));
    const matched: SizeMapping =
      UNISEX_SIZE_CHART.find((s) => s.eu === rawEu) || UNISEX_SIZE_CHART[6];

    let rationale = isZh
      ? "与您常穿鞋款内长精准对应，在 EU-D26 欧美宽容度鞋楦下保留约 6mm 前掌自然活动空间，避免植鞣皮弯折顶脚。"
      : "Matches your reference length on our European D/E last (EU-D26) with ~6mm toe room for natural veg-tan leather flexing.";

    if (brand === "common_projects") {
      rationale = isZh
        ? "由于 Common Projects 鞋楦普遍偏长约 1 个欧码，选购 NUME 时建议选大 1 个欧码以获得相同内长与更稳固的后跟包裹感。"
        : "Because Common Projects runs ~1 EU size long, stepping up 1 EU size into NUME delivers the exact interior footbed length with richer heel lockdown.";
    } else if (width === "wide") {
      rationale = isZh
        ? "针对较宽前掌（E/2E），建议选大 1 个欧码以保障前掌舒展度；1.5mm 微蜡植鞣牛皮会在前 5 次穿着中进一步顺着您的脚型延展贴合。"
        : "Stepping up 1 EU size accommodates a wider forefoot (E/2E) cleanly while the 1.5mm semi-waxed cowhide molds around your arch over the first 5 wears.";
    } else if (brand === "adidas_samba" && width === "narrow") {
      rationale = isZh
        ? "Adidas Samba 鞋型偏瘦紧；对于瘦脚用户在我们空间更充裕的 EU-D26 鞋楦下，选小 1 码可呈现更利落且适合裸穿的包裹贴合度。"
        : "Samba runs tight and narrow; for narrow feet on our fuller EU-D26 toebox, stepping down 1 EU size creates a sleek, sockless-ready fit.";
    }

    return { matched, rationale };
  }, [brand, baseEu, width, isZh]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? "跨品牌智能尺码换算器" : "Cross-Brand Smart Fit Finder"}
      data-testid="fit-finder-modal"
    >
      <div
        className="fixed inset-0 bg-[#1E1815]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl bg-[#F8F5F0] border border-[#E6DFD5] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#FFFFFF] px-6 py-5 border-b border-[#E6DFD5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-4 h-4 text-[#B87333] stroke-[1.6]" />
            <div>
              <h2 className="font-serif text-2xl text-[#1E1815] leading-none">
                {isZh ? "跨品牌智能尺码换算器" : "Cross-Brand Fit Finder"}
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6A5F56] mt-1">
                {isZh
                  ? "基于欧美标准楦 EU-D26 精准标定 · 支持免费换码"
                  : "CALIBRATED TO EUROPEAN LAST EU-D26 · FREE SIZE EXCHANGE"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#6A5F56] hover:text-[#1E1815] cursor-pointer"
            aria-label={isZh ? "关闭尺码换算器" : "Close fit finder"}
          >
            <X className="w-5 h-5 stroke-[1.4]" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Step 1: Brand */}
          <div className="space-y-2.5">
            <label className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6A5F56]">
              {isZh
                ? "01 · 选择您最常穿的球鞋品牌"
                : "01 · Select a Sneaker Brand You Wear Regularly"}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {BRAND_OPTIONS.map((opt) => {
                const active = brand === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`fit-brand-${opt.id}`}
                    onClick={() => setBrand(opt.id)}
                    className={`p-3 text-left border transition-colors cursor-pointer ${
                      active
                        ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                        : "border-[#E6DFD5] bg-[#FFFFFF] text-[#1E1815] hover:border-[#B87333]"
                    }`}
                  >
                    <p className="text-xs font-medium">
                      {isZh ? opt.zhName : opt.name}
                    </p>
                    <p
                      className={`text-[10.5px] mt-0.5 leading-snug ${
                        active ? "text-[#C89D6C]" : "text-[#6A5F56]"
                      }`}
                    >
                      {isZh ? opt.zhFitNote : opt.fitNote}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Usual Size */}
          <div className="space-y-2.5">
            <label
              htmlFor="fit-usual-size"
              className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6A5F56]"
            >
              {isZh ? "02 · 您在该品牌的常穿尺码" : "02 · Your Usual Size in That Brand"}
            </label>
            <select
              id="fit-usual-size"
              data-testid="fit-size-select"
              value={baseEu}
              onChange={(e) => setBaseEu(Number(e.target.value))}
              className="w-full bg-[#FFFFFF] border border-[#E6DFD5] px-4 py-3 font-mono text-xs text-[#1E1815] focus:outline-none focus:border-[#1E1815]"
            >
              {US_MEN_INPUTS.map((s) => (
                <option key={s.baseEu} value={s.baseEu}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {/* Step 3: Width */}
          <div className="space-y-2.5">
            <label className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6A5F56]">
              {isZh ? "03 · 您的前掌宽窄类型" : "03 · Forefoot Width Profile"}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "narrow", label: isZh ? "偏瘦窄" : "Narrow", code: "C Width" },
                  { id: "standard", label: isZh ? "标准脚型" : "Standard", code: "D Width" },
                  { id: "wide", label: isZh ? "偏宽 / 高脚背" : "Wide", code: "E / 2E" },
                ] as const
              ).map((w) => {
                const active = width === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    data-testid={`fit-width-${w.id}`}
                    onClick={() => setWidth(w.id)}
                    className={`py-3 px-2 border text-center transition-colors cursor-pointer ${
                      active
                        ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                        : "border-[#E6DFD5] bg-[#FFFFFF] text-[#1E1815] hover:border-[#B87333]"
                    }`}
                  >
                    <span className="block text-xs font-medium">{w.label}</span>
                    <span
                      className={`block font-mono text-[9.5px] uppercase mt-0.5 ${
                        active ? "text-[#C89D6C]" : "text-[#6A5F56]"
                      }`}
                    >
                      {w.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Calibrated Result Box */}
          <div className="bg-[#FFFFFF] border border-[#B87333] p-5 space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B87333]">
                  {isZh ? "推荐 NUME EU-D26 专属尺码" : "RECOMMENDED NUME EU-D26 SIZE"}
                </p>
                <p
                  data-testid="fit-recommended-output"
                  className="font-serif text-3xl text-[#1E1815] mt-1"
                >
                  EU {recommendation.matched.eu}
                </p>
              </div>
              <div className="text-right font-mono text-[11px] text-[#6A5F56]">
                <p className="text-[#1E1815]">
                  US {recommendation.matched.usMen}M /{" "}
                  {recommendation.matched.usWomen}W
                </p>
                <p>
                  UK {recommendation.matched.uk} ·{" "}
                  {recommendation.matched.footLengthCm} cm
                </p>
              </div>
            </div>
            <p className="text-xs text-[#6A5F56] leading-relaxed">
              {recommendation.rationale}
            </p>
          </div>

          {/* Apply CTA */}
          <button
            type="button"
            data-testid="fit-apply-button"
            onClick={() => {
              onApplySize(recommendation.matched.eu);
              onClose();
            }}
            className="w-full py-3.5 bg-[#1E1815] text-[#F8F5F0] font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-[#B87333] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>
              {isZh
                ? `一键选中推荐尺码 EU ${recommendation.matched.eu}（US ${recommendation.matched.usMen}M / ${recommendation.matched.usWomen}W）`
                : `Apply EU ${recommendation.matched.eu} (US ${recommendation.matched.usMen}M / ${recommendation.matched.usWomen}W)`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
