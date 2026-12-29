import { guides } from "../data/guide-data";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://countercrave.com";

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export function GET() {
  const items = [...guides]
    .sort((a, b) => {
      const da = (a as { updatedIso?: string }).updatedIso ?? "";
      const db = (b as { updatedIso?: string }).updatedIso ?? "";
      return db.localeCompare(da);
    })
    .slice(0, 30)
    .map((guide) => {
      const url = `${origin}/guides/${guide.slug}`;
      const iso = (guide as { updatedIso?: string }).updatedIso;
      const pubDate = iso ? new Date(`${iso}T12:00:00Z`).toUTCString() : new Date("2026-08-22T12:00:00Z").toUTCString();
      return `    <item>
      <title>${esc(guide.title)}</title>
      <link>${esc(url)}</link>
      <guid isPermaLink="true">${esc(url)}</guid>
      <description>${esc(guide.description)}</description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>CounterCrave Kitchen Guides</title>
    <link>${origin}</link>
    <description>Decision-first kitchen appliance buying guides for air fryers, blenders, coffee makers, rice cookers, vacuum sealers, wine coolers and pizza ovens.</description>
    <language>en-us</language>
    <atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
