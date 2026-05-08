const items = [
  { icon: 'local_shipping',   label: 'Envíos a todo el país' },
  { icon: 'currency_exchange', label: '30 días para cambios' },
  { icon: 'credit_card',      label: 'Cuotas sin interés' },
  { icon: 'verified',         label: 'Calidad IRAM' },
]

export default function TrustBar() {
  return (
    <section
      className="border-b-2 py-8"
      style={{
        backgroundColor: 'var(--color-surface-container-low)',
        borderBottomColor: 'var(--color-primary)',
      }}
    >
      <div
        className="mx-auto px-12 grid grid-cols-2 md:grid-cols-4 gap-8"
        style={{ maxWidth: 'var(--spacing-container-max)' }}
      >
        {items.map(({ icon, label }) => (
          <div key={label} className="flex flex-col items-center text-center gap-2">
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '32px', color: 'var(--color-primary)' }}
            >
              {icon}
            </span>
            <span
              className="uppercase"
              style={{
                fontFamily: 'var(--font-geist)',
                fontSize: '12px',
                fontWeight: '600',
                letterSpacing: '0.08em',
                color: 'var(--color-on-surface)',
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
