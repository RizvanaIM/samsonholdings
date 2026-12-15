"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

/**
 * IntroCurtain
 * Full-viewport Deep Navy intro loader with 3D orbital gold rings,
 * thin Gold hairline progress bar, and magnetic ENTER pill button.
 * Plays once per browser session and auto-reveals smoothly.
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
      pct += 10;
      if (pct >= 100) {
        setProgress(100);
        clearInterval(interval);
        setPhase("ready");
      } else {
        setProgress(pct);
      }
    }, 35);

    const autoTimer = setTimeout(() => {
      setPhase((prev) => (prev === "done" ? "done" : "exiting"));
      try {
        sessionStorage.setItem("samson_intro_seen", "1");
      } catch {
        // ignore
      }
      setTimeout(() => setPhase("done"), 700);
    }, 2200);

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
    setTimeout(() => setPhase("done"), 650);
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
      {/* 3D Orbital Gold Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{ perspective: "900px" }}
      >
        <div className="animate-spin-3d h-[340px] w-[340px] rounded-full border border-[#C89B3C]/35 sm:h-[460px] sm:w-[460px]" />
        <div className="animate-spin-3d-reverse absolute h-[280px] w-[280px] rounded-full border border-dashed border-[#E8C56E]/25 sm:h-[380px] sm:w-[380px]" />
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <div className="rounded-2xl bg-white px-6 py-3.5 shadow-2xl ring-2 ring-[#C89B3C]/70">
          <img
            src={SITE_CONFIG.logoPath}
            alt={SITE_CONFIG.companyName}
            className="h-11 w-auto object-contain sm:h-12"
          />
        </div>

        <p className="mt-6 font-mono text-[11px] font-bold tracking-[0.3em] text-[#E8C56E] uppercase">
          Mawanella • Sri Lanka • Est. Mid-1990s
        </p>

        <div className="mt-3 overflow-hidden">
          <h2 className="font-display animate-mask-rise text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            GLEZOL • PAINT • SAMSON IT
          </h2>
        </div>

        {/* Thin Gold Hairline Progress */}
        <div className="mt-7 h-[3px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full bg-gradient-to-r from-[#C89B3C] via-[#F3D88B] to-[#C89B3C] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="mt-2 font-mono text-[10px] tracking-widest text-slate-300">
          LOADING {progress}%
        </span>

        <div className="mt-5">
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
              phase === "ready" ? "scale-100 opacity-100" : "scale-95 opacity-85"
            }`}
          >
            <span>Enter</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
