import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, BookOpen } from 'lucide-react'
import { api } from '../api'
import ArticleCard from '../components/ArticleCard'

const categories = ['全部', '产业观察', '养老讯息', '政策法规', '养老百科', '健康情感']

export default function Articles() {
  const [articles, setArticles] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const params = { page, limit: 12 }
    if (category) params.category = category
    api.getArticles(params).then(r => {
      setArticles(r.data); setTotal(r.total); setLoading(false)
    })
  }, [page, category])

  const totalPages = Math.ceil(total / 12)

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <FileText className="w-8 h-8 text-primary-400" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">养老资讯</h1>
              <p className="text-sm text-dark-400">一手养老行业信息，专业的产业分析</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => { setCategory(c === '全部' ? '' : c); setPage(1) }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  (c === '全部' && !category) || category === c
                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                    : 'glass text-dark-300 hover:text-white border border-dark-700/50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="glass-card h-72 animate-pulse">
                  <div className="h-44 bg-dark-800 rounded-t-2xl" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-dark-800 rounded w-3/4" />
                    <div className="h-3 bg-dark-800 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-dark-600 mx-auto mb-4" />
              <p className="text-dark-400">暂无资讯</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {articles.map((a, i) => <ArticleCard key={a.id} article={a} index={i} />)}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                    className="px-4 py-2 rounded-xl glass text-sm text-dark-300 hover:text-white disabled:opacity-40 transition-all">上一页</button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <button key={p} onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${p === page ? 'bg-primary-500 text-white' : 'glass text-dark-300 hover:text-white'}`}>{p}</button>
                  ))}
                  <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                    className="px-4 py-2 rounded-xl glass text-sm text-dark-300 hover:text-white disabled:opacity-40 transition-all">下一页</button>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}
