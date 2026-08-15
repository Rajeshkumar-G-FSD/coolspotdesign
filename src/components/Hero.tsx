import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onDiscoverMore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onDiscoverMore }) => {
  return (
    <section id="hero-section" className="relative w-full h-[92vh] sm:h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Ambient Mist Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85"
          alt="Luxe Retreat Mountain Mist Villa"
          className="w-full h-full object-cover object-center scale-105 transform motion-safe:animate-[pulse_10s_ease-in-out_infinite]"
          referrerPolicy="no-referrer"
        />
        {/* Subtle Vignette & Gradient for readable luxury contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/40" />
        <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center text-white flex flex-col items-center justify-center pt-16 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          {/* Main Display Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white leading-[1.08] drop-shadow-md">
            Find Your <br className="hidden sm:inline" />
            Quietude
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-[#F4F2EC] font-light max-w-md mx-auto leading-relaxed drop-shadow-xs">
            Experience the harmony of raw nature and modern luxury.
          </p>

          {/* Call to Action Button */}
          <div className="pt-3">
            <button
              id="hero-discover-btn"
              onClick={onDiscoverMore}
              className="inline-block bg-[#1F3024] hover:bg-[#2A4232] text-white px-8 py-3.5 rounded-sm text-xs sm:text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] cursor-pointer"
            >
              DISCOVER MORE
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 text-white/70 flex flex-col items-center pointer-events-none">
        <span className="text-[10px] tracking-[0.25em] uppercase font-light mb-1">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
};
