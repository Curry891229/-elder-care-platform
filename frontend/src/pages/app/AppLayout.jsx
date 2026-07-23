import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Home, Grid3X3, ShoppingCart, User, ArrowLeft } from 'lucide-react'

const tabs = [
  { path: '/app', label: '首页', icon: Home },
  { path: '/app/categories', label: '分类', icon: Grid3X3 },
  { path: '/app/cart', label: '购物车', icon: ShoppingCart },
  { path: '/app/profile', label: '我的', icon: User },
]

export default function AppLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const isMain = tabs.some(t => t.path === location.pathname)

  return (
    <div className="fixed inset-0 bg-dark-950 flex flex-col">
      {!isMain && (
        <header className="h-12 flex items-center gap-3 px-4 border-b border-dark-800 bg-dark-900/80 flex-shrink-0">
          <button onClick={() => navigate(-1)} className="text-primary-400">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-white text-sm font-medium">
            {location.pathname.includes('detail') ? '商品详情' :
             location.pathname.includes('checkout') ? '确认订单' :
             location.pathname.includes('orders') ? '我的订单' :
             location.pathname.includes('list') ? '商品列表' : ''}
          </span>
        </header>
      )}

      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>

      <nav className="h-14 flex-shrink-0 bg-dark-900 border-t border-dark-800 flex items-center justify-around px-2">
        {tabs.map(tab => {
          const active = tab.path === '/' ? location.pathname === '/app' : location.pathname.startsWith(tab.path)
          return (
            <button key={tab.path} onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center justify-center gap-0.5 px-4 py-1 rounded-lg transition-all ${
                active ? 'text-primary-400' : 'text-dark-500'
              }`}>
              <tab.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
