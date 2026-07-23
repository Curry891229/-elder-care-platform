import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import { api } from '../../api'

export default function AppHome() {
  const navigate = useNavigate()
  const [services, setServices] = useState([])
  const [stats, setStats] = useState([])

  useEffect(() => {
    api.getServices({ limit: 4 }).then(r => setServices(r.data || []))
    api.getStats().then(r => setStats(r.data || []))
  }, [])

  const statMap = {}
  stats.forEach(s => { statMap[s.key] = s.value })

  const quickEntries = [
    { label: '生活服务', icon: '🛒', color: 'from-green-500/20 to-emerald-500/20', path: '/app/categories' },
    { label: '老年大学', icon: '📚', color: 'from-purple-500/20 to-pink-500/20', path: '/app/categories' },
    { label: '购物车', icon: '🛍️', color: 'from-orange-500/20 to-rose-500/20', path: '/app/cart' },
    { label: '我的订单', icon: '📋', color: 'from-blue-500/20 to-cyan-500/20', path: '/app/orders' },
  ]

  return (
    <div className="p-4 pb-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <p className="text-dark-400 text-xs">欢迎来到</p>
          <h1 className="text-xl font-bold text-white">
            <span className="gradient-text">链老</span>生活
          </h1>
        </div>
        <div className="w-9 h-9 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold border border-primary-500/30">L</div>
      </div>

      {/* Banner */}
      <div className="rounded-2xl p-5 bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20">
        <h2 className="text-lg font-bold text-white">一站式智慧养老</h2>
        <p className="text-dark-400 text-xs mt-1">找服务 · 买好物 · 学课程</p>
        <div className="flex gap-3 mt-4">
          {[{ k: 'nursing_homes', l: '养老院' }, { k: 'brands', l: '品牌' }, { k: 'articles', l: '资讯' }, { k: 'visits', l: '服务' }].map(s => (
            <div key={s.k} className="text-center flex-1">
              <div className="text-primary-400 font-black text-lg">{statMap[s.k] || '—'}</div>
              <div className="text-dark-500 text-[10px]">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Entry */}
      <div className="grid grid-cols-4 gap-3">
        {quickEntries.map((q, i) => (
          <motion.button key={i} whileTap={{ scale: 0.95 }} onClick={() => navigate(q.path)}
            className={`rounded-2xl p-4 bg-gradient-to-br ${q.color} border border-white/10 flex flex-col items-center gap-2`}>
            <span className="text-2xl">{q.icon}</span>
            <span className="text-white text-xs font-medium">{q.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Recommended Services */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-bold text-base">推荐服务</h3>
          <button onClick={() => navigate('/app/categories')} className="text-primary-400 text-xs flex items-center gap-0.5">更多 <ArrowRight className="w-3 h-3" /></button>
        </div>
        <div className="space-y-3">
          {services.map((item, i) => (
            <motion.div key={i} whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/app/product-detail`, { state: { item: { ...item, type: 'service' } } })}
              className="flex items-center gap-3 p-3 rounded-xl bg-dark-800/60 border border-dark-700/50">
              <div className="w-14 h-14 rounded-xl bg-dark-700 flex items-center justify-center text-2xl flex-shrink-0">🏪</div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-medium truncate">{item.name}</div>
                <div className="text-dark-400 text-xs mt-0.5">{item.provider || '链老生活'}</div>
                <div className="text-accent-400 text-sm font-bold mt-1">{item.price}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-dark-500 flex-shrink-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
