import type { QuoteCalculation } from "./pricing";

export interface JobCardInput {
  customerName: string;
  suburb: string;
  quote: QuoteCalculation;
  photoFileName?: string | null;
  enableSixMonthReminders: boolean;
  whatsappNumber?: string;
}

const DEFAULT_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "27820000000";

export function formatWhatsAppJobCard(input: JobCardInput): string {
  const cleanName = input.customerName.trim() || "Homeowner (Quick Quote)";
  const suburbLine = `${input.suburb.trim() || "Beacon Bay"}, East London`;
  const photoLine = input.photoFileName
    ? `Attached in chat (${input.photoFileName})`
    : "None attached (on-site check)";
  const reminderLine = input.enableSixMonthReminders
    ? "OPTED IN (6-Month Filter & Service Alerts)"
    : "Not selected";

  return [
    "*NEW AUTOMATED HVAC INQUIRY — COASTAL AIR WORKS*",
    "--------------------------------------------------",
    `• Customer: ${cleanName}`,
    `• Suburb: ${suburbLine}`,
    `• Service Type: ${input.quote.jobType.label}`,
    `• Room Size: ${input.quote.areaSqm}m² (${input.quote.shortRoomLabel})`,
    `• Rec. Capacity: ${input.quote.unitDescription}`,
    `• Ballpark Quote: ${input.quote.formattedBallpark} (${input.quote.formattedRange})`,
    `• Wall Photo: ${photoLine}`,
    `• Maintenance Plan: ${reminderLine}`,
    "--------------------------------------------------",
    "Dispatch status: PENDING TECHNICIAN CONFIRMATION",
  ].join("\n");
}

export function buildWhatsAppUrl(input: JobCardInput): string {
  const rawPhone = (input.whatsappNumber || DEFAULT_WHATSAPP_NUMBER).replace(
    /[^\d]/g,
    ""
  );
  const message = formatWhatsAppJobCard(input);
  return `https://wa.me/${rawPhone}?text=${encodeURIComponent(message)}`;
}
