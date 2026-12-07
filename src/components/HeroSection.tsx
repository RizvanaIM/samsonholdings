"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Sparkles,
  MapPin,
  Phone,
  Layers,
  ShieldCheck,
  Award,
} from "lucide-react";
import TiltCard from "./TiltCard";
import { SITE_CONFIG, SECTORS } from "@/data/siteConfig";

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSector = SECTORS[activeIndex];

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Hero Content */}
        <div className="lg:col-span-7">
          {/* Commercial Heritage Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C89B3C]/45 bg-[#C89B3C]/10 px-4 py-1.5 text-xs font-semibold text-[#0B1F4B]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C89B3C] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C89B3C]" />
            </span>
            <span className="font-mono tracking-wide uppercase">
              Est. Mid-1990s • Mawanella, Sri Lanka
            </span>
          </div>

          {/* Commercial Display Headline */}
          <h1 className="font-display mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl lg:text-6xl">
            MANUFACTURING &amp;{" "}
            <span className="animate-gradient-text bg-gradient-to-r from-[#0B1F4B] via-[#C89B3C] to-[#0B1F4B] bg-clip-text text-transparent">
              IMPORTING EXCELLENCE
            </span>{" "}
            FOR SRI LANKA.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Rooted in mid-1990s offset and large-format fabric printing,{" "}
            <strong className="text-[#0B1F4B]">
              Samson Holdings (Pvt) Ltd.
            </strong>{" "}
            delivers commercial-grade quality across Paints,{" "}
            <Link
              href="/glezol"
              className="font-bold text-[#0B1F4B] underline decoration-[#C89B3C] decoration-2 underline-offset-4 transition hover:text-[#C89B3C]"
            >
              Glezol Detergents
            </Link>
            , Printing Chemicals, Screen Printing, and Digital Solutions.
          </p>

          {/* Dual Commercial CTA Row */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/glezol"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B1F4B] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0B1F4B]/20 ring-1 ring-[#C89B3C]/60 transition-all duration-300 hover:scale-[1.03] hover:bg-[#132E6B]"
            >
              <Sparkles className="h-4 w-4 text-[#E8C56E] transition-transform group-hover:rotate-12" />
              <span>Explore Glezol E-Store</span>
              <ArrowUpRight className="h-4 w-4 text-[#E8C56E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#C89B3C] bg-white px-7 py-3.5 text-sm font-bold text-[#0B1F4B] shadow-sm transition-all duration-300 hover:bg-[#C89B3C]/10"
            >
              <span>Wholesale &amp; Trade Inquiry</span>
            </a>
          </div>

          {/* Commercial Trust Strip */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6 text-xs font-medium text-slate-600 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#C89B3C]" />
              140 Courts Rd, Mawanella
            </span>
            <a
              href={SITE_CONFIG.contact.mobilePrimaryHref}
              className="inline-flex items-center gap-2 transition hover:text-[#0B1F4B]"
            >
              <Phone className="h-4 w-4 text-[#C89B3C]" />
              {SITE_CONFIG.contact.mobilePrimaryDisplay} /{" "}
              {SITE_CONFIG.contact.mobileSecondaryDisplay}
            </a>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#0B1F4B]" />5 Core
              Commercial Sectors
            </span>
          </div>
        </div>

        {/* Right Interactive Showcase Card */}
        <div className="lg:col-span-5">
          <TiltCard
            className="commercial-card border border-[#0B1F4B]/12 p-5 shadow-xl shadow-[#0B1F4B]/10 sm:p-6"
            glowColor="rgba(200, 155, 60, 0.22)"
          >
            <div className="relative z-20 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4B]/5 px-3 py-1 font-mono text-[11px] font-bold text-[#0B1F4B]">
                <Layers className="h-3.5 w-3.5 text-[#C89B3C]" />
                COMPANY SECTORS
              </span>
              <span className="font-mono text-xs font-semibold text-[#C89B3C]">
                0{activeIndex + 1} / 0{SECTORS.length}
              </span>
            </div>

            {/* Sector Visual */}
            <div className="relative z-20 mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <img
                src={activeSector.imagePlaceholder}
                alt={activeSector.title}
                className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-60"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1F4B]/95 via-[#0B1F4B]/65 to-transparent p-4">
                <p className="font-mono text-[10px] font-semibold tracking-widest text-[#E8C56E] uppercase">
                  {activeSector.shortTag}
                </p>
                <h2 className="font-display text-xl font-bold text-white">
                  {activeSector.title}
                </h2>
              </div>
            </div>

            <p className="relative z-20 mt-4 text-sm leading-relaxed text-slate-600">
              {activeSector.headline}
            </p>

            {/* Interactive Pill Selector */}
            <div className="relative z-20 mt-4 flex flex-wrap gap-1.5">
              {SECTORS.map((sector, idx) => (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                    idx === activeIndex
                      ? "bg-[#0B1F4B] text-white shadow-sm ring-1 ring-[#C89B3C]"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#C89B3C]/60 hover:bg-white"
                  }`}
                >
                  {sector.title.replace("Detergents (Glezol)", "Glezol")}
                </button>
              ))}
            </div>

            {/* Card Footer */}
            <div className="relative z-20 mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Award className="h-3.5 w-3.5 text-[#C89B3C]" />
                Select a sector above
              </span>
              {activeSector.externalRoute ? (
                <Link
                  href={activeSector.externalRoute}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1F4B] hover:text-[#C89B3C]"
                >
                  Open Glezol Store <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <a
                  href="#sectors"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1F4B] hover:text-[#C89B3C]"
                >
                  Explore Sector <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
