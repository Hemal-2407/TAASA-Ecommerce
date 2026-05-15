const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
// import slugify from "slugify";
const slugify = require("slugify");

// const slugify = (text) =>
//   text
//     .toLowerCase()
//     .trim()
//     .replace(/\s+/g, "-")
//     .replace(/[^\w-]+/g, "");

const User = require('../models/User');
const { Category, Product } = require('../models/Category');
const { Blog } = require('../models/Order');

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing
  await Promise.all([User.deleteMany(), Category.deleteMany(), Product.deleteMany(), Blog.deleteMany()]);
  console.log('Cleared existing data');

  // Admin user
  const admin = await User.create({
    name: 'Taasa Admin',
    email: process.env.ADMIN_EMAIL || 'admin@taasaupvc.com',
    password: process.env.ADMIN_PASSWORD || 'Admin@123456',
    role: 'admin',
    isVerified: true,
  });
  console.log('Admin created:', admin.email);

  // Categories
//   const categories = await Category.insertMany([
//     // Platinum
//     { name: 'Doors',     group: 'Platinum', description: 'Premium UPVC doors for superior insulation and security', icon: 'door-open',   sortOrder: 1 },
//     { name: 'Profile',   group: 'Platinum', description: 'High-grade UPVC profiles for windows and frames',         icon: 'layers',      sortOrder: 2 },
//     { name: 'Fencing',   group: 'Platinum', description: 'Durable UPVC fencing solutions for homes and commercial', icon: 'shield',      sortOrder: 3 },
//     // Regular
//     { name: 'WPC',       group: 'Regular',  description: 'Wood Plastic Composite boards and panels',               icon: 'grid',        sortOrder: 4 },
//     { name: 'Wardrobe',  group: 'Regular',  description: 'Modern wardrobe solutions with sliding systems',          icon: 'box',         sortOrder: 5 },
//     { name: 'PVC Partition', group: 'Regular', description: 'Lightweight PVC partition systems for spaces',         icon: 'columns',     sortOrder: 6 },
//     // Louvers
//     { name: 'Kitchen Cabinet', group: 'Louvers', description: 'Modular kitchen cabinet solutions',                  icon: 'home',        sortOrder: 7 },
//     { name: 'Laminates', group: 'Louvers',  description: 'High-pressure laminates for surfaces',                   icon: 'layers',      sortOrder: 8 },
//   ]);
//   console.log('Categories created:', categories.length);

//   const categoriesWithSlug = categoryData.map(cat => ({
//   ...cat,
//   slug: slugify(cat.name),
// }));

//   const categories = await Category.insertMany(categoriesWithSlug);
  // const categoryData = [
  // { name: 'Doors', group: 'Platinum', description: 'Premium UPVC doors for superior insulation and security', icon: 'door-open', sortOrder: 1 },
  // { name: 'Profile', group: 'Platinum', description: 'High-grade UPVC profiles for windows and frames', icon: 'layers', sortOrder: 2 },
  // { name: 'Fencing', group: 'Platinum', description: 'Durable UPVC fencing solutions for homes and commercial', icon: 'shield', sortOrder: 3 },
  // { name: 'WPC', group: 'Regular', description: 'Wood Plastic Composite boards and panels', icon: 'grid', sortOrder: 4 },
  // { name: 'Wardrobe', group: 'Regular', description: 'Modern wardrobe solutions with sliding systems', icon: 'box', sortOrder: 5 },
  // { name: 'PVC Partition', group: 'Regular', description: 'Lightweight PVC partition systems for spaces', icon: 'columns', sortOrder: 6 },
  // { name: 'Kitchen Cabinet', group: 'Louvers', description: 'Modular kitchen cabinet solutions', icon: 'home', sortOrder: 7 },
  // { name: 'Laminates', group: 'Louvers', description: 'High-pressure laminates for surfaces', icon: 'layers', sortOrder: 8 },
  // ];

  const categoryData = [
  {
    name: "Platinum Collection",
    slug: "platinum-collection",
    group: 'Platinum',
    description: "Premium UV PVC laminate sheets with high gloss finish.",
    icon: "FaGem",
    sortOrder: 1,
  },
  {
    name: "Regular Collection",
    slug: "regular-collection",
    group: 'Regular',
    description: "Affordable and durable PVC laminate sheets.",
    icon: "FaLayerGroup",
    sortOrder: 2,
  },
  {
    name: "WPC & PVC Louvers",
    slug: "wpc-pvc-louvers",
    group: "Louvers",
    description: "Stylish WPC and PVC louvers for walls and ceilings.",
    icon: "FaThLarge",
    sortOrder: 3,
  },
  {
    name: "uPVC Doors",
    slug: "upvc-doors",
    group: "Platinum",
    description: "Durable and waterproof uPVC doors.",
    icon: "FaDoorClosed",
    sortOrder: 4,
  },
  {
    name: "WPC (Wood Polymer Composite)",
    slug: "wpc-products",
    group: "Regular",
    description: "Wood polymer composite products with high durability.",
    icon: "FaTree",
    sortOrder: 5,
  },
  {
    name: "uPVC Kitchen Cabinet",
    slug: "upvc-kitchen-cabinet",
    group: "Louvers",
    description: "Modern modular kitchen cabinets.",
    icon: "FaUtensils",
    sortOrder: 6,
  },
  {
    name: "uPVC Profile",
    slug: "upvc-profile",
    group: "Platinum",
    description: "Profiles for doors and furniture framing.",
    icon: "FaCubes",
    sortOrder: 7,
  },
  {
    name: "Sliding Wardrobe Cabinet",
    slug: "sliding-wardrobe",
    group: "Regular",
    description: "Sliding wardrobe cabinets for bedrooms.",
    icon: "FaColumns",
    sortOrder: 8,
  },
  {
    name: "PVC Laminates Sheet",
    slug: "pvc-laminates",
    group: "Louvers",
    description: "Decorative laminate sheets for interiors.",
    icon: "FaRegSquare",
    sortOrder: 9,
  },
  {
    name: "uPVC Fencing",
    slug: "upvc-fencing",
    group: "Platinum",
    description: "Durable fencing solutions.",
    icon: "FaBorderAll",
    sortOrder: 10,
  },
  {
    name: "PVC Partition",
    slug: "pvc-partition",
    group: "Regular",
    description: "PVC partitions for offices and homes.",
    icon: "FaTh",
    sortOrder: 11,
  },
];

// module.exports = categories;
const categoriesWithSlug = categoryData.map(cat => ({
  ...cat,
  slug: slugify(cat.name, { lower: true, strict: true }),
}));

// // 👉 add slug here
//   const categoriesWithSlug = categoryData.map(cat => ({
//     ...cat,
//     slug: slugify(cat.name,{ lower: true, strict: true }),
//   }));

