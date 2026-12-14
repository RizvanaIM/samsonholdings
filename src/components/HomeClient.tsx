"use client";

import { useState } from "react";
import IntroCurtain from "./IntroCurtain";
import InteractiveBackground from "./InteractiveBackground";
import ScrollProductParallax from "./ScrollProductParallax";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import CrossingRibbons from "./CrossingRibbons";
import BrandRibbon from "./BrandRibbon";
import SectorsSection from "./SectorsSection";
import DualParallaxShowcase from "./DualParallaxShowcase";
import WhyChooseUs from "./WhyChooseUs";
import DiagonalCollage from "./DiagonalCollage";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import AnimatedMascot from "./AnimatedMascot";

export default function HomeClient() {
  const [selectedSector, setSelectedSector] = useState("Detergents (Glezol)");

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-[#0B1F4B]">
      <IntroCurtain />
      <InteractiveBackground variant="samson" />
      <ScrollProductParallax />
      <Navbar mode="samson" />
      <main className="relative z-10">
        <HeroSection />
        <CrossingRibbons />
        <BrandRibbon />
        <SectorsSection
          onSelectSectorInquiry={(sectorTitle) => setSelectedSector(sectorTitle)}
        />
        <DualParallaxShowcase />
        <WhyChooseUs />
        <DiagonalCollage />
        <ContactSection
          sector={selectedSector}
          onSectorChange={setSelectedSector}
        />
      </main>
      <Footer mode="samson" />
      <AnimatedMascot mode="samson" />
    </div>
  );
}
