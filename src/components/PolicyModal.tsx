import React from 'react';
import { motion } from 'motion/react';
import { X, Shield, FileText } from 'lucide-react';

interface PolicyModalProps {
  isOpen: boolean;
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ isOpen, type, onClose }) => {
  if (!isOpen || !type) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative bg-[#F8F7F4] text-[#1E231F] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-[#E8E6DF] flex flex-col"
      >
        <div className="p-6 sm:p-8 border-b border-[#E8E6DF] flex items-center justify-between sticky top-0 bg-[#F8F7F4]/95 backdrop-blur-md z-20">
          <div className="flex items-center space-x-3">
            {type === 'privacy' ? (
              <Shield size={22} className="text-[#8A6B3D]" />
            ) : (
              <FileText size={22} className="text-[#8A6B3D]" />
            )}
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1E231F]">
                {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#ECE9E1] rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-[#4A524B] leading-relaxed flex-1">
          {type === 'privacy' ? (
            <>
              <p>
                At Luxe Retreat, your privacy and peace of mind are held in the highest regard. We
                collect only essential guest information required to personalize your stay, secure
                reservations, and accommodate tailored dietary or wellness preferences.
              </p>
              <h4 className="font-serif text-base text-[#1E231F] font-semibold mt-4">
                1. Data Confidentiality & Security
              </h4>
              <p>
                We do not sell, license, or monetize guest personal records to third parties. All
                booking data and contact information are encrypted using industry-standard protocols.
              </p>
              <h4 className="font-serif text-base text-[#1E231F] font-semibold mt-4">
                2. Guest Discretion & Media
              </h4>
              <p>
                To preserve quietude and seclusion for all guests, commercial photography, drone
                flights, and public media recording are prohibited across the private sanctuary grounds
                without prior written approval.
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to Luxe Retreat. By booking a sanctuary or visiting the property, you agree to
                respect the natural flora, tranquil atmosphere, and retreat guidelines designed to
                preserve the wilderness environment.
              </p>
              <h4 className="font-serif text-base text-[#1E231F] font-semibold mt-4">
                1. Check-In & Check-Out Times
              </h4>
              <p>
                Sanctuary check-in begins at 3:00 PM. Check-out is at 11:00 AM. Early arrivals and late
                departures may be arranged with our concierge subject to availability.
              </p>
              <h4 className="font-serif text-base text-[#1E231F] font-semibold mt-4">
                2. Nature Preservation & Quietude
              </h4>
              <p>
                Luxe Retreat observes silent hours from 10:00 PM to 7:00 AM across all shared pavilions
                and open-air decks. Smoking is strictly prohibited across all forest trails and
                sanctuaries.
              </p>
            </>
          )}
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
