"use client";

import HeroSection from "@/components/home/HeroSection";
import EfficiencySlider from "@/components/home/EfficiencySlider";
import IntegrationStack from "@/components/home/IntegrationStack";
import CoreServices from "@/components/home/CoreServices";
import AutomationSnapshots from "@/components/home/AutomationSnapshots";
import FaqSection from "@/components/home/FaqSection";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <HeroSection />
      <EfficiencySlider />
      <IntegrationStack />
      <CoreServices />
      <AutomationSnapshots />
      <FaqSection />
    </div>
  );
}
