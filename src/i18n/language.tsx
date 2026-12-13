import { useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { siteCopy } from "@/i18n/translations";

import { LanguageContext, type Language } from "@/i18n/language-context";

export type { Language };
export const LANGUAGE_STORAGE_KEY = "jc-language";


const ENGLISH_METADATA = {
  title: "Joan Cruz Barbershop | Seattle Barber Shop",
  description: "Premium men's grooming in Seattle specializing in precision haircuts, skin fades, and beard trims. Book your appointment today.",
};

const ENGLISH_METADATA_BY_PATH: Record<string, { title: string; description: string }> = {
  "/faq": {
    title: "Barber FAQ Seattle | Appointments, Prices & Parking — Joan Cruz Barbershop",
    description: "Answers from a master barber in Pioneer Square, Seattle: appointments vs walk-ins, prices, parking, how long a skin fade lasts, taper vs skin fade, and what to expect on your first visit. Book online.",
  },
  "/barbero-en-seattle": {
    title: "Barbero en Seattle | Joan Cruz Barbershop — Pioneer Square",
    description: "Barbero maestro en Pioneer Square, Seattle. Estudio privado, un cliente a la vez, 18 años de experiencia. Skin fades, cortes clásicos y barba. Reserva tu cita en línea. Se habla español.",
  },
};

const SPANISH_METADATA: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Joan Cruz Barbershop | Barbería en Seattle",
    description: "Cuidado masculino premium en Seattle, especializado en cortes de cabello de precisión, degradados y arreglo de barba. Reserva tu cita hoy.",
  },
  "/best-barber-seattle": {
    title: "El mejor barbero de Seattle | Joan Cruz Barbershop",
    description: "Descubre una experiencia de barbería premium y personalizada con Joan Cruz en Seattle, Washington.",
  },
  "/mens-haircut-seattle": {
    title: "Corte de cabello para hombre en Seattle | Joan Cruz",
    description: "Cortes de cabello para hombre realizados con precisión y dedicación en Joan Cruz Barbershop, Seattle.",
  },
  "/fade-haircut-seattle": {
    title: "Corte con degradado en Seattle | Joan Cruz Barbershop",
    description: "Degradados bajos, medios y altos ejecutados con precisión por Joan Cruz en Seattle.",
  },
  "/beard-trim-seattle": {
    title: "Arreglo de barba en Seattle | Joan Cruz Barbershop",
    description: "Servicios profesionales de arreglo, perfilado y cuidado de barba en Seattle, Washington.",
  },
  "/seattle-barbershop-near-me": {
    title: "Barbería cerca de ti en Seattle | Joan Cruz Barbershop",
    description: "Una barbería boutique en Seattle con servicio personalizado, cortes de precisión y cuidado experto de barba.",
  },
  "/2027-pricing": {
    title: "Precios de servicios para 2027 | Joan Cruz Barbershop",
    description: "Consulta el menú de servicios y precios de Joan Cruz Barbershop que entra en vigor el 1 de enero de 2027.",
  },
  "/faq": {
    title: "Preguntas frecuentes de barbería en Seattle | Joan Cruz Barbershop",
    description: "Respuestas de un barbero maestro en Pioneer Square, Seattle: citas, precios, estacionamiento, duración de un degradado, diferencias entre taper y degradado y qué esperar en tu primera visita. Reserva en línea.",
  },
  "/barbero-en-seattle": {
    title: "Barbero en Seattle | Joan Cruz Barbershop — Pioneer Square",
    description: "Barbero maestro en Pioneer Square, Seattle. Estudio privado, un cliente a la vez, 18 años de experiencia. Skin fades, cortes clásicos y barba. Reserva tu cita en línea. Se habla español.",
  },
};

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function getInitialLanguage(): Language {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // The selected language still works when storage is unavailable.
    }
  }, [language]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === LANGUAGE_STORAGE_KEY) {
        setLanguage(event.newValue === "es" ? "es" : "en");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const isSpanishOnlyPage = pathname === "/barbero-en-seattle";
    const metadata = isSpanishOnlyPage
      ? SPANISH_METADATA[pathname]
      : language === "es"
        ? SPANISH_METADATA[pathname] ?? SPANISH_METADATA["/"]
        : ENGLISH_METADATA_BY_PATH[pathname] ?? ENGLISH_METADATA;

    document.documentElement.lang = isSpanishOnlyPage ? "es" : language;
    document.title = metadata.title;
    setMeta("name", "description", metadata.description);
    setMeta("property", "og:title", metadata.title);
    setMeta("property", "og:description", metadata.description);
    setMeta("name", "twitter:title", metadata.title);
    setMeta("name", "twitter:description", metadata.description);
  }, [language, pathname]);

  const value = useMemo(
    () => ({ language, setLanguage, copy: siteCopy[language] }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
