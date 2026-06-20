import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || '/api'

function getShop() {
  return new URLSearchParams(window.location.search).get('shop') ||
    localStorage.getItem('vc_shop') || ''
}

const api = axios.create({ baseURL: BASE_URL })

api.interceptors.request.use(config => {
  const shop = getShop()
  if (shop) config.headers['x-shop'] = shop
  return config
})

export default api

export { getShop }
