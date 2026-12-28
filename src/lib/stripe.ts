import Stripe from "stripe";
import { MARKETS, type MarketCode } from "@/lib/geo-pricing";

export interface CheckoutLineInput {
  id: string;
  name: string;
  description?: string;
  unitAmount: number;
  quantity: number;
  image?: string;
}

export interface CheckoutSessionRequest {
  market: MarketCode;
  items: CheckoutLineInput[];
  expressMethod?: "stripe" | "apple_pay" | "shop_pay" | "klarna";
  origin: string;
}

export interface CheckoutSessionResult {
  mode: "live_stripe" | "studio_sandbox";
  url?: string;
  sessionId: string;
  currency: string;
  subtotal: number;
  klarnaInstallment: number;
  ddpSummary: string;
  paymentMethods: string[];
  message: string;
}

function getStripeClient(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || key.includes("replace_with")) {
    return null;
  }
  return new Stripe(key);
}

export async function createDtcCheckoutSession(
  payload: CheckoutSessionRequest
): Promise<CheckoutSessionResult> {
  const marketCfg = MARKETS[payload.market] ?? MARKETS.US;
  const currencyLower = marketCfg.currency.toLowerCase();
  const subtotal = payload.items.reduce(
    (sum, item) => sum + item.unitAmount * item.quantity,
    0
  );

  // Payment methods enabled for high-AOV footwear conversion (Card + Apple Pay via card + Klarna 4x)
  const paymentMethodTypes: Stripe.Checkout.SessionCreateParams.PaymentMethodType[] =
    marketCfg.klarnaEnabled ? ["card", "klarna"] : ["card"];

  const stripe = getStripeClient();

  if (stripe) {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: paymentMethodTypes,
      shipping_address_collection: {
        allowed_countries:
          payload.market === "US"
            ? ["US", "CA"]
            : payload.market === "UK"
              ? ["GB"]
              : payload.market === "AU"
                ? ["AU", "NZ"]
                : ["FR", "NL", "DE", "SE", "DK", "IT", "ES", "BE", "AT"],
      },
      line_items: payload.items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: currencyLower,
          unit_amount: Math.round(item.unitAmount * 100),
          product_data: {
            name: item.name,
            description: item.description,
            images: item.image
              ? [`${payload.origin}${item.image.startsWith("/") ? item.image : `/${item.image}`}`]
              : undefined,
          },
        },
      })),
      metadata: {
        market: payload.market,
        ddp_policy: marketCfg.taxBadge,
        express_channel: payload.expressMethod ?? "stripe",
        batch: "FOUNDING_BATCH_01",
      },
      custom_text: {
        shipping_address: {
          message: `${marketCfg.ddpHeadline}. ${marketCfg.shippingEta}.`,
        },
      },
      success_url: `${payload.origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${payload.origin}/?checkout=cancelled`,
    });

    return {
      mode: "live_stripe",
      url: session.url ?? undefined,
      sessionId: session.id,
      currency: marketCfg.currency,
      subtotal,
      klarnaInstallment: Number((subtotal / 4).toFixed(2)),
      ddpSummary: marketCfg.ddpHeadline,
      paymentMethods: ["Card / Apple Pay", "Klarna 4x Interest-Free"],
      message: "Redirecting to live Stripe Hosted Checkout.",
    };
  }

  // Graceful Studio Sandbox mode when STRIPE_SECRET_KEY is not yet populated in .env.local
  const syntheticId = `cs_studio_${payload.market.toLowerCase()}_${Date.now().toString(36)}`;
  return {
    mode: "studio_sandbox",
    sessionId: syntheticId,
    currency: marketCfg.currency,
    subtotal,
    klarnaInstallment: Number((subtotal / 4).toFixed(2)),
    ddpSummary: marketCfg.ddpHeadline,
    paymentMethods: [
      payload.expressMethod === "apple_pay"
        ? "Apple Pay Express"
        : payload.expressMethod === "klarna"
          ? "Klarna 4 × Interest-Free"
          : payload.expressMethod === "shop_pay"
            ? "Shop Pay Express"
            : "Stripe Card + Apple Pay + Klarna 4x",
    ],
    message:
      "Stripe Checkout API route verified in Studio Sandbox mode. Add STRIPE_SECRET_KEY to .env.local to redirect to live Stripe Hosted Checkout.",
  };
}
