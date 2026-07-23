import AsyncStorage from '@react-native-async-storage/async-storage'

const CART_KEY = '@linkolder_cart'

export const cartStorage = {
  async get() {
    try {
      const data = await AsyncStorage.getItem(CART_KEY)
      return data ? JSON.parse(data) : []
    } catch { return [] }
  },
  async save(items) {
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(items))
  },
  async add(item) {
    const items = await this.get()
    const idx = items.findIndex(i => i.id === item.id && i.type === item.type)
    if (idx >= 0) {
      items[idx].qty = (items[idx].qty || 1) + 1
    } else {
      items.push({ ...item, qty: 1 })
    }
    await this.save(items)
    return items
  },
  async remove(id, type) {
    const items = await this.get()
    const filtered = items.filter(i => !(i.id === id && i.type === type))
    await this.save(filtered)
    return filtered
  },
  async updateQty(id, type, qty) {
    const items = await this.get()
    const idx = items.findIndex(i => i.id === id && i.type === type)
    if (idx >= 0) {
      if (qty <= 0) {
        items.splice(idx, 1)
      } else {
        items[idx].qty = qty
      }
    }
    await this.save(items)
    return items
  },
  async clear() {
    await AsyncStorage.removeItem(CART_KEY)
    return []
  }
}
