const BASE = '/api/admin'

function getToken() {
  return localStorage.getItem('admin_token') || ''
}

async function request(url, options = {}) {
  const headers = { 'Authorization': `Bearer ${getToken()}`, ...options.headers }
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }
  const res = await fetch(`${BASE}${url}`, { ...options, headers })
  if (res.status === 401) { localStorage.removeItem('admin_token'); window.location.href = '/admin/login'; throw new Error('未授权') }
  return res.json()
}

export const adminApi = {
  login: (username, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),

  getNursingHomes: (params) => request(`/nursing-homes?${new URLSearchParams(params)}`),
  createNursingHome: (data) => request('/nursing-homes', { method: 'POST', body: JSON.stringify(data) }),
  updateNursingHome: (id, data) => request(`/nursing-homes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteNursingHome: (id) => request(`/nursing-homes/${id}`, { method: 'DELETE' }),

  getArticles: (params) => request(`/articles?${new URLSearchParams(params)}`),
  createArticle: (data) => request('/articles', { method: 'POST', body: JSON.stringify(data) }),
  updateArticle: (id, data) => request(`/articles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteArticle: (id) => request(`/articles/${id}`, { method: 'DELETE' }),

  getServices: () => request('/services'),
  createService: (data) => request('/services', { method: 'POST', body: JSON.stringify(data) }),
  updateService: (id, data) => request(`/services/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteService: (id) => request(`/services/${id}`, { method: 'DELETE' }),

  getCourses: () => request('/courses'),
  createCourse: (data) => request('/courses', { method: 'POST', body: JSON.stringify(data) }),
  updateCourse: (id, data) => request(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCourse: (id) => request(`/courses/${id}`, { method: 'DELETE' }),

  getBrands: () => request('/brands'),
  createBrand: (data) => request('/brands', { method: 'POST', body: JSON.stringify(data) }),
  updateBrand: (id, data) => request(`/brands/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteBrand: (id) => request(`/brands/${id}`, { method: 'DELETE' }),

  upload: (file) => {
    const fd = new FormData()
    fd.append('file', file)
    return request('/upload', { method: 'POST', body: fd })
  },
}
