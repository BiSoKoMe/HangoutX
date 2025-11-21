import { Router } from 'express';
import placeRoutes from './placeRoutes';
import reviewRoutes from './reviewRoutes';
import bookingRoutes from './bookingRoutes';
import dealRoutes from './dealRoutes';
import adminRoutes from './adminRoutes';
import authRoutes from './authRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/places', placeRoutes);
router.use('/places/:placeId/reviews', reviewRoutes);
router.use('/bookings', bookingRoutes);
router.use('/deals', dealRoutes);
router.use('/admin', adminRoutes);

export default router;

