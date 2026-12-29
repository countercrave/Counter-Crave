import type { Metadata } from "next";
import Link from "next/link";
import { GuideCard } from "./components/GuideCard";
import { KitchenFinder, type FinderProduct } from "./components/KitchenFinder";
import { BuyButton, ProductPlate, SpecStrip } from "./components/ProductPlate";
import { getCatalogProduct, totalCatalogProducts } from "./data/catalog";
import { guides } from "./data/guide-data";
import { categories, getProduct } from "./data/site-data";

export const metadata: Metadata = {
  title: { absolute: "Best Kitchen Appliances 2027 | CounterCrave" },
  description:
    "Air fryers, blenders, coffee makers and more — compared by portions, space and cleanup, not feature lists.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Best Kitchen Appliances 2027 | CounterCrave",
    description:
      "Air fryers, blenders, coffee makers and more — compared by portions, space and cleanup, not feature lists.",
    url: "/",
    images: [{ url: "/countercrave-og.png", width: 1200, height: 630, alt: "CounterCrave kitchen buying guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Kitchen Appliances 2027 | CounterCrave",
    description:
      "Air fryers, blenders, coffee makers and more — compared by portions, space and cleanup, not feature lists.",
    images: ["/countercrave-og.png"],
  },
};

const featuredSlugs = [
  "best-air-fryers-2026",
  "best-pizza-oven-for-home",
  "best-wine-cooler-for-the-kitchen",
  "best-blender-for-smoothies",
  "best-single-serve-coffee-maker",
  "best-built-in-wine-and-beverage-fridge",
];

const byNeedSlugs = [
  "best-small-air-fryer",
  "best-budget-air-fryer",
  "best-non-toxic-air-fryer",
];

const faqs: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: "How do you choose the three picks in each guide?",
    answer:
      "We start with the job the appliance has to do every week — portions, counter space, and cleanup — then compare the full Amazon field and keep the three models that fit different kitchens. Every pick names the kitchen it is wrong for, so you can see why the pick is the pick.",
    link: { href: "/methodology", label: "See the full method" },
  },
  {
    question: "Do you earn a commission if I buy through a link?",
    answer:
      "Yes. CounterCrave is reader-supported: when you buy through an Amazon link on this site, we may earn a commission at no extra cost to you. It does not change what we recommend — a model earns its place by solving a real kitchen constraint, not by paying more.",
    link: { href: "/disclosure", label: "Read the full disclosure" },
  },
  {
    question: "Have you tested every product yourself?",
    answer:
      "No — and we say so on the guides. We compare the full field on the factors that matter for daily cooking, using specifications, listing data, and real buyer feedback. We do not claim hands-on testing we have not done.",
  },
  {
    question: "Why don't you show prices on the site?",
    answer:
      "Prices on Amazon change often, so a price printed here would go stale. The Amazon listing always shows the current price — use the Buy button on any product to check it before you decide.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://countercrave.com/#organization",
      name: "CounterCrave",
      url: "https://countercrave.com",
      logo: "https://countercrave.com/logo.png",
    },
    {
      "@type": "WebSite",
      "@id": "https://countercrave.com/#website",
      url: "https://countercrave.com",
      name: "CounterCrave",
      inLanguage: "en",
      publisher: { "@id": "https://countercrave.com/#organization" },
    },
  ],
};

const finderAsins: Record<string, string> = {
  "cosori-turboblaze": "B0C33CHG99",
  "ninja-af141": "B0CSZ7WBYW",
  "ninja-dz401": "B096X9LGJ1",
  "nutribullet-ultra": "B0CBWD3PN7",
  "ninja-bn701": "B0855B5Z6F",
  "braun-multiquick-7": "B085FRKBMF",
  "ninja-bn801": "B08559K7CN",
  "keurig-k-express": "B09715G57M",
  espresso: "B0DQWC47JN",
  "toshiba-rice": "B091TW6ND5",
  "nesco-vs12": "B01KCK9W1K",
  "presto-pizzazz": "B00005IBXJ",
  "ninja-artisan": "B0DWTFBFWT",
  "cuisinart-wine": "B08F2JR83Y",
  "ivation-12": "B0864S2FPR",
};

