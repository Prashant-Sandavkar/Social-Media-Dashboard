import { useState, useEffect } from 'react';
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';
import { HiOutlineTrendingUp, HiOutlineTrendingDown } from 'react-icons/hi';

const Analytics = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [period, setPeriod] = useState('30D');

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const { data } = await api.get('/analytics');
                setAnalytics(data);
            } catch {
                setAnalytics(getDemoAnalytics());
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) {
        return (
            <div className="flex-1">
                <Header title="Analytics" subtitle="Deep dive into your performance" />
                <LoadingSpinner size="lg" text="Crunching numbers..." />
            </div>
        );
    }

    const overview = analytics?.overview || {};

    // Hourly engagement (simulated)
    const hourlyData = Array.from({ length: 24 }, (_, i) => ({
        hour: `${i}:00`,
        engagement: Math.floor(Math.random() * 100) + (i > 8 && i < 22 ? 50 : 10),
    }));

    // Content performance
    const contentPerformance = [
        { type: 'Photos', engagement: 4.8, posts: 24, color: '#253237' },
        { type: 'Videos', engagement: 6.2, posts: 8, color: '#5C6B73' },
        { type: 'Text', engagement: 2.1, posts: 18, color: '#9DB4C0' },
        { type: 'Links', engagement: 3.5, posts: 12, color: '#C2DFE3' },
    ];

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-br from-light-cyan/20 via-white to-columbia-blue/10">
            <Header title="Analytics" subtitle="Deep dive into your performance" />

            <div className="p-8 space-y-8">
                {/* Period selector */}
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-gunmetal">Performance Overview</h2>
                    <div className="flex gap-2 bg-white rounded-xl border border-columbia-blue/30 p-1">
                        {['7D', '30D', '90D', '1Y'].map((p) => (
                            <button
                                key={p}
                                onClick={() => setPeriod(p)}
                                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${period === p
                                        ? 'bg-gunmetal text-white shadow-sm'
                                        : 'text-cadet-gray hover:text-gunmetal'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Key metrics with sparklines */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        {
                            label: 'Engagement Rate',
                            value: `${overview.engagementRate || 5.76}%`,
                            trend: '+2.1%',
                            positive: true,
                            sparkData: [4, 5.2, 4.8, 5.5, 5.1, 5.8, 5.76],
                            color: '#253237',
                        },
                        {
                            label: 'Avg. Likes/Post',
                            value: overview.totalPosts ? Math.round(overview.totalLikes / overview.totalPosts) : 31,
                            trend: '+8.3%',
                            positive: true,
                            sparkData: [22, 25, 28, 26, 30, 29, 31],
                            color: '#E74C3C',
                        },
                        {
                            label: 'Avg. Comments/Post',
                            value: overview.totalPosts ? Math.round(overview.totalComments / overview.totalPosts) : 8,
                            trend: '-1.2%',
                            positive: false,
                            sparkData: [10, 9, 8, 9, 7, 8, 8],
                            color: '#5C6B73',
                        },
                        {
                            label: 'Reach Growth',
                            value: `${((overview.totalImpressions || 28450) / 1000).toFixed(1)}K`,
                            trend: '+15.3%',
                            positive: true,
                            sparkData: [18, 20, 22, 21, 25, 26, 28.4],
                            color: '#2ECC71',
                        },
                    ].map((metric, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-slide-up"
                            style={{ animationDelay: `${i * 80}ms` }}
                        >
                            <p className="text-sm font-medium text-cadet-gray">{metric.label}</p>
                            <div className="flex items-end justify-between mt-2">
                                <p className="text-3xl font-bold text-gunmetal">{metric.value}</p>
                                <div
                                    className={`flex items-center gap-1 text-sm font-medium ${metric.positive ? 'text-emerald-600' : 'text-red-500'
                                        }`}
                                >
                                    {metric.positive ? <HiOutlineTrendingUp /> : <HiOutlineTrendingDown />}
                                    {metric.trend}
                                </div>
                            </div>
                            {/* Mini sparkline */}
                            <div className="mt-4 h-12">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={metric.sparkData.map((v, i) => ({ v, i }))}>
                                        <defs>
                                            <linearGradient id={`spark-${i}`} x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor={metric.color} stopOpacity={0.2} />
                                                <stop offset="95%" stopColor={metric.color} stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <Area
                                            type="monotone"
                                            dataKey="v"
                                            stroke={metric.color}
                                            fill={`url(#spark-${i})`}
                                            strokeWidth={2}
                                            dot={false}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Engagement & Impressions Over Time */}
                <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                    <h3 className="font-bold text-gunmetal mb-6">Engagement & Impressions Over Time</h3>
                    <ResponsiveContainer width="100%" height={350}>
                        <AreaChart data={analytics?.postsOverTime || getDemoTimeData()}>
                            <defs>
                                <linearGradient id="engGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#253237" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#253237" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="impGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#C2DFE3" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#C2DFE3" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E0FBFC" />
                            <XAxis dataKey="_id" tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} />
                            <Tooltip
                                contentStyle={{
                                    background: 'white',
                                    border: '1px solid #C2DFE3',
                                    borderRadius: '12px',
                                    boxShadow: '0 4px 12px rgba(37,50,55,0.1)',
                                }}
                            />
                            <Area type="monotone" dataKey="likes" name="Likes" stroke="#253237" fill="url(#engGradient)" strokeWidth={2} />
                            <Area type="monotone" dataKey="comments" name="Comments" stroke="#9DB4C0" fill="url(#impGradient)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Bottom row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Best Posting Hours */}
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                        <h3 className="font-bold text-gunmetal mb-1">Best Posting Hours</h3>
                        <p className="text-sm text-cadet-gray mb-6">Engagement by hour of day</p>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={hourlyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E0FBFC" />
                                <XAxis dataKey="hour" tick={{ fontSize: 9, fill: '#9DB4C0' }} axisLine={false} interval={2} />
                                <YAxis tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        background: 'white',
                                        border: '1px solid #C2DFE3',
                                        borderRadius: '12px',
                                    }}
                                />
                                <Bar dataKey="engagement" radius={[4, 4, 0, 0]} barSize={12}>
                                    {hourlyData.map((entry, i) => (
                                        <Cell key={i} fill={entry.engagement > 100 ? '#253237' : '#C2DFE3'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Content Type Performance */}
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                        <h3 className="font-bold text-gunmetal mb-1">Content Performance</h3>
                        <p className="text-sm text-cadet-gray mb-6">Engagement rate by content type</p>
                        <div className="space-y-5">
                            {contentPerformance.map((item) => (
                                <div key={item.type}>
                                    <div className="flex justify-between text-sm mb-2">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                            <span className="font-medium text-gunmetal">{item.type}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-cadet-gray text-xs">{item.posts} posts</span>
                                            <span className="font-bold text-gunmetal">{item.engagement}%</span>
                                        </div>
                                    </div>
                                    <div className="w-full h-2.5 bg-light-cyan rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-700"
                                            style={{
                                                width: `${(item.engagement / 8) * 100}%`,
                                                backgroundColor: item.color,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Demo data fallbacks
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
    engagementBreakdown: [
        { name: 'Likes', value: 1284, color: '#C2DFE3' },
        { name: 'Comments', value: 356, color: '#9DB4C0' },
        { name: 'Shares', value: 385, color: '#5C6B73' },
    ],
    followerGrowth: [
        { week: 'Jan 1', followers: 720 },
        { week: 'Jan 8', followers: 745 },
        { week: 'Jan 15', followers: 790 },
        { week: 'Jan 22', followers: 810 },
        { week: 'Jan 29', followers: 838 },
        { week: 'Feb 5', followers: 865 },
        { week: 'Feb 12', followers: 892 },
    ],
    audienceDemographics: {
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

export default Analytics;
