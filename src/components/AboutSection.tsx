import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import joanPortrait from "@/assets/joan-cruz-portrait.webp";
import { useLanguage } from "@/i18n/language";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { copy } = useLanguage();

  return (
    <section id="about" className="py-24 md:py-36 bg-background" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-sans md:text-base tracking-[0.45em] uppercase text-primary mb-7 md:mb-8 text-base">
          
          {copy.about.eyebrow}
        </motion.p>

        {/* Name */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif md:text-7xl font-semibold text-foreground leading-tight text-4xl">
          
          Joan Cruz
        </motion.h2>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-sans text-xs md:text-sm tracking-[0.35em] uppercase text-muted-foreground mt-3">
          
          {copy.about.title}
        </motion.p>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-12 md:mt-16 w-full max-w-sm md:max-w-md">
          
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 rounded-lg blur-2xl opacity-40" />
            <img
              src={joanPortrait}
              alt={copy.about.imageAlt}
              className="relative w-full aspect-[3/4] object-cover object-top rounded-md shadow-2xl"
              loading="lazy" />
            
          </div>
        </motion.div>

        {/* Bio & Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 md:mt-16 max-w-2xl space-y-5">
          
          {copy.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="font-sans text-muted-foreground leading-relaxed">
              {paragraph}
            </p>
          ))}

          <div className="grid grid-cols-3 gap-6 pt-8">
            {copy.about.stats.map((stat) =>
            <div key={stat.label} className="text-center">
                <p className="font-serif text-3xl font-semibold text-primary">{stat.number}</p>
                <p className="font-sans text-xs tracking-wider uppercase text-muted-foreground mt-1">{stat.label}</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>);

};

export default AboutSection;
