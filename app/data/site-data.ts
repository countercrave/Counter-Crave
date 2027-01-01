export type CategorySlug =
  | "air-fryers"
  | "blenders"
  | "coffee-makers"
  | "rice-cookers"
  | "vacuum-sealers"
  | "wine-coolers"
  | "pizza-ovens"
  | "electric-kettles"
  | "electric-griddles"
  | "coffee-grinders"
  | "stand-mixers"
  | "slow-cookers"
  | "pressure-cookers"
  | "knife-sharpeners"
  | "water-filter-pitchers"
  | "meat-thermometers"
  | "spice-grinders"
  | "sous-vide-cookers"
  | "bread-makers"
  | "juicers"
  | "countertop-dishwashers"
  | "mini-fridges"
  | "electric-hot-pots"
  | "electric-can-openers"
  | "waffle-makers"
  | "milk-frothers";

export type CategoryFoundation = {
  heading: string;
  body: string;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  promise: string;
  image: string;
  imageAlt: string;
  featuredModel: string;
  featuredAsin: string;
  lookFor: { title: string; body: string }[];
  avoid: string;
  howToUse: string;
  foundation: CategoryFoundation[];
};

export type Product = {
  id: string;
  asin: string;
  name: string;
  category: "air-fryers" | "blenders" | "electric-kettles" | "coffee-makers" | "electric-griddles" | "rice-cookers" | "coffee-grinders" | "stand-mixers" | "slow-cookers" | "pressure-cookers" | "knife-sharpeners" | "water-filter-pitchers" | "meat-thermometers" | "spice-grinders" | "sous-vide-cookers" | "bread-makers" | "juicers" | "countertop-dishwashers" | "mini-fridges" | "electric-hot-pots" | "electric-can-openers" | "waffle-makers" | "milk-frothers";
  image: string;
  imageAlt: string;
  capacity: string;
  power: string;
  format: string;
  bestFor: string;
  skipIf: string;
  features: string[];
  cons: string[];
  buyUrl: string;
  sourceUrl: string;
  sourceName: string;
};

export const categories: Category[] = [
  {
    slug: "air-fryers",
    name: "Air Fryers",
    shortName: "Air fryers",
    eyebrow: "Fast weeknight cooking",
    description:
      "Choose the basket shape and usable capacity that fits the meals you cook, not the biggest number on the box.",
    promise: "Match basket format to portions, not preset count.",
    image: "https://m.media-amazon.com/images/I/81R9sA3IyBL._AC_SL1500_.jpg",
    imageAlt: "COSORI TurboBlaze 6-quart air fryer",
    featuredModel: "COSORI TurboBlaze 6-Qt",
    featuredAsin: "B0C33CHG99",
    lookFor: [
      { title: "Usable basket floor", body: "Air frying is a surface-area job. A wide square drawer crisps more wings or vegetables in one layer than a taller basket with the same quart rating." },
      { title: "Drawer clearance", body: "Measure width, depth and height, then add the path the hot drawer travels and the ventilation gap the manual asks for." },
      { title: "Cleanup access", body: "Crisper-plate tabs, window seams and basket corners collect grease. If the parts are awkward to wash, the appliance stops getting used." },
    ],
    avoid: "a huge capacity number attached to a narrow, awkward basket.",
    howToUse:
      "Start with household size and whether one cooking zone or two solves the normal dinner. Then compare basket floor, drawer clearance and cleaning access before you look at presets.",
    foundation: [
      {
        heading: "Basket geometry matters more than the quart rating",
        body: "Hot air has to reach the food, carry off moisture and keep moving. That is why a wide, shallow drawer often out-crisps a deep one with the same advertised capacity. Where pieces overlap, the contact points steam and stay pale. Map the food you actually cook to a single loose layer, and treat extra depth as useful only for foods whose shape can use it.",
      },
      {
        heading: "Household size is only the start of capacity",
        body: "Two households of two people can need different machines: one cooks exactly two portions, the other makes tomorrow's lunch at the same time. A broad 5- to 6-quart basket is the strongest default because it handles most two-person meals plus modest leftovers. Dual-zone models earn their width when a timing or temperature conflict shows up every week, not once a year.",
      },
      {
        heading: "Counter fit includes heat, steam and the open drawer",
        body: "Record the appliance footprint, add the drawer travel and a heat-safe spot to rest the basket, then respect the manual's clearance from cabinets and walls. Stacked dual models trade width for height; oven-style models add a door swing. The safest spot is a stable surface near an outlet where hot food can move to a plate without crossing a walkway.",
      },
      {
        heading: "Judge cleaning before the first cook",
        body: "Picture removing the crisper plate: can you grip the tabs, reach the corners with a sponge, and does a window add a grease-catching seam? Dishwasher-safe parts only help if your dishwasher has room and the manual allows it. An appliance that resets quickly after dinner is the one that stays in rotation.",
      },
    ],
  },
  {
    slug: "blenders",
    name: "Blenders",
    shortName: "Blenders",
    eyebrow: "Smoothies, sauces and prep",
    description:
      "Compare personal cups, full-size pitchers, immersion sticks and kitchen systems by what you actually blend and the cleanup you will tolerate.",
    promise: "Buy for texture and batch size, not motor wattage alone.",
    image: "https://m.media-amazon.com/images/I/71RbmccXCUL._AC_SL1500_.jpg",
    imageAlt: "Ninja Professional Plus BN701 blender",
    featuredModel: "Ninja Professional Plus BN701",
    featuredAsin: "B0855B5Z6F",
    lookFor: [
      { title: "Jar geometry", body: "A narrow personal cup keeps a small batch on the blade; a wide pitcher needs volume to circulate. Pick the vessel for your normal batch first." },
      { title: "Hardest weekly ingredient", body: "Frozen mango, ice and dates load a motor very differently from banana and yogurt. The toughest recipe you make every week sets the power requirement." },
      { title: "Replacement parts", body: "Cups, lids, gaskets and blade assemblies wear. Check that the exact model's parts are sold separately before committing." },
    ],
    avoid: "a family pitcher when every drink is a single serving.",
    howToUse:
      "Start with serving size and the hardest weekly ingredient. Choose personal cup, pitcher, immersion or processor system before you compare motors.",
    foundation: [
      {
        heading: "The container format decides the daily routine",
        body: "A personal cup keeps a small batch close to the blade and usually becomes the drinking vessel. A full-size pitcher has room for a family batch but needs enough volume to circulate. An immersion blender brings the blade to the pot so hot soup never moves. A processor system adds chopping and dough by swapping the bowl. These are different tools, not sizes of one product.",
      },
      {
        heading: "The hardest weekly ingredient sets the requirement",
        body: "Banana, yogurt and protein powder are easy. Frozen mango, ice, dates, fibrous kale, berry seeds and nut butter load a blender in very different ways, and peak wattage alone cannot predict the result because jar taper, blade reach and speed control decide whether ingredients circulate or form a pocket. Buy for the tough recipe you make every week, not the smoothie bowl you make twice a year.",
      },
      {
        heading: "Loading order is part of the machine",
        body: "Pitchers usually want liquid first, then soft items, then frozen. Inverted personal cups load in the opposite order before flipping onto the base. Powder sticks to a dry wall; oversized frozen chunks bridge above the blade. Follow the model's fill line, and if a blend stalls, unplug before you redistribute anything.",
      },
      {
        heading: "Hot liquids and cleanup need explicit rules",
        body: "Never put hot liquid in a sealed personal cup unless the manual says the system is designed for it; steam builds pressure. Rinse promptly after cold blends so protein, fruit fiber and nut butter do not dry under threads and gaskets, wash only the parts the manual names, and keep the motor base dry.",
      },
    ],
  },
  {
    slug: "coffee-makers",
    name: "Coffee Makers",
    shortName: "Coffee",
    eyebrow: "Better everyday coffee",
    description:
      "Single-serve, pod, espresso, drip, grind-and-brew and stovetop machines compared by the drink you repeat, the batch you brew and the cleanup you will keep up with.",
    promise: "Choose the brewing method before the machine.",
    image: "https://m.media-amazon.com/images/I/71xuVr0CPbL._AC_SL1500_.jpg",
    imageAlt: "Keurig K-Express single-serve coffee maker",
    featuredModel: "Keurig K-Express",
    featuredAsin: "B09715G57M",
    lookFor: [
      { title: "Brew method", body: "Pods, grounds, espresso pressure or stovetop heat produce different cups with different routines. Pick the method, then compare machines within it." },
      { title: "Normal cup or batch", body: "One mug a morning and a 10-cup carafe for guests are different jobs. Size the reservoir and carafe to the usual day." },
      { title: "Water and cleaning access", body: "Reservoir position, descaling reminders and how many parts come off for washing decide whether the machine stays pleasant to own." },
    ],
    avoid: "buying several drink modes when one simple brewing routine would be easier to maintain.",
    howToUse:
      "Decide pods, grounds or espresso first. Then match reservoir size to the number of cups you pour on a normal morning and check how the parts come apart for cleaning.",
    foundation: [
      {
        heading: "Pods, grounds or espresso is the first fork",
        body: "Pod machines trade per-cup cost for speed and zero measuring. Drip and single-cup grounds brewers cost less per cup and give you control over the coffee but add scooping and a filter. Espresso machines concentrate the coffee and open up milk drinks, but the result depends on grind, dose and practice. Choosing the method first keeps you from comparing machines that solve different problems.",
      },
      {
        heading: "Size the reservoir and carafe to the usual morning",
        body: "A 42-ounce reservoir refilled every other day suits one or two drinkers. A 72-ounce tank or a 12-cup carafe is for households that pour several cups at once. Oversizing means stale coffee on a hot plate; undersizing means refilling before the second cup.",
      },
      {
        heading: "Descaling and parts decide long-term ownership",
        body: "Minerals build up in every heated water path. Machines with a removable reservoir, a visible descale reminder and a drip tray that lifts out are easier to keep on schedule. Stovetop pots skip electrics entirely but need hand washing and gasket replacement.",
      },
    ],
  },
  {
    slug: "rice-cookers",
    name: "Rice Cookers",
    shortName: "Rice cookers",
    eyebrow: "Reliable rice with less attention",
    description:
      "Compare true uncooked capacity, minimum batch, keep-warm quality and pot care for the rice and grains you make most.",
    promise: "Size around your normal batch, not the biggest dinner of the year.",
    image: "https://m.media-amazon.com/images/I/618EJUPG34L._AC_SL1500_.jpg",
    imageAlt: "Toshiba 3-cup mini rice cooker",
    featuredModel: "Toshiba 3-Cup Mini Rice Cooker",
    featuredAsin: "B091TW6ND5",
    lookFor: [
      { title: "Uncooked capacity", body: "Labels mix uncooked cups, cooked cups and servings. Compare the uncooked figure from the manual and plan around your normal batch." },
      { title: "Keep-warm quality", body: "Good holding keeps rice moist when dinner slips; poor holding dries the edges and changes texture." },
      { title: "Inner pot and lid", body: "A removable inner lid, accessible steam vent and an available replacement pot keep the cooker pleasant to use for years." },
    ],
    avoid: "a large cooker that performs poorly with one- or two-cup batches.",
    howToUse:
      "Work out the uncooked cups you cook on a normal night, decide whether mixed grains justify fuzzy-logic control, then check how the pot and inner lid come apart for washing.",
    foundation: [
      {
        heading: "Uncooked cups is the only honest size",
        body: "One rice-cooker cup of uncooked rice produces several cooked portions, so a three-cup cooker already covers a small household with leftovers. Cooked-cup and serving claims make two similar cookers look very different. Use the included cup, because rice-cooker cups are smaller than a US measuring cup.",
      },
      {
        heading: "Control style changes the experience",
        body: "One-switch cookers are fast to understand and cheap. Micom or fuzzy-logic models adjust heat and timing as water ratio or grain type varies, which pays off when you rotate between white rice, brown rice, mixed grains and porridge. If the same white-rice batch appears every evening, the simpler cooker is the better buy.",
      },
      {
        heading: "Pot, lid and keep-warm decide daily friction",
        body: "Check whether the inner lid detaches, where condensation collects and whether replacement pots are still sold. Coated pots need soft utensils and hand washing. A cooker that dries rice during a long keep-warm is not a good fit for households with moving dinner times.",
      },
    ],
  },
  {
    slug: "vacuum-sealers",
    name: "Vacuum Sealers",
    shortName: "Vacuum sealers",
    eyebrow: "Smarter freezer storage",
    description:
      "Countertop and handheld sealers compared by bag system, moist-food control, seal reliability, consumable cost and cleanup.",
    promise: "Match the sealer and bag format to the food you portion most often.",
    image: "https://m.media-amazon.com/images/I/714Xe7oW0-L._AC_SL1500_.jpg",
    imageAlt: "Nesco VS-12 countertop vacuum sealer",
    featuredModel: "Nesco VS-12",
    featuredAsin: "B01KCK9W1K",
    lookFor: [
      { title: "Compatible bag system", body: "Roll bags, pre-cut bags and reusable valve bags are different consumables with different costs. Pick the system before the machine." },
      { title: "Pulse or moist control", body: "Marinated meat, soups and soft fruit pull liquid into the seal strip unless the sealer can pause or slow the vacuum." },
      { title: "Drip cleanup", body: "A removable drip tray and a seal bar you can wipe keep the machine hygienic after raw meat." },
    ],
    avoid: "treating vacuum sealing as a replacement for refrigeration, freezing or safe food handling.",
    howToUse:
      "Decide whether you seal bulk freezer portions from a roll or smaller leftovers in reusable bags. Then compare moist-food handling, seal width and how the drip tray comes out.",
    foundation: [
      {
        heading: "The bag system is the real purchase",
        body: "A countertop sealer uses textured roll or pre-cut bags that you buy repeatedly; a handheld sealer uses reusable zipper bags with a valve. Both work, but they suit different kitchens. Roll bags give custom lengths for bulk meat and sous vide; valve bags are cheaper per use for leftovers and take less space.",
      },
      {
        heading: "Moist food needs a slower vacuum",
        body: "Liquids migrate toward the seal bar and weaken the weld. Models with a moist mode, a pulse button or a double seal are worth it if you seal marinades, stews or soft fruit. Freezing soft items for an hour first solves most of the problem on any machine.",
      },
      {
        heading: "Sealing is not preservation on its own",
        body: "Vacuum sealing slows oxidation and freezer burn; it does not stop bacteria. Keep sealed food at safe refrigerator or freezer temperatures and follow normal storage timelines.",
      },
    ],
  },
  {
    slug: "wine-coolers",
    name: "Wine & Beverage Coolers",
    shortName: "Wine coolers",
    eyebrow: "Stable storage for wine and drinks",
    description:
      "Compressor, thermoelectric, freestanding and built-in wine and beverage fridges compared by bottle count, cooling type, noise, venting and where they actually fit.",
    promise: "Choose the cooling type and the venting before the bottle count.",
    image: "https://m.media-amazon.com/images/I/71IfjwWh8OL._AC_SL1500_.jpg",
    imageAlt: "Ivation 12-bottle compressor wine cooler",
    featuredModel: "Ivation 12-Bottle Compressor Wine Cooler",
    featuredAsin: "B0864S2FPR",
    lookFor: [
      { title: "Cooling type", body: "Compressor units hold temperature in a warm kitchen; thermoelectric units are quieter but struggle above about 77°F room temperature." },
      { title: "Venting and fit", body: "Built-in units vent from the front and can slide under a counter. Freestanding units vent from the back and need clearance on every side." },
      { title: "Zones and shelves", body: "Two temperature zones store reds and whites properly; shelves that slide out and accept wider bottles matter more than a high bottle count." },
    ],
    avoid: "installing a freestanding, rear-venting cooler into a closed cabinet.",
    howToUse:
      "Decide built-in or freestanding from where the cooler will live. Then choose compressor or thermoelectric based on room temperature and noise, and only then compare bottle counts and zones.",
    foundation: [
      {
        heading: "Compressor or thermoelectric is the first decision",
        body: "Compressor coolers work like a refrigerator: they reach and hold cellar temperatures in a warm kitchen, and they handle larger capacities. They hum and vibrate slightly, which matters next to a dining table. Thermoelectric coolers use a Peltier module with no compressor, so they are quiet and vibration-free, but they can only cool about 20°F below room temperature and lose ground in a warm room.",
      },
      {
        heading: "Built-in means front venting",
        body: "A true built-in or under-counter model pushes warm air out through a front grille, so it can sit flush in a cabinet cut-out. A freestanding model vents from the back and sides and needs several inches of clearance. Putting a freestanding unit in a closed cabinet shortens its life and raises the temperature inside.",
      },
      {
        heading: "Bottle counts assume standard Bordeaux bottles",
        body: "Capacity ratings count slim 750 ml bottles. Burgundy, Champagne and larger-shouldered bottles take more room, so a 12-bottle rating can become nine in practice. Look for removable or adjustable shelves and check the interior depth against the bottles you actually buy.",
      },
      {
        heading: "Dual zones, locks and lighting",
        body: "A dual-zone cooler keeps reds around 55°F and whites nearer 45°F in the same cabinet. A lock is useful in a family kitchen; LED lighting should be switchable because light speeds wine aging. Glass doors should be UV-tinted if the cooler sits in sunlight.",
      },
    ],
  },
  {
    slug: "pizza-ovens",
    name: "Pizza Ovens",
    shortName: "Pizza ovens",
    eyebrow: "Pizzeria heat at home",
    description:
      "Indoor electric, rotating and outdoor pizza ovens compared by peak temperature, pizza size, stone versus plate baking, power draw and how much skill each one needs.",
    promise: "Buy for the crust you want and the outlet you have.",
    image: "https://m.media-amazon.com/images/I/712MUry9vQL._AC_SL1500_.jpg",
    imageAlt: "Ninja Artisan indoor pizza oven",
    featuredModel: "Ninja Artisan Pizza Oven MO201",
    featuredAsin: "B0DWTFBFWT",
    lookFor: [
      { title: "Peak temperature", body: "700°F and above gives a blistered Neapolitan-style crust in a few minutes; 500–600°F is fine for New York and frozen styles." },
      { title: "Stone or plate", body: "A preheated stone pulls moisture from the base for a crisp bottom. Nonstick plates are easier to clean but bake like a pan." },
      { title: "Size and power", body: "Most indoor ovens top out at 12 inches and draw 1,500–1,800 W, so give them a dedicated outlet and measure the counter." },
    ],
    avoid: "buying an 850°F oven for frozen pizzas that bake best at 450°F.",
    howToUse:
      "Decide indoor or outdoor, then the crust style you want most. Match peak temperature and stone type to that crust, and check the pizza diameter and power draw against your kitchen.",
    foundation: [
      {
        heading: "Temperature decides the style you can make",
        body: "Neapolitan pizza wants 700–900°F and bakes in 90 seconds to three minutes. New York and pan styles are happy at 500–600°F over six to ten minutes. Frozen pizza is designed for a 400–450°F home oven. An oven that cannot reach the temperature your favorite style needs will never produce it, and an oven that only runs hot will scorch a frozen pie.",
      },
      {
        heading: "Stone baking versus plates",
        body: "A ceramic or cordierite stone stores heat and transfers it straight into the dough for a crisp, spotted base. It needs a long preheat and a peel to launch the pizza. Nonstick plates and rotating trays heat faster and clean easier but bake more like a skillet, which suits thin crusts and flatbreads rather than a chewy crumb.",
      },
      {
        heading: "Indoor ovens pull real power",
        body: "Most 700°F-plus indoor ovens draw 1,500–1,800 watts. Run them on a dedicated kitchen circuit, away from cabinets, and plan for the heat the vents release during a long session. Outdoor ovens avoid the electrical limit but need fuel, weather cover and a level, heat-safe surface.",
      },
    ],
  },
  {
  "slug": "electric-kettles",
  "name": "Electric Kettles",
  "shortName": "Kettles",
  "eyebrow": "Tea, pour-over and fast boiling",
  "description": "Choose by drink first: loose-leaf tea, pour-over coffee, or plain family boiling — then match capacity, temperature control and spout shape.",
  "promise": "Match the kettle to your drink, not the preset count.",
  "image": "https://cosori.com/cdn/shop/files/V1_COSORI_CGK-G119TI-KUS_Black_US_LP0A2_6e8b9279-83fe-4209-93af-2fd28ccce528.jpg?v=1791974377&width=800",
  "imageAlt": "COSORI electric kettle with tea infuser",
  "featuredModel": "COSORI Tea Infuser Kettle",
  "featuredAsin": "B0H9RB9WM2",
  "lookFor": [
    {
      "title": "Drink first",
      "body": "Loose-leaf tea wants an infuser and presets; pour-over wants a gooseneck and hold; plain boiling wants capacity and wattage."
    },
    {
      "title": "Capacity in real rounds",
      "body": "0.8–1.0L suits one or two people; 1.7–1.8L fills teapots and French presses for a household."
    },
    {
      "title": "Materials and cleaning",
      "body": "Glass shows scale, stainless hides it; check water-contact parts and how the kettle descales."
    }
  ],
  "avoid": "a gooseneck bought for family teapots, or a wide spout bought for pour-over control.",
  "howToUse": "Start with what you drink most, then capacity, then temperature control. Verify exact model names — kettle line-ups reuse similar codes for different versions.",
  "foundation": [
    {
      "heading": "Temperature is a recipe input",
      "body": "Green and white teas and pour-over coffee are brewed below boiling; a kettle that stops at a chosen temperature and holds it removes guesswork and reheating."
    },
    {
      "heading": "Spout shape decides the pour",
      "body": "A gooseneck delivers a slow, placed stream for pour-over; a wide spout fills mugs and teapots fast but cannot meter flow the same way."
    },
    {
      "heading": "Scale is maintenance, not failure",
      "body": "Mineral deposits build in every kettle, faster in hard water. Regular descaling per the manual keeps shut-off, taste and heating speed where they should be."
    }
  ]
},
{
  "slug": "electric-griddles",
  "name": "Electric Griddles",
  "shortName": "Electric griddles",
  "eyebrow": "Family breakfast, one flat surface",
  "description": "Choose an electric griddle by real cooking surface in square inches, the exact coating claim, and whether it fits your cabinet — not by the word XL on the box.",
  "promise": "Match square inches to your pancake batch, not the label.",
  "image": "https://www.gopresto.com/i/1698154734236/n/uploads/07061_Product_Page_Main%5B2%5D.jpg",
  "imageAlt": "Presto 22-inch Electric Griddle 07061",
  "featuredModel": "Presto 22-inch 07061",
  "featuredAsin": "B005FYF3OY",
  "lookFor": [
    {
      "title": "Cooking surface in square inches",
      "body": "A 4-inch pancake needs roughly 25 square inches with flipping room. Multiply the stated inches yourself when a listing only says XL."
    },
    {
      "title": "The exact coating claim",
      "body": "PFAS-free, PFOA-free and plain nonstick are different claims. Repeat only what the maker states for that exact model."
    },
    {
      "title": "Cleanup route",
      "body": "Immersible, removable plates and dishwasher safe are three different things. Check which parts each claim actually covers."
    }
  ],
  "avoid": "a huge XL label attached to a small, unmeasured cooking surface.",
  "howToUse": "Start with family size and pancake count, then check coating wording, temperature markings and overall dimensions against your cabinet and counter.",
  "foundation": [
    {
      "heading": "Square inches decide the batch",
      "body": "Surface area turns directly into pancakes per round: about eight on 200 square inches, about ten on 253. Families of six or more feel that difference at the table, because the first batch cools while the last one cooks."
    },
    {
      "heading": "Coating words are not interchangeable",
      "body": "Ceramic, PFOA-free and PFAS-free describe different things, and some makers state none of them. The FDA notes PFAS in nonstick coatings are polymerized and migration into food was negligible in studies, so treat coating choice as preference and durability, not panic."
    },
    {
      "heading": "Storage is a feature",
      "body": "Overall width includes handles, trays and probes. Removable handles that let a 22-inch griddle fit an 18-inch cabinet will get it used more often than a slightly bigger surface that lives in a closet."
    },
    {
      "heading": "Temperature markings beat maximums",
      "body": "Pancakes want a steady 350 to 375 degrees Fahrenheit. A dial with real degree markings and a clear low end serves breakfast better than a huge maximum you rarely use."
    }
  ]
},
{
  "slug": "coffee-grinders",
  "name": "Coffee Grinders",
  "shortName": "Coffee grinders",
  "eyebrow": "Fresh grounds, honest mechanism",
  "description": "Burr and blade coffee grinders compared by mechanism, settings range, capacity and cleaning route \u2014 with blade models labelled as blade, never dressed up as burr.",
  "promise": "Choose the mechanism before the setting count.",
  "image": "https://m.media-amazon.com/images/I/31YWIXsWX9L._AC_SL1500_.jpg",
  "imageAlt": "SHARDOR CG204B conical burr coffee grinder",
  "featuredModel": "SHARDOR CG204B",
  "featuredAsin": "B0CFKY5ZQX",
  "lookFor": [
    {
      "title": "Burr or blade",
      "body": "Burrs crush beans through a fixed gap for even particles; blades chop by time and always mix dust with chunks. Decide this first."
    },
    {
      "title": "Settings range",
      "body": "Espresso wants the fine end, drip the middle, press and cold brew the coarse end. Steps must land where your brewer lives."
    },
    {
      "title": "Cleaning route",
      "body": "Brush-out burrs, removable dishwasher-safe bowls and fixed wipe-clean chambers age very differently in daily use."
    }
  ],
  "avoid": "a blade grinder marketed with burr language, or a setting count with no stated range.",
  "howToUse": "Start with your brewer and batch size, choose burr or blade honestly, then compare settings range, hopper capacity, dosing controls and warranty.",
  "foundation": [
    {
      "heading": "Mechanism decides the cup",
      "body": "Even particles extract evenly. A burr grinder holds a fixed gap between two shaped surfaces, so grounds cluster around one size. A blade grinder chops whatever the spinning blade hits, mixing powder with chunks; the cup tastes sour and bitter at once. Blade models stay useful for spices and cold brew, but they are not a cheaper version of the same thing."
    },
    {
      "heading": "Settings are a map, not a score",
      "body": "What matters is whether the steps cover your brewers: fine for espresso, medium for drip and pour-over, coarse for French press and cold brew. Fifty-one small steps help when you switch methods; eighteen bigger steps serve a drip-only household perfectly well."
    },
    {
      "heading": "Capacity is convenience, not freshness",
      "body": "A big clear hopper under kitchen light stales beans faster than a sealed dark container. Size the hopper to a few days of coffee, top up from the bag, and treat cup selectors as timers rather than weighed doses."
    },
    {
      "heading": "Cleaning and warranty decide ownership",
      "body": "Old grounds and coffee oils flavour every fresh batch, so a weekly brush-out is part of owning any grinder. Budget burr sets are rarely sold as spares, which makes warranty length and maker-sold hoppers and bins worth checking before you buy."
    }
  ]
},
{
  "slug": "stand-mixers",
  "name": "Stand Mixers",
  "shortName": "Stand mixers",
  "eyebrow": "Baking power, honest limits",
  "description": "Budget stand mixers compared by bowl size in real batches, stated flour limits, weight and stability, included tools and stated warranty \u2014 never by wattage headline alone.",
  "promise": "Match the bowl to your batch, not the wattage to your hopes.",
  "image": "https://m.media-amazon.com/images/I/41bfuTs0SXL._AC_SL1500_.jpg",
  "imageAlt": "Cuisinart Precision Master SM-50 stand mixer in White Linen",
  "featuredModel": "Cuisinart Precision Master SM-50",
  "featuredAsin": "B01H7R1EJY",
  "lookFor": [
    {
      "title": "Bowl size in real batches",
      "body": "A 4-quart bowl covers most weekly baking. Bigger bowls only help if the body, gears and stated flour limit support the volume."
    },
    {
      "title": "A stated flour limit",
      "body": "A printed flour ceiling is worth more than a wattage claim. Where none is stated, keep dough batches modest."
    },
    {
      "title": "Warranty and spare parts",
      "body": "Stated coverage and sold-separately bowls and hooks predict ownership better than speed counts."
    }
  ],
  "avoid": "the biggest bowl attached to the lightest body, with no stated warranty.",
  "howToUse": "Start with your normal batch and dough habits, then compare bowl size, stated flour limits, weight, included tools, dishwasher wording and warranty.",
  "foundation": [
    {
      "heading": "Bowl quarts are not kneading strength",
      "body": "Volume tells you what fits, not what the gears can knead. A light plastic body under a 6.5-quart bowl still has limits, which is why a stated flour ceiling matters more than the quart headline. Translate quarts into loaves, cakes and cookie batches before you compare."
    },
    {
      "heading": "Wattage is the weakest number on the box",
      "body": "Makers publish wattage differently, and it says nothing about torque, gearing or heat. Treat it as a rough class marker and judge dough ability by weight, stability, stated limits and warranty paperwork instead."
    },
    {
      "heading": "Tilt-heads need clearance",
      "body": "Budget mixers tilt their heads back to swap tools, which needs vertical room under cabinets and counter depth for big bowls. Measure both, and decide honestly whether the machine lives out or lifts away, because stored mixers get used less."
    },
    {
      "heading": "Paperwork is part of the product",
      "body": "Warranty periods, manuals with honest speed limits and spare parts separate brands from anonymous listings. Some budget models state no warranty period at all; that silence is a cost to weigh against a bigger bowl."
    }
  ]
},
{
  "slug": "slow-cookers",
  "name": "Slow Cookers",
  "shortName": "Slow cookers",
  "eyebrow": "Dinner that waits for you",
  "description": "Family slow cookers compared by capacity in real batches, manual versus programmable controls, automatic Warm, lid sealing, insert limits and stated warranty.",
  "promise": "Match the pot to your batch and your schedule, not the feature list.",
  "image": "https://hamiltonbeach.com/media/products/33969.jpg",
  "imageAlt": "Hamilton Beach Set & Forget 6-quart programmable slow cooker",
  "featuredModel": "Hamilton Beach Set & Forget 6-Quart",
  "featuredAsin": "B00EZI26GO",
  "lookFor": [
    {
      "title": "Capacity in real batches",
      "body": "A 6-quart cooker covers most families. Bigger only helps if your normal batch fills it half to two-thirds."
    },
    {
      "title": "Automatic Warm",
      "body": "Programmable and probe modes switch to Warm alone. A manual dial never does, however big the pot."
    },
    {
      "title": "Lid and insert limits",
      "body": "Locking lids travel; plain glass does not. Stoneware and nonstick inserts each have oven and stovetop limits worth reading."
    }
  ],
  "avoid": "the biggest pot with a manual dial, bought for small weeknight batches.",
  "howToUse": "Start with household size and schedule, then compare capacity, controls, automatic Warm, lid type, insert limits, cleanup and warranty.",
  "foundation": [
    {
      "heading": "Fill level decides even cooking",
      "body": "Slow cookers work best half to two-thirds full, per FoodSafety.gov. Too full can undercook and too empty can overcook, which is why capacity should match your normal batch rather than your largest party."
    },
    {
      "heading": "Thaw first, thermometer last",
      "body": "USDA guidance says thaw meat, poultry and seafood before slow cooking and verify doneness with a food thermometer. Poultry needs 165\u00b0F and ground meats 160\u00b0F, whatever the recipe timer says."
    },
    {
      "heading": "Warm holds, Low cooks",
      "body": "Warm keeps finished food hot for serving; it is not a cooking or reheating setting. Keep hot food at or above 140\u00b0F and refrigerate leftovers within two hours."
    },
    {
      "heading": "Sear-first is not stovetop-safe",
      "body": "Multi-cookers brown in the appliance base. Their pots and stoneware crocks still carry oven and stovetop limits, so read the exact manual before putting any insert on a burner."
    }
  ]
},
{
  "slug": "pressure-cookers",
  "name": "Pressure Cookers",
  "shortName": "Pressure cookers",
  "eyebrow": "Beans and roasts, fast",
  "description": "Electric pressure cookers compared by capacity in real batches, stainless versus ceramic inner pots, published pressure figures, steam-release design, cleanup and stated warranty.",
  "promise": "Match the pot to your batch and your recipes, not the preset count.",
  "image": "https://media-www.canadiantire.ca/product/living/kitchen/kitchen-appliances/0432672/instant-pot-duo-6-quart-pressure-cooker-a5b010f6-c927-4117-b84b-7326d5adab60-jpgrendition.jpg",
  "imageAlt": "Instant Pot Duo 6-quart electric pressure cooker",
  "featuredModel": "Instant Pot Duo 6-Quart",
  "featuredAsin": "B00FLYWNYQ",
  "lookFor": [
    {
      "title": "Capacity in real batches",
      "body": "A 6-quart cooker is the recipe-standard family size. Bigger only helps if your normal batch fills it well."
    },
    {
      "title": "Inner pot material",
      "body": "Stainless steel lasts and sears hard. Ceramic-coated pots release grains easily but want gentle utensils."
    },
    {
      "title": "Steam release design",
      "body": "Angled vents, diffuser switches and hands-free release keep hands out of the steam path on every cook."
    }
  ],
  "avoid": "the biggest pot with the most presets, bought for small weeknight batches.",
  "howToUse": "Start with household size and recipe habits, then compare capacity, pot material, published pressure, release design, cleanup and warranty.",
  "foundation": [
    {
      "heading": "Temperature does the cooking",
      "body": "Sealed steam raises the boiling point of water to roughly 240\u00b0F to 250\u00b0F at high pressure. That hotter environment, not squeezing, is why beans and roasts cook fast."
    },
    {
      "heading": "Cooking yes, canning no",
      "body": "The National Center for Home Food Preservation does not recommend USDA canning processes in electric multi-cookers. Low-acid canning belongs in a stovetop pressure canner."
    },
    {
      "heading": "Fill lines are safety lines",
      "body": "Most manuals cap pressure cooking at two-thirds full, and half full for foamy foods like beans and grains. Headroom keeps foam out of the valve."
    },
    {
      "heading": "Thin liquid makes the steam",
      "body": "Water and broth count toward the liquid minimum; thick sauces alone do not. Too little thin liquid is the usual cause of burn warnings."
    }
  ]
},
{
  "slug": "knife-sharpeners",
  "name": "Knife Sharpeners",
  "shortName": "Knife sharpeners",
  "eyebrow": "Match the angle to the block",
  "description": "Electric knife sharpeners compared by edge angle, stage design, abrasive, stated serrated support, size, cleanup and stated warranty.",
  "promise": "Know your knife block before you choose a sharpener.",
  "image": "https://cdn.shopify.com/s/files/1/0064/4877/5232/files/p2spt0ilgf7olincz6p5.jpg?v=1737565274",
  "imageAlt": "Chef'sChoice 15XV electric knife sharpener",
  "featuredModel": "Chef'sChoice 15XV",
  "featuredAsin": "B0018RSEMU",
  "lookFor": [
    {
      "title": "Edge angle match",
      "body": "15-degree-class edges slice finer; 20-degree-class edges are tougher. Mixed blocks need selectable angles or a deliberate conversion."
    },
    {
      "title": "Stated knife support",
      "body": "Straight, serrated, ceramic and scissors are separate questions. Only explicit maker or manual support counts."
    },
    {
      "title": "Finishing stage",
      "body": "Stropping and honing stages polish the edge and remove the burr. Coarse grinding alone is not a finished edge."
    }
  ],
  "avoid": "the most stages or the lowest price, bought without checking which angle it puts on your knives.",
  "howToUse": "Start with your knife block: angles, serrated blades and specialty knives. Then compare stages, abrasive, size, cleanup and warranty.",
  "foundation": [
    {
      "heading": "Angles are per side",
      "body": "A 15-degree or 20-degree sharpener shapes each face of the edge at that angle. Finer edges slice with less effort; wider edges tolerate rougher use."
    },
    {
      "heading": "Honing is not sharpening",
      "body": "Honing realigns a rolled edge and removes little or no steel. Sharpening removes metal to form a fresh edge, so it belongs on a slower schedule."
    },
    {
      "heading": "Stages can be alternatives",
      "body": "On dual-angle machines, diamond stages serve different knives. Running every stage in a row can convert an edge you wanted to keep."
    },
    {
      "heading": "Specialty blades need permission",
      "body": "Ceramic knives, scissors and single-bevel blades do not belong in a guided slot unless the exact manual explicitly allows them."
    }
  ]
},
{
  "slug": "water-filter-pitchers",
  "name": "Water Filter Pitchers",
  "shortName": "Water filter pitchers",
  "eyebrow": "Match the filter to your water",
  "description": "Water filter pitchers compared by exact filter, certified lead and PFAS claims, filter life, cost per gallon, capacity and fridge fit.",
  "promise": "Name your contaminant before you choose a pitcher.",
  "image": "https://m.media-amazon.com/images/I/61SevTh-ClL.jpg",
  "imageAlt": "Brita Large 10-Cup Pitcher with Elite Filter",
  "featuredModel": "Brita Large 10-Cup with Elite Filter",
  "featuredAsin": "B0B3GK9RW6",
  "lookFor": [
    {
      "title": "Exact filter certification",
      "body": "Claims belong to a filter model in a named pitcher. Basic and upgraded filters fit the same body and carry very different claims."
    },
    {
      "title": "Filter life and cost per gallon",
      "body": "Rated gallons decide running cost. Divide replacement filter price by rated gallons before comparing brands."
    },
    {
      "title": "Safety limits",
      "body": "Pitchers suit microbiologically safe water only. Low TDS is not proof of safety, and boil-water notices override filter claims."
    }
  ],
  "avoid": "the biggest contaminant count on the box, bought without checking which exact filter carries the claim.",
  "howToUse": "Start with your local water report and named contaminant. Then compare exact filter certification, rated gallons, cost per gallon and fridge fit.",
  "foundation": [
    {
      "heading": "Standards cover different jobs",
      "body": "NSF/ANSI 42 covers aesthetic effects like chlorine, 53 covers named health contaminants, and 401 covers incidental compounds including microplastics."
    },
    {
      "heading": "Total PFAS names a mixture",
      "body": "A total PFAS claim tests a named set of compounds. Read the footnote to see which PFAS chemicals were actually included."
    },
    {
      "heading": "TDS is not safety",
      "body": "A TDS meter measures dissolved solids only. It cannot detect lead, PFAS or microbes, so a low reading never proves water is safe."
    },
    {
      "heading": "Pitchers do not disinfect",
      "body": "Gravity pitchers filter already-safe water. Microbiologically unsafe water needs disinfection guidance before any pitcher enters the plan."
    }
  ]
},
{
  "slug": "meat-thermometers",
  "name": "Meat Thermometers",
  "shortName": "Meat thermometers",
  "eyebrow": "Stop guessing doneness",
  "description": "Meat thermometers compared by type, maker-stated accuracy and speed, water resistance, battery design, stated warranty and availability \u2014 instant-read versus wireless leave-in.",
  "promise": "Match the probe to the cook: spot-check fast, or monitor hands-off.",
  "image": "https://cdn.shopify.com/s/files/1/0662/7999/7602/files/ThermoPop-2-thermopop-2-g01.jpg?v=1762382771",
  "imageAlt": "ThermoWorks ThermoPop 2 instant-read meat thermometer",
  "featuredModel": "ThermoWorks ThermoPop 2",
  "featuredAsin": "B0DC8FD41B",
  "lookFor": [
    {
      "title": "Type first",
      "body": "Instant-reads spot-check in seconds; wireless leave-in probes watch roasts and smokers without opening the lid."
    },
    {
      "title": "Maker-stated accuracy",
      "body": "Plus or minus half a degree beats a fancy display. Resolution is not accuracy, and certificates back the claim."
    },
    {
      "title": "Water resistance",
      "body": "Thermometers get splashed and rinsed. IP67 bodies and dishwasher-safe probes survive real kitchens."
    }
  ],
  "avoid": "the cheapest gadget with a tenth-degree display and no stated accuracy behind it.",
  "howToUse": "Start with how you cook \u2014 quick checks or long monitored cooks \u2014 then compare accuracy, speed, water rating, battery and warranty.",
  "foundation": [
    {
      "heading": "Temperature, not color",
      "body": "USDA minimums are 165\u00b0F for poultry, 160\u00b0F for ground meats, and 145\u00b0F for steaks and roasts with a 3-minute rest. Meat color cannot confirm any of those numbers."
    },
    {
      "heading": "Placement decides the reading",
      "body": "The sensing tip belongs in the thickest part, away from bone, fat seams and the pan. Most bad readings are placement errors, not thermometer errors."
    },
    {
      "heading": "Carryover finishes the cook",
      "body": "Meat keeps cooking after it leaves the heat as the hot exterior pushes heat inward. Pull a few degrees early and rest before slicing."
    },
    {
      "heading": "Ice water tells the truth",
      "body": "A correct thermometer reads 32\u00b0F in stirred ice water. That one-minute check verifies accuracy better than any spec sheet."
    }
  ]
},
{
  "slug": "spice-grinders",
  "name": "Spice Grinders",
  "shortName": "Spice grinders",
  "eyebrow": "Fresh blends, no carryover",
  "description": "Electric spice grinders compared by removable-bowl design, stated capacity in grams, blade versus burr use, cleaning, hard-spice limits and stated warranty.",
  "promise": "Match the bowl to your blends \u2014 and keep coffee flavor out of the curry.",
  "image": "https://slimages.macysassets.com/is/image/MCY/products/9/optimized/13386999_fpx.tif",
  "imageAlt": "Cuisinart SG-10 spice and nut grinder",
  "featuredModel": "Cuisinart SG-10",
  "featuredAsin": "B001C2GWTI",
  "lookFor": [
    {
      "title": "Removable bowl",
      "body": "A bowl that lifts out pours cleanly and washes away from the motor. Fixed cups trap powder and odors around the blade."
    },
    {
      "title": "Capacity in grams",
      "body": "Stated spice capacity of 70 to 90 grams covers most home blends. Tiny batches bounce in an oversized bowl."
    },
    {
      "title": "Carryover plan",
      "body": "Two bowls, a dedicated spice grinder or strict washing. Decide before coffee starts tasting like cumin."
    }
  ],
  "avoid": "a fixed-cup grinder shared between coffee and chilies, bought on wattage alone.",
  "howToUse": "Start with whether coffee shares the grinder, then compare bowl design, stated capacity, cleaning, hard-spice limits and warranty.",
  "foundation": [
    {
      "heading": "Whole spices keep, ground spices fade",
      "body": "Grinding exposes far more surface area to air, so aromatics fade faster in the jar. Grind smaller amounts more often for brighter blends."
    },
    {
      "heading": "Blades for spices, burrs for coffee",
      "body": "Blade grinders chop dry spices in an open cup you can wash. Burr grinders are tuned for coffee beans; spice oils coat the burrs and chute."
    },
    {
      "heading": "Pulses protect flavor",
      "body": "Short pulses redistribute pieces toward the blade and limit heat. One long run warms spices and motor together and dulls aroma."
    },
    {
      "heading": "Respect hard-spice limits",
      "body": "Some makers warn against cinnamon, cloves and coconut. Small batches, short pulses and the exact manual decide what belongs in the bowl."
    }
  ]
},
{
  "slug": "sous-vide-cookers",
  "name": "Sous Vide Cookers",
  "shortName": "Sous vide cookers",
  "eyebrow": "Precise baths, edge-to-edge doneness",
  "description": "Sous vide immersion circulators compared by power against bath size, controls on the unit versus app-only, published accuracy and flow, mounting, app costs, cleaning and stated warranty.",
  "promise": "Match the circulator to your vessel and your controls, not the recipe count.",
  "image": "https://anovaculinary.com/cdn/shop/files/Polecat_---rack-of-lamb-07.jpg?v=1676059152&width=1500",
  "imageAlt": "Anova Precision Cooker sous vide bath with rack of lamb",
  "featuredModel": "Anova Precision Cooker 3.0",
  "featuredAsin": "B0BQ9F56WV",
  "lookFor": [
    {
      "title": "Controls on the unit",
      "body": "A screen on the stick means dinner never waits on pairing or accounts. App-only designs trade that for guided features."
    },
    {
      "title": "Power against bath size",
      "body": "800\u2013850W suits a stockpot; 1,000W and up recovers faster in large containers and from frozen."
    },
    {
      "title": "Published accuracy and flow",
      "body": "Some makers publish both figures and some publish neither. Compare what is stated, and mark the rest not stated."
    }
  ],
  "avoid": "an app-only cooker bought by someone who hates phone control, or a tall stick for a shallow pot.",
  "howToUse": "Start with vessel size and control preference, then compare power, published accuracy and flow, mounting, app costs, cleaning and warranty.",
  "foundation": [
    {
      "heading": "Temperature is the recipe",
      "body": "A circulator holds the bath at one precise temperature, so food reaches that doneness edge to edge and cannot overshoot in the bath."
    },
    {
      "heading": "Danger zone discipline",
      "body": "The USDA Food Safety and Inspection Service calls 40\u00b0F to 140\u00b0F the danger zone. Low-temperature cooks rely on tested time-and-temperature pasteurization tables, never improvisation."
    },
    {
      "heading": "Time plus temperature",
      "body": "Pasteurization is not one magic temperature. Lower baths need longer holding times, counted from when the center of the food reaches temperature."
    },
    {
      "heading": "Chill fast or hold hot",
      "body": "Serve promptly, hold at or above 140\u00b0F, or chill the sealed bag quickly in ice water and refrigerate at or below 40\u00b0F."
    }
  ]
},
{
  "slug": "bread-makers",
  "name": "Bread Makers",
  "shortName": "Bread makers",
  "eyebrow": "Fresh loaves, hands-off cycles",
  "description": "Bread makers compared by loaf shape and size, kneading blades and heater placement, gluten-free and dough courses, delay timers, dispensers, cleaning and stated warranty.",
  "promise": "Match the loaf shape and size to your household, not the program count.",
  "image": "https://ak1.ostkcdn.com/images/products/is/images/direct/626707007b2d1e647048226836feb10dbaa10c85/Zojirushi-BB-PDC20BA-Virtuoso-Plus-Breadmaker-2lb.-Bundle.jpg",
  "imageAlt": "Zojirushi Home Bakery Virtuoso Plus breadmaker with course list on the lid",
  "featuredModel": "Zojirushi Home Bakery Virtuoso Plus BB-PDC20BA",
  "featuredAsin": "B07BQ28TQ6",
  "lookFor": [
    {
      "title": "Loaf shape first",
      "body": "Horizontal pans slice like sandwich bread; vertical pans make tall toast loaves. Shape is the one thing you cannot change later."
    },
    {
      "title": "Size you will finish",
      "body": "Two pound capacity suits families; a one pound loaf suits small households that would waste half a big loaf."
    },
    {
      "title": "Delay and dispenser limits",
      "body": "Check which cycles allow delay start, never delay perishable ingredients, and choose a dispenser only for regular add-in loaves."
    }
  ],
  "avoid": "a premium horizontal machine for a tiny counter, or a two pound loaf for a household that throws half of it away.",
  "howToUse": "Start with loaf shape and household size, then compare blades and heaters, programs, delay limits, cleaning, footprint and stated warranty.",
  "foundation": [
    {
      "heading": "One pan, whole cycle",
      "body": "A bread maker mixes, kneads, rises and bakes in the same removable pan, which is why the paddle leaves a small hole in the bottom of the loaf."
    },
    {
      "heading": "Gluten-free is a batter",
      "body": "Gluten-free dough needs different mixing and a single rise. A dedicated course matters, and celiac households must also manage cross-contact."
    },
    {
      "heading": "Delay timers and food safety",
      "body": "Delayed loaves must use shelf-stable ingredients. Milk, eggs and cheese sitting in a warm pan for hours are a food-safety problem."
    },
    {
      "heading": "Ingredients decide loaves",
      "body": "Fresh yeast, flour weighed or spooned and leveled, and salt kept off the yeast on delay starts prevent most failed machine loaves."
    }
  ]
},
{
  "slug": "juicers",
  "name": "Juicers",
  "shortName": "Juicers",
  "eyebrow": "Cold-press greens or centrifugal speed",
  "description": "Juicers compared by cold-press versus centrifugal design, pulp control, feeding and prep, cleaning, noise, size and stated warranty.",
  "promise": "Match the juicer to what you actually juice, not the motor wattage.",
  "image": "https://www.ukjuicers.com/wp-content/uploads/2022/03/Nama-J2-Juicer-in-Black.jpg",
  "imageAlt": "Nama J2 cold press juicer in black with carrots and green apples",
  "featuredModel": "Nama J2",
  "featuredAsin": "B0DSXYQY6S",
  "lookFor": [
    {
      "title": "Type against produce",
      "body": "Leafy greens, celery and herbs favour a slow cold-press auger; apples, carrots and citrus favour a fast centrifugal disc."
    },
    {
      "title": "Pulp and cleaning",
      "body": "Pulp filters, strainers and pressure settings set texture, while dishwasher-safe parts and a rinsed strainer decide daily cleanup."
    },
    {
      "title": "Noise and warranty",
      "body": "Slow augers suit quiet mornings; stated warranty here runs from one year to fifteen years."
    }
  ],
  "avoid": "a centrifugal juicer bought for a daily kale and celery routine, or a tall hopper machine under low cabinets.",
  "howToUse": "Start with what you juice most, then compare pulp control, feeding, cleaning, noise, size and stated warranty.",
  "foundation": [
    {
      "heading": "Two mechanisms",
      "body": "Cold-press augers crush and squeeze at tens of RPM; centrifugal discs shred at thousands of RPM and fling juice through mesh. That single difference drives greens performance, foam and noise."
    },
    {
      "heading": "Pulp is information",
      "body": "Drier pulp generally means more juice in the glass. Filters, strainers and pressure settings also decide how much texture pours with the juice."
    },
    {
      "heading": "Cleanup decides habits",
      "body": "Every juicer has a strainer that needs rinsing before pulp dries. Dishwasher-safe parts help, but immediate rinsing matters most."
    },
    {
      "heading": "Fresh juice is perishable",
      "body": "Refrigerate fresh juice promptly in a sealed container and drink it soon. No home juicer makes juice shelf-stable, and this guide makes no health claims."
    }
  ]
},
{
  "slug": "countertop-dishwashers",
  "name": "Countertop Dishwashers",
  "shortName": "Countertop dishwashers",
  "eyebrow": "Tank or faucet, sized for apartment counters",
  "description": "Countertop dishwashers compared by tank versus faucet supply, place settings against maximum plate size, cabinet clearance, programs, drying method, noise figures and seller quality.",
  "promise": "Match the machine to your faucet and your plates, not the program count.",
  "image": "https://static1.makeuseofimages.com/wordpress/wp-content/uploads/2023/06/comfee-cdc22p2aww-countertop-dishwasher.jpg",
  "imageAlt": "COMFEE CDC22P2AWW countertop dishwasher with Energy Star label",
  "featuredModel": "COMFEE CDC22P2AWW",
  "featuredAsin": "B096RYWSQM",
  "lookFor": [
    {
      "title": "Tank versus faucet",
      "body": "A built-in tank needs no hookup but holds about two place settings. A faucet model holds six and needs standard aerator threads."
    },
    {
      "title": "Plate size ceiling",
      "body": "Six-place models are built around plates up to about 10 inches. Measure your dinner plates before trusting a capacity claim."
    },
    {
      "title": "Clearance and drying",
      "body": "Measure cabinet height, counter depth and door swing. Residual-heat drying leaves plastics damp; rinse aid or auto-open helps."
    }
  ],
  "avoid": "a faucet model bought for a pull-down sprayer, or an inflated reseller listing bought in a hurry.",
  "howToUse": "Start with your faucet type, then plate size and cabinet clearance, then compare programs, drying, noise figures and seller quality.",
  "foundation": [
    {
      "heading": "Water supply decides the family",
      "body": "Faucet models fill themselves and hold six place settings, but occupy the tap and need threaded aerators. Tank models run anywhere near an outlet and drain, with smaller loads."
    },
    {
      "heading": "Place settings have a plate ceiling",
      "body": "Compact capacity is built around a dinner plate of about 10 inches. Oversized plates lean, block spray arms or do not fit, whatever the setting count says."
    },
    {
      "heading": "Drying is the category weakness",
      "body": "Most models dry with residual heat, so plastics stay beaded. Rinse aid, cracking the door open, and auto-open doors are the practical answers."
    },
    {
      "heading": "Seller quality is a specification",
      "body": "Tank picks in this category appear through inflated resellers and out-of-stock listings. Confirm the seller and current price class before ordering any model."
    }
  ]
},
{
  "slug": "mini-fridges",
  "name": "Mini Fridges",
  "shortName": "Mini fridges",
  "eyebrow": "Dorm rules, freezer type, real fit",
  "description": "Mini fridges for dorm rooms compared by freezer type, capacity layout, outside dimensions, stated energy use, noise figures where makers state them, and dorm size and amp rules.",
  "promise": "Match the fridge to your hall rules and freezer needs, not just the cubic feet.",
  "image": "data:image/webp;base64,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",
  "imageAlt": "Midea WHD-113FSS1 two-door mini fridge with separate freezer",
  "featuredModel": "Midea WHD-113FSS1",
  "featuredAsin": "B00MWXSFM8",
  "lookFor": [
    {
      "title": "Dorm rules first",
      "body": "Size caps, amp limits and cord rules can veto a favorite. Read the housing handbook before you shop."
    },
    {
      "title": "Freezer type",
      "body": "A separate freezer door holds frozen meals; a chiller box suits ice and small items, and ice cream can go soft."
    },
    {
      "title": "Height and clearance",
      "body": "Under-desk height, door swing and ventilation clearance decide fit as much as headline capacity."
    }
  ],
  "avoid": "the biggest fridge that fits the photo, bought before checking hall rules, freezer type or door swing.",
  "howToUse": "Start with dorm rules and freezer needs, then compare dimensions, capacity layout, stated energy use, noise and warranty.",
  "foundation": [
    {
      "heading": "Cold targets",
      "body": "The USDA advises a refrigerator at or below 40\u00b0F and a freezer at 0\u00b0F. A fridge thermometer verifies what the dial actually achieves."
    },
    {
      "heading": "Danger zone",
      "body": "Perishable food between 40\u00b0F and 140\u00b0F is in the danger zone; refrigerate leftovers within two hours and eat them within a few days."
    },
    {
      "heading": "Ventilation",
      "body": "Compressors shed heat through the cabinet. Leave the clearance the manual asks for instead of sealing the fridge into a nook."
    },
    {
      "heading": "Manual defrost",
      "body": "Compact fridges build frost that steals space and efficiency. Periodic manual defrosting is normal care, not a defect."
    }
  ]
},
{
  "slug": "electric-hot-pots",
  "name": "Electric Hot Pots",
  "shortName": "Electric hot pots",
  "eyebrow": "Two broths, one table",
  "description": "Electric hot pots compared by capacity against table size, divider design, wattage and boil recovery, coating versus stainless steel, lid and cleanup, cord reach and steam and boil-dry safety.",
  "promise": "Match the pot to your table first, then the broth.",
  "image": "data:image/webp;base64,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",
  "imageAlt": "Aroma ASP-610 dual-sided shabu hot pot with divider and front dial",
  "featuredModel": "Aroma ASP-610 Dual-Sided Shabu Hot Pot",
  "featuredAsin": "B08R125RKP",
  "lookFor": [
    {
      "title": "Capacity against table size",
      "body": "1.5 liters suits one person; 5 quarts divided suits family shabu. A divider splits headline capacity into two fixed halves."
    },
    {
      "title": "Coating versus stainless",
      "body": "Nonstick releases eggs and noodles; stainless has no coating to protect and tolerates metal utensils and dishwashers."
    },
    {
      "title": "Cord reach and cleanup",
      "body": "Check stated cord length, footprint and whether the pot lifts off the base before ordering a family pot."
    }
  ],
  "avoid": "a family pot bought for solo cooking, or any cooker bought before checking dorm or rental rules.",
  "howToUse": "Start with table size, then compare divider, wattage, surface, lid and cleanup, cord reach and safety features.",
  "foundation": [
    {
      "heading": "Size decides first",
      "body": "A solo ramen pot and a family shabu pot solve opposite problems. Buying the wrong size is the most common mistake in this category."
    },
    {
      "heading": "A divider is one appliance",
      "body": "Both broth halves share one heating element and one control, so temperatures cannot differ by side. That suits most meals, where both broths want the same gentle boil."
    },
    {
      "heading": "Steam and boil-dry discipline",
      "body": "Tilt lids away from your face, keep broth topped up during long meals, and never leave a boiling pot unattended. Boil-dry protection is a backup, not a plan."
    },
    {
      "heading": "Rules before purchase",
      "body": "Many dorms and rentals restrict cooking appliances or wattage. Check residence rules before buying, however small the pot."
    }
  ]
},
{
  "slug": "electric-can-openers",
  "name": "Electric Can Openers",
  "shortName": "Electric can openers",
  "eyebrow": "Match the cut to your hands",
  "description": "Electric can openers compared by side cut versus top cut, start effort for weak grip, corded versus cordless storage, can compatibility, cleaning and warranty.",
  "promise": "Choose by cut style first, then hands and counter space.",
  "image": "https://m.media-amazon.com/images/I/61bjVMj6-WL._AC_UF894,1000_QL80_.jpg",
  "imageAlt": "Hamilton Beach Smooth Touch electric can opener 76606AG",
  "featuredModel": "Hamilton Beach Smooth Touch 76606AG",
  "featuredAsin": "B00T4RH8E6",
  "lookFor": [
    {
      "title": "Cut style",
      "body": "Side cut leaves smooth lid and rim edges. Top cut is simpler and cheaper, with a sharper lid to handle carefully."
    },
    {
      "title": "Start effort",
      "body": "One-touch and hands-free designs suit weak grip. Push-down levers need light holding pressure through the cut."
    },
    {
      "title": "Storage and power",
      "body": "Corded models are always ready on the counter. Battery handhelds store in a drawer and need fresh AA cells."
    }
  ],
  "avoid": "buying by brand alone, without checking cut style, can height and where the opener will live.",
  "howToUse": "Start with sharp-lid tolerance and grip strength. Then compare storage, can compatibility, cleaning design and warranty before ordering the exact model.",
  "foundation": [
    {
      "heading": "Side cut keeps the rim",
      "body": "Slicing below the rolled seam leaves smooth edges on lid and can, and the lid can rest back on top as a loose cover."
    },
    {
      "heading": "Top cut shears the lid",
      "body": "Cutting inside the seam leaves a sharper lid edge. Magnetic holders help lift that lid clear of food and fingers."
    },
    {
      "heading": "Batteries decide cordless speed",
      "body": "Fresh alkaline cells keep a handheld motor turning evenly. Weak or mixed batteries slow the cut or stall it halfway."
    },
    {
      "heading": "Dented rims trouble every design",
      "body": "A damaged rim can skip, stall or leave metal slivers. Wipe the rim before pouring and discard cans with damaged seams."
    }
  ]
},
{
  "slug": "waffle-makers",
  "name": "Waffle Makers",
  "shortName": "Waffle makers",
  "eyebrow": "Match the batch to your table",
  "description": "Waffle makers compared by batch size, Belgian versus classic style, plate cleaning, browning control, storage design and warranty.",
  "promise": "Choose by batch size first, then plates and storage.",
  "image": "https://images-na.ssl-images-amazon.com/images/I/71phwf9kRyL._SL1500_.jpg",
  "imageAlt": "Cuisinart Belgian Waffle Maker with Pancake Plates WAF-300NAS",
  "featuredModel": "Cuisinart WAF-300NAS",
  "featuredAsin": "B0FLSJHLD2",
  "lookFor": [
    {
      "title": "Batch size",
      "body": "One mini waffle, one large Belgian, or four at once. Match the machine to the people who eat together."
    },
    {
      "title": "Plate cleaning",
      "body": "Removable plates wash at the sink. Fixed grids are wipe-only and must be cleaned while warm."
    },
    {
      "title": "Storage",
      "body": "Flip, upright and drawer-sized designs save counter space. Measure cabinets before ordering."
    }
  ],
  "avoid": "buying batch size for imaginary guests, without checking plate cleaning and where spare plates will live.",
  "howToUse": "Start with how many people eat together. Then compare plate cleaning, browning control, storage design and warranty before ordering the exact model.",
  "foundation": [
    {
      "heading": "Belgian pockets hold toppings",
      "body": "Deep square pockets catch syrup and melted butter instead of shedding them, which is the Belgian style in one sentence."
    },
    {
      "heading": "Batter expands while cooking",
      "body": "Steam forms inside the iron and batter grows. A grid that looks perfectly filled can still overflow."
    },
    {
      "heading": "Coatings hate metal utensils",
      "body": "One scratch in nonstick becomes the spot where every future waffle sticks. Use silicone, wood or nylon tools."
    },
    {
      "heading": "Batch size is about hot food",
      "body": "Cooking in turns sounds fine until the first waffle goes cold. Four-at-once machines keep a family eating together."
    }
  ]
},
{
  "slug": "milk-frothers",
  "name": "Milk Frothers",
  "shortName": "Milk frothers",
  "eyebrow": "Match the jug to your drinks",
  "description": "Electric milk frothers compared by foam capacity, hot milk capacity, cold foam, temperature control, cleaning design and warranty.",
  "promise": "Choose by drinks per cycle first, then cleaning and control.",
  "image": "https://m.media-amazon.com/images/I/61ocYSTduVL.jpg",
  "imageAlt": "Nespresso Aeroccino 4 electric milk frother",
  "featuredModel": "Nespresso Aeroccino 4",
  "featuredAsin": "B0BBH5B7MD",
  "lookFor": [
    {
      "title": "Foam capacity",
      "body": "The most milk you should froth at once. Foam expands, so this number is smaller than heating capacity."
    },
    {
      "title": "Cleaning",
      "body": "Dishwasher-safe jug parts beat wipe-only interiors. Bases never go in water."
    },
    {
      "title": "Temperature control",
      "body": "Presets choose foam style. A dial chooses exact drinking temperature."
    }
  ],
  "avoid": "reading only the largest capacity number, without checking foam capacity and which parts are dishwasher safe.",
  "howToUse": "Start with how many drinks you make together. Then compare foam capacity, cold foam, temperature control, cleaning design and warranty before ordering the exact model.",
  "foundation": [
    {
      "heading": "Foam needs headroom",
      "body": "Foam expands as air folds in, which is why frothing capacity is always smaller than heating capacity."
    },
    {
      "heading": "Cold milk froths best",
      "body": "Fridge-cold milk holds foam far better than warm milk. Start cold every cycle, dairy or plant."
    },
    {
      "heading": "Barista plant milks hold foam",
      "body": "Barista blends are formulated to foam. Regular plant milks often make thin, collapsing bubbles."
    },
    {
      "heading": "Milk residue sets fast",
      "body": "Protein bakes onto hot jug surfaces quickly. Rinse promptly or choose dishwasher-safe parts."
    }
  ]
}
];

