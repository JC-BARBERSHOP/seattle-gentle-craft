import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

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

  it("shows the requested heading and copy", () => {
    expect(section).toContain("Gift Cards Available");
    expect(section).toContain("Buy a Gift Card");
    expect(section).toContain(
      "delivered instantly\n            by text or email — perfect for birthdays, holidays, and the man who has\n            everything.",
    );
  });

  it("renders on the homepage and in the footer", () => {
    expect(read("pages/Index.tsx")).toContain("<GiftCardSection />");
    expect(read("components/Footer.tsx")).toContain(GIFT_URL);
  });
});
