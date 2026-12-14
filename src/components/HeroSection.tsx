"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Sparkles,
  MapPin,
  Phone,
  MessageCircle,
  Play,
  Pause,
} from "lucide-react";
import { LinkedinIcon, FacebookIcon } from "./SocialIcons";
import { SITE_CONFIG } from "@/data/siteConfig";

interface HeroSample {
  id: string;
  name: string;
  tag: string;
  price: string;
  image: string;
}

const HERO_REAL_SAMPLES: HeroSample[] = [
  {
    id: "lineup",
    name: "Glezol Complete 2026 Range",
    tag: "HOME • LAUNDRY • AUTO CARE",
    price: "From Rs. 900.00",
    image: "/images/glezol/hero-lineup.jpg",
  },
  {
    id: "turbo",
    name: "Glezol Turbo Washing Liquid",
    tag: "4 L • ARALIYA FRAGRANCE",
    price: "Rs. 1,350.00",
    image: "/images/glezol/washing-liquid.jpg",
  },
  {
    id: "hand",
    name: "Glezol Anti-Bacterial Hand Wash",
    tag: "4 L • STRAWBERRY & CHAMOMILE",
    price: "Rs. 950.00",
    image: "/images/glezol/hand-wash.jpg",
  },
  {
    id: "dish",
    name: "Glezol Dish Wash Liquid",
    tag: "4 L • LEMON CONCENTRATE",
    price: "Rs. 900.00",
    image: "/images/glezol/dish-wash.jpg",
  },
  {
    id: "floor",
    name: "Glezol Heavy Duty Floor Cleaner",
    tag: "4 L • DEEP SURFACE SHINE",
    price: "Rs. 1,050.00",
    image: "/images/glezol/floor-cleaner.jpg",
  },
  {
    id: "combo",
    name: "Laundry Power Value Combo",
    tag: "4 L TURBO + 4 L CLOREX",
    price: "Rs. 2,250.00",
    image: "/images/glezol/combo-turbo-clorex.jpg",
  },
];

/**
 * HeroSection
 * Sandwich-depth editorial Hero inspired by gb-afterlife.webflow.io:
 * Oversized split display typography (`SAMSON` / `HOLDINGS`) layered around
 * real levitating Glezol product samples, peripheral milestone stamps,
 * and a right-edge vertical social rail.
 */
