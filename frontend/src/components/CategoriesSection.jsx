import React from 'react';
import { Card } from './ui/card';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categories = [
  {
    title: 'SEMICONDUCTOR & MATERIALS',
    items: [
      'CMP Slurry, Sulfuric Acid,',
      'High Purity Gases & Specialty Metals,',
      'OSAT tools & Consumables',
    ],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
  },
  {
    title: 'ENERGY & INFRASTRUCTURE',
    items: [
      'Fuels & Biofuels, LNG, Renewables, Zoned Datacenter Land,',
      'Rackspace & Compute',
    ],
    image: 'https://images.unsplash.com/photo-1614935151651-0bea6508db6b?w=800&q=80',
  },
  {
    title: 'ESG PROJECTS',
    items: [
      'Eco-travel, ESG Advisory, Carbon-free Energy Firming',
    ],
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
  },
  {
    title: 'FINANCE',
    items: [
      'Bankable assets, Democratizing liquidity',
    ],
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80',
  },
];

const CategoriesSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section 
      ref={sectionRef}
      className={`py-12 sm:py-16 lg:py-20 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-12 sm:pt-16 mb-12 sm:mb-16">
          <h2 className="text-sm font-normal text-gray-600 uppercase tracking-wider">
            AI INFRASTRUCTURE & ESG
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 bg-black rounded-none"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="py-6">
                <h3 className="text-sm sm:text-base font-normal text-white mb-4 tracking-wide uppercase">
                  {category.title}
                </h3>
                <div className="space-y-1">
                  {category.items.map((item, itemIndex) => (
                    <p key={itemIndex} className="text-sm text-gray-400">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;