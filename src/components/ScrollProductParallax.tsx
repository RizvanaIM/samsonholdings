"use client";

import { useEffect, useState } from "react";

interface FloatingProductItem {
  id: string;
  src: string;
  alt: string;
  side: "left" | "right";
  topPct: number;
  offsetX: string;
  speed: number;
  baseRotate: number;
  sizeClass: string;
}

const FLOATING_REAL_PRODUCTS: FloatingProductItem[] = [
  {
    id: "bg-turbo",
    src: "/images/glezol/washing-liquid.jpg",
    alt: "Glezol Turbo Washing Liquid",
    side: "right",
    topPct: 16,
    offsetX: "1.5%",
    speed: 140,
    baseRotate: 7,
    sizeClass: "h-24 w-24 xl:h-28 xl:w-28",
  },
  {
    id: "bg-hand",
    src: "/images/glezol/hand-wash.jpg",
    alt: "Glezol Hand Wash",
    side: "left",
    topPct: 28,
    offsetX: "1.5%",
    speed: -160,
    baseRotate: -8,
    sizeClass: "h-24 w-24 xl:h-28 xl:w-28",
  },
  {
    id: "bg-dish",
    src: "/images/glezol/dish-wash.jpg",
    alt: "Glezol Dish Wash",
    side: "right",
    topPct: 44,
    offsetX: "2%",
    speed: -180,
    baseRotate: -6,
    sizeClass: "h-24 w-24 xl:h-28 xl:w-28",
  },
  {
    id: "bg-floor",
    src: "/images/glezol/floor-cleaner.jpg",
    alt: "Glezol Floor Cleaner",
    side: "left",
    topPct: 58,
    offsetX: "2%",
    speed: 150,
    baseRotate: 8,
    sizeClass: "h-24 w-24 xl:h-28 xl:w-28",
  },
  {
    id: "bg-pinol",
    src: "/images/glezol/pinol.jpg",
    alt: "Glezol Pinol",
    side: "right",
    topPct: 72,
    offsetX: "1.5%",
    speed: 170,
    baseRotate: 6,
    sizeClass: "h-24 w-24 xl:h-28 xl:w-28",
  },
  {
    id: "bg-tyre",
    src: "/images/glezol/tyre-shine.jpg",
    alt: "Glezol Extreme Tyre Shine",
    side: "left",
    topPct: 84,
    offsetX: "1.8%",
    speed: -140,
    baseRotate: -7,
    sizeClass: "h-24 w-24 xl:h-28 xl:w-28",
  },
];

/**
 * ScrollProductParallax
 * Super creative 2D scroll-reactive background layer featuring Samson Holdings'
 * real Glezol product bottles and a drifting 2D Glezol Animated Man silhouette.
 */
export default function ScrollProductParallax() {
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    let target = 0;
    let current = 0;
    let rafId = 0;

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      target = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const tick = () => {
      current += (target - current) * 0.1;
      setScrollRatio(current);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollPct = Math.round(scrollRatio * 100);

  return (
    <>
      {/* Top Navy & Gold Scroll Progress Ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] h-[3px] bg-gradient-to-r from-[#0B1F4B] via-[#C89B3C] to-[#E8C56E]"
        style={{ width: `${scrollPct}%` }}
      />

      {/* 2D Scroll-Parallax Real Products & Glezol Man Layer (Desktop Side Margins) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] hidden overflow-hidden lg:block"
      >
        {/* Floating Real Glezol Product Bottles */}
        {FLOATING_REAL_PRODUCTS.map((item, idx) => {
          const translateY = (scrollRatio - 0.5) * item.speed;
          const rotate =
            item.baseRotate +
            Math.sin(scrollRatio * Math.PI * 2 + idx) * 6;

          return (
            <div
              key={item.id}
              style={{
                top: `${item.topPct}%`,
                ...(item.side === "left"
                  ? { left: item.offsetX }
                  : { right: item.offsetX }),
                transform: `translate3d(0, ${translateY.toFixed(
                  1
                )}px, 0) rotate(${rotate.toFixed(1)}deg)`,
              }}
              className="absolute opacity-[0.22] transition-opacity duration-300"
            >
              <div className="rounded-2xl border border-[#C89B3C]/45 bg-white/85 p-2 shadow-lg">
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`${item.sizeClass} rounded-xl object-contain`}
                />
              </div>
            </div>
          );
        })}

        {/* Background Drifting 2D Glezol Animated Man Watermark */}
        <div
          style={{
            right: "3.5%",
            top: "24%",
            transform: `translate3d(${
              Math.sin(scrollRatio * Math.PI) * -28
            }px, ${(scrollRatio * 240).toFixed(1)}px, 0) rotate(${(
              -4 +
              scrollRatio * 10
            ).toFixed(1)}deg)`,
          }}
          className="absolute opacity-[0.14]"
        >
          <svg
            width="150"
            height="180"
            viewBox="0 0 130 156"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Clean 2D Flat Vector Glezol Man Background Silhouette */}
            <circle cx="65" cy="46" r="24" fill="#0B1F4B" />
            <path
              d="M41 42 C41 22 54 14 67 14 C82 14 91 25 90 42 Z"
              fill="#C89B3C"
            />
            <rect
              x="38"
              y="76"
              width="54"
              height="56"
              rx="22"
              fill="#0B1F4B"
            />
            <path
              d="M36 86 C20 75 15 62 19 48"
              stroke="#0B1F4B"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M92 86 C105 92 110 100 105 112"
              stroke="#0B1F4B"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <rect
              x="98"
              y="80"
              width="16"
              height="26"
              rx="4"
              fill="#C89B3C"
            />
            <text
              x="65"
              y="108"
              textAnchor="middle"
              fill="#C89B3C"
              fontFamily="Montserrat, sans-serif"
              fontWeight="800"
              fontSize="11"
            >
              GLEZOL
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
