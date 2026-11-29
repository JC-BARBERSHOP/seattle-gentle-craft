export interface Service2027 {
  title: string;
  duration: string;
  price: string;
}

export const SERVICES_2027: Service2027[] = [
  { title: "Men’s Haircut", duration: "45 min", price: "$75" },
  { title: "Skin Fade Haircut", duration: "45 min", price: "$75" },
  { title: "Classic Scissor Haircut", duration: "45 min", price: "$80" },
  { title: "Haircut & Beard Trim", duration: "60 min", price: "$95" },
  { title: "Traditional Scissor Haircut & Beard Trim", duration: "75 min", price: "$100" },
  { title: "Beard Trim & Sculpting", duration: "30 min", price: "$45" },
  { title: "Classic Hot Towel Head Shave", duration: "45 min", price: "$70" },
  { title: "Classic Straight Razor Shave", duration: "45 min", price: "$75" },
  { title: "Haircut & Classic Straight Razor Shave", duration: "90 min", price: "$130" },
  { title: "Kids Haircut (Under 10)", duration: "45 min", price: "$60" },
];

export const PRICING_2027_INCLUSIONS = [
  "Every haircut starts with a consultation and includes a hair wash and styling after the cut.",
  "Eyebrow trimming is included upon request with the Men’s Haircut and Classic Scissor Haircut.",
] as const;

// America/Los_Angeles is PST (UTC-8) on both Dec 1, 2026 and Jan 1, 2027.
export const ANNOUNCEMENT_START_UTC = Date.UTC(2026, 11, 1, 8, 0, 0);
export const PRICING_2027_START_UTC = Date.UTC(2027, 0, 1, 8, 0, 0);

export type PricingPhase = "pre-announcement" | "announcement" | "active-2027";

export function getPricingPhase(now: Date = new Date()): PricingPhase {
  const ts = now.getTime();
  if (ts >= PRICING_2027_START_UTC) return "active-2027";
  if (ts >= ANNOUNCEMENT_START_UTC) return "announcement";
  return "pre-announcement";
}

export function shouldShowPricingAnnouncement(now: Date = new Date()): boolean {
  return getPricingPhase(now) === "announcement";
}

export function is2027PricingActive(now: Date = new Date()): boolean {
  return getPricingPhase(now) === "active-2027";
}