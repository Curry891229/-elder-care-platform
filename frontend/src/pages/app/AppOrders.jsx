import { useEffect, useState } from 'react'
import { api } from '../../api'

const statusMap = { pending: '待处理', processing: '处理中', shipped: '已发货', completed: '已完成', cancelled: '已取消' }

export default function AppOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getOrders().then(r => { setOrders(r.data || []); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  return (
    <div className="p-4 pb-6">
      <h1 className="text-lg font-bold text-white mb-4">我的订单</h1>

      {loading ? (
        <p className="text-center text-dark-500 text-sm py-10">加载中...</p>
      ) : orders.length === 0 ? (
        <div className="text-center text-dark-500 py-16">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-sm">暂无订单</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map(order => (
            <div key={order.id} className="rounded-xl bg-dark-800/60 border border-dark-700/50 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-dark-400 text-xs">订单号：{order.order_no}</span>
                <span className="text-xs px-2 py-0.5 rounded bg-primary-500/20 text-primary-300">{statusMap[order.status] || order.status}</span>
              </div>
              {(order.items || []).map((oi, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span>{oi.type === 'course' ? '📚' : '🏪'}</span>
                  <span className="text-white flex-1 truncate">{oi.name}</span>
                  <span className="text-dark-400 text-xs">{oi.price} × {oi.qty}</span>
                </div>
              ))}
              <div className="border-t border-dark-700 pt-2 flex justify-between items-center text-xs">
                <span className="text-accent-400 font-bold">合计：{order.total}</span>
                <span className="text-dark-500">{order.created_at?.split(' ')[0]}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
