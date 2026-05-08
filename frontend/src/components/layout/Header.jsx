import { useState, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../../assets/brand/logo.jpg'

const NAV_ITEMS = [
  {
    label: 'HOMBRES',
    groups: [
      {
        title: 'Ropa',
        links: [
          { to: '/hombres/pantalones',  label: 'Pantalones' },
          { to: '/hombres/camisas',     label: 'Camisas y Remeras' },
          { to: '/hombres/camperas',    label: 'Camperas y Buzos' },
          { to: '/hombres/mameluco',    label: 'Mamelucos' },
        ],
      },
      {
        title: 'Calzado',
        links: [
          { to: '/hombres/botines',     label: 'Botines de Seguridad' },
          { to: '/hombres/botas',       label: 'Botas' },
          { to: '/hombres/zapatillas',  label: 'Zapatillas' },
        ],
      },
    ],
  },
  {
    label: 'MUJERES',
    groups: [
      {
        title: 'Ropa',
        links: [
          { to: '/mujeres/pantalones',  label: 'Pantalones' },
          { to: '/mujeres/camisas',     label: 'Camisas y Remeras' },
          { to: '/mujeres/camperas',    label: 'Camperas y Buzos' },
          { to: '/mujeres/delantales',  label: 'Delantales' },
        ],
      },
      {
        title: 'Calzado',
        links: [
          { to: '/mujeres/botines',     label: 'Botines de Seguridad' },
          { to: '/mujeres/botas',       label: 'Botas' },
          { to: '/mujeres/zapatillas',  label: 'Zapatillas' },
        ],
      },
    ],
  },
  {
    label: 'EQUIPAMIENTO',
    groups: [
      {
        title: 'Protección',
        links: [
          { to: '/equipamiento/cascos',        label: 'Cascos' },
          { to: '/equipamiento/guantes',       label: 'Guantes' },
          { to: '/equipamiento/lentes',        label: 'Lentes de Seguridad' },
          { to: '/equipamiento/auditiva',      label: 'Protección Auditiva' },
        ],
      },
      {
        title: 'Alta Visibilidad',
        links: [
          { to: '/equipamiento/chalecos',      label: 'Chalecos' },
          { to: '/equipamiento/ropa-av',       label: 'Ropa Reflectante' },
          { to: '/equipamiento/cinturones',    label: 'Cinturones y Arneses' },
        ],
      },
    ],
  },
]

const MOBILE_EXTRA = [{ to: '/cuenta', label: 'MI CUENTA' }]

export default function Header({ cartCount = 0 }) {
  const [mobileOpen, setMobileOpen]   = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null) // label string
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const closeTimer = useRef(null)

  function handleMouseEnter(label) {
    clearTimeout(closeTimer.current)
    setOpenDropdown(label)
  }

  function handleMouseLeave() {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120)
  }

  function toggleMobileItem(label) {
    setMobileExpanded(prev => (prev === label ? null : label))
  }

  return (
    <header
      className="fixed top-0 w-full z-40 border-b-2"
      style={{
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-on-primary)',
        borderColor: 'var(--color-on-primary-fixed-variant)',
      }}
    >
      {/* ── Main bar ── */}
      <div
        className="flex items-center w-full px-12 h-20 mx-auto"
        style={{ maxWidth: 'var(--spacing-container-max)' }}
      >
        {/* Hamburger — mobile */}
        <button
          className="md:hidden p-2 -ml-2 mr-2"
          style={{ color: 'var(--color-on-primary)' }}
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Abrir menú"
        >
          <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
        </button>

        {/* Logo */}
        <Link to="/" aria-label="Doble T — Inicio" style={{ display: 'flex', alignItems: 'center', marginRight: '40px' }}>
          <img
            src={logo}
            alt="Distribuidora Doble T"
            style={{ height: '56px', width: '56px', objectFit: 'cover', borderRadius: '50%', display: 'block' }}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {NAV_ITEMS.map(({ label }) => (
            <div
              key={label}
              className="relative"
              onMouseEnter={() => handleMouseEnter(label)}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="flex items-center gap-1 px-4 py-2"
                style={{
                  fontFamily: 'var(--font-archivo)',
                  fontSize: '14px',
                  fontWeight: '700',
                  letterSpacing: '0.06em',
                  color: openDropdown === label
                    ? 'var(--color-secondary-container)'
                    : 'var(--color-on-primary)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  borderBottom: openDropdown === label
                    ? '2px solid var(--color-secondary-container)'
                    : '2px solid transparent',
                  paddingBottom: '8px',
                  paddingTop: '8px',
                }}
              >
                {label}
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontSize: '16px',
                    transition: 'transform 0.15s',
                    transform: openDropdown === label ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  keyboard_arrow_down
                </span>
              </button>

              {/* Dropdown panel */}
              {openDropdown === label && (
                <DropdownPanel
                  item={NAV_ITEMS.find(i => i.label === label)}
                  onClose={() => setOpenDropdown(null)}
                  onMouseEnter={() => clearTimeout(closeTimer.current)}
                  onMouseLeave={handleMouseLeave}
                />
              )}
            </div>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            className="p-2 opacity-70 hover:opacity-100 transition-opacity"
            style={{ color: 'var(--color-on-primary)' }}
            aria-label="Buscar"
          >
            <span className="material-symbols-outlined">search</span>
          </button>
          <Link
            to="/cuenta"
            className="hidden md:flex p-2 opacity-70 hover:opacity-100 transition-opacity"
            style={{ color: 'var(--color-on-primary)' }}
            aria-label="Mi cuenta"
          >
            <span className="material-symbols-outlined">person</span>
          </Link>
          <Link
            to="/carrito"
            className="p-2 opacity-70 hover:opacity-100 transition-opacity relative"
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

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div
          className="md:hidden border-t-2 overflow-y-auto"
          style={{
            backgroundColor: 'var(--color-primary)',
            borderColor: 'var(--color-on-primary-fixed-variant)',
            maxHeight: 'calc(100dvh - 80px)',
          }}
        >
          {NAV_ITEMS.map(({ label, groups }) => (
            <div key={label} style={{ borderBottom: '1px solid var(--color-on-primary-fixed-variant)' }}>
              {/* Section header */}
              <button
                className="w-full flex items-center justify-between px-12 py-4"
                style={{
                  fontFamily: 'var(--font-archivo)',
                  fontSize: '14px',
                  fontWeight: '700',
                  letterSpacing: '0.06em',
                  color: 'var(--color-on-primary)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
                onClick={() => toggleMobileItem(label)}
              >
                {label}
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontSize: '20px',
                    transition: 'transform 0.15s',
                    transform: mobileExpanded === label ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  keyboard_arrow_down
                </span>
              </button>

              {/* Expanded links */}
              {mobileExpanded === label && (
                <div style={{ backgroundColor: 'var(--color-primary-container)', paddingBottom: '8px' }}>
                  {groups.map(group => (
                    <div key={group.title}>
                      <span
                        className="block px-12 pt-4 pb-2 uppercase"
                        style={{
                          fontFamily: 'var(--font-geist)',
                          fontSize: '11px',
                          fontWeight: '600',
                          letterSpacing: '0.1em',
                          color: 'var(--color-secondary-container)',
                        }}
                      >
                        {group.title}
                      </span>
                      {group.links.map(({ to, label: linkLabel }) => (
                        <Link
                          key={to}
                          to={to}
                          onClick={() => setMobileOpen(false)}
                          className="block px-12 py-2 opacity-80 hover:opacity-100"
                          style={{
                            fontFamily: 'var(--font-inter)',
                            fontSize: '15px',
                            color: 'var(--color-on-primary)',
                            textDecoration: 'none',
                          }}
                        >
                          {linkLabel}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Extra items */}
          {MOBILE_EXTRA.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-12 py-4 opacity-80 hover:opacity-100"
              style={{
                fontFamily: 'var(--font-archivo)',
                fontSize: '14px',
                fontWeight: '700',
                letterSpacing: '0.06em',
                color: 'var(--color-on-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--color-on-primary-fixed-variant)',
              }}
            >
              {label}
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>chevron_right</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}

function DropdownPanel({ item, onClose, onMouseEnter, onMouseLeave }) {
  return (
    <div
      className="absolute top-full left-0 border-t-2 border-b-2"
      style={{
        backgroundColor: 'var(--color-primary)',
        borderTopColor: 'var(--color-secondary-container)',
        borderBottomColor: 'var(--color-on-primary-fixed-variant)',
        minWidth: '480px',
        padding: '32px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="flex gap-12">
        {item.groups.map(group => (
          <div key={group.title}>
            <span
              className="block mb-4 uppercase"
              style={{
                fontFamily: 'var(--font-geist)',
                fontSize: '11px',
                fontWeight: '600',
                letterSpacing: '0.1em',
                color: 'var(--color-secondary-container)',
              }}
            >
              {group.title}
            </span>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {group.links.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={onClose}
                    className="block opacity-70 hover:opacity-100"
                    style={{
                      fontFamily: 'var(--font-inter)',
                      fontSize: '15px',
                      color: 'var(--color-on-primary)',
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-secondary-container)' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-on-primary)' }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
