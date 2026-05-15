import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreditCard, Smartphone, CheckCircle, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function Checkout() {
  const { items, grandTotal, totalPrice, taxPrice, shippingPrice, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [address, setAddress] = useState({ name: user?.name || '', phone: user?.phone || '', line1: '', line2: '', city: '', state: '', pincode: '' })
  const [loading, setLoading] = useState(false)

  const updateAddress = (field, val) => setAddress(a => ({ ...a, [field]: val }))

  const handleRazorpay = async () => {
    setLoading(true)
    try {
      // Create Razorpay order
      const { data } = await api.post('/payment/create-order', { amount: Number(totalPrice) })
      const rOrder = data.order

      const options = {
        key: data.key,
        amount: rOrder.amount,
        currency: 'INR',
        name: 'Taasa UPVC Profile Solutions',
        description: `Order for ${items.length} item(s)`,
        order_id: rOrder.id,
        prefill: { name: address.name, email: user.email, contact: address.phone },
        theme: { color: '#C9A84C' },
        handler: async (response) => {
          try {
            const orderData = {
              items: items.map(i => ({ product: i._id, name: i.name, image: i.images?.[0]?.url, price: i.discountPrice || i.price, quantity: i.quantity })),
              shippingAddress: address,
              itemsPrice: totalPrice,
              taxPrice,
              shippingPrice,
              totalPrice: grandTotal,
            }
            const { data: verified } = await api.post('/payment/verify', {
              razorpay_order_id:   response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature:  response.razorpay_signature,
              orderData,
            })
            clearCart()
            navigate('/order-success', { state: { order: verified.order } })
          } catch (err) { toast.error('Payment verification failed. Contact support.') }
        },
        modal: { ondismiss: () => setLoading(false) },
      }

      const rzp = new window.Razorpay(options)
      rzp.on('payment.failed', () => { toast.error('Payment failed. Please try again.'); setLoading(false) })
      rzp.open()
    } catch (err) {
      toast.error(err.message || 'Could not initiate payment')
      setLoading(false)
    }
  }

  if (!items.length) { navigate('/cart'); return null }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-10"><div className="container-custom"><h1 className="font-display text-3xl font-bold text-white">Checkout</h1></div></div>

      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Shipping form */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <h2 className="font-display text-xl font-bold text-navy mb-5">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Full Name *</label>
                  <input required value={address.name} onChange={e => updateAddress('name', e.target.value)} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Phone *</label>
                  <input required value={address.phone} onChange={e => updateAddress('phone', e.target.value)} className="input-field" /></div>
                <div className="sm:col-span-2"><label className="text-sm font-medium text-gray-600 mb-1 block">Address Line 1 *</label>
                  <input required value={address.line1} onChange={e => updateAddress('line1', e.target.value)} className="input-field" /></div>
                <div className="sm:col-span-2"><label className="text-sm font-medium text-gray-600 mb-1 block">Address Line 2</label>
                  <input value={address.line2} onChange={e => updateAddress('line2', e.target.value)} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">City *</label>
                  <input required value={address.city} onChange={e => updateAddress('city', e.target.value)} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">State *</label>
                  <input required value={address.state} onChange={e => updateAddress('state', e.target.value)} className="input-field" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">PIN Code *</label>
                  <input required value={address.pincode} onChange={e => updateAddress('pincode', e.target.value)} className="input-field" /></div>
              </div>
            </div>

            {/* Payment section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-display text-xl font-bold text-navy mb-5 flex items-center gap-2">
                <Lock className="w-5 h-5 text-gold" /> Secure Payment
              </h2>
              <div className="flex items-center gap-3 p-4 border-2 border-gold rounded-xl bg-gold/5 mb-4">
                <CheckCircle className="w-5 h-5 text-gold" />
                <div>
                  <div className="font-semibold text-navy text-sm">Razorpay — UPI / Card / Net Banking</div>
                  <div className="text-xs text-gray-400">Supports UPI, Credit/Debit cards, and Net Banking</div>
                </div>
              </div>
              <div className="flex gap-3 flex-wrap">
                {['UPI', 'Visa', 'MasterCard', 'RuPay', 'NetBanking'].map(m => (
                  <span key={m} className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">{m}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-display font-semibold text-navy text-lg mb-4">Order Summary</h3>
              <div className="space-y-3 max-h-52 overflow-auto mb-4">
                {items.map(item => (
                  <div key={item._id} className="flex gap-3">
                    <img src={item.images?.[0]?.url || 'https://via.placeholder.com/40'} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-navy line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-400">x{item.quantity}</p>
                    </div>
                    <span className="text-xs font-semibold text-navy whitespace-nowrap">₹{((item.discountPrice || item.price) * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">GST (18%)</span><span>₹{taxPrice.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className={shippingPrice === 0 ? 'text-green-600' : ''}>{shippingPrice === 0 ? 'FREE' : `₹${shippingPrice.toLocaleString()}`}</span></div>
                <div className="border-t pt-2 flex justify-between font-bold"><span>Total</span><span className="text-gold text-lg">₹{grandTotal.toLocaleString()}</span></div>
              </div>
              <button
                onClick={handleRazorpay}
                disabled={loading || !address.name || !address.line1 || !address.city || !address.pincode}
                className="btn-gold w-full justify-center mt-5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CreditCard className="w-4 h-4" />
                {loading ? 'Processing...' : `Pay ₹${grandTotal.toLocaleString()}`}
              </button>
              <p className="text-xs text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Secured by Razorpay
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
