import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react'
import api from '../../services/api'
import toast from 'react-hot-toast'

const GROUPS = ['Platinum', 'Regular', 'Louvers']
const EMPTY  = { name: '', group: 'Platinum', description: '', icon: 'box', sortOrder: 0, isActive: true }

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [modal,      setModal]      = useState(false)
  const [form,       setForm]       = useState(EMPTY)
  const [editId,     setEditId]     = useState(null)
  const [saving,     setSaving]     = useState(false)

  const load = () => {
    setLoading(true)
    api.get('/categories').then(r => setCategories(r.data.categories)).finally(() => setLoading(false))
  }
  useEffect(load, [])

  const openAdd  = () => { setForm(EMPTY); setEditId(null); setModal(true) }
  const openEdit = (cat) => { setForm({ name: cat.name, group: cat.group, description: cat.description || '', icon: cat.icon || 'box', sortOrder: cat.sortOrder || 0, isActive: cat.isActive }); setEditId(cat._id); setModal(true) }

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Name is required')
    setSaving(true)
    try {
      if (editId) { await api.put(`/categories/${editId}`, form); toast.success('Category updated') }
      else        { await api.post('/categories', form);          toast.success('Category created') }
      setModal(false); load()
    } catch (err) { toast.error(err.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"? Products in this category may be affected.`)) return
    try { await api.delete(`/categories/${id}`); toast.success('Deleted'); load() }
    catch (err) { toast.error(err.message) }
  }

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const GROUP_BADGE = { Platinum: 'bg-yellow-100 text-yellow-700', Regular: 'bg-slate-100 text-slate-700', Louvers: 'bg-amber-100 text-amber-700' }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy">Categories</h1>
          <p className="text-gray-400 text-sm">{categories.length} total · Platinum / Regular / Louvers</p>
        </div>
        <button onClick={openAdd} className="btn-gold text-sm px-4 py-2"><Plus className="w-4 h-4" /> Add Category</button>
      </div>

      {/* Group tabs view */}
      {GROUPS.map(group => {
        const grouped = categories.filter(c => c.group === group)
        return (
          <div key={group} className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className={`badge ${GROUP_BADGE[group]}`}>{group}</span>
              <span className="text-gray-400 text-xs">{grouped.length} categories</span>
            </div>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {grouped.length === 0 ? (
                <div className="py-8 text-center text-gray-300 text-sm">No categories in {group} series</div>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-gray-50"><tr>
                    {['Name', 'Slug', 'Status', 'Order', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                    ))}
                  </tr></thead>
                  <tbody className="divide-y divide-gray-50">
                    {grouped.map(cat => (
                      <tr key={cat._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3 font-medium text-navy">{cat.name}</td>
                        <td className="px-5 py-3 font-mono text-xs text-gray-400">{cat.slug}</td>
                        <td className="px-5 py-3">
                          <span className={`badge ${cat.isActive ? 'badge-green' : 'bg-red-100 text-red-600'}`}>
                            {cat.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-gray-400">{cat.sortOrder}</td>
                        <td className="px-5 py-3">
                          <div className="flex gap-2">
                            <button onClick={() => openEdit(cat)} className="p-1.5 hover:bg-gold/10 hover:text-gold rounded-lg transition-colors text-gray-400"><Pencil className="w-3.5 h-3.5" /></button>
                            <button onClick={() => handleDelete(cat._id, cat.name)} className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors text-gray-400"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )
      })}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg font-bold text-navy">{editId ? 'Edit' : 'Add'} Category</h3>
              <button onClick={() => setModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="space-y-4">
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Category Name *</label>
                <input value={form.name} onChange={set('name')} className="input-field" placeholder="e.g. Casement Doors" /></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Group *</label>
                <select value={form.group} onChange={set('group')} className="input-field">
                  {GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
                </select></div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Description</label>
                <textarea rows={2} value={form.description} onChange={set('description')} className="input-field resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Sort Order</label>
                  <input type="number" value={form.sortOrder} onChange={set('sortOrder')} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Status</label>
                  <select value={form.isActive} onChange={e => setForm(f => ({...f, isActive: e.target.value === 'true'}))} className="input-field">
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select></div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 btn-gold justify-center text-sm py-2.5">
                <Check className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Category'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
