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

        {/* Four Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="border border-gray-800 p-8 md:p-10"
            >
              {/* Header: Title and Number */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-normal text-white uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                </div>
                <div className="text-4xl sm:text-5xl font-light text-gray-700">
                  {pillar.number}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-8">
                {pillar.description}
              </p>

              {/* Partner Logos Grid */}
              <div className="grid grid-cols-2 gap-4">
                {pillar.partners.map((partner, pIndex) => (
                  <div
                    key={pIndex}
                    className="relative group flex items-center justify-center h-24 bg-white"
                  >
                    {partner.logo ? (
                      <>
                        <img 
                          src={partner.logo} 
                          alt={partner.name}
                          className={`h-16 w-auto object-contain p-4 transition-transform duration-200 ${
                            partner.description ? 'md:group-hover:scale-110' : ''
                          }`}
                        />
                        {partner.description && (
                          <div className="hidden md:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 px-4 py-3 bg-white text-black text-sm rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 border border-gray-200">
                            <div className="font-medium mb-1">{partner.name}</div>
                            <div className="text-xs text-gray-700">{partner.description}</div>
                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                              <div className="border-8 border-transparent border-t-white"></div>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="px-3 py-2 text-xs text-gray-600">
                        {partner.name}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PillarsSection;
