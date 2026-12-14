"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const COLLAGE_CARDS = [
  {
    src: "/images/glezol/hand-wash.jpg",
    label: "Hand Wash 4L",
    plane: 1,
  },
  {
    src: "/images/glezol/dish-wash.jpg",
    label: "Dish Wash 4L",
    plane: 1.35,
  },
  {
    src: "/images/glezol/washing-liquid.jpg",
    label: "Turbo Laundry 4L",
    plane: 0.9,
  },
  {
    src: "/images/glezol/floor-cleaner.jpg",
    label: "Floor Cleaner 4L",
    plane: 1.25,
  },
  {
    src: "/images/glezol/pinol.jpg",
    label: "Glezol Pinol 4L",
    plane: 1.1,
  },
  {
    src: "/images/glezol/clorex.jpg",
    label: "Glezol Clorex 4L",
    plane: 1.4,
  },
  {
    src: "/images/glezol/tyre-shine.jpg",
    label: "Extreme Tyre Shine",
    plane: 0.95,
  },
  {
    src: "/images/glezol/combo-hand-dish.jpg",
    label: "Kitchen Value Duo",
    plane: 1.2,
  },
];

/**
 * DiagonalCollage
 * Inspired by gb-afterlife.webflow.io's `#quote` + `#mems` diagonal scroll collage:
 * 1. Deep Navy editorial statement with inline real Glezol product thumbnails.
 * 2. Scroll-scrubbed 2D diagonal collage of real Glezol bottles & the 2D Glezol
 *    Animated Man gliding across the multi-plane gallery as you scroll!
 */
export default function DiagonalCollage() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scrub, setScrub] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = wrapRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = (vh - rect.top) / (vh + rect.height);
        setScrub(Math.max(0, Math.min(1, progress)));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const diagX = -40 - scrub * 160;
  const diagY = 20 - scrub * 90;

  return (
    <section
      ref={wrapRef}
      className="relative z-10 overflow-hidden bg-[#0B1F4B] py-20 text-white"
    >
      {/* Subtle Top & Bottom Gold Lines */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Inline-Media Editorial Thesis Statement (like #quote) */}
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-xs font-bold tracking-[0.28em] text-[#E8C56E] uppercase">
            Sri Lankan Heritage • Since Mid-1990s
          </p>

          <h2 className="font-display mt-5 text-3xl leading-[1.25] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Crafted in Mawanella{" "}
            <span className="inline-flex align-middle">
              <img
                src="/images/glezol/washing-liquid.jpg"
                alt="Glezol Turbo"
                className="mx-1.5 inline-block h-11 w-14 rounded-xl border-2 border-[#C89B3C] bg-white object-contain p-0.5 shadow-lg sm:h-14 sm:w-20"
              />
            </span>{" "}
            trusted across{" "}
            <span className="text-[#E8C56E]">Sri Lanka</span>{" "}
            <span className="inline-flex align-middle">
              <img
                src="/images/glezol/combo-hand-dish.jpg"
                alt="Glezol Combo"
                className="mx-1.5 inline-block h-11 w-14 rounded-xl border-2 border-[#C89B3C] bg-white object-contain p-0.5 shadow-lg sm:h-14 sm:w-20"
              />
            </span>{" "}
            engineered to perform.
          </h2>
        </div>

        {/* Scroll-Scrubbed Diagonal Gallery + Animated Glezol Man */}
        <div className="relative mt-14 overflow-hidden rounded-3xl border border-[#C89B3C]/40 bg-[#081739] p-6 sm:p-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* 2D Animated Glezol Man Badge inside Collage */}
              <div className="animate-mascot-float flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C89B3C] bg-white p-1 shadow-md">
                <svg viewBox="0 0 64 64" className="h-10 w-10">
                  <circle cx="32" cy="22" r="12" fill="#F4C095" />
                  <path
                    d="M20 20 C20 10 27 7 33 7 C40 7 45 12 44 20 Z"
                    fill="#0B1F4B"
                  />
                  <rect
                    x="18"
                    y="36"
                    width="28"
                    height="22"
                    rx="10"
                    fill="#0B1F4B"
                  />
                  <rect
                    x="24"
                    y="42"
                    width="16"
                    height="8"
                    rx="3"
                    fill="#C89B3C"
                  />
                </svg>
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-[#E8C56E]">
                  GLEZOL REAL PRODUCT GALLERY
                </p>
                <p className="text-xs text-slate-300">
                  Scroll to glide across our genuine 4L &amp; 10L product range
                </p>
              </div>
            </div>

            <Link
              href="/glezol"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C89B3C] to-[#E8C56E] px-5 py-2.5 text-xs font-extrabold text-[#0B1F4B] transition hover:scale-105"
            >
              <span>Order Now</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Diagonal Moving Multi-Plane Card Grid */}
          <div
            className="grid grid-cols-2 gap-4 will-change-transform sm:grid-cols-4"
            style={{
              transform: `translate3d(${(diagX * 0.22).toFixed(1)}px, ${(
                diagY * 0.35
              ).toFixed(1)}px, 0)`,
            }}
          >
            {COLLAGE_CARDS.map((card, i) => {
              const individualShiftY =
                (scrub - 0.5) * 44 * (i % 2 === 0 ? 1 : -1) * card.plane;

              return (
                <div
                  key={card.label}
                  style={{
                    transform: `translate3d(0, ${individualShiftY.toFixed(
                      1
                    )}px, 0)`,
                  }}
                  className="group overflow-hidden rounded-2xl border border-[#C89B3C]/40 bg-white p-3 text-[#0B1F4B] shadow-xl transition-shadow hover:border-[#E8C56E]"
                >
                  <img
                    src={card.src}
                    alt={card.label}
                    className="h-32 w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-105 sm:h-40"
                  />
                  <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2">
                    <span className="truncate font-mono text-[11px] font-bold text-[#0B1F4B]">
                      {card.label}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#C89B3C]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
