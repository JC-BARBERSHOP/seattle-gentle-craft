import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/i18n/language";
import { bookContent, BOOKING_URL, BOOK_GIFT_CARD_URL, BOOK_ADDRESS } from "@/i18n/book";

const Book = () => {
  const { language } = useLanguage();
  const content = bookContent[language];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <main className="bg-background pt-24 pb-12 md:pt-32 md:pb-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-4">
            {content.headline}
          </h1>
          <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
            {content.subline}
          </p>
          <a
            href={BOOKING_URL}
            className="inline-flex items-center justify-center w-full sm:w-auto font-sans text-sm tracking-[0.2em] uppercase px-10 py-5 bg-primary text-primary-foreground hover:bg-gold-light transition-colors duration-300"
          >
            {content.book}
          </a>
          <div className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed space-y-2 mt-6">
            <p>{BOOK_ADDRESS}</p>
            <p>{content.hours}</p>
            <a href="tel:+12063878049" className="inline-block text-primary hover:text-gold-light transition-colors">
              (206) 387-8049
            </a>
          </div>
          <ul className="mt-8 border-t border-border text-left font-sans text-sm md:text-base text-foreground">
            {content.services.map((service) => (
              <li key={service} className="py-3 border-b border-border">{service}</li>
            ))}
          </ul>
          <p className="mt-6 font-sans text-sm md:text-base text-primary leading-relaxed">
            {content.pricing}
          </p>
          <a
            href={BOOK_GIFT_CARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 font-sans text-sm text-primary border-b border-primary/40 pb-1 hover:text-gold-light transition-colors"
          >
            {content.gift}
          </a>
          <p className="mt-6 font-sans text-sm text-muted-foreground leading-relaxed">
            {content.cancellation}
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Book;
