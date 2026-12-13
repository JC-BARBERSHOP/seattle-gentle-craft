import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider, LANGUAGE_STORAGE_KEY, useLanguage } from "@/i18n/language";
import { siteCopy } from "@/i18n/translations";
import { seoPages } from "@/data/seo-pages";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const roots: Root[] = [];

const LanguageProbe = () => {
  const { language, setLanguage, copy } = useLanguage();
  return (
    <div>
      <span data-testid="language">{language}</span>
      <span data-testid="heading">{copy.hero.title}</span>
      <button onClick={() => setLanguage("es")}>ES</button>
      <button onClick={() => setLanguage("en")}>EN</button>
    </div>
  );
};

const renderLanguage = (route = "/") => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  roots.push(root);
  act(() => root.render(
    <MemoryRouter initialEntries={[route]}>
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>
    </MemoryRouter>,
  ));
  return container;
};

const clickButton = (container: HTMLElement, text: string) => {
  const button = Array.from(container.querySelectorAll("button")).find((item) => item.textContent === text);
  if (!button) throw new Error(`Missing ${text} button`);
  act(() => button.dispatchEvent(new MouseEvent("click", { bubbles: true })));
};

beforeEach(() => {
  window.localStorage.clear();
  document.head.innerHTML = "";
});

afterEach(() => {
  while (roots.length) {
    const root = roots.pop();
    if (root) act(() => root.unmount());
  }
  document.body.innerHTML = "";
});

describe("sitewide language preference", () => {
  it("defaults to English and remembers Spanish across a remount", () => {
    const first = renderLanguage();
    expect(first.querySelector('[data-testid="language"]')?.textContent).toBe("en");
    expect(first.querySelector('[data-testid="heading"]')?.textContent).toBe("Seattle's Premier Barbershop");

    clickButton(first, "ES");
    expect(first.querySelector('[data-testid="heading"]')?.textContent).toBe("La barbería premium de Seattle");
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("es");
    expect(document.documentElement.lang).toBe("es");
    expect(document.title).toBe("Joan Cruz Barbershop | Barbería en Seattle");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toContain("Reserva tu cita hoy.");

    const second = renderLanguage("/mens-haircut-seattle");
    expect(second.querySelector('[data-testid="language"]')?.textContent).toBe("es");
    expect(document.title).toBe("Corte de cabello para hombre en Seattle | Joan Cruz");
  });

  it("uses the requested FAQ metadata in both languages", () => {
    const container = renderLanguage("/faq");
    expect(document.title).toBe("Barber FAQ Seattle | Appointments, Prices & Parking — Joan Cruz Barbershop");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toContain("appointments vs walk-ins");

    clickButton(container, "ES");
    expect(document.title).toBe("Preguntas frecuentes de barbería en Seattle | Joan Cruz Barbershop");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toContain("Reserva en línea.");
  });

  it("keeps the Spanish landing page metadata in Spanish for either toggle choice", () => {
    const container = renderLanguage("/barbero-en-seattle");
    expect(document.documentElement.lang).toBe("es");
    expect(document.title).toBe("Barbero en Seattle | Joan Cruz Barbershop — Pioneer Square");

    clickButton(container, "ES");
    expect(document.title).toBe("Barbero en Seattle | Joan Cruz Barbershop — Pioneer Square");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toContain("Se habla español.");
  });

  it("switches back to English and restores the original metadata", () => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, "es");
    const container = renderLanguage();
    clickButton(container, "EN");

    expect(container.querySelector('[data-testid="heading"]')?.textContent).toBe("Seattle's Premier Barbershop");
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe("Joan Cruz Barbershop | Seattle Barber Shop");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(
      "Premium men's grooming in Seattle specializing in precision haircuts, skin fades, and beard trims. Book your appointment today.",
    );
  });
});

describe("translation completeness and invariant business details", () => {
  it("translates all five service pages with four complete sections each", () => {
    Object.values(seoPages).forEach((page) => {
      expect(page.es.title).not.toBe(page.en.title);
      expect(page.es.sections).toHaveLength(4);
      page.es.sections.forEach((section) => {
        expect(section.heading.length).toBeGreaterThan(10);
        expect(section.paragraphs).toHaveLength(2);
        section.paragraphs.forEach((paragraph) => expect(paragraph.length).toBeGreaterThan(100));
      });
    });
  });

  it("keeps every price and all future menu entries aligned between languages", () => {
    expect(siteCopy.es.services.current).toHaveLength(6);
    expect(siteCopy.es.services.current.map((service) => service.price)).toEqual(
      siteCopy.en.services.current.map((service) => service.price),
    );
    expect(siteCopy.es.services.futureTitles).toHaveLength(10);
    expect(siteCopy.es.services.inclusions).toHaveLength(2);
    expect(siteCopy.es.why.reasons).toHaveLength(6);
  });
});
