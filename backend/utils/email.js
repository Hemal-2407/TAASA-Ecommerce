const nodemailer = require('nodemailer');

// ── Build transporter lazily so missing env vars don't crash on startup ──────
let _transporter = null;

const getTransporter = () => {
  if (_transporter) return _transporter;
  _transporter = nodemailer.createTransport({
    host:   process.env.SMTP_HOST  || 'smtp.gmail.com',
    port:   Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: { rejectUnauthorized: false },
  });
  return _transporter;
};

// ── Core send helper with graceful fallback ──────────────────────────────────
const sendEmail = async ({ to, subject, html, text }) => {
  // If SMTP credentials are missing, just log and return (dev mode)
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log(`\n📧 [EMAIL SKIPPED – no SMTP config]\nTo: ${to}\nSubject: ${subject}\n`);
    return;
  }
  try {
    const info = await getTransporter().sendMail({
      from: `"${process.env.FROM_NAME || 'Taasa UPVC'}" <${process.env.FROM_EMAIL || process.env.SMTP_USER}>`,
      to,
      subject,
      html: html || text,
    });
    console.log(`📧 Email sent: ${info.messageId}`);
  } catch (err) {
    // Log but don't crash the request
    console.error('📧 Email send failed (non-fatal):', err.message);
  }
};

// ── OTP email ─────────────────────────────────────────────────────────────────
const sendOTPEmail = async (email, otp, type = 'verify') => {
  const subject = type === 'verify'
    ? 'Verify Your Email - Taasa UPVC'
    : 'Password Reset OTP - Taasa UPVC';

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f9f9;padding:30px;border-radius:10px">
      <div style="background:linear-gradient(135deg,#1a1a2e,#16213e);padding:20px;border-radius:8px;text-align:center;margin-bottom:20px">
        <h1 style="color:#d4af37;margin:0;font-size:28px">Taasa UPVC</h1>
        <p style="color:#fff;margin:5px 0 0">Premium Profile Solutions</p>
      </div>
      <h2 style="color:#333">${type === 'verify' ? 'Email Verification' : 'Password Reset'}</h2>
      <p style="color:#666">Your OTP is:</p>
      <div style="background:#1a1a2e;color:#d4af37;font-size:36px;font-weight:bold;text-align:center;padding:20px;border-radius:8px;letter-spacing:10px;margin:20px 0">
        ${otp}
      </div>
      <p style="color:#666">This OTP expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
      <hr style="border:none;border-top:1px solid #eee;margin:20px 0">
      <p style="color:#999;font-size:12px;text-align:center">© ${new Date().getFullYear()} Taasa UPVC Profile Solutions. All rights reserved.</p>
    </div>
  `;

  // Always log OTP in development
  console.log(`\n🔐 OTP for ${email}: ${otp} (type: ${type})\n`);
  await sendEmail({ to: email, subject, html });
};

// ── Order confirmation ────────────────────────────────────────────────────────
const sendOrderConfirmation = async (email, order) => {
  const itemRows = (order.items || [])
    .map(i => `<tr><td style="padding:8px;border-bottom:1px solid #eee">${i.name} x${i.quantity}</td><td style="padding:8px;border-bottom:1px solid #eee;text-align:right">₹${((i.price || 0) * i.quantity).toLocaleString()}</td></tr>`)
    .join('');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#1a1a2e;padding:20px;text-align:center">
        <h1 style="color:#d4af37;margin:0">Order Confirmed! 🎉</h1>
      </div>
      <div style="padding:20px">
        <p>Thank you for your order. Your Order ID is: <strong>${order._id}</strong></p>
        <h3>Order Details:</h3>
        <table style="width:100%;border-collapse:collapse">
          ${itemRows}
          <tr><td style="padding:8px;font-weight:bold">Total</td><td style="padding:8px;font-weight:bold;text-align:right;color:#d4af37">₹${(order.totalPrice || 0).toLocaleString()}</td></tr>
        </table>
      </div>
    </div>
  `;
  await sendEmail({ to: email, subject: `Order Confirmed #${order._id} - Taasa UPVC`, html });
};

