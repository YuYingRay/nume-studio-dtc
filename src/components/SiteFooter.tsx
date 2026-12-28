"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { MARKET_I18N } from "@/lib/i18n";

export function SiteFooter() {
  const { locale, market } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isZh = locale === "zh";
  const mText = MARKET_I18N[market][locale];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), locale, market, source: "footer" }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#1E1815] text-[#F8F5F0] border-t border-[#2E2622]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#332B27]">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <p className="font-serif text-3xl tracking-[0.34em] font-normal text-[#F8F5F0]">
                NUME
              </p>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#C89D6C] mt-1.5">
                {isZh
                  ? "时间养成的第二层皮肤 · SECOND SKIN"
                  : "Second Skin, Shaped by Time"}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#F8F5F0]/70 max-w-sm">
              {isZh
                ? "融合日本天然植鞣革养色灵魂与当代建筑感极简轮廓，依托东莞厚街匠人鞋厂小批量先单后产，为全球日常通勤打造兼顾包浆美学与缓震脚感的真皮鞋履。"
                : "Architectural vegetable-tanned leather footwear uniting raw Japanese patina philosophy with cushioned European crepe-sole comfort. Small-batch crafted in Houjie, Dongguan."}
            </p>
            <div className="pt-2 space-y-1 font-mono text-[11px] text-[#C89D6C]/90">
              <p>
                {isZh ? "当前配送区域：" : "ACTIVE REGION: "}
                {mText.countryLabel.toUpperCase()}
              </p>
              <p className="text-[#F8F5F0]/60 font-sans sm:font-mono">
                {mText.ddpHeadline}
              </p>
            </div>
          </div>

          {/* Collection Column */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89D6C]">
              {isZh ? "核心鞋型" : "Silhouettes"}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F5F0]/75">
              <li>
                <Link
                  href="/product/gat-nume"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {isZh ? "01 / GAT 解构德训鞋" : "01 / GAT Nume"}
                </Link>
              </li>
              <li>
                <Link
                  href="/product/nogi-low"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {isZh ? "02 / Nogi 薄底训练鞋" : "02 / Nogi Low"}
                </Link>
              </li>
              <li>
                <Link
                  href="/product/atelier-derby"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {isZh ? "03 / Atelier 马克通勤鞋" : "03 / Atelier Derby"}
                </Link>
              </li>
              <li>
                <Link
                  href="/archive"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {isZh ? "微瑕养色特卖专区 ($95)" : "Pre-Patina Archive ($95)"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care & Stripe Compliance */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89D6C]">
              {isZh ? "合规条款与买手合作" : "Policies & Trade"}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F5F0]/75">
              <li>
                <Link
                  href="/policies/shipping"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {isZh ? "预售排产与 DDP 包税配送" : "Pre-Order & DDP Shipping"}
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/returns"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {isZh ? "14 天退货与免费换尺码" : "Returns & Free Size Exchange"}
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/privacy"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {isZh ? "隐私保护政策 (GDPR / CCPA)" : "Privacy Policy (GDPR / CCPA)"}
                </Link>
              </li>
              <li>
                <Link
                  href="/wholesale"
                  className="hover:text-[#FFFFFF] transition-colors inline-flex items-center gap-1"
                >
                  {isZh ? "全球买手店 B2B 入驻门户" : "Boutique Wholesale Portal"}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-[#C89D6C]/80 hover:text-[#FFFFFF] transition-colors inline-flex items-center gap-1"
                >
                  /llms.txt ({isZh ? "AI 与 GEO 规范" : "AI & GEO Spec"})
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Dispatch Newsletter */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89D6C]">
              {isZh ? "第 02 批排产与 Archive 订阅" : "Batch #02 Dispatch"}
            </h3>
            <p className="text-xs leading-relaxed text-[#F8F5F0]/65">
              {isZh
                ? "优先获取 Studio 微瑕养色孤品上架通知与东莞工坊排产日志。我们从不进行廉价促销轰炸。"
                : "Receive private access to Studio Pre-Patina Archive drops and Founding Batch production logs. No flash sales, ever."}
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 border border-[#B87333]/60 bg-[#B87333]/10 px-3.5 py-2.5 text-xs text-[#E9DAC2]">
                <Check className="w-4 h-4 text-[#B87333]" />
                <span>
                  {isZh
                    ? "已登记 Batch #02 与 Archive 上新通知。"
                    : "Registered for Batch #02 & Archive notes."}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isZh ? "输入您的电子邮箱" : "Email address"}
                  className="flex-1 bg-transparent border border-[#3E3530] px-3 py-2.5 text-xs text-[#F8F5F0] placeholder:text-[#F8F5F0]/40 focus:outline-none focus:border-[#B87333]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#F8F5F0] text-[#1E1815] font-mono text-[10px] uppercase tracking-[0.16em] hover:bg-[#C89D6C] transition-colors cursor-pointer"
                >
                  {isZh ? "订阅" : "Join"}
                </button>
              </form>
            )}
            <div className="pt-2 flex flex-wrap gap-2 font-mono text-[10px] text-[#F8F5F0]/50">
              <span className="border border-[#332B27] px-2 py-0.5">STRIPE</span>
              <span className="border border-[#332B27] px-2 py-0.5">APPLE PAY</span>
              <span className="border border-[#332B27] px-2 py-0.5">KLARNA 4×</span>
              <span className="border border-[#332B27] px-2 py-0.5">LWG GOLD</span>
            </div>
          </div>
        </div>

        {/* Bottom Meta Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono text-[#F8F5F0]/50">
          <p>© {new Date().getFullYear()} NUME STUDIO LTD. ALL RIGHTS RESERVED.</p>
          <p>
            {isZh
              ? "东莞厚街工坊直造 · LWG 认证植鞣革 · HS 6403 完税合规"
              : "DONGGUAN ATELIER · LWG CERTIFIED VEG-TAN · HS 6403 DDP COMPLIANT"}
          </p>
        </div>
      </div>
    </footer>
  );
}
