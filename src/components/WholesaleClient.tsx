"use client";

import React, { useState } from "react";
import {
  Check,
  Globe,
  Package,
  ShieldCheck,
  ArrowRight,
  Loader2,
  Building2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const PACK_OPTIONS = [
  {
    id: "starter-12",
    label: "12-Pair Boutique Starter Pack",
    zhLabel: "12 双精品买手店轻量试销包",
    pairs: 12,
    wholesaleUnit: 88,
    sizeRun: "1:2:3:3:2:1 (EU 40–45 or Custom Unisex)",
    zhSizeRun: "标准正态配码 1:2:3:3:2:1（EU 40–45 或定制男女混码）",
    bonus:
      "Includes 1 Complimentary 90-Day Patinated Display Shoe + Leather Swatch Book",
    zhBonus: "免费附赠 1 只 90 天琥珀养色陈列样鞋 + 实体植鞣皮料色卡册",
  },
  {
    id: "starter-15",
    label: "15-Pair Concept Store Trial Pack",
    zhLabel: "15 双买手概念店全码试销包",
    pairs: 15,
    wholesaleUnit: 88,
    sizeRun: "Full Unisex Curve (EU 37–45)",
    zhSizeRun: "男女同款全码段曲线（EU 37–45）",
    bonus:
      "Includes 1 Patinated Display Pair + 5× Mini Beeswax Care Tins + Store Locator Listing",
    zhBonus: "免费附赠 1 双养色陈列鞋 + 5 盒蜂蜡护皮膏 + 官网全球门店背书收录",
  },
  {
    id: "stockist-30",
    label: "30-Pair Seasonal Stockist Allocation",
    zhLabel: "30 双核心签约买手店季度配额",
    pairs: 30,
    wholesaleUnit: 84,
    sizeRun: "Custom Multi-Silhouette Split across GAT / Nogi / Derby",
    zhSizeRun: "GAT / Nogi / Derby 三大鞋型自由混配",
    bonus:
      "Includes Cutaway Cross-Section Counter Display + Custom Window Signage",
    zhBonus: "附赠「一刀纵切」柜台实物解剖展具 + 定制橱窗陈列铭牌",
  },
];

export function WholesaleClient() {
  const { locale } = useStore();
  const isZh = locale === "zh";

  const [selectedPackId, setSelectedPackId] = useState<string>("starter-15");
  const [retailAnchor, setRetailAnchor] = useState<number>(185);

  const [storeName, setStoreName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [cityCountry, setCityCountry] = useState("");
  const [storeType, setStoreType] = useState(
    "Selvedge Denim / Heritage Menswear"
  );
  const [websiteOrIg, setWebsiteOrIg] = useState("");
  const [silhouettes, setSilhouettes] = useState<string[]>([
    "01 / GAT Nume",
    "02 / Nogi Low",
  ]);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    applicationId: string;
    storeName: string;
    packTier: string;
    estimatedResponse: string;
  } | null>(null);

  const activePack =
    PACK_OPTIONS.find((p) => p.id === selectedPackId) || PACK_OPTIONS[1];

  const totalWholesaleDdp = activePack.pairs * activePack.wholesaleUnit;
  const projectedRetail = activePack.pairs * retailAnchor;
  const grossProfit = projectedRetail - totalWholesaleDdp;
  const marginPct = Math.round((grossProfit / projectedRetail) * 100);

  const toggleSilhouette = (name: string) => {
    setSilhouettes((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/wholesale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeName,
          contactName,
          email,
          cityCountry,
          storeType,
          websiteOrIg,
          packTier: `${isZh ? activePack.zhLabel : activePack.label} ($${activePack.wholesaleUnit}/pair DDP)`,
          silhouettes,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit application.");
      }
      setReceipt(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isZh
            ? "提交失败，请检查表单内容。"
            : "Submission failed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F8F5F0]">
      {/* B2B Editorial Header */}
      <section className="border-b border-[#E6DFD5] bg-[#F8F5F0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-14 pb-20 sm:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
                {isZh
                  ? "全球独立买手店 B2B 轻量试销入驻门户"
                  : "GLOBAL BOUTIQUE STOCKIST PORTAL · B2B TRIAL PROGRAM"}
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#1E1815] leading-[1.08]">
                {isZh ? (
                  <>
                    零清关阻力，
                    <span className="block italic text-[#6A5F56] mt-1">
                      为独立买手店打造的试销方案。
                    </span>
                  </>
                ) : (
                  <>
                    Zero-friction wholesale
                    <span className="block italic text-[#6A5F56] mt-1">
                      for independent boutiques.
                    </span>
                  </>
                )}
              </h1>
              <p className="text-sm sm:text-[15px] text-[#6A5F56] max-w-xl leading-[1.85] pt-2">
                {isZh ? (
                  <>
                    专为纽约、伦敦、墨尔本、巴黎及北欧的独立男装店、日本赤耳原牛店与静奢买手集合店打造。通过低门槛{" "}
                    <strong className="text-[#1E1815]">
                      12–15 双精品买手店试销包（$88/双 · 东莞直发 DDP 包税到店）
                    </strong>
                    ，零库存压力验证天然植鞣鞋履的门店动销表现。
                  </>
                ) : (
                  <>
                    Curated for independent menswear stores, Japanese selvedge denim
                    shops, and quiet-luxury concept galleries across New York,
                    London, Melbourne, Paris, and Scandinavia. Test natural
                    vegetable-tanned footwear on your floor with our low-MOQ{" "}
                    <strong className="text-[#1E1815]">
                      12–15 Pairs Boutique Starter Pack
                    </strong>
                    .
                  </>
                )}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 bg-[#FFFFFF] border border-[#E6DFD5] p-6">
              <div>
                <p className="font-mono text-2xl text-[#1E1815]">$88</p>
                <p className="text-[10.5px] text-[#6A5F56] mt-1">
                  {isZh ? "每双批发价（含 DDP 包税）" : "Per Pair Wholesale DDP"}
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl text-[#B87333]">50–55%</p>
                <p className="text-[10.5px] text-[#6A5F56] mt-1">
                  {isZh ? "门店零售净毛利率" : "Keystone Store Margin"}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E6DFD5]">
                <p className="font-mono text-2xl text-[#1E1815]">12–15</p>
                <p className="text-[10.5px] text-[#6A5F56] mt-1">
                  {isZh ? "无压力试销起订量（双）" : "Low-Risk Starter MOQ"}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E6DFD5]">
                <p className="font-mono text-2xl text-[#1E1815]">18–21d</p>
                <p className="text-[10.5px] text-[#6A5F56] mt-1">
                  {isZh ? "整箱空派 DDP 送货到店" : "Air Express DDP to Door"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Starter Pack Spec & Interactive Margin Calculator */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#E6DFD5]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Pack Selector & Policy */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#B87333]">
                  {isZh ? "第一步 · 选择门店试销配额档位" : "STEP 01 · SELECT TRIAL ALLOCATION"}
                </p>
                <h2 className="font-serif text-3xl text-[#1E1815] mt-1">
                  {isZh ? "买手店轻量试销包方案" : "Boutique Starter Pack Programs"}
                </h2>
              </div>

              <div className="space-y-3">
                {PACK_OPTIONS.map((pack) => {
                  const active = pack.id === activePack.id;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      data-testid={`wholesale-pack-${pack.id}`}
                      onClick={() => setSelectedPackId(pack.id)}
                      className={`w-full text-left p-5 border transition-colors cursor-pointer ${
                        active
                          ? "border-[#1E1815] bg-[#F8F5F0]"
                          : "border-[#E6DFD5] bg-[#FFFFFF] hover:border-[#B87333]"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-xl text-[#1E1815]">
                          {isZh ? pack.zhLabel : pack.label}
                        </h3>
                        <span className="font-mono text-sm font-medium text-[#B87333]">
                          ${pack.wholesaleUnit}/{isZh ? "双 · DDP 到店全包" : "pair · DDP Included"}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6A5F56] mt-1.5">
                        {isZh ? `建议配码：${pack.zhSizeRun}` : `RECOMMENDED RUN: ${pack.sizeRun}`}
                      </p>
                      <p className="text-xs text-[#1E1815]/80 mt-2">
                        {isZh ? pack.zhBonus : pack.bonus}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Why Boutiques Carry NUME */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="p-4 border border-[#E6DFD5] bg-[#F8F5F0] space-y-1.5">
                  <Globe className="w-4 h-4 text-[#B87333]" />
                  <p className="font-mono text-[10.5px] uppercase text-[#1E1815]">
                    {isZh ? "DDP 双清包税到门" : "DDP Door-to-Door"}
                  </p>
                  <p className="text-xs text-[#6A5F56] leading-relaxed">
                    {isZh
                      ? "买手无需自行处理进口报关或垫付关税，东莞工坊整箱空派清关直达门店。"
                      : "Zero customs brokerage paperwork. We clear US/UK/EU/AU duties directly from our Dongguan atelier."}
                  </p>
                </div>
                <div className="p-4 border border-[#E6DFD5] bg-[#F8F5F0] space-y-1.5">
                  <Package className="w-4 h-4 text-[#B87333]" />
                  <p className="font-mono text-[10.5px] uppercase text-[#1E1815]">
                    {isZh ? "附赠 90 天养色样鞋" : "Patinated Floor Display"}
                  </p>
                  <p className="text-xs text-[#6A5F56] leading-relaxed">
                    {isZh
                      ? "随单赠送真实养色 90 天的琥珀色展示鞋，让进店顾客一眼读懂植鞣革的时光魅力。"
                      : "Every trial order includes a pre-aged Day-90 amber shoe so walk-in buyers immediately feel the leather evolution."}
                  </p>
                </div>
                <div className="p-4 border border-[#E6DFD5] bg-[#F8F5F0] space-y-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#B87333]" />
                  <p className="font-mono text-[10.5px] uppercase text-[#1E1815]">
                    {isZh ? "严格价格体系保护" : "MAP Integrity"}
                  </p>
                  <p className="text-xs text-[#6A5F56] leading-relaxed">
                    {isZh
                      ? "官网全年严控不打折（$175–$195 指导价），充分保障线下买手店的丰厚毛利空间。"
                      : "Strict no-discount policy online ($175–$195 MSRP) protects your boutique’s full-margin sell-through."}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Live Boutique Unit Economics Box */}
            <div className="lg:col-span-5">
              <div className="bg-[#1E1815] text-[#F8F5F0] p-7 sm:p-8 space-y-6 h-full flex flex-col justify-between">
                <div className="space-y-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C89D6C]">
                    {isZh ? "买手店实时利润测算器" : "LIVE BOUTIQUE MARGIN SIMULATOR"}
                  </p>
                  <div>
                    <h3 className="font-serif text-2xl font-light">
                      {isZh ? activePack.zhLabel : activePack.label}
                    </h3>
                    <p className="font-mono text-xs text-[#F8F5F0]/60 mt-1">
                      {activePack.pairs} {isZh ? "双" : "Pairs"} × $
                      {activePack.wholesaleUnit} USD (
                      {isZh ? "空派运费与关税全包" : "Air Express + Duties Paid"})
                    </p>
                  </div>

                  {/* Retail Price Toggle */}
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between font-mono text-[10.5px] text-[#C89D6C]">
                      <span>{isZh ? "门店建议零售价（MSRP）" : "YOUR FLOOR RETAIL PRICE (MSRP)"}</span>
                      <span>${retailAnchor} USD</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[175, 185, 195].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setRetailAnchor(p)}
                          className={`py-2 font-mono text-xs border transition-colors cursor-pointer ${
                            retailAnchor === p
                              ? "border-[#C89D6C] bg-[#B87333] text-[#FFFFFF]"
                              : "border-[#3B322D] text-[#F8F5F0]/70 hover:border-[#C89D6C]"
                          }`}
                        >
                          ${p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="divide-y divide-[#332B27] border-y border-[#332B27] font-mono text-xs">
                    <div className="py-3 flex justify-between">
                      <span className="text-[#F8F5F0]/65 font-sans sm:font-mono">
                        {isZh ? "DDP 到店采购总成本" : "Total Landed DDP Invoice"}
                      </span>
                      <span data-testid="wholesale-landed-cost">
                        ${totalWholesaleDdp.toLocaleString()} USD
                      </span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-[#F8F5F0]/65 font-sans sm:font-mono">
                        {isZh ? "预计门店售罄总营收" : "Projected Floor Revenue"}
                      </span>
                      <span>${projectedRetail.toLocaleString()} USD</span>
                    </div>
                    <div className="py-3 flex justify-between text-[#C89D6C] text-sm">
                      <span className="font-sans sm:font-mono">
                        {isZh ? "预计单批门店毛利润" : "Estimated Gross Profit"}
                      </span>
                      <span data-testid="wholesale-gross-profit">
                        +${grossProfit.toLocaleString()} ({marginPct}%)
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href="#wholesale-application"
                  className="w-full py-3.5 bg-[#F8F5F0] text-[#1E1815] font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-[#C89D6C] transition-colors flex items-center justify-center gap-2"
                >
                  <span>
                    {isZh ? "填写买手申请获取 Line-Sheet" : "Request Starter Line-Sheet"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Online Stockist Application Form */}
      <section id="wholesale-application" className="py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-6 sm:px-10">
          <div className="text-center space-y-3 mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87333]">
              {isZh ? "买手合作直通台 · 24 小时内回复" : "DIRECT BUYER DESK · 24H RESPONSE"}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1E1815]">
              {isZh ? "全球买手店入驻申请表" : "Boutique Stockist Application"}
            </h2>
            <p className="text-xs sm:text-sm text-[#6A5F56]">
              {isZh
                ? "收到我们创始团队的合作邀请函？填写下方门店信息即可预留试销包名额并免费申领实体植鞣皮料色卡包。"
                : "Received an invitation from our founding team? Submit your store profile below to reserve a Starter Pack allocation and request a physical leather swatch kit."}
            </p>
          </div>

          {receipt ? (
            <div
              data-testid="wholesale-confirmation"
              className="bg-[#FFFFFF] border border-[#B87333] p-8 sm:p-10 space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1E1815] text-[#F8F5F0] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B87333]">
                    {isZh ? "申请已登记" : "APPLICATION REGISTERED"} ·{" "}
                    {receipt.applicationId}
                  </p>
                  <h3 className="font-serif text-2xl text-[#1E1815]">
                    {isZh ? `感谢提交，${receipt.storeName}。` : `Thank you, ${receipt.storeName}.`}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-[#6A5F56] leading-relaxed">
                {isZh ? (
                  <>
                    您关于 <strong className="text-[#1E1815]">{receipt.packTier}</strong>{" "}
                    的买手试销申请已直达创始批发部，我们将在 24 小时内附上完整 Line-Sheet 与配码建议回复您。
                  </>
                ) : (
                  <>
                    Your wholesale inquiry for the{" "}
                    <strong className="text-[#1E1815]">{receipt.packTier}</strong>{" "}
                    has been routed directly to our Founding Wholesale Desk.{" "}
                    {receipt.estimatedResponse}.
                  </>
                )}
              </p>
              <div className="p-4 bg-[#F8F5F0] border border-[#E6DFD5] font-mono text-[11px] text-[#6A5F56] space-y-1">
                <p>REFERENCE: {receipt.applicationId}</p>
                <p>
                  {isZh
                    ? "贸易条款：DDP 双清包税到店 · 18–21 天空派直达"
                    : "TERMS: DDP DOOR-TO-DOOR · 18–21 DAY EXPRESS"}
                </p>
                <p>DIRECT CONTACT: wholesale@numestudio.com</p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              data-testid="wholesale-form"
              className="bg-[#FFFFFF] border border-[#E6DFD5] p-6 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="ws-store"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]"
                  >
                    {isZh ? "买手店 / 机构名称 *" : "Boutique / Store Name *"}
                  </label>
                  <input
                    id="ws-store"
                    data-testid="ws-store-input"
                    type="text"
                    required
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    placeholder={isZh ? "例如：Shoreditch Denim Co / 某独立男装店" : "e.g. Standard & Strange / Blue Owl"}
                    className="w-full border border-[#E6DFD5] bg-[#F8F5F0] px-3.5 py-3 text-xs text-[#1E1815] focus:outline-none focus:border-[#1E1815]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ws-contact"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]"
                  >
                    {isZh ? "主理人 / 买手姓名" : "Buyer / Founder Name"}
                  </label>
                  <input
                    id="ws-contact"
                    data-testid="ws-contact-input"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={isZh ? "您的姓名" : "Your name"}
                    className="w-full border border-[#E6DFD5] bg-[#F8F5F0] px-3.5 py-3 text-xs text-[#1E1815] focus:outline-none focus:border-[#1E1815]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="ws-email"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]"
                  >
                    {isZh ? "采购商务邮箱 *" : "Buyer Email *"}
                  </label>
                  <input
                    id="ws-email"
                    data-testid="ws-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="buying@yourboutique.com"
                    className="w-full border border-[#E6DFD5] bg-[#F8F5F0] px-3.5 py-3 text-xs text-[#1E1815] focus:outline-none focus:border-[#1E1815]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ws-city"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]"
                  >
                    {isZh ? "门店所在城市与国家 *" : "City & Country *"}
                  </label>
                  <input
                    id="ws-city"
                    data-testid="ws-city-input"
                    type="text"
                    required
                    value={cityCountry}
                    onChange={(e) => setCityCountry(e.target.value)}
                    placeholder={isZh ? "例如：伦敦 肖尔迪奇 / 墨尔本 Fitzroy" : "e.g. Shoreditch, London UK"}
                    className="w-full border border-[#E6DFD5] bg-[#F8F5F0] px-3.5 py-3 text-xs text-[#1E1815] focus:outline-none focus:border-[#1E1815]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="ws-type"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]"
                  >
                    {isZh ? "门店业态定位" : "Store Category"}
                  </label>
                  <select
                    id="ws-type"
                    value={storeType}
                    onChange={(e) => setStoreType(e.target.value)}
                    className="w-full border border-[#E6DFD5] bg-[#F8F5F0] px-3.5 py-3 text-xs text-[#1E1815] focus:outline-none focus:border-[#1E1815]"
                  >
                    <option value="Selvedge Denim / Heritage Menswear">
                      {isZh ? "赤耳原牛 / 复古男装买手店" : "Selvedge Denim / Heritage Menswear"}
                    </option>
                    <option value="Contemporary Concept Store">
                      {isZh ? "当代极简美学概念店" : "Contemporary Concept Store"}
                    </option>
                    <option value="Independent Footwear Gallery">
                      {isZh ? "独立设计师鞋履集合店" : "Independent Footwear Gallery"}
                    </option>
                    <option value="Artisanal Leather & Goods Shop">
                      {isZh ? "手工皮具与生活方式选物店" : "Artisanal Leather & Goods Shop"}
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ws-url"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]"
                  >
                    {isZh ? "官网链接或 Instagram 账号" : "Website or Instagram Handle"}
                  </label>
                  <input
                    id="ws-url"
                    type="text"
                    value={websiteOrIg}
                    onChange={(e) => setWebsiteOrIg(e.target.value)}
                    placeholder="@yourstore / https://..."
                    className="w-full border border-[#E6DFD5] bg-[#F8F5F0] px-3.5 py-3 text-xs text-[#1E1815] focus:outline-none focus:border-[#1E1815]"
                  />
                </div>
              </div>

              {/* Interested Silhouettes */}
              <div className="space-y-2">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]">
                  {isZh ? "意向试销鞋款" : "Silhouettes of Interest"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    "01 / GAT Nume",
                    "02 / Nogi Low",
                    "03 / Atelier Derby",
                  ].map((s) => {
                    const checked = silhouettes.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleSilhouette(s)}
                        className={`px-3 py-2.5 border font-mono text-[11px] flex items-center justify-between cursor-pointer ${
                          checked
                            ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                            : "border-[#E6DFD5] bg-[#F8F5F0] text-[#1E1815]"
                        }`}
                      >
                        <span>{s}</span>
                        {checked && <Check className="w-3.5 h-3.5 text-[#C89D6C]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="ws-notes"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A5F56]"
                >
                  {isZh ? "在售合作品牌 / 备忘需求（选填）" : "Current Brands Carried / Notes (Optional)"}
                </label>
                <textarea
                  id="ws-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isZh
                      ? "例如：门店目前在售 Red Wing、Auralee、Studio Nicholson，希望寄送植鞣皮色卡册并洽谈 15 双试销包。"
                      : "e.g. We stock Red Wing, Auralee, Studio Nicholson, and would like to request a leather swatch kit & 15-pair size curve."
                  }
                  className="w-full border border-[#E6DFD5] bg-[#F8F5F0] px-3.5 py-3 text-xs text-[#1E1815] focus:outline-none focus:border-[#1E1815]"
                />
              </div>

              {error && (
                <p className="text-xs text-[#8B3A2B] border border-[#8B3A2B]/40 bg-[#F8F5F0] px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                data-testid="ws-submit-button"
                className="w-full py-4 bg-[#1E1815] text-[#F8F5F0] font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-[#B87333] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Building2 className="w-4 h-4" />
                )}
                <span>
                  {isZh
                    ? `提交买手申请 · ${activePack.zhLabel} ($${activePack.wholesaleUnit}/双 DDP)`
                    : `Submit Application · ${activePack.label} ($${activePack.wholesaleUnit}/pr DDP)`}
                </span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
