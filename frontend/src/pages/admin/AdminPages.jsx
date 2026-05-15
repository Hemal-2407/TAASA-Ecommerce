import { useState, useEffect } from 'react'
import { Eye, Pencil, Trash2, X, Check, Plus, Download } from 'lucide-react'
import api from '../../services/api'
import toast from 'react-hot-toast'

/* ══ Shared helpers ══════════════════════════════════════════════════════════ */
const STATUS_COLORS = {
  processing:'bg-yellow-100 text-yellow-700', confirmed:'bg-blue-100 text-blue-700',
  shipped:'bg-purple-100 text-purple-700', delivered:'bg-green-100 text-green-700',
  cancelled:'bg-red-100 text-red-700', new:'bg-blue-100 text-blue-700',
  read:'bg-gray-100 text-gray-600', replied:'bg-green-100 text-green-700',
  closed:'bg-gray-200 text-gray-500', applied:'bg-yellow-100 text-yellow-700',
  shortlisted:'bg-blue-100 text-blue-700', interviewed:'bg-purple-100 text-purple-700',
  selected:'bg-green-100 text-green-700', rejected:'bg-red-100 text-red-600',
}

function StatusBadge({ status }) {
  return <span className={`badge ${STATUS_COLORS[status] || 'bg-gray-100 text-gray-600'}`}>{status}</span>
}

