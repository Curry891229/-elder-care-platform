import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { Search, Filter, SlidersHorizontal, Building2 } from 'lucide-react'
import { api } from '../api'
import NursingHomeCard from '../components/NursingHomeCard'

const types = ['全部', '综合性养老机构', '养老社区CCRC', '老年公寓']
const cities = ['全部', '北京', '上海', '广州', '深圳', '成都', '杭州', '厦门', '常州']

export default function NursingHomes() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [homes, setHomes] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [city, setCity] = useState(searchParams.get('city') || '')
  const [type, setType] = useState('')

  useEffect(() => {
    setLoading(true)
    const params = { page, limit: 12 }
    if (city && city !== '全部') params.city = city
    if (type && type !== '全部') params.type = type
    api.getNursingHomes(params).then(r => {
      setHomes(r.data); setTotal(r.total); setLoading(false)
    })
  }, [page, city, type])

  const totalPages = Math.ceil(total / 12)

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <Building2 className="w-8 h-8 text-primary-400" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">找养老院</h1>
              <p className="text-sm text-dark-400">全国优质养老机构一键查询</p>
            </div>
          </div>

          {/* 筛选 */}
          <div className="glass rounded-2xl p-4 md:p-6 mb-8 border border-dark-700/50">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-800/80 border border-dark-700 focus-within:border-primary-500/50 transition-all">
                <Search className="w-4 h-4 text-dark-400" />
                <input
                  value={city}
                  onChange={e => { setCity(e.target.value); setPage(1) }}
                  placeholder="搜索城市名称..."
                  className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder:text-dark-500"
                />
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-dark-400" />
                  <select
                    value={type}
                    onChange={e => { setType(e.target.value); setPage(1) }}
                    className="bg-dark-800 border border-dark-700 text-white text-sm rounded-xl px-4 py-2.5 outline-none focus:border-primary-500/50"
                  >
                    {types.map(t => <option key={t} value={t === '全部' ? '' : t}>{t}</option>)}
                  </select>
                </div>
                <span className="text-xs text-dark-500 whitespace-nowrap">共 {total} 家</span>
              </div>
            </div>
          </div>

          {/* 结果 */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="glass-card h-80 animate-pulse">
                  <div className="h-48 bg-dark-800 rounded-t-2xl" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-dark-800 rounded w-3/4" />
                    <div className="h-3 bg-dark-800 rounded w-1/2" />
                    <div className="h-3 bg-dark-800 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : homes.length === 0 ? (
            <div className="text-center py-20">
              <Building2 className="w-16 h-16 text-dark-600 mx-auto mb-4" />
              <p className="text-dark-400">未找到符合条件的养老院</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {homes.map((home, i) => <NursingHomeCard key={home.id} home={home} index={i} />)}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 rounded-xl glass text-sm text-dark-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    上一页
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                        p === page ? 'bg-primary-500 text-white' : 'glass text-dark-300 hover:text-white'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-4 py-2 rounded-xl glass text-sm text-dark-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    下一页
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}
