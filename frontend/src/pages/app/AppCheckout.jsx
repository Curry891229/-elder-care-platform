import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../api'
import { getCart, saveCart, CART_KEY } from './AppCart'

export default function AppCheckout() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => { setItems(getCart()) }, [])

  const total = items.reduce((sum, i) => {
    const p = parseFloat(i.price?.replace(/[^0-9.]/g, '')) || 0
    return sum + p * (i.qty || 1)
  }, 0)

  const submit = async () => {
    if (!name.trim() || !phone.trim()) { alert('请填写联系人和电话'); return }
    setSubmitting(true)
    try {
      const res = await api.createOrder({
        items: items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, type: i.type })),
        total: `¥${total.toFixed(2)}`,
        name: name.trim(), phone: phone.trim(), address: address.trim(), note: note.trim(),
      })
      if (res.success) {
        saveCart([])
        alert(`下单成功！订单号：${res.order_no}`)
        navigate('/app/orders')
      } else { alert(res.error || '下单失败') }
    } catch { alert('网络错误') }
    setSubmitting(false)
  }

  return (
    <div className="p-4 pb-24 space-y-4">
      <h1 className="text-lg font-bold text-white">确认订单</h1>

      {/* Items */}
      <div className="rounded-xl bg-dark-800/60 border border-dark-700/50 p-4 space-y-3">
        <h3 className="text-white text-sm font-semibold">商品信息</h3>
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-sm">
            <span className="text-lg">{item.type === 'course' ? '📚' : '🏪'}</span>
            <div className="flex-1 min-w-0">
              <div className="text-white truncate">{item.name}</div>
              <div className="text-accent-400 text-xs">{item.price} × {item.qty || 1}</div>
            </div>
          </div>
        ))}
        <div className="border-t border-dark-700 pt-3 flex justify-between items-center">
          <span className="text-dark-400 text-sm">合计</span>
          <span className="text-accent-400 text-lg font-black">¥{total.toFixed(2)}</span>
        </div>
      </div>

      {/* Contact */}
      <div className="rounded-xl bg-dark-800/60 border border-dark-700/50 p-4 space-y-3">
        <h3 className="text-white text-sm font-semibold">联系信息</h3>
        <input placeholder="联系人 *" value={name} onChange={e => setName(e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg bg-dark-700 border border-dark-600 text-white text-sm placeholder:text-dark-500 outline-none focus:border-primary-500/50" />
        <input placeholder="联系电话 *" value={phone} onChange={e => setPhone(e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg bg-dark-700 border border-dark-600 text-white text-sm placeholder:text-dark-500 outline-none focus:border-primary-500/50" />
        <input placeholder="地址" value={address} onChange={e => setAddress(e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg bg-dark-700 border border-dark-600 text-white text-sm placeholder:text-dark-500 outline-none focus:border-primary-500/50" />
        <textarea placeholder="备注" value={note} onChange={e => setNote(e.target.value)} rows={2}
          className="w-full px-3 py-2.5 rounded-lg bg-dark-700 border border-dark-600 text-white text-sm placeholder:text-dark-500 outline-none focus:border-primary-500/50 resize-none" />
      </div>

      <button onClick={submit} disabled={submitting}
        className="w-full py-3.5 rounded-xl bg-primary-500 text-white text-sm font-bold disabled:opacity-50">
        {submitting ? '提交中...' : `提交订单 ¥${total.toFixed(2)}`}
      </button>
    </div>
  )
}
