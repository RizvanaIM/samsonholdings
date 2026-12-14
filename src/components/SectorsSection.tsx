"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  X,
} from "lucide-react";
import Reveal from "./Reveal";
import { SECTORS, type SectorItem } from "@/data/siteConfig";

interface SectorsSectionProps {
  onSelectSectorInquiry?: (sectorTitle: string) => void;
}

/**
 * SectorsSection
 * Inspired by gb-afterlife.webflow.io's `#ghostbusters` interactive roster:
 * - Split masked headings (`OUR` / `FIVE` / `SECTORS`)
 * - Animated Gold hairline dividers drawing horizontally (`scaleX(0 -> 1)`)
 * - Full-width interactive rows (01–05) with oval index badges
 * - Cursor-following floating real-image mask preview on hover!
 */
export default function SectorsSection({
  onSelectSectorInquiry,
}: SectorsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [linesDrawn, setLinesDrawn] = useState(false);
  const [hoveredSector, setHoveredSector] = useState<SectorItem | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [selectedModal, setSelectedModal] = useState<SectorItem | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLinesDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleInquiryClick = (sectorTitle: string) => {
    setSelectedModal(null);
    if (onSelectSectorInquiry) {
      onSelectSectorInquiry(sectorTitle);
    }
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="sectors"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6"
    >
      {/* Split Kinetic Header */}
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#C89B3C] uppercase">
              What We Build &amp; Import
            </span>
            <h2 className="font-display mt-2 text-4xl leading-[0.95] font-extrabold tracking-tight text-[#0B1F4B] sm:text-6xl">
              OUR FIVE <br />
              <span className="text-[#C89B3C]">SECTORS.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Hover any division below to preview, tap{" "}
            <strong className="text-[#0B1F4B]">Detergents (Glezol)</strong> to
            shop our live WhatsApp E-Store, or request trade specifications.
          </p>
        </div>
      </Reveal>

      {/* Cursor-Following Floating Image Mask Preview (Desktop Hover) */}
      {hoveredSector && (
        <div
          aria-hidden="true"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            transform: "translate(24px, -50%)",
          }}
          className="pointer-events-none fixed z-40 hidden h-52 w-72 overflow-hidden rounded-2xl border-2 border-[#C89B3C] bg-white p-2 shadow-2xl transition-opacity duration-200 lg:block"
        >
          <img
            src={hoveredSector.imagePlaceholder}
            alt={hoveredSector.title}
            className="h-full w-full rounded-xl object-cover"
          />
          <div className="absolute right-3 bottom-3 rounded-full bg-[#0B1F4B] px-3 py-1 font-mono text-[10px] font-bold text-[#E8C56E]">
            {hoveredSector.externalRoute ? "OPEN E-STORE →" : "VIEW SPECS"}
          </div>
        </div>
      )}

      {/* Interactive Roster Rows with Line-Draw Dividers */}
      <div
        className="mt-14"
        onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
        onMouseLeave={() => setHoveredSector(null)}
      >
        {SECTORS.map((sector, idx) => {
          const indexLabel = `0${idx + 1}`;
          const isGlezol = Boolean(sector.externalRoute);

          return (
            <div key={sector.id} className="group relative">
              {/* Animated Gold/Navy Line-Draw Hairline */}
              <div
                style={{
                  transitionDelay: `${idx * 90}ms`,
                  transform: linesDrawn ? "scaleX(1)" : "scaleX(0.02)",
                }}
                className="h-[1px] w-full origin-left bg-gradient-to-r from-[#0B1F4B] via-[#C89B3C] to-[#0B1F4B]/20 transition-transform duration-700 ease-out"
              />

              <div
                onMouseEnter={() => setHoveredSector(sector)}
                className={`flex flex-col justify-between gap-5 py-7 transition-all duration-300 md:flex-row md:items-center md:px-4 ${
                  isGlezol
                    ? "rounded-xl bg-gradient-to-r from-[#0B1F4B]/[0.03] via-[#C89B3C]/[0.08] to-transparent"
                    : "hover:bg-slate-50/80"
                }`}
              >
                {/* Left: Oval Index + Title + Tag */}
                <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                  <span
                    className={`inline-flex h-10 w-14 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-extrabold transition-colors ${
                      isGlezol
                        ? "border-[#C89B3C] bg-[#0B1F4B] text-[#E8C56E]"
                        : "border-[#0B1F4B]/25 bg-white text-[#0B1F4B] group-hover:border-[#C89B3C] group-hover:bg-[#0B1F4B] group-hover:text-white"
                    }`}
                  >
                    {indexLabel}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0B1F4B] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                        {sector.title}
                      </h3>
                      {isGlezol && (
                        <span className="rounded-full bg-[#C89B3C] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#0B1F4B]">
                          E-STORE LIVE
                        </span>
                      )}
                    </div>
                    <p className="mt-1 max-w-xl text-sm text-slate-600">
                      {sector.headline}
                    </p>
                  </div>
                </div>

                {/* Right: Mobile Thumbnail + Action Button */}
                <div className="flex items-center justify-between gap-3 md:justify-end">
                  <img
                    src={sector.imagePlaceholder}
                    alt={sector.title}
                    className="h-12 w-16 rounded-lg border border-slate-200 object-cover lg:hidden"
                  />

                  {sector.externalRoute ? (
                    <Link
                      href={sector.externalRoute}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B1F4B] px-6 py-3 text-xs font-bold text-white shadow-md ring-1 ring-[#C89B3C] transition hover:scale-[1.03] hover:bg-[#132E6B]"
                    >
                      <span>{sector.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#E8C56E]" />
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedModal(sector)}
                        className="rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1F4B] transition hover:border-[#C89B3C]"
                      >
                        Specs
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInquiryClick(sector.title)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4B] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#16367D]"
                      >
                        <span>{sector.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#E8C56E]" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Bottom Closing Hairline */}
        <div
          style={{
            transitionDelay: "450ms",
            transform: linesDrawn ? "scaleX(1)" : "scaleX(0.02)",
          }}
          className="h-[1px] w-full origin-left bg-gradient-to-r from-[#0B1F4B] via-[#C89B3C] to-[#0B1F4B]/20 transition-transform duration-700 ease-out"
        />
      </div>

      {/* Quick Specs Modal */}
      {selectedModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F4B]/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border-2 border-[#C89B3C] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedModal(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs font-bold text-[#C89B3C]">
              {selectedModal.shortTag}
            </span>
            <h3 className="font-display mt-2 text-2xl font-extrabold text-[#0B1F4B]">
              {selectedModal.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-slate-700">
              {selectedModal.headline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedModal.description}
            </p>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-mono text-[11px] font-bold tracking-wider text-[#0B1F4B] uppercase">
                Key Capabilities
              </p>
              <ul className="mt-3 space-y-2">
                {selectedModal.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#C89B3C]" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => handleInquiryClick(selectedModal.title)}
                className="flex-1 rounded-xl bg-[#0B1F4B] px-5 py-3 text-sm font-bold text-white ring-1 ring-[#C89B3C] transition hover:bg-[#133273]"
              >
                Request Quote / Sample
              </button>
              <button
                type="button"
                onClick={() => setSelectedModal(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
