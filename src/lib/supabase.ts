import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { MarketCode } from "@/lib/geo-pricing";
import type { CheckoutLineInput } from "@/lib/stripe";

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url.includes("replace_with") || key.includes("replace_with")) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return cachedClient;
}

export interface LiveProductRow {
  slug: string;
  batch_code: string;
  batch_reserved: number;
  batch_total: number;
  price_us: number;
  price_uk: number;
  price_au: number;
  price_eu: number;
}

export async function fetchLiveProductInventory(): Promise<
  Record<string, LiveProductRow>
> {
  const supabase = getSupabaseClient();
  if (!supabase) return {};

  try {
    const { data, error } = await supabase
      .from("nume_products")
      .select(
        "slug, batch_code, batch_reserved, batch_total, price_us, price_uk, price_au, price_eu"
      );

    if (error || !data) return {};

    const map: Record<string, LiveProductRow> = {};
    for (const row of data as LiveProductRow[]) {
      map[row.slug] = row;
    }
    return map;
  } catch {
    return {};
  }
}

export async function persistCheckoutOrder(record: {
  sessionId: string;
  mode: string;
  market: MarketCode;
  currency: string;
  subtotal: number;
  klarnaInstallment: number;
  expressMethod: string;
  ddpSummary: string;
  items: CheckoutLineInput[];
}): Promise<{ persisted: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { persisted: false };
  }

  const { error } = await supabase.from("nume_checkout_orders").insert({
    session_id: record.sessionId,
    mode: record.mode,
    market: record.market,
    currency: record.currency,
    subtotal: record.subtotal,
    klarna_installment: record.klarnaInstallment,
    express_method: record.expressMethod,
    ddp_summary: record.ddpSummary,
    items: record.items,
    status: record.mode === "live_stripe" ? "awaiting_stripe_payment" : "sandbox_reserved",
  });

  if (error) {
    return { persisted: false, error: error.message };
  }
  return { persisted: true };
}

export async function persistWholesaleApplication(record: {
  applicationId: string;
  storeName: string;
  contactName?: string;
  email: string;
  cityCountry: string;
  storeType?: string;
  websiteOrIg?: string;
  packTier: string;
  silhouettes: string[];
  notes?: string;
}): Promise<{ persisted: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { persisted: false };
  }

  const { error } = await supabase.from("nume_wholesale_applications").insert({
    application_id: record.applicationId,
    store_name: record.storeName,
    contact_name: record.contactName || null,
    email: record.email,
    city_country: record.cityCountry,
    store_type: record.storeType || null,
    website_or_ig: record.websiteOrIg || null,
    pack_tier: record.packTier,
    silhouettes: record.silhouettes,
    notes: record.notes || null,
  });

  if (error) {
    return { persisted: false, error: error.message };
  }
  return { persisted: true };
}

export async function persistNewsletterSubscriber(record: {
  email: string;
  locale: "en" | "zh";
  market: MarketCode;
  source?: string;
}): Promise<{ persisted: boolean; alreadySubscribed?: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { persisted: false };
  }

  const { error } = await supabase.from("nume_newsletter_subscribers").insert({
    email: record.email.toLowerCase(),
    locale: record.locale,
    market: record.market,
    source: record.source || "footer",
  });

  if (error) {
    // Postgres unique_violation (23505) means email is already registered
    if (error.code === "23505") {
      return { persisted: true, alreadySubscribed: true };
    }
    return { persisted: false, error: error.message };
  }
  return { persisted: true };
}
