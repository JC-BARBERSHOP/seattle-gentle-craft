import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/language";

const BookingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { copy } = useLanguage();

  return (
    <section id="booking" className="section-padding bg-background" ref={ref}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}>
          
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-primary mb-4">
            {copy.booking.eyebrow}
          </p>
          <h2 className="font-serif md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 text-3xl">
            {copy.booking.heading}
            <br />
            <span className="text-gradient-gold">{copy.booking.headingAccent}</span>
          </h2>
          <p className="font-sans text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
            {copy.booking.description}
          </p>


          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/book"
              className="font-sans text-xs tracking-[0.2em] uppercase px-12 py-4 bg-primary text-primary-foreground hover:bg-gold-light transition-colors duration-300">
              {copy.booking.online}
            </Link>
            <a
              className="font-sans text-xs tracking-[0.2em] uppercase px-12 py-4 border border-primary/30 text-foreground hover:border-primary transition-colors duration-300" href="tel:+12063878049">
              {copy.booking.call}
            </a>
          </div>
        </motion.div>
      </div>
    </section>);

};

export default BookingSection;
