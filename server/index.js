require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Route imports
const authRoutes = require('./routes/auth');
const feedRoutes = require('./routes/feed');
const postsRoutes = require('./routes/posts');
const usersRoutes = require('./routes/users');
const uploadRoutes = require('./routes/upload');
const notificationRoutes = require('./routes/notifications');

// Models
const User = require('./models/User');
const Post = require('./models/Post');

const app = express();
const httpServer = http.createServer(app);

// ─── Socket.io Setup ─────────────────────────────────────────────────────────
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

// Make io accessible from route handlers via req.app.get('io')
app.set('io', io);

io.on('connection', (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);

  // Client joins their personal room to receive targeted notifications
  socket.on('join', ({ userId }) => {
    if (userId) {
      socket.join(`user:${userId}`);
      console.log(`[Socket.io] User ${userId} joined room user:${userId}`);
    }
  });

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
  });
});

// ─── MongoDB Connection ───────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hive')
  .then(() => console.log('[MongoDB] Connected successfully'))
  .catch((err) => console.error('[MongoDB] Connection error:', err));

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── EJS Setup (JSP-equivalent for public profiles) ─────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/feed', feedRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// ─── EJS Public Profile Route (JSP-equivalent) ───────────────────────────────
// GET /u/:username — Server-rendered public profile page (no login required)
app.get('/u/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() }).select('-passwordHash');
    if (!user) {
      return res.status(404).send('<h1>User not found</h1>');
    }

    const posts = await Post.find({ author: user._id })
      .sort({ _id: -1 })
      .limit(10)
      .lean();

    const enrichedPosts = posts.map((p) => ({
      ...p,
      likeCount: p.likes.length,
      commentCount: p.comments.length,
    }));

    res.render('profile', {
      user: user.toPublicJSON(),
      posts: enrichedPosts,
    });
  } catch (err) {
    console.error('[EJS Profile] Error:', err);
    res.status(500).send('<h1>Server error</h1>');
  }
});

// ─── Serve React SPA (production) ────────────────────────────────────────────
if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '..', 'dist');
  app.use(express.static(distPath));
  // All non-API routes serve the React app
  app.get(/^(?!\/api|\/u\/).*/, (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`\n🐝 Hive Server running on http://localhost:${PORT}`);
  console.log(`   API:            http://localhost:${PORT}/api`);
  console.log(`   Public Profile: http://localhost:${PORT}/u/:username`);
  console.log(`   Health:         http://localhost:${PORT}/api/health\n`);
});
