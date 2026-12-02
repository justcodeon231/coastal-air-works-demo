"use client";

import { Phone, ArrowUpRight, MapPin } from "lucide-react";

export function FloatingNav() {
  return (
    <header className="fixed top-9 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-[#141413]/12 bg-[#F6F4EF]/82 px-3 py-2 shadow-[0_8px_32px_rgba(20,20,19,0.08)] backdrop-blur-xl"
      >
        {/* Left Utility Pills */}
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#141413]/10 bg-[#ECE8DF]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#141413]">
            <MapPin className="h-3 w-3 text-[#B87333]" />
            <span className="hidden sm:inline">East London, EC</span>
            <span className="sm:hidden">EL • EC</span>
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#4A7C9B]/25 bg-[#4A7C9B]/10 px-3 py-1 font-mono text-[11px] text-[#141413]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B87333] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B87333]" />
            </span>
            Peak Dispatch Open
          </span>
        </div>

        {/* Centered Micro Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2 px-2 text-center"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141413] transition-colors group-hover:text-[#B87333]">
            Coastal Air Works
          </span>
        </a>

        {/* Right Direct Line + Primary CTA */}
        <div className="flex items-center gap-1.5">
          <a
            href="tel:+27437260194"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[#141413]/15 bg-white/75 px-3.5 py-1.5 font-mono text-xs font-medium text-[#141413] transition-colors hover:border-[#141413]/35"
          >
            <Phone className="h-3.5 w-3.5 text-[#B87333]" />
            043 726 0194
          </a>
          <a
            href="#auto-quote"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-1.5 text-xs font-semibold tracking-tight text-[#F6F4EF] transition-all duration-200 hover:bg-[#B87333] hover:text-[#141413]"
          >
            <span>Instant Estimate</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>
    </header>
  );
}
