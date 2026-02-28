import { useState } from 'react';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';
import { HiOutlineUser, HiOutlineBell, HiOutlineShieldCheck, HiOutlineColorSwatch, HiOutlineSun, HiOutlineMoon, HiOutlineDesktopComputer } from 'react-icons/hi';

const Settings = () => {
    const { user } = useAuth();
    const { theme, setTheme } = useTheme();
    const [activeTab, setActiveTab] = useState('profile');

    const tabs = [
        { id: 'profile', label: 'Profile', icon: HiOutlineUser },
        { id: 'notifications', label: 'Notifications', icon: HiOutlineBell },
        { id: 'security', label: 'Security', icon: HiOutlineShieldCheck },
        { id: 'appearance', label: 'Appearance', icon: HiOutlineColorSwatch },
    ];

    const themeOptions = [
        { id: 'light', label: 'Light', icon: HiOutlineSun, desc: 'Clean, bright interface' },
        { id: 'dark', label: 'Dark', icon: HiOutlineMoon, desc: 'Easy on the eyes' },
        { id: 'system', label: 'System', icon: HiOutlineDesktopComputer, desc: 'Match your OS preference' },
    ];

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-br from-light-cyan/20 via-white to-columbia-blue/10">
            <Header title="Settings" subtitle="Manage your preferences" />
            <div className="p-8 max-w-4xl">
                <div className="flex gap-8">
                    <div className="w-56 flex-shrink-0">
                        <nav className="space-y-1">
                            {tabs.map((tab) => (
                                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-gunmetal text-white shadow-sm' : 'text-slate-gray hover:bg-light-cyan hover:text-gunmetal'}`}>
                                    <tab.icon className="text-lg" />{tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>
                    <div className="flex-1">
                        {activeTab === 'profile' && (
                            <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-8 animate-fade-in">
                                <h3 className="font-bold text-gunmetal text-lg mb-6">Profile Settings</h3>
                                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-columbia-blue/20">
                                    <img src={user?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.username}`} alt="" className="w-20 h-20 rounded-full border-4 border-columbia-blue" />
                                    <div><button className="btn-primary text-sm">Change Avatar</button><p className="text-xs text-cadet-gray mt-2">JPG, PNG or GIF. Max 2MB</p></div>
                                </div>
                                <div className="space-y-5">
                                    <div><label className="text-sm font-medium text-gunmetal mb-2 block">Username</label><input type="text" defaultValue={user?.username} className="input-field" /></div>
                                    <div><label className="text-sm font-medium text-gunmetal mb-2 block">Email</label><input type="email" defaultValue={user?.email} className="input-field" /></div>
                                    <div><label className="text-sm font-medium text-gunmetal mb-2 block">Bio</label><textarea defaultValue={user?.bio} rows={3} className="input-field resize-none" placeholder="Tell us about yourself..." /></div>
                                    <button onClick={() => toast.success('Profile updated!')} className="btn-secondary">Save Changes</button>
                                </div>
                            </div>
                        )}
                        {activeTab === 'notifications' && (
                            <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-8 animate-fade-in">
                                <h3 className="font-bold text-gunmetal text-lg mb-6">Notification Preferences</h3>
                                <div className="space-y-4">
                                    {['Email notifications', 'Push notifications', 'Like notifications', 'Comment notifications', 'Follow notifications'].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-light-cyan/20 transition-colors">
                                            <p className="text-sm font-medium text-gunmetal">{item}</p>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                                <div className="w-11 h-6 bg-columbia-blue/50 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gunmetal" />
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {activeTab === 'security' && (
                            <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-8 animate-fade-in">
                                <h3 className="font-bold text-gunmetal text-lg mb-6">Security</h3>
                                <div className="space-y-5">
                                    <div><label className="text-sm font-medium text-gunmetal mb-2 block">Current Password</label><input type="password" className="input-field" /></div>
                                    <div><label className="text-sm font-medium text-gunmetal mb-2 block">New Password</label><input type="password" className="input-field" /></div>
                                    <button onClick={() => toast.success('Password updated!')} className="btn-secondary">Update Password</button>
                                </div>
                            </div>
                        )}
                        {activeTab === 'appearance' && (
                            <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-8 animate-fade-in">
                                <h3 className="font-bold text-gunmetal text-lg mb-6">Appearance</h3>

                                {/* Theme selection */}
                                <div className="mb-8">
                                    <p className="text-sm font-medium text-gunmetal mb-4">Theme Mode</p>
                                    <div className="grid grid-cols-3 gap-4">
                                        {themeOptions.map((opt) => (
                                            <button
                                                key={opt.id}
                                                onClick={() => {
                                                    setTheme(opt.id);
                                                    toast.success(`Theme set to ${opt.label}`);
                                                }}
                                                className={`flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all duration-200 ${theme === opt.id
                                                        ? 'border-gunmetal bg-light-cyan/20 shadow-sm'
                                                        : 'border-columbia-blue/30 hover:border-cadet-gray'
                                                    }`}
                                            >
                                                <opt.icon className={`text-3xl ${theme === opt.id ? 'text-gunmetal' : 'text-cadet-gray'}`} />
                                                <div className="text-center">
                                                    <p className={`font-bold text-sm ${theme === opt.id ? 'text-gunmetal' : 'text-slate-gray'}`}>{opt.label}</p>
                                                    <p className="text-xs text-cadet-gray mt-0.5">{opt.desc}</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Color accent (visual only for now) */}
                                <div>
                                    <p className="text-sm font-medium text-gunmetal mb-4">Accent Color</p>
                                    <div className="flex gap-4">
                                        {[
                                            { color: '#253237', name: 'Gunmetal' },
                                            { color: '#C2DFE3', name: 'Columbia' },
                                            { color: '#5C6B73', name: 'Slate' },
                                            { color: '#9DB4C0', name: 'Cadet' },
                                        ].map((c) => (
                                            <button key={c.name} className="flex flex-col items-center gap-2 group">
                                                <div
                                                    className={`w-10 h-10 rounded-full border-4 transition-transform group-hover:scale-110 ${c.name === 'Gunmetal' ? 'border-gunmetal scale-110' : 'border-transparent'
                                                        }`}
                                                    style={{ backgroundColor: c.color }}
                                                />
                                                <span className="text-xs text-cadet-gray">{c.name}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