/* ══ ORDERS ═════════════════════════════════════════════════════════════════ */
export function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => { setLoading(true); api.get('/orders').then(r => setOrders(r.data.orders)).finally(() => setLoading(false)) }
  useEffect(load, [])

  const updateStatus = async (id, status) => {
    try { await api.put(`/orders/${id}/status`, { status }); toast.success('Status updated'); load() }
    catch (err) { toast.error(err.message) }
  }

  const ORDER_STATUSES = ['processing', 'confirmed', 'shipped', 'delivered', 'cancelled']

  return (
    <div>
      <div className="mb-6"><h1 className="font-display text-2xl font-bold text-navy">Orders</h1><p className="text-gray-400 text-sm">{orders.length} total orders</p></div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? <div className="p-6 space-y-3">{Array(5).fill(0).map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr>
                {['Order ID', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', 'Update'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map(o => (
                  <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-gray-400">#{o._id.slice(-8).toUpperCase()}</td>
                    <td className="px-5 py-3"><div className="font-medium text-navy">{o.user?.name}</div><div className="text-xs text-gray-400">{o.user?.email}</div></td>
                    <td className="px-5 py-3 text-gray-500">{o.items?.length} item(s)</td>
                    <td className="px-5 py-3 font-semibold">₹{o.totalPrice?.toLocaleString()}</td>
                    <td className="px-5 py-3"><StatusBadge status={o.paymentStatus} /></td>
                    <td className="px-5 py-3"><StatusBadge status={o.orderStatus} /></td>
                    <td className="px-5 py-3 text-gray-400 text-xs">{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-5 py-3">
                      <select value={o.orderStatus} onChange={e => updateStatus(o._id, e.target.value)} className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-gold">
                        {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {orders.length === 0 && <div className="py-12 text-center text-gray-300 text-sm">No orders yet</div>}
          </div>
        )}
      </div>
    </div>
  )
}

/* ══ BLOGS ══════════════════════════════════════════════════════════════════ */
export function Blogs() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', excerpt: '', category: 'General', tags: '', isPublished: false, readTime: 5 })
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)

  const load = () => { setLoading(true); api.get('/blogs/admin/all').then(r => setBlogs(r.data.blogs)).finally(() => setLoading(false)) }
  useEffect(load, [])

  const EMPTY = { title: '', content: '', excerpt: '', category: 'General', tags: '', isPublished: false, readTime: 5 }
  const openAdd  = () => { setForm(EMPTY); setEditId(null); setModal(true) }
  const openEdit = b => {
    setForm({ title: b.title, content: b.content, excerpt: b.excerpt || '', category: b.category, tags: b.tags?.join(', ') || '', isPublished: b.isPublished, readTime: b.readTime })
    setEditId(b._id); setModal(true)
  }

  const handleSave = async () => {
    if (!form.title || !form.content) return toast.error('Title and content are required')
    setSaving(true)
    const payload = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) }
    try {
      if (editId) { await api.put(`/blogs/${editId}`, payload); toast.success('Blog updated') }
      else        { await api.post('/blogs', payload);           toast.success('Blog created') }
      setModal(false); load()
    } catch (err) { toast.error(err.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this blog?')) return
    try { await api.delete(`/blogs/${id}`); toast.success('Deleted'); load() }
    catch (err) { toast.error(err.message) }
  }

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="font-display text-2xl font-bold text-navy">Blog Posts</h1><p className="text-gray-400 text-sm">{blogs.length} posts</p></div>
        <button onClick={openAdd} className="btn-gold text-sm px-4 py-2"><Plus className="w-4 h-4" /> New Post</button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? <div className="p-6 space-y-3">{Array(4).fill(0).map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr>
                {['Title', 'Category', 'Views', 'Published', 'Date', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {blogs.map(b => (
                  <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-navy max-w-xs truncate">{b.title}</td>
                    <td className="px-5 py-3 text-gray-500">{b.category}</td>
                    <td className="px-5 py-3 text-gray-400">{b.views}</td>
                    <td className="px-5 py-3"><span className={`badge ${b.isPublished ? 'badge-green' : 'bg-yellow-100 text-yellow-700'}`}>{b.isPublished ? 'Published' : 'Draft'}</span></td>
                    <td className="px-5 py-3 text-gray-400 text-xs">{new Date(b.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-5 py-3"><div className="flex gap-2">
                      <button onClick={() => openEdit(b)} className="p-1.5 hover:bg-gold/10 hover:text-gold rounded-lg text-gray-400 transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={() => handleDelete(b._id)} className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg text-gray-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl shadow-2xl my-4">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg font-bold text-navy">{editId ? 'Edit' : 'New'} Blog Post</h3>
              <button onClick={() => setModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
              <input value={form.title} onChange={set('title')} placeholder="Post title" className="input-field font-display text-lg" />
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Category</label>
                  <select value={form.category} onChange={set('category')} className="input-field">
                    {['General', 'Products', 'Guide', 'Interior', 'News'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Read Time (min)</label>
                  <input type="number" value={form.readTime} onChange={set('readTime')} className="input-field" /></div>
              </div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Excerpt</label>
                <textarea rows={2} value={form.excerpt} onChange={set('excerpt')} className="input-field resize-none" placeholder="Short description for blog card" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Content (HTML supported)</label>
                <textarea rows={8} value={form.content} onChange={set('content')} className="input-field resize-none font-mono text-sm" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Tags</label>
                <input value={form.tags} onChange={set('tags')} className="input-field" placeholder="upvc, windows, interior" /></div>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={form.isPublished} onChange={e => setForm(f => ({...f, isPublished: e.target.checked}))} className="w-4 h-4 accent-gold" />
                Publish immediately
              </label>
            </div>
            <div className="flex gap-3 mt-5 pt-4 border-t">
              <button onClick={() => setModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 btn-gold justify-center text-sm py-2.5"><Check className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Post'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ══ INQUIRIES ═══════════════════════════════════════════════════════════════ */
export function Inquiries() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  const load = () => { setLoading(true); api.get('/inquiries').then(r => setInquiries(r.data.inquiries)).finally(() => setLoading(false)) }
  useEffect(load, [])

  const updateStatus = async (id, status) => {
    try { await api.put(`/inquiries/${id}`, { status }); load() }
    catch (err) { toast.error(err.message) }
  }

  return (
    <div>
      <div className="mb-6"><h1 className="font-display text-2xl font-bold text-navy">Inquiries</h1><p className="text-gray-400 text-sm">{inquiries.length} total · {inquiries.filter(i => i.status === 'new').length} new</p></div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? <div className="p-6 space-y-3">{Array(5).fill(0).map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr>
                {['Name', 'Email', 'Phone', 'Type', 'Message', 'Status', 'Date', 'Action'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {inquiries.map(inq => (
                  <tr key={inq._id} className={`hover:bg-gray-50 transition-colors ${inq.status === 'new' ? 'bg-blue-50/30' : ''}`}>
                    <td className="px-5 py-3 font-medium text-navy">{inq.name}</td>
                    <td className="px-5 py-3 text-gray-500">{inq.email}</td>
                    <td className="px-5 py-3 text-gray-500">{inq.phone || '—'}</td>
                    <td className="px-5 py-3"><span className="badge badge-gold">{inq.type}</span></td>
                    <td className="px-5 py-3 text-gray-400 max-w-xs truncate">{inq.message}</td>
                    <td className="px-5 py-3"><StatusBadge status={inq.status} /></td>
                    <td className="px-5 py-3 text-gray-400 text-xs">{new Date(inq.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-5 py-3">
                      <select value={inq.status} onChange={e => updateStatus(inq._id, e.target.value)} className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-gold">
                        {['new','read','replied','closed'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {inquiries.length === 0 && <div className="py-12 text-center text-gray-300 text-sm">No inquiries yet</div>}
          </div>
        )}
      </div>
    </div>
  )
}

/* ══ CAREERS ═════════════════════════════════════════════════════════════════ */
export function Careers() {
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => { setLoading(true); api.get('/careers').then(r => setApps(r.data.applications)).finally(() => setLoading(false)) }
  useEffect(load, [])

  const updateStatus = async (id, status) => {
    try { await api.put(`/careers/${id}`, { status }); load() }
    catch (err) { toast.error(err.message) }
  }

  return (
    <div>
      <div className="mb-6"><h1 className="font-display text-2xl font-bold text-navy">Career Applications</h1><p className="text-gray-400 text-sm">{apps.length} applications</p></div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? <div className="p-6 space-y-3">{Array(4).fill(0).map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr>
                {['Name', 'Email', 'Phone', 'Position', 'Experience', 'Resume', 'Status', 'Date', 'Update'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {apps.map(a => (
                  <tr key={a._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-navy">{a.name}</td>
                    <td className="px-4 py-3 text-gray-500">{a.email}</td>
                    <td className="px-4 py-3 text-gray-500">{a.phone}</td>
                    <td className="px-4 py-3 text-gray-500">{a.position}</td>
                    <td className="px-4 py-3 text-gray-400">{a.experience || '—'}</td>
                    <td className="px-4 py-3">
                      {a.resume?.url ? (
                        <a href={a.resume.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-gold hover:underline text-xs font-medium">
                          <Download className="w-3 h-3" /> Download
                        </a>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(a.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <select value={a.status} onChange={e => updateStatus(a._id, e.target.value)} className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-gold">
                        {['applied','shortlisted','interviewed','selected','rejected'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {apps.length === 0 && <div className="py-12 text-center text-gray-300 text-sm">No applications yet</div>}
          </div>
        )}
      </div>
    </div>
  )
}

/* ══ USERS ═══════════════════════════════════════════════════════════════════ */
export function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const load = () => { setLoading(true); api.get('/users').then(r => setUsers(r.data.users)).finally(() => setLoading(false)) }
  useEffect(load, [])

  const handleToggle = async (id) => {
    try { await api.put(`/users/${id}/toggle`); load() }
    catch (err) { toast.error(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return
    try { await api.delete(`/users/${id}`); toast.success('User deleted'); load() }
    catch (err) { toast.error(err.message) }
  }

  const filtered = users.filter(u => u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div><h1 className="font-display text-2xl font-bold text-navy">Users</h1><p className="text-gray-400 text-sm">{users.length} total</p></div>
        <input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} className="input-field py-2 px-3 text-sm w-48" />
      </div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? <div className="p-6 space-y-3">{Array(5).fill(0).map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr>
                {['User', 'Email', 'Phone', 'Role', 'Provider', 'Status', 'Joined', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(u => (
                  <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gold-gradient rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-navy text-xs font-bold">{u.name?.[0]?.toUpperCase()}</span>
                        </div>
                        <span className="font-medium text-navy">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-gray-500">{u.email}</td>
                    <td className="px-5 py-3 text-gray-400">{u.phone || '—'}</td>
                    <td className="px-5 py-3"><span className={`badge ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>{u.role}</span></td>
                    <td className="px-5 py-3 text-gray-400">{u.authProvider}</td>
                    <td className="px-5 py-3"><span className={`badge ${u.isActive ? 'badge-green' : 'bg-red-100 text-red-600'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td className="px-5 py-3 text-gray-400 text-xs">{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => handleToggle(u._id)} className={`px-2 py-1 text-xs rounded-lg border transition-colors ${u.isActive ? 'border-red-200 text-red-500 hover:bg-red-50' : 'border-green-200 text-green-600 hover:bg-green-50'}`}>
                          {u.isActive ? 'Disable' : 'Enable'}
                        </button>
                        {u.role !== 'admin' && (
                          <button onClick={() => handleDelete(u._id)} className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg text-gray-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="py-12 text-center text-gray-300 text-sm">No users found</div>}
          </div>
        )}
      </div>
    </div>
  )
}
