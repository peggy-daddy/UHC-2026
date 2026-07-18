import React from 'react';
import { Card, CardContent } from './ui/card';
import { Eye, Target, Link2, TrendingUp } from 'lucide-react';

const edges = [
  {
    number: '01',
    title: 'GROUND-UP PERSPECTIVE',
    description: 'We start with the fundamentals behind each AI opportunity, clarifying the technical, operational, and commercial conditions needed for it to work.',
    icon: Eye,
  },
  {
    number: '02',
    title: 'EXECUTION-LED STRATEGY',
    description: 'We help companies translate AI ambition into practical next steps, aligning technical direction with commercial priorities, operational needs, and go-to-market execution.',
    icon: Target,
  },
  {
    number: '03',
    title: 'VALUE CHAIN FOCUS',
    description: 'We engage companies across the software, infrastructure, energy, data centre, and critical materials layers of the AI economy.',
    icon: Link2,
  },
  {
    number: '04',
    title: 'DESIGNED TO SCALE',
    description: 'We help teams make early technical decisions with long-term growth in mind, balancing feasibility, cost, performance, and operational readiness.',
    icon: TrendingUp,
  },
];

const EdgeSection = () => {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Our Edge
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {edges.map((edge, index) => {
            const Icon = edge.icon;
            return (
              <Card
                key={index}
                className="group border-2 border-gray-200 hover:border-blue-500 transition-all duration-300"
              >
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-gray-100 group-hover:bg-blue-50 flex items-center justify-center transition-colors duration-300">
                        <Icon className="text-gray-700 group-hover:text-blue-600 transition-colors duration-300" size={24} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-gray-400 mb-2">{edge.number}</div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{edge.title}</h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{edge.description}</p>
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

export default EdgeSection;
