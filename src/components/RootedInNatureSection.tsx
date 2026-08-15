import React from 'react';
import { motion } from 'motion/react';

interface RootedInNatureSectionProps {
  onOpenStory: () => void;
}

export const RootedInNatureSection: React.FC<RootedInNatureSectionProps> = ({ onOpenStory }) => {
  return (
    <section id="rooted-in-nature" className="w-full">
      {/* Immersive Full Boardwalk Lake Forest Image */}
      <div className="relative w-full h-[65vh] sm:h-[80vh] min-h-[420px] overflow-hidden bg-[#2D3830]">
        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2000&q=85"
          alt="Lush forest boardwalk path through misty woods"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        {/* Soft gradient edge transition */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
      </div>

      {/* Narrative Section Card */}
      <div className="bg-[#F8F7F4] py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-2xl mx-auto text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1E231F] tracking-tight">
              Rooted in Nature
            </h2>

            <p className="text-sm sm:text-base text-[#4A524B] font-light leading-relaxed">
              Every element of Luxe Retreat is designed to foster a profound connection with the
              surrounding wilderness, without compromising on comfort.
            </p>

            <div className="pt-2">
              <button
                id="rooted-our-story-btn"
                onClick={onOpenStory}
                className="inline-block text-xs font-semibold tracking-[0.2em] text-[#8A6B3D] hover:text-[#5C4523] uppercase py-1 transition-colors cursor-pointer border-b border-transparent hover:border-[#8A6B3D]"
              >
                OUR STORY
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
