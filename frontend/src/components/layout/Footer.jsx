import { Link } from 'react-router-dom'
import logo from '../../assets/brand/logo.jpg'

const links = {
  Company: [
    { to: '/nosotros', label: 'Nosotros' },
    { to: '/b2b', label: 'B2B Uniformes' },
    { to: '/sustentabilidad', label: 'Sustentabilidad' },
  ],
  Ayuda: [
    { to: '/envios', label: 'Envíos y Entregas' },
    { to: '/devoluciones', label: 'Cambios y Devoluciones' },
    { to: '/talles', label: 'Guía de Talles' },
  ],
  Categorías: [
    { to: '/shop', label: 'Workwear' },
    { to: '/calzado', label: 'Calzado' },
    { to: '/ppe', label: 'PPE' },
  ],
}

export default function Footer() {
  return (
    <footer
      className="w-full border-t-4"
      style={{
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-on-primary)',
        borderTopColor: 'var(--color-secondary-container)',
      }}
    >
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-6 px-12 py-24 mx-auto"
        style={{ maxWidth: 'var(--spacing-container-max)' }}
      >
        {/* Brand */}
        <div>
          <Link to="/" style={{ display: 'inline-block', marginBottom: '24px' }}>
            <img
              src={logo}
              alt="Distribuidora Doble T"
              style={{ height: '80px', width: '80px', objectFit: 'cover', borderRadius: '50%', display: 'block' }}
            />
          </Link>
          <p
            className="mb-8 opacity-70"
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '16px',
              color: 'var(--color-surface-variant)',
            }}
          >
            Indumentaria técnica para el profesional moderno.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined opacity-70" style={{ color: 'var(--color-on-primary)' }}>shield</span>
            <span className="material-symbols-outlined opacity-70" style={{ color: 'var(--color-on-primary)' }}>verified_user</span>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(links).map(([title, items]) => (
          <div key={title}>
            <h5
              className="mb-6"
              style={{
                fontFamily: 'var(--font-archivo)',
                fontSize: '16px',
                fontWeight: '700',
                letterSpacing: '0.04em',
                color: 'var(--color-on-primary)',
                textTransform: 'uppercase',
              }}
            >
              {title}
            </h5>
            <ul className="space-y-4 list-none p-0 m-0">
              {items.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                    style={{
                      fontFamily: 'var(--font-inter)',
                      fontSize: '16px',
                      color: 'var(--color-surface-variant)',
                      textDecoration: 'none',
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        className="border-t-2"
        style={{ borderColor: 'var(--color-on-primary-fixed-variant)' }}
      >
        <div
          className="px-12 py-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ maxWidth: 'var(--spacing-container-max)' }}
        >
          <span
            className="opacity-70 uppercase"
            style={{
              fontFamily: 'var(--font-geist)',
              fontSize: '12px',
              fontWeight: '600',
              letterSpacing: '0.08em',
              color: 'var(--color-surface-variant)',
            }}
          >
            © 2025 DOBLE T INDUSTRIAL. TODOS LOS DERECHOS RESERVADOS.
          </span>
          <div className="flex gap-4">
            {['Términos y Condiciones', 'Política de Privacidad'].map((t) => (
              <a
                key={t}
                href="#"
                className="opacity-70 hover:opacity-100 transition-opacity text-sm"
                style={{ color: 'var(--color-surface-variant)', textDecoration: 'none' }}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
