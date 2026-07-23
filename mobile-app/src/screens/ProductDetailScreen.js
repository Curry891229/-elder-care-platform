import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../api/theme'
import { cartStorage } from '../api/cart'

export default function ProductDetailScreen({ route, navigation }) {
  const { item } = route.params || {}

  const addToCart = async () => {
    const items = await cartStorage.add(item)
    Alert.alert('已加入购物车', `${item.name}\n当前购物车共 ${items.length} 件商品`, [
      { text: '继续浏览', style: 'cancel' },
      { text: '去结算', onPress: () => navigation.navigate('HomeTabs', { screen: '购物车' }) },
    ])
  }

  const buyNow = async () => {
    await cartStorage.add(item)
    navigation.navigate('Checkout')
  }

  if (!item) return <SafeAreaView style={styles.container}><Text style={{ color: colors.textMuted, textAlign: 'center', marginTop: 40 }}>暂无信息</Text></SafeAreaView>

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>‹ 返回</Text>
        </TouchableOpacity>
        <Text style={styles.title}>商品详情</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageSection}>
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imageEmoji}>{item.type === 'course' ? '📚' : '🏪'}</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.category}</Text>
          </View>
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price || '免费'}</Text>
          <View style={styles.metaRow}>
            {item.seller || item.provider ? <Text style={styles.meta}>服务商：{item.seller || item.provider}</Text> : null}
            {item.sales ? <Text style={styles.meta}>已售：{item.sales}</Text> : null}
            {item.lessons ? <Text style={styles.meta}>课时：{item.lessons}</Text> : null}
            {item.duration ? <Text style={styles.meta}>时长：{item.duration}</Text> : null}
          </View>
        </View>

        <View style={styles.descSection}>
          <Text style={styles.descTitle}>商品描述</Text>
          <Text style={styles.descText}>{item.description || '暂无描述'}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.cartBtn} onPress={addToCart}>
          <Text style={styles.cartBtnText}>加入购物车</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn} onPress={buyNow}>
          <Text style={styles.buyBtnText}>立即购买</Text>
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
  imageSection: { height: 240, backgroundColor: colors.bgLight, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  imagePlaceholder: { alignItems: 'center' },
  imageEmoji: { fontSize: 64 },
  badge: { position: 'absolute', top: 12, left: 12, backgroundColor: colors.primary + '30', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
  badgeText: { color: colors.primaryLight, fontSize: 12, fontWeight: '600' },
  info: { padding: 16 },
  name: { color: colors.text, fontSize: 18, fontWeight: '700', lineHeight: 26 },
  price: { color: colors.accent, fontSize: 22, fontWeight: '800', marginTop: 8 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 10 },
  meta: { color: colors.textMuted, fontSize: 12 },
  descSection: { padding: 16, borderTopWidth: 1, borderTopColor: colors.border },
  descTitle: { color: colors.text, fontSize: 15, fontWeight: '600', marginBottom: 8 },
  descText: { color: colors.textDim, fontSize: 13, lineHeight: 20 },
  bottomBar: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bgCard, gap: 10 },
  cartBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, borderWidth: 1, borderColor: colors.primary, alignItems: 'center' },
  cartBtnText: { color: colors.primary, fontSize: 14, fontWeight: '600' },
  buyBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center' },
  buyBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
})
