import { Response } from 'express';
import { Review } from '../models/Review';
import { Place } from '../models/Place';
import { AuthenticatedRequest } from '../middleware/auth';

export const listReviews = async (req: AuthenticatedRequest, res: Response) => {
  const { placeId } = req.params;
  const reviews = await Review.find({ placeId }).sort({ createdAt: -1 });
  res.json(reviews);
};

export const createReview = async (req: AuthenticatedRequest, res: Response) => {
  const { placeId } = req.params;
  const payload = {
    ...req.body,
    placeId,
    userId: req.user?.uid ?? '',
  };

  const review = await Review.create(payload);
  const stats = await Review.aggregate([
    { $match: { placeId: review.placeId } },
    { $group: { _id: '$placeId', avg: { $avg: '$rating' } } },
  ]);
  await Place.findByIdAndUpdate(placeId, { averageRating: stats[0]?.avg ?? review.rating });
  res.status(201).json(review);
};

