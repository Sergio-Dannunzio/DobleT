export default function ShopPage() {
  return (
    <div
      className="mx-auto px-12 py-16"
      style={{ maxWidth: 'var(--spacing-container-max)' }}
    >
      <h1
        className="uppercase mb-12"
        style={{
          fontFamily: 'var(--font-archivo)',
          fontSize: 'clamp(32px, 4vw, 48px)',
          fontWeight: '700',
          letterSpacing: '-0.02em',
          color: 'var(--color-primary)',
        }}
      >
        Shop
      </h1>
      <p style={{ color: 'var(--color-on-surface-variant)' }}>
        Catálogo de productos — próximamente.
      </p>
    </div>
  )
}
