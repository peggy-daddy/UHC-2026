import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const pillars = [
  {
    number: '01',
    title: 'TALENT',
    description: 'Access to professionals with relevant expertise.',
    partners: [
      { name: 'Wright Partners', logo: '/wright-partners.png' },
    ],
  },
  {
    number: '02',
    title: 'COMPUTE',
    description: 'Access to high-performance computing infrastructure and data center resources.',
    partners: [
      { name: 'GDS', logo: '/gds-logo.png' },
      { name: 'BDX', logo: '/bdx.png' },
      { name: 'Cens Cooling', logo: '/cens-cooling.png' },
      { name: 'Lenovo', logo: '/lenovo-logo.png' },
    ],
  },
  {
    number: '03',
    title: 'CAPITAL',
    description: 'Strategic partnerships and networks to fuel growth and success.',
    partners: [
      { name: 'Sinarmars', logo: '/sinarmars-logo.png' },
      { name: 'JD International', logo: '/jd-international.png' },
      { name: 'Sygnum', logo: null }, // Placeholder - no logo yet
    ],
  },
  {
    number: '04',
    title: 'DATA',
    description: 'Market intelligence and analytics platforms.',
    partners: [
      { name: 'Datature', logo: '/datature-logo.png' },
      { name: 'Distilla', logo: null }, // Placeholder - no logo yet
      { name: 'Climind', logo: '/climind-logo.png' },
    ],
  },
];

const PillarsSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section 
      id="pillars" 
      ref={sectionRef}
      className={`pt-4 pb-8 sm:pt-6 sm:pb-12 lg:pt-8 lg:pb-16 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Introduction Text */}
        <div className="mb-12 sm:mb-16">
          <p className="text-base sm:text-lg text-white leading-relaxed mb-12">
            We support emerging hedge funds with the essential infrastructure and partnerships 
            needed to compete and scale in today's markets.
          </p>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-16">
            Empowering emerging<br />
            hedge funds to succeed.
          </h2>
        </div>

        {/* Four Pillars */}
        <div className="space-y-12">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="border-b border-gray-800 pb-12 last:border-b-0"
            >
              {/* Pillar Header */}
              <div className="grid grid-cols-12 gap-4 sm:gap-8 mb-6">
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-base sm:text-lg font-normal text-gray-600">{pillar.number}</div>
                </div>
                <div className="col-span-10 sm:col-span-11">
                  <h3 className="text-base sm:text-lg font-normal text-white uppercase tracking-wide mb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed text-left">
                    {pillar.description}
                  </p>
                </div>
              </div>

              {/* Partner Companies */}
              <div className="ml-0 sm:ml-[8.33%] mt-6">
                <div className="flex flex-wrap gap-6 items-center">
                  {pillar.partners.map((partner, pIndex) => (
                    <div
                      key={pIndex}
                      className="h-16 flex items-center justify-center"
                    >
                      {partner.logo ? (
                        <img 
                          src={partner.logo} 
                          alt={partner.name}
                          className="h-12 w-auto object-contain"
                        />
                      ) : (
                        <div className="px-4 py-2 bg-gray-900 border border-gray-800 rounded text-sm text-gray-400">
                          {partner.name}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PillarsSection;
