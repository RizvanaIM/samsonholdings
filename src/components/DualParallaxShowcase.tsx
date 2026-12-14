"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

interface ShowcaseSlide {
  indexLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  price: string;
  frontImage: string;
  backImage: string;
}

const SLIDES: ShowcaseSlide[] = [
  {
    indexLabel: "1 / 4",
    eyebrow: "GLEZOL LINEUP 1/4",
    title: "Turbo Laundry Power",
    subtitle:
      "Araliya-scented 4L liquid detergent paired with concentrated Clorex for radiant whites and stain-free colours.",
    price: "Rs. 1,350.00 • 4 L",
    frontImage: "/images/glezol/washing-liquid.jpg",
    backImage: "/images/glezol/combo-turbo-clorex.jpg",
  },
  {
    indexLabel: "2 / 4",
    eyebrow: "GLEZOL LINEUP 2/4",
    title: "Home & Kitchen Care",
    subtitle:
      "Strawberry & Chamomile anti-bacterial Hand Wash alongside concentrated Lemon Dish Wash for everyday hygiene.",
    price: "From Rs. 900.00 • 4 L",
    frontImage: "/images/glezol/hand-wash.jpg",
    backImage: "/images/glezol/combo-hand-dish.jpg",
  },
  {
    indexLabel: "3 / 4",
    eyebrow: "GLEZOL LINEUP 3/4",
    title: "Floor & Pinol Shield",
    subtitle:
      "Heavy-duty grout & hard-floor cleaners paired with biodegradable Pinol multipurpose pine disinfectant.",
    price: "From Rs. 900.00 • 4 L",
    frontImage: "/images/glezol/floor-cleaner.jpg",
    backImage: "/images/glezol/pinol.jpg",
  },
  {
    indexLabel: "4 / 4",
    eyebrow: "GLEZOL LINEUP 4/4",
    title: "Automotive Pro Care",
    subtitle:
      "Silicone-base Extreme Tyre Shine, 3X Car Wash Concentrate, Undercarriage Wash & Interior Polish for service bays.",
    price: "4 L & 10 L Commercial Packs",
    frontImage: "/images/glezol/tyre-shine.jpg",
    backImage: "/images/glezol/hero-lineup.jpg",
  },
];

/**
 * DualParallaxShowcase
 * Inspired by gb-afterlife.webflow.io's `#equipment` 4-slide showcase:
 * Two overlapping real product photo layers respond to mouse coordinates
 * at 1.0x (back) and 1.6x (front) differential 2D parallax speeds.
 */
export default function DualParallaxShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const slide = SLIDES[slideIdx];

  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % SLIDES.length);

  const handleMove = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (clientX - rect.left) / rect.width - 0.5;
    const ny = (clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 24, y: ny * 18 });
  };

  return (
    <section
      ref={stageRef}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      className="relative z-10 border-y border-slate-200 bg-[#F8FAFC] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Editorial Counter, Masked Title & Controls */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#0B1F4B] px-3.5 py-1 font-mono text-xs font-bold text-[#E8C56E]">
                  {slide.eyebrow}
                </span>
                <span className="font-mono text-xs font-bold text-[#C89B3C]">
                  {slide.price}
                </span>
              </div>

              <div className="mt-5 overflow-hidden">
                <h2
                  key={slide.title}
                  className="font-display animate-mask-rise text-4xl leading-tight font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl"
                >
                  {slide.title}
                </h2>
              </div>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {slide.subtitle}
              </p>

              {/* Circular Prev/Next Buttons + Direct E-Store Link */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous showcase item"
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0B1F4B]/20 bg-white text-[#0B1F4B] transition hover:border-[#C89B3C] hover:bg-[#0B1F4B] hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next showcase item"
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0B1F4B]/20 bg-white text-[#0B1F4B] transition hover:border-[#C89B3C] hover:bg-[#0B1F4B] hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  href="/glezol"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B1F4B] px-6 py-3 text-xs font-bold text-white shadow-md ring-1 ring-[#C89B3C] transition hover:bg-[#132E6B] sm:text-sm"
                >
                  <span>Shop Glezol Range</span>
                  <ArrowUpRight className="h-4 w-4 text-[#E8C56E]" />
                </Link>
              </div>
            </div>

            {/* Right: 1.6x Differential 2D Mouse-Parallax Media Pair */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto flex h-[340px] max-w-xl items-center justify-center sm:h-[420px]">
                {/* Back Photo Layer (1.0x parallax) */}
                <div
                  style={{
                    transform: `translate3d(${(mouseOffset.x * 0.8).toFixed(
                      1
                    )}px, ${(mouseOffset.y * 0.8).toFixed(1)}px, 0)`,
                    transition: "transform 0.25s ease-out",
                  }}
                  className="absolute top-2 right-2 h-60 w-[78%] overflow-hidden rounded-2xl border-2 border-[#C89B3C]/45 bg-white p-2 shadow-xl sm:h-72"
                >
                  <img
                    key={`back-${slide.title}`}
                    src={slide.backImage}
                    alt={slide.title}
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>

                {/* Front Cutout Bottle Layer (1.6x parallax) */}
                <div
                  style={{
                    transform: `translate3d(${(mouseOffset.x * 1.6).toFixed(
                      1
                    )}px, ${(mouseOffset.y * 1.6).toFixed(1)}px, 0)`,
                    transition: "transform 0.18s ease-out",
                  }}
                  className="animate-hero-levitate relative z-20 mr-auto mt-auto mb-2 ml-2 h-60 w-52 overflow-hidden rounded-2xl border-2 border-[#0B1F4B] bg-white p-3 shadow-2xl sm:h-72 sm:w-64"
                >
                  <img
                    key={`front-${slide.title}`}
                    src={slide.frontImage}
                    alt={slide.title}
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full bg-[#C89B3C] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#0B1F4B]">
                    {slide.indexLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
