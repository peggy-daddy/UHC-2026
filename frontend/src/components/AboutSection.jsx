import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12">
          <h2 className="text-sm font-normal text-gray-600 uppercase tracking-wider mb-8">WHO WE ARE</h2>
          <p className="max-w-6xl text-2xl sm:text-3xl md:text-4xl text-white leading-relaxed font-light">
            DT House (FKA Upperhouse), now headquartered in Masdar City, Abu Dhabi, has emerged as a 
            boutique powerhouse in business transformation since 2020. By integrating advanced AI, ESG 
            strategies, and emerging trends, we specialize in revolutionizing traditional business models.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mt-16 sm:mt-24">
          <div className="text-left">
            <div className="text-6xl sm:text-7xl md:text-8xl font-light text-white mb-4">20+</div>
            <p className="text-base sm:text-lg text-gray-400">
              Major Semiconductor, AI Infra & Resources Partnerships
            </p>
          </div>

          <div className="text-left">
            <div className="text-6xl sm:text-7xl md:text-8xl font-light text-white mb-4">$300M</div>
            <p className="text-base sm:text-lg text-gray-400">
              Market Value of Satisfied Clients from List-Cos to SMEs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;