// // routes/authRoutes.js
const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/authController');

router.post('/register',          ctrl.register);
router.post('/verify-otp',        ctrl.verifyOTP);
router.post('/resend-otp',        ctrl.resendOTP);
router.post('/login',             ctrl.login);
router.post('/send-phone-otp',    ctrl.sendPhoneOTP);
router.post('/verify-phone-otp',  ctrl.verifyPhoneOTP);
router.post('/forgot-password',   ctrl.forgotPassword);
router.post('/reset-password',    ctrl.resetPassword);
router.post('/google',            ctrl.googleAuth);
router.get('/me',                 protect, ctrl.getMe);
router.put('/profile',            protect, ctrl.updateProfile);

module.exports = router;
// const express = require('express');
// const router = express.Router();
// const { protect } = require('../middleware/auth');
// const ctrl = require('../controllers/authController');

// router.post('/register',          ctrl.register);
// router.post('/verify-otp',        ctrl.verifyOTP);
// router.post('/login',             ctrl.login);
// router.post('/send-phone-otp',    ctrl.sendPhoneOTP);
// router.post('/verify-phone-otp',  ctrl.verifyPhoneOTP);
// router.post('/forgot-password',   ctrl.forgotPassword);
// router.post('/reset-password',    ctrl.resetPassword);
// router.post('/google',            ctrl.googleAuth);
// router.get('/me',                 protect, ctrl.getMe);
// router.put('/profile',            protect, ctrl.updateProfile);

// module.exports = router;
