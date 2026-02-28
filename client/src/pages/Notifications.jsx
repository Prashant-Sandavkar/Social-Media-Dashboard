import { useState, useEffect } from 'react';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { HiOutlineHeart, HiOutlineChatAlt2, HiOutlineUserAdd } from 'react-icons/hi';

const Notifications = () => {
    const { notifications, setNotifications, unreadCount, setUnreadCount, markAllRead } = useSocket();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const { data } = await api.get('/notifications');
                setNotifications(data.notifications);
                setUnreadCount(data.unreadCount);
            } catch {
                // Use existing socket notifications
            } finally {
                setLoading(false);
            }
        };
        fetchNotifications();
    }, []);

    const handleMarkAllRead = async () => {
        try {
            await api.put('/notifications/read');
            markAllRead();
        } catch {
            markAllRead(); // Optimistic update
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'like':
                return <HiOutlineHeart className="text-red-500" />;
            case 'comment':
                return <HiOutlineChatAlt2 className="text-blue-500" />;
            case 'follow':
                return <HiOutlineUserAdd className="text-emerald-500" />;
            default:
                return null;
        }
    };

    const getMessage = (notification) => {
        const sender = notification.senderId?.username || 'Someone';
        switch (notification.type) {
            case 'like':
                return `${sender} liked your post`;
            case 'comment':
                return `${sender} commented on your post`;
            case 'follow':
                return `${sender} started following you`;
            default:
                return `${sender} interacted with you`;
        }
    };

    const timeAgo = (dateStr) => {
        const now = new Date();
        const date = new Date(dateStr);
        const seconds = Math.floor((now - date) / 1000);
        if (seconds < 60) return 'just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        return `${Math.floor(seconds / 86400)}d ago`;
    };

    const filtered = notifications.filter((n) => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !n.read;
        return n.type === filter;
    });

    // Demo notifications if none exist
    const displayNotifications = filtered.length > 0 ? filtered : getDemoNotifications();

    if (loading) {
        return (
            <div className="flex-1">
                <Header title="Notifications" subtitle={`${unreadCount} unread`} />
                <LoadingSpinner text="Loading notifications..." />
            </div>
        );
    }

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-br from-light-cyan/20 via-white to-columbia-blue/10">
            <Header title="Notifications" subtitle={`${unreadCount} unread`} />

            <div className="p-8">
                {/* Filters */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex gap-2">
                        {['all', 'unread', 'like', 'comment', 'follow'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all capitalize ${filter === f
                                        ? 'bg-gunmetal text-white shadow-sm'
                                        : 'bg-white text-cadet-gray border border-columbia-blue/30 hover:bg-light-cyan'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    {unreadCount > 0 && (
                        <button
                            onClick={handleMarkAllRead}
                            className="text-sm font-medium text-slate-gray hover:text-gunmetal transition-colors"
                        >
                            Mark all as read
                        </button>
                    )}
                </div>

                {/* Notification List */}
                <div className="space-y-2 max-w-3xl">
                    {displayNotifications.map((notification, i) => (
                        <div
                            key={notification._id || i}
                            className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 animate-slide-up cursor-pointer ${notification.read
                                    ? 'bg-white border border-columbia-blue/20 hover:bg-light-cyan/20'
                                    : 'bg-light-cyan/30 border border-columbia-blue/40 hover:bg-light-cyan/50'
                                }`}
                            style={{ animationDelay: `${i * 40}ms` }}
                        >
                            <div className="relative flex-shrink-0">
                                <img
                                    src={notification.senderId?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${notification.senderId?.username || 'U'}`}
                                    alt=""
                                    className="w-12 h-12 rounded-full border-2 border-columbia-blue"
                                />
                                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm">
                                    {getIcon(notification.type)}
                                </div>
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-gunmetal font-medium">{getMessage(notification)}</p>
                                <p className="text-xs text-cadet-gray mt-0.5">{timeAgo(notification.createdAt)}</p>
                            </div>

                            {!notification.read && (
                                <div className="w-2.5 h-2.5 bg-columbia-blue rounded-full flex-shrink-0 animate-pulse-soft" />
                            )}
                        </div>
                    ))}

                    {displayNotifications.length === 0 && (
                        <div className="text-center py-16">
                            <div className="w-20 h-20 bg-light-cyan rounded-full flex items-center justify-center mx-auto mb-4">
                                <HiOutlineChatAlt2 className="text-3xl text-cadet-gray" />
                            </div>
                            <p className="text-lg font-medium text-gunmetal">All caught up!</p>
                            <p className="text-sm text-cadet-gray mt-1">No new notifications</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const getDemoNotifications = () => [
    {
        _id: 'n1',
        senderId: { username: 'sarah_j', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=SJ' },
        type: 'like',
        read: false,
        createdAt: new Date(Date.now() - 300000).toISOString(),
    },
    {
        _id: 'n2',
        senderId: { username: 'mike_dev', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=MD' },
        type: 'comment',
        read: false,
        createdAt: new Date(Date.now() - 1800000).toISOString(),
    },
    {
        _id: 'n3',
        senderId: { username: 'alex_tech', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=AT' },
        type: 'follow',
        read: true,
        createdAt: new Date(Date.now() - 7200000).toISOString(),
    },
    {
        _id: 'n4',
        senderId: { username: 'design_pro', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=DP' },
        type: 'like',
        read: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        _id: 'n5',
        senderId: { username: 'creative_guru', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=CG' },
        type: 'comment',
        read: true,
        createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
];

export default Notifications;
