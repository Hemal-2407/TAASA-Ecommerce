const asyncHandler = require('express-async-handler');
const { Category, Product } = require('../models/Category');
const { cloudinary } = require('../config/cloudinary');

// ══ CATEGORIES ════════════════════════════════════════════════════════════════

exports.getCategories = asyncHandler(async (req, res) => {
  const cats = await Category.find({ isActive: true }).sort({ group: 1, sortOrder: 1 });
  const grouped = { Platinum: [], Regular: [], Louvers: [] };
  cats.forEach(c => { if (grouped[c.group]) grouped[c.group].push(c); });
  res.json({ success: true, categories: cats, grouped });
});

exports.createCategory = asyncHandler(async (req, res) => {
  const cat = await Category.create(req.body);
  res.status(201).json({ success: true, category: cat });
});

exports.updateCategory = asyncHandler(async (req, res) => {
  const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!cat) { res.status(404); throw new Error('Category not found'); }
  res.json({ success: true, category: cat });
});

exports.deleteCategory = asyncHandler(async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Category deleted' });
});

// ══ PRODUCTS ══════════════════════════════════════════════════════════════════

exports.getProducts = asyncHandler(async (req, res) => {
  const { category, group, search, featured, page = 1, limit = 12, sort = '-createdAt' } = req.query;
  const query = { isActive: true };

  if (category) {
    const cat = await Category.findOne({ $or: [{ slug: category }, { name: new RegExp(category, 'i') }] });
    if (cat) query.category = cat._id;
  }
  if (group) {
    const cats = await Category.find({ group });
    query.category = { $in: cats.map(c => c._id) };
  }
  if (search) {
    query.$or = [
      { name:        { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { tags:        { $in: [new RegExp(search, 'i')] } },
    ];
  }
  if (featured === 'true') query.isFeatured = true;

  const skip = (Number(page) - 1) * Number(limit);
  const [products, total] = await Promise.all([
    Product.find(query)
      .populate('category', 'name slug group')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Product.countDocuments(query),
  ]);

  res.json({ success: true, products, total, pages: Math.ceil(total / limit), page: Number(page) });
});

exports.getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true })
    .populate('category', 'name slug group')
    .populate('reviews.user', 'name avatar');
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ success: true, product });
});

exports.createProduct = asyncHandler(async (req, res) => {
  // Validate category exists
  if (req.body.category) {
    const cat = await Category.findById(req.body.category);
    if (!cat) { res.status(400); throw new Error('Invalid category'); }
  }
  const product = await Product.create(req.body);
  await product.populate('category', 'name slug group');
  res.status(201).json({ success: true, product });
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    .populate('category', 'name slug group');
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ success: true, product });
});

exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  // Delete images from Cloudinary
  for (const img of product.images || []) {
    if (img.publicId) {
      try { await cloudinary.uploader.destroy(img.publicId); } catch (_) {}
    }
  }
  await product.deleteOne();
  res.json({ success: true, message: 'Product deleted' });
});

exports.uploadProductImages = asyncHandler(async (req, res) => {
  if (!req.files || !req.files.length) { res.status(400); throw new Error('No files uploaded'); }
  const images = req.files.map(f => ({ url: f.path, publicId: f.filename }));
  res.json({ success: true, images });
});

exports.getAdminProducts = asyncHandler(async (req, res) => {
  const products = await Product.find()
    .populate('category', 'name group')
    .sort('-createdAt')
    .lean();
  res.json({ success: true, products });
});

exports.addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  if (!rating) { res.status(400); throw new Error('Rating is required'); }

  const product = await Product.findById(req.params.id);
  if (!product) { res.status(404); throw new Error('Product not found'); }

  const alreadyReviewed = product.reviews.find(
    r => r.user && r.user.toString() === req.user._id.toString()
  );
  if (alreadyReviewed) { res.status(400); throw new Error('You have already reviewed this product'); }

  product.reviews.push({
    user:    req.user._id,
    name:    req.user.name,
    rating:  Number(rating),
    comment: comment || '',
  });
  product.numReviews = product.reviews.length;
  product.ratings    = product.reviews.reduce((a, r) => a + r.rating, 0) / product.reviews.length;
  await product.save();

  res.status(201).json({ success: true, message: 'Review added' });
});

exports.toggleWishlist = asyncHandler(async (req, res) => {
  const user      = req.user;
  const { productId } = req.body;
  if (!productId) { res.status(400); throw new Error('productId is required'); }

  const idx = user.wishlist.findIndex(id => id.toString() === productId);
  if (idx > -1) user.wishlist.splice(idx, 1);
  else          user.wishlist.push(productId);
  await user.save({ validateBeforeSave: false });

  res.json({ success: true, wishlist: user.wishlist });
});

