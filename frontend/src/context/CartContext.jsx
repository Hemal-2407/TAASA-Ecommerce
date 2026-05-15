import { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('taasa_cart') || '[]') } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('taasa_cart', JSON.stringify(items))
  }, [items])

  const addToCart = (product, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i._id === product._id)
      if (existing) {
        toast.success('Quantity updated')
        return prev.map(i => i._id === product._id ? { ...i, quantity: i.quantity + qty } : i)
      }
      toast.success('Added to cart!')
      return [...prev, { ...product, quantity: qty }]
    })
  }

  const removeFromCart = (id) => {
    setItems(prev => prev.filter(i => i._id !== id))
    toast.success('Removed from cart')
  }

  const updateQuantity = (id, qty) => {
    if (qty < 1) return removeFromCart(id)
    setItems(prev => prev.map(i => i._id === id ? { ...i, quantity: qty } : i))
  }

  const clearCart = () => setItems([])

  const totalItems    = items.reduce((s, i) => s + i.quantity, 0)
  const totalPrice    = items.reduce((s, i) => s + (i.discountPrice || i.price) * i.quantity, 0)
  const taxPrice      = Math.round(totalPrice * 0.18)
  const shippingPrice = totalPrice > 50000 ? 0 : 999
  const grandTotal    = totalPrice + taxPrice + shippingPrice

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, taxPrice, shippingPrice, grandTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
