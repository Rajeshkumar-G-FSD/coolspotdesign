import React from 'react';

interface FooterProps {
  onOpenLocation: () => void;
  onOpenAttractions: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLocation,
  onOpenAttractions,
  onOpenPrivacy,
  onOpenTerms,
  onOpenBooking,
}) => {
  return (
    <footer id="main-footer" className="bg-[#F8F7F4] pt-20 pb-16 px-6 sm:px-8 border-t border-[#E8E6DF]">
      <div className="max-w-xl mx-auto flex flex-col items-center text-center space-y-10">
        {/* Brand & Tagline */}
        <div className="space-y-3 flex flex-col items-center">
          <img
            src="/images/coolspot_roundlogo-removebg-preview.png"
            alt="Coolspot Cottage"
            className="h-24 w-24 sm:h-28 sm:w-28 rounded-full shadow-sm"
          />
          <p className="text-xs sm:text-sm text-[#5C645D] font-light tracking-wide">
            Relax, Refresh, Reconnect with Nature.
          </p>
        </div>

        {/* Navigation Links list */}
        <nav className="flex flex-col items-center space-y-5 text-xs sm:text-sm text-[#384239] font-light tracking-wide">
          <button
            id="footer-location-btn"
            onClick={onOpenLocation}
            className="hover:text-[#8A6B3D] transition-colors cursor-pointer"
          >
            Location
          </button>
          <button
            id="footer-attractions-btn"
            onClick={onOpenAttractions}
            className="hover:text-[#8A6B3D] transition-colors cursor-pointer"
          >
            Attractions
          </button>
          <button
            id="footer-privacy-btn"
            onClick={onOpenPrivacy}
            className="hover:text-[#8A6B3D] transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            id="footer-terms-btn"
            onClick={onOpenTerms}
            className="hover:text-[#8A6B3D] transition-colors cursor-pointer"
          >
            Terms of Service
          </button>
          <button
            id="footer-booking-btn"
            onClick={onOpenBooking}
            className="hover:text-[#8A6B3D] transition-colors cursor-pointer font-medium text-[#1E231F]"
          >
            Booking
          </button>
        </nav>

        {/* Divider & Copyright */}
        <div className="w-full pt-10 border-t border-[#EAE8E0]">
          <p className="text-[11px] sm:text-xs text-[#7A837C] font-light tracking-wider">
            © {new Date().getFullYear()} Coolspot Cottage. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
