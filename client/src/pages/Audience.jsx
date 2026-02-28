import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';

const Audience = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await api.get('/analytics');
                setAnalytics(data);
            } catch {
                setAnalytics(getDemoData());
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex-1">
                <Header title="Audience" subtitle="Know your audience" />
                <LoadingSpinner size="lg" text="Loading audience data..." />
            </div>
        );
    }

    const demographics = analytics?.audienceDemographics || {};

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-br from-light-cyan/20 via-white to-columbia-blue/10">
            <Header title="Audience" subtitle="Know your audience" />

            <div className="p-8 space-y-8">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-slide-up">
                        <p className="text-sm font-medium text-cadet-gray">Total Followers</p>
                        <p className="text-4xl font-bold text-gunmetal mt-2">{(analytics?.overview?.followersCount || 892).toLocaleString()}</p>
                        <p className="text-sm text-emerald-600 font-medium mt-2">+12.4% this month</p>
                    </div>
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-slide-up" style={{ animationDelay: '80ms' }}>
                        <p className="text-sm font-medium text-cadet-gray">Following</p>
                        <p className="text-4xl font-bold text-gunmetal mt-2">{(analytics?.overview?.followingCount || 234).toLocaleString()}</p>
                        <p className="text-sm text-cadet-gray font-medium mt-2">Ratio: {((analytics?.overview?.followersCount || 892) / (analytics?.overview?.followingCount || 234)).toFixed(1)}</p>
                    </div>
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-slide-up" style={{ animationDelay: '160ms' }}>
                        <p className="text-sm font-medium text-cadet-gray">Avg. Engagement</p>
                        <p className="text-4xl font-bold text-gunmetal mt-2">{analytics?.overview?.engagementRate || 5.76}%</p>
                        <p className="text-sm text-emerald-600 font-medium mt-2">Above industry avg.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Gender Distribution */}
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                        <h3 className="font-bold text-gunmetal mb-1">Gender Distribution</h3>
                        <p className="text-sm text-cadet-gray mb-6">Audience breakdown by gender</p>
                        <div className="flex items-center gap-8">
                            <div className="w-48 h-48">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={demographics.gender || []}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={50}
                                            outerRadius={80}
                                            paddingAngle={3}
                                            dataKey="value"
                                        >
                                            {(demographics.gender || []).map((entry, i) => (
                                                <Cell key={i} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="space-y-4 flex-1">
                                {(demographics.gender || []).map((g) => (
                                    <div key={g.name}>
                                        <div className="flex justify-between text-sm mb-1.5">
                                            <span className="font-medium text-gunmetal">{g.name}</span>
                                            <span className="font-bold text-gunmetal">{g.value}%</span>
                                        </div>
                                        <div className="w-full h-3 bg-light-cyan rounded-full overflow-hidden">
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

                    {/* Age Groups */}
                    <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                        <h3 className="font-bold text-gunmetal mb-1">Age Distribution</h3>
                        <p className="text-sm text-cadet-gray mb-6">Audience breakdown by age group</p>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={demographics.ageGroups || []} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#E0FBFC" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 11, fill: '#9DB4C0' }} axisLine={false} />
                                <YAxis dataKey="range" type="category" tick={{ fontSize: 12, fill: '#253237', fontWeight: 500 }} axisLine={false} width={50} />
                                <Tooltip
                                    contentStyle={{ background: 'white', border: '1px solid #C2DFE3', borderRadius: '12px' }}
                                />
                                <Bar dataKey="percentage" fill="#253237" radius={[0, 6, 6, 0]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Locations */}
                <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 animate-fade-in">
                    <h3 className="font-bold text-gunmetal mb-1">Top Locations</h3>
                    <p className="text-sm text-cadet-gray mb-6">Where your audience is located</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        {(demographics.topLocations || []).map((loc, i) => (
                            <div
                                key={i}
                                className="bg-light-cyan/20 rounded-xl p-5 text-center hover:bg-light-cyan/40 transition-colors animate-scale-in"
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                <p className="text-3xl font-bold text-gunmetal">{loc.percentage}%</p>
                                <p className="text-sm font-medium text-slate-gray mt-2">{loc.city}</p>
                                <div className="w-full h-1.5 bg-columbia-blue/30 rounded-full mt-3 overflow-hidden">
                                    <div
                                        className="h-full bg-gunmetal rounded-full transition-all duration-700"
                                        style={{ width: `${loc.percentage * 4}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const getDemoData = () => ({
    overview: {
        followersCount: 892,
        followingCount: 234,
        engagementRate: 5.76,
    },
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

export default Audience;
