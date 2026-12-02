"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { StepMicroIcon } from "./StepIcons";

interface ProcessStep {
  number: string;
  stepInt: number;
  title: string;
  duration: string;
  summary: string;
  detail: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    stepInt: 1,
    title: "60s BTU Sizing",
    duration: "01 Min",
    summary: "Dial in your room square metres for an instant thermal match.",
    detail:
      "Select your room dimensions and service type in our portal to eliminate undersized compressors and surprise install add-ons.",
  },
  {
    number: "02",
    stepInt: 2,
    title: "WhatsApp Job Card",
    duration: "Instant",
    summary: "Structured technical inquiry lands on our lead tech's phone.",
    detail:
      "Your room specs, suburb, and optional wall photo arrive pre-formatted so our dispatch team confirms slot availability within 30 minutes.",
  },
  {
    number: "03",
    stepInt: 3,
    title: "Laser Wall Survey",
    duration: "20 Mins",
    summary: "Confirming core-drill path, condensate fall & breaker load.",
    detail:
      "Before a single hole is drilled, we map concealed trunking lines, outdoor bracket airflow clearance, and SANS-compliant electrical isolation.",
  },
  {
    number: "04",
    stepInt: 4,
    title: "Vacuum & Brass Fit",
    duration: "3–4 Hrs",
    summary: "Torque-flared copper piping & 500-micron digital evacuation.",
    detail:
      "Every split unit is mounted on coastal-treated brackets, pressure-checked with dry nitrogen, and vacuum-verified before releasing R32 refrigerant.",
  },
  {
    number: "05",
    stepInt: 5,
    title: "6-Month Climate Care",
    duration: "Automated",
    summary: "Proactive WhatsApp filter & coil hygiene reminders.",
    detail:
      "Keep factory warranty intact and power consumption low with automated 6-month coil sanitisation alerts tailored for East London humidity.",
  },
];

export function ProcessAccordion() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section className="bg-[#F6F4EF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B87333]">
              Execution Protocol
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
              From WhatsApp quote to chilled room in five steps.
            </h2>
          </div>
          <span className="font-mono text-xs text-[#5C5952]">
            HOVER OR TAP ANY STEP TO EXPAND
          </span>
        </div>

        {/* Desktop Expanding Horizontal Flex Accordion + Mobile Stack */}
        <div className="flex flex-col gap-3 lg:h-[410px] lg:flex-row">
          {PROCESS_STEPS.map((step, index) => {
            const isExpanded = activeIndex === index;
            return (
              <motion.div
                key={step.number}
                layout
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-colors ${
                  isExpanded
                    ? "lg:flex-[3] border-[#B87333] bg-white shadow-[0_20px_48px_rgba(20,20,19,0.08)]"
                    : "lg:flex-[1] border-[#141413]/12 bg-[#ECE8DF]/65 hover:border-[#141413]/30"
                }`}
              >
                {/* Top Index + Micro SVG Icon */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`font-mono text-2xl font-bold ${
                        isExpanded ? "text-[#B87333]" : "text-[#141413]/55"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#5C5952]">
                      {step.duration}
                    </div>
                  </div>
                  <StepMicroIcon step={step.stepInt} active={isExpanded} />
                </div>

                {/* Bottom Expandable Copy */}
                <div className="mt-8 lg:mt-0">
                  <h3 className="text-lg font-semibold tracking-tight text-[#141413] sm:text-xl">
                    {step.title}
                  </h3>

                  {isExpanded ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className="mt-3 space-y-2"
                    >
                      <p className="text-sm font-medium text-[#141413]">
                        {step.summary}
                      </p>
                      <p className="text-sm leading-relaxed text-[#5C5952]">
                        {step.detail}
                      </p>
                    </motion.div>
                  ) : (
                    <p className="mt-2 hidden lg:line-clamp-2 text-xs text-[#5C5952]">
                      {step.summary}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
