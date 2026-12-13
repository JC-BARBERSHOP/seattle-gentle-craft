import SeoPageLayout from "@/components/SeoPageLayout";
import { seoPages, type SeoPageSlug } from "@/data/seo-pages";
import { useLanguage } from "@/i18n/language";

const SeoContentPage = ({ slug }: { slug: SeoPageSlug }) => {
  const { language, copy } = useLanguage();
  const content = seoPages[slug][language];

  return (
    <SeoPageLayout title={content.title} subtitle={content.subtitle}>
      {content.sections.map((section, index) => (
        <div key={section.heading}>
          <h2 className={`font-serif text-3xl font-semibold text-foreground mb-6 ${index > 0 ? "mt-12" : ""}`}>
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="font-sans text-muted-foreground leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}
        </div>
      ))}

      <div className="divider-subtle my-12" />
      <div className="text-center">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary">
          {copy.seoLayout.signature}
        </p>
      </div>
    </SeoPageLayout>
  );
};

export default SeoContentPage;
