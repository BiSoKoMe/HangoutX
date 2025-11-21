import { Request, Response } from 'express';
import { Place } from '../models/Place';
import { Review } from '../models/Review';
import { getRecommendedPlaces } from '../services/recommendationService';

export const searchPlaces = async (req: Request, res: Response) => {
  const { q, city, tag, category, type, lat, lng, radius } = req.query;
  const filters: Record<string, unknown> = {};

  if (city) {
    filters.city = city;
  }
  if (category) {
    filters.category = category;
  }
  if (type) {
    filters.type = type;
  }
  if (tag) {
    filters.tags = { $in: Array.isArray(tag) ? tag : [tag] };
  }

  let query = Place.find(filters);

  // Text search
  if (q) {
    query = query.find({
      $text: { $search: q as string },
    });
  }

  // Geolocation support - find places within radius (in km)
  if (lat && lng) {
    const latitude = parseFloat(lat as string);
    const longitude = parseFloat(lng as string);
    const maxRadius = radius ? parseFloat(radius as string) : 10; // default 10km

    // Using MongoDB geospatial query (requires 2dsphere index)
    query = query.find({
      latitude: {
        $gte: latitude - maxRadius / 111, // roughly 1 degree = 111km
        $lte: latitude + maxRadius / 111,
      },
      longitude: {
        $gte: longitude - maxRadius / (111 * Math.cos(latitude * Math.PI / 180)),
        $lte: longitude + maxRadius / (111 * Math.cos(latitude * Math.PI / 180)),
      },
    });
  }

  const places = await query.limit(50).sort({ averageRating: -1 });
  res.json(places);
};

export const getPlaceDetails = async (req: Request, res: Response) => {
  const { id } = req.params;
  const place = await Place.findById(id);
  if (!place) {
    return res.status(404).json({ message: 'Place not found' });
  }

  const reviews = await Review.find({ placeId: id }).sort({ createdAt: -1 }).limit(10);
  res.json({ place, reviews });
};

export const createPlace = async (req: Request, res: Response) => {
  const place = await Place.create(req.body);
  res.status(201).json(place);
};

export const getRecommendations = async (_req: Request, res: Response) => {
  const places = await getRecommendedPlaces();
  res.json(places);
};

export const getCategories = async (_req: Request, res: Response) => {
  const categories = await Place.distinct('category');
  res.json(categories);
};

export const getPlacesByCategory = async (req: Request, res: Response) => {
  const { category } = req.params;
  const places = await Place.find({ category }).limit(20).sort({ averageRating: -1 });
  res.json(places);
};

export const getCategoriesWithPlaces = async (_req: Request, res: Response) => {
  const categories = await Place.distinct('category');
  const result = await Promise.all(
    categories.map(async (category) => {
      const places = await Place.find({ category })
        .select('_id name type description address city latitude longitude tags averageRating media amenities vipAvailable')
        .limit(10)
        .sort({ averageRating: -1 })
        .lean();
      return {
        category,
        places: places.map((p) => ({
          _id: p._id.toString(),
          name: p.name,
          href: `/places/${p._id}`,
        })),
      };
    })
  );
  res.json(result);
};

