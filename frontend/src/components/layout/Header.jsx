import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../../assets/logo.jpg'

export default function Header({ cartCount = 0 }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header
      className="fixed top-8 w-full z-40 border-b-2"
      style={{
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-on-primary)',
        borderColor: 'var(--color-on-primary-fixed-variant)',
      }}
    >
      <div
        className="flex justify-between items-center w-full px-12 h-20 mx-auto"
        style={{ maxWidth: 'var(--spacing-container-max)' }}
      >
        {/* Left: hamburger + logo */}
        <div className="flex items-center gap-4">
          <button
            className="md:hidden p-2 -ml-2 transition-colors"
            style={{ color: 'var(--color-on-primary)' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>

          <Link to="/" aria-label="Doble T — Inicio" style={{ display: 'flex', alignItems: 'center' }}>
            <img
              src={logo}
              alt="Distribuidora Doble T"
              style={{ height: '56px', width: '56px', objectFit: 'cover', borderRadius: '50%', display: 'block' }}
            />
          </Link>
        </div>

        {/* Center nav — desktop */}
        <nav className="hidden md:flex gap-8">
          {[
            { to: '/shop', label: 'Shop' },
            { to: '/ppe', label: 'PPE' },
            { to: '/categorias', label: 'Categorías' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-archivo)',
                fontSize: '16px',
                fontWeight: '700',
                letterSpacing: '0.04em',
                textDecoration: 'none',
                padding: '8px 0',
                color: isActive
                  ? 'var(--color-secondary-container)'
                  : 'var(--color-on-primary)',
                opacity: isActive ? 1 : 0.8,
                borderBottom: isActive
                  ? `2px solid var(--color-secondary-container)`
                  : '2px solid transparent',
              })}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right: icons */}
        <div className="flex items-center gap-4">
          <button
            className="p-2 opacity-80 hover:opacity-100 transition-opacity"
            style={{ color: 'var(--color-on-primary)' }}
            aria-label="Buscar"
          >
            <span className="material-symbols-outlined">search</span>
          </button>

          <Link
            to="/cuenta"
            className="hidden md:flex p-2 opacity-80 hover:opacity-100 transition-opacity"
            style={{ color: 'var(--color-on-primary)' }}
            aria-label="Mi cuenta"
          >
            <span className="material-symbols-outlined">person</span>
          </Link>

          <Link
            to="/carrito"
            className="p-2 opacity-80 hover:opacity-100 transition-opacity relative"
            style={{ color: 'var(--color-on-primary)' }}
            aria-label="Carrito"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {cartCount > 0 && (
              <span
                className="absolute top-1 right-1 w-4 h-4 flex items-center justify-center rounded-full text-[10px] font-bold leading-none"
                style={{
                  backgroundColor: 'var(--color-secondary-container)',
                  color: 'var(--color-on-secondary)',
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-t-2"
          style={{
            backgroundColor: 'var(--color-primary-container)',
            borderColor: 'var(--color-on-primary-fixed-variant)',
          }}
        >
          {[
            { to: '/shop', label: 'Shop' },
            { to: '/ppe', label: 'PPE' },
            { to: '/categorias', label: 'Categorías' },
            { to: '/cuenta', label: 'Mi Cuenta' },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-12 py-4 border-b opacity-80 hover:opacity-100"
              style={{
                fontFamily: 'var(--font-archivo)',
                fontSize: '16px',
                fontWeight: '700',
                letterSpacing: '0.04em',
                color: 'var(--color-on-primary)',
                textDecoration: 'none',
                borderColor: 'var(--color-on-primary-fixed-variant)',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
