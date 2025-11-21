import { Schema, model, Document } from 'mongoose';

export interface IReview extends Document {
  userId: string;
  placeId: string;
  rating: number;
  comment: string;
  photos: string[];
}

const reviewSchema = new Schema<IReview>(
  {
    userId: { type: String, required: true },
    placeId: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, required: true },
    photos: [{ type: String }],
  },
  { timestamps: true }
);

reviewSchema.index({ placeId: 1, userId: 1 });

export const Review = model<IReview>('Review', reviewSchema);

