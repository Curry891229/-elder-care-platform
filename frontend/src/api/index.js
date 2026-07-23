const BASE = '/api';

async function request(url, params = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${BASE}${url}${query ? '?' + query : ''}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const api = {
  getNursingHomes: (params) => request('/nursing-homes', params),
  getNursingHome: (id) => request(`/nursing-homes/${id}`),
  getArticles: (params) => request('/articles', params),
  getArticle: (id) => request(`/articles/${id}`),
  getServices: (params) => request('/services', params),
  getCourses: (params) => request('/courses', params),
  getBrands: () => request('/brands'),
  getStats: () => request('/stats'),
}