// const asyncHandler = require('express-async-handler');
// const { Category, Product } = require('../models/Category');
// const { cloudinary } = require('../config/cloudinary');

// // ══ CATEGORY CONTROLLERS ════════════════════════════════════════════════════

// exports.getCategories = asyncHandler(async (req, res) => {
//   const cats = await Category.find({ isActive: true }).sort('group sortOrder');
//   // Group by group type
//   const grouped = { Platinum: [], Regular: [], Louvers: [] };
//   cats.forEach(c => { if (grouped[c.group]) grouped[c.group].push(c); });
//   res.json({ success: true, categories: cats, grouped });
// });

// exports.createCategory = asyncHandler(async (req, res) => {
//   const cat = await Category.create(req.body);
//   res.status(201).json({ success: true, category: cat });
// });

// exports.updateCategory = asyncHandler(async (req, res) => {
//   const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json({ success: true, category: cat });
// });

// exports.deleteCategory = asyncHandler(async (req, res) => {
//   await Category.findByIdAndDelete(req.params.id);
//   res.json({ success: true, message: 'Category deleted' });
// });

// // ══ PRODUCT CONTROLLERS ═════════════════════════════════════════════════════

// exports.getProducts = asyncHandler(async (req, res) => {
//   const { category, group, search, featured, page = 1, limit = 12, sort = '-createdAt' } = req.query;
//   const query = { isActive: true };

//   if (category) {
//     const cat = await Category.findOne({ slug: category });
//     if (cat) query.category = cat._id;
//   }
//   if (group) {
//     const cats = await Category.find({ group });
//     query.category = { $in: cats.map(c => c._id) };
//   }
//   if (search) query.$or = [
//     { name: { $regex: search, $options: 'i' } },
//     { description: { $regex: search, $options: 'i' } },
//     { tags: { $in: [new RegExp(search, 'i')] } },
//   ];
//   if (featured === 'true') query.isFeatured = true;

//   const skip = (page - 1) * limit;
//   const [products, total] = await Promise.all([
//     Product.find(query).populate('category', 'name slug group').sort(sort).skip(skip).limit(+limit),
//     Product.countDocuments(query),
//   ]);

//   res.json({ success: true, products, total, pages: Math.ceil(total / limit), page: +page });
// });

// exports.getProduct = asyncHandler(async (req, res) => {
//   const product = await Product.findOne({ slug: req.params.slug, isActive: true })
//     .populate('category', 'name slug group')
//     .populate('reviews.user', 'name avatar');
//   if (!product) { res.status(404); throw new Error('Product not found'); }
//   res.json({ success: true, product });
// });

// exports.createProduct = asyncHandler(async (req, res) => {
//   const product = await Product.create(req.body);
//   res.status(201).json({ success: true, product });
// });

// exports.updateProduct = asyncHandler(async (req, res) => {
//   const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json({ success: true, product });
// });

// exports.deleteProduct = asyncHandler(async (req, res) => {
//   const product = await Product.findById(req.params.id);
//   if (!product) { res.status(404); throw new Error('Product not found'); }
//   // Delete images from cloudinary
//   for (const img of product.images) {
//     if (img.publicId) await cloudinary.uploader.destroy(img.publicId);
//   }
//   await product.deleteOne();
//   res.json({ success: true, message: 'Product deleted' });
// });

// exports.uploadProductImages = asyncHandler(async (req, res) => {
//   if (!req.files?.length) { res.status(400); throw new Error('No files uploaded'); }
//   const images = req.files.map(f => ({ url: f.path, publicId: f.filename }));
//   res.json({ success: true, images });
// });

// exports.addReview = asyncHandler(async (req, res) => {
//   const { rating, comment } = req.body;
//   const product = await Product.findById(req.params.id);
//   if (!product) { res.status(404); throw new Error('Product not found'); }

//   const already = product.reviews.find(r => r.user.toString() === req.user._id.toString());
//   if (already) { res.status(400); throw new Error('Already reviewed'); }

//   product.reviews.push({ user: req.user._id, name: req.user.name, rating, comment });
//   product.numReviews = product.reviews.length;
//   product.ratings = product.reviews.reduce((a, r) => a + r.rating, 0) / product.reviews.length;
//   await product.save();
//   res.status(201).json({ success: true, message: 'Review added' });
// });

// exports.toggleWishlist = asyncHandler(async (req, res) => {
//   const user = req.user;
//   const { productId } = req.body;
//   const idx = user.wishlist.indexOf(productId);
//   if (idx > -1) user.wishlist.splice(idx, 1);
//   else user.wishlist.push(productId);
//   await user.save();
//   res.json({ success: true, wishlist: user.wishlist });
// });

// exports.getAdminProducts = asyncHandler(async (req, res) => {
//   const products = await Product.find().populate('category', 'name group').sort('-createdAt');
//   res.json({ success: true, products });
// });
