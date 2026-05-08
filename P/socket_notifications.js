// ==========================================
// SOCKET.IO REAL-TIME NOTIFICATIONS
// Location in actual code: server/index.js & server/routes/posts.js
// ==========================================

const { Server } = require('socket.io');

// 1. INITIALIZING THE SOCKET SERVER
const io = new Server(httpServer, {
  cors: { origin: '*' }
});

// 2. HANDLING CONNECTIONS AND PRIVATE ROOMS
io.on('connection', (socket) => {
  console.log('[Socket.io] Client connected:', socket.id);

  // Users join a private room identified by their database User ID
  socket.on('join', (userId) => {
    socket.join(`user:${userId}`);
    console.log(`User ${userId} joined their personal notification room`);
  });
});

// 3. BROADCASTING A LIVE NOTIFICATION (When a user gets a new follower or like)
const sendLiveNotification = (recipientId, notificationData) => {
  // Emits the 'new_notification' event ONLY to the specific user's room
  io.to(`user:${recipientId}`).emit('new_notification', notificationData);
};
