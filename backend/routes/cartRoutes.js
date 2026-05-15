const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const { Product } = require('../models/Category');

// Cart is stored in user document for simplicity
// For guests, cart is managed client-side in localStorage

router.get('/', protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart.product');
  res.json({ success: true, cart: user.cart || [] });
}));

module.exports = router;
