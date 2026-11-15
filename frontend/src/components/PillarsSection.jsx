import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const pillars = [
  {
    number: '01',
    title: 'TALENT',
    description: 'Connecting hedge funds with top-tier quantitative researchers, traders, and technology specialists.',
    partners: ['Partner Placeholder 1', 'Partner Placeholder 2', 'Partner Placeholder 3'],
  },
  {
    number: '02',
    title: 'COMPUTE',
    description: 'Access to high-performance computing infrastructure and data center resources for quantitative modeling.',
    partners: ['Partner Placeholder 4', 'Partner Placeholder 5', 'Partner Placeholder 6'],
  },
  {
    number: '03',
    title: 'CAPITAL',
    description: 'Strategic capital partnerships and investor networks to fuel growth and expansion.',
    partners: ['Partner Placeholder 7', 'Partner Placeholder 8', 'Partner Placeholder 9'],
  },
  {
    number: '04',
    title: 'DATA',
    description: 'Premium alternative data sources, market intelligence, and analytics platforms.',
    partners: ['Partner Placeholder 10', 'Partner Placeholder 11', 'Partner Placeholder 12'],
  },
];

const PillarsSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section 
      id="pillars" 
      ref={sectionRef}
      className={`py-8 sm:py-12 lg:py-16 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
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
                <div className="col-span-10 sm:col-span-5">
                  <h3 className="text-base sm:text-lg font-normal text-white uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                </div>
                <div className="col-span-12 sm:col-span-6">
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed text-left">
                    {pillar.description}
                  </p>
                </div>
              </div>

              {/* Partner Companies */}
              <div className="ml-0 sm:ml-[8.33%] mt-6">
                <div className="flex flex-wrap gap-3">
                  {pillar.partners.map((partner, pIndex) => (
                    <div
                      key={pIndex}
                      className="px-4 py-2 bg-gray-900 border border-gray-800 rounded text-sm text-gray-400"
                    >
                      {partner}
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
