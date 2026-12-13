import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import WhatsIncludedBox from "@/components/WhatsIncludedBox";
import { SERVICES_2027 } from "@/data/pricing2027";
import { use2027PricingActive } from "@/hooks/use-pricing2027";
import { useLanguage } from "@/i18n/language";

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const use2027Menu = use2027PricingActive();
  const { copy } = useLanguage();

  return (
    <section id="services" className="section-padding bg-secondary" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20">
          
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-primary mb-4">
            {copy.services.eyebrow}
          </p>
          <h2 className="font-serif md:text-5xl lg:text-6xl font-semibold text-foreground text-4xl">
            {copy.services.heading}
          </h2>
          {!use2027Menu && (
            <p className="mt-6 font-sans text-sm text-muted-foreground leading-relaxed">
              <span className="block">{copy.services.announcement}</span>
              <Link
                to="/2027-pricing"
                className="inline-block mt-2 text-primary underline underline-offset-4 hover:text-gold-light transition-colors"
              >
                {copy.services.announcementLink}
              </Link>
            </p>
          )}
        </motion.div>

        {use2027Menu ? (
          <div className="max-w-3xl mx-auto">
            <div className="divide-y divide-border border-t border-b border-border bg-background/60 px-6 md:px-10">
              {SERVICES_2027.map((service, index) => (
                <div
                  key={service.title}
                  className="py-5 md:py-6 flex items-baseline justify-between gap-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground leading-snug">
                      {copy.services.futureTitles[index]}
                    </h3>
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
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {copy.services.current.map((service, i) =>
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group p-8 md:p-10 bg-background border border-border hover:border-primary/30 transition-all duration-500">
              
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="font-sans text-xs tracking-wider uppercase text-primary mt-1">
                      {service.location}
                    </p>
                  </div>
                  <span className="font-serif text-2xl font-semibold text-primary">
                    {service.price}
                  </span>
                </div>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                to="/book"
                className="inline-block font-sans text-xs tracking-[0.2em] uppercase px-6 py-3 border border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  {copy.services.bookNow}
                </Link>
              </motion.div>
            )}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Link
            to="/book"
            className="inline-block font-sans text-xs tracking-[0.3em] uppercase px-10 py-4 border border-primary text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            {use2027Menu ? copy.services.bookAppointment : copy.services.viewMore}
          </Link>
        </motion.div>
      </div>
    </section>);

};

export default ServicesSection;
