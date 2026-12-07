"use client";

import { useEffect } from "react";

interface InteractiveBackgroundProps {
  variant?: "samson" | "glezol";
}

/**
 * InteractiveBackground
 * Clean crisp white canvas with subtle animated Navy & Gold light washes,
 * dot-matrix architectural grid, and mouse/touch reactive spotlight.
 */
export default function InteractiveBackground({
  variant = "samson",
}: InteractiveBackgroundProps) {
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

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      {/* Subtle architectural navy dot grid */}
      <div className="bg-dot-matrix absolute inset-0 opacity-60" />

      {/* Pointer / touch reactive warm gold & navy glow */}
      <div className="cursor-spotlight fixed inset-0" />

      {/* Soft floating ambient orbs */}
      {variant === "samson" ? (
        <>
          <div className="animate-float-slow absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full bg-[#0B1F4B]/[0.06] blur-[110px]" />
          <div className="animate-float-delayed absolute top-1/3 -right-28 h-[460px] w-[460px] rounded-full bg-[#C89B3C]/[0.12] blur-[120px]" />
          <div className="animate-float-slow absolute -bottom-28 left-1/3 h-[400px] w-[400px] rounded-full bg-[#1E40AF]/[0.05] blur-[110px]" />
        </>
      ) : (
        <>
          <div className="animate-float-slow absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full bg-[#0B1F4B]/[0.07] blur-[110px]" />
          <div className="animate-float-delayed absolute top-1/4 -right-28 h-[440px] w-[440px] rounded-full bg-[#C89B3C]/[0.14] blur-[120px]" />
          <div className="animate-float-slow absolute -bottom-24 left-1/4 h-[380px] w-[380px] rounded-full bg-sky-500/[0.06] blur-[110px]" />
        </>
      )}
    </div>
  );
}
