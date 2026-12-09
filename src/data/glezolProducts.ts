// ============================================================================
// GLEZOL DETERGENTS — OFFICIAL PRODUCT CATALOG & PRICE LIST
// ============================================================================
// Price List Effective Date: 03/06/2026
// Contact: 077 939 7007 / 0717 288 288 | info@samsonholdings.lk
//
// GUIDE FOR UPDATES:
// - Products with `priceLKR: null` are currently shown as "Request Price"
//   with a direct WhatsApp Quote button. Replace `null` with a number
//   (e.g., `1450`) whenever you want to publish fixed prices for Automotive items.
// - Items using `/images/placeholders/...` can be swapped once individual photos
//   are added to `public/images/glezol/`.
// ============================================================================

export type GlezolCategory =
  | "All"
  | "Home & Kitchen"
  | "Floor & Bathroom"
  | "Laundry Care"
  | "Automotive Care"
  | "Combo Offers";

export interface ProductVariant {
  size: string;
  /** Numeric price in LKR, or `null` if quoted via WhatsApp */
  priceLKR: number | null;
  sku: string;
}

export interface GlezolProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<GlezolCategory, "All">;
  badge?: string;
  fragrance: string;
  inStock: boolean;
  description: string;
  image: string;
  isPlaceholderImage?: boolean;
  variants: ProductVariant[];
}

export const GLEZOL_PRICE_LIST_EFFECTIVE_DATE = "03/06/2026";

export const GLEZOL_CATEGORIES: GlezolCategory[] = [
  "All",
  "Home & Kitchen",
  "Floor & Bathroom",
  "Laundry Care",
  "Automotive Care",
  "Combo Offers",
];

