import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "../data/guide-data";
import { totalCatalogProducts, uniqueCatalogAsins } from "../data/catalog";
import { categories } from "../data/site-data";

export const metadata: Metadata = {
  title: "How CounterCrave Chooses Kitchen Products",
  description:
    "The product-fit method, source checks and editorial standards behind CounterCrave kitchen buying guides.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "How CounterCrave Chooses Kitchen Products",
    description:
      "The product-fit method, source checks and editorial standards behind CounterCrave kitchen buying guides.",
    url: "/about",
    images: [{ url: "/countercrave-og.png", width: 1200, height: 630, alt: "CounterCrave kitchen buying guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How CounterCrave Chooses Kitchen Products",
    description:
      "The product-fit method, source checks and editorial standards behind CounterCrave kitchen buying guides.",
  },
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

export default function AboutPage() {
  const lead = categories[0];
  const authorSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Saahil",
      jobTitle: "Founder of CounterCrave",
      url: "https://countercrave.com/about",
      image: "https://countercrave.com/author-saahil.jpg",
      sameAs: ["https://www.linkedin.com/in/sahildigitalmarketing"],
      description:
        "Saahil is the founder of CounterCrave. He researches and compares kitchen appliances — air fryers, blenders, coffee makers and more — so buyers can pick the model that fits their cooking, space and budget.",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Navjeet Kamboj",
      url: "https://countercrave.com/about",
      image: "https://countercrave.com/author-navjeet-kamboj.jpg",
      sameAs: ["https://in.linkedin.com/in/navjeet-kamboj", "https://www.instagram.com/jeet_7.7/"],
      description: "Navjeet Kamboj is an author at CounterCrave.",
    },
  ];
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchemas) }}
      />
      <section className="page-hero">
        <div className="shell page-hero-grid">
          <div>
            <span className="eyebrow eyebrow-accent">Our editorial method</span>
            <h1>We choose for the kitchen routine, not the biggest feature list.</h1>
            <p>
              CounterCrave is a decision-first kitchen buying site. Our guides connect product format
              to portions, recipes, counter fit and cleanup, then make the tradeoff visible before you
              follow a purchase link.
            </p>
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
              <span className="eyebrow">About the authors</span>
              <h2>The people behind CounterCrave.</h2>
            </div>
          </div>
          <div className="author-cards">
            <article className="author-card">
              <img className="author-card-photo" src="/author-saahil.jpg" alt="Saahil, founder of CounterCrave" width={112} height={112} loading="lazy" decoding="async" />
              <div>
                <h3>Saahil</h3>
                <p className="author-card-role">Founder of CounterCrave</p>
                <p>Saahil is the founder of CounterCrave. He researches and compares kitchen appliances — air fryers, blenders, coffee makers and more — so buyers can pick the model that fits their cooking, space and budget.</p>
                <p className="author-card-links">
                  <a className="author-verified" href="https://www.linkedin.com/in/sahildigitalmarketing" target="_blank" rel="noopener" aria-label="Saahil on LinkedIn — author profile verified via LinkedIn"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 1.8 14.5 4l3.3-.3.9 3.2 3 1.4-1.2 3.1 1.2 3.1-3 1.4-.9 3.2-3.3-.3L12 21.2 9.5 19l-3.3.3-.9-3.2-3-1.4L3.5 11.6 2.3 8.5l3-1.4.9-3.2 3.3.3z"/><path fill="#fff" d="m10.6 15.6-2.7-2.7 1.3-1.3 1.4 1.4 4.2-4.2 1.3 1.3z"/></svg>Profile verified via LinkedIn</a> · <a href="https://www.linkedin.com/in/sahildigitalmarketing" target="_blank" rel="noopener">LinkedIn</a> · <Link href="/methodology">How we research</Link>
                </p>
              </div>
            </article>
            <article className="author-card">
              <img className="author-card-photo" src="/author-navjeet-kamboj.jpg" alt="Navjeet Kamboj, author at CounterCrave" width={112} height={112} loading="lazy" decoding="async" />
              <div>
                <h3>Navjeet Kamboj</h3>
                <p className="author-card-role">Author at CounterCrave</p>
                <p>Navjeet Kamboj is an author at CounterCrave.</p>
                <p className="author-card-links">
                  <a className="author-verified" href="https://in.linkedin.com/in/navjeet-kamboj" target="_blank" rel="noopener" aria-label="Navjeet Kamboj on LinkedIn — author profile verified via LinkedIn"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 1.8 14.5 4l3.3-.3.9 3.2 3 1.4-1.2 3.1 1.2 3.1-3 1.4-.9 3.2-3.3-.3L12 21.2 9.5 19l-3.3.3-.9-3.2-3-1.4L3.5 11.6 2.3 8.5l3-1.4.9-3.2 3.3.3z"/><path fill="#fff" d="m10.6 15.6-2.7-2.7 1.3-1.3 1.4 1.4 4.2-4.2 1.3 1.3z"/></svg>Profile verified via LinkedIn</a> · <a href="https://in.linkedin.com/in/navjeet-kamboj" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://www.instagram.com/jeet_7.7/" target="_blank" rel="noopener">Instagram</a>
                </p>
              </div>
            </article>
          </div>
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
        <div className="shell page-prose">
          <div>
            <span className="eyebrow">What our labels mean</span>
            <h2>“Best” always has a boundary.</h2>
            <p>
              “Best overall” means the strongest fit for the most common version of the article&apos;s
              question. “Best value” means useful capability with fewer costly extras, not automatically
              the lowest price. “Best for” labels name the household, recipe or space that makes the
              tradeoff worthwhile.
            </p>
            <p>
              We do not present star averages, retailer rank or unattributed comments as evidence, and we
              do not claim hands-on testing unless a page documents a test. Guides are research and
              product-fit analysis built on each product&apos;s own listing and manufacturer documentation.
            </p>
          </div>
          <div>
            <span className="eyebrow">How to use our guides</span>
            <h2>Read the watch-outs and “skip it if” lines first.</h2>
            <p>
              Start with the verdict, then check whether the first pick&apos;s downside conflicts with your
              kitchen. Compare your normal batch, not a rare holiday batch, and measure the full operating
              space, including an open drawer, lid, ventilation clearance and every attachment you must store.
            </p>
            <p>
              Specifications, bundles and availability change. Confirm the exact model, included parts,
              voltage, dimensions, warranty and safety directions on the listing and current manual before
              you buy.
            </p>
            <p>
              The full methodology — what we check in every listing, the sources we use, and what we do not test — is on the{" "}
              <Link href="/methodology">methodology page</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
