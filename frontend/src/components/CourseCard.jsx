import { motion } from 'framer-motion'
import { BookOpen, Users, Clock, GraduationCap } from 'lucide-react'

const categoryColors = {
  '科技': 'from-blue-500/20 to-cyan-500/20',
  '健身': 'from-green-500/20 to-emerald-500/20',
  '艺术': 'from-purple-500/20 to-pink-500/20',
  '生活': 'from-orange-500/20 to-yellow-500/20',
  '健康': 'from-red-500/20 to-rose-500/20',
}

export default function CourseCard({ course, index = 0 }) {
  const bg = categoryColors[course.category] || 'from-primary-500/20 to-accent-500/20'
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card overflow-hidden group cursor-pointer"
    >
      <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${bg} flex items-center justify-center`}>
        <GraduationCap className="w-14 h-14 text-white/20 group-hover:scale-125 transition-transform duration-500" />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs rounded-full bg-dark-800/60 text-white border border-white/20 backdrop-blur-sm">{course.category}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold text-white mb-2 group-hover:text-primary-300 transition-colors line-clamp-1">{course.title}</h3>
        <p className="text-xs text-dark-400 mb-1">{course.instructor}</p>
        <p className="text-sm text-dark-400 line-clamp-2 mb-4">{course.description}</p>
        <div className="flex items-center justify-between text-xs text-dark-500">
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
          <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{course.lessons}课时</span>
          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{course.students.toLocaleString()}</span>
        </div>
      </div>
    </motion.div>
  )
}