export const products: Product[] = [
  {
    id: "cosori-turboblaze",
    asin: "B0C33CHG99",
    name: "COSORI TurboBlaze 6-Qt",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/81R9sA3IyBL._AC_SL1500_.jpg",
    imageAlt: "COSORI TurboBlaze 6-Qt product photo",
    capacity: "6 qt",
    power: "DC motor, 9 functions",
    format: "Single square basket",
    bestFor: "Most two-to-four-person households that want a capable, compact all-rounder.",
    skipIf: "You need two foods to run at different temperatures at the same time.",
    features: ["Wide square basket", "90–450°F range", "Dishwasher-safe basket and plate"],
    cons: ["Only one cooking zone", "The six-quart body is more appliance than most solo cooks need"],
    buyUrl: "https://www.amazon.com/dp/B0C33CHG99?tag=countercrav0a-20",
    sourceUrl: "https://cosori.com/products/turboblaze-air-fryer",
    sourceName: "COSORI",
  },
  {
    id: "ninja-af141",
    asin: "B0CSZ7WBYW",
    name: "Ninja Air Fryer Pro AF141",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/71jfzcXideL._AC_SL1500_.jpg",
    imageAlt: "Ninja Air Fryer Pro AF141 product photo",
    capacity: "5 qt",
    power: "4 cooking functions",
    format: "Compact single basket",
    bestFor: "One or two people who want simple controls and useful everyday capacity.",
    skipIf: "You regularly batch-cook family meals or need a viewing window.",
    features: ["Air fry, roast, reheat and dehydrate", "Compact footprint", "Dishwasher-safe parts"],
    cons: ["No viewing window", "Five quarts can require a second batch for family meals"],
    buyUrl: "https://www.amazon.com/dp/B0CSZ7WBYW?tag=countercrav0a-20",
    sourceUrl:
      "https://www.ninjakitchen.com/products/ninja-air-fryer-pro-4-in-1-zidAF141",
    sourceName: "SharkNinja",
  },
  {
    id: "instant-vortex-plus",
    asin: "B096N3FTZP",
    name: "Instant Vortex Plus 6QT ClearCook",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/71QM4TEKo8L._AC_SL1500_.jpg",
    imageAlt: "Instant Vortex Plus 6QT ClearCook product photo",
    capacity: "6 qt",
    power: "6-in-1 functionality",
    format: "Single basket with window",
    bestFor: "Cooks who like to check browning without repeatedly opening the drawer.",
    skipIf: "You prefer the simplest possible controls or do not want to maintain a window.",
    features: ["ClearCook window", "Internal light", "Six cooking functions"],
    cons: ["Window and light area need extra wiping", "Still limited to one temperature zone"],
    buyUrl: "https://www.amazon.com/dp/B096N3FTZP?tag=countercrav0a-20",
    sourceUrl:
      "https://instantpot.com/products/instant-pot-vortex-plus-6qt-clearcook-air-fryer",
    sourceName: "Instant Pot",
  },
  {
    id: "ninja-dz401",
    asin: "B096X9LGJ1",
    name: "Ninja Foodi DZ401 10-Qt DualZone XL",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/61A3ePViuoL._AC_SL1500_.jpg",
    imageAlt: "Ninja Foodi DZ401 10-Qt DualZone XL product photo",
    capacity: "10 qt",
    power: "6 functions",
    format: "Two independent 5-qt baskets",
    bestFor: "Families that regularly cook a main and side with different settings.",
    skipIf: "Counter width is tight or you often need one uninterrupted cooking area.",
    features: ["Smart Finish", "Match Cook", "Two independent zones"],
    cons: ["Wide countertop footprint", "Each individual basket is narrower than one large open drawer"],
    buyUrl: "https://www.amazon.com/dp/B096X9LGJ1?tag=countercrav0a-20",
    sourceUrl:
      "https://www.ninjakitchen.com/products/ninja-foodi-6-in-1-10-qt.-xl-2-basket-air-fryer-with-dualzone-technology-zidDZ401",
    sourceName: "SharkNinja",
  },
  {
    id: "ninja-doublestack",
    asin: "B0CZS6SS3Y",
    name: "Ninja DoubleStack XL SL401",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/61lLbrNYWmL._AC_SL1500_.jpg",
    imageAlt: "Ninja DoubleStack XL SL401 product photo",
    capacity: "10 qt",
    power: "6 functions",
    format: "Vertically stacked dual baskets",
    bestFor: "A large household with limited counter width but enough cabinet clearance.",
    skipIf: "Your counter has low upper cabinets or you prefer side-by-side access.",
    features: ["Two stacked baskets", "Multi-level racks", "Narrower counter footprint"],
    cons: ["Tall body needs generous cabinet clearance", "Stacked access feels less direct than side-by-side drawers"],
    buyUrl: "https://www.amazon.com/dp/B0CZS6SS3Y?tag=countercrav0a-20",
    sourceUrl:
      "https://www.ninjakitchen.com/products/ninja-doublestack-xl-2-basket-multi-rack-air-fryer-zidSL401",
    sourceName: "SharkNinja",
  },
  {
    id: "ninja-crispi",
    asin: "B0DDDD8WD6",
    name: "Ninja Crispi 4-in-1 Glass Air Fryer",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/71PlYM0-WIL._AC_SL1500_.jpg",
    imageAlt: "Ninja Crispi 4-in-1 Glass Air Fryer product photo",
    capacity: "4-qt and 6-cup glass containers",
    power: "1500W class",
    format: "Portable glass-container system",
    bestFor: "People who value visible cooking, glass food contact and storage-friendly containers.",
    skipIf: "You want a conventional drawer workflow or large one-batch capacity.",
    features: ["Two glass container sizes", "Air fry, roast, recrisp and keep warm", "Portable PowerPod"],
    cons: ["Smaller practical batch than a large drawer fryer", "Glass vessels are heavier and need careful handling"],
    buyUrl: "https://www.amazon.com/dp/B0DDDD8WD6?tag=countercrav0a-20",
    sourceUrl:
      "https://www.ninjakitchen.com/products/ninja-crispi-4-in-1-portable-glass-air-fryer-cooking-system-zidFN101GY",
    sourceName: "SharkNinja",
  },
  {
    id: "ninja-bn701",
    asin: "B0855B5Z6F",
    name: "Ninja Professional Plus BN701",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71RbmccXCUL._AC_SL1500_.jpg",
    imageAlt: "Ninja Professional Plus BN701 product photo",
    capacity: "72-oz pitcher (64-oz max liquid)",
    power: "1400 peak watts",
    format: "Full-size pitcher",
    bestFor: "Family smoothies, frozen drinks and high-volume blending at a midrange price.",
    skipIf: "You want a quiet machine, tiny batches or a travel-cup-first workflow.",
    features: ["Three Auto-iQ programs", "Large Total Crushing pitcher", "Dishwasher-safe removable parts"],
    cons: ["Loud at full speed", "Large pitcher is inefficient for very small batches"],
    buyUrl: "https://www.amazon.com/dp/B0855B5Z6F?tag=countercrav0a-20",
    sourceUrl:
      "https://www.ninjakitchen.com/products/ninja-professional-plus-blender-with-auto-iq-zidBN701",
    sourceName: "SharkNinja",
  },
  {
    id: "vitamix-vx1",
    asin: "B0G6FR8V9Y",
    name: "Vitamix VX1 64-oz",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71UqIuYX+HL._AC_SL1500_.jpg",
    imageAlt: "Vitamix VX1 64-oz product photo",
    capacity: "64-oz container",
    power: "Professional-grade motor",
    format: "Full-size pitcher",
    bestFor: "Frequent blending where silky textures, manual control and longevity justify the spend.",
    skipIf: "Your cabinets are low, your budget is tight or you blend only occasionally.",
    features: ["64-oz container for family batches", "Variable speed control", "Professional-grade motor"],
    cons: ["Premium purchase price", "Tall container may not clear low cabinets"],
    buyUrl: "https://www.amazon.com/dp/B0G6FR8V9Y?tag=countercrav0a-20",
    sourceUrl: "https://www.vitamix.com/us/en_us/shop/blenders",
    sourceName: "Vitamix",
  },
  {
    id: "hamilton-power-elite",
    asin: "B00EI7DPI0",
    name: "Hamilton Beach Power Elite 58148",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71LfIHdXwOL._AC_SL1500_.jpg",
    imageAlt: "Hamilton Beach Power Elite 58148 product photo",
    capacity: "40-oz glass jar",
    power: "700 peak watts",
    format: "Budget full-size glass jar",
    bestFor: "Occasional basic smoothies, shakes and sauces at the lowest sensible spend.",
    skipIf: "You blend hard frozen fruit every day or expect premium-level seed texture.",
    features: ["Wave~Action circulation", "Glass jar", "12 functions through simple buttons"],
    cons: ["Less refined on fibrous greens and seeds", "Heavy glass jar is less convenient for some users"],
    buyUrl: "https://www.amazon.com/dp/B00EI7DPI0?tag=countercrav0a-20",
    sourceUrl: "https://hamiltonbeach.com/power-elite-blender-58148",
    sourceName: "Hamilton Beach",
  },
  {
    id: "oster-pro-1200",
    asin: "B00XHXN54K",
    name: "Oster Pro 1200",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/719Tg+tMdlL._AC_SL1500_.jpg",
    imageAlt: "Oster Pro 1200 product photo",
    capacity: "6-cup glass jar + personal cup",
    power: "1200 peak watts",
    format: "Hybrid pitcher and to-go system",
    bestFor: "Value seekers who want glass, presets and an occasional personal cup in one package.",
    skipIf: "You need premium green-smoothie texture or very quiet operation.",
    features: ["Glass pitcher", "To-go cup", "Preset and manual speed controls"],
    cons: ["More parts to store than a basic pitcher blender", "Texture is not as consistently fine as premium machines"],
    buyUrl: "https://www.amazon.com/dp/B00XHXN54K?tag=countercrav0a-20",
    sourceUrl: "https://www.oster.com/blenders/",
    sourceName: "Oster",
  },
  {
    id: "ninja-bn801",
    asin: "B08559K7CN",
    name: "Ninja Professional Plus Kitchen System BN801",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/81sjJMsIhOL._AC_SL1500_.jpg",
    imageAlt: "Ninja Professional Plus Kitchen System BN801 product photo",
    capacity: "72-oz pitcher + 8-cup processor bowl",
    power: "1400 peak watts",
    format: "Blender, processor and personal cups",
    bestFor: "A kitchen that needs frozen drinks, chopping and dough from one motor base.",
    skipIf: "You dislike storing attachments or already own a capable food processor.",
    features: ["Five Auto-iQ programs", "Processor and dough blades", "Two single-serve cups"],
    cons: ["Large attachment set needs substantial storage", "More cleanup steps than a single-purpose blender"],
    buyUrl: "https://www.amazon.com/dp/B08559K7CN?tag=countercrav0a-20",
    sourceUrl:
      "https://www.ninjakitchen.com/products/ninja-professional-plus-kitchen-system-with-auto-iq-zidBN801",
    sourceName: "SharkNinja",
  },
  {
    id: "ninja-blast",
    asin: "B0C2FF74J6",
    name: "Ninja Blast Portable BC151",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71mq2bihOPL._AC_SL1500_.jpg",
    imageAlt: "Ninja Blast Portable BC151 product photo",
    capacity: "18-oz vessel",
    power: "Rechargeable cordless motor",
    format: "Cordless portable blender",
    bestFor: "Shakes and smoothies away from an outlet: commutes, gym bags and travel.",
    skipIf: "You mostly blend at home or need real ice-crushing power.",
    features: ["Cordless, USB rechargeable", "18-oz drink-from vessel", "Fits in a bag or cup holder"],
    cons: ["Not built for dense frozen loads", "One drink per cycle, then recharge or rinse"],
    buyUrl: "https://www.amazon.com/dp/B0C2FF74J6?tag=countercrav0a-20",
    sourceUrl: "https://www.ninjakitchen.com/products/ninja-blast-portable-blender-zidBC151",
    sourceName: "SharkNinja",
  },
  {
    id: "ninja-blast-max",
    asin: "B0DB6KW9SQ",
    name: "Ninja Blast Max BC251",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71Gll2KaQfL._AC_SL1500_.jpg",
    imageAlt: "Ninja Blast Max BC251 product photo",
    capacity: "22 oz",
    power: "Rechargeable cordless motor",
    format: "Detachable Twist & Go vessel",
    bestFor: "Gym, office and travel users who want a lighter cup after blending.",
    skipIf: "You expect countertop-blender performance from dense frozen recipes.",
    features: ["Three Auto-iQ programs", "Detachable motor base", "Dedicated power button"],
    cons: ["Dense frozen blends may need smaller pieces and more liquid", "Battery state adds another thing to manage"],
    buyUrl: "https://www.amazon.com/dp/B0DB6KW9SQ?tag=countercrav0a-20",
    sourceUrl:
      "https://www.ninjakitchen.com/products/ninja-blast-max-cordless-portable-blender-cool-grey-zidBC251GY",
    sourceName: "SharkNinja",
  },
  {
    id: "braun-multiquick-7",
    asin: "B085FRKBMF",
    name: "Braun MultiQuick 7 MQ7045X",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71Ch0rJRJdL._AC_SL1500_.jpg",
    imageAlt: "Braun MultiQuick 7 MQ7045X product photo",
    capacity: "In-pot blending + attachments",
    power: "1000W class (market dependent)",
    format: "Immersion blender system",
    bestFor: "Soup and sauce cooks who want strong in-pot control and useful attachments.",
    skipIf: "You mainly make ice-heavy smoothies or want one-button operation.",
    features: ["ActiveBlade shaft", "Pressure-sensitive speed control", "Whisk and chopper attachments"],
    cons: ["Trigger response has a learning curve", "Attachment bundle occupies more storage than a basic stick blender"],
    buyUrl: "https://www.amazon.com/dp/B085FRKBMF?tag=countercrav0a-20",
    sourceUrl: "https://www.braunhousehold.com/en/e/food-preparation/hand-blenders/multiquick-7",
    sourceName: "Braun",
  },
  {
    id: "breville-control-grip",
    asin: "B004RF7QJW",
    name: "Breville Control Grip BSB510",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/517Xqs1EbRL._AC_SL1500_.jpg",
    imageAlt: "Breville Control Grip BSB510 product photo",
    capacity: "In-pot blending + 42-oz jug",
    power: "15-speed control",
    format: "Ergonomic immersion blender set",
    bestFor: "Cooks who value low suction, grip comfort and gradual texture control.",
    skipIf: "You need the smallest storage footprint or the lowest price.",
    features: ["Bell-shaped anti-suction base", "Ergonomic trigger grip", "Whisk and chopping bowl"],
    cons: ["Costs more than basic immersion models", "Multiple accessories take extra storage and washing"],
    buyUrl: "https://www.amazon.com/dp/B004RF7QJW?tag=countercrav0a-20",
    sourceUrl: "https://www.breville.com/en-us/product/bsb510",
    sourceName: "Breville",
  },
  {
    id: "ninja-af101",
    asin: "B07FDJMC9Q",
    name: "Ninja AF101 4-Qt Air Fryer",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/71+8uTMDRFL._AC_SL1500_.jpg",
    imageAlt: "Ninja AF101 4-Qt Air Fryer product photo",
    capacity: "4 qt",
    power: "1550 watts",
    format: "Compact round single basket",
    bestFor: "Solo cooks and couples who want a proven compact drawer with physical controls.",
    skipIf: "You regularly cook broad foods such as several fillets or a full family side in one layer.",
    features: ["Four-quart basket", "Air fry, roast, reheat and dehydrate", "Simple physical controls"],
    cons: ["Round basket offers less usable floor than a square basket", "Can require a second batch for more than two portions"],
    buyUrl: "https://www.amazon.com/dp/B07FDJMC9Q?tag=countercrav0a-20",
    sourceUrl: "https://support.ninjakitchen.com/hc/en-us/articles/4403114149010-AF100-Series-Ninja-Air-Fryer-FAQs",
    sourceName: "SharkNinja support",
  },
  {
    id: "ninja-dz550",
    asin: "B0B15Q3HCQ",
    name: "Ninja Foodi Smart XL DZ550",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/61FrvAw250L._AC_SL1500_.jpg",
    imageAlt: "Ninja Foodi Smart XL DZ550 product photo",
    capacity: "10 qt",
    power: "1690 watts, 6 functions",
    format: "Two independent five-quart baskets",
    bestFor: "Families that want dual-zone timing plus a probe-guided doneness option.",
    skipIf: "You will not use the thermometer or cannot spare the wide counter area.",
    features: ["Integrated Foodi Smart Thermometer", "Smart Finish and Match Cook", "Two independent zones"],
    cons: ["Large and wide on the counter", "Extra probe and controls add cost and cleanup"],
    buyUrl: "https://www.amazon.com/dp/B0B15Q3HCQ?tag=countercrav0a-20",
    sourceUrl: "https://www.ninjakitchen.com/products/ninja-foodi-6-in-1-smart-10-qt.-2-basket-air-fryer-zidDZ550",
    sourceName: "SharkNinja",
  },
  {
    id: "chefman-turbofry-8qt",
    asin: "B08DKYBTPH",
    name: "Chefman TurboFry 8-Qt",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/71VzGtbzyFL._AC_SL1500_.jpg",
    imageAlt: "Chefman TurboFry 8-Qt product photo",
    capacity: "8 qt",
    power: "1700 watts",
    format: "Large single square basket",
    bestFor: "Budget-minded families that prefer one open basket over two smaller zones.",
    skipIf: "You need independent temperatures for a main and side.",
    features: ["Large single-basket floor", "Digital touch controls", "Shake reminder"],
    cons: ["One temperature zone only", "Large drawer and basket take more sink and storage space"],
    buyUrl: "https://www.amazon.com/dp/B08DKYBTPH?tag=countercrav0a-20",
    sourceUrl: "https://chefman.com/collections/air-fryers",
    sourceName: "Chefman",
  },
  {
    id: "cuisinart-air200",
    asin: "B0BYF8PT3L",
    name: "Cuisinart AIR-200 6-Qt Air Fryer",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/71eNUemGxvL._AC_SL1500_.jpg",
    imageAlt: "Cuisinart AIR-200 6-Qt Air Fryer product photo",
    capacity: "6 qt",
    power: "Five cooking functions",
    format: "Single basket with front window",
    bestFor: "Shoppers who want a mid-size windowed drawer from a familiar kitchen brand.",
    skipIf: "You prefer two zones or do not want another viewing window to wipe.",
    features: ["Viewing window", "Five cooking functions", "Square six-quart basket"],
    cons: ["One cooking zone", "Window area can show grease more readily than an opaque drawer"],
    buyUrl: "https://www.amazon.com/dp/B0BYF8PT3L?tag=countercrav0a-20",
    sourceUrl: "https://www.cuisinart.com/6-qt-air-fryer/AIR-200NAS.html",
    sourceName: "Cuisinart",
  },
  {
    id: "typhur-dome",
    asin: "B0CKP6Y6KB",
    name: "Typhur Dome 2",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/6154mct-b7L._AC_SL1500_.jpg",
    imageAlt: "Typhur Dome 2 product photo",
    capacity: "5.6 qt class",
    power: "Dual-heating system",
    format: "Extra-wide single basket",
    bestFor: "Buyers who value a broad cooking floor and connected controls over a low price.",
    skipIf: "You have a shallow counter or will not use app-connected features.",
    features: ["Broad basket floor", "Top and bottom heating", "Self-cleaning program"],
    cons: ["Premium price", "Unusually deep, wide body needs careful counter measurement"],
    buyUrl: "https://www.amazon.com/dp/B0CKP6Y6KB?tag=countercrav0a-20",
    sourceUrl: "https://www.typhur.com/collections/air-fryers",
    sourceName: "Typhur",
  },
  {
    id: "gourmia-8qt",
    asin: "B09MR7QWKZ",
    name: "Gourmia 8-Qt Digital Air Fryer",
    category: "air-fryers",
    image: "https://m.media-amazon.com/images/I/7118aDcIa3L._AC_SL1500_.jpg",
    imageAlt: "Gourmia 8-Qt Digital Air Fryer product photo",
    capacity: "8 qt",
    power: "Large digital drawer system",
    format: "Large single basket",
    bestFor: "Large-batch value shoppers who prefer one roomy drawer.",
    skipIf: "You need two temperatures at once or have a very small sink.",
    features: ["Eight-quart capacity", "Digital guided controls", "Single open cooking zone"],
    cons: ["Large basket is bulky to wash", "Preset-heavy panel is less direct than simple dials"],
    buyUrl: "https://www.amazon.com/dp/B09MR7QWKZ?tag=countercrav0a-20",
    sourceUrl: "https://www.gourmia.com/air-fryers",
    sourceName: "Gourmia",
  },
  {
    id: "ninja-bl610",
    asin: "B00NGV4506",
    name: "Ninja Professional BL610",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/61DvtaqAWML._AC_SL1500_.jpg",
    imageAlt: "Ninja Professional BL610 product photo",
    capacity: "72-oz pitcher",
    power: "1000 watts",
    format: "Simple full-size pitcher",
    bestFor: "Large frozen drinks on a budget when presets and personal cups are unnecessary.",
    skipIf: "You need very fine green-smoothie texture or frequent tiny batches.",
    features: ["Large pitcher", "Straightforward speed buttons", "Total Crushing blade stack"],
    cons: ["No automatic programs", "Tall blade stack requires careful handling and cleaning"],
    buyUrl: "https://www.amazon.com/dp/B00NGV4506?tag=countercrav0a-20",
    sourceUrl: "https://support.ninjakitchen.com/hc/en-us/articles/4402154865938-BL610-Series-Ninja-Professional-Blender-Owner-s-Guide",
    sourceName: "SharkNinja support",
  },
  {
    id: "vitamix-e310",
    asin: "B0758JHZM3",
    name: "Vitamix Explorian E310",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71lMUuj9RtL._AC_SL1500_.jpg",
    imageAlt: "Vitamix Explorian E310 product photo",
    capacity: "48 oz",
    power: "2 HP class motor",
    format: "Compact full-size pitcher with tamper",
    bestFor: "Smaller households that want premium manual blending in a lower-profile jar.",
    skipIf: "You want automatic programs, personal cups or a budget machine.",
    features: ["Ten variable speeds", "Pulse control", "48-ounce container and mini tamper"],
    cons: ["Premium cost with no presets", "Still too large for a true single-serve routine"],
    buyUrl: "https://www.amazon.com/dp/B0758JHZM3?tag=countercrav0a-20",
    sourceUrl: "https://www.vitamix.com/us/en_us/products/e310",
    sourceName: "Vitamix",
  },
  {
    id: "ninja-tb401",
    asin: "B0CDDFH2MZ",
    name: "Ninja Detect Kitchen System TB401",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71EeP5yuaEL._AC_SL1500_.jpg",
    imageAlt: "Ninja Detect Kitchen System TB401 product photo",
    capacity: "Pitcher + 8-cup processor + personal cup",
    power: "1800 peak watts",
    format: "Blender and processor system",
    bestFor: "Busy kitchens that want automatic load sensing plus slicing, shredding and chopping.",
    skipIf: "You already own a processor or want a small, simple blender base.",
    features: ["BlendSense automatic adjustment", "Eight-cup processing bowl", "Slicing and shredding disc"],
    cons: ["One of the largest attachment bundles", "Complex system takes longer to wash and put away"],
    buyUrl: "https://www.amazon.com/dp/B0CDDFH2MZ?tag=countercrav0a-20",
    sourceUrl: "https://www.ninjakitchen.com/products/ninja-detect-kitchen-system-power-blender-plus-processor-pro-with-blendsense-technology-zidTB401",
    sourceName: "SharkNinja",
  },
  {
    id: "ninja-ss401",
    asin: "B098RCQVRB",
    name: "Ninja Foodi Power Blender Ultimate System SS401",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/71Jg6VdIoPL._AC_SL1500_.jpg",
    imageAlt: "Ninja Foodi Power Blender Ultimate System SS401 product photo",
    capacity: "Pitcher + processor bowl + nutrient cup",
    power: "High-power kitchen system",
    format: "Multi-vessel blender and processor",
    bestFor: "Smoothie bowls, spreads, drinks and processor jobs from one platform.",
    skipIf: "Storage is scarce or you prefer the newest automatic sensing system.",
    features: ["Seven Auto-iQ programs", "Smoothie-bowl maker", "Processing and dough tools"],
    cons: ["Many parts and blades to store", "Older platform may have more variable availability"],
    buyUrl: "https://www.amazon.com/dp/B098RCQVRB?tag=countercrav0a-20",
    sourceUrl: "https://www.ninjakitchen.com/products/ninja-foodi-power-blender-ultimate-system-zidSS401",
    sourceName: "SharkNinja",
  },
  {
    id: "cuisinart-smart-stick",
    asin: "B07BKLQR7R",
    name: "Cuisinart Smart Stick CSB-175",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/4107fE44g8L._AC_SL1500_.jpg",
    imageAlt: "Cuisinart Smart Stick CSB-175 product photo",
    capacity: "In-pot blending shaft",
    power: "300 watts",
    format: "Basic two-speed immersion blender",
    bestFor: "Occasional soup and sauce cooks who want a simple, low-cost stick blender.",
    skipIf: "You want attachments, many speed steps or heavy-duty dense blending.",
    features: ["Two speeds", "Removable stainless shaft", "Compact storage"],
    cons: ["Limited speed control", "No whisk or chopper in the basic package"],
    buyUrl: "https://www.amazon.com/dp/B07BKLQR7R?tag=countercrav0a-20",
    sourceUrl: "https://www.cuisinart.com/smart-stick-two-speed-hand-blender/CSB-175SVP1.html",
    sourceName: "Cuisinart",
  },
  {
    id: "vitamix-immersion",
    asin: "B08DDJMBZM",
    name: "Vitamix 5-Speed Immersion Blender",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/51YSMhNCzFL._AC_SL1500_.jpg",
    imageAlt: "Vitamix 5-Speed Immersion Blender product photo",
    capacity: "In-pot blending shaft",
    power: "625 watts",
    format: "Five-speed corded immersion blender",
    bestFor: "Frequent soup makers who want a powerful premium stick with granular speed control.",
    skipIf: "You want a lightweight handle, included whisk or budget price.",
    features: ["Five speed levels", "Four-pronged blade", "Protective bell guard"],
    cons: ["Heavier and more expensive than basic hand blenders", "Basic package is light on accessories"],
    buyUrl: "https://www.amazon.com/dp/B08DDJMBZM?tag=countercrav0a-20",
    sourceUrl: "https://www.vitamix.com/us/en_us/shop/immersion-blending/5-speed-immersion-blender",
    sourceName: "Vitamix",
  },
  {
    id: "nutribullet-ultra",
    asin: "B0CBWD3PN7",
    name: "nutribullet Ultra",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/51C0+LNgbpL._AC_SL1500_.jpg",
    imageAlt: "nutribullet Ultra product photo",
    capacity: "Personal blending cups",
    power: "1200 watts",
    format: "Premium personal blender system",
    bestFor: "Daily single servings that need more power and control than a basic twist-to-blend model.",
    skipIf: "You need a family pitcher, hot-liquid workflow or the lowest possible price.",
    features: ["1200-watt motor", "Automatic smoothie cycle", "Dedicated pulse control"],
    cons: ["Costs more than basic personal blenders", "Personal cups cannot replace a large pitcher"],
    buyUrl: "https://www.amazon.com/dp/B0CBWD3PN7?tag=countercrav0a-20",
    sourceUrl: "https://www.nutribullet.com/shop/blenders/nutribullet-ultra/",
    sourceName: "nutribullet",
  },
  {
    id: "magic-bullet",
    asin: "B012T634SM",
    name: "Original magic bullet",
    category: "blenders",
    image: "https://m.media-amazon.com/images/I/61w2Tj7r0BL._AC_SL1500_.jpg",
    imageAlt: "Original magic bullet product photo",
    capacity: "12-, 18- and 20-oz cups",
    power: "250 watts",
    format: "Compact twist-to-blend personal system",
    bestFor: "Soft-fruit shakes, small sauces and simple prep in a very small footprint.",
    skipIf: "Frozen fruit, ice or fibrous greens are central to the daily recipe.",
    features: ["Multiple small cups", "Very compact base", "Blend and drink from the same vessel"],
    cons: ["Low power limits hard frozen recipes", "Twist operation offers no true speed control"],
    buyUrl: "https://www.amazon.com/dp/B012T634SM?tag=countercrav0a-20",
    sourceUrl: "https://www.nutribullet.com/magic-bullet/blenders/original-magic-bullet/",
    sourceName: "magic bullet",
  },
  {
  "id": "mueller-ultra-m99s",
  "asin": "B07TZ5YHJN",
  "name": "Mueller Ultra Kettle M99S",
  "category": "electric-kettles",
  "image": "https://savingshook.com/img/mueller-ultra-kettle-m99s/harvest-2.webp",
  "imageAlt": "Mueller Ultra Kettle M99S glass electric kettle",
  "capacity": "1.8 L",
  "power": "1500W",
  "format": "Glass family kettle, boil-only",
  "bestFor": "Families that want a lot of hot water fast with nothing to program.",
  "skipIf": "You brew delicate teas daily or want keep warm.",
  "features": [
    "Borosilicate glass body, stainless bottom",
    "Auto shut-off and boil-dry protection stated",
    "360° rotating base, LED while heating"
  ],
  "cons": [
    "No temperature presets or keep warm",
    "Glass shows scale; lid/handle include plastic parts"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07TZ5YHJN?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07TZ5YHJN",
  "sourceName": "Amazon listing"
},
  {
  "id": "cosori-tea-infuser-kettle",
  "asin": "B0H9RB9WM2",
  "name": "COSORI Electric Kettle with Tea Infuser",
  "category": "electric-kettles",
  "image": "https://cosori.com/cdn/shop/files/V1_COSORI_CGK-G119TI-KUS_Black_US_LP0A2_6e8b9279-83fe-4209-93af-2fd28ccce528.jpg?v=1791974377&width=800",
  "imageAlt": "COSORI electric kettle with tea infuser and temperature control",
  "capacity": "1.7 L",
  "power": "1500W",
  "format": "Glass kettle with stainless tea infuser",
  "bestFor": "Daily loose-leaf tea drinkers who also want full-size capacity.",
  "skipIf": "You only use tea bags or want a gooseneck pour.",
  "features": [
    "Removable 304 stainless infuser",
    "Six presets 165°F to boiling",
    "60-minute keep warm"
  ],
  "cons": [
    "Newer listing, less owner history",
    "Exact preset list not stated — verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0H9RB9WM2?tag=countercrav0a-20",
  "sourceUrl": "https://cosori.com/products/cosori-1-7l-electric-kettle-with-tea-infuser-temperature-control",
  "sourceName": "COSORI"
},
  {
  "id": "cosori-gooseneck-co108",
  "asin": "B07T1CH2HH",
  "name": "COSORI Gooseneck Kettle CO108-NK",
  "category": "electric-kettles",
  "image": "https://cosori.com/cdn/shop/products/01.01_OA1_CO108-NK_Black_02.png?v=1684946605&width=800",
  "imageAlt": "COSORI CO108-NK gooseneck electric kettle",
  "capacity": "0.8 L",
  "power": "1200W",
  "format": "Stainless gooseneck kettle",
  "bestFor": "One- or two-person pour-over and tea routines on a budget.",
  "skipIf": "You regularly fill a teapot for several people.",
  "features": [
    "Five presets 170/180/195/205/212°F",
    "60-minute hold",
    "Stainless kettle, lid and spout stated"
  ],
  "cons": [
    "Small 0.8L capacity",
    "Fixed preset steps, no live readout"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07T1CH2HH?tag=countercrav0a-20",
  "sourceUrl": "https://cosori.com/products/electric-gooseneck-kettle-co108-nk",
  "sourceName": "COSORI"
},
  {
  "id": "cuisinart-perfectemp-cpk17",
  "asin": "B003KYSLNQ",
  "name": "Cuisinart PerfecTemp CPK-17P1",
  "category": "electric-kettles",
  "image": "https://m.media-amazon.com/images/I/51EcND+lspL._AC_SL800_.jpg",
  "imageAlt": "Cuisinart PerfecTemp CPK-17P1 stainless electric kettle",
  "capacity": "1.7 L",
  "power": "1500W",
  "format": "Stainless preset kettle",
  "bestFor": "Mixed tea-and-coffee households that want labelled buttons.",
  "skipIf": "You want exact in-between temperatures or a gooseneck.",
  "features": [
    "Six labelled presets 160°F to boil",
    "30-minute keep warm, 2-minute lift memory",
    "Limited 3-year warranty stated"
  ],
  "cons": [
    "Wide spout, no pour-over stream",
    "Check CPK-17P1 vs newer CPK-20"
  ],
  "buyUrl": "https://www.amazon.com/dp/B003KYSLNQ?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B003KYSLNQ",
  "sourceName": "Amazon listing"
},
  {
  "id": "fellow-stagg-ekg",
  "asin": "B077JBQZPX",
  "name": "Fellow Stagg EKG",
  "category": "electric-kettles",
  "image": "https://cdn.shopify.com/s/files/1/2716/6630/files/Fellow-Stagg-EKG-Electric-Kettle.jpg?v=1688401965",
  "imageAlt": "Fellow Stagg EKG gooseneck electric kettle",
  "capacity": "0.9 L",
  "power": "1200W",
  "format": "Premium stainless gooseneck kettle",
  "bestFor": "Serious pour-over brewers who change temperature by recipe.",
  "skipIf": "You mostly boil water for a household.",
  "features": [
    "To-the-degree dial 135–212°F per Fellow",
    "60-minute hold, brew stopwatch",
    "304 stainless body and lid"
  ],
  "cons": [
    "Premium price, 0.9L capacity",
    "Confirm standard EKG vs EKG Pro"
  ],
  "buyUrl": "https://www.amazon.com/dp/B077JBQZPX?tag=countercrav0a-20",
  "sourceUrl": "https://fellowproducts.com/products/stagg-ekg-electric-kettle",
  "sourceName": "Fellow"
},
  {
  "id": "bonavita-bv382510v",
  "asin": "B005YR0F40",
  "name": "Bonavita BV382510V Gooseneck Kettle",
  "category": "electric-kettles",
  "image": "https://m.media-amazon.com/images/I/71IDs+dbNyL._AC_SL800_.jpg",
  "imageAlt": "Bonavita BV382510V variable temperature gooseneck kettle",
  "capacity": "1.0 L",
  "power": "1000W per manual (verify)",
  "format": "Variable-temperature gooseneck kettle",
  "bestFor": "Pour-over and tea brewers who want exact temperatures for less.",
  "skipIf": "You need more than a litre or automatic hold resume.",
  "features": [
    "140–212°F in one-degree steps",
    "Six presets, live readout, count-up timer",
    "Hold up to 60 minutes (max 208°F)"
  ],
  "cons": [
    "Hold must be re-pressed after lifting",
    "Wattage figures conflict — verify exact unit"
  ],
  "buyUrl": "https://www.amazon.com/dp/B005YR0F40?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B005YR0F40",
  "sourceName": "Amazon listing"
},
  {
  "id": "oxo-brew-8716900",
  "asin": "B01KTRDKNW",
  "name": "OXO Brew Adjustable Temperature Kettle 8716900",
  "category": "electric-kettles",
  "image": "https://www.oxo.com/media/catalog/product/cache/9526abe58a368536f220458005aa0000/t/_/t_14__13.jpg",
  "imageAlt": "OXO Brew Adjustable Temperature Kettle 8716900 glass kettle",
  "capacity": "1.75 L",
  "power": "1500W per US manual",
  "format": "Large glass dial kettle",
  "bestFor": "Dial-and-readout control with family capacity.",
  "skipIf": "You want a gooseneck pour or a tea infuser.",
  "features": [
    "Borosilicate glass jug, live temperature readout",
    "Automatic 30-minute hold",
    "Removable stainless spout filter"
  ],
  "cons": [
    "Wide spout, not gooseneck",
    "Temperature-range listings conflict — verify edition"
  ],
  "buyUrl": "https://www.amazon.com/dp/B01KTRDKNW?tag=countercrav0a-20",
  "sourceUrl": "https://www.oxo.com/adjustable-temperature-kettle.html",
  "sourceName": "OXO"
},
{
  "id": "cosori-lite-mini-21",
  "asin": "B0C4D9XDRF",
  "name": "COSORI Lite 2.1-Quart Mini Air Fryer",
  "category": "air-fryers",
  "image": "https://cosori.com/cdn/shop/products/CAF-LI211_Grey.png?v=1762457654&width=800",
  "imageAlt": "COSORI Lite 2.1-Quart Mini Air Fryer CAF-LI211 in grey",
  "capacity": "2.1 qt",
  "power": "900W",
  "format": "Compact mini basket",
  "bestFor": "One person, dorms where allowed, and studios where the lowest noise claim matters.",
  "skipIf": "You cook for two or more or want a 450°F ceiling.",
  "features": [
    "Under 48 dB maker claim, quietest COSORI model per COSORI",
    "170–400°F, 4 functions, 1–60 min timer",
    "4.87 lb, dishwasher-safe basket and crisper plate stated"
  ],
  "cons": [
    "Maker claim, no distance/setting stated",
    "Single portions only; PFAS-free wording not stated — verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0C4D9XDRF?tag=countercrav0a-20",
  "sourceUrl": "https://cosori.com/collections/air-fryers/products/lite-2-1-quart-mini-air-fryer",
  "sourceName": "COSORI"
},
{
  "id": "instant-vortex-plus-odor",
  "asin": "B096N28SZP",
  "name": "Instant Vortex Plus 6QT ClearCook + OdorErase",
  "category": "air-fryers",
  "image": "https://m.media-amazon.com/images/I/71+28qprSOL._AC_SL1500_.jpg",
  "imageAlt": "Instant Vortex Plus 6QT ClearCook air fryer with OdorErase filters and viewing window",
  "capacity": "6 qt",
  "power": "1700W",
  "format": "Single basket with window and odor filters",
  "bestFor": "Open-plan and small apartments where cooking smells share air with living space.",
  "skipIf": "You will not replace filters, or the plain ClearCook is cheaper.",
  "features": [
    "Quiet Mark certified; beep sound-off (safety alerts stay on)",
    "ClearCook window and interior light",
    "Replaceable OdorErase filters"
  ],
  "cons": [
    "Filters saturate and need replacing",
    "No maker decibel figure; 400°F ceiling per manual — verify listing"
  ],
  "buyUrl": "https://www.amazon.com/dp/B096N28SZP?tag=countercrav0a-20",
  "sourceUrl": "https://instantpot.com/products/instant-pot-vortex-plus-6qt-clearcook-air-fryer",
  "sourceName": "Instant Pot"
},
{
  "id": "cosori-pro-le-5qt",
  "asin": "B0936FGLQS",
  "name": "COSORI Pro LE 5.0-Quart Air Fryer",
  "category": "air-fryers",
  "image": "https://cosori.com/cdn/shop/files/81vP0uyTkcL._AC_SL1500.jpg?v=1770088189&width=800",
  "imageAlt": "COSORI Pro LE 5.0-Quart Air Fryer CAF-L501-KUS",
  "capacity": "5 qt",
  "power": "1500W",
  "format": "Mid-size single basket",
  "bestFor": "Couples and small families who want 450°F with a published noise figure.",
  "skipIf": "The lowest noise claim is your priority.",
  "features": [
    "Air Whisper figure published by COSORI",
    "170–450°F per listing, ceramic-coated basket",
    "Compact 5-quart footprint for its class"
  ],
  "cons": [
    "55 dB wording conflicts (\"as low as\" vs \"under\"), no method stated",
    "Dimensions differ between maker page and listing — measure with handle"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0936FGLQS?tag=countercrav0a-20",
  "sourceUrl": "https://cosori.com/products/pro-le-5-0-quart-air-fryer",
  "sourceName": "COSORI"
},
{
  "id": "oxo-cold-brew-32",
  "asin": "B00JVSVM36",
  "name": "OXO Good Grips Cold Brew Coffee Maker 32 oz",
  "category": "coffee-makers",
  "image": "https://m.media-amazon.com/images/I/41oVcckWTQL._AC_SL1500_.jpg",
  "imageAlt": "OXO Good Grips Cold Brew Coffee Maker with glass carafe",
  "capacity": "24–28 oz concentrate",
  "power": "No electricity — manual steep",
  "format": "Drain-down concentrate brewer",
  "bestFor": "Daily cold brew drinkers who want concentrate with clean, switch-controlled draining.",
  "skipIf": "Counter height is tight or you want ready-to-drink coffee.",
  "features": [
    "Rainmaker top for even saturation",
    "Brew-release switch, auto-stop drain",
    "Borosilicate carafe, stainless mesh, optional paper"
  ],
  "cons": [
    "14.7 in tall assembled",
    "Hand-wash parts other than carafe — verify manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00JVSVM36?tag=countercrav0a-20",
  "sourceUrl": "https://www.oxo.com/blog/coffee-and-beverages/how-to-use-the-oxo-cold-brew-coffee-maker",
  "sourceName": "OXO"
},
{
  "id": "takeya-deluxe-1qt",
  "asin": "B00FFLY64U",
  "name": "Takeya Deluxe Cold Brew Coffee Maker 1 Quart",
  "category": "coffee-makers",
  "image": "https://brewingcoffees.com/wp-content/uploads/2026/08/takeya-deluxe-cold-brew-maker-product-img.webp",
  "imageAlt": "Takeya Deluxe Cold Brew Coffee Maker 1 quart Tritan pitcher",
  "capacity": "1 qt pitcher",
  "power": "No electricity — manual steep",
  "format": "Fridge-door immersion pitcher",
  "bestFor": "One or two people who want the cheapest simple weekly routine.",
  "skipIf": "You want glass or big concentrate batches.",
  "features": [
    "BPA-free Tritan, shatter-resistant per Takeya",
    "Airtight leakproof lid, silicone grip",
    "Permanent fine-mesh filter, dishwasher safe stated"
  ],
  "cons": [
    "Exact finished yield not stated — verify listing/manual",
    "Dimension listings conflict — measure shelf"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00FFLY64U?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00FFLY64U",
  "sourceName": "Amazon listing (maker page not found Dec 2026)"
},
{
  "id": "toddy-home-thm",
  "asin": "B0006H0JVW",
  "name": "Toddy Home Cold Brew System",
  "category": "coffee-makers",
  "image": "https://berksbeans.com/wp-content/uploads/2025/11/IMG_3475.jpeg",
  "imageAlt": "Toddy Home Cold Brew System brewing container and glass decanter",
  "capacity": "About 40 oz concentrate",
  "power": "No electricity — manual steep",
  "format": "Felt-filter bucket and decanter",
  "bestFor": "Households that want one big weekly concentrate batch with clean filtration.",
  "skipIf": "You dislike consumable filters or lack counter space.",
  "features": [
    "Manual recipe: 12 oz coffee, 8 cups water, 8–24 h",
    "Felt plus optional paper dual filtration",
    "Glass decanter, made in Colorado per manual"
  ],
  "cons": [
    "Felt filters up to 10 uses, discard after 3 months",
    "Yield and height figures conflict between Toddy pages"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0006H0JVW?tag=countercrav0a-20",
  "sourceUrl": "https://toddycafe.com/downloads/THMBGN-brewing-instructions.pdf",
  "sourceName": "Toddy manual"
},
{
  "id": "hario-mizudashi-1000",
  "asin": "B001VPXEBU",
  "name": "Hario Mizudashi Cold Brew Coffee Pot 1000 ml",
  "category": "coffee-makers",
  "image": "https://brewingcoffees.com/wp-content/uploads/2026/08/hario-mizudashi-cold-brew-pot-product-img.webp",
  "imageAlt": "Hario Mizudashi cold brew coffee pot 1000 ml glass",
  "capacity": "1,000 ml ready-to-drink",
  "power": "No electricity — manual steep",
  "format": "Slim glass immersion pot",
  "bestFor": "Glass lovers who pour straight over ice and have a tall fridge shelf.",
  "skipIf": "You want concentrate or fear glass breakage.",
  "features": [
    "Heatproof borosilicate glass, made in Japan",
    "About 8 hour refrigerated steep",
    "Slim 3.7 in depth for fridge doors"
  ],
  "cons": [
    "11.57 in tall — check shelf height",
    "Dishwasher guidance conflicts — hand-wash"
  ],
  "buyUrl": "https://www.amazon.com/dp/B001VPXEBU?tag=countercrav0a-20",
  "sourceUrl": "https://nestfindsau.com/p/hario-mizudashi-cold-brew/",
  "sourceName": "Hario specs via guide"
},
{
  "id": "primula-burke-16qt",
  "asin": "B0711WZ7S7",
  "name": "Primula Burke Deluxe Cold Brew Coffee Maker 1.6 Quart",
  "category": "coffee-makers",
  "image": "https://d3gqasl9vmjfd8.cloudfront.net/2faf87cb-18ca-4bf4-85e2-b9959ba2c3bc.jpg",
  "imageAlt": "Primula Burke Deluxe Cold Brew Coffee Maker glass carafe",
  "capacity": "1.6 qt carafe",
  "power": "No electricity — manual steep",
  "format": "Glass carafe immersion pitcher",
  "bestFor": "Budget glass buyers who want a bigger ready-to-drink batch.",
  "skipIf": "You need a leakproof seal for a crowded door.",
  "features": [
    "Borosilicate glass carafe, comfort grip",
    "Removable fine-mesh filter, removable bottom",
    "Shortest height here, about 7.68 in per listing"
  ],
  "cons": [
    "Acidity and freshness claims unverified/conflicting",
    "Exact model code not stated — verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0711WZ7S7?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0711WZ7S7",
  "sourceName": "Amazon listing"
},
{
  "id": "county-line-64oz",
  "asin": "B07VJJJ764",
  "name": "County Line Kitchen Cold Brew Mason Jar 64 oz",
  "category": "coffee-makers",
  "image": "https://m.media-amazon.com/images/I/71mF0+FTWJL._AC_SL1500_.jpg",
  "imageAlt": "County Line Kitchen 64 oz cold brew mason jar with flip-cap lid",
  "capacity": "64 oz jar",
  "power": "No electricity — manual steep",
  "format": "Wide-mouth mason jar infuser",
  "bestFor": "Households that drink a lot of cold brew and want glass with replaceable parts.",
  "skipIf": "Lifting a full half-gallon jar is a problem.",
  "features": [
    "Wide-mouth soda lime glass jar",
    "Stainless mesh filter, flip-cap lid",
    "Replacement jars, lids and filters sold separately"
  ],
  "cons": [
    "No warm or boiling water — thermal shock risk",
    "Finished yield and dose not stated — verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07VJJJ764?tag=countercrav0a-20",
  "sourceUrl": "https://nofussdeal.com/county-line-kitchen-cold-brew-coffee-maker-review",
  "sourceName": "Listing specs via review"
},
{
  "id": "presto-07061-22",
  "asin": "B005FYF3OY",
  "name": "Presto 22-inch Electric Griddle with Removable Handles 07061",
  "category": "electric-griddles",
  "image": "https://www.gopresto.com/i/1698154734236/n/uploads/07061_Product_Page_Main%5B2%5D.jpg",
  "imageAlt": "Presto 22-inch Electric Griddle 07061 with removable handles",
  "capacity": "~253 sq in (22 x 11.5 in)",
  "power": "1500W",
  "format": "Flat ceramic griddle, removable handles",
  "bestFor": "Families of six to eight who cook pancakes in one or two rounds.",
  "skipIf": "You want dishwasher cleanup or a maker-stated temperature range.",
  "features": [
    "Ceramic nonstick Presto states is made without PFAS",
    "Removable handles fit an 18-inch cabinet per Presto",
    "Fully immersible with heat control removed"
  ],
  "cons": [
    "Temperature range not stated by maker — verify listing/manual",
    "Hand wash only; Presto advises against dishwasher"
  ],
  "buyUrl": "https://www.amazon.com/dp/B005FYF3OY?tag=countercrav0a-20",
  "sourceUrl": "https://www.gopresto.com/product/22-inch-electric-griddle-with-removable-randles-07061",
  "sourceName": "Presto"
},
{
  "id": "bella-12x22-evergood",
  "asin": "B0CYJLHK1C",
  "name": "bella 12 x 22 inch Electric Griddle with Warming Tray (EverGood)",
  "category": "electric-griddles",
  "image": "https://m.media-amazon.com/images/I/710QsqOA4uL.jpg",
  "imageAlt": "bella 12 by 22 inch electric griddle with warming tray",
  "capacity": "264 sq in (12 x 22 in)",
  "power": "1500W",
  "format": "Flat ceramic griddle with warming tray",
  "bestFor": "Large families who want the biggest surface and warm holding.",
  "skipIf": "You need a stated temperature range in degrees.",
  "features": [
    "EverGood ceramic bella states is made without PFAS/PFOA/PTFE",
    "Warming tray for finished pancakes",
    "Largest flat surface in this guide"
  ],
  "cons": [
    "Temperature range not stated — verify listing/manual",
    "No verified Dec 2026 price — check live price"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0CYJLHK1C?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0CYJLHK1C",
  "sourceName": "Amazon listing"
},
{
  "id": "chefman-xl-rj23",
  "asin": "B0C4Z39TK9",
  "name": "Chefman XL Electric Griddle RJ23-LG-V3",
  "category": "electric-griddles",
  "image": "https://chefman.com.mx/cdn/shop/files/RJ23-LG-V3-MX_IMAGE-1.jpg?v=1779734079&width=720",
  "imageAlt": "Chefman XL Electric Griddle RJ23-LG-V3 10 by 20 inch",
  "capacity": "200 sq in (10 x 20 in)",
  "power": "1500W",
  "format": "Flat griddle, immersible top",
  "bestFor": "Budget buyers who want a clear 200–420°F stated range.",
  "skipIf": "You specifically want a confirmed ceramic coating.",
  "features": [
    "Stated 200–420°F temperature range",
    "Immersible top, listing states dishwasher safe",
    "Slide-out drip tray"
  ],
  "cons": [
    "Coating type not stated — verify listing/manual",
    "Overall height listings conflict"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0C4Z39TK9?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0C4Z39TK9",
  "sourceName": "Amazon listing"
},
{
  "id": "blackdecker-gd2011b",
  "asin": "B00CI51RS4",
  "name": "BLACK+DECKER Family Size Electric Griddle GD2011B",
  "category": "electric-griddles",
  "image": "https://www.blackanddecker.com/cdn/shop/products/GD2011B_1-Primary.jpg?v=1663110030&width=640",
  "imageAlt": "BLACK+DECKER Family Size Electric Griddle GD2011B",
  "capacity": "20 x 11 in (200 sq in claimed)",
  "power": "1500W per listing",
  "format": "Flat nonstick griddle",
  "bestFor": "Small families who want the lightest simple griddle.",
  "skipIf": "You need a confirmed coating type or exact surface area.",
  "features": [
    "Warm to 400°F per maker",
    "Removable dishwasher-safe grease cup and drip tray",
    "Only 3.9 lb"
  ],
  "cons": [
    "Surface math conflicts: 200 claimed vs 220 by dimensions",
    "Coating type not stated — verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00CI51RS4?tag=countercrav0a-20",
  "sourceUrl": "https://www.blackanddecker.com/products/gd2011b/family-size-electric-griddle",
  "sourceName": "BLACK+DECKER"
},
{
  "id": "hamilton-beach-38546",
  "asin": "B0083I7TCI",
  "name": "Hamilton Beach 3-in-1 Electric Indoor Grill + Griddle 38546",
  "category": "electric-griddles",
  "image": "https://hamiltonbeach.com/media/products/38546.jpg",
  "imageAlt": "Hamilton Beach 3-in-1 Electric Indoor Grill and Griddle 38546",
  "capacity": "180 sq in, reversible plates",
  "power": "1400W",
  "format": "Dual-zone grill/griddle, removable plates",
  "bestFor": "Mixed breakfasts at two temperatures with dishwasher plates.",
  "skipIf": "Pancake batch size is your top priority.",
  "features": [
    "Two independent zones to 425°F",
    "Reversible grill/griddle plates, dishwasher safe",
    "Snap in-out plates"
  ],
  "cons": [
    "Smaller surface than flat XL griddles",
    "Coating wording changed over time — confirm current listing"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0083I7TCI?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0083I7TCI",
  "sourceName": "Amazon listing"
},
{
  "id": "cuisinart-griddler-gr150",
  "asin": "B008EYOPPU",
  "name": "Cuisinart Griddler Deluxe GR-150",
  "category": "electric-griddles",
  "image": "https://d3gqasl9vmjfd8.cloudfront.net/8daed86d-5b0b-4c0c-b0aa-9572e1b8723d.jpg",
  "imageAlt": "Cuisinart Griddler Deluxe GR-150 open flat",
  "capacity": "240 sq in open, 120 sq in closed",
  "power": "1800W",
  "format": "Contact grill/griddle, removable plates",
  "bestFor": "Buyers who want grill, press and griddle in one appliance.",
  "skipIf": "Budget, weight or circuit capacity is tight.",
  "features": [
    "Dual zones warm–450°F plus 500°F SearBlast",
    "Removable reversible dishwasher-safe plates",
    "Opens flat to 240 sq in"
  ],
  "cons": [
    "13.3 lb and $179.95 Dec 2026 check",
    "ASIN may be older GR-150 — confirm GR-150NAS at checkout"
  ],
  "buyUrl": "https://www.amazon.com/dp/B008EYOPPU?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B008EYOPPU",
  "sourceName": "Amazon listing"
},
{
  "id": "greenpan-advanced-griddle",
  "asin": "B0DBNBW8WN",
  "name": "GreenPan Advanced 10.5 x 20 inch Electric Griddle with Warming Drawer",
  "category": "electric-griddles",
  "image": "https://cdn.shopify.com/s/files/1/0531/1217/6808/files/NCCC010348-001_2_540x.jpg?v=1756238626",
  "imageAlt": "GreenPan Advanced electric griddle with warming drawer",
  "capacity": "210 sq in (10.5 x 20 in)",
  "power": "Not stated — verify listing/manual",
  "format": "Flat ceramic griddle with warming drawer",
  "bestFor": "Ceramic-first buyers who batch pancakes for a group.",
  "skipIf": "You need stated temperature range and wattage.",
  "features": [
    "Ceramic coating GreenPan states is made without intentionally added PFAS",
    "Removable warming drawer",
    "210 sq in maker-stated surface"
  ],
  "cons": [
    "Temperature range and wattage not stated",
    "Maker vs Amazon dimensions conflict — measure larger set"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0DBNBW8WN?tag=countercrav0a-20",
  "sourceUrl": "https://www.greenpan.us/products/advanced-griddle-with-warming-drawer-graphite",
  "sourceName": "GreenPan"
},
{
  "id": "aroma-arc-914sbd",
  "asin": "B007WQ9YNO",
  "name": "Aroma Digital Rice Cooker ARC-914SBD (4-Cup Uncooked / 8-Cup Cooked)",
  "category": "rice-cookers",
  "image": "https://www.aromaco.com/cdn/shop/files/ARC-914SBD-1.jpg?v=1789715499&width=800",
  "imageAlt": "Aroma ARC-914SBD digital rice cooker stainless exterior",
  "capacity": "4 cups uncooked / 8 cups cooked (2 qt)",
  "power": "350W",
  "format": "Digital presets, delay timer, steam tray",
  "bestFor": "Small families who rotate white and brown rice.",
  "skipIf": "You want one switch and no menus.",
  "features": [
    "White, brown, steam and Flash Rice presets",
    "15-hour delay timer, auto keep warm",
    "Ceramic-coated inner pot, steam tray included"
  ],
  "cons": [
    "No fuzzy logic \u2014 ratio discipline matters",
    "Weight listings conflict (4.2\u20134.9 lb)"
  ],
  "buyUrl": "https://www.amazon.com/dp/B007WQ9YNO?tag=countercrav0a-20",
  "sourceUrl": "https://www.aromaco.com/products/digital-rice-grain-multicooker-arc-914sbd",
  "sourceName": "Aroma"
},
{
  "id": "blackdecker-rc506",
  "asin": "B016Y8JSK4",
  "name": "BLACK+DECKER 6-Cup Rice Cooker RC506 with Steaming Basket",
  "category": "rice-cookers",
  "image": "https://cdn.shopify.com/s/files/1/0613/0266/9421/files/RC506_Hero.jpg?v=1765319558",
  "imageAlt": "BLACK+DECKER RC506 6-cup rice cooker with steaming basket",
  "capacity": "3 cups uncooked / 6 cups cooked",
  "power": "300W",
  "format": "One-touch switch, steamer basket, glass lid",
  "bestFor": "Couples who want simple cook-and-warm rice.",
  "skipIf": "You cook brown rice often and want a preset.",
  "features": [
    "PFAS-free nonstick ceramic coating per maker",
    "Dishwasher-safe bowl and glass lid",
    "2-year limited warranty"
  ],
  "cons": [
    "No delay timer or grain presets",
    "Maker dimension/weight listings conflict"
  ],
  "buyUrl": "https://www.amazon.com/dp/B016Y8JSK4?tag=countercrav0a-20",
  "sourceUrl": "https://blackanddeckerappliances.com/products/6-cup-rice-cooker-rc506x",
  "sourceName": "BLACK+DECKER"
},
{
  "id": "aroma-arc-743-1ng",
  "asin": "B0055FSN3Q",
  "name": "Aroma 6-Cup (Cooked) Rice Cooker ARC-743-1NG",
  "category": "rice-cookers",
  "image": "https://www.aromaco.com/cdn/shop/files/ARC-743-1NGB-1-1_b879c42c-acfe-4659-aa43-eb9b7d2b0b82.jpg?v=1789715542&width=800",
  "imageAlt": "Aroma ARC-743-1NG 6-cup cooked rice cooker glass lid",
  "capacity": "3 cups uncooked / 6 cups cooked (1.5 qt)",
  "power": "350W per maker (300W some listings)",
  "format": "One-touch switch, glass lid, steam tray",
  "bestFor": "Small households who like watching the boil.",
  "skipIf": "Your color variant prices above rivals.",
  "features": [
    "Ceramic-coated inner pot",
    "Tempered glass lid, steam tray included",
    "2\u20136 cups cooked range"
  ],
  "cons": [
    "Variant pricing uneven at retail",
    "Wattage listings conflict"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0055FSN3Q?tag=countercrav0a-20",
  "sourceUrl": "https://www.aromaco.com/products/rice-grain-cooker-arc-743-1ngr",
  "sourceName": "Aroma"
},
{
  "id": "elite-gourmet-erc006ss",
  "asin": "B0BT61CVHM",
  "name": "Elite Gourmet ERC006SS 6-Cup Rice Cooker, Stainless Steel Inner Pot",
  "category": "rice-cookers",
  "image": "https://images.thdstatic.com/productImages/0bef4ace-a6f1-45c9-8d85-6adcfd4b871c/svn/stainless-steel-elite-gourmet-rice-cookers-erc006ss-64_1000.jpg",
  "imageAlt": "Elite Gourmet ERC006SS rice cooker stainless steel inner pot",
  "capacity": "3 cups uncooked / 6 cups cooked",
  "power": "Not stated \u2014 verify listing/manual",
  "format": "One-touch switch, stainless pot, glass lid",
  "bestFor": "Coating-free households.",
  "skipIf": "Easy release matters more than coating worries.",
  "features": [
    "304 stainless steel inner pot, no coating",
    "Cool-touch handles, tempered glass lid",
    "Measuring cup and spatula included"
  ],
  "cons": [
    "No steamer basket included",
    "Stainless sticks more; soak to clean"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0BT61CVHM?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0BT61CVHM",
  "sourceName": "Amazon listing"
},
{
  "id": "dash-mini-drcm200",
  "asin": "B0FT46M9XR",
  "name": "Dash Mini Rice Cooker DRCM200 (2-Cup Cooked)",
  "category": "rice-cookers",
  "image": "https://bydash.com/cdn/shop/files/A__DRCM200_MiniRiceCooker_2024_1.jpg?v=1732039756&width=800",
  "imageAlt": "Dash Mini Rice Cooker DRCM200 compact 2-cup cooked",
  "capacity": "About 1 cup uncooked / 2 cups cooked",
  "power": "200W",
  "format": "One-touch mini, removable pot, glass lid",
  "bestFor": "One person, dorms and tiny counters.",
  "skipIf": "Two people eat rice nightly.",
  "features": [
    "Compact 6.3 x 6.5 x 8.5 in, 2.4 lb",
    "Keep warm function, removable pot",
    "1-year warranty, 2nd year on registration"
  ],
  "cons": [
    "Pot contains PTFE per Dash",
    "Too small for guests or meal prep"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0FT46M9XR?tag=countercrav0a-20",
  "sourceUrl": "https://bydash.com/products/mini-rice-cooker",
  "sourceName": "Dash"
},
{
  "id": "blackdecker-rc516",
  "asin": "B016Y8JSC2",
  "name": "BLACK+DECKER 16-Cup Rice Cooker RC516",
  "category": "rice-cookers",
  "image": "https://cdn.shopify.com/s/files/1/0613/0266/9421/files/RC516_Hero.jpg?v=1765319557",
  "imageAlt": "BLACK+DECKER RC516 16-cup rice cooker family size",
  "capacity": "8 cups uncooked / 16 cups cooked",
  "power": "500W",
  "format": "One-touch switch, steamer basket, glass lid",
  "bestFor": "Big families and weekly meal prep.",
  "skipIf": "Small nightly batches for one or two.",
  "features": [
    "PFAS-free nonstick ceramic coating per maker",
    "Dishwasher-safe bowl and glass lid",
    "2-year limited warranty"
  ],
  "cons": [
    "Minimum batch 3 cups cooked per maker",
    "11.5 x 11.5 in footprint"
  ],
  "buyUrl": "https://www.amazon.com/dp/B016Y8JSC2?tag=countercrav0a-20",
  "sourceUrl": "https://blackanddeckerappliances.com/products/16-cup-rice-cooker-rc516x",
  "sourceName": "BLACK+DECKER"
},
{
  "id": "shardor-cg204b",
  "asin": "B0CFKY5ZQX",
  "name": "SHARDOR CG204B Conical Burr Coffee Grinder, 51 Settings",
  "category": "coffee-grinders",
  "image": "https://m.media-amazon.com/images/I/31YWIXsWX9L._AC_SL1500_.jpg",
  "imageAlt": "SHARDOR CG204B conical burr coffee grinder with touchscreen and bean hopper",
  "capacity": "275 g bean hopper, 1-to-12 cup selection",
  "power": "150W",
  "format": "Electric conical burr, touchscreen, Precision Timer 2.0",
  "bestFor": "Homes brewing several methods on a budget.",
  "skipIf": "You want the fewest controls for drip only.",
  "features": [
    "51 settings, 40 mm stainless conical burr",
    "Timer 1-60 seconds in 0.1-second increments",
    "Anti-static design, 2-year guarantee"
  ],
  "cons": [
    "Stepped adjustment limits espresso fine-tuning",
    "Mostly plastic body at this tier"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0CFKY5ZQX?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0CFKY5ZQX",
  "sourceName": "Amazon listing"
},
{
  "id": "cuisinart-dbm-8p1",
  "asin": "B00018RRRK",
  "name": "Cuisinart DBM-8P1 Supreme Grind Automatic Burr Mill",
  "category": "coffee-grinders",
  "image": "https://m.media-amazon.com/images/I/61DQ0VjZc4L._AC_SL1500_.jpg",
  "imageAlt": "Cuisinart DBM-8P1 Supreme Grind automatic burr mill",
  "capacity": "8 oz removable hopper, chamber for 32 cups",
  "power": "Not stated \u2014 verify listing/manual",
  "format": "Electric burr mill, 4-to-18 cup selector",
  "bestFor": "Drip households brewing the same pot daily.",
  "skipIf": "Espresso dialling or frequent setting changes.",
  "features": [
    "18 positions, ultra-fine to extra-coarse",
    "Automatic stop cup selector",
    "Limited 18-month warranty"
  ],
  "cons": [
    "Flat burr per Cuisinart copy; secondary sources conflict",
    "Burr size and wattage not stated \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00018RRRK?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00018RRRK",
  "sourceName": "Amazon listing"
},
{
  "id": "timemore-chestnut-c2",
  "asin": "B0833SDN8M",
  "name": "Timemore Chestnut C2 Manual Coffee Grinder",
  "category": "coffee-grinders",
  "image": "https://m.media-amazon.com/images/I/41GOUfpOsQL._AC_SL1500_.jpg",
  "imageAlt": "Timemore Chestnut C2 manual coffee grinder with hand crank",
  "capacity": "About 25 g beans",
  "power": "Manual \u2014 no motor",
  "format": "Hand-crank conical burr, click adjustment",
  "bestFor": "One cup, travel and quiet mornings.",
  "skipIf": "Grinding for a full pot every day.",
  "features": [
    "38 mm CNC stainless conical burr",
    "About 36 click steps, sources vary",
    "Aluminium body, roughly 430-465 g"
  ],
  "cons": [
    "One generous cup per fill",
    "Fine settings take real cranking time"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0833SDN8M?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0833SDN8M",
  "sourceName": "Amazon listing"
},
{
  "id": "hamilton-beach-80393",
  "asin": "B0743STL26",
  "name": "Hamilton Beach 80393 Custom Grind Blade Coffee Grinder",
  "category": "coffee-grinders",
  "image": "https://hamiltonbeach.com/media/products/80393-VPA-08.jpg",
  "imageAlt": "Hamilton Beach 80393 Custom Grind blade coffee grinder",
  "capacity": "Grinds for 4 to 14 cups",
  "power": "150W",
  "format": "Electric blade grinder \u2014 not burr, auto shutoff",
  "bestFor": "Tightest budget with easy cleaning.",
  "skipIf": "Pour-over or espresso evenness matters.",
  "features": [
    "5 coarse-to-fine time selections",
    "Removable stainless bowl, dishwasher safe",
    "Hands-free grinding with automatic shutoff"
  ],
  "cons": [
    "Blade, not burr \u2014 wide particle spread",
    "Settings control time, not particle size"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0743STL26?tag=countercrav0a-20",
  "sourceUrl": "https://hamiltonbeach.com/custom-grind-coffee-grinder-black-80393",
  "sourceName": "Hamilton Beach"
},
{
  "id": "krups-f203",
  "asin": "B00004SPEU",
  "name": "KRUPS F203 Electric Coffee and Spice Blade Grinder",
  "category": "coffee-grinders",
  "image": "https://besmart-lb.com/wp-content/uploads/2026/12/Digital-KRUPS_F203_1510001991_H1-tif.jpg",
  "imageAlt": "KRUPS F203 electric coffee and spice blade grinder",
  "capacity": "3 oz / 85 g bowl, up to 12 cups per KRUPS",
  "power": "200W",
  "format": "Electric blade grinder \u2014 not burr, press-to-run lid",
  "bestFor": "Compact coffee and spice grinding.",
  "skipIf": "Daily filter coffee with burr expectations.",
  "features": [
    "Stainless steel blades, lid-activated safety",
    "Grinds beans, herbs, nuts and spices",
    "Small footprint for tight counters"
  ],
  "cons": [
    "No settings; fineness by run time only",
    "Fixed chamber, brush and wipe to clean"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00004SPEU?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00004SPEU",
  "sourceName": "Amazon listing"
},
{
  "id": "shardor-cg203b",
  "asin": "B0CYLCVQSH",
  "name": "SHARDOR CG203B Conical Burr Coffee Grinder, 48 Settings",
  "category": "coffee-grinders",
  "image": "https://shardorlife.com/cdn/shop/files/UL-CG203-BKfeature_7.jpg?v=1756975510&width=1500",
  "imageAlt": "SHARDOR CG203B 48-setting conical burr coffee grinder in black",
  "capacity": "Hopper size not stated \u2014 verify listing/manual",
  "power": "Not stated \u2014 verify listing/manual",
  "format": "Electric conical burr, touchscreen, precision timer",
  "bestFor": "Buyers preferring this SHARDOR layout.",
  "skipIf": "You want stated hopper and burr specs.",
  "features": [
    "48 grind settings, conical burr",
    "Precision timer to 40 seconds",
    "Anti-static design, touchscreen"
  ],
  "cons": [
    "Hopper and burr diameter not consistently stated",
    "Compare current price against the CG204B"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0CYLCVQSH?tag=countercrav0a-20",
  "sourceUrl": "https://shardorlife.com/products/coffee-burr-grinder-48-settings-black",
  "sourceName": "SHARDOR"
},
{
  "id": "cuisinart-sm50nas",
  "asin": "B01H7R1EJY",
  "name": "Cuisinart Precision Master 5.5-Quart Stand Mixer SM-50NAS (White Linen)",
  "category": "stand-mixers",
  "image": "https://m.media-amazon.com/images/I/41bfuTs0SXL._AC_SL1500_.jpg",
  "imageAlt": "Cuisinart Precision Master SM-50 stand mixer in White Linen with stainless bowl",
  "capacity": "5.5 qt polished stainless steel",
  "power": "500W published",
  "format": "Tilt-back head, 12 speeds, die-cast metal stated by Cuisinart",
  "bestFor": "Weekly bakers who want build quality and a stated 3-year warranty.",
  "skipIf": "The exact color price has drifted above your budget, or you need a light lift-away mixer.",
  "features": [
    "12 speeds with dial control",
    "Chef whisk, dough hook, flat paddle and splash guard with pour spout",
    "Front power outlet for optional attachments sold separately",
    "Bowl and accessories dishwasher safe per Cuisinart"
  ],
  "cons": [
    "White Linen price class drifts \u2014 confirm the current price on Amazon",
    "Heavy at about 18.4 lb listed; attachments cost extra"
  ],
  "buyUrl": "https://www.amazon.com/dp/B01H7R1EJY?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B01H7R1EJY",
  "sourceName": "Amazon listing"
},
{
  "id": "hamilton-beach-63390",
  "asin": "B00JR5AAYU",
  "name": "Hamilton Beach 7-Speed Stand Mixer 63390 (4-Qt, Black)",
  "category": "stand-mixers",
  "image": "https://m.media-amazon.com/images/I/41kEuY5G9EL._SL500_.jpg",
  "imageAlt": "Hamilton Beach 63390 4-quart stand mixer in black with dough hook and whisk",
  "capacity": "4 qt stainless steel",
  "power": "300W published",
  "format": "Tilt-head, 7 speeds, planetary mixing",
  "bestFor": "First-time bakers who want a light, simple, easy-to-store mixer.",
  "skipIf": "You bake double batches or need a bowl handle.",
  "features": [
    "Flat beater, whisk, dough hook and splatter shield included",
    "One-year warranty stated",
    "Bowl and tools dishwasher-safe per manual, no SANI setting"
  ],
  "cons": [
    "Manual restricts bread to dough hook at Speed 1",
    "Whisk minimum 2 egg whites or 1 cup cream; no bowl handle"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00JR5AAYU?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00JR5AAYU",
  "sourceName": "Amazon listing"
},
{
  "id": "aucma-sm1518n",
  "asin": "B07NY886CD",
  "name": "Aucma 6.5-Quart Tilt-Head Stand Mixer SM-1518N (Black)",
  "category": "stand-mixers",
  "image": "https://m.media-amazon.com/images/I/41AlRSHV0dL._SL500_.jpg",
  "imageAlt": "Aucma 6.5-quart tilt-head stand mixer in black with dual-handle stainless bowl",
  "capacity": "6.5 qt stainless steel, dual handles",
  "power": "660W published",
  "format": "Tilt-head, 6 speeds + Pulse",
  "bestFor": "Big-batch bakers who want the largest bowl in the budget class.",
  "skipIf": "You need a stated warranty period or a metal housing.",
  "features": [
    "Dual bowl handles for lifting and pouring",
    "Whisk, dough hook, beater and splash guard with access hatch",
    "Full-metal gears claimed in listing copy"
  ],
  "cons": [
    "Warranty period not stated \u2014 verify listing/manual",
    "ABS plastic housing; deep footprint, check counter depth"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07NY886CD?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07NY886CD",
  "sourceName": "Amazon listing"
},
{
  "id": "vivohome-vh291re",
  "asin": "B07HCHWK88",
  "name": "VIVOHOME 6-Quart Tilt-Head Stand Mixer VH291-RE (Bright Red)",
  "category": "stand-mixers",
  "image": "https://m.media-amazon.com/images/I/41AaHIBGjbL._SL500_.jpg",
  "imageAlt": "VIVOHOME VH291-RE 6-quart tilt-head stand mixer in bright red with attachments",
  "capacity": "6 qt stainless steel with handle",
  "power": "660W published",
  "format": "Tilt-head, 10 speeds + Pulse, planetary mixing",
  "bestFor": "Big-batch bakers who want a stated flour limit to plan around.",
  "skipIf": "You want dishwasher-safe attachments or a heavy, planted body.",
  "features": [
    "Maker-stated 2.2 lb flour ceiling, about three loaves",
    "Locking handled bowl and suction-cup feet",
    "One-year warranty stated in manual"
  ],
  "cons": [
    "Hand-wash hook and beater per maker guidance",
    "Light 11 lb body; listed dimensions look transposed \u2014 verify footprint"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07HCHWK88?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07HCHWK88",
  "sourceName": "Amazon listing"
},
{
  "id": "kitchen-in-the-box-ksm60b",
  "asin": "B0C89BMQZB",
  "name": "Kitchen in the Box 6.5-Quart Stand Mixer KSM60B (Black)",
  "category": "stand-mixers",
  "image": "https://m.media-amazon.com/images/I/41VDlbHEh8L.jpg",
  "imageAlt": "Kitchen in the Box 6.5-quart stand mixer in black with dual-handle bowl",
  "capacity": "6.5 qt stainless steel, dual handles",
  "power": "Not stated on US listing \u2014 verify listing/manual",
  "format": "Tilt-head, 10 speeds, planetary mixing",
  "bestFor": "Big-bowl buyers who accept paperwork gaps for capacity.",
  "skipIf": "You need stated wattage, warranty or dishwasher wording before buying.",
  "features": [
    "Dual bowl handles and transparent splash lid",
    "Aluminium dough hook and flat beater, stainless whisk",
    "Ten speeds with planetary mixing"
  ],
  "cons": [
    "Wattage and warranty period not stated \u2014 verify listing/manual",
    "Near-identical listings: confirm exact model, capacity and color"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0C89BMQZB?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0C89BMQZB",
  "sourceName": "Amazon listing"
},
{
  "id": "betty-crocker-bc4325w",
  "asin": "B0DB1VSV2S",
  "name": "Betty Crocker 3.7-Quart Stand Mixer BC-4325W (White)",
  "category": "stand-mixers",
  "image": "https://m.media-amazon.com/images/I/71WibnO4NEL._AC_SL1500_.jpg",
  "imageAlt": "Betty Crocker BC-4325W 3.7-quart stand mixer in white",
  "capacity": "3.7 qt stainless steel",
  "power": "300W published",
  "format": "Tilt-head, 10 speeds, planetary mixing",
  "bestFor": "Small kitchens and first-time bakers making cakes and cookies.",
  "skipIf": "You knead heavy bread dough or bake double batches.",
  "features": [
    "Scraper flat beater, whisk and dough hook included",
    "Only 5.7 lb listed \u2014 lifts into a cabinet easily",
    "Bowl and attachments dishwasher-safe per manual; shield hand-wash"
  ],
  "cons": [
    "Small bowl and light body limit dough work",
    "Warranty period not stated \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0DB1VSV2S?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0DB1VSV2S",
  "sourceName": "Amazon listing"
},
{
  "id": "dash-everyday-dcsm250",
  "asin": "B005OCZPP4",
  "name": "Dash Everyday Stand Mixer DCSM250 (3-Qt)",
  "category": "stand-mixers",
  "image": "https://m.media-amazon.com/images/I/41F-m6XuIRL._SL500_.jpg",
  "imageAlt": "Dash Everyday compact stand mixer with twin beaters and stainless bowl",
  "capacity": "3 qt stainless steel",
  "power": "250W published",
  "format": "Tilt-head twin-beater, rotating bowl plate, 6 speeds",
  "bestFor": "The tightest budgets and soft, small batches like frosting and batter.",
  "skipIf": "You bake bread dough or need a whisk \u2014 choose another pick.",
  "features": [
    "Twin beaters and twin dough hooks included",
    "One-year limited warranty stated",
    "Compact and lightweight for small counters"
  ],
  "cons": [
    "Not planetary mixing; no whisk or splash guard",
    "Manual limits it to soft ingredients, 10 minutes continuous maximum"
  ],
  "buyUrl": "https://www.amazon.com/dp/B005OCZPP4?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B005OCZPP4",
  "sourceName": "Amazon listing"
},
{
  "id": "hamilton-beach-set-and-forget-33969ag",
  "asin": "B00EZI26GO",
  "name": "Hamilton Beach Set & Forget Programmable Slow Cooker 33969AG (6-Qt)",
  "category": "slow-cookers",
  "image": "https://hamiltonbeach.com/media/products/33969.jpg",
  "imageAlt": "Hamilton Beach Set & Forget 6-quart programmable slow cooker with clip-tight gasket lid",
  "capacity": "6 qt oval stoneware",
  "power": "275W listed",
  "format": "Probe, Program and Manual modes, clip-tight gasket lid",
  "bestFor": "Families who want roasts cooked to temperature and automatic Warm.",
  "skipIf": "You need a confirmed maximum-hours figure or maker-direct availability \u2014 verify listing/manual.",
  "features": [
    "Probe cooks meat to a set temperature, then switches to Warm",
    "Program mode switches to Warm on a timer",
    "Crock and glass lid dishwasher-safe"
  ],
  "cons": [
    "Model naming varies \u2014 confirm exact model on listing",
    "Maximum-hours figures conflict between sources"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00EZI26GO?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00EZI26GO",
  "sourceName": "Amazon listing"
},
{
  "id": "crock-pot-scv700",
  "asin": "B003OAJGJO",
  "name": "Crock-Pot 7-Quart Oval Manual Slow Cooker SCV700 (Stainless)",
  "category": "slow-cookers",
  "image": "https://m.media-amazon.com/images/I/71ZmD+BXX+L._AC_SL1500_.jpg",
  "imageAlt": "Crock-Pot 7-quart oval manual slow cooker in stainless steel with dial control",
  "capacity": "7 qt oval stoneware",
  "power": "Not stated consistently \u2014 verify listing/manual",
  "format": "Manual dial: High, Low, Warm",
  "bestFor": "Budget families who want a big, simple pot.",
  "skipIf": "You need a timer or automatic Warm \u2014 this dial never switches itself.",
  "features": [
    "Removable stoneware, lid and stoneware dishwasher-safe",
    "Stoneware oven-safe to 400\u00b0F per listing",
    "One-year warranty stated in listing field"
  ],
  "cons": [
    "No timer, no automatic Warm, no locking lid claimed",
    "Serving and wattage figures conflict between sources"
  ],
  "buyUrl": "https://www.amazon.com/dp/B003OAJGJO?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B003OAJGJO",
  "sourceName": "Amazon listing"
},
{
  "id": "ninja-possiblecooker-pro-mc1001",
  "asin": "B0B4PPHG8G",
  "name": "Ninja PossibleCooker PRO 8.5-Quart Multi-Cooker MC1001",
  "category": "slow-cookers",
  "image": "https://i5.walmartimages.com/seo/Ninja-Foodi-8-5-Qt-PossibleCooker-PRO-Gray-MC1001_9fca1e4a-6aa9-41b9-a757-6799ec8529a2.c3b5324ff268865d5e675d72dbcf141e.jpeg",
  "imageAlt": "Ninja PossibleCooker PRO 8.5-quart multi-cooker in gray with glass lid",
  "capacity": "8.5 qt removable nonstick pot",
  "power": "1200W",
  "format": "8 functions: Slow Cook, Sear/Saut\u00e9, Braise, Steam, Bake, Proof, Sous Vide, Keep Warm",
  "bestFor": "Entertaining-size batches and sear-first cooking in one pot.",
  "skipIf": "Your counter is small or your budget is tight \u2014 confirm the current price on Amazon.",
  "features": [
    "Timed cycles beep and switch to Keep Warm",
    "Pot oven-safe to 500\u00b0F",
    "Glass lid with detachable spoon-ladle rest"
  ],
  "cons": [
    "Pot is not stovetop-safe; hand-wash recommended",
    "Large footprint, about 14.55 lb listed"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0B4PPHG8G?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0B4PPHG8G",
  "sourceName": "Amazon listing"
},
{
  "id": "crock-pot-mytime-7qt",
  "asin": "B097F4QKVY",
  "name": "Crock-Pot MyTime Cook & Carry Programmable Slow Cooker CPSCVTS70LL-S (7-Qt)",
  "category": "slow-cookers",
  "image": "https://www.crock-pot.ca/on/demandware.static/-/Sites-master-catalog/default/dw65f114c8/images/Crock%20Pot/CPSCVTS70LLS033_Aug.jpg",
  "imageAlt": "Crock-Pot MyTime 7-quart programmable slow cooker with locking travel lid",
  "capacity": "7 qt oval stoneware",
  "power": "Not stated consistently \u2014 verify listing/manual",
  "format": "Set-mealtime programming plus manual control, locking travel lid",
  "bestFor": "Scheduled households and potluck travel.",
  "skipIf": "No live offer is showing, or you need a clearly stated warranty period.",
  "features": [
    "MyTime adjusts the cycle to finish at your set mealtime",
    "Locking travel lid with carry handles",
    "Stoneware oven-safe to 400\u00b0F per listing; stoneware and lid dishwasher-safe"
  ],
  "cons": [
    "Availability has looked patchy \u2014 confirm seller and offer",
    "Warranty period not clearly stated \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B097F4QKVY?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B097F4QKVY",
  "sourceName": "Amazon listing"
},
{
  "id": "cuisinart-cook-central-msc600",
  "asin": "B008YEXC22",
  "name": "Cuisinart Cook Central 3-in-1 Multicooker MSC-600NAS (6-Qt)",
  "category": "slow-cookers",
  "image": "https://content.abt.com/media/images/products/BDP_Images/cuisinart-cooker-MSC600NAS-front-view.jpg",
  "imageAlt": "Cuisinart Cook Central 6-quart multicooker in stainless steel",
  "capacity": "6 qt nonstick aluminium pot",
  "power": "960W listed",
  "format": "Slow Cook, Brown/Saut\u00e9 to 400\u00b0F, Steam",
  "bestFor": "Brown-first cooks who also steam in the same appliance.",
  "skipIf": "You need a locking travel lid or an oven-safe insert.",
  "features": [
    "Automatic Keep Warm after cooking",
    "Steaming rack included; removable parts dishwasher-safe",
    "Limited 3-year warranty stated"
  ],
  "cons": [
    "Glass lid does not lock",
    "Pot is not for stovetop or oven use"
  ],
  "buyUrl": "https://www.amazon.com/dp/B008YEXC22?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B008YEXC22",
  "sourceName": "Amazon listing"
},
{
  "id": "crock-pot-scr300ss",
  "asin": "B003UCG8II",
  "name": "Crock-Pot 3-Quart Round Manual Slow Cooker SCR300-SS",
  "category": "slow-cookers",
  "image": "https://i5.walmartimages.com/seo/Crock-Pot-3-Quart-Round-Manual-Slow-Cooker-Stainless-Steel-and-Black-SCR300-SS_964bae35-fa05-4e76-8666-c337904caafb.6d73575b28d082b61152edfa4e3e40f2.jpeg",
  "imageAlt": "Crock-Pot 3-quart round manual slow cooker in stainless steel and black",
  "capacity": "3 qt round stoneware",
  "power": "Not stated consistently \u2014 verify listing/manual",
  "format": "Manual dial: Off, Low, High, Warm",
  "bestFor": "Couples, dips, sides and small batches.",
  "skipIf": "You cook family roasts \u2014 choose a 6 or 7-quart pick instead.",
  "features": [
    "Removable round stoneware, dishwasher-safe with lid",
    "Simple dial, nothing to program",
    "Compact footprint for small counters"
  ],
  "cons": [
    "No timer and no automatic Warm",
    "Dimension figures conflict slightly \u2014 measure your shelf"
  ],
  "buyUrl": "https://www.amazon.com/dp/B003UCG8II?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B003UCG8II",
  "sourceName": "Amazon listing"
},
{
  "id": "crock-pot-10qt-manual",
  "asin": "B071RNSKX9",
  "name": "Crock-Pot 10-Quart Manual Slow Cooker (Oat Milk)",
  "category": "slow-cookers",
  "image": "https://images.salsify.com/image/upload/f_auto,c_limit,w_1080,q_auto/c6e6f1c4943da97cdbc033c191e7eb298f545af8.jpg",
  "imageAlt": "Crock-Pot 10-quart manual slow cooker in Oat Milk finish",
  "capacity": "10 qt removable stoneware",
  "power": "450W per listing summaries",
  "format": "Manual dial: High, Low, Warm",
  "bestFor": "Crowds, reunions, batch cooking and freezer meals.",
  "skipIf": "Your counter is narrow, or you need automatic Warm or a stated locking lid.",
  "features": [
    "Largest capacity in this guide",
    "Insert oven-safe to 400\u00b0F per listing summaries",
    "Pot and lid dishwasher-safe per listing summaries"
  ],
  "cons": [
    "Very wide footprint; heavy when full",
    "Locking lid not stated for this variant \u2014 verify exact color listing"
  ],
  "buyUrl": "https://www.amazon.com/dp/B071RNSKX9?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B071RNSKX9",
  "sourceName": "Amazon listing"
},
{
  "id": "instant-pot-duo-6qt",
  "asin": "B00FLYWNYQ",
  "name": "Instant Pot Duo 7-in-1 Electric Pressure Cooker (6-Qt)",
  "category": "pressure-cookers",
  "image": "https://media-www.canadiantire.ca/product/living/kitchen/kitchen-appliances/0432672/instant-pot-duo-6-quart-pressure-cooker-a5b010f6-c927-4117-b84b-7326d5adab60-jpgrendition.jpg",
  "imageAlt": "Instant Pot Duo 6-quart electric pressure cooker in stainless steel",
  "capacity": "6 qt stainless steel pot",
  "power": "1000W listed",
  "format": "7 functions, 13 smart programs, low/high pressure",
  "bestFor": "Most homes that want the recipe-standard size and a pot with no coating to wear out.",
  "skipIf": "You want sous vide or a wide searing surface \u2014 look at the COSORI or Ninja instead.",
  "features": [
    "18/8 stainless steel inner pot with tri-ply bottom",
    "Pressure cook, slow cook, rice, saut\u00e9, steam, yogurt, keep warm",
    "Lid, inner pot and steam rack dishwasher-safe per listing"
  ],
  "cons": [
    "No sous vide mode",
    "Working pressure not stated in sources checked \u2014 verify manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00FLYWNYQ?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00FLYWNYQ",
  "sourceName": "Amazon listing"
},
{
  "id": "cosori-pressure-cooker-6qt",
  "asin": "B0BFX95J5P",
  "name": "COSORI 6-Quart 9-in-1 Pressure Cooker CMC-CO601-SUS",
  "category": "pressure-cookers",
  "image": "https://cosori.com/cdn/shop/products/01.00_WA1_0922CMC-CO601-SUS_Pot_Lid.png?v=1755503008&width=900",
  "imageAlt": "COSORI 6-quart pressure cooker CMC-CO601-SUS with ceramic-coated inner pot and lid",
  "capacity": "6 qt ceramic-coated pot",
  "power": "1100W",
  "format": "13 listed functions incl. sous vide and ferment",
  "bestFor": "Budget cooks who want easy release plus sous vide and yogurt-style ferment.",
  "skipIf": "You want a bare stainless pot forever \u2014 ceramic coatings need gentle utensils.",
  "features": [
    "Published pressure: low 5.1\u20138 psi, high 9.4\u201312.3 psi",
    "Angled steam release with Seal/Vent button away from the valve",
    "Sous vide, ferment, sterilize, slow cook, rice and saut\u00e9 modes"
  ],
  "cons": [
    "Ceramic coating can wear over years",
    "Dimension figures conflict between maker page and manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0BFX95J5P?tag=countercrav0a-20",
  "sourceUrl": "https://cosori.com/products/6-0-quart-pressure-cooker",
  "sourceName": "COSORI"
},
{
  "id": "ninja-hyperheat-pc201",
  "asin": "B0FJ9YL548",
  "name": "Ninja HyperHeat 9-in-1 Electric Pressure Cooker PC201 (6.5-Qt)",
  "category": "pressure-cookers",
  "image": "https://assets.sharkninja.com/image/upload/v1770045384/storefront/products/PC201/PC201_Hero_Desktop_01_u7oyfr.png",
  "imageAlt": "Ninja HyperHeat 6.5-quart pressure cooker PC201 with wide SimpliServe pot",
  "capacity": "6.5 qt wide ceramic pot",
  "power": "1200W",
  "format": "9 functions incl. sear/saut\u00e9, pasta, sous vide, yogurt",
  "bestFor": "Families who brown big batches and serve straight from the pot.",
  "skipIf": "Your counter is small or budget tight \u2014 17.64 lb listed and premium class.",
  "features": [
    "9.5-inch cooking surface for searing in fewer batches",
    "Removable SimpliServe pot goes from cooker to table",
    "Fits up to a 4-lb chicken or 5-lb roast per maker"
  ],
  "cons": [
    "Ceramic pot wants gentle utensils",
    "Working pressure not stated in sources checked \u2014 verify manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0FJ9YL548?tag=countercrav0a-20",
  "sourceUrl": "https://www.sharkninja.com/ninja-hyperheat-6.5-qt-pressure-cooker-with-simpliserve-pot--blue-macaron/PC201.html",
  "sourceName": "SharkNinja"
},
{
  "id": "instant-pot-pro-6qt",
  "asin": "B08PQ2KWHS",
  "name": "Instant Pot Pro 10-in-1 Electric Pressure Cooker (6-Qt)",
  "category": "pressure-cookers",
  "image": "https://i5.walmartimages.com/seo/Instant-Pot-Pro-6-Quart-Electric-Pressure-Cooker-10-in-1-Slow-Cooker-Rice-Grain-Cooker-Steamer-Saut-Sous-Vide-Yogurt-Maker-Sterilizer-Warmer_f56b4fd1-c3cd-4a05-a084-7d288d0d49f3.7cfdcfaba5f9a3f19ba5a31aff5fe0cd.jpeg",
  "imageAlt": "Instant Pot Pro 6-quart electric pressure cooker in black with dial control",
  "capacity": "6 qt stainless steel pot with handles",
  "power": "1200W listed",
  "format": "10 functions, 28 one-touch options, sous vide",
  "bestFor": "Cooks who want the handled pot, spare ring and deepest program list.",
  "skipIf": "You only need the core functions \u2014 the Duo covers them for less.",
  "features": [
    "Stay-cool inner pot handles; flat-bottom stainless pot",
    "Extra sealing ring and stainless steam rack included",
    "Slide-switch gentle steam release with diffuser cover"
  ],
  "cons": [
    "Premium class over the Duo",
    "Working pressure not stated in sources checked \u2014 verify manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B08PQ2KWHS?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B08PQ2KWHS",
  "sourceName": "Amazon listing"
},
{
  "id": "instant-pot-duo-8qt",
  "asin": "B01B1VC13K",
  "name": "Instant Pot Duo 7-in-1 Electric Pressure Cooker (8-Qt)",
  "category": "pressure-cookers",
  "image": "https://cdn.pricejive.com/p_img_e86c46f8-ac06-4d49-8018-5cfe92941391.webp",
  "imageAlt": "Instant Pot Duo 8-quart electric pressure cooker in stainless steel",
  "capacity": "8 qt stainless steel pot",
  "power": "1200W listed",
  "format": "7 functions, 13 smart programs",
  "bestFor": "Large families, gatherings and freezer batch cooking.",
  "skipIf": "Your normal batch is small \u2014 a big pot pressurizes slowly and eats counter space.",
  "features": [
    "18/8 stainless steel pot with tri-ply bottom per listing",
    "Described as serving up to 8",
    "Same Duo function set at batch scale"
  ],
  "cons": [
    "Large footprint; heavy when full",
    "Confirm exact size and seller \u2014 Duo names repeat across capacities"
  ],
  "buyUrl": "https://www.amazon.com/dp/B01B1VC13K?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B01B1VC13K",
  "sourceName": "Amazon listing"
},
{
  "id": "instant-pot-duo-mini-3qt",
  "asin": "B06Y1YD5W7",
  "name": "Instant Pot Duo Mini 7-in-1 Electric Pressure Cooker (3-Qt)",
  "category": "pressure-cookers",
  "image": "https://i5.walmartimages.com/seo/Instant-Pot-Duo-Mini-3-Quart-Electric-Pressure-Cooker-7-in-1-Yogurt-Maker-Food-Steamer-Slow-Cooker-Rice-Cooker-More_318d40e3-c50d-4753-a12f-f9265886bc8b.2529afb3c83708f9cdd72e654994de62.jpeg",
  "imageAlt": "Instant Pot Duo Mini 3-quart electric pressure cooker in stainless steel",
  "capacity": "3 qt stainless steel pot",
  "power": "700W listed",
  "format": "7 functions incl. yogurt and rice",
  "bestFor": "One or two people, side dishes and small kitchens.",
  "skipIf": "You cook family batches \u2014 choose a 6-quart pick instead.",
  "features": [
    "Stainless steel tri-ply inner pot",
    "Full Duo function set at mini scale",
    "Compact footprint, 8.65 lb listed"
  ],
  "cons": [
    "Too small for most family meals; recipes need scaling",
    "Program count differs between listing and maker page"
  ],
  "buyUrl": "https://www.amazon.com/dp/B06Y1YD5W7?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B06Y1YD5W7",
  "sourceName": "Amazon listing"
},
{
  "id": "breville-fast-slow-pro",
  "asin": "B013I40R8E",
  "name": "Breville Fast Slow Pro Pressure Cooker BPR700BSS (6-Qt)",
  "category": "pressure-cookers",
  "image": "https://m.media-amazon.com/images/I/71+fpfUFZvL.jpg",
  "imageAlt": "Breville Fast Slow Pro pressure cooker BPR700BSS in brushed stainless steel",
  "capacity": "6 qt ceramic-coated bowl",
  "power": "Not stated consistently \u2014 verify listing/manual",
  "format": "11 pressure settings, 8 pressure levels 1.5\u201312 psi",
  "bestFor": "Cooks who fine-tune pressure and want hands-free steam release.",
  "skipIf": "Budget is tight \u2014 this is the highest price class in the guide.",
  "features": [
    "Dual top and bottom sensors monitor temperature and pressure",
    "Hands-free Auto Quick, Auto Pulse or Natural release",
    "Stainless steamer basket and rack included"
  ],
  "cons": [
    "Ceramic-coated bowl wants gentle care",
    "Wattage figures conflict for the US model in sources checked"
  ],
  "buyUrl": "https://www.amazon.com/dp/B013I40R8E?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B013I40R8E",
  "sourceName": "Amazon listing"
},
{
  "id": "chefschoice-15xv",
  "asin": "B0018RSEMU",
  "name": "Chef'sChoice 15XV EdgeSelect Professional Electric Knife Sharpener",
  "category": "knife-sharpeners",
  "image": "https://cdn.shopify.com/s/files/1/0064/4877/5232/files/p2spt0ilgf7olincz6p5.jpg?v=1737565274",
  "imageAlt": "Chef'sChoice 15XV electric knife sharpener",
  "capacity": "15\u00b0-class triple-bevel edge",
  "power": "120V listed",
  "format": "3 stages: diamond, diamond, stropping",
  "bestFor": "Most cooks who want one finer, consistent edge on everyday knives.",
  "skipIf": "You want to preserve a tougher 20\u00b0 Western edge \u2014 choose the 1520 or a 20\u00b0 model.",
  "features": [
    "Converts traditional 20\u00b0 factory edges to finer 15\u00b0-class edges",
    "Straight-edge and serrated support stated by maker",
    "Three-year limited warranty stated"
  ],
  "cons": [
    "Premium price class",
    "Angle conversion is a commitment for future sharpening"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0018RSEMU?tag=countercrav0a-20",
  "sourceUrl": "https://chefschoice.com",
  "sourceName": "Chef'sChoice"
},
{
  "id": "chefschoice-1520",
  "asin": "B002VYYSVU",
  "name": "Chef'sChoice 1520 AngleSelect Professional Electric Knife Sharpener",
  "category": "knife-sharpeners",
  "image": "https://cdn.shopify.com/s/files/1/0064/4877/5232/files/atzidgjxejx0cwg1a1tk.jpg?v=1770650937",
  "imageAlt": "Chef'sChoice 1520 AngleSelect electric knife sharpener",
  "capacity": "15\u00b0 or 20\u00b0 selectable edge",
  "power": "120V listed",
  "format": "3 stages: 15\u00b0 diamond, 20\u00b0 diamond, stropping",
  "bestFor": "Mixed blocks with Japanese-style and Western knives kept at their own angles.",
  "skipIf": "Every knife you own is Western and staying that way \u2014 a 20\u00b0 model is simpler.",
  "features": [
    "100% diamond abrasives in both angle stages",
    "Precision guides from bolster to tip",
    "Straight-edge and serrated support; 3-year limited warranty stated"
  ],
  "cons": [
    "One diamond stage per angle, not two",
    "Wrong stage sequence converts an edge you meant to keep"
  ],
  "buyUrl": "https://www.amazon.com/dp/B002VYYSVU?tag=countercrav0a-20",
  "sourceUrl": "https://chefschoice.com",
  "sourceName": "Chef'sChoice"
},
{
  "id": "presto-eversharp-08800",
  "asin": "B00006IUWM",
  "name": "Presto EverSharp Electric Knife Sharpener 08800",
  "category": "knife-sharpeners",
  "image": "https://owp.klarna.com/product/3006913501/Presto-Eversharp-08800.jpg",
  "imageAlt": "Presto EverSharp 08800 two-stage electric knife sharpener",
  "capacity": "Guide-set edge, degrees not stated",
  "power": "120V AC",
  "format": "2 stages: Sapphirite grind, Sapphirite hone",
  "bestFor": "Tight budgets and plain-edge kitchen or sport knives.",
  "skipIf": "You need serrated support or a 15\u00b0 stage \u2014 this is a non-serrated-focus machine.",
  "features": [
    "Blade guides hold the knife at the set angle",
    "Compact 8.12-inch-wide body per Presto dimensions",
    "Sapphirite sharpening wheels"
  ],
  "cons": [
    "No angle choice; guide degrees not stated",
    "One-year limited warranty"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00006IUWM?tag=countercrav0a-20",
  "sourceUrl": "https://www.gopresto.com",
  "sourceName": "Presto"
},
{
  "id": "chefschoice-hybrid-250",
  "asin": "B007MHEYW4",
  "name": "Chef'sChoice Hybrid 250 Knife Sharpener (20-Degree, 3-Stage)",
  "category": "knife-sharpeners",
  "image": "https://cdn.healthykitchen101.com/reviews/images/knife-sharpeners/cl592y4yz00032n882v6e27y4.jpg",
  "imageAlt": "Chef'sChoice Hybrid 250 knife sharpener in white",
  "capacity": "20\u00b0 triple-bevel edge",
  "power": "120V, 42W listed",
  "format": "3 stages: 2 electric diamond, 1 manual polish",
  "bestFor": "Compact Western-knife sharpening with serrated support and a hands-on finish.",
  "skipIf": "You need a true 15\u00b0 stage for Japanese-style blades.",
  "features": [
    "Electric shaping plus manual honing and polishing stage",
    "Straight-edge, serrated, cleaver and sports knives per maker",
    "Three-year limited warranty stated"
  ],
  "cons": [
    "Manual says not recommended for ceramic knives",
    "Do not use for scissors per manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B007MHEYW4?tag=countercrav0a-20",
  "sourceUrl": "https://chefschoice.com/products/chefschoice-hybrid-knife-sharpener-for-20-degree-knives-m250-white",
  "sourceName": "Chef'sChoice"
},
{
  "id": "presto-eversharp-08810",
  "asin": "B000TYBWJ0",
  "name": "Presto Professional EverSharp Electric Knife Sharpener 08810",
  "category": "knife-sharpeners",
  "image": "https://m.media-amazon.com/images/I/81kj43qfZzL.jpg",
  "imageAlt": "Presto Professional EverSharp 08810 three-stage electric knife sharpener with blade selector",
  "capacity": "Thick/medium/thin selector, degrees not stated",
  "power": "120V AC",
  "format": "3 stages: Sapphirite coarse, Sapphirite medium, ceramic hone",
  "bestFor": "Households sharpening thick hunting, medium chef and thin fillet or paring blades.",
  "skipIf": "Counter space is tight or serrated support is required \u2014 neither is stated for this model.",
  "features": [
    "Blade selector adjusts guides by thickness",
    "Extra-fine ceramic final honing wheel",
    "Suction-cup feet for stability"
  ],
  "cons": [
    "Long 13.50-inch body per Presto dimensions",
    "Selector degrees and serrated support not stated"
  ],
  "buyUrl": "https://www.amazon.com/dp/B000TYBWJ0?tag=countercrav0a-20",
  "sourceUrl": "https://www.gopresto.com",
  "sourceName": "Presto"
},
{
  "id": "waring-wks800",
  "asin": "B002NQXQFK",
  "name": "Waring Commercial WKS800 Three-Station Knife Sharpener",
  "category": "knife-sharpeners",
  "image": "https://pics.acitydiscount.com/pics/wst/peachtrader/n125698.webp",
  "imageAlt": "Waring Commercial WKS800 three-station knife sharpener",
  "capacity": "18\u00b0\u201322\u00b0 Western grinding range",
  "power": "120V, 60Hz",
  "format": "3 stations: coarse grind, fine grind, reverse stropping",
  "bestFor": "High-volume Western-knife sharpening in a commercial-style station.",
  "skipIf": "Japanese-style fine edges, small kitchens or tight budgets.",
  "features": [
    "Magnetized drawer captures metal shavings",
    "NSF and UL listed per Waring",
    "Reverse stropping wheel for burr removal and polish"
  ],
  "cons": [
    "Commercial-class price and footprint",
    "Serrated support not stated; 1-year limited warranty"
  ],
  "buyUrl": "https://www.amazon.com/dp/B002NQXQFK?tag=countercrav0a-20",
  "sourceUrl": "https://www.waring.com/electric-knife-sharpener/WKS800.html",
  "sourceName": "Waring"
},
{
  "id": "brita-large-elite-10-cup",
  "asin": "B0B3GK9RW6",
  "name": "Brita Large 10-Cup Pitcher with Elite Filter",
  "category": "water-filter-pitchers",
  "image": "https://m.media-amazon.com/images/I/61SevTh-ClL.jpg",
  "imageAlt": "Brita Large 10-Cup Pitcher with Elite Filter",
  "capacity": "10 cups",
  "power": "No power \u2014 gravity filter",
  "format": "Elite filter OB06, 120 gallons rated",
  "bestFor": "Most homes wanting certified lead reduction with low running cost and infrequent changes.",
  "skipIf": "Certified PFAS reduction or near-zero TDS is your goal \u2014 choose PUR PLUS or ZeroWater.",
  "features": [
    "Certified lead claim; chlorine and microplastics reduction listed",
    "120-gallon Elite filter, about six months for an average family",
    "Easy-fill lid and filter-life indicator"
  ],
  "cons": [
    "PFAS listings conflict; not a certified PFAS pick",
    "No fluoride or dissolved-solids reduction"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0B3GK9RW6?tag=countercrav0a-20",
  "sourceUrl": "https://www.brita.com/support/performance-data/brita-elite/",
  "sourceName": "Brita"
},
{
  "id": "pur-plus-11-cup-ppt111w",
  "asin": "B09LKTLVNR",
  "name": "PUR PLUS 11-Cup Pitcher (PPT111W)",
  "category": "water-filter-pitchers",
  "image": "https://www.pur.com/wp-content/uploads/product_ppt111w_pour_digital.png",
  "imageAlt": "PUR PLUS 11-Cup Pitcher PPT111W pouring water",
  "capacity": "11 cups",
  "power": "No power \u2014 gravity filter",
  "format": "PPF951K filter, 40 gallons rated",
  "bestFor": "Homes where a certified total PFAS claim matters most, alongside lead and microplastics.",
  "skipIf": "Frequent filter changes annoy you \u2014 Brita Elite lasts three times as long per filter.",
  "features": [
    "Lead and total PFAS claims for PPF951K filter",
    "Total PFAS test mix names seven compounds",
    "Microplastics reduction listed; filter-change light"
  ],
  "cons": [
    "40-gallon filter life raises cost per gallon",
    "Basic PUR filter does not carry lead or total PFAS claims"
  ],
  "buyUrl": "https://www.amazon.com/dp/B09LKTLVNR?tag=countercrav0a-20",
  "sourceUrl": "https://www.pur.com/wp-content/uploads/PUR_PDS_Pitcher_Filters_PPF951K.pdf",
  "sourceName": "PUR"
},
{
  "id": "zerowater-10-cup-ready-pour",
  "asin": "B0073PZ6O0",
  "name": "ZeroWater 10-Cup Ready-Pour Pitcher",
  "category": "water-filter-pitchers",
  "image": "https://zerowater.com/cdn/shop/files/8959ba0f0d4729bf5ccd876fa7db19bf1ea35212.png?v=1701725640&width=1200",
  "imageAlt": "ZeroWater 10-Cup Ready-Pour Pitcher with TDS meter",
  "capacity": "10 cups",
  "power": "No power \u2014 gravity filter",
  "format": "5-stage ion exchange, about 15 gallons rated",
  "bestFor": "Coffee, tea and taste goals where near-zero dissolved solids truly matter.",
  "skipIf": "Default family filtering on a budget \u2014 short filter life makes running cost high.",
  "features": [
    "Five-stage ion-exchange filter with included TDS meter",
    "Lead and PFOA/PFOS claims; chromium and mercury listed",
    "Change filter at meter reading 006"
  ],
  "cons": [
    "Short rated life, shorter in high-TDS water",
    "Low TDS reading is not proof of safety"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0073PZ6O0?tag=countercrav0a-20",
  "sourceUrl": "https://zerowater.com/blogs/filtration/why-should-i-change-my-zerowater-filter-when-the-tds-meter-reads-006",
  "sourceName": "ZeroWater"
},
{
  "id": "thermoworks-thermopop-2",
  "asin": "B0DC8FD41B",
  "name": "ThermoWorks ThermoPop 2 Instant-Read Meat Thermometer",
  "category": "meat-thermometers",
  "image": "https://cdn.shopify.com/s/files/1/0662/7999/7602/files/ThermoPop-2-thermopop-2-g01.jpg?v=1762382771",
  "imageAlt": "ThermoWorks ThermoPop 2 instant-read meat thermometer with large auto-rotating backlit display",
  "capacity": "Fixed 4.5-inch probe",
  "power": "Battery life about 4,000 hours rated",
  "format": "Instant-read, 2\u20133 second reads, \u00b11\u00b0F in cooking ranges",
  "bestFor": "Most kitchens that want real precision for chicken, burgers and steaks in a budget price class.",
  "skipIf": "You want the fastest possible reading or a folding probe \u2014 look at the Thermapen ONE instead.",
  "features": [
    "Large auto-rotating backlit display",
    "IP67 waterproof body; NIST-traceable calibration certificate included",
    "Stated range -58\u00b0F to 572\u00b0F; 2-year warranty"
  ],
  "cons": [
    "Probe does not fold \u2014 lives in a sheath",
    "Accuracy widens outside 14\u2013208\u00b0F per maker specs"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0DC8FD41B?tag=countercrav0a-20",
  "sourceUrl": "https://www.thermoworks.com/products/thermopop-2",
  "sourceName": "ThermoWorks"
},
{
  "id": "meater-pro",
  "asin": "B0CP8BPXKR",
  "name": "MEATER Pro Wireless Meat Thermometer (formerly MEATER 2 Plus)",
  "category": "meat-thermometers",
  "image": "https://cdn.shopify.com/s/files/1/0091/4204/2675/files/MEATER-PDP-Sized-Pro.png?v=1783978297",
  "imageAlt": "MEATER Pro wireless leave-in meat thermometer probe with charging dock",
  "capacity": "Wireless leave-in probe, no cable",
  "power": "Fast-charge probe; dock on 1 AAA battery",
  "format": "5 internal sensors plus ambient, app alerts, \u00b10.5\u00b0F",
  "bestFor": "Roast, smoker and rotisserie cooks who want continuous monitoring without opening the lid.",
  "skipIf": "You hate cooking with a phone, or mostly cook thin steaks and burgers.",
  "features": [
    "Ambient sensor rated to 1,000\u00b0F for searing and open flame",
    "App estimates time to ready; reports lowest internal reading",
    "Probe waterproof and dishwasher-safe per MEATER"
  ],
  "cons": [
    "No display on probe or charger \u2014 app only",
    "Bluetooth range depends on walls; warranty length not stated \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0CP8BPXKR?tag=countercrav0a-20",
  "sourceUrl": "https://support.meater.com/hc/en-us/articles/36499219428123-MEATER-Pro-Support-Guide",
  "sourceName": "MEATER support"
},
{
  "id": "thermoworks-thermapen-one",
  "asin": "B0DC8MWQ8K",
  "name": "ThermoWorks Thermapen ONE Instant-Read Meat Thermometer",
  "category": "meat-thermometers",
  "image": "https://m.media-amazon.com/images/I/317-Isls9TL.jpg",
  "imageAlt": "ThermoWorks Thermapen ONE instant-read meat thermometer with folding probe",
  "capacity": "Folding 4.3-inch probe",
  "power": "Battery life up to 2,000 hours rated",
  "format": "Instant-read, 1 second reads, \u00b10.5\u00b0F",
  "bestFor": "Frequent grillers who check many pieces and want the speed benchmark with a 5-year warranty.",
  "skipIf": "Budget is tight, or you prefer the current model \u2014 ThermoWorks is retiring the ONE for the NANO.",
  "features": [
    "360\u00b0 rotating display with automatic backlight; wakes when opened",
    "IP67 waterproof; calibration certificate included",
    "Stated range -58\u00b0F to 572\u00b0F; 5-year warranty"
  ],
  "cons": [
    "Premium price class",
    "Retiring model \u2014 stock, colors and sellers can disappear; confirm exact listing"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0DC8MWQ8K?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0DC8MWQ8K",
  "sourceName": "Amazon listing"
},
{
  "id": "hamilton-beach-fresh-grind-80335",
  "asin": "B005EPRFKO",
  "name": "Hamilton Beach Fresh Grind Electric Coffee Grinder 80335",
  "category": "spice-grinders",
  "image": "https://m.media-amazon.com/images/I/31sxSUIcdYL._SL500_.jpg",
  "imageAlt": "Hamilton Beach Fresh Grind 80335 electric grinder in black with removable stainless steel bowl",
  "capacity": "4.5 oz removable stainless bowl, up to 12 cups of coffee",
  "power": "125 watts listed",
  "format": "Blade grinder, press-and-hold, hidden cord storage",
  "bestFor": "Budget-first cooks grinding peppercorns, seeds and everyday blends with easy cleanup.",
  "skipIf": "You grind coffee and strong spices daily in one bowl, or want a storage lid.",
  "features": [
    "Removable stainless steel bowl, dishwasher-safe per listing",
    "Stainless steel blades for beans, spices and seeds",
    "Hidden cord storage in the base"
  ],
  "cons": [
    "Coffee-first design; no grind settings, one bowl only",
    "Model suffixes vary across listings \u2014 verify exact model; warranty not stated consistently \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B005EPRFKO?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B005EPRFKO",
  "sourceName": "Amazon listing"
},
{
  "id": "secura-sp-7412",
  "asin": "B079PMWD1B",
  "name": "Secura Electric Coffee and Spice Grinder SP-7412 (2 Bowls)",
  "category": "spice-grinders",
  "image": "https://c1.neweggimages.com/sellingpilot/modules/product/a-plus/70d52257f010210b30aecb86982973626a024198789cb32c7a13595e49e8ea77.jpg",
  "imageAlt": "Secura SP-7412 electric coffee and spice grinder with two removable stainless steel bowls",
  "capacity": "70 g stated capacity, two removable stainless bowls",
  "power": "200 watts listed, 120 volts",
  "format": "2-blade grinder bowl + 4-blade chopper bowl, safety lock",
  "bestFor": "Households grinding coffee and spices who want no flavor carryover.",
  "skipIf": "Your blends depend on cinnamon, cloves or coconut \u2014 maker warns against very hard foods.",
  "features": [
    "Two removable bowls keep coffee and spices separate",
    "Safety lock and overheat protection stated",
    "Two-year warranty stated in listing"
  ],
  "cons": [
    "Warns against cinnamon, cloves and coconut",
    "Smaller 70 g capacity; two bowls and lids to store"
  ],
  "buyUrl": "https://www.amazon.com/dp/B079PMWD1B?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B079PMWD1B",
  "sourceName": "Amazon listing"
},
{
  "id": "cuisinart-sg-10",
  "asin": "B001C2GWTI",
  "name": "Cuisinart Spice and Nut Grinder SG-10",
  "category": "spice-grinders",
  "image": "https://slimages.macysassets.com/is/image/MCY/products/9/optimized/13386999_fpx.tif",
  "imageAlt": "Cuisinart SG-10 spice and nut grinder in stainless steel and black",
  "capacity": "Up to 90 g removable stainless bowl",
  "power": "200 watts listed",
  "format": "Push-top control, safety interlock, storage lid",
  "bestFor": "Spice-first cooks grinding full blends often who want the largest bowl here.",
  "skipIf": "You grind only occasionally, or need two bowls for coffee plus spices.",
  "features": [
    "Specially designed stainless blades for spices and nuts",
    "Storage lid keeps extra blend in the bowl",
    "Dishwasher-safe lid and removable bowl; limited 18-month warranty stated"
  ],
  "cons": [
    "Premium price class; no grind-size dial",
    "Plastic lid can hold strong spice smells; voltage not stated consistently \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B001C2GWTI?tag=countercrav0a-20",
  "sourceUrl": "https://www.macys.com/shop/product/cuisinart-sg-10-spice-nut-grinder?id=9503320",
  "sourceName": "Macy's listing"
},
{
  "id": "inkbird-isv-100w",
  "asin": "B07RNWJZNR",
  "name": "Inkbird ISV-100W WiFi Sous Vide Cooker",
  "category": "sous-vide-cookers",
  "image": "https://www.inkbird.com/cdn/shop/files/isv-100w-sous-vide-machine-overview.png?v=1723619005",
  "imageAlt": "Inkbird ISV-100W WiFi sous vide immersion circulator product overview",
  "capacity": "Rated 15L bath",
  "power": "1000W",
  "format": "LCD touch controls + 2.4GHz WiFi app, 77\u2013210\u00b0F",
  "bestFor": "Budget cooks who want screen plus app and family-size baths.",
  "skipIf": "You have only shallow pots, or want a published flow rate and longer warranty.",
  "features": [
    "Temperature control accuracy listed at 1\u00b0F / 0.1\u00b0C",
    "Timer up to 99 hours 59 minutes; low-water alarm",
    "Preset recipes on screen or in the app"
  ],
  "cons": [
    "Not dishwasher safe; head must stay dry, no waterproof rating",
    "Flow rate not stated by maker \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07RNWJZNR?tag=countercrav0a-20",
  "sourceUrl": "https://www.inkbird.com/collections/all/products/wifi-sous-vide-cooker-isv-100w",
  "sourceName": "Inkbird"
},
{
  "id": "breville-joule-turbo-bsv600",
  "asin": "B0C384T4P2",
  "name": "Breville Joule Turbo Sous Vide BSV600PSS",
  "category": "sous-vide-cookers",
  "image": "https://assets.breville.com/cdn-cgi/image/format=auto,width=1300/BSV600/BSV600_CAROUSEL1.png",
  "imageAlt": "Breville Joule Turbo BSV600 sous vide immersion circulator in polished stainless steel",
  "capacity": "Up to 10 gal covered/insulated per maker",
  "power": "1100W",
  "format": "App-only control via Breville+, magnetic foot + clip",
  "bestFor": "Small kitchens and cooks who like guided, app-led cooking.",
  "skipIf": "You want buttons on the unit, or worry about long-term app support.",
  "features": [
    "Turbo mode: maker claim of about half time for select recipes",
    "Visual Doneness and Primetime serving guidance in app",
    "About 1.85 x 1.85 x 12.28 in, about 2.09 lb"
  ],
  "cons": [
    "No screen and no buttons \u2014 phone required for every setting",
    "Accuracy, flow and top temperature not published by Breville \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0C384T4P2?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0C384T4P2",
  "sourceName": "Amazon listing"
},
{
  "id": "anova-precision-cooker-3",
  "asin": "B0BQ9F56WV",
  "name": "Anova Precision Cooker 3.0 Sous Vide",
  "category": "sous-vide-cookers",
  "image": "https://anovaculinary.com/cdn/shop/files/Polecat_---rack-of-lamb-07.jpg?v=1676059152&width=1500",
  "imageAlt": "Anova Precision Cooker sous vide bath with rack of lamb",
  "capacity": "Stockpot to large container with lid",
  "power": "1100W",
  "format": "Two-line touchscreen + dual-band WiFi app",
  "bestFor": "Most homes that want one circulator for weeknights and batch cooking.",
  "skipIf": "Budget is strict, or you want the absolute smallest stick.",
  "features": [
    "\u00b10.2\u00b0F accuracy and 8 L/min flow published by maker",
    "Adjustable detachable clamp; removable skirt for cleaning",
    "IPX7 water and splash resistant; two-year stated warranty"
  ],
  "cons": [
    "Premium class over the budget pick",
    "Some guided app content sits behind an optional subscription"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0BQ9F56WV?tag=countercrav0a-20",
  "sourceUrl": "https://anovaculinary.com/products/anova-precision-cooker-3",
  "sourceName": "Anova Culinary"
},
{
  "id": "anova-precision-cooker-nano-3",
  "asin": "B0BQ93XGWC",
  "name": "Anova Precision Cooker Nano 3.0 Sous Vide",
  "category": "sous-vide-cookers",
  "image": "https://anovaculinary.com/cdn/shop/files/Anova_Nano_2.jpg?v=1676059045&width=1500",
  "imageAlt": "Anova Precision Cooker Nano sous vide circulator",
  "capacity": "Smaller baths and stockpots",
  "power": "850W per maker",
  "format": "Two-line touchscreen + dual-band WiFi app",
  "bestFor": "Small households and drawer storage with flagship-style controls.",
  "skipIf": "You batch-cook in large containers and need fast recovery.",
  "features": [
    "\u00b10.2\u00b0F accuracy and 7 L/min flow published by maker",
    "About 12.8 in tall, about 1.54 lb; IPX7 resistant",
    "Two-year stated warranty"
  ],
  "cons": [
    "Slower heat-up in a large bath at 850W",
    "Some listings say 800W / 8 L/min \u2014 maker figures used here"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0BQ93XGWC?tag=countercrav0a-20",
  "sourceUrl": "https://anovaculinary.com/products/anova-precision-cooker-nano-3",
  "sourceName": "Anova Culinary"
},
{
  "id": "instant-pot-accu-slim",
  "asin": "B07898VZN9",
  "name": "Instant Pot Accu Slim Sous Vide Immersion Circulator",
  "category": "sous-vide-cookers",
  "image": "https://m.media-amazon.com/images/I/61A3Sc763eL.jpg",
  "imageAlt": "Instant Pot Accu Slim sous vide immersion circulator with touchscreen",
  "capacity": "Stockpot or large inner pot; max bath not stated",
  "power": "800W",
  "format": "Digital touchscreen, no app",
  "bestFor": "Simple cooking with no pairing, account or phone.",
  "skipIf": "You want remote monitoring or published accuracy and flow.",
  "features": [
    "Touchscreen time and temperature on the unit",
    "Clamps to a stockpot or large Instant Pot inner pot",
    "Timer to 72 hours in manual-based sources"
  ],
  "cons": [
    "Temperature range conflicts: 68\u2013203\u00b0F manual-based vs 104\u2013195\u00b0F in some listings",
    "Accuracy and flow not stated \u2014 verify listing/manual and exact suffix"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07898VZN9?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07898VZN9",
  "sourceName": "Amazon listing"
},
{
  "id": "hamilton-beach-29982",
  "asin": "B0BLXGJ27V",
  "name": "Hamilton Beach 2 Lb Bread Maker 29982",
  "category": "bread-makers",
  "image": "https://hamiltonbeach.com/media/pdphero/29982MN-hero.jpg",
  "imageAlt": "Hamilton Beach 2 Lb Bread Maker 29982 with removable pan and accessories",
  "capacity": "1, 1.5 or 2 lb vertical loaf",
  "power": "550W",
  "format": "12 cycles, 3 crust settings, delay start on certain cycles",
  "bestFor": "Budget and first-time bakers who want gluten-free and dough cycles.",
  "skipIf": "You want a horizontal sandwich loaf or an automatic add-in dispenser.",
  "features": [
    "Gluten-free, whole grain, French, sweet, dough and express cycles",
    "PFAS-free nonstick pan and paddle listed dishwasher safe",
    "One-hour keep warm after baking"
  ],
  "cons": [
    "Delay timer works only on certain cycles \u2014 verify listing/manual",
    "One-year stated warranty"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0BLXGJ27V?tag=countercrav0a-20",
  "sourceUrl": "https://hamiltonbeach.com/2lb-bread-maker-black-29982",
  "sourceName": "Hamilton Beach"
},
{
  "id": "cuisinart-cbk-110nas",
  "asin": "B07C8V4FDR",
  "name": "Cuisinart Compact Automatic Bread Maker CBK-110NAS",
  "category": "bread-makers",
  "image": "https://i5.walmartimages.com/seo/Cuisinart-Compact-Automatic-Bread-Maker-CBK-110NAS_38d34a73-cded-4132-b9c3-a84fc868325e.c8cf38079fb4f5b82fc5db5bcff79727.jpeg",
  "imageAlt": "Cuisinart Compact Automatic Bread Maker CBK-110NAS in stainless steel",
  "capacity": "1, 1.5 or 2 lb vertical loaf",
  "power": "550W",
  "format": "12 programs, 3 crust shades, 13-hour delay timer",
  "bestFor": "Small kitchens that still want full-size loaf options.",
  "skipIf": "You want a horizontal loaf or a dishwasher-safe pan.",
  "features": [
    "Compact body, roughly 10.25 x 13.25 x 11.25 in",
    "Gluten-free, artisan dough, jam, cake and bake programs",
    "Three-year stated limited warranty"
  ],
  "cons": [
    "Pan described as hand-wash in sources checked \u2014 verify listing/manual",
    "Vertical loaf shape"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07C8V4FDR?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07C8V4FDR",
  "sourceName": "Amazon listing"
},
{
  "id": "zojirushi-virtuoso-plus-bb-pdc20ba",
  "asin": "B07BQ28TQ6",
  "name": "Zojirushi Home Bakery Virtuoso Plus BB-PDC20BA",
  "category": "bread-makers",
  "image": "https://ak1.ostkcdn.com/images/products/is/images/direct/626707007b2d1e647048226836feb10dbaa10c85/Zojirushi-BB-PDC20BA-Virtuoso-Plus-Breadmaker-2lb.-Bundle.jpg",
  "imageAlt": "Zojirushi Home Bakery Virtuoso Plus BB-PDC20BA breadmaker with course list on the lid",
  "capacity": "1.5\u20132 lb horizontal loaf",
  "power": "700W",
  "format": "15 courses, dual blades, dual heaters, 13-hour delay timer",
  "bestFor": "Frequent bakers and sandwich households who bake weekly.",
  "skipIf": "Counter space or budget is tight, or you bake only occasionally.",
  "features": [
    "Gluten-free, vegan, salt-free, sugar-free and sourdough starter courses",
    "Three homemade memory settings for custom cycles",
    "Rapid course about 2 hours 25 minutes"
  ],
  "cons": [
    "About 18 x 10.5 x 12.875 in and roughly 24 lb",
    "One-year stated warranty at a premium budget class"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07BQ28TQ6?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07BQ28TQ6",
  "sourceName": "Amazon listing"
},
{
  "id": "panasonic-sd-r2550",
  "asin": "B0B6GPNQBN",
  "name": "Panasonic Automatic Bread Maker SD-R2550",
  "category": "bread-makers",
  "image": "https://m.media-amazon.com/images/I/61UgMiFRWRL.jpg",
  "imageAlt": "Panasonic SD-R2550 automatic bread maker with twenty preset programs listed on the panel",
  "capacity": "M, L, XL settings, up to 2 lb listed",
  "power": "550W",
  "format": "20 presets, raisin/nut dispenser, dual temperature sensors",
  "bestFor": "Add-in bread households and bakers who like deep preset menus.",
  "skipIf": "You want the simplest menu, or cannot verify the exact regional model.",
  "features": [
    "Gluten-free, French, whole wheat, pizza and sourdough starter presets",
    "Dual sensors read internal and room temperature",
    "Three crust settings"
  ],
  "cons": [
    "Delay-timer length not stated in sources checked \u2014 verify listing/manual",
    "Stated warranty not stated in sources checked \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0B6GPNQBN?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0B6GPNQBN",
  "sourceName": "Amazon listing"
},
{
  "id": "zojirushi-maestro-bb-ssc10",
  "asin": "B06ZYH6NYD",
  "name": "Zojirushi Home Bakery Maestro BB-SSC10WZ",
  "category": "bread-makers",
  "image": "https://content.abt.com/image.php/cd59fecbdaf8f61c4530cc4b0d374bd6?image=/images/products/BDP_Images/big_BBSSC10.jpg&ck=2&width=750&height=750&canvas",
  "imageAlt": "Zojirushi Home Bakery Maestro BB-SSC10 one pound breadmaker in premium white",
  "capacity": "1 lb vertical loaf",
  "power": "450W",
  "format": "15 courses, Auto Add Dispenser, double heater, 13-hour delay timer",
  "bestFor": "One and two person households and specialty-course bakers.",
  "skipIf": "Your household needs two pound loaves or a viewing window.",
  "features": [
    "Gluten-free, vegan, salt-free and sugar-free courses",
    "Three homemade memory settings; quick course about 2 hours 20 minutes",
    "Narrow body, about 8.88 in wide"
  ],
  "cons": [
    "Tall body, about 13.63 in high and roughly 16 lb",
    "Stated warranty not stated in sources checked \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B06ZYH6NYD?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B06ZYH6NYD",
  "sourceName": "Amazon listing"
},
{
  "id": "ninja-neverclog-jc151",
  "asin": "B0BR8HZL9V",
  "name": "Ninja NeverClog Cold Press Juicer JC151",
  "category": "juicers",
  "image": "https://images.bloomingdalesassets.com/is/image/BLM/products/5/optimized/15339885_fpx.tif?wid=800&qlt=100,0&layer=comp&op_sharpen=0&resMode=bilin&op_usm=0.7,1.0,0.5,0&fmt=jpeg&4msn=.jpg",
  "imageAlt": "Ninja NeverClog JC151 cold press juicer with juice jug and pulp container",
  "capacity": "36 oz pulp container; jug size records conflict",
  "power": "150W",
  "format": "Cold-press auger, two pulp filters, reverse, anti-drip lever",
  "bestFor": "First-time cold-press owners who want pulp choice and easy cleanup on a budget.",
  "skipIf": "You juice large daily batches, or want a long warranty and big hopper.",
  "features": [
    "Less Pulp and Lots of Pulp interchangeable filters",
    "Dishwasher-safe juice-contact parts; about 7.94 lb",
    "About 12.11 x 7.15 x 15.93 in; one-year limited warranty"
  ],
  "cons": [
    "Auger RPM not stated \u2014 verify listing/manual",
    "Jug capacity records conflict \u2014 confirm included jug on listing"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0BR8HZL9V?tag=countercrav0a-20",
  "sourceUrl": "https://www.sharkninja.com/ninja-neverclog-cold-press-juicer/JC151.html?country=US",
  "sourceName": "SharkNinja"
},
{
  "id": "omega-mm900hds",
  "asin": "B07XPPNFQQ",
  "name": "Omega MM900HDS Celery Juicer",
  "category": "juicers",
  "image": "https://i5.walmartimages.com/asr/2fb42d4f-f4ad-4abe-9ebd-fb2d9f0b5e8f.63e2b8d92a0b674806efaf01237ba8dc.jpeg",
  "imageAlt": "Omega MM900HDS horizontal masticating celery juicer with vegetables and green juice",
  "capacity": "Continuous pulp ejection; separate juice and pulp containers",
  "power": "200W, 80 RPM",
  "format": "Horizontal masticating, celery + standard end caps, adjustable pressure",
  "bestFor": "Celery, kale, wheatgrass and herb routines several times a week.",
  "skipIf": "You want whole apples fast, or only have a narrow vertical counter spot.",
  "features": [
    "Dedicated celery end cap with green insert raises back-pressure",
    "15-year parts and performance warranty stated",
    "Dual-stage juicing screen in listing records"
  ],
  "cons": [
    "Narrow chute around 1.5 in in listing records \u2014 cut hard produce small",
    "Check manual continuous-run limit for large batches"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07XPPNFQQ?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07XPPNFQQ",
  "sourceName": "Amazon listing"
},
{
  "id": "nama-j2",
  "asin": "B0DSXYQY6S",
  "name": "Nama J2 Cold Press Juicer",
  "category": "juicers",
  "image": "https://www.ukjuicers.com/wp-content/uploads/2022/03/Nama-J2-Juicer-in-Black.jpg",
  "imageAlt": "Nama J2 cold press juicer in black with carrots and green apples",
  "capacity": "Self-feeding hopper; maker-stated 20\u201330 oz juice per load",
  "power": "200W, 50 RPM",
  "format": "Vertical cold-press, whole-recipe hopper, two strainers",
  "bestFor": "Families and daily juicers who want hands-free batches and long coverage.",
  "skipIf": "Your kitchen is small, you juice occasionally, or you hate hand-washing parts.",
  "features": [
    "Load a whole recipe and let the auger feed itself",
    "15-year all-parts warranty stated for household use",
    "About 9.8 x 9.0 x 17.7 in, about 12.1 lb with chamber set"
  ],
  "cons": [
    "Premium class; tall machine wants a permanent counter spot",
    "Produce-contact parts hand-washed; no frozen ingredients or ice per manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0DSXYQY6S?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0DSXYQY6S",
  "sourceName": "Amazon listing"
},
{
  "id": "breville-juice-fountain-compact-bje200xl",
  "asin": "B000MDHH06",
  "name": "Breville Juice Fountain Compact BJE200XL",
  "category": "juicers",
  "image": "https://cdn.homecrux.com/wp-content/uploads/2025/04/Breville-BJE200XL-Juice-Fountain-Compact-Centrifugal-Juicer.jpg",
  "imageAlt": "Breville Juice Fountain Compact BJE200XL centrifugal juicer with juice jug",
  "capacity": "25 fl oz jug with froth separator; 1.6 qt pulp container",
  "power": "700W",
  "format": "Centrifugal, one speed, 3-inch chute, pulp inside footprint",
  "bestFor": "Small kitchens juicing apples, carrots and citrus fast.",
  "skipIf": "You juice leafy greens daily, need quiet mornings, or store juice for later.",
  "features": [
    "Wide chute takes whole small apples with little prep",
    "Removable parts listed dishwasher safe; cleaning brush included",
    "One-year limited warranty stated"
  ],
  "cons": [
    "RPM records conflict \u2014 not stated, verify listing/manual",
    "Loud and foamy compared with cold-press picks"
  ],
  "buyUrl": "https://www.amazon.com/dp/B000MDHH06?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B000MDHH06",
  "sourceName": "Amazon listing"
},
{
  "id": "hamilton-beach-big-mouth-67601a",
  "asin": "B00E0IBKLQ",
  "name": "Hamilton Beach Big Mouth Juicer 67601A",
  "category": "juicers",
  "image": "https://m.media-amazon.com/images/I/41CjwOQHZzS._SS520_.jpg",
  "imageAlt": "Hamilton Beach Big Mouth 67601A centrifugal juicer with a glass of orange juice",
  "capacity": "80 oz pulp bin listed; juice cup not included in records checked",
  "power": "800W",
  "format": "Centrifugal, one speed, extra-large 3-inch Big Mouth chute",
  "bestFor": "Beginners and occasional juicers who want whole-fruit speed for the least money.",
  "skipIf": "You juice celery and greens daily, or noise at breakfast is a problem.",
  "features": [
    "Whole apple, peeled orange or handful of carrots fits the chute",
    "Removable parts described dishwasher safe and BPA free",
    "3-year limited warranty listed"
  ],
  "cons": [
    "One specification table conflicts with the 800W headline \u2014 verify listing/manual",
    "RPM not stated \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00E0IBKLQ?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00E0IBKLQ",
  "sourceName": "Amazon listing"
},
{
  "id": "farberware-fdw05asbwha",
  "asin": "B07VR22832",
  "name": "Farberware FDW05ASBWHA Countertop Dishwasher with 5-Liter Tank",
  "category": "countertop-dishwashers",
  "image": "https://m.media-amazon.com/images/I/71a9VHdSx6L.jpg",
  "imageAlt": "Farberware FDW05ASBWHA countertop dishwasher with viewing window and touch controls",
  "capacity": "About 2 place settings, 5-liter built-in tank",
  "power": "750W, 120V per manual",
  "format": "Tank or faucet hookup, 5 programs, LED touch controls",
  "bestFor": "Renters with pull-down sprayers, dorms and RVs \u2014 no hookup needed.",
  "skipIf": "You cook for three or more, own oversized plates, or the listing price looks inflated.",
  "features": [
    "Normal, Rapid, Baby Care, Glass and Fruit Wash programs",
    "About 17.3 in tall per manual; viewing window",
    "Steam-assisted Baby Care cycle for bottles"
  ],
  "cons": [
    "Reseller pricing warning \u2014 buy only near normal budget class, confirm seller",
    "Dimensions and weight conflict between manual and listings \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07VR22832?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07VR22832",
  "sourceName": "Amazon listing"
},
{
  "id": "comfee-cdc22p2aww",
  "asin": "B096RYWSQM",
  "name": "COMFEE CDC22P2AWW Countertop Dishwasher, 6 Place Settings",
  "category": "countertop-dishwashers",
  "image": "https://static1.makeuseofimages.com/wordpress/wp-content/uploads/2023/06/comfee-cdc22p2aww-countertop-dishwasher.jpg",
  "imageAlt": "COMFEE CDC22P2AWW white countertop dishwasher with Energy Star label",
  "capacity": "6 place settings, plates to 10 in, up to 70 pieces",
  "power": "120V; wattage not stated \u2014 verify listing/manual",
  "format": "Faucet hookup, no tank, 8 programs, Energy Star",
  "bestFor": "Most apartments with a standard threaded faucet and daily cooking.",
  "skipIf": "Your faucet is a pull-down sprayer, or you need the tap free while it runs.",
  "features": [
    "Heavy, Normal, Baby-Care, ECO, Glass, Speed 45 min, Rinse, Mini-Party",
    "Energy Star certified; Speed water use listed as low as about 2.77 gal",
    "About 21.6 in wide, 17.2 in tall, about 46 lb"
  ],
  "cons": [
    "Noise figure conflicts between sources \u2014 verify listing/manual",
    "Depth figures vary slightly between listings \u2014 measure before ordering"
  ],
  "buyUrl": "https://www.amazon.com/dp/B096RYWSQM?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B096RYWSQM",
  "sourceName": "Amazon listing"
},
{
  "id": "black-decker-bcd6w",
  "asin": "B0773QXFH3",
  "name": "BLACK+DECKER BCD6W Countertop Dishwasher, 6 Place Settings",
  "category": "countertop-dishwashers",
  "image": "https://m.media-amazon.com/images/I/81NJKAqkDuL.jpg",
  "imageAlt": "BLACK+DECKER BCD6W countertop dishwasher with dark glass door",
  "capacity": "6 place settings, plates to 10 in",
  "power": "110-120V per sources; wattage not stated \u2014 verify listing/manual",
  "format": "Faucet quick-connect, 7 programs, stainless interior",
  "bestFor": "Buyers who want a stainless interior and delay start up to 24 hours.",
  "skipIf": "The COMFEE sits in a lower budget class where you shop, or plates exceed 10 in.",
  "features": [
    "Intensive, Normal, Eco, Glass, 90 Minutes, Rapid and Soak programs",
    "LED touch controls, child lock, rinse aid dispenser",
    "Energy Star certified; one-year limited warranty stated"
  ],
  "cons": [
    "Height and depth figures conflict between maker sources \u2014 verify listing/manual",
    "Residual-heat drying leaves plastics damp without rinse aid"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0773QXFH3?tag=countercrav0a-20",
  "sourceUrl": "https://www.blackanddecker.com/products/bcd6w",
  "sourceName": "BLACK+DECKER"
},
{
  "id": "comfee-cdc17p2aww-miniplus",
  "asin": "B09QC9947J",
  "name": "COMFEE CDC17P2AWW Miniplus Countertop Dishwasher with 6-Liter Tank",
  "category": "countertop-dishwashers",
  "image": "https://householdme.s3.eu-north-1.amazonaws.com/2026/11/97942f3c-comfee-countertop-dishwasher-cdc17p2aww-8.png",
  "imageAlt": "COMFEE CDC17P2AWW Miniplus tank countertop dishwasher on a kitchen counter",
  "capacity": "2 place settings, plates to about 10.5 in, 6-liter tank",
  "power": "120V; wattage not stated \u2014 verify listing/manual",
  "format": "Tank or faucet hose, UV hygiene, auto-open door",
  "bestFor": "Couples who want tank freedom, hygiene cycles and hands-off drying.",
  "skipIf": "Cabinet gap cannot clear the taller body, or you need six-place capacity.",
  "features": [
    "Auto-open door releases steam for better drying",
    "UV hygiene and baby-care functions listed",
    "About 41.3 lb; quick-connect hose and pitcher included per listing"
  ],
  "cons": [
    "Program count conflicts: 5 named cycles vs 7 programs \u2014 verify listing/manual",
    "About 18.3 in tall; needs tank-filling clearance"
  ],
  "buyUrl": "https://www.amazon.com/dp/B09QC9947J?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B09QC9947J",
  "sourceName": "Amazon listing"
},
{
  "id": "danby-ddw621wdb",
  "asin": "B01I6MHNQC",
  "name": "Danby DDW621WDB Countertop Dishwasher, 6 Place Settings",
  "category": "countertop-dishwashers",
  "image": "https://www.danby.com/en-us/wp-content/uploads/sites/3/2025/08/ddw621wdb-closed-right.jpg",
  "imageAlt": "Danby DDW621WDB white countertop dishwasher",
  "capacity": "6 place settings with silverware basket",
  "power": "600W, 120V per maker",
  "format": "Faucet quick-connect, 6 cycles, stainless interior, 52 dB",
  "bestFor": "Open-plan studios where the dishwasher runs within earshot.",
  "skipIf": "You want the widest program list, or availability and seller cannot be confirmed.",
  "features": [
    "Maker-rated 52 decibels; Energy Star certified",
    "Delay start 2, 4, 6 or 8 hours; LED display",
    "Water use up to 3.1 gal per wash per maker; 12-month parts and labor warranty"
  ],
  "cons": [
    "Cycle names vary between Danby sources \u2014 verify listing/manual",
    "Out-of-stock signals on maker and retailer pages \u2014 confirm seller first"
  ],
  "buyUrl": "https://www.amazon.com/dp/B01I6MHNQC?tag=countercrav0a-20",
  "sourceUrl": "https://www.danby.com/en-us/shop/ddw621wdb/",
  "sourceName": "Danby"
},
{
  "id": "frigidaire-efr840",
  "asin": "B07YT1RLZC",
  "name": "Frigidaire EFR840 Retro 3.2 Cu Ft Two-Door Mini Fridge",
  "category": "mini-fridges",
  "image": "data:image/webp;base64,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",
  "imageAlt": "Frigidaire EFR840 retro two-door mini fridge product photo",
  "capacity": "3.2 cu ft total; top freezer about 0.25 cu ft",
  "power": "Energy Star not highlighted; annual use not stated consistently \u2014 verify listing/manual",
  "format": "Retro two-door, two glass shelves, crisper, side bottle opener",
  "bestFor": "Dorm corners where retro style matters and frozen storage is light.",
  "skipIf": "You need serious frozen storage, certified energy rating, or guaranteed stock.",
  "features": [
    "Two-door retro body with separate small top freezer",
    "Two glass shelves and crisper drawer",
    "Side bottle opener; about 40 lb in sources checked"
  ],
  "cons": [
    "Tiny freezer \u2014 style beats frozen space",
    "Dimensions and freezer figures conflict across color suffixes; stock has looked low \u2014 verify exact listing"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07YT1RLZC?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07YT1RLZC",
  "sourceName": "Amazon listing"
},
{
  "id": "black-decker-bcrk25v",
  "asin": "B01DZQI700",
  "name": "BLACK+DECKER BCRK25V 2.5 Cu Ft Compact Mini Fridge",
  "category": "mini-fridges",
  "image": "data:image/webp;base64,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",
  "imageAlt": "BLACK+DECKER BCRK25V compact single-door mini fridge product photo",
  "capacity": "2.5 cu ft single door; internal freezer compartment",
  "power": "Energy Star certified, R600a; annual kWh not stated by maker \u2014 verify listing/manual",
  "format": "Single door, about 26.6 in tall, reversible door, manual defrost",
  "bestFor": "Under-desk spots and tight dorm rooms chilling drinks, snacks and leftovers.",
  "skipIf": "Frozen meals or ice cream are the priority \u2014 no separate freezer door.",
  "features": [
    "Two full-width slide-out glass shelves",
    "Door storage for two-liter bottles plus can dispenser",
    "Reversible door, leveling legs, recessed handle"
  ],
  "cons": [
    "Internal chiller compartment, not a separate freezer",
    "Noise figure not stated by maker \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B01DZQI700?tag=countercrav0a-20",
  "sourceUrl": "https://www.blackanddecker.com/products/bcrk25v",
  "sourceName": "BLACK+DECKER"
},
{
  "id": "midea-whd-113fss1",
  "asin": "B00MWXSFM8",
  "name": "Midea WHD-113FSS1 3.1 Cu Ft Two-Door Mini Fridge",
  "category": "mini-fridges",
  "image": "data:image/webp;base64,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",
  "imageAlt": "Midea WHD-113FSS1 two-door mini fridge with separate freezer product photo",
  "capacity": "3.1 cu ft total; 0.92 cu ft separate freezer, 2.16 cu ft fresh food",
  "power": "Energy Star, about 270 kWh/yr, R600a",
  "format": "True two-door, LED light, reversible door, crisper",
  "bestFor": "Most dorm rooms, roommates sharing, and regular frozen food.",
  "skipIf": "Strict under-desk height or a hall size cap below about 32.95 inches.",
  "features": [
    "Separate freezer door, stated range minus 11.2 to 5\u00b0F",
    "LED interior light, glass shelves, crisper drawer",
    "Maker-based noise figure about 42 dBA in summaries \u2014 verify manual"
  ],
  "cons": [
    "Tallest, heaviest and priciest pick here",
    "Amp draw not stated in sources checked \u2014 verify rating plate against dorm rules"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00MWXSFM8?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00MWXSFM8",
  "sourceName": "Amazon listing"
},
{
  "id": "dezin-15l-electric-hot-pot",
  "asin": "B07T2H3G4S",
  "name": "Dezin 1.5L Electric Hot Pot",
  "category": "electric-hot-pots",
  "image": "data:image/webp;base64,UklGRho/AABXRUJQVlA4IA4/AAAwiQGdASogAyADPpVKn0ylpCatolS40bASiWdu/Ax/9RP5+SYG+y0HApjP7E+k1yX3kxl7vfrL+x5rvt3e3/5/qq/VnUV9PX+A9G/nQ+pb/J+jz1Se9J/vRk871/3Q8R/Pn8z/g/3a+OXDX8r4I/eLON/Y99Px5+mPYF/Lf635+URrrX9h+1XsO+8f2n0v53n37+o9gT/BelPfv+qewL+ofWG/2PLl9f+wn+yHXW9KoQlUtLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLuhpnw0tLueaG/6asNHUnIK6sNHUnIK6sNHUnIK6sMxXe6K51hMfvIBJEUpXd7Vq5rDR1JyCurDR1JyCurDR1JyCnA2KFA74X3+cvMib6gXqqYcX0Et4+Tic34tejnO4fKjqmyiE6d7gFulHkemSNb88mnqotHUnIK6sNHUnIK6sNHUj9t27pWq/So1OGrjHOv/7cRcsHz7I0VnYp7c9kryHNc6Huc78rt2w/AM7nfM/WcY0gc+m+oBb/GzU5P21yX+uDTr4WYoSt+hdBMlbm8bPlxFO6zs0Ou4D1S0u6GmfDS0uKkbyZerpu0Z5fDUcfeTMVlkTGwbPQbkd1aBgpnY1mWPzZu7oEIW1bnPDnQiz/nUMJJ7ChmZs5+ViDL4DuI5UvZCJUT0zOFMck09dLzuw0z4aWl3Q0z4SQUK3GoIYr2kM9dRc6sPpUY6VvWVBTf/w81/+UXSUKOgb6jQnS5wcUsdo+4mLi2bhMsBHjEBZXVu5IDZK6Wuf05vEWhS+AD/rMWJOlnsvskz2tIkTqjeRHixb1pdoy7GlCh8IvBfUxxICvxSMUkH3GmDPUaZ8NLS7oaZ8NJ8VtccUHsOfNf+CU23Pi2zWI5/RwfIE3Cji+uhSYHHxX1YO4UmEEBs3mNjCWFYLHHcnUnWMRADJ8J8YVJvX3SiMdIoFf4K94xYExRkCoUdU5TvIag/0MTmRiswA1NU9iwqo0AzIig67kxluWi0F1leBmNCQZWzB38Bb2TIDYOdvpFFAFXcK/TmpdXlo80Kr1RxW4aWl3Q0z4aWlxjgQjv283YlKnuhD8vMbv0oXeSUR0PsS0ENEvQbJCLXO+snQy0/wCvjatMUKAWCQD9jimBiaR4PjEcxljxGspkZ6Xb3NLDTVkuqLFCHlX/BY1tvnr8oLZXOVC1TeskDYv0trQXl8XMRwG92IBVsBlI1FZVtITJNnQkbQxJKHliKnUa8Gl8SZc4mq3crX68esUT0Z1NkXBzN9MqFAEx7oaZ8NLS7oaZ8JMX4NYrOyn00jQHq9Msu4Wf7XXr29utKmNrSfADRhIO9/Tb4985npHAT98UI7l24y4hAw1Slevi8X1xontY2Ci1wdpmMje2IFhNrSHTn6JAMt1fv9Y2AsKoIJbpd47hwR/LxckeH5fxYT1ifzetty13K4sPGIBcuKCPiYHH29dio8yKZUWGu+3IGF9QaPjV1OsKRIUQmF6WcuX5TzGDA48hCjHZOHLr6RO6XdDTPhpaXdDS/AqsjI4nhQvkTherG9rgtQ2U2Ddfg889xOkULuvwZR2KqxCXQ5tSyxOskJYfgLOGcW9hV3hy4iK8nciUgrotqnboM4EWYkZGm9+gg6jovs6Rmvcc3PVuGk+dBX6ntDYREsAvQsOR1/FJMKG9W+ZX7Hc3QVnI5hxVNFB3eBP1/otxWyqXCkGbaK4uhm28jOgrBzE38psiWdCUL8h7i13Q0z4aWl3QqBFwQF6O9lJsPx7FOC40jyj9Ls/uZH77wqByC6t/Dx+FEb7o0gLyeR+QN2l1YCGM/mDHUJxGkX/jQCsUUbNbyc3sCEHXXlpg2UJQqNaDcyN4zyU+n44k337u3tpCSoMKgcNBYIUjcYlEw5z1ilNklh+BFr6Vhewea6KU2BlL/+E8cnNdjju0AeQRfi+Fc+wwHtNbcpnw0tLuhpnw0HuhEfs+rSompfKlMiinGhdhfcuRq39VA3RZRdLw5/FEGN+y0wOpgbJTkhoz5Db8rM7zlNB/gATvj3dYNeOok6CcfNJkCjjG9nPdw3oE2e0gon7pcvCOiYRwtdDIvLfvyt8XZ7mAC0EfNS9Af/knECnSmbTQz2yzSHMs8ThkktgjyQ8fCr7lxt43HUnIK6sNHUnCGpAak3ZOEaCIf3C2ldZqYEZj1Y3nG40nxBc15n/8iiWmWTCuUnHcE6SRoIjzE8t0hSnfDbFRv7Zo+Dy8Qhr7eityvZvRhiNsGzhSp+GOTNQoiKs4b7isJQDlDFRRHTH+S0f8oni9H9WhOOdrw7MFTcTonRbx23kg89rh14r4ElCsJey7ttxG5arGaHA4FqJeUz4aWl3Q0zjw8xWA4YrV3McJIHPN3k4pMZtY3Zc5AVvUBBToMbxFpmsF3vuT2ysLh0i81Zolr3kqszJlGIMM4LH5E2co+Wp6bRcFYHmFMEPW/CI8GpUk2/PWVr6rQ+4jD6P/91qi6cWJ9KZd/PAdzm9rhpaXdDS/FiiG4GbH3oEtDctcs35iYucisG671hLZO35v8eF++cPffQ42z8ok9YgV5+yO2JStq/KixhD1w2eKfKrVkrj8OxLwMHrSXkHsBrBh1eBLSQ/g2QBHmLXdDS/DwY9swWlWJlLShTFYoxPlrGr/rUtb/5JNLaiHLWOx6UpK6zKaBBQGb9QCFUck8pRX7PVcMKW3F6+/n38Wr0w9pZdHQ/E78YfDo6YuZ7OLz81CEtLtq7H3xzGkUcU38vrIpEq69BOKr4Sw3Heg+MuNoxRHTkROgawOtxm4DIPolMZennYL3fH6M1mY8OJrI7sIAL2LrFz4gTp9diDYOf4vA12VmgIV/iUyDFsMkmAepuXqcYwUwdDj+Ya3JEZJU2zsbC091nU48LVxAeuSfp0qUZpvwUrdRGZZfbP6brzPY/ifXJfKEeEP2f1oIaSTxoaZx7NYw1uoI5IAuQfeqJEHzBr5GG3i9llNruA9t9eOg9o5o2yIpSEF0r8CeKcEsBx8dTgdF5dUo8smFNf2h0k9wwKJAmNLS5w70GSSFLex7jUkazx9HG7mkbhulA22rTPhpaZMe62kH55mqTPDSAOPENMS7GIDh+rFO9x0d6rV3pd0NPQpVhUHFLSEQqIU8Xpc9y0SvYgN9d0urqRVaCesgs+rELuhpnwzegCm6whjfT4pVx0PuNyeimmIPtX4c8Sqthd0K806D5VpiGkl9oOJ8kr+C78lsX92zdrtdvDCrlru1/cs/RqhqdHe2Kvc2w0z4aWl20VPfCoLS2pUUj/s8BZFN+0J1YaOpN00FuFgAhQTDkh53ej0YGsnmyqK4tLQYqV/UF/LmeO8nQLh+XgPVkQJIhN+NHQOf/odztfU9sNHUnIK6sNFz1PQ0z4aWYl7TIAWZM//PO0/FlXPZlXTLomTPTTmQ2u9BXVho6k5BXVho6k5BXVh0RlrKW9gUyrjAd4aZ8NLS7oaZ8NLS7oaZ8NLTIVtvpsoPVLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaZ8NLS7oaXgAP7/q3QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABi7oAAECVDvN0t2JFl5Nr41jUHMzmx04xY5el8CvyfcLPLGHjtEi2YIRg3S7COuEcAAQS64ygFv/YUY/ASo6ASzFkkbPH+mgwBNkxEyUYdO1bPxJtPP4hAsPz8HX/N7ifZdvjHlzAyWod7IC8Iv5ndnDHCfp6W7NaF0G853i32NYPNRE11gSTMX+sDjovzCn4tGzYMZCdLhT89kEL61SUCHQ+UwRdnBlaJdHVpjFR/o7T0JFrGG0aGImSz/QS6Awm8YcvIsTmizCms9bydeUtOAuOfcSIeHwcuLAG2S8Iyq6mkwGQ/cpopoNDgUShWv438YvRdr29sL+ugq7/jHusOEqyF1vslQiLPqv3wPA2fgTOqbNAMf9LyqW44naDGuHgicQ1YRbJQc3noUdO3S44e8OrUgsn9AtjYrYAjW86n5Fx9Brt9IQ9y5LV2RtFbjpBG0lA1qhu4ZJcI1uXPfRgXsAGGDc8lFsKhfOp/78RsGLZOnWuAS2SPZzDaNs1Klt96l4rVWd7jYArFN7gmhl6SGxAmqq9LUzpoCGT35iqISC0LJT2eBBHIU+KyBnppg/2odxSRdus9WKMiNUKh+9zsGaCPpCUYshOEN91xvF/4qw4dh+LzlDBBFVnj5x05poiwCRnvrkalL6znlm7dZVW0H+eZCncCmRc3N85zYkM122xUqQo3WP4PZJKcwc+qHCZon6gLd2jetjVxlIsLyYccABT8HbGYKklxAnwpLxmqHtuqHwabyA5wRWh26C9p8IUA2WCYvLOZnqr55YnHgcfmOHxPRHgxtawb9N8K54SZ085VmgpCeCF2U2xrfbaudD6NQ3hJH1l9bxXZD36Vkfl/M5U+FvPGAzZtjAkrIYvHWMkaNsGBvrsHpOnPtvSQeF5y31fOl+L6SDbBS/vSKGC9Z5AstmuZsAJEGUKZ9MlrsutxbDEch7INTLkh8x7c0PPiGZhXBm0am9e2E06F94R4s7bHwihohHWTrj4qo5QizVqES7lApBdJjKot8aujDSCGwHHfXn9AD2N+NNUUPbhR5DoXehs1NxQVJ2xrsJffsenTiNQmJ9XZ/2XkeNteVpc2tcLA6CrfhcSdpWEc9I5gaN2OzM1xKRzBrd8I+5Wcqimka6OPWZ7t5dxMvsy0/pYZQag0/hr6yU5HIAoo9vjw9kkR++qMwsqs0ywByu4cuQwSH465KtUXljvIfJr8dh7AkkneZno23H7DvacaPtgRoinlfQDv2dP5OD5FWGvONik/yW1hpItNkHvPmTUbRJhRWWsH/BdKhDL3k0Xl4VnJTpSkq+p+5PcSQass+XBGWFH3EC+rchtmyFkMM/gK5zBt9Iq0PBZioxx+/JojfY4chmRoT/a5Sglo9LiF+mmMJvTmjeBXC6mWR9nllsTnBJFcg6CxehmHCfoj60pk9iSoGi866/cUoLn5t2xwhAlPmcyYFthrVeXsyyhw2tk7fQAUwwWL2CpizzcGMRw32q+C56cZ7d+h28HsZRgnGVkMG9LxVRJB7hqPMfRADEi73SY7tezPxruOY59+q9pQcgOS11G74uMyuImvlz12PjE5k4DeJbN64cqKRacjgOfEBZrjwfDBTJ6nqXBP7SMxN6ZV0fMGsD6eYZUVB1phEZ8nLmuxno5tO+Ti6RkAQiK5ixB9oyYCfQKVmDhSxCS2j7R1TGZjb2B7zSkdwDp3wQptv8mCWmXZ9MThASiN8tHsFjOACyCqRGg7LGeyDb77dg5koSN+Fb/K7ve+n7JpNIGDpDNC/AW6HZdhD05OFv3CKzPbJ32ai+4t0+4a9AW46fUs0+yZQoGCB9AySQP9lq2LhUwyfqFXlu0SBET/3V9fyQAhXRG4l1qXuKD5ogjiO++kDBlZ3J4aiUtSW7i9IPIFgYZdYZyyOXNouE2XkomYG0/QenGuMm5wQ5URW1XSjffFQA869uFEAsrhA5HsS4H81ua9ZQCmCq/CvFmPpKrGMGgLk3qwBrcwaoGS9z4+2MBPCyfcl6P64U8cd+RcjA/Z4qXpXw6xHen5Q7bg9RNAqlxNI9DJMhQgBgYoXQhfSGFoR9QimlkgubqkTrID8kDwX5sn5RZj5RjMYP/6R0YuPROhCdMuUuv+ZA0Qo4mAOvD8sKDS5ZTxcAnovl6gTj88rdPk8bHFZfn+XUqqqWSJjqLerCsYbIzxEqQvLrMw8WvgaCtxzmyVuSRSfvSKpoZ/GA5q7H9Q3y2gyTBdmpgcVQ0eBKHFxROtuux3eEEzRt5gnmwNeeubCY1wOGLpW6cwwRAQTJ099mCgrYvOiI2jBgA8eU1a1QHo4nO0trLCqTgjsjWMfhqvp5bGAt+Nkn65rr8gz9b/WlG0ATnWPNxf74PRTMUrhO8py/B3JOgyorw9Z7UMlY3I1aJf3bcXW7Cuw/2jBcA2gPqzmGmAAoLswPyedcdrEnos6rSbNqtuiIfJL2t1LtjmuVN9ON4fSM4vaGyR+dq8lPujXEyE5t36vyb0FZ13aApUcqskFv2jr7gSzOoC2iRkL+lHxKb52bcrfv5jzyZXzVVsMOGxO9pQ6koTgRQqywzA3/Cwt8qd6YTbuIwgfXK+dZR0jszJEiFQZewN0+Vfu8cB6RvY0Bfrh3r6usaSSk/5GB4RnIGJfaWwxm6u7EqgtYrjMc5LGh8l8QjNV2bVGbTZ/RI57LpXWv3nixe2OCUCbFKXvPgQeEzYaNAW5Az+NVJCQ4pAbp7xx1CDo6YN2zd0zdynds382CDhLKIVAPYyw0iFyEz948eg9Q8xBupouWtZnS8dZk7KM8nWQQ4CEvdm8tH0H99bEJoRm9icW3gxwMt/S5xdr6M6UnMMARpxigFNTTtGE/ku1KEg53cD/FuGKc1Y+szjqDTNHB6xLB+Q/itI2QgA5hMFVxDYjtY5iVfABtkIOtPeqs2ti1gJF+EiY6ZH0TcXWwp4HpqYzNp9eLJ5jkxBf1+xjUB1L2gMPDU108W7wY35NF0l8k5y+mUr2082E4zYDcatfCTk8BcfkIAQniIaJ7h08umOygLSnubNE4+NGX3OhnNMafmn8jaaUI3XsZRJEzapz26JOH08rD9sz5ecNpON/InfaUPwPlJi4Vr6LdyJwB1zLRfBDx3dNalB+6QptGgofm/uZ6BLVl0Tl+oNIbvnTc1Q6jWLi/ixj/+vWzR8MG/jyR+H45h5iu7LGI5tanFUQ3CPrkXGHfeI2/RfV0qn6JfIKiXMWBHud62XAuezu6VziHASYq2wsGM2T2WJ9imsOullf20TV7bbtGc1r9vS+zmATTW+KwY6+SO7Eu/rkoZ5iBu6bs4vCyW3s/2lEsYVuMUA8m0sgO6W0inCsENFMIY7oQS33bMEc6ZSTrYAoGlz/Bcw+vDdJaaF+4DIQ85y/OokU7q+YudVqoIczkPRpJq8JF3vPfu07Y3VxJPmjc/HT2ADNx0NBGPbI+Klb0bN83p+8QmdgnN6EeCJkNL/1wXe9bhDKD2EAXIUv3FCGboZLpJFpbLBT9QeVCG2uGbfJe8QBDgXju3bnVfk62qGfWz0lYMOiuXk8Nwv8tbJENXoIdvxuUp3NQadvJzKs+0ATrrCeN4hUgXz+og4/WasN16SRC4k8BWTZsYAtyML2kE4UONtxbyNGTJPI+1iGSgdjvvqVrpCP0XF5yUMo75RYrbzVSjC6Wq/oM5NXZn6nnk06/9vFai5G36NR/d4BV904O40hQY731KabaWnTx3p/lZnTtCxJ43ltd1qM0cxpwHbNryzpVNmc/D2lSVis+f4R4EnPsARYSTDJnx7Kryv2NpOWzRkVVzh/9PHc4Lu8sYMNnxyxTm/XuGZcQy5fPqlFj6r1G2+B81U7z3Rd9Aj+kBOrS6XLTBe6/1y2wqVzrBPm09BlhUdY12N98By2XeWE4qcVYeUVSs7Z5sBvDM/9HR1vaojw0ZT/s6Wzkzt2jdh0vsBctW3FNe8Is+/fxq0noMt5zHRS8NP0vojjy7yD6rV2YR3n5wXtoJgA0PCQpQfMJWX2+mP1P1Iq2UnudnJt99E8q0RqOiL0nbbMCK/WhY+8rfz7qSmNMatpJQgCbK+u/D4kQjUvdAzMHU/in5XI6pDa2p92tvIqTaD6QRXrcGdeAaBX90Q96ps24GB1DrJM4/CQ3GWNaAWJJOR77t6rLcfzBzlWVDinzoh2g9AtOP8gL9Bo14Lc03DMcaYwqQvn4OXmnJ/6Gndg63zzrt8KuxwdlNP8QelSQhOpzR83JPiAn1q6mE6J7nRlHg7Dj2SVKLIdzy7NsD+o1l4kn4DNT0D6afVr2bLKirVKVAKFBUWVz8sjMu4WLrqvmDx53Qq+CN3RaUVaI/m8UJsNLSrcT49WFmNLq4aCgIYH6xlAjzVcxuclLbYJR8MewFZN5H4q9lB2wxho0XEv3ZZ8gyCQHSdL4ulcPr8Wm1RFsO2ujcnA313LOMrKY/GSbonZpJAw6DGIFWGd7OLRoRwAP/pMVdjyyby/kWfaSdx9mXwXkTJuA+AKBrgz1l70MzqI91VqZPWNnLh1OzKkQvFGTv20bWZpMUcp+IXvWgHak/RdHdxlVG9FFhJTyAo1y4BBHxkE+9c995E4lCLSG0OUZiRIr+TgDQW9N6uv8esOpoUudLyzjupwVKU/gG6Y88WCOA7RiN6FCNOgK5vdbmbnHpKCj6iQUXRF+lWyH7EkIHFWODGuFeBp8tUDP249eowgq9wub4QAZlgTy2HfO+vmSTeGO2UC1EksP6HRzJsegOsdvTo8vtKnT4zZ9Nj4pzjv5I+8BnZGO6DxspcQMs+Hxd2Dufm4FGJPH3bWMCfxFVzz1ifPLUPRSgqu8Y3wKgyMz8HC9Mc1O9Q0LCBC7gSuECzKbnCDM8pKqHZB45EInFC0GngwIMr8neqjoRyp26gq+eQbw5XIdcMv+XgSgTeB6nru7acquE5ESwIqapPr0v2cdXyOiJhIfq654NHRMuFUea0LZeTvheIeYGidGGrub6TbS0ajPGueq9RwzF+DeAVgUwKRXfZP91F9bHzR0XQfupTHCtt+FhD1FH0m0Z+bG93vU+A2OQCigN0eddhm75x54dS2ms/oEeMagsPz1KckUZEGaTmVSlp59s9IsBGAjcjPzwpSu9ycrQeeOaBwPN26Vavl6fhC6YavjBs3MepyLdwkk97sJRaV2OjaMhSZ4TFGymsJmVBLLX4wVxHNqnU07qQ9DXWn9aSp5ZN1bR0HwBekyxyHZe2cBGYr6dY+wEVLqIz27aPJuwr4Yhr67/hTr/JPUAjb8xgKNrf+q1D3JgNtgXT2fAmkC5Yr40jqrALjKEfghuNZzGd9ayvs7xurcO/XVnFDluykoioucz6RdGOI6E5Q92s5tn/CZyg9Zsj0auVtD/IfOIsw2i2uFS4+5XZ7+iM/quu/R63EApZtncOXZbp/OmIuOtWWKKLaqBiuWWeqXPnE8n/AHEFfCzqEmBUrXQndPhyBD+FEwidpK3ZxoU1fKvH6dTdhVZUKR1IHJoOgBXAzTy6R3BPxXSqYKmY3JKX0tPVzOLTM3QzaJgiyk0JJBVty86k1OK+UGC6En1gQAOG6gZhLBQ+RVK+IspzRbOv9rV6eyk16X3xuA6LBLdNmuS/25SCugUyvIovHiAydAlg8xKUmSqKepjLaczwpteQ0zMotuq9WGgqbXCBU2fYfej/rNcXdNXW+G01gbvdk0zywaSf1yvkCgtua8KNhBCazZytLDRzIhLiNoYxO8sJ/okh4GyNaaDkIAnjggCEm5FF99nWFf6mdgi3m8MR3Q67cHOQT0MFgPYtEd6ln1fTthQ4Vjcbj79zQMPM2WGpyjRV47h8V+DKiPT1NwUddbJKqJNYKs0StFx712mZN5ZF7HfczkgAyjT5aOUjo6tbfxLrxXzj2mD9DTH2JD2FBQKQgt69VYsHDExRjbQK+hsizcaJrEzO+mGmDGh/xsKU+lHRl3AodU2BY9XELj8evwNL3bS9ChlZRPD9u8iGgt11yQSQimdCvfbEqZgV/JZy6x6Zz3H3x1HW6/eQ8U4sMPnl4IIOrqE6PxnjX+HaxRSF3JRIABxlGL2JJ/kdw40nob4nLHRudRDdWibvd2BcAES6KrTSpMDX9isrmHtrGklvY9heqtYXgdSc3RPKNlhjmrwywMlYqR/M4Dumnwo3TAg8c62100pFHJWFT6EM+SYwSwBNElPVk5Y95FQwvonQAEGrLoKpxoAWd3xxwhgn4e+N5hwmK2Izdj1WLWp3UPWtXrZOC3TPZS+ajHRSVdJCXE2AWKqUrJ74TCDtt30ODWH9Jb8GU0/k288uFrT5SLVpHtbWD22uB+HV8hBuiagREz88bVvLwCUOQdiZMzt6ZzBtTqm99xxU3R6UBVWTs58BSJQ8uauCn6T437q6nq0QaUy/QOyIBOtXiWNWs7YNQ6xexEB3gNEHEZVo3A2R1VL9z9r7SjW3RZP0W5u+wZwB0vYaU9A2aqCugSnCdmxxjKMHJOddz+c6iN6+8ZQQtulGKPG0L78NVCqBoNmI6EQ89Wecycub6Tw4OyuENHhhUTHuvfNZutCRL8R8QRO6vD1YA/74VKtHyjq/z8wQIu3HDyxH7j4lLyQfEAMyzesVfsDdijB+fgfCo7Ym61b18LbaTM6ncj8GlfWi/LkgOoy9Z0MgPlxLESfr8WvJX5/bN6qdDO9hJKkfOaQicdxfLdc+ZWMDJTVOKsrBNuq2yLgh5WXmmPuy0e2LSelPdJ+zz7b6jwJ2Lw/hAjuYYWVWie0WQQRbLAW+M90kobRlipfUJwtnmDKwiiNzpl2xj3492uC0tmwk6jMNbfLr/TpoEf0UYaTc2o1SNpKBAp16zfp5XLTOjgK/q+ca9i4zPnsC/DuUxptl09b78sE8zTYY1qv81XZT5u08fvaas2qCCihUmqcAVmaphc9sxnDPiYF4d/1iu7wZ4JeLFaXpvHhdvRM8uMicwpJLW1C7DuQp6Ym5ns2KLFpLgVloZ3cncWMeAkPuhFvbaqX+kFTGhqA1Ny95j4nfVfW/lscsWrxC+UcEKd30ed63a5LaHS0nLpeTFesDM+qxFKoHpnGBLiZhox3gV0wO/idgarNL2Ug40Yu5DlUKWV2pA79trSYntx0XBovEM7DQWD3bfUSVc29hmvTEkeDKxFK08f9Iz8yY+klZqaz27qxmocnEquMLnfxE6GJ8nzH31kaaNIn9AO2EPUyhZEQKJSRN8VqGs42umLENJ0eiEF34gmm2lGJRn4T6f91d39xLR5bOiWVhZaW+4xYzc86ZefUEbsu6SBeLC+ysdacHQfld6CnwBluSn3GHUk4HHnQ84Lseecmye37LxPQz+l5wPBiXcj5G7NAlSnXGMs+cuxpx8oWn1cgyJZNhAS3gtt2ufjEjf4s2Ih6pseJZiZz9F3SChuKmPBlW4TmSSKvQ+f3Fg0ZMK4s4oeElNAbZGyehGH0E8g/yFWtPWAGv/XRW7hiCN/oVARvaHfQAvFw/juwRLo4cGkZn22bAWI41+opwv9GIMB2ST6HMDV2PkiEOePPN6M6/mclJ0ngZqi1Kq+HnMybdU7iqAGzoGLf+s2Ugr6rdJqLEk92sQ9ATrof/0FnhGTn0KDyeJP+/OeM5em5W1DBPfucZrC8kc97FVtguhnv885Og+coCbu19Jr8jLiKeib7NPb6EvqjmUou9RNnCZweKF4yIswLBxLmZmsMB73DpDixNjsc+Tx2WaSn8/sn0qFhmcgsHrdY62szp5Ez3PO1qjT8drEJQumQEh2+oz9q02GjEVS/PXQ/tI7Qa1gFcwuAl3Img5AKvOVuMVtgVuF09yRr1EpJI124r1tbCCCJ0pyT11Vg64rB+6noM0Mavgzho3ZmM7tcUo0JdEweT4s4aTrpkzyZ+sredehfKOJYY2IRB8m+nrt+Aa7wJEWfFti1e+3tRaL06OdxhOUWe3XFvYXFMRa54MJKgrK+cRJJicFZ025kJk1CIr2tTUYE91CKOOhVABbcN2wUG9r/Bxkx7733OrhF8FvQMD070X0hJ/p2phqq/F239FTiSz70OArpYNS+PkXKFBj/9mhKcvF1HfQMpGSDNwc5j2gqg2+AcuwQ+GyGMJOWuVb9NJ0H/6ECgqSCtzFMJawvqOoaIyXTvIgwTdKoJuwurFGzjoOOU0hOhGW8W95TrPAs2BTMcHNaE5unzjstqSkRO0ezKQxFKDOOnznHveOOuVyt37tyokCPR2VtZ7nJGcP5UPMq3fIcc8cEBxZnv74Ce5ijhi+GZHHOxJB4a6GwoxARr+K19XFjPXS3ISD5wRiYouCxwVx4p6PkICOARK71qMnHY9UoJxMkY5fLfc8w+bBN1JzHsmVpT6zJfdBaMD+o9AenUUK2J7fy5vch/VAxL4UyiZnmKyuwrm9qe1vm2nRi9cCBWDXGWOiRsEwB4D5VzVgQJyPXDq7hmRNokFTHEkhhQFQY8ce8glhPTBg/59iwPtceFtQ0Jic7GwiIsYvM+ryjo/i1w7zlto+DQZO9zyMMY0fVq08tnOM1KRtX8/jr/TR+5UW5srr+LHBrVoDZrObVgEjHWI3VvCutcdOqObqK0iulqJ7pj7c7OKdTYDpn8w+cPCYZp34Nunt3rqurzzHKmo9lWNlcbXTpo+6ow0hvp4DnMW5EFWb1IsmUhqXJsyCMIrJlyGSVgGuoNfKLUF58eC4Rl01nfsIk2PZaC8cwqIAAfio4K75ONZnAtSE0yU2R71pwH4IBCEv88xL720S++K9v8ynoAHTyKVA2/16kQhiSRqwYv2KxBHuakhCZMaRk6Pb4dTYY2DNoiCIckO6RWn2ClBLkQpT53GiHvBb1w3sdPutJJt6IfYozDITZrJ9+OvTOzMmavJ/hGe5o4uH+J8vXOHcWreU3GlYKJLy4hW2y7Oh9kyqBt0/dAYoHZf37XrPaLeNAX80s7c9dh1S5dLiHpvgDJqsTXH5jMkBrry4s6T809T5bx1/65xfqs66CCfiJN5KOT7F/lFFPolmVBvrRpIyLxJKZ2jF+YOInUu+AQjHFJSsZyyAUNyRnBVPzuMGpeOZqth+/H3ymPTRwQhJHnYTyqz3NW3TtO5ku7Y0uDrdx9h2uohnNPrwTxqKdV4kzndPcVRq3AtuRl7wDOQBIzu/t31tmfJglEfORI+7FJg+ZZ9Tc3pFIrSlkhQtp2131nWDj1NgMx9r50/EOT2ptbe1EMbtODsmslAdUVhMON3pOyW16hng2lMGBmCrdeYbgBTRS/l+JB1VhgXiQHkqBZnG8SYSkM2VMDEYTJ3TxFBn3Iynez6zfm0JuREs2TPC/m7ksElbxe6VTTBK7hF08wnjwD/nIicw6q8z8tpvaQJQ79M5ugfat+rEYtxK/W268KRDEzzxmOLS99AAoYnm0tbZOWxSe9lCRHSwZGKNgHfEtX5G5OClRKQt9aTyKpo1uRaGZmKuFxTmv3ugqumulVXp1xYb/gsf3OoDxxNbGHsJBj0FediQ2G4rctSkgZHc2OVmhEXy6XBeGqryb9mjeC+76tzdv+Dbzo0ySm2SFtYtheUhhsDnudE5T0jLBmz34SPCOrPSlQXNVMkqCJ+VWw8isDMe1Aj8BiYqSnE/AK+HZs/nmeJAE3Wl7Su4LaGTYbiPVJ3TVeAu5p+GLAzYFVTfHoegxQjSI7gdtx0ZibETBZXx4QAhR1dWtU+9sdZpD7Tem5eDwX+dUS3FcoEjZx8u9hl/l7jTRxBwbFle8TK0vXyMO5plHqM8U2hMQLJy9x+n1lPgiVyPJFzoy4nk5iaxYlQXfx21LqnA/eXkqsl66D67CkVAI0ntS3p6IbFoZAbYLtjO/yaRcTyzFg226nQrKgCcrhkrakieOSmVWVU7daMmSdR60Rl0ScDiJDBCCJRIbRkijgxj6jUz1ZM9jSH74T/w50nM/2AcNScVtbtjYWecO1OGNJzgXZJ8G9QhSEzUdM5z8uQg+BGS3Jif1tG/VfsjzEOKIPB9cG8212QWxENAf5N0O940rH6qWRNXxqBvWRJ9vVKqSYonf+6T33GvfUhSCklTX8jeJ4UVQ05iC6YZGvxI4NpiUK59O6NzQ1crafcewsU9jzVQPu9SM0bsa0B+PV4XjgUkv+nz90wTkqdvc9IFKilDbXZLCW9qhhUaq6jTb9+e0rAG/xbcX0LC+S5OISupZtr8kVht4tvQ4towA5s0k4lmwatOfXlXttN4gGo/Qb/aasz26RTghL5vTZu+RYOuxOg0OjzJrPWZpBZPsuYwVpZ1vvQSfLJDtzuOFcl0vsxS7AN/i+kz8pSSsgzI1Bnt/fbEnjZ1yymkUoJ+D3IcetuuhTl1h0w4vFNJU8SdjNGaEXBe9g0rZEXCNV/4swG4kDyuKtNh4y6BK7Sf8A1yxvYn+3164yUDN5HoJ8B1IMLPb+N2OlXXdo9GatgN35Kof+4+I+e8kdKMMLsspCuRvcmWtiFdYDHd8OeGchNLhe+anURCVAWLzK8nfqSP5tmP71vbEYnZ8+oFwsLcorM2w6jLFpd6vz2Jf3EELVBveknSsWwIP1nz+MEsSfbEksjhywDTdtczVlgEjQKnJS0BBFnVOBytNBl/3ZmRPAo2gNNF6KJ3KbS2p9f9/q4TNumwTxj4YCpKdHn/WTa7l1tU12CyjQ04sWTTg/x2OSCBNFJRT6Uuq+aZrCWGGlHNZXxaBBtHXZ+QiQpy2r9czvzYozD53Toelwc6sz0bvHohYHQ7ufUhetjWpAQHOMLdiDjcerX7NutiWPZeF4e2KvQh8bbhVJ2O8HAS5Y//jHHg5xvvvAnt6dhjziTTt+4Uet4C0PGyHIOCknvea6viCoNRFKZKGRWNQxLIFJzuXJuxg0Xd43mRGSt0jEnp1FWw9HlRAeURFP+Idt8hVrffDidv6PibH/QMbXNuZFar9eUOxfXKgFMfkPlTyqW0PCI/rZnbcd50asXOZu8LHUuBTJGUNj42zLorxWqlVAI6rcCbGUgMI6gTdH1gxYtMNm9k4VQRrdtPkCtpwugOcOewwdIwSyrsCZnOUovgDKXVte59epK154te71hMwzPB7d6QNHb39/g5kD0kejmM/ID3wbpVrlSG3U577rNZS4PZwqFSbzRzsYwMj8Fr5b66dzN/CucDWc6IBL7Y9eeHsTWzDIryanW82+qLhg4eSiCNyBNMmtT/tRlSu5XHwi9iW+bA2YROAWxxdPs3MZmB64g5JTLL4cHnUn6h5SWpR1gu58ij1sQxBTMVAlZcHbPxOXHfIT6rl1e575J7nGnWbjAhPeuI0wgfqCBax/W84kDH98SEoJv125dHmqvsQA2cWxCiG+V9xn9SW9XCQA0SxxrNbMax0Ah2DUls/oA/HRiMTHHEMCTHS2zeeSCUkd2kvbmtdfz9+8oRGcIwSr7ZLNDD978j3DnpyAZMkgVHIoXgtYfeu5MxLvaquYgD00vAYUTkWs8ZpC5/fIpSnySXK9u6n+C93195hFDmpQNhocGxtVhToDeebgS0gKEw+ojkRiuouPYcVTAxJM01E5uMy57ipTyBZu5ksAmJf+5ZwW8e/WTooS58DFlKbXg9/96DPIeu6tODQ7YqnL4+CfSTAzki7Eu8Hrr7TjEaVUd2vvZdKyw8f7YJWg2xaXqsztn0yPZBc7OURiB5s3oovg2LvKQ/h6UspmcM8z99Tebe95ixdvHREQFz2uwob0wYJ64F48P5jsBr1Vl2B/IutAvZfPrIYzuQ2iFxkWi5LNG9V0SbPfZFbdKEyVvdHLnVKKvZgIDU5TxmqUb8bxIYh2JDojJLum8ngvcBK0/W+HVuVNDurp2DOgHc5z1NGPpG1SMWUapMfdTW9GSB+PUePgOdI6LK+RmJsJmAhiZAJk47x4xm2eHtVlkE8XB+zG4W4gL2f80aajhhtD5wOfDXoAh2OAGgSoF9TWW7QUyqgwOYPLosFUAB3M+0MonitfVUom+P8N71SuSn9vVrdIDQvf47K6g/hbYl1JpaN8tyrV7FyyQmAt78q6U4xqQsoISdWjwBtnF+UsF7oJ+sxYAjAGTUgD7le9Dh/Ekx3dRs1qh6ywXH8RzTeJgAHBM2GzF30TjHEQSGR+qMdEC4JIqN99aj+atoA8HdlSuf+lK6gGfYEfq+FHT26JX0xJTEeymZJLYefie8ko/wzxmce1o7641HLAdyvxq9cvF1sakx2bTnrNEyUVHZhHQzgHmci67lD72dHtxkqcWUDU16W6H65bqi3yWtC/PYoPkEkarfrheUV3AHdQq+KNWaxtIIpjFbHgXV3E7fb9wWYiPqrjL6wlSvDKumaP2pKz3zKeKGXyG7aLIjNnWsjTuP1vIpoVu1EB5UCFSBZ2wzlM8wNILGKmC9+7OTzHIkeNizYTlRVrWDneg3vx7Mdv9leU0/bpYN2CcpD0ReiijItDDWQRYkqcwIZ1cD9uTV/1cZJzaOhOoQLrR5W5i609BBWLZr0oDs4UMYN6dirJEwdYS2yEFxNPb1jVZ8yfGIsL+Aq8PONMJOTAWVM/boY05dvwi7mLXsKYkee+d2XMw2pHty2lA0zNRws9HLCtknoN1RqKjp3Gs4VB4KkCn76A6FCXtZVL5kaemoWs1SBzf8TZRZByTM5768MhFMKztkD+N3BEjwTXaaEcx7qgjnONnsCNN8/BcBRzV7RULoKha9Tg9UhLKoMZV8TKuUk+gti9Zuwc1gKmGuAmAYQ/lSf9F5TrPAHG/XoAZv22pD1E2k7o1SIthN0r8OWBDf+6nK2UHD9P+cUm1Vnnzz0R8T9SYBZEu5F3k82jMdwzzwU3xpDwMLgAbOLidDNmplAb/hxlODKjcFNZJKkusgwuzDeJiw1bbjOSVEgiQPwHc+t/1TN1AZPCULkcVmvViD+q9Pl+5flQQ0T9B0Ek33gFHulwJIQReucd/dHU3gIswhM0sDrSJuzeuMBltr2y/GTFRhSxxAgNg1kuHy45JJcl9Nnv1PwK5oUG2rnWgEBs6PntGCxC5ioMTu7X5YHLMELmYGLBRPpBpZF466AFBmRSF9LjYgZpleCveNsvjZSQoNQR0koYyiLi8oH2wpKA7RgLGLzc9qjxdEPdfXFvl0U9U7UalN764WpsaVb5OEcxp1gsdZXSLKXnlP1+/6ZTVvDxLaUdI42Cqz1CJq4KzW4iI9ViYeDFmL95m+Oe3dGDr7m0ZTjao+mriOgx+cbUINNZPauY+uwMuyekNNFFeqBuxmA0rQ9ABF0TcWWm0ShfG0ORqzvJj4ila6sOB1+WWmycXKWcZJiMvlkwnNOKnx9bUVH5MPm5X6x+zNMxBMpwkPnCZ97miJvt+GcxidNN7yJ5JBFu9o63Z284Sitqfzl5nXaCjsRmUy4jCWa0zOFpDXeCpZ0XxSILSCDCGms1N0/vkRDpW0DlKc3sX/dc7yo/F9ckqvAVNjwpIB5vRChXhDSmKSjsrJ0y7/9xJwjG6+Nxjvy4G53c3ksMv2wVRBxpw9VNmhrgfuByGLy459UQ5Y10+Qt1ZMX11PaFmZ3tU/yhnpQ3h0AX6hbWImAoDe1Cx/5eqWCbKwNQKS0Xt4mBkkoDKYT29AblLDUO4d3O/IG/CbC13TI8avxNAwfkk2d4pj7V6MIURO6iLIIXNsTDJrDDb/RpyZ6hR8Ap3KEOECHSFKaADKwi1gANKZQlhOAnZWBYYL3RG2jjRdiZK4jpS4IP/qqXYksVXXIgi6q7rGbIGCz7JxW91fSuGp5bZ896ur0joxtUWxJPqnIBbLKTUmyY5YeUmLMCreNTX4uwtlVHr8GG9mk+PUShu9ns/t78Oz8oP+k2uC/6/+b1/Wo34JlxJr9y8PF6mJZYkml066ygdO6xdUYqB4NJafKkjUqJnO9Zsc/wM/74OApjDAANxzFhtRItlSHKCjZcAZVLNBuswq3aEKtp2mySztQ4kyNwc/AtAcyoPymeNY5Xhqwn8BlB+jBswqcu/VFv6wI4mUMsm7JeHizkJyk7sQhQkEPVsoeQldmwD4YE7apAhvr7cafss++BhCsQHtLPLgRhKEprmSmP73wMH/7zk+EwPeAUqU5n+ej7be7HRh/jw40G/KC+cfb1uz7igScc7ApO4XibC/KaY1Gpkw5JXRRvdkUGD5e0oSzK98KfPQuk7leZG3HXIOuQE4AXJZyRHnixEBTAJ1BpcPFVPrAgchIbC4Y0qqF25JDA2W+gere68KUHr/qCNC0T6zvjC04xRo2P9vRpKOU4FtAXTPxHADy4nbV5NW6/4cp8gGaVdRzr3OK8ZtI3cqvO1k2YtFfiM069WFwa7tfrkKLZMnB4W78GNrxsSTaA2qql4hMI+9uG3fvx06ZS5Ag9P2aVM39HwpFyKI2O2BddXv57UTLrM5SwzLeWjLymAf6VCzMCn8tTaidh1Zrk5GZbjNHlViA2+ieDc2dx1fagELs7rpkqyvKPngZKILAuWfwk2zbxbjni6eA0zB9W1/Wd3koX1/DQR9TfcOo8Mx/VSCgBN/ADxwiCSHA5W0WXunMxoqMRZ8TImXBCxKReIeO++B9WeiAfbYZaX6dOTAtCkKLXbH6y9WpW4yQXEVeeyZxZ5+V33PIbkp3w+jX4aVy6qxFFEyWz7UxMSDaW4VqRb//u2EPpKUmt+E2vOnx6kgfUo/iLx5oYkhE/BOO1PVNpIxQdz/UjqhNZd4eOTuOrmlg3tZ7efPfSinFH/xzmzQ1PxW7n8Uy9ly33T2gIn9cIbehZXXzmSlxZqbcGYu4BB6dfsItLpu7mK2vzranQ7WfdxkxVmH1Mihidy+/08skpv/ZPFJ/jVJappXLffw3Xi/r5QPkF4I+twH/eWQvGTmItX4XHvO//KwxlhbOikVEg3A01KezsnPaaLHmIOZdOh1EvF175ohUK2Ikm1zqKamSlBuWh6qK1G78lV+01nDb/1MtUI4XmusVBQUX4QMn2Wjft506ijCmN8QfXS4pbggkqYQuoKdj0m21YgqPWvTR1HGdFmJvayA3rjto1p4kSaFvEO5HqAWcf5TpAZw6MxgBW+AYYnXmxVOrUukv8Lk64W+xG9uiPpnqdXQoYaIlRC2yn5FhBvneFMqvVjV84VA+0PRA/tUeUZAsBslWrwgYkRhidaydt7VULh1x6e5NBHRxEV4FYb6pSfVS7x2kcg5nswWS9owYOcotjY1vn76e2w1yfuxlcy33l1t9NX6iP/+DQQF6B1MwlozCLUkEmv1eeeHifk60LaIV+FZDoiACd2kRJVTff1/vVpCcZ+T6xhdTxM32HvMN4zBA0Vh0Q6RJBm2T0rbLI2wgw4ALoRMxQblZAsdS9QO3HHRu8BnPMF8O1/Pngbsy+T3pUvsT8S010tqm4CQxLMzbEbgqBLpSBhiui9L7gWcGYGKxu/5s3xaBy96LxQLeH7mSWXJDHdhIwx3lagC8KmSmVE3zXg+tAhapESXiqyb1S7DM9IctskseKrsdG6ipRHZTBVTNKOzBGWaCN74AD5a/8cHaccD9pAHUPxm5gzDFPCyXv7Cs7HbegpPQlqYew30T1pX8bZt8FV0Oz68cRb1OfDhCWIOaa8l6lSqtKNQlmKYBix/SCAetR8GXB/8MAU4sSPB6tg1Bwf4ZZqk19oHsCvrrDBHvlqh99GsBhdi+nHKnFDJS+dj6JH0CvTGv2Kotki9q4hBb84/epZuL3kzOR4l9iEzdclNrS5CnAgrQAbXa1mTVH7dd4sWG/+aC1Y4MMO/JLIyA8VQePPu2gkmVxlgufbQp8qxoB0YME9YjY9emPIEb0AqzT8lkB+gB4EtKsG6dgrZXu0Iwir3siLYX3hnO968P3+XLpDad48l8ND5zTQ3MXrGq4jQI22Lg/osPITzE2QbW9nEL+2YZYq+DF03gtKl0QniX+oBZV5TBpNoEcrP8/F14dY5uIhGRWnPTNfdajojNNjXMvVufsZgA1TIQI+M0Jeg9XX903Aj8UzLZW2BCY/MjFYdrj44HJOXmykpGpJzp7cNLNygKdhOMxEjlTA3rsKPiGb7WyY17jmzZhM/leUtCRV/8CwlvrbH9Ez6T8Mp+R28b9BD2P5wmI4D7OwqJN+1maCLDxkDWBkehaka71B50lhjoB9+XyD3VEZFpJf0n1+6dZH9UPuF2c+pPg6RTOAG8msruWwIhP7JqiuPhLOfS7HGC3CxqA1OdNW7DcjEekvITP2g6tVezmPo5eICBdyjWRfJ1GPfGxA0xPQErojxClVs7BpImfPAq4KgsawDXyctZCfi3vXd85vPENULOQIDJCxRAZK/wHgVdjerMwFKuhWfJ5e4/W++QaWi85hB69Igz51jb7tPPE8hHBTztPlLlbZ3wkMSQXd6QLIjc31xtP9te5OTzLxlajoRcxHpiPL628STFgqyEqNj4jAvtm3PvVEzcRKk+jhgZDUksJfxZqafWh9Z5xA4nfulrYKoBPzBHqi/uHslW8bLCygwDJ9nOceEP+/EO74m77XE+uGCZoRA4P+/4fTNXtovE2MjnVL8tuaquSN156yfeJP209PFCe5//54xxBHAKFTWpBaVaBoq9XzTKinVZSih87pU1vssjl64VA4Z7nvcM/+mOraXvFiqw5YCY8NDJlUjd3E4jUZeGNaqDxLoEcK9KQIKHH4ocBDVQnKRK4UPJ0pUgFSsFl5ibL73sJoTuWNFlndHnszFiblMAJ6AJBxgGNKiWU3m37Wy1cXBKH0vLU0Q8xxOHSGdyI4OZliZ27DPfJ8Rwf4VOVRtCChLU/E7XaI11nRJEceyP1hxB0nf/FJJNodwrWSQpEYNhVpJBLtN68oTTU9dC3O+saQVScgoPagCMcPTqsN6j+Jz7NG/VaPGuwVH2YEmQIbJKNR8d3JEzWRglpL+oqxZ2LaAtaVykm5YyvS4kBHJBusu2FAjTwJm6k+yKrhzUPfU8OpoANIyp3MbbMclxl+MGR1KKL+Sgeay/LU8T/HLZ4X9XhP64O+XPH/PxCsCLoNpSmGaosiNE0JXmEtbaLw+KioDe52aLKl5Ajvq4MJoKHWctOK/BhHUbfe8K/J++0+sT3blK1d7nEdJHYwGJsuhvPq591pHbiWUe8Pev4nfdMaazzbGXrHabVNLt+jB5bziYidNejNx9U+VtgQ+OtdKg8M2gADQxCxRwKwj42gym7Cyh5BUoH77UCiZx1MgAc4JVOcgNxO+1O2Da5QIfZBA/DefF3IbAAFvvwuanFe/C+LpphpWMm50E0G+kMkAAX20unajQwRQAAAAAAAAAAAAAAAAAAAAAAAAAA==",
  "imageAlt": "Dezin 1.5L electric hot pot in pink with glass lid",
  "capacity": "1.5 liters",
  "power": "Up to 600W, two settings",
  "format": "Nonstick solo pot with glass lid, integrated base",
  "bestFor": "Solo cooks and dorm ramen, soup, eggs and quick sautes for one.",
  "skipIf": "Family hot pot night, or you want a removable dishwasher-safe pot.",
  "features": [
    "Boil-dry and overheat protection listed",
    "Ramen, soup, oatmeal, eggs and fried rice in one small pot",
    "Budget class; confirm the current price on Amazon"
  ],
  "cons": [
    "Low setting conflicts: 150W in one listing summary, 250W in others \u2014 verify listing/manual",
    "Integrated base: careful hand-wash only, not dishwasher safe; cord length not stated"
  ],
  "buyUrl": "https://www.amazon.com/dp/B07T2H3G4S?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B07T2H3G4S",
  "sourceName": "Amazon listing"
},
{
  "id": "aroma-asp-610-shabu-hot-pot",
  "asin": "B08R125RKP",
  "name": "Aroma ASP-610 Dual-Sided Shabu Hot Pot",
  "category": "electric-hot-pots",
  "image": "data:image/webp;base64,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",
  "imageAlt": "Aroma ASP-610 dual-sided shabu hot pot with divider, lid and front dial",
  "capacity": "5 quarts, divided",
  "power": "1500W, 120V",
  "format": "Stainless steel divided pot, front dial Minimum/Medium/High",
  "bestFor": "Families and groups who want two broths, stainless steel and dishwasher cleanup.",
  "skipIf": "Solo meals, small tables, or you need a stated cord length before buying.",
  "features": [
    "Two built-in compartments for two broth flavors",
    "Removable stainless pot is dishwasher safe per maker",
    "One-year limited warranty stated by Aroma"
  ],
  "cons": [
    "Lid inclusion and material conflict across sources \u2014 verify the exact listing",
    "Cord length not stated \u2014 verify listing/manual; large table footprint"
  ],
  "buyUrl": "https://www.amazon.com/dp/B08R125RKP?tag=countercrav0a-20",
  "sourceUrl": "https://www.aromaco.com/collections/countertop-cooking/products/dual-sided-electric-shabu-shabu-hot-pot-asp-610",
  "sourceName": "Aroma Housewares"
},
{
  "id": "zojirushi-ep-pfc20ha-yin-yang",
  "asin": "B09BNZYLSF",
  "name": "Zojirushi Gourmet d'Expert EP-PFC20HA Yin Yang Hot Pot",
  "category": "electric-hot-pots",
  "image": "data:image/webp;base64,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",
  "imageAlt": "Zojirushi Gourmet d'Expert EP-PFC20HA yin-yang hot pot with divided deep pan",
  "capacity": "Deep pan 3-1/8 in deep; quarts not stated",
  "power": "1300W, 120V",
  "format": "Yin-yang deep pan plus griddle pan, keep warm to high",
  "bestFor": "Hosts who want hot pot and tabletop grilling from one premium base.",
  "skipIf": "Budget-first buying, tight storage, or independent broth temperatures.",
  "features": [
    "Titanium and ceramic enhanced nonstick coating on both pans",
    "Glass lid and detachable cord included per listing",
    "Cord about 6 ft 3 in per manual summary; keep-warm control"
  ],
  "cons": [
    "Both broth sides share one heat control, no independent temperatures",
    "Quart capacity and PFAS-free status not stated \u2014 verify listing/manual"
  ],
  "buyUrl": "https://www.amazon.com/dp/B09BNZYLSF?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B09BNZYLSF",
  "sourceName": "Amazon listing"
},
{
  "id": "hamilton-beach-smooth-touch-76606ag",
  "asin": "B00T4RH8E6",
  "name": "Hamilton Beach Smooth Touch Can Opener (76606AG)",
  "category": "electric-can-openers",
  "image": "https://m.media-amazon.com/images/I/61bjVMj6-WL._AC_UF894,1000_QL80_.jpg",
  "imageAlt": "Hamilton Beach Smooth Touch electric can opener 76606AG in black and chrome",
  "capacity": "Standard, pop-top and extra-tall cans",
  "power": "Corded, 165 watts listed",
  "format": "Side cut, extra-tall countertop",
  "bestFor": "Most homes wanting smooth edges and tall-can headroom every day.",
  "skipIf": "Press-and-release zero-hold operation is essential \u2014 choose Cuisinart or Kitchen Mama.",
  "features": [
    "Side cut leaves smooth, touchable lid and rim",
    "Extra-tall body, 4.67 by 10.2 inches listed",
    "One-handed easy push-down lever"
  ],
  "cons": [
    "Light lever pressure through the cut",
    "One-year warranty; hand-wash care"
  ],
  "buyUrl": "https://www.amazon.com/dp/B00T4RH8E6?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B00T4RH8E6",
  "sourceName": "Hamilton Beach listing"
},
{
  "id": "cuisinart-deluxe-cco-50bkn",
  "asin": "B001C2F5NW",
  "name": "Cuisinart Deluxe Electric Can Opener (CCO-50BKN)",
  "category": "electric-can-openers",
  "image": "https://www.cuisinart.com/dw/image/v2/ABAF_PRD/on/demandware.static/-/Sites-master-us/default/dw4d462f48/images/large/cco50bkn_hero.jpg",
  "imageAlt": "Cuisinart Deluxe electric can opener CCO-50BKN in black beside a bowl of soup",
  "capacity": "Standard cans, various sizes stated",
  "power": "Corded, 60 watts listed",
  "format": "Top cut, single-touch countertop",
  "bestFor": "Weak grip and tight budgets wanting one press and automatic stop.",
  "skipIf": "Sharp lids are your main complaint \u2014 choose a side-cut pick.",
  "features": [
    "Single-touch operation with automatic stop",
    "Magnetic lid holder and removable activation lever",
    "Limited three-year warranty"
  ],
  "cons": [
    "Top cut leaves a sharper lid edge",
    "Weight listings conflict \u2014 not reliably stated"
  ],
  "buyUrl": "https://www.amazon.com/dp/B001C2F5NW?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B001C2F5NW",
  "sourceName": "Cuisinart listing"
},
{
  "id": "kitchen-mama-auto-co1100w",
  "asin": "B087NK4RMV",
  "name": "Kitchen Mama Auto Electric Can Opener (CO1100-W)",
  "category": "electric-can-openers",
  "image": "https://m.media-amazon.com/images/I/51YaULsKHFL._AC_UF894,1000_QL80_.jpg",
  "imageAlt": "Kitchen Mama Auto cordless electric can opener in white",
  "capacity": "Almost any can size or shape stated",
  "power": "4 AA alkaline batteries, not included",
  "format": "Side cut, cordless handheld",
  "bestFor": "Small kitchens, weak grip and drawer storage with smooth edges.",
  "skipIf": "Heavy daily can use \u2014 batteries become a recurring chore.",
  "features": [
    "One-button hands-free operation around the rim",
    "Smooth side-cut edges on lid and rim",
    "Compact 8.4-ounce body stores in a drawer"
  ],
  "cons": [
    "Batteries not included; weak cells stall cuts",
    "Not for sloped-edge soda cans, per maker"
  ],
  "buyUrl": "https://www.amazon.com/dp/B087NK4RMV?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B087NK4RMV",
  "sourceName": "Kitchen Mama listing"
},
{
  "id": "cuisinart-waf-300nas",
  "asin": "B0FLSJHLD2",
  "name": "Cuisinart Belgian Waffle Maker with Pancake Plates (WAF-300NAS)",
  "category": "waffle-makers",
  "image": "https://images-na.ssl-images-amazon.com/images/I/71phwf9kRyL._SL1500_.jpg",
  "imageAlt": "Cuisinart Belgian Waffle Maker with Pancake Plates WAF-300NAS open showing four waffle grids",
  "capacity": "4 Belgian waffles or 4 pancakes",
  "power": "Wattage listings conflict \u2014 verify listing/manual",
  "format": "Removable plates, 6 browning settings",
  "bestFor": "Families wanting four waffles or pancakes at once with easy cleanup.",
  "skipIf": "Solo cooks short on cabinet space \u2014 choose the Dash Mini.",
  "features": [
    "Four Belgian waffles or four pancakes per batch",
    "Six browning settings, ready lights, audible beep",
    "Removable plates, dishwasher safe stated"
  ],
  "cons": [
    "Spare plates need storage",
    "Weight listings conflict \u2014 not reliably stated"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0FLSJHLD2?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0FLSJHLD2",
  "sourceName": "Cuisinart listing"
},
{
  "id": "presto-flipside-03510",
  "asin": "B000TYBWIG",
  "name": "Presto FlipSide Belgian Waffle Maker (03510)",
  "category": "waffle-makers",
  "image": "https://m.media-amazon.com/images/I/61QosJR3FLL._AC_SL1500_.jpg",
  "imageAlt": "Presto FlipSide Belgian waffle maker 03510 locked upright on its storage base",
  "capacity": "1 extra-thick 7-inch Belgian waffle, 4 sections",
  "power": "Corded, 1,100 watts listed",
  "format": "180-degree flip, fixed ceramic grids",
  "bestFor": "Two people who love thick Belgian waffles and upright storage.",
  "skipIf": "Families needing four at once \u2014 choose the Cuisinart.",
  "features": [
    "180-degree flip coats both grids evenly",
    "Countdown timer with digital display",
    "Base locks upright for compact storage"
  ],
  "cons": [
    "Fixed grids, wipe-clean only",
    "No browning dial; time controls color"
  ],
  "buyUrl": "https://www.amazon.com/dp/B000TYBWIG?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B000TYBWIG",
  "sourceName": "Presto listing"
},
{
  "id": "dash-mini-dmw001",
  "asin": "B010TCP3SC",
  "name": "Dash Mini Waffle Maker (DMW001)",
  "category": "waffle-makers",
  "image": "https://cdn.shopify.com/s/files/1/0173/8181/8422/products/DMW001HR__hero_waffle.jpg?v=1610562711",
  "imageAlt": "Dash Mini Waffle Maker DMW001 in red beside a finished mini waffle",
  "capacity": "1 mini 4-inch waffle",
  "power": "Corded, 350 watts listed",
  "format": "Fixed nonstick plates, 1 setting",
  "bestFor": "Solo cooks, dorms and snack waffles with drawer storage.",
  "skipIf": "Households feeding more than two people.",
  "features": [
    "One 4-inch waffle, no settings to learn",
    "About 1.3 pounds listed, stores in a drawer",
    "Warranty extends to two years with registration"
  ],
  "cons": [
    "One small waffle per batch",
    "No browning dial or timer"
  ],
  "buyUrl": "https://www.amazon.com/dp/B010TCP3SC?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B010TCP3SC",
  "sourceName": "Dash listing"
},
{
  "id": "nespresso-aeroccino-4",
  "asin": "B0BBH5B7MD",
  "name": "Nespresso Aeroccino 4 Milk Frother",
  "category": "milk-frothers",
  "image": "https://m.media-amazon.com/images/I/61ocYSTduVL.jpg",
  "imageAlt": "Nespresso Aeroccino 4 electric milk frother in stainless steel with black handle and base",
  "capacity": "120 ml foam, 240 ml hot milk",
  "power": "120V US model \u2014 wattage varies by region, verify listing",
  "format": "4 preparations, one whisk, dishwasher-safe jug parts",
  "bestFor": "One or two milk drinks with the easiest cleanup.",
  "skipIf": "Families frothing for three or more \u2014 choose the Breville.",
  "features": [
    "Airy foam, dense foam, hot milk and cold foam",
    "Foam cycle about 80 seconds stated",
    "Jug, lid and whisk dishwasher safe stated"
  ],
  "cons": [
    "One latte at a time",
    "No temperature dial; warranty varies by region"
  ],
  "buyUrl": "https://www.amazon.com/dp/B0BBH5B7MD?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B0BBH5B7MD",
  "sourceName": "Nespresso listing"
},
{
  "id": "instant-pot-milk-frother",
  "asin": "B08VJP18XN",
  "name": "Instant Pot 4-in-1 Milk Frother",
  "category": "milk-frothers",
  "image": "https://m.media-amazon.com/images/I/71Tp24GvaGL._AC_SL1000_.jpg",
  "imageAlt": "Instant Pot 4-in-1 electric milk frother in black beside a latte with foam art",
  "capacity": "10 oz jug listed; froths up to 8.5 oz stated",
  "power": "Corded, 500 watts listed",
  "format": "4 programs, two buttons, nonstick interior",
  "bestFor": "Budget lattes, cappuccinos and cold foam for one or two drinks.",
  "skipIf": "Shoppers wanting a temperature dial or stainless jug.",
  "features": [
    "Cold foam, light foam, thick foam and warm milk",
    "Handle and spout for easy pouring",
    "Lid and whisk dishwasher safe listed"
  ],
  "cons": [
    "Capacity figures conflict \u2014 follow fill lines",
    "No temperature dial; plastic body"
  ],
  "buyUrl": "https://www.amazon.com/dp/B08VJP18XN?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B08VJP18XN",
  "sourceName": "Instant Pot listing"
},
{
  "id": "breville-milk-cafe-bmf600xl",
  "asin": "B004RCNJ9Q",
  "name": "Breville Milk Cafe Milk Frother (BMF600XL)",
  "category": "milk-frothers",
  "image": "https://m.media-amazon.com/images/I/71awmB01rhL._AC_SL1500_.jpg",
  "imageAlt": "Breville Milk Cafe BMF600XL stainless milk frother with temperature dial on its base",
  "capacity": "16 fl oz frothing, 25 fl oz heating",
  "power": "Induction, 500 watts listed",
  "format": "Temperature dial, latte and cappuccino discs",
  "bestFor": "Families making two or three drinks, plus hot chocolate.",
  "skipIf": "Solo drinkers short on counter space \u2014 choose the Aeroccino 4.",
  "features": [
    "Dial from cold stir to 160 degrees Fahrenheit",
    "Optimum milk temperature zone marked",
    "Stainless jug dishwasher safe stated"
  ],
  "cons": [
    "Biggest and priciest here",
    "Warranty not stated \u2014 verify listing"
  ],
  "buyUrl": "https://www.amazon.com/dp/B004RCNJ9Q?tag=countercrav0a-20",
  "sourceUrl": "https://www.amazon.com/dp/B004RCNJ9Q",
  "sourceName": "Breville listing"
},
];

export const getCategory = (slug: string) =>
  categories.find((category) => category.slug === slug);

export const getProduct = (id: string) =>
  products.find((product) => product.id === id);
