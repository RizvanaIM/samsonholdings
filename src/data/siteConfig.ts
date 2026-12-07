// ============================================================================
// SAMSON HOLDINGS (PVT) LTD. — CENTRAL SITE CONFIGURATION
// ============================================================================
// Commercial Standard Navy Blue, Gold & White Theme
// Edit this file to update company contact details, social links, brand logos,
// sector descriptions, and WhatsApp order numbers across the entire website.
// ============================================================================

export const SITE_CONFIG = {
  companyName: "Samson Holdings (Pvt) Ltd.",
  shortName: "Samson Holdings",
  tagline: "Manufacturing & Importing Excellence Since the Mid-1990s",
  established: "Mid-1990s",
  district: "Mawanella, Kegalle District, Sri Lanka",

  // Official Logos (uploaded & stored inside public/images/)
  logoPath: "/images/samson-logo.png",
  glezolLogoPath: "/images/glezol-logo.jpg",

  contact: {
    address: "140 Courts Road, Mawanella 71500, Sri Lanka",
    phoneDisplay: "+94 354 545 845",
    phoneHref: "tel:+94354545845",

    // Glezol & Sales Hotlines from Price List
    mobilePrimaryDisplay: "077 939 7007",
    mobilePrimaryHref: "tel:+94779397007",
    mobileSecondaryDisplay: "0717 288 288",
    mobileSecondaryHref: "tel:+94717288288",

    email: "info@samsonholdings.lk",

    // Official WhatsApp number (international format without '+' or spaces)
    // Using 077 939 7007 -> "94779397007". Change to "94717288288" if preferred.
    whatsappNumber: "94779397007",

    hours: [
      { days: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
      { days: "Saturday", time: "8:00 AM – 2:00 PM" },
      { days: "Sunday & Poya Days", time: "Closed" },
    ],

    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=140+Courts+Road,+Mawanella+71500,+Sri+Lanka",
  },

  socials: {
    // PLACEHOLDER: Paste your exact LinkedIn company page URL below
    linkedinUrl: "https://www.linkedin.com/company/samson-holdings-pvt-ltd",
    linkedinLabel: "Samson Holdings (Pvt) Ltd",

    // PLACEHOLDER: Paste your exact Facebook page URL below
    facebookUrl: "https://www.facebook.com/SamsonHoldingsLimited",
    facebookLabel: "Samson Holdings Limited",
  },
} as const;

// ============================================================================
// BRANDS LOGOS SLIDING RIBBON DATA
// ============================================================================
export interface BrandLogoItem {
  id: string;
  name: string;
  category: string;
  /** PLACEHOLDER items use SVG until replaced in public/images/brands/ */
  logoImage: string;
  isRealLogo?: boolean;
}

export const BRAND_LOGOS: BrandLogoItem[] = [
  {
    id: "samson-holdings",
    name: "SAMSON HOLDINGS",
    category: "Corporate Group • Est. Mid-1990s",
    logoImage: "/images/samson-logo.png",
    isRealLogo: true,
  },
  {
    id: "glezol",
    name: "GLEZOL DETERGENTS",
    category: "Household, Industrial & Auto Care",
    logoImage: "/images/glezol-logo.jpg",
    isRealLogo: true,
  },
  {
    id: "samson-coatings",
    name: "SAMSON COATINGS",
    category: "Architectural & Industrial Paint",
    logoImage: "/images/placeholders/brand-paint.svg", // PLACEHOLDER: Replace with "/images/brands/samson-coatings.png"
  },
  {
    id: "samson-chem",
    name: "SAMSON CHEMPRO",
    category: "Printing Chemicals",
    logoImage: "/images/placeholders/brand-chem.svg", // PLACEHOLDER: Replace with "/images/brands/samson-chem.png"
  },
  {
    id: "samson-screen",
    name: "SAMSON SCREENLAB",
    category: "Screen & Large-Format Fabric Print",
    logoImage: "/images/placeholders/brand-screen.svg", // PLACEHOLDER: Replace with "/images/brands/samson-screen.png"
  },
  {
    id: "samson-digital",
    name: "SAMSON DIGITAL",
    category: "Digital Print & Solutions",
    logoImage: "/images/placeholders/brand-digital.svg", // PLACEHOLDER: Replace with "/images/brands/samson-digital.png"
  },
  {
    id: "partner-1",
    name: "IMPORT PARTNER 01",
    category: "Global Raw Materials",
    logoImage: "/images/placeholders/brand-partner.svg", // PLACEHOLDER: Replace with partner brand logo
  },
];

// ============================================================================
// OUR 5 CORE SECTORS DATA
// ============================================================================
export interface SectorItem {
  id: string;
  slug: string;
  title: string;
  shortTag: string;
  headline: string;
  description: string;
  highlights: string[];
  imagePlaceholder: string;
  externalRoute?: string;
  ctaLabel: string;
}

export const SECTORS: SectorItem[] = [
  {
    id: "detergents",
    slug: "glezol",
    title: "Detergents (Glezol)",
    shortTag: "FLAGSHIP CONSUMER & AUTO BRAND",
    headline:
      "Commercial-grade household, institutional, and automotive cleaning solutions.",
    description:
      "Our flagship Glezol brand offers 4L & 10L packs across Home Care, Laundry, Floor Disinfectants, and Automotive Care—ready for direct retail and wholesale WhatsApp ordering.",
    highlights: [
      "Full 2026 Price List Live (Rs. 900 – Rs. 1,800 / 4L)",
      "Home Care, Floor Disinfectants & Auto Detailing Range",
      "Direct WhatsApp Checkout & Value Combo Packs",
    ],
    imagePlaceholder: "/images/glezol/hero-lineup.jpg",
    externalRoute: "/glezol",
    ctaLabel: "Open Glezol E-Store",
  },
  {
    id: "paint",
    slug: "paint",
    title: "Paint & Coatings",
    shortTag: "SECTOR 02 • COATINGS",
    headline:
      "Weather-shielded architectural paints & industrial protective finishes.",
    description:
      "Engineered for Sri Lankan tropical climates—delivering smooth coverage, durable UV resistance, and industrial anti-corrosive primers for contractors and hardware dealers.",
    highlights: [
      "Interior & Exterior Emulsions",
      "Industrial Protective Primers",
      "Hardware & Contractor Bulk Supply",
    ],
    imagePlaceholder: "/images/placeholders/sector-paint.svg", // PLACEHOLDER: Replace with "/images/sectors/paint.jpg"
    ctaLabel: "Request Paint Catalog",
  },
  {
    id: "printing-chemicals",
    slug: "printing-chemicals",
    title: "Printing Chemicals",
    shortTag: "SECTOR 03 • INDUSTRIAL CHEM",
    headline:
      "Precision imported & formulated chemicals for offset and textile presses.",
    description:
      "Backed by our mid-1990s printing roots, we supply consistent fountain solutions, press wash solvents, textile binders, thickeners, and curing agents.",
    highlights: [
      "Offset Press Solvents & Additives",
      "Textile Pigment Binders & Fixers",
      "Batch-Tested Industrial Consistency",
    ],
    imagePlaceholder: "/images/placeholders/sector-chemicals.svg", // PLACEHOLDER: Replace with "/images/sectors/printing-chemicals.jpg"
    ctaLabel: "Inquire Bulk Supply",
  },
  {
    id: "screen-printing",
    slug: "screen-printing",
    title: "Screen Printing",
    shortTag: "SECTOR 04 • FABRIC & APPAREL",
    headline:
      "Where Samson began—precision offset & large-format fabric printing.",
    description:
      "Three decades of expertise in apparel graphics, large-format textile printing, plastisol & water-based inks, screens, and high-volume commercial runs.",
    highlights: [
      "Large-Format Fabric Printing",
      "Apparel & Export-Grade Print Runs",
      "Inks, Mesh & Emulsion Supplies",
    ],
    imagePlaceholder: "/images/placeholders/sector-screen.svg", // PLACEHOLDER: Replace with "/images/sectors/screen-printing.jpg"
    ctaLabel: "Book Print Consultation",
  },
  {
    id: "digital-solutions",
    slug: "digital-solutions",
    title: "Digital Solutions",
    shortTag: "SECTOR 05 • MODERN TECH",
    headline:
      "Modern digital wide-format graphics, commercial signage & brand systems.",
    description:
      "Bridging traditional print craftsmanship with high-resolution digital wide-format output, corporate signage, packaging design, and commercial digital presence.",
    highlights: [
      "Wide-Format Digital Print & Vinyl",
      "Corporate Signage & Packaging",
      "Digital Branding & Workflow Tech",
    ],
    imagePlaceholder: "/images/placeholders/sector-digital.svg", // PLACEHOLDER: Replace with "/images/sectors/digital-solutions.jpg"
    ctaLabel: "Start Digital Project",
  },
];

// ============================================================================
// WHY CHOOSE US — STATS & PILLARS
// ============================================================================
export const WHY_CHOOSE_METRICS = [
  {
    value: 30,
    suffix: "+",
    label: "Years of Legacy",
    sublabel: "Established mid-1990s in Mawanella",
  },
  {
    value: 5,
    suffix: "",
    label: "Core Sectors",
    sublabel: "Manufacturing, Importing & Print Tech",
  },
  {
    value: 100,
    suffix: "%",
    label: "Quality Assurance",
    sublabel: "Tested formulations & imported inputs",
  },
  {
    value: 25,
    suffix: "+",
    label: "Districts Served",
    sublabel: "Reliable islandwide distribution",
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: "01",
    title: "Mid-1990s Roots, Commercial Precision",
    description:
      "Originating in offset and large-format fabric printing, we bring over three decades of industrial discipline to every product batch we manufacture and import.",
    tag: "PROVEN HERITAGE",
  },
  {
    number: "02",
    title: "Direct Manufacturer & Importer Value",
    description:
      "Partner directly with the source. Supermarkets, hotels, service stations, and hardware dealers receive competitive factory-gate pricing and reliable stock.",
    tag: "BEST MARGINS",
  },
  {
    number: "03",
    title: "Strategic Kegalle Logistics Hub",
    description:
      "Operating from 140 Courts Road, Mawanella along the Colombo–Kandy corridor enables rapid fulfillment across Central, Sabaragamuwa, and Western provinces.",
    tag: "ISLANDWIDE REACH",
  },
  {
    number: "04",
    title: "Retail & Institutional Scale",
    description:
      "From 4L household packs and festive combo offers to 10L commercial cans and bulk chemical drums, we scale cleanly to your operational demand.",
    tag: "BUILT FOR SCALE",
  },
];
