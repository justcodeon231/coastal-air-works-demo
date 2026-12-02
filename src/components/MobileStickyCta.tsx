"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";

/**
 * Contextual thumb-zone action bar for mobile (< 768px).
 * Appears smoothly after scrolling past the Hero and auto-hides whenever
 * #auto-quote is visible on screen so it never overlaps the form.
 */
export function MobileStickyCta() {
  const [pastHero, setPastHero] = useState(false);
  const [quoteInView, setQuoteInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.85);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const quoteEl = document.getElementById("auto-quote");
    let observer: IntersectionObserver | null = null;
    if (quoteEl) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setQuoteInView(entry.isIntersecting);
        },
        { threshold: 0.08 }
      );
      observer.observe(quoteEl);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !quoteInView;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 inset-x-3.5 z-40 md:hidden pointer-events-none"
        >
          <div className="pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-2 rounded-full border border-[#F6F4EF]/15 bg-[#141413]/92 p-1.5 pl-4 text-[#F6F4EF] shadow-[0_16px_40px_rgba(20,20,19,0.38)] backdrop-blur-xl">
            <div className="min-w-0">
              <div className="truncate font-mono text-[10px] uppercase tracking-wider text-[#B87333]">
                60s Ballpark
              </div>
              <div className="truncate text-xs font-medium text-[#F6F4EF]/90">
                From R 850 • Installs R 11.5k+
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href="tel:+27437260194"
                aria-label="Call direct line"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F4EF]/15 bg-[#1D1D1B] text-[#F6F4EF] active:scale-95"
              >
                <Phone className="h-4 w-4 text-[#B87333]" />
              </a>
              <a
                href="#auto-quote"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#B87333] px-4 text-xs font-bold text-[#141413] active:scale-95"
              >
                <span>Get Quote</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
