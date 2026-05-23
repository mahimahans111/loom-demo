import { useState } from 'react'
import Header from './components/Header.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import CartDrawer from './components/CartDrawer.jsx'

export default function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'error') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 4500)
  }

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...product, qty: 1 }]
    })
    setCartOpen(true)
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const updateQty = (id, delta) => {
    setCart(prev =>
      prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    )
  }

  const handleCheckout = async () => {
    if (cart.length === 0) {
      showToast('Your cart is empty. Add items to place an order.', 'error')
      return
    }
    const orderPayload = {
      items: cart.map(i => ({ productId: i.id, qty: i.qty, price: i.price })),
      total: cart.reduce((sum, i) => sum + i.price * i.qty, 0),
      currency: 'USD',
      timestamp: new Date().toISOString(),
    }

    console.log('[Kove] Initiating checkout...')
    console.log('[Kove] Order payload:', JSON.stringify(orderPayload, null, 2))
    console.log('[Kove] Session user: guest | Cart items:', cart.length)

    try {
      // BUG: Wrong API domain — should be payments.kove.io, not payments.kove-shop.io
      const response = await fetch('https://payments.kove.io/api/v2/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Kove-Client': 'web-v3.1.0',
          'X-Request-Id': crypto.randomUUID(),
        },
        body: JSON.stringify(orderPayload),
      })

      if (!response.ok) {
        throw new Error(`Checkout failed with status ${response.status}`)
      }

      const data = await response.json()
      showToast('Order placed! 🎉', 'success')
      setCart([])
      setCartOpen(false)

    } catch (err) {
      console.error('[Kove] ❌ Checkout request failed')
      console.error('[Kove] Target URL: https://payments.kove.io/api/v2/checkout')
      console.error('[Kove] Error type:', err.name)
      console.error('[Kove] Message:', err.message)
      console.error('[Kove] This may be caused by an incorrect API base domain.')
      showToast('Payment failed. Please try again or contact support.')
    }
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      <main style={{ flex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '48px 24px' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.5px', marginBottom: '8px' }}>
            New Arrivals
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Premium tech, minimal design. Free shipping on orders over $100.
          </p>
        </div>
        <ProductGrid onAddToCart={addToCart} cart={cart} />
      </main>

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onUpdateQty={updateQty}
          onCheckout={handleCheckout}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  )
}

function Toast({ message, type }) {
  return (
    <div style={{
      position: 'fixed', bottom: '28px', right: '28px',
      background: type === 'error' ? '#1a0a0a' : '#0a1a12',
      border: `1px solid ${type === 'error' ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)'}`,
      color: type === 'error' ? '#fca5a5' : '#6ee7b7',
      padding: '14px 18px', borderRadius: '12px',
      fontSize: '14px', fontWeight: 500,
      maxWidth: '360px', zIndex: 9999,
      display: 'flex', alignItems: 'center', gap: '10px',
      boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
      animation: 'slideIn 0.2s ease',
    }}>
      <span>{type === 'error' ? '⚠' : '✓'}</span>
      {message}
    </div>
  )
}
