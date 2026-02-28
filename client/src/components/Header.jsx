import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { HiOutlineSearch, HiOutlineBell, HiOutlinePlus } from 'react-icons/hi';

const Header = ({ title, subtitle }) => {
    const { user } = useAuth();
    const { unreadCount } = useSocket();
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-columbia-blue/30 px-8 py-4">
            <div className="flex items-center justify-between">
                {/* Left: Title */}
                <div>
                    <h1 className="text-2xl font-bold text-gunmetal">{title}</h1>
                    {subtitle && <p className="text-sm text-slate-gray mt-0.5">{subtitle}</p>}
                </div>

                {/* Center: Search */}
                <div className="flex-1 max-w-md mx-8">
                    <div className="relative">
                        <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-cadet-gray text-lg" />
                        <input
                            type="text"
                            placeholder="Search posts, users, analytics..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-light-cyan/50 border border-columbia-blue/50 rounded-xl text-gunmetal text-sm placeholder-cadet-gray focus:outline-none focus:ring-2 focus:ring-columbia-blue/50 focus:border-transparent transition-all"
                        />
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-4">
                    <Link to="/dashboard/notifications" className="relative p-2.5 rounded-xl bg-light-cyan/50 hover:bg-columbia-blue/30 transition-colors group">
                        <HiOutlineBell className="text-xl text-slate-gray group-hover:text-gunmetal transition-colors" />
                        {unreadCount > 0 && (
                            <span className="notification-badge animate-pulse-soft" />
                        )}
                    </Link>

                    <Link to={`/profile/${user?.username}`} className="flex items-center gap-3 pl-4 border-l border-columbia-blue/30 hover:opacity-80 transition-opacity cursor-pointer">
                        <img
                            src={user?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.username}`}
                            alt={user?.username}
                            className="w-9 h-9 rounded-full border-2 border-columbia-blue"
                        />
                        <div className="hidden md:block">
                            <p className="text-sm font-semibold text-gunmetal">{user?.username}</p>
                            <p className="text-xs text-cadet-gray">{user?.role}</p>
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
