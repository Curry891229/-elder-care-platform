import { motion } from 'framer-motion'
import { Calendar, Eye, FileText } from 'lucide-react'

export default function ArticleCard({ article, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card overflow-hidden group cursor-pointer"
    >
      <div className="relative h-44 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/15 to-accent-500/15 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
          <FileText className="w-14 h-14 text-white/15" />
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs rounded-full bg-dark-800/80 text-dark-300 backdrop-blur-sm border border-dark-600/50">
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold text-white mb-2 line-clamp-2 group-hover:text-primary-300 transition-colors leading-snug">{article.title}</h3>
        <p className="text-sm text-dark-400 line-clamp-2 mb-4 leading-relaxed">{article.summary}</p>
        <div className="flex items-center justify-between text-xs text-dark-500">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {article.published_at?.split(' ')[0]}
          </span>
          <span className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" />
            {article.views} 阅读
          </span>
        </div>
      </div>
    </motion.div>
  )
}
