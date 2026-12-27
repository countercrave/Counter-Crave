import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "../data/site-data";

export const metadata: Metadata = {
  title: "PFAS in Air Fryers: PTFE, PFOA-Free and Ceramic Labels Explained",
  description:
    "Do air fryers have PFAS? What PTFE, PFOA-free, PFAS-free and ceramic coating claims actually tell you, what the FDA and EPA say, and how to check a basket before you buy.",
  alternates: { canonical: "/pfas-in-air-fryers" },
  openGraph: {
    title: "PFAS in Air Fryers: PTFE, PFOA-Free and Ceramic Labels Explained",
    description:
      "Do air fryers have PFAS? What PTFE, PFOA-free, PFAS-free and ceramic coating claims actually tell you, and how to check a basket before you buy.",
    url: "/pfas-in-air-fryers",
    images: [{ url: "/countercrave-og.png", width: 1200, height: 630, alt: "CounterCrave kitchen buying guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PFAS in Air Fryers: PTFE, PFOA-Free and Ceramic Labels Explained",
    description:
      "Do air fryers have PFAS? What PTFE, PFOA-free, PFAS-free and ceramic coating claims actually tell you, and how to check a basket before you buy.",
  },
  authors: [{ name: "Saahil" }],
  keywords: [
    "PFAS in air fryers",
    "do air fryers have PFAS",
    "PFOA-free vs PFAS-free",
    "PTFE air fryer basket",
    "ceramic coating air fryer",
  ],
};

const terms = [
  {
    title: "PFAS — the family name",
    body: "PFAS stands for per- and polyfluoroalkyl substances. The FDA describes them as a diverse group of thousands of chemicals used across hundreds of product types. That breadth is why the word alone tells you little about a basket: a claim has to name which substances, in which part, it covers.",
  },
  {
    title: "PTFE — the coating polymer",
    body: "PTFE (polytetrafluoroethylene) is the fluoropolymer behind classic non-stick coatings; Teflon is a well-known trade name for it. It sits inside the broad PFAS family definitions regulators use, which is why a PTFE-coated basket and a PFAS-free basket are different claims, not synonyms.",
  },
  {
    title: "PFOA — the phased-out processing aid",
    body: "PFOA is a different substance that was historically used in making some fluoropolymers. Under the EPA's 2010/2015 PFOA Stewardship Program, eight major companies committed to eliminating PFOA from emissions and product content by 2015, and all participating companies state they met the goals.",
  },
];

const labels = [
  {
    claim: "“PFOA-free”",
    tells: "That one named substance is not used. Since the stewardship-program phase-out, this describes the baseline for major makers rather than a distinguishing feature.",
    doesNot: "It does not rule out PTFE, and it does not make a coating PFAS-free. A truthful PFOA-free badge can sit on a PTFE basket.",
  },
  {
    claim: "“PTFE-free”",
    tells: "That this specific fluoropolymer coating is not used on the part the claim covers.",
    doesNot: "It does not, by itself, cover every other PFAS, and it says nothing about parts the claim does not name — check the crisper plate and rack separately.",
  },
  {
    claim: "“PFAS-free”",
    tells: "The broadest of the three claims: no PFAS in the materials the maker is describing. Read it as the maker's statement about a specific model, in its exact wording.",
    doesNot: "It is still a manufacturer claim, not a certification we can verify from a listing. Check which parts it covers and whether the manual repeats it for the exact model number.",
  },
  {
    claim: "“Ceramic” / “ceramic-coated”",
    tells: "Usually a sol-gel style coating applied over a metal basket — a coating, not a solid ceramic basket. Makers often pair it with a PFAS-free statement.",
    doesNot: "The word ceramic alone does not prove the full formulation. Without the maker's material disclosure for the exact model, it does not settle the PFAS question either way.",
  },
  {
    claim: "“Non-stick” with no material named",
    tells: "Only that food is meant to release easily. It names no chemistry at all.",
    doesNot: "It does not tell you whether the surface is PTFE, ceramic-style, or something else. Treat the material as unstated until the manual names it.",
  },
  {
    claim: "“Stainless steel” / “glass”",
    tells: "The material of the part named — which may be the exterior shell or a viewing window rather than the cooking surface.",
    doesNot: "A stainless exterior does not prove an uncoated basket, and a glass vessel can still ship with a coated crisper plate. Check each food-contact part on its own.",
  },
];

const materials = [
  {
    title: "Ceramic-coated drawer",
    body: "Keeps the familiar square-basket workflow and easy release, and is where most PFAS-free statements appear. The trade-off is wear: the coating is a surface that can lose release over time, needs gentle cleaning, and cannot be restored once damaged — so replacement basket availability matters.",
  },
  {
    title: "Glass vessel",
    body: "Makes the food-contact surface visible and removes the coated-basket question for the vessel itself. The trade-offs are weight, breakability, careful cooling before washing, and usually less open cooking area than a square drawer of similar headline capacity.",
  },
  {
    title: "Stainless steel surface",
    body: "Durable and tolerant of scrubbing where the cooking surface itself is genuinely uncoated stainless. The check is whether “stainless” describes the basket interior and plate, or only the outside of the machine — listings often use it for the shell.",
  },
];

const faqs: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: "Do air fryers have PFAS?",
    answer:
      "Some do and some are sold as not doing so. Baskets with a PTFE non-stick coating use a fluoropolymer that sits inside broad PFAS definitions. Other models use ceramic-style coatings the maker describes as PFAS-free, or glass and stainless food-contact surfaces. The listing word to look for is the exact material claim for the exact model — “non-stick” alone does not answer it.",
  },
  {
    question: "Is PTFE a PFAS?",
    answer:
      "PTFE is a fluoropolymer, and it falls within the broad PFAS family definitions regulators use. That is why “PTFE-free” and “PFAS-free” appear as separate claims: the first rules out one named polymer, the second is the broader statement.",
  },
  {
    question: "Does “PFOA-free” mean PFAS-free?",
    answer:
      "No. PFOA was phased out by the eight companies in the EPA's stewardship program by 2015, so PFOA-free describes the modern baseline. It does not rule out a PTFE coating, so it cannot stand in for a PFAS-free claim.",
  },
  {
    question: "Is a ceramic coating PFAS-free?",
    answer:
      "Not automatically. “Ceramic” usually describes a sol-gel style coating over metal, and the word alone does not disclose the full formulation. It supports a PFAS-free conclusion only when the manufacturer states that claim for the exact model — ideally in the manual, covering the basket and the crisper plate.",
  },
  {
    question: "At what temperature does PTFE coating break down?",
    answer:
      "America's Poison Centers note that PTFE cookware coating starts to break down above about 500°F, and overheating is the route to polymer fume fever. Air fryers are thermostat-controlled and their stated maximums sit below that point, but the practical rules still apply: stay within the maker's stated maximum, do not run the machine empty at high heat longer than the manual allows, and ventilate the kitchen.",
  },
  {
    question: "Is a scratched or peeling non-stick basket safe to keep using?",
    answer:
      "A coating that is peeling, flaking or bubbling has stopped being the surface the maker described, whatever it is made of. Stop using that basket or plate, and replace the part if the manufacturer still sells it. Light surface marks are a care signal — gentler tools, no abrasive scouring unless the manual permits it — but visible coating loss is a replacement decision, not a cleaning problem.",
  },
  {
    question: "What basket material avoids coatings entirely?",
    answer:
      "A glass cooking vessel or a genuinely uncoated stainless cooking surface removes the applied-coating question for that part. Verify every food-contact piece, though: a glass vessel with a coated crisper plate, or a stainless shell over a coated basket, is a different product from the headline word suggests.",
    link: { href: "/guides/best-glass-air-fryer", label: "See the glass air fryer guide" },
  },
];

