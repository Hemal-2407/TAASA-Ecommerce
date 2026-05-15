import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight, ChevronLeft, RefreshCw } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const { forgotPassword, resetPassword } = useAuth()
  const navigate = useNavigate()

  const [step,    setStep]    = useState(1)
  const [email,   setEmail]   = useState('')
  const [otp,     setOtp]     = useState('')
  const [pwd,     setPwd]     = useState('')
  const [show,    setShow]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [devOTP,  setDevOTP]  = useState('')

  const handleSendOTP = async (e) => {
    e.preventDefault()
    if (!email) return toast.error('Email is required')
    setLoading(true)
    try {
      const data = await forgotPassword(email)
      setStep(2)
      if (data.otp) {
        setDevOTP(data.otp)
        setOtp(data.otp)
        toast.success(`OTP sent! (Dev: ${data.otp})`)
      } else {
        toast.success('Password reset OTP sent to your email')
      }
    } catch (err) {
      toast.error(err.message)
    } finally { setLoading(false) }
  }

  const handleReset = async (e) => {
    e.preventDefault()
    if (!otp || otp.length !== 6) return toast.error('Enter the 6-digit OTP')
    if (pwd.length < 6) return toast.error('Password must be at least 6 characters')
    setLoading(true)
    try {
      await resetPassword(email, otp, pwd)
      toast.success('Password reset successfully!')
      navigate('/')
    } catch (err) {
      toast.error(err.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gold mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to login
        </Link>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold text-navy mb-1">
              {step === 1 ? 'Forgot Password' : 'Reset Password'}
            </h1>
            <p className="text-gray-400 text-sm">
              {step === 1
                ? 'Enter your email to receive a reset OTP'
                : `Enter the OTP sent to ${email}`}
            </p>
          </div>

          {step === 1 ? (
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input required type="email" placeholder="Your email address"
                  value={email} onChange={e => setEmail(e.target.value)} className="input-field pl-10" />
              </div>
              <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
                {loading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Sending...</> : <>Send OTP <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>
          ) : (
            <form onSubmit={handleReset} className="space-y-4">
              {devOTP && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center">
                  <p className="text-xs text-blue-500 font-medium mb-1">Dev mode OTP</p>
                  <p className="text-blue-700 font-mono font-bold text-xl tracking-widest">{devOTP}</p>
                </div>
              )}
              <input required maxLength={6} placeholder="6-digit OTP"
                value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                className="input-field text-center text-2xl tracking-widest font-mono" />
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input required type={show ? 'text' : 'password'} placeholder="New password (min 6 chars)"
                  value={pwd} onChange={e => setPwd(e.target.value)} className="input-field pl-10 pr-10" />
                <button type="button" onClick={() => setShow(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
                {loading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Resetting...</> : <>Reset Password <ArrowRight className="w-4 h-4" /></>}
              </button>
              <button type="button" onClick={() => { setStep(1); setOtp(''); setDevOTP('') }}
                className="w-full text-sm text-gray-400 hover:text-gold transition-colors text-center">
                ← Resend OTP to different email
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

// import { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { Mail, Lock, Eye, EyeOff, ArrowRight, ChevronLeft } from 'lucide-react'
// import { useAuth } from '../context/AuthContext'
// import toast from 'react-hot-toast'

// export default function ForgotPassword() {
//   const { forgotPassword, resetPassword } = useAuth()
//   const navigate = useNavigate()
//   const [step, setStep]   = useState(1)
//   const [email, setEmail] = useState('')
//   const [otp, setOtp]     = useState('')
//   const [pwd, setPwd]     = useState('')
//   const [show, setShow]   = useState(false)
//   const [loading, setLoading] = useState(false)

//   const handleSendOTP = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     try { await forgotPassword(email); setStep(2); toast.success('OTP sent to email!') }
//     catch (err) { toast.error(err.message) }
//     finally { setLoading(false) }
//   }

//   const handleReset = async (e) => {
//     e.preventDefault()
//     if (pwd.length < 6) return toast.error('Password must be at least 6 characters')
//     setLoading(true)
//     try { await resetPassword(email, otp, pwd); navigate('/') }
//     catch (err) { toast.error(err.message) }
//     finally { setLoading(false) }
//   }

//   return (
//     <div className="min-h-screen bg-cream flex items-center justify-center p-6">
//       <div className="w-full max-w-md">
//         <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gold mb-8"><ChevronLeft className="w-4 h-4" /> Back to login</Link>
//         <div className="bg-white rounded-3xl shadow-lg p-8">
//           <h1 className="font-display text-2xl font-bold text-navy mb-2">{step === 1 ? 'Forgot Password' : 'Reset Password'}</h1>
//           <p className="text-gray-500 text-sm mb-8">{step === 1 ? 'Enter your email to receive an OTP' : `Enter OTP sent to ${email}`}</p>
//           {step === 1 ? (
//             <form onSubmit={handleSendOTP} className="space-y-4">
//               <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//                 <input required type="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} className="input-field pl-10" /></div>
//               <button type="submit" disabled={loading} className="btn-gold w-full justify-center">{loading ? 'Sending...' : 'Send OTP'} <ArrowRight className="w-4 h-4" /></button>
//             </form>
//           ) : (
//             <form onSubmit={handleReset} className="space-y-4">
//               <input required maxLength={6} placeholder="6-digit OTP" value={otp} onChange={e => setOtp(e.target.value.replace(/\D/,''))} className="input-field text-center text-2xl tracking-widest font-mono" />
//               <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//                 <input required type={show ? 'text' : 'password'} placeholder="New password" value={pwd} onChange={e => setPwd(e.target.value)} className="input-field pl-10 pr-10" />
//                 <button type="button" onClick={() => setShow(v=>!v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
//                   {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button></div>
//               <button type="submit" disabled={loading} className="btn-gold w-full justify-center">{loading ? 'Resetting...' : 'Reset Password'} <ArrowRight className="w-4 h-4" /></button>
//               <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-gray-500 hover:text-gold">← Resend OTP</button>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }
