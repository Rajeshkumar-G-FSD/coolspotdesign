import React from 'react';
import { motion } from 'motion/react';
import { X, MapPin, Navigation, Car, Plane, Mountain } from 'lucide-react';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative bg-[#F8F7F4] text-[#1E231F] w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl border border-[#E8E6DF] flex flex-col"
      >
        <div className="p-6 sm:p-8 border-b border-[#E8E6DF] flex items-center justify-between sticky top-0 bg-[#F8F7F4]/95 backdrop-blur-md z-20">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B3D] font-semibold">
              The Sanctuary Grounds
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1E231F] mt-0.5">
              Location & Arrival
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#ECE9E1] rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8 flex-1">
          {/* Map Preview Aesthetic Card */}
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#2D3830] border border-[#E8E6DF]">
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
              alt="Aerial valley view of retreat sanctuary location"
              className="w-full h-full object-cover opacity-85"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-radial from-transparent to-black/60" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white">
              <div className="w-12 h-12 rounded-full bg-[#1F3024]/90 backdrop-blur-md border border-white/40 flex items-center justify-center mb-3 shadow-lg">
                <MapPin size={22} className="text-[#D4AF37]" />
              </div>
              <div className="font-serif text-2xl font-normal">Luxe Retreat Valley</div>
              <div className="text-xs text-white/80 font-mono mt-1">
                47°45'18.2"N 121°08'44.1"W • Cascade Range
              </div>
            </div>
          </div>

          {/* Getting Here Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-white rounded-xl border border-[#E8E6DF] space-y-2">
              <div className="flex items-center space-x-2 text-[#223326]">
                <Plane size={18} className="text-[#8A6B3D]" />
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1E231F]">
                  By Air
                </span>
              </div>
              <p className="text-xs text-[#5C645D] leading-relaxed">
                90 minutes from Seattle-Tacoma International (SEA). Private helicopter landing pad on-site.
              </p>
            </div>

            <div className="p-5 bg-white rounded-xl border border-[#E8E6DF] space-y-2">
              <div className="flex items-center space-x-2 text-[#223326]">
                <Car size={18} className="text-[#8A6B3D]" />
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1E231F]">
                  Chauffeured EV
                </span>
              </div>
              <p className="text-xs text-[#5C645D] leading-relaxed">
                Complimentary luxury electric vehicle pickup available directly from regional airports and hotels.
              </p>
            </div>

            <div className="p-5 bg-white rounded-xl border border-[#E8E6DF] space-y-2">
              <div className="flex items-center space-x-2 text-[#223326]">
                <Mountain size={18} className="text-[#8A6B3D]" />
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1E231F]">
                  Scenic Pass
                </span>
              </div>
              <p className="text-xs text-[#5C645D] leading-relaxed">
                Drive via the alpine pine corridor with private gated access codes provided upon booking.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border-t border-[#E8E6DF] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#1F3024] text-white text-xs uppercase tracking-[0.16em] rounded-xs hover:bg-[#2C4434] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};