const categories = await Category.insertMany(categoriesWithSlug);

  // Sample products
  // const sampleProducts = [
  //   {
  //     name: 'Platinum Casement Door 2100x900',
  //     category: categories[0]._id,
  //     description: 'Premium UPVC casement door with multi-point locking system. Energy efficient with weather-tight sealing. Available in multiple colors and finishes.',
  //     shortDesc: 'Premium UPVC casement door with multi-point locking',
  //     price: 18500,
  //     discountPrice: 16999,
  //     stock: 50,
  //     unit: 'piece',
  //     isFeatured: true,
  //     tags: ['door', 'upvc', 'platinum', 'casement'],
  //     features: ['Multi-point locking', 'Weather-tight seal', 'UV resistant', '10-year warranty'],
  //     specifications: [
  //       { key: 'Material', value: 'UPVC' },
  //       { key: 'Size', value: '2100 x 900 mm' },
  //       { key: 'Color', value: 'White / Woodgrain' },
  //       { key: 'Glass', value: '5mm toughened' },
  //     ],
  //     images: [{ url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', publicId: 'door1' }],
  //   },
  //   {
  //     name: 'WPC Exterior Cladding Board',
  //     category: categories[3]._id,
  //     description: 'High-density WPC cladding boards for exterior walls. Eco-friendly, waterproof and termite resistant with natural wood appearance.',
  //     shortDesc: 'Eco-friendly WPC exterior cladding board',
  //     price: 285,
  //     discountPrice: 249,
  //     stock: 500,
  //     unit: 'sq ft',
  //     isFeatured: true,
  //     tags: ['wpc', 'cladding', 'exterior'],
  //     features: ['Waterproof', 'Termite resistant', 'UV stable', 'Low maintenance'],
  //     specifications: [
  //       { key: 'Material', value: 'Wood Plastic Composite' },
  //       { key: 'Size', value: '150 x 18 x 2900 mm' },
  //       { key: 'Density', value: '1.1 g/cm³' },
  //     ],
  //     images: [{ url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600', publicId: 'wpc1' }],
  //   },
  //   {
  //     name: 'Sliding Wardrobe System - Premium',
  //     category: categories[4]._id,
  //     description: 'Modular sliding wardrobe with aluminium track system. Soft-close mechanism, customizable compartments.',
  //     shortDesc: 'Modular sliding wardrobe with soft-close system',
  //     price: 32000,
  //     discountPrice: 28500,
  //     stock: 20,
  //     unit: 'set',
  //     isFeatured: true,
  //     tags: ['wardrobe', 'sliding', 'modular'],
  //     features: ['Soft-close track', 'Anti-jump system', 'Customizable', '5-year warranty'],
  //     specifications: [
  //       { key: 'Track Material', value: 'Aluminium' },
  //       { key: 'Panel Material', value: 'WPC / UPVC' },
  //       { key: 'Size', value: 'Customizable' },
  //     ],
  //     images: [{ url: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600', publicId: 'wardrobe1' }],
  //   },
  //   {
  //     name: 'UPVC Window Profile - 60mm Series',
  //     category: categories[1]._id,
  //     description: 'Multi-chamber UPVC window profile for superior thermal and acoustic insulation. German engineered design.',
  //     shortDesc: '60mm multi-chamber UPVC window profile',
  //     price: 450,
  //     discountPrice: 399,
  //     stock: 1000,
  //     unit: 'meter',
  //     isFeatured: false,
  //     tags: ['profile', 'window', 'upvc', '60mm'],
  //     features: ['5-chamber system', 'Lead-free', 'Recyclable', 'Thermal break'],
  //     specifications: [
  //       { key: 'Width', value: '60 mm' },
  //       { key: 'Chambers', value: '5' },
  //       { key: 'Steel Reinforcement', value: '1.5 mm galvanized' },
  //     ],
  //     images: [{ url: 'https://images.unsplash.com/photo-1590256838432-33571a2f6eaf?w=600', publicId: 'profile1' }],
  //   },
  //   {
  //     name: 'PVC Office Partition System',
  //     category: categories[5]._id,
  //     description: 'Modular PVC partition system for offices and commercial spaces. Easy installation, fully relocatable.',
  //     shortDesc: 'Modular relocatable PVC office partition',
  //     price: 850,
  //     discountPrice: 749,
  //     stock: 200,
  //     unit: 'sq ft',
  //     isFeatured: true,
  //     tags: ['partition', 'pvc', 'office', 'modular'],
  //     features: ['Relocatable', 'Sound insulation', 'Fire retardant', 'Easy install'],
  //     specifications: [
  //       { key: 'Thickness', value: '75 mm' },
  //       { key: 'Height', value: 'Up to 4000 mm' },
  //       { key: 'STC Rating', value: '38 dB' },
  //     ],
  //     images: [{ url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600', publicId: 'partition1' }],
  //   },
  //   {
  //     name: 'Kitchen Cabinet - Modular Set',
  //     category: categories[6]._id,
  //     description: 'Complete modular kitchen cabinet set with WPC shutters, soft-close hinges and pull-out drawers.',
  //     shortDesc: 'Complete modular kitchen cabinet with WPC shutters',
  //     price: 85000,
  //     discountPrice: 74999,
  //     stock: 10,
  //     unit: 'set',
  //     isFeatured: true,
  //     tags: ['kitchen', 'cabinet', 'modular', 'wpc'],
  //     features: ['Soft-close hinges', 'Pull-out drawers', 'WPC shutters', 'Moisture resistant'],
  //     specifications: [
  //       { key: 'Shutter Material', value: 'WPC' },
  //       { key: 'Carcass', value: '18mm BWR Plywood' },
  //       { key: 'Finish', value: 'PVC Laminate' },
  //     ],
  //     images: [{ url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600', publicId: 'kitchen1' }],
  //   },
  // ];
