import { Schema, model, Document } from 'mongoose';

export interface IPlace extends Document {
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
  ownerId?: string;
  vipAvailable: boolean;
  maps?: string; // Google Maps link
}

const placeSchema = new Schema<IPlace>(
  {
    name: { type: String, required: true },
    type: { type: String, required: true },
    category: { type: String, required: true, index: true },
    description: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    tags: [{ type: String }],
    averageRating: { type: Number, default: 0 },
    media: [{ type: String }],
    amenities: [{ type: String }],
    ownerId: { type: String },
    vipAvailable: { type: Boolean, default: false },
    maps: { type: String }, // Google Maps link
  },
  { timestamps: true }
);

placeSchema.index({ name: 'text', description: 'text', tags: 'text' });
placeSchema.index({ latitude: 1, longitude: 1 });

export const Place = model<IPlace>('Place', placeSchema);

