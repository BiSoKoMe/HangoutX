import { Request, Response } from 'express';
import { Place } from '../models/Place';
import { Booking } from '../models/Booking';
import { Deal } from '../models/Deal';

export const getDashboard = async (_req: Request, res: Response) => {
  const [places, bookings, deals] = await Promise.all([
    Place.countDocuments(),
    Booking.countDocuments(),
    Deal.countDocuments({ isActive: true }),
  ]);

  res.json({
    metrics: {
      totalPlaces: places,
      totalBookings: bookings,
      activeDeals: deals,
    },
  });
};

