// ==========================================
// JWT AUTHENTICATION MIDDLEWARE & ROUTE
// Location in actual code: server/middleware/auth.js & server/routes/auth.js
// ==========================================

const jwt = require('jsonwebtoken');

// 1. GENERATING THE TOKEN (During Login)
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_key', {
    expiresIn: '90d',
  });
};

// 2. VERIFYING THE TOKEN (Protecting Routes)
const authenticate = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ error: 'Not authorized, no token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_key');
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    res.status(401).json({ error: 'Not authorized, token failed' });
  }
};

module.exports = { signToken, authenticate };
