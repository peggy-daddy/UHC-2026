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
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 text-center">
        <div className="space-y-6 sm:space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm sm:text-base font-light text-gray-300 tracking-widest">
            <span>FROM DATA</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-xl sm:text-2xl font-bold text-white">DT</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-xl sm:text-2xl font-bold text-white">HOUSE</span>
            <span className="hidden sm:inline">•</span>
            <span>to INFRA</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight px-4">
            Venture building the<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              foundation of AI
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed px-4 sm:px-6">
            A venture builder and investor partner operating at the intersection of semiconductor, 
            sustainable energy & resources and general AI infrastructure to power the AI-first world.
          </p>

          <button
            onClick={scrollToServices}
            className="mt-8 inline-flex items-center justify-center group"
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
