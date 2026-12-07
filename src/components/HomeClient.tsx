"use client";

import { useState } from "react";
import InteractiveBackground from "./InteractiveBackground";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import BrandRibbon from "./BrandRibbon";
import SectorsSection from "./SectorsSection";
import WhyChooseUs from "./WhyChooseUs";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function HomeClient() {
  const [selectedSector, setSelectedSector] = useState("Detergents (Glezol)");

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-[#0B1F4B]">
      <InteractiveBackground variant="samson" />
      <Navbar mode="samson" />
      <main>
        <HeroSection />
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
