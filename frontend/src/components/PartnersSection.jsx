import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const partners = [
  { name: 'Sinarmars', logo: '/sinarmars-logo.png' },
  { name: 'Datature', logo: '/datature-logo.png' },
  { name: 'Wright Partners', logo: '/wright-partners.png' },
  { name: 'Negawall', logo: '/negawatt-logo.png' },
  { name: 'Fairatmos', logo: '/fairatmos-logo.png' },
  { name: 'Climind', logo: '/climind-logo.png' },
  { name: 'Lenovo', logo: '/lenovo-logo.png' },
  { name: 'Capcon', logo: '/capcon-logo.png' },
  { name: 'GDS', logo: '/gds-logo.png' },
  { name: 'VNET', logo: '/vnet-logo.png' },
  { name: 'Plus Renewables', logo: '/plus-renewables-logo.png' },
  { name: 'Dinglong', logo: '/dinglong.png' },
  { name: 'Shenzhen innoX', logo: '/shenzhen-innox.png' },
  { name: 'JD International', logo: '/jd-international.png' },
  { name: 'MBZUAI', logo: '/mbzuai.png' },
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

        <div className="grid grid-cols-3 gap-8 lg:gap-12">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center"
            >
              {partner.logo ? (
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="w-full h-auto object-contain max-h-24"
                />
              ) : (
                <div className="text-center">
                  <span className="text-sm font-medium text-gray-500">
                    {partner.name}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;