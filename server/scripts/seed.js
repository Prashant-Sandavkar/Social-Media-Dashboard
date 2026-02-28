import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import Notification from '../models/Notification.js';

dotenv.config();

const DEMO_USER = {
    username: 'demo_user',
    email: 'demo@socialdashboard.com',
    password: 'Demo@1234',
    bio: 'Social media enthusiast exploring analytics. This is a demo account.',
    role: 'user',
};

const DEMO_POSTS = [
    {
        caption: '🚀 Just launched our new analytics dashboard! Track engagement, audience demographics, and growth — all in one place.',
        impressions: 1240,
        likesCount: 89,
        commentsCount: 12,
    },
    {
        caption: '📊 Engagement rate hit 5.76% this week — our best ever! Here\'s what we changed in our content strategy...',
        impressions: 980,
        likesCount: 67,
        commentsCount: 8,
    },
    {
        caption: '🎯 Top tip: Post between 10am–2pm for the highest engagement. Our data proves it!',
        impressions: 1560,
        likesCount: 124,
        commentsCount: 15,
    },
];

const seed = async () => {
    try {
        // Connect to MongoDB
        const mongoUri = process.env.MONGO_URI;
        if (!mongoUri || mongoUri === 'mongodb://localhost:27017/social-dashboard') {
            console.log('⚠️  Using default local MongoDB URI. Make sure MongoDB is running.');
        }

        await mongoose.connect(mongoUri || 'mongodb://localhost:27017/social-dashboard');
        console.log('✅ Connected to MongoDB');

        // Clear existing demo data
        await User.deleteMany({ email: DEMO_USER.email });
        console.log('🗑️  Cleared existing demo data');

        // Create demo user
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(DEMO_USER.password, salt);

        const user = await User.create({
            username: DEMO_USER.username,
            email: DEMO_USER.email,
            password: hashedPassword,
            bio: DEMO_USER.bio,
            role: DEMO_USER.role,
        });
        console.log(`👤 Created demo user: ${user.username} (${user.email})`);

        // Create demo posts
        const posts = [];
        for (const postData of DEMO_POSTS) {
            const post = await Post.create({
                userId: user._id,
                ...postData,
            });
            posts.push(post);
        }
        console.log(`📝 Created ${posts.length} demo posts`);

        // Create a demo comment
        const comment = await Comment.create({
            postId: posts[0]._id,
            userId: user._id,
            text: 'Great analytics dashboard! Really helpful for tracking our social growth.',
        });

        // Update comment count
        await Post.findByIdAndUpdate(posts[0]._id, { $inc: { commentsCount: 1 } });
        console.log('💬 Created demo comment');

        // Create a demo notification
        await Notification.create({
            recipientId: user._id,
            senderId: user._id,
            type: 'like',
            postId: posts[0]._id,
        });
        console.log('🔔 Created demo notification');

        console.log('\n========================================');
        console.log('🎉 Seed completed successfully!');
        console.log('========================================');
        console.log(`\nDemo Login Credentials:`);
        console.log(`  Email:    ${DEMO_USER.email}`);
        console.log(`  Password: ${DEMO_USER.password}`);
        console.log('');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seed failed:', error.message);
        process.exit(1);
    }
};

seed();
