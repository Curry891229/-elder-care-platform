import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { adminApi } from '../../api/admin'

const defaultForm = { name: '', logo: '', description: '', website: '' }

export default function BrandManage() {
  const [items, setItems] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(defaultForm)
  const [loading, setLoading] = useState(true)

  const load = async () => { setLoading(true); const res = await adminApi.getBrands(); setItems(res.data); setLoading(false) }
  useEffect(() => { load() }, [])

  const handleSubmit = async () => {
    if (editing) { await adminApi.updateBrand(editing, form) }
    else { await adminApi.createBrand(form) }
    setShowForm(false); setEditing(null); setForm(defaultForm); load()
  }
  const handleEdit = (item) => { setForm(item); setEditing(item.id); setShowForm(true) }
  const handleDelete = async (id) => { if (confirm('确定删除？')) { await adminApi.deleteBrand(id); load() } }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white">品牌管理</h1><p className="text-sm text-dark-400 mt-1">共 {items.length} 条记录</p></div>
        <button onClick={() => { setForm(defaultForm); setEditing(null); setShowForm(true) }}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-medium transition-all">
          <Plus className="w-4 h-4" /> 新增品牌
        </button>
      </div>

      <div className="glass rounded-2xl border border-dark-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-dark-800/50">
              <tr><th className="text-left px-4 py-3 text-dark-400 font-medium">品牌名</th><th className="text-left px-4 py-3 text-dark-400 font-medium">描述</th><th className="text-left px-4 py-3 text-dark-400 font-medium">网站</th><th className="text-right px-4 py-3 text-dark-400 font-medium">操作</th></tr>
            </thead>
            <tbody className="divide-y divide-dark-800">
              {loading ? <tr><td colSpan={4} className="text-center py-12 text-dark-500">加载中...</td></tr>
              : items.length === 0 ? <tr><td colSpan={4} className="text-center py-12 text-dark-500">暂无数据</td></tr>
              : items.map(item => (
                <tr key={item.id} className="hover:bg-dark-800/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-primary-400 text-xs font-bold">{item.name?.[0]}</div>
                      <span className="text-white font-medium">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-dark-400">{item.description}</td>
                  <td className="px-4 py-3 text-dark-500 text-xs">{item.website || '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(item)} className="p-1.5 text-dark-400 hover:text-primary-400"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-1.5 text-dark-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="glass rounded-2xl border border-dark-700/50 w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-dark-700/50">
              <h2 className="text-lg font-bold text-white">{editing ? '编辑品牌' : '新增品牌'}</h2>
              <button onClick={() => setShowForm(false)} className="p-1 text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div><label className="block text-xs text-dark-400 mb-1.5">品牌名 *</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm outline-none focus:border-primary-500/50" /></div>
              <div><label className="block text-xs text-dark-400 mb-1.5">描述</label><input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm" /></div>
              <div><label className="block text-xs text-dark-400 mb-1.5">网站</label><input value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-dark-800 border border-dark-700 text-white text-sm" /></div>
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
