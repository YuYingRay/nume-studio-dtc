"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShieldCheck,
  Sparkles,
  Check,
  Lock,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CARE_KIT_PRODUCT } from "@/data/catalog";
import {
  formatKlarnaInstallment,
  formatMoney,
} from "@/lib/geo-pricing";
import { MARKET_I18N } from "@/lib/i18n";
import type { CheckoutSessionResult } from "@/lib/stripe";

export function CartDrawer() {
  const {
    locale,
    market,
    marketConfig,
    items,
    isCartOpen,
    closeCart,
    removeItem,
    updateQuantity,
    includeCareKit,
    toggleCareKit,
    footwearSubtotal,
    careKitPrice,
    totalAmount,
    hasFootwear,
    ddpUnlocked,
  } = useStore();

  const [checkingOut, setCheckingOut] = useState<string | null>(null);
  const [checkoutResult, setCheckoutResult] =
    useState<CheckoutSessionResult | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const isZh = locale === "zh";
  const mText = MARKET_I18N[market][locale];

  const progressPct = ddpUnlocked
    ? 100
    : Math.min(
        100,
        Math.round((footwearSubtotal / marketConfig.freeShippingThreshold) * 100)
      );

  const handleCheckout = async (
    expressMethod: "stripe" | "apple_pay" | "shop_pay" | "klarna"
  ) => {
    if (!hasFootwear) return;
    setCheckingOut(expressMethod);
    setCheckoutError(null);
    setCheckoutResult(null);

    try {
      const lineItems = items.map((item) => ({
        id: item.key,
        name: `${item.name} — ${item.colorwayName} (EU ${item.euSize})`,
        description: `${item.usSizeLabel} · ${item.shippingNote}`,
        unitAmount: item.prices[market],
        quantity: item.quantity,
        image: item.image,
      }));

      if (includeCareKit) {
        lineItems.push({
          id: CARE_KIT_PRODUCT.id,
          name: CARE_KIT_PRODUCT.name,
          description: CARE_KIT_PRODUCT.shortDesc,
          unitAmount: careKitPrice,
          quantity: 1,
          image: CARE_KIT_PRODUCT.image,
        });
      }

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          market,
          items: lineItems,
          expressMethod,
        }),
      });

      const data = (await res.json()) as CheckoutSessionResult & {
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Checkout initialization failed");
      }

      if (data.mode === "live_stripe" && data.url) {
        window.location.href = data.url;
        return;
      }

      setCheckoutResult(data);
    } catch (err) {
      setCheckoutError(
        err instanceof Error
          ? err.message
          : isZh
            ? "无法启动结账会话，请稍后再试。"
            : "Unable to start checkout."
      );
    } finally {
      setCheckingOut(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? "工坊购物袋" : "Shopping Bag"}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E1815]/45 backdrop-blur-[2px] transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-[460px] bg-[#F8F5F0] h-full flex flex-col border-l border-[#E6DFD5] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-[#FFFFFF] border-b border-[#E6DFD5] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl tracking-[0.04em] text-[#1E1815]">
              {isZh ? "您的工坊购物袋" : "Your Atelier Bag"}
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6A5F56] mt-0.5">
              {mText.countryLabel} · {marketConfig.currency}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            data-testid="close-cart-button"
            className="p-2 text-[#1E1815]/70 hover:text-[#1E1815] transition-colors cursor-pointer"
            aria-label={isZh ? "关闭购物袋" : "Close bag"}
          >
            <X className="w-5 h-5 stroke-[1.4]" />
          </button>
        </div>

        {/* DDP Free Shipping & Duties Status Bar */}
        <div className="px-6 py-3.5 bg-[#F1ECE3] border-b border-[#E6DFD5]">
          <div className="flex items-center justify-between text-[11px] mb-2">
            <span className="text-[#1E1815] flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B87333] stroke-[1.7]" />
              {ddpUnlocked ? (
                <span>
                  {isZh
                    ? "已解锁全球免邮与 DDP 包税直达"
                    : "DDP Free Express & Duties Unlocked"}
                </span>
              ) : (
                <span>
                  {isZh
                    ? `选购任意鞋款即享免邮包税（${mText.shortTaxBadge}）`
                    : `Add a silhouette to unlock Free DDP Express (${mText.shortTaxBadge})`}
                </span>
              )}
            </span>
            <span className="font-mono text-[#B87333]">{progressPct}%</span>
          </div>
          <div className="w-full h-[3px] bg-[#E6DFD5] overflow-hidden">
            <div
              className="h-full bg-[#B87333] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-[10.5px] text-[#6A5F56] mt-1.5">{mText.taxBadge}</p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {!hasFootwear ? (
            <div className="py-16 text-center space-y-5">
              <p className="font-serif text-2xl text-[#1E1815]">
                {isZh ? "购物袋目前为空" : "Your bag is currently empty."}
              </p>
              <p className="text-xs text-[#6A5F56] max-w-xs mx-auto leading-relaxed">
                {isZh
                  ? "探索 Founding Batch #01 首发天然植鞣革鞋履，每一双均基于东莞欧美缓震生胶大底先单后产。"
                  : "Explore Founding Batch #01 natural vegetable-tanned silhouettes, crafted to order on our European cushioned crepe cupsole."}
              </p>
              <Link
                href="/product/gat-nume"
                onClick={closeCart}
                className="inline-flex items-center gap-2 bg-[#1E1815] text-[#F8F5F0] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-[#B87333] transition-colors"
              >
                {isZh ? "探索 01 / GAT 德训鞋" : "Explore 01 / GAT Nume"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <>
              {/* Footwear Items */}
              <div className="divide-y divide-[#E6DFD5] bg-[#FFFFFF] border border-[#E6DFD5]">
                {items.map((item) => (
                  <div key={item.key} className="p-4 flex gap-4">
                    <div className="w-20 h-24 bg-[#F8F5F0] border border-[#E6DFD5] shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={closeCart}
                            className="font-serif text-base text-[#1E1815] hover:text-[#B87333] transition-colors leading-snug"
                          >
                            {item.name}
                          </Link>
                          <span className="font-mono text-xs text-[#1E1815] shrink-0">
                            {formatMoney(
                              item.prices[market] * item.quantity,
                              market
                            )}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6A5F56] mt-0.5">
                          {item.colorwayName} · EU {item.euSize} ({item.usSizeLabel})
                        </p>
                        <p className="text-[10.5px] text-[#B87333] mt-1">
                          {item.shippingNote}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        {item.isArchive ? (
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6A5F56] border border-[#E6DFD5] px-2 py-0.5">
                            {isZh ? "微瑕孤品 · 售出不退换" : "1 of 1 Archive · Final Sale"}
                          </span>
                        ) : (
                          <div className="inline-flex items-center border border-[#E6DFD5] bg-[#F8F5F0]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, -1)}
                              className="p-1.5 text-[#1E1815] hover:text-[#B87333] cursor-pointer"
                              aria-label={isZh ? "减少数量" : "Decrease quantity"}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 font-mono text-xs">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, 1)}
                              className="p-1.5 text-[#1E1815] hover:text-[#B87333] cursor-pointer"
                              aria-label={isZh ? "增加数量" : "Increase quantity"}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-[#6A5F56] hover:text-[#1E1815] p-1 cursor-pointer"
                          aria-label={isZh ? "移除商品" : "Remove item"}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* One-Click High-Margin Patina Care Kit Upsell */}
              <div
                data-testid="care-kit-upsell-card"
                className={`border transition-colors p-4 ${
                  includeCareKit
                    ? "border-[#B87333] bg-[#FFFFFF]"
                    : "border-[#E6DFD5] bg-[#FFFFFF]/70"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B87333]">
                    <Sparkles className="w-3 h-3" />
                    {isZh
                      ? "植鞣养色开荒推荐 · 一键连带加购"
                      : "Atelier Patina Essential · Recommended"}
                  </span>
                  <span className="font-mono text-[10px] text-[#6A5F56] line-through">
                    {formatMoney(CARE_KIT_PRODUCT.compareAtPrices[market], market)}
                  </span>
                </div>

                <label className="flex items-start gap-3.5 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={includeCareKit}
                    data-testid="care-kit-upsell-checkbox"
                    onClick={toggleCareKit}
                    className={`mt-0.5 w-5 h-5 shrink-0 border flex items-center justify-center transition-colors cursor-pointer ${
                      includeCareKit
                        ? "bg-[#1E1815] border-[#1E1815] text-[#F8F5F0]"
                        : "bg-[#F8F5F0] border-[#B8A99A]"
                    }`}
                  >
                    {includeCareKit && <Check className="w-3.5 h-3.5 stroke-[2.2]" />}
                  </button>

                  <div className="w-16 h-16 bg-[#F8F5F0] border border-[#E6DFD5] shrink-0 overflow-hidden">
                    <img
                      src={CARE_KIT_PRODUCT.image}
                      alt={CARE_KIT_PRODUCT.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-[#1E1815] leading-snug">
                        {isZh
                          ? "天然蜂蜡护皮膏 + 马毛刷 + 雪松木鞋撑开荒套装"
                          : CARE_KIT_PRODUCT.name}
                      </p>
                      <span className="font-mono text-xs font-medium text-[#B87333] shrink-0">
                        +{formatMoney(careKitPrice, market)}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6A5F56] mt-1 leading-relaxed">
                      {isZh
                        ? "含 50ml 有机蜂蜡护皮膏、榉木马毛刷与红雪松定型鞋撑——加速均匀琥珀包浆并抚平鞋面弯折纹。"
                        : "Natural Beeswax Balm + Horsehair Brush + Aromatic Cedar Shoe Trees. Nourishes raw veg-tan hide and prevents deep vamp creasing."}
                    </p>
                  </div>
                </label>
              </div>

              {/* Stripe Checkout Confirmation / Sandbox Receipt */}
              {checkoutResult && (
                <div
                  data-testid="checkout-confirmation"
                  className="border border-[#B87333] bg-[#FFFFFF] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B87333]">
                      {isZh
                        ? `Stripe 结账会话已就绪 · ${checkoutResult.mode}`
                        : `Stripe Session Ready · ${checkoutResult.mode}`}
                    </span>
                    <span className="font-mono text-[10px] text-[#6A5F56]">
                      {checkoutResult.sessionId}
                    </span>
                  </div>
                  <p className="text-xs text-[#1E1815] leading-relaxed">
                    {isZh
                      ? "Stripe Checkout 后端接口已在 Studio 沙盒模式验证通过。在 .env.local 中填入真实 STRIPE_SECRET_KEY 即可直接跳转 Stripe 托管收银台。"
                      : checkoutResult.message}
                  </p>
                  <div className="pt-2 border-t border-[#E6DFD5] space-y-1 font-mono text-[11px] text-[#6A5F56]">
                    <p>
                      {isZh ? "实付总额：" : "TOTAL CHARGED: "}
                      <span className="text-[#1E1815] font-medium">
                        {formatMoney(checkoutResult.subtotal, market, {
                          includeCode: true,
                        })}
                      </span>
                    </p>
                    <p>
                      {isZh ? "支付通道：" : "CHANNEL: "}
                      {checkoutResult.paymentMethods.join(" · ")}
                    </p>
                    <p>DDP: {mText.ddpHeadline}</p>
                  </div>
                </div>
              )}

              {checkoutError && (
                <div className="border border-[#8B3A2B] bg-[#FFFFFF] p-3 text-xs text-[#8B3A2B]">
                  {checkoutError}
                </div>
              )}
            </>
          )}
        </div>

        {/* High-Trust Checkout Footer */}
        {hasFootwear && (
          <div className="bg-[#FFFFFF] border-t border-[#E6DFD5] px-6 py-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#6A5F56]">
                <span>{isZh ? "DDP 国际快递与进口关税" : "DDP Express Shipping & Duties"}</span>
                <span className="font-mono text-[#1E1815]">
                  {isZh ? "全免（已包税）" : "FREE (PREPAID)"}
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-1">
                <span className="font-serif text-lg text-[#1E1815]">
                  {isZh ? "预计结账总额" : "Estimated Total"}
                </span>
                <span
                  data-testid="cart-subtotal-amount"
                  className="font-mono text-lg font-medium text-[#1E1815]"
                >
                  {formatMoney(totalAmount, market, { includeCode: true })}
                </span>
              </div>
              <p className="text-[11px] text-[#6A5F56]">
                {isZh ? (
                  <>
                    或选 Klarna 4 期免息，每期仅{" "}
                    <span className="font-mono text-[#1E1815] font-medium">
                      {formatKlarnaInstallment(totalAmount, market)}
                    </span>{" "}
                    · 到货零额外关税
                  </>
                ) : (
                  <>
                    Or 4 interest-free payments of{" "}
                    <span className="font-mono text-[#1E1815] font-medium">
                      {formatKlarnaInstallment(totalAmount, market)}
                    </span>{" "}
                    with Klarna · Zero hidden customs fees
                  </>
                )}
              </p>
            </div>

            {/* Primary Stripe Checkout CTA */}
            <button
              type="button"
              disabled={checkingOut !== null}
              onClick={() => handleCheckout("stripe")}
              data-testid="checkout-stripe-button"
              className="w-full py-3.5 px-5 bg-[#1E1815] text-[#F8F5F0] font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-[#B87333] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {checkingOut === "stripe" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              <span>
                {isZh
                  ? `前往 Stripe 安全结账 · ${formatMoney(totalAmount, market)}`
                  : `Proceed to Checkout · ${formatMoney(totalAmount, market)}`}
              </span>
            </button>

            {/* Express Checkout Trio */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                disabled={checkingOut !== null}
                onClick={() => handleCheckout("apple_pay")}
                className="py-2.5 border border-[#1E1815] bg-[#1E1815] text-[#FFFFFF] text-[11px] font-medium tracking-tight hover:opacity-90 transition-opacity cursor-pointer"
              >
                {checkingOut === "apple_pay" ? "..." : " Pay"}
              </button>
              <button
                type="button"
                disabled={checkingOut !== null}
                onClick={() => handleCheckout("shop_pay")}
                className="py-2.5 border border-[#E6DFD5] bg-[#F8F5F0] text-[#1E1815] text-[11px] font-mono tracking-tight hover:border-[#1E1815] transition-colors cursor-pointer"
              >
                {checkingOut === "shop_pay" ? "..." : "Shop Pay"}
              </button>
              <button
                type="button"
                disabled={checkingOut !== null}
                onClick={() => handleCheckout("klarna")}
                className="py-2.5 border border-[#E6DFD5] bg-[#F8F5F0] text-[#1E1815] text-[11px] font-mono tracking-tight hover:border-[#B87333] transition-colors cursor-pointer"
              >
                {checkingOut === "klarna"
                  ? "..."
                  : isZh
                    ? "Klarna 4期"
                    : "Klarna 4×"}
              </button>
            </div>

            <p className="text-[10.5px] text-center text-[#6A5F56]">
              {isZh
                ? "14 天未穿可退 · 首单免费换尺码 · Stripe PCI-DSS 加密支付"
                : "14-Day Unworn Return · Free Size Exchange · PCI-DSS Encrypted"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
