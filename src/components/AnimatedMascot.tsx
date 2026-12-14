"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, MessageCircle, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface AnimatedMascotProps {
  mode?: "samson" | "glezol";
}

/**
 * AnimatedMascot
 * Crisp 2D commercial vector illustration of the "Glezol Animated Man"
 * dressed in Samson Holdings Navy & Gold attire, waving and holding a
 * sparkling Glezol bottle while reacting to page scroll depth.
 */
export default function AnimatedMascot({ mode = "samson" }: AnimatedMascotProps) {
  const [scrollStage, setScrollStage] = useState(0);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = window.scrollY / maxScroll;
      if (ratio < 0.25) setScrollStage(0);
      else if (ratio < 0.55) setScrollStage(1);
      else if (ratio < 0.82) setScrollStage(2);
      else setScrollStage(3);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const getSpeechText = () => {
    if (mode === "glezol") {
      switch (scrollStage) {
        case 0:
          return "Ayubowan! Welcome to Glezol Detergents E-Store!";
        case 1:
          return "Tap any 4L or 10L Glezol product to order on WhatsApp!";
        case 2:
          return "See our 03/06/2026 Price List just below!";
        default:
          return "Need bulk or service station supply? Chat with us!";
      }
    }
    switch (scrollStage) {
      case 0:
        return "Ayubowan! Welcome to Samson Holdings — Est. Mid-1990s!";
      case 1:
        return "Explore our 5 commercial sectors across Sri Lanka!";
      case 2:
        return "Visit Glezol Detergents for direct factory prices!";
      default:
        return "Ready to partner? Send us an email or WhatsApp!";
    }
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        aria-label="Show Glezol Guide"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#C89B3C] bg-[#0B1F4B] px-4 py-2.5 text-xs font-bold text-white shadow-xl transition hover:scale-105"
      >
        <Sparkles className="h-4 w-4 text-[#E8C56E]" />
        <span>Glezol Man</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 hidden items-end gap-2.5 sm:flex">
      {/* Crisp 2D Vector Glezol Animated Man */}
      <div className="relative">
        <svg
          width="108"
          height="132"
          viewBox="0 0 130 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_10px_14px_rgba(11,31,75,0.2)]"
        >
          {/* Soft flat shadow */}
          <ellipse
            cx="65"
            cy="148"
            rx="32"
            ry="5"
            fill="#0B1F4B"
            fillOpacity="0.14"
          />

          {/* Animated Waving Left Arm */}
          <g>
            <path
              d="M36 90 C22 80 16 66 19 52"
              stroke="#0B1F4B"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="19" cy="48" r="7.5" fill="#F4C095" />
          </g>

          {/* 2D Clean Navy Uniform Body */}
          <rect x="38" y="80" width="54" height="54" rx="20" fill="#0B1F4B" />
          {/* Gold Collar */}
          <path
            d="M49 82 L65 94 L81 82"
            stroke="#C89B3C"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Glezol Gold Chest Badge */}
          <rect x="49" y="101" width="32" height="18" rx="6" fill="#C89B3C" />
          <text
            x="65"
            y="113"
            textAnchor="middle"
            fill="#0B1F4B"
            fontFamily="Montserrat, sans-serif"
            fontWeight="900"
            fontSize="8.5"
          >
            GLEZOL
          </text>

          {/* Legs & Shoes */}
          <rect x="47" y="128" width="14" height="16" rx="6" fill="#0B1F4B" />
          <rect x="69" y="128" width="14" height="16" rx="6" fill="#0B1F4B" />
          <ellipse cx="54" cy="144" rx="9" ry="4.5" fill="#C89B3C" />
          <ellipse cx="76" cy="144" rx="9" ry="4.5" fill="#C89B3C" />

          {/* Right Arm Holding Glezol Bottle */}
          <path
            d="M91 90 C104 94 110 102 106 112"
            stroke="#0B1F4B"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="106" cy="112" r="7" fill="#F4C095" />

          {/* Mini 2D Glezol Bottle + Bubbles */}
          <g transform="translate(99, 78)">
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
              width="16"
              height="25"
              rx="4"
              fill="#0284C7"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <rect x="2.5" y="11" width="11" height="8" rx="1.5" fill="#FFFFFF" />
            <circle
              cx="6"
              cy="-4"
              r="3"
              fill="#38BDF8"
            />
            <circle
              cx="11"
              cy="-7"
              r="2.4"
              fill="#C89B3C"
            />
          </g>

          {/* 2D Head */}
          <circle cx="65" cy="48" r="26" fill="#F4C095" />
          <circle cx="39" cy="50" r="5" fill="#E8AE82" />
          <circle cx="91" cy="50" r="5" fill="#E8AE82" />

          {/* Crisp Navy Cap & Hair */}
          <path
            d="M39 43 C38 22 52 15 66 15 C82 15 93 25 91 43 C84 34 74 30 63 31 C52 32 45 36 39 43 Z"
            fill="#0B1F4B"
          />
          <path
            d="M42 29 C52 18 78 18 88 29"
            stroke="#C89B3C"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Blinking 2D Eyes */}
          <g>
            <circle cx="55" cy="49" r="3.8" fill="#0B1F4B" />
            <circle cx="75" cy="49" r="3.8" fill="#0B1F4B" />
            <circle cx="56.3" cy="47.7" r="1.2" fill="#FFFFFF" />
            <circle cx="76.3" cy="47.7" r="1.2" fill="#FFFFFF" />
          </g>

          {/* Friendly Smile */}
          <path
            d="M57 59 Q65 65 73 59"
            stroke="#7C2D12"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Speech Bubble Card */}
      <div className="commercial-card relative mb-4 max-w-[235px] rounded-2xl border-2 border-[#C89B3C]/65 bg-white p-3.5 shadow-xl">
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
