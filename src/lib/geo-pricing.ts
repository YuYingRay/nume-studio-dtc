export type MarketCode = "US" | "UK" | "AU" | "EU";

export interface MarketConfig {
  code: MarketCode;
  countryLabel: string;
  currency: "USD" | "GBP" | "AUD" | "EUR";
  symbol: string;
  flagLabel: string;
  flagshipPrice: number;
  taxBadge: string;
  shortTaxBadge: string;
  shippingEta: string;
  ddpHeadline: string;
  freeShippingThreshold: number;
  dutyNote: string;
  klarnaEnabled: boolean;
  returnLabelFee: string;
  localHub: string;
}

export const MARKETS: Record<MarketCode, MarketConfig> = {
  US: {
    code: "US",
    countryLabel: "United States",
    currency: "USD",
    symbol: "$",
    flagLabel: "US · USD",
    flagshipPrice: 175,
    taxBadge: "Free DDP Express · All US Duties Covered",
    shortTaxBadge: "All US Duties Covered",
    shippingEta: "15–18 Days (Batch #01) · 8–12 Day DDP Express",
    ddpHeadline: "US Section 301 & Customs Duties 100% Prepaid (DDP)",
    freeShippingThreshold: 150,
    dutyNote: "No surprise customs invoice upon US delivery. Duties settled under DDP.",
    klarnaEnabled: true,
    returnLabelFee: "$10",
    localHub: "Los Angeles, CA Return & Inspection Hub",
  },
  UK: {
    code: "UK",
    countryLabel: "United Kingdom",
    currency: "GBP",
    symbol: "£",
    flagLabel: "UK · GBP",
    flagshipPrice: 134,
    taxBadge: "UK Duty-Free Price · VAT Included",
    shortTaxBadge: "Under £135 Duty-Free · VAT Incl.",
    shippingEta: "15–18 Days (Batch #01) · 6–9 Day UK Express",
    ddpHeadline: "Pinned at £134 (Under £135 UK Customs Duty Threshold) · 20% VAT Included",
    freeShippingThreshold: 120,
    dutyNote: "Legally exempt from 17% UK footwear import duty. VAT settled at checkout.",
    klarnaEnabled: true,
    returnLabelFee: "£8",
    localHub: "London / Midlands Return & Inspection Hub",
  },
  AU: {
    code: "AU",
    countryLabel: "Australia",
    currency: "AUD",
    symbol: "A$",
    flagLabel: "AU · AUD",
    flagshipPrice: 265,
    taxBadge: "0% Import Duty · 5–8 Day Direct Express",
    shortTaxBadge: "0% AU Duty · 5–8 Day Express",
    shippingEta: "15–18 Days (Batch #01) · 5–8 Day AU Direct",
    ddpHeadline: "0% Import Duty Under AUD $1,000 Threshold · 5–8 Day Direct Express",
    freeShippingThreshold: 220,
    dutyNote: "Direct line-haul to Sydney, Melbourne & Brisbane with zero import duty.",
    klarnaEnabled: true,
    returnLabelFee: "A$14",
    localHub: "Melbourne, VIC Return & Inspection Hub",
  },
  EU: {
    code: "EU",
    countryLabel: "European Union",
    currency: "EUR",
    symbol: "€",
    flagLabel: "EU · EUR",
    flagshipPrice: 165,
    taxBadge: "DDP Tax-Included · Free Size Exchange",
    shortTaxBadge: "DDP Tax-Included · EU Express",
    shippingEta: "15–18 Days (Batch #01) · 8–12 Day EU DDP",
    ddpHeadline: "EU Import VAT & Customs Handling Prepaid (DDP) · Free Size Exchange",
    freeShippingThreshold: 145,
    dutyNote: "Zero courier handling fees on arrival across FR, NL, SE, DK, DE & EU-27.",
    klarnaEnabled: true,
    returnLabelFee: "€10",
    localHub: "Rotterdam, NL Return & Inspection Hub",
  },
};

export const MARKET_LIST: MarketConfig[] = [
  MARKETS.US,
  MARKETS.UK,
  MARKETS.AU,
  MARKETS.EU,
];

export interface MarketPriceMap {
  US: number;
  UK: number;
  AU: number;
  EU: number;
}

export function formatMoney(
  amount: number,
  market: MarketCode,
  options?: { decimals?: number; includeCode?: boolean }
): string {
  const cfg = MARKETS[market];
  const decimals = options?.decimals ?? (Number.isInteger(amount) ? 0 : 2);
  const formatted = amount.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return options?.includeCode
    ? `${cfg.symbol}${formatted} ${cfg.currency}`
    : `${cfg.symbol}${formatted}`;
}

export function formatKlarnaInstallment(amount: number, market: MarketCode): string {
  const installment = amount / 4;
  return formatMoney(installment, market, { decimals: 2 });
}
