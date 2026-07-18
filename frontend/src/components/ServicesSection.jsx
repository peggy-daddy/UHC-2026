import React from 'react';
import { Card, CardContent } from './ui/card';
import { Cpu, Zap, Network } from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'AI Infrastructure',
    description: 'We build AI infrastructure with our partners, across every layer of the stack from silicon and hardware up.',
    icon: Cpu,
  },
  {
    number: '02',
    title: 'AI Deployment',
    description: 'We help enterprises put AI into production, integrated, running, and ready to scale.',
    icon: Zap,
  },
  {
    number: '03',
    title: 'Partner & Vendor Network',
    description: 'We partner with specialists building AI\'s physical layer, from the ground up.',
    icon: Network,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group border-2 border-gray-200 hover:border-blue-500 transition-all duration-300 hover:shadow-xl"
              >
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-gray-100 group-hover:bg-blue-50 flex items-center justify-center transition-colors duration-300">
                        <Icon className="text-gray-700 group-hover:text-blue-600 transition-colors duration-300" size={24} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-gray-400 mb-2">{service.number}</div>
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
