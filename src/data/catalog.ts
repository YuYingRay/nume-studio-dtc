import type { MarketPriceMap } from "@/lib/geo-pricing";

export type ColorwayId = "natural-nume" | "saddle-walnut" | "tea-core-black";

export interface ColorwayOption {
  id: ColorwayId;
  name: string;
  zhLabel: string;
  swatchHex: string;
  edgeHex: string;
  patinaNote: string;
  primaryImage: string;
  hoverImage: string;
  gallery: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  indexCode: string;
  name: string;
  subtitle: string;
  zhTitle: string;
  tagline: string;
  description: string;
  editorialNote: string;
  prices: MarketPriceMap;
  ukDutyPinNote?: string;
  batchCode: string;
  batchReserved: number;
  batchTotal: number;
  shipsWindow: string;
  lastCode: string;
  leatherSpec: string;
  outsoleSpec: string;
  weightGrams: number;
  rating: number;
  reviewCount: number;
  colorways: ColorwayOption[];
  specs: ProductSpec[];
}

export interface SizeMapping {
  eu: number;
  usMen: string;
  usWomen: string;
  uk: string;
  footLengthCm: number;
  lowStock?: boolean;
}

export interface CutawayHotspot {
  id: string;
  number: string;
  title: string;
  zhTitle: string;
  metric: string;
  xPercent: number;
  yPercent: number;
  summary: string;
  engineeringDetail: string;
  supplierSpec: string;
}

export interface PatinaStage {
  day: number;
  label: string;
  zhLabel: string;
  hex: string;
  uvHours: string;
  oilSaturation: string;
  suppleness: string;
  caption: string;
}

export interface ArchiveItem {
  id: string;
  archiveCode: string;
  productSlug: string;
  title: string;
  colorwayName: string;
  euSize: number;
  usSizeLabel: string;
  conditionGrade: string;
  conditionNote: string;
  retailPrices: MarketPriceMap;
  archivePrices: MarketPriceMap;
  image: string;
  patinaAge: string;
}

export interface LookbookStory {
  id: string;
  issueNumber: string;
  title: string;
  location: string;
  patinaDay: string;
  narrative: string;
  stylingNote: string;
  featuredSlug: string;
  featuredLabel: string;
  featuredColor: ColorwayId;
  image: string;
}

export const UNISEX_SIZE_CHART: SizeMapping[] = [
  { eu: 36, usMen: "4.5", usWomen: "6", uk: "3.5", footLengthCm: 22.8 },
  { eu: 37, usMen: "5", usWomen: "6.5", uk: "4", footLengthCm: 23.5 },
  { eu: 38, usMen: "6", usWomen: "7.5", uk: "5", footLengthCm: 24.2 },
  { eu: 39, usMen: "6.5", usWomen: "8", uk: "5.5", footLengthCm: 24.8 },
  { eu: 40, usMen: "7", usWomen: "8.5", uk: "6", footLengthCm: 25.5 },
  { eu: 41, usMen: "8", usWomen: "9.5", uk: "7", footLengthCm: 26.2 },
  { eu: 42, usMen: "9", usWomen: "10.5", uk: "8", footLengthCm: 26.8, lowStock: true },
  { eu: 43, usMen: "10", usWomen: "11.5", uk: "9", footLengthCm: 27.5, lowStock: true },
  { eu: 44, usMen: "11", usWomen: "12.5", uk: "10", footLengthCm: 28.2 },
  { eu: 45, usMen: "12", usWomen: "13.5", uk: "11", footLengthCm: 28.9 },
  { eu: 46, usMen: "13", usWomen: "14.5", uk: "12", footLengthCm: 29.6, lowStock: true },
];

