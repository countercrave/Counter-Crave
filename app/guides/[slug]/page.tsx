import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideCard } from "../../components/GuideCard";
import { PickCard } from "../../components/PickCard";
import { ProductCard } from "../../components/ProductCard";
import { VideoFacade } from "../../components/VideoFacade";
import { GuideSidebar } from "../../components/GuideSidebar";
import { getGuide, guides } from "../../data/guide-data";
import {
  categoryNames,
  categorySubjects,
  comparisonListing,
  guideLeadImage,
  pickView,
  readMinutes,
  resolvePicks,
  sectionImagePool,
  type SectionImage,
} from "../../data/guide-helpers";
import { getListing } from "../../data/catalog";
import { guideIllustrations } from "../../data/guide-illustrations";
import { DinnerPage } from "@/components/DinnerPage";
import { RecipePage } from "@/components/RecipePage";
import { recipeBySlug, recipes } from "@/content/recipes";

type GuidePageProps = { params: Promise<{ slug: string }> };
/** Sidebar labels use the real section heading, shortened only when long. */
function shortNavLabel(title: string): string {
  const clean = title.trim();
  if (clean.length <= 44) return clean;
  const cut = clean.search(/[:;,—–-]/);
  if (cut >= 18 && cut <= 44) return clean.slice(0, cut).trim();
  const words = clean.slice(0, 43);
  return `${words.slice(0, words.lastIndexOf(" "))}…`;
}


/**
 * One image per section, in its own container under the heading it explains
 * (Saahil 2026-12-28). Lazy-loaded, fixed 16:9 plate so layout never shifts
 * and text never overlaps the photo on desktop or mobile.
 */
function SectionFigure({
  image,
  heading,
}: {
  image?: SectionImage | { src: string; alt: string; caption?: string };
  heading: string;
}) {
  if (!image) return null;
  const name = "name" in image ? image.name : undefined;
  const caption =
    "caption" in image && image.caption
      ? image.caption
      : name
        ? `Pictured: ${name} — one of the models compared in this guide.`
        : undefined;
  return (
    <figure className="section-figure">
      <div className="plate section-plate">
        <Image
          src={image.src}
          alt={name ? `${name} product photo for: ${heading}` : image.alt}
          fill
          sizes="(max-width: 800px) 100vw, 760px"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}


/* ------------------------------------------------------------------ */
/* Presentation frames (Saahil 2026-12-29): long plain paragraphs are   */
/* broken into scannable frames — who-it-suits / who-should-skip boxes, */
/* highlighted key stats, tip / warning / pull-quote frames, read-next  */
/* internal-link cards and decorative wave dividers between sections.  */
/* ------------------------------------------------------------------ */

const STAT_UNITS =
  "dB\\(A\\)|dB|kW|W|°F|°C|quarts?|qt|litres?|liters?|cups?|bottles?|minutes?|mins?|seconds?|hours?|inches|inch|cm|mm|kg|lbs?|oz|ml|amps?";
// Ranges first ("1,700-1,750W", "$50-$100") so a range chips as one whole
// stat — never half a number (Saahil screenshot 2026-12-29). The lookbehind
// stops a chip starting mid-number after a comma or hyphen.
const STAT_PATTERN = new RegExp(
  "(\\$[\\d,]+(?:\\.\\d{2})?\\s?[-–]\\s?\\$?[\\d,]+(?:\\.\\d{2})?" +
    "|(?<![\\d,])\\d[\\d,]*(?:\\.\\d+)?\\s?[-–]\\s?\\d[\\d,]*(?:\\.\\d+)?\\s?(?:" + STAT_UNITS + ")\\b" +
    "|\\$[\\d,]+(?:\\.\\d{2})?" +
    "|(?<![\\d,])\\d+(?:\\.\\d+)?\\s?(?:" + STAT_UNITS + ")\\b" +
    "|\\b\\d+(?:\\.\\d+)?-(?:quart|cup|amp|inch)\\b)",
  "g",
);

function highlightStats(text: string) {
  const parts = text.split(STAT_PATTERN);
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark className="stat-chip" key={index}>{part}</mark>
    ) : (
      part
    ),
  );
}

/* Readability (Saahil 2026-12-29, corrected 2026-12-30): paragraphs run
   2-3 lines — neither wall-of-text blocks nor one-line fragments. Long copy
   is split on sentence boundaries (max ~70 words) and consecutive short
   paragraphs are merged into ~35-55 word groups at render time — wording
   and meaning untouched. Decimals, abbreviations and model numbers are
   protected so "5 inches (13 cm)" or "2.1-quart" never split. */
const DOT = "\u0001";
function splitSentences(text: string): string[] {
  const protectedText = text
    .replace(/(\d)\.(\d)/g, `$1${DOT}$2`)
    .replace(/\b(e\.g|i\.e|vs|approx|Dr|Mr|Mrs|Ms|No|U\.S|U\.K|a\.m|p\.m)\./gi, (m) => m.replace(/\./g, DOT))
    .replace(/\b([A-Z])\./g, `$1${DOT}`);
  return protectedText
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“'(])/)
    .map((sentence) => sentence.split(DOT).join(".").trim())
    .filter(Boolean);
}

