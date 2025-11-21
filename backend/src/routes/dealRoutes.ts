import { Router } from 'express';
import { createDeal, listDeals, toggleDeal } from '../controllers/dealController';
import { requireAuth, requireRole } from '../middleware/auth';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/', asyncHandler(listDeals));
router.post('/', requireAuth, requireRole(['admin', 'business']), asyncHandler(createDeal));
router.patch('/:id', requireAuth, requireRole(['admin', 'business']), asyncHandler(toggleDeal));

export default router;

