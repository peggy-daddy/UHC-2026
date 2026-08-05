import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const partners = [
  { name: 'Sinarmars', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Sinarmars' },
  { name: 'Datature', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Datature' },
  { name: 'LibrAI', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=LibrAI' },
  { name: 'Negawall', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Negawall' },
  { name: 'Fairatmos', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Fairatmos' },
  { name: 'Climind', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Climind' },
  { name: 'Lenovo', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Lenovo' },
  { name: 'Capcon', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Capcon' },
  { name: 'GDS', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=GDS' },
  { name: 'VNET', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=VNET' },
  { name: 'Plus Renewables', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Plus+Renewables' },
  { name: 'Dinglong', logo: 'https://via.placeholder.com/150x40/e5e7eb/1f2937?text=Dinglong' },
];

const PartnersSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section 
      ref={sectionRef}
      className={`py-12 sm:py-16 lg:py-20 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-12 sm:pt-16 text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white">
            Selected Partners
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center px-6 py-4 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors duration-300"
            >
              <img 
                src={partner.logo} 
                alt={partner.name}
                className="h-6 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;