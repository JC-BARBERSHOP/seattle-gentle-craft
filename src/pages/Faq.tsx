import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/i18n/language";
import { faqContent, SQUARE_BOOKING_URL } from "@/i18n/info-pages";

const FAQ_SCHEMA_ID = "faq-page-schema";
const LINK_PATTERN = /(https:\/\/joancruzbarbershop\.square\.site|\(206\) 387-8049)/g;

const LinkifiedText = ({ text }: { text: string }) => (
  <>
    {text.split(LINK_PATTERN).map((part, index) => {
      if (part === SQUARE_BOOKING_URL) {
        return (
          <a key={index} href={SQUARE_BOOKING_URL} className="text-primary hover:text-gold-light transition-colors break-words">
            {part}
          </a>
        );
      }
      if (part === "(206) 387-8049") {
        return (
          <a key={index} href="tel:+12063878049" className="text-primary hover:text-gold-light transition-colors whitespace-nowrap">
            {part}
          </a>
        );
      }
      return part;
    })}
  </>
);

const AnswerText = ({ answer }: { answer: string }) => {
  const paragraphs = answer.split("\n\n");

  if (paragraphs.length === 1) {
    return (
      <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
        <LinkifiedText text={answer} />
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className={
            index === 0
              ? "font-sans text-sm md:text-base font-medium text-foreground leading-relaxed"
              : "font-sans text-sm md:text-base text-muted-foreground leading-relaxed"
          }
        >
          {paragraph.split("\n").map((line, lineIndex) => (
            <span key={lineIndex} className={line.startsWith("— ") ? "italic" : undefined}>
              {lineIndex > 0 && <br />}
              <LinkifiedText text={line} />
            </span>
          ))}
        </p>
      ))}
    </div>
  );
};

const Faq = () => {
  const { language } = useLanguage();
  const content = faqContent[language];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.getElementById(FAQ_SCHEMA_ID)?.remove();
    const script = document.createElement("script");
    script.id = FAQ_SCHEMA_ID;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${item.answer}${item.bookingLabel ? ` ${item.bookingLabel}: ${SQUARE_BOOKING_URL}` : ""}`,
        },
      })),
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [content]);

  return (
    <>
      <Header />
      <main className="bg-background">
        <section className="pt-32 pb-16 md:pb-20 px-6 md:px-12 bg-secondary border-b border-border">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="font-sans text-xs tracking-[0.35em] uppercase text-primary mb-4">
                {content.eyebrow}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 leading-tight">
                {content.heading}
              </h1>
              <p className="font-sans text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                {content.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="max-w-3xl mx-auto border-t border-border">
            {content.items.map((item, index) => (
              <motion.article
                key={item.question}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.24) }}
                className="py-7 md:py-8 border-b border-border"
              >
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground leading-snug mb-4">
                  {item.question}
                </h2>
                <AnswerText answer={item.answer} />
                {item.bookingLabel && (
                  <a
                    href={SQUARE_BOOKING_URL}
                    className="inline-block mt-4 font-sans text-xs tracking-[0.18em] uppercase text-primary hover:text-gold-light transition-colors border-b border-primary/40 pb-1"
                  >
                    {item.bookingLabel} →
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-padding bg-secondary text-center border-t border-border">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-5">
              {content.ctaHeading}
            </h2>
            <p className="font-sans text-muted-foreground mb-8">{content.ctaText}</p>
            <a
              href={SQUARE_BOOKING_URL}
              className="inline-block font-sans text-xs tracking-[0.2em] uppercase px-10 py-4 bg-primary text-primary-foreground hover:bg-gold-light transition-colors duration-300"
            >
              {content.ctaButton}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Faq;
