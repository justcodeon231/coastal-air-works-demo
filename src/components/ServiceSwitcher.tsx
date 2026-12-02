"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { JobTypeId } from "@/lib/pricing";
import { AirflowWaveGraphic } from "./AirflowWaveGraphic";

interface ServiceTab {
  id: string;
  index: string;
  mobilePillLabel: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  specBadge: string;
  turnaround: string;
  startingZar: string;
  mappedJobType: JobTypeId;
  waveIntensity: number;
}

const SERVICE_TABS: ServiceTab[] = [
  {
    id: "diagnostics",
    index: "01",
    mobilePillLabel: "Regas & Fix",
    title: "Precision Diagnostics & Regas",
    subtitle: "Electronic leak detection, PCB testing & R32/R410A calibration",
    description:
      "We don't 'top up and hope'. Every low-cooling callout includes a nitrogen pressure hold, digital manifold superheat check, and capacitor load audit before recharge.",
    imageSrc: "/images/service-diagnostics.jpg",
    imageAlt:
      "3D studio render of internal AC fan and brushed-copper heat exchanger coil",
    specBadge: "COIL & MANIFOLD TELEMETRY",
    turnaround: "Same-Day Dispatch",
    startingZar: "From R 1,350",
    mappedJobType: "regas",
    waveIntensity: 0.45,
  },
  {
    id: "installation",
    index: "02",
    mobilePillLabel: "New Install",
    title: "Architectural Inverter Installations",
    subtitle: "BTU-matched split & commercial systems built for coastal air",
    description:
      "Engineered room-by-room thermal sizing from 9,000 BTU bedrooms to 36,000 BTU open-plan studios. Fitted with stainless brackets, anti-vibration pads, and flush UV trunking.",
    imageSrc: "/images/service-installation.jpg",
    imageAlt:
      "3D architectural floorplan render showing concentric BTU airflow distribution",
    specBadge: "ORTHOGRAPHIC BTU MAPPING",
    turnaround: "48-Hour Install Slot",
    startingZar: "From R 11,500",
    mappedJobType: "new-install",
    waveIntensity: 0.9,
  },
  {
    id: "maintenance",
    index: "03",
    mobilePillLabel: "6m Hygiene",
    title: "6-Month Coastal Hygiene & Care",
    subtitle: "Anti-fungal hydro-coil wash, condensate flush & salt-mist protection",
    description:
      "East London humidity breeds evaporator biofilm that cuts cooling efficiency by up to 28%. Our bi-annual service restores factory CFM airflow and protects outdoor fins.",
    imageSrc: "/images/service-maintenance.jpg",
    imageAlt:
      "3D studio render of pleated white HVAC air filter with brushed steel and copper shield",
    specBadge: "HEPA & ANTIMICROBIAL SHIELD",
    turnaround: "45-Min Clean",
    startingZar: "From R 850",
    mappedJobType: "service-clean",
    waveIntensity: 0.65,
  },
];

interface ServiceSwitcherProps {
  onSelectServiceForQuote: (jobType: JobTypeId) => void;
}

