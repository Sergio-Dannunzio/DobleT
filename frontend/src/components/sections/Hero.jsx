import { Link } from 'react-router-dom'

const heroBg = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80'

export default function Hero() {
  return (
    <section
      className="relative w-full flex items-end"
      style={{
        height: '707px',
        minHeight: '600px',
        backgroundColor: 'var(--color-tertiary)',
      }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Trabajador con indumentaria técnica DobleT"
          className="w-full h-full object-cover opacity-60"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, var(--color-primary) 0%, rgba(0,0,0,0.5) 40%, transparent 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div
        className="relative z-10 w-full mx-auto px-12 pb-16 md:pb-24"
        style={{ maxWidth: 'var(--spacing-container-max)' }}
      >
        <div style={{ maxWidth: '672px' }}>
          <h1
            className="mb-6 uppercase"
            style={{
              fontFamily: 'var(--font-archivo)',
              fontSize: 'clamp(48px, 6vw, 80px)',
              fontWeight: '700',
              letterSpacing: '-0.04em',
              lineHeight: '1.0',
              color: 'var(--color-on-primary)',
            }}
          >
            Vestí tu oficio.<br />Rendí más.
          </h1>

          <p
            className="mb-8"
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '18px',
              lineHeight: '1.6',
              color: 'rgba(255,255,255,0.8)',
              maxWidth: '512px',
            }}
          >
            Indumentaria técnica desarrollada para resistir los entornos más exigentes.
            Máxima durabilidad, confort estructural y protección certificada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center px-8 py-4 uppercase border-2"
              style={{
                fontFamily: 'var(--font-archivo)',
                fontSize: '16px',
                fontWeight: '700',
                letterSpacing: '0.04em',
                backgroundColor: 'var(--color-secondary-container)',
                color: 'var(--color-on-secondary)',
                borderColor: 'var(--color-secondary-container)',
                textDecoration: 'none',
                transition: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-on-secondary)'
                e.currentTarget.style.color = 'var(--color-secondary-container)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-secondary-container)'
                e.currentTarget.style.color = 'var(--color-on-secondary)'
              }}
            >
              Ver Ropa de Trabajo
            </Link>

            <Link
              to="/categorias"
              className="inline-flex items-center justify-center px-8 py-4 uppercase border-2"
              style={{
                fontFamily: 'var(--font-archivo)',
                fontSize: '16px',
                fontWeight: '700',
                letterSpacing: '0.04em',
                backgroundColor: 'transparent',
                color: 'var(--color-on-primary)',
                borderColor: 'var(--color-on-primary)',
                textDecoration: 'none',
                transition: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-on-primary)'
                e.currentTarget.style.color = 'var(--color-primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = 'var(--color-on-primary)'
              }}
            >
              Ver Categorías
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
