const router = require('express').Router();
const User = require('../models/User');
const Follow = require('../models/Follow');
const Post = require('../models/Post');
const Notification = require('../models/Notification');
const { authenticate } = require('../middleware/auth');

// GET /api/users/:username/profile — Get public user profile + their posts
router.get('/:username/profile', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() }).select('-passwordHash');
    if (!user) return res.status(404).json({ error: 'User not found' });

    const posts = await Post.find({ author: user._id })
      .sort({ _id: -1 })
      .limit(20)
      .populate('author', 'username displayName avatar isVerified')
      .lean();

    // Check if requesting user follows this user
    let isFollowing = false;
    if (req.headers.authorization) {
      const jwt = require('jsonwebtoken');
      try {
        const token = req.headers.authorization.slice(7);
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const follow = await Follow.findOne({ follower: payload.userId, following: user._id });
        isFollowing = !!follow;
      } catch (_) {}
    }

    const enrichedPosts = posts.map((p) => ({
      ...p,
      id: p._id,
      isLiked: false,
      isSaved: false,
      stats: { likes: p.likes.length, comments: p.comments.length, shares: 0 },
    }));

    res.json({
      user: { ...user.toPublicJSON(), isFollowing },
      posts: enrichedPosts,
    });
  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/users/:id/follow — Follow a user
router.post('/:id/follow', authenticate, async (req, res) => {
  try {
    const targetId = req.params.id;
    if (targetId === req.user._id.toString()) {
      return res.status(400).json({ error: 'You cannot follow yourself' });
    }

    const target = await User.findById(targetId);
    if (!target) return res.status(404).json({ error: 'User not found' });

    // Upsert: create follow edge (idempotent)
    const existing = await Follow.findOne({ follower: req.user._id, following: targetId });
    if (existing) {
      return res.status(409).json({ error: 'Already following' });
    }

    await Follow.create({ follower: req.user._id, following: targetId });

    // Update follower/following counts atomically
    await Promise.all([
      User.findByIdAndUpdate(req.user._id, { $inc: { followingCount: 1 } }),
      User.findByIdAndUpdate(targetId, { $inc: { followersCount: 1 } }),
    ]);

    // Create notification for target user
    const notif = await Notification.create({
      recipient: targetId,
      type: 'follow',
      sourceUser: req.user._id,
    });

    // Real-time: emit to target's socket room
    req.app.get('io').to(`user:${targetId}`).emit('notification:new', {
      id: notif._id,
      type: 'follow',
      sourceUser: {
        id: req.user._id,
        username: req.user.username,
        displayName: req.user.displayName,
        avatar: req.user.avatar,
      },
      createdAt: notif.createdAt,
      isRead: false,
    });

    res.json({ isFollowing: true, followersCount: target.followersCount + 1 });
  } catch (err) {
    console.error('Follow error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/users/:id/follow — Unfollow a user
router.delete('/:id/follow', authenticate, async (req, res) => {
  try {
    const targetId = req.params.id;
    const result = await Follow.findOneAndDelete({ follower: req.user._id, following: targetId });

    if (!result) return res.status(404).json({ error: 'Not following this user' });

    await Promise.all([
      User.findByIdAndUpdate(req.user._id, { $inc: { followingCount: -1 } }),
      User.findByIdAndUpdate(targetId, { $inc: { followersCount: -1 } }),
    ]);

    const target = await User.findById(targetId).select('followersCount');
    res.json({ isFollowing: false, followersCount: target.followersCount });
  } catch (err) {
    console.error('Unfollow error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
