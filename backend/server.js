const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
const dotenv     = require('dotenv');
const rateLimit  = require('express-rate-limit');

dotenv.config();

const app = express();

// ── Rate limiting ─────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  message: { success: false, message: 'Too many requests, please try again later.' },
});
app.use('/api/', limiter);

// ── CORS ──────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:5173',
  'http://localhost:3000',
];
app.use(cors({
  origin: (origin, cb) => {
    // Allow requests with no origin (e.g. curl, Postman)
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS blocked: ${origin}`));
  },
  credentials: true,
}));

// ── Body parsers ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// ── MongoDB ───────────────────────────────────────────────────────────────────
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/taasa_ecommerce');
    console.log(`✅ MongoDB: ${conn.connection.host}`);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
};
connectDB();

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth',       require('./routes/authRoutes'));
app.use('/api/users',      require('./routes/userRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/products',   require('./routes/productRoutes'));
app.use('/api/cart',       require('./routes/cartRoutes'));
app.use('/api/orders',     require('./routes/orderRoutes'));
app.use('/api/blogs',      require('./routes/blogRoutes'));
app.use('/api/inquiries',  require('./routes/inquiryRoutes'));
app.use('/api/careers',    require('./routes/careerRoutes'));
app.use('/api/contact',    require('./routes/contactRoutes'));
app.use('/api/payment',    require('./routes/paymentRoutes'));
app.use('/api/whatsapp',   require('./routes/whatsappRoutes'));

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) =>
  res.json({ status: 'OK', time: new Date(), env: process.env.NODE_ENV })
);

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ── Global error handler ──────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(`\n❌ [${req.method}] ${req.originalUrl}`);
  console.error(err.stack || err.message);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ success: false, message: messages.join('. ') });
  }
  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return res.status(400).json({ success: false, message: `${field} already exists` });
  }
  // JWT errors
  if (err.name === 'JsonWebTokenError')  return res.status(401).json({ success: false, message: 'Invalid token' });
  if (err.name === 'TokenExpiredError')  return res.status(401).json({ success: false, message: 'Token expired' });

  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📧 SMTP: ${process.env.SMTP_USER ? '✅ Configured' : '⚠️  Not configured (emails will be logged only)'}`);
  console.log(`💳 Razorpay: ${process.env.RAZORPAY_KEY_ID ? '✅ Configured' : '⚠️  Not configured'}`);
});

// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const path = require('path');
// const rateLimit = require('express-rate-limit');

// dotenv.config();

// const app = express();

// // ── Rate limiting ──────────────────────────────────────────────────────────
// const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
// app.use('/api/', limiter);

// // ── Middleware ─────────────────────────────────────────────────────────────
// app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
// app.use(express.json({ limit: '50mb' }));
// app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// // ── Database ───────────────────────────────────────────────────────────────
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log('✅ MongoDB connected'))
//   .catch(err => { console.error('❌ MongoDB error:', err); process.exit(1); });

// // ── Routes ─────────────────────────────────────────────────────────────────
// app.use('/api/auth',       require('./routes/authRoutes'));
// app.use('/api/users',      require('./routes/userRoutes'));
// app.use('/api/categories', require('./routes/categoryRoutes'));
// app.use('/api/products',   require('./routes/productRoutes'));
// app.use('/api/cart',       require('./routes/cartRoutes'));
// app.use('/api/orders',     require('./routes/orderRoutes'));
// app.use('/api/blogs',      require('./routes/blogRoutes'));
// app.use('/api/inquiries',  require('./routes/inquiryRoutes'));
// app.use('/api/careers',    require('./routes/careerRoutes'));
// app.use('/api/contact',    require('./routes/contactRoutes'));
// app.use('/api/payment',    require('./routes/paymentRoutes'));
// app.use('/api/whatsapp',   require('./routes/whatsappRoutes'));

// // ── Health check ───────────────────────────────────────────────────────────
// app.get('/api/health', (req, res) => res.json({ status: 'OK', time: new Date() }));

// // ── Error handler ──────────────────────────────────────────────────────────
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(err.statusCode || 500).json({
//     success: false,
//     message: err.message || 'Internal Server Error',
//   });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
