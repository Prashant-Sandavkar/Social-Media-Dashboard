const setupSocket = (io) => {
    // Track online users
    const onlineUsers = new Map();

    io.on('connection', (socket) => {
        console.log(`🔌 User connected: ${socket.id}`);

        // User joins their personal room for notifications
        socket.on('join', (userId) => {
            socket.join(userId);
            onlineUsers.set(userId, socket.id);
            io.emit('onlineUsers', Array.from(onlineUsers.keys()));
            console.log(`👤 User ${userId} joined their room`);
        });

        // Typing indicator
        socket.on('typing', ({ postId, username }) => {
            socket.broadcast.emit('userTyping', { postId, username });
        });

        socket.on('stopTyping', ({ postId }) => {
            socket.broadcast.emit('userStoppedTyping', { postId });
        });

        socket.on('disconnect', () => {
            // Remove from online users
            for (const [userId, socketId] of onlineUsers.entries()) {
                if (socketId === socket.id) {
                    onlineUsers.delete(userId);
                    break;
                }
            }
            io.emit('onlineUsers', Array.from(onlineUsers.keys()));
            console.log(`🔌 User disconnected: ${socket.id}`);
        });
    });
};

export default setupSocket;
