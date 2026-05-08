export default function AnnouncementBar() {
  return (
    <div
      className="fixed top-0 w-full z-50 py-2 px-12 text-center border-b border-white/20"
      style={{
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-on-primary)',
        fontFamily: 'var(--font-geist)',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.08em',
      }}
    >
      ENVÍO GRATIS EN COMPRAS SUPERIORES A $150.000
    </div>
  )
}
