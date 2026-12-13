import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { barberoContent as content, SQUARE_BOOKING_URL } from "@/i18n/info-pages";

const BarberoEnSeattle = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
                {content.title}
              </h1>
              <p className="font-sans text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                {content.intro}
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-8">
                {content.servicesHeading}
              </h2>
              <div className="border-t border-border divide-y divide-border">
                {content.services.map((service) => (
                  <div key={service.name} className="py-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground">
                      {service.name}
                    </h3>
                    <div className="flex gap-8 sm:gap-10">
                      <div>
                        <p className="font-sans text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-1">
                          {content.decemberLabel}
                        </p>
                        <p className="font-serif text-2xl text-primary">{service.december}</p>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-1">
                          {content.januaryLabel}
                        </p>
                        <p className="font-serif text-2xl text-primary">{service.january}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed mt-7">
                {content.servicesNote}
              </p>

              <div className="divider-subtle my-14 md:my-16" />

              <div className="grid md:grid-cols-2 gap-12 md:gap-16">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-foreground mb-5">
                    {content.privateHeading}
                  </h2>
                  <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
                    {content.privateText}
                  </p>
                </div>
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-foreground mb-5">
                    {content.locationHeading}
                  </h2>
                  <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                    {content.locationText}
                  </p>
                  <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
                    {content.hoursText}
                  </p>
                </div>
              </div>
            </motion.div>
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
            <p className="font-sans text-sm text-muted-foreground mt-7">
              {content.phoneLabel}: <a href="tel:+12063878049" className="text-primary hover:text-gold-light transition-colors">(206) 387-8049</a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default BarberoEnSeattle;
