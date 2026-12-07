import { Sparkles, Award, Factory, Truck } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { WHY_CHOOSE_METRICS, WHY_CHOOSE_PILLARS } from "@/data/siteConfig";

const PILLAR_ICONS = [
  <Award key="1" className="h-5 w-5 text-[#C89B3C]" />,
  <Factory key="2" className="h-5 w-5 text-[#0B1F4B]" />,
  <Truck key="3" className="h-5 w-5 text-[#C89B3C]" />,
  <Sparkles key="4" className="h-5 w-5 text-[#0B1F4B]" />,
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6"
    >
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-bold tracking-widest text-[#C89B3C] uppercase">
            Why Partner With Samson Holdings
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl">
            BUILT IN MAWANELLA.{" "}
            <span className="text-[#C89B3C]">TRUSTED ISLANDWIDE.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            What began in the mid-1990s in offset and large-format fabric
            printing has grown into a dependable Sri Lankan manufacturing and
            importing partner for homes, institutions, and industries.
          </p>
        </div>
      </Reveal>

      {/* Navy & Gold Metrics Strip */}
      <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {WHY_CHOOSE_METRICS.map((metric, idx) => (
          <Reveal key={metric.label} delayMs={idx * 80}>
            <div className="group rounded-2xl border border-[#0B1F4B]/12 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89B3C] hover:shadow-lg">
              <div className="font-display text-4xl font-extrabold text-[#0B1F4B] transition-transform duration-300 group-hover:scale-105 sm:text-5xl">
                <span className="text-[#0B1F4B]">
                  <AnimatedCounter
                    target={metric.value}
                    suffix={metric.suffix}
                  />
                </span>
              </div>
              <div className="mx-auto my-2 h-0.5 w-10 bg-[#C89B3C]" />
              <div className="text-sm font-bold text-[#0B1F4B]">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {metric.sublabel}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* 4 Interactive Pillar Cards */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
          <Reveal key={pillar.number} delayMs={idx * 90}>
            <TiltCard
              className="commercial-card h-full border border-slate-200 p-6 sm:p-7"
              glowColor="rgba(200, 155, 60, 0.16)"
            >
              <div className="relative z-20 flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B1F4B]/15 bg-slate-50">
                  {PILLAR_ICONS[idx]}
                </div>
                <span className="rounded-full border border-[#C89B3C]/40 bg-[#C89B3C]/10 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#0B1F4B]">
                  {pillar.tag}
                </span>
              </div>

              <div className="relative z-20 mt-5">
                <div className="font-mono text-xs font-bold text-[#C89B3C]">
                  /{pillar.number}
                </div>
                <h3 className="font-display mt-1 text-xl font-bold text-[#0B1F4B]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* Commercial B2B Prestige Banner */}
      <Reveal delayMs={140}>
        <div className="mt-10 overflow-hidden rounded-2xl border-2 border-[#C89B3C] bg-[#0B1F4B] p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="font-mono text-xs font-bold tracking-widest text-[#E8C56E] uppercase">
                Commercial &amp; Wholesale Advantage
              </span>
              <h3 className="font-display mt-1 text-2xl font-bold text-white">
                Supplying Supermarkets, Hotels, Service Stations &amp; Hardware Chains
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                Secure consistent monthly stock of Glezol 4L/10L detergents,
                automotive care products, industrial printing chemicals, or
                large-format prints with direct Mawanella dispatch.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 rounded-full bg-gradient-to-r from-[#C89B3C] to-[#E8C56E] px-6 py-3 text-sm font-extrabold text-[#0B1F4B] shadow-md transition hover:scale-105"
            >
              Become a Distributor
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
