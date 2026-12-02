"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Play, X, CheckCircle2, Gauge } from "lucide-react";

interface CraftsmanBannerProps {
  videoSrc?: string;
}

const WALKTHROUGH_STEPS = [
  "00:08 • Core-Drilled Concealed Pipework",
  "00:18 • 500-Micron Digital Vacuum Hold",
  "00:27 • Stainless Coastal Condenser Mounts",
];

export function CraftsmanBanner({ videoSrc }: CraftsmanBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left - 68);
    cursorY.set(e.clientY - rect.top - 68);
  };

  return (
    <section className="bg-[#F6F4EF] py-8 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div
          ref={containerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setIsModalOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsModalOpen(true);
            }
          }}
          aria-label="Watch 30-second Coastal Air Works installation walkthrough"
          className="group relative aspect-[4/5] sm:aspect-16/9 w-full overflow-hidden rounded-3xl border border-[#141413]/12 bg-[#141413] shadow-[0_24px_60px_rgba(20,20,19,0.14)] md:cursor-none"
        >
          {videoSrc ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/images/craftsman-banner.jpg"
              className="h-full w-full object-cover object-[56%_center] sm:object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          ) : (
            <img
              src="/images/craftsman-banner.jpg"
              alt="Coastal Air Works senior technician calibrating commercial condenser manifold"
              className="h-full w-full object-cover object-[56%_center] sm:object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}

          {/* Editorial Vignette Protecting Top Stamp & Bottom Caption */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/92 via-[#141413]/25 to-[#141413]/35 sm:from-[#141413]/85 sm:via-[#141413]/20 sm:to-transparent" />

          {/* Top Left Technical Stamp */}
          <div className="absolute top-4 left-4 sm:top-7 sm:left-7 inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/20 bg-[#141413]/70 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] text-[#F6F4EF] backdrop-blur-md">
            <Gauge className="h-3.5 w-3.5 shrink-0 text-[#B87333]" />
            <span className="sm:hidden">NITROGEN &amp; VACUUM VERIFIED</span>
            <span className="hidden sm:inline">
              FIELD PROTOCOL • NITROGEN &amp; MICRON VACUUM TESTED
            </span>
          </div>

          {/* Bottom Caption & Mobile Play Trigger */}
          <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#B87333]">
                Master Carpenter Discipline
              </p>
              <h3 className="mt-1.5 text-xl leading-snug font-semibold text-[#F6F4EF] sm:text-3xl">
                Zero exposed conduit. Brass-flared copper lines built for salt
                air.
              </h3>
            </div>

            {/* Mobile / Tablet Visible Trigger Pill */}
            <div className="inline-flex md:hidden items-center gap-2 self-start rounded-full bg-[#F6F4EF] px-4 py-2.5 font-mono text-xs font-semibold text-[#141413] shadow-lg active:scale-95">
              <Play className="h-3.5 w-3.5 fill-[#B87333] text-[#B87333]" />
              Watch 30s Walkthrough
            </div>
          </div>

          {/* Desktop Circular Magnetic Cursor Lock */}
          <motion.div
            aria-hidden="true"
            style={{ x: smoothX, y: smoothY }}
            animate={{
              scale: isHovered ? 1 : 0.6,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute top-0 left-0 hidden md:flex h-34 w-34 flex-col items-center justify-center rounded-full border border-[#F6F4EF]/40 bg-[#141413]/82 p-3 text-center shadow-2xl backdrop-blur-xl"
          >
            <Play className="mb-1.5 h-5 w-5 fill-[#B87333] text-[#B87333]" />
            <span className="font-mono text-[10px] font-semibold uppercase leading-tight tracking-wider text-[#F6F4EF]">
              Watch 30s
              <br />
              Walkthrough
            </span>
          </motion.div>
        </div>
      </div>

      {/* Interactive 30s Walkthrough Modal (Clean Below-Video Steps on Mobile) */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#F6F4EF]/15 bg-[#1D1D1B] text-[#F6F4EF] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#F6F4EF]/10 px-4 py-3.5 sm:px-6 sm:py-4">
                <span className="truncate font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#B87333]">
                  Coastal Air Works • 30s Standard
                </span>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="cursor-pointer rounded-full border border-[#F6F4EF]/15 p-1.5 text-[#F6F4EF]/80 hover:bg-[#F6F4EF]/10 hover:text-[#F6F4EF]"
                  aria-label="Close walkthrough modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-video w-full overflow-hidden bg-[#141413]">
                <img
                  src="/images/craftsman-banner.jpg"
                  alt="Technician manifold inspection"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#1D1D1B] via-transparent to-transparent" />
                <div className="hidden sm:grid sm:grid-cols-3 gap-3 absolute bottom-4 left-6 right-6">
                  {WALKTHROUGH_STEPS.map((step) => (
                    <div
                      key={step}
                      className="flex items-center gap-2 rounded-xl border border-[#F6F4EF]/12 bg-[#141413]/85 px-3 py-2.5 font-mono text-[11px] backdrop-blur-md"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B87333]" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Stacked Checkpoints Below Video (Zero Image Obstruction) */}
              <div className="space-y-2 p-4 sm:hidden">
                {WALKTHROUGH_STEPS.map((step) => (
                  <div
                    key={step}
                    className="flex items-center gap-2.5 rounded-xl border border-[#F6F4EF]/10 bg-[#141413] px-3.5 py-2.5 font-mono text-[11px]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B87333]" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
