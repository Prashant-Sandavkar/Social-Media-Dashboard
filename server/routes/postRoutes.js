import express from 'express';
import multer from 'multer';
import { getPosts, getUserPosts, createPost, deletePost } from '../controllers/postController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.get('/', protect, getPosts);
router.get('/user/:userId', protect, getUserPosts);
router.post('/', protect, upload.single('media'), createPost);
router.delete('/:id', protect, deletePost);

export default router;
