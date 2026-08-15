import React from 'react';
import { motion } from 'motion/react';
import { X, Sparkles, Heart, Trees, Compass } from 'lucide-react';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'story' | 'sustainability';
}

export const StoryModal: React.FC<StoryModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'story',
}) => {
  const [activeTab, setActiveTab] = React.useState<'story' | 'sustainability'>(initialTab);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative bg-[#F8F7F4] text-[#1E231F] w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl border border-[#E8E6DF] flex flex-col"
      >
        {/* Modal Header */}
        <div className="p-6 sm:p-8 border-b border-[#E8E6DF] flex items-center justify-between sticky top-0 bg-[#F8F7F4]/95 backdrop-blur-md z-20">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B3D] font-semibold">
              Heritage & Ethos
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1E231F] mt-0.5">
              {activeTab === 'story' ? 'Rooted in Nature' : 'Sustainable Luxury'}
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

        {/* Tab Switcher */}
        <div className="flex border-b border-[#E8E6DF] bg-[#EFECE6] px-6 sm:px-8">
          <button
            onClick={() => setActiveTab('story')}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-[0.16em] border-b-2 transition-colors cursor-pointer ${
              activeTab === 'story'
                ? 'border-[#8A6B3D] text-[#1E231F]'
                : 'border-transparent text-[#7A837C] hover:text-[#1E231F]'
            }`}
          >
            Our Story
          </button>
          <button
            onClick={() => setActiveTab('sustainability')}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-[0.16em] border-b-2 transition-colors cursor-pointer ${
              activeTab === 'sustainability'
                ? 'border-[#8A6B3D] text-[#1E231F]'
                : 'border-transparent text-[#7A837C] hover:text-[#1E231F]'
            }`}
          >
            Sustainable Luxury
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 space-y-6 flex-1 text-sm sm:text-base text-[#4A524B] font-light leading-relaxed">
          {activeTab === 'story' ? (
            <div className="space-y-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6">
                <img
                  src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85"
                  alt="Luxe Retreat Architecture nestled in forest"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-2xl text-[#1E231F]">
                  The Architecture of Quietude
                </h3>
                <p>
                  Luxe Retreat was conceived as an antidote to the frenetic pace of contemporary life.
                  Founded in an untouched 400-acre mountain valley, our philosophy is anchored in the
                  Japanese concept of <em>Shinrin-yoku</em> (forest bathing) and contemporary biophilic
                  design.
                </p>
                <p>
                  Every suite, pavilion, and pathway was positioned following the natural contours of the
                  landscape. No ancient trees were felled during construction; rather, the cantilevered
                  cedar structures weave between centuries-old pines and granite boulders.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#E8E6DF] space-y-3">
                <div className="font-serif italic text-lg text-[#1E231F]">
                  "We did not build on the land; we allowed the landscape to dictate the shelter."
                </div>
                <div className="text-xs uppercase tracking-widest text-[#8A6B3D] font-semibold">
                  — Elena Rostova, Lead Biophilic Architect
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6">
                <img
                  src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85"
                  alt="Ancient wilderness canopy and conservation reserve"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-2xl text-[#1E231F]">
                  Designed to Leave No Trace
                </h3>
                <p>
                  True luxury should enrich the world it inhabits. At Luxe Retreat, sustainability is not
                  an afterthought or a checklist—it is the foundational premise of our existence.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-xl border border-[#E8E6DF] space-y-2">
                  <div className="flex items-center space-x-2 text-[#223326]">
                    <Trees size={16} className="text-[#8A6B3D]" />
                    <span className="font-medium text-xs uppercase tracking-wider text-[#1E231F]">
                      400-Acre Wildlife Corridor
                    </span>
                  </div>
                  <p className="text-xs text-[#5C645D]">
                    Over 92% of the property remains completely undisturbed to protect native black bear,
                    elk, and eagle habitats.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#E8E6DF] space-y-2">
                  <div className="flex items-center space-x-2 text-[#223326]">
                    <Compass size={16} className="text-[#8A6B3D]" />
                    <span className="font-medium text-xs uppercase tracking-wider text-[#1E231F]">
                      Off-Grid Energy Matrix
                    </span>
                  </div>
                  <p className="text-xs text-[#5C645D]">
                    Powered 100% by subterranean geothermal temperature regulation and micro-hydro
                    turbines on the alpine creek.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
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
