import { describe, expect, it } from "vitest";
import { barberoContent, faqContent, SQUARE_BOOKING_URL } from "@/i18n/info-pages";
import { siteCopy } from "@/i18n/translations";

describe("FAQ and Spanish landing page content", () => {
  it("provides ten matching questions and answers in English and Spanish", () => {
    expect(faqContent.en.items).toHaveLength(10);
    expect(faqContent.es.items).toHaveLength(10);
    faqContent.es.items.forEach((item, index) => {
      if (index !== 5) expect(item.question).not.toBe(faqContent.en.items[index].question);
      expect(item.answer).not.toBe(faqContent.en.items[index].answer);
      expect(item.answer.length).toBeGreaterThan(80);
    });
  });

  it("keeps the December 2026 and January 2027 haircut and beard prices exact", () => {
    expect(faqContent.en.items[2].answer).toContain("$60, Scissor Cut $70, Haircut & Beard $80, Beard Trim & Sculpting $35");
    expect(faqContent.en.items[2].answer).toContain("$75 / $80 / $95 / $45");
    expect(faqContent.en.items[7].answer).toContain("$35 in December 2026 / $45 from January 1, 2027");
    expect(barberoContent.services).toEqual([
      { name: "Corte de cabello / Skin Fade", december: "$60", january: "$75" },
      { name: "Corte clásico a tijera", december: "$70", january: "$80" },
      { name: "Corte y barba", december: "$80", january: "$95" },
      { name: "Arreglo y diseño de barba", december: "$35", january: "$45" },
    ]);
  });

  it("uses the current Square address and preserves business details across languages", () => {
    expect(SQUARE_BOOKING_URL).toBe("https://joancruzbarbershop.square.site");
    expect(faqContent.en.items[9].answer).toContain("(206) 387-8049");
    expect(faqContent.es.items[9].answer).toContain("(206) 387-8049");
    expect(faqContent.en.items[1].answer).toContain("816 1st Ave, Suite #1");
    expect(faqContent.es.items[1].answer).toContain("816 1st Ave, Suite #1");
  });

  it("adds both new pages to the footer in each language", () => {
    for (const language of [siteCopy.en, siteCopy.es]) {
      expect(language.footer.serviceLinks).toContainEqual({ label: "FAQ", to: "/faq" });
      expect(language.footer.serviceLinks).toContainEqual({ label: "Barbero en Seattle", to: "/barbero-en-seattle" });
    }
  });
});