const finderProducts: Record<string, FinderProduct> = Object.fromEntries(
  Object.entries(finderAsins).flatMap(([key, asin]) => {
    const product = getCatalogProduct(asin);
    return product ? [[key, { name: product.name, image: product.image, buyUrl: product.amazonUrl }]] : [];
  }),
);

const featuredGuides = featuredSlugs
  .map((slug) => guides.find((guide) => guide.slug === slug))
  .filter((guide): guide is (typeof guides)[number] => Boolean(guide));

const byNeedGuides = byNeedSlugs
  .map((slug) => guides.find((guide) => guide.slug === slug))
  .filter((guide): guide is (typeof guides)[number] => Boolean(guide));

const latestGuides = guides
  .map((guide, index) => ({ guide, index }))
  .sort(
    (a, b) =>
      new Date(b.guide.updated).getTime() - new Date(a.guide.updated).getTime() ||
      b.index - a.index,
  )
  .slice(0, 4)
  .map(({ guide }) => guide);

const totalFaqs = guides.reduce((sum, guide) => sum + (guide.faqs?.length ?? 0), 0);

export default function Home() {
  const heroPick = getProduct("cosori-turboblaze");
  const heroCatalog = heroPick ? getCatalogProduct(heroPick.asin) : undefined;

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema).replace(/</g, "\\u003c") }}
      />

      <section className="home-hero">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-accent">Kitchen buying guides · {guides.length} guides, {totalCatalogProducts} Amazon listings compared</span>
            <h1>Best kitchen appliances 2027, matched to your cooking</h1>
            <p className="hero-lede">
              Buy the appliance that fits your cooking, not the longest feature list. Every guide opens with a straight answer, shows the three models that fit different kitchens,
              then compares the whole field so you can see why the pick is the pick.
            </p>
            <div className="button-row">
              <Link href="#finder" className="button">Find my match</Link>
              <Link href="/guides" className="button button-secondary">Browse all guides</Link>
            </div>
            <ul className="hero-proof" aria-label="What you get">
              <li>Three picks per guide, each with a reason to skip it</li>
              <li>Real Amazon product photos and direct listings</li>
              <li>No invented reviews or star ratings</li>
            </ul>
          </div>
          {heroPick && (
            <aside className="hero-pick" aria-label="Most recommended model">
              <span className="award-sticker">Our most recommended model</span>
              <ProductPlate src={heroPick.image} alt={heroPick.imageAlt} size="xl" priority />
              <div className="hero-pick-copy">
                <span className="brand-line">{heroPick.format}</span>
                <h2>{heroPick.name}</h2>
                <SpecStrip items={heroCatalog?.specs.length ? heroCatalog.specs : [heroPick.capacity, heroPick.power]} />
                <p>{heroPick.bestFor}</p>
                <div className="button-row">
                  <BuyButton href={heroPick.buyUrl} />
                  <Link href="/guides/best-air-fryers-2026" className="text-link">Read the full verdict <span aria-hidden="true">→</span></Link>
                </div>
              </div>
            </aside>
          )}
        </div>
      </section>

      {heroPick && heroCatalog && (
        <section className="section section-flush" aria-label="Trending now">
          <div className="shell">
            <div className="trending-strip">
              <ProductPlate src={heroPick.image} alt={heroPick.imageAlt} size="sm" />
              <div className="trending-copy">
                <span className="eyebrow">Trending now</span>
                <h2>Most bought today: COSORI TurboBlaze</h2>
                <p>Amazon&rsquo;s #1 Best Seller in Air Fryers — 10,000+ bought in the past month.</p>
                <span className="brand-line">Best-seller rank checked 29 December 2026</span>
                <p className="affiliate-note">
                  As an Amazon Associate, CounterCrave earns from qualifying purchases. Prices change — check Amazon.{" "}
                  <Link href="/disclosure">Read our disclosure</Link>
                </p>
              </div>
              <div className="button-row trending-actions">
                <BuyButton href={heroCatalog.amazonUrl} small />
                <Link href="/guides/best-air-fryers-2026" className="text-link">Read the full verdict <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section" id="by-need">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Shop by your kitchen</span>
              <h2>Start with your kitchen, not the appliance.</h2>
            </div>
            <p>Small counter, tight budget, or a non-toxic kitchen — pick the constraint first and the guide does the rest.</p>
          </div>
          <div className="guide-grid guide-grid-three">
            {byNeedGuides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="categories">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Browse by appliance</span>
              <h2>Start with the appliance, then narrow by what you cook.</h2>
            </div>
            <p>Each hub explains the three checks that matter for that appliance before you open a single listing.</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => {
              const count = guides.filter((guide) => guide.category === category.slug).length;
              return (
                <article className="category-card" key={category.slug}>
                  <Link href={`/categories/${category.slug}`} className="category-card-media" aria-label={category.name}>
                    <img src={category.image} alt={category.imageAlt} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  </Link>
                  <div className="category-card-body">
                    <span className="eyebrow">{category.eyebrow}</span>
                    <h3><Link href={`/categories/${category.slug}`}>{category.name}</Link></h3>
                    <p>{category.description}</p>
                    <div className="guide-card-meta">
                      <span>{count} {count === 1 ? "guide" : "guides"}</span>
                      <Link href={`/categories/${category.slug}`} className="text-link">Open the hub <span aria-hidden="true">→</span></Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="finder">
        <div className="shell">
          <div className="section-heading section-heading-tight">
            <div>
              <span className="eyebrow">Match finder</span>
              <h2>Tell us three things. Get a starting point.</h2>
            </div>
            <p>This is a fit recommendation, not a score. Change any answer and the result updates.</p>
          </div>
          <KitchenFinder products={finderProducts} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Most useful starting guides</span>
              <h2>Quick answer first. Tradeoffs right after.</h2>
            </div>
            <Link href="/guides" className="button button-secondary button-small">See every guide</Link>
          </div>
          <div className="guide-grid guide-grid-three">
            {featuredGuides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="shell method-layout">
          <div className="method-intro">
            <span className="eyebrow eyebrow-light">How we narrow the choice</span>
            <h2>A product earns its place by solving a real kitchen constraint.</h2>
            <p>
              Marketplace rank and preset count do not decide our order. We connect a model&apos;s
              format to portions, ingredients, space and the friction of owning it.
            </p>
            <Link href="/methodology" className="button button-light">See the full method</Link>
          </div>
          <ol className="method-steps">
            <li><span>1</span><div><h3>Name the repeated job</h3><p>We start with what you cook every week, not a rare edge case.</p></div></li>
            <li><span>2</span><div><h3>Check the real fit</h3><p>Basket floor, jar shape, venting, counter clearance and storage all count.</p></div></li>
            <li><span>3</span><div><h3>Clear out the noise</h3><p>Accessories, seasonings and colour duplicates are removed before we compare models.</p></div></li>
            <li><span>4</span><div><h3>Show the reason to skip</h3><p>Every recommendation names the kitchen it is wrong for.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="section section-tint" id="faq">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Good to know</span>
              <h2>Questions, answered straight.</h2>
            </div>
            <p>How the picks are made, how the site earns, and what we do — and do not — claim.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>
                  {faq.answer}{" "}
                  {faq.link && (
                    <Link href={faq.link.href} className="text-link">
                      {faq.link.label} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell closing-cta">
          <div>
            <span className="eyebrow">Still comparing?</span>
            <h2>Open the guide closest to your real question.</h2>
            <p>Every guide starts with a direct recommendation, then shows exactly who should choose a different model.</p>
            <p className="brand-line" style={{ marginTop: "20px" }}>
              {guides.length} guides · {totalCatalogProducts.toLocaleString()} Amazon listings compared · {categories.length} appliance categories · {totalFaqs} answered questions
            </p>
          </div>
          <div className="button-row">
            <Link href="#finder" className="button">Find my match</Link>
            <Link href="/guides" className="button button-secondary">Browse all guides</Link>
            <Link href="/recipes" className="text-link">Dinner ideas <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="latest">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Latest articles</span>
              <h2>Fresh from the CounterCrave desk.</h2>
            </div>
            <p>Our newest and most recently updated guides, so you always start with the current picks.</p>
          </div>
          <div className="guide-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))" }}>
            {latestGuides.map((guide) => <GuideCard guide={guide} showDate key={guide.slug} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
