import React from 'react';
import { motion } from 'motion/react';
import { Room } from '../types';

interface SanctuariesSectionProps {
  rooms: Room[];
  onSelectRoom: (room: Room) => void;
  onViewAllRooms: () => void;
}

export const SanctuariesSection: React.FC<SanctuariesSectionProps> = ({
  rooms,
  onSelectRoom,
  onViewAllRooms,
}) => {
  const [featured, ...rest] = rooms;

  return (
    <section id="sanctuaries" className="py-20 sm:py-28 px-5 sm:px-8 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="text-left mb-12 sm:mb-16">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1E231F] tracking-tight">
          Sanctuaries
        </h2>
        <p className="text-sm sm:text-base text-[#5C645D] font-light mt-2 tracking-wide">
          Every room category at Coolspot Cottage, Munnar.
        </p>
      </div>

      <div className="space-y-8 sm:space-y-10">
        {/* Featured Category — full-width showcase for the top room */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="group bg-white rounded-2xl overflow-hidden border border-[#EBE8DF] shadow-xs hover:shadow-md transition-all duration-300 grid grid-cols-1 sm:grid-cols-2"
          >
            {/* Image Container with Inner Overlay Badge */}
            <div className="relative aspect-[4/3] sm:aspect-auto w-full overflow-hidden bg-[#E8E6DF]">
              <img
                src={featured.image}
                alt={featured.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              {featured.badge && (
                <div className="absolute bottom-4 left-4 z-10">
                  <span className="inline-block bg-white/85 backdrop-blur-md text-[#2B352D] text-xs font-serif italic px-4 py-1.5 rounded-lg shadow-xs border border-white/60">
                    {featured.badge}
                  </span>
                </div>
              )}
            </div>

            {/* Content Container */}
            <div className="p-6 sm:p-9 flex flex-col justify-center flex-1 space-y-5">
              <div className="space-y-3">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#8A6B3D] uppercase">
                  Most Requested
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#1E231F] font-normal leading-snug group-hover:text-[#8A6B3D] transition-colors">
                  {featured.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C645D] font-light leading-relaxed">
                  {featured.subtitle}
                </p>
              </div>

              {/* Card Footer: Price and View Button */}
              <div className="pt-4 flex items-center justify-between border-t border-[#F2EFE9]">
                <div className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#8A6B3D] uppercase">
                  FROM ${featured.pricePerNight} / NIGHT
                </div>

                <button
                  id={`view-room-btn-${featured.id}`}
                  onClick={() => onSelectRoom(featured)}
                  className="border border-[#1E231F] text-[#1E231F] hover:bg-[#1E231F] hover:text-white px-5 py-1.5 text-xs font-medium tracking-widest uppercase transition-all duration-200 cursor-pointer rounded-xs"
                >
                  VIEW
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Remaining Categories — compact grid matching the same card language */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
          {rest.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group bg-white rounded-2xl overflow-hidden border border-[#EBE8DF] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col"
            >
              {/* Image Container with Inner Overlay Badge */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8E6DF]">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {room.badge && (
                  <div className="absolute bottom-4 left-4 z-10">
                    <span className="inline-block bg-white/85 backdrop-blur-md text-[#2B352D] text-xs font-serif italic px-4 py-1.5 rounded-lg shadow-xs border border-white/60">
                      {room.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Content Container */}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-5">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-[#1E231F] font-normal leading-snug group-hover:text-[#8A6B3D] transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C645D] font-light leading-relaxed line-clamp-2">
                    {room.description}
                  </p>
                </div>

                {/* Card Footer: Price and View Button */}
                <div className="pt-2 flex items-center justify-between border-t border-[#F2EFE9]">
                  <div className="text-[11px] font-semibold tracking-[0.14em] text-[#8A6B3D] uppercase">
                    FROM ${room.pricePerNight}
                  </div>

                  <button
                    id={`view-room-btn-${room.id}`}
                    onClick={() => onSelectRoom(room)}
                    className="border border-[#1E231F] text-[#1E231F] hover:bg-[#1E231F] hover:text-white px-4 py-1.5 text-xs font-medium tracking-widest uppercase transition-all duration-200 cursor-pointer rounded-xs"
                  >
                    VIEW
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* VIEW ALL ROOMS CTA Link */}
      <div className="mt-12 sm:mt-16 text-center">
        <button
          id="view-all-rooms-cta"
          onClick={onViewAllRooms}
          className="inline-block text-xs sm:text-xs font-semibold tracking-[0.2em] text-[#8A6B3D] hover:text-[#5C4523] uppercase py-2 transition-colors cursor-pointer border-b border-transparent hover:border-[#8A6B3D]"
        >
          VIEW ALL ROOMS
        </button>
      </div>
    </section>
  );
};
