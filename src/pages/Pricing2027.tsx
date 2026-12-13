import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsIncludedBox from "@/components/WhatsIncludedBox";
import { SERVICES_2027 } from "@/data/pricing2027";
import { motion } from "framer-motion";
import { Link, Navigate } from "react-router-dom";
import { use2027PricingActive } from "@/hooks/use-pricing2027";
import { useLanguage } from "@/i18n/language";

const Pricing2027 = () => {
  const active = use2027PricingActive();
  const { copy } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (active) return <Navigate to="/#services" replace />;

  return (
    <>
      <Header />
      <main className="bg-background">
        <section className="pt-36 md:pt-40 pb-14 md:pb-16 px-6 md:px-12 bg-secondary border-b border-border">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="font-sans text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Joan Cruz Barbershop
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-4 leading-tight">
                {copy.pricing.heading}
              </h1>
              <p className="font-sans text-base md:text-lg text-muted-foreground">
                {copy.pricing.effective}
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-6 md:px-12 bg-background">
          <div className="max-w-3xl mx-auto">
            <article
              aria-labelledby="note-from-joan"
              className="mb-12 md:mb-16 text-left border-l border-primary/40 pl-5 md:pl-8"
            >
              <h2
                id="note-from-joan"
                className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-5"
              >
                {copy.pricing.noteHeading}
              </h2>
              <div className="space-y-4 font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
                {copy.pricing.note.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="font-serif text-lg md:text-xl italic text-primary pt-1">— Joan</p>
              </div>
            </article>

            <div className="divide-y divide-border border-t border-b border-border">
              {SERVICES_2027.map((service, index) => (
                <div
                  key={service.title}
                  className="py-5 md:py-6 flex items-baseline justify-between gap-4"
                >
                  <div className="min-w-0">
                    <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground leading-snug">
                      {copy.services.futureTitles[index]}
                    </h2>
                    <p className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">
                      {service.duration}
                    </p>
                  </div>
                  <span className="font-serif text-2xl md:text-3xl font-semibold text-primary shrink-0">
                    {service.price}
                  </span>
                </div>
              ))}
            </div>

            <WhatsIncludedBox />

            <div className="mt-12 text-center">
              <Link
                to="/book"
                className="inline-block font-sans text-xs tracking-[0.2em] uppercase px-10 py-4 bg-primary text-primary-foreground hover:bg-gold-light transition-colors duration-300"
              >
                {copy.pricing.book}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Pricing2027;
