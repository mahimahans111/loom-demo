import { ShoppingBag, Search, Zap } from 'lucide-react'

export default function Header({ cartCount, onCartClick }) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(10,10,15,0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '0 24px', height: '64px',
        display: 'flex', alignItems: 'center', gap: '32px',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: 'auto' }}>
          <div style={{
            width: 30, height: 30,
            background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={15} color="#fff" fill="#fff" />
          </div>
          <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.5px', color: 'var(--text)' }}>
            kove
          </span>
        </div>

        {/* Nav links */}
        {['Products', 'Collections', 'About', 'Support'].map(link => (
          <a key={link} href="#" style={{
            fontSize: '13px', fontWeight: 500,
            color: 'var(--text-muted)', textDecoration: 'none',
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => e.target.style.color = 'var(--text)'}
          onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
          >
            {link}
          </a>
        ))}

        {/* Search */}
        <button style={{
          background: 'none', border: 'none', color: 'var(--text-muted)',
          display: 'flex', alignItems: 'center', padding: '6px', cursor: 'pointer',
        }}>
          <Search size={18} />
        </button>

        {/* Cart */}
        <button
          onClick={onCartClick}
          style={{
            position: 'relative',
            display: 'flex', alignItems: 'center', gap: '8px',
            background: cartCount > 0 ? 'var(--accent-light)' : 'var(--surface-2)',
            border: `1px solid ${cartCount > 0 ? 'rgba(124,58,237,0.3)' : 'var(--border)'}`,
            borderRadius: '10px', padding: '8px 14px',
            color: cartCount > 0 ? 'var(--accent-2)' : 'var(--text-muted)',
            fontSize: '13px', fontWeight: 600, cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          <ShoppingBag size={16} />
          {cartCount > 0 ? `${cartCount} item${cartCount > 1 ? 's' : ''}` : 'Cart'}
          {cartCount > 0 && (
            <span style={{
              position: 'absolute', top: '-6px', right: '-6px',
              width: '18px', height: '18px', borderRadius: '50%',
              background: 'var(--accent)', color: '#fff',
              fontSize: '10px', fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid var(--bg)',
            }}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
