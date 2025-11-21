import { Schema, model, Document } from 'mongoose';

export interface IDeal extends Document {
  placeId: string;
  title: string;
  description: string;
  discount: number;
  validFrom: Date;
  validTo: Date;
  promoCode?: string;
  isActive: boolean;
}

const dealSchema = new Schema<IDeal>(
  {
    placeId: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    discount: { type: Number, required: true },
    validFrom: { type: Date, required: true },
    validTo: { type: Date, required: true },
    promoCode: String,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

dealSchema.index({ placeId: 1, isActive: 1 });

export const Deal = model<IDeal>('Deal', dealSchema);

