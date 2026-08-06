import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const FourSectorsSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section 
      ref={sectionRef}
      className={`py-12 sm:py-16 lg:py-20 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-12 sm:pt-16 mb-8"></div>
      </div>
      
      {/* Full-width image container breaking out of padding */}
      <div className="w-full">
        <img 
          src="/four-sectors-cycle.webp" 
          alt="Four Sectors, One Cycle - The AI Economy"
          className="w-full h-auto"
        />
      </div>
    </section>
  );
};

export default FourSectorsSection;
