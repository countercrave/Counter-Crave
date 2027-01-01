import { getCatalogProduct, getListing, type CatalogProduct } from "./catalog";
import type { Guide, GuidePick } from "./guide-data";
import { getProduct, type Product } from "./site-data";
import type { PickView } from "../components/PickCard";

export type ResolvedPick =
  | { kind: "catalog"; pick: GuidePick; product: CatalogProduct }
  | { kind: "curated"; pick: GuidePick; product: Product };

/** Resolve a guide's picks to Amazon-backed product records. */
export function resolvePicks(guide: Guide): ResolvedPick[] {
  const listing = getListing(guide.slug);
  return guide.picks.flatMap<ResolvedPick>((pick) => {
    if (pick.sourceAsin) {
      const product = listing.find((item) => item.asin === pick.sourceAsin) ?? getCatalogProduct(pick.sourceAsin);
      return product ? [{ kind: "catalog", pick, product }] : [];
    }
    if (pick.productId) {
      const product = getProduct(pick.productId);
      return product ? [{ kind: "curated", pick, product }] : [];
    }
    return [];
  });
}

export function pickView(resolved: ResolvedPick, index: number): PickView {
  const { pick } = resolved;
  if (resolved.kind === "catalog") {
    const product = resolved.product;
    return {
      key: `${product.asin}-${index}`,
      award: pick.award,
      reason: pick.reason,
      watchout: pick.watchout,
      name: product.name,
      brandLine: product.brand ? `${product.brand} · ${product.format}` : product.format,
      image: product.image,
      imageAlt: product.title,
      specs: product.specs,
      pros: product.pros,
      cons: product.cons,
      buyUrl: product.amazonUrl,
    };
  }
  const product = resolved.product;
  const catalog = getCatalogProduct(product.asin);
  return {
    key: `${product.id}-${index}`,
    award: pick.award,
    reason: pick.reason,
    watchout: pick.watchout,
    name: product.name,
    brandLine: product.format,
    image: product.image,
    imageAlt: product.imageAlt,
    specs: catalog?.specs.length ? catalog.specs : [product.capacity, product.power],
    pros: product.features,
    cons: product.cons,
    buyUrl: product.buyUrl,
  };
}

export function pickAsins(guide: Guide): Set<string> {
  return new Set(
    resolvePicks(guide).map((item) => (item.kind === "catalog" ? item.product.asin : item.product.asin)),
  );
}

/** Models compared in a guide, excluding the ones already shown as top picks. */
export function comparisonListing(guide: Guide): CatalogProduct[] {
  const picks = pickAsins(guide);
  return getListing(guide.slug).filter((product) => !picks.has(product.asin));
}

export function guideLeadImage(guide: Guide): { src: string; alt: string; count: number } {
  const first = resolvePicks(guide)[0];
  const count = getListing(guide.slug).length;
  if (!first) return { src: guide.image, alt: guide.imageAlt, count };
  if (first.kind === "catalog") return { src: first.product.image, alt: first.product.title, count };
  return { src: first.product.image, alt: first.product.imageAlt, count };
}

export type SectionImage = { src: string; name: string; alt: string };

/** Amazon CDN size suffixes let us request a lighter copy of the same photo.
 * Section figures render at most ~760px wide, so SL800 is plenty and keeps
 * pages light while the image optimizer is bypassed (Vercel quota stopgap). */
function lightImage(src: string): string {
  return src.replace(/\._AC_SL\d+_\./, "._AC_SL800_.");
}

/**
 * Distinct product photos for section figures (Saahil 2026-12-28: an image in
 * every section, explaining the heading, as many as relevant). The pool is the
 * guide's own top picks first (skipping the hero pick, which already leads the
 * page), then the rest of the compared listing — so every section image is a
 * real model from this guide, never a repeated stock shot. Explicit
 * section.image values in the data always take precedence in the template.
 */
export function sectionImagePool(guide: Guide): SectionImage[] {
  const seen = new Set<string>();
  const pool: SectionImage[] = [];
  const add = (src: string, name: string, alt: string) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    pool.push({ src: lightImage(src), name, alt });
  };
  const picks = resolvePicks(guide).map(pickView);
  for (const pick of picks.slice(1)) add(pick.image, pick.name, pick.imageAlt);
  for (const product of getListing(guide.slug)) add(product.image, product.name, product.title);
  for (const pick of picks.slice(0, 1)) add(pick.image, pick.name, pick.imageAlt);
  if (pool.length === 0 && guide.image) add(guide.image, guide.title, guide.imageAlt);
  return pool;
}

export const categoryNames: Record<Guide["category"], string> = {
  "air-fryers": "Air fryers",
  blenders: "Blenders",
  "rice-cookers": "Rice cookers",
  "coffee-makers": "Coffee makers",
  "vacuum-sealers": "Vacuum sealers",
  "wine-coolers": "Wine coolers",
  "pizza-ovens": "Pizza ovens",
  "electric-kettles": "Electric kettles",
  "electric-griddles": "Electric griddles",
  "coffee-grinders": "Coffee grinders",
  "stand-mixers": "Stand mixers",
  "slow-cookers": "Slow cookers",
  "pressure-cookers": "Pressure cookers",
  "knife-sharpeners": "Knife sharpeners",
  "water-filter-pitchers": "Water filter pitchers",
  "meat-thermometers": "Meat thermometers",
  "spice-grinders": "Spice grinders",
  "sous-vide-cookers": "Sous vide cookers",
  "bread-makers": "Bread makers",
  "juicers": "Juicers",
  "countertop-dishwashers": "Countertop dishwashers",
  "mini-fridges": "Mini fridges",
  "electric-hot-pots": "Electric hot pots",
  "electric-can-openers": "Electric can openers",
  "waffle-makers": "Waffle makers",
  "milk-frothers": "Milk frothers",
};

export const categorySubjects: Record<Guide["category"], string> = {
  "air-fryers": "air fryer",
  blenders: "blender",
  "rice-cookers": "rice cooker",
  "coffee-makers": "coffee maker",
  "vacuum-sealers": "vacuum sealer",
  "wine-coolers": "wine cooler",
  "pizza-ovens": "pizza oven",
  "electric-kettles": "electric kettle",
  "electric-griddles": "electric griddle",
  "coffee-grinders": "coffee grinder",
  "stand-mixers": "stand mixer",
  "slow-cookers": "slow cooker",
  "pressure-cookers": "pressure cooker",
  "knife-sharpeners": "knife sharpener",
  "water-filter-pitchers": "water filter pitcher",
  "meat-thermometers": "meat thermometer",
  "spice-grinders": "spice grinder",
  "sous-vide-cookers": "sous vide cooker",
  "bread-makers": "bread maker",
  "juicers": "juicer",
  "countertop-dishwashers": "countertop dishwasher",
  "mini-fridges": "mini fridge",
  "electric-hot-pots": "electric hot pot",
  "electric-can-openers": "electric can opener",
  "waffle-makers": "waffle maker",
  "milk-frothers": "electric milk frother",
};

export function guideLabel(guide: Guide) {
  if (guide.contentType === "recipe") return "Recipe";
  if (guide.contentType === "cleaning") return "Cleaning guide";
  if (guide.contentType === "ideas") return "Cooking ideas";
  return categoryNames[guide.category];
}

export function readMinutes(guide: Guide, comparedCount: number) {
  const base = Number.parseInt(guide.readTime, 10) || 12;
  return Math.max(base, Math.round(10 + comparedCount * 0.3));
}
