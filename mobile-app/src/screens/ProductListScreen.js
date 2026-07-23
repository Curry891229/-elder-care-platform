import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../api/theme'
import { api } from '../api'
import ProductCard from '../components/ProductCard'

const serviceCats = ['全部', '康养旅居', '家政服务', '保障保全', '康复辅具', '日用耗材', '健康监测', '保健食品', '综合服务']
const courseCats = ['全部', '科技', '健身', '艺术', '生活', '健康']

export default function ProductListScreen({ route, navigation }) {
  const { type = 'service', category: initCat } = route.params || {}
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState(initCat || '')
  const categories = type === 'course' ? courseCats : serviceCats

  const load = async () => {
    setLoading(true)
    try {
      const params = { type, limit: 50 }
      if (category) params.category = category
      const res = await api.getProducts(params)
      setItems(res.data || [])
    } catch (e) {}
    setLoading(false)
  }

  useEffect(() => { load() }, [category])

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>‹ 返回</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{type === 'course' ? '老年大学' : '生活服务'}</Text>
        <View style={{ width: 50 }} />
      </View>

      <FlatList
        ListHeaderComponent={
          <View style={styles.catRow}>
            {categories.map(c => (
              <TouchableOpacity key={c} onPress={() => setCategory(c === '全部' ? '' : c)}
                style={[styles.catBtn, (c === '全部' && !category) || category === c ? styles.catActive : null]}>
                <Text style={[styles.catText, (c === '全部' && !category) || category === c ? styles.catTextActive : null]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>
        }
        data={items}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <ProductCard item={{ ...item, type }} onPress={() => navigation.navigate('ProductDetail', { item: { ...item, type } })} />
        )}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        ListEmptyComponent={loading ? <ActivityIndicator color={colors.primary} style={{ marginTop: 40 }} /> :
          <Text style={{ color: colors.textMuted, textAlign: 'center', marginTop: 40 }}>暂无内容</Text>}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  back: { padding: 4 },
  backText: { color: colors.primary, fontSize: 17 },
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  catRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12, marginTop: 4 },
  catBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border },
  catActive: { backgroundColor: colors.primary + '30', borderColor: colors.primary + '50' },
  catText: { color: colors.textMuted, fontSize: 12 },
  catTextActive: { color: colors.primaryLight, fontWeight: '600' },
})
