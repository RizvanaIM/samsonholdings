import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { LinkedinIcon, FacebookIcon } from "./SocialIcons";
import { SITE_CONFIG } from "@/data/siteConfig";

interface FooterProps {
  mode?: "samson" | "glezol";
}

export default function Footer({ mode = "samson" }: FooterProps) {
  return (
    <footer className="relative z-10 mt-20 border-t-4 border-[#C89B3C] bg-[#0B1F4B] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-md">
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
                className="h-10 w-auto object-contain"
              />
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300">
              {mode === "glezol"
                ? "Glezol Detergents is the flagship household, institutional, and automotive cleaning line manufactured and marketed by Samson Holdings (Pvt) Ltd., Mawanella, Sri Lanka."
                : "Sri Lankan manufacturing & importing leader rooted in offset and large-format fabric printing since the mid-1990s — serving homes and industries across Paint, Glezol Detergents, Printing Chemicals, Screen Printing, and Digital Solutions."}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.socials.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#C89B3C] hover:bg-[#C89B3C] hover:text-[#0B1F4B]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>{SITE_CONFIG.socials.linkedinLabel}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={SITE_CONFIG.socials.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#C89B3C] hover:bg-[#C89B3C] hover:text-[#0B1F4B]"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
                <span>{SITE_CONFIG.socials.facebookLabel}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-bold tracking-widest text-[#E8C56E] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/" className="transition hover:text-[#E8C56E]">
                  Samson Holdings Home
                </Link>
              </li>
              <li>
                <Link
                  href="/glezol"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#E8C56E] transition hover:underline"
                >
                  Glezol Detergents E-Store{" "}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/#sectors"
                  className="transition hover:text-[#E8C56E]"
                >
                  Our 5 Sectors
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-us"
                  className="transition hover:text-[#E8C56E]"
                >
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="transition hover:text-[#E8C56E]"
                >
                  Contact &amp; Wholesale
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-bold tracking-widest text-[#E8C56E] uppercase">
              Head Office &amp; Inquiries
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C56E]" />
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {SITE_CONFIG.contact.address}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C56E]" />
                <div className="space-y-0.5 font-mono text-xs sm:text-sm">
                  <div>
                    <a
                      href={SITE_CONFIG.contact.mobilePrimaryHref}
                      className="hover:text-[#E8C56E]"
                    >
                      {SITE_CONFIG.contact.mobilePrimaryDisplay}
                    </a>{" "}
                    /{" "}
                    <a
                      href={SITE_CONFIG.contact.mobileSecondaryHref}
                      className="hover:text-[#E8C56E]"
                    >
                      {SITE_CONFIG.contact.mobileSecondaryDisplay}
                    </a>
                  </div>
                  <div className="text-slate-300">
                    HQ:{" "}
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="hover:text-white"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E8C56E]" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#E8C56E]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C56E]" />
                <div className="space-y-1 text-xs text-slate-300">
                  {SITE_CONFIG.contact.hours.map((h) => (
                    <div key={h.days}>
                      <span className="font-semibold text-white">
                        {h.days}:
                      </span>{" "}
                      {h.time}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/15 pt-6 text-xs text-slate-300">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <span>
              © 2026 {SITE_CONFIG.companyName} All rights reserved.
            </span>
            <span className="text-[#E8C56E]">
              Mawanella, Kegalle District • Sri Lanka
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
