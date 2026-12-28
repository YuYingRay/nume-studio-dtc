import { PRODUCTS, type Product } from "@/data/catalog";
import { fetchLiveProductInventory } from "@/lib/supabase";

export interface ShopifyStorefrontConfig {
  domain: string;
  accessToken: string;
  apiVersion: string;
}

export interface ShopifyProductNode {
  id: string;
  handle: string;
  title: string;
  description: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        availableForSale: boolean;
        price: {
          amount: string;
          currencyCode: string;
        };
      };
    }>;
  };
}

export function getShopifyConfig(): ShopifyStorefrontConfig | null {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  const apiVersion = process.env.SHOPIFY_API_VERSION || "2025-07";

  if (!domain || !accessToken || accessToken.includes("replace_with")) {
    return null;
  }
  return { domain, accessToken, apiVersion };
}

export async function shopifyStorefrontFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T | null> {
  const cfg = getShopifyConfig();
  if (!cfg) return null;

  const endpoint = `https://${cfg.domain}/api/${cfg.apiVersion}/graphql.json`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": cfg.accessToken,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Shopify Storefront API error (${res.status})`);
  }

  const json = (await res.json()) as { data?: T; errors?: Array<{ message: string }> };
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }
  return json.data ?? null;
}

const GET_PRODUCTS_QUERY = `
  query GetNumeCatalog($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          description
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 20) {
            edges {
              node {
                id
                title
                availableForSale
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
`;

export async function fetchStorefrontProducts(): Promise<{
  source: "shopify" | "supabase" | "local_atelier_catalog";
  products: Product[];
}> {
  let baseProducts: Product[] = PRODUCTS;
  let source: "shopify" | "supabase" | "local_atelier_catalog" =
    "local_atelier_catalog";

  // 1. Merge live Founding Batch reservation counts & geo prices from Supabase
  const liveInventory = await fetchLiveProductInventory();
  if (Object.keys(liveInventory).length > 0) {
    source = "supabase";
    baseProducts = baseProducts.map((local) => {
      const row = liveInventory[local.slug];
      if (!row) return local;
      return {
        ...local,
        batchCode: row.batch_code || local.batchCode,
        batchReserved: Number(row.batch_reserved),
        batchTotal: Number(row.batch_total),
        prices: {
          US: Number(row.price_us),
          UK: Number(row.price_uk),
          AU: Number(row.price_au),
          EU: Number(row.price_eu),
        },
      };
    });
  }

  // 2. Optionally overlay Shopify Storefront GraphQL metadata when configured
  try {
    const data = await shopifyStorefrontFetch<{
      products: { edges: Array<{ node: ShopifyProductNode }> };
    }>(GET_PRODUCTS_QUERY, { first: 10 });

    if (data?.products?.edges?.length) {
      const merged = baseProducts.map((local) => {
        const match = data.products.edges.find(
          (e) => e.node.handle === local.slug
        );
        if (!match) return local;
        return {
          ...local,
          description: match.node.description || local.description,
        };
      });
      return { source: "shopify", products: merged };
    }
  } catch {
    // Fallback cleanly to Supabase or local atelier catalog
  }

  return { source, products: baseProducts };
}
