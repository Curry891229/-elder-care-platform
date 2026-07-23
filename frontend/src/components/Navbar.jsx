import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles, ChevronDown } from 'lucide-react'

const navItems = [
  { path: '/', label: '首页' },
  { path: '/nursing-homes', label: '找养老院' },
  { path: '/articles', label: '养老资讯' },
  { path: '/university', label: '老年大学' },
  { path: '/services', label: '生活服务' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => setScrolled(window.scrollY > 20))
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-dark-900/50' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Sparkles className="w-7 h-7 text-primary-400" />
              <div className="absolute inset-0 bg-primary-400/20 blur-xl group-hover:blur-2xl transition-all rounded-full" />
            </div>
            <span className="text-xl font-bold">
              <span className="gradient-text">链老</span>
              <span className="text-white/80">生活</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                    : 'text-dark-300 hover:text-white hover:bg-dark-700/50'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="ml-4 flex items-center gap-3">
              <button className="text-sm text-dark-300 hover:text-white transition-colors">登录</button>
              <button className="glow-btn px-5 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm rounded-xl font-medium transition-all">
                免费注册
              </button>
            </div>
          </div>

          <button className="md:hidden p-2 text-white" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-dark-700/50"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm transition-all ${
                    location.pathname === item.path
                      ? 'bg-primary-500/20 text-primary-300'
                      : 'text-dark-300 hover:text-white hover:bg-dark-700/50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 flex gap-3">
                <button className="flex-1 py-2.5 text-sm rounded-xl border border-dark-600 text-dark-300">登录</button>
                <button className="flex-1 py-2.5 text-sm rounded-xl bg-primary-500 text-white font-medium">注册</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
