import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "../data/site-data";

export const metadata: Metadata = {
  title: "What Size Air Fryer Do You Need? Basket Size by Household and Meal",
  description:
    "What size air fryer do you need for 1, 2, 4 or more people? A household sizing table, why basket floor area matters more than quarts, and how to check a model before you buy.",
  alternates: { canonical: "/air-fryer-size-guide" },
  openGraph: {
    title: "What Size Air Fryer Do You Need? Basket Size by Household and Meal",
    description:
      "A household sizing table, why basket floor area matters more than quarts, and how to check a model before you buy.",
    url: "/air-fryer-size-guide",
    images: [{ url: "/countercrave-og.png", width: 1200, height: 630, alt: "CounterCrave kitchen buying guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "What Size Air Fryer Do You Need? Basket Size by Household and Meal",
    description:
      "A household sizing table, why basket floor area matters more than quarts, and how to check a model before you buy.",
  },
  authors: [{ name: "Saahil" }],
  keywords: [
    "what size air fryer do I need",
    "air fryer size for family of 4",
    "air fryer basket size chart",
    "5 quart vs 6 quart air fryer",
    "air fryer capacity per person",
  ],
};

const households = [
  {
    people: "1 person",
    size: "2–4 qt",
    meal: "A single portion with room to spare: one or two chicken breasts, a fillet, or a small batch of fries in one layer.",
    watch: "Go to the top of the range if you meal-prep or reheat pizza slices; go small only if counter space is the real constraint.",
    href: "/guides/best-air-fryer-for-one-person",
    label: "Air fryers for one person",
  },
  {
    people: "2 people",
    size: "4–5 qt",
    meal: "Dinner for two in one round for most mains, with a side in a quick second round while the main rests.",
    watch: "A 4-quart basket that is tall and round cooks less at once than a wide square one with the same label.",
    href: "/guides/best-air-fryer-for-two-people",
    label: "Air fryers for two people",
  },
  {
    people: "3–4 people",
    size: "5–6 qt",
    meal: "The family sweet spot: four portions of a main in one layer, or a modest whole chicken if the basket floor and height allow it.",
    watch: "Main plus a family-size side usually means two rounds. If that annoys you weekly, look at dual-basket models instead of a bigger single basket.",
    href: "/guides/best-air-fryers-2026",
    label: "Best air fryers overall",
  },
  {
    people: "5+ people",
    size: "7–8 qt, dual basket, or oven style",
    meal: "Larger mains, two foods at different temperatures, or a main and side finishing together.",
    watch: "Headline quarts split across two baskets are not one big basket — a whole chicken still has to fit in one side.",
    href: "/guides/best-large-air-fryer",
    label: "Large air fryers",
  },
];

const checks = [
  {
    title: "Floor area beats volume",
    body: "Food crisps where hot air can reach it, which mostly means one layer on the basket floor. A quart rating measures the whole drawer, including the air above the food and the space under the crisper plate. Two models with the same quart label can have noticeably different floors, so compare interior width and depth when a listing or manual states them — and treat the capacity as unverified when it does not.",
  },
  {
    title: "Square baskets use their label better",
    body: "Corners are cooking space. A square or rectangular basket fits fillets, thighs and toast-shaped foods with less wasted edge than a round basket of similar volume, and it usually gives a more useful single layer for the same counter footprint. Shape is not a quality verdict — it is a geometry fact to weigh against price, materials and controls.",
  },
  {
    title: "Height is a separate limit",
    body: "A whole chicken, a tall roast or a stacked accessory needs vertical clearance between the crisper plate and the heating element, not just floor space. Check the interior height for the exact model, leave the clearance the manual asks for, and remember that food sitting too close to the element browns unevenly even when it technically fits.",
  },
];

const formats = [
  {
    claim: "Single basket (2–7 qt)",
    tells: "One drawer, one temperature, the widest choice of sizes and materials. Best when one main dish at a time is your normal pattern.",
    doesNot: "It does not cook a main and a side at different settings together, whatever the quart label says.",
  },
  {
    claim: "Dual basket (often 8–10 qt total)",
    tells: "Two smaller baskets that can run different times and temperatures, so a main and side can finish together.",
    doesNot: "The total is not one cooking space. Each side is roughly half the headline number, which matters for whole birds and large roasts.",
  },
  {
    claim: "Toaster-oven style",
    tells: "Wide flat racks and a window, good for toast, pizza-shaped foods and watching browning without opening a drawer.",
    doesNot: "Rack area is not basket depth. Tall foods and loose fries behave differently than in a deep drawer, and the footprint is usually larger.",
  },
  {
    claim: "Glass vessel",
    tells: "A visible cooking surface and no coated-basket question for the vessel itself.",
    doesNot: "Headline capacity can overstate the flat cooking area, and the vessel is heavier to lift and wash than a drawer.",
  },
];

const faqs: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: "What size air fryer is best for a family of 4?",
    answer:
      "For most families of four, a 5- to 6-quart single basket is the practical answer: four portions of a main in one layer, with a side in a second round. Choose dual-basket instead if cooking a main and a side at the same time, at different temperatures, is a weekly need rather than an occasional one.",
    link: { href: "/guides/best-air-fryers-2026", label: "See the overall air fryer guide" },
  },
  {
    question: "Is a 5-quart air fryer big enough for two people?",
    answer:
      "Yes — for two people a 5-quart basket is generous. It leaves room for a main plus vegetables in one layer for many meals, and it handles guests better than a 4-quart model. The cost is counter space and a larger basket to wash, so measure your counter before assuming bigger is free.",
    link: { href: "/guides/best-5-quart-air-fryer", label: "See the 5-quart guide" },
  },
  {
    question: "Why do two air fryers with the same quarts hold different amounts?",
    answer:
      "Because quarts measure drawer volume, not cooking surface. Basket shape, floor width, wall slope and the space taken by the crisper plate all change how much food fits in one layer. Compare interior dimensions where the maker states them; where they are not stated, treat the quart label as a rough class, not a measurement.",
  },
  {
    question: "Should I buy one size bigger than I think I need?",
    answer:
      "Only if the counter and storage space genuinely allow it. A slightly larger basket prevents the most common frustration — cooking every meal in batches — but an oversized machine that lives in a cupboard gets used less than a right-sized one that stays out. Measure the footprint, the height under your cabinets, and the clearance the manual requires behind and above the machine.",
  },
  {
    question: "Does a bigger air fryer use much more electricity?",
    answer:
      "Larger models usually carry higher wattage, but cooking time matters as much as the rating: a bigger basket that finishes dinner in one round can run for less total time than a small one doing two rounds. Compare the stated wattage of the exact models you are choosing between rather than assuming size alone decides the bill.",
  },
  {
    question: "What size do I need for a whole chicken?",
    answer:
      "It depends on the bird and the basket, not the quart label alone. The chicken must fit on the floor with space around it and clear the heating element above. Check the interior width, depth and height for the exact model against the size of bird you actually buy, and follow the manual's clearance guidance — a listing photo of a chicken is not a dimension.",
  },
];

