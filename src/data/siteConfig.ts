// ============================================================================
// SAMSON HOLDINGS (PVT) LTD. — CENTRAL SITE CONFIGURATION
// ============================================================================
// Commercial Standard Navy Blue, Gold & White Theme
// Edit this file to update company details, social links, hero slides,
// brand logos, sectors, and WhatsApp order numbers across the website.
// ============================================================================

export const SITE_CONFIG = {
  companyName: "Samson Holdings (Pvt) Ltd.",
  shortName: "Samson Holdings",
  tagline: "Manufacturing & Technology Excellence Since the Mid-1990s",
  established: "Mid-1990s",
  district: "Mawanella, Kegalle District, Sri Lanka",

  // Official Logos (stored inside public/images/)
  logoPath: "/images/samson-logo.png",
  glezolLogoPath: "/images/glezol-logo.jpg",

  contact: {
    address: "140 Courts Road, Mawanella 71500, Sri Lanka",
    phoneDisplay: "+94 354 545 845",
    phoneHref: "tel:+94354545845",

    // Glezol & Sales Hotlines
    mobilePrimaryDisplay: "077 939 7007",
    mobilePrimaryHref: "tel:+94779397007",
    mobileSecondaryDisplay: "0717 288 288",
    mobileSecondaryHref: "tel:+94717288288",

    email: "info@samsonholdings.lk",

    // Official WhatsApp number (international format without '+' or spaces)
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
// HERO SLIDING BACKGROUND IMAGES (Main Samson Holdings page)
// ============================================================================
export interface HeroSlide {
  id: string;
  image: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "corporate",
    image: "/images/hero/corporate-factory.jpg",
    eyebrow: "Samson Holdings (Pvt) Ltd. • Since Mid-1990s",
    title: "Built in Mawanella.",
    highlight: "Trusted Islandwide.",
    description:
      "A Sri Lankan manufacturing & technology group delivering commercial quality across Glezol, Paint & Coatings, and Samson IT.",
    ctaLabel: "Explore Our 3 Sectors",
    ctaHref: "#sectors",
  },
  {
    id: "glezol",
    image: "/images/glezol/hero-lineup.jpg",
    eyebrow: "Sector 01 • Glezol Detergents",
    title: "Cleaning Power",
    highlight: "For Every Space.",
    description:
      "Household, institutional and automotive care in 4L & 10L packs — browse the full catalog and order directly on WhatsApp.",
    ctaLabel: "Open Glezol Store",
    ctaHref: "/glezol",
  },
  {
    id: "paint",
    image: "/images/hero/paint-coatings.jpg",
    eyebrow: "Sector 02 • Paint & Coatings",
    title: "Colour That",
    highlight: "Stands The Climate.",
    description:
      "Weather-shielded architectural emulsions and industrial protective finishes engineered for Sri Lankan homes and contractors.",
    ctaLabel: "Request Paint Catalog",
    ctaHref: "#contact",
  },
  {
    id: "samson-it",
    image: "/images/hero/digital-solutions.jpg",
    eyebrow: "Sector 03 • Samson IT",
    title: "Smart Systems.",
    highlight: "Digital Growth.",
    description:
      "Practical software, websites, IT support and networking solutions helping Sri Lankan businesses run faster.",
    ctaLabel: "Start an IT Project",
    ctaHref: "#contact",
  },
];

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
    id: "samson-it",
    name: "SAMSON IT",
    category: "IT, Software & Technology",
    logoImage: "/images/placeholders/brand-digital.svg", // PLACEHOLDER: Replace with "/images/brands/samson-it.png"
  },
];

// ============================================================================
// OUR 3 CORE SECTORS DATA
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
    title: "Glezol",
    shortTag: "SECTOR 01 • FLAGSHIP CLEANING BRAND",
    headline:
      "Commercial-grade household, institutional, and automotive cleaning solutions.",
    description:
      "Our flagship Glezol brand offers 4L & 10L packs across Home Care, Laundry, Floor Disinfectants, and Automotive Care — ready for direct retail and wholesale WhatsApp ordering.",
    highlights: [
      "Full 2026 Price List Live (4L & 10L Packs)",
      "Home Care, Floor Disinfectants & Auto Detailing",
      "Direct WhatsApp Ordering & Value Combo Packs",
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
      "Engineered for Sri Lankan tropical climates — delivering smooth coverage, durable UV resistance, and protective primers for contractors and hardware dealers.",
    highlights: [
      "Interior & Exterior Emulsions",
      "Industrial Protective Primers",
      "Hardware & Contractor Bulk Supply",
    ],
    imagePlaceholder: "/images/hero/paint-coatings.jpg",
    ctaLabel: "Request Paint Catalog",
  },
  {
    id: "samson-it",
    slug: "samson-it",
    title: "Samson IT",
    shortTag: "SECTOR 03 • IT & TECHNOLOGY",
    headline:
      "Reliable IT solutions, software support, and digital business systems.",
    description:
      "Samson IT delivers practical technology solutions for businesses, including website and software development, IT support, networking, and digital workflow improvements.",
    highlights: [
      "Website & Software Development",
      "IT Support & Networking",
      "Digital Systems & Brand Technology",
    ],
    imagePlaceholder: "/images/hero/digital-solutions.jpg",
    ctaLabel: "Start an IT Project",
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
    value: 3,
    suffix: "",
    label: "Core Sectors",
    sublabel: "Glezol, Paint & Samson IT",
  },
  {
    value: 100,
    suffix: "%",
    label: "Quality Assurance",
    sublabel: "Tested, consistent formulations",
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
    title: "Decades of Experience, Built on Trust",
    description:
      "Established in the mid-1990s, Samson Holdings has grown through decades of experience and a dedication to delivering dependable solutions for homes, institutions, and industries.",
    tag: "PROVEN HERITAGE",
  },
  {
    number: "02",
    title: "Direct Manufacturer Value",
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
      "From 4L household packs and combo offers to 10L commercial cans, bulk paint supply, and business IT systems, we scale cleanly to your demand.",
    tag: "BUILT FOR SCALE",
  },
];
