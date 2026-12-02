export function IpWatermarkPill() {
  return (
    <div
      aria-label="Proprietary Demo Notice"
      className="hidden sm:block fixed top-2 right-3 z-50 max-w-[calc(100vw-1.5rem)] truncate select-none pointer-events-auto rounded-full border border-[#141413]/15 bg-[#F6F4EF]/80 px-3 py-0.5 font-mono text-[10px] tracking-tight text-[#141413] opacity-50 backdrop-blur-md transition-opacity duration-200 hover:opacity-90"
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B87333] mr-1.5 align-middle" />
      LocalAI Systems Demo — Proprietary Architecture — Not For Distribution
    </div>
  );
}