// ── Contact form ──────────────────────────────────────────────────────────────
const sendContactEmail = async (data) => {
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
      <h2 style="color:#1a1a2e">New Contact Form Submission</h2>
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5;width:120px">Name</td><td style="padding:8px">${data.name}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Email</td><td style="padding:8px">${data.email}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Phone</td><td style="padding:8px">${data.phone || 'N/A'}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Subject</td><td style="padding:8px">${data.subject || 'General Inquiry'}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Message</td><td style="padding:8px">${data.message}</td></tr>
      </table>
    </div>
  `;
  const adminEmail = process.env.SMTP_USER || process.env.FROM_EMAIL || 'admin@taasaupvc.com';
  await sendEmail({ to: adminEmail, subject: `New Contact: ${data.subject || data.name} - Taasa UPVC`, html });
};

module.exports = { sendEmail, sendOTPEmail, sendOrderConfirmation, sendContactEmail };
// EMAILEOF
// echo "✅ email.js fixed"
// Output

// ✅ email.js fixed

// const nodemailer = require('nodemailer');

// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: process.env.SMTP_PORT,
//   secure: false,
//   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
// });

// const sendEmail = async ({ to, subject, html, text }) => {
//   await transporter.sendMail({
//     from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
//     to, subject, html: html || text,
//   });
// };

// // OTP email template
// exports.sendOTPEmail = async (email, otp, type = 'verify') => {
//   const subject = type === 'verify' ? 'Verify Your Email - Taasa UPVC' : 'Password Reset OTP - Taasa UPVC';
//   const html = `
//     <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f9f9;padding:30px;border-radius:10px">
//       <div style="background:linear-gradient(135deg,#1a1a2e,#16213e);padding:20px;border-radius:8px;text-align:center;margin-bottom:20px">
//         <h1 style="color:#d4af37;margin:0;font-size:28px">Taasa UPVC</h1>
//         <p style="color:#fff;margin:5px 0 0">Premium Profile Solutions</p>
//       </div>
//       <h2 style="color:#333">${type === 'verify' ? 'Email Verification' : 'Password Reset'}</h2>
//       <p style="color:#666">Your OTP is:</p>
//       <div style="background:#1a1a2e;color:#d4af37;font-size:36px;font-weight:bold;text-align:center;padding:20px;border-radius:8px;letter-spacing:10px;margin:20px 0">
//         ${otp}
//       </div>
//       <p style="color:#666">This OTP expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
//       <hr style="border:none;border-top:1px solid #eee;margin:20px 0">
//       <p style="color:#999;font-size:12px;text-align:center">© 2024 Taasa UPVC Profile Solutions. All rights reserved.</p>
//     </div>
//   `;
//   await sendEmail({ to: email, subject, html });
// };

// // Order confirmation
// exports.sendOrderConfirmation = async (email, order) => {
//   const html = `
//     <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
//       <div style="background:#1a1a2e;padding:20px;text-align:center">
//         <h1 style="color:#d4af37;margin:0">Order Confirmed! 🎉</h1>
//       </div>
//       <div style="padding:20px">
//         <p>Thank you for your order. Your Order ID is: <strong>${order._id}</strong></p>
//         <h3>Order Details:</h3>
//         <table style="width:100%;border-collapse:collapse">
//           ${order.items.map(i => `<tr><td style="padding:8px;border-bottom:1px solid #eee">${i.name} x${i.quantity}</td><td style="padding:8px;border-bottom:1px solid #eee;text-align:right">₹${(i.price * i.quantity).toLocaleString()}</td></tr>`).join('')}
//           <tr><td style="padding:8px;font-weight:bold">Total</td><td style="padding:8px;font-weight:bold;text-align:right;color:#d4af37">₹${order.totalPrice.toLocaleString()}</td></tr>
//         </table>
//       </div>
//     </div>
//   `;
//   await sendEmail({ to: email, subject: `Order Confirmed #${order._id} - Taasa UPVC`, html });
// };

// // Contact form email
// exports.sendContactEmail = async (data) => {
//   const html = `
//     <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
//       <h2 style="color:#1a1a2e">New Contact Form Submission</h2>
//       <table style="width:100%;border-collapse:collapse">
//         <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Name</td><td style="padding:8px">${data.name}</td></tr>
//         <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Email</td><td style="padding:8px">${data.email}</td></tr>
//         <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Phone</td><td style="padding:8px">${data.phone || 'N/A'}</td></tr>
//         <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Subject</td><td style="padding:8px">${data.subject || 'General Inquiry'}</td></tr>
//         <tr><td style="padding:8px;font-weight:bold;background:#f5f5f5">Message</td><td style="padding:8px">${data.message}</td></tr>
//       </table>
//     </div>
//   `;
//   await sendEmail({ to: process.env.SMTP_USER, subject: `New Contact: ${data.subject || data.name} - Taasa UPVC`, html });
// };

// module.exports.sendEmail = sendEmail;
