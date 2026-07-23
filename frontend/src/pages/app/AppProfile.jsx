import { useNavigate } from 'react-router-dom'
import { User, ChevronRight } from 'lucide-react'

const menus = [
  { icon: '📋', label: '我的订单', path: '/app/orders' },
  { icon: '❤️', label: '我的收藏', path: null },
  { icon: '🏠', label: '我的养老院', path: null },
  { icon: '📚', label: '我的课程', path: null },
  { icon: '📍', label: '收货地址', path: null },
  { icon: '💬', label: '联系客服', path: null },
  { icon: 'ℹ️', label: '关于我们', path: null },
]

export default function AppProfile() {
  const navigate = useNavigate()

  return (
    <div className="p-4 pb-6">
      <div className="flex flex-col items-center py-8">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center text-primary-400 text-3xl font-bold border-2 border-primary-500/40 mb-3">L</div>
        <h2 className="text-white text-lg font-bold">链老用户</h2>
        <p className="text-dark-400 text-xs mt-1">登录查看更多权益</p>
        <button className="mt-4 px-8 py-2.5 rounded-full bg-primary-500 text-white text-sm font-medium">登录 / 注册</button>
      </div>

      <div className="flex rounded-xl bg-dark-800/60 border border-dark-700/50 p-4 mb-4">
        {[{ v: '0', l: '收藏' }, { v: '0', l: '订单' }, { v: '0', l: '优惠券' }].map((s, i) => (
          <div key={i} className="flex-1 text-center">
            <div className="text-white text-lg font-black">{s.v}</div>
            <div className="text-dark-400 text-xs mt-0.5">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-dark-800/60 border border-dark-700/50 overflow-hidden">
        {menus.map((item, i) => (
          <button key={i} onClick={() => item.path && navigate(item.path)}
            className="w-full flex items-center justify-between px-4 py-3.5 border-b border-dark-700/50 last:border-0">
            <div className="flex items-center gap-3">
              <span className="text-lg">{item.icon}</span>
              <span className="text-white text-sm">{item.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-dark-500" />
          </button>
        ))}
      </div>
    </div>
  )
}
