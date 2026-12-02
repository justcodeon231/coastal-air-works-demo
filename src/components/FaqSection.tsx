"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    index: "01",
    question: "How accurate is the 60-second ZAR ballpark quote?",
    answer:
      "For standard back-to-back residential split installations (up to 3m copper pipe run, stainless coastal brackets, and electrical isolator), over 90% of final invoices land squarely inside the displayed ZAR range. Long roof runs or multi-storey scaffolding are confirmed upfront during our 20-minute laser survey.",
  },
  {
    index: "02",
    question: "How do you protect outdoor condensers against East London salt air?",
    answer:
      "Standard mild-steel brackets rust within 18 months near Nahoon and Bonza Bay. We specify BlueFin / GoldenFin hydrophilic coated inverter coils, 304-grade stainless steel mounting brackets, and UV-stabilised trunking on every coastal installation.",
  },
  {
    index: "03",
    question: "How fast can you dispatch during January–February heatwaves?",
    answer:
      "Because our Auto-Quote portal structures your BTU size, suburb, and unit photo before a phone call even happens, our dispatch team skips phone-tag and confirms availability within 30 minutes during business hours.",
  },
  {
    index: "04",
    question: "Do installations retain full manufacturer compressor warranties?",
    answer:
      "Yes—up to 5–10 years depending on the inverter brand, backed by SANS 10142 electrical compliance and our optional 6-month WhatsApp service reminder programme that logs every required hygiene service.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#141413] py-14 sm:py-24 text-[#F6F4EF]">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B87333]">
            Technical FAQ
          </span>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:mt-2 sm:text-4xl">
            Clear answers before we step on site.
          </h2>
        </div>

        <div className="divide-y divide-[#F6F4EF]/12 border-y border-[#F6F4EF]/12">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.index} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 sm:gap-4 text-left"
                >
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#B87333]">
                      {faq.index}
                    </span>
                    <span className="text-[15px] leading-snug font-semibold text-[#F6F4EF] sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F6F4EF]/15 bg-[#1D1D1B] text-[#B87333]">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3.5 pl-7 sm:pt-4 sm:pl-9 text-sm leading-relaxed text-[#F6F4EF]/72 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
