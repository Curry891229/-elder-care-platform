import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Store } from 'lucide-react'
import { api } from '../api'
import ServiceCard from '../components/ServiceCard'

const categories = ['全部', '康养旅居', '家政服务', '保障保全', '康复辅具', '日用耗材', '健康监测', '保健食品', '综合服务']

export default function Services() {
  const [services, setServices] = useState([])
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (category) params.category = category
    api.getServices(params).then(r => {
      setServices(r.data); setLoading(false)
    })
  }, [category])

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <Heart className="w-8 h-8 text-accent-400" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">生活服务</h1>
              <p className="text-sm text-dark-400">一站式居家养老服务</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c === '全部' ? '' : c)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  (c === '全部' && !category) || category === c
                    ? 'bg-accent-500/20 text-accent-300 border border-accent-500/30'
                    : 'glass text-dark-300 hover:text-white border border-dark-700/50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1,2,3,4].map(i => (
                <div key={i} className="glass-card h-64 animate-pulse">
                  <div className="h-36 bg-dark-800 rounded-t-2xl" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-dark-800 rounded w-2/3" />
                    <div className="h-3 bg-dark-800 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
