"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Search,
  Plus,
  Minus,
  ShoppingBag,
  MessageCircle,
  Truck,
  ShieldCheck,
  Zap,
  X,
  Trash2,
  ArrowLeft,
  Check,
  Package,
  FileSpreadsheet,
  Phone,
} from "lucide-react";
import InteractiveBackground from "./InteractiveBackground";
import CrossingRibbons from "./CrossingRibbons";
import AnimatedMascot from "./AnimatedMascot";
import Navbar from "./Navbar";
import Footer from "./Footer";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  GLEZOL_CATEGORIES,
  GLEZOL_PRODUCTS,
  GLEZOL_PRICE_LIST_EFFECTIVE_DATE,
  formatLKR,
  type GlezolCategory,
  type GlezolProduct,
} from "@/data/glezolProducts";

interface CartItem {
  productId: string;
  name: string;
  sku: string;
  size: string;
  fragrance: string;
  priceLKR: number | null;
  qty: number;
  image: string;
}

const GLEZOL_PERKS = [
  "OFFICIAL GLEZOL DETERGENTS E-STORE",
  `PRICE LIST EFFECTIVE ${GLEZOL_PRICE_LIST_EFFECTIVE_DATE}`,
  "4L HOUSEHOLD & 10L AUTOMOTIVE PACKS",
  "DIRECT WHATSAPP ORDERING",
  "CALL 077 939 7007 / 0717 288 288",
];

