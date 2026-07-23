import React, { useState, useEffect, useCallback } from 'react'
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFocusEffect } from '@react-navigation/native'
import { colors } from '../api/theme'
import { cartStorage } from '../api/cart'
import { api } from '../api'

export default function CheckoutScreen({ navigation }) {
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useFocusEffect(useCallback(() => { cartStorage.get().then(setItems) }, []))

  const total = items.reduce((sum, i) => {
    const p = parseFloat(i.price?.replace(/[^0-9.]/g, '')) || 0
    return sum + p * (i.qty || 1)
  }, 0)

  const submitOrder = async () => {
    if (!name.trim()) { Alert.alert('提示', '请输入联系人'); return }
    if (!phone.trim()) { Alert.alert('提示', '请输入联系电话'); return }
    setSubmitting(true)
    try {
      const res = await api.createOrder({
        items: items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, type: i.type })),
        total: `¥${total.toFixed(2)}`,
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        note: note.trim(),
      })
      if (res.success) {
        await cartStorage.clear()
        Alert.alert('下单成功', `订单号：${res.order_no}`, [
          { text: '查看订单', onPress: () => navigation.navigate('Orders') },
          { text: '返回首页', onPress: () => navigation.navigate('HomeTabs') },
        ])
      } else {
        Alert.alert('下单失败', res.error || '请重试')
      }
    } catch (e) {
      Alert.alert('网络错误', '请检查网络连接')
    }
    setSubmitting(false)
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>‹ 返回</Text>
        </TouchableOpacity>
        <Text style={styles.title}>确认订单</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        {/* Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>商品信息</Text>
          {items.map((item, i) => (
            <View key={i} style={styles.orderItem}>
              <View style={styles.itemLeft}>
                <Text style={styles.itemEmoji}>{item.type === 'course' ? '📚' : '🏪'}</Text>
              </View>
              <View style={styles.itemCenter}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
              <Text style={styles.itemQty}>×{item.qty || 1}</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>合计</Text>
            <Text style={styles.totalPrice}>¥{total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>联系信息</Text>
          <TextInput style={styles.input} placeholder="联系人 *" placeholderTextColor={colors.textMuted} value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="联系电话 *" placeholderTextColor={colors.textMuted} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <TextInput style={styles.input} placeholder="地址" placeholderTextColor={colors.textMuted} value={address} onChangeText={setAddress} />
          <TextInput style={[styles.input, { height: 60 }]} placeholder="备注" placeholderTextColor={colors.textMuted} value={note} onChangeText={setNote} multiline />
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.totalWrap}>
          <Text style={styles.totalLabel}>应付：</Text>
          <Text style={styles.totalPrice}>¥{total.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.submitBtn} onPress={submitOrder} disabled={submitting}>
          {submitting ? <ActivityIndicator color={colors.text} /> : <Text style={styles.submitText}>提交订单</Text>}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  back: { padding: 4 },
  backText: { color: colors.primary, fontSize: 17 },
  title: { color: colors.text, fontSize: 17, fontWeight: '700' },
  section: { backgroundColor: colors.bgCard, borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  sectionTitle: { color: colors.text, fontSize: 14, fontWeight: '600', marginBottom: 10 },
  orderItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  itemLeft: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.bgLight, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  itemEmoji: { fontSize: 18 },
  itemCenter: { flex: 1 },
  itemName: { color: colors.text, fontSize: 13 },
  itemPrice: { color: colors.accent, fontSize: 12, fontWeight: '600', marginTop: 2 },
  itemQty: { color: colors.textMuted, fontSize: 13, marginLeft: 8 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10 },
  totalLabel: { color: colors.textMuted, fontSize: 13 },
  totalPrice: { color: colors.accent, fontSize: 18, fontWeight: '800' },
  input: { backgroundColor: colors.bgLight, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, color: colors.text, fontSize: 13, marginBottom: 8, borderWidth: 1, borderColor: colors.border },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: colors.bgCard, borderTopWidth: 1, borderTopColor: colors.border },
  totalWrap: { flex: 1 },
  totalLabel: { color: colors.textMuted, fontSize: 12 },
  totalPrice: { color: colors.accent, fontSize: 20, fontWeight: '800' },
  submitBtn: { paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.primary, minWidth: 120, alignItems: 'center' },
  submitText: { color: colors.text, fontSize: 15, fontWeight: '700' },
})
