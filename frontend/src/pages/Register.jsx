// Register.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, User, Mail, Phone, Lock, ArrowRight, ChevronLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Register() {
  const navigate = useNavigate()
  const { register, verifyOTP } = useAuth()
  const [step, setStep]     = useState(1)
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm]     = useState({ name: '', email: '', phone: '', password: '' })
  const [otp, setOtp]       = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters')
    setLoading(true)
    try {
      await register(form.name, form.email, form.phone, form.password)
      setStep(2)
      toast.success('OTP sent to your email!')
    } catch (err) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await verifyOTP(form.email, otp)
      navigate('/', { replace: true })
    } catch (err) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gold mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to home
        </Link>
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-navy font-display font-bold text-2xl">T</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-navy">{step === 1 ? 'Create Account' : 'Verify Email'}</h1>
            <p className="text-gray-500 text-sm mt-1">{step === 1 ? 'Join Taasa UPVC today' : `OTP sent to ${form.email}`}</p>
          </div>

          {step === 1 ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input required placeholder="Full Name" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className="input-field pl-10" /></div>
              <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input required type="email" placeholder="Email Address" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className="input-field pl-10" /></div>
              <div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="tel" placeholder="Phone (optional)" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} className="input-field pl-10" /></div>
              <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input required type={showPwd ? 'text' : 'password'} placeholder="Password (min 6 chars)" value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))} className="input-field pl-10 pr-10" />
                <button type="button" onClick={() => setShowPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button></div>
              <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
                {loading ? 'Creating account...' : 'Create Account'} <ArrowRight className="w-4 h-4" /></button>
              <p className="text-center text-sm text-gray-500">Already have an account? <Link to="/login" className="text-gold font-semibold hover:underline">Sign In</Link></p>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <input required maxLength={6} placeholder="Enter 6-digit OTP" value={otp} onChange={e => setOtp(e.target.value.replace(/\D/,''))} className="input-field text-center text-2xl tracking-widest font-mono" />
              <button type="submit" disabled={loading} className="btn-gold w-full justify-center">
                {loading ? 'Verifying...' : 'Verify & Continue'} <ArrowRight className="w-4 h-4" /></button>
              <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-gray-500 hover:text-gold">← Back</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
