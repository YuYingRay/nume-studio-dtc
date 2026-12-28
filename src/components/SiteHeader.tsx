"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, ShoppingBag, X, ChevronDown } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  formatKlarnaInstallment,
  formatMoney,
  MARKET_LIST,
  type MarketCode,
} from "@/lib/geo-pricing";
import { MARKET_I18N } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const {
    locale,
    setLocale,
    market,
    setMarket,
    marketConfig,
    openCart,
    totalItemsCount,
  } = useStore();
  const [marketMenuOpen, setMarketMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isZh = locale === "zh";
  const mText = MARKET_I18N[market][locale];

  const navLinks = [
    { href: "/#collection", label: isZh ? "首发系列" : "Collection" },
    { href: "/#patina", label: isZh ? "养色实验" : "Patina Lab" },
    { href: "/product/gat-nume", label: isZh ? "01 / 德训鞋" : "01 / GAT" },
    { href: "/archive", label: isZh ? "微瑕特卖" : "Archive" },
    { href: "/wholesale", label: isZh ? "买手合作" : "Wholesale" },
  ];

  const flagshipFormatted = formatMoney(marketConfig.flagshipPrice, market, {
    includeCode: true,
  });
  const klarnaFormatted = formatKlarnaInstallment(
    marketConfig.flagshipPrice,
    market
  );

  const handleSelectMarket = (code: MarketCode) => {
    setMarket(code);
    setMarketMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E6DFD5]">
      {/* Geo-Price Pinning Announcement Bar */}
      <div className="bg-[#1E1815] text-[#F8F5F0] border-b border-[#2F2723]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4 text-[11px] font-mono tracking-[0.04em]">
          <div className="flex items-center gap-2.5 truncate">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B87333] shrink-0" />
            <span className="text-[#C89D6C] uppercase shrink-0">
              {marketConfig.code} — {flagshipFormatted}
            </span>
            <span className="text-[#6A5F56] hidden sm:inline">·</span>
            <span className="truncate text-[#F8F5F0]/90 font-sans sm:font-mono">
              {mText.taxBadge}
            </span>
            {market === "US" && (
              <span className="hidden lg:inline text-[#C89D6C]">
                · {isZh ? `Klarna 4期免息 × ${klarnaFormatted}` : `Klarna: 4 × ${klarnaFormatted}`}
              </span>
            )}
          </div>

          {/* Quick Market Pills on Desktop */}
          <div
            className="hidden md:flex items-center gap-1 shrink-0"
            role="group"
            aria-label={isZh ? "选择收货市场" : "Select shipping market"}
          >
            {MARKET_LIST.map((m) => {
              const active = m.code === market;
              return (
                <button
                  key={m.code}
                  type="button"
                  onClick={() => handleSelectMarket(m.code)}
                  data-testid={`topbar-market-${m.code}`}
                  className={`px-2 py-0.5 text-[10px] font-mono tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    active
                      ? "bg-[#B87333] text-[#FFFFFF]"
                      : "text-[#F8F5F0]/65 hover:text-[#FFFFFF]"
                  }`}
                >
                  {m.code} {m.symbol}
                  {m.flagshipPrice}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Architectural Navigation */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2">
        {/* Left Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Primary Navigation"
        >
          {navLinks.map((item) => {
            const isActive =
              item.href !== "/#collection" &&
              item.href !== "/#patina" &&
              pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[11.5px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "text-[#B87333] font-medium"
                    : "text-[#1E1815]/80 hover:text-[#1E1815]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="lg:hidden p-1.5 text-[#1E1815] cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5 stroke-[1.3]" />
          ) : (
            <Menu className="w-5 h-5 stroke-[1.3]" />
          )}
        </button>

        {/* Center Wordmark */}
        <Link
          href="/"
          className="flex flex-col items-center group"
          aria-label="NUME STUDIO Home"
        >
          <span className="font-serif text-2xl sm:text-[26px] tracking-[0.34em] pl-[0.34em] font-normal text-[#1E1815] leading-none">
            NUME
          </span>
          <span className="font-mono text-[8.5px] tracking-[0.26em] pl-[0.26em] uppercase text-[#6A5F56] mt-1">
            {isZh ? "天然植鞣鞋履工坊" : "VEG-TAN ATELIER"}
          </span>
        </Link>

        {/* Right Controls: EN/中文 Switcher + Market Dropdown + Bag */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Language Switcher (EN | 中文) */}
          <div
            className="inline-flex items-center border border-[#E6DFD5] bg-[#FFFFFF]/90 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              data-testid="lang-switch-en"
              onClick={() => setLocale("en")}
              className={`px-2 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors cursor-pointer ${
                locale === "en"
                  ? "bg-[#1E1815] text-[#F8F5F0]"
                  : "text-[#6A5F56] hover:text-[#1E1815]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              data-testid="lang-switch-zh"
              onClick={() => setLocale("zh")}
              className={`px-2 py-1 text-[10.5px] tracking-[0.06em] transition-colors cursor-pointer ${
                locale === "zh"
                  ? "bg-[#1E1815] text-[#F8F5F0]"
                  : "text-[#6A5F56] hover:text-[#1E1815]"
              }`}
            >
              中文
            </button>
          </div>

          {/* Interactive Country / Currency Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMarketMenuOpen((v) => !v)}
              data-testid="market-switcher-trigger"
              className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#1E1815] hover:text-[#B87333] transition-colors py-1.5 px-2 border border-[#E6DFD5] bg-[#FFFFFF]/80 cursor-pointer"
              aria-expanded={marketMenuOpen}
              aria-haspopup="listbox"
            >
              <Globe className="w-3.5 h-3.5 stroke-[1.4] text-[#B87333]" />
              <span className="hidden sm:inline">{marketConfig.flagLabel}</span>
              <span className="sm:hidden">{marketConfig.code}</span>
              <ChevronDown
                className={`w-3 h-3 stroke-[1.5] transition-transform ${
                  marketMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {marketMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setMarketMenuOpen(false)}
                />
                <div
                  role="listbox"
                  aria-label={isZh ? "选择国家与币种" : "Choose Market & Currency"}
                  className="absolute right-0 mt-2 w-80 bg-[#FFFFFF] border border-[#E6DFD5] shadow-[0_18px_40px_rgba(30,24,21,0.08)] z-40 p-2"
                >
                  <div className="px-3 py-2 border-b border-[#E6DFD5]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6A5F56]">
                      {isZh ? "全球多市场完税路由与币种" : "Geo-Pinned Duties & Currency"}
                    </p>
                  </div>
                  <div className="divide-y divide-[#E6DFD5]/70">
                    {MARKET_LIST.map((m) => {
                      const active = m.code === market;
                      const localizedM = MARKET_I18N[m.code][locale];
                      return (
                        <button
                          key={m.code}
                          type="button"
                          role="option"
                          aria-selected={active}
                          data-testid={`dropdown-market-${m.code}`}
                          onClick={() => handleSelectMarket(m.code)}
                          className={`w-full text-left px-3 py-2.5 transition-colors cursor-pointer ${
                            active ? "bg-[#F8F5F0]" : "hover:bg-[#F8F5F0]/60"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[12px] font-medium text-[#1E1815]">
                              {localizedM.countryLabel}
                            </span>
                            <span
                              className={`font-mono text-[11px] ${
                                active
                                  ? "text-[#B87333] font-medium"
                                  : "text-[#1E1815]"
                              }`}
                            >
                              {m.symbol}
                              {m.flagshipPrice} {m.currency}
                            </span>
                          </div>
                          <p className="text-[10.5px] text-[#6A5F56] mt-0.5">
                            {localizedM.taxBadge}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Bag Button */}
          <button
            type="button"
            onClick={openCart}
            data-testid="open-cart-button"
            className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#1E1815] hover:text-[#B87333] transition-colors cursor-pointer"
            aria-label={isZh ? `打开购物袋，共 ${totalItemsCount} 件` : `Open shopping bag, ${totalItemsCount} items`}
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.4]" />
            <span className="hidden sm:inline font-sans sm:font-mono">
              {isZh ? "购物袋" : "Bag"}
            </span>
            <span
              data-testid="cart-badge-count"
              className="inline-flex items-center justify-center min-w-5 h-5 px-1 text-[10px] border border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
            >
              {totalItemsCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E6DFD5] bg-[#F8F5F0] px-6 py-6 space-y-5">
          <div className="flex flex-col space-y-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase tracking-[0.2em] text-[#1E1815]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-[#E6DFD5]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6A5F56] mb-2">
              {isZh ? "收货国家 / 关税路由" : "Shipping Region"}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {MARKET_LIST.map((m) => (
                <button
                  key={m.code}
                  type="button"
                  onClick={() => {
                    handleSelectMarket(m.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 text-left border font-mono text-[11px] cursor-pointer ${
                    m.code === market
                      ? "border-[#1E1815] bg-[#1E1815] text-[#F8F5F0]"
                      : "border-[#E6DFD5] bg-[#FFFFFF] text-[#1E1815]"
                  }`}
                >
                  {m.code} · {m.symbol}
                  {m.flagshipPrice}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
