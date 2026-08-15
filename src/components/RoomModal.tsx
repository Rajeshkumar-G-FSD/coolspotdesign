import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Users, Maximize, Bed, Eye, Sparkles, ChevronRight, Calendar } from 'lucide-react';
import { Room } from '../types';

interface RoomModalProps {
  room: Room | null;
  onClose: () => void;
  onBookRoom: (room: Room) => void;
}

export const RoomModal: React.FC<RoomModalProps> = ({ room, onClose, onBookRoom }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!room) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative bg-[#F8F7F4] text-[#1E231F] w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl border border-[#E8E6DF] flex flex-col"
        >
          {/* Close button */}
          <button
            id="close-room-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {/* Hero Image & Gallery Showcase */}
          <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full bg-[#1E231F] overflow-hidden">
            <img
              src={room.gallery[activeImageIndex] || room.image}
              alt={room.name}
              className="w-full h-full object-cover transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Title & Badge Overlay */}
            <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                {room.badge && (
                  <span className="inline-block bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1 rounded-md mb-2 border border-white/30">
                    {room.badge}
                  </span>
                )}
                <h2 className="font-serif text-2xl sm:text-4xl text-white font-normal leading-tight">
                  {room.name}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 font-light mt-1 max-w-lg">
                  {room.subtitle}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <div className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Tariff
                </div>
                <div className="text-2xl font-serif text-white">
                  ${room.pricePerNight} <span className="text-xs font-sans text-white/70 font-light">/ night</span>
                </div>
              </div>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          {room.gallery.length > 1 && (
            <div className="flex gap-2 p-4 bg-[#EFECE6] overflow-x-auto border-b border-[#E8E6DF]">
              {room.gallery.map((imgUrl, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={`relative w-20 h-14 shrink-0 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === i ? 'border-[#8A6B3D] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${room.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Modal Content Details */}
          <div className="p-6 sm:p-8 space-y-8 flex-1">
            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-white rounded-xl border border-[#E8E6DF]">
              <div className="flex items-center space-x-3">
                <Maximize size={18} className="text-[#8A6B3D]" />
                <div>
                  <div className="text-[10px] uppercase text-[#7A837C] tracking-wider font-semibold">Area</div>
                  <div className="text-xs sm:text-sm font-medium text-[#1E231F]">{room.specs.sqft} sq ft</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Users size={18} className="text-[#8A6B3D]" />
                <div>
                  <div className="text-[10px] uppercase text-[#7A837C] tracking-wider font-semibold">Capacity</div>
                  <div className="text-xs sm:text-sm font-medium text-[#1E231F]">{room.specs.guests} Guests</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Bed size={18} className="text-[#8A6B3D]" />
                <div>
                  <div className="text-[10px] uppercase text-[#7A837C] tracking-wider font-semibold">Bedding</div>
                  <div className="text-xs sm:text-sm font-medium text-[#1E231F]">{room.specs.bed}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Eye size={18} className="text-[#8A6B3D]" />
                <div>
                  <div className="text-[10px] uppercase text-[#7A837C] tracking-wider font-semibold">Vista</div>
                  <div className="text-xs sm:text-sm font-medium text-[#1E231F]">{room.specs.view}</div>
                </div>
              </div>
            </div>

            {/* Description Narrative */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A6B3D]">
                Sanctuary Overview
              </h4>
              <p className="text-sm sm:text-base text-[#4A524B] font-light leading-relaxed">
                {room.longDescription}
              </p>
            </div>

            {/* Amenities Grid */}
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A6B3D]">
                Sanctuary Inclusions & Craft
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#384239]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#8A6B3D] mt-2 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Complimentary Experiences Included */}
            <div className="bg-[#EFECE6] p-5 rounded-xl space-y-3 border border-[#E5E2D9]">
              <div className="flex items-center space-x-2 text-[#223326]">
                <Sparkles size={16} className="text-[#8A6B3D]" />
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em]">
                  Complimentary With Your Stay
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4A524B]">
                {room.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <Check size={14} className="text-[#223326] shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Bar */}
          <div className="p-6 bg-white border-t border-[#E8E6DF] flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0 z-10">
            <div>
              <div className="text-xs text-[#7A837C]">Total per night</div>
              <div className="text-2xl font-serif text-[#1E231F]">
                ${room.pricePerNight}{' '}
                <span className="text-xs font-sans text-[#7A837C] font-light">inclusive of breakfast & spa</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-1/2 sm:w-auto px-5 py-3 border border-[#D5D2C9] text-xs uppercase tracking-widest text-[#4A524B] hover:bg-[#F8F7F4] rounded-xs cursor-pointer transition-colors"
              >
                Close
              </button>
              <button
                id="modal-reserve-sanctuary-btn"
                onClick={() => {
                  onClose();
                  onBookRoom(room);
                }}
                className="w-1/2 sm:w-auto bg-[#1F3024] hover:bg-[#2C4434] text-white px-7 py-3 text-xs uppercase tracking-[0.18em] font-medium transition-colors flex items-center justify-center space-x-2 rounded-xs shadow-md cursor-pointer"
              >
                <Calendar size={14} />
                <span>Reserve Sanctuary</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
