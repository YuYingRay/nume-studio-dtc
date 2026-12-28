import { NextRequest, NextResponse } from "next/server";
import { persistWholesaleApplication } from "@/lib/supabase";

interface WholesaleApplicationBody {
  storeName?: string;
  contactName?: string;
  email?: string;
  cityCountry?: string;
  storeType?: string;
  websiteOrIg?: string;
  packTier?: string;
  silhouettes?: string[];
  notes?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as WholesaleApplicationBody;

    if (!body.storeName?.trim() || !body.email?.trim() || !body.cityCountry?.trim()) {
      return NextResponse.json(
        {
          error:
            "Please provide your boutique name, buyer email, and city/country.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    const applicationId = `NUME-B2B-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const packTier =
      body.packTier || "12-Pair Boutique Starter Pack ($88/pair DDP)";

    // Persist B2B boutique application to Supabase Postgres
    const dbSave = await persistWholesaleApplication({
      applicationId,
      storeName: body.storeName.trim(),
      contactName: body.contactName?.trim(),
      email: body.email.trim().toLowerCase(),
      cityCountry: body.cityCountry.trim(),
      storeType: body.storeType?.trim(),
      websiteOrIg: body.websiteOrIg?.trim(),
      packTier,
      silhouettes: Array.isArray(body.silhouettes) ? body.silhouettes : [],
      notes: body.notes?.trim(),
    });

    // Forward to optional webhook if configured in production
    if (process.env.WHOLESALE_WEBHOOK_URL) {
      await fetch(process.env.WHOLESALE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId,
          ...body,
          persistedToSupabase: dbSave.persisted,
          submittedAt: new Date().toISOString(),
        }),
      }).catch(() => undefined);
    }

    return NextResponse.json(
      {
        status: "received",
        applicationId,
        storeName: body.storeName.trim(),
        packTier,
        estimatedResponse: "Within 24 hours from our Founding Wholesale Desk",
        ddpIncluded: true,
        persistedToSupabase: dbSave.persisted,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process wholesale application at this time." },
      { status: 500 }
    );
  }
}
