"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  ShoppingBag,
  ArrowLeft,
  Sparkles,
  Phone,
  MapPin,
  Mail,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface NavbarProps {
  mode?: "samson" | "glezol";
  cartCount?: number;
  onOpenCart?: () => void;
}

/**
 * Navbar
 * Commercial White/Navy/Gold header featuring a circular pulsing menu button
 * that sweeps open a 3-layer SVG Bezier Wave fullscreen navigation overlay
 * (inspired by gb-afterlife.webflow.io's `.shape-overlays`).
 */
export default function Navbar({
  mode = "samson",
  cartCount = 0,
  onOpenCart,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#0B1F4B]/10 bg-white/90 backdrop-blur-xl">
        {/* Top Navy & Gold commercial bar */}
        <div className="bg-[#0B1F4B] px-3 py-1.5 text-[10px] text-white sm:px-4 sm:text-[11px]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
            <span className="truncate font-medium text-slate-200">
              <span className="sm:hidden">Samson Holdings • Mawanella</span>
              <span className="hidden sm:inline">
                Samson Holdings (Pvt) Ltd. • 140 Courts Road, Mawanella 71500
              </span>
            </span>
            <div className="flex shrink-0 items-center gap-3 font-mono sm:gap-4">
              <a
                href={SITE_CONFIG.contact.mobilePrimaryHref}
                className="inline-flex items-center gap-1 text-[#E8C56E] transition hover:text-white"
              >
                <Phone className="h-3 w-3" />
                {SITE_CONFIG.contact.mobilePrimaryDisplay}
              </a>
              <span className="hidden text-white/30 sm:inline">|</span>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="hidden text-slate-200 transition hover:text-white sm:inline"
              >
                HQ: {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          <Link
            href={mode === "glezol" ? "/glezol" : "/"}
            className="group flex shrink-0 items-center gap-2 focus:outline-none"
          >
            <img
              src={
                mode === "glezol"
                  ? SITE_CONFIG.glezolLogoPath
                  : SITE_CONFIG.logoPath
              }
              alt={
                mode === "glezol"
                  ? "Glezol Detergents Logo"
                  : `${SITE_CONFIG.companyName} Logo`
              }
              className={`w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
                mode === "glezol" ? "h-8 sm:h-11" : "h-7 sm:h-10"
              }`}
            />
          </Link>

          {/* Desktop Quick Links */}
          {mode === "samson" ? (
            <div className="hidden items-center gap-8 text-sm font-semibold text-[#0B1F4B]/80 md:flex">
              <a
                href="#brands"
                className="transition-colors hover:text-[#C89B3C]"
              >
                Brands
              </a>
              <a
                href="#sectors"
                className="transition-colors hover:text-[#C89B3C]"
              >
                Our Sectors
              </a>
              <a
                href="#why-us"
                className="transition-colors hover:text-[#C89B3C]"
              >
                Why Choose Us
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-[#C89B3C]"
              >
                Contact
              </a>
            </div>
          ) : (
            <div className="hidden items-center gap-8 text-sm font-semibold text-[#0B1F4B]/80 md:flex">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-[#0B1F4B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Samson Holdings
              </Link>
              <a
                href="#glezol-catalog"
                className="transition-colors hover:text-[#C89B3C]"
              >
                Products
              </a>
              <a
                href="#glezol-pricelist"
                className="transition-colors hover:text-[#C89B3C]"
              >
                Price List
              </a>
              <a
                href="#glezol-wholesale"
                className="transition-colors hover:text-[#C89B3C]"
              >
                Wholesale
              </a>
            </div>
          )}

          {/* Right Actions: CTA + Circular Pulsing Wave-Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            {mode === "samson" ? (
              <Link
                href="/glezol"
                className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B1F4B] via-[#133273] to-[#0B1F4B] px-3.5 py-2 text-[11px] font-bold tracking-wide text-white shadow-md shadow-[#0B1F4B]/20 ring-1 ring-[#C89B3C]/60 transition-all duration-300 hover:scale-[1.03] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E8C56E]" />
                <span>Glezol Store</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E8C56E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={onOpenCart}
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4B] px-3.5 py-2 text-[11px] font-bold text-white shadow-md shadow-[#0B1F4B]/20 ring-1 ring-[#C89B3C]/60 transition-all duration-300 hover:scale-[1.03] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#E8C56E] sm:h-4 sm:w-4" />
                <span>Bag</span>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C89B3C] px-1.5 font-mono text-[11px] font-bold text-[#0B1F4B]">
                  {cartCount}
                </span>
              </button>
            )}

            {/* Signature Circular Pulsing Menu Trigger */}
            <button
              type="button"
              aria-label={menuOpen ? "Close Menu" : "Open Fullscreen Menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#C89B3C] bg-white text-[#0B1F4B] shadow-sm transition hover:bg-[#0B1F4B] hover:text-white sm:h-10 sm:w-10"
            >
              {!menuOpen && (
                <span
                  aria-hidden="true"
                  className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-[#C89B3C]"
                />
              )}
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* ====================================================================
          3-LAYER SVG BEZIER WAVE FULLSCREEN NAVIGATION OVERLAY
          (Slate Navy -> Brushed Gold -> Deep Navy)
         ==================================================================== */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[70] transition-all duration-700 ${
          menuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        {/* Layer 1: Slate Navy Bezier Wave */}
        <div
          className={`absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            menuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0,0 L1440,0 L1440,840 Q1080,900 720,840 T0,840 Z"
              fill="#173882"
            />
          </svg>
        </div>

        {/* Layer 2: Brushed Gold Bezier Wave */}
        <div
          className={`absolute inset-0 transition-transform delay-75 duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            menuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0,0 L1440,0 L1440,860 Q1080,800 720,860 T0,860 Z"
              fill="#C89B3C"
            />
          </svg>
        </div>

        {/* Layer 3: Deep Navy Main Drawer Surface */}
        <div
          className={`absolute inset-0 flex flex-col justify-between overflow-y-auto bg-[#0B1F4B] px-5 py-6 text-white transition-transform delay-150 duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-12 sm:py-8 ${
            menuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {/* Top Bar Inside Overlay */}
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
            <div className="rounded-xl bg-white px-4 py-2">
              <img
                src={SITE_CONFIG.logoPath}
                alt={SITE_CONFIG.companyName}
                className="h-8 w-auto object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close Fullscreen Menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#C89B3C] bg-white/10 text-white transition hover:bg-[#C89B3C] hover:text-[#0B1F4B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Two-Column Editorial Navigation Content */}
          <div className="mx-auto grid w-full max-w-7xl items-center gap-10 py-6 md:grid-cols-12">
            {/* Left: Large Stacked Display Anchors */}
            <div className="space-y-3 md:col-span-7">
              <p className="font-mono text-xs font-bold tracking-[0.28em] text-[#E8C56E] uppercase">
                Navigation
              </p>
              <div className="flex flex-col space-y-2.5">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-2xl font-extrabold tracking-tight text-white transition hover:translate-x-2 hover:text-[#E8C56E] sm:text-5xl"
                >
                  01. SAMSON HOLDINGS
                </Link>
                <Link
                  href="/glezol"
                  onClick={() => setMenuOpen(false)}
                  className="font-display inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-[#E8C56E] transition hover:translate-x-2 sm:gap-3 sm:text-5xl"
                >
                  02. GLEZOL E-STORE
                  <ArrowUpRight className="h-5 w-5 sm:h-7 sm:w-7" />
                </Link>
                <Link
                  href="/#sectors"
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-2xl font-extrabold tracking-tight text-white transition hover:translate-x-2 hover:text-[#E8C56E] sm:text-5xl"
                >
                  03. OUR 3 SECTORS
                </Link>
                <Link
                  href="/#why-us"
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-2xl font-extrabold tracking-tight text-white transition hover:translate-x-2 hover:text-[#E8C56E] sm:text-5xl"
                >
                  04. WHY CHOOSE US
                </Link>
                <Link
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-2xl font-extrabold tracking-tight text-white transition hover:translate-x-2 hover:text-[#E8C56E] sm:text-5xl"
                >
                  05. CONTACT &amp; TRADE
                </Link>
              </div>
            </div>

            {/* Right: Corporate Overview Block */}
            <div className="rounded-2xl border border-[#C89B3C]/40 bg-white/5 p-6 backdrop-blur-md md:col-span-5">
              <p className="font-mono text-xs font-bold tracking-widest text-[#E8C56E] uppercase">
                About Samson Holdings
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Established in the mid-1990s in Mawanella, Samson Holdings (Pvt)
                Ltd. delivers dependable quality across three core sectors:
                Glezol Detergents, Paint &amp; Coatings, and Samson IT.
              </p>

              <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#E8C56E]" />
                  <span>{SITE_CONFIG.contact.address}</span>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <Phone className="h-4 w-4 text-[#E8C56E]" />
                  <span>
                    {SITE_CONFIG.contact.mobilePrimaryDisplay} /{" "}
                    {SITE_CONFIG.contact.mobileSecondaryDisplay}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <Mail className="h-4 w-4 text-[#E8C56E]" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/15 pt-4 text-xs text-slate-400">
            <span>© 2026 {SITE_CONFIG.companyName}</span>
            <span className="font-mono text-[#E8C56E]">
              MAWANELLA • KEGALLE DISTRICT
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
