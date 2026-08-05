import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AboutSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className={`py-16 sm:py-24 lg:py-32 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-16 sm:pt-24 mb-8 sm:mb-12">
          <h2 className="text-sm font-normal text-gray-600 uppercase tracking-wider mb-8">WHO WE ARE</h2>
          <p className="max-w-6xl text-2xl sm:text-3xl md:text-4xl text-white leading-relaxed font-light">
            DT House (FKA Upperhouse), now headquartered in Masdar City, Abu Dhabi, has emerged as a 
            boutique powerhouse in business transformation since 2020. By integrating advanced AI, ESG 
            strategies, and emerging trends, we specialize in revolutionizing traditional business models.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;