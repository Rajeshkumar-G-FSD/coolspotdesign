import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Sun, Droplets, ShieldCheck } from 'lucide-react';

interface SustainableLuxurySectionProps {
  onLearnMore: () => void;
}

export const SustainableLuxurySection: React.FC<SustainableLuxurySectionProps> = ({
  onLearnMore,
}) => {
  return (
    <section id="sustainable-luxury" className="bg-[#F8F7F4] py-16 sm:py-24 px-6 sm:px-8 border-t border-[#EAE8E0]">
      <div className="max-w-2xl mx-auto text-left space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1E231F] tracking-tight">
            Sustainable Luxury
          </h2>

          <p className="text-sm sm:text-base text-[#4A524B] font-light leading-relaxed">
            Immerse yourself in spaces crafted from locally sourced materials, powered by renewable
            energy, designed to leave no trace.
          </p>

          <div className="pt-2">
            <button
              id="sustainable-learn-more-btn"
              onClick={onLearnMore}
              className="inline-block text-xs font-semibold tracking-[0.2em] text-[#8A6B3D] hover:text-[#5C4523] uppercase py-1 transition-colors cursor-pointer border-b border-transparent hover:border-[#8A6B3D]"
            >
              LEARN MORE
            </button>
          </div>
        </motion.div>

        {/* Subtle Sustainability Pillars Indicator */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#ECE9E0]">
          <div className="flex flex-col space-y-1.5">
            <div className="flex items-center space-x-2 text-[#2E3C30]">
              <Sun size={16} />
              <span className="text-xs font-medium uppercase tracking-wider">100% Solar</span>
            </div>
            <p className="text-[11px] text-[#6E7770]">Renewable off-grid micro-hydro & solar</p>
          </div>

          <div className="flex flex-col space-y-1.5">
            <div className="flex items-center space-x-2 text-[#2E3C30]">
              <Leaf size={16} />
              <span className="text-xs font-medium uppercase tracking-wider">Zero Waste</span>
            </div>
            <p className="text-[11px] text-[#6E7770]">Closed loop composting & recycling</p>
          </div>

          <div className="flex flex-col space-y-1.5">
            <div className="flex items-center space-x-2 text-[#2E3C30]">
              <Droplets size={16} />
              <span className="text-xs font-medium uppercase tracking-wider">Pure Spring</span>
            </div>
            <p className="text-[11px] text-[#6E7770]">Natural mountain spring water filtration</p>
          </div>

          <div className="flex flex-col space-y-1.5">
            <div className="flex items-center space-x-2 text-[#2E3C30]">
              <ShieldCheck size={16} />
              <span className="text-xs font-medium uppercase tracking-wider">400+ Acres</span>
            </div>
            <p className="text-[11px] text-[#6E7770]">Protected virgin wilderness reserve</p>
          </div>
        </div>
      </div>
    </section>
  );
};
