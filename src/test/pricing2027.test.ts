import { describe, it, expect } from "vitest";
import {
  SERVICES_2027,
  getPricingPhase,
  shouldShowPricingAnnouncement,
  is2027PricingActive,
} from "@/data/pricing2027";

describe("2027 pricing schedule (America/Los_Angeles)", () => {
  it("shows the announcement immediately on November 29, 2026 with current pricing", () => {
    const today = new Date("2026-11-29T20:22:00.000Z");
    expect(getPricingPhase(today)).toBe("announcement");
    expect(shouldShowPricingAnnouncement(today)).toBe(true);
    expect(is2027PricingActive(today)).toBe(false);
  });

  it("continues showing the announcement on Dec 1, 2026 midnight Seattle time", () => {
    const dec1Midnight = new Date("2026-12-01T08:00:00.000Z"); // Dec 1 00:00:00 PST
    expect(getPricingPhase(dec1Midnight)).toBe("announcement");
    expect(shouldShowPricingAnnouncement(dec1Midnight)).toBe(true);
    expect(is2027PricingActive(dec1Midnight)).toBe(false);
  });

  it("keeps announcement and current menu through Dec 31, 2026 23:59:59 Seattle time", () => {
    const endOf2026 = new Date("2027-01-01T07:59:59.000Z"); // Dec 31 23:59:59 PST
    expect(getPricingPhase(endOf2026)).toBe("announcement");
    expect(shouldShowPricingAnnouncement(endOf2026)).toBe(true);
    expect(is2027PricingActive(endOf2026)).toBe(false);
  });

  it("switches to 2027 pricing and retires announcement at Jan 1, 2027 midnight Seattle time", () => {
    const jan1Midnight = new Date("2027-01-01T08:00:00.000Z"); // Jan 1 00:00:00 PST
    expect(getPricingPhase(jan1Midnight)).toBe("active-2027");
    expect(shouldShowPricingAnnouncement(jan1Midnight)).toBe(false);
    expect(is2027PricingActive(jan1Midnight)).toBe(true);
  });
});

describe("2027 service menu", () => {
  it("lists all 10 services with exact durations and prices and no standalone eyebrow service", () => {
    expect(SERVICES_2027).toHaveLength(10);
    expect(SERVICES_2027.some((s) => /eyebrow/i.test(s.title))).toBe(false);
    expect(SERVICES_2027).toEqual([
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
    ]);
  });
});