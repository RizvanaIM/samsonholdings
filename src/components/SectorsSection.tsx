"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  Paintbrush,
  FlaskConical,
  Printer,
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
  "printing-chemicals": <FlaskConical className="h-5 w-5 text-[#0B1F4B]" />,
  "screen-printing": <Printer className="h-5 w-5 text-[#0B1F4B]" />,
  "digital-solutions": <Cpu className="h-5 w-5 text-[#0B1F4B]" />,
};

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
            <span className="font-mono text-xs font-bold tracking-widest text-[#C89B3C] uppercase">
              Our Core Business Divisions
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl">
              FIVE COMMERCIAL{" "}
              <span className="text-[#C89B3C]">SECTORS.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Select{" "}
            <strong className="text-[#0B1F4B]">Detergents (Glezol)</strong> to
            browse our live 2026 Price List and WhatsApp E-Store, or inquire
            directly across any industrial division.
          </p>
        </div>
      </Reveal>

      {/* Bento Grid */}
      <div className="mt-12 grid gap-6 md:grid-cols-6">
        {SECTORS.map((sector, idx) => {
          const isFeatured = idx === 0;
          const colSpan =
            idx === 0
              ? "md:col-span-6 lg:col-span-4"
              : idx === 1
                ? "md:col-span-6 lg:col-span-2"
                : "md:col-span-3 lg:col-span-2";

          return (
            <Reveal key={sector.id} delayMs={idx * 70} className={colSpan}>
              <TiltCard
                className={`group flex h-full flex-col justify-between p-6 transition-all duration-300 ${
                  isFeatured
                    ? "border-2 border-[#C89B3C] bg-gradient-to-br from-[#0B1F4B] via-[#102A63] to-[#0B1F4B] text-white shadow-2xl shadow-[#0B1F4B]/20"
                    : "commercial-card border border-slate-200 bg-white text-[#0B1F4B] hover:border-[#C89B3C]/70"
                }`}
                glowColor={
                  isFeatured
                    ? "rgba(200, 155, 60, 0.28)"
                    : "rgba(11, 31, 75, 0.08)"
                }
              >
                <div className="relative z-20">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                        isFeatured
                          ? "border border-[#C89B3C]/50 bg-white/10 text-[#E8C56E]"
                          : "border border-slate-200 bg-slate-50 text-[#0B1F4B]"
                      }`}
                    >
                      {SECTOR_ICONS[sector.id]}
                      {sector.shortTag}
                    </span>

                    {isFeatured && (
                      <span className="rounded-full bg-[#C89B3C] px-3 py-1 font-mono text-[10px] font-extrabold text-[#0B1F4B]">
                        E-STORE LIVE
                      </span>
                    )}
                  </div>

                  {/* Image Preview */}
                  <div
                    className={`mt-5 overflow-hidden rounded-xl border ${
                      isFeatured
                        ? "border-white/15 bg-white"
                        : "border-slate-200 bg-slate-900"
                    }`}
                  >
                    <img
                      src={sector.imagePlaceholder}
                      alt={sector.title}
                      className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        isFeatured ? "h-56 sm:h-64" : "h-44"
                      }`}
                    />
                  </div>

                  <h3
                    className={`font-display mt-5 text-2xl font-bold ${
                      isFeatured ? "text-white" : "text-[#0B1F4B]"
                    }`}
                  >
                    {sector.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isFeatured ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {sector.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-1.5">
                    {sector.highlights.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2 text-xs ${
                          isFeatured ? "text-slate-200" : "text-slate-600"
                        }`}
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isFeatured ? "text-[#E8C56E]" : "text-[#C89B3C]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer CTA */}
                <div
                  className={`relative z-20 mt-6 flex items-center justify-between gap-3 border-t pt-4 ${
                    isFeatured ? "border-white/15" : "border-slate-200"
                  }`}
                >
                  {sector.externalRoute ? (
                    <Link
                      href={sector.externalRoute}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E5BE67] to-[#C89B3C] px-5 py-3 text-sm font-extrabold text-[#0B1F4B] shadow-md transition-all duration-300 hover:scale-[1.01]"
                    >
                      <span>{sector.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setSelectedModal(sector)}
                        className="text-xs font-semibold text-slate-600 underline decoration-[#C89B3C] underline-offset-4 transition hover:text-[#0B1F4B]"
                      >
                        View Specs
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInquiryClick(sector.title)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#16367D]"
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
