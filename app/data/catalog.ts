import catalogData from "./product-catalog.json";

export type CatalogProduct = {
  asin: string;
  title: string;
  name: string;
  brand: string | null;
  image: string;
  amazonUrl: string;
  format: string;
  specs: string[];
  fit: string;
  pros: string[];
  cons: string[];
  variants: number;
};

type CatalogPayload = {
  generatedBy: string;
  totalProducts: number;
  uniqueAsins: number;
  counts: Record<string, { source: number; published: number }>;
  listings: Record<string, CatalogProduct[]>;
  index: Record<string, CatalogProduct>;
};

const catalog = catalogData as CatalogPayload;

/**
 * Consumables that slipped into a brewer listing during catalog capture.
 * Coffee pod packs are not brewers, so they never belong in a comparison.
 */
const EXCLUDED_ASINS = new Set([
  // CPSC recall 27-122 (10 Dec 2026): Nutribullet 600/900 series cup-rim
  // hazard. Recalled models are never recommended or listed (28 Dec 2026).
  "B0GS4Z9QXP", // nutribullet Pro 900 personal blender (recalled, discontinued)
  "B07CTBHQZK", // Nutribullet 600W personal blender NBR-060 (recalled)
  "B00N0JIACS", // Two Rivers flavored coffee pods (40 count)
  "B00QJ912XU", // Crazy Cups flavored coffee pods (20 count)
  "B0CFDRDH6C", // Original Donut Shop K-Cup pods (24 count)
]);

/** Every product compared in one guide, already filtered and de-duplicated. */
export function getListing(slug: string): CatalogProduct[] {
  return (catalog.listings[slug] ?? []).filter((item) => !EXCLUDED_ASINS.has(item.asin));
}

/** Look a product up by ASIN across every guide. */
export function getCatalogProduct(asin: string): CatalogProduct | undefined {
  if (EXCLUDED_ASINS.has(asin)) return undefined;
  return catalog.index[asin];
}

export function getListingCounts(slug: string) {
  const counts = catalog.counts[slug];
  if (!counts) return counts;
  const excluded = (catalog.listings[slug] ?? []).filter((item) =>
    EXCLUDED_ASINS.has(item.asin),
  ).length;
  return excluded ? { ...counts, published: counts.published - excluded } : counts;
}

export const totalCatalogProducts = catalog.totalProducts;
export const uniqueCatalogAsins = catalog.uniqueAsins;
