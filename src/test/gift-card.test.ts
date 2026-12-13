import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { siteCopy } from "@/i18n/translations";

const read = (file: string) =>
  readFileSync(path.resolve(__dirname, "..", file), "utf8");

const GIFT_URL = "https://app.squareup.com/gift/ML28S32KYFAJC/order";

describe("Gift cards", () => {
  const section = read("components/GiftCardSection.tsx");

  it("links the buy button to the Square gift card page in a new tab", () => {
    expect(section).toContain(GIFT_URL);
    expect(section).toContain('target="_blank"');
    expect(section).toContain('rel="noopener noreferrer"');
  });

  it("bundles the e-gift card artwork as a local project asset", () => {
    expect(section).toContain('from "@/assets/joan-egift-card.webp"');
    expect(section).not.toContain("/__l5e/");
  });

  it("keeps the requested English heading and copy", () => {
    expect(siteCopy.en.gift.heading).toBe("Gift Cards Available");
    expect(siteCopy.en.gift.button).toBe("Buy a Gift Card");
    expect(siteCopy.en.gift.description).toContain("delivered instantly by text or email");
  });

  it("renders on the homepage and keeps the same footer purchase link", () => {
    expect(read("pages/Index.tsx")).toContain("<GiftCardSection />");
    expect(read("components/Footer.tsx")).toContain(GIFT_URL);
  });
});
