const asyncHandler = require('express-async-handler');
const crypto       = require('crypto');
const { Order }    = require('../models/Order');
const { sendOrderConfirmation } = require('../utils/email');
const Razorpay = require('razorpay');

// Lazily create Razorpay instance only when keys are available
// const getRazorpay = () => {
//   if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
//     throw new Error('Razorpay credentials not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env');
//   }
//   const Razorpay = require('razorpay');
//   return new Razorpay({
//     key_id:     process.env.RAZORPAY_KEY_ID,
//     key_secret: process.env.RAZORPAY_KEY_SECRET,
//   });
// };
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

exports.createPaymentOrder = asyncHandler(async (req, res) => {
  const { amount, currency = 'INR' } = req.body;

  if (!amount || amount <= 0) {
    res.status(400);
    throw new Error('Valid amount is required');
  }

  const options = {
    amount: Math.round(Number(amount) * 100), // convert to paise
    currency,
    receipt: `rcpt_${Date.now()}`,
  };

  const order = await razorpay.orders.create(options);

  res.json({
    success: true,
    order,
    key: process.env.RAZORPAY_KEY_ID,
  });
});

// // ── @route  POST /api/payment/create-order ────────────────────────────────────
// exports.createPaymentOrder = asyncHandler(async (req, res) => {
//   const { amount, currency = 'INR' } = req.body;
//   if (!amount || amount <= 0) { res.status(400); throw new Error('Valid amount is required'); }

//   const razorpay = getRazorpay();
//   const order = await razorpay.orders.create({
//     amount:   Math.round(Number(amount) * 100), // convert to paise
//     currency,
//     receipt:  `rcpt_${Date.now()}`,
//   });

//   res.json({ success: true, order, key: process.env.RAZORPAY_KEY_ID });
// });

// ── @route  POST /api/payment/verify ─────────────────────────────────────────
exports.verifyPayment = asyncHandler(async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    orderData,
  } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    res.status(400); throw new Error('Payment details missing');
  }

  // Verify signature
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSignature !== razorpay_signature) {
    res.status(400); throw new Error('Payment verification failed — signature mismatch');
  }

  const order = await Order.create({
    ...orderData,
    user:              req.user._id,
    paymentStatus:     'paid',
    paymentMethod:     'Razorpay',
    razorpayOrderId:   razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
  });

  // Send confirmation (non-blocking)
  sendOrderConfirmation(req.user.email, order).catch(console.error);

  res.status(201).json({ success: true, order });
});

// ── @route  GET /api/orders/my ────────────────────────────────────────────────
exports.getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort('-createdAt')
    .populate('items.product', 'name images slug');
  res.json({ success: true, orders });
});

// ── @route  GET /api/orders/:id ───────────────────────────────────────────────
exports.getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('user', 'name email phone');
  if (!order) { res.status(404); throw new Error('Order not found'); }

  // Allow owner or admin
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized to view this order');
  }
  res.json({ success: true, order });
});

// ── @route  GET /api/orders (admin) ──────────────────────────────────────────
exports.getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .sort('-createdAt')
    .populate('user', 'name email');
  res.json({ success: true, orders });
});

// ── @route  PUT /api/orders/:id/status (admin) ───────────────────────────────
exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const validStatuses = ['processing', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    res.status(400); throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
  }

  const update = { orderStatus: status };
  if (status === 'delivered') update.deliveredAt = new Date();

  const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
  if (!order) { res.status(404); throw new Error('Order not found'); }
  res.json({ success: true, order });
});

// const asyncHandler = require('express-async-handler');
// // const Razorpay = require('razorpay');
// const crypto = require('crypto');
// const { Order } = require('../models/Order');
// const { sendOrderConfirmation } = require('../utils/email');
// import Razorpay from "razorpay";

// const razorpay = new Razorpay({
//   key_id:     process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });


// export const createOrder = async (req, res) => {
//   try {
//     console.log("BODY:", req.body); // 👈 IMPORTANT

//     const { amount } = req.body;

//     if (!amount) {
//       return res.status(400).json({ message: "Amount is required" });
//     }

//     const options = {
//       amount: Math.round(amount * 100), // ✅ convert to paise
//       currency: "INR",
//       receipt: `receipt_${Date.now()}`,
//     };

//     const order = await razorpay.orders.create(options);

//     res.json({
//       order,
//       key: process.env.RAZORPAY_KEY_ID,
//     });

//   } catch (error) {
//     console.log("RAZORPAY ERROR:", error); // 👈 THIS WILL SHOW REAL ISSUE
//     res.status(500).json({ message: "Server Error" });
//   }
// };
// // @desc  Create Razorpay order
// // @route POST /api/payment/create-order
// exports.createPaymentOrder = asyncHandler(async (req, res) => {
//   const { amount, currency = 'INR' } = req.body;
//   const options = {
//     amount: Math.round(amount * 100), // paise
//     currency,
//     receipt: `receipt_${Date.now()}`,
//   };
//   const order = await razorpay.orders.create(options);
//   res.json({ success: true, order, key: process.env.RAZORPAY_KEY_ID });
// });

// // @desc  Verify payment & create order
// // @route POST /api/payment/verify
// exports.verifyPayment = asyncHandler(async (req, res) => {
//   const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = req.body;

//   const sign = razorpay_order_id + '|' + razorpay_payment_id;
//   const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
//     .update(sign).digest('hex');

//   if (expected !== razorpay_signature) {
//     res.status(400); throw new Error('Payment verification failed');
//   }

//   const order = await Order.create({
//     ...orderData,
//     user: req.user._id,
//     paymentStatus: 'paid',
//     paymentMethod: 'Razorpay',
//     razorpayOrderId: razorpay_order_id,
//     razorpayPaymentId: razorpay_payment_id,
//   });

//   await sendOrderConfirmation(req.user.email, order);
//   res.json({ success: true, order });
// });

// // @desc  Get user orders
// // @route GET /api/orders/my
// exports.getMyOrders = asyncHandler(async (req, res) => {
//   const orders = await Order.find({ user: req.user._id }).sort('-createdAt')
//     .populate('items.product', 'name images');
//   res.json({ success: true, orders });
// });

// // @desc  Get single order
// // @route GET /api/orders/:id
// exports.getOrder = asyncHandler(async (req, res) => {
//   const order = await Order.findById(req.params.id).populate('user', 'name email');
//   if (!order || (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin')) {
//     res.status(404); throw new Error('Order not found');
//   }
//   res.json({ success: true, order });
// });

// // @desc  Admin: get all orders
// // @route GET /api/orders
// exports.getAllOrders = asyncHandler(async (req, res) => {
//   const orders = await Order.find().sort('-createdAt').populate('user', 'name email');
//   res.json({ success: true, orders });
// });

// // @desc  Admin: update order status
// // @route PUT /api/orders/:id/status
// exports.updateOrderStatus = asyncHandler(async (req, res) => {
//   const order = await Order.findByIdAndUpdate(
//     req.params.id,
//     { orderStatus: req.body.status, ...(req.body.status === 'delivered' ? { deliveredAt: Date.now() } : {}) },
//     { new: true }
//   );
//   res.json({ success: true, order });
// });
