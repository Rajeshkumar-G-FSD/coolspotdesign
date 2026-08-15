export interface Room {
  id: string;
  badge?: string;
  name: string;
  subtitle: string;
  description: string;
  longDescription: string;
  pricePerNight: number;
  image: string;
  gallery: string[];
  specs: {
    sqft: number;
    guests: number;
    bed: string;
    view: string;
  };
  amenities: string[];
  features: string[];
}

export interface BookingState {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  addons: string[];
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
}

export interface Experience {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  image: string;
}
