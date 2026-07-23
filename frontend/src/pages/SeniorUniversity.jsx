import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, BookOpen } from 'lucide-react'
import { api } from '../api'
import CourseCard from '../components/CourseCard'

const categories = ['全部', '科技', '健身', '艺术', '生活', '健康']

export default function SeniorUniversity() {
  const [courses, setCourses] = useState([])
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (category) params.category = category
    api.getCourses(params).then(r => {
      setCourses(r.data); setLoading(false)
    })
  }, [category])

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-purple-400" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">老年大学</h1>
              <p className="text-sm text-dark-400">全类目在线课程，活到老学到老</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c === '全部' ? '' : c)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  (c === '全部' && !category) || category === c
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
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
          ) : courses.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-dark-600 mx-auto mb-4" />
              <p className="text-dark-400">暂无课程</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {courses.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
