import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, X, Check, Image, Star } from 'lucide-react'
import api from '../../services/api'
import toast from 'react-hot-toast'

const EMPTY_PRODUCT = {
  name: '', category: '', description: '', shortDesc: '', price: '', discountPrice: '',
  stock: '', unit: 'piece', sku: '', tags: '', isFeatured: false, isActive: true,
  features: '', images: [],
}

export default function AdminProducts() {
  const [products,    setProducts]    = useState([])
  const [categories,  setCategories]  = useState([])
  const [loading,     setLoading]     = useState(true)
  const [modal,       setModal]       = useState(false)
  const [form,        setForm]        = useState(EMPTY_PRODUCT)
  const [editId,      setEditId]      = useState(null)
  const [saving,      setSaving]      = useState(false)
  const [uploading,   setUploading]   = useState(false)
  const [search,      setSearch]      = useState('')

  const load = () => {
    setLoading(true)
    Promise.all([
      api.get('/products/admin'),
      api.get('/categories'),
    ]).then(([p, c]) => {
      setProducts(p.data.products)
      setCategories(c.data.categories)
    }).finally(() => setLoading(false))
  }
  useEffect(load, [])

  const openAdd  = () => { setForm(EMPTY_PRODUCT); setEditId(null); setModal(true) }
  const openEdit = p => {
    setForm({
      name: p.name, category: p.category?._id || '', description: p.description,
      shortDesc: p.shortDesc || '', price: p.price, discountPrice: p.discountPrice || '',
      stock: p.stock, unit: p.unit, sku: p.sku || '',
      tags: p.tags?.join(', ') || '', isFeatured: p.isFeatured, isActive: p.isActive,
      features: p.features?.join('\n') || '', images: p.images || [],
    })
    setEditId(p._id); setModal(true)
  }

  const handleImageUpload = async (e) => {
    const files = e.target.files
    if (!files.length) return
    setUploading(true)
    const fd = new FormData()
    Array.from(files).forEach(f => fd.append('images', f))
    try {
      const { data } = await api.post('/products/upload-images', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      setForm(f => ({ ...f, images: [...f.images, ...data.images] }))
      toast.success('Images uploaded')
    } catch (err) { toast.error(err.message) }
    finally { setUploading(false) }
  }

  const removeImage = idx => setForm(f => ({ ...f, images: f.images.filter((_, i) => i !== idx) }))

  const handleSave = async () => {
    if (!form.name || !form.category || !form.price) return toast.error('Name, category and price are required')
    setSaving(true)
    const payload = {
      ...form,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      features: form.features.split('\n').map(f => f.trim()).filter(Boolean),
      price: +form.price, discountPrice: form.discountPrice ? +form.discountPrice : undefined,
      stock: +form.stock,
    }
    try {
      if (editId) { await api.put(`/products/${editId}`, payload); toast.success('Product updated') }
      else        { await api.post('/products', payload);           toast.success('Product created') }
      setModal(false); load()
    } catch (err) { toast.error(err.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"?`)) return
    try { await api.delete(`/products/${id}`); toast.success('Deleted'); load() }
    catch (err) { toast.error(err.message) }
  }

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy">Products</h1>
          <p className="text-gray-400 text-sm">{products.length} total products</p>
        </div>
        <div className="flex gap-3">
          <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} className="input-field py-2 px-3 text-sm w-48" />
          <button onClick={openAdd} className="btn-gold text-sm px-4 py-2"><Plus className="w-4 h-4" /> Add Product</button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{Array(5).fill(0).map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>{['Product', 'Category', 'Price', 'Stock', 'Featured', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(p => (
                  <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                          {p.images?.[0]?.url ? <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" /> : <Image className="w-5 h-5 text-gray-300 m-auto mt-2.5" />}
                        </div>
                        <div>
                          <div className="font-medium text-navy line-clamp-1">{p.name}</div>
                          <div className="text-xs text-gray-400">{p.sku || '—'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="text-xs"><div className="font-medium text-navy">{p.category?.name}</div><div className="text-gray-400">{p.category?.group}</div></div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="font-semibold text-navy">₹{(p.discountPrice || p.price).toLocaleString()}</div>
                      {p.discountPrice && <div className="text-xs text-gray-400 line-through">₹{p.price.toLocaleString()}</div>}
                    </td>
                    <td className="px-5 py-3"><span className={`badge ${p.stock > 0 ? 'badge-green' : 'bg-red-100 text-red-600'}`}>{p.stock} {p.unit}</span></td>
                    <td className="px-5 py-3">{p.isFeatured && <Star className="w-4 h-4 fill-gold text-gold" />}</td>
                    <td className="px-5 py-3"><span className={`badge ${p.isActive ? 'badge-green' : 'bg-red-100 text-red-600'}`}>{p.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-gold/10 hover:text-gold rounded-lg transition-colors text-gray-400"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDelete(p._id, p.name)} className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors text-gray-400"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="py-12 text-center text-gray-300 text-sm">No products found</div>}
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl shadow-2xl my-4">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg font-bold text-navy">{editId ? 'Edit' : 'Add'} Product</h3>
              <button onClick={() => setModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Product Name *</label>
                  <input value={form.name} onChange={set('name')} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Category *</label>
                  <select value={form.category} onChange={set('category')} className="input-field">
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c._id} value={c._id}>{c.group} — {c.name}</option>)}
                  </select></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Price (₹) *</label>
                  <input type="number" value={form.price} onChange={set('price')} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Discount Price (₹)</label>
                  <input type="number" value={form.discountPrice} onChange={set('discountPrice')} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Stock</label>
                  <input type="number" value={form.stock} onChange={set('stock')} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Unit</label>
                  <select value={form.unit} onChange={set('unit')} className="input-field">
                    {['piece', 'sq ft', 'meter', 'kg', 'set', 'roll'].map(u => <option key={u} value={u}>{u}</option>)}
                  </select></div>
              </div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Short Description</label>
                <input value={form.shortDesc} onChange={set('shortDesc')} className="input-field" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Full Description *</label>
                <textarea rows={4} value={form.description} onChange={set('description')} className="input-field resize-none" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Features (one per line)</label>
                <textarea rows={3} value={form.features} onChange={set('features')} className="input-field resize-none font-mono text-sm" placeholder="UV Resistant&#10;10-year warranty&#10;Weatherproof" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Tags (comma separated)</label>
                <input value={form.tags} onChange={set('tags')} className="input-field" placeholder="upvc, door, premium" /></div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={form.isFeatured} onChange={e => setForm(f => ({...f, isFeatured: e.target.checked}))} className="w-4 h-4 accent-gold" />
                  Featured Product
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({...f, isActive: e.target.checked}))} className="w-4 h-4 accent-gold" />
                  Active
                </label>
              </div>
              {/* Image upload */}
              <div>
                <label className="text-sm font-medium text-gray-600 mb-2 block">Product Images</label>
                {form.images.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {form.images.map((img, i) => (
                      <div key={i} className="relative group">
                        <img src={img.url} alt="" className="w-16 h-16 rounded-xl object-cover" />
                        <button onClick={() => removeImage(i)} className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">×</button>
                      </div>
                    ))}
                  </div>
                )}
                <label className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-gold hover:bg-gold/5 transition-colors text-sm text-gray-500">
                  <Image className="w-4 h-4" /> {uploading ? 'Uploading...' : 'Upload Images'}
                  <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" disabled={uploading} />
                </label>
              </div>
            </div>
            <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
              <button onClick={() => setModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 btn-gold justify-center text-sm py-2.5">
                <Check className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
