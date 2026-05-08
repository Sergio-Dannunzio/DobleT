import { Link } from 'react-router-dom'

const categories = [
  {
    slug: 'construccion',
    label: 'Construcción',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
  },
  {
    slug: 'gastronomia',
    label: 'Gastronomía',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
  },
  {
    slug: 'logistica',
    label: 'Logística',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
  },
  {
    slug: 'industria',
    label: 'Industria',
    img: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&q=80',
  },
  {
    slug: 'ppe',
    label: 'PPE',
    img: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=600&q=80',
  },
  {
    slug: 'ropa-variada',
    label: 'Ropa Variada',
    img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80',
  },
]

export default function CategoriesGrid() {
  return (
    <section
      className="mx-auto px-12"
      style={{
        maxWidth: 'var(--spacing-container-max)',
        paddingTop: 'var(--spacing-section-gap)',
        paddingBottom: 'var(--spacing-section-gap)',
      }}
    >
      <div className="flex justify-between items-end mb-12">
        <h2
          className="uppercase"
          style={{
            fontFamily: 'var(--font-archivo)',
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: '700',
            letterSpacing: '-0.02em',
            lineHeight: '1.1',
            color: 'var(--color-primary)',
            margin: 0,
          }}
        >
          Elegí tu<br />territorio
        </h2>
      </div>

      <div
        className="grid grid-cols-2 lg:grid-cols-3"
        style={{ gap: 'var(--spacing-gutter)' }}
      >
        {categories.map(({ slug, label, img }) => (
          <CategoryCard key={slug} slug={slug} label={label} img={img} />
        ))}
      </div>
    </section>
  )
}

function CategoryCard({ slug, label, img }) {
  return (
    <Link
      to={`/categoria/${slug}`}
      className="group relative overflow-hidden flex items-end p-6 border-2"
      style={{
        aspectRatio: '1 / 1',
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-primary)',
        textDecoration: 'none',
        display: 'flex',
      }}
    >
      {/* Image */}
      <img
        src={img}
        alt={label}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          filter: 'grayscale(100%)',
          opacity: 0.8,
          transition: 'transform 0.5s ease, filter 0.5s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.filter = 'grayscale(0%)'
          e.currentTarget.style.transform = 'scale(1.05)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.filter = 'grayscale(100%)'
          e.currentTarget.style.transform = 'scale(1)'
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)',
        }}
      />

      {/* Label */}
      <div
        className="relative z-10 w-full flex justify-between items-center pb-2 border-b-2"
        style={{ borderBottomColor: 'var(--color-on-primary)' }}
      >
        <span
          className="uppercase"
          style={{
            fontFamily: 'var(--font-archivo)',
            fontSize: '24px',
            fontWeight: '600',
            letterSpacing: '0.01em',
            lineHeight: '1.2',
            color: 'var(--color-on-primary)',
          }}
        >
          {label}
        </span>
        <span
          className="material-symbols-outlined"
          style={{ color: 'var(--color-on-primary)', fontSize: '24px' }}
        >
          arrow_forward
        </span>
      </div>
    </Link>
  )
}
