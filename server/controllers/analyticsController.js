import Post from '../models/Post.js';
import User from '../models/User.js';
import { getRedis } from '../config/redis.js';

// @desc    Get dashboard analytics
// @route   GET /api/v1/analytics
export const getAnalytics = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const redis = getRedis();
        const cacheKey = `analytics:${userId}`;

        if (redis) {
            const cached = await redis.get(cacheKey);
            if (cached) return res.json(JSON.parse(cached));
        }

        const user = await User.findById(userId);
        const posts = await Post.find({ userId });

        // Total metrics
        const totalPosts = posts.length;
        const totalLikes = posts.reduce((sum, p) => sum + p.likesCount, 0);
        const totalComments = posts.reduce((sum, p) => sum + p.commentsCount, 0);
        const totalImpressions = posts.reduce((sum, p) => sum + p.impressions, 0);
        const followersCount = user.followers.length;
        const followingCount = user.following.length;

        // Engagement rate: (likes + comments) / impressions * 100
        const engagementRate =
            totalImpressions > 0
                ? (((totalLikes + totalComments) / totalImpressions) * 100).toFixed(2)
                : 0;

        // Posts over time (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const postsOverTime = await Post.aggregate([
            { $match: { userId: user._id, createdAt: { $gte: thirtyDaysAgo } } },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                    count: { $sum: 1 },
                    likes: { $sum: '$likesCount' },
                    comments: { $sum: '$commentsCount' },
                    impressions: { $sum: '$impressions' },
                },
            },
            { $sort: { _id: 1 } },
        ]);

        // Top posts
        const topPosts = await Post.find({ userId })
            .sort({ likesCount: -1 })
            .limit(5)
            .select('caption likesCount commentsCount impressions createdAt');

        // Engagement breakdown
        const engagementBreakdown = [
            { name: 'Likes', value: totalLikes, color: '#C2DFE3' },
            { name: 'Comments', value: totalComments, color: '#9DB4C0' },
            { name: 'Shares', value: Math.floor(totalLikes * 0.3), color: '#5C6B73' },
        ];

        // Follower growth (simulated weekly for demo)
        const followerGrowth = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i * 7);
            followerGrowth.push({
                week: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                followers: Math.max(0, followersCount - Math.floor(Math.random() * 5 * i)),
            });
        }

        // Audience demographics (simulated for MVP)
        const audienceDemographics = {
            gender: [
                { name: 'Male', value: 45, color: '#253237' },
                { name: 'Female', value: 42, color: '#C2DFE3' },
                { name: 'Other', value: 13, color: '#9DB4C0' },
            ],
            ageGroups: [
                { range: '18-24', percentage: 32 },
                { range: '25-34', percentage: 38 },
                { range: '35-44', percentage: 18 },
                { range: '45-54', percentage: 8 },
                { range: '55+', percentage: 4 },
            ],
            topLocations: [
                { city: 'New York', percentage: 22 },
                { city: 'Los Angeles', percentage: 15 },
                { city: 'London', percentage: 12 },
                { city: 'Toronto', percentage: 8 },
                { city: 'Sydney', percentage: 6 },
            ],
        };

        const analytics = {
            overview: {
                totalPosts,
                totalLikes,
                totalComments,
                totalImpressions,
                followersCount,
                followingCount,
                engagementRate: parseFloat(engagementRate),
            },
            postsOverTime,
            topPosts,
            engagementBreakdown,
            followerGrowth,
            audienceDemographics,
        };

        if (redis) {
            await redis.setex(cacheKey, 300, JSON.stringify(analytics));
        }

        res.json(analytics);
    } catch (error) {
        next(error);
    }
};

// @desc    Get user profile
// @route   GET /api/v1/users/:username
export const getUserProfile = async (req, res, next) => {
    try {
        const user = await User.findOne({ username: req.params.username })
            .select('-passwordHash')
            .populate('followers', 'username avatarUrl')
            .populate('following', 'username avatarUrl');

        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        const posts = await Post.find({ userId: user._id })
            .sort({ createdAt: -1 })
            .limit(20);

        res.json({ user, posts });
    } catch (error) {
        next(error);
    }
};
