import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { api } from '../../api'

const catIcons = {
  '康养旅居': '✈️', '家政服务': '🧹', '保障保全': '🛡️', '康复辅具': '🦯',
  '日用耗材': '📦', '健康监测': '❤️', '保健食品': '🥗', '综合服务': '🏪',
  '科技': '💻', '健身': '💪', '艺术': '🎨', '生活': '🌿', '健康': '🏥',
}

const catColors = {
  '康养旅居': 'from-blue-500/20 to-cyan-500/20',
  '家政服务': 'from-green-500/20 to-emerald-500/20',
  '保障保全': 'from-red-500/20 to-rose-500/20',
  '康复辅具': 'from-orange-500/20 to-amber-500/20',
  '日用耗材': 'from-yellow-500/20 to-amber-500/20',
  '健康监测': 'from-pink-500/20 to-rose-500/20',
  '保健食品': 'from-lime-500/20 to-green-500/20',
  '综合服务': 'from-gray-500/20 to-slate-500/20',
  '科技': 'from-cyan-500/20 to-blue-500/20',
  '健身': 'from-green-500/20 to-teal-500/20',
  '艺术': 'from-purple-500/20 to-pink-500/20',
  '生活': 'from-orange-500/20 to-yellow-500/20',
  '健康': 'from-red-500/20 to-rose-500/20',
}

export default function AppCategories() {
  const navigate = useNavigate()
  const [serviceCats, setServiceCats] = useState([])
  const [courseCats, setCourseCats] = useState([])

  useEffect(() => {
    api.getCategories().then(r => {
      if (r.data) { setServiceCats(r.data.service || []); setCourseCats(r.data.course || []) }
    })
  }, [])

  const goList = (type, category) => navigate('/app/product-list', { state: { type, category } })

  return (
    <div className="p-4 pb-6">
      <h1 className="text-lg font-bold text-white mb-4">全部分类</h1>

      <h2 className="text-sm font-semibold text-dark-300 mb-3">生活服务</h2>
      <div className="grid grid-cols-4 gap-3 mb-6">
        {serviceCats.map((cat, i) => (
          <motion.button key={i} whileTap={{ scale: 0.93 }} onClick={() => goList('service', cat)}
            className={`rounded-2xl p-3 bg-gradient-to-br ${catColors[cat] || 'from-dark-700 to-dark-800'} border border-white/5 flex flex-col items-center gap-1.5`}>
            <span className="text-2xl">{catIcons[cat] || '🏪'}</span>
            <span className="text-white text-[11px] font-medium text-center leading-tight">{cat}</span>
          </motion.button>
        ))}
      </div>

      <h2 className="text-sm font-semibold text-dark-300 mb-3">老年大学</h2>
      <div className="grid grid-cols-4 gap-3">
        {courseCats.map((cat, i) => (
          <motion.button key={i} whileTap={{ scale: 0.93 }} onClick={() => goList('course', cat)}
            className={`rounded-2xl p-3 bg-gradient-to-br ${catColors[cat] || 'from-dark-700 to-dark-800'} border border-white/5 flex flex-col items-center gap-1.5`}>
            <span className="text-2xl">{catIcons[cat] || '📚'}</span>
            <span className="text-white text-[11px] font-medium text-center leading-tight">{cat}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
