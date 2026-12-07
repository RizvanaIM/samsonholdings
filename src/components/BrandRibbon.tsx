import { BRAND_LOGOS } from "@/data/siteConfig";

const TICKER_WORDS = [
  "PAINT & COATINGS",
  "GLEZOL DETERGENTS",
  "PRINTING CHEMICALS",
  "SCREEN PRINTING",
  "DIGITAL SOLUTIONS",
  "ESTABLISHED MID-1990s",
  "MAWANELLA • SRI LANKA",
];

/**
 * BrandRibbon
 * Infinite sliding marquee of Samson Holdings, Glezol, and partner brand logos.
 * Hovering pauses the ribbon smoothly.
 */
export default function BrandRibbon() {
  const repeatedLogos = [...BRAND_LOGOS, ...BRAND_LOGOS];
  const repeatedWords = [...TICKER_WORDS, ...TICKER_WORDS];

  return (
    <section
      id="brands"
      className="relative z-10 border-y border-slate-200 bg-slate-50/90 py-10"
    >
      <div className="mx-auto mb-6 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <span className="font-mono text-xs font-bold tracking-widest text-[#0B1F4B] uppercase">
            Our Brands &amp; Industrial Divisions
          </span>
          <span className="text-xs font-medium text-[#C89B3C]">
            Trusted Sri Lankan Manufacturing &amp; Global Imports
          </span>
        </div>
      </div>

      {/* Track 1: Brand Logos Marquee */}
      <div className="marquee-wrapper overflow-hidden">
        <div className="animate-marquee flex items-center gap-5 px-4">
          {repeatedLogos.map((brand, i) => (
            <div
              key={`${brand.id}-${i}`}
              className="group flex shrink-0 items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C89B3C] hover:shadow-md"
            >
              <img
                src={brand.logoImage}
                alt={brand.name}
                className={`h-10 w-auto object-contain transition ${
                  brand.isRealLogo
                    ? ""
                    : "rounded-lg bg-[#0B1F4B] px-2 py-1 opacity-85"
                }`}
              />
              <div>
                <div className="font-display text-sm font-bold tracking-wide text-[#0B1F4B]">
                  {brand.name}
                </div>
                <div className="text-[11px] text-slate-500">
                  {brand.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Track 2: Reverse Kinetic Sector Ticker */}
      <div className="marquee-wrapper mt-5 overflow-hidden border-t border-slate-200/80 pt-4">
        <div className="animate-marquee-reverse flex items-center gap-8">
          {repeatedWords.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="flex shrink-0 items-center gap-8 font-mono text-xs font-semibold tracking-[0.2em] text-[#0B1F4B]/60"
            >
              <span className="transition-colors hover:text-[#C89B3C]">
                {word}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C89B3C]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
