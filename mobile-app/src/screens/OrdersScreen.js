import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../api/theme'
import { api } from '../api'

const statusMap = { pending: '待处理', processing: '处理中', shipped: '已发货', completed: '已完成', cancelled: '已取消' }
const statusColor = { pending: colors.warning, processing: colors.primary, shipped: colors.accent, completed: colors.textMuted, cancelled: colors.danger }

export default function OrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getOrders().then(r => { setOrders(r.data || []); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>‹ 返回</Text>
        </TouchableOpacity>
        <Text style={styles.title}>我的订单</Text>
        <View style={{ width: 50 }} />
      </View>

      {loading ? (
        <ActivityIndicator color={colors.primary} style={{ marginTop: 40 }} />
      ) : orders.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyText}>暂无订单</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderNo}>订单号：{item.order_no}</Text>
                <View style={[styles.statusBadge, { backgroundColor: (statusColor[item.status] || colors.textMuted) + '20' }]}>
                  <Text style={[styles.statusText, { color: statusColor[item.status] || colors.textMuted }]}>{statusMap[item.status] || item.status}</Text>
                </View>
              </View>
              {(item.items || []).map((oi, i) => (
                <View key={i} style={styles.itemRow}>
                  <View style={styles.itemLeft}>
                    <Text style={styles.itemEmoji}>{oi.type === 'course' ? '📚' : '🏪'}</Text>
                  </View>
                  <View style={styles.itemCenter}>
                    <Text style={styles.itemName} numberOfLines={1}>{oi.name}</Text>
                    <Text style={styles.itemPrice}>{oi.price} × {oi.qty}</Text>
                  </View>
                </View>
              ))}
              <View style={styles.orderFooter}>
                <Text style={styles.orderTotal}>合计：{item.total}</Text>
                <Text style={styles.orderDate}>{item.created_at?.split(' ')[0]}</Text>
              </View>
            </View>
          )}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        />
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  back: { padding: 4 }, backText: { color: colors.primary, fontSize: 17 },
  title: { color: colors.text, fontSize: 17, fontWeight: '700' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyIcon: { fontSize: 48, marginBottom: 8 },
  emptyText: { color: colors.textMuted, fontSize: 14 },
  orderCard: { backgroundColor: colors.bgCard, borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  orderNo: { color: colors.textMuted, fontSize: 11 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  statusText: { fontSize: 11, fontWeight: '600' },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderTopWidth: 1, borderTopColor: colors.border },
  itemLeft: { width: 32, height: 32, borderRadius: 8, backgroundColor: colors.bgLight, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  itemEmoji: { fontSize: 16 },
  itemCenter: { flex: 1 },
  itemName: { color: colors.text, fontSize: 12 },
  itemPrice: { color: colors.textMuted, fontSize: 11, marginTop: 1 },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 4 },
  orderTotal: { color: colors.accent, fontSize: 14, fontWeight: '700' },
  orderDate: { color: colors.textMuted, fontSize: 11 },
})