export function ServiceSwitcher({
  onSelectServiceForQuote,
}: ServiceSwitcherProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = SERVICE_TABS[activeIndex];

  return (
    <section id="services" className="bg-[#F6F4EF] py-14 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-8 sm:mb-12 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B87333]">
            Hardware &amp; Field Disciplines
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
            Three core disciplines. One uncompromising standard.
          </h2>
        </div>

        {/* ============================================================
            MOBILE / TABLET (< 1024px): Single-Viewport Hardware Switcher
            Segmented pills sit directly above the 3D render stage so users
            immediately see the 3D studio crossfade when tapping 01/02/03.
           ============================================================ */}
        <div className="lg:hidden">
          {/* Top Segmented Pill Bar */}
          <div
            role="tablist"
            aria-label="HVAC Service Disciplines"
            className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[#141413]/10 bg-[#ECE8DF] p-1.5"
          >
            {SERVICE_TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative min-h-[44px] cursor-pointer overflow-hidden rounded-xl px-2 py-2 text-center transition-colors ${
                    isActive ? "text-[#F6F4EF]" : "text-[#5C5952]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-service-switcher-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-[#141413] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 block font-mono text-[10px] text-[#B87333]">
                    {tab.index}
                  </span>
                  <span className="relative z-10 block text-xs font-semibold leading-tight">
                    {tab.mobilePillLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Unified 3D Render Stage + Active Detail Card */}
          <div className="mt-4 overflow-hidden rounded-3xl border border-[#141413]/12 bg-white shadow-[0_16px_42px_rgba(20,20,19,0.06)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F4EF] p-3">
              <div className="absolute top-3.5 left-3.5 z-10 rounded-full border border-[#141413]/12 bg-[#F6F4EF]/90 px-2.5 py-1 font-mono text-[9px] tracking-wider text-[#5C5952] backdrop-blur-sm">
                {activeTab.specBadge}
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab.id}
                  src={activeTab.imageSrc}
                  alt={activeTab.imageAlt}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full rounded-2xl object-cover"
                />
              </AnimatePresence>

              <AirflowWaveGraphic
                intensity={activeTab.waveIntensity}
                className="absolute inset-x-4 bottom-3 z-10 h-6 opacity-75"
              />
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-2 border-b border-[#141413]/10 pb-3 font-mono text-xs">
                <span className="text-[#5C5952]">{activeTab.turnaround}</span>
                <span className="font-semibold text-[#B87333]">
                  {activeTab.startingZar}
                </span>
              </div>

              <h3 className="mt-3.5 text-lg font-semibold text-[#141413]">
                {activeTab.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C5952]">
                {activeTab.description}
              </p>

              <button
                type="button"
                onClick={() => onSelectServiceForQuote(activeTab.mappedJobType)}
                className="mt-4 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#141413] px-5 py-3 text-xs font-semibold text-[#F6F4EF] active:scale-[0.98]"
              >
                <span>Quote {activeTab.mobilePillLabel} in 60s</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#B87333]" />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================
            DESKTOP (>= 1024px): Original 2-Column 3D Showcase Untouched
           ============================================================ */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: 3D Studio Render Stage */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#141413]/10 bg-[#F6F4EF] p-6 shadow-[0_20px_50px_rgba(20,20,19,0.06)]">
              <div className="absolute top-5 left-5 z-10 rounded-full border border-[#141413]/12 bg-[#F6F4EF]/90 px-3 py-1 font-mono text-[10px] tracking-wider text-[#5C5952] backdrop-blur-sm">
                {activeTab.specBadge}
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab.id}
                  src={activeTab.imageSrc}
                  alt={activeTab.imageAlt}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full rounded-2xl object-cover"
                />
              </AnimatePresence>

              <AirflowWaveGraphic
                intensity={activeTab.waveIntensity}
                className="absolute inset-x-6 bottom-16 z-10 h-7 opacity-75"
              />

              <div className="absolute inset-x-5 bottom-5 z-10 flex items-center justify-between rounded-2xl border border-[#141413]/10 bg-[#F6F4EF]/92 px-4 py-3 font-mono text-xs backdrop-blur-md">
                <span className="text-[#5C5952]">{activeTab.turnaround}</span>
                <span className="font-semibold text-[#141413]">
                  {activeTab.startingZar}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Service Tabs with Sliding Copper Accent */}
          <div className="lg:col-span-6 flex flex-col gap-3.5">
            {SERVICE_TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={tab.id}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className={`relative cursor-pointer overflow-hidden rounded-2xl border p-6 transition-colors duration-250 ${
                    isActive
                      ? "border-[#B87333]/60 bg-white shadow-[0_14px_34px_rgba(20,20,19,0.07)]"
                      : "border-[#141413]/10 bg-[#ECE8DF]/55 hover:border-[#141413]/25 hover:bg-[#ECE8DF]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="service-active-copper-bar"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                      className="absolute inset-y-0 left-0 w-1.5 bg-[#B87333]"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${
                          isActive
                            ? "bg-[#B87333] text-[#F6F4EF]"
                            : "bg-[#141413]/8 text-[#5C5952]"
                        }`}
                      >
                        {tab.index}
                      </span>
                      <h3 className="text-xl font-semibold text-[#141413]">
                        {tab.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#B87333]">
                      {tab.startingZar}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-[#43413C]">
                    {tab.subtitle}
                  </p>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className="mt-4 border-t border-[#141413]/10 pt-4"
                    >
                      <p className="text-sm leading-relaxed text-[#5C5952]">
                        {tab.description}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectServiceForQuote(tab.mappedJobType);
                        }}
                        className="group mt-4 inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#141413] hover:text-[#B87333]"
                      >
                        <span>Configure in 60s Auto-Quote</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
