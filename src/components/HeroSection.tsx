"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ShieldCheck, Wind } from "lucide-react";
import { HeroScrollCanvas } from "./HeroScrollCanvas";

interface HeroSectionProps {
  desktopVideoSrc?: string;
  onBookDiagnostic: () => void;
}

export function HeroSection({
  desktopVideoSrc,
  onBookDiagnostic,
}: HeroSectionProps) {
  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  // Live room temperature scrubbing readout: 26.5°C -> 19.0°C as user scrolls
  const [roomTemp, setRoomTemp] = useState<string>("26.5");
  useMotionValueEvent(smoothProgress, "change", (v) => {
    const temp = 26.5 - Math.min(1, Math.max(0, v)) * 7.5;
    setRoomTemp(temp.toFixed(1));
  });

  const copyY = useTransform(smoothProgress, [0, 1], [0, -24]);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  return (
    <section
      id="top"
      ref={stageRef}
      className="relative h-[145svh] sm:h-[155vh] w-full bg-[#ECE8DF]"
    >
      {/* Sticky Full-Viewport Scroll-Scrubbed Stage (100svh prevents mobile URL-bar jump) */}
      <div className="sticky top-0 flex h-[100svh] sm:h-screen w-full flex-col justify-end overflow-hidden pt-20 pb-6 sm:pt-36 sm:pb-16">
        {desktopVideoSrc ? (
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/images/hero-desktop.jpg"
              className="h-full w-full object-cover object-top"
            >
              <source src={desktopVideoSrc} type="video/mp4" />
            </video>
          </div>
        ) : (
          <HeroScrollCanvas progress={smoothProgress} totalFrames={48} />
        )}

        {/* Scrim restricted to lower half on mobile so upper 48% AC + mist stay crisp and clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#F6F4EF] via-[#F6F4EF]/90 via-[44%] to-transparent md:via-[#F6F4EF]/50 md:via-[50%]"
        />

        {/* Foreground Copy & Scroll-Cooling Readout */}
        <motion.div
          style={{ y: copyY }}
          className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              {/* Top Pill Row: Certification Badge + Mobile Live Cooling Chip */}
              <div className="mb-3.5 flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#141413]/15 bg-[#F6F4EF]/92 px-3 py-1 shadow-xs backdrop-blur-md">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#B87333]" />
                  <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#141413]">
                    SANS 10142 • Coastal Spec
                  </span>
                  <span className="hidden sm:inline text-[#141413]/30">|</span>
                  <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-[#4A7C9B]">
                    <Wind className="h-3 w-3" />
                    East London &amp; Surrounds
                  </span>
                </div>

                {/* Compact Mobile/Tablet Live Scroll-Cooling Pill (< 1024px) */}
                <div className="inline-flex lg:hidden items-center gap-2 rounded-full border border-[#4A7C9B]/30 bg-[#F6F4EF]/92 px-3 py-1 shadow-xs backdrop-blur-md">
                  <Wind className="h-3 w-3 text-[#4A7C9B]" />
                  <span className="font-mono text-[10px] font-bold text-[#2E5973]">
                    {roomTemp}°C
                  </span>
                  <span className="h-1.5 w-10 overflow-hidden rounded-full bg-[#141413]/12">
                    <motion.span
                      style={{
                        scaleX: progressBarScaleX,
                        transformOrigin: "left",
                      }}
                      className="block h-full w-full rounded-full bg-gradient-to-r from-[#B87333] to-[#4A7C9B]"
                    />
                  </span>
                </div>
              </div>

              <h1 className="text-[32px] leading-[1.06] font-semibold tracking-[-0.03em] text-[#141413] sm:text-6xl lg:text-[66px] lg:leading-[1.03]">
                Architectural climate control,{" "}
                <span className="text-[#5C5952]">quoted in</span>{" "}
                <span className="font-mono font-medium text-[#B87333]">
                  60s.
                </span>
              </h1>

              {/* Concise 2-line copy on mobile; full editorial copy on sm+ */}
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#43413C] sm:hidden">
                Precision inverter installs &amp; 30-min heatwave dispatch
                across East London. Size your room for an instant Rand quote.
              </p>
              <p className="mt-5 hidden max-w-xl text-base leading-relaxed text-[#43413C] sm:block sm:text-lg">
                Master-grade inverter installations and rapid heatwave
                diagnostics across East London. Size your room, see an instant
                Rand ballpark, and send your quote straight to WhatsApp.
              </p>

              {/* Side-by-Side Balanced CTA Grid on Mobile; Inline Pills on sm+ */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <motion.a
                  href="#auto-quote"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-1.5 sm:gap-2.5 rounded-full bg-[#141413] px-4 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold text-[#F6F4EF] shadow-[0_12px_28px_rgba(20,20,19,0.18)] transition-colors duration-200 hover:bg-[#B87333] hover:text-[#141413]"
                >
                  <span className="sm:hidden">60s Estimate</span>
                  <span className="hidden sm:inline">Instant 60s Estimate</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onBookDiagnostic}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-[#141413]/20 bg-[#F6F4EF]/90 px-3.5 sm:px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#141413] backdrop-blur-md transition-colors hover:border-[#141413] hover:bg-white"
                >
                  <span>Diagnostic</span>
                  <span className="font-mono text-[11px] sm:text-xs text-[#B87333]">
                    R 1,450+
                  </span>
                </motion.button>
              </div>
            </motion.div>

            {/* Right Interactive Scroll-Cooling Telemetry Card (Desktop Only >= 1024px) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="hidden lg:block w-full max-w-sm lg:col-span-4 lg:justify-self-end"
            >
              <div className="rounded-2xl border border-[#141413]/12 bg-[#F6F4EF]/90 p-5 shadow-sm backdrop-blur-xl">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#5C5952]">
                    Scroll Cooling Cycle
                  </span>
                  <span className="font-mono text-xs font-bold text-[#4A7C9B]">
                    {roomTemp}°C
                  </span>
                </div>

                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#141413]/10">
                  <motion.div
                    style={{
                      scaleX: progressBarScaleX,
                      transformOrigin: "left",
                    }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-[#B87333] to-[#4A7C9B]"
                  />
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-3 border-t border-[#141413]/10 pt-3 font-mono">
                  <div>
                    <div className="text-[10px] text-[#5C5952]">AVG REPLY</div>
                    <div className="mt-0.5 text-lg font-semibold text-[#141413]">
                      28 Mins
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#5C5952]">
                      COASTAL SPEC
                    </div>
                    <div className="mt-0.5 text-lg font-semibold text-[#B87333]">
                      BlueFin+
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
