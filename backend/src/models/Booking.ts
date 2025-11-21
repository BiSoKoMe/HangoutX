import { Schema, model, Document } from 'mongoose';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface IBooking extends Document {
  userId: string;
  placeId: string;
  schedule: Date;
  partySize: number;
  notes?: string;
  status: BookingStatus;
  paymentReference?: string;
}

const bookingSchema = new Schema<IBooking>(
  {
    userId: { type: String, required: true },
    placeId: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
    schedule: { type: Date, required: true },
    partySize: { type: Number, required: true },
    notes: String,
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    paymentReference: String,
  },
  { timestamps: true }
);

bookingSchema.index({ placeId: 1, schedule: 1 });

export const Booking = model<IBooking>('Booking', bookingSchema);

