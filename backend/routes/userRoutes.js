const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// Admin: get all users
router.get('/', protect, admin, asyncHandler(async (req, res) => {
  const users = await User.find().sort('-createdAt');
  res.json({ success: true, users });
}));

// Admin: toggle user active status
router.put('/:id/toggle', protect, admin, asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404); throw new Error('User not found'); }
  user.isActive = !user.isActive;
  await user.save();
  res.json({ success: true, user });
}));

// Admin: delete user
router.delete('/:id', protect, admin, asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'User deleted' });
}));

module.exports = router;
