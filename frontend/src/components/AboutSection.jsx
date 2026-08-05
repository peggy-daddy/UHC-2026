import React from 'react';
import { TrendingUp, Users } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 bg-black border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">who WE ARE</h2>
          <p className="max-w-4xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed px-4">
            DT House (FKA Upperhouse), now headquartered in Masdar City, Abu Dhabi, has emerged as a 
            boutique powerhouse in business transformation since 2020. By integrating advanced AI, ESG 
            strategies, and emerging trends, we specialize in revolutionizing traditional business models.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
          <div className="text-center p-6 sm:p-8 bg-gray-900 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gray-800 rounded-full mb-4">
              <Users className="text-white" size={28} />
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-white mb-2">20+</div>
            <p className="text-sm sm:text-base text-gray-400">
              Major Semiconductor, AI Infra & Resources Partnerships
            </p>
          </div>

          <div className="text-center p-6 sm:p-8 bg-gray-900 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gray-800 rounded-full mb-4">
              <TrendingUp className="text-white" size={28} />
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-white mb-2">$300M</div>
            <p className="text-sm sm:text-base text-gray-400">
              Market Value of Satisfied Clients from List-Cos to SMEs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
