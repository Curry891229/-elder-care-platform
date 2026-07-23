import { motion } from 'framer-motion'
import { Tag, Store } from 'lucide-react'

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card overflow-hidden group cursor-pointer"
    >
      <div className="relative h-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/15 to-primary-500/15 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
          <Store className="w-12 h-12 text-white/15" />
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs rounded-full bg-accent-500/20 text-accent-300 border border-accent-500/30">
            {service.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent-300 transition-colors">{service.name}</h3>
        <p className="text-sm text-dark-400 line-clamp-2 mb-4">{service.description}</p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-dark-500">
            <Store className="w-3.5 h-3.5" />
            {service.provider}
          </span>
          <span className="flex items-center gap-1 text-accent-400 font-semibold text-sm">
            <Tag className="w-3.5 h-3.5" />
            {service.price}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
