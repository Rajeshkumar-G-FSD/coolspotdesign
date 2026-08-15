import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SanctuariesSection } from './components/SanctuariesSection';
import { RootedInNatureSection } from './components/RootedInNatureSection';
import { SustainableLuxurySection } from './components/SustainableLuxurySection';
import { Footer } from './components/Footer';
import { RoomModal } from './components/RoomModal';
import { AllRoomsModal } from './components/AllRoomsModal';
import { BookingModal } from './components/BookingModal';
import { StoryModal } from './components/StoryModal';
import { ExperiencesModal } from './components/ExperiencesModal';
import { LocationModal } from './components/LocationModal';
import { PolicyModal } from './components/PolicyModal';
import { RETREAT_ROOMS } from './data/retreatData';
import { Room } from './types';

export default function App() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isAllRoomsOpen, setIsAllRoomsOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [storyInitialTab, setStoryInitialTab] = useState<'story' | 'sustainability'>('story');
  const [isExperiencesOpen, setIsExperiencesOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [policyType, setPolicyType] = useState<'privacy' | 'terms' | null>(null);

  const handleOpenBookingWithRoom = (room: Room) => {
    setSelectedRoom(room);
    setIsBookingOpen(true);
  };

  const handleOpenOurStory = () => {
    setStoryInitialTab('story');
    setIsStoryOpen(true);
  };

  const handleOpenSustainability = () => {
    setStoryInitialTab('sustainability');
    setIsStoryOpen(true);
  };

  const handleDiscoverMore = () => {
    const el = document.getElementById('sanctuaries');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#1E231F] font-sans flex flex-col justify-between selection:bg-[#2C3B2D] selection:text-white">
      {/* Top Header Navigation */}
      <Header
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenStory={handleOpenOurStory}
        onOpenLocation={() => setIsLocationOpen(true)}
        onOpenAllRooms={() => setIsAllRoomsOpen(true)}
        onOpenExperiences={() => setIsExperiencesOpen(true)}
      />

      {/* Main Page Layout matching user screenshots */}
      <main className="flex-1 w-full">
        {/* Hero Section: "Find Your Quietude" */}
        <Hero onDiscoverMore={handleDiscoverMore} />

        {/* Sanctuaries Section: Canopy Suite & Earth Villa */}
        <SanctuariesSection
          rooms={RETREAT_ROOMS}
          onSelectRoom={(room) => setSelectedRoom(room)}
          onViewAllRooms={() => setIsAllRoomsOpen(true)}
        />

        {/* Rooted in Nature Section */}
        <RootedInNatureSection onOpenStory={handleOpenOurStory} />

        {/* Sustainable Luxury Section */}
        <SustainableLuxurySection onLearnMore={handleOpenSustainability} />
      </main>

      {/* Footer */}
      <Footer
        onOpenLocation={() => setIsLocationOpen(true)}
        onOpenAttractions={() => setIsExperiencesOpen(true)}
        onOpenPrivacy={() => setPolicyType('privacy')}
        onOpenTerms={() => setPolicyType('terms')}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* Modals & Interactive Overlays */}
      <RoomModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onBookRoom={handleOpenBookingWithRoom}
      />

      <AllRoomsModal
        isOpen={isAllRoomsOpen}
        rooms={RETREAT_ROOMS}
        onClose={() => setIsAllRoomsOpen(false)}
        onSelectRoom={(room) => setSelectedRoom(room)}
        onBookRoom={handleOpenBookingWithRoom}
      />

      <BookingModal
        isOpen={isBookingOpen}
        selectedRoom={selectedRoom}
        onClose={() => setIsBookingOpen(false)}
      />

      <StoryModal
        isOpen={isStoryOpen}
        initialTab={storyInitialTab}
        onClose={() => setIsStoryOpen(false)}
      />

      <ExperiencesModal
        isOpen={isExperiencesOpen}
        onClose={() => setIsExperiencesOpen(false)}
        onBookNow={() => setIsBookingOpen(true)}
      />

      <LocationModal
        isOpen={isLocationOpen}
        onClose={() => setIsLocationOpen(false)}
      />

      <PolicyModal
        isOpen={policyType !== null}
        type={policyType}
        onClose={() => setPolicyType(null)}
      />
    </div>
  );
}
