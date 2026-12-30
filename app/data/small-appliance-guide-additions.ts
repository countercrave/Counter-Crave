import type {
  Guide,
  GuideContentSection,
  GuideCriterion,
  GuideFaq,
  GuidePick,
} from "./guide-data";

const updated = "August 22, 2026";

type SourcePick = {
  asin: string;
  award: string;
  reason: string;
  watchout: string;
};

type BuyingGuideConfig = {
  slug: string;
  title: string;
  category: "rice-cookers" | "coffee-makers" | "vacuum-sealers";
  eyebrow: string;
  description: string;
  verdict: string;
  verdictReason: string;
  intro: string[];
  picksHeading: string;
  picks: SourcePick[];
  formatTitle: string;
  formatIntro: string;
  formatBullets: string[];
  ownershipTitle: string;
  ownershipIntro: string;
  ownershipBullets: string[];
  updated?: string;
  updatedIso?: string;
  readTime?: string;
  picksIntro?: string;
  videoId?: string;
  videoTitle?: string;
  didYouKnow?: string[];
  extraSections?: GuideContentSection[];
  criteria: GuideCriterion[];
  decisionRules: string[];
  mistakes: string[];
  faqs: GuideFaq[];
};

const fallbackImage = {
  "rice-cookers": "https://m.media-amazon.com/images/I/618EJUPG34L._AC_SL1500_.jpg",
  "coffee-makers": "https://m.media-amazon.com/images/I/71xuVr0CPbL._AC_SL1500_.jpg",
  "vacuum-sealers": "https://m.media-amazon.com/images/I/714Xe7oW0-L._AC_SL1500_.jpg",
};

function buyingGuide(config: BuyingGuideConfig): Guide {
  const contentSections: GuideContentSection[] = [
    {
      id: "format-map",
      eyebrow: "Format guide",
      title: config.formatTitle,
      paragraphs: [config.formatIntro],
      bullets: config.formatBullets,
    },
    {
      id: "ownership-check",
      eyebrow: "Daily ownership",
      title: config.ownershipTitle,
      paragraphs: [config.ownershipIntro],
      bullets: config.ownershipBullets,
    },
    ...(config.extraSections ?? []),
  ];

  return {
    slug: config.slug,
    title: config.title,
    category: config.category,
    eyebrow: config.eyebrow,
    description: config.description,
    image: fallbackImage[config.category],
    imageAlt: config.title,
    updated: config.updated ?? updated,
    updatedIso: config.updatedIso,
    readTime: config.readTime ?? "28 min read",
    verdict: config.verdict,
    verdictReason: config.verdictReason,
    intro: config.intro,
    picks: config.picks.map<GuidePick>((pick) => ({
      sourceAsin: pick.asin,
      award: pick.award,
      reason: pick.reason,
      watchout: pick.watchout,
    })),
    picksHeading: config.picksHeading,
    picksIntro:
      config.picksIntro ??
      "Use the award to find your starting point, read the watchout, then compare the rest of the field below before buying.",
    contentSections,
    criteria: config.criteria,
    decisionRules: config.decisionRules,
    mistakes: config.mistakes,
    faqs: config.faqs,
    contentType: "buying",
    ...(config.videoId ? { videoId: config.videoId, videoTitle: config.videoTitle } : {}),
    ...(config.didYouKnow?.length ? { didYouKnow: config.didYouKnow } : {}),
  };
}

export const smallApplianceGuideAdditions: Guide[] = [
  buyingGuide({
    slug: "best-small-rice-cooker",
    title: "Best Small Rice Cookers for 2027: 3-Cup Picks for One or Two People",
    category: "rice-cookers",
    eyebrow: "Small-batch rice, sized honestly",
    description: "The best small rice cooker for 2027 depends on uncooked capacity, minimum batch, and control style. Compare a 3-cup fuzzy-logic model, a premium Micom, and a simple cook-and-warm option for one or two people.",
    updated: "December 29, 2026",
    updatedIso: "2026-12-29",
    readTime: "16 min read",
    verdict: "Start with 3 cups uncooked and fuzzy logic",
    verdictReason: "For most one-to-two-person kitchens, the Toshiba Mini is the sensible starting point: 3 cups uncooked, fuzzy logic, a 24-hour delay timer, automatic keep warm, and a steamer. Choose the Zojirushi Micom for multiple settings and tidy storage, or the BLACK+DECKER for simple cook-and-warm rice.",
    intro: [
      "The best small rice cooker is not simply the smallest box on the shelf. It is the one whose uncooked capacity matches the batch you actually make most evenings, without wasting counter space or forcing leftovers you never wanted.",
      "That distinction matters because rice expands as it cooks. A 3-cup cooker is measured in uncooked rice, yet it produces far more cooked rice than the number suggests, which is why this size suits one or two people so well. It also leaves headroom for steaming vegetables above the rice.",
      "Control style is the second decision. A basic one-switch cooker is predictable, while fuzzy logic adjusts heat and timing as conditions change. Which suits you depends on how many grains you cook, not on which sounds smarter. A rice cooker for 1-2 people should disappear into the routine, not demand attention nightly.",
      "This guide was refreshed on December 29, 2026, for shoppers planning into 2027. Every pick below is traced to catalog facts, and anything the catalog does not state is labelled as such rather than filled in with a guess.",
      "One honesty note before the picks: we have not lab-tested these cookers. Minimum batch, wattage, dimensions, pot coating, and dishwasher safety are not stated in catalog for these models, so verify the listing or manual before ordering."
    ],
    picksHeading: "Our picks for small households",
    picksIntro: "Each pick leads a different routine: flexible fuzzy logic, premium Micom control with tidy storage, or simple cook-and-warm. Read the watch-outs before ordering, especially the cup-measure warning on the value pick.",
    picks: [
      {
        "asin": "B091TW6ND5",
        "award": "Best overall small rice cooker for one to three people",
        "reason": "The Toshiba Mini cooks 3 cups uncooked with fuzzy logic, and its listing positions it for 1-3 people with one-touch operation. A 24-hour delay timer, automatic keep warm, and an included steamer make it the most flexible compact package here.",
        "watchout": "Exact menu list, minimum batch, wattage, dimensions, pot coating, and dishwasher safety are not stated in catalog — verify listing/manual. More controls also mean a learning curve a one-switch cooker avoids."
      },
      {
        "asin": "B01EVHWNVG",
        "award": "Best premium compact pick with tidy storage",
        "reason": "The Zojirushi Micom is a 3-cup model with multiple settings for households that rotate grains and textures. A carrying handle and retractable cord make it unusually tidy to move, store, and keep on a small counter between uses.",
        "watchout": "Exact settings, minimum batch, wattage, dimensions, pot coating, and dishwasher safety are not stated in catalog — verify listing/manual. Premium control is hard to justify for occasional plain white rice."
      },
      {
        "asin": "B016Y8JSK4",
        "award": "Best simple value pick for cook-and-warm basics",
        "reason": "The BLACK+DECKER keeps things direct: a cook-and-warm workflow plus a steaming basket for vegetables alongside rice. If plain rice and simple steaming are the whole job, there is no dense program panel to learn or ignore.",
        "watchout": "It is listed as 6-cup, which likely refers to cooked measure rather than uncooked — the catalog does not confirm, so verify listing/manual before comparing capacity. Minimum batch and pot details are also not stated."
      }
    ],
    formatTitle: "Capacity first: uncooked cups, not servings",
    formatIntro: "Rice cooker labels mix uncooked cups, cooked cups, and servings, sometimes on the same shelf. Compare only uncooked capacity, then check the minimum batch, because a cooker too big for your smallest portion cooks unevenly.",
    formatBullets: [
      "3 cups uncooked is the flexible compact size: dinner for two, plus leftovers when you want them.",
      "A 1- to 2-cup mini suits a solo portion but leaves little room for meal prep or guests.",
      "Cooked-cup labels flatter capacity; a listed 6-cup model may hold far less uncooked rice.",
      "Minimum batch matters as much as maximum: too little rice in a big pot can scorch or dry.",
      "Fuzzy logic helps when grain type and water absorption change from meal to meal.",
      "One-switch control is the easier value choice for one repeatable rice-and-water routine."
    ],
    ownershipTitle: "Owning a small rice cooker: pot, lid, and habits",
    ownershipIntro: "Daily satisfaction usually comes from cleaning and holding quality, not cooking speed. A compact cooker that is awkward to wash, or dries rice on keep warm, quietly stops being used.",
    ownershipBullets: [
      "Use the included measuring cup; a rice cup is about 180 ml, not a US cup.",
      "Check whether the inner lid and steam vent detach, since starch film builds there first.",
      "Protect the inner pot from metal utensils and abrasive pads, whatever its coating.",
      "Use delay start only for ingredients the manufacturer permits to sit before cooking.",
      "Rinse rice to remove surface starch when you want separate, less sticky grains.",
      "Confirm replacement pot availability before paying a premium for any compact model."
    ],
    extraSections: [
      {
        "id": "who-its-for-and-size",
        "eyebrow": "Fit check",
        "title": "Who a small rice cooker suits, and size by household",
        "paragraphs": [
          "Who it suits: solo cooks, couples, students, and small kitchens that eat rice several times a week and value leftovers. Who should skip it: households regularly feeding four or more, or anyone whose normal batch already fills a large pot.",
          "Size by your ordinary Tuesday, not your biggest dinner. A 3-cup uncooked cooker covers one or two people comfortably and still stretches to a third portion or tomorrow's lunch, which is exactly why it anchors this guide.",
          "Go smaller only if you truly cook single portions and never want leftovers. Go larger if rice anchors family meals, meal prep, or frequent guests, because back-to-back small batches erase the convenience you bought.",
          "Couples on different schedules get a quieter benefit: one batch, held briefly on keep warm, covers two arrivals. That only works when the second person eats soon after, so plan holding time honestly rather than stretching it."
        ],
        "bullets": [
          "One person, no leftovers: a mini can work; check minimum batch.",
          "Two people most nights: 3 cups uncooked is the sweet spot.",
          "Two people plus lunch leftovers: stay at 3 cups uncooked.",
          "Three or more, often: compare larger models in our rice cooker roundup."
        ],
        "table": {
          "caption": "Household size versus sensible uncooked capacity",
          "columns": [
            "Household",
            "Uncooked capacity",
            "Why"
          ],
          "rows": [
            [
              "1 person",
              "1-3 cups",
              "Single portions, or leftovers with a 3-cup model"
            ],
            [
              "2 people",
              "3 cups",
              "Dinner plus a spare portion without a huge pot"
            ],
            [
              "3 people or leftovers",
              "3 cups minimum",
              "Full batches; consider larger if this is nightly"
            ]
          ]
        },
        "links": [
          {
            "label": "Top 10 rice cookers compared",
            "href": "/guides/top-10-rice-cookers"
          }
        ]
      },
      {
        "id": "rice-cup-math",
        "eyebrow": "Measuring honestly",
        "title": "The rice cup is not a US cup: 180 ml versus 237 ml",
        "paragraphs": [
          "Most rice cookers ship with their own measuring cup, and it is typically about 180 ml. A US measuring cup holds about 237 ml, so swapping one for the other adds roughly a third more rice than the recipe intends.",
          "That single swap explains many complaints about mushy, overflowing, or undercooked rice. The water lines inside the pot assume the included cup, so measure rice with it and add water to the matching line.",
          "Yield follows from the same math. Three uncooked rice cups typically produce about 6 cups of cooked rice, roughly double, though grain type and water ratio move the result. Treat that figure as approximate, not a promise.",
          "Use the yield backwards when meal planning. If a recipe needs about 4 cups cooked, start near 2 rice cups uncooked, then adjust next time based on the grain you actually cooked and how firm you like it."
        ],
        "bullets": [
          "Rice cup: typically about 180 ml, roughly 3/4 of a US cup.",
          "US cup: about 237 ml; using one overfills the intended batch.",
          "Water lines inside the pot assume the included rice cup.",
          "3 cups uncooked yields about 6 cups cooked, approximately."
        ]
      },
      {
        "id": "fuzzy-vs-one-switch",
        "eyebrow": "Control styles",
        "title": "Fuzzy logic versus one-switch: what the extra control buys",
        "paragraphs": [
          "A one-switch cooker heats until the water is absorbed, then clicks to warm. Fuzzy logic instead monitors conditions and adjusts heat and timing during cooking, which helps when grain type, batch size, or water ratio varies.",
          "Who it suits: cooks rotating white rice, brown rice, and mixed grains who want the machine to absorb small measuring errors. Who should skip it: anyone making the same plain white rice nightly, where one-switch simplicity wins.",
          "Neither style fixes wrong measuring. Fuzzy logic forgives small variation; it cannot rescue a US cup of rice paired with water lines meant for a 180 ml rice cup, so measuring discipline still comes first.",
          "Timers separate the styles further. The Toshiba Mini adds a 24-hour delay timer, so rice can finish when you walk in, while one-switch models generally start the moment you press the lever and need you present."
        ],
        "bullets": [
          "One-switch: cheapest, simplest, best for one repeatable routine.",
          "Fuzzy logic: adjusts heat and timing as conditions change.",
          "Micom models add multiple settings for different grains and textures.",
          "Exact menus per pick are not stated in catalog — verify listing/manual."
        ],
        "table": {
          "caption": "Fuzzy logic compared with one-switch control",
          "columns": [
            "Control",
            "How it cooks",
            "Best for"
          ],
          "rows": [
            [
              "One-switch",
              "Heats, then clicks to warm",
              "Same white-rice batch, lowest friction"
            ],
            [
              "Fuzzy logic",
              "Adjusts heat and timing",
              "Varied grains, batches, and water ratios"
            ],
            [
              "Micom, multiple settings",
              "Programs per grain or texture",
              "Frequent cooks who rotate grains often"
            ]
          ]
        }
      },
      {
        "id": "grains-beyond-white-rice",
        "eyebrow": "Beyond white rice",
        "title": "Brown rice, mixed grains, porridge, and oatmeal caution",
        "paragraphs": [
          "Brown and mixed grains absorb water more slowly than white rice, so they benefit most from fuzzy logic or dedicated settings. The Zojirushi Micom's multiple settings suit that rotation, though exact programs are not stated in catalog.",
          "Porridge and oatmeal need extra caution. Foaming grains expand and can boil over in a small pot, so only attempt them when the manual gives a method, capacity limit, and water guidance for your exact model.",
          "Steaming is the safer second job. The Toshiba Mini includes a steamer and the BLACK+DECKER a steaming basket, so vegetables can cook above the rice, provided pieces are cut evenly and the lid stays closed.",
          "Quinoa and other small grains sit in between: many cookers handle them, but water ratios differ from rice and foaming varies. Check the manual for a stated method instead of borrowing white-rice lines and hoping for the best."
        ],
        "bullets": [
          "Brown rice: slower absorption; dedicated settings help most here.",
          "Mixed grains: expect texture variation; fuzzy logic forgives more.",
          "Oatmeal and porridge: only with a manual-approved method and limits.",
          "Steaming vegetables: even pieces, lid closed, check basket fit first."
        ]
      },
      {
        "id": "keep-warm-and-food-safety",
        "eyebrow": "Holding safely",
        "title": "Keep warm is a bridge, not storage",
        "paragraphs": [
          "Automatic keep warm, as on the Toshiba Mini, is designed to hold rice ready for a meal that is running late. It is not indefinite storage, and texture slowly dries and firms the longer rice sits warm.",
          "Treat leftovers as perishable food. Refrigerate cooked rice promptly once the meal ends rather than leaving it warm for hours, and follow current USDA guidance or your manual for storage and reheating specifics.",
          "The 24-hour delay timer needs the same judgement. Delay start suits ingredients the manufacturer permits to sit in water before cooking; perishable additions belong in the pot only when the manual explicitly allows them.",
          "Reheating deserves the same care as holding. Chill leftovers in shallow portions so they cool evenly, then reheat until steaming throughout, adding a spoon of water if the grains have firmed up in the fridge."
        ],
        "bullets": [
          "Keep warm bridges a late meal; it does not store rice safely forever.",
          "Refrigerate leftovers promptly after eating; reheat thoroughly later.",
          "Check USDA guidance or the manual for exact storage limits.",
          "Delay timer: only ingredients the manufacturer permits to sit."
        ],
        "links": [
          {
            "label": "How we research guides",
            "href": "/methodology"
          },
          {
            "label": "Affiliate disclosure",
            "href": "/disclosure"
          }
        ]
      },
      {
        "id": "cleaning-and-pot-care",
        "eyebrow": "Care routine",
        "title": "Cleaning and pot care that keeps rice tasting clean",
        "paragraphs": [
          "Starch film is the enemy of good rice. It collects on the inner lid, steam vent, and pot rim, then flavours the next batch and can make lids seal poorly if it is allowed to harden.",
          "Pot coating material and dishwasher safety are not stated in catalog for these picks, so verify the listing or manual. Until confirmed, hand washing with a soft sponge is the safer routine for any coated pot.",
          "A two-minute routine after each use beats a monthly deep clean. Rinse while the pot is still warm, wipe the lid and vent, and let everything dry open so trapped moisture does not turn musty.",
          "Once a month, check the parts you ignore: the cord, the hinge area, and any condensation collector your model may have. Whether those parts remove for washing is not stated in catalog, so follow the manual exactly."
        ],
        "bullets": [
          "Wash the pot with a soft sponge; skip abrasive pads and metal tools.",
          "Wipe inner lid, steam vent, and rim where starch film collects.",
          "Dry parts open and unlatched to prevent musty odours.",
          "Dishwasher safety is not stated in catalog — verify listing/manual."
        ],
        "steps": [
          {
            "title": "Rinse while warm",
            "body": "Once serving is done and the cooker is unplugged and cool enough to handle, rinse the inner pot promptly so starch does not bake on."
          },
          {
            "title": "Wash gently",
            "body": "Use warm water, mild detergent, and a soft sponge on the pot, lid, and steamer or basket, avoiding abrasive pads entirely."
          },
          {
            "title": "Clear the vent",
            "body": "Wipe the steam vent and inner lid, checking for trapped grains or film that could block steam or spoil the seal."
          },
          {
            "title": "Dry open",
            "body": "Leave the lid open or parts separated until fully dry, then store the measuring cup inside so it never goes missing."
          }
        ]
      }
    ],
    criteria: [
      {
        "title": "Uncooked capacity",
        "body": "We compare uncooked cups only, because cooked-cup labels inflate size. Three cups uncooked is our compact benchmark; a listed 6-cup figure is flagged until the manual confirms which measure it uses."
      },
      {
        "title": "Minimum reliable batch",
        "body": "A small cooker must handle your smallest real portion without scorching or drying. Minimum batch is not stated in catalog for these picks, so verify the listing or manual before assuming single portions work."
      },
      {
        "title": "Control style",
        "body": "Fuzzy logic and Micom settings earn their place when grains and batches vary. One-switch control wins on simplicity and value when the same white-rice routine repeats every evening without change."
      },
      {
        "title": "Keep warm and delay",
        "body": "Automatic keep warm should bridge a late meal without drying rice quickly, and a 24-hour delay timer only helps for manufacturer-approved ingredients. Holding quality matters more than extra buttons."
      },
      {
        "title": "Steaming and storage",
        "body": "A steamer or steaming basket adds a genuine second job for vegetables. Carrying handles and retractable cords, as on the Zojirushi Micom, matter in kitchens where appliances move daily."
      },
      {
        "title": "Verified facts only",
        "body": "Wattage, dimensions, exact menus, pot coating, and dishwasher safety are labelled not stated in catalog where listings omit them. We would rather flag a gap than invent a specification."
      }
    ],
    decisionRules: [
      "Kitchen idea: cook a full 3-cup batch on Sunday, refrigerate portions promptly, and reheat through the week instead of running small batches nightly.",
      "If one or two people eat rice most nights, choose 3 cups uncooked with fuzzy logic, as on the Toshiba Mini.",
      "If you rotate brown rice, mixed grains, and textures, choose multiple settings, as on the Zojirushi Micom.",
      "If plain rice and steamed vegetables are the whole job, choose simple cook-and-warm, as on the BLACK+DECKER.",
      "If counter space is tight and the cooker moves daily, prioritise a carrying handle and retractable cord.",
      "If a capacity claim does not say cooked or uncooked, verify the manual before comparing it with rivals.",
      "If a specification you care about is not stated in catalog, verify the listing or manual before buying."
    ],
    mistakes: [
      "Warning: comparing cooked cups against uncooked cups makes similar cookers look wildly different; always convert to uncooked capacity first.",
      "Using a 237 ml US cup instead of the included 180 ml rice cup, then blaming the cooker for overflow.",
      "Buying too small for leftovers, then cooking back-to-back batches that erase the convenience.",
      "Leaving cooked rice on keep warm indefinitely instead of refrigerating leftovers promptly after the meal.",
      "Trying oatmeal or porridge without a manual-approved method, inviting foam boil-over in a small pot.",
      "Scratching the inner pot with metal utensils or abrasive pads before checking the coating guidance.",
      "Skipping the inner lid and steam vent when washing, letting starch film flavour every later batch."
    ],
    faqs: [
      {
        "question": "What size rice cooker is best for one person?",
        "answer": "A 3-cup uncooked model like the Toshiba Mini or Zojirushi Micom is the flexible choice, covering single dinners plus leftovers. A smaller mini suits strict single portions, but minimum batch is not stated in catalog, so verify before assuming."
      },
      {
        "question": "What size rice cooker is best for two people?",
        "answer": "Three cups uncooked is the sweet spot for two people, with a spare portion for lunch or a third plate. It yields about 6 cups cooked, approximately, so most couples will rarely need a larger pot."
      },
      {
        "question": "How much cooked rice do 3 cups make?",
        "answer": "Typically about 6 cups cooked, roughly double the uncooked volume, though grain type and water ratio shift the result. Remember the 3 cups are 180 ml rice cups, not US cups, so measure with the included cup."
      },
      {
        "question": "Is fuzzy logic worth it in a small rice cooker?",
        "answer": "Yes, if you rotate grains or batch sizes, because fuzzy logic adjusts heat and timing as conditions change. If you make identical plain white rice nightly, a one-switch cooker does the job with less cost and complexity."
      },
      {
        "question": "Can a small rice cooker make brown rice?",
        "answer": "Brown rice absorbs water slowly, so fuzzy logic or dedicated settings help, as on the Toshiba Mini and Zojirushi Micom. Exact programs are not stated in catalog, so verify the listing or manual for your grain."
      },
      {
        "question": "Can I make oatmeal in a small rice cooker?",
        "answer": "Only when the manual provides a porridge or oatmeal method with capacity and water limits. Oats foam and expand, and a small pot boils over easily, so never improvise quantities in a cooker without guidance."
      },
      {
        "question": "Can I steam vegetables while rice cooks?",
        "answer": "Yes, where a steamer or basket is included: the Toshiba Mini has a steamer and the BLACK+DECKER a steaming basket. Cut pieces evenly, keep the lid closed, and expect firmer vegetables to need the full cycle."
      },
      {
        "question": "How long can rice stay on keep warm?",
        "answer": "Keep warm is a bridge to a late meal, not storage. Refrigerate leftovers promptly after eating, and check USDA guidance or your manual for exact limits rather than leaving rice warm for hours."
      },
      {
        "question": "Can the inner pot go in the dishwasher?",
        "answer": "Dishwasher safety and pot coating are not stated in catalog for these picks, so verify the listing or manual. Until confirmed, hand wash with a soft sponge to protect any coating from abrasion."
      },
      {
        "question": "What if I lose the measuring cup?",
        "answer": "Replace it with a 180 ml measure, about 3/4 of a US cup, and keep using the pot's water lines. A full 237 ml US cup adds roughly a third too much rice and skews every batch."
      }
    ],
    didYouKnow: [
      "A rice cooker cup is typically about 180 ml, while a US cup holds about 237 ml, so swapping them adds roughly a third more rice.",
      "Three uncooked rice cups typically yield about 6 cups of cooked rice, roughly double, although grain type and water ratio move the result.",
      "Fuzzy logic cookers adjust heat and timing during cooking in response to conditions, rather than simply heating until the water disappears.",
      "Rinsing rice before cooking washes away loose surface starch, which is why rinsed grains cook up more separate and less sticky."
    ],
  }),
  buyingGuide({
    slug: "best-single-serve-coffee-maker",
    updated: "December 27, 2026",
    updatedIso: "2026-12-27",
    title: "Best Single-Serve Coffee Maker: 59 Machines Compared",
    category: "coffee-makers",
    eyebrow: "Single-serve coffee guide",
    description:
      "Compare 59 single-serve coffee makers by pod or grounds compatibility, reservoir size, cup clearance, brew controls, cleaning access and the routine each machine suits best.",
    verdict: "The Keurig K-Express is the strongest simple starting point for most pod-first households.",
    verdictReason:
      "Three brew sizes, a strong setting and a removable 42-ounce reservoir cover the everyday single-cup routine without the footprint of a feature-heavy brewer. The Cuisinart SS-10 suits frequent users who value a much larger reservoir; the K-Mini Mate targets the smallest spaces.",
    intro: [
      "Single-serve coffee makers solve one problem extremely well: making one repeatable cup with little measuring or cleanup. The format is less convincing when several people brew back to back, when fresh-ground control is the priority or when pod cost and waste outweigh convenience.",
      "Begin with beverage system compatibility. Some machines accept only one pod family, others brew K-Cup-style pods and reusable filters, and a smaller group handles loose grounds directly. Compatibility claims can vary by exact model and accessory, so confirm the manual rather than assuming every machine from a brand accepts the same inputs.",
      "Reservoir size determines daily friction. A tiny pour-in chamber reduces body width but requires water for every cup. A large removable tank is easier for repeated brewing but occupies more counter depth and needs regular cleaning. Cup clearance, splash at small sizes and descaling access are equally important ownership details.",
    ],
    picksHeading: "Three Amazon single-serve picks for convenience, capacity and small spaces",
    picks: [
      { asin: "B09715G57M", award: "Best overall single-serve brewer", reason: "The K-Express balances a removable 42-ounce reservoir, three serving sizes and a strong button in a straightforward pod-first design.", watchout: "It remains a K-Cup-centered machine and offers less manual control than grounds-first brewers." },
      { asin: "B014W1C2VM", award: "Best for frequent brewing", reason: "A 72-ounce reservoir, five cup sizes and hot-water function reduce refilling in a busier household or office.", watchout: "The larger tank and broader feature set require more counter space and cleaning." },
      { asin: "B0FMTSRKYL", award: "Best for very small spaces", reason: "The K-Mini Mate is designed around a compact, portable single-cup routine and cups up to 12 ounces.", watchout: "The small water workflow is less convenient for several cups in succession." },
    ],
    formatTitle: "Decide between pods, grounds or a dual-compatible brewer",
    formatIntro: "The brewing input controls cost, flavor flexibility and cleanup. Choose the system you will actually restock and clean rather than the machine with the longest feature list.",
    formatBullets: ["Pod-only machines maximize speed and consistency.", "Grounds-compatible brewers offer broader coffee choice and lower packaging waste.", "Dual-compatible machines add flexibility but include more holders and passages to clean.", "Large reservoirs support repeated cups; pour-in tanks favor the narrowest footprint.", "An iced setting changes the brew profile but does not replace enough ice or an appropriate cup."],
    ownershipTitle: "Water, cup clearance and descaling shape the daily experience",
    ownershipIntro: "A fast brew button cannot compensate for awkward refilling, splashy cup placement or a machine that is difficult to descale.",
    ownershipBullets: ["Measure the tallest travel mug with the drip tray removed if the manual permits it.", "Choose a removable reservoir if the sink route is easy and several cups are brewed daily.", "Use filtered water only when the manufacturer permits it and follow filter-replacement guidance.", "Rinse reusable pod accessories promptly so fine grounds do not dry into the mesh.", "Follow the machine's descale alert and approved solution instructions."],
    criteria: [
      { title: "Coffee compatibility", body: "Confirm pod family, reusable-filter support and whether loose grounds are handled by an included or optional accessory." },
      { title: "Reservoir workflow", body: "Tank size, handle design and removal direction determine how often and how easily you refill." },
      { title: "Cup-size control", body: "A larger selected cup is usually more diluted; strength control can help but cannot create more coffee material." },
      { title: "Travel-mug clearance", body: "Check actual height under the spout and whether the drip tray removes safely." },
      { title: "Descaling access", body: "Mineral buildup changes flow and temperature, so an understandable cleaning cycle is essential." },
    ],
    decisionRules: ["Choose pod-only for maximum speed.", "Choose grounds compatibility for coffee flexibility.", "Choose a large reservoir for repeated daily cups.", "Choose pour-in water for the narrowest footprint.", "Check travel-mug height before comparing presets."],
    mistakes: ["Assuming every pod brand fits every machine.", "Choosing the largest cup and expecting equal strength.", "Ignoring the sink path for a large reservoir.", "Letting reusable pods stay packed with wet grounds.", "Waiting for flow problems before descaling."],
    extraSections: [
  {
        "id": "pod-machines",
        "eyebrow": "Merged guide",
        "title": "Pod machines: the convenience-first angle",
        "paragraphs": [
              "The Keurig K-Express is the best straightforward pod brewer for most households.",
              "Pod coffee makers trade control for speed. The best one is not automatically the model with the most sizes; it is the machine that accepts the pod system you buy, fits your mug, holds a practical amount of water and can be cleaned without hidden residue."
        ],
        "bullets": [
              "Choose the pod ecosystem first.",
              "Use a smaller cup for a stronger result from one pod.",
              "Choose dual compatibility only if grounds will be used.",
              "Choose a large reservoir for repeated cups."
        ]
  },
    ],
    faqs: [
      { question: "Which single-serve coffee maker is easiest to use?", answer: "A pod brewer with a removable reservoir and a few clearly labeled cup sizes is usually the simplest repeatable workflow." },
      { question: "Can single-serve machines use ground coffee?", answer: "Some can, either directly or with a reusable filter. Confirm the exact model and accessory in the manual." },
      { question: "Why does a larger cup taste weak?", answer: "The machine pushes more water through roughly the same amount of coffee. Use a stronger setting, a smaller size or a grounds-based method." },
      { question: "How often should I descale?", answer: "Follow the manufacturer schedule and alert because water hardness and usage frequency change the interval." },
      { question: "Are single-serve brewers good for a family?", answer: "They suit different drink preferences, but repeated cups can be slower and more expensive than a carafe brewer." },
    
      { question: "Which pod system has the most choice?", answer: "K-Cup-compatible machines generally offer broad brand variety, but confirm current availability and exact machine compatibility." },
      { question: "Can pod machines make strong coffee?", answer: "Use the strong setting and a smaller cup where available. The fixed coffee dose limits how strong a very large cup can be." },
    ],
  }),
  buyingGuide({
    slug: "best-home-espresso-machines",
    updated: "December 9, 2026",
    updatedIso: "2026-12-09",
    title: "Best Home Espresso Machines: 60 Models Compared",
    category: "coffee-makers",
    eyebrow: "Home espresso guide",
    description:
      "Compare 60 home espresso machines by workflow, grinder integration, portafilter style, milk system, water access and the level of technique each machine expects.",
    verdict: "The De'Longhi Classic Signature is the best first comparison for a traditional home espresso workflow.",
    verdictReason:
      "It pairs pump espresso with an adjustable milk frother without forcing buyers into a very large all-in-one system. The Stilosa is the clearer budget practice machine, while the Ninja Luxe Café is the stronger choice when espresso, drip coffee and cold brew must share one counter position.",
    intro: [
      "The best home espresso machine is the one whose learning curve matches the drink you want every morning. A manual or semi-automatic machine gives more influence over dose, distribution and milk texture, but it also makes grinder quality and technique part of the purchase. An assisted or all-in-one system reduces decisions at the cost of size, complexity and cleaning.",
      "Do not rank machines by advertised pump pressure alone. Espresso at the coffee bed depends on the complete system, including grind, dose, basket and flow. A stable grinder, repeatable preparation and fresh coffee usually matter more than a headline 15- or 20-bar pump claim.",
      "Milk drinks add a second workflow. A steam wand rewards practice and can create fine texture; automatic milk systems prioritize consistency and speed but add tubes and containers. Check warm-up behavior, recovery between brewing and steaming, tank removal direction and the space needed to lock in the portafilter.",
      "Beginner intent changes the ranking logic. A forgiving basket, understandable controls, a realistic grinder plan and a milk system you will clean are more useful than a long feature list. This guide therefore compares workflow and ownership first, then shows which exact specifications the catalog states for the three picks and which details must be verified on the listing or manual.",
    ],
    picksHeading: "Three Amazon espresso picks for traditional, budget and all-in-one buyers",
    picks: [
      { asin: "B0DQWC47JN", award: "Best overall home espresso starting point", reason: "De'Longhi's Classic Signature combines a recognizable semi-automatic format with an adjustable milk frother for espresso and milk-drink practice.", watchout: "A capable grinder and consistent puck preparation still determine much of the result." },
      { asin: "B08C96BG9H", award: "Best budget practice machine", reason: "The compact Stilosa offers a manual milk frother and traditional portafilter workflow at a more approachable entry point.", watchout: "Expect a hands-on routine and fewer convenience features than assisted systems." },
      { asin: "B0D45PK5V4", award: "Best all-in-one coffee station", reason: "The Ninja Luxe Café combines espresso, drip coffee and cold brew for households that want several drink styles from one system.", watchout: "The broad capability creates a larger appliance with more parts and a more involved cleaning routine." },
    ],
    formatTitle: "Match automation to how much technique you want to learn",
    formatIntro: "Traditional machines separate the grinder and brewing skill; assisted systems guide dosing or milk; super-automatic systems do more internally. Each saves effort in one place and adds maintenance somewhere else.",
    formatBullets: ["Semi-automatic machines offer control but depend heavily on grinder quality.", "Pressurized baskets are more forgiving of pre-ground coffee but offer less direct control.", "Built-in grinders save counter space but tie two important systems into one appliance.", "Automatic milk systems improve consistency and add milk-path cleaning.", "Multi-drink systems suit mixed households but occupy more space and require more setup."],
    ownershipTitle: "Budget for the complete espresso station",
    ownershipIntro: "The machine is only one part of a traditional setup. Include grinder, scale, tamper fit, knock box, milk pitcher, water treatment and cleaning supplies in the plan.",
    ownershipBullets: ["Measure space with the portafilter handle rotated into place.", "Check whether the water tank lifts upward or slides out the rear.", "Confirm basket diameter before buying accessories.", "Purge and wipe a steam wand immediately after every use.", "Follow backflush, descale and water-filter instructions for the exact machine."],
    extraSections: [
      {
        id: "beginner-workflow",
        eyebrow: "Beginner workflow",
        title: "What makes a home espresso machine beginner-friendly?",
        paragraphs: [
          "Forgiveness comes from the whole system. A pressurized basket can make suitable pre-ground coffee or an imperfect grind more drinkable, while a non-pressurized basket exposes dose, distribution and grind errors more clearly. Neither is automatically better: the first lowers the entry barrier, the second gives a more direct path to control as technique improves.",
          "The grinder is not an optional accessory for traditional espresso. Fine, repeatable adjustment matters because small grind changes alter flow through the coffee bed. If the machine does not include a suitable grinder, reserve counter space and budget for one instead of spending the entire amount on the brewing unit.",
          "Milk adds a separate skill and cleaning path. An adjustable or manual frother teaches texture control but requires immediate purging and wiping. A multi-drink system can simplify household choice, yet every extra mode adds setup, parts and descaling or milk-path procedures to learn.",
          "Price comparisons need the same honesty. The catalog does not provide a verified dated price for these picks, so this guide does not label a machine by a temporary dollar figure. Compare the complete station cost on the day you buy: machine, grinder if needed, scale, tamper fit, milk pitcher, water treatment and cleaning supplies.",
        ],
        bullets: [
          "Confirm whether pressurized, non-pressurized or both basket types are included.",
          "Confirm portafilter diameter before buying a tamper, basket or dosing accessory.",
          "Check whether a grinder is built in, sold separately or not stated in the catalog.",
          "Compare warm-up and brew-to-steam recovery in the exact manual, not from pump-bar claims.",
          "Check tank removal direction, drip-tray access and clearance under cabinets.",
          "Read the backflush, descale, water-filter and milk-cleaning routine before ordering.",
        ],
      },
      {
        id: "espresso-pick-features",
        eyebrow: "Feature comparison",
        title: "The three picks, feature by feature",
        paragraphs: [
          "The catalog is especially sparse for espresso: two picks have no catalog specs and each pick has only one or two catalog pros. The table therefore separates verified catalog facts from details that are not stated and must be checked on the exact listing or manufacturer manual. It does not invent tank size, pump pressure, portafilter diameter, grinder inclusion, warranty or price.",
        ],
        table: {
          caption: "Best home espresso machine top-pick feature comparison",
          columns: ["Feature", "De'Longhi Classic Signature", "De'Longhi Stilosa", "Ninja Luxe Café Premier"],
          rows: [
            ["Catalog format", "Espresso machine", "Espresso machine", "Espresso machine; 3-in-1"],
            ["Drink modes stated", "Espresso shots and milk drinks", "Espresso shots and milk drinks", "Espresso, drip coffee and cold brew"],
            ["Milk system stated", "Adjustable milk frother", "Manual milk frother", "Milk system detail not stated in catalog fields"],
            ["Grinder stated", "Not stated in catalog fields—verify", "Not stated in catalog fields—verify", "Not stated in catalog fields—verify"],
            ["Basket and portafilter", "Diameter and basket type not stated—verify", "Traditional portafilter workflow; diameter not stated", "Diameter and basket type not stated—verify"],
            ["Best for", "Traditional espresso and milk-drink practice", "Compact, hands-on practice at an approachable entry point", "Households wanting espresso, drip and cold brew in one station"],
            ["Skip it if", "You do not want to manage grind and puck preparation", "You want assisted controls or minimal technique", "You want the smallest, simplest cleaning routine"],
            ["Verify before buying", "Tank, dimensions, basket, grinder plan, warranty and current price", "Tank, dimensions, basket, grinder plan, warranty and current price", "Tank, dimensions, grinder, milk path, warranty and current price"],
          ],
        },
      },
      {
        id: "station-care-safety",
        eyebrow: "Ownership check",
        title: "Station size, cleaning and hot-water safety",
        paragraphs: [
          "Measure the machine with the portafilter handle rotated into place, the tank being removed and a milk pitcher under the wand. A compact body can still need a deep working area. Keep electrical parts away from sink splash, treat steam and hot water as burn hazards, and follow the manual for pressure release and cleaning chemicals.",
          "Coffee oils, milk residue and mineral scale are three different maintenance problems. Wipe and purge the milk system immediately after use, clean the group and basket as directed, and descale or backflush only by the exact machine procedure. A model with fewer modes can be the better beginner purchase if its routine is the one you will actually repeat.",
        ],
        steps: [
          { title: "Plan the station", body: "Allow room for grinder, scale, tamper, knock box, pitcher, tank removal and portafilter swing." },
          { title: "Dial in one variable", body: "Keep dose and preparation repeatable while adjusting grind in small steps." },
          { title: "Clean milk immediately", body: "Purge and wipe the wand or flush the milk path exactly as the manual directs." },
          { title: "Maintain water quality", body: "Use the specified filter, descale and backflush schedule for the exact machine." },
        ],
        links: [
          { label: "Best grind-and-brew coffee maker", href: "/guides/best-grind-and-brew-coffee-maker" },
          { label: "Best drip coffee machine", href: "/guides/best-drip-coffee-machine" },
          { label: "Best single-serve coffee maker", href: "/guides/best-single-serve-coffee-maker" },
          { label: "How we test and choose", href: "/methodology" },
        ],
      },
    ],
    criteria: [
      { title: "Workflow level", body: "Choose manual control, assisted preparation or one-touch automation based on the effort you want before caffeine." },
      { title: "Grinder plan", body: "Traditional espresso requires fine, repeatable adjustment; a general blade grinder is not an equivalent partner." },
      { title: "Milk system", body: "Steam wands reward technique, while automatic systems trade texture control for consistency and extra cleaning." },
      { title: "Counter clearance", body: "Portafilter swing, top-fill tanks and bean hoppers need operating space beyond the body dimensions." },
      { title: "Maintenance routine", body: "Coffee oils, milk residue and mineral scale need separate cleaning procedures." },
      { title: "Verified specifications", body: "Tank size, basket diameter, grinder inclusion, dimensions and warranty must come from the exact listing or manual when the catalog does not state them." },
    ],
    decisionRules: ["Choose semi-automatic for hands-on learning.", "Choose assisted controls when repeatability matters more than full manual control.", "Choose an all-in-one only if its extra drink modes will be used weekly.", "Reserve budget for an espresso-capable grinder.", "Check water and milk cleaning procedures before buying.", "Verify basket type and diameter before buying accessories."],
    mistakes: ["Buying by pump-bar number alone.", "Pairing a traditional machine with an unsuitable grinder.", "Forgetting portafilter and tank clearance.", "Leaving milk residue on or inside the frothing system.", "Expecting café consistency without a repeatable dose and grind.", "Assuming a multi-drink label means every accessory and grinder is included."],
    faqs: [
      { question: "How much should a beginner spend on espresso?", answer: "Set a complete budget for machine, grinder and basic accessories. A balanced entry setup is usually more useful than putting nearly everything into the machine." },
      { question: "Do I need a grinder?", answer: "For non-pressurized traditional espresso, a capable adjustable grinder is central. Pressurized baskets can be more forgiving of suitable pre-ground coffee." },
      { question: "Is 20-bar pressure better than 15 bar?", answer: "Not by itself. Advertised pump maximum is not a direct measure of extraction quality at the coffee bed." },
      { question: "Which machine is easiest for milk drinks?", answer: "Automatic milk systems reduce technique, while a steam wand gives more texture control after practice." },
      { question: "Can one machine replace drip coffee?", answer: "Only a multi-format model designed for both. An Americano from espresso is not identical to brewed drip coffee." },
      { question: "What is a pressurized basket?", answer: "It adds restriction after the coffee bed, making flow more forgiving of grind and preparation. It can help beginners, but it also limits how directly grind changes control extraction." },
      { question: "Why is my espresso sour or bitter?", answer: "Sour, fast shots often point to under-extraction; bitter, slow shots often point to over-extraction. Change one variable at a time, starting with grind, while keeping dose and preparation repeatable." },
    ],
  }),
  buyingGuide({
    slug: "best-grind-and-brew-coffee-maker",
    title: "Best Grind-and-Brew Coffee Makers for 2027: Burr, Blade, or Single-Cup?",
    category: "coffee-makers",
    eyebrow: "Bean-to-brew coffee, without the stale grounds",
    description: "Find the best grind and brew coffee maker for 2027: a 10-cup burr carafe model, a programmable blade coffee maker with grinder, and a single serve grind and brew with 6 cup sizes. Burr vs blade, cleaning, clogging, and decaf explained.",
    updated: "December 29, 2026",
    updatedIso: "2026-12-29",
    readTime: "16 min read",
    verdict: "Choose the grinder first, then the pot size",
    verdictReason: "For a shared morning pot, the Gevi 10-cup burr model is the strongest starting point in this guide. Choose the Cuisinart DGB-450NAS for a programmable glass-carafe routine with a grind-off option, or the Cuisinart DGB-30 for one freshly ground cup at a time.",
    intro: [
      "A coffee maker with grinder promises one simple upgrade: beans ground seconds before brewing. No separate grinder to store. No stale pre-ground coffee sitting open for weeks. When the bean path stays clean and dry, that promise is real.",
      "The catch hides between the hopper and the brew basket. Grounds, coffee oils, and steam all travel through the same narrow chute. If old grounds collect there, fresh beans land on stale residue, and flavor and clogging problems follow.",
      "That is why choosing the best grind and brew coffee maker for 2027 starts with two questions. First, burr or blade grinding? Second, a full 10-cup carafe or a single fresh cup? Brand names matter less than those two answers.",
      "This guide compares a 10-cup burr carafe machine, a programmable 10-cup blade model with a glass carafe, and a single-serve burr machine with 6 cup sizes. Each suits a different household rhythm, which our methodology page explains how we screen.",
      "One honesty note before the picks: we have not lab-tested these machines. Specs below come from catalog listings only. Where a detail is not stated in catalog, we say so plainly, so you can verify the listing or manual before ordering."
    ],
    picksHeading: "Our picks: burr carafe, blade carafe, and single-cup",
    picksIntro: "Read each award as a routine match, not a league table. Check the watch-outs closely, especially anything marked not stated in catalog, because hopper size, wattage, and dimensions decide real counter fit.",
    picks: [
      {
        "asin": "B0GCLCWD7W",
        "award": "Best burr grind-and-brew for a shared carafe",
        "reason": "The Gevi combines a built-in burr grinder with a 10-cup drip format, so a full pot starts with freshly ground beans in one machine. Burr grinding generally gives a more even particle range than blade grinding, which supports steadier extraction.",
        "watchout": "Carafe type, hopper size, wattage, dimensions, filter type, timer details, auto shut-off, and warranty length are not stated in catalog — verify listing/manual, including how the chute opens for cleaning."
      },
      {
        "asin": "B08DCPFJP6",
        "award": "Best programmable blade option with grind-off",
        "reason": "The Cuisinart DGB-450NAS is a 10-cup programmable coffee maker with grinder, a glass carafe, and a grind-off option for pre-ground coffee. That bypass makes decaf nights and guest coffee easier without emptying beans from the hopper.",
        "watchout": "Its blade grinder gives a broader particle range and less grind adjustment than burr systems. Hopper size, wattage, dimensions, filter type, and warranty length are not stated in catalog — verify listing/manual."
      },
      {
        "asin": "B0FNXPWVD8",
        "award": "Best single serve grind and brew for one person",
        "reason": "The Cuisinart DGB-30 pairs a stainless burr mill with 6 cup sizes, strength control, and an over-ice option. It grinds for one fresh cup instead of a pot, so solo drinkers waste less coffee and skip stale carafe leftovers.",
        "watchout": "It will not fill a shared carafe for guests. Hopper size, wattage, dimensions, filter type, timer details, auto shut-off, and warranty length are not stated in catalog — verify listing/manual."
      }
    ],
    formatTitle: "Burr, blade, carafe, or single-cup: the formats",
    formatIntro: "A grind-and-brew machine is really two appliances sharing a housing. Judge the grinder and the brewer separately first. Then decide whether combining them helps your mornings or just combines the cleaning.",
    formatBullets: [
      "Burr grinders crush beans between two surfaces, aiming for a narrower, more even particle range.",
      "Blade grinders chop with a spinning blade, simpler and often cheaper, with wider particle variation.",
      "10-cup carafe models suit households drinking together or refilling through the morning.",
      "Single-serve burr models suit one drinker who wants fresh grounds without a leftover pot.",
      "A grind-off or bypass mode lets pre-ground decaf brew without disturbing hopper beans.",
      "Programmable brewing helps scheduled mornings, but only if grinding noise will not wake the house."
    ],
    ownershipTitle: "Owning one: the chute decides whether you love it",
    ownershipIntro: "Ownership is mostly dry-path housekeeping. Steam rises from the brew basket, oils coat the chute, and fine particles stick. A two-minute brush-out habit prevents most stale flavor and most clogs owners blame on the beans.",
    ownershipBullets: [
      "Brush the grinder chute and hopper area on the manual schedule, more often with darker roasts.",
      "Keep water out of the grinder path unless the manual explicitly allows washing a part.",
      "Let the brew basket and chute area dry fully before reassembling after cleaning.",
      "Avoid oily or flavored beans if the manual warns against them; oils accelerate build-up.",
      "Empty beans you will not use soon; a warm hopper beside steam is poor storage.",
      "Descale the brewer side on schedule, especially with hard water, to protect flow and temperature."
    ],
    extraSections: [
      {
        "id": "who-it-suits",
        "eyebrow": "Fit check",
        "title": "Who a grind-and-brew machine suits, and who should skip it",
        "paragraphs": [
          "Who it suits: daily bean drinkers who want fresh grinding without a second appliance, households making a morning pot, and solo drinkers choosing single serve. Who should skip it: anyone unwilling to brush a chute, households switching beans constantly, and espresso drinkers needing fine, precise grinding.",
          "Counter space cuts both ways here. One combined machine can replace a grinder plus brewer, yet hoppers add height under cabinets. Dimensions for all three picks are not stated in catalog, so measure your cabinet clearance and verify the listing before ordering.",
          "Think about your second cup, not just your first. A 10-cup pot refills easily but sits and stales. A single fresh cup tastes best immediately, yet guests mean repeated cycles. Your honest refill pattern points to the right format quickly."
        ],
        "bullets": [
          "Fresh beans daily, one appliance preferred: strong fit.",
          "Shared morning pot: 10-cup carafe models lead.",
          "One drinker, varied times: single serve leads.",
          "Frequent bean switching: separate grinder is easier.",
          "No cleaning patience: expect stale flavor and clogs."
        ],
        "links": [
          {
            "label": "Best drip coffee machine guide",
            "href": "/guides/best-drip-coffee-machine"
          },
          {
            "label": "Best small coffee maker guide",
            "href": "/guides/best-small-coffee-maker"
          }
        ]
      },
      {
        "id": "burr-vs-blade",
        "eyebrow": "Grinder deep dive",
        "title": "Burr vs blade: why particle range changes the cup",
        "paragraphs": [
          "Extraction is a race between particle sizes. Fine particles give up flavor fast and can turn bitter. Coarse chunks extract slowly and can taste sour or thin. A cup containing both extremes can taste bitter and weak at the same time.",
          "Burr grinders narrow that spread by crushing beans through a set gap. The Gevi carafe model and the Cuisinart DGB-30 stainless burr mill follow this route. Blade grinding, as in the DGB-450NAS, chops longer for finer results, widening the spread.",
          "Neither mechanism rescues stale beans or a dirty chute. Burr consistency simply gives brewing a fairer starting point. If you drink coffee black and notice flavor differences, burr grinding usually matters. With milk, sugar, and dark roasts, the gap shrinks.",
          "Grind size still matters within each design. Too fine can slow drip flow and over-extract, leaving bitterness. Too coarse lets water rush through, leaving coffee thin. Small, single changes between pots teach you more than random dial spinning."
        ],
        "bullets": [
          "Burr: narrower particle range, steadier extraction, usually more adjustment.",
          "Blade: simpler mechanism, broader range, grind time controls fineness.",
          "Very fine dust plus coarse chunks is the classic blade signature.",
          "Dark, oily beans challenge both designs through faster build-up.",
          "Clean paths matter as much as grinder type for flavor."
        ],
        "table": {
          "caption": "Burr vs blade grinding in grind-and-brew machines",
          "columns": [
            "Factor",
            "Burr grinder",
            "Blade grinder"
          ],
          "rows": [
            [
              "Particle range",
              "Narrower and more even",
              "Broader, dust plus chunks"
            ],
            [
              "Adjustment",
              "Usually a set grind gap",
              "Longer grinding means finer"
            ],
            [
              "In this guide",
              "Gevi 10-cup; Cuisinart DGB-30",
              "Cuisinart DGB-450NAS 10-cup"
            ],
            [
              "Best for",
              "Black coffee, flavor focus",
              "Simplicity, milk drinks, value"
            ]
          ]
        }
      },
      {
        "id": "dose-and-small-batch",
        "eyebrow": "Dose and ratio",
        "title": "Dose, ratio, and making a half pot that still tastes right",
        "paragraphs": [
          "Good drip coffee lives near a simple ratio: roughly 1 part coffee to 15 to 17 parts water by weight. A 10-cup pot at full volume needs far more grounds than a half pot. Weak coffee usually means dose did not track water.",
          "Check how each machine pairs grind amount with selected brew size. That coordination detail is not stated in catalog for our picks, so verify the listing or manual. Strength settings help, but they cannot fix a badly mismatched dose.",
          "Small batches need extra care in a big basket. A thin, uneven grounds bed lets water channel through one spot, under-extracting the rest. If half pots are your daily reality, a smaller brewer or the single-serve DGB-30 may suit better.",
          "Strength control helps at the margins, not as a rescue. The DGB-30 lists strength control among its catalog features, while carafe models vary. Verify exactly what each setting changes, because labels alone do not guarantee dose changes."
        ],
        "bullets": [
          "Start near 1:15 to 1:17 coffee-to-water by weight.",
          "Halve the water, halve the grounds; keep the ratio.",
          "Verify grind amount tracks brew size before buying.",
          "Thin beds in big baskets channel and taste weak.",
          "Change dose first, grind setting second, one at a time."
        ],
        "links": [
          {
            "label": "Best budget coffee makers under $100",
            "href": "/guides/best-budget-coffee-makers-under-100"
          },
          {
            "label": "Best single serve coffee maker guide",
            "href": "/guides/best-single-serve-coffee-maker"
          }
        ]
      },
      {
        "id": "cleaning-chute-hopper",
        "eyebrow": "Cleaning",
        "title": "Cleaning the chute and hopper before clogging starts",
        "paragraphs": [
          "Clogging rarely arrives suddenly. Oils coat the chute, fine dust sticks to the oil, steam dampens the layer, and each brew adds more. One morning grounds stop reaching the basket evenly, and the pot tastes weak despite fresh beans.",
          "The fix is boring and effective: dry brushing on a schedule. Exact access points differ by model and are not stated in catalog here, so follow your manual. Never introduce water into a grinder path the manual says to keep dry.",
          "Bean choice changes cleaning frequency. Dark, shiny, oily beans leave more residue than dry medium roasts. Flavored beans add coatings that can linger in the path and perfume later pots. When in doubt, the manual bean guidance wins.",
          "Watch for early warning signs between cleanings. Grounds piling unevenly in the basket, weaker pots, or stale smells from the hopper area all suggest retained residue. Catching build-up early keeps cleaning a brush job, not a rescue."
        ],
        "bullets": [
          "Brush chute and hopper area before build-up hardens.",
          "Keep the grinder path dry unless the manual allows washing.",
          "Dry basket and chute parts fully before reassembly.",
          "Oily and flavored beans mean more frequent cleaning.",
          "Weak pots with fresh beans often mean a blocked path."
        ],
        "steps": [
          {
            "title": "Unplug and empty",
            "body": "Switch off, unplug, and remove beans from the hopper if the manual allows, so loose grounds do not spill into the mechanism while you work."
          },
          {
            "title": "Brush the dry path",
            "body": "Open the chute access the manual describes and brush grounds from hopper outlet to brew basket, working gently around burrs or blade."
          },
          {
            "title": "Clear the basket area",
            "body": "Empty and rinse only parts the manual marks washable, then wipe steam residue from surrounding surfaces with a barely damp cloth."
          },
          {
            "title": "Dry, reassemble, test",
            "body": "Let every part dry completely, reassemble, and run a small grind-and-brew cycle to confirm grounds flow evenly into the basket."
          }
        ]
      },
      {
        "id": "carafe-single-bypass",
        "eyebrow": "Carafe vs single-cup",
        "title": "Thermal vs glass carafes, single cups, and the decaf bypass",
        "paragraphs": [
          "Carafe material shapes the second hour of coffee. A thermal carafe holds heat passively without cooking the coffee. A glass carafe, like the DGB-450NAS uses, shows volume at a glance but relies on a warming plate that can stew coffee over time.",
          "Gevi carafe type is not stated in catalog, so verify the listing if thermal versus glass matters to you. Do not assume either way from photos alone. The DGB-30 sidesteps the question entirely by brewing one cup, including an over-ice option.",
          "Who it suits: a grind-off bypass suits mixed households, where one person drinks regular and another decaf at night. Who should skip it: households that never touch pre-ground coffee and would rather keep the bean path as simple as possible."
        ],
        "bullets": [
          "Thermal carafe: passive heat, less stewing, volume hidden.",
          "Glass carafe: visible volume, warming plate can overcook.",
          "Single cup: freshest per serving, slower for guests.",
          "Grind-off bypass: decaf without emptying the hopper.",
          "Over-ice brewing: stronger coffee poured over ice."
        ],
        "links": [
          {
            "label": "Best 1-cup coffee brewers guide",
            "href": "/guides/best-1-cup-coffee-brewers"
          },
          {
            "label": "How we research guides",
            "href": "/methodology"
          }
        ]
      },
      {
        "id": "space-noise-safety-checklist",
        "eyebrow": "Before you buy",
        "title": "Counter space, grinding noise, safety, and your checklist",
        "paragraphs": [
          "Grinding is the loudest part of breakfast. A programmable 10-cup machine that grinds before dawn can wake light sleepers through walls. If mornings start at different times, single-cup grinding on demand, or grinding the night before, may keep peace better.",
          "Safety basics still apply to a combined appliance. Keep the hopper and chute dry, unplug before cleaning, and never reach near burrs or a blade while plugged in. Auto shut-off details for our picks are not stated in catalog, so verify them.",
          "Finally, decide whether all-in-one beats separate equipment for you. Combined machines save space and steps. Separate grinders and brewers upgrade and replace independently, and suit espresso ambitions better, as our home espresso guide shows. Neither answer is wrong; routines decide.",
          "Budget for ownership, not just the machine. Beans, filters where required, descaler, and a small brush all belong in the real cost. Filter type for these picks is not stated in catalog, so confirm consumables before the first brew."
        ],
        "bullets": [
          "Measure cabinet clearance; hoppers add serious height.",
          "Dimensions are not stated in catalog — verify listings.",
          "Dawn grinding noise can wake the whole household.",
          "Unplug before cleaning near burrs or blade.",
          "Verify auto shut-off and warranty length before ordering."
        ],
        "links": [
          {
            "label": "Best home espresso machines guide",
            "href": "/guides/best-home-espresso-machines"
          },
          {
            "label": "Affiliate disclosure",
            "href": "/disclosure"
          }
        ]
      }
    ],
    criteria: [
      {
        "title": "Grinder mechanism",
        "body": "Burr grinding narrows particle range for steadier extraction; blade grinding is simpler with wider variation. We label each pick honestly so flavor-focused buyers can choose burr with eyes open."
      },
      {
        "title": "Brew format fit",
        "body": "A 10-cup carafe and a single fresh cup solve opposite problems. We match format to household rhythm first, because the wrong size annoys daily regardless of grinder quality."
      },
      {
        "title": "Bypass and programmability",
        "body": "A grind-off option supports decaf and pre-ground coffee without emptying the hopper. Programmable brewing helps scheduled mornings, provided grinding noise and timer details suit your household."
      },
      {
        "title": "Carafe and cup options",
        "body": "Glass shows volume and uses warming heat; thermal holds heat passively. Single-serve models trade carafe convenience for 6 cup sizes, strength control, and over-ice flexibility in the DGB-30."
      },
      {
        "title": "Cleaning access",
        "body": "Chute and hopper access decide long-term flavor more than feature lists. Integrated paths collect oils, fines, and steam residue, so easy dry brushing is a genuine buying criterion."
      },
      {
        "title": "Verified facts only",
        "body": "Hopper size, wattage, dimensions, filter type, timer details, auto shut-off, warranty length, and Gevi carafe type are not stated in catalog where listings omit them, never invented here."
      }
    ],
    decisionRules: [
      "Kitchen idea: grind a small extra spoonful on Sunday, seal it airtight, and keep it for a silent early Monday cup when the grinder would wake everyone.",
      "If two or more people drink together most mornings, choose a 10-cup carafe model and keep the chute brushed weekly.",
      "If black-coffee flavor matters most, choose burr grinding, either the Gevi carafe model or the single-serve DGB-30.",
      "If decaf or pre-ground coffee is regular, require a grind-off bypass like the DGB-450NAS offers before buying.",
      "If only one person drinks, at unpredictable times, choose single serve with 6 cup sizes over a stale pot.",
      "If cabinet clearance is tight, verify dimensions on the listing first; hopper height is the usual surprise.",
      "If a specification you care about is not stated in catalog, verify the listing or manual before ordering."
    ],
    mistakes: [
      "Warning: never wash the grinder chute with water unless the manual explicitly allows it; moisture plus grounds creates the clog you were trying to prevent.",
      "Storing beans in the hopper for weeks beside rising steam, then blaming the grinder for stale flavor.",
      "Using oily or flavored beans against manual guidance, accelerating chute build-up and lingering flavors.",
      "Buying a 10-cup carafe machine for one daily cup, then drinking stewed leftovers or wasting coffee.",
      "Brewing a half pot with a full-pot dose, or the reverse, then calling the machine weak or bitter.",
      "Ignoring retained grounds in the chute until flow blocks and fresh beans brew through stale residue.",
      "Assuming thermal carafe, auto shut-off, or warranty details that are not stated in catalog for your pick."
    ],
    faqs: [
      {
        "question": "Is a burr grinder worth it over blade?",
        "answer": "For black coffee, usually yes. Burr grinding gives a narrower particle range, so extraction is steadier and cups taste less bitter and sour at once. With milk, sugar, and dark roasts, blade grinding bothers many drinkers far less."
      },
      {
        "question": "Can I use pre-ground coffee in a grind-and-brew machine?",
        "answer": "Only if the model has a grind-off or bypass mode. The Cuisinart DGB-450NAS includes a grind-off option in its catalog listing. For the other picks here, bypass details are not stated in catalog, so verify the listing or manual."
      },
      {
        "question": "Are oily or flavored beans safe in these machines?",
        "answer": "Check your manual first, because many integrated grinders warn against oily or flavored beans. Oils and flavor coatings build up in the chute faster, raising clogging risk and lingering in later pots. Dry medium roasts are the safer default."
      },
      {
        "question": "Why does my grind-and-brew chute keep clogging?",
        "answer": "Oils coat the chute, fine particles stick, and steam dampens the layer until grounds stop flowing evenly. Brush the dry path on schedule, keep water out of the grinder, dry parts fully, and reconsider very oily beans."
      },
      {
        "question": "How do I make decaf without emptying the hopper?",
        "answer": "Use a grind-off bypass with pre-ground decaf, as the DGB-450NAS allows, following its basket and dose instructions. Without a bypass, you must empty regular beans first or brew decaf another way, which mixed households find tedious nightly."
      },
      {
        "question": "How loud is grinding early in the morning?",
        "answer": "Grinding is brief but sharp, and it carries through walls more than brewing sounds. Programmable dawn grinding can wake light sleepers. Grind the night before, brew on demand later, or choose single-cup grinding when noise matters."
      },
      {
        "question": "How often should I clean the hopper and chute?",
        "answer": "Follow the manual schedule as a minimum, and brush more often with dark, oily beans or daily carafe use. If pots taste stale or weak despite fresh beans, clean the dry path before changing beans or settings."
      },
      {
        "question": "Can I brew a half pot in a 10-cup machine?",
        "answer": "Yes, if dose halves with water to keep the ratio near 1:15 to 1:17. Verify how grind amount tracks brew size, since that detail is not stated in catalog here. Thin beds in big baskets can channel."
      },
      {
        "question": "Thermal or glass carafe: which should I choose?",
        "answer": "Thermal holds heat passively without stewing coffee on a warming plate. Glass, as on the DGB-450NAS, shows volume clearly but can overcook coffee left warming. Gevi carafe type is not stated in catalog, so verify its listing."
      },
      {
        "question": "Grind-and-brew or separate grinder and brewer?",
        "answer": "All-in-one saves counter space and steps, and suits one routine well. Separate equipment upgrades and replaces independently, switches beans easily, and suits espresso better. Choose combined for convenience, separate for flexibility and long-term tinkering."
      }
    ],
    didYouKnow: [
      "A 1:16 coffee-to-water ratio means about 60 grams of coffee for a litre of water, so halving the pot without halving the dose doubles strength.",
      "Specialty coffee guidance often targets brewing water near 195-205°F, hot enough to extract flavor without the harshness boiling water can pull from grounds.",
      "Ground coffee stales far faster than whole beans because grinding multiplies surface area exposed to oxygen, which is why grinding seconds before brewing matters.",
      "Blade grinders can produce dust-fine particles and coarse chunks in one batch, while burr grinders crush beans through a set gap for a narrower range."
    ],
  }),
  buyingGuide({
    slug: "best-small-coffee-maker",
    updated: "December 15, 2026",
    updatedIso: "2026-12-15",
    title: "Best Small Coffee Maker: 58 Compact Brewers Compared",
    category: "coffee-makers",
    eyebrow: "Compact coffee-maker guide",
    description:
      "Compare 58 small coffee makers by real footprint, mug or carafe capacity, reservoir access, storage clearance, brew format and the cleanup expected in a tight kitchen.",
    verdict: "A five-cup drip brewer is the most useful small format when more than one mug is needed.",
    verdictReason:
      "The Mr. Coffee Mini Brew is the simplest compact value option. KRUPS adds a reusable filter and stainless design, while the Cuisinart five-cup model adds a stainless carafe and removable reservoir for buyers prioritizing handling and heat retention.",
    intro: [
      "A small coffee maker is not just a narrow machine. Top-fill lids need cabinet clearance, rear reservoirs need a path to the sink and long carafe handles need room to pour. Measure the complete brewing movement rather than only the body listed on a product page.",
      "Choose capacity by actual mugs. A five-cup coffee maker uses small coffee-industry cups, not five large travel mugs. Single-serve machines minimize batch waste; compact carafe brewers are faster when two people drink together or one person wants a second cup without repeating the setup.",
      "The best small machine also dries easily. Check whether the basket lifts out, whether the carafe opening accepts a cleaning brush and whether a permanent filter is included. A compact body with a difficult reservoir or trapped condensation can create more daily friction than a slightly wider design.",
      "The best small coffee maker is not simply the narrowest brewer on the shelf. For a small apartment, dorm, RV, or office, what matters is space in use: lid open, reservoir filled, carafe lifted clear, mug beside it. A compact 5-cup drip machine can suit one or two people very well — if its footprint, capacity, and cleaning routine match the corner you have in mind.",
      "All three picks here are 5-cup drip brewers, so the differences sit in the details. One leans on a simple switch workflow, one adds a reusable filter and pause-and-brew, and one uses a stainless carafe with a removable reservoir and charcoal water filter. Below: measuring your space, translating “5 cups” into mugs, and weighing carafe, filter, and upkeep — verified catalog facts only, with anything not stated flagged.",
    ],
    picksHeading: "Three Amazon compact brewers for value, reusable filtering and a stainless carafe",
    picks: [
      { asin: "B08QD33PZ2", award: "Best simple small coffee maker", reason: "The Mr. Coffee five-cup Mini Brew uses a direct switch workflow and compact glass-carafe format for basic everyday coffee.", watchout: "Its minimal control set is not intended for scheduling or detailed strength adjustment." },
      { asin: "B07X43VXZV", award: "Best compact reusable-filter pick", reason: "KRUPS combines a five-cup footprint with pause-and-brew, keep warm and a reusable filter.", watchout: "A glass carafe still relies on the warming plate and needs careful handling." },
      { asin: "B0B3G5Z7DR", award: "Best compact stainless-carafe pick", reason: "Cuisinart pairs five-cup capacity with a stainless carafe, removable reservoir and short keep-warm cycle.", watchout: "The stainless carafe hides remaining volume and adds a more involved lid-cleaning routine." },
    ],
    formatTitle: "Pick one cup or a compact carafe before measuring the machine",
    formatIntro: "Single-serve and five-cup brewers solve different problems. The right footprint follows the number of drinks, mug size and whether the machine stays on the counter.",
    formatBullets: ["Single serve minimizes stale leftovers for one irregular coffee drinker.", "Five-cup drip is efficient for two standard mugs or a planned second cup.", "Glass carafes show volume and use a warming plate.", "Thermal or stainless carafes retain heat without continuous plate heat.", "Top-fill, side-fill and removable tanks require different operating clearance."],
    ownershipTitle: "Compact should also mean easy to refill and dry",
    ownershipIntro: "A machine pushed under a cabinet must still open, vent and be filled without dragging it across the counter every morning.",
    ownershipBullets: ["Measure lid-open height, not only closed height.", "Check mug diameter and spout alignment to limit splashing.", "Choose a removable basket that can be rinsed without spilling grounds.", "Dry the reservoir and lid area if the machine will be stored.", "Confirm cord length and outlet position before choosing the final counter spot."],
    extraSections: [
      {
            "bullets": [
                  "Measure width, depth, and height of the exact spot.",
                  "Add clearance for the open lid, your hand, and steam.",
                  "Check reservoir filling and carafe removal without moving the machine.",
                  "Leave room for a mug, grounds or filters, and the cord.",
                  "Per-pick dimensions: not stated in catalog — verify listing/manual."
            ],
            "eyebrow": "Measure before you buy",
            "id": "measuring-operating-footprint",
            "links": [
                  {
                        "href": "/categories/coffee-makers",
                        "label": "Browse all coffee makers"
                  },
                  {
                        "href": "/methodology",
                        "label": "How we research and rank"
                  }
            ],
            "paragraphs": [
                  "Width is what shoppers compare first, because a narrow machine looks like it will tuck into any gap. But depth decides whether the brewer sits safely back from the counter edge, and height decides whether it fits under wall cabinets. A slim machine can still be awkward if deep or tall. Check all three dimensions against the exact spot where it will live.",
                  "Then measure the operating footprint, which is larger than the base. You need clearance for the lid to open fully, access to pour water into the reservoir without spilling, and room in front to slide the carafe out. In a dorm or RV, also allow for a mug, grounds or filters, and a cord route that avoids sinks and walkways. If you must rotate the brewer to fill it, that daily friction is part of its real size.",
                  "Cabinet clearance deserves its own check: countertop to cabinet underside, plus room for steam and your hand. Per-pick dimensions for our three choices are not stated in catalog — verify listing/manual before ordering, and compare those figures with your measurements rather than trusting a “compact” label. If the numbers are close, the end of a counter run, where the lid opens freely, often beats a tight slot between appliances."
            ],
            "title": "Footprint means more than width: measure the operating space"
      },
      {
            "bullets": [
                  "General math: 5 coffee cups ≈ 25 ounces, about two generous mugs.",
                  "Best fit: one person, two mugs; or two people, one each.",
                  "Dose for the water you brew; adjust strength by grounds.",
                  "One mug most days? Compare single-serve first.",
                  "Guests or a family pot? Choose a full-size drip brewer."
            ],
            "eyebrow": "Capacity, translated",
            "id": "real-capacity-mug-math",
            "links": [
                  {
                        "href": "/guides/best-single-serve-coffee-maker",
                        "label": "Best single-serve coffee makers"
                  },
                  {
                        "href": "/guides/best-drip-coffee-machine",
                        "label": "Best drip coffee machines"
                  }
            ],
            "paragraphs": [
                  "Coffee-maker “cups” are not mug-sized. As a general guide, a 5-cup brewer holds roughly 25 ounces, about two generous mugs or a few smaller cups. That suits one person wanting a second mug, or two people taking one each — not a household expecting a pot to carry breakfast or serve guests.",
                  "Dose scales with the water you actually brew, not the size on the box. As general guidance, many home brewers start around one to two tablespoons of grounds per 6 ounces of water and adjust to taste. Brewing a full batch and drinking it promptly usually beats tiny amounts in a basket designed for more, while brewing far more than you will drink wastes coffee on a warmer.",
                  "Think rhythm, not just volume. One mug and out the door? A single-serve machine may waste less coffee, though it ties you to its format. Two mugs reliably, or one shared with another person? A 5-cup drip brewer is the simpler, cheaper-to-run pattern. For a bigger household or frequent guests, step up to a full-size drip machine instead of brewing back-to-back small pots."
            ],
            "title": "What “5-cup” really means: mugs, dose, and daily rhythm"
      },
      {
            "bullets": [
                  "Simplest routine: Mr. Coffee switch workflow, glass carafe.",
                  "Reusable filter and pause-and-brew: KRUPS Simply Brew Compact.",
                  "Stainless carafe, removable reservoir: Cuisinart DCC-5570NAS.",
                  "Dorm or office rules may require auto shut-off — verify first.",
                  "Serving three or more daily? Choose a larger drip machine."
            ],
            "eyebrow": "The three picks, side by side",
            "id": "feature-comparison-who-for",
            "links": [
                  {
                        "href": "/guides/best-drip-coffee-machine",
                        "label": "Best drip coffee machines for bigger pots"
                  },
                  {
                        "href": "/methodology",
                        "label": "How we research and rank"
                  }
            ],
            "paragraphs": [
                  "With all three brewing the same nominal 5 cups, choose on workflow. The Mr. Coffee 5-Cup Mini Brew Switch suits someone wanting the simplest routine — a switch-led brew with a glass carafe — and no extras. Its filter type and auto shut-off are not stated in catalog — verify listing/manual, especially if a dorm or office requires automatic shut-off. Want confirmed conveniences instead? Pick one of the other two.",
                  "The KRUPS Simply Brew Compact 5-Cup suits drinkers who value daily conveniences: pause-and-brew for a mug mid-cycle, keep warm, a reusable filter that ends paper-filter shopping, and a drip-free glass carafe. The Cuisinart 5-Cup DCC-5570NAS suits someone preferring a stainless carafe, a removable reservoir that is easier to carry to the tap, a charcoal water filter, brew pause, and a stated 30-minute keep warm.",
                  "Skip this size class if you regularly serve three or more people, or need coffee held for hours — that is not what these compact picks promise in the catalog. Also skip any model whose verified dimensions, once checked, do not fit your space with the lid open. Small only helps when the machine stays out, plugged in, and easy to use daily."
            ],
            "table": {
                  "caption": "Verified catalog features for the three 5-cup picks. “Not stated” items should be checked on the listing or in the manual.",
                  "columns": [
                        "Feature",
                        "Mr. Coffee 5-Cup Mini Brew Switch",
                        "KRUPS Simply Brew Compact 5-Cup",
                        "Cuisinart 5-Cup DCC-5570NAS"
                  ],
                  "rows": [
                        [
                              "Capacity",
                              "5-cup drip",
                              "5-cup drip",
                              "5-cup drip"
                        ],
                        [
                              "Carafe",
                              "Glass carafe",
                              "Glass, drip-free carafe",
                              "Stainless carafe"
                        ],
                        [
                              "Controls / workflow",
                              "Switch workflow",
                              "Pause & brew",
                              "Brew pause"
                        ],
                        [
                              "Filter",
                              "Not stated in catalog — verify listing/manual",
                              "Reusable filter",
                              "Charcoal water filter"
                        ],
                        [
                              "Keep warm",
                              "Not stated in catalog — verify listing/manual",
                              "Keep warm; duration not stated in catalog — verify listing/manual",
                              "30-minute keep warm"
                        ],
                        [
                              "Reservoir",
                              "Not stated in catalog — verify listing/manual",
                              "Not stated in catalog — verify listing/manual",
                              "Removable reservoir"
                        ],
                        [
                              "Design note",
                              "Mini brew format",
                              "Stainless design",
                              "Not stated in catalog — verify listing/manual"
                        ],
                        [
                              "Auto shut-off, dimensions, watts, brew temperature",
                              "Not stated in catalog — verify listing/manual",
                              "Not stated in catalog — verify listing/manual",
                              "Not stated in catalog — verify listing/manual"
                        ]
                  ]
            },
            "title": "Feature comparison: who each pick is for — and who should skip it"
      },
      {
            "bullets": [
                  "Glass shows level and cleanliness; stainless resists breakage.",
                  "A drip-free spout matters on desks and small counters.",
                  "Reusable filters save paper costs but need rinsing each brew.",
                  "Paper filters give a cleaner cup; stock the correct size.",
                  "Removable reservoirs fill and rinse more easily in tight kitchens."
            ],
            "eyebrow": "Carafe, filter, water",
            "id": "carafe-filter-and-water",
            "links": [
                  {
                        "href": "/categories/coffee-makers",
                        "label": "Browse all coffee makers"
                  }
            ],
            "paragraphs": [
                  "Carafe material shapes durability and how long coffee stays pleasant. Glass, as on the Mr. Coffee and KRUPS picks, shows exactly how much is left and how clean it is, but can chip or break and generally relies on a warming plate. The KRUPS drip-free carafe matters where drips would land on a desk or cramped counter. Stainless, as on the Cuisinart, is generally harder to break, though the level is not visible.",
                  "Filter choice affects running cost and taste. A reusable filter, included with the KRUPS, means no paper filters to buy, store, or run out of, but it needs emptying and rinsing after each brew and can let more fine sediment through. Paper generally gives a cleaner cup and lift-and-bin cleanup, if you keep the right size in stock. The Mr. Coffee filter type is not stated in catalog — verify listing/manual so you know what to buy with it.",
                  "Water is your main ingredient, so reservoir design matters. A removable reservoir, like the Cuisinart's, is easier to fill at the tap and rinse — helpful where pouring into a fixed tank invites spills. Its charcoal water filter aims to improve water before brewing; such filters generally need periodic replacement, so check the manual for schedule and cost. Fresh cold water and a rinsed reservoir beat any feature list."
            ],
            "title": "Glass vs stainless carafes, permanent vs paper filters, and water"
      },
      {
            "bullets": [
                  "General SCA band: roughly 195–205°F; per-pick temperature not stated.",
                  "Fresh beans, right grind, correct dose beat marketing claims.",
                  "Very small batches can taste thin — dose carefully.",
                  "Never overfill past the marked capacity.",
                  "Drink or decant promptly; long warming dulls flavour."
            ],
            "eyebrow": "Taste, honestly",
            "id": "brew-temperature-small-batch",
            "links": [
                  {
                        "href": "/methodology",
                        "label": "How we research and rank"
                  },
                  {
                        "href": "/guides/best-single-serve-coffee-maker",
                        "label": "Best single-serve coffee makers"
                  }
            ],
            "paragraphs": [
                  "Good extraction generally happens when water meets grounds hot but not boiling; the Specialty Coffee Association's widely cited band is roughly 195–205°F. That is general brewing guidance, not a claim about these machines: per-pick brew temperature is not stated in catalog — verify listing/manual if a manufacturer publishes it. Fresh beans, grind, dose, and clean equipment usually matter more than marketing.",
                  "Small batches need their own honesty check. A full 5-cup pot gives water enough depth and contact time to extract evenly; a very small amount in the same basket can run through quickly and taste thin. If you regularly brew half a pot or less, dose carefully and consider whether single-serve matches your habit better. Never overfill past the marked capacity to stretch servings — it risks overflow and weak, messy coffee.",
                  "Keep-warm expectations need managing too. Coffee sitting on heat gradually loses fresh flavour, so a short window can be a feature if it nudges you to drink or decant promptly. The Cuisinart states 30-minute keep warm; the KRUPS lists keep warm with no stated duration, and the Mr. Coffee's is not stated in catalog — verify listing/manual. Pause features grab the first mug early, though it may differ in strength from the rest."
            ],
            "title": "Brew temperature and the small-batch honesty check"
      },
      {
            "bullets": [
                  "Rinse carafe, filter area, and reservoir daily.",
                  "Dishwasher safety not stated in catalog — verify listing/manual.",
                  "Descale on the manufacturer's schedule, sooner with hard water.",
                  "Replace charcoal water filters as the manual directs.",
                  "Auto shut-off not stated in catalog — verify before dorm, office, or RV use."
            ],
            "eyebrow": "Ownership",
            "id": "cleaning-descaling-storage-safety",
            "links": [
                  {
                        "href": "/categories/coffee-makers",
                        "label": "Browse all coffee makers"
                  },
                  {
                        "href": "/guides/best-drip-coffee-machine",
                        "label": "Best drip coffee machines"
                  }
            ],
            "paragraphs": [
                  "The easiest small coffee maker to live with is the one you will actually clean: empty grounds, rinse carafe and filter area, wipe drips before they bake on. A reusable filter needs rinsing after each use; a removable reservoir rinses more easily than a fixed tank; glass shows residue, while stainless hides it and needs a deliberate wash. Dishwasher safety is not stated in catalog for these picks — verify listing/manual rather than assuming.",
                  "Descaling is the step small brewers cannot skip. Mineral build-up from hard water can slow brewing, affect temperature, and leave off-flavours, so follow the manufacturer's guidance for your model and water hardness. Replace a charcoal water filter on the manual's schedule; an exhausted one does little for taste. In an RV or dorm, empty the reservoir between uses and let parts dry to prevent stale odours while idle.",
                  "Safety and storage close the loop. Auto shut-off matters where a brewer may be forgotten — dorms, offices, RVs — and is not stated in catalog for these picks, so verify listing/manual and check building or campsite rules first. Keep the cord dry and away from the sink, give steam a clear path, and store the carafe where it cannot be knocked off an edge. Travelling? Empty all water and pack the carafe separately."
            ],
            "title": "Cleaning, descaling, storage, and safety in small spaces"
      }
],
    criteria: [
      { title: "Operating footprint", body: "Include lid, carafe and reservoir movement in the measurement." },
      { title: "Real drink capacity", body: "Translate coffee-maker cups into the mugs your household uses." },
      { title: "Fill access", body: "A narrow machine can still be frustrating if the water opening is hidden under cabinets." },
      { title: "Carafe style", body: "Glass and stainless formats change heat, visibility and cleaning." },
      { title: "Storage readiness", body: "Weight, cord control and complete drying matter when the brewer leaves the counter." },
     {"body": "We weigh the space a compact brewer needs in use — lid open, reservoir accessible, carafe removable, mug alongside. A machine dragged out from under cabinets every morning is not truly small, however narrow its base. Where dimensions are not stated in catalog, we say so rather than guessing.", "title": "Operating footprint, not just base size"}, {"body": "With every pick brewing 5 cups, we rank on catalog-verified workflow: carafe material, filter type, reservoir design, pause features, and stated keep-warm behaviour. Temperature, wattage, dimensions, and auto shut-off count only when stated; otherwise they are labelled not stated in catalog — verify listing/manual.", "title": "Verified features over headline claims"},],
    decisionRules: ["Choose single serve for one cup at a time.", "Choose five-cup drip for two mugs or a refill.", "Measure open-lid height.", "Choose a removable reservoir when sink access is easy.", "Prefer simple removable parts over extra presets."],
    mistakes: ["Treating five coffee cups as five large mugs.", "Measuring only the closed machine.", "Ignoring carafe-handle clearance.", "Storing the machine while damp.", "Buying a pod machine when a small shared carafe is cheaper per cup."],
    faqs: [
      { question: "How many mugs does a five-cup coffee maker make?", answer: "Usually about two larger household mugs, depending on the machine's stated cup measurement and your mug size." },
      { question: "Is single serve smaller than a five-cup brewer?", answer: "Often narrower, but some pod machines have large reservoirs. Compare full dimensions and lid or tank movement." },
      { question: "Which carafe stays hot longer?", answer: "A well-designed thermal or stainless carafe can retain heat without a warming plate; performance varies by exact model." },
      { question: "Can I put a small brewer under cabinets?", answer: "Yes only if there is room to open, fill and vent it safely. Measure operating height." },
      { question: "What is easiest to clean?", answer: "A simple removable basket, accessible reservoir and wide carafe opening generally reduce daily effort." },
      {"answer": "About two generous mugs. Coffee-maker cups are smaller than drinking mugs: generally, 5 cups is roughly 25 ounces, so one person gets a mug and a refill, or two people get one mug each. Need three or more mugs at once? Choose a full-size drip machine instead of brewing twice.", "question": "How many mugs does a 5-cup small coffee maker actually make?"},
      {"answer": "It depends on routine and local rules. A 5-cup drip brewer suits two mugs a day using ordinary ground coffee; single-serve suits one quick mug with less leftover. Either way, verify auto shut-off, dimensions, and dorm or campsite appliance rules first — auto shut-off is not stated in catalog for our picks, so check the listing or manual.", "question": "Is a 5-cup drip brewer or a single-serve machine better for a dorm or RV?"},
    ],
  }),
  buyingGuide({
    slug: "best-coffee-makers-for-stove-top",
    title: "Best Coffee Makers for Stovetop in 2027: Moka Pots and a Percolator Compared",
    category: "coffee-makers",
    eyebrow: "Stovetop coffee guide",
    description: "The best coffee makers for stovetop brewing in 2027, comparing a classic Bialetti moka pot, an induction-ready stainless moka pot, and a Farberware percolator, with honest cup-size math, hob safety, technique, and care.",
    updated: "December 28, 2026",
    updatedIso: "2026-12-28",
    readTime: "15 min read",
    verdict: "Start with the moka format, and choose between the classic and induction-ready versions by your hob, not by marketing.",
    verdictReason: "A moka pot makes concentrated coffee quickly with no electricity, paper filters, or pods, suiting one or two drinkers who dilute to taste or add milk. Choose the Bialetti New Venus Induction if induction matters, because its catalog listing states suitability for all hob types including induction. Choose the classic Bialetti Moka Express for the traditional format on a compatible hob. Choose the Farberware Yosemite percolator only for a larger, repeatedly cycled pot. None is a pump espresso machine, and none was lab-tested by us; this refresh rests on catalog-verified facts and clear limits where the catalog is silent.",
    intro: [
      "Searching for the best stovetop coffee maker sounds simple until the cup sizes stop making sense. A six-cup moka pot does not make six American mugs, an eight-cup percolator counts differently again, and an aluminum pot that works beautifully on gas may sit useless on induction. This December 28, 2026 refresh for 2027 searchers separates those issues before naming picks, because the wrong format bought for the wrong hob is the most common stovetop disappointment, and it is avoidable with honest arithmetic and compatibility checking.",
      "Stovetop brewing has two families here. A moka pot uses steam pressure in a sealed lower chamber to push hot water upward through ground coffee into an upper chamber, producing concentrated, heavy-bodied coffee closer in strength to espresso than drip, though not true pump espresso. A percolator boils water up a central tube, showers it over grounds, drains it back, and cycles it repeatedly through already brewed coffee. That recirculation makes a fuller pot, but timing and heat matter more, because every extra cycle extracts more and can turn the pot bitter.",
      "Cup math is where buyers need protection from assumptions. One moka cup is a small espresso-style serving, roughly one and a half to two fluid ounces in general usage, not an eight-ounce mug. The clearest catalog example here is the Bialetti New Venus Induction: six cups and 7.9 ounces total, about 1.3 ounces per named cup. That is roughly one modest mug of concentrate, two smaller servings, or the base for two diluted Americano-style drinks. If your household drinks three large mugs each morning, a six-cup moka pot means repeated brews.",
      "Hob compatibility comes before tradition or nostalgia. Induction hobs heat ferromagnetic cookware, so a stainless model explicitly listed for induction is a different purchase from a classic aluminum-style moka pot whose listing here does not state induction suitability. Glass and ceramic hobs raise questions about base diameter, flat contact, and scratching. Gas raises flame questions: flame should stay under the base, never licking toward the handle or safety valve. Your exact model and hob manuals outrank any general guide, including this one.",
      "Once those cautions are clear, the appeal is real. A stovetop brewer has no pump, electronics, pods, or much storage bulk. It suits a cabin, rental kitchen, or campsite where flame rules allow it, and rewards a simple routine: medium-fine grounds for moka, level and untamped, moderate heat, and prompt removal when flow turns pale and sputtering. Percolator owners trade simplicity for volume. Either way, gaskets, clean filters, and dry storage matter more than chasing a mythical perfect pot.",
      "Below, three catalog-verified picks are compared without prices, star ratings, or invented specifications. Where the catalog does not state ounces or induction compatibility, this guide says so and tells you to verify the listing and manual. That restraint matters in 2027, because listings change and variants multiply; checking base material, total ounces, and hob type will serve you longer than another superlative."
    ],
    picksHeading: "The stovetop picks, by format and hob",
    picksIntro: "These picks cover the decisions that divide buyers: classic moka tradition, induction-ready stainless moka brewing, and percolator volume. Read the watchouts as part of the recommendation, because cup size and hob fit decide whether a good pot suits your kitchen.",
    picks: [
      {
        "asin": "B00004RFRU",
        "award": "Best classic moka pot format",
        "reason": "The Bialetti Moka Express is the traditional six-cup moka format, counted in small moka or espresso-style cups, in the classic aluminum-style design described in the existing guide. It suits one or two drinkers who want concentrated coffee, diluted or with milk, without electricity or paper filters, and it benefits from the large body of shared technique around grind, heat, and gasket replacement.",
        "watchout": "Exact ounces are not stated in the catalog for this ASIN, so do not borrow a figure from another model; verify the exact listing and manual. Induction is also not stated here, and aluminum moka pots generally need an adapter plate on induction if usable at all, so verify your exact model and hob."
      },
      {
        "asin": "B07ZKZXM4B",
        "award": "Best induction moka pot",
        "reason": "The Bialetti New Venus Induction is a stainless steel six-cup moka pot listed at 7.9 ounces and suitable for all hob types including induction in its catalog title. That explicit induction statement and stated total volume make it the clearest choice for induction households and for planning servings from real ounces rather than a cup count.",
        "watchout": "Six cups means 7.9 ounces total, about one modest mug of concentrate, not six mugs. Confirm your hob minimum pan-detection diameter and the exact manual, because induction use still depends on base size and cooktop sensing."
      },
      {
        "asin": "B00005NCWQ",
        "award": "Best percolator for a fuller pot",
        "reason": "The Farberware Classic Stainless Steel Yosemite Percolator is an eight-cup stainless steel percolator for households wanting a larger pot in one brew rather than concentrated moka servings. Its recirculating extraction can serve several drinkers or a long morning, provided heat and timing are watched. It is the volume choice here, not the concentrated-coffee choice.",
        "watchout": "Ounces and induction compatibility are not stated in the catalog for this ASIN, so verify both before buying, especially for induction or glass-ceramic hobs. Continued cycling after the coffee is strong enough will over-extract and turn the pot bitter."
      }
    ],
    formatTitle: "Moka pot vs percolator: extraction decides the cup",
    formatIntro: "Format determines strength, serving size, timing, cleanup, and forgiveness when you are distracted. Choose extraction first, then the model.",
    formatBullets: [
      "Moka extraction is one upward pass under steam pressure, producing concentrated coffee many people dilute with hot water or milk.",
      "Percolator extraction recirculates brewed coffee through grounds repeatedly, so strength builds with cycles and timing prevents bitterness.",
      "Moka cups are small espresso-style servings; six cups at 7.9 ounces total on the Venus shows why mug drinkers must convert first.",
      "Percolator labels suggest a shared pot, but the Farberware entry here states no ounces, so eight-cup still needs verification.",
      "Moka technique centers on grind, untamped dose, moderate heat, and stopping as flow pales; percolator technique centers on gentle perking.",
      "Neither format makes true pump espresso or steams milk; compare electric options instead of forcing a stovetop pot to imitate them."
    ],
    ownershipTitle: "Ownership: gaskets, cleaning, and storage",
    ownershipIntro: "A stovetop brewer can last years if small consumable parts and cleaning habits are treated as ownership, not surprises.",
    ownershipBullets: [
      "Inspect the moka gasket for flattening, cracks, or hardening, and replace it with the correct exact-model size when sealing suffers.",
      "Keep filter plate and basket holes clear; trapped oils and fines flatten flavor and make flow uneven.",
      "Rinse promptly, dry fully, and store loosely assembled, because damp sealed chambers encourage stale odors and corrosion.",
      "Treat dishwasher guidance as model-specific; aluminum is commonly hand-washed, and handles, gaskets, and valves need manual permission.",
      "Never defeat the safety valve; if it is damaged, blocked, or corroded, stop use and follow manufacturer guidance.",
      "Store coffee separately and buy modest quantities, because stale grounds make any format taste flat."
    ],
    extraSections: [
      {
        "id": "cup-size-math",
        "eyebrow": "Serving math",
        "title": "How many ounces in a 6-cup moka pot?",
        "paragraphs": [
          "Six-cup has no universal ounce value across brands and models, which is why stated ounces matter. Here, the Bialetti New Venus Induction gives a concrete catalog figure: six cups, 7.9 ounces total, about 1.3 ounces per named cup. Two named cups make a short strong coffee; the whole pot makes roughly one modest mug of concentrate, or two Americano-style drinks with hot water added. Plan from the total, never from the word cup.",
          "For the classic Bialetti Moka Express here, exact ounces are not stated in the catalog for its ASIN, so this page prints no borrowed number. Sizes vary and listings are copied between variants; a wrong figure creates the classic complaint that a family pot brewed one mug. Find total ounces or milliliters for the exact variant, divide by how you drink, then decide if one brew covers your household."
        ],
        "bullets": [
          "Convert every cup claim to total ounces or milliliters before comparing.",
          "Treat one moka cup as a small espresso-style serving, not a mug.",
          "Use the Venus 7.9-ounce total as the worked example here.",
          "Count dilution honestly; concentrate plus water stretches servings but changes strength.",
          "Three large daily mugs mean repeated brews or a different format."
        ]
      },
      {
        "id": "hob-safety",
        "eyebrow": "Compatibility and safety",
        "title": "Induction, glass-ceramic, gas, and base diameter",
        "paragraphs": [
          "Induction is a material question first. The hob energizes ferromagnetic cookware, so the Venus earns its place because its catalog title states suitability for all hob types including induction. A classic aluminum-style moka pot differs: induction is not stated for the Moka Express ASIN here, and aluminum generally requires an adapter plate on induction, with slower heating as the trade-off. Verify the exact model, because similar-looking pots come in different materials.",
          "Geometry matters on every hob. The base should sit flat, match the burner or zone sensibly, and meet any minimum detection diameter. On gas, keep flame under the base and away from handle, gasket, and safety valve; high heat scorches coffee and heats handles. On glass or ceramic, lift rather than drag, keep the base clean and dry, and follow both manuals. Never leave a pressurized brewer unattended or fill above the safety-valve level where that rule applies."
        ],
        "bullets": [
          "Confirm induction suitability for the exact ASIN and variant.",
          "Check base diameter against your induction zone minimum.",
          "Keep gas flames under the base, clear of handle and valve.",
          "Lift pots on glass-ceramic; never slide a gritty base.",
          "Stay nearby and follow fill-line and valve instructions."
        ],
        "links": [
          {
            "label": "Best small coffee maker guide",
            "href": "/guides/best-small-coffee-maker"
          },
          {
            "label": "How we evaluate products",
            "href": "/methodology"
          }
        ]
      },
      {
        "id": "brewing-technique",
        "eyebrow": "Technique",
        "title": "Grind, dose, and heat: a calm stovetop routine",
        "paragraphs": [
          "Good moka coffee is restraint. Use medium-fine grounds, finer than drip but not powder-fine espresso grind, fill the basket level without tamping, and wipe the rim so the gasket seals. Tamping restricts flow and encourages sputtering and bitterness. Moderate heat and removing the pot as the stream pales improve more cups than accessories. Brew times vary by hob, fill, and grind, so treat general ranges as starting points and follow your manual.",
          "Percolator technique is restraint of another kind. Perk gently rather than boiling violently, watch color and aroma, and stop when strength is right. Because brewed coffee recirculates through grounds, extra minutes are extraction, not harmless warming. If the pot tastes harsh, shorten active perking, lower heat, or coarsen grind slightly before blaming beans."
        ],
        "bullets": [
          "Moka: medium-fine grind, level basket, no tamping, clean rim.",
          "Moka: moderate heat; remove as flow pales and sputters.",
          "Percolator: gentle perking and stop cycles before bitterness.",
          "Change one variable at a time to learn what helped.",
          "Follow the exact manual where it differs from general advice."
        ],
        "steps": [
          {
            "title": "Prepare the basket",
            "body": "For moka, add medium-fine grounds, level without pressing, and wipe the rim clean so the gasket seals evenly."
          },
          {
            "title": "Fill and assemble",
            "body": "Add water to the manual level, never above the safety valve where applicable, then hand-tighten chambers without forcing the handle."
          },
          {
            "title": "Heat moderately",
            "body": "Match flame or zone to the base, stay nearby, and watch for steady flow rather than aggressive sputtering."
          },
          {
            "title": "Stop on time",
            "body": "Remove moka as flow pales, or stop percolator cycling at the right strength, then serve promptly."
          }
        ]
      },
      {
        "id": "comparison-table",
        "eyebrow": "Side by side",
        "title": "The three picks compared on stated facts",
        "paragraphs": [
          "This table uses only facts stated for these catalog entries, or clearly labeled not stated. Borrowed ounces or induction claims are how buyers end up with a pot that fits neither hob nor household. Where a cell says verify, treat that check as part of the purchase, ideally before checkout rather than after delivery.",
          "Read by decision, not rank. Induction households start with the Venus. Traditional-format buyers with a compatible hob start with the Moka Express. Households wanting a fuller shared pot start with the Yosemite percolator and accept timing discipline. If none describes you, a single-serve or small electric brewer may fit better."
        ],
        "bullets": [
          "Stated facts and not-stated labels are both useful information.",
          "Induction need points to the Venus, subject to base checks.",
          "Concentrated servings point to moka, sized by total ounces.",
          "A fuller shared pot points to the percolator, with timing accepted.",
          "Verify every not-stated cell before buying the exact variant."
        ],
        "table": {
          "caption": "Catalog-stated facts for the three stovetop picks",
          "columns": [
            "Pick",
            "Format and stated size",
            "Material and hob facts"
          ],
          "rows": [
            [
              "Bialetti Moka Express (B00004RFRU)",
              "Moka pot, 6 moka cups; exact ounces not stated in catalog",
              "Classic aluminum-style format; induction not stated, verify model and adapter need"
            ],
            [
              "Bialetti New Venus Induction (B07ZKZXM4B)",
              "Moka pot, 6 cups, 7.9 oz total stated",
              "Stainless steel; suitable for all hob types including induction per catalog title"
            ],
            [
              "Farberware Yosemite Percolator (B00005NCWQ)",
              "Percolator, 8-cup; ounces not stated in catalog",
              "Stainless steel; induction not stated, verify listing and manual"
            ]
          ]
        },
        "links": [
          {
            "label": "Best single-serve coffee maker guide",
            "href": "/guides/best-single-serve-coffee-maker"
          },
          {
            "label": "Affiliate disclosure",
            "href": "/disclosure"
          }
        ]
      },
      {
        "id": "materials-care",
        "eyebrow": "Materials and care",
        "title": "Aluminum vs stainless steel, gaskets, and dishwashers",
        "paragraphs": [
          "Classic aluminum-style moka pots are light, traditional, and responsive on suitable hobs, but aluminum finishes are commonly hand-washed because dishwasher detergents can dull them. Stainless steel, in the Venus and Yosemite here, suits buyers preferring that material, and the Venus adds stated induction suitability. Neither material excuses neglect: old oils, hard-water scale, and damp storage spoil flavor, and descaling should follow the exact manual.",
          "The gasket is forgotten until coffee leaks from the seam. Heat, pressure, and oils age it, so inspect during cleaning, keep a correct-size spare for daily brewing, and replace it when flattened, cracked, or no longer sealing with normal hand-tightening. On dishwashers, follow the manual part by part; a stainless body does not make handles, gaskets, and valves dishwasher-safe."
        ],
        "bullets": [
          "Hand-wash aluminum unless the exact manual allows dishwasher use.",
          "Inspect gaskets for flattening, cracks, and hardening; keep spares.",
          "Clear filter holes and rinse oils promptly to protect flow.",
          "Dry fully and store loosely assembled, never sealed damp.",
          "Descale only by methods the manual allows for your material."
        ]
      },
      {
        "id": "who-for-skip",
        "eyebrow": "Fit check",
        "title": "Who stovetop coffee suits, and who should skip it",
        "paragraphs": [
          "Stovetop suits small households, concentrated-coffee drinkers, and cabin or campsite cooks where flame rules allow a burner. Renters and dorm residents must check rules first: many dormitories prohibit open flames and some restrict hot plates, and a moka pot on an allowed electric hob is a different question from a prohibited gas burner. Never improvise around a fire rule.",
          "Skip stovetop for several large mugs at once, true pump espresso with steamed milk, programmable timing, or walk-away brewing. Those are legitimate needs electric formats serve better. Compare one-cup, small, and espresso guides honestly rather than resenting a moka pot for not being a cafe machine. The best choice is the format, ounces, and hob fit you verified before arrival."
        ],
        "bullets": [
          "Choose moka for concentrated servings, dilution, and separate milk.",
          "Choose percolator for a fuller shared pot with active timing.",
          "Check camping, rental, and dorm flame rules before buying.",
          "Skip stovetop for programmable or true espresso needs.",
          "Verify ounces, material, and hob fit before checkout."
        ],
        "links": [
          {
            "label": "Best 1-cup coffee brewers guide",
            "href": "/guides/best-1-cup-coffee-brewers"
          },
          {
            "label": "Best home espresso machines guide",
            "href": "/guides/best-home-espresso-machines"
          }
        ]
      }
    ],
    criteria: [
      {
        "title": "Format before brand",
        "body": "Decide moka concentration versus percolator volume first, because extraction determines strength, servings, timing, and cleanup more than any badge. A famous brand in the wrong format still brews the wrong coffee."
      },
      {
        "title": "Total ounces, not cup labels",
        "body": "Convert cup claims to total ounces for the exact variant. The Venus states 7.9 ounces for six cups; where ounces are not stated, verify rather than borrowing figures from similar models."
      },
      {
        "title": "Hob compatibility verified exactly",
        "body": "Match material, induction statement, base diameter, and flat contact to your hob manual. Induction, glass-ceramic, and gas impose different constraints, and similar variants can differ in the decisive fact."
      },
      {
        "title": "Technique you will actually do",
        "body": "Moka asks for grind control, an untamped basket, and prompt removal from heat; percolating asks for watched cycles. Choose the routine you will repeat on a tired weekday."
      },
      {
        "title": "Maintainable parts and spares",
        "body": "Gaskets and filters are consumable in practice, so favor models whose correct replacements you can identify by exact size. A pot that cannot seal is not durable, however solid it feels."
      },
      {
        "title": "Honest limits and safety",
        "body": "Respect fill lines, safety valves, flame placement, and fire rules, and accept no pot here is a pump espresso machine. Clear limits prevent disappointment and unsafe improvisation."
      }
    ],
    decisionRules: [
      "If your hob is induction, start with a model whose exact listing states induction suitability, such as the Venus, and confirm base detection.",
      "If you drink one or two concentrated servings, choose moka sized by total ounces, not its cup label.",
      "If several people drink from one brew, consider the percolator and accept timing its cycles.",
      "If ounces or induction compatibility are not stated, verify listing and manual before ordering.",
      "If you want true espresso and steamed milk daily, compare home espresso machines instead.",
      "If dorm, rental, or campsite rules prohibit your heat source, follow them and choose an allowed format.",
      "If you will not replace gaskets and clean filters, choose a simpler electric brewer you will maintain."
    ],
    mistakes: [
      "Reading six-cup moka as six mugs, then blaming the pot for one mug of concentrate.",
      "Assuming every moka pot works on induction because one stainless model does.",
      "Tamping moka grounds like pump espresso, slowing flow and encouraging bitterness.",
      "Using maximum gas heat so flames climb toward handle, gasket, and safety valve.",
      "Leaving a percolator cycling unattended, then calling the over-extracted pot strong.",
      "Dishwashing aluminum and gaskets without manual permission, dulling and aging them early.",
      "Over-tightening chambers to compensate for a flattened gasket needing replacement."
    ],
    faqs: [
      {
        "question": "Is moka pot coffee the same as espresso?",
        "answer": "No. Moka coffee is concentrated and espresso-like in strength, good diluted or with milk, but steam pressure in a moka pot is well below a pump espresso machine and does not produce true espresso extraction. Buy it for strong stovetop coffee, not as a substitute espresso machine."
      },
      {
        "question": "Will an aluminum moka pot work on induction?",
        "answer": "Generally aluminum alone does not couple with induction, so it typically needs an adapter plate if both manufacturers allow that combination, with slower heating. Induction is not stated for the classic Moka Express ASIN here, while the stainless Venus states all-hob suitability including induction, so verify your exact model."
      },
      {
        "question": "How many ounces is a 6-cup moka pot?",
        "answer": "It depends on the exact model, because a moka cup is a small espresso-style serving. The example here is the Bialetti New Venus Induction: six cups and 7.9 ounces total, about 1.3 ounces per named cup. For other models, find stated total ounces for that variant."
      },
      {
        "question": "Should you tamp coffee in a moka pot?",
        "answer": "No. Add medium-fine grounds, level gently, and wipe the rim clean, but do not tamp as for pump espresso. Pressing restricts moka flow and can cause sputtering, uneven extraction, and bitterness; a level untamped bed is what the format is designed around."
      },
      {
        "question": "When should a moka pot gasket be replaced?",
        "answer": "Replace it when flattened, cracked, hardened, or deeply stained, or when coffee leaks from the seam despite a clean rim and normal hand-tightening. No universal interval exists because brewing frequency, heat, and storage age gaskets differently, so inspect during cleaning and keep a correct spare."
      },
      {
        "question": "Can a moka pot or percolator go in the dishwasher?",
        "answer": "Only if the exact manual allows it, part by part. Aluminum finishes are commonly hand-washed to avoid dulling, and gaskets, handles, and valves need caution even with a stainless body. When in doubt, hand-wash, rinse promptly, and dry fully."
      },
      {
        "question": "Why does my moka coffee taste bitter or sputter?",
        "answer": "Common causes are excessive heat, too-fine or tamped grounds, an overfilled basket, stale coffee, or leaving the pot on heat after flow pales. Lower heat, use medium-fine untamped grounds, keep the rim clean, remove promptly, and change one variable at a time."
      },
      {
        "question": "How long should a percolator perk for strong coffee?",
        "answer": "Strength builds with each recirculation, so timing is the control and exact minutes vary with pot, fill, grind, and heat. Perk gently, watch color and aroma, taste, and stop earlier if previous pots were harsh, following manual guidance where given."
      },
      {
        "question": "Can I use a stovetop coffee maker on a glass or ceramic hob?",
        "answer": "Often yes, if both pot and cooktop manuals allow it and the base sits flat and clean. Lift rather than drag to protect the surface and match base to zone size. Induction glass tops additionally require a ferromagnetic base."
      },
      {
        "question": "Can moka coffee make milk drinks or an Americano?",
        "answer": "Yes, home-style. Dilute concentrate with hot water for an Americano-style cup, or add separately heated or frothed milk for a latte-style drink. It cannot steam milk or replicate pump espresso, so expect strong coffee plus your own milk preparation."
      }
    ],
  }),
  buyingGuide({
    slug: "best-drip-coffee-machine",
    updated: "December 13, 2026",
    updatedIso: "2026-12-13",
    title: "Best Drip Coffee Machine: 54 Brewers Compared",
    category: "coffee-makers",
    eyebrow: "Automatic drip guide",
    description:
      "Compare 54 drip coffee machines by batch size, showerhead and basket workflow, glass or thermal carafe, small-batch mode, programmability and cleaning access.",
    verdict: "The Cuisinart Brew Central 12-cup is the best balanced starting point for a familiar programmable drip routine.",
    verdictReason:
      "Its standard carafe capacity and programmable controls suit a broad household. Braun BrewSense is the control-focused alternative, while the Ninja CE251 is a useful comparison for buyers who want a familiar 12-cup machine with strength options.",
    intro: [
      "A good drip coffee machine should wet coffee evenly, match the batch you actually brew and remain easy to clean. Programmable clocks and strength buttons are useful only after basket geometry, water delivery and carafe handling are right.",
      "Capacity labels use small coffee cups. A 12-cup machine fits a household making several mugs, but it may be a poor match for one daily cup unless it has a credible small-batch mode. Brewing too little in a large basket can create a shallow bed that extracts differently.",
      "Carafe choice changes the ownership model. Glass makes volume visible and uses a hot plate; long holding can alter flavor. Thermal carafes retain heat without continuous plate heating but hide the remaining amount and often have narrower openings or more complex lids.",
      "Choosing the best drip coffee machine is less about the longest feature list and more about matching three things to your mornings: how much coffee you drink, how long it must stay hot, and how much attention you want to give the brew. The Cuisinart Brew Central is the straightforward 12-cup glass-carafe pick with programmable brewing and a warming plate. The Braun BrewSense adds a 24-hour timer and two brew styles for households that set up the night before. The Ninja CE251 keeps the 12-cup glass carafe format and leans on strength options for drinkers who adjust intensity without changing beans.",
      "Below we go deeper than capacity and carafe basics: brew temperature, showerhead water distribution, filter shape, small-batch modes, carafe lids, counter clearance, and descaling. Many of those details are missing from retail listings, so where our catalog does not state a specification for a pick, we say so and tell you to verify the listing or manual instead of guessing."
    ],
    extraSections: [
      {
        "bullets": [
          "Look for about 195 to 205 degrees Fahrenheit at the grounds.",
          "Sour, thin, or salty coffee often signals under-extraction.",
          "Bitter, ashy, drying coffee often signals over-extraction.",
          "Wattage alone does not prove brew temperature.",
          "Brew temperature and SCA status for all three picks: not stated in catalog — verify listing/manual."
        ],
        "eyebrow": "Brew science",
        "id": "brew-temperature-extraction",
        "links": [
          {
            "href": "/methodology",
            "label": "How we evaluate kitchen appliances"
          }
        ],
        "paragraphs": [
          "Coffee extraction is temperature-sensitive. The widely cited target is water roughly between 195 and 205 degrees Fahrenheit as it meets the grounds: hot enough to dissolve the sugars, acids, and aromatics that make coffee taste complete, but not so hot that it pulls harsh, ashy flavors. Water that arrives too cool under-extracts, leaving a thin, sour, or salty cup even with a generous dose. Water that is excessively hot, or stays in contact too long, over-extracts and turns bitter and drying. Adding more coffee or pressing a strong button does not reliably fix either problem, because dose and temperature solve different parts of the recipe.",
          "Honest shopping gets tricky here because many listings advertise capacity and timers while saying nothing useful about the temperature delivered to the brew basket. Water can boil in a reservoir and still arrive cooler after traveling through tubing and a showerhead, especially in the first minute. For the three picks in this guide, brew temperature is not stated in our catalog, so verify any temperature claim in the current listing or manual. The same caution applies to wattage: it hints at heating power but does not prove stable brew temperature.",
          "If consistent temperature matters most, look for certification rather than adjectives. The Specialty Coffee Association (SCA) certifies some home brewers against criteria covering brew temperature, brew time, and extraction. Certification is not the only route to a good cup, but it is a clearer signal than words like premium or barista-style. No pick here has an SCA status stated in our catalog, so we do not claim it for them; decide whether that verified benchmark is worth paying for."
        ],
        "title": "Brew temperature is where good drip coffee starts"
      },
      {
        "bullets": [
          "Even distribution prevents channeling and dry pockets.",
          "Check showerhead coverage in the manual or parts diagram.",
          "Flat-bottom baskets suit shallow beds; cones create a deeper bed.",
          "Level grounds, do not pack, and do not overfill the basket.",
          "Filter shape and size for all three picks: not stated in catalog — verify listing/manual."
        ],
        "eyebrow": "Even extraction",
        "id": "showerhead-water-distribution",
        "links": [],
        "paragraphs": [
          "Temperature only helps if hot water reaches all the grounds evenly. A showerhead or rainmaker plate should spread the stream across the coffee bed instead of drilling one hole through the middle. When distribution is poor, water channels through a single path, over-extracting grounds along that channel while leaving the edges dry. The result tastes bitter and weak at once: bitter from the channeled grounds, weak because much of the coffee never contributed. Wider spray coverage, a basket that keeps the bed level, and a lid that manages steam all support more uniform extraction.",
          "You cannot judge distribution from an exterior product photo, so check manuals, parts diagrams, or close-up listing images. Note how many openings the showerhead has, whether it covers most of the basket, and whether the basket takes a flat-bottom basket filter or a cone filter. Flat-bottom baskets present a wider, shallower bed that can be forgiving for full pots; cone filters create a deeper bed that can emphasize clarity when dose and grind suit them. Neither is automatically better. Filter type for these picks is not stated in our catalog, so confirm shape and size before stocking up on paper filters.",
          "Technique helps on any machine. Level the grounds with a gentle shake rather than packing them down, use a drip-appropriate grind rather than espresso-fine powder, and avoid overfilling the basket, which invites overflow as grounds bloom and swell. Pause-and-serve is a convenience for the first impatient cup, not a quality feature: pulling the carafe mid-brew concentrates the remaining drip and can leave the final pot uneven."
        ],
        "title": "Showerheads, rainmakers, and why dry pockets ruin a pot"
      },
      {
        "bullets": [
          "Cuisinart Brew Central: simple programmable full-pot routine.",
          "Braun BrewSense: night-before setup, 24-hour timer, two brew styles.",
          "Ninja CE251: for drinkers who regularly adjust strength.",
          "Not for buyers who require confirmed thermal carafe or SCA status without verifying."
        ],
        "eyebrow": "Side by side",
        "id": "top-picks-comparison",
        "links": [
          {
            "href": "/guides/best-small-coffee-maker",
            "label": "Best small coffee makers"
          }
        ],
        "paragraphs": [
          "This table is deliberately strict: it includes only what our catalog confirms, and every unconfirmed specification is labelled not stated rather than filled in from memory or marketing copy. Drip machines are often revised or bundled differently by retailer, and a dimension, filter type, or warranty term borrowed from a sibling model can mean a machine that does not fit under your cabinets or a drawer of wrong filters. Treat the not-stated rows as a pre-purchase checklist against the current listing and manual.",
          "On confirmed facts, the choice is about routine. The Cuisinart Brew Central suits a programmable full-pot household that finishes coffee the same morning. The Braun BrewSense suits planners who want a 24-hour timer and two brew styles. The Ninja CE251 suits drinkers who adjust strength often. None is confirmed in our catalog as a thermal-carafe machine, SCA-certified brewer, or small-batch specialist, so verify those points directly if they are must-haves."
        ],
        "table": {
          "caption": "Confirmed catalog facts only; verify everything else in the current listing or manual.",
          "columns": [
            "Feature",
            "Cuisinart Brew Central",
            "Braun BrewSense",
            "Ninja CE251"
          ],
          "rows": [
            [
              "Capacity",
              "12-cup",
              "12-cup",
              "12-cup"
            ],
            [
              "Carafe",
              "Glass carafe",
              "Not stated in catalog — verify listing/manual",
              "Glass carafe"
            ],
            [
              "Programmable timer",
              "Programmable",
              "24-hour timer",
              "Not stated in catalog — verify listing/manual"
            ],
            [
              "Strength or brew styles",
              "Not stated in catalog — verify listing/manual",
              "Two brew styles",
              "Strength options"
            ],
            [
              "Warming plate",
              "Warming plate",
              "Not stated in catalog — verify listing/manual",
              "Not stated in catalog — verify listing/manual"
            ],
            [
              "Brew temperature and SCA status",
              "Not stated in catalog — verify listing/manual",
              "Not stated in catalog — verify listing/manual",
              "Not stated in catalog — verify listing/manual"
            ],
            [
              "Filter type, wattage, dimensions",
              "Not stated in catalog — verify listing/manual",
              "Not stated in catalog — verify listing/manual",
              "Not stated in catalog — verify listing/manual"
            ],
            [
              "Price and warranty",
              "Not stated in catalog — verify listing/manual",
              "Not stated in catalog — verify listing/manual",
              "Not stated in catalog — verify listing/manual"
            ]
          ]
        },
        "title": "The three picks compared on confirmed facts only"
      },
      {
        "bullets": [
          "Glass plus warming plate stays hot but gradually cooks flavor.",
          "Thermal carafes preserve flavor; pre-warm them before brewing.",
          "Check lids for steam leaks, dribbles, and hidden residue channels.",
          "Replace chipped or cracked glass carafes promptly.",
          "Confirm auto shutoff; hot plates and steam can burn."
        ],
        "eyebrow": "After the brew",
        "id": "carafe-lid-heat-retention",
        "links": [],
        "paragraphs": [
          "Most drip coffee disappointment happens after brewing. A glass carafe on a warming plate stays hot because heat keeps being added, but that heat slowly cooks the coffee, flattening aroma and sharpening bitterness. The first cup and the cup poured ninety minutes later are effectively different drinks. A thermal carafe instead slows heat loss without adding energy, so flavor holds steadier while the coffee gradually cools; pre-warming it with hot water and keeping the lid closed between pours helps. Whichever style you choose, brewing only what will be drunk within an hour or two protects flavor best.",
          "The lid deserves more attention than it gets. A good carafe lid limits heat and aroma loss, pours without dribbling, and on many machines works with the basket valve so pause-and-serve does not leave a puddle. A loose lid leaks steam, cools the pot faster, and makes pouring messy. Check whether the lid removes for cleaning, whether coffee reaches hidden channels inside it, and whether replacement carafes and lids are sold separately. Inspect glass regularly too: chips at the rim or cracks near the handle are reasons to replace the carafe, not keep heating it.",
          "For these picks, the Cuisinart Brew Central and Ninja CE251 are confirmed with glass carafes, and the Cuisinart with a warming plate; the Braun BrewSense carafe material is not stated in our catalog, so do not assume thermal or glass. If coffee regularly sits for hours, brew smaller pots, move leftovers to an insulated bottle, or choose a confirmed thermal model. Keep safety in view as well: warming plates, steam, and fresh coffee burn quickly, so check auto shutoff behavior in the manual."
        ],
        "title": "Carafe lids, warming plates, and the second-hour problem"
      },
      {
        "bullets": [
          "A 12-cup carafe is roughly six to eight typical mugs.",
          "Small batches in a wide basket can under-extract.",
          "Strong settings adjust the cycle; they cannot replace proper dose.",
          "Bitter coffee needs less extraction, not a stronger setting.",
          "Small-batch mode for all three picks: not stated in catalog — verify listing/manual."
        ],
        "eyebrow": "Batch size and strength",
        "id": "small-batch-strength-controls",
        "links": [
          {
            "href": "/guides/best-home-espresso-machines",
            "label": "Best home espresso machines"
          },
          {
            "href": "/guides/best-grind-and-brew-coffee-maker",
            "label": "Best grind and brew coffee makers"
          }
        ],
        "paragraphs": [
          "A 12-cup rating describes the carafe, not your ideal batch. Coffee-machine cups are smaller than most mugs, so a full carafe is roughly six to eight typical mugs, and a two-mug household is brewing a small batch in a large basket. Small batches spread into a shallow bed, water passes through quickly, and extraction can run weak. A dedicated 1-to-4-cup or small-batch mode addresses this by adjusting the brew cycle for a shallower bed. Whether any pick here has one is not stated in our catalog, so verify it if two mugs is your normal weekday brew.",
          "Strength controls need the same honesty. Depending on the machine, a strong or bold setting may slow flow, extend contact time, or pulse the showerhead; the label alone does not reveal the mechanism, which is not stated in our catalog for these picks. What it cannot do is create coffee that is not in the basket. Weak coffee from too low a dose needs more coffee or less water, measured consistently. Bitter coffee usually needs less extraction, so a stronger setting makes it worse. Treat strength options as fine-tuning after dose, grind, and freshness are sensible.",
          "Who should skip a full-size machine? A single drinker wanting one fresh mug at a time is usually happier with a smaller brewer, and espresso-based drinks need a different category entirely. A household filling travel mugs for two commuters or hosting brunch will use the capacity. Match the machine to an ordinary Tuesday, not the largest gathering of the year."
        ],
        "title": "Small batches, strong buttons, and honest expectations"
      },
      {
        "bullets": [
          "Confirm filter shape and size; cone and basket are not interchangeable.",
          "Charcoal filters help taste but need scheduled replacement.",
          "Hard-water scale slows flow and lowers brew temperature.",
          "Descale per the manual, rinse well, never mix cleaners.",
          "Measure footprint, lid-open height, and carafe clearance first."
        ],
        "eyebrow": "Ownership",
        "id": "filters-water-descaling-ownership",
        "links": [
          {
            "href": "/guides/best-coffee-makers-for-stove-top",
            "label": "Best coffee makers for stove top"
          }
        ],
        "paragraphs": [
          "Ownership chores decide whether a machine stays pleasant or becomes counter clutter. Paper filters are cheap and cleanup is fast, but cone and basket filters are not interchangeable, and the wrong size can fold or overflow. A reusable mesh filter, where supported, saves paper but lets more fines and oils into the cup and needs regular washing so old oils do not turn rancid. Water matters too: chlorinated water can flatten flavor, and hard water deposits scale that slows flow and lowers brew temperature. A charcoal water filter can help taste where supported, but it is a consumable with a replacement schedule. Filter type and charcoal-filter support for these picks are not stated in our catalog.",
          "Descaling is the task owners postpone most, and symptoms arrive quietly: longer cycles, sputtering, a carafe that no longer fills to the line, and duller coffee as water arrives cooler and slower. Frequency depends on water hardness and brew volume, so follow the manual and treat any clean indicator as a prompt. Use only a manufacturer-approved method, rinse thoroughly, and never mix cleaning chemicals. Wash the carafe, lid, and basket at the same time, because coffee oils build up where a quick rinse misses and make fresh coffee taste stale.",
          "Finally, measure the counter before buying. Clearance is not just footprint: you need vertical room to open the reservoir lid, lift the basket, and slide the carafe out without tilting it under a cabinet, plus space for steam and an outlet the cord can reach without crossing a sink. Dimensions for these picks are not stated in our catalog, so compare listing dimensions, including lid-open height, with your measured space. A machine that fits the routine and the counter gets used daily."
        ],
        "title": "Filters, water, descaling, and counter space over time"
      }
    ],
    picksHeading: "Three Amazon drip machines for programmable everyday brewing",
    picks: [
      { asin: "B00005IBX9", award: "Best overall drip starting point", reason: "The Cuisinart Brew Central combines a familiar 12-cup glass-carafe format with programmability for a broad everyday routine.", watchout: "A warming plate is convenient, but coffee quality declines when a glass carafe sits hot for too long." },
      { asin: "B01EA5ZHIA", award: "Best control-focused alternative", reason: "Braun BrewSense adds a 24-hour timer and two brew styles in a standard 12-cup format.", watchout: "More control does not compensate for choosing a batch size much larger than normal use." },
      { asin: "B07S98411N", award: "Best familiar family alternative", reason: "The Ninja CE251 offers a 12-cup glass carafe and familiar countertop design for shared morning coffee.", watchout: "The full carafe body and warming system require dedicated counter and cleaning space." },
    ],
    formatTitle: "Batch size and carafe format matter more than the clock",
    formatIntro: "Choose the normal amount first, then decide how coffee should stay warm. Programming is a convenience layer, not the foundation of brew quality.",
    formatBullets: ["Five- to eight-cup brewers suit smaller households and counters.", "Ten- to fourteen-cup machines fit several mugs or group service.", "Glass carafes show volume and rely on a warming plate.", "Thermal carafes preserve heat without continuous plate exposure.", "Small-batch modes adjust the cycle when the basket is not full."],
    ownershipTitle: "The basket, showerhead and carafe lid all collect coffee residue",
    ownershipIntro: "Coffee oils and scale affect flavor and flow. Removable access and a clear cleaning cycle are more important than decorative stainless panels.",
    ownershipBullets: ["Remove and rinse the basket after each brew.", "Wash the carafe lid and valve areas where coffee can remain trapped.", "Descale according to water hardness and manufacturer guidance.", "Use the intended filter shape and size so water cannot bypass the bed.", "Do not leave brewed coffee on a hot plate longer than necessary."],
    criteria: [
      { title: "Normal batch", body: "Choose a basket and carafe designed for the amount brewed most days." },
      { title: "Water distribution", body: "A well-designed showerhead and level bed support more even contact." },
      { title: "Carafe handling", body: "Pour angle, lid opening and cleaning access affect every serving." },
      { title: "Small-batch mode", body: "A credible reduced-batch setting matters when the machine is often used below full capacity." },
      { title: "Cleaning cycle", body: "Clear descaling and removable-parts guidance protects flow and flavor." },
      {
        "body": "Measure width, depth, and height with the reservoir lid open, and check the carafe slides out and the basket lifts clear without tilting under cabinets. Leave room for steam and a cord route that avoids the sink. Dimensions for these picks are not stated in our catalog, so compare your measurements with the current listing, not a similar model.",
        "title": "Counter clearance and daily access"
      },
      {
        "body": "Check whether the warming plate switches off automatically, whether the interval adjusts, and what the manual says about steam and hot surfaces. A programmable timer is not permission to leave a hot plate running unattended for hours. Auto shutoff for these picks is not stated in our catalog — verify listing/manual.",
        "title": "Auto shutoff and hot-surface safety"
      }
    ],
    decisionRules: ["Choose capacity by mugs, not labeled cups.", "Choose thermal for passive heat holding.", "Choose glass for volume visibility and shorter holding.", "Require small-batch control for frequent half pots.", "Prioritize basket and carafe-lid access."],
    mistakes: ["Buying 14 cups for one daily mug.", "Leaving coffee on a hot plate for hours.", "Using the wrong filter shape.", "Ignoring carafe-lid residue.", "Descaling only after the machine slows down."],
    faqs: [
      { question: "What size drip machine should I buy?", answer: "Translate the labeled cups into your mugs and choose around the normal batch, not the largest gathering." },
      { question: "Is thermal better than glass?", answer: "Thermal is useful for holding without a hot plate; glass shows volume and is often easier to monitor. Neither is universally better." },
      { question: "Does a strong button add more coffee?", answer: "Usually it changes brew timing or flow rather than dose. Read the exact manual and adjust coffee amount within its recipe guidance." },
      { question: "Why is my coffee bitter?", answer: "Possible causes include grind too fine, too much coffee, prolonged hot-plate holding or residue. Change one variable at a time." },
      { question: "How often should I descale?", answer: "Use the manufacturer schedule and account for local water hardness and brewing frequency." },
      {
        "answer": "It can be if consistent brew temperature and extraction matter more than the lowest price. SCA certification means a brewer was evaluated against published criteria for temperature, brew time, and extraction, a clearer signal than marketing adjectives. It does not guarantee you will prefer the flavor, and uncertified machines can still please. No pick here has an SCA status stated in our catalog, so verify the exact model or choose a confirmed certified one if that is a requirement.",
        "question": "Is SCA certification worth paying more for?"
      },
      {
        "answer": "Sometimes, but a single mug is a small batch in a wide, shallow bed, so water can pass too quickly and under-extract. A small-batch or 1-to-4-cup mode helps where offered, and a correct dose for the smaller water volume matters more than a strong button. Small-batch mode is not stated in our catalog for these picks, so verify it in the listing or manual, or consider a smaller brewer if one mug is your routine.",
        "question": "Can a 12-cup drip machine brew one travel mug well?"
      }
    ],
  }),
  buyingGuide({
    slug: "best-1-cup-coffee-brewers",
    title: "Best 1-Cup Coffee Brewers for 2027: Pods, Grounds, or Pour-Over?",
    category: "coffee-makers",
    eyebrow: "Single-serve coffee, without the guesswork",
    description: "The best 1-cup coffee brewers for 2027 by format: a compact K-Cup pod machine, a grounds brewer for 8 to 14 ounce cups, and a manual pour-over. Cup size, cleanup, dorm and office fit, and cost per cup explained.",
    updated: "December 28, 2026",
    updatedIso: "2026-12-28",
    readTime: "15 min read",
    verdict: "Start with the format, not the brand",
    verdictReason: "For most one-cup drinkers, the Keurig K-Mini Mate is the easiest starting point if pods suit your routine and budget. Choose the Hamilton Beach The Scoop if you prefer your own grounds in an 8 to 14 ounce cup, and the OXO Brew Single Serve Pour-Over if you already own a kettle and want no powered base.",
    intro: [
      "A 1-cup coffee brewer sounds simple, yet it is where shoppers most often buy the wrong thing. The category mixes three different formats that happen to end with one mug: pod machines that trade flexibility for speed and almost no cleanup, single-serve grounds brewers that let you choose any coffee and adjust the dose, and manual pour-over brewers that remove the machine entirely and put temperature, pour rate, and timing in your hands. Choosing the best 1-cup coffee brewer for 2027 starts with your mornings, not a brand. Half awake and short on counter space? Pods earn their keep. Care about bean choice, strength, and running cost? Grounds usually win. Enjoy the ritual and already boil water daily? Pour-over can be the most satisfying and easiest to store.",
      "This guide was refreshed on December 28, 2026, for people shopping into 2027, and it is deliberately narrower than a general single-serve roundup. We kept three catalog-verified brewers, one per format, so every claim can be traced to a listing rather than marketing copy. A transparency note matters here: our screening removed pod-only consumable listings from the comparison, because coffee pod packs are not brewers and including them would inflate the pick count without helping you choose a machine. Our methodology page explains how listings are screened.",
      "Cup size is the second decision, and it matters more than it looks. A brewer that makes up to 12 ounces, like the Keurig K-Mini Mate below, covers a standard mug and many smaller travel cups, but not a large travel mug in one cycle. The Hamilton Beach The Scoop is catalogued for 8 to 14 ounce cups, giving more headroom for a taller mug or longer drink, provided the vessel fits under the outlet. The OXO Brew Single Serve Pour-Over is manual, so the practical limit is the mug beneath it and how much water you pour, although its capacity is not stated in the catalog and should be verified before you rely on a specific volume. Brew volume and mug clearance are different things, and confusing them is the fastest route to a return.",
      "Strength is the third decision, and it explains a constant complaint: the biggest cup setting tastes weak. Extraction depends on the ratio of coffee to water. The same pod or scoop stretched from 8 ounces to 12 or 14 has not made more coffee; it has diluted the same dose. Pod drinkers feel this most because the dose is fixed in the capsule. Grounds and pour-over drinkers can compensate by adding coffee or brewing smaller and stronger, topping up with hot water only if they prefer a longer drink. Understanding dilution before you buy prevents concluding a machine is broken when the issue is arithmetic.",
      "Space, rules, and cleanup decide the rest. Dorms and some offices restrict appliances by wattage, heating elements, or auto shut-off, and those rules vary by building, so a compact footprint does not automatically mean permission. Pod machines minimise washing up but create used capsules and higher consumable cost. Grounds brewers ask you to dose, empty, and rinse, yet accept any coffee. Pour-over needs only a dripper, filter, and kettle, stores in a drawer, and has no pump to descale, but asks for a few attentive minutes. Finally, an honesty note: we have not lab-tested these brewers. Where the catalog does not state a detail, we say so and tell you to verify the listing or manual rather than guessing."
    ],
    picksHeading: "Our three picks, one for each format",
    picksIntro: "Each pick leads a different format, so read the award as a use-case match rather than a ranking. Check each watch-out before ordering, especially mug clearance, dorm or office rules, and anything marked not stated in catalog.",
    picks: [
      {
        "asin": "B0FMTSRKYL",
        "award": "Best pod option for small spaces, dorms, and offices",
        "reason": "The Keurig K-Mini Mate is a single-serve K-Cup pod maker that brews up to 12 ounces and is catalogued as compact and portable for small spaces, dorms, and offices. Expect consistent smaller cups and a lighter drink near the full 12 ounces, because the pod dose is fixed.",
        "watchout": "Reservoir size, wattage, auto shut-off, reusable-filter compatibility, and any iced setting are not stated in catalog — verify listing/manual, and confirm your building allows a pod machine."
      },
      {
        "asin": "B0B94Q9WKN",
        "award": "Best grounds option for flexible 8 to 14 ounce cups",
        "reason": "The Hamilton Beach The Scoop, model 47620 in its Next Gen listing, is a single-serve grounds brewer catalogued for 8 to 14 ounce cups, the widest stated range here. Your own grounds mean you control the coffee and the dose, so strength can rise with cup size in a way pods cannot match.",
        "watchout": "Filter type, wattage, auto shut-off, and mug clearance are not stated in catalog — verify listing/manual, and measure your tallest travel mug before assuming it fits."
      },
      {
        "asin": "B01ENK41Q6",
        "award": "Best manual pour-over for control and easy storage",
        "reason": "The OXO Brew Single Serve Pour-Over is a manual brewer with no powered base, so you supply the kettle and control temperature, pour rate, and volume yourself. With no pump, reservoir, or heating element, there is little to descale or break, and it stores away instead of claiming counter space.",
        "watchout": "Capacity and filter type are not stated in catalog — verify listing/manual, and remember you need a kettle, filters, and a few attentive minutes per cup."
      }
    ],
    formatTitle: "Pods vs grounds vs pour-over: the real differences",
    formatIntro: "Format determines ongoing cost, cleanup, waste, and strength control. Compare the three routes against your actual weekday routine, not your ideal weekend one, because a 1-cup brewer succeeds or fails on ordinary mornings.",
    formatBullets: [
      "Pods: fastest and cleanest per cup, fixed dose, consistent flavour, but packaging in every serving and a used capsule each time.",
      "Grounds: any coffee you like, adjustable dose, lower consumable cost, but you dose, empty, and rinse after brewing.",
      "Pour-over: full control of temperature and extraction, no powered base, stores in a drawer, but needs a kettle and attention.",
      "Strength control rises as convenience falls: pods fix the dose, grounds let you scoop more, pour-over changes everything together.",
      "Cleanup differs in kind: capsule waste, a basket to rinse, or a filter to lift out and discard.",
      "Pod and grounds machines live on the counter; a manual dripper can disappear into a cupboard between uses."
    ],
    ownershipTitle: "Owning a 1-cup brewer: cost, care, and habits",
    ownershipIntro: "The purchase price is the smallest part of ownership. Consumables, filters, descaling, and daily rinsing decide whether the machine still feels convenient after three months, so plan for ownership before choosing.",
    ownershipBullets: [
      "Work out cost per cup from your receipts: divide pod or coffee-plus-filter spending by cups actually brewed, then multiply by weekly cups.",
      "Descale powered brewers on the manual schedule, sooner with hard water, because mineral build-up slows flow and changes extraction.",
      "Rinse grounds baskets and drip trays daily; old coffee oils turn rancid and flavour the next cup.",
      "Keep spare paper filters in stock if your brewer needs them; the habit breaks the morning you run out.",
      "Empty reservoirs you will not use for several days, especially in dorms and offices, to avoid stale water.",
      "Pour-over ownership is mostly kettle and filter care, with no pump or element to descale."
    ],
    extraSections: [
      {
        "id": "who-its-for",
        "eyebrow": "Fit check",
        "title": "Who a 1-cup brewer is for, and who should skip it",
        "paragraphs": [
          "A 1-cup brewer suits the solo drinker, couples with opposite schedules, students in small rooms, and office workers who want a fresh cup without negotiating over a shared pot. It shines when one person drinks one or two cups at unpredictable times, counter space is scarce, and a full carafe would sit stewing or be poured away.",
          "Skip it, or pause, if you regularly make coffee for three or more people, host guests weekly, or drink large travel mugs back to back every morning. Four single cups in sequence are slower and more wasteful than one pot, and pod costs multiply at that volume. Our small coffee maker and drip machine guides cover that side in depth."
        ],
        "bullets": [
          "One or two cups daily, at different times: fits well.",
          "Tiny kitchen, dorm desk, office corner: compact or manual leads.",
          "Different tastes at home: grounds and pour-over adapt cup by cup.",
          "Regular guests or a family pot: choose multi-cup instead.",
          "Large travel mug daily: check volume and clearance first."
        ],
        "links": [
          {
            "label": "Best small coffee maker guide",
            "href": "/guides/best-small-coffee-maker"
          },
          {
            "label": "Best drip coffee machine guide",
            "href": "/guides/best-drip-coffee-machine"
          }
        ]
      },
      {
        "id": "cost-per-cup",
        "eyebrow": "Running costs",
        "title": "Cost per cup: a method using your own numbers",
        "paragraphs": [
          "We do not quote cost-per-cup figures, because pod, coffee, and filter prices vary by retailer and promotion, and an invented number would mislead you. Use your own receipts instead. For pods, divide the box price by the number of pods; that is one cup before milk or sugar. For grounds, note how many cups you realistically brew from a bag at your usual dose, divide the bag price by that count, and add per-filter cost if you use paper. Pour-over uses the same grounds maths plus filters, with the kettle counted as a shared household item.",
          "Then multiply by your honest weekly volume, including the second cup you sometimes pretend does not happen, and compare a month of each format. Most people find pods cost more per cup in exchange for speed and cleanliness, grounds cost less in exchange for a minute of dosing and rinsing, and pour-over matches grounds on consumables while asking for time instead of counter space."
        ],
        "bullets": [
          "Pods: box price divided by pods per box.",
          "Grounds: bag price divided by realistic cups, plus filters.",
          "Pour-over: same grounds maths, kettle shared.",
          "Multiply by true weekly cups, including second cups.",
          "Re-run the numbers when brands or promotions change."
        ]
      },
      {
        "id": "cup-size-strength",
        "eyebrow": "Size and strength",
        "title": "Cup size, dilution, and why the largest setting tastes weak",
        "paragraphs": [
          "Every 1-cup brewer obeys one ratio: a fixed amount of coffee in more water makes a weaker drink. The same pod at 8 ounces and at 12 contains roughly the same coffee solids, spread thinner in the larger cup. That is why the Hamilton Beach The Scoop range of 8 to 14 ounces only helps if you increase the grounds dose as the cup grows, and why pour-over drinkers scoop more for a bigger mug. If coffee tastes watery at the largest setting, brew smaller and stronger first, then decide whether you wanted volume or flavour.",
          "Travel mugs add a physical constraint. A mug can be within brew volume yet too tall for the outlet, or fit underneath yet overflow because stated capacity includes lid and headspace. Measure mug height, compare it with clearance in the listing or manual, and remember clearance for our powered picks is not stated in catalog, so verification is on you."
        ],
        "bullets": [
          "Same dose plus more water always means weaker coffee.",
          "Increase grounds dose as cups grow toward 14 ounces.",
          "Brew smaller and stronger; top up only if preferred.",
          "Check mug height against outlet clearance, not just volume.",
          "A measuring jug test prevents overflow and guesswork."
        ],
        "table": {
          "caption": "How the three formats handle size and strength",
          "columns": [
            "Format",
            "Stated size",
            "Strength control"
          ],
          "rows": [
            [
              "K-Cup pods",
              "Up to 12 oz",
              "Fixed dose; smaller cup tastes stronger"
            ],
            [
              "Single-serve grounds",
              "8 to 14 oz",
              "Adjust the scoop as the cup grows"
            ],
            [
              "Manual pour-over",
              "Not stated in catalog",
              "Adjust dose, grind, and pour together"
            ]
          ]
        }
      },
      {
        "id": "pour-over-technique",
        "eyebrow": "Technique",
        "title": "Getting a good pour-over cup from a manual brewer",
        "paragraphs": [
          "Manual pour-over rewards a repeatable routine more than expensive equipment. Fresh grounds, water just off the boil, and a slow, even pour beat a rushed flood of boiling water every time. Because the OXO Brew Single Serve Pour-Over has no powered base, your kettle is the heating system: give it a moment off the boil if coffee tastes harsh, and pour gently enough that the grounds bed stays level.",
          "Filter handling is the quiet variable. Filter type for this brewer is not stated in catalog, so check the listing or manual and stock the correct size before it arrives. Rinsing a paper filter with hot water, where the manual allows, removes papery flavours and pre-warms dripper and mug. Prefer a stove-based routine? Our stove-top guide compares that route, while grind-and-brew machines suit people who want fresh grinding without manual pouring."
        ],
        "bullets": [
          "Use fresh grounds and water just off the boil.",
          "Pour slowly and evenly; keep the bed level.",
          "Rinse paper filters where the manual allows.",
          "Stock the correct filter size in advance.",
          "Change one variable at a time when cups disappoint."
        ],
        "steps": [
          {
            "title": "Set up and rinse",
            "body": "Place the dripper on a sturdy mug, add the correct filter, and rinse with hot water if the manual allows, discarding the rinse water so the cup starts clean and warm."
          },
          {
            "title": "Add grounds and bloom",
            "body": "Add grounds, pour just enough hot water to wet them evenly, and wait briefly while the coffee blooms and releases gas before continuing."
          },
          {
            "title": "Pour in slow stages",
            "body": "Add remaining water in slow, even stages, keeping the level steady rather than flooding the dripper, so extraction stays even throughout."
          },
          {
            "title": "Let it draw down",
            "body": "Allow the last water to drain fully, lift the filter out for disposal, and taste before adjusting dose or grind next time."
          }
        ],
        "links": [
          {
            "label": "Best coffee makers for stove top",
            "href": "/guides/best-coffee-makers-for-stove-top"
          },
          {
            "label": "Best grind and brew coffee maker",
            "href": "/guides/best-grind-and-brew-coffee-maker"
          }
        ]
      },
      {
        "id": "dorm-office-iced-guests",
        "eyebrow": "Real life",
        "title": "Dorm and office rules, iced coffee, and guests",
        "paragraphs": [
          "Compact, portable positioning makes the Keurig K-Mini Mate attractive for dorms and offices, but building rules outrank marketing. Residences may restrict wattage, exposed heating elements, or require auto shut-off, and those details are not stated in catalog for our picks, so verify the listing or manual, then check housing or workplace policy. Manual pour-over is nearly silent apart from the kettle.",
          "For iced coffee, brew strong and small, then pour over ice; a dedicated iced setting is not stated in catalog for the pod pick, so do not assume one exists. Grounds and pour-over drinkers can raise the dose and cut the water to offset melting ice. Guests expose the format limit: back-to-back cups mean repeated cycles and a host stuck in the kitchen. Two guests are manageable, six are a chore, so frequent hosts should pair a 1-cup brewer with a multi-cup option."
        ],
        "bullets": [
          "Check housing or workplace appliance rules before ordering.",
          "Verify wattage and auto shut-off on listing or manual.",
          "Dispose of pods and grounds promptly in shared spaces.",
          "Brew strong and small over ice for iced coffee.",
          "Frequent entertaining argues for a multi-cup companion."
        ],
        "links": [
          {
            "label": "Best single serve coffee maker guide",
            "href": "/guides/best-single-serve-coffee-maker"
          },
          {
            "label": "How we research guides",
            "href": "/methodology"
          },
          {
            "label": "Affiliate disclosure",
            "href": "/disclosure"
          }
        ]
      }
    ],
    criteria: [
      {
        "title": "Format first",
        "body": "Pods, grounds, and pour-over are different routines, not interchangeable features. We screened for one strong representative of each, removed pod-only consumable listings that are not brewers, and compared the habits honestly."
      },
      {
        "title": "Stated cup size",
        "body": "Only catalog volumes count: up to 12 ounces for the Keurig K-Mini Mate, 8 to 14 ounces for the Hamilton Beach The Scoop, pour-over capacity not stated in catalog. Clearance is judged separately from volume."
      },
      {
        "title": "Strength control",
        "body": "Dose should match cup size, or the trade-off should be obvious. Fixed pod doses weaken as volume rises; grounds let you scoop more; pour-over adjusts dose, grind, and pour together."
      },
      {
        "title": "Space and portability",
        "body": "Compact positioning matters for dorms and offices, but storage for pods, filters, and grounds counts too, as does whether a manual dripper can live in a drawer."
      },
      {
        "title": "Cleanup and care",
        "body": "Daily rinsing, filter disposal, reservoir hygiene, and descaling on the manual schedule all count. Powered brewers need mineral care; manual drippers shift work to kettle and filters."
      },
      {
        "title": "Verified facts only",
        "body": "Reservoir size, wattage, auto shut-off, reusable-filter compatibility, filter type, clearance, and iced settings are labelled not stated in catalog where listings omit them, rather than invented."
      }
    ],
    decisionRules: [
      "If speed and minimal cleanup matter most and pods fit your budget, choose the compact K-Cup option and brew smaller cups for strength.",
      "If you already buy bagged coffee and want 8 to 14 ounce flexibility, choose grounds and increase the dose as cup size grows.",
      "If you own a kettle, enjoy a short ritual, and want drawer storage, choose pour-over and stock correct filters in advance.",
      "If your travel mug is tall or over 12 ounces, verify clearance and volume before ordering any powered 1-cup brewer.",
      "If your dorm or office restricts appliances, confirm wattage and auto shut-off rules first; compact does not mean permitted.",
      "If guests are frequent, pair a 1-cup brewer with a multi-cup option instead of brewing six cups back to back.",
      "If a specification you care about is not stated in catalog, verify the listing or manual before buying, not after."
    ],
    mistakes: [
      "Buying pod packs by mistake: consumables are not brewers, so confirm the listing is a machine.",
      "Brewing the largest cup from a fixed pod dose, then blaming the machine for dilution.",
      "Checking brew volume but not mug clearance, leaving a travel mug that cannot fit underneath.",
      "Assuming any compact appliance is dorm-approved without checking wattage and auto shut-off rules.",
      "Skipping descaling until flow slows, while hard water builds scale steadily in powered brewers.",
      "Leaving used grounds or pods in a small shared bin, where odour builds quickly.",
      "Expecting one 1-cup brewer to serve a table of guests gracefully without a multi-cup companion."
    ],
    faqs: [
      {
        "question": "Are pods or grounds cheaper per cup?",
        "answer": "Grounds are usually cheaper because you skip individual packaging, but use the method in this guide with your own receipts. Divide a pod box price by its pod count, divide a coffee bag by cups realistically brewed from it, add filters, and multiply by true weekly volume."
      },
      {
        "question": "Will a 1-cup brewer fill my travel mug?",
        "answer": "Only if brew volume and mug clearance both allow it. The Keurig K-Mini Mate brews up to 12 ounces and the Hamilton Beach The Scoop covers 8 to 14 ounce cups, but clearance is not stated in catalog for either, so measure mug height and verify the listing."
      },
      {
        "question": "Why does a 14 ounce cup taste weak?",
        "answer": "The same dose is diluted in more water. A fixed pod or single scoop stretched to 14 ounces spreads the same coffee solids thinner, so it tastes watery although the machine worked. Increase grounds dose for larger cups; with pods, brew smaller and stronger."
      },
      {
        "question": "Can I use a 1-cup brewer in a dorm room?",
        "answer": "Possibly, but building rules decide. Residences may restrict wattage or heating elements or require auto shut-off, and those details are not stated in catalog for our picks, so verify the listing or manual, then check housing policy. Manual pour-over with an approved kettle is sometimes the permitted route."
      },
      {
        "question": "Can I use a reusable K-Cup filter with my own grounds?",
        "answer": "Do not assume so. Reusable-filter compatibility for the Keurig K-Mini Mate is not stated in catalog, so verify the listing or manual and use only manufacturer-approved filters for that model. If your own grounds are the priority, a dedicated grounds brewer avoids the question."
      },
      {
        "question": "Can I make iced coffee with a 1-cup brewer?",
        "answer": "Yes: brew strong and small, then pour over ice, rather than diluting a full cup. A dedicated iced setting is not stated in catalog for the pod pick here, so verify the listing or manual. Grounds and pour-over drinkers can raise dose and reduce water to offset melting ice."
      },
      {
        "question": "How often should I descale a single-serve brewer?",
        "answer": "Follow your manual schedule, sooner if water is hard or flow slows and cups take longer. Mineral build-up affects temperature and extraction, so waiting for symptoms means weeks of poorer coffee. Manual pour-over has no pump or element to descale."
      },
      {
        "question": "Should I buy a 1-cup brewer or a 5-cup maker?",
        "answer": "Choose 1-cup if one person drinks one or two cups at unpredictable times and space is tight. Choose 5-cup if people drink together most mornings, guests are frequent, or large travel mugs are daily."
      },
      {
        "question": "Do I need a special kettle for pour-over?",
        "answer": "You need a kettle, since the OXO Brew Single Serve Pour-Over has no powered base, but not a specialist model to start. A steady, controlled pour matters more than kettle shape, and water just off the boil suits most coffees."
      },
      {
        "question": "How well do 1-cup brewers handle back-to-back cups for guests?",
        "answer": "Two extra cups are manageable, but each guest means another cycle of dosing, brewing, and cleanup, and pod costs add up. Regular hosts should add a multi-cup option for gatherings."
      }
    ],
  }),
  buyingGuide({
    slug: "best-vacuum-sealer",
    updated: "December 13, 2026",
    updatedIso: "2026-12-13",
    title: "Best Vacuum Sealer: 20 Food Storage Machines Compared",
    category: "vacuum-sealers",
    eyebrow: "Food-storage sealer guide",
    description:
      "Compare 20 vacuum sealers by countertop or handheld format, seal control, moist-food handling, bag storage, cutter access, drip cleanup and the food-prep routine each machine supports.",
    verdict: "The Nesco VS-12 is the strongest established countertop starting point for most freezer and sous-vide prep.",
    verdictReason:
      "Its countertop format, viewing lid, bag kit and familiar controls create a practical benchmark. A double-seal model with built-in roll storage suits heavier batching; Chef Preserve is the compact handheld alternative for reusable-bag convenience.",
    intro: [
      "A vacuum sealer does not make food shelf-stable. It removes air and closes a compatible bag, which can reduce freezer burn and improve portioning when food is still refrigerated, frozen and handled safely. Storage temperature and food-safety timelines remain essential.",
      "Countertop edge sealers work with textured channel bags and can make custom lengths from rolls. Handheld sealers use compatible valve bags and occupy much less space, but they create a different recurring-bag workflow. Chamber machines are another category and are better suited to frequent liquids, but they are much larger and generally more expensive.",
      "Moist foods expose the design difference. Pulse or manual control can stop suction before liquid reaches the channel, while a removable drip tray makes cleanup easier. Very wet foods may need chilling or partial freezing first when the manufacturer recommends it. Never allow liquid into a pump or electrical area.",
      "The best vacuum sealer for most home kitchens is not simply the machine that pulls the hardest vacuum. It is the one whose format, bag system, and controls match the food you actually store: bulk meat divided into freezer portions, cheese and produce kept airtight in the fridge, leftovers protected from freezer burn, or proteins portioned for sous vide cooking. Choosing well means weighing those trade-offs before comparing brand names.",
      "This guide compares three distinct approaches rather than three near-identical boxes. The Nesco VS-12 is a countertop model rated at 130 watts with a viewing lid and a starter bag kit, suited to households that seal regularly in batches. The second pick is a double-seal batch model with pulse control, a removable drip tray, a built-in cutter, and roll storage, aimed at people who work through larger quantities and want extra seal security. The Chef Preserve is a portable handheld that works with reusable valve bags, trading batch speed for compact storage and low day-to-day friction."
    ],
    extraSections: [
      {
        "id": "who-each-format-suits",
        "eyebrow": "Start with your routine",
        "title": "Who each vacuum sealer format is for — and who should skip it",
        "paragraphs": [
          "Match the machine to your sealing rhythm first. If you buy meat, fish, or warehouse-store staples in bulk and portion them once or twice a month, a countertop edge sealer earns its cupboard space: you can cut bags to size from a roll, seal portion after portion, and keep a consistent routine for labelling and dating. The Nesco VS-12 fits that pattern, and its viewing lid helps you watch bag placement and the seal line as the cycle runs. It is a poor fit, though, if counter and storage space are already tight or if you only seal a few items a month, because a full-size appliance that lives in a deep cupboard tends to stay there.",
          "The double-seal batch model is for heavier sessions: hunters, anglers, gardeners freezing a harvest, or anyone who meal-preps in quantity and cannot afford a failed seal discovered weeks later. Pulse control, a removable drip tray, roll storage, and a built-in cutter are all features that reduce friction across a long run of bags rather than improving a single seal. The Chef Preserve handheld suits the opposite routine — small, frequent jobs such as resealing cheese, coffee, or a single portion of leftovers — where pulling out a countertop machine feels disproportionate. Its reusable valve bags keep consumable costs and plastic waste down, but a handheld is the wrong tool for sealing twenty portions of chicken in one sitting."
        ],
        "bullets": [
          "Choose the Nesco VS-12 if you seal in regular batches and want a viewing lid and starter bags included.",
          "Choose the double-seal batch model if long sessions, marinades, and seal redundancy matter most.",
          "Choose the Chef Preserve handheld if space is scarce and your jobs are small and frequent.",
          "Skip any countertop model if you cannot store it within easy reach; convenience drives consistent use.",
          "Check bag format before buying: channel bags, valve bags, and chamber pouches are not interchangeable."
        ]
      },
      {
        "id": "edge-chamber-handheld",
        "eyebrow": "Formats explained",
        "title": "Edge, chamber, and handheld sealers: how the three systems differ",
        "paragraphs": [
          "An edge or external sealer — the format of both countertop picks here — clamps the open end of a textured channel bag and draws air out through tiny channels embossed in the plastic, then heat-seals the bag shut. Edge sealers are comparatively affordable, compact next to chamber machines, and versatile enough for most home freezing, fridge storage, and sous vide portioning. Their weakness is liquids: because air is pulled from the bag opening, juices and marinades are drawn toward the seal area, where moisture can weaken the heat seal and contaminate the machine.",
          "A chamber sealer places the whole bag inside a lidded chamber and equalises pressure inside and outside the bag, so liquids stay put and even soups, stocks, and heavily marinated foods seal cleanly. Chamber machines also use smooth pouches, which typically cost less per bag than textured channel bags. The trade-offs are size, weight, and purchase cost, plus a chamber that limits the length of item you can seal. Handheld sealers sit at the other extreme: a small pump draws air through a one-way valve in a reusable bag. They are quick for small jobs and easy to store, but vacuum strength and bag sizes are limited, and the valve itself is another potential leak path to keep clean."
        ],
        "bullets": [
          "Edge sealers need textured channel bags; smooth pouches will not evacuate properly in them.",
          "Chamber sealers handle liquids best and use cheaper smooth pouches, but cost and bulk are higher.",
          "Handheld valve systems favour convenience and reuse over batch speed and maximum vacuum.",
          "Suction figures in inches of mercury are not stated in catalog for these picks — verify listing/manual.",
          "Seal bar width is not stated in catalog for these picks — verify listing/manual before buying wide bags."
        ]
      },
      {
        "id": "seal-quality-controls",
        "eyebrow": "What makes a seal hold",
        "title": "Double seals, pulse control, and moist modes: controls that prevent failures",
        "paragraphs": [
          "Most vacuum sealing disappointment comes not from weak suction but from a compromised heat seal. A double heat seal lays down two parallel seal lines, so a small wrinkle, crumb, or moisture spot that breaches one line may still be stopped by the second. That redundancy is the headline feature of our batch pick, and it matters most for long freezer storage, sharp-edged foods, and sous vide bags that will sit in warm water for hours. A double seal is not a licence to seal through mess, though: the bag mouth still needs to be clean, dry, and flat, with enough empty headroom — generally a few inches above the food — for the seal area to stay uncontaminated as air leaves.",
          "Pulse control is the other genuinely useful feature, because it returns judgement to the cook. Instead of a fixed automatic cycle, you hold or tap the control and watch the bag tighten, stopping before delicate foods are crushed, before marinade climbs into the seal zone, or before a soft item such as bread or berries deforms. Moist and dry modes, where a model offers them, are a cruder version of the same idea: longer sealing time for wet bag mouths, shorter for dry goods. A removable drip tray, as on the batch model, makes the inevitable juice spill a rinse rather than an excavation."
        ],
        "bullets": [
          "Double heat seals add redundancy against wrinkles and moisture spots in the seal line.",
          "Pulse control protects delicate foods and stops marinade reaching the seal area.",
          "Leave generous headroom above food so the seal zone stays clean and dry.",
          "A removable drip tray simplifies cleanup after juicy or marinated foods.",
          "Store the lid unlatched so gaskets are not compressed flat between uses."
        ]
      },
      {
        "id": "comparison-table",
        "eyebrow": "Side by side",
        "title": "Comparing the three picks on verified features",
        "paragraphs": [
          "The table below sticks strictly to features confirmed in the catalog data for each pick. Anything not confirmed is labelled as such rather than estimated. Treat every 'not stated' cell as a prompt to check the current listing or manual before you buy, especially for the double-seal batch model, which comes from a newer brand: confirm warranty coverage, where replacement bags and gaskets are sold, and whether customer support is reachable before committing to its bag ecosystem.",
          "Read the table by routine rather than by feature count. The Nesco VS-12 is the straightforward countertop choice with a viewing lid and starter kit to get going immediately. The batch model adds the working features — double seal, pulse, drip tray, cutter, roll storage — that pay off across long sessions. The Chef Preserve handheld removes the countertop machine entirely and leans on reusable valve bags, which changes the cost equation from per-bag consumables to washing and reusing a set of bags."
        ],
        "bullets": [
          "Confirm current bundle contents, because starter bag counts vary by listing.",
          "Verify warranty length and replacement part availability for the newer-brand batch model.",
          "Price bags per foot of roll, not per box, when comparing running costs.",
          "Match the format to your routine first, then compare features within it."
        ],
        "table": {
          "caption": "Verified catalog features for the three vacuum sealer picks; unconfirmed details are labelled, not guessed.",
          "columns": [
            "Feature",
            "Nesco VS-12",
            "Double-seal batch model",
            "Chef Preserve handheld"
          ],
          "rows": [
            [
              "Format",
              "Countertop edge sealer",
              "Countertop edge sealer",
              "Portable handheld"
            ],
            [
              "Bag system",
              "Textured channel bags and rolls",
              "Textured channel bags and rolls",
              "Reusable valve bags"
            ],
            [
              "Heat seal",
              "Single seal; width not stated in catalog — verify listing/manual",
              "Double heat seal",
              "Valve closure; no heat seal stated in catalog"
            ],
            [
              "Controls",
              "Viewing lid; modes not stated in catalog — verify listing/manual",
              "Pulse mode for manual vacuum control",
              "Handheld pump; modes not stated in catalog — verify listing/manual"
            ],
            [
              "Power",
              "130 watts",
              "Not stated in catalog — verify listing/manual",
              "Not stated in catalog — verify listing/manual"
            ],
            [
              "Cleanup and storage",
              "Starter bag kit included",
              "Removable drip tray, built-in cutter, roll storage",
              "Compact handheld; reusable bags to wash and dry"
            ],
            [
              "Best suited to",
              "Regular batch freezing and portioning",
              "Long sessions, marinades, harvest or bulk processing",
              "Small frequent jobs, cheese, leftovers, tight kitchens"
            ],
            [
              "Check before buying",
              "Bag sizes, warranty terms, gasket availability",
              "Newer brand: warranty and bag availability to check",
              "Replacement valve bag cost and availability"
            ]
          ]
        },
        "links": [
          {
            "href": "/methodology",
            "label": "How we research and compare products"
          }
        ]
      },
      {
        "id": "bags-cost-sous-vide",
        "eyebrow": "Running costs and cooking",
        "title": "Bag costs, reuse, marinating, and sous vide bags",
        "paragraphs": [
          "Running cost is where vacuum sealing budgets quietly succeed or fail. Rolls cut to size usually cost less per foot than pre-cut bags and waste less plastic on small portions. Compare bag cost per foot across brands, confirm the roll width your machine accepts, and remember that third-party channel bags generally work in edge sealers as long as the texture and width match. The handheld model flips the maths: reusable valve bags cost more upfront but can be washed and reused, provided you clean them thoroughly, dry them fully, and retire any bag whose valve or zip track is damaged.",
          "For sous vide, vacuum sealing is about contact and reliability: removing air keeps the bag submerged and lets water circulate evenly around the food. Use bags rated for sous vide temperatures, keep the seal area clean and dry, and consider a double seal for long or high-temperature cooks, since a slow leak in the bath ruins both texture and timing. Marinating is the other popular use — vacuum can help marinade coat food evenly in a sealed bag — but with an edge sealer you must manage liquid carefully: chill or partially freeze wet marinades, leave extra headroom, and use pulse control to stop before liquid reaches the seal."
        ],
        "bullets": [
          "Compare channel bag and roll prices per foot, and match width to your seal bar.",
          "Wash, fully dry, and inspect reusable valve bags; retire damaged valves and seals.",
          "Never reuse bags that held raw meat, poultry, or seafood for other foods.",
          "Use temperature-rated bags and a double seal for long sous vide cooks.",
          "Partially freeze marinades and use pulse control to keep liquid from the seal."
        ]
      },
      {
        "id": "food-safety-care",
        "eyebrow": "Safety and upkeep",
        "title": "Food safety, storage limits, and caring for the machine",
        "paragraphs": [
          "Vacuum sealing extends quality; it does not make food shelf-stable, and it does not stop every form of spoilage. Removing air slows freezer burn and oxidation and inhibits many aerobic bacteria, but anaerobic organisms — including the bacteria that produce botulism toxin — can grow in low-oxygen environments, which is why vacuum-sealed perishable food still belongs in the fridge or freezer at proper temperatures and within normal storage timeframes. Never store vacuum-sealed perishables at room temperature, be especially careful with garlic-in-oil, cooked vegetables, and cured or smoked fish, and follow established food-safety guidance for refrigerated storage times rather than assuming the seal buys indefinite life.",
          "Care is mostly about the seal zone and the gasket. Wipe the sealing strip and gasket area after juicy sessions, empty and wash the drip tray where fitted, and let everything dry before closing the lid — and store the lid unlatched so the gasket keeps its shape. Respect duty cycle: consecutive seals heat the sealing element and strain the pump, so during long batch sessions pause between bags if seals start looking thin, uneven, or melted rather than fused, and check the manual for any stated rest intervals, since duty cycle is not stated in catalog for these picks. If a bag that looked tight is loose the next day, suspect a contaminated or wrinkled seal, a pinhole from bone or sharp edges, a dirty valve on reusable bags, or a gasket that no longer compresses evenly — then reseal in a fresh bag rather than trusting a compromised one."
        ],
        "bullets": [
          "Vacuum sealing is not canning: perishables still need fridge or freezer storage.",
          "Label and date every bag, and rotate freezer stock oldest first.",
          "Clean the seal strip, gasket, and drip tray after wet or marinated foods.",
          "Pause during long sessions if seals thin out; check the manual for duty cycle.",
          "A bag loose the next day signals a seal, pinhole, valve, or gasket problem."
        ]
      }
    ],
    picksHeading: "Three Amazon vacuum-sealer picks for standard, heavy-batch and handheld use",
    picks: [
      { asin: "B01KCK9W1K", award: "Best overall countertop starting point", reason: "The Nesco VS-12 is an established 130-watt countertop format with a viewing lid and starter bag kit for freezer and sous-vide prep.", watchout: "Countertop sealers need storage space and compatible textured bags or rolls." },
      { asin: "B0CYZR7316", award: "Best feature-rich batch sealer", reason: "This model combines a double heat seal, pulse mode, removable drip tray, built-in cutter and roll storage for repeated bag making.", watchout: "It is a newer brand, so check the warranty and whether its bag rolls will stay available." },
      { asin: "B0D3ZBFMW6", award: "Best compact handheld system", reason: "Chef Preserve packages a portable handheld vacuum device with reusable valve bags for small kitchens and quick leftovers.", watchout: "It is tied to compatible reusable bags and is not the same workflow as heat-sealing custom roll lengths." },
    ],
    formatTitle: "Choose heat-seal rolls or reusable valve bags first",
    formatIntro: "Countertop and handheld sealers use different bags, storage patterns and sealing methods. Consumables are part of the appliance decision.",
    formatBullets: ["Countertop edge sealers create custom bags from textured rolls.", "Built-in roll storage and cutters speed repeated meal-prep sessions.", "Pulse control helps manage delicate or moist foods.", "Handheld sealers minimize appliance size and use compatible valve bags.", "Chamber systems handle liquids better but are a different size and budget class."],
    ownershipTitle: "Bag cost, seal cleanliness and safe storage determine the value",
    ownershipIntro: "A strong pump cannot rescue a wrinkled, greasy or wet seal area. Prepare the bag and food before starting the cycle.",
    ownershipBullets: ["Leave the bag length and headspace required by the manual.", "Keep the sealing strip flat, clean and dry.", "Chill wet foods when the manufacturer recommends it.", "Label contents and date before freezing or refrigerating.", "Inspect gaskets and replace bags or rolls with compatible materials."],
    criteria: [
      { title: "Sealer format", body: "Countertop heat sealers and handheld valve systems require different consumables." },
      { title: "Moist-food control", body: "Pulse, manual stop and a removable drip area improve control when liquid can move." },
      { title: "Seal width and redundancy", body: "A clean reliable seal matters more than a headline suction number; some batch users value a double line." },
      { title: "Roll workflow", body: "Integrated storage and a cutter reduce setup when many custom bags are made." },
      { title: "Consumable availability", body: "Bag size, texture, valve type and cost shape long-term ownership." },
      {
        "title": "Bag ecosystem and running cost",
        "body": "Before choosing a machine, price its bags. For edge sealers, compare textured channel rolls by cost per foot and confirm the widths the seal bar accepts; for the handheld, price replacement reusable valve bags and check they remain available."
      },
      {
        "title": "Duty cycle and session length",
        "body": "Think about your longest realistic session, not your average one. Sealing a harvest, a side of salmon, or a month of meal prep means many consecutive seals, and machines differ in how they handle that heat and pump load. Duty cycle and recommended rest intervals are not stated in catalog for these picks — verify listing/manual — and favour pulse control, a drip tray, and roll storage if long sessions are your norm."
      }
    ],
    decisionRules: ["Choose countertop for custom roll bags.", "Choose handheld for reusable valve-bag convenience.", "Choose pulse control for delicate or moist foods.", "Prioritize a removable drip area for frequent meal prep.", "Confirm compatible bag availability before buying."],
    mistakes: ["Treating vacuum sealing as shelf-stable preservation.", "Sealing across moisture or food residue.", "Sucking liquid into the pump.", "Ignoring bag and roll cost.", "Reusing bags in ways the manufacturer or food-safety guidance does not permit."],
    faqs: [
      { question: "Does vacuum sealing make food safe at room temperature?", answer: "No. Perishable food still needs correct refrigeration or freezing and safe handling." },
      { question: "Can I seal liquids?", answer: "Edge sealers can draw liquid toward the pump. Follow the exact manual; chilling or partial freezing may be required. Chamber sealing is a different method." },
      { question: "Do all bags work with every sealer?", answer: "No. Edge sealers commonly need textured channel bags, while handheld systems use compatible valve bags." },
      { question: "Is a double seal necessary?", answer: "It can add reassurance for heavy freezer prep, but a single clean complete seal is sufficient for many normal uses." },
      { question: "Can vacuum bags be reused?", answer: "Only when the bag maker permits it and food-safety conditions are appropriate. Bags used for raw meat or oily foods often should not be reused." },
      {
        "question": "Is a chamber vacuum sealer worth it over an edge sealer?",
        "answer": "Only if your routine demands it. A chamber machine seals liquids, soups, and heavily marinated foods cleanly and uses lower-cost smooth pouches, so it earns its price and counter space for frequent liquid sealing or very large volumes. If you mainly portion meat, freeze produce, and prep sous vide bags, a countertop edge sealer such as the Nesco VS-12 or the double-seal batch model covers the job with less cost and bulk."
      },
      {
        "question": "Why did my vacuum-sealed bag lose its seal by the next day?",
        "answer": "A bag that was tight and is loose hours later usually has a slow leak: moisture, fat, or food particles in the seal line, a wrinkle crossing the seal, a pinhole from bone or a sharp frozen edge, a dirty valve on a reusable bag, or a worn gasket that compressed unevenly. Inspect the seal line against the light, then reseal the food in a fresh bag with a clean, dry, flat bag mouth and generous headroom."
      }
    ],
  }),
  buyingGuide({
  "slug": "best-budget-espresso-machines-under-200",
  "title": "Best Budget Espresso Machines Under $200 in 2027: 5 Picks With Dated Price Checks",
  "category": "coffee-makers",
  "eyebrow": "Budget espresso guide · hard $200 ceiling",
  "description": "The best budget espresso machine under $200, ranked for beginners: 8 picks verified under the ceiling in 28 December 2026 price checks, with grinder reality, milk frothing and care explained.",
  "verdict": "The De'Longhi Stilosa EC260BK is the best budget espresso machine under $200 for most beginners.",
  "verdictReason": "It was verified under the $200 ceiling in our 28 December 2026 price check and pairs a traditional portafilter workflow with a manual milk frother from a brand with real parts support. Prices checked 28 December 2026 — confirm on Amazon before ordering, because sale prices move.",
  "updated": "December 28, 2026",
  "updatedIso": "2026-12-28",
  "readTime": "24 min read",
  "picksHeading": "5 budget espresso machines verified under $200",
  "picksIntro": "Every pick was under $200 in a dated late-December 2026 check. Confirm the live Amazon price and exact model before ordering; if a pick is back above $200, take the next one down.",
  "formatTitle": "Under $200 espresso: what the format really includes",
  "formatIntro": "A sub-$200 espresso machine is a pump, a portafilter and a steam wand in a compact body. It is not a café station, and it does not include a capable espresso grinder.",
  "formatBullets": [
    "Budget for a burr grinder separately; pre-ground and pressurized baskets are the starter path.",
    "Manual steam wands reward practice; automatic frothers trade texture control for ease.",
    "Slim bodies save counter width but shrink tank and drip-tray capacity.",
    "15-bar pump claims are marketing; extraction pressure is regulated lower."
  ],
  "ownershipTitle": "Ownership: descaling, milk cleaning and parts",
  "ownershipIntro": "Budget machines last when milk residue and mineral scale are handled on schedule.",
  "ownershipBullets": [
    "Purge and wipe the steam wand after every milk drink.",
    "Descale on the manual schedule for your water hardness.",
    "Confirm replacement portafilters, baskets and tanks exist for the exact model.",
    "Use fresh water and empty the drip tray before it overflows."
  ],
  "criteria": [
    {
      "title": "Verified under $200",
      "body": "Each pick carries a dated 28 December 2026 price check; confirm on Amazon because promotions end."
    },
    {
      "title": "Beginner workflow",
      "body": "Portafilter size, basket type and control clarity decide how fast a beginner gets repeatable shots."
    },
    {
      "title": "Milk system",
      "body": "Manual wand versus automatic frother changes both drink texture and cleaning routine."
    },
    {
      "title": "Grinder plan",
      "body": "No pick here removes the need for a capable burr grinder for unpressurized baskets."
    },
    {
      "title": "Size and tank",
      "body": "Counter width, tank removal and cup clearance matter daily in small kitchens."
    },
    {
      "title": "Care and parts",
      "body": "Descaling access and spare-part availability decide lifespan at this price."
    }
  ],
  "decisionRules": [
    "Choose the Stilosa for the safest beginner start under $200.",
    "Choose CASABREWS for features per dollar and a compact body.",
    "Choose Chefman CraftBrew for the cheapest sensible start.",
    "Skip built-in-grinder promises under $200; buy the grinder separately.",
    "If a pick is above $200 today, wait for the sale or move down the list."
  ],
  "mistakes": [
    "Trusting the 15/20-bar headline instead of basket and grinder quality.",
    "Using stale pre-ground coffee and blaming the machine.",
    "Leaving milk to dry inside the steam wand.",
    "Ignoring water hardness and descaling.",
    "Buying on a sale price without checking the exact model suffix."
  ],
  "intro": [
    "The best budget espresso machine under $200 for most people is the De'Longhi Stilosa EC260BK — a real 15-bar pump machine with a portafilter and manual steam wand, checked at $99.95 on Amazon on 27 December 2026 against a $149.95 list price. It is the simplest, most supportable machine in this bracket: an established brand, a stainless-steel boiler, ESE-pod compatibility, and parts and owner knowledge that still exist years later.",
    "If you want more features for the money — a pressure gauge, programmable shot buttons and pre-infusion in a slimmer body — the CASABREWS CM5418 (checked at $118.99 on 27 Dec 2026) is the feature pick. If counter width is the whole problem and the sale holds, the De'Longhi Dedica Duo EC890 at $199.95 (list $249.95, December 2026) is only about 5.9 inches wide, but it stops being an under-$200 machine the moment that sale ends.",
    "One honest warning belongs at the top of every under-$200 guide: a machine under $200 that needs a grinder is not a complete setup under $200. None of the eight main picks below has a built-in grinder worth relying on — in fact, none of the eight has a built-in grinder at all. They are designed around pre-ground espresso and pressurized baskets. That is fine for lattes, cappuccinos and learning the routine, but if you want fresh-ground straight espresso, budget for a grinder separately or read the grinder-reality section before you buy. The Breville Bambino, the machine many beginners are told to stretch to, is not in the main list: Breville listed it at $299.95 in December 2026, with a recurring $249.95 sale — still well over a hard $200 ceiling."
  ],
  "picks": [
    {
      "asin": "B08C96BG9H",
      "award": "Best overall under $200",
      "reason": "De'Longhi Stilosa EC260BK: traditional portafilter workflow, manual milk frother and brand parts support, verified under $200 on 28 December 2026.",
      "watchout": "Hands-on routine; a capable grinder is a separate purchase."
    },
    {
      "asin": "B09X3WGJ3R",
      "award": "Most features for the money",
      "reason": "CASABREWS CM5418 packs a compact body and steam wand at a budget price verified under $200 in the December 2026 check.",
      "watchout": "Smaller brand support network; confirm warranty and parts before buying."
    },
    {
      "asin": "B0FXBY6BVL",
      "award": "Cheapest sensible start",
      "reason": "Chefman CraftBrew 15-bar machine with steam wand for lattes and cappuccinos at the low end of the budget.",
      "watchout": "Digital controls add complexity; exact variant pricing moves often."
    },
    {
      "asin": "B0FLR9VH5S",
      "award": "Slimmest big-brand pick, on sale",
      "reason": "De'Longhi Dedica Duo is the slimmest big-brand option and enters this list only while its sale price holds under $200.",
      "watchout": "List price is above the ceiling — confirm on Amazon first."
    },
    {
      "asin": "B00KA8YC6A",
      "award": "Classic slim Dedica",
      "reason": "The original Dedica 15-bar pump machine with frother suits narrow counters and simple routines.",
      "watchout": "Older model; check seller, warranty and price carefully."
    }
  ],
  "extraSections": [
    {
      "id": "how-we-chose-and-what-under-200-means-here",
      "eyebrow": "Budget espresso",
      "title": "How we chose — and what \"under $200\" means here",
      "paragraphs": [
        "We applied a hard ceiling, not a vibe. A machine qualifies for the main list only if a dated source around 28 December 2026 — a manufacturer list price, an Amazon price read through a dated tracker/guide, or a major US retailer listing — put it below $200. Sale prices count, but they are labelled as sale prices with the list price next to them, so you can see how fragile the deal is. The Dedica Duo is the clearest example: $199.95 on sale, $249.95 list. Buy it at $199.95 and it belongs here; at $249.95 it does not, and this guide should be updated or the pick removed when that happens.",
        "We favoured named brands with a US presence, a real pump (not a steam-toy \"espresso\" maker), a portafilter you fill yourself, and a way to froth milk. We excluded pod-only machines, steam-pressure brewers that cannot reach pump pressure, and grinder-equipped machines whose specs, availability or support we could not verify from dated sources — those are discussed honestly in the grinder section instead of being dressed up as picks. Specs below are manufacturer or dated-listing figures; anything we could not verify is marked \"not stated — verify listing/manual\" rather than guessed. CounterCrave has not hands-on tested these machines for this guide, and we do not claim otherwise."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/81c3ItE+jyL._AC_SL800_.jpg",
        "alt": "De'Longhi Stilosa Compact Manual Espresso Machine, Manual Milk Frother",
        "caption": "Pictured: De'Longhi Stilosa — the top budget espresso pick in this guide."
      },
      "links": [
        {
          "label": "Best home espresso machines (full guide)",
          "href": "/guides/best-home-espresso-machines"
        },
        {
          "label": "Top 20 espresso machines",
          "href": "/guides/top-20-espresso-machines"
        },
        {
          "label": "How CounterCrave evaluates products",
          "href": "/methodology"
        }
      ]
    },
    {
      "id": "the-picks-in-detail",
      "eyebrow": "Budget espresso",
      "title": "The picks in detail",
      "paragraphs": [
        "1. De'Longhi Stilosa EC260BK — best overall under $200. ",
        "Checked price: $99.95 on Amazon, checked 27 December 2026, against a $149.95 list price (The Espresso Report, 27 Dec 2026; December 2026 guides also show street prices around $129.90 and list $149.95). ASIN: B08C96BG9H (from a spec index of the EC260 listing — re-verify on the live listing before linking).",
        "Verified specs: 15-bar pump; stainless-steel boiler (De'Longhi's own description — unusual at this price, where most rivals use a thermoblock); 1 L / 33.8 oz removable water tank; manual milk frother/steam wand with sleeve; 1,100 W, 120 V; dimensions about 13.5 × 8.07 × 11.22 in (D × W × H, De'Longhi US technical specs — note the maker's width/depth labels are inconsistent across regions, and the manual prints a smaller footprint, so measure your counter and verify); maximum cup height about 4.29 in; ESE-pod compatible single filter; portafilter diameter not listed by De'Longhi — owners and accessory compatibility point to about 51 mm with pressurized (double-wall) baskets. Body materials beyond the stainless boiler: not stated in full — verify listing/manual. Care: manual descaling and wand purging per De'Longhi manual; exact interval not stated here — verify manual.",
        "Why it wins: It is the cheapest machine in this guide we would still call a real espresso machine from a brand that will still sell you a gasket in three years. The controls are a selector dial and a steam dial — there is almost nothing to configure wrongly, which matters more for a first machine than a pressure gauge does. Pressurized baskets forgive pre-ground coffee and imperfect tamping, and the ESE option gives you a no-mess fallback for busy mornings. A second warranty year on registration has been reported in December 2026 guides — verify current terms on De'Longhi's site before relying on it.",
        "Pros: established brand and parts availability; stainless boiler; simple dial controls; ESE pods plus ground coffee; frequently on sale well under list. Cons: no grinder, no gauge, no programmable shots; budget construction and a messy workflow compared with pricier machines; tall mugs do not fit under the spouts; you stop the shot yourself. Who it's for: first-time buyers, pre-ground-coffee drinkers, latte/cappuccino households, anyone who values support over features. Who should skip it: anyone who already owns a good espresso grinder and wants non-pressurized baskets and shot control from day one — save toward the Bambino tier instead.",
        "2. CASABREWS CM5418 — most features for the money. ",
        "Checked price: $118.99 on Amazon as of 27 December 2026 (list $139.99 in silver; colour variants list higher, e.g. $169.99, and one dated tracker showed a $149.99 colour variant on 27 Dec — check which variant you are buying). ASIN: B0DSJQ2X24 was shown for a CM5418BC-UL variant by a price tracker on 27 Dec 2026 — variants have different ASINs, so verify the exact listing.",
        "Verified specs: 20-bar pump (CASABREWS lists a ULKA pump); thermoblock heater with PID temperature control; 51 mm portafilter; pressure gauge; pre-infusion; programmable one- and two-cup buttons; manual steam wand; 34 oz / 1 L tank; 1,350 W; about 5.9 × 12.28 × 11.97 in (W × D × H per CASABREWS; one review measured 5.47 in wide — verify). Materials: stainless-steel housing is claimed in listings; full material breakdown not stated — verify listing/manual. Care: descale and backflush-equivalent cleaning per manual; exact procedure not stated here — verify manual.",
        "Why it earns its place: On paper it gives you the feature list beginners think they want — gauge, PID, pre-infusion, programmable volumes — for less than the Stilosa's list price, in a body roughly two inches narrower. For a small counter and a buyer who enjoys dialling in, that is a genuinely strong package. The trade-off is brand depth: CASABREWS is a newer, Amazon-first brand, so long-term parts, gaskets and repair knowledge are thinner than De'Longhi's. Buy it for features and footprint, not for a ten-year service network.",
        "Pros: gauge + PID + pre-infusion at this price; slim body; programmable shots; strong December 2026 street price. Cons: newer brand, thinner long-term support; colour variants cost more; 20-bar headline tells you little (see pressure section); no grinder. Who it's for: small kitchens, feature-minded beginners, buyers comfortable with an Amazon-first brand. Who should skip it: anyone who prioritises repairability and brand support over features — that is the Stilosa.",
        "3. Chefman CraftBrew RJ54-SS-15-D / RJ54-SS-15-D-BLK — cheapest sensible start. ",
        "Checked price: $74.98 on Amazon as of 28 December 2026, 1:46 AM ET, against a $129.99 list (limited-time deal reported to end 28 Dec — re-check before publishing). Chefman's own site listed the CraftBrew at $119.99. ASIN: B0FXBY6BVL for the Stainless Black RJ54-SS-15-D-BLK variant (price-tracker listing, 28 Dec 2026).",
        "Verified specs: 15-bar pump; manual steam wand; 1.5 L / 50.7 oz removable rear water tank — the biggest tank among the manual-wand picks here; 1,350 W / 120 V; 10.8 × 8.9 × 11.9 in (D × W × H per Chefman); 7.9 lb; two pressurized baskets (about 8 g single / 14 g double per a researched spec summary); programmable brew time reported at 10–90 seconds; descaling function claimed in listings; cETL approval and 1-year limited warranty per Chefman/listings. Portafilter diameter: not stated consistently — listings conflict (51 mm claimed in some, 59 mm quoted from Chefman support in another), so verify listing/manual before buying accessories. Materials: stainless-steel finish claimed; full breakdown not stated — verify.",
        "Why it earns its place: At a $74.98 checked price it is the lowest-cost way into a real pump machine with a steam wand and a family-sized tank from a named US brand. If the deal price is gone and it is back near $119.99, the value case weakens and the Stilosa/CASABREWS pair look better — this pick is explicitly price-sensitive, and the article should say so at publish time with the then-current price.",
        "Pros: lowest checked price in the guide; large 1.5 L tank; named brand with US retail presence; descaling function. Cons: widest manual-wand pick here (8.9 in); portafilter size unclear, so accessory shopping is risky; brew and steam cannot run at the same time (single heating system); deal-dependent value. Who it's for: tightest budgets, households making several milk drinks, buyers who want easy retail returns. Who should skip it: narrow counters, anyone planning immediate portafilter/basket upgrades.",
        "4. CASABREWS 3700 Essential — big tank in a slim body. ",
        "Checked price: $99.99 on Amazon as of 27 December 2026 (silver list $119.99 per the maker's December pricing; colours higher). ASIN: B0BRSP8YT6 appears in a researched product record for the 3700 Essential — re-verify variant/ASIN on the live listing.",
        "Verified specs: 20-bar pump; thermoblock with PID; 51 mm portafilter; manual steam wand; 43.9 oz removable tank — notably larger than the CM5418's 34 oz; about 6.49 in wide; 8.1 lb; 1,350 W heating system claimed in listings; warm-up reported around 2 minutes in a December comparison (maker figure not stated — verify manual). Dimensions beyond width: not stated consistently — verify listing/manual. Materials: brushed stainless exterior claimed; full breakdown not stated — verify.",
        "Why it earns its place: It is essentially the CM5418 formula with a bigger tank and fewer frills — no pressure gauge — at a lower checked price. If you make drinks for two or three people and hate refilling a 1 L tank, the extra ~10 oz is the difference between refilling daily and refilling every other day. If you want the gauge and programmable buttons, the CM5418 is the better buy for roughly $19 more at December checked prices.",
        "Pros: largest tank among slim picks; PID thermoblock; under $100 at check date. Cons: no gauge; slower warm-up reported; same newer-brand support caveat as the CM5418; no grinder. Who it's for: two-plus drinkers, refill-haters, budget-first buyers who still want a slim body. Who should skip it: single drinkers who would rather have the CM5418's gauge and buttons.",
        "5. Gevi 20 Bar Compact (ECMG0) — slim body with a gauge. ",
        "Checked price: $139.99 at a check updated 24 December 2026; another December 2026 guide listed $119.98 against a $139.99 list. Treat $119.98–$139.99 as the December range and re-check. ASIN: not verified from dated sources — verify listing before linking; Gevi groups similar models, so confirm model ECMG0, tank and wattage on the exact page.",
        "Verified specs: 20-bar pump (Gevi says it delivers 9-bar extraction); thermoblock with PID/NTC temperature control (sources use both terms — verify manual); pressure gauge; low-pressure pre-infusion; programmable one-/two-cup shots; manual steam wand with sleeve; 51 mm portafilter with single and double baskets (Gevi does not state whether the baskets are pressurized — verify listing/manual); 34 oz / 1 L removable tank; 1,350 W; 5.5 × 12.3 × 12 in (W × D × H per Gevi); weight figures disagree between Gevi pages — not stated reliably, verify. Materials: stainless-steel body claimed in listings; full breakdown not stated — verify.",
        "Why it earns its place: At 5.5 inches wide it is the narrowest pick here, and it still fits a gauge and programmable shots. That combination is exactly what apartment and dorm-adjacent kitchens ask for. The caution is the same as CASABREWS, only more so: Gevi's range has many look-alike models, specs differ between listings, and long-term parts support is unproven. Confirm the exact model code before you pay.",
        "Pros: narrowest body in the guide; gauge + pre-infusion + programmable shots; December street prices under $140. Cons: confusing model range; basket type not stated; weight/support unclear; no grinder. Who it's for: very narrow counters, feature-minded beginners. Who should skip it: anyone who wants a brand with a deep parts network, or who cannot verify the exact listing.",
        "6. Chefman CaféMaster Pro RJ54-I-SV — one-touch milk, no wand technique. ",
        "Checked price: $146.86 on Amazon as of 28 December 2026 (list $179.99; limited-time deal reported to end 28 Dec). Best Buy listed the RJ54-I-SV-AM variant at $146.99 in December 2026. ASIN: not verified from dated sources — verify listing.",
        "Verified specs: 15-bar pump; automatic milk frother drawing from a 500 ml removable milk reservoir, dispensing into the cup; one-touch espresso/cappuccino/latte selections (single/double); FROTH button for extra milk; CLEAN button/cycle for the milk tube; 1.8 L / 60.9 oz removable water tank — the largest in this guide; 1,350 W reported in comparisons (verify manual). Portafilter size, dimensions and weight: not stated consistently in dated sources — verify listing/manual before buying accessories or planning counter space. Materials: stainless-steel finish claimed; full breakdown not stated — verify. Care note from researched sources: the milk system needs its clean cycle after drinks and a deeper clean that reportedly requires a screwdriver — read the manual's cleaning section before buying, because milk residue is where auto-frothers fail.",
        "Why it earns its place: Some beginners do not want to learn steam-wand technique at 7 a.m. — they want a latte button. This is the cheapest credible way to get that from a named brand, with a tank big enough for a household. The trade is control: automatic froth is airier and less silky than a well-used manual wand, straight espresso is plain, and the milk path adds cleaning you cannot skip.",
        "Pros: true one-touch milk drinks; huge 1.8 L tank; milk clean cycle; named brand, retail availability. Cons: less milk texture control; milk-system cleaning is mandatory, not optional; key dimensions/portafilter not clearly stated; no grinder. Who it's for: latte/cappuccino-first households, busy mornings, wand-averse beginners. Who should skip it: straight-espresso drinkers and anyone who will not clean a milk tube daily.",
        "7. CASABREWS 5418 Pro — fastest heat for back-to-back milk drinks. ",
        "Checked price: $179.99 on Amazon at checks on 27–28 December 2026 (list $199.99). One dated comparison showed $189.99 on 27 Dec — variant/seller differences are likely; re-check the exact listing. ASIN: not verified from dated sources — verify listing.",
        "Verified specs: 20-bar pump; fast \"Flashheat\" thermoblock-style heater with PID (maker claims heat in about 5 seconds — that is a maker claim, not a CounterCrave measurement); 51 mm portafilter; pressure gauge; manual steam wand; tank listed as 32 oz in one comparison and 34 oz in another — not stated consistently, verify listing/manual; about 5.9 × 12.3 × 12 in; 8.4 lb. Materials: stainless housing claimed; full breakdown not stated — verify.",
        "Why it earns its place: If your household makes two lattes back to back, recovery time between brewing and steaming is the daily annoyance of cheap thermoblock machines. The 5418 Pro is positioned exactly there, and December reviewers singled out its steam wand among CASABREWS models. It is also the pick closest to the ceiling without a sale gimmick: at $179.99 checked, it leaves a little room for beans, a scale or a tamper — which, honestly, matter more than another feature.",
        "Pros: fastest claimed heat-up here; gauge; slim body; milk-drink focus. Cons: priciest CASABREWS pick; tank spec inconsistent across sources; newer-brand support caveat; no grinder. Who it's for: daily latte/cappuccino makers, two-drink households. Who should skip it: straight-espresso purists; anyone who would rather put the extra ~$60 over a CM5418 toward a grinder fund.",
        "8. De'Longhi Dedica Duo EC890 — slimmest big-brand pick, only while on sale. ",
        "Checked price: $199.95 on sale in December 2026, list $249.95 (multiple December 2026 sources; one retailer noted a manufacturer rebate ending 2 Jan 2027). This pick is under $200 only while that sale/rebate holds. ASIN: not verified from dated sources — verify listing (EC890M metal, EC890WI white and other colour codes exist).",
        "Verified specs: 15-bar pump; fast thermoblock; 51 mm portafilter with pressurized baskets; touch controls with espresso, double-espresso and cold-brew presets; manual steam wand; tank 1 L in some sources, 1.1 L / 34.83–37.2 oz in others — verify exact US listing; 1,450 W, 120 V; about 5.9 in wide × 12–13 in deep × 12–13 in tall (dimension order varies by source — verify); about 9.6 lb; maximum cup height about 5–5.85 in depending on source. Materials: metal/stainless-look finishes by variant; full breakdown not stated — verify.",
        "Why it earns its place: It is the big-brand answer to the Gevi/CASABREWS slim machines: De'Longhi support, a genuinely narrow body, presets that make mornings repeatable, and a cold-brew preset some buyers will actually use in summer. The honest caveat is price fragility. At $249.95 list it is no longer competing with $99–$140 machines; it is competing with a Bambino on sale at $249.95, and that is a much harder fight. Buy it at $199.95 for the footprint and brand, or not at all.",
        "Pros: slimmest big-brand body; presets including cold brew; De'Longhi support; taller cup clearance than Stilosa. Cons: sale-dependent — over budget at list; small tank; pressurized baskets; no grinder. Who it's for: narrow counters, brand-first buyers, cold-brew-curious households — at the sale price only. Who should skip it: anyone seeing $249.95; at that price, compare the Bambino tier first.",
        "Caution pick: Mr. Coffee Café Barista BVMC-ECMP1000 — only if you can verify the seller. ",
        "Checked price: $169.99 in a comparison guide updated 22 December 2026 (list shown $239.99). Availability warning: researched sources in November–December 2026 found the Café Barista no longer listed on mrcoffee.com, with specs surviving on archived pages and a manual last revised in 2016. That does not make it a bad machine, but it makes seller, stock, warranty and returns verification essential. If you cannot verify all four on publish day, do not publish this as a pick.",
        "Specs (secondary/archived sources — treat with care): 15-bar vibratory pump; automatic milk frother with removable, fridge-storable milk reservoir (480 ml on the original ECMP1000 per one researched summary); one-touch espresso/cappuccino/latte with small/large options and a foam knob; 51 mm portafilter per secondary sources; water-tank size not stated by Mr. Coffee (secondary figures conflict — do not publish a number without the manual); dimensions roughly 8.9 in wide with depth/height figures conflicting across sources; 1,040 W; milk reservoir/lid top-rack dishwasher-safe per Mr. Coffee, portafilter/filters/water reservoir not. Materials: not stated in full — verify.",
        "Who it's for: buyers who specifically want the fridge-storable milk reservoir and can verify a reputable seller with returns. Who should skip it: everyone else — the Chefman CaféMaster Pro covers the one-touch-milk job with current retail support."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/617U+hSCJEL._AC_SL800_.jpg",
        "alt": "CASABREWS CM5418 Compact Espresso Machine with Milk Frothing Steam Wand",
        "caption": "Pictured: CASABREWS CM5418 compact espresso machine with steam wand."
      }
    },
    {
      "id": "under-100-vs-100-200-what-the-extra-money-actually-buys",
      "eyebrow": "Budget espresso",
      "title": "Under $100 vs $100–$200: what the extra money actually buys",
      "paragraphs": [
        "Under $100 at December 2026 checked prices, you are buying a deal, not a tier: the Chefman CraftBrew at $74.98 (deal ending 28 Dec), the Stilosa at $99.95 on sale, and the CASABREWS 3700 Essential at $99.99. All three are real pump machines with steam wands and pressurized baskets. What you give up is not espresso itself — it is refinement: no or fewer programmable controls, slower recovery between brewing and steaming, more plastic, and prices that can jump $30–$50 when a deal ends. If you catch one of these at the checked price, you have spent wisely; the remaining budget is better spent on fresh pre-ground espresso, a basic scale and a proper tamper than on chasing features.",
        "Between $100 and $200, the money buys four things. First, footprint: the CM5418, Gevi Compact, 5418 Pro and Dedica Duo are all around 5.5–5.9 inches wide, versus 8–9 inches for the Stilosa and CraftBrew. Second, feedback: pressure gauges and programmable shot buttons (CM5418, Gevi, 5418 Pro) help you repeat a drink you liked. Third, milk convenience: the CaféMaster Pro's automatic frother removes wand technique entirely. Fourth, speed: faster thermoblock/Flashheat systems shorten the brew-to-steam wait. What the extra money does not buy under $200 is a good built-in grinder, non-pressurized-basket espresso as the default workflow, or café-level temperature stability. Anyone promising those under a hard $200 ceiling is selling you a headline, not a machine.",
        "A practical split: if your ceiling is truly $200 for everything, buy a sub-$100 sale machine and put the rest toward coffee, a scale and cleaning supplies. If $200 is the machine budget and a grinder may come later, buy the Stilosa or CM5418 now and keep the pressurized-basket workflow until the grinder arrives. If width is non-negotiable, pay for slim — that is a legitimate reason to spend more."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71-ffsGoauL._AC_SL800_.jpg",
        "alt": "Chefman CraftBrew Espresso Machine, 15-Bar Pump Digital Espresso Maker w/Steam Wand for Latte & Cappuccino, Compact Espresso Coffee Machine w/ 1.5L Removable Water Reservoir - Stainless Black",
        "caption": "Pictured: Chefman CraftBrew 15-bar espresso machine."
      }
    },
    {
      "id": "the-grinder-reality-with-grinder-under-200",
      "eyebrow": "Budget espresso",
      "title": "The grinder reality: \"with grinder under $200\"",
      "paragraphs": [
        "Searches for a budget espresso machine with grinder under $200 are completely understandable — one box, whole beans, no extra counter space. Here is the honest position as of late December 2026. The established grinder-equipped machines beginners are usually pointed to sit far above the ceiling: the CASABREWS Marenza (built-in conical burr grinder, 58 mm portafilter) was checked at $329.99 on 27 Dec 2026, and Gevi's grinder models were listed around $349 in reviews. Even the Bambino without a grinder lists at $299.95. A real espresso machine plus a real espresso grinder simply does not fit under $200 at normal prices.",
        "You will see lesser-known grinder-equipped machines advertised under $200 — December 2026 roundups listed examples around $179.99–$199.99 with claims like dozens of grind settings. We did not make any of them main picks, for three reasons you should weigh yourself: specs and availability were inconsistent across dated sources (one roundup noted a model unavailable on Amazon at check time), grind quality at the fine end — the only end that matters for espresso — is rarely verified independently, and parts/support for the grinder half of the machine is unproven. A built-in grinder you cannot service can brick an otherwise working espresso machine. If you buy one anyway, buy it where returns are painless, test the finest settings immediately with fresh beans, and confirm burr replacement availability before the return window closes.",
        "The better under-$200 grinder strategies are boring and effective. Option one: use pre-ground espresso with pressurized baskets, exactly as these machines are designed to be used, and spend nothing on a grinder until you know the habit sticks. Option two: buy a sub-$100 sale machine (Stilosa or CraftBrew at December checked prices) and put the remaining ~$100 toward an entry-level burr or hand grinder — December guides put capable hand grinders in the $50–$70 range — accepting that pressurized baskets will still be doing much of the work. Option three: wait and save toward the Bambino-plus-grinder tier (roughly $500 at list) if straight, fresh-ground espresso is the actual goal. What not to do is split $200 evenly between a mediocre machine and a mediocre grinder and end up frustrated with both."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71vCQKPuIwL._AC_SL800_.jpg",
        "alt": "De'Longhi Dedica Duo Compact Espresso Machine - Cold Brew Coffee Maker with Milk Frother Wand- for Espresso, Hot & Iced Coffee, Cappuccinos, Lattes & Home Barista Brewing, Vanilla",
        "caption": "Pictured: De'Longhi Dedica Duo slim espresso machine."
      }
    },
    {
      "id": "best-budget-espresso-machine-for-beginners-how-to-choose-in-",
      "eyebrow": "Budget espresso",
      "title": "Best budget espresso machine for beginners: how to choose in five minutes",
      "paragraphs": [
        "Answer four questions honestly. One: milk or straight espresso? Mostly lattes/cappuccinos — any pick here works; choose by footprint and cleaning tolerance. Mostly straight shots — understand that pressurized baskets and pre-ground coffee set a ceiling, and consider saving for the next tier. Two: how wide is your counter slot? Measure it. Under 6 inches means Gevi Compact, CM5418, 5418 Pro or Dedica Duo (on sale). Eight-plus inches opens the Stilosa and CraftBrew. Three: will you clean a milk system daily? If not, avoid automatic frothers (CaféMaster Pro, Mr. Coffee) and choose a manual wand you purge and wipe — or skip milk drinks. Four: is $200 the machine budget or the whole budget? Whole budget means a sub-$100 sale pick plus coffee and basics. Machine-only budget means the $119–$180 feature picks are in play.",
        "For most beginners we would still start with the Stilosa: fewest decisions, forgiving baskets, pod fallback, and a brand that answers the phone. Beginners who love gadgets and have a narrow counter will be happier with the CM5418's gauge and buttons. Beginners who hate technique should buy the CaféMaster Pro and commit to its clean cycle. None of these choices is wrong; buying a machine whose daily routine you resent is the only real mistake."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/51+RciUs53L._AC_SL800_.jpg",
        "alt": "De'Longhi Dedica Espresso Machine, 15-Bar Pump, Frother, Stainless Steel",
        "caption": "Pictured: De'Longhi Dedica espresso machine."
      }
    },
    {
      "id": "pressure-and-portafilters-explained-without-the-marketing",
      "eyebrow": "Budget espresso",
      "title": "Pressure and portafilters, explained without the marketing",
      "paragraphs": [
        "Every machine here advertises 15 or 20 bar. That number is the pump's maximum pressure, not the pressure your coffee experiences, and it tells you almost nothing about shot quality. Espresso extraction typically happens around 8–9 bar at the puck; a 20-bar pump is not \"better\" than a 15-bar pump, it is just a bigger headline. What matters more is whether pressure is applied consistently, whether the basket helps or fights you, and whether water temperature is stable — and at this price, temperature stability is modest on every pick.",
        "The portafilter is the handled basket holder you lock into the machine. Most picks here use about 51 mm portafilters (smaller than the 58 mm café standard and Breville's 54 mm). Smaller is not automatically worse — it suits smaller doses and slimmer machines — but it does mean fewer aftermarket baskets, tampers and bottomless options, so buy accessories by exact model, not by hope. The Chefman CraftBrew is the warning case: dated sources conflict on its portafilter diameter, so verify before ordering anything for it.",
        "Basket type matters more than diameter. Pressurized (double-wall) baskets, standard on these machines, force coffee through a tiny hole and create back-pressure themselves. That forgives pre-ground coffee, stale beans and uneven tamping, and produces a crema-like foam — perfect for beginners and milk drinks, limiting for straight espresso. Non-pressurized (single-wall) baskets put all the work on grind size and puck preparation; they reward a good grinder and punish everything else. If a listing does not state basket type — Gevi, for example, does not state it for the Compact — assume pressurized and verify in the manual. Do not buy a single-wall basket upgrade until you own a grinder that can feed it."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/81c3ItE+jyL._AC_SL800_.jpg",
        "alt": "De'Longhi Stilosa Compact Manual Espresso Machine, Manual Milk Frother",
        "caption": "Pictured: De'Longhi Stilosa — the top budget espresso pick in this guide."
      }
    },
    {
      "id": "milk-frothing-manual-wand-vs-automatic-frother",
      "eyebrow": "Budget espresso",
      "title": "Milk frothing: manual wand vs automatic frother",
      "paragraphs": [
        "Manual wands (Stilosa, both CASABREWS picks, Gevi, CraftBrew, Dedica Duo) give you control over temperature and texture and, with practice, the silky microfoam that makes a latte taste like a café drink. The learning curve is real but short: cold milk, wand tip just under the surface to introduce air, then submerge to roll the milk, stop around the temperature where the pitcher is too hot to hold comfortably, purge and wipe the wand immediately. Sleeve-style frothers (Stilosa, Gevi) are more forgiving and produce airier foam; bare wands reward technique. Either way, milk left to bake onto a wand is the fastest way to ruin steaming and harbour bacteria — wipe and purge every single time.",
        "Automatic frothers (CaféMaster Pro, Mr. Coffee Café Barista) trade texture for certainty: fill the reservoir, press a button, get frothed milk in the cup. Foam tends to be airier, temperature is the machine's choice, and the milk path — tubes, reservoir, frothing chamber — must be cleaned on schedule or drinks start tasting off and then unsafe. If you choose auto milk, treat the clean cycle as part of the recipe, refrigerate milk reservoirs as the manual directs, and never leave milk sitting in the machine at room temperature.",
        "Plant milks froth differently: oat barista blends are usually the most forgiving, almond and soy vary by brand, and overheating any of them makes separation and off-flavours more likely. Start cooler than you think and adjust. And whatever milk you use, a cheap thermometer removes guesswork while you learn — it is a better first accessory than a latte-art pen."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/617U+hSCJEL._AC_SL800_.jpg",
        "alt": "CASABREWS CM5418 Compact Espresso Machine with Milk Frothing Steam Wand",
        "caption": "Pictured: CASABREWS CM5418 compact espresso machine with steam wand."
      }
    },
    {
      "id": "sizing-and-counter-planning",
      "eyebrow": "Budget espresso",
      "title": "Sizing and counter planning",
      "paragraphs": [
        "Measure width, depth, height and the space above the machine. Slim picks (Gevi 5.5 in, CM5418/5418 Pro/Dedica Duo ~5.9 in) fit slots that exclude the Stilosa (~8.1 in) and CraftBrew (8.9 in), but depth is the silent killer: most picks are 12–13.5 inches deep before you add room to pull the drip tray, swing the portafilter and stand a milk pitcher. Rear tanks (CraftBrew, and several others) need lift-out clearance under cabinets; if your cabinets are low, you will slide the machine forward to refill, which is fine only if the cord and counter allow it.",
        "Cup clearance decides your mug life. The Stilosa fits cups up to about 4.29 inches; the Dedica Duo claims roughly 5 inches or more depending on source; others do not state it consistently — verify listing/manual and measure your favourite mug before buying. Brewing into a small cup and pouring into a tall mug always works, but if that annoys you daily, choose accordingly. Finally, leave working room: a tamper, a knock box or bin, beans and a scale need a home, or the \"compact\" machine still takes over the counter."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71-ffsGoauL._AC_SL800_.jpg",
        "alt": "Chefman CraftBrew Espresso Machine, 15-Bar Pump Digital Espresso Maker w/Steam Wand for Latte & Cappuccino, Compact Espresso Coffee Machine w/ 1.5L Removable Water Reservoir - Stainless Black",
        "caption": "Pictured: Chefman CraftBrew 15-bar espresso machine."
      }
    },
    {
      "id": "controls-dials-buttons-and-presets",
      "eyebrow": "Budget espresso",
      "title": "Controls: dials, buttons and presets",
      "paragraphs": [
        "The Stilosa's dials are the simplest interface here — brew, steam, off — and you time the shot yourself. That sounds primitive and is actually excellent training: you watch the flow and learn what a good shot looks like. Programmable buttons (CM5418, Gevi, 5418 Pro, Dedica Duo presets, CaféMaster Pro drink buttons) trade that attention for repeatability: set a volume once and mornings get consistent, provided your coffee and dose stay consistent too. Touch controls (Dedica Duo, some CraftBrew variants) look modern and wipe clean, but wet hands and touch panels are uneasy partners; physical buttons are easier with damp fingers.",
        "Whatever the interface, learn three manual skills in week one: stopping a shot by time/volume rather than by preset, purging the steam wand before and after milk, and running a blank water flush to warm the portafilter. Those habits improve every machine in this guide more than any setting."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71vCQKPuIwL._AC_SL800_.jpg",
        "alt": "De'Longhi Dedica Duo Compact Espresso Machine - Cold Brew Coffee Maker with Milk Frother Wand- for Espresso, Hot & Iced Coffee, Cappuccinos, Lattes & Home Barista Brewing, Vanilla",
        "caption": "Pictured: De'Longhi Dedica Duo slim espresso machine."
      }
    },
    {
      "id": "materials-and-build-what-to-expect-under-200",
      "eyebrow": "Budget espresso",
      "title": "Materials and build: what to expect under $200",
      "paragraphs": [
        "Expect plastic bodies with stainless-steel-look panels, aluminium or stainless thermoblock/boiler internals, and portafilters that mix metal baskets with plastic handles. The Stilosa's stainless-steel boiler is a genuine durability point in its favour. CASABREWS and Gevi listings claim stainless housings; Chefman claims stainless finishes. Full material breakdowns — food-contact plastics, boiler alloys, gasket compounds — are generally not stated in dated sources for these models, so verify listing/manual if a specific material matters to you (for example, if you avoid aluminium in the water path, ask the manufacturer directly rather than assuming).",
        "Weight is a rough build proxy: these machines run about 8–10 lb, light enough to shift when you lock in a portafilter. Hold the machine with one hand while locking in, keep it on a dry, level surface, and do not expect commercial heft. At this price, longevity comes less from materials than from maintenance: descaling, gasket care, and not leaving milk or coffee oils to bake on."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/51+RciUs53L._AC_SL800_.jpg",
        "alt": "De'Longhi Dedica Espresso Machine, 15-Bar Pump, Frother, Stainless Steel",
        "caption": "Pictured: De'Longhi Dedica espresso machine."
      }
    },
    {
      "id": "cleaning-and-descaling-the-routine-that-decides-lifespan",
      "eyebrow": "Budget espresso",
      "title": "Cleaning and descaling: the routine that decides lifespan",
      "paragraphs": [
        "Daily: knock out the puck, rinse the basket and portafilter, wipe the group head area, purge and wipe the steam wand, empty and rinse the drip tray. Weekly: soak baskets/portafilter in espresso-machine cleaner per the manual, wash the water tank, check the tank filter if fitted. Milk-system machines add the non-negotiable clean cycle after milk drinks and a deeper clean on the manual's schedule.",
        "Descaling frequency depends on your water hardness — hard-water homes may need it every 1–3 months, soft-water homes far less often; follow your manual's indicator/procedure and use a descaler approved for espresso machines, never improvise with strong acids unless the manual allows it. The CraftBrew claims a descaling function; others rely on manual procedures — exact steps are model-specific and not stated here, so verify manual. Use fresh, cold, filtered water if your tap water is very hard or heavily chlorinated; it improves taste and slows scale. Never leave water sitting in the tank for weeks, and if the machine will sit unused, empty, clean and dry it as the manual directs."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/81c3ItE+jyL._AC_SL800_.jpg",
        "alt": "De'Longhi Stilosa Compact Manual Espresso Machine, Manual Milk Frother",
        "caption": "Pictured: De'Longhi Stilosa — the top budget espresso pick in this guide."
      }
    },
    {
      "id": "safety-basics",
      "eyebrow": "Budget espresso",
      "title": "Safety basics",
      "paragraphs": [
        "These are pressurized hot-water appliances. Never remove the portafilter while the machine is brewing or immediately after without releasing pressure as the manual directs — hot coffee and steam can spray. Keep hands and face clear of the steam wand, purge it away from skin, and treat the cup warmer and group head as burn hazards. Plug into a grounded outlet, keep cords away from water and hot surfaces, do not immerse the machine, and unplug before deep cleaning. Auto shut-off is claimed on several models — verify your exact model's behaviour rather than assuming it. Keep machines, beans and descaler away from children and pets, and follow California Proposition 65 or other label warnings on the exact listing where they apply. If a machine leaks, trips breakers, or smells of burning electrics, stop using it and contact the manufacturer — do not keep brewing to \"see if it clears\"."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/617U+hSCJEL._AC_SL800_.jpg",
        "alt": "CASABREWS CM5418 Compact Espresso Machine with Milk Frothing Steam Wand",
        "caption": "Pictured: CASABREWS CM5418 compact espresso machine with steam wand."
      }
    },
    {
      "id": "common-beginner-mistakes-and-the-fix",
      "eyebrow": "Budget espresso",
      "title": "Common beginner mistakes (and the fix)",
      "paragraphs": [
        "Chasing the bar number. A 20-bar badge does not beat a 15-bar machine. Fix: choose by footprint, milk style and support. Using stale or wrong-grind coffee, then blaming the machine. Pressurized baskets forgive a lot, not everything. Fix: buy fresh pre-ground espresso, store it airtight, use it within weeks. Overfilling or underfilling the basket. Too much coffee chokes the shot; too little gushes. Fix: use the scoop/dose guidance in your manual, level and tamp evenly. Steaming milk to boiling. Scorched milk ruins a good shot. Fix: stop when the pitcher is uncomfortably hot to hold; use a thermometer while learning. Skipping wand and milk-path cleaning. Baked milk blocks steam and taints drinks. Fix: purge, wipe, clean-cycle — every time. Never descaling. Scale kills heaters and pumps quietly. Fix: calendar it by water hardness and manual guidance. Buying accessories by diameter guess. Especially on the CraftBrew, where sources conflict. Fix: verify exact model fit first. Expecting café straight espresso from pre-ground coffee. The ceiling is real. Fix: enjoy milk drinks now; save for grinder + next tier if straight shots are the goal. Ignoring the sale-price expiry. The Dedica Duo and CraftBrew deals checked here were time-limited. Fix: re-check price at checkout; walk away if it crossed your ceiling."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71-ffsGoauL._AC_SL800_.jpg",
        "alt": "Chefman CraftBrew Espresso Machine, 15-Bar Pump Digital Espresso Maker w/Steam Wand for Latte & Cappuccino, Compact Espresso Coffee Machine w/ 1.5L Removable Water Reservoir - Stainless Black",
        "caption": "Pictured: Chefman CraftBrew 15-bar espresso machine."
      }
    },
    {
      "id": "comparison-table-data-for-build",
      "eyebrow": "Budget espresso",
      "title": "Comparison table (data for build)",
      "paragraphs": [
        "NS = not stated in verified dated sources — verify listing/manual. Prices are dated checks, not promises; re-check on Amazon US before publishing and at checkout."
      ],
      "table": {
        "caption": "Comparison at a glance — prices checked 28 December 2026, confirm on Amazon",
        "columns": [
          "Machine",
          "Checked price / date",
          "List",
          "Pump",
          "Heater",
          "Portafilter",
          "Milk",
          "Tank",
          "Dimensions (W×D×H)",
          "Grinder"
        ],
        "rows": [
          [
            "De'Longhi Stilosa EC260BK",
            "$99.95, 27 Dec 2026",
            "$149.95",
            "15 bar",
            "Stainless boiler",
            "~51 mm pressurized (maker NS*)",
            "Manual wand + sleeve",
            "1 L",
            "8.07×13.5×11.22 in",
            "No"
          ],
          [
            "CASABREWS CM5418",
            "$118.99, 27 Dec 2026",
            "$139.99 silver",
            "20 bar",
            "Thermoblock PID",
            "51 mm",
            "Manual wand",
            "34 oz",
            "5.9×12.28×11.97 in",
            "No"
          ],
          [
            "Chefman CraftBrew RJ54-SS-15-D-BLK",
            "$74.98, 28 Dec 2026",
            "$129.99",
            "15 bar",
            "Not stated — verify",
            "Not stated (conflict)",
            "Manual wand",
            "1.5 L",
            "8.9×10.8×11.9 in",
            "No"
          ],
          [
            "CASABREWS 3700 Essential",
            "$99.99, 27 Dec 2026",
            "$119.99 silver",
            "20 bar",
            "Thermoblock PID",
            "51 mm",
            "Manual wand",
            "43.9 oz",
            "6.49 in wide; rest NS",
            "No"
          ],
          [
            "Gevi 20 Bar Compact ECMG0",
            "$139.99, 24 Dec 2026 (range $119.98–139.99)",
            "$139.99",
            "20 bar",
            "Thermoblock PID/NTC",
            "51 mm, basket type NS",
            "Wand + sleeve",
            "34 oz",
            "5.5×12.3×12 in",
            "No"
          ],
          [
            "Chefman CaféMaster Pro RJ54-I-SV",
            "$146.86, 28 Dec 2026",
            "$179.99",
            "15 bar",
            "Not stated — verify",
            "NS",
            "Auto frother, 500 ml",
            "1.8 L",
            "NS",
            "No"
          ],
          [
            "CASABREWS 5418 Pro",
            "$179.99, 27–28 Dec 2026",
            "$199.99",
            "20 bar",
            "Flashheat PID (maker claim)",
            "51 mm",
            "Manual wand",
            "32–34 oz (conflict)",
            "5.9×12.3×12 in",
            "No"
          ],
          [
            "De'Longhi Dedica Duo EC890",
            "$199.95 sale, Dec 2026",
            "$249.95",
            "15 bar",
            "Thermoblock",
            "51 mm pressurized",
            "Manual wand",
            "1–1.1 L (conflict)",
            "5.9×~12–13×~12–13 in",
            "No"
          ],
          [
            "Mr. Coffee Café Barista (caution)",
            "$169.99, guide 22 Dec 2026",
            "$239.99 shown",
            "15 bar",
            "NS by maker",
            "51 mm (secondary)",
            "Auto frother + reservoir",
            "NS by maker",
            "~8.9 in wide; rest conflict",
            "No"
          ]
        ]
      },
      "image": {
        "src": "https://m.media-amazon.com/images/I/71vCQKPuIwL._AC_SL800_.jpg",
        "alt": "De'Longhi Dedica Duo Compact Espresso Machine - Cold Brew Coffee Maker with Milk Frother Wand- for Espresso, Hot & Iced Coffee, Cappuccinos, Lattes & Home Barista Brewing, Vanilla",
        "caption": "Pictured: De'Longhi Dedica Duo slim espresso machine."
      }
    },
    {
      "id": "excluded-and-why",
      "eyebrow": "Budget espresso",
      "title": "Excluded — and why",
      "paragraphs": [
        "Breville Bambino BES450: the stretch pick everyone asks about. Breville US list was $299.95 in December 2026, with a recurring $249.95 sale — verified above $200, so excluded from a hard-ceiling guide. If your budget can reach $249.95 on sale and a grinder later, it is the natural next step (54 mm portafilter, pressurized and non-pressurized baskets, manual wand, 47 oz tank per December sources). CASABREWS Ultra: checked at $209.99–$219.99 on 27 Dec 2026 — over the ceiling despite the 58 mm portafilter and LCD. CASABREWS Marenza / Gevi grinder models: built-in grinders, but checked around $329.99 and $349 respectively — the grinder reality in one line. Steam \"espresso\" makers (e.g. sub-$60 steam units): they cannot deliver pump pressure and make strong coffee, not espresso. Fine as coffee makers; not picks here. Unverified under-$200 grinder machines: discussed in the grinder section; excluded as main picks until specs, availability and support can be verified from dated sources. Any pick whose price crosses $200 at publish re-check — most obviously the Dedica Duo at list — must be demoted to this section with its new dated price."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/51+RciUs53L._AC_SL800_.jpg",
        "alt": "De'Longhi Dedica Espresso Machine, 15-Bar Pump, Frother, Stainless Steel",
        "caption": "Pictured: De'Longhi Dedica espresso machine."
      }
    }
  ],
  "faqs": [
    {
      "question": "Can you get a good espresso machine for under $100?",
      "answer": "Yes, on sale, with honest expectations. In late December 2026 the Chefman CraftBrew was checked at $74.98, the Stilosa at $99.95 and the CASABREWS 3700 Essential at $99.99 — all real pump machines with steam wands. You give up refinement and grinder dreams, not the ability to make lattes and cappuccinos at home."
    },
    {
      "question": "Is there an espresso machine with a grinder under $200 worth buying?",
      "answer": "Not one we can recommend as a main pick from verified December 2026 sources. Established grinder models checked at $329.99+; lesser-known under-$200 grinder machines had inconsistent specs/availability and unproven support. Use pre-ground coffee with pressurized baskets, or buy a sub-$100 machine and add an entry grinder."
    },
    {
      "question": "What is the best budget espresso machine for beginners?",
      "answer": "The Stilosa for simplicity and support, the CM5418 for features in a slim body, or the Chefman CaféMaster Pro if you want one-touch milk and will clean the milk system daily. Match the machine to your milk habits, counter width and cleaning tolerance — that matters more than brand debates."
    },
    {
      "question": "Does 20 bar make better espresso than 15 bar?",
      "answer": "No. Those numbers are maximum pump pressure, not extraction pressure, which is typically around 8–9 bar at the coffee. Basket type, coffee freshness, dose and temperature stability matter far more. Do not pay extra for a bigger bar headline."
    },
    {
      "question": "Do I need a grinder with these machines?",
      "answer": "No — they are designed for pre-ground espresso with pressurized baskets, and the Stilosa also takes ESE pods. A grinder improves freshness and unlocks future upgrades, but a complete fresh-ground setup does not fit under $200 at normal prices. Buy the machine first if milk drinks are the goal."
    },
    {
      "question": "Manual steam wand or automatic milk frother?",
      "answer": "Manual wands give better texture and control and suit anyone willing to learn for a week; automatic frothers give one-button convenience with airier foam and mandatory milk-path cleaning. Choose by morning routine and cleaning honesty, not by spec sheet."
    },
    {
      "question": "How much counter space do I need?",
      "answer": "Width ranges from 5.5 inches (Gevi Compact) to 8.9 inches (CraftBrew), but allow 12–13.5 inches of depth, cabinet clearance to lift rear tanks, and working room for tamping and a milk pitcher. Measure width, depth, height and mug clearance before ordering."
    },
    {
      "question": "How often should I descale a budget espresso machine?",
      "answer": "Follow your manual, adjusted for water hardness: hard-water homes may need descaling every 1–3 months, soft-water homes much less often. Daily wand purging/wiping and milk-system clean cycles matter just as much. Use an espresso-approved descaler and fresh filtered water."
    },
    {
      "question": "Should I stretch to the Breville Bambino instead?",
      "answer": "If straight, fresh-ground espresso is your real goal and you can reach its recurring $249.95 sale price (list $299.95, December 2026) plus a grinder later, yes — it is the next tier for a reason. If $200 is a hard ceiling or milk drinks are the goal, the picks above will serve you well without breaking the budget."
    }
  ]
}),
  buyingGuide({
  "slug": "best-budget-coffee-makers-under-100",
  "title": "Best Budget Coffee Makers Under $100 in 2027: 5 Picks With Dated Price Checks",
  "category": "coffee-makers",
  "eyebrow": "Budget coffee guide · hard $100 ceiling",
  "description": "The best budget coffee maker under $100 across drip, pour-over and single-serve: 8 picks verified under the ceiling in 28 December 2026 price checks.",
  "verdict": "The Ninja CE251 is the best budget coffee maker under $100 for most households.",
  "verdictReason": "It was $86.99 in our 28 December 2026 price check and covers the full-pot programmable routine without pod costs. Prices checked 28 December 2026 — confirm on Amazon before ordering.",
  "updated": "December 28, 2026",
  "updatedIso": "2026-12-28",
  "readTime": "24 min read",
  "picksHeading": "8 budget coffee makers verified under $100",
  "picksIntro": "Drip, pour-over and single-serve picks, each under $100 in a dated late-December 2026 check. Confirm the live Amazon price and exact model before ordering.",
  "formatTitle": "Drip, pour-over or single-serve under $100",
  "formatIntro": "The format decides cost per cup, counter space and cleanup more than any feature list.",
  "formatBullets": [
    "Drip brewers are cheapest per cup for households.",
    "Pour-over gives control for the least money but needs a kettle routine.",
    "Single-serve pod machines trade cup cost for speed.",
    "Programmable timers matter only if you prep the night before."
  ],
  "ownershipTitle": "Ownership: descaling and carafe care",
  "ownershipIntro": "Mineral scale and old coffee oils are what make budget brewers taste tired.",
  "ownershipBullets": [
    "Descale on the manual schedule for your water.",
    "Wash carafe and brew basket after every pot.",
    "Replace water filters on schedule where fitted.",
    "Check replacement carafes exist for the exact model."
  ],
  "criteria": [
    {
      "title": "Verified under $100",
      "body": "Dated 28 December 2026 price checks; confirm on Amazon because sales end."
    },
    {
      "title": "Capacity in real cups",
      "body": "Coffee-maker cups are about 5 ounces; convert before comparing."
    },
    {
      "title": "Brew strength control",
      "body": "Strength settings help small batches taste right."
    },
    {
      "title": "Carafe type",
      "body": "Glass on a warming plate versus thermal changes taste over an hour."
    },
    {
      "title": "Counter fit",
      "body": "Height under cabinets and lid swing decide daily ease."
    },
    {
      "title": "Cleaning access",
      "body": "Removable reservoirs and baskets keep flavors clean."
    }
  ],
  "decisionRules": [
    "Choose Ninja CE251 for the standard full-pot routine.",
    "Choose Cuisinart DCC-3200 for big households.",
    "Choose Keurig K-Mini only for tiny counters and pod convenience.",
    "Choose OXO pour-over for the cheapest good cup.",
    "If a pick is above $100 today, wait or move down the list."
  ],
  "mistakes": [
    "Reading 12-cup as twelve mugs.",
    "Leaving coffee on a hot plate for hours.",
    "Skipping descaling until flow slows.",
    "Buying pods for a household that drinks a pot a day.",
    "Ignoring cabinet height and lid clearance."
  ],
  "intro": [
    "If you want the best budget coffee maker under $100 for most households, buy the Ninja CE251 12-Cup Programmable Coffee Brewer. It was $86.99 on Amazon US as of 28 December 2026 (3:43 AM ET check reported by The Home Coffee Bar), brews a full 12-cup glass carafe, has Classic and Rich brew strengths, a dedicated 1–4 cup small-batch setting, a 24-hour delay timer, and a removable 60 oz reservoir you can fill at the sink.",
    "If your household drinks a lot of coffee, the Cuisinart PerfecTemp DCC-3200 gives you the largest carafe here — 14 cups (70 fl oz) — for $89.95 as of 28 December 2026, with a 3-year limited warranty. If counter width is tight, the Braun BrewSense KF7150BK is only about 7.9 inches wide and deep while still brewing 12 cups. If your home is split between \"a pot for everyone\" and \"one mug for me,\" the Hamilton Beach 2-Way 49980RG brews both from ground coffee, with no pods. If you truly drink one cup at a time and counter space is precious, the Keurig K-Mini is under 5 inches wide at $63.20 (27 December 2026 check) — but remember pods cost more per cup than ground coffee. And if you want the cheapest good cup of all and already own a kettle, the OXO Brew Pour-Over Coffee Maker with Water Tank was $19.97 on 28 December 2026.",
    "Under $50, you do not have to settle for no-name machines: the Mr. Coffee 12-Cup Programmable (2176667) was $39.99 on 26–27 December 2026 checks, and the BLACK+DECKER 12-Cup Programmable CM1160B-1 was $34.99 on 27 December 2026. Both are full-size programmable drip makers. What you give up at that price is mostly refinement — brew-strength control, removable reservoirs, longer warranties — not the ability to make a pot of coffee on a timer."
  ],
  "picks": [
    {
      "asin": "B07S98411N",
      "award": "Best overall under $100",
      "reason": "Ninja CE251 12-cup programmable brewer, $86.99 in the 28 December 2026 check, with strength control and delay brew.",
      "watchout": "Glass carafe on a warming plate; drink within the hour for best taste."
    },
    {
      "asin": "B00MVWGQX0",
      "award": "Best for big households",
      "reason": "Cuisinart PerfecTemp DCC-3200 14-cup capacity verified under $100 in December 2026 checks.",
      "watchout": "Price swings widely; confirm on Amazon before ordering."
    },
    {
      "asin": "B01EA5ZHIA",
      "award": "Best full pot for narrow counters",
      "reason": "Braun BrewSense KF7150BK pairs a full pot with a slimmer footprint under the ceiling.",
      "watchout": "Verify the exact ASIN/variant on the listing before buying."
    },
    {
      "asin": "B00EI7DPPI",
      "award": "Best pot plus single mug, no pods",
      "reason": "Hamilton Beach 2-Way 49980RG brews a carafe or a single mug with grounds, under $100 in the check.",
      "watchout": "Two brew paths mean two paths to clean."
    },
    {
      "asin": "B07GV2S1GS",
      "award": "Best single-serve for tiny counters",
      "reason": "Keurig K-Mini was $63.20 in the 27 December 2026 check and fits the smallest counters.",
      "watchout": "Pod cost per cup is the highest here; one cup at a time."
    },
    {
      "asin": "B002YI2IG0",
      "award": "Best simple 12-cup value",
      "reason": "Mr. Coffee 12-cup programmable-class brewer with auto pause and glass carafe at a low budget price.",
      "watchout": "Brew-strength control not stated — verify listing/manual."
    },
    {
      "asin": "B01GJOMWVA",
      "award": "Cheapest programmable pot",
      "reason": "BLACK+DECKER CM1160B-1 12-cup programmable, $34.99 in the 27 December 2026 check.",
      "watchout": "Basic build; strength control not stated — verify listing/manual."
    },
    {
      "asin": "B01ENK41Q6",
      "award": "Cheapest good cup, pour-over",
      "reason": "OXO Brew pour-over with water tank was $19.97 in the 28 December 2026 check for controlled manual brewing.",
      "watchout": "Needs a kettle and a manual routine; one to two cups at a time."
    }
  ],
  "extraSections": [
    {
      "id": "how-we-chose-these-picks",
      "eyebrow": "Budget coffee",
      "title": "How we chose these picks",
      "paragraphs": [
        "We applied a hard ceiling first: under $100 on a dated December 2026 Amazon US check. Then we required a named brand with a stable model number, a listing whose specifications could be verified, and a clear job in the lineup — no two picks doing exactly the same thing at the same price. We covered the three ways people actually brew on a budget: automatic drip for pots, single-serve for one mug at a time, and manual pour-over for the lowest cost per cup. We favored machines with a small-batch or 1–4 cup setting, because budget households rarely brew a full pot every day, and we noted warranty length where the maker states it, because at this price the warranty is part of the value.",
        "We did not include espresso machines, because a credible pump espresso setup under $100 is not realistic once you add a grinder, and we did not include the OXO Brew Adjustable Temperature Pour-Over Kettle (8717100) as a pick because it was $119.97 on 18 and 28 December 2026 checks — above this guide's ceiling on its own, before you buy a dripper. Pour-over buyers on a budget are better served by the $19.97 OXO dripper below plus any kettle they already own.",
        "---"
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/81+HcYgDo1L._AC_SL800_.jpg",
        "alt": "Ninja Fresh Brew Coffee Maker, 12 Cup Glass Carafe, Stainless Steel, CE251",
        "caption": "Pictured: Ninja CE251 12-cup programmable coffee brewer."
      },
      "links": [
        {
          "label": "Best small coffee maker",
          "href": "/guides/best-small-coffee-maker"
        },
        {
          "label": "Best 1-cup coffee brewers",
          "href": "/guides/best-1-cup-coffee-brewers"
        },
        {
          "label": "Best coffee makers for stovetop",
          "href": "/guides/best-coffee-makers-for-stove-top"
        },
        {
          "label": "How CounterCrave evaluates products",
          "href": "/methodology"
        }
      ]
    },
    {
      "id": "the-picks-in-detail",
      "eyebrow": "Budget coffee",
      "title": "The picks in detail",
      "paragraphs": [
        "1. Ninja CE251 12-Cup Programmable Coffee Brewer — best budget coffee maker for most households. ",
        "Price check: $86.99 on Amazon US as of 28 December 2026, 3:43 AM ET (The Home Coffee Bar price stamp). Other December 2026 checks reported $69.99 (27 December) and $89.99 (9 and 28 December), so treat the exact figure as volatile and confirm on the listing. ASIN: B07S98411N (verified in Amazon listing data). Capacity: 12 cups, 60 oz removable water reservoir, 12-cup glass carafe. Brew strength: Classic and Rich; Small Batch function for 1–4 cups. Controls: 24-hour programmable delay brew; adjustable warming plate (up to 4 hours per listing); mid-brew pause. Dimensions: about 9.9 × 10.5 × 14.6 in (W × D × H, listing/owner-guide figures vary slightly by source — verify listing/manual). Materials: glass carafe; plastic/stainless-steel-look body (listing states glass and plastic; exact body materials — not stated in full, verify listing/manual). Filter: permanent filter included; also takes #4 cone paper filters (do not use both at once). Power/warranty: 1,100 W, 110–120 V per listing data; 1-year limited warranty per listing.",
        "The CE251 wins this guide because it solves the two problems budget drip makers usually split between two machines. It brews a full pot for the household, and its Small Batch setting keeps 1–4 cups from tasting diluted, which is the most common complaint about brewing a little coffee in a big machine. The removable reservoir is a genuine daily convenience: instead of pouring water from a jug into a fixed tank under a cabinet, you carry the tank to the sink. Classic and Rich strengths, a delay timer, and an adjustable warming plate cover the features people still use after the novelty wears off, and a permanent filter and scoop are in the box, so there is nothing else you must buy to start.",
        "Pros - Full 12-cup pot and a real 1–4 cup small-batch mode in one machine - Removable 60 oz reservoir fills at the sink - Classic/Rich strengths, 24-hour delay brew, adjustable warming plate - Permanent filter included; #4 paper filters also fit",
        "Cons - Glass carafe on a warming plate: coffee left for hours will stale; decant into a thermal carafe if it sits - Price is volatile ($69.99–$89.99 seen in December 2026); above $100 it leaves this guide's ceiling - About 14.6 in tall — measure under-cabinet clearance and lid-opening room",
        "Who it's for: households that brew a pot most mornings and a small batch on weekends. Who it's not for: anyone who wants a thermal carafe, pod convenience, or a machine under $50.",
        "2. Cuisinart PerfecTemp DCC-3200 — best for big households. ",
        "Price check: $89.95 on Amazon US as of 28 December 2026, 3:43 AM ET (The Home Coffee Bar) and 5:04 AM ET (Picked House). It was $97.36 on 10 December 2026 and reportedly $56.95 on 1 December 2026, against a $119.95 list price — so this model goes on sale often and is worth price-watching. ASIN: B00MVWGQX0 (stainless DCC-3200P1/DCC-3200NAS listing; verify the exact variant/suffix on the listing you buy). Capacity: 14 cups = 70 fl oz (Cuisinart counts a cup as 5 fl oz), glass carafe with stainless handle. Brew strength: Regular or Bold; 1–4 cup setting; Brew Pause for mid-brew pouring. Controls: 24-hour programmable auto-on; warming plate Low/Medium/High with auto-off adjustable 0–4 hours. Dimensions: 7.75 × 9 × 14 in (D × W × H) per Cuisinart/listing. Materials: glass carafe; stainless-steel-accent body (full material breakdown — not stated, verify listing/manual). Filter/care: gold-tone permanent filter and charcoal water filter included; self-clean/descale alert; carafe and lid top-rack dishwasher safe per listing summaries (verify manual). Warranty: limited 3-year warranty — the longest in this guide.",
        "The DCC-3200 is the capacity pick. Seventy ounces is about eight or nine normal mugs, which matters in a house where the pot is refilled by several people across a morning. The 3-year warranty is unusually generous under $100 and is a real part of the value, and the included gold-tone and charcoal filters mean lower running costs than paper-filter-only machines. The trade-offs are the familiar glass-carafe ones: the warming plate will cook coffee left on it, and at 14 inches tall plus lid clearance you must measure your cabinet gap.",
        "Pros - Largest carafe here: 14 cups / 70 fl oz - 3-year limited warranty, longest in this guide - Bold setting, 1–4 cup mode, Brew Pause, adjustable warming plate and auto-off - Permanent gold-tone filter and charcoal water filter included",
        "Cons - Glass carafe, not thermal; flavor fades on the hot plate - Price swings widely ($56.95–$97.36 seen in December 2026); do not overpay - Reservoir is not removable (verify listing/manual) — you fill it in place",
        "Who it's for: families and heavy coffee households. Who it's not for: one-cup drinkers, or anyone who cannot spare 14+ inches of height.",
        "3. Braun BrewSense KF7150BK — best full pot for a narrow counter. ",
        "Price check: $76.46 on Amazon US on 3 December 2026 (Slickdeals report of the Amazon offer, list $129.95); later December 2026 listings reported about $89.95. Confirm the live price — either figure is under this guide's ceiling, but the gap shows why dating matters. ASIN: B01EA5ZHIA (reported in listing data; verify on the listing). Capacity: 12 cups, glass carafe. Brew strength: Regular and Bold; 1–4 cup setting. Controls: 24-hour programmable timer, LCD display, anti-drip pause-and-pour, adjustable auto shutoff (exact range — verify listing/manual). Dimensions: 7.9 × 7.9 × 14.2 in (D × W × H) — a notably small square footprint for a 12-cup machine. Materials: glass carafe; stainless steel/plastic body per listing. Filter/care: gold-tone permanent filter and charcoal water filter included; descaling cycle adjustable to water hardness per listing. Power: 1,000 W, 110–120 V per listing.",
        "Most 12-cup machines are 9–12 inches wide. The BrewSense KF7150BK is about 7.9 inches square, which can be the difference between a machine that lives on the counter and one that lives in a cupboard. You still get the full budget-feature set — Bold, 1–4 cup mode, timer, permanent and charcoal filters — and Braun's PureFlavor system is its name for brewing at a controlled temperature and time. One caution from owner-guide comparisons: BrewSense models (KF7000, KF6050, KF7150) look very similar in photos, so check the model number on the listing, not just the picture.",
        "Pros - Smallest footprint here for a full 12-cup pot (about 7.9 × 7.9 in) - Bold + 1–4 cup settings, 24-hour timer, pause-and-pour - Gold-tone and charcoal filters included; hardness-aware descaling",
        "Cons - Still 14.2 in tall; lid clearance needed - Similar-looking sibling models make model-number checking essential - Warranty term — not stated in the sources we verified; verify listing/manual",
        "Who it's for: small kitchens that still want a full pot. Who it's not for: anyone who wants a removable reservoir or a single-serve side.",
        "4. Hamilton Beach 2-Way Programmable 49980RG — best pot-plus-single-mug machine without pods. ",
        "Price check: $88.95 on Amazon US as of 28 December 2026 (multiple price stamps: 12:16 AM ET and 3:43 AM ET), and $88.95 verified 27 December 2026. ASIN: B00EI7DPPI. Model shown as 49980R / 49980RG / part 49980A across listings — verify the exact suffix. Capacity: 12-cup glass carafe side; single-serve side brews up to 14 oz into a cup or travel mug. Brew strength: Regular or Bold (Select-a-Brew). Controls: programmable up to 24 hours ahead; auto shutoff (2 hours per Hamilton Beach summaries — verify manual). Dimensions: 11.1 × 12.2 × 13.9 in (D × W × H); 7.4 lb. Materials: glass carafe; black with stainless-steel accents (full materials — not stated, verify listing/manual). Filter/care: single-serve mesh scoop for ground coffee; reusable filter on carafe side (#4 size noted in listing data); many parts hand-wash (verify manual). Power/warranty: 950 W; 1-year warranty.",
        "This is the answer for a household that cannot agree on how coffee should be made. One side is a normal 12-cup drip maker; the other brews a single mug up to 14 oz from loose grounds using a mesh scoop. Because both sides use ground coffee, neither side costs pod money — the long-term savings versus a pod machine are substantial. Hamilton Beach states plainly that the single-serve side is not compatible with K-Cup pods, so buy it for grounds or do not buy it. The cost of two brewers in one body is width: at 12.2 inches wide it is the widest pick here.",
        "Pros - Full pot or single mug from ground coffee; no pod costs - Two separate easy-fill reservoirs with water windows - Bold/Regular, 24-hour programming, auto shutoff",
        "Cons - Not K-Cup compatible — a dealbreaker if you wanted pods - Widest footprint in this guide; two brew paths to clean - 1-year warranty only",
        "Who it's for: mixed households and travel-mug commuters who still brew pots on weekends. Who it's not for: pod users or narrow counters.",
        "5. Keurig K-Mini — best single-serve coffee maker under $100 for tiny counters. ",
        "Price check: $63.20 on Amazon US as of 27 December 2026, 3:28 AM PST (SanePrice Amazon stamp; list $99.99). ASIN: not stated in the sources we verified for the US black model — verify listing/manual before ordering (do not rely on non-US listings). Capacity: brews any cup size between 6 and 12 oz from a K-Cup pod; one-cup reservoir you refill for every brew. Brew strength: none — no strength or temperature control (per Keurig/listing data). Controls: power and brew buttons; auto-off about 90 seconds after brewing per listing. Dimensions: 4.5 × 11.3 × 12.1 in (W × D × H); 4.6 lb. Materials: plastic body per listing. Filter/care: K-Cup pods; compatible with My K-Cup reusable filter (sold separately); removable drip tray fits travel mugs up to 7 in tall; not dishwasher safe.",
        "The K-Mini exists for one reason and it is a good one: at 4.5 inches wide it fits counters nothing else fits. Dorm rooms, studio apartments, offices, and RVs are its natural home. The trade is equally clear. You refill the one-cup reservoir every single brew, there is no strength control, and pods cost far more per cup than ground coffee — over a year of daily use, pod spending can exceed the price difference between this machine and a drip maker several times over. If you love the footprint but not pod costs, budget for the reusable My K-Cup filter and ground coffee.",
        "Pros - Narrowest machine here: 4.5 in wide, with cord storage - 6–12 oz cup sizes; travel-mug clearance with tray removed - Fast, simple, auto-off; no standing water in a tank",
        "Cons - Refill the reservoir for every cup - Pod running costs are the highest in this guide - No strength/temperature control; not dishwasher safe",
        "Who it's for: solo drinkers in tiny spaces who value convenience. Who it's not for: households, budget-per-cup optimizers, or anyone who hates refilling.",
        "6. Mr. Coffee 12-Cup Programmable (2176667) — best under $50 with a timer. ",
        "Price check: $39.99 on Amazon US as of 26 December 2026, 2:08 AM PST (SanePrice) and verified 27 December 2026, 9:54 AM ET (BasketPrice). A $34.99 figure was also reported on 17 December 2026. ASIN: B089DWFP9L. Capacity: 12 cups = 60 fl oz (1 cup ≈ 5 fl oz), glass carafe. Brew strength: not stated for this model in verified sources — verify listing/manual (some other Mr. Coffee 12-cup variants add Strong Brew; do not assume). Controls: Brew Now or Later programmable timer with LED display; Grab-a-Cup Auto Pause; auto shutoff after 4 hours per listing summaries. Dimensions: about 13.07 × 8.74 × 13.7 in (W × D × H); 4 lb. (Dimension order varies by source — verify listing/manual.) Materials: glass carafe; matte plastic exterior per listing. Filter/care: lift-and-clean filter basket; #4 filter size noted; reusable filter type listed; item not dishwasher safe per listing summaries (verify manual for carafe/basket).",
        "This is the budget classic: a timer, a pause-and-pour, a water window, and a pot. At $39.99 it costs less than half the top picks and still wakes you up to coffee. What you give up is refinement — no verified strength control on this exact model, no removable reservoir, and a basic heating system. For many households that trade is exactly right, and the money saved buys a lot of good coffee. Check the model number carefully: Mr. Coffee sells several similar 12-cup variants (including a Strong Brew/Iced version, model 2245244, seen at $54.99 on 23–28 December 2026), and features differ between them.",
        "Pros - Full programmable 12-cup pot for under $50 - Brew Later timer, auto pause, 4-hour auto shutoff - Light (4 lb) and simple to operate",
        "Cons - No verified brew-strength control on model 2176667 - Glass carafe on a warming plate; basic build - Variant confusion: confirm model number before buying",
        "Who it's for: budget-first households that want a timer pot. Who it's not for: anyone who wants Bold mode or a removable tank.",
        "7. BLACK+DECKER 12-Cup Programmable CM1160B-1 — cheapest programmable pot. ",
        "Price check: $34.99 on Amazon US, price checked 27 December 2026, 8:39 AM PST (Pickoryx Amazon observation). A $29.74 figure was also reported in December 2026 checks. ASIN: B01GJOMWVA. Capacity: 12 cups (cup ≈ 5 oz), Duralife glass carafe with measurement markings. Brew strength: not stated — verify listing/manual. Controls: QuickTouch 24-hour auto brew programming, digital display, Sneak-A-Cup mid-brew pause, 2-hour auto shutoff. Dimensions: 8.3 × 12.3 × 11.0 in (D × W × H) per listing data; 4.5 lb. Notably short at 11 in tall. Materials: glass carafe; body materials — not stated in full, verify listing/manual. Filter/care: removable/washable brew basket; requires standard paper filters (not a permanent-filter machine per listing summaries); dishwasher-safe carafe per listing. Power/warranty: 975 W, 120 V; 2-year limited warranty per listing.",
        "At $34.99 with a 2-year warranty, this is the value floor for a programmable full-size pot — and at 11 inches tall it fits under cabinets that reject taller machines. The Vortex showerhead is BLACK+DECKER's name for spreading water over the grounds rather than drilling one stream through them. The compromises are paper-filter running costs, no verified strength control, and budget-grade build. Keep the receipt; the warranty is part of why this pick makes sense.",
        "Pros - Cheapest programmable 12-cup pot here; 2-year warranty - Short 11 in height fits under more cabinets - 24-hour timer, Sneak-A-Cup pause, 2-hour auto shutoff",
        "Cons - Paper filters required (ongoing cost, small) - No verified brew-strength control - Basic build quality at this price",
        "Who it's for: the tightest budgets and low cabinets. Who it's not for: anyone who wants permanent-filter savings or Bold mode.",
        "8. OXO Brew Pour-Over Coffee Maker with Water Tank — cheapest good cup. ",
        "Price check: $19.97 on Amazon US as of 28 December 2026, 3:43 AM ET (The Home Coffee Bar; also $19.97 checked 23 December 2026). ASIN/model: model numbers reported include 8726100 and 11180100UK across listings — verify listing/manual for the exact US listing. Capacity: up to 12 oz per brew (tank markings to 12 oz); brews into your mug. Brew strength: controlled by your coffee dose and grind, not a setting. Controls: none — manual. The auto-drip water tank meters flow through small holes so you pour once and walk away. Dimensions: about 5.25 × 5.25 × 5.25 in per listing. Materials: polypropylene body per listing data. Filter/care: #2 cone paper filters; 10 OXO filters included; lid doubles as a drip tray; dishwasher safe per listing data.",
        "Pour-over has a reputation for fussiness, and the OXO removes the fussiest part: the pouring technique. You fill the tank, and it drips at a steady rate over the grounds, so any kettle works — no gooseneck required. At $19.97 it is the cheapest pick here by a wide margin, stores in a drawer, and has no heating element, pump, or electronics to fail. The catch is that it does not heat water, makes one mug at a time, and needs paper filters. If you already own a kettle and drink one or two cups, this may be the best budget coffee maker under $100 for you, full stop — and it leaves most of the $100 for better beans.",
        "For a two-to-three-mug pour-over batch, the Chemex Classic 6-Cup (CM-6A) is the classic alternative: 30 fl oz of borosilicate glass with a wood collar, using thick Chemex bonded filters (sold separately). It was $49.50 at the maker's own store on 15 December 2026 (Amazon figures around $47 were reported earlier in December). It needs a kettle and a slower, circular pour, and its filters are proprietary — budget for them.",
        "Pros - $19.97; no electronics to fail; drawer-sized - Tank meters the flow — no gooseneck kettle or technique needed - Lid becomes a drip tray; filters included to start",
        "Cons - Needs a separate kettle; one mug at a time - Paper-filter running cost - No timer, no warming, no automation",
        "Who it's for: one-cup drinkers who own a kettle and care about cost per cup. Who it's not for: households, timer lovers, or anyone without a kettle.",
        "---"
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71io+Gh4ApL._AC_SL800_.jpg",
        "alt": "Cuisinart Coffee Maker, Programmable, Stainless Steel, 14-Cup Glass Carafe",
        "caption": "Pictured: Cuisinart PerfecTemp DCC-3200 coffee maker."
      }
    },
    {
      "id": "drip-vs-pour-over-vs-single-serve-under-100",
      "eyebrow": "Budget coffee",
      "title": "Drip vs pour-over vs single-serve under $100",
      "paragraphs": [
        "Drip is the default for a reason. Under $100 it buys the most capacity, a timer, and the lowest cost per cup, because ground coffee and paper or permanent filters are cheap. Its weaknesses are footprint (most full-size machines are 9–12 inches wide and 14 inches tall), glass carafes on warming plates that stale coffee, and brew temperatures that makers at this price rarely publish — none of the electric picks here publishes a verified brew temperature in the sources we checked, so we do not claim one. Choose drip if two or more people drink coffee, or if wake-up-to-coffee matters.",
        "Single-serve buys convenience and a tiny footprint at the highest cost per cup. The Keurig K-Mini at $63.20 is cheap to buy and expensive to feed if you use pods daily. The Hamilton Beach 2-Way is the budget-smart middle path: single mugs from grounds, no pods, but a wide body. Choose single-serve if you drink one cup, live in a small space, or need a travel mug filled fast — and price the pods for a year before you decide.",
        "Pour-over buys the best cup-per-dollar and the simplest hardware. The OXO dripper ($19.97) and Chemex 6-Cup ($49.50 at the maker store, 15 December 2026) have no electronics, so there is almost nothing to break, and you control dose, grind, and water. The costs are your time, a kettle you must own separately, and paper filters. Choose pour-over if you drink one or two cups, enjoy a small ritual, or want to spend the budget on beans instead of a machine.",
        "A hybrid note: several drip picks here (Ninja, Cuisinart, Braun) include a 1–4 cup small-batch setting. That setting typically slows water flow so a small amount of coffee still extracts properly. If you brew small batches often, treat that feature as essential, not optional — a full-size machine without it tends to make thin, under-extracted small pots."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71N2-+T50pL._AC_SL800_.jpg",
        "alt": "Hamilton Beach 2-Way Brewer Coffee Maker, Single-Serve and 12-Cup Pot, Black/Stainless Steel(49980A), Carafe",
        "caption": "Pictured: Hamilton Beach 2-Way programmable coffee maker."
      }
    },
    {
      "id": "the-under-50-tier-what-you-keep-what-you-lose",
      "eyebrow": "Budget coffee",
      "title": "The under-$50 tier: what you keep, what you lose",
      "paragraphs": [
        "Three picks here sit under $50 on their December 2026 checks: OXO pour-over ($19.97), BLACK+DECKER CM1160B-1 ($34.99), and Mr. Coffee 2176667 ($39.99). The Chemex 6-Cup ($49.50 maker-store) also fits. What you keep under $50 is surprising: a full 12-cup programmable pot with auto shutoff is available from two named brands, and the cheapest good single cup costs under $20.",
        "What you lose is refinement. No verified brew-strength control on the two cheap drip machines, no removable reservoir, paper filters instead of permanent ones on the BLACK+DECKER, and shorter or unstated warranties (the BLACK+DECKER's 2-year warranty is the exception). You also lose thermal carafes — but you lose those at $89.95 too; no pick in this guide has one. If your budget is truly $50, buy the Mr. Coffee or BLACK+DECKER for a household pot, or the OXO for one cup, and spend the remainder on fresh coffee. That will taste better than a $95 machine brewing stale beans."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/61UTFJux1pL._AC_SL800_.jpg",
        "alt": "Keurig K-Mini Single Serve K-Cup Pod Coffee Maker, 6 to 12oz Brew size, with Cord Storage, Perfect for Small Spaces, Black",
        "caption": "Pictured: Keurig K-Mini single-serve coffee maker."
      }
    },
    {
      "id": "cup-size-math-the-5-ounce-cup",
      "eyebrow": "Budget coffee",
      "title": "Cup-size math: the 5-ounce \"cup\"",
      "paragraphs": [
        "Coffee makers count a cup as about 5 fl oz. The listings here say so explicitly: Mr. Coffee states 12 cups = 60 fl oz with 1 cup ≈ 5 fl oz; Cuisinart's 14 cups = 70 fl oz; BLACK+DECKER notes a cup equals approximately 5 ounces; Chemex counts 5 oz per cup, so its 6-cup holds 30 oz.",
        "Translate before you buy: - 12-cup carafe (60 oz) ≈ 7–8 mugs of 8 oz, or about 5 travel mugs of 12 oz. - 14-cup carafe (70 oz) ≈ 8–9 mugs of 8 oz, or about 6 travel mugs of 12 oz. - Chemex 6-cup (30 oz) ≈ 3–4 mugs of 8 oz — two to three generous morning mugs. - OXO pour-over (12 oz) = one large mug, exactly as stated in ounces. - Keurig K-Mini (6–12 oz) = one mug, sized by the water you add.",
        "Dosing follows the same math. A common starting ratio is about 1–2 tablespoons of ground coffee per 5–6 oz of water, adjusted to taste; for pour-over, many recipes use roughly 1 part coffee to 15–16 parts water by weight. If your coffee tastes weak, add coffee before you blame the machine; if bitter, check that you are not leaving it on a hot warming plate for an hour."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/51Pi-0c8ovL._AC_SL800_.jpg",
        "alt": "OXO Brew Single Serve Pour-Over Coffee Maker",
        "caption": "Pictured: OXO Brew single-serve pour-over coffee maker."
      }
    },
    {
      "id": "sizing-and-counter-space",
      "eyebrow": "Budget coffee",
      "title": "Sizing and counter space",
      "paragraphs": [
        "Measure three numbers before ordering: width, depth, and height plus lid clearance. Most drip machines open from the top, so a 14-inch machine under an 18-inch cabinet gap may still be awkward to fill. The picks here span a wide range: - Narrowest: Keurig K-Mini, 4.5 in wide. - Narrow full pot: Braun KF7150BK, about 7.9 × 7.9 in footprint, 14.2 in tall. - Shortest full pot: BLACK+DECKER CM1160B-1, 11.0 in tall. - Widest: Hamilton Beach 2-Way, 12.2 in wide. - Drawer storage: OXO pour-over, about 5.25 in cube.",
        "Also plan where the machine sits relative to the sink and outlet. A removable reservoir (Ninja CE251) forgives a spot far from the sink; fixed-reservoir machines (Cuisinart, Mr. Coffee, BLACK+DECKER) are easier to fill if you can slide them forward or they live near the sink. Cord storage, listed on the K-Mini and Braun, matters more than it sounds in a small kitchen."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/61Rdl5C2AHL._AC_SL800_.jpg",
        "alt": "BLACK+DECKER 12-Cup Drip Coffee Maker with Vortex Brewing",
        "caption": "Pictured: BLACK+DECKER 12-cup programmable coffee maker."
      }
    },
    {
      "id": "controls-and-programmable-features-worth-paying-for",
      "eyebrow": "Budget coffee",
      "title": "Controls and programmable features worth paying for",
      "paragraphs": [
        "Under $100, the useful controls are boring and practical. A 24-hour delay timer (Ninja, Cuisinart, Braun, Hamilton Beach, Mr. Coffee, BLACK+DECKER) is the feature owners use daily. Auto shutoff is a safety feature as much as a convenience: 90 seconds on the K-Mini, 2 hours on the BLACK+DECKER, up to 4 hours adjustable on the Cuisinart and Ninja warming plates. Brew pause (Grab-a-Cup, Sneak-A-Cup, Brew Pause, anti-drip) lets you pour mid-brew; respect its limit — pausing too long can overflow the basket. Strength control (Classic/Rich, Regular/Bold) changes extraction by slowing flow; it is worth having if household members disagree on strength. Small-batch mode matters if you brew 1–4 cups often.",
        "Features to ignore at this price: app control, built-in grinders (at under $100 they compromise both jobs), and milk frothers. If a listing promises everything for $60, check the model number and seller carefully."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/81+HcYgDo1L._AC_SL800_.jpg",
        "alt": "Ninja Fresh Brew Coffee Maker, 12 Cup Glass Carafe, Stainless Steel, CE251",
        "caption": "Pictured: Ninja CE251 12-cup programmable coffee brewer."
      }
    },
    {
      "id": "materials-and-carafe-types",
      "eyebrow": "Budget coffee",
      "title": "Materials and carafe types",
      "paragraphs": [
        "Every electric pick here uses a glass carafe on a warming plate. Glass is easy to clean, lets you see the coffee level, and keeps the price down — but it breaks, and the hot plate slowly cooks coffee. If your pot sits for more than about an hour, pour it into an insulated travel mug or thermal carafe (sold separately) and switch the machine off. No pick under $100 in this guide includes a thermal carafe; that feature generally starts above this ceiling.",
        "Bodies are mostly plastic with stainless-steel accents (Braun and Cuisinart state stainless elements; Ninja lists glass/plastic; K-Mini is plastic). The pour-over picks avoid hot plastic in the brew path: the Chemex is borosilicate glass with a wood collar, and the OXO dripper is polypropylene. Filters divide into permanent (Ninja, Cuisinart gold-tone, Braun gold-tone, Hamilton Beach mesh) and paper (#4 cone for several drip machines, #2 cone for OXO, proprietary bonded for Chemex). Permanent filters save money and let more oils through; paper gives a cleaner cup and easier cleanup. Several machines accept both — never stack a paper filter inside a permanent one."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71io+Gh4ApL._AC_SL800_.jpg",
        "alt": "Cuisinart Coffee Maker, Programmable, Stainless Steel, 14-Cup Glass Carafe",
        "caption": "Pictured: Cuisinart PerfecTemp DCC-3200 coffee maker."
      }
    },
    {
      "id": "cleaning-and-descaling",
      "eyebrow": "Budget coffee",
      "title": "Cleaning and descaling",
      "paragraphs": [
        "Budget machines die from scale and neglect more than from brewing. Rinse the carafe and basket daily; wash removable parts as the manual directs (dishwasher rules differ: Cuisinart carafe/lid top-rack per listing summaries, BLACK+DECKER carafe dishwasher-safe per listing, K-Mini not dishwasher safe, Mr. Coffee item not dishwasher safe per listing summaries — verify your manual). Empty and dry the reservoir if the machine will sit unused.",
        "Descale on the maker's schedule, sooner with hard water. The Cuisinart has a self-clean alert and its manual route is a vinegar-and-water cycle (commonly one-third white vinegar to two-thirds water — follow your manual exactly). Braun lets you set descaling to water hardness. The Ninja has a clean setting per listing summaries. Keurig-style machines need needle and reservoir cleaning per the manual. Charcoal water filters (Cuisinart, Braun) need periodic replacement; a clogged charcoal filter can slow brewing. If brew time stretches or the machine gets loud, descale before assuming it is broken."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71N2-+T50pL._AC_SL800_.jpg",
        "alt": "Hamilton Beach 2-Way Brewer Coffee Maker, Single-Serve and 12-Cup Pot, Black/Stainless Steel(49980A), Carafe",
        "caption": "Pictured: Hamilton Beach 2-Way programmable coffee maker."
      }
    },
    {
      "id": "safety",
      "eyebrow": "Budget coffee",
      "title": "Safety",
      "paragraphs": [
        "Use auto shutoff; do not defeat it. Keep the warming plate clear of paper filters and cloths. Let glass carafes cool before washing, and do not put a hot carafe on a cold or wet surface. Fill reservoirs only to the marked line — overfilling is a common cause of leaks and weak coffee. Keep cords away from the sink and stove, and unplug before deep cleaning. For pour-over, remember the Chemex collar is the handle; the glass itself gets hot, and a kettle of boiling water deserves the same respect as a stove. Check that your outlet and voltage match the listing (these are US 110–120 V machines)."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/61UTFJux1pL._AC_SL800_.jpg",
        "alt": "Keurig K-Mini Single Serve K-Cup Pod Coffee Maker, 6 to 12oz Brew size, with Cord Storage, Perfect for Small Spaces, Black",
        "caption": "Pictured: Keurig K-Mini single-serve coffee maker."
      }
    },
    {
      "id": "common-mistakes-budget-buyers-make",
      "eyebrow": "Budget coffee",
      "title": "Common mistakes budget buyers make",
      "bullets": [
        "Trusting the cup count. Twelve \"cups\" is 60 oz, not twelve mugs. Do the 5-ounce math first.",
        "Buying the photo, not the model number. Braun BrewSense siblings and Mr. Coffee 12-cup variants look alike and differ in features. Match the exact model (CE251, DCC-3200, KF7150BK, 49980RG, 2176667, CM1160B-1) on the listing.",
        "Ignoring running costs. Pods, proprietary Chemex filters, charcoal filters, and paper filters add up. The cheapest machine is not always the cheapest coffee.",
        "Forgetting the kettle. Pour-over picks do not heat water. The OXO adjustable kettle alone was $119.97 in December 2026 — over this guide's ceiling — so use a kettle you own or a basic one.",
        "Measuring only the footprint. Height plus lid clearance decides whether the machine can live under your cabinets.",
        "Leaving coffee on the hot plate. An hour on a warming plate does more damage than a budget heating element.",
        "Assuming a price is permanent. The Cuisinart swung from $56.95 to $97.36 within December 2026. Date-check, and wait for sales on volatile models.",
        "Skipping descaling. Slow, loud, or weak brewing is often scale, not a dead machine."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/51Pi-0c8ovL._AC_SL800_.jpg",
        "alt": "OXO Brew Single Serve Pour-Over Coffee Maker",
        "caption": "Pictured: OXO Brew single-serve pour-over coffee maker."
      }
    },
    {
      "id": "comparison-table-data",
      "eyebrow": "Budget coffee",
      "title": "Comparison table data",
      "paragraphs": [
        "ASINs verified in sources: Ninja CE251 B07S98411N; Cuisinart DCC-3200 B00MVWGQX0; Braun KF7150BK B01EA5ZHIA (verify); Hamilton Beach 49980RG B00EI7DPPI; Mr. Coffee 2176667 B089DWFP9L; BLACK+DECKER CM1160B-1 B01GJOMWVA. Keurig K-Mini US ASIN and OXO pour-over US ASIN: not stated in verified sources — verify listing/manual. Chemex CM-6A ASIN B0000YWF5E was reported in November 2026 tracker reads; verify before use."
      ],
      "table": {
        "caption": "Comparison at a glance — prices checked 28 December 2026, confirm on Amazon",
        "columns": [
          "Model",
          "Type",
          "Capacity",
          "Strength",
          "Timer",
          "Carafe / vessel",
          "Dimensions (in)",
          "Filter",
          "Dated price"
        ],
        "rows": [
          [
            "Ninja CE251",
            "Drip",
            "12 cup / 60 oz",
            "Classic, Rich; small batch 1–4",
            "24 h delay",
            "Glass, warming plate",
            "~9.9 W × 10.5 D × 14.6 H",
            "Permanent incl.; #4 paper",
            "$86.99, 28 Dec 2026"
          ],
          [
            "Cuisinart DCC-3200",
            "Drip",
            "14 cup / 70 oz",
            "Regular, Bold; 1–4 cup",
            "24 h auto-on",
            "Glass, adj. plate",
            "9 W × 7.75 D × 14 H",
            "Gold-tone + charcoal incl.",
            "$89.95, 28 Dec 2026"
          ],
          [
            "Braun KF7150BK",
            "Drip",
            "12 cup",
            "Regular, Bold; 1–4 cup",
            "24 h",
            "Glass",
            "7.9 W × 7.9 D × 14.2 H",
            "Gold-tone + charcoal incl.",
            "$76.46, 3 Dec 2026"
          ],
          [
            "Hamilton Beach 49980RG",
            "Drip + single grounds",
            "12 cup + 14 oz single",
            "Regular, Bold",
            "24 h",
            "Glass carafe",
            "12.2 W × 11.1 D × 13.9 H",
            "Mesh scoop; reusable",
            "$88.95, 28 Dec 2026"
          ],
          [
            "Keurig K-Mini",
            "Single-serve pod",
            "6–12 oz",
            "None",
            "No (auto-off ~90 s)",
            "None (mug)",
            "4.5 W × 11.3 D × 12.1 H",
            "K-Cup; reusable optional",
            "$63.20, 27 Dec 2026"
          ],
          [
            "Mr. Coffee 2176667",
            "Drip",
            "12 cup / 60 oz",
            "Not stated — verify",
            "Brew Later timer",
            "Glass, warming plate",
            "~13.07 W × 8.74 D × 13.7 H",
            "Basket; #4 noted",
            "$39.99, 26–27 Dec 2026"
          ],
          [
            "BLACK+DECKER CM1160B-1",
            "Drip",
            "12 cup",
            "Not stated — verify",
            "24 h auto brew",
            "Glass Duralife",
            "12.3 W × 8.3 D × 11.0 H",
            "Paper required",
            "$34.99, 27 Dec 2026"
          ],
          [
            "OXO Brew Pour-Over",
            "Manual pour-over",
            "Up to 12 oz",
            "By dose/grind",
            "No",
            "Your mug",
            "~5.25 cube",
            "#2 cone; 10 incl.",
            "$19.97, 28 Dec 2026"
          ]
        ]
      },
      "image": {
        "src": "https://m.media-amazon.com/images/I/61Rdl5C2AHL._AC_SL800_.jpg",
        "alt": "BLACK+DECKER 12-Cup Drip Coffee Maker with Vortex Brewing",
        "caption": "Pictured: BLACK+DECKER 12-cup programmable coffee maker."
      }
    }
  ],
  "faqs": [
    {
      "question": "2. Is a $35 coffee maker any good?",
      "answer": "It can be, for the basics. The BLACK+DECKER CM1160B-1 ($34.99, 27 December 2026) and Mr. Coffee 2176667 ($39.99, 26–27 December 2026) are full 12-cup programmable machines with auto shutoff. You give up strength control and refinement, not the ability to brew a timed pot. Fresh coffee and clean equipment matter more than the last $50 of machine."
    },
    {
      "question": "3. How many real mugs is a 12-cup coffee maker?",
      "answer": "About seven or eight 8 oz mugs. Makers count a cup as roughly 5 fl oz, so 12 cups = 60 fl oz. A 14-cup Cuisinart (70 oz) makes about eight or nine mugs. Always convert ounces, not \"cups.\""
    },
    {
      "question": "4. Drip or single-serve: which is cheaper over a year?",
      "answer": "Drip, by a wide margin, because ground coffee costs far less per cup than pods. A pod machine like the K-Mini is cheap to buy ($63.20) but pods dominate the yearly cost. The Hamilton Beach 2-Way splits the difference: single mugs from grounds, no pods."
    },
    {
      "question": "5. What is the best pour-over coffee maker under $100?",
      "answer": "For one cup, the OXO Brew Pour-Over with Water Tank ($19.97, 28 December 2026) — its tank meters the flow, so no gooseneck kettle or technique is needed. For two to three mugs, the Chemex Classic 6-Cup ($49.50 at the maker store, 15 December 2026) brews 30 oz through thick bonded filters (sold separately). Both need a kettle you own separately."
    },
    {
      "question": "6. Do any coffee makers under $100 have a thermal carafe?",
      "answer": "None of the picks verified for this guide does; all electric picks use glass carafes on warming plates. If coffee sits for over an hour, decant it into an insulated mug or thermal carafe and switch the machine off. Thermal-carafe drip makers generally start above $100."
    },
    {
      "question": "7. What does a 1–4 cup or small-batch setting do?",
      "answer": "It slows water flow so a small amount of coffee extracts properly instead of tasting thin. The Ninja, Cuisinart, and Braun picks include it. If you often brew one or two mugs in a full-size machine, prioritize this feature."
    },
    {
      "question": "8. How often should I descale a budget coffee maker?",
      "answer": "Follow the manual; hard-water homes need it more often. Signs you are overdue: slower brewing, louder operation, weaker or off-tasting coffee. The Cuisinart alerts you with a clean light; Braun adjusts to water hardness; others rely on a calendar. Vinegar-and-water cycles are common — use the ratio your manual states."
    },
    {
      "question": "9. Will a 12-cup machine fit under my cabinets?",
      "answer": "Check height plus lid clearance. The BLACK+DECKER is 11.0 in tall; the Braun 14.2 in; the Ninja about 14.6 in. Width matters too: the Braun is about 7.9 in square, the Hamilton Beach 2-Way 12.2 in wide, the K-Mini only 4.5 in wide. Measure before ordering."
    },
    {
      "question": "10. Why do prices in this guide have dates?",
      "answer": "Because Amazon prices in this category move constantly. In December 2026 alone, the Cuisinart DCC-3200 was reported at $56.95, $89.95, and $97.36 on different days, and the Ninja CE251 between $69.99 and $89.99. A dated check is honest; an undated price pretends to be permanent. Confirm the live price, seller, and exact model number before you buy, and if a pick is over $100, it no longer meets this guide's ceiling."
    }
  ]
}),
{
  "slug": "best-cold-brew-coffee-makers",
  "title": "Best Cold Brew Coffee Makers of 2027: Concentrate, Fridge-Door and Big-Batch Picks",
  "category": "coffee-makers",
  "eyebrow": "Cold brew guide · concentrate, pitchers and big batches",
  "description": "Compare 6 cold brew coffee makers for US kitchens in 2027 by finished yield, not box size: OXO concentrate, Takeya fridge-door pitcher, Toddy big batch, Hario and Primula glass, and a 64 oz mason jar — with ratio maths and a 7 day storage rule.",
  "image": "https://m.media-amazon.com/images/I/41oVcckWTQL._AC_SL1500_.jpg",
  "imageAlt": "OXO Good Grips Cold Brew Coffee Maker, the best overall concentrate pick with glass carafe",
  "updated": "December 29, 2026",
  "updatedIso": "2026-12-29",
  "readTime": "18 min read",
  "verdict": "For most kitchens, the OXO Good Grips is the best cold brew maker: concentrate, even saturation and clean draining into a glass carafe. On a budget, the Takeya Deluxe 1 Quart is the fridge-door pitcher to start with. For the biggest batch, the Toddy Home system still sets the standard.",
  "verdictReason": "We judged these makers by finished yield, not the largest number on the box: OXO states 24–28 oz of concentrate from 40 oz of water, Toddy about 40 oz from 64 oz, while pitcher capacities shrink once filters and grounds are counted. Specs were checked against maker pages, manuals and listings on 29 December 2026; conflicts are printed, maker claims are labelled, and prices are dated checks. Confirm the exact model and live Amazon price before ordering.",
  "intro": [
    "The best cold brew coffee maker for most US kitchens in 2027 is the OXO Good Grips Cold Brew Coffee Maker (1272880).",
    "It brews concentrate, drains cleanly into a glass carafe, and OXO states a yield of 24–28 oz from 40 oz of water.",
    "On a budget, start with the Takeya Deluxe 1 Quart (10310).",
    "It is a shatter-resistant Tritan pitcher that brews, stores and pours in one vessel, sized for a fridge door.",
    "For the biggest batch, the Toddy Home Cold Brew System (THM) is the classic.",
    "Toddy's manual uses 12 oz of coffee and 8 cups of water for about 40 oz of concentrate.",
    "We have not lab-tested these makers, and we do not claim hands-on testing.",
    "Every specification below is traced to a maker page, manual or listing checked in December 2026, and conflicts are printed, not smoothed over.",
    "Prices mentioned are dated December 2026 checks. Confirm the live Amazon price and exact model before ordering."
  ],
  "picks": [
    {
      "productId": "oxo-cold-brew-32",
      "award": "Best overall cold brew concentrate maker",
      "reason": "Rainmaker even saturation, brew-release drain into a borosilicate carafe, 24–28 oz concentrate from 40 oz water per OXO.",
      "watchout": "14.7 in tall assembled; hand-wash parts other than the carafe; uses 10 oz of coffee per batch."
    },
    {
      "productId": "takeya-deluxe-1qt",
      "award": "Best budget fridge-door pitcher",
      "reason": "Brew, store and pour in one shatter-resistant Tritan pitcher with airtight lid and permanent fine-mesh filter.",
      "watchout": "Finished yield under 32 oz and not stated exactly; plastic body; dimension listings conflict — measure your shelf."
    },
    {
      "productId": "toddy-home-thm",
      "award": "Best big-batch concentrate system",
      "reason": "12 oz coffee plus 8 cups water for about 40 oz concentrate per manual; felt plus optional paper filtration since 1964.",
      "watchout": "Felt filters are consumables (up to 10 uses, 3 months); yield and height figures conflict between Toddy pages."
    },
    {
      "productId": "hario-mizudashi-1000",
      "award": "Best slim glass ready-to-pour pot",
      "reason": "1,000 ml ready-to-drink in heatproof borosilicate glass, slim fridge-door profile, about 8 hour steep.",
      "watchout": "Ready-to-drink, not concentrate; 11.57 in tall; dishwasher guidance conflicts — hand-wash recommended."
    },
    {
      "productId": "primula-burke-16qt",
      "award": "Best glass carafe on a budget",
      "reason": "1.6 quart borosilicate carafe, removable fine-mesh filter with removable bottom, shortest height here.",
      "watchout": "\"65% less acidic\" is unverified marketing; freshness claims conflict (7 vs 14 days); exact model code not stated."
    },
    {
      "productId": "county-line-64oz",
      "award": "Biggest glass batch, repairable parts",
      "reason": "64 oz wide-mouth mason jar, stainless mesh filter, flip-cap lid, replacement jars, lids and filters sold separately.",
      "watchout": "Soda lime glass — no warm or boiling water; heavy full; finished yield not quantified by maker."
    }
  ],
  "picksHeading": "6 cold brew makers matched to your routine",
  "picksIntro": "Decide concentrate versus ready-to-drink first, then check finished yield and fridge height. Prices move; confirm the live Amazon price and exact model before ordering.",
  "contentSections": [
    {
      "id": "how-we-chose-yield-first-then-fridge-fit",
      "eyebrow": "Cold brew makers",
      "title": "How we chose: yield first, then fridge fit",
      "paragraphs": [
        "Cold brew marketing hides the most important number: how much finished coffee you actually get.",
        "Water in is not coffee out. Grounds retain roughly twice their weight in liquid, so every batch yields less than you poured in.",
        "That is why this guide separates brew volume from finished volume for every pick.",
        "A 32 oz carafe, a 1 quart pitcher and a 64 oz jar are not comparable until you ask what lands in the glass.",
        "The second check is fridge fit, in inches, not adjectives.",
        "\"Door friendly\" means nothing if your door shelf is 9 inches tall and the pitcher is 9.5 inches.",
        "Measure the shelf, then compare it with the heights in our table.",
        "The third check is filter economics: permanent mesh, felt discs that wear out, or optional paper.",
        "A cheap maker with consumable filters can cost more over a year than a pricier one with a steel mesh.",
        "Where a maker does not state a specification, we write \"not stated — verify listing/manual\" instead of guessing.",
        "Where two sources conflict, we print both figures and tell you which one we would measure against."
      ],
      "bullets": [
        "Concentrate makers: OXO and Toddy. You dilute before drinking, so one batch stretches further.",
        "Ready-to-drink pitchers: Takeya, Hario, Primula and County Line. Simpler, but the batch empties faster.",
        "Glass versus Tritan: glass is inert and clear; Tritan survives drops and crowded fridge doors.",
        "Filter type decides sediment, cleanup and running cost more than brand does.",
        "Height decides where it lives. Width decides whether the door closes."
      ],
      "image": {
        "src": "data:image/webp;base64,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",
        "alt": "Illustration of a person pouring cold brew concentrate over ice in a green home kitchen, fridge-door pitcher behind",
        "caption": "Illustration: pouring concentrate over ice — the weekly cold brew routine this guide is built around."
      },
      "links": [
        {
          "label": "How CounterCrave evaluates products",
          "href": "/methodology"
        },
        {
          "label": "Affiliate disclosure",
          "href": "/disclosure"
        },
        {
          "label": "Browse coffee makers",
          "href": "/categories/coffee-makers"
        }
      ]
    },
    {
      "id": "the-six-picks-at-a-glance",
      "eyebrow": "Cold brew makers",
      "title": "The six picks at a glance",
      "paragraphs": [
        "One more model deserves a facts-only mention without a buy button.",
        "The KitchenAid 38 oz Cold Brew Coffee Maker (KCM5912SX) dispenses concentrate from a built-in stainless tap inside the fridge.",
        "KitchenAid claims up to 38 oz of concentrate and about 19 servings, but we could not verify its exact dimensions in December 2026.",
        "It was observed at $119.99 at Best Buy in December 2026 checks, with other listings higher.",
        "If fridge-tap pouring is your priority and the premium is acceptable, verify the model code carefully: the smaller 28 oz KCM4212SX looks similar."
      ],
      "table": {
        "caption": "Six cold brew makers compared — water in versus finished coffee out, specs checked 29 December 2026, confirm exact model on Amazon",
        "columns": [
          "Maker",
          "Type",
          "Water in",
          "Finished out",
          "Height",
          "Filter",
          "Best for"
        ],
        "rows": [
          [
            "OXO Good Grips 1272880",
            "Drain-down concentrate",
            "40 oz",
            "24–28 oz concentrate (maker claim)",
            "14.7 in assembled",
            "Stainless mesh, optional paper",
            "Best overall concentrate"
          ],
          [
            "Takeya Deluxe 10310",
            "Fridge-door pitcher",
            "32 oz pitcher",
            "Less than 32 oz; exact yield not stated",
            "9.5 in per listing",
            "Permanent fine mesh",
            "Budget, one or two people"
          ],
          [
            "Toddy Home THM",
            "Felt-filter bucket",
            "64 oz (8 cups)",
            "About 40 oz concentrate per manual",
            "About 11.75–12.5 in (sources conflict)",
            "Felt disc + optional paper bags",
            "Biggest batch"
          ],
          [
            "Hario Mizudashi MCPN-14B",
            "Slim glass pot",
            "About 1,150 ml per manual",
            "1,000 ml ready-to-drink",
            "11.57 in",
            "Permanent polyester mesh",
            "Glass, ready-to-pour"
          ],
          [
            "Primula Burke Deluxe",
            "Glass carafe pitcher",
            "1.6 qt carafe",
            "Up to 51 oz claimed; verify",
            "7.68 in per listing table",
            "Removable fine mesh",
            "Glass on a budget"
          ],
          [
            "County Line Kitchen 64 oz",
            "Mason jar",
            "64 oz jar",
            "Well under 64 oz; not quantified by maker",
            "10.25 in",
            "Stainless mesh",
            "Large glass batch"
          ]
        ]
      },
      "image": {
        "src": "https://brewingcoffees.com/wp-content/uploads/2026/08/takeya-deluxe-cold-brew-maker-product-img.webp",
        "alt": "Takeya Deluxe Cold Brew Coffee Maker 1 quart Tritan pitcher",
        "caption": "Pictured: Takeya Deluxe 1 Quart — the budget fridge-door pitcher."
      }
    },
    {
      "id": "pick-by-pick-what-each-maker-really-gives-you",
      "eyebrow": "Cold brew makers",
      "title": "Pick by pick: what each maker really gives you",
      "paragraphs": [
        "OXO Good Grips Cold Brew Coffee Maker — best overall concentrate. ",
        "The OXO is the tidiest concentrate system here.",
        "Grounds steep in the upper container, then a brew-release switch drains the concentrate through an ultra-fine stainless mesh into a borosilicate glass carafe.",
        "OXO's recipe is 10 oz (284 g) of coarse coffee with 40 oz (1,200 ml) of water, steeped 12–24 hours.",
        "The stated yield is 24–28 oz of concentrate, or about 12–14 drinks after dilution.",
        "The Rainmaker top is a perforated lid that showers water evenly over the grounds.",
        "Even saturation matters because dry pockets never extract, and uneven wetting is a common cause of weak, sour cold brew.",
        "Assembled, the unit measures about 9.5 x 9.5 x 14.7 inches, so it brews on the counter, not in the fridge.",
        "The carafe then goes to the fridge with a silicone-sealed stopper that doubles as a 2 oz measure.",
        "Care is split: the glass carafe is dishwasher safe, while OXO guidance says hand-wash the other parts, whatever blanket listing copy claims.",
        "Optional paper filters add a second filtration layer for a cleaner cup; replacement pack details were not confirmed in our December 2026 checks.",
        "Who it suits: daily cold brew drinkers who want concentrate, clean draining and no straining stage. Who should skip it: anyone short on counter height, or who wants ready-to-drink coffee with zero dilution maths.",
        "It was listed at $59.99 in December 2026 maker and retailer checks, with some Amazon checks lower. Confirm ASIN B00JVSVM36 and the live price before ordering.",
        "Takeya Deluxe 1 Quart — best budget fridge-door pitcher. ",
        "The Takeya is the simplest good answer in this guide.",
        "Grounds go in a permanent fine-mesh filter that screws into the lid, water goes in the pitcher, and the whole thing steeps in the fridge.",
        "When it is done, you lift the filter out and pour from the same vessel you brewed in.",
        "The pitcher is BPA-free Eastman Tritan, which Takeya describes as shatterproof and stain and odor resistant.",
        "The lid is airtight and leakproof by design, with a silicone grip handle.",
        "Amazon's product information lists 5 x 7.5 x 9.5 inches; another listing summary gives 4.10 x 6.10 x 9.25 inches, so measure your door shelf against the taller figure.",
        "Capacity is 1 quart (32 oz), which Takeya puts at about 4 servings.",
        "Finished volume will be less once the filter and grounds displacement are counted, and Takeya does not state an exact yield — not stated, verify listing/manual.",
        "Steep guidance in secondary sources is about 12–24 hours refrigerated, with roughly 1¼ cups of coarse grounds for a full pitcher.",
        "Filter mesh material, micron rating and replacement filter availability are not stated in the sources we read.",
        "Who it suits: one or two people, small fridges, and anyone who wants the cheapest route to a weekly routine. Who should skip it: glass-only households, and heavy drinkers who will empty 32 oz in two days.",
        "It was listed at $24.99 in December 2026 checks. Confirm ASIN B00FFLY64U, model 10310, and the live price, because a 2 quart version shares the same name.",
        "Toddy Home Cold Brew System — best big batch, since 1964. ",
        "The Toddy is the original home cold brew system, and its manual is refreshingly specific.",
        "Use 12 oz (340 g) of coarse coffee and 8 cups (64 fl oz) of water, steep 8–24 hours at room temperature, then pull the stopper.",
        "Concentrate drains through a felt filter into a glass decanter. The manual puts the yield at about 40 fl oz.",
        "Other Toddy pages say 36–38 oz, and a spec sheet names 48 oz as a maximum, so treat 40 oz as the working figure and expect variation.",
        "Dilution starts at 1 part concentrate to 2 parts water or milk, per the manual.",
        "The box includes the brewing container, lid, handle, glass decanter with lid, two reusable felt filters, a silicone stopper and three paper filter bags.",
        "Two methods are documented: dual filtration with a paper bag over the felt for easy cleanup, or the classic 1964 felt-only method, where you must not stir.",
        "Felt filters are consumables with a stated life: up to 10 uses, discard after 3 months, rinse without soap, and store damp in a resealable bag in the freezer per the manual.",
        "Dimensions conflict between sources — about 11.75 inches tall on the store page, up to 12.5 inches elsewhere — so plan counter space, not fridge-door space.",
        "Materials per the manual: HDPE container, glass decanter, silicone stopper and polyester felt, made in Loveland, Colorado.",
        "Who it suits: households that drink cold brew daily and want one weekly batch with the cleanest filtration. Who should skip it: anyone who hates consumable filters, or who has no counter room for a day-long steep.",
        "It was listed at $49.00 in December 2026 checks. Confirm ASIN B0006H0JVW and that the listing is the home model, not Toddy's commercial brewer.",
        "Hario Mizudashi 1,000 ml — best slim glass pot. ",
        "The Hario is the ready-to-drink glass option with the slimmest profile here.",
        "It measures about 5.43 x 3.7 x 11.57 inches, so it slides into a fridge door if your shelf clears the height.",
        "The pot is heatproof borosilicate glass, made in Japan, with a polypropylene lid and handle band, a polyester mesh basket and a silicone seal.",
        "Hario's method uses about 80 g of coffee and roughly 1,150 ml of water for 1,000 ml of brewed coffee.",
        "Steep time is about 8 hours refrigerated, shorter than the 12–24 hour norm, and Hario's grind guidance runs medium-fine to medium-coarse.",
        "That combination brews ready-to-drink strength, not concentrate, so there is no dilution step and no stretching a batch across a week.",
        "Care guidance conflicts: Hario specifications describe dishwasher and hot-water safety, while an Amazon table says dishwasher: no.",
        "We recommend hand-washing the glass and mesh, and never using it on a stovetop, in an oven or in a microwave.",
        "Replacement mesh basket availability and storage-life guidance are not stated — verify listing/manual.",
        "Who it suits: glass lovers who pour straight over ice and value a slim, elegant pot. Who should skip it: concentrate drinkers, clumsy kitchens, and anyone whose fridge shelf is under 11.6 inches.",
        "It was listed at $25.50 on Hario USA in December 2026 checks. Confirm ASIN B001VPXEBU and model MCPN-14B, because a 600 ml version shares the Mizudashi name.",
        "Primula Burke Deluxe 1.6 Quart — glass carafe on a budget. ",
        "The Primula Burke gives you a borosilicate glass carafe and a removable fine-mesh filter for pitcher money.",
        "Capacity is 1.6 quarts, which Primula puts at up to 6 cups or 51 oz; one snippet says 52 oz, so treat the last ounce as marketing.",
        "The filter holds up to 16 tablespoons of coffee by Primula's claim, and its removable bottom makes cleaning easier than most mesh baskets.",
        "A silicone top gasket aims for drip-proof pouring, and the plastic caging is described as BPA-free with a comfort grip handle.",
        "Listing dimensions are about 6.88 x 4.73 x 7.68 inches, the shortest here, which helps in low fridge shelves.",
        "Primula's instructions call for about 24 hours of steeping in cold or room-temperature water.",
        "Two maker claims need labels, not repetition: \"65% less acidic\" is unverified marketing, and freshness claims run from 7 to 14 days depending on the page.",
        "Our storage section below explains why we recommend a shorter, safer window than either figure.",
        "Exact model code, dose in grams and which parts are dishwasher safe are not stated clearly — verify listing/manual.",
        "Who it suits: budget glass buyers who want a bigger ready-to-drink batch than the Takeya. Who should skip it: anyone who needs a sealed, leakproof pitcher for a crowded fridge door.",
        "No December 2026 price was verified in our checks, so check the live price for ASIN B0711WZ7S7 (black) before comparing it with the Takeya.",
        "County Line Kitchen 64 oz Mason Jar — biggest glass batch. ",
        "The County Line is a 64 oz wide-mouth mason jar with a stainless steel mesh filter and a flip-cap lid.",
        "It is the largest vessel here, and the wide mouth makes filling and hand-washing genuinely easy.",
        "The glass is heavy-duty soda lime, not borosilicate, and the instructions warn never to add warm or boiling water.",
        "That rules out hot-bloom shortcuts and means thermal shock is a real breakage risk.",
        "Dimensions are about 6.25 x 4.25 x 10.25 inches and it weighs about 1.13 kg empty, so a full jar is a two-handed lift.",
        "Finished volume is well under 64 oz once the filter and grounds are counted, and the maker does not quantify it in sources we read.",
        "Brew time, dose and mesh micron rating are likewise not stated — verify listing/manual, and start from the ratio section below.",
        "The lid seals for fridge storage and pours through the flip cap, but treat \"leak-proof\" as leak resistant if the jar is shaken hard.",
        "Replacement filters, jars and lids are sold separately, and the lid fits a second wide-mouth jar, which makes the system repairable.",
        "Ignore listing errors that call this manual jar \"800 watts\" — it uses no electricity at all.",
        "Who it suits: households that drink a lot of cold brew and want glass, capacity and replaceable parts. Who should skip it: small fridges, anyone who cannot lift a full half-gallon jar, and hot-water shortcut fans.",
        "It was observed at $29.99 on Amazon in late December 2026 checks for one color variant. Confirm ASIN B07VJJJ764 matches the gray variant and check the live price."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/41oVcckWTQL._AC_SL1500_.jpg",
        "alt": "OXO Good Grips Cold Brew Coffee Maker with glass carafe",
        "caption": "Pictured: OXO Good Grips Cold Brew Coffee Maker — best overall concentrate pick."
      }
    },
    {
      "id": "concentrate-versus-ready-to-drink-the-ratio-maths",
      "eyebrow": "Cold brew makers",
      "title": "Concentrate versus ready-to-drink: the ratio maths",
      "paragraphs": [
        "This is the decision that decides everything else, so do the maths before the shopping.",
        "Concentrate is brewed strong and diluted. Ready-to-drink is brewed at serving strength and poured over ice.",
        "National Coffee Association guidance puts concentrate at roughly 1:4 to 1:5 coffee to water by weight, coarse like rock salt, steeped about 12 hours.",
        "OXO's recipe, 284 g to 1,200 ml, is about 1:4.2. Toddy's, 340 g to 1.9 litres, is about 1:5.6 by the manual's own 1 g to 5.5 ml.",
        "Ready-to-drink pitchers like the Hario use far less coffee per litre, which is why they taste complete straight from the fridge.",
        "Neither is stronger in the glass. Dilution decides that, which is exactly the flexibility concentrate buyers are paying for.",
        "Grounds retain roughly twice their weight in liquid, so yield loss is physics, not a defect.",
        "A 340 g Toddy dose holding back about 680 ml is most of the gap between 64 oz in and about 40 oz out.",
        "Judge every maker by finished ounces per batch and per dollar, not by the number printed largest on the box."
      ],
      "bullets": [
        "Want lattes, americanos and iced coffee from one batch? Concentrate.",
        "Want to pour and go, same drink every morning? Ready-to-drink.",
        "Short on fridge space? Concentrate stores more drinks per inch.",
        "Short on patience for maths? Ready-to-drink removes a daily decision.",
        "Brewing for a household with different tastes? Concentrate lets each person dilute differently."
      ],
      "image": {
        "src": "https://berksbeans.com/wp-content/uploads/2025/11/IMG_3475.jpeg",
        "alt": "Toddy Home Cold Brew System brewing container and glass decanter",
        "caption": "Pictured: Toddy Home Cold Brew System — the big-batch classic since 1964."
      }
    },
    {
      "id": "grind-steep-time-caffeine-and-acidity-what-evidence-says",
      "eyebrow": "Cold brew makers",
      "title": "Grind, steep time, caffeine and acidity — what evidence says",
      "paragraphs": [
        "Cold brew is forgiving, but grind and time still decide whether it tastes sweet or sour.",
        "Most makers here want a coarse grind, close to French press or rock salt, so the long steep does not over-extract into bitterness.",
        "Fine grounds also clog mesh filters and leave silt that no amount of careful pouring fully removes.",
        "The Hario is the exception, with medium-fine guidance matched to its shorter 8 hour steep.",
        "Steep windows cluster at 12–24 hours for concentrate and about 8–24 hours for pitchers, depending on the maker.",
        "Longer is stronger and easier to fix with dilution; too short is weak and sour in a way dilution cannot rescue.",
        "On caffeine, a 2017 Scientific Reports study compared cold and hot brewing at the same ratio.",
        "Coarse-grind cold brew measured more caffeine than hot in that study, while the medium-grind gap was not significant.",
        "Caffeine also levelled off after about 6–7 hours in that study, though flavour was not measured, so do not claim a 7 hour steep tastes the same.",
        "The honest summary: dose and dilution decide your caffeine far more than the word \"cold\" does.",
        "On acidity, a 2018 study found pH was comparable between hot and cold brew, while total titratable acidity was higher in hot brew.",
        "No study we found tested stomach comfort, and percentage claims like \"65% less acidic\" are not supported by that research.",
        "If hot coffee bothers you, cold brew may feel gentler, but that is a personal trial, not a medical promise."
      ],
      "image": {
        "src": "https://brewingcoffees.com/wp-content/uploads/2026/08/hario-mizudashi-cold-brew-pot-product-img.webp",
        "alt": "Hario Mizudashi cold brew coffee pot 1000 ml glass",
        "caption": "Pictured: Hario Mizudashi 1,000 ml — slim glass, ready-to-pour."
      }
    },
    {
      "id": "fridge-fit-materials-filters-and-cleaning",
      "eyebrow": "Cold brew makers",
      "title": "Fridge fit, materials, filters and cleaning",
      "paragraphs": [
        "Measure first. Heights here run from 7.68 inches (Primula) to 14.7 inches assembled (OXO).",
        "Door shelves, shelf clearance and the swing of a full jar all matter more than capacity on paper.",
        "Glass is inert, clear and does not hold old coffee oils or smells between batches.",
        "Its costs are weight and breakage, and soda lime glass like the County Line jar also fears thermal shock.",
        "Tritan, as in the Takeya, trades a little clarity for shatter resistance in a crowded fridge.",
        "Filters decide your weekly friction. Stainless and polyester mesh are permanent but need rinsing before grounds harden.",
        "Toddy felt gives the cleanest cup and the only real consumable cost: discs last up to 10 uses or 3 months by the manual.",
        "Optional paper, on the OXO and Toddy, trades a small running cost for the least sediment.",
        "Cleaning rules that apply to every pick: rinse the filter immediately, wash with warm soapy water, and deep-clean mesh when oils build up.",
        "Dishwasher claims vary by part and by page, so follow the manual in your box rather than a listing headline.",
        "Check replacement part availability before buying any maker whose filter, lid or gasket you cannot replace."
      ],
      "image": {
        "src": "https://d3gqasl9vmjfd8.cloudfront.net/2faf87cb-18ca-4bf4-85e2-b9959ba2c3bc.jpg",
        "alt": "Primula Burke Deluxe Cold Brew Coffee Maker glass carafe",
        "caption": "Pictured: Primula Burke Deluxe — glass carafe on a budget (color variants differ; verify listing)."
      }
    },
    {
      "id": "storage-and-food-safety-the-7-day-rule-we-recommend",
      "eyebrow": "Cold brew makers",
      "title": "Storage and food safety: the 7 day rule we recommend",
      "paragraphs": [
        "Maker freshness claims cluster at two weeks. Food-safety guidance is shorter, and we side with the shorter number.",
        "No FDA or USDA home limit specific to cold brew was found in our December 2026 research, so we will not invent one.",
        "Retail food-code practice is the benchmark: Wisconsin guidance lets cafés hold cold brew at or below 41°F, date-marked, for a maximum of 7 days.",
        "Quality guidance from roasters and test kitchens lands in the same zone, roughly 5–10 days for flavour.",
        "Our recommendation: finish concentrate within 7 days, ready-to-drink within a few days, and anything with milk within 2–3 days.",
        "Keep the fridge at or below 40°F (4°C) and check it with a thermometer, per FDA storage guidance.",
        "Cold brew is low-acid and never heated, and studies found some pathogens can survive refrigerated in it even when they do not grow.",
        "That is why clean equipment, clean hands and prompt refrigeration matter more here than with hot coffee.",
        "Room-temperature steeping is explicitly allowed by Toddy and National Coffee Association guidance, so we do not call it forbidden.",
        "Steep covered in a clean vessel, refrigerate immediately after straining, and fridge-steep if your kitchen is hot or the steep is long.",
        "Discard any batch with mold, fuzzy growth or an off smell. Do not skim it and carry on."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/71mF0+FTWJL._AC_SL1500_.jpg",
        "alt": "County Line Kitchen 64 oz cold brew mason jar with flip-cap lid",
        "caption": "Pictured: County Line Kitchen 64 oz mason jar — the biggest glass batch here."
      },
      "links": [
        {
          "label": "Best small coffee maker",
          "href": "/guides/best-small-coffee-maker"
        },
        {
          "label": "Best budget coffee makers under $100",
          "href": "/guides/best-budget-coffee-makers-under-100"
        },
        {
          "label": "Best grind and brew coffee maker",
          "href": "/guides/best-grind-and-brew-coffee-maker"
        }
      ]
    },
    {
      "id": "who-each-pick-is-for-and-who-should-skip-it",
      "eyebrow": "Cold brew makers",
      "title": "Who each pick is for — and who should skip it",
      "paragraphs": [
        "If none of these fit, a plain mason jar and a strainer still make honest cold brew.",
        "You will double-strain and accept some sediment, but the coffee itself does not care what vessel it steeped in.",
        "Buy the maker when the weekly routine, not the recipe, is the thing you want to simplify."
      ],
      "bullets": [
        "OXO Good Grips: for concentrate drinkers who want clean draining and a glass carafe. Skip if counter height is tight.",
        "Takeya Deluxe: for budget, fridge-door, one-or-two-person routines. Skip if you want glass or big batches.",
        "Toddy Home: for the biggest weekly concentrate batch and cleanest filtration. Skip if consumable felt filters annoy you.",
        "Hario Mizudashi: for slim glass and ready-to-pour coffee. Skip if you want concentrate or fear breakage.",
        "Primula Burke: for a bigger glass batch on a budget. Skip if you need a leakproof seal.",
        "County Line Kitchen: for half-gallon glass batches and replaceable parts. Skip if lifting a full jar is a problem."
      ]
    }
  ],
  "criteria": [
    {
      "title": "Finished yield, not box size",
      "body": "Water in is not coffee out — grounds retain roughly twice their weight, so compare finished ounces per batch."
    },
    {
      "title": "Concentrate or ready-to-drink",
      "body": "Concentrate dilutes to taste and stores compactly; ready-to-drink pours straight over ice and empties faster."
    },
    {
      "title": "Fridge height in inches",
      "body": "Measure the shelf. Heights here run from 7.68 to 14.7 inches assembled, and adjectives do not close doors."
    },
    {
      "title": "Filter cost over a year",
      "body": "Permanent mesh costs nothing to run; Toddy felt discs wear out; optional paper trades cost for clarity."
    },
    {
      "title": "Glass versus Tritan",
      "body": "Glass is inert and clear; Tritan survives drops. Soda lime glass also fears thermal shock — no hot water."
    },
    {
      "title": "Storage honesty",
      "body": "Maker claims reach two weeks; retail food-code practice caps at 7 days. We recommend the shorter window."
    }
  ],
  "decisionRules": [
    "Daily concentrate, tidy draining: OXO Good Grips.",
    "Budget fridge-door routine for one or two: Takeya Deluxe 1 Quart.",
    "One big weekly batch, cleanest filtration: Toddy Home system.",
    "Slim glass, pour straight over ice: Hario Mizudashi 1,000 ml.",
    "Bigger glass batch, small budget: Primula Burke Deluxe.",
    "Half-gallon glass with replaceable parts: County Line Kitchen 64 oz.",
    "Measure your fridge shelf in inches before ordering any of them."
  ],
  "mistakes": [
    "Comparing pitcher capacity instead of finished yield.",
    "Buying a tall maker for a short fridge shelf.",
    "Using fine espresso grounds that clog mesh and turn bitter.",
    "Repeating \"65% less acidic\" or two-week freshness as fact.",
    "Adding warm water to soda lime glass for a hot-bloom shortcut.",
    "Confusing lookalike sizes: Takeya 1 vs 2 quart, Hario 600 vs 1,000 ml, KitchenAid 28 vs 38 oz."
  ],
  "faqs": [
    {
      "question": "### What is the best cold brew coffee maker in 2027?",
      "answer": "For most kitchens, the OXO Good Grips Cold Brew Coffee Maker, because it makes concentrate, saturates grounds evenly with its Rainmaker top, and drains cleanly into a glass carafe. On a budget, the Takeya Deluxe 1 Quart is the fridge-door pitcher we would start with, and the Toddy Home system makes the biggest batch."
    },
    {
      "question": "Is concentrate or ready-to-drink cold brew better?",
      "answer": "Neither is better in the glass, because dilution decides final strength. Concentrate stores more drinks in less fridge space and suits lattes and varied tastes. Ready-to-drink pitchers are simpler, with no daily dilution decision, but batches empty faster."
    },
    {
      "question": "How long should cold brew steep?",
      "answer": "Follow your maker's guidance first: about 12–24 hours for OXO concentrate, 8–24 hours for Toddy at room temperature, about 8 hours refrigerated for the Hario, and about 24 hours for the Primula. Longer steeps run stronger and can be corrected with dilution."
    },
    {
      "question": "What coffee-to-water ratio should I use for cold brew concentrate?",
      "answer": "National Coffee Association guidance puts concentrate at roughly 1:4 to 1:5 coffee to water by weight, with a coarse grind. OXO's recipe is about 1:4.2 and Toddy's manual ratio is about 1:5.6, so start in that range and adjust by taste."
    },
    {
      "question": "How long does cold brew last in the fridge?",
      "answer": "Maker claims reach two weeks, but we recommend finishing concentrate within 7 days, ready-to-drink coffee within a few days, and anything with milk within 2–3 days. Keep the fridge at or below 40°F, and discard any batch with mold or an off smell."
    },
    {
      "question": "Does cold brew have more caffeine than hot coffee?",
      "answer": "It depends on dose and dilution more than temperature. In a 2017 study at the same ratio, coarse-grind cold brew measured more caffeine than hot brew, while the medium-grind difference was not significant. Concentrate diluted 1:2 or 1:3 lands wherever you choose."
    },
    {
      "question": "Is cold brew really less acidic?",
      "answer": "Partly. A 2018 study found pH was comparable between hot and cold brew, while total titratable acidity was higher in hot brew. Percentage claims such as \"65% less acidic\" are marketing, not study results, and stomach comfort was not tested."
    },
    {
      "question": "Which cold brew maker fits a fridge door?",
      "answer": "The Takeya Deluxe is designed for fridge doors at about 9.5 inches tall per its listing, and the Hario Mizudashi is slim but taller at 11.57 inches. The Primula Burke is shortest at about 7.68 inches. Measure your shelf before ordering any of them."
    },
    {
      "question": "Glass or plastic cold brew maker — which is better?",
      "answer": "Glass is inert, clear and does not hold odors, but it is heavier and breakable, and soda lime glass cannot take hot water. Tritan plastic like the Takeya's survives drops and crowded doors. Choose by your fridge and your hands, not by ideology."
    },
    {
      "question": "Can I make cold brew without a special maker?",
      "answer": "Yes. Coarse grounds in a mason jar, steeped 12–24 hours and strained through a fine sieve and paper filter, make honest cold brew. A dedicated maker removes the straining stage, improves filtration and simplifies storage, which is worth it for a weekly routine."
    }
  ],
  "contentType": "buying",
  "videoId": "wbXvGU4gDSs",
  "videoTitle": "Top 3 Best Cold Brew Coffee Makers (2027)",
  "videoUploadDate": "2026-12-30T17:00:00-05:00",
  "didYouKnow": [
    "Toddy has sold its home cold brew system since 1964, and its manual still calls the felt-only method the original, developed that year.",
    "Grounds retain roughly twice their weight in liquid, which is why 64 oz of water in a Toddy becomes about 40 oz of concentrate out.",
    "In a 2018 study, cold and hot brew had comparable pH, while total titratable acidity was higher in the hot brew — percentage acidity claims go beyond the evidence.",
    "Maker freshness claims reach 14 days, but retail food-code practice caps refrigerated cold brew at 7 days, which is the window we recommend."
  ]
},
{
  "slug": "best-electric-griddles",
  "title": "Best Electric Griddles for Pancakes for Large Families (2027): PFAS-Free Ceramic and Budget Picks",
  "category": "electric-griddles",
  "eyebrow": "Electric griddle guide · pancakes, family batches and honest coatings",
  "description": "Compare 7 electric griddles for US families in 2027 by real cooking surface in square inches: Presto 07061 ceramic, bella 12x22 warming tray, Chefman XL budget, dual-zone Hamilton Beach and Cuisinart — with a coating truth table and cabinet-fit sizes.",
  "image": "https://www.gopresto.com/i/1698154734236/n/uploads/07061_Product_Page_Main%5B2%5D.jpg",
  "imageAlt": "Presto 22-inch Electric Griddle 07061, the best overall pick for pancakes and large families",
  "updated": "December 30, 2026",
  "updatedIso": "2026-12-30",
  "readTime": "16 min read",
  "verdict": "For most families, the Presto 22-inch Electric Griddle 07061 is the best electric griddle for pancakes: about 253 square inches, a maker-stated PFAS-free ceramic surface, and removable handles that fit an 18-inch cabinet. On a budget, the Chefman XL is the value pick. For the biggest surface, bella 12 x 22 reaches 264 square inches with a warming tray.",
  "verdictReason": "We judged these griddles by cooking surface in square inches, not XL labels: a 4-inch pancake needs roughly 25 square inches with flipping room, so 200 square inches fits about eight and 253 fits about ten. Coating claims are repeated only where the maker or current listing states them; conflicts are printed. Specs were checked against maker pages, manuals and listings on 30 December 2026; prices are dated December 2026 checks. We have not tested these griddles. Confirm the exact model and live Amazon price before ordering.",
  "intro": [
    "For most families, the Presto 22-inch Electric Griddle 07061 is the pick to beat.",
    "Its cooking surface is about 22 by 11.5 inches, roughly 253 square inches.",
    "That is real pancake room, not a rounded-up box number.",
    "Presto also states a ceramic nonstick surface made without PFAS.",
    "The handles come off, so it stores in a standard cabinet.",
    "On a tighter budget, the Chefman XL 10 by 20 inch griddle costs far less.",
    "It also states the clearest temperature range here, 200 to 420 degrees Fahrenheit.",
    "For the biggest flat surface, the bella 12 by 22 inch model reaches 264 square inches.",
    "It adds a warming tray for finished pancakes.",
    "If cleanup matters most, look at removable plates instead.",
    "The Hamilton Beach 38546 and Cuisinart Griddler Deluxe both send plates to the dishwasher.",
    "We have not tested these griddles in our own kitchen.",
    "This guide is research-based, using maker pages, manuals and listings checked in December 2026.",
    "Where sources conflict, we print the conflict instead of picking a winner quietly.",
    "Prices below are dated December 2026 checks, not promises.",
    "Confirm the exact model and live Amazon price before you order."
  ],
  "picks": [
    {
      "productId": "presto-07061-22",
      "award": "Best overall for pancakes and large families",
      "reason": "About 253 sq in ceramic surface Presto states is made without PFAS, removable handles for cabinet storage, fully immersible.",
      "watchout": "Maker spec sheet does not state a temperature range; hand wash only, not dishwasher."
    },
    {
      "productId": "bella-12x22-evergood",
      "award": "Biggest flat surface with warming tray",
      "reason": "264 sq in EverGood ceramic surface bella states is made without PFAS/PFOA/PTFE, plus a warming tray for finished pancakes.",
      "watchout": "Temperature range not stated — verify listing/manual; no verified Dec 2026 price."
    },
    {
      "productId": "chefman-xl-rj23",
      "award": "Best budget electric griddle",
      "reason": "200 sq in, clearest stated range here at 200–420°F, immersible top the listing calls dishwasher safe, $39.97 Dec 2026 check.",
      "watchout": "Coating type not stated — no ceramic claim; overall height listings conflict."
    },
    {
      "productId": "blackdecker-gd2011b",
      "award": "Lightest simple family griddle",
      "reason": "20 x 11 in family size at only 3.9 lb, warm to 400°F, removable dishwasher-safe grease cup and drip tray.",
      "watchout": "Surface math conflicts (200 claimed vs 220 by dimensions); coating type not stated."
    },
    {
      "productId": "hamilton-beach-38546",
      "award": "Best dual-zone removable plates",
      "reason": "Two reversible grill/griddle plates, 180 sq in, independent zones to 425°F, plates go in the dishwasher.",
      "watchout": "Smaller pancake surface than flat XL griddles; coating wording changed over time — confirm listing."
    },
    {
      "productId": "cuisinart-griddler-gr150",
      "award": "Best premium multi-tasker",
      "reason": "240 sq in open flat, dual zones warm–450°F plus 500°F SearBlast, removable reversible dishwasher-safe plates.",
      "watchout": "Heaviest and priciest here at 13.3 lb and $179.95 Dec 2026 check; confirm exact GR-150NAS ASIN at checkout."
    },
    {
      "productId": "greenpan-advanced-griddle",
      "award": "Best ceramic with warming drawer",
      "reason": "210 sq in ceramic surface GreenPan states is made without intentionally added PFAS, warming drawer under the plate.",
      "watchout": "Temperature range and wattage not stated; maker vs Amazon dimensions conflict — measure against the larger set."
    }
  ],
  "picksHeading": "7 electric griddles matched to your family size",
  "picksIntro": "Decide surface area first, then coating claim, then cleanup route. Prices move; confirm the live Amazon price and exact model before ordering.",
  "contentSections": [
    {
      "id": "how-much-cooking-surface-does-your-family-actually-need",
      "eyebrow": "Electric griddles",
      "title": "How much cooking surface does your family actually need?",
      "paragraphs": [
        "Start with square inches, not the word \"XL\" on the box.",
        "A 4-inch pancake needs roughly 25 square inches once you leave flipping room.",
        "That simple rule turns surface area into a pancake count.",
        "A 200 square inch griddle fits about eight 4-inch pancakes at once.",
        "A 253 square inch surface fits about ten, with breathing room between them.",
        "That difference matters when six people are waiting at the table.",
        "For a family of four, 200 square inches is usually enough.",
        "Two rounds of pancakes still finish fast at breakfast pace.",
        "For six to eight people, aim above 240 square inches.",
        "Below that, the first batch goes cold while the last one cooks.",
        "Width matters as much as area, though.",
        "A long, narrow surface flips pancakes more easily than a square one.",
        "Check the depth too, because spatulas need swing room.",
        "Also measure your counter before you fall for the biggest model.",
        "A 22-inch griddle plus its cord needs a clear run of counter.",
        "Grease cups and warming trays add depth that listings rarely highlight."
      ],
      "bullets": [
        "Family of 2–4: 180–210 square inches is a sensible floor",
        "Family of 5–6: 240 square inches or more keeps batches together",
        "Family of 7–8: the largest surfaces here, 253–264 square inches",
        "Small kitchens: removable handles beat a slightly bigger surface"
      ],
      "image": {
        "src": "data:image/webp;base64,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",
        "alt": "Illustration of a person flipping pancakes on a large electric griddle with bacon and eggs in a green home kitchen",
        "caption": "Illustration: pancakes, bacon and eggs on one big griddle — the family breakfast this guide sizes for."
      },
      "links": [
        {
          "label": "How CounterCrave evaluates products",
          "href": "/methodology"
        },
        {
          "label": "Affiliate disclosure",
          "href": "/disclosure"
        },
        {
          "label": "Browse electric griddles",
          "href": "/categories/electric-griddles"
        }
      ]
    },
    {
      "id": "the-seven-picks-and-who-each-one-suits",
      "eyebrow": "Electric griddles",
      "title": "The seven picks, and who each one suits",
      "paragraphs": [
        "The Presto 07061 leads because it balances size, coating and storage.",
        "Presto states a textured ceramic nonstick surface, made without PFAS.",
        "Its cast aluminum base is fully immersible once the heat control is removed.",
        "That means the sink, not the dishwasher, is its cleaning route.",
        "Presto customer service has told shoppers not to dishwasher it.",
        "The removable handles are its quiet superpower.",
        "A 22-inch griddle that fits an 18-inch cabinet gets used more often.",
        "One honest gap: Presto's own spec sheet does not state a temperature range.",
        "Secondary sources say warm to 400 degrees Fahrenheit.",
        "We print that as secondary, not maker-confirmed.",
        "The bella 12 by 22 inch EverGood model is the surface-area winner.",
        "At 264 square inches, it is the largest flat top in this guide.",
        "The listing claims room for 15 eggs or 8 pancakes.",
        "Our 4-inch pancake rule suggests more, but pancake sizes vary.",
        "Treat maker counts as marketing until you measure your own batter ladle.",
        "Its warming tray keeps finished food warm without a second pan.",
        "bella states its EverGood ceramic coating is made without PFAS, PFOA or PTFE.",
        "It also lists lead and cadmium as excluded.",
        "The temperature range, however, is not stated — verify listing/manual.",
        "Six settings on a removable probe dial is all the listing confirms.",
        "The Chefman XL RJ23-LG-V3 is the budget workhorse.",
        "Its 10 by 20 inch surface gives 200 square inches.",
        "Chefman states 200 to 420 degrees Fahrenheit, the clearest range here.",
        "The whole top is immersible, and the listing says dishwasher safe.",
        "Remove the temperature control first, as with every immersible model.",
        "Its coating type is not stated, so we make no ceramic claim for it.",
        "A smaller Chefman model is ceramic; this XL version is not confirmed.",
        "That distinction is exactly where many guides mislead readers.",
        "The BLACK+DECKER GD2011B is the simple family-size option.",
        "The maker states a 20 by 11 inch size and warm to 400 degrees.",
        "Amazon copy says 200 square inches and eight servings.",
        "But 20 times 11 equals 220, so the numbers conflict.",
        "We print both and treat usable area as somewhere in between.",
        "Its coating is described only as nonstick.",
        "Some secondary sources say PTFE, one listing says PFAS-free.",
        "With that conflict, we claim neither — verify listing/manual.",
        "The Hamilton Beach 38546 is a different animal entirely.",
        "It is a 3-in-1 grill and griddle with two reversible plates.",
        "Maker-stated cooking area is 180 square inches.",
        "Two independent zones heat to 425 degrees Fahrenheit.",
        "That lets pancakes sit on one side while bacon cooks on the other.",
        "The plates snap out and go in the dishwasher.",
        "Older copy said PFOA-free; a December 2026 listing title says PFAS-free.",
        "Wording has changed over time, so confirm the current listing.",
        "The Cuisinart Griddler Deluxe GR-150 is the premium multi-tasker.",
        "Opened flat, Cuisinart states 240 square inches of cooking surface.",
        "Closed, it becomes a contact grill with 120 square inches.",
        "Dual zones run warm to 450 degrees Fahrenheit.",
        "A SearBlast function reaches 500 degrees for up to two minutes.",
        "Some retailer copy just says \"up to 500 degrees,\" which overstates it.",
        "The plates are removable, reversible and dishwasher safe.",
        "At 1800 watts, it is also the most power-hungry pick here.",
        "One caution: the ASIN we found may belong to the older GR-150.",
        "Confirm the exact GR-150NAS variant at checkout before ordering.",
        "The GreenPan Advanced 10.5 by 20 inch model adds a warming drawer.",
        "Its surface is 210 square inches, stated by the maker.",
        "GreenPan says its ceramic coating is made without intentionally added PFAS.",
        "The warming drawer slides out under the plate.",
        "Finished pancakes wait there instead of going cold on a plate.",
        "Dimensions conflict between maker and Amazon listings, though.",
        "The maker lists 22.83 by 11.81 by 3.54 inches and 4.41 pounds.",
        "Amazon lists larger dimensions and 8.7 pounds.",
        "We print both; measure your cabinet against the larger set.",
        "Its temperature range and wattage are not stated — verify listing/manual."
      ],
      "image": {
        "src": "https://www.gopresto.com/i/1698154734236/n/uploads/07061_Product_Page_Main%5B2%5D.jpg",
        "alt": "Presto 22-inch Electric Griddle 07061 with removable handles",
        "caption": "Pictured: Presto 07061 22-inch — best overall for pancakes and large families."
      }
    },
    {
      "id": "ceramic-nonstick-and-the-pfas-question-honestly",
      "eyebrow": "Electric griddles",
      "title": "Ceramic, nonstick and the PFAS question, honestly",
      "paragraphs": [
        "\"PFAS-free\" is the most abused phrase in this category.",
        "Some makers state it clearly, and some guides assume it anyway.",
        "So here is the rule we used for every pick.",
        "We only repeat a coating claim the maker or current listing actually makes.",
        "Presto, bella and GreenPan each state a ceramic coating without PFAS.",
        "Hamilton Beach wording has shifted from PFOA-free to PFAS-free.",
        "BLACK+DECKER and Chefman XL do not state a coating type.",
        "For those two, anyone promising \"ceramic\" is guessing.",
        "PFOA-free and PFAS-free are not the same claim, either.",
        "PFOA is one chemical inside the much larger PFAS family.",
        "A PFOA-free coating can still contain other PFAS compounds.",
        "That is why the exact wording on the listing matters.",
        "Now the balanced part many guides skip.",
        "The FDA notes PFAS in nonstick coatings are polymerized into large molecules.",
        "Studies found migration into food from these coatings to be negligible.",
        "So this is a preference and durability decision, not a panic decision.",
        "Ceramic coatings tend to lose slickness faster with rough use.",
        "Traditional nonstick often releases food better for longer.",
        "Either way, metal utensils shorten a coating's life.",
        "Wooden, silicone or nylon tools are the safer everyday choice.",
        "And never preheat an empty coated griddle on maximum for long.",
        "Empty overheating is hard on every coating type sold today."
      ],
      "image": {
        "src": "https://m.media-amazon.com/images/I/710QsqOA4uL.jpg",
        "alt": "bella 12 by 22 inch electric griddle with warming tray",
        "caption": "Pictured: bella 12 x 22 XL griddle — biggest flat surface here (verify exact EverGood variant on listing)."
      }
    },
    {
      "id": "temperature-control-the-dial-matters-more-than-the-maximum",
      "eyebrow": "Electric griddles",
      "title": "Temperature control: the dial matters more than the maximum",
      "paragraphs": [
        "Pancakes want a steady 350 to 375 degrees Fahrenheit.",
        "Eggs want less, around 275 to 300 degrees.",
        "Presto's own manual timetable lists exactly those ranges.",
        "Bacon and burgers sit higher, near 375 to 400 degrees.",
        "Smash burgers are the exception that wants real searing heat.",
        "Only the Cuisinart's 500-degree SearBlast truly targets that job.",
        "For breakfast, a clear low end beats a huge maximum.",
        "That is why the Chefman's stated 200-degree floor is useful.",
        "It covers keep-warm duty without a separate warming tray.",
        "Check whether the dial shows actual degrees or just numbers.",
        "Numbered dials force you to learn your griddle by trial.",
        "Degree markings make pancake temperature repeatable every Saturday.",
        "Preheat matters as much as the setting itself.",
        "Give a large plate five to ten minutes to even out.",
        "The first pancake is still the honest test of the surface.",
        "If it browns in spots, the plate needs more preheat time.",
        "Dual zones, like Hamilton Beach and Cuisinart offer, solve mixed menus.",
        "Pancakes hold at 350 while bacon renders hotter beside them.",
        "Single-zone griddles force one temperature for everything.",
        "That is fine for pancakes alone, and limiting for full breakfasts.",
        "Wattage is the quiet spec behind recovery time.",
        "Most picks here run 1500 watts on a standard 120-volt circuit.",
        "The Cuisinart draws 1800 watts, close to a 15-amp circuit's limit.",
        "Run it alone on that circuit, not beside a coffee maker.",
        "A tripped breaker mid-pancake helps nobody's morning."
      ],
      "image": {
        "src": "https://chefman.com.mx/cdn/shop/files/RJ23-LG-V3-MX_IMAGE-1.jpg?v=1779734079&width=720",
        "alt": "Chefman XL Electric Griddle RJ23-LG-V3 10 by 20 inch",
        "caption": "Pictured: Chefman XL RJ23-LG-V3 — budget pick with the clearest stated temperature range."
      }
    },
    {
      "id": "cleanup-immersible-removable-and-dishwasher-are-three-differ",
      "eyebrow": "Electric griddles",
      "title": "Cleanup: immersible, removable and dishwasher are three different things",
      "paragraphs": [
        "Guides blur these words together, and buyers pay for it.",
        "Fully immersible means the whole unit can go in the sink.",
        "You remove the heat control probe first, every single time.",
        "The Presto 07061 and Chefman XL work this way.",
        "Removable plates mean only the cooking plates come off.",
        "The base stays on the counter and gets wiped down.",
        "Hamilton Beach and Cuisinart plates also go in the dishwasher.",
        "Dishwasher safe is the third, separate claim.",
        "It applies to named parts only, not the whole appliance.",
        "Drip trays and grease cups are often the only dishwasher parts.",
        "BLACK+DECKER's wording is ambiguous about its plate, for example.",
        "Its removable grease cup and drip tray are clearly dishwasher safe.",
        "We claim only that, and you should read listings the same way.",
        "GreenPan says its griddle can go in the dishwasher, probe removed.",
        "But the maker recommends hand washing to protect the coating.",
        "When a maker says both, follow the gentler instruction.",
        "Coating life usually matters more than one saved wash.",
        "Whatever the route, let the plate cool before washing.",
        "Cold water on a hot coated plate stresses the surface.",
        "Wipe grease into the trash first, not down the drain.",
        "Then wash warm, dry fully, and store with the cord loose."
      ],
      "image": {
        "src": "https://www.blackanddecker.com/cdn/shop/products/GD2011B_1-Primary.jpg?v=1663110030&width=640",
        "alt": "BLACK+DECKER Family Size Electric Griddle GD2011B",
        "caption": "Pictured: BLACK+DECKER GD2011B — simple, light family-size griddle."
      }
    },
    {
      "id": "storage-and-cabinet-fit-measure-before-you-order",
      "eyebrow": "Electric griddles",
      "title": "Storage and cabinet fit: measure before you order",
      "paragraphs": [
        "A griddle you cannot store becomes a griddle you stop using.",
        "Overall width is bigger than cooking width on every model.",
        "Handles, grease cups and control probes all add inches.",
        "The Presto 07061 measures 26.25 by 13.5 by 2.5 inches overall.",
        "Remove the handles and it fits a standard 18-inch cabinet.",
        "That claim comes from Presto, and it is the storage benchmark here.",
        "The bella is about 23.2 inches wide and 12.8 inches deep as listed.",
        "Its warming tray adds height that flat griddles do not have.",
        "The Cuisinart is the bulkiest pick at roughly 13.3 pounds closed.",
        "It stores like a small appliance, not a flat pan.",
        "The Hamilton Beach is about 23 inches wide and 9 pounds.",
        "Reversible plates store inside the unit, which helps.",
        "Weight matters if the griddle lives in a low cabinet.",
        "Lifting 13 pounds overhead is a different job than lifting four.",
        "The BLACK+DECKER is the lightest family pick at 3.9 pounds.",
        "The Chefman XL is close behind at 4.4 pounds.",
        "Measure three things before ordering anything.",
        "Cabinet opening width, shelf depth, and the counter run you will cook on.",
        "Then compare against overall dimensions, never cooking dimensions.",
        "Listings that hide overall size are asking you to gamble."
      ],
      "image": {
        "src": "https://hamiltonbeach.com/media/products/38546.jpg",
        "alt": "Hamilton Beach 3-in-1 Electric Indoor Grill and Griddle 38546",
        "caption": "Pictured: Hamilton Beach 38546 — dual-zone reversible plates that go in the dishwasher."
      }
    },
    {
      "id": "electric-griddle-versus-electric-skillet",
      "eyebrow": "Electric griddles",
      "title": "Electric griddle versus electric skillet",
      "paragraphs": [
        "These two get confused constantly, so here is the clean split.",
        "A griddle is a flat, open plate with low or no sides.",
        "It is built for pancakes, eggs, bacon and grilled sandwiches.",
        "A skillet has deep sides and usually a lid.",
        "It suits fried chicken, sauces, stir-fries and one-pot meals.",
        "For pancakes, the griddle wins on flipping room alone.",
        "Skillet walls block the spatula angle pancakes need.",
        "For anything saucy or splattery, the skillet wins easily.",
        "A griddle will send sauce straight off its edge.",
        "If breakfast is the main job, buy the griddle.",
        "If weeknight dinners matter more, buy the skillet.",
        "Owning a good stovetop skillet changes the math, though.",
        "A countertop griddle still adds a second, larger flat surface.",
        "That matters most when the stove is busy with other pans.",
        "It also cooks at the table or on a patio outlet.",
        "But if pancakes for two is the whole job, skip both.",
        "A 10-inch stovetop pan already does that well."
      ],
      "image": {
        "src": "https://d3gqasl9vmjfd8.cloudfront.net/8daed86d-5b0b-4c0c-b0aa-9572e1b8723d.jpg",
        "alt": "Cuisinart Griddler Deluxe GR-150 open flat",
        "caption": "Pictured: Cuisinart Griddler Deluxe — premium dual-zone pick (verify exact GR-150NAS variant on listing)."
      }
    },
    {
      "id": "bacon-and-pancakes-at-the-same-time",
      "eyebrow": "Electric griddles",
      "title": "Bacon and pancakes at the same time",
      "paragraphs": [
        "This is the breakfast test every family actually runs.",
        "Bacon renders fat, and pancakes drink fat unevenly.",
        "Cooked together carelessly, pancakes fry at the edges.",
        "Tilt-and-drain designs exist precisely for this problem.",
        "They angle the plate so grease runs to a channel.",
        "None of our seven picks tilts, and we say so plainly.",
        "Dual zones are the other honest answer.",
        "Hamilton Beach and Cuisinart let bacon run hotter than pancakes.",
        "A grease channel or drip tray still needs emptying mid-cook.",
        "On a single-zone flat griddle, sequence beats simultaneity.",
        "Cook bacon first, pour off most of the fat, then pancakes.",
        "A thin film of bacon fat actually improves pancake edges.",
        "Just do not leave pools for the batter to swim in.",
        "Warming trays and drawers help the timing problem too.",
        "Bella's tray and GreenPan's drawer hold finished pancakes warm.",
        "That turns two batches into one served breakfast."
      ],
      "image": {
        "src": "https://cdn.shopify.com/s/files/1/0531/1217/6808/files/NCCC010348-001_2_540x.jpg?v=1756238626",
        "alt": "GreenPan Advanced electric griddle with warming drawer",
        "caption": "Pictured: GreenPan Advanced with warming drawer — color variants differ; verify listing."
      }
    },
    {
      "id": "safety-and-care-rules-that-protect-the-coating",
      "eyebrow": "Electric griddles",
      "title": "Safety and care rules that protect the coating",
      "paragraphs": [
        "Treat every electric griddle as a hot plate with a cord.",
        "Keep the cord away from the cooking surface and sink.",
        "Never immerse the heat control probe or let it get wet.",
        "Unplug before cleaning, and let the plate cool first.",
        "Use the griddle on a stable, heat-safe counter surface.",
        "Leave clearance from walls and cabinets while it runs.",
        "Do not leave a hot griddle unattended with children nearby.",
        "Handles get hot on some models despite cool-touch claims.",
        "Assume handles are hot until the manual proves otherwise.",
        "For coating care, skip metal spatulas and abrasive pads.",
        "A soft sponge and warm soapy water handle normal residue.",
        "Stubborn spots soften with a short soak, probe removed.",
        "Dry the plate fully before storage to protect the base.",
        "Store the probe separately so its contacts stay clean.",
        "Check the cord and plug before each use for damage.",
        "A damaged cord means stop, not tape and carry on."
      ]
    },
    {
      "id": "comparison-table-surface-temperature-and-cleanup",
      "eyebrow": "Electric griddles",
      "title": "Comparison table: surface, temperature and cleanup",
      "paragraphs": [
        "Prices checked in December 2026, for scale only.",
        "Presto 07061 was $69.99 on Amazon on 29 December 2026.",
        "Chefman XL was $39.97 on 18 December and $39.96 on 29 December.",
        "Hamilton Beach 38546 was $58.99 on 26 December 2026.",
        "Cuisinart Griddler Deluxe was $179.95 on 28 December 2026.",
        "GreenPan Advanced in Clay was $54.99 on 29 December 2026.",
        "BLACK+DECKER and bella had no verified December 2026 price.",
        "For those two, check the live price before comparing value."
      ],
      "table": {
        "caption": "Seven electric griddles compared — cooking surface, temperature, removable plates, dishwasher parts and overall size, specs checked 30 December 2026, confirm exact model on Amazon",
        "columns": [
          "Model",
          "Cooking surface",
          "Temperature",
          "Removable plates",
          "Dishwasher",
          "Overall size"
        ],
        "rows": [
          [
            "Presto 07061",
            "22 × 11.5 in, ~253 sq in",
            "Not stated by maker; secondary warm–400°F",
            "No, handles removable",
            "No, immersible hand wash",
            "26.25 × 13.5 × 2.5 in, 5.77 lb"
          ],
          [
            "bella 12 × 22 EverGood",
            "12 × 22 in, 264 sq in",
            "Not stated — verify listing/manual",
            "No",
            "Drip tray only stated",
            "~23.2 × 12.8 × 3.6 in as listed, 6.17 lb"
          ],
          [
            "Chefman XL RJ23-LG-V3",
            "10 × 20 in, 200 sq in",
            "200–420°F stated",
            "No",
            "Griddle top stated yes",
            "21.4 × 11.7 in, height conflicts, 4.4 lb"
          ],
          [
            "BLACK+DECKER GD2011B",
            "20 × 11 in; 200 sq in claimed, 220 by math",
            "Warm–400°F",
            "No",
            "Grease cup/drip tray; plate ambiguous",
            "20 × 11 × 2 in, 3.9 lb"
          ],
          [
            "Hamilton Beach 38546",
            "180 sq in stated, reversible plates",
            "Up to 425°F, dual zone",
            "Yes",
            "Plates yes, tray top rack",
            "23 × 12.51 × 6.71 in, 9 lb"
          ],
          [
            "Cuisinart Griddler Deluxe GR-150",
            "240 sq in open, 120 closed",
            "Warm–450°F + 500°F sear",
            "Yes",
            "Plates, tray, tool yes",
            "~15.98 × 14.6 × 7.87 in closed, 13.3 lb"
          ],
          [
            "GreenPan Advanced",
            "10.5 × 20 in, 210 sq in",
            "Not stated — verify listing/manual",
            "No, drawer removable",
            "Allowed, hand wash recommended",
            "Maker 22.83 × 11.81 × 3.54 in; Amazon larger, conflict"
          ]
        ]
      }
    },
    {
      "id": "how-we-chose-and-what-we-did-not-do",
      "eyebrow": "Electric griddles",
      "title": "How we chose, and what we did not do",
      "paragraphs": [
        "We started from the models US buyers actually compare.",
        "Then we checked each against maker pages and manuals first.",
        "Listings filled gaps only where makers stayed silent.",
        "Conflicts stayed in the text instead of being averaged away.",
        "We did not run lab tests or cook on these units.",
        "No star ratings appear here, because we have no test data.",
        "Awards reflect fit for a job, not measured performance scores.",
        "Surface areas are maker dimensions multiplied out where needed.",
        "Where a maker states its own square inches, we use theirs.",
        "That is why the BLACK+DECKER conflict is printed, not resolved.",
        "Read our methodology and affiliate disclosure before ordering.",
        "Links on this page may earn CounterCrave a commission.",
        "That never changes which model we recommend for which kitchen."
      ],
      "links": [
        {
          "label": "Best toaster oven air fryer",
          "href": "/guides/best-toaster-oven-air-fryer"
        },
        {
          "label": "Best air fryer for beginners",
          "href": "/guides/best-air-fryer-for-beginners"
        },
        {
          "label": "Best electric kettles",
          "href": "/guides/best-electric-kettles"
        }
      ]
    }
  ],
  "criteria": [
    {
      "title": "Square inches, not XL labels",
      "body": "A 4-inch pancake needs roughly 25 sq in with flipping room — 200 sq in fits about eight, 253 fits about ten."
    },
    {
      "title": "Coating claim, word for word",
      "body": "PFAS-free, PFOA-free and plain nonstick are three different claims. We repeat only what the maker states."
    },
    {
      "title": "A stated temperature range",
      "body": "Pancakes want 350–375°F. Degree markings beat numbered dials, and a clear low end beats a huge maximum."
    },
    {
      "title": "Cleanup route in plain words",
      "body": "Immersible, removable plates and dishwasher safe are three different things — check which parts each claim covers."
    },
    {
      "title": "Overall size and weight",
      "body": "Handles, trays and probes add inches. Compare cabinet openings against overall dimensions, never cooking size."
    },
    {
      "title": "Wattage and your circuit",
      "body": "Most picks draw 1500W, about 12.5 amps. The 1800W Cuisinart should run alone on a 15-amp circuit."
    }
  ],
  "decisionRules": [
    "Pancakes for six to eight, cabinet storage: Presto 07061.",
    "Biggest surface plus warming tray: bella 12 x 22 EverGood.",
    "Tightest budget, clear temperature dial: Chefman XL.",
    "Lightest simple family griddle: BLACK+DECKER GD2011B.",
    "Bacon and pancakes at two temperatures: Hamilton Beach 38546.",
    "Grill, press and griddle in one, budget aside: Cuisinart Griddler Deluxe.",
    "Ceramic surface with a warming drawer: GreenPan Advanced.",
    "Measure cabinet opening, shelf depth and counter run before ordering any of them."
  ],
  "mistakes": [
    "Buying by the word XL instead of square inches.",
    "Assuming every nonstick coating is ceramic or PFAS-free.",
    "Treating immersible, removable and dishwasher safe as the same claim.",
    "Comparing cooking dimensions against a cabinet opening.",
    "Preheating an empty coated plate on maximum for a long time.",
    "Using metal spatulas that shorten coating life.",
    "Running a 1500W griddle and coffee maker on one 15-amp circuit."
  ],
  "faqs": [
    {
      "question": "### What temperature should an electric griddle be for pancakes?",
      "answer": "Aim for 350 to 375 degrees Fahrenheit, fully preheated.  Presto's manual timetable lists 350 to 400 degrees for pancakes.  Start at 350, and adjust after the first test pancake."
    },
    {
      "question": "How many pancakes fit on a 22-inch griddle?",
      "answer": "About ten 4-inch pancakes on a 253 square inch surface.  That allows roughly 25 square inches per pancake with flipping room.  Bigger pancakes or crowded spacing will reduce the count."
    },
    {
      "question": "What size electric griddle does a family of four need?",
      "answer": "Around 200 square inches covers a family of four comfortably.  That is the Chefman XL and BLACK+DECKER class of griddle.  Families of six or more should look above 240 square inches."
    },
    {
      "question": "Is a ceramic electric griddle really PFAS-free?",
      "answer": "Only if the maker actually states it for that exact model.  Presto, bella and GreenPan state ceramic coatings without PFAS here.  Other models in this guide do not state a coating type at all."
    },
    {
      "question": "PFOA-free versus PFAS-free: what is the difference?",
      "answer": "PFOA is one chemical within the larger PFAS family.  PFOA-free does not guarantee a coating is PFAS-free.  Read the exact claim on the current listing before deciding."
    },
    {
      "question": "Electric griddle or electric skillet for pancakes?",
      "answer": "Choose the griddle for pancakes, eggs and bacon.  Its flat, open plate gives spatulas room to flip.  Choose a skillet for saucy, splattery or lidded cooking instead."
    },
    {
      "question": "Can I cook bacon and pancakes on the same griddle?",
      "answer": "Yes, but sequence matters on a single-zone griddle.  Cook bacon first, pour off most fat, then cook pancakes.  Dual-zone models let both run at different temperatures together."
    },
    {
      "question": "Are removable griddle plates really dishwasher safe?",
      "answer": "Only when the maker names the plates as dishwasher safe.  Hamilton Beach and Cuisinart plates qualify in this guide.  Immersible and dishwasher safe are separate claims, so check wording."
    },
    {
      "question": "How do I clean an electric griddle without damaging the coating?",
      "answer": "Let it cool, remove the probe, and wipe out grease first.  Wash with warm soapy water and a soft sponge.  Avoid metal utensils, abrasive pads and cold water on hot plates."
    },
    {
      "question": "Do pancakes need oil or butter on a nonstick griddle?",
      "answer": "A thin film helps browning and release, even on nonstick.  Too much fat fries the edges and spots the surface.  Wipe excess between batches for even color."
    },
    {
      "question": "Can an electric griddle cook smash burgers?",
      "answer": "Most breakfast griddles top out near 400 to 425 degrees.  That cooks burgers, but true smashing wants hotter searing.  The Cuisinart's 500-degree SearBlast is the exception here."
    },
    {
      "question": "Will a 22-inch griddle fit in a standard cabinet?",
      "answer": "The Presto 07061 fits an 18-inch cabinet with handles removed.  Overall width, not cooking width, decides cabinet fit.  Measure your opening and compare overall dimensions before ordering."
    },
    {
      "question": "Is a warming tray or drawer worth it?",
      "answer": "It helps when pancakes cook in two batches for a group.  Finished food stays warm without a second pan or oven.  For two people, it is mostly extra cleaning."
    },
    {
      "question": "Will a 1500-watt griddle trip my kitchen breaker?",
      "answer": "A 1500-watt griddle draws about 12.5 amps at 120 volts.  That fits a standard 15-amp circuit on its own.  Running a coffee maker on the same circuit can trip it."
    }
  ],
  "contentType": "buying",
  "videoId": "XIOnf8lvzz4",
  "videoTitle": "Top 3 Best Electric Griddles for Families (2027)",
  "videoUploadDate": "2026-12-30T21:00:00-05:00",
  "didYouKnow": [
    "A 4-inch pancake needs roughly 25 square inches with flipping room, so a 253 sq in griddle fits about ten at once.",
    "PFOA is only one chemical inside the larger PFAS family — a PFOA-free coating is not automatically PFAS-free.",
    "The FDA notes PFAS in nonstick coatings are polymerized into large molecules, and studies found migration into food to be negligible.",
    "A 1500-watt griddle draws about 12.5 amps at 120 volts, so it should not share a 15-amp circuit with a coffee maker."
  ]
},
  {
    "slug": "best-budget-rice-cookers-under-50",
    "title": "Best Budget Rice Cookers Under $50 in 2027: 6 Picks With Dated Price Checks",
    "category": "rice-cookers",
    "eyebrow": "Budget rice cooker guide \u00b7 hard $50 ceiling, dated prices",
    "description": "The best budget rice cooker under $50 in 2027, checked 28\u201330 December 2026: Aroma ARC-914SBD digital, BLACK+DECKER RC506 and RC516, Aroma ARC-743-1NG, stainless Elite Gourmet and Dash Mini \u2014 compared by uncooked capacity, inner pot and controls.",
    "image": "https://www.aromaco.com/cdn/shop/files/ARC-914SBD-1.jpg?v=1789715499&width=800",
    "imageAlt": "Aroma ARC-914SBD digital rice cooker, best budget rice cooker under $50",
    "updated": "December 30, 2026",
    "updatedIso": "2026-12-30",
    "readTime": "15 min read",
    "verdict": "For most homes, the Aroma ARC-914SBD is the best budget rice cooker under $50: 4 cups uncooked (8 cooked), white/brown/steam/Flash presets and a 15-hour delay timer. For the simplest switch, the BLACK+DECKER RC506. For one person, the Dash Mini. For a crowd, the BLACK+DECKER RC516.",
    "verdictReason": "Every pick checked in under $50 in dated checks on 28\u201330 December 2026 from maker stores and dated Amazon price observations; prices move, so confirm the live Amazon price before ordering \u2014 a pick above $50 has left this guide\u2019s promise. Capacity is compared in uncooked cups, because box numbers describe cooked rice. Specs come from maker pages and listings; conflicts are printed. We have not lab-tested these cookers.",
    "intro": [
      "The best budget rice cooker under $50 for most homes is the Aroma ARC-914SBD.",
      "It cooks 2 to 8 cups of cooked rice. Digital presets cover white rice, brown rice, steam and a faster Flash Rice cycle.",
      "Aroma listed it at $40 on 30 December 2026. A dated Amazon price observation on 29 December 2026 was lower, at $34.26.",
      "Prices move often in this category. Treat every price here as a dated check, and confirm the live Amazon price before ordering.",
      "If you want the simplest switch and the lowest spend, the BLACK+DECKER RC506 was $28.99 at the maker store on 30 December 2026.",
      "Cooking for one? The Dash Mini makes 2 cups cooked and was $24.99 on 29 December 2026.",
      "Feeding a crowd on the same budget? The BLACK+DECKER RC516 makes up to 16 cups cooked for a maker-listed $40.99.",
      "We have not lab-tested these cookers. Rankings use maker specs, manuals, listings and dated prices checked 28\u201330 December 2026."
    ],
    "picks": [
      {
        "productId": "aroma-arc-914sbd",
        "award": "Best overall budget rice cooker under $50",
        "reason": "Digital white, brown, steam and Flash Rice presets, 15-hour delay timer, 2\u20138 cups cooked; $34.26 dated Amazon observation 29 Dec 2026, $40 maker list.",
        "watchout": "No fuzzy logic \u2014 your water ratio still matters; confirm live price stays under $50."
      },
      {
        "productId": "blackdecker-rc506",
        "award": "Best simple one-touch value",
        "reason": "One switch, steamer basket, dishwasher-safe bowl and lid, 2-year warranty; $28.99 maker store 30 Dec 2026.",
        "watchout": "No brown-rice program or delay timer; maker dimension and weight listings conflict."
      },
      {
        "productId": "aroma-arc-743-1ng",
        "award": "Best glass-lid one-touch",
        "reason": "Ceramic-coated pot, tempered glass lid, steam tray, 2\u20136 cups cooked; $40 maker list 30 Dec 2026.",
        "watchout": "Color variants price unevenly at retail; wattage listings conflict (350W maker, 300W some listings)."
      },
      {
        "productId": "elite-gourmet-erc006ss",
        "award": "Best stainless steel inner pot",
        "reason": "304 stainless pot with no coating to scratch, glass lid, cool-touch handles; $27.99 dated check 29 Dec 2026.",
        "watchout": "No steamer basket included; stainless sticks more and needs soaking."
      },
      {
        "productId": "dash-mini-drcm200",
        "award": "Best for one person and dorms",
        "reason": "2 cups cooked from about 1 cup uncooked, 200 watts, tiny footprint; $24.99 on 29 Dec 2026.",
        "watchout": "Too small for two regular eaters; pot contains PTFE per Dash."
      },
      {
        "productId": "blackdecker-rc516",
        "award": "Best family size under $50",
        "reason": "8 cups uncooked / 16 cups cooked, steamer basket, dishwasher-safe bowl; $40.99 maker store 30 Dec 2026.",
        "watchout": "Stated minimum 3 cups cooked \u2014 small nightly batches cook unevenly; 11.5-inch square footprint."
      }
    ],
    "picksHeading": "6 budget rice cookers under $50, matched to household size",
    "picksIntro": "Decide uncooked capacity first, then inner pot, then controls. Prices are dated 28\u201330 December 2026 checks \u2014 confirm the live Amazon price and exact model variant before ordering.",
    "contentSections": [
      {
        "id": "how-this-under-50-list-is-different",
        "eyebrow": "Budget rice cookers",
        "title": "How this under-$50 list is different",
        "paragraphs": [
          "CounterCrave already has a Top 10 Rice Cookers guide. That guide ranks the wider market, including fuzzy-logic models above this budget.",
          "We also have a Best Small Rice Cookers guide. That one is about compact size for one or two people, whatever the price.",
          "This guide has one hard rule instead. Every pick had to check in under $50 in late December 2026.",
          "That ceiling changes the shortlist completely. You give up fuzzy logic, induction heating and premium inner pots.",
          "What you keep is the core job. A heating plate, a thermostat, automatic keep warm and a pot that cleans up easily.",
          "For plain white rice a few nights a week, that trade is often the smart one.",
          "The honest question is not whether $50 buys the best rice cooker. It does not.",
          "The question is which compromises you will actually notice. That depends on your grains, your household size and your patience."
        ],
        "image": {
          "src": "data:image/webp;base64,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",
          "alt": "Illustration of a person spooning steamed rice from a small electric rice cooker into bowls in a green kitchen",
          "caption": "Illustration: a small rice cooker earning its counter space \u2014 the under-$50 promise of this guide."
        },
        "links": [
          {
            "label": "How CounterCrave evaluates products",
            "href": "/methodology"
          },
          {
            "label": "Affiliate disclosure",
            "href": "/disclosure"
          },
          {
            "label": "Browse rice cookers",
            "href": "/categories/rice-cookers"
          }
        ]
      },
      {
        "id": "the-50-ceiling-explained-honestly",
        "eyebrow": "Budget rice cookers",
        "title": "The $50 ceiling, explained honestly",
        "paragraphs": [
          "Budget rice cooker prices swing more than most small appliances. Color variants alone can change the price.",
          "The Aroma ARC-743-1NG is a good example. Aroma lists the family at $40, while older retail listings showed some colors far lower.",
          "That is why this guide dates every price. A price without a date is just a rumor with a dollar sign.",
          "It is also why one popular model is missing. The Hamilton Beach 37518 checked in at $49.99 on 27 December 2026.",
          "One cent under the ceiling is not a budget pick. It is a coin flip, so we left it out and said so.",
          "If a pick here rises above $50 when you click through, it has left this guide's promise. Wait for a sale or choose the next pick down."
        ],
        "image": {
          "src": "https://www.aromaco.com/cdn/shop/files/ARC-914SBD-1.jpg?v=1789715499&width=800",
          "alt": "Aroma ARC-914SBD digital rice cooker stainless exterior",
          "caption": "Pictured: Aroma ARC-914SBD \u2014 best overall under $50, digital presets and delay timer."
        }
      },
      {
        "id": "capacity-cooked-cups-are-not-uncooked-cups",
        "eyebrow": "Budget rice cookers",
        "title": "Capacity: cooked cups are not uncooked cups",
        "paragraphs": [
          "This is the single biggest trap in budget rice cookers. The big number on the box is almost always cooked cups.",
          "A \"6-cup\" cooker holds 3 cups of uncooked rice. It produces about 6 cups cooked.",
          "An \"8-cup\" cooker holds 4 cups uncooked. A \"16-cup\" cooker holds 8 cups uncooked.",
          "The Dash Mini flips the pattern. Its 2 cups are cooked, from about 1 cup uncooked.",
          "Always compare uncooked capacity. That is the number that tells you how much dry rice fits.",
          "The second number is the minimum batch. Cook too little rice in a big pot and it can dry or scorch at the edges.",
          "The BLACK+DECKER RC516 states a 3-cup cooked minimum. The Aroma ARC-914SBD states a 2-cup cooked minimum.",
          "For one person, minimum batch matters more than maximum. For meal prep, maximum matters more."
        ],
        "image": {
          "src": "https://cdn.shopify.com/s/files/1/0613/0266/9421/files/RC506_Hero.jpg?v=1765319558",
          "alt": "BLACK+DECKER RC506 6-cup rice cooker with steaming basket",
          "caption": "Pictured: BLACK+DECKER RC506 \u2014 simplest one-touch pick with steamer basket."
        }
      },
      {
        "id": "the-rice-cup-is-not-a-us-cup",
        "eyebrow": "Budget rice cookers",
        "title": "The rice cup is not a US cup",
        "paragraphs": [
          "Every cooker here ships with a rice measuring cup. It holds about 180 ml.",
          "A US measuring cup holds about 240 ml. They are not interchangeable.",
          "Use the included cup for rice. Then fill water to the matching line inside the pot.",
          "Lost the cup? Aroma's own guidance says a 3/4 US cup measure stands in for one rice cup.",
          "This one habit prevents most soggy and most crunchy batches. It costs nothing and fixes the ratio at the source.",
          "Water lines inside the pot assume rinsed rice and the included cup. Change either one and the line lies to you."
        ],
        "image": {
          "src": "https://www.aromaco.com/cdn/shop/files/ARC-743-1NGB-1-1_b879c42c-acfe-4659-aa43-eb9b7d2b0b82.jpg?v=1789715542&width=800",
          "alt": "Aroma ARC-743-1NG 6-cup cooked rice cooker glass lid",
          "caption": "Pictured: Aroma ARC-743-1NG family \u2014 glass-lid one-touch cooker; color variants price differently."
        }
      },
      {
        "id": "what-under-50-actually-buys-you",
        "eyebrow": "Budget rice cookers",
        "title": "What under $50 actually buys you",
        "paragraphs": [
          "At this price you get a heating plate and a thermostat. The cooker boils, senses the water is gone, then drops to keep warm.",
          "One-touch models do exactly that with a single switch. They are predictable and hard to break.",
          "Digital models add presets and a delay timer. The Aroma ARC-914SBD adds white, brown, steam and Flash Rice programs.",
          "Neither type is fuzzy logic. Neither adjusts like a Micom cooker when your water ratio is off.",
          "So your measuring discipline matters more here. The cooker will not rescue a bad ratio.",
          "What you should expect is consistency once your ratio is right. Same rice, same water, same result, night after night."
        ],
        "image": {
          "src": "https://images.thdstatic.com/productImages/0bef4ace-a6f1-45c9-8d85-6adcfd4b871c/svn/stainless-steel-elite-gourmet-rice-cookers-erc006ss-64_1000.jpg",
          "alt": "Elite Gourmet ERC006SS rice cooker stainless steel inner pot",
          "caption": "Pictured: Elite Gourmet ERC006SS \u2014 the coating-free stainless-pot pick."
        }
      },
      {
        "id": "inner-pots-ceramic-nonstick-and-stainless",
        "eyebrow": "Budget rice cookers",
        "title": "Inner pots: ceramic, nonstick and stainless",
        "paragraphs": [
          "Pot material is where budget cookers differ most. It decides cleanup, coating worries and how long the pot lasts.",
          "Aroma's two picks here use ceramic-coated inner pots. Aroma describes the coating as naturally nonstick.",
          "BLACK+DECKER now lists a PFAS-free nonstick ceramic coating on the RC506X and RC516X. That wording is the maker's, printed as stated.",
          "The Dash Mini pot contains PTFE. Dash states that plainly on its own product page, which we respect.",
          "The Elite Gourmet ERC006SS skips coating entirely. Its inner pot is 304 stainless steel.",
          "Stainless needs a soak and a scrub more often. In return, there is no coating to scratch or wear through.",
          "If coating-free cooking is your priority, the Elite Gourmet is the only pick here that fully delivers it."
        ],
        "image": {
          "src": "https://bydash.com/cdn/shop/files/A__DRCM200_MiniRiceCooker_2024_1.jpg?v=1732039756&width=800",
          "alt": "Dash Mini Rice Cooker DRCM200 compact 2-cup cooked",
          "caption": "Pictured: Dash Mini DRCM200 \u2014 single servings and tiny counters."
        }
      },
      {
        "id": "steamer-baskets-and-second-jobs",
        "eyebrow": "Budget rice cookers",
        "title": "Steamer baskets and second jobs",
        "paragraphs": [
          "Most picks here include a steamer basket or tray. Vegetables can steam above the rice while it cooks.",
          "That turns a one-trick cooker into a small meal system. Rice below, broccoli or dumplings above, one plug.",
          "The BLACK+DECKER models include a steaming basket, measuring cup and spoon. The Aroma models include a steam tray, cup and spatula.",
          "The Elite Gourmet and Dash Mini do not include a steamer. Their listings include a cup and spatula or paddle instead.",
          "Budget cookers also handle oatmeal, quinoa and soups. Makers list those uses, but timing is manual on one-touch models.",
          "Treat second jobs as a bonus, not a reason to buy. Rice quality and capacity should decide first."
        ],
        "image": {
          "src": "https://cdn.shopify.com/s/files/1/0613/0266/9421/files/RC516_Hero.jpg?v=1765319557",
          "alt": "BLACK+DECKER RC516 16-cup rice cooker family size",
          "caption": "Pictured: BLACK+DECKER RC516 \u2014 16 cups cooked for big families and meal prep."
        }
      },
      {
        "id": "keep-warm-helpful-not-storage",
        "eyebrow": "Budget rice cookers",
        "title": "Keep warm: helpful, not storage",
        "paragraphs": [
          "Every pick switches to keep warm automatically. That saves dinner when timing slips by half an hour.",
          "Keep warm is not food storage, though. Aroma's guidance says not to leave food on keep warm for more than 12 hours.",
          "Quality also fades long before safety does. Rice dries at the edges and picks up a held taste.",
          "Plan to serve within an hour or two. Refrigerate leftovers instead of holding them all evening.",
          "Never reheat cold food on keep warm. It is a holding mode, not a reheating mode."
        ]
      },
      {
        "id": "six-budget-rice-cookers-compared",
        "eyebrow": "Budget rice cookers",
        "title": "Six budget rice cookers compared",
        "paragraphs": [
          "Prices are dated December 2026 checks from maker stores and dated Amazon price observations. Confirm the live price before ordering.",
          "Capacity uses each maker's uncooked and cooked figures. Minimum batches differ, so check the pick notes below."
        ],
        "table": {
          "caption": "Six budget rice cookers under $50 compared \u2014 uncooked and cooked capacity, controls, inner pot and dated December 2026 price checks; confirm live Amazon price before ordering",
          "columns": [
            "Pick",
            "Uncooked / cooked",
            "Controls",
            "Inner pot",
            "Dated price check"
          ],
          "rows": [
            [
              "Aroma ARC-914SBD",
              "4 / 8 cups",
              "Digital presets, 15-hour delay",
              "Ceramic coated",
              "$34.26 on 29 Dec 2026; $40 maker list"
            ],
            [
              "BLACK+DECKER RC506",
              "3 / 6 cups",
              "One-touch switch",
              "PFAS-free ceramic per maker",
              "$28.99 on 30 Dec 2026"
            ],
            [
              "Aroma ARC-743-1NG",
              "3 / 6 cups",
              "One-touch switch",
              "Ceramic coated",
              "$40 maker list on 30 Dec 2026"
            ],
            [
              "Elite Gourmet ERC006SS",
              "3 / 6 cups",
              "One-touch switch",
              "304 stainless steel",
              "$27.99 on 29 Dec 2026"
            ],
            [
              "Dash Mini DRCM200",
              "1 / 2 cups",
              "One-touch switch",
              "Nonstick, contains PTFE",
              "$24.99 on 29 Dec 2026"
            ],
            [
              "BLACK+DECKER RC516",
              "8 / 16 cups",
              "One-touch switch",
              "PFAS-free ceramic per maker",
              "$40.99 on 30 Dec 2026"
            ]
          ]
        }
      },
      {
        "id": "pick-notes-who-each-cooker-suits",
        "eyebrow": "Budget rice cookers",
        "title": "Pick notes: who each cooker suits",
        "paragraphs": [
          "The Aroma ARC-914SBD suits small families who rotate grains. Brown rice gets its own preset instead of guesswork.",
          "Its 15-hour delay timer suits planned dinners. Load it in the morning, eat on schedule.",
          "Skip it if you hate menus. A one-touch switch is calmer for plain white rice only.",
          "The BLACK+DECKER RC506 suits couples and small households. One switch, a steamer basket and dishwasher-safe bowl and lid.",
          "Skip it if you cook brown rice often. There is no brown-rice program to lean on.",
          "The Aroma ARC-743-1NG suits the same homes with a glass lid. You can watch the boil without lifting anything.",
          "Skip it if the color you want prices above the others. Variant pricing here is genuinely uneven.",
          "The Elite Gourmet ERC006SS suits coating-free households. The stainless pot tolerates metal utensils and hard scrubbing.",
          "Skip it if easy release matters most. Stainless will hold onto starch more than any coating here.",
          "The Dash Mini suits one person and tiny counters. At 200 watts it is also the gentlest on weak circuits.",
          "Skip it the moment a second regular eater appears. Two cups cooked runs out fast.",
          "The BLACK+DECKER RC516 suits big families and batch cooking. Sixteen cups cooked covers gatherings and weekly meal prep.",
          "Skip it for small nightly batches. Its stated minimum is 3 cups cooked, and small amounts cook unevenly in big pots."
        ]
      },
      {
        "id": "sizing-by-household",
        "eyebrow": "Budget rice cookers",
        "title": "Sizing by household",
        "paragraphs": [
          "One person: the Dash Mini, or any 3-cup uncooked model if leftovers are welcome.",
          "Two people: a 3-cup uncooked cooker is the sweet spot. That is the RC506, ARC-743-1NG or ERC006SS.",
          "Three to four people: step up to 4 cups uncooked. The Aroma ARC-914SBD covers dinner plus leftovers.",
          "Five or more, or serious meal prep: the RC516 and its 8 cups uncooked.",
          "Guests change the math less than you think. A cooker that fits your Tuesday also fits most Saturdays with a second batch.",
          "Buy for your ordinary week. Borrow capacity for the extraordinary one."
        ]
      },
      {
        "id": "water-ratios-that-work-at-this-price",
        "eyebrow": "Budget rice cookers",
        "title": "Water ratios that work at this price",
        "paragraphs": [
          "Start with the pot's water lines and the included cup. That is the maker's tested baseline.",
          "For white rice, Aroma's general guidance is 2 rice cups of water per rice cup of uncooked rice.",
          "For brown rice, Aroma suggests about 2 and a quarter cups of water per cup of rice.",
          "Rinse first if you want separate grains. Surface starch is what makes rice clump and foam.",
          "Foaming over usually means too much water or unrinsed rice. It rarely means a broken cooker.",
          "Adjust in small steps after that. A spoonful of water either way changes texture more than a new preset would."
        ]
      },
      {
        "id": "cleaning-and-ownership-costs",
        "eyebrow": "Budget rice cookers",
        "title": "Cleaning and ownership costs",
        "paragraphs": [
          "Budget ownership is mostly pot care. Coated pots want soft utensils and gentle washing.",
          "BLACK+DECKER lists its bowl and glass lid as dishwasher safe. Hand washing still extends coating life.",
          "Aroma's ceramic pots clean easily with a soak. The Dash pot is hand wash per retailer care notes.",
          "The stainless Elite Gourmet pot can be scrubbed without worry. That is its quiet long-term advantage.",
          "Warranties here run one to two years. Aroma and Dash state one year, with Dash offering a second year on registration.",
          "BLACK+DECKER states a two-year limited warranty. At these prices, warranty length is real value.",
          "Replacement pots matter too. A worn coating should not force a whole new cooker, so check parts availability before buying."
        ]
      },
      {
        "id": "safety-basics-for-cheap-cookers",
        "eyebrow": "Budget rice cookers",
        "title": "Safety basics for cheap cookers",
        "paragraphs": [
          "Steam vents need clearance. Do not park any of these under low cabinets while cooking.",
          "Keep the base dry. Never immerse the cooking base in water, whatever the pot allows.",
          "Use the delay timer carefully with perishable ingredients. Aroma advises against leaving raw meat on delay for over two hours.",
          "Check the cord and plug on arrival. Budget cords are short, so plan the counter spot before ordering.",
          "None of these cookers needs a special circuit. The largest here draws 500 watts, the smallest 200 watts."
        ]
      },
      {
        "id": "what-we-left-out-and-why",
        "eyebrow": "Budget rice cookers",
        "title": "What we left out, and why",
        "paragraphs": [
          "The Hamilton Beach 37518 is a good digital cooker. It checked in at $49.99 on 27 December 2026.",
          "That is one cent under this guide's ceiling. Including it would make the title a technicality, so it stays out.",
          "Fuzzy-logic favorites from our Top 10 guide are also out. They cost more than $50 and belong in that guide.",
          "Generic no-name cookers are out too. Without a maker manual, warranty and parts path, a low price is not value.",
          "If your budget stretches, read the Top 10 guide next. If size is your problem, read the Small Rice Cookers guide."
        ]
      },
      {
        "id": "brown-rice-quinoa-and-other-grains",
        "eyebrow": "Budget rice cookers",
        "title": "Brown rice, quinoa and other grains",
        "paragraphs": [
          "Budget cookers are judged on white rice, but most homes rotate grains. Brown rice is the first real test.",
          "Brown rice keeps its bran layer, so water absorbs slowly. It needs more water and a longer cycle than white rice.",
          "That is exactly what a brown-rice preset adjusts. The Aroma ARC-914SBD has one; the one-touch picks do not.",
          "On a one-touch cooker, brown rice still works. You add the extra water yourself and accept some trial and error.",
          "Quinoa cooks faster and needs less water than rice. Watch the first batch closely and note your ratio.",
          "Oatmeal foams, so fill the pot lower than you think. Makers list oatmeal as a use, but foam respects no manual.",
          "Sushi rice wants rinsing and a short rest after cooking. Keep the lid closed for ten minutes before seasoning.",
          "Jasmine and basmati are forgiving in every pick here. They are the grains budget cookers handle best."
        ]
      },
      {
        "id": "the-delay-timer-question",
        "eyebrow": "Budget rice cookers",
        "title": "The delay timer question",
        "paragraphs": [
          "Only the Aroma ARC-914SBD here offers a delay timer. It runs up to 15 hours.",
          "That suits rice loaded before work and ready at dinner. It also suits oatmeal ready at breakfast.",
          "Delay is not refrigeration, though. Rice and water sitting warm for hours is a food-safety decision, not just convenience.",
          "Dry rice and water alone are the safer delay load. Add perishables when you get home, not before you leave.",
          "Aroma advises against raw meat sitting on delay beyond two hours. Follow that line strictly.",
          "If you never plan meals ahead, the timer is worth nothing. Spend the difference on capacity or pot material instead."
        ]
      },
      {
        "id": "troubleshooting-the-first-three-batches",
        "eyebrow": "Budget rice cookers",
        "title": "Troubleshooting the first three batches",
        "paragraphs": [
          "Crunchy centers mean too little water or too little rest. Add a spoonful of water next time and rest ten minutes.",
          "Soggy rice means too much water or the wrong cup. Recheck the 180 ml rice cup before changing anything else.",
          "A scorched bottom layer means the batch was too small for the pot, or keep warm ran too long.",
          "Foam over the lid means unrinsed rice or an overfilled pot. Rinse, and stay below the maximum line.",
          "Rice stuck to a stainless pot is normal. Soak it in warm water while you eat; it releases without scrubbing.",
          "A switch that pops up early usually means the pot is not seated flat. Reseat it and check the heating plate for debris.",
          "Write your winning ratio on tape inside a cabinet door. Budget cooking rewards one recorded routine."
        ]
      },
      {
        "id": "buying-checklist-before-you-click",
        "eyebrow": "Budget rice cookers",
        "title": "Buying checklist before you click",
        "paragraphs": [
          "Confirm the exact model number on the listing. Suffix letters mark colors and variants, and prices differ by variant.",
          "Confirm the price is still under $50. If it is not, the pick has left this guide's promise.",
          "Check uncooked capacity, not the box headline. Then check the minimum batch against your smallest meal.",
          "Check what is in the box. Steamer basket, cup and spatula inclusions differ across these six picks.",
          "Measure your counter and cabinet. The RC516 is 11.5 inches square; the Dash Mini is about 6.5 inches wide.",
          "Check the warranty term and replacement pot availability. Two years of coverage beats a small price gap.",
          "Finally, check the return window. A cooker that scorches your usual batch should go back, not into a cabinet."
        ]
      },
      {
        "id": "cost-per-year-roughly",
        "eyebrow": "Budget rice cookers",
        "title": "Cost per year, roughly",
        "paragraphs": [
          "A budget cooker used three nights a week cooks about 150 batches a year. Even a $40 cooker is pennies per batch.",
          "Electricity is a rounding error at 200 to 500 watts. A batch uses a fraction of a kilowatt-hour.",
          "The real cost is a worn pot or a dead switch. That is why warranty and parts matter more than small price gaps.",
          "Treat the first cooker as tuition. Learn your household's true capacity and grains, then upgrade with evidence if you ever need to.",
          "Many homes never need to. A simple cooker that matches the routine outlasts a fancy one that fights it."
        ],
        "links": [
          {
            "label": "Top 10 rice cookers",
            "href": "/guides/top-10-rice-cookers"
          },
          {
            "label": "Best small rice cookers",
            "href": "/guides/best-small-rice-cooker"
          },
          {
            "label": "Best air fryers under $100",
            "href": "/guides/best-air-fryers-under-100"
          }
        ]
      }
    ],
    "criteria": [
      {
        "title": "Under $50, dated",
        "body": "Every pick checked in under $50 on 28\u201330 December 2026. A live price above $50 breaks this guide\u2019s promise."
      },
      {
        "title": "Uncooked cups, not box cups",
        "body": "A 6-cup box means 3 cups uncooked. Compare uncooked capacity and minimum batch, never headline numbers."
      },
      {
        "title": "Inner pot material",
        "body": "Ceramic coating, PFAS-free ceramic per maker, PTFE nonstick and bare stainless clean and age very differently."
      },
      {
        "title": "Controls you will use",
        "body": "One-touch for plain white rice; digital presets and delay timer only if you rotate grains or plan ahead."
      },
      {
        "title": "Steamer and box contents",
        "body": "Basket, cup and spatula inclusions differ. A steamer tray turns rice night into a one-plug meal."
      },
      {
        "title": "Warranty and parts",
        "body": "One to two years here. A replaceable pot and real warranty beat a small price gap."
      }
    ],
    "decisionRules": [
      "Small family, mixed grains, delay timer: Aroma ARC-914SBD.",
      "Couples, one switch, steamer basket: BLACK+DECKER RC506.",
      "Glass lid and ceramic pot: Aroma ARC-743-1NG.",
      "No coating at all: Elite Gourmet ERC006SS stainless.",
      "One person, dorm, tiny counter: Dash Mini DRCM200.",
      "Big family or meal prep volume: BLACK+DECKER RC516.",
      "Any pick above $50 live: wait for a sale or take the next pick down."
    ],
    "mistakes": [
      "Comparing cooked-cup box numbers as if they were uncooked capacity.",
      "Using a US cup instead of the 180 ml rice cup.",
      "Buying a 16-cup cooker for two-person nightly batches.",
      "Leaving rice on keep warm all evening.",
      "Assuming every nonstick pot is ceramic or PFAS-free.",
      "Ignoring variant pricing \u2014 color can change the deal.",
      "Trusting an undated price in a budget guide."
    ],
    "faqs": [
      {
        "question": "### What is the best budget rice cooker under $50?",
        "answer": "For most homes, the Aroma ARC-914SBD. It adds digital presets and a delay timer while staying under the ceiling in dated December 2026 checks."
      },
      {
        "question": "Is a $30 rice cooker good enough?",
        "answer": "For plain white rice, yes. One-touch models like the BLACK+DECKER RC506 cook consistently once your water ratio is right."
      },
      {
        "question": "How many cups do I need for two people?",
        "answer": "A 3-cup uncooked cooker, which makes about 6 cups cooked. That covers dinner for two plus leftovers."
      },
      {
        "question": "What does 6-cup capacity really mean?",
        "answer": "It means 6 cups cooked, from 3 cups uncooked. Box numbers almost always describe cooked rice."
      },
      {
        "question": "Can a budget rice cooker cook brown rice?",
        "answer": "Yes, with more water and more time. A preset helps, which is why the Aroma ARC-914SBD leads this list."
      },
      {
        "question": "Is a stainless steel inner pot better?",
        "answer": "It avoids coatings entirely and tolerates scrubbing. The trade is more sticking and more soaking after cooking."
      },
      {
        "question": "How long can rice stay on keep warm?",
        "answer": "Serve within an hour or two for quality. Aroma advises against holding food on keep warm beyond 12 hours."
      },
      {
        "question": "Do I need to rinse rice first?",
        "answer": "Rinsing removes surface starch and reduces clumping and foaming. It is optional, but it improves texture for most long-grain rice."
      },
      {
        "question": "Why is my rice soggy in a cheap cooker?",
        "answer": "Usually too much water, or a US cup used instead of the 180 ml rice cup. Fix the measure before blaming the cooker."
      },
      {
        "question": "Are prices in this guide current?",
        "answer": "They are dated checks from 28\u201330 December 2026. Amazon prices change often, so confirm the live price before ordering."
      },
      {
        "question": "Which pick is best for meal prep?",
        "answer": "The BLACK+DECKER RC516 for volume, or the Aroma ARC-914SBD for smaller batches with a delay timer."
      },
      {
        "question": "Which pick fits a dorm or tiny kitchen?",
        "answer": "The Dash Mini. It makes 2 cups cooked, draws 200 watts and stores in a small cabinet."
      }
    ],
    "contentType": "buying",
    "didYouKnow": [
      "A rice measuring cup holds about 180 ml, while a US cup holds about 240 ml \u2014 swapping them ruins the water ratio.",
      "A \"6-cup\" rice cooker holds 3 cups uncooked; the box number describes cooked rice.",
      "The Hamilton Beach 37518 checked in at $49.99 in December 2026 \u2014 one cent under $50 is a coin flip, so it is not in this guide.",
      "Aroma advises against leaving food on keep warm for more than 12 hours, and quality fades long before that."
    ]
  },
];
