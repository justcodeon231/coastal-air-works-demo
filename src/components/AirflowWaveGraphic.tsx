"use client";

import { motion, useReducedMotion } from "framer-motion";

interface AirflowWaveGraphicProps {
  /** 0.25 (9k BTU) to 1.0 (24k+ BTU) */
  intensity?: number;
  className?: string;
}

/**
 * Restrained precision frost-steel (#4A7C9B) laminar airflow motion graphic.
 * Drift speed and wave opacity subtly reflect selected BTU output.
 */
export function AirflowWaveGraphic({
  intensity = 0.5,
  className = "",
}: AirflowWaveGraphicProps) {
  const prefersReducedMotion = useReducedMotion();
  const clamped = Math.min(1, Math.max(0.2, intensity));
  const duration = Number((5.2 - clamped * 2.4).toFixed(2));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 320 36"
        fill="none"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        {[0, 1, 2].map((idx) => {
          const yOffset = 10 + idx * 8;
          const strokeColor = idx === 1 ? "#B87333" : "#4A7C9B";
          const baseOpacity = idx === 1 ? 0.22 : 0.16 + clamped * 0.22;

          return (
            <motion.path
              key={idx}
              d={`M -80 ${yOffset} Q -20 ${yOffset - 6}, 40 ${yOffset} T 160 ${yOffset} T 280 ${yOffset} T 400 ${yOffset}`}
              stroke={strokeColor}
              strokeWidth={idx === 1 ? "1" : "1.25"}
              strokeLinecap="round"
              style={{ opacity: baseOpacity }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: [0, 120],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      repeat: Infinity,
                      ease: "linear",
                      duration: duration + idx * 0.45,
                    }
              }
            />
          );
        })}
      </svg>
    </div>
  );
}
