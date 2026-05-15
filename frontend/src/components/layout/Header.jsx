import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, Menu, X, Phone, ChevronDown, LogOut, LayoutDashboard, Package } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const NAV = [
  { label: 'Home',      to: '/' },
  { label: 'About',     to: '/about' },
  {
    label: 'Products', to: '/products',
    sub: [
      { group: 'Platinum', items: [{ label: 'Doors', to: '/products?group=Platinum&category=doors' }, { label: 'Profile', to: '/products?group=Platinum&category=profile' }, { label: 'Fencing', to: '/products?group=Platinum&category=fencing' }] },
      { group: 'Regular',  items: [{ label: 'WPC', to: '/products?group=Regular&category=wpc' }, { label: 'Wardrobe', to: '/products?group=Regular&category=wardrobe' }, { label: 'PVC Partition', to: '/products?group=Regular&category=pvc-partition' }] },
      { group: 'Louvers',  items: [{ label: 'Kitchen Cabinet', to: '/products?group=Louvers&category=kitchen-cabinet' }, { label: 'Laminates', to: '/products?group=Louvers&category=laminates' }] },
    ],
  },
  { label: 'Clientele', to: '/clientele' },
  { label: 'Blog',      to: '/blog' },
  { label: 'Career',    to: '/career' },
  { label: 'Contact',   to: '/contact' },
]

export default function Header() {
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [megaOpen,     setMegaOpen]     = useState(false)
  const [userOpen,     setUserOpen]     = useState(false)
  const { user, logout } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const megaRef = useRef(null)
  const userRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) setMegaOpen(false)
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = () => { logout(); setUserOpen(false); navigate('/') }

  return (
    <>
      {/* Top bar */}
      <div className="bg-navy text-cream/80 text-xs py-1.5 hidden md:block">
        <div className="container-custom flex justify-between items-center">
          <span>Premium UPVC Profile Solutions — Made for Indian Climate</span>
          <a href="tel:+919876543210" className="flex items-center gap-1 hover:text-gold transition-colors font-medium">
            <Phone className="w-3 h-3" /> +91 9313209387
          </a>
        </div>
      </div>

      {/* Main header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 header-blur shadow-md py-2' : 'bg-white py-3'}`}>
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="text-navy font-display font-bold text-lg">T</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-xl text-navy leading-none">Taasa</div>
              <div className="text-xs text-gold font-medium tracking-widest uppercase">UPVC Profiles</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map(item => item.sub ? (
              <div key={item.label} ref={megaRef} className="relative">
                <button
                  onMouseEnter={() => setMegaOpen(true)}
                  onClick={() => setMegaOpen(v => !v)}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-carbon hover:text-gold transition-colors rounded-lg hover:bg-gold/5"
                >
                  {item.label} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                </button>
                {megaOpen && (
                  <div
                    onMouseLeave={() => setMegaOpen(false)}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[600px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 grid grid-cols-3 gap-6 animate-fade-in"
                  >
                    {item.sub.map(group => (
                      <div key={group.group}>
                        <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3 pb-1 border-b border-gold/20">{group.group}</div>
                        {group.items.map(sub => (
                          <Link
                            key={sub.label} to={sub.to}
                            onClick={() => setMegaOpen(false)}
                            className="block px-2 py-1.5 text-sm text-carbon hover:text-gold hover:bg-gold/5 rounded-lg transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                    <div className="col-span-3 pt-4 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-xs text-gray-400">Premium UPVC & WPC Solutions</span>
                      <Link to="/products" onClick={() => setMegaOpen(false)} className="text-xs text-gold font-semibold hover:underline">View All Products →</Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={item.label} to={item.to}
                className={({ isActive }) => `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive ? 'text-gold bg-gold/5' : 'text-carbon hover:text-gold hover:bg-gold/5'}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <Link to="/cart" className="relative p-2 hover:bg-gold/10 rounded-xl transition-colors">
              <ShoppingCart className="w-5 h-5 text-carbon" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-navy text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            {/* User */}
            {user ? (
              <div ref={userRef} className="relative">
                <button onClick={() => setUserOpen(v => !v)} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gold/10 rounded-xl transition-colors">
                  <div className="w-7 h-7 bg-gold-gradient rounded-full flex items-center justify-center">
                    <span className="text-navy text-xs font-bold">{user.name[0].toUpperCase()}</span>
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-carbon">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>
                {userOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-100 mb-1">
                      <p className="text-sm font-semibold text-carbon">{user.name}</p>
                      <p className="text-xs text-gray-400 truncate">{user.email}</p>
                    </div>
                    {user.role === 'admin' && (
                      <Link to="/admin" onClick={() => setUserOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gold/5 hover:text-gold transition-colors">
                        <LayoutDashboard className="w-4 h-4" /> Admin Panel
                      </Link>
                    )}
                    <Link to="/profile" onClick={() => setUserOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gold/5 hover:text-gold transition-colors">
                      <User className="w-4 h-4" /> My Profile
                    </Link>
                    <Link to="/my-orders" onClick={() => setUserOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gold/5 hover:text-gold transition-colors">
                      <Package className="w-4 h-4" /> My Orders
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-gold text-sm px-4 py-2">Login</Link>
            )}

            {/* Mobile menu toggle */}
            <button onClick={() => setMobileOpen(v => !v)} className="lg:hidden p-2 hover:bg-gold/10 rounded-xl transition-colors">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white animate-fade-in">
            <nav className="container-custom py-4 flex flex-col gap-1">
              {NAV.map(item => (
                <NavLink
                  key={item.label} to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `px-4 py-2.5 text-sm font-medium rounded-xl transition-colors ${isActive ? 'text-gold bg-gold/10' : 'text-carbon hover:text-gold hover:bg-gold/5'}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
