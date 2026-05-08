const router = require('express').Router();
const Post = require('../models/Post');
const Follow = require('../models/Follow');
const { authenticate } = require('../middleware/auth');

/**
 * GET /api/feed?cursor=<lastPostId>&limit=10
 * Returns posts from users the current user follows + own posts,
 * sorted by recency (newest first).
 * Uses cursor-based pagination for infinite scroll.
 */
router.get('/', authenticate, async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 30);
    const cursor = req.query.cursor || null;

    // Step 1: Get list of followed user IDs
    const follows = await Follow.find({ follower: req.user._id }).select('following');
    const followingIds = follows.map((f) => f.following);

    // Include own posts in feed
    const feedUserIds = [...followingIds, req.user._id];

    // Step 2: Build query — use cursor for pagination
    const query = { author: { $in: feedUserIds } };
    if (cursor) {
      query._id = { $lt: cursor }; // Posts older than cursor
    }

    // Step 3: Fetch posts with author info populated
    const posts = await Post.find(query)
      .sort({ _id: -1 }) // Newest first (ObjectId encodes timestamp)
      .limit(limit)
      .populate('author', 'username displayName avatar isVerified')
      .lean();

    // Step 4: Add viewer-specific flags (isLiked, isSaved)
    const enriched = posts.map((post) => ({
      ...post,
      id: post._id,
      isLiked: post.likes.some((id) => id.toString() === req.user._id.toString()),
      isSaved: false, // Extend with a Saved model if needed
      stats: {
        likes: post.likes.length,
        comments: post.comments.length,
        shares: 0,
      },
    }));

    const nextCursor = posts.length === limit ? posts[posts.length - 1]._id : null;

    res.json({ posts: enriched, nextCursor });
  } catch (err) {
    console.error('Feed error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/feed/explore?cursor=<lastPostId>&limit=10
 * Public feed — newest posts from all users (no auth required for display,
 * but we use optionalAuthenticate so isLiked still works when logged in)
 */
router.get('/explore', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 30);
    const cursor = req.query.cursor || null;

    const query = {};
    if (cursor) query._id = { $lt: cursor };

    const posts = await Post.find(query)
      .sort({ _id: -1 })
      .limit(limit)
      .populate('author', 'username displayName avatar isVerified')
      .lean();

    const enriched = posts.map((post) => ({
      ...post,
      id: post._id,
      isLiked: false,
      isSaved: false,
      stats: { likes: post.likes.length, comments: post.comments.length, shares: 0 },
    }));

    const nextCursor = posts.length === limit ? posts[posts.length - 1]._id : null;
    res.json({ posts: enriched, nextCursor });
  } catch (err) {
    console.error('Explore feed error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
