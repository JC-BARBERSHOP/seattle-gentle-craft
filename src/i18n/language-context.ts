import { createContext } from "react";
import type { siteCopy } from "@/i18n/translations";

export type Language = "en" | "es";

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  copy: (typeof siteCopy)[Language];
}

// Kept in its own module so live edits to the provider file don't create a second context.
export const LanguageContext = createContext<LanguageContextValue | null>(null);
