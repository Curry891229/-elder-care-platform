import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { colors } from '../api/theme'

export default function CartItem({ item, onUpdateQty, onRemove }) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{item.type === 'course' ? '📚' : '🏪'}</Text>
        </View>
      </View>
      <View style={styles.center}>
        <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.price}>{item.price || '免费'}</Text>
      </View>
      <View style={styles.right}>
        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => onUpdateQty(item.id, item.type, (item.qty || 1) - 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{item.qty || 1}</Text>
          <TouchableOpacity onPress={() => onUpdateQty(item.id, item.type, (item.qty || 1) + 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => onRemove(item.id, item.type)}>
          <Text style={styles.remove}>删除</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: colors.bgCard, borderRadius: 16, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  left: { marginRight: 12 },
  iconWrap: { width: 52, height: 52, borderRadius: 12, backgroundColor: colors.bgLight, justifyContent: 'center', alignItems: 'center' },
  icon: { fontSize: 24 },
  center: { flex: 1 },
  name: { color: colors.text, fontSize: 13, fontWeight: '500' },
  price: { color: colors.accent, fontSize: 14, fontWeight: '700', marginTop: 4 },
  right: { alignItems: 'flex-end', marginLeft: 8 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 0 },
  qtyBtn: { width: 30, height: 30, borderRadius: 8, backgroundColor: colors.bgLight, justifyContent: 'center', alignItems: 'center' },
  qtyBtnText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  qty: { color: colors.text, fontSize: 14, fontWeight: '600', width: 32, textAlign: 'center' },
  remove: { color: colors.danger, fontSize: 11, marginTop: 6 },
})
