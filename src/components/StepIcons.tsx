"use client";

import { motion } from "framer-motion";

interface StepIconProps {
  step: number;
  active: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * AST-10: Hardware-level inline 1.5px stroke vector micro-icons
 * strictly rendered in #141413 and #B87333 with subtle stroke-draw & pivot physics.
 */
export function StepMicroIcon({ step, active }: StepIconProps) {
  const primaryStroke = "#141413";
  const accentStroke = "#B87333";

  switch (step) {
    case 1:
      // 01: BTU Thermostat Dial with animated gauge arc & needle
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="13"
            stroke={primaryStroke}
            strokeWidth="1.5"
          />
          <motion.path
            d="M11 23.5A9 9 0 1 1 25 23.5"
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: active ? 1 : 0.45 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          />
          <motion.line
            x1="18"
            y1="18"
            initial={false}
            animate={{
              x2: active ? 23.5 : 18.5,
              y2: active ? 12.5 : 10.5,
            }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="2" fill={primaryStroke} />
        </svg>
      );

    case 2:
      // 02: WhatsApp Dispatch Signal / Job Card with check draw-in
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="7"
            y="6"
            width="22"
            height="24"
            rx="3"
            stroke={primaryStroke}
            strokeWidth="1.5"
          />
          <motion.line
            x1="12"
            y1="12"
            x2="24"
            y2="12"
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: active ? 1 : 0.55 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          />
          <line
            x1="12"
            y1="17"
            x2="21"
            y2="17"
            stroke={primaryStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.path
            d="M14 23l2.5 2.5L22 20"
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{
              pathLength: active ? 1 : 0.3,
              opacity: active ? 1 : 0.55,
            }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          />
        </svg>
      );

    case 3:
      // 03: Architectural Laser / Wall Alignment Survey
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 12h24v8H6z"
            stroke={primaryStroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <motion.line
            x1="10"
            y1="16"
            x2="26"
            y2="16"
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: active ? 1 : 0.4 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          />
          <motion.path
            d="M12 24l-2 5M18 24v6M24 24l2 5"
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={false}
            animate={{
              y: active ? 1.5 : 0,
              opacity: active ? 1 : 0.5,
            }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          />
        </svg>
      );

    case 4:
      // 04: Precision Flared Copper Manifold & Vacuum
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="15"
            r="8"
            stroke={primaryStroke}
            strokeWidth="1.5"
          />
          <motion.line
            x1="18"
            y1="15"
            initial={false}
            animate={{
              x2: active ? 22 : 18,
              y2: active ? 11.5 : 10,
            }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.path
            d="M10 27h16M14 23v4M22 23v4"
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: active ? 1 : 0.5 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          />
        </svg>
      );

    default:
      // 05: 6-Month Recurring Care Shield
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 6l10 4v7.5c0 6.5-4.3 10.8-10 12.5-5.7-1.7-10-6-10-12.5V10l10-4z"
            stroke={primaryStroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <motion.path
            d="M14 18.2l2.7 2.8 5.5-5.5"
            stroke={accentStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{
              pathLength: active ? 1 : 0.35,
              opacity: active ? 1 : 0.55,
            }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
          />
        </svg>
      );
  }
}
