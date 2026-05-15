const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  name:         { type: String, required: [true, 'Name is required'], trim: true },
  email:        { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true },
  phone:        { type: String, default: '' },
  password:     { type: String, minlength: [6, 'Password must be at least 6 characters'], select: false },
  role:         { type: String, enum: ['user', 'admin'], default: 'user' },
  avatar:       { type: String, default: '' },
  isVerified:   { type: Boolean, default: false },
  authProvider: { type: String, enum: ['local', 'google', 'facebook'], default: 'local' },
  googleId:     { type: String, default: '' },
  facebookId:   { type: String, default: '' },
  otp:          { type: String, select: false },
  otpExpire:    { type: Date,   select: false },
  addresses: [{
    label:    { type: String, default: 'Home' },
    line1:    String,
    line2:    String,
    city:     String,
    state:    String,
    pincode:  String,
    isDefault:{ type: Boolean, default: false },
  }],
  wishlist:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  isActive:  { type: Boolean, default: true },
}, { timestamps: true });

// ── Hash password before save ─────────────────────────────────────────────────
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// ── Compare entered password with hashed ─────────────────────────────────────
userSchema.methods.comparePassword = async function (entered) {
  if (!this.password) return false;
  return bcrypt.compare(entered, this.password);
};

// ── Generate JWT ──────────────────────────────────────────────────────────────
userSchema.methods.getJWT = function () {
  return jwt.sign(
    { id: this._id, role: this.role },
    process.env.JWT_SECRET || 'fallback_secret_change_in_production',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

module.exports = mongoose.model('User', userSchema);

// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// const userSchema = new mongoose.Schema({
//   name:        { type: String, required: true, trim: true },
//   email:       { type: String, required: true, unique: true, lowercase: true },
//   phone:       { type: String },
//   password:    { type: String, minlength: 6, select: false },
//   role:        { type: String, enum: ['user', 'admin'], default: 'user' },
//   avatar:      { type: String, default: '' },
//   isVerified:  { type: Boolean, default: false },
//   authProvider:{ type: String, enum: ['local', 'google', 'facebook'], default: 'local' },
//   googleId:    { type: String },
//   facebookId:  { type: String },
//   otp:         { type: String, select: false },
//   otpExpire:   { type: Date,   select: false },
//   addresses: [{
//     label:    String,
//     line1:    String,
//     line2:    String,
//     city:     String,
//     state:    String,
//     pincode:  String,
//     isDefault:{ type: Boolean, default: false },
//   }],
//   wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
//   isActive: { type: Boolean, default: true },
// }, { timestamps: true });

// // Hash password before save
// userSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) return next();
//   this.password = await bcrypt.hash(this.password, 12);
//   next();
// });

// // Compare password
// userSchema.methods.comparePassword = async function (entered) {
//   return bcrypt.compare(entered, this.password);
// };

// // Sign JWT
// userSchema.methods.getJWT = function () {
//   return jwt.sign({ id: this._id, role: this.role }, process.env.JWT_SECRET, {
//     expiresIn: process.env.JWT_EXPIRE,
//   });
// };

// module.exports = mongoose.model('User', userSchema);
