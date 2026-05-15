import { useState } from 'react'
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, Tag, ShoppingBag, FileText, MessageSquare, Briefcase, Users, Menu, X, LogOut, ChevronRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const NAV = [
  { to: '/admin',            label: 'Dashboard',   Icon: LayoutDashboard, end: true },
  { to: '/admin/products',   label: 'Products',    Icon: Package },
  { to: '/admin/categories', label: 'Categories',  Icon: Tag },
  { to: '/admin/orders',     label: 'Orders',      Icon: ShoppingBag },
  { to: '/admin/blogs',      label: 'Blogs',       Icon: FileText },
  { to: '/admin/inquiries',  label: 'Inquiries',   Icon: MessageSquare },
  { to: '/admin/careers',    label: 'Careers',     Icon: Briefcase },
  { to: '/admin/users',      label: 'Users',       Icon: Users },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-60' : 'w-16'} bg-navy flex-shrink-0 flex flex-col transition-all duration-300`}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-white/10">
          <div className="w-8 h-8 bg-gold-gradient rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-navy font-display font-bold text-sm">T</span>
          </div>
          {sidebarOpen && <div className="ml-3 overflow-hidden"><div className="font-display font-bold text-sm text-cream whitespace-nowrap">Taasa Admin</div><div className="text-xs text-cream/40">Management Panel</div></div>}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 space-y-0.5 overflow-y-auto">
          {NAV.map(({ to, label, Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors mx-2 rounded-xl ${isActive ? 'bg-gold/20 text-gold' : 'text-cream/60 hover:text-cream hover:bg-white/5'}`}>
              <Icon className="w-4.5 h-4.5 flex-shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom: user + logout */}
        <div className="border-t border-white/10 p-3">
          {sidebarOpen && (
            <div className="flex items-center gap-2 px-2 py-2 mb-2">
              <div className="w-7 h-7 bg-gold-gradient rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-navy text-xs font-bold">{user?.name?.[0]}</span>
              </div>
              <div className="min-w-0"><div className="text-cream text-xs font-medium truncate">{user?.name}</div><div className="text-cream/40 text-xs">Admin</div></div>
            </div>
          )}
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-2 py-2 text-cream/50 hover:text-red-400 hover:bg-red-500/10 rounded-xl text-sm transition-colors">
            <LogOut className="w-4 h-4 flex-shrink-0" />{sidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 gap-4">
          <button onClick={() => setSidebarOpen(v => !v)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            {sidebarOpen ? <X className="w-4.5 h-4.5 text-gray-500" /> : <Menu className="w-4.5 h-4.5 text-gray-500" />}
          </button>
          <div className="flex-1" />
          <Link to="/" target="_blank" className="text-sm text-gray-400 hover:text-gold transition-colors flex items-center gap-1">
            View Site <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
