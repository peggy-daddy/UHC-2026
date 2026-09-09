import React, { useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';

const HeroSection = () => {
  const [isWeChat, setIsWeChat] = useState(false);
  const [showPoster, setShowPoster] = useState(false);

  useEffect(() => {
    // Detect WeChat browser (mobile or desktop)
    const isWeChatBrowser = /MicroMessenger/i.test(navigator.userAgent);
    setIsWeChat(isWeChatBrowser);
  }, []);

  const handleVideoError = () => {
    // If video fails to load in WeChat, show poster instead
    if (isWeChat) {
      setShowPoster(true);
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative flex items-center justify-center bg-black overflow-hidden" style={{ minHeight: '120vh' }}>
      {/* Video Background with WeChat Error Handling */}
      <div className="absolute inset-0 flex items-center justify-center bg-black">
        {isWeChat && showPoster ? (
          /* WeChat fallback: Show poster if video failed to load */
          <img
            src="/video-poster.jpg"
            alt="DT House"
            className="hero-video-full"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          /* Show video (with error handling for WeChat) */
          <video
            autoPlay
            loop
            muted
            playsInline
            webkit-playsinline="true"
            x5-video-player-type="h5"
            x5-video-player-fullscreen="false"
            x5-video-orientation="portraint"
            preload="auto"
            className="hero-video-full"
            onError={handleVideoError}
            onStalled={handleVideoError}
          >
            <source src="/hero-background.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>
      
      {/* Uniform dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/50 z-5"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 text-center">
        <div className="space-y-6 sm:space-y-8">
          <h1 
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-white leading-tight tracking-wider"
            style={{
              textShadow: '0 4px 12px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.7)'
            }}
          >
            DT<br />
            HOUSE
          </h1>

          <p 
            className="text-base sm:text-lg md:text-xl text-white max-w-3xl mx-auto px-4"
            style={{
              textShadow: '0 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)'
            }}
          >
            DT — where energy, intelligence and capital flow in one House
          </p>

          <button
            onClick={scrollToServices}
            className="mt-12 inline-flex items-center justify-center group"
            aria-label="Scroll to services"
          >
            <div className="p-3 rounded-full border-2 border-white/30 group-hover:border-white transition-all duration-300 group-hover:translate-y-1">
              <ArrowDown className="text-white" size={24} />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;