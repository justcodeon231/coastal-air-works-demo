import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateQuote, JOB_TYPES } from "../pricing.ts";
import { buildWhatsAppUrl, formatWhatsAppJobCard } from "../whatsapp.ts";

describe("60-Second HVAC Auto-Quote Engine — BTU & ZAR Pricing", () => {
  it("recommends 9,000 BTU for Small Bedroom (12–18 m²)", () => {
    const q = calculateQuote("new-install", 14);
    assert.equal(q.btuDisplay, "9,000 BTU");
    assert.equal(q.shortRoomLabel, "Bedroom");
    assert.ok(q.minZar >= 11000 && q.maxZar <= 15000);
  });

  it("recommends 18,000 BTU for Large Lounge (25–35 m²)", () => {
    const q = calculateQuote("new-install", 28);
    assert.equal(q.btuDisplay, "18,000 BTU");
    assert.equal(q.shortRoomLabel, "Lounge");
    assert.ok(q.ballparkZar >= 13000 && q.ballparkZar <= 15500);
  });

  it("recommends 24,000+ BTU for Open-Plan / Commercial (45+ m²)", () => {
    const q = calculateQuote("new-install", 50);
    assert.equal(q.btuDisplay, "24,000+ BTU");
    assert.equal(q.shortRoomLabel, "Commercial");
    assert.ok(q.minZar >= 22000);
  });

  it("calculates distinct positive ZAR ranges across all 4 job types", () => {
    for (const jt of JOB_TYPES) {
      const q = calculateQuote(jt.id, 28);
      assert.ok(q.minZar > 0, `${jt.id} minZar > 0`);
      assert.ok(q.maxZar > q.minZar, `${jt.id} maxZar > minZar`);
      assert.match(q.formattedRange, /^R [\d,]+ – R [\d,]+$/);
    }
  });
});

describe("WhatsApp Job Card Dispatch Formatter", () => {
  it("formats the structured Coastal Air Works job card and wa.me URL", () => {
    const quote = calculateQuote("new-install", 28);
    const card = formatWhatsAppJobCard({
      customerName: "Daniel Mokoena",
      suburb: "Beacon Bay",
      quote,
      photoFileName: "lounge-wall.jpg",
      enableSixMonthReminders: true,
      whatsappNumber: "27821234567",
    });

    assert.ok(card.includes("*NEW AUTOMATED HVAC INQUIRY — COASTAL AIR WORKS*"));
    assert.ok(card.includes("• Customer: Daniel Mokoena"));
    assert.ok(card.includes("• Suburb: Beacon Bay, East London"));
    assert.ok(card.includes("• Room Size: 28m² (Lounge)"));
    assert.ok(card.includes("18,000 BTU Split Unit"));
    assert.ok(card.includes("lounge-wall.jpg"));
    assert.ok(card.includes("OPTED IN"));

    const url = buildWhatsAppUrl({
      customerName: "Daniel Mokoena",
      suburb: "Beacon Bay",
      quote,
      photoFileName: "lounge-wall.jpg",
      enableSixMonthReminders: true,
      whatsappNumber: "+27 82 123 4567",
    });

    assert.ok(url.startsWith("https://wa.me/27821234567?text="));
  });
});
