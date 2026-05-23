import { useState } from 'react'
import { ShoppingBag, Check } from 'lucide-react'

export default function ProductCard({ product, onAddToCart, inCart }) {
  const [adding, setAdding] = useState(false)
  const { icon: Icon, bg, iconColor, name, subtitle, price, tag, tagColor } = product

  const handleAdd = async () => {
    if (adding) return
    setAdding(true)
    await new Promise(r => setTimeout(r, 320))
    onAddToCart(product)
    setAdding(false)
  }

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: '16px',
      overflow: 'hidden',
      transition: 'border-color 0.2s, transform 0.2s',
      cursor: 'default',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = 'var(--border-hover)'
      e.currentTarget.style.transform = 'translateY(-2px)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = 'var(--border)'
      e.currentTarget.style.transform = 'translateY(0)'
    }}>
      {/* Product image area */}
      <div style={{
        height: '200px',
        background: bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}>
        <Icon size={72} color={iconColor} strokeWidth={1.2} />
        {tag && (
          <span style={{
            position: 'absolute', top: '14px', left: '14px',
            background: tagColor ? `${tagColor}22` : 'rgba(255,255,255,0.08)',
            color: tagColor || '#fff',
            border: `1px solid ${tagColor ? `${tagColor}44` : 'rgba(255,255,255,0.15)'}`,
            fontSize: '11px', fontWeight: 700,
            padding: '3px 10px', borderRadius: '20px',
            letterSpacing: '0.04em',
          }}>
            {tag}
          </span>
        )}
      </div>

      {/* Product info */}
      <div style={{ padding: '18px 20px 20px' }}>
        <div style={{ marginBottom: '12px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', marginBottom: '4px' }}>
            {name}
          </h3>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            {subtitle}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.5px' }}>
              ${price}
            </span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: '4px' }}>USD</span>
          </div>

          <button
            onClick={handleAdd}
            style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '9px 16px', borderRadius: '10px',
              background: inCart ? 'var(--green-light)' : 'var(--accent-light)',
              border: `1px solid ${inCart ? 'rgba(16,185,129,0.3)' : 'rgba(124,58,237,0.3)'}`,
              color: inCart ? 'var(--green)' : 'var(--accent-2)',
              fontSize: '13px', fontWeight: 600,
              cursor: adding ? 'wait' : 'pointer',
              transition: 'all 0.2s',
              opacity: adding ? 0.7 : 1,
            }}
          >
            {inCart ? (
              <><Check size={14} /> In cart</>
            ) : adding ? (
              <>
                <span style={{
                  width: '14px', height: '14px', border: '2px solid currentColor',
                  borderTopColor: 'transparent', borderRadius: '50%',
                  display: 'inline-block',
                  animation: 'spin 0.7s linear infinite',
                }} />
                Adding...
              </>
            ) : (
              <><ShoppingBag size={14} /> Add to cart</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