export const CARE_KIT_PRODUCT = {
  id: "nume-patina-starter-kit",
  slug: "patina-starter-kit",
  name: "Patina Care & Cedar Starter Kit",
  zhSubtitle: "天然蜂蜡护皮膏 + 马毛刷 + 雪松木鞋撑开荒套装",
  shortDesc: "Organic Beeswax Balm (50ml) · Beechwood Horsehair Brush · Aromatic Red Cedar Shoe Trees",
  prices: {
    US: 29,
    UK: 22,
    AU: 44,
    EU: 27,
  } satisfies MarketPriceMap,
  compareAtPrices: {
    US: 48,
    UK: 38,
    AU: 72,
    EU: 45,
  } satisfies MarketPriceMap,
  image: "/images/care-kit.png",
};

export const PRODUCTS: Product[] = [
  {
    id: "nume-01-gat",
    slug: "gat-nume",
    indexCode: "01",
    name: "01 / GAT Nume",
    subtitle: "Deconstructed Veg-Tan German Army Trainer",
    zhTitle: "解构植鞣德训鞋",
    tagline: "1.5mm LWG semi-waxed veg-tan cowhide on our Dongguan cushioned crepe cupsole.",
    description:
      "A study in raw structure and lived-in transformation. Reinterpreting the 1970s German Army Trainer with unburnished raw-edge panelling inspired by contemporary Shanghai minimalism and the undyed vegetable-tanned soul of Tokyo artisanal leathercraft.",
    editorialNote:
      "Unlike $800 leather-soled collector tributes that punish daily walks, 01 / GAT Nume hides an embedded dual-density EVA heel wedge inside a sidewall-stitched natural gum crepe cupsole—delivering immediate step-in softness while the upper records every mile in warm amber patina.",
    prices: {
      US: 175,
      UK: 134,
      AU: 265,
      EU: 165,
    },
    ukDutyPinNote: "Pinned at £134 — legally below the £135 UK customs duty line.",
    batchCode: "FOUNDING BATCH #01",
    batchReserved: 164,
    batchTotal: 200,
    shipsWindow: "Ships in 15–18 Days",
    lastCode: "LAST EU-D26 (D/E Fit)",
    leatherSpec: "1.5mm LWG Gold Veg-Tan Cowhide",
    outsoleSpec: "Stitched Natural Crepe + Embedded EVA",
    weightGrams: 410,
    rating: 4.9,
    reviewCount: 48,
    colorways: [
      {
        id: "natural-nume",
        name: "Natural Nume",
        zhLabel: "原色初生",
        swatchHex: "#E9DAC2",
        edgeHex: "#C89D6C",
        patinaNote: "Evolves from pale biscuit-ivory to honey amber (#B87333) in 90 days.",
        primaryImage: "/images/gat-natural-side.png",
        hoverImage: "/images/gat-natural-alt.png",
        gallery: [
          "/images/gat-natural-side.png",
          "/images/gat-natural-alt.png",
          "/images/patina-day01.png",
          "/images/cutaway-teardown.png",
        ],
      },
      {
        id: "saddle-walnut",
        name: "Saddle Walnut",
        zhLabel: "胡桃棕",
        swatchHex: "#9A5B2F",
        edgeHex: "#5E351B",
        patinaNote: "Pre-warmed in natural chestnut & mimosa bark tannins; deepens into burnished espresso.",
        primaryImage: "/images/gat-walnut-side.png",
        hoverImage: "/images/gat-natural-alt.png",
        gallery: [
          "/images/gat-walnut-side.png",
          "/images/gat-natural-alt.png",
          "/images/cutaway-teardown.png",
        ],
      },
      {
        id: "tea-core-black",
        name: "Tea-Core Black",
        zhLabel: "茶芯黑",
        swatchHex: "#241F1C",
        edgeHex: "#8C5832",
        patinaNote: "Surface-dyed black over a warm walnut veg-tan core; high-friction creases reveal amber depth.",
        primaryImage: "/images/gat-black-side.png",
        hoverImage: "/images/gat-natural-alt.png",
        gallery: [
          "/images/gat-black-side.png",
          "/images/gat-natural-alt.png",
          "/images/cutaway-teardown.png",
        ],
      },
    ],
    specs: [
      { label: "Upper Leather", value: "1.5mm LWG Full-Grain Semi-Waxed Veg-Tan Cowhide + Raw Suede T-Toe" },
      { label: "Interior Lining", value: "100% Chrome-Free Breathable Calfskin (Sockless Ready)" },
      { label: "Footbed", value: "Removable Ortholite® Arch Cushion · Veg-Tan Leather Top Sheet" },
      { label: "Outsole Platform", value: "Dongguan Shared European Crepe Cupsole + 360° Sidewall Stitch + Internal EVA" },
      { label: "Laces & Hardware", value: "Organic Waxed Cotton Flat Laces · Uncoated Raw Leather Edge" },
      { label: "Hide Yield", value: "3.55 sq.ft Hand-Selected Per Pair (~28% Natural Blemish Avoidance)" },
    ],
  },
  {
    id: "nume-02-nogi",
    slug: "nogi-low",
    indexCode: "02",
    name: "02 / Nogi Low",
    subtitle: "Low-Profile Retro Training Sneaker",
    zhTitle: "薄底复古训练鞋",
    tagline: "Elongated architectural silhouette with asymmetrical raw-edge tongue and featherweight crepe sole.",
    description:
      "Distilled to a whisper-thin silhouette engineered for fluid wide-leg trousers and unhurried movement. Crafted on our shared Dongguan European last with an asymmetrical skived tongue and stripped-back quarter panels that mold to your foot within three wears.",
    editorialNote:
      "Built for Clean Fit wardrobes tired of mass-produced synthetic trainers. The low-slung profile delivers quiet-luxury poise while the natural vegetable-tanned leather transforms every exposure to sunlight into an unrepeatable tonal gradient.",
    prices: {
      US: 175,
      UK: 134,
      AU: 265,
      EU: 165,
    },
    ukDutyPinNote: "Pinned at £134 — legally below the £135 UK customs duty line.",
    batchCode: "FOUNDING BATCH #01",
    batchReserved: 148,
    batchTotal: 200,
    shipsWindow: "Ships in 15–18 Days",
    lastCode: "LAST EU-D26 SLIM",
    leatherSpec: "1.45mm LWG Soft-Milled Veg-Tan",
    outsoleSpec: "Low-Profile Crepe + Internal EVA Core",
    weightGrams: 365,
    rating: 4.9,
    reviewCount: 34,
    colorways: [
      {
        id: "natural-nume",
        name: "Natural Nume",
        zhLabel: "原色初生",
        swatchHex: "#E9DAC2",
        edgeHex: "#C89D6C",
        patinaNote: "Soft-milled raw veg-tan leather that develops luminous golden-honey creases quickly.",
        primaryImage: "/images/nogi-natural-side.png",
        hoverImage: "/images/nogi-natural-alt.png",
        gallery: [
          "/images/nogi-natural-side.png",
          "/images/nogi-natural-alt.png",
          "/images/lookbook-2.png",
          "/images/cutaway-teardown.png",
        ],
      },
      {
        id: "saddle-walnut",
        name: "Saddle Walnut",
        zhLabel: "胡桃棕",
        swatchHex: "#9A5B2F",
        edgeHex: "#5E351B",
        patinaNote: "Sun-kissed walnut undertone with tonal waxed seams and natural gum outsole.",
        primaryImage: "/images/nogi-walnut-side.png",
        hoverImage: "/images/nogi-natural-alt.png",
        gallery: [
          "/images/nogi-walnut-side.png",
          "/images/nogi-natural-alt.png",
          "/images/cutaway-teardown.png",
        ],
      },
      {
        id: "tea-core-black",
        name: "Tea-Core Black",
        zhLabel: "茶芯黑",
        swatchHex: "#241F1C",
        edgeHex: "#8C5832",
        patinaNote: "Matte black pigment over natural veg-tan leather—designed to reveal warm bronze edges with wear.",
        primaryImage: "/images/nogi-black-side.png",
        hoverImage: "/images/nogi-natural-alt.png",
        gallery: [
          "/images/nogi-black-side.png",
          "/images/nogi-natural-alt.png",
          "/images/cutaway-teardown.png",
        ],
      },
    ],
    specs: [
      { label: "Upper Leather", value: "1.45mm LWG Full-Grain Semi-Waxed Veg-Tan Cowhide" },
      { label: "Interior Lining", value: "Supple Chrome-Free Calfskin Heel & Quarter Lining" },
      { label: "Footbed", value: "Contoured Ortholite® Arch Support · Veg-Tan Leather Cover" },
      { label: "Outsole Platform", value: "Shared Dongguan European Crepe Cupsole + Low-Profile Heel Wrap" },
      { label: "Laces & Hardware", value: "5mm Flat Waxed Organic Cotton Laces · Blind Eyelets" },
      { label: "Weight", value: "365g per shoe (Size EU 42) — All-Day Commute Tuned" },
    ],
  },
  {
    id: "nume-03-derby",
    slug: "atelier-derby",
    indexCode: "03",
    name: "03 / Atelier Derby",
    subtitle: "Minimalist Hand-Moc Commuter Derby",
    zhTitle: "极简手工马克线通勤鞋",
    tagline: "Hand-stitched apron seam meets cushioned sneaker architecture for effortless studio-to-dinner wear.",
    description:
      "Bridging artisanal Japanese leather shoes and effortless modern commuting. Built on the exact same European-contoured cushioned cupsole platform as our trainers, finished with a hand-sewn waxed moccasin apron seam and 3-eyelet open derby lacing.",
    editorialNote:
      "Dress-shoe silhouette, sneaker comfort, raw leather honesty. Ideal alongside tailored wool trousers or raw selvedge denim when a conventional derby feels stiff and a white sneaker feels too casual.",
    prices: {
      US: 185,
      UK: 134,
      AU: 279,
      EU: 175,
    },
    ukDutyPinNote: "Founding Batch UK cap pinned at £134 to stay under the £135 UK duty-free threshold.",
    batchCode: "FOUNDING BATCH #01",
    batchReserved: 121,
    batchTotal: 150,
    shipsWindow: "Ships in 15–18 Days",
    lastCode: "LAST EU-D26 COMFORT",
    leatherSpec: "1.6mm LWG Full-Grain Veg-Tan",
    outsoleSpec: "Stitched Crepe Cupsole + EVA Wedge",
    weightGrams: 435,
    rating: 5.0,
    reviewCount: 27,
    colorways: [
      {
        id: "natural-nume",
        name: "Natural Nume",
        zhLabel: "原色初生",
        swatchHex: "#E9DAC2",
        edgeHex: "#C89D6C",
        patinaNote: "Substantial 1.6mm raw vacchetta that polishes into rich honey saddle leather.",
        primaryImage: "/images/derby-natural-side.png",
        hoverImage: "/images/derby-natural-alt.png",
        gallery: [
          "/images/derby-natural-side.png",
          "/images/derby-natural-alt.png",
          "/images/cutaway-teardown.png",
        ],
      },
      {
        id: "saddle-walnut",
        name: "Saddle Walnut",
        zhLabel: "胡桃棕",
        swatchHex: "#9A5B2F",
        edgeHex: "#5E351B",
        patinaNote: "Aged cognac-walnut tone finished by hand with carnauba & natural beeswax.",
        primaryImage: "/images/derby-walnut-side.png",
        hoverImage: "/images/derby-natural-alt.png",
        gallery: [
          "/images/derby-walnut-side.png",
          "/images/derby-natural-alt.png",
          "/images/lookbook-3.png",
          "/images/cutaway-teardown.png",
        ],
      },
      {
        id: "tea-core-black",
        name: "Tea-Core Black",
        zhLabel: "茶芯黑",
        swatchHex: "#241F1C",
        edgeHex: "#8C5832",
        patinaNote: "Architectural matte black with exposed brown hand-skived moc-seam edges.",
        primaryImage: "/images/derby-black-side.png",
        hoverImage: "/images/derby-natural-alt.png",
        gallery: [
          "/images/derby-black-side.png",
          "/images/derby-natural-alt.png",
          "/images/cutaway-teardown.png",
        ],
      },
    ],
    specs: [
      { label: "Upper Leather", value: "1.6mm LWG Full-Grain Semi-Waxed Veg-Tan Cowhide" },
      { label: "Apron Construction", value: "Hand-Stitched Waxed Heavy-Gauge Moc Seam" },
      { label: "Interior Lining", value: "Full Chrome-Free Calfskin Glove Lining" },
      { label: "Footbed", value: "Ortholite® High-Rebound Arch Insole + Veg-Tan Top Cover" },
      { label: "Outsole Platform", value: "Shared Dongguan Stitched Crepe Cupsole + Embedded EVA" },
      { label: "Laces", value: "3mm Round Waxed Organic Cotton Cord Laces" },
    ],
  },
];

