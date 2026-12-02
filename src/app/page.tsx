"use client";

import { useState } from "react";
import type { JobTypeId } from "@/lib/pricing";
import { IpWatermarkPill } from "@/components/IpWatermarkPill";
import { FloatingNav } from "@/components/FloatingNav";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { HeroSection } from "@/components/HeroSection";
import { KineticMetrics } from "@/components/KineticMetrics";
import { CraftsmanBanner } from "@/components/CraftsmanBanner";
import { ServiceSwitcher } from "@/components/ServiceSwitcher";
import { AutoQuoteEngine } from "@/components/AutoQuoteEngine";
import { ProcessAccordion } from "@/components/ProcessAccordion";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { ClosingCta } from "@/components/ClosingCta";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedJobType, setSelectedJobType] =
    useState<JobTypeId>("new-install");

  const scrollToQuoteWithService = (jobType: JobTypeId) => {
    setSelectedJobType(jobType);
    const el = document.getElementById("auto-quote");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#F6F4EF] text-[#141413]">
      <IpWatermarkPill />
      <FloatingNav />
      <MobileStickyCta />

      {/* Light Limestone Architectural Funnel */}
      <HeroSection
        onBookDiagnostic={() => scrollToQuoteWithService("emergency-repair")}
      />
      <KineticMetrics />
      <CraftsmanBanner />
      <ServiceSwitcher onSelectServiceForQuote={scrollToQuoteWithService} />
      <AutoQuoteEngine
        selectedJobType={selectedJobType}
        onJobTypeChange={setSelectedJobType}
      />
      <ProcessAccordion />

      {/* Dramatic Light-to-Dark Contrast Flip (#141413 Deep Matte Obsidian) */}
      <div className="bg-[#141413]">
        <TestimonialsSection />
        <FaqSection />
        <ClosingCta />
        <Footer />
      </div>
    </main>
  );
}
