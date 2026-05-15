const mongoose = require('mongoose');
const slugify  = require('slugify');

// ── Order ─────────────────────────────────────────────────────────────────────
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name:     { type: String, required: true },
    image:    { type: String, default: '' },
    price:    { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  }],
  shippingAddress: {
    name:    { type: String, default: '' },
    phone:   { type: String, default: '' },
    line1:   { type: String, default: '' },
    line2:   { type: String, default: '' },
    city:    { type: String, default: '' },
    state:   { type: String, default: '' },
    pincode: { type: String, default: '' },
  },
  paymentMethod:     { type: String, enum: ['UPI', 'Card', 'COD', 'Razorpay', 'NetBanking'], default: 'Razorpay' },
  paymentStatus:     { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  razorpayOrderId:   { type: String, default: '' },
  razorpayPaymentId: { type: String, default: '' },
  itemsPrice:    { type: Number, default: 0 },
  shippingPrice: { type: Number, default: 0 },
  taxPrice:      { type: Number, default: 0 },
  totalPrice:    { type: Number, default: 0 },
  orderStatus:   { type: String, enum: ['processing', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'processing' },
  deliveredAt:   { type: Date },
  notes:         { type: String, default: '' },
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);

// ── Blog ──────────────────────────────────────────────────────────────────────
const blogSchema = new mongoose.Schema({
  title:       { type: String, required: [true, 'Title is required'], trim: true },
  slug:        { type: String, unique: true },
  content:     { type: String, required: [true, 'Content is required'] },
  excerpt:     { type: String, default: '' },
  image:       { url: { type: String, default: '' }, publicId: { type: String, default: '' } },
  author:      { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  authorName:  { type: String, default: 'Taasa Team' },
  tags:        [{ type: String }],
  category:    { type: String, default: 'General' },
  isPublished: { type: Boolean, default: false },
  views:       { type: Number, default: 0 },
  readTime:    { type: Number, default: 5 },
}, { timestamps: true });

blogSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Date.now();
  }
  next();
});

const Blog = mongoose.model('Blog', blogSchema);

// ── Inquiry ───────────────────────────────────────────────────────────────────
const inquirySchema = new mongoose.Schema({
  name:        { type: String, required: [true, 'Name is required'], trim: true },
  email:       { type: String, required: [true, 'Email is required'], lowercase: true, trim: true },
  phone:       { type: String, default: '' },
  product:     { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  productName: { type: String, default: '' },
  message:     { type: String, required: [true, 'Message is required'] },
  type:        { type: String, enum: ['quick', 'contact', 'product'], default: 'quick' },
  status:      { type: String, enum: ['new', 'read', 'replied', 'closed'], default: 'new' },
  source:      { type: String, default: 'website' },
}, { timestamps: true });

const Inquiry = mongoose.model('Inquiry', inquirySchema);

// ── Career ────────────────────────────────────────────────────────────────────
const careerSchema = new mongoose.Schema({
  name:        { type: String, required: [true, 'Name is required'], trim: true },
  email:       { type: String, required: [true, 'Email is required'], lowercase: true, trim: true },
  phone:       { type: String, required: [true, 'Phone is required'] },
  position:    { type: String, required: [true, 'Position is required'] },
  experience:  { type: String, default: '' },
  coverLetter: { type: String, default: '' },
  resume: {
    url:      { type: String, default: '' },
    publicId: { type: String, default: '' },
    filename: { type: String, default: '' },
  },
  status: {
    type: String,
    enum: ['applied', 'shortlisted', 'interviewed', 'selected', 'rejected'],
    default: 'applied',
  },
}, { timestamps: true });

const Career = mongoose.model('Career', careerSchema);

module.exports = { Order, Blog, Inquiry, Career };

// const mongoose = require('mongoose');
// const slugify = require('slugify');

// // ── Order ────────────────────────────────────────────────────────────────────
// const orderSchema = new mongoose.Schema({
//   user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   items: [{
//     product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
//     name:     String,
//     image:    String,
//     price:    Number,
//     quantity: Number,
//   }],
//   shippingAddress: {
//     name: String, phone: String, line1: String,
//     line2: String, city: String, state: String, pincode: String,
//   },
//   paymentMethod:  { type: String, enum: ['UPI', 'Card', 'COD', 'Razorpay'], default: 'Razorpay' },
//   paymentStatus:  { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
//   razorpayOrderId:String,
//   razorpayPaymentId:String,
//   itemsPrice:     Number,
//   shippingPrice:  { type: Number, default: 0 },
//   taxPrice:       { type: Number, default: 0 },
//   totalPrice:     Number,
//   orderStatus:    { type: String, enum: ['processing', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'processing' },
//   deliveredAt:    Date,
//   notes:          String,
// }, { timestamps: true });

// const Order = mongoose.model('Order', orderSchema);

// // ── Blog ─────────────────────────────────────────────────────────────────────
// const blogSchema = new mongoose.Schema({
//   title:      { type: String, required: true },
//   slug:       { type: String, unique: true },
//   content:    { type: String, required: true },
//   excerpt:    { type: String },
//   image:      { url: String, publicId: String },
//   author:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   authorName: String,
//   tags:       [String],
//   category:   { type: String, default: 'General' },
//   isPublished:{ type: Boolean, default: false },
//   views:      { type: Number, default: 0 },
//   readTime:   { type: Number, default: 5 },
// }, { timestamps: true });

// blogSchema.pre('save', function (next) {
//   if (this.isModified('title')) this.slug = slugify(this.title + '-' + Date.now(), { lower: true });
//   next();
// });

// const Blog = mongoose.model('Blog', blogSchema);

// // ── Inquiry ──────────────────────────────────────────────────────────────────
// const inquirySchema = new mongoose.Schema({
//   name:     { type: String, required: true },
//   email:    { type: String, required: true },
//   phone:    String,
//   product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
//   productName:String,
//   message:  { type: String, required: true },
//   type:     { type: String, enum: ['quick', 'contact', 'product'], default: 'quick' },
//   status:   { type: String, enum: ['new', 'read', 'replied', 'closed'], default: 'new' },
//   source:   String,
// }, { timestamps: true });

// const Inquiry = mongoose.model('Inquiry', inquirySchema);

// // ── Career Application ────────────────────────────────────────────────────────
// const careerSchema = new mongoose.Schema({
//   name:        { type: String, required: true },
//   email:       { type: String, required: true },
//   phone:       { type: String, required: true },
//   position:    { type: String, required: true },
//   experience:  String,
//   coverLetter: String,
//   resume: {
//     url:      String,
//     publicId: String,
//     filename: String,
//   },
//   status: { type: String, enum: ['applied', 'shortlisted', 'interviewed', 'selected', 'rejected'], default: 'applied' },
// }, { timestamps: true });

// const Career = mongoose.model('Career', careerSchema);

// module.exports = { Order, Blog, Inquiry, Career };
