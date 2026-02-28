import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import {
    HiOutlineHome,
    HiOutlineChartBar,
    HiOutlineUserGroup,
    HiOutlineBell,
    HiOutlineCog,
    HiOutlineLogout,
    HiOutlinePlusCircle,
    HiOutlineUser,
    HiOutlineDownload,
} from 'react-icons/hi';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const { unreadCount } = useSocket();
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const navItems = [
        { path: '/dashboard', icon: HiOutlineHome, label: 'Dashboard' },
        { path: '/dashboard/analytics', icon: HiOutlineChartBar, label: 'Analytics' },
        { path: '/dashboard/audience', icon: HiOutlineUserGroup, label: 'Audience' },
        {
            path: '/dashboard/notifications',
            icon: HiOutlineBell,
            label: 'Notifications',
            badge: unreadCount,
        },
        { path: '/dashboard/export', icon: HiOutlineDownload, label: 'Export' },
    ];

    return (
        <aside
            className={`glass-sidebar h-screen sticky top-0 flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'
                }`}
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-columbia-blue to-light-cyan flex items-center justify-center flex-shrink-0">
                    <span className="text-gunmetal font-bold text-lg">S</span>
                </div>
                {!collapsed && (
                    <div className="overflow-hidden">
                        <h1 className="text-white font-bold text-lg leading-tight">Social</h1>
                        <p className="text-cadet-gray text-xs">Dashboard</p>
                    </div>
                )}
            </div>

            {/* Create Post Button */}
            <div className="px-4 mt-6">
                <button
                    onClick={() => navigate('/dashboard')}
                    className={`w-full flex items-center gap-3 px-4 py-3 bg-columbia-blue text-gunmetal font-bold rounded-xl hover:bg-light-cyan transition-all duration-200 hover:shadow-lg hover:shadow-columbia-blue/20 ${collapsed ? 'justify-center' : ''
                        }`}
                >
                    <HiOutlinePlusCircle className="text-xl flex-shrink-0" />
                    {!collapsed && <span>Create Post</span>}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 mt-6 px-3">
                <ul className="space-y-1">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                end={item.path === '/dashboard'}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${isActive
                                        ? 'bg-white/10 text-white'
                                        : 'text-cadet-gray hover:bg-white/5 hover:text-white'
                                    } ${collapsed ? 'justify-center' : ''}`
                                }
                            >
                                <item.icon className="text-xl flex-shrink-0 group-hover:scale-110 transition-transform" />
                                {!collapsed && <span className="font-medium">{item.label}</span>}
                                {item.badge > 0 && (
                                    <span className="absolute top-2 right-2 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold animate-pulse-soft">
                                        {item.badge > 9 ? '9+' : item.badge}
                                    </span>
                                )}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* User Profile */}
            <div className="border-t border-white/10 p-4">
                <NavLink
                    to={`/profile/${user?.username}`}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-all group"
                >
                    <img
                        src={user?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.username}`}
                        alt={user?.username}
                        className="w-9 h-9 rounded-full border-2 border-columbia-blue/50 flex-shrink-0"
                    />
                    {!collapsed && (
                        <div className="overflow-hidden">
                            <p className="text-white text-sm font-medium truncate">{user?.username}</p>
                            <p className="text-cadet-gray text-xs truncate">{user?.email}</p>
                        </div>
                    )}
                </NavLink>

                <div className="flex gap-2 mt-3">
                    <NavLink
                        to="/settings"
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-cadet-gray hover:text-white hover:bg-white/5 transition-all ${collapsed ? 'justify-center flex-1' : ''
                            }`}
                    >
                        <HiOutlineCog className="text-lg" />
                        {!collapsed && <span className="text-sm">Settings</span>}
                    </NavLink>
                    <button
                        onClick={handleLogout}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-cadet-gray hover:text-red-400 hover:bg-red-500/10 transition-all ${collapsed ? 'justify-center flex-1' : ''
                            }`}
                    >
                        <HiOutlineLogout className="text-lg" />
                        {!collapsed && <span className="text-sm">Logout</span>}
                    </button>
                </div>
            </div>

            {/* Collapse Toggle */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-gunmetal border-2 border-columbia-blue/30 rounded-full flex items-center justify-center text-white text-xs hover:bg-slate-gray transition-colors z-10"
            >
                {collapsed ? '→' : '←'}
            </button>
        </aside>
    );
};

export default Sidebar;
