const asyncHandler = require('express-async-handler');
const otpGenerator = require('otp-generator');
const User = require('../models/User');
const { sendOTPEmail } = require('../utils/email');

// ── Helper: generate numeric OTP ─────────────────────────────────────────────
const genOTP = () =>
  otpGenerator.generate(6, {
    digits: true,
    lowerCaseAlphabets: false,
    upperCaseAlphabets: false,
    specialChars: false,
  });

// ── Helper: send token + user in response ────────────────────────────────────
const sendToken = (user, statusCode, res) => {
  const token = user.getJWT();
  res.status(statusCode).json({
    success: true,
    token,
    user: {
      _id:        user._id,
      name:       user.name,
      email:      user.email,
      phone:      user.phone,
      role:       user.role,
      avatar:     user.avatar,
      isVerified: user.isVerified,
    },
  });
};

// ── @route  POST /api/auth/register ─────────────────────────────────────────
exports.register = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;

  if (!name || !email || !password) {
    res.status(400); throw new Error('Name, email and password are required');
  }
  if (await User.findOne({ email: email.toLowerCase() })) {
    res.status(400); throw new Error('Email already registered');
  }

  const otp       = genOTP();
  const otpExpire = new Date(Date.now() + 10 * 60 * 1000);

  const user = await User.create({
    name, email, phone, password, otp, otpExpire,
  });

  // Send email (non-blocking – won't 500 if SMTP not configured)
  await sendOTPEmail(email, otp, 'verify');

  res.status(201).json({
    success: true,
    message: 'Registration successful. Check your email for the OTP.',
    email,
    // Return OTP in dev so frontend can auto-fill
    otp: process.env.NODE_ENV !== 'production' ? otp : undefined,
  });
});

// ── @route  POST /api/auth/verify-otp ────────────────────────────────────────
exports.verifyOTP = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) { res.status(400); throw new Error('Email and OTP are required'); }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+otp +otpExpire');
  if (!user)            { res.status(400); throw new Error('User not found'); }
  if (user.otp !== String(otp)) { res.status(400); throw new Error('Invalid OTP'); }
  if (user.otpExpire < new Date()) { res.status(400); throw new Error('OTP has expired. Request a new one.'); }

  user.isVerified = true;
  user.otp        = undefined;
  user.otpExpire  = undefined;
  await user.save({ validateBeforeSave: false });

  sendToken(user, 200, res);
});

// ── @route  POST /api/auth/login ─────────────────────────────────────────────
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) { res.status(400); throw new Error('Email and password are required'); }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user)                               { res.status(401); throw new Error('Invalid email or password'); }
  if (!(await user.comparePassword(password))) { res.status(401); throw new Error('Invalid email or password'); }

  sendToken(user, 200, res);
});

// ── @route  POST /api/auth/send-phone-otp ────────────────────────────────────
exports.sendPhoneOTP = asyncHandler(async (req, res) => {
  const { phone } = req.body;
  if (!phone) { res.status(400); throw new Error('Phone number is required'); }

  const otp       = genOTP();
  const otpExpire = new Date(Date.now() + 10 * 60 * 1000);

  // Find or create user by phone
  let user = await User.findOne({ phone });
  if (!user) {
    // Create a minimal phone-only user (email generated from phone to satisfy unique constraint)
    const tempEmail = `phone_${phone.replace(/\D/g, '')}@taasa.temp`;
    const existing  = await User.findOne({ email: tempEmail });
    if (existing) {
      user = existing;
    } else {
      user = await User.create({
        name: 'Phone User', email: tempEmail, phone,
        authProvider: 'local',
      });
    }
  }

  user.otp       = otp;
  user.otpExpire = otpExpire;
  await user.save({ validateBeforeSave: false });

  // In production connect Twilio SMS here
  console.log(`\n📱 Phone OTP for ${phone}: ${otp}\n`);

  res.json({
    success: true,
    message: 'OTP sent to phone number',
    otp: process.env.NODE_ENV !== 'production' ? otp : undefined,
  });
});

// ── @route  POST /api/auth/verify-phone-otp ──────────────────────────────────
exports.verifyPhoneOTP = asyncHandler(async (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) { res.status(400); throw new Error('Phone and OTP are required'); }

  const user = await User.findOne({ phone }).select('+otp +otpExpire');
  if (!user)                             { res.status(400); throw new Error('Phone number not found. Send OTP first.'); }
  if (user.otp !== String(otp))          { res.status(400); throw new Error('Invalid OTP'); }
  if (user.otpExpire < new Date())       { res.status(400); throw new Error('OTP has expired'); }

  user.isVerified = true;
  user.otp        = undefined;
  user.otpExpire  = undefined;
  await user.save({ validateBeforeSave: false });

  sendToken(user, 200, res);
});

