const jwt = require('jsonwebtoken');
const env = require('../config/env');

// Middleware that protects admin routes.
// Why: public customers never need access to admin data; only a valid signed token can pass.
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required.'
    });
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.admin = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.'
    });
  }
}

module.exports = { requireAdmin };
