import { Room, Experience } from '../types';

export const RETREAT_ROOMS: Room[] = [
  {
    id: 'canopy-suite',
    badge: 'Mountain Mist Cabin',
    name: 'The Canopy Suite',
    subtitle: 'Suspended amongst the treetops, offering panoramic views and morning fog.',
    description: 'Suspended amongst the treetops, offering panoramic views and quiet intimacy.',
    longDescription:
      'Immerse yourself in elevated serenity. The Canopy Suite is cantilevered over the ancient evergreen canopy, offering uninterrupted floor-to-ceiling vistas of mountain mists and pine-scented breezes. Crafted with warm cedar wood, organic linen bedding, and a quiet contemplation nook.',
    pricePerNight: 450,
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=1200&q=85',
    ],
    specs: {
      sqft: 780,
      guests: 2,
      bed: 'Custom King Linen Bed',
      view: 'Panoramic Forest & Mountain Mist',
    },
    amenities: [
      'Floor-to-ceiling panoramic glass walls',
      'Handcrafted cedar wood architecture',
      'Deep freestanding soaking tub with forest vista',
      'Organic French flax linen bedding',
      'Wood-burning cast iron hearth with aged birch logs',
      'Artisan pour-over coffee & wild botanical tea bar',
      'Bang & Olufsen acoustic soundscape system',
      'Private sunrise yoga deck',
    ],
    features: [
      'Complimentary organic farm breakfast',
      'Guided dawn forest bathing immersion',
      'Access to natural mineral thermal pools',
      'Evening herbal infusion turndown service',
    ],
  },
  {
    id: 'earth-villa',
    badge: 'Private Stone Bath',
    name: 'The Earth Villa',
    subtitle: 'Grounded luxury featuring a private stone bath and direct access to wilderness.',
    description: 'Grounded luxury featuring a private stone bath and direct access to lush flora.',
    longDescription:
      'Settled directly into the forest floor, The Earth Villa balances raw limestone, rich volcanic stone, and warm teak. Featuring sliding glass doors that open fully to a private moss garden and an outdoor handcrafted stone soaking tub under the canopy.',
    pricePerNight: 550,
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85',
    ],
    specs: {
      sqft: 950,
      guests: 3,
      bed: 'King Bed + Daybed Lounge',
      view: 'Private Forest Glade & Fern Garden',
    },
    amenities: [
      'Private stone immersion tub on open-air terrace',
      'Double rain-head outdoor forest shower',
      'Direct private trailhead access',
      'Floor-to-ceiling pocket sliding glass doors',
      'Heated basalt stone flooring throughout',
      'Locally sourced botanical bath & body apothecary',
      'In-villa vinyl listening station with curated ambient records',
      'Dyson purifying climate control',
    ],
    features: [
      'Chef-prepared morning basket delivered silently',
      'Private botanical thermal bath preparation',
      'Complimentary mountain trail gear and snowshoes',
      'Stargazing telescope & night sky chart',
    ],
  },
  {
    id: 'ridge-pavilion',
    badge: 'Ridge Vista & Cedar Spa',
    name: 'The Ridge Pavilion',
    subtitle: 'Perched along the northern ridge with an open-air cedar hot tub and dramatic vistas.',
    description: 'Perched along the northern ridge with an open-air cedar hot tub and mountain horizons.',
    longDescription:
      'Positioned at the apex of the retreat property, The Ridge Pavilion offers 270-degree dramatic horizons across the alpine valley. Hand-hewn Douglas fir timbers, an open-flame stone fireplace, and a private cedar hot tub overlooking the setting sun.',
    pricePerNight: 680,
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85',
    ],
    specs: {
      sqft: 1120,
      guests: 4,
      bed: 'Master King + Second Queen Suite',
      view: 'Panoramic Alpine Valley & Sunset Ridge',
    },
    amenities: [
      'Private open-air red cedar hot tub',
      'Wraparound cantilevered timber observation terrace',
      'Double-sided granite fireplace',
      'Full sommelier bar with temperature-controlled wine cellar',
      'Private Finnish dry cedar sauna',
      'Dual walk-in slate stone rainfall showers',
      'Custom cashmere throws & bespoke organic robes',
      'High-altitude telescope for celestial viewing',
    ],
    features: [
      'Dedicated retreat host & private concierge',
      'Personalized sunrise meditation session',
      'Champagne & charcuterie welcome fireside',
      'Unlimited access to private spa pavilions',
    ],
  },
  {
    id: 'riverstone-loft',
    badge: 'Cascading Water View',
    name: 'The Riverstone Loft',
    subtitle: 'Nestled along the quiet riverbanks, listening to cascading waters and pine breezes.',
    description: 'Nestled along the quiet riverbanks, listening to cascading mountain streams.',
    longDescription:
      'Sheltered by old-growth mossy spruce trees right beside the whispering mountain creek. The Riverstone Loft features two-story glass windows, an authentic river rock hearth, and an expansive cantilevered deck over the water.',
    pricePerNight: 520,
    image:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
    ],
    specs: {
      sqft: 890,
      guests: 2,
      bed: 'King Bed with Riverbed Vistas',
      view: 'Cascading River & Forest Canopy',
    },
    amenities: [
      'Private riverside deck with suspended hammock',
      'Handcrafted river-stone wood burning stove',
      'Soaking bathtub with direct river views',
      'Organic botanical bath salts & essential oils',
      'Heated slate floor bathrooms',
      'Private acoustic meditation corner',
    ],
    features: [
      'Morning herbal tea and fresh warm pastries delivery',
      'Guided fly-fishing or river meditation walk',
      'Complimentary spa treatment voucher',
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
