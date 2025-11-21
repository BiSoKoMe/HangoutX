import { Router } from 'express';
import { getDashboard } from '../controllers/adminController';
import { requireAuth, requireRole } from '../middleware/auth';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/dashboard', requireAuth, requireRole(['admin', 'business']), asyncHandler(getDashboard));

export default router;

