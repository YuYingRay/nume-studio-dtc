import React from "react";
import { fetchStorefrontProducts } from "@/lib/shopify";
import { HomeClient } from "@/components/HomeClient";

export default async function HomePage() {
  const { products } = await fetchStorefrontProducts();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://numestudio.com";

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "NUME STUDIO Founding Batch #01 — Vegetable-Tanned Leather Footwear",
    itemListElement: products.map((product, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `${siteUrl}/product/${product.slug}`,
      name: product.name,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <HomeClient products={products} />
    </>
  );
}
