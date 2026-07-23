import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Eye, EyeOff, LogIn } from 'lucide-react'
import { adminApi } from '../../api/admin'

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await adminApi.login(username, password)
      if (res.token) {
        localStorage.setItem('admin_token', res.token)
        navigate('/admin')
      } else {
        setError(res.error || '登录失败')
      }
    } catch (e) {
      setError('网络错误')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full blur-[100px]" />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-md px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-primary-400" />
            <span className="text-2xl font-bold"><span className="gradient-text">链老</span><span className="text-white">管理平台</span></span>
          </div>
          <p className="text-dark-400 text-sm">登录以管理养老服务平台</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-dark-700/50 space-y-5">
          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>
          )}

          <div>
            <label className="block text-sm text-dark-300 mb-2">用户名</label>
            <input value={username} onChange={e => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50 transition-all"
              placeholder="admin" />
          </div>

          <div>
            <label className="block text-sm text-dark-300 mb-2">密码</label>
            <div className="relative">
              <input type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50 transition-all pr-10"
                placeholder="admin123" />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-white">
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2">
            {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <LogIn className="w-4 h-4" />}
            {loading ? '登录中...' : '登录'}
          </button>

          <p className="text-center text-xs text-dark-500">默认账号: admin / admin123</p>
        </form>
      </motion.div>
    </div>
  )
}
