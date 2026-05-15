import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Package, Users, MessageSquare, TrendingUp, ArrowUpRight, Clock } from 'lucide-react'
import api from '../../services/api'

export default function Dashboard() {
  const [stats, setStats] = useState({ orders: 0, products: 0, users: 0, inquiries: 0, revenue: 0 })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/orders').catch(() => ({ data: { orders: [] } })),
      api.get('/products/admin').catch(() => ({ data: { products: [] } })),
      api.get('/users').catch(() => ({ data: { users: [] } })),
      api.get('/inquiries').catch(() => ({ data: { inquiries: [] } })),
    ]).then(([orders, products, users, inquiries]) => {
      const o = orders.data.orders || []
      setStats({
        orders: o.length,
        products: products.data.products?.length || 0,
        users: users.data.users?.length || 0,
        inquiries: inquiries.data.inquiries?.length || 0,
        revenue: o.filter(x => x.paymentStatus === 'paid').reduce((s, x) => s + (x.totalPrice || 0), 0),
      })
      setRecentOrders(o.slice(0, 5))
    }).finally(() => setLoading(false))
  }, [])

  const STATUS_COLORS = {
    processing: 'bg-yellow-100 text-yellow-700',
    confirmed:  'bg-blue-100 text-blue-700',
    shipped:    'bg-purple-100 text-purple-700',
    delivered:  'bg-green-100 text-green-700',
    cancelled:  'bg-red-100 text-red-700',
  }

  const cards = [
    { label: 'Total Orders',   value: stats.orders,   Icon: ShoppingBag, color: 'bg-blue-500',   to: '/admin/orders' },
    { label: 'Total Products', value: stats.products,  Icon: Package,     color: 'bg-gold',       to: '/admin/products' },
    { label: 'Total Users',    value: stats.users,     Icon: Users,       color: 'bg-green-500',  to: '/admin/users' },
    { label: 'Inquiries',      value: stats.inquiries, Icon: MessageSquare,color: 'bg-purple-500',to: '/admin/inquiries' },
  ]

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-navy">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Revenue banner */}
      <div className="bg-navy-gradient bg-navy rounded-2xl p-6 mb-6 flex items-center justify-between overflow-hidden relative">
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="relative">
          <div className="text-cream/60 text-sm mb-1">Total Revenue (Paid Orders)</div>
          <div className="font-display text-3xl font-bold text-gold">₹{stats.revenue.toLocaleString()}</div>
        </div>
        <div className="relative w-14 h-14 bg-gold/20 rounded-xl flex items-center justify-center">
          <TrendingUp className="w-7 h-7 text-gold" />
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map(({ label, value, Icon, color, to }) => (
          <Link key={label} to={to} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${color} bg-opacity-10 rounded-xl flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-300" />
            </div>
            <div className="font-display text-2xl font-bold text-navy">{loading ? '—' : value}</div>
            <div className="text-gray-400 text-xs mt-1">{label}</div>
          </Link>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-display font-semibold text-navy">Recent Orders</h2>
          <Link to="/admin/orders" className="text-gold text-sm hover:underline">View all</Link>
        </div>
        {loading ? (
          <div className="p-6 space-y-3">{Array(4).fill(0).map((_, i) => <div key={i} className="skeleton h-10 rounded-xl" />)}</div>
        ) : recentOrders.length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-sm">No orders yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>{['Order ID', 'Customer', 'Amount', 'Status', 'Date'].map(h => (
                  <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map(o => (
                  <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-3 font-mono text-xs text-gray-400">#{o._id.slice(-8).toUpperCase()}</td>
                    <td className="px-6 py-3 font-medium text-navy">{o.user?.name || 'N/A'}</td>
                    <td className="px-6 py-3 font-semibold">₹{o.totalPrice?.toLocaleString()}</td>
                    <td className="px-6 py-3"><span className={`badge ${STATUS_COLORS[o.orderStatus] || 'bg-gray-100 text-gray-600'}`}>{o.orderStatus}</span></td>
                    <td className="px-6 py-3 text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
