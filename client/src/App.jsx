import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Audience from './pages/Audience';
import Notifications from './pages/Notifications';
import Export from './pages/Export';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import LoadingSpinner from './components/LoadingSpinner';

const ProtectedRoute = () => {
    const { user, loading } = useAuth();
    if (loading) return <div className="flex items-center justify-center min-h-screen"><LoadingSpinner size="lg" /></div>;
    if (!user) return <Navigate to="/login" replace />;
    return (
        <SocketProvider>
            <div className="flex min-h-screen">
                <Sidebar />
                <div className="flex-1 overflow-auto">
                    <Outlet />
                </div>
            </div>
        </SocketProvider>
    );
};

const PublicRoute = () => {
    const { user, loading } = useAuth();
    if (loading) return <div className="flex items-center justify-center min-h-screen"><LoadingSpinner size="lg" /></div>;
    if (user) return <Navigate to="/dashboard" replace />;
    return <Outlet />;
};

const App = () => {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <AuthProvider>
                    <Toaster position="top-right" toastOptions={{
                        duration: 3000,
                        style: { background: '#253237', color: '#E0FBFC', borderRadius: '12px', fontSize: '14px' },
                    }} />
                    <Routes>
                        <Route element={<PublicRoute />}>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                        </Route>
                        <Route element={<ProtectedRoute />}>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/dashboard/analytics" element={<Analytics />} />
                            <Route path="/dashboard/audience" element={<Audience />} />
                            <Route path="/dashboard/notifications" element={<Notifications />} />
                            <Route path="/dashboard/export" element={<Export />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/profile/:username" element={<Profile />} />
                        </Route>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </AuthProvider>
            </BrowserRouter>
        </ThemeProvider>
    );
};

export default App;
