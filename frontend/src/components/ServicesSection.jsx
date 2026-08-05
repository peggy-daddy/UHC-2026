import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    number: '01',
    title: 'AI INFRASTRUCTURE',
    description: 'We build AI infrastructure with our partners, across every layer of the stack from silicon and hardware up.',
  },
  {
    number: '02',
    title: 'AI DEPLOYMENT',
    description: 'We help enterprises put AI into production, integrated, running, and ready to scale.',
  },
  {
    number: '03',
    title: 'PARTNER & VENDOR NETWORK',
    description: 'We partner with specialists building AI\'s physical layer, from the ground up.',
  },
];

const ServicesSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className={`py-16 sm:py-24 lg:py-32 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Introduction Text */}
        <div className="mb-12 sm:mb-16">
          <p className="text-base sm:text-lg text-gray-400 leading-relaxed mb-12">
            A venture builder and investor partner operating at the intersection of semiconductor, 
            sustainable energy & resources and general ai infrastructure to power the AI-first world.
          </p>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-16">
            Venture building the<br />
            foundation of AI.
          </h2>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="grid grid-cols-12 gap-4 sm:gap-8 py-6 border-b border-gray-800 last:border-b-0"
            >
              <div className="col-span-2 sm:col-span-1">
                <div className="text-base sm:text-lg font-normal text-gray-600">{service.number}</div>
              </div>
              <div className="col-span-10 sm:col-span-5">
                <h3 className="text-base sm:text-lg font-normal text-white uppercase tracking-wide">
                  {service.title}
                </h3>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;