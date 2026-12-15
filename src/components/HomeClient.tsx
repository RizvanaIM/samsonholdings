"use client";

import { useState } from "react";
import IntroCurtain from "./IntroCurtain";
import InteractiveBackground from "./InteractiveBackground";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import CrossingRibbons from "./CrossingRibbons";
import BrandRibbon from "./BrandRibbon";
import SectorsSection from "./SectorsSection";
import WhyChooseUs from "./WhyChooseUs";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function HomeClient() {
  const [selectedSector, setSelectedSector] = useState("Glezol");

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-[#0B1F4B]">
      <IntroCurtain />
      <InteractiveBackground variant="samson" />
      <Navbar mode="samson" />
      <main className="relative z-10">
        <HeroSection />
        <CrossingRibbons />
        <BrandRibbon />
        <SectorsSection
          onSelectSectorInquiry={(sectorTitle) => setSelectedSector(sectorTitle)}
        />
        <WhyChooseUs />
        <ContactSection
          sector={selectedSector}
          onSectorChange={setSelectedSector}
        />
      </main>
      <Footer mode="samson" />
    </div>
  );
}
