import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, taxPrice, shippingPrice, grandTotal } = useCart()

  if (!items.length) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
      <ShoppingBag className="w-20 h-20 text-gray-200 mb-6" />
      <h2 className="font-display text-2xl font-bold text-navy mb-2">Your cart is empty</h2>
      <p className="text-gray-500 mb-8">Browse our products and add something you love.</p>
      <Link to="/products" className="btn-gold">Browse Products <ArrowRight className="w-4 h-4" /></Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-10">
        <div className="container-custom">
          <h1 className="font-display text-3xl font-bold text-white">Shopping Cart</h1>
          <p className="text-cream/60 mt-1">{items.length} item{items.length > 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Items */}
          <div className="flex-1 space-y-4">
            {items.map(item => (
              <div key={item._id} className="bg-white rounded-2xl p-5 flex gap-4 items-start shadow-sm">
                <Link to={`/products/${item.slug}`} className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.images?.[0]?.url || 'https://via.placeholder.com/80'} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item.slug}`} className="font-display font-semibold text-navy hover:text-gold transition-colors line-clamp-2 text-sm">{item.name}</Link>
                  <p className="text-xs text-gray-400 mt-0.5">{item.category?.name}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gold/20 flex items-center justify-center transition-colors">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-semibold text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gold/20 flex items-center justify-center transition-colors">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-navy">₹{((item.discountPrice || item.price) * item.quantity).toLocaleString()}</span>
                      <button onClick={() => removeFromCart(item._id)} className="text-gray-300 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-display font-semibold text-navy text-lg mb-5">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-medium">₹{totalPrice.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">GST (18%)</span><span className="font-medium">₹{taxPrice.toLocaleString()}</span></div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  {shippingPrice === 0 ? <span className="text-green-600 font-medium">FREE</span> : <span className="font-medium">₹{shippingPrice.toLocaleString()}</span>}
                </div>
                {shippingPrice > 0 && <p className="text-xs text-gray-400 flex items-center gap-1"><Tag className="w-3 h-3" />Free shipping on orders above ₹50,000</p>}
                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base">
                  <span>Total</span><span className="text-gold">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>
              <Link to="/checkout" className="btn-gold w-full justify-center mt-6">
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/products" className="block text-center text-sm text-gray-500 hover:text-gold mt-3 transition-colors">← Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
