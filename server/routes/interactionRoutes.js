import express from 'express';
import {
    toggleLike,
    addComment,
    getComments,
    toggleFollow,
    getNotifications,
    markNotificationsRead,
} from '../controllers/interactionController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/likes', protect, toggleLike);
router.post('/comments', protect, addComment);
router.get('/comments/:postId', protect, getComments);
router.post('/follow', protect, toggleFollow);
router.get('/notifications', protect, getNotifications);
router.put('/notifications/read', protect, markNotificationsRead);

export default router;
