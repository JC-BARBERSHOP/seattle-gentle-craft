import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";

import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import GallerySection from "@/components/GallerySection";
import GiftCardSection from "@/components/GiftCardSection";

import LocationSection from "@/components/LocationSection";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Index = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        
        <AboutSection />
        <ServicesSection />
        <WhyChooseUs />
        <GallerySection />
        <GiftCardSection />
        
        <LocationSection />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
