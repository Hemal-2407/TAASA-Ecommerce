import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, Filter, X, ChevronRight, ShoppingCart, Heart } from 'lucide-react'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts]         = useState([])
  const [categories, setCategories]     = useState([])
  const [grouped, setGrouped]           = useState({})
  const [loading, setLoading]           = useState(true)
  const [total, setTotal]               = useState(0)
  const [page, setPage]                 = useState(1)
  const [sidebarOpen, setSidebarOpen]   = useState(false)
  const { addToCart } = useCart()

  const group    = searchParams.get('group')    || ''
  const category = searchParams.get('category') || ''
  const search   = searchParams.get('search')   || ''
  const sort     = searchParams.get('sort')     || '-createdAt'

  useEffect(() => {
    api.get('/categories').then(r => { setCategories(r.data.categories); setGrouped(r.data.grouped) }).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams({ page, limit: 12, sort })
    if (group) params.set('group', group)
    if (category) params.set('category', category)
    if (search) params.set('search', search)
    api.get(`/products?${params}`).then(r => {
      setProducts(r.data.products); setTotal(r.data.total)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [group, category, search, sort, page])

  const setFilter = (key, val) => {
    const p = new URLSearchParams(searchParams)
    if (val) p.set(key, val); else p.delete(key)
    p.delete('page')
    setPage(1)
    setSearchParams(p)
  }

  const GROUP_COLORS = { Platinum: 'bg-yellow-50 text-yellow-700 border-yellow-200', Regular: 'bg-slate-50 text-slate-700 border-slate-200', Louvers: 'bg-amber-50 text-amber-700 border-amber-200' }

  return (
    <div className="min-h-screen bg-cream">
      {/* Page header */}
      <div className="bg-navy py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="relative container-custom">
          <div className="flex items-center gap-2 text-cream/50 text-sm mb-3">
            <Link to="/" className="hover:text-gold">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-cream">Products</span>
            {group && <><ChevronRight className="w-3.5 h-3.5" /><span className="text-gold">{group}</span></>}
          </div>
          <h1 className="heading-lg text-white mb-2">{group ? `${group} Series` : 'All Products'}</h1>
          <p className="text-cream/60">{total} products found</p>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Search + sort bar */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              placeholder="Search products..."
              defaultValue={search}
              onKeyDown={e => e.key === 'Enter' && setFilter('search', e.target.value)}
              className="input-field pl-10 py-2.5"
            />
          </div>
          <select value={sort} onChange={e => setFilter('sort', e.target.value)} className="input-field w-auto px-4 py-2.5">
            <option value="-createdAt">Newest First</option>
            <option value="price">Price: Low to High</option>
            <option value="-price">Price: High to Low</option>
            <option value="-ratings">Best Rated</option>
          </select>
          <button onClick={() => setSidebarOpen(true)} className="md:hidden flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl bg-white text-sm font-medium">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters */}
          <aside className={`${sidebarOpen ? 'fixed inset-0 z-50 bg-black/50' : 'hidden'} md:block md:static md:bg-transparent md:z-auto`}
            onClick={e => e.target === e.currentTarget && setSidebarOpen(false)}>
            <div className={`${sidebarOpen ? 'absolute right-0 top-0 h-full w-72 bg-white overflow-auto' : ''} md:w-56 md:flex-shrink-0`}>
              {sidebarOpen && (
                <div className="flex items-center justify-between p-4 border-b">
                  <span className="font-semibold">Filters</span>
                  <button onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
                </div>
              )}
              <div className="p-4 md:p-0 space-y-6">
                {/* Clear filters */}
                {(group || category || search) && (
                  <button onClick={() => { setSearchParams({}); setPage(1) }}
                    className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 font-medium">
                    <X className="w-3.5 h-3.5" /> Clear all filters
                  </button>
                )}

                {/* Groups */}
                {['Platinum', 'Regular', 'Louvers'].map(g => (
                  <div key={g}>
                    <button onClick={() => setFilter('group', group === g ? '' : g)}
                      className={`w-full text-left px-3 py-2 rounded-xl border text-sm font-semibold transition-all ${group === g ? 'bg-gold text-navy border-gold' : `${GROUP_COLORS[g]} border`}`}>
                      {g} Series
                    </button>
                    {(group === g || !group) && grouped[g]?.map(cat => (
                      <button key={cat._id} onClick={() => setFilter('category', category === cat.slug ? '' : cat.slug)}
                        className={`w-full text-left pl-6 py-1.5 text-sm transition-colors mt-1 rounded-lg ${category === cat.slug ? 'text-gold font-semibold bg-gold/10' : 'text-gray-600 hover:text-gold'}`}>
                        {cat.name}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array(6).fill(0).map((_, i) => (
                  <div key={i} className="card overflow-hidden">
                    <div className="skeleton aspect-[4/3]" />
                    <div className="p-5 space-y-3"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-4 w-1/2" /></div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="font-display text-xl font-semibold text-navy mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search terms.</p>
                <button onClick={() => { setSearchParams({}); setPage(1) }} className="btn-gold">Clear Filters</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {products.map(p => (
                    <div key={p._id} className="card group">
                      <Link to={`/products/${p.slug}`} className="block relative overflow-hidden aspect-[4/3]">
                        <img src={p.images?.[0]?.url || 'https://via.placeholder.com/400x300'} alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        {p.discountPrice && (
                          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                            {Math.round((1 - p.discountPrice / p.price) * 100)}% OFF
                          </span>
                        )}
                        <span className={`absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-lg border ${GROUP_COLORS[p.category?.group]}`}>
                          {p.category?.group}
                        </span>
                      </Link>
                      <div className="p-4">
                        <div className="text-xs text-gold font-medium mb-1">{p.category?.name}</div>
                        <Link to={`/products/${p.slug}`} className="font-display font-semibold text-navy hover:text-gold transition-colors line-clamp-2 text-sm mb-3 block">
                          {p.name}
                        </Link>
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            {p.discountPrice
                              ? <><span className="font-bold text-navy">₹{p.discountPrice.toLocaleString()}</span><span className="text-xs text-gray-400 line-through ml-1.5">₹{p.price.toLocaleString()}</span></>
                              : <span className="font-bold text-navy">₹{p.price.toLocaleString()}</span>}
                            <span className="text-xs text-gray-400 ml-1">/{p.unit}</span>
                          </div>
                          <button onClick={() => addToCart(p)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/10 hover:bg-gold text-gold hover:text-navy rounded-lg text-xs font-semibold transition-colors">
                            <ShoppingCart className="w-3.5 h-3.5" /> Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {total > 12 && (
                  <div className="flex justify-center gap-2 mt-10">
                    {Array(Math.ceil(total / 12)).fill(0).map((_, i) => (
                      <button key={i} onClick={() => setPage(i + 1)}
                        className={`w-9 h-9 rounded-xl text-sm font-medium transition-colors ${page === i + 1 ? 'bg-gold text-navy' : 'bg-white border border-gray-200 hover:border-gold hover:text-gold'}`}>
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
