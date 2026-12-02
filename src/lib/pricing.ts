export type JobTypeId =
  | "new-install"
  | "service-clean"
  | "regas"
  | "emergency-repair";

export interface JobTypeOption {
  id: JobTypeId;
  label: string;
  shortDesc: string;
  vatNote: string;
}

export const JOB_TYPES: JobTypeOption[] = [
  {
    id: "new-install",
    label: "New Install",
    shortDesc: "Inverter split unit + coastal-grade brackets & piping",
    vatNote: "incl. VAT, Coastal Brackets & Standard Back-to-Back Install",
  },
  {
    id: "service-clean",
    label: "Service & Clean",
    shortDesc: "Deep coil chemical wash, drain flush & airflow check",
    vatNote: "incl. VAT, Coil Sanitisation & Pressure Audit",
  },
  {
    id: "regas",
    label: "Regas",
    shortDesc: "Nitrogen leak test + R32 / R410A refrigerant recharge",
    vatNote: "incl. VAT, Leak Detection & Full R32/R410A Charge",
  },
  {
    id: "emergency-repair",
    label: "Emergency Repair",
    shortDesc: "30-min callback priority fault-finding & component fix",
    vatNote: "incl. VAT, Priority Callout & On-Site Diagnostic",
  },
];

export const EAST_LONDON_SUBURBS = [
  "Beacon Bay",
  "Nahoon",
  "Vincent",
  "Stirling",
  "Gonubie",
  "Bunkers Hill",
  "Selborne",
  "Bonza Bay",
  "Berea",
  "Abbotsford",
] as const;

export type EastLondonSuburb = (typeof EAST_LONDON_SUBURBS)[number];

export interface RoomPreset {
  label: string;
  sublabel: string;
  areaSqm: number;
  btuBadge: string;
}

export const ROOM_PRESETS: RoomPreset[] = [
  {
    label: "Small Bedroom",
    sublabel: "12–18 m²",
    areaSqm: 14,
    btuBadge: "9,000 BTU",
  },
  {
    label: "Large Lounge",
    sublabel: "25–35 m²",
    areaSqm: 28,
    btuBadge: "18,000 BTU",
  },
  {
    label: "Open-Plan / Commercial",
    sublabel: "45+ m²",
    areaSqm: 48,
    btuBadge: "24,000+ BTU",
  },
];

export interface QuoteCalculation {
  jobType: JobTypeOption;
  areaSqm: number;
  btuCapacity: number;
  btuDisplay: string;
  unitDescription: string;
  roomCategory: string;
  shortRoomLabel: string;
  minZar: number;
  maxZar: number;
  ballparkZar: number;
  formattedRange: string;
  formattedBallpark: string;
  airflowIntensity: number; // 0.2 to 1.0 for UI visual feedback
}

interface TierSpec {
  minSqm: number;
  maxSqm: number;
  btuCapacity: number;
  btuDisplay: string;
  unitDescription: string;
  roomCategory: string;
  shortRoomLabel: string;
  pricing: Record<JobTypeId, { min: number; max: number; perSqmStep: number }>;
}

