import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Award, Truck, HeadphonesIcon, Star, ChevronRight, Phone, MessageSquare } from 'lucide-react'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

/* ── Hero ──────────────────────────────────────────────────────────────────── */
function Hero() {
  const slides = [
    { tag: 'Platinum Series', title: 'Premium UPVC\nDoors & Windows', sub: 'Engineered for Indian climate — weatherproof, energy-efficient, and long-lasting.', cta: 'Explore Platinum', to: '/products?group=Platinum', img: "https://www.taasaupvcprofile.com/sub-images/upvc-profiles.jpg" },
    { tag: 'Regular Series', title: 'WPC & Wardrobe\nSolutions', sub: 'Eco-friendly wood plastic composite boards and modular wardrobe systems.', cta: 'Explore Regular', to: '/products?group=Regular', img: "https://www.taasaupvcprofile.com/sub-images/sliding-wardrobe-cabinet.jpg" },
    { tag: 'Louvers Series', title: 'Kitchen Cabinets\n& Laminates', sub: 'Transform your kitchen with modular cabinets and premium surface laminates.', cta: 'Explore Louvers', to: '/products?group=Louvers', img: "https://www.taasaupvcprofile.com/sub-images/high-gloss-kitchen-cabinets-1.jpg" },
  ]
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [])

  const s = slides[active]

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image */}
      {slides.map((sl, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}>
          <img src={sl.img} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/20" />
          <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        </div>
      ))}

      <div className="relative z-10 container-custom py-24">
        <div className="max-w-2xl">
          <div className="badge-gold mb-4 animate-fade-in">{s.tag}</div>
          <h1 className="heading-xl text-white mb-6 animate-fade-up" style={{ whiteSpace: 'pre-line' }}>{s.title}</h1>
          <p className="text-cream/80 text-lg mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: '0.1s' }}>{s.sub}</p>
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <Link to={s.to} className="btn-gold">{s.cta} <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/contact" className="btn-outline">Get Free Quote</Link>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-gold' : 'w-3 bg-white/40'}`} />
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/10">
        <div className="container-custom py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[['20+', 'Years Experience'], ['500+', 'Happy Clients'], ['50+', 'Products'], ['10yr', 'Warranty']].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-display text-2xl font-bold text-gold">{n}</div>
              <div className="text-cream/60 text-xs">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Category cards ──────────────────────────────────────────────────────────*/
function Categories() {
  const groups = [
    { name: 'Platinum Collection', desc: 'Doors · Profile · Fencing', img: "https://www.taasaupvcprofile.com/images/the-platinum-pr-1-main.webp"},
    { name: 'Regular Collection',  desc: 'WPC · Wardrobe · PVC Partition', img: "https://www.taasaupvcprofile.com/images/the-regular-pr-1-main.webp"},
    { name: 'Louvers',  desc: 'Kitchen Cabinet · Laminates', img: "https://www.taasaupvcprofile.com/images/wpc-pvc-louvers.webp" },
  ]
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="divider-gold mx-auto mb-4" />
          <h2 className="heading-lg text-navy mb-3">Our Product Series</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Three distinct product ranges crafted for every need — from luxury interiors to functional spaces.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map(g => (
            <Link key={g.name} to={`/products?group=${g.name}`}
              className="relative group rounded-2xl overflow-hidden aspect-[4/3] shadow-lg hover:shadow-2xl transition-all duration-500">
              <img src={g.img} alt={g.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className={`absolute inset-0 bg-gradient-to-t ${g.color} opacity-70 group-hover:opacity-80 transition-opacity`} />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="text-xs font-bold text-gold uppercase tracking-widest mb-1">Series</div>
                <h3 className="font-display text-2xl font-bold text-white mb-1">{g.name}</h3>
                <p className="text-white/70 text-sm mb-3">{g.desc}</p>
                <div className="flex items-center gap-2 text-gold text-sm font-semibold group-hover:gap-3 transition-all">
                  Explore <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Featured Products ─────────────────────────────────────────────────────── */
function FeaturedProducts() {
  const [products, setProducts] = useState([])
  const { addToCart } = useCart()

  useEffect(() => {
    api.get('/products?featured=true&limit=6').then(r => setProducts(r.data.products)).catch(() => {})
  }, [])

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="divider-gold mb-4" />
            <h2 className="heading-lg text-navy">Featured Products</h2>
          </div>
          <Link to="/products" className="text-gold text-sm font-semibold hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.length ? products.map(p => (
            <div key={p._id} className="card group">
              <Link to={`/products/${p.slug}`} className="block aspect-[4/3] overflow-hidden relative">
                <img src={p.images?.[0]?.url || 'https://via.placeholder.com/400x300'} alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {p.discountPrice && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                    {Math.round((1 - p.discountPrice / p.price) * 100)}% OFF
                  </span>
                )}
                <div className="absolute top-3 right-3 badge-gold">{p.category?.group}</div>
              </Link>
              <div className="p-5">
                <div className="text-xs text-gold font-medium mb-1">{p.category?.name}</div>
                <Link to={`/products/${p.slug}`} className="font-display font-semibold text-navy hover:text-gold transition-colors line-clamp-2 mb-3">{p.name}</Link>
                <div className="flex items-center justify-between">
                  <div>
                    {p.discountPrice
                      ? <><span className="text-lg font-bold text-navy">₹{p.discountPrice.toLocaleString()}</span><span className="text-sm text-gray-400 line-through ml-2">₹{p.price.toLocaleString()}</span></>
                      : <span className="text-lg font-bold text-navy">₹{p.price.toLocaleString()}</span>}
                    <span className="text-xs text-gray-400 ml-1">/{p.unit}</span>
                  </div>
                  <button onClick={() => addToCart(p)} className="w-9 h-9 bg-gold/10 hover:bg-gold hover:text-navy text-gold rounded-xl flex items-center justify-center transition-colors font-bold text-lg">+</button>
                </div>
              </div>
            </div>
          )) : Array(6).fill(0).map((_, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="skeleton aspect-[4/3]" />
              <div className="p-5 space-y-3"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-4 w-1/2" /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Why Choose Us ─────────────────────────────────────────────────────────── */
function WhyUs() {
  const feats = [
    { Icon: Shield,         title: '10-Year Warranty',        desc: 'Comprehensive warranty on all UPVC products ensuring long-term peace of mind.' },
    { Icon: Award,          title: 'Certified Quality',       desc: 'ISO 9001:2015 certified manufacturing with international quality standards.' },
    { Icon: Truck,          title: 'Pan-India Delivery',      desc: 'Fast and secure delivery across India with professional installation support.' },
    { Icon: HeadphonesIcon, title: '24/7 Customer Support',   desc: 'Dedicated support team available round the clock for any assistance.' },
  ]
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-pattern opacity-40" />
      <div className="relative container-custom">
        <div className="text-center mb-12">
          <div className="divider-gold mx-auto mb-4" />
          <h2 className="heading-lg text-white mb-3">Why Choose Taasa?</h2>
          <p className="text-cream/60 max-w-xl mx-auto">Twenty years of excellence in manufacturing premium UPVC profiles for Indian homes and businesses.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {feats.map(({ Icon, title, desc }) => (
            <div key={title} className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/30 rounded-2xl p-6 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gold/10 group-hover:bg-gold/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                <Icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-display text-cream font-semibold text-lg mb-2">{title}</h3>
              <p className="text-cream/50 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Quick Inquiry ─────────────────────────────────────────────────────────── */
function QuickInquiry() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      await api.post('/inquiries', { ...form, type: 'quick' })
      toast.success('Inquiry sent! We will call you shortly.')
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="divider-gold mb-4" />
            <h2 className="heading-lg text-navy mb-4">Quick Inquiry</h2>
            <p className="text-gray-500 mb-6">Have a question about our products? Drop us a quick message and our expert team will get back to you within 2 hours.</p>
            <div className="space-y-4">
              {[['📞 Call Us', '+91 85112 32318', 'tel:+91 85112 32318'], ['💬 WhatsApp', '+91 8511232318', 'https://wa.me/918511232318']].map(([l, v, h]) => (
                <a key={l} href={h} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md hover:border-gold border border-transparent transition-all">
                  <span className="text-2xl">{l.split(' ')[0]}</span>
                  <div><div className="font-semibold text-navy text-sm">{l.split(' ').slice(1).join(' ')}</div><div className="text-gray-500 text-sm">{v}</div></div>
                </a>
              ))}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="font-display text-xl font-semibold text-navy mb-6">Send Quick Inquiry</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input required placeholder="Your Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" />
              <input required type="email" placeholder="Email Address" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-field" />
            </div>
            <input required type="tel" placeholder="Phone Number" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="input-field mb-4" />
            <textarea required rows={3} placeholder="Tell us about your requirement..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className="input-field mb-5 resize-none" />
            <button type="submit" disabled={sending} className="btn-gold w-full justify-center">
              {sending ? 'Sending...' : 'Send Inquiry'} {!sending && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ── Blog preview ──────────────────────────────────────────────────────────── */
function BlogPreview() {
  const [blogs, setBlogs] = useState([])
  useEffect(() => { api.get('/blogs?limit=3').then(r => setBlogs(r.data.blogs)).catch(() => {}) }, [])
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-10">
          <div><div className="divider-gold mb-4" /><h2 className="heading-lg text-navy">Latest Articles</h2></div>
          <Link to="/blog" className="text-gold text-sm font-semibold hover:underline flex items-center gap-1">All Posts <ArrowRight className="w-4 h-4" /></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map(b => (
            <Link key={b._id} to={`/blog/${b.slug}`} className="card group">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={b.image?.url || b.images?.url || 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=600'} alt={b.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge-gold">{b.category}</span>
                  <span className="text-xs text-gray-400">{b.readTime} min read</span>
                </div>
                <h3 className="font-display font-semibold text-navy group-hover:text-gold transition-colors line-clamp-2">{b.title}</h3>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2">{b.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <WhyUs />
      <QuickInquiry />
      <BlogPreview />
    </>
  )
}
