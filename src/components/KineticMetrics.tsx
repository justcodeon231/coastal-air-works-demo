"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface MetricItem {
  index: string;
  value: string;
  unit: string;
  label: string;
  detail: string;
}

const METRICS: MetricItem[] = [
  {
    index: "01",
    value: "10",
    unit: "Years",
    label: "Coastal HVAC Engineering",
    detail: "Salt-air corrosion protection across Buffalo City homes & studios.",
  },
  {
    index: "02",
    value: "1,500+",
    unit: "Installs",
    label: "Precision Split & Ducted Units",
    detail: "Clean concealed trunking, core-drilled masonry & vacuum-tested lines.",
  },
  {
    index: "03",
    value: "4.9",
    unit: "Rating",
    label: "Verified Homeowner Authority",
    detail: "Rated across Nahoon, Beacon Bay, Vincent & Stirling installations.",
  },
  {
    index: "04",
    value: "30-Min",
    unit: "Callback",
    label: "Peak Heatwave Response SLA",
    detail: "Automated WhatsApp job cards route straight to our lead technician.",
  },
];

function KineticMetricRow({ item }: { item: MetricItem }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 92%", "end 12%"],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -12]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.28, 0.72, 1],
    [0.42, 1, 1, 0.42]
  );

  return (
    <motion.div
      ref={rowRef}
      style={{ y, opacity }}
      className="group grid grid-cols-1 gap-2.5 border-t border-[#141413]/12 py-7 sm:gap-4 sm:py-14 md:grid-cols-12 md:items-baseline"
    >
      {/* Desktop Index Column */}
      <div className="hidden md:block md:col-span-2 font-mono text-xs uppercase tracking-[0.2em] text-[#B87333]">
        /{item.index}
      </div>

      {/* Number + Unit (with right-aligned /01 index on mobile) */}
      <div className="flex items-baseline justify-between md:col-span-6 md:justify-start md:gap-4">
        <div className="flex items-baseline gap-2.5 sm:gap-4">
          <span className="font-mono text-[44px] leading-none font-semibold tracking-tight text-[#141413] sm:text-7xl lg:text-8xl">
            {item.value}
          </span>
          <span className="font-mono text-lg font-medium text-[#5C5952] sm:text-3xl">
            {item.unit}
          </span>
        </div>
        <span className="md:hidden font-mono text-xs uppercase tracking-[0.18em] text-[#B87333]">
          /{item.index}
        </span>
      </div>

      <div className="md:col-span-4">
        <h3 className="text-base font-semibold text-[#141413] sm:text-lg">
          {item.label}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#5C5952] sm:mt-1.5 sm:text-sm">
          {item.detail}
        </p>
      </div>
    </motion.div>
  );
}

export function KineticMetrics() {
  return (
    <section
      aria-label="Track Record Metrics"
      className="bg-[#F6F4EF] py-14 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:mb-10 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B87333]">
              Measured Craftsmanship
            </span>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#141413] sm:mt-2 sm:text-3xl">
              Built for January peaks &amp; coastal humidity.
            </h2>
          </div>
          <p className="font-mono text-[11px] sm:text-xs text-[#5C5952]">
            EAST LONDON FIELD TELEMETRY • 2017–2027
          </p>
        </div>

        <div className="border-b border-[#141413]/12">
          {METRICS.map((item) => (
            <KineticMetricRow key={item.index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
