import { describe, expect, it } from "vitest";
import { barberoContent, faqContent, SQUARE_BOOKING_URL } from "@/i18n/info-pages";
import { siteCopy } from "@/i18n/translations";

describe("FAQ and Spanish landing page content", () => {
  it("provides ten matching questions and answers in English and Spanish", () => {
    expect(faqContent.en.items).toHaveLength(11);
    expect(faqContent.es.items).toHaveLength(11);
    faqContent.es.items.forEach((item, index) => {
      if (index !== 5) expect(item.question).not.toBe(faqContent.en.items[index].question);
      expect(item.answer).not.toBe(faqContent.en.items[index].answer);
      expect(item.answer.length).toBeGreaterThan(80);
    });
  });

  it("adds the cancellation policy Q&A in both languages with the exact wording", () => {
    expect(faqContent.en.items[10].question).toBe("What is your cancellation policy?");
    expect(faqContent.en.items[10].answer).toBe(
      "Cancellation Policy\n\nLife happens — I get it. If you need to cancel or reschedule, please do so at least 3 hours before your appointment so I can offer the chair to someone on the waitlist.\n\nThis is a private one-on-one studio: when you book, that time is reserved only for you, and late cancellations or no-shows leave an empty chair I can't fill.\n\nNo deposit required — just respect for each other's time. Repeat late cancellations may require a deposit to book future appointments. Thank you for understanding.\n— Joan",
    );

    expect(faqContent.es.items[10].question).toBe("¿Cuál es su política de cancelación?");
    expect(faqContent.es.items[10].answer).toBe(
      "Política de cancelación\n\nLa vida pasa — lo entiendo. Si necesita cancelar o reprogramar, hágalo al menos 3 horas antes de su cita para que pueda ofrecer el sillón a alguien en la lista de espera.\n\nEste es un estudio privado uno a uno: cuando reserva, ese tiempo está reservado solo para usted, y las cancelaciones tardías o no presentarse dejan un sillón vacío que no puedo llenar.\n\nNo se requiere depósito — solo respeto por el tiempo de cada uno. Las cancelaciones tardías repetidas pueden requerir un depósito para reservar futuras citas. Gracias por su comprensión.\n— Joan",
    );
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
