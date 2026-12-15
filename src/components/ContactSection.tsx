"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Send,
  Mail,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { LinkedinIcon, FacebookIcon } from "./SocialIcons";
import Reveal from "./Reveal";
import { SITE_CONFIG, SECTORS } from "@/data/siteConfig";

interface ContactSectionProps {
  sector: string;
  onSectorChange: (sector: string) => void;
}

export default function ContactSection({
  sector,
  onSectorChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, sector, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        "Thank you! Your inquiry has been received by Samson Holdings (Pvt) Ltd. Our team will respond shortly."
      );
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Network error. You can send directly using Email or WhatsApp."
      );
    }
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Inquiry: ${sector} — ${name || "Website Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nSector: ${sector}\n\nMessage:\n${message}`
  )}`;

  const whatsappDirectHref = `https://wa.me/${
    SITE_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello Samson Holdings! I have a commercial inquiry regarding *${sector}*.`
  )}`;

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6"
    >
      <Reveal>
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest text-[#C89B3C] uppercase">
              Direct Corporate &amp; Trade Desk
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl">
              GET IN <span className="text-[#C89B3C]">TOUCH.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Send us an email message for wholesale Glezol orders, coatings, or Samson IT inquiries.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Navy Corporate HQ Card */}
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border-2 border-[#C89B3C]/60 bg-[#0B1F4B] p-6 text-white shadow-xl sm:p-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/50 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-bold text-[#E8C56E]">
                MAWANELLA HEADQUARTERS
              </span>

              <h3 className="font-display mt-4 text-2xl font-bold text-white">
                {SITE_CONFIG.companyName}
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Manufacturers • Kegalle District, Sri Lanka
              </p>

              <div className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E8C56E]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-300">
                      Address
                    </p>
                    <p className="mt-0.5 font-medium text-white">
                      {SITE_CONFIG.contact.address}
                    </p>
                    <a
                      href={SITE_CONFIG.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#E8C56E] hover:underline"
                    >
                      Open in Google Maps <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E8C56E]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-300">
                      Phone &amp; Sales Hotlines
                    </p>
                    <div className="mt-0.5 space-y-0.5 font-mono text-sm font-bold text-white">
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
                      <div className="text-xs font-normal text-slate-300">
                        Head Office:{" "}
                        <a
                          href={SITE_CONFIG.contact.phoneHref}
                          className="hover:text-white"
                        >
                          {SITE_CONFIG.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E8C56E]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-300">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 block font-mono text-sm font-semibold text-white hover:text-[#E8C56E]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E8C56E]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-300">
                      Business Hours
                    </p>
                    <div className="mt-1 space-y-1 text-xs text-slate-200">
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

            {/* Online Presence */}
            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-[#E8C56E] uppercase">
                Connect Online
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.socials.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#C89B3C] hover:text-[#0B1F4B]"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.socials.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#C89B3C] hover:text-[#0B1F4B]"
                >
                  <FacebookIcon className="h-3.5 w-3.5" />
                  Facebook
                </a>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Clean White Email Message Form */}
        <Reveal delayMs={100} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="commercial-card rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-[#0B1F4B]">
              Send an Email Message
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Fill out the form below to message{" "}
              <span className="font-semibold text-[#0B1F4B]">
                {SITE_CONFIG.contact.email}
              </span>
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-bold text-[#0B1F4B]">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kasun Perera"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-[#0B1F4B] placeholder-slate-400 outline-none transition focus:border-[#C89B3C] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#0B1F4B]">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.lk"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-[#0B1F4B] placeholder-slate-400 outline-none transition focus:border-[#C89B3C] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#0B1F4B]">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07X XXX XXXX"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-[#0B1F4B] placeholder-slate-400 outline-none transition focus:border-[#C89B3C] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#0B1F4B]">
                  Sector of Interest
                </label>
                <select
                  value={sector}
                  onChange={(e) => onSectorChange(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-[#0B1F4B] outline-none transition focus:border-[#C89B3C] focus:bg-white"
                >
                  {SECTORS.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="General / Business Partnership">
                    General / Business Partnership
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-xs font-bold text-[#0B1F4B]">
                Your Message *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your order quantity, sector inquiry, or distributor request..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-[#0B1F4B] placeholder-slate-400 outline-none transition focus:border-[#C89B3C] focus:bg-white"
              />
            </div>

            {status === "success" && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{feedback}</span>
              </div>
            )}
            {status === "error" && (
              <div className="mt-4 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                {feedback}
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1F4B] px-7 py-3.5 text-sm font-bold text-white shadow-md ring-1 ring-[#C89B3C] transition hover:bg-[#133273] disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4 text-[#E8C56E]" />
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>

              <a
                href={mailtoHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-xs font-bold text-[#0B1F4B] transition hover:border-[#C89B3C] sm:w-auto"
              >
                <Mail className="h-4 w-4 text-[#C89B3C]" />
                <span>Open in Email App</span>
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
