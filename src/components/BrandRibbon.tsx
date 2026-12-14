"use client";

import { useRef, useState } from "react";
import { BRAND_LOGOS } from "@/data/siteConfig";

const TICKER_WORDS = [
  "PAINT & COATINGS",
  "GLEZOL DETERGENTS",
  "PRINTING CHEMICALS",
  "SCREEN PRINTING",
  "DIGITAL SOLUTIONS",
  "ESTABLISHED MID-1990s",
  "MAWANELLA • SRI LANKA",
];

/**
 * BrandRibbon
 * Combines:
 * 1. Continuous Brands Logos Sliding Ribbon (infinite marquee, pauses on hover).
 * 2. Webflow-style staggered horizontal drag-slider with live Gold progress bar.
 */
export default function BrandRibbon() {
  const repeatedLogos = [...BRAND_LOGOS, ...BRAND_LOGOS];
  const repeatedWords = [...TICKER_WORDS, ...TICKER_WORDS];

  const trackRef = useRef<HTMLDivElement>(null);
  const [dragProgress, setDragProgress] = useState(18);
  const dragInfo = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const handleScrollTrack = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    setDragProgress(Math.round((el.scrollLeft / max) * 100));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    dragInfo.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragInfo.current.active) return;
    const dx = (e.clientX - dragInfo.current.startX) * 1.6;
    el.scrollLeft = dragInfo.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    dragInfo.current.active = false;
  };

  return (
    <section
      id="brands"
      className="relative z-10 border-y border-slate-200 bg-slate-50/90 py-12"
    >
      <div className="mx-auto mb-6 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <span className="font-mono text-xs font-bold tracking-widest text-[#0B1F4B] uppercase">
            Our Brands &amp; Industrial Divisions
          </span>
          <span className="text-xs font-medium text-[#C89B3C]">
            Drag cards horizontally or hover ribbon to pause
          </span>
        </div>
      </div>

      {/* Track 1: Infinite Sliding Brand Ribbon */}
      <div className="marquee-wrapper overflow-hidden">
        <div className="animate-marquee flex items-center gap-5 px-4">
          {repeatedLogos.map((brand, i) => (
            <div
              key={`${brand.id}-${i}`}
              className="group flex shrink-0 items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C89B3C] hover:shadow-md"
            >
              <img
                src={brand.logoImage}
                alt={brand.name}
                className={`h-10 w-auto object-contain transition ${
                  brand.isRealLogo
                    ? ""
                    : "rounded-lg bg-[#0B1F4B] px-2 py-1 opacity-85"
                }`}
              />
              <div>
                <div className="font-display text-sm font-bold tracking-wide text-[#0B1F4B]">
                  {brand.name}
                </div>
                <div className="text-[11px] text-slate-500">
                  {brand.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Track 2: Staggered Drag-Slider Cards + Gold Progress Bar (like gb-afterlife Cast) */}
      <div className="relative mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div
          ref={trackRef}
          onScroll={handleScrollTrack}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="flex cursor-grab gap-5 overflow-x-auto pt-4 pb-6 select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {BRAND_LOGOS.map((brand, idx) => (
            <div
              key={`drag-${brand.id}`}
              className={`w-60 shrink-0 rounded-2xl border border-[#0B1F4B]/12 bg-white p-5 shadow-md transition hover:border-[#C89B3C] ${
                idx % 2 === 1 ? "translate-y-3" : "-translate-y-1"
              }`}
            >
              <div className="flex h-20 items-center justify-center rounded-xl bg-slate-50 p-3">
                <img
                  src={brand.logoImage}
                  alt={brand.name}
                  draggable={false}
                  className={`max-h-14 w-auto object-contain ${
                    brand.isRealLogo ? "" : "rounded-lg bg-[#0B1F4B] px-3 py-1"
                  }`}
                />
              </div>
              <p className="font-display mt-3 text-sm font-bold text-[#0B1F4B]">
                {brand.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{brand.category}</p>
            </div>
          ))}
        </div>

        {/* Thin Gold Progress Track */}
        <div className="mt-1 h-[2px] w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-gradient-to-r from-[#0B1F4B] via-[#C89B3C] to-[#E8C56E] transition-all duration-150"
            style={{ width: `${Math.max(15, dragProgress)}%` }}
          />
        </div>
      </div>

      {/* Track 3: Reverse Kinetic Sector Ticker */}
      <div className="marquee-wrapper mt-6 overflow-hidden border-t border-slate-200/80 pt-4">
        <div className="animate-marquee-reverse flex items-center gap-8">
          {repeatedWords.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="flex shrink-0 items-center gap-8 font-mono text-xs font-semibold tracking-[0.2em] text-[#0B1F4B]/60"
            >
              <span className="transition-colors hover:text-[#C89B3C]">
                {word}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C89B3C]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
