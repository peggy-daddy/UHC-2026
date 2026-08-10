import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MapPin, Mail } from 'lucide-react';

const ContactSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className={`py-12 sm:py-16 lg:py-20 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-12 sm:pt-16"></div>
        
        {/* Contact Information */}
        <div className="max-w-3xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Get in Touch
            </h2>
            <p className="text-base sm:text-lg text-gray-400">
              Ready to transform your business with AI? Let's start a conversation.
            </p>
          </div>

          <div className="space-y-8">
            {/* Email */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                  <Mail className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                <a
                  href="mailto:admin@dt-house.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  admin@dt-house.com
                </a>
              </div>
            </div>

            {/* Locations */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                    <MapPin className="text-white" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Abu Dhabi</h3>
                  <p className="text-sm sm:text-base text-gray-400">
                    First Floor, Incubator Building,<br />
                    Masdar City, Abu Dhabi, UAE
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                    <MapPin className="text-white" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Hong Kong</h3>
                  <p className="text-sm sm:text-base text-gray-400">
                    Rm 03-06, 10/F, YF Life Ctr,<br />
                    38 Gloucester Rd, Wan Chai, Hong Kong
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