export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [mouseShift, setMouseShift] = useState({ x: 0, y: 0 });

  const activeSample = HERO_REAL_SAMPLES[activeIdx];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_REAL_SAMPLES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseShift({ x: nx * 28, y: ny * 20 });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseShift({ x: 0, y: 0 })}
      className="relative z-10 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-white pt-6 pb-16 sm:pt-10 sm:pb-24"
    >
      {/* Peripheral Top Milestone Stamps (like /84 /89 /16 /21) */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 font-mono text-[11px] font-bold tracking-[0.22em] text-[#0B1F4B]/55 sm:px-6">
        <span>/95 &nbsp; /05 &nbsp; /15 &nbsp; /26</span>
        <span className="hidden text-[#C89B3C] sm:inline">
          MAWANELLA • KEGALLE DISTRICT • SRI LANKA
        </span>
        <span>EST. MID-1990s</span>
      </div>

      {/* Right-Edge Vertical Social Rail */}
      <div className="absolute top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
        <span
          className="font-mono text-[10px] font-bold tracking-[0.28em] text-[#0B1F4B]/60 uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          CONNECT WITH US
        </span>
        <span className="h-8 w-[1px] bg-[#C89B3C]" />
        <a
          href={SITE_CONFIG.socials.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0B1F4B]/15 bg-white text-[#0B1F4B] shadow-sm transition hover:border-[#C89B3C] hover:bg-[#0B1F4B] hover:text-[#E8C56E]"
        >
          <LinkedinIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={SITE_CONFIG.socials.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0B1F4B]/15 bg-white text-[#0B1F4B] shadow-sm transition hover:border-[#C89B3C] hover:bg-[#0B1F4B] hover:text-[#E8C56E]"
        >
          <FacebookIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/30 bg-white text-emerald-600 shadow-sm transition hover:bg-emerald-600 hover:text-white"
        >
          <MessageCircle className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="relative mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        {/* ================================================================
            SANDWICH DEPTH COMPOSITION:
            Oversized Split Display Typography Behind + Floating Real Products
           ================================================================ */}
        <div className="relative flex flex-col items-center">
          {/* Background Oversized Typography Row 1 */}
          <div
            className="pointer-events-none w-full overflow-hidden text-center select-none"
            style={{
              transform: `translate3d(${(-mouseShift.x * 0.4).toFixed(
                1
              )}px, ${(-mouseShift.y * 0.3).toFixed(1)}px, 0)`,
              transition: "transform 0.25s ease-out",
            }}
          >
            <h1 className="font-display animate-mask-rise text-[15vw] leading-[0.88] font-extrabold tracking-tighter text-[#0B1F4B] sm:text-[13vw] lg:text-[148px]">
              SAMSON
            </h1>
          </div>

          {/* Center Overlapping Real Product Stage */}
          <div
            onMouseEnter={() => setAutoPlay(false)}
            onMouseLeave={() => setAutoPlay(true)}
            className="relative z-20 -mt-5 w-full max-w-4xl sm:-mt-10 lg:-mt-12"
            style={{
              transform: `translate3d(${(mouseShift.x * 0.6).toFixed(1)}px, ${(
                mouseShift.y * 0.5
              ).toFixed(1)}px, 0)`,
              transition: "transform 0.22s ease-out",
            }}
          >
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#C89B3C]/65 bg-white/95 p-4 shadow-[0_32px_80px_-20px_rgba(11,31,75,0.28)] backdrop-blur-md sm:p-6">
              {/* Top Stage Bar */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src={SITE_CONFIG.glezolLogoPath}
                    alt="Glezol Detergents"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="rounded-full bg-[#0B1F4B] px-3 py-1 font-mono text-[10px] font-bold text-[#E8C56E]">
                    REAL PRODUCT SHOWCASE
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-3 py-1 font-mono text-xs font-extrabold text-[#0B1F4B] sm:inline-block">
                    {activeSample.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAutoPlay((p) => !p)}
                    aria-label={autoPlay ? "Pause cycling" : "Resume cycling"}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[10px] font-bold text-[#0B1F4B] hover:border-[#C89B3C]"
                  >
                    {autoPlay ? (
                      <>
                        <Pause className="h-3 w-3 text-[#C89B3C]" />
                        <span>AUTO</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 text-[#C89B3C]" />
                        <span>PAUSED</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Main Visual Stage */}
              <div className="relative mt-4 grid items-center gap-6 md:grid-cols-12">
                <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-[radial-gradient(circle_at_50%_50%,#ffffff,#f1f5f9_80%)] p-3 sm:h-[300px] md:col-span-7">
                  <div
                    aria-hidden="true"
                    className="animate-hero-orbit pointer-events-none absolute h-56 w-56 rounded-full border border-dashed border-[#C89B3C]/50"
                  />
                  <img
                    key={activeSample.id}
                    src={activeSample.image}
                    alt={activeSample.name}
                    className={`animate-hero-levitate relative z-10 max-h-full max-w-full rounded-xl transition-all duration-500 ${
                      activeSample.id === "lineup"
                        ? "h-full w-full object-cover"
                        : "h-[230px] w-auto object-contain drop-shadow-[0_18px_22px_rgba(11,31,75,0.22)] sm:h-[270px]"
                    }`}
                  />
                </div>

                {/* Right Editorial Info & Thumbnail Switcher */}
                <div className="flex flex-col justify-between md:col-span-5">
                  <div>
                    <span className="font-mono text-[10px] font-bold tracking-widest text-[#C89B3C] uppercase">
                      {activeSample.tag}
                    </span>
                    <h2 className="font-display mt-1 text-xl font-extrabold text-[#0B1F4B] sm:text-2xl">
                      {activeSample.name}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      Manufactured &amp; marketed by{" "}
                      <strong className="text-[#0B1F4B]">
                        Samson Holdings (Pvt) Ltd.
                      </strong>{" "}
                      — Paint, Glezol Detergents, Printing Chemicals, Screen
                      Printing &amp; Digital Solutions.
                    </p>
                  </div>

                  {/* Clickable Real Product Samples */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {HERO_REAL_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`group overflow-hidden rounded-xl border p-1.5 transition-all ${
                          idx === activeIdx
                            ? "border-[#C89B3C] bg-[#0B1F4B]/5 ring-2 ring-[#C89B3C]/40"
                            : "border-slate-200 bg-white hover:border-[#C89B3C]"
                        }`}
                      >
                        <img
                          src={sample.image}
                          alt={sample.name}
                          className="h-11 w-full rounded object-contain transition-transform group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>

                  {/* Primary Dual CTAs */}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link
                      href="/glezol"
                      className="group relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#0B1F4B] px-5 py-3 text-xs font-bold text-white shadow-md ring-1 ring-[#C89B3C] transition hover:bg-[#132E6B]"
                    >
                      <span
                        aria-hidden="true"
                        className="animate-shine-sweep pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-transparent via-[#E8C56E]/35 to-transparent"
                      />
                      <Sparkles className="h-3.5 w-3.5 text-[#E8C56E]" />
                      <span>Open Glezol Store</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#E8C56E]" />
                    </Link>

                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center rounded-full border-2 border-[#C89B3C] bg-white px-4 py-3 text-xs font-bold text-[#0B1F4B] transition hover:bg-[#C89B3C]/10"
                    >
                      Inquire
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Foreground Split Typography Row 2 ("HOLDINGS") */}
          <div
            className="pointer-events-none relative z-10 -mt-4 w-full overflow-hidden text-center select-none sm:-mt-8 lg:-mt-10"
            style={{
              transform: `translate3d(${(mouseShift.x * 0.3).toFixed(1)}px, ${(
                mouseShift.y * 0.2
              ).toFixed(1)}px, 0)`,
              transition: "transform 0.25s ease-out",
            }}
          >
            <p className="font-display animate-mask-rise text-[13vw] leading-[0.9] font-extrabold tracking-tighter text-transparent [-webkit-text-stroke:2px_#0B1F4B] sm:text-[11vw] lg:text-[128px]">
              HOLDINGS
            </p>
          </div>
        </div>

        {/* Bottom Editorial Tagline & Contact Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs font-medium text-slate-600 sm:flex-row sm:text-sm">
          <p className="text-center sm:text-left">
            <strong className="text-[#0B1F4B]">
              Manufacturing &amp; Importing Excellence
            </strong>{" "}
            — Started mid-1990s in offset &amp; large-format fabric printing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#C89B3C]" />
              140 Courts Rd, Mawanella
            </span>
            <a
              href={SITE_CONFIG.contact.mobilePrimaryHref}
              className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0B1F4B] hover:text-[#C89B3C]"
            >
              <Phone className="h-4 w-4 text-[#C89B3C]" />
              {SITE_CONFIG.contact.mobilePrimaryDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
