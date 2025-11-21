import { Router } from 'express';
import { createBooking, listBookings } from '../controllers/bookingController';
import { requireAuth } from '../middleware/auth';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/', requireAuth, asyncHandler(listBookings));
router.post('/', requireAuth, asyncHandler(createBooking));

export default router;

