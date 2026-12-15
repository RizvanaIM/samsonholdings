"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  Paintbrush,
  Cpu,
  X,
} from "lucide-react";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import { SECTORS, type SectorItem } from "@/data/siteConfig";

interface SectorsSectionProps {
  onSelectSectorInquiry?: (sectorTitle: string) => void;
}

const SECTOR_ICONS: Record<string, React.ReactNode> = {
  detergents: <Droplets className="h-5 w-5 text-[#C89B3C]" />,
  paint: <Paintbrush className="h-5 w-5 text-[#0B1F4B]" />,
  "samson-it": <Cpu className="h-5 w-5 text-[#0B1F4B]" />,
};

/**
 * SectorsSection
 * Clean, balanced 3-sector commercial showcase for Samson Holdings (Pvt) Ltd.:
 * 01. Glezol (links to dedicated Glezol E-Store /glezol)
 * 02. Paint & Coatings
 * 03. Samson IT
 */
export default function SectorsSection({
  onSelectSectorInquiry,
}: SectorsSectionProps) {
  const [selectedModal, setSelectedModal] = useState<SectorItem | null>(null);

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
      id="sectors"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#C89B3C] uppercase">
              Our Core Business Divisions
            </span>
            <h2 className="font-display mt-2 text-4xl leading-[0.98] font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl">
              THREE CORE <span className="text-[#C89B3C]">SECTORS.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Explore our three pillars —{" "}
            <strong className="text-[#0B1F4B]">Glezol</strong>,{" "}
            <strong className="text-[#0B1F4B]">Paint &amp; Coatings</strong>,
            and <strong className="text-[#0B1F4B]">Samson IT</strong> — built
            with commercial precision for homes and enterprises across Sri Lanka.
          </p>
        </div>
      </Reveal>

      {/* 3 Equal Commercial 3D Cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {SECTORS.map((sector, idx) => {
          const isGlezol = Boolean(sector.externalRoute);
          return (
            <Reveal key={sector.id} delayMs={idx * 90}>
              <TiltCard
                className="commercial-card group flex h-full flex-col justify-between border border-slate-200 bg-white p-6 transition-colors hover:border-[#C89B3C]"
                glowColor="rgba(200, 155, 60, 0.18)"
              >
                <div className="relative z-20">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#0B1F4B]/15 bg-slate-50 px-3 py-1 font-mono text-[10px] font-bold text-[#0B1F4B]">
                      {SECTOR_ICONS[sector.id]}
                      <span>0{idx + 1}</span>
                    </span>
                    {isGlezol && (
                      <span className="rounded-full bg-[#C89B3C] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#0B1F4B]">
                        E-STORE
                      </span>
                    )}
                  </div>

                  {/* Sector Visual */}
                  <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                    <img
                      src={sector.imagePlaceholder}
                      alt={sector.title}
                      className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <p className="mt-4 font-mono text-[10px] font-bold tracking-wider text-[#C89B3C] uppercase">
                    {sector.shortTag}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-[#0B1F4B]">
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {sector.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {sector.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C89B3C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer CTA */}
                <div className="relative z-20 mt-6 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
                  {sector.externalRoute ? (
                    <Link
                      href={sector.externalRoute}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1F4B] px-5 py-3 text-xs font-bold text-white shadow-md ring-1 ring-[#C89B3C] transition hover:bg-[#132E6B]"
                    >
                      <span>{sector.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#E8C56E]" />
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setSelectedModal(sector)}
                        className="text-xs font-bold text-slate-600 underline decoration-[#C89B3C] underline-offset-4 transition hover:text-[#0B1F4B]"
                      >
                        View Specs
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInquiryClick(sector.title)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#16367D]"
                      >
                        <span>{sector.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#E8C56E]" />
                      </button>
                    </>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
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
