import { NextResponse } from "next/server";
import { guides } from "../../data/guide-data";
import { pickView, resolvePicks } from "../../data/guide-helpers";

export const dynamic = "force-static";

export function GET() {
  const guideItems = guides.map((guide) => ({
    title: guide.title,
    href: `/guides/${guide.slug}`,
    kind: "Guide",
    keywords: `${guide.title} ${guide.slug.replaceAll("-", " ")} ${guide.category.replaceAll("-", " ")} ${guide.eyebrow}`.toLowerCase(),
  }));
  const seen = new Set<string>();
  const productItems = guides.flatMap((guide) =>
    resolvePicks(guide).map(pickView).flatMap((pick) => {
      const key = `${pick.name}|${guide.slug}`;
      if (seen.has(key)) return [];
      seen.add(key);
      return [{
        title: pick.name,
        href: `/guides/${guide.slug}#top-picks`,
        kind: "Product pick",
        keywords: `${pick.name} ${pick.brandLine} ${guide.title} ${guide.category.replaceAll("-", " ")}`.toLowerCase(),
      }];
    }),
  );
  return NextResponse.json([...guideItems, ...productItems]);
}
