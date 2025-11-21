import { Router } from 'express';
import { createPlace, getPlaceDetails, getRecommendations, searchPlaces, getCategories, getPlacesByCategory, getCategoriesWithPlaces } from '../controllers/placeController';
import { requireAuth, requireRole } from '../middleware/auth';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/categories', asyncHandler(getCategories));
router.get('/categories/with-places', asyncHandler(getCategoriesWithPlaces));
router.get('/category/:category', asyncHandler(getPlacesByCategory));
router.get('/recommendations', asyncHandler(getRecommendations));
router.get('/:id', asyncHandler(getPlaceDetails));
router.get('/', asyncHandler(searchPlaces));
router.post('/', requireAuth, requireRole(['admin', 'business']), asyncHandler(createPlace));

export default router;

