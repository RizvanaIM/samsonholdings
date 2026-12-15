"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { HERO_SLIDES, SECTORS, SITE_CONFIG } from "@/data/siteConfig";

/**
 * HeroSection
 * Full-bleed Sliding Images Background Hero for Samson Holdings (Pvt) Ltd.
 * - Crossfading 16:9 background photos with smooth Ken Burns motion
 * - Subtle 3D orbital gold/navy accents & interactive 3D glassmorphic sector card
 * - Clear navigation to Glezol (/glezol), Paint & Coatings, and Samson IT
 */
export default function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[slideIdx];

  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setMouseTilt({ rx: 0, ry: 0 });
      }}
      className="relative z-10 min-h-[540px] overflow-hidden bg-[#0B1F4B] text-white sm:min-h-[680px] lg:min-h-[740px]"
    >
      {/* ====================================================================
          SLIDING FULL-BLEED BACKGROUND IMAGES + KEN BURNS ZOOM
         ==================================================================== */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === slideIdx;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "z-0 opacity-100" : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <img
              key={isActive ? `${slide.id}-active` : slide.id}
              src={slide.image}
              alt={slide.title}
              className={`h-full w-full object-cover ${
                isActive ? "animate-ken-burns" : ""
              }`}
            />
          </div>
        );
      })}

      {/* Deep Navy Commercial Gradient Scrim for Crisp Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#06122E]/95 via-[#0B1F4B]/80 to-[#0B1F4B]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#06122E]/90 via-transparent to-[#06122E]/40"
      />

      {/* Subtle 3D Orbital Gold Rings Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-12 z-[2] hidden h-[440px] w-[440px] items-center justify-center lg:flex"
        style={{ perspective: "1000px" }}
      >
        <div className="animate-spin-3d h-full w-full rounded-full border border-[#C89B3C]/30" />
        <div className="animate-spin-3d-reverse absolute h-[320px] w-[320px] rounded-full border border-dashed border-white/20" />
      </div>

      {/* ====================================================================
          HERO CONTENT OVERLAY
         ==================================================================== */}
      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-4 pt-6 pb-6 sm:min-h-[680px] sm:px-6 sm:pt-14 sm:pb-8 lg:min-h-[740px]">
        {/* Top Heritage Stamp */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold tracking-[0.16em] text-[#E8C56E] uppercase sm:text-[11px] sm:tracking-[0.22em]">
          <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#C89B3C]/50 bg-[#0B1F4B]/70 px-3 py-1 backdrop-blur-md sm:px-3.5">
            <span className="h-2 w-2 shrink-0 animate-ping rounded-full bg-[#E8C56E]" />
            <span className="truncate">{activeSlide.eyebrow}</span>
          </span>
          <span className="hidden text-slate-300 sm:inline">
            MAWANELLA • KEGALLE DISTRICT • SRI LANKA
          </span>
        </div>

        {/* Center Grid: Editorial Headline Left + 3D Glass Sector Card Right */}
        <div className="my-auto grid items-center gap-7 py-5 sm:gap-10 sm:py-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div key={activeSlide.id} className="animate-fade-up">
              <h1 className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {activeSlide.title}{" "}
                <span className="block bg-gradient-to-r from-[#E8C56E] via-[#F6E2A5] to-[#C89B3C] bg-clip-text text-transparent">
                  {activeSlide.highlight}
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
                {activeSlide.description}
              </p>
            </div>

            {/* Dual CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              {activeSlide.ctaHref.startsWith("/") ? (
                <Link
                  href={activeSlide.ctaHref}
                  className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#C89B3C] via-[#E8C56E] to-[#C89B3C] px-6 py-3.5 text-sm font-extrabold text-[#0B1F4B] shadow-xl transition hover:scale-[1.03] sm:w-auto sm:px-7"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ) : (
                <a
                  href={activeSlide.ctaHref}
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#C89B3C] via-[#E8C56E] to-[#C89B3C] px-6 py-3.5 text-sm font-extrabold text-[#0B1F4B] shadow-xl transition hover:scale-[1.03] sm:w-auto sm:px-7"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              <Link
                href="/glezol"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:border-[#E8C56E] hover:bg-white/20 sm:w-auto"
              >
                <span>Glezol E-Store</span>
                <ArrowUpRight className="h-4 w-4 text-[#E8C56E]" />
              </Link>
            </div>
          </div>

          {/* Right: 3D Tilting Glassmorphic 3-Sector Quick Navigator */}
          <div
            className="lg:col-span-5"
            style={{ perspective: "1100px" }}
          >
            <div
              className="rounded-3xl border border-[#C89B3C]/50 bg-[#071535]/80 p-5 shadow-2xl backdrop-blur-xl transition-transform duration-200 ease-out sm:p-6"
              style={{
                transform: `rotateX(${mouseTilt.rx.toFixed(
                  1
                )}deg) rotateY(${mouseTilt.ry.toFixed(1)}deg)`,
              }}
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="font-mono text-[11px] font-bold tracking-widest text-[#E8C56E] uppercase">
                  Our 3 Business Sectors
                </span>
                <span className="font-mono text-xs text-slate-300">
                  0{slideIdx + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {SECTORS.map((sec, idx) => {
                  const isGlezol = Boolean(sec.externalRoute);
                  return (
                    <div
                      key={sec.id}
                      className={`group flex items-center justify-between gap-3 rounded-2xl border p-3 transition-all ${
                        isGlezol
                          ? "border-[#C89B3C]/70 bg-gradient-to-r from-[#C89B3C]/20 to-white/5 hover:bg-[#C89B3C]/30"
                          : "border-white/10 bg-white/5 hover:border-[#C89B3C]/50 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0B1F4B] font-mono text-xs font-bold text-[#E8C56E] ring-1 ring-[#C89B3C]/50">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-bold text-white">
                            {sec.title}
                          </p>
                          <p className="truncate text-[11px] text-slate-300">
                            {sec.shortTag}
                          </p>
                        </div>
                      </div>

                      {sec.externalRoute ? (
                        <Link
                          href={sec.externalRoute}
                          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#C89B3C] px-3 py-1.5 text-[11px] font-extrabold text-[#0B1F4B] transition hover:bg-[#E8C56E]"
                        >
                          <span>Shop</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      ) : (
                        <a
                          href="#sectors"
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-bold text-white transition hover:border-[#E8C56E] hover:text-[#E8C56E]"
                        >
                          <span>View</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#E8C56E]" />
                  140 Courts Rd, Mawanella
                </span>
                <a
                  href={SITE_CONFIG.contact.mobilePrimaryHref}
                  className="inline-flex items-center gap-1.5 font-mono font-bold text-[#E8C56E] hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {SITE_CONFIG.contact.mobilePrimaryDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Slide Controls & Progress Indicators */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-center">
          {/* Progress Bars per Slide */}
          <div className="grid flex-1 grid-cols-4 gap-2 sm:max-w-md">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show slide ${idx + 1}: ${s.title}`}
                onClick={() => setSlideIdx(idx)}
                className="group py-2 text-left"
              >
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                  {idx === slideIdx ? (
                    <div
                      key={`${s.id}-${paused ? "paused" : "run"}`}
                      className={`h-full bg-[#E8C56E] ${
                        paused ? "w-full" : "animate-slide-progress"
                      }`}
                    />
                  ) : (
                    <div
                      className={`h-full transition-all ${
                        idx < slideIdx ? "w-full bg-white/55" : "w-0"
                      }`}
                    />
                  )}
                </div>
                <span className="mt-1.5 hidden font-mono text-[10px] font-semibold text-slate-300 group-hover:text-white sm:block">
                  0{idx + 1}. {s.id === "samson-it" ? "Samson IT" : s.id.toUpperCase()}
                </span>
              </button>
            ))}
          </div>

          {/* Prev / Next Slide Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:border-[#E8C56E] hover:bg-[#C89B3C] hover:text-[#0B1F4B]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:border-[#E8C56E] hover:bg-[#C89B3C] hover:text-[#0B1F4B]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
