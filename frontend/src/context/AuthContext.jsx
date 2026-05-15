import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)

  // ── Restore session on mount ──────────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('taasa_token')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      api.get('/auth/me')
        .then(res => setUser(res.data.user))
        .catch(() => {
          localStorage.removeItem('taasa_token')
          delete api.defaults.headers.common['Authorization']
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const _setToken = (token) => {
    localStorage.setItem('taasa_token', token)
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  }

  const _clearToken = () => {
    localStorage.removeItem('taasa_token')
    delete api.defaults.headers.common['Authorization']
  }

  // ── Email + password login ────────────────────────────────────────────────
  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    _setToken(data.token)
    setUser(data.user)
    toast.success(`Welcome back, ${data.user.name}!`)
    return data
  }

  // ── Register (returns OTP in dev for auto-fill) ────────────────────────────
  const register = async (name, email, phone, password) => {
    const { data } = await api.post('/auth/register', { name, email, phone, password })
    return data   // { success, message, email, otp? }
  }

  // ── Verify email OTP ──────────────────────────────────────────────────────
  const verifyOTP = async (email, otp) => {
    const { data } = await api.post('/auth/verify-otp', { email, otp })
    _setToken(data.token)
    setUser(data.user)
    toast.success('Email verified! Welcome to Taasa UPVC.')
    return data
  }

  // ── Resend OTP ────────────────────────────────────────────────────────────
  const resendOTP = async (email) => {
    const { data } = await api.post('/auth/resend-otp', { email })
    return data
  }

  // ── Google OAuth ──────────────────────────────────────────────────────────
  const googleLogin = async (googleData) => {
    const { data } = await api.post('/auth/google', googleData)
    _setToken(data.token)
    setUser(data.user)
    toast.success(`Welcome, ${data.user.name}!`)
    return data
  }

  // ── Phone OTP ─────────────────────────────────────────────────────────────
  const sendPhoneOTP = async (phone) => {
    const { data } = await api.post('/auth/send-phone-otp', { phone })
    return data   // { success, message, otp? in dev }
  }

  const verifyPhoneOTP = async (phone, otp) => {
    const { data } = await api.post('/auth/verify-phone-otp', { phone, otp })
    _setToken(data.token)
    setUser(data.user)
    toast.success('Phone verified! Welcome to Taasa UPVC.')
    return data
  }

  // ── Forgot / reset password ───────────────────────────────────────────────
  const forgotPassword = async (email) => {
    const { data } = await api.post('/auth/forgot-password', { email })
    return data   // { success, message, otp? in dev }
  }

  const resetPassword = async (email, otp, newPassword) => {
    const { data } = await api.post('/auth/reset-password', { email, otp, newPassword })
    _setToken(data.token)
    setUser(data.user)
    toast.success('Password reset successfully!')
    return data
  }

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = () => {
    _clearToken()
    setUser(null)
    toast.success('Logged out successfully')
  }

  return (
    <AuthContext.Provider value={{
      user, loading,
      login, register, verifyOTP, resendOTP,
      googleLogin, logout,
      sendPhoneOTP, verifyPhoneOTP,
      forgotPassword, resetPassword,
      isAdmin: user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

// import { createContext, useContext, useState, useEffect } from 'react'
// import api from '../services/api'
// import toast from 'react-hot-toast'

// const AuthContext = createContext(null)

// export function AuthProvider({ children }) {
//   const [user, setUser]       = useState(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const token = localStorage.getItem('taasa_token')
//     if (token) {
//       api.defaults.headers.common['Authorization'] = `Bearer ${token}`
//       api.get('/auth/me')
//         .then(res => setUser(res.data.user))
//         .catch(() => { localStorage.removeItem('taasa_token'); delete api.defaults.headers.common['Authorization'] })
//         .finally(() => setLoading(false))
//     } else {
//       setLoading(false)
//     }
//   }, [])

//   const login = async (email, password) => {
//     const { data } = await api.post('/auth/login', { email, password })
//     localStorage.setItem('taasa_token', data.token)
//     api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
//     setUser(data.user)
//     toast.success(`Welcome back, ${data.user.name}!`)
//     return data
//   }

//   const register = async (name, email, phone, password) => {
//     const { data } = await api.post('/auth/register', { name, email, phone, password })
//     return data
//   }

//   const verifyOTP = async (email, otp) => {
//     const { data } = await api.post('/auth/verify-otp', { email, otp })
//     localStorage.setItem('taasa_token', data.token)
//     api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
//     setUser(data.user)
//     toast.success('Email verified successfully!')
//     return data
//   }

//   const googleLogin = async (googleData) => {
//     const { data } = await api.post('/auth/google', googleData)
//     localStorage.setItem('taasa_token', data.token)
//     api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
//     setUser(data.user)
//     toast.success(`Welcome, ${data.user.name}!`)
//     return data
//   }

//   const logout = () => {
//     localStorage.removeItem('taasa_token')
//     delete api.defaults.headers.common['Authorization']
//     setUser(null)
//     toast.success('Logged out successfully')
//   }

//   const sendPhoneOTP = async (phone) => {
//     const { data } = await api.post('/auth/send-phone-otp', { phone })
//     return data
//   }

//   const verifyPhoneOTP = async (phone, otp) => {
//     const { data } = await api.post('/auth/verify-phone-otp', { phone, otp })
//     localStorage.setItem('taasa_token', data.token)
//     api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
//     setUser(data.user)
//     toast.success('Phone verified successfully!')
//     return data
//   }

//   const forgotPassword = async (email) => {
//     const { data } = await api.post('/auth/forgot-password', { email })
//     return data
//   }

//   const resetPassword = async (email, otp, newPassword) => {
//     const { data } = await api.post('/auth/reset-password', { email, otp, newPassword })
//     localStorage.setItem('taasa_token', data.token)
//     api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
//     setUser(data.user)
//     toast.success('Password reset successfully!')
//     return data
//   }

//   return (
//     <AuthContext.Provider value={{
//       user, loading,
//       login, register, verifyOTP, googleLogin, logout,
//       sendPhoneOTP, verifyPhoneOTP, forgotPassword, resetPassword,
//       isAdmin: user?.role === 'admin',
//     }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export const useAuth = () => useContext(AuthContext)
