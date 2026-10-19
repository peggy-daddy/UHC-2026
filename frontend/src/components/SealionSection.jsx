import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const SealionSection = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="relative bg-black py-16 px-4 sm:px-6 lg:px-8">
      <div 
        ref={ref}
        className={`max-w-7xl mx-auto transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[60px]'
        }`}
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Sealion Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/sealion-logo.png" 
              alt="Sealion Venture Partners" 
              className="h-20 md:h-28 w-auto"
            />
          </div>
          
          {/* Text */}
          <p className="text-white text-lg md:text-xl font-light text-center md:text-left max-w-2xl">
            We cover Southeast Asia out of our Singapore based affiliate Sealion Venture Partners Pte Ltd.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SealionSection;
