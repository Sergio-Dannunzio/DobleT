import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../../data/products'

const FEATURED_SLUGS = [
  'combo-pantalon-botin',
  'borcego-pvc-bochin',
  'bombacha-grafa-mensual',
  'remera-manga-larga',
  'campera-abrigo',
  'pantalon-peluche',
  'bota-adulto',
  'zapatilla-deportiva-dama',
  'botin-futbol',
]

const CAROUSEL_PRODUCTS = FEATURED_SLUGS.map(slug => PRODUCTS.find(p => p.slug === slug)).filter(Boolean)

const CARD_WIDTH_PX = 300
const GAP_PX = 16
const CLONE = 4 // items cloned at each end

// Track: [last 4, ...all, first 4]  — index starts at CLONE
const CLONED_ITEMS = [
  ...CAROUSEL_PRODUCTS.slice(-CLONE).map(p => ({ ...p, id: `pre-${p.id}` })),
  ...CAROUSEL_PRODUCTS,
  ...CAROUSEL_PRODUCTS.slice(0, CLONE).map(p => ({ ...p, id: `post-${p.id}` })),
]

export default function ProductCarousel() {
  const [index, setIndex]       = useState(CLONE)  // start at first real item
  const [animated, setAnimated] = useState(true)
  const sliding = useRef(false)

  // Real index for progress bar (0-based within PRODUCTS)
  const realIndex = (index - CLONE + CAROUSEL_PRODUCTS.length) % CAROUSEL_PRODUCTS.length

  function slide(dir) {
    if (sliding.current) return
    sliding.current = true
    setAnimated(true)
    setIndex(prev => prev + dir)
  }

  // After animation: snap silently if we're in clone zone
  useEffect(() => {
    const timer = setTimeout(() => {
      if (index < CLONE) {
        setAnimated(false)
        setIndex(index + CAROUSEL_PRODUCTS.length)
      } else if (index >= CLONE + CAROUSEL_PRODUCTS.length) {
        setAnimated(false)
        setIndex(index - CAROUSEL_PRODUCTS.length)
      }
      sliding.current = false
    }, 350)
    return () => clearTimeout(timer)
  }, [index])

  const translateX = index * (CARD_WIDTH_PX + GAP_PX)

  return (
    <section
      style={{
        paddingTop: 'var(--spacing-section-gap)',
        paddingBottom: 'var(--spacing-section-gap)',
        backgroundColor: 'var(--color-background)',
      }}
    >
      <div
        className="mx-auto px-12"
        style={{ maxWidth: 'var(--spacing-container-max)' }}
      >
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <h2
            className="uppercase m-0"
            style={{
              fontFamily: 'var(--font-archivo)',
              fontSize: 'clamp(28px, 3vw, 40px)',
              fontWeight: '700',
              letterSpacing: '-0.02em',
              color: 'var(--color-primary)',
            }}
          >
            Productos destacados
          </h2>

          {/* Arrow controls */}
          <div className="flex gap-2">
            {[{ dir: -1, icon: 'chevron_left' }, { dir: 1, icon: 'chevron_right' }].map(({ dir, icon }) => (
              <button
                key={icon}
                onClick={() => slide(dir)}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '2px solid var(--color-primary)',
                  backgroundColor: 'transparent',
                  color: 'var(--color-primary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 0,
                }}
                aria-label={dir === -1 ? 'Anterior' : 'Siguiente'}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{icon}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Track */}
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              display: 'flex',
              gap: `${GAP_PX}px`,
              transform: `translateX(-${translateX}px)`,
              transition: animated ? 'transform 0.35s ease' : 'none',
            }}
          >
            {CLONED_ITEMS.map((product, i) => (
              <ProductCard key={`${product.id}-${i}`} product={product} />
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div
          className="mt-8 relative"
          style={{ height: '2px', backgroundColor: 'var(--color-outline-variant)' }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${((realIndex + 1) / CAROUSEL_PRODUCTS.length) * 100}%`,
              backgroundColor: 'var(--color-primary)',
              transition: 'width 0.35s ease',
            }}
          />
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product }) {
  const [hovered, setHovered]       = useState(false)
  const [activeColor, setActiveColor] = useState(0)

  const currentImg = product.colors[activeColor]?.img ?? product.img

  return (
    <Link
      to={`/producto/${product.slug}`}
      style={{
        minWidth: `${CARD_WIDTH_PX}px`,
        textDecoration: 'none',
        flexShrink: 0,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <div
        style={{
          position: 'relative',
          backgroundColor: 'var(--color-surface-container-low)',
          width: '300px',
          height: '300px',
          overflow: 'hidden',
        }}
      >
        <img
          src={currentImg}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
          }}
        />

        {/* Badge */}
        {product.badge && (
          <span
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              backgroundColor: 'var(--color-surface-container-lowest)',
              color: 'var(--color-on-surface)',
              fontFamily: 'var(--font-geist)',
              fontSize: '11px',
              fontWeight: '600',
              letterSpacing: '0.08em',
              padding: '4px 10px',
              borderRadius: 0,
            }}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div style={{ paddingTop: '8px' }}>
        {/* Color swatches */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '6px' }}>
          {product.colors.map((color, i) => (
            <button
              key={i}
              onClick={e => { e.preventDefault(); setActiveColor(i) }}
              aria-label={`Color ${i + 1}`}
              style={{
                width: '16px',
                height: '16px',
                backgroundColor: color.hex,
                border: activeColor === i
                  ? '2px solid var(--color-on-surface)'
                  : '1px solid rgba(0,0,0,0.15)',
                borderRadius: 0,
                cursor: 'pointer',
                padding: 0,
                outline: 'none',
                flexShrink: 0,
              }}
            />
          ))}
          {product.extraColors > 0 && (
            <span
              style={{
                fontFamily: 'var(--font-geist)',
                fontSize: '10px',
                fontWeight: '600',
                color: 'var(--color-on-surface-variant)',
              }}
            >
              +{product.extraColors}
            </span>
          )}
        </div>

        {/* Feature + rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
          <span
            style={{
              fontFamily: 'var(--font-geist)',
              fontSize: '9px',
              fontWeight: '600',
              letterSpacing: '0.06em',
              color: 'var(--color-on-surface-variant)',
            }}
          >
            {product.feature}
          </span>
          {product.rating && (
            <span
              style={{
                fontFamily: 'var(--font-geist)',
                fontSize: '10px',
                fontWeight: '600',
                color: 'var(--color-on-surface)',
                display: 'flex',
                alignItems: 'center',
                gap: '1px',
              }}
            >
              {product.rating}
              <span style={{ color: 'var(--color-secondary-container)', fontSize: '11px' }}>★</span>
            </span>
          )}
        </div>

        {/* Name */}
        <p
          style={{
            fontFamily: 'var(--font-archivo)',
            fontSize: '13px',
            fontWeight: '700',
            color: 'var(--color-on-surface)',
            margin: '0 0 2px',
            letterSpacing: '0.01em',
            lineHeight: '1.2',
          }}
        >
          {product.name}
        </p>

        {/* Price */}
        <p
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '12px',
            fontWeight: '400',
            color: 'var(--color-on-surface)',
            margin: 0,
          }}
        >
          {product.price > 0 ? `$${product.price.toLocaleString('es-AR')}` : 'Consultar precio'}
        </p>
      </div>
    </Link>
  )
}
