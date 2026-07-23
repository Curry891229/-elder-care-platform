import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { colors } from '../api/theme'

export default function ProductCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageWrap}>
        <View style={styles.placeholder}>
          <Text style={styles.emoji}>{item.type === 'course' ? '📚' : '🏪'}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.category}</Text>
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.seller}>{item.seller || item.provider || '链老生活'}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>{item.price || '免费'}</Text>
          {item.sales ? <Text style={styles.sales}>已售 {item.sales}</Text> : null}
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.bgCard, borderRadius: 16, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  imageWrap: { height: 140, backgroundColor: colors.bgLight, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  placeholder: { alignItems: 'center' },
  emoji: { fontSize: 40 },
  badge: { position: 'absolute', top: 8, left: 8, backgroundColor: colors.primary + '30', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8 },
  badgeText: { color: colors.primaryLight, fontSize: 11, fontWeight: '600' },
  info: { padding: 12 },
  name: { color: colors.text, fontSize: 14, fontWeight: '600', lineHeight: 20 },
  seller: { color: colors.textMuted, fontSize: 11, marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  price: { color: colors.accent, fontSize: 15, fontWeight: '700' },
  sales: { color: colors.textMuted, fontSize: 11 },
})
