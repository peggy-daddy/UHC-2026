import React from 'react';
import { Badge } from './ui/badge';

const partners = [
  'Sinarmars',
  'Datature',
  'LibrAI',
  'Negawall',
  'Fairatmos',
  'Climind',
  'Lenovo',
  'Capcon',
  'GDS',
  'VNET',
  'Plus Renewables',
  'Dinglong',
];

const PartnersSection = () => {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Selected Partners
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 sm:p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              <Badge
                variant="outline"
                className="text-xs sm:text-sm font-semibold px-3 py-2 group-hover:bg-gray-100 transition-colors duration-300 text-center whitespace-normal break-words"
              >
                {partner}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