export default function AirFryerSizeGuidePage() {
  const lead = categories[0];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "What Size Air Fryer Do You Need? Basket Size by Household and Meal",
    description:
      "What size air fryer do you need for 1, 2, 4 or more people? A household sizing table, why basket floor area matters more than quarts, and how to check a model before you buy.",
    image: [lead.image],
    dateModified: "2026-12-16",
    datePublished: "2026-12-16",
    author: { "@type": "Person", name: "Saahil", jobTitle: "Founder of CounterCrave", url: "https://countercrave.com/about", image: "https://countercrave.com/author-saahil.jpg", sameAs: ["https://www.linkedin.com/in/sahildigitalmarketing"] },
    publisher: { "@type": "Organization", name: "CounterCrave" },
    mainEntityOfPage: "https://countercrave.com/air-fryer-size-guide",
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
            <span className="eyebrow eyebrow-accent">Sizing explainer</span>
            <h1>What size air fryer do you actually need?</h1>
            <p>
              Buy for the food, not the quarts. A quart label measures the whole drawer; dinner depends on how much fits in one layer on the basket floor. This page matches basket size to household and meal, explains why two models with the same label hold different amounts, and lists the dimensions to check before you buy.
            </p>
            <div className="author-line">
              <img className="author-avatar author-avatar-photo" src="/author-saahil.jpg" alt="Saahil, founder of CounterCrave" width={44} height={44} loading="lazy" decoding="async" />
              <span><strong>Saahil</strong><br />Founder of CounterCrave — researches and compares kitchen appliances to help buyers choose · <a className="author-verified" href="https://www.linkedin.com/in/sahildigitalmarketing" target="_blank" rel="noopener" aria-label="Saahil on LinkedIn — author profile verified via LinkedIn"><svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 1.8 14.5 4l3.3-.3.9 3.2 3 1.4-1.2 3.1 1.2 3.1-3 1.4-.9 3.2-3.3-.3L12 21.2 9.5 19l-3.3.3-.9-3.2-3-1.4L3.5 11.6 2.3 8.5l3-1.4.9-3.2 3.3.3z"/><path fill="#fff" d="m10.6 15.6-2.7-2.7 1.3-1.3 1.4 1.4 4.2-4.2 1.3 1.3z"/></svg>Profile verified via LinkedIn</a></span>
            </div>
            <div className="button-row">
              <Link href="/guides/best-air-fryers-2026" className="button">Best air fryers overall</Link>
              <Link href="/methodology" className="button button-secondary">How we choose</Link>
            </div>
          </div>
          <figure className="page-hero-media">
            <div className="plate plate-xl">
              <img src={lead.image} alt={lead.imageAlt} fetchPriority="high" decoding="async" referrerPolicy="no-referrer" />
            </div>
            <figcaption>The basket floor decides dinner; the quart label only describes the drawer.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Start with your household</span>
              <h2>Size by people and meals, not by the biggest number.</h2>
            </div>
            <p>Ranges, not single numbers — appetite, batch cooking and counter space move you within each row. When a model sits between rows, its basket shape decides which row it behaves like.</p>
          </div>
          <div className="table-scroll">
            <table className="decision-table">
              <thead>
                <tr>
                  <th scope="col">Household</th>
                  <th scope="col">Basket size</th>
                  <th scope="col">What one round looks like</th>
                  <th scope="col">Watch out for</th>
                </tr>
              </thead>
              <tbody>
                {households.map((row) => (
                  <tr key={row.people}>
                    <th scope="row">{row.people}</th>
                    <td>{row.size}</td>
                    <td>{row.meal}</td>
                    <td>
                      {row.watch}{" "}
                      <Link href={row.href} className="text-link">{row.label} <span aria-hidden="true">→</span></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Why quarts mislead</span>
              <h2>Three checks that tell you more than the label.</h2>
            </div>
            <p>None of these need a lab. They need the interior dimensions from the listing or manual — and honesty when a maker does not state them.</p>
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
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Format changes the maths</span>
              <h2>The same quarts mean different things in different shapes.</h2>
            </div>
            <p>Compare formats by how you cook on a normal weeknight, then check the exact model&apos;s dimensions — not the other way round.</p>
          </div>
          <div className="table-scroll">
            <table className="decision-table">
              <thead>
                <tr>
                  <th scope="col">Format</th>
                  <th scope="col">What it gives you</th>
                  <th scope="col">What it does not give you</th>
                </tr>
              </thead>
              <tbody>
                {formats.map((row) => (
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

      <section className="section section-tint">
        <div className="shell page-prose">
          <div>
            <span className="eyebrow">Counter space</span>
            <h2>Measure the kitchen before the basket.</h2>
            <p>
              Footprint, height under cabinets, and the clearance the manual requires behind and above the machine decide whether a size is livable. A drawer also needs room to pull out fully over the counter edge without tipping, and the basket has to fit your sink or dishwasher routine — check the maker&apos;s care instructions for the exact model rather than assuming every basket is dishwasher-safe.
            </p>
            <p>
              Storage is part of sizing too. A machine that stays on the counter gets used for reheating and small jobs; one that must be lifted from a cupboard often does not. If space is tight, our small and budget guides start from that constraint instead of treating it as an afterthought.
            </p>
            <p>
              <Link href="/guides/best-small-air-fryer" className="text-link">Small air fryers for tight counters <span aria-hidden="true">→</span></Link>
            </p>
          </div>
          <div>
            <span className="eyebrow">Before you buy</span>
            <h2>A two-minute dimension check.</h2>
            <p>
              Write down the largest meal you cook monthly — not yearly — and the pan or dish you hope to use inside the basket. Then compare it with the interior width, depth and height stated for the exact model number. If those dimensions are not stated, say so in your notes and lean on the household table above as a class estimate, not a promise.
            </p>
            <p>
              Check replacement baskets and crisper plates at the same time. The right size only stays right while its parts are replaceable, and a worn coating is a reason to replace a part, not to keep cooking on it. Material claims deserve the same exact-model check as dimensions.
            </p>
            <p>
              <Link href="/pfas-in-air-fryers" className="text-link">How to read basket material claims <span aria-hidden="true">→</span></Link> Comparing formats first? Read <Link href="/air-fryer-vs-oven" className="text-link">air fryer vs convection oven vs toaster oven</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Questions</span>
              <h2>Short answers about air fryer size.</h2>
            </div>
            <p>The sizing questions shoppers actually ask, answered by household and meal rather than by headline capacity.</p>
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

      <section className="section section-tint">
        <div className="shell closing-cta">
          <div>
            <span className="eyebrow">Now apply it</span>
            <h2>Pick your row, then compare models inside it.</h2>
            <p>Our guides compare the models in each size class by portions, space and cleanup — with the kitchen each pick is wrong for.</p>
          </div>
          <div className="button-row">
            <Link href="/guides/best-air-fryers-2026" className="button">Best air fryers overall</Link>
            <Link href="/categories/air-fryers" className="button button-secondary">All air fryer guides</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
