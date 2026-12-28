import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, PRODUCTS } from "@/data/catalog";
import { fetchLiveProductInventory } from "@/lib/supabase";
import { ProductDetailClient } from "@/components/ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Silhouette Not Found" };
  }

  return {
    title: `${product.name} — ${product.subtitle}`,
    description: `${product.tagline} Crafted from 1.5mm LWG vegetable-tanned cowhide on a cushioned European crepe cupsole. $175 USD / £134 UK Duty-Free DDP.`,
    openGraph: {
      title: `${product.name} | NUME STUDIO`,
      description: product.tagline,
      images: [product.colorways[0].primaryImage],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const baseProduct = getProductBySlug(slug);

  if (!baseProduct) {
    notFound();
  }

  const liveInventory = await fetchLiveProductInventory();
  const liveRow = liveInventory[baseProduct.slug];
  const product = liveRow
    ? {
        ...baseProduct,
        batchCode: liveRow.batch_code || baseProduct.batchCode,
        batchReserved: Number(liveRow.batch_reserved),
        batchTotal: Number(liveRow.batch_total),
        prices: {
          US: Number(liveRow.price_us),
          UK: Number(liveRow.price_uk),
          AU: Number(liveRow.price_au),
          EU: Number(liveRow.price_eu),
        },
      }
    : baseProduct;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://numestudio.com";

  // GEO & Rich-Snippet Structured Product JSON-LD
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} — ${product.subtitle}`,
    description: product.description,
    sku: product.id,
    mpn: product.lastCode,
    material:
      "1.5mm LWG Gold-Certified Full-Grain Semi-Waxed Vegetable-Tanned Cowhide Leather, Chrome-Free Calfskin Lining, Ortholite Footbed, Natural Crepe & EVA Cupsole",
    image: product.colorways.map((c) => `${siteUrl}${c.primaryImage}`),
    brand: {
      "@type": "Brand",
      name: "NUME STUDIO",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: [
      {
        "@type": "Offer",
        url: `${siteUrl}/product/${product.slug}`,
        priceCurrency: "USD",
        price: product.prices.US.toFixed(2),
        availability: "https://schema.org/PreOrder",
        itemCondition: "https://schema.org/NewCondition",
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: {
            "@type": "MonetaryAmount",
            value: "0.00",
            currency: "USD",
          },
          shippingDestination: {
            "@type": "DefinedRegion",
            addressCountry: "US",
          },
        },
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          applicableCountry: ["US", "GB", "AU", "FR", "NL", "DE"],
          returnPolicyCategory:
            "https://schema.org/MerchantReturnFiniteReturnWindow",
          merchantReturnDays: 14,
          returnMethod: "https://schema.org/ReturnByMail",
          returnFees: "https://schema.org/ReturnShippingFees",
        },
      },
      {
        "@type": "Offer",
        url: `${siteUrl}/product/${product.slug}?market=UK`,
        priceCurrency: "GBP",
        price: product.prices.UK.toFixed(2),
        availability: "https://schema.org/PreOrder",
        itemCondition: "https://schema.org/NewCondition",
      },
      {
        "@type": "Offer",
        url: `${siteUrl}/product/${product.slug}?market=AU`,
        priceCurrency: "AUD",
        price: product.prices.AU.toFixed(2),
        availability: "https://schema.org/PreOrder",
        itemCondition: "https://schema.org/NewCondition",
      },
      {
        "@type": "Offer",
        url: `${siteUrl}/product/${product.slug}?market=EU`,
        priceCurrency: "EUR",
        price: product.prices.EU.toFixed(2),
        availability: "https://schema.org/PreOrder",
        itemCondition: "https://schema.org/NewCondition",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Suspense fallback={<div className="min-h-screen bg-[#F8F5F0]" />}>
        <ProductDetailClient product={product} />
      </Suspense>
    </>
  );
}
