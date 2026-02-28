import { useState, useEffect } from 'react';
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
    LineChart,
    Line,
} from 'recharts';
import {
    HiOutlineHeart,
    HiOutlineEye,
    HiOutlineChatAlt2,
    HiOutlineUserGroup,
    HiOutlineTrendingUp,
    HiOutlineDocumentText,
} from 'react-icons/hi';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';
import { useSocket } from '../context/SocketContext';

const Dashboard = () => {
    const [analytics, setAnalytics] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { socket } = useSocket();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [analyticsRes, postsRes] = await Promise.all([
                    api.get('/analytics'),
                    api.get('/posts'),
                ]);
                setAnalytics(analyticsRes.data);
                setPosts(postsRes.data.posts || []);
            } catch (error) {
                // Use demo data if API unavailable
                setAnalytics(getDemoAnalytics());
                setPosts(getDemoPosts());
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Listen for new posts via Socket.IO
    useEffect(() => {
        if (socket) {
            socket.on('newPost', (post) => {
                setPosts((prev) => [post, ...prev]);
            });
            return () => socket.off('newPost');
        }
    }, [socket]);

    const handlePostCreated = (post) => {
        setPosts((prev) => [post, ...prev]);
    };

    if (loading) {
        return (
            <div className="flex-1">
                <Header title="Dashboard" subtitle="Welcome back! Here's your overview" />
                <div className="flex-1 flex items-center justify-center min-h-[60vh]">
                    <LoadingSpinner size="lg" text="Loading dashboard..." />
                </div>
            </div>
        );
    }

    const overview = analytics?.overview || {};

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-br from-light-cyan/20 via-white to-columbia-blue/10">
            <Header title="Dashboard" subtitle="Welcome back! Here's your overview" />

            <div className="p-8 space-y-8">
                {/* Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                    <MetricCard
                        title="Total Posts"
                        value={overview.totalPosts || 0}
                        change={12}
                        changeType="positive"
                        icon={HiOutlineDocumentText}
                        color="#253237"
                        delay={0}
                    />
                    <MetricCard
                        title="Total Likes"
                        value={(overview.totalLikes || 0).toLocaleString()}
                        change={8.5}
                        changeType="positive"
                        icon={HiOutlineHeart}
                        color="#E74C3C"
                        delay={50}
                    />
                    <MetricCard
                        title="Comments"
                        value={(overview.totalComments || 0).toLocaleString()}
                        change={5.2}
                        changeType="positive"
                        icon={HiOutlineChatAlt2}
                        color="#5C6B73"
                        delay={100}
                    />
                    <MetricCard
                        title="Impressions"
                        value={(overview.totalImpressions || 0).toLocaleString()}
                        change={15.3}
                        changeType="positive"
                        icon={HiOutlineEye}
                        color="#9DB4C0"
                        delay={150}
                    />
                    <MetricCard
                        title="Followers"
                        value={(overview.followersCount || 0).toLocaleString()}
                        change={3.7}
                        changeType="positive"
                        icon={HiOutlineUserGroup}
                        color="#C2DFE3"
                        delay={200}
                    />
                    <MetricCard
                        title="Engagement"
                        value={`${overview.engagementRate || 0}%`}
                        change={2.1}
                        changeType="positive"
                        icon={HiOutlineTrendingUp}
                        color="#2ECC71"
                        delay={250}
                    />
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Engagement Over Time */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="font-bold text-gunmetal">Engagement Overview</h3>
                                <p className="text-sm text-cadet-gray mt-0.5">Last 30 days performance</p>
                            </div>
                            <div className="flex gap-2">
                                {['7D', '30D', '90D'].map((range) => (
                                    <button
                                        key={range}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${range === '30D'
                                                ? 'bg-gunmetal text-white'
                                                : 'text-cadet-gray hover:bg-light-cyan'
                                            }`}
                                    >
                                        {range}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={280}>
                            <AreaChart data={analytics?.postsOverTime || getDemoTimeData()}>
                                <defs>
                                    <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#253237" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#253237" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorComments" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#C2DFE3" stopOpacity={0.5} />
                                        <stop offset="95%" stopColor="#C2DFE3" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E0FBFC" />
                                <XAxis dataKey="_id" tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        background: 'white',
                                        border: '1px solid #C2DFE3',
                                        borderRadius: '12px',
                                        boxShadow: '0 4px 12px rgba(37,50,55,0.1)',
                                    }}
                                />
                                <Area type="monotone" dataKey="likes" stroke="#253237" fill="url(#colorLikes)" strokeWidth={2} />
                                <Area type="monotone" dataKey="comments" stroke="#C2DFE3" fill="url(#colorComments)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Engagement Breakdown Pie */}
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                        <h3 className="font-bold text-gunmetal mb-1">Engagement Breakdown</h3>
                        <p className="text-sm text-cadet-gray mb-6">Distribution by type</p>
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={analytics?.engagementBreakdown || getDemoBreakdown()}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={85}
                                    paddingAngle={4}
                                    dataKey="value"
                                >
                                    {(analytics?.engagementBreakdown || getDemoBreakdown()).map((entry, i) => (
                                        <Cell key={i} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        background: 'white',
                                        border: '1px solid #C2DFE3',
                                        borderRadius: '12px',
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex justify-center gap-6 mt-2">
                            {(analytics?.engagementBreakdown || getDemoBreakdown()).map((item) => (
                                <div key={item.name} className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-xs text-slate-gray font-medium">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Second Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Follower Growth */}
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                        <h3 className="font-bold text-gunmetal mb-1">Follower Growth</h3>
                        <p className="text-sm text-cadet-gray mb-6">Weekly trend</p>
                        <ResponsiveContainer width="100%" height={220}>
                            <LineChart data={analytics?.followerGrowth || getDemoFollowerGrowth()}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E0FBFC" />
                                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        background: 'white',
                                        border: '1px solid #C2DFE3',
                                        borderRadius: '12px',
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="followers"
                                    stroke="#253237"
                                    strokeWidth={3}
                                    dot={{ fill: '#253237', r: 4 }}
                                    activeDot={{ r: 6, fill: '#C2DFE3', stroke: '#253237', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Audience Demographics */}
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                        <h3 className="font-bold text-gunmetal mb-1">Audience Demographics</h3>
                        <p className="text-sm text-cadet-gray mb-6">Age distribution</p>
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={analytics?.audienceDemographics?.ageGroups || getDemoAgeGroups()}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E0FBFC" />
                                <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        background: 'white',
                                        border: '1px solid #C2DFE3',
                                        borderRadius: '12px',
                                    }}
                                />
                                <Bar dataKey="percentage" fill="#253237" radius={[6, 6, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Create Post & Feed */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <CreatePost onPostCreated={handlePostCreated} />
                        {posts.length > 0 ? (
                            posts.map((post, i) => (
                                <PostCard key={post._id} post={post} delay={i * 50} />
                            ))
                        ) : (
                            <div className="bg-white rounded-2xl border border-columbia-blue/30 p-12 text-center">
                                <p className="text-cadet-gray text-lg">No posts yet. Create your first post!</p>
                            </div>
                        )}
                    </div>

                    {/* Sidebar: Top Posts & Locations */}
                    <div className="space-y-6">
                        {/* Top Posts */}
                        <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-slide-in-right">
                            <h3 className="font-bold text-gunmetal mb-4">Top Posts</h3>
                            <div className="space-y-4">
                                {(analytics?.topPosts || []).slice(0, 5).map((post, i) => (
                                    <div
                                        key={post._id || i}
                                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-light-cyan/30 transition-colors cursor-pointer"
                                    >
                                        <span className="text-sm font-bold text-cadet-gray w-6">#{i + 1}</span>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-gunmetal font-medium truncate">
                                                {post.caption || 'No caption'}
                                            </p>
                                            <p className="text-xs text-cadet-gray mt-0.5">
                                                {post.likesCount} likes · {post.commentsCount} comments
                                            </p>
                                        </div>
                                    </div>
                                ))}
                                {(!analytics?.topPosts || analytics.topPosts.length === 0) && (
                                    <p className="text-sm text-cadet-gray text-center py-4">No posts data yet</p>
                                )}
                            </div>
                        </div>

                        {/* Top Locations */}
                        <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-slide-in-right">
                            <h3 className="font-bold text-gunmetal mb-4">Top Locations</h3>
                            <div className="space-y-3">
                                {(analytics?.audienceDemographics?.topLocations || getDemoLocations()).map(
                                    (loc, i) => (
                                        <div key={i} className="flex items-center justify-between">
                                            <span className="text-sm text-gunmetal font-medium">{loc.city}</span>
                                            <div className="flex items-center gap-3">
                                                <div className="w-24 h-2 bg-light-cyan rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gunmetal rounded-full transition-all duration-500"
                                                        style={{ width: `${loc.percentage * 4}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-cadet-gray font-medium w-8 text-right">
                                                    {loc.percentage}%
                                                </span>
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Gender Distribution */}
                        <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-slide-in-right">
                            <h3 className="font-bold text-gunmetal mb-4">Gender Distribution</h3>
                            <div className="space-y-3">
                                {(analytics?.audienceDemographics?.gender || getDemoGender()).map((g, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gunmetal font-medium">{g.name}</span>
                                            <span className="text-cadet-gray">{g.value}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-light-cyan rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full transition-all duration-700"
                                                style={{ width: `${g.value}%`, backgroundColor: g.color }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Demo data functions for when API is unavailable
const getDemoAnalytics = () => ({
    overview: {
        totalPosts: 42,
        totalLikes: 1284,
        totalComments: 356,
        totalImpressions: 28450,
        followersCount: 892,
        followingCount: 234,
        engagementRate: 5.76,
    },
    postsOverTime: getDemoTimeData(),
    topPosts: [
        { _id: '1', caption: 'Launching our new feature!', likesCount: 89, commentsCount: 23 },
        { _id: '2', caption: 'Behind the scenes', likesCount: 67, commentsCount: 18 },
        { _id: '3', caption: 'Team meetup 2024', likesCount: 54, commentsCount: 12 },
        { _id: '4', caption: 'Product roadmap update', likesCount: 45, commentsCount: 9 },
        { _id: '5', caption: 'Community milestone', likesCount: 38, commentsCount: 7 },
    ],
    engagementBreakdown: getDemoBreakdown(),
    followerGrowth: getDemoFollowerGrowth(),
    audienceDemographics: {
        gender: getDemoGender(),
        ageGroups: getDemoAgeGroups(),
        topLocations: getDemoLocations(),
    },
});

const getDemoTimeData = () => {
    const data = [];
    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        data.push({
            _id: date.toISOString().split('T')[0],
            likes: Math.floor(Math.random() * 60) + 20,
            comments: Math.floor(Math.random() * 25) + 5,
            impressions: Math.floor(Math.random() * 500) + 200,
        });
    }
    return data;
};

const getDemoBreakdown = () => [
    { name: 'Likes', value: 1284, color: '#C2DFE3' },
    { name: 'Comments', value: 356, color: '#9DB4C0' },
    { name: 'Shares', value: 385, color: '#5C6B73' },
];

const getDemoFollowerGrowth = () => [
    { week: 'Jan 1', followers: 720 },
    { week: 'Jan 8', followers: 745 },
    { week: 'Jan 15', followers: 790 },
    { week: 'Jan 22', followers: 810 },
    { week: 'Jan 29', followers: 838 },
    { week: 'Feb 5', followers: 865 },
    { week: 'Feb 12', followers: 892 },
];

const getDemoAgeGroups = () => [
    { range: '18-24', percentage: 32 },
    { range: '25-34', percentage: 38 },
    { range: '35-44', percentage: 18 },
    { range: '45-54', percentage: 8 },
    { range: '55+', percentage: 4 },
];

const getDemoLocations = () => [
    { city: 'New York', percentage: 22 },
    { city: 'Los Angeles', percentage: 15 },
    { city: 'London', percentage: 12 },
    { city: 'Toronto', percentage: 8 },
    { city: 'Sydney', percentage: 6 },
];

const getDemoGender = () => [
    { name: 'Male', value: 45, color: '#253237' },
    { name: 'Female', value: 42, color: '#C2DFE3' },
    { name: 'Other', value: 13, color: '#9DB4C0' },
];

const getDemoPosts = () => [
    {
        _id: 'demo1',
        userId: { _id: 'u1', username: 'johndoe', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=JD' },
        caption: '🚀 Excited to share our latest analytics dashboard! The engagement metrics are looking incredible this quarter.',
        likesCount: 42,
        commentsCount: 8,
        impressions: 1250,
        likes: [],
        createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
    {
        _id: 'demo2',
        userId: { _id: 'u1', username: 'johndoe', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=JD' },
        caption: '📊 Our follower growth has increased by 23% this month. Consistency is key!',
        likesCount: 28,
        commentsCount: 5,
        impressions: 890,
        likes: [],
        createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
];

export default Dashboard;
