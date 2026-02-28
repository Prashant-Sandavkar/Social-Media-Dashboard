import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};

// Demo user for when backend is unavailable
const DEMO_USER = {
    _id: 'demo_user_001',
    username: 'demo_user',
    email: 'demo@social-dashboard.com',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=DU',
    role: 'user',
    bio: 'Demo user - exploring the dashboard',
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('accessToken');
            if (token) {
                try {
                    const { data } = await api.get('/auth/me');
                    setUser(data);
                    localStorage.setItem('user', JSON.stringify(data));
                } catch {
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('user');
                    setUser(null);
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await api.post('/auth/login', { email, password });
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
            return data;
        } catch (error) {
            // If backend is unavailable, enable demo mode
            if (!error.response) {
                console.warn('Backend unavailable — entering demo mode');
                localStorage.setItem('user', JSON.stringify(DEMO_USER));
                localStorage.setItem('accessToken', 'demo_token');
                setUser(DEMO_USER);
                return DEMO_USER;
            }
            throw error;
        }
    };

    const register = async (username, email, password) => {
        try {
            const { data } = await api.post('/auth/register', { username, email, password });
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
            return data;
        } catch (error) {
            // If backend is unavailable, enable demo mode
            if (!error.response) {
                console.warn('Backend unavailable — entering demo mode');
                const demoUser = { ...DEMO_USER, username, email };
                localStorage.setItem('user', JSON.stringify(demoUser));
                localStorage.setItem('accessToken', 'demo_token');
                setUser(demoUser);
                return demoUser;
            }
            throw error;
        }
    };

    const logout = async () => {
        try {
            await api.post('/auth/logout');
        } catch {
            // ignore
        }
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
