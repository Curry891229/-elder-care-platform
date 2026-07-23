import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react'
import { adminApi } from '../../api/admin'

const defaultForm = { title: '', summary: '', content: '', category: '产业观察', author: '管理员', cover_image: '' }
const categories = ['产业观察', '养老讯息', '政策法规', '养老百科', '健康情感', '养老保险']

export default function ArticleManage() {
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(defaultForm)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    const res = await adminApi.getArticles({ page, limit: 10, ...(search ? { category: search } : {}) })
    setItems(res.data); setTotal(res.total); setLoading(false)
  }
  useEffect(() => { load() }, [page, search])

  const handleSubmit = async () => {
    if (editing) { await adminApi.updateArticle(editing, form) }
    else { await adminApi.createArticle(form) }
    setShowForm(false); setEditing(null); setForm(defaultForm); load()
  }
  const handleEdit = (item) => { setForm(item); setEditing(item.id); setShowForm(true) }
  const handleDelete = async (id) => { if (confirm('确定删除？')) { await adminApi.deleteArticle(id); load() } }

  const totalPages = Math.ceil(total / 10)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white">资讯管理</h1><p className="text-sm text-dark-400 mt-1">共 {total} 条记录</p></div>
        <button onClick={() => { setForm(defaultForm); setEditing(null); setShowForm(true) }}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-medium transition-all">
          <Plus className="w-4 h-4" /> 新增资讯
        </button>
      </div>

      <div className="glass rounded-2xl border border-dark-700/50 overflow-hidden">
        <div className="p-4 border-b border-dark-700/50 flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-800 border border-dark-700">
            <Search className="w-4 h-4 text-dark-400" />
            <select value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} className="bg-transparent border-none outline-none text-sm text-white">
              <option value="">全部分类</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {search && <X className="w-4 h-4 text-dark-400 cursor-pointer" onClick={() => setSearch('')} />}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-dark-800/50">
              <tr><th className="text-left px-4 py-3 text-dark-400 font-medium">标题</th><th className="text-left px-4 py-3 text-dark-400 font-medium">分类</th><th className="text-left px-4 py-3 text-dark-400 font-medium">作者</th><th className="text-left px-4 py-3 text-dark-400 font-medium">日期</th><th className="text-left px-4 py-3 text-dark-400 font-medium">阅读</th><th className="text-right px-4 py-3 text-dark-400 font-medium">操作</th></tr>
            </thead>
            <tbody className="divide-y divide-dark-800">
              {loading ? (
                <tr><td colSpan={6} className="text-center py-12 text-dark-500">加载中...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-dark-500">暂无数据</td></tr>
              ) : items.map(item => (
                <tr key={item.id} className="hover:bg-dark-800/30 transition-colors">
                  <td className="px-4 py-3 text-white font-medium max-w-xs truncate">{item.title}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded text-xs bg-accent-500/10 text-accent-300">{item.category}</span></td>
                  <td className="px-4 py-3 text-dark-300">{item.author}</td>
                  <td className="px-4 py-3 text-dark-400 text-xs">{item.published_at?.split(' ')[0]}</td>
                  <td className="px-4 py-3 text-dark-400">{item.views}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(item)} className="p-1.5 text-dark-400 hover:text-primary-400"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-1.5 text-dark-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="p-4 border-t border-dark-700/50 flex items-center justify-center gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 rounded-lg text-xs bg-dark-800 text-dark-300 disabled:opacity-40">上一页</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-xs font-medium ${p === page ? 'bg-primary-500 text-white' : 'bg-dark-800 text-dark-300'}`}>{p}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1.5 rounded-lg text-xs bg-dark-800 text-dark-300 disabled:opacity-40">下一页</button>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="glass rounded-2xl border border-dark-700/50 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-dark-700/50">
              <h2 className="text-lg font-bold text-white">{editing ? '编辑资讯' : '新增资讯'}</h2>
              <button onClick={() => setShowForm(false)} className="p-1 text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div><label className="block text-xs text-dark-400 mb-1.5">标题 *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs text-dark-400 mb-1.5">分类</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50">
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">作者</label><input value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
              </div>
              <div><label className="block text-xs text-dark-400 mb-1.5">摘要</label><textarea value={form.summary} onChange={e => setForm({ ...form, summary: e.target.value })} rows={2} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50 resize-none" /></div>
              <div><label className="block text-xs text-dark-400 mb-1.5">内容</label><textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={6} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50 resize-none font-mono text-xs" /></div>
              <div><label className="block text-xs text-dark-400 mb-1.5">封面图URL</label><input value={form.cover_image} onChange={e => setForm({ ...form, cover_image: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t border-dark-700/50">
              <button onClick={() => setShowForm(false)} className="px-4 py-2.5 rounded-xl border border-dark-700 text-dark-300 text-sm hover:text-white">取消</button>
              <button onClick={handleSubmit} className="px-4 py-2.5 rounded-xl bg-primary-500 text-white text-sm font-medium hover:bg-primary-600">{editing ? '保存' : '创建'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
