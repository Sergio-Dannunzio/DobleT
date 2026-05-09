import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { CATEGORIES } from '../data/categories'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Destacados' },
  { value: 'price-asc', label: 'Menor precio' },
  { value: 'price-desc', label: 'Mayor precio' },
  { value: 'name', label: 'Nombre A-Z' },
]

export default function CategoryPage() {
  const params   = useParams()
  const location = window.location.pathname
  // slug from param, or infer from first path segment (e.g. /hombres → 'hombres')
  const slug = params.slug ?? location.split('/').filter(Boolean)[0]
  const [sort, setSort]   = useState('featured')
  const [activeColor, setActiveColor] = useState({})

  const category = CATEGORIES[slug]
  const filtered = PRODUCTS.filter(p => p.categories?.includes(slug))

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name)
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    return 0
  })

  if (!category) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-12">
        <p style={{ fontFamily: 'var(--font-archivo)', fontSize: '24px' }}>Categoría no encontrada.</p>
        <Link to="/" style={{ color: 'var(--color-secondary-container)', marginTop: '16px' }}>← Volver al inicio</Link>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
      {/* Header */}
      <div
        className="px-12 pt-12 pb-10"
        style={{ maxWidth: 'var(--spacing-container-max)', margin: '0 auto' }}
      >
        {/* Breadcrumb */}
        <nav style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '24px' }}>
          <Link to="/" style={{ fontFamily: 'var(--font-geist)', fontSize: '11px', fontWeight: '600', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)', textDecoration: 'none' }}>INICIO</Link>
          <span style={{ color: 'var(--color-outline)', fontSize: '11px' }}>/</span>
          <span style={{ fontFamily: 'var(--font-geist)', fontSize: '11px', fontWeight: '600', letterSpacing: '0.08em', color: 'var(--color-on-surface)' }}>{category.title.toUpperCase()}</span>
        </nav>

        <h1
          className="uppercase"
          style={{
            fontFamily: 'var(--font-archivo)', fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: '700', letterSpacing: '-0.03em', lineHeight: '1.0',
            color: 'var(--color-on-surface)', margin: '0 0 16px',
          }}
        >
          {category.title}
        </h1>
        <p style={{ fontFamily: 'var(--font-inter)', fontSize: '15px', lineHeight: '1.6', color: 'var(--color-on-surface-variant)', maxWidth: '520px', margin: 0 }}>
          {category.description}
        </p>
      </div>

      {/* Filters bar */}
      <div
        className="px-12 py-4 border-t border-b flex justify-between items-center"
        style={{
          maxWidth: 'var(--spacing-container-max)', margin: '0 auto',
          borderColor: 'var(--color-outline-variant)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '8px 16px', border: '2px solid var(--color-primary)',
              backgroundColor: 'transparent', cursor: 'pointer', borderRadius: 0,
              fontFamily: 'var(--font-geist)', fontSize: '12px', fontWeight: '600',
              letterSpacing: '0.08em', color: 'var(--color-on-surface)',
            }}
          >
            FILTROS
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>tune</span>
          </button>
          <span style={{ fontFamily: 'var(--font-geist)', fontSize: '11px', color: 'var(--color-on-surface-variant)', letterSpacing: '0.06em' }}>
            {sorted.length} {sorted.length === 1 ? 'producto' : 'productos'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontFamily: 'var(--font-geist)', fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em', color: 'var(--color-on-surface-variant)' }}>
            ORDENAR POR:
          </span>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{
              padding: '8px 32px 8px 12px', border: '2px solid var(--color-primary)',
              backgroundColor: 'transparent', cursor: 'pointer', borderRadius: 0,
              fontFamily: 'var(--font-geist)', fontSize: '12px', fontWeight: '600',
              letterSpacing: '0.06em', color: 'var(--color-on-surface)',
              appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%231a1c1c' stroke-width='2' fill='none'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center',
            }}
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {/* Product grid */}
      <div
        className="px-12 py-10"
        style={{ maxWidth: 'var(--spacing-container-max)', margin: '0 auto' }}
      >
        {sorted.length === 0 ? (
          <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--color-on-surface-variant)', padding: '48px 0' }}>
            No hay productos en esta categoría todavía.
          </p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '32px',
            }}
          >
            {sorted.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                activeColor={activeColor[product.id] ?? 0}
                onColorChange={i => setActiveColor(prev => ({ ...prev, [product.id]: i }))}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ProductCard({ product, activeColor, onColorChange }) {
  const [hovered, setHovered] = useState(false)
  const currentImg = product.colors[activeColor]?.img ?? product.img

  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {/* Image */}
      <Link to={`/producto/${product.slug}`} style={{ display: 'block', textDecoration: 'none' }}>
        <div style={{ position: 'relative', backgroundColor: 'var(--color-surface-container-low)', aspectRatio: '1/1', overflow: 'hidden' }}>
          <img
            src={currentImg}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease', transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
          />
          {product.badge && (
            <span style={{
              position: 'absolute', top: '12px', left: '12px',
              backgroundColor: 'var(--color-surface-container-lowest)',
              fontFamily: 'var(--font-geist)', fontSize: '11px', fontWeight: '600',
              letterSpacing: '0.08em', padding: '4px 10px',
            }}>
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div style={{ paddingTop: '12px' }}>
        {/* Swatches */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
          {product.colors.map((c, i) => (
            <button
              key={i}
              onClick={() => onColorChange(i)}
              title={c.label}
              style={{
                width: '16px', height: '16px', backgroundColor: c.hex, padding: 0, borderRadius: 0,
                border: activeColor === i ? '2px solid var(--color-on-surface)' : '1px solid rgba(0,0,0,0.15)',
                cursor: 'pointer', flexShrink: 0,
              }}
            />
          ))}
          {product.extraColors > 0 && (
            <span style={{ fontFamily: 'var(--font-geist)', fontSize: '11px', color: 'var(--color-on-surface-variant)', alignSelf: 'center', marginLeft: '2px' }}>
              +{product.extraColors}
            </span>
          )}
        </div>

        {/* Feature + rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontFamily: 'var(--font-geist)', fontSize: '10px', fontWeight: '600', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)' }}>
            {product.feature}
          </span>
          {product.rating && (
            <span style={{ fontFamily: 'var(--font-geist)', fontSize: '11px', fontWeight: '600', color: 'var(--color-on-surface)', display: 'flex', alignItems: 'center', gap: '2px' }}>
              {product.rating}
              <span style={{ color: 'var(--color-secondary-container)' }}>★</span>
            </span>
          )}
        </div>

        <Link to={`/producto/${product.slug}`} style={{ textDecoration: 'none' }}>
          <p style={{ fontFamily: 'var(--font-archivo)', fontSize: '16px', fontWeight: '700', color: 'var(--color-on-surface)', margin: '0 0 4px', letterSpacing: '0.01em' }}>
            {product.name}
          </p>
          <p style={{ fontFamily: 'var(--font-inter)', fontSize: '15px', color: 'var(--color-on-surface)', margin: 0 }}>
            {product.price > 0 ? `$${product.price.toLocaleString('es-AR')}` : 'Consultar precio'}
          </p>
        </Link>
      </div>
    </div>
  )
}
