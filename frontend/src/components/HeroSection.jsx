import React from 'react';
import { ArrowDown } from 'lucide-react';

const HeroSection = () => {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 text-center">
        <div className="space-y-6 sm:space-y-8">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-white leading-tight tracking-wider">
            DT<br />
            HOUSE
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed px-4 sm:px-6 mt-12">
            A venture builder and investor partner operating at the intersection of semiconductor, 
            sustainable energy & resources and general AI infrastructure to power the AI-first world.
          </p>

          <button
            onClick={scrollToServices}
            className="mt-12 inline-flex items-center justify-center group"
            aria-label="Scroll to services"
          >
            <div className="p-3 rounded-full border-2 border-white/30 group-hover:border-white transition-all duration-300 group-hover:translate-y-1">
              <ArrowDown className="text-white" size={24} />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
