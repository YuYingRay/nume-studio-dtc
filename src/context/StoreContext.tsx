"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CARE_KIT_PRODUCT } from "@/data/catalog";
import { MARKETS, type MarketCode, type MarketPriceMap } from "@/lib/geo-pricing";
import type { Locale } from "@/lib/i18n";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  colorwayName: string;
  euSize: number;
  usSizeLabel: string;
  prices: MarketPriceMap;
  image: string;
  quantity: number;
  shippingNote: string;
  isArchive?: boolean;
}

interface StoreContextValue {
  locale: Locale;
  setLocale: (lang: Locale) => void;
  toggleLocale: () => void;
  market: MarketCode;
  setMarket: (code: MarketCode) => void;
  marketConfig: (typeof MARKETS)[MarketCode];
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">, openDrawer?: boolean) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, delta: number) => void;
  clearCart: () => void;
  includeCareKit: boolean;
  setIncludeCareKit: (next: boolean) => void;
  toggleCareKit: () => void;
  footwearSubtotal: number;
  careKitPrice: number;
  totalAmount: number;
  totalItemsCount: number;
  hasFootwear: boolean;
  ddpUnlocked: boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY_LOCALE = "nume_studio_locale_v1";
const STORAGE_KEY_MARKET = "nume_studio_market_v1";
const STORAGE_KEY_CART = "nume_studio_cart_v1";
const STORAGE_KEY_CARE_KIT = "nume_studio_carekit_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [market, setMarketState] = useState<MarketCode>("US");
  const [items, setItems] = useState<CartItem[]>([]);
  const [includeCareKit, setIncludeCareKitState] = useState<boolean>(true);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Hydrate locale, market & cart from URL param, localStorage, or browser language
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);

      const urlLang = params.get("lang")?.toLowerCase();
      if (urlLang === "zh" || urlLang === "en") {
        setLocaleState(urlLang);
      } else {
        const savedLocale = localStorage.getItem(STORAGE_KEY_LOCALE);
        if (savedLocale === "zh" || savedLocale === "en") {
          setLocaleState(savedLocale);
        } else if (
          typeof navigator !== "undefined" &&
          navigator.language?.toLowerCase().startsWith("zh")
        ) {
          setLocaleState("zh");
        }
      }

      const urlMarket = params.get("market")?.toUpperCase();
      if (urlMarket === "US" || urlMarket === "UK" || urlMarket === "AU" || urlMarket === "EU") {
        setMarketState(urlMarket);
      } else {
        const savedMarket = localStorage.getItem(STORAGE_KEY_MARKET);
        if (
          savedMarket === "US" ||
          savedMarket === "UK" ||
          savedMarket === "AU" ||
          savedMarket === "EU"
        ) {
          setMarketState(savedMarket);
        }
      }

      const savedCart = localStorage.getItem(STORAGE_KEY_CART);
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }

      const savedCare = localStorage.getItem(STORAGE_KEY_CARE_KIT);
      if (savedCare !== null) {
        setIncludeCareKitState(savedCare === "true");
      }
    } catch {
      // Ignore storage access restrictions
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_LOCALE, locale);
      document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    } catch {
      // ignore
    }
  }, [locale, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_MARKET, market);
    } catch {
      // ignore
    }
  }, [market, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_CARE_KIT, String(includeCareKit));
    } catch {
      // ignore
    }
  }, [includeCareKit, hydrated]);

  const setLocale = useCallback((lang: Locale) => {
    setLocaleState(lang);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "zh" ? "en" : "zh"));
  }, []);

  const setMarket = useCallback((code: MarketCode) => {
    setMarketState(code);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, "quantity">, openDrawer = true) => {
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.key === incoming.key);
        if (idx >= 0) {
          // Archive pairs are one-of-one studio samples
          if (incoming.isArchive) return prev;
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [...prev, { ...incoming, quantity: 1 }];
      });
      if (openDrawer) {
        setIsCartOpen(true);
      }
    },
    []
  );

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.key !== key) return item;
          if (item.isArchive && delta > 0) return item;
          return { ...item, quantity: item.quantity + delta };
        })
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const setIncludeCareKit = useCallback((next: boolean) => {
    setIncludeCareKitState(next);
  }, []);

  const toggleCareKit = useCallback(() => {
    setIncludeCareKitState((prev) => !prev);
  }, []);

  const marketConfig = MARKETS[market];

  const hasFootwear = items.length > 0;
  const footwearSubtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + item.prices[market] * item.quantity,
        0
      ),
    [items, market]
  );

  const careKitPrice = CARE_KIT_PRODUCT.prices[market];
  const effectiveCareKit = hasFootwear && includeCareKit ? careKitPrice : 0;
  const totalAmount = footwearSubtotal + effectiveCareKit;
  const footwearCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );
  const totalItemsCount =
    footwearCount + (hasFootwear && includeCareKit ? 1 : 0);

  // Every footwear reservation qualifies for Free DDP Express shipping
  const ddpUnlocked =
    hasFootwear &&
    (footwearSubtotal >= marketConfig.freeShippingThreshold ||
      items.some((i) => !i.isArchive));

  const value: StoreContextValue = {
    locale,
    setLocale,
    toggleLocale,
    market,
    setMarket,
    marketConfig,
    items,
    isCartOpen,
    openCart,
    closeCart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    includeCareKit,
    setIncludeCareKit,
    toggleCareKit,
    footwearSubtotal,
    careKitPrice,
    totalAmount,
    totalItemsCount,
    hasFootwear,
    ddpUnlocked,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside <StoreProvider />");
  }
  return ctx;
}
