import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000, // 30 second timeout
})

// ── Request interceptor: always attach token if present ───────────────────────
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('taasa_token')
    if (token) config.headers['Authorization'] = `Bearer ${token}`
    return config
  },
  error => Promise.reject(error)
)

// ── Response interceptor: normalise errors ────────────────────────────────────
api.interceptors.response.use(
  res => res,
  err => {
    // Network / timeout error
    if (!err.response) {
      return Promise.reject(new Error('Network error — please check your connection'))
    }

    const { status, data } = err.response

    // Auto-logout on 401
    if (status === 401) {
      localStorage.removeItem('taasa_token')
      delete api.defaults.headers.common['Authorization']
      // Don't redirect here — let components handle it
    }

    const message = data?.message || `Request failed with status ${status}`
    return Promise.reject(new Error(message))
  }
)

export default api

// import axios from 'axios'

// const api = axios.create({
//   baseURL: '/api',
//   headers: { 'Content-Type': 'application/json' },
// })

// api.interceptors.response.use(
//   res => res,
//   err => {
//     const msg = err.response?.data?.message || 'Something went wrong'
//     return Promise.reject(new Error(msg))
//   }
// )

// export default api
