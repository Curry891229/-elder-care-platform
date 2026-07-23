import React, { useState, useCallback } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFocusEffect } from '@react-navigation/native'
import { colors } from '../api/theme'
import { cartStorage } from '../api/cart'
import CartItem from '../components/CartItem'

export default function CartScreen({ navigation }) {
  const [items, setItems] = useState([])

  useFocusEffect(useCallback(() => { cartStorage.get().then(setItems) }, []))

  const updateQty = async (id, type, qty) => {
    const updated = await cartStorage.updateQty(id, type, qty)
    setItems(updated)
  }

  const remove = async (id, type) => {
    const updated = await cartStorage.remove(id, type)
    setItems(updated)
  }

  const total = items.reduce((sum, i) => {
    const price = parseFloat(i.price?.replace(/[^0-9.]/g, '')) || 0
    return sum + price * (i.qty || 1)
  }, 0)

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>购物车</Text>
        <TouchableOpacity onPress={async () => { await cartStorage.clear(); setItems([]) }}>
          <Text style={styles.clear}>清空</Text>
        </TouchableOpacity>
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyText}>购物车是空的</Text>
          <TouchableOpacity style={styles.goBtn} onPress={() => navigation.navigate('分类')}>
            <Text style={styles.goBtnText}>去逛逛</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => <CartItem item={item} onUpdateQty={updateQty} onRemove={remove} />}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
        />
      )}

      {items.length > 0 && (
        <View style={styles.bottomBar}>
          <View style={styles.totalWrap}>
            <Text style={styles.totalLabel}>合计：</Text>
            <Text style={styles.totalPrice}>¥{total.toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutBtn} onPress={() => navigation.navigate('Checkout')}>
            <Text style={styles.checkoutText}>去结算 ({items.length})</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  title: { color: colors.text, fontSize: 20, fontWeight: '800' },
  clear: { color: colors.danger, fontSize: 13 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyIcon: { fontSize: 64, marginBottom: 12 },
  emptyText: { color: colors.textMuted, fontSize: 14, marginBottom: 16 },
  goBtn: { paddingHorizontal: 24, paddingVertical: 10, borderRadius: 20, backgroundColor: colors.primary },
  goBtnText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: colors.bgCard, borderTopWidth: 1, borderTopColor: colors.border },
  totalWrap: { flex: 1 },
  totalLabel: { color: colors.textMuted, fontSize: 12 },
  totalPrice: { color: colors.accent, fontSize: 20, fontWeight: '800' },
  checkoutBtn: { paddingHorizontal: 28, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.primary },
  checkoutText: { color: colors.text, fontSize: 15, fontWeight: '700' },
})