export default function PfasInAirFryersPage() {
  const lead = categories[0];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "PFAS in Air Fryers: PTFE, PFOA-Free and Ceramic Labels Explained",
    description:
      "Do air fryers have PFAS? What PTFE, PFOA-free, PFAS-free and ceramic coating claims actually tell you, what the FDA and EPA say, and how to check a basket before you buy.",
    image: [lead.image],
    dateModified: "2026-12-09",
    datePublished: "2026-12-09",
    author: { "@type": "Person", name: "Saahil", jobTitle: "Founder of CounterCrave", url: "https://countercrave.com/about", image: "https://countercrave.com/author-saahil.jpg", sameAs: ["https://www.linkedin.com/in/sahildigitalmarketing"] },
    publisher: { "@type": "Organization", name: "CounterCrave" },
    mainEntityOfPage: "https://countercrave.com/pfas-in-air-fryers",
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
            <span className="eyebrow eyebrow-accent">Materials explainer</span>
            <h1>PFAS in air fryers, without the label games.</h1>
            <p>
              Some baskets are PTFE-coated, some are ceramic-coated, and some cook in glass or stainless steel — and the words on the box are not interchangeable. This page explains what each claim actually tells you, what the FDA and EPA say, and how to check a model before you buy. We have not lab-tested coatings, and we will not pretend otherwise.
            </p>
            <div className="author-line">
              <img className="author-avatar author-avatar-photo" src="/author-saahil.jpg" alt="Saahil, founder of CounterCrave" width={44} height={44} loading="lazy" decoding="async" />
              <span><strong>Saahil</strong><br />Founder of CounterCrave — researches and compares kitchen appliances to help buyers choose · <a className="author-verified" href="https://www.linkedin.com/in/sahildigitalmarketing" target="_blank" rel="noopener" aria-label="Saahil on LinkedIn — author profile verified via LinkedIn"><svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 1.8 14.5 4l3.3-.3.9 3.2 3 1.4-1.2 3.1 1.2 3.1-3 1.4-.9 3.2-3.3-.3L12 21.2 9.5 19l-3.3.3-.9-3.2-3-1.4L3.5 11.6 2.3 8.5l3-1.4.9-3.2 3.3.3z"/><path fill="#fff" d="m10.6 15.6-2.7-2.7 1.3-1.3 1.4 1.4 4.2-4.2 1.3 1.3z"/></svg>Profile verified via LinkedIn</a></span>
            </div>
            <div className="button-row">
              <Link href="/guides/best-non-toxic-air-fryer" className="button">Non-toxic air fryer guide</Link>
              <Link href="/methodology" className="button button-secondary">How we choose</Link>
            </div>
            <p>See also <Link href="/air-fryer-size-guide" className="text-link">what size air fryer you need</Link> and <Link href="/air-fryer-vs-oven" className="text-link">air fryer vs convection oven vs toaster oven</Link>.</p>
          </div>
          <figure className="page-hero-media">
            <div className="plate plate-xl">
              <img src={lead.image} alt={lead.imageAlt} fetchPriority="high" decoding="async" referrerPolicy="no-referrer" />
            </div>
            <figcaption>The basket material is a claim to verify, not a word to trust.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">The three terms</span>
              <h2>PFAS, PTFE and PFOA are not three spellings of one thing.</h2>
            </div>
            <p>Most label confusion comes from treating a family name, a coating polymer and a phased-out processing aid as if they were the same claim.</p>
          </div>
          <div className="criteria-grid">
            {terms.map((term) => (
              <article className="criterion-card" key={term.title}>
                <h3>{term.title}</h3>
                <p>{term.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Reading the label</span>
              <h2>What each claim tells you — and what it does not prove.</h2>
            </div>
            <p>Every row is a manufacturer statement about a specific model. The useful question is always which parts it covers, in the maker's exact wording.</p>
          </div>
          <div className="table-scroll">
            <table className="decision-table">
              <thead>
                <tr>
                  <th scope="col">Claim</th>
                  <th scope="col">What it tells you</th>
                  <th scope="col">What it does not prove</th>
                </tr>
              </thead>
              <tbody>
                {labels.map((row) => (
                  <tr key={row.claim}>
                    <th scope="row">{row.claim}</th>
                    <td>{row.tells}</td>
                    <td>{row.doesNot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell page-prose">
          <div>
            <span className="eyebrow">What the agencies say</span>
            <h2>The FDA position, in plain terms.</h2>
            <p>
              The FDA has authorized specific PFAS-containing substances for food-contact uses since the 1960s, including non-stick cookware coatings. Its explanation is that these coatings are polymerized — joined into large molecules — and applied at high temperature so the coating is tightly bound to the cookware, and that studies show a negligible amount of PFAS in the coating capable of migrating to food.
            </p>
            <p>
              That is an authorization position about migration under intended use, not a claim that every basket material is identical or that coatings never wear. It is also why we describe materials as the maker states them instead of printing our own safety verdicts.
            </p>
            <p>
              <a href="https://www.fda.gov/food/process-contaminants-food/questions-and-answers-pfas-food" className="text-link" target="_blank" rel="noopener noreferrer">FDA: Questions and Answers on PFAS in Food <span aria-hidden="true">→</span></a>
            </p>
          </div>
          <div>
            <span className="eyebrow">Why “PFOA-free” is everywhere</span>
            <h2>The EPA phase-out made it the baseline.</h2>
            <p>
              The EPA's 2010/2015 PFOA Stewardship Program asked eight major companies to eliminate PFOA from emissions and product content by 2015; all participating companies state they met the goals, and domestic production and import of PFOA by those companies was phased out.
            </p>
            <p>
              So a PFOA-free badge on a modern air fryer is expected, not exceptional — and it leaves the PTFE question completely open. If avoiding fluoropolymer coatings matters to you, look for the explicit PTFE-free or PFAS-free statement instead.
            </p>
            <p>
              <a href="https://www.epa.gov/assessing-and-managing-chemicals-under-tsca/fact-sheet-20102015-pfoa-stewardship-program" className="text-link" target="_blank" rel="noopener noreferrer">EPA: 2010/2015 PFOA Stewardship Program <span aria-hidden="true">→</span></a>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell page-prose">
          <div>
            <span className="eyebrow">Temperature and condition</span>
            <h2>Heat and wear matter more than the badge.</h2>
            <p>
              America's Poison Centers note that PTFE cookware coating starts to break down above about 500°F, with overheating fumes behind polymer fume fever. An air fryer's thermostat and stated maximum keep normal cooking below that point — which is a reason to respect the maker's stated maximum and preheat guidance, not a reason to ignore them.
            </p>
            <p>
              Condition is the other half. A coating that is peeling, flaking or bubbling is no longer the surface described in the manual, whatever it is made of: replace the basket or plate. Ventilate the kitchen while cooking, and be especially careful about overheating around pet birds, for whom polymer fumes can be fatal.
            </p>
            <p>
              <a href="https://www.poison.org/articles/teflon-flu" className="text-link" target="_blank" rel="noopener noreferrer">America&apos;s Poison Centers: Protect yourself from Teflon flu <span aria-hidden="true">→</span></a>
            </p>
          </div>
          <div>
            <span className="eyebrow">Before you buy</span>
            <h2>Check every food-contact part, not the headline.</h2>
            <p>
              Work through the manual's parts diagram piece by piece: basket body, crisper plate, rack, lid and any included accessories. Note the material statement for each one. A claim about the basket says nothing about the plate, and a stainless shell says nothing about either.
            </p>
            <p>
              Confirm the claim for the exact model number and revision you are buying — material statements change between revisions, and retailer summaries copy older wording. Save the manual or the maker's statement at purchase, and check that replacement baskets and plates are still sold, because a material preference only survives while its parts do.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Material trade-offs</span>
              <h2>Each surface trades something away.</h2>
            </div>
            <p>No ranking here — the right surface depends on whether you value the drawer workflow, visible food contact, or scrub-tolerant durability.</p>
          </div>
          <div className="criteria-grid">
            {materials.map((material) => (
              <article className="criterion-card" key={material.title}>
                <h3>{material.title}</h3>
                <p>{material.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="faq">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Questions</span>
              <h2>Short answers about PFAS and baskets.</h2>
            </div>
            <p>The questions shoppers actually ask, answered from the sources above — not from listing copy.</p>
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
            <span className="eyebrow">Now apply it</span>
            <h2>Read the material claim, then choose the format.</h2>
            <p>Our non-toxic and glass guides compare the models whose makers make the clearest material statements — with the reason to skip each one.</p>
          </div>
          <div className="button-row">
            <Link href="/guides/best-non-toxic-air-fryer" className="button">Non-toxic air fryers</Link>
            <Link href="/guides/best-glass-air-fryer" className="button button-secondary">Glass air fryers</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