const BTU_TIERS: TierSpec[] = [
  {
    minSqm: 10,
    maxSqm: 18,
    btuCapacity: 9000,
    btuDisplay: "9,000 BTU",
    unitDescription: "9,000 BTU Mid-Wall Inverter Split",
    roomCategory: "Small Bedroom (12–18 m²)",
    shortRoomLabel: "Bedroom",
    pricing: {
      "new-install": { min: 11300, max: 14000, perSqmStep: 50 },
      "service-clean": { min: 850, max: 1150, perSqmStep: 10 },
      regas: { min: 1350, max: 1850, perSqmStep: 15 },
      "emergency-repair": { min: 1450, max: 2350, perSqmStep: 15 },
    },
  },
  {
    minSqm: 19,
    maxSqm: 24,
    btuCapacity: 12000,
    btuDisplay: "12,000 BTU",
    unitDescription: "12,000 BTU Mid-Wall Inverter Split",
    roomCategory: "Master Bedroom / Study (19–24 m²)",
    shortRoomLabel: "Master Bedroom",
    pricing: {
      "new-install": { min: 12200, max: 15100, perSqmStep: 60 },
      "service-clean": { min: 950, max: 1300, perSqmStep: 10 },
      regas: { min: 1500, max: 2050, perSqmStep: 15 },
      "emergency-repair": { min: 1550, max: 2550, perSqmStep: 20 },
    },
  },
  {
    minSqm: 25,
    maxSqm: 35,
    btuCapacity: 18000,
    btuDisplay: "18,000 BTU",
    unitDescription: "18,000 BTU Split Unit",
    roomCategory: "Large Lounge (25–35 m²)",
    shortRoomLabel: "Lounge",
    pricing: {
      "new-install": { min: 12600, max: 15400, perSqmStep: 75 },
      "service-clean": { min: 1050, max: 1450, perSqmStep: 15 },
      regas: { min: 1750, max: 2400, perSqmStep: 20 },
      "emergency-repair": { min: 1750, max: 2950, perSqmStep: 25 },
    },
  },
  {
    minSqm: 36,
    maxSqm: 44,
    btuCapacity: 24000,
    btuDisplay: "24,000 BTU",
    unitDescription: "24,000 BTU High-Output Split Unit",
    roomCategory: "Open Living & Dining (36–44 m²)",
    shortRoomLabel: "Open Living",
    pricing: {
      "new-install": { min: 18200, max: 22400, perSqmStep: 90 },
      "service-clean": { min: 1250, max: 1750, perSqmStep: 15 },
      regas: { min: 2100, max: 2900, perSqmStep: 25 },
      "emergency-repair": { min: 1950, max: 3400, perSqmStep: 25 },
    },
  },
  {
    minSqm: 45,
    maxSqm: 60,
    btuCapacity: 30000,
    btuDisplay: "24,000+ BTU",
    unitDescription: "24,000–36,000 BTU Commercial / Under-Ceiling Split",
    roomCategory: "Open-Plan / Commercial (45+ m²)",
    shortRoomLabel: "Commercial",
    pricing: {
      "new-install": { min: 22800, max: 29800, perSqmStep: 120 },
      "service-clean": { min: 1450, max: 2150, perSqmStep: 20 },
      regas: { min: 2450, max: 3550, perSqmStep: 30 },
      "emergency-repair": { min: 2250, max: 3950, perSqmStep: 30 },
    },
  },
];

export function formatZar(amount: number, withCents = false): string {
  const rounded = Math.round(amount / 50) * 50;
  const integerPart = rounded
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return withCents ? `R ${integerPart}.00` : `R ${integerPart}`;
}

export function calculateQuote(
  jobTypeId: JobTypeId,
  rawAreaSqm: number
): QuoteCalculation {
  const areaSqm = Math.min(60, Math.max(10, Math.round(rawAreaSqm)));
  const jobType =
    JOB_TYPES.find((j) => j.id === jobTypeId) ?? JOB_TYPES[0];

  const tier =
    BTU_TIERS.find((t) => areaSqm >= t.minSqm && areaSqm <= t.maxSqm) ??
    BTU_TIERS[BTU_TIERS.length - 1];

  const priceSpec = tier.pricing[jobType.id];
  const sqmDelta = Math.max(0, areaSqm - tier.minSqm);
  const offset = sqmDelta * priceSpec.perSqmStep;

  const minZar = Math.round((priceSpec.min + offset) / 50) * 50;
  const maxZar = Math.round((priceSpec.max + offset) / 50) * 50;
  const ballparkZar = Math.round(((minZar + maxZar) / 2) / 100) * 100;

  const airflowIntensity = Number(
    (0.25 + ((areaSqm - 10) / 50) * 0.75).toFixed(2)
  );

  return {
    jobType,
    areaSqm,
    btuCapacity: tier.btuCapacity,
    btuDisplay: tier.btuDisplay,
    unitDescription: tier.unitDescription,
    roomCategory: tier.roomCategory,
    shortRoomLabel: tier.shortRoomLabel,
    minZar,
    maxZar,
    ballparkZar,
    formattedRange: `${formatZar(minZar)} – ${formatZar(maxZar)}`,
    formattedBallpark: formatZar(ballparkZar, true),
    airflowIntensity,
  };
}
