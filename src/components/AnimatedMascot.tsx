"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, MessageCircle, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface AnimatedMascotProps {
  mode?: "samson" | "glezol";
  bottleOpen?: boolean;
}

/**
 * AnimatedMascot
 * Elegant 3D-shaded animated boy brand guide ("Sammy") dressed in
 * Samson Holdings Navy & Gold attire, holding a sparkling Glezol bottle.
 * Reacts continuously to page scroll depth and 3D bottle opening state.
 */
export default function AnimatedMascot({
  mode = "samson",
  bottleOpen = false,
}: AnimatedMascotProps) {
  const [scrollStage, setScrollStage] = useState(0);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = window.scrollY / maxScroll;
      if (ratio < 0.22) setScrollStage(0);
      else if (ratio < 0.5) setScrollStage(1);
      else if (ratio < 0.78) setScrollStage(2);
      else setScrollStage(3);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const getSpeechText = () => {
    if (bottleOpen) {
      return "3D Seal Opened! Drag the bottle 360° or order via WhatsApp!";
    }
    if (mode === "glezol") {
      switch (scrollStage) {
        case 0:
          return "Welcome to Glezol! Scroll down to uncap our 3D bottle!";
        case 1:
          return "Pick any 4L or 10L Glezol pack & tap Order Now!";
        case 2:
          return "Check our 03/06/2026 Price List right below!";
        default:
          return "Need wholesale or auto bay supply? Message us!";
      }
    }
    switch (scrollStage) {
      case 0:
        return "Ayubowan! Welcome to Samson Holdings — Est. Mid-1990s!";
      case 1:
        return "Explore our 5 sectors or open the Glezol E-Store!";
      case 2:
        return "Spin our interactive 3D Glezol bottle & watch it open!";
      default:
        return "Ready to partner? Send us an email or WhatsApp!";
    }
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        aria-label="Show Samson Assistant"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#C89B3C] bg-[#0B1F4B] px-4 py-2.5 text-xs font-bold text-white shadow-xl transition hover:scale-105"
      >
        <Sparkles className="h-4 w-4 text-[#E8C56E]" />
        <span>Samson Guide</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 hidden items-end gap-2.5 sm:flex">
      {/* 3D-Shaded Animated Boy SVG Character */}
      <div className="animate-mascot-float relative">
        <svg
          width="112"
          height="136"
          viewBox="0 0 130 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_14px_18px_rgba(11,31,75,0.28)]"
        >
          <defs>
            {/* 3D Volumetric Skin & Suit Shading */}
            <radialGradient id="skinGrad" cx="42%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFE0BD" />
              <stop offset="65%" stopColor="#F1B886" />
              <stop offset="100%" stopColor="#D69462" />
            </radialGradient>
            <linearGradient id="navySuit" x1="20" y1="76" x2="105" y2="145">
              <stop offset="0%" stopColor="#193B87" />
              <stop offset="55%" stopColor="#0B1F4B" />
              <stop offset="100%" stopColor="#06122E" />
            </linearGradient>
            <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5DE93" />
              <stop offset="50%" stopColor="#C89B3C" />
              <stop offset="100%" stopColor="#9C7321" />
            </linearGradient>
            <linearGradient id="hairGrad" x1="35" y1="14" x2="95" y2="56">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#090D16" />
            </linearGradient>
            <linearGradient id="miniBottle" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>

          {/* Soft ground shadow */}
          <ellipse
            cx="65"
            cy="148"
            rx="34"
            ry="6"
            fill="#0B1F4B"
            fillOpacity="0.18"
          />

          {/* Animated Waving Left Arm */}
          <g className="animate-mascot-wave">
            <path
              d="M36 90 C22 80 15 66 18 52"
              stroke="url(#navySuit)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="18" cy="48" r="8" fill="url(#skinGrad)" />
          </g>

          {/* Torso / Commercial Navy Uniform */}
          <rect
            x="38"
            y="80"
            width="54"
            height="54"
            rx="22"
            fill="url(#navySuit)"
          />
          {/* Gold Collar & SH Emblem */}
          <path
            d="M49 82 L65 95 L81 82"
            stroke="url(#goldTrim)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="55"
            y="100"
            width="20"
            height="22"
            rx="6"
            fill="url(#goldTrim)"
          />
          <text
            x="65"
            y="115"
            textAnchor="middle"
            fill="#0B1F4B"
            fontFamily="Montserrat, sans-serif"
            fontWeight="900"
            fontSize="10"
          >
            SH
          </text>

          {/* Legs / Shoes */}
          <rect x="47" y="128" width="14" height="16" rx="6" fill="#0B1F4B" />
          <rect x="69" y="128" width="14" height="16" rx="6" fill="#0B1F4B" />
          <ellipse cx="54" cy="144" rx="9" ry="4.5" fill="#C89B3C" />
          <ellipse cx="76" cy="144" rx="9" ry="4.5" fill="#C89B3C" />

          {/* Right Arm Holding Mini Glezol Bottle */}
          <path
            d="M91 90 C104 94 110 102 106 112"
            stroke="url(#navySuit)"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="106" cy="112" r="7.5" fill="url(#skinGrad)" />

          {/* Mini 3D Glezol Bottle + Bubbles */}
          <g transform="translate(99, 80)">
            <rect
              x="3"
              y="0"
              width="8"
              height="4"
              rx="1.5"
              fill="#DC2626"
            />
            <rect
              x="0"
              y="4"
              width="15"
              height="24"
              rx="4"
              fill="url(#miniBottle)"
              stroke="#ffffff"
              strokeWidth="1"
            />
            <rect x="2" y="11" width="11" height="8" rx="1.5" fill="#ffffff" />
            <circle
              cx="6"
              cy="-4"
              r="3"
              fill="#7DD3FC"
              className="animate-mascot-bubble-1"
            />
            <circle
              cx="11"
              cy="-7"
              r="2.4"
              fill="#E8C56E"
              className="animate-mascot-bubble-2"
            />
          </g>

          {/* Head (3D Volumetric Sphere Shading) */}
          <circle cx="65" cy="48" r="27" fill="url(#skinGrad)" />

          {/* Ears */}
          <circle cx="38" cy="50" r="5.5" fill="#F1B886" />
          <circle cx="92" cy="50" r="5.5" fill="#E3A574" />

          {/* Stylish Swept Hair */}
          <path
            d="M38 45 C36 22 52 14 67 15 C84 16 95 27 93 45 C87 34 75 29 63 31 C52 32 45 36 38 45 Z"
            fill="url(#hairGrad)"
          />
          {/* Navy & Gold Cap Visor Accent */}
          <path
            d="M42 29 C52 17 78 17 88 29"
            stroke="url(#goldTrim)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Blinking 3D Glossy Eyes */}
          <g className="animate-mascot-blink">
            <ellipse cx="55" cy="49" rx="4.2" ry="5" fill="#0B1F4B" />
            <ellipse cx="75" cy="49" rx="4.2" ry="5" fill="#0B1F4B" />
            <circle cx="56.4" cy="47.2" r="1.5" fill="#FFFFFF" />
            <circle cx="76.4" cy="47.2" r="1.5" fill="#FFFFFF" />
          </g>

          {/* Warm Rosy Cheeks & Friendly Smile */}
          <ellipse
            cx="47"
            cy="56"
            rx="4"
            ry="2.2"
            fill="#F43F5E"
            fillOpacity="0.22"
          />
          <ellipse
            cx="83"
            cy="56"
            rx="4"
            ry="2.2"
            fill="#F43F5E"
            fillOpacity="0.22"
          />
          <path
            d="M57 59 Q65 66 73 59"
            stroke="#7C2D12"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Speech Bubble Card */}
      <div className="commercial-card relative mb-4 max-w-[235px] rounded-2xl border-2 border-[#C89B3C]/60 bg-white p-3.5 shadow-xl">
        <button
          type="button"
          aria-label="Hide guide"
          onClick={() => setMinimized(true)}
          className="absolute top-2 right-2 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1F4B]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
        <p className="pr-4 text-[11px] leading-snug font-semibold text-[#0B1F4B]">
          {getSpeechText()}
        </p>
        <div className="mt-2.5 flex items-center gap-2">
          {mode === "samson" ? (
            <Link
              href="/glezol"
              className="rounded-full bg-[#0B1F4B] px-2.5 py-1 text-[10px] font-bold text-[#E8C56E] transition hover:bg-[#133273]"
            >
              Open Glezol
            </Link>
          ) : (
            <a
              href="#glezol-catalog"
              className="rounded-full bg-[#0B1F4B] px-2.5 py-1 text-[10px] font-bold text-[#E8C56E]"
            >
              Shop 4L Range
            </a>
          )}
          <a
            href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-3 w-3" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
