import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../api/theme'

const menuItems = [
  { icon: '📋', label: '我的订单', screen: 'Orders' },
  { icon: '❤️', label: '我的收藏', screen: null },
  { icon: '🏠', label: '我的养老院', screen: null },
  { icon: '📚', label: '我的课程', screen: null },
  { icon: '📍', label: '收货地址', screen: null },
  { icon: '💬', label: '联系客服', screen: null },
  { icon: 'ℹ️', label: '关于我们', screen: null },
]

export default function ProfileScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>L</Text>
          </View>
          <Text style={styles.name}>链老用户</Text>
          <Text style={styles.phone}>登录查看更多权益</Text>
          <TouchableOpacity style={styles.loginBtn}>
            <Text style={styles.loginBtnText}>登录 / 注册</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>收藏</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>订单</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>优惠券</Text>
          </View>
        </View>

        <View style={styles.menuSection}>
          {menuItems.map((item, i) => (
            <TouchableOpacity key={i} style={styles.menuItem} onPress={() => item.screen && navigation.navigate(item.screen)}>
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  profileSection: { alignItems: 'center', paddingVertical: 30, paddingHorizontal: 16 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.primary + '30', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: colors.primary + '50', marginBottom: 12 },
  avatarText: { color: colors.primaryLight, fontSize: 28, fontWeight: '700' },
  name: { color: colors.text, fontSize: 20, fontWeight: '700' },
  phone: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  loginBtn: { marginTop: 16, paddingHorizontal: 28, paddingVertical: 10, borderRadius: 20, backgroundColor: colors.primary },
  loginBtnText: { color: colors.text, fontSize: 13, fontWeight: '600' },
  statsRow: { flexDirection: 'row', marginHorizontal: 16, backgroundColor: colors.bgCard, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 12 },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { color: colors.text, fontSize: 20, fontWeight: '800' },
  statLabel: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: colors.border },
  menuSection: { marginHorizontal: 16, backgroundColor: colors.bgCard, borderRadius: 16, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  menuIcon: { fontSize: 18 },
  menuLabel: { color: colors.text, fontSize: 14 },
  menuArrow: { color: colors.textMuted, fontSize: 18 },
})
