import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import PillarsSection from '../components/PillarsSection';
import AboutSection from '../components/AboutSection';
import SealionSection from '../components/SealionSection';
import CTASection from '../components/CTASection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <PillarsSection />
      <AboutSection />
      <SealionSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
