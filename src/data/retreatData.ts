import { Room, Experience } from '../types';

export const RETREAT_ROOMS: Room[] = [
  {
    id: 'mountain-view-room',
    badge: 'Room 101 · Glass House',
    name: 'Mountain View Room',
    subtitle: 'Bright upper-floor room with a dedicated all-glass sit-out facing the hills.',
    description: 'Bright rooms framing Munnar’s rolling hills, paired with our signature glass house sit-out.',
    longDescription:
      'Set on the upper floor of the cottage, the Mountain View Room opens onto a dedicated glass house — a light-filled sit-out wrapped in windows on every side. Large panes fill the room with daylight and cool hill-station air, making it the best spot on the property for sunrise mist over the valley and clear night skies.',
    pricePerNight: 45,
    image: '/images/coolspot_mountainview_bedroom_101.jpeg',
    gallery: [
      '/images/coolspot_mountainview_bedroom_101.jpeg',
      '/images/coolspot_glasshouse_bedroom.jpeg',
      '/images/coolspot_glasshouse_restroom.jpeg',
    ],
    specs: {
      sqft: 180,
      guests: 2,
      bed: 'Double Bed',
      view: 'Mountain & Valley View',
    },
    amenities: [
      'Private all-glass sit-out (Glass House)',
      'Attached western bathroom',
      'Hot & cold running water',
      'Large windows with hill views',
      'Complimentary Wi-Fi',
      'Daily housekeeping',
    ],
    features: [
      'Walking distance to Munnar town',
      'Free on-site parking',
      '24-hour caretaker support',
    ],
  },
  {
    id: 'deluxe-family-room',
    badge: 'Room 102 · 103',
    name: 'Deluxe Family Room',
    subtitle: 'Spacious rooms with room to spread out, built for families and small groups.',
    description: 'Roomy interiors and flexible bedding, ideal for families travelling together.',
    longDescription:
      'Our Deluxe Family Rooms offer generous floor space and flexible bedding arrangements, giving families and small groups a comfortable base to return to after a day exploring Munnar’s tea gardens, waterfalls, and viewpoints.',
    pricePerNight: 55,
    image: '/images/coolspot_deluxeroom_bedroom_102.jpeg',
    gallery: [
      '/images/coolspot_deluxeroom_bedroom_102.jpeg',
      '/images/coolspot_deluxeroom_bedroom_103.jpeg',
      '/images/coolspot_deluxeroom_restroom_102.jpeg',
    ],
    specs: {
      sqft: 220,
      guests: 4,
      bed: 'Double Bed + Extra Mattress',
      view: 'Garden & Street View',
    },
    amenities: [
      'Extra floor space for families',
      'Attached western bathroom',
      'Hot & cold running water',
      'Complimentary Wi-Fi',
      'Daily housekeeping',
    ],
    features: [
      'Flexible extra bedding on request',
      'Walking distance to Munnar town',
      'Free on-site parking',
    ],
  },
  {
    id: 'extra-cot-bed-room',
    badge: 'Room 104',
    name: 'Extra Cot Bed Room',
    subtitle: 'A comfortable room with an additional cot bed for a third guest.',
    description: 'A flexible room with an extra cot bed, well suited to small families or groups of three.',
    longDescription:
      'The Extra Cot Bed Room pairs a comfortable double bed with an additional cot, making it a practical choice for a small family or three friends travelling together without needing two separate rooms.',
    pricePerNight: 40,
    image: '/images/coolspot_extracotroom_bedroom_104.jpeg',
    gallery: [
      '/images/coolspot_extracotroom_bedroom_104.jpeg',
      '/images/coolspot_extracot_restroom_104.jpeg',
    ],
    specs: {
      sqft: 190,
      guests: 3,
      bed: 'Double Bed + Extra Cot',
      view: 'Street View',
    },
    amenities: [
      'Additional cot bed included',
      'Attached western bathroom',
      'Hot & cold running water',
      'Complimentary Wi-Fi',
      'Daily housekeeping',
    ],
    features: [
      'Walking distance to Munnar town',
      'Free on-site parking',
      '24-hour caretaker support',
    ],
  },
  {
    id: 'budget-room',
    badge: 'Rooms 105–108',
    name: 'Budget Room',
    subtitle: 'Simple, clean rooms for travellers who just need a comfortable place to rest.',
    description: 'Simple, comfortable rooms for travellers who want a clean, no-frills stay close to town.',
    longDescription:
      'Four identical Budget Rooms (105 through 108) offer a straightforward, comfortable stay at the most accessible tariff on the property — a clean double bed and attached bathroom, steps from Munnar’s main town.',
    pricePerNight: 25,
    image: '/images/coolspot_budgetroom_bedroom_105.png',
    gallery: [
      '/images/coolspot_budgetroom_bedroom_105.png',
      '/images/coolspot_budgetroom_bedroom_106.jpeg',
      '/images/coolspot_budgetroom_bedroom_107.png',
      '/images/coolspot_budgetroom_bedroom_108.png',
      '/images/coolspot_budgetroom_restroom_105.png',
    ],
    specs: {
      sqft: 150,
      guests: 2,
      bed: 'Double Bed',
      view: 'Street / Courtyard View',
    },
    amenities: [
      'Attached western bathroom',
      'Hot & cold running water',
      'Complimentary Wi-Fi',
      'Daily housekeeping',
    ],
    features: [
      'Best value on the property',
      'Walking distance to Munnar town',
      'Free on-site parking',
    ],
  },
];

export const RETREAT_EXPERIENCES: Experience[] = [
  {
    id: 'forest-bathing',
    title: 'Dawn Forest Bathing (Shinrin-yoku)',
    category: 'Mindfulness & Wellness',
    duration: '90 Minutes',
    description:
      'Awaken your senses with our resident naturalist on a mindful walk through ancient cedar groves, practicing breathwork and sensory reconnection.',
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'thermal-baths',
    title: 'Private Mineral Thermal Soaking',
    category: 'Therapeutic Spa',
    duration: '2 Hours',
    description:
      'Soak in natural geo-thermal mineral waters surrounded by whispering pines and cool alpine air, accompanied by organic herbal teas.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'foraged-dining',
    title: 'Wild Foraged Culinary Journey',
    category: 'Gastronomy',
    duration: '3 Hours',
    description:
      'A 6-course fireside degustation crafted exclusively from mountain herbs, wild mushrooms, local heirloom produce, and bio-dynamic wines.',
    image:
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
  },
];

export const RETREAT_ADDONS = [
  {
    id: 'spa-ritual',
    name: 'In-Suite Botanical Forest Spa Ritual',
    price: 160,
    description: '60-min customized body treatment using wild cedar and juniper oils.',
  },
  {
    id: 'chef-dinner',
    name: 'Private Fireside 4-Course Chef Dinner',
    price: 240,
    description: 'Personalized farm-to-table dining prepared directly in your sanctuary.',
  },
  {
    id: 'wildlife-trek',
    name: 'Private Guided Alpine Ridge Trek',
    price: 95,
    description: 'Exclusive 3-hour exploration of secret viewpoints and alpine lakes.',
  },
  {
    id: 'welcome-champagne',
    name: 'Artisan Welcome Cellar & Charcuterie Board',
    price: 85,
    description: 'Biodynamic sparkling wine, artisanal cheeses, and local honeycomb.',
  },
];
