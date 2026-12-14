"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

/**
 * IntroCurtain
 * Inspired by gb-afterlife.webflow.io's `.intro-wrap`:
 * Full-viewport Deep Navy intro curtain with a thin Gold hairline loader,
 * Samson Holdings crest, and magnetic ENTER pill button.
 * Plays once per browser session and auto-reveals smoothly if untouched.
 */
export default function IntroCurtain() {
  const [phase, setPhase] = useState<"loading" | "ready" | "exiting" | "done">(
    "loading"
  );
  const [progress, setProgress] = useState(0);
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("samson_intro_seen") === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      const raf = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(raf);
    }

    let pct = 0;
    const interval = setInterval(() => {
      pct += 8;
      if (pct >= 100) {
        setProgress(100);
        clearInterval(interval);
        setPhase("ready");
      } else {
        setProgress(pct);
      }
    }, 35);

    // Auto-enter smoothly after brief pause so visitors are never blocked
    const autoTimer = setTimeout(() => {
      setPhase((prev) => (prev === "done" ? "done" : "exiting"));
      try {
        sessionStorage.setItem("samson_intro_seen", "1");
      } catch {
        // ignore
      }
      setTimeout(() => setPhase("done"), 750);
    }, 2400);

    return () => {
      clearInterval(interval);
      clearTimeout(autoTimer);
    };
  }, []);

  const handleEnter = () => {
    try {
      sessionStorage.setItem("samson_intro_seen", "1");
    } catch {
      // ignore
    }
    setPhase("exiting");
    setTimeout(() => setPhase("done"), 700);
  };

  if (phase === "done") return null;

  return (
    <div
      aria-label="Welcome intro screen"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1F4B] px-6 text-white transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "exiting"
          ? "-translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Subtle Radial Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(200,155,60,0.18),transparent_60%)]"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Samson Crest Card */}
        <div className="rounded-2xl bg-white px-6 py-3.5 shadow-2xl ring-2 ring-[#C89B3C]/70">
          <img
            src={SITE_CONFIG.logoPath}
            alt={SITE_CONFIG.companyName}
            className="h-11 w-auto object-contain sm:h-12"
          />
        </div>

        <p className="mt-6 font-mono text-[11px] font-bold tracking-[0.35em] text-[#E8C56E] uppercase">
          Mawanella • Sri Lanka • Est. Mid-1990s
        </p>

        {/* Stacked Editorial Intro Title */}
        <div className="mt-3 overflow-hidden">
          <h2 className="font-display animate-mask-rise text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            MANUFACTURING &amp; IMPORTING
          </h2>
        </div>

        {/* Thin Gold Hairline Progress */}
        <div className="mt-7 h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full bg-gradient-to-r from-[#C89B3C] via-[#F3D88B] to-[#C89B3C] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Magnetic ENTER CTA Pill */}
        <div className="mt-7">
          <button
            type="button"
            onClick={handleEnter}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
              const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
              setBtnOffset({ x, y });
            }}
            onMouseLeave={() => setBtnOffset({ x: 0, y: 0 })}
            style={{
              transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`,
            }}
            className={`inline-flex items-center gap-2.5 rounded-full border-2 border-[#C89B3C] bg-white px-7 py-3 font-mono text-xs font-extrabold tracking-widest text-[#0B1F4B] uppercase shadow-xl transition-all duration-200 hover:bg-[#C89B3C] ${
              phase === "ready" ? "scale-100 opacity-100" : "scale-95 opacity-80"
            }`}
          >
            <span>Enter Experience</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
