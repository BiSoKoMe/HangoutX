export interface Place {
  _id: string;
  name: string;
  type: string;
  category: string;
  description: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  tags: string[];
  averageRating: number;
  media: string[];
  amenities: string[];
  vipAvailable?: boolean;
  maps?: string; // Google Maps link
  orderable?: boolean; // Whether the place can be ordered from
}

export interface Review {
  _id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Deal {
  _id: string;
  title: string;
  description: string;
  discount: number;
  placeName: string;
  validUntil: string;
}

export interface Booking {
  _id: string;
  placeId: string;
  placeName: string;
  schedule: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  partySize: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  favorites: string[];
  bookings: Booking[];
}

