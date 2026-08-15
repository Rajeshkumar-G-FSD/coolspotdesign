import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Compass, Phone, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenStory: () => void;
  onOpenLocation: () => void;
  onOpenAllRooms: () => void;
  onOpenExperiences: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenStory,
  onOpenLocation,
  onOpenAllRooms,
  onOpenExperiences,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (callback: () => void) => {
    setIsMenuOpen(false);
    callback();
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F8F7F4]/92 backdrop-blur-md py-4 border-b border-[#E8E6DF] shadow-xs text-[#1E231F]'
            : 'bg-gradient-to-b from-black/60 via-black/20 to-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-left group cursor-pointer focus:outline-none"
          >
            <span
              className={`font-serif text-xl sm:text-2xl tracking-[0.22em] uppercase font-light transition-colors duration-300 ${
                isScrolled ? 'text-[#1E231F]' : 'text-white drop-shadow-xs'
              }`}
            >
              LUXE RETREAT
            </span>
          </button>

          {/* Desktop Quick Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-xs tracking-[0.16em] uppercase font-medium">
            <button
              onClick={() => scrollToSection('sanctuaries')}
              className={`hover:opacity-75 transition-opacity cursor-pointer ${
                isScrolled ? 'text-[#1E231F]' : 'text-white'
              }`}
            >
              Sanctuaries
            </button>
            <button
              onClick={onOpenStory}
              className={`hover:opacity-75 transition-opacity cursor-pointer ${
                isScrolled ? 'text-[#1E231F]' : 'text-white'
              }`}
            >
              Our Story
            </button>
            <button
              onClick={onOpenExperiences}
              className={`hover:opacity-75 transition-opacity cursor-pointer ${
                isScrolled ? 'text-[#1E231F]' : 'text-white'
              }`}
            >
              Experiences
            </button>
            <button
              onClick={onOpenLocation}
              className={`hover:opacity-75 transition-opacity cursor-pointer ${
                isScrolled ? 'text-[#1E231F]' : 'text-white'
              }`}
            >
              Location
            </button>
            <button
              onClick={onOpenBooking}
              id="header-book-btn"
              className={`px-4 py-2 border transition-all cursor-pointer ${
                isScrolled
                  ? 'border-[#1E231F] text-[#1E231F] hover:bg-[#1E231F] hover:text-white'
                  : 'border-white/80 text-white bg-white/10 hover:bg-white hover:text-[#1E231F]'
              }`}
            >
              Reserve
            </button>
          </div>

          {/* Hamburger Menu Toggle Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-2 transition-colors cursor-pointer rounded-sm focus:outline-none ${
              isScrolled ? 'text-[#1E231F] hover:bg-black/5' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {isMenuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Slide-over Full Drawer Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              className="w-full max-w-md bg-[#F8F7F4] text-[#1E231F] h-full shadow-2xl flex flex-col justify-between p-8 sm:p-10 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E8E6DF] pb-6">
                  <div>
                    <span className="font-serif text-xl tracking-[0.2em] uppercase font-light text-[#1E231F]">
                      LUXE RETREAT
                    </span>
                    <p className="text-xs text-[#7A837C] tracking-wider mt-1">
                      A sanctuary of organic sophistication
                    </p>
                  </div>
                  <button
                    id="close-drawer-btn"
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 text-[#1E231F] hover:bg-[#ECEAE3] rounded-full transition-colors cursor-pointer"
                  >
                    <X size={24} strokeWidth={1.5} />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="mt-8 space-y-5">
                  <div>
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        scrollToSection('sanctuaries');
                      }}
                      className="w-full text-left font-serif text-2xl sm:text-3xl text-[#1E231F] hover:text-[#8A6B3D] transition-colors py-2 flex items-center justify-between group cursor-pointer"
                    >
                      <span>Sanctuaries</span>
                      <span className="text-xs font-sans tracking-widest text-[#8A6B3D] uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore
                      </span>
                    </button>
                  </div>

                  <div>
                    <button
                      onClick={() => handleNavClick(onOpenAllRooms)}
                      className="w-full text-left font-serif text-2xl sm:text-3xl text-[#1E231F] hover:text-[#8A6B3D] transition-colors py-2 flex items-center justify-between group cursor-pointer"
                    >
                      <span>Suites & Villas</span>
                      <span className="text-xs font-sans tracking-widest text-[#8A6B3D] uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        All Rooms
                      </span>
                    </button>
                  </div>

                  <div>
                    <button
                      onClick={() => handleNavClick(onOpenStory)}
                      className="w-full text-left font-serif text-2xl sm:text-3xl text-[#1E231F] hover:text-[#8A6B3D] transition-colors py-2 flex items-center justify-between group cursor-pointer"
                    >
                      <span>Our Story</span>
                      <span className="text-xs font-sans tracking-widest text-[#8A6B3D] uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        Philosophy
                      </span>
                    </button>
                  </div>

                  <div>
                    <button
                      onClick={() => handleNavClick(onOpenExperiences)}
                      className="w-full text-left font-serif text-2xl sm:text-3xl text-[#1E231F] hover:text-[#8A6B3D] transition-colors py-2 flex items-center justify-between group cursor-pointer"
                    >
                      <span>Experiences & Spa</span>
                      <span className="text-xs font-sans tracking-widest text-[#8A6B3D] uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        Wellness
                      </span>
                    </button>
                  </div>

                  <div>
                    <button
                      onClick={() => handleNavClick(onOpenLocation)}
                      className="w-full text-left font-serif text-2xl sm:text-3xl text-[#1E231F] hover:text-[#8A6B3D] transition-colors py-2 flex items-center justify-between group cursor-pointer"
                    >
                      <span>Location & Reserve</span>
                      <span className="text-xs font-sans tracking-widest text-[#8A6B3D] uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        Map & Trails
                      </span>
                    </button>
                  </div>
                </nav>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="pt-8 border-t border-[#E8E6DF] space-y-4">
                <button
                  id="drawer-book-stay-btn"
                  onClick={() => handleNavClick(onOpenBooking)}
                  className="w-full bg-[#1F3024] hover:bg-[#2A4030] text-white py-3.5 px-6 text-xs uppercase tracking-[0.18em] font-medium transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Calendar size={15} />
                  <span>Reserve a Sanctuary</span>
                </button>

                <div className="flex items-center justify-between text-xs text-[#5C645D] pt-2">
                  <div className="flex items-center space-x-2">
                    <Compass size={14} />
                    <span>Private Alpine Valley</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone size={14} />
                    <span>+1 (800) 589-3738</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
