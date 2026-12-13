import { useLanguage, type Language } from "@/i18n/language";

interface LanguageToggleProps {
  variant?: "header" | "footer";
}

const LanguageToggle = ({ variant = "header" }: LanguageToggleProps) => {
  const { language, setLanguage } = useLanguage();
  const options: Language[] = ["en", "es"];

  return (
    <div
      className={`inline-flex items-center gap-1 font-sans uppercase leading-none ${
        variant === "header" ? "text-[9px] md:text-[11px]" : "text-xs tracking-[0.15em]"
      }`}
      role="group"
      aria-label={language === "en" ? "Language" : "Idioma"}
    >
      {options.map((option, index) => (
        <span key={option} className="inline-flex items-center gap-1">
          {index > 0 && <span className="text-primary/40" aria-hidden="true">|</span>}
          <button
            type="button"
            onClick={() => setLanguage(option)}
            aria-pressed={language === option}
            aria-label={
              language === "en"
                ? option === "en" ? "Switch to English" : "Switch to Spanish"
                : option === "en" ? "Cambiar a inglés" : "Cambiar a español"
            }
            className={`px-0.5 py-2 transition-colors duration-300 ${
              language === option
                ? "text-primary"
                : "text-muted-foreground hover:text-primary"
            }`}
          >
            {option.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
};

export default LanguageToggle;
