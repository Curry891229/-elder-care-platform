import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { api } from '../api'
import CountUp from './CountUp'

export default function StatsSection() {
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getStats().then(res => { setStats(res.data); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const items = [
    { value: '29000', label: '累计入驻养老院', suffix: '+' },
    { value: '290', label: '平台累计品牌', suffix: '+' },
    { value: '29000', label: '累计发布资讯', suffix: '+' },
    { value: '99', label: '累计服务人次', suffix: '万+' },
  ]

  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-dark-950" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-8 md:p-12 border border-dark-700/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {items.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-black gradient-text mb-2">
                  <CountUp end={parseInt(item.value)} suffix={item.suffix} />
                </div>
                <div className="text-sm text-dark-400">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
