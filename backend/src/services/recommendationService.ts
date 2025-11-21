import { Place } from '../models/Place';

export const getRecommendedPlaces = async (limit = 6) => {
  const places = await Place.find().sort({ averageRating: -1 }).limit(limit).lean();
  return places;
};

