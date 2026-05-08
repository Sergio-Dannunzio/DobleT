import { NavLink } from 'react-router-dom'

const items = [
  { to: '/shop',    icon: 'storefront',    label: 'Shop' },
  { to: '/ppe',     icon: 'security',      label: 'PPE' },
  { to: '/carrito', icon: 'shopping_bag',  label: 'Carrito' },
  { to: '/cuenta',  icon: 'person',        label: 'Cuenta' },
]

export default function BottomNav() {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 w-full z-50 flex border-t-2"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderTopColor: 'var(--color-primary)',
        height: '64px',
      }}
    >
      {items.map(({ to, icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className="flex flex-col items-center justify-center flex-1 h-full"
          style={({ isActive }) => ({
            backgroundColor: isActive ? 'var(--color-secondary-container)' : 'transparent',
            color: isActive ? 'var(--color-on-secondary)' : 'var(--color-on-surface)',
            textDecoration: 'none',
          })}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{icon}</span>
          <span
            style={{
              fontFamily: 'var(--font-geist)',
              fontSize: '12px',
              fontWeight: '600',
              letterSpacing: '0.08em',
              marginTop: '2px',
            }}
          >
            {label}
          </span>
        </NavLink>
      ))}
    </nav>
  )
}