export const CUTAWAY_HOTSPOTS: CutawayHotspot[] = [
  {
    id: "upper",
    number: "01",
    title: "1.5mm LWG Semi-Waxed Veg-Tan Cowhide",
    zhTitle: "1.5mm LWG 头层微蜡植鞣牛皮",
    metric: "1.5mm Full-Grain · 0% Chrome",
    xPercent: 58,
    yPercent: 34,
    summary:
      "Full-grain vegetable-tanned cowhide drummed with mimosa and quebracho tree bark tannins—lightly infused with natural beeswax for day-one splash resilience without blocking sunlight patina.",
    engineeringDetail:
      "Each pair requires 3.55 sq.ft of hide because our Dongguan cutters manually bypass stretch marks, insect scars, and loose belly grain (~28% natural yield loss). Zero plastic polyurethane topcoat.",
    supplierSpec: "LWG Gold-Rated Tannery · Heavy-Metal Free · EN ISO 17075 Certified",
  },
  {
    id: "lining",
    number: "02",
    title: "Chrome-Free Breathable Calfskin Lining",
    zhTitle: "无铬透气小牛皮内里",
    metric: "0.9mm Uncoated Calfskin",
    xPercent: 31,
    yPercent: 45,
    summary:
      "Every millimeter touching your foot is lined in silky, uncoated chrome-free calfskin rather than sweat-trapping mesh or synthetic PU.",
    engineeringDetail:
      "Naturally wicks moisture, molds cleanly around the Achilles and heel cup to eliminate blister break-in, and remains odor-resistant even when worn sockless in summer.",
    supplierSpec: "Vegetable & Zeolite Tanned · Zero Formaldehyde · Hypoallergenic",
  },
  {
    id: "footbed",
    number: "03",
    title: "Ortholite® Arch-Support Leather Footbed",
    zhTitle: "Ortholite 足弓鞋垫",
    metric: "8mm Contoured Arch + Veg-Tan Top",
    xPercent: 44,
    yPercent: 64,
    summary:
      "Open-cell Ortholite® cushioning sculpted to European arch geometry, laminated under a real vegetable-tanned leather top sheet that molds to your footprint.",
    engineeringDetail:
      "Retains over 95% of its bounce after 12 months of daily wear and is fully removable so you can swap in custom orthotics or refresh after years of use.",
    supplierSpec: "Dual-Density Rebound Foam · Removable · Sweat-Absorbent Top Layer",
  },
  {
    id: "outsole",
    number: "04",
    title: "Embedded EVA Cushioned Crepe Cupsole",
    zhTitle: "内嵌 EVA 缓震生胶大底",
    metric: "360° Sidewall Stitch + EVA Wedge",
    xPercent: 28,
    yPercent: 74,
    summary:
      "Why we rejected rigid leather outsoles: a high-traction natural honey gum rubber cupsole concealing an internal lightweight EVA shock-absorption core.",
    engineeringDetail:
      "Both cemented and 360-degree sidewall-stitched to the upper for multi-year durability, wet-pavement grip, and all-day 15,000-step comfort straight out of the box.",
    supplierSpec: "62A Shore Natural Rubber + 48C Internal EVA Heel Wedge · EU-D26 Mold",
  },
];

