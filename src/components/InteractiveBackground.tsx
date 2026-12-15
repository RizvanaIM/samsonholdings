"use client";

import { useEffect, useState } from "react";

interface InteractiveBackgroundProps {
  variant?: "samson" | "glezol";
}

/**
 * InteractiveBackground
 * Common luxury commercial background animation shared across Samson Holdings
 * and Glezol pages:
 * - Crisp white canvas with subtle Navy dot-matrix grid
 * - Mouse/touch reactive warm Gold & Navy halo spotlight
 * - Soft floating ambient Navy & Gold light washes
 * - Scroll-reactive 3D-perspective geometric rings & top Gold scroll progress bar
 */
export default function InteractiveBackground({
  variant = "samson",
}: InteractiveBackgroundProps) {
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const updatePosition = (x: number, y: number) => {
      document.documentElement.style.setProperty("--mouse-x", `${x}px`);
      document.documentElement.style.setProperty("--mouse-y", `${y}px`);
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePosition(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        setScrollRatio(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollPct = Math.round(scrollRatio * 100);
  const ringShiftY = (scrollRatio - 0.5) * 140;
  const ringRotate = scrollRatio * 120;

  return (
    <>
      {/* Common Top Navy & Gold Scroll Progress Ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] h-[3px] bg-gradient-to-r from-[#0B1F4B] via-[#C89B3C] to-[#E8C56E]"
        style={{ width: `${scrollPct}%` }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
      >
        {/* Subtle architectural navy dot grid */}
        <div className="bg-dot-matrix absolute inset-0 opacity-55" />

        {/* Pointer / touch reactive warm gold & navy spotlight */}
        <div className="cursor-spotlight fixed inset-0" />

        {/* Soft floating ambient Navy & Gold light washes */}
        <div className="animate-float-slow absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full bg-[#0B1F4B]/[0.06] blur-[110px]" />
        <div className="animate-float-delayed absolute top-1/3 -right-28 h-[460px] w-[460px] rounded-full bg-[#C89B3C]/[0.12] blur-[120px]" />
        <div className="animate-float-slow absolute -bottom-28 left-1/3 h-[400px] w-[400px] rounded-full bg-[#1E40AF]/[0.05] blur-[110px]" />

        {/* Common Scroll-Reactive Subtle 3D Geometric Rings */}
        <div
          className="absolute top-[22%] -right-24 hidden h-[360px] w-[360px] items-center justify-center opacity-30 lg:flex"
          style={{
            perspective: "900px",
            transform: `translate3d(0, ${ringShiftY.toFixed(1)}px, 0) rotate(${ringRotate.toFixed(1)}deg)`,
          }}
        >
          <div className="animate-spin-3d h-full w-full rounded-full border border-[#C89B3C]/50" />
          <div className="animate-spin-3d-reverse absolute h-[240px] w-[240px] rounded-full border border-dashed border-[#0B1F4B]/30" />
        </div>

        <div
          className="absolute bottom-[14%] -left-28 hidden h-[320px] w-[320px] items-center justify-center opacity-25 lg:flex"
          style={{
            perspective: "900px",
            transform: `translate3d(0, ${(-ringShiftY * 0.8).toFixed(1)}px, 0) rotate(${(-ringRotate).toFixed(1)}deg)`,
          }}
        >
          <div
            className={`animate-spin-3d-reverse h-full w-full rounded-full border ${
              variant === "glezol"
                ? "border-[#0B1F4B]/35"
                : "border-[#C89B3C]/45"
            }`}
          />
        </div>
      </div>
    </>
  );
}
