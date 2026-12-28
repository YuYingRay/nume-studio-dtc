import { NextRequest, NextResponse } from "next/server";
import {
  createDtcCheckoutSession,
  type CheckoutLineInput,
} from "@/lib/stripe";
import { MARKETS, type MarketCode } from "@/lib/geo-pricing";
import { persistCheckoutOrder } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      market?: string;
      items?: CheckoutLineInput[];
      expressMethod?: "stripe" | "apple_pay" | "shop_pay" | "klarna";
    };

    const rawMarket = (body.market || "US").toUpperCase();
    const market: MarketCode =
      rawMarket in MARKETS ? (rawMarket as MarketCode) : "US";

    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json(
        { error: "Your bag is empty. Add a silhouette before checking out." },
        { status: 400 }
      );
    }

    const origin =
      request.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    const result = await createDtcCheckoutSession({
      market,
      items,
      expressMethod: body.expressMethod ?? "stripe",
      origin,
    });

    // Persist checkout reservation to Supabase Postgres
    const dbSave = await persistCheckoutOrder({
      sessionId: result.sessionId,
      mode: result.mode,
      market,
      currency: result.currency,
      subtotal: result.subtotal,
      klarnaInstallment: result.klarnaInstallment,
      expressMethod: body.expressMethod ?? "stripe",
      ddpSummary: result.ddpSummary,
      items,
    });

    return NextResponse.json(
      {
        ...result,
        persistedToSupabase: dbSave.persisted,
      },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to initialize checkout.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