export const GLEZOL_PRODUCTS: GlezolProduct[] = [
  // --------------------------------------------------------------------------
  // HOME, KITCHEN, FLOOR & LAUNDRY (Official Price List Effective 03/06/2026)
  // --------------------------------------------------------------------------
  {
    id: "hand-wash",
    name: "Glezol Hand Wash",
    subtitle: "Anti-Bacterial Total Clean Formula",
    category: "Home & Kitchen",
    badge: "Bestseller",
    fragrance: "Strawberry & Chamomile",
    inStock: true,
    description:
      "Gentle, effective, and moisturising anti-bacterial hand wash enriched with Strawberry & Chamomile fragrance. Safe for daily family, office, and hospitality use.",
    image: "/images/glezol/hand-wash.jpg",
    variants: [{ size: "4 L", priceLKR: 1450, sku: "GLZ-HW-4L" }],
  },
  {
    id: "dish-wash",
    name: "Glezol Dish Wash Liquid",
    subtitle: "Concentrated Grease-Cutting Formula",
    category: "Home & Kitchen",
    badge: "Top Seller",
    fragrance: "Lemon",
    inStock: true,
    description:
      "Specially formulated to remove stubborn cooking grease and oil effortlessly while remaining pH-balanced and gentle on hands.",
    image: "/images/glezol/dish-wash.jpg",
    variants: [{ size: "4 L", priceLKR: 1380, sku: "GLZ-DW-4L" }],
  },
  {
    id: "washing-liquid",
    name: "Glezol Turbo Washing Liquid",
    subtitle: "Ultra Clean Laundry Detergent",
    category: "Laundry Care",
    badge: "Popular",
    fragrance: "Araliya",
    inStock: true,
    description:
      "Removes dried-on stains, reveals vibrant colours, and restores radiant whites with a refreshing Sri Lankan Araliya fragrance.",
    image: "/images/glezol/washing-liquid.jpg",
    variants: [{ size: "4 L", priceLKR: 1750, sku: "GLZ-WL-4L" }],
  },
  {
    id: "fabric-softener",
    name: "Glezol Fabric Softener",
    subtitle: "Fibre Conditioning & Freshness Lock",
    category: "Laundry Care",
    fragrance: "Floral",
    inStock: true,
    description:
      "Keeps garments, towels, and hotel linens soft, static-free, and easy to iron with a long-lasting floral aroma.",
    // PLACEHOLDER: Replace with individual Fabric Softener product photo in public/images/glezol/
    image: "/images/placeholders/glezol-softener.svg",
    isPlaceholderImage: true,
    variants: [{ size: "4 L", priceLKR: 1800, sku: "GLZ-FS-4L" }],
  },
  {
    id: "clorex",
    name: "Glezol Clorex",
    subtitle: "Concentrated Germicidal Bleach",
    category: "Laundry Care",
    fragrance: "No Fragrance",
    inStock: true,
    description:
      "Concentrated whitening and sanitizing bleach that removes tough stains, disinfects surfaces, and keeps whites brighter longer.",
    image: "/images/glezol/clorex.jpg",
    variants: [{ size: "4 L", priceLKR: 900, sku: "GLZ-CL-4L" }],
  },
  {
    id: "tile-cleaner",
    name: "Glezol Tile Cleaner",
    subtitle: "Heavy-Duty Grout & Surface Shine",
    category: "Floor & Bathroom",
    fragrance: "Floral",
    inStock: true,
    description:
      "Formulated for ceramic and porcelain tiles—lifts grout haze, water deposits, and daily grime while leaving a clean floral scent.",
    // Note: Using uploaded Floor Cleaner bottle visual; swap if separate Tile Cleaner photo is added.
    image: "/images/glezol/floor-cleaner.jpg",
    variants: [{ size: "4 L", priceLKR: 1550, sku: "GLZ-TC-4L" }],
  },
  {
    id: "hard-floor-cleaner",
    name: "Glezol Hard Floor Cleaner",
    subtitle: "Deep-Action Heavy Duty Formula",
    category: "Floor & Bathroom",
    fragrance: "No Fragrance",
    inStock: true,
    description:
      "Heavy-duty cleaner designed to tackle efflorescence, hard water deposits, rust marks, and tough floor buildup.",
    image: "/images/glezol/floor-cleaner.jpg",
    variants: [{ size: "4 L", priceLKR: 1050, sku: "GLZ-HF-4L" }],
  },
  {
    id: "pinol",
    name: "Glezol Pinol",
    subtitle: "Multipurpose Pine Disinfectant",
    category: "Floor & Bathroom",
    badge: "Institutional",
    fragrance: "Pine",
    inStock: true,
    description:
      "Biodegradable multipurpose pine disinfectant that deep-cleans and deodorizes floors, drains, hospitals, offices, and homes.",
    image: "/images/glezol/pinol.jpg",
    variants: [{ size: "4 L", priceLKR: 900, sku: "GLZ-PN-4L" }],
  },
  {
    id: "toilet-bowl-cleaner",
    name: "Glezol Toilet Bowl Cleaner",
    subtitle: "Descaling & Germ-Shield Gel",
    category: "Floor & Bathroom",
    fragrance: "Lavender",
    inStock: true,
    description:
      "Thick clinging formula removes tough bowl stains and limescale while leaving a clean Lavender freshness.",
    // PLACEHOLDER: Replace with individual Toilet Bowl Cleaner photo in public/images/glezol/
    image: "/images/placeholders/glezol-floor.svg",
    isPlaceholderImage: true,
    variants: [{ size: "4 L", priceLKR: 950, sku: "GLZ-TB-4L" }],
  },
  {
    id: "glass-cleaner",
    name: "Glezol Glass Cleaner",
    subtitle: "Streak-Free Optical Clarity",
    category: "Home & Kitchen",
    fragrance: "Jasmine",
    inStock: true,
    description:
      "Crystal-clear glass and mirror cleaner infused with Jasmine fragrance for fast-drying, smudge-free shine.",
    // PLACEHOLDER: Replace with individual Glass Cleaner photo in public/images/glezol/
    image: "/images/placeholders/glezol-glass.svg",
    isPlaceholderImage: true,
    variants: [{ size: "4 L", priceLKR: 900, sku: "GLZ-GC-4L" }],
  },
  {
    id: "air-freshener",
    name: "Glezol Air Freshener",
    subtitle: "Long-Lasting Ambient Mist",
    category: "Home & Kitchen",
    fragrance: "Lavender, Jasmine & Cinnamon",
    inStock: true,
    description:
      "Signature blend of Lavender, Jasmine, and Sri Lankan Cinnamon—ideal for lobbies, offices, banquet halls, and homes.",
    // PLACEHOLDER: Replace with individual Air Freshener photo in public/images/glezol/
    image: "/images/placeholders/glezol-kitchen.svg",
    isPlaceholderImage: true,
    variants: [{ size: "4 L", priceLKR: 1550, sku: "GLZ-AF-4L" }],
  },

  // --------------------------------------------------------------------------
  // SPECIAL VALUE COMBO PACKS (From Uploaded Product Photos)
  // --------------------------------------------------------------------------
  {
    id: "combo-hand-dish",
    name: "Home Kitchen Duo (Hand Wash + Dish Wash)",
    subtitle: "4L Strawberry Hand Wash + 4L Lemon Dish Wash",
    category: "Combo Offers",
    badge: "Value Duo",
    fragrance: "Strawberry & Lemon",
    inStock: true,
    description:
      "Popular household bundle pairing Glezol Anti-Bacterial Hand Wash (4L) and Glezol Dish Wash Liquid (4L) — ideal for home kitchens and gifting.",
    image: "/images/glezol/combo-hand-dish.jpg",
    variants: [{ size: "4 L + 4 L Pack", priceLKR: 1850, sku: "GLZ-CMB-HD" }],
  },
  {
    id: "combo-turbo-clorex",
    name: "Laundry Power Duo (Turbo + Clorex)",
    subtitle: "4L Turbo Washing Liquid + 4L Clorex Bleach",
    category: "Combo Offers",
    badge: "Laundry Duo",
    fragrance: "Araliya & Unscented",
    inStock: true,
    description:
      "Complete laundry care duo pairing Glezol Turbo Washing Liquid (4L) and Glezol Germicidal Clorex (4L) for brighter whites and deep stain removal.",
    image: "/images/glezol/combo-turbo-clorex.jpg",
    variants: [{ size: "4 L + 4 L Pack", priceLKR: 2250, sku: "GLZ-CMB-TC" }],
  },

  // --------------------------------------------------------------------------
  // AUTOMOTIVE CARE RANGE (Unit Prices Open for Direct Quote / Custom Pricing)
  // --------------------------------------------------------------------------
  {
    id: "tire-shine",
    name: "Glezol Extreme Tyre Shine",
    subtitle: "Silicone-Base Wet Gloss & UV Protection",
    category: "Automotive Care",
    badge: "Auto Pro",
    fragrance: "Neutral",
    inStock: true,
    description:
      "Non-greasy formula that prevents fading and cracking of tyres while delivering a rich, long-lasting wet gloss without attracting dust.",
    image: "/images/glezol/tyre-shine.jpg",
    variants: [
      // PLACEHOLDER: Replace `priceLKR: null` with numeric price when fixed
      { size: "4 L", priceLKR: null, sku: "GLZ-TS-4L" },
    ],
  },
  {
    id: "car-wash",
    name: "Glezol Car Wash Concentrate",
    subtitle: "3X High-Foam Paint-Safe Shampoo",
    category: "Automotive Care",
    badge: "Auto Pro",
    fragrance: "Standard",
    inStock: true,
    description:
      "Rich-lather automotive shampoo for service stations and car detailing bays. Available in 4L and 10L commercial cans.",
    image: "/images/glezol/hero-lineup.jpg",
    variants: [
      // PLACEHOLDER: Replace `priceLKR: null` with numeric prices when fixed
      { size: "4 L", priceLKR: null, sku: "GLZ-CW-4L" },
      { size: "10 L", priceLKR: null, sku: "GLZ-CW-10L" },
    ],
  },
  {
    id: "undercarriage-wash",
    name: "Glezol Undercarriage Wash",
    subtitle: "Heavy-Duty Chassis & Mud Remover",
    category: "Automotive Care",
    fragrance: "Standard",
    inStock: true,
    description:
      "High-alkaline wash formulated for service bays to strip road tar, grease, and red-soil buildup from vehicle undercarriages.",
    image: "/images/glezol/hero-lineup.jpg",
    variants: [{ size: "10 L", priceLKR: null, sku: "GLZ-UW-10L" }],
  },
  {
    id: "undercarriage-powder",
    name: "Glezol Undercarriage Powder",
    subtitle: "Concentrated Degreasing Powder",
    category: "Automotive Care",
    fragrance: "Standard",
    inStock: true,
    description:
      "High-strength 1 Kg degreasing powder designed for heavy commercial vehicle bays and tough chassis grime.",
    // PLACEHOLDER: Replace with individual Undercarriage Powder photo if available
    image: "/images/placeholders/glezol-bulk.svg",
    isPlaceholderImage: true,
    variants: [{ size: "1 Kg", priceLKR: null, sku: "GLZ-UP-1KG" }],
  },
  {
    id: "dashboard-shine",
    name: "Glezol Dashboard Shine",
    subtitle: "Interior Vinyl & Trim Polish",
    category: "Automotive Care",
    fragrance: "Fresh",
    inStock: true,
    description:
      "Restores satin finish to dashboards, door panels, and interior vinyl while protecting against tropical sun cracking.",
    image: "/images/glezol/hero-lineup.jpg",
    variants: [{ size: "4 L", priceLKR: null, sku: "GLZ-DS-4L" }],
  },
  {
    id: "upholstery-cleaner",
    name: "Glezol Upholstery Cleaner",
    subtitle: "Automotive Interior & Fabric Foam",
    category: "Automotive Care",
    fragrance: "Fresh",
    inStock: true,
    description:
      "Deep-cleaning interior cleaner safe for car seats, roof liners, carpets, and fabric trims.",
    image: "/images/glezol/hero-lineup.jpg",
    variants: [{ size: "4 L", priceLKR: null, sku: "GLZ-UC-4L" }],
  },
];

export function formatLKR(amount: number | null): string {
  if (amount === null) return "Request Price";
  return `Rs. ${amount.toLocaleString("en-LK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
