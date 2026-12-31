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
  | "pressure-cookers";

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
  category: "air-fryers" | "blenders" | "electric-kettles" | "coffee-makers" | "electric-griddles" | "rice-cookers" | "coffee-grinders" | "stand-mixers" | "slow-cookers" | "pressure-cookers";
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
];

export const getCategory = (slug: string) =>
  categories.find((category) => category.slug === slug);

export const getProduct = (id: string) =>
  products.find((product) => product.id === id);