const products = [

  // ─────────────────────────────────────────────
  // CATEGORY 1 : The Platinum Collection
  // ─────────────────────────────────────────────
  {
    name: 'TSP - 5007 Platinum UV Sheet',
    category: categories[0]._id,
    description: 'High-gloss platinum UV PVC laminate sheet with superior scratch, moisture and UV resistance. Ideal for modular kitchens, wardrobes and premium furniture shutters.',
    shortDesc: 'Premium platinum UV PVC laminate sheet – model TSP-5007',
    price: 4200,
    discountPrice: 3799,
    stock: 100,
    unit: 'sheet',
    isFeatured: true,
    tags: ['upvc', 'platinum', 'uv-sheet', 'laminate', 'furniture'],
    features: [
      '100% Waterproof for Lifetime',
      'UV Resistant surface',
      'Termite & Borer Proof',
      'Fire Retardant',
      'Zero Maintenance',
      'Bacteria & Fungus Resistant',
    ],
    specifications: [
      { key: 'Model', value: 'TSP-5007' },
      { key: 'Material', value: 'Platinum UV PVC' },
      { key: 'Finish', value: 'High Gloss' },
      { key: 'Application', value: 'Furniture, Modular Kitchen, Wardrobes' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-5007.jpg', publicId: 'tsp_5007' },
    ],
  },
  {
    name: 'TSP - 116 Platinum UV Sheet',
    category: categories[0]._id,
    description: 'Elegant platinum UV PVC sheet in model TSP-116. Scratch-resistant, easy-to-clean surface suited for residential and commercial interiors.',
    shortDesc: 'Platinum UV PVC laminate sheet – model TSP-116',
    price: 4000,
    discountPrice: 3599,
    stock: 100,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'uv-sheet', 'laminate'],
    features: [
      '100% Waterproof for Lifetime',
      'Scratch Resistant',
      'Termite & Borer Proof',
      'Fire Retardant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TSP-116' },
      { key: 'Material', value: 'Platinum UV PVC' },
      { key: 'Finish', value: 'High Gloss' },
      { key: 'Application', value: 'Furniture, Doors, Wall Panels' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-116.jpg', publicId: 'tsp_116' },
    ],
  },
  {
    name: 'TSP - 504 Platinum UV Sheet',
    category: categories[0]._id,
    description: 'Durable platinum UV PVC laminate sheet (TSP-504) with vibrant finish for modular furniture and decorative wall paneling.',
    shortDesc: 'Platinum UV PVC sheet – model TSP-504',
    price: 4000,
    discountPrice: 3599,
    stock: 100,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'uv-sheet', 'laminate'],
    features: [
      '100% Waterproof for Lifetime',
      'UV Resistant',
      'Termite & Borer Proof',
      'Washable Surface',
    ],
    specifications: [
      { key: 'Model', value: 'TSP-504' },
      { key: 'Material', value: 'Platinum UV PVC' },
      { key: 'Finish', value: 'Gloss' },
      { key: 'Application', value: 'Modular Furniture, Wall Paneling' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-504.jpg', publicId: 'tsp_504' },
    ],
  },
  {
    name: 'TSP - 506 Platinum UV Sheet',
    category: categories[0]._id,
    description: 'Platinum UV PVC laminate sheet (TSP-506) offering long-lasting aesthetics and robust resistance to moisture, stains and daily wear.',
    shortDesc: 'Platinum UV PVC sheet – model TSP-506',
    price: 4000,
    discountPrice: 3599,
    stock: 100,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'uv-sheet', 'laminate'],
    features: [
      'Moisture Resistant',
      'Stain Resistant',
      'Fire Retardant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TSP-506' },
      { key: 'Material', value: 'Platinum UV PVC' },
      { key: 'Finish', value: 'Gloss' },
      { key: 'Application', value: 'Furniture, Office Cabinets' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-506.jpg', publicId: 'tsp_506' },
    ],
  },
  {
    name: 'TSP - 120 Platinum UV Sheet',
    category: categories[0]._id,
    description: 'TSP-120 platinum UV PVC sheet with a refined finish, ideal for cabinet shutters, wall cladding and decorative panels.',
    shortDesc: 'Platinum UV PVC sheet – model TSP-120',
    price: 4000,
    discountPrice: 3599,
    stock: 100,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'uv-sheet', 'laminate'],
    features: [
      '100% Waterproof for Lifetime',
      'Scratch Resistant',
      'Termite & Borer Proof',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Model', value: 'TSP-120' },
      { key: 'Material', value: 'Platinum UV PVC' },
      { key: 'Finish', value: 'High Gloss' },
      { key: 'Application', value: 'Shutters, Wall Cladding, Panels' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-120.jpg', publicId: 'tsp_120' },
    ],
  },
  {
    name: 'TSP - 503 Platinum UV Sheet',
    category: categories[0]._id,
    description: 'TSP-503 platinum UV PVC laminate with premium texture and high-performance coating suited for kitchens and wardrobes.',
    shortDesc: 'Platinum UV PVC sheet – model TSP-503',
    price: 4000,
    discountPrice: 3599,
    stock: 100,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'uv-sheet', 'laminate', 'kitchen', 'wardrobe'],
    features: [
      '100% Waterproof for Lifetime',
      'UV Resistant',
      'Termite & Borer Proof',
      'Fire Retardant',
    ],
    specifications: [
      { key: 'Model', value: 'TSP-503' },
      { key: 'Material', value: 'Platinum UV PVC' },
      { key: 'Finish', value: 'Gloss' },
      { key: 'Application', value: 'Kitchen, Wardrobe Shutters' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-503.jpg', publicId: 'tsp_503' },
    ],
  },
  {
    name: 'TSP - 115 Platinum UV Sheet',
    category: categories[0]._id,
    description: 'TSP-115 platinum UV PVC sheet: a versatile laminate for doors, walls, and furniture with outstanding durability and a clean look.',
    shortDesc: 'Platinum UV PVC sheet – model TSP-115',
    price: 3900,
    discountPrice: 3499,
    stock: 100,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'uv-sheet', 'laminate', 'door', 'wall'],
    features: [
      'Zero Maintenance',
      'Washable',
      'Bacteria & Fungus Resistant',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Model', value: 'TSP-115' },
      { key: 'Material', value: 'Platinum UV PVC' },
      { key: 'Finish', value: 'Semi-Gloss' },
      { key: 'Application', value: 'Doors, Walls, Furniture' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-115.jpg', publicId: 'tsp_115' },
    ],
  },
  {
    name: 'TSP - Pink Tex Platinum Sheet',
    category: categories[0]._id,
    description: 'Pink Tex platinum PVC sheet with a distinctive textured finish. Brings a warm, modern look to kitchen cabinets, wardrobes and decorative panels.',
    shortDesc: 'Platinum PVC textured sheet – Pink Tex',
    price: 4100,
    discountPrice: 3699,
    stock: 80,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'tex', 'textured', 'pink'],
    features: [
      'Unique Textured Finish',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Fire Retardant',
    ],
    specifications: [
      { key: 'Model', value: 'TSP - PINK TEX' },
      { key: 'Material', value: 'Platinum PVC' },
      { key: 'Finish', value: 'Textured' },
      { key: 'Color', value: 'Pink' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/pink-tex.jpg', publicId: 'tsp_pink_tex' },
    ],
  },
  {
    name: 'TSP - Gray Tex Platinum Sheet',
    category: categories[0]._id,
    description: 'Gray Tex platinum PVC sheet with a sophisticated textured surface, perfect for contemporary interior designs and office furniture.',
    shortDesc: 'Platinum PVC textured sheet – Gray Tex',
    price: 4100,
    discountPrice: 3699,
    stock: 80,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'tex', 'textured', 'gray'],
    features: [
      'Unique Textured Finish',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Scratch Resistant',
    ],
    specifications: [
      { key: 'Model', value: 'TSP - GRAY TEX' },
      { key: 'Material', value: 'Platinum PVC' },
      { key: 'Finish', value: 'Textured' },
      { key: 'Color', value: 'Gray' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/gray-tex.jpg', publicId: 'tsp_gray_tex' },
    ],
  },
  {
    name: 'TSP - Black Tex Platinum Sheet',
    category: categories[0]._id,
    description: 'Black Tex platinum PVC sheet — a bold, textured finish ideal for premium modular kitchens, office cabinets and wardrobe shutters.',
    shortDesc: 'Platinum PVC textured sheet – Black Tex',
    price: 4100,
    discountPrice: 3699,
    stock: 80,
    unit: 'sheet',
    isFeatured: true,
    tags: ['upvc', 'platinum', 'tex', 'textured', 'black'],
    features: [
      'Unique Textured Finish',
      '100% Waterproof',
      'Fire Retardant',
      'UV Resistant',
    ],
    specifications: [
      { key: 'Model', value: 'TSP - BLACK TEX' },
      { key: 'Material', value: 'Platinum PVC' },
      { key: 'Finish', value: 'Textured' },
      { key: 'Color', value: 'Black' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/black-tex-pr.jpg', publicId: 'tsp_black_tex' },
    ],
  },
  {
    name: 'TSP - Tomato Tex Platinum Sheet',
    category: categories[0]._id,
    description: 'Tomato Tex platinum PVC sheet with a vibrant red-toned textured finish. Adds character to kitchens, accent walls and decorative furniture.',
    shortDesc: 'Platinum PVC textured sheet – Tomato Tex',
    price: 4100,
    discountPrice: 3699,
    stock: 80,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'platinum', 'tex', 'textured', 'tomato', 'red'],
    features: [
      'Vibrant Color',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Model', value: 'TSP - TOMATO TEX' },
      { key: 'Material', value: 'Platinum PVC' },
      { key: 'Finish', value: 'Textured' },
      { key: 'Color', value: 'Tomato Red' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tomato-tex.jpg', publicId: 'tsp_tomato_tex' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 2 : The Regular Collection
  // ─────────────────────────────────────────────
  {
    name: 'TS - 107 Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-107 regular UV PVC laminate sheet — a cost-effective solution for doors, furniture and wall paneling with reliable waterproofing and low maintenance.',
    shortDesc: 'Regular UV PVC sheet – model TS-107',
    price: 2800,
    discountPrice: 2499,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'laminate', 'furniture', 'door'],
    features: [
      '100% Waterproof',
      'Termite & Borer Proof',
      'Fire Retardant',
      'Fast Installation',
    ],
    specifications: [
      { key: 'Model', value: 'TS-107' },
      { key: 'Material', value: 'UV PVC' },
      { key: 'Finish', value: 'Gloss' },
      { key: 'Application', value: 'Doors, Furniture, Wall Paneling' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-107.jpg', publicId: 'ts_107' },
    ],
  },
  {
    name: 'TS - 304 Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-304 regular PVC laminate sheet offering a balanced mix of affordability and performance for everyday furniture and interior applications.',
    shortDesc: 'Regular PVC laminate sheet – model TS-304',
    price: 2800,
    discountPrice: 2499,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'laminate', 'interior'],
    features: [
      '100% Waterproof',
      'Washable',
      'Bacteria & Fungus Resistant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TS-304' },
      { key: 'Material', value: 'UV PVC' },
      { key: 'Finish', value: 'Semi-Gloss' },
      { key: 'Application', value: 'Furniture, Interior Panels' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-304.jpg', publicId: 'ts_304' },
    ],
  },
  {
    name: 'TS - 201 LEMI Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-201 LEMI regular PVC sheet with lemi finish — combines affordability with attractive looks for residential doors and modular furniture.',
    shortDesc: 'Regular PVC LEMI sheet – model TS-201',
    price: 2600,
    discountPrice: 2299,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'lemi', 'furniture', 'door'],
    features: [
      'Lemi Finish',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Model', value: 'TS-201 LEMI' },
      { key: 'Material', value: 'PVC' },
      { key: 'Finish', value: 'LEMI' },
      { key: 'Application', value: 'Doors, Modular Furniture' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-201-lemi.jpg', publicId: 'ts_201_lemi' },
    ],
  },
  {
    name: 'TS - 101 LEMI Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-101 LEMI regular PVC sheet — a popular choice for single-panel doors and lightweight furniture with excellent moisture resistance.',
    shortDesc: 'Regular PVC LEMI sheet – model TS-101',
    price: 2500,
    discountPrice: 2199,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'lemi', 'door'],
    features: [
      'Lemi Finish',
      'Moisture Resistant',
      'Fire Retardant',
      'Fast Installation',
    ],
    specifications: [
      { key: 'Model', value: 'TS-101 LEMI' },
      { key: 'Material', value: 'PVC' },
      { key: 'Finish', value: 'LEMI' },
      { key: 'Application', value: 'Single Panel Doors, Lightweight Furniture' },
      { key: 'Section Code', value: '20559 (Single Panel 22" Door & Furniture)' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-101-lemi.jpg', publicId: 'ts_101_lemi' },
    ],
  },
  {
    name: 'TS - 205 Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-205 regular PVC laminate sheet suitable for a broad range of furniture framing and interior design applications at a competitive price.',
    shortDesc: 'Regular PVC sheet – model TS-205',
    price: 2700,
    discountPrice: 2399,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'laminate', 'furniture-framing'],
    features: [
      '100% Waterproof',
      'Termite & Borer Proof',
      'Washable',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TS-205' },
      { key: 'Material', value: 'UV PVC' },
      { key: 'Finish', value: 'Gloss' },
      { key: 'Application', value: 'Furniture Framing, Interior Panels' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-205.jpg', publicId: 'ts_205' },
    ],
  },
  {
    name: 'TS - 123 Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-123 regular PVC laminate sheet — a versatile solution for false ceilings, wall paneling and modular furniture in homes and offices.',
    shortDesc: 'Regular PVC sheet – model TS-123',
    price: 2700,
    discountPrice: 2399,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'ceiling', 'wall-paneling'],
    features: [
      '100% Waterproof',
      'Fire Retardant',
      'Bacteria & Fungus Resistant',
      'Fast Installation',
    ],
    specifications: [
      { key: 'Model', value: 'TS-123' },
      { key: 'Material', value: 'UV PVC' },
      { key: 'Finish', value: 'Semi-Gloss' },
      { key: 'Application', value: 'False Ceiling, Wall Paneling, Furniture' },
      { key: 'Section Code', value: '6250 (False Ceiling & Wall Paneling Section)' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-123.jpg', publicId: 'ts_123' },
    ],
  },
  {
    name: 'TS - 3009 LEMI Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-3009 LEMI regular PVC sheet with premium lemi surface treatment, designed for single panel doors and furniture applications.',
    shortDesc: 'Regular PVC LEMI sheet – model TS-3009',
    price: 2600,
    discountPrice: 2299,
    stock: 150,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'lemi', 'door'],
    features: [
      'Lemi Finish',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Model', value: 'TS-3009 LEMI' },
      { key: 'Material', value: 'PVC' },
      { key: 'Finish', value: 'LEMI' },
      { key: 'Application', value: 'Doors, Furniture' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-3009-lemi.jpg', publicId: 'ts_3009_lemi' },
    ],
  },
  {
    name: 'TS - 6002 LEMI Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-6002 LEMI regular PVC sheet — excellent for furniture framing sections and interior panel work at an economical price point.',
    shortDesc: 'Regular PVC LEMI sheet – model TS-6002',
    price: 2600,
    discountPrice: 2299,
    stock: 150,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'lemi', 'furniture-framing'],
    features: [
      'Lemi Finish',
      'Moisture Resistant',
      'Fire Retardant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TS-6002 LEMI' },
      { key: 'Material', value: 'PVC' },
      { key: 'Finish', value: 'LEMI' },
      { key: 'Application', value: 'Furniture Framing, Panel Work' },
      { key: 'Section Code', value: '2538 (Furniture Framing Section)' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-6002-lemi.jpg', publicId: 'ts_6002_lemi' },
    ],
  },
  {
    name: 'TS - 4002 LEMI Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-4002 LEMI regular PVC sheet suited for frame sections, box sections and interior furniture construction.',
    shortDesc: 'Regular PVC LEMI sheet – model TS-4002',
    price: 2600,
    discountPrice: 2299,
    stock: 150,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'lemi', 'frame'],
    features: [
      'Lemi Finish',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Bacteria Resistant',
    ],
    specifications: [
      { key: 'Model', value: 'TS-4002 LEMI' },
      { key: 'Material', value: 'PVC' },
      { key: 'Finish', value: 'LEMI' },
      { key: 'Application', value: 'Frame Sections, Box Sections, Furniture' },
      { key: 'Section Code', value: '4048 (Frame Section)' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-4002-lemi.jpg', publicId: 'ts_4002_lemi' },
    ],
  },
  {
    name: 'White LEMI Regular PVC Sheet',
    category: categories[1]._id,
    description: 'White LEMI regular PVC sheet — clean, timeless white finish ideal for false ceilings, wall paneling and lightweight furniture across residential and commercial spaces.',
    shortDesc: 'Regular PVC sheet – White LEMI finish',
    price: 2500,
    discountPrice: 2199,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'lemi', 'white', 'ceiling', 'wall'],
    features: [
      'Classic White Finish',
      '100% Waterproof',
      'Fire Retardant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'WHITE LEMI' },
      { key: 'Material', value: 'PVC' },
      { key: 'Finish', value: 'LEMI White' },
      { key: 'Application', value: 'Ceiling, Wall Paneling, Furniture' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/white-lemi.jpg', publicId: 'ts_white_lemi' },
    ],
  },
  {
    name: 'TS - 110 Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-110 regular PVC sheet — reliable laminate for doors, wall panels and office furniture with excellent longevity and easy cleaning.',
    shortDesc: 'Regular PVC sheet – model TS-110',
    price: 2700,
    discountPrice: 2399,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'laminate', 'office', 'door'],
    features: [
      '100% Waterproof',
      'Scratch Resistant',
      'Termite & Borer Proof',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Model', value: 'TS-110' },
      { key: 'Material', value: 'UV PVC' },
      { key: 'Finish', value: 'Gloss' },
      { key: 'Application', value: 'Doors, Wall Panels, Office Furniture' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-110.jpg', publicId: 'ts_110' },
    ],
  },
  {
    name: 'TS - 204 Regular PVC Sheet',
    category: categories[1]._id,
    description: 'TS-204 regular PVC laminate sheet, widely used for solid furniture framing inner pipes and decorative wall panels in residential spaces.',
    shortDesc: 'Regular PVC sheet – model TS-204',
    price: 2700,
    discountPrice: 2399,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['upvc', 'regular', 'laminate', 'furniture-framing'],
    features: [
      '100% Waterproof',
      'Fire Retardant',
      'Bacteria & Fungus Resistant',
      'Washable',
    ],
    specifications: [
      { key: 'Model', value: 'TS-204' },
      { key: 'Material', value: 'UV PVC' },
      { key: 'Finish', value: 'Semi-Gloss' },
      { key: 'Application', value: 'Solid Furniture Framing, Wall Panels' },
      { key: 'Section Code', value: '2033 (Solid Furniture Framing Inner Pipe)' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-204.jpg', publicId: 'ts_204' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 3 : WPC & PVC Louvers
  // ─────────────────────────────────────────────
  {
    name: 'TWL - 1201 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-1201 wood polymer composite louver panel with a natural wood-like finish. Moisture-proof and termite-resistant for interior and exterior accent walls.',
    shortDesc: 'WPC louver panel – model TWL-1201',
    price: 3500,
    discountPrice: 3099,
    stock: 120,
    unit: 'panel',
    isFeatured: true,
    tags: ['wpc', 'louver', 'wall-panel', 'wood-look'],
    features: [
      'Wood-Like Finish',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Fire Retardant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-1201' },
      { key: 'Material', value: 'WPC (Wood Polymer Composite)' },
      { key: 'Finish', value: 'Wood Texture' },
      { key: 'Application', value: 'Accent Walls, Interior/Exterior Panels' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-1201-small.jpg', publicId: 'twl_1201' },
    ],
  },
  {
    name: 'TWL - 1202 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-1202 WPC louver panel — durable wood-polymer cladding ideal for feature walls, pergolas and outdoor landscaping.',
    shortDesc: 'WPC louver panel – model TWL-1202',
    price: 3500,
    discountPrice: 3099,
    stock: 120,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'outdoor', 'pergola'],
    features: [
      'UV Resistant',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Eco-friendly',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-1202' },
      { key: 'Material', value: 'WPC' },
      { key: 'Finish', value: 'Wood Texture' },
      { key: 'Application', value: 'Feature Walls, Pergolas, Outdoor Cladding' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-1202-small.jpg', publicId: 'twl_1202' },
    ],
  },
  {
    name: 'TWL - 1203 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-1203 WPC louver panel providing elegant, slatted aesthetics for living rooms, offices and commercial interiors.',
    shortDesc: 'WPC louver panel – model TWL-1203',
    price: 3500,
    discountPrice: 3099,
    stock: 120,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'interior', 'office'],
    features: [
      'Slatted Design',
      '100% Waterproof',
      'Fire Retardant',
      'Fast Installation',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-1203' },
      { key: 'Material', value: 'WPC' },
      { key: 'Finish', value: 'Wood Texture' },
      { key: 'Application', value: 'Living Rooms, Offices, Commercial Interiors' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-1203-small.jpg', publicId: 'twl_1203' },
    ],
  },
  {
    name: 'TWL - 1204 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-1204 WPC louver panel with a broad slat profile, suited for partitions, balcony railings and decorative screens.',
    shortDesc: 'WPC louver panel – model TWL-1204',
    price: 3600,
    discountPrice: 3199,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'partition', 'balcony'],
    features: [
      'Broad Slat Profile',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-1204' },
      { key: 'Material', value: 'WPC' },
      { key: 'Finish', value: 'Wood Texture' },
      { key: 'Application', value: 'Partitions, Balcony Railings, Decorative Screens' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-1204-small.jpg', publicId: 'twl_1204' },
    ],
  },
  {
    name: 'TWL - 1205 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-1205 WPC louver panel — slim slat design for modern interior accent walls and open shelving backdrops.',
    shortDesc: 'WPC louver panel – model TWL-1205',
    price: 3500,
    discountPrice: 3099,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'accent-wall', 'modern'],
    features: [
      'Slim Slat Design',
      'UV Resistant',
      'Bacteria & Fungus Resistant',
      'Fast Installation',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-1205' },
      { key: 'Material', value: 'WPC' },
      { key: 'Finish', value: 'Wood Texture' },
      { key: 'Application', value: 'Accent Walls, Open Shelving' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-1205-small.jpg', publicId: 'twl_1205' },
    ],
  },
  {
    name: 'TWL - 2401 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-2401 WPC louver panel (24mm profile) offering structural strength and natural wood aesthetics for doors, facades and landscape features.',
    shortDesc: 'WPC louver panel 24mm – model TWL-2401',
    price: 3800,
    discountPrice: 3399,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'facade', 'landscape'],
    features: [
      '24mm Profile',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Fire Retardant',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-2401' },
      { key: 'Material', value: 'WPC' },
      { key: 'Profile Width', value: '24mm' },
      { key: 'Application', value: 'Doors, Facades, Landscape Features' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-2401-small.jpg', publicId: 'twl_2401' },
    ],
  },
  {
    name: 'TWL - 2402 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-2402 WPC louver panel — heavy-duty 24mm composite slat for exterior cladding, garden fencing and pergola applications.',
    shortDesc: 'WPC louver panel 24mm – model TWL-2402',
    price: 3800,
    discountPrice: 3399,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'garden', 'fencing', 'pergola'],
    features: [
      'Heavy-Duty 24mm Profile',
      'UV Resistant',
      'Rust & Corrosion Resistant',
      'Eco-friendly',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-2402' },
      { key: 'Material', value: 'WPC' },
      { key: 'Profile Width', value: '24mm' },
      { key: 'Application', value: 'Garden Fencing, Pergola, Exterior Cladding' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-2402-small.jpg', publicId: 'twl_2402' },
    ],
  },
  {
    name: 'TWL - 2403 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-2403 WPC louver panel with a premium 24mm slat — ideal for feature walls in hotels, restaurants and upscale residences.',
    shortDesc: 'WPC louver panel 24mm – model TWL-2403',
    price: 3800,
    discountPrice: 3399,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'hotel', 'restaurant', 'premium'],
    features: [
      '24mm Premium Slat',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-2403' },
      { key: 'Material', value: 'WPC' },
      { key: 'Profile Width', value: '24mm' },
      { key: 'Application', value: 'Hotels, Restaurants, Upscale Interiors' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-2403-small.jpg', publicId: 'twl_2403' },
    ],
  },
  {
    name: 'TWL - 2404 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-2404 WPC louver panel — contemporary slatted design for TV unit backdrops, room dividers and commercial display walls.',
    shortDesc: 'WPC louver panel 24mm – model TWL-2404',
    price: 3800,
    discountPrice: 3399,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'tv-unit', 'room-divider'],
    features: [
      'Contemporary Design',
      '100% Waterproof',
      'Fire Retardant',
      'Fast Installation',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-2404' },
      { key: 'Material', value: 'WPC' },
      { key: 'Profile Width', value: '24mm' },
      { key: 'Application', value: 'TV Backdrops, Room Dividers, Display Walls' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-2404-small.jpg', publicId: 'twl_2404' },
    ],
  },
  {
    name: 'TWL - 2405 WPC Louver Panel',
    category: categories[2]._id,
    description: 'TWL-2405 WPC louver panel — versatile 24mm composite slat for ceilings, balconies and decorative interior/exterior screens.',
    shortDesc: 'WPC louver panel 24mm – model TWL-2405',
    price: 3800,
    discountPrice: 3399,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['wpc', 'louver', 'ceiling', 'balcony', 'screen'],
    features: [
      'Versatile Application',
      'UV Resistant',
      'Bacteria & Fungus Resistant',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Model', value: 'TWL-2405' },
      { key: 'Material', value: 'WPC' },
      { key: 'Profile Width', value: '24mm' },
      { key: 'Application', value: 'Ceilings, Balconies, Decorative Screens' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-2405-small.jpg', publicId: 'twl_2405' },
    ],
  },
  {
    name: 'TSL - 5004 PVC Louver',
    category: categories[2]._id,
    description: 'TSL-5004 PVC louver — lightweight and durable slatted panel for interior false ceilings, partition screens and ventilation grilles.',
    shortDesc: 'PVC louver – model TSL-5004',
    price: 2800,
    discountPrice: 2499,
    stock: 150,
    unit: 'panel',
    isFeatured: false,
    tags: ['pvc', 'louver', 'ceiling', 'partition', 'ventilation'],
    features: [
      '100% Waterproof',
      'Lightweight',
      'Fire Retardant',
      'Fast Installation',
    ],
    specifications: [
      { key: 'Model', value: 'TSL-5004' },
      { key: 'Material', value: 'PVC' },
      { key: 'Application', value: 'Ceilings, Partitions, Ventilation Grilles' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsl-5004-small.jpg', publicId: 'tsl_5004' },
    ],
  },
  {
    name: 'TSL - 3008 PVC Louver',
    category: categories[2]._id,
    description: 'TSL-3008 PVC louver panel — a classic slat design for decorative walls, office partitions and balcony screening in modern interiors.',
    shortDesc: 'PVC louver – model TSL-3008',
    price: 2800,
    discountPrice: 2499,
    stock: 150,
    unit: 'panel',
    isFeatured: false,
    tags: ['pvc', 'louver', 'office', 'balcony'],
    features: [
      '100% Waterproof',
      'Termite & Borer Proof',
      'Zero Maintenance',
      'Washable',
    ],
    specifications: [
      { key: 'Model', value: 'TSL-3008' },
      { key: 'Material', value: 'PVC' },
      { key: 'Application', value: 'Decorative Walls, Office Partitions, Balconies' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsl-3008-small.jpg', publicId: 'tsl_3008' },
    ],
  },
  {
    name: 'TSL - 503 PVC Louver',
    category: categories[2]._id,
    description: 'TSL-503 PVC louver — a popular slim-profile panel for false ceilings, TV unit backdrops and feature wall installations.',
    shortDesc: 'PVC louver – model TSL-503',
    price: 2700,
    discountPrice: 2399,
    stock: 150,
    unit: 'panel',
    isFeatured: false,
    tags: ['pvc', 'louver', 'slim-profile', 'tv-unit', 'ceiling'],
    features: [
      'Slim Profile',
      '100% Waterproof',
      'Fire Retardant',
      'Fast Installation',
    ],
    specifications: [
      { key: 'Model', value: 'TSL-503' },
      { key: 'Material', value: 'PVC' },
      { key: 'Application', value: 'Ceilings, TV Backdrops, Feature Walls' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsl-503-small.jpg', publicId: 'tsl_503' },
    ],
  },
  {
    name: 'TSL - 308 PVC Louver',
    category: categories[2]._id,
    description: 'TSL-308 PVC louver panel with a classic wide-slat design for doors, partition walls and commercial cladding.',
    shortDesc: 'PVC louver – model TSL-308',
    price: 2700,
    discountPrice: 2399,
    stock: 150,
    unit: 'panel',
    isFeatured: false,
    tags: ['pvc', 'louver', 'wide-slat', 'door', 'partition'],
    features: [
      'Wide Slat Design',
      '100% Waterproof',
      'Bacteria & Fungus Resistant',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Model', value: 'TSL-308' },
      { key: 'Material', value: 'PVC' },
      { key: 'Application', value: 'Doors, Partition Walls, Cladding' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsl-308-small.jpg', publicId: 'tsl_308' },
    ],
  },
  {
    name: 'TSL - Gray Tux PVC Louver',
    category: categories[2]._id,
    description: 'TSL Gray Tux PVC louver panel — sophisticated two-tone gray textured design for contemporary accent walls and premium interiors.',
    shortDesc: 'PVC louver – Gray Tux finish',
    price: 3000,
    discountPrice: 2699,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['pvc', 'louver', 'gray', 'tux', 'textured'],
    features: [
      'Two-Tone Textured Finish',
      '100% Waterproof',
      'Fire Retardant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Model', value: 'TSL - GRAY TUX' },
      { key: 'Material', value: 'PVC' },
      { key: 'Finish', value: 'Gray Tux Texture' },
      { key: 'Application', value: 'Accent Walls, Premium Interiors' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsl-gray-tux-small.jpg', publicId: 'tsl_gray_tux' },
    ],
  },
  {
    name: 'TSL - 0 White Tux PVC Louver',
    category: categories[2]._id,
    description: 'TSL White Tux PVC louver panel — crisp white textured finish for minimalist interiors, retail spaces and office environments.',
    shortDesc: 'PVC louver – White Tux finish',
    price: 3000,
    discountPrice: 2699,
    stock: 100,
    unit: 'panel',
    isFeatured: false,
    tags: ['pvc', 'louver', 'white', 'tux', 'minimalist'],
    features: [
      'White Tux Texture',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Washable',
    ],
    specifications: [
      { key: 'Model', value: 'TSL - 0 WHITE TUX' },
      { key: 'Material', value: 'PVC' },
      { key: 'Finish', value: 'White Tux Texture' },
      { key: 'Application', value: 'Minimalist Interiors, Offices, Retail' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsl-0-white-tux-small.jpg', publicId: 'tsl_white_tux' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 4 : uPVC Doors
  // ─────────────────────────────────────────────
  {
    name: 'uPVC Single Panel Door',
    category: categories[3]._id,
    description: 'Premium uPVC single panel door manufactured by TAASA Industries. Weather-resistant, energy-efficient and virtually maintenance-free — ideal for residential and commercial entrances.',
    shortDesc: 'Durable uPVC single panel entry door',
    price: 18000,
    discountPrice: 15999,
    stock: 30,
    unit: 'piece',
    isFeatured: true,
    tags: ['upvc', 'door', 'single-panel', 'entry-door', 'residential'],
    features: [
      'Weather & UV Resistant',
      'Energy Efficient – Thermal Insulation',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Noise Reduction',
      'Zero Maintenance',
      'Dust & Pollution Resistant',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC' },
      { key: 'Type', value: 'Single Panel' },
      { key: 'Section Code', value: '20559' },
      { key: 'Application', value: 'Residential & Commercial Entry Doors' },
      { key: 'Established', value: 'TAASA Industries since 2010' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/regular-collection01.jpg', publicId: 'upvc_door_single' },
    ],
  },
  {
    name: 'uPVC Hollow Door',
    category: categories[3]._id,
    description: 'TAASA Industries hollow uPVC door — lightweight yet robust, providing excellent insulation and resistance to moisture for bathrooms, balconies and service areas.',
    shortDesc: 'Hollow uPVC door – lightweight & moisture-resistant',
    price: 14000,
    discountPrice: 12499,
    stock: 40,
    unit: 'piece',
    isFeatured: false,
    tags: ['upvc', 'door', 'hollow', 'bathroom', 'balcony'],
    features: [
      'Lightweight Hollow Construction',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Fire Retardant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC' },
      { key: 'Type', value: 'Hollow' },
      { key: 'Application', value: 'Bathrooms, Balconies, Service Areas' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/regular-collection02.jpg', publicId: 'upvc_door_hollow' },
    ],
  },
  {
    name: 'Hollow PVC Door',
    category: categories[3]._id,
    description: 'TAASA hollow PVC door — an economical yet durable door solution for interior spaces, offering excellent resistance to moisture, insects and daily wear.',
    shortDesc: 'Hollow PVC interior door – economical & durable',
    price: 9500,
    discountPrice: 8499,
    stock: 50,
    unit: 'piece',
    isFeatured: false,
    tags: ['pvc', 'door', 'hollow', 'interior', 'economical'],
    features: [
      'Economical Option',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Easy Installation',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'PVC' },
      { key: 'Type', value: 'Hollow' },
      { key: 'Application', value: 'Interior Rooms, Offices' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/regular-collection03.jpg', publicId: 'pvc_door_hollow' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 5 : WPC (Wood Polymer Composite)
  // ─────────────────────────────────────────────
  {
    name: 'WPC Door',
    category: categories[4]._id,
    description: 'TAASA Industries WPC door combining the natural look of wood with the performance benefits of PVC. Resistant to moisture, termites and warping — perfect for all climates.',
    shortDesc: 'WPC door – wood look with PVC performance',
    price: 16000,
    discountPrice: 13999,
    stock: 35,
    unit: 'piece',
    isFeatured: true,
    tags: ['wpc', 'door', 'wood-look', 'moisture-resistant'],
    features: [
      'Natural Wood Appearance',
      '100% Waterproof',
      'Termite & Borer Proof',
      'No Warping or Swelling',
      'Fire Retardant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'WPC (Wood Polymer Composite)' },
      { key: 'Type', value: 'Solid' },
      { key: 'Application', value: 'Residential & Commercial Doors' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-1201-large.jpg', publicId: 'wpc_door' },
    ],
  },
  {
    name: 'WPC Door Frame',
    category: categories[4]._id,
    description: 'TAASA WPC door frame manufactured to complement WPC and uPVC doors. Moisture-proof, termite-resistant and dimensionally stable across all weather conditions.',
    shortDesc: 'WPC door frame – moisture-proof & termite-resistant',
    price: 4500,
    discountPrice: 3999,
    stock: 80,
    unit: 'piece',
    isFeatured: false,
    tags: ['wpc', 'door-frame', 'moisture-resistant', 'termite-proof'],
    features: [
      '100% Waterproof',
      'Termite & Borer Proof',
      'No Rusting or Rotting',
      'Dimensional Stability',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'WPC' },
      { key: 'Application', value: 'Door Frames for WPC & uPVC Doors' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-1202-large.jpg', publicId: 'wpc_door_frame' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 6 : uPVC Kitchen Cabinet
  // ─────────────────────────────────────────────
  {
    name: 'uPVC Modular Kitchen Cabinet Set',
    category: categories[5]._id,
    description: 'Complete modular uPVC kitchen cabinet set by TAASA Industries. Waterproof, termite-proof and custom-designed to specification — the ideal long-lasting kitchen solution for Indian homes.',
    shortDesc: 'Complete modular uPVC kitchen cabinet set',
    price: 95000,
    discountPrice: 84999,
    stock: 10,
    unit: 'set',
    isFeatured: true,
    tags: ['upvc', 'kitchen', 'cabinet', 'modular', 'waterproof'],
    features: [
      '100% Waterproof for Lifetime',
      'Termite & Borer Proof',
      'Custom-made to Order',
      'Eco-friendly Materials',
      'Zero Maintenance',
      'Bacteria & Fungus Resistant',
      'Fire Retardant',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC & PVC' },
      { key: 'Type', value: 'Modular' },
      { key: 'Finish', value: 'High Gloss / Lemi (customisable)' },
      { key: 'Application', value: 'Residential & Commercial Kitchens' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/modalpic.jpg', publicId: 'upvc_kitchen_modular' },
    ],
  },
  {
    name: 'High Gloss Modern Kitchen Cabinet',
    category: categories[5]._id,
    description: 'TAASA Industries modern high-gloss uPVC kitchen cabinet — a sleek, contemporary look with robust PVC construction resistant to stains, moisture and daily kitchen wear.',
    shortDesc: 'Modern high-gloss uPVC kitchen cabinet',
    price: 110000,
    discountPrice: 97999,
    stock: 8,
    unit: 'set',
    isFeatured: true,
    tags: ['upvc', 'kitchen', 'high-gloss', 'modern', 'modular'],
    features: [
      'High Gloss Finish',
      '100% Waterproof',
      'Stain & Scratch Resistant',
      'Termite & Borer Proof',
      'Zero Maintenance',
      'Custom Dimensions Available',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC' },
      { key: 'Finish', value: 'High Gloss' },
      { key: 'Style', value: 'Modern / Contemporary' },
      { key: 'Application', value: 'Premium Residential Kitchens' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/platinum-collection01.jpg', publicId: 'upvc_kitchen_highgloss' },
    ],
  },
  {
    name: 'WPC Kitchen Cabinet',
    category: categories[5]._id,
    description: 'TAASA WPC kitchen cabinet combining the warmth of wood aesthetics with the durability of polymer — waterproof, warp-free and ideal for modular kitchen setups.',
    shortDesc: 'WPC modular kitchen cabinet – wood look & durable',
    price: 88000,
    discountPrice: 77999,
    stock: 10,
    unit: 'set',
    isFeatured: false,
    tags: ['wpc', 'kitchen', 'cabinet', 'modular', 'wood-look'],
    features: [
      'Wood-Like Appearance',
      '100% Waterproof',
      'No Warping or Swelling',
      'Termite & Borer Proof',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'WPC' },
      { key: 'Finish', value: 'Wood Texture' },
      { key: 'Type', value: 'Modular' },
      { key: 'Application', value: 'Residential Kitchen' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/platinum-collection02.jpg', publicId: 'wpc_kitchen' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 7 : uPVC Profile
  // ─────────────────────────────────────────────
  {
    name: 'uPVC Door Profile',
    category: categories[6]._id,
    description: 'High-quality uPVC door profile by TAASA Industries — engineered for superior energy efficiency, noise reduction and structural durability in residential and commercial door manufacturing.',
    shortDesc: 'uPVC door profile – energy-efficient & durable',
    price: 850,
    discountPrice: 749,
    stock: 500,
    unit: 'metre',
    isFeatured: false,
    tags: ['upvc', 'profile', 'door-profile', 'energy-efficient'],
    features: [
      'Superior Thermal Insulation',
      'Noise Reduction',
      'UV & Weather Resistant',
      'Rust & Rot Proof',
      'Low Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC' },
      { key: 'Application', value: 'Door Manufacturing' },
      { key: 'Resistance', value: 'UV, Rust, Rot, Warping' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/sub-banner.jpg', publicId: 'upvc_profile_door' },
    ],
  },
  {
    name: 'uPVC Furniture Framing Profile',
    category: categories[6]._id,
    description: 'uPVC furniture framing profile for constructing modular cabinets, wardrobes and kitchen units. Dimensionally stable, lightweight and resistant to moisture and termites.',
    shortDesc: 'uPVC furniture framing profile for modular construction',
    price: 650,
    discountPrice: 549,
    stock: 500,
    unit: 'metre',
    isFeatured: false,
    tags: ['upvc', 'profile', 'furniture-framing', 'modular'],
    features: [
      '100% Waterproof',
      'Termite & Borer Proof',
      'Lightweight',
      'Dimensionally Stable',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC' },
      { key: 'Section Code', value: '2538 (Furniture Framing Section)' },
      { key: 'Application', value: 'Cabinets, Wardrobes, Modular Kitchen' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/products_specification.jpg', publicId: 'upvc_profile_furniture' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 8 : Sliding Wardrobe Cabinet
  // ─────────────────────────────────────────────
  {
    name: 'Sliding Wardrobe Cabinet',
    category: categories[7]._id,
    description: 'TAASA Industries sliding wardrobe cabinet with uPVC/PVC shutters — space-saving, smooth-gliding and fully customisable for bedrooms and dressing areas.',
    shortDesc: 'Sliding wardrobe cabinet with smooth-glide shutters',
    price: 55000,
    discountPrice: 48999,
    stock: 15,
    unit: 'set',
    isFeatured: true,
    tags: ['upvc', 'wardrobe', 'sliding', 'cabinet', 'bedroom'],
    features: [
      'Smooth-Glide Sliding Mechanism',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Customisable Size & Finish',
      'Zero Maintenance',
      'Space-Saving Design',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC / PVC' },
      { key: 'Type', value: 'Sliding' },
      { key: 'Finish', value: 'High Gloss / Lemi (customisable)' },
      { key: 'Application', value: 'Bedrooms, Dressing Areas' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/platinum-collection03.jpg', publicId: 'wardrobe_sliding' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 9 : PVC Laminates Sheet
  // ─────────────────────────────────────────────
  {
    name: 'UV PVC Marble Laminate Sheet',
    category: categories[8]._id,
    description: 'TAASA UV PVC marble laminate sheet — realistic marble-effect surface for walls, countertops and decorative panels without the weight or cost of real stone.',
    shortDesc: 'UV PVC marble-effect laminate sheet',
    price: 4500,
    discountPrice: 3999,
    stock: 100,
    unit: 'sheet',
    isFeatured: true,
    tags: ['pvc', 'laminate', 'marble', 'uv', 'wall', 'countertop'],
    features: [
      'Realistic Marble Effect',
      'UV Resistant',
      '100% Waterproof',
      'Scratch Resistant',
      'Stain Resistant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'UV PVC' },
      { key: 'Finish', value: 'Marble Effect' },
      { key: 'Application', value: 'Walls, Countertops, Decorative Panels' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-5007.jpg', publicId: 'pvc_laminate_marble' },
    ],
  },
  {
    name: 'Platinum UV PVC Laminate Sheet',
    category: categories[8]._id,
    description: 'TAASA platinum UV PVC laminate sheet — the premium tier of laminate with exceptional gloss, UV resistance and a wide palette of colours and textures for furniture and walls.',
    shortDesc: 'Premium platinum UV PVC laminate sheet',
    price: 4200,
    discountPrice: 3699,
    stock: 150,
    unit: 'sheet',
    isFeatured: false,
    tags: ['pvc', 'laminate', 'platinum', 'uv', 'premium'],
    features: [
      'High Gloss Premium Finish',
      'UV Resistant',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Bacteria & Fungus Resistant',
      'Non Toxic',
    ],
    specifications: [
      { key: 'Material', value: 'Platinum UV PVC' },
      { key: 'Finish', value: 'High Gloss' },
      { key: 'Application', value: 'Furniture, Modular Kitchen, Wardrobes, Walls' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/tsp-116.jpg', publicId: 'pvc_laminate_platinum' },
    ],
  },
  {
    name: 'Regular UV PVC Laminate Sheet',
    category: categories[8]._id,
    description: 'TAASA regular UV PVC laminate sheet — an economical, high-performance laminate for everyday furniture, doors and wall paneling applications.',
    shortDesc: 'Regular UV PVC laminate sheet – economical & reliable',
    price: 2800,
    discountPrice: 2399,
    stock: 200,
    unit: 'sheet',
    isFeatured: false,
    tags: ['pvc', 'laminate', 'regular', 'uv', 'economical', 'furniture', 'door'],
    features: [
      '100% Waterproof',
      'Termite & Borer Proof',
      'Fire Retardant',
      'Washable',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'UV PVC' },
      { key: 'Finish', value: 'Gloss' },
      { key: 'Application', value: 'Furniture, Doors, Wall Paneling' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/ts-107.jpg', publicId: 'pvc_laminate_regular' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 10 : uPVC Fencing
  // ─────────────────────────────────────────────
  {
    name: 'uPVC Fencing Panel',
    category: categories[9]._id,
    description: 'TAASA Industries uPVC fencing panel — durable, rust-proof and low-maintenance boundary fencing for residential gardens, commercial properties and industrial sites.',
    shortDesc: 'uPVC fencing panel – rust-proof & low maintenance',
    price: 1800,
    discountPrice: 1599,
    stock: 300,
    unit: 'panel',
    isFeatured: false,
    tags: ['upvc', 'fencing', 'garden', 'boundary', 'outdoor'],
    features: [
      'Rust & Corrosion Resistant',
      '100% Waterproof',
      'UV Resistant',
      'No Painting Required',
      'Low Maintenance',
      'Suitable for Coastal Areas',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC' },
      { key: 'Application', value: 'Gardens, Commercial Properties, Industrial Sites' },
      { key: 'Maintenance', value: 'Soap and Water Wash Only' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-2401-large.jpg', publicId: 'upvc_fencing_panel' },
    ],
  },
  {
    name: 'uPVC Fencing Post',
    category: categories[9]._id,
    description: 'TAASA uPVC fencing post to complement uPVC fence panels. Strong, dimensionally stable and resistant to all weather conditions without any maintenance.',
    shortDesc: 'uPVC fencing post – strong & weather-resistant',
    price: 850,
    discountPrice: 749,
    stock: 300,
    unit: 'piece',
    isFeatured: false,
    tags: ['upvc', 'fencing', 'post', 'outdoor', 'weather-resistant'],
    features: [
      'Dimensionally Stable',
      '100% Waterproof',
      'Rust Proof',
      'UV Resistant',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'uPVC' },
      { key: 'Application', value: 'Supporting uPVC Fencing Panels' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/twl-2402-large.jpg', publicId: 'upvc_fencing_post' },
    ],
  },

  // ─────────────────────────────────────────────
  // CATEGORY 11 : PVC Partition
  // ─────────────────────────────────────────────
  {
    name: 'PVC Office Partition Panel',
    category: categories[10]._id,
    description: 'TAASA Industries PVC office partition panel — quick to install, lightweight and fully customisable room divider for offices, showrooms and commercial spaces.',
    shortDesc: 'PVC office partition – lightweight & customisable',
    price: 12000,
    discountPrice: 10499,
    stock: 25,
    unit: 'panel',
    isFeatured: false,
    tags: ['pvc', 'partition', 'office', 'room-divider', 'commercial'],
    features: [
      'Lightweight',
      'Fast Installation',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Customisable Size & Design',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'PVC' },
      { key: 'Type', value: 'Office / Commercial Partition' },
      { key: 'Application', value: 'Offices, Showrooms, Commercial Spaces' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/platinum-collection04.jpg', publicId: 'pvc_partition_office' },
    ],
  },
  {
    name: 'PVC Residential Partition Panel',
    category: categories[10]._id,
    description: 'TAASA PVC residential partition panel for dividing living spaces, creating privacy areas or adding decorative room dividers in homes and apartments.',
    shortDesc: 'PVC residential partition – decorative & practical',
    price: 9500,
    discountPrice: 8299,
    stock: 30,
    unit: 'panel',
    isFeatured: false,
    tags: ['pvc', 'partition', 'residential', 'room-divider', 'home'],
    features: [
      'Decorative Designs Available',
      '100% Waterproof',
      'Termite & Borer Proof',
      'Easy to Install',
      'Zero Maintenance',
    ],
    specifications: [
      { key: 'Material', value: 'PVC' },
      { key: 'Type', value: 'Residential Partition' },
      { key: 'Application', value: 'Living Rooms, Bedrooms, Apartments' },
    ],
    images: [
      { url: 'https://www.taasaupvcprofile.com/sub-images/platinum-collection05.jpg', publicId: 'pvc_partition_residential' },
    ],
  },

];

// module.exports = products;

// const productsWithSKU = products.map((product, index) => ({
//   ...product,
//   sku: `SKU-${index + 1}-${Date.now()}`
// }));

// await Product.insertMany(productsWithSKU);

  // // ✅ AFTER defining sampleProducts
  const productsWithSlug = products.map(product => ({
    ...product,
    slug: slugify(product.name),
  }));

  await Product.insertMany(productsWithSlug); // ✅ CORRECT
  // await Product.insertMany(sampleProducts);

  // const slugify = require("slugify");

  // const productsWithData = products.map((p, i) => ({
  //   ...p,
  //   slug: slugify(p.name + "-" + i, { lower: true }),
  //   sku: `SKU-${i + 1}-${Date.now()}`
  // }));

  // await Product.insertMany(productsWithData);
  console.log('Products created:', products.length);

  // Sample blogs
  const blogData=[
    {
      title: 'Why UPVC Windows are the Future of Green Architecture',
      excerpt: 'Discover how UPVC windows contribute to energy efficiency and sustainable construction practices.',
      content: '<p>UPVC (Unplasticized Polyvinyl Chloride) windows have revolutionized modern architecture...</p><p>With superior thermal insulation properties, UPVC windows can reduce energy consumption by up to 30% compared to traditional aluminum windows. This makes them an ideal choice for green buildings and eco-conscious homeowners.</p>',
      tags: ['upvc', 'green building', 'energy efficiency', 'windows'],
      category: 'Products',
      isPublished: true,
      authorName: 'Taasa Team',
      readTime: 5,
      images: { url: 'https://5.imimg.com/data5/SELLER/Default/2021/12/TW/NQ/GJ/9331784/pvc-furniture-1000x1000.jpg' },
    },
    {
      title: 'WPC vs Traditional Wood: A Complete Comparison',
      excerpt: 'A detailed comparison between Wood Plastic Composite and traditional timber for construction.',
      content: '<p>When choosing between WPC and traditional wood for your project, several factors come into play...</p><p>WPC boards offer superior moisture resistance, zero maintenance, and longer lifespan compared to natural wood. While the initial cost may be higher, the long-term savings on maintenance and replacement make WPC a cost-effective choice.</p>',
      tags: ['wpc', 'wood', 'comparison', 'construction'],
      category: 'Guide',
      isPublished: true,
      authorName: 'Taasa Team',
      readTime: 7,
      images: { url: 'https://kibitec.com/wp-content/uploads/2024/06/VS-1.png?__im-ndz7er42=4176301644356961607' },
    },
    {
      title: 'Transform Your Kitchen with Modular Cabinet Solutions',
      excerpt: 'How modular kitchen cabinets can completely transform your cooking space.',
      content: '<p>A well-designed kitchen can transform your daily cooking experience and add significant value to your home...</p><p>Our modular kitchen cabinet systems offer complete customization, from the layout to the finish. With moisture-resistant WPC shutters and soft-close mechanisms, our cabinets are built to last.</p>',
      tags: ['kitchen', 'cabinet', 'interior', 'modular'],
      category: 'Interior',
      isPublished: true,
      authorName: 'Taasa Team',
      readTime: 4,
      images: { url: 'https://images.livspace-cdn.com/w:1440/dpr:3/plain/https://d3gq2merok8n5r.cloudfront.net/abhinav/ond-1634120396-Obfdc/jas-1657179080-NnXAg/kitchen-1657189966-XPfvA/view-1-16-1-1-1664283710-jdoIa.jpg' },
    },
  ];
  // console.log('Blogs created: 3');
  const blogsWithSlug = blogData.map(blog => ({
    ...blog,
    slug: slugify(blog.title),
  }));

  await Blog.insertMany(blogsWithSlug);
  console.log('Blogs created:', blogsWithSlug.length);

  console.log('\n✅ Seeding complete!');
  console.log('Admin login:', process.env.ADMIN_EMAIL || 'admin@taasaupvc.com');
  console.log('Admin password:', process.env.ADMIN_PASSWORD || 'Admin@123456');
  process.exit(0);
};

seedData().catch(err => { console.error(err); process.exit(1); });
