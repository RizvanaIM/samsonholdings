"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Sparkles,
  MapPin,
  Phone,
  ShieldCheck,
  Award,
  Play,
  Pause,
} from "lucide-react";
import { SITE_CONFIG, SECTORS } from "@/data/siteConfig";

interface RealSample {
  id: string;
  name: string;
  tag: string;
  price: string;
  image: string;
}

const REAL_HERO_SAMPLES: RealSample[] = [
  {
    id: "lineup",
    name: "Glezol Complete 2026 Lineup",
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

export default function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeSampleIdx, setActiveSampleIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50 });

  const activeSample = REAL_HERO_SAMPLES[activeSampleIdx];

  // Auto-cycle real product samples smoothly unless paused or hovered
  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveSampleIdx((prev) => (prev + 1) % REAL_HERO_SAMPLES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const handleStageMove = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 12,
      ry: (nx - 0.5) * 14,
      px: nx * 100,
      py: ny * 100,
    });
  };

  const resetStageTilt = () => {
    setTilt({ rx: 0, ry: 0, px: 50, py: 50 });
  };

  // Pick 4 satellite thumbnails excluding the currently centered one
  const satelliteSamples = REAL_HERO_SAMPLES.filter(
    (_, idx) => idx !== activeSampleIdx
  ).slice(0, 4);

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* ================================================================
            LEFT: EXECUTIVE TYPOGRAPHY & COMMERCIAL ACTIONS
           ================================================================ */}
        <div className="lg:col-span-6">
          {/* Commercial Heritage Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C89B3C]/55 bg-white/90 px-4 py-1.5 text-xs font-bold text-[#0B1F4B] shadow-sm backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C89B3C] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C89B3C]" />
            </span>
            <span className="font-mono tracking-wide uppercase">
              Est. Mid-1990s • Mawanella, Sri Lanka
            </span>
          </div>

          {/* Bold Commercial Display Headline */}
          <h1 className="font-display mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl xl:text-6xl">
            MANUFACTURERS OF{" "}
            <span className="relative inline-block">
              <span className="animate-gradient-text bg-gradient-to-r from-[#0B1F4B] via-[#C89B3C] to-[#0B1F4B] bg-clip-text text-transparent">
                HOUSEHOLD & INDUSTRIAL
              </span>
              <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-gradient-to-r from-[#C89B3C] via-[#E8C56E] to-transparent" />
            </span>{" "}
            DETERGENTS{" "}
            {/* <span className="text-[#C89B3C]">HOMES &amp; INDUSTRY.</span> */}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Starting in the mid-1990s with offset and large-format fabric
            printing,{" "}
            <strong className="text-[#0B1F4B]">
              Samson Holdings (Pvt) Ltd.
            </strong>{" "}
            powers Sri Lanka across 5 divisions - featuring our flagship{" "}
            <Link
              href="/glezol"
              className="font-bold text-[#0B1F4B] underline decoration-[#C89B3C] decoration-2 underline-offset-4 transition hover:text-[#C89B3C]"
            >
              Glezol Detergents
            </Link>{" "}
            lineup.
          </p>

          {/* Interactive 5-Sector Quick Chips */}
          <div className="mt-6 flex flex-wrap gap-2">
            {SECTORS.map((s) =>
              s.externalRoute ? (
                <Link
                  key={s.id}
                  href={s.externalRoute}
                  className="inline-flex items-center gap-1 rounded-full bg-[#0B1F4B] px-3.5 py-1.5 text-xs font-bold text-[#E8C56E] shadow-sm ring-1 ring-[#C89B3C] transition hover:scale-105"
                >
                  <Sparkles className="h-3 w-3" />
                  {s.title}
                </Link>
              ) : (
                <a
                  key={s.id}
                  href="#sectors"
                  className="rounded-full border border-[#0B1F4B]/15 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0B1F4B] transition hover:border-[#C89B3C] hover:bg-[#C89B3C]/10"
                >
                  {s.title}
                </a>
              )
            )}
          </div>

          {/* Primary Commercial CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/glezol"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#0B1F4B] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#0B1F4B]/25 ring-2 ring-[#C89B3C]/70 transition-all duration-300 hover:scale-[1.03] hover:bg-[#132E6B]"
            >
              {/* Metallic gold shine sweep */}
              <span
                aria-hidden="true"
                className="animate-shine-sweep pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-[#E8C56E]/35 to-transparent"
              />
              <Sparkles className="h-4 w-4 text-[#E8C56E]" />
              <span>Shop Glezol E-Store</span>
              <ArrowUpRight className="h-4 w-4 text-[#E8C56E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#C89B3C] bg-white px-7 py-4 text-sm font-bold text-[#0B1F4B] shadow-sm transition-all duration-300 hover:bg-[#C89B3C]/10"
            >
              <span>Wholesale &amp; Trade Inquiry</span>
            </a>
          </div>

          {/* HQ Trust Strip */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6 text-xs font-medium text-slate-600 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#C89B3C]" />
              140 Courts Rd, Mawanella
            </span>
            <a
              href={SITE_CONFIG.contact.mobilePrimaryHref}
              className="inline-flex items-center gap-2 font-mono font-semibold text-[#0B1F4B] transition hover:text-[#C89B3C]"
            >
              <Phone className="h-4 w-4 text-[#C89B3C]" />
              {SITE_CONFIG.contact.mobilePrimaryDisplay} /{" "}
              {SITE_CONFIG.contact.mobileSecondaryDisplay}
            </a>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#0B1F4B]" />
              30+ Years Heritage
            </span>
          </div>
        </div>

        {/* ================================================================
            RIGHT: 3D REAL-PRODUCT SPATIAL PARALLAX STAGE
           ================================================================ */}
        <div className="lg:col-span-6">
          <div
            ref={stageRef}
            onMouseEnter={() => setAutoPlay(false)}
            onMouseLeave={() => {
              resetStageTilt();
              setAutoPlay(true);
            }}
            onMouseMove={(e) => handleStageMove(e.clientX, e.clientY)}
            onTouchMove={(e) => {
              if (e.touches[0]) {
                handleStageMove(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchEnd={resetStageTilt}
            className="relative mx-auto max-w-[560px]"
            style={{ perspective: "1200px" }}
          >
            {/* 3D Tilting Stage Card */}
            <div
              className="relative rounded-[2rem] border-2 border-[#C89B3C]/50 bg-gradient-to-br from-white via-slate-50 to-[#FBF7EC] p-5 shadow-[0_28px_70px_-18px_rgba(11,31,75,0.22)] transition-transform duration-200 ease-out sm:p-7"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Dynamic Gold Spotlight Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[2rem]"
                style={{
                  background: `radial-gradient(420px circle at ${tilt.px}% ${tilt.py}%, rgba(200,155,60,0.18), transparent 65%)`,
                }}
              />

              {/* Top Stage Bar */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src={SITE_CONFIG.glezolLogoPath}
                    alt="Glezol Detergents"
                    className="h-8 w-auto rounded-md object-contain"
                  />
                  <span className="hidden rounded-full bg-[#0B1F4B] px-3 py-1 font-mono text-[10px] font-bold text-[#E8C56E] sm:inline-block">
                    REAL PRODUCT SAMPLES
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  aria-label={autoPlay ? "Pause showcase" : "Play showcase"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1F4B]/15 bg-white px-3 py-1 font-mono text-[10px] font-bold text-[#0B1F4B] shadow-sm transition hover:border-[#C89B3C]"
                >
                  {autoPlay ? (
                    <>
                      <Pause className="h-3 w-3 text-[#C89B3C]" />
                      <span>LIVE 3D</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 text-[#C89B3C]" />
                      <span>PAUSED</span>
                    </>
                  )}
                </button>
              </div>

              {/* Center 3D Levitating Product Stage */}
              <div className="relative z-10 mt-5 flex h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-[#0B1F4B]/10 bg-white sm:h-[330px]">
                {/* Rotating Gold & Navy Concentric Rings */}
                <div
                  aria-hidden="true"
                  className="animate-hero-orbit pointer-events-none absolute h-64 w-64 rounded-full border border-dashed border-[#C89B3C]/45 sm:h-72 sm:w-72"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(200,155,60,0.16),rgba(11,31,75,0.04)_65%,transparent)] sm:h-56 sm:w-56"
                />

                {/* Real Levitating Product Photo */}
                <div
                  key={activeSample.id}
                  className="animate-hero-levitate relative z-10 flex h-full w-full items-center justify-center p-4"
                  style={{ transform: "translateZ(42px)" }}
                >
                  <img
                    src={activeSample.image}
                    alt={activeSample.name}
                    className={`max-h-full max-w-full rounded-xl transition-all duration-500 ${
                      activeSample.id === "lineup"
                        ? "h-full w-full object-cover shadow-lg"
                        : "h-[245px] w-auto object-contain drop-shadow-[0_18px_22px_rgba(11,31,75,0.22)] sm:h-[290px]"
                    }`}
                  />
                </div>

                {/* Floating Price Badge (3D Z-Pop) */}
                <div
                  className="absolute top-3.5 right-3.5 z-20 rounded-full bg-[#0B1F4B] px-3.5 py-1.5 font-mono text-xs font-extrabold text-[#E8C56E] shadow-lg ring-1 ring-[#C89B3C]"
                  style={{ transform: "translateZ(55px)" }}
                >
                  {activeSample.price}
                </div>

                {/* Left-bottom Product Info Overlay */}
                <div
                  className="absolute bottom-3.5 left-3.5 z-20 max-w-[75%] rounded-xl border border-[#0B1F4B]/10 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-md"
                  style={{ transform: "translateZ(50px)" }}
                >
                  <p className="font-mono text-[10px] font-bold text-[#C89B3C]">
                    {activeSample.tag}
                  </p>
                  <p className="font-display truncate text-sm font-extrabold text-[#0B1F4B]">
                    {activeSample.name}
                  </p>
                </div>
              </div>

              {/* Floating Real-Sample Selector Dock */}
              <div className="relative z-20 mt-4">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0B1F4B]">
                    <Award className="h-3.5 w-3.5 text-[#C89B3C]" />
                    CLICK ANY SAMPLE TO INSPECT
                  </span>
                  <Link
                    href="/glezol"
                    className="inline-flex items-center gap-1 font-bold text-[#0B1F4B] hover:text-[#C89B3C]"
                  >
                    Full Store <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {satelliteSamples.map((sample) => {
                    const realIdx = REAL_HERO_SAMPLES.findIndex(
                      (s) => s.id === sample.id
                    );
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setActiveSampleIdx(realIdx)}
                        className="group animate-hero-levitate-delayed flex flex-col items-center rounded-xl border border-slate-200 bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89B3C] hover:shadow-md"
                      >
                        <img
                          src={sample.image}
                          alt={sample.name}
                          className="h-12 w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-110 sm:h-14"
                        />
                        <span className="mt-1.5 w-full truncate text-center font-mono text-[9px] font-bold text-[#0B1F4B]">
                          {sample.name.replace("Glezol ", "")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
