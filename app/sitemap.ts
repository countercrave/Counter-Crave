import type { MetadataRoute } from "next";
import { categories } from "./data/site-data";
import { guides } from "./data/guide-data";
import { guideLeadImage } from "./data/guide-helpers";
import { recipes } from "@/content/recipes";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://countercrave.com";

// Next's sitemap serializer does not XML-escape image URLs, so a raw "&" in an
// Amazon image query string breaks the XML (Yandex/Bing parse error). Strip the
// query string: the image path alone still serves the same photo.
const xmlSafeImage = (src: string) => src.split("?")[0].replace(/&/g, "%26");

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-08-26T00:00:00Z");
  const homeUpdated = new Date("2026-12-29T00:00:00Z");
  const vsUpdated = new Date("2026-12-27T00:00:00Z");
  const sizingUpdated = new Date("2026-12-16T00:00:00Z");
  const pfasUpdated = new Date("2026-12-09T00:00:00Z");
  const guideDate = (iso?: string) => (iso ? new Date(`${iso}T00:00:00Z`) : updated);
  const newestGuide = guides.reduce(
    (latest, guide) => (guideDate(guide.updatedIso) > latest ? guideDate(guide.updatedIso) : latest),
    updated,
  );
  const newestInCategory = (slug: string) =>
    guides
      .filter((guide) => guide.category === slug)
      .reduce(
        (latest, guide) => (guideDate(guide.updatedIso) > latest ? guideDate(guide.updatedIso) : latest),
        updated,
      );
  return [
    { url: origin, lastModified: homeUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${origin}/recipes`, lastModified: updated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${origin}/guides`, lastModified: newestGuide, changeFrequency: "weekly", priority: 0.9 },
    { url: `${origin}/about`, lastModified: updated, changeFrequency: "monthly", priority: 0.5 },
    { url: `${origin}/disclosure`, lastModified: updated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${origin}/methodology`, lastModified: pfasUpdated, changeFrequency: "monthly", priority: 0.5 },
    { url: `${origin}/pfas-in-air-fryers`, lastModified: pfasUpdated, changeFrequency: "monthly", priority: 0.6 },
    { url: `${origin}/air-fryer-size-guide`, lastModified: sizingUpdated, changeFrequency: "monthly", priority: 0.6 },
    { url: `${origin}/air-fryer-vs-oven`, lastModified: vsUpdated, changeFrequency: "monthly", priority: 0.6 },
    ...categories.map((category) => ({
      url: `${origin}/categories/${category.slug}`,
      lastModified: newestInCategory(category.slug),
      changeFrequency: "weekly" as const,
      priority: category.slug === "air-fryers" || category.slug === "blenders" ? 0.85 : 0.65,
    })),
    ...guides.map((guide) => ({
      url: `${origin}/guides/${guide.slug}`,
      lastModified: guide.updatedIso ? new Date(`${guide.updatedIso}T00:00:00Z`) : updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [xmlSafeImage(guideLeadImage(guide).src)],
    })),
    {
      url: `${origin}/guides/easy-30-minute-dinner-ideas`,
      lastModified: updated,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    ...recipes.map((recipe) => ({
      url: `${origin}/guides/${recipe.slug}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
