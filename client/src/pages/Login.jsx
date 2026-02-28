import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error('Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            await login(email, password);
            toast.success('Welcome back!');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Panel – Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gunmetal relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gunmetal via-slate-gray/20 to-gunmetal" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-columbia-blue/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-light-cyan/5 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col justify-center px-16">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-columbia-blue to-light-cyan flex items-center justify-center mb-8">
                        <span className="text-gunmetal font-bold text-3xl">S</span>
                    </div>
                    <h2 className="text-4xl font-bold text-white leading-tight">
                        Social Media<br />
                        <span className="text-columbia-blue">Dashboard</span>
                    </h2>
                    <p className="text-cadet-gray mt-4 text-lg leading-relaxed max-w-md">
                        Track your engagement, grow your audience, and make data-driven decisions with powerful analytics.
                    </p>

                    {/* Floating stats cards */}
                    <div className="flex gap-4 mt-12">
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4">
                            <p className="text-2xl font-bold text-columbia-blue">12.4K</p>
                            <p className="text-xs text-cadet-gray mt-1">Active Users</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4">
                            <p className="text-2xl font-bold text-light-cyan">98.2%</p>
                            <p className="text-xs text-cadet-gray mt-1">Uptime</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-4">
                            <p className="text-2xl font-bold text-columbia-blue">4.9★</p>
                            <p className="text-xs text-cadet-gray mt-1">Rating</p>
                        </div>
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
                        <h1 className="text-2xl font-bold text-gunmetal">Social Dashboard</h1>
                    </div>

                    <h2 className="text-3xl font-bold text-gunmetal">Welcome back</h2>
                    <p className="text-slate-gray mt-2 mb-8">Sign in to your account to continue</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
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
                                    id="login-email"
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
                                    placeholder="••••••••"
                                    className="input-field pl-11 pr-12"
                                    id="login-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-cadet-gray hover:text-gunmetal transition-colors"
                                >
                                    {showPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-slate-gray">
                                <input type="checkbox" className="rounded border-columbia-blue" />
                                Remember me
                            </label>
                            <a href="#" className="text-slate-gray hover:text-gunmetal font-medium transition-colors">
                                Forgot password?
                            </a>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-gunmetal text-white font-bold rounded-xl hover:bg-slate-gray transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-gunmetal/20"
                            id="login-submit"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    <p className="text-center text-sm text-slate-gray mt-8">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-gunmetal font-semibold hover:underline">
                            Create Account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
