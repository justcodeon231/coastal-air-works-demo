export function Footer() {
  return (
    <footer className="border-t border-[#F6F4EF]/10 bg-[#141413] py-12 text-[#F6F4EF]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F4EF]">
              Coastal Air Works — East London
            </div>
            <p className="mt-1.5 font-mono text-xs text-[#F6F4EF]/55">
              Nahoon • Beacon Bay • Vincent • Stirling • Gonubie • Bunkers Hill
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#F6F4EF]/65">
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

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#F6F4EF]/10 pt-6 font-mono text-[11px] text-[#F6F4EF]/45 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Coastal Air Works (Fictional Demo
            Entity). All ZAR estimates incl. 15% VAT.
          </span>
          <span className="text-[#B87333]/85">
            Engineered by LocalAI Systems — 60s HVAC Dispatch Architecture
          </span>
        </div>
      </div>
    </footer>
  );
}
