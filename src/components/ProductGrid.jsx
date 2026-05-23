import ProductCard from './ProductCard.jsx'
import { Headphones, Keyboard, Monitor, Cable, Lamp, Cpu } from 'lucide-react'

export const PRODUCTS = [
  {
    id: 'kove-anc-1',
    name: 'Kove ANC Headphones',
    subtitle: 'Active noise cancellation · 40hr battery',
    price: 199,
    tag: 'Best Seller',
    tagColor: '#7c3aed',
    icon: Headphones,
    bg: 'linear-gradient(135deg, #1a0533 0%, #2d0a66 100%)',
    iconColor: '#c084fc',
  },
  {
    id: 'kove-kb-pro',
    name: 'Pro Mechanical Keyboard',
    subtitle: 'Low-profile red switches · RGB backlit',
    price: 149,
    tag: 'New',
    tagColor: '#0ea5e9',
    icon: Keyboard,
    bg: 'linear-gradient(135deg, #020f1f 0%, #0c2a4a 100%)',
    iconColor: '#38bdf8',
  },
  {
    id: 'kove-stand-xl',
    name: 'Laptop Stand XL',
    subtitle: 'Adjustable height · Aluminium alloy',
    price: 89,
    tag: null,
    icon: Monitor,
    bg: 'linear-gradient(135deg, #0f1a0a 0%, #1a3312 100%)',
    iconColor: '#4ade80',
  },
  {
    id: 'kove-hub-7',
    name: '7-in-1 USB-C Hub',
    subtitle: '4K HDMI · 100W PD · SD card · 3× USB-A',
    price: 79,
    tag: 'Sale',
    tagColor: '#ef4444',
    icon: Cpu,
    bg: 'linear-gradient(135deg, #1a0f00 0%, #3d2400 100%)',
    iconColor: '#fb923c',
  },
  {
    id: 'kove-lamp-arc',
    name: 'Arc Desk Lamp',
    subtitle: 'Touch dimming · Wireless charging base',
    price: 129,
    tag: null,
    icon: Lamp,
    bg: 'linear-gradient(135deg, #0f0a1a 0%, #1f1440 100%)',
    iconColor: '#e879f9',
  },
  {
    id: 'kove-cable-kit',
    name: 'Cable Kit Pro',
    subtitle: '12× braided cables · Magnetic organiser',
    price: 39,
    tag: null,
    icon: Cable,
    bg: 'linear-gradient(135deg, #0a1212 0%, #0f2626 100%)',
    iconColor: '#2dd4bf',
  },
]

export default function ProductGrid({ onAddToCart, cart }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '20px',
    }}>
      {PRODUCTS.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          inCart={cart.some(i => i.id === product.id)}
        />
      ))}
    </div>
  )
}
