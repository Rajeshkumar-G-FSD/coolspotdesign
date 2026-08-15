import React from 'react';
import { motion } from 'motion/react';
import { X, Clock, Sparkles, Compass } from 'lucide-react';
import { RETREAT_EXPERIENCES } from '../data/retreatData';

interface ExperiencesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookNow: () => void;
}

export const ExperiencesModal: React.FC<ExperiencesModalProps> = ({
  isOpen,
  onClose,
  onBookNow,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative bg-[#F8F7F4] text-[#1E231F] w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl border border-[#E8E6DF] flex flex-col"
      >
        <div className="p-6 sm:p-8 border-b border-[#E8E6DF] flex items-center justify-between sticky top-0 bg-[#F8F7F4]/95 backdrop-blur-md z-20">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B3D] font-semibold">
              Curated Immersions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1E231F] mt-0.5">
              Attractions & Wilderness Experiences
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RETREAT_EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="bg-white rounded-xl overflow-hidden border border-[#E8E6DF] shadow-xs flex flex-col justify-between"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E8E6DF]">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#8A6B3D] font-semibold">
                      <span>{exp.category}</span>
                      <div className="flex items-center space-x-1 text-[#7A837C]">
                        <Clock size={12} />
                        <span>{exp.duration}</span>
                      </div>
                    </div>
                    <h3 className="font-serif text-lg text-[#1E231F] font-normal leading-snug">
                      {exp.title}
                    </h3>
                    <p className="text-xs text-[#5C645D] font-light leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#EFECE6] p-6 rounded-xl border border-[#E8E6DF] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-serif text-xl text-[#1E231F]">Private Wilderness Concierge</h4>
              <p className="text-xs text-[#5C645D] font-light">
                All retreat guests receive personalized daily itinerary curation and equipment.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                onBookNow();
              }}
              className="bg-[#1F3024] hover:bg-[#2C4434] text-white px-6 py-2.5 text-xs uppercase tracking-widest rounded-xs transition-colors shrink-0 cursor-pointer"
            >
              Reserve With Experience
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
