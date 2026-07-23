import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../api/theme'
import { api } from '../api'

const categoryIcons = {
  '康养旅居': '✈️', '家政服务': '🧹', '保障保全': '🛡️', '康复辅具': '🦯',
  '日用耗材': '📦', '健康监测': '❤️', '保健食品': '🥗', '综合服务': '🏪',
}

const courseIcons = {
  '科技': '💻', '健身': '💪', '艺术': '🎨', '生活': '🌿', '健康': '🏥',
}

export default function CategoriesScreen({ navigation }) {
  const [serviceCats, setServiceCats] = useState([])
  const [courseCats, setCourseCats] = useState([])

  useEffect(() => {
    api.getCategories().then(r => {
      if (r.data) {
        setServiceCats(r.data.service || [])
        setCourseCats(r.data.course || [])
      }
    })
  }, [])

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>全部分类</Text>

        <Text style={styles.sectionTitle}>生活服务</Text>
        <View style={styles.grid}>
          {serviceCats.map((cat, i) => (
            <TouchableOpacity key={i} style={styles.item} onPress={() => navigation.navigate('ProductList', { type: 'service', category: cat })}>
              <View style={[styles.iconWrap, { backgroundColor: colors.primary + '20' }]}>
                <Text style={styles.icon}>{categoryIcons[cat] || '🏪'}</Text>
              </View>
              <Text style={styles.label}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>老年大学</Text>
        <View style={styles.grid}>
          {courseCats.map((cat, i) => (
            <TouchableOpacity key={i} style={styles.item} onPress={() => navigation.navigate('ProductList', { type: 'course', category: cat })}>
              <View style={[styles.iconWrap, { backgroundColor: colors.purple + '20' }]}>
                <Text style={styles.icon}>{courseIcons[cat] || '📚'}</Text>
              </View>
              <Text style={styles.label}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 16 },
  title: { color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 12, marginBottom: 16 },
  sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginTop: 16, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  item: { width: '22%', minWidth: 72, alignItems: 'center', paddingVertical: 14, backgroundColor: colors.bgCard, borderRadius: 16, borderWidth: 1, borderColor: colors.border },
  iconWrap: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  icon: { fontSize: 22 },
  label: { color: colors.text, fontSize: 11, fontWeight: '500', textAlign: 'center' },
})
