"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Check,
  ChevronDown,
  Copy,
  MessageSquareShare,
  Trash2,
  Wind,
} from "lucide-react";
import {
  calculateQuote,
  EAST_LONDON_SUBURBS,
  JOB_TYPES,
  type JobTypeId,
} from "@/lib/pricing";
import { buildWhatsAppUrl, formatWhatsAppJobCard } from "@/lib/whatsapp";
import { AnimatedNumber } from "./AnimatedNumber";
import { AirflowWaveGraphic } from "./AirflowWaveGraphic";

interface AutoQuoteEngineProps {
  selectedJobType: JobTypeId;
  onJobTypeChange: (jobType: JobTypeId) => void;
}

const COMPACT_PRESETS = [
  { label: "Bedroom", sub: "14m²", sqm: 14 },
  { label: "Lounge", sub: "28m²", sqm: 28 },
  { label: "Open-Plan", sub: "48m²", sqm: 48 },
];

export function AutoQuoteEngine({
  selectedJobType,
  onJobTypeChange,
}: AutoQuoteEngineProps) {
  const [areaSqm, setAreaSqm] = useState<number>(28);
  const [customerName, setCustomerName] = useState<string>("");
  const [suburb, setSuburb] = useState<string>("Beacon Bay");
  const [enableReminders, setEnableReminders] = useState<boolean>(true);
  const [showMessagePreview, setShowMessagePreview] = useState<boolean>(false);
  const [photoFile, setPhotoFile] = useState<{
    name: string;
    previewUrl: string;
  } | null>(null);
  const [copiedCard, setCopiedCard] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const quote = calculateQuote(selectedJobType, areaSqm);

  const jobCardPayload = {
    customerName,
    suburb,
    quote,
    photoFileName: photoFile?.name ?? null,
    enableSixMonthReminders: enableReminders,
  };

  const formattedCardText = formatWhatsAppJobCard(jobCardPayload);
  const whatsappHref = buildWhatsAppUrl(jobCardPayload);

  const sliderProgressPercent = ((areaSqm - 10) / (60 - 10)) * 100;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setPhotoFile({ name: file.name, previewUrl });
  };

  const clearPhoto = () => {
    if (photoFile?.previewUrl) {
      URL.revokeObjectURL(photoFile.previewUrl);
    }
    setPhotoFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCopyJobCard = async () => {
    try {
      await navigator.clipboard.writeText(formattedCardText);
      setCopiedCard(true);
      setTimeout(() => setCopiedCard(false), 2200);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <section
      id="auto-quote"
      className="scroll-mt-20 border-y border-[#141413]/10 bg-[#ECE8DF] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        {/* Clean, Scannable Header */}
        <div className="mb-7 sm:mb-12 max-w-xl">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B87333]">
            60-Second Instant Quote
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
            Get your ballpark price &amp; book on WhatsApp.
          </h2>
          <p className="mt-1.5 text-sm text-[#5C5952] sm:text-base">
            Pick your service and room size—no waiting for a callback.
          </p>
        </div>

        {/* Streamlined Mobile-First Layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-7">
          {/* Left Form Card: 3 Simple Human Steps */}
          <div className="lg:col-span-7 space-y-6 rounded-3xl border border-[#141413]/10 bg-[#F6F4EF] p-4 sm:p-8 shadow-[0_14px_38px_rgba(20,20,19,0.05)]">
            {/* Mobile-Only Live Sticky-Feel Price Strip so users see live ZAR updates while adjusting */}
            <div className="flex items-center justify-between rounded-2xl bg-[#141413] px-4 py-3 text-[#F6F4EF] lg:hidden">
              <span className="text-xs text-[#F6F4EF]/70">
                {quote.jobType.label} • {quote.btuDisplay}
              </span>
              <span className="font-mono text-sm font-bold text-[#B87333]">
                <AnimatedNumber value={quote.minZar} prefix="R " />
                {" – "}
                <AnimatedNumber value={quote.maxZar} prefix="R " />
              </span>
            </div>

            {/* 1. Service Selection with Shared-Layout Sliding Pill */}
            <div>
              <label className="block text-sm font-semibold text-[#141413]">
                1. What do you need?
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {JOB_TYPES.map((jt) => {
                  const active = jt.id === selectedJobType;
                  return (
                    <motion.button
                      key={jt.id}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onJobTypeChange(jt.id)}
                      className={`relative min-h-[46px] cursor-pointer overflow-hidden rounded-xl border px-3 py-2.5 text-center text-xs sm:text-sm font-semibold transition-colors duration-150 ${
                        active
                          ? "border-[#141413] text-[#F6F4EF]"
                          : "border-[#141413]/12 bg-white/85 text-[#141413] hover:border-[#141413]/35"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="quote-active-service-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 bg-[#141413]"
                        />
                      )}
                      <span className="relative z-10">{jt.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* 2. Tactile Room-Size Slider + Subtle Airflow Motion Graphic */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="room-size-slider"
                  className="text-sm font-semibold text-[#141413]"
                >
                  2. Room size
                </label>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A7C9B]/12 px-3 py-1 font-mono text-xs font-semibold text-[#2E5973]">
                  <Wind className="h-3.5 w-3.5 text-[#4A7C9B]" />
                  {quote.btuDisplay}
                </span>
              </div>

              <div className="relative mt-2.5 overflow-hidden rounded-2xl border border-[#141413]/10 bg-white p-4 sm:p-5">
                {/* Ambient Laminar Airflow Wave Graphic */}
                <AirflowWaveGraphic
                  intensity={quote.airflowIntensity}
                  className="absolute inset-x-0 top-1 h-9 opacity-85"
                />

                <div className="relative z-10 flex items-baseline justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <AnimatedNumber
                      value={areaSqm}
                      formatThousands={false}
                      durationMs={120}
                      className="font-mono text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl"
                    />
                    <span className="font-mono text-sm text-[#5C5952]">m²</span>
                  </div>
                  <span className="text-xs font-medium text-[#5C5952] sm:text-sm">
                    {quote.shortRoomLabel}
                  </span>
                </div>

                <div className="relative z-10 mt-4 py-1">
                  <input
                    id="room-size-slider"
                    type="range"
                    min={10}
                    max={60}
                    step={1}
                    value={areaSqm}
                    aria-label="Room floor area in square metres"
                    onChange={(e) => setAreaSqm(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, #4A7C9B 0%, #4A7C9B ${sliderProgressPercent}%, rgba(20,20,19,0.12) ${sliderProgressPercent}%, rgba(20,20,19,0.12) 100%)`,
                    }}
                    className="btu-dial"
                  />
                </div>

                {/* Compact 3-Across Room Chips (Fits Single Row on Mobile) */}
                <div className="relative z-10 mt-3.5 grid grid-cols-3 gap-2">
                  {COMPACT_PRESETS.map((preset) => {
                    const isSelected =
                      (preset.sqm === 14 && areaSqm <= 18) ||
                      (preset.sqm === 28 && areaSqm >= 25 && areaSqm <= 35) ||
                      (preset.sqm === 48 && areaSqm >= 45);
                    return (
                      <motion.button
                        key={preset.label}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setAreaSqm(preset.sqm)}
                        className={`relative min-h-[42px] cursor-pointer overflow-hidden rounded-xl border py-2 px-2 text-center text-xs transition-colors ${
                          isSelected
                            ? "border-[#4A7C9B] font-semibold text-[#141413]"
                            : "border-[#141413]/10 bg-[#F6F4EF]/75 font-medium text-[#5C5952] hover:border-[#141413]/25"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="quote-active-preset-chip"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 bg-[#4A7C9B]/14"
                          />
                        )}
                        <span className="relative z-10 block leading-tight">
                          {preset.label}
                        </span>
                        <span className="relative z-10 block font-mono text-[10px] text-[#4A7C9B]">
                          {preset.sub}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Location & Optional Details (16px text-base on mobile prevents iOS zoom!) */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-[#141413]">
                3. Your details
              </label>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="suburb-select" className="sr-only">
                    East London Suburb
                  </label>
                  <select
                    id="suburb-select"
                    value={suburb}
                    onChange={(e) => setSuburb(e.target.value)}
                    className="min-h-[46px] w-full rounded-xl border border-[#141413]/15 bg-white px-3.5 py-2.5 text-base sm:text-sm font-medium text-[#141413] focus:border-[#B87333] focus:outline-none"
                  >
                    {EAST_LONDON_SUBURBS.map((s) => (
                      <option key={s} value={s}>
                        {s}, East London
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="customer-name" className="sr-only">
                    Your Name (optional)
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name (optional)"
                    className="min-h-[46px] w-full rounded-xl border border-[#141413]/15 bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#141413] placeholder:text-[#5C5952]/60 focus:border-[#B87333] focus:outline-none"
                  />
                </div>
              </div>

              {/* Quiet Single-Line Photo Attachment */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePhotoChange}
                  className="hidden"
                  id="wall-photo-input"
                />

                {!photoFile ? (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[42px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#141413]/20 bg-white/65 px-4 py-2 text-xs font-medium text-[#5C5952] transition-colors hover:border-[#B87333] hover:text-[#141413]"
                  >
                    <Camera className="h-3.5 w-3.5 text-[#B87333]" />
                    <span>Add wall or unit photo (optional)</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between rounded-xl border border-[#B87333]/35 bg-white px-3.5 py-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={photoFile.previewUrl}
                        alt="Selected wall or AC unit preview"
                        className="h-8 w-8 shrink-0 rounded-md object-cover border border-[#141413]/10"
                      />
                      <span className="truncate text-xs font-medium text-[#141413]">
                        {photoFile.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={clearPhoto}
                      aria-label="Remove attached photo"
                      className="cursor-pointer rounded-lg p-1.5 text-[#5C5952] hover:bg-[#ECE8DF] hover:text-[#141413]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Compact 6-Month Reminder Switch */}
              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#ECE8DF]/75 px-3.5 py-3">
                <span className="text-xs font-medium text-[#141413]">
                  Free 6-month filter clean reminder on WhatsApp
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enableReminders}
                  onClick={() => setEnableReminders((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ${
                    enableReminders ? "bg-[#B87333]" : "bg-[#141413]/25"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-[#F6F4EF] shadow transition-transform duration-200 ${
                      enableReminders ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Summary Card: Clean Rolling Price & One-Tap WhatsApp CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl border border-[#141413] bg-[#141413] p-5 sm:p-7 text-[#F6F4EF] shadow-[0_20px_50px_rgba(20,20,19,0.2)]">
            {/* Compact Selection Summary */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#F6F4EF]/70">
              <span className="font-medium text-[#F6F4EF]">
                {quote.jobType.label}
              </span>
              <span>•</span>
              <span>
                {quote.areaSqm} m² {quote.shortRoomLabel}
              </span>
              <span>•</span>
              <span className="font-mono text-[#8CC0DF]">
                {quote.btuDisplay}
              </span>
            </div>

            {/* Crisp Rolling ZAR Estimate */}
            <div className="mt-4">
              <div className="text-xs text-[#F6F4EF]/55">Estimated ballpark</div>
              <div className="mt-1 font-mono text-2xl font-bold tracking-tight text-[#F6F4EF] sm:text-4xl">
                <AnimatedNumber value={quote.minZar} prefix="R " />
                <span> – </span>
                <AnimatedNumber value={quote.maxZar} prefix="R " />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B87333]">
                {quote.jobType.vatNote}
              </p>
            </div>

            {/* Primary WhatsApp CTA — Immediately Actionable on Mobile */}
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#B87333] px-6 py-4 text-sm font-bold tracking-tight text-[#141413] shadow-[0_10px_26px_rgba(184,115,51,0.32)] transition-colors duration-200 hover:bg-[#D49150]"
            >
              <MessageSquareShare className="h-4 w-4" />
              <span>Send Quote to WhatsApp</span>
            </motion.a>

            <p className="mt-2.5 text-center text-xs text-[#F6F4EF]/55">
              Replies in ~30 mins • {suburb}, East London
            </p>

            {/* Optional Collapsible Job Card Preview (Zero Default Clutter) */}
            <div className="mt-5 border-t border-[#F6F4EF]/10 pt-3.5">
              <button
                type="button"
                onClick={() => setShowMessagePreview((prev) => !prev)}
                aria-expanded={showMessagePreview}
                className="flex min-h-[36px] w-full cursor-pointer items-center justify-between text-xs text-[#F6F4EF]/60 hover:text-[#F6F4EF]"
              >
                <span>Preview message sent to technician</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showMessagePreview ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {showMessagePreview && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 rounded-xl border border-[#F6F4EF]/10 bg-[#1D1D1B] p-3.5">
                      <div className="mb-2 flex justify-end">
                        <button
                          type="button"
                          onClick={handleCopyJobCard}
                          className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-[#B87333] hover:underline"
                        >
                          {copiedCard ? (
                            <>
                              <Check className="h-3 w-3" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy text
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[#F6F4EF]/80">
                        {formattedCardText}
                      </pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
