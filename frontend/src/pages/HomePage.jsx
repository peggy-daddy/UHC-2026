import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import SealionSection from '../components/SealionSection';
import AboutSection from '../components/AboutSection';
import CategoriesSection from '../components/CategoriesSection';
import FourSectorsSection from '../components/FourSectorsSection';
import PartnersSection from '../components/PartnersSection';
import EdgeSection from '../components/EdgeSection';
import CTASection from '../components/CTASection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <ServicesSection />
      <SealionSection />
      <FourSectorsSection />
      <AboutSection />
      <CategoriesSection />
      <PartnersSection />
      <EdgeSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
