"use client";

import { useEffect, useRef, useState } from "react";

const RIBBON_ONE =
  "SAMSON HOLDINGS (PVT) LTD. • OFFSET & LARGE-FORMAT FABRIC HERITAGE SINCE MID-1990s • MAWANELLA, SRI LANKA • ";
const RIBBON_TWO =
  "PAINT & COATINGS • GLEZOL DETERGENTS • PRINTING CHEMICALS • SCREEN PRINTING • DIGITAL SOLUTIONS • ";

/**
 * CrossingRibbons
 * Inspired by gb-afterlife.webflow.io's crossing diagonal `.tape-1` and `.tape-2`:
 * Two tilted architectural ribbons (Navy & Gold) that scrub horizontally in
 * opposite directions as the user scrolls down the page.
 */
export default function CrossingRibbons() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrub, setScrub] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = (vh - rect.top) / (vh + rect.height);
        setScrub(Math.max(-0.5, Math.min(1.5, progress)));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const shiftLeft = -(scrub * 320);
  const shiftRight = -420 + scrub * 320;

  return (
    <div
      ref={sectionRef}
      aria-hidden="true"
      className="relative z-20 -my-4 overflow-hidden py-12 select-none sm:py-16"
    >
      {/* Ribbon 1: Deep Navy with Gold Typography (+2.6deg tilt) */}
      <div
        className="w-[140vw] -ml-[20vw] bg-[#0B1F4B] py-3.5 text-[#E8C56E] shadow-lg ring-1 ring-[#C89B3C]/60"
        style={{ transform: "rotate(2.4deg)" }}
      >
        <div
          className="flex whitespace-nowrap font-mono text-xs font-extrabold tracking-[0.22em] uppercase will-change-transform sm:text-sm"
          style={{ transform: `translate3d(${shiftLeft}px, 0, 0)` }}
        >
          <span>{RIBBON_ONE.repeat(5)}</span>
        </div>
      </div>

      {/* Ribbon 2: Metallic Gold with Deep Navy Typography (-2.8deg tilt) */}
      <div
        className="-mt-4 w-[140vw] -ml-[20vw] bg-gradient-to-r from-[#C89B3C] via-[#E8C56E] to-[#C89B3C] py-3.5 text-[#0B1F4B] shadow-xl"
        style={{ transform: "rotate(-2.8deg)" }}
      >
        <div
          className="flex whitespace-nowrap font-mono text-xs font-extrabold tracking-[0.22em] uppercase will-change-transform sm:text-sm"
          style={{ transform: `translate3d(${shiftRight}px, 0, 0)` }}
        >
          <span>{RIBBON_TWO.repeat(5)}</span>
        </div>
      </div>
    </div>
  );
}
