import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import giftCardImage from "@/assets/joan-egift-card.webp";

const GIFT_CARD_URL = "https://app.squareup.com/gift/ML28S32KYFAJC/order";

const GiftCardSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gift-cards" className="section-padding bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left">
          
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-primary mb-4">
            Gifting
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground">
            Gift Cards Available
          </h2>
          <p className="font-sans text-base md:text-lg text-muted-foreground mt-6 leading-relaxed lg:max-w-xl">
            Give the gift of an elevated grooming experience. Joan Cruz Barbershop
            e-gift cards are available in any custom amount and delivered instantly
            by text or email — perfect for birthdays, holidays, and the man who has
            everything.
          </p>
          <a
            href={GIFT_CARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block font-sans text-xs tracking-[0.2em] uppercase px-12 py-4 bg-primary text-primary-foreground hover:bg-gold-light transition-colors duration-300">
            
            Buy a Gift Card
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}>
          
          <img
            src={giftCardImage}
            alt="Joan Cruz Barbershop e-gift card"
            loading="lazy"
            decoding="async"
            className="w-full h-auto drop-shadow-[0_18px_35px_rgba(0,0,0,0.35)]" />
          
        </motion.div>
      </div>
    </section>);

};

export default GiftCardSection;