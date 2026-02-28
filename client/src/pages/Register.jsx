import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import {
    HiOutlineMail,
    HiOutlineLockClosed,
    HiOutlineEye,
    HiOutlineEyeOff,
    HiOutlineUser,
} from 'react-icons/hi';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        if (!username || !email || !password || !confirmPassword) {
            toast.error('Please fill in all fields');
            return false;
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            toast.error('Please enter a valid email');
            return false;
        }
        if (password.length < 8) {
            toast.error('Password must be at least 8 characters');
            return false;
        }
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            await register(username, email, password);
            toast.success('Account created!');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Panel – Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gunmetal relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gunmetal via-slate-gray/20 to-gunmetal" />
                <div className="absolute top-0 left-0 w-96 h-96 bg-columbia-blue/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-72 h-72 bg-light-cyan/5 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col justify-center px-16">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-columbia-blue to-light-cyan flex items-center justify-center mb-8">
                        <span className="text-gunmetal font-bold text-3xl">S</span>
                    </div>
                    <h2 className="text-4xl font-bold text-white leading-tight">
                        Join the<br />
                        <span className="text-columbia-blue">Community</span>
                    </h2>
                    <p className="text-cadet-gray mt-4 text-lg leading-relaxed max-w-md">
                        Create your account and start tracking your social media performance with real-time analytics.
                    </p>

                    {/* Features list */}
                    <div className="mt-12 space-y-4">
                        {['Real-time analytics dashboard', 'Track engagement & growth', 'Audience demographics insights', 'Post scheduling & media uploads'].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-columbia-blue/20 flex items-center justify-center flex-shrink-0">
                                    <span className="text-columbia-blue text-xs">✓</span>
                                </div>
                                <p className="text-cadet-gray text-sm">{feature}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel – Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-light-cyan/30 via-white to-columbia-blue/10 px-6">
                <div className="w-full max-w-md">
                    <div className="lg:hidden mb-8">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-columbia-blue to-light-cyan flex items-center justify-center mb-4">
                            <span className="text-gunmetal font-bold text-xl">S</span>
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-gunmetal">Create Account</h2>
                    <p className="text-slate-gray mt-2 mb-8">Get started with your free account</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gunmetal mb-2 block">Username</label>
                            <div className="relative">
                                <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-cadet-gray" />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="johndoe"
                                    className="input-field pl-11"
                                    id="register-username"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gunmetal mb-2 block">Email</label>
                            <div className="relative">
                                <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-cadet-gray" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="input-field pl-11"
                                    id="register-email"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gunmetal mb-2 block">Password</label>
                            <div className="relative">
                                <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-cadet-gray" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Min 8 characters"
                                    className="input-field pl-11 pr-12"
                                    id="register-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-cadet-gray hover:text-gunmetal transition-colors"
                                >
                                    {showPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                                </button>
                            </div>
                            {password && (
                                <div className="mt-2 flex gap-1">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            className={`h-1 flex-1 rounded-full transition-colors ${password.length >= i * 3
                                                    ? password.length >= 12
                                                        ? 'bg-emerald-500'
                                                        : password.length >= 8
                                                            ? 'bg-yellow-500'
                                                            : 'bg-red-400'
                                                    : 'bg-columbia-blue/30'
                                                }`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gunmetal mb-2 block">Confirm Password</label>
                            <div className="relative">
                                <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-cadet-gray" />
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Re-enter password"
                                    className="input-field pl-11"
                                    id="register-confirm-password"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-gunmetal text-white font-bold rounded-xl hover:bg-slate-gray transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-gunmetal/20 mt-6"
                            id="register-submit"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </form>

                    <p className="text-center text-sm text-slate-gray mt-8">
                        Already have an account?{' '}
                        <Link to="/login" className="text-gunmetal font-semibold hover:underline">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
