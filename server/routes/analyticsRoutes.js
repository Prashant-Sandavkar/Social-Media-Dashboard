import express from 'express';
import { getAnalytics, getUserProfile } from '../controllers/analyticsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/analytics', protect, getAnalytics);
router.get('/users/:username', protect, getUserProfile);

export default router;
