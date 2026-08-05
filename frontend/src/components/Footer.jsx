import React from 'react';
import { Linkedin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-black text-white py-12 sm:py-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="border-2 border-white px-3 py-1 inline-block mb-4">
              <h3 className="text-lg font-light tracking-wider">DT HOUSE</h3>
            </div>
            <p className="text-sm sm:text-base text-gray-400">
              Building the foundation of AI infrastructure
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              <button
                onClick={() => scrollToSection('home')}
                className="block text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-4">Connect</h4>
            <a
              href="https://www.linkedin.com/company/upperhouse-group/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin size={20} />
              <span className="text-sm sm:text-base">LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-xs sm:text-sm text-gray-400">
            Copyright 2024© DT HOUSE
          </p>
          <p className="text-xs sm:text-sm text-gray-400">
            Masdar City, Abu Dhabi, UAE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
