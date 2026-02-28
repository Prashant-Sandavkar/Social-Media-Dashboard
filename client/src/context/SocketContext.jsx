import { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
    const { user } = useAuth();
    const [socket, setSocket] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const socketRef = useRef(null);

    useEffect(() => {
        if (user) {
            const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
            const newSocket = io(SOCKET_URL, {
                withCredentials: true,
                transports: ['websocket', 'polling'],
            });

            newSocket.on('connect', () => {
                console.log('🔌 Socket connected');
                newSocket.emit('join', user._id);
            });

            newSocket.on('notification', (notification) => {
                setNotifications((prev) => [notification, ...prev]);
                setUnreadCount((prev) => prev + 1);
            });

            newSocket.on('onlineUsers', (users) => {
                setOnlineUsers(users);
            });

            newSocket.on('disconnect', () => {
                console.log('🔌 Socket disconnected');
            });

            socketRef.current = newSocket;
            setSocket(newSocket);

            return () => {
                newSocket.disconnect();
            };
        }
    }, [user]);

    const markAllRead = () => {
        setUnreadCount(0);
        setNotifications((prev) =>
            prev.map((n) => ({ ...n, read: true }))
        );
    };

    return (
        <SocketContext.Provider
            value={{
                socket,
                notifications,
                setNotifications,
                unreadCount,
                setUnreadCount,
                onlineUsers,
                markAllRead,
            }}
        >
            {children}
        </SocketContext.Provider>
    );
};
