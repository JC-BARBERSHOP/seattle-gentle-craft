import { useLanguage } from "@/i18n/language";

const WhatsIncludedBox = () => {
  const { copy } = useLanguage();

  return (
    <div className="mt-8 p-6 md:p-8 bg-background/80 border border-primary/25 text-left">
      <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary mb-3">
        {copy.services.includedHeading}
      </p>
      <div className="space-y-2.5 font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
        {copy.services.inclusions.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
};

export default WhatsIncludedBox;