// ── @route  POST /api/auth/forgot-password ───────────────────────────────────
exports.forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) { res.status(400); throw new Error('Email is required'); }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) { res.status(404); throw new Error('No account found with that email'); }

  const otp       = genOTP();
  const otpExpire = new Date(Date.now() + 10 * 60 * 1000);

  user.otp       = otp;
  user.otpExpire = otpExpire;
  await user.save({ validateBeforeSave: false });

  await sendOTPEmail(email, otp, 'reset');

  res.json({
    success: true,
    message: 'Password reset OTP sent to your email',
    otp: process.env.NODE_ENV !== 'production' ? otp : undefined,
  });
});

// ── @route  POST /api/auth/reset-password ────────────────────────────────────
exports.resetPassword = asyncHandler(async (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword) {
    res.status(400); throw new Error('Email, OTP and new password are required');
  }
  if (newPassword.length < 6) { res.status(400); throw new Error('Password must be at least 6 characters'); }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+otp +otpExpire');
  if (!user)                       { res.status(400); throw new Error('User not found'); }
  if (user.otp !== String(otp))    { res.status(400); throw new Error('Invalid OTP'); }
  if (user.otpExpire < new Date()) { res.status(400); throw new Error('OTP has expired'); }

  user.password   = newPassword;
  user.otp        = undefined;
  user.otpExpire  = undefined;
  user.isVerified = true;
  await user.save();    // triggers bcrypt hash via pre-save hook

  sendToken(user, 200, res);
});

// ── @route  POST /api/auth/google ────────────────────────────────────────────
exports.googleAuth = asyncHandler(async (req, res) => {
  const { name, email, googleId, avatar } = req.body;
  if (!email) { res.status(400); throw new Error('Email is required from Google'); }

  let user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    user = await User.create({
      name, email, googleId, avatar,
      isVerified: true, authProvider: 'google',
    });
  } else {
    if (!user.googleId) {
      user.googleId     = googleId;
      user.authProvider = 'google';
      if (avatar && !user.avatar) user.avatar = avatar;
      await user.save({ validateBeforeSave: false });
    }
  }

  sendToken(user, 200, res);
});

// ── @route  GET /api/auth/me ─────────────────────────────────────────────────
exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate('wishlist', 'name images price discountPrice slug');
  res.json({ success: true, user });
});

// ── @route  PUT /api/auth/profile ────────────────────────────────────────────
exports.updateProfile = asyncHandler(async (req, res) => {
  const { name, phone } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { name, phone },
    { new: true, runValidators: true }
  );
  res.json({ success: true, user });
});

// ── @route  POST /api/auth/resend-otp ────────────────────────────────────────
exports.resendOTP = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) { res.status(400); throw new Error('Email is required'); }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) { res.status(404); throw new Error('User not found'); }
  if (user.isVerified) { res.status(400); throw new Error('Email already verified'); }

  const otp = genOTP();
  user.otp       = otp;
  user.otpExpire = new Date(Date.now() + 10 * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  await sendOTPEmail(email, otp, 'verify');

  res.json({
    success: true,
    message: 'OTP resent successfully',
    otp: process.env.NODE_ENV !== 'production' ? otp : undefined,
  });
});
// AUTHEOF
// echo "✅ authController.js fixed"
// Output

// ✅ authController.js fixed

// const asyncHandler = require('express-async-handler');
// const otpGenerator = require('otp-generator');
// const User = require('../models/User');
// const { sendOTPEmail } = require('../utils/email');

// // Helper: send token response
// const sendToken = (user, statusCode, res) => {
//   const token = user.getJWT();
//   res.status(statusCode).json({
//     success: true,
//     token,
//     user: {
//       _id: user._id, name: user.name, email: user.email,
//       phone: user.phone, role: user.role, avatar: user.avatar,
//       isVerified: user.isVerified,
//     },
//   });
// };

// // @desc  Register
// // @route POST /api/auth/register
// exports.register = asyncHandler(async (req, res) => {
//   const { name, email, phone, password } = req.body;
//   if (await User.findOne({ email })) {
//     res.status(400); throw new Error('Email already registered');
//   }
//   const otp = otpGenerator.generate(6, { digits: true, lowerCaseAlphabets: false, upperCaseAlphabets: false, specialChars: false });
//   const user = await User.create({
//     name, email, phone, password,
//     otp, otpExpire: Date.now() + 10 * 60 * 1000,
//   });
//   await sendOTPEmail(email, otp, 'verify');
//   res.status(201).json({ success: true, message: 'OTP sent to email', email });
// });

