import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, ArrowRight, ChevronLeft, RefreshCw } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
// import { GoogleLogin } from '@react-oauth/google';

// <GoogleLogin
//   onSuccess={(credentialResponse) => {
//     console.log(credentialResponse);
//   }}
//   onError={() => {
//     console.log('Login Failed');
//   }}
// />


export default function Login() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const { login, sendPhoneOTP, verifyPhoneOTP, googleLogin } = useAuth()
  const from = location.state?.from?.pathname || '/'

  const [tab,     setTab]     = useState('email')   // email | phone | social
  const [step,    setStep]    = useState(1)          // 1=enter, 2=otp
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [phone,    setPhone]    = useState('')
  const [otp,      setOtp]      = useState('')
  const [devOTP,   setDevOTP]   = useState('')  // shown in dev mode

  const handleEmailLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) return toast.error('Email and password are required')
    setLoading(true)
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(err.message)
    } finally { setLoading(false) }
  }

  const handleSendPhoneOTP = async (e) => {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (digits.length !== 10) return toast.error('Enter a valid 10-digit phone number')
    setLoading(true)
    try {
      const data = await sendPhoneOTP('+91' + digits)
      setStep(2)
      if (data.otp) {
        setDevOTP(data.otp)
        setOtp(data.otp)
        toast.success(`OTP sent! (Dev mode: ${data.otp})`)
      } else {
        toast.success('OTP sent to your phone')
      }
    } catch (err) {
      toast.error(err.message)
    } finally { setLoading(false) }
  }

  const handleVerifyPhoneOTP = async (e) => {
    e.preventDefault()
    if (!otp || otp.length !== 6) return toast.error('Enter the 6-digit OTP')
    setLoading(true)
    try {
      await verifyPhoneOTP('+91' + phone.replace(/\D/g, ''), otp)
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(err.message)
    } finally { setLoading(false) }
  }

  const handleGoogleLogin = () => {
    toast('Google login: Configure GOOGLE_CLIENT_ID in .env and use @react-oauth/google', { icon: 'ℹ️', duration: 4000 })
  }

  const switchTab = (t) => { setTab(t); setStep(1); setDevOTP(''); setOtp('') }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-navy relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="relative text-center max-w-sm">
          <div className="w-20 h-20 bg-gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <span className="text-navy font-display font-bold text-4xl">T</span>
          </div>
          <h2 className="font-display text-4xl font-bold text-white mb-3">Welcome Back</h2>
          <p className="text-cream/60 text-lg mb-10">to Taasa UPVC Profile Solutions</p>
          <div className="grid grid-cols-2 gap-4">
            {[['500+', 'Happy Clients'], ['20+', 'Years Experience'], ['50+', 'Products'], ['10yr', 'Warranty']].map(([n, l]) => (
              <div key={l} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="font-display text-2xl font-bold text-gold">{n}</div>
                <div className="text-cream/50 text-xs mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gold mb-8 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to home
          </Link>

          <h1 className="font-display text-3xl font-bold text-navy mb-2">Sign In</h1>
          <p className="text-gray-500 mb-8 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-gold font-semibold hover:underline">Create one free</Link>
          </p>

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            {[['email', 'Email'], ['phone', 'Phone OTP']].map(([t, l]) => (
              <button key={t} onClick={() => switchTab(t)}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${tab === t ? 'bg-white text-navy shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
                {l}
              </button>
            ))}
          </div>

          {/* Email/Password */}
          {tab === 'email' && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" required placeholder="Email address" value={email}
                  onChange={e => setEmail(e.target.value)} className="input-field pl-10" />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type={showPwd ? 'text' : 'password'} required placeholder="Password"
                  value={password} onChange={e => setPassword(e.target.value)} className="input-field pl-10 pr-10" />
                <button type="button" onClick={() => setShowPwd(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-sm text-gold hover:underline">Forgot password?</Link>
              </div>
              <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
                {loading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Signing in...</> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>
          )}

          {/* Phone OTP */}
          {tab === 'phone' && (
            step === 1 ? (
              <form onSubmit={handleSendPhoneOTP} className="space-y-4">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">+91</span>
                  <input type="tel" required maxLength={10} placeholder="10-digit mobile number"
                    value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="input-field pl-12" />
                </div>
                <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
                  {loading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Sending OTP...</> : <>Send OTP <ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyPhoneOTP} className="space-y-4">
                <p className="text-sm text-gray-500 text-center">OTP sent to <strong>+91 {phone}</strong></p>
                {devOTP && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center">
                    <p className="text-xs text-blue-500 font-medium">Dev mode — OTP auto-filled</p>
                    <p className="text-blue-700 font-mono font-bold text-lg tracking-widest">{devOTP}</p>
                  </div>
                )}
                <input type="text" required maxLength={6} placeholder="Enter 6-digit OTP"
                  value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="input-field text-center text-2xl tracking-widest font-mono" />
                <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
                  {loading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Verifying...</> : <>Verify OTP <ArrowRight className="w-4 h-4" /></>}
                </button>
                <button type="button" onClick={() => { setStep(1); setOtp(''); setDevOTP('') }}
                  className="w-full text-sm text-gray-400 hover:text-gold transition-colors">
                  ← Change number
                </button>
              </form>
            )
          )}

          {/* Social login */}
          {/* {tab === 'social' && (
            <div className="space-y-3">
              <button onClick={handleGoogleLogin}
                className="w-full flex items-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-gold hover:bg-gold/5 transition-all font-medium text-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>
              <button onClick={() => toast('Facebook login: Configure FACEBOOK_APP_ID in .env', { icon: 'ℹ️' })}
                className="w-full flex items-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all font-medium text-sm">
                <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Continue with Facebook
              </button>
              <p className="text-xs text-gray-400 text-center pt-2">
                Social login requires OAuth configuration in <code className="bg-gray-100 px-1 rounded">.env</code>
              </p>
            </div>
          )}*/}
        </div>
      </div>
    </div> 
  )
}

// import { useState } from 'react'
// import { Link, useNavigate, useLocation } from 'react-router-dom'
// import { Eye, EyeOff, Mail, Lock, Phone, ArrowRight, ChevronLeft } from 'lucide-react'
// import { useAuth } from '../context/AuthContext'
// import toast from 'react-hot-toast'

// export default function Login() {
//   const navigate = useNavigate()
//   const location = useLocation()
//   const { login, sendPhoneOTP, verifyPhoneOTP, googleLogin } = useAuth()
//   const from = location.state?.from || '/'

//   const [tab, setTab]         = useState('email') // email | phone | google
//   const [step, setStep]       = useState(1)       // 1=enter, 2=otp
//   const [showPwd, setShowPwd] = useState(false)
//   const [loading, setLoading] = useState(false)

//   const [email, setEmail]   = useState('')
//   const [password, setPassword] = useState('')
//   const [phone, setPhone]   = useState('')
//   const [otp, setOtp]       = useState('')

//   const handleEmailLogin = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     try {
//       await login(email, password)
//       navigate(from, { replace: true })
//     } catch (err) { toast.error(err.message) }
//     finally { setLoading(false) }
//   }

//   const handleSendPhoneOTP = async (e) => {
//     e.preventDefault()
//     if (!/^[6-9]\d{9}$/.test(phone)) return toast.error('Enter valid 10-digit phone number')
//     setLoading(true)
//     try {
//       await sendPhoneOTP('+91' + phone)
//       setStep(2)
//       toast.success('OTP sent!')
//     } catch (err) { toast.error(err.message) }
//     finally { setLoading(false) }
//   }

//   const handleVerifyPhoneOTP = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     try {
//       await verifyPhoneOTP('+91' + phone, otp)
//       navigate(from, { replace: true })
//     } catch (err) { toast.error(err.message) }
//     finally { setLoading(false) }
//   }

//   const handleGoogleLogin = () => {
//     // In production, use @react-oauth/google or Firebase Google Auth
//     toast('Google login requires OAuth setup. See README.', { icon: 'ℹ️' })
//   }

//   return (
//     <div className="min-h-screen bg-cream flex">
//       {/* Left panel */}
//       <div className="hidden lg:flex lg:w-1/2 bg-navy relative overflow-hidden items-center justify-center p-12">
//         <div className="absolute inset-0 bg-hero-pattern opacity-30" />
//         <div className="relative text-center">
//           <div className="w-20 h-20 bg-gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
//             <span className="text-navy font-display font-bold text-4xl">T</span>
//           </div>
//           <h2 className="font-display text-4xl font-bold text-white mb-3">Welcome Back</h2>
//           <p className="text-cream/60 text-lg">to Taasa UPVC Profile Solutions</p>
//           <div className="mt-12 grid grid-cols-2 gap-4">
//             {[['500+', 'Happy Clients'], ['20+', 'Years Experience'], ['50+', 'Products'], ['10yr', 'Warranty']].map(([n, l]) => (
//               <div key={l} className="bg-white/5 border border-white/10 rounded-xl p-4">
//                 <div className="font-display text-2xl font-bold text-gold">{n}</div>
//                 <div className="text-cream/50 text-xs mt-1">{l}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Right panel */}
//       <div className="flex-1 flex items-center justify-center p-6">
//         <div className="w-full max-w-md">
//           <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gold mb-8 transition-colors">
//             <ChevronLeft className="w-4 h-4" /> Back to home
//           </Link>

//           <h1 className="font-display text-3xl font-bold text-navy mb-2">Sign In</h1>
//           <p className="text-gray-500 mb-8">Don't have an account? <Link to="/register" className="text-gold font-semibold hover:underline">Create one</Link></p>

//           {/* Tabs */}
//           <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
//             {[['email', 'Email'], ['phone', 'Phone OTP'], ['google', 'Google']].map(([t, l]) => (
//               <button key={t} onClick={() => { setTab(t); setStep(1) }}
//                 className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${tab === t ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
//                 {l}
//               </button>
//             ))}
//           </div>

//           {/* Email/Password */}
//           {tab === 'email' && (
//             <form onSubmit={handleEmailLogin} className="space-y-4">
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//                 <input type="email" required placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} className="input-field pl-10" />
//               </div>
//               <div className="relative">
//                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//                 <input type={showPwd ? 'text' : 'password'} required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="input-field pl-10 pr-10" />
//                 <button type="button" onClick={() => setShowPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
//                   {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//                 </button>
//               </div>
//               <div className="flex justify-end">
//                 <Link to="/forgot-password" className="text-sm text-gold hover:underline">Forgot password?</Link>
//               </div>
//               <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
//                 {loading ? 'Signing in...' : 'Sign In'} <ArrowRight className="w-4 h-4" />
//               </button>
//             </form>
//           )}

//           {/* Phone OTP */}
//           {tab === 'phone' && (
//             <>
//               {step === 1 ? (
//                 <form onSubmit={handleSendPhoneOTP} className="space-y-4">
//                   <div className="relative">
//                     <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">+91</div>
//                     <input type="tel" required maxLength={10} placeholder="10-digit mobile number" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/, ''))} className="input-field pl-12" />
//                   </div>
//                   <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
//                     {loading ? 'Sending OTP...' : 'Send OTP'} <ArrowRight className="w-4 h-4" />
//                   </button>
//                 </form>
//               ) : (
//                 <form onSubmit={handleVerifyPhoneOTP} className="space-y-4">
//                   <p className="text-sm text-gray-500">OTP sent to +91 {phone}</p>
//                   <input type="text" required maxLength={6} placeholder="Enter 6-digit OTP" value={otp} onChange={e => setOtp(e.target.value.replace(/\D/, ''))} className="input-field text-center text-2xl tracking-widest font-mono" />
//                   <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
//                     {loading ? 'Verifying...' : 'Verify OTP'} <ArrowRight className="w-4 h-4" />
//                   </button>
//                   <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-gray-500 hover:text-gold transition-colors">← Change number</button>
//                 </form>
//               )}
//             </>
//           )}

//           {/* Google */}
//           {tab === 'google' && (
//             <div className="space-y-4">
//               <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-gold hover:bg-gold/5 transition-all font-medium text-sm">
//                 <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
//                 Continue with Google
//               </button>
//               {/* <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all font-medium text-sm">
//                 <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
//                 Continue with Facebook
//               </button> */}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }
