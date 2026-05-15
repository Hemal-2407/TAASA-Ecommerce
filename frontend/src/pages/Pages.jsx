import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Upload, CheckCircle, Star, ShoppingCart, Heart, Share2, ChevronRight, ArrowRight, Package, Clock, MapPin, Award, Users, Target, Eye } from 'lucide-react'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

/* ═══════════════════════════════ CAREER ══════════════════════════════════ */
export function Career() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', position:'', experience:'', coverLetter:'' })
  const [resume, setResume] = useState(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const set = k => e => setForm(f => ({...f, [k]: e.target.value}))

  const POSITIONS = ['Sales Executive', 'Installation Technician', 'Design Consultant', 'Warehouse Manager', 'Customer Support Executive', 'Marketing Manager']

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!resume) return toast.error('Please upload your resume')
    setLoading(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      fd.append('resume', resume)
      await api.post('/careers', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      setSubmitted(true)
      toast.success('Application submitted successfully!')
    } catch (err) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  if (submitted) return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="font-display text-2xl font-bold text-navy mb-3">Application Submitted!</h2>
        <p className="text-gray-500 mb-6">Thank you for your interest in Taasa UPVC. Our HR team will review your application and get back to you within 5–7 business days.</p>
        <Link to="/" className="btn-gold">Back to Home <ArrowRight className="w-4 h-4" /></Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="relative container-custom text-center">
          <div className="divider-gold mx-auto mb-4" />
          <h1 className="heading-lg text-white mb-3">Join Our Team</h1>
          <p className="text-cream/60 max-w-xl mx-auto">Build your career with India's leading UPVC profile manufacturer. We value talent, innovation, and dedication.</p>
        </div>
      </div>
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {[['💼 Growth', 'Career development programs'], ['🏆 Recognition', 'Performance-based rewards'], ['🤝 Culture', 'Inclusive work environment']].map(([t, d]) => (
            <div key={t} className="bg-white rounded-2xl p-6 shadow-sm text-center">
              <div className="text-3xl mb-3">{t.split(' ')[0]}</div>
              <div className="font-semibold text-navy">{t.split(' ').slice(1).join(' ')}</div>
              <div className="text-gray-500 text-sm mt-1">{d}</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-3xl shadow-lg p-8 max-w-2xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-navy mb-6">Apply Now</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Full Name *</label>
                <input required value={form.name} onChange={set('name')} className="input-field" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Email *</label>
                <input required type="email" value={form.email} onChange={set('email')} className="input-field" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Phone *</label>
                <input required value={form.phone} onChange={set('phone')} className="input-field" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Position *</label>
                <select required value={form.position} onChange={set('position')} className="input-field">
                  <option value="">Select position</option>
                  {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
                </select></div>
            </div>
            <div><label className="text-sm font-medium text-gray-600 mb-1 block">Experience</label>
              <input value={form.experience} onChange={set('experience')} className="input-field" placeholder="e.g. 3 years in sales" /></div>
            <div><label className="text-sm font-medium text-gray-600 mb-1 block">Cover Letter</label>
              <textarea rows={4} value={form.coverLetter} onChange={set('coverLetter')} className="input-field resize-none" placeholder="Why do you want to join Taasa?" /></div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Resume * (PDF/DOC)</label>
              <label className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 cursor-pointer transition-colors ${resume ? 'border-gold bg-gold/5' : 'border-gray-200 hover:border-gold hover:bg-gold/5'}`}>
                <Upload className={`w-8 h-8 mb-2 ${resume ? 'text-gold' : 'text-gray-400'}`} />
                <span className="text-sm text-gray-500">{resume ? resume.name : 'Click to upload resume (PDF/DOC, max 5MB)'}</span>
                <input type="file" accept=".pdf,.doc,.docx" onChange={e => setResume(e.target.files[0])} className="hidden" />
              </label>
            </div>
            <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
              <Upload className="w-4 h-4" /> {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════ ABOUT ═══════════════════════════════════ */
export function About() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="relative container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="badge-gold mb-4 inline-flex">Est. 2005</div>
            <h1 className="heading-xl text-white mb-4">About <span className="gold-text">Taasa UPVC</span></h1>
            <p className="text-cream/70 text-lg leading-relaxed">India's trusted manufacturer of premium UPVC profiles, WPC boards, and modular interior solutions for over two decades.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['500+', 'Happy Clients'], ['20+', 'Years Experience'], ['50+', 'Products'], ['15+', 'States Covered']].map(([n, l]) => (
              <div key={l} className="bg-white/10 border border-white/20 rounded-2xl p-5 text-center">
                <div className="font-display text-3xl font-bold text-gold">{n}</div>
                <div className="text-cream/60 text-sm mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container-custom py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <img src="https://www.taasaupvcprofile.com/images/about_3.jpg" alt="Factory" className="rounded-3xl shadow-xl" />
          <div>
            <div className="divider-gold mb-4" />
            <h2 className="heading-lg text-navy mb-4">Expertly Curated Furniture & Decor</h2>
            <p className="text-gray-600 leading-relaxed mb-4">Established back in 2010, TAASA Industries" has emerged as a prominent name in the realm of PVC products. As a dedicated manufacturer and service provider, we specialize in a comprehensive range of PVC offerings. From PVC doors, TV cabinets, and Maliya, to office furniture, modular PVC kitchens, ceiling and wall paneling, and sliding wardrobe cabinets. and an array of PVC furniture, we cover it all. Our products stand out not only for their quality but also for their competitive pricing. At the core of our operations lies a team of seasoned experts who ensure that every product that leaves our facility meets stringent quality standards. This dedication to quality is further reflected in the international acceptance of our products.</p>
            <p className="text-gray-600 leading-relaxed">Our Journey of success wouldn't be complete without acknowledging the pivotal role played by Mr. Ravi Khoyani His unwavering support and guidance have propelled us towards unprecedented growth in the present market landscape. We're dedicated to quality. Our products go through strict checks at every stage of production. We stay updated with market trends through research, ensuring our range meets demands and holds value. Each finished product is tested thoroughly, earning us great client appreciation for our diverse collection.</p>
          </div>
        </div>
        <div>
          <div className="text-center mb-10"><div className="divider-gold mx-auto mb-4" /><h2 className="heading-lg text-navy">Our Values</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[[Award, 'Quality First', 'ISO certified manufacturing with zero compromise on standards'], [Target, 'Innovation', 'Continuously improving products for better performance and durability'], [Users, 'Customer Focus', 'Every decision starts and ends with customer satisfaction']].map(([Icon, t, d]) => (
              <div key={t} className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4"><Icon className="w-7 h-7 text-gold" /></div>
                <h3 className="font-display text-lg font-semibold text-navy mb-2">{t}</h3>
                <p className="text-gray-500 text-sm">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════ CLIENTELE ═══════════════════════════════ */
export function Clientele() {
  const clients = ['Godrej Properties', 'Prestige Group', 'Oberoi Realty', 'DLF Limited', 'Brigade Group', 'Sobha Developers', 'Puravankara', 'Mahindra Lifespaces', 'TATA Housing', 'Raymond Realty', 'Shapoorji Pallonji', 'Hiranandani']
  const testimonials = [
    { name: 'Rajesh Kumar', company: 'Godrej Properties', text: 'Taasa UPVC products have consistently delivered superior quality. Their profiles have been used in over 500 apartments across our projects.', rating: 5 },
    { name: 'Priya Sharma', company: 'DLF Limited', text: 'Excellent product quality and on-time delivery. The WPC boards are perfect for our luxury residential projects.', rating: 5 },
    { name: 'Amit Patel', company: 'Prestige Group', text: 'We\'ve been working with Taasa for 8 years. Their after-sales service and product warranty gives us complete peace of mind.', rating: 5 },
  ]
  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="relative container-custom text-center">
          <div className="divider-gold mx-auto mb-4" />
          <h1 className="heading-lg text-white mb-3">Our Clientele</h1>
          <p className="text-cream/60 max-w-xl mx-auto">Trusted by India's leading real estate developers and builders for over two decades.</p>
        </div>
      </div>
      <div className="container-custom py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-16">
          {clients.map(c => (
            <div key={c} className="bg-white rounded-2xl p-5 shadow-sm flex items-center justify-center text-center hover:shadow-md hover:border-gold border border-transparent transition-all">
              <span className="font-semibold text-navy text-sm">{c}</span>
            </div>
          ))}
        </div>
        <div className="text-center mb-10"><div className="divider-gold mx-auto mb-4" /><h2 className="heading-lg text-navy">What Our Clients Say</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex gap-1 mb-4">{[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold text-gold" />)}</div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
              <div className="border-t border-gray-100 pt-4">
                <div className="font-semibold text-navy text-sm">{t.name}</div>
                <div className="text-gold text-xs font-medium">{t.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════ BLOG ════════════════════════════════════ */
export function Blog() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams({ page, limit: 9 })
    if (search) params.set('search', search)
    api.get(`/blogs?${params}`).then(r => { setBlogs(r.data.blogs); setTotal(r.data.total) }).catch(() => {}).finally(() => setLoading(false))
  }, [page, search])

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="relative container-custom text-center">
          <div className="divider-gold mx-auto mb-4" />
          <h1 className="heading-lg text-white mb-3">Blog & Articles</h1>
          <p className="text-cream/60 max-w-xl mx-auto">Expert insights on UPVC profiles, WPC solutions, and modern interior design.</p>
          <div className="max-w-md mx-auto mt-6">
            <input placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)} className="input-field" />
          </div>
        </div>
      </div>
      <div className="container-custom py-16">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{Array(6).fill(0).map((_, i) => <div key={i} className="card overflow-hidden"><div className="skeleton aspect-[16/9]" /><div className="p-5 space-y-2"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-4 w-1/2" /></div></div>)}</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {blogs.map(b => (
                <Link key={b._id} to={`/blog/${b.slug}`} className="card group">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={b.image?.url || b.images?.url || 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=600'} alt={b.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="badge-gold">{b.category}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" />{b.readTime} min</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Eye className="w-3 h-3" />{b.views}</span>
                    </div>
                    <h3 className="font-display font-semibold text-navy group-hover:text-gold transition-colors line-clamp-2 mb-2">{b.title}</h3>
                    <p className="text-gray-500 text-sm line-clamp-2">{b.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
            {total > 9 && (
              <div className="flex justify-center gap-2">
                {Array(Math.ceil(total / 9)).fill(0).map((_, i) => (
                  <button key={i} onClick={() => setPage(i + 1)} className={`w-9 h-9 rounded-xl text-sm font-medium transition-colors ${page === i + 1 ? 'bg-gold text-navy' : 'bg-white border border-gray-200 hover:border-gold hover:text-gold'}`}>{i + 1}</button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

/* ═══════════════════════════════ BLOG DETAIL ═════════════════════════════ */
export function BlogDetail() {
  const { slug } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/blogs/${slug}`).then(r => setBlog(r.data.blog)).catch(() => {}).finally(() => setLoading(false))
  }, [slug])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin" /></div>
  if (!blog) return <div className="min-h-screen flex items-center justify-center"><h2 className="font-display text-2xl text-navy">Blog not found</h2></div>

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-12">
        <div className="container-custom max-w-3xl">
          <div className="flex items-center gap-2 text-cream/50 text-sm mb-4">
            <Link to="/" className="hover:text-gold">Home</Link><ChevronRight className="w-3.5 h-3.5" />
            <Link to="/blog" className="hover:text-gold">Blog</Link><ChevronRight className="w-3.5 h-3.5" />
            <span className="text-cream line-clamp-1">{blog.title}</span>
          </div>
          <div className="flex gap-2 mb-4"><span className="badge-gold">{blog.category}</span><span className="badge bg-white/10 text-cream/70">{blog.readTime} min read</span></div>
          <h1 className="heading-lg text-white">{blog.title}</h1>
          <div className="flex items-center gap-3 mt-4 text-cream/50 text-sm">
            <span>By {blog.authorName}</span>
            <span>·</span>
            <span>{new Date(blog.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</span>
            <span>·</span>
            <span><Eye className="w-3.5 h-3.5 inline mr-1" />{blog.views} views</span>
          </div>
        </div>
      </div>
      <div className="container-custom max-w-3xl py-12">
        {blog.image?.url && <img src={blog.image.url} alt={blog.title} className="w-full rounded-3xl shadow-xl mb-10 aspect-[16/7] object-cover" />}
        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: blog.content }} />
        {blog.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-gray-100">
            {blog.tags.map(tag => <span key={tag} className="badge bg-gray-100 text-gray-600">#{tag}</span>)}
          </div>
        )}
      </div>
    </div>
  )
}

/* ═══════════════════════════════ PRODUCT DETAIL ═════════════════════════ */
export function ProductDetail() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [tab, setTab] = useState('description')
  const { addToCart } = useCart()

  useEffect(() => {
    api.get(`/products/${slug}`).then(r => setProduct(r.data.product)).catch(() => {}).finally(() => setLoading(false))
  }, [slug])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin" /></div>
  if (!product) return <div className="min-h-screen flex items-center justify-center"><h2 className="font-display text-2xl text-navy">Product not found</h2></div>

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-custom py-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-gold">Home</Link><ChevronRight className="w-3.5 h-3.5" />
          <Link to="/products" className="hover:text-gold">Products</Link><ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/products?group=${product.category?.group}`} className="hover:text-gold">{product.category?.group}</Link><ChevronRight className="w-3.5 h-3.5" />
          <span className="text-navy">{product.name}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-lg mb-3">
              <img src={product.images?.[activeImg]?.url || 'https://via.placeholder.com/600'} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-2">{product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${activeImg === i ? 'border-gold' : 'border-transparent'}`}>
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}</div>
            )}
          </div>
          {/* Info */}
          <div>
            <div className="badge-gold mb-3">{product.category?.group} — {product.category?.name}</div>
            <h1 className="font-display text-3xl font-bold text-navy mb-2">{product.name}</h1>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.round(product.ratings) ? 'fill-gold text-gold' : 'text-gray-200'}`} />)}</div>
              <span className="text-gray-400 text-sm">({product.numReviews} reviews)</span>
            </div>
            <div className="mb-5">
              {product.discountPrice ? (
                <><span className="text-3xl font-bold text-navy">₹{product.discountPrice.toLocaleString()}</span><span className="text-gray-400 line-through ml-3">₹{product.price.toLocaleString()}</span><span className="ml-3 text-green-600 font-semibold text-sm">{Math.round((1-product.discountPrice/product.price)*100)}% OFF</span></>
              ) : <span className="text-3xl font-bold text-navy">₹{product.price.toLocaleString()}</span>}
              <span className="text-gray-400 ml-2 text-sm">/{product.unit}</span>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">{product.shortDesc || product.description?.slice(0, 200)}</p>
            {product.features?.length > 0 && (
              <div className="mb-6 space-y-2">
                {product.features.map(f => <div key={f} className="flex items-center gap-2 text-sm text-gray-600"><CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />{f}</div>)}
              </div>
            )}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-2">
                <button onClick={() => setQty(q => Math.max(1, q-1))} className="px-3 py-2 text-gray-500 hover:text-navy">-</button>
                <span className="w-8 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(q => q+1)} className="px-3 py-2 text-gray-500 hover:text-navy">+</button>
              </div>
              <button onClick={() => addToCart(product, qty)} className="btn-gold flex-1 justify-center">
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </button>
            </div>
            <div className="flex gap-3">
              <Link to="/contact" className="btn-outline text-sm px-4 py-2 flex-1 justify-center">Get Quote</Link>
              <a href={`https://wa.me/919876543210?text=Hi, I'm interested in ${product.name}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors flex items-center gap-2">
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100">
            {['description', 'specifications', 'reviews'].map(t => (
              <button key={t} onClick={() => setTab(t)} className={`px-6 py-4 text-sm font-medium capitalize transition-colors ${tab === t ? 'text-gold border-b-2 border-gold' : 'text-gray-500 hover:text-navy'}`}>{t}</button>
            ))}
          </div>
          <div className="p-6">
            {tab === 'description' && <div className="text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: product.description }} />}
            {tab === 'specifications' && (
              <table className="w-full text-sm">
                <tbody>{product.specifications?.map(s => (
                  <tr key={s.key} className="border-b border-gray-100">
                    <td className="py-3 pr-4 font-medium text-navy w-48">{s.key}</td>
                    <td className="py-3 text-gray-600">{s.value}</td>
                  </tr>
                ))}</tbody>
              </table>
            )}
            {tab === 'reviews' && (
              <div>
                {product.reviews?.length ? product.reviews.map(r => (
                  <div key={r._id} className="border-b border-gray-100 py-4 last:border-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-navy text-sm">{r.name}</span>
                      <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className={`w-3 h-3 ${i < r.rating ? 'fill-gold text-gold' : 'text-gray-200'}`} />)}</div>
                    </div>
                    <p className="text-gray-500 text-sm">{r.comment}</p>
                  </div>
                )) : <p className="text-gray-400 text-sm">No reviews yet.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════ ORDER SUCCESS ═══════════════════════════ */
export function OrderSuccess() {
  const navigate = useNavigate()
  const location = window.history.state
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
        <h1 className="font-display text-3xl font-bold text-navy mb-3">Order Placed!</h1>
        <p className="text-gray-500 mb-2">Thank you for your order. We've sent a confirmation email to your registered address.</p>
        <p className="text-sm text-gray-400 mb-8">Our team will contact you shortly for delivery schedule.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/my-orders" className="btn-gold">View Orders <ArrowRight className="w-4 h-4" /></Link>
          <Link to="/" className="btn-outline">Continue Shopping</Link>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════ MY ORDERS ═══════════════════════════════ */
export function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/orders/my').then(r => setOrders(r.data.orders)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const STATUS_COLORS = { processing: 'bg-yellow-100 text-yellow-700', confirmed: 'bg-blue-100 text-blue-700', shipped: 'bg-purple-100 text-purple-700', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700' }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-12"><div className="container-custom"><h1 className="font-display text-3xl font-bold text-white">My Orders</h1></div></div>
      <div className="container-custom py-8">
        {loading ? <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin" /></div>
          : orders.length === 0 ? (
            <div className="text-center py-20"><Package className="w-16 h-16 text-gray-200 mx-auto mb-4" /><h3 className="font-display text-xl font-semibold text-navy mb-2">No orders yet</h3><Link to="/products" className="btn-gold mt-4 inline-flex">Start Shopping</Link></div>
          ) : (
            <div className="space-y-4">
              {orders.map(o => (
                <div key={o._id} className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div><div className="font-mono text-xs text-gray-400 mb-1">Order ID: {o._id}</div>
                      <div className="text-sm text-gray-500">{new Date(o.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</div></div>
                    <div className="flex gap-2">
                      <span className={`badge ${STATUS_COLORS[o.orderStatus] || 'bg-gray-100 text-gray-600'}`}>{o.orderStatus}</span>
                      <span className={`badge ${o.paymentStatus === 'paid' ? 'badge-green' : 'bg-yellow-100 text-yellow-700'}`}>{o.paymentStatus}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 mb-4">
                    {o.items?.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
                        <img src={item.image || 'https://via.placeholder.com/32'} alt={item.name} className="w-8 h-8 rounded-lg object-cover" />
                        <div><div className="text-xs font-medium text-navy">{item.name}</div><div className="text-xs text-gray-400">x{item.quantity}</div></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <span className="text-sm text-gray-500">{o.items?.length} item(s)</span>
                    <span className="font-bold text-navy">₹{o.totalPrice?.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  )
}

/* ═══════════════════════════════ PROFILE ═════════════════════════════════ */
export function Profile() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [loading, setLoading] = useState(false)

  const handleUpdate = async (e) => {
    e.preventDefault()
    setLoading(true)
    try { await api.put('/auth/profile', form); toast.success('Profile updated!') }
    catch (err) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-12"><div className="container-custom"><h1 className="font-display text-3xl font-bold text-white">My Profile</h1></div></div>
      <div className="container-custom py-8 max-w-lg">
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gold-gradient rounded-2xl flex items-center justify-center">
              <span className="text-navy font-display font-bold text-2xl">{user?.name?.[0]?.toUpperCase()}</span>
            </div>
            <div><div className="font-display text-xl font-bold text-navy">{user?.name}</div><div className="text-gray-400 text-sm">{user?.email}</div></div>
          </div>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div><label className="text-sm font-medium text-gray-600 mb-1 block">Full Name</label><input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className="input-field" /></div>
            <div><label className="text-sm font-medium text-gray-600 mb-1 block">Phone</label><input value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} className="input-field" /></div>
            <div><label className="text-sm font-medium text-gray-600 mb-1 block">Email</label><input value={user?.email} disabled className="input-field bg-gray-50 text-gray-400 cursor-not-allowed" /></div>
            <button type="submit" disabled={loading} className="btn-gold">{loading ? 'Saving...' : 'Save Changes'}</button>
          </form>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════ NOT FOUND ═══════════════════════════════ */
export function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6">
      <div className="text-center">
        <div className="font-display text-9xl font-bold text-gold/20 mb-4">404</div>
        <h2 className="font-display text-3xl font-bold text-navy mb-3">Page Not Found</h2>
        <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-gold">Back to Home <ArrowRight className="w-4 h-4" /></Link>
      </div>
    </div>
  )
}