export const PATINA_STAGES: PatinaStage[] = [
  {
    day: 1,
    label: "Day 01 · Raw Natural Nume",
    zhLabel: "Day 01 初生原色",
    hex: "#F2E6D3",
    uvHours: "0 hrs UV Exposure",
    oilSaturation: "Factory Semi-Wax Seal (12%)",
    suppleness: "Crisp Architectural Structure",
    caption:
      "Unbleached creamy-ivory hide fresh from the Dongguan bench. Subtle pores and natural grain remain completely unobstructed by plastic paint.",
  },
  {
    day: 90,
    label: "Day 90 · Beeswax Amber",
    zhLabel: "Day 90 琥珀蜜蜡",
    hex: "#B87333",
    uvHours: "~140 hrs Daylight",
    oilSaturation: "Natural Hand & Beeswax Conditioning (58%)",
    suppleness: "Custom-Molded Vamp & Soft Creases",
    caption:
      "UV oxidation and a single coat of organic beeswax awaken warm honey-amber undertones—the unmistakable signature of authentic vegetable-tanned leather.",
  },
  {
    day: 180,
    label: "Day 180 · Deep Aged Bronze",
    zhLabel: "Day 180 深古铜包浆",
    hex: "#6B3E20",
    uvHours: "300+ hrs Daylight",
    oilSaturation: "Rich Luster Patina (92%)",
    suppleness: "Second-Skin Glove Fit",
    caption:
      "Burnished mahogany and antique bronze highlights along flex zones, shaped solely by your stride, climate, and rituals. No two pairs ever age alike.",
  },
];

