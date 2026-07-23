import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react'
import { adminApi } from '../../api/admin'

const defaultForm = { name: '', city: '', district: '', address: '', price_range: '', beds: 0, type: '综合性养老机构', nature: '民办', description: '', features: '', phone: '', rating: 4.5 }

export default function NursingHomeManage() {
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
    const res = await adminApi.getNursingHomes({ page, limit: 10, ...(search ? { city: search } : {}) })
    setItems(res.data); setTotal(res.total); setLoading(false)
  }

  useEffect(() => { load() }, [page, search])

  const handleSubmit = async () => {
    if (editing) {
      await adminApi.updateNursingHome(editing, form)
    } else {
      await adminApi.createNursingHome(form)
    }
    setShowForm(false); setEditing(null); setForm(defaultForm); load()
  }

  const handleEdit = (item) => { setForm(item); setEditing(item.id); setShowForm(true) }
  const handleDelete = async (id) => { if (confirm('确定删除？')) { await adminApi.deleteNursingHome(id); load() } }

  const totalPages = Math.ceil(total / 10)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">养老院管理</h1>
          <p className="text-sm text-dark-400 mt-1">共 {total} 条记录</p>
        </div>
        <button onClick={() => { setForm(defaultForm); setEditing(null); setShowForm(true) }}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-medium transition-all">
          <Plus className="w-4 h-4" /> 新增养老院
        </button>
      </div>

      <div className="glass rounded-2xl border border-dark-700/50 overflow-hidden">
        <div className="p-4 border-b border-dark-700/50 flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-800 border border-dark-700">
            <Search className="w-4 h-4 text-dark-400" />
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} placeholder="按城市搜索..." className="flex-1 bg-transparent border-none outline-none text-sm text-white" />
            {search && <X className="w-4 h-4 text-dark-400 cursor-pointer" onClick={() => setSearch('')} />}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-dark-800/50">
              <tr><th className="text-left px-4 py-3 text-dark-400 font-medium">名称</th><th className="text-left px-4 py-3 text-dark-400 font-medium">城市</th><th className="text-left px-4 py-3 text-dark-400 font-medium">价格</th><th className="text-left px-4 py-3 text-dark-400 font-medium">床位</th><th className="text-left px-4 py-3 text-dark-400 font-medium">类型</th><th className="text-right px-4 py-3 text-dark-400 font-medium">操作</th></tr>
            </thead>
            <tbody className="divide-y divide-dark-800">
              {loading ? (
                <tr><td colSpan={6} className="text-center py-12 text-dark-500">加载中...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-dark-500">暂无数据</td></tr>
              ) : items.map(item => (
                <tr key={item.id} className="hover:bg-dark-800/30 transition-colors">
                  <td className="px-4 py-3 text-white font-medium">{item.name}</td>
                  <td className="px-4 py-3 text-dark-300">{item.city} {item.district}</td>
                  <td className="px-4 py-3 text-accent-400">{item.price_range}</td>
                  <td className="px-4 py-3 text-dark-300">{item.beds}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded text-xs bg-primary-500/10 text-primary-300">{item.type}</span></td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(item)} className="p-1.5 text-dark-400 hover:text-primary-400 transition-colors"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-1.5 text-dark-400 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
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
              <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-xs font-medium ${p === page ? 'bg-primary-500 text-white' : 'bg-dark-800 text-dark-300 hover:text-white'}`}>{p}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1.5 rounded-lg text-xs bg-dark-800 text-dark-300 disabled:opacity-40">下一页</button>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="glass rounded-2xl border border-dark-700/50 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-dark-700/50">
              <h2 className="text-lg font-bold text-white">{editing ? '编辑养老院' : '新增养老院'}</h2>
              <button onClick={() => setShowForm(false)} className="p-1 text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs text-dark-400 mb-1.5">名称 *</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">城市 *</label><input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">区域</label><input value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">地址</label><input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">价格</label><input value={form.price_range} onChange={e => setForm({ ...form, price_range: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">床位</label><input type="number" value={form.beds} onChange={e => setForm({ ...form, beds: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">类型</label><select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50">
                  <option>综合性养老机构</option><option>养老社区CCRC</option><option>老年公寓</option>
                </select></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">性质</label><select value={form.nature} onChange={e => setForm({ ...form, nature: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50">
                  <option>民办</option><option>公办民营</option><option>民办非</option><option>公办</option>
                </select></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">评分</label><input type="number" step="0.1" min="0" max="5" value={form.rating} onChange={e => setForm({ ...form, rating: parseFloat(e.target.value) || 4.5 })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
                <div><label className="block text-xs text-dark-400 mb-1.5">电话</label><input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
              </div>
              <div><label className="block text-xs text-dark-400 mb-1.5">特色标签（逗号分隔）</label><input value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
              <div><label className="block text-xs text-dark-400 mb-1.5">描述</label><textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50 resize-none" /></div>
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
