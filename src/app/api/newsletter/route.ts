import { NextRequest, NextResponse } from "next/server";
import { persistNewsletterSubscriber } from "@/lib/supabase";
import { MARKETS, type MarketCode } from "@/lib/geo-pricing";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      locale?: string;
      market?: string;
      source?: string;
    };

    const email = body.email?.trim().toLowerCase() || "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const locale = body.locale === "zh" ? "zh" : "en";
    const rawMarket = (body.market || "US").toUpperCase();
    const market: MarketCode =
      rawMarket in MARKETS ? (rawMarket as MarketCode) : "US";

    const dbRes = await persistNewsletterSubscriber({
      email,
      locale,
      market,
      source: body.source || "footer",
    });

    return NextResponse.json(
      {
        subscribed: true,
        alreadySubscribed: Boolean(dbRes.alreadySubscribed),
        persistedToSupabase: dbRes.persisted,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process subscription right now." },
      { status: 500 }
    );
  }
}