export const LOOKBOOK_STORIES: LookbookStory[] = [
  {
    id: "story-01",
    issueNumber: "STORY 01 / PATINA ARCHIVE",
    title: "Raw Selvedge & Day-45 Nume",
    location: "Williamsburg, New York",
    patinaDay: "DAY 45 WEAR LOG",
    narrative:
      "Paired with 14oz Okayama unwashed selvedge denim. Light indigo crocking along the collar meets sun-warmed honey leather—a dialogue between two living Japanese craft traditions engineered for city pavement.",
    stylingNote: "Worn true-to-size (EU 42 / US 9M) with single-cuff relaxed straight denim.",
    featuredSlug: "gat-nume",
    featuredLabel: "01 / GAT Nume — Natural Nume",
    featuredColor: "natural-nume",
    image: "/images/lookbook-1.png",
  },
  {
    id: "story-02",
    issueNumber: "STORY 02 / ARCHITECTURAL STILLNESS",
    title: "Heavy Linen & Low-Profile Geometry",
    location: "Fitzroy, Melbourne",
    patinaDay: "DAY 18 WEAR LOG",
    narrative:
      "Fluid ivory linen trousers demand a narrow, unhurried footprint. 02 / Nogi Low drops the visual profile by 6mm while keeping full internal EVA support beneath a whisper-thin crepe edge.",
    stylingNote: "Unisex silhouette styled in EU 38 (US 7.5W) with floor-grazing linen.",
    featuredSlug: "nogi-low",
    featuredLabel: "02 / Nogi Low — Natural Nume",
    featuredColor: "natural-nume",
    image: "/images/lookbook-2.png",
  },
  {
    id: "story-03",
    issueNumber: "STORY 03 / WEATHERED COMMUTE",
    title: "Overcast Limestone & Semi-Waxed Walnut",
    location: "Shoreditch, London",
    patinaDay: "DAY 72 WEAR LOG",
    narrative:
      "London drizzle tests every raw leather shoe. Our semi-waxed Saddle Walnut finish beads light rain effortlessly while the hand-stitched moccasin apron elevates tailored charcoal wool.",
    stylingNote: "Protected at £134 UK duty-free pricing. Conditioned once with beeswax balm.",
    featuredSlug: "atelier-derby",
    featuredLabel: "03 / Atelier Derby — Saddle Walnut",
    featuredColor: "saddle-walnut",
    image: "/images/lookbook-3.png",
  },
];

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "arch-01",
    archiveCode: "ARC-014",
    productSlug: "gat-nume",
    title: "01 / GAT Nume — Studio Try-On",
    colorwayName: "Natural Nume (Day-12 Sun Warmth)",
    euSize: 42,
    usSizeLabel: "US 9M / 10.5W",
    conditionGrade: "Grade B+ · Carpet Try-On",
    conditionNote:
      "Light right-toe flex crease from indoor editorial fitting and 10 days of studio window light. Unworn outdoors; soles 100% pristine.",
    retailPrices: { US: 175, UK: 134, AU: 265, EU: 165 },
    archivePrices: { US: 95, UK: 74, AU: 145, EU: 89 },
    image: "/images/archive-sample-1.png",
    patinaAge: "Pre-Warmed ~12 Days",
  },
  {
    id: "arch-02",
    archiveCode: "ARC-019",
    productSlug: "nogi-low",
    title: "02 / Nogi Low — Showroom Sample",
    colorwayName: "Saddle Walnut (Early Luster)",
    euSize: 41,
    usSizeLabel: "US 8M / 9.5W",
    conditionGrade: "Grade B+ · Studio Sample",
    conditionNote:
      "Used for Lookbook 02 studio stills. Subtle hand-rubbed amber luster on left quarter and minor try-on vamp fold. Dispatches within 48h.",
    retailPrices: { US: 175, UK: 134, AU: 265, EU: 165 },
    archivePrices: { US: 95, UK: 74, AU: 145, EU: 89 },
    image: "/images/archive-sample-2.png",
    patinaAge: "Studio Luster Sample",
  },
  {
    id: "arch-03",
    archiveCode: "ARC-023",
    productSlug: "gat-nume",
    title: "01 / GAT Nume — Size Exchange Pair",
    colorwayName: "Natural Nume (Gentle Crease)",
    euSize: 43,
    usSizeLabel: "US 10M / 11.5W",
    conditionGrade: "Grade B · Inspected Hub Pair",
    conditionNote:
      "Returned via our Los Angeles Hub for half-size exchange after indoor carpet try-on. Sanitized, cedar-treed, and ready for immediate dispatch.",
    retailPrices: { US: 175, UK: 134, AU: 265, EU: 165 },
    archivePrices: { US: 95, UK: 74, AU: 145, EU: 89 },
    image: "/images/archive-sample-1.png",
    patinaAge: "Indoor Try-On · Pristine Sole",
  },
  {
    id: "arch-04",
    archiveCode: "ARC-027",
    productSlug: "atelier-derby",
    title: "03 / Atelier Derby — Patina Test Pair",
    colorwayName: "Saddle Walnut (Beeswax Buffed)",
    euSize: 40,
    usSizeLabel: "US 7M / 8.5W",
    conditionGrade: "Grade B+ · Atelier QC Sample",
    conditionNote:
      "Hand-buffed with one demonstration coat of NUME beeswax balm during Dongguan QC filming. Rich cognac glow; zero outdoor wear.",
    retailPrices: { US: 185, UK: 134, AU: 279, EU: 175 },
    archivePrices: { US: 95, UK: 74, AU: 145, EU: 89 },
    image: "/images/derby-walnut-side.png",
    patinaAge: "Hand-Waxed Atelier Sample",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
