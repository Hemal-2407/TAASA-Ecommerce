const asyncHandler = require('express-async-handler');
const { Blog, Inquiry, Career } = require('../models/Order');
const { sendContactEmail } = require('../utils/email');

// ══ BLOG ══════════════════════════════════════════════════════════════════════

exports.getBlogs = asyncHandler(async (req, res) => {
  const { page = 1, limit = 9, search, tag } = req.query;
  const query = { isPublished: true };
  if (search) query.$or = [
    { title: { $regex: search, $options: 'i' } },
    { content: { $regex: search, $options: 'i' } },
    { tags: { $in: [new RegExp(search, 'i')] } },
  ];
  if (tag) query.tags = { $in: [tag] };

  const skip = (Number(page) - 1) * Number(limit);
  const [blogs, total] = await Promise.all([
    Blog.find(query).sort('-createdAt').skip(skip).limit(Number(limit)).select('-content'),
    Blog.countDocuments(query),
  ]);
  res.json({ success: true, blogs, total, pages: Math.ceil(total / limit), page: Number(page) });
});

exports.getBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findOneAndUpdate(
    { slug: req.params.slug, isPublished: true },
    { $inc: { views: 1 } },
    { new: true }
  ).populate('author', 'name avatar');
  if (!blog) { res.status(404); throw new Error('Blog post not found'); }
  res.json({ success: true, blog });
});

exports.createBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.create({
    ...req.body,
    author:     req.user._id,
    authorName: req.user.name,
  });
  res.status(201).json({ success: true, blog });
});

exports.updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!blog) { res.status(404); throw new Error('Blog not found'); }
  res.json({ success: true, blog });
});

exports.deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) { res.status(404); throw new Error('Blog not found'); }
  res.json({ success: true, message: 'Blog deleted' });
});

exports.getAdminBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find().sort('-createdAt').populate('author', 'name');
  res.json({ success: true, blogs });
});

// ══ INQUIRY ═══════════════════════════════════════════════════════════════════

exports.createInquiry = asyncHandler(async (req, res) => {
  const { name, email, phone, message, type, productName } = req.body;
  if (!name || !email || !message) {
    res.status(400); throw new Error('Name, email and message are required');
  }
  const inquiry = await Inquiry.create({ name, email, phone, message, type: type || 'quick', productName });
  res.status(201).json({ success: true, inquiry, message: 'Inquiry submitted successfully! We will contact you shortly.' });
});

exports.getInquiries = asyncHandler(async (req, res) => {
  const inquiries = await Inquiry.find().sort('-createdAt').populate('product', 'name');
  res.json({ success: true, inquiries });
});

exports.updateInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!inquiry) { res.status(404); throw new Error('Inquiry not found'); }
  res.json({ success: true, inquiry });
});

// ══ CAREER ════════════════════════════════════════════════════════════════════

exports.submitApplication = asyncHandler(async (req, res) => {
  const { name, email, phone, position, experience, coverLetter } = req.body;
  if (!name || !email || !phone || !position) {
    res.status(400); throw new Error('Name, email, phone and position are required');
  }

  const resumeData = req.file
    ? { url: req.file.path, publicId: req.file.filename, filename: req.file.originalname }
    : null;

  const application = await Career.create({
    name, email, phone, position, experience, coverLetter,
    resume: resumeData,
  });

  res.status(201).json({
    success: true,
    application,
    message: 'Application submitted successfully! Our HR team will contact you within 5–7 business days.',
  });
});

exports.getApplications = asyncHandler(async (req, res) => {
  const applications = await Career.find().sort('-createdAt');
  res.json({ success: true, applications });
});

exports.updateApplication = asyncHandler(async (req, res) => {
  const application = await Career.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!application) { res.status(404); throw new Error('Application not found'); }
  res.json({ success: true, application });
});

// ══ CONTACT ═══════════════════════════════════════════════════════════════════

exports.sendContact = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    res.status(400); throw new Error('Name, email and message are required');
  }

  // Save to DB as inquiry
  await Inquiry.create({ name, email, phone, message, type: 'contact' });

  // Send email notification (non-blocking)
  await sendContactEmail({ name, email, phone, subject, message });

  res.json({ success: true, message: 'Message sent successfully! We will get back to you soon.' });
});

