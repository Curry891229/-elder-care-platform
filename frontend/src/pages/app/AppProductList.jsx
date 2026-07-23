import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { api } from '../../api'

export default function AppProductList() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { type = 'service', category } = state || {}
  const [items, setItems] = useState([])
  const [cat, setCat] = useState(category || '')

  const cats = type === 'course'
    ? ['全部', '科技', '健身', '艺术', '生活', '健康']
    : ['全部', '康养旅居', '家政服务', '保障保全', '康复辅具', '日用耗材', '健康监测', '保健食品', '综合服务']

  useEffect(() => {
    api.getProducts({ type, ...(cat ? { category: cat } : {}), limit: 50 }).then(r => setItems(r.data || []))
  }, [type, cat])

  return (
    <div className="p-4 pb-6">
      <div className="flex gap-2 overflow-x-auto pb-3 mb-3 scrollbar-hide">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c === '全部' ? '' : c)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              (c === '全部' && !cat) || cat === c
                ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                : 'bg-dark-800 text-dark-400 border border-dark-700'
            }`}>
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {items.map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
            onClick={() => navigate('/app/product-detail', { state: { item: { ...item, type } } })}
            className="flex items-center gap-3 p-3 rounded-xl bg-dark-800/60 border border-dark-700/50 active:scale-[0.98] transition-transform cursor-pointer">
            <div className="w-16 h-16 rounded-xl bg-dark-700 flex items-center justify-center text-2xl flex-shrink-0">
              {type === 'course' ? '📚' : '🏪'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium truncate">{item.name}</div>
              <div className="text-dark-400 text-xs mt-0.5">{item.seller || item.provider || '链老生活'}</div>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-accent-400 text-sm font-bold">{item.price || '免费'}</span>
                {item.sales ? <span className="text-dark-500 text-xs">已售 {item.sales}</span> : null}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-dark-500 flex-shrink-0" />
          </motion.div>
        ))}
        {items.length === 0 && <p className="text-center text-dark-500 text-sm py-10">暂无内容</p>}
      </div>
    </div>
  )
}
