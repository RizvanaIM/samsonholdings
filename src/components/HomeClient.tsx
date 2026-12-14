"use client";

import { useState } from "react";
import InteractiveBackground from "./InteractiveBackground";
import Scroll3DScene from "./Scroll3DScene";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import BrandRibbon from "./BrandRibbon";
import SectorsSection from "./SectorsSection";
import Bottle3DShowcase from "./Bottle3DShowcase";
import WhyChooseUs from "./WhyChooseUs";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import AnimatedMascot from "./AnimatedMascot";

export default function HomeClient() {
  const [selectedSector, setSelectedSector] = useState("Detergents (Glezol)");
  const [bottleOpen, setBottleOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-[#0B1F4B]">
      <InteractiveBackground variant="samson" />
      <Scroll3DScene variant="samson" />
      <Navbar mode="samson" />
      <main className="relative z-10">
        <HeroSection />
        <BrandRibbon />
        <SectorsSection
          onSelectSectorInquiry={(sectorTitle) => setSelectedSector(sectorTitle)}
        />
        <Bottle3DShowcase onBottleOpenChange={setBottleOpen} />
        <WhyChooseUs />
        <ContactSection
          sector={selectedSector}
          onSectorChange={setSelectedSector}
        />
      </main>
      <Footer mode="samson" />
      <AnimatedMascot mode="samson" bottleOpen={bottleOpen} />
    </div>
  );
}
