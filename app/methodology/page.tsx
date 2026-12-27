import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "../data/guide-data";
import { totalCatalogProducts, uniqueCatalogAsins } from "../data/catalog";
import { categories } from "../data/site-data";

export const metadata: Metadata = {
  title: "How We Test & Choose Products at CounterCrave",
  description:
    "The methodology behind CounterCrave buying guides: what we check in every listing, how the three picks are chosen, what we do not test, and how affiliate links work.",
  alternates: { canonical: "/methodology" },
  openGraph: {
    title: "How We Test & Choose Products at CounterCrave",
    description:
      "The methodology behind CounterCrave buying guides: what we check in every listing, how the three picks are chosen, what we do not test, and how affiliate links work.",
    url: "/methodology",
    images: [{ url: "/countercrave-og.png", width: 1200, height: 630, alt: "CounterCrave kitchen buying guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How We Test & Choose Products at CounterCrave",
    description:
      "The methodology behind CounterCrave buying guides: what we check in every listing, how the three picks are chosen, what we do not test, and how affiliate links work.",
  },
  authors: [{ name: "Saahil" }],
  keywords: [
    "how we test kitchen products",
    "how we choose kitchen appliances",
    "product testing methodology",
    "how CounterCrave chooses products",
  ],
};

const steps = [
  {
    title: "Define the buyer's real job",
    body: "We translate a broad search into a repeatable kitchen task: portions, hardest ingredient, batch pattern, counter space, storage and cleanup tolerance. A product cannot be a useful pick until that job is specific.",
  },
  {
    title: "Build a format-first shortlist",
    body: "Air fryers are split by basket geometry and cooking zones; blenders by cup, pitcher, immersion and processor formats; coffee makers by brew method; wine coolers by cooling type and venting. Different workflows are never ranked as if they were interchangeable.",
  },
  {
    title: "Clean the field before comparing it",
    body: "Every guide starts from the full Amazon result set for its question, then removes accessories, consumables, seasonings and colour duplicates. What remains is the list of actual models, each shown with the specs its listing states.",
  },
  {
    title: "Publish the reason to skip",
    body: "Every recommendation includes pros, watch-outs and a skip condition. The aim is not to make every model sound perfect; it is to show when an alternative is the better personal choice.",
  },
];

const checks = [
  {
    title: "Format first",
    body: "Basket geometry and cooking zones for air fryers; cup, pitcher, immersion and processor formats for blenders; brew method for coffee makers; cooling type and venting for wine coolers. Different workflows are never ranked as if they were interchangeable.",
  },
  {
    title: "Capacity against portions",
    body: "Quarts and litres are checked against the food, not the box: how many servings fit in one batch, and whether the stated capacity is the usable basket or the whole shell.",
  },
  {
    title: "Materials as stated",
    body: "Coating, basket and jar materials are taken from the listing and the manual. Where a material claim matters — for example a non-toxic or ceramic coating — we say what the listing actually states and point to our PFAS explainer (/pfas-in-air-fryers) instead of asserting a health claim.",
  },
  {
    title: "Controls and presets",
    body: "Whether the controls are clear enough to use without the manual, and whether the presets match the cooking the guide is about rather than a list of modes nobody uses.",
  },
  {
    title: "Cleanup",
    body: "Which parts are dishwasher-safe, what needs hand-washing, and whether a coating or a seal creates extra work after every single use.",
  },
  {
    title: "Warranty and manual",
    body: "What the manufacturer covers, and what the manual itself asks you to do before first use — burn-off cycles, seasoning, and care instructions included.",
  },
];

const limits = [
  {
    title: "No lab testing of every model",
    body: "Guides are research and product-fit analysis. If a page documents a hands-on test, it says so on that page — with what was cooked, measured, or used. Everything else is a comparison of listings, documentation, and owner feedback, and it is labelled that way.",
  },
  {
    title: "No scores or star ratings",
    body: "No points out of ten. A single number hides the tradeoff that actually decides the purchase, so every pick shows its pros, its watch-outs, and the kitchen it is wrong for instead.",
  },
  {
    title: "No paid placements",
    body: "No brand pays for a ranking, a pick, or a mention. No manufacturer supplies products for us to review.",
  },
  {
    title: "No printed prices",
    body: "Prices on Amazon change too often for a printed number to stay honest. The listing always shows the current price — check it before you decide.",
  },
];

const faqs: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: "Do you test every product yourself?",
    answer:
      "No — and we say so on the guides. We compare the full field on the factors that matter for daily cooking, using specifications, listing data, and owner feedback. We do not claim hands-on testing we have not done. When a page documents a hands-on test, it says so on that page.",
  },
  {
    question: "How do you choose the three picks in each guide?",
    answer:
      "We start with the job the appliance has to do every week — portions, counter space, and cleanup — then compare the full Amazon field and keep the three models that fit different kitchens. Every pick names the kitchen it is wrong for, so you can see why the pick is the pick.",
  },
  {
    question: "Do brands pay for a better ranking?",
    answer:
      "No. No brand pays for placement, and no manufacturer supplies products for us to review. CounterCrave earns a commission only when a reader buys through an Amazon link, and that never changes the order — a model earns its place by solving a real kitchen constraint.",
  },
  {
    question: "Why don't you show star ratings or scores?",
    answer:
      "A star average mixes first impressions with long-term use and says nothing about whether a model fits your kitchen, so we do not turn it into a score or a test claim. Instead, every pick lists its pros, its watch-outs, and the kitchen it is wrong for.",
  },
  {
    question: "Why don't you show prices?",
    answer:
      "Prices on Amazon change often, so a price printed here would go stale. The Amazon listing always shows the current price — use the Buy button on any product to check it before you decide.",
  },
  {
    question: "How does CounterCrave make money?",
    answer:
      "Through Amazon affiliate links: when you buy through a link on this site, we may earn a commission at no extra cost to you. It does not change what we recommend.",
    link: { href: "/disclosure", label: "Read the full disclosure" },
  },
];

