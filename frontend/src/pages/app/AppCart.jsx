import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2, ShoppingCart } from 'lucide-react'

const CART_KEY = '@linkolder_cart_pwa'

function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]') } catch { return [] } }
function saveCart(items) { localStorage.setItem(CART_KEY, JSON.stringify(items)) }

export default function AppCart() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])

  useEffect(() => { setItems(getCart()) }, [])

  const updateQty = (id, type, delta) => {
    const updated = items.map(i => {
      if (i.id === id && i.type === type) {
        const newQty = (i.qty || 1) + delta
        return newQty <= 0 ? null : { ...i, qty: newQty }
      }
      return i
    }).filter(Boolean)
    setItems(updated); saveCart(updated)
  }

  const remove = (id, type) => {
    const updated = items.filter(i => !(i.id === id && i.type === type))
    setItems(updated); saveCart(updated)
  }

  const total = items.reduce((sum, i) => {
    const p = parseFloat(i.price?.replace(/[^0-9.]/g, '')) || 0
    return sum + p * (i.qty || 1)
  }, 0)

  return (
    <div className="p-4 pb-24 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold text-white">购物车</h1>
        {items.length > 0 && (
          <button onClick={() => { setItems([]); saveCart([]) }} className="text-red-400 text-xs flex items-center gap-1">
            <Trash2 className="w-3.5 h-3.5" /> 清空
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-dark-500">
          <ShoppingCart className="w-16 h-16 mb-3" />
          <p className="text-sm">购物车是空的</p>
          <button onClick={() => navigate('/app/categories')} className="mt-4 px-6 py-2 rounded-full bg-primary-500 text-white text-sm font-medium">去逛逛</button>
        </div>
      ) : (
        <div className="space-y-3 flex-1">
          {items.map((item, i) => (
            <motion.div key={`${item.id}-${item.type}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-dark-800/60 border border-dark-700/50">
              <div className="w-12 h-12 rounded-xl bg-dark-700 flex items-center justify-center text-xl flex-shrink-0">{item.type === 'course' ? '📚' : '🏪'}</div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm truncate">{item.name}</div>
                <div className="text-accent-400 text-sm font-bold mt-0.5">{item.price}</div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => updateQty(item.id, item.type, -1)} className="w-7 h-7 rounded-lg bg-dark-700 text-white text-sm">−</button>
                <span className="text-white text-sm font-medium w-6 text-center">{item.qty || 1}</span>
                <button onClick={() => updateQty(item.id, item.type, 1)} className="w-7 h-7 rounded-lg bg-dark-700 text-white text-sm">+</button>
              </div>
              <button onClick={() => remove(item.id, item.type)} className="text-dark-500 hover:text-red-400 p-1"><Trash2 className="w-4 h-4" /></button>
            </motion.div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="fixed bottom-14 left-0 right-0 p-4 bg-dark-900 border-t border-dark-800 flex items-center gap-4">
          <div className="flex-1">
            <span className="text-dark-400 text-xs">合计：</span>
            <span className="text-accent-400 text-lg font-black">¥{total.toFixed(2)}</span>
          </div>
          <button onClick={() => navigate('/app/checkout')} className="px-8 py-3 rounded-xl bg-primary-500 text-white text-sm font-bold">
            去结算 ({items.length})
          </button>
        </div>
      )}
    </div>
  )
}

export { CART_KEY, getCart, saveCart }
