import Post from '../models/Post.js';
import { cloudinary } from '../config/cloudinary.js';
import { getRedis } from '../config/redis.js';

// @desc    Get all posts (feed)
// @route   GET /api/v1/posts
export const getPosts = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const redis = getRedis();
        const cacheKey = `posts:page:${page}:limit:${limit}`;

        if (redis) {
            const cached = await redis.get(cacheKey);
            if (cached) {
                return res.json(JSON.parse(cached));
            }
        }

        const posts = await Post.find()
            .populate('userId', 'username avatarUrl')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Post.countDocuments();

        const response = {
            posts,
            page,
            pages: Math.ceil(total / limit),
            total,
        };

        if (redis) {
            await redis.setex(cacheKey, 60, JSON.stringify(response));
        }

        res.json(response);
    } catch (error) {
        next(error);
    }
};

// @desc    Get user's posts
// @route   GET /api/v1/posts/user/:userId
export const getUserPosts = async (req, res, next) => {
    try {
        const posts = await Post.find({ userId: req.params.userId })
            .populate('userId', 'username avatarUrl')
            .sort({ createdAt: -1 });

        res.json(posts);
    } catch (error) {
        next(error);
    }
};

// @desc    Create post
// @route   POST /api/v1/posts
export const createPost = async (req, res, next) => {
    try {
        const { caption } = req.body;
        let mediaUrl = '';

        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: 'social-dashboard/posts', resource_type: 'auto' },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                );
                stream.end(req.file.buffer);
            });
            mediaUrl = result.secure_url;
        }

        const post = await Post.create({
            userId: req.user._id,
            caption,
            mediaUrl,
        });

        const populated = await Post.findById(post._id).populate(
            'userId',
            'username avatarUrl'
        );

        // Invalidate cache
        const redis = getRedis();
        if (redis) {
            const keys = await redis.keys('posts:*');
            if (keys.length) await redis.del(...keys);
        }

        // Emit socket event
        if (req.app.get('io')) {
            req.app.get('io').emit('newPost', populated);
        }

        res.status(201).json(populated);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete post
// @route   DELETE /api/v1/posts/:id
export const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            res.status(404);
            throw new Error('Post not found');
        }

        if (post.userId.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error('Not authorized to delete this post');
        }

        await post.deleteOne();

        const redis = getRedis();
        if (redis) {
            const keys = await redis.keys('posts:*');
            if (keys.length) await redis.del(...keys);
        }

        res.json({ message: 'Post deleted' });
    } catch (error) {
        next(error);
    }
};
