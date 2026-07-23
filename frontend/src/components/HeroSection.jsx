import { motion } from 'framer-motion'
import { Search, ArrowRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function HeroSection() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 tech-grid" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 via-transparent to-dark-950" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center pt-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-primary-300 mb-8 border border-primary-500/20">
            <Sparkles className="w-4 h-4" />
            一站式智慧养老服务平台
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
        >
          <span className="gradient-text">智慧养老</span>
          <br />
          <span className="text-white">开启品质晚年生活</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          找养老院、上学、购物、健康管理 — 一站式养老服务平台，让每一位长者的晚年生活更美好
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-xl mx-auto"
        >
          <div className="glass rounded-2xl p-2 flex items-center gap-2 border border-dark-700/50 focus-within:border-primary-500/50 transition-all">
            <Search className="w-5 h-5 text-dark-400 ml-3 flex-shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && navigate(`/nursing-homes?city=${search}`)}
              placeholder="搜索城市、养老院名称..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-dark-500 text-sm py-3"
            />
            <button
              onClick={() => navigate(`/nursing-homes?city=${search}`)}
              className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-medium transition-all flex items-center gap-2"
            >
              搜索 <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-dark-500"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
            29000+ 养老院
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
            290+ 养老品牌
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
            99万+ 服务人次
          </span>
        </motion.div>
      </div>
    </section>
  )
}
