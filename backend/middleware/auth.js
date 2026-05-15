const jwt         = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User        = require('../models/User');

// ── protect: verify JWT and attach user ─────────────────────────────────────
exports.protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401); throw new Error('Not authorized — no token provided');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_change_in_production');
  } catch (err) {
    res.status(401);
    throw new Error(err.name === 'TokenExpiredError' ? 'Token expired, please log in again' : 'Invalid token');
  }

  const user = await User.findById(decoded.id).select('-password');
  if (!user)          { res.status(401); throw new Error('User belonging to this token no longer exists'); }
  if (!user.isActive) { res.status(403); throw new Error('Your account has been deactivated'); }

  req.user = user;
  next();
});

// ── admin: must be admin role ─────────────────────────────────────────────────
exports.admin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403); throw new Error('Access denied — Admin only');
  }
  next();
};

// ── optionalAuth: attach user if token present, but don't block ───────────────
exports.optionalAuth = asyncHandler(async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_change_in_production');
      req.user = await User.findById(decoded.id).select('-password');
    } catch (_) {
      // Token invalid — continue as guest
    }
  }
  next();
});

// const jwt = require('jsonwebtoken');
// const asyncHandler = require('express-async-handler');
// const User = require('../models/User');

// // Protect routes - verify JWT
// exports.protect = asyncHandler(async (req, res, next) => {
//   let token;
//   if (req.headers.authorization?.startsWith('Bearer ')) {
//     token = req.headers.authorization.split(' ')[1];
//   }
//   if (!token) {
//     res.status(401); throw new Error('Not authorized, no token');
//   }
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = await User.findById(decoded.id).select('-password');
//     if (!req.user) { res.status(401); throw new Error('User not found'); }
//     next();
//   } catch {
//     res.status(401); throw new Error('Not authorized, invalid token');
//   }
// });

// // Admin only
// exports.admin = (req, res, next) => {
//   if (req.user?.role !== 'admin') {
//     res.status(403); throw new Error('Access denied: Admins only');
//   }
//   next();
// };

// // Optional auth (doesn't block if no token)
// exports.optionalAuth = asyncHandler(async (req, res, next) => {
//   let token;
//   if (req.headers.authorization?.startsWith('Bearer ')) {
//     token = req.headers.authorization.split(' ')[1];
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = await User.findById(decoded.id).select('-password');
//     } catch {}
//   }
//   next();
// });
