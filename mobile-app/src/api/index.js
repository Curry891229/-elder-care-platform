const BASE = 'http://10.0.2.2:3001/api'

export const api = {
  async getProducts(params = {}) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${BASE}/products${q ? '?' + q : ''}`)
    return res.json()
  },
  async getCategories() {
    const res = await fetch(`${BASE}/products/categories`)
    return res.json()
  },
  async getServices(params = {}) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${BASE}/services${q ? '?' + q : ''}`)
    return res.json()
  },
  async getCourses(params = {}) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${BASE}/courses${q ? '?' + q : ''}`)
    return res.json()
  },
  async getArticles(params = {}) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${BASE}/articles${q ? '?' + q : ''}`)
    return res.json()
  },
  async getNursingHomes(params = {}) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${BASE}/nursing-homes${q ? '?' + q : ''}`)
    return res.json()
  },
  async getStats() {
    const res = await fetch(`${BASE}/stats`)
    return res.json()
  },
  async createOrder(data) {
    const res = await fetch(`${BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },
  async getOrders() {
    const res = await fetch(`${BASE}/orders`)
    return res.json()
  },
}
