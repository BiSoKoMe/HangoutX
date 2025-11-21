import { Booking, Deal, Place, Review, UserProfile } from '@/types';

export const mockPlaces: Place[] = [
  {
    _id: '1',
    name: 'Aurora Café',
    category: 'Cafés & Coffee',
    type: 'Café',
    description: 'Scandinavian-inspired café with specialty coffee and cozy work corners.',
    address: 'Peace Avenue 21, Ulaanbaatar',
    city: 'Ulaanbaatar',
    latitude: 47.918,
    longitude: 106.917,
    tags: ['coffee', 'remote work', 'brunch'],
    averageRating: 4.8,
    media: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085'],
    amenities: ['Wi-Fi', 'Outlets', 'Vegan options'],
    vipAvailable: true,
  },
  {
    _id: '2',
    name: 'Skyline Cinema',
    category: 'Entertainment',
    type: 'Cinema',
    description: 'Boutique cinema featuring indie films, live Q&A nights, and gourmet snacks.',
    address: 'Sukhbaatar District, Central Tower',
    city: 'Ulaanbaatar',
    latitude: 47.917,
    longitude: 106.91,
    tags: ['cinema', 'culture', 'events'],
    averageRating: 4.5,
    media: ['https://images.unsplash.com/photo-1489599849927-2ee91cede3ba'],
    amenities: ['Recliner seats', 'Private lounge'],
    vipAvailable: true,
  },
];

export const mockDeals: Deal[] = [
  {
    _id: 'd1',
    title: 'Remote Worker Package',
    description: 'Unlimited filter coffee + pastry + priority seating.',
    discount: 25,
    placeName: 'Aurora Café',
    validUntil: '2025-12-31',
  },
  {
    _id: 'd2',
    title: 'Date Night Bundle',
    description: '2 tickets + curated snack board.',
    discount: 15,
    placeName: 'Skyline Cinema',
    validUntil: '2025-10-01',
  },
];

export const mockReviews: Review[] = [
  {
    _id: 'r1',
    userId: 'u1',
    userName: 'Nara',
    rating: 5,
    comment: 'Best flat white in the city and excellent vibe for brainstorming.',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'r2',
    userId: 'u2',
    userName: 'Bilguun',
    rating: 4,
    comment: 'Great sound system and curated movies every Thursday.',
    createdAt: new Date().toISOString(),
  },
];

export const mockProfile: UserProfile = {
  name: 'Test Explorer',
  email: 'explorer@example.com',
  avatarUrl: 'https://i.pravatar.cc/120',
  favorites: ['1'],
  bookings: [
    {
      _id: 'b1',
      placeId: '1',
      placeName: 'Aurora Café',
      schedule: new Date().toISOString(),
      status: 'confirmed',
      partySize: 2,
    },
  ],
};

