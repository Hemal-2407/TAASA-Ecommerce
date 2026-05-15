const mongoose = require('mongoose');
const slugify  = require('slugify');

// ── Category ──────────────────────────────────────────────────────────────────
const categorySchema = new mongoose.Schema({
  name:        { type: String, required: [true, 'Category name is required'], trim: true, unique: true },
  slug:        { type: String, unique: true },
  group:       { type: String, enum: ['Platinum', 'Regular', 'Louvers'], required: [true, 'Group is required'] },
  description: { type: String, default: '' },
  image:       { type: String, default: '' },
  icon:        { type: String, default: 'box' },
  sortOrder:   { type: Number, default: 0 },
  isActive:    { type: Boolean, default: true },
}, { timestamps: true });

categorySchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

// Generate slug also on findOneAndUpdate
categorySchema.pre('findOneAndUpdate', function (next) {
  const update = this.getUpdate();
  if (update && update.name) {
    update.slug = slugify(update.name, { lower: true, strict: true });
  }
  next();
});

const Category = mongoose.model('Category', categorySchema);

// ── Product ───────────────────────────────────────────────────────────────────
const productSchema = new mongoose.Schema({
  name:          { type: String, required: [true, 'Product name is required'], trim: true },
  slug:          { type: String, unique: true },
  category:      { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: [true, 'Category is required'] },
  description:   { type: String, required: [true, 'Description is required'] },
  shortDesc:     { type: String, default: '' },
  price:         { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
  discountPrice: { type: Number, default: null },
  images:        [{ url: { type: String }, publicId: { type: String, default: '' } }],
  features:      [{ type: String }],
  specifications:[{ key: String, value: String }],
  stock:         { type: Number, default: 0, min: 0 },
  unit:          { type: String, default: 'piece' },
  // sku:           { type: String, default: '', sparse: true },
  tags:          [{ type: String }],
  isFeatured:    { type: Boolean, default: false },
  isActive:      { type: Boolean, default: true },
  ratings:       { type: Number, default: 0 },
  numReviews:    { type: Number, default: 0 },
  reviews: [{
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name:    { type: String, default: '' },
    rating:  { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: '' },
    date:    { type: Date, default: Date.now },
  }],
}, { timestamps: true });

productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true }) + '-' + Date.now();
  }
  next();
});

const Product = mongoose.model('Product', productSchema);

module.exports = { Category, Product };

// const mongoose = require('mongoose');
// const slugify = require('slugify');

// // ── Category ────────────────────────────────────────────────────────────────
// const categorySchema = new mongoose.Schema({
//   name:        { type: String, required: true, trim: true, unique: true },
//   slug:        { type: String, unique: true },
//   group:       { type: String, enum: ['Platinum', 'Regular', 'Louvers'], required: true },
//   description: { type: String },
//   image:       { type: String },
//   icon:        { type: String, default: 'box' },
//   sortOrder:   { type: Number, default: 0 },
//   isActive:    { type: Boolean, default: true },
// }, { timestamps: true });

// categorySchema.pre('save', function (next) {
//   if (this.isModified('name')) this.slug = slugify(this.name, { lower: true });
//   next();
// });

// const Category = mongoose.model('Category', categorySchema);

// // ── Product ─────────────────────────────────────────────────────────────────
// const productSchema = new mongoose.Schema({
//   name:         { type: String, required: true, trim: true },
//   slug:         { type: String, unique: true },
//   category:     { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
//   description:  { type: String, required: true },
//   shortDesc:    { type: String },
//   price:        { type: Number, required: true, default: 0 },
//   discountPrice:{ type: Number },
//   images:       [{ url: String, publicId: String }],
//   features:     [String],
//   specifications:[{ key: String, value: String }],
//   stock:        { type: Number, default: 0 },
//   unit:         { type: String, default: 'piece' },
//   sku:          { type: String, unique: true, sparse: true },
//   tags:         [String],
//   isFeatured:   { type: Boolean, default: false },
//   isActive:     { type: Boolean, default: true },
//   ratings:      { type: Number, default: 0 },
//   numReviews:   { type: Number, default: 0 },
//   reviews: [{
//     user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//     name:    String,
//     rating:  { type: Number, required: true },
//     comment: String,
//     date:    { type: Date, default: Date.now },
//   }],
// }, { timestamps: true });

// productSchema.pre('save', function (next) {
//   if (this.isModified('name')) this.slug = slugify(this.name + '-' + Date.now(), { lower: true });
//   next();
// });

// const Product = mongoose.model('Product', productSchema);

// module.exports = { Category, Product };