// ══ WHATSAPP CHATBOT ══════════════════════════════════════════════════════════

exports.whatsappWebhook = asyncHandler(async (req, res) => {
  const { Body = '', From = '' } = req.body;
  const msg = Body.toLowerCase().trim();
  let reply = '';

  if (msg.includes('product') || msg.includes('catalogue') || msg.includes('catalog')) {
    reply = 'Thanks for contacting Taasa UPVC! 🏗️\n\nOur product range:\n🥇 *Platinum:* Doors, Profiles, Fencing\n📦 *Regular:* WPC, Wardrobe, PVC Partition\n🪟 *Louvers:* Kitchen Cabinet, Laminates\n\nVisit: https://taasaupvc.com/products';
  } else if (msg.includes('price') || msg.includes('quote') || msg.includes('rate')) {
    reply = '💬 For pricing and quotes, please fill our inquiry form:\nhttps://taasaupvc.com/contact\n\nOr call us: *+91 98765 43210* 📞';
  } else if (msg.includes('location') || msg.includes('address') || msg.includes('office')) {
    reply = '📍 *Taasa UPVC Profile Solutions*\n123 Industrial Area, Phase 2\nAhmedabad, Gujarat — 380015\n\nMaps: https://maps.google.com/?q=Taasa+UPVC+Ahmedabad';
  } else if (msg.includes('career') || msg.includes('job') || msg.includes('hiring') || msg.includes('vacancy')) {
    reply = '💼 Interested in joining Taasa UPVC?\n\nApply online: https://taasaupvc.com/career\n\nCurrent openings:\n• Sales Executives\n• Installation Technicians\n• Design Consultants';
  } else if (msg.includes('order') || msg.includes('track') || msg.includes('delivery')) {
    reply = '📦 To track your order, login at:\nhttps://taasaupvc.com/my-orders\n\nFor assistance call: *+91 98765 43210*';
  } else {
    reply = 'Hello! 👋 Welcome to *Taasa UPVC Profile Solutions*!\n\nReply with:\n📦 *Products* — View our catalogue\n💰 *Price* — Get a quote\n📍 *Location* — Find us\n💼 *Career* — Job opportunities\n📦 *Order* — Track your order\n\nOr call: *+91 98765 43210*';
  }

  // Twilio TwiML response
  res.set('Content-Type', 'text/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?><Response><Message>${reply}</Message></Response>`);
});

// const asyncHandler = require('express-async-handler');
// const { Blog, Inquiry, Career } = require('../models/Order');
// const { sendContactEmail } = require('../utils/email');

// // ══ BLOG ═══════════════════════════════════════════════════════════════════

// exports.getBlogs = asyncHandler(async (req, res) => {
//   const { page = 1, limit = 9, search, tag } = req.query;
//   const query = { isPublished: true };
//   if (search) query.$or = [{ title: { $regex: search, $options: 'i' } }, { content: { $regex: search, $options: 'i' } }];
//   if (tag) query.tags = tag;
//   const skip = (page - 1) * limit;
//   const [blogs, total] = await Promise.all([
//     Blog.find(query).sort('-createdAt').skip(skip).limit(+limit).select('-content'),
//     Blog.countDocuments(query),
//   ]);
//   res.json({ success: true, blogs, total, pages: Math.ceil(total / limit) });
// });

// exports.getBlog = asyncHandler(async (req, res) => {
//   const blog = await Blog.findOneAndUpdate(
//     { slug: req.params.slug, isPublished: true },
//     { $inc: { views: 1 } }, { new: true }
//   ).populate('author', 'name avatar');
//   if (!blog) { res.status(404); throw new Error('Blog not found'); }
//   res.json({ success: true, blog });
// });

// exports.createBlog = asyncHandler(async (req, res) => {
//   const blog = await Blog.create({ ...req.body, author: req.user._id, authorName: req.user.name });
//   res.status(201).json({ success: true, blog });
// });

// exports.updateBlog = asyncHandler(async (req, res) => {
//   const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json({ success: true, blog });
// });

// exports.deleteBlog = asyncHandler(async (req, res) => {
//   await Blog.findByIdAndDelete(req.params.id);
//   res.json({ success: true, message: 'Blog deleted' });
// });

// exports.getAdminBlogs = asyncHandler(async (req, res) => {
//   const blogs = await Blog.find().sort('-createdAt').populate('author', 'name');
//   res.json({ success: true, blogs });
// });

// // ══ INQUIRY ════════════════════════════════════════════════════════════════

// exports.createInquiry = asyncHandler(async (req, res) => {
//   const inquiry = await Inquiry.create(req.body);
//   res.status(201).json({ success: true, inquiry, message: 'Inquiry submitted successfully' });
// });

// exports.getInquiries = asyncHandler(async (req, res) => {
//   const inquiries = await Inquiry.find().sort('-createdAt').populate('product', 'name');
//   res.json({ success: true, inquiries });
// });

// exports.updateInquiry = asyncHandler(async (req, res) => {
//   const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json({ success: true, inquiry });
// });

// // ══ CAREER ════════════════════════════════════════════════════════════════

// exports.submitApplication = asyncHandler(async (req, res) => {
//   const resumeData = req.file ? { url: req.file.path, publicId: req.file.filename, filename: req.file.originalname } : null;
//   const app = await Career.create({ ...req.body, resume: resumeData });
//   res.status(201).json({ success: true, application: app, message: 'Application submitted successfully!' });
// });

// exports.getApplications = asyncHandler(async (req, res) => {
//   const apps = await Career.find().sort('-createdAt');
//   res.json({ success: true, applications: apps });
// });

// exports.updateApplication = asyncHandler(async (req, res) => {
//   const app = await Career.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json({ success: true, application: app });
// });

// // ══ CONTACT ═══════════════════════════════════════════════════════════════

// exports.sendContact = asyncHandler(async (req, res) => {
//   const { name, email, phone, subject, message } = req.body;
//   await Inquiry.create({ name, email, phone, message, type: 'contact' });
//   await sendContactEmail({ name, email, phone, subject, message });
//   res.json({ success: true, message: 'Message sent successfully! We will get back to you soon.' });
// });

// // ══ WHATSAPP CHATBOT ══════════════════════════════════════════════════════

// exports.whatsappWebhook = asyncHandler(async (req, res) => {
//   const { Body, From } = req.body;
//   const msg = Body?.toLowerCase()?.trim();
//   let reply = '';

//   if (msg?.includes('product') || msg?.includes('catalogue')) {
//     reply = 'Thanks for contacting Taasa UPVC! 🏗️\n\nOur product range:\n• Platinum: Doors, Profiles, Fencing\n• Regular: WPC, Wardrobe, PVC Partition\n• Louvers: Kitchen Cabinet, Laminates\n\nVisit our website: https://taasaupvc.com/products';
//   } else if (msg?.includes('price') || msg?.includes('quote')) {
//     reply = 'For pricing and quotes, please fill our quick inquiry form at:\nhttps://taasaupvc.com/contact\n\nOr call us: +91 98765 43210 📞';
//   } else if (msg?.includes('location') || msg?.includes('address')) {
//     reply = '📍 Taasa UPVC Profile Solutions\n123 Industrial Area, Phase 2\nAhmedabad, Gujarat - 380015\n\nMaps: https://maps.google.com/?q=Taasa+UPVC';
//   } else if (msg?.includes('career') || msg?.includes('job')) {
//     reply = '💼 Interested in joining Taasa UPVC?\n\nApply online: https://taasaupvc.com/career\n\nWe are hiring for:\n• Sales Executives\n• Installation Technicians\n• Design Consultants';
//   } else {
//     reply = 'Hello! 👋 Welcome to *Taasa UPVC Profile Solutions*!\n\nReply with:\n• *Products* - View our catalogue\n• *Price* - Get a quote\n• *Location* - Find us\n• *Career* - Job opportunities\n\nOr call: +91 98765 43210';
//   }

//   res.set('Content-Type', 'text/xml');
//   res.send(`<?xml version="1.0" encoding="UTF-8"?><Response><Message>${reply}</Message></Response>`);
// });