// // @desc  Verify Email OTP
// // @route POST /api/auth/verify-otp
// exports.verifyOTP = asyncHandler(async (req, res) => {
//   const { email, otp } = req.body;
//   const user = await User.findOne({ email }).select('+otp +otpExpire');
//   if (!user || user.otp !== otp || user.otpExpire < Date.now()) {
//     res.status(400); throw new Error('Invalid or expired OTP');
//   }
//   user.isVerified = true;
//   user.otp = undefined;
//   user.otpExpire = undefined;
//   await user.save();
//   sendToken(user, 200, res);
// });

// // @desc  Login with password
// // @route POST /api/auth/login
// exports.login = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email }).select('+password');
//   if (!user || !(await user.comparePassword(password))) {
//     res.status(401); throw new Error('Invalid email or password');
//   }
//   sendToken(user, 200, res);
// });

// // @desc  Send OTP for phone login
// // @route POST /api/auth/send-phone-otp
// exports.sendPhoneOTP = asyncHandler(async (req, res) => {
//   const { phone } = req.body;
//   const otp = otpGenerator.generate(6, { digits: true, lowerCaseAlphabets: false, upperCaseAlphabets: false, specialChars: false });
//   let user = await User.findOne({ phone });
//   if (!user) user = await User.create({ name: 'User', email: `${phone}@phone.temp`, phone });
//   user.otp = otp;
//   user.otpExpire = Date.now() + 10 * 60 * 1000;
//   await user.save();
//   // In production: use Twilio to send SMS OTP
//   console.log(`OTP for ${phone}: ${otp}`);
//   res.json({ success: true, message: 'OTP sent to phone', otp: process.env.NODE_ENV === 'development' ? otp : undefined });
// });

// // @desc  Verify phone OTP
// // @route POST /api/auth/verify-phone-otp
// exports.verifyPhoneOTP = asyncHandler(async (req, res) => {
//   const { phone, otp } = req.body;
//   const user = await User.findOne({ phone }).select('+otp +otpExpire');
//   if (!user || user.otp !== otp || user.otpExpire < Date.now()) {
//     res.status(400); throw new Error('Invalid or expired OTP');
//   }
//   user.isVerified = true;
//   user.otp = undefined;
//   user.otpExpire = undefined;
//   await user.save();
//   sendToken(user, 200, res);
// });

// // @desc  Forgot password - send OTP
// // @route POST /api/auth/forgot-password
// exports.forgotPassword = asyncHandler(async (req, res) => {
//   const { email } = req.body;
//   const user = await User.findOne({ email });
//   if (!user) { res.status(404); throw new Error('Email not found'); }
//   const otp = otpGenerator.generate(6, { digits: true, lowerCaseAlphabets: false, upperCaseAlphabets: false, specialChars: false });
//   user.otp = otp;
//   user.otpExpire = Date.now() + 10 * 60 * 1000;
//   await user.save();
//   await sendOTPEmail(email, otp, 'reset');
//   res.json({ success: true, message: 'Password reset OTP sent to email' });
// });

// // @desc  Reset password with OTP
// // @route POST /api/auth/reset-password
// exports.resetPassword = asyncHandler(async (req, res) => {
//   const { email, otp, newPassword } = req.body;
//   const user = await User.findOne({ email }).select('+otp +otpExpire');
//   if (!user || user.otp !== otp || user.otpExpire < Date.now()) {
//     res.status(400); throw new Error('Invalid or expired OTP');
//   }
//   user.password = newPassword;
//   user.otp = undefined;
//   user.otpExpire = undefined;
//   await user.save();
//   sendToken(user, 200, res);
// });

// // @desc  Google OAuth callback
// // @route POST /api/auth/google
// exports.googleAuth = asyncHandler(async (req, res) => {
//   const { name, email, googleId, avatar } = req.body;
//   let user = await User.findOne({ email });
//   if (!user) {
//     user = await User.create({ name, email, googleId, avatar, isVerified: true, authProvider: 'google' });
//   } else {
//     if (!user.googleId) { user.googleId = googleId; user.authProvider = 'google'; await user.save(); }
//   }
//   sendToken(user, 200, res);
// });

// // @desc  Get current user
// // @route GET /api/auth/me
// exports.getMe = asyncHandler(async (req, res) => {
//   const user = await User.findById(req.user._id).populate('wishlist', 'name images price');
//   res.json({ success: true, user });
// });

// // @desc  Update profile
// // @route PUT /api/auth/profile
// exports.updateProfile = asyncHandler(async (req, res) => {
//   const { name, phone } = req.body;
//   const user = await User.findByIdAndUpdate(req.user._id, { name, phone }, { new: true });
//   res.json({ success: true, user });
// });
