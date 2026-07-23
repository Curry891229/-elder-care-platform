import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl, Dimensions } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../api/theme'
import { api } from '../api'
import ProductCard from '../components/ProductCard'

const { width } = Dimensions.get('window')

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([])
  const [services, setServices] = useState([])
  const [stats, setStats] = useState([])
  const [refreshing, setRefreshing] = useState(false)

  const load = async () => {
    try {
      const [pRes, sRes, statRes] = await Promise.all([
        api.getProducts({ limit: 6 }),
        api.getServices({ limit: 6 }),
        api.getStats(),
      ])
      setProducts(pRes.data || [])
      setServices(sRes.data || [])
      setStats(statRes.data || [])
    } catch (e) {}
  }

  useEffect(() => { load() }, [])

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false) }

  const statMap = {}
  stats.forEach(s => { statMap[s.key] = s.value })

  const quickEntries = [
    { label: '养老院', icon: '🏠', color: '#6366f1', onPress: () => {} },
    { label: '生活服务', icon: '🛒', color: '#22c55e', onPress: () => navigation.navigate('ProductList', { type: 'service' }) },
    { label: '老年大学', icon: '📚', color: '#a855f7', onPress: () => navigation.navigate('ProductList', { type: 'course' }) },
    { label: '购物车', icon: '🛍️', color: '#f97316', onPress: () => navigation.navigate('HomeTabs') },
  ]

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>欢迎来到</Text>
            <Text style={styles.title}>链老生活</Text>
          </View>
          <TouchableOpacity style={styles.avatar} onPress={() => navigation.navigate('HomeTabs', { screen: '我的' })}>
            <Text style={styles.avatarText}>L</Text>
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>一站式智慧养老</Text>
          <Text style={styles.bannerSub}>找服务 · 买好物 · 学课程</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[{ key: 'nursing_homes', label: '养老院' }, { key: 'brands', label: '品牌' }, { key: 'articles', label: '资讯' }, { key: 'visits', label: '服务' }].map((s, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={styles.statValue}>{statMap[s.key] || '—'}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Entry */}
        <Text style={styles.sectionTitle}>快捷入口</Text>
        <View style={styles.quickGrid}>
          {quickEntries.map((q, i) => (
            <TouchableOpacity key={i} style={[styles.quickItem, { backgroundColor: q.color + '20' }]} onPress={q.onPress}>
              <Text style={styles.quickIcon}>{q.icon}</Text>
              <Text style={styles.quickLabel}>{q.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recommended Products */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>推荐服务</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ProductList', { type: 'service' })}>
            <Text style={styles.more}>查看更多 ›</Text>
          </TouchableOpacity>
        </View>
        {services.slice(0, 4).map((item, i) => (
          <ProductCard key={i} item={{ ...item, type: 'service' }} onPress={() => navigation.navigate('ProductDetail', { item: { ...item, type: 'service' } })} />
        ))}

        {/* Courses */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>热门课程</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ProductList', { type: 'course' })}>
            <Text style={styles.more}>查看更多 ›</Text>
          </TouchableOpacity>
        </View>
        {products.slice(0, 4).map((item, i) => (
          <ProductCard key={i} item={item} onPress={() => navigation.navigate('ProductDetail', { item })} />
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  greeting: { color: colors.textMuted, fontSize: 13 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary + '30', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.primary + '50' },
  avatarText: { color: colors.primaryLight, fontSize: 16, fontWeight: '700' },
  banner: { marginHorizontal: 16, marginTop: 8, padding: 20, borderRadius: 20, backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.primary + '30' },
  bannerTitle: { color: colors.text, fontSize: 20, fontWeight: '800' },
  bannerSub: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  statsRow: { flexDirection: 'row', marginHorizontal: 16, marginTop: 16, backgroundColor: colors.bgCard, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: colors.border },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { color: colors.primaryLight, fontSize: 18, fontWeight: '800' },
  statLabel: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginTop: 20, marginBottom: 8 },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '700', paddingHorizontal: 16, marginTop: 20, marginBottom: 8 },
  more: { color: colors.primary, fontSize: 13 },
  quickGrid: { flexDirection: 'row', paddingHorizontal: 16, gap: 10 },
  quickItem: { flex: 1, paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  quickIcon: { fontSize: 28 },
  quickLabel: { color: colors.text, fontSize: 12, fontWeight: '600', marginTop: 6 },
})
