import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, FileText, Heart, GraduationCap, Users, TrendingUp, Award, Activity } from 'lucide-react'
import { api } from '../../api'

const statCards = [
  { key: 'nursing_homes', icon: Building2, color: 'from-primary-500/20 to-indigo-500/20', textColor: 'text-primary-400' },
  { key: 'articles', icon: FileText, color: 'from-accent-500/20 to-emerald-500/20', textColor: 'text-accent-400' },
  { key: 'visits', icon: Users, color: 'from-purple-500/20 to-pink-500/20', textColor: 'text-purple-400' },
  { key: 'brands', icon: Award, color: 'from-orange-500/20 to-rose-500/20', textColor: 'text-orange-400' },
]

export default function AdminDashboard() {
  const [stats, setStats] = useState([])
  const [recentArticles, setRecentArticles] = useState([])
  const [recentHomes, setRecentHomes] = useState([])

  useEffect(() => {
    api.getStats().then(r => setStats(r.data))
    api.getArticles({ limit: 5 }).then(r => setRecentArticles(r.data))
    api.getNursingHomes({ limit: 5 }).then(r => setRecentHomes(r.data))
  }, [])

  const statMap = {}
  stats.forEach(s => { statMap[s.key] = s })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">仪表盘</h1>
        <p className="text-dark-400 text-sm mt-1">欢迎回来，这是平台的运营概况</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card, i) => {
          const s = statMap[card.key]
          return (
            <motion.div key={card.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                  <card.icon className={`w-6 h-6 ${card.textColor}`} />
                </div>
                <TrendingUp className="w-5 h-5 text-accent-400" />
              </div>
              <div className="text-2xl font-black text-white">{s?.value || '—'}</div>
              <div className="text-sm text-dark-400 mt-1">{s?.label || card.key}</div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary-400" /> 最新资讯
          </h2>
          <div className="space-y-3">
            {recentArticles.map((a, i) => (
              <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-all">
                <span className="w-6 h-6 rounded-lg bg-primary-500/20 text-primary-400 text-xs flex items-center justify-center font-medium">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{a.title}</div>
                  <div className="text-xs text-dark-500 mt-0.5">{a.category} · {a.published_at?.split(' ')[0]} · {a.views}阅读</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-accent-400" /> 最新养老院
          </h2>
          <div className="space-y-3">
            {recentHomes.map((h, i) => (
              <div key={h.id} className="flex items-center gap-3 p-3 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-all">
                <span className="w-6 h-6 rounded-lg bg-accent-500/20 text-accent-400 text-xs flex items-center justify-center font-medium">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{h.name}</div>
                  <div className="text-xs text-dark-500 mt-0.5">{h.city} · {h.type} · {h.price_range}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
