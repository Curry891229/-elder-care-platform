import { motion } from 'framer-motion'
import { MapPin, BedDouble, Star, DollarSign, Building2 } from 'lucide-react'

export default function NursingHomeCard({ home, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card overflow-hidden group cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
          <Building2 className="w-16 h-16 text-white/20" />
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs rounded-full bg-primary-500/80 text-white font-medium backdrop-blur-sm">
            {home.type}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-dark-900/60 backdrop-blur-sm text-xs text-white">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          {home.rating}
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-900/80 to-transparent h-20" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-3 line-clamp-1 group-hover:text-primary-300 transition-colors">{home.name}</h3>
        <div className="space-y-2 text-sm text-dark-400">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary-400" />
            <span>{home.city} {home.district}</span>
          </div>
          <div className="flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-accent-400" />
            <span>{home.beds} 床位</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 font-medium">{home.price_range}</span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {home.features?.split(',').slice(0, 3).map(f => (
            <span key={f} className="px-2.5 py-1 text-xs rounded-lg bg-primary-500/10 text-primary-300 border border-primary-500/20">{f}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
