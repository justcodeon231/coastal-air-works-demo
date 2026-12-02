export function Footer() {
  return (
    <footer className="border-t border-[#F6F4EF]/10 bg-[#141413] pt-10 pb-24 md:py-12 text-[#F6F4EF]">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-8">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F4EF]">
              Coastal Air Works — East London
            </div>
            <p className="mt-1.5 font-mono text-[11px] sm:text-xs text-[#F6F4EF]/55">
              Nahoon • Beacon Bay • Vincent • Stirling • Gonubie • Bunkers Hill
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6 font-mono text-xs text-[#F6F4EF]/65">
            <a href="#services" className="hover:text-[#B87333]">
              Services
            </a>
            <a href="#auto-quote" className="hover:text-[#B87333]">
              60s Auto-Quote
            </a>
            <a href="#top" className="hover:text-[#B87333]">
              Back to Top ↑
            </a>
          </div>
        </div>

        <div className="mt-7 sm:mt-8 flex flex-col justify-between gap-2 border-t border-[#F6F4EF]/10 pt-6 font-mono text-[11px] text-[#F6F4EF]/45 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Coastal Air Works (Fictional Demo
            Entity). All ZAR estimates incl. 15% VAT.
          </span>
          <span className="text-[#B87333]/85">
            LocalAI Systems Demo — Proprietary Architecture — Not For
            Distribution
          </span>
        </div>
      </div>
    </footer>
  );
}
