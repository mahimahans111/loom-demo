import { useState } from 'react'
import { X, Plus, Minus, Trash2, ShoppingBag, Lock, Loader } from 'lucide-react'

export default function CartDrawer({ cart, onClose, onRemove, onUpdateQty, onCheckout }) {
  const [loading, setLoading] = useState(false)
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = subtotal >= 100 ? 0 : 9.99
  const total = subtotal + shipping

  const handleCheckout = async () => {
    if (loading) return
    setLoading(true)
    try {
      await onCheckout()
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(4px)',
          zIndex: 200,
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: '420px', maxWidth: '100vw',
        background: 'var(--surface)',
        borderLeft: '1px solid var(--border)',
        zIndex: 201,
        display: 'flex', flexDirection: 'column',
        animation: 'drawerIn 0.28s cubic-bezier(0.32, 0.72, 0, 1)',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 24px',
          borderBottom: '1px solid var(--border)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={18} color="var(--text)" />
            <span style={{ fontSize: '16px', fontWeight: 700 }}>Your Cart</span>
            <span style={{
              fontSize: '12px', fontWeight: 600,
              background: 'var(--accent-light)', color: 'var(--accent-2)',
              padding: '2px 8px', borderRadius: '20px',
            }}>
              {cart.reduce((s, i) => s + i.qty, 0)} items
            </span>
          </div>
          <button onClick={onClose} style={{
            background: 'var(--surface-2)', border: '1px solid var(--border)',
            borderRadius: '8px', width: 32, height: 32,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-muted)', cursor: 'pointer',
          }}>
            <X size={15} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {cart.length === 0 ? (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', height: '100%', gap: '12px',
              color: 'var(--text-muted)',
            }}>
              <ShoppingBag size={40} strokeWidth={1} />
              <p style={{ fontSize: '14px' }}>Your cart is empty</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {cart.map(item => (
                <div key={item.id} style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  background: 'var(--surface-2)', border: '1px solid var(--border)',
                  borderRadius: '12px', padding: '14px',
                }}>
                  {/* Icon thumbnail */}
                  <div style={{
                    width: 52, height: 52, borderRadius: '10px',
                    background: item.bg, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <item.icon size={24} color={item.iconColor} strokeWidth={1.3} />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px', color: 'var(--text)' }}>
                      {item.name}
                    </p>
                    <p style={{ fontSize: '13px', color: 'var(--accent-2)', fontWeight: 600 }}>
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>

                  {/* Qty controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button onClick={() => onUpdateQty(item.id, -1)} style={{
                      width: 26, height: 26, borderRadius: '6px',
                      background: 'var(--surface)', border: '1px solid var(--border)',
                      color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Minus size={12} />
                    </button>
                    <span style={{ fontSize: '13px', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>
                      {item.qty}
                    </span>
                    <button onClick={() => onUpdateQty(item.id, 1)} style={{
                      width: 26, height: 26, borderRadius: '6px',
                      background: 'var(--surface)', border: '1px solid var(--border)',
                      color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Plus size={12} />
                    </button>
                    <button onClick={() => onRemove(item.id)} style={{
                      width: 26, height: 26, borderRadius: '6px',
                      background: 'var(--red-light)', border: '1px solid rgba(239,68,68,0.2)',
                      color: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginLeft: '4px',
                    }}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{
            padding: '20px 24px',
            borderTop: '1px solid var(--border)',
            flexShrink: 0,
            background: 'var(--surface)',
          }}>
            {/* Summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-muted)' }}>
                <span>Shipping</span>
                <span style={{ color: subtotal >= 100 ? 'var(--green)' : 'var(--text-muted)' }}>
                  {subtotal >= 100 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                fontSize: '16px', fontWeight: 700, color: 'var(--text)',
                paddingTop: '10px', borderTop: '1px solid var(--border)',
              }}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout button — this is the buggy one */}
            <button
              onClick={handleCheckout}
              disabled={loading}
              style={{
                width: '100%', padding: '14px',
                borderRadius: '12px',
                background: loading
                  ? 'rgba(124,58,237,0.5)'
                  : 'linear-gradient(135deg, #7c3aed, #a855f7)',
                border: 'none', color: '#fff',
                fontSize: '15px', fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                letterSpacing: '0.01em',
                transition: 'opacity 0.2s',
              }}
            >
              {loading ? (
                <>
                  <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} />
                  Processing...
                </>
              ) : (
                <>
                  <Lock size={15} />
                  Place Order · ${total.toFixed(2)}
                </>
              )}
            </button>

            <p style={{ fontSize: '11px', color: 'var(--text-dim)', textAlign: 'center', marginTop: '10px' }}>
              SSL encrypted · 30-day returns
            </p>
          </div>
        )}
      </div>
    </>
  )
}
