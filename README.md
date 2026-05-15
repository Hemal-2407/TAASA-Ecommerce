# Taasa UPVC eCommerce — MERN Stack

> Full-featured B2B/B2C eCommerce platform for Taasa UPVC Profile Solutions, built with the MERN stack.

## 🚀 Tech Stack

| Layer      | Technology |
|------------|-----------|
| Frontend   | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend    | Node.js, Express.js |
| Database   | MongoDB + Mongoose |
| Auth       | JWT, OTP (email/phone), Google OAuth |
| Payments   | Razorpay (UPI + Card + Net Banking) |
| Storage    | Cloudinary (images, resumes, PDFs) |
| Email      | Nodemailer (Gmail SMTP) |
| WhatsApp   | Twilio WhatsApp Bot |

## 📁 Project Structure

```
taasa-ecommerce/
├── backend/
│   ├── config/           # DB, Cloudinary
│   ├── controllers/      # Auth, Products, Orders, Blogs, Careers…
│   ├── middleware/        # JWT auth, admin guard
│   ├── models/           # User, Category, Product, Order, Blog, Inquiry, Career
│   ├── routes/           # All API routes
│   ├── utils/            # Email helper, seeder
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/   # Header, Footer, WhatsApp, ProtectedRoute
│       ├── context/      # AuthContext, CartContext
│       ├── pages/        # Home, About, Products, Blog, Career, Contact…
│       │   └── admin/    # Dashboard, Products, Categories, Orders…
│       └── services/     # Axios API client
└── docker-compose.yml
```

## ⚡ Quick Start

### 1. Clone & install

```bash
# Backend
cd backend
cp .env.example .env          # Fill in your credentials
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Seed database

```bash
cd backend
npm run seed
```

### 3. Run dev servers

```bash
# Terminal 1 — Backend (port 5000)
cd backend && npm run dev

# Terminal 2 — Frontend (port 5173)
cd frontend && npm run dev
```

Open **http://localhost:5173**

Admin panel: **http://localhost:5173/admin**  
Default admin: `admin@taasaupvc.com` / `Admin@123456`

## 🌐 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero slider, featured products, quick inquiry |
| About | `/about` | Company story, values, stats |
| Products | `/products` | Filtered listing with mega-menu categories |
| Product Detail | `/products/:slug` | Images, specs, reviews, add to cart |
| Clientele | `/clientele` | Client logos + testimonials |
| Blog | `/blog` | Blog listing with search/filter |
| Career | `/career` | Job listings + resume upload |
| Contact | `/contact` | Contact form → email + Google Maps |
| Cart | `/cart` | Cart with quantity controls |
| Checkout | `/checkout` | Address + Razorpay payment |
| My Orders | `/my-orders` | Order history with status |
| Admin | `/admin` | Full management panel |

## 🔐 Authentication

- Email/password with OTP email verification
- Phone number with OTP (SMS via Twilio)
- Google OAuth (configure credentials in `.env`)
- Forgot password via OTP

## 💳 Payment

Razorpay integration supports:
- UPI (GPay, PhonePe, Paytm)
- Credit / Debit cards
- Net Banking

## 📦 Admin Features

- Dashboard with revenue + stats
- Manage products, categories (dynamic groups)
- Process orders + update status
- Blog CMS (create/edit/publish)
- View and manage inquiries
- Review career applications + download resumes
- User management (enable/disable)

## 🔧 Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in:
- MongoDB URI
- Cloudinary credentials
- Gmail SMTP
- Google OAuth credentials
- Razorpay keys
- Twilio credentials (optional for SMS)

## 📱 WhatsApp Chatbot

Configure Twilio WhatsApp sandbox and point webhook to:
```
POST https://yourdomain.com/api/whatsapp/webhook
```

The bot responds to keywords: `product`, `price`, `location`, `career`
