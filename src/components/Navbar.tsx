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
} from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface NavbarProps {
  mode?: "samson" | "glezol";
  cartCount?: number;
  onOpenCart?: () => void;
}

export default function Navbar({
  mode = "samson",
  cartCount = 0,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#0B1F4B]/10 bg-white/90 backdrop-blur-xl">
      {/* Top thin Navy & Gold commercial info bar */}
      <div className="bg-[#0B1F4B] px-4 py-1.5 text-[11px] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span className="font-medium text-slate-200">
            Samson Holdings (Pvt) Ltd. • 140 Courts Road, Mawanella 71500
          </span>
          <div className="flex items-center gap-4 font-mono">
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
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Official Uploaded Logo */}
        <Link
          href={mode === "glezol" ? "/glezol" : "/"}
          className="group flex items-center gap-3 focus:outline-none"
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
              mode === "glezol" ? "h-10 sm:h-11" : "h-9 sm:h-10"
            }`}
          />
        </Link>

        {/* Desktop Links */}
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
              Contact Us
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
              Official Price List
            </a>
            <a
              href="#glezol-wholesale"
              className="transition-colors hover:text-[#C89B3C]"
            >
              Wholesale
            </a>
          </div>
        )}

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2.5">
          {mode === "samson" ? (
            <Link
              href="/glezol"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B1F4B] via-[#133273] to-[#0B1F4B] px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-md shadow-[#0B1F4B]/20 ring-1 ring-[#C89B3C]/60 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg sm:px-5 sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E8C56E]" />
              <span>Glezol E-Store</span>
              <ArrowUpRight className="h-4 w-4 text-[#E8C56E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={onOpenCart}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0B1F4B] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-[#0B1F4B]/20 ring-1 ring-[#C89B3C]/60 transition-all duration-300 hover:scale-[1.03] sm:px-5 sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4 text-[#E8C56E]" />
              <span>Order Bag</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C89B3C] px-1.5 font-mono text-[11px] font-bold text-[#0B1F4B]">
                {cartCount}
              </span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0B1F4B]/15 bg-slate-50 text-[#0B1F4B] transition hover:bg-slate-100 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#0B1F4B]/10 bg-white px-4 py-4 shadow-xl md:hidden">
          {mode === "samson" ? (
            <div className="flex flex-col gap-2 text-sm font-semibold text-[#0B1F4B]">
              <a
                href="#brands"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Brands &amp; Partners
              </a>
              <a
                href="#sectors"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Our Sectors
              </a>
              <a
                href="#why-us"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Why Choose Us
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Contact Us
              </a>
              <Link
                href="/glezol"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F4B] px-4 py-3 font-bold text-white ring-1 ring-[#C89B3C]"
              >
                Open Glezol E-Store <ArrowUpRight className="h-4 w-4 text-[#E8C56E]" />
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-2 text-sm font-semibold text-[#0B1F4B]">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-slate-600 hover:bg-slate-100"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Samson Holdings
              </Link>
              <a
                href="#glezol-catalog"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Products
              </a>
              <a
                href="#glezol-pricelist"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Official Price List
              </a>
              <a
                href="#glezol-wholesale"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Wholesale Inquiries
              </a>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