export default function GlezolStore() {
  const [activeCategory, setActiveCategory] = useState<GlezolCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [heroShowcaseIdx, setHeroShowcaseIdx] = useState(0);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState<
    Record<string, number>
  >({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  // Shopping Bag & Price List Customer State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [deliveryInfo, setDeliveryInfo] = useState("");
  const [specialOfferNote, setSpecialOfferNote] = useState("");

  const filteredProducts = useMemo(() => {
    return GLEZOL_PRODUCTS.filter((p) => {
      const matchesCat =
        activeCategory === "All" || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.fragrance.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalBagCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const pricedSubtotal = cart.reduce(
    (acc, item) => acc + (item.priceLKR ?? 0) * item.qty,
    0
  );
  const hasQuoteItems = cart.some((item) => item.priceLKR === null);

  const getVariantIdx = (productId: string) =>
    selectedVariantIdx[productId] ?? 0;
  const getQty = (productId: string) => quantities[productId] ?? 1;

  const setProductQty = (productId: string, nextQty: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, Math.min(99, nextQty)),
    }));
  };

  // Single-product instant WhatsApp order URL
  const buildSingleWhatsAppUrl = (product: GlezolProduct) => {
    const v = product.variants[getVariantIdx(product.id)] ?? product.variants[0];
    const qty = getQty(product.id);
    const totalLine =
      v.priceLKR !== null
        ? `• *Estimated Total:* ${formatLKR(v.priceLKR * qty)}`
        : `• *Unit Price:* Request Quote`;

    const text = [
      `Hello *Glezol Detergents / Samson Holdings*!`,
      `I would like to place an order (Price List ${GLEZOL_PRICE_LIST_EFFECTIVE_DATE}):`,
      ``,
      `• *Product:* ${product.name}`,
      `• *Fragrance:* ${product.fragrance}`,
      `• *Size:* ${v.size} (SKU: ${v.sku})`,
      `• *Quantity:* ${qty}`,
      v.priceLKR !== null ? `• *Unit Price:* ${formatLKR(v.priceLKR)}` : "",
      totalLine,
      customerName ? `• *Customer Name:* ${customerName}` : "",
      deliveryInfo ? `• *Delivery Info:* ${deliveryInfo}` : "",
      ``,
      `Thank you for choosing Glezol Detergents!`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  // Multi-item cart WhatsApp checkout URL
  const buildCartWhatsAppUrl = () => {
    const lines = cart.map((item, idx) => {
      const priceLabel =
        item.priceLKR !== null
          ? formatLKR(item.priceLKR * item.qty)
          : "Quote Requested";
      return `${idx + 1}. *${item.name}* (${item.fragrance}) — ${
        item.size
      } × ${item.qty} = ${priceLabel}`;
    });

    const text = [
      `Hello *Glezol Detergents / Samson Holdings*!`,
      `Order Request (Price List Effective ${GLEZOL_PRICE_LIST_EFFECTIVE_DATE}):`,
      ``,
      ...lines,
      ``,
      `*Subtotal (Priced Items):* ${formatLKR(pricedSubtotal)}${
        hasQuoteItems ? " + Quoted Automotive Items" : ""
      }`,
      customerName ? `*Customer Name:* ${customerName}` : "",
      specialOfferNote ? `*Special Offer:* ${specialOfferNote}` : "",
      deliveryInfo ? `*Delivery Information:* ${deliveryInfo}` : "",
      ``,
      `Please confirm availability and delivery schedule.`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  const handleAddToCart = (product: GlezolProduct, variantIndex?: number) => {
    const idx = variantIndex ?? getVariantIdx(product.id);
    const v = product.variants[idx] ?? product.variants[0];
    const qty = getQty(product.id);

    setCart((prev) => {
      const existing = prev.find((item) => item.sku === v.sku);
      if (existing) {
        return prev.map((item) =>
          item.sku === v.sku ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          sku: v.sku,
          size: v.size,
          fragrance: product.fragrance,
          priceLKR: v.priceLKR,
          qty,
          image: product.image,
        },
      ];
    });

    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1300);
  };

  const updateCartItemQty = (sku: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.sku === sku ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeCartItem = (sku: string) => {
    setCart((prev) => prev.filter((item) => item.sku !== sku));
  };

  const wholesaleWhatsAppUrl = `https://wa.me/${
    SITE_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(
    "Hello Samson Holdings! I am interested in *Glezol Wholesale / Distributor / Service Station Supply* pricing."
  )}`;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-[#0B1F4B]">
      <InteractiveBackground variant="glezol" />
      <Navbar
        mode="glezol"
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="relative z-10">
        {/* ================================================================
            GLEZOL COMMERCIAL E-COMMERCE HERO SECTION
           ================================================================ */}
        <section className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 sm:pt-12">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0B1F4B]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#0B1F4B] shadow-sm transition hover:border-[#C89B3C]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C89B3C]" />
            <span>Back to Samson Holdings (Pvt) Ltd.</span>
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-3.5 py-1.5 font-mono text-[10px] font-bold text-[#0B1F4B] sm:px-4 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C89B3C]" />
                <span className="truncate">
                  OFFICIAL GLEZOL E-STORE • PRICE LIST{" "}
                  {GLEZOL_PRICE_LIST_EFFECTIVE_DATE}
                </span>
              </div>

              <h1 className="font-display mt-5 text-3xl leading-[1.08] font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl lg:text-6xl">
                TRUSTED CLEANING POWER FOR{" "}
                <span className="text-[#C89B3C]">HOME, INDUSTRY &amp; AUTO.</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
                Manufactured and marketed by{" "}
                <strong className="text-[#0B1F4B]">
                  Samson Holdings (Pvt) Ltd.
                </strong>{" "}
                Explore our full 4L &amp; 10L Glezol Detergents lineup with
                transparent LKR pricing and instant WhatsApp ordering.
              </p>

              {/* Hero Action Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#glezol-catalog"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1F4B] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0B1F4B]/20 ring-1 ring-[#C89B3C] transition hover:scale-[1.02] hover:bg-[#132E6B] sm:w-auto"
                >
                  <ShoppingBag className="h-4 w-4 text-[#E8C56E]" />
                  <span>Shop All Products</span>
                </a>
                <a
                  href="#glezol-pricelist"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#C89B3C] bg-white px-6 py-3.5 text-sm font-bold text-[#0B1F4B] transition hover:bg-[#C89B3C]/10 sm:w-auto"
                >
                  <FileSpreadsheet className="h-4 w-4 text-[#C89B3C]" />
                  <span>View Official Price List</span>
                </a>
              </div>

              {/* E-Store Highlights */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:mt-9 sm:grid-cols-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1F4B] sm:text-sm">
                    <Zap className="h-4 w-4 text-[#C89B3C]" /> Instant Order
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Direct WhatsApp checkout
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1F4B] sm:text-sm">
                    <Truck className="h-4 w-4 text-[#C89B3C]" /> 4L &amp; 10L Packs
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Home, hotel &amp; auto bay supply
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1F4B] sm:text-sm">
                    <ShieldCheck className="h-4 w-4 text-[#C89B3C]" /> Direct Price
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    From Rs. 900.00 / 4L
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Real-Product Stage */}
            <div className="lg:col-span-5">
              {(() => {
                const heroFeatured = [
                  {
                    productId: "combo-hand-dish",
                    title: "Home Kitchen Duo (4L + 4L)",
                    price: "Rs. 1,850.00",
                    tag: "BESTSELLER COMBO",
                    image: "/images/glezol/combo-hand-dish.jpg",
                  },
                  {
                    productId: "washing-liquid",
                    title: "Turbo Washing Liquid 4L",
                    price: "Rs. 1,350.00",
                    tag: "ARALIYA ULTRA CLEAN",
                    image: "/images/glezol/washing-liquid.jpg",
                  },
                  {
                    productId: "hand-wash",
                    title: "Hand Wash 4L",
                    price: "Rs. 950.00",
                    tag: "STRAWBERRY & CHAMOMILE",
                    image: "/images/glezol/hand-wash.jpg",
                  },
                  {
                    productId: "dish-wash",
                    title: "Dish Wash Liquid 4L",
                    price: "Rs. 900.00",
                    tag: "LEMON CONCENTRATE",
                    image: "/images/glezol/dish-wash.jpg",
                  },
                  {
                    productId: "pinol",
                    title: "Glezol Pinol 4L",
                    price: "Rs. 900.00",
                    tag: "PINE DISINFECTANT",
                    image: "/images/glezol/pinol.jpg",
                  },
                  {
                    productId: "clorex",
                    title: "Glezol Clorex 4L",
                    price: "Rs. 900.00",
                    tag: "GERMICIDAL BLEACH",
                    image: "/images/glezol/clorex.jpg",
                  },
                ];
                const currentHeroItem =
                  heroFeatured[heroShowcaseIdx] ?? heroFeatured[0];
                const matchedCatalogProduct = GLEZOL_PRODUCTS.find(
                  (p) => p.id === currentHeroItem.productId
                );

                return (
                  <TiltCard
                    className="commercial-card border-2 border-[#C89B3C]/65 bg-gradient-to-br from-white via-slate-50 to-[#FBF7EC] p-5 shadow-2xl shadow-[#0B1F4B]/15"
                    glowColor="rgba(200, 155, 60, 0.24)"
                  >
                    <div className="relative z-20 flex items-center justify-between pb-3">
                      <img
                        src={SITE_CONFIG.glezolLogoPath}
                        alt="Glezol Detergents"
                        className="h-9 w-auto object-contain"
                      />
                      <span className="rounded-full bg-[#0B1F4B] px-3 py-1 font-mono text-[10px] font-bold text-[#E8C56E]">
                        {currentHeroItem.tag}
                      </span>
                    </div>

                    {/* Levitating Real Product Stage */}
                    <div className="relative z-20 flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-[#0B1F4B]/10 bg-white sm:h-72">
                      <div
                        aria-hidden="true"
                        className="animate-hero-orbit pointer-events-none absolute h-56 w-56 rounded-full border border-dashed border-[#C89B3C]/50"
                      />
                      <div className="animate-hero-levitate relative z-10 flex h-full w-full items-center justify-center p-4">
                        <img
                          src={currentHeroItem.image}
                          alt={currentHeroItem.title}
                          className="max-h-full max-w-full rounded-xl object-contain drop-shadow-[0_16px_22px_rgba(11,31,75,0.22)] transition-all duration-500"
                        />
                      </div>

                      <div className="absolute top-3 right-3 z-20 rounded-full bg-[#0B1F4B] px-3 py-1 font-mono text-xs font-extrabold text-[#E8C56E] shadow-md ring-1 ring-[#C89B3C]">
                        {currentHeroItem.price}
                      </div>
                    </div>

                    {/* Thumbnail Strip of Real Bottles */}
                    <div className="relative z-20 mt-3.5 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-1.5">
                      {heroFeatured.map((item, idx) => (
                        <button
                          key={item.productId}
                          type="button"
                          onClick={() => setHeroShowcaseIdx(idx)}
                          className={`overflow-hidden rounded-lg border bg-white p-1 transition-all ${
                            idx === heroShowcaseIdx
                              ? "scale-105 border-[#C89B3C] ring-2 ring-[#C89B3C]/40"
                              : "border-slate-200 opacity-75 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-10 w-full object-contain"
                          />
                        </button>
                      ))}
                    </div>

                    {/* Active Item Action Footer */}
                    <div className="relative z-20 mt-4 flex items-center justify-between gap-3 border-t border-slate-200 pt-3.5">
                      <div className="min-w-0">
                        <p className="font-display truncate text-sm font-extrabold text-[#0B1F4B]">
                          {currentHeroItem.title}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Tap any bottle above to preview
                        </p>
                      </div>
                      {matchedCatalogProduct && (
                        <button
                          type="button"
                          onClick={() => handleAddToCart(matchedCatalogProduct)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0B1F4B] px-4 py-2 text-xs font-bold text-[#E8C56E] shadow-sm transition hover:bg-[#133273]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Add to Bag</span>
                        </button>
                      )}
                    </div>
                  </TiltCard>
                );
              })()}
            </div>
          </div>
        </section>

        {/* Crossing Scroll-Scrubbed Navy & Gold Ribbons */}
        <CrossingRibbons />

        {/* Navy & Gold Marquee Strip */}
        <div className="marquee-wrapper overflow-hidden border-y border-[#C89B3C]/50 bg-[#0B1F4B] py-3.5 text-white">
          <div className="animate-marquee flex items-center gap-8">
            {[...GLEZOL_PERKS, ...GLEZOL_PERKS].map((perk, idx) => (
              <span
                key={`${perk}-${idx}`}
                className="flex shrink-0 items-center gap-8 font-mono text-xs font-bold tracking-widest text-[#E8C56E]"
              >
                <span>{perk}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>
            ))}
          </div>
        </div>

        {/* ================================================================
            E-COMMERCE PRODUCT CATALOG
           ================================================================ */}
        <section
          id="glezol-catalog"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6"
        >
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest text-[#C89B3C] uppercase">
                  Shop Glezol Products
                </span>
                <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl">
                  COMPLETE <span className="text-[#C89B3C]">PRODUCT RANGE.</span>
                </h2>
              </div>

              {/* Search Box */}
              <div className="relative w-full lg:w-80">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Hand Wash, Pinol, Car Wash..."
                  className="w-full rounded-full border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-[#0B1F4B] placeholder-slate-400 outline-none transition focus:border-[#C89B3C]"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {GLEZOL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    activeCategory === cat
                      ? "bg-[#0B1F4B] text-white shadow-md ring-1 ring-[#C89B3C]"
                      : "border border-slate-200 bg-white text-[#0B1F4B] hover:border-[#C89B3C]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="commercial-card mt-10 rounded-2xl p-12 text-center">
              <p className="text-base font-semibold text-slate-700">
                No Glezol products match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-4 rounded-full bg-[#0B1F4B] px-5 py-2 text-xs font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, idx) => {
                const vIdx = getVariantIdx(product.id);
                const activeVariant =
                  product.variants[vIdx] ?? product.variants[0];
                const qty = getQty(product.id);
                const isAdded = justAddedId === product.id;

                return (
                  <Reveal key={product.id} delayMs={(idx % 4) * 50}>
                    <TiltCard
                      className="commercial-card group flex h-full flex-col justify-between border border-slate-200 bg-white p-5 transition hover:border-[#C89B3C]"
                      glowColor="rgba(200, 155, 60, 0.16)"
                    >
                      <div className="relative z-20">
                        {/* Top Badges */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full border border-[#0B1F4B]/15 bg-slate-50 px-2.5 py-1 font-mono text-[10px] font-bold text-[#0B1F4B]">
                            {product.category}
                          </span>
                          {product.badge && (
                            <span className="rounded-full bg-[#C89B3C] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#0B1F4B]">
                              {product.badge}
                            </span>
                          )}
                        </div>

                        {/* Product Photo */}
                        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
                          <img
                            src={product.image}
                            alt={product.name}
                            className={`h-52 w-full rounded-lg transition-transform duration-500 group-hover:scale-105 ${
                              product.isPlaceholderImage
                                ? "bg-slate-900 object-contain"
                                : "bg-white object-contain"
                            }`}
                          />
                        </div>

                        {/* Fragrance Tag */}
                        <div className="mt-4 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] font-semibold text-[#C89B3C]">
                            Fragrance: {product.fragrance}
                          </span>
                        </div>

                        {/* Name & Description */}
                        <h3 className="font-display mt-1.5 text-lg leading-snug font-bold text-[#0B1F4B]">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-slate-500">
                          {product.subtitle}
                        </p>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                          {product.description}
                        </p>

                        {/* Pack Size Selector */}
                        <div className="mt-4">
                          <p className="mb-1.5 font-mono text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                            Pack Size
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {product.variants.map((v, i) => (
                              <button
                                key={v.sku}
                                type="button"
                                onClick={() =>
                                  setSelectedVariantIdx((prev) => ({
                                    ...prev,
                                    [product.id]: i,
                                  }))
                                }
                                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                                  i === vIdx
                                    ? "bg-[#0B1F4B] text-white ring-1 ring-[#C89B3C]"
                                    : "border border-slate-200 bg-slate-50 text-[#0B1F4B] hover:border-[#C89B3C]"
                                }`}
                              >
                                {v.size}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Pricing + Quantity + Order Actions */}
                      <div className="relative z-20 mt-5 border-t border-slate-200 pt-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="block font-mono text-[10px] text-slate-400">
                              SKU: {activeVariant.sku}
                            </span>
                            <span
                              className={`font-display text-xl font-extrabold ${
                                activeVariant.priceLKR !== null
                                  ? "text-[#0B1F4B]"
                                  : "text-[#C89B3C]"
                              }`}
                            >
                              {formatLKR(activeVariant.priceLKR)}
                            </span>
                          </div>

                          {/* Quantity Stepper */}
                          <div className="flex items-center gap-1 rounded-full border border-slate-300 bg-slate-50 p-1">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => setProductQty(product.id, qty - 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-[#0B1F4B] hover:bg-slate-200"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center font-mono text-xs font-bold text-[#0B1F4B]">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => setProductQty(product.id, qty + 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-[#0B1F4B] hover:bg-slate-200"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        {/* CTA Buttons: Add to Bag + Instant WhatsApp Order */}
                        <div className="mt-4 grid grid-cols-5 gap-2">
                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className={`col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                              isAdded
                                ? "border-[#C89B3C] bg-[#C89B3C]/15 text-[#0B1F4B]"
                                : "border-[#0B1F4B]/20 bg-slate-50 text-[#0B1F4B] hover:border-[#C89B3C] hover:bg-white"
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#C89B3C]" />{" "}
                                Added
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="h-3.5 w-3.5" /> Bag
                              </>
                            )}
                          </button>

                          <a
                            href={buildSingleWhatsAppUrl(product)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="col-span-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Order Now</span>
                          </a>
                        </div>
                      </div>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>
          )}
        </section>

        {/* ================================================================
            OFFICIAL PRICE LIST TABLE (EFFECTIVE 03/06/2026)
           ================================================================ */}
        <section
          id="glezol-pricelist"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6"
        >
          <Reveal>
            <div className="commercial-card overflow-hidden rounded-2xl border-2 border-[#0B1F4B]/15 bg-white shadow-lg">
              <div className="flex flex-col justify-between gap-4 border-b border-[#C89B3C]/40 bg-[#0B1F4B] px-6 py-5 text-white sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-[11px] font-bold tracking-widest text-[#E8C56E] uppercase">
                    Official Trade &amp; Retail Sheet
                  </span>
                  <h2 className="font-display mt-1 text-2xl font-bold">
                    Glezol Detergents — Official Price List
                  </h2>
                </div>
                <span className="inline-flex items-center rounded-full border border-[#C89B3C] bg-white/10 px-4 py-1.5 font-mono text-xs font-bold text-[#E8C56E]">
                  Effective Date: {GLEZOL_PRICE_LIST_EFFECTIVE_DATE}
                </span>
              </div>

              {/* Mobile Card List (easy thumb tap on < md) */}
              <div className="divide-y divide-slate-200 md:hidden">
                {GLEZOL_PRODUCTS.filter(
                  (p) => p.category !== "Combo Offers"
                ).flatMap((product) =>
                  product.variants.map((variant, vIndex) => (
                    <div
                      key={`mob-${variant.sku}`}
                      className="flex items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0B1F4B]">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {product.fragrance} •{" "}
                          <span className="font-mono font-semibold text-[#0B1F4B]">
                            {variant.size}
                          </span>
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="font-mono text-xs font-extrabold text-[#0B1F4B]">
                          {variant.priceLKR !== null
                            ? formatLKR(variant.priceLKR)
                            : "Quote"}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, vIndex)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#0B1F4B]/20 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0B1F4B] active:bg-[#0B1F4B] active:text-white"
                        >
                          <Plus className="h-3 w-3" /> Add
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Desktop Commercial Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 font-mono text-xs font-bold text-[#0B1F4B] uppercase">
                    <tr>
                      <th className="px-6 py-3.5">Product Name</th>
                      <th className="px-6 py-3.5">Fragrance</th>
                      <th className="px-6 py-3.5">Size</th>
                      <th className="px-6 py-3.5 text-right">
                        Unit Price (LKR)
                      </th>
                      <th className="px-6 py-3.5 text-right">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {GLEZOL_PRODUCTS.filter(
                      (p) => p.category !== "Combo Offers"
                    ).flatMap((product) =>
                      product.variants.map((variant, vIndex) => (
                        <tr
                          key={variant.sku}
                          className="transition hover:bg-slate-50/80"
                        >
                          <td className="px-6 py-3.5 font-bold text-[#0B1F4B]">
                            {product.name}
                          </td>
                          <td className="px-6 py-3.5 text-slate-600">
                            {product.fragrance}
                          </td>
                          <td className="px-6 py-3.5 font-mono text-xs font-semibold text-[#0B1F4B]">
                            {variant.size}
                          </td>
                          <td className="px-6 py-3.5 text-right font-mono font-bold text-[#0B1F4B]">
                            {variant.priceLKR !== null ? (
                              formatLKR(variant.priceLKR)
                            ) : (
                              <span className="text-xs font-semibold text-[#C89B3C]">
                                Quote on Request
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, vIndex)}
                              className="inline-flex items-center gap-1 rounded-full border border-[#0B1F4B]/20 bg-white px-3 py-1 text-xs font-bold text-[#0B1F4B] transition hover:border-[#C89B3C] hover:bg-[#0B1F4B] hover:text-white"
                            >
                              <Plus className="h-3 w-3" /> Add
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Price List Contact Footer */}
              <div className="flex flex-col justify-between gap-4 border-t border-slate-200 bg-slate-50 px-6 py-4 text-xs text-slate-600 sm:flex-row sm:items-center">
                <div>
                  <strong className="text-[#0B1F4B]">
                    Thank you for choosing Glezol Detergents!
                  </strong>{" "}
                  For inquiries:{" "}
                  <a
                    href={SITE_CONFIG.contact.mobilePrimaryHref}
                    className="font-mono font-bold text-[#0B1F4B] hover:text-[#C89B3C]"
                  >
                    {SITE_CONFIG.contact.mobilePrimaryDisplay}
                  </a>{" "}
                  /{" "}
                  <a
                    href={SITE_CONFIG.contact.mobileSecondaryHref}
                    className="font-mono font-bold text-[#0B1F4B] hover:text-[#C89B3C]"
                  >
                    {SITE_CONFIG.contact.mobileSecondaryDisplay}
                  </a>{" "}
                  • {SITE_CONFIG.contact.email}
                </div>
                {totalBagCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B1F4B] px-4 py-2 font-bold text-white"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 text-[#E8C56E]" />
                    Open Order Bag ({totalBagCount})
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================================================================
            COMMERCIAL BULK / DISTRIBUTOR SECTION
           ================================================================ */}
        <section
          id="glezol-wholesale"
          className="mx-auto max-w-7xl px-4 pb-10 sm:px-6"
        >
          <Reveal>
            <div className="overflow-hidden rounded-2xl border-2 border-[#C89B3C] bg-[#0B1F4B] p-8 text-white shadow-xl sm:p-10">
              <div className="grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/50 bg-white/10 px-3 py-1 font-mono text-[11px] font-bold text-[#E8C56E]">
                    <Package className="h-3.5 w-3.5" />
                    B2B • HOTELS • SUPERMARKETS • SERVICE STATIONS
                  </span>
                  <h2 className="font-display mt-3 text-2xl font-bold text-white sm:text-4xl">
                    Wholesale, Bulk &amp; Automotive Bay Supply
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                    Request special offer pricing for supermarket cartons, hotel
                    housekeeping supplies, and service station automotive care
                    directly from Samson Holdings (Pvt) Ltd., Mawanella.
                  </p>
                </div>
                <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
                  <a
                    href={wholesaleWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C89B3C] to-[#E8C56E] px-6 py-3.5 text-sm font-extrabold text-[#0B1F4B] shadow-lg transition hover:scale-105 md:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Wholesale Desk</span>
                  </a>
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-200">
                    <Phone className="h-3.5 w-3.5 text-[#E8C56E]" />
                    <span>
                      {SITE_CONFIG.contact.mobilePrimaryDisplay} /{" "}
                      {SITE_CONFIG.contact.mobileSecondaryDisplay}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer mode="glezol" />
      <AnimatedMascot mode="glezol" />

      {/* ==================================================================
          FLOATING BAG BUTTON
         ================================================================== */}
      {totalBagCount > 0 && !cartOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="fixed right-4 bottom-4 left-4 z-40 inline-flex items-center justify-center gap-3 rounded-full bg-[#0B1F4B] px-5 py-3.5 text-sm font-bold text-white shadow-2xl ring-2 ring-[#C89B3C] transition hover:scale-105 sm:right-5 sm:bottom-5 sm:left-auto"
        >
          <ShoppingBag className="h-4 w-4 text-[#E8C56E]" />
          <span>
            {totalBagCount} Item{totalBagCount > 1 ? "s" : ""} •{" "}
            {formatLKR(pricedSubtotal)}
          </span>
        </button>
      )}

      {/* ==================================================================
          SLIDE-OVER SHOPPING BAG & WHATSAPP ORDER DRAWER
         ================================================================== */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0B1F4B]/60 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col justify-between border-l-2 border-[#C89B3C] bg-white p-6 text-[#0B1F4B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0B1F4B]">
                  Glezol Order Bag
                </h2>
                <p className="text-xs text-slate-500">
                  Review items &amp; send order directly via WhatsApp
                </p>
              </div>
              <button
                type="button"
                aria-label="Close Bag"
                onClick={() => setCartOpen(false)}
                className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items List */}
            <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-12 w-12 text-slate-300" />
                  <p className="mt-3 text-sm font-bold text-[#0B1F4B]">
                    Your order bag is empty
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Click &ldquo;Bag&rdquo; on any product or &ldquo;+ Add&rdquo;
                    in the Official Price List.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.sku}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 rounded-lg border border-slate-200 bg-white object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#0B1F4B]">
                        {item.name}
                      </p>
                      <p className="font-mono text-[11px] font-semibold text-[#C89B3C]">
                        {item.size} •{" "}
                        {item.priceLKR !== null
                          ? formatLKR(item.priceLKR)
                          : "Quote"}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateCartItemQty(item.sku, -1)}
                          className="rounded-full border border-slate-300 bg-white p-1 text-[#0B1F4B] hover:bg-slate-100"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono text-xs font-bold text-[#0B1F4B]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartItemQty(item.sku, 1)}
                          className="rounded-full border border-slate-300 bg-white p-1 text-[#0B1F4B] hover:bg-slate-100"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xs font-bold text-[#0B1F4B]">
                        {item.priceLKR !== null
                          ? formatLKR(item.priceLKR * item.qty)
                          : "Quote"}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeCartItem(item.sku)}
                        aria-label="Remove item"
                        className="mt-2 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Checkout Footer */}
            {cart.length > 0 && (
              <div className="space-y-3 border-t border-slate-200 pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Customer Name"
                    className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#0B1F4B] placeholder-slate-400 outline-none focus:border-[#C89B3C]"
                  />
                  <input
                    type="text"
                    value={deliveryInfo}
                    onChange={(e) => setDeliveryInfo(e.target.value)}
                    placeholder="Delivery Town / Info"
                    className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#0B1F4B] placeholder-slate-400 outline-none focus:border-[#C89B3C]"
                  />
                </div>

                <input
                  type="text"
                  value={specialOfferNote}
                  onChange={(e) => setSpecialOfferNote(e.target.value)}
                  placeholder="Special Offer / Wholesale Note (optional)"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#0B1F4B] placeholder-slate-400 outline-none focus:border-[#C89B3C]"
                />

                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-500">
                    Estimated Total
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#0B1F4B]">
                    {formatLKR(pricedSubtotal)}
                  </span>
                </div>
                {hasQuoteItems && (
                  <p className="text-[11px] font-medium text-[#C89B3C]">
                    * Automotive items marked &ldquo;Quote&rdquo; will be priced
                    on WhatsApp reply.
                  </p>
                )}

                <a
                  href={buildCartWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Order via WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
