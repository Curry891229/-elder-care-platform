import { useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, ArrowLeft } from 'lucide-react'
import { getCart, saveCart } from './AppCart'

export default function AppProductDetail() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { item } = state || {}

  if (!item) return <div className="p-4 text-dark-400 text-sm">暂无信息</div>

  const addToCart = () => {
    const cart = getCart()
    const idx = cart.findIndex(i => i.id === item.id && i.type === item.type)
    if (idx >= 0) { cart[idx].qty = (cart[idx].qty || 1) + 1 }
    else { cart.push({ ...item, qty: 1 }) }
    saveCart(cart)
    if (confirm('已加入购物车！是否去结算？')) navigate('/app/cart')
  }

  const buyNow = () => {
    const cart = getCart()
    const idx = cart.findIndex(i => i.id === item.id && i.type === item.type)
    if (idx >= 0) { cart[idx].qty = (cart[idx].qty || 1) + 1 }
    else { cart.push({ ...item, qty: 1 }) }
    saveCart(cart)
    navigate('/app/checkout')
  }

  return (
    <div className="flex flex-col min-h-full">
      <div className="flex-1">
        <div className="h-52 bg-gradient-to-br from-dark-800 to-dark-700 flex items-center justify-center">
          <span className="text-6xl">{item.type === 'course' ? '📚' : '🏪'}</span>
        </div>

        <div className="p-4 space-y-4">
          <div>
            <span className="text-xs px-2 py-0.5 rounded bg-primary-500/20 text-primary-300 border border-primary-500/30">{item.category}</span>
          </div>
          <h1 className="text-white text-lg font-bold leading-snug">{item.name}</h1>
          <div className="text-accent-400 text-2xl font-black">{item.price || '免费'}</div>

          <div className="flex gap-4 text-xs text-dark-400">
            {item.seller || item.provider ? <span>服务商：{item.seller || item.provider}</span> : null}
            {item.sales ? <span>已售：{item.sales}</span> : null}
            {item.lessons ? <span>课时：{item.lessons}</span> : null}
          </div>

          <div className="border-t border-dark-800 pt-4">
            <h3 className="text-white text-sm font-semibold mb-2">商品描述</h3>
            <p className="text-dark-400 text-sm leading-relaxed">{item.description || '暂无描述'}</p>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 p-4 bg-dark-900 border-t border-dark-800 flex gap-3">
        <button onClick={addToCart} className="flex-1 py-3 rounded-xl border border-primary-500 text-primary-400 text-sm font-medium">加入购物车</button>
        <button onClick={buyNow} className="flex-1 py-3 rounded-xl bg-primary-500 text-white text-sm font-bold">立即购买</button>
      </div>
    </div>
  )
}
