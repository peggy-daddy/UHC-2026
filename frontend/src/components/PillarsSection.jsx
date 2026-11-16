import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const pillars = [
  {
    number: '01',
    title: 'TALENT',
    description: 'Access to professionals with relevant expertise.',
    partners: [
      { name: 'Wright Partners', logo: '/wright-partners.png', description: null },
    ],
  },
  {
    number: '02',
    title: 'COMPUTE',
    description: 'Access to high-performance computing infrastructure and data center resources.',
    partners: [
      { name: 'GDS', logo: '/gds-logo.png', description: null },
      { name: 'BDX', logo: '/bdx.png', description: null },
      { name: 'Cens Cooling', logo: '/cens-cooling.png', description: null },
      { name: 'Lenovo', logo: '/lenovo-logo.png', description: null },
    ],
  },
  {
    number: '03',
    title: 'CAPITAL',
    description: 'Strategic partnerships and networks to fuel growth and success.',
    partners: [
      { name: 'Sinarmars', logo: '/sinarmars-logo.png', description: null },
      { name: 'JD International', logo: '/jd-international.png', description: null },
      { name: 'Sygnum', logo: '/sygnum.png', description: 'A regulated digital asset bank with over US$5 billion in client assets.' },
      { name: 'Growhill Wealth', logo: '/growhill-wealth.png', description: 'An AI-native wealth platform with over US$1 billion in client assets.' },
    ],
  },
  {
    number: '04',
    title: 'DATA',
    description: 'Market intelligence and analytics platforms.',
    partners: [
      { name: 'Datature', logo: '/datature-logo.png', description: 'A computer vision labelling platform backed by Openspace Ventures.' },
      { name: 'Distilla', logo: '/distilla.png', description: 'A data and methodology provider serving tier-1 hedge funds and backed by GSR.' },
      { name: 'Climind', logo: '/climind-logo.png', description: 'Provides AI-powered ESG reporting to listed companies and financial institutions.' },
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
              <div className="ml-[16.66%] sm:ml-[8.33%] mt-6">
                <div className="flex flex-wrap gap-4 md:gap-6 items-center">
                  {pillar.partners.map((partner, pIndex) => (
                    <div
                      key={pIndex}
                      className="h-20 md:h-28 flex items-center justify-center relative group"
                    >
                      {partner.logo ? (
                        <>
                          <img 
                            src={partner.logo} 
                            alt={partner.name}
                            className={`h-14 md:h-20 w-auto object-contain max-w-[130px] md:max-w-[180px] transition-transform duration-200 ${
                              partner.description ? 'md:group-hover:scale-110' : ''
                            }`}
                          />
                          {partner.description && (
                            <div className="hidden md:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 px-4 py-3 bg-white text-black text-sm rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                              <div className="font-medium mb-1">{partner.name}</div>
                              <div className="text-xs text-gray-700">{partner.description}</div>
                              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                                <div className="border-8 border-transparent border-t-white"></div>
                              </div>
                            </div>
                          )}
                        </>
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
