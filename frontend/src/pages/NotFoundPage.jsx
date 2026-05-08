import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div
      className="mx-auto px-12 py-32 flex flex-col items-center text-center"
      style={{ maxWidth: 'var(--spacing-container-max)' }}
    >
      <span
        style={{
          fontFamily: 'var(--font-geist)',
          fontSize: '12px',
          fontWeight: '600',
          letterSpacing: '0.08em',
          color: 'var(--color-secondary-container)',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}
      >
        Error 404
      </span>

      <h1
        className="uppercase mb-6"
        style={{
          fontFamily: 'var(--font-archivo)',
          fontSize: 'clamp(48px, 8vw, 80px)',
          fontWeight: '700',
          letterSpacing: '-0.04em',
          lineHeight: '1.0',
          color: 'var(--color-primary)',
        }}
      >
        Página no encontrada
      </h1>

      <Link
        to="/"
        className="inline-flex items-center justify-center px-8 py-4 uppercase border-2"
        style={{
          fontFamily: 'var(--font-archivo)',
          fontSize: '16px',
          fontWeight: '700',
          letterSpacing: '0.04em',
          backgroundColor: 'var(--color-primary)',
          color: 'var(--color-on-primary)',
          borderColor: 'var(--color-primary)',
          textDecoration: 'none',
        }}
      >
        Volver al inicio
      </Link>
    </div>
  )
}
