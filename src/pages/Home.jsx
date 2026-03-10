import React from "react";
import HeroSection from "../components/hero/HeroSection";
import MenuShowcase from "../components/menu/MenuShowcase";
import AboutSection from "../components/about/AboutSection";
import CTABanner from "../components/cta/CTABanner";
import FooterSection from "../components/footer/FooterSection";

export default function Home() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <HeroSection />
      <MenuShowcase />
      <AboutSection />
      <CTABanner />
      <FooterSection />
    </div>
  );
}
