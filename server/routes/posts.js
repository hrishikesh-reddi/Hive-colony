const router = require('express').Router();
const Post = require('../models/Post');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { authenticate } = require('../middleware/auth');

// Helper: broadcast Socket.io notification
function notify(io, recipientId, type, sourceUser, post = null) {
  if (recipientId.toString() === sourceUser._id.toString()) return; // Don't self-notify
  Notification.create({
    recipient: recipientId,
    type,
    sourceUser: sourceUser._id,
    post: post?._id || null,
  }).then((notif) => {
    // Emit to the recipient's personal socket room
    io.to(`user:${recipientId}`).emit('notification:new', {
      id: notif._id,
      type,
      sourceUser: {
        id: sourceUser._id,
        username: sourceUser.username,
        displayName: sourceUser.displayName,
        avatar: sourceUser.avatar,
      },
      post: post ? { id: post._id, content: post.content } : null,
      createdAt: notif.createdAt,
      isRead: false,
    });
  });
}

// POST /api/posts — Create a new post
router.post('/', authenticate, async (req, res) => {
  try {
    const { content, media, poll, community } = req.body;
    if ((!content || !content.trim()) && (!media || media.length === 0) && !poll) {
      return res.status(400).json({ error: 'Post must contain text, media, or a poll' });
    }

    const post = await Post.create({
      author: req.user._id,
      content: content.trim(),
      media: media || [],
      poll: poll || undefined,
      community: community || null,
    });

    // Bump user's post count
    await User.findByIdAndUpdate(req.user._id, { $inc: { postsCount: 1 } });

    const populated = await post.populate('author', 'username displayName avatar isVerified');

    res.status(201).json({
      ...populated.toJSON(),
      id: populated._id,
      isLiked: false,
      isSaved: false,
      stats: { likes: 0, comments: 0, shares: 0 },
    });
  } catch (err) {
    console.error('Create post error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/posts/:id — Delete own post
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    await post.deleteOne();
    await User.findByIdAndUpdate(req.user._id, { $inc: { postsCount: -1 } });
    res.json({ message: 'Post deleted' });
  } catch (err) {
    console.error('Delete post error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/posts/:id/like — Toggle like on a post
router.post('/:id/like', authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username displayName avatar');
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const userId = req.user._id;
    const alreadyLiked = post.likes.some((id) => id.toString() === userId.toString());

    if (alreadyLiked) {
      post.likes.pull(userId);
    } else {
      post.likes.push(userId);
      // Notify post author
      notify(req.app.get('io'), post.author._id, 'like', req.user, post);
    }
    await post.save();

    const io = req.app.get('io');
    io.emit('post:liked', { postId: post._id, count: post.likes.length });

    res.json({ isLiked: !alreadyLiked, likeCount: post.likes.length });
  } catch (err) {
    console.error('Like error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/posts/:id/comment — Add a comment
router.post('/:id/comment', authenticate, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'Comment cannot be empty' });
    }

    const post = await Post.findById(req.params.id).populate('author', 'username displayName avatar');
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const comment = { author: req.user._id, content: content.trim() };
    post.comments.push(comment);
    await post.save();

    const newComment = post.comments[post.comments.length - 1];

    // Notify post author
    notify(req.app.get('io'), post.author._id, 'comment', req.user, post);

    // Broadcast to all viewers of this post
    req.app.get('io').emit('post:commented', {
      postId: post._id,
      comment: {
        id: newComment._id,
        content: newComment.content,
        createdAt: newComment.createdAt,
        author: {
          id: req.user._id,
          username: req.user.username,
          displayName: req.user.displayName,
          avatar: req.user.avatar,
        },
      },
    });

    res.status(201).json({
      id: newComment._id,
      content: newComment.content,
      createdAt: newComment.createdAt,
      author: {
        id: req.user._id,
        username: req.user.username,
        displayName: req.user.displayName,
        avatar: req.user.avatar,
      },
      likes: 0,
      isLiked: false,
    });
  } catch (err) {
    console.error('Comment error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/posts/:id/comments — Fetch comments for a post
router.get('/:id/comments', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .select('comments')
      .populate('comments.author', 'username displayName avatar');

    if (!post) return res.status(404).json({ error: 'Post not found' });

    const comments = post.comments.map((c) => ({
      id: c._id,
      content: c.content,
      createdAt: c.createdAt,
      likes: c.likes.length,
      isLiked: false,
      author: {
        id: c.author._id,
        username: c.author.username,
        displayName: c.author.displayName,
        avatar: c.author.avatar,
      },
    }));

    res.json({ comments });
  } catch (err) {
    console.error('Get comments error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
