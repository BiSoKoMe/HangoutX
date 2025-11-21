import { Router } from 'express';
import { createReview, listReviews } from '../controllers/reviewController';
import { requireAuth } from '../middleware/auth';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router({ mergeParams: true });

router.get('/', asyncHandler(listReviews));
router.post('/', requireAuth, asyncHandler(createReview));

export default router;

