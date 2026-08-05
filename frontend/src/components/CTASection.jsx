import React from 'react';
import { Button } from './ui/button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CTASection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      className={`py-12 sm:py-16 lg:py-20 bg-black relative overflow-hidden fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-12 sm:pt-16"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-6 sm:mb-8 leading-tight">
          Ready to build the<br />
          AI future together?
        </h2>
        <Button
          onClick={scrollToContact}
          size="lg"
          className="bg-white text-black hover:bg-gray-200 text-base sm:text-lg px-8 py-6 font-semibold transition-all duration-300 hover:scale-105"
        >
          Contact us
        </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
