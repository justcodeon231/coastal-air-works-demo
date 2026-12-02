import { ArrowUpRight } from "lucide-react";

export function ClosingCta() {
  return (
    <section className="bg-[#141413] py-10 sm:py-20 text-[#F6F4EF]">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="relative flex min-h-[450px] sm:min-h-[480px] items-end overflow-hidden rounded-3xl border border-[#F6F4EF]/15">
          {/* AST-07 Atmospheric Dusk Bedroom Backdrop */}
          <img
            src="/images/closing-cta.jpg"
            alt="Calm modern bedroom at dusk cooled by wall-mounted inverter air conditioner"
            className="absolute inset-0 h-full w-full object-cover object-[65%_top] sm:object-center"
          />

          {/* Bottom-Up Scrim on Mobile so Upper AC Glow Shines; Diagonal Editorial Scrim on sm+ */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/82 via-[55%] to-transparent sm:bg-gradient-to-tr sm:from-[#141413] sm:via-[#141413]/72 sm:to-transparent" />

          <div className="relative z-10 w-full max-w-2xl p-6 sm:p-12">
            <span className="inline-block rounded-full border border-[#B87333]/50 bg-[#141413]/75 px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#B87333] backdrop-blur-md">
              Beat the January Heatwave Queue
            </span>

            <h2 className="mt-3.5 sm:mt-4 text-2xl leading-tight font-semibold tracking-tight text-[#F6F4EF] sm:text-5xl">
              Sleep in cool, quiet coastal comfort tonight.
            </h2>

            <p className="mt-2.5 sm:mt-3 max-w-lg text-sm leading-relaxed text-[#F6F4EF]/80 sm:text-base">
              Lock in your room BTU calculation and dispatch your job card in 60
              seconds—before summer installation slots fill up.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#auto-quote"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#B87333] px-7 py-3.5 sm:py-4 text-sm font-bold text-[#141413] transition-all hover:bg-[#D49150] active:scale-[0.98]"
              >
                <span>Launch 60-Second Auto-Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+27437260194"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#F6F4EF]/25 bg-[#141413]/75 px-6 py-3.5 sm:py-4 font-mono text-xs font-medium text-[#F6F4EF] backdrop-blur-md hover:border-[#F6F4EF]/60 active:scale-[0.98]"
              >
                Direct Line • 043 726 0194
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
