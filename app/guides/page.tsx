import type { Metadata } from "next";
import Link from "next/link";
import { GuideCard } from "../components/GuideCard";
import { guides } from "../data/guide-data";
import { categories } from "../data/site-data";

export const metadata: Metadata = {
  title: "Kitchen Appliance Buying Guides",
  description:
    "Long-form kitchen guides for air fryers, blenders, coffee makers, rice cookers, vacuum sealers, wine coolers and pizza ovens, each with Amazon-backed picks and clear buyer-fit advice.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Kitchen Appliance Buying Guides",
    description:
      "Long-form kitchen guides for air fryers, blenders, coffee makers, rice cookers, vacuum sealers, wine coolers and pizza ovens, each with Amazon-backed picks and clear buyer-fit advice.",
    url: "/guides",
    images: [{ url: "/countercrave-og.png", width: 1200, height: 630, alt: "CounterCrave kitchen buying guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kitchen Appliance Buying Guides",
    description:
      "Long-form kitchen guides for air fryers, blenders, coffee makers, rice cookers, vacuum sealers, wine coolers and pizza ovens, each with Amazon-backed picks and clear buyer-fit advice.",
  },
};

const sectionCopy: Record<string, { title: string; description: string }> = {
  "air-fryers": {
    title: "Choose basket size and format before features.",
    description: "Product comparisons, a crispy-tofu recipe, a safe cleaning routine and practical cooking ideas, all built around usable area and airflow.",
  },
  blenders: {
    title: "Match the jar and power system to the recipe.",
    description: "Personal smoothies, frozen fruit, protein shakes, portable models, immersion blenders and full blender-processor systems.",
  },
  "coffee-makers": {
    title: "Choose the brewing method before the machine.",
    description: "Single-serve, pod, espresso, drip, grind-and-brew, compact and stovetop guides built around the cup you repeat.",
  },
  "rice-cookers": {
    title: "Size the cooker around your normal uncooked batch.",
    description: "Compact cooker comparisons focused on minimum batch, grain programs, pot care and keep-warm quality.",
  },
  "vacuum-sealers": {
    title: "Choose the bag system before the pump claim.",
    description: "Countertop and handheld sealing guidance for freezer prep, sous vide, leftovers and safe storage routines.",
  },
  "wine-coolers": {
    title: "Choose cooling type and venting before bottle count.",
    description: "Built-in, freestanding and countertop wine and beverage fridges for kitchens that run warm.",
  },
  "pizza-ovens": {
    title: "Buy for the crust you want and the outlet you have.",
    description: "Indoor electric, rotating and outdoor pizza ovens compared by temperature, stone and power draw.",
  },
  "electric-kettles": {
    title: "Match the kettle to what you actually drink.",
    description: "Family-size glass, loose-leaf tea infuser, gooseneck pour-over and dial temperature-control kettles compared by capacity, presets and materials.",
  },
  "electric-griddles": {
    title: "Match square inches to your pancake batch.",
    description: "Family-size flat griddles compared by real cooking surface, coating claims, removable plates and cabinet fit.",
  },
  "coffee-grinders": {
    title: "Choose the mechanism before the setting count.",
    description: "Budget burr and blade grinders compared by settings range, capacity, dosing and cleaning — blade models labelled honestly.",
  },
  "stand-mixers": {
    title: "Match the bowl to your batch, not the wattage to your hopes.",
    description: "Budget stand mixers compared by bowl size, stated flour limits, stability, included tools and warranty paperwork.",
  },
  "slow-cookers": {
    title: "Match the pot to your batch and your schedule.",
    description: "Family slow cookers compared by capacity, programmable timers, automatic Warm, locking lids and insert limits.",
  },
  "pressure-cookers": {
    title: "Match the pot to your batch and your recipes.",
    description: "Electric pressure cookers compared by capacity, stainless versus ceramic pots, published pressure, steam release and canning safety.",
  },
  "knife-sharpeners": {
    title: "Match the angle to your knife block.",
    description: "Electric knife sharpeners compared by 15-degree versus 20-degree edges, stages, abrasives, serrated support and honing.",
  },
  "water-filter-pitchers": {
    title: "Match the filter to your water.",
    description: "Water filter pitchers compared by certified lead and PFAS claims, filter life, cost per gallon and fridge fit.",
  },
  "meat-thermometers": {
    title: "Match the probe to the cook, not the display to your hopes.",
    description: "Instant-read and wireless meat thermometers compared by maker-stated accuracy, speed, water resistance, battery design and stated warranty.",
  },
  "spice-grinders": {
    title: "Match the bowl to your blends, not the wattage to your hopes.",
    description: "Electric spice grinders compared by removable bowls, stated capacity, blade versus burr use, cleaning and coffee-spice flavor carryover.",
  },
  "sous-vide-cookers": {
    title: "Match the circulator to your vessel and your controls.",
    description: "Sous vide immersion circulators compared by power, screen versus app-only controls, published accuracy and flow, mounting and food safety.",
  },
  "bread-makers": {
    title: "Match the loaf shape to your household.",
    description: "Bread makers compared by horizontal versus vertical loaves, gluten-free courses, delay timers, dispensers and cleaning.",
  },
  "juicers": {
    title: "Match the juicer to what you actually juice.",
    description: "Cold-press and centrifugal juicers compared by greens performance, pulp control, cleaning, noise and stated warranty.",
  },
  "countertop-dishwashers": {
    title: "Match the machine to your faucet and your plates.",
    description: "Countertop dishwashers compared by tank versus faucet supply, place settings, plate size, cabinet clearance, drying and seller quality.",
  },
  "mini-fridges": {
    title: "Match the fridge to your hall rules and freezer needs.",
    description: "Mini fridges for dorm rooms compared by freezer type, capacity layout, dimensions, stated energy use, noise and dorm rules.",
  },
  "electric-hot-pots": {
    title: "Match the pot to your table, then the broth.",
    description: "Electric hot pots compared by capacity, divider design, wattage, coating versus stainless steel, cleanup, cord reach and safety.",
  },
  "electric-can-openers": {
    title: "Match the cut to your hands.",
    description: "Electric can openers compared by side cut versus top cut, weak-grip start effort, cordless storage, can height and warranty.",
  },
  "waffle-makers": {
    title: "Match the batch to your table.",
    description: "Waffle makers compared by batch size, Belgian versus classic style, plate cleaning, browning control and storage.",
  },
  "milk-frothers": {
    title: "Match the jug to your drinks.",
    description: "Electric milk frothers compared by foam capacity, cold foam, temperature control, cleaning design and warranty.",
  },
};

export default function GuidesPage() {
  const sections = categories.map((category) => ({
    ...category,
    copy: sectionCopy[category.slug],
    guides: guides.filter((guide) => guide.category === category.slug),
  }));
  const newGuides = guides.filter((guide) => guide.isNew);
  const lead = guides.find((guide) => guide.slug === "best-air-fryers-2026");

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="shell page-hero-grid">
          <div>
            <span className="eyebrow eyebrow-accent">{guides.length} kitchen guides</span>
            <h1>Kitchen advice that takes you from “best” to “best for me.”</h1>
            <p>
              Every guide opens with a direct recommendation, shows three Amazon-backed picks with a reason to
              skip each one, then compares the rest of the field.
            </p>
            <div className="filter-nav" aria-label="Guide categories">
              {sections.map((section) => (
                <a href={`#${section.slug}`} key={section.slug}>{section.shortName} ({section.guides.length})</a>
              ))}
            </div>
          </div>
          {lead && (
            <figure className="page-hero-media">
              <div className="plate plate-xl">
                <img src={lead.image} alt={lead.imageAlt} fetchPriority="high" decoding="async" referrerPolicy="no-referrer" />
              </div>
              <figcaption>Every pick links to a real Amazon listing with a real product photo.</figcaption>
            </figure>
          )}
        </div>
      </section>

      {newGuides.length > 0 && (
        <section className="section section-flush" id="new">
          <div className="shell">
            <div className="section-heading section-heading-tight">
              <div>
                <span className="eyebrow">Just published</span>
                <h2>New this week</h2>
              </div>
            </div>
            <div className="guide-grid guide-grid-three">
              {newGuides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}
            </div>
          </div>
        </section>
      )}

      {sections.map((section, index) => (
        <section className={`section${index % 2 ? "" : " section-tint"}`} id={section.slug} key={section.slug}>
          <div className="shell">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{section.name}</span>
                <h2>{section.copy.title}</h2>
              </div>
              <p>{section.copy.description} <Link href={`/categories/${section.slug}`} className="text-link">Open the {section.shortName.toLowerCase()} hub <span aria-hidden="true">→</span></Link></p>
            </div>
            <div className="guide-grid guide-grid-three">
              {section.guides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
