import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { User, Armchair, Eye, CalendarCheck, Target, Gem } from "lucide-react";
import { useLanguage } from "@/i18n/language";

const icons = [User, Armchair, Eye, CalendarCheck, Target, Gem];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { copy } = useLanguage();

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20">
          
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-primary mb-4">
            {copy.why.eyebrow}
          </p>
          <h2 className="font-serif md:text-5xl lg:text-6xl font-semibold text-foreground text-4xl">
            {copy.why.heading}
          </h2>
          <p className="font-sans text-base md:text-lg text-muted-foreground mt-5 max-w-xl mx-auto leading-relaxed">
            {copy.why.subtitle}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {copy.why.reasons.map((reason, i) => {
            const Icon = icons[i];
            return (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center p-8">

              <Icon className="w-8 h-8 text-primary mx-auto mb-5 stroke-[1.5]" />
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{reason.title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
            </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-20">
          
          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">
            {copy.why.ctaHeading}
          </h3>
          <p className="font-sans text-sm md:text-base text-muted-foreground mb-8">
            {copy.why.ctaText}
          </p>
          <Link
            to="/book"
            className="inline-block font-sans text-xs tracking-[0.2em] uppercase px-12 py-4 bg-primary text-primary-foreground hover:bg-gold-light transition-colors duration-300">
            {copy.why.ctaButton}
          </Link>
        </motion.div>
      </div>
    </section>);

};

export default WhyChooseUs;
