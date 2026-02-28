import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import User from '../models/User.js';
import Notification from '../models/Notification.js';

// @desc    Like / unlike a post
// @route   POST /api/v1/likes
export const toggleLike = async (req, res, next) => {
    try {
        const { postId } = req.body;
        const userId = req.user._id;

        const post = await Post.findById(postId);
        if (!post) {
            res.status(404);
            throw new Error('Post not found');
        }

        const isLiked = post.likes.includes(userId);

        if (isLiked) {
            post.likes.pull(userId);
            post.likesCount = Math.max(0, post.likesCount - 1);
        } else {
            post.likes.push(userId);
            post.likesCount += 1;

            // Create notification (only for likes, not unlikes)
            if (post.userId.toString() !== userId.toString()) {
                const notification = await Notification.create({
                    recipientId: post.userId,
                    senderId: userId,
                    type: 'like',
                    postId,
                });

                const populated = await Notification.findById(notification._id)
                    .populate('senderId', 'username avatarUrl');

                if (req.app.get('io')) {
                    req.app.get('io')
                        .to(post.userId.toString())
                        .emit('notification', populated);
                }
            }
        }

        await post.save();

        res.json({ likesCount: post.likesCount, isLiked: !isLiked });
    } catch (error) {
        next(error);
    }
};

// @desc    Add comment
// @route   POST /api/v1/comments
export const addComment = async (req, res, next) => {
    try {
        const { postId, text } = req.body;
        const userId = req.user._id;

        const post = await Post.findById(postId);
        if (!post) {
            res.status(404);
            throw new Error('Post not found');
        }

        const comment = await Comment.create({ postId, userId, text });

        post.commentsCount += 1;
        await post.save();

        const populated = await Comment.findById(comment._id).populate(
            'userId',
            'username avatarUrl'
        );

        // Notification
        if (post.userId.toString() !== userId.toString()) {
            const notification = await Notification.create({
                recipientId: post.userId,
                senderId: userId,
                type: 'comment',
                postId,
            });

            const populatedNotif = await Notification.findById(notification._id)
                .populate('senderId', 'username avatarUrl');

            if (req.app.get('io')) {
                req.app.get('io')
                    .to(post.userId.toString())
                    .emit('notification', populatedNotif);
            }
        }

        if (req.app.get('io')) {
            req.app.get('io').emit('newComment', { postId, comment: populated });
        }

        res.status(201).json(populated);
    } catch (error) {
        next(error);
    }
};

// @desc    Get comments for a post
// @route   GET /api/v1/comments/:postId
export const getComments = async (req, res, next) => {
    try {
        const comments = await Comment.find({ postId: req.params.postId })
            .populate('userId', 'username avatarUrl')
            .sort({ createdAt: -1 });

        res.json(comments);
    } catch (error) {
        next(error);
    }
};

// @desc    Follow / unfollow a user
// @route   POST /api/v1/follow
export const toggleFollow = async (req, res, next) => {
    try {
        const { targetUserId } = req.body;
        const userId = req.user._id;

        if (targetUserId === userId.toString()) {
            res.status(400);
            throw new Error('Cannot follow yourself');
        }

        const targetUser = await User.findById(targetUserId);
        if (!targetUser) {
            res.status(404);
            throw new Error('User not found');
        }

        const currentUser = await User.findById(userId);
        const isFollowing = currentUser.following.includes(targetUserId);

        if (isFollowing) {
            currentUser.following.pull(targetUserId);
            targetUser.followers.pull(userId);
        } else {
            currentUser.following.push(targetUserId);
            targetUser.followers.push(userId);

            // Notification
            const notification = await Notification.create({
                recipientId: targetUserId,
                senderId: userId,
                type: 'follow',
            });

            const populated = await Notification.findById(notification._id)
                .populate('senderId', 'username avatarUrl');

            if (req.app.get('io')) {
                req.app.get('io')
                    .to(targetUserId)
                    .emit('notification', populated);
            }
        }

        await currentUser.save();
        await targetUser.save();

        res.json({
            isFollowing: !isFollowing,
            followersCount: targetUser.followers.length,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get notifications
// @route   GET /api/v1/notifications
export const getNotifications = async (req, res, next) => {
    try {
        const notifications = await Notification.find({
            recipientId: req.user._id,
        })
            .populate('senderId', 'username avatarUrl')
            .sort({ createdAt: -1 })
            .limit(50);

        const unreadCount = await Notification.countDocuments({
            recipientId: req.user._id,
            read: false,
        });

        res.json({ notifications, unreadCount });
    } catch (error) {
        next(error);
    }
};

// @desc    Mark notifications as read
// @route   PUT /api/v1/notifications/read
export const markNotificationsRead = async (req, res, next) => {
    try {
        await Notification.updateMany(
            { recipientId: req.user._id, read: false },
            { read: true }
        );
        res.json({ message: 'Notifications marked as read' });
    } catch (error) {
        next(error);
    }
};
