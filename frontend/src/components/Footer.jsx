import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-12 sm:pt-16"></div>
        <div className="mb-8">
          {/* Brand */}
          <div>
            <img 
              src="/upperhouse-capital-logo.jpg"
              alt="Upperhouse Capital logo"
              className="h-8 w-auto mb-4"
            />
            <p className="text-sm sm:text-base text-gray-400">
              Empowering emerging hedge funds to succeed.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-xs sm:text-sm text-gray-400">
            Copyright 2024© Upperhouse Capital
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
