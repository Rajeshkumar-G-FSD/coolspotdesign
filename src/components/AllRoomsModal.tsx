import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Filter, Users, ArrowRight } from 'lucide-react';
import { Room } from '../types';

interface AllRoomsModalProps {
  isOpen: boolean;
  rooms: Room[];
  onClose: () => void;
  onSelectRoom: (room: Room) => void;
  onBookRoom: (room: Room) => void;
}

export const AllRoomsModal: React.FC<AllRoomsModalProps> = ({
  isOpen,
  rooms,
  onClose,
  onSelectRoom,
  onBookRoom,
}) => {
  const [filterGuest, setFilterGuest] = useState<number | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(1000);

  if (!isOpen) return null;

  const filteredRooms = rooms.filter((r) => {
    if (filterGuest !== 'all' && r.specs.guests < filterGuest) return false;
    if (r.pricePerNight > maxPrice) return false;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative bg-[#F8F7F4] text-[#1E231F] w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl border border-[#E8E6DF] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-[#E8E6DF] flex items-center justify-between sticky top-0 bg-[#F8F7F4]/95 backdrop-blur-md z-20">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B3D] font-semibold">
              The Collection
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1E231F] mt-1">
              Sanctuaries & Suites
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 hover:bg-[#ECE9E1] rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-6 sm:px-8 py-4 bg-[#EFECE6] border-b border-[#E8E6DF] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center space-x-2 text-[#5C645D]">
            <Filter size={15} />
            <span className="font-medium uppercase tracking-wider">Filter By:</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-[#5C645D]">Capacity:</span>
              <select
                value={filterGuest}
                onChange={(e) => setFilterGuest(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="bg-white border border-[#D5D2C9] rounded px-3 py-1 text-xs text-[#1E231F] focus:outline-none"
              >
                <option value="all">All Capacities</option>
                <option value="2">2+ Guests</option>
                <option value="3">3+ Guests</option>
                <option value="4">4+ Guests</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-[#5C645D]">Max Price:</span>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="bg-white border border-[#D5D2C9] rounded px-3 py-1 text-xs text-[#1E231F] focus:outline-none"
              >
                <option value="1000">Any Tariff</option>
                <option value="500">Under $500/night</option>
                <option value="600">Under $600/night</option>
                <option value="700">Under $700/night</option>
              </select>
            </div>
          </div>
        </div>

        {/* Room Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="group bg-white rounded-xl overflow-hidden border border-[#E8E6DF] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E8E6DF]">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {room.badge && (
                  <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-serif italic px-3 py-1 rounded-md text-[#223326]">
                    {room.badge}
                  </span>
                )}
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl text-[#1E231F]">{room.name}</h3>
                    <div className="flex items-center text-xs text-[#7A837C] space-x-1">
                      <Users size={14} />
                      <span>{room.specs.guests} Guests</span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5C645D] font-light leading-relaxed">
                    {room.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F0ECE4] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#7A837C]">From</div>
                    <div className="text-lg font-serif text-[#8A6B3D] font-medium">
                      ${room.pricePerNight}{' '}
                      <span className="text-[11px] font-sans text-[#7A837C]">/ night</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        onClose();
                        onSelectRoom(room);
                      }}
                      className="border border-[#1E231F] text-[#1E231F] hover:bg-[#1E231F] hover:text-white px-4 py-1.5 text-xs font-medium uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        onBookRoom(room);
                      }}
                      className="bg-[#1F3024] hover:bg-[#2C4434] text-white px-4 py-1.5 text-xs font-medium uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
                    >
                      Book
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