export default function MethodologyPage() {
  const lead = categories[0];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How We Test & Choose Products at CounterCrave",
    description:
      "The methodology behind CounterCrave buying guides: what we check in every listing, how the three picks are chosen, what we do not test, and how affiliate links work.",
    image: [lead.image],
    dateModified: "2026-12-08",
    datePublished: "2026-12-08",
    author: { "@type": "Person", name: "Saahil", jobTitle: "Founder of CounterCrave", url: "https://countercrave.com/about", image: "https://countercrave.com/author-saahil.jpg", sameAs: ["https://www.linkedin.com/in/sahildigitalmarketing"] },
    publisher: { "@type": "Organization", name: "CounterCrave" },
    mainEntityOfPage: "https://countercrave.com/methodology",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />

      <section className="page-hero">
        <div className="shell page-hero-grid">
          <div>
            <span className="eyebrow eyebrow-accent">Our methodology</span>
            <h1>How we test and choose the products in our guides.</h1>
            <p>
              Every recommendation on this site comes from the same process — and this page explains it in full, including the parts we do not do. We have not lab-tested every model, and we will not pretend otherwise. Here is what we check instead, so you can judge how much weight to give our picks.
            </p>
            <div className="author-line">
              <img className="author-avatar author-avatar-photo" src="/author-saahil.jpg" alt="Saahil, founder of CounterCrave" width={44} height={44} loading="lazy" decoding="async" />
              <span><strong>Saahil</strong><br />Founder of CounterCrave — researches and compares kitchen appliances to help buyers choose · <a className="author-verified" href="https://www.linkedin.com/in/sahildigitalmarketing" target="_blank" rel="noopener" aria-label="Saahil on LinkedIn — author profile verified via LinkedIn"><svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 1.8 14.5 4l3.3-.3.9 3.2 3 1.4-1.2 3.1 1.2 3.1-3 1.4-.9 3.2-3.3-.3L12 21.2 9.5 19l-3.3.3-.9-3.2-3-1.4L3.5 11.6 2.3 8.5l3-1.4.9-3.2 3.3.3z"/><path fill="#fff" d="m10.6 15.6-2.7-2.7 1.3-1.3 1.4 1.4 4.2-4.2 1.3 1.3z"/></svg>Profile verified via LinkedIn</a></span>
            </div>
            <div className="button-row">
              <Link href="/guides" className="button">Read the buying guides</Link>
              <Link href="/disclosure" className="button button-secondary">Affiliate disclosure</Link>
            </div>
          </div>
          <figure className="page-hero-media">
            <div className="plate plate-xl">
              <img src={lead.image} alt={lead.imageAlt} fetchPriority="high" decoding="async" referrerPolicy="no-referrer" />
            </div>
            <figcaption>{totalCatalogProducts} product listings compared · {uniqueCatalogAsins} distinct models · {guides.length} guides</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">The four-stage process</span>
              <h2>How a product earns a place in a guide.</h2>
            </div>
            <p>The method exists to stop one generic ranking from being reused under a dozen search headings.</p>
          </div>
          <ol className="method-steps method-steps-light">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <div><h3>{step.title}</h3><p>{step.body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Every listing, same checks</span>
              <h2>What we check before a model can be a pick.</h2>
            </div>
            <p>The checks are the same for every model in a guide, so a pick is a comparison — not a favourite.</p>
          </div>
          <div className="criteria-grid">
            {checks.map((check) => (
              <article className="criterion-card" key={check.title}>
                <h3>{check.title}</h3>
                <p>{check.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell page-prose">
          <div>
            <span className="eyebrow">The sources we use</span>
            <h2>Listings, manuals, and owners — in that order.</h2>
            <p>
              Every guide starts from the product&apos;s own listing and its manual, plus the manufacturer&apos;s documentation. We also read owner feedback — the reviews written months after purchase, where first-impression enthusiasm has worn off and real patterns show up. A complaint repeated across many owners matters; a single complaint does not.
            </p>
            <p>
              For coating claims specifically, our <Link href="/pfas-in-air-fryers" className="text-link">PFAS in air fryers explainer</Link> sets out what PTFE, PFOA-free, PFAS-free and ceramic labels do and do not prove, with FDA and EPA sources. Before choosing a format, see <Link href="/air-fryer-size-guide" className="text-link">what size air fryer you need</Link> and <Link href="/air-fryer-vs-oven" className="text-link">air fryer vs convection oven vs toaster oven</Link>.
            </p>
            <p>
              Where an independent test kitchen has published measurements for a model, we check them against the listing. A measurement that contradicts the listing is a reason to look harder, not something we smooth over.
            </p>
          </div>
          <div>
            <span className="eyebrow">What we do not use as evidence</span>
            <h2>A high average is not a test result.</h2>
            <p>
              We do not present star averages, retailer rank, or unattributed comments as evidence, and we do not convert them into scores or test claims. A high average does not mean a model fits your kitchen, and a low one does not mean it is a bad machine — it usually means it was bought for the wrong job.
            </p>
            <p>
              Specifications, bundles, and availability change. Confirm the exact model, included parts, voltage, dimensions, warranty, and safety directions on the listing and current manual before you buy.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">The honest limits</span>
              <h2>What we do not do.</h2>
            </div>
            <p>A methodology is only worth reading if it says where it stops. Here is where ours stops.</p>
          </div>
          <div className="criteria-grid">
            {limits.map((limit) => (
              <article className="criterion-card" key={limit.title}>
                <h3>{limit.title}</h3>
                <p>{limit.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell page-prose">
          <div>
            <span className="eyebrow">How the catalog is built</span>
            <h2>The full field, then the cleaning.</h2>
            <p>
              Every guide starts from the full Amazon result set for its question. Accessories, consumables, seasonings, and colour duplicates are removed before comparing, so the field is actual models — {totalCatalogProducts.toLocaleString()} listings across {guides.length} guides, each shown with the specs its listing states.
            </p>
            <p>
              Every guide carries its own updated date, and the sitemap carries the same dates, so a guide that changed shows it. When a model changes — a new version, a changed capacity, a different coating — the guide changes with it.
            </p>
          </div>
          <div>
            <span className="eyebrow">How affiliate links work</span>
            <h2>Commission never changes the order.</h2>
            <p>
              CounterCrave is reader-supported. When you buy through an Amazon link on this site, we may earn a commission at no extra cost to you. It does not change what we recommend — a model earns its place by solving a real kitchen constraint, not by paying more.
            </p>
            <p>
              <Link href="/disclosure" className="text-link">Read the full affiliate disclosure <span aria-hidden="true">→</span></Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="faq">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Questions</span>
              <h2>Short answers about the method.</h2>
            </div>
            <p>What we test, what we do not, and how the site earns — answered straight.</p>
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
            <span className="eyebrow">Now use the method</span>
            <h2>Open the guide closest to your real question.</h2>
            <p>Every guide starts with a direct recommendation, then shows exactly who should choose a different model.</p>
          </div>
          <div className="button-row">
            <Link href="/guides" className="button">Browse all guides</Link>
            <Link href="/about" className="button button-secondary">How we choose</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