function chunkParagraph(text: string): string[] {
  const sentences = splitSentences(text.trim());
  if (sentences.length <= 1) return sentences.length ? sentences : [text.trim()];
  const chunks: string[] = [];
  let current: string[] = [];
  let words = 0;
  for (const sentence of sentences) {
    const count = sentence.split(/\s+/).length;
    if (current.length && (current.length >= 3 || words + count > 70)) {
      chunks.push(current.join(" "));
      current = [];
      words = 0;
    }
    current.push(sentence);
    words += count;
  }
  if (current.length) chunks.push(current.join(" "));
  return chunks;
}

/** Chunked paragraphs; a safe semicolon list becomes bullets instead. */
function ChunkedText({ text, leadLabel }: { text: string; leadLabel?: string }) {
  const chunks = chunkParagraph(text);
  return (
    <>
      {chunks.map((chunk, chunkIndex) => {
        const segments = chunk.split(/;\s+/).map((part) => part.trim()).filter(Boolean);
        const isList =
          segments.length >= 3 &&
          segments.every((part) => part.split(/\s+/).length <= 26) &&
          !/[.!?]\s/.test(chunk.slice(0, chunk.indexOf(";")));
        if (isList) {
          return (
            <ul className="key-bullets" key={chunkIndex}>
              {segments.map((segment) => (
                <li key={segment}>{highlightStats(segment.replace(/\.$/, ""))}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={chunkIndex}>
            {chunkIndex === 0 && leadLabel && <strong className="lead-label">{leadLabel}: </strong>}
            {highlightStats(chunk)}
          </p>
        );
      })}
    </>
  );
}

/** One paragraph, rendered rich: suits/skip split, lead label, stat chips. */
function RichParagraph({ text }: { text: string }) {
  const suitsAt = text.search(/who it suits:/i);
  const skipAt = text.search(/who should skip it:/i);
  if (suitsAt >= 0 && skipAt > suitsAt) {
    const before = text.slice(0, suitsAt).trim();
    const suits = text.slice(suitsAt, skipAt).replace(/^who it suits:\s*/i, "").trim();
    const skip = text.slice(skipAt).replace(/^who should skip it:\s*/i, "").trim();
    return (
      <>
        {before && <ChunkedText text={before} />}
        <div className="suits-skip-grid">
          <div className="suits-frame">
            <span className="frame-icon" aria-hidden="true">✓</span>
            <strong>Who it suits</strong>
            <ChunkedText text={suits} />
          </div>
          <div className="skip-frame">
            <span className="frame-icon" aria-hidden="true">!</span>
            <strong>Who should skip it</strong>
            <ChunkedText text={skip} />
          </div>
        </div>
      </>
    );
  }
  const label = text.match(/^([A-Z][^:.]{2,42}):\s+([\s\S]+)$/);
  if (label && !/^(https?|note|warning)$/i.test(label[1])) {
    return <ChunkedText text={label[2]} leadLabel={label[1]} />;
  }
  return <ChunkedText text={text} />;
}

/** True for paragraphs that must keep their own frame/label, never merged. */
function isStandaloneParagraph(text: string): boolean {
  if (/who it suits:|who should skip it:/i.test(text)) return true;
  const label = text.match(/^([A-Z][^:.]{2,42}):\s+([\s\S]+)$/);
  if (label && !/^(https?|note|warning)$/i.test(label[1])) return true;
  const segments = text.split(/;\s+/).map((part) => part.trim()).filter(Boolean);
  return (
    segments.length >= 3 &&
    segments.every((part) => part.split(/\s+/).length <= 26) &&
    !/[.!?]\s/.test(text.slice(0, text.indexOf(";")))
  );
}

/**
 * Merge consecutive short paragraphs so each rendered paragraph runs
 * 2-3 lines (~35-55 words, 2-3 sentences, hard cap ~70 words) instead of
 * one-line fragments. Standalone framed/labelled paragraphs stay separate.
 */
function mergeShortParagraphs(paragraphs: string[]): string[] {
  const groups: string[] = [];
  let current: string[] = [];
  let words = 0;
  let sentences = 0;
  const flush = () => {
    if (current.length) groups.push(current.join(" "));
    current = [];
    words = 0;
    sentences = 0;
  };
  for (const paragraph of paragraphs) {
    const text = paragraph.trim();
    if (!text) continue;
    if (isStandaloneParagraph(text)) {
      flush();
      groups.push(text);
      continue;
    }
    const count = text.split(/\s+/).length;
    const sentenceCount = splitSentences(text).length || 1;
    if (current.length && words + count > 70) flush();
    current.push(text);
    words += count;
    sentences += sentenceCount;
    if (words >= 38 || sentences >= 3) flush();
  }
  flush();
  // A short trailing fragment joins the previous plain group when it fits.
  if (groups.length >= 2) {
    const last = groups[groups.length - 1];
    const prev = groups[groups.length - 2];
    const lastWords = last.split(/\s+/).length;
    const prevWords = prev.split(/\s+/).length;
    if (
      lastWords < 22 &&
      !isStandaloneParagraph(last) &&
      !isStandaloneParagraph(prev) &&
      prevWords + lastWords <= 70
    ) {
      groups.splice(groups.length - 2, 2, `${prev} ${last}`);
    }
  }
  return groups;
}

/** A run of paragraphs, merged/split to 2-3 lines each at render time. */
function ParagraphList({ paragraphs }: { paragraphs?: string[] }) {
  if (!paragraphs?.length) return null;
  return (
    <>
      {mergeShortParagraphs(paragraphs).map((paragraph, index) => (
        <RichParagraph key={`${index}-${paragraph.slice(0, 48)}`} text={paragraph} />
      ))}
    </>
  );
}

/* "Did you know?" pinned fact frames (Saahil 2026-12-29). Every fact is a
   sentence lifted verbatim from this guide's own content — nothing invented.
   Candidates are scored for a stat / mechanism / caution, spread across
   sections, and capped at four per guide. */
function factCandidates(paragraphs: string[]): string[] {
  const scored: { sentence: string; score: number }[] = [];
  for (const paragraph of paragraphs) {
    for (const sentence of splitSentences(paragraph)) {
      const words = sentence.split(/\s+/).length;
      if (words < 11 || words > 40) continue;
      if (/who it suits|who should skip|ASIN|commission|affiliate|confirm the|check the listing/i.test(sentence)) continue;
      let score = 0;
      if (/\d/.test(sentence)) score += 3;
      if (/because|actually|certified|manual|claim|never|always|instead|rather than|the reason/i.test(sentence)) score += 2;
      if (/quiet|noise|heat|power|size|fit|clean|care|safety|price|budget/i.test(sentence)) score += 1;
      if (score >= 3) scored.push({ sentence, score });
    }
  }
  return scored.sort((a, b) => b.score - a.score).map((item) => item.sentence);
}

function DidYouKnowFrame({ fact }: { fact: string }) {
  return (
    <aside className="did-you-know-frame">
      <span className="pin-dot" aria-hidden="true" />
      <strong>Did you know?</strong>
      <p>{highlightStats(fact)}</p>
    </aside>
  );
}

function WaveDivider() {
  return (
    <div className="wave-divider" aria-hidden="true">
      <svg viewBox="0 0 720 28" preserveAspectRatio="none" focusable="false">
        <path d="M0 18 Q 60 4 120 16 T 240 16 T 360 16 T 480 16 T 600 16 T 720 16 L720 28 L0 28 Z" />
        <circle cx="90" cy="8" r="3" />
        <circle cx="360" cy="6" r="3" />
        <circle cx="630" cy="8" r="3" />
      </svg>
    </div>
  );
}

function TipFrame({ title, body }: { title: string; body: string }) {
  return (
    <aside className="idea-frame">
      <span className="frame-icon idea-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path fill="currentColor" d="M9 21h6v-1H9v1zm3-19a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z"/></svg>
      </span>
      <div>
        <strong>{title}</strong>
        <p>{highlightStats(body)}</p>
      </div>
    </aside>
  );
}

function WarningFrame({ body }: { body: string }) {
  return (
    <aside className="warning-frame">
      <span className="frame-icon" aria-hidden="true">!</span>
      <div>
        <strong>Watch out</strong>
        <p>{highlightStats(body)}</p>
      </div>
    </aside>
  );
}

function PullQuote({ text }: { text: string }) {
  return (
    <blockquote className="pull-quote">
      <span aria-hidden="true">“</span>
      <p>{text}</p>
    </blockquote>
  );
}

function ReadNextCard({ href, eyebrow, title, body }: { href: string; eyebrow: string; title: string; body: string }) {
  return (
    <Link href={href} className="read-next-card">
      <span className="read-next-eyebrow">{eyebrow}</span>
      <strong>{title}</strong>
      <p>{body}</p>
      <span className="read-next-arrow" aria-hidden="true">Read next →</span>
    </Link>
  );
}

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://countercrave.com";
const dinnerSlug = "easy-30-minute-dinner-ideas";

export function generateStaticParams() {
  return [
    ...guides.map((guide) => ({ slug: guide.slug })),
    { slug: dinnerSlug },
    ...recipes.map((recipe) => ({ slug: recipe.slug })),
  ];
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === dinnerSlug) {
    return {
      title: "18 Easy 30-Minute Dinner Ideas (Complete Recipes)",
      description: "Eighteen complete 30-minute dinner recipes with quantities, visual cues, swaps, filters, one-pan choices and official food-safety links.",
      alternates: { canonical: `/guides/${dinnerSlug}` },
      keywords: ["easy dinner ideas", "30 minute dinners", "quick dinner recipes", "easy weeknight dinners"],
      openGraph: {
        title: "18 Easy 30-Minute Dinner Ideas",
        description: "Complete recipes—not a gallery of links—with a filterable weeknight dinner system.",
        url: `/guides/${dinnerSlug}`,
        images: [{ url: "/images/recipes/30-minute-dinners-hero.webp", width: 1600, height: 900 }],
      },
    };
  }

  const recipe = recipeBySlug.get(slug);
  if (recipe) {
    return {
      title: recipe.metaTitle,
      description: recipe.description,
      alternates: { canonical: `/guides/${recipe.slug}` },
      keywords: [recipe.targetKeyword, ...recipe.secondaryKeywords],
      openGraph: {
        type: "article",
        title: recipe.title,
        description: recipe.description,
        url: `/guides/${recipe.slug}`,
        publishedTime: recipe.published,
        modifiedTime: recipe.published,
        images: [{ url: recipe.hero, width: 1600, height: 900, alt: recipe.heroAlt }],
      },
    };
  }

  const guide = getGuide(slug);
  if (!guide) return {};
  const lead = guideLeadImage(guide);
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      siteName: "CounterCrave",
      locale: "en_US",
      url: `/guides/${guide.slug}`,
      title: guide.title,
      description: guide.description,
      images: [{ url: lead.src, alt: lead.alt }],
      publishedTime: `${guide.publishedIso ?? guide.updatedIso ?? "2026-08-22"}T00:00:00Z`,
      modifiedTime: guide.updatedIso ? `${guide.updatedIso}T00:00:00Z` : "2026-08-22T00:00:00Z",
      authors: ["Saahil"],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: [lead.src],
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;

  if (slug === dinnerSlug) {
    return <DinnerPage />;
  }

  const recipe = recipeBySlug.get(slug);
  if (recipe) {
    return <RecipePage recipe={recipe} />;
  }

  const guide = getGuide(slug);
  if (!guide) notFound();

  const picks = resolvePicks(guide).map(pickView);
  const listing = getListing(guide.slug);
  const moreModels = comparisonListing(guide);
  const isEditorial = Boolean(guide.contentType && guide.contentType !== "buying");
  const subject = categorySubjects[guide.category];
  const categoryName = categoryNames[guide.category];
  const comparedCount = listing.length;
  const minutes = readMinutes(guide, comparedCount);
  const lead = guideLeadImage(guide);
  const didYouKnowBySection = new Map<number, string>();
  {
    const explicit = (guide as { didYouKnow?: string[] }).didYouKnow ?? [];
    const used = new Set<string>();
    const sections = guide.contentSections ?? [];
    const slots = sections.length
      ? [...new Set([0, Math.floor(sections.length / 3), Math.floor((2 * sections.length) / 3), sections.length - 1])]
      : [];
    for (const slot of slots) {
      const fromSection = factCandidates(sections[slot]?.paragraphs ?? []).find((fact) => !used.has(fact));
      const fact = explicit.find((item) => !used.has(item)) ?? fromSection;
      if (fact) { didYouKnowBySection.set(slot, fact); used.add(fact); }
    }
    if (didYouKnowBySection.size < 2) {
      const fallback = factCandidates([
        ...guide.intro,
        ...guide.criteria.map((criterion) => criterion.body),
        ...guide.decisionRules,
        ...guide.mistakes,
      ]).filter((fact) => !used.has(fact));
      for (const slot of slots) {
        if (didYouKnowBySection.size >= 2 || !fallback.length) break;
        if (!didYouKnowBySection.has(slot)) didYouKnowBySection.set(slot, fallback.shift() as string);
      }
    }
  }
  // Hand-picked internal links (2026-12-30): the cold brew guide is new and
  // not yet discovered, so the two closest coffee guides link to it from
  // their related cards instead of relying on category order alone.
  const relatedOverrides: Record<string, string[]> = {
    "best-budget-coffee-makers-under-100": ["best-cold-brew-coffee-makers"],
    "best-1-cup-coffee-brewers": ["best-cold-brew-coffee-makers"],
  };
  const overrideSlugs = relatedOverrides[guide.slug] ?? [];
  const related = [
    ...overrideSlugs.flatMap((slug) => {
      const match = guides.find((candidate) => candidate.slug === slug);
      return match ? [match] : [];
    }),
    ...guides.filter(
      (candidate) =>
        candidate.category === guide.category &&
        candidate.slug !== guide.slug &&
        !overrideSlugs.includes(candidate.slug),
    ),
  ].slice(0, 3);
  // Section figures draw distinct photos from the guide's own pool, in page
  // order, so no section repeats another section's image while the pool lasts.
  const imagePool = sectionImagePool(guide);
  let imageCursor = 0;
  const nextSectionImage = (): SectionImage | undefined =>
    imagePool.length ? imagePool[imageCursor++ % imagePool.length] : undefined;

  const authorSchema = {
    "@type": "Person",
    name: "Saahil",
    jobTitle: "Founder of CounterCrave",
    url: `${origin}/about`,
    image: "https://countercrave.com/author-saahil.jpg", sameAs: ["https://www.linkedin.com/in/sahildigitalmarketing"],
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: [lead.src],
    dateModified: guide.updatedIso ?? "2026-08-22",
    // Actual publish date when recorded; otherwise the guide update date
    // (never a fixed default that predates newer guides).
    datePublished: guide.publishedIso ?? guide.updatedIso ?? "2026-08-22",
    author: authorSchema,
    publisher: {
      "@type": "Organization",
      name: "CounterCrave",
      url: origin,
      logo: { "@type": "ImageObject", url: `${origin}/countercrave-og.png` },
    },
    inLanguage: "en-US",
    url: `${origin}/guides/${guide.slug}`,
    mainEntityOfPage: `${origin}/guides/${guide.slug}`,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  // Editorial list markup only: ListItem urls point at the pick anchors on this
  // page, never at affiliate links. No Product/Offer/rating markup — this is a
  // comparison list, not a merchant listing, and we do not invent prices or
  // star ratings to chase product-snippet eligibility.
  const schemaProducts = [
    ...picks.map((pick, index) => ({
      name: pick.name,
      image: pick.image,
      description: pick.reason,
      url: `${origin}/guides/${guide.slug}#pick-${index + 1}`,
    })),
    ...moreModels.map((product) => ({
      name: product.title,
      image: product.image,
      description: product.fit,
      url: `${origin}/guides/${guide.slug}#model-${product.asin.toLowerCase()}`,
    })),
  ];
  const productListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${guide.title} product comparison`,
    numberOfItems: schemaProducts.length,
    itemListElement: schemaProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: product.url,
      item: { "@type": "Thing", name: product.name, image: product.image, description: product.description, url: product.url },
    })),
  };
  const recipeIngredients = guide.contentSections?.find((section) => section.id === "ingredients")?.bullets ?? [];
  const recipeSteps = guide.contentSections?.find((section) => section.id === "recipe-steps")?.steps ?? [];
  const cleaningSteps = guide.contentSections?.find((section) => section.id === "after-every-use")?.steps ?? [];
  const specialGuideSchema = guide.contentType === "recipe"
    ? {
        "@context": "https://schema.org",
        "@type": "Recipe",
        name: guide.title,
        image: [lead.src],
        description: guide.description,
        author: authorSchema,
        dateModified: guide.updatedIso ?? "2026-08-22",
        recipeYield: "2 side servings",
        prepTime: "PT20M",
        cookTime: "PT16M",
        recipeIngredient: recipeIngredients,
        recipeInstructions: recipeSteps.map((step) => ({ "@type": "HowToStep", name: step.title, text: step.body })),
      }
    : guide.contentType === "cleaning"
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: guide.title,
          image: [lead.src],
          description: guide.description,
          totalTime: "PT15M",
          step: cleaningSteps.map((step) => ({ "@type": "HowToStep", name: step.title, text: step.body })),
        }
      : null;
  const videoSchema = guide.videoId
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: guide.videoTitle ?? guide.title,
        description: guide.description,
        thumbnailUrl: [`https://i.ytimg.com/vi/${guide.videoId}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${guide.videoId}/hqdefault.jpg`],
        // Google requires uploadDate on VideoObject; without it Search Console
        // flags the video item invalid. Use the video's actual publish date,
        // falling back to the guide's own update date.
        // Full ISO 8601 datetime required: a date-only fallback
        // ("2026-12-28") makes Google flag the VideoObject invalid.
        uploadDate: (() => {
          const raw = guide.videoUploadDate ?? guide.updatedIso ?? "2026-12-28";
          return raw.includes("T") ? raw : `${raw}T12:00:00-05:00`;
        })(),
        inLanguage: "en-US",
        embedUrl: `https://www.youtube-nocookie.com/embed/${guide.videoId}`,
        contentUrl: `https://www.youtube.com/watch?v=${guide.videoId}`,
        publisher: { "@type": "Organization", name: "CounterCrave" },
      }
    : null;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin },
      { "@type": "ListItem", position: 2, name: categoryName, item: `${origin}/categories/${guide.category}` },
      { "@type": "ListItem", position: 3, name: guide.title, item: `${origin}/guides/${guide.slug}` },
    ],
  };
  const schemas = [articleSchema, breadcrumbSchema, faqSchema, productListSchema, specialGuideSchema, videoSchema].filter(Boolean);

  const sidebarItems = [
    { id: "quick-answer", label: "Quick answer" },
    ...(picks.length > 0 ? [{ id: "table-of-contents", label: "Contents" }] : []),
    { id: "top-picks", label: "Top picks" },
    ...(guide.videoId ? [{ id: "watch", label: "Watch" }] : []),
    ...(guide.contentSections ?? []).map((section) => ({
      id: section.id,
      label: shortNavLabel(section.title),
    })),
    { id: "how-to-choose", label: isEditorial ? "Core principles" : "How to choose" },
    { id: "decision-rules", label: "Decision rules" },
    { id: "mistakes", label: "Mistakes" },
    { id: "faq", label: "FAQ" },
    ...(moreModels.length > 0
      ? [{ id: "all-models", label: `All ${comparedCount} models` }]
      : []),
  ];

  return (
    <main id="main-content">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}

      <header className="article-hero">
        <div className="shell article-hero-grid">
          <div className="article-hero-copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span>
              <Link href={`/categories/${guide.category}`}>{categoryName}</Link><span>/</span>
              <span>{isEditorial ? "Kitchen how-to" : "Buying guide"}</span>
            </nav>
            <span className="eyebrow eyebrow-accent">{guide.eyebrow}{guide.isNew ? " · New" : ""}</span>
            <h1>{guide.title}</h1>
            <p className="article-dek">{guide.description}</p>
            <ul className="article-meta" aria-label="Article details">
              <li>Updated {guide.updated}</li>
              <li>{minutes} min read</li>
              {comparedCount > 0 && <li>{comparedCount} models compared</li>}
              <li>{picks.length} top picks</li>
            </ul>
            <div className="author-line">
              <img className="author-avatar author-avatar-photo" src="/author-saahil.jpg" alt="Saahil, founder of CounterCrave" width={44} height={44} loading="lazy" decoding="async" />
              <span><strong><Link href="/about">Saahil</Link></strong><br />Founder of CounterCrave · Product-fit research, not sponsored rankings · <a className="author-verified" href="https://www.linkedin.com/in/sahildigitalmarketing" target="_blank" rel="noopener" aria-label="Saahil on LinkedIn — author profile verified via LinkedIn"><svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 1.8 14.5 4l3.3-.3.9 3.2 3 1.4-1.2 3.1 1.2 3.1-3 1.4-.9 3.2-3.3-.3L12 21.2 9.5 19l-3.3.3-.9-3.2-3-1.4L3.5 11.6 2.3 8.5l3-1.4.9-3.2 3.3.3z"/><path fill="#fff" d="m10.6 15.6-2.7-2.7 1.3-1.3 1.4 1.4 4.2-4.2 1.3 1.3z"/></svg>Profile verified via LinkedIn</a></span>
            </div>
          </div>
          {picks[0] && (
            <figure className="article-hero-media">
              <div className="plate plate-xl">
                <Image src={picks[0].image} alt={picks[0].imageAlt} fill sizes="(max-width: 800px) 100vw, 50vw" priority referrerPolicy="no-referrer" />
              </div>
              <figcaption>
                <span className="award-sticker">{picks[0].award}</span>
                <strong>{picks[0].name}</strong>
              </figcaption>
            </figure>
          )}
        </div>
      </header>

      <div className="guide-layout">
        <GuideSidebar items={sidebarItems} />
        <div className="article-shell">
        <article className="article-content">
          <section className="verdict-box" id="quick-answer">
            <span className="eyebrow">Quick answer</span>
            <h2>{guide.verdict}</h2>
            <p>{highlightStats(guide.verdictReason)}</p>
          </section>

          {picks.length > 0 && (
            <nav className="guide-toc-box" id="table-of-contents" aria-label="Table of contents — ranked picks">
              <span className="eyebrow">In this guide</span>
              <h2>Table of contents</h2>
              <p>The ranked picks at a glance — tap a name to jump straight to its card below.</p>
              <div className="verdict-links guide-toc-links">
                {picks.map((pick, index) => (
                  <a href={`#pick-${index + 1}`} key={pick.key}>
                    <span>{index + 1}</span> {pick.name}
                  </a>
                ))}
              </div>
            </nav>
          )}

        </article>

        <section className="article-wide guide-top-picks" id="top-picks">
          <div className="section-heading section-heading-tight">
            <div>
              <span className="eyebrow">Top picks</span>
              <h2>{guide.picksHeading ?? `Which ${subject} fits which kitchen?`}</h2>
            </div>
            <p>
              {guide.picksIntro ?? "Each card names the kitchen it suits and the one it does not. Prices are left off on purpose; they change weekly, fit does not."}
            </p>
          </div>
          <p className="affiliate-note">As an Amazon Associate, CounterCrave earns from qualifying purchases. Prices change — check Amazon. <Link href="/disclosure">Read our disclosure</Link></p>
          <div className="pick-grid">
            {picks.map((pick, index) => <PickCard index={index} pick={pick} key={pick.key} />)}
          </div>
        </section>

        {guide.videoId && (
          <section className="article-wide guide-video" id="watch">
            <div className="section-heading section-heading-tight">
              <div>
                <span className="eyebrow">Watch</span>
                <h2>{guide.videoTitle ?? "Watch the video version"}</h2>
              </div>
              <p>
                The same shortlist in video form on the CounterCrave YouTube channel. It loads only when you press play, so this page stays fast.
              </p>
            </div>
            <VideoFacade videoId={guide.videoId} title={guide.videoTitle ?? guide.title} />
          </section>
        )}

        <article className="article-content guide-detail">
          <div className="guide-detail-divider">
            <span className="eyebrow">The detail behind the picks</span>
            <h2>Why these picks, and how to use them well</h2>
            <p>Short on time? The top picks above are enough. Want the reasoning — method, sizing, controls and ownership — it is all here, in scannable sections.</p>
            <SectionFigure image={nextSectionImage()} heading="Why these picks, and how to use them well" />
          </div>

          {guideIllustrations[guide.slug] && (
            <figure className="section-figure illustration-figure">
              <div className="plate section-plate">
                <Image
                  src={guideIllustrations[guide.slug].src}
                  alt={guideIllustrations[guide.slug].alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 760px"
                  loading="lazy"
                />
              </div>
              <figcaption>{guideIllustrations[guide.slug].caption}</figcaption>
            </figure>
          )}

          <div className="article-prose article-intro-prose">
            <ParagraphList paragraphs={guide.intro} />
          </div>

          <ReadNextCard
            href="/methodology"
            eyebrow="How we choose"
            title="How CounterCrave ranks these picks"
            body="The method behind every guide: fit first, listing specs checked, no sponsored rankings and no invented test claims."
          />

          {guide.contentSections?.map((section, sectionIndex) => (
            <section className="editorial-section" id={section.id} key={section.id}>
              <span className="eyebrow">{section.eyebrow}</span>
              <h2>{section.title}</h2>
              <SectionFigure image={section.image ?? nextSectionImage()} heading={section.title} />
              <div className="article-prose section-prose">
                <ParagraphList paragraphs={section.paragraphs} />
              </div>
              {section.steps && (
                <ol className="step-grid">
                  {section.steps.map((step, index) => (
                    <li key={step.title}>
                      <span>{index + 1}</span>
                      <div><h3>{step.title}</h3><p>{step.body}</p></div>
                    </li>
                  ))}
                </ol>
              )}
              {section.bullets && (
                <ul className="bullet-grid">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
              {section.table && (
                <div className="table-scroll">
                  <table className="decision-table" aria-label={section.table.caption}>
                    <caption>{section.table.caption}</caption>
                    <thead>
                      <tr>
                        {section.table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          <th scope="row">{row[0]}</th>
                          {row.slice(1).map((cell, cellIndex) => <td key={`${row[0]}-${cellIndex}`}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.links && (
                <div className="keep-comparing-frame">
                  <strong>Keep comparing</strong>
                  <div className="keep-comparing-links">
                    {section.links.map((link) => (
                      <Link href={link.href} key={link.href}>{link.label} →</Link>
                    ))}
                  </div>
                </div>
              )}
              {didYouKnowBySection.has(sectionIndex) && (
                <DidYouKnowFrame fact={didYouKnowBySection.get(sectionIndex) as string} />
              )}
              {sectionIndex === 0 && guide.decisionRules[0] && (
                <TipFrame title="Kitchen idea" body={guide.decisionRules[0]} />
              )}
              {sectionIndex === 1 && related[0] && (
                <ReadNextCard
                  href={`/guides/${related[0].slug}`}
                  eyebrow="Read next"
                  title={related[0].title}
                  body={related[0].description}
                />
              )}
              {sectionIndex === 2 && guide.mistakes[0] && (
                <WarningFrame body={guide.mistakes[0]} />
              )}
              {sectionIndex === 3 && guide.criteria[0] && (
                <PullQuote text={`${guide.criteria[0].title} — ${guide.criteria[0].body}`} />
              )}
              <WaveDivider />
            </section>
          ))}

          {(guide.contentType === "ideas" || guide.slug.includes("chicken")) && (
            <div className="safety-note">
              <strong>Food-safety check</strong>
              USDA guidance sets 165°F as the safe minimum for all poultry and for reheated
              leftovers. Measure with a food thermometer; do not rely on color or time alone.
              <a href="https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart" target="_blank" rel="noopener">USDA safe-temperature chart</a>
            </div>
          )}

          {guide.slug === "best-vacuum-sealer" && (
            <div className="safety-note">
              <strong>Food-storage safety</strong>
              Vacuum sealing does not make perishable food shelf-stable. Keep food at safe
              refrigerator or freezer temperatures and follow normal storage timelines.
              <a href="https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely" target="_blank" rel="noopener">FDA storage guidance</a>
            </div>
          )}
          <section id="how-to-choose">
            <span className="eyebrow">{isEditorial ? "Core principles" : "How to choose"}</span>
            <h2>{isEditorial ? "The technique behind a repeatable result" : `What actually decides the right ${subject}`}</h2>
            <SectionFigure image={nextSectionImage()} heading={isEditorial ? "Core principles" : `How to choose the right ${subject}`} />
            <div className="criteria-grid">
              {guide.criteria.map((criterion) => (
                <article className="criterion-card" key={criterion.title}>
                  <h3>{criterion.title}</h3>
                  <ChunkedText text={criterion.body} />
                </article>
              ))}
            </div>
            {!isEditorial && (
              <p className="article-aside">
                Want the longer version? The <Link href={`/categories/${guide.category}#foundation`}>{categoryName.toLowerCase()} hub</Link> covers
                the fundamentals that apply to every model.
              </p>
            )}
          </section>

          <section id="decision-rules">
            <span className="eyebrow">{isEditorial ? "Working rules" : "Decision rules"}</span>
            <h2>{isEditorial ? "Shortcuts to use while you cook or clean" : "Shortcuts to use once you have measured the space"}</h2>
            <SectionFigure image={nextSectionImage()} heading="Decision rules" />
            <ul className="decision-list">
              {guide.decisionRules.map((rule) => <li key={rule}>{highlightStats(rule)}</li>)}
            </ul>
          </section>

          <section id="mistakes">
            <span className="eyebrow">{isEditorial ? "Common process mistakes" : "Common buying mistakes"}</span>
            <h2>{isEditorial ? "Small errors that change the result" : `What makes a good ${subject} the wrong purchase`}</h2>
            <SectionFigure image={nextSectionImage()} heading="Common mistakes to avoid" />
            <ul className="mistake-list">
              {guide.mistakes.map((mistake) => <li key={mistake}>{highlightStats(mistake)}</li>)}
            </ul>
          </section>

          {related[1] && (
            <ReadNextCard
              href={`/guides/${related[1].slug}`}
              eyebrow="Still deciding?"
              title={related[1].title}
              body={related[1].description}
            />
          )}

          <section id="faq">
            <span className="eyebrow">Questions</span>
            <h2>{isEditorial ? "Short answers before you start" : "Short answers before you buy"}</h2>
            <SectionFigure image={nextSectionImage()} heading="Frequently asked questions" />
            <div className="faq-list">
              {guide.faqs.map((faq, index) => (
                <details key={faq.question} open={index === 0}>
                  <summary>{faq.question}</summary>
                  <RichParagraph text={faq.answer} />
                </details>
              ))}
            </div>
          </section>

        </article>

        {moreModels.length > 0 && (
          <section className="article-wide" id="all-models">
            <div className="section-heading section-heading-tight">
              <div>
                <span className="eyebrow">The rest of the field</span>
                <h2>{moreModels.length} more {subject}s we compared</h2>
              </div>
              <p>
                Listed in the order they appeared in our comparison, with the specs each listing states. Use the
                format line to skip the ones that do not fit, then open only the two or three that do.
              </p>
            </div>
            <div className="product-grid">
              {moreModels.map((product, index) => (
                <ProductCard product={product} index={index} key={product.asin} />
              ))}
            </div>
            <p className="listing-footnote">
              Specs, pros and watch-outs are drawn from each product&apos;s listing and its format; we have not
              lab-tested every model. Confirm price, stock, bundle contents and warranty on Amazon before ordering.
            </p>
          </section>
        )}

        <article className="article-content guide-closing">
          <aside className="method-note" id="method">
            <strong>How this guide was built.</strong>{" "}
            {isEditorial
              ? "We separate the repeatable principle from the model-specific setting, use starting ranges and visual cues instead of one universal timer, and defer to the manufacturer manual and USDA guidance for care and safety."
              : `We start from the kitchen job behind the search, remove accessories, consumables and colour duplicates from the Amazon field, then order the ${subject}s by how well each format fits that job with the fewest ownership penalties. Specs come from each listing; we do not convert star ratings or copied reviews into test claims.`}{" "}
            Some links earn CounterCrave a commission at no cost to you; that never changes the order. <Link href="/methodology">Read the full method</Link> or the <Link href="/disclosure">affiliate disclosure</Link>.
          </aside>

          <div className="article-callout">
            <span className="eyebrow eyebrow-light">{isEditorial ? "Ready to use the guide?" : "Ready to narrow it down?"}</span>
            <h2>{isEditorial ? "Follow the principle first. Adjust the exact setting second." : "Choose the format first. Check the current offer second."}</h2>
            <div className="button-row">
              <a href="#top-picks" className="button button-light">
                {isEditorial ? "Back to the guide" : "Back to the top picks"}
              </a>
              <Link href="/#finder" className="button">Use the match finder</Link>
            </div>
          </div>

          <section id="related">
            <span className="eyebrow">Related guides</span>
            <h2>Keep the next comparison specific.</h2>
            <div className="guide-grid guide-grid-three">
              {related.map((item) => <GuideCard guide={item} compact key={item.slug} />)}
            </div>
          </section>
        </article>
        </div>
      </div>
    </main>
  );
}
