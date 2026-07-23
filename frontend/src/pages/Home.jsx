import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, GraduationCap, Home as HomeIcon, Heart, ChevronRight, BookOpen } from 'lucide-react'
import { api } from '../api'
import HeroSection from '../components/HeroSection'
import StatsSection from '../components/StatsSection'
import NursingHomeCard from '../components/NursingHomeCard'
import ArticleCard from '../components/ArticleCard'
import ServiceCard from '../components/ServiceCard'
import CourseCard from '../components/CourseCard'

const features = [
  { icon: Sparkles, label: '找养老院', desc: '全国29000+养老机构信息', color: 'from-primary-500/20 to-indigo-500/20', path: '/nursing-homes' },
  { icon: BookOpen, label: '养老资讯', desc: '一手养老行业信息', color: 'from-accent-500/20 to-emerald-500/20', path: '/articles' },
  { icon: GraduationCap, label: '老年大学', desc: '全类目在线课程学习', color: 'from-purple-500/20 to-pink-500/20', path: '/university' },
  { icon: Heart, label: '生活服务', desc: '一站式居家养老服务', color: 'from-orange-500/20 to-rose-500/20', path: '/services' },
  { icon: HomeIcon, label: '居家养老', desc: '足不出户享专业照护', color: 'from-cyan-500/20 to-blue-500/20', path: '#' },
  { icon: Sparkles, label: '睡眠健康', desc: '科学化睡眠健康干预', color: 'from-violet-500/20 to-purple-500/20', path: '#' },
]

export default function Home() {
  const [homes, setHomes] = useState([])
  const [articles, setArticles] = useState([])
  const [services, setServices] = useState([])
  const [courses, setCourses] = useState([])

  useEffect(() => {
    api.getNursingHomes({ limit: 6 }).then(r => setHomes(r.data))
    api.getArticles({ limit: 6 }).then(r => setArticles(r.data))
    api.getServices().then(r => setServices(r.data.slice(0, 4)))
    api.getCourses().then(r => setCourses(r.data.slice(0, 4)))
  }, [])

  return (
    <div>
      <HeroSection />
      <StatsSection />

      {/* 快捷入口 */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {features.map((f, i) => (
              <Link key={f.label} to={f.path}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="glass-card p-6 text-center group"
                >
                  <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <f.icon className="w-7 h-7 text-white/80" />
                  </div>
                  <h3 className="text-white font-semibold mb-1">{f.label}</h3>
                  <p className="text-xs text-dark-400">{f.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 养老院精选 */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">养老院精选</h2>
              <p className="text-dark-400 text-sm">全国优质养老机构推荐</p>
            </div>
            <Link to="/nursing-homes" className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors">
              查看更多 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {homes.map((home, i) => <NursingHomeCard key={home.id} home={home} index={i} />)}
          </div>
        </div>
      </section>

      {/* 老年大学 */}
      <section className="relative py-20 bg-dark-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">老年大学</h2>
              <p className="text-dark-400 text-sm">全类目在线课程，活到老学到老</p>
            </div>
            <Link to="/university" className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors">
              查看更多 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
          </div>
        </div>
      </section>

      {/* 生活服务 */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">生活服务</h2>
              <p className="text-dark-400 text-sm">一站式居家养老服务</p>
            </div>
            <Link to="/services" className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors">
              查看更多 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
          </div>
        </div>
      </section>

      {/* 资讯 */}
      <section className="relative py-20 bg-dark-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">养老资讯</h2>
              <p className="text-dark-400 text-sm">一手养老行业信息</p>
            </div>
            <Link to="/articles" className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors">
              查看更多 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a, i) => <ArticleCard key={a.id} article={a} index={i} />)}
          </div>
        </div>
      </section>

      {/* 品牌展示 */}
      <BrandsSection />

      {/* CTA */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-accent-500/5" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-10 md:p-14 border border-primary-500/20">
            <Sparkles className="w-12 h-12 text-primary-400 mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">立即注册，享优质养老服务</h2>
            <p className="text-dark-400 mb-8 max-w-lg mx-auto">找养老院、老年大学、健康管理、居家养老等多款产品及服务，开启您的零门槛云养老之旅！</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-3.5 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-medium transition-all glow-btn">
                免费注册
              </button>
              <button className="px-8 py-3.5 glass border border-dark-600 hover:border-primary-500/50 text-white rounded-xl font-medium transition-all">
                了解更多
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

function BrandsSection() {
  const [brands, setBrands] = useState([])
  useEffect(() => { api.getBrands().then(r => setBrands(r.data)) }, [])
  return (
    <section className="relative py-20">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">合作品牌</h2>
        <p className="text-dark-400 text-sm mb-10">品质保障，让你尽享数字化养老</p>
        <div className="flex flex-wrap justify-center gap-6">
          {brands.map((b, i) => (
            <motion.div
              key={b.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card px-6 py-4 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-primary-400 font-bold text-sm">
                {b.name[0]}
              </div>
              <div className="text-left">
                <div className="text-sm text-white font-medium">{b.name}</div>
                <div className="text-xs text-dark-400">{b.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
