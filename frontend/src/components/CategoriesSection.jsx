import React from 'react';
import { Card } from './ui/card';

const categories = [
  {
    title: 'SEMICONDUCTOR & MATERIALS',
    items: [
      'CMP Slurry, Sulfuric Acid,',
      'High Purity Gases & Specialty Metals,',
      'OSAT tools & Consumables',
    ],
    image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwxfHxzZW1pY29uZHVjdG9yJTIwY2hpcHN8ZW58MHx8fHwxNzg0MzkyMDYwfDA&ixlib=rb-4.1.0&q=85',
  },
  {
    title: 'ENERGY & INFRASTRUCTURE',
    items: [
      'Fuels & Biofuels, LNG, Renewables,',
      'Zoned Datacenter Land,',
      'Rackspace & Compute',
    ],
    image: 'https://images.unsplash.com/photo-1584169417032-d34e8d805e8b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwZW5lcmd5fGVufDB8fHx8MTc4NDM5MjA2MHww&ixlib=rb-4.1.0&q=85',
  },
  {
    title: 'ESG PROJECTS',
    items: [
      'Eco-Travel & Sustainability Projects',
    ],
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxzb2xhciUyMGVuZXJneXxlbnwwfHx8fDE3ODQzOTIwNzF8MA&ixlib=rb-4.1.0&q=85',
  },
];

const CategoriesSection = () => {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-black border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            AI Infrastructure & ESG
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group overflow-hidden border border-gray-800 bg-black hover:border-gray-700 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-base sm:text-lg font-bold text-white mb-4 tracking-wide">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm sm:text-base text-gray-400">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
