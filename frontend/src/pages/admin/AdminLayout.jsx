import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Building2, FileText, Heart, GraduationCap,
  Award, Upload, LogOut, Menu, X, Sparkles, ChevronLeft
} from 'lucide-react'

const sidebarItems = [
  { path: '/admin', label: '仪表盘', icon: LayoutDashboard, exact: true },
  { path: '/admin/nursing-homes', label: '养老院管理', icon: Building2 },
  { path: '/admin/articles', label: '资讯管理', icon: FileText },
  { path: '/admin/services', label: '服务管理', icon: Heart },
  { path: '/admin/courses', label: '课程管理', icon: GraduationCap },
  { path: '/admin/brands', label: '品牌管理', icon: Award },
  { path: '/admin/upload', label: '文件上传', icon: Upload },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (item) => {
    if (item.exact) return location.pathname === item.path
    return location.pathname.startsWith(item.path)
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 flex flex-col bg-dark-900/80 backdrop-blur-xl border-r border-dark-800 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0 lg:w-16'} overflow-hidden`}>
        <div className={`flex items-center gap-2 h-16 px-4 border-b border-dark-800 ${sidebarOpen ? '' : 'lg:justify-center'}`}>
          <Sparkles className="w-6 h-6 text-primary-400 flex-shrink-0" />
          {sidebarOpen && <span className="text-lg font-bold gradient-text whitespace-nowrap">管理平台</span>}
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {sidebarItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${sidebarOpen ? '' : 'lg:justify-center'} ${
                isActive(item)
                  ? 'bg-primary-500/20 text-primary-300 border border-primary-500/20'
                  : 'text-dark-400 hover:text-white hover:bg-dark-800/50'
              }`}
              title={item.label}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className={`p-3 border-t border-dark-800 ${sidebarOpen ? '' : 'lg:flex lg:justify-center'}`}>
          <button onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span>退出登录</span>}
          </button>
        </div>

        <button onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full bg-dark-800 border border-dark-700 items-center justify-center text-dark-400 hover:text-white transition-all">
          <ChevronLeft className={`w-3.5 h-3.5 transition-transform ${sidebarOpen ? '' : 'rotate-180'}`} />
        </button>
      </aside>

      {/* Mobile overlay */}
      {!sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-dark-950/50" onClick={() => setSidebarOpen(true)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 glass border-b border-dark-800/50 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-20">
          <button className="lg:hidden p-2 text-dark-400 hover:text-white" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <span className="text-sm text-dark-400">管理员</span>
            <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-medium">A</div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
